"use client";

import Link from "next/link";
import { useLang, PageMeta } from "@/lib/i18n";
import { BRAND, VALUES } from "@/lib/site";
import { Icon } from "@/components/Art";
import { Scenery } from "@/components/Scenery";
import { VerseBanner } from "@/components/Verse";

const META = {
  en: {
    title: "The foundation · Euleebene Global Outreach",
    desc: "Euleebene Global Outreach is a charity foundation. Learn its mission, vision, values, how it chooses project undertakings, and how Hope For The Depressed Woman Projects fits under its umbrella.",
  },
  fr: {
    title: "La fondation · Euleebene Global Outreach",
    desc: "Euleebene Global Outreach est une fondation caritative. Découvrez sa mission, sa vision, ses valeurs, comment elle choisit ses projets et la place de Hope For The Depressed Woman Projects.",
  },
};

const PILLARS: Array<{ icon: "sprout" | "lock" | "leaf"; title: { en: string; fr: string }; text: { en: string; fr: string } }> = [
  {
    icon: "sprout",
    title: { en: "It holds the mission.", fr: "Elle porte la mission." },
    text: {
      en: "The foundation keeps the mission, vision and values steady across every undertaking, so each work serves the same charge and no woman is treated as a means to an end.",
      fr: "La fondation garde la mission, la vision et les valeurs stables d’un projet à l’autre, afin que chaque œuvre serve la même charge et qu’aucune femme ne soit traitée comme un moyen.",
    },
  },
  {
    icon: "lock",
    title: { en: "It guards trust.", fr: "Elle garde la confiance." },
    text: {
      en: "Gifts, records, decisions and reports sit with the foundation, not with a single project. Every gift is receipted, every support file kept, and every supporter informed.",
      fr: "Les dons, les dossiers, les décisions et les rapports appartiennent à la fondation, pas à un seul projet. Chaque don est reçu contre reçu, chaque dossier conservé, chaque soutien informé.",
    },
  },
  {
    icon: "leaf",
    title: { en: "It lets each undertaking stay focused.", fr: "Elle laisse chaque projet rester concentré." },
    text: {
      en: "Hope For The Depressed Woman Projects does one work well. The foundation carries governance, fundraising and accountability around it, so the team can stay close to the women it serves.",
      fr: "Hope For The Depressed Woman Projects fait bien une seule chose. La fondation porte autour de lui la gouvernance, la collecte de fonds et la redevabilité, pour que l’équipe reste proche des femmes accompagnées.",
    },
  },
];

const RULES: Array<{ title: { en: string; fr: string }; text: { en: string; fr: string } }> = [
  {
    title: { en: "A real need, plainly named.", fr: "Un besoin réel, nommé simplement." },
    text: {
      en: "An undertaking starts from a situation we have seen and heard locally, not from a programme designed at a distance.",
      fr: "Un projet part d’une situation vue et entendue localement, pas d’un programme conçu à distance.",
    },
  },
  {
    title: { en: "Small enough to keep every promise.", fr: "Assez petit pour tenir chaque promesse." },
    text: {
      en: "We would rather do four things well than promise more than we can carry. A new undertaking starts small enough to report accurately.",
      fr: "Nous préférons faire quatre choses bien plutôt que promettre plus que nous ne pouvons porter. Un nouveau projet commence assez petit pour rendre compte avec exactitude.",
    },
  },
  {
    title: { en: "Local referrals, written criteria.", fr: "Orientation locale, critères écrits." },
    text: {
      en: "Women are invited through churches, community leaders and services, against criteria written down before selection begins.",
      fr: "Les femmes sont orientées par les Églises, les responsables communautaires et les services, selon des critères écrits avant le début de la sélection.",
    },
  },
  {
    title: { en: "Records, reports and a way to stop.", fr: "Des dossiers, des rapports, et la possibilité d’arrêter." },
    text: {
      en: "Every undertaking keeps support files, receives gifts through the foundation, reports at set intervals and changes course or ends if it cannot deliver.",
      fr: "Chaque projet tient des dossiers de suivi, reçoit les dons par la fondation, rend compte à intervalles fixes et change de cap ou s’arrête s’il ne peut pas tenir ses engagements.",
    },
  },
];

