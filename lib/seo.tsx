import type { Metadata } from "next";

export const siteOrigin = "https://www.serio.social";
export const organizationId = `${siteOrigin}/#organization`;

const brandImage = { url: "/logo.png", width: 500, height: 500, alt: "Serio Social logo" };

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  article?: { image?: typeof brandImage; publishedTime?: string },
): Metadata {
  const url = new URL(path, siteOrigin).href;
  const image = article?.image ?? brandImage;
  const socialImage = { ...image, url: new URL(image.url, siteOrigin).href };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Serio Social",
      images: [socialImage],
      ...(article ? { type: "article", publishedTime: article.publishedTime } : { type: "website" }),
    },
    twitter: {
      card: article?.image ? "summary_large_image" : "summary",
      title,
      description,
      images: [socialImage],
    },
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function breadcrumb(items: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: new URL(path, siteOrigin).href,
    })),
  };
}
