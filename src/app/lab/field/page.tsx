import { ThermalField } from "@/components/core/ThermalField";
export default function Page() {
  return (
    <main className="relative min-h-[100svh] text-[#f3eef6]">
      <ThermalField />
      <h1 className="display gutter relative pt-40 text-8xl">Birlikte bir şeyler yapalım</h1>
      <p className="gutter relative pt-8 text-xl">Okunurluk denemesi için kısa bir metin.</p>
    </main>
  );
}
