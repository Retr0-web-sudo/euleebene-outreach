/* ------------------------------------------------------------------
   Euleebene Global Outreach: single source of truth
   ------------------------------------------------------------------
   1. BRAND: the charity foundation, its current project undertaking
      and the one-sentence positioning used across the site.
   2. CONTACT: phone / email / giving details. Replace the bracketed
      placeholders with real details before sharing the site. Every
      mailto, WhatsApp link, giving row and contact line reads from
      here.
   3. PLACES: the four places of the Lomé pilot. `false` = still open,
      `true` = supported. Set one to true as each place is covered.
   4. Shared content: criteria, promises, values, help steps, volunteer
      roles and partner lanes.
   ------------------------------------------------------------------ */

export type Localized = { en: string; fr: string };

export const BRAND = {
  /** The charity foundation (umbrella). */
  foundation: "Euleebene Global Outreach",
  /** One of its project undertakings (the current, flagship one). */
  undertaking: "Hope For The Depressed Woman Projects",
  foundationRole: { en: "Charity foundation", fr: "Fondation caritative" } as Localized,
  undertakingRole: { en: "Project undertaking", fr: "Projet porté" } as Localized,
  positioning: {
    en: "Euleebene Global Outreach is a charity foundation. Hope For The Depressed Woman Projects is one of its project undertakings.",
    fr: "Euleebene Global Outreach est une fondation caritative. Hope For The Depressed Woman Projects est l’un de ses projets.",
  } as Localized,
  /** Where the foundation works: two countries. The pilot is in one city. */
  reach: {
    en: "Accra, Ghana · Lomé, Togo",
    fr: "Accra, Ghana · Lomé, Togo",
  } as Localized,
  /** Where the first pilot begins (one city only). */
  place: "Lomé, Togo",
};

export const CONTACT = {
  phone: "+233 257 278 400",
  email: "euleebeneglobaloutreach@gmail.com",
  bank: "[bank name · account name · account number]",
  tmoney: "[T-Money number]",
  flooz: "[Flooz / Moov Money number]",
  intl: "[IBAN / SWIFT / reference]",
  online: "[online giving link]",
  siteUrl: "https://euleebene-global-outreach.vercel.app",
};

export const PLACES: boolean[] = [false, false, false, false];

export const isPlaceholder = (value: string | undefined | null): boolean =>
  !value || value.trim().startsWith("[");

/** A usable https link, or null while the field is still a placeholder. */
export const liveUrl = (value: string | undefined | null): string | null => {
  if (!value) return null;
  const v = value.trim();
  return /^https?:\/\//i.test(v) && !v.startsWith("[") ? v : null;
};

export const hasEmail = (): boolean =>
  !isPlaceholder(CONTACT.email) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONTACT.email.trim());

export const hasPhone = (): boolean =>
  !isPlaceholder(CONTACT.phone) && CONTACT.phone.replace(/[^\d]/g, "").length >= 8;

export const whatsappNumber = (): string => CONTACT.phone.replace(/[^\d]/g, "");

export const whatsappLink = (text: string): string | null =>
  hasPhone() ? `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(text)}` : null;

