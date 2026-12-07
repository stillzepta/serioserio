"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/config";
import styles from "@/components/services/service-pages.module.css";

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

const NFC_WHATSAPP_MESSAGE =
  "Hello Serio Social, I'm enquiring about NFC & Smart Technology for my business. I'd like to discuss suitable NFC touchpoints and digital destinations.";

const NFC_WHATSAPP_HREF = `${SITE.whatsappUrl}?text=${encodeURIComponent(NFC_WHATSAPP_MESSAGE)}`;

export default function NfcEnquiryForm() {
  const [status, setStatus] = useState<SubmissionStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(SITE.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className={styles.nfcEnquiry} aria-labelledby="nfc-enquiry-title">
      <div className={`${styles.inner} ${styles.nfcEnquiryGrid}`}>
        <div className={styles.nfcEnquiryIntro}>
          <p className={styles.eyebrow}>Business enquiry</p>
          <h2 id="nfc-enquiry-title">Let’s plan your NFC touchpoint.</h2>
          <p>
            Tell us a little about your business and the experience you want customers to reach.
            We’ll use your details to respond to this enquiry.
          </p>
          <p className={styles.nfcWhatsAppAlternative}>
            Prefer WhatsApp?{" "}
            <a href={NFC_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
              Start an NFC enquiry there <span aria-hidden="true">↗</span>
            </a>
          </p>
        </div>

        {status === "success" ? (
          <p className={styles.nfcFormSuccess} role="status" aria-live="polite">
            Your enquiry was accepted by our form provider. Thank you for getting in touch.
          </p>
        ) : (
          <form action={SITE.formspreeEndpoint} method="post" className={styles.nfcForm} onSubmit={handleSubmit}>
            <input
              className={styles.nfcHoneypot}
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <input type="hidden" name="_subject" value="NFC & Smart Technology enquiry — Serio Social" />

            <div className={styles.nfcFormFields}>
              <label className={styles.nfcField}>
                <span>Full name</span>
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label className={styles.nfcField}>
                <span>Business name</span>
                <input name="business" type="text" autoComplete="organization" required />
              </label>
              <label className={styles.nfcField}>
                <span>Business type</span>
                <select name="business_type" defaultValue="" required>
                  <option value="" disabled>Select a business type</option>
                  <option value="Restaurant or cafe">Restaurant or café</option>
                  <option value="Retail">Retail</option>
                  <option value="Salon or wellness">Salon or wellness</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Professional services">Professional services</option>
                  <option value="Other">Other</option>
                </select>
              </label>
              <label className={styles.nfcField}>
                <span>Contact number</span>
                <input name="phone" type="tel" autoComplete="tel" required />
              </label>
              <label className={`${styles.nfcField} ${styles.nfcFieldWide}`}>
                <span>Interested NFC solution</span>
                <select name="nfc_solution" defaultValue="" required>
                  <option value="" disabled>Select a solution</option>
                  <option value="Digital menu or ordering page">Digital menu or ordering page</option>
                  <option value="Business profile or digital card">Business profile or digital card</option>
                  <option value="Review page">Review page</option>
                  <option value="Booking or enquiry page">Booking or enquiry page</option>
                  <option value="Product or service information">Product or service information</option>
                  <option value="Other or not sure yet">Other or not sure yet</option>
                </select>
              </label>
              <label className={`${styles.nfcField} ${styles.nfcFieldWide}`}>
                <span>Additional requirements <small>(optional)</small></span>
                <textarea name="requirements" rows={4} />
              </label>
            </div>

            {status === "error" && (
              <p className={styles.nfcFormError} role="alert">
                We couldn’t submit your enquiry. Please try again or use the WhatsApp alternative above.
              </p>
            )}

            <button className={styles.primaryCta} type="submit" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending enquiry…" : "Send NFC enquiry"}
              {status !== "submitting" && <span aria-hidden="true">↗</span>}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
