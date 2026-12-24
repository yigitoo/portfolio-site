"use client";
import type { ComponentProps } from "react";
import { FloodLink } from "@/components/core/Flood";
import { scrollToTarget } from "@/components/core/SmoothScroll";

/** Pano sayfanın altında yapışkan durduğu için klavye odağı tarayıcıyı kaydırmaz; sayfanın sonuna biz ineriz. */
export function NextLink(props: ComponentProps<typeof FloodLink>) {
  return (
    <FloodLink
      {...props}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && scrollToTarget(document.documentElement.scrollHeight)}
    />
  );
}
