import { resumeDownloadUrl, resumeEmbedUrl } from "@/config/Resume";

export function ResumeViewer() {
  return (
    <div className="mt-6">
      <div className="h-[min(78vh,860px)] overflow-hidden rounded-xl border border-foreground/15 bg-secondary">
        <iframe
          title="Resume"
          src={resumeEmbedUrl()}
          className="h-full w-full border-0 bg-background"
        />
      </div>

      <div className="mt-3 flex justify-end">
        <a
          href={resumeDownloadUrl()}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl px-3 py-2 text-xs font-medium text-foreground outline outline-1 -outline-offset-[0.5px] outline-foreground/20 transition-colors hover:bg-secondary"
        >
          Download
        </a>
      </div>
    </div>
  );
}
