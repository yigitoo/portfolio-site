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

/**
 * Menünün yazı rengi. Renkli bir pano üst şeridin altına girince o panonun ink değeri verilir;
 * null sayfanın kendi rengine ve kâğıt zeminine döner. Renk ekranı bir noktadan ya da kenardan kaplarken
 * her yer ayrı ayrı verilebilir. Her karede çağrılabilir.
 */
export function setNavInk(color: string | null, side?: Side) {
  const root = document.documentElement;
  for (const s of side ? [side] : SIDES) {
    const name = `--nav-ink-${s}`;
    if (root.style.getPropertyValue(name) === (color ?? "")) continue;
    if (color) root.style.setProperty(name, color);
    else root.style.removeProperty(name);
  }
  const onPanel = SIDES.some((s) => root.style.getPropertyValue(`--nav-ink-${s}`));
  if (onPanel !== root.hasAttribute("data-panel-ink")) root.toggleAttribute("data-panel-ink", onPanel);
}
