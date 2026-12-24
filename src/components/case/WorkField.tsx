"use client";
import { useRef, type ComponentProps, type FocusEvent, type PointerEvent, type ReactNode } from "react";
import { FloodLink } from "@/components/core/Flood";
import { gsap, REDUCED } from "@/lib/gsap";

/** İmleç bu kadar durmadan alan değişmez: üstünden geçerken yüzeyler peş peşe açılmaz */
const INTENT = 0.09;

// Sabit nesne: yeniden çizim, elle yazılan kırpmayı sıfırlamaz
const CLOSED = { clipPath: "circle(0px at 50% 50%)" };

type Props = Omit<ComponentProps<typeof FloodLink>, "children"> & { base: ReactNode; other?: ReactNode; caption: ReactNode };

/** Projenin alanı. İkinci yüz imlecin girdiği noktadan daireyle açılır, çıkınca imlecin çıktığı noktaya kapanır. */
export function WorkField({ base, other, caption, ...link }: Props) {
  const face = useRef<HTMLDivElement>(null);
  const opened = useRef(false);
  const state = useRef({ r: 0, x: 0, y: 0 });

  const run = (open: boolean, at?: { clientX: number; clientY: number }) => {
    const el = face.current;
    if (!el) return;
    opened.current = open;
    const s = state.current;
    const b = el.getBoundingClientRect();
    const x = at ? at.clientX - b.x : b.width / 2;
    const y = at ? at.clientY - b.y : b.height / 2;
    const full = Math.hypot(b.width, b.height);
    const paint = () => (el.style.clipPath = `circle(${s.r}px at ${s.x}px ${s.y}px)`);
    gsap.killTweensOf(s);
    if (window.matchMedia(REDUCED).matches) {
      Object.assign(s, { x, y, r: open ? full : 0 });
      return paint();
    }
    // Kapalıyken merkez doğrudan yeni noktaya taşınır; yarı açıkken yolda kayar
    if (open && s.r < 1) Object.assign(s, { x, y });
    gsap.to(s, { r: open ? full : 0, x, y, duration: open ? 0.9 : 0.6, ease: "inOut", delay: open && at ? INTENT : 0, onUpdate: paint });
  };

  // Kaydırma sırasında duran imlecin altından geçen alanlar açılmasın: yalnızca gerçek hareket sayılır
  const move = (e: PointerEvent) => {
    if (opened.current || e.pointerType !== "mouse" || !(e.movementX || e.movementY)) return;
    run(true, e);
  };
  const leave = (e: PointerEvent) => opened.current && run(false, e);
  const focus = (e: FocusEvent<HTMLElement>) => e.currentTarget.matches(":focus-visible") && run(true);

  return (
    <FloodLink {...link} onFocus={focus} onBlur={() => run(false)}>
      <div className="absolute inset-0" onPointerMove={move} onPointerLeave={leave}>
        <div className="absolute inset-x-0 top-0 bottom-(--band) overflow-clip">
          {base}
          {other && <div ref={face} className="absolute inset-0" style={CLOSED}>{other}</div>}
        </div>
        {caption}
      </div>
    </FloodLink>
  );
}
