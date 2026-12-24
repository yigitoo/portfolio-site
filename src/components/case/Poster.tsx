import type { CSSProperties, ReactNode } from "react";
import type { Project } from "@/data/projects";
import { groundOf, looks } from "./look";
import { Mark } from "./Mark";

/**
 * Projenin tam ekran panosu. Logo, ad ve cümle anasayfadaki sahneyle aynı yerde ve ölçüde durur;
 * renk geçişi kapandığında ziyaretçi az önce baktığı panoyu yeniden bulur.
 */
export function Poster({ project, as: Title, children }: { project: Project; as: "h1" | "h2"; children: ReactNode }) {
  const { width, mark } = looks[project.slug];
  return (
    <div className="relative h-[100svh] overflow-clip" style={groundOf(project)}>
      <div data-poster-mark className="absolute inset-0 grid place-items-center pb-[8svh]">
        <Mark
          project={project}
          className="w-[min(76vw,var(--w))] md:w-[min(56vw,860px,var(--w))] [&>svg]:block [&>svg]:h-auto [&>svg]:w-full [&>svg]:overflow-visible"
          style={{ "--w": `${width}svh`, color: mark } as CSSProperties}
        />
      </div>
      <div className="gutter absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex items-end justify-between gap-6 md:bottom-10">
        <div className="min-w-0">
          <Title className="display text-[clamp(2rem,min(5vw,9svh),4.5rem)]">{project.name}</Title>
          {children}
        </div>
      </div>
    </div>
  );
}
