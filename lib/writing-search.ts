export type WritingListItem = {
  slug: string;
  title: string;
  date: string;
  searchText: string;
};

export const writingPageSize = 10;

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

const monthLong = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function parseDateParts(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return { year, month, day };
}

export function formatWritingDate(date: string) {
  const { month, day } = parseDateParts(date);
  return `${day} ${monthShort[month - 1]}`;
}

export function formatWritingMonth(date: string) {
  const { year, month } = parseDateParts(date);
  return `${monthLong[month - 1]} ${year}`;
}

export function readWritingQuery(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw?.trim() ?? "";
}

export function readWritingPage(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  const page = Number(raw);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export function filterWritingItems(items: WritingListItem[], query: string) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return items;
  return items.filter((item) => terms.every((term) => item.searchText.includes(term)));
}

export function paginateWritingItems<T>(
  items: T[],
  page: number,
  pageSize = writingPageSize,
) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    page: current,
    totalPages,
    total: items.length,
  };
}

export function groupJournalByMonth<T extends { date: string }>(entries: T[]) {
  const groups: { key: string; label: string; entries: T[] }[] = [];

  for (const entry of entries) {
    const key = entry.date.slice(0, 7);
    const current = groups[groups.length - 1];
    if (!current || current.key !== key) {
      groups.push({ key, label: formatWritingMonth(entry.date), entries: [entry] });
    } else {
      current.entries.push(entry);
    }
  }

  return groups;
}
