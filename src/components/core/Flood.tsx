"use client";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, type ComponentProps, type MouseEvent } from "react";
import { gsap } from "@/lib/gsap";
import { navPoints, setFloodInk } from "./navInk";
import { getLenis, scrollToTarget } from "./SmoothScroll";

type Point = { x: number; y: number };
type Veil = {
  /** Perdenin rengi ve üstünden geçtiği menünün yazısı. Verilmezse sayfalar arasındaki ortak ton. */
  color?: string;
  ink?: string;
  at?: Point;
};
/** onCovered yalnızca aynı sayfadaki bir yere gidilirken, ekran tamamen örtüldüğünde çağrılır */
type Go = (href: string, veil?: Veil & { onCovered?: () => void }) => void;
/** Bu kadar ekrandan yakın yere kaydırılır, uzağa perdeyle gidilir */
const NEAR = 1.5;

const FloodContext = createContext<Go>(() => {});
export const useFlood = () => useContext(FloodContext);

/** Ekranı şu an dolduran parçayı elden bırakmadan sayfa değiştirir: kopyası yeni sayfa altına yerleşene dek yerinde durur */
type HandOver = (href: string, screen: HTMLElement) => void;
const HandOverContext = createContext<HandOver>(() => {});
export const useHandOver = () => useContext(HandOverContext);

/** Sayfa geçişi: tıklanan yerden büyüyen nokta ekranı hedef rengine boyar, yeni sayfa altından açılır. */
export function FloodProvider({ children }: { children: React.ReactNode }) {
  const dot = useRef<HTMLDivElement>(null);
  const held = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const rescue = useRef<gsap.core.Tween>(null);
  const router = useRouter();
  const pathname = usePathname();

  const flood = useCallback(({ color = "var(--veil)", ink = "var(--ink)", at }: Veil, land: () => void) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !dot.current) return land();
    busy.current = true;
    getLenis()?.stop();
    const x = at?.x ?? innerWidth / 2;
    const y = at?.y ?? innerHeight / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 8;
    // Menü şeridi geçiş boyunca yerinde durur; yazısı perdenin kenarı üstünden geçtiği anda renk değiştirir
    const nav = navPoints(innerWidth);
    const tint = (radius: number) =>
      nav.forEach(([side, p]) => setFloodInk(Math.hypot(p.x - x, p.y - y) < radius ? ink : `var(--nav-ink-${side}, var(--ink))`, side));
    tint(0);
    gsap.killTweensOf(dot.current);
    gsap.set(dot.current, {
      backgroundColor: color,
      autoAlpha: 1,
      clipPath: `circle(0px at ${x}px ${y}px)`,
      // Açık menünün üstünü de örter
      zIndex: document.getElementById("site-menusu") ? 90 : 45,
    });
    const grow = gsap.to(dot.current, {
      clipPath: `circle(${r}px at ${x}px ${y}px)`,
      duration: 0.75,
      ease: "inOut",
      onUpdate: () => tint(r * grow.ratio),
      onComplete: land,
    });
    // Rota yüklenemezse perde ekranda kalmasın
    rescue.current = gsap.delayedCall(6, release);
  }, []);

  const go = useCallback<Go>(
    (href, { onCovered, ...veil } = {}) => {
      const [path, hash] = href.split("#");
      const here = path === pathname;
      if (busy.current || (here && hash === undefined && pathname !== "/")) return;
      const land = () => {
        if (!here) return router.push(href);
        onCovered?.();
        getLenis()?.start();
        const el = hash ? document.getElementById(hash) : null;
        if (el) el.scrollIntoView({ behavior: "instant" });
        else window.scrollTo(0, 0);
        // Adreste eski bir çapa kalırsa yenileme ziyaretçiyi oraya geri çeker
        history.replaceState(history.state, "", path);
        setTimeout(release, 150);
      };
      flood(veil, land);
    },
    [pathname, router, flood],
  );

  const handOver = useCallback<HandOver>(
    (href, screen) => {
      if (busy.current || !held.current) return;
      busy.current = true;
      getLenis()?.stop();
      gsap.killTweensOf(held.current);
      held.current.replaceChildren(screen.cloneNode(true));
      gsap.set(held.current, { autoAlpha: 1 });
      rescue.current = gsap.delayedCall(6, release);
      router.push(href);
    },
    [router],
  );

  const release = () => {
    if (!busy.current || !dot.current) return;
    busy.current = false;
    rescue.current?.kill();
    getLenis()?.start();
    setFloodInk(null);
    gsap.to(dot.current, { autoAlpha: 0, duration: 0.3, ease: "none" });
    gsap.to(held.current, { autoAlpha: 0, duration: 0.3, ease: "none", onComplete: () => held.current?.replaceChildren() });
  };

  useEffect(() => {
    if (!busy.current) return;
    if (!location.hash) {
      window.scrollTo(0, 0);
      getLenis()?.scrollTo(0, { immediate: true, force: true });
    }
    const id = setTimeout(release, 80);
    return () => clearTimeout(id);
  }, [pathname]);

  // Home ve End tuşları ana sayfanın bütün renklerini bir anda parlatmasın: uzak yolu perde örter
  useEffect(() => {
    if (pathname !== "/") return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.key !== "Home" && e.key !== "End") || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!getLenis() || document.getElementById("site-menusu")) return;
      e.preventDefault();
      if (busy.current) return;
      const y = e.key === "Home" ? 0 : document.documentElement.scrollHeight - innerHeight;
      if (Math.abs(y - window.scrollY) < innerHeight * NEAR) return scrollToTarget(y);
      flood({}, () => {
        getLenis()?.start();
        window.scrollTo(0, y);
        setTimeout(release, 150);
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pathname, flood]);

  return (
    <FloodContext.Provider value={go}>
      <HandOverContext.Provider value={handOver}>{children}</HandOverContext.Provider>
      {/* Menünün altında: geçiş boyunca menü yerinden kıpırdamaz */}
      <div ref={held} aria-hidden inert className="pointer-events-none invisible fixed inset-x-0 top-0 z-40 h-lvh overflow-clip" />
      <div ref={dot} aria-hidden className="pointer-events-none invisible fixed inset-0" />
    </FloodContext.Provider>
  );
}

