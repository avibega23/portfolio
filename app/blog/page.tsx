import { Suspense } from "react";
import type { Metadata } from "next";
import Container from "@/components/container";
import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { WritingArchive, WritingArchiveFallback } from "@/components/writing-archive";
import {
  getBlogPosts,
  readWritingPage,
  readWritingQuery,
  toWritingListItems,
  writingShareMetadata,
} from "@/lib/writing";

export function generateMetadata(): Metadata {
  const latest = getBlogPosts()[0];

  return writingShareMetadata({
    title: "Blog · Avinoor Singh",
    description: "Notes on the work, written about once a week.",
    path: "/blog",
    image: latest?.image,
    alt: latest?.title ?? "Blog",
  });
}

async function BlogArchive({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
}) {
  const params = await searchParams;

  return (
    <WritingArchive
      items={toWritingListItems(getBlogPosts())}
      basePath="/blog"
      initialQuery={readWritingQuery(params.q)}
      initialPage={readWritingPage(params.page)}
      searchLabel="Search blog"
    />
  );
}

export default function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
}) {
  const postCount = getBlogPosts().length;

  return (
    <PageTransition>
      <Container className="pb-16">
        <Reveal when="mount" y={10}>
          <div className="pt-4">
            <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-[32px]">
              Blog
            </h1>
            <p className="mt-2 text-[13px] tracking-[-0.01em] text-muted">
              {postCount === 1 ? "1 post" : `${postCount} posts`}
            </p>
            <div className="mt-6">
              <Suspense fallback={<WritingArchiveFallback />}>
                <BlogArchive searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </Reveal>
      </Container>
    </PageTransition>
  );
}
