import type { Metadata } from "next";
import { cover } from "@/components/studio/fields";
import { NextPage } from "@/components/studio/NextPage";
import { Portrait } from "@/components/studio/Portrait";
import { Steps } from "@/components/studio/Steps";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: `Stüdyo | ${site.brand}` },
  description: "yigito, Yiğit Gümüş'ün kurduğu ürün, marka ve yazılım stüdyosu. Kim olduğumuz ve nasıl çalıştığımız.",
};

export default function StudioPage() {
  return (
    <main>
      <Portrait />
      <Steps />
      <NextPage href="/hizmetler" title="Hizmetler" line="Bu masadan neler çıktığına bak." {...cover} />
    </main>
  );
}
