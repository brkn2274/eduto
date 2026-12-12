import { useState } from "react";

/**
 * "Bağlantıyı kopyala": copies the address of one FAQ answer or guide topic, to paste into a DM.
 * On phones with a share sheet it opens that instead.
 */
export function CopyLink({ hash, title, className = "" }: { hash: string; title: string; className?: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${hash}`;
    history.replaceState(null, "", `#${hash}`);
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setDone(true);
      window.setTimeout(() => setDone(false), 2200);
    } catch {
      /* share sheet closed or clipboard blocked: the address bar now shows the link anyway */
    }
  };
  return (
    <button type="button" className={`copy-link ${className}`} onClick={copy}>
      <span aria-live="polite">{done ? "Kopyalandı" : "Bağlantıyı kopyala"}</span>
    </button>
  );
}
