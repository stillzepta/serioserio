import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import AboutComposition from "@/components/pages/AboutComposition";
import styles from "@/components/pages/content-pages.module.css";
import { HOME_SERVICES, SERVICE_GROUPS } from "@/components/home/data";

export const metadata = pageMetadata(
  "/about",
  "About — Serio.Social",
  "Serio Social is an integrated business growth partner combining technology, marketing, creativity and intelligent business solutions.",
);

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <section className={styles.aboutSection}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>About Serio Social</p>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutVisual}>
              <AboutComposition />
            </div>
            <div className={styles.aboutCopy}>
              <h1 className={styles.aboutTitle}>
                Technology, creativity <em>and intelligence.</em>
              </h1>
              <p className={styles.aboutLead}>
                Serio Social is an integrated business growth partner. We combine
                technology, marketing, creativity and intelligent business
                solutions to help businesses build and connect complete
                ecosystems.
              </p>
              <p className={styles.aboutApproach}>
                Our approach is business-first: understand the goal, choose the
                right mix of services, and make the work and its results easy to
                understand.
              </p>

              <div className={styles.capabilities} aria-label="Our capabilities">
                {SERVICE_GROUPS.map((group, groupIndex) => (
                  <div className={styles.capability} key={group}>
                    <h2>{group}</h2>
                    <p>
                      {HOME_SERVICES
                        .filter((service) => service.group === groupIndex)
                        .map((service) => service.title)
                        .join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.aboutPhilosophy} aria-labelledby="philosophy-title">
        <div className={`${styles.inner} ${styles.philosophyGrid}`}>
          <div>
            <p className={styles.eyebrow}>Our philosophy</p>
            <h2 id="philosophy-title">Build the system around the business.</h2>
          </div>
          <p>
            Growth is not one channel in isolation. We start with what the
            business is trying to do, then connect the useful pieces across
            discovery, customer experience and follow-through.
          </p>
        </div>
      </section>

      <section className={styles.aboutCta}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Start a conversation</p>
          <h2>Let’s find the right next step.</h2>
          <Link href="/contact#audit" className={styles.primaryCta}>
            Talk to Serio <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
