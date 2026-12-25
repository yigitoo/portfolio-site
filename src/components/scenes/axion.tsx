"use client";
import { useImperativeHandle, useRef } from "react";
import { gsap, REDUCED } from "@/lib/gsap";
import type { SceneProps } from "./types";

// Kaynak: public/logos/axion.svg
const A =
  "M103.625 -129.015625C104.832031 -129.015625 105.632812 -128.476562 106.03125 -127.40625L125.796875 -48.375L125.796875 -2.015625C125.796875 -0.671875 125.125 0 123.78125 0L67.125 0C65.78125 0 65.109375 -0.671875 65.109375 -2.015625L65.109375 -27.421875L62.296875 -27.421875L62.296875 -2.015625C62.296875 -0.671875 61.625 0 60.28125 0L3.625 0C2.28125 0 1.609375 -0.671875 1.609375 -2.015625L1.609375 -48.375L21.578125 -127.40625C21.972656 -128.476562 22.707031 -129.015625 23.78125 -129.015625ZM62.5 -93.546875L62.09375 -56.453125L65.3125 -56.453125L64.90625 -93.546875Z";
const AXIS = 63.7;

/** Harfin ölçüleri: üstü, tabanı ve yarıkları. Yol düzleşince tam bunların üstüne oturur. */
const LOGO = { top: -129, base: 0, shoulder: -48.4, wide: 62.1, narrow: 41.3 };
const SLIT = { from: -93.5, long: 37, period: 66.1, half: 1.5 };
/** Yolun başlangıcı: ufuk çizgisi, ekranın altından taşan yakın ucu ve oradaki yarı eni */
const ROAD = { horizon: -156, near: 175, half: 78, bend: 330, laps: 5 };
const SAMPLES = 72;

/** Uzun bir yolda ilerlenir: kıvrımlar ve şerit çizgileri alttan akar, yol düzleşir ve A olur. */
export function AxionScene({ ref }: SceneProps) {
  const road = useRef<SVGPathElement>(null);
  const node = useRef<SVGCircleElement>(null);

  useImperativeHandle(ref, () => ({ enter: () => drive(road.current!), portal: () => node.current }));

  return (
    <svg
      aria-hidden
      viewBox="1.61 -129.02 124.19 129.02"
      fill="currentColor"
      // 44.3svh genişlik = 46svh yükseklik (oran 0.96)
      className="block h-auto w-[min(76vw,44.3svh)] overflow-visible md:w-[min(56vw,860px,44.3svh)]"
    >
      <path ref={road} d={A} fillRule="evenodd" />
      {/* İki yarığın arasındaki düğüm: sıradaki renk buradan doğar */}
      <circle ref={node} cx={AXIS} cy={-41.9} r={11} fill="none" />
    </svg>
  );
}

const mix = gsap.utils.interpolate as (from: number, to: number, p: number) => number;
const smooth = gsap.parseEase("sine.inOut");
const span = (p: number, from: number, to: number) => smooth(gsap.utils.clamp(0, 1, (p - from) / (to - from)));

/** p anında yolun çizimi: s, ufuktan (0) yakın uca (1) iner */
function roadAt(p: number) {
  // Sırayla: kıvrımlar açılır, yolun ucu tabana çekilir, eni harfe oturur
  const straight = span(p, 0.2, 0.66);
  const trim = span(p, 0.24, 0.76);
  const settle = span(p, 0.42, 0.9);
  const top = mix(ROAD.horizon, LOGO.top, settle);
  const bottom = mix(ROAD.near, LOGO.base, trim);
  // Yolculuk yavaşlayarak biter; tam sayıda tur atıldığı için çizgiler yarıkların yerinde durur
  const ahead = ROAD.laps * (1 - Math.sin((Math.min(1, p / 0.9) * Math.PI) / 2));

  const points = Array.from({ length: SAMPLES + 1 }, (_, i) => {
    const s = i / SAMPLES;
    const y = mix(top, bottom, s);
    const depth = 1 / (s + 0.16);
    const logoHalf = mix(LOGO.narrow, LOGO.wide, Math.min(1, s / ((LOGO.shoulder - LOGO.top) / (LOGO.base - LOGO.top))));
    const half = mix(1.5 + ROAD.half * s ** 1.3, logoHalf, settle);
    const bend = ROAD.bend * s * (1 - s) * Math.sin(depth * 1.7 + ahead * 1.15) * (1 - straight);
    // Şerit deseni: her tam sayı bir çizginin üst ucudur
    const lane = mix(3.2 - depth * 1.5, (mix(LOGO.top, LOGO.base, s) - SLIT.from) / SLIT.period, settle) - ahead;
    return { y, x: AXIS + bend, half, lane, mark: mix(half * 0.045, SLIT.half, settle) };
  });

  const line = (side: 1 | -1, of: typeof points, width: "half" | "mark") => of.map((q) => `${(q.x + side * q[width]).toFixed(2)} ${q.y.toFixed(2)}`);
  const ring = (of: typeof points, width: "half" | "mark") => `M${[...line(-1, of, width), ...line(1, of, width).reverse()].join("L")}Z`;
  /** Desendeki v değerinin yol üstündeki yeri */
  const find = (v: number) => {
    const i = points.findIndex((q) => q.lane >= v);
    if (i <= 0) return i === 0 ? points[0] : points[SAMPLES];
    const [a, b] = [points[i - 1], points[i]];
    const k = (v - a.lane) / (b.lane - a.lane);
    return { y: mix(a.y, b.y, k), x: mix(a.x, b.x, k), half: mix(a.half, b.half, k), lane: v, mark: mix(a.mark, b.mark, k) };
  };

  let d = ring(points, "half");
  const [first, last] = [points[0].lane, points[SAMPLES].lane];
  for (let n = Math.floor(first); n < last; n++) {
    // Harfin üstünde yarık yok: oraya denk gelen çizgi yol yerleşirken kapanır
    const long = (SLIT.long / SLIT.period) * (n + Math.round(ahead) < 0 && ahead < 0.5 ? 1 - settle : 1);
    const [from, to] = [Math.max(n, first), Math.min(n + long, last)];
    if (to - from < 0.02) continue;
    d += ring([find(from), ...points.filter((q) => q.lane > from && q.lane < to), find(to)], "mark");
  }
  return d;
}

function drive(road: SVGPathElement) {
  const tl = gsap.timeline();
  if (window.matchMedia(REDUCED).matches) return tl.set({}, {}, 1);
  // Değer atandıkça çizilir: zaman sessizce ileri geri alındığında da şekil doğru kalır
  const trip = {
    at: 0,
    get p() { return this.at; },
    set p(p: number) {
      this.at = p;
      road.setAttribute("d", p >= 0.9 ? A : roadAt(p));
    },
  };
  return tl.fromTo(trip, { p: 0 }, { p: 1, duration: 1, ease: "none" }, 0);
}
