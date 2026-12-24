import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/auth";
import { db } from "@/lib/db";
import AdminDashboard from "@/components/admin/AdminDashboard";
import type { AdminData, AdminRow } from "@/lib/admin-config";

export const dynamic = "force-dynamic";

function serialise(rows: unknown[]): AdminRow[] {
  return rows.map((raw) => {
    const obj = raw as Record<string, unknown>;
    const out: AdminRow = { id: Number(obj.id), reference: String(obj.reference ?? "") };
    for (const [key, value] of Object.entries(obj)) {
      if (key === "id" || key === "reference") continue;
      if (value === null || value === undefined) out[key] = null;
      else if (value instanceof Date) out[key] = value.toISOString();
      else if (typeof value === "number") out[key] = value;
      else out[key] = String(value);
    }
    return out;
  });
}

export default async function AdminPage() {
  const jar = await cookies();
  if (!verifySessionToken(jar.get(ADMIN_COOKIE)?.value)) redirect("/admin/login");

  let data: AdminData | null = null;
  let error: string | undefined;
  try {
    const sql = await db();
    const [donations, volunteers, partners] = await Promise.all([
      sql`SELECT id, created_at, reference, status, name, email, phone, amount, frequency, designation, method, note, locale FROM donations ORDER BY created_at DESC LIMIT 300`,
      sql`SELECT id, created_at, reference, status, name, email, phone, city, role, availability, message, locale FROM volunteers ORDER BY created_at DESC LIMIT 300`,
      sql`SELECT id, created_at, reference, status, org, name, email, phone, lane, message, locale FROM partners ORDER BY created_at DESC LIMIT 300`,
    ]);
    data = {
      donations: serialise(donations as unknown[]),
      volunteers: serialise(volunteers as unknown[]),
      partners: serialise(partners as unknown[]),
    };
  } catch (err) {
    console.error("Admin data load failed", err);
    error = "The database could not be reached. Check that DATABASE_URL is set and try again.";
  }

  return <AdminDashboard data={data} error={error} />;
}
