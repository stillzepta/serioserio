"use client";

import { useMemo, useState } from "react";
import type { BlogPost } from "@/lib/blog";
import JournalCard from "@/components/journal/JournalCard";
import styles from "@/components/journal/journal.module.css";

export default function JournalListing({ posts }: { posts: BlogPost[] }) {
  const categories = useMemo(
    () => ["All articles", ...new Set(posts.map((post) => post.category))],
    [posts],
  );
  const [selectedCategory, setSelectedCategory] = useState("All articles");
  const [query, setQuery] = useState("");

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All articles" || post.category === selectedCategory;
    const searchableText = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase();
    return matchesCategory && searchableText.includes(query.trim().toLowerCase());
  });

  return (
    <>
      <div className={styles.journalControls}>
        <label className={styles.searchField}>
          <span>Search articles</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the journal"
          />
        </label>
        <div className={styles.categoryFilters} role="group" aria-label="Filter by category">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <p className={styles.resultCount} aria-live="polite">
        {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
      </p>

      {filteredPosts.length > 0 ? (
        <div className={styles.articleGrid}>
          {filteredPosts.map((post) => (
            <JournalCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className={styles.emptyState}>No articles match your search.</p>
      )}
    </>
  );
}
