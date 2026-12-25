import { test, expect } from "@playwright/test";
import {
  BRAND_FOUNDATION,
  BRAND_UNDERTAKING,
  EMAIL,
  KJV_END,
  KJV_START,
  LSG_END,
  LSG_START,
  PHONE,
  POSITIONING_EN,
  POSITIONING_FR,
  PUBLIC_PAGES,
  revealAll,
  watchErrors,
} from "./helpers";

const norm = (s: string | null) => (s || "").replace(/\s+/g, " ").trim();

test.describe("Public pages: render, brand, verse and contact", () => {
  for (const p of PUBLIC_PAGES) {
    test(`${p.path} renders with one h1, brand chrome, verse and contact details`, async ({ page }) => {
      const errors = watchErrors(page);
      const res = await page.goto(p.path, { waitUntil: "load" });
      expect(res?.status(), `${p.path} status`).toBe(200);
      await page.evaluate(() => document.fonts && document.fonts.ready);

      await expect(page).toHaveTitle(new RegExp(BRAND_FOUNDATION, "i"));
      await expect(page).toHaveTitle(new RegExp(p.titlePart, "i"));

      const h1s = page.locator("h1");
      await expect(h1s).toHaveCount(1);
      const h1Text = norm(await h1s.first().textContent());
      for (const part of p.h1) expect(h1Text).toContain(part);

      // Brand chrome
      await expect(page.locator("header.nav .brand")).toContainText("Euleebene");
      await expect(page.locator("header.nav .brand")).toContainText("Global Outreach");
      const nav = page.locator("header.nav nav.nav-links");
      await expect(nav.getByRole("link", { name: "Foundation", exact: true })).toHaveAttribute("href", "/foundation");
      await expect(nav.getByRole("link", { name: "Undertakings", exact: true })).toHaveAttribute("href", "/undertakings");
      await expect(nav.getByRole("link", { name: "The pilot", exact: true })).toHaveAttribute("href", "/pilot");
      await expect(nav.getByRole("link", { name: "Get involved", exact: true })).toHaveAttribute("href", "/get-involved");
      await expect(page.locator("header.nav .nav-cta")).toHaveAttribute("href", "/give");

      // Footer: foundation label, positioning sentence, phone and e-mail
      const footer = page.locator("footer.footer");
      await expect(footer).toContainText(BRAND_FOUNDATION);
      await expect(footer).toContainText("charity foundation");
      await expect(footer).toContainText(BRAND_UNDERTAKING);
      await expect(footer).toContainText(PHONE);
      await expect(footer).toContainText(EMAIL);
      await expect(footer.locator('a[href^="tel:"]')).toHaveAttribute("href", "tel:+233257278400");
      await expect(footer.locator('a[href^="mailto:"]')).toHaveAttribute("href", `mailto:${EMAIL}`);

      // Scenery is decorative artwork only (rasterised from original vector scenes):
      // no photos, no human imagery files, no inline SVG scenery in the markup.
      const scenery = page.locator("img.scenery");
      expect(await scenery.count()).toBeGreaterThan(0);
      const total = await scenery.count();
      for (let i = 0; i < total; i++) {
        await expect(scenery.nth(i)).toHaveAttribute("aria-hidden", "true");
        await expect(scenery.nth(i)).toHaveAttribute("alt", "");
        await expect(scenery.nth(i)).toHaveAttribute("srcset", /\/scenery\/[a-z-]+-800\.webp 800w, \/scenery\/[a-z-]+-1600\.webp 1600w/);
      }
      await expect(page.locator("svg.scenery")).toHaveCount(0);
      await expect(page.locator('img[src*="hero-portrait"]')).toHaveCount(0);
      await expect(page.locator('img[src^="/images/"]')).toHaveCount(0);
      await expect(page.locator('img[src$=".svg"]')).toHaveCount(0);

      // No kicker eyebrows, no price figures.
      await expect(page.locator(".eyebrow")).toHaveCount(0);
      const bodyText = await page.locator("body").innerText();
      expect(bodyText, "no currency symbols or amounts").not.toMatch(/[$€£₵₦]|\b(XOF|FCFA|USD|EUR|GBP)\b/);

      // Heroes must be visible at rest: no reveal animation on above-the-fold content.
      await expect(page.locator(".home-hero .reveal, .page-hero .reveal")).toHaveCount(0);

      // Verse prominence
      if (p.verseBanner) {
        const banner = page.locator(".verse-banner").first();
        await expect(banner).toBeVisible();
        await expect(banner).toContainText("For there is hope of a tree");
        await expect(banner).toContainText("Job 14:7");
        await expect(banner).toContainText("King James Version");
        await expect(banner.locator('a[href="/#verse"]')).toBeVisible();
        await expect(banner.locator("img.scenery")).toHaveCount(1);
      }

      expect(errors, "console/page errors").toEqual([]);
    });
  }
});

