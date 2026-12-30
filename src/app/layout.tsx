import type { Metadata } from "next";
import { Geist, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import SkipLink from "@/components/layout/SkipLink";
import EditorialRevealObserver from "@/components/motion/EditorialRevealObserver";
import ScrollAmbientGradient from "@/components/motion/ScrollAmbientGradient";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bernacle.com"),
  title: {
    default: "BERNACLE — AI Engineering & Technology Studio",
    template: "%s — BERNACLE",
  },
  description:
    "Bernacle designs and builds intelligent software systems that turn fragmented data, complex documents, and repetitive business workflows into reliable, usable technology.",
  openGraph: {
    type: "website",
    siteName: "BERNACLE",
    title: "BERNACLE — AI Engineering & Technology Studio",
    description:
      "Bernacle designs and builds intelligent software systems that turn fragmented data, complex documents, and repetitive business workflows into reliable, usable technology.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BERNACLE — AI Engineering & Technology Studio",
    description:
      "Bernacle designs and builds intelligent software systems that turn fragmented data, complex documents, and repetitive business workflows into reliable, usable technology.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${ibmPlexMono.variable}`}>
      <body>
        <SkipLink />
        <ScrollAmbientGradient />
        <EditorialRevealObserver />
        <SiteHeader />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
