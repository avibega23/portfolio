import type { ReactNode } from "react";

export function ContributionScroll({ children }: { children: ReactNode }) {
  return (
    <div dir="rtl" className="hide-scrollbar overflow-x-auto">
      <div dir="ltr" className="w-max">
        {children}
      </div>
    </div>
  );
}