test.describe("Home: positioning, verse band and structure", () => {
  test("hero states the foundation / undertaking relationship verbatim", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    const lede = norm(await page.locator(".home-hero-lede").textContent());
    expect(lede).toContain(POSITIONING_EN);
    expect(lede).toContain("We stand beside women in distress.");
    await expect(page.locator(".home-hero-title")).toHaveText("There is hope for a tree.");
    // One primary CTA plus a verse link, nothing more.
    await expect(page.locator(".home-hero-actions a")).toHaveCount(2);
    await expect(page.locator(".home-hero-actions .btn")).toHaveCount(1);
    await expect(page.locator(".home-hero-actions .btn")).toHaveAttribute("href", "/foundation");
    await expect(page.locator(".home-hero-actions .text-link")).toHaveAttribute("href", "#verse");
    // Hero foot meta: three plain facts, no KPI strip.
    await expect(page.locator(".home-hero-foot p")).toHaveCount(3);
    await expect(page.locator(".home-hero-foot")).toContainText("Charity foundation");
    await expect(page.locator(".home-hero-foot")).toContainText("One of its project undertakings");
    await expect(page.locator(".home-hero-foot")).toContainText("Lomé, Togo · January 2027");
  });

  test("Job 14:7-9 verse band carries the complete KJV text, citation and version", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    const band = page.locator("#verse.verse-band");
    await expect(band).toBeVisible();
    const quote = norm(await band.locator(".verse-band-quote").textContent());
    expect(quote.startsWith(KJV_START)).toBe(true);
    expect(quote.endsWith(KJV_END)).toBe(true);
    expect(quote).toContain("Though the root thereof wax old in the earth");
    await expect(band.locator(".verse-band-ref")).toHaveText("Job 14:7–9");
    await expect(band.locator(".verse-band-version")).toHaveText("King James Version");
    await expect(band.locator("img.scenery")).toHaveCount(1);
    // Not gated behind a reveal animation: readable as soon as it is in view.
    await expect(band.locator(".reveal")).toHaveCount(0);
    // The hero's verse link jumps to it and clears the fixed nav.
    await page.locator(".home-hero-actions .text-link").click();
    await page.waitForTimeout(500);
    expect(page.url()).toContain("#verse");
    const top = await band.evaluate((el) => el.getBoundingClientRect().top);
    const navH = await page.locator("header.nav").evaluate((el) => el.getBoundingClientRect().height);
    expect(top).toBeGreaterThanOrEqual(navH - 2);
    expect(top).toBeLessThan(navH + 80);
  });

  test("section order follows the foundation-first narrative", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    const order = await page.evaluate(() => {
      const selectors = [".home-hero", "#verse", "#foundation", "#structure", "#need", "#who-we-help", "#how-we-help", ".pilot-teaser", "#get-involved"];
      return selectors.map((sel) => {
        const el = document.querySelector(sel);
        return { sel, top: el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : -1 };
      });
    });
    for (const item of order) expect(item.top, `${item.sel} exists`).toBeGreaterThanOrEqual(0);
    for (let i = 1; i < order.length; i++) {
      expect(order[i].top, `${order[i].sel} comes after ${order[i - 1].sel}`).toBeGreaterThan(order[i - 1].top);
    }
  });

  test("structure map names foundation, undertaking and pilot in order", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    const map = page.locator("#structure .structure-map");
    await expect(map).toBeVisible();
    const tiers = map.locator(".structure-tier");
    await expect(tiers).toHaveCount(3);
    await expect(tiers.nth(0)).toContainText("The charity foundation");
    await expect(tiers.nth(0)).toContainText(BRAND_FOUNDATION);
    await expect(tiers.nth(1)).toContainText("A project undertaking");
    await expect(tiers.nth(1)).toContainText(BRAND_UNDERTAKING);
    await expect(tiers.nth(2)).toContainText("Its first pilot");
    await expect(tiers.nth(2)).toContainText("Lomé, Togo · January 2027");
    await expect(tiers.nth(0).locator("a")).toHaveAttribute("href", "/foundation");
    await expect(tiers.nth(1).locator("a")).toHaveAttribute("href", "/undertakings");
    await expect(tiers.nth(2).locator("a")).toHaveAttribute("href", "/pilot");
  });

  test("foundation section and pilot teaser show the right content and scenery", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    await revealAll(page);
    const foundation = page.locator("#foundation");
    await expect(foundation.locator(".positioning-statement")).toContainText(POSITIONING_EN);
    await expect(foundation.locator(".value-list li")).toHaveCount(4);
    await expect(foundation).toContainText("Our mission");
    await expect(foundation).toContainText("Our vision");
    await expect(foundation.locator(".mission-values")).toBeVisible();

    const teaser = page.locator(".pilot-teaser");
    await expect(teaser.locator(".pilot-scene-frame img.scenery")).toHaveCount(1);
    await expect(teaser.locator(".mini-facts div")).toHaveCount(4);
    await expect(teaser).toContainText("four women, beginning in January 2027, with six months");
    await expect(teaser.locator('a[href="/pilot"]')).toBeVisible();
  });

  test("who we help covers the four situations by icon and name", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    await revealAll(page);
    const criteria = page.locator("#who-we-help .criterion");
    await expect(criteria).toHaveCount(4);
    const text = norm(await page.locator("#who-we-help").innerText());
    for (const phrase of ["Struggling single mothers", "Depression and mental-health struggles", "Women facing abuse or violence", "Isolated and without support"]) {
      expect(text).toContain(phrase);
    }
    await expect(page.locator("#how-we-help .step")).toHaveCount(4);
    await expect(page.locator("#get-involved .involve")).toHaveCount(3);
    await expect(page.locator("#get-involved .involve-link")).toHaveCount(3);
  });
});

