import { compose } from "./scenes";

/** Illustration'ın çizdiği elemanları verilen ağırlıklara göre günceller. Nokta kutu biriminde geri döner. */
export function createFigure(svg: SVGSVGElement) {
  const paths = [...svg.querySelectorAll<SVGPathElement>("[data-part]")];
  const circle = svg.querySelector<SVGCircleElement>("[data-figure-dot]");
  return (weights: number[], run = 0) => {
    const { parts, dot } = compose(weights, run);
    parts.forEach((part, i) => {
      paths[i].setAttribute("d", part.d);
      paths[i].setAttribute("transform", part.transform);
    });
    circle?.setAttribute("cx", String(dot.x));
    circle?.setAttribute("cy", String(dot.y));
    circle?.setAttribute("r", String(dot.r));
    return dot;
  };
}
