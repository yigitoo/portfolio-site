import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";

/** public/logos içindeki çizimi satır içi basar */
export function Mark({ project, className, style }: { project: Project; className?: string; style?: CSSProperties }) {
  const svg = readFileSync(join(process.cwd(), "public/logos", `${project.slug}.svg`), "utf8")
    .replace(/<title>.*?<\/title>/s, "")
    // Renk geçişi gibi çizimin içinden çağrılan adlar kalır
    .replace(/ id="([^"]*)"/g, (all, id, _at, file) => (file.includes(`url(#${id})`) ? all : ""))
    .replace(/ role="img"| aria-label="[^"]*"/g, "");
  return <div aria-hidden className={className} style={style} dangerouslySetInnerHTML={{ __html: svg }} />;
}
