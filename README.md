# yigito

Yiğit Gümüş'ün işlerini gösteren site. Next.js (App Router), GSAP + ScrollTrigger, Lenis, Motion ve Tailwind v4 ile yazıldı.

```sh
bun install
bun run dev
bun run build
```

## Sayfalar

- `/`: açılış, projeler sahnesi, hizmetler ve final
- `/projeler` ve `/projeler/[slug]`: yedi proje, her birinin moodboardu ve künyesi
- `/hizmetler`, `/hakkinda`, `/iletisim`

## Dosyalar

- `src/data/`: bütün metinler. Projeler `projects.ts`, pano görselleri `moodboards.ts`, geri kalanı `site.ts` içinde
- `src/components/home/`: ana sayfa bölümleri (Opening, Stage, Craft, Contact)
- `src/components/case/`: proje sayfası, moodboard ve büyütme
- `src/components/studio/`: Hizmetler, Hakkında ve İletişim
- `src/components/scenes/`: her projenin logo sahnesi (`types.ts` içindeki sözleşmeye uyar)
- `src/components/illustrations/`: hizmet çizimleri
- `src/components/core/`: menü, alt bilgi, tema, kaydırma, renk taşmasıyla sayfa geçişi ve ısı alanı (`ThermalField.tsx`)
- `public/moodboard/<slug>/`: konsept görseller. Yenisi eklenince gerçek ölçüsü, kısa adı ve alt metniyle `moodboards.ts` içine yazılır; ilk sıradaki proje listesinin kapağıdır
- `scripts/name-glyphs.mjs`: adı harf gövdesi ve işaretlere ayırır

İletişim formu SMTP ayarı ister (`src/app/iletisim/send.ts`). Ayar yoksa form hata gösterir.

Renkler termal portreden gelir (`public/yigito/portre.webp`). Yazı tipi: Mona Sans (SIL OFL 1.1).
