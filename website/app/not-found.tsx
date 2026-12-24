"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { SproutMark } from "@/components/Art";

export default function NotFound() {
  const { t } = useLang();
  return (
    <div className="notfound">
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
