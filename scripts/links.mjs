// npm run links: opens every outside link on the site (guide sources, university sites, legal pages)
// and lists the ones that no longer exist. Kept out of `npm run qa` because other sites can be
// briefly down or slow; run it every month or two, and before updating the guide.
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { rootDir } from "./paths.mjs";

const files = [
  path.join(rootDir, "frontend/src/content.ts"),
  path.join(rootDir, "frontend/src/tools-content.ts"),
  ...readdirSync(path.join(rootDir, "frontend/public"))
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.join(rootDir, "frontend/public", f)),
];
const urls = [
  ...new Set(
    files.flatMap((f) => readFileSync(f, "utf8").match(/https:\/\/[^\s"'`)<>]+/g) ?? []).filter((u) => !u.includes("${")),
  ),
].sort();

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36";

async function check(url) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(url, { headers: { "user-agent": UA, accept: "text/html,*/*" }, redirect: "follow", signal: AbortSignal.timeout(20_000) });
      await res.body?.cancel();
      if (res.ok || attempt === 2) return { url, status: res.status };
    } catch (e) {
      if (attempt === 2) return { url, status: 0, error: e.cause?.code || e.name };
    }
  }
}

const results = [];
for (let i = 0; i < urls.length; i += 6) results.push(...(await Promise.all(urls.slice(i, i + 6).map(check))));

const dead = results.filter((r) => r.status === 404 || r.status === 410);
const unsure = results.filter((r) => !dead.includes(r) && (r.status === 0 || r.status >= 400));
console.log(`${urls.length} link kontrol edildi: ${results.length - dead.length - unsure.length} çalışıyor, ${dead.length} kırık, ${unsure.length} belirsiz.`);
for (const r of dead) console.log(`  ✗ ${r.status} ${r.url}`);
for (const r of unsure) {
  const why = /CERT|SIGNATURE|ISSUER/.test(r.error ?? "")
    ? "sitenin sertifika zinciri eksik; tarayıcılar genelde yine açar"
    : "site o an cevap vermedi ya da otomatik ziyaretleri engelliyor";
  console.log(`  ? ${r.status || r.error} ${r.url}  (${why}; tarayıcıda açıp bakın)`);
}
process.exit(dead.length ? 1 : 0);
