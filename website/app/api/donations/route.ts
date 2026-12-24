import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { donationSchema, fieldErrors } from "@/lib/validation";
import { makeReference } from "@/lib/ref";
import { ipFrom, rateLimit } from "@/lib/rateLimit";
import { CONTACT, liveUrl } from "@/lib/site";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Honeypot: pretend success, store nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, reference: makeReference("G") });
  }

  if (!rateLimit(`donation:${ipFrom(req)}`, 8)) {
    return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  }

  const parsed = donationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 422 });
  }

  const v = parsed.data;
  try {
    const sql = await db();
    const reference = makeReference("G");
    await sql`
      INSERT INTO donations (reference, name, email, phone, amount, frequency, designation, method, note, locale)
      VALUES (${reference}, ${v.name}, ${v.email || null}, ${v.phone || null}, ${v.amount || null},
              ${v.frequency}, ${v.designation}, ${v.method}, ${v.note || null}, ${v.locale})
    `;
    return NextResponse.json({ ok: true, reference, online: liveUrl(CONTACT.online) });
  } catch (err) {
    console.error("Donation pledge failed to save", err);
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
}
