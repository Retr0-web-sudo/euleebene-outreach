/* ============================================================
   Euleebene Outreach Worldwide — site script
   >>> EDIT CONTACT BELOW <<<
   ============================================================ */
const CONTACT = {
  phone:  "[+228 XX XX XX XX]",
  email:  "[e-mail address]",
  bank:   "[bank name • account name • account number]",
  tmoney: "[T-Money number]",
  flooz:  "[Flooz / Moov Money number]",
  intl:   "[IBAN / SWIFT / reference]",
  online: "[online giving link]",
};
/* ============================================================ */
(() => {
  "use strict";
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  const PLACES = [false, false, false, false];

  function renderSlots() {
    const host = $("#slots");
    if (!host) return;
    host.innerHTML = PLACES.map((funded, i) => {
      const no = String(i + 1).padStart(2, "0");
      const statusEN = funded ? "Supported" : "Open";
      const statusFR = funded ? "Soutenue" : "Disponible";
      const descEN = "A woman selected with care against written criteria.";
      const descFR = "Une femme choisie avec soin selon des critères écrits.";
      return `
        <article class="slot${funded ? " is-funded" : ""} reveal">
          <div class="slot-top">
            <span class="slot-label">PLACE ${no}</span>
            <span class="status" data-fr="${statusFR}">${statusEN}</span>
          </div>
          <div class="slot-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path class="ss-stem" d="M12 22V10"/><path class="ss-leaf ss-leaf-l" d="M12 14c-4 0-6-3-6-7 4 0 6 3 6 7z"/><path class="ss-leaf ss-leaf-r" d="M12 12c4 0 6-3 6-7-4 0-6 3-6 7z"/></svg>
          </div>
          <p class="slot-desc" data-fr="${descFR}">${descEN}</p>
          ${funded
            ? `<span class="slot-thanks" data-fr="Merci — cette place est soutenue.">Thank you — this place is supported.</span>`
            : `<a class="slot-link" href="donate.html" data-fr="Soutenir cette place">Support this place <span aria-hidden="true">→</span></a>`}
        </article>`;
    }).join("");
  }

  /* ---------------- language (EN / FR) ---------------- */
  const META = {
    index: {
      en: { title: "Euleebene Outreach Worldwide ? Hope for the woman in distress", desc: "Euleebene Outreach Worldwide stands with women facing abuse, poverty, depression and despair. Mission, vision, how we help, and ways to give, volunteer or partner." },
      fr: { title: "Euleebene Outreach Worldwide ? Espoir pour la femme en d?tresse", desc: "Euleebene Outreach Worldwide accompagne les femmes confront?es ? la violence, ? la pauvret?, ? la d?pression et au d?sespoir. Mission, vision, notre aide, et comment donner, b?n?vole ou devenir partenaire." },
    },
    donate: {
      en: { title: "Give, volunteer, partner ? Euleebene Outreach Worldwide", desc: "Support women in distress: donate, volunteer your skills, or partner with Euleebene Outreach Worldwide." },
      fr: { title: "Donner, b?n?vole, partenaire ? Euleebene Outreach Worldwide", desc: "Soutenez les femmes en d?tresse : faites un don, offrez vos comp?tences ou devenez partenaire d'Euleebene Outreach Worldwide." },
    },
    pilot: {
      en: { title: "The Lom? Pilot ? Euleebene Outreach Worldwide", desc: "The first Hope For The Depressed Woman Projects pilot: four women in Lom?, Togo, six months of close support, launching January 2027." },
      fr: { title: "Le pilote de Lom? ? Euleebene Outreach Worldwide", desc: "Le premier pilote Hope For The Depressed Woman Projects : quatre femmes ? Lom?, Togo, six mois d'accompagnement, lancement janvier 2027." },
    },
  };
  let current = "en";
  const pageKey = () => { const p = document.body && document.body.dataset.page; return (p === "donate" || p === "pilot") ? p : "index"; };

  function applyLang(lang) {
    current = lang;
    const key = pageKey();
    $$("[data-fr]").forEach((el) => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === "fr" ? el.dataset.fr : el.dataset.en;
    });
    $$("[data-lang-block]").forEach((el) => { el.hidden = el.dataset.langBlock !== lang; });
    document.documentElement.lang = lang;
    const meta = (META[key] && META[key][lang]) || META.index[lang];
    document.title = meta.title;
    const md = $('meta[name="description"]');
    if (md) md.content = meta.desc;
    $$(".lang-btn").forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    try { localStorage.setItem("eow-lang", lang); } catch (_) {}
  }

  function initLang() {
    let saved = null; try { saved = localStorage.getItem("eow-lang"); } catch (_) {}
    const isFr = (navigator.language || "").toLowerCase().startsWith("fr");
    applyLang((saved === "fr" || saved === "en") ? saved : (isFr ? "fr" : "en"));
    $$(".lang-btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  }

  function fillContacts() {
    $$("[data-contact]").forEach((el) => { const v = CONTACT[el.dataset.contact]; if (v) el.textContent = v; });
    const hasEmail = CONTACT.email && !CONTACT.email.startsWith("[");
    const hasPhone = CONTACT.phone && !CONTACT.phone.startsWith("[");
    const phoneDigits = (CONTACT.phone || "").replace(/[^+\d]/g, "").replace(/^\+/, "");

    $$('a[data-contact-href="email"]').forEach((a) => { if (hasEmail) a.href = "mailto:" + CONTACT.email; });

    $$("[data-mailto-subject]").forEach((a) => {
      const subj = encodeURIComponent(a.dataset.mailtoSubject || "");
      const body = a.dataset.mailtoBody || "";
      a.href = hasEmail ? `mailto:${CONTACT.email}?subject=${subj}&body=${body}` : "#give";
      if (!hasEmail) a.addEventListener("click", (e) => { e.preventDefault(); document.querySelector("#give")?.scrollIntoView({behavior:"smooth"}); });
    });

    $$("[data-wa-text]").forEach((a) => {
      const text = encodeURIComponent(a.dataset.waText || "Hello Euleebene Outreach");
      a.href = (hasPhone && phoneDigits) ? `https://wa.me/${phoneDigits}?text=${text}` : "#give";
      a.target = (hasPhone && phoneDigits) ? "_blank" : "";
      if (hasPhone && phoneDigits) a.rel = "noopener";
    });
  }

  /* ---------------- nav ---------------- */
  function initNav() {
    const nav = $(".nav"); const burger = $(".burger"); const links = $("#navLinks");
    if (!nav) return;
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    const close = () => { document.body.classList.remove("nav-open"); if (burger) burger.setAttribute("aria-expanded", "false"); };
    if (burger) burger.addEventListener("click", () => { const open = document.body.classList.toggle("nav-open"); burger.setAttribute("aria-expanded", String(open)); });
    if (links) $$("a", links).forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* ---------------- scroll reveal ---------------- */
  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => io.observe(el));
  }

  /* ---------------- ambient particles (hero) ---------------- */
  function initParticles() {
    const c = document.getElementById("heroFx");
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, pts = [], raf = 0;
    const resize = () => {
      const r = c.parentElement.getBoundingClientRect();
      w = c.width = r.width; h = c.height = r.height;
      const n = Math.floor((w * h) / 14000);
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: -0.15 - Math.random() * 0.35,
        r: 0.6 + Math.random() * 1.6, a: 0.15 + Math.random() * 0.35
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        ctx.beginPath(); ctx.fillStyle = `rgba(200,148,62,${p.a * 0.55})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      // soft connections
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx*dx + dy*dy);
          if (d < 120) {
            ctx.beginPath(); ctx.strokeStyle = `rgba(122,58,74,${0.07 * (1 - d/120)})`;
            ctx.lineWidth = 0.6; ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    resize(); window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(raf); else { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
    });
    draw();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderSlots(); fillContacts(); initLang(); initNav(); initReveal(); initParticles();
    const y = $("#year"); if (y) y.textContent = String(new Date().getFullYear());
  });
})();
