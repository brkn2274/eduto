import { iseeRules as R } from "./content";

export type Housing = "rent" | "own" | "other";

export type IseeInput = {
  /** Household members, the student included. */
  members: number;
  /** Children in the household, the student included. */
  children: number;
  /** Minor children and both parents (or the only parent) worked in the income year. */
  workingParents: boolean;
  disabled: number;
  /** Amounts in Turkish lira. */
  income: number;
  housing: Housing;
  rent: number;
  savings: number;
  homeSqm: number;
  otherSqm: number;
  mortgage: number;
  /** TRY per EUR. */
  rate: number;
};

export type IseeResult = {
  scale: number;
  incomeEur: number;
  rentDeduction: number;
  isr: number;
  savingsEur: number;
  homeEur: number;
  otherEur: number;
  mortgageEur: number;
  /** Assets with every allowance an Italian ISEE grants (best case). */
  ispLow: number;
  /** Assets with no allowance beyond mortgage (cautious case). */
  ispHigh: number;
  iseeLow: number;
  iseeHigh: number;
  ispeLow: number;
  ispeHigh: number;
};

const pos = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

export function equivalenceScale(members: number, children: number, workingParents: boolean, disabled: number) {
  const n = Math.max(1, Math.round(members));
  const base = n <= R.scale.length ? R.scale[n - 1] : R.scale[R.scale.length - 1] + R.extraMember * (n - R.scale.length);
  const kids = Math.min(Math.max(0, children), n);
  const childBonus = kids >= 5 ? R.childSurcharge[5] : (R.childSurcharge[kids] ?? 0);
  return base + childBonus + (workingParents && kids > 0 ? R.workingParents : 0) + R.disability * Math.max(0, disabled);
}

export function computeIsee(i: IseeInput): IseeResult {
  const rate = pos(i.rate) || R.rate.value;
  const eur = (try_: number) => pos(try_) / rate;
  const kids = Math.min(Math.max(0, i.children), i.members);
  const extraKids = Math.max(0, kids - 2);

  const incomeEur = eur(i.income);
  // Rent is deducted only when the family rents, and never when it is at least the whole income.
  const rentEur = i.housing === "rent" ? eur(i.rent) : 0;
  const rentDeduction = rentEur > 0 && rentEur < incomeEur ? Math.min(rentEur, R.rentCap + R.rentCapPerChild * extraKids) : 0;
  const isr = Math.max(0, incomeEur - rentDeduction);

  const savingsEur = eur(i.savings);
  const homeEur = i.housing === "own" ? pos(i.homeSqm) * R.perSqm : 0;
  const otherEur = pos(i.otherSqm) * R.perSqm;
  const mortgageEur = eur(i.mortgage);

  // Residual mortgage is deducted from the family home first, then from other buildings.
  const homeNet = Math.max(0, homeEur - mortgageEur);
  const otherNet = Math.max(0, otherEur - Math.max(0, mortgageEur - homeEur));

  const ispHigh = savingsEur + homeNet + otherNet;

  const f = R.savingsFranchise;
  const savingsAllowance = Math.min(f.base + f.perMember * (Math.max(1, i.members) - 1), f.max) + f.perChild * extraKids;
  const homeAllowance = R.homeFranchise.base + R.homeFranchise.perChild * extraKids;
  const homeCounted = homeNet > homeAllowance ? (homeNet - homeAllowance) * R.homeFranchise.excessShare : 0;
  const ispLow = Math.max(0, savingsEur - savingsAllowance) + homeCounted + otherNet;

  const scale = equivalenceScale(i.members, kids, i.workingParents, i.disabled);
  return {
    scale,
    incomeEur,
    rentDeduction,
    isr,
    savingsEur,
    homeEur,
    otherEur,
    mortgageEur,
    ispLow,
    ispHigh,
    iseeLow: (isr + 0.2 * ispLow) / scale,
    iseeHigh: (isr + 0.2 * ispHigh) / scale,
    ispeLow: ispLow / scale,
    ispeHigh: ispHigh / scale,
  };
}

export type Verdict = "below" | "edge" | "above";

export function verdict(r: IseeResult): Verdict {
  const fits = (isee: number, ispe: number) => isee <= R.limits.isee && ispe <= R.limits.ispe;
  if (fits(r.iseeHigh, r.ispeHigh)) return "below";
  if (fits(r.iseeLow, r.ispeLow)) return "edge";
  return "above";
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
