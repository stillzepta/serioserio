import { pageMetadata } from "@/lib/seo";
import styles from "@/components/pages/content-pages.module.css";
import IntakeForm from "@/components/IntakeForm";
import { SITE } from "@/lib/config";

export const metadata = pageMetadata(
  "/contact",
  "Contact — Serio.Social",
  "Tell Serio Social about your business and the growth support you are looking for.",
);

const contactMessage =
  "Hello Serio Social, I'd like to enquire about support for my business. Can we discuss the next steps?";
const whatsappHref = `${SITE.whatsappUrl}?text=${encodeURIComponent(contactMessage)}`;

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <section id="contact" className={styles.contactSection}>
        <div className={`${styles.inner} ${styles.contactGrid}`}>
          <div className={styles.contactIntro}>
            <p className={styles.eyebrow}>Contact · Let’s talk</p>
            <h1 className={styles.contactTitle}>
              Let’s make <em>some serious noise.</em>
            </h1>
            <p className={styles.contactLead}>
              Tell us about your business, what you are working toward, or the
              service you would like to explore.
            </p>
            <div className={styles.contactLinks}>
              <a href={`mailto:${SITE.emails.hello}`}>
                {SITE.emails.hello} <span aria-hidden="true">↗</span>
              </a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div id="audit" className={styles.contactFormSection}>
            <p className={styles.eyebrow}>Business enquiry</p>
            <h2>Where can we help?</h2>
            <p className={styles.contactFormLead}>
              Share a few details and we’ll follow up using the contact
              information you provide.
            </p>
            <IntakeForm />
          </div>
        </div>
      </section>
    </main>
  );
}
