import Image from "next/image";
import clsx from "clsx";
import type { Project } from "@/data/projects";
import { groundOf } from "./look";

type Shot = NonNullable<Project["shots"]>[number];

/** Projenin zemininde duran ekran görüntüsü */
function Field({ project, shot, className, screen, sizes }: { project: Project; shot: Shot; className?: string; screen: string; sizes: string }) {
  return (
    <div data-unroll className={clsx("relative grid place-items-center overflow-clip", className)} style={groundOf(project)}>
      <div data-glide="3" className={screen}>
        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} className="block h-auto w-full" />
      </div>
    </div>
  );
}

/** Yayındaki sitenin gerçek ekranları. Moodboarddan ayrı durur: biri konsept, biri ürünün kendisi. */
export function Gallery({ project }: { project: Project }) {
  const shots = project.shots ?? [];
  if (!shots.length) return null;
  const [first, second] = shots.filter((s) => s.width > s.height);
  const phone = shots.find((s) => s.width < s.height);

  return (
    <section aria-labelledby="yayinda" className="pt-24 md:pt-40">
      <h2 id="yayinda" className="display gutter text-[clamp(2rem,5vw,4.5rem)]">Yayındaki site</h2>
      <div className="mt-8 grid gap-3 px-3 md:mt-12 md:grid-cols-12 md:gap-4 md:px-4">
        {first && (
          <Field project={project} shot={first} className="py-[9%] md:col-span-8" screen="w-[88%]" sizes="(min-width: 768px) 60vw, 84vw" />
        )}
        {phone && (
          <Field
            project={project}
            shot={phone}
            className={clsx("py-[14%]", first ? "md:col-span-4 md:py-0" : "md:col-span-12 md:py-[5%]")}
            screen={first ? "w-[52%]" : "w-[52%] md:w-[22%]"}
            sizes="(min-width: 768px) 24vw, 50vw"
          />
        )}
        {second && (
          <Field project={project} shot={second} className="py-[7%] md:col-span-12" screen="w-[88%] md:w-[78%]" sizes="(min-width: 768px) 76vw, 84vw" />
        )}
      </div>
    </section>
  );
}
