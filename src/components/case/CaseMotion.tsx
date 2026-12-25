"use client";
import { useRef, type ReactNode } from "react";
import { setNavInk } from "@/components/core/navInk";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Menü yazısının dikey ortası */
const NAV_MIDDLE = 36;

/** Proje sayfasının kaydırmaya bağlı bütün hareketi. İşaretleme data-* ile yapılır, içerik sunucuda kalır. */
export function CaseMotion({ ink, nextInk, children }: { ink: string; nextInk: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const paper = root.current!.querySelector("[data-paper]")!;
      const tint = ({ progress }: ScrollTrigger) => setNavInk(progress === 0 ? ink : progress === 1 ? nextInk : null);
      ScrollTrigger.create({ trigger: paper, start: `top ${NAV_MIDDLE}px`, end: `bottom ${NAV_MIDDLE}px`, onUpdate: tint, onRefresh: tint });

      gsap.matchMedia().add(MOTION_OK, () => {
        const all = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-${name}]`, root.current);

        gsap.to("header [data-poster-mark]", {
          yPercent: -9,
          ease: "none",
          scrollTrigger: { trigger: paper, start: "top bottom", end: "top top", scrub: true },
        });

        all("unroll").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0% 0% 55% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: 0.5 } },
          );
        });

        all("glide").forEach((el) => {
          const amount = Number(el.dataset.glide);
          gsap.fromTo(
            el,
            { yPercent: amount },
            { yPercent: -amount, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        // Pano görselleri: çerçeve alttan açılır, görsel yerine otururken hafifçe küçülür. Sağdakiler biraz sonra başlar.
        all("tile").forEach((el) => {
          const late = Number(el.dataset.tile) * 0.12;
          const scrollTrigger = { trigger: el, start: `top ${98 - late}%`, end: `top ${62 - late}%`, scrub: true };
          gsap.fromTo(el, { clipPath: "inset(0% 0% 45% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger });
          gsap.fromTo(el.querySelector("[data-tile-image]"), { scale: 1.1 }, { scale: 1, ease: "none", scrollTrigger });
        });
      });

      return () => setNavInk(null);
    },
    { scope: root },
  );

  return <main ref={root} className="relative isolate">{children}</main>;
}
