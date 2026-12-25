import { services } from "@/data/site";
import { FLOOD } from "../stage/schedule";

/** Süreler kaydırma mesafesidir: 1 birim = 1svh. Panel, sahnedeki delik açılmaya başlarken çoktan sabittir. */
export const HOLE = FLOOD * 100;
export const MOVE = 40;
export const REST = 26;
/** İlk satır, delik tamamen açıldıktan sonra da bu kadar bekler */
export const FIRST = 40;
/** Son satırın fazladan durağı: nokta katları dolaşır, iletişime geçmeden önce bir nefes */
export const LAST = 34;
export const LENGTH = HOLE + FIRST + (services.length - 1) * (MOVE + REST) + LAST;
