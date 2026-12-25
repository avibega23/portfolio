"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type ExperienceCardProps = {
  company: string;
  role: string;
  period: string;
  duration: string;
  description: string;
  logo?: string;
};

export function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.8}
      stroke="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function CompanyIcon({
  company,
  logo,
}: {
  company: string;
  logo?: string;
}) {
  return (
    <span className="company-logo">
      {logo ? (
        <Image
          src={logo}
          alt=""
          width={40}
          height={40}
          sizes="40px"
          draggable={false}
          className={
            logo === "/experience/bsbh-mess.png"
              ? "company-logo-image company-logo-image-zoomed"
              : "company-logo-image"
          }
        />
      ) : (
        <span className="text-sm font-semibold tracking-[-0.03em] text-ink">
          {company.slice(0, 1)}
        </span>
      )}
    </span>
  );
}

export function ExperienceCard({
  company,
  role,
  period,
  duration,
  description,
  logo,
}: ExperienceCardProps) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const panelId = useId();
  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.38, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <article
      className={cn(
        "overflow-hidden transition-colors",
        open ? "border-foreground/20" : "hover:border-foreground/16",
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className="group flex w-full cursor-pointer items-center gap-3 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-foreground/40"
      >
        <CompanyIcon company={company} logo={logo} />

        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-semibold tracking-[-0.02em] text-foreground">
            {company}
          </span>
          <span className="mt-0.5 block truncate text-sm text-muted">
            {role}
          </span>
        </span>

        <span className="flex shrink-0 items-center gap-2.5">
          <span className="text-right">
            <span className="block text-xs font-medium tracking-[-0.01em] text-muted">
              {period}
            </span>
            <span className="mt-0.5 block text-[11px] text-muted/80">
              {duration}
            </span>
          </span>
          <motion.span
            aria-hidden="true"
            animate={{ rotate: open ? 180 : 0 }}
            transition={transition}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted transition-colors group-hover:bg-secondary group-hover:text-foreground"
          >
            <ChevronIcon className="h-4 w-4" />
          </motion.span>
        </span>
      </button>

      <motion.div
        id={panelId}
        initial={false}
        animate={open ? "open" : "closed"}
        variants={{
          open: { height: "auto", opacity: 1 },
          closed: { height: 0, opacity: 0 },
        }}
        transition={transition}
        aria-hidden={!open}
        className="overflow-hidden"
      >
        <div className="pt-1 pb-4 pl-[3.25rem]">
          <motion.p
            initial={false}
            animate={{ y: open ? 0 : 6, opacity: open ? 1 : 0 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: 0.32,
                    ease: [0.22, 1, 0.36, 1],
                    delay: open ? 0.04 : 0,
                  }
            }
            className="w-full text-[15px] leading-7 tracking-[-0.011em] text-foreground/85"
          >
            {description}
          </motion.p>
        </div>
      </motion.div>
    </article>
  );
}
