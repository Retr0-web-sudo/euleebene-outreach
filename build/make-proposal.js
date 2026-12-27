/* Euleebene Global Outreach — Hope For The Depressed Woman Projects
   Pilot Sponsorship Proposal generator
   Run: node build/make-proposal.js  */

const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  Footer, PageNumber, PageBreak, LevelFormat, VerticalAlign,
} = require("docx");

/* ---------- design tokens (shared with the website: night garden / first light) ---------- */
const GREEN = "2A1520";   // deep wine (headings, table headers, callout)
const GREEN2 = "5A1E33";  // wine (subheads, lead-ins, pull quotes)
const GOLD = "8A5A1E";    // deep gold (accents, rules, markers; print-safe on white)
const PAPER = "F3E8D6";   // warm parchment (total rows)
const ROW = "FAF4E9";     // table alt row (bone)
const INK = "23131A";     // body text
const SOFT = "54424A";    // secondary text
const HEAD = "Georgia";   // display face
const BODY = "Calibri";   // body face
const MONO = "Consolas";  // utility face (eyebrows, data)
const W = 9026;           // content width: A4 (11906) - 2 x 1440 margins

/* ---------- helpers ---------- */
const run = (text, o = {}) => new TextRun({
  text, font: o.mono ? MONO : o.head ? HEAD : BODY,
  size: o.size || 22, bold: !!o.bold, italics: !!o.italics,
  color: o.color || INK, characterSpacing: o.spacing,
});

const para = (children, o = {}) => new Paragraph({
  alignment: o.align || AlignmentType.JUSTIFIED,
  spacing: { before: o.before, after: o.after ?? 140, line: o.line || 300 },
  numbering: o.numbering,
  border: o.border,
  children: Array.isArray(children) ? children : [children],
});

const eyebrow = (t, align = AlignmentType.LEFT) => new Paragraph({
  alignment: align,
  spacing: { before: 240, after: 80 },
  children: [run(t.toUpperCase(), { mono: true, size: 16, bold: true, color: GOLD, spacing: 60 })],
});

const h1 = (t) => new Paragraph({
  heading: HeadingLevel.HEADING_1,
  keepNext: true,
  spacing: { before: 360, after: 180 },
  border: { bottom: { color: GOLD, style: BorderStyle.SINGLE, size: 8, space: 8 } },
  children: [run(t, { head: true, size: 30, bold: true, color: GREEN })],
});

const h2 = (t) => new Paragraph({
  heading: HeadingLevel.HEADING_2,
  keepNext: true,
  spacing: { before: 280, after: 120 },
  children: [run(t, { head: true, size: 24, bold: true, color: GREEN2 })],
});

const p = (text, o = {}) => para([run(text, o)], o);
const pRuns = (runs, o = {}) => para(runs, o);

const note = (text) => para([run(text, { size: 18, italics: true, color: SOFT })], { after: 160 });

const bullet = (children) => para(Array.isArray(children) ? children : [run(children)], {
  numbering: { reference: "list", level: 0 }, after: 80,
});

const step = (lead, rest) => para([
  run(lead, { bold: true, color: GREEN2 }),
  run(rest),
], { numbering: { reference: "steps", level: 0 }, after: 100 });

const pageBreak = () => new Paragraph({ children: [new PageBreak()] });

/* tables ------------------------------------------------------------ */
function tCell(text, width, o = {}) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    verticalAlign: VerticalAlign.CENTER,
    shading: o.fill ? { type: ShadingType.CLEAR, color: "auto", fill: o.fill } : undefined,
    margins: { top: 100, bottom: 100, left: 140, right: 140 },
    children: (Array.isArray(text) ? text : [text]).map((t, i) =>
      new Paragraph({
        alignment: o.align || AlignmentType.LEFT,
        spacing: { after: 20, line: 276 },
        children: [run(t, {
          size: o.size || 20, bold: !!o.bold || !!o.header,
          color: o.header ? "FFFFFF" : o.color || INK, head: o.head,
        })],
      })),
  });
}

