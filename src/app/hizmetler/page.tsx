import type { Metadata } from "next";
import { Footer } from "@/components/core/Footer";
import { NextPage } from "@/components/studio/NextPage";
import { Temperatures } from "@/components/studio/Temperatures";
import { services, site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: `Hizmetler | ${site.brand}` },
  description: `${services.map((s) => s.name).join(", ")}: yigito'nun yaptığı işler ve kapsamları.`,
};

export default function ServicesPage() {
  return (
    <main>
      <Temperatures>
        <NextPage href="/iletisim" title="İletişim" line="Hangisine ihtiyacın olduğunu bilmiyorsan da olur. Anlat, birlikte bulalım." color="var(--paper-2)" ink="var(--ink)" flood="var(--paper)" />
        <Footer current="/hizmetler" />
      </Temperatures>
    </main>
  );
}
