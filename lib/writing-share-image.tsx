import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { cacheLife } from "next/cache";
import sharp from "sharp";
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
}: {
  day: number;
  dateLabel: string;
  description: string;
}) {
  const marks = journalMarks(day);
  const rows = [0, 1, 2, 3, 4].map((row) => marks.slice(row * 7, row * 7 + 7));

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#0c0a09",
        color: "#e7e5e4",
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
            borderRight: "1px solid #292524",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 20,
              fontWeight: 500,
              letterSpacing: 3.2,
              color: "#a8a29e",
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
                        ? "#e7e5e4"
                        : mark.marked
                          ? "#44403c"
                          : "#1c1917",
                      border: mark.current
                        ? "1px solid #e7e5e4"
                        : "1px solid #292524",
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
              color: "#e7e5e4",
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
              color: "#a8a29e",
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
                background: "#a8a29e",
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
                color: "#e7e5e4",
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
                color: "#e7e5e4",
              }}
            >
              Avinoor Singh
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 20,
                color: "#78716c",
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
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            background: "#0c0a09",
            color: "#e7e5e4",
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
                  color: "#a8a29e",
                }}
              >
                BLOG
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 22,
                  fontWeight: 400,
                  color: "#a8a29e",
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
                  color: "#f5f5f4",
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
                  color: "#a8a29e",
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
                borderTop: "1px solid #292524",
                paddingTop: 28,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 22,
                  fontWeight: 500,
                  color: "#e7e5e4",
                }}
              >
                Avinoor Singh
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 20,
                  fontWeight: 400,
                  color: "#78716c",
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
      .flatten({ background: "#0c0a09" })
      .jpeg({ quality: 86, progressive: false })
      .toBuffer();

    return new Uint8Array(jpeg);
  } catch {
    return null;
  }
}
