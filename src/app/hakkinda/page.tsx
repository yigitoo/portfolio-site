import type { Metadata } from "next";
import { cover } from "@/components/studio/fields";
import { NextPage } from "@/components/studio/NextPage";
import { Portrait } from "@/components/studio/Portrait";
import { Steps } from "@/components/studio/Steps";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: `Hakkında | ${site.brand}` },
  description: "Yiğit Gümüş kim, işler nasıl yapılıyor.",
};

export default function AboutPage() {
  return (
    <main>
      <Portrait />
      <Steps />
      <NextPage href="/hizmetler" title="Hizmetler" line="Bu masadan neler çıktığına bak." {...cover} />
    </main>
  );
}
