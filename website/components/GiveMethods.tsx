"use client";

import { useState } from "react";
import { CONTACT, isPlaceholder, liveUrl } from "@/lib/site";
import { useLang } from "@/lib/i18n";
import { Icon } from "./Art";

export default function GiveMethods() {
  const { t } = useLang();
  const [copied, setCopied] = useState<string | null>(null);

  const rows: { key: string; label: string; value: string }[] = [
    { key: "bank", label: t("Bank transfer", "Virement bancaire"), value: CONTACT.bank },
    { key: "tmoney", label: "T-Money", value: CONTACT.tmoney },
    { key: "flooz", label: t("Flooz / Moov Money", "Flooz / Moov Money"), value: CONTACT.flooz },
    { key: "intl", label: t("International transfer", "Virement international"), value: CONTACT.intl },
  ];
  const online = liveUrl(CONTACT.online);
  const onlineShown = online ? t("Giving page ready", "Page de don prête") : CONTACT.online;
  const unconfirmed =
    rows.some((r) => isPlaceholder(r.value)) ||
    isPlaceholder(CONTACT.online) ||
    !online;

  async function copy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied((c) => (c === key ? null : c)), 2200);
    } catch {
      /* clipboard unavailable: the value stays visible to copy by hand */
    }
  }

  return (
    <div className="methods">
      <ul className="method-list">
        {rows.map((row) => {
          const placeholder = isPlaceholder(row.value);
          return (
            <li key={row.key} className="method-row">
              <div className="method-info">
                <span className="method-label">{row.label}</span>
                <span className={`method-value${placeholder ? " ph" : ""}`}>{row.value}</span>
              </div>
              {!placeholder ? (
                <button
                  type="button"
                  className="method-copy"
                  onClick={() => copy(row.key, row.value)}
                  aria-label={`${t("Copy", "Copier")}: ${row.label}`}
                >
                  <Icon name={copied === row.key ? "check" : "copy"} size={18} />
                  <span>{copied === row.key ? t("Copied", "Copié") : t("Copy", "Copier")}</span>
                </button>
              ) : null}
            </li>
          );
        })}

        <li className="method-row">
          <div className="method-info">
            <span className="method-label">{t("Online giving", "Don en ligne")}</span>
            {online ? (
              <a className="method-online" href={online} target="_blank" rel="noopener noreferrer">
                {onlineShown}
                <Icon name="arrow" size={16} />
              </a>
            ) : (
              <span className="method-value ph">{onlineShown}</span>
            )}
          </div>
          {online ? (
            <a className="method-copy" href={online} target="_blank" rel="noopener noreferrer">
              <span>{t("Open", "Ouvrir")}</span>
              <Icon name="arrow" size={16} />
            </a>
          ) : null}
        </li>

        <li className="method-row">
          <div className="method-info">
            <span className="method-label">{t("In person in Ghana or Togo", "En personne au Ghana ou au Togo")}</span>
            <span className="method-value">
              {t("By arrangement with the team.", "Sur rendez-vous avec l’équipe.")}
            </span>
          </div>
        </li>
      </ul>

      {unconfirmed ? (
        <p className="methods-note" role="note">
          {t(
            "The bank, mobile-money and transfer details shown in brackets are still being confirmed. Send a pledge and we will contact you with the exact details as soon as they are published.",
            "Les coordonnées bancaires, de mobile money et de virement encore entre crochets sont en cours de confirmation. Envoyez une promesse de don et nous vous communiquerons les coordonnées exactes dès leur publication.",
          )}
        </p>
      ) : null}
    </div>
  );
}
