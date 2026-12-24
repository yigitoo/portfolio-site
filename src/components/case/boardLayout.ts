/** Birimsiz kutu: bütün değerler panonun kendi eni ve boyunun yüzdesi */
export type Box = { x: number; y: number; w: number; h: number };
export type Board = { ratio: number; boxes: Box[] };

type Fit = {
  /** Satırların hedeflenen en/boy oranı, sırayla döner: geniş satırı sık satır izler */
  targets: number[];
  /** Bir görselin inebileceği en küçük genişlik payı */
  narrowest: number;
  /** Bir satırdaki en çok sütun */
  most: number;
  /** Satır bundan dik olamaz: tek başına kalan görsel ekranı aşmaz, artan pay kırpılır */
  lowest: number;
};
export const DESKTOP: Fit = { targets: [2.05, 2.75, 2.3], narrowest: 0.2, most: 4, lowest: 1.64 };
export const MOBILE: Fit = { targets: [1.35, 1.75], narrowest: 0.42, most: 3, lowest: 0.8 };

type Row = { h: number; cost: number; boxes: Box[] };

/** Bir satırın bütün dizilişleri: yan yana ya da komşu iki yatay görsel üst üste */
function rows(ratios: number[], target: number, { narrowest, lowest }: Fit): Row[] {
  const plain = ratios.map((r) => [r]);
  const stacked = ratios.length < 3 ? [] : ratios.slice(1).flatMap((r, i) =>
    Math.min(r, ratios[i]) < 1.2 ? [] : [[...plain.slice(0, i), [ratios[i], r], ...plain.slice(i + 2)]],
  );
  return [plain, ...stacked].map((columns) => {
    const widths = columns.map((c) => 1 / c.reduce((sum, r) => sum + 1 / r, 0));
    const total = widths.reduce((a, b) => a + b);
    const ratio = Math.max(total, lowest);
    const h = 1 / ratio;
    let x = 0;
    const boxes = columns.flatMap((column, i) => {
      const w = widths[i] / total;
      const tall = column.reduce((sum, r) => sum + 1 / r, 0);
      let y = 0;
      const cells = column.map((r) => {
        const box = { x, y, w, h: (h / r) / tall };
        y += box.h;
        return box;
      });
      x += w;
      return cells;
    });
    const squeeze = Math.max(0, ...widths.map((w) => narrowest - w / total));
    return { h, boxes, cost: Math.log(total / target) ** 2 + squeeze * 4 + (ratio / total - 1) * 3 };
  });
}

/** Görselleri sırasını bozmadan satırlara böler. Her satır eni tam doldurur, sayı ne olursa olsun boşluk kalmaz. */
export function arrange(ratios: number[], fit: Fit): Board {
  const search = (from: number, depth: number): { cost: number; rows: Row[] } => {
    if (from === ratios.length) return { cost: 0, rows: [] };
    let best = { cost: Infinity, rows: [] as Row[] };
    for (let n = 1; n <= Math.min(fit.most, ratios.length - from); n++) {
      const rest = search(from + n, depth + 1);
      for (const row of rows(ratios.slice(from, from + n), fit.targets[depth % fit.targets.length], fit)) {
        if (row.cost + rest.cost < best.cost) best = { cost: row.cost + rest.cost, rows: [row, ...rest.rows] };
      }
    }
    return best;
  };
  const found = search(0, 0).rows;
  const height = found.reduce((sum, r) => sum + r.h, 0);
  let top = 0;
  const boxes = found.flatMap((row) => {
    const placed = row.boxes.map((b) => ({ x: b.x * 100, w: b.w * 100, y: ((top + b.y) / height) * 100, h: (b.h / height) * 100 }));
    top += row.h;
    return placed;
  });
  return { ratio: 1 / height, boxes };
}
