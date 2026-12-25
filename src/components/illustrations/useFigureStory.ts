import type { RefObject } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { createFigure } from "./figure";
import { only, sceneNames } from "./scenes";

/** Bir sahneden ötekine geçiş, bir hizmetin süresinin bu kadarını kaplar; kalanında çizim durur */
const CHANGE = 0.5;

/**
 * Hizmetler sayfasındaki tek çizim. unit, bir hizmetin piksel cinsinden kaydırma payı:
 * i. sahne (i + 1) * unit'te kurulmuş olur, parçalar kapaktan ayrılırken dağınıktır.
 */
export function useFigureStory(root: RefObject<HTMLElement | null>, unit: () => number) {
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const box = root.current!.querySelector<HTMLElement>("[data-live]")!;
        const svg = box.querySelector<SVGSVGElement>("[data-figure]")!;
        const render = createFigure(svg);
        // Dizi değil nesne: gsap sayı dizisini hedef olarak tanıyıp üstüne yazamıyor
        const weights: Record<number, number> = { ...only(-1) };
        const state = { run: 0 };
        // Anahtarlar tek tek okunur: gsap hedef nesneye kendi alanını da ekler
        const draw = () => void render(only(-1).map((_, i) => weights[i]), state.run);
        draw();

        const story = gsap.timeline({
          defaults: { ease: "sine.inOut", duration: CHANGE },
          onUpdate: draw,
          scrollTrigger: { trigger: root.current, start: 0, end: () => `+=${unit() * (sceneNames.length + 0.4)}`, scrub: 0.3, invalidateOnRefresh: true },
        });
        story.fromTo(box, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, CHANGE + 0.2);
        // İlk toplanma, kapağın cümlesi çekilince başlar
        sceneNames.forEach((_, i) => story.to(weights, { ...Object.fromEntries(only(i).entries()), duration: i ? CHANGE : 0.35 }, i ? i + 1 - CHANGE : 0.7));
        story.to(state, { run: 1, duration: 0.35 }, sceneNames.length + 0.05);
      });
    },
    { scope: root },
  );
}
