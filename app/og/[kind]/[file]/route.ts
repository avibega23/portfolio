import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import sharp from "sharp";
import {
  absoluteUrl,
  shareImageHeight,
  shareImagePath,
  shareImageType,
  shareImageWidth,
} from "@/lib/share";
import { getBlogPosts, getJournalEntries } from "@/lib/writing";

function writingEntries() {
  return [...getBlogPosts(), ...getJournalEntries()];
}

export function generateStaticParams() {
  const entries = writingEntries();
  if (entries.length === 0) return [{ kind: "blog", file: "__placeholder__.jpg" }];

  return entries.map((entry) => ({ kind: entry.kind, file: `${entry.slug}.jpg` }));
}

async function renderShareImage(image: string) {
  "use cache";
  cacheLife("max");

  try {
    const source = await readFile(path.join(process.cwd(), "public", image));
    const output = await sharp(source)
      .rotate()
      .resize(shareImageWidth, shareImageHeight, { fit: "cover" })
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: 82, mozjpeg: true, progressive: false })
      .toBuffer();
    return new Uint8Array(output);
  } catch {
    return null;
  }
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

  const image = await renderShareImage(entry.image);
  if (!image) return Response.redirect(absoluteUrl(shareImagePath), 307);

  return new Response(image, {
    headers: {
      "Content-Type": shareImageType,
      "Content-Length": String(image.byteLength),
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
