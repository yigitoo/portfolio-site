"use client";
import { useRef, type CSSProperties } from "react";
import { areas } from "./craft/areas";
import s from "./craft/craft.module.css";
import { logos } from "./craft/logos";
import { useCraftMotion } from "./craft/useCraftMotion";

/** Dört alan, dört dev kelime. Odaktaki satır genişler, cümlesi ve araçları açılır. */
export function Craft() {
  const root = useRef<HTMLElement>(null);
  useCraftMotion(root);

  return (
    <section ref={root} aria-labelledby="craft-title" className={s.section}>
      <div className={`${s.panel} gutter`}>
        <h2 id="craft-title" className={s.title}>
          Neler yapıyorum
        </h2>
        <div className={s.stack}>
          <ul>
            {areas.map((area, i) => (
              <li key={area.name} data-row className={s.row} style={{ "--open": i ? 0 : 1, "--above": i ? 1 : 0 } as CSSProperties}>
                <h3 className={s.word}>
                  <span data-word>
                    {area.name}
                    <i data-end aria-hidden className={s.end} />
                  </span>
                </h3>
                <div className={s.detail}>
                  <p className={s.line}>{area.line}</p>
                  <ul aria-label={`${area.name} araçları`} className={s.tools}>
                    {area.tools.map((key) => (
                      <li key={key}>
                        <svg viewBox="0 0 24 24" role="img" aria-label={logos[key].name} fill="currentColor">
                          <path d={logos[key].path} />
                        </svg>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
          <span data-craft-dot aria-hidden className={s.dot} />
        </div>
      </div>
    </section>
  );
}
