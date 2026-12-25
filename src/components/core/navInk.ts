/** Şeridin üç yeri: isim, yazılı bağlantılar (yalnızca geniş ekranda), sağdaki düğmeler */
export type Side = "start" | "middle" | "end";
const SIDES: Side[] = ["start", "middle", "end"];

/** Her yerin yazısının ortasına düşen nokta: rengin değişeceği an bunlara bakılarak bulunur */
export const navPoints = (width: number): [Side, { x: number; y: number }][] => [
  // Sol grup: iki çizgi ve isim. Nokta ikisinin ortasına düşer
  ["start", { x: width < 768 ? 95 : 140, y: 36 }],
  ...(width < 1024 ? [] : [["middle", { x: width - 372, y: 36 }] as [Side, { x: number; y: number }]]),
  ["end", { x: width - 140, y: 36 }],
];

/** Kök elemana "--ad-yer" değişkenlerini yazar, en az biri varken data-ad özniteliğini tutar */
const inkLayer = (name: string) => (color: string | null, side?: Side) => {
  const root = document.documentElement;
  for (const s of side ? [side] : SIDES) {
    const key = `--${name}-${s}`;
    if (root.style.getPropertyValue(key) === (color ?? "")) continue;
    if (color) root.style.setProperty(key, color);
    else root.style.removeProperty(key);
  }
  const on = SIDES.some((s) => root.style.getPropertyValue(`--${name}-${s}`));
  if (on !== root.hasAttribute(`data-${name}`)) root.toggleAttribute(`data-${name}`, on);
};

/**
 * Menünün yazı rengi. Renkli bir pano üst şeridin altına girince o panonun ink değeri verilir;
 * null sayfanın kendi rengine ve kâğıt zeminine döner. Renk ekranı bir noktadan ya da kenardan kaplarken
 * her yer ayrı ayrı verilebilir. Her karede çağrılabilir.
 */
export const setNavInk = inkLayer("nav-ink");

/** Geçiş perdesi menünün altından geçerken yazının rengi. Sayfaların verdiği rengin üstünde durur, kalkınca o geri gelir. */
export const setFloodInk = inkLayer("flood-ink");
