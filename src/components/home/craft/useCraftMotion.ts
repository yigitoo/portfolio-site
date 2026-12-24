import type { RefObject } from "react";
import { scrollToTarget } from "@/components/core/SmoothScroll";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { FIRST, HOLE, LENGTH, MOVE, REST } from "./schedule";

// craft.module.css içindeki koşullarla aynı kalmalı
const LIVE = `(scripting: enabled) and ${MOTION_OK}`;
const POINTER = "(min-width: 640px) and (orientation: landscape) and (hover: hover) and (pointer: fine)";
/** İmleç bu kadar piksel oynamadan satır değişmez */
const NUDGE = 10;
const CORNER = 72;
const SAMPLES = [0, 0.2, 0.4, 0.6, 0.8, 1];

const clamp01 = gsap.utils.clamp(0, 1);

type Weights = Record<number, number>;
type Point = { x: number; y: number };
type Spot = { xs: number[]; y: number };

export function useCraftMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ live: LIVE, pointer: POINTER }, (ctx) => {
        const { live, pointer } = ctx.conditions as Record<string, boolean>;
        if (live) return drive(scope.current!, pointer);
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
  const open: number[] = rows.map((_, i) => (i ? 0 : 1));
  const state = { leave: 0 };
  let way: Way | null = null;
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
      const o = open[i];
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
    const out = state.leave && way ? way(state.leave) : { x, y, scale: 1 };
    dot.style.transform = `translate(${out.x}px, ${out.y}px) scale(${out.scale})`;
    // Yerine vardığında iletişimin noktasının tam altındadır: görünmeden sözü ona bırakır
    dot.style.opacity = state.leave < 1 ? "1" : "0";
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
    const last = spots.at(-1)!;
    way = wayToContact(stack, { x: last.xs.at(-1)!, y: last.y }, size);
    draw();
  };

  measure();
  gsap.set(dot, { autoAlpha: 1 });
  return { rows, words, open, state, draw, measure };
}

type Way = (progress: number) => Point & { scale: number };

/**
 * Son satırdan iletişim cümlesinin noktasına giden yol, liste koordinatlarında. Yazıların üstünden geçmez:
 * boş şeritten sağa, satır sonlarının dışından aşağı. İletişimin kendi noktası üstte durduğundan onun altında kaybolur.
 */
function wayToContact(stack: HTMLElement, from: Point, size: number): Way | null {
  const contact = document.querySelector<HTMLElement>("#iletisim [data-panel]");
  const invite = contact?.querySelector("[data-invite]");
  const period = contact?.querySelector("[data-period]")?.getBoundingClientRect();
  if (!contact || !invite || !period) return null;

  // İki panel de yapışkan: arada kayan mesafe, birinin altı ötekinin üstüne değdiği andaki yerleşime göre hesaplanır
  const panel = stack.parentElement!;
  const box = stack.getBoundingClientRect();
  const shift = panel.getBoundingClientRect().bottom - contact.getBoundingClientRect().top - box.top;
  const r = size / 2;
  const a = { x: from.x + r, y: from.y + r };
  const b = { x: period.left + period.width / 2 - box.left, y: period.top + period.height / 2 + shift };

  const linesOf = (el: Element) => {
    const text = document.createRange();
    text.selectNodeContents(el);
    return [...text.getClientRects()];
  };
  const detail = stack.querySelector("[data-row]:last-of-type [data-detail]")!;
  const beside = detail.getBoundingClientRect().top - box.top < a.y;
  const above = linesOf(invite).filter((line) => line.bottom < period.bottom);
  // Ayrıntı kelimenin altındaysa şerit onun da dışından geçer
  if (!beside) above.push(...linesOf(detail.querySelector("p")!));
  const edge = Math.min(Math.max(period.right, ...above.map((line) => line.right)) - box.left + size * 1.5, panel.offsetWidth - box.left - r - 4);
  const lane = (box.height + invite.getBoundingClientRect().top + shift) / 2;

  const route = document.createElementNS("http://www.w3.org/2000/svg", "path");
  route.setAttribute("d", rounded([a, ...(beside ? [{ x: a.x, y: lane }, { x: edge, y: lane }] : [{ x: edge, y: a.y }]), { x: edge, y: b.y }, b]));
  const length = route.getTotalLength();
  return (t) => {
    const p = route.getPointAtLength(length * t);
    return { x: p.x - r, y: p.y - r, scale: 1 + (period.width / size - 1) * t };
  };
}

