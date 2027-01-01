# Euleebene Global Outreach · charity foundation website

> **Euleebene Global Outreach is a charity foundation. Hope For The Depressed Woman Projects is one of its project undertakings.**

The website makes that structure unmistakable on every page, in English and French, and gives visitors three concrete ways to stand with women in distress: **give, volunteer or partner**. The foundation works from **Ghana and Togo (Accra and Lomé)**; the first pilot under Hope For The Depressed Woman Projects begins in **Lomé, Togo in January 2027**: four women, with six months of personal follow-up.

- Live site: https://euleebene-global-outreach.vercel.app
- Admin workspace: https://euleebene-global-outreach.vercel.app/admin (password held privately, not in this repository)
- Languages: English and French (toggle in the navigation and mobile menu, remembered in the browser)
- Editable sponsorship proposal (private, not on the website): `Euleebene-Outreach-Pilot-Proposal.docx`

## The site at a glance

| Route | Purpose |
| --- | --- |
| `/` | The foundation homepage: full-bleed dawn scenery hero stating the foundation / undertaking relationship, the complete Job 14:7–9 verse band, positioning, mission, vision and values, what a foundation is for, the structure map, faith, the rules for how an undertaking begins, a dedicated Lomé pilot section linking to `/pilot`, get involved and contact |
| `/undertakings` | Undertakings under the foundation: Hope For The Depressed Woman Projects as the first one, and an honest note that further undertakings are announced only when real, resourced and accountable |
| `/pilot` | The Lomé pilot: why small, who it is for, the six-month rhythm, the four open places, care and accountability |
| `/get-involved` | The three ways to stand with her: give, volunteer, partner |
| `/give` | What a gift makes possible, how giving works, giving methods, and a giving pledge form (no money figures) |
| `/volunteer` | Six volunteer roles (psychologist or counsellor, medical, livelihood or business mentor, legal, social work or casework, logistics) and an application form |
| `/partner` | Four partnership lanes (church, NGO, business, foundation) and an inquiry form |
| `/admin`, `/admin/login` | Private workspace: giving pledges, volunteer applications and partnership inquiries, with status updates and CSV export (noindex) |
| `/robots.txt`, `/sitemap.xml` | Crawler rules (`/admin` and `/api/` disallowed) and the seven public routes |

### What the site deliberately does not do

- **No money figures** anywhere on the site, including the giving page and the giving methods. A gift is a pledge; the team follows up with the giver using the details they leave.
- **No proposal link or file** on the site. The editable Word proposal is kept private and is intentionally excluded from this repository.
- **No human imagery.** Every illustration is original, hand-authored vector scenery: dawn savanna, path, Lomé coast, grove and still water. The vector masters live in `website/art-source/scenery/*.svg`; the site serves them as responsive WebP files in `website/public/scenery/` through `website/components/Scenery.tsx`. No stock photos, no portraits, no AI-generated people.
- **No invented facts.** No fabricated statistics, programmes or legal registration. Future undertakings and pilot phases are phrased honestly, and contact details that are not yet real stay bracketed placeholders.

## The rework (v3)

