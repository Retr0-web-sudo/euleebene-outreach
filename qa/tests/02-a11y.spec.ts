import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";
import { PUBLIC_PAGES, QA_ROOT, revealAll, BASE_URL } from "./helpers";

type Slim = { id: string; impact?: string | null; help: string; nodes: Array<{ target: string[]; summary: string; failureSummary?: string }> };

const results: Record<string, { violations: Slim[]; incomplete: number }> = {};

async function audit(page: import("@playwright/test").Page, name: string, tags: string[]) {
  const builder = new AxeBuilder({ page }).withTags(tags);
  const res = await builder.analyze();
  const violations: Slim[] = res.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    nodes: v.nodes.slice(0, 4).map((n) => ({ target: n.target.map(String), summary: n.failureSummary?.split("\n").slice(0, 3).join(" | ") || "" })),
  }));
  results[name] = { violations, incomplete: res.incomplete.length };
  return violations;
}

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// Audit the reduced-motion rendering: content is at rest, sections are never
// mid-fade, so colour contrast and target checks see the final styles.
test.use({ reducedMotion: "reduce" });

test.afterAll(async () => {
  const dir = path.join(QA_ROOT, "test-results");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "axe-summary.json"), JSON.stringify({ baseUrl: BASE_URL, at: new Date().toISOString(), pages: results }, null, 2));
});

test.describe("Accessibility (axe-core, WCAG 2.0/2.1/2.2 A + AA)", () => {
  for (const p of PUBLIC_PAGES) {
    test(`${p.path} has no WCAG A/AA violations`, async ({ page }) => {
      await page.setViewportSize({ width: 1366, height: 900 });
      await page.goto(p.path, { waitUntil: "load" });
      await page.evaluate(() => document.fonts && document.fonts.ready);
      await revealAll(page);
      const violations = await audit(page, `${p.path} (desktop, EN)`, WCAG);
      if (violations.length) console.log(`[axe] ${p.path}:`, JSON.stringify(violations, null, 2));
      const blocking = violations.filter((v) => v.impact === "critical" || v.impact === "serious");
      expect(blocking, `serious/critical axe violations on ${p.path}`).toEqual([]);
      expect(violations, `all axe violations on ${p.path}`).toEqual([]);
    });
  }

  test("home in French has no WCAG A/AA violations", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    await page.evaluate(() => localStorage.setItem("eow-lang", "fr"));
    await page.reload({ waitUntil: "load" });
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await page.evaluate(() => document.fonts && document.fonts.ready);
    await revealAll(page);
    const violations = await audit(page, "/ (desktop, FR)", WCAG);
    if (violations.length) console.log("[axe] / FR:", JSON.stringify(violations, null, 2));
    expect(violations).toEqual([]);
  });

  test("home at 390px has no WCAG A/AA violations", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "load" });
    await page.evaluate(() => document.fonts && document.fonts.ready);
    await revealAll(page);
    const violations = await audit(page, "/ (mobile 390, EN)", WCAG);
    if (violations.length) console.log("[axe] / 390:", JSON.stringify(violations, null, 2));
    expect(violations).toEqual([]);
  });

  test("open mobile menu has no WCAG A/AA violations", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/foundation", { waitUntil: "load" });
    await page.locator("button.burger").click();
    await expect(page.locator("#mobile-menu")).toHaveAttribute("aria-hidden", "false");
    const violations = await audit(page, "/foundation (mobile menu open)", WCAG);
    if (violations.length) console.log("[axe] mobile menu:", JSON.stringify(violations, null, 2));
    expect(violations).toEqual([]);
  });

  test("form pages disclose inline errors accessibly (axe on error state)", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 1000 });
    await page.goto("/give", { waitUntil: "load" });
    await page.locator("form.site-form button[type=submit]").click();
    await expect(page.locator("form.site-form .form-alert")).toHaveClass(/is-visible/);
    const violations = await audit(page, "/give (validation errors shown)", WCAG);
    if (violations.length) console.log("[axe] /give error state:", JSON.stringify(violations, null, 2));
    expect(violations).toEqual([]);
  });

  test("admin login has no WCAG A/AA violations", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/admin/login", { waitUntil: "load" });
    await page.evaluate(() => document.fonts && document.fonts.ready);
    const violations = await audit(page, "/admin/login", WCAG);
    if (violations.length) console.log("[axe] /admin/login:", JSON.stringify(violations, null, 2));
    expect(violations).toEqual([]);
  });

  test("best-practice audit on home and foundation (landmarks, headings, names)", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    const found: Record<string, Slim[]> = {};
    for (const route of ["/", "/foundation", "/undertakings", "/pilot", "/get-involved"]) {
      await page.goto(route, { waitUntil: "load" });
      await revealAll(page);
      const res = await new AxeBuilder({ page }).withTags(["best-practice"]).analyze();
      found[route] = res.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.slice(0, 4).map((n) => ({ target: n.target.map(String), summary: n.failureSummary?.split("\n").slice(0, 3).join(" | ") || "" })),
      }));
    }
    results["best-practice"] = { violations: Object.entries(found).flatMap(([route, vs]) => vs.map((v) => ({ ...v, id: `${route} ${v.id}` }))), incomplete: 0 };
    for (const [route, vs] of Object.entries(found)) {
      if (vs.length) console.log(`[axe best-practice] ${route}:`, JSON.stringify(vs, null, 2));
    }
    const serious = Object.values(found).flat().filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious).toEqual([]);
  });
});
