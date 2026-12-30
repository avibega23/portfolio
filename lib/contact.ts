import { contactConfig } from "@/config/Contact";

export type ContactDraft = {
  name: string;
  email: string;
  message: string;
  topic: string;
};

export type ContactErrors = Partial<Record<"name" | "email" | "message", string>>;

export const emptyContactDraft: ContactDraft = {
  name: "",
  email: "",
  message: "",
  topic: "",
};

const emailPattern = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\.]{2,}$/;

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function readContactDraft(input: unknown): ContactDraft {
  const raw = (input && typeof input === "object" ? input : {}) as Record<
    string,
    unknown
  >;
  const topic = text(raw.topic);

  return {
    name: text(raw.name).replace(/\s+/g, " "),
    email: text(raw.email),
    message: text(raw.message).replace(/\r\n/g, "\n"),
    topic: (contactConfig.topics as readonly string[]).includes(topic) ? topic : "",
  };
}

export function validateContact(draft: ContactDraft): ContactErrors {
  const { limits } = contactConfig;
  const errors: ContactErrors = {};

  if (!draft.name) errors.name = "Tell me your name.";
  else if (draft.name.length > limits.name) errors.name = "That name is too long.";

  if (!draft.email) errors.email = "Add an email so I can reply.";
  else if (draft.email.length > limits.email || !emailPattern.test(draft.email)) {
    errors.email = "That email doesn't look right.";
  }

  if (!draft.message) errors.message = "Write a little something first.";
  else if (draft.message.length > limits.message) {
    errors.message = `Keep it under ${limits.message} characters.`;
  }

  return errors;
}
