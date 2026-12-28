"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { books } from "@/config/Books";
import type { Book } from "@/types/book";
import { cn } from "@/lib/utils";

type Rect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type Flight = {
  token: number;
  id: string;
  dir: "out" | "in";
  from: Rect;
  to: Rect;
};

type Tip = {
  label: string;
  left: number;
  top: number;
};

const previewWidth = 148;
const previewGap = 32;
const flightEase = [0.22, 1, 0.36, 1] as const;
const outMs = 920;
const inMs = 760;

function readRect(node: HTMLElement | null): Rect | null {
  if (!node) return null;
  const rect = node.getBoundingClientRect();
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  };
}

function BookFace({ book, mode }: { book: Book; mode: "spine" | "cover" }) {
  const image = mode === "cover" ? book.front : book.side;

  return (
    <span className="relative flex h-full w-full items-center justify-center overflow-hidden bg-shelf-book">
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          sizes={mode === "cover" ? "148px" : "36px"}
          draggable={false}
          className={mode === "cover" ? "object-contain" : "object-cover"}
        />
      ) : (
        <span
          className={cn(
            "relative z-10 text-shelf-ink",
            mode === "cover"
              ? "px-3 text-center text-[13px] font-semibold tracking-[-0.02em]"
              : "max-h-[88%] truncate text-[10px] font-medium tracking-[0.12em] [writing-mode:vertical-rl] rotate-180",
          )}
        >
          {book.name}
        </span>
      )}
    </span>
  );
}

