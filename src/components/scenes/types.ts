import type { RefObject } from "react";
import type { gsap } from "@/lib/gsap";

/**
 * Sahne sözleşmesi. Her sahne tam ekran bir proje panosudur; arka plan rengini Stage verir.
 * - enter(): sahnenin kaydırmaya bağlanacak giriş timeline'ı. 0-1 birim süre, durdurulmamış, ScrollTrigger'sız.
 *   Başlangıç durumu timeline içinde fromTo ile verilir; geri sarılabilir olmalıdır.
 * - portal(): bir sonraki projenin renginin doğacağı nokta (logonun içindeki daire vb.).
 */
export type SceneHandle = {
  enter: () => gsap.core.Timeline;
  portal: () => Element | null;
};
export type SceneProps = { ref: RefObject<SceneHandle | null> };
