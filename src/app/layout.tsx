import type { Metadata, Viewport } from "next";
import { Albert_Sans, Instrument_Sans, Lexend, Libre_Bodoni } from "next/font/google";
import localFont from "next/font/local";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/data/site";
import "./globals.css";

// The five families the Framer site uses, all served from this site.
// Inter is self-hosted because Framer mixes versions: weight 600 is Inter 3.x, every
// other weight matches the current variable Inter (see src/fonts/inter/README.md).
const inter = localFont({
  src: [
    { path: "../fonts/inter/Inter-Variable-latin.woff2", weight: "100 599", style: "normal" },
    { path: "../fonts/inter/Inter-3.19-SemiBold-latin.woff2", weight: "600", style: "normal" },
    { path: "../fonts/inter/Inter-Variable-latin.woff2", weight: "601 900", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});
// The others come from Google Fonts at build time via next/font.
const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
const libreBodoni = Libre_Bodoni({ subsets: ["latin"], variable: "--font-bodoni" });
const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend" });
const albertSans = Albert_Sans({ subsets: ["latin"], variable: "--font-albert" });

const ogImage = "/images/logo.jpeg";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.fanoosensemble.com"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: { icon: "/images/logo.jpeg" },
  openGraph: { type: "website", title: SITE_TITLE, description: SITE_DESCRIPTION, images: [ogImage] },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION, images: [ogImage] },
};

export const viewport: Viewport = { width: "device-width" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [inter, instrumentSans, libreBodoni, lexend, albertSans].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts}>
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