export function Bookshelf() {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const flyerRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const activeRef = useRef<string | null>(null);
  const fitsRef = useRef(false);
  const flightToken = useRef(0);
  const releaseTimer = useRef<number | null>(null);

  const [fits, setFits] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [shownId, setShownId] = useState<string | null>(null);
  const [flight, setFlight] = useState<Flight | null>(null);
  const [tip, setTip] = useState<Tip | null>(null);

  const shownBook = books.find((book) => book.id === shownId) ?? null;
  const activeBook = books.find((book) => book.id === activeId) ?? null;
  const flyingBook = books.find((book) => book.id === flight?.id) ?? null;
  const previewOpen = Boolean(activeBook) && fits;

  const hideTip = () => setTip(null);

  const showTip = (label: string, node: HTMLElement) => {
    const rect = node.getBoundingClientRect();
    setTip({
      label,
      left: rect.left + rect.width / 2,
      top: rect.top,
    });
  };

  const cancelRelease = () => {
    if (releaseTimer.current) window.clearTimeout(releaseTimer.current);
    releaseTimer.current = null;
  };

  const land = (id: string) => {
    setFlight(null);
    setShownId(id);
  };

  const clearShelf = () => {
    setFlight(null);
    setShownId(null);
    setActiveId(null);
  };

  const finishFlight = (token: number, dir: "out" | "in", id: string) => {
    if (token !== flightToken.current) return;

    if (dir === "out") {
      if (activeRef.current !== id) return;
      land(id);
      return;
    }

    if (activeRef.current) return;
    clearShelf();
  };

  const pull = (id: string) => {
    cancelRelease();
    if (!fitsRef.current || activeRef.current === id) return;

    activeRef.current = id;
    setShownId(null);
    setActiveId(id);

    const from = readRect(slotRefs.current[id]);
    const to = readRect(previewRef.current);

    if (reduceMotion || !from || !to) {
      land(id);
      return;
    }

    const token = ++flightToken.current;
    setFlight({ token, id, dir: "out", from, to });
  };

  const release = () => {
    const id = activeRef.current;
    if (!id) return;

    activeRef.current = null;
    hideTip();

    const from = readRect(flyerRef.current) ?? readRect(previewRef.current);
    const to = readRect(slotRefs.current[id]);

    setShownId(null);

    if (reduceMotion || !fitsRef.current || !from || !to) {
      clearShelf();
      return;
    }

    const token = ++flightToken.current;
    setFlight({ token, id, dir: "in", from, to });
  };

  const scheduleRelease = () => {
    cancelRelease();
    releaseTimer.current = window.setTimeout(() => {
      releaseTimer.current = null;
      release();
    }, 140);
  };

  useLayoutEffect(() => {
    const update = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const nextFits =
        stage.getBoundingClientRect().left - previewGap - previewWidth >= 8;
      fitsRef.current = nextFits;
      setFits(nextFits);
      if (!nextFits) {
        activeRef.current = null;
        setFlight(null);
        setShownId(null);
        setActiveId(null);
      }
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    return () => cancelRelease();
  }, []);

  useEffect(() => {
    if (!flight) return;

    const duration = flight.dir === "out" ? outMs : inMs;
    const timer = window.setTimeout(() => {
      finishFlight(flight.token, flight.dir, flight.id);
    }, duration + 40);

    return () => window.clearTimeout(timer);
  }, [flight]);

  useEffect(() => {
    if (!tip && !flight) return;

    const closeTip = () => setTip(null);
    window.addEventListener("scroll", closeTip, true);
    window.addEventListener("resize", closeTip);
    return () => {
      window.removeEventListener("scroll", closeTip, true);
      window.removeEventListener("resize", closeTip);
    };
  }, [tip, flight]);

  const flightMs = flight?.dir === "in" ? inMs : outMs;

  return (
    <section
      className="relative hidden w-full flex-col lg:flex"
      aria-label="Bookshelf"
    >
      <span className="pb-4 text-xs font-semibold tracking-tight text-muted">
        BOOKSHELF
      </span>

      <div
        ref={stageRef}
        className="relative w-full"
        onPointerEnter={cancelRelease}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") scheduleRelease();
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) release();
        }}
      >
        <div
          className={cn(
            "absolute top-1/2 right-[calc(100%+2rem)] z-30 w-[148px] -translate-y-1/2 transition-opacity duration-200",
            previewOpen ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          aria-hidden={!previewOpen}
        >
          <span
            aria-hidden="true"
            className="absolute top-0 left-full h-full w-8"
          />
          <div className="rounded-xl border border-foreground/20 bg-background p-1">
            <div
              ref={previewRef}
              className="relative h-[212px] overflow-hidden rounded-[calc(0.75rem-0.25rem)] bg-shelf"
            >
              {shownBook ? (
                <div className="absolute inset-0">
                  <BookFace book={shownBook} mode="cover" />
                </div>
              ) : null}
            </div>
          </div>
          <p className="mt-2 min-h-5 truncate text-sm tracking-[-0.015em] text-foreground">
            {activeBook ? activeBook.name : "\u00a0"}
          </p>
        </div>

        <div className="relative flex h-[188px] w-full items-end rounded-xl border border-foreground/20 bg-shelf px-2.5 py-2.5">
          <div className="hide-scrollbar flex h-full w-full items-end gap-[2px] overflow-x-auto">
            {books.map((book) => {
              const pulled = activeId === book.id;

              return (
                <button
                  key={book.id}
                  ref={(node) => {
                    slotRefs.current[book.id] = node;
                  }}
                  type="button"
                  aria-label={book.name}
                  aria-pressed={pulled}
                  onPointerEnter={(event) => {
                    showTip(book.name, event.currentTarget);
                    if (event.pointerType === "mouse") pull(book.id);
                  }}
                  onPointerLeave={hideTip}
                  onFocus={(event) => {
                    showTip(book.name, event.currentTarget);
                    pull(book.id);
                  }}
                  onClick={() => pull(book.id)}
                  className="relative h-full shrink-0 cursor-pointer rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
                  style={{ width: book.width }}
                >
                  {pulled ? null : (
                    <span className="absolute inset-0 overflow-hidden rounded-[2px] border border-foreground/20">
                      <BookFace book={book} mode="spine" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {flight && flyingBook
        ? createPortal(
            <motion.div
              key={flight.token}
              ref={flyerRef}
              className="pointer-events-none fixed z-40 overflow-hidden border border-foreground/20"
              initial={{
                left: flight.from.left,
                top: flight.from.top,
                width: flight.from.width,
                height: flight.from.height,
                rotate: 0,
                borderRadius: flight.dir === "out" ? 2 : 8,
              }}
              animate={{
                left: [
                  flight.from.left,
                  flight.from.left,
                  flight.from.left + (flight.to.left - flight.from.left) * 0.38,
                  flight.to.left,
                ],
                top: [
                  flight.from.top,
                  flight.from.top - 18,
                  Math.min(flight.from.top, flight.to.top) - 28,
                  flight.to.top,
                ],
                width: [
                  flight.from.width,
                  flight.from.width + 2,
                  flight.from.width +
                    (flight.to.width - flight.from.width) * 0.42,
                  flight.to.width,
                ],
                height: [
                  flight.from.height,
                  flight.from.height + 10,
                  Math.max(flight.from.height, flight.to.height) * 0.72,
                  flight.to.height,
                ],
                rotate: flight.dir === "out" ? [0, -4, -2, 0] : [0, 2, 3, 0],
                borderRadius: flight.dir === "out" ? [2, 2, 6, 8] : [8, 6, 3, 2],
              }}
              transition={{
                duration: flightMs / 1000,
                ease: flightEase,
                times: [0, 0.18, 0.52, 1],
              }}
              onAnimationComplete={() =>
                finishFlight(flight.token, flight.dir, flight.id)
              }
            >
              <motion.span
                className="absolute inset-0"
                initial={{ opacity: flight.dir === "out" ? 1 : 0 }}
                animate={{
                  opacity: flight.dir === "out" ? [1, 1, 0] : [0, 0, 1],
                }}
                transition={{
                  duration: flightMs / 1000,
                  times: flight.dir === "out" ? [0, 0.42, 0.78] : [0, 0.28, 0.7],
                  ease: "easeInOut",
                }}
              >
                <BookFace book={flyingBook} mode="spine" />
              </motion.span>
              <motion.span
                className="absolute inset-0"
                initial={{ opacity: flight.dir === "out" ? 0 : 1 }}
                animate={{
                  opacity: flight.dir === "out" ? [0, 0, 1] : [1, 1, 0],
                }}
                transition={{
                  duration: flightMs / 1000,
                  times: flight.dir === "out" ? [0, 0.38, 0.8] : [0, 0.24, 0.68],
                  ease: "easeInOut",
                }}
              >
                <BookFace book={flyingBook} mode="cover" />
              </motion.span>
            </motion.div>,
            document.body,
          )
        : null}

      {tip
        ? createPortal(
            <span
              role="tooltip"
              className="pointer-events-none fixed z-[80] inline-flex -translate-x-1/2 -translate-y-[calc(100%+8px)] items-center justify-center whitespace-nowrap rounded-md bg-primary-black px-2 py-1 text-center text-xs font-medium text-primary-white dark:bg-primary-white dark:text-primary-black"
              style={{ left: tip.left, top: tip.top }}
            >
              {tip.label}
              <span
                aria-hidden="true"
                className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-primary-black dark:border-t-primary-white"
              />
            </span>,
            document.body,
          )
        : null}
    </section>
  );
}
