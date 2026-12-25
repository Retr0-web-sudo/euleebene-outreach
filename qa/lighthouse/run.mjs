#!/usr/bin/env node
/**
 * Lighthouse runner for the Euleebene Global Outreach site.
 *
 *   node lighthouse/run.mjs                       # local run, mobile + desktop
 *   node lighthouse/run.mjs --preset=mobile       # one preset
 *   node lighthouse/run.mjs --routes=/ --preset=mobile --label=probe
 *   node lighthouse/run.mjs --base=https://website-lake-three-51.vercel.app --label=production
 *
 * Writes HTML + JSON reports to qa/lighthouse/reports/<label>/ and a
 * machine-readable summary to qa/lighthouse/reports/<label>/summary.json
 * plus summary.md. Exit code is non-zero if any category drops below the
 * thresholds below, so it can be used in CI.
 *
 * Mobile scores are sensitive to host CPU load when Lighthouse simulates a
 * slow phone, so a route that misses a threshold is retried (default: up to
 * 3 attempts in total). Every attempt is kept on disk as
 * `<name>-attemptN.json/html` and listed in summary.json; the best attempt is
 * the one reported in the table.
 *
 * Private admin routes (`/admin`, `/admin/*`) send `robots: noindex, nofollow`
 * on purpose, so Lighthouse's SEO category (its `is-crawlable` audit) does not
 * apply there. SEO is reported for information but exempt from the threshold;
 * performance, accessibility and best practices still apply.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.join(here, "..", "package.json"));
const lighthouse = (await import("lighthouse")).default;
const chromeLauncher = require("chrome-launcher");

function arg(name, fallback) {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
}

const BASE = (arg("base", process.env.BASE_URL || "http://127.0.0.1:3000")).replace(/\/$/, "");
const LABEL = arg("label", /^https?:\/\/(127\.0\.0\.1|localhost)/.test(BASE) ? "local" : "production");
const PRESETS = arg("presets", arg("preset", "mobile,desktop")).split(",").map((s) => s.trim()).filter(Boolean);
const ROUTES = arg("routes", "/,/foundation,/undertakings,/pilot,/get-involved,/give,/volunteer,/partner,/admin/login")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const ATTEMPTS = Math.max(1, Number(arg("attempts", 3)) || 3);

const THRESHOLDS = {
  performance: Number(arg("min-performance", 80)),
  accessibility: Number(arg("min-accessibility", 95)),
  "best-practices": Number(arg("min-best-practices", 95)),
  seo: Number(arg("min-seo", 95)),
};

const isPrivateRoute = (route) => route === "/admin" || route.startsWith("/admin/");

const OUT = path.join(here, "reports", LABEL);
fs.mkdirSync(OUT, { recursive: true });

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);
const chromePath = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!chromePath) {
  console.error("No Chrome/Edge binary found. Set CHROME_PATH.");
  process.exit(2);
}

const slug = (route) => (route === "/" ? "home" : route.replace(/^\/+/, "").replace(/[^a-z0-9]+/gi, "-"));

const chrome = await chromeLauncher.launch({
  chromePath,
  chromeFlags: ["--headless=new", "--no-first-run", "--disable-extensions", "--hide-scrollbars"],
  logLevel: "error",
});

const summary = {
  baseUrl: BASE,
  label: LABEL,
  ranAt: new Date().toISOString(),
  chrome: chromePath,
  thresholds: THRESHOLDS,
  attemptsAllowed: ATTEMPTS,
  results: [],
};
let failed = false;

function inspect(lhr, privateRoute) {
  const scores = {};
  for (const [key, cat] of Object.entries(lhr.categories)) {
    scores[key] = Math.round((cat.score ?? 0) * 100);
  }
  const audits = lhr.audits;
  const metrics = {
    lcp: audits["largest-contentful-paint"]?.displayValue,
    fcp: audits["first-contentful-paint"]?.displayValue,
    tbt: audits["total-blocking-time"]?.displayValue,
    cls: audits["cumulative-layout-shift"]?.displayValue,
    si: audits["speed-index"]?.displayValue,
  };
  const exempt = privateRoute ? ["seo"] : [];
  const activeThresholds = Object.fromEntries(Object.entries(THRESHOLDS).filter(([k]) => !exempt.includes(k)));
  const failedCategories = Object.entries(activeThresholds)
    .filter(([k, min]) => (scores[k] ?? 0) < min)
    .map(([k]) => k);
  const offenders = Object.values(audits)
    .filter(
      (a) =>
        a &&
        a.score !== null &&
        a.score < 0.9 &&
        ["accessibility", "best-practices", "seo"].some((c) =>
          (lhr.categories[c]?.auditRefs || []).some((r) => r.id === a.id && r.weight > 0)
        ) &&
        a.details
    )
    .map((a) => a.id);
  return { scores, metrics, failedCategories, exempt, offenders: offenders.slice(0, 8) };
}

function better(a, b) {
  // Fewer failed categories wins; on a tie, the higher lowest active score wins; then total score.
  if (a.attempt.failedCategories.length !== b.attempt.failedCategories.length) {
    return a.attempt.failedCategories.length < b.attempt.failedCategories.length;
  }
  const low = (r) => Math.min(...Object.entries(r.attempt.scores).filter(([k]) => !r.attempt.exempt.includes(k)).map(([, v]) => v));
  if (low(a) !== low(b)) return low(a) > low(b);
  const total = (r) => Object.values(r.attempt.scores).reduce((x, y) => x + y, 0);
  return total(a) > total(b);
}

try {
  for (const preset of PRESETS) {
    const isDesktop = preset === "desktop";
    const settings = {
      output: "json",
      logLevel: "error",
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
      formFactor: isDesktop ? "desktop" : "mobile",
      screenEmulation: isDesktop
        ? { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }
        : { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false },
      throttlingMethod: "simulate",
      throttling: isDesktop
        ? { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1, requestLatencyMs: 0, downloadThroughputKbps: 0, uploadThroughputKbps: 0 }
        : { rttMs: 150, throughputKbps: 1638.4, cpuSlowdownMultiplier: 4, requestLatencyMs: 562.5, downloadThroughputKbps: 1474.56, uploadThroughputKbps: 675.84 },
    };
    for (const route of ROUTES) {
      const url = BASE + route;
      const name = `${slug(route)}-${preset}`;
      const privateRoute = isPrivateRoute(route);
      const runs = [];
      for (let attemptNo = 1; attemptNo <= ATTEMPTS; attemptNo += 1) {
        let runnerResult;
        try {
          runnerResult = await lighthouse(
            url,
            { port: chrome.port, output: ["json", "html"], logLevel: "error", onlyCategories: settings.onlyCategories },
            {
              extends: "lighthouse:default",
              settings: { ...settings, output: ["json", "html"] },
            }
          );
        } catch (err) {
          console.error(`✗ ${route} [${preset}] attempt ${attemptNo} failed: ${err?.message || err}`);
          runs.push({ attempt: { error: String(err?.message || err) } });
          break;
        }
        if (!runnerResult) {
          runs.push({ attempt: { error: "no result returned" } });
          break;
        }
        const [json, html] = runnerResult.report;
        const suffix = attemptNo === 1 ? "" : `-attempt${attemptNo}`;
        fs.writeFileSync(path.join(OUT, `${name}${suffix}.json`), json);
        fs.writeFileSync(path.join(OUT, `${name}${suffix}.html`), html);
        const attempt = inspect(runnerResult.lhr, privateRoute);
        runs.push({ attempt });
        if (attempt.failedCategories.length === 0) break;
      }
      if (runs.length === 0 || runs.every((r) => r.attempt.error)) {
        const message = runs[0]?.attempt.error || "no result";
        console.error(`✗ ${preset.padEnd(7)} ${route.padEnd(16)} failed: ${message}`);
        summary.results.push({ route, preset, error: message });
        failed = true;
        continue;
      }
      const usable = runs.filter((r) => !r.attempt.error);
      const best = usable.reduce((acc, cur) => (better(cur, acc) ? cur : acc));
      const { scores, metrics, failedCategories, exempt, offenders } = best.attempt;
      if (failedCategories.length) failed = true;
      const attemptLog = usable.map((r) => ({
        scores: r.attempt.scores,
        metrics: r.attempt.metrics,
        failedCategories: r.attempt.failedCategories,
      }));
      summary.results.push({
        route,
        preset,
        scores,
        metrics,
        failedCategories,
        exempt,
        attempts: usable.length,
        attemptLog,
        notableAudits: offenders,
      });
      const pretty = `perf ${scores.performance} · a11y ${scores.accessibility} · bp ${scores["best-practices"]} · seo ${scores.seo}${privateRoute ? " (private, SEO exempt)" : ""}`;
      const tries = usable.length > 1 ? ` [attempt ${usable.length}/${ATTEMPTS}]` : "";
      console.log(
        `${failedCategories.length ? "✗" : "✓"} ${preset.padEnd(7)} ${route.padEnd(16)} ${pretty}  (LCP ${metrics.lcp}, CLS ${metrics.cls}, TBT ${metrics.tbt})${tries}`
      );
      if (usable.length > 1) {
        console.log(`           attempts: ${attemptLog.map((a, i) => `#${i + 1} perf ${a.scores.performance}/a11y ${a.scores.accessibility}/bp ${a.scores["best-practices"]} (TBT ${a.metrics.tbt})`).join(", ")}`);
      }
      if (offenders.length) console.log(`           needs a look: ${offenders.join(", ")}`);
    }
  }
} finally {
  await chrome.kill();
}

summary.failed = failed;
fs.writeFileSync(path.join(OUT, "summary.json"), JSON.stringify(summary, null, 2));

// Markdown summary for the QA notes / README.
const lines = [];
lines.push(`Base URL: ${summary.baseUrl}  `);
lines.push(`Run at: ${summary.ranAt}  `);
lines.push(`Thresholds: performance ${summary.thresholds.performance}, accessibility ${summary.thresholds.accessibility}, best practices ${summary.thresholds["best-practices"]}, SEO ${summary.thresholds.seo}.  `);
lines.push(`Routes that miss a threshold are retried up to ${summary.attemptsAllowed} attempts (host CPU load makes single mobile runs noisy); every attempt is in summary.json and the best attempt is reported here.`);
lines.push("");
lines.push(`Private admin routes (\`/admin/*\`) carry \`noindex, nofollow\` by design, so the SEO category is reported but exempt from the threshold there.`);
lines.push("");
lines.push(`| Page | Preset | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Attempts | Note |`);
lines.push(`| --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | ---: | --- |`);
for (const r of summary.results) {
  if (r.error) {
    lines.push(`| ${r.route} | ${r.preset} | error | | | | | | | | ${r.error} |`);
    continue;
  }
  const note = r.exempt?.length ? `private; ${r.exempt.join(", ")} exempt` : "";
  lines.push(
    `| ${r.route} | ${r.preset} | ${r.scores.performance} | ${r.scores.accessibility} | ${r.scores["best-practices"]} | ${r.scores.seo} | ${r.metrics.lcp} | ${r.metrics.cls} | ${r.metrics.tbt} | ${r.attempts} | ${note} |`
  );
}
fs.writeFileSync(path.join(OUT, "summary.md"), lines.join("\n") + "\n");
console.log(`\nReports: ${OUT}`);
process.exit(failed ? 1 : 0);
