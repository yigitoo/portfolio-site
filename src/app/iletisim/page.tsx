import type { Metadata } from "next";
import { Footer } from "@/components/core/Footer";
import { Invitation } from "@/components/studio/Invitation";
import { NextPage } from "@/components/studio/NextPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: `İletişim | ${site.brand}` },
  description: "Aklındaki işi yigito'ya anlat. Bir cümle yeter.",
};

export default function ContactPage() {
  return (
    <main>
      <Invitation />
      <NextPage href="/projeler" title="Projeler" line="Yazmadan önce yaptıklarımıza bakmak istersen." color="var(--paper-2)" ink="var(--ink)" flood="var(--paper)" />
      <div className="relative">
        <Footer current="/iletisim" />
      </div>
    </main>
  );
}
