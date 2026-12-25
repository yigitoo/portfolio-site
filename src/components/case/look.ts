import type { Project, Slug } from "@/data/projects";

type Look = {
  /** Poster logosunun svh cinsinden en büyük genişliği: anasayfadaki sahneyle aynı ölçü */
  width: number;
  /** Logonun yakın planı: "x y genişlik yükseklik" */
  crop: string;
  /** Logo rengi, yazı renginden farklıysa */
  mark?: string;
};

export const looks: Record<Slug, Look> = {
  leash: { width: 46.4, crop: "380 400 520 420", mark: "#fff" },
  aie: { width: 59.9, crop: "290 -27 340 212", mark: "#6ED6FB" },
  wbh: { width: 100, crop: "440 40 330 206" },
  axion: { width: 44.3, crop: "20 20 84 52" },
  feasm: { width: 143, crop: "690 62 270 180" },
  giot: { width: 84, crop: "60 60 420 262" },
  mentiqo: { width: 167, crop: "1290 -40 560 350" },
};

/** Projenin kendi zemini: geçişin boyadığı düz renk, üstünde varsa logonun ışığı */
export const groundOf = (p: Project) => ({
  backgroundColor: p.color,
  backgroundImage: p.background,
  color: p.ink,
});