function makeTable({ headers, rows, widths, headFill = GREEN }) {
  const total = widths.reduce((a, b) => a + b, 0);
  if (total !== W) throw new Error(`widths sum ${total} != ${W}`);
  const trs = [];
  if (headers) {
    trs.push(new TableRow({
      tableHeader: true,
      children: headers.map((h, i) => tCell(h, widths[i], { header: true, fill: headFill, bold: true, size: 19 })),
    }));
  }
  rows.forEach((r, ri) => {
    const spec = Array.isArray(r) ? { cells: r } : (r && typeof r === "object" ? r : { cells: [String(r)] });
    trs.push(new TableRow({
      children: spec.cells.map((c, i) => tCell(c, widths[i], {
        fill: spec.fill || (ri % 2 === 1 ? ROW : undefined),
        bold: !!spec.bold || (!!spec.label && i === 0),
        color: spec.label && i === 0 ? GREEN2 : undefined,
      })),
    }));
  });
  return new Table({
    width: { size: W, type: WidthType.DXA },
    columnWidths: widths,
    rows: trs,
    margins: { top: 40, bottom: 40 },
  });
}

function callout(lines) {
  return new Table({
    width: { size: W, type: WidthType.DXA },
    columnWidths: [W],
    margins: { top: 60, bottom: 60 },
    rows: [new TableRow({
      children: [new TableCell({
        width: { size: W, type: WidthType.DXA },
        shading: { type: ShadingType.CLEAR, color: "auto", fill: GREEN },
        margins: { top: 240, bottom: 240, left: 280, right: 280 },
        children: lines.map((l, i) => new Paragraph({
          alignment: i === 0 ? AlignmentType.CENTER : AlignmentType.CENTER,
          spacing: { after: i === 0 ? 100 : 40, line: 300 },
          children: [run(l.text, {
            size: i === 0 ? 26 : 21, bold: i === 0, head: i === 0,
            color: i === 0 ? "EDB660" : "F7EFE2", italics: !!l.italics,
          })],
        })),
      })],
    })],
  });
}

const spacer = (after = 120) => new Paragraph({ spacing: { after }, children: [] });

