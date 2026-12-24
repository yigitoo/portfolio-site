import { useTravel } from "@/components/core/Flood";
import { scrollToTarget } from "@/components/core/SmoothScroll";
import { CONTACT_LABEL, site } from "@/data/site";
import { HOME_LETTER, HOME_WORD, viewBox, words } from "./glyphs";
import s from "./opening.module.css";

const pill =
  "inline-flex h-12 items-center rounded-full px-6 font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98]";

export function Hero() {
  const travel = useTravel();
  return (
    <div className={`${s.hero} gutter flex min-h-[100svh] flex-col pt-24 pb-8 md:pb-14`}>
      <h1 className={s.lockup}>
        <span className="sr-only">{site.name}</span>
        {words.map(({ word, box, letters }, w) => (
          <svg key={word} data-name={w} className={s.word} viewBox={viewBox(box)} aria-hidden>
            {letters.map((letter, l) => (
              <g key={l} data-letter>
                <path d={letter.body} />
                {letter.marks.map((mark, m) => {
                  const home = w === HOME_WORD && l === HOME_LETTER;
                  return (
                    <path
                      key={m}
                      d={mark.d}
                      className={home ? `${s.introHidden} fill-dot` : s.introHidden}
                      data-home={home || undefined}
                      data-mark={home ? undefined : mark.kind}
                    />
                  );
                })}
              </g>
            ))}
          </svg>
        ))}
      </h1>

      <div className={`${s.column} mt-auto pt-10`}>
        <div data-leave className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <p data-rise className={`${s.introHidden} max-w-[30rem] text-lg leading-normal text-balance md:text-xl md:leading-normal 2xl:max-w-[36rem] 2xl:text-2xl 2xl:leading-normal`}>
            {site.intro}
          </p>
          <div data-rise className={`${s.introHidden} flex shrink-0 gap-3`}>
            <a href="#projeler" onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#projeler");
              }} className={`${pill} bg-ink text-paper outline-ink! hover:bg-dot hover:text-(--dot-ink)`}>
              Projeler
            </a>
            <a href="#iletisim" onClick={(e) => travel(e, "#iletisim")} className={`${pill} border border-ink/35 hover:border-ink`}>
              {CONTACT_LABEL}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
