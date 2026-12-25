import { animate, motionValue } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type MouseEvent, type RefObject } from "react";
import { useFlood, useHandOver } from "@/components/core/Flood";
import { getLenis } from "@/components/core/SmoothScroll";
import { projects } from "@/data/projects";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/gsap";

/** Yönün belli olması için gereken yol */
const SLOP = 8;
/** Düğmenin en fazla uzaması; stage.module.css .pill ile aynı */
const STRETCH = 28;
/** Bu süre tekerlek olayı gelmezse el çekilmiş sayılır */
const QUIET = 0.18;
/** Ziyaret boyunca bir kez: proje sayfasından dönünce yinelenmez */
let taught = false;
const SOFT = { type: "spring", bounce: 0 } as const;

const clamp01 = gsap.utils.clamp(0, 1);
/** Açılmayan yöne çekildikçe artan direnç */
const rubber = (d: number) => (d * 60) / (d + 180);

/**
 * Dinlenen panoyu yana çekerek proje sayfasını açar. Dokunma, fare ve yatay izleme dörtgeni aynı değeri (pulled)
 * sürer; tıklama ve klavye aynı yolu kendi kendine yürür. Dikey kaydırmaya karışmaz.
 */
export function useSwipe(section: RefObject<HTMLElement | null>, resting: RefObject<() => number>) {
  const flood = useFlood();
  const handOver = useHandOver();
  const router = useRouter();
  const travel = useRef<(i: number) => boolean>(() => false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const root = section.current!;
      const frame = root.querySelector<HTMLElement>("[data-frame]")!;
      const index = root.querySelector<HTMLElement>("[data-index]")!;
      const panels = [...root.querySelectorAll<HTMLElement>("[data-panel]")];
      const pills = panels.map((p) => p.querySelector<HTMLElement>("[data-cta] a")!);

      /** Panonun sola çekildiği yol ve düğmenin bundan bağımsız uzaması, piksel */
      const pulled = motionValue(0);
      const reach = motionValue(0);
      let active = 0;
      let parts: HTMLElement[] = [];
      let leaving = false;

      const threshold = () => Math.min(frame.offsetWidth * 0.24, 260);
      const place = () => {
        const d = pulled.get();
        const p = clamp01(d / threshold());
        parts.forEach((el) => (el.style.translate = d ? `${(-d).toFixed(2)}px` : ""));
        index.style.opacity = p ? (1 - p).toFixed(3) : "";
        pills[active].style.setProperty("--stretch", `${Math.min(STRETCH, Math.max(reach.get(), p * STRETCH)).toFixed(2)}px`);
      };
      const unsubscribe = [pulled.on("change", place), reach.on("change", place)];

      const grab = (i: number) => {
        pulled.stop();
        if (i !== active) {
          pulled.jump(0);
          reach.jump(0);
        }
        active = i;
        parts = [...panels[i].querySelectorAll<HTMLElement>("[data-scene] > svg, [data-pull]")];
        router.prefetch(`/projeler/${projects[i].slug}`);
        getLenis()?.stop();
      };
      const back = () => {
        getLenis()?.start();
        animate(pulled, 0, { ...SOFT, visualDuration: 0.4 });
        animate(reach, 0, { ...SOFT, visualDuration: 0.35 });
      };
      const finish = () => {
        leaving = true;
        const end = panels[active].querySelector<HTMLElement>("[data-sheet]")!.getBoundingClientRect().width;
        const done = () => {
          pulled.jump(end);
          place();
          handOver(`/projeler/${projects[active].slug}`, panels[active]);
          // Kopya ekranı tuttuğu için altındaki pano sessizce yerine döner
          pulled.jump(0);
          reach.jump(0);
          leaving = false;
        };
        // Tek eğri: elin bıraktığı hızla başlar, tıklamada durgundan kalkar; yol uzadıkça süre de uzar
        const left = end - pulled.get();
        const duration = 0.75 + (0.3 * left) / frame.offsetWidth;
        const slope = gsap.utils.clamp(0, 2.4, (pulled.getVelocity() * duration) / left);
        animate(pulled, end, {
          duration,
          ease: [0.4, 0.4 * slope, 0.3, 1],
          onComplete: done,
        });
      };
      const release = () => {
        const d = pulled.get();
        if (d > threshold() || (d > 24 && pulled.getVelocity() > 500)) finish();
        else if (reach.get() > STRETCH * 0.6) finish();
        else back();
      };

      travel.current = (i) => {
        if (leaving) return true;
        if (resting.current() !== i) return false;
        grab(i);
        finish();
        return true;
      };

      // Dokunma ve fare
      let start: { id: number; x: number; y: number; from: number; panel: number; pill: boolean } | null = null;
      let dragging = false;
      let swallowClick = false;

      const down = (e: PointerEvent) => {
        const panel = resting.current();
        if (leaving || start || !e.isPrimary || e.button !== 0 || panel < 0) return;
        start = { id: e.pointerId, x: e.clientX, y: e.clientY, from: 0, panel, pill: !!(e.target as Element).closest("[data-cta]") };
      };
      const move = (e: PointerEvent) => {
        if (!start || e.pointerId !== start.id) return;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        if (!dragging) {
          if (Math.hypot(dx, dy) < SLOP) return;
          if (Math.abs(dx) <= Math.abs(dy) || leaving) {
            start = null;
            return;
          }
          dragging = swallowClick = true;
          grab(start.panel);
          // Yön anlaşılana kadar gidilen yol sayılmaz, pano yerinden sıçramaz
          Object.assign(start, { x: e.clientX, from: pulled.get() });
          frame.setPointerCapture(e.pointerId);
          return;
        }
        const d = start.from - dx;
        if (d >= 0) {
          reach.set(0);
          pulled.set(d);
        } else if (start.pill) {
          // Düğme okun yönünde de çekilebilir: pano bekler, ok parmakla gider
          pulled.set(0);
          reach.set(Math.min(STRETCH, -d));
        } else pulled.set(-rubber(-d));
      };
      const up = (e: PointerEvent) => {
        if (!start || e.pointerId !== start.id) return;
        start = null;
        if (!dragging) return;
        dragging = false;
        setTimeout(() => (swallowClick = false));
        if (e.type === "pointerup") release();
        else back();
      };
      const click = (e: globalThis.MouseEvent) => {
        if (!swallowClick) return;
        e.preventDefault();
        e.stopPropagation();
      };

      // İzleme dörtgeni: bitiş olayı olmadığı için sessizlik beklenir
      let wheeling = false;
      let spent = false; // hareket sonuçlandı, geriye kalan savrulma sayılmaz
      let along = 0;
      const quiet = gsap
        .delayedCall(QUIET, () => {
          if (wheeling && !leaving) release();
          wheeling = spent = false;
          along = 0;
        })
        .pause();
      const wheel = (e: WheelEvent) => {
        if (e.ctrlKey) return;
        if (leaving) return e.preventDefault(), e.stopPropagation();
        const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.3;
        if (!sideways) {
          if (!wheeling || Math.abs(e.deltaY) < 4) return;
          // El dikeye döndü: pano yerine bırakılır, kaydırma ziyaretçinindir
          wheeling = false;
          along = 0;
          return back();
        }
        const panel = wheeling ? active : resting.current();
        if (panel < 0 || dragging) return;
        // Tarayıcının geri ve ileri hareketi de araya girmesin
        e.preventDefault();
        e.stopPropagation();
        quiet.restart(true);
        if (spent) return;
        along += e.deltaX;
        if (!wheeling) {
          if (Math.abs(along) < SLOP) return;
          wheeling = true;
          grab(panel);
          along = 0;
        }
        const to = along >= 0 ? along : -rubber(-along);
        animate(pulled, to, { ...SOFT, visualDuration: 0.12 });
        if (to > threshold()) {
          wheeling = false;
          spent = true;
          finish();
        }
      };

      // Çekilebildiğini bir kez, okun küçük bir hamlesiyle anlatır
      const teach = gsap
        .delayedCall(0.7, () => {
          const i = resting.current();
          if (taught || i < 0 || dragging || wheeling || leaving) return;
          taught = true;
          active = i;
          animate(reach, [0, 12, 0], { duration: 1.1, times: [0, 0.4, 1], ease: "easeInOut" });
        })
        .pause();
      const onRest = () => !taught && teach.restart(true);
      ScrollTrigger.addEventListener("scrollEnd", onRest);

      const page = document.documentElement;
      page.style.overscrollBehaviorX = "none";
      const noDrag = (e: DragEvent) => e.preventDefault();
      frame.addEventListener("pointerdown", down);
      frame.addEventListener("pointermove", move);
      frame.addEventListener("pointerup", up);
      frame.addEventListener("pointercancel", up);
      frame.addEventListener("click", click, true);
      frame.addEventListener("dragstart", noDrag);
      frame.addEventListener("wheel", wheel, { passive: false });

      return () => {
        travel.current = () => false;
        ScrollTrigger.removeEventListener("scrollEnd", onRest);
        [quiet, teach].forEach((call) => call.kill());
        page.style.overscrollBehaviorX = "";
        frame.removeEventListener("pointerdown", down);
        frame.removeEventListener("pointermove", move);
        frame.removeEventListener("pointerup", up);
        frame.removeEventListener("pointercancel", up);
        frame.removeEventListener("click", click, true);
        frame.removeEventListener("dragstart", noDrag);
        frame.removeEventListener("wheel", wheel);
        pulled.jump(0);
        reach.jump(0);
        unsubscribe.forEach((off) => off());
      };
    });
    return () => mm.revert();
  }, [section, resting, router, handOver]);

  /** "Projeyi incele": yeni sekme ve orta tık tarayıcının; pano dinlenmiyorsa renk geçişi devralır */
  const open = (e: MouseEvent<HTMLAnchorElement>, i: number) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (travel.current(i)) return;
    const b = e.currentTarget.getBoundingClientRect();
    const { slug, color, ink } = projects[i];
    flood(`/projeler/${slug}`, { color, ink, at: { x: b.x + b.width / 2, y: b.y + b.height / 2 } });
  };
  const prefetch = (i: number) => router.prefetch(`/projeler/${projects[i].slug}`);
  return { open, prefetch };
}
