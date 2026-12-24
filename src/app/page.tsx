import { Contact } from "@/components/home/Contact";
import { Craft } from "@/components/home/Craft";
import { Opening } from "@/components/home/Opening";
import { Stage } from "@/components/home/Stage";
import { personJsonLd } from "@/data/site";

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
      <Opening />
      <Stage />
      <Craft />
      <Contact />
    </main>
  );
}