export const mailtoLink = (subject: string, body: string): string | null =>
  hasEmail()
    ? `mailto:${CONTACT.email.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : null;

/* ----------------------------- shared content ----------------------------- */

export const CRITERIA: Array<{ icon: "sprout" | "candle" | "shield" | "door"; title: Localized; text: Localized }> = [
  {
    icon: "sprout",
    title: { en: "Struggling single mothers", fr: "Mères seules en difficulté" },
    text: {
      en: "Raising children alone, with no steady income and no family safety net.",
      fr: "Élever seule ses enfants, sans revenu stable ni filet familial.",
    },
  },
  {
    icon: "candle",
    title: { en: "Depression and mental-health struggles", fr: "Dépression et troubles de santé mentale" },
    text: {
      en: "Living with depression, anxiety or hopelessness, often in silence.",
      fr: "Vivre avec la dépression, l'anxiété ou le désespoir, souvent en silence.",
    },
  },
  {
    icon: "shield",
    title: { en: "Women facing abuse or violence", fr: "Femmes confrontées à la violence" },
    text: {
      en: "Living with domestic violence, mistreatment or control, and needing a safe way forward.",
      fr: "Subir la violence domestique, la maltraitance ou le contrôle, et avoir besoin d'un chemin sûr.",
    },
  },
  {
    icon: "door",
    title: { en: "Isolated and without support", fr: "Isolées et sans soutien" },
    text: {
      en: "Abandoned, displaced, or with no one to turn to in a crisis.",
      fr: "Abandonnées, déplacées, ou sans personne vers qui se tourner en cas de crise.",
    },
  },
];

export const PROMISES: Localized[] = [
  {
    en: "Every request is heard with respect and confidentiality.",
    fr: "Chaque demande est écoutée avec respect et confidentialité.",
  },
  {
    en: "No woman is judged for what she is going through.",
    fr: "Aucune femme n'est jugée pour ce qu'elle traverse.",
  },
  {
    en: "Help is never conditional on staying in an unsafe situation.",
    fr: "Notre aide n'est jamais conditionnée au maintien dans une situation dangereuse.",
  },
  {
    en: "If a woman is in immediate danger, we connect her with the right emergency services.",
    fr: "Si une femme est en danger immédiat, nous l'orientons vers les services d'urgence compétents.",
  },
];

export const VALUES: Array<{ title: Localized; text: Localized }> = [
  {
    title: { en: "Dignity", fr: "Dignité" },
    text: {
      en: "We help a woman stand, never kneel. She is a partner in her own recovery, not a case file.",
      fr: "Nous aidons une femme à se relever, jamais à s’agenouiller. Elle est actrice de son propre relèvement, pas un dossier.",
    },
  },
  {
    title: { en: "Confidentiality", fr: "Confidentialité" },
    text: {
      en: "Her story belongs to her. Nothing is published without her written consent.",
      fr: "Son histoire lui appartient. Rien n’est publié sans son consentement écrit.",
    },
  },
  {
    title: { en: "Accountability", fr: "Redevabilité" },
    text: {
      en: "Every gift is receipted, every file kept, every supporter informed.",
      fr: "Chaque don est reçu contre reçu, chaque dossier conservé, chaque soutien informé.",
    },
  },
  {
    title: { en: "Hope", fr: "Espérance" },
    text: {
      en: "We believe a cut-down tree can sprout again, and we work accordingly.",
      fr: "Nous croyons qu’un arbre coupé peut reverdir, et nous travaillons en conséquence.",
    },
  },
];

export const HELP_STEPS: Array<{ icon: "door" | "heart" | "drop" | "sprout"; title: Localized; text: Localized }> = [
  {
    icon: "door",
    title: { en: "Listen first.", fr: "Écouter d’abord." },
    text: {
      en: "We meet her where she is, hear what has happened, and ask what she needs now. No lecture, no judgment, no promise we cannot keep.",
      fr: "Nous la rencontrons là où elle en est, écoutons ce qui s’est passé et lui demandons ce dont elle a besoin maintenant. Sans leçon, sans jugement, sans promesse intenable.",
    },
  },
  {
    icon: "heart",
    title: { en: "Meet the first need.", fr: "Répondre au premier besoin." },
    text: {
      en: "Food, clothing, medicine, safe transport or a safer place to sleep. The first help is adapted to her real situation and agreed with her.",
      fr: "Nourriture, vêtements, médicaments, transport sûr ou lieu plus sûr pour dormir. La première aide s’adapte à sa situation réelle et se décide avec elle.",
    },
  },
  {
    icon: "drop",
    title: { en: "Plant something that lasts.", fr: "Planter ce qui demeure." },
    text: {
      en: "A small grant to restart a trade, tools for work, and an introduction to trusted medical, counselling, legal or social services.",
      fr: "Un petit appui pour relancer une activité, des outils de travail, et une orientation vers des services médicaux, psychologiques, juridiques ou sociaux de confiance.",
    },
  },
  {
    icon: "sprout",
    title: { en: "Come back.", fr: "Revenir." },
    text: {
      en: "A visit or call every month for six months, written notes in her file, and a full report at the end. Someone coming back is what turns help into change.",
      fr: "Une visite ou un appel chaque mois pendant six mois, des notes écrites dans son dossier, et un bilan complet à la fin. C’est le fait que quelqu’un revienne qui transforme l’aide en changement.",
    },
  },
];

export type Role = { id: string; tag: Localized; title: Localized; text: Localized; fit: Localized };

export const VOLUNTEER_ROLES: Role[] = [
  {
    id: "counsellor",
    tag: { en: "Clinical", fr: "Clinique" },
    title: { en: "Psychologist or counsellor", fr: "Psychologue ou conseiller" },
    text: {
      en: "Walk alongside a woman through trauma, depression or grief. Offer a listening ear, coping tools, and a connection to further care when needed.",
      fr: "Accompagner une femme à travers un traumatisme, une dépression ou un deuil. Offrir une écoute, des outils pour tenir, et un relais vers des soins plus poussés si nécessaire.",
    },
    fit: {
      en: "Good fit for: licensed or supervised mental-health practitioners, or qualified pastoral counsellors.",
      fr: "Idéal pour : praticiens de santé mentale diplômés ou supervisés, ou conseillers pastoraux qualifiés.",
    },
  },
  {
    id: "medical",
    tag: { en: "Health", fr: "Santé" },
    title: { en: "Medical doctor or nurse", fr: "Médecin ou infirmier·ère" },
    text: {
      en: "Help a woman get the care she needs. Advise on health concerns, accompany her to appointments, and connect her with trusted clinics and pharmacies.",
      fr: "Aider une femme à recevoir les soins dont elle a besoin. Conseiller sur les questions de santé, l'accompagner aux rendez-vous et la mettre en lien avec des cliniques et pharmacies de confiance.",
    },
    fit: {
      en: "Good fit for: registered doctors, nurses and midwives, active or retired.",
      fr: "Idéal pour : médecins, infirmiers et sages-femmes diplômés, en activité ou retraités.",
    },
  },
  {
    id: "livelihood",
    tag: { en: "Livelihood", fr: "Autonomie" },
    title: { en: "Business or livelihood mentor", fr: "Mentor en activité ou autonomie" },
    text: {
      en: "Share practical skills that help a woman earn again: planning a small trade, pricing, saving, or finding work.",
      fr: "Partager des compétences concrètes pour aider une femme à gagner sa vie : préparer un petit commerce, fixer ses prix, épargner ou trouver un travail.",
    },
    fit: {
      en: "Good fit for: traders, artisans, market women and men, career coaches, employers.",
      fr: "Idéal pour : commerçants, artisans, professionnels du marché, coachs professionnels, employeurs.",
    },
  },
  {
    id: "legal",
    tag: { en: "Legal", fr: "Juridique" },
    title: { en: "Legal advisor", fr: "Conseiller juridique" },
    text: {
      en: "Help a woman understand her rights and options, especially around abuse, family matters and documents, and point her to trusted legal services.",
      fr: "Aider une femme à comprendre ses droits et ses options, en particulier face aux violences, aux questions familiales et aux démarches administratives, et l'orienter vers des services juridiques fiables.",
    },
    fit: {
      en: "Good fit for: lawyers, paralegals, notaries, law students under supervision.",
      fr: "Idéal pour : avocats, juristes, notaires, étudiants en droit encadrés.",
    },
  },
  {
    id: "casework",
    tag: { en: "Case work", fr: "Suivi social" },
    title: { en: "Social worker or case follow-up", fr: "Travailleur·se social ou suivi de dossier" },
    text: {
      en: "Keep the thread of care steady: home visits, check-ins, careful notes, and making sure promised help actually arrives.",
      fr: "Tenir le fil du suivi : visites à domicile, appels de nouvelles, notes minutieuses et vérification que l'aide promise arrive réellement.",
    },
    fit: {
      en: "Good fit for: social workers, community health workers, experienced volunteers with references.",
      fr: "Idéal pour : travailleurs sociaux, agents de santé communautaire, bénévoles expérimentés avec références.",
    },
  },
  {
    id: "logistics",
    tag: { en: "Logistics", fr: "Logistique" },
    title: { en: "Logistics and transport", fr: "Logistique et transport" },
    text: {
      en: "Help with safe transport, supplies, and the practical arrangements that turn a plan into real help.",
      fr: "Aider au transport sûr, aux fournitures et aux arrangements pratiques qui transforment un plan en aide réelle.",
    },
    fit: {
      en: "Good fit for: drivers, riders, warehouse and procurement helpers, planners and organisers.",
      fr: "Idéal pour : chauffeurs, coursiers, aide-entrepôt, responsables des achats, organisateurs.",
    },
  },
];

export type PartnerLane = { id: string; title: Localized; text: Localized; acts: Localized[] };

export const PARTNER_LANES: PartnerLane[] = [
  {
    id: "church",
    title: { en: "Churches and faith communities", fr: "Églises et communautés de foi" },
    text: {
      en: "Mobilise your community to pray, give, volunteer and stand with women in distress.",
      fr: "Mobilisez votre communauté pour prier, donner, s'engager et soutenir les femmes en détresse.",
    },
    acts: [
      { en: "Share the mission", fr: "Faire connaître la mission" },
      { en: "Send volunteers", fr: "Envoyer des bénévoles" },
      { en: "Support a place", fr: "Soutenir une place" },
    ],
  },
  {
    id: "ngo",
    title: { en: "NGOs and community organisations", fr: "ONG et organisations communautaires" },
    text: {
      en: "Work alongside us, share referrals, and help make sure no woman falls between services.",
      fr: "Travailler à nos côtés, partager les orientations et faire en sorte qu'aucune femme ne tombe entre les mailles des services.",
    },
    acts: [
      { en: "Refer women", fr: "Orienter des femmes" },
      { en: "Share expertise", fr: "Partager votre expertise" },
      { en: "Joint follow-up", fr: "Suivi commun" },
    ],
  },
  {
    id: "business",
    title: { en: "Businesses and employers", fr: "Entreprises et employeurs" },
    text: {
      en: "Open doors to training, work and practical resources that help a woman stand on her own.",
      fr: "Ouvrir des portes vers la formation, le travail et des ressources concrètes qui aident une femme à se relever.",
    },
    acts: [
      { en: "Mentor a woman", fr: "Mentorer une femme" },
      { en: "Offer training or work", fr: "Proposer formation ou emploi" },
      { en: "Donate supplies or services", fr: "Donner fournitures ou services" },
    ],
  },
  {
    id: "foundation",
    title: { en: "Foundations and individual partners", fr: "Fondations et partenaires individuels" },
    text: {
      en: "Fund the pilot, sponsor a place, or help build the foundation for the work that follows.",
      fr: "Financer le pilote, parrainer une place ou aider à bâtir les fondations du travail à venir.",
    },
    acts: [
      { en: "Sponsor a place", fr: "Parrainer une place" },
      { en: "Fund the pilot", fr: "Financer le pilote" },
      { en: "Open a network", fr: "Ouvrir votre réseau" },
    ],
  },
];
