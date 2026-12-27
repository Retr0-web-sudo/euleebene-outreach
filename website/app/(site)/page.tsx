"use client";

import Link from "next/link";
import { useLang, PageMeta } from "@/lib/i18n";
import { BRAND, VALUES } from "@/lib/site";
import { Icon } from "@/components/Art";
import { Scenery } from "@/components/Scenery";
import StructureMap from "@/components/StructureMap";
import { VerseBand } from "@/components/Verse";
import { ContactActions } from "@/components/ContactBits";

const META = {
  en: {
    title: "Euleebene Global Outreach · A charity foundation standing with women in distress",
    desc: "Euleebene Global Outreach is a charity foundation working from Ghana and Togo. Hope For The Depressed Woman Projects, one of its project undertakings, stands beside women facing depression, abuse, poverty and isolation, with its first pilot in Lomé, Togo from January 2027.",
  },
  fr: {
    title: "Euleebene Global Outreach · Une fondation caritative aux côtés des femmes en détresse",
    desc: "Euleebene Global Outreach est une fondation caritative qui œuvre depuis le Ghana et le Togo. Hope For The Depressed Woman Projects, l’un de ses projets, se tient aux côtés des femmes touchées par la dépression, la violence, la pauvreté et l’isolement, avec son premier pilote à Lomé, au Togo, dès janvier 2027.",
  },
};

