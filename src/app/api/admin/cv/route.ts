import { NextResponse } from "next/server";
import { isAdmin, sameOrigin } from "@/lib/admin-auth";
import { storeCv } from "@/lib/portfolio-store";
export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (!sameOrigin(request))
    return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  if (Number(request.headers.get("content-length") || 0) > 4200000)
    return NextResponse.json(
      { error: "Choose a file smaller than 4 MB." },
      { status: 413 },
    );
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File) || file.size > 4000000 || !file.size)
      return NextResponse.json(
        { error: "Choose a PDF or Word document smaller than 4 MB." },
        { status: 400 },
      );
    const buffer = Buffer.from(await file.arrayBuffer());
    const pdf =
      file.name.toLowerCase().endsWith(".pdf") &&
      buffer.subarray(0, 5).toString() === "%PDF-";
    const docx =
      file.name.toLowerCase().endsWith(".docx") &&
      buffer.subarray(0, 2).toString() === "PK";
    if (!pdf && !docx)
      return NextResponse.json(
        { error: "Only PDF and DOCX documents are supported." },
        { status: 400 },
      );
    const filename = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(0, 150);
    await storeCv({
      data: buffer.toString("base64"),
      filename,
      mime: pdf
        ? "application/pdf"
        : "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    });
    return NextResponse.json({ ok: true, filename });
  } catch {
    return NextResponse.json(
      { error: "The CV could not be uploaded. Please try again." },
      { status: 503 },
    );
  }
}
