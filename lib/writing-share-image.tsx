import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { cacheLife } from "next/cache";
import sharp from "sharp";
import { readSharePalette, type SharePalette } from "@/lib/palette";
import {
  shareImageHeight,
  shareImageWidth,
} from "@/lib/share";
import { dayOfYear, formatWritingDateLong } from "@/lib/writing";
import type { WritingEntry } from "@/types/writing";

const fontRoot = path.join(process.cwd(), "fonts");

const fontsPromise = Promise.all([
  readFile(path.join(fontRoot, "SchibstedGrotesk-400.ttf")),
  readFile(path.join(fontRoot, "SchibstedGrotesk-500.ttf")),
  readFile(path.join(fontRoot, "SchibstedGrotesk-600.ttf")),
  readFile(path.join(fontRoot, "SchibstedGrotesk-700.ttf")),
]);

function plainText(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function clip(text: string, max: number) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

export function writingShareDescription(
  entry: Pick<WritingEntry, "title" | "description" | "html">,
) {
  if (entry.description) return entry.description;

  const text = plainText(entry.html);
  return text || entry.title;
}

function titleSize(title: string) {
  if (title.length > 72) return 46;
  if (title.length > 42) return 56;
  return 68;
}

function journalMarks(day: number) {
  return Array.from({ length: 35 }, (_, index) => {
    const current = index === (day - 1) % 35;
    const marked = current || (index + day) % 4 === 0;
    return { current, marked };
  });
}

function JournalShareCard({
  day,
  dateLabel,
  description,
  palette,
}: {
  day: number;
  dateLabel: string;
  description: string;
  palette: SharePalette;
}) {
  const marks = journalMarks(day);
  const rows = [0, 1, 2, 3, 4].map((row) => marks.slice(row * 7, row * 7 + 7));

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: palette.background,
        color: palette.text,
        fontFamily: "Schibsted Grotesk",
        padding: "56px 64px",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 340,
            paddingRight: 48,
            borderRight: `1px solid ${palette.border}`,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 20,
              fontWeight: 500,
              letterSpacing: 3.2,
              color: palette.muted,
            }}
          >
            JOURNAL
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            {rows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                style={{
                  display: "flex",
                  marginBottom: 12,
                }}
              >
                {row.map((mark, markIndex) => (
                  <div
                    key={markIndex}
                    style={{
                      display: "flex",
                      width: 28,
                      height: 28,
                      marginRight: 12,
                      borderRadius: 8,
                      background: mark.current
                        ? palette.text
                        : mark.marked
                          ? palette.mark
                          : palette.surface,
                      border: mark.current
                        ? `1px solid ${palette.text}`
                        : `1px solid ${palette.border}`,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 22,
              fontWeight: 500,
              color: palette.text,
            }}
          >
            Day {day}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            paddingLeft: 48,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              color: palette.muted,
            }}
          >
            {dateLabel}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                display: "flex",
                width: 72,
                height: 2,
                background: palette.muted,
              }}
            />
            <div
              style={{
                display: "flex",
                marginTop: 28,
                maxWidth: 620,
                fontSize: 34,
                fontWeight: 400,
                lineHeight: 1.35,
                color: palette.text,
              }}
            >
              {description}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 22,
                fontWeight: 500,
                color: palette.text,
              }}
            >
              Avinoor Singh
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 20,
                color: palette.faint,
              }}
            >
              avibega.tech
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function renderWritingShareImage(entry: WritingEntry) {
  try {
    // Passing the palette in keeps it part of the cache key.
    return await renderCachedShareImage(entry, readSharePalette());
  } catch {
    return null;
  }
}

async function renderCachedShareImage(
  entry: WritingEntry,
  palette: SharePalette,
) {
  "use cache";
  cacheLife("max");

  try {
    const [regular, medium, semibold, bold] = await fontsPromise;
    const description = clip(writingShareDescription(entry), 148);
    const dateLabel =
      entry.kind === "journal"
        ? `Day ${dayOfYear(entry.date)}  ·  ${formatWritingDateLong(entry.date)}`
        : formatWritingDateLong(entry.date);

    const image = new ImageResponse(
      entry.kind === "journal" ? (
        <JournalShareCard
          day={dayOfYear(entry.date)}
          dateLabel={formatWritingDateLong(entry.date)}
          description={description}
          palette={palette}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            background: palette.background,
            color: palette.text,
            fontFamily: "Schibsted Grotesk",
            padding: "64px 72px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: "100%",
              height: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 22,
                  fontWeight: 500,
                  letterSpacing: 3.2,
                  color: palette.muted,
                }}
              >
                BLOG
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 22,
                  fontWeight: 400,
                  color: palette.muted,
                }}
              >
                {dateLabel}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: titleSize(entry.title),
                  fontWeight: 700,
                  lineHeight: 1.05,
                  letterSpacing: -1.6,
                  color: palette.strong,
                }}
              >
                {entry.title}
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 28,
                  maxWidth: 980,
                  fontSize: 28,
                  fontWeight: 400,
                  lineHeight: 1.35,
                  color: palette.muted,
                }}
              >
                {description}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: `1px solid ${palette.border}`,
                paddingTop: 28,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 22,
                  fontWeight: 500,
                  color: palette.text,
                }}
              >
                Avinoor Singh
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 20,
                  fontWeight: 400,
                  color: palette.faint,
                }}
              >
                avibega.tech
              </div>
            </div>
          </div>
        </div>
      ),
      {
        width: shareImageWidth,
        height: shareImageHeight,
        fonts: [
          { name: "Schibsted Grotesk", data: regular, weight: 400, style: "normal" },
          { name: "Schibsted Grotesk", data: medium, weight: 500, style: "normal" },
          { name: "Schibsted Grotesk", data: semibold, weight: 600, style: "normal" },
          { name: "Schibsted Grotesk", data: bold, weight: 700, style: "normal" },
        ],
      },
    );

    const jpeg = await sharp(Buffer.from(await image.arrayBuffer()))
      .flatten({ background: palette.background })
      .jpeg({ quality: 86, progressive: false })
      .toBuffer();

    return new Uint8Array(jpeg);
  } catch {
    return null;
  }
}
