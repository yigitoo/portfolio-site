import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { FloodProvider } from "@/components/core/Flood";
import { SmoothScroll } from "@/components/core/SmoothScroll";
import { Nav } from "@/components/core/Nav";
import { site } from "@/data/site";
import "./globals.css";

const mona = Mona_Sans({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-mona", display: "swap" });

export const metadata: Metadata = { title: site.title, description: site.description };
export const viewport: Viewport = { viewportFit: "cover" };

// İlk boyamadan önce temayı uygular, böylece açılışta renk sıçraması olmaz
const themeScript = `try{var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={mona.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <FloodProvider>
          <SmoothScroll />
          <Nav />
          {children}
        </FloodProvider>
      </body>
    </html>
  );
}
