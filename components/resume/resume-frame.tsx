"use client";

import { useEffect, useState } from "react";
import { ResumePageSkeleton } from "@/components/skeletons/resume-page-skeleton";

export function ResumeFrame({ src }: { src: string }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Never leave the skeleton up if the load event was missed.
    const timer = window.setTimeout(() => setLoaded(true), 8000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      aria-busy={!loaded}
      className="relative h-[min(78vh,860px)] overflow-hidden rounded-xl border border-foreground/15 bg-secondary"
    >
      <iframe
        title="Resume"
        src={src}
        onLoad={() => setLoaded(true)}
        className="h-full w-full border-0 bg-background"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-[opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${
          loaded ? "invisible opacity-0 [&_.skeleton]:animate-none" : "opacity-100"
        }`}
      >
        <ResumePageSkeleton />
      </div>
    </div>
  );
}
