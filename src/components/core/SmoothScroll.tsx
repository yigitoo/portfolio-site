"use client";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let lenis: Lenis | null = null;
/** Çalışan Lenis örneği; hareket azaltılmışsa null döner. */
export const getLenis = () => lenis;

/** Süre mesafeyle uzar: aradaki sahneler gözün takip edebileceği hızda geçer. */
export function scrollToTarget(target: string | number) {
  const el = typeof target === "string" ? document.querySelector(target) : null;
  if (!lenis) return el ? el.scrollIntoView() : window.scrollTo(0, Number(target) || 0);
  // Eleman değil sayı verilir: odak sayfayı az önce kaydırdıysa Lenis'in bildiği yer eskidir, elemanı ona göre yanlış hesaplar
  const y = el ? el.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(el).scrollMarginTop) : Number(target);
  const screens = Math.abs(y - window.scrollY) / innerHeight;
  lenis.scrollTo(y, {
    duration: Math.min(4, 0.9 + 0.6 * screens),
    easing: (t) => (1 - Math.cos(Math.PI * t)) / 2,
  });
}

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const instance = new Lenis({ lerp: 0.11, wheelMultiplier: 1, autoRaf: false });
      lenis = instance;
      const raf = (time: number) => instance.raf(time * 1000);
      instance.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(raf);
        gsap.ticker.lagSmoothing(500, 33);
        instance.destroy();
        lenis = null;
      };
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
