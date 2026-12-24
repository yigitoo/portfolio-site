"use client";
import { GiotScene } from "@/components/scenes/giot";
import { SceneLab } from "@/components/scenes/SceneLab";
export default function Page() {
  return <SceneLab slug="giot" Scene={GiotScene} />;
}
