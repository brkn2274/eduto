import type { Prefill } from "./components/Finder";

/** Hands a summary from /planim or /veliler to the form on the home page. Same tab only; read once. */
const KEY = "eduto-on-bilgi";

export function storePrefill(p: Prefill) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage unavailable: the form simply opens empty */
  }
}

export function takePrefill(): Prefill | null {
  try {
    const raw = JSON.parse(sessionStorage.getItem(KEY) || "null");
    sessionStorage.removeItem(KEY);
    if (!raw || typeof raw !== "object") return null;
    return {
      level: raw.level === "lisans" || raw.level === "yuksek-lisans" ? raw.level : undefined,
      message: typeof raw.message === "string" ? raw.message.slice(0, 600) : undefined,
    };
  } catch {
    return null;
  }
}