test.describe("Foundation and Undertakings pages", () => {
  test("/foundation explains what a foundation is for, its mission, values, faith and rules", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/foundation", { waitUntil: "load" });
    await revealAll(page);
    await expect(page.locator(".page-hero-lede").first()).toHaveText(POSITIONING_EN);
    await expect(page.locator(".page-hero-meta p")).toHaveCount(2);
    await expect(page.locator(".pillars-grid .pillar")).toHaveCount(3);
    await expect(page.locator(".rules-grid .rule")).toHaveCount(4);
    await expect(page.locator(".value-list li")).toHaveCount(4);
    await expect(page.locator(".faith-section")).toContainText("cut-down tree");
    await expect(page.locator(".faith-section")).toContainText("women of any faith or none");
    await expect(page.locator(".verse-banner")).toBeVisible();
    await expect(page.locator(".verse-banner")).toContainText("Job 14:7");
    // CTA at the foot of the page leads to the undertaking.
    await expect(page.locator("main a[href='/undertakings']").first()).toBeVisible();
  });

  test("/undertakings frames Hope as one undertaking under the foundation and is honest about the future", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/undertakings", { waitUntil: "load" });
    await revealAll(page);
    const hero = page.locator(".page-hero");
    await expect(hero).toContainText("Euleebene Global Outreach is a charity foundation.");
    await expect(hero).toContainText("Its current undertaking is Hope For The Depressed Woman Projects");
    await expect(hero).toContainText("Lomé, Togo");

    // In-page structure map points at the undertaking below, not back to this page.
    const map = page.locator("#structure .structure-map");
    await expect(map.locator(".structure-tier")).toHaveCount(3);
    await expect(map.locator(".structure-tier").nth(1).locator("a")).toHaveAttribute("href", "#hope");
    await expect(map.locator(".structure-tier").nth(1).locator("a")).toContainText("Read about the undertaking");

    const hope = page.locator("#hope");
    await expect(hope.locator(".criterion")).toHaveCount(4);
    await expect(hope.locator(".step")).toHaveCount(4);
    await expect(hope.locator(".hope-pilot")).toContainText("Four women");
    await expect(hope.locator(".hope-pilot")).toContainText("six months");
    await expect(hope.locator(".hope-pilot a[href='/pilot']")).toBeVisible();
    await expect(hope.locator(".hope-pilot a[href='/give']")).toBeVisible();

    const future = page.locator("#future");
    await expect(future).toContainText("No further undertaking is announced today.");
    await expect(future.locator(".future-point")).toHaveCount(3);
    await expect(future.locator("a[href='/partner']")).toBeVisible();
    await expect(page.locator(".verse-banner")).toBeVisible();
  });

  test("/pilot and /get-involved repeat the relationship in their hero meta", async ({ page }) => {
    await page.goto("/pilot", { waitUntil: "load" });
    await expect(page.locator(".page-hero-meta")).toContainText("Charity foundation");
    await expect(page.locator(".page-hero-meta")).toContainText(BRAND_FOUNDATION);
    await expect(page.locator(".page-hero-meta")).toContainText("Project undertaking");
    await expect(page.locator(".page-hero-meta")).toContainText(BRAND_UNDERTAKING);
    await expect(page.locator(".crumbs")).toContainText("Undertakings");
    await expect(page.locator(".verse-banner")).toBeVisible();

    await page.goto("/get-involved", { waitUntil: "load" });
    await expect(page.locator(".page-hero-lede")).toContainText("Euleebene Global Outreach, a charity foundation");
    await expect(page.locator(".page-hero-lede")).toContainText(BRAND_UNDERTAKING);
    const links = page.locator("main a[href]");
    const hrefs = await links.evaluateAll((els) => els.map((e) => e.getAttribute("href")));
    for (const target of ["/give", "/volunteer", "/partner"]) expect(hrefs).toContain(target);
    await expect(page.locator(".verse-banner")).toBeVisible();
  });

  test("404 page is branded, scenic and returns home", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist", { waitUntil: "load" });
    expect(res?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText("This page has not taken root.");
    await expect(page.locator(".notfound img.scenery")).toHaveCount(1);
    await expect(page.locator('.notfound a[href="/"]')).toBeVisible();
    await expect(page).toHaveTitle(new RegExp(BRAND_FOUNDATION, "i"));
  });
});

