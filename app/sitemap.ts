import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog";
import { SERVICES } from "@/lib/services";
import { siteOrigin } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/about", "/services", "/blog", "/contact", "/tap",
    ...SERVICES.map(({ route }) => route),
    ...BLOG_POSTS.map(({ slug }) => `/blog/${slug}`),
  ].map((path) => ({ url: new URL(path, siteOrigin).href }));
}
