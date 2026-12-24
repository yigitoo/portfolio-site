import type { LogoKey } from "./logos";

export type Area = { name: string; line: string; tools: LogoKey[] };

export const areas: Area[] = [
  {
    name: "Web",
    line: "Hızlı açılan siteleri ve web uygulamalarını React, Next.js ve TypeScript ile yazıyoruz.",
    tools: ["react", "next", "typescript", "tailwind"],
  },
  {
    name: "Mobil",
    line: "Android uygulamalarını Kotlin ve Jetpack Compose ile geliştiriyoruz.",
    tools: ["kotlin", "compose"],
  },
  {
    name: "Backend",
    line: "Arkadaki servisleri Go, Python ve Node.js ile yazıyor, veriyi PostgreSQL'de tutuyoruz.",
    tools: ["go", "python", "node", "postgres"],
  },
  {
    name: "Altyapı",
    line: "Ürünü Docker ile paketliyor, sunucuya kuruyor, yayında tutuyoruz.",
    tools: ["docker"],
  },
];
