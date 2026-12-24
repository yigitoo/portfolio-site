"use client";
import { useId, useImperativeHandle, useRef } from "react";
import { gsap, REDUCED } from "@/lib/gsap";
import type { SceneProps } from "./types";

// Kaynak: public/logos/axion.svg
const A =
  "M103.625 -129.015625C104.832031 -129.015625 105.632812 -128.476562 106.03125 -127.40625L125.796875 -48.375L125.796875 -2.015625C125.796875 -0.671875 125.125 0 123.78125 0L67.125 0C65.78125 0 65.109375 -0.671875 65.109375 -2.015625L65.109375 -27.421875L62.296875 -27.421875L62.296875 -2.015625C62.296875 -0.671875 61.625 0 60.28125 0L3.625 0C2.28125 0 1.609375 -0.671875 1.609375 -2.015625L1.609375 -48.375L21.578125 -127.40625C21.972656 -128.476562 22.707031 -129.015625 23.78125 -129.015625ZM62.5 -93.546875L62.09375 -56.453125L65.3125 -56.453125L64.90625 -93.546875Z";
const AXIS = 63.7;
/** Yarığın iki kenarı */
const [L, R] = [62.3, 65.1];

/**
 * Harfin kendi yarıkları onu dört sıraya böler; yarıklı sıralar iki parçadır. x ve y, parçanın toplanmadan önceki
 * yeri (harf birimiyle). Yarıklı sıralar komşusunun içine biraz taşar: oturunca aralarında çizgi kalmaz.
 */
const BLOCKS = [
  { x0: -5, x1: 135, y0: -135, y1: -93.5, x: 46, y: -15, at: 0.42 },
  { x0: -5, x1: L, y0: -94.5, y1: -55.5, x: -96, y: -5, at: 0.28 },
  { x0: R, x1: 135, y0: -94.5, y1: -55.5, x: 34, y: -5, at: 0.34 },
  { x0: -5, x1: 135, y0: -56.5, y1: -27.4, x: -30, y: 5, at: 0.14 },
  { x0: -5, x1: L, y0: -28.4, y1: 5, x: -24, y: 15, at: 0 },
  { x0: R, x1: 135, y0: -28.4, y1: 5, x: 104, y: 15, at: 0.06 },
];

/** Anlatım, soru, deneme, tekrar: dağınık duran sıralar tek planda hizalanır, sonra üst üste oturup A olur. */
export function AxionScene({ ref }: SceneProps) {
  const svg = useRef<SVGSVGElement>(null);
  const node = useRef<SVGCircleElement>(null);
  const id = useId();

  useImperativeHandle(ref, () => ({ enter: () => gather(svg.current!), portal: () => node.current }));

  return (
    <svg
      ref={svg}
      aria-hidden
      viewBox="1.61 -129.02 124.19 129.02"
      fill="currentColor"
      // 44.3svh genişlik = 46svh yükseklik (oran 0.96)
      className="block h-auto w-[min(76vw,44.3svh)] overflow-visible md:w-[min(56vw,860px,44.3svh)]"
    >
      {BLOCKS.map(({ x0, x1, y0, y1 }, i) => (
        <g key={i} data-block>
          <clipPath id={`${id}-${i}`}>
            <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} />
          </clipPath>
          <path d={A} clipPath={`url(#${id}-${i})`} />
        </g>
      ))}
      {/* İki yarığın arasındaki düğüm: sıradaki renk buradan doğar */}
      <circle ref={node} cx={AXIS} cy={-41.9} r={11} fill="none" />
    </svg>
  );
}

function gather(svg: SVGSVGElement) {
  const tl = gsap.timeline();
  if (window.matchMedia(REDUCED).matches) return tl.set({}, {}, 1);
  const blocks = svg.querySelectorAll("[data-block]");

  BLOCKS.forEach(({ x, y, at }, i) => {
    // Yatayda sırayla eksene gelir; dikey boşluk en son, hepsi birlikte kapanır
    tl.fromTo(blocks[i], { x }, { x: 0, duration: 0.42, ease: "sine.inOut" }, at * 0.8)
      .fromTo(blocks[i], { y }, { y: 0, duration: 0.2, ease: "power2.inOut" }, 0.74);
  });
  return tl.set({}, {}, 1);
}
