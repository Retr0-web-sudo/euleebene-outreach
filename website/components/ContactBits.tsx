"use client";

import { useState, type ReactNode } from "react";
import { CONTACT, hasEmail, hasPhone, isPlaceholder, mailtoLink, whatsappLink } from "@/lib/site";
import { useLang } from "@/lib/i18n";
import { Icon } from "./Art";

export function PhoneLine({ className = "" }: { className?: string }) {
  const { t } = useLang();
  const phone = CONTACT.phone;
  if (hasPhone()) {
    return (
      <a className={className} href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
        {phone}
      </a>
    );
  }
  return (
    <span className={`${className} ${isPlaceholder(phone) ? "ph" : ""}`.trim()}>
      {phone || t("[phone number]", "[numéro de téléphone]")}
    </span>
  );
}

export function EmailLine({ className = "" }: { className?: string }) {
  const { t } = useLang();
  const email = CONTACT.email;
  if (hasEmail()) {
    return (
      <a className={className} href={`mailto:${email.trim()}`}>
        {email}
      </a>
    );
  }
  return (
    <span className={`${className} ${isPlaceholder(email) ? "ph" : ""}`.trim()}>
      {email || t("[e-mail address]", "[adresse e-mail]")}
    </span>
  );
}

type ContactActionsProps = {
  subject: string;
  body?: string;
  whatsappText?: string;
  emailLabel?: ReactNode;
  waLabel?: ReactNode;
  className?: string;
  compact?: boolean;
  tone?: "dark" | "light";
};

/**
 * Email + WhatsApp actions built from CONTACT. While the contact details
 * are still placeholders, clicking explains that instead of opening a
 * broken link. Fill CONTACT in lib/site.ts and both become live.
 */
export function ContactActions({
  subject,
  body = "",
  whatsappText,
  emailLabel,
  waLabel,
  className = "",
  compact = false,
  tone = "dark",
}: ContactActionsProps) {
  const { t } = useLang();
  const [note, setNote] = useState(false);
  const mail = mailtoLink(subject, body);
  const wa = whatsappLink(whatsappText || `${subject}\n\n${body}`.trim());
  const sizeClass = compact ? "btn-sm" : "";
  const ghostClass = tone === "light" ? "btn-ghost-dark" : "btn-ghost-light";

  const missing = () => setNote(true);

  return (
    <div className={`contact-actions ${className}`.trim()}>
      <div className="contact-actions-row">
        {mail ? (
          <a className={`btn btn-gold ${sizeClass}`} href={mail}>
            <Icon name="mail" size={18} />
            {emailLabel || t("Email us", "Écrivez-nous")}
          </a>
        ) : (
          <button type="button" className={`btn btn-gold ${sizeClass}`} onClick={missing}>
            <Icon name="mail" size={18} />
            {emailLabel || t("Email us", "Écrivez-nous")}
          </button>
        )}
        {wa ? (
          <a
            className={`btn ${ghostClass} ${sizeClass}`}
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={18} />
            {waLabel || t("WhatsApp us", "WhatsApp")}
          </a>
        ) : (
          <button type="button" className={`btn ${ghostClass} ${sizeClass}`} onClick={missing}>
            <Icon name="whatsapp" size={18} />
            {waLabel || t("WhatsApp us", "WhatsApp")}
          </button>
        )}
      </div>
      <p className={`contact-note${note ? " is-visible" : ""}`} role="status" aria-live="polite">
        {t(
          "Our phone and e-mail are being confirmed. They will be published here shortly.",
          "Nos coordonnées téléphoniques et e-mail sont en cours de confirmation. Elles seront publiées ici très bientôt.",
        )}
      </p>
    </div>
  );
}
