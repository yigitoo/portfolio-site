import { Contact } from "@/components/home/Contact";
import { Craft } from "@/components/home/Craft";
import { Opening } from "@/components/home/Opening";
import { Stage } from "@/components/home/Stage";

export default function Home() {
  return (
    <main>
      <Opening />
      <Stage />
      <Craft />
      <Contact />
    </main>
  );
}
