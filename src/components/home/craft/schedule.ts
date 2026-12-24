import { FLOOD } from "../stage/schedule";
import { areas } from "./areas";

/** Süreler kaydırma mesafesidir: 1 birim = 1svh. Panel, sahnedeki delik açılmaya başlarken çoktan sabittir. */
export const HOLE = FLOOD * 100;
export const MOVE = 28;
export const REST = 32;
/** İlk satır, delik tamamen açıldıktan sonra da bu kadar bekler */
export const FIRST = 40;
/** Son satırın fazladan durağı: nokta iletişime geçmeden önce bir nefes */
export const LAST = 20;
export const LENGTH = HOLE + FIRST + (areas.length - 1) * (MOVE + REST) + LAST;
