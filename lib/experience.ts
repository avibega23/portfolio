export type ExperienceLink = {
  name: string;
  url: string;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string | null;
  description: string;
  logo?: string;
  links?: ExperienceLink[];
};

export const experiences: Experience[] = [
  {
    id: "bsbh-mess-rec",
    company: "BSBH Mess Rec",
    role: "Full-stack Developer",
    start: "2026-01",
    end: null,
    description:
      "I built BSBH Mess Rec, a mess and canteen system for Baba Banda Singh Bahadur Hostel at Punjabi University. Students use the app to mark diets, order food, and track bills, while the admin dashboard handles records, orders, and day-to-day mess operations. The beta launched on campus in November 2026.",
    logo: "/experience/bsbh-mess.png",
    links: [
      {
        name: "Website",
        url: "https://bsbhmess.com",
      },
      {
        name: "App Link (Android)",
        url: "https://play.google.com/store/search?q=bsbh%20mess%20rec&c=apps&hl=en_IN",
      },
    ],
  },
  {
    id: "freelance",
    company: "Freelance",
    role: "Full-stack Developer",
    start: "2026-01",
    end: null,
    logo: "/experience/freelance-logo.jpeg",
    description:
      "I build clean, scalable, high-end products for clients, from refined websites to production-ready app MVPs. Each one ships with a sharp interface and a solid backend.",
  },
];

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
