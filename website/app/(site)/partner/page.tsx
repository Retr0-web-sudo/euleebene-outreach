"use client";

import Link from "next/link";
import { useLang, PageMeta } from "@/lib/i18n";
import { PARTNER_LANES } from "@/lib/site";
import { Icon, type IconName } from "@/components/Art";
import { Scenery } from "@/components/Scenery";
import { VerseBanner } from "@/components/Verse";
import PartnerForm from "@/components/forms/PartnerForm";

const META = {
  en: {
    title: "Partner · Grow something together",
    desc: "Churches, community organisations, businesses and foundations: partner with Euleebene Global Outreach, a charity foundation, and its undertaking Hope For The Depressed Woman Projects through referrals, resources, mentoring, training and prayer.",
  },
  fr: {
    title: "Devenir partenaire · Grandir ensemble",
    desc: "Églises, organisations communautaires, entreprises et fondations : devenez partenaire d’Euleebene Global Outreach, fondation caritative, et de son projet Hope For The Depressed Woman Projects par les orientations, les ressources, le mentorat, la formation et la prière.",
  },
};

const LANE_ICONS: Record<string, IconName> = {
  church: "candle",
  ngo: "shield",
  business: "sprout",
  foundation: "leaf",
};

const PARTNER_STEPS: { title: { en: string; fr: string }; text: { en: string; fr: string } }[] = [
  {
    title: { en: "Talk.", fr: "Se parler." },
    text: {
      en: "Tell us where you work, who you serve, and what you could offer.",
      fr: "Dites-nous où vous travaillez, qui vous servez et ce que vous pourriez apporter.",
    },
  },
  {
    title: { en: "Agree.", fr: "S’accorder." },
    text: {
      en: "We choose the lane that fits and write down what each side will do, and what we will not promise.",
      fr: "Nous choisissons le volet qui convient et écrivons ce que chaque partie fera, et ce que nous ne promettrons pas.",
    },
  },
  {
    title: { en: "Walk together.", fr: "Marcher ensemble." },
    text: {
      en: "Referrals, people, training or resources begin to flow. We review together and report honestly.",
      fr: "Les orientations, les personnes, la formation ou les ressources commencent à circuler. Nous faisons le point ensemble et rendons compte honnêtement.",
    },
  },
];

export default function PartnerPage() {
  const { t, lang, pick } = useLang();
  const fr = lang === "fr";

  return (
    <>
      <PageMeta meta={META} />
      <section className="page-hero page-hero-partner" aria-labelledby="partner-title">
        <div className="page-hero-scene" aria-hidden="true">
          <Scenery variant="path" stars={false} />
        </div>
        <div className="page-hero-veil" aria-hidden="true" />
        <div className="wrap page-hero-grid">
          <div className="page-hero-copy">
            <nav className="crumbs" aria-label={t("Breadcrumb", "Fil d’Ariane")}>
              <Link href="/">{t("Home", "Accueil")}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/get-involved">{t("Get involved", "S’impliquer")}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t("Partner", "Devenir partenaire")}</span>
            </nav>
            <h1 id="partner-title" className="display page-hero-title">
              {fr ? (
                <>
                  Faire grandir quelque chose <em>ensemble.</em>
                </>
              ) : (
                <>
                  Grow something <em>together.</em>
                </>
              )}
            </h1>
            <p className="page-hero-lede">
              {t(
                "Churches, community organisations, businesses and foundations: stand with women in distress through referrals, resources, mentoring and prayer.",
                "Églises, organisations communautaires, entreprises et fondations : tenez-vous aux côtés des femmes en détresse par les orientations, les ressources, le mentorat et la prière.",
              )}
            </p>
            <div className="hero-actions">
              <Link href="#partner-form" className="btn btn-gold btn-lg">
                {t("Start a conversation", "Commencer la conversation")}
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="#lanes" className="text-link">
                {t("See the four lanes", "Voir les quatre volets")}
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

      <section id="lanes" className="section theme-paper">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Quatre volets, <em>un même but.</em>
                </>
              ) : (
                <>
                  Four lanes, <em>one purpose.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Partnership is practical. Each lane names what a partner can actually do with us, starting from what you already have.",
                "Le partenariat est concret. Chaque volet précise ce qu’un partenaire peut réellement faire avec nous, à partir de ce qu’il a déjà.",
              )}
            </p>
          </header>

          <div className="lane-grid">
            {PARTNER_LANES.map((lane, i) => (
              <article key={lane.id} className="lane reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <div className="lane-head">
                  <span className="lane-icon" aria-hidden="true">
                    <Icon name={LANE_ICONS[lane.id] || "leaf"} size={24} />
                  </span>
                  <h3 className="display">{pick(lane.title)}</h3>
                </div>
                <p className="lane-text">{pick(lane.text)}</p>
                <ul className="lane-acts">
                  {lane.acts.map((act) => (
                    <li key={act.en}>
                      <Icon name="check" size={16} />
                      <span>{pick(act)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="begin" className="section theme-sand">
        <div className="wrap apply-grid">
          <div className="apply-info reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Comment naît <em>un partenariat.</em>
                </>
              ) : (
                <>
                  How partnership <em>begins.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "No long forms or binding language to begin with. We start with a conversation and agree on something real that both sides can keep.",
                "Pas de longs formulaires ni d’engagement contraignant pour commencer. Nous débutons par une conversation et convenons de quelque chose de réel que chaque partie peut tenir.",
              )}
            </p>
            <ol className="simple-steps">
              {PARTNER_STEPS.map((step) => (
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
                "We coordinate rather than duplicate, and we never share a woman’s story without her written consent.",
                "Nous coordonnons plutôt que de dupliquer, et nous ne partageons jamais l’histoire d’une femme sans son consentement écrit.",
              )}
            </p>
          </div>

          <div className="apply-form-col reveal" id="partner-form" style={{ transitionDelay: "100ms" }}>
            <h2 className="display form-title">
              {fr ? (
                <>
                  Commencer la <em>conversation.</em>
                </>
              ) : (
                <>
                  Begin the <em>conversation.</em>
                </>
              )}
            </h2>
            <p className="form-intro">
              {t(
                "A few lines are enough. We will take it from there, personally.",
                "Quelques lignes suffisent. Nous prendrons le relais, personnellement.",
              )}
            </p>
            <PartnerForm />
          </div>
        </div>
      </section>

      <VerseBanner />
    </>
  );
}
