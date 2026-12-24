import Image from "next/image";
import type { CSSProperties } from "react";
import { moodboards, type Tile } from "@/data/moodboards";
import type { Project } from "@/data/projects";
import css from "./stage.module.css";

/** Panodaki toplanmış logoyu yana çekilen sayfaya bir kez kopyalar; maske adları çakışmasın diye yenilenir. */
export function copyMark(panel: HTMLElement) {
  const slot = panel.querySelector("[data-mark]")!;
  if (slot.childElementCount) return;
  const svg = panel.querySelector("[data-scene] > svg")!;
  slot.innerHTML = svg.outerHTML.replace(/( id="|url\((?:&quot;|")?#)/g, "$1kopya");
}

const ratio = (value: number) => ({ "--ratio": value }) as CSSProperties;
const tilesOf = ({ slug, shots }: Project): Tile[] => (moodboards[slug] ?? shots ?? []).slice(0, 2);

/**
 * Pano sola çekildikçe sağdan gelen açılış: önce projenin görselleri, sonra proje sayfasının başı.
 * Zemini yoktur, panonunkinde yürür; logo, ad ve cümle components/case/Poster ile aynı yerdedir.
 */
export function Sheet({ project }: { project: Project }) {
  const tiles = tilesOf(project);
  return (
    <div data-pull data-sheet aria-hidden className={css.sheet}>
      <div className={css.board}>
        {tiles.map(({ src, width, height }) => (
          <div key={src} className={css.tile} style={ratio(width / height)}>
            <Image src={src} alt="" fill sizes="(min-width: 768px) 46vw, 78vw" draggable={false} />
          </div>
        ))}
        {tiles.length === 0 && (
          <div className={`${css.tile} flex items-end p-6 md:p-10`} style={{ background: project.ink, color: project.color, ...ratio(0.8) }}>
            <p className="display text-[clamp(2.25rem,min(11vw,11svh),6rem)]">{project.name}</p>
          </div>
        )}
      </div>
      <div className={css.landing}>
        <div data-mark className="absolute inset-0 grid place-items-center pb-[8svh]" />
        <div className="gutter absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] md:bottom-10">
          <p className="display text-[clamp(2rem,min(5vw,9svh),4.5rem)]">{project.name}</p>
          <p className="mt-2 text-pretty md:mt-3 md:text-xl">{project.line}</p>
        </div>
      </div>
    </div>
  );
}
