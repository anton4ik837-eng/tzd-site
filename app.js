(() => {
  "use strict";

  // ВРЕМЕННО: тикеты закрыты из-за лимитов D1. Вернуть true — всё вернётся.
  const SUPPORT_ENABLED = false;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const langToggle = $("#lang-toggle");
  const tabs = $$(".tab");
  const panels = $$(".panel");
  const indicator = $(".tab-indicator");
  const PLANS_API = "https://osu-verify-callback.anton4ik837.workers.dev/api/plans";
  const SUPPORT_API = "https://osu-verify-callback.anton4ik837.workers.dev/api/support";
  const HIT_API = "https://osu-verify-callback.anton4ik837.workers.dev/api/site/hit";
  const STAFF_API = "https://osu-verify-callback.anton4ik837.workers.dev/api/site/staff";
  let activeStaff = STAFF;

  // Метрики посещений сайта: один хит на загрузку документа, без кук и без D1.
  function sendSiteHit() {
    try {
      let vid = localStorage.getItem("tzd-vid");
      if (!vid) {
        vid = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
        localStorage.setItem("tzd-vid", vid);
      }
      const payload = JSON.stringify({ vid, ref: document.referrer || "" });
      const blob = new Blob([payload], { type: "text/plain" });
      if (navigator.sendBeacon) navigator.sendBeacon(HIT_API, blob);
      else fetch(HIT_API, { method: "POST", body: payload, keepalive: true });
    } catch { /* метрики не должны ломать сайт */ }
  }

  if (!SUPPORT_ENABLED) {
    const supportTab = document.querySelector('[data-tab="support"]');
    const supportPanel = document.getElementById("panel-support");
    if (supportTab) supportTab.hidden = true;
    if (supportPanel) supportPanel.hidden = true;
  }

  let lang = localStorage.getItem("tzd-lang") === "en" ? "en" : "ru";

  const get = (path) => path.split(".").reduce((obj, key) => (obj ? obj[key] : undefined), I18N[lang]);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderStaticText() {
    $$("[data-i18n]").forEach((node) => {
      const value = get(node.dataset.i18n);
      if (value !== undefined) node.textContent = value;
    });
    $$("[data-go]").forEach((node) => {
      node.textContent = get("nav")[node.dataset.go];
    });
    tabs.forEach((tab) => { tab.textContent = get(`nav.${tab.dataset.tab}`); });
    langToggle.textContent = get("nav.lang");
    $("#header-join").textContent = get("nav.join");
    if ($("#hero-join")) $("#hero-join").textContent = get("home.join");
  }

  function renderNotes() {
    const host = $("#home-notes");
    host.replaceChildren();
    get("home.notes").forEach((note, i) => {
      const card = el("article", "note reveal");
      card.append(el("h3", "note-title", note.title), el("p", "note-text", note.text));
      card.style.animationDelay = `${i * 70}ms`;
      host.append(card);
    });
  }

  function renderStaff() {
    const host = $("#staff-grid");
    host.replaceChildren();
    const roleNames = get("team.roles");
    activeStaff.forEach((person, i) => {
      const card = el("article", "staff-card reveal");
      card.style.animationDelay = `${i * 70}ms`;
      const top = el("div", "staff-top");
      if (person.avatar) {
        const img = el("img", "avatar");
        img.src = person.avatar;
        img.alt = person.name;
        img.loading = "lazy";
        img.addEventListener("error", () => {
          const fallback = el("div", "avatar-fallback", person.name.slice(0, 1).toUpperCase());
          img.replaceWith(fallback);
        });
        top.append(img);
      } else {
        top.append(el("div", "avatar-fallback", person.name.slice(0, 1).toUpperCase()));
      }
      const info = el("div");
      info.append(el("div", "staff-name", person.name), el("div", "staff-handle", `@${person.handle}`));
      top.append(info);
      const tags = el("div", "role-tags");
      person.roles.forEach((role) => tags.append(el("span", "role-tag", roleNames[role] || role)));
      card.append(top, tags);
      host.append(card);
    });
  }

  function renderHierarchy() {
    const host = $("#hierarchy-grid");
    host.replaceChildren();
    get("team.groups").forEach((group, i) => {
      const box = el("div", "hierarchy-group reveal");
      box.style.animationDelay = `${i * 60}ms`;
      box.append(el("h4", null, group.title));
      const list = el("ul", "chip-list");
      group.items.forEach((item) => list.append(el("li", null, item)));
      box.append(list);
      host.append(box);
    });
  }

  function renderRules() {
    const host = $("#rules-grid");
    host.replaceChildren();
    get("rules.sections").forEach((section, i) => {
      const card = el("article", "rule-card reveal");
      card.style.animationDelay = `${i * 60}ms`;
      const head = el("div", "rule-head");
      head.append(el("span", "rule-num", String(i + 1).padStart(2, "0")), el("h3", "rule-title", section.title));
      const list = el("ul", "rule-list");
      section.items.forEach((item) => {
        const li = el("li");
        li.append(el("div", "rule-item-title", item.t), el("p", "rule-item-desc", item.d));
        list.append(li);
      });
      card.append(head, list);
      host.append(card);
    });
  }

  let plansData = null;
  let plansLoading = false;

  function renderPlans() {
    const host = $("#plans-grid");
    const empty = $("#plans-empty");
    if (!host || !empty) return;
    host.replaceChildren();
    if (plansData === null) {
      empty.hidden = false;
      empty.textContent = get("plans.loading");
      return;
    }
    if (!plansData.length) {
      empty.hidden = false;
      empty.textContent = get("plans.empty");
      return;
    }
    empty.hidden = true;
    const dateFmt = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "ru-RU", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
    plansData.forEach((plan, i) => {
      const card = el("article", "note plan-card reveal");
      card.style.animationDelay = `${i * 70}ms`;
      card.append(el("p", "plan-text", plan.text || ""));
      const meta = el("div", "plan-meta");
      if (plan.author) meta.append(el("span", "plan-author", `${get("plans.by")} ${plan.author}`));
      const done = plan.status === "implemented";
      if (done) meta.append(el("span", "plan-status", get("plans.done")));
      const when = done ? (plan.implemented_at || plan.accepted_at) : plan.accepted_at;
      const date = when ? new Date(when) : null;
      if (date && !Number.isNaN(date.getTime())) meta.append(el("span", "plan-date", dateFmt.format(date)));
      if (meta.childNodes.length) card.append(meta);
      host.append(card);
    });
  }

  async function loadPlans(force = false) {
    // Принудительный перезапрос при открытии вкладки: принятые планы не должны прятаться в кэше открытой страницы.
    if ((!force && plansData !== null) || plansLoading) return;
    plansLoading = true;
    try {
      const response = await fetch(PLANS_API, { cache: "no-store" });
      const json = await response.json();
      plansData = json && Array.isArray(json.plans) ? json.plans : [];
    } catch {
      plansData = [];
    }
    plansLoading = false;
    renderPlans();
  }

  function applyVideoLang() {
    const video = $(".hero-video");
    if (!video) return;
    const sources = video.querySelectorAll("source[data-src-ru]");
    let changed = false;
    sources.forEach((source) => {
      const next = lang === "en" ? source.dataset.srcEn : source.dataset.srcRu;
      if (next && source.getAttribute("src") !== next) {
        source.setAttribute("src", next);
        changed = true;
      }
    });
    const poster = lang === "en" ? video.dataset.posterEn : video.dataset.posterRu;
    if (poster && video.getAttribute("poster") !== poster) video.setAttribute("poster", poster);
    if (!changed) return;
    const wasPlaying = !video.paused;
    const time = video.currentTime || 0;
    const target = lang;
    video.load();
    const restore = () => {
      if (target !== lang) return;
      try { if (time > 0.15) video.currentTime = Math.min(time, 24); } catch { /* источник мог ещё не загрузиться */ }
      if (wasPlaying) video.play().catch(() => {});
    };
    if (video.readyState >= 1) restore();
    else video.addEventListener("loadedmetadata", restore, { once: true });
  }

  function render() {
    document.documentElement.lang = lang;
    renderStaticText();
    applyVideoLang();
    renderNotes();
    renderStaff();
    renderHierarchy();
    renderRules();
    renderPlans();
    loadPlans();
    requestAnimationFrame(() => moveIndicator(false));
  }

  let prevIndicatorX = 0;
  function moveIndicator(glitch = false) {
    const active = tabs.find((tab) => tab.classList.contains("is-active"));
    if (!active) return;
    const toX = active.offsetLeft;
    indicator.style.setProperty("--from-x", `${prevIndicatorX}px`);
    indicator.style.setProperty("--to-x", `${toX}px`);
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${toX}px)`;
    prevIndicatorX = toX;
    if (glitch) {
      indicator.classList.remove("glitch");
      void indicator.offsetWidth;
      indicator.classList.add("glitch");
    }
  }

  function activate(name, push = true) {
    if (!["home", "team", "rules", "plans", "support"].includes(name)) name = "home";
    if (name === "plans") loadPlans(true);
    tabs.forEach((tab) => {
      const on = tab.dataset.tab === name;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", String(on));
    });
    panels.forEach((panel) => panel.classList.toggle("is-active", panel.id === `panel-${name}`));
    moveIndicator(push);
    const veil = $("#glitch-veil");
    if (veil && push && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      veil.classList.remove("fire");
      void veil.offsetWidth;
      veil.classList.add("fire");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (push && location.hash !== `#${name}`) history.pushState(null, "", `#${name}`);
  }

  tabs.forEach((tab) => tab.addEventListener("click", () => activate(tab.dataset.tab)));
  $$("[data-go]").forEach((btn) => btn.addEventListener("click", () => activate(btn.dataset.go)));
  langToggle.addEventListener("click", () => {
    lang = lang === "ru" ? "en" : "ru";
    localStorage.setItem("tzd-lang", lang);
    render();
  });
  window.addEventListener("resize", () => moveIndicator(false));
  window.addEventListener("popstate", () => activate(location.hash.slice(1), false));

  if (SUPPORT_ENABLED) {
  // ---- Связь с админами: тикет с секретной ссылкой ----
  let ticket = null;
  let ticketPoll = null;

  function supportFetch(path, options = {}) {
    return fetch(`${SUPPORT_API}${path}`, {
      ...options,
      headers: { "content-type": "application/json", ...(options.headers || {}) },
    }).then(async (r) => {
      const json = await r.json().catch(() => ({}));
      if (!r.ok || json.error) throw new Error(json.error || `HTTP ${r.status}`);
      return json;
    });
  }

  function ticketUrl(t) {
    const u = new URL(location.href);
    u.search = "";
    u.hash = "";
    u.searchParams.set("ticket", t.id);
    u.searchParams.set("t", t.token);
    u.hash = "support";
    return u.toString();
  }

  function showTicketView(t) {
    ticket = t;
    $("#support-new").hidden = true;
    $("#support-ticket").hidden = false;
    renderTicket();
    if (ticketPoll) clearInterval(ticketPoll);
    ticketPoll = setInterval(renderTicket, 15000);
  }

  async function renderTicket() {
    if (!ticket) return;
    try {
      const data = await supportFetch(`?ticket=${encodeURIComponent(ticket.id)}&t=${encodeURIComponent(ticket.token)}`);
      const status = $("#support-ticket-status");
      status.textContent = data.status === "closed"
        ? `${get("support.closed")} ${ticketUrl(ticket)}`
        : `${get("support.sent")} ${ticketUrl(ticket)}`;
      $("#support-messages").replaceChildren(...(data.messages || []).map((m) => {
        const row = el("div", `support-msg ${m.side === "staff" ? "staff" : "author"}`);
        row.append(el("div", "support-msg-who", m.side === "staff" ? (m.name || "AURA staff") : (m.name || get("support.name"))), el("p", "", m.text));
        return row;
      }));
      const closed = data.status === "closed";
      $("#support-reply-form").hidden = closed;
    } catch (e) {
      $("#support-ticket-status").textContent = e.message || "Ошибка загрузки тикета";
    }
  }

  async function submitSupport(e) {
    e.preventDefault();
    const text = $("#support-text").value.trim();
    if (!text) return;
    const btn = e.target.querySelector("button[type=submit]");
    if (btn) btn.disabled = true;
    try {
      const t = await supportFetch("", {
        method: "POST",
        body: JSON.stringify({ name: $("#support-name").value.trim(), text }),
      });
      history.replaceState(null, "", ticketUrl(t));
      showTicketView(t);
      $("#support-text").value = "";
    } catch (err) {
      alert(err.message || "Не удалось отправить сообщение");
      if (btn) btn.disabled = false;
    }
  }

  async function submitSupportReply(e) {
    e.preventDefault();
    if (!ticket) return;
    const text = $("#support-reply").value.trim();
    if (!text) return;
    try {
      await supportFetch("/reply", {
        method: "POST",
        body: JSON.stringify({ ticket: ticket.id, token: ticket.token, text }),
      });
      $("#support-reply").value = "";
      renderTicket();
    } catch (err) {
      alert(err.message || "Не удалось отправить сообщение");
    }
  }

  if ($("#support-form")) $("#support-form").addEventListener("submit", submitSupport);
  if ($("#support-reply-form")) $("#support-reply-form").addEventListener("submit", submitSupportReply);
  if ($("#support-new-btn")) $("#support-new-btn").addEventListener("click", () => {
    ticket = null;
    if (ticketPoll) { clearInterval(ticketPoll); ticketPoll = null; }
    $("#support-ticket").hidden = true;
    $("#support-new").hidden = false;
    const u = new URL(location.href);
    u.search = "";
    u.hash = "support";
    history.replaceState(null, "", u.toString());
  });

  const params = new URLSearchParams(location.search);
  const ticketId = params.get("ticket");
  const ticketToken = params.get("t");
  if (ticketId && ticketToken) showTicketView({ id: ticketId, token: ticketToken });
  }

  // Состав команды подтягивается из Discord; статический STAFF остаётся запасным.
  function loadSiteStaff() {
    fetch(STAFF_API, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const staff = data && Array.isArray(data.staff) ? data.staff : null;
        if (staff && staff.length) {
          activeStaff = staff;
          renderStaff();
        }
      })
      .catch(() => {});
  }

  // Clickable Discord hotspots over the promo video's CTA pill and QR (19-24 s)
  (() => {
    const wrap = $(".hero-video-wrap");
    const video = $(".hero-video");
    if (!wrap || !video) return;
    const sync = () => wrap.classList.toggle("cta-active", video.currentTime >= 19.2);
    video.addEventListener("timeupdate", sync);
    video.addEventListener("seeked", sync);
    video.addEventListener("play", sync);
    sync();
  })();

  render();
  activate(location.hash.slice(1), false);
  sendSiteHit();
  loadSiteStaff();
})();
