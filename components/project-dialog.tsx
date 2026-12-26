import { useEffect, useId, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { GitHubOutlineIcon } from "@/components/icons/github-outline-icon";
import { GlobeIcon } from "@/components/icons/globe-icon";
import { Tooltip } from "@/components/ui/tooltip";
import type { Project } from "@/lib/projects";

function subscribe() {
  return () => {};
}

function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export const projectGrowTransition = {
  type: "spring",
  stiffness: 320,
  damping: 34,
  mass: 0.82,
} as const;

type ProjectDialogProps = {
  project: Project;
  open: boolean;
  startTime: number;
  shellLayoutId: string;
  mediaLayoutId: string;
  onClose: () => void;
  onExitComplete: () => void;
};

export function ProjectDialog({
  project,
  open,
  startTime,
  shellLayoutId,
  mediaLayoutId,
  onClose,
  onExitComplete,
}: ProjectDialogProps) {
  const titleId = useId();
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const mounted = useIsClient();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !project.video) return;

    const video = videoRef.current;
    if (!video) return;

    const startPlayback = () => {
      if (Number.isFinite(startTime) && startTime > 0) {
        video.currentTime = startTime;
      }
      void video.play().catch(() => {});
    };

    if (video.readyState >= 1) {
      startPlayback();
      return;
    }

    video.addEventListener("loadedmetadata", startPlayback, { once: true });
    return () => video.removeEventListener("loadedmetadata", startPlayback);
  }, [open, project.video, startTime]);

  if (!mounted) return null;

  const shellTransition = reduceMotion
    ? { duration: 0 }
    : projectGrowTransition;

  return createPortal(
    <AnimatePresence onExitComplete={onExitComplete}>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={
            reduceMotion ? { duration: 0 } : { duration: 0.28, ease: "easeOut" }
          }
          onClick={onClose}
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-primary-black/45 dark:bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.32, ease: "easeOut" }
            }
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            layoutId={shellLayoutId}
            transition={shellTransition}
            className="relative z-10 w-full max-w-xl rounded-xl border border-foreground/15 bg-background p-1 shadow-lg"
            onClick={(event) => event.stopPropagation()}
          >
            <motion.div
              layoutId={mediaLayoutId}
              transition={shellTransition}
              className="relative aspect-[16/10] overflow-hidden rounded-[calc(0.75rem-0.25rem)] bg-secondary"
            >
              {project.video ? (
                <video
                  ref={videoRef}
                  src={project.video}
                  poster={project.image}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className={`h-full w-full object-cover ${project.videoClassName ?? ""}`}
                />
              ) : project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 672px) 100vw, 576px"
                  draggable={false}
                  className="object-cover"
                />
              ) : null}
            </motion.div>

            <motion.div
              layout
              className="px-2 pt-3 pb-2"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 6 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.28, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
              }
            >
              <div className="flex items-start justify-between gap-3">
                <h2
                  id={titleId}
                    className="min-w-0 text-[16px] font-semibold tracking-[-0.02em] text-foreground"
                >
                  {project.title}
                </h2>

                <div className="flex shrink-0 items-center gap-1.5 pt-0.5">
                  <div className="hidden items-center gap-1.5 sm:flex">
                    {project.github ? (
                      <Tooltip label="GitHub" side="top">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} on GitHub`}
                          className="text-muted transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
                        >
                          <GitHubOutlineIcon className="h-4 w-4" />
                        </a>
                      </Tooltip>
                    ) : null}
                    {project.live ? (
                      <Tooltip label="Live" side="top">
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live site`}
                          className="text-muted transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
                        >
                          <GlobeIcon className="h-4 w-4" />
                        </a>
                      </Tooltip>
                    ) : null}
                  </div>
                  <button
                    ref={closeRef}
                    type="button"
                    aria-label="Close"
                    onClick={onClose}
                    className="ml-1 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18 18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <p className="mt-1.5 text-[15px] leading-6 tracking-[-0.011em] text-foreground">
                {project.details ?? project.description}
              </p>

              {project.github || project.live ? (
                <div className="mt-2 flex items-center gap-3 sm:hidden">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="inline-flex min-h-8 items-center gap-1.5 text-[13px] font-medium tracking-[-0.01em] text-muted transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
                    >
                      <GitHubOutlineIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  ) : null}
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live site`}
                      className="inline-flex min-h-8 items-center gap-1.5 text-[13px] font-medium tracking-[-0.01em] text-muted transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
                    >
                      <GlobeIcon className="h-3.5 w-3.5" />
                      View
                    </a>
                  ) : null}
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
