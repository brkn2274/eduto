import { quick } from "./tools-content";
import type { QuickState } from "./quick";

/** /veliler opens with a short summary of the result. The address carries the level only, never the answers. */
export const parentLink = (state: QuickState) => `${window.location.origin}/veliler#sonuc=${state}`;

const W = 1080;
const H = 1350;

/** The result as a 4:5 picture for Instagram or WhatsApp. Drawn in the browser; nothing is sent anywhere. */
export async function drawResultCard(state: QuickState, grant: string): Promise<Blob | null> {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext("2d");
  if (!c) return null;
  await Promise.all([document.fonts.load('500 96px "Cormorant Garamond"', "ğış"), document.fonts.load('italic 400 48px "Cormorant Garamond"', "ğış"), document.fonts.load('500 30px "Jost"', "ğış"), document.fonts.load('400 34px "Jost"', "ğış")]).catch(() => {});

  const s = quick.states[state];
  c.fillStyle = "#224629";
  c.fillRect(0, 0, W, H);
  c.fillStyle = "#f8ebd1";
  c.fillRect(56, 56, W - 112, H - 112);
  // Tricolore, top edge of the sheet
  ["#009246", "#f4f1e8", "#ce2b37"].forEach((col, i) => {
    c.fillStyle = col;
    c.fillRect(56 + (i * (W - 112)) / 3, 56, (W - 112) / 3, 12);
  });

  const crest = await loadImage("/brand/eduto-crest-512.png");
  if (crest) {
    c.save();
    c.beginPath();
    c.arc(W / 2, 236, 92, 0, Math.PI * 2);
    c.clip();
    c.drawImage(crest, W / 2 - 92, 144, 184, 184);
    c.restore();
  }

  c.textAlign = "center";
  const spaced = c as CanvasRenderingContext2D & { letterSpacing?: string };
  const text = (value: string, y: number, font: string, colour: string, spacing = "0px") => {
    c.font = font;
    c.fillStyle = colour;
    if ("letterSpacing" in spaced) spaced.letterSpacing = spacing;
    c.fillText(value, W / 2, y);
  };
  text("İTALYA BURS TESTİ", 412, '500 28px "Jost", sans-serif', "#b12f3b", "7px");

  let y = 530;
  for (const line of wrap(c, s.title, 820, '500 88px "Cormorant Garamond", serif')) {
    text(line, y, '500 88px "Cormorant Garamond", serif', "#2f5d37");
    y += 92;
  }
  if (grant) {
    y += 34;
    c.fillStyle = "#b2ce56";
    c.fillRect(140, y - 40, W - 280, 178);
    text("TAHMİNİ BURS", y + 18, '500 26px "Jost", sans-serif', "#224629", "6px");
    text(grant, y + 88, '500 52px "Jost", sans-serif', "#17351f");
    y += 200;
  }
  text("Ön tahmindir, burs hakkı vermez.", H - 268, 'italic 400 40px "Cormorant Garamond", serif', "#4a5d4c");
  text(quick.region, H - 218, '400 28px "Jost", sans-serif', "#4a5d4c");
  text("Siz de deneyin", H - 146, '400 30px "Jost", sans-serif', "#17351f");
  text(window.location.host, H - 102, '500 36px "Jost", sans-serif', "#2f5d37");

  return new Promise((done) => canvas.toBlob(done, "image/png"));
}

function wrap(c: CanvasRenderingContext2D, value: string, width: number, font: string) {
  c.font = font;
  const lines: string[] = [];
  let line = "";
  for (const word of value.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && c.measureText(next).width > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  return [...lines, line];
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((done) => {
    const img = new Image();
    img.onload = () => done(img);
    img.onerror = () => done(null);
    img.src = src;
  });
}
