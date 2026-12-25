"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!password || sending) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        router.replace("/admin");
        router.refresh();
        return;
      }
      if (data.error === "rate") setError("Too many attempts. Please wait a few minutes and try again.");
      else if (data.error === "not_configured") setError("Admin access is not configured yet. Set ADMIN_PASSWORD on the server first.");
      else setError("That password did not match. Please try again.");
      setSending(false);
    } catch {
      setError("Could not reach the server. Please try again.");
      setSending(false);
    }
  }

  return (
    <main id="main" tabIndex={-1} className="admin-login">
      <div className="admin-login-box">
        <a className="admin-back" href="/">← Back to the site</a>
        <h1 className="admin-title">Euleebene Global Outreach admin</h1>
        <p className="admin-lede">
          Private workspace for the founding team. Sign in to see giving pledges, volunteer applications and
          partnership inquiries.
        </p>
        <form onSubmit={onSubmit} className="admin-form" noValidate>
          <div className="field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "admin-error" : undefined}
            />
          </div>
          {error ? (
            <p id="admin-error" className="form-alert" role="alert">
              {error}
            </p>
          ) : null}
          <button type="submit" className="btn btn-gold" disabled={sending || !password}>
            {sending ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}
