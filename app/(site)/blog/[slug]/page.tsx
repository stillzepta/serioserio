import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLOG_POSTS, getBlogPost } from "@/lib/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

type BlogPostProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} — Serio.Social`,
    description: post.excerpt,
  };
}

const ACCENT_CLASSES = {
  signal: "text-signal",
  teal: "text-teal",
  blush: "text-blush",
} as const;

export default async function BlogPostPage({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <article className="pt-40 pb-24 px-6 max-w-3xl mx-auto">
      <Link href="/blog" className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm mb-10">
        <ArrowLeft className="w-4 h-4" /> Back to blog
      </Link>

      <p className={`text-sm font-semibold tracking-[0.15em] uppercase mb-4 ${ACCENT_CLASSES[post.accent]}`}>
        {post.category} · {post.readTime}
      </p>
      <h1 className="font-display text-4xl md:text-5xl tracking-wide uppercase mb-10 leading-tight">{post.title}</h1>

      <div className="space-y-10">
        {post.sections.map((section) => (
          <div key={section.heading ?? section.body[0]}>
            {section.heading && <h2 className="text-xl md:text-2xl font-bold mb-4">{section.heading}</h2>}
            <div className="space-y-4">
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-gray-400 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 border-t border-white/10 pt-10">
        <Link
          href="/contact#audit"
          className="bg-signal text-black px-8 py-4 font-bold text-lg hover:bg-white transition-colors inline-flex items-center justify-center gap-2"
        >
          Talk to us about this <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </article>
  );
}
