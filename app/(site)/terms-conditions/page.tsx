import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/pages/content-pages.module.css";
import { refundPolicyPath, refundPolicyVisible } from "@/lib/refund-cancellation";
import { termsConditionsApproved, termsConditionsPath, termsConditionsVisible, termsPublicationDetails } from "@/lib/terms-conditions";
import { SITE } from "@/lib/config";
import { pageMetadata, siteOrigin } from "@/lib/seo";
import legal from "@/components/pages/legal-document.module.css";

export const metadata: Metadata = {
  ...pageMetadata(
    termsConditionsPath,
    "Terms & Conditions | Serio Social",
    "Terms governing use of the Serio Social website and services.",
  ),
  robots: { index: termsConditionsApproved, follow: termsConditionsApproved },
};

export default function TermsConditionsPage() {
  if (!termsConditionsVisible) notFound();

  return (
    <main className={`${styles.page} ${legal.page}`} aria-labelledby="terms-title">
      <article className={legal.document}>
        <header className={legal.heading}>
          {!termsConditionsApproved && <p className={legal.draft}>Draft for company and legal approval</p>}
          <h1 id="terms-title">Terms &amp; Conditions</h1>
          <p><strong>Last updated:</strong> {termsPublicationDetails.lastUpdated || "[Insert publication date]"}</p>
        </header>

        <p>
          Welcome to Serio Social. These Terms &amp; Conditions govern your use of our website and
          the services offered by Serio Social.
        </p>
        <p>By accessing our website or engaging our services, you agree to these terms.</p>

        <section>
          <h2>1. About Serio Social</h2>
          <p>Serio Social provides digital and technology services, including:</p>
          <ul>
            <li>Websites, landing pages, e-commerce and direct-ordering experiences.</li>
            <li>NFC and smart technology experiences.</li>
            <li>AI chatbots, WhatsApp automation and business workflow automation.</li>
            <li>Online media marketing and paid advertising.</li>
            <li>Social media handling and community engagement.</li>
            <li>Local influencer collaborations.</li>
            <li>Branding and creative production.</li>
            <li>Offline marketing and local activations.</li>
            <li>Local SEO and reputation management.</li>
            <li>Analytics and growth strategy.</li>
            <li>Other related digital services agreed upon with clients.</li>
          </ul>
          <p>The exact scope of work is defined separately for each project.</p>
        </section>

        <section>
          <h2>2. Project Scope and Agreements</h2>
          <p>Before starting a project, Serio Social and the client should agree on the relevant project requirements.</p>
          <p>Depending on the engagement, this may include:</p>
          <ul>
            <li>Project scope and deliverables.</li>
            <li>Development or service milestones.</li>
            <li>Estimated timelines.</li>
            <li>Payment terms and applicable charges.</li>
            <li>Revisions and additional work.</li>
            <li>Maintenance and post-delivery support.</li>
          </ul>
          <p>
            Any significant changes to the agreed scope may require a revised timeline or additional
            charges, subject to mutual agreement.
          </p>
        </section>

        <section>
          <h2>3. Pricing and Payments</h2>
          <p>
            Serio Social provides customised services. Project charges depend on the requirements,
            complexity and scope of each engagement.
          </p>
          <p>
            Pricing, payment schedules and applicable charges will be communicated and agreed with
            the client before the relevant work begins.
          </p>
          <p>Where applicable, payments may be collected through authorised payment service providers.</p>
          <p>Clients are responsible for ensuring that payment information supplied during a transaction is accurate.</p>
        </section>

        <section>
          <h2>4. Client Responsibilities</h2>
          <p>Clients agree to:</p>
          <ul>
            <li>Provide accurate project information and requirements.</li>
            <li>Supply necessary content, materials, assets and approvals.</li>
            <li>Respond to requests for feedback within reasonable timelines.</li>
            <li>Ensure they have permission to use materials supplied to Serio Social.</li>
            <li>Make agreed payments according to the project arrangement.</li>
          </ul>
          <p>Delays in receiving required information, approvals or materials may affect project timelines.</p>
        </section>

        <section>
          <h2>5. Revisions and Additional Work</h2>
          <p>Revisions are handled according to the scope agreed for each project.</p>
          <p>
            Requests that substantially change the original requirements or introduce additional
            functionality may be treated as additional work.
          </p>
          <p>Any associated charges or timeline changes will be communicated before proceeding.</p>
        </section>

        <section>
          <h2>6. Project Delivery</h2>
          <p>
            Delivery timelines are estimates based on the agreed scope and availability of required
            information, approvals and third-party services.
          </p>
          <p>Serio Social will make reasonable efforts to complete agreed work within the communicated timelines.</p>
          <p>
            Delays caused by client dependencies, external providers or circumstances beyond
            reasonable control may affect delivery.
          </p>
        </section>

        <section>
          <h2>7. Intellectual Property</h2>
          <p>Ownership and usage rights for project deliverables should be agreed as part of the individual project arrangement.</p>
          <p>Unless otherwise agreed:</p>
          <ul>
            <li>Clients retain ownership of materials they provide.</li>
            <li>Serio Social retains ownership of its pre-existing tools, reusable components, frameworks and internal resources.</li>
            <li>Rights to custom deliverables are transferred or licensed according to the agreed project terms and payment conditions.</li>
            <li>Third-party software, fonts, images and services remain subject to their respective licences and terms.</li>
          </ul>
        </section>

        <section>
          <h2>8. Third-Party Services</h2>
          <p>
            Some projects may use third-party platforms, software, hosting providers, payment
            gateways, APIs or integrations.
          </p>
          <p>Their availability, pricing, security and operation are governed by their respective providers.</p>
          <p>
            Serio Social is not responsible for interruptions or changes caused by third-party
            providers beyond its reasonable control.
          </p>
        </section>

        <section>
          <h2>9. Maintenance and Support</h2>
          <p>
            Maintenance, hosting, updates and ongoing technical support are included only where
            agreed as part of the project or a separate service arrangement.
          </p>
          <p>Any additional support requirements will be discussed with the client.</p>
        </section>

        <section>
          <h2>10. Cancellation and Refunds</h2>
          <p>
            Project cancellation and refund requests are handled according to the agreed project
            arrangement and the applicable{" "}
            {refundPolicyVisible
              ? <Link href={refundPolicyPath}>Refund &amp; Cancellation Policy</Link>
              : "Refund & Cancellation Policy"}.
          </p>
          <p>Clients should contact Serio Social directly to discuss cancellation or payment-related concerns.</p>
          <p>Nothing in these terms is intended to limit rights that cannot legally be excluded.</p>
        </section>

        <section>
          <h2>11. Website Use</h2>
          <p>Visitors agree not to:</p>
          <ul>
            <li>Use this website for unlawful activities.</li>
            <li>Attempt to disrupt or compromise website functionality.</li>
            <li>Copy or misuse website content, branding or materials without permission.</li>
            <li>Submit misleading, harmful or unauthorised information through website forms.</li>
          </ul>
        </section>

        <section>
          <h2>12. Limitation of Liability</h2>
          <p>Serio Social will make reasonable efforts to provide its agreed services professionally.</p>
          <p>
            To the extent permitted by applicable law, Serio Social is not liable for indirect or
            consequential losses arising from circumstances outside its reasonable control,
            including third-party service interruptions.
          </p>
          <p>Nothing in these terms excludes liability that cannot legally be excluded.</p>
        </section>

        <section>
          <h2>13. Changes to These Terms</h2>
          <p>Serio Social may update these Terms &amp; Conditions when necessary.</p>
          <p>Updated terms will be published on this page with a revised effective date.</p>
        </section>

        <section>
          <h2>14. Governing Law and Disputes</h2>
          <p>
            These terms are intended to be governed by the laws of India, subject to confirmation
            of the appropriate jurisdiction and applicable legal requirements.
          </p>
          <p>
            Any concerns or disputes should first be raised with Serio Social so that the parties
            can attempt to resolve them amicably.
          </p>
        </section>

        <section>
          <h2>15. Contact Information</h2>
          <p>For questions about these Terms &amp; Conditions, contact:</p>
          <p><strong>Serio Social</strong></p>
          <p>
            Email: <a href={`mailto:${SITE.emails.hello}`}>{SITE.emails.hello}</a>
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
          <p>
            Website: <a href={siteOrigin}>{siteOrigin}</a>
          </p>
          <p>
            <strong>Registered legal entity name and business address:</strong>{" "}
            {termsPublicationDetails.legalEntityName || "[To be confirmed before publication]"}
            {termsPublicationDetails.businessAddress
              ? `, ${termsPublicationDetails.businessAddress}`
              : ""}
          </p>
        </section>
      </article>
    </main>
  );
}
