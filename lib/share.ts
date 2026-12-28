import type { Metadata } from "next";

export const siteName = "Avinoor Singh";
export const siteDescription = "I am an Engineer";
export const shareImagePath = "/og.jpg";
export const shareImageAlt = "Avinoor Singh portfolio";

export function siteOrigin() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionHost) return `https://${productionHost.replace(/\/$/, "")}`;

  if (process.env.NODE_ENV === "production") return "https://avibega.tech";

  return "http://localhost:3000";
}

export function shareMetadata({
  title,
  description,
  path,
  image,
  alt = shareImageAlt,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  alt?: string;
  type?: "website" | "article";
}): Metadata {
  const imageUrl = image ?? shareImagePath;
  const imageMeta = image
    ? { url: imageUrl, alt }
    : {
        url: shareImagePath,
        width: 1200,
        height: 630,
        alt: shareImageAlt,
        type: "image/jpeg",
      };

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: path,
      type,
      siteName,
      locale: "en_US",
      images: [imageMeta],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
