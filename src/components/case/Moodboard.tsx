"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import type { Tile } from "@/data/moodboards";
import { arrange, DESKTOP, MOBILE, type Box } from "./boardLayout";
import { Lightbox } from "./Lightbox";

const place = (wide: Box, small: Box) =>
  ({
    "--x": `${wide.x}%`, "--y": `${wide.y}%`, "--w": `${wide.w}%`, "--h": `${wide.h}%`,
    "--mx": `${small.x}%`, "--my": `${small.y}%`, "--mw": `${small.w}%`, "--mh": `${small.h}%`,
  }) as CSSProperties;

/** Marka panosu. Aralık hücrelerin iç payıdır: kutular yüzdeyle tam oturur, betiksiz de aynı görünür. */
export function Moodboard({ tiles, name }: { tiles: Tile[]; name: string }) {
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const shown = useRef<number | null>(null);

  // Kapanınca odak son bakılan görsele döner; dialog açıkken arkası etkisiz olduğu için sonradan yapılır
  useEffect(() => {
    if (open === null && shown.current !== null) links.current[shown.current]?.focus({ preventScroll: true });
    shown.current = open;
  }, [open]);

  const ratios = tiles.map((t) => t.width / t.height);
  const wide = arrange(ratios, DESKTOP);
  const small = arrange(ratios, MOBILE);

  const show = (i: number) => (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setOpen(i);
  };

  return (
    <section aria-labelledby="moodboard">
      <h2 id="moodboard" className="sr-only">{name} moodboard</h2>
      <div className="p-1.5 md:p-2">
        <ul
          className="relative aspect-(--mr) md:aspect-(--r)"
          style={{ "--r": wide.ratio, "--mr": small.ratio } as CSSProperties}
        >
          {tiles.map((tile, i) => (
            <li
              key={tile.src}
              style={place(wide.boxes[i], small.boxes[i])}
              // Odak çerçevesi aralığa çizilir: görselin renginden bağımsız okunur
              className="absolute top-(--my) left-(--mx) h-(--mh) w-(--mw) p-1.5 outline-offset-[-3px] has-focus-visible:outline-2 has-focus-visible:outline-ink md:top-(--y) md:left-(--x) md:h-(--h) md:w-(--w) md:p-2"
            >
              <a
                ref={(el) => void (links.current[i] = el)}
                href={tile.src}
                onClick={show(i)}
                aria-haspopup="dialog"
                aria-label={`${tile.alt}. Büyüt`}
                data-tile={wide.boxes[i].x}
                className="group relative block size-full cursor-zoom-in overflow-clip outline-none"
              >
                <div className="absolute inset-0" style={{ opacity: open === i ? 0 : 1 }}>
                  <div data-glide={tile.whole ? undefined : "3.5"} data-tile-image className={tile.whole ? "absolute inset-0" : "absolute inset-x-0 -inset-y-[5%]"}>
                    <Image
                      src={tile.src}
                      alt=""
                      fill
                      sizes={`(min-width: 768px) ${Math.ceil(wide.boxes[i].w * 1.1)}vw, ${Math.ceil(small.boxes[i].w * 1.1)}vw`}
                      className="object-cover"
                    />
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="gutter pt-3 text-base text-ink-2">Moodboard, konsept görseller.</p>

      {open !== null && (
        <Lightbox
          tiles={tiles}
          index={open}
          onIndex={setOpen}
          frameOf={(i) => links.current[i]!}
          onDone={() => setOpen(null)}
        />
      )}
    </section>
  );
}
