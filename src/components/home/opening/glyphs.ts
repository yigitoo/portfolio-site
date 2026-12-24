import glyphs from "@/lib/name-glyphs.json";

/** Tek kelime: "yigito" */
export const [name] = glyphs;

/** Yolculuğa çıkan nokta: ilk i'ninki */
export const homeLetter = name.letters.find((l) => l.marks.length)!;
export const homeDot = homeLetter.marks[0];

const [x1, y1, x2, y2] = name.box;
export const viewBox = `${x1} ${y1} ${x2 - x1} ${y2 - y1}`;
export const center = ([x1, y1, x2, y2]: number[]) => ({ x: (x1 + x2) / 2, y: (y1 + y2) / 2 });

/** Nokta daireye dönüştüğünde yarıçapı (harf biriminde) */
export const DOT_R = 16;
const { x, y } = center(homeDot.box);
export const circlePath = `M${x} ${y - DOT_R}a${DOT_R} ${DOT_R} 0 0 1 0 ${2 * DOT_R}a${DOT_R} ${DOT_R} 0 0 1 0 ${-2 * DOT_R}Z`;

/** Ekranda ölçülen isimden noktanın ortası ve harf ölçeği */
export function homeOnScreen(svg: Element) {
  const box = svg.getBoundingClientRect();
  const scale = box.width / (x2 - x1);
  return { x: box.left + (x - x1) * scale, y: box.top + (y - y1) * scale, scale };
}
