"use client";
import { ArrowUpRight } from "@phosphor-icons/react";
import Image from "next/image";
import { useRef } from "react";
import { founder, site } from "@/data/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import s from "./portrait.module.css";

/** Başlığın noktası portreye açılan bir penceredir; kaydırdıkça genişler ve metnin yanında büyük portre olarak kalır. */
export function Portrait() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const view = root.current!.querySelector<HTMLElement>("[data-window]")!;
        // Başlangıç portrait.module.css içindeki pencereyle aynı; bitişte daire bütün köşeleri kapsar
        const start = () => view.offsetWidth * (view.offsetHeight > view.offsetWidth ? 0.3 : 0.25);
        const circle = (r: number) => `circle(${r}px at 51% 60%)`;
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${innerHeight}`, scrub: true, invalidateOnRefresh: true } })
          .fromTo(view, { clipPath: () => circle(start()) }, { clipPath: () => circle(Math.hypot(view.offsetWidth * 0.51, view.offsetHeight * 0.6) + 4), ease: "power2.in" }, 0)
          .fromTo("[data-photo]", { scale: 1.1 }, { scale: 1, ease: "sine.inOut" }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={s.track}>
      <h1 className={`display ${s.title}`}>
        <span>Önce</span> <span>insana</span> <span>bakarız<span className="sr-only">.</span></span>
      </h1>
      <div className={s.stage}>
        <div data-window className={s.window}>
          <div className={s.intro}>
            <Image
              data-photo
              src="/yigito/portre.webp"
              alt="Yiğit Gümüş'ün termal kamera görünümlü portresi"
              width={1600}
              height={1600}
              priority
              sizes="(min-width: 768px) and (orientation: landscape) 58vw, 100svh"
              className={s.photo}
            />
            <span aria-hidden className={s.spark} />
          </div>
        </div>
      </div>
      <div className={s.text}>
        <p className={s.lead}>
          Termal kamera sıcaklığı görür. Biz de bir ürüne öyle bakarız: ekranda duran şeyden önce, onu eline alan kişinin ne hissettiğine.
        </p>
        <p className={s.lead}>Küçük kalmayı seviyoruz. Tasarımı yapan da kodu yazan da aynı masada oturur, fikir elden ele geçerken soğumaz.</p>
        <div>
          <h2 className={`display ${s.name}`}>{site.name}</h2>
          <p className={s.founder}>{founder}</p>
          <ul className={s.links}>
            {site.links.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={s.link}>
                  {label}
                  <ArrowUpRight aria-hidden weight="bold" />
                  <span className="sr-only"> (yeni sekmede açılır)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
