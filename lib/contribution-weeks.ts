export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export const contributionMonthNames = [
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

export const contributionDayLabels = ["Sun", "", "Tue", "", "Thu", "", "Sat"];

function parseDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return { year, month, day };
}

function weekday(year: number, month: number, day: number) {
  const offsets = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
  const shiftedYear = month < 3 ? year - 1 : year;
  return (
    (shiftedYear +
      Math.floor(shiftedYear / 4) -
      Math.floor(shiftedYear / 100) +
      Math.floor(shiftedYear / 400) +
      offsets[month - 1] +
      day) %
    7
  );
}

function daysInMonth(year: number, month: number) {
  if (month === 2) {
    const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    return leap ? 29 : 28;
  }
  return [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1] ?? 30;
}

export function shiftDate(value: string, days: number) {
  let { year, month, day } = parseDate(value);
  day += days;

  while (day > daysInMonth(year, month)) {
    day -= daysInMonth(year, month);
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
  }

  while (day < 1) {
    month -= 1;
    if (month < 1) {
      month = 12;
      year -= 1;
    }
    day += daysInMonth(year, month);
  }

  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function formatUtcDate(date: Date) {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

export function dateFromUnixSeconds(seconds: number) {
  let days = Math.floor(seconds / 86400);
  let year = 1970;

  while (true) {
    const length =
      (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 366 : 365;
    if (days < length) break;
    days -= length;
    year += 1;
  }

  let month = 1;
  while (days >= daysInMonth(year, month)) {
    days -= daysInMonth(year, month);
    month += 1;
  }

  return `${year}-${String(month).padStart(2, "0")}-${String(days + 1).padStart(2, "0")}`;
}

export function buildContributionWeeks(contributions: ContributionDay[]) {
  const byDate = new Map(contributions.map((day) => [day.date, day]));
  const first = contributions[0]?.date;
  const last = contributions[contributions.length - 1]?.date;
  if (!first || !last) return [];

  const firstParts = parseDate(first);
  const start = shiftDate(
    first,
    -weekday(firstParts.year, firstParts.month, firstParts.day),
  );
  const lastParts = parseDate(last);
  const end = shiftDate(
    last,
    6 - weekday(lastParts.year, lastParts.month, lastParts.day),
  );

  const weeks: Array<Array<ContributionDay | null>> = [];
  let cursor = start;

  while (cursor <= end) {
    const week: Array<ContributionDay | null> = [];
    for (let day = 0; day < 7; day += 1) {
      if (cursor < first || cursor > last) {
        week.push(null);
      } else {
        week.push(byDate.get(cursor) ?? { date: cursor, count: 0, level: 0 });
      }
      cursor = shiftDate(cursor, 1);
    }
    weeks.push(week);
  }

  return weeks;
}

export function contributionMonthLabel(week: Array<ContributionDay | null>) {
  const day = week.find((entry) => entry !== null);
  if (!day) return null;
  return contributionMonthNames[parseDate(day.date).month - 1] ?? null;
}
