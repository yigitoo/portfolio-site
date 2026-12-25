"use client";
import { useRef } from "react";
import { projects } from "@/data/projects";
import { pages } from "@/data/site";
import { center, homeDot } from "./opening/glyphs";
import { Hero } from "./opening/Hero";
import { Manifesto } from "./opening/Manifesto";
import s from "./opening/opening.module.css";
import { useOpeningMotion } from "./opening/useOpeningMotion";

// Oturumda bir kez: açılış hareketi oynayacaksa işaretler ilk boyamadan önce gizlenir
const introScript = `try{if(!sessionStorage.getItem("opening")&&!location.hash&&matchMedia("(prefers-reduced-motion: no-preference)").matches){sessionStorage.setItem("opening","1");document.documentElement.dataset.intro=""}}catch(e){}`;

const home = center(homeDot.box);

/** Giriş ve manifesto tek kaydırma hikâyesi: i'nin noktası isimden ayrılır, cümlenin noktası olur, ilk projenin rengine büyür. */
export function Opening() {
  const root = useRef<HTMLElement>(null);
  useOpeningMotion(root);

  return (
    <section ref={root} className={s.section}>
      {/* type hilesi: betik yalnızca sunucudan gelen HTML'de çalışır, istemci geçişinde React uyarı vermez */}
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: introScript }}
      />
      {/* Betiksiz açılamayan menünün yerine; öteki sayfalarda alt bilgi aynı işi görür */}
      <noscript>
        <ul className="gutter absolute inset-x-0 top-[72px] z-1 flex flex-wrap gap-x-6 font-semibold lg:hidden">
          {pages.map(({ label, href }) => (
            <li key={href}><a href={href} className="flex h-11 items-center underline underline-offset-4">{label}</a></li>
          ))}
        </ul>
      </noscript>
      <Hero />
      <Manifesto />
      <div aria-hidden className={s.edge} style={{ background: projects[0].color }} />
      <div aria-hidden className={s.layer}>
        <svg>
          <g data-dot className="invisible">
            <g data-dot-nudge>
              <g transform={`translate(${-home.x} ${-home.y})`}>
                <path data-dot-shape d={homeDot.d} className="fill-dot" />
              </g>
            </g>
          </g>
        </svg>
      </div>
    </section>
  );
}