test.describe("Language toggle (EN / FR)", () => {
  test("French switches copy, verse, attribution and document language, and persists", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    await page.evaluate(() => localStorage.removeItem("eow-lang"));
    await page.reload({ waitUntil: "load" });
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    await page.locator("header.nav .lang-btn", { hasText: "FR" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.locator("header.nav")).toContainText("Fondation");
    await expect(page.locator("header.nav")).toContainText("Projets");
    await expect(page.locator("header.nav")).toContainText("Le pilote");
    await expect(page.locator("header.nav")).toContainText("S’impliquer");
    await expect(page.locator("header.nav .nav-cta")).toHaveText("Donner");
    await expect(page.locator(".home-hero-title")).toHaveText("Il y a de l’espérance pour un arbre.");
    const lede = norm(await page.locator(".home-hero-lede").textContent());
    expect(lede).toContain(POSITIONING_FR);
    await expect(page.locator(".home-hero-foot")).toContainText("Fondation caritative");
    await expect(page.locator(".home-hero-foot")).toContainText("L’un de ses projets");
    await expect(page.locator(".home-hero-foot")).toContainText("Lomé, Togo · Janvier 2027");

    // Verse in Louis Segond 1910
    const quote = norm(await page.locator("#verse .verse-band-quote").textContent());
    expect(quote.startsWith(LSG_START)).toBe(true);
    expect(quote.endsWith(LSG_END)).toBe(true);
    await expect(page.locator("#verse .verse-band-version")).toHaveText("Louis Segond 1910");
    await expect(page.locator(".footer")).toContainText("fondation caritative");
    expect(await page.evaluate(() => localStorage.getItem("eow-lang"))).toBe("fr");
    await expect(page).toHaveTitle(/fondation caritative/i);

    // Survives reload and applies to interior pages.
    await page.reload({ waitUntil: "load" });
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.locator(".home-hero-title")).toContainText("espérance");
    await page.goto("/undertakings", { waitUntil: "load" });
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.locator(".page-hero")).toContainText("Euleebene Global Outreach est une fondation caritative.");
    await expect(page.locator(".verse-banner")).toContainText("Louis Segond 1910");

    // And back to English.
    await page.locator("header.nav .lang-btn", { hasText: "EN" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("header.nav")).toContainText("Foundation");
    await expect(page.locator(".verse-banner")).toContainText("King James Version");
  });

  test("French home hero keeps its headline on two clean lines across desktop and phone widths", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    await page.evaluate(() => localStorage.setItem("eow-lang", "fr"));
    for (const width of [1440, 1280, 1024, 768, 430, 390, 360, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.reload({ waitUntil: "load" });
      await expect(page.locator("html")).toHaveAttribute("lang", "fr");
      await page.evaluate(() => document.fonts && document.fonts.ready);
      const lines = await page.evaluate(() => {
        const el = document.querySelector(".home-hero-title .line");
        if (!el) return 0;
        const range = document.createRange();
        range.selectNodeContents(el);
        return new Set(Array.from(range.getClientRects()).filter((r) => r.width > 1).map((r) => Math.round(r.top))).size;
      });
      expect(lines, `first line wraps at ${width}px`).toBe(1);
    }
  });
});

