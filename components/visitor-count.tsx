"use client";

import { useEffect, useState } from "react";
import { EyeIcon } from "@/components/icons/eye-icon";
import { Tooltip } from "@/components/ui/tooltip";

let visitorsRequest: Promise<number | null> | null = null;

function loadVisitors() {
  visitorsRequest ??= fetch("/api/visitors", { cache: "no-store" })
    .then(async (response) => {
      if (!response.ok) return null;
      const payload = (await response.json()) as { count?: number };
      return typeof payload.count === "number" ? payload.count : null;
    })
    .catch(() => null);

  return visitorsRequest;
}

export function VisitorCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    void loadVisitors().then((value) => {
      if (active) setCount(value);
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <Tooltip label="Visitors" side="top">
      <button
        type="button"
        aria-label={count === null ? "visitors" : `${count} visitors`}
        className="inline-flex cursor-default items-center gap-1.5 text-xs tracking-[-0.01em] text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
      >
        <EyeIcon className="h-3.5 w-3.5" />
        {count === null ? null : <span>{count.toLocaleString("en-US")}</span>}
      </button>
    </Tooltip>
  );
}
