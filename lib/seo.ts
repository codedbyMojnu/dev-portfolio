import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants";

interface BuildMetadataArgs {
  title?: string;
  description?: string;
  path?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
  noIndex?: boolean;
}

/**
 * Central metadata builder so every route produces consistent, correct
 * SEO tags (title template, canonical URL, Open Graph, Twitter Card).
 *
 * Open Graph / Twitter *images* are intentionally NOT set here — every
 * route provides its own `opengraph-image.tsx` (see app/opengraph-image.tsx
 * and the per-slug variants), which Next.js automatically generates as a
 * PNG at build time and merges into this metadata. That keeps social
 * preview images on-brand without shipping a single static image asset.
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  type = "website",
  publishedTime,
  modifiedTime,
  tags,
  noIndex = false,
}: BuildMetadataArgs = {}): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    keywords: [...siteConfig.keywords, ...(tags ?? [])],
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_US",
      type,
      ...(type === "article" && {
        publishedTime,
        modifiedTime,
        authors: [siteConfig.name],
        tags,
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
