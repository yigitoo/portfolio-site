"use client";
import { useImperativeHandle, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { SceneProps } from "./types";

// Kaynak: public/logos/leash.svg
const MARK = "C395.1 675.1 546.2 515.5 583.7 404.6C615.2 315.5 594.5 232.7 515.2 236.1C435.7 239.2 400.9 325.3 417.9 427.2C429.7 500.4 513.1 744 684 744";
// Harfin başına (214,742) aynı teğetle bağlanan gevşek ip. En geniş ekranda da sol kenarın dışından başlar.
const LEAD = `M-2856 748${"c150 0 150 64 300 64c150 0 150 -64 300 -64".repeat(4)}c150 0 150 64 300 64C-30 812 94 786.4 214 742`;
/** LEAD'in uzunluğu: logo ipin bu noktasında başlar */
const LEAD_LENGTH = 3163.5;
const VIEW = { x: 162, width: 710 };
/** Yuvarlak ucun yarıçapı ve küçük bir pay */
const CAP = 64;

const lead = gsap.parseEase("sine.out");
const follow = gsap.parseEase("sine.inOut");
const progress = (from: number, to: number, time: number) => gsap.utils.clamp(0, 1, (time - from) / (to - from));

export function LeashScene({ ref }: SceneProps) {
  const line = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);

  useImperativeHandle(ref, () => ({
    portal: () => dot.current,
    enter: () => {
      const path = line.current!;
      const box = path.ownerSVGElement!.getBoundingClientRect();
      const left = VIEW.x - (box.left / box.width) * VIEW.width - CAP;
      // İpin ekranın hemen dışında kalan noktası; ip soldan sağa hep ilerlediği için ikiye bölerek bulunur
      let edge = 0;
      for (let step = LEAD_LENGTH / 2; step > 0.5; step /= 2) if (path.getPointAtLength(edge + step).x < left) edge += step;
      const end = path.getTotalLength();

      // Öndeki uç harfi tek çizgide yazar, arkadaki uç ipi harfin başına kadar toplar.
      // İkisi farklı hızda yürüdüğü için kesik çizgi tek bir ilerlemeden hesaplanır.
      let walked = 0;
      const rope = {
        get walked() {
          return walked;
        },
        set walked(time: number) {
          walked = time;
          const head = gsap.utils.interpolate(edge + 1, end, lead(progress(0, 0.68, time)));
          const tail = gsap.utils.interpolate(edge, LEAD_LENGTH, follow(progress(0.34, 0.76, time)));
          path.style.strokeDasharray = `${head - tail} ${end}`;
          path.style.strokeDashoffset = `${-tail}`;
        },
      };
      return gsap
        .timeline()
        .fromTo(rope, { walked: 0 }, { walked: 0.76, duration: 0.76, ease: "none" }, 0)
        .fromTo(dot.current, { y: -330 }, { y: 0, duration: 0.24, ease: "land" }, 0.72)
        .fromTo(dot.current, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.1, ease: "power2.out" }, 0.72)
        .set({}, {}, 1);
    },
  }));

  return (
    <svg aria-hidden viewBox="162 184 710 612" className="h-auto w-[min(46.4svh,70vw)] overflow-visible" fill="none" stroke="#fff" strokeWidth={104} strokeLinecap="round">
      {/* Kesik çizgi, hareket yokken de yalnızca logoyu gösterir */}
      <path ref={line} d={LEAD + MARK} strokeDasharray={5000} strokeDashoffset={-LEAD_LENGTH} />
      <circle ref={dot} cx={812} cy={706} r={60} fill="#fff" stroke="none" />
    </svg>
  );
}
