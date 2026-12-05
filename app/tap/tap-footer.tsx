import { DM_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { contactHref } from "./data";
import { TapWordmark } from "./wordmark";
import styles from "./tap.module.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], preload: false, variable: "--tap-footer-serif" });
const sans = Instrument_Sans({ subsets: ["latin"], preload: false, variable: "--tap-footer-sans" });
const mono = DM_Mono({ subsets: ["latin"], weight: "500", preload: false, variable: "--tap-footer-mono" });

const capabilities = [
  ["Technology & Infrastructure", "/services#web-infrastructure"],
  ["Marketing & Creative", "/services#media-marketing"],
  ["Growth & Intelligence", "/services"],
  ["All services", "/services"],
] as const;

const whatsappHref = `${SITE.whatsappUrl}?${new URLSearchParams({
  text: "Hi Serio Social! I'm interested in NFC solutions for my business. I'd like to know more.",
})}`;

export function TapFooter() {
  return (
    <footer className={`${styles.footer} ${serif.variable} ${sans.variable} ${mono.variable}`}>
      <div className={styles.inner}>
        <div className={`${styles.footerLead} ${styles.reveal}`}>
          <h2>Ready to tap into <em>growth?</em></h2>
          <Link href={contactHref} className={styles.outline}>Let’s talk business <span aria-hidden="true">↗</span></Link>
        </div>
        <div className={`${styles.footerGrid} ${styles.reveal} ${styles.stagger}`}>
          <div className={styles.footerBrand}>
            <Link href="/" className={styles.footerLogo}>
              <TapWordmark />
            </Link>
            <p>Technology, marketing and creative strategy for growing businesses.</p>
            <p className={styles.sisterCompany}>
              <a href={SITE.sisterCompany.url} target="_blank" rel="noopener noreferrer">{SITE.sisterCompany.name}</a>
              <br />{SITE.sisterCompany.blurb}
            </p>
          </div>
          <nav aria-label="Capabilities">
            <h3>Capabilities</h3>
            <ul>{capabilities.map(([label, href]) => (
              <li key={label}><Link href={href}>{label}</Link></li>
            ))}</ul>
          </nav>
          <nav aria-label="Explore">
            <h3>Explore</h3>
            <ul>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/#services">Business solutions</Link></li>
              <li><Link href="/blog">The Serio Journal</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <div>
            <h3>Get in touch</h3>
            <address>
              <a href={`mailto:${SITE.emails.hello}`}>{SITE.emails.hello}</a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden="true">↗</span></a>
            </address>
          </div>
        </div>
        <div className={styles.footerEnd}>
          <small>© Serio Social</small>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