- **Foundation first, undertaking underneath.** The home hero, every interior hero meta row, the structure map and the footer all repeat that Euleebene Global Outreach is the charity foundation and Hope For The Depressed Woman Projects is one of its project undertakings. The homepage *is* the foundation (positioning, mission, vision, values, pillars, faith, rules) with a dedicated pilot section that links to the full `/pilot` page; `/undertakings` carries the work, and old `/foundation` links permanently redirect to the foundation section of the homepage.
- **The verse is prominent.** Job 14:7–9 appears in full (King James Version in English, Louis Segond 1910 in French) in a full-bleed verse band over still-water scenery directly under the home hero, and as a compact scenery banner on interior pages that links to the full passage.
- **Scenery only.** `hero-portrait.jpg` is gone (also removed from the repository). Each scene is drawn once as an original vector master in `website/art-source/scenery/`, with a calmer `-nostars` daytime variant for text-heavy bands, and served as 800w and 1600w WebP files.
- **Performance.** No SVG artwork is inlined or decoded at runtime: the hero is an eager, preloaded `srcset` image (`fetchpriority="high"`, React 19 emits the matching `<link rel="preload" as="image" imagesrcset=…>`), below-the-fold scenes lazy-load, and the browser picks the 800w file on phones. The page HTML dropped from about 106 KB to about 39 KB, and baking the scenes to WebP removed the multi-second SVG rasterisation that previously delayed first paint on throttled phones. Fonts are the only other heavy first-paint asset, and they are preloaded too.
- **Self-hosted fonts, preloaded.** Fraunces (display, normal and italic) and Source Sans 3 (body, normal and italic) are four variable latin `woff2` files in `website/public/fonts/`, declared in `website/app/styles/fonts.css` with metric-adjusted fallbacks and preloaded in `website/app/layout.tsx`. Two families only, no external font requests at runtime.
- **Solid responsiveness.** Verified with no horizontal overflow at 320, 360, 390, 430, 600, 768, 900, 1024, 1280 and 1440 px across all routes and in French, 44 px touch targets, 16 px minimum body copy on phones, mobile menu that traps focus and returns it on Escape.
- **SEO and metadata.** React 19 hoisted `PageMeta` gives every route one `<title>`, one description, Open Graph and Twitter tags in the active language, with a `· Euleebene Global Outreach` suffix. `robots.ts` and `sitemap.ts` are generated by Next.js.

## Stack

- Next.js 15.5 (App Router) and React 19, TypeScript
- Hand-written CSS design system ("night garden / first light"), split into `website/app/globals.css` and layered files in `website/app/styles/` (tokens/base, fonts, chrome, home, rework, interior, forms, admin, responsive)
- Fraunces and Source Sans 3, self-hosted (see above)
- Neon Postgres with `@neondatabase/serverless`; tables are created on first use
- Deployed on Vercel (project `euleebene-global-outreach`), source on GitHub `Retr0-web-sudo/euleebene-outreach`

## Local development

