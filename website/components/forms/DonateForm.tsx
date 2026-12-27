"use client";

import { useRef, useState, type FormEvent } from "react";
import { useLang } from "@/lib/i18n";
import { Field, Honeypot, SelectField, SuccessPanel, TextareaField, errorText } from "./ui";

type ApiResponse = {
  ok?: boolean;
  reference?: string;
  online?: string | null;
  error?: string;
  errors?: Record<string, string>;
};

const FIELD_IDS: Record<string, string> = {
  name: "donate-name",
  email: "donate-email",
  phone: "donate-phone",
  amount: "donate-amount",
  note: "donate-note",
  contact: "donate-email",
  frequency: "donate-frequency",
  designation: "donate-designation",
  method: "donate-method",
};

export default function DonateForm() {
  const { t, lang } = useLang();
  const formRef = useRef<HTMLFormElement | null>(null);
  const alertRef = useRef<HTMLParagraphElement | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ reference: string; online: string | null } | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending || !formRef.current) return;
    setSending(true);
    setErrors({});
    setFormError("");
    const fd = new FormData(formRef.current);
    const payload = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      amount: String(fd.get("amount") || ""),
      frequency: String(fd.get("frequency") || "once"),
      designation: String(fd.get("designation") || "general"),
      method: String(fd.get("method") || "undecided"),
      note: String(fd.get("note") || ""),
      website: String(fd.get("website") || ""),
      locale: lang,
    };
    try {
      const res = await fetch("/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as ApiResponse;
      if (res.ok && data.ok && data.reference) {
        setDone({ reference: data.reference, online: data.online || null });
        formRef.current.reset();
        setSending(false);
        return;
      }
      setSending(false);
      if (data.errors && Object.keys(data.errors).length) {
        setErrors(data.errors);
        setFormError(errorText("form", lang));
        const first = Object.keys(data.errors)[0];
        const target = FIELD_IDS[first];
        if (target) document.getElementById(target)?.focus();
        else alertRef.current?.focus();
      } else if (res.status === 429 || data.error === "rate") {
        setFormError(errorText("rate", lang));
      } else {
        setFormError(errorText(data.error === "invalid" ? "form" : "server", lang));
      }
      alertRef.current?.focus();
    } catch {
      setSending(false);
      setFormError(errorText("network", lang));
      alertRef.current?.focus();
    }
  }

  if (done) {
    return (
      <SuccessPanel
        reference={done.reference}
        title={t("Thank you. Your pledge is recorded.", "Merci. Votre promesse de don est enregistrée.")}
        actionLabel={t("Make another pledge", "Faire une autre promesse")}
        onReset={() => setDone(null)}
        extra={
          done.online ? (
            <a className="btn btn-gold" href={done.online} target="_blank" rel="noopener noreferrer">
              {t("Continue to online giving", "Continuer vers le don en ligne")}
            </a>
          ) : null
        }
      >
        <p>
          {t(
            "A member of the team will contact you to confirm your gift and how to complete it. Keep this reference for your records.",
            "Un membre de l'équipe vous contactera pour confirmer votre don et la manière de le finaliser. Conservez cette référence.",
          )}
        </p>
      </SuccessPanel>
    );
  }

  const optional = t("(optional)", "(facultatif)");

  return (
    <form ref={formRef} className="site-form" onSubmit={onSubmit} noValidate>
      <Honeypot />
      <p
        ref={alertRef}
        className={`form-alert${formError ? " is-visible" : ""}`}
        role="alert"
        tabIndex={-1}
        aria-live="assertive"
      >
        {formError}
      </p>

      <div className="form-grid">
        <Field
          id="donate-name"
          name="name"
          label={t("Your name", "Votre nom")}
          required
          autoComplete="name"
          error={errors.name}
          className="field-full"
        />
        <Field
          id="donate-email"
          name="email"
          type="email"
          inputMode="email"
          label={t("E-mail", "E-mail")}
          optional={optional}
          autoComplete="email"
          error={errors.email}
        />
        <Field
          id="donate-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          label={t("Phone or WhatsApp", "Téléphone ou WhatsApp")}
          optional={optional}
          autoComplete="tel"
          placeholder={t("Your number", "Votre numéro")}
          error={errors.phone}
        />
        {errors.contact ? (
          <p className="field-error field-full" role="alert">
            {errorText(errors.contact, lang)}
          </p>
        ) : (
          <p className="field-hint field-full">
            {t(
              "Leave an e-mail or a phone number so we can reach you.",
              "Laissez un e-mail ou un numéro de téléphone pour que nous puissions vous joindre.",
            )}
          </p>
        )}

        <Field
          id="donate-amount"
          name="amount"
          label={t("Amount you wish to give", "Montant que vous souhaitez donner")}
          optional={optional}
          placeholder={t("Any amount, any currency", "Tout montant, toute devise")}
          error={errors.amount}
        />
        <SelectField
          id="donate-frequency"
          name="frequency"
          label={t("How often", "Fréquence")}
          defaultValue="once"
          options={[
            { value: "once", label: t("One-time gift", "Don ponctuel") },
            { value: "monthly", label: t("Monthly gift", "Don mensuel") },
          ]}
          error={errors.frequency}
        />
        <SelectField
          id="donate-designation"
          name="designation"
          label={t("Where you would like it to go", "Destination souhaitée")}
          defaultValue="general"
          options={[
            { value: "general", label: t("Where needed most", "Là où le besoin est le plus grand") },
            { value: "pilot", label: t("The Lomé pilot", "Le pilote de Lomé") },
            { value: "foundation", label: t("Building the foundation", "Bâtir la fondation") },
          ]}
          error={errors.designation}
        />
        <SelectField
          id="donate-method"
          name="method"
          label={t("How you would like to give", "Moyen de don souhaité")}
          defaultValue="undecided"
          optional={optional}
          options={[
            { value: "undecided", label: t("Not sure yet", "Je ne sais pas encore") },
            { value: "bank", label: t("Bank transfer", "Virement bancaire") },
            { value: "tmoney", label: t("T-Money", "T-Money") },
            { value: "flooz", label: t("Flooz or Moov Money", "Flooz ou Moov Money") },
            { value: "intl", label: t("International transfer", "Virement international") },
            { value: "online", label: t("Online giving", "Don en ligne") },
            { value: "person", label: t("In person in Ghana or Togo", "En personne au Ghana ou au Togo") },
          ]}
          error={errors.method}
        />
        <TextareaField
          id="donate-note"
          name="note"
          label={t("A word for the team", "Un mot pour l'équipe")}
          optional={optional}
          rows={3}
          maxLength={1500}
          error={errors.note}
          className="field-full"
        />
      </div>

      <div className="form-submit-row">
        <button type="submit" className="btn btn-gold btn-lg" disabled={sending}>
          {sending ? t("Sending…", "Envoi…") : t("Send my pledge", "Envoyer ma promesse")}
        </button>
        <p className="form-privacy">
          {t(
            "We use these details only to respond to your pledge and report on the pilot.",
            "Ces informations servent uniquement à répondre à votre promesse et à vous rendre compte du pilote.",
          )}
        </p>
      </div>
    </form>
  );
}
