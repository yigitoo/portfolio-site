"use client";
import clsx from "clsx";
import { animate, cubicBezier, motion, useIsPresent, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, type Ref } from "react";
import { projects, type Project } from "@/data/projects";
import { CONTACT_LABEL, pages } from "@/data/site";
import { FloodLink } from "./Flood";
import { ThemeIcon, ThemeToggle } from "./ThemeToggle";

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
// Düğme 44px, çizgiler 26px: sola taşan pay çizgileri sayfa kenarıyla hizalar
export const burger = "relative -ml-[9px] size-11 shrink-0 cursor-pointer";
export const mark = "display ml-1.5 flex h-11 items-center px-1 text-lg text-nowrap! max-[380px]:text-base max-[340px]:ml-0 sm:ml-3 sm:text-xl";
export const toggle = "flex size-11 cursor-pointer items-center justify-center transition-transform duration-200 active:scale-90";
export const pill = "ml-1 flex h-11 items-center rounded-full border border-current/40 px-4 font-semibold whitespace-nowrap max-[380px]:px-3 max-[340px]:ml-0 max-[340px]:px-2.5 transition-[border-color,transform] duration-200 hover:border-current active:scale-[0.98] sm:ml-3 sm:px-5";

export const SPRING = { type: "spring", visualDuration: 0.45, bounce: 0 } as const;
const between = (v: number, from: number, to: number) => Math.min(1, Math.max(0, (v - from) / (to - from)));

type LineValues = { cross: MotionValue<number>; lean: MotionValue<number> };

/** Menü düğmesinin iki çizgisi. cross 0'dan 1'e giderken ortada buluşup çarpıya döner, lean üzerine gelince ters yönlere kaydırır. */
export function Lines(values: LineValues) {
  return (
    <>
      <Line {...values} side={-1} />
      <Line {...values} side={1} />
    </>
  );
}

function Line({ cross, lean, side }: LineValues & { side: 1 | -1 }) {
  const y = useTransform(() => side * 4 * (1 - between(cross.get(), 0, 0.55)));
  const x = useTransform(() => side * -3 * lean.get() * (1 - between(cross.get(), 0, 0.55)));
  const rotate = useTransform(() => side * -45 * between(cross.get(), 0.3, 1));
  return <motion.span aria-hidden className="absolute top-[21px] left-[9px] h-0.5 w-[26px] bg-current" style={{ x, y, rotate }} />;
}

const menuPages = [{ label: "Ana sayfa", href: "/" }, ...pages];

/** Bağlantı bulunulan yeri mi gösteriyor: sayfanın kendisi "page", altındaki bir sayfa true */
export const currentOf = (pathname: string, href: string) =>
  pathname === href ? "page" : href !== "/" && pathname.startsWith(`${href}/`) ? true : undefined;

