import type { Metadata } from "next";
import { Anton, DM_Sans, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import styles from "./tap.module.css";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--tap-wordmark" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--tap-body" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["500", "600"], variable: "--tap-serif" });

export const metadata: Metadata = {
  title: "Serio Tap | One tap. Endless possibilities.",
  description: "Experience how a single NFC tap opens menus, reviews, catalogues and bookings for your customers.",
  alternates: { canonical: "https://www.serio.social/tap" },
  icons: { icon: "/logo-mark.png" },
};

export default function TapLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${dmSans.variable} ${playfair.variable} ${styles.document}`}>
      <body className={styles.body}>{children}</body>
    </html>
  );
}
