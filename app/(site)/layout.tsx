import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bebas_Neue, DM_Mono, IBM_Plex_Serif, Instrument_Sans, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/config";
import { JsonLd, organizationId, siteOrigin } from "@/lib/seo";

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  preload: false,
  variable: "--font-body",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});

const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  preload: false,
  variable: "--font-dm-mono",
});

const ibmPlexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "Serio.Social — Technology, creativity and growth",
  description:
    "Serio Social connects websites, marketing, creative production, customer communication, business workflows and digital physical touchpoints across industries.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${instrumentSerif.variable} ${instrumentSans.variable} ${mono.variable} ${ibmPlexSerif.variable}`}
    >
      <body className="bg-ink text-[#fcfcfc] font-body antialiased selection:bg-signal selection:text-black">
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": organizationId,
          name: "Serio Social",
          url: siteOrigin,
          logo: `${siteOrigin}/logo.png`,
          email: SITE.emails.hello,
        }} />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
