"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Spill from "@/components/Spill";
import { SITE } from "@/lib/config";
import styles from "@/components/journal/pitch.module.css";

const MAX_ARTICLE_LENGTH = 10_000;
const DRAFT_KEY = "serio-journal-pitch-draft-v1";

type PitchDraft = {
  title: string;
  category: string;
  name: string;
  business: string;
  email: string;
  article: string;
  consent: boolean;
};

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

const EMPTY_DRAFT: PitchDraft = {
  title: "",
  category: "",
  name: "",
  business: "",
  email: "",
  article: "",
  consent: false,
};

function restoreDraft(serialized: string, categories: string[]): PitchDraft | null {
  let value: unknown;

  try {
    value = JSON.parse(serialized);
  } catch {
    return null;
  }

  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return null;
  }

  const saved = value as Record<string, unknown>;
  if (
    typeof saved.title !== "string" ||
    typeof saved.category !== "string" ||
    typeof saved.name !== "string" ||
    typeof saved.business !== "string" ||
    typeof saved.email !== "string" ||
    typeof saved.article !== "string"
  ) {
    return null;
  }

  return {
    title: saved.title.slice(0, 180),
    category: categories.includes(saved.category) ? saved.category : "",
    name: saved.name.slice(0, 100),
    business: saved.business.slice(0, 160),
    email: saved.email.slice(0, 254),
    article: saved.article.slice(0, MAX_ARTICLE_LENGTH),
    consent: saved.consent === true,
  };
}

