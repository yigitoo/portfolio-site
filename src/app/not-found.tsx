import type { Metadata } from "next";
import { FloodLink } from "@/components/core/Flood";
import { site } from "@/data/site";
import glyphs from "@/lib/name-glyphs.json";

// Adresi olmayan sayfa: iç yolu (/_not-found) asıl adres diye bildirilmesin
export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  alternates: { canonical: null },
  openGraph: { type: "website", locale: "tr_TR", siteName: site.brand },
};

const letter = glyphs[0].letters[1];

// Temel hâl: nokta yerde, harfin yanında. Hareket serbestse bir kez düşer; dönüş bağlantısına gelince harfine çıkar.
// Kızgın nokta yerde soğur: kırmızının altındaki mavi görünür. Harfine dönünce yeniden ısınır.
// Yatay ve dikey hareket ayrı gruplarda: yol, gövdeye değmeden yay çizer.
const css = `
.fallen-x { transform: translateX(64px); }
.fallen-y { transform: translateY(118.6px); }
.fallen-heat { opacity: 0; }
@media (prefers-reduced-motion: no-preference) {
  .fallen-x { transition: transform 600ms cubic-bezier(0.2, 0.6, 0.35, 1); animation: fall-x 1000ms 700ms cubic-bezier(0.2, 0.6, 0.35, 1) backwards; }
  .fallen-y { transition: transform 600ms cubic-bezier(0.7, 0, 0.84, 0.6); animation: fall-y 1000ms 700ms backwards; }
  .fallen-heat { transition: opacity 600ms ease-out; animation: cool 1600ms 1500ms ease-in-out backwards; }
  main:has([data-return]:is(:hover, :focus-visible)) {
    .fallen-x { transform: none; transition-timing-function: cubic-bezier(0.6, 0, 0.2, 1); }
    .fallen-y { transform: none; transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1); }
    .fallen-heat { opacity: 1; }
  }
}
@keyframes cool { from { opacity: 1; } }
@keyframes fall-x { from { transform: none; } }
@keyframes fall-y {
  from { transform: none; animation-timing-function: cubic-bezier(0.5, 0, 0.9, 0.6); }
  58% { transform: translateY(118.6px); animation-timing-function: cubic-bezier(0.2, 0.6, 0.4, 1); }
  76% { transform: translateY(107px); animation-timing-function: cubic-bezier(0.6, 0, 0.8, 0.4); }
}`;

export default function NotFound() {
  return (
    <main className="gutter flex min-h-svh flex-col justify-end gap-[min(3rem,5svh)] pt-20 pb-10 md:flex-row-reverse md:items-end md:justify-between">
      <style>{css}</style>
      <svg aria-hidden viewBox="127.6 -149 103 149" className="block h-[min(38svh,100svh-28.5rem)] shrink-0 self-start overflow-visible md:h-[min(66svh,44vw)] md:self-end">
        <path d={letter.body} fill="currentColor" />
        <g className="fallen-x">
          <g className="fallen-y">
            <path d={letter.marks[0].d} className="fill-(--heat-blue)" />
            <path d={letter.marks[0].d} className="fallen-heat fill-(--heat-red)" />
          </g>
        </g>
      </svg>
      <div>
        <h1 className="display max-w-[9em] text-[clamp(2.5rem,6vw,6rem)]">Bu sayfa yerinden düşmüş.</h1>
        <p className="mt-6 max-w-[28rem] text-lg text-ink-2 md:text-xl">Adres değişmiş ya da yanlış yazılmış olabilir.</p>
        <FloodLink
          data-return
          href="/"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-6 font-semibold whitespace-nowrap text-paper outline-ink! transition-[background-color,color,transform] duration-200 hover:bg-dot hover:text-(--dot-ink) active:scale-[0.98]"
        >
          Ana sayfaya dön
        </FloodLink>
      </div>
    </main>
  );
}
