import Image from "next/image";
import clsx from "clsx";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { groundOf, looks } from "./look";
import { Mark } from "./Mark";

type Shot = NonNullable<Project["shots"]>[number];

/** Sabit çerçevenin içinde yavaşça süzülen logo yakın planı. Pay, süzülürken kenarın açılmasını önler. */
function CloseUp({ project }: { project: Project }) {
  return (
    <div data-glide="5" className="absolute inset-x-0 -inset-y-[8%]">
      <Mark project={project} closeUp className="size-full [&>svg]:size-full" style={{ color: looks[project.slug].mark }} />
    </div>
  );
}

function Screen({ shot, sizes, className }: { shot: Shot; sizes: string; className: string }) {
  return (
    <div data-glide="4" className={className}>
      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} className="block h-auto w-full" />
    </div>
  );
}

/** En uzun sözcük tek satıra sığacak kadar büyük punto */
const wordSize = (words: string[]) => {
  const longest = Math.max(...words.map((w) => w.length));
  return { textWrap: "nowrap", "--narrow": `${Math.min(14, 140 / longest)}vw`, "--wide": `${Math.min(8.4, 82 / longest)}vw` } as CSSProperties;
};

/**
 * Bir geniş zemin, altında biri dar biri geniş iki kaydırılmış zemin. Ekran görüntüsü varsa zeminlere
 * görüntüler, yoksa aynı düzene logonun yakın planı ve projenin sözcükleri yerleşir.
 */
export function Gallery({ project }: { project: Project }) {
  const shots = project.shots ?? [];
  const [wide, second] = shots.filter((s) => s.width > s.height);
  const phone = shots.find((s) => s.width < s.height);
  const { words } = looks[project.slug];
  const ground = groundOf(project);

  return (
    <section aria-label={shots.length ? "Ekran görüntüleri" : undefined}>
      <div data-bloom className={clsx("relative overflow-clip", !wide && "h-[62svh] md:h-[92svh]")} style={ground}>
        {wide ? (
          <Screen shot={wide} sizes="(min-width: 768px) 88vw, 92vw" className="ml-auto w-[92vw] py-[16vw] md:w-[min(88vw,136svh)] md:py-[7vw]" />
        ) : (
          <CloseUp project={project} />
        )}
      </div>

      <div className="gutter mt-5 grid gap-5 md:mt-8 md:grid-cols-12 md:gap-8">
        <div
          data-unroll
          className={clsx(
            "relative grid aspect-4/5 place-items-center overflow-clip md:col-span-5",
            // Koyu temada koyu zemin kâğıda karışmasın
            !phone && "bg-(--tile)",
            !phone && project.ink === "#101215" && "[[data-theme=dark]_&]:bg-paper-2",
          )}
          style={phone ? ground : ({ "--tile": project.ink, color: project.color } as CSSProperties)}
        >
          {phone ? (
            <Screen shot={phone} sizes="(min-width: 768px) 20vw, 46vw" className="w-1/2" />
          ) : (
            <Mark project={project} className="w-[58%] [&>svg]:block [&>svg]:h-auto [&>svg]:w-full" />
          )}
        </div>

        {words ? (
          <div aria-hidden className="flex flex-col justify-end py-14 md:col-span-7 md:py-0">
            {words.map((w, i) => (
              <p key={w} data-drift={i % 2 ? 6 : 2} className="display text-[length:var(--narrow)] md:text-[length:var(--wide)]" style={wordSize(words)}>{w}</p>
            ))}
          </div>
        ) : (
          <div data-unroll className={clsx("relative overflow-clip md:col-span-7 md:mt-[14vw]", second ? "grid place-items-center py-[12%]" : "aspect-4/3 md:aspect-auto")} style={ground}>
            {second ? <Screen shot={second} sizes="(min-width: 768px) 50vw, 84vw" className="w-[88%]" /> : <CloseUp project={project} />}
          </div>
        )}
      </div>
    </section>
  );
}
