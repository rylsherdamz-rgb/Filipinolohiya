import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Archivo, Bricolage_Grotesque, Source_Serif_4 } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
/* the dramatic display face: big terms and headings */
const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-display", display: "swap" });
const serif = Source_Serif_4({
  subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"],
  variable: "--font-serif", display: "swap",
});

const base = process.env.NEXT_PUBLIC_BASE ?? "";
const site = "https://rylsherdamz-rgb.github.io/Filipinolohiya/";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Filipinolohiya — BSCS 1-3",
  description: "158 salitang teknikal, pinili at ipinaliwanag ng 54 na estudyante ng BSCS 1-3.",
  icons: { icon: `${base}/brand/mark.svg`, apple: `${base}/brand/mark.svg` },
  openGraph: {
    title: "Filipinolohiya",
    description: "158 salitang teknikal, pinili at ipinaliwanag ng BSCS 1-3.",
    images: [{ url: "brand/og.png", width: 1200, height: 630 }],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0A1F5C", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fil" className={`${archivo.variable} ${display.variable} ${serif.variable}`}>
      <body>
        {children}
        {/* Vercel Web Analytics; the GitHub Pages build (with a base path) has no /_vercel endpoint, so skip it there */}
        {!base && <Analytics />}
      </body>
    </html>
  );
}
