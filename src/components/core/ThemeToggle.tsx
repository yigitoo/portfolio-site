"use client";
import { Moon, Sun } from "@phosphor-icons/react";
import type { MouseEvent } from "react";

const REVEAL = { duration: 650, easing: "cubic-bezier(0.76, 0, 0.24, 1)" };

function applyTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Depolama kapalıysa seçim bu sayfada geçerli kalır
  }
}

export function ThemeIcon() {
  return (
    <>
      <Moon aria-hidden weight="bold" className="size-5 [[data-theme=dark]_&]:hidden" />
      <Sun aria-hidden weight="bold" className="hidden size-5 [[data-theme=dark]_&]:block" />
    </>
  );
}

/** Yeni tema düğmenin ortasından açılan bir daireyle gelir. */
export function ThemeToggle({ className }: { className?: string }) {
  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !document.startViewTransition) return applyTheme();

    const b = e.currentTarget.getBoundingClientRect();
    const x = b.x + b.width / 2;
    const y = b.y + b.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    // Dairenin içi baştan yeni renklerinde olsun: öğelerin kendi renk geçişleri bu sırada susar
    const still = document.createElement("style");
    still.textContent = "*,*::before,*::after{transition:none!important}";

    const change = document.startViewTransition(() => {
      document.head.append(still);
      applyTheme();
    });
    change.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { ...REVEAL, pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
    change.finished.finally(() => still.remove());
  };

  return (
    <button type="button" onClick={toggle} aria-label="Açık ve koyu tema arasında geçiş yap" className={className}>
      <ThemeIcon />
    </button>
  );
}