test.describe("Mobile menu: keyboard and focus", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("opens with keyboard, traps Tab, closes on Escape and returns focus", async ({ page }) => {
    await page.goto("/foundation", { waitUntil: "load" });
    const burger = page.locator("button.burger");
    const menu = page.locator("#mobile-menu");
    await expect(burger).toBeVisible();
    await expect(burger).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toHaveAttribute("aria-hidden", "true");

    await burger.focus();
    await page.keyboard.press("Enter");
    await expect(burger).toHaveAttribute("aria-expanded", "true");
    await expect(menu).toHaveAttribute("aria-hidden", "false");
    await expect(page.locator("html")).toHaveCSS("overflow", "hidden");

    // Focus lands inside the menu.
    await expect.poll(() => page.evaluate(() => document.activeElement?.closest("#mobile-menu") !== null)).toBe(true);

    // Reading order: four primary links, Donate, then EN and FR.
    // Visible labels only (the language buttons carry screen-reader-only full names).
    const focusables = await menu.locator("a[href], button:not([disabled])").evaluateAll((els) =>
      els.map((e) => {
        const visible = Array.from(e.childNodes)
          .filter((n) => !(n.nodeType === 1 && (n as HTMLElement).classList.contains("sr-only")))
          .map((n) => n.textContent || "")
          .join("")
          .replace(/\s+/g, " ")
          .trim();
        return visible;
      })
    );
    expect(focusables.slice(0, 5)).toEqual(["Foundation", "Undertakings", "The pilot", "Get involved", "Donate"]);
    expect(focusables.slice(5)).toEqual(["EN", "FR"]);
    // The language buttons keep full names for assistive technology.
    await expect(menu.locator(".lang-btn").first()).toHaveAccessibleName("English");
    await expect(menu.locator(".lang-btn").nth(1)).toHaveAccessibleName("Français");

    // Tab forward through everything: focus never escapes the menu, and wraps to the first item.
    const count = focusables.length;
    for (let i = 0; i < count; i++) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(() => document.activeElement?.closest("#mobile-menu") !== null);
      expect(inside, `focus stays in menu after Tab ${i + 1}`).toBe(true);
    }
    const wrapped = await page.evaluate(() => (document.activeElement?.textContent || "").trim());
    expect(wrapped).toBe("Foundation");

    // Shift+Tab wraps backwards to the last item.
    await page.keyboard.press("Shift+Tab");
    const last = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      const visible = el
        ? Array.from(el.childNodes)
            .filter((n) => !(n.nodeType === 1 && (n as HTMLElement).classList.contains("sr-only")))
            .map((n) => n.textContent || "")
            .join("")
            .trim()
        : "";
      return { text: visible, inMenu: el?.closest("#mobile-menu") !== null };
    });
    expect(last.inMenu).toBe(true);
    expect(last.text).toBe("FR");

    // Escape closes and returns focus to the trigger.
    await page.keyboard.press("Escape");
    await expect(burger).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toHaveAttribute("aria-hidden", "true");
    await expect.poll(() => page.evaluate(() => document.activeElement?.classList.contains("burger"))).toBe(true);
    await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
  });

  test("clicking a menu link navigates and closes the menu; language can be switched in the menu", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    const burger = page.locator("button.burger");
    await burger.click();
    await expect(burger).toHaveAttribute("aria-expanded", "true");
    await page.locator("#mobile-menu").getByRole("link", { name: "Undertakings" }).click();
    await expect(page).toHaveURL(/\/undertakings$/);
    await expect(page.locator("button.burger")).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("h1")).toContainText("The work the foundation carries.");

    // Switch to French from inside the mobile menu.
    await page.locator("button.burger").click();
    await page.locator("#mobile-menu .lang-btn", { hasText: "FR" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.locator("#mobile-menu")).toContainText("Projets");
    await expect(page.locator("#mobile-menu")).toContainText("Le pilote");
    await expect(page.locator("#mobile-menu")).toContainText("Une fondation caritative. Hope For The Depressed Woman Projects est l’un de ses projets.");
    await expect(page.locator("#mobile-menu")).toContainText("Donner");
    await page.keyboard.press("Escape");
    await expect(page.locator("button.burger")).toHaveAttribute("aria-expanded", "false");
  });

  test("menu button exposes a 44px touch target and an accessible name", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    const burger = page.locator("button.burger");
    const box = await burger.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
    await expect(burger).toHaveAttribute("aria-label", "Open menu");
    await expect(burger).toHaveAttribute("aria-controls", "mobile-menu");
  });
});

