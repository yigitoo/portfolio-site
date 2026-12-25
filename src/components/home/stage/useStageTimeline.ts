import { useEffect, useRef, useState, type RefObject } from "react";
import { navPoints, setNavInk, type Side } from "@/components/core/navInk";
import { scrollToTarget } from "@/components/core/SmoothScroll";
import type { SceneHandle } from "@/components/scenes/types";
import { projects } from "@/data/projects";
import { gsap, MOTION_OK, REDUCED, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { ENTER, enterAt, FLOOD, floodAt, OVERLAP, restAt, TOTAL } from "./schedule";
import { copyMark } from "./Sheet";

type Point = { x: number; y: number };
type Circle = Point & { r: number };
const LAST = projects.length - 1;
/** Girişin bu anından sonra pano yazısıyla birlikte okunur, yana çekilebilir */
const READY = 0.48;
/** Taşmanın bu kadarında renk yalnızca logonun içindeki daireyi doldurur */
const FILL = 0.16;
/** Sahne kaydırmanın bu kadar gerisinde kalırsa (çapa, sayfa sonu tuşu) aradaki projeler oynatılmaz */
const TELEPORT = 2.2;

const reach = ({ x, y }: Circle, w: number, h: number) => Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 4;
const radius = (p: number, from: number, to: number) => {
  if (p <= FILL) return (from * p) / FILL;
  const q = (p - FILL) / (1 - FILL);
  return from + (to - from) * q * q;
};

/** Ortasında daire biçiminde delik olan kırpma. Dış çerçeve ekrandan çok büyük: kenarı sahnenin kenarına denk gelirse ince çizgi bırakır */
const ring = ({ x, y }: Circle, r: number) =>
  `path(evenodd, "M-9999 -9999H19999V19999H-9999ZM${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z")`;

const contentOf = (section: RefObject<HTMLElement | null>) => section.current!.querySelector<HTMLElement>("[data-content]")!;
const sizeOf = (section: RefObject<HTMLElement | null>) => `${contentOf(section).offsetWidth}x${contentOf(section).offsetHeight}`;

export function useStageTimeline(section: RefObject<HTMLElement | null>, scenes: RefObject<SceneHandle | null>[]) {
  const jump = useRef<(i: number, keyboard?: boolean) => void>(() => {});
  const settle = useRef<(i: number) => void>(() => {});
  const resting = useRef<() => number>(() => -1);
  /** Son kurulumun ekran boyutu ve o boyutta gelinen an */
  const resume = useRef({ size: "", time: 0 });
  const [size, setSize] = useState("");

  // Boyut değişince sahneler ölçülerini yeniden alsın diye zaman çizgisi baştan kurulur.
  // svh'ye bakıldığı için mobil tarayıcı çubuğunun açılıp kapanması sayılmaz.
  useEffect(() => {
    const rebuild = gsap.delayedCall(0.2, () => sizeOf(section) !== resume.current.size && setSize(sizeOf(section))).pause();
    const observer = new ResizeObserver(() => rebuild.restart(true));
    observer.observe(contentOf(section));
    return () => {
      observer.disconnect();
      rebuild.kill();
    };
  }, [section]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(REDUCED, () => {
        scenes.forEach((s) => s.current?.enter().progress(1));
        // Alt alta duran eşit boydaki panolar şeridin altından geçerken menü onların yazı rengini alır
        const tint = ({ progress }: ScrollTrigger) =>
          setNavInk(progress > 0 && progress < 1 ? projects[Math.floor(progress * projects.length)].ink : null);
        ScrollTrigger.create({ trigger: section.current, start: "top 36px", end: "bottom 36px", onUpdate: tint, onRefresh: tint });
        return () => setNavInk(null);
      });

      mm.add(MOTION_OK, () => {
        const root = section.current!;
        const all = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-${name}]`, root);
        const [frame] = all("frame");
        const [cover] = all("cover");
        const panels = all("panel");
        const wraps = all("scene");
        const ticks = all("tick");
        const links = all("cta").map((el) => el.querySelector("a")!);
        const buttons = ticks.map((el) => el.closest("button")!);

        // Sonuncusu bir pano değil: sahnede açılan delik
        const floods = [...panels, null].map(() => ({ p: 0 }));
        const jumping = { p: 0, from: 0, to: 0 };
        let portals: Circle[] = [];
        let tickAt: Point[] = [];
        let navAt: [Side, Point][] = [];
        let box = { w: 0, h: 0 };
        let shown = -1;
        let st: ScrollTrigger | undefined;

        const tl = gsap.timeline({ paused: true, defaults: { ease: "none" }, onUpdate: () => (render(), focusLink()) });
        floods.forEach((flood, i) => i && tl.fromTo(flood, { p: 0 }, { p: 1, duration: FLOOD }, floodAt(i - 1)));
        panels.forEach((panel, i) => {
          const enter = scenes[i].current?.enter();
          if (enter?.duration()) tl.add(enter.timeScale(enter.duration() / ENTER).paused(false), enterAt(i));

          const lines = panel.querySelectorAll("[data-line]");
          const cta = panel.querySelector("[data-cta]");
          const text = enterAt(i) + (i ? OVERLAP - 0.06 : 0.14);
          const leave = floodAt(i) + 0.17;
          tl.fromTo(lines, { y: 0, yPercent: 125 }, { y: 0, yPercent: 0, duration: 0.27, stagger: 0.04, ease: "power3.out" }, text)
            .fromTo(cta, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24, ease: "power2.out" }, text + 0.08)
            .fromTo(lines, { y: 0, yPercent: 0 }, { y: 0, yPercent: -125, duration: 0.2, stagger: 0.03, ease: "power2.in", immediateRender: false }, leave)
            .fromTo(cta, { y: 0, opacity: 1 }, { y: -16, opacity: 0, duration: 0.16, ease: "power1.in", immediateRender: false }, leave)
            .fromTo(wraps[i], { scale: 1 }, { scale: 1.06, duration: FLOOD, ease: "sine.in" }, floodAt(i));
        });

        // Portallar logonun toplanmış halinde ölçülür, sonra zaman geri alınır
        const measure = () => {
          const now = tl.time();
          const edge = frame.getBoundingClientRect();
          const centre = (el: Element) => {
            const b = el.getBoundingClientRect();
            return { x: b.left - edge.left + b.width / 2, y: b.top - edge.top + b.height / 2, r: Math.min(b.width, b.height) / 2 };
          };
          box = { w: edge.width, h: edge.height };
          portals = scenes.map((s, i) => {
            tl.time(restAt(i), true);
            copyMark(panels[i]);
            const el = s.current?.portal();
            const c = el ? centre(el) : { ...centre(wraps[i]), r: 0 };
            const wrap = centre(wraps[i]);
            const left = wrap.x - wraps[i].offsetWidth / 2;
            const top = wrap.y - wraps[i].offsetHeight / 2;
            wraps[i].style.transformOrigin = `${c.x - left}px ${c.y - top}px`;
            return c;
          });
          tl.time(now, true);
          tickAt = buttons.map((b) => {
            const c = centre(b);
            return { x: c.x + b.offsetWidth / 2, y: c.y };
          });
          navAt = navPoints(edge.width);
          render();
        };

        const clip = (el: HTMLElement, c: Circle, r: number) => (el.style.clipPath = `circle(${r.toFixed(1)}px at ${c.x.toFixed(1)}px ${c.y.toFixed(1)}px)`);
        const covers = (c: Circle, r: number, t: Point) => r > 0 && Math.hypot(t.x - c.x, t.y - c.y) < r;

        function render() {
          if (!portals.length) return;
          if (sizeOf(section) === resume.current.size) resume.current.time = tl.time();
          // Son delik kaydırmanın gerisinde kalamaz: sahne yerinden kalktığında çoktan açılmış olmalı
          const hole = st ? gsap.utils.clamp(0, 1, (st.progress - floodAt(LAST) / TOTAL) / (0.999 - floodAt(LAST) / TOTAL)) : 0;
          const grown = floods.map(({ p }, i) => (i > LAST ? Math.max(p, hole) : p));
          const radii = grown.map((p, i) => (i ? radius(p, portals[i - 1].r, reach(portals[i - 1], box.w, box.h)) : 0));
          const top = grown.findLastIndex((p, i) => i === 0 || p >= 1);
          const next = grown[top + 1] ?? 0;

          panels.forEach((panel, i) => {
            if (i === 0) return;
            if (grown[i] >= 1) panel.style.clipPath = "none";
            else clip(panel, portals[i - 1], radii[i]);
          });
          frame.style.clipPath = grown[LAST + 1] >= 1 ? "circle(0)" : radii[LAST + 1] > 0 ? ring(portals[LAST], radii[LAST + 1]) : "none";
          wraps.forEach((w, i) => (w.style.visibility = i === top || (i === top + 1 && next > 0) ? "visible" : "hidden"));

          const from = portals[jumping.from];
          const coverR = radius(jumping.p, from.r, reach(from, box.w, box.h));
          cover.style.visibility = jumping.p > 0 ? "visible" : "hidden";
          clip(cover, from, coverR);

          /** Verilen noktada görünen pano; LAST + 1 sıradaki bölümdür */
          const groundAt = (t: Point) => {
            if (covers(from, coverR, t)) return jumping.to;
            return grown.findLastIndex((p, k) => k === 0 || p >= 1 || covers(portals[k - 1], radii[k], t));
          };
          // Bölüm yapışana kadar menünün rengi açılışındır
          if (st && st.progress > 0) {
            // Delik iki ucu da açınca şerit kâğıt zeminine döner: sıradaki bölümün yazıları altından geçecek
            const inks = navAt.map(([side, t]) => [side, projects[groundAt(t)]?.ink] as const);
            const left = inks.every(([, ink]) => !ink);
            inks.forEach(([side, ink]) => setNavInk(left ? null : (ink ?? "var(--ink)"), side));
          }

          // Çizgiler: rengi, altındaki panonun yazı rengi; boyu, kaydırmayla sürekli
          ticks.forEach((tick, i) => {
            const ground = groundAt(tickAt[i]);
            const weight = i === top ? 1 - next : i === top + 1 ? next : 0;
            tick.style.transform = `scaleY(${(0.36 + 0.64 * weight).toFixed(3)})`;
            tick.style.opacity = ground > LAST ? "0" : ((0.5 + 0.5 * weight) * Math.min(1, tl.time() / 0.3)).toFixed(2);
            tick.style.backgroundColor = projects[Math.min(ground, LAST)].ink;
          });

          const current = Math.min(LAST, next > 0.5 ? top + 1 : top);
          if (current === shown) return;
          shown = current;
          links.forEach((a, i) => (a.inert = i !== current));
          panels.forEach((panel, i) => panel.toggleAttribute("data-current", i === current));
          buttons.forEach((b, i) => (i === current ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
          root.dataset.current = projects[current].slug;
        }

        const unit = () => contentOf(section).offsetHeight;
        const scrollFor = (time: number) => root.getBoundingClientRect().top + window.scrollY + time * unit();
        let travel: gsap.core.Tween | null = null;
        let leftFrom = 0;
        let arriving = false;
        let waiting = -1;

        st = ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: () => `+=${TOTAL * unit()}`,
          scrub: 0.35,
          animation: tl,
          onRefresh: (self) => {
            st = self;
            measure();
          },
          onUpdate: (self) => {
            // Kullanıcı kaydırırsa sıçrama bırakılır, nokta geldiği yere çekilir
            if (travel?.isActive() && Math.abs(window.scrollY - leftFrom) > 40) travel.reverse();
            if (Math.abs(self.progress * TOTAL - tl.time()) > TELEPORT) self.getTween()?.progress(1);
            // Sıçramanın ardından logo acele etmeden toplanır
            self.getTween()?.timeScale(arriving ? 0.5 : 1);
            arriving = false;
            if (self.progress * TOTAL > floodAt(LAST)) render();
          },
        });

        /** Çizgiye klavyeyle basıldıysa pano yerine oturunca odak projenin bağlantısına geçer: sıradaki Tab geriye gitmez */
        const focusLink = () => {
          if (waiting < 0 || Math.abs(tl.time() - restAt(waiting)) > 0.3) return;
          if (document.activeElement === buttons[waiting]) links[waiting].focus({ preventScroll: true });
          waiting = -1;
        };

        // Yeniden kurulumda ziyaretçi aynı anda kalır
        const { time, size: before } = resume.current;
        resume.current = { size: sizeOf(section), time };
        if (before && before !== resume.current.size && time > 0 && time < TOTAL) {
          window.scrollTo(0, scrollFor(time));
          tl.time(time);
        }

        const clearCover = () => {
          jumping.p = 0;
          cover.style.opacity = "1";
          render();
        };
        /** Komşu projeye kaydırarak, uzaktakine logodan doğan tek bir renkle gidilir: aradakiler parlayıp geçmez. */
        jump.current = (to, keyboard) => {
          if (travel?.isActive() || portals.length === 0) return;
          waiting = keyboard ? to : -1;
          focusLink();
          if (Math.abs(to - shown) <= 1) return scrollToTarget(`#${projects[to].slug}`);
          leftFrom = window.scrollY;
          gsap.killTweensOf(cover);
          clearCover();
          Object.assign(jumping, { p: 0, from: shown, to });
          cover.style.background = projects[to].background ?? projects[to].color;
          travel = gsap.to(jumping, {
            p: 1,
            duration: 0.8,
            ease: "sine.inOut",
            onUpdate: render,
            onComplete: () => {
              st?.getTween()?.pause();
              tl.time(to ? enterAt(to) + OVERLAP : 0);
              arriving = true;
              window.scrollTo(0, scrollFor(restAt(to)));
              render();
              // Bazı panoların düz renk üstünde ışığı var; örtü yumuşakça çekilir
              gsap.to(cover, { opacity: 0, duration: 0.2, ease: "none", onComplete: clearCover });
            },
          });
        };

        // Yana çekilebilecek pano: yerine oturmuş, sıradakinin rengi henüz doğmamış
        resting.current = () => {
          if (jumping.p > 0 || !st || st.progress === 0) return -1;
          const time = tl.time();
          return projects.findIndex((_, i) => time >= enterAt(i) + READY && time <= floodAt(i));
        };

        // Klavyeyle odaklanan bağlantı görünür ve dinlenmiş olmalı
        settle.current = (i) => {
          if (Math.abs(tl.time() - restAt(i)) > 0.4) scrollToTarget(`#${projects[i].slug}`);
        };

        // Proje sayfasından dönüş (/#leash): üstteki bölümler ölçüldükçe yer kayabilir, ilk anda düzeltilir.
        // Sonra çapa adresten silinir ki yenileme ziyaretçiyi buraya geri çekmesin.
        const target = projects.findIndex((p) => `#${p.slug}` === location.hash);
        const land = () => window.scrollTo(0, scrollFor(restAt(target)));
        const inputs = ["wheel", "touchstart", "keydown"] as const;
        const stop = () => {
          ScrollTrigger.removeEventListener("refresh", land);
          inputs.forEach((type) => window.removeEventListener(type, stop));
        };
        if (target >= 0) {
          ScrollTrigger.addEventListener("refresh", land);
          inputs.forEach((type) => window.addEventListener(type, stop, { passive: true }));
          gsap.delayedCall(1, () => {
            stop();
            history.replaceState(history.state, "", location.pathname + location.search);
          });
        }

        return () => {
          stop();
          travel?.kill();
          gsap.killTweensOf(cover);
          jump.current = settle.current = () => {};
          resting.current = () => -1;
          setNavInk(null);
          [frame, ...panels, ...wraps, ...ticks, cover].forEach((el) => ["clip-path", "visibility", "transform", "transform-origin"].forEach((k) => el.style.removeProperty(k)));
          links.forEach((a) => (a.inert = false));
        };
      });
    },
    { scope: section, dependencies: [size], revertOnUpdate: true },
  );

  return { jump: (i: number, keyboard?: boolean) => jump.current(i, keyboard), settle: (i: number) => settle.current(i), resting };
}
