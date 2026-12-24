import { z, type ZodError } from "zod";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+]?[\d\s().-]{6,24}$/;

const localeSchema = z.string().trim().refine((v): v is "en" | "fr" => v === "en" || v === "fr", "invalid").optional().default("en");

const optionalText = (max: number) => z.string().trim().max(max, "too_long").optional().default("");

function oneOf<T extends string>(values: readonly T[]) {
  return z.string().trim().refine((v): v is T => (values as readonly string[]).includes(v), "invalid");
}

export const DONATION_FREQUENCIES = ["once", "monthly"] as const;
export const DONATION_DESIGNATIONS = ["general", "pilot", "foundation"] as const;
export const DONATION_METHODS = ["undecided", "bank", "tmoney", "flooz", "intl", "online", "person"] as const;

export const donationSchema = z
  .object({
    name: z.string().trim().min(2, "required").max(120, "too_long"),
    email: optionalText(160),
    phone: optionalText(40),
    amount: optionalText(80),
    frequency: oneOf(DONATION_FREQUENCIES),
    designation: oneOf(DONATION_DESIGNATIONS),
    method: oneOf(DONATION_METHODS).optional().default("undecided"),
    note: optionalText(1500),
    locale: localeSchema,
  })
  .superRefine((value, ctx) => {
    if (!value.email && !value.phone) {
      ctx.addIssue({ code: "custom", path: ["contact"], message: "contact" });
      return;
    }
    if (value.email && !EMAIL_RE.test(value.email)) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "email" });
    }
    if (value.phone && !PHONE_RE.test(value.phone)) {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "phone" });
    }
  });

export type DonationInput = z.infer<typeof donationSchema>;

export const volunteerSchema = z
  .object({
    role: oneOf(["any", "counsellor", "medical", "livelihood", "legal", "casework", "logistics"]),
    name: z.string().trim().min(2, "required").max(120, "too_long"),
    email: optionalText(160),
    phone: optionalText(40),
    city: optionalText(100),
    availability: optionalText(40),
    message: optionalText(2000),
    locale: localeSchema,
  })
  .superRefine((value, ctx) => {
    if (!value.email && !value.phone) {
      ctx.addIssue({ code: "custom", path: ["contact"], message: "contact" });
      return;
    }
    if (value.email && !EMAIL_RE.test(value.email)) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "email" });
    }
    if (value.phone && !PHONE_RE.test(value.phone)) {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "phone" });
    }
  });

export type VolunteerInput = z.infer<typeof volunteerSchema>;

export const partnerSchema = z
  .object({
    lane: oneOf(["church", "ngo", "business", "foundation"]),
    org: optionalText(140),
    name: z.string().trim().min(2, "required").max(120, "too_long"),
    email: optionalText(160),
    phone: optionalText(40),
    message: optionalText(1500),
    locale: localeSchema,
  })
  .superRefine((value, ctx) => {
    if (!value.email && !value.phone) {
      ctx.addIssue({ code: "custom", path: ["contact"], message: "contact" });
      return;
    }
    if (value.email && !EMAIL_RE.test(value.email)) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "email" });
    }
    if (value.phone && !PHONE_RE.test(value.phone)) {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "phone" });
    }
  });

export type PartnerInput = z.infer<typeof partnerSchema>;

/** Collapse Zod issues into one message code per field. */
export function fieldErrors(error: ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.length ? issue.path.join(".") : "form";
    if (!out[key]) out[key] = issue.message || "invalid";
  }
  return out;
}
