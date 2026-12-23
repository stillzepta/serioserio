import { pageMetadata } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/blog";
import journalStyles from "@/components/journal/journal.module.css";
import PitchForm from "@/components/journal/PitchForm";
import styles from "@/components/journal/pitch.module.css";

export const metadata = pageMetadata(
  "/insights/pitch",
  "Pitch a story — The Serio Journal",
  "Share a business story with the Serio Journal for editorial review.",
);

export default function PitchPage() {
  const categories = [...new Set(BLOG_POSTS.map((post) => post.category))];

  return (
    <main className={`${journalStyles.page} ${styles.pitchPage}`}>
      <header className={styles.pitchHeader}>
        <div className={styles.pitchInner}>
          <p className={journalStyles.eyebrow}>The Serio Journal</p>
          <h1 className={styles.pitchTitle}>
            Pitch a story <em>to the Journal.</em>
          </h1>
          <p className={styles.pitchIntro}>
            Share a useful business experience. Our team reviews every pitch before publishing.
          </p>
        </div>
      </header>

      <section className={styles.pitchContent} aria-label="Story pitch form">
        <div className={styles.pitchInner}>
          <PitchForm categories={categories} />
        </div>
      </section>
    </main>
  );
}
