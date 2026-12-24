import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { palette, site } from "@/data/site";
import glyphs from "@/lib/name-glyphs.json";

export const alt = `${site.brand} yazısı ve yanında Yiğit Gümüş'ün termal kamera portresi`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const { box, letters } = glyphs[0];
const [left, top, right, bottom] = box;
const MARGIN = 56;
const WIDTH = size.width - size.height - MARGIN * 2;

function wordmark() {
  const paths = letters.flatMap(({ body, marks }, i) => [
    `<path d="${body}"/>`,
    ...marks.map(({ d }) => `<path d="${d}"${i === 1 ? ` fill="${palette.dot}"` : ""}/>`),
  ]);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left} ${top} ${right - left} ${bottom - top}" fill="${palette.ink}">${paths.join("")}</svg>`;
}

// Portredeki gömleğin rengi (--cold)
const COLD = "#200426";

/** Solda isim, sağda kenardan kenara portre. Portrenin koyu alt kısmı zeminle aynı tondadır. */
export default async function OpengraphImage() {
  // public/yigito/portre.webp dosyasının JPEG kopyası: next/og WebP çizemiyor
  const portrait = await readFile(join(process.cwd(), "src/app/opengraph-portre.jpg"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", justifyContent: "space-between", alignItems: "flex-end", background: COLD }}>
      <img
        alt=""
        width={WIDTH}
        height={(WIDTH * (bottom - top)) / (right - left)}
        src={`data:image/svg+xml,${encodeURIComponent(wordmark())}`}
        style={{ margin: MARGIN }}
      />
      <img alt="" width={size.height} height={size.height} src={`data:image/jpeg;base64,${portrait.toString("base64")}`} />
    </div>,
    size,
  );
}
