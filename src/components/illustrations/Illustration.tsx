import clsx from "clsx";
import s from "./illustration.module.css";
import { compose, only, partNames, SIZE } from "./scenes";

type Props = { scene: number; className?: string; /** Nokta dışarıdan çiziliyorsa kapatılır */ dot?: boolean };

/** Tek sahnenin durağan çizimi. createFigure aynı elemanları kaydırmayla canlandırır. */
export function Illustration({ scene, className, dot = true }: Props) {
  const figure = compose(only(scene));
  return (
    <svg data-figure viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden className={clsx(s.figure, className)}>
      {partNames.map((name, i) => (
        <path key={name} data-part className={s[name]} {...figure.parts[i]} />
      ))}
      {dot && <circle data-figure-dot className={s.dot} cx={figure.dot.x} cy={figure.dot.y} r={figure.dot.r} />}
    </svg>
  );
}
