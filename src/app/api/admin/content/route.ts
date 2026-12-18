import { NextResponse } from "next/server";
import { isAdmin, sameOrigin } from "@/lib/admin-auth";
import { getSnapshot, publishContent } from "@/lib/portfolio-store";
import { portfolioSchema } from "@/lib/portfolio-schema";
export const runtime = "nodejs";
export async function GET() {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  try {
    return NextResponse.json(await getSnapshot(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { error: "Could not load saved content. Please try again." },
      { status: 503 },
    );
  }
}
export async function PUT(request: Request) {
  if (!(await isAdmin()))
    return NextResponse.json(
      {
        error:
          "Your session has ended. Sign in again; your draft is still available.",
      },
      { status: 401 },
    );
  if (!sameOrigin(request))
    return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  try {
    if (Number(request.headers.get("content-length") || 0) > 2000000)
      return NextResponse.json(
        { error: "This update is too large." },
        { status: 413 },
      );
    const raw = await request.text();
    if (raw.length > 2000000)
      return NextResponse.json(
        { error: "This update is too large." },
        { status: 413 },
      );
    const body = JSON.parse(raw);
    const result = portfolioSchema.safeParse(body.data);
    if (!result.success)
      return NextResponse.json(
        {
          error:
            "Please check these fields: " +
            result.error.issues
              .map((x) => x.path.join(" > ") + ": " + x.message)
              .slice(0, 5)
              .join("; "),
        },
        { status: 400 },
      );
    if (!Number.isInteger(body.version) || body.version < 0)
      return NextResponse.json(
        { error: "Reload the editor before publishing." },
        { status: 400 },
      );
    return NextResponse.json(await publishContent(result.data, body.version), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message === "CONFLICT")
      return NextResponse.json(
        {
          error:
            "Another tab published changes. Download a backup of your draft, then reload before continuing.",
        },
        { status: 409 },
      );
    if (message === "DATABASE_REQUIRED")
      return NextResponse.json(
        {
          error: "Connect DATABASE_URL in Vercel to save changes permanently.",
        },
        { status: 503 },
      );
    return NextResponse.json(
      {
        error:
          "Changes could not be published. Your draft is safe in this tab. Please try again.",
      },
      { status: 503 },
    );
  }
}
