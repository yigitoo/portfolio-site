"use client";
import { useId, useImperativeHandle, useRef } from "react";
import { bySlug } from "@/data/projects";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { gsap } from "@/lib/gsap";
import type { SceneProps } from "./types";

gsap.registerPlugin(DrawSVGPlugin);

// Özgün çizim: public/logos/aie.svg
const A =
  "M290.3 430.2C271.5 266.1 79.5 229.1 3.6 376.2C55.1 109.3 404.2 193.5 380.8 456.1C377.6 492.1 365.1 529.8 344.9 562.2C249.1 715.6 -23.3 669.3 1.5 536.4C9 495.9 50.8 468.2 95.2 451.4C141 434 224.6 414.4 290.3 430.2ZM291.2 443.1C256.7 437.1 184.6 467.7 144.7 493.1C133.6 500.2 100 520.7 88.4 545.2C49.1 628.3 186.1 702.7 264.4 568.1C273.9 551.6 297.6 498.9 291.2 443.1Z";
const I =
  "M469.1 195.3C469.5 212.3 468.1 267.6 467.5 290.8C465.2 369.6 464.3 543.4 475.5 609.5C479.6 633.7 483.3 649.2 493.4 666.6C465.3 664.1 442.9 622.2 434.4 596.8C417.1 545 413 483.8 409.2 445.7C402.6 379.8 388.3 241 469.1 195.3Z";
const E =
  "M578.8 437.8C597.5 601.8 789.5 638.8 865.5 491.7C814 758.6 464.8 674.4 488.2 411.9C491.4 375.9 503.9 338.1 524.1 305.8C619.9 152.4 892.3 198.6 867.6 331.6C860 372 818.2 399.8 773.9 416.6C728 433.9 644.5 453.5 578.8 437.8ZM577.8 424.8C612.4 430.8 684.4 400.3 724.4 374.8C735.4 367.8 769 347.2 780.6 322.7C819.9 239.6 682.9 165.2 604.7 299.8C595.1 316.3 571.4 369.1 577.8 424.8Z";
// Hilal iki daireden oluşur: dolunay ve onu örten gölge
const MOON = "M453.3 14.3C498.7 14.3 535.4 50.7 535.4 95.6C535.4 140.6 498.7 177 453.3 177C407.9 177 371.2 140.6 371.2 95.6C371.2 50.7 407.9 14.3 453.3 14.3Z";
const SHADOW = "M402.2 36.8C374.4 57.6 367.8 95.7 387.4 121.9C407 148.1 445.5 152.5 473.3 131.6C501.1 110.8 507.7 72.7 488.1 46.5C468.4 20.3 430 15.9 402.2 36.8Z";
const STAR = "M372.4 0C378.1 0 382.8 4.6 382.8 10.4C382.8 16.1 378.1 20.7 372.4 20.7C366.7 20.7 362 16.1 362 10.4C362 4.6 366.7 0 372.4 0Z";

// Kalem izleri (maske). "a"nın izi neredeyse harfin dış konturudur: içeriye doğru harfin kalınlığı kadar boyar.
const PEN_A = "M0 400L4 376C58 122 394 205 380.8 456.1C377.6 492.1 365.1 529.8 344.9 562.2C249.1 715.6 -23.3 669.3 1.5 536.4C9 495.9 50.8 468.2 95.2 451.4C141 434 224.6 414.4 290.3 430.2L297 432";
const PEN_I = "M478 176C420 250 432 340 437 430C440 530 450 620 506 690";
// "e", "a"nın yarım tur dönmüş hâlidir. İzi "a"nın koordinatlarında durur, çubuktan başlayıp geriye yazılır;
// kalem burada orta çizgiyi izler ki gövde sırası gelmeden görünmesin.
const PEN_E = "M278 436.5C150 445 48 490 45 545C42 605 95 655 175 655C285 655 330 540 335 446C345 190 50 165 -14 412";
const HALF_TURN = "rotate(180 434.55 434)";
const PENS = [
  ["a", PEN_A, 181],
  ["i", PEN_I, 110],
  ["e", PEN_E, 128],
] as const;

