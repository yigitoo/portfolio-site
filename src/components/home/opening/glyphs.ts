import glyphs from "@/lib/name-glyphs.json";

/** İşaretler soldan sağa sıralı: açılışta bu sırayla inerler */
export const words = glyphs.map((w) => ({
  ...w,
  letters: w.letters.map((l) => ({ ...l, marks: [...l.marks].sort((a, b) => a.box[0] - b.box[0]) })),
}));

/** Yolculuğa çıkan nokta: "yiğit"in ilk i'si */
export const HOME_WORD = 0;
export const HOME_LETTER = 1;
export const homeDot = words[HOME_WORD].letters[HOME_LETTER].marks[0];

export const viewBox = ([x1, y1, x2, y2]: number[]) => `${x1} ${y1} ${x2 - x1} ${y2 - y1}`;
export const center = ([x1, y1, x2, y2]: number[]) => ({ x: (x1 + x2) / 2, y: (y1 + y2) / 2 });

/** Nokta daireye dönüştüğünde yarıçapı (harf biriminde) */
export const DOT_R = 16;
const { x, y } = center(homeDot.box);
export const circlePath = `M${x} ${y - DOT_R}a${DOT_R} ${DOT_R} 0 0 1 0 ${2 * DOT_R}a${DOT_R} ${DOT_R} 0 0 1 0 ${-2 * DOT_R}Z`;
