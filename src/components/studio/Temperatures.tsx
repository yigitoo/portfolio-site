"use client";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { FloodLink } from "@/components/core/Flood";
import { services } from "@/data/site";
import { fields } from "./fields";
import s from "./temperatures.module.css";
import { useHeat } from "./useHeat";

/** Kelimenin em cinsinden genişliği: her hizmet adı sayfanın enini doldursun diye */
const widths: Record<string, number> = { Ürün: 2.62, Marka: 3.42, Web: 2.49, Mobil: 2.9, Altyapı: 3.72 };
const ids = ["urun", "marka", "web", "mobil", "altyapi"];

/** Her hizmetin bir sıcaklığı var. Kelimenin noktası bir sonraki sıcaklıktadır; büyüyüp ekranı ısıtır. */
export function Temperatures() {
  const root = useRef<HTMLDivElement>(null);
  useHeat(root);

  return (
    <div ref={root}>
      <Room index={0}>
        <h1 className={`display ${s.title}`}>
          Fikirden sunucuya, hepsi aynı <Ended>masada</Ended>
        </h1>
        <ul className={s.index}>
          {services.map(({ name }, i) => (
            <li key={name}>
              <FloodLink href={`/hizmetler#${ids[i]}`} color={fields[i + 1].color} className={s.jump}>
                {name}
              </FloodLink>
            </li>
          ))}
        </ul>
      </Room>
      {services.map(({ name, line, items }, i) => (
        <Room key={name} index={i + 1} id={ids[i]}>
          <div className={s.detail}>
            <p className={s.line}>{line}</p>
            <ul className={s.items}>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <h2 data-word className={`display ${s.word}`} style={{ "--em": widths[name] ?? 4.5 } as CSSProperties}>
            <Ended>{name}</Ended>
          </h2>
        </Room>
      ))}
    </div>
  );
}

const Ended = ({ children }: { children: ReactNode }) => (
  <span className="whitespace-nowrap">
    {children}
    <i data-spark aria-hidden className={s.spark} />
  </span>
);

function Room({ index, id, children }: { index: number; id?: string; children: ReactNode }) {
  const { color, ink } = fields[index];
  // Sonuncunun ardından sayfa kâğıda döner
  const next = fields[index + 1]?.color ?? "var(--paper)";
  return (
    <section data-room id={id} className={s.room} style={{ "--field": color, "--next": next, color: ink } as CSSProperties}>
      <div data-panel className={`gutter ${s.panel}`}>
        {children}
        <span data-bloom aria-hidden className={s.bloom} />
      </div>
    </section>
  );
}
