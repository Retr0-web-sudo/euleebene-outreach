"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLang, type Lang } from "@/lib/i18n";
import { Icon, SproutMark } from "./Art";

const NAV = [
  { href: "/foundation", key: "foundation", en: "Foundation", fr: "Fondation", active: "/foundation" as string | null },
  { href: "/undertakings", key: "undertakings", en: "Undertakings", fr: "Projets", active: "/undertakings" as string | null },
  { href: "/pilot", key: "pilot", en: "The pilot", fr: "Le pilote", active: "/pilot" as string | null },
  { href: "/get-involved", key: "involved", en: "Get involved", fr: "S’impliquer", active: "involved" as string | null },
] as const;

const INVOLVED_PATHS = ["/get-involved", "/give", "/volunteer", "/partner"];

function isActive(pathname: string, item: (typeof NAV)[number]): boolean {
  if (!item.active) return false;
  if (item.active === "/pilot") return pathname === "/pilot" || pathname.startsWith("/pilot/");
  if (item.active === "involved") {
    return INVOLVED_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"));
  }
  return pathname === item.active || pathname.startsWith(item.active + "/");
}

export default function Nav() {
  const pathname = usePathname() || "/";
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const panel = panelRef.current;
    const focusFirst = () => {
      const first = panel?.querySelector<HTMLElement>("a, button");
      if (!first) return;
      first.focus();
      // The menu becomes focusable as soon as React removes `inert` and adds
      // `is-open`. If that commit lands a tick later, or the browser has not
      // yet flushed the inert state, force a reflow and try again next frame.
      if (document.activeElement !== first) {
        requestAnimationFrame(() => {
          if (panelRef.current !== panel || !panel?.classList.contains("is-open")) return;
          void panel.offsetWidth;
          first.focus();
        });
      }
    };
    focusFirst();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const nodes = Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((n) => n.offsetParent !== null);
      if (!nodes.length) return;
      const firstNode = nodes[0];
      const lastNode = nodes[nodes.length - 1];
      const activeEl = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (activeEl === firstNode || !panel.contains(activeEl))) {
        e.preventDefault();
        lastNode.focus();
      } else if (!e.shiftKey && activeEl === lastNode) {
        e.preventDefault();
        firstNode.focus();
      }
    };

    const mq = window.matchMedia("(min-width: 1060px)");
    const onWide = () => {
      if (mq.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    mq.addEventListener?.("change", onWide);

    return () => {
      root.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener?.("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  const langButton = (value: Lang, label: string, tabbable = true) => (
    <button
      key={value}
      type="button"
      className={`lang-btn${lang === value ? " is-on" : ""}`}
      onClick={() => setLang(value)}
      aria-pressed={lang === value}
      tabIndex={tabbable ? 0 : -1}
    >
      <span aria-hidden="true">{label}</span>
      <span className="sr-only">{value === "en" ? "English" : "Français"}</span>
    </button>
  );

  return (
    <>
      <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <div className="wrap nav-inner">
          <Link href="/" className="brand" onClick={close}>
            <SproutMark className="brand-mark" size={32} />
            <span className="brand-word">
              <span className="brand-top">Euleebene</span>{" "}
              <span className="brand-sub">Global Outreach</span>
            </span>
            <span className="sr-only">, {t("home", "accueil")}</span>
          </Link>

          <nav className="nav-links" aria-label={t("Primary", "Navigation principale")}>
            {NAV.map((item) => {
              const active = isActive(pathname, item);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={active ? "is-active" : undefined}
                  aria-current={active ? "page" : undefined}
                >
                  {lang === "fr" ? item.fr : item.en}
                </Link>
              );
            })}
          </nav>

          <div className="nav-tools">
            <div className="lang" role="group" aria-label={t("Language", "Langue")}>
              {langButton("en", "EN")}
              {langButton("fr", "FR")}
            </div>
            <Link href="/give" className="btn btn-gold btn-sm nav-cta" onClick={close}>
              {t("Donate", "Donner")}
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="burger"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("Close menu", "Fermer le menu") : t("Open menu", "Ouvrir le menu")}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={panelRef}
        id="mobile-menu"
        className={`mobile-menu${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <div className="wrap mobile-menu-inner">
          <nav className="mobile-menu-links" aria-label={t("Mobile", "Menu mobile")}>
            {NAV.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={close}
                tabIndex={open ? 0 : -1}
                className={isActive(pathname, item) ? "is-active" : undefined}
              >
                {lang === "fr" ? item.fr : item.en}
              </Link>
            ))}
            <Link href="/give" onClick={close} tabIndex={open ? 0 : -1} className="mm-donate">
              {t("Donate", "Donner")}
              <Icon name="arrow" size={22} />
            </Link>
          </nav>
          <div className="mobile-menu-foot">
            <div className="lang" role="group" aria-label={t("Language", "Langue")}>
              {langButton("en", "EN", open)}
              {langButton("fr", "FR", open)}
            </div>
            <p className="mobile-menu-note">
              {t(
                "A charity foundation. Hope For The Depressed Woman Projects is one of its project undertakings.",
                "Une fondation caritative. Hope For The Depressed Woman Projects est l’un de ses projets.",
              )}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
