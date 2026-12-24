"use client";
import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Proje dizininin kaydırma hareketi: her alan komşusuyla paylaştığı kenardan açılır, logo yerine süzülür. */
export function IndexMotion({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLUListElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-field]", root.current).forEach((el) => {
          // İlk ekranda zaten görünen alan olduğu gibi durur
          if (el.getBoundingClientRect().top + scrollY < innerHeight * 0.6) return;
          const scrollTrigger = { trigger: el.parentElement, start: "top bottom", end: "top 50%", scrub: true };
          gsap.fromTo(el, { clipPath: "inset(0% 0% 40% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger });
          gsap.fromTo(el.querySelectorAll("[data-settle]"), { yPercent: -10 }, { yPercent: 0, ease: "none", scrollTrigger });
        });
      });
    },
    { scope: root },
  );
  return <ul ref={root} className={className}>{children}</ul>;
}