/** Köşeleri yumuşatılmış kırık çizgi */
function rounded(points: Point[]) {
  const toward = (p: Point, q: Point) => {
    const gap = Math.hypot(q.x - p.x, q.y - p.y) || 1;
    const t = Math.min(CORNER, gap / 2) / gap;
    return `${p.x + (q.x - p.x) * t} ${p.y + (q.y - p.y) * t}`;
  };
  const corners = points.slice(1, -1).map((p, i) => `L${toward(p, points[i])}Q${p.x} ${p.y} ${toward(p, points[i + 2])}`);
  const end = points.at(-1)!;
  return `M${points[0].x} ${points[0].y}${corners.join("")}L${end.x} ${end.y}`;
}

type Board = ReturnType<typeof createBoard>;
const only = (i: number, count: number): Weights => Object.fromEntries(Array.from({ length: count }, (_, j) => [j, j === i ? 1 : 0]));

/** Satırı kaydırma seçer. Fare gerçekten oynarsa sözü geçici olarak alır, kaydırma başlayınca ya da listeden çıkınca geri verir. */
function drive(root: HTMLElement, pointer: boolean) {
  const { rows, words, open, state, draw, measure } = createBoard(root);
  // Dizi değil nesne: gsap sayı dizisini hedef olarak tanıyıp üstüne yazamıyor
  const scrolled: Weights = { ...open };
  const hovered: Weights = { ...scrolled };
  const hold = { by: 0 };
  let held = -1;
  let anchor: { x: number; y: number } | null = null;

  const render = () => {
    open.forEach((_, i) => (open[i] = gsap.utils.interpolate(scrolled[i], hovered[i], hold.by)));
    draw();
  };
  const ease = { duration: 0.75, ease: "power2.inOut", overwrite: true, onUpdate: render };
  const take = (i: number) => {
    if (held === i) return;
    if (!hold.by) Object.assign(hovered, scrolled);
    held = i;
    gsap.to(hovered, { ...only(i, rows.length), ...ease });
    gsap.to(hold, { by: 1, ...ease });
  };
  const release = () => {
    anchor = null;
    if (held < 0) return;
    held = -1;
    gsap.to(hold, { by: 0, ...ease });
  };

  const story = gsap.timeline({
    defaults: { ease: "sine.inOut", duration: MOVE },
    onUpdate: () => {
      release();
      render();
    },
    scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.3, onRefresh: measure },
  });
  story.addLabel("row0", HOLE + FIRST / 2);
  rows.forEach((_, i) => {
    if (!i) return;
    const at = HOLE + FIRST + (i - 1) * (MOVE + REST);
    story.to(scrolled, only(i, rows.length), at).addLabel(`row${i}`, at + MOVE + REST / 2);
  });
  story.set({}, {}, LENGTH);

  // Panel yukarı çıkarken nokta kelimeden ayrılır, iletişim cümlesinin sonuna konar
  gsap.to(state, { leave: 1, ease: "sine.inOut", onUpdate: draw, scrollTrigger: { trigger: root, start: "bottom bottom", end: "bottom top", scrub: true } });

  const goTo = (i: number) => scrollToTarget(story.scrollTrigger!.labelToScroll(`row${i}`));
  const stops = [makeButtons(words, goTo, pointer ? take : goTo)];
  if (pointer) {
    // Satırlar duran imlecin altından kayınca da olay gelir: yer değiştirdiği görülmeden fareye söz verilmez
    const move = (i: number, e: Event) => {
      const { clientX: x, clientY: y } = e as PointerEvent;
      anchor ??= { x, y };
      if (Math.hypot(x - anchor.x, y - anchor.y) > NUDGE) take(i);
    };
    stops.push(listen(rows, "pointermove", move), listen([rows[0].parentElement!], "pointerleave", release));
  }
  return () => {
    stops.forEach((stop) => stop());
    gsap.killTweensOf([hovered, hold]);
  };
}

/** Kelimeler klavyeyle de seçilir; klavye her zaman sayfayı kaydırır. Rol yalnızca etkileşim varken eklenir. */
function makeButtons(words: HTMLElement[], focus: (i: number) => void, click: (i: number) => void) {
  gsap.utils.toArray<HTMLElement>(words).forEach((w) => {
    w.tabIndex = 0;
    w.setAttribute("role", "button");
  });
  const stops = [
    listen(words, "click", click),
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
