"use client";
import clsx from "clsx";
import { animate, AnimatePresence, useMotionValue, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { CONTACT_LABEL, pages } from "@/data/site";
import { FloodLink, middle, useTravel } from "./Flood";
import { bar, burger, cover, currentOf, Lines, mark, Menu, pill, SPRING, toggle, whenHere, type Circle } from "./Menu";
import { getLenis, scrollToTarget } from "./SmoothScroll";
import { ThemeToggle } from "./ThemeToggle";

const CONTACT = "/iletisim";
// İletişim zaten düğmede durur, yazılı bağlantılarda yinelenmez
const inline = pages.filter(({ href }) => href !== CONTACT);
const link =
  "relative flex h-11 items-center font-semibold after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-(--ease-out) hover:after:scale-x-100 aria-[current]:after:scale-x-100";
const NEEDS_JS = "[@media(scripting:none)]:hidden";
const toTop = () => scrollToTarget(0);

/** Sabit üst şerit. Renkli panoların üstündeki yazı rengi navInk.ts içindeki setNavInk ile verilir. */
export function Nav() {
  const pathname = usePathname();
  const go = useTravel();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const [circle, setCircle] = useState<Circle>({ x: 0, y: 0, r: 0 });
  // Menü açıldığı sayfaya bağlıdır: rota değişince perde altında kendiliğinden kapanır
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  const open = openOn === pathname;
  // İki çizginin hali tek yerde durur: sayfadaki düğme ve menüdeki kopyası hep aynı karede
  const cross = useMotionValue(0);
  const lean = useMotionValue(0);
  const reduce = useReducedMotion();
  const onLean = (on: boolean) => reduce || animate(lean, on ? 1 : 0, SPRING);

  const measure = () => setCircle(cover(middle(trigger.current!)));
  const show = () => {
    measure();
    setOpenOn(pathname);
  };
  const close = () => {
    measure();
    setOpenOn(null);
  };

  // Açıkken: sayfa kilitli, arkadaki her şey etkisiz, Escape kapatır, kapanınca odak düğmeye döner
  useEffect(() => {
    if (!open) return;
    const menu = dialog.current!;
    const root = document.documentElement;
    const button = trigger.current!;
    const behind = [...document.body.children].filter((el): el is HTMLElement => el instanceof HTMLElement && !el.contains(menu) && !el.inert);
    behind.forEach((el) => (el.inert = true));
    const lenis = getLenis();
    if (lenis) lenis.stop();
    else root.style.overflow = "hidden";
    menu.querySelector<HTMLElement>("[data-close]")?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", measure);
      behind.forEach((el) => (el.inert = false));
      root.style.overflow = "";
      getLenis()?.start();
      if (location.pathname === openOn) button.focus({ preventScroll: true });
      // Başka sayfaya geçildiyse unutulur, yoksa geri dönünce menü kendiliğinden açılırdı
      else setOpenOn(null);
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (reduce) cross.jump(open ? 1 : 0);
    else animate(cross, open ? 1 : 0, SPRING);
  }, [open, reduce, cross]);
  // Menü geçiş perdesinin altında kapandıysa çizgiler de orada yerine döner
  useEffect(() => cross.jump(0), [pathname, round, cross]);

  const travel = (target: string) => (e: MouseEvent<HTMLAnchorElement>) =>
    go(e, target, {
      cover: open,
      onCovered: () => {
        setOpenOn(null);
        setRound((n) => n + 1);
      },
    });

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Kâğıt zeminli bölümlerde yazılar şeridin altından geçerken adla çakışmaz. Renkli zemin gelince beklemeden kalkar: üstünde koyu şerit kalmasın. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-paper from-75% to-transparent transition-opacity duration-200 [:is([data-nav-ink],[data-flood-ink])_&]:opacity-0 [:is([data-nav-ink],[data-flood-ink])_&]:duration-0" />
        <nav aria-label="Ana menü" className={clsx(bar, "relative")}>
          <div className="flex items-center text-(--flood-ink-start,var(--nav-ink-start,var(--ink))) transition-colors duration-200">
            <button
              ref={trigger}
              type="button"
              onClick={show}
              onPointerEnter={(e) => e.pointerType === "mouse" && onLean(true)}
              onPointerLeave={() => onLean(false)}
              aria-label="Menüyü aç"
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls={open ? "site-menusu" : undefined}
              className={clsx(burger, NEEDS_JS)}
            >
              <Lines cross={cross} lean={lean} />
            </button>
            <a href="/" onClick={travel("")} aria-label="yigito, ana sayfa" className={mark}>
              yigito
            </a>
          </div>
          <div className="flex items-center text-(--flood-ink-end,var(--nav-ink-end,var(--ink))) transition-colors duration-200">
            {/* navInk.ts "middle" ucunu da verirse bağlantılar kendi yerlerine göre renk değiştirir, yoksa sağ uçla birlikte */}
            <ul className="mr-5 hidden items-center gap-7 text-(--flood-ink-middle,var(--nav-ink-middle,var(--nav-ink-end,var(--ink)))) transition-colors duration-200 lg:flex">
              {inline.map(({ label, href }) => (
                <li key={href}>
                  <FloodLink href={href} aria-current={currentOf(pathname, href)} onClick={whenHere(pathname === href, toTop)} className={link}>
                    {label}
                  </FloodLink>
                </li>
              ))}
            </ul>
            <ThemeToggle className={clsx(toggle, NEEDS_JS)} />
            <FloodLink href={CONTACT} aria-current={currentOf(pathname, CONTACT)} onClick={whenHere(pathname === CONTACT, toTop)} className={pill}>
              {CONTACT_LABEL}
            </FloodLink>
          </div>
        </nav>
      </header>
      <AnimatePresence key={`${pathname}-${round}`} custom={circle}>
        {open && <Menu key="menu" ref={dialog} circle={circle} pathname={pathname} cross={cross} lean={lean} onLean={onLean} onClose={close} travel={travel} />}
      </AnimatePresence>
    </>
  );
}
