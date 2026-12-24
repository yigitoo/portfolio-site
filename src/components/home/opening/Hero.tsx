import { useTravel } from "@/components/core/Flood";
import { scrollToTarget } from "@/components/core/SmoothScroll";
import { CONTACT_LABEL, site } from "@/data/site";
import { Name } from "./Name";
import s from "./opening.module.css";

const pill =
  "inline-flex h-12 items-center rounded-full px-4 min-[380px]:px-5 font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] md:px-6 lg:h-14 lg:px-8 lg:text-lg";

export function Hero() {
  const travel = useTravel();
  return (
    <div className={`${s.hero} gutter`}>
      <h1>
        <span className="sr-only">{site.brand}</span>
        <Name className={s.name} markClass={s.introHidden} />
      </h1>

      <div data-leave className={s.below}>
        <p data-rise className={`${s.introHidden} ${s.intro}`}>
          {site.intro}
        </p>
        <div data-rise className={`${s.introHidden} flex shrink-0 flex-wrap gap-2 md:gap-3`}>
          <a
            href="#projeler"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#projeler");
            }}
            className={`${pill} bg-ink text-paper outline-ink! hover:bg-dot hover:text-(--dot-ink)`}
          >
            Projeler
          </a>
          <a href="#iletisim" onClick={(e) => travel(e, "#iletisim")} className={`${pill} border border-ink/35 hover:border-ink`}>
            {CONTACT_LABEL}
          </a>
        </div>
      </div>
    </div>
  );
}
