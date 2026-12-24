export const ADMIN_KINDS = ["donations", "volunteers", "partners"] as const;
export type AdminKind = (typeof ADMIN_KINDS)[number];

export const STATUS_OPTIONS: Record<AdminKind, readonly string[]> = {
  donations: ["new", "contacted", "received", "closed"],
  volunteers: ["new", "in_touch", "screening", "placed", "closed"],
  partners: ["new", "in_touch", "active", "closed"],
};

export function isAdminKind(value: unknown): value is AdminKind {
  return typeof value === "string" && (ADMIN_KINDS as readonly string[]).includes(value);
}

export type AdminRow = {
  id: number;
  reference: string;
  [key: string]: string | number | null;
};

export type AdminData = {
  donations: AdminRow[];
  volunteers: AdminRow[];
  partners: AdminRow[];
};
