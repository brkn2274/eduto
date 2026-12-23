// Visual + functional QA with Playwright (uses the Chrome already installed on this machine).
//
//   npm run qa               build, start a temporary server, run every check
//   QA_URL=http://localhost:5173 node scripts/qa.mjs   check an already running site
//
// Writes full-page screenshots and a report to qa-output/. Exits with 1 if anything fails.
import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { rootDir, venvPython, backendDir } from "./paths.mjs";

const AXE = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
const AXE_SOURCE = readFileSync(AXE, "utf8");
const OUT = path.join(rootDir, "qa-output");
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const viewports = [
  { name: "mobile-360", width: 360, height: 780, mobile: true },
  { name: "mobile-390", width: 390, height: 844, mobile: true },
  { name: "tablet-768", width: 768, height: 1024, mobile: true },
  { name: "laptop-1024", width: 1024, height: 768, mobile: false },
  { name: "desktop-1440", width: 1440, height: 900, mobile: false },
  // A phone held sideways, and a 1280px laptop at 200% zoom (WCAG 1.4.4 / 1.4.10)
  { name: "phone-landscape", width: 844, height: 390, mobile: true },
  { name: "zoom-200", width: 640, height: 450, mobile: false },
];

const EXPECTED_404 = [];

const failures = [];
const warnings = [];
const fail = (vp, msg) => failures.push(`[${vp}] ${msg}`);
const warn = (vp, msg) => warnings.push(`[${vp}] ${msg}`);

// ---------------------------------------------------------------- server
let server;
let base = process.env.QA_URL;
if (!base) {
  if (!existsSync(path.join(rootDir, "frontend", "dist", "index.html"))) {
    console.error("frontend/dist yok. Önce `npm run build` çalıştırın (npm run qa bunu otomatik yapar).");
    process.exit(1);
  }
  const port = 8799;
  base = `http://127.0.0.1:${port}`;
  try {
    await fetch(`${base}/api/health`);
    console.error(`Port ${port} dolu (önceki bir QA sunucusu açık kalmış olabilir). Kapatıp tekrar deneyin.`);
    process.exit(1);
  } catch {
    /* free: good */
  }
  server = spawn(venvPython, ["-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", String(port)], {
    cwd: backendDir,
    stdio: "ignore",
    // Always a throwaway SQLite file: QA test submissions must never reach a real (Supabase) database.
    env: { ...process.env, DATABASE_URL: "", DATABASE_PATH: path.join(OUT, "qa.db") },
  });
  // Never leave the temporary server running, even if a check crashes.
  process.on("exit", () => server.kill());
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(`${base}/api/health`)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
}

// ---------------------------------------------------------------- content freshness
// Figures change every academic year. Warn when the guide or the ISEE rules have not been reviewed for a long time.
{
  const content = readFileSync(path.join(rootDir, "frontend", "src", "content.ts"), "utf8");
  const months = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const now = new Date();
  const age = (y, m) => (now.getFullYear() - y) * 12 + (now.getMonth() - m);
  const g = content.match(/updated: "(\p{L}+) (\d{4})"/u);
  if (g && months.includes(g[1]) && age(Number(g[2]), months.indexOf(g[1])) > 12)
    warn("content", `Bilgi Rehberi en son ${g[1]} ${g[2]} tarihinde kontrol edilmiş; rakamları resmi kaynaklardan yeniden kontrol edin (content.ts → guide.updated).`);
  const r = content.match(/rate: \{ value: [\d.]+, date: "(\d{2})\.(\d{2})\.(\d{4})" \}/);
  if (r && age(Number(r[3]), Number(r[2]) - 1) > 20)
    warn("content", `ISEE kuru ${r[1]}.${r[2]}.${r[3]} tarihli; yeni EDISU ilanına göre iseeRules'u güncelleyin (content.ts).`);
}

// ---------------------------------------------------------------- server-level checks
{
  const res = await fetch(`${base}/`);
  if (res.headers.get("x-content-type-options") !== "nosniff") fail("server", "security headers missing (X-Content-Type-Options)");
  if ((await fetch(`${base}/`, { method: "HEAD" })).status !== 200) fail("server", "HEAD / should answer 200 (link previews and uptime monitors use it)");
  const missing = await fetch(`${base}/olmayan-bir-sayfa`);
  const body = await missing.text();
  if (missing.status !== 404 || !body.includes("bulunamadı")) fail("server", `unknown address should show the 404 page, got HTTP ${missing.status}`);
  for (const file of ["/robots.txt", "/sitemap.xml", "/site.webmanifest", "/kvkk", "/kvkk.html", "/erisilebilirlik", "/erisilebilirlik.html", "/rehber", "/rehber/eduto-italya-basvuru-rehberi-2027-2028.pdf", "/yonetim", "/planim", "/veliler", "/kosullar"]) {
    if (!(await fetch(base + file)).ok) fail("server", `${file} is not served`);
  }
}

