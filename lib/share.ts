import type { Metadata } from "next";

export const siteName = "Avinoor Singh";
export const siteDescription = "I am an Engineer";
export const shareImagePath = "/opengraph-image.jpg";
export const shareImageAlt = "Avinoor Singh portfolio";
export const shareImageWidth = 1200;
export const shareImageHeight = 630;
export const shareImageType = "image/jpeg";
export const twitterHandle = "@avibega23";

export function siteOrigin() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionHost) return `https://${productionHost.replace(/\/$/, "")}`;

  if (process.env.NODE_ENV === "production") return "https://avibega.tech";

  return "http://localhost:3000";
}

export function absoluteUrl(path: string) {
  return new URL(path, `${siteOrigin()}/`).toString();
}

export function shareMetadata({
  title,
  description,
  path,
  image,
  alt = shareImageAlt,
  type = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  alt?: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const pageUrl = path === "/" ? siteOrigin() : absoluteUrl(path);
  const imageUrl = absoluteUrl(image ?? shareImagePath);
  const imageMeta = {
    url: imageUrl,
    ...(imageUrl.startsWith("https://") ? { secureUrl: imageUrl } : {}),
    width: shareImageWidth,
    height: shareImageHeight,
    alt: image ? alt : shareImageAlt,
    type: shareImageType,
  };

  const openGraph = {
    title,
    description,
    url: pageUrl,
    siteName,
    locale: "en_US",
    ...(image ? { images: [imageMeta] } : {}),
  };

  return {
    title,
    description,
    applicationName: siteName,
    authors: [{ name: siteName, url: absoluteUrl("/") }],
    creator: siteName,
    publisher: siteName,
    alternates: { canonical: pageUrl },
    robots: { "max-image-preview": "large" },
    openGraph:
      type === "article"
        ? {
            ...openGraph,
            type: "article",
            authors: [siteName],
            ...(publishedTime ? { publishedTime } : {}),
          }
        : { ...openGraph, type: "website" },
    twitter: {
      card: "summary_large_image",
      site: twitterHandle,
      creator: twitterHandle,
      title,
      description,
      images: [imageMeta],
    },
    other: {
      "twitter:url": pageUrl,
      "twitter:domain": new URL(pageUrl).host,
    },
  };
}
