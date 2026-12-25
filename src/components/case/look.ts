import type { Project, Slug } from "@/data/projects";

type Look = {
  /** Poster logosunun svh cinsinden en büyük genişliği: anasayfadaki sahneyle aynı ölçü */
  width: number;
  /** Logo rengi, yazı renginden farklıysa */
  mark?: string;
};

export const looks: Record<Slug, Look> = {
  leash: { width: 46.4, mark: "#fff" },
  aie: { width: 59.9, mark: "#6ED6FB" },
  wbh: { width: 100 },
  axion: { width: 44.3 },
  sowat: { width: 128 },
  akis: { width: 137 },
  feasm: { width: 143 },
  giot: { width: 84 },
  mentiqo: { width: 167 },
};

/** Projenin kendi zemini: geçişin boyadığı düz renk, üstünde varsa logonun ışığı */
export const groundOf = (p: Project) => ({
  backgroundColor: p.color,
  backgroundImage: p.background,
  color: p.ink,
});
