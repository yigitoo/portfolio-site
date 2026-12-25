import { projects } from "@/data/projects";

/** Bütün süreler ekran yüksekliği cinsindendir: 1 birim = 100svh kaydırma. */
export const ENTER = 0.62;
export const HOLD = 0.46;
export const FLOOD = 0.52;
export const OVERLAP = 0.32; // sıradaki giriş, taşmanın son bölümüyle iç içe

const STEP = ENTER + HOLD + FLOOD - OVERLAP;

export const enterAt = (i: number) => i * STEP;
export const floodAt = (i: number) => enterAt(i) + ENTER + HOLD;
/** Projenin dinlendiği an: bağlantılar ve çizgiler buraya iner */
export const restAt = (i: number) => enterAt(i) + ENTER + HOLD * 0.35;
export const TOTAL = floodAt(projects.length - 1) + FLOOD;
/** Delik tamamen açıldıktan sonra sahne bu kadar daha yapışık kalır: parmakla savrulurken alt kenarı görünmez */
export const TAIL = 0.2;
