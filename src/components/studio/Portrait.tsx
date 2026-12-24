import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { about, site } from "@/data/site";
import s from "./portrait.module.css";

/** Hakkında sayfasının tamamı: ad, tek cümle ve fotoğraf */
export function Portrait() {
  const [first, last] = site.name.split(" ");
  return (
    <section className={`gutter ${s.page}`}>
      <div className={s.text}>
        <h1 className={`display ${s.name}`}>
          <span className={s.line}><span>{first}</span></span>{" "}
          <span className={s.line}><span>{last}</span></span>
        </h1>
        <div className={s.rest}>
          <p className={s.about}>{about}</p>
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
      <div className={s.frame}>
        <Image src="/yigito/portre.webp" alt="Yiğit Gümüş'ün portresi" width={1600} height={1600} priority sizes="(min-width: 900px) 40vw, 92vw" className={s.photo} />
      </div>
    </section>
  );
}
