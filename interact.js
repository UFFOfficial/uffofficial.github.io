/* Interactive extras, on top of app.js (which provides window.UFFSite):
   quick search (/ or Ctrl+K), player preview cards on hover, cards easing in on scroll,
   clickable table rows and a back-to-top button. */
(function start() {
  // app.js loads the league data first, then says it's ready
  if (!window.UFFSite) { window.addEventListener("uffsite-ready", start, { once: true }); return; }
  const site = window.UFFSite;
  const app = document.getElementById("app");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const adminPage = () => /^(admin|uff-admin)$/.test(document.body.dataset.page || "");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const SEARCH_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>';
  const DICE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/><circle cx="15" cy="15" r="1.2"/></svg>';
  const SHARE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.5"/><path d="m7.5 8 4.5-4.5L16.5 8"/><path d="M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5"/></svg>';
  const touch = matchMedia("(hover: none)").matches;

  /* ---------- Toasts ("Link copied") ---------- */
  const toastBox = document.createElement("div");
  toastBox.className = "uffx-toasts";
  toastBox.setAttribute("aria-live", "polite");
  document.body.appendChild(toastBox);
  function toast(text) {
    const t = document.createElement("div");
    t.className = "uffx-toast";
    t.textContent = text;
    toastBox.appendChild(t);
    requestAnimationFrame(() => t.classList.add("show"));
    setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); }, 2200);
  }

  /* ---------- Quick search ---------- */
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "menu-btn uffx-search-btn";
  btn.title = "Search players, teams and pages ( / )";
  btn.setAttribute("aria-label", "Search");
  btn.innerHTML = `<span>Search</span><span class="menu-ico">${SEARCH_ICON}</span>`;
  const actions = document.querySelector(".head-actions");
  if (actions) actions.insertBefore(btn, actions.firstChild);

  const box = document.createElement("div");
  box.className = "uffx-search";
  box.hidden = true;
  box.innerHTML = `<div class="uffx-search-panel uffx-pop" role="dialog" aria-modal="true" aria-label="Search UFF">
      <label class="uffx-search-field">${SEARCH_ICON}<input type="search" placeholder="Search players, teams, pages…" autocomplete="off" spellcheck="false" aria-controls="uffxResults"><kbd>Esc</kbd></label>
      <div class="uffx-results" id="uffxResults" role="listbox"></div>
      <div class="uffx-search-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>/</kbd> search anywhere</span><span><kbd>?</kbd> shortcuts</span></div>
    </div>`;
  document.body.appendChild(box);
  const input = box.querySelector("input");
  const results = box.querySelector(".uffx-results");
  let hits = [], active = 0, lastFocus = null;

  const RECENT = "uffx-recent";
  const recent = () => { try { return JSON.parse(localStorage.getItem(RECENT)) || []; } catch (e) { return []; } };
  const remember = (h) => {
    const list = [h, ...recent().filter((r) => r.href !== h.href)].slice(0, 6).map(({ kind, label, sub, href }) => ({ kind, label, sub, href }));
    try { localStorage.setItem(RECENT, JSON.stringify(list)); } catch (e) {}
  };

  function drawResults() {
    const q = input.value.trim();
    const fromRecent = !q;
    hits = fromRecent ? recent() : site.find(q);
    active = Math.min(active, Math.max(0, hits.length - 1));
    const random = fromRecent ? `<button type="button" class="uffx-random">${DICE}<span><strong>Random player</strong><small>Open a random career profile</small></span></button>` : "";
    if (!hits.length) {
      results.innerHTML = (q ? `<p class="uffx-empty">No players, teams or pages match “${esc(q)}”.</p>`
        : '<p class="uffx-empty">Type a Roblox username, a team or a page name.</p>') + random;
      return;
    }
    let lastKind = "";
    results.innerHTML = (fromRecent ? '<div class="uffx-group">Recent</div>' : "") + hits.map((h, i) => {
      const head = !fromRecent && h.kind !== lastKind ? `<div class="uffx-group">${h.kind}s</div>` : "";
      lastKind = h.kind;
      return `${head}<a class="uffx-hit${i === active ? " active" : ""}" role="option" aria-selected="${i === active}" href="${esc(h.href)}" data-i="${i}">
        <span class="uffx-hit-ico">${h.icon || `<b>${esc(h.kind[0])}</b>`}</span>
        <span class="uffx-hit-text"><strong>${esc(h.label)}</strong>${h.sub ? `<small>${esc(h.sub)}</small>` : ""}</span>
        <span class="uffx-hit-kind">${esc(h.kind)}</span></a>`;
    }).join("") + random;
    site.fillAvatars();
  }
  function move(step) {
    if (!hits.length) return;
    active = (active + step + hits.length) % hits.length;
    results.querySelectorAll(".uffx-hit").forEach((a) => {
      const on = Number(a.dataset.i) === active;
      a.classList.toggle("active", on);
      a.setAttribute("aria-selected", on);
      if (on) a.scrollIntoView({ block: "nearest" });
    });
  }
  function openSearch() {
    hidePeek();
    lastFocus = document.activeElement;
    box.hidden = false;
    document.body.classList.add("uffx-search-open");
    input.value = "";
    active = 0;
    drawResults();
    input.focus();
    requestAnimationFrame(() => box.classList.add("open"));
  }
  function closeSearch() {
    if (box.hidden) return;
    box.classList.remove("open");
    document.body.classList.remove("uffx-search-open");
    box.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function go(i) {
    const h = hits[i];
    if (!h) return;
    remember(h);
    closeSearch();
    location.hash = h.href;
  }
  btn.addEventListener("click", openSearch);
  input.addEventListener("input", () => { active = 0; drawResults(); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); move(e.key === "ArrowDown" ? 1 : -1); }
    else if (e.key === "Enter") { e.preventDefault(); go(active); }
  });
  results.addEventListener("click", (e) => {
    if (e.target.closest(".uffx-random")) {
      const name = site.randomPlayer();
      if (name) { closeSearch(); location.hash = `#/players/${encodeURIComponent(name)}`; }
      return;
    }
    const a = e.target.closest(".uffx-hit");
    if (!a) return;
    e.preventDefault();
    go(Number(a.dataset.i));
  });
  results.addEventListener("mousemove", (e) => {
    const a = e.target.closest(".uffx-hit");
    if (a && Number(a.dataset.i) !== active) move(Number(a.dataset.i) - active);
  });
  box.addEventListener("mousedown", (e) => { if (e.target === box) closeSearch(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !box.hidden) { e.preventDefault(); closeSearch(); return; }
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || "") || (e.target && e.target.isContentEditable);
    if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); box.hidden ? openSearch() : closeSearch(); }
    else if (e.key === "/" && !typing && box.hidden) { e.preventDefault(); openSearch(); }
  });
  window.addEventListener("hashchange", closeSearch);

  /* ---------- Player preview on hover ---------- */
  const peek = document.createElement("div");
  peek.className = "uffx-peek uffx-pop";
  peek.hidden = true;
  document.body.appendChild(peek);
  let peekTimer = 0, peekHideTimer = 0, peekFor = null;

  function hidePeek() {
    clearTimeout(peekTimer);
    clearTimeout(peekHideTimer);
    peekFor = null;
    peek.classList.remove("open");
    peek.hidden = true;
  }
  let sheetAt = 0;
  function showPeek(link, sheet) {
    let name = "";
    try { name = decodeURIComponent(link.getAttribute("href").replace(/^#\/players\//, "").split("/")[0]); } catch (e) { return; }
    if (!name) return;
    const enc = encodeURIComponent(name);
    peek.innerHTML = site.peek(name) + `<div class="peek-actions"><a href="#/players/${enc}">Profile</a><a href="#/compare/alltime/${enc}">Compare</a></div>`;
    peek.classList.toggle("uffx-peek--sheet", !!sheet);
    peek.hidden = false;
    site.fillAvatars();
    if (sheet) {
      sheetAt = Date.now();
      peek.style.left = peek.style.top = "";
      if (navigator.vibrate) try { navigator.vibrate(12); } catch (e) {}
      requestAnimationFrame(() => peek.classList.add("open"));
      return;
    }
    const r = link.getBoundingClientRect(), w = peek.offsetWidth, h = peek.offsetHeight;
    let left = Math.min(Math.max(8, r.left), innerWidth - w - 8);
    let top = r.bottom + 8;
    if (top + h > innerHeight - 8) top = Math.max(8, r.top - h - 8);
    peek.style.left = `${left + scrollX}px`;
    peek.style.top = `${top + scrollY}px`;
    requestAnimationFrame(() => peek.classList.add("open"));
  }
  if (finePointer) {
    document.addEventListener("mouseover", (e) => {
      const link = e.target.closest && e.target.closest('a[href^="#/players/"]');
      if (e.target.closest && e.target.closest(".uffx-peek")) { clearTimeout(peekHideTimer); return; }
      if (!link || adminPage() || link.closest(".uffx-search, .directory-card, .rc-grid")) {
        if (peekFor) { clearTimeout(peekHideTimer); peekHideTimer = setTimeout(hidePeek, 160); }
        clearTimeout(peekTimer);
        return;
      }
      if (link === peekFor) { clearTimeout(peekHideTimer); return; }
      clearTimeout(peekTimer);
      peekTimer = setTimeout(() => { peekFor = link; showPeek(link); }, peekFor ? 120 : 380);
    });
    document.addEventListener("mouseleave", hidePeek);
    window.addEventListener("scroll", () => { if (peekFor) hidePeek(); }, { passive: true });
    window.addEventListener("hashchange", hidePeek);
    document.addEventListener("mousedown", (e) => { if (!e.target.closest(".uffx-peek")) hidePeek(); });
  }
  peek.addEventListener("click", (e) => { if (e.target.closest("a")) hidePeek(); });

  // Phones: press and hold a player's name for the same card, as a sheet at the bottom
  if (touch) {
    let pressTimer = 0, pressAt = null, fired = false;
    document.addEventListener("touchstart", (e) => {
      if (!peek.hidden && !e.target.closest(".uffx-peek") && Date.now() - sheetAt > 350) hidePeek();
      const link = e.target.closest && e.target.closest('a[href^="#/players/"]');
      fired = false;
      clearTimeout(pressTimer);
      if (!link || adminPage() || link.closest(".uffx-peek, .uffx-search") || e.touches.length > 1) return;
      pressAt = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      pressTimer = setTimeout(() => { fired = true; showPeek(link, true); }, 450);
    }, { passive: true });
    document.addEventListener("touchmove", (e) => {
      if (!pressAt) return;
      const t = e.touches[0];
      if (Math.abs(t.clientX - pressAt.x) > 10 || Math.abs(t.clientY - pressAt.y) > 10) { clearTimeout(pressTimer); pressAt = null; }
    }, { passive: true });
    document.addEventListener("touchend", (e) => {
      clearTimeout(pressTimer);
      pressAt = null;
      if (fired) { e.preventDefault(); fired = false; } // the hold opened the card: don't also follow the link
    });
    document.addEventListener("contextmenu", (e) => { if (fired || (e.target.closest && e.target.closest('a[href^="#/players/"]') && !adminPage())) e.preventDefault(); });
    window.addEventListener("hashchange", hidePeek);
  }

  /* ---------- Cards ease in as they scroll into view; table rows open their player/team ---------- */
  const REVEAL = [".card", ".fv-card", ".directory-card", ".ps-card", ".player-section", ".fv-conf > header", ".award-card", ".game-card", ".uff-news-mast",
    // home, news, standings, legacy, tables
    ".fx-h", ".fx-sc", ".fx-chips > a", ".fx-fcard", ".fx-game", ".fx-gfx", ".fx-more > li", ".fx-ranks > li", ".uff-media-card",
    ".nw-lead", ".nw-card", ".nw-row", ".conf-block", ".lgx-podium-card", ".lgx-row", "tbody > tr"].map((s) => `#app ${s}`).join(",");
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("uffx-in");
      seen.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -6% 0px" });

  let lastPage = "";
  // Pages often draw twice (a first pass, then again when league data or news arrives). Anything that shows up in
  // the first few seconds after a page change eases in, but a card that was already shown and is only redrawn
  // (same link or text) stays put instead of flashing in again.
  let revealUntil = 0, staggered = 0;
  const shown = new Map();
  const sig = (el) => el.className + "|" + (el.getAttribute("href") || el.querySelector("a")?.getAttribute("href") || el.textContent.trim().slice(0, 80));
  function decorate() {
    if (adminPage()) return;
    const page = location.hash.split("/").slice(0, 3).join("/");
    const fresh = page !== lastPage;
    lastPage = page;
    if (fresh && !reduced) {
      app.classList.remove("uffx-enter");
      void app.offsetWidth;
      app.classList.add("uffx-enter");
      revealUntil = Date.now() + 3000;
      staggered = 0;
      shown.clear();
      app.querySelectorAll("h1").forEach((h) => h.classList.add("uffx-title"));
    }
    if (!reduced && Date.now() < revealUntil) {
      // Cards go to their hidden start at once (no fade-out first, even if one frame already showed them)
      const snapped = [];
      app.querySelectorAll(REVEAL).forEach((el) => {
        if (!el.classList.contains("uffx-reveal")) { el.classList.add("uffx-snap"); snapped.push(el); }
        if (el.classList.contains("uffx-reveal")) return;
        const key = sig(el), first = shown.get(key);
        el.classList.add("uffx-reveal");
        // drawn again after its own ease-in finished: show it as it was; redrawn mid-ease: ease in again
        if (first && Date.now() - first > 900) { el.classList.add("uffx-in", "uffx-now"); return; }
        if (!first) shown.set(key, Date.now());
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.left < innerWidth) el.style.setProperty("--uffx-delay", `${Math.min(staggered++, 8) * 30}ms`);
        seen.observe(el);
      });
      if (snapped.length) { void app.offsetWidth; snapped.forEach((el) => el.classList.remove("uffx-snap")); }
      if (!app.querySelector("h1.uffx-title")) app.querySelectorAll("h1").forEach((h) => h.classList.add("uffx-title"));
    }
    app.querySelectorAll("table tbody tr").forEach((tr) => {
      if (tr.dataset.uffxRow) return;
      const a = tr.querySelector('a[href^="#/players/"], a[href^="#/teams/"]');
      if (!a) return;
      tr.dataset.uffxRow = a.getAttribute("href");
      tr.classList.add("uffx-row");
    });
    leaderBars();
    // numbers count up when a page opens, not every time a live refresh redraws them
    if (!reduced) app.querySelectorAll(COUNT).forEach((el) => {
      if (el.dataset.uffxCount) return;
      el.dataset.uffxCount = "1";
      if (Date.now() < revealUntil || !el.matches("td.sorted, .game-score, .fx-sc-team i")) counter.observe(el);
    });
    shareButtons();
    teamPage();
  }

  /* ---------- Team pages ---------- */
  const TEAM_TABS = ["overview", "roster", "schedule", "results", "standings", "news"];
  const POS_ORDER = ["QB", "RB", "WR", "TE", "DE", "LB", "DB"];
  let lastTeam = { slug: "", tab: "" };
  const rosterState = { slug: "", pos: "all", q: "" };
  function teamPage() {
    const page = app.querySelector(".team-page");
    if (!page) { lastTeam = { slug: "", tab: "" }; return; }
    const parts = location.hash.split("/");
    const slug = parts[2] || "", tab = parts[3] || "overview";
    if (!page.dataset.uffx) {
      page.dataset.uffx = "1";
      // Switching tabs slides the new tab in from the side it's on
      const body = page.querySelector(".tp-tabs") && page.querySelector(".tp-tabs").nextElementSibling;
      if (body && !reduced && lastTeam.slug === slug && lastTeam.tab !== tab) {
        body.classList.add(TEAM_TABS.indexOf(tab) > TEAM_TABS.indexOf(lastTeam.tab) ? "uffx-tab-next" : "uffx-tab-prev");
      }
      lastTeam = { slug, tab };
      const tabs = page.querySelector(".tp-tabs"), on = tabs && tabs.querySelector(".tp-tab.on");
      if (on && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = on.offsetLeft - (tabs.clientWidth - on.offsetWidth) / 2;
      if (rosterState.slug !== slug) Object.assign(rosterState, { slug, pos: "all", q: "" });
    }
    rosterTools(page);
    flipHints(page);
    sortableTables(page);
    kickoffClock(page, slug);
  }

  // Roster: position chips + a name filter, for the Overview cards and the Roster tab's table
  function rosterItems(page) {
    const cards = [...page.querySelectorAll(".rc-grid .rc")].map((el) => ({
      el, name: (el.querySelector(".rc-name") || el).textContent.trim().toLowerCase(),
      pos: ((el.querySelector(".rc-meta span") || {}).textContent || "").split("/").map((s) => s.trim()).filter(Boolean),
      staff: !!el.querySelector(".pill-staff")
    }));
    const rows = [...page.querySelectorAll(".tp-table--roster tbody tr")].map((el) => ({
      el, name: ((el.children[1] && el.children[1].querySelector("a")) || el).textContent.trim().toLowerCase(),
      pos: ((el.children[2] || {}).textContent || "").split("/").map((s) => s.trim()).filter((s) => /^[A-Z]{1,3}$/.test(s)),
      staff: !!el.querySelector(".pill-staff")
    }));
    return cards.length ? cards : rows;
  }
  function rosterTools(page) {
    const list = page.querySelector(".rc-grid, .tp-table--roster");
    const panel = list && list.closest(".tp-panel");
    if (!panel) return;
    const items = rosterItems(page);
    if (items.length < 4) return;
    let bar = panel.querySelector(".uffx-roster-tools");
    if (!bar) {
      const have = new Set(items.flatMap((i) => i.pos));
      const pos = [...POS_ORDER.filter((p) => have.has(p)), ...[...have].filter((p) => !POS_ORDER.includes(p)).sort()];
      if (items.some((i) => i.staff)) pos.push("Staff");
      bar = document.createElement("div");
      bar.className = "uffx-roster-tools";
      // (no chips when nobody has a position listed: just the name filter)
      bar.innerHTML = `${pos.length ? `<div class="uffx-chips" role="group" aria-label="Filter by position">${["all", ...pos].map((p) => `<button type="button" data-pos="${esc(p)}">${p === "all" ? "All" : esc(p)}</button>`).join("")}</div>` : ""}
        <label class="uffx-roster-find">${SEARCH_ICON}<input type="search" placeholder="Find on roster" autocomplete="off" spellcheck="false" aria-label="Find a player on this roster"></label>
        <span class="uffx-roster-count" aria-live="polite"></span>`;
      const head = panel.querySelector(".hx-head");
      head ? head.after(bar) : panel.prepend(bar);
      bar.querySelector("input").value = rosterState.q;
    }
    applyRoster(page);
  }
  function applyRoster(page) {
    const bar = page.querySelector(".uffx-roster-tools");
    if (!bar) return;
    const items = rosterItems(page), q = rosterState.q.trim().toLowerCase();
    // A position picked on another tab that this tab's list can't filter by counts as All
    const want = bar.querySelector(`[data-pos="${CSS.escape(rosterState.pos)}"]`) ? rosterState.pos : "all";
    let shown = 0;
    items.forEach((i) => {
      const ok = (want === "all" || (want === "Staff" ? i.staff : i.pos.includes(want))) && (!q || i.name.includes(q));
      const was = !i.el.classList.contains("uffx-filtered");
      i.el.classList.toggle("uffx-filtered", !ok);
      if (ok && !was && !reduced) { i.el.classList.remove("uffx-pop-in"); void i.el.offsetWidth; i.el.classList.add("uffx-pop-in"); }
      if (ok) shown++;
    });
    bar.querySelectorAll("[data-pos]").forEach((b) => { const on = b.dataset.pos === want; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    // (text only changes when it has to: every change wakes the page watcher, which runs this again)
    const count = bar.querySelector(".uffx-roster-count");
    const text = shown === items.length ? "" : `Showing ${shown} of ${items.length}`;
    if (count.textContent !== text) count.textContent = text;
    const panel = bar.closest(".tp-panel");
    let none = panel.querySelector(".uffx-roster-none");
    if (!shown && !none) {
      none = document.createElement("p");
      none.className = "uffx-roster-none";
      none.textContent = "No one on this roster matches. Try another position or name.";
      panel.appendChild(none);
    }
    if (none && none.hidden !== !!shown) none.hidden = !!shown;
  }
  app.addEventListener("click", (e) => {
    const chip = e.target.closest(".uffx-roster-tools [data-pos]");
    if (!chip) return;
    rosterState.pos = chip.dataset.pos;
    applyRoster(chip.closest(".team-page"));
  });
  app.addEventListener("input", (e) => {
    if (!e.target.closest(".uffx-roster-find")) return;
    rosterState.q = e.target.value;
    applyRoster(e.target.closest(".team-page"));
  });

  // Overview roster cards: the corner button flips a card over to show the player's career numbers
  // (the rest of the card stays a link to their profile)
  function flipHints(page) {
    page.querySelectorAll(".rc-grid .rc").forEach((card) => {
      if (card.querySelector(".uffx-flip-btn")) return;
      const name = card.querySelector(".rc-name") ? card.querySelector(".rc-name").textContent.trim() : "this player";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "uffx-flip-btn";
      btn.title = "Flip for career stats";
      btn.setAttribute("aria-label", `Career stats for ${name}`);
      btn.setAttribute("aria-pressed", "false");
      btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/></svg>';
      card.appendChild(btn);
    });
  }
  function flip(card) {
    if (card.classList.contains("uffx-flipping")) return;
    if (!card.querySelector(".rc-back")) {
      const link = card.querySelector('.rc-name a[href^="#/players/"]');
      let name = "";
      try { name = decodeURIComponent((link ? link.getAttribute("href") : "").replace(/^#\/players\//, "")); } catch (e) {}
      const enc = encodeURIComponent(name), lines = name ? site.career(name, 2, true) : [];
      const back = document.createElement("div");
      back.className = "rc-back";
      back.innerHTML = `<strong>${esc(name || "Player")}</strong>
        ${lines.length ? `<span class="rc-back-label">All-time</span>${lines.join("")}` : '<p class="peek-none">No career stats yet</p>'}
        <div class="peek-actions"><a href="#/players/${enc}">Profile</a><a href="#/compare/alltime/${enc}">Compare</a></div>`;
      card.appendChild(back);
    }
    const swap = () => {
      const on = card.classList.toggle("uffx-flipped");
      card.querySelector(".uffx-flip-btn").setAttribute("aria-pressed", on);
    };
    if (reduced) return swap();
    card.classList.add("uffx-flipping");
    setTimeout(() => { swap(); card.classList.remove("uffx-flipping"); }, 150);
  }
  app.addEventListener("click", (e) => {
    const btn = e.target.closest(".team-page .rc .uffx-flip-btn");
    if (!btn) return;
    e.preventDefault();
    flip(btn.closest(".rc"));
  });

  // Team tables (roster, standings): click a header to sort, again to flip the order
  function sortableTables(page) {
    page.querySelectorAll("table.tp-table").forEach((table) => {
      if (table.dataset.uffxSort) return;
      table.dataset.uffxSort = "1";
      table.classList.add("uffx-sortable");
      table.querySelectorAll("thead th").forEach((th, i) => { th.dataset.col = i; th.setAttribute("title", `Sort by ${th.textContent.trim()}`); th.setAttribute("role", "button"); th.tabIndex = 0; });
    });
  }
  function sortBy(th) {
    const table = th.closest("table"), col = Number(th.dataset.col), body = table.tBodies[0];
    const dir = th.dataset.dir === "desc" ? "asc" : th.dataset.dir === "asc" ? "desc" : (col === 1 ? "asc" : "desc");
    table.querySelectorAll("thead th").forEach((h) => { delete h.dataset.dir; h.classList.remove("uffx-sort-asc", "uffx-sort-desc"); });
    th.dataset.dir = dir;
    th.classList.add(`uffx-sort-${dir}`);
    // Numbers ("12", "+5", ".500", "1,234") sort as numbers; anything else (names, "W2", "–") as text
    const key = (tr) => {
      const txt = ((tr.children[col] || {}).textContent || "").trim();
      return /^[+-]?[\d,]*\.?\d+%?$/.test(txt) ? Number(txt.replace(/[,%+]/g, "")) : txt.toLowerCase() || "￿";
    };
    const rows = [...body.rows].map((tr, i) => ({ tr, k: key(tr), i }));
    rows.sort((a, b) => {
      let c = typeof a.k === "number" && typeof b.k === "number" ? a.k - b.k : String(a.k).localeCompare(String(b.k), undefined, { numeric: true });
      if (dir === "desc") c = -c;
      return c || a.i - b.i;
    });
    rows.forEach(({ tr }) => body.appendChild(tr));
    if (!reduced) rows.forEach(({ tr }, i) => tr.animate([{ opacity: 0.25, transform: "translateY(-4px)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: Math.min(i, 12) * 18, easing: "ease-out", fill: "backwards" }));
  }
  app.addEventListener("click", (e) => {
    const th = e.target.closest(".team-page table.uffx-sortable thead th");
    if (th) sortBy(th);
  });
  app.addEventListener("keydown", (e) => {
    const th = e.target.closest && e.target.closest(".team-page table.uffx-sortable thead th");
    if (th && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); sortBy(th); }
  });

  // Next Game: a live countdown when the kickoff time is known
  function kickoffClock(page, slug) {
    const panel = page.querySelector(".tp-next");
    if (!panel || panel.querySelector(".uffx-countdown")) return;
    const k = site.teamKickoff(slug);
    if (!k) return;
    const box = document.createElement("div");
    box.className = "uffx-countdown";
    box.dataset.at = k.at;
    box.innerHTML = `<span class="uffx-cd-label">Kickoff in</span><div class="uffx-cd-units">${["Days", "Hrs", "Min", "Sec"].map((u) => `<span><b>00</b><small>${u}</small></span>`).join("")}</div>`;
    (panel.querySelector(".tp-next-meta") || panel.lastElementChild).after(box);
    tick();
  }
  function tick() {
    document.querySelectorAll(".uffx-countdown[data-at]").forEach((box) => {
      let s = Math.max(0, Math.floor((Number(box.dataset.at) - Date.now()) / 1000));
      if (!s && !box.classList.contains("live")) { box.querySelector(".uffx-cd-label").firstChild.data = "Kickoff!"; box.classList.add("live"); }
      const parts = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
      // Text-node edits, so the page watcher isn't woken every second
      box.querySelectorAll("b").forEach((b, i) => { const v = String(parts[i]).padStart(2, "0"); if (b.firstChild.data !== v) b.firstChild.data = v; });
    });
  }
  setInterval(tick, 1000);

  // Header: the logo leans toward the mouse; click it for a burst in the team's colors
  if (finePointer && !reduced) {
    app.addEventListener("mousemove", (e) => {
      const hero = e.target.closest(".team-page .tp-hero");
      if (!hero) return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--uffx-px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty("--uffx-py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    app.addEventListener("mouseout", (e) => {
      const hero = e.target.closest && e.target.closest(".team-page .tp-hero");
      if (hero && !hero.contains(e.relatedTarget)) { hero.style.removeProperty("--uffx-px"); hero.style.removeProperty("--uffx-py"); }
    });
  }
  app.addEventListener("click", (e) => {
    const logo = e.target.closest(".team-page .tp-hero img.tp-logo");
    if (!logo || reduced) return;
    logo.classList.remove("uffx-bounce"); void logo.offsetWidth; logo.classList.add("uffx-bounce");
    const page = logo.closest(".team-page"), cs = getComputedStyle(page);
    const colors = [cs.getPropertyValue("--team").trim(), cs.getPropertyValue("--glow").trim(), "#ffffff"].filter(Boolean);
    const r = logo.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 26; i++) {
      const dot = document.createElement("span");
      dot.className = "uffx-spark";
      const size = 5 + Math.random() * 7;
      Object.assign(dot.style, { left: `${cx}px`, top: `${cy}px`, width: `${size}px`, height: `${size}px`, background: colors[i % colors.length] });
      document.body.appendChild(dot);
      const a = Math.random() * Math.PI * 2, d = r.width * (0.55 + Math.random() * 0.6);
      dot.animate([
        { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d + 30}px)) scale(.3)`, opacity: 0 }
      ], { duration: 700 + Math.random() * 400, easing: "cubic-bezier(.15,.7,.3,1)" }).onfinish = () => dot.remove();
    }
  });

  // Phones: swipe left / right on a team page for the next / previous tab
  if (touch) {
    let sw = null;
    const scrollsSideways = (el, stop) => {
      for (; el && el !== stop; el = el.parentElement) {
        if (el.scrollWidth > el.clientWidth + 2 && /(auto|scroll)/.test(getComputedStyle(el).overflowX)) return true;
      }
      return false;
    };
    app.addEventListener("touchstart", (e) => {
      const page = e.target.closest(".team-page");
      sw = page && e.touches.length === 1 && !scrollsSideways(e.target, page) && !e.target.closest(".tp-tabs, input")
        ? { x: e.touches[0].clientX, y: e.touches[0].clientY, at: Date.now(), page } : null;
    }, { passive: true });
    app.addEventListener("touchend", (e) => {
      if (!sw) return;
      const t = e.changedTouches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y, { page, at } = sw;
      sw = null;
      // A quick, mostly sideways swipe (a slow drag or a scroll doesn't count)
      if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 2 || Date.now() - at > 700) return;
      const tabs = [...page.querySelectorAll(".tp-tabs .tp-tab")], i = tabs.findIndex((a) => a.classList.contains("on"));
      const go = tabs[i + (dx < 0 ? 1 : -1)];
      if (go) location.hash = go.getAttribute("href");
    }, { passive: true });
  }

  /* ---------- Big numbers count up when they come into view ---------- */
  const COUNT = ".hx-lead-val, .ph-stat-v, .tp-tile-num, .ld-num, .ref-side-score, .game-score, .fx-sc-team i, td.sorted";
  const counter = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      counter.unobserve(en.target);
      countUp(en.target);
    });
  }, { rootMargin: "0px 0px -4% 0px" });
  function countUp(el) {
    const node = [...el.childNodes].find((n) => n.nodeType === 3 && /\d/.test(n.data));
    if (!node) return;
    const m = node.data.match(/^(\s*)([\d,]+(?:\.\d+)?)(.*)$/s);
    if (!m) return;
    const end = Number(m[2].replace(/,/g, ""));
    if (!(end > 1)) return;
    const dec = (m[2].split(".")[1] || "").length, comma = m[2].includes(",");
    const fmt = (v) => comma ? v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) : v.toFixed(dec);
    const t0 = performance.now(), dur = Math.min(1100, 450 + Math.log10(end + 1) * 160);
    (function step(now) {
      if (!node.isConnected) return;
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      node.data = m[1] + fmt(p < 1 ? Math.floor(end * e * 10 ** dec) / 10 ** dec : end) + m[3];
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- Stats tables: a slim bar under the ranked column, sized against the leader ---------- */
  function leaderBars() {
    app.querySelectorAll("table").forEach((table) => {
      const cells = [...table.querySelectorAll("tbody td.sorted")];
      if (cells.length < 2 || table.dataset.uffxBars === String(cells.length) + cells[0].textContent) return;
      table.dataset.uffxBars = String(cells.length) + cells[0].textContent;
      const val = (td) => Math.max(0, Number(td.textContent.replace(/[^\d.-]/g, "")) || 0);
      const max = Math.max(...cells.map(val));
      if (!max) return;
      cells.forEach((td) => { td.classList.add("uffx-bar"); td.style.setProperty("--uffx-bar", `${Math.round((val(td) / max) * 100)}%`); });
    });
  }

  /* ---------- Share buttons on player and team pages ---------- */
  function shareButtons() {
    const spots = [[".ph-actions", "ph-btn"], [".tp-hero-text", "tp-share"]];
    spots.forEach(([sel, cls]) => {
      const spot = app.querySelector(sel);
      if (!spot || spot.querySelector(".uffx-share")) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = `${cls} uffx-share`;
      b.innerHTML = `${SHARE}<span>Share</span>`;
      spot.appendChild(b);
    });
  }
  app.addEventListener("click", async (e) => {
    if (!e.target.closest(".uffx-share")) return;
    const url = location.href, title = document.title;
    if (navigator.share && touch) { try { await navigator.share({ title, url }); } catch (err) {} return; }
    try { await navigator.clipboard.writeText(url); toast("Link copied"); return; } catch (err) {}
    // Older browsers / no clipboard permission
    const ta = Object.assign(document.createElement("textarea"), { value: url });
    ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) {}
    ta.remove();
    toast(ok ? "Link copied" : "Couldn't copy: use the address bar");
  });

  /* ---------- Team cards tilt toward the mouse ---------- */
  if (finePointer && !reduced) {
    let tilted = null;
    const untilt = () => { if (tilted) { tilted.style.transform = ""; tilted.style.removeProperty("--uffx-gx"); tilted.classList.remove("uffx-tilting"); tilted = null; } };
    app.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".fv-card");
      if (card !== tilted) untilt();
      if (!card) return;
      tilted = card;
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add("uffx-tilting");
      card.style.transform = `perspective(700px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 11).toFixed(2)}deg) translateY(-4px)`;
      card.style.setProperty("--uffx-gx", `${((x + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty("--uffx-gy", `${((y + 0.5) * 100).toFixed(1)}%`);
    });
    app.addEventListener("mouseleave", untilt);
  }

  /* ---------- Keyboard shortcuts: g then a letter jumps to a page, ? lists them ---------- */
  const JUMPS = [["h", "", "Home"], ["s", "stats", "Stats"], ["t", "teams", "Teams"], ["g", "scores", "Scores"], ["c", "schedule", "Schedule"],
    ["d", "standings", "Standings"], ["p", "players", "Players"], ["m", "compare", "Compare"], ["l", "legacy", "Legacy"], ["r", "records", "Records"]];
  const help = document.createElement("div");
  help.className = "uffx-search uffx-help";
  help.hidden = true;
  help.innerHTML = `<div class="uffx-search-panel uffx-pop" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">
      <div class="uffx-help-head"><strong>Keyboard shortcuts</strong><kbd>Esc</kbd></div>
      <div class="uffx-help-grid">
        <div><span><kbd>/</kbd> or <kbd>Ctrl</kbd><kbd>K</kbd></span>Search</div>
        <div><span><kbd>?</kbd></span>This list</div>
        ${JUMPS.map(([k, , label]) => `<div><span><kbd>G</kbd><kbd>${k.toUpperCase()}</kbd></span>${label}</div>`).join("")}
      </div></div>`;
  document.body.appendChild(help);
  const closeHelp = () => { help.classList.remove("open"); help.hidden = true; };
  help.addEventListener("mousedown", (e) => { if (e.target === help) closeHelp(); });
  let gAt = 0;
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || "") || (e.target && e.target.isContentEditable);
    if (typing || !box.hidden) return;
    if (!help.hidden && e.key === "Escape") { closeHelp(); return; }
    if (e.key === "?") { e.preventDefault(); if (help.hidden) { help.hidden = false; requestAnimationFrame(() => help.classList.add("open")); } else closeHelp(); return; }
    const k = e.key.toLowerCase();
    if (Date.now() - gAt < 1200) {
      gAt = 0;
      const jump = JUMPS.find(([key]) => key === k);
      if (jump) { e.preventDefault(); closeHelp(); location.hash = `#/${jump[1]}`; }
      return;
    }
    if (k === "g") gAt = Date.now();
  });
  // Right after a page draws (before the browser paints it), so new cards start hidden instead of flashing first.
  // After the first seconds of a page, batch to one pass per frame as before.
  let queued = false;
  new MutationObserver(() => {
    if (Date.now() < revealUntil) { decorate(); return; }
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; decorate(); });
  }).observe(app, { childList: true, subtree: true });

  app.addEventListener("click", (e) => {
    const tr = e.target.closest("tr.uffx-row");
    if (!tr || e.defaultPrevented || e.button !== 0 || e.target.closest("a, button, input, select, textarea, label")) return;
    if (getSelection && String(getSelection()).length) return; // selecting text, not clicking
    location.hash = tr.dataset.uffxRow;
  });

  /* ---------- Home banner: a slow slideshow of league graphics ---------- */
  // app.js draws the slides (only the first has its src); this loads each one just before it's shown,
  // crossfades every 7 seconds, keeps its place when the page is redrawn, and stops for reduced motion.
  const HERO_EVERY = 7000;
  let heroAt = 0, heroChanged = Date.now();
  const heroLoad = (img) => { if (img && !img.getAttribute("src") && img.dataset.src) img.src = img.dataset.src; };
  const heroBroken = (img) => img.complete && img.getAttribute("src") && img.naturalWidth === 0;
  function heroShow(i, box = app.querySelector(".crest-hero-slides")) {
    if (!box) return;
    const imgs = [...box.querySelectorAll("img")];
    if (!imgs.length) return;
    const n = imgs.length;
    let k = ((i % n) + n) % n, tries = 0;
    while (heroBroken(imgs[k]) && tries++ < n) k = (k + 1) % n; // skip graphics that failed to load
    const img = imgs[k];
    heroLoad(img);
    heroLoad(imgs[(k + 1) % n]); // get the next one ready too
    const swap = () => {
      if (heroBroken(img)) return;
      heroAt = k;
      heroChanged = Date.now();
      imgs.forEach((el, j) => el.classList.toggle("is-on", j === k));
      box.closest(".crest-hero")?.querySelectorAll("[data-hero-slide]").forEach((d, j) => d.toggleAttribute("aria-current", j === k));
    };
    if (img.complete) swap(); else img.addEventListener("load", swap, { once: true });
  }
  setInterval(() => {
    if (reduced || document.hidden || Date.now() - heroChanged < HERO_EVERY) return;
    heroShow(heroAt + 1);
  }, 1000);
  new MutationObserver(() => {
    const box = app.querySelector(".crest-hero-slides:not([data-ready])");
    if (!box) return;
    box.dataset.ready = "1";
    if (heroAt) heroShow(heroAt, box); else heroLoad(box.querySelectorAll("img")[1]);
  }).observe(app, { childList: true, subtree: true });
  app.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-hero-slide]");
    if (dot) heroShow(Number(dot.dataset.heroSlide));
  });
  app.addEventListener("error", (e) => {
    // a graphic that won't load drops out of the show, with its dot
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.closest(".crest-hero-slides")) return;
    const hero = img.closest(".crest-hero"), list = [...img.parentElement.children], j = list.indexOf(img);
    hero.querySelectorAll("[data-hero-slide]")[j]?.remove();
    hero.querySelectorAll("[data-hero-slide]").forEach((d, x) => (d.dataset.heroSlide = x));
    const wasOn = img.classList.contains("is-on");
    img.remove();
    if (heroAt > j) heroAt--;
    if (wasOn) heroShow(heroAt);
  }, true);

  /* ---------- Back to top ---------- */
  const top = document.createElement("button");
  top.type = "button";
  top.className = "uffx-top";
  top.setAttribute("aria-label", "Back to top");
  top.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg>';
  document.body.appendChild(top);
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { top.classList.toggle("show", scrollY > 700); ticking = false; });
  }, { passive: true });

  window.addEventListener("hashchange", decorate); // runs right after app.js draws the page, before it paints
  decorate();
})();
