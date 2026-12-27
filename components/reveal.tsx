"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { shouldPlayEnter } from "@/components/motion-scope";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 10,
  blur = false,
  when = "view",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
  when?: "mount" | "view";
}) {
  const reduceMotion = useReducedMotion();
  const instant = Boolean(reduceMotion);
  const [skipEnter] = useState(() => instant || !shouldPlayEnter());
  const [visible, setVisible] = useState(skipEnter || when === "mount");
  const [settled, setSettled] = useState(skipEnter);
  const hidden = {
    opacity: 0,
    y,
    filter: blur ? "blur(3px)" : "blur(0px)",
  };
  const shown = {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
  };

  return (
    <motion.div
      className={className}
      initial={skipEnter ? false : hidden}
      animate={visible ? shown : hidden}
      transition={
        instant
          ? { duration: 0 }
          : { duration: 0.46, delay: visible ? delay : 0, ease }
      }
      viewport={{ amount: 0.15 }}
      onViewportEnter={() => {
        setSettled(false);
        setVisible(true);
      }}
      onViewportLeave={() => {
        if (instant) return;
        setSettled(false);
        setVisible(false);
      }}
      onAnimationComplete={() => setSettled(true)}
      style={settled ? { filter: "none", transform: "none" } : undefined}
    >
      {children}
    </motion.div>
  );
}
