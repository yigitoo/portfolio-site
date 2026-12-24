import { useRef, type RefObject } from "react";
import { navPoints, setNavInk } from "@/components/core/navInk";
import { projects } from "@/data/projects";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { circlePath, DOT_R, homeOnScreen } from "./glyphs";

/** Kaydırma planı, svh cinsinden. Toplam = bölüm yüksekliği - 1 ekran (hero 100 + track 340 - 100). */
const PLAN = { total: 340, wordsFrom: 72, wordsTo: 178, land: 190, tintFrom: 80, growFrom: 236, growTo: 338 };

export function useOpeningMotion(scope: RefObject<HTMLElement | null>) {
  const intro = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const root = scope.current!;
        const $ = <T extends Element>(q: string) => root.querySelector<T>(q)!;
        const dot = createDot($);
        gsap.set("[data-home], [data-period]", { autoAlpha: 0 });

        const scroll = scrollStory(root, dot);

        if ("intro" in document.documentElement.dataset) intro.current = window.scrollY < 10;
        let stopPointer = () => {};
        const nudge = $<SVGGElement>("[data-dot-nudge]");
        const rest = () => (stopPointer = followPointer(root, [nudge, $("[data-mark]")], () => scroll.progress() < 0.01));
        const stopIntro = intro.current ? playIntro(nudge, () => ((intro.current = false), rest())) : (rest(), () => {});
        // Başlangıç değerleri artık satır içi stilde, CSS gizlemesine gerek kalmadı
        delete document.documentElement.dataset.intro;

        return () => {
          stopIntro();
          stopPointer();
          setNavInk(null);
        };
      });
    },
    { scope },
  );
}

/** Katman ekrandan 4px yukarıda başlar (opening.module.css .layer) */
const BLEED = 4;

/** Ekrana sabit katmandaki tek nokta. Konumu ve boyu her karede ölçülen geometri ile ilerlemeden hesaplanır. */
function createDot($: <T extends Element>(q: string) => T) {
  const mover = $<SVGGElement>("[data-dot]");
  const shape = $<SVGPathElement>("[data-dot-shape]");
  const layer = mover.ownerSVGElement!;
  const route = document.createElementNS("http://www.w3.org/2000/svg", "path");
  const state = { travel: 0, shrink: 0, tint: 0, grow: 0 };
  let length = 0, from = 1, to = 1, cover = 1, width = 0;

  const draw = () => {
    const p = route.getPointAtLength(length * state.travel);
    const scale = from + (to - from) * state.shrink + (cover - to) * state.grow;
    mover.setAttribute("transform", `translate(${p.x} ${p.y + BLEED}) scale(${scale})`);
    // Isı rengi ilk projenin rengine karışarak varır: taşma başladığında ikisi zaten aynı renktir
    shape.style.fill = state.tint < 1 ? `color-mix(in oklab, ${projects[0].color} ${(state.tint * 100).toFixed(1)}%, var(--dot))` : projects[0].color;
    // Nokta büyürken menü zeminini bırakır, yazısı altına giren renge göre değişir
    for (const [side, at] of navPoints(width)) {
      const covered = Math.hypot(at.x - p.x, at.y - p.y) < scale * DOT_R;
      setNavInk(state.grow === 0 ? null : covered ? projects[0].ink : "var(--ink)", side);
    }
  };

  const measure = () => {
    const section = layer.closest("section")!.getBoundingClientRect();
    const home = homeOnScreen($("[data-name]"));
    from = home.scale;
    const start = { x: home.x, y: home.y - section.top };

    const panel = $("[data-panel]").getBoundingClientRect();
    const period = $("[data-period]").getBoundingClientRect();
    const text = $("[data-panel] p");
    const left = text.getBoundingClientRect().left;
    const font = parseFloat(getComputedStyle(text).fontSize);
    const end = { x: period.left + period.width / 2, y: period.top - panel.top + period.height / 2 };
    to = period.width / 2 / DOT_R;

    // Yol yazının solundaki boşluktan iner, son satırın altından ˘ gibi dönüp cümlenin sonuna çıkar
    const lane = Math.min(start.x, left - font * 1.1);
    const drop = end.y - start.y;
    const dip = end.y + font * 2.2;
    route.setAttribute(
      "d",
      `M${start.x} ${start.y}C${start.x} ${start.y + drop * 0.35} ${lane} ${start.y + drop * 0.4} ${lane} ${end.y - font * 0.6}` +
        `C${lane} ${dip} ${end.x} ${dip} ${end.x} ${end.y}`,
    );
    length = route.getTotalLength();

    const { width: w, height } = layer.getBoundingClientRect();
    width = w;
    cover = (Math.hypot(Math.max(end.x, width - end.x), Math.max(end.y, height - end.y)) * 1.02) / DOT_R;
    draw();
  };

  measure();
  gsap.set(mover, { autoAlpha: 1 });
  return { state, draw, measure };
}

