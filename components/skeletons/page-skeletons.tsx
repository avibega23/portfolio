import type { ReactNode } from "react";
import Container from "@/components/common/container";
import { ContributionSkeleton } from "@/components/contributions/contribution-skeleton";
import { BackIcon } from "@/components/icons/back-icon";
import { SearchIcon } from "@/components/icons/search-icon";
import { ResumePageSkeleton } from "@/components/skeletons/resume-page-skeleton";
import { Skeleton, SkeletonLine } from "@/components/ui/skeleton";
import { experiences } from "@/config/Experience";
import { githubConfig } from "@/config/Github";
import { leetcodeConfig } from "@/config/LeetCode";
import { projects } from "@/config/Projects";

const titleWidths = ["w-3/5", "w-2/5", "w-1/2", "w-1/3", "w-7/12"];
const headingClass = "text-2xl font-bold tracking-[-0.03em] sm:text-[32px]";

function Bar({ className }: { className: string }) {
  return <Skeleton className={`h-2.5 ${className}`} rounded="rounded-sm" />;
}

function PageShell({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div role="status" aria-busy="true" aria-label={`Loading ${label}`}>
      <Container className="page-transition min-h-screen pb-16">
        <div aria-hidden="true" className="pt-4">
          {children}
        </div>
      </Container>
    </div>
  );
}

function Heading({
  children,
  tone = "text-foreground",
}: {
  children: ReactNode;
  tone?: string;
}) {
  return <p className={`${headingClass} ${tone}`}>{children}</p>;
}

function ListRows({ count }: { count: number }) {
  return (
    <div className="flex flex-col">
      {titleWidths.slice(0, count).map((width) => (
        <div
          key={width}
          className="flex items-center justify-between gap-6 py-2"
        >
          <SkeletonLine className="flex-1 text-[15px] leading-snug">
            <Skeleton className={`h-3 ${width}`} rounded="rounded-sm" />
          </SkeletonLine>
          <Bar className="w-10" />
        </div>
      ))}
    </div>
  );
}

function ListGroup({ count }: { count: number }) {
  return (
    <div>
      <SkeletonLine className="pb-1 text-xs">
        <Bar className="w-20" />
      </SkeletonLine>
      <ListRows count={count} />
    </div>
  );
}

function SearchBar() {
  return (
    <div className="relative">
      <SearchIcon className="absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-muted" />
      <div className="py-2.5 pr-8 pl-7 text-[15px] tracking-[-0.015em] text-muted">
        Search
      </div>
      <span className="absolute inset-x-0 bottom-0 h-px bg-writing-rule" />
    </div>
  );
}

