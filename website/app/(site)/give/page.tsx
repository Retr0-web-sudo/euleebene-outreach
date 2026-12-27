"use client";

import Link from "next/link";
import { useLang, PageMeta } from "@/lib/i18n";
import { Icon } from "@/components/Art";
import { Scenery } from "@/components/Scenery";
import { VerseBanner } from "@/components/Verse";
import DonateForm from "@/components/forms/DonateForm";
import GiveMethods from "@/components/GiveMethods";

const META = {
  en: {
    title: "Give · Water for dry roots",
    desc: "Give once or monthly to Euleebene Global Outreach, a charity foundation, toward its undertaking Hope For The Depressed Woman Projects. Record a giving pledge, see what your gift makes possible, and learn how every gift is receipted and reported.",
  },
  fr: {
    title: "Donner · De l’eau pour des racines assoiffées",
    desc: "Donnez une fois ou chaque mois à Euleebene Global Outreach, fondation caritative, pour son projet Hope For The Depressed Woman Projects. Enregistrez une promesse de don, découvrez ce que votre don rend possible et comment chaque don est reçu et rapporté.",
  },
};

const IMPACT: { icon: "heart" | "shield" | "candle" | "sprout" | "file"; title: { en: string; fr: string }; text: { en: string; fr: string } }[] = [
  {
    icon: "heart",
    title: { en: "Urgent relief", fr: "Secours urgent" },
    text: {
      en: "Food, clothing and essential supplies for a woman and her children.",
      fr: "Nourriture, vêtements et produits essentiels pour une femme et ses enfants.",
    },
  },
  {
    icon: "shield",
    title: { en: "Safe passage", fr: "Un chemin sûr" },
    text: {
      en: "Safe transport, or a contribution toward a safer place to stay.",
      fr: "Transport sûr, ou contribution à un hébergement plus sûr.",
    },
  },
  {
    icon: "candle",
    title: { en: "Care for body and mind", fr: "Soin du corps et de l’esprit" },
    text: {
      en: "Medical care, medicine, and access to counselling or psychosocial support.",
      fr: "Soins médicaux, médicaments et accès à un accompagnement psychologique ou psychosocial.",
    },
  },
  {
    icon: "sprout",
    title: { en: "A new start", fr: "Un nouveau départ" },
    text: {
      en: "A seed for a small trade, trading supplies or tools, with mentoring to help it grow.",
      fr: "Une amorce pour un petit commerce, des marchandises ou des outils, avec un accompagnement pour les faire fructifier.",
    },
  },
  {
    icon: "file",
    title: { en: "Follow-up that lasts", fr: "Un suivi qui dure" },
    text: {
      en: "Monthly visits and calls, a written support file, and a full report at the end of the pilot.",
      fr: "Visites et appels mensuels, un dossier de suivi écrit et un rapport complet à la fin du pilote.",
    },
  },
];

const HOW: { title: { en: string; fr: string }; text: { en: string; fr: string } }[] = [
  {
    title: { en: "Make your pledge.", fr: "Faites votre promesse." },
    text: {
      en: "Use the form on this page. Choose how often, where it goes and how you would like to give. No payment is taken on this page.",
      fr: "Utilisez le formulaire de cette page. Choisissez la fréquence, la destination et le moyen de donner. Aucun paiement n’est prélevé sur cette page.",
    },
  },
  {
    title: { en: "We confirm with you.", fr: "Nous confirmons avec vous." },
    text: {
      en: "A member of the team contacts you to confirm the details and the giving method that suits you.",
      fr: "Un membre de l’équipe vous contacte pour confirmer les détails et le moyen de don qui vous convient.",
    },
  },
  {
    title: { en: "Your gift goes to work.", fr: "Votre don se met au travail." },
    text: {
      en: "Every gift is receipted, recorded, and directed to the purpose you chose.",
      fr: "Chaque don est reçu contre reçu, enregistré et affecté à la destination que vous avez choisie.",
    },
  },
  {
    title: { en: "You hear what changed.", fr: "Vous savez ce qui a changé." },
    text: {
      en: "You receive an acknowledgment, monthly updates on the pilot, and a full report at month six.",
      fr: "Vous recevez un accusé de réception, des nouvelles mensuelles du pilote et un rapport complet au sixième mois.",
    },
  },
];

