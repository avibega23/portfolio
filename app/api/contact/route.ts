import { readContactDraft, validateContact } from "@/lib/contact";

const windowMs = 10 * 60 * 1000;
const maxPerWindow = 3;
const maxBodyLength = 10_000;

// Best-effort limit per server instance.
const attempts = new Map<string, number[]>();

function reply(status: number, body: object) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function clientKey(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function recentAttempts(key: string, now: number) {
  return (attempts.get(key) ?? []).filter((time) => now - time < windowMs);
}

function recordAttempt(key: string, now: number) {
  if (attempts.size > 1000) {
    for (const other of attempts.keys()) {
      if (recentAttempts(other, now).length === 0) attempts.delete(other);
    }
  }
  attempts.set(key, [...recentAttempts(key, now), now]);
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return reply(403, { error: "This request isn't allowed." });
  }

  let payload: Record<string, unknown>;
  try {
    const body = await request.text();
    if (body.length > maxBodyLength) {
      return reply(413, { error: "That message is too long." });
    }
    payload = JSON.parse(body);
    if (!payload || typeof payload !== "object") throw new Error("Invalid body");
  } catch {
    return reply(400, { error: "Something went wrong. Please try again." });
  }

  // Hidden field that only bots fill in.
  if (typeof payload.company === "string" && payload.company) {
    return reply(200, { ok: true });
  }

  const draft = readContactDraft(payload);
  const errors = validateContact(draft);
  if (Object.keys(errors).length > 0) {
    return reply(422, { error: "Please check the form.", errors });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from =
    process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  const unavailable = "Couldn't send that right now. Please try again in a bit.";

  if (!apiKey || !to) {
    console.error("Contact form needs RESEND_API_KEY and CONTACT_TO_EMAIL.");
    return reply(503, { error: unavailable });
  }

  const key = clientKey(request);
  const now = Date.now();
  if (recentAttempts(key, now).length >= maxPerWindow) {
    return reply(429, {
      error: "You've sent a few already. Try again in a few minutes.",
    });
  }
  recordAttempt(key, now);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "User-Agent": "portfolio-contact/1.0",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: draft.email,
        subject: `${draft.topic || "New message"} from ${draft.name}`,
        text: [
          `${draft.name} <${draft.email}>`,
          ...(draft.topic ? [`Topic: ${draft.topic}`] : []),
          "",
          draft.message,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      const detail = (await response.json().catch(() => null)) as {
        message?: string;
      } | null;
      console.error(`Resend rejected a message (${response.status}): ${detail?.message ?? ""}`);
      throw new Error("Send failed");
    }

    return reply(200, { ok: true });
  } catch {
    attempts.set(
      key,
      recentAttempts(key, Date.now()).filter((time) => time !== now),
    );
    return reply(502, { error: unavailable });
  }
}