const browser = await chromium.launch({ channel: "chrome", headless: true });

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += 500) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 900));
  });
}

async function checkViewport(vp) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    isMobile: vp.mobile,
    hasTouch: vp.mobile,
    deviceScaleFactor: 1,
    locale: "tr-TR",
  });
  const page = await context.newPage();
  page.on("console", (m) => m.type() === "error" && fail(vp.name, `console: ${m.text()}`));
  page.on("pageerror", (e) => fail(vp.name, `page error: ${e.message}`));
  page.on("response", (r) => {
    if (r.status() >= 400 && !EXPECTED_404.some((re) => re.test(r.url()))) fail(vp.name, `HTTP ${r.status()} ${r.url()}`);
  });

  await page.goto(base, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await scrollThrough(page);

  // 1. Horizontal overflow
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (overflow > 0) fail(vp.name, `horizontal overflow: ${overflow}px`);

  // 2. Images: every visible <img> loaded and has alt
  // Lazy images in horizontal sliders load when swiped to; only a finished-but-empty image is an error.
  const imgs = await page.evaluate(() =>
    [...document.querySelectorAll("img")].map((i) => ({ src: i.currentSrc || i.src, broken: i.complete && i.naturalWidth === 0, alt: i.hasAttribute("alt") })),
  );
  for (const i of imgs) {
    if (i.broken) fail(vp.name, `image failed: ${i.src}`);
    if (!i.alt) fail(vp.name, `image without alt: ${i.src}`);
  }
  const placeholders = await page.locator(".frame__placeholder").count();
  if (placeholders) fail(vp.name, `${placeholders} image slot(s) still showing the placeholder`);

  // 2b. Textures are part of the look (wood-like paper fibres on cream, velvet on green): make sure they are still applied
  if (vp.name === "desktop-1440") {
    const tex = await page.evaluate(() => ({
      paper: getComputedStyle(document.querySelector(".section--paper")).backgroundImage,
      velvet: getComputedStyle(document.querySelector(".section:not(.section--paper):not(.section--light)"), "::after").backgroundImage,
    }));
    if ((tex.paper.match(/url\(/g) || []).length < 3) fail(vp.name, "textures: cream sections lost their paper / wood-fibre texture");
    if ((tex.velvet.match(/url\(/g) || []).length < 3) fail(vp.name, "textures: dark sections lost their velvet / fibre texture");
  }

  // 3. Document structure
  const h1 = await page.locator("h1").count();
  if (h1 !== 1) fail(vp.name, `expected 1 <h1>, found ${h1}`);

  // 4. Tap targets on touch screens (WCAG 2.5.8 minimum 24px; we aim for 40px on primary controls)
  if (vp.mobile) {
    const small = await page.evaluate(() =>
      [...document.querySelectorAll("main a, main button, .header a, .header button, .mobile-bar a")]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          const s = getComputedStyle(el);
          // inline links inside running text are exempt (WCAG 2.5.8 "inline" exception)
          return r.width > 0 && s.visibility !== "hidden" && r.height < 24 && !el.closest(".guide__sources, .footer, .check__text");
        })
        .map((el) => `${el.tagName.toLowerCase()}.${el.className || ""} "${el.textContent.trim().slice(0, 30)}" ${Math.round(el.getBoundingClientRect().height)}px`),
    );
    for (const s of small) warn(vp.name, `small tap target: ${s}`);
  }

  // 5. Text that sticks out of its container (clipped words, broken layouts)
  const clipped = await page.evaluate(() =>
    [...document.querySelectorAll("h1, h2, h3, p, li, a, button, dt, dd, span")]
      .filter((el) => {
        if (el.closest(".cities__track, .posts__list, .guide__tabs, .mobile-menu, .sr-only, .form__hp, .marquee__viewport")) return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1);
      })
      .slice(0, 10)
      .map((el) => `${el.tagName.toLowerCase()}.${el.className} "${el.textContent.trim().slice(0, 40)}"`),
  );
  for (const c of clipped) fail(vp.name, `element outside viewport: ${c}`);

  // 6. Accessibility (axe-core, WCAG 2.1 A/AA). Paper and velvet textures are background images,
  // which axe cannot measure contrast against, so they are switched off while it runs.
  await page.evaluate(AXE_SOURCE); // evaluate, not a <script> tag: the page CSP rightly blocks injected scripts
  const axe = await page.evaluate(async () => {
    const style = document.createElement("style");
    style.textContent =
      ".section--light,.section--paper,.contact__card,.post{background-image:none!important}.hero::after,.section::after,.footer::after{display:none!important}";
    document.head.append(style);
    const result = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"], resultTypes: ["violations"] });
    style.remove();
    return result.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      nodes: v.nodes.slice(0, 6).map((n) => `${n.target.join(" ")}${n.any[0]?.message ? ` (${n.any[0].message.slice(0, 110)})` : ""}`),
      count: v.nodes.length,
    }));
  });
  for (const v of axe) fail(vp.name, `a11y ${v.id} (${v.impact}, ${v.count}x): ${v.help}\n      ${v.nodes.join("\n      ")}`);

  await page.screenshot({ path: path.join(OUT, `${vp.name}.png`), fullPage: true });

  // 7. Interactions
  // Cities pager
  const counter = page.locator(".cities__counter");
  const before = await counter.textContent();
  await page.locator(".cities__btn:not(.cities__btn--prev)").click();
  await page.waitForTimeout(900);
  if ((await counter.textContent()) === before) fail(vp.name, "cities: next button did not move the slider");

  // Cities: arrow keys on the focused slider
  if (!vp.mobile) {
    const atKeys = await counter.textContent();
    await page.locator(".cities__track").focus();
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(900);
    if ((await counter.textContent()) === atKeys) fail(vp.name, "cities: ArrowLeft did not move the slider");
  }

  // Instagram dots (phones only)
  if (vp.width < 760 && !(await page.locator(".posts__dots").isVisible())) fail(vp.name, "posts: dots not visible on mobile");

  // Guide pager
  await page.locator(".guide__page:not(.guide__page--prev)").click();
  if (!(await page.locator(".guide__title").textContent()).includes("vize")) fail(vp.name, "guide: next did not open the visa topic");
  if (!page.url().endsWith("#rehber-vize")) fail(vp.name, `guide: address should end with #rehber-vize, got ${page.url()}`);

  // Guide glossary tab
  const glossaryTab = page.locator(".guide__tabs [role=tab]", { hasText: "Sözlük" });
  await glossaryTab.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await glossaryTab.click();
  const terms = await page.locator(".guide__terms dt").count();
  if (terms < 10) fail(vp.name, `guide: glossary shows ${terms} terms`);

  // FAQ
  const second = page.locator(".faq__list details").nth(1);
  await second.locator("summary").click();
  if (!(await second.evaluate((d) => d.open))) fail(vp.name, "faq: item did not open");

  // Hero: the changing word settles on the final word; the university line can be paused
  await page.waitForFunction(() => document.querySelector(".hero__rot-word[data-final]"), null, { timeout: 15000 }).catch(() => fail(vp.name, "hero: changing word did not settle"));
  const marqueeBtn = page.locator(".marquee__toggle");
  await marqueeBtn.click();
  if ((await page.locator(".marquee__track").evaluate((el) => getComputedStyle(el).animationPlayState)) !== "paused") fail(vp.name, "marquee: pause button did not stop it");
  await marqueeBtn.click();

  // Example file: cards change status while in view, and the pause button freezes it
  const board = page.locator(".journey__board");
  await board.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await page.waitForTimeout(3600);
  const done = await page.locator('.jcard[data-status="done"]').count();
  if (done < 1) fail(vp.name, "journey: no step finished after 3.6s in view");
  await page.locator(".jlog__play").click();
  const frozen = await page.locator(".jlog__lines li[data-shown]").count();
  await page.waitForTimeout(1600);
  if ((await page.locator(".jlog__lines li[data-shown]").count()) !== frozen) fail(vp.name, "journey: pause did not stop the example");

  // Burs testi: four answers give a verdict and a grant; the family link carries the level only
  const quickCard = page.locator(".quick__card");
  await quickCard.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  for (const label of ["4 kişi", "1,2 – 2 milyon", "Tek ev, 120 m²'ye", "300 bin – 1"]) await quickCard.locator(".quick__option", { hasText: label }).click();
  if ((await page.locator(".quick__stamp").textContent()) !== "Uygun görünüyor") fail(vp.name, "burs testi: unexpected verdict");
  // The bottom of the bands: 1.200.000 TL ÷ 50,4838 ÷ 2,46, as in the full calculator
  if (!(await page.locator(".quick__figures dd").first().textContent())?.startsWith("9.663 €")) fail(vp.name, "burs testi: ISEE differs from the calculator");
  if (!/\d.*€/.test((await page.locator(".quick__grant strong").textContent()) ?? "")) fail(vp.name, "burs testi: no grant shown");
  const shareHref = decodeURIComponent((await page.locator('.quick__chip[href^="https://wa.me/"]').getAttribute("href")) ?? "");
  if (!shareHref.includes("/veliler#sonuc=uygun") || /\d[.,]\d{3}/.test(shareHref)) fail(vp.name, `burs testi: share link is wrong (${shareHref})`);
  const [card] = await Promise.all([page.waitForEvent("download", { timeout: 8000 }).catch(() => null), page.locator("button.quick__chip", { hasText: "Kartı" }).click()]);
  if (card && readFileSync(await card.path()).length < 20_000) fail(vp.name, "burs testi: picture looks empty");
  if (!card && !vp.mobile) fail(vp.name, "burs testi: picture was not downloaded");

  // Eduto'ya sorun: a typed question finds its answer with a source; an unknown one is not guessed at
  await page.fill(".ask__form input", "cimea kaç günde çıkar");
  await page.locator(".ask__form button").click();
  if (!(await page.locator(".ask__answer").textContent())?.includes("60 iş günü")) fail(vp.name, "ask: CIMEA question did not find its answer");
  if (!(await page.locator(".ask__proof a").count())) fail(vp.name, "ask: answer shown without a source");
  await page.fill(".ask__form input", "yarın hava nasıl olacak");
  await page.locator(".ask__form button").click();
  if (!(await page.locator(".ask__answer").textContent())?.includes("kontrol edilmiş bir cevabı bizde yok")) fail(vp.name, "ask: an unknown question should not get an answer");

  // City map: a pin shows that city and moves the photo strip
  await page.locator(".citymap__pin", { hasText: "Padova" }).click();
  if ((await page.locator(".citymap__info h3").textContent()) !== "Padova") fail(vp.name, "map: Padova did not open");
  await page.waitForTimeout(900);
  if ((await page.locator(".cities__track").evaluate((el) => el.scrollLeft)) < 50) fail(vp.name, "map: photo strip did not move");

  // Services: "Nasıl ilerliyoruz?" opens the steps
  const howTo = page.locator(".services__steps").first();
  await howTo.locator("summary").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  // A real click, with a short timeout: once in a long while Chrome stalls on it, then a plain click event is enough.
  await howTo.locator("summary").click({ timeout: 8000 }).catch(() => howTo.locator("summary").dispatchEvent("click"));
  if (!(await howTo.evaluate((d) => d.open))) fail(vp.name, "services: steps did not open");

  // Path finder: four answers give a result, and its button fills the form
  const finderCard = page.locator(".finder__card");
  await finderCard.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  for (const label of ["Lisans", "Mühendislik", null, null]) {
    const option = label ? page.locator(".finder__option", { hasText: label }).first() : page.locator(".finder__option").first();
    await option.click();
  }
  const unis = await page.locator(".finder__unis li").count();
  if (unis < 1) fail(vp.name, "finder: result shows no universities");
  await page.locator(".finder__actions .btn").click();
  await page.waitForTimeout(300);
  if ((await page.inputValue("[name=field]")) !== "Mühendislik") fail(vp.name, "finder: field was not handed to the form");
  if (!(await page.inputValue("[name=message]")).includes("Yol Bulucu")) fail(vp.name, "finder: summary was not written into the message");
  await page.fill("[name=message]", "");
  await page.fill("[name=field]", "");

  // Universities: a field filter narrows the list
  const uniCards = page.locator(".universities__grid .uni");
  const allUnis = await uniCards.count();
  const filter = page.locator(".universities__filters button", { hasText: "Tıp" });
  await filter.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await filter.click();
  const someUnis = await uniCards.count();
  if (!(someUnis > 0 && someUnis < allUnis)) fail(vp.name, `universities: filter shows ${someUnis} of ${allUnis}`);

  // ISEE calculator: an income gives a result with a formatted number and a verdict
  const iseeIncome = page.locator(".isee__form .isee__input input").first();
  await iseeIncome.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await iseeIncome.fill("1200000");
  if ((await iseeIncome.inputValue()) !== "1.200.000") fail(vp.name, `isee: income not grouped (${await iseeIncome.inputValue()})`);
  const iseeValue = (await page.locator(".isee__value").textContent()) ?? "";
  if (!/\d.*€/.test(iseeValue)) fail(vp.name, `isee: no result shown (${iseeValue})`);
  if (!(await page.locator(".isee__verdict").isVisible())) fail(vp.name, "isee: verdict not shown");
  if (!/–/.test(iseeValue)) fail(vp.name, `isee: an unanswered 13th-month question should give a range (${iseeValue})`);
  await page.locator(".isee__pill", { hasText: "Evet, yazıyor" }).click();
  const iseeSingle = (await page.locator(".isee__value").textContent()) ?? "";
  if (/–/.test(iseeSingle)) fail(vp.name, `isee: answering the 13th-month question should give one figure (${iseeSingle})`);
  // 1.200.000 TL ÷ 50,4838 ÷ 2,46 (four people, nothing else entered)
  if (iseeSingle.trim() !== "9.663 €") fail(vp.name, `isee: expected 9.663 €, got ${iseeSingle}`);
  // Axe cannot judge text on a textured card, so check that the link on the green card is a light colour
  const printColour = await page.locator(".isee__print").evaluate((el) => getComputedStyle(el).color.match(/[\d.]+/g).slice(0, 3).map(Number));
  if (Math.max(...printColour) < 170) fail(vp.name, `isee: print link is dark on the dark card (${printColour})`);
  await page.locator(".isee__pill", { hasText: "Emin değilim" }).click();
  await iseeIncome.fill("");

  // Floating WhatsApp button (desktop): visible mid-page, hidden at the form
  if (vp.width >= 1024) {
    await page.locator("#sss").evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
    await page.waitForTimeout(500);
    if (!(await page.locator(".float-wa").evaluate((el) => getComputedStyle(el).display !== "none" && !el.hasAttribute("data-hidden")))) fail(vp.name, "float WhatsApp: not visible mid-page");
  }

  // Price list: "Bu paketle başlayalım" pre-selects the package in the form
  const pick = page.locator(".listino__choose").first();
  await pick.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await pick.click();
  await page.waitForTimeout(300);
  if (!(await page.inputValue("[name=package]")).includes("150 €")) fail(vp.name, "pricing: package was not pre-selected in the form");

  // Form draft survives a reload; the term hint appears
  await page.fill("[name=name]", "Taslak Deneme");
  await page.waitForTimeout(100);
  await page.reload({ waitUntil: "networkidle" });
  if ((await page.inputValue("[name=name]")) !== "Taslak Deneme") fail(vp.name, "form: draft was not restored after reload");
  await page.fill("[name=name]", "");
  await page.locator("[name=term]").selectOption({ index: 1 });
  if (!(await page.locator(".field__hint").isVisible())) fail(vp.name, "form: term hint not shown");

  // Form: empty submit shows errors, valid submit shows success (API mocked, nothing stored)
  await page.locator(".form__submit").click();
  const errs = await page.locator(".form__error").count();
  if (errs < 3) fail(vp.name, `form: expected validation errors, got ${errs}`);
  await page.route("**/api/leads", (r) => r.fulfill({ status: 201, contentType: "application/json", body: '{"ok":true,"id":0}' }));
  await page.fill("[name=name]", "Test Öğrenci");
  await page.fill("[name=email]", "test@example.com");
  await page.locator("label.chip").first().click();
  await page.locator("label.check .check__box").click();
  await page.locator(".form__submit").click();
  const shown = await page
    .locator(".contact__success")
    .waitFor({ state: "visible", timeout: 4000 })
    .then(() => true)
    .catch(() => false);
  if (!shown) fail(vp.name, "form: success message not shown");
  if (shown && !(await page.evaluate(() => document.activeElement?.matches(".contact__success h3")))) fail(vp.name, "form: focus did not move to the success message");
  // WhatsApp backup: the answers go along as a ready message (the free host can lose the database)
  if (shown) {
    const wa = await page.locator('.contact__success a[href^="https://wa.me/"]').first().getAttribute("href").catch(() => null);
    if (!wa || !decodeURIComponent(wa).includes("Test Öğrenci")) fail(vp.name, "form: WhatsApp backup link with the answers is missing after sending");
  }
  if (await page.evaluate(() => localStorage.getItem("eduto-form-taslak"))) fail(vp.name, "form: draft not cleared after sending");

  // Mobile menu
  if (vp.width < 1024) {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.locator(".menu-toggle").click();
    await page.waitForTimeout(700);
    const visible = await page.locator(".mobile-menu").evaluate((m) => getComputedStyle(m).visibility === "visible" && m.getBoundingClientRect().height > 200);
    if (!visible) fail(vp.name, "mobile menu did not open");
    await page.screenshot({ path: path.join(OUT, `${vp.name}-menu.png`) });
    // Focus must stay in the header/menu while the menu is open
    for (let i = 0; i < 14; i++) await page.keyboard.press("Tab");
    const escaped = await page.evaluate(() => {
      const el = document.activeElement;
      return el && el !== document.body && !el.closest(".header, #mobile-menu") ? `${el.tagName.toLowerCase()}.${el.className}` : "";
    });
    if (escaped) fail(vp.name, `mobile menu: Tab moved focus behind the open menu (${escaped})`);
    await page.keyboard.press("Escape");
    if (await page.locator("#main").evaluate((m) => m.inert)) fail(vp.name, "mobile menu: page stayed inert after closing");
  }

  await context.close();
  console.log(`✓ ${vp.name}`);
}


