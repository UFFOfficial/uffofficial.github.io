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
      <div class="uffx-search-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>/</kbd> search anywhere</span></div>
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
    if (!hits.length) {
      results.innerHTML = q ? `<p class="uffx-empty">No players, teams or pages match “${esc(q)}”.</p>`
        : '<p class="uffx-empty">Type a Roblox username, a team or a page name.</p>';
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
    }).join("");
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
  function showPeek(link) {
    let name = "";
    try { name = decodeURIComponent(link.getAttribute("href").replace(/^#\/players\//, "").split("/")[0]); } catch (e) { return; }
    if (!name) return;
    peek.innerHTML = site.peek(name) + '<div class="peek-foot">Click to open profile →</div>';
    peek.hidden = false;
    site.fillAvatars();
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
      if (!link || adminPage() || link.closest(".uffx-search, .directory-card")) {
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

  /* ---------- Cards ease in as they scroll into view; table rows open their player/team ---------- */
  const REVEAL = [".card", ".fv-card", ".directory-card", ".ps-card", ".player-section", ".fv-conf > header", ".award-card", ".game-card", ".uff-news-mast"].map((s) => `#app ${s}`).join(",");
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("uffx-in");
      seen.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -6% 0px" });

  let lastPage = "";
  function decorate() {
    if (adminPage()) return;
    const page = location.hash.split("/").slice(0, 3).join("/");
    const fresh = page !== lastPage;
    lastPage = page;
    if (fresh && !reduced) {
      app.classList.remove("uffx-enter");
      void app.offsetWidth;
      app.classList.add("uffx-enter");
    }
    if (!reduced && fresh) {
      let n = 0;
      app.querySelectorAll(REVEAL).forEach((el) => {
        if (el.classList.contains("uffx-reveal") || el.parentElement.closest(".uffx-reveal")) return;
        const r = el.getBoundingClientRect();
        el.classList.add("uffx-reveal");
        if (r.top < innerHeight) el.style.setProperty("--uffx-delay", `${Math.min(n++, 8) * 45}ms`);
        seen.observe(el);
      });
    }
    app.querySelectorAll("table tbody tr").forEach((tr) => {
      if (tr.dataset.uffxRow) return;
      const a = tr.querySelector('a[href^="#/players/"], a[href^="#/teams/"]');
      if (!a) return;
      tr.dataset.uffxRow = a.getAttribute("href");
      tr.classList.add("uffx-row");
    });
  }
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; decorate(); });
  }).observe(app, { childList: true, subtree: true });
  window.addEventListener("hashchange", decorate); // runs right after app.js draws the page, before it paints
  decorate();

  app.addEventListener("click", (e) => {
    const tr = e.target.closest("tr.uffx-row");
    if (!tr || e.defaultPrevented || e.button !== 0 || e.target.closest("a, button, input, select, textarea, label")) return;
    if (getSelection && String(getSelection()).length) return; // selecting text, not clicking
    location.hash = tr.dataset.uffxRow;
  });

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
})();
