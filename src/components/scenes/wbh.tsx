"use client";
import { useId, useImperativeHandle, useRef } from "react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { gsap, REDUCED } from "@/lib/gsap";
import type { SceneProps } from "./types";

gsap.registerPlugin(DrawSVGPlugin);

// Kaynak: public/logos/wbh.svg
const W = "M0 0.4L101.1 0.4L141.8 138.4L188.4 0L271.9 0L318.6 138.3L359.3 0.4L458.8 0.4L364.3 290.3L280.1 290.3L229.4 147.1L178.6 290.3L94.4 290.3Z";
const B = "M475.1 0.3L639.4 0.3C693.5 0.3 736.7 22.2 736.7 71.6C736.7 105.2 718.6 124.7 686.1 137.8C725.1 150.2 746.3 169.3 746.3 209C746.3 261.3 697.9 288.3 637.3 288.3L475.1 288.3ZM569.6 73.3L612.1 73.3C626.5 73.3 642 77.4 642 92.8C642 108.9 628.1 113.3 612.9 113.3L569.6 113.3ZM569.6 172.8L619.2 172.8C634.7 172.8 649.4 178.4 649.4 194C649.4 209.7 634.8 215.3 619.2 215.3L569.6 215.3Z";
const H = "M767.6 0.4L864.1 0.4L864.1 101.8L952.1 101.8L952.1 0.4L1048.6 0.4L1048.6 288.3L952.1 288.3L952.1 184.8L864.1 184.8L864.1 288.3L767.6 288.3Z";
const TAGLINE = [
  "M9.2 376.7L14.3 376.7L20.2 449L64.6 376.3L68.8 376.3L74 449.1L118.2 376.9L123.9 376.9L74.4 456.8L70.1 456.8L64.6 384.8L20.3 456.8L16.2 456.8Z",
  "M201.8 417.8L132.1 417.8C133.2 439 138.8 453 162.8 453C174.8 453 182.5 447.8 191.1 441.9L193.6 446.2C184.2 452.8 177.8 457.7 161.1 457.7C140.9 457.7 127.3 443.5 127.3 425.1C127.3 397.3 150.1 375.1 172.5 375.1C193 375.1 203.6 388.6 203.6 405.3C203.6 413.3 202.6 413.1 201.8 417.8ZM134 413.3L197.4 413.3C197.8 410.3 198.4 410.4 198.4 405.7C198.4 392.7 191.2 379.8 174.5 379.8C155.4 379.8 141.2 391.7 134 413.3Z",
  "M291.8 341.3L296.8 341.3L282.3 394.9C290.6 383.9 302.2 375.1 318.8 375.1C337.6 375.1 350.7 389.3 350.7 408.2C350.7 432.5 332.7 457.7 306.8 457.7C285.4 457.7 278.7 447.3 272.2 432.5L266.2 455.8L261 455.8ZM317.6 379.7C334.1 379.7 345.4 392.5 345.4 408.2C345.4 431.4 328.8 453.1 306.5 453.1C287.7 453.1 275.7 440 275.7 422.6C275.7 401.3 296.2 379.7 317.6 379.7Z",
  "M382.6 380.4C389.8 377.6 397.9 375.8 410 375.8C430.3 375.8 442.9 389.7 437.4 409.7L425 455.7L420.1 455.7L424.2 439.4C415.4 450.5 406.7 457.7 388.1 457.7C377.9 457.7 363.6 450.7 363.6 436.7C363.6 420.2 376.1 408 398.7 408C418.1 408 422.5 411.3 432.7 412.3C435.2 394.5 433.1 380.6 407.3 380.6C397.4 380.6 392.1 382 385.8 384.3ZM430.5 417C420.8 415.1 413 412.9 396.9 412.9C379.1 412.9 369.1 423 369.1 435.8C369.1 444.4 376.8 453.3 389.3 453.3C410.2 453.3 424.6 439 428.3 425.2Z",
  "M474.3 376.8L479.4 376.8L474.8 393.1C484.6 383.2 489.7 375.2 509 375.2C529.2 375.2 537.6 392 532.8 410.5L520.9 455.7L515.8 455.7L527 413.5C531.7 395.5 526.5 379.8 507.3 379.8C491.2 379.8 480.8 390 472.1 404.2L458 455.9L453 455.9Z",
  "M637.8 376.7L642.9 376.7L624 446.6C618.7 466.4 606.9 481.1 582.4 481.1C566.1 481.1 554.9 475.5 544.5 466.4L548.1 463.2C558.2 471 567.4 476.2 583.3 476.2C602.3 476.2 613.6 464.8 618.3 448.6L623 432.4C612.7 442.5 604.2 450 585.9 450C571.2 450 554.1 438 554.1 420C554.1 393.9 575.1 375.2 599 375.2C616.4 375.2 624.8 384.5 631.8 398.9ZM598.2 379.9C616.3 379.9 628.6 393.5 628.6 407.5C628.6 428.3 608.2 445.2 588 445.2C572.3 445.2 559.5 435.1 559.5 419.1C559.5 400.8 574 379.9 598.2 379.9Z",
  "M727.1 341.5L732.2 341.5L717.8 394.8C726.1 384 734.6 375.1 752.1 375.1C772.1 375.1 781.1 391.8 776.2 410.3L764.1 455.9L759.1 455.9L770.2 413.8C775.2 395.1 769.9 379.9 750.8 379.9C730.6 379.9 720.2 393.8 714 408.9L701.4 455.8L696.3 455.8Z",
  "M811.1 380.4C818.2 377.7 825.8 375.8 837.6 375.8C858.9 375.8 871.2 389.1 865.7 409.9L853.4 455.8L848.3 455.8L852.8 438.8C844.8 450.5 833.5 457.7 816.4 457.7C803.7 457.7 791.9 449.3 791.9 435.7C791.9 419.7 805.5 408.1 826.7 408.1C846.3 408.1 850.5 411 860.8 412.2C864 394.4 860.5 380.5 836.5 380.5C824.8 380.5 820.4 382.2 813.8 384.4ZM858.8 416.7C849.1 415.1 842.6 412.9 825.9 412.9C807.9 412.9 797.3 422 797.3 436C797.3 444.8 805.2 453.4 818 453.4C838 453.4 852.7 438.7 856.2 426.1Z",
  "M902.6 376.8L907.7 376.8L901.4 400.4C911.5 386.7 923.3 375.8 941.7 375.3L939.9 380.1C920.9 382.5 909 394.2 899.1 409.8L886.3 455.7L881.4 455.7Z",
  "M1036.5 341.3L1041.6 341.3L1010.7 455.7L1005.6 455.7L1010.5 438.7C1000.8 450.9 988.2 457.8 973.7 457.8C955.9 457.8 942 443 942 424.4C942 398.6 962.3 375.2 985.2 375.2C1005.7 375.2 1014.8 385.2 1020.5 400.3ZM987.5 379.7C1006.2 379.7 1017.1 395 1017.1 409.1C1017.1 433.2 996.3 453.1 974.4 453.1C960 453.1 947.4 441.3 947.4 424.2C947.4 400.2 964.7 379.7 987.5 379.7Z",
];

