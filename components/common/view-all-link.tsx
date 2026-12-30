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
        className="group relative inline-flex items-center rounded-md px-4 py-1.5 text-[13px] font-medium tracking-[-0.015em] text-muted transition-colors duration-200 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
      >
        {/* Shift by half the arrow width plus gap so the pair stays centered. */}
        <span className="-translate-x-2.5 can-hover:translate-x-0 can-hover:transition-[translate] can-hover:duration-200 can-hover:ease-out can-hover:group-hover:-translate-x-2.5 can-hover:group-focus-visible:-translate-x-2.5 motion-reduce:transition-none!">
          View all
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.6}
          stroke="currentColor"
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-1.5 -mt-[7px] h-3.5 w-3.5 can-hover:-translate-x-3 can-hover:opacity-0 can-hover:transition-[opacity,translate] can-hover:duration-200 can-hover:ease-out can-hover:group-hover:translate-x-0 can-hover:group-hover:opacity-100 can-hover:group-focus-visible:translate-x-0 can-hover:group-focus-visible:opacity-100 can-hover:motion-reduce:translate-x-0 motion-reduce:transition-none!"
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
