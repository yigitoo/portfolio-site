import type { Metadata } from "next";
import Image from "next/image";
import clsx from "clsx";
import type { CSSProperties } from "react";
import { IndexMotion } from "@/components/case/IndexMotion";
import { groundOf, looks } from "@/components/case/look";
import { Mark } from "@/components/case/Mark";
import { WorkField } from "@/components/case/WorkField";
import { Footer } from "@/components/core/Footer";
import { moodboards } from "@/data/moodboards";
import { projects, type Project, type Slug } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projeler",
  description: `yigito'nun işleri: ${projects.map((p) => p.name).join(", ")}.`,
};

type Spot = {
  /** 12 sütunluk düzendeki yer */
  area: string;
  /** Logonun alandaki genişliği */
  logo: string;
  /** Dururken logo yerine moodboard görseli görünür, imleç gelince logo açılır */
  image?: boolean;
  /** Panodaki kaçıncı görsel: dik alanlar dik görsel ister, yoksa ilki */
  tile?: number;
  /** Görselin geniş ekrandaki payı */
  share: number;
};

const spots: Record<Slug, Spot> = {
  leash: { area: "h-[74svh] md:col-span-7 md:h-[calc(100svh-72px)]", logo: "w-[min(46%,38svh)]", share: 58 },
  aie: { area: "h-[80svh] md:col-span-5 md:row-span-2 md:h-auto", logo: "w-[52%]", image: true, tile: 5, share: 42 },
  giot: { area: "h-[56svh] md:col-span-7 md:h-[74svh]", logo: "w-[min(54%,70svh)]", image: true, share: 58 },
  axion: { area: "h-[64svh] md:col-span-7 md:h-[62svh]", logo: "w-[min(34%,34svh)]", share: 58 },
  wbh: { area: "h-[56svh] md:col-span-8 md:h-[74svh]", logo: "w-[min(54%,80svh)]", share: 67 },
  feasm: { area: "h-[80svh] md:col-span-4 md:col-start-9 md:row-[4/span_2] md:h-auto", logo: "w-[62%]", image: true, tile: 5, share: 33 },
  sowat: { area: "h-[56svh] md:col-span-8 md:h-[62svh]", logo: "w-[min(56%,84svh)]", share: 67 },
  akis: { area: "h-[56svh] md:col-span-5 md:h-[74svh]", logo: "w-[min(66%,84svh)]", share: 42 },
  mentiqo: { area: "h-[64svh] md:col-span-7 md:h-[74svh]", logo: "w-[min(68%,110svh)]", share: 58 },
};

function Field({ project, priority }: { project: Project; priority: boolean }) {
  const { area, logo, image, share, tile = 0 } = spots[project.slug];
  const cover = moodboards[project.slug][tile];

  // Logo alttaysa zemini alanın kendisi verir: ad şeridiyle arasında ek yeri görünmez
  const mark = (
    <div className="absolute inset-0 grid place-items-center" style={image ? groundOf(project) : undefined}>
      <div data-settle className="grid w-full place-items-center">
        <Mark
          project={project}
          className={clsx(logo, "[&>svg]:block [&>svg]:h-auto [&>svg]:w-full [&>svg]:overflow-visible")}
          style={{ color: looks[project.slug].mark }}
        />
      </div>
    </div>
  );
  const photo = (
    <Image src={cover.src} alt="" fill priority={priority} sizes={`(min-width: 768px) ${share}vw, 100vw`} className="object-cover" />
  );
  const [base, other] = image ? [photo, mark] : [mark, photo];

  return (
    <li className={clsx("relative", area)}>
      <div data-field className="absolute inset-0" style={{ ...groundOf(project), "--band": "8rem" } as CSSProperties}>
        <WorkField
          href={`/projeler/${project.slug}`}
          color={project.color}
          ink={project.ink}
          aria-label={`${project.name}: ${project.line}`}
          className="absolute inset-0 block -outline-offset-8"
          style={{ outlineColor: project.ink }}
          base={base}
          other={other}
          caption={
            <div className="absolute inset-x-0 bottom-0 flex h-(--band) flex-col justify-center px-(--gutter) md:px-8">
              <h2 className="display text-[clamp(1.5rem,2.6vw,2.5rem)]">{project.name}</h2>
              <p className="mt-1 text-base leading-snug text-pretty md:text-lg">{project.line}</p>
            </div>
          }
        />
      </div>
    </li>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <main className="pt-[72px]">
        <div className="relative">
          <header className="gutter pt-16 pb-12 md:absolute md:top-0 md:left-0 md:flex md:h-[calc(100svh-72px)] md:w-5/12 md:flex-col md:justify-end md:pt-0 md:pr-8 md:pb-8">
            <h1 className="display text-[clamp(3.5rem,7.4vw,8.5rem)]">Projeler</h1>
            <p className="mt-4 max-w-[30ch] text-lg text-pretty text-ink-2 md:mt-6 md:text-xl">Ürün, marka, web ve mobil.</p>
          </header>
          <IndexMotion className="grid md:grid-cols-12 md:[&>li:first-child]:col-start-6">
            {projects.map((p, i) => <Field key={p.slug} project={p} priority={i === 0} />)}
          </IndexMotion>
        </div>
      </main>
      <Footer current="/projeler" />
    </>
  );
}
