import type { ReactNode } from "react";

export function Skeleton({
  className = "",
  rounded = "rounded-md",
}: {
  className?: string;
  rounded?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`skeleton shrink-0 align-middle ${rounded} ${className}`}
    />
  );
}

// Holds the height of one line of text so the layout stays put when it loads.
export function SkeletonLine({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <span className={`flex items-center ${className}`}>
      <span aria-hidden="true">{"\u200b"}</span>
      {children}
    </span>
  );
}
