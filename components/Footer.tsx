import Link from "next/link";
import Logo from "@/components/Logo";
import styles from "@/components/site-chrome.module.css";
import { SERVICE_GROUPS } from "@/components/home/data";
import { SITE } from "@/lib/config";
import { privacyPolicyPath, privacyPolicyVisible } from "@/lib/privacy-policy";
import { refundPolicyPath, refundPolicyVisible } from "@/lib/refund-cancellation";
import { termsConditionsPath, termsConditionsVisible } from "@/lib/terms-conditions";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <section className={styles.footerCta} aria-labelledby="footer-heading">
          <h2 id="footer-heading">
            Let’s make
            <br />
            <em>some serious noise.</em>
          </h2>
          <Link href="/contact" className={styles.footerCtaLink}>
            Let’s talk business <span aria-hidden="true">↗</span>
          </Link>
        </section>

        <div className={styles.footerColumns}>
          <div className={styles.footerBrand}>
            <Link href="/" prefetch={false} className={styles.brand} aria-label="Serio Social home">
              <Logo size={32} className={styles.brandMark} preload={false} />
              <span className={styles.wordmark}>
                {SITE.name}<span>.</span>{SITE.nameAccent}
              </span>
            </Link>
            <p>
              An integrated business growth partner combining technology,
              marketing, creativity and intelligent solutions.
            </p>
          </div>

          <div className={styles.footerColumn}>
            <h2>Capabilities</h2>
            <div className={styles.footerLinks}>
              {SERVICE_GROUPS.map((group) => (
                <Link href="/services" key={group}>{group}</Link>
              ))}
              <Link href="/services">All services</Link>
            </div>
          </div>

          <div className={styles.footerColumn}>
            <h2>Explore</h2>
            <div className={styles.footerLinks}>
              <Link href="/about">About us</Link>
              <Link href="/#solutions">Business solutions</Link>
              <Link href="/blog">The Serio Journal</Link>
              <Link href="/contact">Contact</Link>
              {privacyPolicyVisible && <Link href={privacyPolicyPath}>Privacy Policy</Link>}
              {termsConditionsVisible && <Link href={termsConditionsPath}>Terms &amp; Conditions</Link>}
              {refundPolicyVisible && <Link href={refundPolicyPath}>Refund &amp; Cancellation Policy</Link>}
              <a href={SITE.sisterCompany.url} target="_blank" rel="noreferrer">
                {SITE.sisterCompany.name} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className={styles.footerColumn}>
            <h2>Get in touch</h2>
            <div className={styles.footerLinks}>
              <a href={`mailto:${SITE.emails.hello}`}>{SITE.emails.hello}</a>
              <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a href={`mailto:${SITE.emails.office}`}>Krishna · Director</a>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} SERIO SOCIAL. ALL RIGHTS RESERVED.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
