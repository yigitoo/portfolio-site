"use client";
import { useImperativeHandle } from "react";
import { gsap } from "@/lib/gsap";
import type { SceneProps } from "./types";

export function LeashScene({ ref }: SceneProps) {
  useImperativeHandle(ref, () => ({ enter: () => gsap.timeline(), portal: () => null }));
  return null;
}
