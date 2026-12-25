import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { looks } from "@/components/case/look";
import { bySlug, projects } from "@/data/projects";

export const alt = "Projenin logosu, kendi renginin üstünde";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

/** Logonun sığacağı kutu */
const BOX = { width: 720, height: 330 };

export default async function ProjectImage({ params }: { params: Promise<{ slug: string }> }) {
  const project = bySlug((await params).slug)!;
  const file = await readFile(join(process.cwd(), "public/logos", `${project.slug}.svg`), "utf8");
  const [, , w, h] = file.match(/viewBox="([^"]*)"/)![1].split(" ").map(Number);
  const scale = Math.min(BOX.width / w, BOX.height / h);
  // Görsel üreticisi Latin-1 dışındaki harfleri (Akış) kabul etmez; etiket burada zaten okunmaz
  const svg = file.replace(/ aria-label="[^"]*"/, "").replaceAll("currentColor", looks[project.slug].mark ?? project.ink);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: project.color }}>
      <img alt="" width={w * scale} height={h * scale} src={`data:image/svg+xml,${encodeURIComponent(svg)}`} />
    </div>,
    size,
  );
}
