import { useEffect, useState } from "react";
import { plan, type Stop, type Task } from "./tools-content";

/** The visitor's own plan. Kept in this browser only (localStorage); nothing in it identifies a person. */
export type Level = "lisans" | "yuksek-lisans";
export type PlanState = { level: Level; year: number; burs: boolean; done: string[] };

const KEY = "eduto-plan";
const EVENT = "eduto:plan";
const ids = new Set(plan.stops.flatMap((s) => s.tasks.map((t) => t.id)));

/** Intake years that can still be planned: this September until June, otherwise the next one. */
export function planYears(now = new Date()): number[] {
  const first = now.getMonth() < 6 ? now.getFullYear() : now.getFullYear() + 1;
  return [first, first + 1];
}
const fresh = (): PlanState => ({ level: "lisans", year: planYears()[0], burs: true, done: [] });

function clean(raw: unknown): PlanState | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const years = planYears();
  return {
    level: r.level === "yuksek-lisans" ? "yuksek-lisans" : "lisans",
    year: years.includes(Number(r.year)) ? Number(r.year) : years[0],
    burs: r.burs !== false,
    done: Array.isArray(r.done) ? [...new Set(r.done.filter((x): x is string => typeof x === "string" && ids.has(x)))] : [],
  };
}

export function loadPlan(): PlanState {
  try {
    return clean(JSON.parse(localStorage.getItem(KEY) || "null")) ?? fresh();
  } catch {
    return fresh();
  }
}
export function savePlan(p: PlanState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage unavailable: the plan lasts until the page closes */
  }
  window.dispatchEvent(new CustomEvent(EVENT));
}
export function clearPlan() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nothing to clear */
  }
}

export function usePlan() {
  const [state, setState] = useState<PlanState>(loadPlan);
  // Another tab changed the plan
  useEffect(() => {
    const onStorage = (e: StorageEvent) => e.key === KEY && setState(loadPlan());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  const update = (patch: Partial<PlanState>) =>
    setState((p) => {
      const next = { ...p, ...patch };
      savePlan(next);
      return next;
    });
  const reset = () => {
    clearPlan();
    setState(fresh());
  };
  return { state, update, reset };
}

export const applies = (t: Task, p: PlanState) => (!t.only || t.only === p.level) && (!t.burs || p.burs);

/** The stops with the jobs that apply to this visitor; a stop without jobs is left out. */
export function stopsFor(p: PlanState): (Stop & { left: number })[] {
  return plan.stops
    .map((s) => {
      const tasks = s.tasks.filter((t) => applies(t, p));
      return { ...s, tasks, left: tasks.filter((t) => !p.done.includes(t.id)).length };
    })
    .filter((s) => s.tasks.length);
}

/** "#plan=lisans.2027.1.hedef-liste,sinav-dil": opens the same plan on another device. */
export const encodePlan = (p: PlanState) => `plan=${p.level}.${p.year}.${p.burs ? 1 : 0}.${p.done.join(",")}`;
export function decodePlan(hash: string): PlanState | null {
  const m = hash.match(/^#?plan=(lisans|yuksek-lisans)\.(\d{4})\.([01])\.([\w,-]*)$/);
  return m ? clean({ level: m[1], year: Number(m[2]), burs: m[3] === "1", done: m[4].split(",") }) : null;
}