function scrollStory(root: HTMLElement, { state, draw, measure }: ReturnType<typeof createDot>) {
  // Ekran tam boyandığında altında bekleyen proje sahnesi öne geçer; iki taraf da aynı düz renktir
  const handOver = ({ progress }: ScrollTrigger) => (root.style.zIndex = progress < 1 ? "" : "0");
  const story = gsap.timeline({
    defaults: { ease: "none" },
    onUpdate: draw,
    // Lenis kaydırmayı zaten yumuşatıyor: scrub gecikmesiz, harfler ve nokta aynı karede kalır
    scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true, onRefresh: (self) => (measure(), handOver(self)), onUpdate: handOver },
  });

  story
    .to("[data-letter]", { y: (i) => -(8 + (i % 5) * 9), duration: 90, ease: "sine.in" }, 0)
    .to("[data-leave]", { autoAlpha: 0, duration: 32 }, 24)
    .to(state, { travel: 1, duration: PLAN.land, ease: "sine.inOut" }, 0)
    .to(state, { shrink: 1, duration: 100, ease: "sine.inOut" }, 4)
    .to("[data-dot-shape]", { morphSVG: circlePath, duration: 70 }, 4)
    .to(state, { tint: 1, duration: PLAN.growFrom - PLAN.tintFrom - 6, ease: "sine.inOut" }, PLAN.tintFrom)
    .fromTo(
      "[data-word]",
      { opacity: 0.36 },
      { opacity: 1, duration: 16, stagger: { amount: PLAN.wordsTo - PLAN.wordsFrom - 16 } },
      PLAN.wordsFrom,
    )
    .to(state, { grow: 1, duration: PLAN.growTo - PLAN.growFrom, ease: "power1.in" }, PLAN.growFrom)
    .set({}, {}, PLAN.total);

  return story;
}

/**
 * İsim önce "yıgıto" durur. İkinci i'nin noktası iner, ardından kızgın olan ekranın üstünden düşer:
 * gövde ağırlığıyla esner, ısı i'ye yayılıp söner. Herhangi bir girdi sonu çabuklaştırır.
 */
function playIntro(homeNudge: SVGGElement, done: () => void) {
  // Harf biriminde, noktayı ekranın hemen dışına taşıyan yükseklik
  const { bottom, height } = homeNudge.getBoundingClientRect();
  const above = (-bottom / height) * homeNudge.getBBox().height;

  const tl = gsap.timeline({ delay: 0.25, onComplete: finish });
  const fall = (dot: Element | string, stem: string, from: number, duration: number, sink: number, at: number) => {
    const hit = at + duration;
    tl.fromTo(dot, { y: from }, { y: 0, duration, ease: "power2.in" }, at)
      .to([dot, stem], { y: sink, duration: 0.09, ease: "sine.out" }, hit)
      .to([dot, stem], { y: 0, duration: 0.5, ease: "sine.inOut" }, hit + 0.09);
    return hit;
  };
  fall("[data-mark]", "[data-stem=other]", -34, 0.34, 3, 0);
  tl.fromTo("[data-mark]", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, 0);
  const hit = fall(homeNudge, "[data-stem=home]", above, 0.6, 6, 0.3);
  tl.to("[data-warm]", { opacity: 1, duration: 0.3, ease: "sine.out" }, hit)
    .to("[data-warm]", { opacity: 0, duration: 1.5, ease: "sine.inOut" }, hit + 0.3)
    .fromTo("[data-rise]", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, hit - 0.15);

  const inputs = ["pointerdown", "wheel", "touchstart", "keydown"] as const;
  const hurry = () => tl.timeScale(5);
  const stop = () => inputs.forEach((type) => window.removeEventListener(type, hurry));
  inputs.forEach((type) => window.addEventListener(type, hurry, { passive: true }));

  function finish() {
    stop();
    done();
  }
  return stop;
}

const REACH = 240;
const PUSH = 20;

/** Noktalar yakından geçen imleçten hafifçe kaçar, imleç uzaklaşınca yaylanıp yerine oturur. Harfler kıpırdamaz. */
function followPointer(root: HTMLElement, dots: SVGGraphicsElement[], atRest: () => boolean) {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const targets = dots.map((el) => ({ el, awake: false }));

  const release = (t: (typeof targets)[number]) => {
    if (!t.awake) return;
    t.awake = false;
    gsap.to(t.el, { x: 0, y: 0, duration: 1, ease: "elastic.out(1,0.5)", overwrite: true });
  };
  const releaseAll = () => targets.forEach(release);

  const move = (e: PointerEvent) => {
    if (!atRest()) return releaseAll();
    for (const t of targets) {
      // Dinlenme konumu: üst grubun matrisi itmeden etkilenmez
      const frame = (t.el.parentNode as SVGGraphicsElement).getScreenCTM()!;
      const b = t.el.getBBox();
      const dx = frame.a * (b.x + b.width / 2) + frame.e - e.clientX;
      const dy = frame.d * (b.y + b.height / 2) + frame.f - e.clientY;
      const d = Math.hypot(dx, dy) || 1;
      if (d > REACH) { release(t); continue; }
      t.awake = true;
      const push = (PUSH * (1 - d / REACH)) / frame.a;
      gsap.to(t.el, { x: (dx / d) * push, y: (dy / d) * push, duration: 0.4, ease: "out", overwrite: true });
    }
  };

  root.addEventListener("pointermove", move);
  root.addEventListener("pointerleave", releaseAll);
  const watcher = ScrollTrigger.create({ trigger: root, start: "top top-=1", onEnter: releaseAll });
  return () => {
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerleave", releaseAll);
    watcher.kill();
  };
}
