import {
  absoluteUrl,
  shareImagePath,
  shareImageType,
} from "@/lib/share";
import { getBlogPosts, getJournalEntries } from "@/lib/writing";
import { renderWritingShareImage } from "@/lib/writing-share-image";

function writingEntries() {
  return [...getBlogPosts(), ...getJournalEntries()];
}

export function generateStaticParams() {
  const entries = writingEntries();
  if (entries.length === 0) return [{ kind: "blog", file: "__placeholder__.jpg" }];

  return entries.map((entry) => ({ kind: entry.kind, file: `${entry.slug}.jpg` }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ kind: string; file: string }> },
) {
  const { kind, file } = await params;
  const entry = writingEntries().find(
    (item) => item.kind === kind && `${item.slug}.jpg` === file,
  );
  if (!entry) return new Response("Not found", { status: 404 });

  const image = await renderWritingShareImage(entry);
  if (!image) return Response.redirect(absoluteUrl(shareImagePath), 307);

  return new Response(image, {
    headers: {
      "Content-Type": shareImageType,
      "Content-Length": String(image.byteLength),
      "Cache-Control": "no-cache",
    },
  });
}
