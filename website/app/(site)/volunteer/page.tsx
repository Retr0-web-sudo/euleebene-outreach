"use client";

import Link from "next/link";
import { useLang, PageMeta } from "@/lib/i18n";
import { VOLUNTEER_ROLES } from "@/lib/site";
import { Icon, type IconName } from "@/components/Art";
import { Scenery } from "@/components/Scenery";
import { VerseBanner } from "@/components/Verse";
import { ContactActions } from "@/components/ContactBits";
import VolunteerForm from "@/components/forms/VolunteerForm";

const META = {
  en: {
    title: "Volunteer · Lend your hands for a season",
    desc: "Offer your professional skills through Euleebene Global Outreach, a charity foundation, and its undertaking Hope For The Depressed Woman Projects. Roles for psychologists, counsellors, doctors, nurses, legal advisors, business mentors, social workers and logistics helpers.",
  },
  fr: {
    title: "S’engager · Prêter vos mains pour une saison",
    desc: "Offrez vos compétences professionnelles par Euleebene Global Outreach, fondation caritative, et son projet Hope For The Depressed Woman Projects. Rôles pour psychologues, conseillers, médecins, infirmiers, juristes, mentors, travailleurs sociaux et aides logistiques.",
  },
};

const ROLE_ICONS: Record<string, IconName> = {
  counsellor: "candle",
  medical: "heart",
  livelihood: "sprout",
  legal: "shield",
  casework: "file",
  logistics: "door",
};

const APPLY_STEPS: { title: { en: string; fr: string }; text: { en: string; fr: string } }[] = [
  {
    title: { en: "Tell us about yourself.", fr: "Parlez-nous de vous." },
    text: {
      en: "Send the short form with the role that interests you and how you could help.",
      fr: "Envoyez le court formulaire avec le rôle qui vous intéresse et la manière dont vous pourriez aider.",
    },
  },
  {
    title: { en: "We talk it through.", fr: "Nous en parlons." },
    text: {
      en: "A conversation about your experience, your availability, and how we keep women safe.",
      fr: "Un échange sur votre expérience, vos disponibilités et la manière dont nous protégeons les femmes.",
    },
  },
  {
    title: { en: "Begin with support.", fr: "Commencer accompagné." },
    text: {
      en: "Before any placement we agree on the role, its boundaries, and who will support and supervise you.",
      fr: "Avant tout engagement, nous convenons du rôle, de ses limites et de la personne qui vous soutiendra et vous encadrera.",
    },
  },
];

