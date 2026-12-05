import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog";
import BlobField from "@/components/BlobField";

export const metadata: Metadata = {
  title: "Blog — Serio.Social",
  description: "Notes from the ground on retail, local business, and what actually moves the needle for growth.",
};

const ACCENT_CLASSES = {
  signal: "text-signal border-signal/30 bg-signal/10",
  teal: "text-teal border-teal/30 bg-teal/10",
  blush: "text-blush border-blush/30 bg-blush/10",
} as const;

export default function BlogIndexPage() {
  return (
    <>
      <section className="relative pt-40 pb-20 px-6 max-w-7xl mx-auto">
        <BlobField variant="section" />
        <p className="text-signal text-sm font-semibold tracking-[0.2em] uppercase mb-4">Notes from the ground</p>
        <h1 className="font-display text-5xl md:text-6xl tracking-wide uppercase mb-6 max-w-3xl">The blog.</h1>
        <p className="text-lg text-gray-400 max-w-2xl">
          What we&apos;re seeing at retail counters, gym receptions, and clinic waiting rooms — and what we do about it.
        </p>
      </section>

      <section className="px-6 max-w-7xl mx-auto pb-24">
        <div className="grid md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group border border-white/10 bg-panel p-8 hover:border-white/20 transition-colors flex flex-col"
            >
              <span
                className={`inline-block self-start text-xs font-semibold tracking-[0.15em] uppercase border rounded-full px-3 py-1 mb-6 ${ACCENT_CLASSES[post.accent]}`}
              >
                {post.category}
              </span>
              <h2 className="text-2xl font-bold mb-4 leading-snug group-hover:text-signal transition-colors">
                {post.title}
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">{post.excerpt}</p>
              <div className="mt-auto flex items-center justify-between text-sm text-gray-500">
                <span>{post.readTime}</span>
                <span className="inline-flex items-center gap-1 text-signal group-hover:gap-2 transition-all">
                  Read <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
