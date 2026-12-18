import { NextResponse } from "next/server";
import {
  attemptKey,
  credentialsMatch,
  makeSession,
  sameOrigin,
  sessionCookie,
  cookieAge,
} from "@/lib/admin-auth";
import { loginAttempt } from "@/lib/portfolio-store";
export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!sameOrigin(request))
    return NextResponse.json(
      { error: "This request is not allowed." },
      { status: 403 },
    );
  try {
    if (Number(request.headers.get("content-length") || 0) > 2048)
      return NextResponse.json({ error: "Invalid login." }, { status: 400 });
    const data = await request.json();
    if (
      typeof data.username !== "string" ||
      typeof data.password !== "string" ||
      data.username.length > 200 ||
      data.password.length > 500
    )
      return NextResponse.json(
        { error: "Enter your username and password." },
        { status: 400 },
      );
    if (!(await loginAttempt(attemptKey(request))))
      return NextResponse.json(
        { error: "Too many attempts. Please try again in 15 minutes." },
        { status: 429 },
      );
    if (!credentialsMatch(data.username, data.password))
      return NextResponse.json(
        { error: "Username or password is incorrect." },
        { status: 401 },
      );
    const response = NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
    response.cookies.set(sessionCookie, makeSession(), {
      httpOnly: true,
      secure: new URL(request.url).protocol === "https:",
      sameSite: "strict",
      maxAge: cookieAge,
      path: "/",
    });
    return response;
  } catch {
    return NextResponse.json(
      {
        error:
          "Login is temporarily unavailable. Check the server environment settings.",
      },
      { status: 503 },
    );
  }
}
