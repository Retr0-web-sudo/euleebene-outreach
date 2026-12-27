"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { BRAND } from "@/lib/site";
import { Icon } from "./Art";

type Tier = {
  key: string;
  role: { en: string; fr: string };
  name: { en: string; fr: string };
  note: { en: string; fr: string };
  href: string;
  cta: { en: string; fr: string };
};

const TIERS: Tier[] = [
  {
    key: "foundation",
    role: { en: "The charity foundation", fr: "La fondation caritative" },
    name: { en: BRAND.foundation, fr: BRAND.foundation },
    note: {
      en: "Works from Ghana and Togo: Accra and Lomé. Holds the mission, receives and records every gift, and reports honestly to supporters.",
      fr: "Œuvre depuis le Ghana et le Togo : Accra et Lomé. Porte la mission, reçoit et enregistre chaque don et rend compte honnêtement aux soutiens.",
    },
    href: "/#foundation",
    cta: { en: "About the foundation", fr: "La fondation" },
  },
  {
    key: "undertaking",
    role: { en: "A project undertaking", fr: "Un projet porté" },
    name: { en: BRAND.undertaking, fr: BRAND.undertaking },
    note: {
      en: "The foundation’s current undertaking: practical help, sustained follow-up and hope for women in distress.",
      fr: "Le projet actuel de la fondation : une aide concrète, un suivi durable et de l’espérance pour les femmes en détresse.",
    },
    href: "/undertakings",
    cta: { en: "See the undertakings", fr: "Voir les projets portés" },
  },
  {
    key: "pilot",
    role: { en: "Its first pilot", fr: "Son premier pilote" },
    name: { en: "Lomé, Togo · January 2027", fr: "Lomé, Togo · Janvier 2027" },
    note: {
      en: "In Lomé alone: four women, six months of personal follow-up, and a full report at the end.",
      fr: "À Lomé seulement : quatre femmes, six mois de suivi personnel et un rapport complet à la fin.",
    },
    href: "/pilot",
    cta: { en: "Step inside the pilot", fr: "Entrer dans le pilote" },
  },
];

/** The foundation → undertaking → pilot chain, shared by Home and Undertakings. */
export default function StructureMap({ context = "home" }: { context?: "home" | "undertakings" }) {
  const { pick } = useLang();

  return (
    <ol className="structure-map">
      {TIERS.map((tier) => {
        const onUndertakings = context === "undertakings" && tier.key === "undertaking";
        const onHome = context === "home" && tier.key === "foundation";
        const href = onUndertakings ? "#hope" : onHome ? "#foundation" : tier.href;
        const cta = onUndertakings
          ? { en: "Read about the undertaking", fr: "Lire la présentation du projet" }
          : tier.cta;

        return (
        <li key={tier.key} className={`structure-tier reveal${tier.key === "undertaking" ? " is-undertaking" : ""}`}>
          <span className="structure-dot" aria-hidden="true" />
          <div className="structure-body">
            <p className="structure-role">{pick(tier.role)}</p>
            <div className="structure-card">
              <h3 className="display structure-name">{pick(tier.name)}</h3>
              <p className="structure-note">{pick(tier.note)}</p>
              <Link href={href} className="structure-link">
                {pick(cta)}
                <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
        </li>
        );
      })}
    </ol>
  );
}
