import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceVisual from "@/components/home/ServiceVisual";
import BLOG_STYLES from "@/components/journal/journal.module.css";
import JournalCard from "@/components/journal/JournalCard";
import { BLOG_POSTS, getBlogPost } from "@/lib/blog";
import { breadcrumb, JsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

type BlogPostProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return pageMetadata(`/blog/${post.slug}`, `${post.title} — Serio.Social`, post.excerpt, {
    image: post.featuredImage ? { ...post.featuredImage, url: post.featuredImage.src } : undefined,
    publishedTime: post.publishedAt,
  });
}

function formatPublishedDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}

export default async function BlogPostPage({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const relatedPosts = BLOG_POSTS
    .filter((candidate) => candidate.slug !== post.slug)
    .sort((first, second) =>
      Number(second.category === post.category) - Number(first.category === post.category),
    )
    .slice(0, 3);

  return (
    <main className={BLOG_STYLES.page}>
      <JsonLd data={breadcrumb([
        { name: "Home", path: "/" },
        { name: "The Serio Journal", path: "/blog" },
        { name: post.title, path: `/blog/${post.slug}` },
      ])} />
      <article>
        <header className={BLOG_STYLES.articleHero}>
          <div className={BLOG_STYLES.inner}>
            <Link href="/blog" className={BLOG_STYLES.backToJournal}>
              <span aria-hidden="true">←</span> Back to the journal
            </Link>

            <div className={BLOG_STYLES.articleHeader}>
              <p className={BLOG_STYLES.articleCategory}>{post.category}</p>
              <h1 className={BLOG_STYLES.articleTitle}>{post.title}</h1>
              <p className={BLOG_STYLES.articleLead}>{post.excerpt}</p>
              <div className={BLOG_STYLES.articleMeta}>
                {post.author && <span>By {post.author}</span>}
                {post.publishedAt && (
                  <time dateTime={post.publishedAt}>{formatPublishedDate(post.publishedAt)}</time>
                )}
                <span>{post.readTime}</span>
              </div>
            </div>

            {(post.featuredImage || post.slug === "snack-brand-india") && (
              <div className={BLOG_STYLES.articleFeaturedImage}>
                {post.slug === "snack-brand-india" ? (
                  <ServiceVisual kind="snack" label="" decorative compact />
                ) : post.featuredImage ? (
                  <Image
                    src={post.featuredImage.src}
                    alt={post.featuredImage.alt}
                    width={post.featuredImage.width}
                    height={post.featuredImage.height}
                    sizes="(max-width: 1080px) 100vw, 1040px"
                  />
                ) : null}
              </div>
            )}
          </div>
        </header>

        <section className={BLOG_STYLES.articleBodySection} aria-label="Article">
          <div className={BLOG_STYLES.articleBody}>
            {post.sections.map((section, sectionIndex) => (
              <section className={BLOG_STYLES.articleSection} key={`${section.heading ?? "section"}-${sectionIndex}`}>
                {section.heading && <h2>{section.heading}</h2>}
                {section.body.map((paragraph, paragraphIndex) => (
                  <p key={`${sectionIndex}-${paragraphIndex}`}>{paragraph}</p>
                ))}
                {section.list && section.list.length > 0 && (
                  <ul>
                    {section.list.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
                {section.quote && <blockquote>{section.quote}</blockquote>}
              </section>
            ))}

            <aside className={BLOG_STYLES.articleCta}>
              <p className={BLOG_STYLES.eyebrow}>Put the thinking to work</p>
              <h2>Want to talk about what this could mean for your business?</h2>
              <Link href="/contact#audit" className={BLOG_STYLES.primaryCta}>
                Start a conversation <span aria-hidden="true">↗</span>
              </Link>
            </aside>
          </div>
        </section>
      </article>

      {relatedPosts.length > 0 && (
        <section className={BLOG_STYLES.articleRelated} aria-labelledby="related-articles-title">
          <div className={BLOG_STYLES.inner}>
            <p className={BLOG_STYLES.eyebrow}>Keep reading</p>
            <h2 id="related-articles-title">Related articles.</h2>
            <div className={BLOG_STYLES.articleGrid}>
              {relatedPosts.map((relatedPost) => (
                <JournalCard
                  key={relatedPost.slug}
                  post={relatedPost}
                  headingLevel="h3"
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
