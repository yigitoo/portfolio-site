// Yalnızca sunucuda okunmalı (metadata, sitemap, robots): Vercel değişkeni tarayıcı paketine girmez
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const url = (process.env.NEXT_PUBLIC_SITE_URL || (host ? `https://${host}` : "http://localhost:3000")).replace(/\/+$/, "");

export const site = {
  url,
  brand: "yigito",
  name: "Yiğit Gümüş",
  title: "yigito | Ürün, marka ve yazılım",
  description: "Yiğit Gümüş'ün işleri: Leash, We Bang Hard, Axion, Feasm, Mentiqo ve diğerleri.",
  intro: "Fikirleri ürüne, ürünleri markaya çeviriyoruz.",
  manifesto:
    "Bir iş masaya geldiğinde ilk sorumuz aynı: bunu kullanacak kişi ne hissedecek? Cevabı bulunca başlıyoruz.",
  contact: "/iletisim",
  links: [
    { label: "GitHub", href: "https://github.com/yigitoo" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/-yigitgumus/" },
    { label: "X", href: "https://x.com/yigitgumus_" },
  ],
} as const;

export const pages = [
  { label: "Projeler", href: "/projeler" },
  { label: "Hizmetler", href: "/hizmetler" },
  { label: "Hakkında", href: "/hakkinda" },
  { label: "İletişim", href: "/iletisim" },
] as const;

/** Hakkında sayfası */
export const about = "InfPay kurucu ortağı, Leash takım lideri. Yıldız Teknik'te ekonomi okuyor.";

export const services = [
  { name: "Ürün", line: "Fikri konuşur, ilk sürümü çıkarırız.", items: ["Ürün tasarımı", "UI/UX", "Prototip"] },
  { name: "Marka", line: "Her yerde aynı sesle konuşan kimlikler.", items: ["Marka kimliği", "Logo", "Görsel sistem"] },
  { name: "Web", line: "Kaydırdıkça canlanan siteler.", items: ["Website", "Web uygulaması", "Hareket tasarımı"] },
  { name: "Mobil", line: "Cebinde taşımak isteyeceğin uygulamalar.", items: ["Uygulama tasarımı", "Geliştirme", "Yayın"] },
  { name: "Altyapı", line: "Görünmeyen ama hep çalışan taraf.", items: ["Sunucu", "Veri", "Yayın ve bakım"] },
] as const;

/** Sayfa genelinde tek etiket: iletişim niyeti her yerde bu metinle geçer. */
export const CONTACT_LABEL = "Bize yaz";

/** globals.css'teki varsayılan (koyu) tema renkleri. CSS değişkeni okunamayan yerler için: simgeler, paylaşım görseli, manifest. */
export const palette = { paper: "#17021c", ink: "#f3eef6", dot: "#ff1700" } as const;

/** Arama motorları için kişi bilgisi. Yalnızca bu dosyada geçen bilgiler. */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  description: about,
  worksFor: { "@type": "Organization", name: "InfPay" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Yıldız Teknik Üniversitesi" },
  sameAs: site.links.map((link) => link.href),
};
