import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Serio.Social — You run the business. We run the ads.",
  description:
    "Serio Social builds digital infrastructure, lead capture systems, and physical NFC integrations for clinics, cafes, gyms, and local brands.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-ink text-[#fcfcfc] font-body antialiased selection:bg-signal selection:text-black">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
