import { randomBytes } from "crypto";

/** Human-readable reference, e.g. EOW-G-7K4M2A. */
export function makeReference(prefix: "G" | "V" | "P"): string {
  const time = Date.now().toString(36).toUpperCase().slice(-4);
  const rand = randomBytes(2).toString("hex").toUpperCase();
  return `EOW-${prefix}-${time}${rand}`;
}
