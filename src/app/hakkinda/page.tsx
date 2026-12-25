import type { Metadata } from "next";
import { cover } from "@/components/studio/fields";
import { NextPage } from "@/components/studio/NextPage";
import { Portrait } from "@/components/studio/Portrait";
import { about, site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: `Hakkında | ${site.brand}` },
  description: `${site.name}. ${about}`,
};

export default function AboutPage() {
  return (
    <main>
      <Portrait />
      <NextPage href="/hizmetler" title="Hizmetler" line="Neler yapıyoruz" {...cover} />
    </main>
  );
}
