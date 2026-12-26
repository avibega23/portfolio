"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export function ContributionScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.scrollLeft = node.scrollWidth;
  }, []);

  return (
    <div ref={ref} className="hide-scrollbar overflow-x-auto">
      {children}
    </div>
  );
}
