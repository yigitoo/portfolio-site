"use client";
import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from "motion/react";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { getLenis } from "@/components/core/SmoothScroll";
import type { Tile } from "@/data/moodboards";

const SPRING = { type: "spring", visualDuration: 0.5, bounce: 0 } as const;
const SLIDE = { type: "spring", visualDuration: 0.4, bounce: 0 } as const;
const frame = () => new Promise(requestAnimationFrame);

/** Panodaki görünür parçadan büyük görsele uçuş: başlangıçtaki kayma, ölçek ve kırpma payları */
type Flight = { x: number; y: number; scale: number; clip: [number, number, number, number] };

/**
 * Büyütülen görsel panodaki yerinden kalkar, kapanınca yerine döner. Kutu yerine aynı görseli ölçekleyip
 * kırparız: oranlar farklı olsa da görsel yolda ezilmez ve ilk karede panodakiyle birebir çakışır.
 */
function measure(link: HTMLElement, figure: HTMLElement, ratio: number): Flight {
  const cut = link.getBoundingClientRect();
  const image = link.querySelector("[data-tile-image]")!.getBoundingClientRect();
  const width = Math.max(image.width, image.height * ratio);
  const left = image.x + (image.width - width) / 2;
  const top = image.y + (image.height - width / ratio) / 2;
  const scale = width / figure.offsetWidth;
  return {
    x: left - figure.offsetLeft,
    y: top - figure.offsetTop,
    scale,
    clip: [cut.top - top, left + width - cut.right, top + width / ratio - cut.bottom, cut.left - left].map((v) => Math.max(0, v / scale)) as Flight["clip"],
  };
}

/** İki parmakla yakınlaştırılmış mı: öyleyken parmak görselde gezinir, sıradakine geçirmez */
function usePinched() {
  const [pinched, setPinched] = useState(false);
  useEffect(() => {
    const view = window.visualViewport;
    if (!view) return;
    const read = () => setPinched(view.scale > 1.01);
    read();
    view.addEventListener("resize", read);
    return () => view.removeEventListener("resize", read);
  }, []);
  return pinched;
}

type Props = {
  tiles: Tile[];
  index: number;
  onIndex: (i: number) => void;
  frameOf: (i: number) => HTMLElement;
  onDone: () => void;
};

const round = "flex size-12 cursor-pointer items-center justify-center rounded-full border border-current/40 transition-[border-color,transform,opacity] duration-200 hover:border-current active:scale-95 aria-disabled:cursor-default aria-disabled:opacity-30 aria-disabled:hover:border-current/40";

