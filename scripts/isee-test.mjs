// Checks the ISEE calculator's arithmetic: cases worked out by hand from EDISU's guide, a second
// implementation written separately from the guide's text, and rules that must hold for any family.
//
//   npm run test:isee
import assert from "node:assert/strict";
import path from "node:path";
import { createServer } from "vite";
import { rootDir } from "./paths.mjs";

const vite = await createServer({ configFile: false, root: path.join(rootDir, "frontend"), logLevel: "error", server: { middlewareMode: true, ws: false }, appType: "custom" });
let families = 0;
try {
  const { computeIsee, incomeMargin, verdict } = await vite.ssrLoadModule("/src/isee.ts");
  const { iseeRules } = await vite.ssrLoadModule("/src/content.ts");
  const { limits } = iseeRules;

  const blank = { members: 4, children: 2, workingParents: false, disabled: 0, wage: 0, otherIncome: 0, bonus: "yes", housing: "other", rent: 0, savings: 0, homeSqm: 0, otherSqm: 0, mortgage: 0, rate: 50 };
  const near = (got, want, what) => assert.ok(Math.abs(got - want) < 0.01, `${what}: ${got}, beklenen ${want}`);

  // ---------------------------------------------------------------- worked by hand (1 € = 50 TL)
  const byHand = [
    // 24.000 − 4.800 rent = 19.200; savings 8.000 − 6.000 = 2.000; (19.200 + 400) ÷ 2,46
    ["renting family of four", { wage: 1_200_000, housing: "rent", rent: 240_000, savings: 400_000 }, 7967.48, 813.01],
    // the same family with a 13th month: 26.000 − 4.800 = 21.200; (21.200 + 400) ÷ 2,46
    ["13th month added", { wage: 1_200_000, bonus: "no", housing: "rent", rent: 240_000, savings: 400_000 }, 8780.49, 813.01],
    // home 60.000 − 52.500 = 7.500 × 2/3 = 5.000, others 40.000; (20.000 + 9.000) ÷ 2,04
    ["owners, self-employed", { members: 3, otherIncome: 1_000_000, bonus: "no", housing: "own", homeSqm: 120, otherSqm: 80 }, 14215.69, 22058.82],
    // home 100.000 − 20.000 mortgage − 52.500 = 27.500 × 2/3 = 18.333,33; (10.000 + 3.666,67) ÷ 2,85
    ["home with a mortgage", { members: 5, otherIncome: 500_000, housing: "own", homeSqm: 200, mortgage: 1_000_000 }, 4795.32, 6432.75],
    // rent 6.000 is more than the income 4.000: nothing is deducted; 4.000 ÷ 1,57
    ["rent above income", { members: 2, wage: 200_000, housing: "rent", rent: 300_000 }, 2547.77, 0],
    // rent 12.000 is capped at 7.000; (30.000 − 7.000) ÷ 3,20
    ["rent cap, six people", { members: 6, wage: 1_500_000, housing: "rent", rent: 600_000 }, 7187.5, 0],
  ];
  for (const [name, input, isee, ispe] of byHand) {
    const { high } = computeIsee({ ...blank, ...input });
    near(high.isee, isee, `${name}: ISEE`);
    near(high.ispe, ispe, `${name}: ISPE`);
  }
  for (const [n, scale] of [[1, 1], [2, 1.57], [3, 2.04], [4, 2.46], [5, 2.85], [6, 3.2], [7, 3.55], [8, 3.9], [9, 4.25], [10, 4.6]])
    near(computeIsee({ ...blank, members: n }).high.scale, scale, `scale for ${n}`);

  // ---------------------------------------------------------------- second implementation
  const second = (f, thirteenth) => {
    const income = ((f.wage * (thirteenth ? 13 : 12)) / 12 + f.otherIncome) / f.rate;
    const rent = f.housing === "rent" ? f.rent / f.rate : 0;
    const debt = f.mortgage / f.rate;
    const houses = f.housing === "own" ? 500 * f.homeSqm : 0;
    let assets = Math.max(f.savings / f.rate - 6000, 0);
    if (houses > debt + 52500) assets += ((houses - debt - 52500) * 2) / 3;
    assets += Math.max(500 * f.otherSqm - Math.max(debt - houses, 0), 0);
    const scale = [0, 1, 1.57, 2.04, 2.46, 2.85, 3.2, 3.55, 3.9, 4.25, 4.6][f.members];
    return { isee: (income - (rent >= income ? 0 : Math.min(rent, 7000)) + assets / 5) / scale, ispe: assets / scale };
  };

  // ---------------------------------------------------------------- random families (same ones every run)
  let seed = 20262027;
  const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0), seed / 2 ** 32);
  const pick = (list) => list[Math.floor(rnd() * list.length)];
  const upTo = (n, chance = 1) => (rnd() < chance ? Math.round(rnd() * n) : 0);
  for (; families < 20_000; families++) {
    const members = 1 + Math.floor(rnd() * 10);
    const f = {
      members, children: upTo(members), workingParents: rnd() < 0.3, disabled: upTo(1, 0.1),
      wage: upTo(6_000_000, 0.85), otherIncome: upTo(2_000_000, 0.4), bonus: pick(["yes", "no", "unsure"]),
      housing: pick(["rent", "own", "other"]), rent: upTo(900_000), savings: upTo(4_000_000, 0.7),
      homeSqm: upTo(250), otherSqm: upTo(300, 0.4), mortgage: upTo(3_000_000, 0.3), rate: 30 + rnd() * 40,
    };
    const r = computeIsee(f);
    const say = () => JSON.stringify(f);
    const wants = [second(f, f.bonus === "no"), second(f, f.bonus !== "yes")].sort((a, b) => a.isee - b.isee);
    for (const [got, want] of [[r.low, wants[0]], [r.high, wants[1]]]) {
      assert.ok(Math.abs(got.isee - want.isee) < 1e-6, `ISEE differs: ${say()}`);
      assert.ok(Math.abs(got.ispe - want.ispe) < 1e-6, `ISPE differs: ${say()}`);
    }
    assert.ok(r.floor.isee <= r.low.isee + 1e-9, `floor above the result: ${say()}`);
    assert.ok(computeIsee({ ...f, savings: f.savings + 100_000 }).high.isee >= r.high.isee - 1e-9, `more savings lowered ISEE: ${say()}`);
    assert.ok(r.low.isee <= r.high.isee, `low above high: ${say()}`);
    if (f.housing !== "rent") {
      if (members < 10) assert.ok(computeIsee({ ...f, members: members + 1 }).high.isee <= r.high.isee + 1e-9, `a bigger household raised ISEE: ${say()}`);
      // Moving the wage by the reported margin must land exactly on the limit.
      const margin = incomeMargin(f, r.high);
      if (margin !== null && f.wage > 0 && f.wage + margin > 0)
        near(computeIsee({ ...f, wage: f.wage + margin }).high.isee, limits.isee, `margin: ${say()}`);
    }
    const ok = (c) => c.isee <= limits.isee && c.ispe <= limits.ispe;
    assert.equal(verdict(r), ok(r.high) ? "below" : ok(r.low) ? "edge" : "above", say());
  }
  console.log(`ISEE hesabı: ${byHand.length} elle hesaplanmış örnek ve ${families.toLocaleString("tr-TR")} rastgele aile doğru.`);
} finally {
  await vite.close();
}
