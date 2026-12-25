"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ADMIN_KINDS, STATUS_OPTIONS, type AdminData, type AdminKind, type AdminRow } from "@/lib/admin-config";

const KIND_LABEL: Record<AdminKind, string> = {
  donations: "Giving pledges",
  volunteers: "Volunteer applications",
  partners: "Partnership inquiries",
};

const STATUS_LABEL: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  received: "Received",
  closed: "Closed",
  in_touch: "In touch",
  screening: "Screening",
  placed: "Placed",
  active: "Active",
};

const FREQ_LABEL: Record<string, string> = { once: "One-time", monthly: "Monthly" };
const DESIGNATION_LABEL: Record<string, string> = { general: "Where needed most", pilot: "Lomé pilot", foundation: "Foundation growth" };
const METHOD_LABEL: Record<string, string> = {
  undecided: "Not sure yet",
  bank: "Bank transfer",
  tmoney: "T-Money",
  flooz: "Flooz / Moov Money",
  intl: "International transfer",
  online: "Online giving",
  person: "In person",
};

function formatDate(iso: string | number | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }) + " UTC";
}

function text(row: AdminRow, key: string): string {
  const v = row[key];
  return v === null || v === undefined ? "" : String(v);
}

function roleLabel(role: string): string {
  const map: Record<string, string> = {
    any: "Wherever most useful",
    counsellor: "Psychologist or counsellor",
    medical: "Medical doctor or nurse",
    livelihood: "Business or livelihood mentor",
    legal: "Legal advisor",
    casework: "Social worker or case follow-up",
    logistics: "Logistics and transport",
  };
  return map[role] || role;
}

function laneLabel(lane: string): string {
  const map: Record<string, string> = {
    church: "Church or faith community",
    ngo: "NGO or community organisation",
    business: "Business or employer",
    foundation: "Foundation or individual partner",
  };
  return map[lane] || lane;
}

