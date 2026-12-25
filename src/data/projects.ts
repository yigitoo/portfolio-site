export type Slug = "leash" | "aie" | "wbh" | "sowat" | "axion" | "akis" | "feasm" | "giot" | "mentiqo";

export type Project = {
  slug: Slug;
  name: string;
  /** Sahnede ve proje sayfasının başında görünen tek cümle */
  line: string;
  /** Kapsam: yalnızca kullanıcının verdiği ya da kamuya açık kaynaklı bilgiler */
  scope: string[];
  /** Yiğit Gümüş'ün rolü */
  role: string;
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

/**
 * Sıra anasayfadaki geçişlerin renk ritmidir: sıcakla soğuk, açıkla koyu değişir. Yeni pano bir öncekinin logosundan
 * doğduğu için rengi hem o zeminden hem de o logodan ayrılmalı (beyaz logodan beyaz pano çıkmaz).
 */
export const projects: Project[] = [
  {
    slug: "leash",
    name: "Leash",
    line: "Köpek sahipleri için sosyal yürüyüş uygulaması.",
    scope: ["Ürün", "Yazılım", "Mobil"],
    role: "Kurucu ortak",
    body: ["Yürüyüşü sosyalleştiren bir uygulama. Köpeğin yolu biliyor, sen yeni insanlarla tanışıyorsun.", "Şu an geliştiriliyor."],
    color: "#FF4F2E",
    ink: "#101215",
  },
  {
    slug: "aie",
    name: "Average Istanbul Enjoyers",
    line: "Bağımsız oyun stüdyosu.",
    scope: ["Marka Kimliği", "Logo", "Website"],
    role: "Kurucu ortak",
    body: ["İstanbul'dan çıkıyor. PENGBALL ve TILT App Store'da."],
    credits: [{ name: "Hüseyin Özdamar", role: "Kurucu", href: "https://nowon.wtf" }],
    color: "#0D1224",
    background: "radial-gradient(ellipse 62% 72% at 50% 44%, #1b2656 0%, #17214a 26%, #131b3c 55%, #101630 78%, #0d1224 100%)",
    ink: "#EAF6FF",
    giot: "https://giot.wtf/brandy/portfolio/aie",
  },
  {
    slug: "giot",
    name: "GIOT",
    line: "Ürün ve tasarım stüdyosu.",
    scope: ["Marka Kimliği", "Website", "Görsel Sistem"],
    role: "Kurucu ortak",
    body: ["Oyun, uygulama ve marka, tek çatı altında."],
    credits: [{ name: "Hüseyin Özdamar", role: "Kurucu", href: "https://nowon.wtf" }],
    color: "#FFFFFF",
    ink: "#101215",
    url: "https://giot.wtf",
  },
  {
    slug: "axion",
    name: "Axion",
    line: "Axion Learn ile LGS'ye planlı hazırlık.",
    scope: ["Ürün", "Yazılım"],
    role: "Kurucu ortak",
    body: ["Öğrenci çözdükçe plan yenileniyor, koç cevabı söylemiyor, doğru soruyu soruyor."],
    color: "#004AAD",
    ink: "#FFFCF7",
    url: "https://axion-learn.com",
  },
  {
    slug: "wbh",
    name: "We Bang Hard",
    line: "Teknoloji ve girişim topluluğu.",
    scope: ["Marka Kimliği", "Logo", "Website"],
    role: "Ekip üyesi",
    body: ["Haberler, projeler, soru-cevaplar ve atölyeler. Teknolojiyle uğraşanların buluşma noktası."],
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
    slug: "sowat",
    name: "soWAT",
    line: "Work and Travel'a birlikte gidecek öğrencileri buluşturan uygulama.",
    scope: ["Yazılım", "Mobil", "Website"],
    role: "Kurucu ortak",
    body: ["Öğrenciler ekibini kuruyor, şirketleri yan yana karşılaştırıyor, süreci adım adım takip ediyor.", "App Store ve Google Play'de."],
    color: "#0A1D3D",
    ink: "#FFFFFF",
    url: "https://sowat.yigito.com",
    shots: [
      { src: "/shots/sowat-ana-sayfa.webp", alt: "soWAT ana sayfası: “Work and Travel'a ekibinle indirimli git.” başlığı, gün batımında yolda yürüyen dört öğrenci ve uygulamadan iki telefon ekranı", width: 2880, height: 1800 },
      { src: "/shots/sowat-ana-sayfa-mobil.webp", alt: "soWAT ana sayfasının telefon görünümü", width: 780, height: 1688 },
    ],
  },
  {
    slug: "feasm",
    name: "Feasm",
    line: "Menüler, ödüller ve keşif tek akışta.",
    scope: ["Ürün Tasarımı", "UI/UX", "Marka Kimliği"],
    role: "Kurucu ortak",
    body: ["Yeme içme mekânlarını ve müşterilerini aynı uygulamada buluşturuyor."],
    color: "#EB0735",
    ink: "#FFFFFF",
    url: "https://feasm.com",
    shots: [
      { src: "/shots/feasm-giris-mobil.webp", alt: "Feasm giriş ekranının telefon görünümü: giriş, daha fazla ve işletme ekleme düğmeleri", width: 780, height: 1688 },
    ],
  },
  {
    slug: "akis",
    name: "Akış",
    line: "Markalarla içerik üreticilerini buluşturan platform.",
    scope: ["Ürün", "Yazılım", "Website"],
    role: "Kurucu ortak",
    body: ["Markalar doğru içerik üreticisini bulur, iş birliği ilk mesajdan ödemeye tek yerde yürür.", "Şu an erken erişimde."],
    color: "#000000",
    ink: "#FFFFFF",
    url: "https://useakis.com",
  },
  {
    slug: "mentiqo",
    name: "Mentiqo",
    line: "Kitap özetlerini okuyup dinlediğin uygulama.",
    scope: ["Marka Kimliği", "Logo", "UI/UX"],
    role: "CTO, 4 ay",
    body: ["Kitapların özü, üç farklı derinlikte. Okuyarak ya da dinleyerek."],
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
