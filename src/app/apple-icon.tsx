import { ImageResponse } from "next/og";
import { palette } from "@/data/site";
import glyphs from "@/lib/name-glyphs.json";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const { body, marks, box } = glyphs[0].letters[1];
const [x1, y1, x2, y2] = box;
const HEIGHT = 116;

/** Noktasız ı ve üstünde turuncu nokta: site simgesinin kâğıt zeminli hâli */
export default function AppleIcon() {
  const width = (HEIGHT * (x2 - x1)) / (y2 - y1);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x1} ${y1} ${x2 - x1} ${y2 - y1}"><path fill="${palette.ink}" d="${body}"/><path fill="${palette.dot}" d="${marks[0].d}"/></svg>`;

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: palette.paper }}>
      <img alt="" width={width} height={HEIGHT} src={`data:image/svg+xml,${encodeURIComponent(svg)}`} />
    </div>,
    size,
  );
}