export default function GivePage() {
  const { t, lang, pick } = useLang();
  const fr = lang === "fr";

  return (
    <>
      <PageMeta meta={META} />
      <section className="page-hero page-hero-give" aria-labelledby="give-title">
        <div className="page-hero-scene" aria-hidden="true">
          <Scenery variant="water" stars={false} />
        </div>
        <div className="page-hero-veil" aria-hidden="true" />
        <div className="wrap page-hero-grid">
          <div className="page-hero-copy">
            <nav className="crumbs" aria-label={t("Breadcrumb", "Fil d’Ariane")}>
              <Link href="/">{t("Home", "Accueil")}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/get-involved">{t("Get involved", "S’impliquer")}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t("Give", "Donner")}</span>
            </nav>
            <h1 id="give-title" className="display page-hero-title">
              {fr ? (
                <>
                  Votre don devient <em>de l’eau pour des racines assoiffées.</em>
                </>
              ) : (
                <>
                  Your gift becomes <em>water for dry roots.</em>
                </>
              )}
            </h1>
            <p className="page-hero-lede">
              {t(
                "Give once or monthly, as you are able. A member of the team will confirm your gift personally.",
                "Donnez une fois ou chaque mois, selon vos moyens. Un membre de l’équipe confirmera personnellement votre don.",
              )}
            </p>
            <div className="hero-actions">
              <Link href="#pledge" className="btn btn-gold btn-lg">
                {t("Make a pledge", "Faire une promesse")}
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="#impact" className="text-link">
                {t("See what your gift does", "Voir ce que votre don permet")}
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

      <section id="impact" className="section theme-paper">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Ce que votre don <em>rend possible.</em>
                </>
              ) : (
                <>
                  What your gift makes <em>possible.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Every package is adapted to one woman’s real situation, agreed with her, and recorded in her support file. These are the purposes your giving can serve.",
                "Chaque paquet s’adapte à la situation réelle d’une femme, se convient avec elle et s’inscrit dans son dossier de suivi. Voici les usages que votre don peut servir.",
              )}
            </p>
          </header>

          <div className="impact-grid">
            {IMPACT.map((item, i) => (
              <article key={item.title.en} className="impact reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="step-icon" aria-hidden="true">
                  <Icon name={item.icon} size={24} />
                </span>
                <h3>{pick(item.title)}</h3>
                <p>{pick(item.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-giving" className="section theme-sand">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Comment se passe <em>un don.</em>
                </>
              ) : (
                <>
                  How giving <em>works.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "No pressure, no hidden steps. From your first message to the final report, here is what happens.",
                "Sans pression ni étape cachée. De votre premier message au rapport final, voici ce qui se passe.",
              )}
            </p>
          </header>
          <ol className="how-grid">
            {HOW.map((step, i) => (
              <li key={step.title.en} className="how-item reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="how-mark" aria-hidden="true" />
                <h3>{pick(step.title)}</h3>
                <p>{pick(step.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pledge" className="section theme-paper give-section">
        <div className="wrap give-grid">
          <div className="give-methods reveal" id="methods">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Donner <em>directement.</em>
                </>
              ) : (
                <>
                  Give <em>directly.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "The details on file are listed here. Where a detail is still being confirmed, it appears in brackets and the pledge form below is the safest way to begin.",
                "Les coordonnées enregistrées sont listées ici. Lorsqu’une information est encore en cours de confirmation, elle apparaît entre crochets et le formulaire ci-contre reste le moyen le plus sûr de commencer.",
              )}
            </p>
            <GiveMethods />
          </div>

          <div className="give-form-col reveal" id="give-form" style={{ transitionDelay: "100ms" }}>
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Faire une <em>promesse de don.</em>
                </>
              ) : (
                <>
                  Make a giving <em>pledge.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Tell us how you would like to help. Your pledge is recorded securely and a member of the team will reply personally.",
                "Dites-nous comment vous souhaitez aider. Votre promesse est enregistrée en sécurité et un membre de l’équipe vous répondra personnellement.",
              )}
            </p>
            <DonateForm />
          </div>
        </div>
      </section>

      <VerseBanner />
    </>
  );
}
