"use client";
import { ArrowRight } from "@phosphor-icons/react";
import { useRef } from "react";
import { FloodLink } from "@/components/core/Flood";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import s from "./next.module.css";

type Props = { href: string; title: string; line: string; color: string; ink: string; flood?: string };

/** Sayfanın sonu: sıradaki sayfanın rengi alttan doğar, bütün pano bağlantıdır. */
export function NextPage({ href, title, line, color, ink, flood = color }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // Ufuktan yükselen bir kavis: yaklaştıkça düzleşir
        gsap.fromTo(
          root.current!.firstElementChild,
          { clipPath: "ellipse(75% 100% at 50% 100%)" },
          { clipPath: "ellipse(900% 100.2% at 50% 100%)", ease: "power2.in", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      <FloodLink href={href} color={flood} ink={ink} className={`gutter ${s.panel}`} style={{ backgroundColor: color, color: ink }}>
        <span className={s.line}>{line}</span>
        <span className={`display ${s.title}`}>
          {title}
          <ArrowRight aria-hidden weight="bold" className={s.arrow} />
        </span>
      </FloodLink>
    </div>
  );
}
