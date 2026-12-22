import { iseeRules as R } from "./content";

export type Housing = "rent" | "own" | "other";

/** Do the income papers say that bonuses and the 13th month are included? */
export type Bonus = "yes" | "no" | "unsure";

export type IseeInput = {
  /** Household members, the student included. */
  members: number;
  /** Children in the household, the student included. */
  children: number;
  /** Minor children and both parents (or the only parent) worked in the income year. */
  workingParents: boolean;
  disabled: number;
  /** Amounts in Turkish lira. Gross yearly salaries and pensions of everyone aged 18 or more. */
  wage: number;
  /** Self-employment profit, rents received, interest, state support. */
  otherIncome: number;
  bonus: Bonus;
  housing: Housing;
  rent: number;
  savings: number;
  homeSqm: number;
  otherSqm: number;
  mortgage: number;
  /** TRY per EUR. */
  rate: number;
};

/** One complete calculation, every step in euro. */
export type IseeCase = {
  wage: number;
  /** 13th month that EDISU adds when the papers do not show it. */
  thirteenth: number;
  otherIncome: number;
  rentDeduction: number;
  isr: number;
  /** Assets after their allowances. */
  savings: number;
  home: number;
  others: number;
  isp: number;
  scale: number;
  isee: number;
  ispe: number;
};

export type IseeResult = {
  /** EDISU's published method. `low` and `high` differ only when the 13th month is unknown. */
  low: IseeCase;
  high: IseeCase;
  /** `low` with the further allowances of the ordinary Italian ISEE, which EDISU's guide does not mention. */
  floor: IseeCase;
};

const pos = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

/** Household scale as printed in EDISU's guide, without surcharges. */
export function baseScale(members: number) {
  const n = Math.max(1, Math.round(members));
  return n <= R.scale.length ? R.scale[n - 1] : R.scale[R.scale.length - 1] + R.extraMember * (n - R.scale.length);
}

function surcharges(kids: number, workingParents: boolean, disabled: number) {
  const childBonus = kids >= 5 ? R.childSurcharge[5] : (R.childSurcharge[kids] ?? 0);
  return childBonus + (workingParents && kids > 0 ? R.workingParents : 0) + R.disability * Math.max(0, disabled);
}

function calculate(i: IseeInput, addThirteenth: boolean, extraAllowances: boolean): IseeCase {
  const rate = pos(i.rate) || R.rate.value;
  const eur = (try_: number) => pos(try_) / rate;
  const kids = Math.min(Math.max(0, i.children), i.members);
  const extraKids = extraAllowances ? Math.max(0, kids - 2) : 0;

  const wage = eur(i.wage);
  const thirteenth = addThirteenth ? wage / 12 : 0;
  const otherIncome = eur(i.otherIncome);
  const income = wage + thirteenth + otherIncome;
  // Rent is deducted only when the family rents, and never when it is at least the whole income.
  const rent = i.housing === "rent" ? eur(i.rent) : 0;
  const rentDeduction = rent < income ? Math.min(rent, R.rentCap + R.rentCapPerChild * extraKids) : 0;
  const isr = income - rentDeduction;

  const f = R.savingsFranchise;
  const savingsAllowance = extraAllowances ? Math.min(f.base + f.perMember * (Math.max(1, i.members) - 1), f.max) + f.perChild * extraKids : f.base;
  const savings = Math.max(0, eur(i.savings) - savingsAllowance);

  // The remaining mortgage comes off the family home first, then off the other buildings.
  const homeValue = i.housing === "own" ? pos(i.homeSqm) * R.perSqm : 0;
  const mortgage = eur(i.mortgage);
  const homeAllowance = R.homeFranchise.base + R.homeFranchise.perChild * extraKids;
  const home = Math.max(0, homeValue - mortgage - homeAllowance) * R.homeFranchise.excessShare;
  const others = Math.max(0, pos(i.otherSqm) * R.perSqm - Math.max(0, mortgage - homeValue));
  const isp = savings + home + others;

  const scale = baseScale(i.members) + (extraAllowances ? surcharges(kids, i.workingParents, i.disabled) : 0);
  return { wage, thirteenth, otherIncome, rentDeduction, isr, savings, home, others, isp, scale, isee: (isr + R.assetShare * isp) / scale, ispe: isp / scale };
}

export function computeIsee(i: IseeInput): IseeResult {
  // Normally the 13th month raises the ISEE. When rent is just above the income it can lower it instead:
  // the extra month lifts the income over the rent, and the rent becomes deductible.
  const [low, high] = [i.bonus === "no", i.bonus !== "yes"]
    .map((thirteenth) => ({ thirteenth, result: calculate(i, thirteenth, false) }))
    .sort((a, b) => a.result.isee - b.result.isee);
  return { low: low.result, high: high.result, floor: calculate(i, low.thirteenth, true) };
}

export type Verdict = "below" | "edge" | "above";

export const fits = (c: IseeCase) => c.isee <= R.limits.isee && c.ispe <= R.limits.ispe;

export function verdict(r: IseeResult): Verdict {
  if (fits(r.high)) return "below";
  return fits(r.low) ? "edge" : "above";
}

/**
 * Gross yearly income (TRY) between this family and the ISEE limit: positive = room left, negative = over it.
 * Null when income is not what decides, i.e. the assets alone are over a limit.
 */
export function incomeMargin(i: IseeInput, c: IseeCase): number | null {
  if (c.ispe > R.limits.ispe) return null;
  const room = R.limits.isee * c.scale - (c.isr + R.assetShare * c.isp);
  if (-room >= c.isr) return null;
  const perEuro = c.thirteenth > 0 ? 13 / 12 : 1;
  return (room / perEuro) * (pos(i.rate) || R.rate.value);
}

/** Yearly EDISU grant for a fuori sede student, or 0 above the threshold. */
export function grantFor(isee: number, stem: boolean): number {
  const bands = stem ? R.grantFuoriSedeStem : R.grantFuoriSede;
  return bands.find((b) => isee <= b.upTo)?.amount ?? 0;
}

/** "50,4838", "50.4838" and "50" all read as a rate; "1.234,5" too. */
export function parseRate(text: string): number {
  const t = text.trim().replace(/\s/g, "");
  if (!t) return 0;
  if (t.includes(",")) return Number(t.replace(/\./g, "").replace(",", "."));
  const dots = t.split(".").length - 1;
  return Number(dots === 1 ? t : t.replace(/\./g, ""));
}
