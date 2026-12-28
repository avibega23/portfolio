import Link from "next/link";
import { BackIcon } from "@/components/icons/back-icon";

export function BackLink({
  href,
  label,
  transitionTypes,
  text,
}: {
  href: string;
  label: string;
  transitionTypes?: string[];
  text?: string;
}) {
  return (
    <Link
      href={href}
      transitionTypes={transitionTypes}
      aria-label={label}
      className={
        text
          ? "inline-flex items-center gap-1 text-[13px] tracking-[-0.015em] text-muted transition-colors duration-200 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
          : "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted transition-colors duration-200 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
      }
    >
      <BackIcon className={text ? "h-4 w-4" : "h-5 w-5"} />
      {text ? <span>{text}</span> : null}
    </Link>
  );
}
