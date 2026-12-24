// Yalnızca sunucuda okunmalı (metadata, sitemap, robots): Vercel değişkeni tarayıcı paketine girmez
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const url = (process.env.NEXT_PUBLIC_SITE_URL || (host ? `https://${host}` : "http://localhost:3000")).replace(/\/+$/, "");

export const site = {
  url,
  name: "Yiğit Gümüş",
  title: "Yiğit Gümüş | Backend mühendisi ve girişimci",
  description: "Yiğit Gümüş'ün portfolyosu. Leash, We Bang Hard, Feasm, Mentiqo ve diğer işler.",
  intro: "Backend mühendisi ve girişimciyim. Ürünlerin sunucusunu, altyapısını ve Android uygulamasını yazıyorum.",
  manifesto:
    "InfPay'in kurucu ortağıyım, Yıldız Teknik Üniversitesi'nde ekonomi okuyorum. Küçük ekiplerle çalışmayı seviyorum: fikri konuştuğumuz gün kodunu yazmaya, yazdığımız kodu da yayına almaya başlarız.",
  contact: "https://yigitgumus.tr/contact",
  links: [
    { label: "GitHub", href: "https://github.com/yigitoo" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/-yigitgumus/" },
    { label: "X", href: "https://x.com/yigitgumus_" },
  ],
} as const;
/** Sayfa genelinde tek etiket: iletişim niyeti her yerde bu metinle geçer. */
export const CONTACT_LABEL = "Bana yaz";

/** globals.css'teki açık tema renkleri. CSS değişkeni okunamayan yerler için: simgeler, paylaşım görseli, manifest. */
export const palette = { paper: "#e4e6e8", ink: "#101215", dot: "#ff4f2e" } as const;

/** Arama motorları için kişi bilgisi. Yalnızca bu dosyada geçen bilgiler. */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  description: site.intro,
  jobTitle: "Backend mühendisi",
  worksFor: { "@type": "Organization", name: "InfPay" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Yıldız Teknik Üniversitesi" },
  sameAs: site.links.map((link) => link.href),
};
