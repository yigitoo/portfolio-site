import type { RefObject } from "react";
import { navPoints, setNavInk } from "@/components/core/navInk";
import { gsap, MOTION_OK, REDUCED, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { fields } from "./fields";

/** temperatures.module.css .bloom ile aynı: yarıçap ve düz rengin bittiği oran */
const RADIUS = 300;
const SOLID = 0.6;
/** Menü yazısının dikey ortası */
const NAV_MIDDLE = 36;

const inkOf = (i: number) => fields[i]?.ink ?? null;

export function useHeat(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const rooms = gsap.utils.toArray<HTMLElement>("[data-room]", scope.current);
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => rooms.forEach(bloom));
      mm.add(REDUCED, () =>
        rooms.forEach((trigger, i) => {
          const tint = ({ isActive, progress }: ScrollTrigger) => {
            if (isActive) setNavInk(inkOf(i));
            else if (i === rooms.length - 1 && progress === 1) setNavInk(null);
          };
          ScrollTrigger.create({ trigger, start: `top ${NAV_MIDDLE}px`, end: `bottom ${NAV_MIDDLE}px`, onToggle: tint, onRefresh: tint });
        }),
      );
      return () => setNavInk(null);
    },
    { scope },
  );
}

/** Kelimenin noktası, bir sonraki sıcaklık bütün panoyu kaplayana kadar yayılır. */
function bloom(room: HTMLElement, i: number) {
  const $ = (name: string) => room.querySelector<HTMLElement>(`[data-${name}]`)!;
  const panel = $("panel");
  const heat = $("bloom");
  const word = room.querySelector<HTMLElement>("[data-word]");
  let at = { x: 0, y: 0 };
  let full = 1;

  const measure = () => {
    const box = panel.getBoundingClientRect();
    const spark = $("spark").getBoundingClientRect();
    // Kelime yükselirken ölçülse de noktanın son yeri bulunur
    const lift = word ? word.getBoundingClientRect().top - box.top - word.offsetTop : 0;
    at = { x: spark.left - box.left + spark.width / 2, y: spark.top - box.top - lift + spark.height / 2 };
    const far = Math.hypot(Math.max(at.x, box.width - at.x), Math.max(at.y, box.height - at.y));
    full = (far * 1.03) / (RADIUS * SOLID);
    gsap.set(heat, { left: at.x, top: at.y });
  };
  measure();

  // Yazı rengi, sıcaklık menünün altına vardığı anda ve yalnızca o uçta değişir
  const tint = (self: ScrollTrigger) => {
    if (self.scroll() < self.start - NAV_MIDDLE) return;
    const reach = Number(gsap.getProperty(heat, "scaleX")) * RADIUS * 0.8;
    for (const [side, p] of navPoints(innerWidth)) {
      setNavInk(inkOf(Math.hypot(p.x - at.x, p.y - at.y) < reach ? i + 1 : i), side);
    }
  };

  const story = gsap.timeline({
    scrollTrigger: { trigger: room, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true, onRefreshInit: measure, onRefresh: tint },
    onUpdate: () => story.scrollTrigger && tint(story.scrollTrigger),
  });
  story.fromTo(heat, { scale: 0, xPercent: -50, yPercent: -50 }, { scale: () => full, duration: 0.8, ease: "power1.in" }, 0.15).set({}, {}, 1);

  if (word) {
    gsap.fromTo(word, { yPercent: 30 }, { yPercent: 0, ease: "sine.out", scrollTrigger: { trigger: room, start: "top 75%", end: "top top", scrub: true } });
  }
}
