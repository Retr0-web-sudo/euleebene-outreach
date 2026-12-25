"use client";

import Link from "next/link";
import { useLang, PageMeta } from "@/lib/i18n";
import { BRAND, CRITERIA, HELP_STEPS, PROMISES, VALUES } from "@/lib/site";
import { Icon } from "@/components/Art";
import { Scenery } from "@/components/Scenery";
import StructureMap from "@/components/StructureMap";
import { VerseBand } from "@/components/Verse";
import { ContactActions } from "@/components/ContactBits";

const META = {
  en: {
    title: "Euleebene Global Outreach · A charity foundation standing with women in distress",
    desc: "Euleebene Global Outreach is a charity foundation. Hope For The Depressed Woman Projects, one of its project undertakings, stands beside women facing depression, abuse, poverty and isolation. Lomé, Togo pilot from January 2027.",
  },
  fr: {
    title: "Euleebene Global Outreach · Une fondation caritative aux côtés des femmes en détresse",
    desc: "Euleebene Global Outreach est une fondation caritative. Hope For The Depressed Woman Projects, l’un de ses projets, se tient aux côtés des femmes touchées par la dépression, la violence, la pauvreté et l’isolement. Pilote à Lomé, au Togo, dès janvier 2027.",
  },
};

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
              <Link href="/foundation" className="btn btn-gold btn-lg">
                {t("Discover the foundation", "Découvrir la fondation")}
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
      {/* Foundation: mission, vision, values                              */}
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
              <div className="rework-actions">
                <Link href="/foundation" className="btn btn-ghost-dark">
                  {t("About the foundation", "La fondation")}
                  <Icon name="arrow" size={17} />
                </Link>
                <Link href="/undertakings" className="text-link">
                  {t("See the undertakings", "Voir les projets portés")}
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
      {/* The need                                                         */}
      {/* ---------------------------------------------------------------- */}
      <section id="need" className="section theme-night need">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Le poids le plus lourd qu’elle porte est souvent <em>le silence.</em>
                </>
              ) : (
                <>
                  The heaviest thing she carries is often <em>silence.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Behind closed doors, in empty kitchens and in the long months after everything gives way, women carry depression, violence and abandonment with no one safe to call.",
                "Derrière des portes closes, dans des cuisines vides et durant les longs mois qui suivent l’effondrement, des femmes portent la dépression, la violence et l’abandon sans personne de confiance à appeler.",
              )}
            </p>
          </header>

          <div className="need-grid">
            <div className="need-story reveal">
              <p className="lead-para">
                {t(
                  "In Lomé, as in cities across the region, crisis lands hardest on women who have no income of their own and no one to call at midnight. The suffering is real, and largely silent: behind closed doors, in empty kitchens, in the long months after a husband leaves, a mother dies, or work never comes.",
                  "À Lomé, comme dans les villes de la région, la crise frappe plus durement les femmes sans revenu personnel et sans personne à appeler au milieu de la nuit. La souffrance est réelle, et largement silencieuse : derrière les portes closes, dans les cuisines vides, durant les longs mois qui suivent le départ d’un mari, la mort d’une mère ou l’absence de travail.",
                )}
              </p>
              <p>
                {t(
                  "Churches and community leaders see these women every week. They know their names, share their bread, and often lack even small funds to do something concrete. This is the woman our undertaking is named for.",
                  "Les Églises et les responsables communautaires voient ces femmes chaque semaine. Elles connaissent leurs noms, partagent leur pain, et manquent souvent du peu d’argent nécessaire pour agir concrètement. C’est pour elle que notre projet porte son nom.",
                )}
              </p>
            </div>

            <ul className="faces reveal" style={{ transitionDelay: "100ms" }}>
              <li>
                <h3>{t("Violence at home.", "La violence à la maison.")}</h3>
                <p>
                  {t(
                    "Abuse leaves a woman without money, often without documents, and frequently without anyone who knows. Fear and shame keep it silent.",
                    "La violence laisse une femme sans argent, souvent sans papiers, et bien souvent sans personne au courant. La peur et la honte la maintiennent dans le silence.",
                  )}
                </p>
              </li>
              <li>
                <h3>{t("Poverty without a lifeline.", "La pauvreté sans filet.")}</h3>
                <p>
                  {t(
                    "With no income and no savings, she cannot feed her children, pay the rent or buy medicine. A single, well-timed help can restart a trade or keep a family housed.",
                    "Sans revenu ni épargne, elle ne peut pas nourrir ses enfants, payer le loyer ou acheter des médicaments. Une aide concrète, arrivée au bon moment, peut relancer un petit commerce ou garder une famille à l’abri.",
                  )}
                </p>
              </li>
              <li>
                <h3>{t("Depression and isolation.", "Dépression et isolement.")}</h3>
                <p>
                  {t(
                    "After abuse, abandonment or loss, despair settles in. It is rarely spoken about, almost never accompanied, and almost never treated.",
                    "Après la violence, l’abandon ou le deuil, le désespoir s’installe. On en parle rarement, on l’accompagne presque jamais, on le soigne presque jamais.",
                  )}
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Who we help                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section id="who-we-help" className="section theme-paper">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Vous n’avez pas à prouver que vous <em>souffrez assez.</em>
                </>
              ) : (
                <>
                  You do not have to prove you are <em>suffering enough.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Our help begins with the situation a woman is living through, not with a label. If any of these describes your life, or the life of a woman you know, start here.",
                "Notre aide commence par la situation que vit une femme, pas par une étiquette. Si l’une de ces réalités décrit votre vie, ou celle d’une femme que vous connaissez, commencez ici.",
              )}
            </p>
          </header>

          <div className="criteria-grid">
            {CRITERIA.map((c, i) => (
              <article
                key={c.icon}
                className="criterion reveal"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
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

          <div className="promise-band reveal">
            <div className="promise-band-head">
              <h3 className="display">
                {fr ? (
                  <>
                    Notre promesse à <em>chaque femme.</em>
                  </>
                ) : (
                  <>
                    Our promise to <em>every woman.</em>
                  </>
                )}
              </h3>
              <p>
                {t(
                  "These are not conditions. They are the ground she stands on.",
                  "Ce ne sont pas des conditions. C’est le sol sur lequel elle se tient.",
                )}
              </p>
            </div>
            <ul className="promise-list">
              {PROMISES.map((p) => (
                <li key={p.en}>
                  <Icon name="check" size={18} />
                  <span>{pick(p)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* How we help                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section id="how-we-help" className="section theme-sand">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Nous apportons de l’eau, puis nous <em>revenons.</em>
                </>
              ) : (
                <>
                  We bring water, and then we <em>come back.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Our help is practical, personal and followed through. These are the four movements of every woman’s journey with Hope For The Depressed Woman Projects.",
                "Notre aide est concrète, personnelle et menée jusqu’au bout. Voici les quatre temps du chemin parcouru avec chaque femme par Hope For The Depressed Woman Projects.",
              )}
            </p>
          </header>

          <div className="steps-grid">
            {HELP_STEPS.map((step, i) => (
              <article
                key={step.title.en}
                className="step reveal"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span className="step-icon" aria-hidden="true">
                  <Icon name={step.icon} size={26} />
                </span>
                <h3>{pick(step.title)}</h3>
                <p>{pick(step.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Pilot teaser                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section className="section pilot-teaser" aria-labelledby="pilot-teaser-title">
        <div className="wrap pilot-grid">
          <div className="pilot-scene reveal">
            <div className="pilot-scene-frame">
              <Scenery variant="coast" lazy />
            </div>
            <p className="pilot-scene-caption">
              <span>{t("The Lomé pilot", "Le pilote de Lomé")}</span>
              {t(
                "Where the first undertaking begins, in January 2027.",
                "Où le premier projet commence, en janvier 2027.",
              )}
            </p>
          </div>
          <div className="pilot-copy reveal" style={{ transitionDelay: "100ms" }}>
            <h2 id="pilot-teaser-title" className="display sec-title">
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
      {/* Get involved                                                     */}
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
