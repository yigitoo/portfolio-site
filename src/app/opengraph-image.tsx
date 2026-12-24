import { ImageResponse } from "next/og";
import { palette, site } from "@/data/site";
import glyphs from "@/lib/name-glyphs.json";

export const alt = `${site.name}, i harfinin noktası turuncu`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Açılıştaki yerleşim: gümüş, ğ'nin kuyruğunun sağına girer
const OFFSET = [{ x: 0, y: 0 }, { x: 290, y: 140 }];
const [left, top] = glyphs[0].box;
const right = glyphs[1].box[2] + OFFSET[1].x;
const bottom = glyphs[1].box[3] + OFFSET[1].y;
const WIDTH = 1040;

function wordmark() {
  const words = glyphs.map(({ letters }, w) => {
    const paths = letters.flatMap(({ body, marks }, l) => [
      `<path d="${body}"/>`,
      ...marks.map(({ d }) => `<path d="${d}"${w === 0 && l === 1 ? ` fill="${palette.dot}"` : ""}/>`),
    ]);
    return `<g transform="translate(${OFFSET[w].x} ${OFFSET[w].y})">${paths.join("")}</g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left} ${top} ${right - left} ${bottom - top}" fill="${palette.ink}">${words.join("")}</svg>`;
}

export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: palette.paper }}>
      <img alt="" width={WIDTH} height={(WIDTH * (bottom - top)) / (right - left)} src={`data:image/svg+xml,${encodeURIComponent(wordmark())}`} />
    </div>,
    size,
  );
}