/** Kalemin izi: maske içinde sırayla çizilir ve altındaki özgün harfleri açar. */
const A = "M383 383C392 379 398 378.2 409 378.2C430 378.2 439.5 390 435 409L422.3 457";
const A_BOWL = "M434 414.7C421 412.8 415 410.4 398 410.4C377 410.4 366.3 421 366.3 436.5C366.3 447 376 455.5 389 455.5C407 455.5 424 443 431 423";
const PEN: { d: string; x?: number }[] = [
  { d: "M11.6 375.5L18.2 456L66.7 376.5L72.2 456.5L121.7 375.5" },
  { d: "M134.5 415.5L200.5 415.5C205 392 193 377.5 173 377.5C151 377.5 129.7 398 129.7 425C129.7 443 141 455.4 162 455.4C176 455.4 183 451 194 443" },
  { d: "M294.6 340L263.2 457" },
  { d: "M273 426C275 398 296 377.4 318 377.4C336 377.4 348 391 348 408.2C348 432 330 455.4 306.6 455.4C287 455.4 273 442 273 420" },
  { d: A },
  { d: A_BOWL },
  { d: "M477.2 375.5L455.2 457" },
  { d: "M470 408C482 387 492 377.5 508 377.5C528 377.5 534.5 393 530 411L518 457" },
  { d: "M630.5 409C629 389 617 377.5 598.6 377.5C575 377.5 556.8 396 556.8 419.5C556.8 437 571 447.6 587 447.6C608 447.6 627 428 630.5 404" },
  { d: "M640.7 375.5L621.3 447C616 467 604 478.7 583 478.7C567 478.7 556 473 544 463" },
  { d: "M730 340L698.5 457" },
  { d: "M711 412C719 392 731 377.5 751.5 377.5C771 377.5 778 393 773.3 411L761.2 457" },
  { d: A, x: 428.3 },
  { d: A_BOWL, x: 428.3 },
  { d: "M905.5 375.5L883.5 457" },
  { d: "M897 411C910 391 922 379 943 377.5" },
  { d: "M1019 412C1018 391 1006 377.5 987 377.5C963 377.5 944.7 400 944.7 424.3C944.7 442 957 455.5 974 455.5C994 455.5 1013 438 1019 408" },
  { d: "M1039.4 340L1007.8 457" },
];

