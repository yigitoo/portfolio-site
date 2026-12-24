import { animate } from "motion/react";

const REACH = 240;
const PUSH = 20;
const spring = { type: "spring", stiffness: 210, damping: 11, mass: 0.8 } as const;

/** Noktalar imleçten (ya da parmaktan) kaçar, serbest kalınca yaylanıp yerine döner. Yalnızca nokta evdeyken çalışır. */
export function nudgeMarks(panel: HTMLElement, isHome: () => boolean) {
  const marks = [...panel.querySelectorAll<SVGGraphicsElement>("[data-mark], [data-dot-nudge]")].map((el) => ({ el, x: 0, y: 0 }));

  const send = (m: (typeof marks)[number], x: number, y: number) => {
    if (m.x === x && m.y === y) return;
    m.x = x;
    m.y = y;
    animate(m.el, { x, y }, spring);
  };
  const release = () => marks.forEach((m) => send(m, 0, 0));

  const move = (e: PointerEvent) => {
    if (!isHome()) return release();
    for (const m of marks) {
      // Dinlenme konumu: üst grubun matrisi itmeden etkilenmez
      const frame = (m.el.parentNode as SVGGraphicsElement).getScreenCTM()!;
      const b = m.el.getBBox();
      const dx = frame.a * (b.x + b.width / 2) + frame.e - e.clientX;
      const dy = frame.d * (b.y + b.height / 2) + frame.f - e.clientY;
      const d = Math.hypot(dx, dy) || 1;
      const push = d < REACH ? (PUSH * (1 - d / REACH)) / frame.a : 0;
      send(m, (dx / d) * push, (dy / d) * push);
    }
  };
  const lift = (e: PointerEvent) => e.pointerType !== "mouse" && release();

  panel.addEventListener("pointermove", move);
  panel.addEventListener("pointerdown", move);
  panel.addEventListener("pointerup", lift);
  panel.addEventListener("pointercancel", release);
  panel.addEventListener("pointerleave", release);
  const stop = () => {
    panel.removeEventListener("pointermove", move);
    panel.removeEventListener("pointerdown", move);
    panel.removeEventListener("pointerup", lift);
    panel.removeEventListener("pointercancel", release);
    panel.removeEventListener("pointerleave", release);
  };
  return { release, stop };
}
