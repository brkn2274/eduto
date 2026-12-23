import { computeIsee, fits, grantFor, type IseeCase, type IseeInput } from "./isee";
import { iseeRules } from "./content";

/**
 * "Burs testi": the four-question version of the ISEE calculator. Each answer is a band, not a figure, so the
 * estimate is worked out twice, at the bottom and at the top of every band, with the same method as the full
 * calculator. Only when both ends agree does the test give a clear answer.
 */
export type Band = { value: string; label: string; from: Partial<IseeInput>; to: Partial<IseeInput> | null };
export type QuickAnswers = { members: number; income: string; homes: string; savings: string };
export type QuickState = "uygun" | "sinirda" | "ustunde";
export type QuickResult = { state: QuickState; low: IseeCase; high: IseeCase | null; grant: { min: number; max: number } };

/** Gross yearly income of the whole household, in lira. `to: null` = no upper end. */
export const incomeBands: Band[] = [
  { value: "g1", label: "600 bin TL'ye kadar", from: { wage: 0 }, to: { wage: 600_000 } },
  { value: "g2", label: "600 bin – 1,2 milyon TL", from: { wage: 600_000 }, to: { wage: 1_200_000 } },
  { value: "g3", label: "1,2 – 2 milyon TL", from: { wage: 1_200_000 }, to: { wage: 2_000_000 } },
  { value: "g4", label: "2 – 3 milyon TL", from: { wage: 2_000_000 }, to: { wage: 3_000_000 } },
  { value: "g5", label: "3 – 4,5 milyon TL", from: { wage: 3_000_000 }, to: { wage: 4_500_000 } },
  { value: "g6", label: "4,5 milyon TL'den fazla", from: { wage: 4_500_000 }, to: null },
];

/** The home the family lives in has a large allowance; every other building counts in full. That is why this asks how many. */
export const homeBands: Band[] = [
  { value: "e0", label: "Evimiz yok", from: { housing: "other" }, to: { housing: "other" } },
  { value: "e1", label: "Tek ev, 120 m²'ye kadar", from: { housing: "own", homeSqm: 0 }, to: { housing: "own", homeSqm: 120 } },
  { value: "e2", label: "Tek ev, 120–250 m²", from: { housing: "own", homeSqm: 120 }, to: { housing: "own", homeSqm: 250 } },
  { value: "e3", label: "İki ev (ya da ev + yazlık)", from: { housing: "own", homeSqm: 80, otherSqm: 50 }, to: { housing: "own", homeSqm: 180, otherSqm: 130 } },
  { value: "e4", label: "Üç ya da daha fazla", from: { housing: "own", homeSqm: 80, otherSqm: 130 }, to: null },
];

export const savingsBands: Band[] = [
  { value: "b1", label: "300 bin TL'ye kadar", from: { savings: 0 }, to: { savings: 300_000 } },
  { value: "b2", label: "300 bin – 1 milyon TL", from: { savings: 300_000 }, to: { savings: 1_000_000 } },
  { value: "b3", label: "1 – 3 milyon TL", from: { savings: 1_000_000 }, to: { savings: 3_000_000 } },
  { value: "b4", label: "3 milyon TL'den fazla", from: { savings: 3_000_000 }, to: null },
];

const base = (members: number): IseeInput => ({
  members,
  children: 1,
  workingParents: false,
  disabled: 0,
  wage: 0,
  otherIncome: 0,
  bonus: "unsure",
  housing: "other",
  rent: 0,
  savings: 0,
  homeSqm: 0,
  otherSqm: 0,
  mortgage: 0,
  rate: iseeRules.rate.value,
});

export function quickEstimate(a: QuickAnswers): QuickResult {
  const picked = [
    incomeBands.find((b) => b.value === a.income),
    homeBands.find((b) => b.value === a.homes),
    savingsBands.find((b) => b.value === a.savings),
  ].filter((b): b is Band => Boolean(b));
  const low = computeIsee(picked.reduce((i, b) => ({ ...i, ...b.from }), base(a.members))).low;
  const open = picked.some((b) => b.to === null);
  const high = open ? null : computeIsee(picked.reduce((i, b) => ({ ...i, ...b.to }), base(a.members))).high;

  const state: QuickState = high && fits(high) ? "uygun" : fits(low) ? "sinirda" : "ustunde";
  return {
    state,
    low,
    high,
    grant: { min: state === "uygun" && high ? grantFor(high.isee, false) : 0, max: state === "ustunde" ? 0 : grantFor(low.isee, false) },
  };
}
