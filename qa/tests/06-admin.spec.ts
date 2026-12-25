import { test, expect, type Page } from "@playwright/test";
import { adminPassword, readState, RUN_ID } from "./helpers";

const PW = adminPassword();

async function signIn(page: Page) {
  await page.goto("/admin/login", { waitUntil: "load" });
  await page.locator("#admin-password").fill(PW);
  await page.locator("form.admin-form button[type=submit]").click();
  await expect(page).toHaveURL(/\/admin$/);
  await expect(page.locator("h1.admin-title")).toHaveText("Admin workspace");
}

test.describe.serial("Admin workspace", () => {
  test("anonymous visitors are redirected to the sign-in page", async ({ page }) => {
    await page.goto("/admin", { waitUntil: "load" });
    await expect(page).toHaveURL(/\/admin\/login$/);
    await expect(page.locator("h1.admin-title")).toHaveText("Euleebene Global Outreach admin");
    await expect(page.locator("#admin-password")).toBeVisible();
    // The private workspace is not indexed.
    const robots = await page.locator('meta[name="robots"]').getAttribute("content").catch(() => null);
    const headers = await page.request.get("/admin/login");
    expect(headers.status()).toBe(200);
    if (robots !== null) expect(robots).toMatch(/noindex/i);
  });

  test("wrong password is refused with an accessible error and keeps the visitor on the form", async ({ page }) => {
    await page.goto("/admin/login", { waitUntil: "load" });
    await page.locator("#admin-password").fill("definitely-not-the-password");
    await page.locator("form.admin-form button[type=submit]").click();
    const alert = page.locator("#admin-error");
    await expect(alert).toBeVisible();
    await expect(alert).toHaveText("That password did not match. Please try again.");
    await expect(page.locator("#admin-password")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#admin-password")).toHaveAttribute("aria-describedby", "admin-error");
    await expect(page).toHaveURL(/\/admin\/login$/);
    // No session cookie was set.
    const cookies = await page.context().cookies();
    expect(cookies.find((c) => c.name === "eow_admin")).toBeUndefined();
  });

  test("signing in sets an HttpOnly session cookie and opens the dashboard", async ({ page }) => {
    test.skip(!PW, "ADMIN_PASSWORD not available to the test runner.");
    await signIn(page);
    const cookie = (await page.context().cookies()).find((c) => c.name === "eow_admin");
    expect(cookie, "session cookie").toBeTruthy();
    expect(cookie!.httpOnly).toBe(true);
    expect(cookie!.sameSite).toBe("Lax");
    await expect(page.locator(".admin-crumb")).toContainText("Euleebene Global Outreach");
    await expect(page.locator(".admin-crumb")).toContainText("charity foundation");
    await expect(page.locator(".admin-stats button")).toHaveCount(3);
    await expect(page.locator(".admin-stats")).toContainText("Giving pledges");
    await expect(page.locator(".admin-stats")).toContainText("Volunteer applications");
    await expect(page.locator(".admin-stats")).toContainText("Partnership inquiries");
    // Already signed in: the login page bounces to the dashboard.
    await page.goto("/admin/login", { waitUntil: "load" });
    await expect(page).toHaveURL(/\/admin$/);
  });

  test("the dashboard lists the submissions made through the public forms", async ({ page }) => {
    test.skip(!PW, "ADMIN_PASSWORD not available to the test runner.");
    const state = readState();
    test.skip(!state.donationRef, "Requires the forms suite to have run first in the same run.");
    await signIn(page);

    // Donations tab is open by default and shows the pledge without a payment figure being invented.
    const panel = page.locator("section.admin-panel");
    await expect(panel.locator("h2.admin-h2")).toHaveText("Giving pledges");
    await expect(panel).toContainText(state.donationRef!);
    await expect(panel).toContainText(state.donateEmail!);
    await expect(panel).toContainText("QA test pledge");
    await expect(panel).toContainText("Monthly");
    await expect(panel).toContainText("Lomé pilot");
    await expect(panel).toContainText("T-Money");

    // Volunteers tab
    await page.locator(".admin-stats button", { hasText: "Volunteer applications" }).click();
    await expect(panel.locator("h2.admin-h2")).toHaveText("Volunteer applications");
    await expect(panel).toContainText(state.volunteerRef!);
    await expect(panel).toContainText("Psychologist or counsellor");
    await expect(panel).toContainText("Lomé, Togo");

    // Partners tab
    await page.locator(".admin-stats button", { hasText: "Partnership inquiries" }).click();
    await expect(panel.locator("h2.admin-h2")).toHaveText("Partnership inquiries");
    await expect(panel).toContainText(state.partnerRef!);
    await expect(panel).toContainText("QA Test Church");
    await expect(panel).toContainText("Church or faith community");

    // Honeypot submissions must NEVER appear in the workspace.
    if (state.honeypotRef) {
      for (const label of ["Giving pledges", "Volunteer applications", "Partnership inquiries"]) {
        await page.locator(".admin-stats button", { hasText: label }).click();
        await expect(panel).not.toContainText(state.honeypotRef);
      }
    }
  });

  test("status can be updated from the dashboard and survives a reload", async ({ page }) => {
    test.skip(!PW, "ADMIN_PASSWORD not available to the test runner.");
    const state = readState();
    test.skip(!state.donationRef, "Requires the forms suite to have run first in the same run.");
    await signIn(page);
    const panel = page.locator("section.admin-panel");
    const row = panel.locator("tr", { hasText: state.donationRef! });
    await expect(row).toHaveCount(1);
    const select = row.locator("select");
    // A fresh QA pledge starts as "new"; if this suite is re-run against the same
    // state file, toggle it to a different status instead so the test stays idempotent.
    const initial = await select.inputValue();
    expect(["new", "received", "contacted"]).toContain(initial);
    const target = initial === "received" ? "contacted" : "received";
    // The select is labelled for assistive tech.
    const label = await row.locator("label.sr-only").textContent();
    expect(label).toContain(state.donationRef!);

    await select.selectOption(target);
    const save = row.locator("button.admin-save");
    await expect(save).toBeVisible();
    const patch = page.waitForResponse((r) => r.url().includes("/api/admin/status") && r.request().method() === "PATCH");
    await save.click();
    const res = await patch;
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true });

    await page.waitForTimeout(500);
    await page.reload({ waitUntil: "load" });
    const rowAfter = page.locator("section.admin-panel tr", { hasText: state.donationRef! });
    await expect(rowAfter.locator("select")).toHaveValue(target);
    await expect(rowAfter.locator("button.admin-save")).toHaveCount(0);
    // Overview "new" count reflects the change (read from the stats strip).
    const freshForDonations = page.locator(".admin-stats button").first().locator(".admin-stat-sub");
    await expect(freshForDonations).toContainText("new");
  });

  test("status API accepts only known kinds, ids and statuses", async ({ page }) => {
    test.skip(!PW, "ADMIN_PASSWORD not available to the test runner.");
    const state = readState();
    test.skip(!state.donationRef, "Requires the forms suite to have run first in the same run.");
    await signIn(page);
    const api = page.request;
    const cookies = await page.context().cookies();
    const header = { cookie: cookies.map((c) => `${c.name}=${c.value}`).join("; ") };

    // Unknown status for the donation kind
    let r = await api.patch("/api/admin/status", { headers: header, data: { kind: "donations", id: 1, status: "shipped" } });
    expect(r.status()).toBe(400);
    expect(await r.json()).toEqual({ ok: false, error: "invalid" });
    // Unknown kind
    r = await api.patch("/api/admin/status", { headers: header, data: { kind: "users", id: 1, status: "new" } });
    expect(r.status()).toBe(400);
    // Bad id
    r = await api.patch("/api/admin/status", { headers: header, data: { kind: "donations", id: 0, status: "new" } });
    expect(r.status()).toBe(400);
    r = await api.patch("/api/admin/status", { headers: header, data: { kind: "donations", id: 999999999, status: "new" } });
    // (a well-formed id that does not exist is a 404, not a crash)
    expect([200, 404]).toContain(r.status());
    if (r.status() === 404) expect(await r.json()).toEqual({ ok: false, error: "not_found" });

    // Tampered cookie is rejected.
    r = await api.patch("/api/admin/status", {
      headers: { cookie: "eow_admin=admin.9999999999999.forged" },
      data: { kind: "donations", id: state.donationRef, status: "new" },
    });
    expect(r.status()).toBe(401);
  });

  test("CSV export carries a BOM, headers, the submitted rows and the current status", async ({ page }) => {
    test.skip(!PW, "ADMIN_PASSWORD not available to the test runner.");
    const state = readState();
    test.skip(!state.donationRef, "Requires the forms suite to have run first in the same run.");
    await signIn(page);
    const checks: Array<[string, string, string[]]> = [
      ["donations", state.donationRef!, ["reference,status,name,email", "monthly", "pilot", "QA test pledge"]],
      ["volunteers", state.volunteerRef!, ["reference,status,name,email", "counsellor"]],
      ["partners", state.partnerRef!, ["reference,status,name,email,phone,org,lane", "QA Test Church", "church"]],
    ];
    for (const [type, ref, needles] of checks) {
      const res = await page.request.get(`/api/admin/export?type=${type}`);
      expect(res.status(), `${type} export status`).toBe(200);
      expect(res.headers()["content-type"]).toContain("text/csv");
      expect(res.headers()["content-disposition"]).toContain(`eow-${type}-`);
      const buf = await res.body();
      // UTF-8 BOM so Excel opens accented names correctly.
      expect(Array.from(buf.subarray(0, 3))).toEqual([0xef, 0xbb, 0xbf]);
      const text = buf.toString("utf8");
      expect(text).toContain(ref);
      for (const n of needles) expect(text, `${type} export contains ${n}`).toContain(n);
      if (state.honeypotRef) expect(text).not.toContain(state.honeypotRef);
    }
    // Bad export type is refused.
    const bad = await page.request.get("/api/admin/export?type=secrets");
    expect(bad.status()).toBe(400);
  });

  test("signing out clears the session and protects the workspace again", async ({ page }) => {
    test.skip(!PW, "ADMIN_PASSWORD not available to the test runner.");
    await signIn(page);
    await page.locator("button.btn-admin-ghost", { hasText: "Sign out" }).click();
    await expect(page).toHaveURL(/\/admin\/login$/);
    const cookies = await page.context().cookies();
    expect(cookies.find((c) => c.name === "eow_admin" && c.value)).toBeUndefined();
    await page.goto("/admin", { waitUntil: "load" });
    await expect(page).toHaveURL(/\/admin\/login$/);
    const res = await page.request.get("/api/admin/export?type=donations");
    expect(res.status()).toBe(401);
  });
});
