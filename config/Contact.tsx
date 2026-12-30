export const contactConfig = {
  title: "Say hi",
  description: "It lands straight in my inbox, and I reply to every one.",
  // Shown as a fallback link in the dialog. Leave empty to hide it.
  email: "avinoor196@gmail.com",
  placeholders: {
    name: "Your name",
    email: "you@somewhere.com",
    message: "What's on your mind?",
  },
  topics: ["Just saying hi", "Work together", "A project idea", "Feedback"],
  limits: {
    name: 80,
    email: 254,
    message: 2000,
  },
  success: {
    title: "Thanks",
    // Followed by the visitor's email address.
    description: "Your message is in my inbox. I'll reply to",
    again: "Send another",
  },
} as const;