/** Zaten bulunulan sayfaya basılırsa geçiş yerine verilen iş yapılır. Yeni sekme davranışı korunur. */
export const whenHere = (here: boolean, run: () => void) => (e: MouseEvent<HTMLAnchorElement>) => {
  if (!here || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  run();
};

// Sayfalar alt alta ve dev, projeler altlarında akan küçük bir grup. Alçak ekranda iki grup yan yana durur.
const list = "gutter absolute inset-x-0 top-[72px] bottom-[max(1rem,env(safe-area-inset-bottom))] flex flex-col justify-end gap-6 md:bottom-7 [@media(max-height:480px)]:bottom-2 [@media(max-height:480px)]:flex-row [@media(max-height:480px)]:items-end [@media(max-height:480px)]:justify-between";
const pageGroup = "flex flex-col items-start text-[min(15vw,(100svh-16rem)/6.4)] md:text-[min(8.4vw,(100svh-14rem)/6.4)] [@media(max-height:480px)]:text-[11.5svh]";
const row = "display flex min-h-11 items-center overflow-y-clip py-[0.13em] whitespace-nowrap";
const projectGroup = "flex flex-wrap gap-x-5 sm:gap-x-7 lg:gap-x-9 [@media(max-height:480px)]:max-w-[46%]";
const small = "flex h-11 items-center overflow-y-clip font-semibold whitespace-nowrap md:text-lg lg:text-xl";

/** Adların belirme süresi, saniye. Hepsi tek değerden okunur: bu sırada açılan renkli yüzde de aynı yerde dururlar. */
const REVEAL = { delay: 0.25, total: 0.95, step: 0.045, each: 0.55 };
const EASE_OUT = cubicBezier(0.16, 1, 0.3, 1);

function Rise({ reveal, index, className, children }: { reveal: MotionValue<number>; index: number; className?: string; children: ReactNode }) {
  const start = index * REVEAL.step;
  const y = useTransform(reveal, [start, start + REVEAL.each], ["140%", "0%"], { ease: EASE_OUT });
  return <motion.span className={className} style={{ y }}>{children}</motion.span>;
}

type Face = { id: number; project: Project | null; from: Circle };

/** Görünen yüz: zemin, şerit ve adlar tek renkte. Yeni yüz eskisinin üstüne daireyle açılır, yazı rengi tam dairenin kenarında değişir. */
function MenuFace({ id, project, from, marked, settled, reveal, cross, lean, onCovered }: Face & LineValues & { marked?: string; settled: boolean; reveal: MotionValue<number>; onCovered: () => void }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={clsx("absolute inset-0", !project && "bg-[light-dark(var(--ink),var(--paper-2))] text-[light-dark(var(--paper),var(--ink))]")}
      style={project ? { background: project.background ?? project.color, color: project.ink } : undefined}
      initial={id && !reduce ? { clipPath: shut(from) } : false}
      // Yerleşen yüz pencere büyüse de ekranı örter
      animate={{ clipPath: clip(settled ? { ...from, r: 9999 } : from) }}
      transition={{ duration: 0.85, ease: SOFT }}
      onAnimationComplete={onCovered}
    >
      <div className={bar}>
        <span className="flex items-center">
          <span className={burger}><Lines cross={cross} lean={lean} /></span>
          <span className={mark}>yigito</span>
        </span>
        <span className="flex items-center">
          <span className={toggle}><ThemeIcon /></span>
          <span className={pill}>{CONTACT_LABEL}</span>
        </span>
      </div>
      <div className={list}>
        <div className={pageGroup}>
          {menuPages.map((page, i) => (
            <span key={page.href} className={row}>
              <Rise reveal={reveal} index={i}>
                {page.label}
                <i className={clsx("ml-[0.08em] inline-block size-[0.17em] rounded-full bg-dot transition-transform duration-300 ease-(--ease-out)", page.href !== marked && "scale-0")} />
              </Rise>
            </span>
          ))}
        </div>
        <div className={projectGroup}>
          {projects.map((p, i) => (
            <span key={p.slug} className={small}>
              <Rise reveal={reveal} index={menuPages.length + i * 0.5} className={clsx(p === project && "underline decoration-2 underline-offset-[6px]")}>{p.name}</Rise>
            </span>
          ))}
        </div>
      </div>
      {project && (
        <div className="absolute right-(--gutter) bottom-32 hidden w-[24vw] flex-col gap-6 md:flex [@media(max-height:480px)]:hidden">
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

type Props = LineValues & {
  ref: Ref<HTMLDivElement>;
  circle: Circle;
  pathname: string;
  onClose: () => void;
  onLean: (on: boolean) => void;
  travel: (target: string) => (e: MouseEvent<HTMLAnchorElement>) => void;
};

export function Menu({ ref, circle, pathname, cross, lean, onLean, onClose, travel }: Props) {
  const present = useIsPresent();
  const reduce = useReducedMotion();
  const [faces, setFaces] = useState<Face[]>([{ id: 0, project: null, from: circle }]);
  const [pointed, setPointed] = useState<string | null>(null);
  const intent = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(intent.current), []);

  const reveal = useMotionValue(reduce ? REVEAL.total : 0);
  useEffect(() => {
    const run = animate(reveal, REVEAL.total, { delay: REVEAL.delay, duration: REVEAL.total, ease: "linear" });
    return () => run.stop();
  }, [reveal]);

  const flood = (project: Project | null, at: Point) =>
    setFaces((all) => (all.at(-1)!.project === project ? all : [...all, { id: all.at(-1)!.id + 1, project, from: cover(at) }]));

  const hover = (project: Project | null, href: string) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const at = { x: e.clientX, y: e.clientY };
    clearTimeout(intent.current);
    setPointed(href);
    intent.current = setTimeout(() => flood(project, at), INTENT);
  };
  const focus = (project: Project | null, href: string) => (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.matches(":focus-visible")) return;
    const b = e.currentTarget.getBoundingClientRect();
    setPointed(href);
    flood(project, { x: b.x + b.width / 2, y: b.y + b.height / 2 });
  };
  const leave = () => {
    clearTimeout(intent.current);
    setPointed(null);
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
  // Nokta imlecin üstündeki sayfanın, yoksa bulunulan sayfanın sonunda durur
  const marked = pointed ?? menuPages.find(({ href }) => currentOf(pathname, href))?.href;

  return (
    <div
      ref={ref}
      id="site-menusu"
      role="dialog"
      aria-modal="true"
      aria-label="Menü"
      inert={!present}
      onKeyDown={trap}
      className="fixed inset-0 z-[55] overflow-hidden"
    >
      {/* Daire yalnızca görünen yüzleri kırpar. Asıl düğmeler dışında durur: açılış sürerken de basılabilsinler. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        initial={reduce ? { opacity: 0 } : { clipPath: shut(circle) }}
        animate={reduce ? { opacity: 1 } : { clipPath: clip(circle), transition: { duration: 0.75, ease: IN_OUT } }}
        exit={reduce ? { opacity: 0 } : { clipPath: shut(circle), transition: { duration: 0.6, ease: IN_OUT } }}
      >
        {faces.map((f, i) => (
          <MenuFace key={f.id} {...f} marked={marked} settled={i === 0} reveal={reveal} cross={cross} lean={lean} onCovered={() => setFaces((all) => all.filter((x) => x.id >= f.id))} />
        ))}
      </motion.div>

      {/* Asıl bağlantılar: yazısı saydam, yerleşimi yüzlerle aynı. Odak çerçevesi üstteki yüzün renginde. */}
      <div
        className="absolute inset-0 text-transparent [&_:focus-visible]:outline-(--focus)!"
        style={{ "--focus": top?.ink ?? "light-dark(var(--paper), var(--ink))" } as CSSProperties}
      >
        <div className={bar}>
          <div className="flex items-center">
            <button
              type="button"
              data-close
              onClick={onClose}
              onPointerEnter={(e) => e.pointerType === "mouse" && onLean(true)}
              onPointerLeave={() => onLean(false)}
              aria-label="Menüyü kapat"
              className={burger}
            />
            <a href="/" onClick={travel("")} aria-label="yigito, ana sayfa" className={mark}>yigito</a>
          </div>
          <div className="flex items-center">
            <ThemeToggle className={toggle} />
            <FloodLink href="/iletisim" color="var(--paper)" onClick={whenHere(pathname === "/iletisim", onClose)} className={clsx(pill, "border-transparent!")}>
              {CONTACT_LABEL}
            </FloodLink>
          </div>
        </div>
        <div className={list}>
          <ul aria-label="Sayfalar" className={pageGroup}>
            {menuPages.map(({ label, href }) => (
              <li key={href}>
                <FloodLink
                  href={href}
                  color="var(--paper)"
                  aria-current={currentOf(pathname, href)}
                  onPointerEnter={hover(null, href)}
                  onPointerLeave={leave}
                  onFocus={focus(null, href)}
                  onBlur={leave}
                  onClick={href === "/" ? travel("") : whenHere(href === pathname, onClose)}
                  className={row}
                >
                  {label}
                </FloodLink>
              </li>
            ))}
          </ul>
          <ul aria-label="Projeler" className={projectGroup}>
            {projects.map((p) => {
              const href = `/projeler/${p.slug}`;
              return (
                <li key={p.slug}>
                  <FloodLink
                    href={href}
                    color={p.color}
                    aria-current={currentOf(pathname, href)}
                    onPointerEnter={hover(p, href)}
                    onPointerLeave={leave}
                    onFocus={focus(p, href)}
                    onBlur={leave}
                    onClick={whenHere(href === pathname, onClose)}
                    className={small}
                  >
                    {p.name}
                  </FloodLink>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
