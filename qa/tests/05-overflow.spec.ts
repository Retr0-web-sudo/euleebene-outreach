import { test, expect, type Page } from "@playwright/test";
import { PUBLIC_PAGES, revealAll } from "./helpers";

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 1024, height: 768 },
  { width: 900, height: 800 },
  { width: 768, height: 1024 },
  { width: 600, height: 800 },
  { width: 430, height: 932 },
  { width: 390, height: 844 },
  { width: 360, height: 740 },
  { width: 320, height: 640 },
];

const ROUTES = [...PUBLIC_PAGES.map((p) => p.path), "/this-page-does-not-exist"];

async function overflowReport(page: Page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    const vw = doc.clientWidth;
    const scrollW = Math.max(doc.scrollWidth, document.body.scrollWidth);
    const offenders: string[] = [];
    if (scrollW > vw + 1) {
      const walker = document.querySelectorAll<HTMLElement>("body *");
      for (const el of Array.from(walker)) {
        const cs = getComputedStyle(el);
        if (cs.position === "fixed" || cs.display === "none" || cs.visibility === "hidden") continue;
        // Skip elements inside a deliberately clipping ancestor.
        let clipped = false;
        for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
          const pcs = getComputedStyle(p);
          if (/(hidden|clip|auto|scroll)/.test(pcs.overflowX)) {
            clipped = true;
            break;
          }
        }
        if (clipped) continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.right > vw + 1 || r.left < -1) {
          offenders.push(
            `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}${el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : ""} [${Math.round(r.left)}..${Math.round(r.right)}]`
          );
          if (offenders.length >= 6) break;
        }
      }
    }
    // Any visible focusable control that is unreachable because it sits outside the viewport horizontally.
    return { vw, scrollW, overflow: scrollW - vw, offenders };
  });
}

test.describe("Responsive layout: no horizontal overflow at any width", () => {
  test.setTimeout(180_000);
  for (const vp of VIEWPORTS) {
    test(`all routes fit ${vp.width}x${vp.height} without sideways scrolling`, async ({ page }) => {
      await page.setViewportSize(vp);
      for (const route of ROUTES) {
        await page.goto(route, { waitUntil: "load" });
        await page.evaluate(() => document.fonts && document.fonts.ready);
        await revealAll(page);
        const report = await overflowReport(page);
        expect(report.overflow, `${route} at ${vp.width}px overflows by ${report.overflow}px: ${report.offenders.join(" | ")}`).toBeLessThanOrEqual(1);
      }
    });
  }

  test("French pages and open mobile menu fit 390px and 320px", async ({ page }) => {
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/", { waitUntil: "load" });
      await page.evaluate(() => localStorage.setItem("eow-lang", "fr"));
      for (const route of ["/", "/foundation", "/undertakings", "/pilot", "/get-involved", "/give", "/volunteer", "/partner"]) {
        await page.goto(route, { waitUntil: "load" });
        await expect(page.locator("html")).toHaveAttribute("lang", "fr");
        await revealAll(page);
        const report = await overflowReport(page);
        expect(report.overflow, `FR ${route} at ${width}px: ${report.offenders.join(" | ")}`).toBeLessThanOrEqual(1);
      }
      await page.goto("/", { waitUntil: "load" });
      await page.locator("button.burger").click();
      await expect(page.locator("#mobile-menu")).toHaveAttribute("aria-hidden", "false");
      const menuReport = await overflowReport(page);
      expect(menuReport.overflow, `open menu at ${width}px: ${menuReport.offenders.join(" | ")}`).toBeLessThanOrEqual(1);
      // Every primary link in the open menu is fully inside the viewport.
      const clipped = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        return Array.from(document.querySelectorAll<HTMLElement>("#mobile-menu a, #mobile-menu button"))
          .filter((el) => {
            const r = el.getBoundingClientRect();
            return r.width > 0 && (r.left < -1 || r.right > vw + 1);
          })
          .map((el) => (el.textContent || "").trim().slice(0, 24));
      });
      expect(clipped, `menu items cut off at ${width}px`).toEqual([]);
    }
  });
});

