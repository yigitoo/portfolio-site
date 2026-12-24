"use client";
import { useImperativeHandle } from "react";
import { gsap } from "@/lib/gsap";
import type { SceneProps } from "./types";

export function FeasmScene({ ref }: SceneProps) {
  useImperativeHandle(ref, () => ({ enter: () => gsap.timeline(), portal: () => null }));
  return null;
}
