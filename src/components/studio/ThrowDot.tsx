"use client";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from "motion/react";
import { useRef } from "react";
import glyphs from "@/lib/name-glyphs.json";
import s from "./contact.module.css";

const { word, box, letters } = glyphs[0];
const [left, top] = box;
const width = box[2] - left;
const height = box[3] - top;
const dot = letters[1].marks[0];
const middle = { x: (dot.box[0] + dot.box[2]) / 2, y: (dot.box[1] + dot.box[3]) / 2 };
const HOME = { type: "spring", stiffness: 150, damping: 13, mass: 0.9 } as const;
/** Evden uzaklık (harf birimi) ve o uzaklıktaki sıcaklık */
const FAR = [0, 90, 170, 260, 360, 480];
const HEAT = ["#ff1700", "#fd6a02", "#fee001", "#1fda3e", "#00e3f1", "#2b39f2"];

/** Dev yigito: i'nin noktası tutulup çekilir, uzaklaştıkça soğur, bırakınca eve dönüp yeniden ısınır. */
export function ThrowDot() {
  const svg = useRef<SVGSVGElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const away = useTransform(() => Math.hypot(x.get(), y.get()));
  const color = useTransform(away, FAR, HEAT);
  const cooled = useTransform(away, [0, 50], [0, 1]);
  // Nokta eve hızlı inerse gövde altında hafifçe esner
  const sink = useTransform(() => Math.max(0, Math.min(9, y.get() * 0.5)) * (Math.abs(x.get()) < 30 ? 1 : 0));

  const unit = () => width / svg.current!.getBoundingClientRect().width;
  const pull = (_: unknown, { offset }: PanInfo) => {
    const k = unit();
    x.set(offset.x * k);
    y.set(offset.y * k);
  };
  const letGo = (_: unknown, { velocity }: PanInfo) => {
    if (reduce) return x.jump(0), y.jump(0);
    const k = unit() * 0.6;
    animate(x, 0, { ...HOME, velocity: velocity.x * k });
    animate(y, 0, { ...HOME, velocity: velocity.y * k });
  };

  return (
    <div aria-hidden className={s.wordmark}>
      <svg ref={svg} viewBox={`${left} ${top} ${width} ${height}`}>
        {letters.map((letter, l) =>
          l === 1 ? <motion.path key={l} d={letter.body} style={{ y: sink }} /> : <path key={l} d={letter.body} />,
        )}
        {letters.flatMap((letter, l) => letter.marks.filter((mark) => mark !== dot).map((mark, m) => <path key={`${word}${l}${m}`} d={mark.d} />))}
        <g className={s.drop}>
          <motion.g style={{ x, y }}>
            <path d={dot.d} className="fill-dot" />
            <motion.path d={dot.d} style={{ fill: color, opacity: cooled }} />
          </motion.g>
        </g>
      </svg>
      {/* Tutma yeri ayrı bir kutu: touch-action svg içinde çalışmıyor, bütün kelimeye verilse sayfa kaydırılamazdı */}
      <motion.div
        data-handle
        onPointerDown={() => (x.stop(), y.stop())}
        onPan={pull}
        onPanEnd={letGo}
        className={s.handle}
        style={{ left: `${((middle.x - left) / width) * 100}%`, top: `${((middle.y - top) / height) * 100}%` }}
      />
    </div>
  );
}
