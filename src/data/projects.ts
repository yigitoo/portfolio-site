export type Slug = "leash" | "aie" | "wbh" | "feasm" | "giot" | "mentiqo";

export type Project = {
  slug: Slug;
  name: string;
  /** Sahnede ve proje sayfasının başında görünen tek cümle */
  line: string;
  /** Kapsam: yalnızca kullanıcının verdiği ya da kamuya açık kaynaklı bilgiler */
  scope: string[];
  role?: string;
  body: string[];
  color: string;
  /** Renk üzerindeki yazı */
  ink: string;
  /** Düz renk yerine kullanılan zemin (varsa) */
  background?: string;
  url?: string;
  shots?: { src: string; alt: string; width: number; height: number }[];
};

export const projects: Project[] = [
  {
    slug: "leash",
    name: "Leash",
    line: "Köpek sahipleri için sosyal yürüyüş uygulaması.",
    scope: ["Backend", "Altyapı", "Android"],
    role: "Takım lideri, backend ve deployment, Android",
    body: [
      "Leash, köpeğiyle yürüyüşe çıkanları bir araya getiren bir mobil uygulama. Üç kişilik bir ekiple geliştiriyoruz.",
      "Ekibe liderlik ediyorum. Sunucu tarafını Go ve PostgreSQL ile yazıyor, yayına alma sürecini yürütüyor ve Android uygulamasını Kotlin ile Jetpack Compose üzerinde geliştiriyorum.",
      "Uygulama henüz geliştirme aşamasında.",
    ],
    color: "#FF4F2E",
    ink: "#101215",
  },
  {
    slug: "aie",
    name: "Average Istanbul Enjoyers",
    line: "Bağımsız oyun stüdyosu.",
    scope: ["Marka Kimliği", "Logo", "Website"],
    body: ["AIE, İstanbul'dan çıkan bağımsız bir oyun stüdyosu. Stüdyonun App Store'da yayında olan oyunları arasında PENGBALL ve TILT var."],
    color: "#0D1224",
    ink: "#EAF6FF",
  },
  {
    slug: "wbh",
    name: "We Bang Hard",
    line: "Teknoloji ve girişim topluluğu.",
    scope: ["Marka Kimliği", "Logo", "Website"],
    role: "Ekip üyesi",
    body: ["We Bang Hard, Türkçe yayın yapan bir teknoloji ve girişim topluluğu. Haberler, proje vitrini Radar, soru-cevap oturumları ve atölyeler aynı çatı altında."],
    color: "#FED709",
    ink: "#101215",
    url: "https://webanghard.com",
  },
  {
    slug: "feasm",
    name: "Feasm",
    line: "Menüler, ödüller ve keşif tek akışta.",
    scope: ["Ürün Tasarımı", "UI/UX", "Marka Kimliği"],
    body: ["Feasm, yeme içme mekânlarının menülerini, ödülleri ve keşfi tek bir akışta toplayan bir web uygulaması. İşletmeler kendi hesaplarıyla katılıyor."],
    color: "#EB0735",
    ink: "#FFFFFF",
    url: "https://feasm.com",
  },
  {
    slug: "giot",
    name: "GIOT",
    line: "Ürün ve tasarım stüdyosu.",
    scope: ["Marka Kimliği", "Website", "Görsel Sistem"],
    body: ["GIOT, oyun, uygulama ve marka işlerini tek çatı altında toplayan bir ürün ve tasarım stüdyosu. Average Istanbul Enjoyers da bu çatının altında."],
    color: "#FFFFFF",
    ink: "#101215",
    url: "https://giot.wtf",
  },
  {
    slug: "mentiqo",
    name: "Mentiqo",
    line: "Kitap özetlerini okuyup dinlediğin uygulama.",
    scope: ["Marka Kimliği", "Logo", "UI/UX"],
    role: "Web platformu",
    body: [
      "Mentiqo, yapay zekâ destekli kitap özetlerini üç farklı seviyede okumaya ve dinlemeye açan bir uygulama. Türkçe ve İngilizce, iPhone ve Android'de.",
      "Web platformunu sıfırdan geliştirdim.",
    ],
    color: "#F3E6F4",
    ink: "#101215",
    url: "https://thementiqo.com",
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const nextOf = (slug: Slug) => projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
