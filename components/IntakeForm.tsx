"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { SITE } from "@/lib/config";
import { SERVICES } from "@/lib/services";
import styles from "@/components/pages/content-pages.module.css";
import Spill from "@/components/Spill";

type Status = "idle" | "submitting" | "success" | "error";

export default function IntakeForm({
  selectedServices,
  submitVariant = "white",
}: {
  selectedServices?: string[];
  submitVariant?: "white" | "ink";
} = {}) {
  const [status, setStatus] = useState<Status>("idle");
  const [sent, setSent] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (resetTimer.current !== null) clearTimeout(resetTimer.current);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setSent(false);

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(SITE.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      form.reset();
      setSent(true);
      setStatus("success");
      resetTimer.current = setTimeout(() => {
        resetTimer.current = null;
        setStatus("idle");
      }, 2000);
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      action={SITE.formspreeEndpoint}
      method="post"
      onSubmit={handleSubmit}
      className={styles.form}
      aria-busy={status === "submitting"}
    >
      <input
        className={styles.formHoneypot}
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <input type="hidden" name="_subject" value="New business enquiry — Serio Social" />
      {selectedServices && selectedServices.length > 0 && (
        <input type="hidden" name="selected_services" value={selectedServices.join(", ")} />
      )}

      <div className={styles.formFields}>
        <Field label="Full name" name="name" type="text" required autoComplete="name" />
        <Field label="Business name" name="business" type="text" required autoComplete="organization" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Contact number" name="phone" type="tel" autoComplete="tel" />
        {!selectedServices && (
          <>
            <SelectField label="Business type" name="business_type" required>
              <option value="" disabled>Select a business type</option>
              <option value="Restaurant or cafe">Restaurant or café</option>
              <option value="Retail">Retail</option>
              <option value="Salon or wellness">Salon or wellness</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Professional services">Professional services</option>
              <option value="Other">Other</option>
            </SelectField>
            <SelectField label="Interested service" name="service" required>
              <option value="" disabled>Select a service or choose not sure</option>
              {SERVICES.map((service) => (
                <option value={service.title} key={service.id}>{service.title}</option>
              ))}
              <option value="Not sure yet">Not sure yet</option>
            </SelectField>
          </>
        )}
        <Field
          label="What would you like help with?"
          name="message"
          type="textarea"
          placeholder="Tell us about your goals or requirements."
          wide
        />
      </div>

      {status === "error" && (
        <p className={styles.formError} role="alert">
          We couldn’t send your enquiry. Please try again or email us at{" "}
          <a href={`mailto:${SITE.emails.hello}`} className="underline">
            {SITE.emails.hello}
          </a>
          .
        </p>
      )}

      {sent && (
        <div className={styles.formSuccess} role="status" aria-live="polite">
          <p className={styles.eyebrow}>Enquiry sent</p>
          <h3>Thank you for reaching out.</h3>
          <p>Your enquiry was accepted by our form provider.</p>
          <a href={SITE.calUrl} target="_blank" rel="noopener noreferrer">
            Prefer to book a time? Visit our calendar <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}
      <Spill
        type="submit"
        variant={submitVariant}
        loading={status === "submitting"}
        success={status === "success"}
        disabled={status === "submitting" || status === "success"}
        showArrow={status === "idle" || status === "error"}
        aria-live="polite"
      >
        {status === "submitting" ? "Sending…" : status === "success" ? "Sent ✓" : "Send enquiry"}
      </Spill>
      <p className={styles.formNote}>Your details will be used to respond to this enquiry.</p>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
  autoComplete,
  placeholder,
  wide,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  wide?: boolean;
}) {
  const id = `contact-${name}`;

  return (
    <label className={`${styles.formField} ${wide ? styles.formFieldWide : ""}`} htmlFor={id}>
      <span>{label}</span>
      {type === "textarea" ? (
        <textarea id={id} name={name} rows={4} placeholder={placeholder} />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          placeholder={placeholder}
        />
      )}
    </label>
  );
}

function SelectField({
  label,
  name,
  required,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  const id = `contact-${name}`;

  return (
    <label className={styles.formField} htmlFor={id}>
      <span>{label}</span>
      <select id={id} name={name} defaultValue="" required={required}>
        {children}
      </select>
    </label>
  );
}
