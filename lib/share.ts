import { E, CATS, ENTRIES, PEOPLE, typeOf, type Person } from "./derive";
import { CARET_PATH } from "@/components/Brand";

/* 1080×1920 image of someone's Wrapped, drawn in the brand: navy and the caret. */
export async function downloadCard(who: Person) {
  const css = getComputedStyle(document.documentElement);
  const SANS = `${css.getPropertyValue("--font-archivo").trim() || "Archivo"}, system-ui, sans-serif`;
  const SERIF = `${css.getPropertyValue("--font-serif").trim() || "Georgia"}, Georgia, serif`;
  try {
    await Promise.all([
      document.fonts.load(`800 100px ${SANS}`), document.fonts.load(`600 100px ${SANS}`),
      document.fonts.load(`italic 500 100px ${SERIF}`),
    ]);
  } catch {}

  const cv = document.createElement("canvas");
  cv.width = 1080; cv.height = 1920;
  const g = cv.getContext("2d")!;
  const DAGAT = "#0A1F5C", LANGIT = "#1F47D6", ULAP = "#9CC2FF", ARAW = "#FFD23F";
  const caret = new Path2D(CARET_PATH);
  const drawCaret = (x: number, y: number, h: number, color: string) => {
    const s = h / 76;
    g.save(); g.translate(x - 16 * s, y - 12 * s); g.scale(s, s); g.fillStyle = color; g.fill(caret); g.restore();
  };
  const fit = (str: string, font: (n: number) => string, start: number, max: number) => {
    let n = start; for (; n > 40; n -= 4) { g.font = font(n); if (g.measureText(str).width <= max) break; } return n;
  };

  g.fillStyle = DAGAT; g.fillRect(0, 0, 1080, 1920);
  drawCaret(560, 1380, 760, LANGIT);                 // the sun, rising behind

  drawCaret(90, 110, 56, ARAW);
  g.fillStyle = ULAP; g.font = `600 34px ${SANS}`; g.fillText("Filipinolohiya Wrapped 2026", 170, 158);

  // name, up to two lines
  const words = who.name.split(" ");
  const half = Math.ceil(words.length / 2);
  const lines = words.length > 2 ? [words.slice(0, half).join(" "), words.slice(half).join(" ")] : [who.name];
  const size = Math.min(...lines.map(l => fit(l, n => `800 ${n}px ${SANS}`, 128, 900)));
  g.fillStyle = "#fff"; g.font = `800 ${size}px ${SANS}`;
  lines.forEach((l, i) => g.fillText(l, 90, 380 + i * size * 1.02));
  const afterName = 380 + (lines.length - 1) * size * 1.02;

  g.fillStyle = ARAW; g.font = `600 46px ${SANS}`; g.fillText(typeOf(who).name, 90, afterName + 90);

  // the three words
  let y = afterName + 290;
  who.words.forEach(w => {
    const e = E[w];
    drawCaret(90, y - 34, 30, ARAW);
    g.fillStyle = ULAP; g.font = `600 38px ${SANS}`; g.fillText(CATS[e.cat], 140, y);
    const fs = fit(e.term, n => `800 ${n}px ${SANS}`, 120, 900);
    g.fillStyle = "#fff"; g.font = `800 ${fs}px ${SANS}`; g.fillText(e.term, 86, y + fs * 1.02);
    y += 120 + fs * 1.1;
  });

  g.fillStyle = ULAP; g.font = `600 32px ${SANS}`;
  g.fillText(`BSCS 1-3 · ${ENTRIES.length} salita · ${PEOPLE.length} na estudyante`, 90, 1830);

  const a = document.createElement("a");
  a.download = `filipinolohiya-${who.first.toLowerCase()}.png`;
  a.href = cv.toDataURL("image/png");
  a.click();
}
