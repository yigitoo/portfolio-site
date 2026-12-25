"use client";
import { useRef, type CSSProperties } from "react";
import { Illustration } from "@/components/illustrations/Illustration";
import { services } from "@/data/site";
import s from "./craft/craft.module.css";
import { FIRST, HOLE, LENGTH } from "./craft/schedule";
import { useCraftMotion } from "./craft/useCraftMotion";
import { TAIL } from "./stage/schedule";

/** Beş alan, beş dev kelime ve tek çizim: odaktaki satır genişler, çizimin parçaları onun sahnesini kurar. */
export function Craft() {
  const root = useRef<HTMLElement>(null);
  useCraftMotion(root);

  return (
    <section
      ref={root}
      id="neler-yapiyorum"
      aria-labelledby="craft-title"
      className={s.section}
      style={{ "--hole": HOLE, "--tail": TAIL * 100, "--first": FIRST, "--length": LENGTH, "--rows": services.length } as CSSProperties}
    >
      <div className={`${s.panel} gutter`}>
        <h2 id="craft-title" className={s.title}>
          Neler yapıyoruz
        </h2>
        <div data-stack className={s.stack}>
          <ul className={s.rows}>
            {services.map(({ name, line }, i) => (
              <li key={name} data-row className={s.row} style={{ "--open": i ? 0 : 1, "--above": i ? 1 : 0 } as CSSProperties}>
                <h3 className={s.word}>
                  <span data-word>{name}</span>
                </h3>
                <p className={s.line}>{line}</p>
                <Illustration scene={i} className={s.still} />
              </li>
            ))}
          </ul>
          <div data-live className={s.live}>
            <Illustration scene={0} dot={false} />
          </div>
          <span data-craft-dot aria-hidden className={s.dot} />
        </div>
      </div>
    </section>
  );
}
