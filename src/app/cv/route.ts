import { getCv } from "@/lib/portfolio-store";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const asset = await getCv();
    return new Response(Buffer.from(asset.data, "base64"), {
      headers: {
        "Content-Type": asset.mime,
        "Content-Disposition":
          'attachment; filename="' +
          asset.filename.replace(/[^a-zA-Z0-9._-]/g, "-") +
          '"',
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("The CV is temporarily unavailable.", { status: 503 });
  }
}
