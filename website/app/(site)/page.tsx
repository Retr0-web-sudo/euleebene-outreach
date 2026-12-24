"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang, usePageMeta } from "@/lib/i18n";
import { CRITERIA, PROMISES } from "@/lib/site";
import { AmbientCanvas, ArchScene, Icon, VerseTree } from "@/components/Art";
import { ContactActions } from "@/components/ContactBits";

const META = {
  en: {
    title: "Euleebene Outreach Worldwide · Hope for the woman in distress",
    desc: "A faith-inspired outreach standing with women facing depression, abuse, poverty and isolation. Home of Hope For The Depressed Woman Projects and its Lomé pilot.",
  },
  fr: {
    title: "Euleebene Outreach Worldwide · Espérance pour la femme en détresse",
    desc: "Une action d’inspiration chrétienne aux côtés des femmes touchées par la dépression, la violence, la pauvreté et l’isolement. Pilote à Lomé, au Togo.",
  },
};

export default function HomePage() {
  const { t, lang, pick } = useLang();
  usePageMeta(META);

  const fr = lang === "fr";

  return (
    <>
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-canvas" aria-hidden="true">
          <AmbientCanvas density={0.95} />
        </div>

        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title" className="hero-title">
              <span className="line">
                {fr ? "Il y a de l’" : "There is "}
                <em>{fr ? "espérance" : "hope"}</em>
              </span>
              <span className="line">{fr ? "pour un arbre." : "for a tree."}</span>
            </h1>
            <p className="hero-lede">
              {t(
                "We sit beside women carrying depression, abuse and isolation, and help hope take root again.",
                "Nous marchons aux côtés des femmes touchées par la dépression, la violence et l’isolement, pour que l’espérance reprenne racine.",
              )}
            </p>
            <div className="hero-actions">
              <Link href="#mission" className="btn btn-gold btn-lg">
                {t("Discover the mission", "Découvrir la mission")}
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="#verse" className="text-link">
                {t("Read the verse", "Lire le verset")}
              </Link>
            </div>
          </div>

          <div className="hero-art">
            <div className="arch-wrap">
              <div className="arch-frame">
                <Image
                  src="/images/hero-portrait.jpg"
                  alt={t(
                    "Portrait of a young woman resting her hand near her chin, looking toward the camera in warm light.",
                    "Portrait d’une jeune femme, la main posée près du menton, le regard tourné vers l’objectif dans une lumière chaude.",
                  )}
                  fill
                  priority
                  sizes="(max-width: 980px) 78vw, 420px"
                  className="arch-img"
                />
                <div className="arch-shade" aria-hidden="true" />
                <p className="arch-caption">
                  {t("Every woman carries a story.", "Chaque femme porte une histoire.")}
                  <br />
                  <span>{t("The pilot begins with four.", "Le pilote commence avec quatre.")}</span>
                </p>
              </div>
              <span className="arch-offset" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="wrap hero-foot">
          <p>{t("A faith-inspired outreach", "Une action d’inspiration chrétienne")}</p>
          <p>Hope For The Depressed Woman Projects</p>
          <p>{t("Lomé, Togo · Pilot beginning January 2027", "Lomé, Togo · Pilote dès janvier 2027")}</p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Mission                                                          */}
      {/* ---------------------------------------------------------------- */}
      <section id="mission" className="section theme-paper">
        <div className="wrap">
          <header className="sec-head reveal">
            <h2 className="display sec-title">
              {fr ? (
                <>
                  Enracinés dans une <em>espérance discrète.</em>
                </>
              ) : (
                <>
                  Rooted in <em>quiet hope.</em>
                </>
              )}
            </h2>
            <p className="sec-lede">
              {t(
                "Euleebene Outreach Worldwide is a faith-inspired outreach founded to stand with women in crisis. Our flagship programme is Hope For The Depressed Woman Projects, and our first venture is a small pilot in Lomé, Togo.",
                "Euleebene Outreach Worldwide est une action d’inspiration chrétienne fondée pour se tenir aux côtés des femmes en crise. Notre programme phare est Hope For The Depressed Woman Projects, et notre première initiative est un petit pilote à Lomé, au Togo.",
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
                <li>
                  <h4>{t("Dignity", "Dignité")}</h4>
                  <p>
                    {t(
                      "We help a woman stand, never kneel. She is a partner in her own recovery, not a case file.",
                      "Nous aidons une femme à se relever, jamais à s’agenouiller. Elle est actrice de son propre relèvement, pas un dossier.",
                    )}
                  </p>
                </li>
                <li>
                  <h4>{t("Confidentiality", "Confidentialité")}</h4>
                  <p>
                    {t(
                      "Her story belongs to her. Nothing is published without her written consent.",
                      "Son histoire lui appartient. Rien n’est publié sans son consentement écrit.",
                    )}
                  </p>
                </li>
                <li>
                  <h4>{t("Accountability", "Redevabilité")}</h4>
                  <p>
                    {t(
                      "Every gift is receipted, every file kept, every supporter informed.",
                      "Chaque don est reçu contre reçu, chaque dossier conservé, chaque soutien informé.",
                    )}
                  </p>
                </li>
                <li>
                  <h4>{t("Hope", "Espérance")}</h4>
                  <p>
                    {t(
                      "We believe a cut-down tree can sprout again, and we work accordingly.",
                      "Nous croyons qu’un arbre coupé peut reverdir, et nous travaillons en conséquence.",
                    )}
                  </p>
                </li>
              </ul>
            </div>
          </div>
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
                  "Churches and community leaders see these women every week. They know their names, share their bread, and often lack even small funds to do something concrete. This is the woman our project is named for.",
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
      {/* Verse                                                            */}
      {/* ---------------------------------------------------------------- */}
      <section id="verse" className="section theme-night verse" aria-label={t("Job 14:7–9", "Job 14:7–9")}>
        <div className="wrap verse-grid">
          <div className="verse-art reveal">
            <VerseTree />
          </div>
          <figure className="verse-text reveal" style={{ transitionDelay: "120ms" }}>
            <blockquote className="display verse-quote">
              {fr ? (
                <p>
                  Un arbre a de l’espérance : Quand on le coupe, il repousse, Il produit encore des
                  rejetons ; Quand sa racine a vieilli dans la terre, Quand son tronc meurt dans la
                  poussière, Il reverdit à l’approche de l’eau, Il pousse des branches comme une
                  jeune plante.
                </p>
              ) : (
                <p>
                  For there is hope of a tree, if it be cut down, that it will sprout again, and
                  that the tender branch thereof will not cease. Though the root thereof wax old in
                  the earth, and the stock thereof die in the ground; yet through the scent of water
                  it will bud, and bring forth boughs like a plant.
                </p>
              )}
            </blockquote>
            <figcaption>
              <span className="verse-ref">Job 14:7–9</span>
              <span className="verse-version">{fr ? "Louis Segond 1910" : "King James Version"}</span>
            </figcaption>
          </figure>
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
                "Our help is practical, personal and followed through. These are the four movements of every woman’s journey with us.",
                "Notre aide est concrète, personnelle et menée jusqu’au bout. Voici les quatre temps du chemin parcouru avec chaque femme.",
              )}
            </p>
          </header>

          <div className="steps-grid">
            <article className="step reveal">
              <span className="step-icon" aria-hidden="true">
                <Icon name="door" size={26} />
              </span>
              <h3>{t("Listen first.", "Écouter d’abord.")}</h3>
              <p>
                {t(
                  "We meet her where she is, hear what has happened, and ask what she needs now. No lecture, no judgment, no promise we cannot keep.",
                  "Nous la rencontrons là où elle en est, écoutons ce qui s’est passé et lui demandons ce dont elle a besoin maintenant. Sans leçon, sans jugement, sans promesse intenable.",
                )}
              </p>
            </article>
            <article className="step reveal" style={{ transitionDelay: "80ms" }}>
              <span className="step-icon" aria-hidden="true">
                <Icon name="heart" size={26} />
              </span>
              <h3>{t("Meet the first need.", "Répondre au premier besoin.")}</h3>
              <p>
                {t(
                  "Food, clothing, medicine, safe transport or a safer place to sleep. The first help is adapted to her real situation and agreed with her.",
                  "Nourriture, vêtements, médicaments, transport sûr ou lieu plus sûr pour dormir. La première aide s’adapte à sa situation réelle et se décide avec elle.",
                )}
              </p>
            </article>
            <article className="step reveal" style={{ transitionDelay: "160ms" }}>
              <span className="step-icon" aria-hidden="true">
                <Icon name="drop" size={26} />
              </span>
              <h3>{t("Plant something that lasts.", "Planter ce qui demeure.")}</h3>
              <p>
                {t(
                  "A small grant to restart a trade, tools for work, and an introduction to trusted medical, counselling, legal or social services.",
                  "Un petit appui pour relancer une activité, des outils de travail, et une orientation vers des services médicaux, psychologiques, juridiques ou sociaux de confiance.",
                )}
              </p>
            </article>
            <article className="step reveal" style={{ transitionDelay: "240ms" }}>
              <span className="step-icon" aria-hidden="true">
                <Icon name="sprout" size={26} />
              </span>
              <h3>{t("Come back.", "Revenir.")}</h3>
              <p>
                {t(
                  "A visit or call every month for six months, written notes in her file, and a full report at the end. Someone coming back is what turns help into change.",
                  "Une visite ou un appel chaque mois pendant six mois, des notes écrites dans son dossier, et un bilan complet à la fin. C’est le fait que quelqu’un revienne qui transforme l’aide en changement.",
                )}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Pilot teaser                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section className="section pilot-teaser">
        <div className="wrap pilot-grid">
          <div className="pilot-art reveal">
            <ArchScene variant="pilot" />
          </div>
          <div className="pilot-copy reveal" style={{ transitionDelay: "100ms" }}>
            <h2 className="display sec-title">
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
                "One venture under the foundation, deliberately small: four women, beginning in January 2027, with six months of personal follow-up. Small enough to keep every promise and account for every gift.",
                "Une initiative de la fondation, volontairement modeste : quatre femmes, à partir de janvier 2027, avec six mois de suivi personnel. Assez petite pour tenir chaque promesse et rendre compte de chaque don.",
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
                  "Make a one-time or monthly pledge. Choose where it goes, and receive clear updates on what it made possible.",
                  "Faites une promesse ponctuelle ou mensuelle. Choisissez sa destination et recevez des nouvelles claires sur ce qu’elle a rendu possible.",
                )}
              </p>
              <Link href="/give" className="involve-link">
                {t("Explore giving", "Découvrir comment donner")}
                <Icon name="arrow" size={16} />
              </Link>
            </article>

            <article className="involve reveal" style={{ transitionDelay: "90ms" }}>
              <span className="involve-icon" aria-hidden="true">
                <Icon name="hands" size={26} />
              </span>
              <h3 className="display">{t("Lend your hands.", "Prêter vos mains.")}</h3>
              <p>
                {t(
                  "Offer a professional skill: counselling, medicine, legal guidance, mentoring, social follow-up or logistics.",
                  "Offrez une compétence : écoute psychologique, médecine, conseil juridique, mentorat, suivi social ou logistique.",
                )}
              </p>
              <Link href="/volunteer" className="involve-link">
                {t("See the six roles", "Voir les six rôles")}
                <Icon name="arrow" size={16} />
              </Link>
            </article>

            <article className="involve reveal" style={{ transitionDelay: "180ms" }}>
              <span className="involve-icon" aria-hidden="true">
                <Icon name="leaf" size={26} />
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
              subject="Euleebene Outreach: I would like to help"
              whatsappText="Hello Euleebene Outreach, I would like to help."
              emailLabel={t("Write to the team", "Écrire à l’équipe")}
            />
          </div>
        </div>
      </section>
    </>
  );
}
