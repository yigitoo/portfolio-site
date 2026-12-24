"use client";
import { useId, useImperativeHandle, useRef, type CSSProperties } from "react";
import { gsap, REDUCED } from "@/lib/gsap";
import type { SceneProps } from "./types";

const F = "M59.1 79.8V102.9H76.9C90.6 102.9 96.6 107.6 96.6 121.8V139.8C96.6 153.9 89.8 158.3 76.4 158.3H59.1V260.9C59.1 274.3 54.4 279.8 40.7 279.8H18.7C5.2 279.8 0 275 0 261.2V75.3C0 37.5 14.8 4.2 56.6 0.3C72.2 -1.2 118.6 2.8 117 25.1C116.6 30.9 105 53.3 100.1 56.2C87.9 63.4 59.1 39 59.1 79.8Z";
const E = "M259.7 211.3H158.5C167.9 237.4 200.7 238.2 223.4 232.5C237 229 245.8 223.3 254.6 238.6C267.8 261.2 261.7 268.1 239.2 277C231.3 280.1 224.6 282 216.1 283.2C74.5 303 62.7 132 161.8 102.6C220.6 85.2 279.6 119.7 278.9 184.1C278.7 199.2 278.1 211.3 259.7 211.3ZM156.3 171.6H219.4C219.9 145.4 183.1 141.7 167.3 154.9C161.9 159.4 159 165.2 156.3 171.6Z";
const A = "M432 173.8V260.7C432 275.2 426.7 279.8 412.7 279.8H399.7C388.1 279.8 383.4 277.2 380 265.3C364.4 283 331.6 286.3 310.6 277.9C260.1 257.8 266 162.6 347.4 167.9C359.9 168.7 365.9 172 376.9 176.7C376.4 146.8 359.6 145.1 334.6 149.3C319 151.9 309.2 158.7 301 140.2C293 122.4 291.6 113.7 312.4 106.1C324.6 101.7 338.5 98.9 351.4 98.3C405.7 96 432 118.7 432 173.8ZM376.9 222.1V213.3C366.8 206 338.9 202.5 337.6 219.4C336.1 239.9 376.9 233.5 376.9 222.1Z";
const S = "M514.3 98.2C531.3 98.2 546.3 100.7 562.2 106.9C576 112.3 588.4 117.7 580.9 135.1C563.1 176.7 549.9 146.1 517.7 147.6C512.2 147.8 501.3 149.8 504.6 157.8C510.6 172.3 600.5 164.4 597.1 228.1C593.6 292 503.3 295.3 461.1 270.3C436.5 255.7 438.5 246.8 455.3 226.3C467.2 211.6 476.9 221.6 490.5 227.7C498.2 231.1 537.3 242.9 538 228C538.8 208.7 441 220.4 444.7 153.1C446.7 114.7 479.5 98.2 514.3 98.2Z";
const M = "M773.4 125.7C786.3 109.4 801.3 102.3 821.7 100.3C823.8 107.2 830.3 113.9 837.7 115.1C830.5 136.6 853.6 151.5 869.1 138.3C871.3 147.7 876.4 153.9 886.1 156.2V260.6C886.1 274.9 881.1 279.8 866.9 279.8H845.9C832.5 279.8 826.9 275.3 826.9 261.5V181.5C826.9 163.2 820.2 153.3 800.6 155.5C793.8 156.3 786.9 159.2 782.3 164.5C778.3 169.2 778.4 169.4 778.4 175.3V261.3C778.4 276.1 772.5 279.8 758.6 279.8H738.6C723.5 279.8 719.3 274.5 719.3 259.7V182.7C719.3 168.7 716.5 156.5 700.2 155.3C691.1 154.7 682 157.2 675.4 163.7C670.6 168.6 670.9 168.5 670.9 175.2V261.2C670.9 275.7 665.3 279.8 651.3 279.8H631.3C616.7 279.8 611.5 274.8 611.5 260V123C611.5 109.4 616.1 102.9 630.2 102.9H652.2C662.4 102.9 670.4 106.7 671 118.1C675.2 114.8 679.5 111.6 684.2 109C710.7 94.7 758.6 94.7 773.4 125.7Z";
// M'nin ısırılmamış hali: yalnızca sağ üst omuz tamamlandı, kalan noktalar aynı
const M_WHOLE = "M773.4 125.7C786.3 109.4 801.3 102.3 821.7 100.3C862 96.5 886.1 117 886.1 156.2V260.6C886.1 274.9 881.1 279.8 866.9 279.8H845.9C832.5 279.8 826.9 275.3 826.9 261.5V181.5C826.9 163.2 820.2 153.3 800.6 155.5C793.8 156.3 786.9 159.2 782.3 164.5C778.3 169.2 778.4 169.4 778.4 175.3V261.3C778.4 276.1 772.5 279.8 758.6 279.8H738.6C723.5 279.8 719.3 274.5 719.3 259.7V182.7C719.3 168.7 716.5 156.5 700.2 155.3C691.1 154.7 682 157.2 675.4 163.7C670.6 168.6 670.9 168.5 670.9 175.2V261.2C670.9 275.7 665.3 279.8 651.3 279.8H631.3C616.7 279.8 611.5 274.8 611.5 260V123C611.5 109.4 616.1 102.9 630.2 102.9H652.2C662.4 102.9 670.4 106.7 671 118.1C675.2 114.8 679.5 111.6 684.2 109C710.7 94.7 758.6 94.7 773.4 125.7Z";

