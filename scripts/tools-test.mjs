// Checks the logic behind Burs testi, "Ne zaman başlamalısınız?", Eduto'ya sorun and Planım.
//
//   npm run test:tools
import assert from "node:assert/strict";
import path from "node:path";
import { createServer } from "vite";
import { rootDir } from "./paths.mjs";

const vite = await createServer({ configFile: false, root: path.join(rootDir, "frontend"), logLevel: "error", server: { middlewareMode: true, ws: false }, appType: "custom" });
try {
  const load = (f) => vite.ssrLoadModule(`/src/${f}.ts`);
  const [quick, isee, planner, search, content, store] = await Promise.all(["quick", "isee", "planner", "search", "tools-content", "plan-store"].map(load));

  // ---------------------------------------------------------------- Burs testi
  // Any family inside the chosen bands must agree with the verdict: "uygun" never hides a family over the limit,
  // "ustunde" never hides one under it.
  let families = 0;
  const seen = new Set();
  const base = { children: 1, workingParents: false, disabled: 0, otherIncome: 0, rent: 0, mortgage: 0, rate: 50.4838 };
  const pick = (from, to, key, cap) => {
    const a = from[key] ?? 0;
    const b = to ? (to[key] ?? 0) : Math.max(a * 3, cap);
    return a + (b - a) * [0, 1, Math.random()][Math.floor(Math.random() * 3)];
  };
  for (const members of [2, 3, 4, 5, 6, 7])
    for (const inc of quick.incomeBands)
      for (const home of quick.homeBands)
        for (const sav of quick.savingsBands) {
          const r = quick.quickEstimate({ members, income: inc.value, homes: home.value, savings: sav.value });
          seen.add(r.state);
          for (let n = 0; n < 12; n++) {
            const c = isee.computeIsee({
              ...base,
              members,
              bonus: Math.random() < 0.5 ? "yes" : "no",
              housing: home.from.housing,
              wage: pick(inc.from, inc.to, "wage", 9e6),
              homeSqm: pick(home.from, home.to, "homeSqm", 400),
              otherSqm: pick(home.from, home.to, "otherSqm", 600),
              savings: pick(sav.from, sav.to, "savings", 2e7),
            }).high;
            families++;
            if (r.state === "uygun") assert.ok(isee.fits(c), `uygun ama sınırın üstünde: ${inc.label}, ${home.label}, ${sav.label}, ${members}`);
            if (r.state === "ustunde") assert.ok(!isee.fits(c), `ustunde ama sınırın altında: ${inc.label}, ${home.label}, ${sav.label}, ${members}`);
          }
        }
  assert.deepEqual([...seen].sort(), ["sinirda", "ustunde", "uygun"], "her sonuç en az bir kez çıkmalı");

  // ---------------------------------------------------------------- Counting back
  const { backPlan, day, iso, isWorkday, startFor, workdaysUntil, nextDate } = planner;
  // Monday 30 August 2027 is a holiday: three working days ending Tuesday the 31st are 26, 27 and 31 August
  assert.equal(iso(startFor(day("2027-08-31"), 3)), "2027-08-26");
  assert.equal(iso(startFor(day("2027-09-05"), 1)), "2027-09-03", "Pazar günü biten iş cumaya çekilir");
  assert.equal(workdaysUntil(day("2027-03-15"), day("2027-03-05")), 3, "Ramazan Bayramı sayılmaz (5, 8, 12 Mart)");
  assert.equal(workdaysUntil(day("2026-12-21"), day("2026-12-23")), -2);
  assert.equal(iso(nextDate("09-04", day("2026-12-23"))), "2027-09-04");
  for (const goal of content.planner.goals)
    for (let n = 0; n < 700; n += 3) {
      const deadline = new Date(2027, 0, 20 + n);
      const slots = backPlan(goal.jobs, deadline);
      let before = null;
      for (const s of slots) {
        assert.ok(isWorkday(s.start), "iş hafta sonu ya da tatilde başlayamaz");
        if (before) assert.ok(s.start > before, "işler sırayla gitmeli");
        // Walk forward independently: the job must fit between its start and the next one
        let left = s.job.days;
        let x = s.start;
        while (left > 0) {
          if (isWorkday(x)) left--;
          before = x;
          x = new Date(x.getFullYear(), x.getMonth(), x.getDate() + 1);
        }
        assert.ok(before <= deadline, `${goal.id}: iş son tarihi aşıyor`);
        for (const c of s.job.closed ?? []) assert.ok(iso(s.start) < c.from || iso(s.start) > c.to, "kurum kapalıyken başvuru başlayamaz");
      }
    }

  // ---------------------------------------------------------------- Eduto'ya sorun
  const top = (q) => search.findAnswers(q)[0]?.id;
  for (const a of content.ask.answers) assert.equal(top(a.q), a.id, `"${a.q}" kendi cevabını bulmalı, bulunan: ${top(a.q)}`);
  const people = {
    "cimea kac gun suruyor": "cimea",
    "CIMEA ücreti": "cimea",
    "ielts almam lazım mı": "ielts",
    "yks şart mı": "yks",
    "bankada ne kadar para göstermem lazım vize için": "vize-para",
    "bursun son tarihi": "burs-tarih",
    "burs kaç para": "burs-tutar",
    "torinoda kira ne kadar": "butce",
    "apostili nereden alıyoruz": "apostil",
    "okurken part time iş": "calisma",
    "tıp okumak istiyorum": "tip",
    "ajans şart mı": "danisman",
    "master için hangi belgeler": "yuksek-lisans",
    "permesso di soggiorno": "oturum",
    "okul ücretleri": "harc",
  };
  for (const [q, id] of Object.entries(people)) assert.equal(top(q), id, `"${q}" → ${top(q)}, beklenen ${id}`);
  assert.match(search.findAnswers("matricola nedir")[0]?.q ?? "", /Matricola/);
  for (const q of ["hava durumu", "fransa vizesi hukuk almanya", "asdfgh", "nasıl", "?!"]) assert.deepEqual(search.findAnswers(q), [], `"${q}" için cevap uydurulmamalı`);

  // ---------------------------------------------------------------- Links between answers and the plan; plan links
  const ids = content.plan.stops.flatMap((s) => s.tasks.map((t) => t.id));
  assert.equal(new Set(ids).size, ids.length, "iş kimlikleri tekrar etmemeli");
  for (const a of content.ask.answers) for (const t of a.tasks ?? []) assert.ok(ids.includes(t), `${a.id}: planda olmayan iş ${t}`);
  for (const id of content.ask.starters) assert.ok(content.ask.answers.some((a) => a.id === id), `başlangıç sorusu yok: ${id}`);
  const p = { level: "yuksek-lisans", year: store.planYears()[0], burs: false, done: ["hedef-liste", "sinav-dil"] };
  assert.deepEqual(store.decodePlan(`#${store.encodePlan(p)}`), p);
  assert.deepEqual(store.decodePlan(`#${store.encodePlan({ ...p, done: [] })}`).done, []);
  assert.equal(store.decodePlan("#plan=<script>"), null);
  assert.ok(!store.stopsFor(p).some((s) => s.tasks.some((t) => t.burs || t.only === "lisans")), "seçilmeyen işler görünmemeli");

  console.log(`Araçlar: burs testi ${families.toLocaleString("tr-TR")} aile, geriye doğru takvim, soru arama ve plan bağlantısı doğru.`);
} finally {
  await vite.close();
}
