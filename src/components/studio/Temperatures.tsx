"use client";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { ThermalField } from "@/components/core/ThermalField";
import { Illustration } from "@/components/illustrations/Illustration";
import { useFigureStory } from "@/components/illustrations/useFigureStory";
import { services } from "@/data/site";
import { temperatures } from "./fields";
import s from "./temperatures.module.css";
import { useSpectrum } from "./useSpectrum";

const ids = ["urun", "marka", "web", "mobil", "altyapi"];
const heat = (i: number) => ({ "--still": temperatures[i].still, "--spark": temperatures[i].dot }) as CSSProperties;

/** Beş hizmet, tek ısı alanı: kaydırdıkça mürdümden turuncuya ısınır. Sıradaki sayfanın panosu (children) duran sahnenin üstüne gelir. */
export function Temperatures({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const length = useRef<HTMLDivElement>(null);
  const { range, jump } = useSpectrum(root);
  useFigureStory(root, () => length.current!.offsetHeight / (services.length + 0.4));

  return (
    <div ref={root} className={s.root}>
      <div className={s.stage}>
        <div className={s.field}>
          <ThermalField live={range} />
        </div>
        <section className={`gutter ${s.room} ${s.cover}`} style={heat(0)}>
          <h1 data-title className={`display ${s.title}`}>
            Fikirden sunucuya, hepsi aynı{" "}
            <span className="whitespace-nowrap">
              masada
              <i data-end aria-hidden className={`${s.spark} ${s.end}`} />
            </span>
          </h1>
        </section>
        <nav aria-label="Hizmetler" className={s.rail}>
          <ul className={s.names}>
            {services.map(({ name }, i) => (
              <li key={name}>
                <a
                  href={`#${ids[i]}`}
                  className={s.jump}
                  onClick={(e) => jump(i) && e.preventDefault()}
                  // Sayfanın sonunda cetvel panonun altında kalır; klavyeyle dönülürse yeniden görünür
                  onFocus={(e) => e.currentTarget.matches(":focus-visible") && jump(i)}
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
          <span data-track aria-hidden className={s.track}>
            <i data-dot className={s.dot} />
          </span>
        </nav>
        {services.map(({ name, line, items }, i) => (
          <section key={name} id={ids[i]} className={`gutter ${s.room}`} style={heat(i + 1)}>
            <h2 data-word className={`display ${s.word}`}>
              <span data-name className={s.name}>{name}</span>
              <i data-spark aria-hidden className={s.spark} />
            </h2>
            <div data-detail className={s.detail}>
              <p className={s.line}>{line}</p>
              <ul className={s.items}>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <Illustration scene={i} className={s.still} />
          </section>
        ))}
        <div data-live className={s.live}>
          <Illustration scene={0} />
        </div>
      </div>
      <div ref={length} data-length aria-hidden className={s.length} />
      <div className="relative">{children}</div>
    </div>
  );
}