/** Isırıklar: iç kenar logodaki eğrinin aynısı, dış kenar onu daireye tamamlar. x/y ısırığın geldiği yön. */
const BITES = [
  { d: "M821.7 100.3C823.8 107.2 830.3 113.9 837.7 115.1A22 22 0 1 0 821.7 100.3Z", x: 16, y: -36 },
  { d: "M837.7 115.1C830.5 136.6 853.6 151.5 869.1 138.3A22.5 22.5 0 1 0 837.7 115.1Z", x: 40, y: -52 },
  { d: "M869.1 138.3C871.3 147.7 876.4 153.9 886.1 156.2A23 23 0 1 0 869.1 138.3Z", x: 44, y: -18 },
];

/** Tezgâh çizgisi: harfler buradan kabarır. */
const BASE = 284.8;
/** Harflerin taban ortası ve üst sınırı (viewBox birimi) */
const LETTERS = [
  { cx: 58, top: 0 },
  { cx: 204, top: 98 },
  { cx: 362, top: 98 },
  { cx: 520, top: 98 },
  { cx: 749, top: 98 },
];
/** Başlangıçta tezgâhın üstünde görünen pay */
const PEEK = 50;

/**
 * Dönüşümler CSS değişkeniyle sürülür: köken viewBox'a sabit kalır, GSAP'in SVG köken ölçümü
 * (yüklenme anına göre kayabiliyor) devreye girmez. Değerler verilmezse logo özgün halindedir.
 */
const pose = (cx: number): CSSProperties & Record<`--${string}`, number> => ({
  "--x": 0, "--y": 0, "--r": 0, "--sx": 1, "--sy": 1,
  transformBox: "view-box",
  transformOrigin: `${cx}px ${BASE}px`,
  transform:
    "translate(calc(var(--x) * 1px), calc(var(--y) * 1px)) rotate(calc(var(--r) * 1deg)) scale(var(--sx), var(--sy))",
});

export function FeasmScene({ ref }: SceneProps) {
  const root = useRef<SVGSVGElement>(null);
  const portal = useRef<SVGCircleElement>(null);
  const id = useId();

  useImperativeHandle(ref, () => ({
    portal: () => portal.current,
    enter: () => {
      const tl = gsap.timeline({ defaults: { ease: "none" } });
      if (window.matchMedia(REDUCED).matches) return tl.to({}, { duration: 1 });
      const q = gsap.utils.selector(root);

      q("[data-letter]").forEach((el, i) => {
        const at = i * 0.05;
        tl.fromTo(el, { "--y": BASE - LETTERS[i].top - PEEK }, { "--y": 0, duration: 0.36, ease: "power1.out" }, at)
          .fromTo(el, { "--r": -5 }, { "--r": 0, duration: 0.36, ease: "sine.inOut" }, at)
          // Hamur gibi: yayvan başlar, kabarırken uzar, oturunca yayılıp toparlanır
          .fromTo(el, { "--sx": 1.08, "--sy": 0.92 }, { "--sx": 0.96, "--sy": 1.05, duration: 0.2, ease: "sine.inOut" }, at)
          .to(el, { "--sx": 1.04, "--sy": 0.95, duration: 0.12, ease: "sine.inOut" }, at + 0.2)
          .to(el, { "--sx": 1, "--sy": 1, duration: 0.1, ease: "sine.inOut" }, at + 0.32);
      });

      const whole = q("[data-whole]");
      const bitten = q("[data-bitten]");
      tl.set(whole, { autoAlpha: 1 }, 0).set(bitten, { autoAlpha: 0 }, 0);
      q("[data-bite]").forEach((el, i) => {
        const at = 0.64 + i * 0.1;
        const { x, y } = BITES[i];
        tl.fromTo(el, { "--x": x, "--y": y }, { "--x": 0, "--y": 0, duration: 0.08, ease: "sine.inOut" }, at)
          .to(whole, { "--sy": 0.985, duration: 0.05, ease: "sine.inOut" }, at + 0.02)
          .to(whole, { "--sy": 1, duration: 0.03, ease: "sine.inOut" }, at + 0.07);
      });
      // Son ısırıkla iki çizim birebir örtüşür; maskesiz özgün yola geçilir
      return tl.set(whole, { autoAlpha: 0 }, 0.95).set(bitten, { autoAlpha: 1 }, 0.95).to({}, { duration: 0.05 }, 0.95);
    },
  }));

  return (
    <svg
      ref={root}
      viewBox="0 0 886.1 284.8"
      fill="currentColor"
      aria-hidden
      className="block h-auto w-[min(76vw,143svh)] overflow-visible md:w-[min(56vw,860px,143svh)]"
    >
      <defs>
        <clipPath id={`${id}-base`}>
          <rect x="-200" y="-200" width="1286.1" height={200 + BASE + 0.2} />
        </clipPath>
        <mask id={`${id}-bites`} maskUnits="userSpaceOnUse" x="600" y="60" width="300" height="230">
          <rect x="600" y="60" width="300" height="230" fill="#fff" />
          {BITES.map((b) => (
            <path key={b.d} data-bite style={pose(0)} d={b.d} fill="#000" />
          ))}
        </mask>
      </defs>
      <g clipPath={`url(#${id}-base)`}>
        <path data-letter style={pose(LETTERS[0].cx)} d={F} />
        <path data-letter style={pose(LETTERS[1].cx)} d={E} />
        <g data-letter style={pose(LETTERS[2].cx)}>
          <path d={A} />
          <circle ref={portal} cx="358" cy="219.6" r="11" fill="none" />
        </g>
        <path data-letter style={pose(LETTERS[3].cx)} d={S} />
        <g data-letter style={pose(LETTERS[4].cx)}>
          <path data-bitten d={M} />
          <g data-whole className="invisible" style={pose(611)}>
            <path d={M_WHOLE} mask={`url(#${id}-bites)`} />
          </g>
        </g>
      </g>
    </svg>
  );
}
