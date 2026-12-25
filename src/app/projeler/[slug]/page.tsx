import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseMotion } from "@/components/case/CaseMotion";
import { Facts } from "@/components/case/Facts";
import { Gallery } from "@/components/case/Gallery";
import { Mark } from "@/components/case/Mark";
import { Moodboard } from "@/components/case/Moodboard";
import { NextLink } from "@/components/case/NextLink";
import { groundOf, looks } from "@/components/case/look";
import { Poster } from "@/components/case/Poster";
import { FloodLink } from "@/components/core/Flood";
import { Footer } from "@/components/core/Footer";
import { moodboards } from "@/data/moodboards";
import { bySlug, nextOf, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = bySlug((await params).slug);
  if (!project) return {};
  return { title: project.name, description: `${project.line} ${project.body[0]}` };
}

export default async function ProjectPage({ params }: Props) {
  const project = bySlug((await params).slug);
  if (!project) notFound();
  const next = nextOf(project.slug);
  const tiles = moodboards[project.slug] ?? [];

  return (
    <CaseMotion key={project.slug} ink={project.ink} nextInk={next.ink}>
      {/* Baştaki pano yerinde bekler, kâğıt üstüne kayar; sonda kâğıt kalkınca sıradaki pano altından çıkar */}
      <div className="relative z-10">
        <header className="top-0 sticky">
          <Poster project={project} as="h1">
            <p className="mt-2 text-pretty md:mt-3 md:text-xl">{project.line}</p>
          </Poster>
        </header>
        <div data-paper className="relative bg-paper">
          <Facts project={project} />
          {tiles.length > 0 ? (
            <Moodboard tiles={tiles} name={project.name} />
          ) : (
            // Pano boşken yerini logonun yakın planı tutar
            <div data-bloom className="relative h-[62svh] overflow-clip md:h-[88svh]" style={groundOf(project)}>
              <div data-glide="5" className="absolute inset-x-0 -inset-y-[8%]">
                <Mark project={project} closeUp className="size-full [&>svg]:size-full" style={{ color: looks[project.slug].mark }} />
              </div>
            </div>
          )}
          <Gallery project={project} />
          <div className="gutter pt-20 md:pt-32">
            <FloodLink
              href="/projeler"
              color="var(--paper)"
              className="group inline-flex min-h-11 items-center gap-3 text-xl font-semibold underline-offset-[6px] hover:underline"
            >
              <ArrowLeft aria-hidden weight="bold" className="transition-transform duration-200 ease-(--ease-out) group-hover:-translate-x-1" />
              Tüm projeler
            </FloodLink>
          </div>
          {/* Kâğıdın sonunda: sayfa sıradaki panoyla biter, logosu menünün altına kaymaz */}
          <Footer current="/projeler" />
        </div>
      </div>

      <NextLink href={`/projeler/${next.slug}`} color={next.color} aria-label={`Sıradaki proje: ${next.name}`} className="group bottom-0 block -outline-offset-8 sticky">
        <Poster project={next} as="h2">
          <p className="mt-2 flex items-center gap-2.5 md:mt-3 md:text-xl">
            Sıradaki proje
            <ArrowRight aria-hidden weight="bold" className="transition-transform duration-200 ease-(--ease-out) group-hover:translate-x-1" />
          </p>
        </Poster>
      </NextLink>
    </CaseMotion>
  );
}
