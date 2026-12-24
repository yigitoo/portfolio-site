import type { Slug } from "./projects";

export type Tile = { src: string; alt: string; width: number; height: number };
/** public/moodboard/<slug>/ içindeki konsept görseller, gösterim sırasıyla */
export const moodboards: Partial<Record<Slug, Tile[]>> = {
  leash: [
    { src: "/moodboard/leash/6-foto-bandana.webp", alt: "Üstünde beyaz Leash logosu olan kırmızı köpek bandanası, yanında mor tasma ipi, tasma, su kabı ve tenis topu", width: 1536, height: 1024 },
  ],
  wbh: [
    { src: "/moodboard/wbh/6-foto-merch.webp", alt: "WBH logolu siyah tişört, sarı bez çanta, bardak altlıkları ve yaka kartı", width: 1536, height: 1024 },
    { src: "/moodboard/wbh/7-foto-bulusma.webp", alt: "Tuğla duvarda asılı sarı WBH afişine bakan bir grup insan", width: 1122, height: 1402 },
  ],
};
