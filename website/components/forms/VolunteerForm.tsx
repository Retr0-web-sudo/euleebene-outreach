"use client";

import { useRef, useState, type FormEvent } from "react";
import { useLang } from "@/lib/i18n";
import { VOLUNTEER_ROLES } from "@/lib/site";
import { Field, Honeypot, SelectField, SuccessPanel, TextareaField, errorText } from "./ui";

type ApiResponse = { ok?: boolean; reference?: string; error?: string; errors?: Record<string, string> };

const FIELD_IDS: Record<string, string> = {
  role: "volunteer-role",
  name: "volunteer-name",
  email: "volunteer-email",
  phone: "volunteer-phone",
  city: "volunteer-city",
  availability: "volunteer-availability",
  message: "volunteer-message",
  contact: "volunteer-email",
};

export default function VolunteerForm() {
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
      role: String(fd.get("role") || "any"),
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      city: String(fd.get("city") || ""),
      availability: String(fd.get("availability") || ""),
      message: String(fd.get("message") || ""),
      website: String(fd.get("website") || ""),
      locale: lang,
    };
    try {
      const res = await fetch("/api/volunteer", {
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
        title={t("Thank you. Your application is in.", "Merci. Votre candidature est bien reçue.")}
        actionLabel={t("Send another application", "Envoyer une autre candidature")}
        onReset={() => setDone(null)}
      >
        <p>
          {t(
            "We will read it carefully and contact you for a conversation about fit, safeguarding and next steps. Every placement is confirmed together first.",
            "Nous la lirons attentivement et vous contacterons pour un échange sur le rôle, la protection des personnes accompagnées et la suite. Chaque engagement est confirmé ensemble au préalable.",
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
          id="volunteer-role"
          name="role"
          label={t("Where you would like to help", "Où vous souhaitez aider")}
          defaultValue="any"
          options={[
            { value: "any", label: t("Wherever I am most useful", "Là où je serai le plus utile") },
            ...VOLUNTEER_ROLES.map((r) => ({ value: r.id, label: pick(r.title) })),
          ]}
          error={errors.role}
          className="field-full"
        />
        <Field
          id="volunteer-name"
          name="name"
          label={t("Your name", "Votre nom")}
          required
          autoComplete="name"
          error={errors.name}
          className="field-full"
        />
        <Field
          id="volunteer-email"
          name="email"
          type="email"
          inputMode="email"
          label={t("E-mail", "E-mail")}
          optional={optional}
          autoComplete="email"
          error={errors.email}
        />
        <Field
          id="volunteer-phone"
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
          id="volunteer-city"
          name="city"
          label={t("City and country", "Ville et pays")}
          optional={optional}
          autoComplete="address-level2"
          error={errors.city}
        />
        <SelectField
          id="volunteer-availability"
          name="availability"
          label={t("Time you can offer", "Temps que vous pouvez offrir")}
          defaultValue=""
          optional={optional}
          options={[
            { value: "", label: t("Choose if you like", "Choisissez si vous le souhaitez") },
            { value: "flexible", label: t("Flexible, when needed", "Souple, selon les besoins") },
            { value: "weekly", label: t("A few hours each week", "Quelques heures par semaine") },
            { value: "monthly", label: t("A few hours each month", "Quelques heures par mois") },
            { value: "remote", label: t("Remote or by phone only", "À distance ou par téléphone uniquement") },
          ]}
          error={errors.availability}
        />
        <TextareaField
          id="volunteer-message"
          name="message"
          label={t("Your experience and how you would like to help", "Votre expérience et la façon dont vous aimeriez aider")}
          optional={optional}
          rows={4}
          maxLength={2000}
          error={errors.message}
          className="field-full"
        />
      </div>

      <div className="form-submit-row">
        <button type="submit" className="btn btn-gold btn-lg" disabled={sending}>
          {sending ? t("Sending…", "Envoi…") : t("Send my application", "Envoyer ma candidature")}
        </button>
        <p className="form-privacy">
          {t(
            "Your details are kept private and used only to follow up on your offer.",
            "Vos informations restent confidentielles et servent uniquement à donner suite à votre proposition.",
          )}
        </p>
      </div>
    </form>
  );
}
