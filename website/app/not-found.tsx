"use client";

import Link from "next/link";
import { PageMeta, useLang } from "@/lib/i18n";
import { SproutMark } from "@/components/Art";
import { Scenery } from "@/components/Scenery";

const META = {
  en: {
    title: "Page not found · Euleebene Global Outreach",
    desc: "This address has not taken root. Return to the home page of Euleebene Global Outreach, a charity foundation standing with women in distress.",
  },
  fr: {
    title: "Page introuvable · Euleebene Global Outreach",
    desc: "Cette adresse n’a pas pris racine. Revenez à l’accueil d’Euleebene Global Outreach, une fondation caritative aux côtés des femmes en détresse.",
  },
};

export default function NotFound() {
  const { t } = useLang();
  return (
    <div className="notfound">
      <PageMeta meta={META} />
      <div className="notfound-scene" aria-hidden="true">
        <Scenery variant="grove" />
      </div>
      <div className="notfound-veil" aria-hidden="true" />
      <div className="notfound-inner">
        <SproutMark size={46} />
        <h1 className="display notfound-title">
          {t("This page has not taken root.", "Cette page n’a pas pris racine.")}
        </h1>
        <p className="notfound-text">
          {t(
            "The address may have changed, or the page may have been moved. Return to the foundation home and begin again from there.",
            "L’adresse a peut-être changé, ou la page a été déplacée. Revenez à l’accueil de la fondation et reprenez le fil.",
          )}
        </p>
        <Link href="/" className="btn btn-gold btn-lg">
          {t("Back to the home page", "Retour à l’accueil")}
        </Link>
      </div>
    </div>
  );
}
