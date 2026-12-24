import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { looks } from "./look";

/** public/logos içindeki çizimi satır içi basar. closeUp verilirse logonun yakın planı kutuyu doldurur. */
export function Mark({ project, closeUp, className, style }: { project: Project; closeUp?: boolean; className?: string; style?: CSSProperties }) {
  const { crop } = looks[project.slug];
  const file = readFileSync(join(process.cwd(), "public/logos", `${project.slug}.svg`), "utf8");
  const svg = file
    .replace(/<title>.*?<\/title>/s, "")
    .replace(/ id="[^"]*"/g, "")
    .replace(/ role="img"| aria-label="[^"]*"/g, "")
    .replace(/viewBox="([^"]*)"/, (_, own) => `viewBox="${closeUp ? crop : own}" preserveAspectRatio="${closeUp ? "xMidYMid slice" : "xMidYMid meet"}"`);
  return <div aria-hidden className={className} style={style} dangerouslySetInnerHTML={{ __html: svg }} />;
}
