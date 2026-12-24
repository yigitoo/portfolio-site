import type { Project, Slug } from "@/data/projects";

type Look = {
  /** Poster logosunun svh cinsinden en büyük genişliği: anasayfadaki sahneyle aynı ölçü */
  width: number;
  /** Logonun yakın planı: "x y genişlik yükseklik" */
  crop: string;
  /** Logo rengi, yazı renginden farklıysa */
  mark?: string;
  /** İkinci bir geniş ekran görüntüsü yoksa büyük dizilen sözcükler; hepsi proje metninde geçer */
  words?: string[];
};

export const looks: Record<Slug, Look> = {
  leash: { width: 42, crop: "330 195 460 287", words: ["Go", "PostgreSQL", "Kotlin", "Jetpack Compose"] },
  aie: {
    width: 59.9,
    crop: "290 -27 340 212",
    mark: "#6ED6FB",
    words: ["PENGBALL", "TILT"],
  },
  wbh: { width: 100, crop: "440 40 330 206" },
  feasm: { width: 143, crop: "690 62 270 180", words: ["Menüler", "Ödüller", "Keşif"] },
  giot: { width: 84, crop: "60 60 420 262", words: ["Oyun", "Uygulama", "Marka"] },
  mentiqo: {
    width: 167,
    crop: "1290 -40 560 350",
  },
};

/** Projenin kendi zemini: geçişin boyadığı düz renk, üstünde varsa logonun ışığı */
export const groundOf = (p: Project) => ({
  backgroundColor: p.color,
  backgroundImage: p.background,
  color: p.ink,
});
