import { ArrowRight } from "@phosphor-icons/react";
import type { MouseEvent } from "react";
import type { Project } from "@/data/projects";
import css from "./stage.module.css";

type Props = { project: Project; onOpen: (e: MouseEvent<HTMLAnchorElement>) => void; onLinkFocus: () => void; onLinkHover: () => void };

/** Her panoda aynı yerde duran ad, cümle ve bağlantı. Maskenin iç payı Ğ, İ, Ş işaretlerini ve kuyrukları korur. */
export function ProjectCaption({ project, onOpen, onLinkFocus, onLinkHover }: Props) {
  return (
    <div
      data-pull
      className="gutter absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col items-start gap-x-10 gap-y-4 md:bottom-10 md:flex-row md:items-end md:justify-between"
    >
      <div className="min-w-0 pr-12 md:pr-0">
        <div className="-my-[0.15em] overflow-clip py-[0.15em] text-[clamp(2rem,min(5vw,9svh),4.5rem)]">
          <h3 data-line className="display">{project.name}</h3>
        </div>
        <div className="mt-2 overflow-clip md:mt-3">
          <p data-line className="text-pretty md:text-xl">{project.line}</p>
        </div>
      </div>
      <div data-cta className="shrink-0">
        {/* Hem bağlantı hem tutamak: çekildikçe ok ilerler, düğme peşinden uzar */}
        <a
          href={`/projeler/${project.slug}`}
          draggable={false}
          aria-label={`${project.name}: Projeyi incele`}
          onClick={onOpen}
          onFocus={onLinkFocus}
          onPointerEnter={onLinkHover}
          className="group relative isolate flex h-12 items-center gap-2.5 rounded-full px-6 font-semibold whitespace-nowrap transition-transform duration-200 ease-(--ease-out) active:scale-[0.98]"
          style={{ color: project.color, outlineColor: project.ink }}
        >
          <span aria-hidden className={css.pill} style={{ background: project.ink }} />
          Projeyi incele
          <span aria-hidden className={css.arrow}>
            <ArrowRight weight="bold" className="transition-transform duration-200 ease-(--ease-out) group-hover:translate-x-1" />
          </span>
        </a>
      </div>
    </div>
  );
}
