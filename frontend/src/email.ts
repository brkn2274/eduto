// Common providers; a near miss ("gmial.com", "hotmal.com", "gmail.con") gets a "Bunu mu demek istediniz?" hint.
const MAIL_DOMAINS = ["gmail.com", "hotmail.com", "outlook.com", "yahoo.com", "icloud.com", "yandex.com", "live.com", "msn.com", "hotmail.com.tr", "outlook.com.tr", "yahoo.com.tr", "mail.com", "gmx.com", "gmx.de", "aol.com", "proton.me", "protonmail.com", "me.com"];

function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

export function emailSuggestion(email: string): string {
  const at = email.trim().lastIndexOf("@");
  if (at < 1) return "";
  const local = email.trim().slice(0, at);
  const domain = email.trim().slice(at + 1).toLowerCase();
  if (!domain.includes(".") || domain.length < 5 || MAIL_DOMAINS.includes(domain)) return "";
  let best = "";
  let bestD = 3;
  for (const known of MAIL_DOMAINS) {
    const dd = distance(domain, known);
    if (dd < bestD) [best, bestD] = [known, dd];
  }
  return best ? `${local}@${best}` : "";
}
