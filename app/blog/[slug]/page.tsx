import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/container";
import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { WritingArticle } from "@/components/writing-article";
import {
  getBlogPost,
  getBlogPosts,
  getWritingNeighbors,
  writingShareMetadata,
} from "@/lib/writing";

const emptyBlogSlug = "__placeholder__";

export function generateStaticParams() {
  const posts = getBlogPosts();
  if (posts.length === 0) return [{ slug: emptyBlogSlug }];

  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === emptyBlogSlug) {
    return writingShareMetadata({
      title: "Blog · Avinoor Singh",
      description: "Notes on the work, written about once a week.",
      path: "/blog",
      alt: "Blog",
    });
  }

  const post = getBlogPost(slug);
  if (!post) {
    return writingShareMetadata({
      title: "Blog · Avinoor Singh",
      description: "Notes on the work, written about once a week.",
      path: "/blog",
      alt: "Blog",
    });
  }

  return writingShareMetadata({
    title: `${post.title} · Avinoor Singh`,
    description: post.description ?? post.title,
    path: `/blog/${post.slug}`,
    image: post.image,
    alt: post.title,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === emptyBlogSlug) notFound();

  const post = getBlogPost(slug);
  if (!post) notFound();

  const { newer, older } = getWritingNeighbors(getBlogPosts(), post.slug);

  return (
    <PageTransition>
      <Container className="pb-16">
        <Reveal when="mount" y={10}>
          <WritingArticle
            entry={post}
            backHref="/blog"
            newer={newer}
            older={older}
          />
        </Reveal>
      </Container>
    </PageTransition>
  );
}
