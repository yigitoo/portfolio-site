/**
 * Beş hizmet, tek çizim: aynı yedi parça ve nokta her sahnede yer değiştirip yeni bir şey kurar.
 * Her parça, köşeleri ayrı ayrı yuvarlanan bir dikdörtgendir; bu yüzden sahneler arası her an da düzgün bir şekildir.
 */
export const SIZE = 640;

type Corners = number | [number, number, number, number];
/** Merkez x, merkez y, en, boy, köşeler (sol üstten saat yönünde), açı */
type Raw = [number, number, number, number, Corners, number?];
type Scene = { parts: Record<PartName, Raw>; dot: [number, number, number] };

/** Alttan üste çizim sırası */
export const partNames = ["plate", "blue", "warm", "soft", "stem", "bar", "chip"] as const;
export type PartName = (typeof partNames)[number];

export const sceneNames = ["Ürün", "Marka", "Web", "Mobil", "Altyapı"] as const;

/** Parçaların ilk hâli: henüz birbirini bulmamış fikirler */
const scattered: Scene = {
  parts: {
    plate: [330, 330, 210, 210, 105, 0],
    blue: [96, 150, 170, 170, [170, 0, 0, 0], -38],
    warm: [130, 520, 160, 160, [0, 160, 0, 0], 32],
    soft: [560, 400, 120, 70, 35, 48],
    stem: [530, 130, 170, 170, 0, 24],
    bar: [500, 560, 80, 190, 40, -116],
    chip: [310, 70, 70, 70, 35, 0],
  },
  dot: [330, 330, 40],
};

const scenes: Scene[] = [
  // Ürün: parçalar birbirine oturur, nokta yuvasını bulur
  {
    parts: {
      plate: [320, 320, 520, 520, 0],
      blue: [190, 190, 260, 260, [260, 0, 0, 0]],
      warm: [190, 450, 260, 260, [0, 260, 0, 0]],
      soft: [450, 515, 260, 130, [0, 65, 65, 0]],
      stem: [450, 190, 260, 260, 0],
      bar: [450, 385, 130, 260, [65, 65, 0, 0], -90],
      chip: [118, 522, 84, 84, 42],
    },
    dot: [450, 190, 72],
  },
  // Marka: üç gövde ve nokta "yi" işaretini yazar, renkler altına dizilir
  {
    parts: {
      plate: [320, 262, 508, 508, 254],
      blue: [196, 580, 104, 104, 52],
      warm: [320, 580, 104, 104, 52],
      soft: [444, 580, 104, 104, 52],
      stem: [276, 272, 82, 344, 0, 22],
      bar: [197, 204, 82, 196, 0, -22],
      chip: [440, 293, 82, 218, 0],
    },
    dot: [440, 126, 47],
  },
  // Web: görsel, iki satır başlık, metin ve düğme. Harf gövdeleri devrilip satır olur, o yüzden hâlâ dik ölçülüdür (açı 90)
  {
    parts: {
      plate: [320, 320, 500, 620, 0],
      blue: [320, 176, 444, 276, 0],
      warm: [424, 251, 236, 126, [118, 118, 0, 0]],
      soft: [244, 512, 292, 20, 10],
      stem: [264, 372, 56, 332, 0, 90],
      bar: [204, 446, 56, 212, 0, -90],
      chip: [172, 576, 52, 148, 26, 90],
    },
    dot: [336, 458, 16],
  },
  // Mobil: aynı sayfa telefona katlanır, nokta başparmağın altına gelir
  {
    parts: {
      plate: [320, 320, 324, 628, 62],
      blue: [320, 212, 276, 256, 38],
      warm: [360, 292, 150, 96, [75, 75, 0, 0]],
      soft: [320, 506, 276, 74, 37],
      stem: [282, 382, 34, 200, 17, 90],
      bar: [246, 430, 34, 128, 17, -90],
      chip: [320, 46, 24, 96, 12, 90],
    },
    dot: [416, 506, 27],
  },
  // Altyapı: katlar üst üste dizilir, nokta katlar arasında iner
  {
    parts: {
      plate: [320, 320, 580, 600, 0],
      blue: [320, 249, 500, 118, 59],
      warm: [320, 391, 500, 118, 59],
      soft: [320, 533, 500, 118, 59],
      stem: [320, 107, 118, 500, 59, 90],
      bar: [168, 391, 26, 124, 13, -90],
      chip: [168, 249, 26, 124, 13, 90],
    },
    dot: [511, 107, 33],
  },
];

/** Altyapı sahnesinde noktanın uğradığı son kat */
const RUN_TO = 533;

const corners = (r: Corners) => (typeof r === "number" ? [r, r, r, r] : r);
const flat = ([x, y, w, h, r, turn = 0]: Raw) => [x, y, w, h, ...corners(r), turn];
const frames = [scattered, ...scenes].map((s) => ({ parts: partNames.map((n) => flat(s.parts[n])), dot: s.dot as number[] }));

const n = (v: number) => +v.toFixed(2);

export type Part = { d: string; transform: string };
function toPart([x, y, w, h, tl, tr, br, bl, turn]: number[]): Part {
  const l = -w / 2, t = -h / 2, r = w / 2, b = h / 2;
  const arc = (q: number, ex: number, ey: number) => `A${n(q)} ${n(q)} 0 0 1 ${n(ex)} ${n(ey)}`;
  return {
    d: `M${n(l + tl)} ${n(t)}H${n(r - tr)}${arc(tr, r, t + tr)}V${n(b - br)}${arc(br, r - br, b)}H${n(l + bl)}${arc(bl, l, b - bl)}V${n(t + tl)}${arc(tl, l + tl, t)}Z`,
    transform: `translate(${n(x)} ${n(y)}) rotate(${n(turn)})`,
  };
}

/** Parçalar aynı anda kalkmaz: önce zemin, sonra gövdeler. Sıfır ve bir uçları değişmez, hepsi yerine tam oturur. */
const lead = [0.95, 0.35, 0, -0.35, 0.6, -0.15, -0.75];
const DOT_LEAD = -0.5;

function blend(rows: number[][], weights: number[], head: number) {
  const pull = weights.map((w, i) => w * w * Math.exp(head * i * 1.6));
  const sum = pull.reduce((a, b) => a + b, 0) || 1;
  return rows[0].map((_, k) => rows.reduce((v, row, i) => v + (row[k] * pull[i]) / sum, 0));
}

/**
 * weights: [dağınık, Ürün, Marka, Web, Mobil, Altyapı] ağırlıkları, toplamı 1.
 * run: Altyapı'da noktanın katlar arasındaki yolu (0-1).
 */
export function compose(weights: number[], run = 0) {
  const parts = partNames.map((_, k) => toPart(blend(frames.map((f) => f.parts[k]), weights, lead[k])));
  const [x, y, r] = blend(frames.map((f) => f.dot), weights, DOT_LEAD);
  const last = weights[weights.length - 1];
  return { parts, dot: { x, y: y + (RUN_TO - frames[frames.length - 1].dot[1]) * run * last, r } };
}

export const only = (scene: number) => frames.map((_, i) => (i === scene + 1 ? 1 : 0));
