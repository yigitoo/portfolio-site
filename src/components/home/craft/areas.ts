import type { LogoKey } from "./logos";

export type Area = { name: string; line: string; tools: LogoKey[] };

export const areas: Area[] = [
  {
    name: "Backend",
    line: "Servisleri Go, Python ve Node.js ile yazıyor, veriyi PostgreSQL'de tutuyorum.",
    tools: ["go", "python", "node", "postgres"],
  },
  {
    name: "Altyapı",
    line: "Uygulamaları Docker ile paketliyor, CI'dan geçirip yayına alıyorum.",
    tools: ["docker"],
  },
  {
    name: "Android",
    line: "Android uygulamalarını Kotlin ve Jetpack Compose ile geliştiriyorum.",
    tools: ["kotlin", "compose"],
  },
  {
    name: "Web",
    line: "Arayüzleri React, Next.js ve TypeScript ile kuruyor, Tailwind CSS ile biçimlendiriyorum.",
    tools: ["react", "next", "typescript", "tailwind"],
  },
];
