/** Isı alanının üstündeki yazı, iki temada da aynı */
export const LIGHT = "#f3eef6";

/**
 * Hizmetler soğuktan sıcağa dizilir. range ThermalField aralığı, still aynı sıcaklığın durağan hali
 * (JS yokken ve hareket azaltılmışken), dot noktanın o duraktaki rengi. İlki sayfanın kapağı.
 */
export const temperatures = [
  { range: [0, 0.27], dot: "#ff1700", still: "#17021c, #2e0d66" },
  { range: [0.05, 0.39], dot: "#00e3f1", still: "#2e0d66, #2b39f2" },
  { range: [0.22, 0.53], dot: "#1fda3e", still: "#2b39f2, #7a199e" },
  { range: [0.36, 0.66], dot: "#b9e01c", still: "#7a199e, #b0123f" },
  { range: [0.5, 0.78], dot: "#fee001", still: "#a3143f, #c9180a" },
  { range: [0.63, 0.93], dot: "#f3eef6", still: "#c9180a, #ac4801" },
] as const;

/** Hizmetler sayfasına götüren panonun rengi: kapağın soğuk moru */
export const cover = { color: "#2e0d66", ink: LIGHT };
