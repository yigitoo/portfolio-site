import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import clsx from "clsx";
import type { Project } from "@/data/projects";

function Out({ href, name, label, solid }: { href: string; name: string; label: string; solid?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={`${name}: ${label} (yeni sekmede)`}
      className={clsx(
        "group flex h-12 items-center gap-2.5 rounded-full border px-6 font-semibold whitespace-nowrap transition-[transform,border-color] duration-200 ease-(--ease-out) active:scale-[0.98]",
        solid ? "border-ink bg-ink text-paper" : "border-current/40 hover:border-current",
      )}
    >
      {label}
      <ArrowUpRight aria-hidden weight="bold" className="transition-transform duration-200 ease-(--ease-out) group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

export function Facts({ project }: { project: Project }) {
  const [lead, ...rest] = project.body;
  return (
    <section aria-labelledby="hakkinda" className="gutter grid gap-y-12 pt-24 pb-20 md:grid-cols-12 md:gap-x-8 md:pt-36 md:pb-28">
      <h2 id="hakkinda" className="sr-only">Proje hakkında</h2>
      <div className="md:col-span-8">
        <p className="text-[clamp(1.5rem,2.9vw,2.75rem)] leading-[1.2] font-medium tracking-[-0.025em] text-balance">{lead}</p>
        {rest.map((text) => (
          <p key={text} className="mt-6 max-w-[58ch] text-lg text-pretty text-ink-2 md:mt-8 md:text-xl">{text}</p>
        ))}
      </div>
      <div className="flex flex-col items-start gap-8 md:col-span-3 md:col-start-10 md:pt-2">
        <dl className="grid gap-8">
          <div>
            <dt className="text-ink-2">Kapsam</dt>
            {project.scope.map((item) => (
              <dd key={item} className="text-xl leading-snug font-semibold first-of-type:mt-1.5">{item}</dd>
            ))}
          </div>
          {project.role && (
            <div>
              <dt className="text-ink-2">Rol</dt>
              <dd className="mt-1.5 text-xl leading-snug font-semibold text-pretty">{project.role}</dd>
            </div>
          )}
          {project.credits && (
            <div>
              <dt className="text-ink-2">Künye</dt>
              {project.credits.map(({ name, role, href }) => (
                <dd key={name}>
                  <a href={href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 text-xl leading-snug font-semibold underline decoration-current/40 decoration-2 underline-offset-[6px] transition-[text-decoration-color] duration-200 hover:decoration-current">
                    {name}
                    <ArrowUpRight aria-hidden weight="bold" className="size-4" />
                    <span className="sr-only"> (yeni sekmede açılır)</span>
                  </a>
                  <span className="block text-ink-2">{role}</span>
                </dd>
              ))}
            </div>
          )}
        </dl>
        {(project.url || project.giot) && (
          <div className="flex flex-wrap gap-3">
            {project.url && <Out solid href={project.url} name={project.name} label="Siteyi aç" />}
            {project.giot && <Out href={project.giot} name={project.name} label="GIOT'ta gör" />}
          </div>
        )}
      </div>
    </section>
  );
}
