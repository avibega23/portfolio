import type { Experience } from "@/types/experience";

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