export default function PitchForm({ categories }: { categories: string[] }) {
  const [draft, setDraft] = useState<PitchDraft>(EMPTY_DRAFT);
  const [draftReady, setDraftReady] = useState(false);
  const [storageError, setStorageError] = useState("");
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [showPreview, setShowPreview] = useState(false);
  const successTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(DRAFT_KEY);
        if (saved) {
          const restored = restoreDraft(saved, categories);
          if (restored) {
            setDraft(restored);
          } else {
            setStorageError("We couldn’t restore your saved pitch. You can start a new one.");
          }
        }
      } catch {
        setStorageError("This browser could not access your saved pitch draft.");
      } finally {
        setDraftReady(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [categories]);

  useEffect(() => {
    if (!draftReady || status === "success") return;

    const timer = window.setTimeout(() => {
      try {
        const hasDraft = Object.values(draft).some((value) =>
          typeof value === "boolean" ? value : value.length > 0,
        );
        if (hasDraft) {
          window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
        } else {
          window.localStorage.removeItem(DRAFT_KEY);
        }
      } catch {
        setStorageError("This browser could not save your pitch draft.");
      }

    }, 0);

    return () => window.clearTimeout(timer);
  }, [draft, draftReady, status]);

  useEffect(() => () => {
    if (successTimer.current !== null) clearTimeout(successTimer.current);
  }, []);

  function updateDraft<Key extends keyof PitchDraft>(key: Key, value: PitchDraft[Key]) {
    setDraft((current) => ({ ...current, [key]: value }));
    if (successTimer.current !== null) {
      clearTimeout(successTimer.current);
      successTimer.current = null;
    }
    if (storageError) setStorageError("");
    if (status !== "submitting") setStatus("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const formData = new FormData(event.currentTarget);
    formData.set("_subject", `Story pitch — ${draft.title}`);
    setStatus("submitting");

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

      setDraft(EMPTY_DRAFT);
      setStatus("success");
      try {
        window.localStorage.removeItem(DRAFT_KEY);
        setStorageError("");
      } catch {
        setStorageError("Your pitch was sent, but this browser could not clear its saved copy.");
      }

      successTimer.current = setTimeout(() => {
        successTimer.current = null;
        setStatus("idle");
      }, 3000);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className={styles.pitchLayout}>
      <form className={styles.pitchForm} onSubmit={handleSubmit} aria-busy={status === "submitting"}>
        <div className={styles.formFields}>
          <label className={styles.field} htmlFor="pitch-title">
            <span>Article title</span>
            <input
              id="pitch-title"
              name="title"
              type="text"
              autoComplete="off"
              maxLength={180}
              required
              value={draft.title}
              onChange={(event) => updateDraft("title", event.target.value)}
            />
          </label>

          <label className={styles.field} htmlFor="pitch-category">
            <span>Category</span>
            <select
              id="pitch-category"
              name="category"
              required
              value={draft.category}
              onChange={(event) => updateDraft("category", event.target.value)}
            >
              <option value="" disabled>Select a category</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </label>

          <label className={styles.field} htmlFor="pitch-name">
            <span>Your name</span>
            <input
              id="pitch-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={100}
              required
              value={draft.name}
              onChange={(event) => updateDraft("name", event.target.value)}
            />
          </label>

          <label className={styles.field} htmlFor="pitch-business">
            <span>Business (optional)</span>
            <input
              id="pitch-business"
              name="business"
              type="text"
              autoComplete="organization"
              maxLength={160}
              value={draft.business}
              onChange={(event) => updateDraft("business", event.target.value)}
            />
          </label>

          <label className={`${styles.field} ${styles.fieldWide}`} htmlFor="pitch-email">
            <span>Email</span>
            <input
              id="pitch-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              value={draft.email}
              onChange={(event) => updateDraft("email", event.target.value)}
            />
          </label>

          <label className={`${styles.field} ${styles.fieldWide}`} htmlFor="pitch-article">
            <span>Article</span>
            <textarea
              id="pitch-article"
              name="article"
              rows={12}
              maxLength={MAX_ARTICLE_LENGTH}
              aria-describedby="pitch-article-count"
              required
              value={draft.article}
              onChange={(event) => updateDraft("article", event.target.value)}
            />
            <span className={styles.characterCount} id="pitch-article-count">
              {draft.article.length.toLocaleString()} / {MAX_ARTICLE_LENGTH.toLocaleString()} characters
            </span>
          </label>
        </div>

        <label className={styles.consentField} htmlFor="pitch-consent">
          <input
            id="pitch-consent"
            name="consent"
            type="checkbox"
            value="I agree Serio Social may edit and publish this article."
            required
            checked={draft.consent}
            onChange={(event) => updateDraft("consent", event.target.checked)}
          />
          <span>I agree Serio Social may edit and publish this article.</span>
        </label>

        <label className={styles.honeypot} aria-hidden="true">
          Leave this field empty
          <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
        </label>

        {status === "error" && (
          <p className={styles.errorMessage} role="alert">
            We couldn’t confirm delivery. Your pitch is still here; please try again.
          </p>
        )}
        {status === "success" && (
          <p className={styles.successMessage} role="status">
            Sent. Our team will review your pitch before publishing.
          </p>
        )}
        {storageError && (
          <p className={styles.storageMessage} role="status">{storageError}</p>
        )}

        <Spill
          type="submit"
          loading={status === "submitting"}
          success={status === "success"}
          showArrow={status === "idle" || status === "error"}
          disabled={status === "submitting" || status === "success"}
          className={styles.submitButton}
          aria-live="polite"
        >
          {status === "submitting" ? "Sending…" : status === "success" ? "Sent" : "Submit for review"}
        </Spill>
      </form>

      <div className={styles.previewColumn}>
        <button
          type="button"
          className={styles.previewToggle}
          aria-expanded={showPreview}
          aria-controls="pitch-preview"
          onClick={() => setShowPreview((visible) => !visible)}
        >
          {showPreview ? "Hide preview" : "Show preview"}
        </button>
        <aside
          id="pitch-preview"
          className={styles.previewCard}
          data-open={showPreview}
          aria-label="Live pitch preview"
        >
          <p className={styles.previewCategory}>{draft.category || "Category"}</p>
          <h2 className={styles.previewTitle}>{draft.title || "Your story title"}</h2>
          <p className={styles.previewByline}>
            {draft.name ? `By ${draft.name}` : "Your name"}
            {draft.business ? ` · ${draft.business}` : ""}
          </p>
          <p className={styles.previewArticle}>
            {draft.article || "Your article will appear here as you write."}
          </p>
        </aside>
      </div>
    </div>
  );
}
