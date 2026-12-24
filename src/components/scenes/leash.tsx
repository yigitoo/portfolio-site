"use client";
import { useImperativeHandle, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { SceneProps } from "./types";

/** Patinin üç parmağı. origin: halkanın pedi gören noktası; halka oradan doğar ve çizilmeye oradan başlar. */
const TOES = [
  { cx: 475, cy: 265, from: 90 },
  { cx: 683, cy: 383, from: 135 },
  { cx: 743, cy: 622, from: 180 },
].map((t) => {
  const a = (t.from * Math.PI) / 180;
  return { ...t, origin: `${t.cx + 60 * Math.cos(a)} ${t.cy + 60 * Math.sin(a)}` };
});

/** Pedin başlangıç noktasına (310,442) yatay teğetle varan gevşek ip. Geniş ekranlar için sola doğru uzun tutulur. */
const TAIL =
  "M-2690 442C-2440 442 -2440 520 -2190 520S-1940 442 -1690 442S-1440 520 -1190 520S-940 442 -690 442S-440 520 -190 520S60 442 310 442";
// DrawSVG fonksiyon değeri kabul eder ama tipi bilmez; refresh'te yeniden ölçülmesi için gerekir
const live = (value: () => string) => value as unknown as string;
/** leash.svg'nin viewBox'ı */
const VIEW = { x: 170, y: 179, w: 659, h: 650 };

export function LeashScene({ ref }: SceneProps) {
  const svg = useRef<SVGSVGElement>(null);
  const tail = useRef<SVGPathElement>(null);
  const pad = useRef<SVGPathElement>(null);
  const toes = useRef<(SVGCircleElement | null)[]>([]);
  const portal = useRef<SVGCircleElement>(null);

  useImperativeHandle(ref, () => ({
    portal: () => portal.current,
    enter: () => {
      const end = tail.current!.getTotalLength();
      // İpin ekranın sol kenarına denk gelen yeri (svg birimi); yeniden ölçülebilsin diye fonksiyon
      const edge = () => {
        const box = svg.current!.getBoundingClientRect();
        return Math.max(0, end - (310 - VIEW.x + (box.left / box.width) * VIEW.w) * 1.015);
      };

      // Kuyruk sabit hızla gelir, ped aynı hızdan yavaşlayarak kapanır (power1.out ortalama hızın iki katıyla başlar),
      // böylece iki yol tek ip gibi okunur.
      const WALK = 0.5;
      const visible = end - edge();
      const tailTime = (WALK * visible) / (visible + 2 * pad.current!.getTotalLength());
      const tl = gsap
        .timeline()
        .set(tail.current, { autoAlpha: 1 }, 0)
        // Yuvarlak uç ilk karede ekranın hemen dışında bekler: açılışın düz renginden dikişsiz devralınır
        .fromTo(
          tail.current,
          { drawSVG: live(() => `${edge() - 46} ${edge() - 45}`) },
          { drawSVG: live(() => `${edge()} ${end}`), duration: tailTime, ease: "none" },
          0,
        )
        // Sıfır uzunluktaki yuvarlak uç, ip varmadan nokta olarak görünmesin
        .fromTo(pad.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.001 }, tailTime - 0.001)
        .fromTo(pad.current, { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: WALK - tailTime, ease: "power1.out" }, tailTime);

      // Her adımda bir halka basar, ip aynı anda üçte bir çekilir
      const STEP = 0.14;
      const slack = (n: number) => live(() => `${edge() + ((end - edge()) * n) / TOES.length} ${end}`);
      TOES.forEach((toe, i) => {
        const at = 0.46 + i * STEP;
        const ring = toes.current[i];
        const start = (toe.from / 360) * 100;
        tl.fromTo(ring, { scale: 0, svgOrigin: toe.origin }, { scale: 1, svgOrigin: toe.origin, duration: 0.2, ease: "land" }, at)
          .fromTo(
            ring,
            { drawSVG: `${start}% ${start}%` },
            { drawSVG: `${start}% ${start + 100}%`, duration: 0.2, ease: "power2.inOut" },
            at,
          )
          .fromTo(
            tail.current,
            { drawSVG: slack(i) },
            { drawSVG: slack(i + 1), duration: STEP, ease: "sine.inOut", immediateRender: false },
            at + 0.05,
          );
      });
      // Son kare: yalnızca özgün logo (kesik çizgi artığı da yok), kalan pay hareketsiz
      tl.set(tail.current, { autoAlpha: 0 }, 0.94)
        .set([pad.current, ...toes.current], { strokeDasharray: "none", strokeDashoffset: 0 }, 0.94)
        .set({}, {}, 1);
      return tl;
    },
  }));

  return (
    <svg
      ref={svg}
      aria-hidden
      viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
      className="h-auto w-[min(42svh,76vw)] overflow-visible"
      fill="none"
      stroke="currentColor"
      strokeWidth={52}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path ref={tail} d={TAIL} className="invisible" />
      <path
        ref={pad}
        d="M310 442H415A149 149 0 0 1 564 591V697A103 103 0 0 1 362 728C348 684 322 660 282 646A103 103 0 0 1 310 442Z"
      />
      {TOES.map((t, i) => (
        <circle
          key={i}
          ref={(el) => {
            toes.current[i] = el;
          }}
          cx={t.cx}
          cy={t.cy}
          r={60}
        />
      ))}
      {/* Orta parmağın içi: sıradaki rengin doğduğu yer */}
      <circle ref={portal} cx={683} cy={383} r={34} stroke="none" />
    </svg>
  );
}
