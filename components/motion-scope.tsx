"use client";

import { useEffect, type ReactNode } from "react";

let playEnter = true;

export function shouldPlayEnter() {
  return playEnter;
}

export function MotionScope({ children }: { children: ReactNode }) {
  useEffect(() => {
    playEnter = false;
    return () => {
      playEnter = true;
    };
  }, []);

  return children;
}
