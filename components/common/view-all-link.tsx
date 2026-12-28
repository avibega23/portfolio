import Link from "next/link";

export function ViewAllLink({
  href,
  transitionTypes,
}: {
  href: string;
  transitionTypes?: string[];
}) {
  return (
    <div className="mt-6 flex justify-center">
      <Link
        href={href}
        transitionTypes={transitionTypes}
        className="group inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium tracking-[-0.015em] text-muted transition-colors duration-200 hover:bg-secondary hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
      >
        View all
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.6}
          stroke="currentColor"
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 12h15m0 0-5.25-5.25M19.5 12l-5.25 5.25"
          />
        </svg>
      </Link>
    </div>
  );
}
