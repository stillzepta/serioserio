import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PrototypeVisual from "@/components/home/PrototypeVisual";
import NfcEnquiryForm from "@/components/services/NfcEnquiryForm";
import ServiceDemo from "@/components/services/ServiceDemo";
import styles from "@/components/services/service-pages.module.css";
import { SERVICE_GROUPS } from "@/components/home/data";
import { getServiceBySlug, SERVICES } from "@/lib/services";
import { SITE } from "@/lib/config";
import { breadcrumb, JsonLd, organizationId, pageMetadata, siteOrigin } from "@/lib/seo";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return pageMetadata(service.route, `${service.title} — Serio.Social`, service.description);
}

function getWhatsAppHref(serviceTitle: string) {
  const message = `Hello Serio Social, I'm interested in ${serviceTitle}. I'd like to discuss how it could support my business.`;
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const serviceNumber = String(SERVICES.indexOf(service) + 1).padStart(2, "0");
  const isNfcService = service.id === "nfc";

  return (
    <main className={styles.page}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.title,
        description: service.description,
        url: new URL(service.route, siteOrigin).href,
        provider: { "@id": organizationId },
      }} />
      <JsonLd data={breadcrumb([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.title, path: service.route },
      ])} />
      <section className={styles.hero}>
        <div className={`${styles.inner} ${styles.heroGrid}`}>
          <div>
            <p className={styles.eyebrow}>
              Service {serviceNumber} / {String(SERVICES.length).padStart(2, "0")} · {SERVICE_GROUPS[service.group]}
            </p>
            <h1 className={styles.serviceIdentity}>{service.title}</h1>
            <p className={styles.heroHeadline}>{service.headline}</p>
            <p className={styles.heroDescription}>
              {isNfcService
                ? "Connect a physical touchpoint to a configured digital destination, such as a menu, review page or business profile."
                : service.description}
            </p>
            <div className={styles.heroActions}>
              <Link href="/contact" className={styles.primaryCta}>
                Discuss {service.title} <span aria-hidden="true">↗</span>
              </Link>
              {isNfcService && (
                <Link href="/tap" className={styles.nfcExperienceCta}>
                  Experience NFC <span aria-hidden="true">↗</span>
                </Link>
              )}
              <a
                href={getWhatsAppHref(service.title)}
                className={styles.secondaryCta}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <PrototypeVisual
              name={service.visual}
              label={service.visualLabel}
              decorative
              priority
            />
          </div>
        </div>
      </section>

      <section className={styles.offerings} aria-labelledby="service-offerings-title">
        <div className={styles.inner}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.eyebrow}>What we offer</p>
              <h2 id="service-offerings-title">Built around your business.</h2>
            </div>
            <span className={styles.capabilityCount}>
              {service.offerings.length} capabilities
            </span>
          </div>

          <div className={styles.offerGrid}>
            {service.offerings.map((offering, index) => (
              <article className={styles.offer} key={offering.title}>
                <span className={styles.offerIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{offering.title}</h3>
                <p>{offering.description}</p>
              </article>
            ))}
          </div>

          {["web", "ai"].includes(service.id) && (
            <ServiceDemo serviceId={service.id} />
          )}
        </div>
      </section>

      {isNfcService && (
        <section className={styles.nfcHow} aria-labelledby="nfc-how-title">
          <div className={styles.inner}>
            <p className={styles.eyebrow}>How NFC works</p>
            <h2 className={styles.nfcHowHeading} id="nfc-how-title">
              A simple tap. A useful next step.
            </h2>
            <ol className={styles.nfcSteps}>
              <li className={styles.nfcStep}>
                <span className={styles.nfcStepNumber}>01</span>
                <h3>Tap the touchpoint.</h3>
                <p>
                  A customer taps an NFC-enabled smartphone against an NFC card or stand.
                </p>
              </li>
              <li className={styles.nfcStep}>
                <span className={styles.nfcStepNumber}>02</span>
                <h3>Open the destination.</h3>
                <p>
                  On compatible devices with NFC available, the configured digital destination opens.
                  Behavior can vary with device settings.
                </p>
              </li>
              <li className={styles.nfcStep}>
                <span className={styles.nfcStepNumber}>03</span>
                <h3>Continue online.</h3>
                <p>
                  Customers can reach a menu, business profile, review page, booking page or another
                  supported experience.
                </p>
              </li>
            </ol>
          </div>
        </section>
      )}

      <section className={styles.benefits} aria-labelledby="service-benefits-title">
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Business benefits</p>
          <h2 className={styles.benefitsHeading} id="service-benefits-title">
            {service.outcome}
          </h2>
          <div className={styles.benefitGrid}>
            {service.benefits.map((benefit, index) => (
              <p className={styles.benefit} key={benefit}>
                <span className={styles.offerIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <br />
                {benefit}
              </p>
            ))}
          </div>
        </div>
      </section>

      {isNfcService && <NfcEnquiryForm />}

      <section className={styles.closing}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Discuss</p>
          <h2 className={styles.ctaHeading}>
            {service.title}
            <em>.</em>
          </h2>
          <div className={styles.closingActions}>
            <Link href="/contact" className={styles.primaryCta}>
              Book a consultation <span aria-hidden="true">↗</span>
            </Link>
            <a
              href={getWhatsAppHref(service.title)}
              className={styles.secondaryCta}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
