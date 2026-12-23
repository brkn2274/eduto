import { guide } from "./content";
import { ask, sources, type Answer } from "./tools-content";

/** Lower case, no Turkish accents: "Çıkar mı?" and "cikar mi" match. */
export const plain = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

// Words that appear in any question and say nothing about its subject
const STOP = new Set("ve ile de da mi mu ne bir bu su o icin ben benim bana biz bize siz var yok olur olmali gerekir gerekiyor gerekli kac nasil nerede nereden hangi zaman nedir neler kadar en cok daha sonra once ya ama olarak italya italyada icinde yapmaliyim yapmam almam lazim istiyorum acaba peki".split(" "));

// Our answers are about Italy only: a question that names another country gets no answer.
const ELSEWHERE = /\b(alman|fransa|fransiz|ispany|ingiltere|amerika|abd|hollanda|polonya|kanada|avustur|macaristan|belcika|isvicre|isvec|cekya|portekiz)/;

// Turkish adds endings: "belgelerini" should find "belge". Comparing the first letters is enough for a list this short.
const stem = (w: string) => (w.length > 5 ? w.slice(0, 5) : w);
const words = (s: string) => plain(s).split(" ").filter((w) => w.length > 1);
const stems = (s: string) => new Set(words(s).map(stem));

type Entry = { answer: Answer; title: Set<string>; extra: Set<string>; body: Set<string> };

// Glossary terms answer "X nedir?" when no written answer covers the term.
const glossary = (guide.topics.find((t) => t.id === "sozluk")?.terms ?? []).map(
  (t, i): Answer => ({ id: `terim-${i}`, q: `${t.term} nedir?`, words: t.term, a: t.meaning, fresh: "not", sources: [sources.guide], link: { label: "Sözlüğün tamamı", href: "/#rehber-sozluk" } }),
);

const entries: Entry[] = [...ask.answers, ...glossary].map((answer) => ({ answer, title: stems(answer.q), extra: stems(answer.words), body: stems(answer.a) }));

// A word found in few answers says more than one found in many.
const df = new Map<string, number>();
for (const e of entries) for (const w of new Set([...e.title, ...e.extra, ...e.body])) df.set(w, (df.get(w) ?? 0) + 1);
const weight = (n: number) => Math.log(1 + entries.length / n);

/** The indexed words a typed word stands for: "bursun" → "burs", "kira" → "kiral" (kiralama). */
const matches = (t: string) => [...df.keys()].filter((w) => w === t || (Math.min(w.length, t.length) >= 4 && (w.startsWith(t) || t.startsWith(w))));

/**
 * Best answers for a question, best first. Empty when nothing fits well enough: saying "we don't know" beats
 * showing an answer to a different question.
 */
export function findAnswers(question: string, count = 3): Answer[] {
  if (ELSEWHERE.test(plain(question))) return [];
  const terms = [...new Set(words(question).filter((w) => !STOP.has(w)).map(stem))];
  if (!terms.length) return [];
  const known = terms.map(matches).filter((m) => m.length);
  // More than half of the subject words are unknown to us: do not guess.
  if (known.length * 2 < terms.length) return [];
  return entries
    .map((e) => {
      let score = 0;
      let hits = 0;
      for (const forms of known) {
        const has = (set: Set<string>) => forms.some((w) => set.has(w));
        const s = has(e.title) ? 3 : has(e.extra) ? 2.5 : has(e.body) ? 0.8 : 0;
        if (s > 0.8) hits++;
        score += s * weight(Math.max(...forms.map((w) => df.get(w) ?? 1)));
      }
      // A written, sourced answer wins over a one-line glossary entry on the same word
      return { answer: e.answer, score: e.answer.id.startsWith("terim-") ? score * 0.6 : score, hits };
    })
    .filter((x) => x.hits > 0 && x.hits * 2 >= known.length)
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((x) => x.answer);
}
