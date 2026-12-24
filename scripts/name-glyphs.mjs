// "yiğit gümüş" adını harf gövdesi ve işaret (nokta, breve, umlaut, sedilla) olarak ayrı SVG path'lerine böler.
// Kullanım: bun scripts/name-glyphs.mjs <font.ttf> > src/lib/name-glyphs.json
import { readFileSync } from "node:fs";
import opentype from "opentype.js";

const [fontPath] = process.argv.slice(2);
const buf = readFileSync(fontPath);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
const SIZE = 200;
const TRACK = -6;
const BASE = { i: "ı", ğ: "g", ü: "u", ş: "s" };
const KIND = { i: "dot", ğ: "breve", ü: "umlaut", ş: "cedilla" };

const contours = (path) => {
  const out = [];
  for (const c of path.commands) {
    if (c.type === "M") out.push([]);
    out.at(-1).push(c);
  }
  return out;
};
const toPath = (cs) => {
  const p = new opentype.Path();
  p.commands = cs.flat();
  return p;
};
const box = (cs) => {
  const b = toPath(cs).getBoundingBox();
  return [b.x1, b.y1, b.x2, b.y2].map((n) => +n.toFixed(1));
};

const words = "yiğit gümüş".split(" ").map((word) => {
  let x = 0;
  const letters = [...word].map((ch, i, all) => {
    const g = font.charToGlyph(ch);
    const cs = contours(g.getPath(x, 0, SIZE));
    let body = cs;
    let marks = [];
    if (BASE[ch]) {
      const n = contours(font.charToGlyph(BASE[ch]).getPath(0, 0, SIZE)).length;
      const isMark = (c) => {
        const b = box([c]);
        return ch === "ş" ? b[3] > SIZE * 0.05 : b[3] < -SIZE * 0.55;
      };
      marks = cs.filter(isMark);
      body = cs.filter((c) => !isMark(c));
      if (body.length !== n) console.error("contour mismatch", ch, body.length, n);
    }
    const next = all[i + 1];
    const kern = next ? font.getKerningValue(g, font.charToGlyph(next)) : 0;
    const letter = {
      ch,
      body: toPath(body).toPathData(1),
      marks: marks.map((m) => ({ kind: KIND[ch], d: toPath([m]).toPathData(1), box: box([m]) })),
    };
    x += ((g.advanceWidth + kern) / font.unitsPerEm) * SIZE + TRACK;
    letter.box = box(cs);
    return letter;
  });
  const bs = letters.map((l) => l.box);
  return {
    word,
    box: [Math.min(...bs.map((b) => b[0])), Math.min(...bs.map((b) => b[1])), Math.max(...bs.map((b) => b[2])), Math.max(...bs.map((b) => b[3]))],
    letters,
  };
});
console.log(JSON.stringify(words));