export default function VolunteerPage() {
  const { t, lang, pick } = useLang();
  const fr = lang === "fr";

  return (
    <>
      <PageMeta meta={META} />
      <section className="page-hero page-hero-volunteer" aria-labelledby="volunteer-title">
        <div className="page-hero-scene" aria-hidden="true">
          <Scenery variant="grove" />
        </div>
        <div className="page-hero-veil" aria-hidden="true" />
        <div className="wrap page-hero-grid">
          <div className="page-hero-copy">
            <nav className="crumbs" aria-label={t("Breadcrumb", "Fil d’Ariane")}>
              <Link href="/">{t("Home", "Accueil")}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/get-involved">{t("Get involved", "S’impliquer")}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t("Volunteer", "S’engager")}</span>
            </nav>
            <h1 id="volunteer-title" className="display page-hero-title">
              {fr ? (
                <>
                  Prêtez vos mains <em>pour une saison.</em>
                </>
              ) : (
                <>
                  Lend your hands <em>for a season.</em>
                </>
              )}
            </h1>
            <p className="page-hero-lede">
              {t(
                "Offer your skills to a woman in crisis: listening, medical care, legal guidance, business mentoring or practical help.",
                "Offrez vos compétences à une femme en crise : écoute, soins médicaux, conseil juridique, mentorat ou aide pratique.",
              )}
            </p>
            <div className="hero-actions">
              <Link href="#apply" className="btn btn-gold btn-lg">
                {t("Start an application", "Proposer ma candidature")}
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="#roles" className="text-link">
                {t("See the six roles", "Voir les six rôles")}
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
            <span>{t("Current undertaking", "Projet actuel")}</span>
            Hope For The Depressed Woman Projects
          </p>
          <p>
            <span>{t("Where the foundation works", "Où œuvre la fondation")}</span>
            {t("Accra, Ghana · Lomé, Togo", "Accra, Ghana · Lomé, Togo")}
          </p>
        </div>
      </section>

      <section id="roles" className="section theme-paper">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Six façons de <em>servir.</em>
                </>
              ) : (
                <>
                  Six ways to <em>serve.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Every role is matched with care. You do not need to be perfect; you need to be dependable, teachable and kind.",
                "Chaque rôle est proposé avec soin. Vous n’avez pas besoin d’être parfait, mais fiable, disponible pour apprendre et bienveillant.",
              )}
            </p>
          </header>

          <div className="role-list">
            {VOLUNTEER_ROLES.map((role, i) => (
              <article
                key={role.id}
                id={role.id}
                className="role reveal"
                style={{ transitionDelay: `${Math.min(i, 2) * 60}ms` }}
              >
                <div className="role-head">
                  <div className="role-title-row">
                    <span className="role-icon" aria-hidden="true">
                      <Icon name={ROLE_ICONS[role.id] || "heart"} size={22} />
                    </span>
                    <span className="role-tag">{pick(role.tag)}</span>
                  </div>
                  <h3 className="display">{pick(role.title)}</h3>
                  <p className="role-fit">{pick(role.fit)}</p>
                </div>
                <div className="role-body">
                  <p>{pick(role.text)}</p>
                  <Link href={`#apply-form`} className="role-ask">
                    {t("Ask about this role", "Se renseigner sur ce rôle")}
                    <Icon name="arrow" size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="section theme-sand">
        <div className="wrap apply-grid">
          <div className="apply-info reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Comment se déroule <em>une candidature.</em>
                </>
              ) : (
                <>
                  How applying <em>works.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "We take time to place the right person in the right role. Professional roles are matched with qualified or supervised people.",
                "Nous prenons le temps de placer la bonne personne au bon endroit. Les rôles professionnels sont confiés à des personnes qualifiées ou encadrées.",
              )}
            </p>
            <ol className="simple-steps">
              {APPLY_STEPS.map((step) => (
                <li key={step.title.en}>
                  <span className="simple-step-mark" aria-hidden="true">
                    <Icon name="check" size={16} />
                  </span>
                  <div>
                    <h3>{pick(step.title)}</h3>
                    <p>{pick(step.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="apply-small">
              {t(
                "Not sure which role fits? Choose “Wherever I am most useful” in the form, and tell us a little about yourself.",
                "Vous hésitez entre plusieurs rôles ? Choisissez « Là où je serai le plus utile » dans le formulaire et dites-nous quelques mots sur vous.",
              )}
            </p>
          </div>

          <div className="apply-form-col reveal" id="apply-form" style={{ transitionDelay: "100ms" }}>
            <h2 className="display form-title">
              {fr ? (
                <>
                  Proposer <em>vos services.</em>
                </>
              ) : (
                <>
                  Apply to <em>serve.</em>
                </>
              )}
            </h2>
            <p className="form-intro">
              {t(
                "It takes a few minutes. We read every application personally.",
                "Cela prend quelques minutes. Nous lisons chaque candidature personnellement.",
              )}
            </p>
            <VolunteerForm />
          </div>
        </div>
      </section>

      <section className="section theme-paper section-tight-top">
        <div className="wrap">
          <div className="contact-band reveal">
            <div>
              <h3 className="display contact-title">
                {t("Questions before you apply?", "Des questions avant de vous proposer ?")}
              </h3>
              <p>
                {t(
                  "Write to us and we will answer honestly, without any obligation.",
                  "Écrivez-nous et nous vous répondrons honnêtement, sans aucun engagement.",
                )}
              </p>
            </div>
            <ContactActions
              tone="light"
              subject="Euleebene Global Outreach: Question about volunteering"
              whatsappText="Hello Euleebene Global Outreach, I have a question about volunteering."
              emailLabel={t("Write to the team", "Écrire à l’équipe")}
            />
          </div>
        </div>
      </section>

      <VerseBanner />
    </>
  );
}
