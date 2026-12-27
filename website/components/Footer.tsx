"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { BRAND } from "@/lib/site";
import { SproutMark, Icon } from "./Art";
import { EmailLine, PhoneLine } from "./ContactBits";

export default function Footer() {
  const { t, lang, pick } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <p className="footer-big">
            {t("There is hope", "Il y a de l’espérance")} <em>{t("for a tree.", "pour un arbre.")}</em>
          </p>
          <a className="to-top" href="#top" aria-label={t("Back to top", "Retour en haut")}>
            <Icon name="arrowUp" size={20} />
          </a>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand brand-footer">
              <SproutMark className="brand-mark" size={34} />
              <span className="brand-word">
                <span className="brand-top">Euleebene</span>{" "}
                <span className="brand-sub">Global Outreach</span>
              </span>
            </Link>
            <p className="footer-tag">{pick(BRAND.positioning)}</p>
          </div>

          <div className="footer-col">
            <h2 className="footer-h">{t("The foundation", "La fondation")}</h2>
            <Link href="/#foundation">{t("About the foundation", "La fondation")}</Link>
            <Link href="/undertakings">{t("Undertakings", "Projets portés")}</Link>
            <Link href="/undertakings#hope">{t("Hope For The Depressed Woman Projects", "Hope For The Depressed Woman Projects")}</Link>
            <Link href="/pilot">{t("The Lomé pilot", "Le pilote de Lomé")}</Link>
          </div>

          <div className="footer-col">
            <h2 className="footer-h">{t("Ways to help", "Aider")}</h2>
            <Link href="/give">{t("Give", "Donner")}</Link>
            <Link href="/volunteer">{t("Volunteer", "S’engager")}</Link>
            <Link href="/partner">{t("Partner", "Devenir partenaire")}</Link>
            <Link href="/get-involved">{t("Get involved", "S’impliquer")}</Link>
          </div>

          <div className="footer-col footer-contact">
            <h2 className="footer-h">{t("Contact", "Contact")}</h2>
            <p>
              <span className="footer-label">{t("Phone / WhatsApp", "Téléphone / WhatsApp")}</span>
              <PhoneLine />
            </p>
            <p>
              <span className="footer-label">{t("E-mail", "E-mail")}</span>
              <EmailLine />
            </p>
            <p>
              <span className="footer-label">{t("Where we work", "Où nous travaillons")}</span>
              <span>{t("Accra, Ghana · Lomé, Togo", "Accra, Ghana · Lomé, Togo")}</span>
            </p>
            <p>
              <span className="footer-label">{t("Where the pilot begins", "Où commence le pilote")}</span>
              <span>{t("Lomé, Togo · January 2027", "Lomé, Togo · Janvier 2027")}</span>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Euleebene Global Outreach</p>
          <p>{t("Original scenery artwork", "Illustrations de paysages originales")}</p>
          <p className="footer-verse-line">
            {lang === "fr" ? "« Il y a de l’espérance pour un arbre. »" : "“There is hope for a tree.”"}
            <span>Job 14:7</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