// ---------------------------------------------------------------- /planim and /veliler
async function checkTools(vp) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.mobile, hasTouch: vp.mobile, locale: "tr-TR", acceptDownloads: true });
  const page = await context.newPage();
  const at = `araçlar ${vp.name}`;
  page.on("console", (m) => m.type() === "error" && fail(at, `console: ${m.text()}`));
  page.on("pageerror", (e) => fail(at, `page error: ${e.message}`));

  const layout = async (name) => {
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) fail(at, `${name}: horizontal overflow ${overflow}px`);
    if ((await page.locator("h1").count()) !== 1) fail(at, `${name}: expected one <h1>`);
    if (vp.mobile) {
      const small = await page.evaluate(() => [...document.querySelectorAll("main a, main button, main label, .pagebar a")].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height < 24; }).map((el) => el.textContent.trim().slice(0, 40)));
      for (const s of small) warn(at, `${name}: small tap target "${s}"`);
    }
    await page.evaluate(AXE_SOURCE);
    const v = await page.evaluate(async () => {
      const style = document.createElement("style");
      style.textContent = ".section--light,.section--paper,.ticket,.parents__note{background-image:none!important}.section::after,.footer::after{display:none!important}";
      document.head.append(style);
      const r = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"], resultTypes: ["violations"] });
      style.remove();
      return r.violations.map((x) => `${x.id}: ${x.nodes.slice(0, 4).map((n) => `${n.target.join(" ")} ${n.any[0]?.message ?? ""}`).join(" | ")}`);
    });
    for (const x of v) fail(at, `${name}: a11y ${x}`);
    await page.screenshot({ path: path.join(OUT, `${name}-${vp.name}.png`), fullPage: true });
  };

  // Planım: progress is kept after a reload, moves to another browser with the link, and can be deleted
  await page.goto(`${base}/planim`, { waitUntil: "networkidle" });
  await layout("planim");
  const firstJob = page.locator(".line__stops ul label").first();
  await firstJob.click();
  await page.reload({ waitUntil: "networkidle" });
  if (!(await page.locator(".line__stops ul input").first().isChecked())) fail(at, "planim: finished job was lost after a reload");
  if (!/\b1 tanesi/.test((await page.locator(".ticket__done").textContent()) ?? "")) fail(at, "planim: ticket does not count the finished job");
  const jobs = await page.locator(".line__stops ul > li").count();
  await page.locator(".choice label", { hasText: "Başvurmayacağım" }).click();
  if ((await page.locator(".line__stops ul > li").count()) >= jobs) fail(at, "planim: scholarship jobs stay when no scholarship is wanted");
  const year = (await page.locator(".choice input[name=year]").first().getAttribute("value")) ?? "";
  await page.goto("about:blank");
  await page.goto(`${base}/planim#plan=yuksek-lisans.${year}.1.sinav-dil`, { waitUntil: "networkidle" });
  if ((await page.locator(".line__stops ul input:checked").count()) !== 2) fail(at, "planim: link did not add its job to the plan here");
  if (!(await page.locator(".choice input[value=yuksek-lisans]").isChecked())) fail(at, "planim: link did not set the level");

  // Counting back: a past start is reported as late, a far one is not; the calendar file is valid
  const date = page.locator("#back-date");
  await page.locator(".choice label", { hasText: "CIMEA" }).click();
  const soon = new Date(Date.now() + 12 * 864e5).toISOString().slice(0, 10);
  await date.fill(soon);
  if (!(await page.locator(".back__verdict[data-late]").count())) fail(at, "takvim: 12 days cannot be enough for CIMEA");
  await date.fill(`${Number(year) + 1}-06-15`);
  if (await page.locator(".back__verdict[data-late]").count()) fail(at, "takvim: a far deadline is shown as late");
  const [file] = await Promise.all([page.waitForEvent("download", { timeout: 8000 }).catch(() => null), page.locator(".back__foot button").click()]);
  const ics = file ? readFileSync(await file.path(), "utf8") : "";
  if ((ics.match(/BEGIN:VEVENT/g) || []).length !== 5 || ics.split("\r\n").some((l) => Buffer.byteLength(l) > 75)) fail(at, "takvim: calendar file looks broken");

  // The summary reaches the form on the home page
  await page.locator(".plan-cta .btn").click();
  await page.waitForLoadState("networkidle");
  if (!(await page.inputValue("[name=message]")).startsWith("Planım: Yüksek lisans")) fail(at, "planim: summary did not reach the form");
  await page.goto(`${base}/planim`, { waitUntil: "networkidle" });
  await page.locator(".line__tool", { hasText: "Baştan" }).click();
  await page.locator(".line__tool", { hasText: "Planı silin" }).click();
  if (await page.locator(".line__stops ul input:checked").count()) fail(at, "planim: plan was not deleted");

  // Veliler: the shared level opens as a summary; a grant lowers the budget
  await page.goto(`${base}/veliler#sonuc=uygun`, { waitUntil: "networkidle" });
  if (!(await page.locator(".parents__note").textContent())?.includes("Uygun görünüyor")) fail(at, "veliler: shared result not shown");
  const without = await page.locator(".budget__total").textContent();
  await page.locator(".budget label", { hasText: "Burs çıkarsa" }).click();
  if ((await page.locator(".budget__total").textContent()) === without) fail(at, "veliler: grant did not change the budget");
  await layout("veliler");
  await context.close();
  console.log(`✓ ${at}`);
}

