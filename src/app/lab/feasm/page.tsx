"use client";
import { FeasmScene } from "@/components/scenes/feasm";
import { SceneLab } from "@/components/scenes/SceneLab";
export default function Page() {
  return <SceneLab slug="feasm" Scene={FeasmScene} />;
}
