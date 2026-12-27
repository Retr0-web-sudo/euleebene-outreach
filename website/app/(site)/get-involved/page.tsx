"use client";

import Link from "next/link";
import { useLang, PageMeta } from "@/lib/i18n";
import { Icon } from "@/components/Art";
import { Scenery } from "@/components/Scenery";
import { VerseBanner } from "@/components/Verse";
import { ContactActions } from "@/components/ContactBits";

const META = {
  en: {
    title: "Get involved · Give, volunteer or partner",
    desc: "Stand with women in distress: give with purpose, offer your professional skills as a volunteer, or partner as a church, organisation, business or foundation.",
  },
  fr: {
    title: "S’impliquer · Donner, s’engager ou devenir partenaire",
    desc: "Tenez-vous aux côtés des femmes en détresse : donnez avec sens, offrez vos compétences de professionnel ou devenez partenaire.",
  },
};

export default function GetInvolvedPage() {
  const { t, lang } = useLang();
  const fr = lang === "fr";

  return (
    <>
      <PageMeta meta={META} />
      <section className="page-hero page-hero-involved" aria-labelledby="involved-title">
        <div className="page-hero-scene" aria-hidden="true">
          <Scenery variant="dawn" />
        </div>
        <div className="page-hero-veil" aria-hidden="true" />
        <div className="wrap page-hero-grid">
          <div className="page-hero-copy">
            <nav className="crumbs" aria-label={t("Breadcrumb", "Fil d’Ariane")}>
              <Link href="/">{t("Home", "Accueil")}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t("Get involved", "S’impliquer")}</span>
            </nav>
            <h1 id="involved-title" className="display page-hero-title">
              {fr ? (
                <>
                  Tenez-vous à ses côtés, <em>à votre manière.</em>
                </>
              ) : (
                <>
                  Stand with her, <em>your way.</em>
                </>
              )}
            </h1>
            <p className="page-hero-lede">
              {t(
                "There is a place for your prayers, your skills, your network and your resources. Give, volunteer or partner with Euleebene Global Outreach, a charity foundation, and its undertaking Hope For The Depressed Woman Projects.",
                "Il y a une place pour vos prières, vos compétences, votre réseau et vos ressources. Donnez, engagez-vous ou devenez partenaire d’Euleebene Global Outreach, fondation caritative, et de son projet Hope For The Depressed Woman Projects.",
              )}
            </p>
            <div className="hero-actions">
              <Link href="#ways" className="btn btn-gold btn-lg">
                {t("Find your way in", "Trouver votre place")}
                <Icon name="arrow" size={18} />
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

      <section id="ways" className="section theme-paper">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Trois portes, <em>un même amour.</em>
                </>
              ) : (
                <>
                  Three doors, <em>one same love.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "You do not need to do everything. Choose the door that fits your hands, your calendar and your heart, and we will walk the rest with you.",
                "Vous n’avez pas à tout faire. Choisissez la porte qui correspond à vos mains, à votre agenda et à votre cœur, et nous ferons le reste du chemin avec vous.",
              )}
            </p>
          </header>

          <div className="ways">
            <article className="way reveal">
              <span className="way-icon" aria-hidden="true">
                <Icon name="heart" size={28} />
              </span>
              <h3 className="display way-title">{t("Give", "Donner")}</h3>
              <p className="way-text">
                {t(
                  "Make a one-time or monthly pledge, choose where it goes, and receive clear updates on what it made possible.",
                  "Faites une promesse ponctuelle ou mensuelle, choisissez sa destination et recevez des nouvelles claires sur ce qu’elle a rendu possible.",
                )}
              </p>
              <ul className="way-list">
                <li>{t("A simple giving pledge form", "Un formulaire simple de promesse de don")}</li>
                <li>{t("Bank, mobile money, international and online giving", "Virement, mobile money, don international et en ligne")}</li>
                <li>{t("Receipts, monthly updates and a final report", "Reçus, nouvelles mensuelles et rapport final")}</li>
              </ul>
              <Link href="/give" className="way-link">
                {t("Go to giving", "Aller à l’espace don")}
                <Icon name="arrow" size={18} />
              </Link>
            </article>

            <article className="way reveal" style={{ transitionDelay: "90ms" }}>
              <span className="way-icon" aria-hidden="true">
                <Icon name="candle" size={28} />
              </span>
              <h3 className="display way-title">{t("Volunteer", "S’engager")}</h3>
              <p className="way-text">
                {t(
                  "Offer your professional skill for a season. Each role has a clear fit, and every placement is agreed and supported.",
                  "Offrez vos compétences professionnelles pour une saison. Chaque rôle a un profil clair, et chaque engagement est convenu et accompagné.",
                )}
              </p>
              <ul className="way-list">
                <li>{t("Psychologist or counsellor", "Psychologue ou conseiller")}</li>
                <li>{t("Doctor, nurse, legal advisor, social worker", "Médecin, infirmier, conseiller juridique, travailleur social")}</li>
                <li>{t("Business mentor and logistics helper", "Mentor en activité et aide logistique")}</li>
              </ul>
              <Link href="/volunteer" className="way-link">
                {t("See the six roles", "Voir les six rôles")}
                <Icon name="arrow" size={18} />
              </Link>
            </article>

            <article className="way reveal" style={{ transitionDelay: "180ms" }}>
              <span className="way-icon" aria-hidden="true">
                <Icon name="leaf" size={28} />
              </span>
              <h3 className="display way-title">{t("Partner", "Devenir partenaire")}</h3>
              <p className="way-text">
                {t(
                  "Bring your community, your people or your resources alongside the pilot. Partnership is practical and written down.",
                  "Apportez votre communauté, vos personnes ou vos ressources aux côtés du pilote. Le partenariat est concret et mis par écrit.",
                )}
              </p>
              <ul className="way-list">
                <li>{t("Churches and faith communities", "Églises et communautés de foi")}</li>
                <li>{t("NGOs and community organisations", "ONG et organisations communautaires")}</li>
                <li>{t("Businesses, foundations and individual partners", "Entreprises, fondations et partenaires individuels")}</li>
              </ul>
              <Link href="/partner" className="way-link">
                {t("Explore partnership", "Découvrir le partenariat")}
                <Icon name="arrow" size={18} />
              </Link>
            </article>
          </div>

          <div className="contact-band reveal">
            <div>
              <h3 className="display contact-title">
                {t("Still praying about it?", "Vous y réfléchissez encore ?")}
              </h3>
              <p>
                {t(
                  "Tell us a little about what you have in mind. We will help you find the way that fits.",
                  "Dites-nous en quelques mots ce que vous envisagez. Nous vous aiderons à trouver la manière qui vous convient.",
                )}
              </p>
            </div>
            <ContactActions
              tone="light"
              subject="Euleebene Global Outreach: I would like to get involved"
              whatsappText="Hello Euleebene Global Outreach, I would like to get involved."
              emailLabel={t("Write to the team", "Écrire à l’équipe")}
            />
          </div>
        </div>
      </section>

      <VerseBanner />
    </>
  );
}
