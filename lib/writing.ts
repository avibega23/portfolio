import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { shareMetadata } from "@/lib/share";
import type { WritingListItem } from "@/lib/writing-search";

export type WritingKind = "blog" | "journal";

export type WritingEntry = {
  kind: WritingKind;
  slug: string;
  title: string;
  date: string;
  description?: string;
  image: string;
  html: string;
};

export type WritingNeighbor = Pick<WritingEntry, "slug" | "title" | "date">;

export type { WritingListItem } from "@/lib/writing-search";
export {
  filterWritingItems,
  formatWritingDate,
  formatWritingMonth,
  groupJournalByMonth,
  paginateWritingItems,
  readWritingPage,
  readWritingQuery,
  writingPageSize,
} from "@/lib/writing-search";

const contentRoot = path.join(process.cwd(), "content");
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const blogSlugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const monthShort = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function isLeapYear(year: number) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function monthLength(year: number, month: number) {
  const lengths = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return lengths[month - 1] ?? 0;
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function parseDateParts(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return { year, month, day };
}

function formatDate(year: number, month: number, day: number) {
  return `${year}-${pad(month)}-${pad(day)}`;
}

function shiftDate(date: string, delta: 1 | -1) {
  const { year, month, day } = parseDateParts(date);

  if (delta === 1) {
    if (day < monthLength(year, month)) return formatDate(year, month, day + 1);
    if (month < 12) return formatDate(year, month + 1, 1);
    return formatDate(year + 1, 1, 1);
  }

  if (day > 1) return formatDate(year, month, day - 1);
  if (month > 1) {
    const previousMonth = month - 1;
    return formatDate(year, previousMonth, monthLength(year, previousMonth));
  }
  return formatDate(year - 1, 12, 31);
}

export function recentJournalEntry(entries: WritingEntry[], today: string) {
  const todayEntry = entries.find((entry) => entry.date === today);
  if (todayEntry) return { entry: todayEntry, when: "Today" as const };

  const yesterday = shiftDate(today, -1);
  const yesterdayEntry = entries.find((entry) => entry.date === yesterday);
  if (yesterdayEntry) return { entry: yesterdayEntry, when: "Yesterday" as const };

  return null;
}

export function journalToday(now: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function journalStreaks(entries: Pick<WritingEntry, "date">[], today: string) {
  const written = new Set(entries.map((entry) => entry.date));
  const dates = [...written].sort();
  const currentDates = new Set<string>();

  if (dates.length === 0) {
    return { currentStreak: 0, maxStreak: 0, currentDates };
  }

  let maxStreak = 1;
  let run = 1;
  for (let index = 1; index < dates.length; index += 1) {
    if (dates[index] === shiftDate(dates[index - 1], 1)) {
      run += 1;
      if (run > maxStreak) maxStreak = run;
    } else {
      run = 1;
    }
  }

  const yesterday = shiftDate(today, -1);
  let cursor = written.has(today) ? today : written.has(yesterday) ? yesterday : null;

  while (cursor && written.has(cursor) && cursor <= today) {
    currentDates.add(cursor);
    cursor = shiftDate(cursor, -1);
  }

  return { currentStreak: currentDates.size, maxStreak, currentDates };
}

function normalizeDate(value: unknown, file: string) {
  if (typeof value === "string" && datePattern.test(value)) return value;

  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return `${value.getUTCFullYear()}-${pad(value.getUTCMonth() + 1)}-${pad(value.getUTCDate())}`;
  }

  throw new Error(`${file} needs a date in YYYY-MM-DD form.`);
}

function optionalString(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function renderMarkdown(markdown: string) {
  const html = marked.parse(markdown, { async: false, gfm: true });
  if (typeof html !== "string") {
    throw new Error("Markdown rendering returned an unexpected result.");
  }
  return html.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");
}

function readCollection(kind: WritingKind): WritingEntry[] {
  const dir = path.join(contentRoot, kind);
  if (!fs.existsSync(dir)) return [];

  const entries = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const filePath = path.join(dir, file);
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(filePath, "utf8");
      const parsed = matter(raw);
      const title = optionalString(parsed.data.title);
      const date = normalizeDate(parsed.data.date, file);
      const image = optionalString(parsed.data.image);

      if (!title) {
        throw new Error(`${file} needs a title.`);
      }

      if (!image) {
        throw new Error(`${file} needs an image. That image is the page title image and the link preview.`);
      }

      const imageFile = path.join(process.cwd(), "public", image.replace(/^\//, ""));
      if (!image.startsWith("/") || !fs.existsSync(imageFile)) {
        throw new Error(`${file} image must point at a file in public, such as /writing/${kind}/${slug}.webp.`);
      }

      if (kind === "blog" && !blogSlugPattern.test(slug)) {
        throw new Error(`${file} needs a lowercase slug filename, such as quiet-interfaces.md.`);
      }

      if (kind === "journal" && slug !== date) {
        throw new Error(`${file} must be named ${date}.md so the journal stays one entry per day.`);
      }

      return {
        kind,
        slug,
        title,
        date,
        description: optionalString(parsed.data.description),
        image,
        html: renderMarkdown(parsed.content.trim()),
      } satisfies WritingEntry;
    });

  return entries.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getBlogPosts() {
  return readCollection("blog");
}

export function getJournalEntries() {
  return readCollection("journal");
}

export function getBlogPost(slug: string) {
  return getBlogPosts().find((entry) => entry.slug === slug);
}

export function getJournalEntry(date: string) {
  return getJournalEntries().find((entry) => entry.slug === date);
}

export function getWritingNeighbors(entries: WritingEntry[], slug: string) {
  const index = entries.findIndex((entry) => entry.slug === slug);
  if (index === -1) return { newer: null, older: null };

  const newer = entries[index - 1];
  const older = entries[index + 1];

  return {
    newer: newer ? { slug: newer.slug, title: newer.title, date: newer.date } : null,
    older: older ? { slug: older.slug, title: older.title, date: older.date } : null,
  };
}

export function formatWritingDateLong(date: string) {
  const { year, month, day } = parseDateParts(date);
  return `${day} ${monthShort[month - 1]} ${year}`;
}

export function dayOfYear(date: string) {
  const { year, month, day } = parseDateParts(date);
  let total = day;
  for (let current = 1; current < month; current += 1) {
    total += monthLength(year, current);
  }
  return total;
}

export function daysInYear(year: number) {
  return isLeapYear(year) ? 366 : 365;
}

export function datesInYear(year: number) {
  const dates: string[] = [];
  for (let month = 1; month <= 12; month += 1) {
    for (let day = 1; day <= monthLength(year, month); day += 1) {
      dates.push(`${year}-${pad(month)}-${pad(day)}`);
    }
  }
  return dates;
}

export function journalYear(entries: WritingEntry[], today?: string) {
  const year = today
    ? parseDateParts(today).year
    : entries[0]
      ? parseDateParts(entries[0].date).year
      : 2026;
  const written = new Set(
    entries.filter((entry) => entry.date.startsWith(`${year}-`)).map((entry) => entry.date),
  );
  const streaks = today ? journalStreaks(entries, today) : null;

  return {
    year,
    written,
    writtenCount: written.size,
    dayCount: daysInYear(year),
    dates: datesInYear(year),
    currentStreak: streaks?.currentStreak ?? null,
    maxStreak: streaks?.maxStreak ?? null,
    currentDates: streaks?.currentDates ?? new Set<string>(),
  };
}

export function writingShareImagePath(entry: Pick<WritingEntry, "kind" | "slug">) {
  return `/og/${entry.kind}/${entry.slug}.jpg`;
}

export function writingShareMetadata({
  title,
  description,
  path,
  entry,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  entry?: WritingEntry;
  type?: "website" | "article";
}) {
  return shareMetadata({
    title,
    description,
    path,
    image: entry ? writingShareImagePath(entry) : undefined,
    alt: entry?.title,
    type,
    publishedTime:
      type === "article" && entry ? `${entry.date}T00:00:00+05:30` : undefined,
  });
}

export function toWritingListItems(entries: WritingEntry[]): WritingListItem[] {
  return entries.map((entry) => ({
    slug: entry.slug,
    title: entry.title,
    date: entry.date,
    searchText: [entry.title, entry.date, entry.description ?? "", entry.html.replace(/<[^>]+>/g, " ")]
      .join(" ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase(),
  }));
}

