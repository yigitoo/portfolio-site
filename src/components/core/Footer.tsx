import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { pages, site } from "@/data/site";
import glyphs from "@/lib/name-glyphs.json";
import { FloodLink } from "./Flood";

const { word, box, letters } = glyphs[0];
const [left, top, right, bottom] = box;
const link = "inline-flex min-h-11 min-w-11 items-center gap-1.5 underline decoration-transparent decoration-2 underline-offset-[6px] transition-[text-decoration-color] duration-200 hover:decoration-current aria-[current]:decoration-current";

/** İç sayfaların sonu. Ana sayfa kendi finaliyle biter, orada kullanılmaz. */
export function Footer({ current }: { current?: (typeof pages)[number]["href"] }) {
  return (
    // Kimi sayfada yapışkan düzen yüzünden main içindedir, rol orada kendiliğinden gelmez
    <footer role="contentinfo" className="gutter bg-paper pt-14 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-ink md:pt-20 md:pb-8">
      <div className="flex flex-col gap-12 border-t border-line pt-8 md:flex-row md:items-end md:justify-between md:pt-10">
        <FloodLink href="/" aria-label={`${word}, ana sayfa`} className="group block w-44 shrink-0 md:w-56">
          <svg aria-hidden viewBox={`${left} ${top} ${right - left} ${bottom - top}`} fill="currentColor" className="block w-full overflow-visible">
            {letters.map(({ body, marks }, i) => (
              <g key={i}>
                <path d={body} />
                {marks.map(({ d }) => (
                  <path
                    key={d}
                    d={d}
                    className={i === 1 ? "fill-dot transition-transform duration-300 ease-(--ease-out) group-hover:-translate-y-4" : undefined}
                  />
                ))}
              </g>
            ))}
          </svg>
        </FloodLink>
        <div className="grid grid-cols-2 gap-x-6 font-semibold md:flex md:flex-col md:items-end md:gap-1">
          <nav aria-label="Alt menü">
            <ul className="md:flex md:gap-8">
              {pages.map(({ label, href }) => (
                <li key={href}>
                  <FloodLink href={href} aria-current={href === current ? "page" : undefined} className={link}>
                    {label}
                  </FloodLink>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="text-ink-2 md:flex md:gap-8">
            {site.links.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
                  {label}
                  <ArrowUpRight aria-hidden weight="bold" className="size-4" />
                  <span className="sr-only"> (yeni sekmede açılır)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