test.describe("Touch targets and legibility", () => {
  test("interactive controls meet the 44px target on phone widths", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const routes = ["/", "/foundation", "/undertakings", "/pilot", "/get-involved", "/give", "/volunteer", "/partner"];
    for (const route of routes) {
      await page.goto(route, { waitUntil: "load" });
      await revealAll(page);
      // Header controls: brand mark, menu button, skip link when focused.
      const header = await page.evaluate(() => {
        const sel = "header.nav .brand, header.nav .brand-link, header.nav button.burger, header.nav .nav-cta";
        return Array.from(document.querySelectorAll<HTMLElement>(sel))
          .filter((el) => {
            const cs = getComputedStyle(el);
            return cs.display !== "none" && cs.visibility !== "hidden";
          })
          .map((el) => {
            const r = el.getBoundingClientRect();
            return { name: (el.textContent || el.getAttribute("aria-label") || el.tagName).trim().slice(0, 24), w: Math.round(r.width), h: Math.round(r.height) };
          });
      });
      for (const item of header) {
        expect(item.h, `${route}: header control "${item.name}" is ${item.w}x${item.h}`).toBeGreaterThanOrEqual(44);
      }
      // Inline primary buttons on the page.
      const smallButtons = await page.evaluate(() => {
        const out: string[] = [];
        for (const el of Array.from(document.querySelectorAll<HTMLElement>("main a.btn, main button.btn, main button[type=submit], footer a.btn"))) {
          const cs = getComputedStyle(el);
          if (cs.display === "none" || cs.visibility === "hidden") continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.height < 43.5) out.push(`${(el.textContent || "").trim().slice(0, 30)} (${Math.round(r.width)}x${Math.round(r.height)})`);
        }
        return out;
      });
      expect(smallButtons, `${route}: buttons under 44px tall`).toEqual([]);
    }
  });

  test("body copy stays at or above 16px on phones and never clips form fields", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/give", { waitUntil: "load" });
    await revealAll(page);
    const tiny = await page.evaluate(() => {
      const out: string[] = [];
      const seen = new Set<string>();
      // Form controls and body paragraphs must stay comfortably legible on a phone.
      // Small helper notes, bilingual labels and citations are allowed to be 14px.
      const ALLOWED_14 = ["methods-note", "field-hint", "form-privacy", "verse-banner-cite"];
      for (const el of Array.from(document.querySelectorAll<HTMLElement>("main p, main li, main label, main input, main select, main textarea, main h2, main h3"))) {
        if (!(el.textContent || el.getAttribute("placeholder") || "").trim()) continue;
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden") continue;
        const fs = parseFloat(cs.fontSize);
        const cls = String(el.className || "");
        const isField = el.matches("input, select, textarea");
        const isLabel = el.tagName === "LABEL";
        const min = isField
          ? el.closest(".hp")
            ? 0 // honeypot: visually hidden from people and assistive tech by design
            : 16
          : isLabel || ALLOWED_14.some((c) => cls.includes(c))
            ? 13.5
            : 15.5;
        if (fs < min - 0.01) {
          const key = `${el.tagName}.${cls.split(" ")[0]}:${fs}`;
          if (!seen.has(key)) {
            seen.add(key);
            out.push(`${key} "${(el.textContent || "").trim().slice(0, 28)}" (min ${min})`);
          }
        }
      }
      return out;
    });
    expect(tiny, "text below the legibility floor").toEqual([]);

    const clippedFields = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      return Array.from(document.querySelectorAll<HTMLElement>("form.site-form input, form.site-form select, form.site-form textarea"))
        .filter((el) => {
          // The honeypot lives off-screen by design (#hp-website inside .hp).
          if (el.closest(".hp")) return false;
          const r = el.getBoundingClientRect();
          return r.width > 0 && (r.right > vw + 1 || r.left < -1);
        })
        .map((el) => el.id || el.name);
    });
    expect(clippedFields).toEqual([]);
  });
});
