import { NextResponse } from "next/server";
import { sameOrigin, sessionCookie } from "@/lib/admin-auth";
export async function POST(request: Request) {
  if (!sameOrigin(request))
    return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookie, "", {
    httpOnly: true,
    secure: new URL(request.url).protocol === "https:",
    sameSite: "strict",
    maxAge: 0,
    path: "/",
  });
  return response;
}
