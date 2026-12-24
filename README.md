# Euleebene Outreach Worldwide · website

Public website for **Euleebene Outreach Worldwide**, home of **Hope For The Depressed Woman Projects**. The first venture is the **Lomé, Togo pilot**: four women, beginning January 2027, with six months of personal follow-up.

- Live site: https://website-lake-three-51.vercel.app
- Admin workspace: https://website-lake-three-51.vercel.app/admin (password held privately, not in this repository)
- Languages: English and French (toggle in the navigation, remembered in the browser)

## What is included

| Route | Purpose |
| --- | --- |
| `/` | Foundation home: mission, vision, values, the need, who we help and the promises we make, Job 14:7–9, how we help, the pilot in short, ways to give, volunteer or partner |
| `/pilot` | The Lomé pilot: why small, selection criteria, six-month rhythm, four open places, care and accountability |
| `/get-involved` | The three ways to stand with her: give, volunteer, partner |
| `/give` | What a gift makes possible, how giving works, giving methods, and a giving pledge form |
| `/volunteer` | Six volunteer roles and an application form |
| `/partner` | Four partnership lanes (church, NGO, business, foundation) and an inquiry form |
| `/admin` | Private workspace: giving pledges, volunteer applications and partnership inquiries, with status updates and CSV export |

The site carries **no money figures** and **no proposal link or file**. The editable sponsorship proposal is kept private and is intentionally not in this repository.

### Working backend

- **Giving pledges**, **volunteer applications** and **partnership inquiries** are validated on the server with Zod and stored in **Neon Postgres**.
- Every submission receives a reference such as `EOW-G-…` (gift), `EOW-V-…` (volunteer) or `EOW-P-…` (partner).
- A hidden honeypot field silently discards bot submissions. A small in-memory limiter slows repeated submissions (best effort; serverless instances are ephemeral).
- `/admin` is protected by an HMAC-signed, HTTP-only session cookie valid for 12 hours. The founding team can read submissions, update their status (`new`, `contacted`, `received`, `screening`, `placed`, `active`, `closed` as appropriate) and export CSV files.
- **This is pledge intake, not a payment gateway.** A gift is recorded as an intention; the team follows up using the contact details the giver leaves. Real card, bank or mobile-money charging needs the organisation's own provider account (for example a Payment Service Provider, or a hosted giving page whose link goes in `CONTACT.online`). Once that link exists, the giving form's success panel and the giving methods show it automatically.
- **Email notifications are not automatic yet.** Submissions are waiting in `/admin`; wire an email provider into the three API routes if instant alerts are wanted.

## Stack

- Next.js 15 (App Router) and React 19
- TypeScript
- Hand-written CSS design system (no UI framework), fonts: Fraunces and Source Sans 3 via `next/font`
- Neon Postgres with `@neondatabase/serverless`; tables are created on first use
- Deployed on Vercel (project `website`), source on GitHub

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
```

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Neon Postgres connection string |
| `ADMIN_PASSWORD` | Yes | Password for `/admin` (use a long, unique password) |
| `SESSION_SECRET` | Recommended | Random string used to sign the admin cookie; falls back to `ADMIN_PASSWORD` if unset |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical origin for metadata and Open Graph tags |

All four are configured for production and preview in Vercel. `.env.local` is ignored by Git and by the deploy upload.

## Editing content

- **`website/lib/site.ts`** is the single source of truth for:
  - `CONTACT` — phone and email are live. **Still bracketed placeholders:** `bank`, `tmoney`, `flooz`, `intl` and `online`. Replace each bracket string with the real detail and the giving methods page updates itself; copy buttons only appear for filled details.
  - `PLACES` — the four pilot places. All four are `false` ("Still open"); change an entry to `true` to mark it as supported.
  - `CRITERIA`, `PROMISES`, `VOLUNTEER_ROLES`, `PARTNER_LANES` — shared copy in English and French.
- **`website/app/(site)/**/page.tsx`** — page copy, written as English/French pairs with `t("English", "Français")`.
- **`website/app/styles/*.css`** — the "night garden / first light" design system, split into tokens/base, chrome, home, interior pages, forms, admin and responsive layers.
- **`website/components/`** — navigation, footer, SVG artwork, forms (`forms/`), admin dashboard (`admin/`).
- **Contact links** are generated from `CONTACT`: `tel:`, `mailto:` and WhatsApp (`wa.me`) buttons go live automatically once the phone and email pass validation.

## Deploying

The repository is connected to the Vercel project `website`; the web root is `website/`. To deploy from this machine:

```powershell
cd website
vercel --prod --yes
```

If the repository is imported as a Git project instead, set **Root Directory** to `website`. The database lives in the Neon project `euleebene-outreach` (organisation `org-raspy-shape-35031970`, region `aws-us-east-1`).

## Admin access

- URL: `/admin` (redirects to `/admin/login`)
- Password: the `ADMIN_PASSWORD` set in Vercel and `.env.local` (not written here)
- Forgot or rotating the password: update `ADMIN_PASSWORD` (and optionally `SESSION_SECRET`) in Vercel, redeploy, then sign in with the new password. Existing sessions are invalidated when `SESSION_SECRET` changes.

## Content and care principles

- No invented statistics and no money figures on the website. The private proposal keeps its budget and carries a bracketed note where verified local figures (INSEED Togo, UN Women Togo, Ministère de l'Action Sociale) should be inserted before it is sent.
- Job 14:7–9 is quoted exactly from the King James Version (English) and Louis Segond 1910 (French).
- Never publish a woman's name, photograph or story without her written consent. The hero portrait is a licensed stock photograph and is credited in the footer.
- The site honours `prefers-reduced-motion`, keeps visible focus rings and meets AA contrast.
