import type { Metadata } from "next";
import { notFound } from "next/navigation";
import styles from "@/components/pages/content-pages.module.css";
import legal from "@/components/pages/legal-document.module.css";
import { SITE } from "@/lib/config";
import { pageMetadata, siteOrigin } from "@/lib/seo";
import {
  refundPolicyApproved,
  refundPolicyLastUpdated,
  refundPolicyPath,
  refundPolicyVisible,
} from "@/lib/refund-cancellation";

export const metadata: Metadata = {
  ...pageMetadata(
    refundPolicyPath,
    "Refund & Cancellation Policy | Serio Social",
    "How to contact Serio Social about project cancellation, payments and refund requests.",
  ),
  robots: { index: refundPolicyApproved, follow: refundPolicyApproved },
};

export default function RefundCancellationPage() {
  if (!refundPolicyVisible) notFound();

  return (
    <main className={`${styles.page} ${legal.page}`} aria-labelledby="refund-policy-title">
      <article className={legal.document}>
        <header className={legal.heading}>
          {!refundPolicyApproved && <p className={legal.draft}>Draft for company approval</p>}
          <h1 id="refund-policy-title">Refund &amp; Cancellation Policy</h1>
          <p>
            <strong>Last updated:</strong>{" "}
            {refundPolicyLastUpdated}
          </p>
        </header>

        <p>
          Serio Social offers websites, e-commerce and direct-ordering experiences, NFC and smart
          technology, AI chatbots and business workflow automation, online media marketing, social
          media handling, local influencer collaborations, branding and creative production,
          offline marketing, local SEO and reputation management, and analytics and growth strategy.
        </p>
        <p>
          Since every project may involve different requirements, deliverables and payment
          arrangements, cancellation and refund requests are reviewed individually.
        </p>

        <section>
          <h2>1. Cancellation Requests</h2>
          <p>If you wish to cancel a project or service, please contact our team directly.</p>
          <p>
            Our team will review your request and discuss the applicable next steps based on your
            project agreement and current project status.
          </p>
        </section>

        <section>
          <h2>2. Refund Requests</h2>
          <p>
            If you have a question or concern regarding a payment or would like to request a refund,
            please contact our team.
          </p>
          <p>
            Refund requests are reviewed individually based on the agreed services, project status,
            payments made and applicable terms.
          </p>
          <p>Please note that submitting a request does not automatically guarantee a refund.</p>
        </section>

        <section>
          <h2>3. Project-Specific Arrangements</h2>
          <p>
            Payment schedules, completed work, third-party costs and other project-specific
            arrangements may be considered when reviewing cancellation or refund requests.
          </p>
          <p>
            For clarification about your particular engagement, please contact our team directly.
          </p>
        </section>

        <section>
          <h2>4. How to Contact Us</h2>
          <p>
            For all refund, cancellation and payment-related enquiries, reach out to Serio Social
            through our official channels.
          </p>
          <p>
            <strong>Email:</strong> <a href={`mailto:${SITE.emails.hello}`}>{SITE.emails.hello}</a>
          </p>
          <p>
            <strong>Phone:</strong> <a href={SITE.phoneHref}>{SITE.phone}</a>
          </p>
          <p>
            <strong>WhatsApp:</strong>{" "}
            <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">
              {SITE.phone}
            </a>
          </p>
          <p>
            <strong>Website:</strong>{" "}
            <a href={siteOrigin}>{siteOrigin}</a>
          </p>
          <p>
            Please include your name, business name and relevant project or payment details so our
            team can assist you.
          </p>
        </section>

        <section>
          <h2>5. Policy Updates</h2>
          <p>
            Serio Social may update this policy when necessary. Any updated version will be
            published on this page with a revised effective date.
          </p>
          <p>
            We encourage clients to contact our team if they need clarification regarding any part
            of this policy.
          </p>
        </section>

        <p><strong>Serio Social</strong></p>
        <p>One partner. A complete growth ecosystem.</p>
      </article>
    </main>
  );
}