// ---------------------------------------------------------------- stand-alone pages
// 404, KVKK, accessibility statement and /yonetim: no console errors (this also catches CSP blocks) and a clean axe scan.
async function checkOtherPages() {
  const res = await fetch(`${base}/`);
  if (!process.env.QA_URL && !(res.headers.get("content-security-policy") || "").includes("frame-ancestors 'none'")) fail("server", "Content-Security-Policy header missing on pages");
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  for (const [name, url] of [["404", "/olmayan-bir-sayfa"], ["kvkk", "/kvkk"], ["erisilebilirlik", "/erisilebilirlik"], ["rehber", "/rehber"], ["kosullar", "/kosullar"], ["yonetim", "/yonetim"]]) {
    const page = await context.newPage();
    // "Failed to load resource" is the expected 404 status of the 404 page and the 401 of a wrong admin key.
    page.on("console", (m) => m.type() === "error" && !m.text().startsWith("Failed to load resource") && fail(name, `console: ${m.text()}`));
    page.on("pageerror", (e) => fail(name, `page error: ${e.message}`));
    await page.goto(base + url, { waitUntil: "networkidle" });
    if (name === "yonetim") {
      // The inline script must run (CSP hash): a wrong key shows an error instead of nothing.
      await page.locator("input[type=password]").fill("yanlis-anahtar");
      await page.locator("input[type=password]").press("Enter");
      await page.waitForTimeout(800);
      if (!(await page.locator("#error").textContent())?.trim()) fail(name, "yonetim: script did not run (blocked by CSP?) — wrong key showed no error");
    }
    await page.evaluate(AXE_SOURCE); // evaluate, not a <script> tag: the page CSP rightly blocks injected scripts
    const v = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa"], resultTypes: ["violations"] })).violations.map((x) => `${x.id}: ${x.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(", ")}`));
    for (const x of v) fail(name, `a11y ${x}`);
    await page.close();
  }
  // Shared links: /#sss-denklik opens that answer; a mistyped e-mail domain gets a suggestion
  {
    const page = await context.newPage();
    await page.goto(`${base}/#sss-denklik`, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    if (!(await page.locator("#sss-denklik").evaluate((d) => d.open))) fail("links", "/#sss-denklik did not open that FAQ answer");
    await page.fill("input[name=email]", "ayse@gmial.com");
    const hint = await page.locator(".form__suggest button").textContent().catch(() => "");
    if (hint !== "ayse@gmail.com") fail("form", `e-mail typo suggestion missing (got "${hint}")`);
    await page.locator(".form__suggest button").click();
    if ((await page.inputValue("input[name=email]")) !== "ayse@gmail.com") fail("form", "e-mail suggestion did not fill the field");
    await page.close();
  }
  // "Reduce motion": every section is visible without scrolling and nothing keeps moving or blinking
  {
    const rmContext = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
    const page = await rmContext.newPage();
    await page.goto(base, { waitUntil: "networkidle" });
    await page.waitForTimeout(1500);
    const hidden = await page.evaluate(() => [...document.querySelectorAll("[data-reveal]")].filter((el) => getComputedStyle(el).opacity !== "1").length);
    if (hidden) fail("reduced-motion", `${hidden} [data-reveal] blocks are not fully visible before scrolling`);
    const moving = await page.evaluate(() =>
      document
        .getAnimations()
        .filter((a) => a.playState === "running")
        .map((a) => {
          const t = a.effect?.getComputedTiming?.() ?? {};
          const target = a.effect?.target;
          const name = a.animationName || a.transitionProperty || "animation";
          return { name, where: target ? `${target.tagName?.toLowerCase()}.${String(target.className || "").split(" ")[0]}` : "?", infinite: t.iterations === Infinity, long: Number(t.duration) > 50 };
        })
        .filter((a) => a.infinite || a.long),
    );
    for (const m of moving) fail("reduced-motion", `${m.name} still runs on ${m.where}${m.infinite ? " (endless)" : ""}`);
    await rmContext.close();
  }
  // "Takviminize ekleyin": the first intake button downloads a valid .ics with at least one reminder
  {
    const dlContext = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
    const page = await dlContext.newPage();
    await page.goto(`${base}/#surec`, { waitUntil: "networkidle" });
    try {
      const [download] = await Promise.all([page.waitForEvent("download", { timeout: 8000 }), page.locator(".timeline__ics button").first().click()]);
      const file = await download.path();
      const ics = readFileSync(file, "utf8");
      const events = (ics.match(/BEGIN:VEVENT/g) || []).length;
      if (!download.suggestedFilename().endsWith(".ics")) fail("ics", `unexpected file name ${download.suggestedFilename()}`);
      if (!ics.startsWith("BEGIN:VCALENDAR\r\n") || !ics.trimEnd().endsWith("END:VCALENDAR") || events < 1) fail("ics", `calendar file looks broken (${events} events)`);
      if (ics.split("\r\n").some((l) => Buffer.byteLength(l) > 75)) fail("ics", "calendar file has lines over 75 octets");
    } catch (e) {
      fail("ics", `calendar download failed: ${e.message.split("\n")[0]}`);
    }
    await dlContext.close();
  }
  await context.close();
  console.log("✓ ek sayfalar");
}

// Four viewports at a time, with the other pages alongside. Each has its own browser context, so they share
// nothing, and most of the time is spent waiting for animations rather than on the processor.
const queue = [...viewports.map((vp) => () => checkViewport(vp)), ...viewports.filter((vp) => ["mobile-360", "tablet-768", "desktop-1440", "zoom-200"].includes(vp.name)).map((vp) => () => checkTools(vp))];
const worker = async () => {
  while (queue.length) await queue.shift()();
};
await Promise.all([checkOtherPages(), worker(), worker(), worker(), worker()]);

await browser.close();
server?.kill();

const report = { date: new Date().toISOString(), url: base, failures, warnings };
writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
console.log(`\n${failures.length} hata, ${warnings.length} uyarı. Ekran görüntüleri: qa-output/`);
for (const f of failures) console.log("  ✗", f);
for (const w of warnings) console.log("  !", w);
process.exit(failures.length ? 1 : 0);
