export type { Experience, ExperienceLink } from "@/types/experience";
export { experiences } from "@/config/Experience";

const monthNames = [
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

function parseMonth(value: string) {
  const [year, month] = value.split("-").map(Number);
  return { year, month };
}

function formatMonth(value: string) {
  const { year, month } = parseMonth(value);
  return `${monthNames[month - 1]} ${year}`;
}

export function currentMonthKey(now: Date) {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export function formatExperiencePeriod(start: string, end: string | null) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "Present"}`;
}

export function formatExperienceDuration(
  start: string,
  end: string | null,
  nowMonth: string,
) {
  const from = parseMonth(start);
  const to = parseMonth(end ?? nowMonth);
  const months = Math.max(
    1,
    (to.year - from.year) * 12 + (to.month - from.month) + 1,
  );
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (years === 0) {
    return `${remainingMonths} ${remainingMonths === 1 ? "mo" : "mos"}`;
  }

  if (remainingMonths === 0) {
    return `${years} ${years === 1 ? "yr" : "yrs"}`;
  }

  return `${years} ${years === 1 ? "yr" : "yrs"} ${remainingMonths} ${
    remainingMonths === 1 ? "mo" : "mos"
  }`;
}
