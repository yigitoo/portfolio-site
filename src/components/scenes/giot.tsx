"use client";
import { useId, useImperativeHandle, useRef } from "react";
import { gsap, REDUCED } from "@/lib/gsap";
import type { SceneProps } from "./types";

// Kaynak: public/logos/giot.svg
const BLOCK = "M0 0L510.4 0L510.4 108.4L444.6 153.7L444.6 106.8L341.8 106.8L341.8 224.4L269.6 274.2L168.2 274.2L168.2 344L146.8 358.7L146.8 209.3C146.8 184 154.8 177.2 168.1 177.2C181.4 177.2 189.4 184 189.4 209.3L189.4 243.3L270.2 243.3C268.2 170.4 262.2 102.3 167 102.3C108 102.3 65.6 132.3 65.6 215.1L65.6 414.5L0 459.7Z";
const G = "M65.6 414.5L146.8 358.7L146.8 397.2C146.8 414.8 147.9 438.5 168.6 438.5C189.2 438.5 190.3 414.8 190.3 397.2L190.3 344L168.2 344L268.9 274.7L268.9 509.1L235.9 509.1L221.4 475.1C207.5 500.4 181.7 512.7 154.2 512.7C90 512.7 71.8 466 65.6 414.5Z";
const I = "M341.8 224.4L444.6 153.7L444.6 507.3L341.8 507.3Z";
const O = "M516.9 211.4C516.9 134.3 557.4 104.2 619.2 104.2C681 104.2 721.5 134.3 721.5 211.4L721.5 397.2C721.5 475.3 685.3 514.3 619.2 514.3C553.2 514.3 516.9 475.3 516.9 397.2ZM598.7 212.7L598.7 400.7C598.7 430.8 605 440.3 618.4 440.3C631.8 440.3 638.1 430.8 638.1 400.7L638.1 212.7C638.1 189.8 633.4 178.2 618.4 178.2C603.3 178.2 598.7 189.8 598.7 212.7Z";
const T = "M743.1 109.3L946.6 109.3L946.6 211.4L896.6 211.4L896.6 509.1L793.8 509.1L793.8 211.4L743.1 211.4Z";

// G ve I kütlesinin sağ dış hattı (I'nın 3 birim içinden başlar): O ve T bu hattın arkasından çıkar
const RIGHT_OF_GI = "M507.4 -20L507.4 106.8L441.6 152.1L441.6 540L1400 540L1400 -20Z";
// O'nun sağ dış hattı (4 birim içeriden, arada kıl payı çizgi kalmasın diye): T bunun arkasından çıkar, O'nun boşluğunda hiç görünmez
const RIGHT_OF_O = "M619.2 104.2C681 104.2 721.5 134.3 721.5 211.4L721.5 397.2C721.5 475.3 685.3 514.3 619.2 514.3L1700 514.3L1700 104.2Z";

/** Kesik çizgisi: blok ile alt yarılar yalnızca bu doğru üzerinde kayar, kenarları hiç ayrılmaz. */
const CUT = { x: 510.4 / 619.6, y: -351.3 / 619.6 };
const along = (d: number) => ({ x: CUT.x * d, y: CUT.y * d });
/** Logonun ortası ile G ve I kütlesinin ortası arasındaki pay: kompozisyon O ve T çıkana kadar da ortada durur */
const CENTRE = 473.3 - 255.2;

export function GiotScene({ ref }: SceneProps) {
  const svg = useRef<SVGSVGElement>(null);
  const hole = useRef<SVGCircleElement>(null);
  const id = useId();

  useImperativeHandle(ref, () => ({ enter: () => assemble(svg.current!), portal: () => hole.current }));

  return (
    <svg
      ref={svg}
      aria-hidden
      viewBox="0 0 946.6 514.3"
      fill="currentColor"
      // 84svh genişlik = 46svh yükseklik (oran 1.84)
      className="block h-auto w-[min(76vw,84svh)] overflow-visible md:w-[min(56vw,860px,84svh)]"
    >
      <clipPath id={`${id}-gi`}><path d={RIGHT_OF_GI} /></clipPath>
      <clipPath id={`${id}-o`}><path d={RIGHT_OF_O} transform="translate(-4 0)" /></clipPath>
      <g data-all>
        <g clipPath={`url(#${id}-gi)`}>
          <g data-o>
            <g clipPath={`url(#${id}-o)`}>
              <path data-t d={T} />
            </g>
            <path fillRule="evenodd" d={O} />
            <circle ref={hole} cx="618.4" cy="309.3" r="19.4" fill="none" />
          </g>
        </g>
        <path data-g d={G} />
        <path data-i d={I} />
        <path data-block d={BLOCK} />
      </g>
    </svg>
  );
}

/** Blok üst sağdan, alt yarılar alt soldan aynı kesik üzerinde kayar; önce I, sonra G okunur, ardından O ve T çıkar. */
function assemble(svg: SVGSVGElement) {
  const tl = gsap.timeline();
  if (window.matchMedia(REDUCED).matches) return tl.set({}, {}, 1);

  const [all, block, g, i, o, t] = ["all", "block", "g", "i", "o", "t"].map((n) => svg.querySelector(`[data-${n}]`)!);
  const home = { x: 0, y: 0 };

  tl.fromTo(block, along(340), { ...home, duration: 0.49, ease: "sine.out" }, 0)
    .fromTo(i, along(-340), { ...home, duration: 0.49, ease: "sine.out" }, 0)
    // G en son gelir, yuvasını az aşıp oturur: harflerin okunduğu an bu kilittir
    .fromTo(g, along(-430), { ...along(9), duration: 0.52, ease: "sine.out" }, 0)
    .to(g, { ...home, duration: 0.06, ease: "sine.inOut" }, 0.52);

  tl.fromTo(all, { x: CENTRE }, { x: 0, duration: 0.34, ease: "sine.inOut" }, 0.61)
    .fromTo(o, { x: -282 }, { x: 0, duration: 0.24, ease: "sine.inOut" }, 0.61)
    .fromTo(t, { x: -310 }, { x: 0, duration: 0.24, ease: "sine.inOut" }, 0.71);

  return tl.set({}, {}, 1);
}
