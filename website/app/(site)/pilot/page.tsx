"use client";

import Link from "next/link";
import { useLang, PageMeta } from "@/lib/i18n";
import { PLACES } from "@/lib/site";
import { Icon } from "@/components/Art";
import { Scenery } from "@/components/Scenery";
import { VerseBanner } from "@/components/Verse";
import { ContactActions } from "@/components/ContactBits";

const META = {
  en: {
    title: "The Lomé pilot · Four women, January 2027",
    desc: "A deliberately small beginning in Lomé, Togo: four women, six months of personal follow-up, and a promise to report what we learn.",
  },
  fr: {
    title: "Le pilote de Lomé · Quatre femmes, janvier 2027",
    desc: "Un commencement volontairement modeste à Lomé, au Togo : quatre femmes, six mois de suivi personnel et la promesse de rendre compte de ce que nous apprenons.",
  },
};

const FACT_ROWS: { key: string; en: [string, string]; fr: [string, string] }[] = [
  { key: "place", en: ["Place", "Lomé, Togo"], fr: ["Lieu", "Lomé, Togo"] },
  { key: "begin", en: ["Beginning", "January 2027"], fr: ["Début", "Janvier 2027"] },
  { key: "women", en: ["Women", "Four, chosen against written criteria"], fr: ["Femmes", "Quatre, choisies selon des critères écrits"] },
  { key: "length", en: ["Length", "Six months"], fr: ["Durée", "Six mois"] },
  {
    key: "follow",
    en: ["Follow-up", "A monthly visit or call, recorded in her support file"],
    fr: ["Suivi", "Une visite ou un appel mensuel, consigné dans son dossier"],
  },
  {
    key: "report",
    en: ["Reporting", "Monthly updates to supporters, and a full report at month six"],
    fr: ["Redevabilité", "Des nouvelles mensuelles aux soutiens, et un rapport complet au sixième mois"],
  },
  {
    key: "select",
    en: ["Selection", "Local referrals and a written interview, decided by a small panel"],
    fr: ["Sélection", "Orientation locale et entretien écrit, décidés par un petit comité"],
  },
  {
    key: "privacy",
    en: ["Confidentiality", "No woman is named or photographed publicly without written consent"],
    fr: ["Confidentialité", "Aucune femme n’est nommée ou photographiée publiquement sans consentement écrit"],
  },
];

const SELECTION: { en: string; fr: string }[] = [
  {
    en: "Living in the Lomé area.",
    fr: "Vivre dans la région de Lomé.",
  },
  {
    en: "Facing domestic abuse; extreme poverty with no income; or depression, hopelessness or isolation after a crisis.",
    fr: "Faire face à la violence domestique ; à une extrême pauvreté sans revenu ; ou à la dépression, au désespoir ou à l’isolement après une épreuve.",
  },
  {
    en: "Priority is given to single mothers, women with dependants, and women with no family safety net.",
    fr: "Une priorité est donnée aux mères seules, aux femmes ayant des personnes à charge et aux femmes sans filet familial.",
  },
  {
    en: "Willing to receive monthly follow-up and to be accompanied toward available medical, psychosocial, legal or social services.",
    fr: "Accepter de recevoir un suivi mensuel et d’être accompagnée vers les services médicaux, psychosociaux, juridiques ou sociaux disponibles.",
  },
  {
    en: "Not already receiving equivalent support from another organisation, so that we coordinate rather than duplicate.",
    fr: "Ne pas déjà recevoir une aide équivalente d’une autre organisation, afin de coordonner plutôt que de dupliquer.",
  },
];

