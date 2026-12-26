"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  LayoutGroup,
  motion,
  preloadFeatures,
  useReducedMotion,
} from "motion/react";
import { GitHubOutlineIcon } from "@/components/icons/github-outline-icon";
import { GlobeIcon } from "@/components/icons/globe-icon";
import {
  ProjectDialog,
  projectGrowTransition,
} from "@/components/project-dialog";
import { Tooltip } from "@/components/ui/tooltip";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const [previewing, setPreviewing] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogPresent, setDialogPresent] = useState(false);
  const [startTime, setStartTime] = useState(0);
  const shellLayoutId = `project-shell-${project.id}`;
  const mediaLayoutId = `project-media-${project.id}`;

  useEffect(() => {
    void preloadFeatures();
  }, []);

  const playPreview = () => {
    if (!project.video || dialogPresent) return;
    setPreviewing(true);
    void videoRef.current?.play().catch(() => {
      setPreviewing(false);
    });
  };

  const stopPreview = () => {
    if (dialogPresent) return;
    const video = videoRef.current;
    setPreviewing(false);
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  const openDialog = () => {
    const video = videoRef.current;
    setStartTime(video?.currentTime ?? 0);
    video?.pause();
    setDialogPresent(true);
    setDialogOpen(true);
  };

  const closeDialog = useCallback(() => {
    setDialogOpen(false);
    setPreviewing(false);
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  }, []);

  const handleExitComplete = useCallback(() => {
    setDialogPresent(false);
  }, []);

  const growTransition = reduceMotion
    ? { duration: 0 }
    : projectGrowTransition;

  return (
    <LayoutGroup id={project.id}>
      <motion.article
        layoutId={shellLayoutId}
        transition={growTransition}
        className="rounded-xl border border-foreground/15 bg-background p-1"
        style={{
          visibility: dialogPresent ? "hidden" : "visible",
        }}
      >
        <motion.button
          type="button"
          layoutId={mediaLayoutId}
          transition={growTransition}
          aria-label={`Zoom in ${project.title}`}
          onMouseEnter={playPreview}
          onMouseLeave={stopPreview}
          onClick={openDialog}
          className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-[calc(0.75rem-0.25rem)] bg-secondary text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
        >
          <span className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
            {project.image ? (
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 672px) 50vw, 320px"
                draggable={false}
                className="object-cover"
              />
            ) : null}
            {project.video ? (
              <video
                ref={videoRef}
                src={project.video}
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
                  previewing ? "opacity-100" : "opacity-0"
                }`}
              />
            ) : null}
          </span>
        </motion.button>

        <motion.div layout className="px-1.5 pt-2 pb-1.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-[15px] font-semibold tracking-[-0.02em] text-foreground">
                {project.title}
              </h3>
              <p className="mt-0.5 line-clamp-2 text-sm leading-5 text-muted">
                {project.description}
              </p>
            </div>

            <div className="hidden shrink-0 items-center gap-1.5 pt-0.5 sm:flex">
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
          </div>

          {project.github || project.live ? (
            <div className="mt-2 flex items-center gap-3 sm:hidden">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  className="inline-flex min-h-8 items-center gap-1.5 text-xs font-medium tracking-[-0.01em] text-muted transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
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
                  className="inline-flex min-h-8 items-center gap-1.5 text-xs font-medium tracking-[-0.01em] text-muted transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
                >
                  <GlobeIcon className="h-3.5 w-3.5" />
                  View
                </a>
              ) : null}
            </div>
          ) : null}
        </motion.div>
      </motion.article>

      <ProjectDialog
        project={project}
        open={dialogOpen}
        startTime={startTime}
        shellLayoutId={shellLayoutId}
        mediaLayoutId={mediaLayoutId}
        onClose={closeDialog}
        onExitComplete={handleExitComplete}
      />
    </LayoutGroup>
  );
}
