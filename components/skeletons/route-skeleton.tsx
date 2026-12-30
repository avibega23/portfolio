"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import {
  ArticleSkeleton,
  BlogSkeleton,
  HomeSkeleton,
  JournalSkeleton,
  ProjectsSkeleton,
  ResumeSkeleton,
} from "@/components/skeletons/page-skeletons";

function CurrentRouteSkeleton() {
  const [, section, entry] = usePathname().split("/");

  if (section === "projects") return <ProjectsSkeleton />;
  if (section === "resume") return <ResumeSkeleton />;
  if (section === "blog") {
    return entry ? <ArticleSkeleton kind="blog" /> : <BlogSkeleton />;
  }
  if (section === "journal") {
    return entry ? <ArticleSkeleton kind="journal" /> : <JournalSkeleton />;
  }
  return <HomeSkeleton />;
}

// A parent loading.tsx also covers the routes nested below it, so the
// skeleton is picked from the path being opened.
export function RouteSkeleton({
  fallback = "home",
}: {
  fallback?: "home" | "blog" | "journal";
}) {
  return (
    <Suspense
      fallback={
        fallback === "home" ? <HomeSkeleton /> : <ArticleSkeleton kind={fallback} />
      }
    >
      <CurrentRouteSkeleton />
    </Suspense>
  );
}
