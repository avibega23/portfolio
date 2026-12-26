import { NextResponse } from "next/server";
import { readVisitorCount, recordVisitor } from "@/lib/visitors";

const visitorCookie = "portfolio_visitor";

function hasVisitorCookie(request: Request) {
  const cookie = request.headers.get("cookie") ?? "";
  return cookie.split(";").some((part) => part.trim() === `${visitorCookie}=1`);
}

export async function GET(request: Request) {
  const seen = hasVisitorCookie(request);

  try {
    const count = seen ? await readVisitorCount() : await recordVisitor();
    const response = NextResponse.json(
      { count },
      { headers: { "Cache-Control": "no-store" } },
    );

    if (!seen) {
      response.cookies.set(visitorCookie, "1", {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
        httpOnly: true,
        secure: new URL(request.url).protocol === "https:",
      });
    }

    return response;
  } catch {
    return NextResponse.json(
      { error: "Visitor count unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
