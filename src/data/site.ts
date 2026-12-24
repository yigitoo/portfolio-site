// Yalnızca sunucuda okunmalı (metadata, sitemap, robots): Vercel değişkeni tarayıcı paketine girmez
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const url = (process.env.NEXT_PUBLIC_SITE_URL || (host ? `https://${host}` : "http://localhost:3000")).replace(/\/+$/, "");

export const site = {
  url,
  brand: "yigito",
  name: "Yiğit Gümüş",
  title: "yigito | Ürün, marka ve yazılım stüdyosu",
  description: "yigito, Yiğit Gümüş'ün stüdyosu. Leash, We Bang Hard, Axion, Feasm, Mentiqo ve diğer işler.",
  intro: "Fikirleri ürüne, ürünleri markaya çeviren stüdyo.",
  manifesto:
    "Küçük ekiplerle büyük fikirlerin peşinden gidiyoruz. Ürünü tasarlıyor, sunucusundan uygulamasına kadar yazıyor, yayına alıyoruz. Bir iş masaya geldiğinde ilk sorumuz aynı: bunu kullanacak kişi ne hissedecek? Cevabı bulunca başlıyoruz.",
  contact: "https://yigitgumus.tr/contact",
  links: [
    { label: "GitHub", href: "https://github.com/yigitoo" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/-yigitgumus/" },
    { label: "X", href: "https://x.com/yigitgumus_" },
  ],
} as const;

export const pages = [
  { label: "Projeler", href: "/projeler" },
  { label: "Hizmetler", href: "/hizmetler" },
  { label: "Stüdyo", href: "/studyo" },
  { label: "İletişim", href: "/iletisim" },
] as const;

/** Stüdyo sayfası */
export const founder =
  "yigito'yu Yiğit Gümüş kurdu. InfPay'in kurucu ortağı, Leash'in takım lideri. Yıldız Teknik Üniversitesi'nde ekonomi okuyor, geri kalan zamanda ürün yapıyor.";

export const services = [
  { name: "Ürün", line: "Fikri konuşur, kapsamı birlikte daraltır, ilk sürümü çıkarırız.", items: ["Ürün tasarımı", "UI/UX", "Prototip"] },
  { name: "Marka", line: "Logodan görsel sisteme, her yerde aynı sesle konuşan bir kimlik kurarız.", items: ["Marka kimliği", "Logo", "Görsel sistem"] },
  { name: "Web", line: "Hızlı açılan, kaydırdıkça canlanan siteler ve web uygulamaları yazarız.", items: ["Website", "Web uygulaması", "Hareket tasarımı"] },
  { name: "Mobil", line: "Android uygulamalarını Kotlin ve Jetpack Compose ile geliştiririz.", items: ["Android", "Kotlin", "Jetpack Compose"] },
  { name: "Altyapı", line: "Arkadaki servisleri yazar, sunucuya kurar, yayında tutarız.", items: ["Go", "Python", "PostgreSQL", "Docker"] },
] as const;

/** Sayfa genelinde tek etiket: iletişim niyeti her yerde bu metinle geçer. */
export const CONTACT_LABEL = "Bana yaz";

/** globals.css'teki varsayılan (koyu) tema renkleri. CSS değişkeni okunamayan yerler için: simgeler, paylaşım görseli, manifest. */
export const palette = { paper: "#17021c", ink: "#f3eef6", dot: "#ff1700" } as const;

/** Arama motorları için kişi bilgisi. Yalnızca bu dosyada geçen bilgiler. */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  description: founder,
  jobTitle: "Kurucu",
  worksFor: { "@type": "Organization", name: "InfPay" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Yıldız Teknik Üniversitesi" },
  sameAs: site.links.map((link) => link.href),
};
