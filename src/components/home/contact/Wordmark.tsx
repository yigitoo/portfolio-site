import { homeDot, words } from "../opening/glyphs";
import s from "./contact.module.css";

// İki kelime aynı dikey aralığı paylaşır: yan yana gelince taban çizgileri çakışır
const top = Math.min(...words.map((w) => w.box[1]));
const bottom = Math.max(...words.map((w) => w.box[3]));

/** Tam genişlikte isim. data-letter ve data-hop GSAP'in, data-nudge Motion'ın. */
export function Wordmark() {
  return (
    <div data-wordmark aria-hidden className={s.wordmark}>
      {words.map(({ word, box, letters }) => (
        <svg key={word} data-word={word} viewBox={`${box[0]} ${top} ${box[2] - box[0]} ${bottom - top}`}>
          {letters.map((letter, l) => (
            <g key={l} data-letter>
              <path d={letter.body} data-home-stem={letter.marks.includes(homeDot) || undefined} />
              {letter.marks.map((mark, m) =>
                mark === homeDot ? (
                  <path key={m} data-home d={mark.d} className="fill-dot" />
                ) : (
                  <g key={m} data-hop>
                    <path data-nudge d={mark.d} />
                  </g>
                ),
              )}
            </g>
          ))}
        </svg>
      ))}
    </div>
  );
}
