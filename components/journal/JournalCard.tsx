import Image from "next/image";
import Link from "next/link";
import ServiceVisual from "@/components/home/ServiceVisual";
import type { BlogPost } from "@/lib/blog";
import styles from "@/components/journal/journal.module.css";

export default function JournalCard({
  post,
  headingLevel = "h2",
}: {
  post: BlogPost;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;

  return (
    <Link href={`/blog/${post.slug}`} className={styles.articleCard}>
      <div className={styles.cardArtwork} aria-hidden="true">
        {post.slug === "snack-brand-india" ? (
          <ServiceVisual kind="snack" label="" decorative compact />
        ) : post.featuredImage ? (
          <Image
            src={post.featuredImage.src}
            alt=""
            fill
            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 40vw"
          />
        ) : (
          <>
            <span className={styles.artworkWordmark}>SERIO<br />JOURNAL</span>
            <span className={styles.artworkShape} />
            <span className={styles.artworkLine} />
          </>
        )}
      </div>
      <div className={styles.cardContent}>
        <div className={styles.cardMeta}>
          <span>{post.category}</span>
          <span>{post.readTime}</span>
        </div>
        <Heading className={styles.cardTitle}>{post.title}</Heading>
        <p className={styles.cardExcerpt}>{post.excerpt}</p>
        <span className={styles.cardRead}>
          Read article <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  );
}
