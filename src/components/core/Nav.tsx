"use client";
import clsx from "clsx";
import { AnimatePresence } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { CONTACT_LABEL } from "@/data/site";
import { middle, useTravel } from "./Flood";
import { bar, cover, item, mark, Menu, MenuLabel, pill, type Circle } from "./Menu";
import { getLenis } from "./SmoothScroll";
import { ThemeToggle } from "./ThemeToggle";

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

  const travel = (target: "#iletisim" | "") => (e: MouseEvent<HTMLAnchorElement>) =>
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
        {/* Kâğıt zeminli bölümlerde yazılar şeridin altından geçerken adla çakışmaz */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-paper from-75% to-transparent transition-opacity duration-200 [[data-panel-ink]_&]:opacity-0" />
        <nav aria-label="Ana menü" className={clsx(bar, "relative")}>
          <a
            href="/"
            onClick={travel("")}
            aria-label="Yiğit Gümüş, ana sayfa"
            className={clsx(mark, "text-(--nav-ink-start,var(--ink)) transition-colors duration-200")}
          >
            yiğit gümüş
          </a>
          <div className="flex items-center text-(--nav-ink-end,var(--ink)) transition-colors duration-200">
            <ThemeToggle className="flex size-11 cursor-pointer items-center justify-center transition-transform duration-200 active:scale-90" />
            <button
              ref={trigger}
              type="button"
              onClick={show}
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls={open ? "proje-menusu" : undefined}
              className={clsx(item, "cursor-pointer decoration-2 underline-offset-[6px] hover:underline")}
            >
              <MenuLabel />
            </button>
            <a href="/#iletisim" onClick={travel("#iletisim")} className={pill}>
              {CONTACT_LABEL}
            </a>
          </div>
        </nav>
      </header>
      <AnimatePresence key={`${pathname}-${round}`} custom={circle}>
        {open && <Menu key="menu" ref={dialog} circle={circle} pathname={pathname} onClose={close} onHome={travel("")} onContact={travel("#iletisim")} />}
      </AnimatePresence>
    </>
  );
}
