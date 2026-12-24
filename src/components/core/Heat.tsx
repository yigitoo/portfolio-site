"use client";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

// Portrenin ısı yolu: kırmızı, turuncu, sarı, yeşil, camgöbeği. Duraklar OKLab'da eşit aralıklı, renk her yerde aynı hızda kayar.
// Mavi yok: --dot-ink yazısı üstünde okunmaz. Açık temada sarı ve camgöbeği kâğıtta kaybolmasın diye tonlar koyudur.
const DARK = ["#ff1700", "#fe5601", "#fe7902", "#ff9801", "#ffb500", "#ffd001", "#ebe00c", "#b9e01c", "#7bde31", "#1cdb50", "#06e190", "#00e3c3", "#00e3f1"];
const LIGHT = ["#ff1700", "#f74a00", "#ee6700", "#e37d00", "#d69000", "#bf9c05", "#9fa210", "#7ba618", "#48a830", "#0fa851", "#02a878", "#00a697", "#00a3b4"];
const dark = gsap.utils.interpolate(DARK);
const light = gsap.utils.interpolate(LIGHT);

/** Yolun tamamı en az bu kadar ekran sürer: kısa sayfalar yalnızca başını görür, renk hiçbir yerde hızlanmaz */
const SCREENS = 9;

/** Sayfa ilerledikçe --dot soğur (globals.css temaya göre birini seçer). Hareket azaltılmışsa ya da JS yoksa kırmızı kalır. */
export function Heat() {
  useGSAP(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      let last = "";
      const paint = (self: ScrollTrigger) => {
        const t = Math.min(1, Math.max(0, self.scroll() / Math.max(self.end, SCREENS * innerHeight)));
        const now = dark(t);
        // Bütün sayfa bu değişkeni miras alır: renk gerçekten değişmediyse yazılmaz
        if (now === last) return;
        last = now;
        root.style.setProperty("--heat", now);
        root.style.setProperty("--heat-deep", light(t));
      };
      const trigger = ScrollTrigger.create({ start: 0, end: "max", onUpdate: paint, onRefresh: paint });
      return () => {
        trigger.kill();
        root.style.removeProperty("--heat");
        root.style.removeProperty("--heat-deep");
      };
    });
  });
  return null;
}