const RHYTHM: { when: { en: string; fr: string }; title: { en: string; fr: string }; text: { en: string; fr: string } }[] = [
  {
    when: { en: "Weeks 1–2", fr: "Semaines 1–2" },
    title: { en: "Identify.", fr: "Identifier." },
    text: {
      en: "Referrals come from churches, community leaders and social services. Each candidate has a written interview, and a home visit where appropriate.",
      fr: "Les orientations viennent des Églises, des responsables communautaires et des services sociaux. Chaque candidate passe un entretien écrit, et reçoit une visite à domicile lorsque c’est approprié.",
    },
  },
  {
    when: { en: "Week 3", fr: "Semaine 3" },
    title: { en: "Approve.", fr: "Approuver." },
    text: {
      en: "The panel confirms the four selections and opens a support file for each woman: her situation, the support agreed, and her follow-up plan.",
      fr: "Le comité confirme les quatre sélections et ouvre un dossier pour chaque femme : sa situation, l’aide convenue et son plan de suivi.",
    },
  },
  {
    when: { en: "Week 4", fr: "Semaine 4" },
    title: { en: "Support.", fr: "Soutenir." },
    text: {
      en: "The agreed support is handed over against a signed receipt and paired with a personal plan: what it is for, and what happens next.",
      fr: "L’aide convenue est remise contre un reçu signé et accompagnée d’un plan personnel : à quoi elle sert, et ce qui vient ensuite.",
    },
  },
  {
    when: { en: "Months 2–6", fr: "Mois 2 à 6" },
    title: { en: "Follow up.", fr: "Suivre." },
    text: {
      en: "A monthly visit or call for each woman, recorded in her file. Is she safer? Eating? Receiving care? Trading? What has changed?",
      fr: "Une visite ou un appel mensuel pour chaque femme, consigné dans son dossier. Est-elle plus en sécurité ? Mange-t-elle ? Reçoit-elle des soins ? Son activité tourne-t-elle ? Qu’est-ce qui a changé ?",
    },
  },
  {
    when: { en: "Month 6", fr: "Mois 6" },
    title: { en: "Report.", fr: "Rendre compte." },
    text: {
      en: "A full report at month six: what changed, what did not, what we learned, and the next phase we propose. Supporters receive monthly updates along the way.",
      fr: "Un rapport complet au sixième mois : ce qui a changé, ce qui n’a pas changé, ce que nous avons appris et la phase suivante proposée. Les soutiens reçoivent des nouvelles chaque mois.",
    },
  },
];

const PLACE_NAMES = {
  en: ["First place", "Second place", "Third place", "Fourth place"],
  fr: ["Première place", "Deuxième place", "Troisième place", "Quatrième place"],
};

const CARE: { icon: "check" | "file" | "heart" | "lock"; title: { en: string; fr: string }; text: { en: string; fr: string } }[] = [
  {
    icon: "check",
    title: { en: "A receipt for every gift.", fr: "Un reçu pour chaque don." },
    text: {
      en: "Every disbursement is signed for. No support moves without a written record.",
      fr: "Chaque versement est signé. Aucune aide ne se déplace sans trace écrite.",
    },
  },
  {
    icon: "file",
    title: { en: "One support file per woman.", fr: "Un dossier de suivi par femme." },
    text: {
      en: "Her situation, the agreed support and follow-up notes are kept securely and shared only in anonymised form.",
      fr: "Sa situation, l’aide convenue et les notes de suivi sont conservées en sécurité et partagées uniquement sous forme anonymisée.",
    },
  },
  {
    icon: "heart",
    title: { en: "Monthly updates, full report.", fr: "Des nouvelles mensuelles, un rapport complet." },
    text: {
      en: "Supporters receive an acknowledgment, monthly updates on the four women, and a full report at month six.",
      fr: "Les soutiens reçoivent un accusé de réception, des nouvelles mensuelles des quatre femmes et un rapport complet au sixième mois.",
    },
  },
  {
    icon: "lock",
    title: { en: "Her story stays hers.", fr: "Son histoire lui appartient." },
    text: {
      en: "Names, faces and details are never published without her written consent. Supporters receive anonymised progress, not personal files.",
      fr: "Noms, visages et détails ne sont jamais publiés sans son consentement écrit. Les soutiens reçoivent des nouvelles anonymisées, pas des dossiers personnels.",
    },
  },
];

