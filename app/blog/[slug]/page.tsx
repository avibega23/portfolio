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
} from "@/lib/writing";

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Blog · Avinoor Singh" };

  return {
    title: `${post.title} · Avinoor Singh`,
    description: post.description ?? post.title,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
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
            backLabel="Blog"
            newer={newer}
            older={older}
          />
        </Reveal>
      </Container>
    </PageTransition>
  );
}