function ProjectGrid({
  className,
  preview = false,
}: {
  className?: string;
  preview?: boolean;
}) {
  return (
    <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${className ?? ""}`}>
      {projects.map((project, index) => (
        <div
          key={project.id}
          className={`rounded-xl border border-foreground/15 bg-background p-1 ${
            preview && index >= 2 ? "max-sm:hidden" : ""
          }`}
        >
          <div className="skeleton aspect-[16/10] w-full rounded-[calc(0.75rem-0.25rem)]" />
          <div className="px-1.5 pt-2.5 pb-2">
            <SkeletonLine className="text-[16px]">
              <Skeleton className="h-3.5 w-1/2" rounded="rounded-sm" />
            </SkeletonLine>
            <div className="mt-1 flex h-10 flex-col justify-around">
              <Bar className="w-full" />
              <Bar className="w-3/4" />
            </div>
            <div className="mt-2.5 flex gap-1.5">
              <Skeleton className="h-[22px] w-14" />
              <Skeleton className="h-[22px] w-16" />
            </div>
            <div className="mt-2.5 flex min-h-9 items-center">
              <Bar className="w-20" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="block pb-4 text-xs font-semibold tracking-tight text-muted">
      {children}
    </span>
  );
}

export function HomeSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading home">
      <Container className="page-transition flex flex-col gap-16 pb-16">
        <div aria-hidden="true" className="flex flex-col gap-4 pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Skeleton className="h-16 w-16" rounded="rounded-2xl" />
            <div className="flex flex-col gap-3">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-3.5 w-40" rounded="rounded-sm" />
            </div>
          </div>
          <div className="flex max-w-xl flex-col gap-3 py-1.5">
            <Skeleton className="h-3 w-full" rounded="rounded-sm" />
            <Skeleton className="h-3 w-4/5" rounded="rounded-sm" />
            <Skeleton className="mt-2 h-3 w-56" rounded="rounded-sm" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-[30px] w-[88px]" rounded="rounded-xl" />
            <Skeleton className="h-[30px] w-20" rounded="rounded-xl" />
          </div>
          <div className="flex gap-3">
            {[0, 1, 2, 3, 4].map((index) => (
              <Skeleton key={index} className="h-5 w-5" />
            ))}
          </div>
        </div>

        <div aria-hidden="true">
          <SectionLabel>EXPERIENCE</SectionLabel>
          <div className="flex flex-col gap-3">
            {experiences.map((experience) => (
              <div key={experience.id} className="flex items-center gap-3">
                <Skeleton className="h-10 w-10" rounded="rounded-[10px]" />
                <div className="flex-1">
                  <SkeletonLine className="text-[16px]">
                    <Skeleton className="h-3.5 w-32" rounded="rounded-sm" />
                  </SkeletonLine>
                  <SkeletonLine className="mt-0.5 text-[13px]">
                    <Bar className="w-28" />
                  </SkeletonLine>
                </div>
                <div className="flex flex-col items-end gap-2.5 pr-9">
                  <Bar className="w-24" />
                  <Bar className="w-12" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div aria-hidden="true">
          <SectionLabel>PROJECTS</SectionLabel>
          <ProjectGrid preview />
        </div>

        <div aria-hidden="true">
          <SectionLabel>JOURNALING</SectionLabel>
          <ListRows count={3} />
        </div>

        <ContributionSkeleton
          label={githubConfig.label}
          loadingLabel="Loading GitHub contributions"
          summary={githubConfig.summary}
          handle={`@${githubConfig.username}`}
        />
        <ContributionSkeleton
          label={leetcodeConfig.label}
          loadingLabel="Loading LeetCode submissions"
          summary={leetcodeConfig.summary}
          handle={leetcodeConfig.username}
        />
      </Container>
    </div>
  );
}

export function ProjectsSkeleton() {
  return (
    <PageShell label="projects">
      <Heading>Projects</Heading>
      <ProjectGrid className="mt-6" />
    </PageShell>
  );
}

export function BlogSkeleton() {
  return (
    <PageShell label="blog">
      <Heading tone="text-reading-title">Blog</Heading>
      <SkeletonLine className="mt-2 text-[13px]">
        <Bar className="w-12" />
      </SkeletonLine>
      <div className="mt-6">
        <SearchBar />
        <div className="mt-6">
          <ListRows count={5} />
        </div>
      </div>
    </PageShell>
  );
}

export function JournalSkeleton() {
  return (
    <PageShell label="journal">
      <Heading tone="text-reading-title">Journal</Heading>
      <div className="mt-6 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[13px]">
          <SkeletonLine>
            <Bar className="w-32" />
          </SkeletonLine>
          <SkeletonLine className="ml-auto">
            <Bar className="w-52" />
          </SkeletonLine>
        </div>
        <div className="flex flex-wrap gap-1">
          {Array.from({ length: 365 }, (_, index) => (
            <span
              key={index}
              className="h-2.5 w-2.5 rounded-[2px] bg-writing-empty"
            />
          ))}
        </div>
      </div>
      <div className="mt-10">
        <SearchBar />
        <div className="mt-6 flex flex-col gap-9">
          <ListGroup count={3} />
          <ListGroup count={2} />
        </div>
      </div>
    </PageShell>
  );
}

export function ArticleSkeleton({ kind }: { kind: "blog" | "journal" }) {
  return (
    <PageShell label={kind === "blog" ? "blog post" : "journal entry"}>
      <div>
        <span className="inline-flex items-center gap-1 text-[13px] tracking-[-0.015em] text-muted">
          <BackIcon className="h-4 w-4" />
          <span>{kind === "blog" ? "Back to blog" : "Back to journal"}</span>
        </span>
      </div>
      <SkeletonLine className="mt-8 text-[13px]">
        <Bar className={kind === "blog" ? "w-24" : "w-36"} />
      </SkeletonLine>
      <SkeletonLine className={`mt-2 ${headingClass}`}>
        <Skeleton className="h-6 w-3/4 sm:h-7" />
      </SkeletonLine>
      <div
        className={`skeleton mt-7 rounded-xl ring-1 ring-writing-rule ${
          kind === "blog" ? "aspect-[16/10]" : "aspect-[1200/630]"
        }`}
      />
      <div className="mt-8 flex flex-col gap-7">
        {[
          ["w-full", "w-full", "w-11/12", "w-2/3"],
          ["w-full", "w-10/12", "w-full", "w-5/12"],
          ["w-11/12", "w-full", "w-3/5"],
        ].map((lines, index) => (
          <div key={index} className="flex flex-col">
            {index === 1 ? (
              <Skeleton className="mt-2 mb-4 h-5 w-44" />
            ) : null}
            {lines.map((width, line) => (
              <span key={line} className="flex h-7 items-center">
                <Skeleton className={`h-3 ${width}`} rounded="rounded-sm" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </PageShell>
  );
}

export function ResumeSkeleton() {
  return (
    <PageShell label="resume">
      <Heading>Resume</Heading>
      <div className="mt-6">
        <div className="h-[min(78vh,860px)] overflow-hidden rounded-xl border border-foreground/15 bg-secondary">
          <ResumePageSkeleton />
        </div>
        <div className="mt-3 flex justify-end">
          <Skeleton className="h-8 w-[82px]" rounded="rounded-xl" />
        </div>
      </div>
    </PageShell>
  );
}
