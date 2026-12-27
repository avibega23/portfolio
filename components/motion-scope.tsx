"use client";

import { useEffect, type ReactNode } from "react";

let playEnter = true;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

export function shouldPlayEnter() {
  return playEnter;
}

export function subscribePlayEnter(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function subscribeReducedMotion(listener: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion)");
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

export function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion)").matches;
}

export function getReducedMotionServer() {
  return false;
}

export function MotionScope({ children }: { children: ReactNode }) {
  useEffect(() => {
    playEnter = false;
    emit();
    return () => {
      playEnter = true;
      emit();
    };
  }, []);

  return children;
}
