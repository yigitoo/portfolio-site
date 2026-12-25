"use client";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useRef } from "react";
import { FloodLink } from "@/components/core/Flood";
import { ThermalField } from "@/components/core/ThermalField";
import { CONTACT_LABEL, site } from "@/data/site";
import { BackToTop } from "./contact/BackToTop";
import s from "./contact/contact.module.css";
import { useHomecoming } from "./contact/useHomecoming";
import { center, circlePath, homeDot } from "./opening/glyphs";
import { Name } from "./opening/Name";

/** Alanın yalnızca soğuk yarısı: camgöbeği gelen nokta üstünde kaybolmaz */
const COOL: [number, number] = [0.04, 0.5];
const home = center(homeDot.box);

/** Final: davet cümlesinin noktası cümleden ayrılır ve isimdeki i'nin üstüne, evine döner. */
export function Contact() {
  const root = useRef<HTMLElement>(null);
  useHomecoming(root);

  return (
    <section ref={root} id="iletisim" className={s.track}>
      <div data-panel className={`${s.panel} gutter`}>
        <div data-glow aria-hidden className={s.glow}>
          <ThermalField range={COOL} />
        </div>
        <div className={s.top}>
          <h2 data-invite className={`display ${s.invite}`}>
            Aklındaki işi{" "}
            <span className="whitespace-nowrap">
              masaya getir<span className="sr-only">.</span>
              <span data-period aria-hidden className={s.period} />
            </span>
          </h2>

          <div data-actions className={s.actions}>
            <FloodLink
              href={site.contact}
              color="#17021c"
              className="inline-flex h-14 shrink-0 items-center rounded-full bg-ink outline-ink! px-8 text-lg font-semibold whitespace-nowrap text-paper lg:h-16 lg:px-10 lg:text-xl transition-[background-color,color,transform] duration-200 hover:bg-dot hover:text-(--dot-ink) active:scale-[0.98]"
            >
              {CONTACT_LABEL}
            </FloodLink>
            <ul className={s.links}>
              {site.links.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={s.link}>
                    {label}
                    <ArrowUpRight aria-hidden weight="bold" className={s.arrow} />
                    <span className="sr-only"> (yeni sekmede açılır)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Name className={s.name} />

        <footer className="mt-3 flex items-center justify-between text-base md:mt-4">
          <p suppressHydrationWarning>
            {site.name}, {new Date().getFullYear()}
          </p>
          <BackToTop />
        </footer>

        <svg aria-hidden className={s.layer}>
          <g data-dot className="invisible">
            <g data-dot-nudge>
              <g transform={`translate(${-home.x} ${-home.y})`}>
                <path data-dot-shape d={homeDot.d} className="fill-dot" />
                <path data-dot-ink d={circlePath} fill="currentColor" />
              </g>
            </g>
          </g>
        </svg>
      </div>
    </section>
  );
}
