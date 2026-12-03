import type { Metadata } from "next";
import { SITE } from "./site";

/**
 * Metadata for one page: title, description, canonical URL, Open Graph and X.
 * `title` goes through the " · Flowwork" template unless `absoluteTitle` is set.
 */
export const OG_IMAGE = {
  // Bump ?v= when the image changes, so WhatsApp and LinkedIn fetch the new one instead of a cached copy.
  url: "/og-image.png?v=2",
  width: 1200,
  height: 630,
  alt: "Flowwork: Most shoppers leave. We win them back on WhatsApp. WhatsApp cart recovery for Indian D2C brands.",
};

export function pageMeta({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  publishedTime,
  modifiedTime,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: fullTitle,
      description,
      siteName: SITE.name,
      locale: "en_IN",
      images: [OG_IMAGE],
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [SITE.name] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

/** BreadcrumbList for an inner page. Home is added automatically. */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path === "/" ? "" : it.path}`,
    })),
  };
}