const MOON_CENTRE = "453.3 95.65";
// Yörünge tek bir Bezier yayı: x ve y aynı ilerlemeyi okur, ay "a"nın üstünden aşıp "i"nin tepesine iner
const glide = gsap.parseEase("sine.out");
const arc = (c1: number, c2: number) => (progress: number) => {
  const t = glide(progress);
  const r = 1 - t;
  return 3 * r * r * t * c1 + 3 * r * t * t * c2 + t ** 3;
};

export function AieScene({ ref }: SceneProps) {
  const svg = useRef<SVGSVGElement>(null);
  const light = useRef<HTMLDivElement>(null);
  const portal = useRef<SVGCircleElement>(null);
  const id = useId();
  const url = (name: string) => `url(#${id}${name})`;

  useImperativeHandle(ref, () => ({
    enter: () => {
      const $ = gsap.utils.selector(svg);
      return gsap
        .timeline({ defaults: { ease: "none" } })
        .fromTo(light.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0)
        // Dolunay soldan doğar, kelimenin üstünden geçerken hilale döner
        .fromTo($("[data-moon]"), { x: -490 }, { x: 0, duration: 0.64, ease: arc(-0.05, 0.38) }, 0)
        .fromTo($("[data-moon]"), { y: 330 }, { y: 0, duration: 0.64, ease: arc(0.93, 1.35) }, 0)
        .fromTo($("[data-shadow]"), { x: -101, y: -74 }, { x: 0, y: 0, duration: 0.62, ease: "sine.inOut" }, 0.06)
        // Küçük yıldız ayın içinden kopar, üstünden dolanıp yerine geçer
        .fromTo($("[data-orbit]"), { rotation: 160, svgOrigin: MOON_CENTRE }, { rotation: 0, svgOrigin: MOON_CENTRE, duration: 0.7, ease: "sine.inOut" }, 0.06)
        .fromTo($("[data-star]"), { x: 52, y: 55 }, { x: 0, y: 0, duration: 0.4, ease: "sine.inOut" }, 0.12)
        // "a" ayın izinde yazılır, kalem aynı çizgide sağa geçip "e"yi yazar; "i" yerine oturan aydan aşağı iner
        .fromTo($("[data-pen=a]"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.48, ease: "sine.inOut" }, 0.08)
        .fromTo($("[data-pen=i]"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.28, ease: "sine.inOut" }, 0.58)
        .fromTo($("[data-pen=e]"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.38, ease: "sine.inOut" }, 0.54)
        .to({}, { duration: 0.08 }, 0.92);
    },
    portal: () => portal.current,
  }));

  return (
    <>
      <div
        ref={light}
        aria-hidden
        className="absolute inset-0"
        style={{ background: bySlug("aie")!.background }}
      />
      <svg ref={svg} aria-hidden viewBox="0 0 869.1 666.7" className="relative h-auto w-[min(76vw,59.9svh)] overflow-visible md:w-[min(56vw,860px,59.9svh)]">
        <defs>
          <linearGradient id={`${id}ink`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="869" y2="667">
            <stop stopColor="#5BC7FA" />
            <stop offset="1" stopColor="#81E4FC" />
          </linearGradient>
          {PENS.map(([letter, d, width]) => (
            <mask key={letter} id={`${id}${letter}`} maskUnits="userSpaceOnUse" x="-20" y="-20" width="910" height="710">
              <path data-pen={letter} d={d} transform={letter === "e" ? HALF_TURN : undefined} fill="none" stroke="#fff" strokeWidth={width} />
            </mask>
          ))}
          <mask id={`${id}moon`} maskUnits="userSpaceOnUse" x="360" y="0" width="190" height="190">
            <rect x="360" width="190" height="190" fill="#fff" />
            <path data-shadow d={SHADOW} fill="#000" />
          </mask>
        </defs>
        <g fill={url("ink")}>
          <path d={A} mask={url("a")} />
          <path d={I} mask={url("i")} />
          <path d={E} mask={url("e")} />
          <g data-moon>
            <g data-orbit>
              <path data-star d={STAR} />
            </g>
            <path d={MOON} mask={url("moon")} />
            <circle ref={portal} cx="437.75" cy="84.2" r="59" fill="transparent" />
          </g>
        </g>
      </svg>
    </>
  );
}