export function Lightbox({ tiles, index, onIndex, frameOf, onDone }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const figure = useRef<HTMLDivElement>(null);
  const flight = useRef<Flight>(null);
  const closing = useRef(false);
  const dragged = useRef(false);
  const reduce = useReducedMotion();
  const zoomed = usePinched();
  /** 0 panodaki yer, 1 büyük hali */
  const p = useMotionValue(0);
  const track = useMotionValue(-index * innerWidth);
  const last = tiles.length - 1;
  // Uçtaki düğme disabled olmaz: odağı kaybeder, ok tuşları susardı

  const transform = useTransform(p, (v) => {
    const f = flight.current;
    if (!f || reduce || v >= 1) return "none";
    const k = 1 - v;
    return `translate(${f.x * k}px, ${f.y * k}px) scale(${1 + (f.scale - 1) * k})`;
  });
  const clipPath = useTransform(p, (v) => {
    const f = flight.current;
    return !f || reduce || v >= 1 ? "none" : `inset(${f.clip.map((c) => `${c * (1 - v)}px`).join(" ")})`;
  });
  const controls = useTransform(p, [0.6, 1], [0, 1]);

  // Yerel dialog odağı içeride tutar, arkayı etkisizleştirir ve menünün de üstüne çıkar
  useLayoutEffect(() => {
    const el = dialog.current!;
    const root = document.documentElement;
    const lenis = getLenis();
    el.showModal();
    if (lenis) lenis.stop();
    else root.style.overflow = "hidden";
    flight.current = measure(frameOf(index), figure.current!, tiles[index].width / tiles[index].height);
    if (reduce) p.jump(1);
    else {
      // Yeni ölçüyle ilk kare: değer aynı kaldığı için elle bildirilir
      p.set(0.0001);
      animate(p, 1, SPRING);
    }
    return () => {
      p.stop();
      el.close();
      root.style.overflow = "";
      lenis?.start();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const resize = () => track.jump(-index * innerWidth);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [index, track]);

  const go = (step: number) => {
    if (closing.current) return;
    const to = Math.min(last, Math.max(0, index + step));
    if (p.get() < 1) {
      p.stop();
      p.set(1);
    }
    onIndex(to);
    if (reduce) track.jump(-to * innerWidth);
    else animate(track, -to * innerWidth, SLIDE);
  };

  const close = async () => {
    if (closing.current) return;
    closing.current = true;
    const home = frameOf(index);
    const b = home.getBoundingClientRect();
    const middle = b.y + b.height / 2;
    // Başka görsele geçildiyse pano, zemin hâlâ örtülüyken o görselin yanına gelir
    if (middle < 0 || middle > innerHeight) {
      const top = scrollY + middle - innerHeight / 2;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
      else scrollTo({ top, behavior: "instant" });
      await frame();
      await frame();
    }
    if (!reduce && figure.current) {
      flight.current = measure(home, figure.current, tiles[index].width / tiles[index].height);
      await animate(p, 0, { ...SPRING, visualDuration: 0.42 });
    }
    onDone();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else return;
    e.preventDefault();
  };

  const onDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    const reach = offset.x + velocity.x * 0.2;
    go(Math.abs(reach) < innerWidth * 0.2 ? 0 : reach < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Moodboard görseli"
      // Durdurulmuş Lenis bütün dokunuşları yutar, yakınlaştırmayı da
      data-lenis-prevent-touch
      onKeyDown={onKey}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      className={`fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent p-0 text-ink backdrop:bg-transparent ${zoomed ? "" : "touch-pinch-zoom"}`}
    >
      <motion.div className="absolute inset-0 bg-paper" style={{ opacity: p }} />

      <motion.div
        // Motion buraya yalnızca pan-y yazar, iki parmakla yakınlaştırma için ezilir
        className={`absolute inset-0 ${zoomed ? "[touch-action:auto]!" : "cursor-grab touch-pinch-zoom! active:cursor-grabbing"}`}
        style={{ x: track }}
        drag={zoomed ? false : "x"}
        dragConstraints={{ left: -last * innerWidth, right: 0 }}
        dragElastic={0.12}
        dragMomentum={false}
        onPointerDown={() => (dragged.current = false)}
        onDragStart={() => (dragged.current = true)}
        onDragEnd={onDragEnd}
      >
        {tiles.map((tile, i) =>
          Math.abs(i - index) > 1 ? null : (
            <div
              key={tile.src}
              aria-hidden={i !== index}
              className="absolute inset-y-0 grid w-full place-items-center pt-[72px] pb-24 [@media(max-height:500px)]:py-3"
              style={{ left: `${i * 100}%` }}
              onClick={(e) => e.target === e.currentTarget && !dragged.current && close()}
            >
              <motion.div
                ref={i === index ? figure : undefined}
                // Büyük hali inene kadar panodaki küçük hali görünür: geçişte boş çerçeve kalmaz
                className="relative w-[min(100vw-1.5rem,(100svh-72px-6rem)*var(--ratio))] origin-top-left overflow-clip bg-cover md:w-[min(100vw-8rem,(100svh-72px-6rem)*var(--ratio))] [@media(max-height:500px)]:w-[min(100vw-10rem,(100svh-1.5rem)*var(--ratio))]"
                style={{
                  aspectRatio: `${tile.width} / ${tile.height}`,
                  backgroundImage: `url("${frameOf(i).querySelector("img")!.currentSrc}")`,
                  ...({ "--ratio": tile.width / tile.height } as CSSProperties),
                  ...(i === index ? { transform, clipPath } : { transform: "none", clipPath: "none" }),
                }}
              >
                <Image src={tile.src} alt={tile.alt} fill loading="eager" sizes="100vw" draggable={false} className="pointer-events-none object-cover select-none" />
              </motion.div>
            </div>
          ),
        )}
      </motion.div>

      <motion.div style={{ opacity: controls }}>
        <button type="button" onClick={close} aria-label="Kapat" className={`${round} absolute top-3 right-(--gutter)`}>
          <X aria-hidden weight="bold" className="size-5" />
        </button>
        <div className="gutter pointer-events-none absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-6">
          <p aria-hidden className="text-base leading-snug text-ink-2 [@media(max-height:500px)]:invisible">{tiles[index].title}</p>
          <p aria-live="polite" className="sr-only">{tiles[index].alt}</p>
          {last > 0 && (
            <div className="pointer-events-auto flex shrink-0 gap-2 [@media(max-height:500px)]:flex-col">
              <button type="button" onClick={() => go(-1)} aria-disabled={index === 0} aria-label="Önceki görsel" className={round}>
                <ArrowLeft aria-hidden weight="bold" className="size-5" />
              </button>
              <button type="button" onClick={() => go(1)} aria-disabled={index === last} aria-label="Sonraki görsel" className={round}>
                <ArrowRight aria-hidden weight="bold" className="size-5" />
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </dialog>
  );
}
