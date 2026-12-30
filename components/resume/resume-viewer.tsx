import { ResumeFrame } from "@/components/resume/resume-frame";
import { resumeDownloadUrl, resumeEmbedUrl } from "@/config/Resume";

export function ResumeViewer() {
  return (
    <div className="mt-6">
      <ResumeFrame src={resumeEmbedUrl()} />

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