export default function PilotPage() {
  const { t, lang, pick } = useLang();
  const fr = lang === "fr";
  const allSupported = PLACES.length > 0 && PLACES.every(Boolean);

  return (
    <>
      <PageMeta meta={META} />
      {/* Hero */}
      <section className="page-hero page-hero-pilot" aria-labelledby="pilot-title">
        <div className="page-hero-scene" aria-hidden="true">
          <Scenery variant="coast" />
        </div>
        <div className="page-hero-veil" aria-hidden="true" />
        <div className="wrap page-hero-grid">
          <div className="page-hero-copy">
            <nav className="crumbs" aria-label={t("Breadcrumb", "Fil d’Ariane")}>
              <Link href="/">{t("Home", "Accueil")}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/undertakings">{t("Undertakings", "Projets portés")}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t("The pilot", "Le pilote")}</span>
            </nav>
            <h1 id="pilot-title" className="display page-hero-title">
              {fr ? (
                <>
                  Quatre femmes. Un pilote. <em>Janvier 2027.</em>
                </>
              ) : (
                <>
                  Four women. One pilot. <em>January 2027.</em>
                </>
              )}
            </h1>
            <p className="page-hero-lede">
              {t(
                "A deliberately small beginning in Lomé, Togo: four women, six months of personal follow-up, and a promise to report what we learn.",
                "Un commencement volontairement modeste à Lomé, au Togo : quatre femmes, six mois de suivi personnel, et la promesse de rendre compte de ce que nous apprenons.",
              )}
            </p>
            <div className="hero-actions">
              <Link href="#slots" className="btn btn-gold btn-lg">
                {t("Support a place", "Parrainer une place")}
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="#rhythm" className="text-link">
                {t("See the rhythm", "Voir le déroulement")}
              </Link>
            </div>
          </div>
        </div>
        <div className="wrap page-hero-meta">
          <p>
            <span>{t("Charity foundation", "Fondation caritative")}</span>
            Euleebene Global Outreach
          </p>
          <p>
            <span>{t("Project undertaking", "Projet porté")}</span>
            Hope For The Depressed Woman Projects
          </p>
          <p>
            <span>{t("Where the foundation works", "Où œuvre la fondation")}</span>
            {t("Accra, Ghana · Lomé, Togo", "Accra, Ghana · Lomé, Togo")}
          </p>
          <p>
            <span>{t("Where this pilot runs", "Où se déroule ce pilote")}</span>
            {t("Lomé, Togo only", "Lomé, Togo uniquement")}
          </p>
        </div>
      </section>

      {/* Why start small */}
      <section id="why" className="section theme-paper">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Assez petit pour <em>tenir chaque promesse.</em>
                </>
              ) : (
                <>
                  Small enough to <em>keep every promise.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "The pilot exists to prove two things: that four women’s situations can truly change, and that the care and the accounting behind it can be trusted. If both are true, the model can grow.",
                "Le pilote existe pour démontrer deux choses : que la situation de quatre femmes peut réellement changer, et que l’accompagnement comme la gestion qui l’entourent sont fiables. Si ces deux preuves sont faites, le modèle pourra grandir.",
              )}
            </p>
          </header>

          <div className="pilot-why-grid">
            <dl className="fact-table reveal">
              {FACT_ROWS.map((row) => {
                const [label, value] = fr ? row.fr : row.en;
                return (
                  <div key={row.key}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                );
              })}
            </dl>

            <div className="pilot-prose reveal" style={{ transitionDelay: "100ms" }}>
              <p className="lead-para">
                {t(
                  "A huge programme multiplies promises; a pilot keeps them. Four places mean four support files, four personal plans, and a small team that can visit, call and follow through.",
                  "Un grand programme multiplie les promesses ; un pilote les tient. Quatre places, c’est quatre dossiers, quatre plans personnels et une petite équipe capable de visiter, d’appeler et d’aller au bout.",
                )}
              </p>
              <p>
                {t(
                  "A woman comes to us through a local referral: a church, a community leader, a neighbour, a social service. We meet her, listen, and write down what we hear. No one is chosen because her story moves us most, but because she meets the written criteria and this help can make a real difference now.",
                  "Une femme nous est signalée localement : par une Église, un responsable communautaire, un voisin, un service social. Nous la rencontrons, l’écoutons et écrivons ce que nous entendons. Personne n’est choisie parce que son histoire nous émeut davantage, mais parce qu’elle répond aux critères écrits et que cette aide peut changer réellement les choses maintenant.",
                )}
              </p>
              <p>
                {t(
                  "We would rather do four things well than promise more than we can carry. What we learn will be written down, shared with supporters, and used to decide whether and how to begin again.",
                  "Nous préférons faire quatre choses bien plutôt que promettre plus que nous ne pouvons porter. Ce que nous apprendrons sera écrit, partagé avec les soutiens, et servira à décider si et comment recommencer.",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section id="who" className="section theme-sand">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Des critères écrits, <em>une rencontre humaine.</em>
                </>
              ) : (
                <>
                  Written criteria, <em>met with grace.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "The pilot accompanies women living in the Lomé area who are facing at least one of these situations. These are the criteria the selection panel uses.",
                "Le pilote accompagne des femmes vivant dans la région de Lomé et confrontées à au moins l’une de ces situations. Voici les critères utilisés par le comité de sélection.",
              )}
            </p>
          </header>

          <div className="selection-grid">
            <ul className="check-list reveal">
              {SELECTION.map((item) => (
                <li key={item.en}>
                  <Icon name="check" size={20} />
                  <span>{pick(item)}</span>
                </li>
              ))}
            </ul>

            <aside className="note-panel reveal" style={{ transitionDelay: "100ms" }}>
              <h3 className="display">
                {t("If someone is in immediate danger", "Si quelqu’un est en danger immédiat")}
              </h3>
              <p>
                {t(
                  "Aid is never conditional on staying in an unsafe situation. Where a woman is in immediate danger, we connect her with the right emergency services and record the referral.",
                  "L’aide n’est jamais conditionnée au maintien dans une situation dangereuse. Lorsqu’une femme est en danger immédiat, nous la mettons en relation avec les services d’urgence compétents et consignons l’orientation.",
                )}
              </p>
              <p className="note-panel-small">
                {t(
                  "The panel records its decision in writing for every applicant, so that the process stays fair and can be reviewed.",
                  "Le comité consigne sa décision par écrit pour chaque candidate, afin que la procédure reste équitable et puisse être examinée.",
                )}
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Rhythm */}
      <section id="rhythm" className="section theme-paper">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Six mois, <em>étape par étape.</em>
                </>
              ) : (
                <>
                  Six months, <em>step by step.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "From the first referral to the final report, here is how the pilot moves. Each package is adapted to one woman’s real situation, agreed with her, and recorded in her support file.",
                "De la première orientation au rapport final, voici comment le pilote avance. Chaque paquet s’adapte à la situation réelle d’une femme, se convient avec elle et s’inscrit dans son dossier de suivi.",
              )}
            </p>
          </header>

          <ol className="timeline">
            {RHYTHM.map((step, i) => (
              <li key={step.title.en} className="timeline-step reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <p className="timeline-when">{pick(step.when)}</p>
                <div className="timeline-body">
                  <h3>{pick(step.title)}</h3>
                  <p>{pick(step.text)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Slots */}
      <section id="slots" className="section theme-wine slots">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Quatre places, <em>remplies peu à peu.</em>
                </>
              ) : (
                <>
                  Four places, <em>slowly filled.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Each place is one woman’s full package and six months of follow-up. As a place is covered, it is marked here. You can cover one place, or give any amount toward the pilot.",
                "Chaque place correspond au paquet complet d’une femme et à six mois de suivi. Dès qu’une place est couverte, elle est marquée ici. Vous pouvez couvrir une place ou donner tout montant pour le pilote.",
              )}
            </p>
          </header>

          <div className="slots-grid">
            <ul className="places reveal" aria-live="polite">
              {PLACES.map((funded, i) => (
                <li key={i} className={`place${funded ? " is-supported" : ""}`}>
                  <span className="place-name">{PLACE_NAMES[lang][i] ?? `Place ${i + 1}`}</span>
                  <span className="place-state">
                    <span className="place-dot" aria-hidden="true" />
                    {funded ? t("Supported", "Parrainée") : t("Still open", "Encore ouverte")}
                  </span>
                </li>
              ))}
            </ul>

            <div className="slots-cta reveal" style={{ transitionDelay: "100ms" }}>
              <h3 className="display">
                {allSupported
                  ? t("All four places are supported. Thank you.", "Les quatre places sont parrainées. Merci.")
                  : t("Ask about a place", "Se renseigner sur une place")}
              </h3>
              <p>
                {t(
                  "Write to us with the place you have in mind, or with any question about giving toward the pilot. Every gift is receipted and every supporter receives monthly updates.",
                  "Écrivez-nous en précisant la place qui vous intéresse, ou pour toute question sur un don au pilote. Chaque don est reçu contre reçu et chaque soutien reçoit des nouvelles mensuelles.",
                )}
              </p>
              <ContactActions
                subject="Euleebene Global Outreach: A place in the Lomé pilot"
                whatsappText="Hello Euleebene Global Outreach, I would like to ask about a place in the Lomé pilot."
                emailLabel={t("Ask about a place", "Poser une question")}
                tone="dark"
              />
              <p className="slots-alt">
                {t("Prefer to see the giving page first?", "Vous préférez d’abord voir la page des dons ?")}{" "}
                <Link href="/give" className="text-link">
                  {t("Go to giving", "Aller à l’espace don")}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Care / accountability */}
      <section id="report" className="section theme-paper">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Tenus avec <em>soin et par écrit.</em>
                </>
              ) : (
                <>
                  Held with <em>care and paper.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Trust is built on records, not promises. This is how the pilot keeps faith with the women it serves and the people who fund it.",
                "La confiance se construit sur des traces, pas sur des promesses. Voici comment le pilote honore la confiance des femmes accompagnées et de ceux qui le financent.",
              )}
            </p>
          </header>

          <div className="care-grid">
            {CARE.map((item, i) => (
              <article key={item.title.en} className="care-item reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="step-icon" aria-hidden="true">
                  <Icon name={item.icon} size={24} />
                </span>
                <h3>{pick(item.title)}</h3>
                <p>{pick(item.text)}</p>
              </article>
            ))}
          </div>

          <div className="cta-band reveal">
            <div>
              <h2 className="display">
                {fr ? (
                  <>
                    Le pilote commence en <em>janvier 2027.</em>
                  </>
                ) : (
                  <>
                    The pilot begins in <em>January 2027.</em>
                  </>
                )}
              </h2>
              <p>
                {t(
                  "Stand with the four women of the first seed. Give, serve or partner as you are able.",
                  "Tenez-vous aux côtés des quatre femmes de la première graine. Donnez, servez ou devenez partenaire selon vos moyens.",
                )}
              </p>
            </div>
            <div className="cta-band-actions">
              <Link href="/give" className="btn btn-gold btn-lg">
                {t("Support the pilot", "Soutenir le pilote")}
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="/get-involved" className="text-link">
                {t("Explore ways to help", "Découvrir les façons d’aider")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <VerseBanner />
    </>
  );
}