```powershell
cd website
npm install
Copy-Item .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000. Other scripts:

```powershell
npm run build       # production build
npm run start       # serve the production build
npm run typecheck   # TypeScript check
npm test            # CSV export regression checks (Node.js 24+)
```

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Neon Postgres connection string |
| `ADMIN_PASSWORD` | Yes | Password for `/admin` (use a long, unique password) |
| `SESSION_SECRET` | Recommended | Random string used to sign the admin cookie; falls back to `ADMIN_PASSWORD` if unset |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical origin for metadata, Open Graph tags and the sitemap |

All four are configured for production and preview in Vercel. `.env.local` is ignored by Git and by the deploy upload.

## Working backend

- **Giving pledges**, **volunteer applications** and **partnership inquiries** are validated on the server with Zod and stored in **Neon Postgres** (`donations`, `volunteers`, `partners`).
- Each submission receives a reference such as `EOW-G-…` (gift), `EOW-V-…` (volunteer) or `EOW-P-…` (partner).
- Public write endpoints: `POST /api/donations`, `POST /api/volunteer`, `POST /api/partner`. JSON only; malformed JSON returns 400, validation errors return 422 with field-level messages, and a hidden honeypot field named `website` silently discards bots with a fake success. A small in-memory limiter allows 8 submissions per 10 minutes per IP (best effort; serverless instances are ephemeral). Donation responses include the online giving link when `CONTACT.online` holds a real URL.
- `/admin` is protected by an HMAC-signed, HTTP-only, `SameSite=Lax` cookie valid for 12 hours (`/api/admin/login`, 10 attempts per 10 minutes; `/api/admin/logout`). The dashboard lists the latest 300 submissions per kind with tabs, a labelled status select per row (`new`, `contacted`, `received`, `screening`, `placed`, `active`, `closed` as appropriate), `PATCH /api/admin/status` for updates, `GET /api/admin/export?type=donations|volunteers|partners` for UTF-8 BOM CSV files, and sign out.
- **This is pledge intake, not a payment gateway.** No card, bank or mobile-money charge is processed. A gift is recorded as an intention and the team follows up using the contact details the giver leaves. Real payment processing needs the organisation's own provider account; once an online giving link exists, put it in `CONTACT.online` and the giving page shows it automatically.
- **Email notifications are not automatic yet.** Submissions wait in `/admin`; wire an email provider into the three API routes if instant alerts are wanted.

## Editing content

- **`website/lib/site.ts`** is the single source of truth for:
  - `CONTACT` — phone (`+233 257 278 400`) and email (`euleebeneglobaloutreach@gmail.com`) are live. **Still bracketed placeholders:** `bank`, `tmoney`, `flooz`, `intl` and `online`. Replace each bracket string with the real detail and the giving methods update themselves; copy buttons appear only for filled details.
  - `PLACES` — the four pilot places. All four are `false` ("Still open"); change an entry to `true` to mark it as supported.
  - `CRITERIA`, `PROMISES`, `VOLUNTEER_ROLES`, `PARTNER_LANES` — shared copy in English and French.
- **`website/app/(site)/**/page.tsx`** — page copy, written as English/French pairs with `t("English", "Français")`. `website/lib/i18n.tsx` holds the language provider, translations and the `PageMeta` component.
- **`website/components/Scenery.tsx`** — renders the scenery as responsive `<img>` elements (`srcset` 800w/1600w, `sizes="100vw"`, eager + high priority for heroes, lazy below the fold). The vector masters are in `website/art-source/scenery/*.svg` (1600×900, `xMaxYMid slice` framing); after editing a master, re-render it to `website/public/scenery/<name>-800.webp` and `<name>-1600.webp` (WebP quality 85 looks lossless at these sizes). Scenes are decorative (`aria-hidden`, `alt=""`) and never contain people.
- **`website/app/styles/*.css`** — design tokens and layout. Colours, spacing, radii and focus rings are CSS custom properties at the top of `globals.css`.
- **`website/components/`** — navigation, footer, verse band and banners, structure map, SVG icons, forms (`forms/`), admin dashboard (`admin/`).
- **Contact links** are generated from `CONTACT`: `tel:`, `mailto:` and WhatsApp (`wa.me`) buttons go live automatically once the phone and email pass validation.

## Quality assurance (`qa/`)

Everything is standardised and repeatable from `qa/`:

```powershell
cd qa
npm install
npx playwright install chromium   # only needed if Chrome is not already installed; the config falls back to system Chrome
npm test                          # Playwright: UI/UX, accessibility, forms, API, responsiveness, admin
node lighthouse/run.mjs           # Lighthouse against the local production server (http://127.0.0.1:3000)
node lighthouse/run.mjs --base=https://euleebene-global-outreach.vercel.app --label=production
```

`npm run test:local` runs the suite against `http://127.0.0.1:3000`; `BASE_URL` overrides the target, so the same suite runs against production. `playwright.config.ts` launches the installed Google Chrome through `executablePath` when Playwright's bundled Chromium is not present.

### Playwright suite (72 tests)

| File | What it covers |
| --- | --- |
| `tests/01-public.spec.ts` | Every public route renders with one `h1`, brand chrome, verse and contact details; the hero states the foundation / undertaking relationship verbatim; Job 14:7–9 carries the complete KJV text, citation and version; foundation-first home section order, foundation content and the dedicated pilot section; the `/foundation` redirect; `/undertakings`; 404; French toggle persistence and French hero line breaks; mobile menu keyboard, focus trap, Escape and language switch; skip link; visible focus; reduced motion |
| `tests/02-a11y.spec.ts` | axe-core WCAG 2.0/2.1/2.2 A + AA scans on every public route, French home, home at 390 px, the open mobile menu, form error states, admin login, plus best-practice checks on home and key routes |
| `tests/03-forms.spec.ts` | Giving, volunteer and partner forms: empty-submit errors and focus move, validation, French validation and success, successful submissions with `EOW-G-…`, `EOW-V-…`, `EOW-P-…` references, no password or payment fields |
| `tests/04-api.spec.ts` | API contract: malformed JSON, 422 field errors, phone-only contact, honeypot silent discard, method rejection, rate limiting, admin API refusing anonymous access, security headers, robots/sitemap, state hand-off |
| `tests/05-overflow.spec.ts` | No horizontal overflow at 320 to 1440 px across routes, French pages and the open mobile menu; 44 px touch targets; 16 px minimum copy and no clipped inputs on phones |
| `tests/06-admin.spec.ts` | Anonymous redirect, wrong password, HttpOnly session cookie, dashboard lists the submissions made through the public forms, status update survives reload, status API validation, CSV export (BOM, headers, rows, status), sign out |

Results are written to `qa/reports/` (`playwright-<label>.json`, `.log` and `-state.json`). The admin tests read `ADMIN_PASSWORD` from the environment or from the untracked `website/.env.local`, so the password is never stored in a committed file.

### Lighthouse runner

`qa/lighthouse/run.mjs` runs Lighthouse (12.8) against system Chrome, headless, and writes HTML, JSON and `summary.json` / `summary.md` to `qa/lighthouse/reports/<label>/`.

- Default routes: `/`, `/undertakings`, `/pilot`, `/get-involved`, `/give`, `/volunteer`, `/partner`, `/admin/login`.
- Default presets: `mobile,desktop` (use `--preset=mobile`, `--preset=desktop` or `--presets=…`; `--routes=/` narrows the run; `--label=` names the report folder).
- Thresholds (exit code is non-zero if any active category falls below): performance 80, accessibility 95, best practices 95, SEO 95. Override with `--min-performance=`, `--min-accessibility=`, `--min-best-practices=`, `--min-seo=`.
- **Noisy-host retries.** Simulated mobile scores react strongly to whatever else is using the machine running Lighthouse (on the shared low-end laptop used for this build, unrelated apps occasionally stalled the browser for two seconds, which alone costs a mobile route 15–30 points). A route that misses a threshold is therefore retried, up to 3 attempts in total (`--attempts=`). Every attempt is saved (`<name>.json/html`, `<name>-attempt2.json/html`, …) and listed in `summary.json`; `summary.md` reports the best attempt and how many attempts it took, so nothing is hidden.
- **Private admin routes** (`/admin`, `/admin/*`) send `robots: noindex, nofollow` on purpose, so Lighthouse's SEO category (its `is-crawlable` audit) does not apply. The runner reports the SEO score for information but exempts it from the threshold there; performance, accessibility and best practices still apply. Every admin page has an `id="main"` landing target for the skip link.

The latest saved results are in `qa/reports/` (Playwright) and `qa/lighthouse/reports/<label>/summary.md` (Lighthouse).

## Deploying

The repository is connected to the Vercel project `euleebene-global-outreach`; the web root is `website/`. To deploy from this machine:

```powershell
cd website
vercel --prod --yes
```

Set **Root Directory** to `website` if the repository is imported as a Git project in Vercel. The database lives in the Neon project `euleebene-outreach` (organisation `org-raspy-shaped-35031970`, region `aws-us-east-1`).

## Admin access

- URL: `/admin` (redirects to `/admin/login`)
- Password: the `ADMIN_PASSWORD` set in Vercel and `.env.local` (not written here)
- Rotating the password: update `ADMIN_PASSWORD` (and optionally `SESSION_SECRET`) in Vercel, redeploy, then sign in with the new password. Existing sessions are invalidated when `SESSION_SECRET` changes.

## The proposal (`.docx`)

`Euleebene-Outreach-Pilot-Proposal.docx` is generated by `node build/make-proposal.js` (uses the `docx` package in the root `package.json`). It is branded **Euleebene Global Outreach, charity foundation**, with **Hope For The Depressed Woman Projects** clearly framed as one of its project undertakings and the Lomé pilot as the first step under that undertaking. It has an English body, a French summary annex, the complete Job 14:7–9 text in KJV and Louis Segond 1910, and bracketed placeholders for details only the founding team can confirm:

- contact person name and role, street address;
- registration status, founding team names and roles, oversight and complaints route;
- giving details: bank, T-Money, Moov Money, international transfer, online link, in-person arrangement;
- verified local statistics (INSEED Togo, UN Women Togo, Ministère des Affaires Sociales) where the proposal explicitly invites the founding team to insert a sourced figure rather than guess.

## Content and care principles

- No invented statistics and no money figures on the website. The private proposal keeps its budget and carries a bracketed note where verified local figures should be inserted before it is sent.
- Job 14:7–9 is quoted exactly from the King James Version (English) and Louis Segond 1910 (French), with attribution.
- Never publish a woman's name, photograph or story without her written consent. No people appear in any artwork on the site.
- The site honours `prefers-reduced-motion`, keeps visible focus rings, uses sentence-case labels, never relies on colour alone and meets WCAG AA contrast.