/* ---------- document ---------- */
const doc = new Document({
  creator: "Euleebene Global Outreach",
  title: "Hope For The Depressed Woman Projects — Pilot Sponsorship Proposal",
  description: "Euleebene Global Outreach, charity foundation — Hope For The Depressed Woman Projects, one of its project undertakings: pilot sponsorship proposal, 4 women, 30,000 FCFA each, Lomé, Togo",
  styles: {
    default: {
      document: { run: { font: BODY, size: 22, color: INK }, paragraph: { spacing: { line: 300, after: 120 } } },
    },
  },
  numbering: {
    config: [
      {
        reference: "list",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } }, run: { color: GOLD, bold: true } },
        }],
      },
      {
        reference: "steps",
        levels: [{
          level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } }, run: { color: GOLD, bold: true, font: MONO } },
        }],
      },
    ],
  },
  sections: [{
    properties: {
      page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } },
      titlePage: true,
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          border: { top: { color: GOLD, style: BorderStyle.SINGLE, size: 4, space: 6 } },
          children: [
            run("Euleebene Global Outreach  ·  Hope For The Depressed Woman Projects  ·  ", { size: 16, color: SOFT }),
            new TextRun({ children: [PageNumber.CURRENT], font: MONO, size: 16, color: SOFT }),
          ],
        })],
      }),
      first: new Footer({ children: [new Paragraph({ children: [] })] }),
    },
    children: [
      /* ============ COVER ============ */
      spacer(600),
      eyebrow("Euleebene Global Outreach  ·  Charity foundation", AlignmentType.CENTER),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 0, line: 320 },
        children: [run("Hope For The", { head: true, size: 52, bold: true, color: GREEN })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 120, line: 320 },
        children: [run("Depressed Woman Projects", { head: true, size: 52, bold: true, color: GREEN })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 160 },
        border: { bottom: { color: GOLD, style: BorderStyle.SINGLE, size: 12, space: 12 } },
        children: [],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 200 },
        children: [run("A project undertaking of Euleebene Global Outreach, a charity foundation", { head: true, size: 24, italics: true, color: GREEN2 })],
      }),
      spacer(60),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 80 },
        children: [run("PILOT SPONSORSHIP PROPOSAL", { mono: true, size: 24, bold: true, color: GREEN2, spacing: 80 })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 40 },
        children: [run("Lomé, Togo  ·  December 2026", { mono: true, size: 18, color: SOFT })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 40 },
        children: [run("4 women  ·  30,000 FCFA each  ·  120,000 FCFA total", { mono: true, size: 18, bold: true, color: GOLD })],
      }),
      spacer(480),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 60, line: 320 },
        children: [run("\u201CFor there is hope of a tree, if it be cut down, that it will sprout again, and that the tender branch thereof will not cease.\u201D", { head: true, size: 24, italics: true, color: GREEN2 })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 600 },
        children: [run("JOB 14:7\u20139  \u00B7  KING JAMES VERSION", { mono: true, size: 16, bold: true, color: GOLD, spacing: 60 })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 40 },
        children: [run("Prepared by the founding team  ·  [Full name of contact person]", { size: 20, color: SOFT })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 40 },
        children: [run("Phone / WhatsApp: +233 257 278 400   ·   E-mail: euleebeneglobaloutreach@gmail.com", { size: 20, color: SOFT })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [run("[Street address], Lomé, Togo", { size: 20, color: SOFT })],
      }),
      pageBreak(),

      /* ============ 1. EXECUTIVE SUMMARY ============ */
      h1("1.  Executive summary"),
      pRuns([
        run("Euleebene Global Outreach is a charity foundation. "),
        run("Hope For The Depressed Woman Projects", { bold: true }),
        run(" is one of its project undertakings. Its first pilot is deliberately small and carefully controlled, in Lomé, Togo: four women, four grants of 30,000 FCFA each, and six months of personal follow-up."),
      ]),
      p("The women we will reach are living through domestic abuse, poverty with no income and no savings, and the hopelessness that settles in after such blows \u2014 the \u201Cdepressed woman\u201D of our project\u2019s name. Each will come to us through local referrals. What they need first is not a lecture or a promise, but practical help \u2014 and someone who comes back the next month to ask how she is."),
      pRuns([
        run("The total cost of the pilot is "),
        run("120,000 FCFA", { bold: true, color: GREEN2 }),
        run(" \u2014 approximately \u20AC183 or US$200. Every FCFA given to the pilot goes directly to the four women: each disbursement is receipted, each woman has a written support file, and each sponsor receives monthly updates and a final report at month six."),
      ]),
      spacer(60),
      callout([
        { text: "THE ASK" },
        { text: "120,000 FCFA funds the entire pilot \u2014 four women \u00D7 30,000 FCFA, with six months of follow-up." },
        { text: "One sponsor per woman, or one partner for all four. Every contribution is receipted and reported.", italics: true },
      ]),
      spacer(200),

      /* ============ 2. WHO WE ARE ============ */
      h1("2.  Who we are"),
      makeTable({
        widths: [2600, 6426],
        rows: [
          { cells: ["Legal / public name", "Euleebene Global Outreach"], label: true },
          { cells: ["Character", "Charity foundation"] },
          { cells: ["Project undertaking", "Hope For The Depressed Woman Projects \u2014 one of the foundation\u2019s project undertakings"] },
          { cells: ["Base of operations", "Accra, Ghana and Lomé, Togo"] },
          { cells: ["Registration status", "[To be completed \u2014 association / NGO registration details]"], },
          { cells: ["Founding team", "[Names of founders and their roles]"] },
        ],
      }),
      spacer(120),
      h2("Foundation and undertaking"),
      pRuns([
        run("Euleebene Global Outreach is the charity foundation: the umbrella, the accountability and the long-term home for this work. "),
        run("Hope For The Depressed Woman Projects", { bold: true }),
        run(" is one of its project undertakings: a specific, time-bound project through which the foundation acts. The Lomé pilot is the first step under that undertaking. Further undertakings are added only when they are real, resourced and accountable."),
      ]),
      p("The foundation is faith-inspired and stands with women in distress \u2014 not with programmes announced ahead of the means to deliver them."),
      h2("Vision"),
      p("A community where every woman \u2014 whatever she has passed through \u2014 finds hope, safety, and a path to stand again."),
      h2("Mission"),
      p("To reach women broken by abuse, poverty and despair with practical help, sustained follow-up and a living message of hope, beginning in Ghana and Togo."),
      h2("Values"),
      bullet([run("Dignity \u2014 ", { bold: true }), run("we help a woman stand, never kneel; she is a partner in her own recovery, not a case file.")]),
      bullet([run("Confidentiality \u2014 ", { bold: true }), run("her story belongs to her. Nothing is published without written consent.")]),
      bullet([run("Accountability \u2014 ", { bold: true }), run("every franc receipted, every file kept, every sponsor informed.")]),
      bullet([run("Hope \u2014 ", { bold: true }), run("we believe a cut-down tree can sprout again, and we work accordingly.")]),

      /* ============ 3. THE NEED ============ */
      h1("3.  The need we answer"),
      p("In Lomé, as in cities across the region, crisis lands hardest on women who have no income of their own and no one to call at midnight. The suffering is real, but it is largely silent: it happens behind closed doors, in empty kitchens, in the long months after a husband leaves, a mother dies, or a job never comes. Churches and community leaders see these women every week \u2014 and rarely have even small funds to do anything concrete."),
      h2("Three faces of the same need"),
      bullet([run("Domestic abuse. ", { bold: true }), run("Violence at home leaves a woman without money, often without documents, and frequently without anyone who knows. Fear and shame keep it silent, and silence keeps it going.")]),
      bullet([run("Poverty without a lifeline. ", { bold: true }), run("A woman with no income cannot feed her children, pay rent, or buy medicine. There is no savings buffer and no family safety net. A single, well-timed grant can restart a trading activity or keep a family housed.")]),
      bullet([run("Depression and isolation. ", { bold: true }), run("After abuse, abandonment, bereavement or repeated failure, despair settles in \u2014 and it is rarely spoken about, almost never accompanied, and almost never treated. This is the woman our project is named for.")]),
      spacer(60),
      callout([
        { text: "OUR ANCHOR" },
        { text: "\u201CFor there is hope of a tree, if it be cut down, that it will sprout again\u2026 yet through the scent of water it will bud, and bring forth boughs like a plant.\u201D", italics: true },
        { text: "\u2014 JOB 14:7, 9  \u00B7  KING JAMES VERSION" },
      ]),
      spacer(160),
      note("[Note to the founding team: before formal submission, insert verified local statistics here \u2014 useful sources include INSEED (Togo\u2019s statistics institute), UN Women Togo, the Minist\u00E8re des Affaires Sociales, and published reports by Togolese women\u2019s associations. A single well-sourced figure strengthens this page; do not guess.]"),

      /* ============ 4. THE PILOT ============ */
      h1("4.  The pilot at a glance"),
      makeTable({
        widths: [3000, 6026],
        rows: [
          { cells: ["Foundation", "Euleebene Global Outreach (charity foundation)"], label: true },
          { cells: ["Project undertaking", "Hope For The Depressed Woman Projects"] },
          { cells: ["Location", "Lom\u00E9, Togo"] },
          { cells: ["Beneficiaries", "4 women, selected against written criteria"] },
          { cells: ["Support per woman", "30,000 FCFA (\u2248 \u20AC45.70 / \u2248 US$50)"] },
          { cells: ["Total direct support", "120,000 FCFA (\u2248 \u20AC183 / \u2248 US$200)"] },
          { cells: ["Duration", "6 months: identification \u2192 support \u2192 monthly follow-up \u2192 report"] },
          { cells: ["Selection", "Local referrals + written interview, decided by a small panel"] },
          { cells: ["Confidentiality", "No beneficiary is named or photographed publicly without written consent"] },
          { cells: ["Reporting", "Monthly update to sponsors; full report at month 6"] },
        ],
      }),
      h2("What 30,000 FCFA provides for one woman"),
      makeTable({
        widths: [7026, 2000],
        headers: ["Component", "FCFA"],
        rows: [
          ["Emergency relief and basic needs \u2014 food, clothing, essential supplies", "10,000"],
          ["Safe transport, or a contribution toward temporary shelter", "5,000"],
          ["Health, medical or psychosocial care", "5,000"],
          ["Seed for an income-generating activity \u2014 trading supplies, tools", "10,000"],
          { cells: ["TOTAL PER WOMAN", "30,000"], bold: true, fill: PAPER },
        ],
      }),
      spacer(120),
      note("The allocation above is indicative. Each package is adapted to the woman\u2019s actual situation, agreed with her, and recorded in her support file. The amounts are a floor of practical help, not a ceiling on what her plan may require."),

      /* ============ 5. BUDGET ============ */
      h1("5.  Pilot budget"),
      makeTable({
        widths: [4726, 1000, 1600, 1700],
        headers: ["Line", "Qty", "Unit (FCFA)", "Total (FCFA)"],
        rows: [
          ["Direct support grants to women", "4", "30,000", "120,000"],
          ["Follow-up costs \u2014 transport, calls, printing", "\u2014", "\u2014", "[see note]"],
          { cells: ["TOTAL PILOT", "", "", "120,000"], bold: true, fill: PAPER },
        ],
      }),
      spacer(120),
      pRuns([
        run("Our commitment: "),
        run("every FCFA given to this pilot reaches the four women.", { bold: true }),
        run(" Follow-up costs (transport for home visits, phone credit, printing of receipts and files) are intended to be carried separately by the founding team. If any running cost must ever be funded from donations, it will be disclosed to sponsors in advance, kept to the minimum, and receipted like everything else."),
      ]),
      note("Optional line for the founding team to complete: if you prefer to fund follow-up costs from donations, enter the amount here (a realistic figure for six months of local transport and calls in Lom\u00E9) and the total will update."),

      /* ============ 6. SELECTION ============ */
      h1("6.  Who we will help"),
      p("Selection is written, recorded, and deliberately conservative \u2014 four places, many applicants. Criteria:"),
      bullet("A woman or girl living in the Lom\u00E9 area."),
      bullet([run("In one or more of these situations: ", {}), run("domestic abuse; extreme poverty with no income; depression, hopelessness or isolation following a crisis.", { bold: true })]),
      bullet("Priority given to single mothers, women with dependants, and women with no family safety net."),
      bullet("Willing to receive monthly follow-up and to be accompanied toward available services (medical, psychosocial, legal, social services)."),
      bullet("Not already receiving equivalent support from another organisation \u2014 we coordinate rather than duplicate."),
      bullet([run("Decided by a small panel \u2014 ", {}), run("the founding team plus [one community or religious leader] \u2014 ", {}), run("and recorded in writing for each applicant.", {})]),
      spacer(60),
      note("Where a woman is in immediate danger, the panel refers her to the appropriate services (police women\u2019s unit, social services, medical care) and records the referral. Aid is never conditional on staying in an unsafe situation."),

      /* ============ 7. DELIVERY ============ */
      h1("7.  How we deliver"),
      step("Identify \u2014 weeks 1\u20132. ", "Referrals from churches, community leaders and social services; a written interview with each candidate and a home visit where appropriate."),
      step("Approve \u2014 week 3. ", "The panel confirms the four selections and opens a support file for each woman: her situation, her agreed package, her follow-up plan."),
      step("Support \u2014 week 4. ", "The 30,000 FCFA is disbursed against a signed receipt and paired with an agreed personal support plan (what the money is for, what happens next)."),
      step("Follow up \u2014 months 2 to 6. ", "A monthly visit or call for each woman, recorded in her file: is she safer? eating? receiving care? trading?"),
      step("Report \u2014 months 2 to 6. ", "A short update to sponsors each month; a full report at month six with results, lessons, and the proposed next phase."),

      /* ============ 8. ACCOUNTABILITY ============ */
      h1("8.  Monitoring and accountability"),
      bullet([run("Signed receipt for every disbursement. ", { bold: true }), run("No cash moves without a written record.")]),
      bullet([run("One support file per woman. ", { bold: true }), run("Situation, package, follow-up notes \u2014 kept securely, shared only in anonymised form.")]),
      bullet([run("Monthly follow-up for six months. ", { bold: true }), run("The difference between a handout and a change is someone coming back.")]),
      bullet([run("Sponsor reporting. ", { bold: true }), run("Acknowledgment of gift within 48 hours, monthly updates, and a final report at month six.")]),
      bullet([run("Beneficiary confidentiality. ", { bold: true }), run("Names, faces and details are never published without written consent. Sponsors receive anonymised progress, not personal files.")]),
      bullet([run("Reconciliation. ", { bold: true }), run("Funds received and funds used are reconciled and reported; the founding team\u2019s goal is a zero administrative charge on the pilot.")]),
      bullet([run("Governance. ", { bold: true }), run("[Registration and oversight details to be completed \u2014 including how complaints or concerns about the project can be raised.]")]),

      /* ============ 9. SPONSORSHIP ============ */
      h1("9.  Sponsorship options"),
      makeTable({
        widths: [1900, 1900, 1900, 3326],
        headers: ["Level", "Amount (FCFA)", "\u2248 value", "What it funds"],
        rows: [
          ["Friend", "Any amount", "\u2014", "Adds to the shared fund; receives project updates"],
          ["Half sponsor", "15,000", "\u20AC22.90", "Covers half of one woman\u2019s package"],
          ["Sponsor", "30,000", "\u20AC45.70", "One woman completely \u2014 you receive her anonymised progress updates"],
          ["Pilot partner", "120,000", "\u20AC183", "All four women of the pilot; acknowledged in the pilot report (with permission)"],
          ["Monthly friend", "5,000 / month", "\u20AC7.60", "Sustains follow-up and prepares the next woman"],
        ],
      }),
      h2("How to give"),
      bullet([run("Local transfer: ", { bold: true }), run("[bank name, account name, account number]")]),
      bullet([run("Mobile money: ", { bold: true }), run("[T-Money number] / [Moov Money number]")]),
      bullet([run("International transfer: ", { bold: true }), run("[IBAN / SWIFT / bank address]")]),
      bullet([run("Online: ", { bold: true }), run("[GoFundMe or payment link]")]),
      bullet([run("In person: ", { bold: true }), run("[arrangement and address in Lom\u00E9]")]),
      spacer(60),
      note("All giving details above are placeholders to be completed by the founding team before this proposal is circulated."),

      /* ============ 10. WHAT SPONSORS RECEIVE ============ */
      h1("10.  What sponsors receive"),
      bullet("Written acknowledgment of the gift within 48 hours, with the amount and its designation."),
      bullet("A monthly update on the four women \u2014 anonymised, factual, no padding."),
      bullet("The final pilot report at month six: what changed, what did not, what we learned, what phase two costs."),
      bullet("An invitation to the pilot review meeting and to comment on the scale-up plan."),
      bullet("Pilot partners: recognition in the final report and on the project website, unless you prefer to give quietly."),

      /* ============ 11. BEYOND THE PILOT ============ */
      h1("11.  Beyond the pilot"),
      p("The pilot exists to prove two things: that four women\u2019s situations can actually change, and that the accounting behind it can be trusted. If both are true, the model scales:"),
      bullet([run("Phase 1 \u2014 now: ", { bold: true }), run("4 women, 120,000 FCFA. Prove the model and the books.")]),
      bullet([run("Phase 2 \u2014 months 7\u201312: ", { bold: true }), run("10\u201315 women, plus a small follow-up and transport fund (indicative target: 500,000 FCFA).")]),
      bullet([run("Year 2: ", { bold: true }), run("a savings group formed by participants themselves, referrals to vocational training, and formal partnerships with churches and social services.")]),
      bullet([run("Year 3: ", { bold: true }), run("registration finalised, and the foundation\u2019s services extended beyond Lom\u00E9.")]),
      note("All figures beyond the pilot are indicative and will be confirmed by the phase-one report."),

      /* ============ 12. WHY IT WORKS ============ */
      h1("12.  Why acting small will work"),
      bullet([run("Small money moves fast. ", { bold: true }), run("30,000 FCFA can reach a woman within days of approval \u2014 no bureaucracy, no waiting on a headquarters abroad.")]),
      bullet([run("Follow-up changes the trajectory. ", { bold: true }), run("A grant without follow-up is a memory; a grant with six monthly visits is a relationship and a plan.")]),
      bullet([run("Local knowledge. ", { bold: true }), run("The team lives in the same city as the women: the streets, the churches, the clinics, the market \u2014 and the warning signs.")]),
      bullet([run("Plain accountability. ", { bold: true }), run("Receipts, files, monthly notes, open books. Trust in this work is built on paper, not promises.")]),

      /* ============ 13. CALL TO ACTION ============ */
      h1("13.  The invitation"),
      pRuns([
        run("Four women. 120,000 FCFA. Six months of someone coming back. ", { bold: true }),
        run("That is the whole of the pilot \u2014 and it is within reach of a handful of people who decide that a cut-down tree deserves water. Sponsor one woman, fund half a package, or stand with all four. Every gift is receipted, every franc is followed, and every sponsor is told the truth about what it changed."),
      ]),
      spacer(80),
      makeTable({
        widths: [2600, 6426],
        rows: [
          { cells: ["Foundation", "Euleebene Global Outreach \u2014 charity foundation"], label: true },
          { cells: ["Project undertaking", "Hope For The Depressed Woman Projects"] },
          { cells: ["Contact person", "[Name and role]"] },
          { cells: ["Phone / WhatsApp", "+233 257 278 400"] },
          { cells: ["E-mail", "euleebeneglobaloutreach@gmail.com"] },
          { cells: ["Giving details", "[bank / T-Money / Moov Money / transfer / online link]"] },
          { cells: ["Location", "Accra, Ghana and Lom\u00E9, Togo"] },
          { cells: ["Date", "December 2026"] },
        ],
      }),
      spacer(240),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 60 },
        children: [run("\u201C\u2026 yet through the scent of water it will bud, and bring forth boughs like a plant.\u201D", { head: true, size: 22, italics: true, color: GREEN2 })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [run("JOB 14:7\u20139  \u00B7  KING JAMES VERSION", { mono: true, size: 16, bold: true, color: GOLD, spacing: 60 })],
      }),
      pageBreak(),

      /* ============ ANNEX A ============ */
      h1("Annex A  \u2014  The scripture behind the project"),
      h2("Job 14:7\u20139 \u2014 King James Version"),
      para([run("\u201CFor there is hope of a tree, if it be cut down, that it will sprout again, and that the tender branch thereof will not cease. Though the root thereof wax old in the earth, and the stock thereof die in the ground; yet through the scent of water it will bud, and bring forth boughs like a plant.\u201D", { head: true, size: 24, italics: true, color: GREEN })], { after: 200 }),
      h2("Why this verse"),
      p("Our project carries this name because most of the women we will meet have been \u201Ccut down\u201D \u2014 by violence, by poverty, by abandonment. Scripture does not promise that the tree will never be cut; it promises that water is enough to make it sprout again. Our work is to bring a little water."),
      pageBreak(),

      /* ============ ANNEX B — FRENCH SUMMARY ============ */
      h1("Annexe B  \u2014  Sommaire en fran\u00E7ais"),
      eyebrow("Euleebene Global Outreach \u00B7 Fondation caritative \u00B7 Hope For The Depressed Woman Projects"),
      pRuns([
        run("Euleebene Global Outreach est une fondation caritative. "),
        run("Hope For The Depressed Woman Projects", { bold: true }),
        run(" est l\u2019un de ses projets. Son premier pilote est volontairement modeste et rigoureusement encadr\u00E9 \u00E0 Lom\u00E9, Togo : quatre femmes, quatre aides de 30 000 FCFA chacune, et un suivi personnel de six mois."),
      ]),
      h2("La fondation et son projet"),
      p("La fondation est le cadre qui porte les projets et en répond. Hope For The Depressed Woman Projects est le premier projet annoncé ; le pilote de Lomé en est la première étape. Aucun autre projet n\u2019est annoncé tant qu\u2019il n\u2019est pas réel, financé et redevable."),
      h2("Le besoin"),
      p("\u00C0 Lom\u00E9 comme ailleurs, les femmes touch\u00E9es par la violence conjugale, la pauvret\u00E9 sans revenu ni \u00E9pargne, et le d\u00E9couragement qui suit ces \u00E9preuves sont souvent celles que personne n\u2019\u00E9coute. Elles ne demandent pas des promesses : elles demandent une premi\u00E8re aide concr\u00E8te \u2014 et quelqu\u2019un qui revient le mois suivant pour demander comment elles vont."),
      h2("Le pilote en bref"),
      makeTable({
        widths: [3000, 6026],
        rows: [
          { cells: ["Fondation", "Euleebene Global Outreach (fondation caritative)"], label: true },
          { cells: ["Projet", "Hope For The Depressed Woman Projects"] },
          { cells: ["Lieu", "Lom\u00E9, Togo"] },
          { cells: ["B\u00E9n\u00E9ficiaires", "4 femmes choisies selon des crit\u00E8res \u00E9crits"] },
          { cells: ["Aide par femme", "30 000 FCFA (\u2248 45,70 \u20AC / \u2248 50 US$)"] },
          { cells: ["Total du pilote", "120 000 FCFA (\u2248 183 \u20AC / \u2248 200 US$)"] },
          { cells: ["Dur\u00E9e", "6 mois : identification, aide, suivi mensuel, rapport"] },
        ],
      }),
      spacer(120),
      h2("Ce que couvrent les 30 000 FCFA"),
      makeTable({
        widths: [7026, 2000],
        headers: ["Composante", "FCFA"],
        rows: [
          ["Besoins urgents \u2014 nourriture, v\u00EAtement, essentiels", "10 000"],
          ["Transport s\u00Fbr, ou contribution \u00E0 un h\u00E9bergement temporaire", "5 000"],
          ["Sant\u00E9, soins m\u00E9dicaux ou soutien psychologique", "5 000"],
          ["Amor\u00E7age d\u2019une activit\u00E9 g\u00E9n\u00E9ratrice de revenus", "10 000"],
          { cells: ["TOTAL PAR FEMME", "30 000"], bold: true, fill: PAPER },
        ],
      }),
      spacer(120),
      h2("Nos engagements"),
      bullet("Re\u00E7u \u00E9crit pour chaque versement."),
      bullet("Dossier de suivi individuel pour chaque femme."),
      bullet("Confidentialit\u00E9 stricte : aucune publication sans consentement \u00E9crit."),
      bullet("Rapport mensuel aux parrain ; rapport final \u00E0 six mois."),
      bullet([run("Chaque franc donn\u00E9 au pilote revient aux quatre femmes.", { bold: true })]),
      h2("Formules de parrainage"),
      bullet([run("15 000 FCFA \u2014 ", { bold: true }), run("demi-parrainage (la moiti\u00E9 du paquet d\u2019une femme).")]),
      bullet([run("30 000 FCFA \u2014 ", { bold: true }), run("une femme enti\u00E8re, avec ses nouvelles anonymis\u00E9es chaque mois.")]),
      bullet([run("120 000 FCFA \u2014 ", { bold: true }), run("le pilote complet : les quatre femmes.")]),
      bullet([run("Tout montant \u2014 ", { bold: true }), run("ami du projet ; 5 000 FCFA par mois pour soutenir le suivi.")]),
      h2("Comment donner"),
      bullet([run("Transfert local : ", { bold: true }), run("[nom de la banque, num\u00E9ro de compte]")]),
      bullet([run("Mobile money : ", { bold: true }), run("[num\u00E9ro T-Money] / [num\u00E9ro Moov Money]")]),
      bullet([run("Virement international : ", { bold: true }), run("[IBAN / SWIFT]")]),
      bullet([run("En ligne : ", { bold: true }), run("[lien GoFundMe ou paiement]")]),
      spacer(80),
      pRuns([
        run("Contact : ", { bold: true }),
        run("[nom] \u00B7 +233 257 278 400 \u00B7 euleebeneglobaloutreach@gmail.com \u00B7 Accra, Ghana \u00B7 Lom\u00E9, Togo"),
      ]),
      spacer(200),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 60, line: 320 },
        children: [run("\u00AB Un arbre a de l\u2019esp\u00E9rance : Quand on le coupe, il repousse, Il produit encore des rejetons ; Quand sa racine a vieilli dans la terre, Quand son tronc meurt dans la poussi\u00E8re, Il reverdit \u00E0 l\u2019approche de l\u2019eau, Il pousse des branches comme une jeune plante. \u00BB", { head: true, size: 22, italics: true, color: GREEN })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [run("JOB 14:7\u20139  \u00B7  LOUIS SEGOND 1910", { mono: true, size: 16, bold: true, color: GOLD, spacing: 60 })],
      }),
    ],
  }],
});

/* ---------- write ---------- */
const out = path.join(__dirname, "..", "Euleebene-Outreach-Pilot-Proposal.docx");
Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(out, buf);
  console.log("written:", out, buf.length, "bytes");
}).catch((e) => { console.error(e); process.exit(1); });
