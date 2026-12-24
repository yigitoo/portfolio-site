"use client";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useLayoutEffect } from "react";
import { setNavInk } from "@/components/core/navInk";
import { scrollToTarget } from "@/components/core/SmoothScroll";
import { ThermalField } from "@/components/core/ThermalField";
import { site } from "@/data/site";
import s from "./contact.module.css";
import { ContactForm } from "./ContactForm";
import { LIGHT } from "./fields";

/** contact.module.css ile aynı koşul: form ekrana sığıyorsa sahne yapışır, sıradaki sayfanın panosu üstüne gelir */
const FITS = "(min-width: 1024px) and (min-height: 780px)";

/** Isı alanının üstünde tek cümle ve form */
export function Invitation() {
  useLayoutEffect(() => {
    // Sahne yapışmıyorsa yazılar menünün altından geçer: menü kendi zemininde kalır
    const fits = matchMedia(FITS);
    const paint = () => setNavInk(fits.matches ? LIGHT : null);
    paint();
    fits.addEventListener("change", paint);
    return () => {
      fits.removeEventListener("change", paint);
      setNavInk(null);
    };
  }, []);

  return (
    <section
      className={`gutter ${s.page}`}
      // Pano üstteyken klavyeyle geri dönülürse odaklanan alan yeniden görünür
      onFocus={(e) => matchMedia(FITS).matches && e.target.matches(":focus-visible") && scrollY > 0 && scrollToTarget(0)}
    >
      <ThermalField />
      <div className={s.intro}>
        <h1 className={`display ${s.title}`}>
          <span className={s.rise}>Bir cümle</span>{" "}
          <span className={s.rise}>
            yeter<span className="sr-only">.</span>
            <i aria-hidden className={s.dot} />
          </span>
        </h1>
        <p className={s.line}>Ne yapmak istediğini yaz, gerisini birlikte netleştirelim.</p>
      </div>
      <div className={s.form}>
        <ContactForm />
      </div>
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
    </section>
  );
}
