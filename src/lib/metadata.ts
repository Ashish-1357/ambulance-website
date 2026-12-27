import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/siteData";

export const DEFAULT_OG_IMAGE = {
  url: "/images/hero-ambulance.jpg",
  width: 1344,
  height: 756,
  alt: "Vishal Kumar Ambulance Service emergency vehicle for 24/7 ambulance booking in Kolkata",
} as const;

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  openGraphTitle?: string;
  openGraphDescription?: string;
  twitterTitle?: string;
  twitterDescription?: string;
}

/**
 * Builds consistent page metadata so Next.js shallow metadata merging does not
 * drop openGraph images, siteName, locale, or page-specific Twitter tags.
 */
export function createPageMetadata({
  title,
  description,
  path,
  openGraphTitle,
  openGraphDescription,
  twitterTitle,
  twitterDescription,
}: PageMetadataOptions): Metadata {
  const canonicalPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  const ogTitle = openGraphTitle ?? title;
  const ogDescription = openGraphDescription ?? description;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalPath,
      siteName: BUSINESS_INFO.name,
      locale: "en_IN",
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: twitterTitle ?? ogTitle,
      description: twitterDescription ?? ogDescription,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
