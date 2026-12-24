import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { looks } from "./look";

/** public/logos içindeki çizimi satır içi basar. closeUp verilirse logonun yakın planı kutuyu doldurur. */
export function Mark({ project, closeUp, className, style }: { project: Project; closeUp?: boolean; className?: string; style?: CSSProperties }) {
  const { crop } = looks[project.slug];
  const path = join(process.cwd(), "public/logos", `${project.slug}.svg`);
  // Logosu henüz çizilmemiş projede ad yazıyla durur
  if (!existsSync(path)) return <div aria-hidden className={className} style={style}><span className="display grid size-full place-items-center text-[clamp(3rem,11vw,10rem)]">{project.name}</span></div>;
  const file = readFileSync(path, "utf8");
  const svg = file
    .replace(/<title>.*?<\/title>/s, "")
    .replace(/ id="[^"]*"/g, "")
    .replace(/ role="img"| aria-label="[^"]*"/g, "")
    .replace(/viewBox="([^"]*)"/, (_, own) => `viewBox="${closeUp ? crop : own}" preserveAspectRatio="${closeUp ? "xMidYMid slice" : "xMidYMid meet"}"`);
  return <div aria-hidden className={className} style={style} dangerouslySetInnerHTML={{ __html: svg }} />;
}
