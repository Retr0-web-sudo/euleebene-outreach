"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { SproutMark, Icon } from "./Art";
import { EmailLine, PhoneLine } from "./ContactBits";

export default function Footer() {
  const { t, lang } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <p className="footer-big">
            {t("There is hope", "Il y a de l'espérance")} <em>{t("for a tree.", "pour un arbre.")}</em>
          </p>
          <a className="to-top" href="#top" aria-label={t("Back to top", "Retour en haut")}>
            <Icon name="arrowUp" size={20} />
          </a>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand brand-footer" aria-label="Euleebene Outreach Worldwide">
              <SproutMark className="brand-mark" size={34} />
              <span className="brand-word">
                Euleebene <em>Outreach</em>
              </span>
            </Link>
            <p className="footer-tag">
              {t(
                "Hope For The Depressed Woman Projects: a project of hope for the woman in distress.",
                "Hope For The Depressed Woman Projects : un projet d'espérance pour la femme en détresse.",
              )}
            </p>
          </div>

          <div className="footer-col">
            <h2 className="footer-h">{t("Explore", "Découvrir")}</h2>
            <Link href="/#mission">{t("Mission", "Mission")}</Link>
            <Link href="/#need">{t("The need", "Le besoin")}</Link>
            <Link href="/#who-we-help">{t("Who we help", "Qui nous aidons")}</Link>
            <Link href="/pilot">{t("The Lomé pilot", "Le pilote de Lomé")}</Link>
          </div>

          <div className="footer-col">
            <h2 className="footer-h">{t("Ways to help", "Aider")}</h2>
            <Link href="/give">{t("Give", "Donner")}</Link>
            <Link href="/volunteer">{t("Volunteer", "S'engager")}</Link>
            <Link href="/partner">{t("Partner", "Devenir partenaire")}</Link>
            <Link href="/get-involved">{t("Get involved", "S'impliquer")}</Link>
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
              <span className="footer-label">{t("Pilot location", "Lieu du pilote")}</span>
              <span>Lomé, Togo</span>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Euleebene Outreach Worldwide</p>
          <p>{t("Portrait photo via Unsplash", "Photo de portrait via Unsplash")}</p>
          <p className="footer-verse-line">
            {lang === "fr" ? "« Il y a de l'espérance pour un arbre. »" : "“There is hope for a tree.”"}
            <span>Job 14:7</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