const PILLARS: Array<{
  icon: "sprout" | "lock" | "leaf";
  title: { en: string; fr: string };
  text: { en: string; fr: string };
}> = [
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

export default function HomePage() {
  const { t, lang, pick } = useLang();

  const fr = lang === "fr";

  return (
    <>
      <PageMeta meta={META} />
      {/* ---------------------------------------------------------------- */}
      {/* Hero: full-bleed scenery, foundation positioning                 */}
      {/* ---------------------------------------------------------------- */}
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="home-hero-scene" aria-hidden="true">
          <Scenery variant="dawn" />
        </div>
        <div className="home-hero-veil" aria-hidden="true" />

        <div className="wrap home-hero-inner">
          <div className="home-hero-copy">
            <h1 id="hero-title" className="home-hero-title">
              <span className="line">
                {fr ? "Il y a de l’" : "There is "}
                <em>{fr ? "espérance" : "hope"}</em>{" "}
              </span>
              <span className="line">{fr ? "pour un arbre." : "for a tree."}</span>
            </h1>
            <p className="home-hero-lede">
              {t(
                "Euleebene Global Outreach is a charity foundation. Hope For The Depressed Woman Projects is one of its project undertakings. We stand beside women in distress.",
                "Euleebene Global Outreach est une fondation caritative. Hope For The Depressed Woman Projects est l’un de ses projets. Nous nous tenons aux côtés des femmes en détresse.",
              )}
            </p>
            <div className="home-hero-actions">
              <Link href="/get-involved" className="btn btn-gold btn-lg">
                {t("Support the foundation", "Soutenir la fondation")}
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="#verse" className="text-link">
                {t("Read the verse: Job 14:7–9", "Lire le verset : Job 14:7–9")}
              </Link>
            </div>
          </div>
        </div>

        <div className="wrap home-hero-foot">
          <p>
            <span>{t("Charity foundation", "Fondation caritative")}</span>
            Euleebene Global Outreach
          </p>
          <p>
            <span>{t("Where the foundation works", "Où œuvre la fondation")}</span>
            {pick(BRAND.reach)}
          </p>
          <p>
            <span>{t("One of its project undertakings", "L’un de ses projets")}</span>
            Hope For The Depressed Woman Projects
          </p>
          <p>
            <span>{t("Where the first pilot begins", "Où commence le premier pilote")}</span>
            {t("Lomé, Togo · January 2027", "Lomé, Togo · Janvier 2027")}
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Verse: Job 14:7–9, full KJV / Louis Segond 1910                   */}
      {/* ---------------------------------------------------------------- */}
      <VerseBand id="verse" />

      {/* ---------------------------------------------------------------- */}
      {/* Foundation: positioning, mission, vision, values                  */}
      {/* ---------------------------------------------------------------- */}
      <section id="foundation" className="section theme-paper foundation-intro">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Une fondation, <em>pas seulement un projet.</em>
                </>
              ) : (
                <>
                  A foundation, <em>not just a project.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Euleebene Global Outreach holds the mission, the trust and the accountability. Its undertakings are the concrete works through which that mission is carried out, each one named and reported plainly.",
                "Euleebene Global Outreach porte la mission, la confiance et la redevabilité. Ses projets sont les œuvres concrètes par lesquelles cette mission se réalise, chacun nommé et rapporté simplement.",
              )}
            </p>
          </header>

          <p className="positioning-statement display reveal">{pick(BRAND.positioning)}</p>

          <p className="foundation-reach reveal">
            {t(
              "The foundation works from Ghana and Togo: Accra and Lomé. Its first pilot begins in Lomé, Togo.",
              "La fondation œuvre depuis le Ghana et le Togo : Accra et Lomé. Son premier pilote commence à Lomé, au Togo.",
            )}
          </p>

          <div className="mission-grid">
            <div className="mission-main reveal">
              <h3 className="mini-head">{t("Our mission", "Notre mission")}</h3>
              <p className="mission-statement">
                {t(
                  "To reach women broken by abuse, poverty and despair with practical help, sustained follow-up and a living message of hope, beginning in Ghana and Togo.",
                  "Rejoindre les femmes brisées par la violence, la pauvreté et le désespoir par une aide concrète, un suivi durable et un message vivant d’espérance, en commençant au Ghana et au Togo.",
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
              <div className="rework-actions">
                <Link href="/undertakings" className="btn btn-ghost-dark">
                  {t("Meet the undertaking", "Découvrir le projet porté")}
                  <Icon name="arrow" size={17} />
                </Link>
                <Link href="#undertaking-rule" className="text-link">
                  {t("How an undertaking begins", "Comment naît un projet porté")}
                </Link>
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

      {/* ---------------------------------------------------------------- */}
      {/* What a foundation is for                                          */}
      {/* ---------------------------------------------------------------- */}
      <section id="identity" className="section theme-sand">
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

      {/* ---------------------------------------------------------------- */}
      {/* Structure: foundation → undertaking → pilot                      */}
      {/* ---------------------------------------------------------------- */}
      <section id="structure" className="section theme-wine structure-section">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Une fondation. Une <em>ligne de confiance claire.</em>
                </>
              ) : (
                <>
                  One foundation. A <em>clear line of trust.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Every gift, promise and report belongs to the foundation. Each undertaking does one focused work, and stays small enough to be accountable for it.",
                "Chaque don, chaque promesse et chaque rapport appartiennent à la fondation. Chaque projet accomplit une œuvre précise, et reste assez modeste pour en rendre compte.",
              )}
            </p>
          </header>

          <StructureMap />
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Faith: inspired, never coercive                                   */}
      {/* ---------------------------------------------------------------- */}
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

      {/* ---------------------------------------------------------------- */}
      {/* How an undertaking begins                                         */}
      {/* ---------------------------------------------------------------- */}
      <section id="undertaking-rule" className="section theme-paper">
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
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Dedicated pilot section: the coast scene, facts, one way in      */}
      {/* ---------------------------------------------------------------- */}
      <section id="pilot" className="pilot-feature" aria-labelledby="pilot-feature-title">
        <div className="pilot-feature-scene" aria-hidden="true">
          <Scenery variant="coast" lazy />
        </div>
        <div className="pilot-feature-veil" aria-hidden="true" />

        <div className="wrap pilot-feature-inner">
          <div className="pilot-feature-copy">
            <h2 id="pilot-feature-title" className="display sec-title">
              {fr ? (
                <>
                  La première graine est un <em>pilote à Lomé.</em>
                </>
              ) : (
                <>
                  The first seed is a <em>Lomé pilot.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Under Hope For The Depressed Woman Projects, the foundation’s first pilot is deliberately small: four women, beginning in January 2027, with six months of personal follow-up.",
                "Au titre de Hope For The Depressed Woman Projects, le premier pilote de la fondation est volontairement modeste : quatre femmes, à partir de janvier 2027, avec six mois de suivi personnel.",
              )}
            </p>
            <dl className="mini-facts">
              <div>
                <dt>{t("Where", "Lieu")}</dt>
                <dd>Lomé, Togo</dd>
              </div>
              <div>
                <dt>{t("Who", "Qui")}</dt>
                <dd>{t("Four women", "Quatre femmes")}</dd>
              </div>
              <div>
                <dt>{t("When", "Quand")}</dt>
                <dd>{t("January 2027", "Janvier 2027")}</dd>
              </div>
              <div>
                <dt>{t("Follow-up", "Suivi")}</dt>
                <dd>{t("Six months", "Six mois")}</dd>
              </div>
            </dl>
            <div className="hero-actions">
              <Link href="/pilot" className="btn btn-gold btn-lg">
                {t("Step inside the pilot", "Entrer dans le pilote")}
                <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Get involved                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section id="get-involved" className="section theme-paper">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Trois façons de vous tenir <em>à ses côtés.</em>
                </>
              ) : (
                <>
                  Three ways to stand <em>with her.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Whether you give, serve or partner, you become part of a story that starts small and is told honestly.",
                "Que vous donniez, serviez ou deveniez partenaire, vous entrez dans une histoire qui commence petit et se raconte avec honnêteté.",
              )}
            </p>
          </header>

          <div className="involve-grid">
            <article className="involve reveal">
              <span className="involve-icon" aria-hidden="true">
                <Icon name="heart" size={26} />
              </span>
              <h3 className="display">{t("Give with purpose.", "Donner avec sens.")}</h3>
              <p>
                {t(
                  "Make a one-time or monthly pledge to the foundation for its pilot. Choose where it goes, and receive clear updates on what it made possible.",
                  "Faites une promesse ponctuelle ou mensuelle à la fondation pour son pilote. Choisissez sa destination et recevez des nouvelles claires sur ce qu’elle a rendu possible.",
                )}
              </p>
              <Link href="/give" className="involve-link">
                {t("Explore giving", "Découvrir comment donner")}
                <Icon name="arrow" size={16} />
              </Link>
            </article>

            <article className="involve reveal" style={{ transitionDelay: "90ms" }}>
              <span className="involve-icon" aria-hidden="true">
                <Icon name="leaf" size={26} />
              </span>
              <h3 className="display">{t("Lend your skills.", "Prêter vos compétences.")}</h3>
              <p>
                {t(
                  "Offer a professional skill for a season: counselling, medicine, legal guidance, mentoring, social follow-up or logistics.",
                  "Offrez une compétence professionnelle pour une saison : écoute psychologique, médecine, conseil juridique, mentorat, suivi social ou logistique.",
                )}
              </p>
              <Link href="/volunteer" className="involve-link">
                {t("See the six roles", "Voir les six rôles")}
                <Icon name="arrow" size={16} />
              </Link>
            </article>

            <article className="involve reveal" style={{ transitionDelay: "180ms" }}>
              <span className="involve-icon" aria-hidden="true">
                <Icon name="sprout" size={26} />
              </span>
              <h3 className="display">{t("Grow something together.", "Grandir ensemble.")}</h3>
              <p>
                {t(
                  "Churches, community groups, businesses and foundations can share people, referrals, training and resources.",
                  "Églises, groupes communautaires, entreprises et fondations peuvent partager des personnes, des orientations, des formations et des ressources.",
                )}
              </p>
              <Link href="/partner" className="involve-link">
                {t("Explore partnership", "Découvrir le partenariat")}
                <Icon name="arrow" size={16} />
              </Link>
            </article>
          </div>

          <div className="contact-band reveal">
            <div>
              <h3 className="display contact-title">
                {t("Not sure where you fit?", "Vous ne savez pas encore où vous situez ?")}
              </h3>
              <p>
                {t(
                  "Write to us and we will find the right place together.",
                  "Écrivez-nous et nous trouverons ensemble la juste place.",
                )}
              </p>
            </div>
            <ContactActions
              tone="light"
              subject="Euleebene Global Outreach: I would like to help"
              whatsappText="Hello Euleebene Global Outreach, I would like to help."
              emailLabel={t("Write to the team", "Écrire à l’équipe")}
            />
          </div>
        </div>
      </section>
    </>
  );
}
