"use client";
import { LeashScene } from "@/components/scenes/leash";
import { SceneLab } from "@/components/scenes/SceneLab";
export default function Page() {
  return <SceneLab slug="leash" Scene={LeashScene} />;
}
