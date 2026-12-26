export type Project = {
  id: string;
  title: string;
  description: string;
  details?: string;
  image?: string;
  video?: string;
  github?: string;
  live?: string;
  stack?: string[];
  videoClassName?: string;
};

export const projects: Project[] = [
  {
    id: "bsbh-mess-rec",
    title: "BSBH Mess Rec",
    description:
      "Mess and canteen app for Baba Banda Singh Bahadur Hostel at Punjabi University.",
    stack: ["Next.js", "TypeScript"],
    details:
      "I built BSBH Mess Rec, a mess and canteen system for Baba Banda Singh Bahadur Hostel at Punjabi University. Students use the app to mark diets, order food, and track bills, while the admin dashboard handles records, orders, and day-to-day mess operations. The beta launched on campus in November 2026.",
    live: "https://bsbhmess.com",
    image: "/project_assets/images/thumbs/bsbh-mess.webp",
  },
  {
    id: "room-automation",
    title: "Room Automation",
    description:
      "Room automation that brings the devices and everyday controls into one setup.",
    stack: ["ESP32", "C++"],
    details:
      "I automated my room so the devices and everyday controls run from one setup instead of being handled separately. The project is the working system behind that room, from the automation itself to the way I interact with it.",
    video: "/project_assets/videos/automated_room.mp4",
    image: "/project_assets/images/thumbs/room-automation.webp",
    github: "https://github.com/avibega23/SmartRoom/blob/main/SmartRoom.ino",
  },
  {
    id: "toc-engine",
    title: "Theory of Computation Engine",
    description:
      "A from-scratch C++ toolkit that builds, simulates, and traces machines.",
    stack: ["C++", "CMake"],
    details:
      "Theory of Computation Engine is a from-scratch C++ implementation of the computational models studied in automata theory. It turns definitions such as a DFA into programs that can load a machine from JSON, validate it, simulate an input, and print a step-by-step execution trace. The toolkit covers finite automata, regular-language algorithms, context-free grammars, pushdown automata, and Turing machines, and it is built as a learning project that makes the theory executable.",
    github: "https://github.com/avibega23/TOC_Engine",
    image: "/project_assets/images/thumbs/toc-engine.webp",
  },
  {
    id: "adadp-simulator",
    title: "ADADP Simulator",
    description:
      "A physics playground for motion under gravity and fluid resistance.",
    stack: ["Next.js", "TypeScript"],
    videoClassName: "brightness-150 contrast-110",
    details:
      "ADADP Simulator is an interactive environment for exploring motion under gravity and fluid resistance. You configure the world, introduce objects into the scene, and watch how forces shape their trajectories in real time, with telemetry that makes the underlying dynamics visible. It is a real-time 2D physics playground for dropping objects, applying custom gravity and atmospheric drag, and observing the result.",
    github: "https://github.com/avibega23/ADADP_Simulator",
    live: "https://adadp.avibega.tech",
    video: "/project_assets/videos/adadp.mp4",
    image: "/project_assets/images/thumbs/adadp-simulator.webp",
  },
];