const VIEW_W = 1048.6;

export function WbhScene({ ref }: SceneProps) {
  const svg = useRef<SVGSVGElement>(null);
  const hole = useRef<SVGCircleElement>(null);
  const penId = useId();

  useImperativeHandle(ref, () => ({ enter: () => assemble(svg.current!), portal: () => hole.current }));

  return (
    <svg
      ref={svg}
      aria-hidden
      viewBox="0 0 1048.6 481.1"
      fill="currentColor"
      fillRule="evenodd"
      // 100svh genişlik = 46svh yükseklik (oran 2.18)
      className="block h-auto w-[min(76vw,100svh)] overflow-visible md:w-[min(56vw,860px,100svh)]"
    >
      <mask id={penId} maskUnits="userSpaceOnUse" x="-10" y="330" width="1070" height="160">
        <g fill="none" stroke="#fff" strokeWidth="10" strokeLinejoin="round">
          {PEN.map(({ d, x }, i) => (
            <path key={i} data-pen d={d} transform={x ? `translate(${x} 0)` : undefined} />
          ))}
        </g>
      </mask>

      <path data-w d={W} />
      <g data-b>
        <path d={B} />
        <circle ref={hole} cx="608" cy="194" r="20" fill="none" />
      </g>
      <path data-h d={H} />
      <g mask={`url(#${penId})`}>
        {TAGLINE.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

/**
 * Üç ağır harf birbirine dayanır. Harflerin ölçek merkezi kendi sol kenarlarıdır; birlikte hareket eden
 * parçalar aynı süre ve eğriyi paylaştığı için temas eden kenarlar arasında boşluk ya da bindirme oluşmaz.
 */
function assemble(svg: SVGSVGElement) {
  const tl = gsap.timeline();
  if (window.matchMedia(REDUCED).matches) return tl.set({}, {}, 1);

  const [w, b, h] = ["[data-w]", "[data-b]", "[data-h]"].map((s) => svg.querySelector(s)!);
  const pen = gsap.utils.toArray<SVGPathElement>("[data-pen]", svg);
  gsap.set(w, { svgOrigin: "0 0" });
  gsap.set(b, { svgOrigin: "475.1 0" });
  gsap.set(h, { svgOrigin: "767.6 0" });

  // Ekran kenarları, logo biriminde
  const unit = () => VIEW_W / svg.getBoundingClientRect().width;
  const left = () => -svg.getBoundingClientRect().left * unit();
  const right = () => left() + window.innerWidth * unit();

  // W ve B başlangıçta kenarlardan görünür; W ortaya yakın durur, B gelip ona dayanır
  tl.fromTo(w, { x: () => left() - 270, scaleX: 1 }, { x: 170, duration: 0.32, ease: "sine.out" }, 0)
    .fromTo(b, { x: () => right() - 165 - 475.1, scaleX: 1 }, { x: 153.7, duration: 0.33, ease: "none" }, 0)
    .to(w, { x: 125, scaleX: 0.95, duration: 0.08, ease: "power1.out" }, 0.33)
    .to(b, { x: 85.8, duration: 0.08, ease: "power1.out" }, 0.33)
    .to([w, b], { x: 80, scaleX: 1, duration: 0.11, ease: "sine.inOut" }, 0.41);

  // H, B'yi W'ye kadar iter; sonra üçü tek kütle olarak sıkışır ve logodaki yerine gevşer
  tl.fromTo(h, { x: () => right() + 10 - 767.6 }, { x: 58.7, duration: 0.29, ease: "none" }, 0.31)
    .to(h, { x: 42.4, duration: 0.01, ease: "none" }, 0.6)
    .to(b, { x: 63.7, duration: 0.01, ease: "none" }, 0.6)
    .to(w, { x: 40, scaleX: 0.955, duration: 0.09, ease: "power1.out" }, 0.61)
    .to(b, { x: 3.1, scaleX: 0.955, duration: 0.09, ease: "power1.out" }, 0.61)
    .to(h, { x: -30.4, duration: 0.09, ease: "power1.out" }, 0.61)
    .to([w, b, h], { x: 0, scaleX: 1, duration: 0.12, ease: "sine.inOut" }, 0.7);

  // Slogan: kalem hızı sabit, her çizgi uzunluğu kadar sürer
  const lengths = pen.map((p) => p.getTotalLength());
  const total = lengths.reduce((a, l) => a + l, 0);
  let at = 0.75;
  pen.forEach((p, i) => {
    const duration = (0.2 * lengths[i]) / total;
    tl.fromTo(p, { drawSVG: "0%" }, { drawSVG: "100%", duration, ease: "none" }, at);
    at += duration;
  });

  return tl.set({}, {}, 1);
}
