export type Slug = "leash" | "aie" | "wbh" | "axion" | "feasm" | "giot" | "mentiqo";

export type Project = {
  slug: Slug;
  name: string;
  /** Sahnede ve proje sayfasının başında görünen tek cümle */
  line: string;
  /** Kapsam: yalnızca kullanıcının verdiği ya da kamuya açık kaynaklı bilgiler */
  scope: string[];
  role?: string;
  /** Künye: ortak işlerde adı geçen kişiler, herkese açık rolleriyle */
  credits?: { name: string; role: string; href: string }[];
  body: string[];
  color: string;
  /** Renk üzerindeki yazı */
  ink: string;
  /** Logonun kendi zemini (varsa): düz rengin üstüne açılır */
  background?: string;
  url?: string;
  /** GIOT üzerindeki marka çalışması sayfası (varsa) */
  giot?: string;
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
      "Sunucu tarafını Go ve PostgreSQL ile yazıyor, yayına alma sürecini yürütüyor ve Android uygulamasını Kotlin ile Jetpack Compose üzerinde geliştiriyoruz.",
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
    role: "Kurucu ortak",
    body: ["AIE, İstanbul'dan çıkan bağımsız bir oyun stüdyosu. Stüdyonun App Store'da yayında olan oyunları arasında PENGBALL ve TILT var."],
    credits: [{ name: "Hüseyin Özdamar", role: "Kurucu", href: "https://nowon.wtf" }],
    color: "#0D1224",
    background: "radial-gradient(ellipse 62% 72% at 50% 44%, #1b2656 0%, #17214a 26%, #131b3c 55%, #101630 78%, #0d1224 100%)",
    ink: "#EAF6FF",
    giot: "https://giot.wtf/brandy/portfolio/aie",
  },
  {
    slug: "wbh",
    name: "We Bang Hard",
    line: "Teknoloji ve girişim topluluğu.",
    scope: ["Marka Kimliği", "Logo", "Website"],
    role: "Ekip üyesi",
    body: ["We Bang Hard, Türkçe yayın yapan bir teknoloji ve girişim topluluğu. Haberler, proje vitrini Radar, soru-cevap oturumları ve atölyeler aynı çatı altında."],
    credits: [{ name: "Hüseyin Özdamar", role: "Kurucu", href: "https://nowon.wtf" }],
    color: "#FED709",
    ink: "#101215",
    url: "https://webanghard.com",
    giot: "https://giot.wtf/brandy/portfolio/wbh",
    shots: [
      { src: "/shots/wbh-ana-sayfa.webp", alt: "We Bang Hard ana sayfası: sarı zeminde WBH logosu, yanında haber, Radar, soru-cevap ve atölye bölümlerinin simgeleri", width: 2880, height: 1800 },
      { src: "/shots/wbh-haberler-mobil.webp", alt: "We Bang Hard haber sayfasının telefon görünümü: haftanın haber seçkisi ve Akış kartı", width: 780, height: 1688 },
    ],
  },
  {
    slug: "axion",
    name: "Axion",
    line: "Axion Learn ile LGS'ye planlı hazırlık.",
    scope: ["Ürün", "Yazılım"],
    role: "Kurucu ortak",
    body: [
      "Axion Inc., eğitim ve teknoloji ürünleri geliştiren bir şirket. Axion Learn, LGS'ye hazırlanan öğrencilerin anlatım, soru, deneme ve tekrarını tek planda topluyor.",
      "Plan, öğrencinin çözdüğü her soruyla yenileniyor. Koç, cevabı söylemek yerine sorularla doğru adımı bulduruyor.",
    ],
    color: "#004AAD",
    ink: "#FFFCF7",
    url: "https://axion-learn.com",
  },
  {
    slug: "feasm",
    name: "Feasm",
    line: "Menüler, ödüller ve keşif tek akışta.",
    scope: ["Ürün Tasarımı", "UI/UX", "Marka Kimliği"],
    role: "Kurucu ortak",
    body: ["Feasm, yeme içme mekânlarının menülerini, ödülleri ve keşfi tek bir akışta toplayan bir web uygulaması. İşletmeler kendi hesaplarıyla katılıyor."],
    color: "#EB0735",
    ink: "#FFFFFF",
    url: "https://feasm.com",
    shots: [
      { src: "/shots/feasm-giris-mobil.webp", alt: "Feasm giriş ekranının telefon görünümü: giriş, daha fazla ve işletme ekleme düğmeleri", width: 780, height: 1688 },
    ],
  },
  {
    slug: "giot",
    name: "GIOT",
    line: "Ürün ve tasarım stüdyosu.",
    scope: ["Marka Kimliği", "Website", "Görsel Sistem"],
    role: "Kurucu ortak",
    body: ["GIOT, oyun, uygulama ve marka işlerini tek çatı altında toplayan bir ürün ve tasarım stüdyosu. Average Istanbul Enjoyers da bu çatının altında."],
    credits: [{ name: "Hüseyin Özdamar", role: "Kurucu", href: "https://nowon.wtf" }],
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
      "Web platformunu sıfırdan geliştirdik.",
    ],
    credits: [{ name: "Hüseyin Özdamar", role: "Ürün tasarımı", href: "https://nowon.wtf" }],
    color: "#F3E6F4",
    background: [
      "radial-gradient(46% 62% at 24% 0%, rgb(243 208 230 / 0.95), rgb(243 208 230 / 0))",
      "radial-gradient(44% 66% at 48% 0%, rgb(226 212 246 / 0.95), rgb(226 212 246 / 0))",
      "radial-gradient(40% 60% at 70% 6%, rgb(232 238 254 / 0.9), rgb(232 238 254 / 0))",
      "radial-gradient(38% 60% at 0% 6%, rgb(253 238 234 / 1), rgb(253 238 234 / 0))",
      "radial-gradient(46% 54% at 6% 100%, rgb(234 226 250 / 1), rgb(234 226 250 / 0))",
      "radial-gradient(36% 58% at 100% 88%, rgb(247 224 236 / 1), rgb(247 224 236 / 0))",
      "linear-gradient(#fdfcfe, #fdfcfe)",
    ].join(", "),
    ink: "#101215",
    url: "https://thementiqo.com",
    shots: [
      { src: "/shots/mentiqo-ana-sayfa.webp", alt: "Mentiqo ana sayfası: “Kısa sürede daha çok anla.” başlığı ve uygulamadan iki telefon ekranı", width: 2880, height: 1800 },
      { src: "/shots/mentiqo-ana-sayfa-mobil.webp", alt: "Mentiqo ana sayfasının telefon görünümü", width: 780, height: 1688 },
      { src: "/shots/mentiqo-hedefler.webp", alt: "Mentiqo’da hedefe göre kitap seçme bölümü: alışkanlık, psikoloji ve liderlik başlıkları", width: 2880, height: 1800 },
    ],
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const nextOf = (slug: Slug) => projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
