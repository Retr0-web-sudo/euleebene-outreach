import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { fieldErrors, volunteerSchema } from "@/lib/validation";
import { makeReference } from "@/lib/ref";
import { ipFrom, rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, reference: makeReference("V") });
  }

  if (!rateLimit(`volunteer:${ipFrom(req)}`, 8)) {
    return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  }

  const parsed = volunteerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 422 });
  }

  const v = parsed.data;
  try {
    const sql = await db();
    const reference = makeReference("V");
    await sql`
      INSERT INTO volunteers (reference, role, name, email, phone, city, availability, message, locale)
      VALUES (${reference}, ${v.role}, ${v.name}, ${v.email || null}, ${v.phone || null},
              ${v.city || null}, ${v.availability || null}, ${v.message || null}, ${v.locale})
    `;
    return NextResponse.json({ ok: true, reference });
  } catch (err) {
    console.error("Volunteer application failed to save", err);
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
}
