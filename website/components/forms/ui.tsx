"use client";

import type { ReactNode } from "react";
import { useLang, type Lang } from "@/lib/i18n";

export const ERROR_TEXT: Record<string, { en: string; fr: string }> = {
  required: { en: "This field is needed.", fr: "Ce champ est nécessaire." },
  email: { en: "Please check the e-mail address.", fr: "Veuillez vérifier l'adresse e-mail." },
  phone: { en: "Please check the phone number.", fr: "Veuillez vérifier le numéro de téléphone." },
  contact: {
    en: "Leave an e-mail or a phone number so we can reach you.",
    fr: "Laissez un e-mail ou un numéro de téléphone pour que nous puissions vous joindre.",
  },
  invalid: { en: "Please check this field.", fr: "Veuillez vérifier ce champ." },
  too_long: { en: "This is a little too long.", fr: "C'est un peu trop long." },
  form: { en: "Please check the highlighted fields.", fr: "Veuillez vérifier les champs signalés." },
  rate: {
    en: "Too many attempts. Please wait a few minutes and try again.",
    fr: "Trop de tentatives. Veuillez patienter quelques minutes puis réessayer.",
  },
  network: {
    en: "We could not send this just now. Please check your connection and try again.",
    fr: "L'envoi n'a pas abouti. Vérifiez votre connexion et réessayez.",
  },
  server: {
    en: "Something went wrong on our side. Please try again in a moment.",
    fr: "Un problème est survenu de notre côté. Veuillez réessayer dans un instant.",
  },
};

export function errorText(code: string | undefined, lang: Lang): string {
  if (!code) return "";
  const entry = ERROR_TEXT[code] || ERROR_TEXT.invalid;
  return entry[lang];
}

type FieldProps = {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email" | "tel";
  required?: boolean;
  optional?: string;
  autoComplete?: string;
  placeholder?: string;
  inputMode?: "text" | "email" | "tel" | "numeric" | "decimal";
  maxLength?: number;
  error?: string;
  hint?: string;
  className?: string;
};

export function Field({
  id,
  name,
  label,
  type = "text",
  required,
  optional,
  autoComplete,
  placeholder,
  inputMode,
  maxLength,
  error,
  hint,
  className = "",
}: FieldProps) {
  const { lang } = useLang();
  const describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={id}>
        {label}
        {optional ? <span className="field-opt"> {optional}</span> : null}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputMode={inputMode}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      />
      {hint ? (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="field-error">
          {errorText(error, lang)}
        </p>
      ) : null}
    </div>
  );
}

type SelectFieldProps = {
  id: string;
  name: string;
  label: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  required?: boolean;
  optional?: string;
  error?: string;
  hint?: string;
  className?: string;
};

export function SelectField({
  id,
  name,
  label,
  options,
  defaultValue,
  required,
  optional,
  error,
  hint,
  className = "",
}: SelectFieldProps) {
  const { lang } = useLang();
  const describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={id}>
        {label}
        {optional ? <span className="field-opt"> {optional}</span> : null}
      </label>
      <div className="select-wrap">
        <select
          id={id}
          name={name}
          defaultValue={defaultValue}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="field-error">
          {errorText(error, lang)}
        </p>
      ) : null}
    </div>
  );
}

type TextareaFieldProps = {
  id: string;
  name: string;
  label: string;
  rows?: number;
  optional?: string;
  error?: string;
  hint?: string;
  placeholder?: string;
  maxLength?: number;
  className?: string;
};

export function TextareaField({
  id,
  name,
  label,
  rows = 4,
  optional,
  error,
  hint,
  placeholder,
  maxLength,
  className = "",
}: TextareaFieldProps) {
  const { lang } = useLang();
  const describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={id}>
        {label}
        {optional ? <span className="field-opt"> {optional}</span> : null}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      />
      {hint ? (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="field-error">
          {errorText(error, lang)}
        </p>
      ) : null}
    </div>
  );
}

export function Honeypot() {
  return (
    <div className="hp" aria-hidden="true">
      <label htmlFor="hp-website">Website</label>
      <input id="hp-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function SuccessPanel({
  reference,
  title,
  children,
  actionLabel,
  onReset,
  extra,
}: {
  reference: string;
  title: string;
  children: ReactNode;
  actionLabel: string;
  onReset: () => void;
  extra?: ReactNode;
}) {
  return (
    <div className="form-success" role="status" aria-live="polite">
      <span className="success-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 12.5l4.6 4.6L19.5 6.5" />
        </svg>
      </span>
      <h3 className="success-title">{title}</h3>
      <p className="success-ref">
        <span>Reference</span>
        <code>{reference}</code>
      </p>
      <div className="success-body">{children}</div>
      {extra}
      <button type="button" className="btn btn-ghost-dark btn-sm" onClick={onReset}>
        {actionLabel}
      </button>
    </div>
  );
}
