export type Side = "start" | "end";

/** Şeridin iki ucunda yazının üstüne düşen noktalar: rengin değişeceği an bunlara bakılarak bulunur */
export const navPoints = (width: number): [Side, { x: number; y: number }][] => [
  // Sol grup: iki çizgi ve isim. Nokta ikisinin ortasına düşer
  ["start", { x: width < 768 ? 95 : 140, y: 36 }],
  ["end", { x: width - 140, y: 36 }],
];

/**
 * Menünün yazı rengi. Renkli bir pano üst şeridin altına girince o panonun ink değeri verilir;
 * null sayfanın kendi rengine ve kâğıt zeminine döner. Renk ekranı bir kenardan kaplarken
 * "start" (isim) ve "end" (bağlantılar) ayrı ayrı verilebilir. Her karede çağrılabilir.
 */
export function setNavInk(color: string | null, side?: Side) {
  const root = document.documentElement;
  for (const s of side ? [side] : (["start", "end"] as const)) {
    const name = `--nav-ink-${s}`;
    if (root.style.getPropertyValue(name) === (color ?? "")) continue;
    if (color) root.style.setProperty(name, color);
    else root.style.removeProperty(name);
  }
  const onPanel = !!(root.style.getPropertyValue("--nav-ink-start") || root.style.getPropertyValue("--nav-ink-end"));
  if (onPanel !== root.hasAttribute("data-panel-ink")) root.toggleAttribute("data-panel-ink", onPanel);
}
