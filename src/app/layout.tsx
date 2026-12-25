import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { FloodProvider } from "@/components/core/Flood";
import { Heat } from "@/components/core/Heat";
import { SmoothScroll } from "@/components/core/SmoothScroll";
import { Nav } from "@/components/core/Nav";
import { palette, site } from "@/data/site";
import "./globals.css";

const mona = Mona_Sans({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-mona", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.brand}` },
  description: site.description,
  applicationName: site.brand,
  authors: [{ name: site.name, url: site.url }],
  // "./" her sayfada o sayfanın kendi adresine çözülür
  alternates: { canonical: "./" },
  openGraph: { type: "website", locale: "tr_TR", siteName: site.brand, url: "./" },
  twitter: { card: "summary_large_image", site: "@yigito_dev", creator: "@yigito_dev" },
};
export const viewport: Viewport = { viewportFit: "cover", themeColor: palette.paper };

// Varsayılan koyu. Ziyaretçi açık temayı seçtiyse ilk boyamadan önce uygulanır, açılışta renk sıçramaz.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" data-theme="dark" className={mona.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <FloodProvider>
          <SmoothScroll />
          <Heat />
          <Nav />
          {children}
        </FloodProvider>
      </body>
    </html>
  );
}
