import type { RefObject } from "react";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { circlePath, DOT_R, homeDot, homeOnScreen } from "../opening/glyphs";
import { nudgeMarks } from "./nudgeMarks";

gsap.registerPlugin(MorphSVGPlugin);

/** Sabit panelin zaman planı (yüzde). LAND sonrası küçük bir yankı, ardından tamamen durağan bir pay var. */
const PLAN = { leave: 9, land: 77, total: 100 };

export function useHomecoming(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const root = scope.current!;
        const panel = root.querySelector<HTMLElement>("[data-panel]")!;
        // Tek nokta var: hem cümlenin noktasının hem i'nin noktasının yerini katmandaki tutar
        gsap.set("[data-period], [data-home]", { autoAlpha: 0 });

        const { leave, land, total } = PLAN;
        const dot = createDot(panel);
        const isHome = () => story.progress() * total >= land;
        const nudge = nudgeMarks(panel, isHome);

        // Açılışta dağılan harfler bölüm girerken yerine oturur
        gsap.fromTo(
          "[data-letter]",
          { y: (i) => 6 + (i % 5) * 7 },
          { y: 0, ease: "sine.out", scrollTrigger: { trigger: root, start: "top bottom", end: "top top", scrub: true } },
        );

        // Isı alanı bölümle birlikte yükselir
        gsap.from("[data-glow]", { autoAlpha: 0, ease: "none", scrollTrigger: { trigger: root, start: "top 60%", end: "top -40%", scrub: true } });

        const story = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate: () => {
            dot.draw();
            if (!isHome()) nudge.release();
          },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onRefresh: dot.measure,
          },
        });
        const travel = land - leave;
        story
          // Bölüm girerken sıradan bir nokta: ısı renginde olan hâlâ önceki bölümde. Sabitlenince renk ona geçer.
          .to("[data-dot-ink]", { opacity: 0, duration: leave }, 0)
          .to(dot.state, { travel: 1, duration: travel, ease: "sine.inOut" }, leave)
          .to(dot.state, { size: 1, duration: travel * 0.7, ease: "sine.inOut" }, leave + travel * 0.3)
          .fromTo("[data-dot-shape]", { morphSVG: circlePath }, { morphSVG: homeDot.d, duration: travel * 0.35 }, leave + travel * 0.65)
          // Harf noktayı karşılar: gövde hafifçe esner, ısı i'ye yayılır, öteki nokta kıpırdar
          .to(dot.state, { sink: 5, duration: 4, ease: "sine.out" }, land)
          .to(dot.state, { sink: 0, duration: 9, ease: "sine.inOut" }, land + 4)
          .to("[data-warm]", { opacity: 1, duration: 13, ease: "sine.out" }, land)
          .to("[data-hop]", { keyframes: { y: [0, -7, 0], ease: "sine.inOut" }, duration: 9 }, land + 2)
          .set({}, {}, total);

        return nudge.stop;
      });
    },
    { scope },
  );
}

/** Panel koordinatlarında gezen nokta. Yol, ölçülen düzenden çizilir: cümlenin sonundan i'nin üstüne. */
function createDot(panel: HTMLElement) {
  const $ = <T extends Element>(q: string) => panel.querySelector<T>(q)!;
  const mover = $<SVGGElement>("[data-dot]");
  const stem = $<SVGGElement>("[data-stem=home]");
  const route = document.createElementNS("http://www.w3.org/2000/svg", "path");
  const state = { travel: 0, size: 0, sink: 0 };
  let length = 0, from = 1, to = 1;

  const draw = () => {
    const p = route.getPointAtLength(length * state.travel);
    const scale = from + (to - from) * state.size;
    mover.setAttribute("transform", `translate(${p.x} ${p.y + state.sink * to}) scale(${scale})`);
    stem.setAttribute("transform", `translate(0 ${state.sink})`);
  };

  const measure = () => {
    const origin = panel.getBoundingClientRect();
    const rect = (q: string) => {
      const r = $(q).getBoundingClientRect();
      return { left: r.left - origin.left, top: r.top - origin.top, bottom: r.bottom - origin.top, width: r.width, height: r.height };
    };
    const period = rect("[data-period]");
    const invite = rect("[data-invite]");
    const actions = rect("[data-actions]");

    from = period.width / 2 / DOT_R;
    const home = homeOnScreen($("[data-name]"));
    to = home.scale;
    const a = { x: period.left + period.width / 2, y: period.top + period.height / 2 };
    const b = { x: home.x - origin.left, y: home.y - origin.top };

    // Yatay geçiş, yazılar ile isim arasındaki boş şeritten yapılır
    const lane = (Math.max(invite.bottom, actions.bottom) + b.y - DOT_R * to) / 2;
    const mid = (a.x + b.x) / 2;
    route.setAttribute("d", `M${a.x} ${a.y}C${a.x} ${lane} ${(a.x + mid) / 2} ${lane} ${mid} ${lane}C${(b.x + mid) / 2} ${lane} ${b.x} ${lane} ${b.x} ${b.y}`);
    length = route.getTotalLength();
    draw();
  };

  measure();
  gsap.set(mover, { autoAlpha: 1 });
  return { state, draw, measure };
}
