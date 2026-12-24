import type { RefObject } from "react";
import { scrollToTarget } from "@/components/core/SmoothScroll";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

// craft.module.css içindeki koşullarla aynı kalmalı
const LIVE = `(scripting: enabled) and ${MOTION_OK}`;
const POINTER = "(min-width: 640px) and (orientation: landscape) and (hover: hover) and (pointer: fine)";
const SAMPLES = [0, 0.2, 0.4, 0.6, 0.8, 1];

const clamp01 = gsap.utils.clamp(0, 1);

type Spot = { xs: number[]; y: number };

export function useCraftMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ live: LIVE, pointer: POINTER }, (ctx) => {
        const { live, pointer } = ctx.conditions as Record<string, boolean>;
        if (!live) return;
        const root = scope.current!;
        const board = createBoard(root);
        const enter = { trigger: root, start: "top 75%", end: "top 25%", scrub: true, onRefresh: board.measure };
        gsap.fromTo(board.state, { enter: 0 }, { enter: 1, ease: "none", onUpdate: board.draw, scrollTrigger: enter });
        return pointer ? followPointer(board) : followScroll(root, board);
      });
    },
    { scope },
  );
}

/**
 * Tek durum: satır açıklıkları. Toplamları hep 1 kaldığı için yükseklik değişmez ve
 * nokta, kelime sonlarının ağırlıklı ortasında kesintisiz yol alır.
 */
function createBoard(root: HTMLElement) {
  const rows = gsap.utils.toArray<HTMLElement>("[data-row]", root);
  const words = gsap.utils.toArray<HTMLElement>("[data-word]", root);
  const dot = root.querySelector<HTMLElement>("[data-craft-dot]")!;
  const stack = dot.parentElement!;
  const open = rows.map((_, i) => (i ? 0 : 1));
  const state = { enter: 0 };
  let spots: Spot[] = [];
  let room = 0;
  let size = 0;

  const draw = () => {
    if (!spots.length) return;
    let above = 0;
    let x = 0;
    let y = 0;
    const ends: { x: number; y: number }[] = [];
    rows.forEach((row, i) => {
      const o = open[i] * state.enter;
      row.style.setProperty("--open", o.toFixed(4));
      row.style.setProperty("--above", above.toFixed(4));
      const end = { x: gsap.utils.interpolate(spots[i].xs, o), y: spots[i].y + above * room };
      ends.push(end);
      x += open[i] * end.x;
      y += open[i] * end.y;
      above += o;
    });
    // Nokta bir kelimenin hizasından geçerken harflerin üstüne binmez, ucundan dolaşır
    const straight = x;
    for (const end of ends) {
      const dy = (y - end.y) / (size * 5.9);
      const near = clamp01(dy < 0 ? (1 + dy) / 0.25 : (0.45 - dy) / 0.25);
      x = Math.max(x, straight + (end.x - straight) * near);
    }
    dot.style.transform = `translate(${x}px, ${y}px) scale(${state.enter})`;
  };

  /** Kelime sonlarını birkaç genişlikte ölçer; kaydırırken bir daha düzen okunmaz. */
  const measure = () => {
    const box = stack.getBoundingClientRect();
    size = dot.offsetWidth;
    room = parseFloat(getComputedStyle(stack).height) - rows.length * rows[0].offsetHeight;
    rows.forEach((row) => row.style.setProperty("--above", "0"));
    const ends = rows.map((row) => row.querySelector("[data-end]")!);
    const xs = SAMPLES.map((o) => {
      rows.forEach((row) => row.style.setProperty("--open", String(o)));
      return ends.map((end) => end.getBoundingClientRect().left - box.left + size * 0.5);
    });
    spots = ends.map((end, i) => ({ xs: xs.map((s) => s[i]), y: end.getBoundingClientRect().bottom - box.top - size }));
    draw();
  };

  measure();
  gsap.set(dot, { autoAlpha: 1 });
  return { rows, words, open, state, draw, measure };
}

type Board = ReturnType<typeof createBoard>;
const only = (i: number, count: number) => Object.fromEntries(Array.from({ length: count }, (_, j) => [j, j === i ? 1 : 0]));

function followPointer({ rows, words, open, draw }: Board) {
  // "out" burada fazla ani başlar: nokta göz takip edebilsin diye daha yumuşak bir yavaşlama
  const focus = (i: number) => gsap.to(open, { ...only(i, rows.length), duration: 0.75, ease: "power3.out", overwrite: true, onUpdate: draw });
  const stopRows = listen(rows, "pointerenter", focus);
  const stopKeys = makeButtons(words, focus);
  return () => {
    stopRows();
    stopKeys();
  };
}

function followScroll(root: HTMLElement, { rows, words, open, draw }: Board) {
  const story = gsap.timeline({
    defaults: { ease: "sine.inOut", duration: 1 },
    onUpdate: draw,
    scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.3 },
  });
  // Her satırın bekleme payı geçişinden uzun: okurken hiçbir şey kıpırdamaz
  rows.forEach((_, i) => {
    if (i) story.to(open, only(i, rows.length));
    story.addLabel(`row${i}`, "+=0.6").set({}, {}, "+=1.2");
  });
  return makeButtons(words, (i) => scrollToTarget(story.scrollTrigger!.labelToScroll(`row${i}`)));
}

/** Kelimeler klavyeyle de seçilir. Rol yalnızca etkileşim varken eklenir. */
function makeButtons(words: HTMLElement[], focus: (i: number) => void) {
  gsap.utils.toArray<HTMLElement>(words).forEach((w) => {
    w.tabIndex = 0;
    w.setAttribute("role", "button");
  });
  const stops = [
    listen(words, "click", focus),
    listen(words, "focus", (i) => words[i].matches(":focus-visible") && focus(i)),
    listen(words, "keydown", (i, e) => {
      const { key } = e as KeyboardEvent;
      if (key !== "Enter" && key !== " ") return;
      e.preventDefault();
      focus(i);
    }),
  ];
  return () => {
    stops.forEach((stop) => stop());
    words.forEach((w) => {
      w.removeAttribute("tabindex");
      w.removeAttribute("role");
    });
  };
}

function listen(els: HTMLElement[], type: string, run: (i: number, e: Event) => void) {
  const offs = els.map((el, i) => {
    const handler = (e: Event) => run(i, e);
    el.addEventListener(type, handler);
    return () => el.removeEventListener(type, handler);
  });
  return () => offs.forEach((off) => off());
}
