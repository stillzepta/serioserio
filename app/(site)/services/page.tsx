import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PrototypeVisual from "@/components/home/PrototypeVisual";
import styles from "@/components/services/service-pages.module.css";
import { SERVICE_GROUPS } from "@/components/home/data";
import { SERVICES } from "@/lib/services";

export const metadata = pageMetadata(
  "/services",
  "Services — Serio.Social",
  "Explore Serio Social’s technology, marketing, creative and growth services for local businesses.",
);

export default function ServicesPage() {
  return (
    <main className={styles.page}>
      <section className={styles.overview}>
        <div className={styles.inner}>
          <div className={styles.overviewLead}>
            <p className={styles.eyebrow}>All services · Ten capabilities</p>
            <h1 className={styles.overviewTitle}>
              One partner.
              <br />
              <em>A complete ecosystem.</em>
            </h1>
            <p>
              Technology, creativity and intelligence. Working together for your business.
            </p>
          </div>

          <div className={styles.overviewGroups}>
            {SERVICE_GROUPS.map((group, groupIndex) => {
              const services = SERVICES.filter((service) => service.group === groupIndex);

              return (
                <section
                  className={styles.overviewGroup}
                  key={group}
                  aria-labelledby={`service-group-${groupIndex}`}
                >
                  <div className={styles.groupHeading}>
                    <h2 id={`service-group-${groupIndex}`}>{group}</h2>
                    <span className={styles.groupIndex}>
                      {String(groupIndex + 1).padStart(2, "0")} / {String(SERVICE_GROUPS.length).padStart(2, "0")}
                    </span>
                  </div>
                  <div className={styles.serviceList}>
                    {services.map((service) => (
                      <article
                        className={styles.serviceItem}
                        id={service.legacyAnchor}
                        key={service.id}
                      >
                        <Link className={styles.serviceLink} href={service.route}>
                          <span className={styles.serviceIndex}>
                            {String(SERVICES.indexOf(service) + 1).padStart(2, "0")}
                          </span>
                          <h3>{service.title}</h3>
                          <span className={styles.serviceArrow} aria-hidden="true">↗</span>
                          <span className={styles.serviceThumb}>
                            <PrototypeVisual
                              name={service.visual}
                              label={service.visualLabel}
                              decorative
                            />
                          </span>
                          <p>{service.description}</p>
                        </Link>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.closing}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Not sure where to start?</p>
          <h2 className={styles.ctaHeading}>
            Let’s find the right mix
            <em> for your business.</em>
          </h2>
          <div className={styles.closingActions}>
            <Link href="/contact" className={styles.primaryCta}>
              Book a consultation <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
