"use client";
import { useRef, type ComponentType, type CSSProperties } from "react";
import { AieScene } from "@/components/scenes/aie";
import { FeasmScene } from "@/components/scenes/feasm";
import { GiotScene } from "@/components/scenes/giot";
import { LeashScene } from "@/components/scenes/leash";
import { MentiqoScene } from "@/components/scenes/mentiqo";
import type { SceneHandle, SceneProps } from "@/components/scenes/types";
import { WbhScene } from "@/components/scenes/wbh";
import { projects, type Slug } from "@/data/projects";
import { ProjectCaption } from "./stage/ProjectCaption";
import { restAt, TOTAL } from "./stage/schedule";
import css from "./stage/stage.module.css";
import { useStageTimeline } from "./stage/useStageTimeline";

const SCENES: Record<Slug, ComponentType<SceneProps>> = {
  leash: LeashScene,
  aie: AieScene,
  wbh: WbhScene,
  feasm: FeasmScene,
  giot: GiotScene,
  mentiqo: MentiqoScene,
};
const vars = (v: Record<`--${string}`, number>) => v as CSSProperties;

/**
 * Projeler sahnesi: yapışkan tek ekran, üst üste altı pano. Her panonun rengi bir öncekinin logosundaki
 * daireden doğar; son daire sahnenin kendisini açar ve altındaki bölümü gösterir. Bağlantı hedefleri: #projeler ve #leash gibi proje adları.
 */
export function Stage() {
  const section = useRef<HTMLElement>(null);
  const a = useRef<SceneHandle>(null);
  const b = useRef<SceneHandle>(null);
  const c = useRef<SceneHandle>(null);
  const d = useRef<SceneHandle>(null);
  const e = useRef<SceneHandle>(null);
  const f = useRef<SceneHandle>(null);
  const handles = [a, b, c, d, e, f];
  const { jump, settle } = useStageTimeline(section, handles);

  return (
    <section
      ref={section}
      id="projeler"
      aria-labelledby="projeler-baslik"
      className={css.section}
      style={vars({ "--length": TOTAL, "--first": restAt(0) })}
    >
      <h2 id="projeler-baslik" className="sr-only">Projeler</h2>
      {projects.map((p, i) => (
        <span key={p.slug} id={p.slug} aria-hidden className={css.anchor} style={vars({ "--index": i, "--rest": restAt(i) })} />
      ))}

      <div data-frame className={css.frame}>
        {projects.map((p, i) => {
          const Scene = SCENES[p.slug];
          return (
            <article key={p.slug} data-panel className={css.panel} style={{ background: p.color, color: p.ink }}>
              <div data-content className={css.content}>
                <div data-scene className="absolute inset-0 grid place-items-center pb-[8svh]"><Scene ref={handles[i]} /></div>
                <ProjectCaption project={p} onLinkFocus={() => settle(i)} />
              </div>
            </article>
          );
        })}
        <div data-cover aria-hidden className={`${css.moving} invisible absolute inset-0`} />

        <nav aria-label="Projeler arasında geçiş" className={`${css.moving} ${css.index}`}>
          <ul className="gutter flex h-full flex-col items-end justify-center">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <button type="button" aria-label={p.name} onClick={() => jump(i)} className="group pointer-events-auto flex size-11 cursor-pointer items-center justify-end">
                  <span data-tick className="block h-9 w-0.5 transition-[background-color] duration-200">
                    <span className="block size-full origin-right bg-inherit transition-transform duration-200 ease-(--ease-out) group-hover:scale-x-[2.5]" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
