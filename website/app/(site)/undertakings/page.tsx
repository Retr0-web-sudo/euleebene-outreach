"use client";

import Link from "next/link";
import { useLang, PageMeta } from "@/lib/i18n";
import { BRAND, CRITERIA, HELP_STEPS } from "@/lib/site";
import { Icon } from "@/components/Art";
import { Scenery } from "@/components/Scenery";
import StructureMap from "@/components/StructureMap";
import { VerseBanner } from "@/components/Verse";

const META = {
  en: {
    title: "Undertakings · The work the foundation carries",
    desc: "Hope For The Depressed Woman Projects is one of the project undertakings of Euleebene Global Outreach, a charity foundation. Its first pilot begins in Lomé, Togo, in January 2027.",
  },
  fr: {
    title: "Projets portés · L’œuvre que la fondation porte",
    desc: "Hope For The Depressed Woman Projects est l’un des projets d’Euleebene Global Outreach, fondation caritative. Son premier pilote commence à Lomé, au Togo, en janvier 2027.",
  },
};

const FUTURE_POINTS: Array<{ title: { en: string; fr: string }; text: { en: string; fr: string } }> = [
  {
    title: { en: "It will be named, not implied.", fr: "Il sera nommé, pas suggéré." },
    text: {
      en: "Every undertaking of the foundation will have a name, a place and a person accountable for it.",
      fr: "Chaque projet de la fondation aura un nom, un lieu et une personne responsable devant rendre compte.",
    },
  },
  {
    title: { en: "It will start from a real, local need.", fr: "Il partira d’un besoin réel et local." },
    text: {
      en: "New works will grow from situations we have seen and heard, with local referrals and written criteria.",
      fr: "Les nouvelles œuvres naîtront de situations vues et entendues, avec des orientations locales et des critères écrits.",
    },
  },
  {
    title: { en: "It will report on a set rhythm.", fr: "Il rendra compte à un rythme fixé." },
    text: {
      en: "Monthly updates, a written report at the end, and the same promise: her story stays hers.",
      fr: "Des nouvelles mensuelles, un rapport écrit à la fin, et la même promesse : son histoire lui appartient.",
    },
  },
];

