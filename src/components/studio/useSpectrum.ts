import { useRef, type RefObject } from "react";
import { setNavInk } from "@/components/core/navInk";
import { getLenis } from "@/components/core/SmoothScroll";
import { SplitText } from "gsap/SplitText";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { LIGHT, temperatures } from "./fields";

gsap.registerPlugin(SplitText);

/** Bir hizmetin süresi 1 birim. Değişim bu payda biter, kalanında ekran durur ve okunur. */
const CHANGE = 0.5;
const REST = 0.15;
const TOTAL = temperatures.length - 1 + 0.4;

/** Kapağın kırmızı noktası soğuk uca varana dek portrenin renklerinden geçer */
const COOLING = ["#ff1700", "#fd6a02", "#fee001", "#1fda3e", "#00e3f1"];

const mix = gsap.utils.interpolate(temperatures.map(({ range }) => [...range]));

/** Hizmetler sahnesi: yazılar yerinde döner, nokta cetvelde ilerler, alan kaydırdıkça ısınır. */
export function useSpectrum(root: RefObject<HTMLElement | null>) {
  const range = useRef<readonly [number, number]>(temperatures[0].range);
  const trigger = useRef<ScrollTrigger>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // Durağan hâlde yazılar menünün altından geçer, orada menü kendi zeminini korur
        setNavInk(LIGHT);
        const $ = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-${name}]`, root.current);
        const [[title], [end], [track], [dot], [length]] = ["title", "end", "track", "dot", "length"].map($);
        // Sondaki pano menünün altına ulaşınca menü kâğıt zeminine döner. Geniş ekranda hiç ulaşmaz, bu yüzden yerine bakılır.
        const tint = () => setNavInk(length.nextElementSibling!.getBoundingClientRect().top <= 36 ? null : LIGHT);
        ScrollTrigger.create({ start: 0, end: "max", onUpdate: tint, onRefresh: tint });
        const details = $("detail");
        const words = $("word").map((word) => {
          const chars = SplitText.create(word.querySelector("[data-name]"), { type: "chars", aria: "none" }).chars;
          return [...chars, word.querySelector("[data-spark]")!] as HTMLElement[];
        });

        // Bir satır boyu yol (yüzde, elemanın kendi boyuna göre): noktanın kutusu harften kısadır
        const line = (el: Element) => (el.matches("[data-spark]") ? 653 : 100);
        const below = (_: number, el: Element) => line(el);
        const above = (_: number, el: Element) => -line(el);
        // Harfin gecikmesi yatay yerinden gelir: giden ve gelen kelime aynı dalgada döner, üst üste binmez
        const wave = (_: number, el: Element) => (el.getBoundingClientRect().left / innerWidth) * CHANGE * 0.4;

        const distance = (time: number) => () => `+=${(length.offsetHeight * time) / TOTAL}`;
        const story = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: 0, end: distance(TOTAL), scrub: true },
          onUpdate: () => {
            const [cold, hot] = mix(Math.min(1, story.time() / details.length)) as number[];
            range.current = [cold, hot];
          },
        });
        trigger.current = story.scrollTrigger!;

        details.forEach((detail, i) => {
          const at = i + 1 - CHANGE;
          story
            .fromTo(words[i], { yPercent: below }, { yPercent: 0, duration: CHANGE * 0.6, ease: "power2.inOut", stagger: wave }, at)
            .fromTo(detail, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: CHANGE * 0.45, ease: "power2.out" }, at + CHANGE * 0.45)
            .to(track, { xPercent: i * 20, duration: CHANGE, ease: "sine.inOut" }, at)
            .to(dot, { keyframes: { backgroundColor: i ? [temperatures[i].dot, temperatures[i + 1].dot] : COOLING }, duration: CHANGE }, at);
          if (i === details.length - 1) return;
          story
            .to(words[i], { yPercent: above, duration: CHANGE * 0.6, ease: "power2.inOut", stagger: wave }, at + 1)
            .to(detail, { opacity: 0, y: -36, duration: CHANGE * 0.45, ease: "power2.in" }, at + 1);
        });
        story
          .to(title, { opacity: 0, y: "-10svh", duration: CHANGE * 0.45, ease: "power2.in" }, 1 - CHANGE)
          .set({}, {}, TOTAL);

        // Cümlenin noktası yerinden kopup cetvele düşer, soğuk uçta soğur
        // Yer dönüşümlerden etkilenmeden ölçülür: pencere sayfanın ortasında yeniden boyutlansa da doğru kalır
        const place = (el: HTMLElement | null, x = 0, y = 0): { x: number; y: number } => (el && el !== root.current ? place(el.offsetParent as HTMLElement, x + el.offsetLeft, y + el.offsetTop) : { x, y });
        const gap = (axis: "x" | "y") => () => {
          const size = axis === "x" ? "offsetWidth" : "offsetHeight";
          return place(end)[axis] + end[size] / 2 - (place(track)[axis] + (axis === "y" ? dot.offsetTop : 0) + dot[size] / 2);
        };
        gsap.set(dot, { autoAlpha: 1 });
        // Önce düşer, sonra çizgi boyunca kayar: kelimenin harflerinin üstünden geçmez
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: distance(0.42), end: distance(1), scrub: true, invalidateOnRefresh: true } })
          .fromTo(dot, { y: gap("y") }, { y: 0, ease: "power2.in", duration: 0.5 }, 0)
          // Cümlenin sonunda noktalama kadardır, cetvelde kendi boyunu alır
          .fromTo(dot, { scale: () => end.offsetWidth / dot.offsetWidth }, { scale: 1, duration: 0.5 }, 0)
          .fromTo(dot, { x: gap("x") }, { x: 0, ease: "power2.inOut", duration: 0.52 }, 0.48);

        // Dışarıdan "/hizmetler#web" ile gelen doğrudan o hizmette açılır
        const asked = location.hash ? details.findIndex((d) => `#${d.closest("section")!.id}` === location.hash) : -1;
        if (asked >= 0) requestAnimationFrame(() => jump(asked, true));
        return () => void (trigger.current = null);
      });
      return () => setNavInk(null);
    },
    { scope: root },
  );

  /** Hizmetin durduğu yere kaydırır. Sahne kurulmadıysa (hareket azaltılmış) false döner. */
  const jump = (i: number, immediate = false) => {
    const st = trigger.current;
    if (!st) return false;
    const y = st.start + ((i + 1 + REST) / TOTAL) * (st.end - st.start);
    const steps = Math.abs(y - scrollY) / innerHeight;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, immediate ? { immediate, force: true } : { duration: Math.min(3.2, 0.9 + 0.5 * steps), easing: (t) => (1 - Math.cos(Math.PI * t)) / 2 });
    else window.scrollTo(0, y);
    return true;
  };
  return { range, jump };
}
