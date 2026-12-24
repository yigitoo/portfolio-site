"use client";
import { useRef, type CSSProperties } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import s from "./steps.module.css";

const steps = [
  { verb: "Dinleriz", line: "Bir iş masaya geldiğinde önce onu kullanacak kişiyi konuşuruz." },
  { verb: "Daraltırız", line: "Kapsamı birlikte küçültür, ilk sürüme ne gireceğine karar veririz." },
  { verb: "Çizeriz", line: "Ekranları, logoyu ve hareketi aynı elden tasarlarız." },
  { verb: "Yazarız", line: "Siteyi, uygulamayı ve arkadaki servisleri kendimiz geliştiririz." },
  { verb: "Yayınlarız", line: "Sunucuya kurar, yayına alır ve yayında tutarız." },
];

/** Fiiller basamak basamak iner; nokta her basamağın sonunda durup bir sonrakine düşer. */
export function Steps() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const list = root.current!.querySelector("ol")!;
        const dot = list.parentElement!.querySelector<HTMLElement>("[data-dot]")!;
        const verbs = gsap.utils.toArray<HTMLElement>("[data-verb]", list);
        const ends = gsap.utils.toArray<HTMLElement>("[data-end]", list);
        const lines = gsap.utils.toArray<HTMLElement>("[data-line]", list);
        const left = () => list.getBoundingClientRect().left;
        const x = (i: number) => () => ends[i].getBoundingClientRect().left - left();
        const y = (i: number) => () => ends[i].getBoundingClientRect().bottom - list.getBoundingClientRect().top - dot.offsetHeight;
        // Düşerken açıklamanın üstünden geçmez, satır sonlarının dışından dolaşır
        const lane = (i: number) => () => {
          const text = document.createRange();
          text.selectNodeContents(lines[i]);
          const outside = Math.max(x(i)(), x(i + 1)(), text.getBoundingClientRect().right - left() + dot.offsetWidth);
          return Math.min(outside, list.offsetWidth - dot.offsetWidth);
        };

        const story = gsap.timeline({
          defaults: { duration: 1 },
          scrollTrigger: { trigger: list, start: "top 45%", end: "bottom 80%", scrub: 0.4, invalidateOnRefresh: true },
        });
        gsap.set(dot, { autoAlpha: 1 });
        verbs.slice(1).forEach((verb, i) => {
          const at = 0.4 + i * 1.5;
          story
            .fromTo(dot, { x: x(i) }, { x: lane(i), duration: 0.4, ease: "sine.out", immediateRender: i === 0 }, at)
            .fromTo(dot, { x: lane(i) }, { x: x(i + 1), duration: 0.34, ease: "sine.in", immediateRender: false }, at + 0.66)
            .fromTo(dot, { y: y(i) }, { y: y(i + 1), ease: "power2.in", immediateRender: i === 0 }, at)
            .fromTo(verb, { opacity: 0.45 }, { opacity: 1, duration: 0.5, ease: "none" }, at + 0.6);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="nasil" className={`gutter ${s.section}`}>
      <h2 id="nasil" className={s.title}>
        Nasıl çalışıyoruz
      </h2>
      <div className="relative">
        <ol>
          {steps.map(({ verb, line }, i) => (
            <li key={verb} className={s.step} style={{ "--i": i } as CSSProperties}>
              <h3 data-verb className={`display ${s.verb}`}>
                {verb}
                <i data-end aria-hidden className={s.end} />
              </h3>
              <p data-line className={s.line}>{line}</p>
            </li>
          ))}
        </ol>
        <span data-dot aria-hidden className={s.dot} />
      </div>
    </section>
  );
}
