"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatDayLabel(date: string, count: number, noun: string) {
  const [year, month, day] = date.split("-").map(Number);
  const when = `${monthNames[(month ?? 1) - 1]} ${day}, ${year}`;

  if (count === 0) return `No ${noun}s on ${when}`;
  if (count === 1) return `1 ${noun} on ${when}`;
  return `${count} ${noun}s on ${when}`;
}

export function ContributionDay({
  date,
  count,
  noun,
  className,
}: {
  date: string;
  count: number;
  noun: string;
  className: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ left: 0, top: 0 });
  const label = formatDayLabel(date, count, noun);

  const show = () => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      left: rect.left + rect.width / 2,
      top: rect.top,
    });
    setOpen(true);
  };

  const hide = () => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const close = () => setOpen(false);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  return (
    <>
      <button
        ref={ref}
        type="button"
        aria-label={label}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        className={`block appearance-none border-0 p-0 ${className}`}
      />
      {open
        ? createPortal(
            <span
              role="tooltip"
              className="pointer-events-none fixed z-[80] inline-flex -translate-x-1/2 -translate-y-[calc(100%+8px)] items-center justify-center whitespace-nowrap rounded-md bg-primary-black px-2 py-1 text-center text-xs font-medium text-primary-white dark:bg-primary-white dark:text-primary-black"
              style={{ left: coords.left, top: coords.top }}
            >
              {label}
              <span
                aria-hidden="true"
                className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-primary-black dark:border-t-primary-white"
              />
            </span>,
            document.body,
          )
        : null}
    </>
  );
}