test.describe("Keyboard and focus basics", () => {
  test("skip link is the first tab stop, becomes visible and moves focus to main", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    await page.keyboard.press("Tab");
    const first = page.locator("a.skip-link");
    await expect(first).toBeFocused();
    const box = await first.boundingBox();
    expect(box!.width).toBeGreaterThan(40);
    expect(box!.y).toBeGreaterThanOrEqual(0);
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
    await expect(page.locator("main#main")).toBeVisible();
  });

  test("keyboard focus shows a visible outline on nav links and buttons", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    await page.locator("header.nav .brand").focus();
    // Use keyboard to trigger :focus-visible heuristics.
    await page.keyboard.press("Tab");
    const outline = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      const cs = getComputedStyle(el);
      return { tag: el.tagName, text: (el.textContent || "").trim().slice(0, 30), style: cs.outlineStyle, width: parseFloat(cs.outlineWidth), color: cs.outlineColor };
    });
    expect(outline.tag).toBe("A");
    expect(outline.style).not.toBe("none");
    expect(outline.width).toBeGreaterThanOrEqual(2);
  });

  test("reduced-motion preference keeps content visible without reveal animation", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/", { waitUntil: "load" });
    const state = await page.evaluate(() => ({
      ready: document.documentElement.classList.contains("reveal-ready"),
      hiddenReveals: Array.from(document.querySelectorAll(".reveal")).filter((el) => {
        const cs = getComputedStyle(el);
        return parseFloat(cs.opacity) < 0.99 && el.getBoundingClientRect().top < window.innerHeight;
      }).length,
    }));
    expect(state.ready).toBe(false);
    expect(state.hiddenReveals).toBe(0);
    // Below-the-fold sections are also readable without scrolling.
    const mission = await page.locator(".mission-values").evaluate((el) => parseFloat(getComputedStyle(el).opacity));
    expect(mission).toBe(1);
    await ctx.close();
  });
});
