import { pageMetadata } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/blog";
import JournalListing from "@/components/journal/JournalListing";
import styles from "@/components/journal/journal.module.css";

export const metadata = pageMetadata(
  "/blog",
  "The Serio Journal — Serio.Social",
  "Practical thinking about business growth, customer experience, technology and marketing.",
);

export default function BlogIndexPage() {
  return (
    <main className={styles.page}>
      <section className={styles.journalHero}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>The Serio Journal</p>
          <h1 className={styles.journalTitle}>
            Good thinking.<br />
            <em>Better business.</em>
          </h1>
          <p className={styles.journalLead}>
            Perspectives on the connected systems, customer moments and
            practical decisions that shape business growth.
          </p>
        </div>
      </section>

      <section className={styles.journalContent} aria-labelledby="journal-articles-title">
        <div className={styles.inner}>
          <div className={styles.journalSectionHeading}>
            <div>
              <p className={styles.eyebrow}>Ideas for the work ahead</p>
              <h2 id="journal-articles-title">From the journal.</h2>
            </div>
            <span className={styles.resultCount}>{BLOG_POSTS.length} published articles</span>
          </div>
          <JournalListing posts={BLOG_POSTS} />
        </div>
      </section>
    </main>
  );
}
