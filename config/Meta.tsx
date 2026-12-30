import type { Metadata } from "next";
import {
  shareMetadata,
  siteDescription,
  siteName,
  siteOrigin,
} from "@/lib/share";
import type { WritingEntry } from "@/types/writing";

export interface PageMeta {
  title: string;
  description: string;
}

export const siteConfig = {
  name: siteName,
  description: siteDescription,
  url: siteOrigin,
};

export const pageMetadata: Record<string, PageMeta> = {
  "/": {
    title: "Avinoor Singh | Software Engineer",
    description: siteDescription,
  },
  "/projects": {
    title: "Projects · Avinoor Singh",
    description: siteDescription,
  },
  "/blog": {
    title: "Blog · Avinoor Singh",
    description: "Notes on the work, written about once a week.",
  },
  "/journal": {
    title: "Journal · Avinoor Singh",
    description: "A daily record of the year.",
  },
  "/resume": {
    title: "Resume · Avinoor Singh",
    description: siteDescription,
  },
};

export function getPageMetadata(pathname: string): PageMeta {
  return pageMetadata[pathname] ?? pageMetadata["/"];
}

export function generateMetadata(pathname: string): Metadata {
  const pageMeta = getPageMetadata(pathname);

  return {
    metadataBase: new URL(siteOrigin()),
    ...shareMetadata({
      title: pageMeta.title,
      description: pageMeta.description,
      path: pathname,
    }),
  };
}

export function rootMetadata(): Metadata {
  return {
    metadataBase: new URL(siteOrigin()),
    ...shareMetadata({
      title: siteName,
      description: siteDescription,
      path: "/",
    }),
  };
}

const writingShareImageVersion = "journal-grid-2";

export function writingShareImagePath(
  entry: Pick<WritingEntry, "kind" | "slug" | "title" | "date" | "description">,
) {
  const version = [
    writingShareImageVersion,
    entry.date,
    entry.title,
    entry.description ?? "",
  ].join("|");

  return `/og/${entry.kind}/${entry.slug}.jpg?v=${encodeURIComponent(version)}`;
}

export function writingShareMetadata({
  title,
  description,
  path,
  entry,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  entry?: WritingEntry;
  type?: "website" | "article";
}): Metadata {
  return shareMetadata({
    title,
    description,
    path,
    image: entry ? writingShareImagePath(entry) : undefined,
    alt: entry?.title,
    type,
    publishedTime:
      type === "article" && entry ? `${entry.date}T00:00:00+05:30` : undefined,
  });
}

export function writingPageMetadata(
  pathname: "/blog" | "/journal",
  entry?: WritingEntry,
): Metadata {
  const pageMeta = getPageMetadata(pathname);

  return writingShareMetadata({
    title: pageMeta.title,
    description: pageMeta.description,
    path: pathname,
    entry,
  });
}

export function writingEntryMetadata(
  pathname: "/blog" | "/journal",
  entry: WritingEntry | undefined,
  missingPath: string,
): Metadata {
  if (!entry) return writingPageMetadata(pathname);

  return writingShareMetadata({
    title: `${entry.title} · Avinoor Singh`,
    description: entry.description ?? entry.title,
    path: missingPath,
    entry,
    type: "article",
  });
}
