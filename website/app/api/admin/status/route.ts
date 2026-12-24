import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/auth";
import { ADMIN_KINDS, STATUS_OPTIONS, isAdminKind } from "@/lib/admin-config";
import { db } from "@/lib/db";

export const runtime = "nodejs";

export async function PATCH(req: NextRequest) {
  if (!verifySessionToken(req.cookies.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  let body: { kind?: unknown; id?: unknown; status?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const { kind, id, status } = body;
  const numericId = typeof id === "number" ? id : Number(id);
  if (
    !isAdminKind(kind) ||
    !Number.isInteger(numericId) ||
    numericId <= 0 ||
    typeof status !== "string" ||
    !STATUS_OPTIONS[kind].includes(status)
  ) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  try {
    const sql = await db();
    if (kind === "donations") {
      await sql`UPDATE donations SET status = ${status}, updated_at = now() WHERE id = ${numericId}`;
    } else if (kind === "volunteers") {
      await sql`UPDATE volunteers SET status = ${status}, updated_at = now() WHERE id = ${numericId}`;
    } else if (kind === "partners") {
      await sql`UPDATE partners SET status = ${status}, updated_at = now() WHERE id = ${numericId}`;
    }
    return NextResponse.json({ ok: true, kinds: ADMIN_KINDS });
  } catch (err) {
    console.error("Status update failed", err);
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
}
