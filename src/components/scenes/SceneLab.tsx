"use client";
import { useRef, type ComponentType } from "react";
import { bySlug } from "@/data/projects";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { SceneHandle, SceneProps } from "./types";

/** Geliştirme aracı: tek sahneyi pinlenmiş panoda kaydırarak dener. */
export function SceneLab({ slug, Scene }: { slug: string; Scene: ComponentType<SceneProps> }) {
  const p = bySlug(slug)!;
  const handle = useRef<SceneHandle>(null);
  const wrap = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    ScrollTrigger.create({ trigger: wrap.current, start: "top top", end: "+=150%", pin: true, scrub: 0.6, animation: handle.current!.enter() });
  }, { scope: wrap });
  return (
    <main>
      <div ref={wrap} className="relative h-[100svh] overflow-clip" style={{ background: p.background ?? p.color, color: p.ink }}>
        <div className="absolute inset-0 grid place-items-center"><Scene ref={handle} /></div>
      </div>
      <div className="h-[60svh]" />
    </main>
  );
}
