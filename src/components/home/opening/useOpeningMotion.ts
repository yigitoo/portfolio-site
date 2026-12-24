import { useRef, type RefObject } from "react";
import { navPoints, setNavInk } from "@/components/core/navInk";
import { projects } from "@/data/projects";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { center, circlePath, DOT_R, HOME_WORD, homeDot, words } from "./glyphs";

/** Kaydırma planı, svh cinsinden. Toplam = bölüm yüksekliği - 1 ekran (hero 100 + track 340 - 100). */
const PLAN = { total: 340, wordsFrom: 72, wordsTo: 178, land: 190, growFrom: 236, growTo: 338 };

export function useOpeningMotion(scope: RefObject<HTMLElement | null>) {
  const intro = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const root = scope.current!;
        const $ = <T extends Element>(q: string) => root.querySelector<T>(q)!;
        const dot = createDot($);
        const marks = gsap.utils.toArray<SVGPathElement>("[data-mark]", root);
        gsap.set("[data-home], [data-period]", { autoAlpha: 0 });

        const scroll = scrollStory(root, dot);

        if ("intro" in document.documentElement.dataset) intro.current = window.scrollY < 10;
        let stopPointer = () => {};
        const rest = () => (stopPointer = followPointer(root, $("[data-dot-nudge]"), marks, () => scroll.progress() < 0.01));
        const stopIntro = intro.current ? playIntro($("[data-dot-nudge]"), marks, () => ((intro.current = false), rest())) : (rest(), () => {});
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
  const layer = mover.ownerSVGElement!;
  const route = document.createElementNS("http://www.w3.org/2000/svg", "path");
  const state = { travel: 0, shrink: 0, grow: 0 };
  let length = 0, from = 1, to = 1, cover = 1, width = 0;

  const draw = () => {
    const p = route.getPointAtLength(length * state.travel);
    const scale = from + (to - from) * state.shrink + (cover - to) * state.grow;
    mover.setAttribute("transform", `translate(${p.x} ${p.y + BLEED}) scale(${scale})`);
    // Nokta büyürken menü zeminini bırakır, yazısı altına giren renge göre değişir
    for (const [side, at] of navPoints(width)) {
      const covered = Math.hypot(at.x - p.x, at.y - p.y) < scale * DOT_R;
      setNavInk(state.grow === 0 ? null : covered ? projects[0].ink : "var(--ink)", side);
    }
  };

  const measure = () => {
    const section = layer.closest("section")!.getBoundingClientRect();
    const name = $(`[data-name="${HOME_WORD}"]`).getBoundingClientRect();
    const [bx, by, bx2] = words[HOME_WORD].box;
    from = name.width / (bx2 - bx);
    const c = center(homeDot.box);
    const start = { x: name.left + (c.x - bx) * from, y: name.top - section.top + (c.y - by) * from };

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
    .fromTo(
      "[data-word]",
      { opacity: 0.36 },
      { opacity: 1, duration: 16, stagger: { amount: PLAN.wordsTo - PLAN.wordsFrom - 16 } },
      PLAN.wordsFrom,
    )
    .to(state, { grow: 1, duration: PLAN.growTo - PLAN.growFrom, ease: "power1.in" }, PLAN.growFrom)
    .to("[data-dot-shape]", { fill: projects[0].color, duration: 20 }, PLAN.growFrom)
    .set({}, {}, PLAN.total);

  return story;
}

/** "yıgıt gumus" işaretlerine kavuşur; en son turuncu nokta iner. Herhangi bir girdi sonu çabuklaştırır. */
function playIntro(homeNudge: SVGGElement, marks: SVGPathElement[], done: () => void) {
  const hanging = marks.filter((m) => m.dataset.mark === "cedilla");
  const falling = marks.filter((m) => m.dataset.mark !== "cedilla");
  const drop = { duration: 0.62, ease: "land" };
  const fade = { opacity: 1, duration: 0.14, ease: "none" };

  const tl = gsap.timeline({ delay: 0.2, onComplete: finish });
  tl.fromTo(falling, { y: -64 }, { y: 0, ...drop, stagger: 0.07 }, 0)
    .fromTo(falling, { opacity: 0 }, { ...fade, stagger: 0.07 }, 0)
    .fromTo(hanging, { y: -46 }, { y: 0, ...drop }, 0.4)
    .fromTo(hanging, { opacity: 0 }, fade, 0.4)
    .fromTo(homeNudge, { y: -104 }, { y: 0, ...drop, duration: 0.7 }, 0.55)
    .fromTo(homeNudge, { opacity: 0 }, fade, 0.55)
    .fromTo("[data-rise]", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, 0.95);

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

const REACH = 150;
const PUSH = 9;

/** İşaretler yakından geçen imleçten hafifçe kaçar, imleç uzaklaşınca yaylanıp yerine oturur. Harfler kıpırdamaz. */
function followPointer(root: HTMLElement, homeNudge: SVGGElement, marks: SVGPathElement[], atRest: () => boolean) {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};

  const items = words.flatMap(({ box, letters }, w) => {
    const svg = root.querySelector(`[data-name="${w}"]`)!;
    return letters.flatMap((l) => l.marks.map((m) => ({ svg, box, c: center(m.box), home: m === homeDot })));
  });
  let next = 0;
  const targets = items.map((it) => ({ ...it, el: it.home ? homeNudge : marks[next++], awake: false }));

  const release = (t: (typeof targets)[number]) => {
    if (!t.awake) return;
    t.awake = false;
    gsap.to(t.el, { x: 0, y: 0, duration: 1, ease: "elastic.out(1,0.5)", overwrite: true });
  };
  const releaseAll = () => targets.forEach(release);

  const move = (e: PointerEvent) => {
    if (!atRest()) return releaseAll();
    for (const t of targets) {
      const r = t.svg.getBoundingClientRect();
      const k = r.width / (t.box[2] - t.box[0]);
      const dx = r.left + (t.c.x - t.box[0]) * k - e.clientX;
      const dy = r.top + (t.c.y - t.box[1]) * k - e.clientY;
      const d = Math.hypot(dx, dy) || 1;
      if (d > REACH) { release(t); continue; }
      t.awake = true;
      const push = PUSH * (1 - d / REACH);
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
