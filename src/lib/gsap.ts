"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, CustomEase, DrawSVGPlugin, MorphSVGPlugin);

CustomEase.create("out", "0.16,1,0.3,1");
CustomEase.create("inOut", "0.76,0,0.24,1");
// Hafif taşıp yerine oturan "düşme" eğrisi: işaretler ve logolar için ortak karakter
CustomEase.create("land", "M0,0 C0.2,0 0.26,1.09 0.48,1.09 0.66,1.09 0.7,1 1,1");

ScrollTrigger.config({ ignoreMobileResize: true });
gsap.defaults({ ease: "out", duration: 0.9 });

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const REDUCED = "(prefers-reduced-motion: reduce)";
export { gsap, ScrollTrigger, SplitText, useGSAP };
