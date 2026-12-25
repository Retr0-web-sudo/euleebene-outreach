import { test, expect } from "@playwright/test";
import { BASE_URL, IS_LOCAL, RUN_ID, TEST_EMAIL_DOMAIN, testEmail, testName, writeState, readState } from "./helpers";

const json = { "content-type": "application/json" };

test.describe.serial("API contract: validation, honeypot and rate limiting", () => {
  test("malformed JSON is rejected with 400", async ({ request }) => {
    const res = await request.post("/api/donations", { headers: json, data: Buffer.from("{not-valid-json") });
    expect(res.status()).toBe(400);
    expect(await res.json()).toEqual({ ok: false, error: "invalid" });
  });

  test("empty and invalid payloads return 422 with per-field error codes", async ({ request }) => {
    const donation = await request.post("/api/donations", {
      headers: json,
      data: { name: "", frequency: "weekly", designation: "other", method: "bitcoin", email: "nope" },
    });
    expect(donation.status()).toBe(422);
    const d = await donation.json();
    expect(d.ok).toBe(false);
    expect(d.errors.name).toBe("required");
    expect(d.errors.email).toBe("email");
    expect(d.errors.frequency).toBeTruthy();
    expect(d.errors.designation).toBeTruthy();
    expect(d.errors.method).toBeTruthy();

    const volunteer = await request.post("/api/volunteer", { headers: json, data: { role: "astronaut", name: "" } });
    expect(volunteer.status()).toBe(422);
    const v = await volunteer.json();
    expect(v.ok).toBe(false);
    expect(v.errors.name).toBe("required");
    expect(v.errors.contact).toBe("contact");
    expect(v.errors.role).toBeTruthy();

    const partner = await request.post("/api/partner", { headers: json, data: { lane: "spaceship", name: "" } });
    expect(partner.status()).toBe(422);
    const p = await partner.json();
    expect(p.ok).toBe(false);
    expect(p.errors.name).toBe("required");
    expect(p.errors.contact).toBe("contact");
    expect(p.errors.lane).toBeTruthy();
  });

  test("phone-only contact is accepted by validation (no e-mail required)", async ({ request }) => {
    // Honeypot short-circuit: proves the payload shape passes the honeypot branch,
    // then a separate invalid-phone probe confirms phone validation without storing rows.
    const bad = await request.post("/api/volunteer", {
      headers: json,
      data: { role: "medical", name: "QA Phone Probe", phone: "abc", message: "" },
    });
    expect(bad.status()).toBe(422);
    const body = await bad.json();
    expect(body.errors.phone).toBe("phone");
    expect(body.errors.contact).toBeUndefined();
  });

  test("honeypot fields return a fake success and store nothing", async ({ request }) => {
    const honeypotName = testName("Honeypot");
    const honeypotEmail = testEmail("honeypot");

    const donation = await request.post("/api/donations", {
      headers: json,
      data: {
        name: honeypotName,
        email: honeypotEmail,
        frequency: "once",
        designation: "general",
        method: "bank",
        website: "https://spam.example",
      },
    });
    expect(donation.status()).toBe(200);
    const d = await donation.json();
    expect(d.ok).toBe(true);
    expect(d.reference).toMatch(/^EOW-G-/);
    // The real online link is only returned for stored pledges; a honeypot must not echo configuration.
    expect(d.online).toBeUndefined();
    writeState({ honeypotName, honeypotRef: d.reference });

    const volunteer = await request.post("/api/volunteer", {
      headers: json,
      data: { role: "any", name: honeypotName, email: honeypotEmail, website: "bot" },
    });
    expect(volunteer.status()).toBe(200);
    expect((await volunteer.json()).reference).toMatch(/^EOW-V-/);

    const partner = await request.post("/api/partner", {
      headers: json,
      data: { lane: "ngo", name: honeypotName, email: honeypotEmail, website: "bot" },
    });
    expect(partner.status()).toBe(200);
    expect((await partner.json()).reference).toMatch(/^EOW-P-/);
  });

  test("write endpoints reject unsupported methods", async ({ request }) => {
    for (const path of ["/api/donations", "/api/volunteer", "/api/partner", "/api/admin/status", "/api/admin/login"]) {
      const res = await request.get(path);
      expect(res.status(), `GET ${path}`).toBe(405);
    }
  });

  test("public write endpoints throttle after 8 attempts per IP in 10 minutes", async ({ request }) => {
    test.skip(!IS_LOCAL, "Uses a spoofed forwarding header, which only the local Next server honours.");
    const ip = "203.0.113.250";
    const statuses: number[] = [];
    for (let i = 0; i < 9; i++) {
      const res = await request.post("/api/donations", {
        headers: { ...json, "x-forwarded-for": ip },
        data: { name: "" },
      });
      statuses.push(res.status());
      if (i === 8) expect(await res.json()).toEqual({ ok: false, error: "rate" });
    }
    expect(statuses.slice(0, 8)).toEqual([422, 422, 422, 422, 422, 422, 422, 422]);
    expect(statuses[8]).toBe(429);
  });

  test("admin API refuses anonymous access", async ({ request }) => {
    const status = await request.patch("/api/admin/status", { headers: json, data: { kind: "donations", id: 1, status: "contacted" } });
    expect(status.status()).toBe(401);
    expect(await status.json()).toEqual({ ok: false, error: "unauthorized" });

    for (const type of ["donations", "volunteers", "partners", "bogus", ""]) {
      const res = await request.get(`/api/admin/export?type=${type}`);
      expect(res.status(), `export ${type}`).toBe(401);
    }
    const logout = await request.post("/api/admin/logout");
    expect(logout.status()).toBe(200);
  });

  test("security headers and metadata assets are served", async ({ request }) => {
    const home = await request.get("/");
    expect(home.status()).toBe(200);
    const html = await home.text();
    expect(html).toContain('property="og:image"');
    expect(html).toContain("/og.jpg");
    expect(html).toContain("summary_large_image");
    expect(html).toMatch(/<html lang="en"/);
    const og = await request.get("/og.jpg");
    expect(og.status()).toBe(200);
    expect(og.headers()["content-type"]).toContain("image/jpeg");
    expect((await og.body()).length).toBeGreaterThan(20_000);
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    const robotsTxt = await robots.text();
    // Crawlers are told to stay out of the private workspace and given the sitemap.
    expect(robotsTxt).toMatch(/Disallow:\s*\/admin/);
    expect(robotsTxt).toMatch(/Disallow:\s*\/api\//);
    expect(robotsTxt).toMatch(/Sitemap:\s*https?:\/\/\S+\/sitemap\.xml/);
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const sitemapXml = await sitemap.text();
    const locs = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);
    expect(locs.length).toBe(8);
    const paths = locs.map((l) => new URL(l).pathname);
    for (const route of ["/", "/foundation", "/undertakings", "/pilot", "/get-involved", "/give", "/volunteer", "/partner"]) {
      expect(paths, `sitemap lists ${route}`).toContain(route);
    }
    // The private workspace must not be advertised.
    expect(sitemapXml).not.toContain("/admin");
    expect(paths.every((p) => !p.startsWith("/api"))).toBe(true);
  });

  test("state file contains references from the UI run when executed in sequence", async () => {
    const state = readState();
    test.skip(!IS_LOCAL, "State file is local to the test runner.");
    expect(state.donationRef).toMatch(/^EOW-G-/);
    expect(state.volunteerRef).toMatch(/^EOW-V-/);
    expect(state.partnerRef).toMatch(/^EOW-P-/);
  });
});
