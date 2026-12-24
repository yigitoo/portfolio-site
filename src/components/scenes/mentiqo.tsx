"use client";
import { useId, useImperativeHandle, useRef } from "react";
import { bySlug } from "@/data/projects";
import { gsap, REDUCED } from "@/lib/gsap";
import type { SceneProps } from "./types";

// Kaynak: public/logos/mentiqo.svg. Her harf bir sayfa; from ve to, sayfanın sol ve sağ kenarı.
const PAGES = [
  { from: 0, to: 497.5, d: "M27 0.1H118.7C131.6 0.1 153.5 -3.4 171 44.9L263.3 299.9L367.3 0.1H495.1C485.4 24.5 480.1 40.5 480.1 72.9V335.9C480.1 367.5 485.4 384.2 494.9 407.4H353.2C359.1 392.2 367.7 375.4 367.7 346.1V29L280.8 281C278 289.2 272.5 320 272.5 333.9C272.5 366.6 279.6 392.7 287.2 407.3H180.3L60 83.7V264.4C60 304.6 81.1 370.8 110.7 407.4H0C28.6 368.8 50.4 310.3 50.4 251V58.2C43.3 33.6 36.1 19 27 0.1Z" },
  { from: 497.5, to: 798, d: "M671.5 87.9C740.5 87.9 788.7 121.3 788.7 174.6C788.7 228.8 735.3 274.5 656.3 274.5C648.5 274.5 633.9 270.2 617.4 268.7C632.2 308.1 658.5 353.1 711.9 353.1C751.4 353.1 779.8 319.8 795.8 287.3L801 289.7C794.7 312.2 792.3 327.3 775.6 351.5C752.2 385.7 706 416.5 649.2 416.5C561.7 416.5 499.6 348.6 499.6 256.9C499.6 160.5 571.5 87.9 671.5 87.9ZM668.8 97.9C689.8 97.9 703.9 133.2 703.9 169.3C703.9 223 679.6 263.4 639.5 263.4C624.6 263.4 619.2 259.7 616.3 258.1C612.9 247 611.8 237.4 611.8 219.6C611.8 150.6 636.6 97.9 668.8 97.9Z" },
  { from: 798, to: 1152, d: "M800.5 127.1C850.4 123.3 889.5 114.9 929.2 92.6V245.7C939.5 198.5 973.3 150.9 987.6 135.1C1012.8 107.4 1043.7 87.6 1074.2 87.6C1113.6 87.6 1135.7 119.8 1135.7 155.3V341.4C1135.7 365.6 1141 387.3 1150.7 407.3H1008.4C1017.6 388.6 1023.4 367.4 1023.4 344.5V180.3C1023.4 164.7 1022.2 141.2 1009 141.2C986.7 141.2 942.2 210.4 929.6 269.6V338.8C929.6 369.2 937.4 392.6 944.9 407.3H801.7C814 381.9 816.5 366.5 816.5 342.3V183.3C816.5 163.3 813.1 146 800.5 127.1Z" },
  { from: 1152, to: 1327, d: "M1154.2 104.5C1227.4 98.5 1271.9 66.4 1282.8 0.5H1288.5V105H1325.5V113.7H1288.5V298.8C1288.5 367 1286.8 386.9 1324.4 407.8C1281.7 408.8 1258.9 408.5 1231.5 401.2C1181.2 387.9 1175.9 352.1 1175.9 332.8V141.3C1175.9 137.3 1177.3 122 1154.2 104.5Z" },
  { from: 1327, to: 1474.8, d: "M1329 146.4C1375.7 144.9 1420.7 133.3 1456.5 112.8V336.9C1456.5 368.2 1461.8 385.3 1471.1 408.1H1344.7V204C1344.7 181.9 1342.7 171.8 1329 146.4Z" },
  { from: 1474.8, to: 1804, ribbon: true, d: "M1613.2 88.1C1654.5 88.1 1701.1 110.9 1740.2 110.9C1762.1 110.9 1783.2 102.9 1793 96.1V589.3L1737.1 474.5L1680.8 590.2V293.7C1674.4 320.8 1659.7 350.7 1652.6 362.6C1635.5 391.2 1611.2 415.4 1579.6 415.4C1518.6 415.4 1478.6 359.9 1478.6 275.3C1478.6 173.3 1534.5 88.1 1613.2 88.1ZM1651 103.4C1660.4 103.4 1674.5 108.6 1680.6 115.6V235.6C1680.6 268 1657 359.3 1626.8 359.3C1606.7 359.3 1591.3 315.9 1591.3 252.8C1591.3 169.5 1615.3 103.4 1651 103.4Z" },
  { from: 1804, to: 2147.8, d: "M1982.8 87.4C2082.5 87.4 2147.8 160.5 2147.8 254.6C2147.8 345.6 2083.6 416.6 1983.1 416.6C1881.9 416.6 1814.9 345.3 1814.9 256.2C1814.9 158.4 1886.3 87.4 1982.8 87.4ZM1982.4 92.9C2018.1 92.9 2040.1 166.8 2040.1 253.3C2040.1 342.4 2017.8 411.3 1982.5 411.3C1945.4 411.3 1924.6 337.7 1924.6 253.9C1924.6 162.2 1948 92.9 1982.4 92.9Z" },
];
const DOT = "M1397.8 0.8C1426.7 0.8 1450.1 24.8 1450.1 54.4C1450.1 84 1426.7 108 1397.8 108C1368.9 108 1345.5 84 1345.5 54.4C1345.5 24.8 1368.9 0.8 1397.8 0.8Z";
const DOT_X = 1397.8;
const DOT_PAGE = 4;
const CENTRE = 1073.9;

