import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import type { Project } from "@/data/projects";

export function Facts({ project }: { project: Project }) {
  const [lead, ...rest] = project.body;
  return (
    <section aria-labelledby="hakkinda" className="gutter grid gap-y-14 pt-24 pb-24 md:grid-cols-12 md:gap-x-8 md:pt-36 md:pb-40">
      <h2 id="hakkinda" className="sr-only">Proje hakkında</h2>
      <div className="md:col-span-7">
        <p className="text-[clamp(1.5rem,2.7vw,2.5rem)] leading-[1.22] font-medium tracking-[-0.025em] text-balance">{lead}</p>
        {rest.map((text) => (
          <p key={text} className="mt-6 max-w-[56ch] text-lg text-pretty text-ink-2 md:mt-8 md:text-xl">{text}</p>
        ))}
      </div>
      <div className="flex flex-col items-start gap-8 md:col-span-4 md:col-start-9 md:pt-2">
        <dl className="grid gap-8">
          <div>
            <dt className="text-ink-2">Kapsam</dt>
            {project.scope.map((item) => (
              <dd key={item} className="text-xl leading-snug font-semibold first-of-type:mt-1.5">{item}</dd>
            ))}
          </div>
          {project.role && (
            <div>
              <dt className="text-ink-2">Rolüm</dt>
              <dd className="mt-1.5 text-xl leading-snug font-semibold text-pretty">{project.role}</dd>
            </div>
          )}
        </dl>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener"
            aria-label={`${project.name}: Siteyi aç (yeni sekmede)`}
            className="group flex h-12 items-center gap-2.5 rounded-full bg-ink px-6 font-semibold whitespace-nowrap text-paper transition-transform duration-200 ease-(--ease-out) active:scale-[0.98]"
          >
            Siteyi aç
            <ArrowUpRight aria-hidden weight="bold" className="transition-transform duration-200 ease-(--ease-out) group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
      </div>
    </section>
  );
}