export default function FoundationPage() {
  const { t, lang, pick } = useLang();
  const fr = lang === "fr";

  return (
    <>
      <PageMeta meta={META} />
      {/* Hero */}
      <section className="page-hero page-hero-foundation" aria-labelledby="foundation-title">
        <div className="page-hero-scene" aria-hidden="true">
          <Scenery variant="path" />
        </div>
        <div className="page-hero-veil" aria-hidden="true" />
        <div className="wrap page-hero-grid">
          <div className="page-hero-copy">
            <nav className="crumbs" aria-label={t("Breadcrumb", "Fil d’Ariane")}>
              <Link href="/">{t("Home", "Accueil")}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t("Foundation", "Fondation")}</span>
            </nav>
            <h1 id="foundation-title" className="display page-hero-title">
              {fr ? (
                <>
                  Une fondation, et l’œuvre <em>qu’elle porte.</em>
                </>
              ) : (
                <>
                  A foundation, and the work <em>it carries.</em>
                </>
              )}
            </h1>
            <p className="page-hero-lede">{pick(BRAND.positioning)}</p>
            <div className="hero-actions">
              <Link href="/undertakings" className="btn btn-gold btn-lg">
                {t("See the undertakings", "Voir les projets portés")}
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="#page-verse" className="text-link">
                {t("Read the verse", "Lire le verset")}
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
        </div>
      </section>

      {/* What a foundation is for */}
      <section id="identity" className="section theme-paper">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  À quoi sert <em>une fondation.</em>
                </>
              ) : (
                <>
                  What a foundation <em>is for.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "A foundation does not replace the work. It holds the conditions that let the work stay honest, resourced and accountable over time.",
                "Une fondation ne remplace pas l’œuvre. Elle réunit les conditions qui permettent à l’œuvre de rester honnête, soutenue et redevable dans la durée.",
              )}
            </p>
          </header>

          <div className="pillars-grid">
            {PILLARS.map((pillar, i) => (
              <article key={pillar.title.en} className="pillar reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="pillar-icon" aria-hidden="true">
                  <Icon name={pillar.icon} size={26} />
                </span>
                <h3 className="display">{pick(pillar.title)}</h3>
                <p>{pick(pillar.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, vision, values */}
      <section id="mission" className="section theme-sand">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Mission, vision et le sol <em>sur lequel nous nous tenons.</em>
                </>
              ) : (
                <>
                  Mission, vision and the ground <em>we stand on.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "The foundation exists to stand with women in crisis. These are the words that keep our work steady, and the values that decide how we do it.",
                "La fondation existe pour se tenir aux côtés des femmes en crise. Voici les mots qui stabilisent notre travail et les valeurs qui décident de notre manière de le faire.",
              )}
            </p>
          </header>

          <div className="mission-grid">
            <div className="mission-main reveal">
              <h3 className="mini-head">{t("Our mission", "Notre mission")}</h3>
              <p className="mission-statement">
                {t(
                  "To reach women broken by abuse, poverty and despair with practical help, sustained follow-up and a living message of hope, beginning in Lomé, Togo.",
                  "Rejoindre les femmes brisées par la violence, la pauvreté et le désespoir par une aide concrète, un suivi durable et un message vivant d’espérance, en commençant à Lomé, au Togo.",
                )}
              </p>
              <div className="vision-block">
                <h3 className="mini-head">{t("Our vision", "Notre vision")}</h3>
                <p>
                  {t(
                    "A community where every woman, whatever she has passed through, finds hope, safety and a path to stand again.",
                    "Une communauté où chaque femme, quoi qu’elle ait traversé, trouve l’espérance, la sécurité et un chemin pour se relever.",
                  )}
                </p>
              </div>
            </div>

            <div className="mission-values reveal" style={{ transitionDelay: "100ms" }}>
              <h3 className="mini-head">{t("What guides our work", "Ce qui guide notre travail")}</h3>
              <ul className="value-list">
                {VALUES.map((v) => (
                  <li key={v.title.en}>
                    <h4>{pick(v.title)}</h4>
                    <p>{pick(v.text)}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Faith */}
      <section id="faith" className="section theme-night faith-section">
        <div className="wrap faith-grid">
          <div className="faith-copy reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  D’inspiration chrétienne, <em>jamais coercitif.</em>
                </>
              ) : (
                <>
                  Faith-inspired, <em>never coercive.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "We are inspired by the Christian hope that a cut-down tree can sprout again. That hope is the root of our patience, not a condition placed on our help.",
                "Nous nous inspirons de l’espérance chrétienne qu’un arbre coupé peut reverdir. Cette espérance est la racine de notre patience, non une condition posée à notre aide.",
              )}
            </p>
          </div>
          <div className="faith-body reveal" style={{ transitionDelay: "100ms" }}>
            <p className="lead-para">
              {t(
                "We serve women of any faith or none.",
                "Nous servons les femmes de toute foi ou sans foi.",
              )}
            </p>
            <p>
              {t(
                "No one is asked to pray, convert or listen to a sermon to receive practical help. Dignity is not a reward for belief.",
                "Personne n’est tenue de prier, de se convertir ou d’écouter un sermon pour recevoir une aide concrète. La dignité n’est pas une récompense réservée à la foi.",
              )}
            </p>
            <p>
              {t(
                "Prayer is welcome from those who offer it. Our promises of confidentiality and non-judgment apply to every woman without exception.",
                "La prière est bienvenue de celles et ceux qui l’offrent. Nos promesses de confidentialité et de non-jugement s’appliquent à chaque femme sans exception.",
              )}
            </p>
          </div>
        </div>
      </section>

      {/* How an undertaking begins */}
      <section id="undertakings-rule" className="section theme-paper">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Comment naît <em>un projet porté.</em>
                </>
              ) : (
                <>
                  How an undertaking <em>begins.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "The foundation adds a new undertaking only when it can describe the need, the method and the accounting before it begins. Today it carries one.",
                "La fondation n’ajoute un projet que lorsqu’elle peut en décrire le besoin, la méthode et la reddition de comptes avant de commencer. Aujourd’hui, elle en porte un.",
              )}
            </p>
          </header>

          <div className="rules-grid">
            {RULES.map((rule, i) => (
              <article key={rule.title.en} className="rule reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="rule-mark" aria-hidden="true" />
                <h3 className="display">{pick(rule.title)}</h3>
                <p>{pick(rule.text)}</p>
              </article>
            ))}
          </div>

          <div className="cta-band reveal">
            <div>
              <h2 className="display">
                {fr ? (
                  <>
                    Portez avec nous <em>ce qui commence.</em>
                  </>
                ) : (
                  <>
                    Carry with us <em>what has begun.</em>
                  </>
                )}
              </h2>
              <p>
                {t(
                  "Whether you give, volunteer or partner, you strengthen the foundation and the undertaking it carries.",
                  "Que vous donniez, vous engagiez ou deveniez partenaire, vous fortifiez la fondation et le projet qu’elle porte.",
                )}
              </p>
            </div>
            <div className="cta-band-actions">
              <Link href="/get-involved" className="btn btn-gold btn-lg">
                {t("Explore ways to help", "Découvrir les façons d’aider")}
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="/undertakings" className="text-link">
                {t("Meet the undertaking", "Découvrir le projet porté")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <VerseBanner id="page-verse" />
    </>
  );
}
