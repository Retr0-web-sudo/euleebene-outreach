# Euleebene Outreach Worldwide ? website & proposal

Foundation: **Euleebene Outreach Worldwide**  
Project: **Hope For The Depressed Woman Projects**

## What's in here

- `Euleebene-Outreach-Pilot-Proposal.docx` ? the private sponsorship proposal (Word, editable). **For your mom to send to specific people; not linked from the website.**
- `website/` ? the public bilingual (EN/FR) website, ready to host for free.
  - `index.html` ? foundation home: mission, vision, the need, how we help, who we help, and a teaser linking to the pilot
  - `pilot.html` ? dedicated page for the first venture: **the Lom?, Togo pilot** (4 women, 6-month follow-up, launching January 2027)
  - `donate.html` ? get involved: donate, volunteer roles, partner
  - `styles.css` ? design
  - `script.js` ? language toggle + contact placeholders + ambient hero effect

## Before you share / publish

1. **Contact & giving details (one edit):** open `website/script.js` and fill the `CONTACT` block at the top (phone, email, bank, T-Money, Flooz/Moov, international transfer, online link). It auto-fills all pages and powers the volunteer/partner/WhatsApp buttons.
2. **Pilot places supported:** in `website/script.js`, set `PLACES` entries to `true` as places are supported (e.g. `[true, false, false, false]`).
3. **Proposal placeholders:** open the `.docx` and replace every bracketed field (`[Full name]`, `[day month year]`, contact/registration/reference/bank details).
4. **Real local statistics:** the proposal intentionally contains **no invented numbers**. Before sending it, insert 2?3 verified figures from official sources (INSEED Togo, UN Women Togo, Minist?re de l'Action Sociale). A bracketed note in the proposal marks the spot.
5. **Names/photos:** never publish a beneficiary name, photo, or story without her written consent.

## Preview locally

From the `website` folder:

```powershell
python -m http.server 8765
```

Then open http://127.0.0.1:8765/

## Host it free (static site)

The `website/` folder is plain HTML/CSS/JS ? no build step.

- **GitHub Pages:** push the contents of `website/` and enable Pages (or set Pages to serve `/website`).
- **Netlify:** drag-and-drop the `website/` folder onto https://app.netlify.com/drop (publish directory = `website`).
- **Cloudflare Pages:** connect the repo, framework = None, build command empty, output directory = `website`.

## Notes

- Bilingual (EN/FR) toggle; the chosen language is remembered.
- No money figures on the website (amounts remain in the private proposal). The proposal is intentionally not on the site.
- "Who we help" focuses on the women the mission serves (struggling single mothers, depression/mental health, abuse/violence, isolation). Lom?, Togo is presented as the **first pilot venture** on its own page ? not as the mission's only/location-defining focus.
- Volunteer roles listed: psychologist/counsellor, medical doctor/nurse, business/livelihood mentor, legal advisor, social worker/case follow-up, logistics & transport. Partner categories included.
- Fonts load from Google Fonts (system fallbacks defined). The hero uses a small canvas particle effect (disabled for reduced-motion). Hero image loads from Unsplash.