export default function AdminDashboard({ data, error }: { data: AdminData | null; error?: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminKind>("donations");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [rowError, setRowError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const rows = useMemo(() => (data ? data[tab] : []), [data, tab]);
  const counts = useMemo(() => {
    const out: Record<AdminKind, { total: number; fresh: number }> = {
      donations: { total: 0, fresh: 0 },
      volunteers: { total: 0, fresh: 0 },
      partners: { total: 0, fresh: 0 },
    };
    if (!data) return out;
    for (const kind of ADMIN_KINDS) {
      out[kind].total = data[kind].length;
      out[kind].fresh = data[kind].filter((r) => r.status === "new").length;
    }
    return out;
  }, [data]);

  async function saveStatus(kind: AdminKind, row: AdminRow) {
    const key = `${kind}:${row.id}`;
    const nextStatus = drafts[key] ?? (row.status ? String(row.status) : "new");
    if (nextStatus === row.status) return;
    setSavingKey(key);
    setRowError(null);
    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, id: row.id, status: nextStatus }),
      });
      if (res.status === 401) {
        router.replace("/admin/login");
        router.refresh();
        return;
      }
      if (!res.ok) throw new Error("save failed");
      setDrafts((d) => {
        const next = { ...d };
        delete next[key];
        return next;
      });
      startTransition(() => router.refresh());
    } catch {
      setRowError("That status could not be saved. Please try again.");
    } finally {
      setSavingKey(null);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => undefined);
    router.replace("/admin/login");
    router.refresh();
  }

  const statusCell = (kind: AdminKind, row: AdminRow) => {
    const key = `${kind}:${row.id}`;
    const current = row.status ? String(row.status) : "new";
    const value = drafts[key] ?? current;
    const dirty = value !== current;
    return (
      <div className="admin-status">
        <label className="sr-only" htmlFor={`status-${key}`}>
          Status for {row.reference}
        </label>
        <select
          id={`status-${key}`}
          value={value}
          onChange={(e) => setDrafts((d) => ({ ...d, [key]: e.target.value }))}
        >
          {STATUS_OPTIONS[kind].map((s) => (
            <option key={s} value={s}>
              {STATUS_LABEL[s] || s}
            </option>
          ))}
        </select>
        {dirty ? (
          <button
            type="button"
            className="admin-save"
            onClick={() => saveStatus(kind, row)}
            disabled={savingKey === key}
          >
            {savingKey === key ? "Saving…" : "Save"}
          </button>
        ) : null}
      </div>
    );
  };

  return (
    <main id="main" tabIndex={-1} className="admin-dash">
      <header className="admin-top">
        <div>
          <p className="admin-crumb">Euleebene Global Outreach · charity foundation</p>
          <h1 className="admin-title">Admin workspace</h1>
        </div>
        <div className="admin-top-actions">
          <Link href="/" className="btn-admin-ghost">
            View site
          </Link>
          <button type="button" className="btn-admin-ghost" onClick={logout}>
            Sign out
          </button>
        </div>
      </header>

      {error ? (
        <p className="form-alert admin-alert" role="alert">
          {error}
        </p>
      ) : null}

      <div className="admin-stats" aria-label="Overview">
        {ADMIN_KINDS.map((kind) => (
          <button
            key={kind}
            type="button"
            className={`admin-stat${tab === kind ? " is-on" : ""}`}
            onClick={() => {
              setTab(kind);
              setRowError(null);
            }}
            aria-pressed={tab === kind}
          >
            <span className="admin-stat-value">{counts[kind].total}</span>
            <span className="admin-stat-label">{KIND_LABEL[kind]}</span>
            <span className="admin-stat-sub">{counts[kind].fresh} new</span>
          </button>
        ))}
      </div>

      <section className="admin-panel" aria-live="polite">
        <div className="admin-panel-head">
          <div>
            <h2 className="admin-h2">{KIND_LABEL[tab]}</h2>
            <p className="admin-muted">
              {tab === "donations"
                ? "Pledges sent from the giving page. Mark a gift as received once it has arrived."
                : tab === "volunteers"
                  ? "Applications sent from the volunteering page. Update the status as you talk with each person."
                  : "Inquiries sent from the partnership page. Update the status as the conversation moves."}
            </p>
          </div>
          <a className="btn-admin-ghost" href={`/api/admin/export?type=${tab}`}>
            Export CSV
          </a>
        </div>

        {rowError ? (
          <p className="form-alert" role="alert">
            {rowError}
          </p>
        ) : null}

        {!data ? null : rows.length === 0 ? (
          <p className="admin-empty">Nothing here yet.</p>
        ) : (
          <div className="admin-table-wrap" tabIndex={0} role="region" aria-label={`${KIND_LABEL[tab]} table`}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th scope="col">Received</th>
                  <th scope="col">Reference</th>
                  {tab === "donations" ? (
                    <>
                      <th scope="col">Donor</th>
                      <th scope="col">Pledge</th>
                      <th scope="col">Method</th>
                      <th scope="col">Note</th>
                    </>
                  ) : tab === "volunteers" ? (
                    <>
                      <th scope="col">Volunteer</th>
                      <th scope="col">Role</th>
                      <th scope="col">Availability</th>
                      <th scope="col">Message</th>
                    </>
                  ) : (
                    <>
                      <th scope="col">Contact</th>
                      <th scope="col">Lane</th>
                      <th scope="col">Message</th>
                    </>
                  )}
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td className="admin-nowrap">
                      <span className="admin-date">{formatDate(row.created_at)}</span>
                    </td>
                    <td className="admin-nowrap">
                      <code className="admin-ref">{row.reference}</code>
                    </td>
                    {tab === "donations" ? (
                      <>
                        <td>
                          <strong>{text(row, "name")}</strong>
                          {row.email ? <div className="admin-sub">{text(row, "email")}</div> : null}
                          {row.phone ? <div className="admin-sub">{text(row, "phone")}</div> : null}
                        </td>
                        <td>
                          <div>
                            <strong>{text(row, "amount") || "Amount not stated"}</strong>
                          </div>
                          <div className="admin-sub">
                            {FREQ_LABEL[text(row, "frequency")] || text(row, "frequency")} ·{" "}
                            {DESIGNATION_LABEL[text(row, "designation")] || text(row, "designation")}
                          </div>
                        </td>
                        <td>{METHOD_LABEL[text(row, "method")] || text(row, "method") || "Not sure yet"}</td>
                        <td className="admin-note">{text(row, "note") || <span className="admin-muted">None</span>}</td>
                      </>
                    ) : tab === "volunteers" ? (
                      <>
                        <td>
                          <strong>{text(row, "name")}</strong>
                          {row.email ? <div className="admin-sub">{text(row, "email")}</div> : null}
                          {row.phone ? <div className="admin-sub">{text(row, "phone")}</div> : null}
                          {row.city ? <div className="admin-sub">{text(row, "city")}</div> : null}
                        </td>
                        <td>{roleLabel(text(row, "role"))}</td>
                        <td>{text(row, "availability") || <span className="admin-muted">Not stated</span>}</td>
                        <td className="admin-note">{text(row, "message") || <span className="admin-muted">None</span>}</td>
                      </>
                    ) : (
                      <>
                        <td>
                          <strong>{text(row, "org") || text(row, "name")}</strong>
                          {row.org ? <div className="admin-sub">{text(row, "name")}</div> : null}
                          {row.email ? <div className="admin-sub">{text(row, "email")}</div> : null}
                          {row.phone ? <div className="admin-sub">{text(row, "phone")}</div> : null}
                        </td>
                        <td>{laneLabel(text(row, "lane"))}</td>
                        <td className="admin-note">{text(row, "message") || <span className="admin-muted">None</span>}</td>
                      </>
                    )}
                    <td>{statusCell(tab, row)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {pending ? <p className="admin-muted admin-saving">Refreshing…</p> : null}
      </section>
    </main>
  );
}
