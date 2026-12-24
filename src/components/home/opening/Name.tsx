import clsx from "clsx";
import { useId } from "react";
import { homeDot, homeLetter, name, viewBox } from "./glyphs";

/** Dev "yigito". Girişte ve finalde aynı çizim: harfler, i'nin noktayla ısınan gövdesi ve iki nokta ayrı ayrı oynatılır. */
export function Name({ className, markClass }: { className: string; markClass?: string }) {
  const id = useId();
  const [, top, , bottom] = homeLetter.box;
  return (
    <svg data-name className={className} viewBox={viewBox} aria-hidden>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={top} y2={bottom}>
        <stop offset="0.25" stopColor="var(--dot)" />
        <stop offset="1" stopColor="var(--dot)" stopOpacity="0" />
      </linearGradient>
      {name.letters.map((letter, i) => {
        const home = letter === homeLetter;
        return (
          <g key={i} data-letter>
            <g data-stem={home ? "home" : letter.marks.length ? "other" : undefined}>
              <path d={letter.body} />
              {home && <path data-warm d={letter.body} fill={`url(#${id})`} opacity={0} />}
            </g>
            {letter.marks.map((mark) =>
              home ? (
                <path key={mark.d} data-home d={homeDot.d} className={clsx(markClass, "fill-dot")} />
              ) : (
                <g key={mark.d} data-hop>
                  <path data-mark d={mark.d} className={markClass} />
                </g>
              ),
            )}
          </g>
        );
      })}
    </svg>
  );
}