export const middle = (el: Element): Point => {
  const b = el.getBoundingClientRect();
  return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
};
const modified = (e: MouseEvent) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;

/**
 * Ana sayfadaki bir yere gider ("#iletisim" ya da başı için ""). Yakınsa kaydırır; uzaksa aradaki
 * bütün renkler parlamasın diye basılan yerden perde açılır.
 */
export function useTravel() {
  const go = useFlood();
  const pathname = usePathname();
  return (e: MouseEvent<HTMLElement>, target: string, { cover = false, onCovered }: { cover?: boolean; onCovered?: () => void } = {}) => {
    if (modified(e)) return;
    e.preventDefault();
    const el = target ? document.querySelector(target) : null;
    const distance = el ? el.getBoundingClientRect().top : -window.scrollY;
    if (pathname === "/" && !cover && Math.abs(distance) < innerHeight * NEAR) return scrollToTarget(target || 0);
    go(`/${target}`, { at: middle(e.currentTarget), onCovered });
  };
}

/** Flood geçişli bağlantı. Yeni sekme, orta tık ve klavye davranışı korunur. */
export function FloodLink({ href, color, ink, onClick, ...rest }: ComponentProps<"a"> & { href: string } & Pick<Veil, "color" | "ink">) {
  const go = useFlood();
  const router = useRouter();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || modified(e)) return;
    e.preventDefault();
    const keyboard = e.detail === 0;
    go(href, { color, ink, at: keyboard ? middle(e.currentTarget) : { x: e.clientX, y: e.clientY } });
  };
  return <a href={href} onClick={handle} onPointerEnter={() => router.prefetch(href)} {...rest} />;
}
