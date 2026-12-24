import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/auth";
import { isAdminKind, type AdminKind } from "@/lib/admin-config";
import { db } from "@/lib/db";

export const runtime = "nodejs";

function csvCell(value: unknown): string {
  if (value === null || value === undefined) return "";
  const text = value instanceof Date ? value.toISOString() : String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

async function rowsFor(kind: AdminKind): Promise<Record<string, unknown>[]> {
  const sql = await db();
  if (kind === "donations") {
    return (await sql`SELECT id, created_at, reference, status, name, email, phone, amount, frequency, designation, method, note, locale FROM donations ORDER BY created_at DESC`) as Record<string, unknown>[];
  }
  if (kind === "volunteers") {
    return (await sql`SELECT id, created_at, reference, status, name, email, phone, city, role, availability, message, locale FROM volunteers ORDER BY created_at DESC`) as Record<string, unknown>[];
  }
  return (await sql`SELECT id, created_at, reference, status, name, email, phone, org, lane, message, locale FROM partners ORDER BY created_at DESC`) as Record<string, unknown>[];
}

export async function GET(req: NextRequest) {
  if (!verifySessionToken(req.cookies.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const type = req.nextUrl.searchParams.get("type");
  if (!isAdminKind(type)) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  try {
    const rows = await rowsFor(type);
    const base = ["id", "created_at", "reference", "status"];
    const extras: Record<AdminKind, string[]> = {
      donations: ["name", "email", "phone", "amount", "frequency", "designation", "method", "note", "locale"],
      volunteers: ["name", "email", "phone", "city", "role", "availability", "message", "locale"],
      partners: ["name", "email", "phone", "org", "lane", "message", "locale"],
    };
    const columns = [...base, ...extras[type]];
    const lines = [columns.join(",")];
    for (const row of rows) lines.push(columns.map((c) => csvCell(row[c])).join(","));
    const date = new Date().toISOString().slice(0, 10);
    return new NextResponse("\uFEFF" + lines.join("\r\n"), {
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": `attachment; filename="eow-${type}-${date}.csv"`,
        "cache-control": "no-store",
      },
    });
  } catch (err) {
    console.error("Export failed", err);
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
}

export const dynamic = "force-dynamic";
