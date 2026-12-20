import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog";
import { privacyPolicyApproved, privacyPolicyPath } from "@/lib/privacy-policy";
import { refundPolicyApproved, refundPolicyPath } from "@/lib/refund-cancellation";
import { SERVICES } from "@/lib/services";
import { termsConditionsApproved, termsConditionsPath } from "@/lib/terms-conditions";
import { siteOrigin } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/about", "/services", "/blog", "/contact", "/tap",
    ...(privacyPolicyApproved ? [privacyPolicyPath] : []),
    ...(refundPolicyApproved ? [refundPolicyPath] : []),
    ...(termsConditionsApproved ? [termsConditionsPath] : []),
    ...SERVICES.map(({ route }) => route),
    ...BLOG_POSTS.map(({ slug }) => `/blog/${slug}`),
  ].map((path) => ({ url: new URL(path, siteOrigin).href }));
}
