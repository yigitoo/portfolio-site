"use client";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, type ComponentProps, type MouseEvent } from "react";
import { gsap } from "@/lib/gsap";
import { getLenis } from "./SmoothScroll";

type Go = (href: string, color: string, at?: { x: number; y: number }) => void;
const FloodContext = createContext<Go>(() => {});
export const useFlood = () => useContext(FloodContext);

/** Sayfa geçişi: tıklanan yerden büyüyen nokta ekranı hedef rengine boyar, yeni sayfa altından açılır. */
export function FloodProvider({ children }: { children: React.ReactNode }) {
  const dot = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const router = useRouter();
  const pathname = usePathname();

  const go = useCallback<Go>(
    (href, color, at) => {
      const [path] = href.split("#");
      if (busy.current || path === pathname) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || !dot.current) return router.push(href);
      busy.current = true;
      getLenis()?.stop();
      const x = at?.x ?? innerWidth / 2;
      const y = at?.y ?? innerHeight / 2;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 8;
      gsap.set(dot.current, { backgroundColor: color, autoAlpha: 1, clipPath: `circle(0px at ${x}px ${y}px)` });
      gsap.to(dot.current, {
        clipPath: `circle(${r}px at ${x}px ${y}px)`,
        duration: 0.75,
        ease: "inOut",
        onComplete: () => router.push(href),
      });
      // Rota yüklenemezse perde ekranda kalmasın
      gsap.delayedCall(6, () => busy.current && release());
    },
    [pathname, router],
  );

  const release = () => {
    if (!busy.current || !dot.current) return;
    busy.current = false;
    getLenis()?.start();
    gsap.to(dot.current, { autoAlpha: 0, duration: 0.45, ease: "none" });
  };

  useEffect(() => {
    if (!busy.current) return;
    if (!location.hash) {
      window.scrollTo(0, 0);
      getLenis()?.scrollTo(0, { immediate: true, force: true });
    }
    const id = setTimeout(release, 120);
    return () => clearTimeout(id);
  }, [pathname]);

  return (
    <FloodContext.Provider value={go}>
      {children}
      <div ref={dot} aria-hidden className="pointer-events-none invisible fixed inset-0 z-[90]" />
    </FloodContext.Provider>
  );
}

/** Flood geçişli bağlantı. Yeni sekme, orta tık ve klavye davranışı korunur. */
export function FloodLink({ href, color, onClick, ...rest }: ComponentProps<"a"> & { href: string; color: string }) {
  const go = useFlood();
  const router = useRouter();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const b = e.currentTarget.getBoundingClientRect();
    const keyboard = e.detail === 0;
    go(href, color, keyboard ? { x: b.x + b.width / 2, y: b.y + b.height / 2 } : { x: e.clientX, y: e.clientY });
  };
  return <a href={href} onClick={handle} onPointerEnter={() => router.prefetch(href)} {...rest} />;
}