export function MentiqoScene({ ref }: SceneProps) {
  const svg = useRef<SVGSVGElement>(null);
  const dot = useRef<SVGPathElement>(null);
  const clipId = useId();

  useImperativeHandle(ref, () => ({ enter: () => openBook(svg.current!), portal: () => dot.current }));

  return (
    <>
      <div aria-hidden className="absolute top-0 left-0 h-[100lvh] w-full" style={{ background: bySlug("mentiqo")!.background }} />
      <svg
        ref={svg}
        aria-hidden
        viewBox="0 0 2147.8 590.2"
        fill="currentColor"
        fillRule="evenodd"
        // 167svh genişlik = 46svh yükseklik (oran 3.64)
        className="relative block h-auto w-[min(76vw,167svh)] overflow-visible md:w-[min(56vw,860px,167svh)]"
      >
        {/* q'nun kurdelesi: gövde sabit kalır, çentikli uç satır çizgisinin altından aşağı iner */}
        <clipPath id={clipId}>
          <path d="M1460 -20H1820V407.3H1674V430H1460Z" />
          <path data-ribbon d="M1670 0H1804V620L1737.1 482.6L1670 620Z" />
        </clipPath>
        {PAGES.map(({ d, ribbon }) => (
          <g key={d} data-page>
            <path d={d} clipPath={ribbon ? `url(#${clipId})` : undefined} />
          </g>
        ))}
        <path ref={dot} data-dot d={DOT} />
      </svg>
    </>
  );
}

const STEPS = 60;
const PAGES_END = 0.76;
const TURN = 0.42; // tek sayfanın payı
const CLOSED = 0.07; // kapalı sayfanın görünen kalınlığı
const TILT = 0.13; // dönen sayfanın serbest kenarındaki eğim

const turnEase = gsap.parseEase("sine.inOut");

/** t anında (0-1) sayfaların duruşu. Kenarlar zincirleme bağlıdır; kitap açılırken hep ortalı kalır. */
function poseAt(t: number) {
  const now = Math.pow(t, 1.25); // ilk sayfa ağır açılır
  const lag = (1 - TURN) / (PAGES.length - 1);
  const fold = PAGES.map((_, k) => {
    const p = gsap.utils.clamp(0, 1, (now - k * lag) / TURN);
    return (1 - (0.35 * p + 0.65 * turnEase(p))) * Math.acos(CLOSED);
  });
  const widths = PAGES.map(({ from, to }, k) => (to - from) * Math.cos(fold[k]));
  let edge = CENTRE - widths.reduce((a, w) => a + w, 0) / 2;
  return PAGES.map((_, k) => {
    const left = edge;
    edge += widths[k];
    return { left, right: edge, scaleX: Math.cos(fold[k]), slope: TILT * Math.sin(2 * fold[k]) };
  });
}

/**
 * Kapalı kitap ve üstündeki nokta birlikte bir "i" gibi durur. Sayfalar soldan sağa açılıp harflere dönüşür,
 * q'nun kurdelesi iner, nokta en son kendi harfine konar.
 */
function openBook(svg: SVGSVGElement) {
  const tl = gsap.timeline();
  if (window.matchMedia(REDUCED).matches) return tl.set({}, {}, 1);

  const pages = gsap.utils.toArray<SVGGElement>("[data-page]", svg);
  const dot = svg.querySelector("[data-dot]");
  const ribbon = svg.querySelector("[data-ribbon]");

  // Duruşlar önceden örneklenir: zincir geri sarmada da sessiz ölçümde de aynı sonucu verir
  const poses = Array.from({ length: STEPS + 1 }, (_, s) => poseAt(s / STEPS));
  pages.forEach((page, k) => {
    // GSAP, SVG öğesini kendi kutusunun sol üstünden dönüştürür; x ve y buna göre hesaplanır
    const box = page.getBBox().x;
    const inset = box - PAGES[k].from;
    const own = poses.map((pose) => pose[k]);
    const frames = {
      x: own.map((p) => p.left + inset * p.scaleX - box),
      y: own.map((p) => p.slope * (p.right - p.left - inset * p.scaleX)),
      scaleX: own.map((p) => p.scaleX),
      skewY: own.map((p) => (-Math.atan(p.slope) * 180) / Math.PI),
    };
    // rotation, skewX, scaleY: sahne yeniden kurulursa önceki matristen kalan değerler sıfırlanır
    gsap.set(page, { rotation: 0, skewX: 0, scaleY: 1, x: frames.x[0], y: frames.y[0], scaleX: frames.scaleX[0], skewY: frames.skewY[0] });
    tl.to(page, { keyframes: { ...frames, easeEach: "none" }, duration: PAGES_END, ease: "none" }, 0);
  });

  // Nokta, harfinin üstünde onunla birlikte yol alır
  const follow = poses.map((pose, s) => {
    const own = pose[DOT_PAGE].left + (DOT_X - PAGES[DOT_PAGE].from) * pose[DOT_PAGE].scaleX - DOT_X;
    const start = CENTRE - DOT_X;
    return start + (own - start) * Math.min(1, s / (STEPS * 0.3));
  });
  gsap.set(dot, { x: follow[0], y: -132 });
  tl.to(dot, { keyframes: { x: follow, easeEach: "none" }, duration: PAGES_END, ease: "none" }, 0)
    .fromTo(dot, { y: -132 }, { y: -172, duration: 0.36, ease: "sine.out" }, 0)
    .to(dot, { y: 0, duration: 0.22, ease: "land" }, 0.77)
    .fromTo(ribbon, { y: -214 }, { y: 0, duration: 0.24, ease: "sine.inOut" }, 0.64);

  return tl.set({}, {}, 1);
}
