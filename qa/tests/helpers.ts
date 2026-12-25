import fs from "node:fs";
import path from "node:path";
import type { Page } from "@playwright/test";

// Playwright transpiles these specs to CommonJS, so __dirname points at qa/tests.
export const QA_ROOT = path.resolve(__dirname, "..");
export const REPO_ROOT = path.resolve(QA_ROOT, "..");

export const BASE_URL = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
export const IS_LOCAL = /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(BASE_URL);
export const RUN_ID = process.env.QA_RUN_ID || new Date().toISOString().replace(/[-:.TZ]/g, "").slice(0, 14);
export const TEST_EMAIL_DOMAIN = "qa.euleebene.test";

export const BRAND_FOUNDATION = "Euleebene Global Outreach";
export const BRAND_UNDERTAKING = "Hope For The Depressed Woman Projects";
export const POSITIONING_EN =
  "Euleebene Global Outreach is a charity foundation. Hope For The Depressed Woman Projects is one of its project undertakings.";
export const POSITIONING_FR =
  "Euleebene Global Outreach est une fondation caritative. Hope For The Depressed Woman Projects est l’un de ses projets.";
export const PHONE = "+233 257 278 400";
export const EMAIL = "euleebeneglobaloutreach@gmail.com";

export const KJV_START = "For there is hope of a tree, if it be cut down, that it will sprout again";
export const KJV_END = "and bring forth boughs like a plant.";
export const LSG_START = "Un arbre a de l’espérance";
export const LSG_END = "Il pousse des branches comme une jeune plante.";

export type PublicPage = {
  path: string;
  h1: string[];
  titlePart: string;
  verseBanner: boolean;
};

export const PUBLIC_PAGES: PublicPage[] = [
  { path: "/", h1: ["There is hope for a tree."], titlePart: "charity foundation", verseBanner: false },
  { path: "/foundation", h1: ["A foundation, and the work it carries."], titlePart: "foundation", verseBanner: true },
  { path: "/undertakings", h1: ["The work the foundation carries."], titlePart: "Undertakings", verseBanner: true },
  { path: "/pilot", h1: ["Four women. One pilot. January 2027."], titlePart: "pilot", verseBanner: true },
  { path: "/get-involved", h1: ["Stand with her, your way."], titlePart: "Get involved", verseBanner: true },
  { path: "/give", h1: ["Your gift becomes water for dry roots."], titlePart: "Give", verseBanner: true },
  { path: "/volunteer", h1: ["Lend your hands for a season."], titlePart: "Volunteer", verseBanner: true },
  { path: "/partner", h1: ["Grow something together."], titlePart: "Partner", verseBanner: true },
];

export function testEmail(kind: string) {
  return `qa+${kind}-${RUN_ID}@${TEST_EMAIL_DOMAIN}`;
}

export function testName(kind: string) {
  return `QA ${kind} ${RUN_ID}`;
}

/** Parse website/.env.local without PowerShell/BOM surprises. */
export function readSiteEnv(): Record<string, string> {
  const envPath = path.join(REPO_ROOT, "website", ".env.local");
  if (!fs.existsSync(envPath)) return {};
  const raw = fs.readFileSync(envPath, "utf8").replace(/^\uFEFF/, "");
  const out: Record<string, string> = {};
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    let value = m[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    out[m[1]] = value;
  }
  return out;
}

export function adminPassword(): string {
  return process.env.ADMIN_PASSWORD || readSiteEnv().ADMIN_PASSWORD || "";
}

const STATE_PATH = path.join(QA_ROOT, ".state", "run.json");

export type RunState = {
  runId: string;
  baseUrl: string;
  donationRef?: string;
  donateEmail?: string;
  donateName?: string;
  volunteerRef?: string;
  volunteerEmail?: string;
  partnerRef?: string;
  partnerEmail?: string;
  honeypotName?: string;
  honeypotRef?: string;
};

export function readState(): Partial<RunState> {
  if (!fs.existsSync(STATE_PATH)) return {};
  try {
    return JSON.parse(fs.readFileSync(STATE_PATH, "utf8")) as Partial<RunState>;
  } catch {
    return {};
  }
}

export function writeState(patch: Partial<RunState>) {
  const next = { runId: RUN_ID, baseUrl: BASE_URL, ...readState(), ...patch };
  fs.mkdirSync(path.dirname(STATE_PATH), { recursive: true });
  fs.writeFileSync(STATE_PATH, JSON.stringify(next, null, 2));
}

/** Trigger every reveal-on-scroll section so nothing stays at opacity 0. */
export async function revealAll(page: Page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const step = Math.max(260, Math.round(window.innerHeight * 0.75));
    const height = document.documentElement.scrollHeight;
    for (let y = 0; y <= height; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 45));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 120));
  });
}

export function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") {
      const text = m.text();
      // A deliberate 4xx from an API test is not an application error.
      if (/Failed to load resource: the server responded with a status of (400|401|422|429)/.test(text)) return;
      errors.push(`console: ${text.slice(0, 220)}`);
    }
  });
  return errors;
}

export function slug(input: string) {
  return input.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
}
