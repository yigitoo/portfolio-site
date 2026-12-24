"use client";
import clsx from "clsx";
import { motion, useIsPresent, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type MouseEvent, type PointerEvent, type Ref } from "react";
import { projects, type Project } from "@/data/projects";
import { CONTACT_LABEL } from "@/data/site";
import { FloodLink } from "./Flood";

export type Circle = { x: number; y: number; r: number };
type Point = { x: number; y: number };

/** Verilen noktadan bütün ekranı örten daire */
export const cover = ({ x, y }: Point): Circle => ({ x, y, r: Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 4 });
const clip = ({ x, y, r }: Circle) => `circle(${r}px at ${x}px ${y}px)`;
const shut = (c: Circle) => clip({ ...c, r: 0 });

const IN_OUT = [0.76, 0, 0.24, 1] as const;
const SOFT = [0.45, 0, 0.15, 1] as const;
/** İmleç bir adın üstünde bu kadar durmadan zemin değişmez: listeden geçerken renkler peş peşe parlamaz */
const INTENT = 110;

// Üst şerit iki yerde, birebir aynı ölçüde çizilir: sayfada ve menünün içinde
export const bar = "gutter flex h-[72px] items-center justify-between";
export const mark = "display -ml-1 flex h-11 items-center px-1 text-lg text-nowrap! max-[380px]:text-base sm:text-xl";
export const item = "flex h-11 items-center px-2 font-semibold whitespace-nowrap sm:px-3";
export const pill = "ml-1 flex h-11 items-center rounded-full border border-current/40 px-4 font-semibold whitespace-nowrap max-[380px]:ml-0 max-[380px]:px-3 transition-[border-color,transform] duration-200 hover:border-current active:scale-[0.98] sm:px-5";

/** "Projeler" ve "Kapat" aynı kutuda durur, yazı değişince şerit kaymaz */
export function MenuLabel({ open }: { open?: boolean }) {
  return (
    <span className="grid justify-items-end">
      <span className={clsx("col-start-1 row-start-1", open && "invisible")}>Projeler</span>
      <span className={clsx("col-start-1 row-start-1", !open && "invisible")}>Kapat</span>
    </span>
  );
}

const list = "gutter absolute inset-x-0 top-[72px] bottom-[max(1.25rem,env(safe-area-inset-bottom))] flex flex-col justify-end md:bottom-8";
const row = "display flex min-h-11 max-w-full items-center self-start py-[0.2em] text-[min(9.4vw,6.4svh)] md:py-[0.13em] md:text-[min(5.6vw,10.5svh)]";

type Face = { id: number; project: Project | null; from: Circle };

/** Görünen yüz: zemin, şerit ve adlar tek renkte. Yeni yüz eskisinin üstüne daireyle açılır, yazı rengi tam dairenin kenarında değişir. */
function MenuFace({ project, from, settled, onCovered }: Omit<Face, "id"> & { settled: boolean; onCovered: () => void }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className={clsx("pointer-events-none absolute inset-0", !project && "bg-[light-dark(var(--ink),var(--paper-2))] text-[light-dark(var(--paper),var(--ink))]")}
      style={project ? { background: project.background ?? project.color, color: project.ink } : undefined}
      initial={project && !reduce ? { clipPath: shut(from) } : false}
      // Yerleşen yüz pencere büyüse de ekranı örter
      animate={{ clipPath: clip(settled ? { ...from, r: 9999 } : from) }}
      transition={{ duration: 0.85, ease: SOFT }}
      onAnimationComplete={onCovered}
    >
      <div className={bar}>
        <span className={mark}>yiğit gümüş</span>
        <span className="flex items-center">
          <span className={item}><MenuLabel open /></span>
          <span className={pill}>{CONTACT_LABEL}</span>
        </span>
      </div>
      <div className={list}>
        {projects.map((p) => (
          <span key={p.slug} className={clsx(row, p === project && "underline decoration-[0.07em] underline-offset-[0.14em]")}>{p.name}</span>
        ))}
      </div>
      {project && (
        <div className="absolute right-(--gutter) bottom-10 hidden w-[24vw] flex-col gap-6 md:flex">
          <span
            className="h-[min(34svh,24vw)] w-full bg-current"
            style={{ mask: `url("/logos/${project.slug}.svg") left bottom / contain no-repeat` }}
          />
          <span className="min-h-[2lh] text-lg leading-snug text-pretty">{project.line}</span>
        </div>
      )}
    </motion.div>
  );
}

