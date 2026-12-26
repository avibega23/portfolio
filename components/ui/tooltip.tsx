import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TooltipProps = {
  label: string;
  children: ReactNode;
  className?: string;
  side?: "top" | "bottom";
};

export function Tooltip({
  label,
  children,
  className,
  side = "bottom",
}: TooltipProps) {
  const isTop = side === "top";

  return (
    <span className={cn("group relative inline-flex", className)}>
      {children}
      <span
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-1/2 z-[80] inline-flex -translate-x-1/2 items-center justify-center whitespace-nowrap rounded-md bg-primary-black px-2 py-1 text-center text-xs font-medium text-primary-white opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 group-has-[:focus-visible]:opacity-100 motion-reduce:transition-none max-sm:left-auto max-sm:right-0 max-sm:translate-x-0 dark:bg-primary-white dark:text-primary-black",
          isTop ? "bottom-[calc(100%+8px)]" : "top-[calc(100%+8px)]",
        )}
      >
        {label}
        <span
          aria-hidden="true"
          className={cn(
            "absolute left-1/2 -translate-x-1/2 border-[5px] border-transparent max-sm:left-auto max-sm:right-[11px] max-sm:translate-x-0",
            isTop
              ? "top-full border-t-primary-black dark:border-t-primary-white"
              : "bottom-full border-b-primary-black dark:border-b-primary-white",
          )}
        />
      </span>
    </span>
  );
}
