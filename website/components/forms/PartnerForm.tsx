"use client";

import { useRef, useState, type FormEvent } from "react";
import { useLang } from "@/lib/i18n";
import { PARTNER_LANES } from "@/lib/site";
import { Field, Honeypot, SelectField, SuccessPanel, TextareaField, errorText } from "./ui";

type ApiResponse = { ok?: boolean; reference?: string; error?: string; errors?: Record<string, string> };

const FIELD_IDS: Record<string, string> = {
  lane: "partner-lane",
  org: "partner-org",
  name: "partner-name",
  email: "partner-email",
  phone: "partner-phone",
  message: "partner-message",
  contact: "partner-email",
};

export default function PartnerForm() {
  const { t, lang, pick } = useLang();
  const formRef = useRef<HTMLFormElement | null>(null);
  const alertRef = useRef<HTMLParagraphElement | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending || !formRef.current) return;
    setSending(true);
    setErrors({});
    setFormError("");
    const fd = new FormData(formRef.current);
    const payload = {
      lane: String(fd.get("lane") || "church"),
      org: String(fd.get("org") || ""),
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      message: String(fd.get("message") || ""),
      website: String(fd.get("website") || ""),
      locale: lang,
    };
    try {
      const res = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as ApiResponse;
      if (res.ok && data.ok && data.reference) {
        setDone(data.reference);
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
        reference={done}
        title={t("Thank you. Your message is with us.", "Merci. Votre message nous est parvenu.")}
        actionLabel={t("Send another message", "Envoyer un autre message")}
        onReset={() => setDone(null)}
      >
        <p>
          {t(
            "We will read it and come back to you for a first conversation about where our work can meet and what each side can offer.",
            "Nous le lirons et reviendrons vers vous pour un premier échange sur ce que nos travaux peuvent construire ensemble et ce que chaque partie peut apporter.",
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
        <SelectField
          id="partner-lane"
          name="lane"
          label={t("The lane that fits you best", "Le volet qui vous correspond le mieux")}
          defaultValue="church"
          options={PARTNER_LANES.map((p) => ({ value: p.id, label: pick(p.title) }))}
          error={errors.lane}
          className="field-full"
        />
        <Field
          id="partner-org"
          name="org"
          label={t("Church, organisation, business or group", "Église, organisation, entreprise ou groupe")}
          optional={optional}
          autoComplete="organization"
          error={errors.org}
          className="field-full"
        />
        <Field
          id="partner-name"
          name="name"
          label={t("Your name", "Votre nom")}
          required
          autoComplete="name"
          error={errors.name}
          className="field-full"
        />
        <Field
          id="partner-email"
          name="email"
          type="email"
          inputMode="email"
          label={t("E-mail", "E-mail")}
          optional={optional}
          autoComplete="email"
          error={errors.email}
        />
        <Field
          id="partner-phone"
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
        <TextareaField
          id="partner-message"
          name="message"
          label={t("What you have in mind", "Ce que vous envisagez")}
          optional={optional}
          rows={4}
          maxLength={1500}
          placeholder={t(
            "For example: the skills your members could share, people you could refer, or resources you could offer.",
            "Par exemple : les compétences que vos membres pourraient partager, des personnes à orienter, ou des ressources à offrir.",
          )}
          error={errors.message}
          className="field-full"
        />
      </div>

      <div className="form-submit-row">
        <button type="submit" className="btn btn-gold btn-lg" disabled={sending}>
          {sending ? t("Sending…", "Envoi…") : t("Begin the conversation", "Commencer la conversation")}
        </button>
        <p className="form-privacy">
          {t(
            "We reply personally and never add you to a public list.",
            "Nous répondons personnellement et ne vous inscrivons à aucune liste publique.",
          )}
        </p>
      </div>
    </form>
  );
}
