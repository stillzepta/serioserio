import { notFound } from "next/navigation";
import styles from "@/components/pages/content-pages.module.css";
import { SITE } from "@/lib/config";
import { privacyPolicyApproved, privacyPolicyPath, privacyPolicyVisible } from "@/lib/privacy-policy";
import { pageMetadata, siteOrigin } from "@/lib/seo";
import policy from "@/components/pages/legal-document.module.css";

export const metadata = {
  ...pageMetadata(
    privacyPolicyPath,
    "Privacy Policy | Serio Social",
    "Learn how Serio Social handles website visits, business enquiries and privacy requests.",
  ),
  robots: { index: privacyPolicyApproved, follow: privacyPolicyApproved },
};

export default function PrivacyPolicyPage() {
  if (!privacyPolicyVisible) notFound();

  return (
    <main className={`${styles.page} ${policy.page}`} aria-labelledby="privacy-policy-title">
      <article className={policy.document}>
        <header className={policy.heading}>
          {!privacyPolicyApproved && <p className={policy.draft}>Draft for company approval</p>}
          <h1 id="privacy-policy-title">Privacy Policy</h1>
          <h2>Introduction</h2>
          <p>
            This policy explains how Serio Social handles personal information when you contact us
            or visit <a href={siteOrigin}>{siteOrigin}</a>.
          </p>
        </header>

        <section>
          <h2>Information We Collect</h2>
          <p>
            We receive the details you share when you contact us or book a consultation. Our hosting
            provider may collect technical information such as your IP address and browser details.
          </p>
          <ul>
            <li><strong>Contact form.</strong> Full name, business name, email address, business type and service preference are required. Contact number and message are optional.</li>
            <li><strong>NFC enquiry form.</strong> Full name, business name, business type, contact number and preferred NFC solution are required. Additional requirements are optional.</li>
          </ul>
        </section>

        <section>
          <h2>How We Use Your Information</h2>
          <p>
            We use your information to answer enquiries, understand what you need and arrange
            consultations. Technical information helps us operate and troubleshoot the website.
          </p>
        </section>

        <section>
          <h2>Cookies and Analytics</h2>
          <p>
            The public website works without cookies or analytics scripts. Linked services may use
            their own cookies and analytics.
          </p>
        </section>

        <section>
          <h2>Third-Party Services</h2>
          <ul>
            <li>Enquiry form processing by <a href="https://formspree.io/legal/privacy-policy/">Formspree</a>.</li>
            <li>Optional consultation scheduling through <a href="https://cal.com/privacy">Cal.com</a>.</li>
            <li>Optional messaging through <a href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp</a>.</li>
          </ul>
          <p>
            The contact and NFC enquiry forms send submitted information to Formspree. After a
            successful contact-form submission, an optional link opens Cal.com. WhatsApp receives
            information you choose to share when messaging us. If a project uses a payment service
            provider, that provider may process payment information under its own privacy terms.
          </p>
        </section>

        <section>
          <h2>Data Sharing and Security</h2>
          <p>
            We share information with providers to deliver the services described above, and may
            disclose it when required by law. The public website and enquiry forms use HTTPS.
          </p>
        </section>

        <section>
          <h2>Data Retention</h2>
          <p>
            How long we keep information depends on why it was collected, such as following up on an
            enquiry, and any applicable legal obligations.
          </p>
        </section>

        <section>
          <h2>Your Privacy Rights</h2>
          <p>
            Depending on applicable law, you may have the right to ask for a copy of your personal
            information or to have it corrected or deleted. You can contact us to make a request.
          </p>
        </section>

        <section>
          <h2>Changes to This Privacy Policy</h2>
          <p>We will post updates to this policy on this page.</p>
        </section>

        <section>
          <h2>Contact Us</h2>
          <p>
            For privacy questions or requests, email{" "}
            <a href={`mailto:${SITE.emails.hello}`}>{SITE.emails.hello}</a>.
          </p>
          <p>
            Phone: <a href={SITE.phoneHref}>{SITE.phone}</a>
          </p>
          <p>
            WhatsApp:{" "}
            <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">
              {SITE.phone}
            </a>
          </p>
        </section>
      </article>
    </main>
  );
}
