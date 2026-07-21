"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/config";

type Status = "idle" | "submitting" | "success" | "error";

export default function IntakeForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(SITE.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        // Give them a beat to read the confirmation, then send them to book a time.
        window.setTimeout(() => {
          window.location.href = SITE.calUrl;
        }, 1200);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-signal/40 bg-panel rounded-2xl p-10 text-center">
        <p className="font-display text-3xl tracking-wide mb-2 text-blush">Got it.</p>
        <p className="text-gray-400">Taking you to our calendar to book a time...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-white/10 bg-panel rounded-2xl p-6 md:p-10 space-y-6 shadow-xl shadow-black/20">
      {/* Formspree honeypot — leave this hidden from real visitors */}
      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
      <input type="hidden" name="_subject" value="New growth audit request — Serio Social" />

      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Full name" name="name" type="text" required autoComplete="name" />
        <Field label="Business name" name="business" type="text" required autoComplete="organization" />
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <Field label="Website or Instagram" name="website" type="text" placeholder="optional" />

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2" htmlFor="message">
          What do you need help with?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us a bit about your business and what's not working right now."
          className="w-full bg-ink border border-white/10 rounded-lg px-4 py-3 text-[#fcfcfc] placeholder:text-gray-600 focus:border-signal focus:ring-2 focus:ring-signal/20 focus:outline-none transition-colors"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-400">
          Something went wrong sending that. Try again, or email us directly at{" "}
          <a href={`mailto:${SITE.emails.hello}`} className="underline">
            {SITE.emails.hello}
          </a>
          .
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full sm:w-auto bg-signal text-black px-8 py-4 font-bold text-lg rounded-lg hover:bg-white transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? "Sending..." : "Initiate Growth Audit"}
          {status !== "submitting" && <ArrowRight className="w-5 h-5" />}
        </button>
        <p className="text-xs text-gray-600 mt-3">
          Submit this and you&apos;ll be taken straight to our calendar to book a time.
        </p>
      </div>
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
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="w-full bg-ink border border-white/10 rounded-lg px-4 py-3 text-[#fcfcfc] placeholder:text-gray-600 focus:border-signal focus:ring-2 focus:ring-signal/20 focus:outline-none transition-colors"
      />
    </div>
  );
}