type Props = {
  ref: Ref<HTMLDivElement>;
  circle: Circle;
  pathname: string;
  onClose: () => void;
  onHome: (e: MouseEvent<HTMLAnchorElement>) => void;
  onContact: (e: MouseEvent<HTMLAnchorElement>) => void;
};

export function Menu({ ref, circle, pathname, onClose, onHome, onContact }: Props) {
  const present = useIsPresent();
  const reduce = useReducedMotion();
  const [faces, setFaces] = useState<Face[]>([{ id: 0, project: null, from: circle }]);
  const intent = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(intent.current), []);

  const flood = (project: Project, at: Point) =>
    setFaces((all) => (all.at(-1)!.project === project ? all : [...all, { id: all.at(-1)!.id + 1, project, from: cover(at) }]));

  const hover = (project: Project) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const at = { x: e.clientX, y: e.clientY };
    clearTimeout(intent.current);
    intent.current = setTimeout(() => flood(project, at), INTENT);
  };
  const focus = (project: Project) => (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.matches(":focus-visible")) return;
    const b = e.currentTarget.getBoundingClientRect();
    flood(project, { x: b.x + b.width / 2, y: b.y + b.height / 2 });
  };

  const trap = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== "Tab") return;
    const stops = e.currentTarget.querySelectorAll<HTMLElement>("a, button");
    const edge = e.shiftKey ? stops[0] : stops[stops.length - 1];
    if (document.activeElement !== edge) return;
    e.preventDefault();
    stops[e.shiftKey ? stops.length - 1 : 0].focus();
  };

  const top = faces.at(-1)!.project;

  return (
    <motion.div
      ref={ref}
      id="proje-menusu"
      role="dialog"
      aria-modal="true"
      aria-label="Projeler"
      inert={!present}
      onKeyDown={trap}
      className="fixed inset-0 z-[55] overflow-hidden"
      variants={{ shut, open: clip }}
      custom={circle}
      initial={reduce ? { opacity: 0 } : { clipPath: shut(circle) }}
      animate={reduce ? { opacity: 1 } : { clipPath: clip(circle), transition: { duration: 0.75, ease: IN_OUT } }}
      exit={reduce ? { opacity: 0 } : { clipPath: shut(circle), transition: { duration: 0.6, ease: IN_OUT } }}
    >
      {faces.map((f, i) => (
        <MenuFace key={f.id} {...f} settled={i === 0} onCovered={() => setFaces((all) => all.filter((x) => x.id >= f.id))} />
      ))}

      {/* Asıl bağlantılar: yazısı saydam, yerleşimi yüzlerle aynı. Odak çerçevesi üstteki yüzün renginde. */}
      <div
        className="absolute inset-0 text-transparent [&_:focus-visible]:outline-(--focus)!"
        style={{ "--focus": top?.ink ?? "light-dark(var(--paper), var(--ink))" } as CSSProperties}
      >
        <div className={bar}>
          <a href="/" onClick={onHome} aria-label="Yiğit Gümüş, ana sayfa" className={mark}>yiğit gümüş</a>
          <div className="flex items-center">
            <button type="button" data-close onClick={onClose} aria-label="Kapat" className={clsx(item, "cursor-pointer")}><MenuLabel open /></button>
            <a href="/#iletisim" onClick={onContact} className={clsx(pill, "border-transparent!")}>{CONTACT_LABEL}</a>
          </div>
        </div>
        <ul className={list}>
          {projects.map((p) => {
            const href = `/projeler/${p.slug}`;
            const here = href === pathname;
            return (
              <li key={p.slug} className="contents">
                <FloodLink
                  href={href}
                  color={p.color}
                  aria-current={here ? "page" : undefined}
                  onPointerEnter={hover(p)}
                  onPointerLeave={() => clearTimeout(intent.current)}
                  onFocus={focus(p)}
                  onClick={(e) => {
                    if (!here || e.metaKey || e.ctrlKey || e.shiftKey) return;
                    e.preventDefault();
                    onClose();
                  }}
                  className={row}
                >
                  {p.name}
                </FloodLink>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.div>
  );
}