export default function UndertakingsPage() {
  const { t, lang, pick } = useLang();
  const fr = lang === "fr";

  return (
    <>
      <PageMeta meta={META} />
      {/* Hero */}
      <section className="page-hero page-hero-undertakings" aria-labelledby="undertakings-title">
        <div className="page-hero-scene" aria-hidden="true">
          <Scenery variant="grove" />
        </div>
        <div className="page-hero-veil" aria-hidden="true" />
        <div className="wrap page-hero-grid">
          <div className="page-hero-copy">
            <nav className="crumbs" aria-label={t("Breadcrumb", "Fil d’Ariane")}>
              <Link href="/">{t("Home", "Accueil")}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t("Undertakings", "Projets portés")}</span>
            </nav>
            <h1 id="undertakings-title" className="display page-hero-title">
              {fr ? (
                <>
                  L’œuvre que la fondation <em>porte.</em>
                </>
              ) : (
                <>
                  The work the foundation <em>carries.</em>
                </>
              )}
            </h1>
            <p className="page-hero-lede">
              {t(
                "Euleebene Global Outreach is a charity foundation. Its current undertaking is Hope For The Depressed Woman Projects, beginning with a small pilot in Lomé, Togo.",
                "Euleebene Global Outreach est une fondation caritative. Son projet actuel est Hope For The Depressed Woman Projects, qui commence par un petit pilote à Lomé, au Togo.",
              )}
            </p>
            <div className="hero-actions">
              <Link href="#hope" className="btn btn-gold btn-lg">
                {t("Meet the undertaking", "Découvrir le projet")}
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="#structure" className="text-link">
                {t("See how it fits under the foundation", "Voir sa place dans la fondation")}
              </Link>
            </div>
          </div>
        </div>
        <div className="wrap page-hero-meta">
          <p>
            <span>{t("Charity foundation", "Fondation caritative")}</span>
            {BRAND.foundation}
          </p>
          <p>
            <span>{t("Current project undertaking", "Projet actuel")}</span>
            {BRAND.undertaking}
          </p>
          <p>
            <span>{t("Where the foundation works", "Où œuvre la fondation")}</span>
            {pick(BRAND.reach)}
          </p>
        </div>
      </section>

      {/* Structure */}
      <section id="structure" className="section theme-paper">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Une fondation, <em>un projet actuel.</em>
                </>
              ) : (
                <>
                  One foundation, <em>one current undertaking.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "The foundation carries the trust and the charge. An undertaking carries a single work. Every gift, promise and report is held by the foundation.",
                "La fondation porte la confiance et la charge. Un projet porte une œuvre précise. Chaque don, chaque promesse et chaque rapport sont portés par la fondation.",
              )}
            </p>
          </header>

          <StructureMap context="undertakings" />
        </div>
      </section>

      {/* The current undertaking */}
      <section id="hope" className="section theme-sand">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Hope For The Depressed Woman <em>Projects.</em>
                </>
              ) : (
                <>
                  Hope For The Depressed Woman <em>Projects.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "A practical, personal undertaking for women broken by abuse, poverty and despair, held and accounted for by the foundation. It serves women through the situations they are living, not through labels.",
                "Un projet concret et personnel pour les femmes brisées par la violence, la pauvreté et le désespoir, porté et assumé par la fondation. Il rejoint les femmes à travers les situations qu’elles vivent, non à travers des étiquettes.",
              )}
            </p>
          </header>

          <h3 className="mini-head reveal">{t("Who the undertaking serves", "Qui le projet rejoint")}</h3>
          <div className="criteria-grid">
            {CRITERIA.map((c, i) => (
              <article key={c.icon} className="criterion reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="criterion-icon" aria-hidden="true">
                  <Icon name={c.icon} size={28} />
                </span>
                <div>
                  <h3>{pick(c.title)}</h3>
                  <p>{pick(c.text)}</p>
                </div>
              </article>
            ))}
          </div>

          <h3 className="mini-head reveal hope-steps-head">{t("How the undertaking helps", "Comment le projet aide")}</h3>
          <div className="steps-grid">
            {HELP_STEPS.map((step, i) => (
              <article key={step.title.en} className="step reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="step-icon" aria-hidden="true">
                  <Icon name={step.icon} size={26} />
                </span>
                <h3>{pick(step.title)}</h3>
                <p>{pick(step.text)}</p>
              </article>
            ))}
          </div>

          <div className="hope-pilot reveal">
            <div className="hope-pilot-copy">
              <h3 className="display">
                {fr ? (
                  <>
                    Son premier pilote : <em>Lomé, janvier 2027.</em>
                  </>
                ) : (
                  <>
                    Its first pilot: <em>Lomé, January 2027.</em>
                  </>
                )}
              </h3>
              <p>
                {t(
                  "Four women, chosen against written criteria, with six months of personal follow-up and a full report at the end. Small enough to keep every promise and account for every gift.",
                  "Quatre femmes, choisies selon des critères écrits, avec six mois de suivi personnel et un rapport complet à la fin. Assez petit pour tenir chaque promesse et rendre compte de chaque don.",
                )}
              </p>
            </div>
            <div className="hope-pilot-actions">
              <Link href="/pilot" className="btn btn-gold btn-lg">
                {t("Step inside the pilot", "Entrer dans le pilote")}
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="/give" className="text-link">
                {t("Support the pilot", "Soutenir le pilote")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Future undertakings */}
      <section id="future" className="section theme-wine future-section">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Les projets <em>à venir.</em>
                </>
              ) : (
                <>
                  Future <em>undertakings.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "We have one undertaking, and we intend to do it well. No further undertaking is announced today. When the foundation begins another, it will be described here with the same clarity: who it serves, where it starts and how it will report.",
                "Nous avons un projet, et nous voulons bien le faire. Aucun autre projet n’est annoncé aujourd’hui. Lorsque la fondation en commencera un autre, il sera décrit ici avec la même clarté : qui il rejoint, où il commence et comment il rendra compte.",
              )}
            </p>
          </header>

          <ul className="future-points">
            {FUTURE_POINTS.map((point, i) => (
              <li key={point.title.en} className="future-point reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="future-mark" aria-hidden="true">
                  <Icon name="check" size={16} />
                </span>
                <div>
                  <h3 className="display">{pick(point.title)}</h3>
                  <p>{pick(point.text)}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="cta-band reveal">
            <div>
              <h2 className="display">
                {fr ? (
                  <>
                    Une œuvre à porter, <em>une question à poser ?</em>
                  </>
                ) : (
                  <>
                    A work to carry, <em>a question to ask?</em>
                  </>
                )}
              </h2>
              <p>
                {t(
                  "Give toward the pilot, offer your skills, or bring your church, organisation or business alongside the foundation.",
                  "Donnez pour le pilote, offrez vos compétences ou apportez votre Église, votre organisation ou votre entreprise aux côtés de la fondation.",
                )}
              </p>
            </div>
            <div className="cta-band-actions">
              <Link href="/get-involved" className="btn btn-gold btn-lg">
                {t("Explore ways to help", "Découvrir les façons d’aider")}
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="/partner" className="text-link">
                {t("Partner with the foundation", "Devenir partenaire de la fondation")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <VerseBanner />
    </>
  );
}
