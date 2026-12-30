import { Skeleton } from "@/components/ui/skeleton";

const sections = [
  ["w-full", "w-11/12", "w-3/4"],
  ["w-full", "w-5/6", "w-11/12", "w-2/3"],
  ["w-11/12", "w-full", "w-1/2"],
];

export function ResumePageSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col gap-8 bg-background p-8 sm:p-12"
    >
      <div className="flex flex-col items-center gap-3">
        <Skeleton className="h-6 w-48 max-w-full" />
        <Skeleton className="h-3 w-64 max-w-full" rounded="rounded-sm" />
      </div>
      {sections.map((lines, index) => (
        <div key={index} className="flex flex-col gap-3">
          <Skeleton className="h-4 w-32" rounded="rounded-sm" />
          <span className="h-px bg-foreground/10" />
          <div className="flex justify-between gap-6">
            <Skeleton className="h-3 w-40" rounded="rounded-sm" />
            <Skeleton className="h-3 w-20" rounded="rounded-sm" />
          </div>
          {lines.map((width, line) => (
            <Skeleton
              key={line}
              className={`h-2.5 ${width}`}
              rounded="rounded-sm"
            />
          ))}
        </div>
      ))}
    </div>
  );
}
