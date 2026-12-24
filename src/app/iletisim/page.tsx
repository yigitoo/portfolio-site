import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import s from "@/components/studio/contact.module.css";
import { NextPage } from "@/components/studio/NextPage";
import { ThrowDot } from "@/components/studio/ThrowDot";
import { CONTACT_LABEL, site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: `İletişim | ${site.brand}` },
  description: "Aklındaki işi yigito'ya anlat. Bir cümle yeter.",
};

export default function ContactPage() {
  return (
    <main>
      <section className={`gutter ${s.page}`}>
        <h1 className={`display ${s.title}`}>Bir cümle yeter</h1>
        <div className={s.row}>
          <p className={s.line}>Ne yapmak istediğini yaz, gerisini birlikte netleştirelim.</p>
          <div className={s.actions}>
            <a href={site.contact} className={s.button}>
              {CONTACT_LABEL}
            </a>
            <ul className={s.links}>
              {site.links.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={s.link}>
                    {label}
                    <ArrowUpRight aria-hidden weight="bold" />
                    <span className="sr-only"> (yeni sekmede açılır)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ThrowDot />
      </section>
      <NextPage href="/projeler" title="Projeler" line="Yazmadan önce yaptıklarımıza bakmak istersen." color="var(--paper-2)" ink="var(--ink)" flood="var(--paper)" />
    </main>
  );
}
