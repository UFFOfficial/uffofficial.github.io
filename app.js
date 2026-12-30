(async function () {
  const ICONS = {
    shop: '<path d="M4 8h16l-1 13H5L4 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    teams: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18.5 14.8c1.7.8 2.7 2.5 3 5.2"/>',
    schedule: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    standings: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
    scores: '<path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5"/><path d="M12 14v3.5M8.5 20.5h7M10 17.5h4"/>',
    stats: '<path d="M4 4v16h16"/><path d="M8.5 16v-4M12.5 16V8M16.5 16v-6"/>',
    compare: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M6 8.5V14a4 4 0 0 0 4 4h5.5"/><path d="M18 15.5V10a4 4 0 0 0-4-4H8.5"/>',
    awards: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7"/>',
    playoff: '<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>',
    legacy: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8Z"/>',
    records: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5v-15Z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7.5h6M9 11h4"/>',
    arrow: '<path d="m9 6 6 6-6 6"/>',
    arrowR: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.8-6.5 7.5-6.5s6.7 2.5 7.5 6.5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2.5"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M4 4l16 16"/><path d="M9.9 5.8A9.7 9.7 0 0 1 12 5.5C18 5.5 21.5 12 21.5 12a17.8 17.8 0 0 1-3 3.8M6.6 6.6C3.9 8.4 2.5 12 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.2-1.1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    updates: '<path d="M4 10v4a1 1 0 0 0 1 1h2l5 4V5L7 9H5a1 1 0 0 0-1 1Z"/><path d="M16 9a3.5 3.5 0 0 1 0 6M18.5 6.5a7 7 0 0 1 0 11"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    predict: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    bowl: '<path d="M4 9h16l-1.5 7.5a2 2 0 0 1-2 1.5h-9a2 2 0 0 1-2-1.5L4 9Z"/><path d="M8 9V6.5a4 4 0 0 1 8 0V9"/><path d="M9 21h6"/>',
    play: '<circle cx="12" cy="12" r="8.5"/><path d="m10 8.5 5.5 3.5-5.5 3.5Z"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/><circle cx="15" cy="15" r="1.2"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9Z"/>',
    live: '<circle cx="12" cy="12" r="2"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
    football: '<path d="M4.5 19.5c-1.6-4.7.2-10.2 4.3-13.1 3.1-2.2 7-2.6 10.7-1.4 1.6 4.7-.2 10.2-4.3 13.1-3.1 2.2-7 2.6-10.7 1.4Z"/><path d="m9.5 14.5 5-5M10.5 11l2.5 2.5M12.5 9l2.5 2.5M8.5 13l2.5 2.5"/>',
    swords: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/><path d="M9.5 17.5 21 6V3h-3L6.5 14.5M11 19l-6-6M8 16l-4 4M5 21l-2-2"/>',
    flame: '<path d="M12 21c-4 0-6.5-2.6-6.5-6.2 0-3.4 2.4-5.4 3.7-8.3.5 1.8 1.4 3 2.6 3.6C12 6.8 13.2 4.6 15.5 3c-.3 3 1 5.1 2.3 6.9.9 1.3 1.7 2.8 1.7 4.9 0 3.6-2.5 6.2-6.5 6.2Z"/><path d="M12 21c-1.7 0-2.8-1.1-2.8-2.7 0-1.9 1.6-2.8 2.3-4.6 1.3 1.1 3.3 2.4 3.3 4.6 0 1.6-1.1 2.7-2.8 2.7Z"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18.5 5-5 4 4 3-3 4.5 4.5"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>'
  };
  const icon = (name, cls = "") =>
    `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

  const NAV = [
    { path: "", label: "Home", icon: "home", top: true },
    { path: "news", label: "News", icon: "records", top: true },
    { path: "teams", label: "Teams", icon: "teams", top: true },
    { path: "schedule", label: "Schedule", icon: "schedule", top: true },
    { path: "standings", label: "Standings", icon: "standings", top: true },
    { path: "scores", label: "Scores", icon: "scores", top: true },
    { path: "vods", label: "Highlights & Replays", icon: "play" },
    { path: "gfx", label: "GFX", icon: "image" },
    { path: "stats", label: "Stats", icon: "stats", top: true },
    { path: "players", label: "Player Directory", icon: "teams" },
    { path: "updates", label: "Updates", icon: "updates" },
    { path: "suspensions", label: "Suspensions", icon: "shield" },
    { path: "compare", label: "Compare", icon: "compare" },
    { path: "awards", label: "Awards", icon: "awards" },
    { path: "allflag", label: "All-Flag", icon: "star" },
    { path: "playoff", label: "Playoff", icon: "playoff" },
    { path: "predictions", label: "Playoff Predictions", icon: "predict" },
    { path: "bowls", label: "Past Bowls", icon: "bowl", top: true },
    { path: "legacy", label: "Legacy", icon: "legacy", top: true },
    { path: "build", label: "Build a Team", icon: "dice" },
    { path: "franchise", label: "Franchise Mode", icon: "football" },
    { path: "records", label: "Records", icon: "records" },
    { path: "shop", label: "Shop", icon: "shop", top: true }
  ];
  // Accounts, UFF Predictions, parlays and rewards. On the live site they're on the Worker (worker/src/predictions.js);
  // opened from this computer (npm run predictions), on the local server instead. SITE_ACCOUNTS = false hides them all.
  // With accounts, the header's Log In button becomes Sign In / your account, and the league staff login moves to the menu
  const LOCAL_SITE = false;
  const SITE_ACCOUNTS = false; // Re-enable only after deploying the new authorized UFF backend.
  if (SITE_ACCOUNTS) {
    NAV.splice(NAV.findIndex((n) => n.path === "predictions") + 1, 0, { path: "uff-predictions", label: "UFF Predictions", icon: "trend" });
    NAV.splice(NAV.findIndex((n) => n.path === "uff-predictions") + 1, 0, { path: "rewards", label: "Rewards", icon: "awards" });
    NAV.push({ path: "admin", label: "League Admin", icon: "shield" });
  }

  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  // All-time stat sheets (stats-alltime-*.js) -> LEAGUE.stats.allTime; every sheet's rows add together.
  // A sheet's `rename` applies only to that sheet (one account name can be different people in different seasons),
  // `teams` is its own team abbreviation list, and `recalcFpts` re-scores it with the All-Time FPTS formulas.
  if (typeof ALL_TIME_SHEETS !== "undefined") {
    const allTime = (LEAGUE.stats.allTime = {});
    ALL_TIME_SHEETS.forEach((sheet) =>
      Object.entries(sheet.tables).forEach(([cat, { cols, rows }]) =>
        rows.forEach((r) => {
          const row = {};
          const teams = sheet.teams || ALL_TIME_TEAMS;
          cols.forEach((c, i) => {
            if (c !== "abbr") row[c] = r[i];
            else if (r[i]) row.team = teams[r[i]] || r[i];
          });
          const renamed = Object.keys(sheet.rename || {}).find((n) => n.toLowerCase() === row.player.toLowerCase());
          if (renamed) row.player = sheet.rename[renamed];
          // Some old sheet rows have TGT and REC swapped (more catches than targets can't happen)
          if (!sheet.exact && typeof row.rec === "number" && typeof row.tgt === "number" && row.rec > row.tgt) [row.tgt, row.rec] = [row.rec, row.tgt];
          const conf = LEAGUE.stats.categories.find((c) => c.key === cat);
          const weights = sheet.recalcFpts && conf && conf.allTime && conf.allTime.fpts;
          if (weights) row.fpts = Object.entries(weights).reduce((sum, [k, w]) => sum + (row[k] || 0) * w, 0);
          (allTime[cat] = allTime[cat] || []).push(row);
        })
      )
    );
  }

  // Game results, transactions and position changes entered on the Admin page live on the server
  // (worker/src/index.js, a Cloudflare Worker) and are mixed into data.js when the page loads.
  // The league server (uff Worker, src/league.js): public data here, staff saves at ADMIN_API
  const LEAGUE_SERVER = "https://uff.badermousq.workers.dev/league";
  const API = `${LEAGUE_SERVER}/data`;
  const ADMIN_API = `${LEAGUE_SERVER}/admin`;
  const updateKey = (u) => [u.date, u.time, u.type, u.player, u.team].join("|").toLowerCase();
  let SAVED = { results: [], updates: [], positions: {}, streams: [], playoffs: null, bowls: {}, teams: {}, statEdits: {}, vods: [], allFlag: {}, schedule: [] };
  let savedText = ""; // what the server sent, to tell when something changes (see Live updates)
  try {
    const res = await fetch(API, { cache: "no-store", signal: AbortSignal.timeout(6000) });
    if (res.ok) {
      savedText = await res.text();
      SAVED = { ...SAVED, ...JSON.parse(savedText) };
    }
  } catch (e) {}
  // Old teams' logos set on Admin -> Team Hall of Fame win over data.js pastTeams (whose files may be missing)
  if (SAVED.pastLogos && typeof SAVED.pastLogos === "object") LEAGUE.pastTeams = { ...(LEAGUE.pastTeams || {}), ...SAVED.pastLogos };

  // Nova data is read-only on the public site. Never put the write secret here.
  const NOVA_API = "https://uff.badermousq.workers.dev/nova/";
  async function readNova(path) {
    try {
      const r=await fetch(NOVA_API+path,{cache:"no-store",signal:AbortSignal.timeout(5000)});
      if(!r.ok)return null;
      const data=await r.json();
      return data?.published===true && data.source==="Nova" ? data : null;
    } catch {return null;}
  }
  const [novaLeagueData,novaLegacyData]=await Promise.all([readNova("league"),readNova("legacy")]);
  const novaSeason = Number(LEAGUE.season)===8 && novaLeagueData?.season===8 ? novaLeagueData : null;
  const novaDateParts = iso => {
    const d=new Date(iso);if(!Number.isFinite(d.getTime()))return null;
    const parts=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(d).map(p=>[p.type,p.value]));
    return {date:parts.year+"-"+parts.month+"-"+parts.day,time:parts.hour+":"+parts.minute};
  };
  const novaGameTime = iso => new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}).format(new Date(iso));

  // Current roster snapshot is separate from historical results, awards and aliases.
  let verifiedRoster = null;
  let verifiedNames = new Map();
  let verifiedCanonical = new Map();
  const expectedRosterTeams = LEAGUE.conferences.flatMap(c=>c.divisions.flatMap(d=>d.teams.map(t=>t.name)));
  const retiredRosterTeams = new Set(LEAGUE.retiredSeason8Teams || []);
  function validateRosterSnapshot(data) {
    if(data?.published!==true||!Number.isSafeInteger(data.totalPlayers)||data.totalPlayers<1||!data.teams||typeof data.teams!=="object"||Array.isArray(data.teams))throw Error("Invalid roster snapshot");
    const active=new Set(expectedRosterTeams), names=new Map(), allNames=new Set();
    if(expectedRosterTeams.some(team=>!Array.isArray(data.teams[team])))throw Error("Missing team roster");
    for(const [team,list] of Object.entries(data.teams)){
      if((!active.has(team)&&!retiredRosterTeams.has(team))||!Array.isArray(list))throw Error("Unknown team roster");
      for(const name of list){
        if(typeof name!=="string"||!/^(?:[A-Za-z0-9_]{3,20}|roblox_user_\d{1,20})$/i.test(name)||allNames.has(name.toLowerCase()))throw Error("Invalid or duplicate roster name");
        allNames.add(name.toLowerCase());
        if(active.has(team))names.set(name.toLowerCase(),{name,team});
      }
    }
    if(allNames.size!==data.totalPlayers)throw Error("Roster count mismatch");
    return names;
  }
  try {
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),4500);
    try{
      const res=await fetch("https://uff.badermousq.workers.dev/rosters",{cache:"no-store",signal:controller.signal});
      if(!res.ok)throw Error("Roster endpoint unavailable");
      const data=await res.json();
      verifiedNames=validateRosterSnapshot(data);
      verifiedRoster={...data,totalPlayers:verifiedNames.size,teams:Object.fromEntries(expectedRosterTeams.map(team=>[team,data.teams[team]]))};
    }finally{clearTimeout(timeout);}
  }catch(e){console.warn("Verified roster unavailable",e.message);}
  function verifiedIdentity(name){
    const k=String(name||"").toLowerCase();
    const exact=verifiedNames.get(k);
    if(exact)return exact;
    const matches=verifiedCanonical.get(String(rawAlias(name)).toLowerCase())||[];
    return matches.length===1?matches[0]:null;
  }
  function rosterStatus(){
    return verifiedRoster?`<div class="roster-sync-status"><strong>VERIFIED ROSTER SNAPSHOT</strong><span>${verifiedRoster.totalPlayers} linked Roblox accounts across ${expectedRosterTeams.length} teams. ${verifiedRoster.source === "Nova" ? "Automatically synchronized from Nova." : "Some accounts still require review; this is the fallback snapshot."}</span></div>`:`<div class="roster-sync-status roster-sync-warning"><strong>ROSTER UNAVAILABLE</strong><span>The verified snapshot could not be loaded. Team assignments may be incomplete.</span></div>`;
  }
  // Old name -> the name a player goes by now (lowercase keys): the aliases in data.js, then the Discord bot's renames
  // (Discord name -> Roblox username), in the order they came in. rawAlias() follows these.
  const ALIASES = new Map(Object.entries(LEAGUE.aliases || {}).map(([k, v]) => [k.toLowerCase(), v]));
  (function applyRenames() {
    // The bot's Discord name has decorations the site drops when it stores a name: "Yacht (@hitaIicc)®" is
    // display name "Yacht" and handle "hitaIicc", and the site may have stored the player under either one
    const discordNames = (s) => {
      const handle = (String(s).match(/\(@([^)\s]+)\)/) || [])[1];
      const display = mentionName(String(s)).replace(/\s*\(@[^)]*\)\s*$/, "").trim();
      return [...new Set([display, handle].filter(Boolean))];
    };
    // Roblox usernames the bot knows, with that person's Discord names
    const discordOf = new Map((SAVED.people || []).filter((p) => p.name)
      .map((p) => [p.name.toLowerCase(), discordNames(p.discord || "").map((n) => n.toLowerCase())]));
    // Renames made on Admin -> Players come last, so they win over the bot's; data.js renames after those
    const renames = SAVED.renames || [];
    const siteRenames = Object.entries(LEAGUE.renames || {}).map(([from, to]) => ({ from, to, admin: true }));
    // The bot sometimes sends a Discord name as someone's new name ("影影影影 (@shroudedpercs)"): use the handle, or drop the ®
    const botNewName = (s) => (String(s).match(/\(@([^)\s]+)\)/) || [])[1] || String(s).replace(/®/g, "").trim();
    renames.filter((r) => !r.admin).concat(renames.filter((r) => r.admin), siteRenames).forEach(({ from: sent, to: sentTo, id, admin }) => {
      const to = admin ? sentTo : botNewName(sentTo);
      if (!sent || !to) return;
      (admin ? [String(sent)] : discordNames(sent)).forEach((from) => {
        // A Discord name with no letters or numbers ("᲼", "✴") can be several people's at once, so the bot's link
        // for one only counts when it matched them by id
        if (!id && !admin && !/[\p{L}\p{N}]/u.test(from)) return;
        const was = rawAlias(from);
        // Someone else's Roblox username isn't taken over just because it matches this person's Discord name
        // (a match by id, or an admin's rename, is always the same person)
        const theirs = discordOf.get(was.toLowerCase());
        const other = theirs && !theirs.includes(from.toLowerCase());
        if (!id && !admin && other && was.toLowerCase() !== to.toLowerCase()) return;
        ALIASES.delete(to.toLowerCase()); // the new name is somebody's current name, not an old one
        ALIASES.set(from.toLowerCase(), to);
        // Two people the bot knows can share a Discord display name ("hey"): a rename that only matched the display
        // name doesn't fold one of them into the other (coaserh became "hey", which was already llIIIlllIlIIIIll's)
        const twoPeople = discordOf.has(was.toLowerCase()) && discordOf.has(to.toLowerCase());
        if (!id && !admin && twoPeople && was.toLowerCase() !== from.toLowerCase()) return;
        if (was.toLowerCase() !== to.toLowerCase()) ALIASES.set(was.toLowerCase(), to);
      });
    });
    // data.js fixedNames: links the bot's renames can't change (its Discord nickname history mixes people up)
    Object.entries(LEAGUE.fixedNames || {}).forEach(([from, to]) => ALIASES.set(from.toLowerCase(), to));
  })();

  // Fantasy points set on Admin -> Fantasy Points replace the defaults in data.js
  if (SAVED.fantasy) LEAGUE.fantasy = SAVED.fantasy;
  // Power rankings and Hall of Fame set on Admin -> Rankings, Rivalries & HOF
  if ((SAVED.powerRankings || []).length) LEAGUE.home = { ...(LEAGUE.home || {}), powerRankings: SAVED.powerRankings.map((x) => x.team || x) };
  if ((SAVED.hallOfFame || []).length && LEAGUE.legacy) {
    const hof = LEAGUE.legacy.hallOfFame = LEAGUE.legacy.hallOfFame || [];
    SAVED.hallOfFame.forEach((h) => { if (h.player && !hof.some((n) => n.toLowerCase() === h.player.toLowerCase())) hof.push(h.player); });
  }

  (function mergeSaved() {
    // Position changes replace whatever data.js lists for that player
    const posMap = (LEAGUE.stats.positions = LEAGUE.stats.positions || {});
    Object.entries(SAVED.positions).forEach(([name, list]) => {
      Object.keys(posMap).filter((n) => n.toLowerCase() === name.toLowerCase()).forEach((n) => delete posMap[n]);
      posMap[name] = list;
    });

    // Things sent straight from the Discord bot name teams by name or code, sometimes with :emoji: or @
    const teamLookup = new Map();
    // Past teams first (their codes and names), so a current team with the same code wins
    Object.entries(LEAGUE.pastTeamCodes || {}).forEach(([code, name]) => {
      teamLookup.set(code.toLowerCase(), name);
      teamLookup.set(name.toLowerCase(), name);
    });
    LEAGUE.conferences.forEach((c) => c.divisions.forEach((d) => d.teams.forEach((t) => {
      teamLookup.set(t.name.toLowerCase(), t.name);
      if (t.code) teamLookup.set(t.code.toLowerCase(), t.name);
      Object.entries(LEAGUE.botCodes || {}).forEach(([code, name]) => { if (name === t.name) teamLookup.set(code.toLowerCase(), t.name); });
    })));
    // A team renamed or given a new code on Admin -> Teams ("HAV" -> "RAP") is found by those too. It maps to the
    // data.js name its edit is saved under; the team edits below rename it.
    Object.entries(SAVED.teams || {}).forEach(([key, e]) => {
      const as = key.startsWith("+") ? (e && e.name) || key : key;
      if (e && e.code) teamLookup.set(String(e.code).toLowerCase(), as);
      if (e && e.name) teamLookup.set(String(e.name).toLowerCase(), as);
    });
    // A nickname the bot has differently ("Baltimore Bluebirds") still matches by its city when only one team has it
    const city = (n) => n.toLowerCase().split(/\s+/).slice(0, -1).join(" ");
    const botTeam = (name) => {
      const team = String(name).replace(/:[^:\s]+:/g, "").replace(/@/g, "").replace(/\s+/g, " ").trim();
      if (teamLookup.has(team.toLowerCase())) return teamLookup.get(team.toLowerCase());
      const sameCity = city(team) ? [...new Set(teamLookup.values())].filter((n) => city(n) === city(team)) : [];
      return sameCity.length === 1 ? sameCity[0] : team;
    };

    // The schedule the bot posts replaces the weeks with the same number in data.js
    if ((SAVED.schedule || []).length) {
      const sent = new Set(SAVED.schedule.map((w) => w.week));
      LEAGUE.schedule = [
        ...LEAGUE.schedule.filter((w) => !sent.has(w.week)),
        ...SAVED.schedule.map((w) => ({ ...w, games: w.games.map((g) => ({ ...g, teams: g.teams.map(botTeam) })) }))
      ].sort((a, b) => a.week - b.week);
    }
    // Series the league skipped (S7: Series 5 / Week 9, it went straight to the playoffs) leave the site
    const SKIPPED_SERIES = LEAGUE.season === 8 ? [4] : (LEAGUE.season === 7 ? [5] : []);
    const skipped = (w) => SKIPPED_SERIES.includes(w.series);
    LEAGUE.schedule = LEAGUE.schedule.filter((w) => !skipped(w));
    if (SAVED.deadlines && Array.isArray(SAVED.deadlines.series)) SAVED.deadlines = { ...SAVED.deadlines, series: SAVED.deadlines.series.filter((s) => !SKIPPED_SERIES.includes(s.series)) };
    if (SAVED.primetime && Array.isArray(SAVED.primetime.series)) SAVED.primetime = { ...SAVED.primetime, series: SAVED.primetime.series.filter((s) => !SKIPPED_SERIES.includes(s.series)) };

    const games = LEAGUE.schedule.flatMap((w) => w.games);
    SAVED.results.forEach((r) => {
      const g = games.find((x) => x.id === r.id);
      if (g) Object.assign(g, { score: r.score, date: r.date, potg: r.potg, box: r.box });
    });
    // Apply Nova's current-season schedule and results only. Preserve existing box scores for matching games.
    if(novaSeason){
      const samePair=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length===2&&b.length===2&&a.every(x=>b.includes(x));
      if(Array.isArray(novaSeason.schedule)&&novaSeason.schedule.length){
        const oldWeeks=LEAGUE.schedule;
        LEAGUE.schedule=novaSeason.schedule.map(w=>({...w,games:w.games.map(g=>{
          const teams=g.teams.map(botTeam);
          const prior=oldWeeks.find(x=>x.week===w.week)?.games.find(x=>x.id===g.id&&samePair(x.teams,teams));
          const reversed=prior&&prior.teams[0]!==teams[0];
          const old=prior?{...prior,...(reversed&&Array.isArray(prior.score)?{score:[...prior.score].reverse()}:{}),...(reversed&&Array.isArray(prior.box)?{box:[...prior.box].reverse()}: {})}:{};
          return {...old,id:g.id,teams,time:g.time?novaGameTime(g.time):undefined};
        })})).sort((a,b)=>a.week-b.week);
        games.splice(0,games.length,...LEAGUE.schedule.flatMap(w=>w.games));
      }
      for(const result of Array.isArray(novaSeason.scores)?novaSeason.scores:[]){
        const teams=result.teams.map(botTeam);
        const candidates=(LEAGUE.schedule.find(w=>w.week===result.week)?.games||[]).filter(g=>samePair(g.teams,teams)&&(!result.id||g.id===result.id));
        if(candidates.length!==1)continue;
        const g=candidates[0];
        if(result.remove===true){
          // A Nova undo never deletes locally archived box scores or other original results.
          continue;
        }
        if(Array.isArray(result.scores)&&result.scores.length===2&&result.scores.every(n=>Number.isSafeInteger(n)&&n>=0)){
          g.score=g.teams.map(t=>result.scores[teams.indexOf(t)]);
          const when=novaDateParts(result.time);if(when)g.date=when.date;
        }
      }
    }
    // Recaps saved in Admin -> Stat Adder (score, date, player of the game, box score) go on the schedule's games
    // by id. Done again here because Nova's schedule above replaces the weeks they were first put on; the admin's
    // recap wins over a bare Discord score for the same game.
    {
      const byId = new Map(LEAGUE.schedule.flatMap((w) => w.games).map((g) => [g.id, g]));
      (SAVED.results || []).forEach((r) => {
        const g = r && byId.get(r.id);
        if (g && Array.isArray(r.score)) Object.assign(g, { score: r.score, date: r.date, potg: r.potg, box: r.box });
      });
    }
    // Retired franchises must not appear in upcoming fixtures. Keep completed results for historical statistics.
    const retiredTeams = new Set(LEAGUE.retiredSeason8Teams || []);
    LEAGUE.schedule = LEAGUE.schedule.map(w=>({...w,games:w.games.filter(g=>Array.isArray(g.score)||!g.teams.some(t=>retiredTeams.has(t)))}));
    if (LEAGUE.season === 8) LEAGUE.schedule = LEAGUE.schedule.filter((w) => Number(w.series) !== 4);
    games.splice(0,games.length,...LEAGUE.schedule.flatMap(w=>w.games));
    // Past seasons the server archived ({ 7: { results, schedule, statEdits } }): their weeks with scores and box scores,
    // for the Season picker on player pages. Their games get the same name fixes as this season's (below).
    LEAGUE.pastSeasons = {};
    Object.entries(SAVED.archive || {}).forEach(([s, a]) => {
      if (Number(s) === LEAGUE.season || !a) return;
      const weeks = (a.schedule || []).map((w) => ({ ...w, games: w.games.map((g) => ({ ...g, teams: g.teams.map(botTeam) })) }))
        .sort((x, y) => x.week - y.week);
      const past = weeks.flatMap((w) => w.games);
      (a.results || []).forEach((r) => {
        const g = past.find((x) => x.id === r.id);
        // A name that was someone else's back then (data.js pastNames)
        const was = (LEAGUE.pastNames || {})[s] || {};
        const box = r.box && JSON.parse(JSON.stringify(r.box), (k, v) => (k === "player" && was[v] ? was[v] : v));
        if (g) Object.assign(g, { score: r.score, date: r.date, potg: r.potg, box });
      });
      LEAGUE.pastSeasons[s] = { weeks, statEdits: { ...(a.statEdits || {}) } };
      games.push(...past);
    });

    // Transactions sent straight from the Discord bot use Discord names: match players to their site names
    // (nicknames in data.js) and teams by name or code, like the paste box does
    SAVED.updates.forEach((u) => {
      if (u.source !== "bot") {
        // Names merged after a transaction was saved still match up (aliases in data.js)
        u.player = rawAlias(/<@/.test(u.player) ? mentionName(String(u.player)) : u.player);
        if (/\(@[^)]*$/.test(u.by || "")) u.by = mentionName(String(u.by));
        return;
      }
      u.player = rawAlias(mentionName(String(u.player)));
      if (u.by) u.by = rawAlias(mentionName(String(u.by)));
      u.team = botTeam(u.team);
    });

    const have = new Set((LEAGUE.updates = LEAGUE.updates || []).map(updateKey));
    SAVED.updates.forEach((u) => {
      if (!have.has(updateKey(u))) { LEAGUE.updates.push(u); have.add(updateKey(u)); }
    });

    // Team edits from Admin -> Teams. Each team remembers its original name as `key` (that's what edits are saved under).
    const allDivs = () => LEAGUE.conferences.flatMap((c) => c.divisions.map((d) => ({ c, d })));
    allDivs().forEach(({ d }) => d.teams.forEach((t) => { t.key = t.name; }));
    const renames = {};
    Object.entries(SAVED.teams || {}).forEach(([key, e]) => {
      let spot = allDivs().find(({ d }) => d.teams.some((t) => t.key === key));
      let t = spot && spot.d.teams.find((x) => x.key === key);
      if (!t) {
        if (!key.startsWith("+")) return; // edit for a team that's no longer in data.js
        t = { key, w: 0, l: 0, pf: 0, pa: 0, streak: "-" };
      } else if (e.name && e.name !== t.name) renames[t.name] = e.name;
      ["name", "code", "coach", "logo", "color", "color2"].forEach((f) => { if (e[f]) t[f] = e[f]; });
      // Move it if its conference or division changed (or place a new team)
      const target = allDivs().find(({ c, d }) => c.name === e.conference && d.name === e.division);
      if (target && (!spot || target.d !== spot.d)) {
        if (spot) spot.d.teams.splice(spot.d.teams.indexOf(t), 1);
        target.d.teams.push(t);
      }
    });
    // A renamed team keeps its transactions, games and playoff spots
    const rn = (n) => renames[n] || n;
    LEAGUE.updates.forEach((u) => { u.team = rn(u.team); });
    [LEAGUE.schedule, ...Object.values(LEAGUE.pastSeasons).map((p) => p.weeks)].forEach((weeks) => weeks.forEach((wk) => wk.games.forEach((g) => { g.teams = g.teams.map(rn); })));
    [SAVED.playoffs, LEAGUE.playoffs].forEach((po) => po && po.rounds && po.rounds.forEach((r) => r.games.forEach((g) => { g.a = rn(g.a); g.b = rn(g.b); })));

    // Everyone goes by their current name (old Discord names and nicknames -> Roblox username), so a renamed
    // player keeps their transactions, box score lines, Player of the Game awards, position, stat edits and staff jobs
    LEAGUE.updates.forEach((u) => { u.player = rawAlias(u.player); if (u.by) u.by = rawAlias(u.by); });
    // A stat line with a Roblox id is that person whatever name it was saved under (the bot's people list has their username)
    const byRobloxId = new Map((SAVED.people || []).filter((p) => p.robloxId && p.name).map((p) => [String(p.robloxId), p.name]));
    games.forEach((g) => {
      if (g.potg) g.potg = rawAlias(g.potg);
      (g.box || []).forEach((side) => Object.values(side || {}).forEach((rows) => [].concat(rows).forEach((r) => {
        if (!r || !r.player) return;
        r.savedAs = r.savedAs || r.player; // the name it's saved under (Admin -> Player Stats checks it before editing)
        r.player = rawAlias((r.robloxId && byRobloxId.get(String(r.robloxId))) || r.player);
      })));
      // Two accounts merged into one player can leave them with two lines in one game: add those into one line.
      // That's done on a copy, so the saved box score (what Admin -> Player Stats edits by position) stays as saved.
      const dup = (g.box || []).some((side) => Object.values(side || {}).some((rows) => Array.isArray(rows) &&
        new Set(rows.map((r) => String(r && r.player).toLowerCase())).size < rows.length));
      if (dup) g.box = g.box.map((side) => side && Object.fromEntries(Object.entries(side).map(([k, v]) => [k, Array.isArray(v) ? v.map((r) => ({ ...r })) : v])));
      (g.box || []).forEach((side) => Object.keys(side || {}).forEach((k) => {
        if (!Array.isArray(side[k])) return;
        const seen = new Map();
        side[k] = side[k].filter((r) => {
          const first = r && r.player && seen.get(r.player.toLowerCase());
          if (!first) { if (r && r.player) seen.set(r.player.toLowerCase(), r); return true; }
          addLine(first, r);
          return false;
        });
      }));
    });
    allDivs().forEach(({ d }) => d.teams.forEach((t) => { if (t.coach) t.coach = rawAlias(t.coach); }));
    // An entry under an old name moves to the current one, unless the current name already has its own
    const rekey = (map) => Object.keys(map).forEach((n) => {
      const now = rawAlias(n);
      if (now === n) return;
      if (!Object.keys(map).some((k) => k.toLowerCase() === now.toLowerCase())) map[now] = map[n];
      delete map[n];
    });
    rekey(posMap);
    rekey(SAVED.statEdits || {});
    Object.values(LEAGUE.pastSeasons).forEach((p) => rekey(p.statEdits));

    // Rosters the bot syncs: each one sets that team's players (and staff) at that moment
    LEAGUE.rosterSyncs = (SAVED.rosterSyncs || []).map((s) => ({
      // An unverified player comes as their Discord name, decorations and all ("zlssei®")
      ...s, team: rn(botTeam(s.team)), players: (s.players || []).map((p) => ({ ...p, name: rawAlias(mentionName(String(p.name))) }))
    }));
    // Awards given on Admin -> Honors: on the Awards page, the player's honors and their Legacy count
    const legacyCode = { EOTY: "EXEOTY" }; // same award, different code in the legacy list
    (SAVED.awardGrants || []).forEach(({ season, code, player }) => {
      const list = (LEAGUE.awardWinners[season] = LEAGUE.awardWinners[season] || {});
      const cur = list[code];
      const names = Array.isArray(cur) ? cur : typeof cur === "string" && cur !== "N/A" ? [cur] : cur && cur.player ? [cur.player] : [];
      list[code] = names.length ? [...names, player] : player;
      const c = legacyCode[code] || code;
      let leg = LEAGUE.legacy.players.find((p) => rawAlias(p.name).toLowerCase() === rawAlias(player).toLowerCase());
      if (!leg) LEAGUE.legacy.players.push((leg = { name: player, honors: {} }));
      leg.honors = { ...leg.honors, [c]: (leg.honors[c] || 0) + 1 };
    });
    // Records set on Admin -> Honors (the latest change to each one counts). A record set by hand stays as set
    // instead of updating from stats; a new one goes in its group and section.
    const recordSet = new Map();
    (SAVED.recordGrants || []).forEach((g) => recordSet.set(g.label.toLowerCase(), g));
    recordSet.forEach((g) => {
      let item = null;
      LEAGUE.records.forEach((grp) => grp.sections.forEach((s) => s.items.forEach((it) => { if (it.label.toLowerCase() === g.label.toLowerCase()) item = it; })));
      if (!item) {
        const groupName = g.group || "Other Records";
        let grp = LEAGUE.records.find((x) => x.group.toLowerCase() === groupName.toLowerCase());
        if (!grp) LEAGUE.records.push((grp = { group: groupName, sections: [] }));
        const sectionName = g.section || "Records";
        let sec = grp.sections.find((s) => s.name.toLowerCase() === sectionName.toLowerCase());
        if (!sec) grp.sections.push((sec = { name: sectionName, items: [] }));
        sec.items.push((item = { label: g.label }));
      }
      Object.assign(item, { holders: g.holders, value: g.value, season: g.season });
      delete item.stat;
      delete item.career;
    });

    // Team changes made on Admin -> Players ("team": null = free agent)
    LEAGUE.rosterMoves = (SAVED.rosterMoves || []).map((m) => ({ ...m, player: rawAlias(m.player), team: m.team ? rn(botTeam(m.team)) : null }));
    // A VOD's two teams from the bot (names or codes)
    (SAVED.vods || []).forEach((v) => { if (Array.isArray(v.teams)) v.teams = v.teams.map((t) => rn(botTeam(t))); });
  })();

  // Add final scores from the schedule onto each team's record (on top of the numbers in data.js)
  (function applyResults() {
    const byName = {};
    LEAGUE.conferences.forEach((c) => c.divisions.forEach((d) => d.teams.forEach((t) => (byName[t.name] = t))));
    const results = {};
    LEAGUE.schedule.forEach((wk) =>
      wk.games.forEach((g) => {
        if (!Array.isArray(g.score)) return;
        const [a, b] = g.teams.map((n) => byName[n]);
        [[a, g.score[0], g.score[1]], [b, g.score[1], g.score[0]]].forEach(([t, mine, theirs]) => {
          if (!t) return;
          t.pf += mine;
          t.pa += theirs;
          if (mine === theirs) return;
          const r = mine > theirs ? "W" : "L";
          r === "W" ? t.w++ : t.l++;
          (results[t.name] = results[t.name] || []).push(r);
        });
      })
    );
    Object.entries(results).forEach(([name, rs]) => {
      const last = rs[rs.length - 1];
      let n = 0;
      for (let i = rs.length - 1; i >= 0 && rs[i] === last; i--) n++;
      byName[name].streak = `${last}${n}`;
    });
    Object.entries((LEAGUE.home || {}).playoffRecords || {}).forEach(([name, record]) => {
      const t = byName[name];
      if (t && Array.isArray(record) && record.length === 2) { t.w = Number(record[0]) || 0; t.l = Number(record[1]) || 0; }
    });
  })();

  // Flatten teams with their conference/division attached
  const TEAMS = [];
  LEAGUE.conferences.forEach((conf) =>
    conf.divisions.forEach((div) =>
      div.teams.forEach((t) =>
        TEAMS.push({ ...t, slug: slug(t.name), conference: conf.name, division: div.name })
      )
    )
  );
  // Signings / demands / releases, oldest first, so rosters can be built in order
  const UPDATE_TYPES = {
    sign: { label: "Signing", verb: "signed with" },
    demand: { label: "Demand", verb: "demanded from" },
    release: { label: "Release", verb: "was released by" },
    promotion: { label: "Promotion", verb: "was promoted" }
  };
  const byTime = (a, b) => `${a.date} ${a.time || ""}`.localeCompare(`${b.date} ${b.time || ""}`) || a.i - b.i;
  const UPDATES = (LEAGUE.updates || [])
    .map((u, i) => ({ ...u, i, t: TEAMS.find((x) => x.name === u.team) }))
    .sort(byTime);
  // What the Updates page and home panels list: transactions plus a "Disbanded" row per disbanded team
  const novaUpdates=(Array.isArray(novaSeason?.transactions)?novaSeason.transactions:[]).flatMap((u,i)=>{
    if(!u||!["sign","release","demand","promotion"].includes(u.type)||typeof u.player!=="string"||typeof u.team!=="string")return [];
    const t=TEAMS.find(t=>t.code?.toLowerCase()===u.team.toLowerCase()||t.name.toLowerCase()===u.team.toLowerCase());
    const when=novaDateParts(u.time);if(!t||!when)return [];
    return [{...when,type:u.type,team:t.name,t,player:u.player,by:typeof u.by==="string"?u.by:undefined,role:typeof u.role==="string"?u.role:undefined,note:typeof u.note==="string"?u.note:undefined,i:1000000+i,source:"Nova"}];
  });
  const novaUpdateKeys=new Set(novaUpdates.map(updateKey));
  const ALL_FEED = UPDATES.filter(u=>!novaUpdateKeys.has(updateKey(u))).concat(novaUpdates,TEAMS.filter((t) => t.disbanded).map((t) =>
    ({ ...t.disbanded, type: "disband", team: t.name, t, i: Infinity }))).sort(byTime);
  const isOlderUpdate = u => u.source!=="Nova" && Number(LEAGUE.season) >= 8 && /^2026-10-(17|18|19)$/.test(u.date || "");
  const ARCHIVE_FEED = ALL_FEED.filter(isOlderUpdate);
  const FEED = ALL_FEED.filter(u => !isOlderUpdate(u));
  // Teams listed in home.playoffOut (by name or code) get a "Playoff Ineligible" tag wherever the Disbanded tag can show
  const playoffOut = (t) => !!t && !t.disbanded && ((LEAGUE.home || {}).playoffOut || [])
    .some((n) => [t.name, t.code].some((x) => x && x.toLowerCase() === String(n).toLowerCase()));
  const disbandedTag = (t) => (t && t.disbanded ? ` <span class="pill pill-disbanded">Disbanded</span>`
    : playoffOut(t) ? ` <span class="pill pill-disbanded pill-out">Playoff Ineligible</span>` : "");

  // Roster syncs from the Discord bot: that team's players and staff at that moment (not shown on Updates)
  // Each sync is played back in two steps: every team's players first, then every team's staff, so in one sync
  // (all teams at once) a Head Coach still listed as a player on his old team stays with the team he coaches
  const syncs = (LEAGUE.rosterSyncs || []).map((s) => ({ ...s, t: TEAMS.find((x) => x.name === s.team) })).filter((s) => s.t)
    .flatMap((s) => [{ ...s, type: "sync", i: 1e15 }, { ...s, type: "syncStaff", i: 2e15 }]);
  // Admin -> Players team changes: that player is on that team (or a free agent) from then on
  const moves = (LEAGUE.rosterMoves || []).map((m) => ({ ...m, type: "move", t: m.team ? TEAMS.find((x) => x.name === m.team) : null, i: Infinity }))
    .filter((m) => m.t || !m.team);

  // A disbanded team that signs, promotes or syncs someone afterwards is back (the Disbanded row stays on Updates)
  const disbands = TEAMS.filter((t) => t.disbanded).map((t) => ({ ...t.disbanded, type: "disband", t, i: Infinity }));
  disbands.forEach((d) => {
    const back = (u) => u.t === d.t && (u.type === "sign" || u.type === "promotion" || (u.type === "sync" && u.players.length)) && byTime(u, d) > 0;
    if (UPDATES.some(back) || syncs.some(back) || moves.some((m) => m.t === d.t && byTime(m, d) > 0)) delete d.t.disbanded;
  });

  // Rosters and staff, played back in time order. ROSTERS[slug]: player key -> name;
  // STAFF[slug]: player key -> { player, role, date, time } (the latest role each person has there)
  const ROSTERS = {}, STAFF = {};
  const synced = new Set(); // teams whose whole roster and staff a roster sync has set
  // Players whose team a transaction, sync or Admin move has decided: off every roster means a free agent,
  // not still on the team from their old box scores
  const placed = new Set();
  const placedOn = new Map(); // player key -> date their team was last decided
  const place = (key, u) => {
    placed.add(key);
    if (u.date && !(placedOn.get(key) >= u.date)) placedOn.set(key, u.date);
  };
  const rosterOf = (t) => (ROSTERS[t.slug] = ROSTERS[t.slug] || new Map());
  const staffOf = (t) => (STAFF[t.slug] = STAFF[t.slug] || new Map());
  // Takes someone off every other team's roster and/or staff
  const leaveOthers = (key, slugKeep, maps) => maps.forEach((m) => Object.entries(m).forEach(([s, r]) => { if (s !== slugKeep) r.delete(key); }));
  // Players added by hand on Admin -> Players (source "manual"; older moves have no source and count as manual):
  // player key -> slug of the team they were put on. A bot roster sync doesn't take them off that team; once the bot
  // lists them itself (sync, signing or promotion) it decides their team from then on.
  const MANUAL = new Map();
  UPDATES.concat(disbands, syncs, moves).sort(byTime).forEach((u) => {
    if (u.type === "move") {
      const key = u.player.toLowerCase();
      place(key, u);
      leaveOthers(key, u.t ? u.t.slug : null, [ROSTERS, STAFF]);
      if (u.t) rosterOf(u.t).set(key, u.player);
      if (u.t && u.source !== "bot") MANUAL.set(key, u.t.slug);
      else MANUAL.delete(key);
      return;
    }
    if (!u.t) return;
    const s = u.t.slug;
    // Disbanding frees everyone; a team that comes back starts with a fresh roster and staff
    if (u.type === "disband") {
      MANUAL.forEach((slugOn, key) => { if (slugOn === s) MANUAL.delete(key); });
      delete ROSTERS[s]; delete STAFF[s]; return;
    }
    if (u.type === "sync") {
      // The sync is that team's whole roster and staff (replace), so older staff records don't carry over
      if (u.replace) {
        // Anyone the bot put on the team who isn't in the sync is off it; players added by hand stay
        const kept = [...(ROSTERS[s] || new Map())].filter(([key]) => MANUAL.get(key) === s);
        [ROSTERS[s], STAFF[s]].forEach((m) => m && m.forEach((_, key) => { if (MANUAL.get(key) !== s) place(key, u); }));
        ROSTERS[s] = new Map(kept); STAFF[s] = new Map(); synced.add(s);
      }
      u.players.filter((p) => !p.role).forEach((p) => {
        const key = p.name.toLowerCase();
        MANUAL.delete(key);
        place(key, u);
        leaveOthers(key, s, [ROSTERS, STAFF]);
        rosterOf(u.t).set(key, p.name);
        if (!u.players.some((x) => x.role && x.name.toLowerCase() === key)) staffOf(u.t).delete(key);
      });
      return;
    }
    if (u.type === "syncStaff") {
      // Owners and coaches play too: they're on the roster as well as the staff
      u.players.filter((p) => p.role).forEach((p) => {
        const key = p.name.toLowerCase();
        MANUAL.delete(key);
        place(key, u);
        leaveOthers(key, s, [ROSTERS, STAFF]);
        rosterOf(u.t).set(key, p.name);
        staffOf(u.t).set(key, { player: p.name, role: p.role, date: u.date, time: u.time, i: u.i });
      });
      return;
    }
    const key = u.player.toLowerCase();
    if (UPDATE_TYPES[u.type]) place(key, u);
    // A signing or promotion puts them back in the bot's hands; so does leaving the team they were added to
    if (u.type === "sign" || u.type === "promotion" || MANUAL.get(key) === s) MANUAL.delete(key);
    if (u.type === "sign") {
      // Signing somewhere else also ends a staff job on another team
      leaveOthers(key, s, [ROSTERS, STAFF]);
      rosterOf(u.t).set(key, u.player);
    } else if (u.type === "demand" || u.type === "release") {
      if (ROSTERS[s]) ROSTERS[s].delete(key);
      if (STAFF[s]) STAFF[s].delete(key);
    } else if (u.type === "promotion") {
      // Joining another team's staff (owner, coach...) takes them off their old team's roster and staff
      // and they stay on (or join) the promoting team's roster
      leaveOthers(key, s, [ROSTERS, STAFF]);
      rosterOf(u.t).set(key, u.player);
      if (u.role) staffOf(u.t).set(key, u);
    }
  });
  // Replace only current roster memberships. Do not write to legacy or stat tables.
  if(verifiedRoster){
    for(const t of TEAMS){
      if (!Array.isArray(verifiedRoster.teams?.[t.name])) continue;
      ROSTERS[t.slug]=new Map(verifiedRoster.teams[t.name].map(n=>[n.toLowerCase(),n]));
      STAFF[t.slug]=new Map();
      synced.add(t.slug);
      if(ROSTERS[t.slug].size)delete t.disbanded;
    }
    MANUAL.clear();
    for(const p of verifiedNames.values()){
      const canonical=String(rawAlias(p.name)).toLowerCase();
      const group=verifiedCanonical.get(canonical)||[];
      group.push(p);verifiedCanonical.set(canonical,group);
    }
  }
  // A team's staff, owners first
  const isHeadCoach = (role) => /^(head coach|hc)$/i.test(String(role || "").trim());
  const staffRank = (role) => [/owner/i, /general manager|^gm$/i, /^(head coach|hc)$/i].findIndex((re) => re.test(role)) + 1 || 9;
  const teamStaff = (t) => [...(STAFF[t.slug] || new Map()).values()].sort((a, b) => staffRank(a.role) - staffRank(b.role));
  // Someone promoted to Head Coach (by the Discord bot or on Admin) takes over from the head coach in data.js;
  // after a roster sync with no head coach listed, the team has none
  TEAMS.forEach((t) => {
    const hc = teamStaff(t).filter((u) => isHeadCoach(u.role)).sort(byTime).pop();
    if (hc) t.coach = hc.player;
    else if (synced.has(t.slug)) t.coach = "";
    // Two head coaches (data.js headCoaches): the Discord bot only lists one, so the others count as Head Coach too
    // for as long as they're on the team's roster
    t.coaches = t.coach ? [t.coach] : [];
    (verifiedRoster ? [] : ((LEAGUE.headCoaches || {})[t.name] || [])).forEach((n) => {
      const name = rawAlias(n), key = name.toLowerCase();
      if (t.coaches.some((c) => c.toLowerCase() === key) || !(ROSTERS[t.slug] && ROSTERS[t.slug].has(key))) return;
      t.coaches.push(name);
      if (!t.coach) t.coach = name;
      staffOf(t).set(key, { ...(staffOf(t).get(key) || {}), player: name, role: "Head Coach" });
    });
  });
  // The Teams list and standings read the teams in data.js, so they get the same head coach and comeback
  LEAGUE.conferences.forEach((c) => c.divisions.forEach((d) => d.teams.forEach((src) => {
    const t = TEAMS.find((x) => x.name === src.name);
    if (!t) return;
    src.coach = t.coach;
    src.coaches = t.coaches;
    if (!t.disbanded) delete src.disbanded;
  })));

  const confCount = LEAGUE.conferences.length;
  const divCount = LEAGUE.conferences.reduce((n, c) => n + c.divisions.length, 0);

  const pct = (t) => {
    const g = t.w + t.l;
    return g ? (t.w / g).toFixed(3).replace(/^0/, "") : ".000";
  };
  const diff = (t) => {
    const d = t.pf - t.pa;
    return d > 0 ? `+${d}` : `${d}`;
  };

  // A team without a logo of its own uses the saved logo of a past team with that name (old games and schedules)
  const pastLogo = (name) => {
    const k = Object.keys(LEAGUE.pastTeams || {}).find((n) => n.toLowerCase() === String(name || "").trim().toLowerCase());
    return k ? LEAGUE.pastTeams[k] : "";
  };
  const teamLogo = (t, size = "") => {
    const logo = t.logo || pastLogo(t.name);
    return logo
      ? `<img class="team-logo custom ${size}" src="${esc(/^https:\/\/cdn\.discordapp\.com\/emojis\//i.test(logo) ? logo.split("?")[0]+"?size=256&quality=lossless" : logo+(LEAGUE.logoVersion ? (logo.includes("?")?"&":"?")+"v="+LEAGUE.logoVersion : ""))}" alt="${esc(t.name)} logo" onerror="this.onerror=null;this.src=\'logo.png\';">`
      : `<img class="team-logo ${size}" src="logo.png" alt="">`;
  };

  const pageHead = (title, sub) => `
    <div class="page-head">
      <h1>${title}</h1>
      ${sub ? `<p class="muted">${sub}</p>` : ""}
    </div>`;

  const empty = (title, text) => `
    <div class="empty">
      <img src="${LEAGUE.brandLogo}" alt="">
      <h3>${title}</h3>
      <p>${text}</p>
    </div>`;

  /* ---------- Pages ---------- */

  /* ---------- Home ---------- */

  const HOME = LEAGUE.home || {};
  const gfxSrc = (src) => {
    const path = String(src || "");
    if (/^https:\/\/(cdn\.discordapp\.com|media\.discordapp\.net)\/attachments\//i.test(path)) return path;
    return path + (LEAGUE.logoVersion ? (path.includes("?") ? "&" : "?") + "v=" + encodeURIComponent(LEAGUE.logoVersion) : "");
  };
  const shortDate = (d) => new Date(`${d}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const teamByName = (name) => TEAMS.find((t) => t.name === name);
  const logoOr = (t, size = "", name = "") => (t ? teamLogo(t, size) : pastLogo(name) ? teamLogo({ name }, size) : `<img class="team-logo ${size}" src="${LEAGUE.brandLogo}" alt="">`);

  // Banner slides: graphics from data.js (home.slides), otherwise the built-in league and bowl slides
  let heroAt = 0;
  function heroSlides() {
    const list = (HOME.slides || []).filter((s) => s.image || s.title);
    if (list.length) return list;
    const bowl = (LEAGUE.bowlLogos || {})[LEAGUE.season];
    return [{ kind: "brand" }, ...(bowl ? [{ kind: "bowl", logo: bowl }] : []), { kind: "awards" }];
  }

  function heroSlide(s, i) {
    const on = i === heroAt ? "on" : "";
    if (s.kind === "brand") return `
      <div class="hx-slide hx-slide--brand ${on}">
        <div class="hx-slide-text">
          <span class="hx-kicker">Season ${LEAGUE.season} &middot; ${LEAGUE.year}</span>
          <h1 class="hx-title">United Flag<br>Football</h1>
          <p class="hx-sub">The premier Roblox flag football league. ${TEAMS.length} teams. ${confCount} conferences. One champion.</p>
          <div class="hx-actions">
            <a class="btn hx-btn" href="#/standings">View Standings ${icon("arrow", "sm")}</a>
            <a class="btn hx-btn-ghost" href="#/stats">Stat Leaders</a>
          </div>
        </div>
        <img class="hx-slide-art hx-slide-art--round" src="${LEAGUE.brandLogo}" alt="">
      </div>`;
    if (s.kind === "bowl") return `
      <div class="hx-slide hx-slide--bowl ${on}">
        <div class="hx-slide-text">
          <span class="hx-kicker">Road to the Bowl</span>
          <h1 class="hx-title">United Flag<br>Bowl ${roman(LEAGUE.season)}</h1>
          <p class="hx-sub">Season ${LEAGUE.season} ends with one game for the title. Who's lifting the trophy?</p>
          <div class="hx-actions">
            <a class="btn hx-btn" href="#/playoff">Playoff Bracket ${icon("arrow", "sm")}</a>
            <a class="btn hx-btn-ghost" href="#/predictions">Make Predictions</a>
          </div>
        </div>
        <img class="hx-slide-art" src="${gfxSrc(s.logo)}" alt="United Flag Bowl ${roman(LEAGUE.season)} logo">
      </div>`;
    // Award race: the current leader for the three big awards (from Award Candidates)
    if (s.kind === "awards") {
      const race = awardCandidates().filter((c) => ["MVP", "OPOTY", "DPOTY"].includes(c.code));
      return `
      <div class="hx-slide hx-slide--awards ${on}">
        <div class="hx-slide-text">
          <span class="hx-kicker">Season ${LEAGUE.season} Award Race</span>
          <h1 class="hx-title">Award<br>Candidates</h1>
          <p class="hx-sub">Who's leading the MVP, OPOTY and DPOTY races? Updated after every game by fantasy points.</p>
          <div class="hx-actions">
            <a class="btn hx-btn" href="#/awards">See Candidates ${icon("arrow", "sm")}</a>
            <a class="btn hx-btn-ghost" href="#/awards/${LEAGUE.season - 1}">Past Winners</a>
          </div>
        </div>
        <div class="hx-race">
          ${race.map((c) => {
            const p = c.top[0];
            const t = p && currentTeam(p.player);
            return `
              <a class="hx-race-card" href="#/awards">
                <span class="hx-race-code">${c.code}</span>
                ${p ? logoOr(t, "md") : `<span class="hx-race-icon">${icon("awards")}</span>`}
                <span class="hx-race-who">
                  <span class="hx-race-name">${p ? esc(p.player) : "Up for grabs"}</span>
                  <span class="hx-race-sub">${p ? `${t ? esc(t.name) : "Roster unverified"} &middot; ${fmtPts(p.pts)} pts` : "Race starts Week 1"}</span>
                </span>
              </a>`;
          }).join("")}
        </div>
      </div>`;
    }
    // A graphic. Text on top is optional (leave it out when it's already in the picture).
    const hasText = s.kicker || s.title || s.sub;
    const tag = s.link ? "a" : "div";
    return `
      <${tag} class="hx-slide hx-slide--gfx ${hasText ? "has-text" : ""} ${on}" ${s.link ? `href="${esc(s.link)}"` : ""}>
        <img class="hx-slide-bg" src="${esc(gfxSrc(s.image))}" alt="${esc(s.title || "")}" ${i ? `loading="lazy"` : ""}>
        ${hasText ? `
          <div class="hx-slide-text">
            ${s.kicker ? `<span class="hx-kicker">${esc(s.kicker)}</span>` : ""}
            ${s.title ? `<h1 class="hx-title">${esc(s.title)}</h1>` : ""}
            ${s.sub ? `<p class="hx-sub">${esc(s.sub)}</p>` : ""}
            ${s.link && s.button ? `<div class="hx-actions"><span class="btn hx-btn">${esc(s.button)} ${icon("arrow", "sm")}</span></div>` : ""}
          </div>` : ""}
      </${tag}>`;
  }

  function heroSection() {
    const slides = heroSlides();
    heroAt %= slides.length;
    heroMoved = Date.now();
    const many = slides.length > 1;
    return `
      <section class="hx-hero" aria-roledescription="carousel">
        ${slides.map(heroSlide).join("")}
        ${many ? `
          <button type="button" class="hx-arrow hx-arrow--prev" data-hero="prev" aria-label="Previous">${icon("arrow")}</button>
          <button type="button" class="hx-arrow hx-arrow--next" data-hero="next" aria-label="Next">${icon("arrow")}</button>
          <div class="hx-dots">${slides.map((_, i) => `<button type="button" class="hx-dot ${i === heroAt ? "on" : ""}" data-hero="${i}" aria-label="Slide ${i + 1}"></button>`).join("")}</div>` : ""}
      </section>`;
  }

  let heroMoved = 0;
  function heroGo(n) {
    const hero = document.querySelector(".hx-hero");
    if (!hero) return;
    heroMoved = Date.now();
    const slides = hero.querySelectorAll(".hx-slide");
    heroAt = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("on", i === heroAt));
    hero.querySelectorAll(".hx-dot").forEach((d, i) => d.classList.toggle("on", i === heroAt));
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
      const hero = document.querySelector(".hx-hero");
      // A full 7 seconds on each slide, counted from the last change (arrows and dots too)
      if (hero && !document.hidden && Date.now() - heroMoved > 6900 && !hero.matches(":hover, :focus-within")) heroGo(heroAt + 1);
    }, 1000);
  }

  const panelHead = (title, link, linkText, extra = "") => `
    <div class="hx-head">
      <h2>${title}</h2>${extra}
      ${link ? `<a class="hx-more" href="${link}">${linkText} ${icon("arrow", "sm")}</a>` : ""}
    </div>`;

  // Power rankings: the order in data.js (home.powerRankings) if there is one, otherwise by record.
  // Then every final, in schedule order: the winner jumps to #1 (everyone else moves down one), the loser drops to last,
  // and finally everyone is sorted by point differential (then record).
  function powerRankingOrder() {
    const find = (n) => TEAMS.find((t) => [t.name, t.code].some((x) => x && x.toLowerCase() === String(n).toLowerCase()));
    const manual = [...new Set((HOME.powerRankings || []).map(find).filter(Boolean))];
    const byRecord = [...TEAMS].sort((a, b) =>
      (b.w - b.l) - (a.w - a.l) || b.w - a.w || (b.pf - b.pa) - (a.pf - a.pa) || a.name.localeCompare(b.name));
    const list = [...manual, ...byRecord.filter((t) => !manual.includes(t))];
    [...LEAGUE.schedule].sort((a, b) => a.week - b.week).forEach((wk) => wk.games.forEach((g) => {
      if (!Array.isArray(g.score) || g.score[0] === g.score[1]) return;
      const [win, lose] = (g.score[0] > g.score[1] ? [0, 1] : [1, 0]).map((i) => list.find((t) => t.name === g.teams[i]));
      if (!win || !lose) return;
      list.splice(list.indexOf(win), 1);
      list.unshift(win);
      list.splice(list.indexOf(lose), 1);
      list.push(lose);
    }));
    // Disbanded teams go last. Better point differential always ranks higher, whatever the record; same differential
    // goes by record. Only full ties keep the order above.
    list.sort((a, b) => {
      const sa = officialSeed.get(a.name) || 999, sb = officialSeed.get(b.name) || 999;
      return sa - sb || !!a.disbanded - !!b.disbanded || (b.pf - b.pa) - (a.pf - a.pa) || (b.w - b.l) - (a.w - a.l) || b.w - a.w;
    });
    return { list, ranked: manual.length || TEAMS.some((t) => t.w + t.l) };
  }
  let rankAll = false;
  function powerRankingsPanel() {
    const { list, ranked } = powerRankingOrder();
    const cut = TEAMS.some(t=>t.w+t.l) && ranked && HOME.playoffCut < list.length ? HOME.playoffCut : 0;
    const hex = (c, fallback) => (/^#[0-9a-f]{6}$/i.test(c || "") ? c : fallback);
    // Hover fills the row with the team color, fading into the secondary color; light secondaries get dark text on that side
    const rowStyle = (t) => {
      const c2 = hex(t.color2, hex(t.color, "#2f3f96"));
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(c2.slice(i, i + 2), 16));
      const light = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.6;
      return `--team:${hex(t.color, "#2f3f96")};--team2:${c2};--team2-ink:${light ? "#0b1020" : "#fff"};--team2-shadow:${light ? "none" : "0 1px 3px rgba(0, 0, 0, .7)"}`;
    };
    return `
      <div class="hx-panel hx-rank-panel">
        ${panelHead("Preseason Power Rankings", "#/standings", "Standings")}<p class="muted small" style="padding:0 14px">Recovered preseason order · not game standings</p>
        <div class="hx-rows ${rankAll ? "all" : ""}" id="rankRows">
          ${list.map((t, i) => `
            ${cut && i === cut ? `<div class="hx-cut ${i >= 10 ? "hx-row--more" : ""}"><span>Playoff cut (prediction)</span></div>` : ""}
            <a class="hx-row ${i >= 10 ? "hx-row--more" : ""}" href="#/teams/${t.slug}" style="${rowStyle(t)}">
              <span class="hx-rank">${ranked ? i + 1 : "&ndash;"}</span>
              ${teamLogo(t)}
              <span class="hx-row-name"><span class="hx-row-text">${t.name}</span>${disbandedTag(t)}</span>
              <span class="hx-rec">${t.w}-${t.l}</span>
            </a>`).join("")}
        </div>
        ${list.length > 10 ? `<button type="button" class="hx-rank-more" data-rank-all aria-expanded="${rankAll}">${rankAll ? "Show top 10" : `Show all ${list.length}`}</button>` : ""}
      </div>`;
  }

  // Latest News: the first story in data.js (home.news), otherwise the newest signing in that team's colors
  function newsPanel() {
    const n = (HOME.news || [])[0];
    if (n) {
      const tag = n.link ? "a" : "div";
      return `
        <${tag} class="hx-panel hx-news" ${n.link ? `href="${esc(n.link)}"` : ""}>
          ${n.image ? `<img class="hx-news-bg" src="${esc(gfxSrc(n.image))}" alt="">` : ""}
          <span class="hx-label">Latest News${n.date ? ` &middot; ${shortDate(n.date)}` : ""}</span>
          <div class="hx-news-body">
            <h2 class="hx-news-title">${esc(n.title)}</h2>
            ${n.sub ? `<p class="hx-news-sub">${esc(n.sub)}</p>` : ""}
            ${n.link ? `<span class="btn hx-btn">${esc(n.button || "Read More")}</span>` : ""}
          </div>
        </${tag}>`;
    }
    const u = FEED[FEED.length - 1];
    if (!u) return `<div class="hx-panel hx-news hx-news--empty"><span class="hx-label">Latest News</span><div class="hx-news-body"><h2 class="hx-news-title">Season ${LEAGUE.season} is coming</h2></div></div>`;
    const t = u.t;
    const tint = t ? teamTint(t.name) : { style: "" };
    const what = u.type === "disband" ? "Team disbanded"
      : u.type === "promotion" ? `Promoted to ${esc(u.role || "staff")} of the ${esc(u.team)}`
      : `${{ sign: "Signs with", demand: "Demands out of", release: "Released by" }[u.type] || ""} the ${esc(u.team)}`;
    return `
      <a class="hx-panel hx-news hx-news--move" href="#/updates" style="${tint.style}">
        ${t ? `<img class="hx-news-logo" src="${gfxSrc(t.logo || "logo.png")}" alt="">` : ""}
        <span class="hx-label">Latest Move &middot; ${shortDate(u.date)}</span>
        <div class="hx-news-body">
          <h2 class="hx-news-title">${esc(u.type === "disband" ? u.team : u.player)}</h2>
          <p class="hx-news-sub">${what}</p>
          <span class="btn hx-btn">All Updates</span>
        </div>
      </a>`;
  }

  // ---- GFX: league graphics (home.gfx in data.js), the first one is the cover ----

  // Live Discord artwork; historical metadata remains intact in data.js.
  const GFX = [];
  let graphicsLoading = true, graphicsBusy = false, graphicsError = false;
  async function loadLiveGraphics() {
    if (graphicsBusy) return;
    graphicsBusy = true;
    const before = JSON.stringify(GFX), wasLoading = graphicsLoading, wasError = graphicsError;
    try {
      const res = await fetch("https://uff.badermousq.workers.dev/graphics", {signal:AbortSignal.timeout(15000)});
      if (!res.ok) throw Error("Graphics feed unavailable");
      const data = await res.json();
      if (!data.published || !Array.isArray(data.graphics)) throw Error("Invalid graphics feed");
      const next = data.graphics.filter(g => {
        try { const u = new URL(g.image); return u.protocol === "https:" && ["cdn.discordapp.com","media.discordapp.net"].includes(u.hostname) && /^\/attachments\/\d+\/\d+\/[^/]+$/.test(u.pathname); } catch { return false; }
      }).slice(0,120).map(g=>({image:g.image,title:(/^[a-f0-9\s_-]{24,}$/i.test(String(g.title||"")) ? "League graphic" : String(g.title||"League graphic").slice(0,100))}));
      if (!gfxBox) { GFX.splice(0,GFX.length,...next); gfxAt=0; }
      graphicsError=false;
    } catch { graphicsError=true; }
    finally {
      graphicsLoading=false;graphicsBusy=false;
      const section=location.hash.replace(/^#\/?/,"").split("/")[0];
      if (!gfxBox && ["","home","gfx"].includes(section) && (before!==JSON.stringify(GFX)||wasLoading||wasError!==graphicsError)) renderKeepScroll();
    }
  }
  function graphicsStatus() { return graphicsLoading ? "Loading artwork from Discord…" : graphicsError ? "Graphics feed temporarily unavailable. Retrying automatically." : "New artwork from public UFF network channels will appear here."; }
  // The small copy in gfx/thumbs/ (same file name)
  const gfxThumb = (src) => gfxSrc(String(src).replace(/^gfx\//, "gfx/thumbs/"));
  let gfxAt = 0, gfxMoved = 0;

  // The bottom-right home panel: the graphics one after another, the whole picture always showing (a blurred copy fills behind it)
  function gfxPanel() {
    if (!GFX.length) return `<section class="hx-panel">${panelHead("GFX", "#/gfx", "Gallery")}<p class="muted">${esc(graphicsStatus())}</p></section>`;
    gfxAt %= GFX.length;
    gfxMoved = Date.now();
    const slide = (g, i) => {
      const near = i === gfxAt || i === (gfxAt + 1) % GFX.length;
      const src = (s) => (near ? `src="${esc(s)}"` : `data-src="${esc(s)}"`); // the rest load when they come up
      return `
        <button type="button" class="hx-gfx-slide ${i === gfxAt ? "on" : ""}" data-gfx-open="${i}" aria-label="View ${esc(g.title || "graphic")}">
          <img class="hx-gfx-blur" ${src(gfxThumb(g.image))} alt="">
          <img class="hx-gfx-img" ${src(gfxSrc(g.image))} alt="${esc(g.title || "")}">
        </button>`;
    };
    const g = GFX[gfxAt];
    return `
      <div class="hx-panel hx-gfx" aria-roledescription="carousel">
        ${panelHead("GFX", "#/gfx", "Gallery", `<span class="hx-note" id="gfxCount">${gfxAt + 1} / ${GFX.length}</span>`)}
        <div class="hx-gfx-stage">
          ${GFX.map(slide).join("")}
          ${GFX.length > 1 ? `
            <button type="button" class="hx-arrow hx-arrow--prev hx-gfx-arrow" data-gfx="prev" aria-label="Previous">${icon("arrow")}</button>
            <button type="button" class="hx-arrow hx-arrow--next hx-gfx-arrow" data-gfx="next" aria-label="Next">${icon("arrow")}</button>` : ""}
        </div>
        <div class="hx-gfx-foot">
          <div class="hx-gfx-caption">
            <span class="hx-gfx-kicker" id="gfxKicker">${gfxAt === 0 ? "Cover" : "League GFX"}</span>
            <span class="hx-gfx-title" id="gfxTitle">${esc(g.title || "")}</span>
          </div>
          ${GFX.length > 1 ? `<div class="hx-gfx-dots">${GFX.map((_, i) => `<button type="button" class="hx-dot ${i === gfxAt ? "on" : ""}" data-gfx="${i}" aria-label="Graphic ${i + 1}"></button>`).join("")}</div>` : ""}
        </div>
      </div>`;
  }

  // Load a slide's pictures the first time it's needed
  const gfxLoad = (el) => el && el.querySelectorAll("img[data-src]").forEach((img) => { img.src = img.dataset.src; img.removeAttribute("data-src"); });
  function gfxGo(n) {
    const panel = document.querySelector(".hx-gfx");
    if (!panel) return;
    gfxMoved = Date.now();
    const slides = panel.querySelectorAll(".hx-gfx-slide");
    gfxAt = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("on", i === gfxAt));
    gfxLoad(slides[gfxAt]);
    gfxLoad(slides[(gfxAt + 1) % slides.length]);
    panel.querySelectorAll(".hx-gfx-dots .hx-dot").forEach((d, i) => d.classList.toggle("on", i === gfxAt));
    document.getElementById("gfxCount").textContent = `${gfxAt + 1} / ${slides.length}`;
    document.getElementById("gfxKicker").textContent = gfxAt === 0 ? "Cover" : "League GFX";
    document.getElementById("gfxTitle").textContent = GFX[gfxAt].title || "";
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
      const panel = document.querySelector(".hx-gfx");
      // 6 seconds on each graphic; it waits while you're pointing at it or the viewer is open
      if (panel && !document.hidden && !gfxBox && Date.now() - gfxMoved > 5900 && !panel.matches(":hover, :focus-within")) gfxGo(gfxAt + 1);
    }, 1000);
  }

  function gfxPage() {
    return `
      <div class="wrap">
        ${pageHead("GFX", "Graphics from around the league. Tap one to see it full size.")}
        ${GFX.length ? `<div class="gfx-grid">${GFX.map((g, i) => `
          <button type="button" class="card gfx-card" data-gfx-open="${i}">
            <img src="${esc(gfxThumb(g.image))}" alt="${esc(g.title || "")}" loading="lazy">
            <span class="gfx-card-title">${i === 0 ? `<span class="pill">Cover</span> ` : ""}${esc(g.title || "")}</span>
          </button>`).join("")}</div>` : empty("League graphics", graphicsStatus())}
      </div>`;
  }

  // Full-size viewer over the page: arrows (or the arrow keys) go through them, Esc or a click outside closes it
  let gfxBox = null;
  function gfxView(i) {
    if (!GFX.length) return;
    const at = (i + GFX.length) % GFX.length;
    const g = GFX[at];
    if (!gfxBox) {
      gfxBox = document.createElement("div");
      gfxBox.className = "gfx-box";
      gfxBox.setAttribute("role", "dialog");
      gfxBox.setAttribute("aria-modal", "true");
      gfxBox.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-gfx-box]");
        if (btn) return btn.dataset.gfxBox === "close" ? gfxClose() : gfxView(Number(gfxBox.dataset.at) + (btn.dataset.gfxBox === "next" ? 1 : -1));
        if (!e.target.closest("img")) gfxClose();
      });
      document.body.appendChild(gfxBox);
      document.body.classList.add("gfx-open");
    }
    gfxBox.dataset.at = at;
    gfxBox.innerHTML = `
      <button type="button" class="gfx-box-close" data-gfx-box="close" aria-label="Close">&times;</button>
      ${GFX.length > 1 ? `<button type="button" class="gfx-box-nav gfx-box-nav--prev" data-gfx-box="prev" aria-label="Previous">${icon("arrow")}</button>` : ""}
      <figure class="gfx-box-fig">
        <img src="${esc(gfxSrc(g.image))}" alt="${esc(g.title || "")}">
        <figcaption>${esc(g.title || "")}<span class="muted small">${at + 1} / ${GFX.length}</span></figcaption>
      </figure>
      ${GFX.length > 1 ? `<button type="button" class="gfx-box-nav gfx-box-nav--next" data-gfx-box="next" aria-label="Next">${icon("arrow")}</button>` : ""}`;
    gfxBox.querySelector(".gfx-box-close").focus();
  }
  function gfxClose() {
    if (!gfxBox) return;
    gfxBox.remove();
    gfxBox = null;
    document.body.classList.remove("gfx-open");
  }
  document.addEventListener("keydown", (e) => {
    if (!gfxBox) return;
    if (e.key === "Escape") gfxClose();
    else if (e.key === "ArrowRight") gfxView(Number(gfxBox.dataset.at) + 1);
    else if (e.key === "ArrowLeft") gfxView(Number(gfxBox.dataset.at) - 1);
  });

  // Stat leaders: this season's box scores (shown first), or the All-Time sheets
  const HOME_LEADERS = [
    { label: "Passing", group: "passing", f: "yds", unit: "YDS", cats: ["QB"] },
    { label: "Receiving", group: "receiving", f: "yds", unit: "YDS", cats: ["WR", "TE"] },
    { label: "Rushing", group: "rushing", f: "yds", unit: "YDS", cats: ["RB"] },
    { label: "Defense", group: "defense", f: "tak", unit: "TAK", cats: ["Tackles"] }
  ];
  let leadTab = 0;
  // This season first, or All-Time until this season has stats; the switch in the panel changes it
  let leadScope = null;
  function leadersPanel() {
    if (!leadScope) leadScope = Object.values(BOX_TOTALS).some((g) => Object.keys(g).length) ? "season" : "alltime";
    const season = leadScope === "season";
    const tabs = HOME_LEADERS.map((l) => {
      let rows;
      if (season) rows = Object.values(BOX_TOTALS[l.group]);
      else {
        const sum = new Map();
        l.cats.forEach((c) => statRowsFor(allTimeCat(c), "alltime").forEach((r) => {
          const key = r.player.toLowerCase();
          const cur = sum.get(key) || { player: r.player, [l.f]: 0 };
          cur[l.f] += r[l.f] || 0;
          sum.set(key, cur);
        }));
        rows = [...sum.values()];
      }
      return rows.filter((r) => r[l.f] > 0).sort((a, b) => b[l.f] - a[l.f] || a.player.localeCompare(b.player)).slice(0, 7);
    });
    return `
      <div class="hx-panel">
        ${panelHead("Stat Leaders", `#/stats/${leadScope}`, "View All")}
        <div class="hx-scope" role="group" aria-label="Stat leaders season">
          ${[["season", `Season ${LEAGUE.season}`], ["alltime", "All-Time"]].map(([k, label]) =>
            `<button type="button" class="${k === leadScope ? "on" : ""}" data-lead-scope="${k}" aria-pressed="${k === leadScope}">${label}</button>`).join("")}
        </div>
        <div class="hx-tabs" role="tablist">
          ${HOME_LEADERS.map((l, i) => `<button type="button" class="hx-tab ${i === leadTab ? "on" : ""}" data-lead-tab="${i}" role="tab">${l.label}</button>`).join("")}
        </div>
        ${tabs.map((rows, i) => `
          <div class="hx-lead-pane" data-lead-pane="${i}" ${i === leadTab ? "" : "hidden"}>
            ${rows.length ? rows.map((r, n) => {
              const t = currentTeam(r.player);
              return `
                <div class="hx-lead">
                  <span class="hx-lead-rank ${n ? "" : "top"}">${n + 1}</span>
                  <span class="hx-lead-logo">${logoOr(t, "md")}</span>
                  <span class="hx-lead-who">${playerLink(r.player, "hx-lead-name")}<span class="hx-lead-team">${t ? t.name : "Roster unverified"}</span></span>
                  <span class="hx-lead-val">${Math.round(r[HOME_LEADERS[i].f]).toLocaleString()}<small>${HOME_LEADERS[i].unit}</small></span>
                </div>`;
            }).join("") : `<p class="hx-empty">No ${season ? `Season ${LEAGUE.season} ` : ""}${HOME_LEADERS[i].label.toLowerCase()} stats yet.</p>`}
          </div>`).join("")}
      </div>`;
  }

  // Compact team label: the code ("KCJ"), or the nickname for a team outside the league ("Nightmares")
  const shortName = (name) => { const t = teamByName(name); return t ? t.code || teamShort(name) : String(name).split(" ").pop(); };

  const gameSide = (name, score, won) => {
    const t = teamByName(name);
    return `<span class="hx-game-team ${won === false ? "lost" : ""}">${logoOr(t, "", name)}<span>${esc(shortName(name))}</span>${score != null ? `<b>${score}</b>` : ""}</span>`;
  };

  // Next games on the schedule, or the latest finals once nothing is left to play
  function gamesPanel() {
    const upcoming = allGames().filter(({ g }) => !Array.isArray(g.score)).slice(0, 5);
    if (upcoming.length || !finalWeeks().length) return `
      <div class="hx-panel">
        ${panelHead("Upcoming Games", "#/schedule", "Schedule")}
        ${primetimeCard()}
        ${nextDeadline()}
        ${upcoming.length ? upcoming.map(({ g, wk }) => `
          <a class="hx-game" href="#/schedule/${wk.week}">
            ${gameSide(g.teams[0])}<span class="hx-game-vs">vs</span>${gameSide(g.teams[1])}
            <span class="hx-game-time">${esc(g.time || `Week ${wk.week}`)}</span>
          </a>`).join("") : `<p class="hx-empty">The Season ${LEAGUE.season} schedule will be posted soon.</p>`}
      </div>`;
    const finals = finalWeeks().flatMap((w) => w.games.map((g) => ({ g, wk: w }))).slice(0, 5);
    return `
      <div class="hx-panel">
        ${panelHead("Latest Scores", "#/scores", "All Scores")}
        ${primetimeCard()}
        ${nextDeadline()}
        ${finals.map(({ g, wk }) => `
          <a class="hx-game" href="#/scores">
            ${gameSide(g.teams[0], g.score[0], g.score[0] >= g.score[1])}<span class="hx-game-vs">&ndash;</span>${gameSide(g.teams[1], g.score[1], g.score[1] >= g.score[0])}
            <span class="hx-game-time">Final &middot; W${wk.week}</span>
          </a>`).join("")}
      </div>`;
  }

  // Final scores strip under the banner (only once games have been played)
  function scoreTicker() {
    const finals = finalWeeks().flatMap((w) => w.games.map((g) => ({ g, wk: w }))).slice(0, 12);
    if (!finals.length) return "";
    return `
      <div class="hx-ticker">
        ${finals.map(({ g, wk }) => `
          <a class="hx-tick" href="#/scores">
            <span class="hx-tick-head">Final &middot; Week ${wk.week}</span>
            ${[0, 1].map((i) => `<span class="hx-tick-team ${g.score[i] < g.score[1 - i] ? "lost" : ""}">${logoOr(teamByName(g.teams[i]), "", g.teams[i])}<span>${esc(shortName(g.teams[i]))}</span><b>${g.score[i]}</b></span>`).join("")}
          </a>`).join("")}
      </div>`;
  }

  const FOX_CHANNEL = "https://discord.com/channels/1262200419564785755/1542747843796803594";
  const DOJ_CHANNEL = "https://discord.com/channels/1262200419564785755/1542132581313810495";
  const publicFeeds = { suspensions: null };
  async function loadPublicFeeds() {
    await Promise.all(Object.keys(publicFeeds).map(async key => {
      try {
        const response = await fetch("https://uff.badermousq.workers.dev/" + key, {cache:"no-store", signal:AbortSignal.timeout(5000)});
        if (!response.ok) return;
        const payload = await response.json();
        if (payload.published !== true || !Array.isArray(payload[key])) return;
        publicFeeds[key] = payload[key].filter(x => x && typeof x.text === "string" && typeof x.id === "string" && /^\d{17,20}$/.test(x.id)).slice(0,25);
      } catch {}
    }));
    if (["", "suspensions"].includes(location.hash.replace(/^#\/?/, "").split("/")[0])) render();
  }
  const FOX_TEAMS = {NY:"New York Dragons",LUA:"Lua Lions",LVJ:"Las Vegas Jackals",HOU:"Houston Toros",SAV:"Savannah Raiders",SJS:"San Jose Scarecrows",LOU:"Louisville Lions",HIGH:"Highridge Huskies",SIS:"Sunny Isle Sea Serpents",OBS:"Obsidian Bay Orcas",KCJ:"Kansas City Jazz",KCJ2:"Kansas City Jazz",VERM:"Vermont Valkyries",IND:"Indiana Vipers",KY:"Key West Flamingos",JAX:"Jacksonville Dolphins",OKC:"Oklahoma City Warriors",TB:"Tampa Bay Blackjacks",BAL:"Baltimore Bluejays",BAL2:"Baltimore Bluejays",RCT:"Rose City Thunder",OLY:"Olympia Owls",SF:"San Francisco Miners"};
  function cleanFeedText(value) {
    return String(value || "")
      .replace(/\|\|@(?:here|everyone)\|\|/gi,"")
      .replace(/@(?:here|everyone)\b/gi,"")
      .replace(/:([A-Za-z0-9_]+):\s*@role\b/g,(_,key)=>FOX_TEAMS[key] || key)
      .replace(/:([A-Za-z0-9_]+):/g,"")
      .replace(/@role\b/g,"")
      .replace(/\*\*|~~/g,"")
      .replace(/[ \t]{2,}/g," ").trim();
  }

  // ---- Suspension rulings: posts from the official Discord channel read into player / length / reason / bail ----
  // Handles the bot's "⛔ Suspension / Player: / Length: / Reason:" posts, its Updated and Cleared posts, and
  // hand-typed lines like "@name - suspended 10 games leaking" or "@x 4 games $10 bail - reason".
  // Mentions Discord didn't resolve arrive as "@member"; those rulings just go without a name.
  const RULING_LABEL = { suspend: "Suspended", ban: "Banned", cleared: "Cleared", update: "Updated", notice: "Notice" };
  const RULING_TITLE = { suspend: "Player suspended", ban: "Player banned", cleared: "Suspension cleared", update: "Suspension updated", notice: "League notice" };
  let suspFilter = "all";
  const capFirst = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");
  function rulingName(v) {
    const s = String(v || "").replace(/^@/, "").replace(/^\[[^\]]*\]\s*/, "").trim();
    return !s || /^(member|role)$/i.test(s) || !/[a-z0-9]/i.test(s) ? "" : s;
  }
  function parseRuling(x) {
    const raw = String(x.text || "");
    const text = cleanFeedText(raw).replace(/\*/g, "").trim();
    const lines = text.split(/\n/).map((l) => l.trim()).filter(Boolean);
    const f = {};
    lines.forEach((l) => { const m = l.match(/^(player|length|issued by|reason|edited by|change|cleared by|was|bail)\s*:\s*(.+)$/i); if (m) f[m[1].toLowerCase()] = m[2].trim(); });
    const r = { id: x.id, date: x.date ? new Date(x.date) : null, kind: "suspend", player: "", length: "", reason: "", bail: "", was: "", change: "", note: "" };
    if (Object.keys(f).length) {
      const head = lines[0] || "";
      r.kind = /updated/i.test(head) ? "update" : /cleared/i.test(head) ? "cleared" : /\bban/i.test(head) ? "ban" : "suspend";
      r.player = rulingName(f.player);
      r.length = String(f.length || "").split("→").pop().trim();
      const old = raw.match(/Length:\s*~~(.+?)~~/i);
      if (old) r.was = old[1].trim();
      r.reason = f.reason || "";
      r.change = f.change || "";
      r.bail = f.bail || "";
      if (f.was) { const [len, ...why] = f.was.split(/\s+[—–-]\s+/); r.was = len; r.reason ||= why.join(" - "); }
      return r;
    }
    if (/^\s*@(here|everyone)\b/i.test(raw) || /\?\s*$/.test(text) || text.length > 180) { r.kind = "notice"; r.note = capFirst(text); return r; }
    let s = text.replace(/\s+/g, " ");
    const lead = s.match(/^@(.+?)(?:\s+[-–—]\s+|\s+(?=suspended\b|banned\b)|\s+(?=\d+\s*games?\b))/i);
    if (lead) { r.player = rulingName(lead[1]); s = s.slice(lead[0].length); }
    else s = s.replace(/^@\S*\s*/, "");
    if (/\bcleared\b/i.test(s) && !/\bsuspended\b/i.test(s)) { r.kind = "cleared"; r.note = /^cleared\W*$/i.test(s) ? "" : capFirst(s); return r; }
    if (/\bbann?ed\b/i.test(s)) { r.kind = "ban"; r.reason = s.replace(/^.*?\bbann?ed\b\s*(for\s+)?/i, ""); return r; }
    const len = s.match(/\b\d+\s*games?(?:\s*(?:and|\+|&)\s*\d+\s*seasons?)?|\bindefinite(?:ly)?\b/i);
    if (len) { r.length = len[0]; s = s.replace(len[0], " "); }
    const bail = s.match(/\bbail\s*:?\s*\$?\s*(\d+)\s*\$?|\$\s*(\d+)\s*bail\b|\b(\d+)\s*\$\s*bail\b/i);
    if (bail) { r.bail = "$" + (bail[1] || bail[2] || bail[3]); s = s.replace(bail[0], " "); }
    r.reason = s.replace(/\bsuspended\b/i, " ").replace(/\s+[-–—]\s+|,/g, " ").replace(/\s{2,}/g, " ").replace(/^[\s\-–—,.:]+|[\s\-–—,.:]+$/g, "");
    return r;
  }
  const rulingList = () => (publicFeeds.suspensions || []).filter((x) => /suspen|inel|cleared|bann?ed|\bbail\b/i.test(x.text)).map(parseRuling);
  const rulingAgo = (d) => {
    const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(d).setHours(0, 0, 0, 0)) / 864e5); // calendar days, like the date tile
    return days <= 0 ? "Today" : days === 1 ? "Yesterday" : days < 7 ? `${days} days ago` : d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };
  function rulingStamp(r) {
    const stamp = (big, small) => `<div class="susp-stamp"><strong>${big}</strong>${small ? `<small>${small}</small>` : ""}</div>`;
    if (r.kind === "notice") return "";
    if (r.kind === "cleared") return stamp('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>', "Cleared");
    if (r.kind === "ban") return stamp("Ban", "");
    const g = r.length.match(/(\d+)\s*games?/i), se = r.length.match(/(\d+)\s*seasons?/i);
    if (g) return stamp(g[1], `game${g[1] === "1" ? "" : "s"}${se ? ` + ${se[1]} season${se[1] === "1" ? "" : "s"}` : ""}`);
    if (se) return stamp(se[1], `season${se[1] === "1" ? "" : "s"}`);
    if (/indefinite/i.test(r.length)) return stamp("∞", "Indefinite");
    return "";
  }
  function rulingCard(r) {
    const d = r.date && !isNaN(r.date) ? r.date : null;
    const title = r.player ? (verifiedIdentity(r.player) ? playerLink(r.player) : esc(r.player)) : RULING_TITLE[r.kind];
    const facts = [
      r.kind === "update" && r.was ? ["Was", `<s>${esc(r.was)}</s>`] : null,
      r.length ? [r.kind === "update" ? "Now" : "Length", esc(capFirst(r.length))] : null,
      r.kind !== "update" && r.was ? ["Was", esc(r.was)] : null,
      r.change ? ["Change", esc(r.change)] : null,
      r.bail ? ["Bail", esc(r.bail)] : null,
      r.reason ? ["Reason", esc(capFirst(r.reason))] : null,
    ].filter(Boolean);
    return `
      <article class="susp-ruling susp-ruling--${r.kind}" data-kind="${r.kind === "ban" ? "suspend" : r.kind}">
        ${d ? `<time class="susp-date" datetime="${d.toISOString()}"><b>${d.toLocaleDateString("en-US", { month: "short" })}</b><strong>${d.getDate()}</strong><small>${d.getFullYear()}</small></time>` : `<span class="susp-date"><b>UFF</b></span>`}
        <div class="susp-paper">
          <div class="susp-main">
            <div class="susp-top"><span class="susp-kind">${RULING_LABEL[r.kind]}</span>${d ? `<span class="susp-ago">${rulingAgo(d)}</span>` : ""}</div>
            <h3>${title}</h3>
            ${facts.length ? `<dl class="susp-facts">${facts.map(([k, v]) => `<div${k === "Reason" ? ' class="wide"' : ""}><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}
            ${r.note ? `<p class="susp-note">${esc(r.note)}</p>` : ""}
            <a class="susp-source" href="${DOJ_CHANNEL}/${esc(r.id)}" target="_blank" rel="noopener">Original ruling →</a>
          </div>
          ${rulingStamp(r)}
        </div>
      </article>`;
  }
  function suspensionBoard() {
    const list = rulingList();
    const channelBtn = `<a class="crest-btn crest-btn--cream susp-channel" href="${DOJ_CHANNEL}" target="_blank" rel="noopener">Suspension channel ↗</a>`;
    if (!list.length) return `<section class="susp-board"><div class="susp-summary susp-summary--empty"><p>Rulings are posted in the official suspension channel on Discord.</p>${channelBtn}</div></section>`;
    const count = (k) => list.filter((r) => (k === "suspend" ? r.kind === "suspend" || r.kind === "ban" : r.kind === k)).length;
    const chips = [["all", "All", list.length], ["suspend", "Suspensions", count("suspend")], ["cleared", "Cleared", count("cleared")], ["update", "Updates", count("update")], ["notice", "Notices", count("notice")]]
      .filter(([k, , n]) => k === "all" || n);
    if (!chips.some(([k]) => k === suspFilter)) suspFilter = "all";
    const latest = list.find((r) => r.date && r.kind !== "notice");
    return `
      <section class="susp-board">
        <div class="susp-summary">
          <dl class="susp-stats">
            <div><dt>Recent rulings</dt><dd>${list.length - count("notice")}</dd></div>
            <div class="is-red"><dt>Suspensions &amp; bans</dt><dd>${count("suspend")}</dd></div>
            <div class="is-green"><dt>Cleared</dt><dd>${count("cleared")}</dd></div>
            <div><dt>Latest ruling</dt><dd>${latest ? rulingAgo(latest.date) : "—"}</dd></div>
          </dl>
          ${channelBtn}
        </div>
        <div class="susp-filter" role="group" aria-label="Show rulings">${chips.map(([k, label, n]) => `<button type="button" data-susp-filter="${k}" aria-pressed="${k === suspFilter}">${label}<b>${n}</b></button>`).join("")}</div>
        <div class="susp-feed" data-filter="${suspFilter}">${list.map(rulingCard).join("")}</div>
        <p class="susp-footnote">Mirrored from the official suspension channel. Check Discord before treating a player as eligible.</p>
      </section>`;
  }
  // ---- UFF Newsroom: whole stories from the league's two media channels (UFF on ESPN, UFF on FOX) ----
  // The worker's /news joins multi-message articles and attaches the writer's fan-debate questions. Text keeps
  // Discord's **bold**, team emoji as :CODE: and role mentions as @[Team name]; it's turned into HTML here.
  const NEWS_SOURCES = {
    espn: { name: "UFF on ESPN", short: "ESPN", channel: "https://discord.com/channels/1262200419564785755/1573974095924695200" },
    fox: { name: "UFF on FOX", short: "FOX", channel: FOX_CHANNEL },
    network: { name: "UFF Network", short: "Network", channel: "https://discord.com/channels/1262200419564785755/1542291413859836005" },
    pond: { name: "The Pond", short: "Pond", channel: "https://discord.com/channels/1262200419564785755/1579667245746102312" },
  };
  let newsFeed = null; // null while loading, [] when nothing came back
  let newsFailed = false;
  async function loadNews() {
    try {
      const r = await fetch("https://uff.badermousq.workers.dev/news", { cache: "no-store", signal: AbortSignal.timeout(8000) });
      const j = r.ok ? await r.json() : null;
      newsFeed = j && j.published === true && Array.isArray(j.stories)
        ? j.stories.filter((x) => x && /^\d{17,20}$/.test(x.id || "") && typeof x.text === "string" && NEWS_SOURCES[x.source]) : [];
      newsFailed = !j;
    } catch { newsFeed = []; newsFailed = true; }
    const sec = location.hash.replace(/^#\/?/, "").split("/")[0];
    if (["", "news", "teams"].includes(sec)) renderKeepScroll();
  }
  const NEWS_EXTRA_CODES = { TOR: "Toronto Maples", NO2: "New Orleans Raiders", MIA: "Vice City Makos", OKC: "Oklahoma City Warriors" };
  // A Discord emoji used in the story (the worker sends name → id, "a" on the end when animated)
  function newsEmoji(code, ctx, cls = "team-logo sm custom") {
    const id = ((ctx && ctx.emoji) || {})[code];
    if (!/^\d{17,20}a?$/.test(id || "")) return "";
    return `<img class="${cls}" src="https://cdn.discordapp.com/emojis/${id.replace(/a$/, "")}.${id.endsWith("a") ? "gif" : "png"}?size=96&quality=lossless" alt="" loading="lazy" decoding="async">`;
  }
  // A team named in a story, by its emoji code (:NY:, :BAL2:) and/or role mention. Logo: the current team's, else
  // the emoji the writer used, else the archive's.
  function newsTeam(code, name, ctx) {
    const c = String(code || "").toUpperCase(), base = c.replace(/\d+$/, "");
    let t = name ? TEAMS.find((x) => x.name.toLowerCase() === String(name).toLowerCase()) : null;
    if (!t && c && !name) t = TEAMS.find((x) => String(x.code || "").toUpperCase() === c) || TEAMS.find((x) => String(x.code || "").toUpperCase() === base);
    const nm = t ? t.name : name || FOX_TEAMS[c] || FOX_TEAMS[base] || NEWS_EXTRA_CODES[c] || "";
    const emo = code ? newsEmoji(code, ctx) : "";
    if (!nm || (!t && !name && !emo && !pastLogo(nm))) return null;
    return { name: nm, slug: t ? t.slug : "", logo: t ? teamLogo(t, "sm") : emo || (pastLogo(nm) ? teamLogo({ name: nm }, "sm") : "") };
  }
  const newsPlain = (s) => String(s || "").replace(/(^|\n)[ \t]*(?:#{1,3}|-#)[ \t]+(?!\d)/g, "$1").replace(/(?::[A-Za-z0-9_]+:\s*)?@\[([^\]]+)\]/g, "$1").replace(/:[A-Za-z0-9_]+:/g, "").replace(/\*+|~~|__/g, "").replace(/\s+/g, " ").trim();
  const NEWS_ARROW = /arrow/i;
  // One line of article text to HTML: team emoji become logos, role mentions team chips, **bold** strong (and a link
  // when it's a known player)
  function newsInline(s, ctx) {
    const keep = [];
    const put = (html) => `\u0001${keep.push(html) - 1}\u0001`;
    let t = String(s).replace(/(?::([A-Za-z0-9_]+):\s*)?@\[([^\]]+)\]/g, (_, code, name) => {
      const tm = newsTeam(code, name, ctx);
      if (!tm) return put(`${code ? newsEmoji(code, ctx, "nw-emoji") : ""}<b>${esc(name)}</b>`);
      ctx.teams.set(tm.name, tm);
      const inner = `${tm.logo}<span>${esc(tm.name)}</span>`;
      return put(tm.slug ? `<a class="nw-team" href="#/teams/${esc(tm.slug)}">${inner}</a>` : `<span class="nw-team">${inner}</span>`);
    }).replace(/:([A-Za-z0-9_]+):/g, (_, code) => {
      if (NEWS_ARROW.test(code)) return "";
      const tm = newsTeam(code, "", ctx);
      if (!tm) { const e = newsEmoji(code, ctx, "nw-emoji"); return e ? put(e) : ""; }
      ctx.teams.set(tm.name, tm);
      return tm.logo ? put(`<span class="nw-logo" title="${esc(tm.name)}">${tm.logo}</span>`) : "";
    });
    t = esc(t)
      .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
      .replace(/\*\*(.+?)\*\*/g, (_, x) => {
        const n = x.trim(), known = /^[\w.]{3,20}$/.test(n) && verifiedIdentity(n);
        if (known && ctx.players) ctx.players.add(n); // the story's players, for its picture
        return `<strong>${known ? playerLink(n) : x}</strong>`;
      })
      .replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,!?:;]|$)/g, "$1<em>$2</em>")
      .replace(/~~(.+?)~~/g, "<s>$1</s>").replace(/__(.+?)__/g, "$1").replace(/\*{2,}/g, "");
    return t.replace(/\u0001(\d+)\u0001/g, (_, i) => keep[i]).replace(/[ \t]{2,}/g, " ").trim();
  }
  function newsBlocks(lines, ctx) {
    const out = [];
    let list = null, ranks = null;
    const flush = () => {
      if (list) out.push(`<ul>${list.join("")}</ul>`);
      if (ranks) out.push(`<ol class="nw-ranks">${ranks.join("")}</ol>`);
      list = ranks = null;
    };
    for (let line of lines) {
      line = line.trim().replace(/^(?::[A-Za-z0-9_]+:\s*)+/, (m) => m.replace(/:([A-Za-z0-9_]+):\s*/g, (x, n) => (NEWS_ARROW.test(n) ? "" : x)));
      if (!newsPlain(line)) { flush(); continue; }
      let m;
      if ((m = line.match(/^#\s?(\d{1,2})\s*[.)]?\s+(.+)$/))) { (ranks ||= []).push(`<li><b>${m[1]}</b><span>${newsInline(m[2], ctx)}</span></li>`); continue; }
      // Discord headings (# Title) and small print (-# note)
      if ((m = line.match(/^#{1,3}\s+(?!\d)(.+)$/))) { flush(); out.push(`<h3>${newsInline(m[1].replace(/\*+/g, ""), ctx)}</h3>`); continue; }
      if ((m = line.match(/^-#\s+(.+)$/))) { flush(); out.push(`<p class="nw-sub">${newsInline(m[1], ctx)}</p>`); continue; }
      if ((m = line.match(/^[-•●▪]\s+(.+)$/))) { (list ||= []).push(`<li>${newsInline(m[1], ctx)}</li>`); continue; }
      flush();
      // "**Section title** :arrow: text…" opens a section
      if ((m = line.match(/^((?::[A-Za-z0-9_]+:\s*)*\*\*[^*]{3,90}\*\*)\s*:[A-Za-z0-9_]*arrow[A-Za-z0-9_]*:\s*(.+)$/i))) {
        out.push(`<h3>${newsInline(m[1].replace(/\*\*/g, ""), ctx)}</h3><p>${newsInline(m[2], ctx)}</p>`);
        continue;
      }
      const bare = line.replace(/:[A-Za-z0-9_]+:/g, "").trim();
      // a bold question to the readers stands out, but isn't a section title
      if (/^\*{2,3}[^*]{2,240}\*{2,3}$/.test(bare) && (/\?\s*\*+$/.test(bare) || /^\*+\s*(?:will|can|could|does|do|is|are|who|what|which|how|should|would)\b[^*]*\?/i.test(bare))) { out.push(`<p class="nw-ask">${newsInline(line.replace(/\*+/g, ""), ctx)}</p>`); continue; }
      if (/^\*{2,3}[^*]{2,110}\*{2,3}:?$/.test(bare) && newsPlain(bare).length <= 100) { out.push(`<h3>${newsInline(line.replace(/\*+/g, "").replace(/:\s*$/, ""), ctx)}</h3>`); continue; }
      out.push(`<p>${newsInline(line, ctx)}</p>`);
    }
    flush();
    return out.join("");
  }
  const newsTitleCase = (s) => s.toLowerCase().replace(/(^|[\s(\-/"'])([a-z])/g, (_, a, b) => a + b.toUpperCase()).replace(/\b(Uff|Ufb|Qb|Mvp|Ot|Vs)\b/g, (w) => (w === "Vs" ? "vs" : w.toUpperCase()));
  let newsCache = { feed: null, n: -1, list: [] };
  function newsStories() {
    if (!newsFeed) return [];
    if (newsCache.feed === newsFeed && newsCache.n === TEAMS.length) return newsCache.list;
    const list = newsFeed.map((x) => {
      const lines = String(x.text).replace(/\r/g, "").split("\n");
      const at = lines.findIndex((l) => newsPlain(l));
      let title = newsPlain(lines[at] || "");
      for (let k = 0; k < 3; k++) title = title.replace(/^\s*(?:United Flag Football(?:\s+on\s+(?:ESPN|FOX))?|(?:ESPN|FOX)\s+on\s+UFF|UFF\s+on\s+(?:ESPN|FOX)|UFF\s+Network)\s*[:|\-–—]?\s*/i, "");
      title = title.replace(/\s*\((?:long|short) article\)\s*/i, " ").trim();
      const letters = title.replace(/[^A-Za-z]/g, "");
      if (letters.length > 10 && letters.replace(/[^A-Z]/g, "").length / letters.length > 0.75) title = newsTitleCase(title);
      title = title.charAt(0).toUpperCase() + title.slice(1);
      if (title.length > 110) title = title.slice(0, 107).replace(/\s+\S*$/, "") + "…";
      const ctx = { teams: new Map(), players: new Set(), emoji: x.emoji && typeof x.emoji === "object" ? x.emoji : {} };
      newsInline(lines[at] || "", ctx);
      const body = newsBlocks(lines.slice(at + 1), ctx);
      const teams = [...ctx.teams.values()];
      // Ranked player lists write "**#1 :BAL: hurdle**": the name after the spot and team emoji is a player too
      for (const m of String(x.text).matchAll(/\*\*\s*#?\d{1,2}\s*[.)]?\s*(?::[A-Za-z0-9_]+:\s*)+([\w.]{3,20})\s*\*\*/g)) {
        if (verifiedIdentity(m[1])) ctx.players.add(m[1]);
      }
      const players = [...ctx.players];
      const firstPara = lines.slice(at + 1).map(newsPlain).find((l) => l.length > 60) || "";
      let deck = firstPara.replace(/^[^A-Za-z0-9"]+/, "");
      deck = deck.charAt(0).toUpperCase() + deck.slice(1);
      if (deck.length > 190) deck = deck.slice(0, 187).replace(/\s+\S*$/, "") + "…";
      const all = `${title} ${x.text}`;
      const kicker = /ranking|seeding/i.test(title) ? "Power Rankings" : /award|mvp|player of the/i.test(title) ? "Awards" : /\bstat/i.test(title) ? "Stats"
        : /bowl|\bufb\b/i.test(title) ? "United Flag Bowl" : /elite 8|final 4|playoff|semifinal/i.test(all) && /overview|matchup|analysis|headline|elite|final|playoff/i.test(title) ? "Playoffs"
        : /overview|recap|outlast|beat|past|over\b|win/i.test(title) ? "Game Recap" : "Feature";
      // "Game Overview" and the like say nothing on their own: lead with the matchup instead
      let headline = title;
      let label = kicker;
      if (/^(?:(?:elite 8|final 4|playoff|week \d+)\s+)?(?:game overview|qb matchup|matchup|game preview)$/i.test(title) && teams.length >= 2) {
        headline = `${teams[0].name} vs. ${teams[1].name}`;
        label = title;
      }
      const words = newsPlain(x.text).split(" ").length;
      // What the story's picture shows when the writer posted no graphic (see newsTile)
      const logoTeams = teams.filter((t) => t.logo);
      const art = /ranking|seeding|power/i.test(title) ? "rank"
        : /award|\bmvp\b|player of the|all[- ]?flag|honou?rs?\b/i.test(title) ? "award"
        : /top \d+|player|comparison|spotlight|rookie|draft|\b(?:qb|wr|db|rb|te)s?\b/i.test(title) && (players.length || logoTeams.length < 2) ? "players"
        : logoTeams.length === 2 && /recap|final score|aftermath|outlast|beat|defeat|\bwins?\b|takes? down|edges?|survives?|upset/i.test(title) ? "recap"
        : logoTeams.length === 2 ? "vs"
        : logoTeams.length > 2 ? "teams"
        : logoTeams.length === 1 ? "team"
        : players.length ? "players" : "brand";
      return {
        id: x.id, date: x.date ? new Date(x.date) : null, src: x.source, net: NEWS_SOURCES[x.source], headline, title, kicker: label, deck, body, teams, players, art,
        images: (x.images || []).filter((i) => i && /^https:\/\/(cdn\.discordapp\.com|media\.discordapp\.net)\//.test(i.url || "")),
        questions: (x.questions || []).filter((q) => newsPlain(q)).map((q) => newsInline(q, { teams: new Map(), emoji: ctx.emoji })), minutes: Math.max(1, Math.ceil(words / 200)),
      };
    });
    newsCache = { feed: newsFeed, n: TEAMS.length, list };
    return list;
  }
  const newsAgo = (d) => {
    if (!d || isNaN(d)) return "";
    const mins = Math.round((Date.now() - d) / 6e4);
    if (mins < 60) return `${Math.max(1, mins)}m ago`;
    if (mins < 60 * 24) return `${Math.round(mins / 60)}h ago`;
    const days = Math.round(mins / 1440);
    return days < 7 ? `${days}d ago` : d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };
  const newsBadge = (s) => `<span class="nw-badge nw-badge--${s.src}">${esc(s.net.name)}</span>`;
  // Story art: the writer's graphic, otherwise a matchup tile built from the teams in the story
  function newsArt(s, cls = "") {
    if (s.images[0]) return `<div class="nw-art ${cls}"><img src="${esc(s.images[0].url)}" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.add('is-tile');this.remove()">${newsTile(s)}</div>`;
    return `<div class="nw-art is-tile ${cls}">${newsTile(s)}</div>`;
  }
  // A story's picture when the writer posted no graphic, by what the story is about: rankings show the top three
  // with their spots, awards a trophy, player stories the players' avatars, a recap the final, one game's
  // preview the two teams "vs", several teams a logo grid, one team its logo; nothing to go on, the league crest.
  const NEWS_TROPHY = `<svg class="nw-trophy" viewBox="0 0 64 64" aria-hidden="true"><path d="M20 8h24v6h10v6c0 8-6 13-13 14-2 5-5 8-7 9v7h8v6H18v-6h8v-7c-2-1-5-4-7-9-7-1-13-6-13-14v-6h10V8zm-8 12c0 4 3 7 7 8-1-2-1-5-1-8h-6zm34 0c0 3 0 6-1 8 4-1 7-4 7-8h-6z" fill="currentColor"/></svg>`;
  function newsFinal(a, b) {
    const k = [a, b].map((t) => t.name.toLowerCase());
    const g = LEAGUE.schedule.flatMap((w) => w.games).filter((x) => Array.isArray(x.score) && x.teams.length === 2 && k.every((n) => x.teams.some((t) => t.toLowerCase() === n))).pop();
    return g ? (g.teams[0].toLowerCase() === k[0] ? g.score : [...g.score].reverse()).join("–") : "Final";
  }
  function newsTile(s) {
    const ts = s.teams.filter((t) => t.logo);
    const avatars = (n) => s.players.slice(0, n).map((p) => `<span class="nw-tile-face">${playerArt(p)}</span>`).join("");
    const art = s.art || "brand";
    let inner;
    if (art === "rank" && ts.length) inner = `<ol class="nw-tile-rank">${ts.slice(0, 3).map((t, n) => `<li><b>${n + 1}</b><span>${t.logo}</span></li>`).join("")}</ol>`;
    else if (art === "award") inner = `<div class="nw-tile-award">${NEWS_TROPHY}${s.players.length ? `<div class="nw-tile-faces">${avatars(3)}</div>` : ""}</div>`;
    else if (art === "players" && s.players.length) inner = `<div class="nw-tile-faces nw-tile-faces--big">${avatars(3)}</div>`;
    else if (art === "recap") inner = `<div class="nw-tile-logos"><span>${ts[0].logo}</span><i class="nw-tile-final">${esc(newsFinal(ts[0], ts[1]))}</i><span>${ts[1].logo}</span></div>`;
    else if (art === "vs") inner = `<div class="nw-tile-logos"><span>${ts[0].logo}</span><i>vs</i><span>${ts[1].logo}</span></div>`;
    else if ((art === "teams" || art === "rank") && ts.length > 1) inner = `<div class="nw-tile-grid">${ts.slice(0, 4).map((t) => `<span>${t.logo}</span>`).join("")}</div>`;
    else if (ts.length) inner = `<div class="nw-tile-logos"><span>${ts[0].logo}</span></div>`;
    else inner = `<div class="nw-tile-logos"><span><img src="logo-main.png" alt=""></span></div>`;
    return `<div class="nw-tile nw-tile--${s.src} nw-tile--${art}" aria-hidden="true">${inner}<small>${esc(s.net.short)} · ${esc(s.kicker)}</small></div>`;
  }
  const newsHref = (s) => `#/news/${s.id}`;
  const newsMeta = (s) => `<span class="nw-meta">${newsBadge(s)}<time${s.date ? ` datetime="${s.date.toISOString()}"` : ""}>${newsAgo(s.date)}</time></span>`;
  function newsRow(s) {
    return `<a class="nw-row" href="${newsHref(s)}">${newsArt(s, "nw-art--thumb")}<div><span class="nw-kick">${esc(s.kicker)}</span><h3>${esc(s.headline)}</h3>${s.deck ? `<p>${esc(s.deck)}</p>` : ""}${newsMeta(s)}</div></a>`;
  }
  function newsCard(s) {
    return `<a class="nw-card" href="${newsHref(s)}">${newsArt(s)}<div class="nw-card-body"><span class="nw-kick">${esc(s.kicker)}</span><h3>${esc(s.headline)}</h3>${newsMeta(s)}</div></a>`;
  }
  const newsNetworks = (all) => `
    <section class="nw-box nw-nets"><h2>Our networks</h2>${Object.entries(NEWS_SOURCES).map(([k, n]) => `
      <a class="nw-net nw-net--${k}" href="#/news/${k}"><b>${esc(n.short)}</b><span><strong>${esc(n.name)}</strong><small>${((c) => `${c} ${c === 1 ? "story" : "stories"}`)(all.filter((s) => s.src === k).length)}</small></span>${icon("arrow")}</a>`).join("")}
    </section>`;
  function newsDebate(list) {
    const s = list.find((x) => x.questions.length);
    if (!s) return "";
    return `<section class="nw-box nw-debate"><h2>Fan debate</h2><p class="nw-debate-on">On: <a href="${newsHref(s)}">${esc(s.headline)}</a></p><ul>${s.questions.slice(0, 4).map((q) => `<li>${q}</li>`).join("")}</ul><a class="nw-cta" href="${esc(s.net.channel)}/${esc(s.id)}" target="_blank" rel="noopener">Weigh in on Discord ↗</a></section>`;
  }
  function newsMasthead(active) {
    const tabs = [["", "Top stories"], ...Object.entries(NEWS_SOURCES).map(([k, n]) => [k, n.name])];
    return `<header class="nw-mast"><div class="nw-mast-title"><span class="nw-mast-kicker">UFF Newsroom</span><h1>News</h1></div>
      <nav class="nw-tabs" aria-label="News networks">${tabs.map(([k, l]) => `<a href="#/news${k ? "/" + k : ""}"${k === active ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav></header>`;
  }
  function newsPage() {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const sub = parts[1] || "";
    if (/^\d{17,20}$/.test(sub)) return newsArticle(sub);
    const filter = NEWS_SOURCES[sub] ? sub : "";
    if (!newsFeed) return `<div class="wrap nw">${newsMasthead(filter)}<div class="nw-empty"><span class="nw-spin"></span>Loading the latest stories…</div></div>`;
    const all = newsStories();
    const list = filter ? all.filter((s) => s.src === filter) : all;
    if (!list.length) return `<div class="wrap nw">${newsMasthead(filter)}<div class="nw-empty"><p>${newsFailed ? "The newsroom couldn't be reached right now." : "No stories yet."} League coverage is posted on Discord.</p><div>${Object.values(NEWS_SOURCES).map((n) => `<a class="crest-btn" href="${n.channel}" target="_blank" rel="noopener">${esc(n.name)} ↗</a>`).join("")}</div></div></div>`;
    const [lead, ...rest] = list;
    // Each story shows once: lead, three cards, the headline list, then the rest under Latest
    const cards = rest.slice(0, 3);
    const heads = rest.slice(3, 9);
    const river = rest.slice(9);
    return `
      <div class="wrap nw">
        ${newsMasthead(filter)}
        <section class="nw-top${heads.length ? "" : " nw-top--solo"}">
          <a class="nw-lead" href="${newsHref(lead)}">
            ${newsArt(lead, "nw-art--lead")}
            <div class="nw-lead-copy"><span class="nw-kick">${esc(lead.kicker)}</span><h2>${esc(lead.headline)}</h2>${lead.deck ? `<p>${esc(lead.deck)}</p>` : ""}${newsMeta(lead)}</div>
          </a>
          ${heads.length ? `<aside class="nw-box nw-heads"><h2>Top headlines</h2><ol>${heads.map((s) => `<li><a href="${newsHref(s)}"><span>${esc(s.headline)}</span><small>${esc(s.net.short)} · ${newsAgo(s.date)}</small></a></li>`).join("")}</ol></aside>` : ""}
        </section>
        ${cards.length ? `<section class="nw-cards">${cards.map(newsCard).join("")}</section>` : ""}
        <div class="nw-cols">
          <section class="nw-river">${river.length ? `<h2 class="nw-h">Latest</h2>${river.map(newsRow).join("")}` : ""}</section>
          <aside class="nw-side">${newsDebate(list)}${newsNetworks(all)}</aside>
        </div>
      </div>`;
  }
  function newsArticle(id) {
    if (!newsFeed) return `<div class="wrap nw"><div class="nw-empty"><span class="nw-spin"></span>Loading story…</div></div>`;
    const all = newsStories();
    const s = all.find((x) => x.id === id);
    if (!s) return `<div class="wrap nw">${newsMasthead("")}<div class="nw-empty"><p>That story isn't in the newsroom anymore.</p><a class="crest-btn" href="#/news">All news</a></div></div>`;
    const more = all.filter((x) => x.id !== s.id).slice(0, 6);
    const date = s.date ? s.date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "";
    const original = `${s.net.channel}/${s.id}`;
    return `
      <div class="wrap nw nw-page">
        <a class="nw-back" href="#/news">${icon("arrow")}All news</a>
        <div class="nw-page-grid">
          <article class="nw-article">
            <header>
              <div class="nw-article-kick">${newsBadge(s)}<span>${esc(s.kicker)}</span></div>
              <h1>${esc(s.headline)}</h1>
              ${s.deck ? `<p class="nw-deck">${esc(s.deck)}</p>` : ""}
              <div class="nw-byline"><img src="logo-main.png" alt=""><div><b>${esc(s.net.name)}</b><span>${esc(date)}${date ? " · " : ""}${s.minutes} min read</span></div><a href="${esc(original)}" target="_blank" rel="noopener">Read on Discord ↗</a></div>
            </header>
            ${s.images[0] ? `<figure class="nw-figure"><img src="${esc(s.images[0].url)}" alt="${esc(s.headline)}" decoding="async" onerror="this.closest('figure').remove()"></figure>` : ""}
            ${s.teams.length ? `<div class="nw-in-story"><span>In this story</span>${s.teams.slice(0, 8).map((t) => (t.slug ? `<a class="nw-team" href="#/teams/${esc(t.slug)}">${t.logo}<span>${esc(t.name)}</span></a>` : `<span class="nw-team">${t.logo}<span>${esc(t.name)}</span></span>`)).join("")}</div>` : ""}
            <div class="nw-body">${s.body}</div>
            ${s.images.slice(1).map((i) => `<figure class="nw-figure"><img src="${esc(i.url)}" alt="" loading="lazy" decoding="async" onerror="this.closest('figure').remove()"></figure>`).join("")}
            ${s.questions.length ? `<section class="nw-box nw-debate nw-debate--article"><h2>Fan debate</h2><ul>${s.questions.map((q) => `<li>${q}</li>`).join("")}</ul><a class="nw-cta" href="${esc(original)}" target="_blank" rel="noopener">Weigh in on Discord ↗</a></section>` : ""}
          </article>
          <aside class="nw-side">
            <section class="nw-box nw-heads"><h2>More headlines</h2><ol>${more.map((x) => `<li><a href="${newsHref(x)}"><span>${esc(x.headline)}</span><small>${esc(x.net.short)} · ${newsAgo(x.date)}</small></a></li>`).join("")}</ol></section>
            ${newsNetworks(all)}
          </aside>
        </div>
      </div>`;
  }
  // Home page: the newsroom's top stories
  function mediaPanel() {
    const list = newsStories();
    const head = `<div class="nw-home-head"><h2>Top stories</h2><a href="#/news">All news ${icon("arrow")}</a></div>`;
    if (!list.length) return `<div class="nw-home">${head}<div class="nw-empty nw-empty--small">${newsFeed ? `League coverage is posted on Discord: ${Object.values(NEWS_SOURCES).map((n) => `<a href="${n.channel}" target="_blank" rel="noopener">${esc(n.name)} ↗</a>`).join(" · ")}` : `<span class="nw-spin"></span>Loading the latest stories…`}</div></div>`;
    const [lead, ...rest] = list;
    return `<div class="nw-home">${head}
      <a class="nw-home-lead" href="${newsHref(lead)}">${newsArt(lead)}<div><span class="nw-kick">${esc(lead.kicker)}</span><h3>${esc(lead.headline)}</h3>${lead.deck ? `<p>${esc(lead.deck)}</p>` : ""}${newsMeta(lead)}</div></a>
      <div class="nw-home-list">${rest.slice(0, 4).map((s) => `<a href="${newsHref(s)}">${newsArt(s, "nw-art--thumb")}<div><span class="nw-kick">${esc(s.kicker)}</span><h3>${esc(s.headline)}</h3>${newsMeta(s)}</div></a>`).join("")}</div>
    </div>`;
  }

  // Public UFF media sources; individual clips can be added without changing the site layout.
  const PUBLIC_MEDIA = [
    {title:"Olympia Owls vs Baltimore Bluejays",url:"https://www.twitch.tv/videos/2941076403",type:"Game replay",source:"AncientDark__ · Twitch",teams:["Olympia Owls","Baltimore Bluejays"],note:"Season VII"},
    {title:"UFF gameplay & POVs",url:"https://www.youtube.com/channel/UCvp4j6-MsjsaZ7cl7UFLfzQ",type:"Video channel",source:"Breakxu · YouTube",note:"Game replays and player POVs"},
    {title:"Community highlights",url:"https://medal.tv/games/roblox/experiences/1aTGSrzvGNzPr-/uff-shutdown",type:"Clips collection",source:"Medal",note:"Browse UFF gameplay clips"}
  ];
  function mediaEntries() {
    const hidden=(HOME.hideMedia||[]).map(u=>String(u).toLowerCase());
    const seen=new Set();
    return [...(SAVED.vods||[]).map(v=>({...v,type:v.type||"Game video",source:v.source||"Community media"})),...PUBLIC_MEDIA].filter(v=>{
      if(typeof v.url!=="string"||!/^https:\/\//i.test(v.url)||seen.has(v.url))return false;
      seen.add(v.url);return true;
    });
  }
  function mediaTile(v) {
    const custom=v.type==="Clips collection"||v.type==="Video channel";
    const teams=(v.teams||[]).map(teamByName);
    const art=custom?`<div class="uff-media-art media-${v.type==="Clips collection"?"clips":"channel"}"><img src="${LEAGUE.brandLogo}" alt=""><span class="media-play">${icon("play")}</span></div>`:teams.length===2&&teams.every(Boolean)?vodThumb(v):vodThumb(v);
    return `<a class="uff-media-card" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${art}<div class="uff-media-copy"><small class="uff-media-type">${esc(v.type)}</small><h3>${esc(v.title)}</h3><span>${esc(v.source||v.note||"UFF")}</span></div></a>`;
  }
  function legacyMediaPanel() {
    const hidden=(HOME.hideMedia||[]).map(u=>String(u).toLowerCase());
    const list=mediaEntries().filter(v=>!hidden.some(h=>h&&v.url.toLowerCase().includes(h))).slice(0,8);
    return `<section class="uff-media-section"><div class="feed-heading"><h2>Highlights & replays</h2><a href="#/vods">View all →</a></div><div class="uff-media-rail">${list.map(mediaTile).join("")}</div></section>`;
  }
  function featuredGraphics() {
    if (!GFX.length) return `<section class="uff-media-section"><div class="feed-heading"><h2>League graphics</h2><a href="#/gfx">Gallery →</a></div><p class="muted">${esc(graphicsStatus())}</p></section>`;
    // The first graphic is already the featured artwork above, so the rail starts with the next ones
    const rail=GFX.map((g,i)=>[g,i]).slice(GFX.length>1?1:0,7);
    return `<section class="uff-media-section"><div class="feed-heading"><h2>League graphics</h2><a href="#/gfx">Gallery →</a></div><div class="uff-media-rail graphics-rail">${rail.map(([g,i])=>`<button type="button" class="uff-media-card" data-gfx-open="${i}"><div class="uff-graphic-art" style="--art:url(&quot;${esc(gfxSrc(g.image))}&quot;)"><img src="${esc(gfxSrc(g.image))}" alt="${esc(g.title||"League graphic")}" loading="lazy"></div><div class="uff-media-copy"><small class="uff-media-type">UFF graphics · No. ${String(i+1).padStart(2,"0")}</small><h3>${esc(g.title||"League graphic")}</h3></div></button>`).join("")}</div></section>`;
  }

  const SOCIAL_ICONS = {
    discord: '<path d="M8 7.5a14 14 0 0 1 8 0M7 16.5c3 1.4 7 1.4 10 0"/><path d="M8.5 6 7 4.5C5 5 3.8 5.8 3.5 6.5 2.3 9.3 2 12.4 2.5 16c1.4 1.5 3 2.4 4.5 2.8L8 17M15.5 6 17 4.5c2 .5 3.2 1.3 3.5 2 1.2 2.8 1.5 5.9 1 9.5-1.4 1.5-3 2.4-4.5 2.8L16 17"/><circle cx="9" cy="12.5" r="1.2"/><circle cx="15" cy="12.5" r="1.2"/>',
    youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.2 5 2.8-5 2.8Z"/>',
    x: '<path d="M4 4l16 16M20 4 4 20"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2 4.2 5 4.5"/>'
  };

  // Newest signings, demands, releases and promotions
  function movesPanel() {
    const list = FEED.slice(-5).reverse();
    return `
      <section class="uff-wire" aria-label="Latest transactions">
        <header class="uff-wire-head"><div><span class="uff-wire-kicker">LEAGUE TRANSACTIONS</span><h2>Latest moves</h2></div><a href="#/updates">View all <span aria-hidden="true">↗</span></a></header>
        ${list.length ? `<div class="uff-wire-list">${list.map(u=>transactionCard(u,true)).join("")}</div>` : `<div class="uff-wire-empty"><span class="uff-wire-empty-icon">${icon("updates")}</span><div><strong>No recent transactions</strong><p>New signings, releases and promotions will appear here once recorded.</p></div></div>`}
        <footer class="uff-wire-foot"><a href="#/updates">Transaction center <span aria-hidden="true">→</span></a>${ARCHIVE_FEED.length ? '<a href="#/updates/archive">Archive</a>' : ''}</footer>
      </section>`;
  }

  const SHOP_ITEMS = [
    {name:"Headless Gamepass",theme:"silver",image:"shop/headless.avif",url:"https://www.roblox.com/game-pass/2096404976/Headless-Gamepass",label:"HEADLESS",number:"01"},
    {name:"VIP V2",theme:"gold",image:"shop/vip.avif",url:"https://www.roblox.com/game-pass/2092255048/VIP-V2",label:"VIP",number:"02"}
  ];
  function shopPage() {
    return `<div class="wrap uff-shop">
      <div class="shop-hero"><div class="shop-hero-text"><div class="shop-kicker">UNITED FLAG FOOTBALL / OFFICIAL STORE</div><h1>THE UFF<br><span>SHOP.</span></h1><p>Explore the league's gamepasses. Select a pass to see the latest price and details directly on Roblox.</p><div class="shop-hero-meta"><span>02 GAMEPASSES</span><span>ROBLOX CHECKOUT</span></div></div><img src="${LEAGUE.brandLogo}" alt="" class="shop-hero-logo"></div>
      <div class="shop-section-head"><div><span class="league-eyebrow">THE COLLECTION</span><h2>Gamepasses</h2></div><span class="muted small">${SHOP_ITEMS.length} items</span></div>
      <div class="shop-grid">${SHOP_ITEMS.map(p=>`<article class="shop-product shop-product--${p.theme}">
        <div class="shop-product-art"><div class="shop-item-meta"><span>UFF / GAMEPASS</span><span>${p.number}</span></div><div class="shop-art-word" aria-hidden="true">${p.label}</div><img src="${p.image}" alt="${p.name} badge" width="200" height="200"><div class="shop-item-bottom"><span>ROBLOX GAMEPASS</span></div></div>
        <div class="shop-product-info"><h3>${p.name}</h3><p>View the current price and gamepass details on Roblox.</p><a class="shop-buy" href="${p.url}" target="_blank" rel="noopener noreferrer">View on Roblox ${icon("arrowR","sm")}</a></div>
      </article>`).join("")}</div>
      <div class="shop-checkout"><span class="shop-checkout-icon">${icon("shield")}</span><div><strong>Purchases are completed on Roblox.</strong><p>This site does not collect payment information or Roblox passwords. Check the gamepass description and price before purchasing.</p></div></div>
    </div>`;
  }
  // ---- Home: a sports-network front page. Scores strip, team chips, featured story cards with a More stories
  // rail, the next games, league graphics, then the league's sections (leaders, news, replays) beside rankings
  // and transactions. Calendar dates are Eastern, as are league deadlines.
  const fxHead = (title, href, label) => `<div class="fx-h"><h2>${title}</h2>${href ? `<a href="${href}">${label} ${icon("arrow")}</a>` : ""}</div>`;
  function fxScores(games) {
    const done = games.filter(({ g }) => Array.isArray(g.score));
    const todo = games.filter(({ g }) => !Array.isArray(g.score));
    const list = [...done.slice(-4), ...todo].slice(0, 12);
    if (!list.length) return "";
    const side = (name, score, lost) => {
      const t = teamByName(name);
      return `<span class="fx-sc-team${lost ? " is-lost" : ""}">${logoOr(t, "", name)}<b>${esc(shortName(name))}</b>${score != null ? `<i>${score}</i>` : ""}</span>`;
    };
    return `<div class="fx-scores" aria-label="Scores">
      ${fxArrows(`<div class="fx-scores-row" data-fx-scroll>${list.map(({ g, wk }) => {
        const fin = Array.isArray(g.score);
        return `<a class="fx-sc" href="#/${fin ? "scores" : `schedule/${wk.week}`}">
          <small>Week ${wk.week}${g.label ? ` · ${esc(g.label)}` : ""}</small>
          ${side(g.teams[0], fin ? g.score[0] : null, fin && g.score[0] < g.score[1])}
          ${side(g.teams[1], fin ? g.score[1] : null, fin && g.score[1] < g.score[0])}
          <small class="fx-sc-st${fin ? " is-final" : ""}">${fin ? "Final" : esc(g.time || g.date || "Time TBA")}</small>
        </a>`;
      }).join("")}</div>`)}
      <a class="fx-allscores" href="#/scores">All scores</a>
    </div>`;
  }
  function fxChips() {
    const list = [...TEAMS].filter((t) => !t.disbanded).sort((a, b) => a.name.localeCompare(b.name));
    return fxArrows(`<nav class="fx-chips" aria-label="Teams" data-fx-scroll>${list.map((t) => `<a href="#/teams/${t.slug}" title="${esc(t.name)}">${teamLogo(t)}<span>${esc(t.code || shortName(t.name))}</span></a>`).join("")}<a class="fx-chip-more" href="#/teams">All teams</a></nav>`, "fx-arrowed--chips");
  }
  function fxHolidayRail() {
    const stations = [
      ["🎄", "Game Night", "Scores & schedule", "#/scores"],
      ["🏆", "Awards Hall", "Season honors", "#/awards"],
      ["⭐", "All-Flag", "First-team picks", "#/allflag"],
      ["❄", "Road to Bowl", "Playoff bracket", "#/playoff"],
      ["🎁", "UFF Store", "Official gamepasses", "#/shop"]
    ];
    return `<nav class="uff-holiday-rail" aria-label="Holiday league channels">
      <div class="rail-intro"><span class="rail-kicker">UFF WINTER HUB</span><strong class="rail-title">Holiday season headquarters</strong><small>Every league page, one festive night.</small></div>
      ${stations.map(([iconText, title, sub, href]) => `<a href="${href}"><strong>${iconText} ${title}</strong><small>${sub}</small></a>`).join("")}
    </nav>`;
  }
  // A sideways-scrolling row with back / forward arrows on its ends (each shows only when there's more that way)
  const FX_CHEVRON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const fxArrows = (inner, cls = "") => `<div class="fx-arrowed ${cls}">
      <button type="button" class="fx-arw fx-arw--prev" data-fx-arw="-1" aria-label="Scroll back" hidden>${FX_CHEVRON}</button>
      ${inner}
      <button type="button" class="fx-arw fx-arw--next" data-fx-arw="1" aria-label="Scroll forward">${FX_CHEVRON}</button>
    </div>`;
  function fxArrowSync() {
    document.querySelectorAll(".fx-arrowed").forEach((box) => {
      const s = box.querySelector("[data-fx-scroll]");
      if (!s) return;
      box.querySelector(".fx-arw--prev").hidden = s.scrollLeft <= 2;
      box.querySelector(".fx-arw--next").hidden = s.scrollLeft + s.clientWidth >= s.scrollWidth - 2;
    });
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-fx-arw]");
    if (!b) return;
    const s = b.parentElement.querySelector("[data-fx-scroll]");
    if (s) s.scrollBy({ left: Number(b.dataset.fxArw) * Math.max(160, s.clientWidth * 0.8), behavior: "smooth" });
  });
  document.addEventListener("scroll", (e) => { if (e.target.matches && e.target.matches("[data-fx-scroll]")) fxArrowSync(); }, true);
  window.addEventListener("resize", fxArrowSync);
  window.addEventListener("load", fxArrowSync);
  new MutationObserver(() => { requestAnimationFrame(fxArrowSync); setTimeout(fxArrowSync, 700); }).observe(document.getElementById("app"), { childList: true });
  function fxFeatured(list) {
    if (!list.length) return `<div class="fx-empty">${newsFeed ? "League coverage is posted on Discord." : "Loading the latest stories…"}</div>`;
    return `<div class="fx-feat" data-fx-rail>${list.map((s) => `
      <a class="fx-fcard" href="${newsHref(s)}">
        ${s.images[0] ? `<img src="${esc(s.images[0].url)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ""}
        ${s.images[0] ? "" : newsTile(s)}
        <span class="fx-fcard-copy"><span class="nw-badge nw-badge--${s.src}">${esc(s.net.short)}</span><strong>${esc(s.headline)}</strong><small>${newsAgo(s.date)}</small></span>
      </a>`).join("")}</div>`;
  }
  function fxMore(list) {
    if (!list.length) return "";
    return `<ul class="fx-more">${list.map((s) => `<li><a href="${newsHref(s)}"><i aria-hidden="true"></i><span>${esc(s.headline)}</span></a></li>`).join("")}</ul>`;
  }
  function fxGames(games) {
    const todo = games.filter(({ g }) => !Array.isArray(g.score)).slice(0, 8);
    const list = todo.length ? todo : games.filter(({ g }) => Array.isArray(g.score)).slice(-8).reverse();
    if (!list.length) return `<div class="fx-empty">The Season ${LEAGUE.season} schedule will be posted soon.</div>`;
    const hex = (c) => (/^#[0-9a-f]{6}$/i.test(c || "") ? c : "#283050");
    return `<div class="fx-row" data-fx-rail>${list.map(({ g, wk }) => {
      const [a, b] = g.teams.map(teamByName);
      const fin = Array.isArray(g.score);
      return `<a class="fx-game" href="#/${fin ? "scores" : `schedule/${wk.week}`}">
        <span class="fx-game-art" style="--a:${hex(a && a.color)};--b:${hex(b && b.color)}">${logoOr(a, "", g.teams[0])}<i>${fin ? `${g.score[0]}–${g.score[1]}` : "vs"}</i>${logoOr(b, "", g.teams[1])}</span>
        <small>${fin ? `Final · Week ${wk.week}` : `Week ${wk.week} · ${esc(g.time || g.date || "Time TBA")}`}</small>
        <strong>${esc(g.teams[0])} vs ${esc(g.teams[1])}</strong>
      </a>`;
    }).join("")}</div>`;
  }
  function fxGraphics() {
    if (!GFX.length) return `<div class="fx-empty">${esc(graphicsStatus())}</div>`;
    return `<div class="fx-row fx-row--tall" data-fx-rail>${GFX.slice(0, 10).map((g, i) => `
      <button type="button" class="fx-gfx" data-gfx-open="${i}"><span><img src="${esc(gfxSrc(g.image))}" alt="" loading="lazy" decoding="async"></span>${g.title && !/^league graphic$/i.test(g.title) ? `<strong>${esc(g.title)}</strong>` : ""}</button>`).join("")}</div>`;
  }
  function fxRanks() {
    const { list, ranked } = powerRankingOrder();
    return `<ol class="fx-ranks">${list.slice(0, 10).map((t, i) => `<li><a href="#/teams/${t.slug}"><b>${ranked ? i + 1 : "–"}</b>${teamLogo(t)}<span>${esc(t.name)}</span><small>${t.w}-${t.l}</small></a></li>`).join("")}</ol>`;
  }
  function fxMoves() {
    const list = FEED.slice(-6).reverse();
    if (!list.length) return `<div class="fx-empty">No recent transactions.</div>`;
    return `<ul class="fx-moves">${list.map((u) => {
      const t = u.t || TEAMS.find((x) => x.name === u.team);
      const what = u.type === "disband" ? "Team disbanded" : u.type === "promotion" ? `Promoted to ${esc(u.role || "staff")}` : `${(UPDATE_TYPES[u.type] || {}).verb || ""} ${esc(u.team || "")}`;
      return `<li>${t ? teamLogo(t) : `<img class="team-logo" src="${LEAGUE.brandLogo}" alt="">`}<span><b>${esc(u.type === "disband" ? u.team : u.player || "")}</b><small>${capFirst(what.trim())}</small></span><time>${esc(shortDate(u.date))}</time></li>`;
    }).join("")}</ul>`;
  }
  function fxNewsBand(list) {
    if (!list.length) return "";
    const [big, ...rest] = list;
    return `
      <div class="fx-band"><img src="logo-main.png" alt=""><span>UFF Newsroom</span><a href="#/news">All news ${icon("arrow")}</a></div>
      <section class="fx-sec">
        <a class="fx-big" href="${newsHref(big)}">${newsArt(big)}<strong>${esc(big.headline)}</strong></a>
        <div class="fx-quad">${rest.slice(0, 4).map((s) => `<a href="${newsHref(s)}">${newsArt(s)}<strong>${esc(s.headline)}</strong><small>${newsAgo(s.date)} · ${esc(s.net.name)}</small></a>`).join("")}</div>
      </section>`;
  }
  function home() {
    const games = allGames();
    const stories = newsStories();
    const todo = games.some(({ g }) => !Array.isArray(g.score));
    const tools = [["compare", "compare", "Player comparison"], ["build", "football", "Build a team"], ["legacy", "legacy", "Legacy rankings"], ["predictions", "predict", "Predictions"], ["awards", "awards", "Awards"], ["bowls", "bowl", "Past bowls"]];
    return `
      <div class="home fx-home"><div class="fx-wrap">
        ${fxScores(games)}
        ${fxChips()}
        ${fxHolidayRail()}
        <div class="fx-grid">
          <div class="fx-main">
            <section class="fx-sec">${fxHead("Featured stories", "#/news", "More news")}${fxFeatured(stories.slice(0, 6))}</section>
            <section class="fx-sec">${fxHead(todo ? "Up next" : "Latest results", "#/schedule", "Schedule")}${fxGames(games)}</section>
            <section class="fx-sec">${fxHead("League graphics", "#/gfx", "Gallery")}${fxGraphics()}</section>
            <section class="fx-sec fx-leaders">${fxHead("Stat leaders", "#/stats", "All stats")}${leadersPanel()}</section>
            ${fxNewsBand(stories.slice(12, 17))}
            <section class="fx-sec fx-media">${legacyMediaPanel()}</section>
          </div>
          <aside class="fx-rail">
            <section class="fx-sec">${fxHead("More stories")}${fxMore(stories.slice(6, 12)) || `<div class="fx-empty">No more stories yet.</div>`}</section>
            <section class="fx-sec">${fxHead("Power rankings", "#/standings", "Standings")}${fxRanks()}</section>
            <section class="fx-sec">${fxHead("Transactions", "#/updates", "All moves")}${fxMoves()}</section>
            <section class="fx-sec">${fxHead("League tools")}<div class="fx-tools">${tools.map(([path, ic, label]) => `<a href="#/${path}">${icon(ic)}<span>${label}</span></a>`).join("")}</div></section>
          </aside>
        </div>
      </div></div>`;
  }
  function teams() {
    if (!document.getElementById("fv-runtime-style")) { const st=document.createElement("style"); st.id="fv-runtime-style"; st.textContent="\nbody[data-page=\"teams\"] .franchise-v26{max-width:1300px;color:#fff}.franchise-v26 .fv-title{display:flex;justify-content:space-between;align-items:center;background:#0b1425;padding:25px;border-bottom:4px solid #e42b48;margin:16px 0 26px}.fv-title img{width:90px;height:90px;object-fit:contain}.fv-title small{color:#ff8da0;font-size:10px;letter-spacing:.12em;font-weight:700}.franchise-v26 .fv-title h1{font:700 clamp(36px,6vw,72px)/1 var(--uff-display),sans-serif!important;color:white!important;margin:8px 0}.fv-title p{color:#b9c8de;margin:8px 0}.fv-conf>header{display:flex;justify-content:space-between;align-items:center;background:#17263e;padding:12px 18px;border-left:4px solid #e42b48}.franchise-v26 .fv-conf h2{color:white!important;margin:0;font:700 26px var(--uff-display),sans-serif}.fv-conf>header span{font-size:11px;color:#b9c8de}.franchise-v26 .fv-conf h3{color:#e3ebfa!important;text-transform:uppercase;letter-spacing:.14em;font-size:12px;margin:20px 0 10px}.fv-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:24px}.fv-card{display:block;min-width:0;background:#0c1525;border:1px solid #42516b;overflow:hidden;color:white!important;text-decoration:none;transition:transform .2s}.fv-card:hover{transform:translateY(-4px);border-color:var(--club)}.fv-art{height:160px;position:relative;display:grid;place-items:center;isolation:isolate;background:linear-gradient(140deg,var(--club),#111b2c 85%);overflow:hidden}.fv-art:after{content:\"\";position:absolute;inset:0;background:repeating-linear-gradient(125deg,transparent 0 18px,#ffffff0b 19px 20px);z-index:-1}.fv-watermark{position:absolute;font:800 100px var(--uff-display),sans-serif;color:#ffffff18;bottom:-20px;right:-8px;z-index:-1}.fv-art .team-logo,.fv-art img{width:115px!important;height:115px!important;object-fit:contain;filter:drop-shadow(0 7px 8px #0008)}.fv-record{position:absolute;top:10px;right:10px;background:#0b1425c9;padding:5px 9px;font-weight:700}.fv-info{padding:14px;border-top:4px solid var(--club);display:grid;gap:8px}.fv-info strong{font:700 23px/1.15 var(--uff-display),sans-serif;color:white!important;text-transform:uppercase}.fv-info>span{color:#b9c8de;font-size:12px}.fv-info>b{display:flex;justify-content:space-between;border-top:1px solid #34435a;padding-top:12px;font-size:10px;letter-spacing:.07em;color:#fff}.fv-info>b span{color:#ff8da0}@media(max-width:850px){.fv-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:500px){.fv-title img{width:55px;height:55px}.franchise-v26 .fv-title{padding:16px}.fv-grid{gap:10px}.fv-art{height:120px}.fv-art .team-logo,.fv-art img{width:84px!important;height:84px!important}.fv-info{padding:10px}.fv-info strong{font-size:18px}.fv-watermark{font-size:76px}}\n .fv-title img{width:90px!important;height:90px!important;max-width:90px!important;flex-shrink:0!important}@media(max-width:500px){.fv-title img{width:55px!important;height:55px!important;max-width:55px!important}}"; document.head.appendChild(st); }
    const groups=[...new Set(TEAMS.map(t=>t.conference))];
    return `<div class="wrap franchise-v26"><header class="fv-title"><div><small>UNITED FLAG FOOTBALL / SEASON ${roman(LEAGUE.season)}</small><h1>THE FRANCHISES</h1><p>${TEAMS.length} teams · ${groups.length} conferences</p></div><img src="logo-main.png" alt="UFF"></header>
    ${groups.map(conf=>`<section class="fv-conf"><header><h2>${esc(conf)}</h2><span>${TEAMS.filter(t=>t.conference===conf).length} TEAMS</span></header>${[...new Set(TEAMS.filter(t=>t.conference===conf).map(t=>t.division))].map(div=>`<h3>${esc(div)}</h3><div class="fv-grid">${TEAMS.filter(t=>t.conference===conf&&t.division===div).sort((a,b)=>a.name.localeCompare(b.name)).map(t=>`<a class="fv-card" style="--club:${/^#[0-9a-f]{6}$/i.test(t.color||"")?t.color:"#bb1737"}" href="#/teams/${t.slug}"><div class="fv-art"><span class="fv-watermark" aria-hidden="true">${esc(t.code||"")}</span>${teamLogo(t,"lg")}<span class="fv-record">${t.w}–${t.l}</span></div><div class="fv-info"><strong>${esc(t.name)}</strong><span>${verifiedRoster?(ROSTERS[t.slug]?.size||0)+" players":"View roster"} ${disbandedTag(t)}</span><b>FRANCHISE PROFILE <span>↗</span></b></div></a>`).join("")}</div>`).join("")}</section>`).join("")}${rosterStatus()}</div>`;
  }

  /* ---------- Players ---------- */

  // Old names (aliases in data.js) show and link as the name the player goes by now
  const playerLink = (name, cls = "") => {
    const verified=verifiedIdentity(name);
    const n=verified?verified.name:aliasName(name);
    return `<a class="plink ${cls}" href="#/players/${encodeURIComponent(n)}">${esc(n)}</a>`;
  };

  // Every final game a player has a box score line in
  // A season's weeks: this season, or a past one the server archived
  const seasonWeeks = (season) => (!season || Number(season) === LEAGUE.season ? LEAGUE.schedule : ((LEAGUE.pastSeasons || {})[season] || {}).weeks || []);
  function playerGames(name, season) {
    const key = name.toLowerCase();
    const out = [];
    [...seasonWeeks(season)].sort((a, b) => a.week - b.week).forEach((wk) =>
      wk.games.forEach((g) => {
        if (!Array.isArray(g.score) || !g.box) return;
        g.box.forEach((side, i) => {
          if (!side) return;
          const lines = {};
          Object.keys(BOX).forEach((k) => {
            const l = (side[k] || []).find((r) => r.player.toLowerCase() === key);
            if (l) lines[k] = l;
          });
          if (Object.keys(lines).length) out.push({ g, wk, i, lines });
        });
      })
    );
    return out;
  }

  // Stats-only players: played for a team in a final game but aren't on any official roster. They're worked out from
  // the box scores each time (never stored), so a roster sync can't remove them; once a roster lists them (same Roblox
  // id or name) they're simply rostered. One team each: the latest one they played for. A transaction, sync or Admin
  // move about them on or after that game day decides their team instead (e.g. released = free agent).
  let statsOnly = null; // player key -> { name, team, date, t }
  function statsOnlyPlayers() {
    if (statsOnly) return statsOnly;
    statsOnly = new Map();
    [...LEAGUE.schedule].sort((a, b) => a.week - b.week).forEach((wk) => wk.games.forEach((g) => {
      if (!Array.isArray(g.score) || !g.box) return;
      g.box.forEach((side, i) => ["passing", "rushing", "receiving", "defense"].forEach((k) => ((side && side[k]) || []).forEach((line) => {
        const key = line.player.toLowerCase();
        const prev = statsOnly.get(key);
        if (!prev || !g.date || !prev.date || g.date >= prev.date) statsOnly.set(key, { name: line.player, team: g.teams[i], date: g.date });
      })));
    }));
    statsOnly.forEach((p, key) => {
      const t = TEAMS.find((x) => x.name === p.team && !x.disbanded);
      const decidedAfter = placed.has(key) && (!p.date || placedOn.get(key) >= p.date);
      if (!t || decidedAfter || Object.values(ROSTERS).some((r) => r.has(key))) statsOnly.delete(key);
      else p.t = t;
    });
    return statsOnly;
  }

  // Team a player is on: their roster from Updates and roster syncs (off every roster after a transaction or sync
  // = free agent), otherwise the team they played for as a stats-only player,
  // otherwise the team they're head coach of, otherwise their latest staff promotion
  function currentTeam(name) {
    // Nova's roster first; someone it doesn't list (no linked Roblox account, an alt, not in the Discord yet)
    // keeps the team they played for in their latest game, so their stats never say N/A
    if(verifiedRoster){const p=verifiedIdentity(name);if(p)return TEAMS.find(t=>t.name===p.team)||null;const so=statsOnlyPlayers().get(String(name).toLowerCase());return so?so.t:null;}
    const key = name.toLowerCase();
    const slugOn = Object.keys(ROSTERS).find((s) => ROSTERS[s].has(key));
    if (slugOn) return TEAMS.find((t) => t.slug === slugOn);
    const so = statsOnlyPlayers().get(key);
    if (so) return so.t;
    if (placed.has(key)) return null;
    const staffSlug = Object.keys(STAFF).find((s) => STAFF[s].has(key));
    const staff = staffSlug && TEAMS.find((t) => t.slug === staffSlug && !t.disbanded);
    return TEAMS.find((t) => !t.disbanded && t.coach && t.coach.toLowerCase() === key) || staff || null;
  }

  const POS_ORDER = ["QB", "RB", "WR", "TE", "DE", "DB", "LB"];
  function positionsFor(name) {
    const set = new Set();
    const map = LEAGUE.stats.positions || {};
    const found = Object.keys(map).find((n) => n.toLowerCase() === name.toLowerCase());
    [].concat(found ? map[found] : []).forEach((p) => set.add(p.toUpperCase()));
    playerGames(name).forEach(({ lines }) => {
      if (lines.passing) set.add("QB");
      if (lines.rushing) set.add("RB");
      if (lines.receiving) set.add(positionOf(name, "receiving"));
      if (lines.defense) defensePositions(BOX_TOTALS.defense[name.toLowerCase()] || { ...lines.defense, player: name }).forEach((p) => set.add(p));
    });
    return POS_ORDER.filter((p) => set.has(p));
  }

  function teamSchedule(t) {
    return [...LEAGUE.schedule]
      .sort((a, b) => a.week - b.week)
      .flatMap((wk) => wk.games.filter((g) => g.teams.includes(t.name)).map((g) => ({ g, wk })));
  }

  // Standings order: win % first, then point differential (teams still tied keep their data.js order)
  const winPct = (t) => (t.w + t.l ? t.w / (t.w + t.l) : 0);
  const officialSeed = new Map(((LEAGUE.home || {}).playoffSeeds || []).map((name, i) => [name, i + 1]));
  const standingSort = (a, b) => {
    const sa = officialSeed.get(a.name) || 999, sb = officialSeed.get(b.name) || 999;
    if (sa !== sb) return sa - sb;
    return winPct(b) - winPct(a) || (b.pf - b.pa) - (a.pf - a.pa);
  };
  const gamesBehind = (lead, t) => ((lead.w - t.w) + (t.l - lead.l)) / 2;

  // "Baltimore Bluejays" -> ["Baltimore", "Bluejays"]; two-word nicknames stay together
  function splitTeamName(name) {
    const m = String(name).match(/^(.*?)\s+(Wolf Pack|Red Devils|Snow Hawks|\S+)$/i);
    return m ? [m[1], m[2]] : ["", String(name)];
  }
  // The team color that reads on the dark page (a very dark main color falls back to the second one, then cream)
  const hexLum = (c) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };
  function teamGlow(t) {
    return [t.color, t.color2].find((c) => /^#[0-9a-f]{6}$/i.test(c || "") && hexLum(c) > 0.22) || "#f4eacb";
  }
  const ago = (d, time) => {
    const days = Math.floor((Date.now() - new Date(`${d}T${time || "12:00"}:00`)) / 864e5);
    return days <= 0 ? "Today" : days === 1 ? "Yesterday" : days < 7 ? `${days} days ago` : days < 14 ? "1 week ago" : days < 60 ? `${Math.floor(days / 7)} weeks ago` : fmtDate(d);
  };

  // This team's stat lines added up from its own box scores: { passing: { key: totals }, ... }
  function teamBoxTotals(t) {
    const out = { passing: {}, rushing: {}, receiving: {}, defense: {} };
    teamSchedule(t).forEach(({ g }) => {
      if (!Array.isArray(g.score) || !g.box) return;
      const side = g.box[g.teams.indexOf(t.name)];
      Object.keys(out).forEach((k) => ((side && side[k]) || []).forEach((line) => {
        const key = line.player.toLowerCase();
        addLine((out[k][key] = out[k][key] || { player: line.player }), { ...line, gp: 1 });
      }));
    });
    // Stats fixed by hand (Admin -> Player Stats) win for a player who last played for this team
    Object.keys(out).forEach((k) => Object.keys(out[k]).forEach((key) => {
      const all = BOX_TOTALS[k][key];
      if (statEditFor(key) && all && all.team === t.name) out[k][key] = { ...all };
    }));
    return out;
  }

  const TEAM_TABS = [["overview", "Overview"], ["roster", "Roster"], ["schedule", "Schedule"], ["results", "Results"], ["standings", "Standings"], ["news", "News"]];
  const TEAM_LEADERS = [
    ["Pass YDS", "passing", "yds", "football"], ["Rec YDS", "receiving", "yds", "predict"], ["Pass TD", "passing", "td", "football"],
    ["Tackles", "defense", "tak", "teams"], ["INTs", "defense", "int", "shield"]
  ];

  // All-Time rows by stat tab, for a team's roster cards and career leaders: careerRow("QB", name)
  const careerRows = {};
  function careerRow(key, name) {
    if (!careerRows[key]) careerRows[key] = new Map(statRowsFor(allTimeCat(key), "alltime").map((r) => [r.player.toLowerCase(), r]));
    return careerRows[key].get(aliasName(name).toLowerCase());
  }
  // A player's main spots, the same ones their player page shows: what they've done most on offense, and their
  // best-ranked spot on defense. No career stats = the positions they're listed at.
  function mainSpots(name) {
    const vol = [["QB", "att"], ["RB", "att"], ["WR", "rec"], ["TE", "rec"]].map(([k, f]) => [k, (careerRow(k, name) || {})[f] || 0])
      .filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1])[0];
    const defKey = (allTimeRanks(name).find((r) => ["DE", "DB", "LB"].includes(r.key)) || {}).key;
    const d = defKey && careerRow(defKey, name);
    const spots = [vol && vol[0], d && (d.tak || 0) + (d.int || 0) + (d.sck || 0) + (d.pbu || 0) >= 5 ? defKey : ""].filter(Boolean);
    return spots.length ? spots : positionsFor(name);
  }

  function team(s, tab) {
    const t = TEAMS.find((x) => x.slug === s);
    if (!t) return notFound();
    tab = TEAM_TABS.some(([k]) => k === tab) ? tab : "overview";

    // Roster: signings from Updates and roster syncs, then stats-only players (played for this team, on no roster)
    const roster = new Map(ROSTERS[t.slug] || []);
    const offRoster = new Set();
    if(!verifiedRoster) statsOnlyPlayers().forEach((p, key) => {
      if (p.t === t && !roster.has(key)) { roster.set(key, p.name); offRoster.add(key); }
    });
    const players = [...roster.values()];
    const offRosterTag = (name) => offRoster.has(name.toLowerCase())
      ? ` <span class="pill pill-offroster" title="Played for ${esc(t.name)} but isn't on the official roster">Not on roster</span>` : "";
    // Admins only: players added by hand (the bot's roster syncs leave them be, so they're taken off here)
    const manualTag = (name) => getAdmin() && MANUAL.get(name.toLowerCase()) === t.slug
      ? ` <span class="pill pill-offroster" title="Added on Admin -> Players; the Discord bot's roster syncs don't remove them">Added on site</span>
         <button type="button" class="btn btn-ghost btn-sm" data-remove-manual="${esc(name)}">Remove</button>` : "";

    // Staff who are on the roster get a small tag there: FO, HC, AHC...
    const staffTag = (name) => {
      const st = (STAFF[t.slug] || new Map()).get(name.toLowerCase());
      if (!st) return "";
      const tag = { "franchise owner": "FO", "co-owner": "CO", "general manager": "GM", "head coach": "HC", "assistant head coach": "AHC",
        "offensive coordinator": "OC", "defensive coordinator": "DC", "assistant coach": "AC" }[String(st.role).toLowerCase()] || st.role;
      return ` <span class="pill pill-navy pill-staff" title="${esc(st.role)}">${esc(tag)}</span>`;
    };
    const staffAll = teamStaff(t);
    const owner = staffAll.find((u) => /owner/i.test(u.role) && !/co-?owner/i.test(u.role));

    const games = teamSchedule(t);
    const finals = games.filter(({ g }) => Array.isArray(g.score));
    const next = games.find(({ g }) => !Array.isArray(g.score));
    const side = (g) => g.teams.indexOf(t.name);
    const resultOf = (g) => { const i = side(g); return g.score[i] > g.score[1 - i] ? "W" : g.score[i] < g.score[1 - i] ? "L" : "T"; };
    const totals = teamBoxTotals(t);
    const news = FEED.filter((u) => u.team === t.name).reverse();
    const division = TEAMS.filter((x) => x.conference === t.conference && x.division === t.division).sort(standingSort);
    const conference = TEAMS.filter((x) => x.conference === t.conference).sort(standingSort);
    const anyPlayed = conference.some((x) => x.w + x.l);
    const [city, nick] = splitTeamName(t.name);
    const short = `${t.conference.replace(/ Conference$/, "")} ${t.division.replace(/ Division$/, "")}`;
    const glow = teamGlow(t);
    // The active tab: the team color (the brighter one when it's very dark), with dark or white text to match
    const tabFill = /^#[0-9a-f]{6}$/i.test(t.color || "") && hexLum(t.color) > 0.22 ? t.color : glow;
    const tabStyle = `--team:${tabFill};--team-ink:${hexLum(tabFill) > 0.6 ? "#0b1020" : "#fff"}`;

    const tiles = [
      ["Record", `${t.w}-${t.l}`, "scores"], ["Win %", pct(t), "stats"], ["PF / PA", `${t.pf} / ${t.pa}`, "swords"],
      ["Point Diff", diff(t), "trend"], ["Streak", t.streak && t.streak !== "-" ? t.streak : "&mdash;", "flame"],
      ["Conf. Rank", anyPlayed ? `#${conference.indexOf(t) + 1}` : "&mdash;", "awards"]
    ];
    const stadium = (LEAGUE.stadiums || {})[t.name]; // the picture behind the header (data.js stadiums)
    // Before the first game the record tiles are all blanks, so show what there is to know instead
    if (!finals.length) {
      const ranks = powerRankingOrder();
      tiles.splice(0, tiles.length, ["Record", `${t.w}-${t.l}`, "scores"],
        ["Power Rank", ranks.ranked && !t.disbanded ? `#${ranks.list.indexOf(t) + 1}` : "&mdash;", "trend"],
        ["Roster", `${players.length}`, "teams"]);
    }
    const posOf = (p) => positionsFor(p).join(" / ") || "&ndash;";
    const oppLink = (name) => {
      const o = TEAMS.find((x) => x.name === name);
      return o ? `<a class="plink" href="#/teams/${o.slug}">${esc(o.name)}</a>` : esc(name);
    };
    const panel = (title, note, body, cls = "") => `
      <div class="hx-panel tp-panel ${cls}">
        <div class="hx-head"><h2>${title}</h2>${note ? `<span class="tp-note">${note}</span>` : ""}</div>
        ${body}
      </div>`;
    const blank = (ic, title, text) => `<div class="tp-blank">${icon(ic)}${title ? `<strong>${title}</strong>` : ""}<span>${text}</span></div>`;

    const rosterRows = (list) => list.length
      ? `<div class="tp-rows">${list.map((p, i) => `
          <div class="tp-row"><span class="tp-num">${i + 1}</span><span class="tp-name">${playerLink(p)}${staffTag(p)}${offRosterTag(p)}${suspendedTag(p, true)}</span><span class="tp-pos">${posOf(p)}</span></div>`).join("")}</div>`
      : blank("teams", "", t.disbanded ? "Team disbanded. Everyone on this roster is a free agent now." : "Live roster not synchronized. Missing players do not mean an empty roster.");

    const nextGame = () => {
      if (!next) return blank("schedule", finals.length ? "Season complete" : "No games scheduled",
        finals.length ? "Every game on this team's schedule is final." : "This team's games will show up here<br>once the schedule is released.");
      const { g, wk } = next;
      const i = side(g);
      const opp = TEAMS.find((x) => x.name === g.teams[1 - i]) || { name: g.teams[1 - i] };
      const type = matchupType(t, opp.slug && opp);
      const block = (x) => `
        <a class="tp-next-team" ${x.slug ? `href="#/teams/${x.slug}"` : ""}>
          ${x.slug ? teamLogo(x, "xl") : anyTeamLogo(x.name, "xl")}
          <span class="tp-next-name">${esc(x.name)}</span>
          ${x.slug ? `<span class="muted small">${x.w}-${x.l}</span>` : ""}
        </a>`;
      return `
        <div class="tp-next-match">
          ${block(i === 0 ? t : opp)}<span class="tp-next-vs">vs</span>${block(i === 0 ? opp : t)}
        </div>
        <div class="tp-next-meta">${[`Week ${wk.week}`, esc(g.time || "Time TBD"), type.label].join(" &middot; ")}</div>`;
    };

    const resultRows = (list) => list.length
      ? `<div class="tp-rows">${list.map(({ g, wk }) => {
          const i = side(g);
          const res = resultOf(g);
          return `
            <a class="tp-res" href="#/teams/${t.slug}/results">
              <span class="tp-wl tp-wl--${res}">${res}</span>
              <span class="tp-res-opp">${i === 0 ? "vs" : "@"} ${anyTeamLogo(g.teams[1 - i])}<span>${esc(shortName(g.teams[1 - i]))}</span></span>
              <span class="tp-res-score">${g.score[i]}-${g.score[1 - i]}</span>
              <span class="muted small">W${wk.week}</span>
            </a>`;
        }).join("")}</div>`
      : blank("records", "", "No games played yet.<br>Results will appear here once the season begins.");

    const leaderRows = TEAM_LEADERS.map(([label, g, f, ic]) => {
      const best = Object.values(totals[g]).filter((r) => (r[f] || 0) > 0).sort((a, b) => b[f] - a[f] || a.player.localeCompare(b.player))[0];
      return `
        <div class="tp-lead">
          <span class="tp-lead-ico">${icon(ic)}</span>
          <span class="tp-lead-label">${label}${best ? `<span class="tp-lead-who">${playerLink(best.player)}</span>` : ""}</span>
          ${best ? `<span class="tp-lead-val">${best[f].toLocaleString()}</span>` : `<span class="tp-lead-none"><b>&mdash;</b><span class="muted small">No data yet</span></span>`}
        </div>`;
    }).join("");

    const standTable = (list, full) => `
      <div class="table-scroll">
        <table class="tp-table">
          <thead><tr><th>#</th><th class="team-col">Team</th><th>W</th><th>L</th><th>PCT</th>${full ? "<th>PF</th><th>PA</th><th>DIFF</th><th>STRK</th>" : ""}<th>GB</th></tr></thead>
          <tbody>${list.map((x, i) => `
            <tr class="${x === t ? "me" : ""}">
              <td>${i + 1}</td>
              <td class="team-col"><a class="team-cell" href="#/teams/${x.slug}">${teamLogo(x)}<span>${esc(x.name)}</span></a></td>
              <td>${x.w}</td><td>${x.l}</td><td>${pct(x)}</td>
              ${full ? `<td>${x.pf}</td><td>${x.pa}</td><td>${diff(x)}</td><td>${x.streak && x.streak !== "-" ? x.streak : "&ndash;"}</td>` : ""}
              <td>${i && gamesBehind(list[0], x) ? gamesBehind(list[0], x) : "&ndash;"}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>`;

    const newsLabel = (u) => (u.type === "disband" ? "Disbanded" : (UPDATE_TYPES[u.type] || { label: u.type }).label);
    const newsText = (u) => u.type === "disband" ? `The ${esc(t.name)} have disbanded`
      : u.type === "promotion" ? `${esc(aliasName(u.player))} promoted to ${esc(u.role || "staff")}`
      : `${esc(aliasName(u.player))} ${{ sign: "signs with", demand: "demands out of", release: "released by" }[u.type] || ""} the ${esc(nick)}`;
    const newsRows = (list) => list.length
      ? `<div class="tp-news">${list.map((u) => `
          <a class="tp-news-item" href="${u.player ? `#/players/${encodeURIComponent(aliasName(u.player))}` : `#/teams/${t.slug}/news`}">
            <span class="tp-news-thumb">${teamLogo(t)}</span>
            <span class="tp-news-body">
              <span class="tp-news-kicker tp-news-kicker--${u.type}">${newsLabel(u)}</span>
              <span class="tp-news-title">${newsText(u)}</span>
              <span class="muted small">${ago(u.date, u.time)}</span>
            </span>
          </a>`).join("")}</div>`
      : blank("updates", "", "Signings and roster moves will show up here.");

    // A player's line for this team this season, short: "12/15, 340 YDS, 4 TD · 3 TAK"
    const seasonLine = (p) => {
      const k = p.toLowerCase();
      const pass = totals.passing[k], rec = totals.receiving[k], rush = totals.rushing[k], def = totals.defense[k];
      return [
        pass && `${pass.comp || 0}/${pass.att || 0}, ${pass.yds || 0} pass yds, ${pass.td || 0} TD`,
        rec && `${rec.rec || 0} rec, ${rec.yds || 0} yds, ${rec.td || 0} TD`,
        rush && `${rush.yds || 0} rush yds${rush.pre ? `, ${rush.pre} PRE` : ""}`,
        def && [`${def.tak || 0} TAK`, def.sck && `${def.sck} SCK`, def.int && `${def.int} INT`, def.pbu && `${def.pbu} PBU`, def.yda != null && `${def.yda} YDA`].filter(Boolean).join(", ")
      ].filter(Boolean).join(" &middot; ");
    };
    const gp = (p) => Math.max(0, ...Object.values(totals).map((g) => (g[p.toLowerCase()] || {}).gp || 0));

    // Team totals for the Results tab
    const sum = (g, f) => Object.values(totals[g]).reduce((n, r) => n + (r[f] || 0), 0);
    const per = (n) => (finals.length ? (n / finals.length).toFixed(1) : "0.0");
    const teamStats = [
      ["Points / Game", per(finals.reduce((n, { g }) => n + g.score[side(g)], 0))],
      ["Allowed / Game", per(finals.reduce((n, { g }) => n + g.score[1 - side(g)], 0))],
      ["Pass YDS", sum("passing", "yds")], ["Pass TD", sum("passing", "td")], ["INT Thrown", sum("passing", "int")],
      ["Tackles", sum("defense", "tak")], ["Sacks", sum("defense", "sck")], ["Def INT", sum("defense", "int")],
      ["YDA", sum("defense", "yda")], ["TDA", sum("defense", "tda")]
    ];

    let body;
    if (tab === "roster") {
      body = `
        <div class="tp-split">
          ${panel("Roster", `${players.length} player${players.length === 1 ? "" : "s"}`, players.length ? `
            <div class="table-scroll">
              <table class="tp-table tp-table--roster">
                <thead><tr><th>#</th><th class="team-col">Player</th><th>Pos</th><th>GP</th><th class="team-col">Season ${LEAGUE.season}</th></tr></thead>
                <tbody>${players.map((p, i) => `
                  <tr><td>${i + 1}</td><td class="team-col"><strong>${playerLink(p)}</strong>${staffTag(p)}${offRosterTag(p)}${suspendedTag(p, true)}${manualTag(p)}</td><td>${posOf(p)}</td><td>${gp(p)}</td>
                    <td class="team-col muted small">${seasonLine(p) || "&ndash;"}</td></tr>`).join("")}
                </tbody>
              </table>
            </div>` : rosterRows([]))}
          ${panel("Staff", "", staffAll.length || t.coach ? `<div class="tp-rows">${[
            ...(t.coach && !staffAll.some((u) => u.player.toLowerCase() === t.coach.toLowerCase()) ? [{ role: "Head Coach", player: t.coach }] : []),
            ...staffAll].map((u) => `
              <div class="tp-row tp-row--staff"><span class="tp-name">${playerLink(u.player)}</span><span class="tp-pos">${esc(u.role)}</span></div>`).join("")}</div>`
            : blank("teams", "", "No staff listed yet."), "tp-panel--side")}
        </div>`;
    } else if (tab === "schedule") {
      body = panel("Schedule", `${games.length} game${games.length === 1 ? "" : "s"}`, games.length
        ? `<div class="tp-rows">${games.map(({ g, wk }) => {
            const i = side(g);
            const final = Array.isArray(g.score);
            const res = final ? resultOf(g) : "";
            return `
              <div class="list-row sched-row ${res ? `sched-row--${res}` : ""}">
                <span class="sched-res sched-res--${res || "none"}">${res || "&ndash;"}</span>
                <span class="sched-wk">W${wk.week}</span>
                <span class="sched-opp">${i === 0 ? "vs" : "@"} ${anyTeamLogo(g.teams[1 - i])} ${oppLink(g.teams[1 - i])}</span>
                <span class="sched-score">${final ? `${g.score[i]}-${g.score[1 - i]}` : `<span class="muted small">${esc(g.time || "Not played")}</span>`}</span>
              </div>`;
          }).join("")}</div>`
        : blank("schedule", "No games scheduled", "This team's games will show up here once the schedule is released."));
    } else if (tab === "results") {
      body = `
        ${panel("Team Stats", `Season ${LEAGUE.season}`, `<div class="tp-teamstats">${teamStats.map(([l, v]) => `<div><span class="eyebrow">${l}</span><span class="num">${typeof v === "number" ? v.toLocaleString() : v}</span></div>`).join("")}</div>`)}
        ${finals.length
          ? `<div class="game-grid tp-games">${finals.slice().reverse().map(({ g }) => gameCard(g)).join("")}</div>`
          : `<div class="tp-gap">${panel("Results", "", blank("records", "No games played yet", "Results will appear here once the season begins."))}</div>`}`;
    } else if (tab === "standings") {
      body = `
        <div class="tp-split tp-split--even">
          ${panel(esc(short), "Division", standTable(division, true))}
          ${panel(esc(t.conference), "Conference", standTable(conference, false))}
        </div>`;
    } else if (tab === "news") {
      const stories = newsStories().filter((s) => s.teams.some((x) => x.name === t.name)).slice(0, 8);
      body = (stories.length ? panel("In the news", `${stories.length} stor${stories.length === 1 ? "y" : "ies"}`, `<div class="nw-river nw-river--team">${stories.map(newsRow).join("")}</div>`) : "")
        + panel("Team News", `${news.length} update${news.length === 1 ? "" : "s"}`, news.length
        ? `<div class="update-list tp-pad">${news.map((u) => updateRow(u)).join("")}</div>`
        : blank("updates", "", "Signings and roster moves will show up here."));
    } else {
      // Roster cards: coaches first, then by position
      const staffRank = (p) => { const r = ((STAFF[t.slug] || new Map()).get(p.toLowerCase()) || {}).role || ""; return /^head coach/i.test(r) ? 0 : r ? 1 : 2; };
      const spots = new Map(players.map((p) => [p, mainSpots(p)]));
      const posRank = (p) => { const i = POS_ORDER.indexOf(spots.get(p)[0]); return i < 0 ? 99 : i; };
      const cards = [...players].sort((x, y) => staffRank(x) - staffRank(y) || posRank(x) - posRank(y) || x.localeCompare(y, undefined, { sensitivity: "base" }));
      const rosterCards = players.length ? `<div class="rc-grid" style="--rc:${/^#[0-9a-f]{6}$/i.test(t.color || "") ? t.color : "#2f3f96"}">${cards.map((p) => `
        <div class="rc">
          <div class="rc-top">${t.logo ? `<img class="rc-ghost" src="${t.logo}${LEAGUE.logoVersion ? `?v=${LEAGUE.logoVersion}` : ""}" alt="">` : ""}${playerArt(p)}</div>
          <div class="rc-body">
            <div class="rc-name" title="${esc(p)}">${playerLink(p)}</div>
            <div class="rc-meta"><span>${spots.get(p).join(" / ") || "&nbsp;"}</span></div>
          </div>
          <div class="rc-tags">${staffTag(p)}${offRosterTag(p)}${suspendedTag(p, true)}</div>
        </div>`).join("")}</div>` : rosterRows([]);

      // Leaders: this season's once there are stats, until then the roster's career bests
      const haveStats = TEAM_LEADERS.some(([, g, f]) => Object.values(totals[g]).some((r) => (r[f] || 0) > 0));
      const careerKeys = { passing: ["QB"], receiving: ["WR", "TE"], defense: ["DB", "LB", "DE"] };
      const leaders = TEAM_LEADERS.map(([label, g, f]) => {
        const list = haveStats ? Object.values(totals[g]).map((r) => [r.player, r[f] || 0])
          : players.map((p) => [p, Math.max(0, ...careerKeys[g].map((k) => (careerRow(k, p) || {})[f] || 0))]);
        const best = list.filter((x) => x[1] > 0).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]))[0];
        return best && `<div class="ld"><span class="ld-label">${label}</span><span class="ld-num">${best[1].toLocaleString()}</span><span class="ld-who">${playerLink(best[0])}</span></div>`;
      }).filter(Boolean);

      const standList = `<div class="st-list">${division.map((x, i) => `
        <a class="st-row ${x === t ? "me" : ""}" href="#/teams/${x.slug}"><span class="st-n">${i + 1}</span>${teamLogo(x)}<span class="st-name">${esc(x.name)}</span><span class="st-rec">${x.w}-${x.l}</span></a>`).join("")}</div>`;
      const newsList = news.length ? `<div class="nw-list">${news.slice(0, 5).map((u) => `
        <a class="nw-row" href="${u.player ? `#/players/${encodeURIComponent(aliasName(u.player))}` : `#/teams/${t.slug}/news`}">
          <span class="nw-kind nw-kind--${u.type}">${newsLabel(u)}</span><span class="nw-text">${newsText(u)}</span><span class="nw-when">${ago(u.date, u.time)}</span>
        </a>`).join("")}</div>` : blank("updates", "", "Signings and roster moves will show up here.");

      body = `
        <div class="ov">
          <div class="ov-main">
            ${panel("Roster", `${players.length} player${players.length === 1 ? "" : "s"}`, rosterCards)}
            ${leaders.length ? panel("Team Leaders", haveStats ? `Season ${LEAGUE.season}` : "Career, this roster", `<div class="ld-grid">${leaders.join("")}</div>`) : ""}
            ${finals.length ? panel("Recent Results", "Last 5 games", resultRows(finals.slice(-5).reverse())) : ""}
          </div>
          <div class="ov-side">
            ${panel("Next Game", next ? (finals.length ? `Week ${next.wk.week}` : "Season opener") : "", next ? nextGame() : `<div class="ov-nogame">${icon("schedule")}<span>${finals.length ? "Season complete. Every game on the schedule is final." : "No games yet. They'll show up here once the schedule is out."}</span></div>`, next ? "tp-next" : "")}
            ${panel("Standings", esc(short), standList)}
            <div class="hx-panel tp-panel">${panelHead("Team News", news.length > 5 ? `#/teams/${t.slug}/news` : "", "View All")}${newsList}</div>
          </div>
        </div>`;
    }

    return `
      <div class="wrap team-page" style="--glow:${glow};${tabStyle}">
        <a href="#/teams" class="link back">&larr; All Teams</a>
        <div class="tp-hero ${stadium ? "tp-hero--photo" : ""}"${stadium ? ` style="--glow:${[t.color, t.color2].find((c) => /^#[0-9a-f]{6}$/i.test(c || "") && hexLum(c) > 0.3) || "#f4eacb"}"` : ""}>
          ${stadium ? `<img class="tp-photo" src="${stadium}${LEAGUE.logoVersion ? `?v=${LEAGUE.logoVersion}` : ""}" alt="">` : ""}
          ${t.logo && !stadium ? `<img class="tp-ghost" src="${t.logo}${LEAGUE.logoVersion ? `?v=${LEAGUE.logoVersion}` : ""}" alt="">` : ""}
          <div class="tp-hero-main">
            ${teamLogo(t, "tp-logo")}
            <div class="tp-hero-text">
              ${city ? `<div class="tp-city">${esc(city)}</div>` : ""}
              <h1 class="tp-title">${city ? `${esc(city)} ` : ""}<span>${esc(nick)}</span>${disbandedTag(t)}</h1>
              <p class="tp-sub">${esc(short)}</p>
              ${t.disbanded
                ? `<p class="tp-staff">Disbanded ${fmtDate(t.disbanded.date)}. Their players are now free agents.</p>`
                : `<p class="tp-staff">${[owner && `Franchise Owner ${playerLink(owner.player, "link-strong")}`, t.coach && `Head Coach${t.coaches.length > 1 ? "es" : ""} ${t.coaches.map((c) => playerLink(c, "link-strong")).join(" &amp; ")}`].filter(Boolean).join(" &middot; ")}</p>`}
            </div>
          </div>
          <div class="tp-tiles tp-tiles--fit">
            ${tiles.map(([label, v, ic]) => `
              <div class="tp-tile"><span class="tp-tile-ico">${icon(ic)}</span><span><span class="tp-tile-label">${label}</span><span class="tp-tile-num">${v}</span></span></div>`).join("")}
          </div>
        </div>
        <nav class="tp-tabs" aria-label="${esc(t.name)}">
          ${TEAM_TABS.map(([k, label]) => `<a class="tp-tab ${k === tab ? "on" : ""}" href="#/teams/${t.slug}${k === "overview" ? "" : `/${k}`}" ${k === tab ? 'aria-current="page"' : ""}>${label}</a>`).join("")}
        </nav>
        ${body}
      </div>`;
  }

  const PLAYER_CARDS = [
    ["passing", "Passing", [["GP", "gp"], ["CMP", "comp"], ["ATT", "att"], ["YDS", "yds"], ["TD", "td"], ["INT", "int"]]],
    ["rushing", "Rushing", [["GP", "gp"], ["ATT", "att"], ["YDS", "yds"], ["TD", "td"], ["FUM", "fum"], ["PRE", "pre"]]],
    ["receiving", "Receiving", [["GP", "gp"], ["TGT", "tgt"], ["REC", "rec"], ["YDS", "yds"], ["TD", "td"], ["DROP", "drop"]]],
    ["defense", "Defense", [["GP", "gp"], ["TAK", "tak"], ["TFL", "tfl"], ["SCK", "sck"], ["SAF", "saf"], ["INT", "int"], ["PBU", "pbu"], ["TD", "td"], ["YDA", "yda"], ["TDA", "tda"]]]
  ];

  // Where a player ranks in each All-Time stat tab (same order as the Stats page), best ranks first
  // Where a player ranks in each stat tab ("alltime" or this "season"), best ranks first
  const rankOrder = {};
  function statRanks(name, scope) {
    if (!rankOrder[scope]) {
      rankOrder[scope] = LEAGUE.stats.categories.map((c) => {
        const cat = scope === "alltime" ? allTimeCat(c.key) : c;
        const rows = statRowsFor(cat, scope)
          .filter((r) => scope === "alltime" || (r[cat.sort] || 0) > 0) // this season: only players with that stat
          .sort((a, b) => (b[cat.sort] || 0) - (a[cat.sort] || 0) || a.player.localeCompare(b.player));
        return { key: c.key, of: rows.length, rank: new Map(rows.map((r, i) => [r.player.toLowerCase(), i + 1])) };
      });
    }
    const key = aliasName(name).toLowerCase();
    return rankOrder[scope].filter((c) => c.rank.has(key)).map((c) => ({ key: c.key, rank: c.rank.get(key), of: c.of }))
      .sort((a, b) => a.rank - b.rank);
  }
  const allTimeRanks = (name) => statRanks(name, "alltime");

  // Awards a player won, straight from the Awards page history: { code: [seasons...] }
  const AWARD_TO_LEGACY = { EOTY: "EXEOTY" }; // same award, different code in the legacy list
  function awardWins(name) {
    const key = aliasName(name).toLowerCase();
    const wins = {};
    Object.entries(LEAGUE.awardWinners || {}).forEach(([season, list]) =>
      Object.entries(list).forEach(([code, v]) => {
        const names = Array.isArray(v) ? v : typeof v === "string" ? [v] : v && v.player ? [v.player] : [];
        names.forEach((n) => {
          if (n === "N/A" || aliasName(n).toLowerCase() !== key) return;
          const c = AWARD_TO_LEGACY[code] || code;
          (wins[c] = wins[c] || []).push(Number(season));
        });
      })
    );
    return wins;
  }

  // Legacy-list honors and Awards-page wins together; when both count an award, the higher count is used
  function playerHonors(name, leg) {
    const wins = { ...awardWins(name), ...allFlagSeasons(name) };
    const byCode = new Map((leg ? leg.honors.filter((h) => h.n > 0) : []).map((h) => [h.code, { code: h.code, n: h.n }]));
    Object.entries(wins).forEach(([code, seasons]) => {
      const cur = byCode.get(code) || { code, n: 0 };
      byCode.set(code, { code, n: Math.max(cur.n, seasons.length), seasons });
    });
    const order = [...LEAGUE.legacy.points.flatMap((g) => g.codes), ...LEAGUE.awards.map((a) => a.code)];
    const rank = (c) => (order.includes(c) ? order.indexOf(c) : order.length);
    return [...byCode.values()].sort((a, b) => rank(a.code) - rank(b.code));
  }

  // Roblox headshots for player profiles come from the Worker (Roblox doesn't let other sites call its API; see
  // avatars in worker/src/index.js). Each answer is kept in this browser for a day so a profile doesn't ask again.
  const AVATAR_STORE = "uffBusts";
  const AVATAR_KEEP_MS = 24 * 3600 * 1000;
  const avatarCache = (() => { try { return JSON.parse(localStorage.getItem(AVATAR_STORE)) || {}; } catch (e) { return {}; } })();
  const avatarKnown = (name) => {
    const e = avatarCache[String(name).toLowerCase()];
    return e && Date.now() - e.at < AVATAR_KEEP_MS ? e : null;
  };
  // The profile picture: their Roblox headshot (the team logo sits beside their name). No avatar (yet) = the UFF
  // logo. Until the avatar is known it's marked data-avatar, and fillAvatars() swaps it in once the Worker answers.
  function playerArt(shown) {
    const name = verifiedNames.has(String(shown).toLowerCase()) ? verifiedNames.get(String(shown).toLowerCase()).name : (LEAGUE.robloxNames || {})[shown] || shown; // their Roblox account, for the picture
    const known = avatarKnown(name);
    if (known && known.url) {
      return `<div class="player-art has-avatar"><img class="player-avatar" src="${esc(known.url)}" alt="${esc(name)}'s Roblox avatar"></div>`;
    }
    const wait = known ? "" : ` data-avatar="${esc(name)}"`;
    return `<div class="player-art"${wait}><img class="team-logo xl" src="logo.png" alt=""></div>`;
  }
  // The Worker looks each new Roblox name up once (a minute or so for a big batch) and says which are still
  // "pending": those are asked for again a little later, once per page
  let avatarRetry = 0, avatarRetryPage = "";
  async function fillAvatars() {
    const spots = [...document.querySelectorAll("#app [data-avatar], .uffx-pop [data-avatar]")];
    const ask = [...new Set(spots.map((el) => el.dataset.avatar.toLowerCase()))].filter((n) => !avatarKnown(n));
    if (!ask.length) return;
    let pending = 0;
    for (let i = 0; i < ask.length; i += 25) {
      try {
        const res = await fetch(`https://uff.badermousq.workers.dev/avatars?names=${encodeURIComponent(ask.slice(i, i + 25).join(","))}`);
        const body = res.ok ? await res.json() : {};
        // A name the Worker leaves out has no picture yet, so it's asked again next time
        Object.entries(body.avatars || {}).forEach(([n, url]) => { avatarCache[n] = { url, at: Date.now() }; });
        pending += (body.pending || []).length;
      } catch (e) {}
    }
    try { localStorage.setItem(AVATAR_STORE, JSON.stringify(avatarCache)); } catch (e) {}
    spots.forEach((el) => {
      const e = avatarKnown(el.dataset.avatar);
      if (e && e.url && el.isConnected) el.outerHTML = playerArt(el.dataset.avatar); // (the Roblox name; playerArt keeps it)
    });
    const page = location.hash;
    if (pending && avatarRetryPage !== page) {
      avatarRetryPage = page;
      clearTimeout(avatarRetry);
      avatarRetry = setTimeout(() => { if (location.hash === page) fillAvatars(); }, 45000);
    }
  }
  let statAvatarObserver;
  function observeStatAvatars() {
    if (statAvatarObserver) statAvatarObserver.disconnect();
    if (!("IntersectionObserver" in window)) return;
    let queue = new Set(), timer;
    statAvatarObserver = new IntersectionObserver(entries=>{
      for (const e of entries) if(e.isIntersecting){queue.add(e.target);statAvatarObserver.unobserve(e.target);}
      clearTimeout(timer);
      timer=setTimeout(async()=>{
        const spots=[...queue].filter(x=>x.isConnected);queue.clear();
        const names=[...new Set(spots.map(x=>x.dataset.avatar.toLowerCase()))].filter(n=>!avatarKnown(n));
        let pending=0;
        for(let i=0;i<names.length;i+=25){
          try{
            const res=await fetch(`https://uff.badermousq.workers.dev/avatars?names=${encodeURIComponent(names.slice(i,i+25).join(","))}`);
            const body=res.ok?await res.json():{};
            Object.entries(body.avatars||{}).forEach(([n,url])=>{avatarCache[n]={url,at:Date.now()};});
            pending+=(body.pending||[]).length;
          }catch(e){}
        }
        for(const el of spots){const found=avatarKnown(el.dataset.avatar);if(found&&found.url&&el.isConnected)el.outerHTML=playerArt(el.dataset.avatar);}
        try{localStorage.setItem(AVATAR_STORE,JSON.stringify(avatarCache));}catch(e){}
        // Names the Worker is still looking up: check the ones still on screen again in a bit
        if(pending){const page=location.hash;setTimeout(()=>{if(location.hash===page)document.querySelectorAll("#statsList [data-avatar]").forEach(el=>statAvatarObserver&&statAvatarObserver.observe(el));},45000);}
      },100);
    },{rootMargin:"200px"});
    document.querySelectorAll("#statsList [data-avatar]").forEach(el=>statAvatarObserver.observe(el));
  }
  // An avatar that won't load (or a team logo file that's missing) drops out instead of showing a broken picture
  document.addEventListener("error", (e) => {
    const img = e.target, art = img.closest && img.closest(".player-art.has-avatar");
    if (!art) return;
    if (img.classList.contains("player-avatar")) {
      art.classList.remove("has-avatar");
      if (!art.querySelector(".team-logo")) art.insertAdjacentHTML("beforeend", `<img class="team-logo xl" src="logo.png" alt="">`);
    }
    img.remove();
  }, true);

  // ---- Player page header (NFL.com-style): avatar on a slanted team panel, name, info column, career stats card ----
  const POS_FULL = { QB: "Quarterback", RB: "Running Back", WR: "Wide Receiver", TE: "Tight End", DE: "Defensive End", LB: "Linebacker", DB: "Defensive Back" };
  // The career card's four numbers for a stat tab; [label, field or fn, ranked?]
  const HERO_STATS = {
    QB: [["CMP", "comp", 1], ["YDS", "yds", 1], ["TD", "td", 1], ["CMP%", (r) => (r.att ? ((r.comp / r.att) * 100).toFixed(1) : "0.0")]],
    RB: [["ATT", "att", 1], ["YDS", "yds", 1], ["TD", "td", 1], ["YPC", (r) => (r.att ? (r.yds / r.att).toFixed(2) : "0.00")]],
    WR: [["REC", "rec", 1], ["YDS", "yds", 1], ["TD", "td", 1], ["AVG", (r) => (r.rec ? (r.yds / r.rec).toFixed(2) : "0.00")]],
    TE: [["REC", "rec", 1], ["YDS", "yds", 1], ["TD", "td", 1], ["AVG", (r) => (r.rec ? (r.yds / r.rec).toFixed(2) : "0.00")]],
    Tackles: [["TAK", "tak", 1], ["TFL", "tfl", 1], ["SCK", "sck", 1], ["INT", "int", 1]],
    LB: [["TAK", "tak", 1], ["TFL", "tfl", 1], ["SCK", "sck", 1], ["INT", "int", 1]],
    DE: [["SCK", "sck", 1], ["TFL", "tfl", 1], ["TAK", "tak", 1], ["SAF", "saf", 1]],
    DB: [["INT", "int", 1], ["PBU", "pbu", 1], ["TAK", "tak", 1]]
  };
  // Short codes for past teams (current teams use their own code)
  const PAST_CODES = { "Virginia Venom": "VV", "Vicksburg Vortex": "VIC", "Savannah Raiders": "SAV", "New York Dragons": "NY", "Laredo Longhorns": "LAR",
    "Sinaloa Red Devils": "SIN", "Salem Snowhawks": "SAL", "Saskatoon Stampede": "SAS",
    // Season 7 teams that aren't in Season 8
    "Pittsburg Sentinels": "PIT", "Seattle Skyclaws": "SEA", "Havana Toroccoros": "HAV", "Toronto Maples": "TOR", "New Orleans Raiders": "NO",
    "Detroit Dynasty": "DET", "Sarnia City Broncos": "SCB", "San Francisco Miners": "SF", "Vienna Angels": "VIE", "Olympia Owls": "OLY",
    "Novasota Wolf Pack": "NWP", "Long Beach Pirates": "LBP", "Costa Rica Pumas": "CR", "Rose City Reapers": "RCR", "Plymouth Huskies": "PLY",
    "Shiroishi Samurai": "SHI", "Columbus Colts": "CLB" };
  const ordinal = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
  // A career card for each side of the ball they play. Offense: the job they do most (pass attempts, carries or
  // catches), not their best rank (65 carries can rank #1). Defense: the DE/DB/LB tab they rank best in.
  function heroCareer(name) {
    const me = (key) => {
      const rows = statRowsFor(allTimeCat(key), "alltime");
      return { key, rows, row: rows.find((r) => r.player.toLowerCase() === aliasName(name).toLowerCase()) };
    };
    const card = ({ key, rows, row }) => ({ key, stats: HERO_STATS[key].map(([label, f, ranked]) => {
      const v = typeof f === "function" ? f(row) : row[f] || 0;
      const rank = ranked && v > 0 ? rows.filter((r) => (r[f] || 0) > v).length + 1 : 0;
      return { label, v: typeof v === "number" ? v.toLocaleString() : v, rank };
    }) });
    const volume = { QB: (r) => r.att || 0, RB: (r) => r.att || 0, WR: (r) => r.rec || 0, TE: (r) => r.rec || 0 };
    const off = Object.keys(volume).map(me).filter((x) => x.row && volume[x.key](x.row) > 0)
      .sort((x, y) => volume[y.key](y.row) - volume[x.key](x.row))[0];
    const defKey = (allTimeRanks(name).find((r) => ["DE", "DB", "LB"].includes(r.key)) || {}).key;
    const def = defKey && me(defKey);
    const d = def && def.row;
    return [off, d && (d.tak || 0) + (d.int || 0) + (d.sck || 0) + (d.pbu || 0) >= 5 ? def : null].filter(Boolean).map(card);
  }
  function playerHero(name, t, pos, leg, honorCount, shownName=name) {
    // The small line over the name: their Legacy (old) name, else their Discord display name, when it's different
    const person = (SAVED.people || []).find((p) => p.name && p.name.toLowerCase() === name.toLowerCase());
    const display = person && person.discord ? String(person.discord).replace(/\s*\(@[^)]*\)\s*/, "").replace(/®/g, "").replace(/^@/, "").trim() : "";
    const nick = [leg && leg.name, display].find((n) => n && n.toLowerCase() !== name.toLowerCase()) || "";
    const susp = suspendedTag(name);
    const status = susp ? ["Suspended", "bad"] : t ? [verifiedRoster ? "Roster verified" : "Roster unverified", verifiedRoster ? "ok" : "off"] : ["Roster unverified", "off"];
    const careers = heroCareer(name);
    // Team Halls of Fame they're in (Admin -> Team Hall of Fame, else data.js teamHof): [[team, positions], ...]
    const me = aliasName(name).toLowerCase();
    const teamHofs = Object.entries(teamHofMap()).flatMap(([team, list]) =>
      Object.entries(list).filter(([p]) => aliasName(p).toLowerCase() === me).map(([, pos]) => [team, pos]));
    const color = (t && t.color) || "#2b5cd6";
    // Their main positions: the ones their career cards are for ("Quarterback / Linebacker"), else their first
    const mains = careers.map((c) => c.key);
    if (!mains.length && pos.length) mains.push(pos[0]);
    // Class and Legacy follow the Legacy page's board (Nova bot + Admin -> Legacy Editor), else the website archive
    const bd = legacyBoardEntry(shownName) || (shownName !== name && legacyBoardEntry(name));
    const info = [
      ["Class", bd ? esc(bd.className) : leg && leg.hof ? "Hall of Fame" : leg && leg.tier ? leg.tier.name : "&mdash;"],
      ["Legacy", bd ? `<a class="plink" href="#/legacy">#${bd.rank} &middot; ${bd.score} pts</a>` : leg ? `<a class="plink" href="#/legacy">#${leg.rank} &middot; ${leg.score} pts</a>` : "&mdash;"],
      ["Honors", honorCount ? `${honorCount}` : "None yet"],
      ...(teamHofs.length ? [["Team HOF", `<span class="ph-hof">${teamHofs.map(([team, p]) => {
        const now = teamByName(team);
        const logo = teamHofLogo(team);
        const code = now ? now.code : PAST_CODES[team] || team.split(/\s+/).map((w) => w[0]).join("").toUpperCase();
        const inner = `${logo ? `<img src="${esc(logo)}" alt="" onerror="this.remove()">` : ""}${esc(code)}`;
        const tip = `${esc(team)} Hall of Fame${p ? ` (${esc(p)})` : ""}`;
        return now ? `<a class="ph-hof-team" href="#/teams/${now.slug}" title="${tip}">${inner}</a>` : `<span class="ph-hof-team" title="${tip}">${inner}</span>`;
      }).join("")}</span>`]] : []),
      ["Status", `<span class="ph-dot ph-dot--${status[1]}"></span>${status[0]}`]
    ];
    return `
      <div class="ph" style="--ph-team:${esc(color)}">
        <div class="ph-art">
          ${t && t.logo ? `<img class="ph-mark" src="${esc(t.logo)}" alt="">` : ""}
          ${playerArt(shownName)}
        </div>
        <div class="ph-id">
          ${nick ? `<div class="ph-nick">${esc(nick)}</div>` : ""}
          <h1 class="ph-name${shownName.length > 16 ? " ph-name--xl" : shownName.length > 10 ? " ph-name--long" : ""}">${esc(shownName)}</h1>
          <div class="ph-team">
            ${t ? `<a href="#/teams/${t.slug}">${teamLogo(t)}<span>${esc(t.name)}</span></a>` : `<span>Team not synchronized</span>`}
            ${mains.length ? `<span class="ph-sep">&bull;</span><span title="${esc(pos.join(", "))}">${mains.map((p) => POS_FULL[p] || p).join(" / ")}</span>` : ""}
          </div>
          <div class="ph-actions">
            ${bd || leg ? `<a class="ph-btn" href="#/legacy">${icon("legacy")}Legacy #${(bd || leg).rank}</a>` : ""}
            ${leg && leg.hof ? hofBadge : leg && leg.tier ? tierBadge(leg.tier) : ""}
            ${susp}
          </div>
        </div>
        <dl class="ph-info">
          ${info.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}
        </dl>
        ${careers.length ? `
        <div class="ph-cards">
          ${careers.map((c) => `
          <div class="ph-card">
            <div class="ph-card-head">${leg && leg.hof ? "Hall of Fame " : ""}Career Stats <span>&middot; ${esc(c.key)}</span></div>
            <div class="ph-card-body">
              ${c.stats.map((s) => `
                <div class="ph-stat">
                  <span class="ph-stat-k">${s.label}</span>
                  <span class="ph-stat-v">${s.v}</span>
                  <span class="ph-stat-r">${s.rank ? ordinal(s.rank) : "&nbsp;"}</span>
                </div>`).join("")}
            </div>
          </div>`).join("")}
        </div>` : ""}
      </div>`;
  }

  function player(enc, seasonPart) {
    const requested=decodeURIComponent(enc);
    const archiveOnly=seasonPart==="archive";
    const identity=archiveOnly?null:verifiedIdentity(requested);
    const canonical=identity?String(rawAlias(identity.name)).toLowerCase():null;
    const ambiguous=identity&&(verifiedCanonical.get(canonical)||[]).length>1;
    if(ambiguous){
      const t=TEAMS.find(t=>t.name===identity.team);
      return `<div class="wrap player-page">${pageHead(identity.name,"Verified Season VIII roster profile")}${rosterStatus()}<div class="card roster-identity-card">${playerArt(identity.name)}<div><a href="#/teams/${t.slug}">${teamLogo(t,"md")} <strong>${esc(t.name)}</strong></a><p>Historical username mappings overlap with another verified account. Career stats and awards need identity review before they can be attached here.</p><a class="btn btn-ghost" href="#/players/${encodeURIComponent(aliasName(identity.name))}/archive">View existing archive record</a></div></div></div>`;
    }
    const raw = aliasName(identity?identity.name:requested);
    const key = raw.toLowerCase();
    // Seasons to pick from: this one, plus each archived season they played in (#/players/<name>/s7)
    const pastPlayed = Object.keys(LEAGUE.pastSeasons || {}).map(Number).filter((s) => playerGames(raw, s).length || seasonEditFor(raw, s));
    const seasons = [LEAGUE.season, ...pastPlayed.sort((a, b) => b - a)];
    const picked = Number(String(seasonPart || "").replace(/^s/i, ""));
    const season = seasons.includes(picked) ? picked : LEAGUE.season;
    const games = playerGames(raw, season);
    const legacyAll = computeLegacy();
    // A legacy entry can still be under an old name (data.js renames point it at this player)
    const leg = legacyAll.find((p) => p.name.toLowerCase() === key) || legacyAll.find((p) => aliasName(p.name).toLowerCase() === key);
    const rosterName = Object.values(ROSTERS).map((r) => r.get(key)).find(Boolean);
    // An old Legacy name ("day") shows as the account it belongs to now (nichelarpers)
    const name = rosterName || (leg && aliasName(leg.name)) || (games[0] && Object.values(games[0].lines)[0].player) || raw;
    const t = archiveOnly ? null : currentTeam(identity?identity.name:name);
    const shownName=identity?identity.name:name;
    const pos = positionsFor(name);

    const totals = {};
    // GP per card = games with a line in that category, like the Stats tables
    games.forEach(({ lines }) => Object.entries(lines).forEach(([k, l]) => addLine((totals[k] = totals[k] || {}), { ...l, gp: 1 })));
    // Hand-edited stats (Admin -> Player Stats) win over the box scores
    const edit = seasonEditFor(name, season);
    if (edit) {
      Object.keys(BOX).forEach((k) => { if (edit[k]) totals[k] = { ...edit[k], gp: edit.gp != null ? edit.gp : (totals[k] && totals[k].gp) || 0 }; });
    }

    const honors = playerHonors(name, leg);
    const honorCount = honors.reduce((n, h) => n + h.n, 0) + (leg && leg.hof ? 1 : 0);

    // This season's rank in each counting stat (everyone with that box score section), shown under the number
    const RANKED = { passing: ["comp", "att", "yds", "td"], rushing: ["att", "yds", "td"], receiving: ["tgt", "rec", "yds", "td"],
      defense: ["tak", "tfl", "sck", "saf", "int", "pbu", "td"] };
    const seasonRank = (k, f, v) => {
      if (!(RANKED[k] || []).includes(f) || !(v > 0)) return 0;
      return Object.values(seasonTotals(season)[k] || {}).filter((r) => aliasName(r.player).toLowerCase() !== aliasName(name).toLowerCase() && (r[f] || 0) > v).length + 1;
    };
    // Only the sides of the ball they played, most games first
    const cards = PLAYER_CARDS.filter(([k, , cols]) => totals[k] && totals[k].gp && cols.some(([, f]) => f !== "gp" && totals[k][f])).sort((a, b) => totals[b[0]].gp - totals[a[0]].gp);

    return `
      <div class="wrap player-page" style="--ph-team:${esc((t && t.color) || "#2b5cd6")}">
        <a href="javascript:history.back()" class="link back">&larr; Back</a>
        ${playerHero(name, t, pos, leg, honorCount, shownName)}
        ${archiveOnly?`<p class="muted small">Historical archive record — current identity requires review.</p>`:""}
        <div class="ph-ranks">
          <div>
            ${(() => {
              // Once this season has stats, its ranks go on top and both rows shrink to fit
              const season = statRanks(name, "season").slice(0, 4);
              const all = allTimeRanks(name).filter((r) => r.rank <= 50).slice(0, season.length ? 3 : 5); // only ranks worth showing off
              const row = (label, scope, ranks, topCut, of) => `
                <div class="alltime-ranks">
                  <span class="eyebrow rank-label">${label}</span>
                  ${ranks.map((r) => `<a class="rank-pill ${r.rank <= topCut ? "top" : ""}" href="#/stats/${scope}/${r.key}" title="#${r.rank} of ${r.of} in ${of} ${r.key}">${r.key} <b>#${r.rank}</b></a>`).join("")}
                </div>`;
              return season.length || all.length ? `
                <div class="rank-rows ${season.length ? "compact" : ""}">
                  ${season.length ? row(`S${LEAGUE.season}`, "season", season, 3, `Season ${LEAGUE.season}`) : ""}
                  ${all.length ? row("All-Time", "alltime", all, 10, "All-Time") : ""}
                </div>` : "";
            })()}
          </div>
        </div>

        <div class="season-row">
          <span class="muted">Season:</span>
          <select class="select" aria-label="Season" data-season-pick="1">${seasons.map((s) => `<option value="#/players/${encodeURIComponent(shownName)}${archiveOnly ? "/archive" : s === LEAGUE.season ? "" : `/s${s}`}" ${s === season ? "selected" : ""}>Season ${s}</option>`).join("")}</select>
        </div>

        <div class="player-cards">
          ${cards.length ? cards.map(([k, label, cols]) => `
            <div class="ps-card">
              <div class="ps-head"><span>${label}</span><span class="ps-gp">${totals[k].gp} GP</span></div>
              <div class="ps-body">
                ${cols.filter(([, f]) => f !== "gp").map(([h, f]) => {
                  const v = totals[k][f] || 0;
                  const r = seasonRank(k, f, v);
                  return `<div class="ph-stat"><span class="ph-stat-k">${h}</span><span class="ph-stat-v">${typeof v === "number" ? v.toLocaleString() : v}</span><span class="ph-stat-r">${r ? ordinal(r) : "&nbsp;"}</span></div>`;
                }).join("")}
              </div>
            </div>`).join("") : `<p class="muted">No Season ${season} stats yet.</p>`}
        </div>

        <div class="card player-section">
          <div class="table-title player-section-head">${icon("schedule", "sm")}Per-Game Stat Log<span class="muted small">${games.length} game${games.length === 1 ? "" : "s"}</span></div>
          <div class="player-section-body">
            ${games.length ? games.map(({ g, wk, i, lines }) => {
              const opp = g.teams[1 - i];
              const res = g.score[i] > g.score[1 - i] ? "W" : g.score[i] < g.score[1 - i] ? "L" : "T";
              const chips = Object.entries(lines).map(([k, l]) => {
                const shown = BOX[k].cols
                  .map(([h, f]) => [h, typeof f === "function" ? f(l) : l[f]])
                  .filter(([, v]) => v != null && v !== 0 && v !== "0" && v !== "0.0" && v !== "0.00");
                // A section with nothing in it ("Rushing" with no carries) is left out
                return shown.length ? `<span class="log-group">${BOX[k].label}</span>` + shown.map(([h, v]) => `<span class="honor">${h} ${v}</span>`).join("") : "";
              });
              const ot = teamByName(opp);
              return `
                <div class="log-row">
                  <span class="log-wk"><span>WK</span>${wk.week}</span>
                  <div class="log-main">
                    <div class="log-top">
                      <span class="log-at">${i === 0 ? "vs" : "@"}</span>
                      ${ot ? `<a class="log-opp" href="#/teams/${ot.slug}">${teamLogo(ot)}<strong>${esc(opp)}</strong></a>` : `<strong>${esc(opp)}</strong>`}
                      <span class="log-res log-res--${res}">${res} ${g.score[i]}-${g.score[1 - i]}</span>
                    </div>
                    <div class="legacy-honors">${chips.join("")}</div>
                  </div>
                </div>`;
            }).join("") : `<p class="muted">No games recorded yet.</p>`}
          </div>
        </div>

        <div class="card player-section">
          <div class="table-title player-section-head">${icon("scores", "sm")}Achievements<span class="muted small">${honorCount} honor${honorCount === 1 ? "" : "s"}</span></div>
          <div class="player-section-body">
            ${honorCount
              ? `<div class="legacy-honors">${leg && leg.hof ? hofBadge : ""}${honors.map((h) => `
                  <span class="honor">${LEAGUE.legacy.labels[h.code] || h.code.replace(/_/g, " ")}${h.n > 1 ? ` <b>&times;${h.n}</b>` : ""}${h.seasons ? ` <span class="honor-seasons">${[...new Set(h.seasons)].map((s) => `S${s}`).join(", ")}</span>` : ""}</span>`).join("")}</div>`
              : `<p class="muted">No honors yet.</p>`}
          </div>
        </div>

        ${(() => {
          const held = playerRecords(name);
          return `
        <div class="card player-section">
          <div class="table-title player-section-head">${icon("records", "sm")}Records<span class="muted small">${held.length} record${held.length === 1 ? "" : "s"}</span></div>
          <div class="player-section-body">
            ${held.length
              ? `<div class="legacy-honors">${held.map((r) => `
                  <a class="honor honor-link" href="#/records">${esc(r.label)} <b>${esc(r.value)}</b>${r.season ? ` <span class="honor-seasons">S${r.season}</span>` : ""}${r.shared ? ` <span class="honor-seasons">(shared)</span>` : ""}</a>`).join("")}</div>`
              : `<p class="muted">No records yet.</p>`}
          </div>
        </div>`;
        })()}
      </div>`;
  }

  // Every record on the Records page this player holds (or shares), using the same live values as that page
  function playerRecords(name) {
    const key = aliasName(name).toLowerCase();
    const out = [];
    (LEAGUE.records || []).forEach((g) => g.sections.forEach((s) => s.items.forEach((item) => {
      const r = item.career ? careerRecord(item) : seasonRecord(item);
      const holders = (r.holders || []).map((h) => aliasName(h).toLowerCase());
      if (holders.includes(key)) out.push({ label: r.label, value: r.value, season: r.season, shared: holders.length > 1 });
    })));
    return out;
  }

  /* ---------- Stats ---------- */

  let statsScope = "season";
  let statsPos = LEAGUE.stats.categories[0].key;
  let statsRows = [];
  let statsCat = null;
  let statsSortBy = ""; // a column picked by clicking its header ("-" in front = lowest first)

  // Add one stat line into a running total (yards etc. add up, LNG keeps the biggest)
  function addLine(acc, line) {
    Object.entries(line).forEach(([f, v]) => {
      if (typeof v !== "number") return;
      acc[f] = f === "lng" ? Math.max(acc[f] || 0, v) : (acc[f] || 0) + v;
    });
    return acc;
  }

  // Season totals from every final game's box score: { passing: { player: totals }, ... }
  function boxTotalsFor(weeks) {
    const totals = { passing: {}, rushing: {}, receiving: {}, defense: {} };
    weeks.forEach((wk) =>
      wk.games.forEach((g) => {
        if (!Array.isArray(g.score) || !g.box) return;
        g.box.forEach((side, i) =>
          Object.keys(totals).forEach((k) =>
            ((side && side[k]) || []).forEach((line) => {
              const key = line.player.toLowerCase();
              const acc = (totals[k][key] = totals[k][key] || { player: line.player });
              acc.team = g.teams[i];
              addLine(acc, { ...line, gp: 1 });
            })
          )
        );
      })
    );
    return totals;
  }
  const BOX_TOTALS = boxTotalsFor(LEAGUE.schedule);

  // Stats edited by hand (Admin -> Player Stats) replace that player's box score totals.
  // An edit is out of date once the box scores have more games for the player than the edit's Games number
  // (it was typed before a newer game was played): then the box scores are used again.
  const statSeasonEdited = (name) => !!statEditFor(name);
  const statEditFor = (name) => seasonEditFor(name, LEAGUE.season);
  const STALE_EDITS = {}; // season -> Set of lowercase names whose hand edit is out of date
  const editKey = (season) => (!season || Number(season) === LEAGUE.season ? LEAGUE.season : Number(season));
  // A player's saved hand edit for a season, used or not
  function seasonEditRaw(name, season) {
    const edits = !season || Number(season) === LEAGUE.season ? SAVED.statEdits || {} : (((LEAGUE.pastSeasons || {})[season] || {}).statEdits) || {};
    const k = Object.keys(edits).find((n) => n.toLowerCase() === String(name).toLowerCase());
    return k ? edits[k] : null;
  }
  const statEditStale = (name, season) => {
    seasonTotals(season); // works out which edits are out of date
    return !!(STALE_EDITS[editKey(season)] && STALE_EDITS[editKey(season)].has(String(name).toLowerCase()));
  };
  // A player's hand edits for a season (this one, or an archived one); null if none or out of date
  function seasonEditFor(name, season) {
    const e = seasonEditRaw(name, season);
    return e && !statEditStale(name, season) ? e : null;
  }
  const applyEdits = (totals, edits, season) => Object.entries(edits || {}).forEach(([name, edit]) => {
    const key = name.toLowerCase();
    const boxGp = Math.max(0, ...Object.keys(totals).map((g) => (totals[g][key] && totals[g][key].gp) || 0));
    if (edit.gp != null && boxGp > edit.gp) {
      (STALE_EDITS[editKey(season)] = STALE_EDITS[editKey(season)] || new Set()).add(key);
      return;
    }
    Object.keys(totals).forEach((g) => {
      const vals = edit[g];
      if (!vals) return;
      const row = totals[g][key];
      const hasAny = Object.values(vals).some((v) => v);
      if (!row && !hasAny) return;
      const out = { player: (row && row.player) || name, team: row && row.team, ...vals, gp: edit.gp != null ? edit.gp : (row && row.gp) || 0 };
      if (!hasAny && row) delete totals[g][key];
      else totals[g][key] = out;
    });
  });
  applyEdits(BOX_TOTALS, SAVED.statEdits, LEAGUE.season);
  // A past season's totals (its box scores plus its hand edits), worked out once when first asked for
  const pastTotals = {};
  function seasonTotals(season) {
    if (!season || Number(season) === LEAGUE.season) return BOX_TOTALS;
    if (!pastTotals[season]) {
      const p = (LEAGUE.pastSeasons || {})[season] || { weeks: [], statEdits: {} };
      applyEdits((pastTotals[season] = boxTotalsFor(p.weeks)), p.statEdits, season);
    }
    return pastTotals[season];
  }

  function listedPositions(player) {
    const map = LEAGUE.stats.positions || {};
    const found = Object.keys(map).find((n) => n.toLowerCase() === player.toLowerCase());
    return [].concat(found ? map[found] : []).map((p) => p.toUpperCase());
  }
  function positionOf(player, from) {
    const list = listedPositions(player);
    if (from === "receiving") return list.find((p) => p === "WR" || p === "TE") || "WR";
    if (from === "defense") return list.find((p) => p === "DB" || p === "LB") || "DB";
    return null;
  }
  // A defender plays only the spot(s) they're listed at (DE, DB or LB). Someone not listed counts as DE when
  // most of their points came from getting after the passer (sack, TFL, safety, pressure), otherwise DB.
  function defensePositions(r) {
    const listed = listedPositions(r.player).filter((p) => p === "DE" || p === "DB" || p === "LB");
    if (listed.length) return listed;
    const w = (LEAGUE.fantasy || {}).defense || {};
    const pts = (keys) => keys.reduce((n, k) => n + (r[k] || 0) * (w[k] || 0), 0);
    return [pts(["sck", "tfl", "saf", "pre"]) > pts(["int", "pbu"]) ? "DE" : "DB"];
  }
  function hasPos(r, from, pos) {
    if (from === "defense") return defensePositions(r).includes(pos);
    return positionOf(r.player, from) === pos;
  }

  // Defensive Back Rating: a transparent 0-100 score for DBs. It intentionally uses
  // the larger of PBUs and SWATs so the two labels cannot double-count the same breakup.
  // A player with no defensive production displays 0 rather than an artificial 60.
  function dbRating(r) {
    const hasDefense = ["tak", "tfl", "sck", "saf", "int", "pbu", "swat", "pre", "td", "yda", "tda"]
      .some((k) => Number(r[k]) !== 0);
    if (!hasDefense) return 0;
    const raw = 60
      + 12 * (r.int || 0)
      + 6 * Math.max(r.pbu || 0, r.swat || 0)
      + (r.tak || 0)
      + 6 * (r.td || 0)
      - 0.25 * (r.yda || 0)
      - 12 * (r.tda || 0);
    return Math.round(Math.max(0, Math.min(100, raw)) * 10) / 10;
  }

  // ---- Season leaders & award candidates (from this season's box scores) ----

  const fmtPts = (n) => String(Math.round(n * 10) / 10);

  function fantasyPoints(group, row) {
    const w = (LEAGUE.fantasy || {})[group] || {};
    return Object.entries(w).reduce((sum, [k, v]) => sum + (row[k] || 0) * v, 0);
  }

  function awardCandidates() {
    return (LEAGUE.candidates || []).map((c) => {
      const pts = new Map();
      c.groups.forEach((g) =>
        Object.values(BOX_TOTALS[g]).forEach((r) => {
          if (c.pos && !hasPos(r, g, c.pos)) return;
          const key = r.player.toLowerCase();
          const cur = pts.get(key) || { player: r.player, pts: 0 };
          cur.pts += fantasyPoints(g, r);
          pts.set(key, cur);
        })
      );
      const top = [...pts.values()].sort((a, b) => b.pts - a.pts || a.player.localeCompare(b.player)).slice(0, 3);
      return { ...c, top };
    });
  }

  function candidatesSection() {
    const list = awardCandidates();
    return `
      <div class="section-head section-head--left">
        <h2>${icon("scores", "accent")} Award Candidates</h2>
        <span class="muted small">Season ${LEAGUE.season} &middot; by Fantasy Points</span>
      </div>
      <div class="cand-grid">
        ${list.map((c) => `
          <div class="card cand-card">
            <div class="cand-head"><span>${c.name}</span><span class="cand-code">${c.code}</span></div>
            ${c.top.length ? c.top.map((p, i) => {
              const t = currentTeam(p.player);
              return `
                <div class="cand-row">
                  <span class="cand-rank">${i + 1}</span>
                  ${t ? teamLogo(t) : `<img class="team-logo" src="logo.png" alt="">`}
                  ${playerArt(p.player)}<span class="cand-name">${playerLink(p.player)}</span>
                  <span class="cand-pts">${fmtPts(p.pts)}</span><span class="muted small">fpts</span>
                </div>`;
            }).join("") : `<p class="cand-empty">No stats yet</p>`}
          </div>`).join("")}
      </div>`;
  }

  const LEADER_CARDS = [
    ["Passing Yards", "passing", "yds", "yds"],
    ["Receiving Yards", "receiving", "yds", "yds"],
    ["Rushing Yards", "rushing", "yds", "yds"],
    ["Tackles", "defense", "tak", "tak"],
    ["Sacks", "defense", "sck", "sacks"],
    ["Interceptions", "defense", "int", "int"]
  ];

  function seasonLeaders() {
    const cards = LEADER_CARDS.map(([label, group, key, unit]) => {
      const best = Object.values(BOX_TOTALS[group])
        .filter((r) => (r[key] || 0) > 0)
        .sort((a, b) => b[key] - a[key] || a.player.localeCompare(b.player))[0];
      if (!best) return "";
      const t = currentTeam(best.player);
      return `
        <div class="card leader-card">
          <span class="eyebrow">${label}</span>
          <div class="leader-name">${playerLink(best.player)}</div>
          <div><span class="leader-num">${best[key].toLocaleString()}</span>
            <span class="muted small">${unit}${t ? ` &middot; ${t.name}` : ""}</span></div>
        </div>`;
    }).join("");
    return cards ? `<div class="leader-list">${cards}</div>` : "";
  }

  // Old names -> the name the player goes by now (ALIASES: data.js aliases plus the bot's renames), following
  // a rename of a rename, so one player's rows add up together
  function rawAlias(name) {
    let cur = name;
    for (let hops = 0; hops < 10; hops++) {
      const next = ALIASES.get(String(cur).toLowerCase());
      if (next === undefined) return cur;
      if (next.toLowerCase() === String(cur).toLowerCase()) return next;
      cur = next;
    }
    return cur;
  }
  // Capital letters never matter: "N4W" and "n4w" are one player. They're always shown with one spelling,
  // taken from (in order) data.js renames, the Legacy list, rosters, head coaches, then the All-Time stat sheets.
  let nameSpelling = null;
  function preferredSpellings() {
    if (nameSpelling) return nameSpelling;
    nameSpelling = new Map();
    const add = (n) => {
      if (typeof n !== "string" || !n || n === "N/A") return;
      const a = rawAlias(n);
      if (!nameSpelling.has(a.toLowerCase())) nameSpelling.set(a.toLowerCase(), a);
    };
    Object.values(LEAGUE.renames || {}).forEach(add); // a rename is spelled the way it was typed
    LEAGUE.legacy.players.forEach((p) => add(p.name));
    (LEAGUE.updates || []).forEach((u) => add(u.player));
    LEAGUE.conferences.forEach((c) => c.divisions.forEach((d) => d.teams.forEach((t) => add(t.coach))));
    Object.values(LEAGUE.stats.allTime || {}).forEach((rows) => rows.forEach((r) => add(r.player)));
    return nameSpelling;
  }
  function aliasName(name) {
    const a = rawAlias(name);
    return preferredSpellings().get(String(a).toLowerCase()) || a;
  }

  function statRowsFor(cat, scope) {
    const shown = cat.columns.map(([k]) => k).filter((k) => k !== "gp" && k !== "fpts");
    const fromBox = (cat.from ? Object.values(BOX_TOTALS[cat.from]) : [])
      .filter((r) => !cat.pos || hasPos(r, cat.from, cat.pos))
      // `addFrom` pulls a stat in from another box score section (e.g. addFrom: { pre: "defense" })
      .map((r) => Object.entries(cat.addFrom || {}).reduce((row, [f, g]) => {
        const other = g !== cat.from && BOX_TOTALS[g][row.player.toLowerCase()];
        return other && other[f] ? { ...row, [f]: (row[f] || 0) + other[f] } : row;
      }, r))
      // All-Time tabs only list players who have something in that tab's columns
      .filter((r) => scope === "season" || shown.some((k) => typeof r[k] === "number" && r[k] !== 0))
      // Season tabs score fantasy points the same way Award Candidates do, so the two always agree
      .map((r) => {
        const fw = cat.fpts || (scope === "season" && (LEAGUE.fantasy || {})[cat.from]);
        return fw ? { ...r, fpts: Object.entries(fw).reduce((sum, [k, w]) => sum + (r[k] || 0) * w, 0) } : r;
      });
    const manual = ((scope === "season" ? LEAGUE.stats.season : LEAGUE.stats.allTime) || {})[cat.key] || [];
    const merged = new Map();
    [...manual, ...fromBox].forEach((r) => {
      const name = aliasName(r.player);
      const key = name.toLowerCase();
      if (!merged.has(key)) merged.set(key, { player: name, team: r.team });
      const acc = merged.get(key);
      if (r.team) acc.team = r.team;
      addLine(acc, r);
    });
    // All-time totals typed in on Admin -> Player Stats replace what the sheets and box scores add up to
    if (scope === "alltime") {
      Object.entries(((SAVED.allTimeEdits || {})[cat.key]) || {}).forEach(([name, e]) => {
        if (!e) return;
        const player = aliasName(name), key = player.toLowerCase();
        const acc = merged.get(key) || { player };
        Object.entries(e).forEach(([k, v]) => { if (typeof v === "number") acc[k] = v; });
        if (cat.fpts) acc.fpts = Object.entries(cat.fpts).reduce((sum, [k, w]) => sum + (acc[k] || 0) * w, 0);
        merged.set(key, acc);
      });
    }
    return [...merged.values()]
      .map((r) => {
        if (typeof r.fpts === "number") r.fpts = Math.round(r.fpts * 10) / 10;
        if (cat.key === "DB") r.dbRtg = dbRating(r);
        if (cat.from === "passing" && r.att) r.cmpPct = ((r.comp / r.att) * 100).toFixed(1);
        if (cat.from === "rushing" && r.att) r.ypc = (r.yds / r.att).toFixed(2);
        return r;
      });
  }

  const statsCategoryCopy = {
    QB: "Quarterback production ranked by fantasy points, efficiency and passing volume.",
    RB: "Rushing production ranked by fantasy points, workload and explosive plays.",
    WR: "Wide receiver production ranked by fantasy points, targets, catches and yards.",
    TE: "Tight end production ranked by fantasy points and receiving impact.",
    Tackles: "All-around defensive production with tackles, stops and coverage events.",
    DE: "Pressure players ranked by fantasy points, sacks, tackles for loss and impact plays.",
    DB: "Secondary production with fantasy points and the transparent DB Rating beside it.",
    LB: "Linebacker production ranked by fantasy points, tackles and disruption."
  };

  function statsSpotlight(rows) {
    if (!rows.length) return "";
    const metric = statsCat.columns.find(([k]) => k === statsCat.sort) || statsCat.columns[0];
    const value = (r) => r[metric[0]] == null ? "—" : typeof r[metric[0]] === "number" ? r[metric[0]].toLocaleString() : r[metric[0]];
    return `<section class="stats-spotlight">
      <div class="stats-spotlight-copy"><span class="league-eyebrow">UFF / LEADERBOARD SPOTLIGHT</span><h2>${esc(posLabelsForStats(statsCat.key))} leaders</h2><p>${statsCategoryCopy[statsCat.key] || "Official UFF player production, updated from the league stat feed."}</p><div class="stats-spotlight-meta"><span><b>${rows.length}</b><small>players ranked</small></span><span><b>${esc(metric[1])}</b><small>primary sort</small></span><span><b>${statsScope === "alltime" ? "ALL" : `S${LEAGUE.season}`}</b><small>scope</small></span></div></div>
      <div class="stats-leader-cards">${rows.slice(0, 3).map((r, i) => `<a class="stats-leader-card stats-leader-card--${i + 1}" href="#/players/${encodeURIComponent((verifiedIdentity(r.player) || {}).name || aliasName(r.player))}"><span class="stats-medal">${i + 1}</span>${playerArt(r.player)}<span class="stats-leader-who"><strong>${playerLink(r.player)}</strong><small>${r.t ? esc(r.t.name) : "Roster not verified"}</small></span><b class="stats-leader-value">${value(r)}<small>${esc(metric[1])}</small></b></a>`).join("")}</div>
    </section>`;
  }

  function posLabelsForStats(key) {
    return ({ QB: "Passing", RB: "Rushing", WR: "Receiving", TE: "Tight End", Tackles: "Tackles", DE: "Defensive End", DB: "Secondary", LB: "Linebacker" })[key] || key;
  }

  function statsTable(rows) {
    if (!rows.length) {
      return empty(`No ${statsCat.key} stats yet`,
        statsScope === "season" ? `Season ${LEAGUE.season} has not started. Official stats will appear after the first game.` : "All-time leaders will show up here.");
    }
    return `
      <div class="card table-card">
        <div class="table-scroll">
          <table class="standings">
            <thead><tr>
              <th class="rank">#</th><th class="ref-stat-team">TM</th><th class="team-col ref-stat-player">PLAYER</th>
              ${[...statsCat.columns].sort((a,b)=>Number(b[0]===statsCat.sort)-Number(a[0]===statsCat.sort)).map(([k, h]) => {
                // Click a header to rank by it (most first); click it again for fewest first
                const on = k === statsCat.sort;
                const next = on && !statsCat.asc ? `-${k}` : k;
                return `<th class="${on ? "sorted" : ""}"><a class="th-sort" href="#/stats/${statsScope}/${statsCat.key}/${next}" title="Rank by ${h}">${h}${on ? `<span class="th-arrow">${statsCat.asc ? "&#9650;" : "&#9660;"}</span>` : ""}</a></th>`;
              }).join("")}
            </tr></thead>
            <tbody>
              ${rows.map((r) => `
                <tr class="stat-row${r.rank <= 3 ? ` stat-row--${r.rank}` : ""}">
                  <td class="rank"><span class="stat-rank-badge">${r.rank}</span></td>
                  <td class="ref-stat-team">${r.t ? `<a href="#/teams/${r.t.slug}" title="${esc(r.team)}" aria-label="${esc(r.team)}">${teamLogo(r.t)}</a>` : "N/A"}</td>
                  <td class="team-col ref-stat-player"><div class="ref-stat-person"><a class="ref-stat-face" href="#/players/${encodeURIComponent((verifiedIdentity(r.player) || {}).name || aliasName(r.player))}" tabindex="-1" aria-hidden="true">${playerArt(r.player)}</a><span><strong class="stat-player">${playerLink(r.player)}</strong>${statsScope === "season" ? suspendedTag(r.player, true) : ""}</span></div></td>
                  ${[...statsCat.columns].sort((a,b)=>Number(b[0]===statsCat.sort)-Number(a[0]===statsCat.sort)).map(([k]) => `<td class="${k === statsCat.sort ? "sorted" : ""}">${
                    r[k] == null ? "&mdash;" : typeof r[k] === "number" ? r[k].toLocaleString() : r[k]}</td>`).join("")}
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  let directoryAvatarTimer;
  function directoryMatches(query) {
    const q=String(query||"").trim().toLowerCase();
    const names=new Map();
    allPlayerNames().forEach(n=>{if(typeof n==="string"&&n&&n!=="N/A"){const p=verifiedIdentity(n);const a=p?p.name:aliasName(n);names.set(a.toLowerCase(),a)}});
    for(const p of verifiedNames.values())names.set(p.name.toLowerCase(),p.name);
    const hits=[...names.values()].map(name=>({name,t:currentTeam(name)}))
      .filter(p=>!q||p.name.toLowerCase().includes(q)||(p.t&&p.t.name.toLowerCase().includes(q)))
      .sort((a,b)=>a.name.localeCompare(b.name,undefined,{sensitivity:"base"}));
    return hits;
  }
  function directoryResults(query) {
    const hits=directoryMatches(query);
    return `<p class="muted small">${hits.length.toLocaleString()} matching profiles · showing up to 24</p>
      <div class="directory-grid">${hits.slice(0,24).map(p=>`<a class="directory-card" href="#/players/${encodeURIComponent(p.name)}">${playerArt(p.name)}<span><strong>${esc(p.name)}</strong><small>${p.t?esc(p.t.name):"Team not verified"}</small></span><span aria-hidden="true">›</span></a>`).join("")}</div>
      ${hits.length>24?'<p class="muted small">Search by username or team to narrow the results.</p>':""}
      ${!hits.length?'<p>No matching players in the available archive.</p>':""}`;
  }
  function playerDirectory() {
    return `<div class="wrap directory-page"><div class="league-eyebrow">UFF / PLAYER DIRECTORY</div>
      ${pageHead("Find a player","Search verified players and the available career archive.")}
      ${rosterStatus()}
      <label class="search search--wide">${icon("search")}<input id="directorySearch" type="search" placeholder="Search Roblox username or team..." autocomplete="off"></label>
      <div id="directoryResults">${directoryResults("")}</div></div>`;
  }
  function stats() {
    const baseCat = LEAGUE.stats.categories.find((c) => c.key === statsPos) || LEAGUE.stats.categories[0];
    statsCat = statsScope === "alltime" && baseCat.allTime ? { ...baseCat, ...baseCat.allTime } : baseCat;
    const picked = statsSortBy.replace(/^-/, "");
    if (statsCat.columns.some(([k]) => k === picked)) statsCat = { ...statsCat, sort: picked, asc: statsSortBy.startsWith("-") };
    const val = (r) => Number(r[statsCat.sort]) || 0; // CMP% and YPC are text
    // Show the team each player is on now (old sheet teams aren't current, so they show as UFF)
    statsRows = statRowsFor(statsCat, statsScope)
      .map((r) => {
        const t = currentTeam(r.player);
        return { ...r, t, team: t ? t.name : "" };
      })
      .sort((a, b) => (statsCat.asc ? val(a) - val(b) : val(b) - val(a)) || a.player.localeCompare(b.player))
      .map((r, i) => ({ ...r, rank: i + 1 }));
    const scopes = [["alltime", "All-Time"], ["season", `Season ${roman(LEAGUE.season)}`]];
    const posLabels={QB:"Passing",RB:"Rushing",WR:"Receiving",TE:"Tight Ends",Tackles:"Tackles",DE:"Defensive Ends",DB:"Secondary",LB:"Linebackers"};
    return `
      <div class="wrap">
        <div class="division-tabs stats-position-tabs">
          ${LEAGUE.stats.categories.map((c) => `<a href="#/stats/${statsScope}/${c.key}" class="${c.key === statsCat.key ? "active" : ""}">${posLabels[c.key] || c.key}</a>`).join("")}
        </div>
        <div class="page-head page-head--row">
          <div><div class="league-eyebrow">UFF / STAT CENTER</div><h1>${posLabels[statsCat.key] || statsCat.key} Stats</h1><p class="muted">${statsScope === "alltime" ? "All-time career leaderboards" : `Season ${roman(LEAGUE.season)} leaders`}</p></div>
          <div class="segmented" role="tablist">
            ${scopes.map(([k, label]) => `<a href="#/stats/${k}/${statsCat.key}" class="${k === statsScope ? "active" : ""}">${label}</a>`).join("")}
          </div>
        </div>
        ${statsSpotlight(statsRows)}
        <div class="stat-tools"><a href="#/players">Find a player</a><a href="#/compare/alltime">Compare players</a><a href="#/legacy">Legacy rankings</a><a href="#/teams">Teams</a></div>
        <label class="search search--wide">
          ${icon("search")}
          <input id="statsSearch" type="search" placeholder="Search player or team..." autocomplete="off">
        </label>
        <div id="statsList">${statsTable(statsRows)}</div>


      </div>`;
  }

  /* ---------- Compare (head to head) ---------- */

  // Picked players and scope live in the address: #/compare/season/<a>/<b>
  const cmp = { scope: "season", a: "", b: "" };
  const cmpRows = {};
  // Every stat tab scored with the All-Time FPTS formulas, for this season or all time: [{ key, rows: Map(name -> row) }]
  function compareTabs(scope) {
    return (cmpRows[scope] = cmpRows[scope] || LEAGUE.stats.categories.map((c) => ({
      key: c.key,
      rows: new Map(statRowsFor(allTimeCat(c.key), scope).map((r) => [r.player.toLowerCase(), r]))
    })));
  }
  const round1 = (n) => Math.round(n * 10) / 10;

  // Every player for the dropdowns: teams A-Z (players A-Z inside each), then free agents A-Z
  let comboCache = null;
  function comboPlayers() {
    if (comboCache) return comboCache;
    const abc = (a, b) => a.localeCompare(b, undefined, { sensitivity: "base" });
    comboCache = allPlayerNames().map((name) => ({ name, team: currentTeam(name) }))
      .sort((a, b) => (a.team ? 0 : 1) - (b.team ? 0 : 1) || (a.team && b.team ? abc(a.team.name, b.team.name) : 0) || abc(a.name, b.name));
    return comboCache;
  }
  const COMBO_MAX = 250;
  // The rows of a dropdown: everyone while the box still shows the chosen player, otherwise matches for what's typed
  function comboOptions(input) {
    const selected = input.dataset.selected || "";
    const q = input.value.trim() === selected ? "" : input.value.trim().toLowerCase();
    const hits = comboPlayers().filter((p) => !q || p.name.toLowerCase().includes(q) || (p.team && p.team.name.toLowerCase().includes(q)));
    if (!hits.length) return `<div class="combo-empty">No player matches "${esc(input.value.trim())}"</div>`;
    return hits.slice(0, COMBO_MAX).map((p) => `
      <div class="combo-opt ${p.name === selected ? "selected" : ""}" role="option" aria-selected="${p.name === selected}" data-combo-opt="${esc(p.name)}">
        ${p.team ? teamLogo(p.team) : `<img class="team-logo" src="${LEAGUE.brandLogo}" alt="">`}
        <span class="combo-name">${esc(p.name)}</span>
        <span class="combo-team">${p.team ? esc(p.team.name) : "Roster unverified"}</span>
        <span class="combo-check">${p.name === selected ? "&#10003;" : ""}</span>
      </div>`).join("") + (hits.length > COMBO_MAX ? `<div class="combo-empty">${hits.length - COMBO_MAX} more &middot; keep typing to narrow it down</div>` : "");
  }

  function comparePage() {
    const names = allPlayerNames();
    const find = (typed) => {
      const key = aliasName(String(typed).trim()).toLowerCase();
      return key ? names.find((n) => n.toLowerCase() === key) || null : null;
    };
    const A = find(cmp.a), B = find(cmp.b);
    const scopeLabel = cmp.scope === "season" ? `Season ${LEAGUE.season}` : "All-Time";
    // Player dropdown (see comboOptions): the chosen name is kept in data-selected
    const picker = (id, label, value, selected, side) => `
      <div class="cmp-pick">
        <label class="eyebrow" for="${id}">${label}</label>
        <div class="combo" data-combo="${side}">
          <span class="search">${icon("search")}<input id="${id}" class="combo-input" value="${esc(value)}" data-selected="${esc(selected || "")}"
            placeholder="Search any player or team..." autocomplete="off" spellcheck="false"
            role="combobox" aria-expanded="false" aria-controls="${id}List" aria-autocomplete="list"></span>
          <div class="combo-list" id="${id}List" role="listbox" hidden></div>
        </div>
      </div>`;
    const top = `
      <div class="wrap">
        <div class="page-head">
          <h1 class="title-icon">${icon("compare")}Head to Head</h1>
          <p class="muted">Pick any two players to compare their fantasy points by stat category and their awards.</p>
        </div>
        <div class="cmp-pickers">
          ${picker("cmpA", "Player A", A || cmp.a, A, "a")}
          <button type="button" class="cmp-swap" id="cmpSwap" title="Swap players" aria-label="Swap players">&#8646;</button>
          ${picker("cmpB", "Player B", B || cmp.b, B, "b")}
          <label class="cmp-pick cmp-pick--scope">
            <span class="eyebrow">Stats</span>
            <select id="cmpScope" class="select">
              <option value="season" ${cmp.scope === "season" ? "selected" : ""}>Season ${LEAGUE.season}</option>
              <option value="alltime" ${cmp.scope === "alltime" ? "selected" : ""}>All-Time</option>
            </select>
          </label>
        </div>
      `;
    if (!A || !B) {
      const missing = [[cmp.a, A], [cmp.b, B]].filter(([typed, hit]) => typed && !hit).map(([typed]) => `"${esc(typed)}"`);
      return `${top}
        ${missing.length ? `<p class="login-error cmp-missing">Couldn't find ${missing.join(" or ")}. Pick a name from the list.</p>` : ""}
        ${empty("Pick two players", "Search for a player in each box to see them head to head.")}
      </div>`;
    }

    const tabs = compareTabs(cmp.scope);
    const scores = [A, B].map((name) => {
      const cats = tabs.map((t) => {
        const r = t.rows.get(name.toLowerCase());
        return { key: t.key, v: r && typeof r.fpts === "number" ? round1(r.fpts) : 0 };
      });
      return { name, cats, total: round1(cats.reduce((s, c) => s + c.v, 0)), team: currentTeam(name) };
    });
    const [a, b] = scores;
    const winner = a.total === b.total ? null : a.total > b.total ? a : b;
    const verdict = !a.total && !b.total
      ? `No ${scopeLabel} stats yet for either player${cmp.scope === "season" ? ` &middot; <a class="link" href="#/compare/alltime/${encodeURIComponent(A)}/${encodeURIComponent(B)}">see All-Time</a>` : ""}`
      : winner ? `<strong>${esc(winner.name)} has the better ${cmp.scope === "season" ? "season" : "all-time"} rating</strong> &mdash; ${a.total} vs ${b.total} FPTS`
      : `<strong>Dead even</strong> &mdash; ${a.total} FPTS each`;
    const legacy = computeLegacy();
    const legOf = (name) => legacy.find((p) => p.name.toLowerCase() === name.toLowerCase());

    return `${top}
        <div class="cmp-verdict">${verdict}</div>
        <div class="cmp-cards">
          ${scores.map((s) => `
            <div class="card cmp-card ${winner === s ? "win" : ""}">
              <a class="cmp-who" href="#/players/${encodeURIComponent(s.name)}">
                ${s.team ? teamLogo(s.team, "lg") : `<img class="team-logo lg" src="${LEAGUE.brandLogo}" alt="">`}
                <span><span class="cmp-name">${esc(s.name)}</span><span class="muted small">${s.team ? s.team.name : "Roster unverified"}</span></span>
              </a>
              <div class="cmp-rating">
                <span class="eyebrow">${scopeLabel} rating (FPTS)</span>
                <span class="cmp-num">${s.total}</span>
                ${winner === s ? `<span class="cmp-badge">&#9733; Higher rating</span>` : ""}
              </div>
            </div>`).join("")}
        </div>
        <div class="card table-card cmp-table-card">
          <div class="table-scroll">
            <table class="standings cmp-table">
              <thead><tr><th class="team-col">Category (FPTS)</th><th>${esc(A)}</th><th>${esc(B)}</th></tr></thead>
              <tbody>
                ${tabs.map((t, i) => {
                  const va = a.cats[i].v, vb = b.cats[i].v;
                  return `<tr>
                    <td class="team-col"><a class="plink" href="#/stats/${cmp.scope}/${t.key}">${t.key}</a></td>
                    <td class="${va > vb ? "cmp-hi" : ""}">${va.toLocaleString()}</td>
                    <td class="${vb > va ? "cmp-hi" : ""}">${vb.toLocaleString()}</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
        <div class="card player-section cmp-awards">
          <div class="table-title player-section-head">${icon("scores", "sm")}Awards &amp; Accolades</div>
          <div class="cmp-award-cols">
            ${[A, B].map((name) => {
              const leg = legOf(name);
              const honors = playerHonors(name, leg);
              const n = honors.reduce((sum, h) => sum + h.n, 0) + (leg && leg.hof ? 1 : 0);
              return `
                <div class="cmp-award-col">
                  <div class="cmp-award-head"><strong>${esc(name)}</strong>
                    ${(() => { const b = legacyBoardEntry(name) || leg; return b ? `<span class="legacy-rank-badge">${icon("legacy")}Legacy #${b.rank} &middot; ${b.score} pts</span>` : ""; })()}
                    <span class="pill">${n} honor${n === 1 ? "" : "s"}</span></div>
                  ${n ? `<div class="legacy-honors">${leg && leg.hof ? hofBadge : ""}${honors.map((h) => `
                    <span class="honor">${LEAGUE.legacy.labels[h.code] || h.code.replace(/_/g, " ")}${h.n > 1 ? ` <b>&times;${h.n}</b>` : ""}</span>`).join("")}</div>`
                    : `<p class="muted small">No honors yet.</p>`}
                </div>`;
            }).join("")}
          </div>
        </div>
      </div>`;
  }

  /* ---------- Updates ---------- */

  let updatesFilter = "all";
  const fmtDate = (d) =>
    new Date(`${d}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const fmtTime = (t) => {
    const [h, m] = t.split(":").map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
  };

  function updateRow(u, extra = "") {
    const t = u.t || TEAMS.find((x) => x.name === u.team);
    const type = UPDATE_TYPES[u.type] || { label: u.type, verb: "&middot;" };
    const team = t ? `<a class="link-strong" href="#/teams/${t.slug}">${u.team}</a>` : u.team;
    if (u.type === "disband") return `
      <div class="card update-row">
        ${teamLogo(t, "md")}
        <div class="update-main">
          <div><strong>The ${team}</strong> have disbanded. Their players are now free agents.</div>
          <div class="muted small">${[fmtDate(u.date), u.time && fmtTime(u.time)].filter(Boolean).join(" &middot; ")}</div>
        </div>
        <span class="update-type update-type--release">Disbanded</span>${extra}
      </div>`;
    const what = u.type === "promotion"
      ? `${type.verb} to <strong>${u.role || "staff"}</strong> of ${team}`
      : `${type.verb} ${team}`;
    const meta = [u.date && (isOlderUpdate(u) ? `Archived · ${fmtDate(u.date)}` : fmtDate(u.date)), u.time && !(isOlderUpdate(u) && u.time === "23:59") && fmtTime(u.time), isOlderUpdate(u) && u.time === "23:59" && "Time unverified", u.by && `Offered by ${u.by}`, u.note]
      .filter(Boolean).join(" &middot; ");
    return `
      <div class="card update-row">
        ${t ? teamLogo(t, "md") : `<img class="team-logo md" src="logo.png" alt="">`}
        <div class="update-main">
          <div><strong>${playerLink(u.player)}</strong> ${what}</div>
          <div class="muted small">${meta}</div>
        </div>
        <span class="update-type update-type--${u.type}">${type.label}</span>${extra}
      </div>`;
  }

  // Public transaction cards are separate from admin preview rows.
  function transactionCard(u, compact = false) {
    const t = u.t || TEAMS.find(x=>x.name===u.team);
    const kind = UPDATE_TYPES[u.type] || {label:"Disbanded",verb:"disbanded"};
    const tone = Object.prototype.hasOwnProperty.call(UPDATE_TYPES,u.type) ? u.type : "release";
    const team = t ? `<a href="#/teams/${t.slug}">${esc(u.team)}</a>` : esc(u.team || "Unknown team");
    const actor = u.type==="disband" ? team : playerLink(u.player || "");
    const detail = u.type==="disband" ? "Team disbanded" : u.type==="promotion" ? `Promoted to ${esc(u.role || "staff")} · ${team}` : `${kind.verb.charAt(0).toUpperCase()+kind.verb.slice(1)} ${team}`;
    const archived = isOlderUpdate(u);
    const date = u.date ? fmtDate(u.date) : "Date not recorded";
    const time = u.time && !(archived && u.time==="23:59") ? fmtTime(u.time) : "";
    return `<article class="uff-tx-card ${compact?"uff-tx-compact":""}">
      <div class="uff-tx-logo">${t ? teamLogo(t,"md") : '<img class="team-logo md" src="logo.png" alt="">'}</div>
      <div class="uff-tx-copy"><div class="uff-tx-player">${actor}</div><div class="uff-tx-detail">${detail}</div>${!compact && u.by ? `<div class="uff-tx-offer">Offered by ${esc(u.by)}</div>` : ""}${!compact && u.note ? `<div class="uff-tx-offer">${esc(u.note)}</div>` : ""}</div>
      <div class="uff-tx-meta"><span class="uff-tx-badge uff-tx-${tone}">${esc(kind.label)}</span><time>${esc(date)}</time>${!compact && time ? `<small>${esc(time)}</small>` : ""}${!compact && archived && u.time==="23:59" ? "<small>Time unverified</small>" : ""}</div>
    </article>`;
  }

  function updates() {
    const archive = updatesFilter === "archive";
    const list = (archive ? ARCHIVE_FEED : FEED).filter(u=>archive || updatesFilter==="all" || u.type===updatesFilter).reverse();
    const filters = [["all","All"],["sign","Signings"],["demand","Demands"],["release","Releases"],["promotion","Promotions"],...(ARCHIVE_FEED.length?[["archive","Archive"]]:[])];
    const grouped = new Map();
    list.forEach(u=>{const key=u.date||"";if(!grouped.has(key))grouped.set(key,[]);grouped.get(key).push(u)});
    return `<div class="wrap uff-transactions">
      <header class="uff-tx-title"><div><span class="uff-wire-kicker">UNITED FLAG FOOTBALL · SEASON ${roman(LEAGUE.season)}</span><h1>${archive?"Transaction archive":"Transactions"}</h1><p>${archive?"Historical records · dates as imported, not independently verified.":"Signings, demands, releases and staff promotions."}</p></div><span class="uff-tx-total"><b>${list.length}</b> ${list.length===1?"record":"records"}</span></header>
      <nav class="uff-tx-filters" aria-label="Transaction filters">${filters.map(([key,label])=>`<a href="#/updates/${key}" class="${key===updatesFilter?"active":""}" ${key===updatesFilter?'aria-current="page"':""}>${label}</a>`).join("")}</nav>
      ${list.length ? [...grouped].map(([date,rows])=>`<section class="uff-tx-group"><header><h2>${date?esc(fmtDate(date)):"Date not recorded"}</h2><span>${rows.length} ${rows.length===1?"move":"moves"}</span></header><div class="uff-wire-list">${rows.map(u=>transactionCard(u)).join("")}</div></section>`).join("") : `<div class="uff-wire uff-wire-empty"><span class="uff-wire-empty-icon">${icon("updates")}</span><div><strong>No transactions recorded</strong><p>${archive?"There are no archived transactions.":"New transactions will appear once recorded."}</p>${!archive&&ARCHIVE_FEED.length?'<a href="#/updates/archive">Browse previous transactions →</a>':""}</div></div>`}
      </div>`;
  }

  function standings() {
    const selected = location.hash.replace(/^#\/?/, "").split("/")[1] || "";
    const conferences = LEAGUE.conferences.filter(c=>!selected || slug(c.name)===selected);
    const source = (conferences.length ? conferences : LEAGUE.conferences).flatMap((c) => c.divisions.flatMap((d) => d.teams));
    const overall = [...new Set(source)].sort(standingSort);
    const overallRank = new Map(overall.map((t, i) => [t.name, i + 1]));
    const games = Math.round(overall.reduce((n, t) => n + t.w + t.l, 0) / 2);
    const playoffCut = Math.max(1, Math.min(Number(LEAGUE.home?.playoffCut) || Math.min(10, overall.length), overall.length));
    const leader = overall[0];
    const topCards = overall.slice(0, 5).map((t, i) => `<a class="standings-leader-card ${i === 0 ? "is-first" : ""}" href="#/teams/${slug(t.name)}"><span class="standings-leader-rank">${i + 1}</span>${teamLogo(t, "md")}<span><strong>${esc(t.name)}</strong><small>${t.w}-${t.l} · ${pct(t)} · ${diff(t)}</small></span></a>`).join("");
    return `
      <div class="wrap">
        <section class="standings-hero"><div><span class="league-eyebrow">UFF / SEASON ${roman(LEAGUE.season)} STANDINGS</span><h1>Standings</h1><p>${games ? "Every official result, sorted by winning percentage and point differential." : "The official table is ready for the season. Records will update as games are finalized."}</p></div><div class="standings-hero-stats"><span><b>${leader ? `${leader.w}-${leader.l}` : "—"}</b><small>leader record</small></span><span><b>${playoffCut}</b><small>playoff line</small></span><span><b>${games}</b><small>games logged</small></span></div></section>
        <nav class="division-tabs" aria-label="Standings navigation"><a href="#/standings" class="active">Standings</a><a href="#/playoff">Playoff bracket</a><a href="#/scores">Scores by series</a></nav>
        <section class="standings-leaders"><div class="standings-section-kick"><span class="league-eyebrow">POWERBOARD</span><b>Top of the table</b><small>Ranked by record, then point differential</small></div><div class="standings-leader-grid">${topCards}</div></section>
        <div class="conference-filter" aria-label="Filter conference"><a class="${!selected?"active":""}" href="#/standings">All</a>${LEAGUE.conferences.map(c=>`<a class="${selected===slug(c.name)?"active":""}" href="#/standings/${slug(c.name)}">${esc(c.name)}</a>`).join("")}</div>
        ${(conferences.length ? conferences : LEAGUE.conferences).map((c) => `
          <section class="conf-block">
            <h2 class="conf-title">${c.name}<small>${c.divisions.reduce((n, d) => n + d.teams.length, 0)} teams${overall.filter((t) => t.conference === c.name).length ? ` · best seed #${Math.min(...overall.filter((t) => t.conference === c.name).map((t) => overallRank.get(t.name)))}` : ""}</small></h2>
            ${c.divisions.map((d) => `
              <div class="card table-card">
                <div class="table-title standings-division-title"><span>${d.name}</span><small>Playoff line after seed ${playoffCut}</small></div>
                <div class="table-scroll">
                  <table class="standings">
                    <thead>
                      <tr>
                        <th class="rank">OVR</th><th class="team-col">Team</th>
                        <th>REC</th><th>PCT</th><th>PF</th><th>PA</th><th>DIFF</th><th>STRK</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${[...d.teams].sort(standingSort).map((t, i) => `
                        <tr class="${overallRank.get(t.name) <= playoffCut ? "is-playoff" : "is-bubble"}">
                          <td class="rank"><span class="standings-rank">${overallRank.get(t.name) || "—"}</span></td>
                          <td class="team-col">
                            <a href="#/teams/${slug(t.name)}" class="team-cell">${teamLogo(t)}<span>${t.name}</span>${disbandedTag(t)}</a>
                          </td>
                          <td><b class="standings-record">${t.w}-${t.l}</b></td><td>${pct(t)}</td>
                          <td>${t.pf}</td><td>${t.pa}</td><td>${diff(t)}</td><td>${t.streak}</td>
                        </tr>`).join("")}
                    </tbody>
                  </table>
                </div>
              </div>`).join("")}
          </section>`).join("")}
      </div>`;
  }

  let awardsSeason = LEAGUE.season;

  function awardCard(a, winners) {
    const raw = winners[a.code];
    const head = `
        <div class="award-head">
          <span class="award-icon">${icon(a.icon || "scores")}</span>
          <div>
            <div class="award-code">${a.code.replace(/_/g, " ")}</div>
            <div class="award-name">${a.name}</div>
          </div>
        </div>`;

    if (Array.isArray(raw)) {
      // Several winners; repeated names are counted
      const counts = new Map();
      raw.forEach((n) => { const name = aliasName(n); counts.set(name, (counts.get(name) || 0) + 1); }); // "N4W" and "n4w" count together
      return `
      <div class="card award-card ${a.featured ? "featured" : ""}">
        ${head}
        <ul class="winner-list">
          ${[...counts].map(([n, c]) => `<li>${playerArt(n)}${playerLink(n)}${c > 1 ? `<span class="win-count">&times;${c}</span>` : ""}</li>`).join("")}
        </ul>
      </div>`;
    }

    const w = typeof raw === "string" && raw !== "N/A" ? { player: raw } : raw;
    const t = w && w.team && TEAMS.find((x) => x.name === w.team);
    const title = w && (w.player || w.team);
    const sub = w && (w.player ? w.team : w.record ? `${w.record} record` : "");
    return `
      <div class="card award-card ${a.featured ? "featured" : ""}">
        ${head}
        ${raw === "N/A"
          ? `<p class="award-empty">Not awarded</p>`
          : w
          ? `<div class="award-winner">
              ${w.player ? playerArt(w.player) : ""}
              ${t ? teamLogo(t, "md") : w && w.team && Object.keys(LEAGUE.pastTeams || {}).some((n) => n.toLowerCase() === w.team.toLowerCase()) ? anyTeamLogo(w.team, "md") : ""}
              <div>
                <div class="winner-name">${w.player ? playerLink(w.player) : title}</div>
                ${sub ? `<div class="muted small">${sub}</div>` : ""}
              </div>
            </div>`
          : `<p class="award-empty">Not yet awarded</p>`}
      </div>`;
  }

  function awards() {
    const winners = LEAGUE.awardWinners[awardsSeason] || {};
    const seasons = Array.from({ length: LEAGUE.season }, (_, i) => i + 1);
    const featured = LEAGUE.awards.filter((a) => a.featured);
    const rest = LEAGUE.awards.filter(
      (a) => !a.featured && !(a.optional && awardsSeason < LEAGUE.season && !winners[a.code])
    );
    return `
      <div class="wrap">
        <div class="page-head page-head--row">
          <div>
            <h1>Awards</h1>
            <p class="muted">Season honors and player of the year awards</p>
          </div>
          <select id="awardSeason" class="select" aria-label="Season">
            ${seasons.map((s) => `<option value="${s}" ${s === awardsSeason ? "selected" : ""}>Season ${s}</option>`).join("")}
          </select>
        </div>
        ${awardsSeason === LEAGUE.season ? candidatesSection() : ""}
        ${awardsSeason === LEAGUE.season ? `<div class="section-head section-head--left"><h2>${icon("awards", "accent")} Season ${LEAGUE.season} Awards</h2></div>` : ""}
        <div class="award-grid award-grid--featured">${featured.map((a) => awardCard(a, winners)).join("")}</div>
        <div class="award-grid">${rest.map((a) => awardCard(a, winners)).join("")}</div>
      </div>`;
  }

  /* ---------- Legacy ---------- */

  // Score each player from their honor counts (legacy.players in data.js).
  /* ---------- All-Flag teams (saved on Admin -> All-Flag) ---------- */

  const AF_CODE = { 1: "FIRST_TEAM", 2: "SECOND_TEAM", 3: "THIRD_TEAM" };
  const AF_TIER = { 1: "1st", 2: "2nd", 3: "3rd" };
  let afByPlayer = null;
  // Every pick by player: Map(site name lowercased -> { name, picks: [{ season, tier, side, pos, team }] })
  function allFlagByPlayer() {
    if (afByPlayer) return afByPlayer;
    afByPlayer = new Map();
    Object.entries(SAVED.allFlag || {}).forEach(([season, picks]) => picks.forEach((p) => {
      const name = aliasName(p.player);
      const key = name.toLowerCase();
      if (!afByPlayer.has(key)) afByPlayer.set(key, { name, picks: [] });
      afByPlayer.get(key).picks.push({ ...p, season: Number(season) });
    }));
    return afByPlayer;
  }
  // { FIRST_TEAM: [6, 7], THIRD_TEAM: [6, 6] } (one entry per pick)
  function allFlagSeasons(name) {
    const out = {};
    const hit = allFlagByPlayer().get(aliasName(name).toLowerCase());
    (hit ? hit.picks : []).forEach((p) => (out[AF_CODE[p.tier]] = out[AF_CODE[p.tier]] || []).push(p.season));
    return out;
  }
  // Legacy honor counts with All-Flag picks added. Only seasons from `allFlagCountsFrom` on add points:
  // the counts in data.js already include the seasons before it (those still show on the All-Flag and player pages).
  function withAllFlag(name, honors) {
    const from = LEAGUE.legacy.allFlagCountsFrom || 1;
    const out = { ...honors };
    Object.entries(allFlagSeasons(name)).forEach(([code, seasons]) => {
      const counted = seasons.filter((s) => s >= from).length;
      if (counted) out[code] = (honors[code] || 0) + counted;
    });
    return out;
  }
  // Team code from the post (":SIN:") -> logo + name when the site knows the team
  function allFlagTeam(code) {
    const t = TEAMS.find((x) => x.code && x.code.toUpperCase() === code);
    const name = t ? t.name : (LEAGUE.allFlagTeamCodes || {})[code];
    return { logo: anyTeamLogo(name || ""), name: name || code };
  }

  let allFlagSeason = null;
  function allFlagPage() {
    const seasons = Object.keys(SAVED.allFlag || {}).map(Number).sort((a, b) => b - a);
    const head = (sub, extra = "") => `
      <div class="page-head page-head--row">
        <div><h1 class="title-icon">${icon("star")}All-Flag Teams</h1><p class="muted">${sub}</p></div>${extra}
      </div>`;
    if (!seasons.length) return `<div class="wrap">${head("The best player at every spot, every season.")}${empty("No All-Flag teams yet", "They'll show up here once they're posted.")}</div>`;
    const s = seasons.includes(allFlagSeason) ? allFlagSeason : seasons[0];
    const picks = SAVED.allFlag[s];
    return `
      <div class="wrap">
        ${head(`The best player at every spot in Season ${s}.`, `
          <select id="allFlagSeason" class="select" aria-label="Season">
            ${seasons.map((x) => `<option value="${x}" ${x === s ? "selected" : ""}>Season ${x}</option>`).join("")}
          </select>`)}
        ${[1, 2, 3].filter((t) => picks.some((p) => p.tier === t)).map((t) => `
          <section class="af-tier af-tier--${t}">
            <h2 class="conf-title">${AF_TIER[t]} Team All-Flag</h2>
            <div class="af-sides">
              ${["offense", "defense"].map((side) => {
                const list = picks.filter((p) => p.tier === t && p.side === side);
                return list.length ? `
                  <div class="card af-card">
                    <div class="table-title">${side === "offense" ? "Offense" : "Defense"}</div>
                    ${list.map((p) => {
                      const team = allFlagTeam(p.team);
                      return `
                        <div class="af-row">
                          <span class="af-pos">${esc(p.pos)}</span>
                          ${team.logo}
                          <span class="af-name">${playerLink(aliasName(p.player))}</span>
                          <span class="af-team">${esc(team.name)}</span>
                        </div>`;
                    }).join("")}
                  </div>` : "";
              }).join("")}
            </div>
          </section>`).join("")}
      </div>`;
  }

  function computeLegacy() {
    const value = {};
    LEAGUE.legacy.points.forEach((g) => g.codes.forEach((c) => (value[c] = g.value)));
    const order = LEAGUE.legacy.points.flatMap((g) => g.codes);
    const rankOf = (c) => (order.includes(c) ? order.indexOf(c) : order.length);

    // All-Flag picks (Admin -> All-Flag) on top of the counts in data.js; players who only have All-Flag picks join too
    const players = LEAGUE.legacy.players.map((p) => ({ ...p, honors: withAllFlag(p.name, p.honors) }));
    allFlagByPlayer().forEach(({ name }, key) => {
      if (players.some((p) => aliasName(p.name).toLowerCase() === key)) return;
      const honors = withAllFlag(name, {});
      if (Object.keys(honors).some((c) => value[c])) players.push({ name, honors });
    });
    // Team Halls of Fame (data.js teamHof): one TEAM_HOF honor for being in any team's Hall of Fame (once, however many teams)
    new Set(Object.values(teamHofMap()).flatMap((list) => Object.keys(list).map((n) => aliasName(n)))).forEach((n) => {
      const key = n.toLowerCase();
      let p = players.find((x) => aliasName(x.name).toLowerCase() === key);
      if (!p) players.push((p = { name: n, honors: {} }));
      p.honors = { ...p.honors, TEAM_HOF: 1 };
    });

    const list = players.map((p) => {
      const honors = Object.entries(p.honors).sort((a, b) => rankOf(a[0]) - rankOf(b[0]));
      const score = honors.reduce((sum, [code, n]) => sum + (value[code] || 0) * n, p.bonus || 0);
      return {
        name: p.name,
        hof: LEAGUE.legacy.hallOfFame.some((n) => n.toLowerCase() === p.name.toLowerCase()),
        score,
        tier: LEAGUE.legacy.tiers.find((t) => score >= t.min),
        honors: honors.map(([code, n]) => ({ code, n, scored: code in value }))
      };
    });
    // Hall of Famers rank above everyone, then highest legacy score first
    list.sort((a, b) => b.hof - a.hof || b.score - a.score || a.name.localeCompare(b.name));
    list.forEach((p, i) => {
      const prev = list[i - 1];
      p.rank = prev && p.score === prev.score && p.hof === prev.hof ? prev.rank : i + 1;
    });
    return list;
  }

  const tierBadge = (t) => `<span class="tier tier--${t.color}">${t.name}</span>`;
  const hofBadge = `<span class="tier tier--hof">${icon("legacy")}Hall of Fame</span>`;

  function legacyRows(list) {
    if (!list.length) return `<div class="empty"><h3>No players found</h3><p>Try a different name.</p></div>`;
    return list.map((p) => `
      <div class="card legacy-row">
        <span class="legacy-rank">${p.rank}</span>
        <div class="legacy-main">
          <div class="legacy-name">${playerLink(p.name)}${p.hof ? hofBadge : p.tier ? tierBadge(p.tier) : ""}</div>
          <div class="legacy-honors">
            ${p.honors.map((h) => `
              <span class="honor ${h.scored ? "" : "honor--unscored"}" ${h.scored ? "" : 'title="Not counted toward legacy yet"'}>
                ${LEAGUE.legacy.labels[h.code] || h.code.replace(/_/g, " ")}${h.n > 1 ? ` <b>&times;${h.n}</b>` : ""}
              </span>`).join("")}
          </div>
        </div>
        <div class="legacy-score"><span class="num">${p.score}</span><span class="eyebrow">pts</span></div>
      </div>`).join("");
  }

  let legacyList = [];

  // ---- NOVA legacy leaderboard (from the Discord bot): a top-3 podium, then searchable rows with tier filters ----
  // The bot sends tiers as text like "VETERAN (400+)" or "HALL OF FAME (INDUCTEES)"; novaTier() turns that into
  // the site's tier colours and a tidy label.
  const NOVA_SHOWN = 25;
  const nova = { rows: [], q: "", tier: "all", all: false };
  function novaTier(text) {
    const s = String(text || "");
    const key = s.split("(")[0].toLowerCase().replace(/[^a-z]/g, "");
    const cls = /hall|hof/.test(key) ? "hof" : key;
    const label = cls === "hof" ? "Hall of Fame" : cls === "allpro" ? "All-Pro" : s.split("(")[0].trim().toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
    const min = (s.match(/\(([^)]*\d[^)]*)\)/) || [])[1] || "";
    return { cls, label, min };
  }
  const novaPill = (t) => `<span class="lgx-tier tier tier--${esc(t.cls)}">${t.cls === "hof" ? icon("legacy") : ""}${esc(t.label)}</span>`;
  function novaMatches() {
    const q = nova.q.trim().toLowerCase();
    return nova.rows.filter((p) => (nova.tier === "all" || p.t.cls === nova.tier) && (!q || p.name.toLowerCase().includes(q)));
  }
  function novaListHtml() {
    const list = novaMatches();
    if (!list.length) return `<p class="lgx-none">No players match${nova.q.trim() ? ` "${esc(nova.q.trim())}"` : ""}.</p>`;
    const top = nova.rows[0] ? Math.max(1, nova.rows[0].score) : 1;
    const filtered = nova.q.trim() || nova.tier !== "all";
    const shown = nova.all || filtered ? list : list.slice(0, NOVA_SHOWN);
    return `
      <div class="lgx-rows" role="list">${shown.map((p) => `
        <div class="lgx-row${p.rank <= 3 ? ` lgx-row--top lgx-row--${p.rank}` : ""}" role="listitem">
          <span class="lgx-rank">${p.rank}</span>
          ${playerArt(p.name)}
          <div class="lgx-who">${playerLink(p.name)}${novaPill(p.t)}</div>
          <div class="lgx-score"><b>${p.score}</b><span class="lgx-bar"><i style="width:${Math.max(4, Math.round((p.score / top) * 100))}%"></i></span></div>
          <div class="lgx-honors"><span class="lgx-stat" title="Crowns">${icon("awards")}<b>${p.crowns}</b></span><span class="lgx-stat" title="Titles">${icon("scores")}<b>${p.titles}</b></span></div>
        </div>`).join("")}
      </div>
      ${shown.length < list.length ? `<button type="button" class="lgx-more" data-nova-more="1">Show all ${list.length} players</button>` : ""}`;
  }
  // Admin -> Legacy Editor changes over the Nova board: new numbers, a set tier, hidden players, players added by
  // hand. A changed score re-tiers the player by points unless a tier was picked; the board re-orders by points.
  const LEGACY_TIER_TEXT = { hof: "HALL OF FAME (INDUCTEES)", veteran: "VETERAN (400+)", allpro: "ALLPRO (250+)", pro: "PRO (100+)", unranked: "UNRANKED" };
  const tierByScore = (s) => (s >= 400 ? "veteran" : s >= 250 ? "allpro" : s >= 100 ? "pro" : "unranked");
  function applyLegacyEdits(rows) {
    const edits = (SAVED.legacyEdits || []).filter((e) => e && typeof e.player === "string" && e.player);
    if (!edits.length) return rows;
    const keyOf = legacyKey;
    // An edit whose name isn't on the board goes to the one board name a letter off ("Pacablly" is the bot's "pacabilly")
    const onBoard = new Set(rows.map((p) => keyOf(p.name)));
    const byName = new Map();
    edits.forEach((e) => {
      const k = keyOf(e.player);
      const near = onBoard.has(k) ? null : legacyNearest(e.player, rows.map((p) => p.name));
      byName.set(near ? keyOf(near) : k, near ? { ...e, rename: true } : e);
    });
    const done = new Set();
    const num = (v, keep) => (Number.isSafeInteger(v) && v >= 0 ? v : keep);
    const out = rows.map((p) => {
      const k = keyOf(p.name), e = byName.get(k);
      if (!e) return p;
      done.add(k); done.add(keyOf(e.player));
      if (e.hide) return null;
      const score = num(e.score, p.score);
      const tier = LEGACY_TIER_TEXT[e.tier] || (/hall|hof/i.test(p.tier) || score === p.score ? p.tier : LEGACY_TIER_TEXT[tierByScore(score)]);
      return { ...p, name: e.rename ? e.player : p.name, score, crowns: num(e.crowns, p.crowns), titles: num(e.titles, p.titles), tier, tierSet: !!LEGACY_TIER_TEXT[e.tier] };
    }).filter(Boolean);
    edits.forEach((e) => {
      const k = keyOf(e.player);
      if (done.has(k) || e.hide || !Number.isSafeInteger(e.score)) return;
      done.add(k);
      out.push({ name: e.player, score: e.score, crowns: num(e.crowns, 0), titles: num(e.titles, 0), tier: LEGACY_TIER_TEXT[e.tier] || LEGACY_TIER_TEXT[tierByScore(e.score)], tierSet: !!LEGACY_TIER_TEXT[e.tier], rank: Infinity });
    });
    return out.sort((a, b) => b.score - a.score || a.rank - b.rank).map((p, i) => ({ ...p, rank: i + 1 }));
  }
  // The only name in `names` one letter away from `name` (added, dropped or changed), for names of 6+ letters
  function legacyNearest(name, names) {
    const a = String(name || "").toLowerCase();
    if (a.length < 6) return null;
    const close = (b) => {
      if (Math.abs(a.length - b.length) > 1 || a === b) return false;
      let i = 0, j = 0, diff = 0;
      while (i < a.length && j < b.length) {
        if (a[i] === b[j]) { i++; j++; continue; }
        if (++diff > 1) return false;
        if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
      }
      return diff + (a.length - i) + (b.length - j) <= 1;
    };
    const hits = names.filter((n) => close(String(n).toLowerCase()));
    return hits.length === 1 ? hits[0] : null;
  }
  // Board rows that are one player (a rename or fuse on Admin -> Players: "dokey" is splndd) become one row:
  // their points, crowns and titles add up, and the tier follows the new total (Hall of Fame stays Hall of Fame)
  function legacyFuse(rows) {
    const groups = new Map();
    rows.forEach((p) => { const k = legacyKey(p.name); groups.set(k, (groups.get(k) || []).concat(p)); });
    if (groups.size === rows.length) return rows;
    const out = [...groups.entries()].map(([k, list]) => {
      if (list.length === 1) return list[0];
      const name = (list.find((p) => p.name.toLowerCase() === k) || {}).name || (verifiedIdentity(list[0].name) || {}).name || aliasName(list[0].name);
      const score = list.reduce((n, p) => n + p.score, 0);
      const hof = list.find((p) => /hall|hof/i.test(p.tier));
      return { name, rank: Math.min(...list.map((p) => p.rank)), score, crowns: list.reduce((n, p) => n + p.crowns, 0), titles: list.reduce((n, p) => n + p.titles, 0),
        tier: hof ? hof.tier : LEGACY_TIER_TEXT[tierByScore(score)], fused: list.map((p) => p.name) };
    });
    return out.sort((a, b) => b.score - a.score || a.rank - b.rank).map((p, i) => ({ ...p, rank: i + 1 }));
  }
  // The Nova bot's board as it sent it, checked
  const novaRawRows = () => (Array.isArray(novaLegacyData?.players) ? novaLegacyData.players.filter((p) => p && typeof p.name === "string" && Number.isSafeInteger(p.rank) && Number.isSafeInteger(p.score) && typeof p.tier === "string" && Number.isSafeInteger(p.crowns) && Number.isSafeInteger(p.titles)).sort((a, b) => a.rank - b.rank) : []);
  // The Legacy board as the Legacy page shows it: the Nova bot's board, fused accounts joined, Admin -> Legacy Editor changes on top
  function legacyBoard() {
    const raw = novaRawRows();
    return raw.length ? applyLegacyEdits(legacyFuse(raw)) : [];
  }
  // A player's spot on that board, with their class ("Pro", "Hall of Fame"...)
  function legacyBoardEntry(name) {
    const k = legacyKey(name);
    const p = legacyBoard().find((r) => legacyKey(r.name) === k);
    if (!p) return null;
    const hofNames = new Set((LEAGUE.legacy.boardHallOfFame || []).map((n) => legacyKey(n)));
    const t = !p.tierSet && hofNames.has(k) ? { cls: "hof", label: "Hall of Fame" } : novaTier(p.tier);
    return { ...p, hof: t.cls === "hof", className: t.label };
  }
  function novaBoard(rows) {
    const hofNames = new Set((LEAGUE.legacy.boardHallOfFame || []).map((n) => aliasName(n).toLowerCase()));
    const isHof = (n) => hofNames.has(String((verifiedIdentity(n) || {}).name || aliasName(n)).toLowerCase());
    // a tier picked on Admin -> Legacy Editor wins over the board's Hall of Fame list
    nova.rows = rows.map((p) => ({ ...p, t: !p.tierSet && isHof(p.name) ? { cls: "hof", label: "Hall of Fame", min: "" } : novaTier(p.tier) }));
    const counts = {};
    nova.rows.forEach((p) => { counts[p.t.cls] = counts[p.t.cls] || { t: p.t, n: 0 }; counts[p.t.cls].n++; });
    if (nova.tier !== "all" && !counts[nova.tier]) nova.tier = "all";
    const podium = nova.rows.slice(0, 3);
    return `
      <section class="lgx">
        <header class="lgx-head">
          <div><span class="lgx-kicker">NOVA · Discord leaderboard</span><h2>Legacy rankings</h2></div>
          <span class="lgx-count"><b>${nova.rows.length}</b> players ranked</span>
        </header>
        <div class="lgx-podium">${podium.map((p) => `
          <article class="lgx-podium-card lgx-podium-card--${p.rank}">
            <span class="lgx-medal">${p.rank}</span>
            ${playerArt(p.name)}
            <h3>${playerLink(p.name)}</h3>
            ${novaPill(p.t)}
            <div class="lgx-podium-score"><b>${p.score}</b><small>legacy pts</small></div>
            <div class="lgx-podium-stats"><span><b>${p.crowns}</b> crown${p.crowns === 1 ? "" : "s"}</span><span><b>${p.titles}</b> title${p.titles === 1 ? "" : "s"}</span></div>
          </article>`).join("")}
        </div>
        <div class="lgx-tools">
          <label class="search lgx-search">${icon("search")}<input id="novaSearch" type="search" placeholder="Find a player…" autocomplete="off" value="${esc(nova.q)}"></label>
          <div class="lgx-filter" role="group" aria-label="Filter by tier">
            <button type="button" data-nova-tier="all" aria-pressed="${nova.tier === "all"}">All <b>${nova.rows.length}</b></button>
            ${Object.values(counts).map(({ t, n }) => `<button type="button" data-nova-tier="${esc(t.cls)}" aria-pressed="${nova.tier === t.cls}"><i class="tier--${esc(t.cls)}"></i>${esc(t.label)}${t.min ? ` <small>${esc(t.min)}</small>` : ""} <b>${n}</b></button>`).join("")}
          </div>
        </div>
        <div class="lgx-head-row" aria-hidden="true"><span>#</span><span></span><span>Player</span><span>Score</span><span>Crowns · Titles</span></div>
        <div id="novaList">${novaListHtml()}</div>
      </section>`;
  }

  function legacy() {
    const show = LEAGUE.legacy.showPlayers;
    legacyList = show ? computeLegacy() : [];
    const novaRowsRaw=Array.isArray(novaLegacyData?.players)?novaLegacyData.players.filter(p=>p&&typeof p.name==="string"&&Number.isSafeInteger(p.rank)&&Number.isSafeInteger(p.score)&&typeof p.tier==="string"&&Number.isSafeInteger(p.crowns)&&Number.isSafeInteger(p.titles)).sort((a,b)=>a.rank-b.rank):[];
    const novaRows = novaRowsRaw.length ? legacyBoard() : [];
    const points = LEAGUE.legacy.points.map((g) => `<div class="lgx-point"><b>${g.value}</b><span>${g.label}</span></div>`).join("");
    return `
      <div class="wrap">
        <div class="page-head">
          <h1 class="title-icon">${icon("legacy")}Legacy</h1>
          <p class="muted legacy-desc">All-time player legacy: season awards, UFB titles, crowns, flag titles and all-flag honors, each worth points every time it's earned.</p>
          <details class="lgx-rules"><summary>How legacy points work</summary><div class="lgx-points">${points}</div></details>
        </div>
        ${novaRows.length? `${novaBoard(novaRows)}<h2>Website legacy archive</h2>`:""}
        <div class="tier-row">
          <span class="tier tier--hof">${icon("legacy")}Hall of Fame <span>Inductees</span></span>
          ${LEAGUE.legacy.tiers.map((t) => `<span class="tier tier--${t.color}">${t.name} <span>${t.min}+</span></span>`).join("")}
        </div>
        ${show
          ? `<label class="search">
              ${icon("search")}
              <input id="legacySearch" type="search" placeholder="Search players..." autocomplete="off">
            </label>
            <div id="legacyList" class="legacy-list">${legacyRows(legacyList)}</div>`
          : empty("Player rankings coming soon", "Legacy scores will be posted once player records are finalized.")}
      </div>`;
  }

  /* ---------- Schedule ---------- */

  let scheduleWeek = LEAGUE.schedule.length ? LEAGUE.schedule[0].week : 1;

  function matchupType(a, b) {
    if (!a || !b) return { label: "Exhibition", cls: "nonconf" };
    if (a.conference !== b.conference) return { label: "Non-conference", cls: "nonconf" };
    if (a.division !== b.division) return { label: "Conference", cls: "conf" };
    return { label: "Division", cls: "div" };
  }

  const BOX = {
    passing: { label: "Passing", cols: [["C/ATT", (r) => `${r.comp}/${r.att}`], ["YDS", "yds"], ["TD", "td"], ["INT", "int"], ["RTG", "rtg"], ["CMP%", "cmpPct"], ["AVG", "avg"], ["LNG", "lng"], ["SCKD", "sacked"]] },
    rushing: { label: "Rushing", cols: [["ATT", "att"], ["YDS", "yds"], ["TD", "td"], ["YPC", "ypc"], ["FUM", "fum"], ["20+", "plus20"], ["LNG", "lng"], ["PRE", "pre"]] },
    receiving: { label: "Receiving", cols: [["TGT", "tgt"], ["REC", "rec"], ["YDS", "yds"], ["TD", "td"], ["DROP", "drop"], ["LNG", "lng"]] },
    defense: { label: "Defense", cols: [["TAK", "tak"], ["TFL", "tfl"], ["SCK", "sck"], ["SAF", "saf"], ["INT", "int"], ["PBU", "pbu"], ["PRE", "pre"], ["TD", "td"], ["YDA", "yda"], ["TDA", "tda"], ["DB RTG", "dbRtg"]] }
  };

  function boxScore(g, teams, open) {
    return `
      <div class="box" ${open ? "" : "hidden"}>
        ${g.box.map((side, i) => {
          const groups = Object.keys(BOX).filter((k) => side && side[k] && side[k].length);
          return `
            <div class="box-team">
              <div class="box-team-head">${teamLogo(teams[i])}<span>${teams[i].name}</span>
                <span class="muted small">${groups.reduce((n, k) => n + side[k].length, 0) ? "" : "No stats recorded"}</span></div>
              ${groups.map((k) => `
                <div class="table-scroll">
                  <table class="box-table">
                    <thead><tr><th class="team-col">${BOX[k].label}</th>${BOX[k].cols.map(([h]) => `<th>${h}</th>`).join("")}</tr></thead>
                      <tbody>${side[k].map((r) => `
                      <tr><td class="team-col">${playerLink(r.player)}</td>${BOX[k].cols.map(([, f]) => `<td>${(typeof f === "function" ? f(r) : f === "dbRtg" ? dbRating(r) : r[f]) ?? "&mdash;"}</td>`).join("")}</tr>`).join("")}
                    </tbody>
                  </table>
                </div>`).join("")}
            </div>`;
        }).join("")}
      </div>`;
  }

  // The newest VOD posted for a game (Admin -> VODs)
  const gameVod = (id) => (SAVED.vods || []).find((v) => v.gameId === id);

  function gameCard(g, open) {
    const openBox = open === true; // only the admin preview opens it (pages call .map(gameCard), which passes an index)
    const [a, b] = g.teams.map((n) => TEAMS.find((t) => t.name === n) || { name: n });
    const type = matchupType(a.slug && a, b.slug && b);
    const final = Array.isArray(g.score);
    const pt = ptGame(g.id); // a primetime game: gold card, its badge and both teams' seeds
    const side = (t, i) => {
      const won = final && g.score[i] > g.score[1 - i];
      return `
        <a class="game-team ${i ? "game-team--right" : ""} ${final && !won ? "lost" : ""}" ${t.slug ? `href="#/teams/${t.slug}"` : ""}>
          ${teamLogo(t, "md")}
          <span>
            <span class="game-team-name">${ptSeed(pt, i)}${t.name}</span>
            ${t.slug ? `<span class="muted small">${t.w}-${t.l}</span>` : ""}
          </span><strong class="ref-side-score">${final ? g.score[i] : "—"}</strong>
        </a>`;
    };
    return `
      <div class="card game-card ${pt ? "game-card--pt" : ""}">
        <div class="game-top">
          <span class="game-id">${g.id}${pt ? ptBadge(pt) : ""}</span>
          <span class="game-type game-type--${type.cls}">${type.label}</span>
        </div>
        <div class="game-row">
          ${side(a, 0)}
          <div class="game-mid">${final ? `<span class="game-score">${g.score[0]}<span class="muted">-</span>${g.score[1]}</span>` : `<span class="game-vs">vs</span>`}</div>
          ${side(b, 1)}
        </div>
        <div class="game-foot">
          ${icon("clock", "sm")}
          ${final ? `Final${g.date ? ` &middot; ${fmtDate(g.date)}` : ""}` : g.time || "No game time set yet"}
          ${final && g.potg ? `<span class="potg">${icon("scores", "sm")}Player of the Game: <strong>${playerLink(g.potg)}</strong></span>` : ""}
        </div>
        ${(() => {
          const hasBox = final && g.box;
          const vod = gameVod(g.id);
          // A live stream tied to this game (Admin -> Live Streams), playable right in the card
          const live = (SAVED.streams || []).find((s) => s.gameId === g.id && streamEmbed(s.url));
          const vodEmbed = vod && streamEmbed(vod.url);
          if (!hasBox && !vod && !live) return "";
          return `
            <div class="game-actions">
              ${hasBox ? `<button type="button" class="box-toggle ${openBox ? "open" : ""}" data-box-toggle aria-expanded="${openBox}">Box score</button>` : ""}
              ${live ? `<button type="button" class="box-toggle watch-btn" data-watch="${esc(streamEmbed(live.url))}" aria-expanded="false" title="${esc(live.title)}"><span class="live-dot"></span>Watch live</button>` : ""}
              ${vodEmbed ? `<button type="button" class="box-toggle watch-btn" data-watch="${esc(vodEmbed)}" aria-expanded="false" title="${esc(vod.title)}">&#9654; Stream</button>`
                : vod ? `<a class="box-toggle vod-btn" href="${esc(vod.url)}" target="_blank" rel="noopener" title="${esc(vod.title)}">&#9654; VOD</a>` : ""}
            </div>
            ${live || vodEmbed ? `<div class="watch" hidden><div class="live-frame"><iframe title="Game stream" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div></div>` : ""}
            ${hasBox ? boxScore(g, [a, b], openBox) : ""}`;
        })()}
      </div>`;
  }

  // Weeks that have final games, newest week first, keeping only the finals
  function finalWeeks() {
    return LEAGUE.schedule
      .map((wk) => ({ ...wk, games: wk.games.filter((g) => Array.isArray(g.score)) }))
      .filter((wk) => wk.games.length)
      .reverse();
  }

  // Automatic Player of the Series: add each player's fantasy-weighted production
  // across every official game in the series. It stays pending until every scheduled
  // game in that series is final, so an unfinished series cannot crown a winner early.
  function playerOfSeries(series) {
    const weeks = LEAGUE.schedule.filter((wk) => Number(wk.series) === Number(series));
    const games = weeks.flatMap((wk) => wk.games || []).filter((g) => !g.exhibition);
    if (!games.length) return null;
    const complete = games.every((g) => Array.isArray(g.score));
    if (!complete) return { complete: false, games: games.length, played: games.filter((g) => Array.isArray(g.score)).length };
    const totals = new Map();
    games.forEach((g) => (g.box || []).forEach((side) =>
      ["passing", "rushing", "receiving", "defense"].forEach((group) =>
        (side?.[group] || []).forEach((line) => {
          if (!line?.player) return;
          const key = aliasName(line.player).toLowerCase();
          const p = totals.get(key) || { player: aliasName(line.player), groups: {} };
          p.groups[group] = addLine(p.groups[group] || { player: p.player }, line);
          totals.set(key, p);
        })
      )
    ));
    const ranked = [...totals.values()].map((p) => ({
      ...p,
      points: Object.entries(p.groups).reduce((n, [group, row]) => n + fantasyPoints(group, row), 0),
    })).filter((p) => p.points > 0).sort((a, b) => b.points - a.points || a.player.localeCompare(b.player));
    if (!ranked.length) return { complete: true, games: games.length, winners: [] };
    const top = Math.round(ranked[0].points * 10) / 10;
    return { complete: true, games: games.length, winners: ranked.filter((p) => Math.round(p.points * 10) / 10 === top), points: top };
  }

  function playerOfSeriesCard(series) {
    const result = playerOfSeries(series);
    if (!result) return "";
    if (!result.complete) return `<div class="card" style="margin:14px 0;padding:16px"><strong>Player of the Series</strong><p class="muted small">Award posts after all ${result.games} official games are final (${result.played}/${result.games} complete).</p></div>`;
    if (!result.winners.length) return "";
    return `<div class="card" style="margin:14px 0;padding:16px"><div class="eyebrow">SERIES ${roman(series)} AWARD</div><h2 style="margin:4px 0 2px">Player of the Series</h2><p>${result.winners.map((p) => playerLink(p.player)).join(" &middot; ")}</p><p class="muted small">Best combined official-game production · ${result.points} fantasy points</p></div>`;
  }

  function recapPreviewPage() {
    const g=window.UFF_RECAP_EXAMPLE;
    if(!g)return empty("Preview unavailable","Reload the page.");
    const teams=g.teams.map(n=>TEAMS.find(t=>t.name.toLowerCase()===n.toLowerCase())||{name:n});
    const groupLabels={passing:"Passing",rushing:"Rushing",receiving:"Receiving",defense:"Defense"};
    const statCard=(name,sub,metric,description)=>`<div class="recap-highlight"><div class="recap-highlight-label">${sub}</div><strong>${esc(name)}</strong><b>${metric}</b><small>${description}</small></div>`;
    const leaders=(key,field)=>g.box.flatMap(b=>b[key]||[]).sort((a,b)=>b[field]-a[field])[0];
    const qb=leaders("passing","yds"),wr=leaders("receiving","yds"),db=leaders("defense","tak");
    return `<div class="wrap recap-preview"><div class="league-eyebrow">UFF / GAME CENTER</div>${pageHead("Game recap preview","Season VII example ·  November 25, 2026 · Archive preview only")}
      <div class="recap-scoreboard"><div class="recap-status">RECAP SAMPLE · RESULT NOT VERIFIED</div><div class="recap-scoreline">${teams.map((t,i)=>`<div class="recap-side">${teamLogo(t,"lg")}<strong>${esc(t.name)}</strong><b>${g.score[i]}</b></div>`).join("")}</div><div class="recap-potg">PLAYER OF THE GAME <strong>${playerLink(g.potg)}</strong></div></div>
      <div class="recap-highlights">${statCard(qb.player,"PASSING LEADER",qb.yds+" YDS",qb.td+" touchdowns")}${statCard(wr.player,"RECEIVING LEADER",wr.yds+" YDS",wr.rec+" receptions")}${statCard(db.player,"TACKLE LEADER",db.tak+" TAK","Recorded tackles")}</div>
      <div class="card recap-totals"><strong>15 players · ${g.rowCount} stat lines · 4 stat categories</strong><p class="muted small">Score and statistics shown as supplied. The tied score needs review; this preview does not count toward standings, records or career totals.</p></div>
      ${boxScore({box:g.box},teams,true)}
      <p class="muted small">Historical sample, not a Season VIII game. <a href="#/scores">Return to Game Center</a></p></div>`;
  }
  function scores() {
    const all = finalWeeks();
    const series = [...new Set(LEAGUE.schedule.map(w=>w.series).filter(n=>Number.isInteger(n)&&n>0))].sort((a,b)=>a-b);
    const picked = Number(location.hash.split("/")[2]) || 0;
    const weeks = picked ? all.filter(w=>w.series===picked) : all;
    return `<div class="wrap scores-page">
      <div class="league-eyebrow">SEASON VIII / GAME CENTER</div>
      ${pageHead("Scores",`Season VIII · ${all.length ? "Game results" : "Preseason"}`)}
      <nav class="division-tabs" aria-label="Score series"><a href="#/scores" class="${!picked?"active":""}">All results</a>${series.map(n=>`<a href="#/scores/${n}" class="${n===picked?"active":""}">Series ${roman(n)}</a>`).join("")}<a href="#/playoff">Playoffs</a><a href="#/bowls">Past bowls</a></nav>
      ${picked ? playerOfSeriesCard(picked) : ""}
      ${weeks.length?weeks.map(wk=>`<section class="ref-week-scores"><div class="score-week-head"><h2>Week ${wk.week}</h2><span>${wk.games.length} final</span></div><div class="game-grid game-grid--tight">${wk.games.map(g=>gameCard(g)).join("")}</div></section>`).join(""):empty("Season VIII has not started","Scores will appear after the first official game. Explore previous championship results under Past Bowls.")}
    </div>`;
  }

  /* ---------- Series deadlines ---------- */
  // Every game in a series has to be played by its deadline. The Discord bot sends them and an admin can change
  // them (Admin -> Deadlines); the worker sends what to show in SAVED.deadlines. Shown in Eastern time.
  const DL_TZ = "America/New_York";
  const deadlineList = () => ((SAVED.deadlines || {}).series || []).filter((s) => s && s.deadline && Array.isArray(s.weeks));
  const deadlineFor = (week) => deadlineList().find((s) => s.weeks.includes(week));
  const etDay = (when) => new Date(when).toLocaleDateString("en-CA", { timeZone: DL_TZ });
  // "Mon, Nov 2 · 11:59 PM ET"
  const fmtDeadline = (iso) => {
    const d = new Date(iso);
    return `${d.toLocaleDateString("en-US", { timeZone: DL_TZ, weekday: "short", month: "short", day: "numeric" })} &middot; ${d.toLocaleTimeString("en-US", { timeZone: DL_TZ, hour: "numeric", minute: "2-digit" })} ET`;
  };
  // A schedule without series has one deadline a week, which the bot sends as "series" = the week number
  const deadlineName = (s) => LEAGUE.schedule.some((w) => s.weeks.includes(w.week) && w.series) || s.weeks.length > 1 ? `Series ${s.series}` : `Week ${s.weeks[0]}`;
  // Games played, the countdown, and how it looks: "" before, soon (last 48 hours), late (passed with games
  // left), done (every game final)
  function deadlineInfo(s) {
    const games = LEAGUE.schedule.filter((w) => s.weeks.includes(w.week)).flatMap((w) => w.games);
    const played = games.filter((g) => Array.isArray(g.score)).length;
    const due = Date.parse(s.deadline), now = Date.now();
    const days = Math.round((Date.parse(etDay(due)) - Date.parse(etDay(now))) / 864e5);
    const when = now > due ? "passed" : days <= 0 ? "due today" : days === 1 ? "due tomorrow" : `in ${days} days`;
    const state = games.length && played === games.length ? "done" : now > due ? "late" : due - now <= 48 * 3600e3 ? "soon" : "";
    return { games: games.length, played, when, state };
  }
  // The week Schedule opens on: the first week of the earliest series whose deadline hasn't passed; without
  // deadlines, the first week with a game left to play; otherwise the last week
  function currentWeek() {
    const now = Date.now();
    const weeks = LEAGUE.schedule.map((w) => w.week);
    const open = deadlineList().filter((s) => Date.parse(s.deadline) > now).flatMap((s) => s.weeks).filter((w) => weeks.includes(w));
    if (open.length) return Math.min(...open);
    if (deadlineList().length) {
      const after = weeks.filter((w) => !deadlineFor(w) || Date.parse(deadlineFor(w).deadline) > now);
      if (after.length) return Math.min(...after);
    }
    const unplayed = LEAGUE.schedule.find((w) => w.games.some((g) => !Array.isArray(g.score)));
    return unplayed ? unplayed.week : (LEAGUE.schedule[LEAGUE.schedule.length - 1] || { week: 1 }).week;
  }
  function deadlineBar(s) {
    const i = deadlineInfo(s);
    return `
      <div class="deadline ${i.state ? `deadline--${i.state}` : ""}">
        <span class="deadline-icon" aria-hidden="true">${i.state === "done" ? "&#10004;" : "&#9200;"}</span>
        <span class="deadline-text">${deadlineName(s)} deadline: <strong>${fmtDeadline(s.deadline)}</strong></span>
        <span class="deadline-when">${i.state === "done" ? "All games played" : i.when}</span>
        ${i.games ? `<span class="deadline-count">${i.played} of ${i.games} games played</span>` : ""}
      </div>`;
  }
  // Home page: the nearest deadline still to come
  function nextDeadline() {
    const s = deadlineList().filter((x) => Date.parse(x.deadline) > Date.now()).sort((a, b) => Date.parse(a.deadline) - Date.parse(b.deadline))[0];
    if (!s) return "";
    const i = deadlineInfo(s);
    const week = LEAGUE.schedule.find((w) => s.weeks.includes(w.week));
    return `
      <a class="hx-deadline ${i.state ? `deadline--${i.state}` : ""}" href="#/schedule${week ? `/${week.week}` : ""}">
        <span class="hx-deadline-label">${i.state === "done" ? "&#10004;" : "&#9200;"} Next deadline &middot; ${deadlineName(s)}</span>
        <span class="hx-deadline-date">${fmtDeadline(s.deadline)}</span>
        <span class="hx-deadline-meta"><b>${i.state === "done" ? "All games played" : i.when}</b>${i.games ? ` &middot; ${i.played} of ${i.games} games played` : ""}</span>
      </a>`;
  }

  /* ---------- Primetime games ---------- */
  // The marquee game(s) of each series between top seeds. The worker picks them from the standings (an admin can
  // star or unstar games on Admin -> Primetime) and sends them in SAVED.primetime: per series, the primetime games
  // ({ id, teams, seeds, label, manual }) and every game ("all", with its kickoff "start" when it has one).
  const ptSeries = () => ((SAVED.primetime || {}).series || []);
  const ptGame = (id) => ptSeries().flatMap((s) => s.games).find((g) => g.id === id) || null;
  const ptStart = (id) => (ptSeries().flatMap((s) => s.all || []).find((g) => g.id === id) || {}).start || null;
  const ptBadge = (pt) => `<span class="pt-badge">&#11088; ${esc(pt.label || "Primetime")}</span>`;
  const ptSeed = (pt, i) => (pt && pt.seeds && pt.seeds[i] ? `<span class="pt-seed">#${pt.seeds[i]}</span>` : "");
  const liveStream = (id) => (SAVED.streams || []).find((s) => s.gameId === id && streamEmbed(s.url));
  // "in 2d 4h", "in 3h 12m", "in 12m"; past kickoff: "" (the game shows as live or started instead)
  function untilKickoff(at) {
    const mins = Math.ceil((at - Date.now()) / 6e4);
    if (mins <= 0) return "";
    const d = Math.floor(mins / 1440), h = Math.floor((mins % 1440) / 60), m = mins % 60;
    return `in ${d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m}m`}`;
  }
  // Countdowns on the page tick on their own
  setInterval(() => document.querySelectorAll("[data-kickoff]").forEach((el) => {
    el.textContent = untilKickoff(Number(el.dataset.kickoff)) || "now";
  }), 30000);

  // Schedule page: a series' primetime games, above its games
  function ptStrip(series) {
    const s = ptSeries().find((x) => x.series === series);
    const list = s ? s.games.map((pt) => ({ pt, g: allGames().find(({ g }) => g.id === pt.id) })).filter((x) => x.g) : [];
    if (!list.length) return "";
    return `
      <div class="pt-strip">
        <div class="pt-strip-head">&#11088; Primetime <span>Series ${series}</span></div>
        <div class="pt-strip-games">
          ${list.map(({ pt, g: { g, wk } }) => {
            const live = !Array.isArray(g.score) && liveStream(g.id);
            return `
              <div class="pt-item">
                <a class="pt-item-main" href="#/schedule/${wk.week}">
                  <span class="pt-item-label">${esc(pt.label)} &middot; ${esc(g.id)}</span>
                  <span class="pt-item-teams">${[0, 1].map((i) => `
                    <span class="pt-item-team">${logoOr(teamByName(g.teams[i]), "", g.teams[i])}${ptSeed(pt, i)}<span class="pt-name-full">${esc(g.teams[i])}</span><span class="pt-name-short">${esc(shortName(g.teams[i]))}</span></span>`).join(`<span class="pt-item-vs">vs</span>`)}
                  </span>
                  <span class="pt-item-time">${Array.isArray(g.score) ? `Final &middot; ${g.score[0]}-${g.score[1]}` : g.time ? esc(g.time) : `Week ${wk.week} &middot; no game time yet`}</span>
                </a>
                ${live ? `<a class="pt-watch" href="${esc(live.url)}" target="_blank" rel="noopener"><span class="live-dot"></span>Watch live</a>` : ""}
              </div>`;
          }).join("")}
        </div>
      </div>`;
  }

  // Home page: the next primetime game still to be played, with its kickoff countdown
  function primetimeCard() {
    const next = ptSeries().flatMap((s) => s.games.map((pt) => ({ pt, s })))
      .map((x) => ({ ...x, g: allGames().find(({ g }) => g.id === x.pt.id), start: ptStart(x.pt.id) }))
      .filter((x) => x.g && !Array.isArray(x.g.g.score))
      .sort((a, b) => a.s.series - b.s.series || (a.start || Infinity) - (b.start || Infinity))[0];
    if (!next) return "";
    const { pt, g: { g, wk }, start } = next;
    const live = liveStream(g.id);
    return `
      <div class="hx-pt">
        <a class="hx-pt-main" href="#/schedule/${wk.week}">
          <span class="hx-pt-label">&#11088; Primetime this series &middot; ${esc(pt.label === "Primetime" ? `Series ${next.s.series}` : pt.label)}</span>
          <span class="hx-pt-teams">${[0, 1].map((i) => `<span class="hx-pt-team">${logoOr(teamByName(g.teams[i]), "md", g.teams[i])}${ptSeed(pt, i)}<b>${esc(shortName(g.teams[i]))}</b></span>`).join(`<span class="hx-pt-vs">vs</span>`)}</span>
          <span class="hx-pt-when">${live ? "<b>Live now</b>" : start ? `Kickoff <b data-kickoff="${start}">${untilKickoff(start) || "now"}</b>` : ""}${g.time ? `<span>${esc(g.time)}</span>` : `<span>Week ${wk.week} &middot; no game time yet</span>`}</span>
        </a>
        ${live ? `<a class="hx-pt-watch" href="${esc(live.url)}" target="_blank" rel="noopener"><span class="live-dot"></span>Watch</a>` : ""}
      </div>`;
  }

  function schedule() {
    if (!LEAGUE.schedule.length) return `<div class="wrap">${pageHead("League Schedule", "Season VIII · Preseason")}<nav class="division-tabs"><a class="active" href="#/schedule">League schedule</a><a href="#/teams">Team schedules</a><a href="#/scores">Scores</a><a href="#/standings">Standings</a></nav>${empty("Schedule not yet announced","Official matchups and series dates will appear here when published.")}<div class="schedule-team-grid">${TEAMS.map(t=>`<a class="card schedule-team" href="#/teams/${t.slug}/schedule">${teamLogo(t,"md")}<b>${esc(t.name)}</b><span>Schedule →</span></a>`).join("")}</div></div>`;
    const wk = LEAGUE.schedule.find((w) => w.week === scheduleWeek) || LEAGUE.schedule[0];
    const finals = wk.games.filter((g) => Array.isArray(g.score)).length;
    const dl = deadlineFor(wk.week);
    // The week picker is grouped by series, each with its deadline
    const option = (w) => `<option value="${w.week}" ${w.week === wk.week ? "selected" : ""}>Week ${w.week}</option>`;
    const groups = [];
    LEAGUE.schedule.forEach((w) => {
      const last = groups[groups.length - 1];
      if (last && w.series && last.series === w.series) last.weeks.push(w);
      else groups.push({ series: w.series, weeks: [w] });
    });
    const picker = LEAGUE.schedule.some((w) => w.series)
      ? groups.map((g) => {
          if (!g.series) return g.weeks.map(option).join("");
          const d = deadlineFor(g.weeks[0].week);
          return `<optgroup label="Series ${g.series}${d ? ` · due ${new Date(d.deadline).toLocaleDateString("en-US", { timeZone: DL_TZ, month: "short", day: "numeric" })}` : ""}">${g.weeks.map(option).join("")}</optgroup>`;
        }).join("")
      : LEAGUE.schedule.map(option).join("");
    return `
      <div class="wrap">
        <div class="page-head page-head--row">
          <div>
            <h1>Schedule</h1>
            <p class="muted">${wk.series ? `Series ${wk.series} &middot; ` : ""}Week ${wk.week} &middot; ${wk.games.length} games &middot; ${finals} final</p>
          </div>
          <select id="scheduleWeek" class="select" aria-label="Week">${picker}</select>
        </div>
        <nav class="division-tabs" aria-label="Series schedule">${groups.map(g=>`<a href="#/schedule/${g.weeks[0].week}" class="${g.weeks.some(w=>w.week===wk.week)?"active":""}">${g.series?`Series ${roman(g.series)}`:`Week ${g.weeks[0].week}`}</a>`).join("")}<a href="#/teams">Team schedules</a></nav>
        ${(() => {
          // The picked series' weeks, right under its tab
          const cur = groups.find((g) => g.series && g.weeks.some((w) => w.week === wk.week));
          if (!cur) return "";
          return `<nav class="sched-weeks" aria-label="Series ${roman(cur.series)} weeks"><span class="sched-weeks-label">Series ${roman(cur.series)}</span>${cur.weeks.map((w) => {
            const done = w.games.filter((g) => Array.isArray(g.score)).length;
            return `<a href="#/schedule/${w.week}" class="sched-week${w.week === wk.week ? " active" : ""}"${w.week === wk.week ? ' aria-current="page"' : ""}><b>Week ${w.week}</b><small>${done ? `${done}/${w.games.length} final` : `${w.games.length} games`}</small></a>`;
          }).join("")}</nav>`;
        })()}
        ${dl ? deadlineBar(dl) : ""}
        ${ptStrip(wk.series || wk.week)}
        <div class="game-grid">${[...wk.games].sort((a, b) => !!ptGame(b.id) - !!ptGame(a.id)).map(gameCard).join("")}</div>
      </div>`;
  }

  /* ---------- Records ---------- */

  const SECTION_ICONS = { Passing: "stats", Receiving: "stats", Rushing: "stats", Defense: "awards", Team: "teams", Achievements: "legacy" };

  const allTimeCat = (key) => {
    const c = LEAGUE.stats.categories.find((x) => x.key === key);
    return c && c.allTime ? { ...c, ...c.allTime } : c;
  };

  // Everyone tied for the top value
  function topOf(totals) {
    const best = Math.max(...totals.map((t) => t.v));
    return best > 0 ? { best, holders: totals.filter((t) => t.v === best).map((t) => t.player) } : null;
  }

  // Career records come straight from the All-Time stats, so the two always agree
  function careerRecord(r) {
    const totals = new Map();
    r.career.forEach((spec) => {
      const [cat, field] = spec.split(".");
      statRowsFor(allTimeCat(cat), "alltime").forEach((row) => {
        const key = row.player.toLowerCase();
        const cur = totals.get(key) || { player: row.player, v: 0 };
        cur.v += row[field] || 0;
        totals.set(key, cur);
      });
    });
    const top = topOf([...totals.values()]);
    return top ? { ...r, holders: top.holders, value: top.best.toLocaleString() } : { ...r, holders: [], value: "—" };
  }

  // A single-season record is replaced when someone this season beats it
  function seasonRecord(r) {
    if (!r.stat) return r;
    const [group, field] = r.stat.split(".");
    const top = topOf(Object.values(BOX_TOTALS[group] || {}).map((row) => ({ player: row.player, v: row[field] || 0 })));
    const old = Number(String(r.value).replace(/[^\d.]/g, ""));
    return top && top.best > old ? { ...r, holders: top.holders, value: top.best.toLocaleString(), season: LEAGUE.season } : r;
  }

  function records() {
    return `
      <div class="wrap">
        <div class="page-head">
          <h1 class="title-icon">${icon("records")}Records</h1>
          <p class="muted">UFF single-season, career, team and achievement records.</p>
        </div>
        ${LEAGUE.records.map((g) => `
          <section class="conf-block">
            <h2 class="conf-title">${g.group}</h2>
            ${g.sections.map((s) => `
              <h3 class="div-title">${s.name}</h3>
              <div class="record-grid">
                ${s.items.map((item) => {
                  const r = item.career ? careerRecord(item) : seasonRecord(item);
                  const t = TEAMS.find((x) => x.name === r.holders[0]);
                  return `
                  <div class="card record-card">
                    <div class="record-head">
                      <span class="award-icon">${icon(SECTION_ICONS[s.name] || "records")}</span>
                      <span class="record-label">${r.label}</span>
                      ${r.season ? `<span class="pill record-season">S${r.season}</span>` : ""}
                    </div>
                    <div class="record-value">${r.value}</div>
                    <div class="record-holders">
                      ${t ? teamLogo(t) : ""}${r.holders.map((h) => (t ? `<span>${h}</span>` : playerLink(h))).join('<span class="muted">&amp;</span>')}
                    </div>
                  </div>`;
                }).join("")}
              </div>`).join("")}
          </section>`).join("")}
      </div>`;
  }

  /* ---------- Admin ---------- */

  const ADMIN_KEY = "uffAdmin";
  const ADMIN_LEFT_KEY = "uffAdminLeft";
  // Browsers restore sessionStorage when they reopen tabs, so also drop the login if the
  // page was closed for more than a few seconds (a quick refresh keeps you logged in).
  try {
    const left = Number(sessionStorage.getItem(ADMIN_LEFT_KEY));
    if (!left || Date.now() - left > 10000) sessionStorage.removeItem(ADMIN_KEY);
    sessionStorage.removeItem(ADMIN_LEFT_KEY);
  } catch (e) {}
  addEventListener("pagehide", () => { try { sessionStorage.setItem(ADMIN_LEFT_KEY, Date.now()); } catch (e) {} });
  // The login is { user, token }; the token comes from the server and is checked on every save
  const getAdmin = () => {
    try {
      const s = JSON.parse(sessionStorage.getItem(ADMIN_KEY));
      return s && Number(String(s.token).split(".")[0]) > Date.now() ? s : null;
    } catch (e) { return null; }
  };
  const setAdmin = (v) => { try { v ? sessionStorage.setItem(ADMIN_KEY, JSON.stringify(v)) : sessionStorage.removeItem(ADMIN_KEY); } catch (e) {} };
  let adminError = "";
  // Back from "Sign in with Discord": the server puts the login (or why it failed) after the #
  let loginProblem = "";
  (function discordLoginReturn() {
    const m = location.hash.match(/^#uffLogin(Error)?=([^&]*)/);
    if (!m) return;
    if (m[1]) {
      loginProblem = { denied: "That Discord account doesn't have a UFF staff role.", cancelled: "Discord sign-in was cancelled.", discord: "Discord didn't answer. Try again." }[m[2]] || "Sign-in failed. Try again.";
    } else {
      try {
        const bytes = Uint8Array.from(atob(m[2].replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
        const s = JSON.parse(new TextDecoder().decode(bytes));
        if (s && s.user && /^\d{13}\.[0-9a-f]{64}$/.test(s.token)) setAdmin({ user: s.user, token: s.token, role: s.role });
      } catch (e) { loginProblem = "Sign-in failed. Try again."; }
    }
    history.replaceState(null, "", `${location.pathname}${location.search}#/admin`);
  })();
  const adminRole = () => (getAdmin() || {}).role || "admin";
  // Tabs each staff role can use (owner and admin: all of them)
  const STATS_TABS = ["overview", "stats", "pictures", "scores", "playerstats", "positions", "streams", "vods"];
  const OWNER_ONLY_TABS = new Set(["undo", "backups", "staff"]);
  const tabAllowed = (k) => OWNER_ONLY_TABS.has(k)
    ? adminRole() === "owner"
    : (adminRole() === "stats" ? STATS_TABS.includes(k) : true);
  let adminFlash = "";
  // League auto-login for staff site accounts: off = they pressed Log out, so don't sign them straight back in
  const leagueAuto = { busy: false, error: "", off: false };

  async function adminCall(body) {
    const offline = "Couldn't reach the admin server. Check your internet and try again.";
    let res;
    try {
      res = await fetch(ADMIN_API, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...body, token: (getAdmin() || {}).token })
      });
    } catch (e) { throw new Error(offline); }
    let data = null;
    try { data = await res.json(); } catch (e) {}
    if (!data) throw new Error(offline);
    if (res.status === 401 && body.action !== "login") setAdmin(null);
    if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
    return data;
  }

  const flashBox = () =>
    adminFlash ? `<p class="admin-flash">${adminFlash}</p>` : adminError ? `<p class="login-error admin-error">${adminError}</p>` : "";

  // Everyone the site knows about, for the player name suggestions
  function knownPlayers() {
    const names = new Map();
    const add = (n) => n && !names.has(n.toLowerCase()) && names.set(n.toLowerCase(), n);
    Object.values(ROSTERS).forEach((r) => r.forEach(add));
    Object.values(BOX_TOTALS).forEach((g) => Object.values(g).forEach((r) => add(r.player)));
    Object.keys(LEAGUE.stats.positions || {}).forEach(add);
    LEAGUE.legacy.players.forEach((p) => add(p.name));
    return [...names.values()].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  }

  function positionsSection() {
    const changed = Object.entries(LEAGUE.stats.positions || {})
      .filter(([, list]) => [].concat(list).some((p) => /^(TE|LB)$/i.test(p)))
      .sort((a, b) => a[0].localeCompare(b[0], undefined, { sensitivity: "base" }));
    return `
      <section>
        <div class="section-head section-head--left"><h2>Player Positions</h2></div>
        <form class="card admin-card" id="posForm" autocomplete="off">
          <p class="muted small admin-note">Receivers count as WR and defenders as DB unless you change them here. This moves their stats to the right tab on the Stats page and the right award.</p>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Player</span><input name="player" id="posPlayer" list="playerNames" required></label>
            <label class="field"><span>Offense</span><select name="off" id="posOff" class="select"><option>WR</option><option>TE</option></select></label>
            <label class="field"><span>Defense</span><select name="def" id="posDef" class="select"><option>DB</option><option>LB</option></select></label>
            <button class="btn btn-primary" type="submit">Save</button>
          </div>
          <datalist id="playerNames">${knownPlayers().map((n) => `<option value="${n}">`).join("")}</datalist>
        </form>
        ${changed.length ? `
          <div class="card list-card admin-list">
            ${changed.map(([name, list]) => `
              <div class="list-row">
                <span>${playerLink(name)}</span>
                <span class="muted small">${[].concat(list).map((p) => p.toUpperCase()).join(", ")}</span>
              </div>`).join("")}
          </div>` : ""}
      </section>`;
  }

  // ---- Admin -> Fantasy Points: what each stat is worth (Season FPTS and Award Candidates) ----

  const FANTASY_GROUPS = [["passing", "Passing"], ["rushing", "Rushing"], ["receiving", "Receiving"], ["defense", "Defense"]];

  function fantasyAdminSection() {
    const w = LEAGUE.fantasy || {};
    return `
      <section>
        <div class="section-head section-head--left"><h2>Fantasy Points</h2></div>
        <form class="card admin-card" id="fantasyForm" autocomplete="off">
          <p class="muted small admin-note">Points a player gets for each one of a stat (0.1 on YDS = a point every 10 yards). Use a minus for bad plays, like -2 for an INT thrown or -0.02 on YDA (a point lost every 50 yards allowed). This sets the FPTS on the Season ${LEAGUE.season} stat tabs and the Award Candidates for everyone. All-Time FPTS keep the old stat sheets' scoring.${SAVED.fantasy ? "" : " <strong>These are the defaults right now.</strong>"}</p>
          ${FANTASY_GROUPS.map(([g, label]) => `
            <div class="admin-subhead">${label}</div>
            <div class="admin-fields">
              ${STAT_EDIT[g].filter(([f]) => f !== "lng").map(([f, h]) => `
                <label class="field"><span>${h}</span><input name="${g}.${f}" type="number" step="any" inputmode="decimal" value="${(w[g] || {})[f] || 0}"></label>`).join("")}
            </div>`).join("")}
          <div class="admin-actions">
            <button class="btn btn-primary" type="submit">Save</button>
            ${SAVED.fantasy ? `<button type="button" class="btn btn-ghost" id="fantasyReset">Reset to defaults</button>` : ""}
          </div>
        </form>
      </section>`;
  }

  // ---- Admin -> Build a Team: each player's overall at QB / WR / TE ----

  const BT_POS = ["QB", "WR", "TE"];

  function btAdminSection() {
    const list = [...legendRatings().values()]
      .map((l) => ({ ...l, best: Math.max(...BT_POS.map((p) => l.ratings[p] || 0)) }))
      .sort((a, b) => b.best - a.best || a.name.localeCompare(b.name));
    const out = Object.entries(SAVED.btRatings || {}).filter(([, set]) => !set).map(([n]) => n);
    return `
      <section>
        <div class="section-head section-head--left"><h2>Build a Team Overalls</h2></div>
        <form class="card admin-card" id="btForm" autocomplete="off">
          <p class="muted small admin-note">Set a player's overall (40-99) at each spot. Leave a spot empty to work it out from their stats, awards and Legacy points (never above their best overall here). Typing a player already in Build a Team fills in what they have now. Everyone sees the change once you save.</p>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Player</span><input name="player" id="btPlayer" list="playerNames" required></label>
            ${BT_POS.map((p) => `<label class="field"><span>${p}</span><input name="${p}" id="bt${p}" type="number" min="40" max="99" step="1" placeholder="auto"></label>`).join("")}
            <button class="btn btn-primary" type="submit">Save</button>
          </div>
          <datalist id="playerNames">${knownPlayers().map((n) => `<option value="${n}">`).join("")}</datalist>
        </form>
        <div class="card list-card admin-list">
          <div class="admin-subhead">In Build a Team<span class="muted small">${list.length} players &middot; hand-set overalls in bold</span></div>
          ${list.map((l) => `
            <div class="list-row">
              <span>${playerLink(l.name)}${l.edited ? ` <span class="pill">Edited</span>` : ""}</span>
              <span class="muted small">${BT_POS.map((p) => p in l.set ? `<strong>${p} ${l.ratings[p]}</strong>` : `${p} ${l.ratings[p]}`).join(" &middot; ")}</span>
              <span>
                ${l.edited ? `<button type="button" class="btn btn-ghost btn-sm" data-bt-reset="${esc(l.name)}">Undo edit</button>` : ""}
                <button type="button" class="btn btn-ghost btn-sm" data-bt-remove="${esc(l.name)}">Remove</button>
              </span>
            </div>`).join("")}
        </div>
        ${out.length ? `
          <div class="card list-card admin-list">
            <div class="admin-subhead">Taken out</div>
            ${out.map((n) => `
              <div class="list-row">
                <span>${playerLink(aliasName(n))}</span>
                <button type="button" class="btn btn-ghost btn-sm" data-bt-reset="${esc(n)}">Put back</button>
              </div>`).join("")}
          </div>` : ""}
      </section>`;
  }

  // ---- Admin -> Franchise Mode: set a player's overall at any position by hand ----

  // Top overalls preview: which position it ranks by ("ALL" = each player's best) and how many rows show
  let frTopPos = "ALL", frTopShow = 25;
  function frTopList() {
    const { rate, editOf, names } = frRatings();
    const rows = [...names.values()].map((name) => {
      const r = rate(name), ed = editOf(name);
      const best = FR_POS.reduce((b, p) => (r[p] > r[b] ? p : b), FR_POS[0]);
      const pos = frTopPos === "ALL" ? best : frTopPos;
      return { name, r, pos, ovr: r[pos], ed, sum: FR_POS.reduce((s, p) => s + r[p], 0) };
    }).sort((a, b) => b.ovr - a.ovr || b.sum - a.sum || a.name.localeCompare(b.name));
    const shown = rows.slice(0, frTopShow);
    return `
      <div class="card list-card admin-list fr-admincard" id="frTopCard">
        <div class="admin-subhead">Top overalls<span class="muted small">${rows.length} players &middot; tap Edit to change one</span></div>
        <div class="fr-topfilter">
          ${["ALL", ...FR_POS].map((p) => `<button type="button" class="btn btn-sm ${p === frTopPos ? "btn-primary" : "btn-ghost"}" data-fr-top-pos="${p}">${p === "ALL" ? "Best" : p}</button>`).join("")}
        </div>
        ${shown.map((l, i) => `
          <div class="list-row fr-toprow">
            <span class="fr-toprank">${i + 1}</span>
            <span class="fr-topname">${playerLink(l.name)}${l.ed ? ` <span class="pill">Set by hand</span>` : ""}</span>
            <span class="fr-topovr"><strong>${l.ovr}</strong> <span class="muted small">${l.pos}</span></span>
            <span class="muted small fr-topall">${FR_POS.map((p) => (l.ed && p in l.ed.r ? `<strong>${p} ${l.r[p]}</strong>` : `${p} ${l.r[p]}`)).join(" &middot; ")}</span>
            <span><button type="button" class="btn btn-ghost btn-sm" data-fr-ovr-edit="${esc(l.name)}">Edit</button></span>
          </div>`).join("")}
        ${rows.length > frTopShow ? `<div class="list-row"><button type="button" class="btn btn-ghost btn-sm" data-fr-top-more="1">Show 25 more</button></div>` : ""}
      </div>`;
  }

  function frAdminSection() {
    const { auto, set } = frRatings();
    const edited = [...set.entries()].map(([k, s]) => ({ name: s.name, auto: auto(s.name), r: s.r }))
      .sort((a, b) => a.name.localeCompare(b.name));
    return `
      <section>
        <div class="section-head section-head--left"><h2>Franchise Mode Overalls</h2></div>
        <form class="card admin-card" id="frOvrForm" autocomplete="off">
          <p class="muted small admin-note">Set a player's overall (55-99) at any position. Typing a player fills in the overalls they have now; change the ones you want and save. Numbers you don't change keep being worked out from their all-time stats and awards (hand-set ones are in bold). Empty a box to put that position back on the formula. Everyone sees the change once you save, and franchises people already started pick it up the next time they open Franchise Mode.</p>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Player</span><input name="player" id="frOvrPlayer" list="frOvrNames" required></label>
            ${FR_POS.map((p) => `<label class="field"><span>${p}</span><input name="${p}" id="frOvr${p}" class="fr-ovrbox" type="number" min="55" max="99" step="1" placeholder="&ndash;"></label>`).join("")}
            <button class="btn btn-primary" type="submit">Save</button>
          </div>
          <p class="muted small" id="frOvrNow"></p>
          <datalist id="frOvrNames">${[...new Set([...knownPlayers(), ...frRatings().names])].sort((a, b) => a.localeCompare(b)).map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
        </form>
        <div class="card list-card admin-list fr-admincard">
          <div class="admin-subhead">Set by hand<span class="muted small">${edited.length} player${edited.length === 1 ? "" : "s"} &middot; hand-set overalls in bold</span></div>
          ${edited.length ? edited.map((l) => `
            <div class="list-row">
              <span>${playerLink(l.name)}</span>
              <span class="muted small">${FR_POS.map((p) => p in l.r ? `<strong>${p} ${l.r[p]}</strong>` : `${p} ${l.auto[p]}`).join(" &middot; ")}</span>
              <span><button type="button" class="btn btn-ghost btn-sm" data-fr-ovr-reset="${esc(l.name)}">Undo edit</button></span>
            </div>`).join("") : `<div class="list-row"><span class="muted small">No overalls set by hand yet. Every player's overall comes from their all-time stats and awards.</span></div>`}
        </div>
        ${frTopList()}
      </section>`;
  }

  // ---- Admin -> Players: how a player's name shows, and the team they're on ----

  function playersAdminSection() {
    const edits = [
      ...(SAVED.renames || []).filter((r) => r.admin).map((r) => ({ id: r.id, at: r.at, text: `Renamed / fused <strong>${esc(r.from)}</strong> into ${playerLink(r.to)}` })),
      ...(SAVED.rosterMoves || []).map((m) => ({ id: m.id, at: m.at,
        text: `${playerLink(m.player)} ${m.team ? `put on the <strong>${esc(m.team)}</strong>` : "made a <strong>free agent</strong>"}` }))
    ].sort((a, b) => b.at - a.at);
    return `
      <section>
        <div class="section-head section-head--left"><h2>Players</h2></div>
        <form class="card admin-card fuse" id="fuseForm" autocomplete="off">
          <div class="admin-subhead">Fuse two players</div>
          <p class="muted small admin-note">For one person with two accounts (or two names). Everything under the first name joins the player you keep: stats, honors, transactions, and their Legacy points, crowns and titles (added together). The first name then counts as the one you keep everywhere. Undo it below under "Changes made here".</p>
          <div class="fuse-fields">
            <label class="field"><span>Fold this account in</span><input name="from" list="playerNames" required placeholder="old or second account"></label>
            <span class="fuse-arrow" aria-hidden="true">&rarr;</span>
            <label class="field"><span>Into the player to keep</span><input name="into" list="playerNames" required placeholder="the name to keep"></label>
            <button class="btn btn-primary" type="submit">Fuse</button>
          </div>
          <div class="fuse-preview" id="fusePreview"></div>
        </form>
        <form class="card admin-card" id="playerForm" autocomplete="off">
          <p class="muted small admin-note">Change how a player's name shows on the site, or the team they're on. Their old name still counts as them, so their stats, honors and transactions stay with them. Renaming someone to a name another player already has merges the two into one player. A team change doesn't add a transaction. A player you put on a team stays there through the Discord bot's roster syncs until the bot lists them itself (or signs or promotes them), or you take them off (Free agent here, or Remove on the team's Roster tab).</p>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Player</span><input name="player" id="editPlayer" list="playerNames" required></label>
            <label class="field admin-grow"><span>New name (optional)</span><input name="name" maxlength="60" placeholder="Leave blank to keep it"></label>
            <label class="field admin-grow"><span>Team</span><select name="team" class="select">
              <option value="__keep">Don't change</option>
              <option value="__fa">Free agent</option>
              ${TEAMS.map((t) => `<option value="${esc(t.name)}">${esc(t.name)}</option>`).join("")}
            </select></label>
            <button class="btn btn-primary" type="submit">Save</button>
          </div>
          <p class="muted small" id="editPlayerNow"></p>
          <datalist id="playerNames">${knownPlayers().map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
          <div class="admin-subhead admin-subhead--small">Changes made here (${edits.length})</div>
          ${edits.length ? edits.map((e) => `
            <div class="list-row">
              <div>${e.text}<div class="muted small">${fmtDate(new Date(e.at).toLocaleDateString("en-CA"))}</div></div>
              <button type="button" class="btn btn-ghost btn-sm" data-undo-player-edit="${esc(e.id)}">Undo</button>
            </div>`).join("") : `<p class="muted small">No changes yet.</p>`}
        </form>
      </section>`;
  }

  // ---- Admin -> Honors: give a player an award, or set who holds a record ----

  // Awards that can be given: the Awards page's, plus the Legacy honors that aren't on it (All-Flag teams have their own tab)
  function honorAwards() {
    const out = new Map(LEAGUE.awards.filter((a) => a.code !== "TOTY").map((a) => [a.code, a.name]));
    LEAGUE.legacy.points.flatMap((g) => g.codes)
      .filter((c) => !out.has(c) && !["FIRST_TEAM", "SECOND_TEAM", "EXEOTY"].includes(c))
      .forEach((c) => out.set(c, LEAGUE.legacy.labels[c] || c.replace(/_/g, " ")));
    return [...out];
  }
  const recordItems = () => LEAGUE.records.flatMap((g) => g.sections.flatMap((s) => s.items.map((item) => ({ g, s, item }))));
  const recordNow = (item) => (item.career ? careerRecord(item) : item.stat ? seasonRecord(item) : item);

  function honorsAdminSection() {
    const awardName = new Map(honorAwards());
    const awards = [...(SAVED.awardGrants || [])].sort((a, b) => b.at - a.at);
    const recs = [...(SAVED.recordGrants || [])].sort((a, b) => b.at - a.at);
    const groups = LEAGUE.records.map((g) => g.group);
    const sections = [...new Set(LEAGUE.records.flatMap((g) => g.sections.map((s) => s.name)))];
    const undo = (id) => `<button type="button" class="btn btn-ghost btn-sm" data-undo-honor="${esc(id)}">Undo</button>`;
    return `
      <section>
        <div class="section-head section-head--left"><h2>Give an Award</h2></div>
        <form class="card admin-card" id="awardForm" autocomplete="off">
          <p class="muted small admin-note">The award shows on the Awards page for that season and on the player's page, and it adds to their Legacy score.</p>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Player</span><input name="player" list="playerNames" required></label>
            <label class="field admin-grow"><span>Award</span><select name="code" class="select">
              ${honorAwards().map(([code, name]) => `<option value="${esc(code)}">${esc(name)}</option>`).join("")}
            </select></label>
            <label class="field"><span>Season</span><input name="season" type="number" min="1" max="99" value="${LEAGUE.season}" required></label>
            <button class="btn btn-primary" type="submit">Give award</button>
          </div>
          <div class="admin-subhead admin-subhead--small">Awards given here (${awards.length})</div>
          ${awards.length ? awards.map((a) => `
            <div class="list-row">
              <div>${playerLink(a.player)} &middot; <strong>${esc(awardName.get(a.code) || a.code)}</strong><div class="muted small">Season ${a.season}</div></div>
              ${undo(a.id)}
            </div>`).join("") : `<p class="muted small">None yet.</p>`}
        </form>

        <div class="section-head section-head--left"><h2>Give a Record</h2></div>
        <form class="card admin-card" id="recordForm" autocomplete="off">
          <p class="muted small admin-note">Pick a record to set who holds it, or make a new one. A record set here stays as you set it instead of updating from stats. Separate several holders with commas.</p>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Record</span><select name="record" id="recordPick" class="select">
              ${LEAGUE.records.map((g) => `<optgroup label="${esc(g.group)}">${g.sections.map((s) => s.items.map((item) =>
                `<option value="${esc(item.label)}">${esc(s.name)} &middot; ${esc(item.label)}</option>`).join("")).join("")}</optgroup>`).join("")}
              <option value="__new">+ New record…</option>
            </select></label>
          </div>
          <div class="admin-fields" id="recordNew" hidden>
            <label class="field admin-grow"><span>New record's name</span><input name="label" maxlength="80" placeholder="Most Kick Return TDs"></label>
            <label class="field admin-grow"><span>Group</span><input name="group" list="recordGroups" placeholder="${esc(groups[0] || "Single-Season Records")}"></label>
            <label class="field admin-grow"><span>Section</span><input name="section" list="recordSections" placeholder="Passing"></label>
            <datalist id="recordGroups">${groups.map((g) => `<option value="${esc(g)}">`).join("")}</datalist>
            <datalist id="recordSections">${sections.map((s) => `<option value="${esc(s)}">`).join("")}</datalist>
          </div>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Held by</span><input name="holders" id="recordHolders" list="playerNames" required></label>
            <label class="field"><span>Value</span><input name="value" id="recordValue" maxlength="30" placeholder="5,190" required></label>
            <label class="field"><span>Season (optional)</span><input name="season" id="recordSeason" type="number" min="1" max="99"></label>
            <button class="btn btn-primary" type="submit">Save record</button>
          </div>
          <datalist id="playerNames">${knownPlayers().map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
          <div class="admin-subhead admin-subhead--small">Record changes made here (${recs.length})</div>
          ${recs.length ? recs.map((r) => `
            <div class="list-row">
              <div><strong>${esc(r.label)}</strong> &middot; ${r.holders.map((h) => playerLink(h)).join(" &amp; ")} &middot; ${esc(r.value)}<div class="muted small">${[r.season && `Season ${r.season}`, fmtDate(new Date(r.at).toLocaleDateString("en-CA"))].filter(Boolean).join(" &middot; ")}</div></div>
              ${undo(r.id)}
            </div>`).join("") : `<p class="muted small">None yet.</p>`}
        </form>
      </section>`;
  }

  // Picking a record fills in who holds it now; "+ New record" shows the name / group / section boxes
  function recordPicked() {
    const pick = document.getElementById("recordPick");
    if (!pick) return;
    const isNew = pick.value === "__new";
    document.getElementById("recordNew").hidden = !isNew;
    const found = !isNew && recordItems().find(({ item }) => item.label === pick.value);
    const r = found ? recordNow(found.item) : null;
    document.getElementById("recordHolders").value = r ? (r.holders || []).map(aliasName).join(", ") : "";
    document.getElementById("recordValue").value = r ? r.value || "" : "";
    document.getElementById("recordSeason").value = r && r.season ? r.season : "";
  }

  async function saveAward(form) {
    const typed = String(form.get("player") || "").trim();
    const player = knownPlayers().find((n) => n.toLowerCase() === aliasName(typed).toLowerCase()) || aliasName(typed);
    const code = String(form.get("code") || "");
    const label = new Map(honorAwards()).get(code) || code;
    const season = Number(form.get("season"));
    await adminCall({ action: "giveAward", player, code, label, season });
    reloadWithFlash(`Gave ${player} ${label} for Season ${season}. Everyone sees it now.`);
  }

  async function saveRecord(form) {
    const pick = String(form.get("record") || "");
    const isNew = pick === "__new";
    const label = isNew ? String(form.get("label") || "").trim() : pick;
    if (!label) throw new Error("Name the new record.");
    const holders = String(form.get("holders") || "").split(",").map((h) => h.trim()).filter(Boolean)
      .map((h) => {
        // A player, or a team for team records
        const team = TEAMS.find((t) => t.name.toLowerCase() === h.toLowerCase());
        return knownPlayers().find((n) => n.toLowerCase() === aliasName(h).toLowerCase()) || (team ? team.name : aliasName(h));
      });
    await adminCall({
      action: "giveRecord", label, holders, value: String(form.get("value") || "").trim(), season: form.get("season") || "",
      group: isNew ? String(form.get("group") || "").trim() : "", section: isNew ? String(form.get("section") || "").trim() : ""
    });
    reloadWithFlash(`Saved the record "${label}". Everyone sees it now.`);
  }

  // The team the player typed in the Players form is on now
  function editPlayerHint() {
    const input = document.getElementById("editPlayer");
    const out = document.getElementById("editPlayerNow");
    if (!input || !out) return;
    const typed = input.value.trim();
    const name = typed && (knownPlayers().find((n) => n.toLowerCase() === aliasName(typed).toLowerCase()) || "");
    const t = name && currentTeam(name);
    out.innerHTML = !typed ? "" : !name ? "Not a player the site knows yet." : `${esc(name)} is ${t ? `on the <strong>${esc(t.name)}</strong>` : "a <strong>free agent</strong>"} now.`;
  }

  // Fuse: one player's card for the preview (their Legacy board numbers and best all-time stat tab)
  function fuseCard(typed) {
    const name = String(typed || "").trim();
    if (!name) return "";
    const known = knownPlayers().find((n) => n.toLowerCase() === aliasName(name).toLowerCase());
    const bd = legacyBoardEntry(name);
    const best = allTimeRanks(name)[0];
    const t = currentTeam(name);
    return `<div class="fuse-card${known || bd ? "" : " is-unknown"}">
      <strong>${esc(known || name)}</strong>
      ${aliasName(name).toLowerCase() !== name.toLowerCase() ? `<small>already counts as ${esc(aliasName(name))}</small>` : ""}
      <span>${t ? esc(t.name) : "No team"}</span>
      <span>${bd ? `Legacy #${bd.rank} · ${bd.score} pts · ${bd.crowns} crowns · ${bd.titles} titles` : "Not on the Legacy board"}</span>
      <span>${best ? `All-time ${esc(best.key)} #${best.rank}` : "No all-time stats"}</span>
      ${known || bd ? "" : `<em>Not a player the site knows. Check the spelling.</em>`}
    </div>`;
  }
  document.addEventListener("input", (e) => {
    if (!e.target.closest || !e.target.closest("#fuseForm")) return;
    const f = e.target.closest("#fuseForm");
    const a = f.querySelector("[name=from]").value, b = f.querySelector("[name=into]").value;
    const box = document.getElementById("fusePreview");
    if (box) box.innerHTML = a.trim() || b.trim() ? `${fuseCard(a) || "<div></div>"}<span class="fuse-arrow">&rarr;</span>${fuseCard(b) || "<div></div>"}` : "";
  });
  async function saveFuse(form) {
    const from = String(form.get("from") || "").trim(), intoTyped = String(form.get("into") || "").trim();
    if (!from || !intoTyped) throw new Error("Type both players.");
    const into = knownPlayers().find((n) => n.toLowerCase() === aliasName(intoTyped).toLowerCase()) || aliasName(intoTyped);
    if (aliasName(from).toLowerCase() === aliasName(into).toLowerCase()) throw new Error(`${from} already counts as ${aliasName(into)}.`);
    const fromKnown = knownPlayers().find((n) => n.toLowerCase() === aliasName(from).toLowerCase()) || novaBoardFind(from);
    if (!fromKnown) throw new Error(`The site doesn't know a player called ${from}. Check the spelling.`);
    if (!confirm(`Fuse ${from} into ${into}? Everything under ${from} becomes ${into}'s. You can undo it under "Changes made here".`)) {
      const b = document.querySelector("#fuseForm button[type=submit]");
      if (b) b.disabled = false;
      return;
    }
    // The player's own name (not an older alias) is what gets renamed, so the fuse follows them
    const player = knownPlayers().find((n) => n.toLowerCase() === aliasName(from).toLowerCase()) || from;
    await adminCall({ action: "editPlayer", player, name: into });
    reloadWithFlash(`Fused ${from} into ${into}. Their stats, honors and Legacy points are together now.`);
  }

  async function savePlayerEdit(form) {
    const typed = String(form.get("player") || "").trim();
    const player = knownPlayers().find((n) => n.toLowerCase() === aliasName(typed).toLowerCase()) || aliasName(typed);
    const name = String(form.get("name") || "").trim();
    const pick = String(form.get("team") || "__keep");
    const body = { action: "editPlayer", player };
    if (name && name !== player) body.name = name;
    if (pick !== "__keep") body.team = pick === "__fa" ? "" : pick;
    if (!body.name && body.team === undefined) throw new Error("Type a new name or pick a team.");
    await adminCall(body);
    const done = [body.name && `${player} is now ${body.name}`, body.team !== undefined && `${body.name || player} is ${body.team ? `on the ${body.team}` : "a free agent"}`];
    reloadWithFlash(`Saved: ${done.filter(Boolean).join(", and ")}. Everyone sees it now.`);
  }

  async function savePosition(form) {
    const typed = String(form.get("player") || "").trim();
    if (!typed) return;
    const name = knownPlayers().find((n) => n.toLowerCase() === typed.toLowerCase()) || typed;
    // Only TE / LB need storing; WR and DB are the defaults
    const list = [form.get("off") === "TE" && "TE", form.get("def") === "LB" && "LB"].filter(Boolean);
    await adminCall({ action: "setPosition", name, list });
    const posMap = LEAGUE.stats.positions;
    Object.keys(posMap).filter((n) => n.toLowerCase() === name.toLowerCase()).forEach((n) => delete posMap[n]);
    posMap[name] = list;
    adminFlash = `Saved: ${name} is now ${form.get("off")} / ${form.get("def")}. Everyone sees it now.`;
  }

  // ---- Game results: read a pasted "UFF | Week N Game Recap" ----

  const RECAP_FIELDS = {
    passing: { YDS: "yds", TD: "td", INT: "int", RTG: "rtg", CMP: "cmpPct", AVG: "avg", LNG: "lng", SCKED: "sacked", SCKD: "sacked", SACKED: "sacked" },
    rushing: { ATT: "att", YDS: "yds", TD: "td", YPC: "ypc", FUM: "fum", "20+": "plus20", LNG: "lng", PRE: "pre", PRS: "pre", PRESSURE: "pre", PRESSURES: "pre" },
    receiving: { TGT: "tgt", T: "tgt", REC: "rec", YDS: "yds", TD: "td", DROP: "drop", LNG: "lng" },
    defense: { TAK: "tak", TKL: "tak", TFL: "tfl", SCK: "sck", SAF: "saf", SFTY: "saf", SWAT: "swat", INT: "int", PBU: "pbu", PRE: "pre", TD: "td", YDA: "yda", TDA: "tda" }
  };
  // Kept as text so they aren't added up across games
  const TEXT_FIELDS = new Set(["rtg", "cmpPct", "avg", "ypc"]);
  const normTeam = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");

  // Stat sheet name -> site name: nicknames from data.js first, then the spelling the site already uses
  function siteName(raw, known) {
    const name = rawAlias(raw);
    return known.find((n) => n === name) || known.find((n) => n.toLowerCase() === name.toLowerCase()) || name;
  }

  function parseRecap(text) {
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const known = knownPlayers();
    const out = { teams: null, score: null, week: null, date: null, potg: null, sides: [{}, {}], renamed: [], problems: [] };
    let side = -1, group = null, sections = 0;
    const rename = (raw) => {
      const name = siteName(raw, known);
      if (name !== raw && name.toLowerCase() !== raw.toLowerCase() && !out.renamed.some(([a]) => a === raw)) out.renamed.push([raw, name]);
      return name;
    };

    lines.forEach((line, i) => {
      const next = lines[i + 1] || "";
      let m;
      if (!out.week && (m = line.match(/week\s*(\d+)/i))) out.week = Number(m[1]);
      if (!out.score && (m = line.match(/^(.+?)\s+(\d+)\s*[—–-]+\s*(\d+)\s+(.+)$/)) && !line.includes("|")) {
        out.teams = [m[1].trim(), m[4].trim()];
        out.score = [Number(m[2]), Number(m[3])];
        return;
      }
      if (/player of the game/i.test(line)) { out.potg = rename(next.replace(/^[^\w]+/, "").trim()); return; }
      if (/game date/i.test(line) && (m = next.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/))) {
        out.date = `${m[3]}-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}`;
        return;
      }
      if ((m = line.match(/^(.+?)\s+stats$/i))) {
        // Which team these stats are for: match the name, otherwise go by order
        const n = normTeam(m[1]);
        side = out.teams ? out.teams.findIndex((t) => normTeam(t) === n) : -1;
        if (side < 0) side = Math.min(sections, 1);
        sections++;
        group = null;
        return;
      }
      if (!line.includes("|")) {
        const g = Object.keys(RECAP_FIELDS).find((k) => line.toLowerCase().includes(k));
        if (g && side >= 0) group = g;
        return;
      }
      if (side < 0 || !group) return;
      const [rawName, ...tokens] = line.split("|").map((t) => t.trim());
      if (!rawName) return;
      const row = { player: rename(rawName) };
      tokens.filter(Boolean).forEach((tok) => {
        let t;
        if (group === "passing" && (t = tok.match(/^(\d+)\s*\/\s*(\d+)$/))) { row.comp = Number(t[1]); row.att = Number(t[2]); return; }
        // "3 TGT", or "3TGT" with no space
        t = tok.match(/^(-?\d+(?:\.\d+)?)%?\s*([A-Za-z]\S*|20\+)$/);
        const [num, label] = t ? [t[1], t[2]] : (tok.match(/^(\S+)\s+(-?\d+(?:\.\d+)?)%?$/) || []).slice(1).reverse();
        const field = label && RECAP_FIELDS[group][label.toUpperCase()];
        if (!field) { out.problems.push(`Couldn't read "${tok}" on ${row.player}'s ${group} line.`); return; }
        row[field] = TEXT_FIELDS.has(field) ? num : Number(num);
      });
      (out.sides[side][group] = out.sides[side][group] || []).push(row);
    });
    if (!out.score) out.problems.unshift("Couldn't find the score line (like \"TEAM A 6 — 0 TEAM B\").");
    return out;
  }

  const allGames = () => LEAGUE.schedule.flatMap((wk) => wk.games.map((g) => ({ g, wk })));

  // The scheduled game for these two teams, preferring the recap's week and games with no stats yet
  // (the Discord bot posts the final score first, so a game can be final with its stats still to come)
  function findGame(recap) {
    if (!recap.teams) return null;
    const want = recap.teams.map(normTeam).sort().join("|");
    const hits = allGames().filter(({ g }) => g.teams.map(normTeam).sort().join("|") === want);
    const pick = hits.find(({ wk }) => wk.week === recap.week) || hits.find(({ g }) => !g.box) || hits[0];
    return pick ? pick.g : null;
  }

  // Line the recap up with the game's team order
  function recapResult(recap, g) {
    const n = g.teams.map(normTeam);
    const swap = normTeam(recap.teams[0]) === n[1] || normTeam(recap.teams[1]) === n[0];
    const order = swap ? [1, 0] : [0, 1];
    return {
      id: g.id,
      score: order.map((i) => recap.score[i]),
      date: recap.date || undefined,
      potg: recap.potg || undefined,
      box: order.map((i) => recap.sides[i])
    };
  }

  // A recap for a game that already has stats only adds what's new: players who aren't in that game yet are added,
  // players whose numbers changed are updated, and lines that are already in (or players left out of this paste) stay.
  // → { box, added: [names], updated: [names], same: count }
  function mergeBox(savedBox, newBox) {
    const key = (n) => rawAlias(String(n)).toLowerCase();
    // The saved lines as the server has them (the page renames players and notes savedAs while loading)
    const box = [0, 1].map((i) => Object.fromEntries(Object.entries((savedBox && savedBox[i]) || {})
      .map(([g, rows]) => [g, Array.isArray(rows) ? rows.map(({ savedAs, ...r }) => ({ ...r, player: savedAs || r.player })) : rows])));
    const out = { box, added: [], updated: [], same: 0 };
    [0, 1].forEach((i) => Object.entries((newBox && newBox[i]) || {}).forEach(([g, rows]) => {
      const list = (box[i][g] = Array.isArray(box[i][g]) ? box[i][g] : []);
      rows.forEach((row) => {
        const have = list.find((r) => key(r.player) === key(row.player));
        if (!have) { list.push(row); out.added.push(`${row.player} (${g})`); return; }
        // "114" and "114.0", or 0 and a stat the saved line doesn't have, are the same
        const differs = (a, b) => (isNaN(Number(a)) || isNaN(Number(b || 0)) ? String(a) !== String(b) : Number(a) !== Number(b || 0));
        const changed = Object.entries(row).some(([f, v]) => f !== "player" && differs(v, have[f]));
        if (!changed) { out.same++; return; }
        Object.assign(have, row, { player: have.player });
        out.updated.push(`${row.player} (${g})`);
      });
    }));
    return out;
  }
  // The result to save for the picked game: the recap merged into any stats the game already has
  function draftResult(g) {
    const r = recapResult(resDraft.recap, g);
    const saved = SAVED.results.find((x) => x.id === g.id && Array.isArray(x.box) && statLines(x.box));
    if (!saved) return { r, merge: null };
    const merge = mergeBox(saved.box, r.box);
    return { r: { ...r, box: merge.box, potg: r.potg || saved.potg, date: r.date || saved.date }, merge, saved };
  }

  let resDraft = null; // { text, recap, gameId }

  function resultPreview() {
    if (!resDraft) return "";
    const { recap } = resDraft;
    const entry = allGames().find(({ g }) => g.id === resDraft.gameId);
    const g = entry && entry.g;
    const teamNames = TEAMS.map((t) => normTeam(t.name));
    const notes = [];
    // The same recap pasted again only matters when it has nothing new for the game (the merge below skips what's in)
    const sameGameDup = resDraft.dupOf && resDraft.dupOf === resDraft.gameId;
    if (resDraft.dupOf && !sameGameDup) notes.push(`<strong>These exact stats were already entered for ${resDraft.dupOf}.</strong> They can't be saved again.`);
    (recap.teams || []).forEach((t) => {
      if (!teamNames.includes(normTeam(t))) notes.push(`"${t}" isn't a team in the league, so pick the game below.`);
    });
    const draft = g && recap.score ? draftResult(g) : null;
    const m = draft && draft.merge;
    // Nothing new: every line is already in and the score is the same
    const nothingNew = m && !m.added.length && !m.updated.length && draft.saved.score.join("-") === draft.r.score.join("-");
    if (m) {
      notes.push(`<strong>${g.id} already has stats, so only what's new gets saved.</strong> ${m.same} line${m.same === 1 ? " is" : "s are"} already in and won't be added again.`);
      if (m.added.length) notes.push(`<span class="ok-text">Adds:</span> ${m.added.map(esc).join(", ")}`);
      if (m.updated.length) notes.push(`<span class="warn-text">Updates (numbers changed):</span> ${m.updated.map(esc).join(", ")}`);
      if (draft.saved.score.join("-") !== draft.r.score.join("-")) notes.push(`The score changes from ${draft.saved.score.join("-")} to ${draft.r.score.join("-")}.`);
      if (nothingNew) notes.push("<strong>Nothing new to add.</strong>");
    } else if (g && Array.isArray(g.score)) notes.push(`${g.id} already has a final score. Saving will replace it.`);
    recap.renamed.forEach(([a, b]) => notes.push(`${a} will be saved as ${b}.`));
    recap.problems.forEach((p) => notes.push(p));
    const preview = draft ? gameCard({ ...g, ...draft.r }, true) : "";
    return `
      <div class="admin-fields admin-game-pick">
        <label class="field admin-grow"><span>Game</span>
          <select id="resGame" class="select">
            <option value="">Pick the game...</option>
            ${LEAGUE.schedule.map((wk) => `
              <optgroup label="Week ${wk.week}">
                ${wk.games.map((x) => `<option value="${x.id}" ${x.id === resDraft.gameId ? "selected" : ""}>${x.id} · ${x.teams[0]} vs ${x.teams[1]}${Array.isArray(x.score) ? ` (final ${x.score[0]}-${x.score[1]})` : ""}</option>`).join("")}
              </optgroup>`).join("")}
          </select>
        </label>
      </div>
      ${notes.length ? `<ul class="admin-notes">${notes.map((n) => `<li>${n}</li>`).join("")}</ul>` : ""}
      ${preview ? `<div class="admin-preview">${preview}</div>` : ""}
      <div class="admin-actions">
        <button class="btn btn-primary" id="resSave" ${preview && (!resDraft.dupOf || (sameGameDup && m)) && !nothingNew ? "" : "disabled"}>${m ? "Save what's new" : "Save result"}</button>
        <button class="btn btn-ghost" id="resClear">Clear</button>
      </div>`;
  }

  const statLines = (box) => (box || []).reduce((n, side) =>
    n + Object.values(side || {}).reduce((m, list) => m + (Array.isArray(list) ? list.length : 0), 0), 0);
  const resultLabel = (g, score) => `${g.id}: ${g.teams[0]} ${score[0]}-${score[1]} ${g.teams[1]}`;

  // Every game recap saved this season, newest week first
  function recordedGames() {
    const rows = SAVED.results.map((r) => ({ r, e: allGames().find(({ g }) => g.id === r.id) }))
      .sort((a, b) => ((b.e && b.e.wk.week) || 0) - ((a.e && a.e.wk.week) || 0) || String(b.r.date || "").localeCompare(String(a.r.date || "")));
    return `
      <div class="card admin-card admin-list">
        <div class="admin-subhead">Recorded Games &middot; Season ${LEAGUE.season}<span class="muted small">${rows.length} game${rows.length === 1 ? "" : "s"}</span></div>
        <p class="muted small admin-note">Every recap added this season. Remove a wrong one to take its score and stats back out, then paste it again.</p>
        ${rows.length ? rows.map(({ r, e }) => `
          <div class="list-row recorded-row">
            <div>
              <strong>${!Array.isArray(r.score)
                // The Discord bot took the score back out (/removescore); the stats wait for a new one
                ? `${e ? `${esc(e.g.teams[0])} vs ${esc(e.g.teams[1])}` : esc(r.id)} <span class="warn-text">&middot; score removed</span>`
                : e ? `${esc(e.g.teams[0])} ${r.score[0]} &mdash; ${r.score[1]} ${esc(e.g.teams[1])}` : `${esc(r.id)} &middot; ${r.score[0]}-${r.score[1]}`}</strong>
              <div class="muted small">${[e && `Week ${e.wk.week}`, r.date && fmtDate(r.date), `${statLines(r.box)} stat lines`].filter(Boolean).join(" &middot; ")}
                ${e ? `&middot; <span class="ok-text">${esc(e.g.id)} on the schedule</span>` : `&middot; <span class="warn-text">not on the schedule, so it doesn't show on the site</span>`}</div>
            </div>
            <button class="btn btn-ghost btn-sm" data-del-result="${esc(r.id)}">Remove</button>
          </div>`).join("") : `<p class="muted">No games recorded yet.</p>`}
      </div>`;
  }

  // Admin -> Score Editor: set or fix any scheduled game's final score (plus date and POTG) without a recap.
  // The game's box score stays as it is.
  let scoreEditId = "";
  function scoreEditorSection() {
    const pick = allGames().find(({ g }) => g.id === scoreEditId);
    const g = pick && pick.g;
    const saved = g && SAVED.results.find((r) => r.id === g.id);
    const score = (saved && Array.isArray(saved.score) && saved.score) || (g && Array.isArray(g.score) && g.score) || ["", ""];
    return `
      <section>
        <div class="section-head section-head--left"><h2>Score Editor</h2></div>
        <div class="card admin-card">
          <p class="muted small admin-note">Pick a game, type both scores and save. It updates Scores, Standings and Power Rankings for everyone. The game's box score and player stats aren't touched (fix those in Stat Adder or Player Stats).</p>
          <label class="field"><span>Game</span>
            <select id="scorePick" class="select">
              <option value="">Pick a game</option>
              ${LEAGUE.schedule.map((wk) => `<optgroup label="Week ${wk.week}">${wk.games.map((x) => `<option value="${esc(x.id)}" ${x.id === scoreEditId ? "selected" : ""}>${esc(x.id)} &middot; ${esc(x.teams[0])} vs ${esc(x.teams[1])}${Array.isArray(x.score) ? ` (${x.score[0]}-${x.score[1]})` : ""}</option>`).join("")}</optgroup>`).join("")}
            </select>
          </label>
          ${g ? `
          <form id="scoreForm" autocomplete="off" data-id="${esc(g.id)}">
            <div class="admin-fields">
              <label class="field admin-grow"><span>${esc(g.teams[0])}</span><input name="s0" value="${score[0]}" inputmode="numeric" required></label>
              <label class="field admin-grow"><span>${esc(g.teams[1])}</span><input name="s1" value="${score[1]}" inputmode="numeric" required></label>
            </div>
            <div class="admin-fields">
              <label class="field admin-grow"><span>Date</span><input name="date" type="date" value="${esc((saved && saved.date) || localDay())}"></label>
              <label class="field admin-grow"><span>Player of the Game (optional)</span><input name="potg" maxlength="60" value="${esc((saved && saved.potg) || "")}"></label>
              <button class="btn btn-primary" type="submit">${saved ? "Save score" : "Post final"}</button>
            </div>
            <p class="muted small">${saved ? `Now: ${Array.isArray(saved.score) ? `${saved.score[0]}-${saved.score[1]}` : "no score"} &middot; ${statLines(saved.box)} stat lines kept` : "No result yet: this posts the final with no box score."}</p>
          </form>` : ""}
        </div>
      </section>`;
  }

  // Admin -> Box Score Editor: pick a game, see its score and every stat line, and take the whole game off the site
  // (every player's stats for it and its score, the recap's and the Discord bot's /score both). To fix one line
  // instead, use Player Stats. Admins and the owner only.
  let boxEditId = "";
  function boxScoreEditorSection() {
    const pick = allGames().find(({ g }) => g.id === boxEditId);
    const g = pick && pick.g;
    const saved = g && SAVED.results.find((r) => r.id === g.id);
    const lines = g ? statLines(g.box) : 0;
    const hasScore = g && Array.isArray(g.score);
    const from = !hasScore ? "" : saved && Array.isArray(saved.score) ? "from the saved recap" : "from the Discord bot (/score)";
    const sides = g && Array.isArray(g.box) ? g.box.map((side, i) => {
      const names = [...new Set(Object.values(side || {}).flatMap((list) => (Array.isArray(list) ? list.map((x) => x && x.player).filter(Boolean) : [])))];
      return `<div><strong>${esc(g.teams[i])}</strong> <span class="muted small">&middot; ${names.length} player${names.length === 1 ? "" : "s"}</span>
        <div class="muted small">${names.length ? names.map(esc).join(", ") : "No stat lines."}</div></div>`;
    }).join("") : "";
    return `
      <section>
        <div class="section-head section-head--left"><h2>Box Score Editor</h2></div>
        <div class="card admin-card">
          <p class="muted small admin-note">Pick a game to see its score and box score. <strong>Remove this game's stats and score</strong> takes every player's stats for that game off the site, and its score too (a pasted recap's score and a Discord /score both). Season totals, standings, leaders and awards are worked out again without it. To fix one player's line instead, use Player Stats.</p>
          <label class="field"><span>Game</span>
            <select id="boxPick" class="select">
              <option value="">Pick a game</option>
              ${LEAGUE.schedule.map((wk) => `<optgroup label="Week ${wk.week}">${wk.games.map((x) => `<option value="${esc(x.id)}" ${x.id === boxEditId ? "selected" : ""}>${esc(x.id)} &middot; ${esc(x.teams[0])} vs ${esc(x.teams[1])}${Array.isArray(x.score) ? ` (${x.score[0]}-${x.score[1]})` : ""}${statLines(x.box) ? ` &middot; ${statLines(x.box)} stat lines` : ""}</option>`).join("")}</optgroup>`).join("")}
            </select>
          </label>
          ${g ? `
          <div class="list-row recorded-row">
            <div>
              <strong>${hasScore ? `${esc(g.teams[0])} ${g.score[0]} &mdash; ${g.score[1]} ${esc(g.teams[1])}` : `${esc(g.teams[0])} vs ${esc(g.teams[1])} <span class="muted">&middot; no score</span>`}</strong>
              <div class="muted small">${[`Week ${pick.wk.week}`, from, `${lines} stat line${lines === 1 ? "" : "s"}`].filter(Boolean).join(" &middot; ")}</div>
            </div>
            <button class="btn btn-ghost btn-sm warn-text" data-clear-game="${esc(g.id)}" ${hasScore || lines ? "" : "disabled"}>Remove this game's stats and score</button>
          </div>
          ${sides ? `<div class="admin-fields box-editor-sides">${sides}</div>` : ""}
          ${lines ? `<div class="admin-preview">${gameCard(g, true)}</div>` : ""}` : ""}
        </div>
      </section>`;
  }

  // ---- Admin -> Stats Adder (Pictures): screenshots of the in-game stat boards, read right in this browser by
  // stat-shots.js (Tesseract + the game's number font). Anything it can't read for sure is left empty, and the game
  // can't be saved until every empty cell is typed in (or the screenshot retaken).
  const pic = { shots: [], gameId: "", score: ["", ""], date: "", reading: "", edits: {}, teams: {}, names: {} };
  let picLib = null;
  const picLoad = () => (picLib = picLib || new Promise((ok, fail) => {
    if (window.UFF_STATSHOTS) return ok();
    const v = ((document.querySelector('script[src^="app.js"]') || {}).src || "").split("v=")[1] || "";
    const s = document.createElement("script");
    s.src = `stat-shots.js?v=${v}`;
    s.onload = ok;
    s.onerror = () => { picLib = null; fail(new Error("Couldn't load the picture reader. Check your internet and try again.")); };
    document.head.appendChild(s);
  }));
  const PIC_BOARDS = [["passing", "Passing"], ["rushing", "Rushing"], ["receiving", "Receiving"], ["defense", "Defense"]];
  function picAdd(files) {
    [...files].filter((f) => /^image\//.test(f.type)).forEach((f) => pic.shots.push({ url: URL.createObjectURL(f), label: f.name || "Pasted picture", result: null }));
  }

  // OCR mixes up look-alike letters (l/I/1, 0/O, 5/S, 6/b, 4/A), so names are compared with those made the same
  const picNorm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "").replace(/[il1|]/g, "l").replace(/0/g, "o").replace(/5/g, "s").replace(/6/g, "b").replace(/4/g, "a");
  function picLev(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = row;
    }
    return prev[b.length];
  }
  // The two teams' players: their rosters, then anyone who played for them this season -> Map(name -> team name)
  function picTeamPlayers(game) {
    const near = new Map();
    if (!game) return near;
    game.teams.forEach((tn) => { const t = TEAMS.find((x) => x.name === tn); if (t && ROSTERS[t.slug]) ROSTERS[t.slug].forEach((n) => near.set(n, tn)); });
    SAVED.results.forEach((r) => {
      const e = allGames().find(({ g }) => g.id === r.id);
      if (!e || !Array.isArray(r.box)) return;
      r.box.forEach((side, i) => {
        if (!game.teams.includes(e.g.teams[i])) return;
        Object.values(side || {}).forEach((rows) => [].concat(rows).forEach((l) => l && !near.has(l.player) && near.set(l.player, e.g.teams[i])));
      });
    });
    return near;
  }
  // The site's name for what the reader saw: closest of the two teams' players, else an exact-ish match league-wide
  function picResolve(raw, near, known) {
    const n = picNorm(aliasName(raw));
    const best = (list, tol) => {
      let b = null;
      list.forEach((name) => { const e = picLev(n, picNorm(name)); if (!b || e < b[1]) b = [name, e]; });
      return b && b[1] <= tol(b[0]) ? b[0] : null;
    };
    const hit = best([...near.keys()], (nm) => Math.max(1, Math.floor(picNorm(nm).length * 0.25))) || best(known, (nm) => (picNorm(nm).length >= 6 ? 1 : 0));
    return hit ? { name: hit, known: true } : { name: raw, known: false };
  }

  // Every screenshot's rows put together -> { game, players, errors, warnings, box }
  function picBuild() {
    const pick = allGames().find(({ g }) => g.id === pic.gameId);
    const game = pick && pick.g;
    const errors = [], warnings = [], players = new Map();
    const B = window.UFF_STATSHOTS ? UFF_STATSHOTS.BOARDS : null;
    const near = picTeamPlayers(game), known = knownPlayers();
    if (!game) errors.push("Pick the game these stats are for.");
    if (pic.score.some((v) => !/^\d{1,3}$/.test(String(v).trim()))) errors.push("Type both teams' final scores.");
    const read = pic.shots.filter((s) => s.result);
    if (!read.length) errors.push("Add the stat screenshots and press Read stats.");
    pic.shots.forEach((s, si) => {
      if (!s.result || !B) return;
      s.result.notes.forEach((n) => errors.push(`Screenshot ${si + 1}: ${n}`));
      const kind = s.result.kind;
      s.result.rows.forEach((row) => {
        const who = picResolve(row.name, near, known);
        if (!who.known && row.missing.length > B[kind].cols.length / 2) {
          warnings.push(`Screenshot ${si + 1}: skipped a row cut off by the scroll ("${esc(row.name)}"). Make sure every player shows in full on one of the screenshots.`);
          return;
        }
        const key = `${kind}|${who.name.toLowerCase()}`;
        const p = players.get(key) || { key, kind, name: who.name, known: who.known, values: {}, conflicts: new Set(), shots: [] };
        p.shots.push(si + 1);
        Object.entries(row.values).forEach(([f, v]) => { if (f in p.values && p.values[f] !== v) p.conflicts.add(f); else p.values[f] = v; });
        players.set(key, p);
      });
    });
    // A row the reader couldn't name, whose numbers all match a named player's row on the same board, is that player
    // again (cut off by the scroll on one screenshot, whole on another)
    players.forEach((p, key) => {
      if (p.known || pic.names[key] || !Object.keys(p.values).length) return;
      const same = [...players.values()].find((q) => q !== p && q.known && q.kind === p.kind && Object.entries(p.values).every(([f, v]) => q.values[f] === v));
      if (same) players.delete(key);
    });
    players.forEach((p) => {
      if (pic.names[p.key]) p.name = pic.names[p.key].trim() || p.name;
      Object.entries(pic.edits[p.key] || {}).forEach(([f, v]) => {
        if (String(v).trim() === "") return;
        p.values[f] = Number(v);
        p.conflicts.delete(f);
      });
      // Their team on the website; then (a sub, someone not on a roster) the team they've played for in these teams' games
      const site = currentTeam(p.name);
      const onSite = game && site && game.teams.includes(site.name) ? site.name : null;
      p.team = pic.teams[p.key] || onSite || near.get(p.name) || null;
      p.teamFromSite = !pic.teams[p.key] && !!p.team;
      if (game && p.team && !game.teams.includes(p.team)) p.team = null;
      const cols = B[p.kind].cols;
      p.missing = cols.filter(([, f]) => !(f in p.values) || !Number.isFinite(p.values[f])).map(([, f]) => f);
      const label = (fs) => fs.map((f) => cols.find(([, x]) => x === f)[0]).join(", ");
      const where = `${esc(p.name)} (${B[p.kind].title})`;
      if (p.missing.length) errors.push(`${where}: couldn't read ${label(p.missing)}. Type ${p.missing.length === 1 ? "it" : "them"} in below or retake the screenshot.`);
      if (p.conflicts.size) errors.push(`${where}: the screenshots show different numbers for ${label([...p.conflicts])}. Type the right one in below.`);
      if (game && !p.team) errors.push(`${where}: isn't on either team on the website. Pick their team below.`);
      if (!p.known && !pic.names[p.key]) warnings.push(`${esc(p.name)} isn't a player the site knows. Check the spelling below (it's what the reader saw).`);
    });
    // The box score: rows that are all zeros are left out (the board lists everyone in the game)
    const box = game ? game.teams.map(() => ({})) : [];
    if (game) players.forEach((p) => {
      const v = p.values, side = box[game.teams.indexOf(p.team)];
      if (!side || p.missing.length || Object.values(v).every((x) => !x)) return;
      const fix1 = (x) => (Number(x) || 0).toFixed(1);
      const line = p.kind === "passing" ? { player: p.name, comp: v.comp, att: v.att, yds: v.yds, td: v.td, int: v.int, rtg: fix1(v.rtg), cmpPct: fix1(v.cmpPct), avg: fix1(v.avg), lng: v.lng, sacked: 0 }
        : p.kind === "rushing" ? { player: p.name, att: v.att, yds: v.yds, td: v.td, ypc: (v.att ? v.yds / v.att : 0).toFixed(2), fum: v.fum, plus20: v.plus20, lng: v.lng }
        : p.kind === "receiving" ? { player: p.name, tgt: v.tgt, rec: v.rec, yds: v.yds, td: v.td, drop: v.drop, lng: v.lng }
        : { player: p.name, tak: v.tak, tfl: v.tfl, sck: v.sck, saf: v.saf, swat: 0, int: v.int, pbu: v.pbu, pre: v.pre, td: 0, yda: v.yda, tda: v.tda };
      (side[p.kind] = side[p.kind] || []).push(line);
    });
    // Catches should add up to the passer's completions (and yards to his yards, give or take a lateral)
    if (game && !errors.length) box.forEach((side, i) => {
      const sum = (k, f) => (side[k] || []).reduce((n, l) => n + (Number(l[f]) || 0), 0);
      if (!side.passing && !side.receiving) return;
      if (sum("passing", "comp") !== sum("receiving", "rec")) warnings.push(`${esc(game.teams[i])}: completions (${sum("passing", "comp")}) and catches (${sum("receiving", "rec")}) don't match. A row may be missing or misread.`);
      else if (Math.abs(sum("passing", "yds") - sum("receiving", "yds")) > 15) warnings.push(`${esc(game.teams[i])}: passing yards (${sum("passing", "yds")}) and receiving yards (${sum("receiving", "yds")}) are far apart. A row may be missing or misread.`);
    });
    const kinds = new Set(read.map((s) => s.result.kind));
    PIC_BOARDS.forEach(([k, title]) => { if (read.length && !kinds.has(k)) warnings.push(`No ${title} screenshot. That's fine if nobody had ${title.toLowerCase()} stats.`); });
    return { game, players: [...players.values()], errors, warnings, box };
  }

  function picStatsSection() {
    const { game, players, errors, warnings } = picBuild();
    const B = window.UFF_STATSHOTS ? UFF_STATSHOTS.BOARDS : null;
    const saved = game && SAVED.results.find((r) => r.id === game.id);
    const anyRead = pic.shots.some((s) => s.result);
    const table = ([kind, title]) => {
      const rows = players.filter((p) => p.kind === kind);
      if (!rows.length || !B) return "";
      const cols = B[kind].cols;
      return `
        <div class="admin-subhead admin-subhead--small">${title}</div>
        <div class="table-scroll"><table class="tp-table pic-table">
          <thead><tr><th class="team-col">Player</th><th>Team</th>${cols.map(([h]) => `<th>${h}</th>`).join("")}</tr></thead>
          <tbody>${rows.map((p) => `
            <tr>
              <td class="team-col">${p.known ? `<strong>${esc(p.name)}</strong>` : `<input class="pic-name" data-pic-name="${esc(p.key)}" value="${esc(p.name)}" title="Not a player the site knows: fix the spelling">`}<div class="muted small">screenshot ${p.shots.join(", ")}</div></td>
              <td>${p.teamFromSite ? `<span class="pill" title="${esc(p.team)}">${esc((TEAMS.find((t) => t.name === p.team) || {}).code || p.team)}</span>` : `<select class="select pic-team ${p.team ? "" : "pic-bad"}" data-pic-team="${esc(p.key)}">
                <option value="">Team?</option>
                ${(game ? game.teams : []).map((tn) => `<option value="${esc(tn)}" ${p.team === tn ? "selected" : ""}>${esc((TEAMS.find((t) => t.name === tn) || {}).code || tn)}</option>`).join("")}
              </select>`}</td>
              ${cols.map(([, f]) => {
                const bad = p.missing.includes(f) || p.conflicts.has(f);
                return `<td><input class="pic-cell ${bad ? "pic-bad" : ""}" data-pic-cell="${esc(p.key)}" data-f="${f}" inputmode="numeric" value="${f in p.values && !bad ? p.values[f] : ""}"></td>`;
              }).join("")}
            </tr>`).join("")}</tbody>
        </table></div>`;
    };
    return `
      <section>
        <div class="section-head section-head--left"><h2>Stats Adder (Pictures)</h2></div>
        <div class="card admin-card">
          <p class="muted small admin-note">Add screenshots of the end-of-game stat boards (Passing, Rushing, Receiving, Defense; scrolled screenshots of the same board are fine). Paste them with Ctrl+V or pick the files, then press <strong>Read stats</strong>. It reads them right in your browser. Anything it can't read for sure is left empty in red, and the game can't be saved until those are typed in or the screenshot is retaken.</p>
          <div class="pic-drop" id="picDrop" tabindex="0" role="button" aria-label="Paste or drop screenshots here">
            <strong>Paste screenshots here</strong>
            <span class="muted small">Copy a screenshot (or a PNG from Discord), then press Ctrl+V anywhere on this page, or drag the pictures in.</span>
            <button class="btn btn-ghost btn-sm" id="picPaste" type="button">Paste</button>
          </div>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Or pick the files</span><input type="file" id="picFiles" accept="image/*" multiple></label>
            <button class="btn btn-primary" id="picRead" type="button" ${pic.shots.length && !pic.reading ? "" : "disabled"}>Read stats</button>
            ${pic.shots.length ? `<button class="btn btn-ghost" id="picClear" type="button" ${pic.reading ? "disabled" : ""}>Clear all</button>` : ""}
          </div>
          <p class="muted small" id="picProgress">${esc(pic.reading)}</p>
          ${pic.shots.length ? `<div class="pic-shots">${pic.shots.map((s, i) => `
            <figure class="pic-shot">
              <img src="${s.url}" alt="Screenshot ${i + 1}">
              <figcaption><b>${i + 1}.</b> ${s.result ? (s.result.kind ? `${B[s.result.kind].title} &middot; ${s.result.rows.length} row${s.result.rows.length === 1 ? "" : "s"}` : `<span class="warn-text">not read</span>`) : esc(s.label)}
                <button type="button" class="btn btn-ghost btn-sm" data-pic-remove="${i}" ${pic.reading ? "disabled" : ""} aria-label="Remove screenshot ${i + 1}">&times;</button></figcaption>
            </figure>`).join("")}</div>` : ""}
        </div>
        <div class="card admin-card admin-list">
          <div class="admin-subhead">The game</div>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Game</span>
              <select id="picGame" class="select">
                <option value="">Pick the game</option>
                ${LEAGUE.schedule.map((wk) => `<optgroup label="Week ${wk.week}">${wk.games.map((x) => `<option value="${esc(x.id)}" ${x.id === pic.gameId ? "selected" : ""}>${esc(x.id)} &middot; ${esc(x.teams[0])} vs ${esc(x.teams[1])}${Array.isArray(x.score) ? ` (${x.score[0]}-${x.score[1]})` : ""}</option>`).join("")}</optgroup>`).join("")}
              </select>
            </label>
          </div>
          ${game ? `
          <div class="admin-fields">
            <label class="field admin-grow"><span>${esc(game.teams[0])} score</span><input data-pic-score="0" value="${esc(pic.score[0])}" inputmode="numeric"></label>
            <label class="field admin-grow"><span>${esc(game.teams[1])} score</span><input data-pic-score="1" value="${esc(pic.score[1])}" inputmode="numeric"></label>
            <label class="field admin-grow"><span>Date</span><input id="picDate" type="date" value="${esc(pic.date || localDay())}"></label>
          </div>
          ${saved ? `<p class="muted small warn-text">${esc(game.id)} already has a result (${Array.isArray(saved.score) ? `${saved.score[0]}-${saved.score[1]}` : "no score"}, ${statLines(saved.box)} stat lines). Saving replaces it.</p>` : ""}` : ""}
        </div>
        ${anyRead ? `
        <div class="card admin-card admin-list">
          <div id="picCheck">${picCheck(errors, warnings)}</div>
          ${PIC_BOARDS.map(table).join("")}
          <div class="admin-actions">
            <button class="btn btn-primary" id="picSave" type="button" ${errors.length || pic.reading ? "disabled" : ""}>${errors.length ? "Fix the errors above to save" : "Save game"}</button>
          </div>
        </div>` : ""}
      </section>`;
  }
  const picCheck = (errors, warnings) => `
    ${errors.length ? `<div class="pic-errors" role="alert"><strong>Can't save yet</strong><ul class="admin-notes">${errors.map((e) => `<li>${e}</li>`).join("")}</ul></div>` : `<p class="ok-text">Everything read. Check the numbers against the screenshots, then save.</p>`}
    ${warnings.length ? `<ul class="admin-notes muted">${warnings.map((w) => `<li>${w}</li>`).join("")}</ul>` : ""}`;
  // After a typed fix: just the error list, the save button and the red boxes (a full redraw would swallow a click)
  function picRefresh() {
    const box = document.getElementById("picCheck");
    if (!box) return; // nothing read yet, so nothing to recheck
    const { players, errors, warnings } = picBuild();
    box.innerHTML = picCheck(errors, warnings);
    const save = document.getElementById("picSave");
    save.disabled = !!(errors.length || pic.reading);
    save.textContent = errors.length ? "Fix the errors above to save" : "Save game";
    const byKey = new Map(players.map((p) => [p.key, p]));
    document.querySelectorAll("[data-pic-cell]").forEach((el) => {
      const p = byKey.get(el.dataset.picCell);
      el.classList.toggle("pic-bad", !!p && (p.missing.includes(el.dataset.f) || p.conflicts.has(el.dataset.f)));
    });
    document.querySelectorAll("[data-pic-team]").forEach((el) => el.classList.toggle("pic-bad", !el.value));
  }

  async function picRead() {
    try {
      pic.reading = "Loading the reader…";
      renderKeepScroll();
      await picLoad();
      const show = (t) => { pic.reading = t; const el = document.getElementById("picProgress"); if (el) el.textContent = t; };
      for (let i = 0; i < pic.shots.length; i++) {
        const s = pic.shots[i];
        show(`Reading screenshot ${i + 1} of ${pic.shots.length}…`);
        try {
          s.result = await UFF_STATSHOTS.readShot(s.url, (r, n) => show(`Reading screenshot ${i + 1} of ${pic.shots.length} (row ${r} of ${n})…`));
        } catch (err) {
          s.result = { kind: null, rows: [], notes: [err.message] };
        }
      }
      pic.reading = "";
    } catch (err) {
      pic.reading = "";
      adminError = err.message;
    }
    renderKeepScroll();
  }

  function resultsSection() {
    return `
      <section>
        <div class="section-head section-head--left"><h2>Game Results</h2></div>
        <div class="card admin-card">
          <p class="muted small admin-note">Paste the full game recap. The score, box score and every player's stats update Scores, Standings, Stats and Award Candidates for everyone once you save.</p>
          <textarea id="resPaste" class="admin-textarea" rows="8" placeholder="UFF | Week 1 Game Recap&#10;KANSAS CITY JAZZ 6 — 0 SHIROISHI SAMURAI&#10;...">${resDraft ? resDraft.text : ""}</textarea>
          <div id="resPreview">${resultPreview()}</div>
        </div>
        ${recordedGames()}
      </section>`;
  }

  // Same fingerprint as the server (netlify/functions/admin.mjs): spacing and blank lines don't count
  async function recapHash(text) {
    const norm = text.split(/\r?\n/).map((l) => l.trim().replace(/\s+/g, " ")).filter(Boolean).join("\n");
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(norm));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function updateResultDraft(text) {
    if (!text.trim()) { resDraft = null; return; }
    const recap = parseRecap(text);
    const prev = resDraft && resDraft.gameId;
    const found = findGame(recap);
    const draft = (resDraft = { text, recap, gameId: found ? found.id : prev || "", dupOf: null });
    // Warn right away if this exact recap was already saved
    recapHash(text).then((h) => {
      const dup = SAVED.results.find((r) => r.sourceHash === h);
      if (resDraft !== draft || !dup) return;
      draft.dupOf = dup.id;
      showResultPreview();
    }).catch(() => {});
  }

  // ---- Transactions: read pasted Discord transaction posts ----

  const TX_EVENTS = [
    ["sign", /^(.*?)\s+has signed with\s+(.+?)[\s!.]*$/i],
    ["sign", /^(.*?)\s+has accepted the offer to\s+(.+?)[\s!.]*$/i],
    ["promotion", /^(.*?)\s+has been promoted to\s+(.+?)\s+of\s+(.+?)[\s!.]*$/i],
    ["release", /^(.*?)\s+(?:has been|was)\s+released\s+(?:by|from)\s+(.+?)[\s!.]*$/i],
    ["demand", /^(.*?)\s+has\s+demanded\s+(?:a\s+release\s+)?(?:from\s+)?(.+?)[\s!.]*$/i],
    // "@peachi® lie917 demands release from :NO~1: @New Orleans Raiders"
    ["demand", /^(.*?)\s+demands?\s+(?:a\s+)?(?:release\s+)?from\s+(.+?)[\s!.]*$/i]
  ];
  const localDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  const to24 = (h, m, ap) => `${String((Number(h) % 12) + (/p/i.test(ap) ? 12 : 0)).padStart(2, "0")}:${m}`;

  // "@2 trey (@Aloneinnewyorkcity)®" -> "2 trey", "@desiredsantana®" -> "desiredsantana"
  function mentionName(s) {
    // "<@816767631222505538> xxlopzj" -> "xxlopzj" (keep the raw tag only if there's no name after it)
    // and a cut-off handle at the end ("Vljla6i (@") goes too
    s = s.replace(/<@[!&]?\d+>\s*(?=\S)/g, "").replace(/(\S)\s*\(@[^)]*$/, "$1").trim().replace(/^@/, "");
    const m = s.match(/^(.+?)\s*(?:\(@[^)]*\))?\s*®/);
    return (m ? m[1] : s.replace(/[®!.]+$/, "")).trim();
  }

  // ":SCB: @Sarnia City Broncos" -> "Sarnia City Broncos"
  function txTeam(s) {
    const raw = s.replace(/:[^:\s]+:/g, "").replace(/@/g, "").replace(/[!.]+$/, "").trim();
    const t = TEAMS.find((x) => normTeam(x.name) === normTeam(raw));
    return t ? t.name : raw;
  }

  // "Today at 3:23 PM" / "Yesterday at 9:05 AM" / "10/15/2026 3:23 PM"
  function txWhen(line, day) {
    let m = line.match(/\b(today|yesterday)\s+at\s+(\d{1,2}):(\d{2})\s*([AP]M)/i);
    if (m) {
      const d = new Date(`${day}T12:00:00`);
      if (/yesterday/i.test(m[1])) d.setDate(d.getDate() - 1);
      return { date: localDay(d), time: to24(m[2], m[3], m[4]) };
    }
    m = line.match(/(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4}),?\s+(\d{1,2}):(\d{2})\s*([AP]M)/i);
    if (m) {
      const y = m[3].length === 2 ? `20${m[3]}` : m[3];
      return { date: `${y}-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}`, time: to24(m[4], m[5], m[6]) };
    }
    return null;
  }

  function parseTransactions(text, day) {
    const known = knownPlayers();
    const out = { list: [], renamed: [] };
    const rename = (raw) => {
      const name = siteName(raw, known);
      if (name.toLowerCase() !== raw.toLowerCase() && !out.renamed.some(([a]) => a === raw)) out.renamed.push([raw, name]);
      return name;
    };
    let cur = null, wantBy = false, headerWhen = null;
    text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).forEach((line) => {
      // A Discord message header ("ZevoraV2 APP — Yesterday at 10:25 PM") dates the transaction under it
      if (/(^|\s)[—–]\s*(today|yesterday|\d{1,2}\/)/i.test(line) && txWhen(line, day)) { headerWhen = txWhen(line, day); return; }
      for (const [type, re] of TX_EVENTS) {
        const m = line.match(re);
        if (!m) continue;
        cur = { type, player: rename(mentionName(m[1])), ...(headerWhen || {}) };
        headerWhen = null;
        if (type === "promotion") { cur.role = m[2].trim(); cur.team = txTeam(m[3]); } else cur.team = txTeam(m[2]);
        out.list.push(cur);
        wantBy = false;
        return;
      }
      if (!cur) return;
      let m;
      if (/^by$/i.test(line)) { wantBy = true; return; }
      if (wantBy) { cur.by = rename(mentionName(line)); wantBy = false; return; }
      if ((m = line.match(/offered by\s*[-–—:]\s*(.+)$/i))) { cur.by = rename(mentionName(m[1])); return; }
      if (/demands?\s+left/i.test(line)) cur.note = line.replace(/^[^\w]+/, "");
      const when = !cur.date && txWhen(line, day);
      if (when) Object.assign(cur, when);
    });
    // Anything without its own time gets the chosen day; skip ones already on the Updates page
    const have = new Set(LEAGUE.updates.map(updateKey));
    out.list.forEach((u) => {
      u.date = u.date || day;
      u.dup = have.has(updateKey(u));
      have.add(updateKey(u));
    });
    return out;
  }

  let txDraft = null; // { text, day, parsed, dupPaste }

  function txPreview() {
    if (!txDraft) return "";
    const { list, renamed } = txDraft.parsed;
    const fresh = list.filter((u) => !u.dup);
    const notes = [];
    if (txDraft.dupPaste) notes.push("<strong>These exact transactions were already entered.</strong> They can't be saved again.");
    if (!list.length) notes.push("Couldn't find any signings, demands, releases or promotions in that paste.");
    [...new Set(list.map((u) => u.team))].forEach((t) => {
      if (!TEAMS.some((x) => x.name === t)) notes.push(`"${t}" isn't a team in the league.`);
    });
    if (list.length > fresh.length) notes.push(`${list.length - fresh.length} already on the Updates page, so ${list.length - fresh.length === 1 ? "it" : "they"} will be skipped.`);
    renamed.forEach(([a, b]) => notes.push(`${a} will be saved as ${b}.`));
    return `
      <div class="admin-fields admin-game-pick">
        <label class="field"><span>"Today" in the paste means</span><input type="date" id="txDay" class="select" value="${txDraft.day}"></label>
      </div>
      ${notes.length ? `<ul class="admin-notes">${notes.map((n) => `<li>${n}</li>`).join("")}</ul>` : ""}
      ${list.length ? `<div class="update-list admin-preview">${list.map((u) =>
        updateRow(u, u.dup ? `<span class="pill">Already posted</span>` : "")).join("")}</div>` : ""}
      <div class="admin-actions">
        <button class="btn btn-primary" id="txSave" ${fresh.length && !txDraft.dupPaste ? "" : "disabled"}>Save ${fresh.length || ""} transaction${fresh.length === 1 ? "" : "s"}</button>
        <button class="btn btn-ghost" id="txClear">Clear</button>
      </div>`;
  }

  // ---- All-Flag teams: read a pasted "Season 6- All Flags Teams" post ----

  // A name from the post -> the site's name for that player (nicknames, then full names, then a unique partial match)
  // Everyone the site has a name for: Legacy, rosters, coaches, stat sheets, box scores and award winners
  function allPlayerNames() {
    const award = Object.values(LEAGUE.awardWinners || {}).flatMap((list) => Object.values(list))
      .flatMap((v) => (Array.isArray(v) ? v : typeof v === "string" ? [v] : v && v.player ? [v.player] : []))
      .filter((n) => n !== "N/A").map(aliasName);
    return [...new Set([...preferredSpellings().values(), ...knownPlayers(), ...award])];
  }

  // How many single-letter edits (or swapped neighbors) turn a into b
  function editDistance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }

  function matchAllFlagName(raw) {
    const aliased = rawAlias(raw);
    if (aliased !== raw) return { player: aliasName(aliased), sure: true };
    const names = allPlayerNames();
    const exact = names.find((n) => n.toLowerCase() === raw.toLowerCase());
    if (exact) return { player: exact, sure: true };
    const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
    const n = norm(raw);
    if (n.length >= 3) {
      const starts = names.filter((x) => norm(x).startsWith(n));
      if (starts.length === 1) return { player: starts[0], sure: true };
      const has = names.filter((x) => norm(x).includes(n));
      if (has.length === 1) return { player: has[0], sure: true };
      if (starts[0] || has[0]) return { player: starts[0] || has[0], sure: false };
    }
    // A typo ("Coldveiw" -> "coldview"): the one close spelling, as a guess to check
    if (n.length >= 5) {
      const close = names.filter((x) => Math.abs(norm(x).length - n.length) <= 2 && editDistance(norm(x), n) <= 2);
      if (close.length === 1) return { player: close[0], sure: false };
    }
    return { player: raw, sure: false };
  }

  function parseAllFlag(text) {
    const out = { season: null, picks: [] };
    let tier = 0, side = "offense";
    text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).forEach((line) => {
      let m;
      if (!out.season && (m = line.match(/season\s*(\d+)/i))) out.season = Number(m[1]);
      // "1st Team All-Flag Offense"
      if ((m = line.match(/\b(1st|2nd|3rd|first|second|third)\b.*\bteam\b/i))) {
        tier = { "1st": 1, first: 1, "2nd": 2, second: 2, "3rd": 3, third: 3 }[m[1].toLowerCase()];
        side = /defen[cs]e/i.test(line) ? "defense" : "offense";
        return;
      }
      // "QB- :SIN: Firmy"
      if (tier && (m = line.match(/^([A-Za-z]{2,3})\s*[-–—]\s*(.+)$/))) {
        const code = ((m[2].match(/:([^:\s]+):/) || [])[1] || "").replace(/~\d+$/, "").replace(/\d+$/, "").toUpperCase();
        const typed = m[2].replace(/:[^:\s]+:/g, "").trim();
        if (typed) out.picks.push({ tier, side, pos: m[1].toUpperCase(), team: code, typed, ...matchAllFlagName(typed) });
      }
    });
    return out;
  }

  let afDraft = null; // { text, parsed }

  function allFlagPreview() {
    if (!afDraft) return "";
    const { season, picks } = afDraft.parsed;
    const unsure = picks.filter((p) => !p.sure).length;
    const notes = [];
    if (!picks.length) notes.push(`Couldn't find any picks. Lines should look like "QB- :SIN: Firmy" under a "1st Team All-Flag Offense" heading.`);
    if (!season) notes.push("Couldn't find the season in the post. Type it in the box.");
    if (unsure) notes.push(`<strong>${unsure} name${unsure === 1 ? "" : "s"} to check</strong> (highlighted). Change the name in the box if it's the wrong player.`);
    if (season && (SAVED.allFlag || {})[season]) notes.push(`Saving replaces the Season ${season} All-Flag teams that are already saved.`);
    const groups = [1, 2, 3].flatMap((t) => ["offense", "defense"].map((side) => ({ t, side, rows: picks.map((p, i) => ({ p, i })).filter(({ p }) => p.tier === t && p.side === side) })))
      .filter((g) => g.rows.length);
    return `
      <div class="admin-fields admin-game-pick">
        <label class="field"><span>Season</span><input id="afSeason" class="select af-season-input" inputmode="numeric" value="${season || ""}"></label>
      </div>
      ${notes.length ? `<ul class="admin-notes">${notes.map((n) => `<li>${n}</li>`).join("")}</ul>` : ""}
      ${groups.map((g) => `
        <div class="admin-subhead admin-subhead--small">${AF_TIER[g.t]} Team &middot; ${g.side === "offense" ? "Offense" : "Defense"}</div>
        ${g.rows.map(({ p, i }) => `
          <div class="af-edit-row ${p.sure ? "" : "warn"}">
            <span class="af-pos">${esc(p.pos)}</span>
            <span class="af-edit-team">${esc(p.team || "&ndash;")}</span>
            <input class="af-edit-name" data-af-i="${i}" value="${esc(p.player)}" list="playerNames" aria-label="Player">
            <span class="muted small">${p.typed.toLowerCase() !== p.player.toLowerCase() ? `typed &ldquo;${esc(p.typed)}&rdquo;` : ""}</span>
          </div>`).join("")}`).join("")}
      <datalist id="playerNames">${allPlayerNames().map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
      <div class="admin-actions">
        <button class="btn btn-primary" id="afSave" ${picks.length ? "" : "disabled"}>Save ${picks.length || ""} All-Flag pick${picks.length === 1 ? "" : "s"}</button>
        <button class="btn btn-ghost" id="afClear">Clear</button>
      </div>`;
  }

  function allFlagAdminSection() {
    const seasons = Object.keys(SAVED.allFlag || {}).map(Number).sort((a, b) => b - a);
    return `
      <section>
        <div class="section-head section-head--left"><h2>All-Flag Adder</h2></div>
        <div class="card admin-card">
          <p class="muted small admin-note">Paste the whole All-Flag post from Discord (1st, 2nd and 3rd Team, offense and defense). Check the names in the preview, then save. The teams go on the All-Flag page and on each player's page, and from Season ${LEAGUE.legacy.allFlagCountsFrom || 1} on they add to Legacy (1st Team ${LEAGUE.legacy.points.find((g) => g.codes.includes("FIRST_TEAM")).value} pts, 2nd Team ${LEAGUE.legacy.points.find((g) => g.codes.includes("SECOND_TEAM")).value} pts).</p>
          <textarea id="afPaste" class="admin-textarea" rows="8" placeholder=":UFF: Season 6- All Flags Teams&#10;1st Team All-Flag Offense&#10;QB- :SIN: Firmy&#10;...">${afDraft ? esc(afDraft.text) : ""}</textarea>
          <div id="afPreview">${allFlagPreview()}</div>
        </div>
        ${seasons.length ? `
          <div class="card admin-card admin-list">
            <div class="admin-subhead admin-subhead--small">Saved All-Flag teams</div>
            ${seasons.map((s) => `
              <div class="list-row">
                <span><a class="plink" href="#/allflag/${s}">Season ${s}</a> <span class="muted small">&middot; ${SAVED.allFlag[s].length} picks</span></span>
                <button type="button" class="btn btn-ghost btn-sm" data-af-del="${s}">Delete</button>
              </div>`).join("")}
          </div>` : ""}
      </section>`;
  }

  function transactionsSection() {
    const saved = [...SAVED.updates].sort((a, b) => `${b.date} ${b.time || ""}`.localeCompare(`${a.date} ${a.time || ""}`));
    return `
      <section>
        <div class="section-head section-head--left"><h2>Transactions</h2></div>
        <div class="card admin-card">
          <p class="muted small admin-note">Paste signings, offers accepted, demands, releases and promotions straight from Discord (several at once is fine). They go on the Updates page and update team rosters for everyone once you save.</p>
          <textarea id="txPaste" class="admin-textarea" rows="8" placeholder="✍️ Signing&#10;@player has signed with Pittsburg Sentinels!&#10;...">${txDraft ? txDraft.text : ""}</textarea>
          <div id="txPreview">${txPreview()}</div>
        </div>
        ${saved.length ? `
          <div class="update-list admin-list">
            ${saved.map((u) => updateRow(u, `<button class="btn btn-ghost btn-sm" data-del-update="${u.id}">Delete</button>`)).join("")}
          </div>` : ""}
      </section>`;
  }

  function updateTxDraft(text, day) {
    if (!text.trim()) { txDraft = null; return; }
    day = day || (txDraft && txDraft.day) || localDay();
    const draft = (txDraft = { text, day, parsed: parseTransactions(text, day), dupPaste: false });
    recapHash(text).then((h) => {
      if (txDraft !== draft || !SAVED.updates.some((u) => u.sourceHash === h)) return;
      draft.dupPaste = true;
      document.getElementById("txPreview").innerHTML = txPreview();
    }).catch(() => {});
  }

  // Results change standings, stats and awards everywhere, so reload to rebuild it all
  function reloadWithFlash(msg) {
    try {
      sessionStorage.setItem("uffAdminFlash", msg);
      if (statsEditName && adminTab === "playerstats") sessionStorage.setItem("uffStatsEdit", statsEditName);
    } catch (e) {}
    location.reload();
  }
  try {
    adminFlash = sessionStorage.getItem("uffAdminFlash") || "";
    sessionStorage.removeItem("uffAdminFlash");
  } catch (e) {}

  const ADMIN_TABS = [
    ["overview", "Overview", "stats", () => adminOverview()],
    ["stats", "Stat Adder", "scores", () => resultsSection()],
    ["pictures", "Stats Adder (Pictures)", "image", () => picStatsSection()],
    ["scores", "Score Editor", "football", () => scoreEditorSection()],
    ["boxscores", "Box Score Editor", "scores", () => boxScoreEditorSection()],
    ["undo", "Undo Changes", "shield", () => undoChangesSection()],
    ["playerstats", "Player Stats", "trend", () => playerStatsAdminSection()],
    ["transactions", "Transactions", "updates", () => transactionsSection()],
    ["players", "Players", "legacy", () => playersAdminSection()],
    ["honors", "Honors", "awards", () => honorsAdminSection()],
    ["teams", "Teams", "teams", () => teamsAdminSection()],
    ["deadlines", "Deadlines", "clock", () => deadlinesAdminSection()],
    ["schedule", "Schedule", "schedule", () => scheduleAdminSection()],
    ["primetime", "Primetime", "star", () => primetimeAdminSection()],
    ["streams", "Live Streams", "live", () => streamsAdminSection()],
    ["vods", "VODs", "play", () => vodsAdminSection()],
    ["suspensions", "Suspensions", "shield", () => suspensionsAdminSection()],
    ["playoffs", "Playoffs", "playoff", () => playoffsAdminSection()],
    ["bowls", "Bowl History", "bowl", () => bowlsAdminSection()],
    ["allflag", "All-Flag", "star", () => allFlagAdminSection()],
    ["positions", "Positions", "compare", () => positionsSection()],
    ["fantasy", "Fantasy Points", "trend", () => fantasyAdminSection()],
    ["buildteam", "Build a Team", "star", () => btAdminSection()],
    ["franchiseovr", "Franchise Mode", "football", () => frAdminSection()],
    ["lists", "Rankings, Rivalries & HOF", "awards", () => listsAdminSection()],
    ["legacy", "Legacy Editor", "legacy", () => legacyAdminSection()],
    ["teamhof", "Team Hall of Fame", "awards", () => teamHofAdminSection()],
    ["backups", "Backups & Seasons", "shield", () => backupsAdminSection()],
    ["staff", "Staff & Settings", "shield", () => staffAdminSection()]
  ];
  // Overview stays first (it's where Admin opens); every other tab is in A-Z order by its name
  ADMIN_TABS.splice(1, ADMIN_TABS.length, ...ADMIN_TABS.slice(1).sort((a, b) => a[1].localeCompare(b[1], undefined, { sensitivity: "base" })));
  let adminTab = "overview";

  function adminOverview() {
    const finals = LEAGUE.schedule.reduce((n, w) => n + w.games.filter((g) => Array.isArray(g.score)).length, 0);
    const games = LEAGUE.schedule.reduce((n, w) => n + w.games.length, 0);
    const po = bracket();
    return `
      <div class="stat-chips admin-chips">
        <div class="card stat-chip"><span class="eyebrow">Teams</span><span class="num">${TEAMS.length}</span></div>
        <div class="card stat-chip"><span class="eyebrow">Games final</span><span class="num">${finals} / ${games}</span></div>
        <div class="card stat-chip"><span class="eyebrow">Updates</span><span class="num">${UPDATES.length}</span></div>
        <div class="card stat-chip"><span class="eyebrow">Live streams</span><span class="num">${(SAVED.streams || []).length}</span></div>
        <div class="card stat-chip"><span class="eyebrow">Playoff bracket</span><span class="num">${po ? `${po.rounds.length} round${po.rounds.length === 1 ? "" : "s"}` : "None"}</span></div>
        <div class="card stat-chip"><span class="eyebrow">Legacy players</span><span class="num">${LEAGUE.legacy.players.length}</span></div>
      </div>
      ${SITE_ACCOUNTS && !(ACCT.user && ACCT.user.isStaff) ? `
      <div class="card admin-card admin-predictions-link">
        <div class="admin-subhead">UFF Predictions</div>
        <p class="muted small">Over/Under and Game Winner markets, parlays, credits and rewards show up as tabs here once you're signed in to the site with an account that has an Admin role (that's separate from this league login).</p>
        <div class="admin-actions">
          <a class="btn btn-primary btn-sm" href="#/uff-predictions/manage">Add an Over/Under or Game Winner</a>
          <a class="btn btn-ghost btn-sm" href="#/uff-admin/challenges">Multi-pick challenges</a>
          <a class="btn btn-ghost btn-sm" href="#/uff-admin">Admin</a>
        </div>
      </div>` : ""}
      ${adminRole() === "owner" ? activitySection(25) : ""}`;
  }

  function admin() {
    const session = getAdmin();
    const user = session && session.user;
    if (user) {
      const tab = ADMIN_TABS.find(([k]) => k === adminTab && tabAllowed(k)) || ADMIN_TABS[0];
      return `
        <div class="wrap admin-page">
          <div class="page-head page-head--row">
            <div>
              <h1>Admin</h1>
              <p class="muted">Logged in as <strong>${esc(user)}</strong> &middot; ${esc({ owner: "Owner", admin: "Admin", stats: "Stats staff" }[adminRole()] || "Staff")}</p>
            </div>
            <button class="btn btn-ghost" id="adminLogout">Log out</button>
          </div>
          ${adminTabRow(`league:${tab[0]}`)}
          ${flashBox()}
          ${tab[3]()}
        </div>`;
    }
    // A site account with a staff/admin role is signed in to the League Admin by the server instead of typing it
    // (the Worker makes the league token; the local server uses the league login saved on this computer)
    if (SITE_ACCOUNTS && ACCT.user && ACCT.user.isStaff && !leagueAuto.off && !leagueAuto.error) {
      if (!leagueAuto.busy) {
        leagueAuto.busy = true;
        localApi("/api/auth/league-login", {})
          .then((s) => { setAdmin({ user: s.user, token: s.token, auto: true }); adminError = ""; }, (err) => { leagueAuto.error = err.message; })
          .then(() => { leagueAuto.busy = false; if (location.hash.replace(/^#\/?/, "").split("/")[0] === "admin") render(); });
      }
      return `<div class="wrap"><div class="card pm-state league-auto"><span class="pm-spin"></span>Signing ${esc(ACCT.user.username)} in to the League Admin&hellip;</div></div>`;
    }
    const back = `${location.origin}${location.pathname}#/admin`;
    return `
      <div class="wrap">
        <div class="login-wrap">
          <div class="card login-card">
            <img src="${LEAGUE.brandLogo}" alt="" class="login-logo">
            <h1>Admin Login</h1>
            <p class="muted">League staff only. Sign in with the Discord account that has your UFF staff role.</p>
            ${loginProblem || adminError ? `<p class="login-error">${esc(loginProblem || adminError)}</p>` : ""}
            <a class="btn btn-primary login-btn" href="${LEAGUE_SERVER}/auth/start?return=${encodeURIComponent(back)}">Sign in with Discord</a>
          </div>
        </div>
      </div>`;
  }

  /* ---------- Live streams, playoffs, predictions, past bowls ---------- */

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const clone = (o) => JSON.parse(JSON.stringify(o));

  // Logo for any team name: league teams, past teams listed in data.js, otherwise the UFF logo
  function anyTeamLogo(name, size = "") {
    const t = TEAMS.find((x) => x.name === name);
    if (t) return teamLogo(t, size);
    const past = Object.keys(LEAGUE.pastTeams || {}).find((n) => n.toLowerCase() === String(name || "").trim().toLowerCase());
    return past
      ? `<img class="team-logo custom ${size}" src="${LEAGUE.pastTeams[past]}${LEAGUE.logoVersion ? `?v=${LEAGUE.logoVersion}` : ""}" alt="${esc(past)} logo">`
      : `<img class="team-logo ${size}" src="${LEAGUE.brandLogo}" alt="">`;
  }

  // Team name with its logo
  function teamChip(name, size = "") {
    if (!name) return `<span class="team-cell muted">TBD</span>`;
    return `<span class="team-cell">${anyTeamLogo(name, size)}<span>${esc(name)}</span></span>`;
  }

  // YouTube / Twitch link -> embeddable player address (Twitch needs this site's domain)
  function streamEmbed(url) {
    let m;
    const host = location.hostname || "localhost";
    if ((m = url.match(/twitch\.tv\/videos\/(\d+)/i))) return `https://player.twitch.tv/?video=${m[1]}&parent=${host}`;
    if ((m = url.match(/(?:clips\.twitch\.tv\/|twitch\.tv\/[A-Za-z0-9_]+\/clip\/)([\w-]+)/i))) return `https://clips.twitch.tv/embed?clip=${m[1]}&parent=${host}`;
    if ((m = url.match(/twitch\.tv\/([A-Za-z0-9_]+)/i))) return `https://player.twitch.tv/?channel=${m[1]}&parent=${host}`;
    if ((m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|live\/|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/i))) return `https://www.youtube.com/embed/${m[1]}`;
    if ((m = url.match(/youtube\.com\/channel\/(UC[\w-]+)/i))) return `https://www.youtube.com/embed/live_stream?channel=${m[1]}`;
    return null;
  }

  function liveSection() {
    const list = (SAVED.streams || []).map((s) => ({ ...s, embed: streamEmbed(s.url) })).filter((s) => s.embed);
    if (!list.length) return "";
    return `
      <section class="wrap live-wrap">
        <div class="section-head section-head--left"><h2><span class="live-dot"></span>Live Now</h2></div>
        <div class="live-grid">
          ${list.map((s) => `
            <div class="card live-card">
              <div class="live-frame"><iframe src="${esc(s.embed)}" title="${esc(s.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
              <div class="live-title">${esc(s.title)}</div>
            </div>`).join("")}
        </div>
      </section>`;
  }

  // ---- Bracket rules (shared by the Playoff page, Predictions and the admin editor) ----

  // Which side won a real bracket game ("a" / "b"): the "advances" pick, otherwise the higher score
  function winnerSide(g) {
    if ((g.adv === "a" || g.adv === "b") && g[g.adv]) return g.adv;
    const a = Number(g.sa), b = Number(g.sb);
    if (g.sa !== "" && g.sb !== "" && Number.isFinite(a) && Number.isFinite(b) && a !== b && g.a && g.b) return a > b ? "a" : "b";
    return "";
  }
  const gameWinner = (g) => { const s = winnerSide(g); return s ? g[s] : ""; };
  const seedOf = (g, s) => (s === "a" ? g.seedA : g.seedB) || "";

  // Spots in a round that the previous round's winners fill, in order: TBD spots and spots already filled
  // by "Send winners". Each is [game index, "a"|"b", which previous game feeds it].
  function feederSlots(round, r) {
    const out = [];
    if (r === 0) return out;
    let k = 0;
    round.games.forEach((g, gi) => ["a", "b"].forEach((s) => {
      const from = s === "a" ? g.fromA : g.fromB;
      if (from == null && g[s]) return;
      out.push([gi, s, from != null ? from : k]);
      k++;
    }));
    return out;
  }

  // The bracket saved on the Admin page (data.js can also hold one under `playoffs`)
  const bracket = () => {
    const po = SAVED.playoffs || LEAGUE.playoffs;
    if (po && po.rounds && po.rounds.length) return po;
    // No preview until this season has a final game (a new season starts at 0-0 for everyone)
    const started = LEAGUE.schedule.some((w) => w.games.some((g) => Array.isArray(g.score)));
    const postedField = LEAGUE.home && Array.isArray(LEAGUE.home.playoffSeeds) && LEAGUE.home.playoffSeeds.length >= 10;
    return TOP10_PREVIEW && (started || postedField) ? top10Bracket(po) : null;
  };

  // Until a bracket is posted on Admin -> Playoffs, the top 10 teams in the Power Rankings make one (TOP10_PREVIEW = false turns it off).
  // Seeds 1-6 get a bye; Wild Card 8v9 and 7v10; Quarterfinals 1 v 8/9 winner, 4v5, 2 v 7/10 winner, 3v6;
  // Semifinals, then the United Flag Bowl. Seeds update as games finish.
  const TOP10_PREVIEW = true;
  // The bracket starts as a live preview, then becomes official automatically when
  // every regular-season fixture has a valid final score.
  function regularSeasonComplete() {
    const games = LEAGUE.schedule.flatMap((w) => (w.games || []).filter((g) => !g.exhibition));
    return games.length > 0 && games.every((g) => Array.isArray(g.score) && g.score.length === 2 && g.score.every((n) => Number.isFinite(Number(n))));
  }
  // Seeds follow the record first, then strength of schedule (the records of the
  // opponents each team actually played), then point differential and points scored.
  // Power Rankings are not used for playoff seeding.
  function top10Seeds() {
    const postedSeeds = LEAGUE.home && LEAGUE.home.playoffSeeds;
    if (Array.isArray(postedSeeds) && postedSeeds.length >= 10) {
      const known = new Set(TEAMS.map((t) => t.name));
      const official = postedSeeds.filter((name) => known.has(name)).slice(0, 10);
      if (official.length === 10) return official;
    }
    const byName = new Map(TEAMS.map((t) => [t.name, t]));
    const opponents = new Map(TEAMS.map((t) => [t.name, []]));
    LEAGUE.schedule.forEach((wk) => (wk.games || []).forEach((g) => {
      if (g.exhibition || !Array.isArray(g.score) || g.score[0] === g.score[1]) return;
      const [a, b] = g.teams || [];
      if (byName.has(a) && byName.has(b)) {
        opponents.get(a).push(b);
        opponents.get(b).push(a);
      }
    }));
    const winPct = (t) => {
      const games = (t.w || 0) + (t.l || 0);
      return games ? (t.w || 0) / games : 0;
    };
    const sos = (t) => {
      const list = opponents.get(t.name) || [];
      return list.length ? list.reduce((n, name) => n + winPct(byName.get(name)), 0) / list.length : 0;
    };
    return [...TEAMS].filter((t) => !t.disbanded && !playoffOut(t)).sort((a, b) =>
      winPct(b) - winPct(a) || sos(b) - sos(a) || (b.pf - b.pa) - (a.pf - a.pa) || b.pf - a.pf || a.name.localeCompare(b.name))
      .slice(0, 10).map((t) => t.name);
  }
  function top10Bracket(saved) {
    const S = top10Seeds();
    if (S.length < 10) return null;
    const game = (sa, sb) => ({ a: sa ? S[sa - 1] : "", seedA: sa ? String(sa) : "", b: sb ? S[sb - 1] : "", seedB: sb ? String(sb) : "",
      sa: "", sb: "", adv: "", fromA: null, fromB: null });
    const posted = LEAGUE.home && LEAGUE.home.playoffAdvances || {};
    const wc = [game(8, 9), game(7, 10)];
    (posted.wildCard || []).slice(0, 2).forEach((side, i) => { if (side === "a" || side === "b") wc[i].adv = side; });
    const q1 = { ...game(1, 0), fromB: 0 };
    const q3 = { ...game(2, 0), fromB: 1 };
    const fillWinner = (target, source) => {
      const side = winnerSide(source);
      if (side) { target.b = source[side]; target.seedB = side === "a" ? (source.seedA || "") : (source.seedB || ""); }
    };
    fillWinner(q1, wc[0]);
    fillWinner(q3, wc[1]);
    const q2 = game(4, 5);
    const qfAdv = (posted.quarterfinals || [])[0];
    if (qfAdv === "a" || qfAdv === "b") q2.adv = qfAdv;
    const q4 = game(3, 6);
    const semi1 = { ...game(0, 0), fromA: 0, fromB: 1 };
    const semi2 = { ...game(0, 0), fromA: 2, fromB: 3 };
    const fillWinnerSide = (target, targetSide, source) => {
      const side = winnerSide(source);
      if (side) {
        target[targetSide] = source[side];
        target[targetSide === "a" ? "seedA" : "seedB"] = side === "a" ? (source.seedA || "") : (source.seedB || "");
      }
    };
    fillWinnerSide(semi1, "a", q1);
    fillWinnerSide(semi1, "b", q2);
    fillWinnerSide(semi2, "a", q3);
    fillWinnerSide(semi2, "b", q4);
    return {
      title: `Season ${LEAGUE.season} Playoffs`,
      logo: (saved && saved.logo) || (LEAGUE.bowlLogos || {})[LEAGUE.season] || "",
      preview: !regularSeasonComplete(),
      rounds: [
        { name: "Wild Card", games: wc },
        { name: "Quarterfinals", games: [q1, q2, q3, q4] },
        { name: "Semifinals", games: [semi1, semi2] },
        { name: `United Flag Bowl ${roman(LEAGUE.season)}`, games: [game(0, 0)] }
      ]
    };
  }

  // The championship result when the last round is a single decided game
  function bracketFinal() {
    const po = bracket();
    const last = po && po.rounds[po.rounds.length - 1];
    if (!last || last.games.length !== 1) return null;
    const g = last.games[0];
    const win = gameWinner(g);
    if (!win) return null;
    const winA = win === g.a;
    return { champion: win, runnerUp: winA ? g.b : g.a, scoreA: winA ? g.sa : g.sb, scoreB: winA ? g.sb : g.sa };
  }

  function bracketHead(po, sub, showLogo) {
    return `
      <div class="page-head bracket-head">
        ${showLogo && po.logo ? `<img class="bracket-logo" src="${esc(po.logo)}" alt="">` : ""}
        <div>
          <h1>${esc(po.title)}</h1>
          <p class="muted">${sub}</p>
        </div>
      </div>`;
  }

  // Short team name for bracket boxes: the team's code from data.js ("KCJ"), else its nickname
  function teamShort(name) {
    const t = TEAMS.find((x) => x.name === name);
    return t ? t.code || name.split(" ").pop() : name;
  }
  // A bracket box filled with the team's color, its text in the team's secondary color (both in data.js);
  // teams without a secondary color get dark or white text, whichever reads better
  function teamTint(name) {
    const t = name && TEAMS.find((x) => x.name === name);
    if (!name) return { cls: "tbd", style: "" };
    if (!t || !/^#[0-9a-f]{6}$/i.test(t.color || "")) return { cls: "", style: "" };
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(t.color.slice(i, i + 2), 16));
    const light = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.6;
    const ink = /^#[0-9a-f]{6}$/i.test(t.color2 || "") ? t.color2 : light ? "#1a1f3d" : "#ffffff";
    return { cls: "tinted", style: `--team:${t.color};--team-ink:${ink}` };
  }

  function bracketTeam(name, seed) {
    if (!name) return `<span class="team-cell muted">${seed ? `<span class="seed">${esc(seed)}</span>` : ""}TBD</span>`;
    return `<span class="team-cell" title="${esc(name)}">${anyTeamLogo(name)}${seed ? `<span class="seed">${esc(seed)}</span>` : ""}<span>${esc(teamShort(name))}</span></span>`;
  }

  // Lays a bracket out. When the last round is one game and every round before it splits evenly,
  // the first half of each round goes on the left, the second half on the right (mirrored), and the
  // final sits in the middle under the bowl logo. Otherwise rounds just go left to right.
  function bracketBoard(po, rounds, match, champ) {
    const last = rounds.length - 1;
    const split = rounds.length >= 2 && rounds[last].games.length === 1 && rounds.slice(0, -1).every((r) => r.games.length && r.games.length % 2 === 0);
    const col = (r, from, to, cls = "") => `
      <div class="bracket-round ${cls}">
        <div class="bracket-round-name">${esc(rounds[r].name)}</div>
        <div class="bracket-games">${rounds[r].games.slice(from, to).map((g, i) => match(g, r, from + i)).join("")}</div>
      </div>`;
    if (!split) {
      return `
        <div class="bracket">
          ${rounds.map((round, r) => col(r, 0, round.games.length)).join("")}
          ${champ ? `<div class="bracket-round bracket-round--champ"><div class="bracket-round-name">Champion</div><div class="bracket-games">${po.logo ? `<img class="bracket-center-logo" src="${esc(po.logo)}" alt="">` : ""}${champ}</div></div>` : ""}
        </div>`;
    }
    const sides = rounds.slice(0, -1).map((round, r) => r);
    return `
      <p class="bracket-swipe">Swipe sideways to see the whole bracket &rarr;</p>
      <div class="bracket bracket--split">
        ${sides.map((r) => col(r, 0, rounds[r].games.length / 2, "bracket-round--left")).join("")}
        <div class="bracket-center">
          ${po.logo ? `<img class="bracket-center-logo" src="${esc(po.logo)}" alt="${esc(rounds[last].name)} logo">` : ""}
          <div class="bracket-round-name">${esc(rounds[last].name)}</div>
          ${match(rounds[last].games[0], last, 0)}
          ${champ || ""}
        </div>
        ${sides.slice().reverse().map((r) => col(r, rounds[r].games.length / 2, rounds[r].games.length, "bracket-round--right")).join("")}
      </div>`;
  }

  // ---- Ladder bracket: rounds left to right, numbered games, lines into the slot each winner goes to ----

  // Top of every game (px). The "main" rounds (each half the one before, down to one game) are spaced evenly and each
  // later game sits between its two feeders; earlier play-in rounds sit beside the slot they feed. null = shape it can't draw.
  function ladderLayout(rounds, M, G) {
    const n = rounds.length;
    if (!n || rounds[n - 1].games.length !== 1) return null;
    let m = n - 1;
    while (m > 0 && rounds[m - 1].games.length === rounds[m].games.length * 2) m--;
    const feeds = rounds.map((round, r) => (r ? feederSlots(round, r) : []));
    const tops = rounds.map((round) => round.games.map(() => null));
    rounds[m].games.forEach((_, i) => (tops[m][i] = i * (M + G)));
    for (let r = m + 1; r < n; r++) {
      for (let gi = 0; gi < rounds[r].games.length; gi++) {
        const f = feeds[r].filter((x) => x[0] === gi).map((x) => tops[r - 1][x[2]]);
        if (f.length !== 2 || f.some((v) => v == null)) return null;
        tops[r][gi] = (f[0] + f[1]) / 2;
      }
    }
    for (let r = m - 1; r >= 0; r--) {
      for (let k = 0; k < rounds[r].games.length; k++) {
        const into = feeds[r + 1].find((x) => x[2] === k);
        if (!into || tops[r + 1][into[0]] == null) return null;
        const [gi, s] = into, t = tops[r + 1][gi];
        const both = feeds[r + 1].filter((x) => x[0] === gi).length === 2;
        tops[r][k] = both ? (s === "a" ? t - M / 2 - 8 : t + M / 2 + 8) : (s === "a" ? t - M / 4 : t + M / 4);
      }
    }
    const min = Math.min(...tops.flat());
    return { tops: tops.map((col) => col.map((v) => v - min)), feeds, height: Math.max(...tops.flat()) - min + M };
  }

  // rows(g, r, gi) -> the two team-colored rows of a game (the same boxes as the two-sided bracket). The bowl logo sits
  // over the final when there's room. Returns null when the bracket's shape can't be laid out this way.
  function ladderBoard(rounds, rows, champ, shape = rounds, logo = "") {
    const ROW = 44, M = ROW * 2 + 2, G = 34, W = 230, CG = 56, NUM = 26;
    const lay = ladderLayout(shape, M, G);
    if (!lay) return null;
    const X = (r) => NUM + r * (W + CG);
    // Game numbers, and which game's winner fills each open spot (rows gets fed("a"|"b") -> that number)
    let n = 0;
    const nums = rounds.map((round) => round.games.map(() => ++n));
    const fedFrom = (r, gi) => (s) => { const f = r && lay.feeds[r].find((x) => x[0] === gi && x[1] === s); return f ? nums[r - 1][f[2]] : null; };
    const games = rounds.map((round, r) => round.games.map((g, gi) => `
      <div class="lb-game" style="left:${X(r)}px;top:${lay.tops[r][gi]}px;width:${W}px">
        <span class="lb-num">${nums[r][gi]}</span><div class="card match">${rows(g, r, gi, fedFrom(r, gi))}</div>
      </div>`).join("")).join("");
    // Lines with rounded corners into the spot each winner goes to
    const lines = lay.feeds.flatMap((f, r) => f.map(([gi, s, k]) => {
      const x1 = X(r - 1) + W, y1 = lay.tops[r - 1][k] + M / 2;
      const x2 = X(r), y2 = lay.tops[r][gi] + (s === "a" ? ROW / 2 : ROW + 2 + ROW / 2), xm = x1 + CG / 2;
      if (Math.abs(y2 - y1) < 1) return `<path d="M${x1} ${y1}H${x2}"/>`;
      const d = y2 > y1 ? 1 : -1, rr = Math.min(10, Math.abs(y2 - y1) / 2);
      return `<path d="M${x1} ${y1}H${xm - rr}Q${xm} ${y1} ${xm} ${y1 + d * rr}V${y2 - d * rr}Q${xm} ${y2} ${xm + rr} ${y2}H${x2}"/>`;
    })).join("");
    // The champion sits under the final game, in the last column
    const last = rounds.length - 1, width = X(last) + W, finalTop = lay.tops[last][0], champTop = finalTop + M + 16;
    const height = Math.max(lay.height, champTop + 130);
    const logoSize = Math.min(170, finalTop - 12);
    return `
      <div class="lb-scroll">
        <div class="lb" style="width:${width}px">
          <div class="lb-heads">${rounds.map((r, i) => `<div style="width:${(i === 0 ? NUM : 0) + (i === last ? W : W + CG)}px">${esc(r.name)}</div>`).join("")}</div>
          <div class="lb-body" style="height:${height}px">
            <svg class="lb-lines" width="${width}" height="${height}">${lines}</svg>
            ${games}
            ${logo && logoSize >= 90 ? `<img class="lb-logo" src="${esc(logo)}" alt="" style="left:${X(last) + (W - logoSize) / 2}px;top:${finalTop - logoSize - 10}px;width:${logoSize}px;height:${logoSize}px">` : ""}
            <div class="lb-champ" style="left:${X(last)}px;top:${champTop}px;width:${W}px">${champ}</div>
          </div>
        </div>
      </div>
      <p class="bracket-swipe">Swipe sideways to see the whole bracket &rarr;</p>`;
  }

  function playoffPage() {
    const po = bracket();
    if (!po) return `<div class="wrap">${pageHead("Playoff")}${empty("Coming soon", "The playoff bracket will be revealed later in the season.")}</div>`;
    const final = bracketFinal();
    const match = (g) => {
      const win = winnerSide(g);
      const row = (s) => {
        const tint = teamTint(g[s]);
        return `
        <div class="match-team ${tint.cls} ${win === s ? "win" : win ? "lose" : ""}" style="${tint.style}">
          ${bracketTeam(g[s], seedOf(g, s))}<span class="match-score">${esc(s === "a" ? g.sa : g.sb)}</span>
        </div>`;
      };
      return `<div class="card match">${row("a")}${row("b")}</div>`;
    };
    // The ladder's rows: seed chip, logo, code over the full name, and the score (the team's record before the game is played).
    // An open spot says whose winner goes there.
    const ladderRows = (g, r, gi, fed) => {
      const win = winnerSide(g);
      return ["a", "b"].map((s) => {
        const name = g[s], seed = seedOf(g, s), tint = teamTint(name);
        const score = s === "a" ? g.sa : g.sb;
        if (!name) {
          const from = fed && fed(s);
          return `<div class="match-team po-row tbd"><span class="po-seed">${seed ? esc(seed) : ""}</span><span class="po-open">${from ? `Winner of Game ${from}` : "TBD"}</span></div>`;
        }
        const t = TEAMS.find((x) => x.name === name);
        const right = score !== "" && score != null ? `<span class="match-score">${esc(score)}</span>`
          : t && t.w + t.l ? `<span class="po-rec">${t.w}-${t.l}</span>` : "";
        return `
        <div class="match-team po-row ${tint.cls} ${win === s ? "win" : win ? "lose" : ""}" style="${tint.style}" title="${esc(name)}">
          <span class="po-seed">${esc(seed)}</span>${anyTeamLogo(name)}
          <span class="po-name"><b>${esc(teamShort(name))}</b><small>${esc(name)}</small></span>${right}
        </div>`;
      }).join("");
    };
    const champ = `
      <div class="card bracket-champ">
        ${NEWS_TROPHY.replace('class="nw-trophy"', 'class="po-trophy"')}
        <span class="eyebrow">Champion</span>
        ${final ? bracketTeam(final.champion) : `<span class="muted">To be decided</span>`}
      </div>`;
    return `
      <div class="wrap">
        ${bracketHead(po, po.preview ? `Playoff field pending final scores · seeds 1–6 get a bye` : `Official Season ${LEAGUE.season} playoff bracket`)}
        <p class="muted small">${po.preview ? `Seeded by final record, opponent strength, then point differential; it locks automatically when every regular-season score is posted. ` : `Official seeds use final record, opponent strength, then point differential. `}<a class="link" href="#/predictions">Make your picks</a> (no account needed).</p>
        ${ladderBoard(po.rounds, ladderRows, champ, po.rounds, po.logo)
          || bracketBoard(po, po.rounds, match, champ)}
      </div>`;
  }

  // ---- Predictions: each visitor's own picks, saved only in their browser ----

  // The bracket with this visitor's picks carried forward round by round
  function predictedRounds(po, picks) {
    const rounds = [];
    po.rounds.forEach((round, r) => {
      const games = round.games.map((g) => ({ a: g.a, b: g.b, seedA: g.seedA || "", seedB: g.seedB || "" }));
      if (r > 0) feederSlots(round, r).forEach(([gi, s, k]) => {
        const prev = rounds[r - 1].games[k] || {};
        games[gi][s] = prev.pick || "";
        games[gi][s === "a" ? "seedA" : "seedB"] = prev.pick ? (prev.pick === prev.a ? prev.seedA : prev.seedB) : "";
      });
      games.forEach((g, gi) => {
        const p = picks[`${r}-${gi}`];
        g.pick = p && (p === g.a || p === g.b) ? p : "";
        g.real = gameWinner(round.games[gi]);
      });
      rounds.push({ name: round.name, games });
    });
    return rounds;
  }

  // Each visitor picks their own playoff field: 7 seeds per conference, then winners. Saved only on this device.
  // When a playoff bracket is posted, everyone predicts that bracket; otherwise they pick their own 14 teams first.
  // Each has its own saved picks.
  const PRED_SEEDS = 7;
  // true = before a bracket is posted, people can pick their own 14 teams and predict those; false = "coming soon"
  const PRED_OWN_TEAMS = false;
  const predKey = () => (bracket() ? `uffPredictions:S${LEAGUE.season}:${bracket().title}` : `uffPredictions:S${LEAGUE.season}`);
  function loadPred() {
    try { const s = JSON.parse(localStorage.getItem(predKey())); if (s) return { seeds: {}, picks: {}, locked: false, ...s }; } catch (e) {}
    return { seeds: {}, picks: {}, locked: false };
  }
  function savePred(state) {
    try { localStorage.setItem(predKey(), JSON.stringify(state)); } catch (e) {}
  }
  const predSeedsDone = (state) => LEAGUE.conferences.every((c) => (state.seeds[c.name] || []).filter(Boolean).length === PRED_SEEDS);

  // The 7-team-per-conference bracket: #1 gets a bye; Wild Card 4v5, 2v7, 3v6; Divisional #1 vs the 4/5 winner,
  // 2/7 winner vs 3/6 winner; then Conference Finals and the Bowl. First conference on the left, second on the right.
  function predictionBracket(seeds) {
    const game = (a, sa, b, sb) => ({ a: a || "", seedA: a ? String(sa) : "", b: b || "", seedB: b ? String(sb) : "", sa: "", sb: "", adv: "", fromA: null, fromB: null });
    const tbd = () => game("", 0, "", 0);
    const sides = LEAGUE.conferences.slice(0, 2).map((c) => seeds[c.name] || []);
    return {
      title: `Season ${LEAGUE.season} Playoff Predictions`,
      logo: (LEAGUE.bowlLogos || {})[LEAGUE.season] || "",
      rounds: [
        { name: "Wild Card", games: sides.flatMap((S) => [game(S[3], 4, S[4], 5), game(S[1], 2, S[6], 7), game(S[2], 3, S[5], 6)]) },
        { name: "Divisional", games: sides.flatMap((S) => [game(S[0], 1, "", 0), tbd()]) },
        { name: "Conference Finals", games: [tbd(), tbd()] },
        { name: `United Flag Bowl ${roman(LEAGUE.season)}`, games: [tbd()] }
      ]
    };
  }

  // Teams in a conference ordered like the standings (most wins, then point differential)
  const standingsOrder = (conf) => TEAMS.filter((t) => t.conference === conf)
    .sort((a, b) => b.w - a.w || (b.pf - b.pa) - (a.pf - a.pa) || a.name.localeCompare(b.name));

  function predictionsPage() {
    const state = loadPred();
    const official = bracket();
    if (!official && !PRED_OWN_TEAMS) {
      return `<div class="wrap">${pageHead("Playoff Predictions")}${empty("Predictions open soon", "Once the playoff bracket is posted you can pick who wins every game here.")}</div>`;
    }
    const done = official || predSeedsDone(state);
    const seedPicker = `
      <div class="card admin-card pred-seeds">
        <div class="admin-subhead">1. Pick your playoff teams<span class="muted small">${PRED_SEEDS} per conference</span></div>
        <div class="pred-seed-cols">
          ${LEAGUE.conferences.map((c) => {
            const chosen = state.seeds[c.name] || [];
            return `
              <div>
                <div class="admin-subhead admin-subhead--small">${esc(c.name)}</div>
                ${Array.from({ length: PRED_SEEDS }, (_, i) => `
                  <label class="pred-seed">
                    <span class="pred-seed-num">#${i + 1}</span>
                    <select class="select" data-seed-conf="${esc(c.name)}" data-seed-i="${i}" ${state.locked ? "disabled" : ""}>
                      <option value="">Pick a team</option>
                      ${TEAMS.filter((t) => t.conference === c.name && (t.name === chosen[i] || !chosen.includes(t.name))).map((t) =>
                        `<option value="${esc(t.name)}" ${t.name === chosen[i] ? "selected" : ""}>${esc(t.name)}</option>`).join("")}
                    </select>
                  </label>`).join("")}
              </div>`;
          }).join("")}
        </div>
        ${state.locked ? "" : `<div class="admin-actions"><button class="btn btn-ghost btn-sm" id="predStandings">Fill from current standings</button></div>`}
      </div>`;
    const head = `
      <div class="page-head">
        <h1>${official ? esc(official.title.replace(/Playoffs?$/i, "").trim() || "") + " Playoff Predictions" : "Playoff Predictions"}</h1>
        <p class="muted">${official
          ? "Pick who wins every game, all the way to the United Flag Bowl."
          : `Pick your ${PRED_SEEDS * LEAGUE.conferences.length} playoff teams, then who wins every game.`} No account needed: your picks are saved on this device and only you can see them.</p>
      </div>`;
    if (!done) return `<div class="wrap">${head}${seedPicker}</div>`;

    // The posted playoff bracket, or the one built from this person's own 14 teams
    const po = official || predictionBracket(state.seeds);
    const rounds = predictedRounds(po, state.picks);
    const last = rounds[rounds.length - 1];
    const champ = last && last.games.length === 1 ? last.games[0].pick : "";
    const made = rounds.reduce((n, r) => n + r.games.filter((g) => g.pick).length, 0);
    const total = rounds.reduce((n, r) => n + r.games.length, 0);
    // The team picked gets a check and the other one a cross (and fades). Once the real game is decided
    // (g.real = the actual winner), the check turns green when the pick was right and red when it wasn't.
    const team = (g, s, r, gi) => {
      const name = g[s];
      const picked = name && g.pick === name;
      const mark = picked ? `<span class="pick-mark ${!g.real ? "" : g.real === name ? "ok" : "bad"}">&#10003;</span>`
        : name && g.pick ? `<span class="pick-mark off">&#10007;</span>` : "";
      // A game can be picked once both of its teams are known
      const tint = teamTint(name);
      return `<button type="button" class="match-team pick ${tint.cls} ${picked ? "picked" : g.pick ? "faded" : ""}" style="${tint.style}" data-pick="${r}-${gi}" data-team="${esc(name)}" ${!g.a || !g.b || state.locked ? "disabled" : ""}>${bracketTeam(name, seedOf(g, s))}${mark}</button>`;
    };
    const match = (g, r, gi) => `<div class="card match">${team(g, "a", r, gi)}${team(g, "b", r, gi)}</div>`;
    const champBox = `
      <div class="card bracket-champ">
        <span class="eyebrow">Your champion</span>
        ${champ ? bracketTeam(champ) : `<span class="muted">Pick a winner</span>`}
      </div>`;
    return `
      <div class="wrap">
        ${head}
        ${official ? "" : `${seedPicker}<div class="admin-subhead pred-step">2. Pick your winners</div>`}
        <div class="pred-bar">
          <span class="pill">${made} / ${total} picks</span>
          ${state.locked ? `<span class="pill pill-navy">Final picks &middot; locked</span>` : ""}
          <span class="pred-actions">
            <button class="btn btn-ghost btn-sm" id="predLock">${state.locked ? "Edit picks" : "Lock in picks"}</button>
            <button class="btn btn-ghost btn-sm" id="predReset" ${state.locked ? "disabled" : ""}>Reset</button>
          </span>
        </div>
        ${ladderBoard(rounds, (g, r, gi) => team(g, "a", r, gi) + team(g, "b", r, gi), champBox, po.rounds, po.logo)
          || bracketBoard(po, rounds, match, champBox)}
      </div>`;
  }

  // ---- UFF accounts (local test build) ----
  // Optional: everything on the site can be browsed without one. An account (username + 5-digit PIN) is only for
  // things that need one, like making picks. The local server (predictions/server.js) checks every PIN and keeps
  // the session in an HttpOnly cookie; this page never stores a PIN and only asks the server who's signed in.

  const ACCT = { ready: false, user: null, error: "" };
  const ROLE_NAMES = { user: "Player", staff: "Staff", admin: "Admin", super_admin: "Super Admin" };
  const AUTH_FEATURES = [
    { href: "#/stats", icon: "stats", title: "Track Stats", text: "Real game stats & leaderboards" },
    { href: "#/uff-predictions", icon: "predict", title: "Make Predictions", text: "Test your knowledge and earn points" },
    { href: "#/uff-predictions/leaders", icon: "awards", title: "Compete", text: "See how you rank in the community" },
    { href: "#/teams", icon: "football", title: "Be Part of UFF", text: "The ultimate flag football experience" }
  ];
  const signin = { step: 1, username: "", error: "", busy: false };
  const signup = { username: "", error: "", busy: false };

  // Every POST carries the CSRF token the server put in a readable cookie
  const csrfToken = () => (document.cookie.match(/(?:^|;\s*)uffp_csrf=([0-9a-f]{32})/) || [])[1] || "";
  // On the live site the session is a token kept in this browser and sent to the Worker (cookies don't work across
  // sites); on this computer it's the local server's HttpOnly cookie
  const SESSION_KEY = "uffp_session";
  const sessionToken = () => { try { return localStorage.getItem(SESSION_KEY) || ""; } catch (e) { return ""; } };
  const keepSession = (t) => { try { t ? localStorage.setItem(SESSION_KEY, t) : localStorage.removeItem(SESSION_KEY); } catch (e) {} };
  async function localApi(url, body) {
    throw new Error("Accounts and connected services are disabled during restoration.");
    let res;
    if (LOCAL_SITE) {
      res = await fetch(url, body === undefined ? { cache: "no-store", credentials: "same-origin" }
        : { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json", "x-csrf-token": csrfToken() }, body: JSON.stringify(body) });
    } else {
      const t = sessionToken();
      const headers = { ...(t ? { authorization: `Bearer ${t}` } : {}), ...(body === undefined ? {} : { "content-type": "application/json" }) };
      res = await fetch(API + url, body === undefined ? { cache: "no-store", headers } : { method: "POST", headers, body: JSON.stringify(body) });
    }
    let data = {};
    try { data = await res.json(); } catch (e) {}
    if (!res.ok) throw Object.assign(new Error(data.error || `The server answered ${res.status}.`), { status: res.status, code: data.code });
    if (!LOCAL_SITE && /^\/api\/auth\/(login|signup)$/.test(url) && data.token) keepSession(data.token);
    return data;
  }

  // Who's signed in, from the server (never from anything saved in the browser)
  async function loadAccount() {
    if (!SITE_ACCOUNTS) return;
    try {
      ACCT.user = (await localApi("/api/auth/session")).user;
      ACCT.error = "";
      if (!ACCT.user) keepSession(""); // ended or signed out elsewhere
    } catch (e) {
      ACCT.user = null;
      ACCT.error = LOCAL_SITE ? "The account server isn't answering. Start it with npm run predictions and open the address it prints."
        : "The account server isn't answering. Try again in a minute.";
    }
    ACCT.ready = true;
    drawAccount();
  }
  // After signing in or out: everything that depends on who's signed in loads again
  function accountChanged(user) {
    ACCT.user = user;
    pm.data = {};
    accountData = null;
    leagueAuto.off = false; leagueAuto.error = ""; // a new account gets its own try at the league auto-login
    drawAccount();
  }

  // Where to go after signing in: a page on this site, never a sign-in page
  const safeNext = (enc) => {
    let n = "";
    try { n = decodeURIComponent(enc || ""); } catch (e) {}
    return /^#\/(?!sign-in|create-account)[\w\-/%.]*$/.test(n) ? n : "";
  };
  const nextPart = (next) => (next ? `/${encodeURIComponent(next)}` : "");
  const here = () => location.hash || "#/";

  // The header: Sign In, or the username with Profile / My Predictions / Sign Out
  function drawAccount() {
    const box = document.getElementById("acctBox");
    if (!box) return;
    const u = ACCT.user;
    if (!ACCT.ready) { box.innerHTML = ""; return; }
    if (!u) {
      const onAuth = /^#\/(sign-in|create-account)/.test(location.hash);
      box.innerHTML = `<a href="#/sign-in${onAuth ? "" : nextPart(here())}" class="head-login ${onAuth ? "active" : ""}">Sign In</a>`;
      return;
    }
    box.innerHTML = `
      <button type="button" class="head-login acct-btn" id="acctBtn" aria-haspopup="true" aria-expanded="false" aria-controls="acctMenu" aria-label="Account menu: ${esc(u.username)}">
        ${icon("user", "sm")}<span class="acct-name">${esc(u.username)}</span>
      </button>
      <div class="acct-menu" id="acctMenu" hidden>
        <div class="acct-menu-head"><b>${esc(u.username)}</b><span>${u.isStaff ? ROLE_NAMES[u.role] : `${Number(u.balance).toLocaleString("en-US")} virtual points`}</span></div>
        <a href="#/account">${icon("user", "sm")}Profile</a>
        ${u.isStaff ? `<a href="#/uff-admin">${icon("shield", "sm")}Admin</a>` : `<a href="#/uff-predictions/me">${icon("predict", "sm")}My Predictions</a>
        <a href="#/rewards/mine">${icon("awards", "sm")}My Redemptions</a>`}
        <button type="button" data-acct="signout">${icon("arrowR", "sm")}Sign Out</button>
      </div>`;
  }
  const acctMenuOpen = (open) => {
    const btn = document.getElementById("acctBtn"), menu = document.getElementById("acctMenu");
    if (!btn || !menu) return;
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    if (open) { const first = menu.querySelector("a, button"); if (first) first.focus(); }
  };

  async function signOut() {
    try { await localApi("/api/auth/logout", {}); } catch (e) {}
    keepSession("");
    const league = getAdmin();
    if (league && league.auto) setAdmin(null);
    leagueAuto.off = false; leagueAuto.error = "";
    accountChanged(null);
    render(); // the page you're on stays; anything that needs an account asks you to sign in again
  }

  const authFeatures = () => `
    <nav class="auth-features" aria-label="What you can do with UFF">
      ${AUTH_FEATURES.map((f) => `
        <a class="auth-feature" href="${f.href}">
          <span class="auth-feature-ico">${icon(f.icon)}</span>
          <span><b>${f.title}</b><span>${f.text}</span></span>
        </a>`).join("")}
    </nav>`;
  const authShell = (card) => `
    <div class="auth-page">
      <div class="wrap auth-wrap">${card}</div>
      <div class="wrap">${authFeatures()}</div>
    </div>`;
  const authBrand = (title, sub) => `
    <div class="auth-brand">
      <img src="${LEAGUE.brandLogo}" alt="">
      <span><span class="auth-brand-name">UFF</span><span class="auth-brand-sub">United Flag Football</span></span>
    </div>
    <h1 class="auth-title">${title}</h1>
    <p class="auth-sub">${sub}</p>`;
  const authError = (msg) => `<p class="auth-error" role="alert" id="authError" ${msg ? "" : "hidden"}>${esc(msg)}</p>`;
  const pinField = (id, label, placeholder, autocomplete, describedBy = "") => `
    <div class="auth-field">
      <label for="${id}">${label}</label>
      <div class="auth-input">
        ${icon("lock", "auth-ico")}
        <input id="${id}" name="${id}" type="password" inputmode="numeric" pattern="[0-9]{5}" maxlength="5" minlength="5"
          autocomplete="${autocomplete}" placeholder="${placeholder}" required data-pin ${describedBy ? `aria-describedby="${describedBy}"` : ""}>
        <button type="button" class="auth-eye" data-show-pin="${id}" aria-pressed="false" aria-label="Show PIN">${icon("eye", "sm")}</button>
      </div>
    </div>`;
  const usernameField = (value, autocomplete, focusFirst = true) => `
    <div class="auth-field">
      <label for="authUser">Username</label>
      <div class="auth-input">
        ${icon("user", "auth-ico")}
        <input id="authUser" name="username" type="text" value="${esc(value)}" placeholder="Type in user" autocomplete="${autocomplete}"
          autocapitalize="none" spellcheck="false" maxlength="20" required pattern="[A-Za-z0-9_]{3,20}" ${focusFirst ? "data-autofocus" : ""}>
      </div>
    </div>`;
  const spinOr = (busy, label) => (busy ? `<span class="pm-spin"></span>Checking&hellip;` : `${label}${icon("arrowR", "sm")}`);
  const authUnavailable = () => `<div class="auth-unavailable" role="alert"><b>Accounts aren't available right now.</b> ${esc(ACCT.error || "Accounts are being tested and aren't on the live site yet.")} You can still browse everything.</div>`;

  function signInPage(parts) {
    const next = safeNext(parts[1]);
    if (!SITE_ACCOUNTS || ACCT.error) return authShell(`<div class="card auth-card">${authBrand("Account Access", "Sign in is optional: you can browse UFF without an account.")}${authUnavailable()}</div>`);
    if (ACCT.user) return authShell(`
      <div class="card auth-card">
        ${authBrand("You're signed in", `Signed in as <b>${esc(ACCT.user.username)}</b>.`)}
        <a class="btn btn-primary auth-submit" href="${esc(next || "#/uff-predictions")}">Continue${icon("arrowR", "sm")}</a>
        <div class="auth-or"><span>or</span></div>
        <a class="auth-alt" href="#/account">Go to your profile${icon("arrow", "sm")}</a>
      </div>`);
    const step2 = signin.step === 2;
    return authShell(`
      <form class="card auth-card" id="signInForm" novalidate>
        ${authBrand("Account Access", step2 ? "Enter your 5-digit PIN." : "Enter your details to continue.")}
        ${step2 ? `
          <div class="auth-who"><span>${icon("user", "sm")}${esc(signin.username)}</span><button type="button" class="auth-link" data-auth="change">Not you?</button></div>
          <input type="text" name="username" value="${esc(signin.username)}" autocomplete="username" hidden aria-hidden="true" tabindex="-1">
          ${pinField("authPin", "5-Digit PIN", "Enter your 5 digit pin", "current-password")}`
        : usernameField(signin.username, "username")}
        ${authError(signin.error)}
        <button class="btn btn-primary auth-submit" id="authSubmit" ${signin.busy ? "disabled aria-busy=\"true\"" : ""}>${spinOr(signin.busy, "Continue")}</button>
        <div class="auth-or"><span>or</span></div>
        <a class="auth-alt" href="#/create-account${nextPart(next)}">Create an account${icon("arrow", "sm")}</a>
      </form>`);
  }

  function createAccountPage(parts) {
    const next = safeNext(parts[1]);
    if (!SITE_ACCOUNTS || ACCT.error) return authShell(`<div class="card auth-card">${authBrand("Create Account", "Accounts are optional.")}${authUnavailable()}</div>`);
    if (ACCT.user) return signInPage(parts);
    return authShell(`
      <form class="card auth-card" id="signUpForm" novalidate>
        ${authBrand("Create Account", "Pick a username and a 5-digit PIN. No email needed.")}
        ${usernameField(signup.username, "username")}
        <p class="auth-hint" id="userHint">3-20 letters, numbers or underscores. This is your UFF account name; it isn't linked to a player profile.</p>
        ${pinField("newPin", "5-Digit PIN", "Enter your 5 digit pin", "new-password", "pinHint")}
        ${pinField("newPin2", "Confirm PIN", "Enter it again", "new-password")}
        <p class="auth-hint" id="pinHint">Exactly 5 digits. Avoid easy ones like 11111 or 12345. There's no PIN reset by email yet, so keep it somewhere safe.</p>
        ${authError(signup.error)}
        <button class="btn btn-primary auth-submit" id="authSubmit" ${signup.busy ? "disabled aria-busy=\"true\"" : ""}>${signup.busy ? `<span class="pm-spin"></span>Creating&hellip;` : `Create Account${icon("arrowR", "sm")}`}</button>
        <div class="auth-or"><span>or</span></div>
        <a class="auth-alt" href="#/sign-in${nextPart(next)}">Already have an account? Sign In${icon("arrow", "sm")}</a>
      </form>`);
  }

  // The signed-in person's own account
  let accountData = null;
  function accountPage() {
    const head = pageHead("Your Account");
    if (!SITE_ACCOUNTS || ACCT.error) return `<div class="wrap">${head}${authUnavailable()}</div>`;
    if (!ACCT.ready) return `<div class="wrap">${head}<div class="card pm-state"><span class="pm-spin"></span>Loading&hellip;</div></div>`;
    if (!ACCT.user) return `<div class="wrap">${head}${signInPrompt("Sign in to see your account", "#/account")}</div>`;
    if (!accountData) {
      accountData = { loading: true };
      localApi("/api/account").then((d) => { accountData = d; }, (e) => { accountData = { error: e.message }; if (e.status === 401) accountChanged(null); })
        .then(() => { if (location.hash.startsWith("#/account")) render(); });
    }
    const d = accountData;
    if (!d.user) return `<div class="wrap">${head}${d.error ? `<div class="card pm-state pm-state--error"><b>Couldn't load your account.</b><span>${esc(d.error)}</span></div>` : `<div class="card pm-state"><span class="pm-spin"></span>Loading&hellip;</div>`}</div>`;
    const u = d.user;
    return `
      <div class="wrap">
        ${head}
        <div class="card admin-card acct-profile">
          <div class="acct-profile-top">
            <span class="acct-avatar">${icon("user")}</span>
            <div><h2>${esc(u.username)}</h2><span class="muted small">${u.isStaff ? ROLE_NAMES[u.role] : "UFF account"} &middot; member since ${fmtDate(new Date(u.createdAt).toISOString().slice(0, 10))}</span></div>
          </div>
          ${u.isStaff ? "" : `
          <div class="stat-chips pm-chips">
            <div class="card stat-chip"><span class="eyebrow">Virtual points</span><span class="num">${Number(u.balance).toLocaleString("en-US")}</span></div>
            <div class="card stat-chip"><span class="eyebrow">Picks</span><span class="num">${d.picks.total}</span><span class="muted small">${d.picks.pending} active</span></div>
            <div class="card stat-chip"><span class="eyebrow">Record</span><span class="num">${d.picks.won}-${d.picks.lost}</span><span class="muted small">correct-incorrect</span></div>
          </div>`}
          <dl class="acct-facts">
            <div><dt>Account ID</dt><dd><code>${esc(u.accountId)}</code></dd></div>
            <div><dt>Sign-in</dt><dd>Username + 5-digit PIN</dd></div>
            <div><dt>Forgot your PIN?</dt><dd>There's no reset by email or text yet. A league admin can set a new PIN for you.</dd></div>
            <div><dt>Player profile</dt><dd>Your account isn't linked to a UFF player profile.</dd></div>
          </dl>
          <div class="admin-actions">
            ${u.isStaff ? `<a class="btn btn-ghost btn-sm" href="#/uff-admin">Open Admin</a>` : `<a class="btn btn-ghost btn-sm" href="#/uff-predictions/me">My Predictions</a><a class="btn btn-ghost btn-sm" href="#/rewards/mine">My Redemptions</a>`}
            <button type="button" class="btn btn-ghost btn-sm" data-acct="signout">Sign Out</button>
          </div>
        </div>
      </div>`;
  }

  // Shown in place of anything that needs an account
  const signInPrompt = (title, next, text = "Accounts are free and optional. Browsing UFF never needs one.") => `
    <div class="card signin-prompt">
      <span class="auth-feature-ico">${icon("lock")}</span>
      <div><b>${esc(title)}</b><p class="muted small">${esc(text)}</p></div>
      <div class="signin-prompt-actions">
        <a class="btn btn-primary btn-sm" href="#/sign-in${nextPart(next)}">Sign In${icon("arrowR", "sm")}</a>
        <a class="btn btn-ghost btn-sm" href="#/create-account${nextPart(next)}">Create an account</a>
      </div>
    </div>`;

  // Keeps only digits in a PIN box (a pasted "04 213" becomes "04213") and turns Continue on only when it could work
  function authReady() {
    const form = document.querySelector("#signInForm, #signUpForm");
    const btn = document.getElementById("authSubmit");
    if (!form || !btn || btn.getAttribute("aria-busy")) return;
    const user = form.querySelector("#authUser");
    const pins = [...form.querySelectorAll("[data-pin]")];
    btn.disabled = !((!user || /^[A-Za-z0-9_]{3,20}$/.test(user.value.trim())) && pins.every((p) => /^\d{5}$/.test(p.value)));
  }
  const showAuthError = (msg) => {
    const el = document.getElementById("authError");
    if (el) { el.textContent = msg; el.hidden = !msg; }
  };
  const focusAuth = () => {
    const el = document.querySelector("#authPin, [data-autofocus]");
    if (el && window.matchMedia("(min-width: 700px)").matches) el.focus(); // no surprise keyboard on phones
    authReady();
  };
  const authParts = () => location.hash.replace(/^#\/?/, "").split("/");

  document.addEventListener("input", (e) => {
    if (e.target.matches && e.target.matches("[data-pin]")) {
      const digits = e.target.value.replace(/\D/g, "").slice(0, 5);
      if (digits !== e.target.value) e.target.value = digits;
    }
    if (e.target.closest && e.target.closest("#signInForm, #signUpForm")) { showAuthError(""); authReady(); }
  });

  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target.closest("[data-show-pin], [data-auth], [data-acct], #acctBtn") : null;
    // Clicking anywhere else closes the account menu
    if (!t || t.id !== "acctBtn") { const m = document.getElementById("acctMenu"); if (m && !m.hidden && !(e.target.closest && e.target.closest("#acctMenu"))) acctMenuOpen(false); }
    if (!t) return;
    if (t.id === "acctBtn") return acctMenuOpen(document.getElementById("acctMenu").hidden);
    if (t.dataset.showPin) {
      const input = document.getElementById(t.dataset.showPin);
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      t.setAttribute("aria-pressed", String(show));
      t.setAttribute("aria-label", show ? "Hide PIN" : "Show PIN");
      t.innerHTML = icon(show ? "eyeOff" : "eye", "sm");
      return input.focus();
    }
    if (t.dataset.auth === "change") { signin.step = 1; signin.error = ""; render(); return focusAuth(); }
    if (t.dataset.acct === "signout") { e.preventDefault(); acctMenuOpen(false); return signOut(); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.getElementById("acctMenu") && !document.getElementById("acctMenu").hidden) {
      acctMenuOpen(false);
      document.getElementById("acctBtn").focus();
    }
  });

  document.addEventListener("submit", async (e) => {
    const f = e.target;
    if (!["signInForm", "signUpForm"].includes(f.id)) return;
    e.preventDefault();
    const next = safeNext(authParts()[1]);
    const go = (user) => {
      accountChanged(user);
      signin.step = 1; signin.username = ""; signup.username = "";
      location.hash = next || (user.isStaff ? "#/uff-admin" : "#/uff-predictions");
    };
    if (f.id === "signInForm") {
      if (signin.busy) return;
      if (signin.step === 1) {
        // Step 1 only checks the format here: whether the name exists is never revealed
        const name = f.querySelector("#authUser").value.trim();
        if (!/^[A-Za-z0-9_]{3,20}$/.test(name)) return showAuthError(name ? "Usernames are 3-20 letters, numbers or underscores." : "Enter your username.");
        signin.username = name; signin.step = 2; signin.error = "";
        render();
        return focusAuth();
      }
      const pin = f.querySelector("#authPin").value;
      if (!/^\d{5}$/.test(pin)) return showAuthError("Your PIN is exactly 5 digits.");
      signin.busy = true; signin.error = ""; render();
      try {
        const { user } = await localApi("/api/auth/login", { username: signin.username, pin });
        signin.busy = false;
        return go(user);
      } catch (err) {
        signin.busy = false; signin.error = err.message;
        render();
        return focusAuth();
      }
    }
    if (f.id === "signUpForm") {
      if (signup.busy) return;
      const name = f.querySelector("#authUser").value.trim(), pin = f.querySelector("#newPin").value, pin2 = f.querySelector("#newPin2").value;
      signup.username = name;
      const problem = !/^[A-Za-z0-9_]{3,20}$/.test(name) ? "Usernames are 3-20 letters, numbers or underscores."
        : !/^\d{5}$/.test(pin) ? "Your PIN is exactly 5 digits." : pin !== pin2 ? "The two PINs don't match." : "";
      if (problem) return showAuthError(problem);
      signup.busy = true; signup.error = ""; render();
      try {
        const { user } = await localApi("/api/auth/signup", { username: name, pin, confirmPin: pin2 });
        signup.busy = false;
        return go(user);
      } catch (err) {
        signup.busy = false; signup.error = err.message;
        render();
        return focusAuth();
      }
    }
  });

  // ---- UFF Predictions (local test build) ----
  // Player Over/Under and Game Winner picks for virtual points (no cash value). Markets, picks and points live on
  // the local predictions server (predictions/server.js, npm run predictions), so the section only shows up when
  // the site is opened from this computer. The browser only ever sends a choice; the server works out everything else.

  const PM_LOCAL = SITE_ACCOUNTS;
  const PM_API = "/api/predictions";
  const PM_SORTS = [["closing", "Closing soonest"], ["kickoff", "Kickoff"], ["popular", "Most picks"], ["newest", "Newest"]];
  const PM_STATUS_LABEL = { upcoming: "Upcoming", open: "Open", locked: "Locked", resolved: "Completed", void: "Void" };
  const PM_RESULT = { won: "Correct", lost: "Incorrect", push: "Push", void: "Void", pending: "Pending" };
  const pm = { data: {}, kind: "player_ou", q: "", sort: "closing", view: "", id: null,
    confirm: null, msg: "", err: "", busy: false, auth: false, preview: null, form: { kind: "player_ou" } };

  // Paths starting /api/ are other parts of the local server (challenges); the rest are under /api/predictions
  const pmFetch = (path, body) => localApi(path.startsWith("/api/") ? path : PM_API + path, body);
  // Loads into pm.data[key] once and redraws the page when it arrives
  function pmLoad(key, path) {
    if (pm.data[key]) return pm.data[key];
    const slot = (pm.data[key] = { loading: true });
    pmFetch(path).then((data) => { slot.data = data; }, (err) => { slot.error = err.message; slot.status = err.status; slot.code = err.code; })
      .then(() => { slot.loading = false; if (pm.data[key] === slot) pmRedraw(); });
    return slot;
  }
  // Everything but the server settings is loaded again (after a pick, an admin change or a new page)
  const pmFresh = () => Object.keys(pm.data).forEach((k) => { if (k !== "config") delete pm.data[k]; });
  function pmRedraw() {
    if (location.hash.replace(/^#\/?/, "").split("/")[0] !== "uff-predictions") return;
    const y = window.scrollY;
    const el = document.activeElement;
    const focus = el && el.id && app.contains(el) ? { id: el.id, at: el.selectionStart } : null;
    app.innerHTML = uffPredictionsPage();
    fillAvatars();
    window.scrollTo(0, y);
    const back = focus && document.getElementById(focus.id);
    if (back) { back.focus(); if (focus.at != null && back.setSelectionRange) back.setSelectionRange(focus.at, focus.at); }
  }

  const pmWhen = (ms) => new Date(ms).toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  const pmPts = (n) => `${Number(n).toLocaleString("en-US")} pts`;
  const pmPct = (o) => (o.pct == null ? "&ndash;" : `${o.pct}%`);
  const pmLine = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1));
  const pmPicks = (n) => (n ? `${n} pick${n === 1 ? "" : "s"}` : "No picks yet");
  const pmLocalInput = (ms) => { const d = new Date(ms - new Date(ms).getTimezoneOffset() * 6e4); return d.toISOString().slice(0, 16); };
  const pmFromInput = (v) => (v ? new Date(v).getTime() : null);
  const pmTeamLogo = (t, size = "") => (TEAMS.some((x) => x.name === t.name) || !t.logo ? anyTeamLogo(t.name, size)
    : `<img class="team-logo custom ${size}" src="${esc(t.logo)}" alt="${esc(t.name)} logo">`);
  const pmShort = (t) => (TEAMS.some((x) => x.name === t.name) ? teamShort(t.name) : t.code || t.name);
  const pmStatus = (m) => `<span class="pm-status pm-status--${m.status}">${PM_STATUS_LABEL[m.status]}${m.hold ? ` &middot; ${m.hold === "postponed" ? "Postponed" : "Disputed"}` : ""}</span>`;
  const pmSample = (m) => (m.sample ? `<span class="pm-sample">Sample</span>` : "");
  const pmTitle = (m) => (m.kind === "game_winner" ? `${m.teams[0].name} vs ${m.teams[1].name}` : `${m.player}: ${m.stat.label} ${pmLine(m.line)}`);
  const pmChoice = (m, key) => {
    const o = m.options.find((x) => x.key === key);
    return m.kind === "game_winner" ? (o ? o.label : key) : `${key === "over" ? "Over" : "Under"} ${pmLine(m.line)}`;
  };
  function pmWhenText(m) {
    if (m.status === "open") return `Closes <b data-kickoff="${m.closesAt}">${untilKickoff(m.closesAt) || "now"}</b>`;
    if (m.status === "upcoming") return `Opens ${pmWhen(m.opensAt)}`;
    if (m.status === "locked") return m.hold === "disputed" ? "Result disputed" : m.hold === "postponed" ? "Game postponed" : `Closed ${pmWhen(m.closesAt)}`;
    if (m.status === "void") return "Void: points returned";
    return m.resolution ? `Result: ${pmOutcome(m)}` : "Settled";
  }
  function pmOutcome(m) {
    const r = m.resolution;
    if (!r) return "";
    if (r.outcome === "void") return "Void";
    if (r.outcome === "push") return m.kind === "game_winner" ? "Tie (push)" : `Push at ${pmLine(r.value)}`;
    return m.kind === "game_winner" ? `${pmChoice(m, r.outcome)} won${r.score ? ` ${r.score[0]}-${r.score[1]}` : ""}`
      : `${r.outcome === "over" ? "Over" : "Under"} (${pmLine(r.value)})`;
  }
  const pmBar = (m) => `<div class="pm-bar" role="img" aria-label="${m.total ? `${m.options[0].pct}% ${esc(m.options[0].label)}` : "No picks yet"}">${m.total ? `<span style="width:${m.options[0].pct}%"></span>` : ""}</div>`;
  const pmMine = (m) => m.mine ? `<span class="pm-mine pm-mine--${m.mine.result}">You: ${esc(m.kind === "game_winner" ? pmShort(m.teams[m.mine.selection === "a" ? 0 : 1]) : m.mine.selection === "over" ? "Over" : "Under")}${m.mine.result !== "pending" ? ` &middot; ${PM_RESULT[m.mine.result]}` : ""}</span>` : "";
  const pmAvatar = (name) => `<span class="pm-av">${playerArt(name)}</span>`;

  function pmCard(m) {
    const opp = m.playerTeam && m.teams.find((t) => t.name !== m.playerTeam.name);
    const body = m.kind === "game_winner"
      ? m.teams.map((t, i) => `
          <div class="pm-team-row">
            <span class="pm-team">${pmTeamLogo(t, "md")}<span><b>${esc(t.name)}</b>${t.record ? `<span class="muted small">${pmRecord(t)}</span>` : ""}</span></span>
            <span class="pm-pct">${pmPct(m.options[i])}</span>
          </div>`).join("")
      : `
          <div class="pm-player">
            ${pmAvatar(m.player)}
            <span class="pm-player-who"><b>${esc(m.player)}</b><span class="muted small">${m.playerTeam ? `${pmTeamLogo(m.playerTeam)} ${esc(pmShort(m.playerTeam))}` : ""}${opp ? ` vs ${esc(pmShort(opp))}` : ""}</span></span>
            <span class="pm-line"><span class="eyebrow">${esc(m.stat.short)}</span><b>${pmLine(m.line)}</b></span>
          </div>
          <div class="pm-ou"><span>Over <b>${pmPct(m.options[0])}</b></span><span>Under <b>${pmPct(m.options[1])}</b></span></div>`;
    return `
      <a class="card pm-card" href="#/uff-predictions/m/${m.id}">
        <div class="pm-card-top">${pmStatus(m)}${pmSample(m)}<span class="muted small">${m.week ? `Week ${m.week} &middot; ` : ""}${esc(m.gameId)}</span></div>
        ${body}
        ${pmBar(m)}
        <div class="pm-card-foot"><span>${pmPicks(m.total)} &middot; +${m.stake} pts if correct</span>${pmMine(m) || `<span>${pmWhenText(m)}</span>`}</div>
      </a>`;
  }
  const pmRecord = (t) => (t.record ? `${t.record.w}-${t.record.l}` : "");

  // A step line of the first choice's share of picks after each pick
  function pmChart(m) {
    const h = m.history || [];
    if (h.length < 2) return `<p class="muted small">The chart starts after the second pick.</p>`;
    const W = 560, H = 170, L = 34, R = 10, T = 10, B = 24;
    const t0 = h[0].at, t1 = Math.max(h[h.length - 1].at, t0 + 1);
    const x = (t) => L + ((t - t0) / (t1 - t0)) * (W - L - R);
    const y = (p) => T + (1 - p / 100) * (H - T - B);
    let d = `M${x(h[0].at).toFixed(1)} ${y(h[0].pct[0]).toFixed(1)}`;
    h.slice(1).forEach((s) => { d += ` H${x(s.at).toFixed(1)} V${y(s.pct[0]).toFixed(1)}`; });
    const grid = [0, 50, 100].map((p) => `<line x1="${L}" x2="${W - R}" y1="${y(p)}" y2="${y(p)}" class="pm-grid"/><text x="${L - 6}" y="${y(p) + 4}" text-anchor="end">${p}%</text>`).join("");
    const last = h[h.length - 1];
    return `
      <svg class="pm-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(m.options[0].label)} share of picks over time, now ${last.pct[0]}%">
        ${grid}
        <path d="${d}" class="pm-line-path"/>
        <circle cx="${x(last.at)}" cy="${y(last.pct[0])}" r="4" class="pm-dot"/>
        <text x="${L}" y="${H - 6}">${esc(pmWhen(h[0].at))}</text>
        <text x="${W - R}" y="${H - 6}" text-anchor="end">${esc(pmWhen(last.at))}</text>
      </svg>
      <p class="muted small">${esc(m.options[0].label)}'s share of picks after each of the ${h.length} picks. It shows what people picked, not how likely it is to happen.</p>`;
  }

  // Balance after each change, as a small line
  function pmBalanceChart(ledger) {
    if (ledger.length < 2) return "";
    const W = 560, H = 120, P = 8;
    const vals = ledger.map((l) => l.balance);
    const lo = Math.min(...vals), hi = Math.max(...vals), span = Math.max(1, hi - lo);
    const pts = vals.map((v, i) => `${(P + (i / (vals.length - 1)) * (W - 2 * P)).toFixed(1)},${(P + (1 - (v - lo) / span) * (H - 2 * P)).toFixed(1)}`).join(" ");
    return `
      <svg class="pm-chart pm-chart--small" viewBox="0 0 ${W} ${H}" role="img" aria-label="Virtual points over time, from ${vals[0]} to ${vals[vals.length - 1]}">
        <polyline points="${pts}" class="pm-line-path"/>
      </svg>
      <p class="muted small">Low ${pmPts(lo)} &middot; high ${pmPts(hi)} &middot; ${ledger.length} changes</p>`;
  }

  const pmState = (slot, what) => slot.loading ? `<div class="card pm-state"><span class="pm-spin"></span>Loading ${what}&hellip;</div>`
    : slot.error ? `<div class="card pm-state pm-state--error"><b>Couldn't load ${what}.</b><span>${esc(slot.error)}</span><button type="button" class="btn btn-ghost btn-sm" data-pm="retry">Try again</button></div>` : "";

  // Your points by the page title (your name and Sign Out are in the header's account menu)
  function pmAccount(cfg) {
    const u = cfg.user;
    if (u) return u.isStaff ? "" : `<div class="pm-account"><span class="pill pill-navy">${pmPts(u.balance)}</span></div>`;
    return `<div class="pm-account"><a class="btn btn-primary btn-sm" href="#/sign-in${nextPart(here())}">Sign in to pick${icon("arrowR", "sm")}</a></div>`;
  }
  const pmCfg = () => (pm.data.config && pm.data.config.data) || null;

  function uffPredictionsPage() {
    const head = (sub) => `
      <div class="page-head page-head--row">
        <div>
          <h1>UFF Predictions</h1>
          <p class="muted">${sub}</p>
        </div>
        ${pmCfg() ? pmAccount(pmCfg()) : ""}
      </div>`;
    if (!PM_LOCAL) {
      return `<div class="wrap">${head("Pick player stat lines and game winners.")}${empty("Not available here", "UFF Predictions is being tested and isn't on the live site yet.")}</div>`;
    }
    const cs = pmLoad("config", "/config");
    if (!cs.data) {
      return `<div class="wrap">${head("Pick player stat lines and game winners for virtual points.")}${cs.loading ? pmState(cs, "UFF Predictions")
        : LOCAL_SITE ? `<div class="card pm-state pm-state--error"><b>The local predictions server isn't answering.</b><span>Start it with <code>npm run predictions</code> and open the address it prints (this page has to come from that server).</span><button type="button" class="btn btn-ghost btn-sm" data-pm="retry">Try again</button></div>`
        : `<div class="card pm-state pm-state--error"><b>UFF Predictions isn't answering.</b><span>Try again in a minute.</span><button type="button" class="btn btn-ghost btn-sm" data-pm="retry">Try again</button></div>`}</div>`;
    }
    const cfg = cs.data;
    const admin = cfg.user && cfg.user.isAdmin;
    const tabs = [["", "Markets"], ["challenges", "Challenges"], ["me", "My Predictions"], ["leaders", "Leaderboard"], ...(admin ? [["manage", "Manage"]] : [])];
    const section = pm.view === "m" ? "" : pm.view === "c" ? "challenges" : pm.view;
    const banners = `
      ${cfg.mode === "demo" ? `<div class="pm-banner pm-banner--demo"><b>Demo mode.</b> ${esc(cfg.label)}</div>` : ""}
      ${!cfg.league.ok ? `<div class="pm-banner pm-banner--error"><b>UFF league data isn't loading</b> (${esc(cfg.league.error || "no answer")}). Markets can be viewed, but new ones can't be made or settled until it's back.</div>` : ""}
      <div class="pm-banner">Virtual points only: they have no cash value and can't be bought, traded, transferred or redeemed. Percentages show what the community picked, not how likely anything is.</div>`;
    let body;
    if (pm.view === "m") body = pmMarketPage(cfg);
    else if (pm.view === "challenges") body = pmChallengesPage(cfg);
    else if (pm.view === "c") body = pmChallengePage(cfg);
    else if (pm.view === "me") body = pmMePage(cfg);
    else if (pm.view === "leaders") body = pmLeadersPage(cfg);
    else if (pm.view === "manage") body = admin ? pmManagePage(cfg) : empty("Admins only", `Market management is for UFF admins. <a class="link-strong" href="#/uff-admin">Admin</a>`);
    else body = pmMarketsPage(cfg);
    return `
      <div class="wrap pm-page">
        ${head("Pick player stat lines and game winners for virtual points, then see how your picks stack up.")}
        ${banners}
        <nav class="segmented pm-tabs" aria-label="UFF Predictions">${tabs.map(([k, label]) =>
          `<a href="#/uff-predictions${k ? `/${k}` : ""}" class="${section === k ? "active" : ""}">${label}</a>`).join("")}</nav>
        ${pm.msg ? `<div class="admin-flash">${esc(pm.msg)}</div>` : ""}
        ${pm.err ? `<p class="login-error pm-err">${esc(pm.err)}</p>` : ""}
        ${body}
        ${pm.confirm ? pmConfirm() : ""}
        ${pm.prompt && !cfg.user ? `<div class="pm-modal" role="dialog" aria-modal="true" aria-label="Sign in to make a pick">${signInPrompt("Sign in to make a pick", here(), "Picks use virtual points, so they need a free account. Browsing markets doesn't.")}</div>` : ""}
      </div>`;
  }

  function pmMarketsPage() {
    const key = `list:${pm.kind}|${pm.q}|${pm.sort}`;
    const params = new URLSearchParams({ kind: pm.kind, status: "open", q: pm.q, sort: pm.sort });
    const slot = pmLoad(key, `/markets?${params}`);
    // Only open markets are listed; closed and settled picks still show in My Predictions
    const list = slot.data ? slot.data.markets.filter((m) => m.status === "open") : [];
    const what = pm.kind === "game_winner" ? "Game Winner" : "Player Over/Under";
    return `
      <div class="pm-filters">
        <div class="segmented">${[["player_ou", "Player Over/Under"], ["game_winner", "Game Winner"]].map(([k, l]) =>
          `<a href="#" data-pm-kind="${k}" class="${pm.kind === k ? "active" : ""}">${l}</a>`).join("")}</div>
        <div class="pm-search-row">
          <label class="search">${icon("search")}<input id="pmSearch" type="search" aria-label="Search markets" placeholder="${pm.kind === "game_winner" ? "Search teams or game" : "Search players, teams or stats"}" value="${esc(pm.q)}"></label>
          <select class="select" id="pmSort" aria-label="Sort">${PM_SORTS.map(([k, l]) => `<option value="${k}" ${pm.sort === k ? "selected" : ""}>${l}</option>`).join("")}</select>
        </div>
      </div>
      ${pmState(slot, "markets")}
      ${slot.data ? list.length ? `<div class="pm-grid">${list.map(pmCard).join("")}</div>`
        : empty(`No open ${what} markets${pm.q ? " match" : " right now"}`, pm.q ? "Try another filter or search." : "Admins add markets for upcoming UFF games. Check back soon.") : ""}`;
  }

  function pmMarketPage(cfg) {
    const slot = pmLoad(`market:${pm.id}`, `/markets/${pm.id}`);
    const back = `<a class="link pm-back" href="#/uff-predictions">&larr; All markets</a>`;
    if (!slot.data) return back + (slot.status === 404 ? empty("Market not found", "It may have been removed.") : pmState(slot, "this market"));
    const m = slot.data.market;
    const admin = cfg.user && cfg.user.isAdmin;
    const staff = cfg.user && cfg.user.isStaff;
    const canPick = m.status === "open" && !m.mine && !staff;
    const opp = m.playerTeam && m.teams.find((t) => t.name !== m.playerTeam.name);
    const hero = m.kind === "game_winner" ? `
      <div class="pm-hero pm-hero--teams">
        ${m.teams.map((t, i) => `
          <div class="pm-hero-team">
            ${pmTeamLogo(t, "lg")}
            <div><b>${esc(t.name)}</b><span class="muted small">${t.record ? `Record ${pmRecord(t)}` : "No record yet"}</span></div>
          </div>${i === 0 ? `<span class="pm-vs">vs</span>` : ""}`).join("")}
      </div>` : `
      <div class="pm-hero">
        ${pmAvatar(m.player)}
        <div class="pm-hero-who">
          <a class="link-strong pm-hero-name" href="#/players/${encodeURIComponent(m.player)}">${esc(m.player)}</a>
          <span class="muted">${m.playerTeam ? `${pmTeamLogo(m.playerTeam)} ${esc(m.playerTeam.name)}` : ""}${opp ? ` vs ${pmTeamLogo(opp)} ${esc(opp.name)}` : ""}</span>
          <span class="pm-hero-stat"><span class="eyebrow">${esc(m.stat.label)}</span><b>${pmLine(m.line)}</b></span>
        </div>
      </div>`;
    const choices = m.options.map((o) => {
      const picked = m.mine && m.mine.selection === o.key;
      const won = m.resolution && m.resolution.outcome === o.key;
      const t = m.kind === "game_winner" ? m.teams[o.key === "a" ? 0 : 1] : null;
      return `
        <button type="button" class="pm-choice ${picked ? "picked" : ""} ${won ? "won" : ""}" data-pm-pick="${o.key}" ${canPick ? "" : "disabled"}>
          <span class="pm-choice-name">${t ? pmTeamLogo(t, "md") : ""}<span>${m.kind === "game_winner" ? `${esc(t.name)} win` : `${o.key === "over" ? "Over" : "Under"} ${pmLine(m.line)}`}</span></span>
          <span class="pm-choice-pct">${pmPct(o)}<span class="muted small">${o.count} pick${o.count === 1 ? "" : "s"}</span></span>
          ${picked ? `<span class="pm-choice-tag">Your pick</span>` : won ? `<span class="pm-choice-tag">Result</span>` : ""}
        </button>`;
    }).join("");
    const why = staff ? "Staff and admin accounts run the markets, so they don't make picks."
      : m.mine ? `You picked <b>${esc(pmChoice(m, m.mine.selection))}</b> on ${pmWhen(m.mine.createdAt)}${m.mine.result === "won" ? ` &middot; +${m.mine.stake} pts` : ""}${m.mine.result !== "pending" ? ` &middot; <b>${PM_RESULT[m.mine.result]}</b>` : ". Picks can't be changed."}`
      : m.status === "open" ? (cfg.user ? `Picks are free: a correct pick earns ${m.stake} virtual points, and a wrong one costs nothing.` : `<a href="#/sign-in${nextPart(here())}" class="link-strong">Sign in</a> or <a href="#/create-account${nextPart(here())}" class="link-strong">create an account</a> to make a pick.`)
      : m.status === "upcoming" ? `Picks open ${pmWhen(m.opensAt)}.` : "Picks are closed.";
    const stats = m.kind === "player_ou" ? pmPlayerStats(m) : pmTeamStats(m);
    return `
      ${back}
      <div class="card pm-detail">
        <div class="pm-card-top">${pmStatus(m)}${pmSample(m)}<span class="muted small">${esc(m.kindLabel)} &middot; ${m.week ? `Week ${m.week} &middot; ` : ""}Game ${esc(m.gameId)}</span></div>
        ${hero}
        <div class="pm-facts">
          <span><span class="eyebrow">Kickoff</span>${m.kickoffAt ? pmWhen(m.kickoffAt) : esc(m.gameTime || "Not set yet")}</span>
          <span><span class="eyebrow">Picks close</span>${pmWhen(m.closesAt)}</span>
          <span><span class="eyebrow">Points if correct</span>+${m.stake}</span>
          <span><span class="eyebrow">Community</span>${pmPicks(m.total)}</span>
        </div>
        ${m.resolution ? `<div class="pm-result pm-result--${m.status}"><b>${esc(pmOutcome(m))}</b><span class="muted small">${m.resolution.source === "manual" ? "Settled by hand: " : m.resolution.source === "void" ? "" : m.resolution.source === "demo_result" ? "From a sample result: " : "From the official result: "}${esc(m.resolution.note || "")} &middot; ${pmWhen(m.resolution.at)}</span></div>` : ""}
        <div class="pm-choices">${choices}</div>
        ${pmBar(m)}
        <p class="muted small pm-why">${why}</p>
      </div>
      <div class="pm-cols">
        <div class="card admin-card"><div class="admin-subhead">Community picks over time</div>${pmChart(m)}</div>
        <div class="card admin-card">${stats}</div>
      </div>
      <div class="card admin-card pm-rules">
        <div class="admin-subhead">How this settles</div>
        <ul>${m.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
      </div>
      ${admin ? pmAdminPanel(m) : ""}`;
  }

  function pmPlayerStats(m) {
    const s = m.stats;
    if (!s.played) return `<div class="admin-subhead">${esc(m.stat.label)} this season</div><p class="muted small">No box scores with ${esc(m.player)} in them yet.</p>`;
    return `
      <div class="admin-subhead">${esc(m.stat.label)} this season</div>
      <div class="stat-chips pm-chips">
        <div class="card stat-chip"><span class="eyebrow">Average</span><span class="num">${pmLine(Math.round(s.average * 10) / 10)}</span></div>
        <div class="card stat-chip"><span class="eyebrow">Best</span><span class="num">${s.high}</span></div>
        <div class="card stat-chip"><span class="eyebrow">Over ${pmLine(m.line)}</span><span class="num">${s.over}/${s.played}</span></div>
      </div>
      <table class="pm-log">
        <thead><tr><th>Game</th><th>Opponent</th><th class="pm-n">${esc(m.stat.short)}</th><th></th></tr></thead>
        <tbody>${s.games.slice().reverse().map((g) => `
          <tr><td>${g.week ? `Wk ${g.week}` : esc(g.gameId)}</td><td>${g.opponent ? `${anyTeamLogo(g.opponent)} ${esc(teamShort(g.opponent))}` : ""}</td>
          <td class="pm-n">${g.value}</td><td>${g.value > m.line ? `<span class="pm-ou-tag over">Over</span>` : g.value < m.line ? `<span class="pm-ou-tag">Under</span>` : `<span class="pm-ou-tag">Push</span>`}</td></tr>`).join("")}</tbody>
      </table>
      <p class="muted small">From UFF box scores (last ${s.games.length} of ${s.played} games), against this market's line.</p>`;
  }
  function pmTeamStats(m) {
    return `
      <div class="admin-subhead">Recent results</div>
      ${m.stats.teams.map((games, i) => `
        <div class="pm-recent">
          <span class="pm-team">${pmTeamLogo(m.teams[i])}<b>${esc(pmShort(m.teams[i]))}</b></span>
          ${games.length ? games.map((g) => `<span class="pm-wl pm-wl--${g.result}" title="${esc(`${g.result} ${g.score[0]}-${g.score[1]} vs ${g.opponent}`)}">${g.result}</span>`).join("") : `<span class="muted small">No games played yet</span>`}
        </div>`).join("")}
      <p class="muted small">Last five finals for each team (hover for the score).</p>`;
  }

  function pmConfirm() {
    const slot = pm.data[`market:${pm.confirm.id}`];
    const m = slot && slot.data && slot.data.market;
    if (!m) return "";
    const what = m.kind === "game_winner" ? `<b>${esc(pmChoice(m, pm.confirm.selection))}</b> to beat ${esc(m.teams[pm.confirm.selection === "a" ? 1 : 0].name)}`
      : `<b>${esc(m.player)}</b> to finish <b>${pm.confirm.selection === "over" ? "over" : "under"} ${pmLine(m.line)}</b> ${esc(m.stat.label.toLowerCase())}`;
    return `
      <div class="pm-modal" role="dialog" aria-modal="true" aria-labelledby="pmConfirmTitle">
        <div class="card pm-modal-card">
          <h2 id="pmConfirmTitle">Confirm your pick</h2>
          <p>You're picking ${what} in game ${esc(m.gameId)}.</p>
          <ul class="pm-modal-facts">
            <li>Free: nothing comes off your points. A correct pick earns <b>${m.stake}</b>; a wrong one costs nothing.</li>
            ${m.pushPossible ? `<li>Exactly ${pmLine(m.line)} is a push: no points either way, and it doesn't count toward accuracy.</li>` : ""}
            <li>Picks can't be changed or taken back once made.</li>
            <li>Virtual points only: no cash value.</li>
          </ul>
          <div class="admin-actions">
            <button type="button" class="btn btn-primary" data-pm="confirm" ${pm.busy ? "disabled" : ""}>${pm.busy ? "Saving&hellip;" : "Confirm pick"}</button>
            <button type="button" class="btn btn-ghost" data-pm="cancel">Cancel</button>
          </div>
        </div>
      </div>`;
  }

  function pmMePage(cfg) {
    if (!cfg.user) return signInPrompt("Sign in to see your predictions", "#/uff-predictions/me", "Your picks, points and accuracy are saved to your account.");
    if (cfg.user.isStaff) return empty("Staff and admins don't make picks", "Sign in with a player account to play.");
    const slot = pmLoad("me", "/me");
    if (!slot.data) return pmState(slot, "your predictions");
    const d = slot.data, r = d.record;
    const row = (m) => `
      <a class="pm-row" href="#/uff-predictions/m/${m.id}">
        <span class="pm-row-main"><b>${esc(pmTitle(m))}</b><span class="muted small">${esc(m.kindLabel)} &middot; Game ${esc(m.gameId)}${m.sample ? " &middot; Sample" : ""}</span></span>
        <span class="pm-row-pick">${esc(pmChoice(m, m.mine.selection))}<span class="muted small">${m.mine.result === "won" ? `+${m.mine.stake} pts` : `+${m.mine.stake} if correct`} &middot; ${pmWhen(m.mine.createdAt)}</span></span>
        <span class="pm-row-state">${m.mine.result === "pending" ? `${pmStatus(m)}<span class="muted small">${pmWhenText(m)}</span>`
          : `<span class="pm-mine pm-mine--${m.mine.result}">${PM_RESULT[m.mine.result]}</span><span class="muted small">${esc(pmOutcome(m))}</span>`}</span>
      </a>`;
    return `
      <div class="stat-chips pm-chips">
        <div class="card stat-chip"><span class="eyebrow">Virtual points</span><span class="num">${d.user.balance.toLocaleString("en-US")}</span></div>
        <div class="card stat-chip"><span class="eyebrow">Accuracy</span><span class="num">${r.accuracy == null ? "&ndash;" : `${Math.round(r.accuracy * 100)}%`}</span><span class="muted small">${r.won} correct &middot; ${r.lost} incorrect</span></div>
        <div class="card stat-chip"><span class="eyebrow">Streak</span><span class="num">${r.streak ? `${r.streak.type}${r.streak.n}` : "&ndash;"}</span><span class="muted small">Best: ${r.bestStreak} correct in a row</span></div>
        <div class="card stat-chip"><span class="eyebrow">Leaderboard</span><span class="num">${d.rank ? `#${d.rank.rank}` : "&ndash;"}</span><span class="muted small">${d.rank ? `of ${d.rank.of}` : `after ${d.minSettled} decided picks`}</span></div>
        <div class="card stat-chip"><span class="eyebrow">Active</span><span class="num">${r.pending}</span><span class="muted small">${r.push} push &middot; ${r.void} void</span></div>
      </div>
      <p class="muted small">Accuracy counts only correct and incorrect picks; pushes and voids don't count. It's kept apart from your points.</p>
      <div class="pm-cols">
        <div class="card admin-card"><div class="admin-subhead">Active picks<span class="muted small">${d.active.length}</span></div>
          ${d.active.length ? `<div class="pm-rows">${d.active.map(row).join("")}</div>` : `<p class="muted small">No active picks. <a class="link-strong" href="#/uff-predictions">Find a market</a>.</p>`}</div>
        <div class="card admin-card"><div class="admin-subhead">Virtual points over time</div>${pmBalanceChart(d.ledger) || `<p class="muted small">Your balance history shows up after your first pick.</p>`}</div>
      </div>
      <div class="card admin-card"><div class="admin-subhead">Results<span class="muted small">${d.completed.length}</span></div>
        ${d.completed.length ? `<div class="pm-rows">${d.completed.map(row).join("")}</div>` : `<p class="muted small">Settled picks show up here.</p>`}</div>
      ${pmMyChallenges()}`;
  }

  function pmLeadersPage(cfg) {
    const slot = pmLoad("leaders", "/leaderboard");
    if (!slot.data) return pmState(slot, "the leaderboard");
    const d = slot.data;
    const me = cfg.user && cfg.user.username;
    return `
      <div class="pm-cols">
        <div class="card table-card">
          <div class="table-title">Accuracy<span class="muted small">at least ${d.minSettled} decided picks</span></div>
          ${d.accuracy.length ? `<table class="pm-log pm-board"><thead><tr><th>#</th><th>Player</th><th class="pm-n">Accuracy</th><th class="pm-n">Record</th></tr></thead><tbody>
            ${d.accuracy.map((r) => `<tr class="${r.username === me ? "pm-me" : ""}"><td>${r.rank}</td><td>${esc(r.username)}</td><td class="pm-n">${Math.round(r.accuracy * 1000) / 10}%</td><td class="pm-n">${r.won}-${r.lost}</td></tr>`).join("")}
          </tbody></table>` : `<p class="muted small pm-pad">Nobody has ${d.minSettled} decided picks yet.</p>`}
        </div>
        <div class="card table-card">
          <div class="table-title">Virtual points<span class="muted small">separate from accuracy</span></div>
          ${d.points.length ? `<table class="pm-log pm-board"><thead><tr><th>#</th><th>Player</th><th class="pm-n">Points</th><th class="pm-n">Picks</th></tr></thead><tbody>
            ${d.points.map((r) => `<tr class="${r.username === me ? "pm-me" : ""}"><td>${r.rank}</td><td>${esc(r.username)}</td><td class="pm-n">${r.total.toLocaleString("en-US")}</td><td class="pm-n">${r.picks}</td></tr>`).join("")}
          </tbody></table><p class="muted small pm-pad">Virtual points from correct picks, challenges and league awards (picks are free, so nothing is ever lost on one).</p>` : `<p class="muted small pm-pad">No picks yet.</p>`}
        </div>
      </div>
      <p class="muted small">Only usernames and totals are shown here; nobody else can see which side you picked.</p>`;
  }

  /* -- Admin -- */

  function pmAdminPanel(m) {
    const done = m.status === "resolved" || m.status === "void";
    const auditSlot = pmLoad(`audit:${m.id}`, `/admin/audit?market=${m.id}`);
    const p = pm.preview && pm.preview.id === m.id ? pm.preview : null;
    const btn = (action, label, ok = true) => ok ? `<button type="button" class="btn btn-ghost btn-sm" data-pm-admin="${action}" ${pm.busy ? "disabled" : ""}>${label}</button>` : "";
    return `
      <div class="card admin-card pm-admin">
        <div class="admin-subhead">Manage this market<span class="muted small">admin</span></div>
        ${done && m.status === "void" ? `<p class="muted small">This market is void. It can't be changed.</p>` : `
        <div class="admin-actions">
          ${btn("open", "Open picks", !done && m.status !== "open" && m.hold !== "disputed")}
          ${btn("lock", "Lock picks", !done && m.storedStatus !== "locked")}
          ${btn("postpone", "Game postponed", !done && m.hold !== "postponed")}
          ${btn("clearHold", "Clear hold", !done && !!m.hold)}
          ${btn("preview", "Check result", !done)}
          ${btn("dispute", m.status === "resolved" ? "Dispute (reverse points)" : "Mark disputed", m.status !== "void" && m.hold !== "disputed")}
        </div>
        ${p ? `<div class="pm-preview ${p.ready ? "" : "pm-preview--wait"}"><b>${!p.ready ? "Not ready" : p.outcome === "void" ? "Would void (points back)" : p.outcome === "push" ? "Would settle: Push (points back)" : `Would settle: ${esc(pmChoice(m, p.outcome))}`}</b><span>${esc(p.reason)}</span>
          ${p.ready && m.status === "locked" ? `<button type="button" class="btn btn-primary btn-sm" data-pm-admin="resolve">Settle from this result</button>` : p.ready ? `<span class="muted small">Lock picks first, then settle.</span>` : ""}</div>` : ""}
        ${done ? "" : `
        <form class="pm-admin-form" id="pmClose">
          <label class="field">Picks close<input type="datetime-local" name="closesAt" value="${pmLocalInput(m.closesAt)}" required></label>
          <button class="btn btn-ghost btn-sm">Save closing time</button>
        </form>
        <form class="pm-admin-form" id="pmManual">
          ${m.kind === "player_ou"
            ? `<label class="field">${esc(m.stat.label)} (final)<input name="value" type="number" min="0" step="any" required></label>`
            : `<label class="field">${esc(pmShort(m.teams[0]))} score<input name="scoreA" type="number" min="0" step="1" required></label><label class="field">${esc(pmShort(m.teams[1]))} score<input name="scoreB" type="number" min="0" step="1" required></label>`}
          <label class="field pm-grow">Where the result came from<input name="note" required minlength="5" maxlength="300" placeholder="e.g. Corrected box score from the league office"></label>
          <button class="btn btn-ghost btn-sm" ${m.status === "locked" ? "" : "disabled title=\"Lock picks first\""}>Settle by hand</button>
        </form>`}
        <form class="pm-admin-form" id="pmReason">
          <label class="field pm-grow">Reason (needed to void or dispute)<input name="note" id="pmNote" maxlength="300" placeholder="e.g. Game canceled"></label>
          ${m.status === "void" ? "" : `<button type="button" class="btn btn-ghost btn-sm pm-danger" data-pm-admin="void">Void &amp; refund everyone</button>`}
        </form>`}
        <div class="admin-subhead admin-subhead--small">History</div>
        ${auditSlot.data ? pmAuditRows(auditSlot.data.audit) : pmState(auditSlot, "history")}
      </div>`;
  }
  function pmAuditRows(rows) {
    if (!rows.length) return `<p class="muted small">Nothing yet.</p>`;
    const show = (d) => Object.entries(d).filter(([, v]) => v !== null && v !== "" && v !== undefined).map(([k, v]) =>
      `${k}: ${v && typeof v === "object" && "from" in v ? `${fmtAudit(k, v.from)} &rarr; ${fmtAudit(k, v.to)}` : fmtAudit(k, v)}`).join(" &middot; ");
    return `<div class="pm-audit">${rows.map((r) => `
      <div class="activity-row"><span class="activity-text"><b>${esc(r.action)}</b>${r.marketId ? ` <a class="link" href="#/uff-predictions/m/${r.marketId}">#${r.marketId}</a>` : ""} by ${esc(r.by || "?")} <span class="muted small">${show(r.detail)}</span></span>
      <span class="activity-time">${pmWhen(r.at)}</span></div>`).join("")}</div>`;
  }
  const fmtAudit = (k, v) => esc(/At$|_at$/.test(k) && Number(v) > 1e12 ? pmWhen(Number(v)) : typeof v === "object" ? JSON.stringify(v) : String(v));

  function pmManagePage(cfg) {
    const gs = pmLoad("admin:games", "/admin/games");
    const ls = pmLoad("admin:list", "/markets?sort=newest");
    const au = pmLoad("admin:audit", "/admin/audit");
    const f = pm.form;
    let form = pmState(gs, "the schedule");
    if (gs.data) {
      const games = gs.data.games;
      const g = games.find((x) => x.id === f.gameId) || null;
      const team = g && (g.teams.find((t) => t.name === f.playerTeam) || null);
      // Players for the picker: the team's roster on the site plus everyone in its box scores
      const tSite = team && TEAMS.find((t) => t.name === team.name);
      const players = team ? [...new Set([...(tSite ? [...(ROSTERS[tSite.slug] || new Map()).values()] : []), ...team.players])].sort((a, b) => a.localeCompare(b)) : [];
      const closeDefault = g && g.at ? g.at : Date.now() + 24 * 3600 * 1000;
      form = !cfg.league.ok ? `<p class="muted small">League data isn't loading, so markets can't be made right now.</p>` : !games.length ? `<p class="muted small">There are no unplayed games on the schedule.</p>` : `
        <form class="pm-create" id="pmCreate">
          <div class="pm-fields">
            <label class="field">Type<select class="select" name="kind" data-pm-form>${[["player_ou", "Player Over/Under"], ["game_winner", "Game Winner"]].map(([k, l]) => `<option value="${k}" ${f.kind === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
            <label class="field pm-grow">Game<select class="select" name="gameId" data-pm-form required>
              <option value="">Pick a scheduled game</option>
              ${games.map((x) => `<option value="${esc(x.id)}" ${x.id === f.gameId ? "selected" : ""}>${x.sample ? "[SAMPLE] " : ""}${x.week ? `Wk ${x.week} &middot; ` : ""}${esc(x.id)}: ${esc(x.teams[0].name)} vs ${esc(x.teams[1].name)}${x.at ? ` &middot; ${esc(pmWhen(x.at))}` : " &middot; no kickoff time"}${x.markets ? ` (${x.markets} market${x.markets === 1 ? "" : "s"})` : ""}</option>`).join("")}
            </select></label>
          </div>
          ${f.kind === "player_ou" ? `
          <div class="pm-fields">
            <label class="field">Player's team<select class="select" name="playerTeam" data-pm-form ${g ? "" : "disabled"}><option value="">Team</option>${g ? g.teams.map((t) => `<option ${t.name === f.playerTeam ? "selected" : ""}>${esc(t.name)}</option>`).join("") : ""}</select></label>
            <label class="field pm-grow">Player<input name="player" list="pmPlayers" data-pm-input value="${esc(f.player || "")}" placeholder="${team ? "Type or pick a player" : "Pick the team first"}" ${team ? "" : "disabled"} required maxlength="40"></label>
            <datalist id="pmPlayers">${players.map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
            <label class="field">Stat<select class="select" name="statKey" data-pm-form>${gs.data.stats.map((s) => `<option value="${s.key}" ${(f.statKey || "pass_yds") === s.key ? "selected" : ""}>${esc(s.label)}</option>`).join("")}</select></label>
            <label class="field">Line<input name="line" type="number" min="0" step="0.5" required data-pm-input value="${esc(f.line ?? "")}" placeholder="e.g. 499.5"></label>
          </div>
          <p class="muted small">A whole-number line can land exactly on it (a push: points back). Use .5 for no pushes.</p>` : ""}
          <div class="pm-fields">
            <label class="field">Points for a correct pick<input name="stake" type="number" min="1" max="${gs.data.maxStake}" step="1" data-pm-input value="${esc(f.stake ?? gs.data.defaultStake)}"></label>
            <label class="field">Opens (blank = now)<input name="opensAt" type="datetime-local" data-pm-input value="${esc(f.opensAt || "")}"></label>
            <label class="field">Picks close<input name="closesAt" type="datetime-local" required data-pm-input value="${esc(f.closesAt || pmLocalInput(closeDefault))}"></label>
          </div>
          ${g && g.at ? `<p class="muted small">Kickoff ${pmWhen(g.at)}. Picks have to close by then.</p>` : g ? `<p class="muted small">This game has no kickoff time on the schedule, so set the closing time carefully.</p>` : ""}
          <div class="admin-actions"><button class="btn btn-primary btn-sm" ${pm.busy ? "disabled" : ""}>Create market</button></div>
        </form>`;
    }
    // Game Winner for every unplayed game in a series at once (series that still have games without one)
    let seriesForm = "";
    if (gs.data && cfg.league.ok) {
      const bySeries = new Map();
      gs.data.games.filter((x) => x.series != null && !x.sample).forEach((x) => bySeries.set(x.series, [...(bySeries.get(x.series) || []), x]));
      const open = [...bySeries].filter(([, xs]) => xs.length).sort((a, b) => a[0] - b[0]);
      if (open.length) {
        const pick = open.find(([n]) => n === Number(f.series || 2)) || open[0]; // Series 2 is the one being posted now
        seriesForm = `
      <div class="card admin-card"><div class="admin-subhead">Game Winner for a whole series</div>
        <form class="pm-create" id="pmSeries">
          <div class="pm-fields">
            <label class="field pm-grow">Series<select class="select" name="series">${open.map(([n, xs]) => `<option value="${n}" ${n === pick[0] ? "selected" : ""}>Series ${n}: ${xs.length} game${xs.length === 1 ? "" : "s"} (weeks ${[...new Set(xs.map((x) => x.week))].join(", ")})${xs.some((x) => !x.markets) ? "" : " &middot; all posted"}</option>`).join("")}</select></label>
            <label class="field">Points for a correct pick<input name="stake" type="number" min="1" max="${gs.data.maxStake}" step="1" value="${gs.data.defaultStake}"></label>
            <label class="field">Picks close<input name="closesAt" type="datetime-local" required value="${pmLocalInput(Date.now() + 24 * 3600 * 1000)}"></label>
          </div>
          <p class="muted small">One Game Winner market per unplayed game in the series. Games that already have one are skipped; a game that kicks off earlier closes at kickoff.</p>
          <div class="admin-actions"><button class="btn btn-primary btn-sm" ${pm.busy ? "disabled" : ""}>Post the series</button>
            <button class="btn btn-ghost btn-sm" name="remove" value="1" ${pm.busy ? "disabled" : ""}>Remove this series</button></div>
        </form>
      </div>`;
      }
    }
    const list = ls.data ? ls.data.markets.filter((m) => m.status !== "void") : []; // removed ones stay in the audit history
    return `
      <div class="card admin-card"><div class="admin-subhead">New market</div>${form}</div>
      ${seriesForm}
      ${cfg.mode === "demo" ? pmDemoResults(gs) : ""}
      <div class="card admin-card"><div class="admin-subhead">All markets<span class="muted small">${list.length}</span></div>
        ${pmState(ls, "markets")}
        ${ls.data ? list.length ? `<div class="pm-rows">${list.map((m) => `
          <a class="pm-row" href="#/uff-predictions/m/${m.id}">
            <span class="pm-row-main"><b>#${m.id} ${esc(pmTitle(m))}</b><span class="muted small">${esc(m.kindLabel)} &middot; Game ${esc(m.gameId)}${m.sample ? " &middot; Sample" : ""}</span></span>
            <span class="pm-row-pick">${pmPicks(m.total)}<span class="muted small">+${m.stake} pts if correct</span></span>
            <span class="pm-row-state">${pmStatus(m)}<span class="muted small">${pmWhenText(m)}</span></span>
          </a>`).join("")}</div>` : `<p class="muted small">No markets yet.</p>` : ""}
      </div>
      <div class="card admin-card"><div class="admin-subhead">Audit history</div>${au.data ? pmAuditRows(au.data.audit) : pmState(au, "history")}</div>`;
  }

  function pmDemoResults(gs) {
    if (!gs.data) return "";
    const games = gs.data.sampleGames;
    return `
      <div class="card admin-card">
        <div class="admin-subhead">Post a sample final<span class="pm-sample">Demo only</span></div>
        <p class="muted small">Sample games only. This stands in for a real box score so settling can be tested; it never touches the real schedule.</p>
        <form class="pm-create" id="pmDemo">
          <div class="pm-fields">
            <label class="field pm-grow">Sample game<select class="select" name="gameId" required>${games.map((g) => `<option value="${esc(g.id)}">${esc(g.id)}: ${esc(g.teams[0])} vs ${esc(g.teams[1])}${g.final ? ` (final ${g.score[0]}-${g.score[1]})` : ""}</option>`).join("")}</select></label>
            <label class="field">First team score<input name="scoreA" type="number" min="0" step="1" required></label>
            <label class="field">Second team score<input name="scoreB" type="number" min="0" step="1" required></label>
          </div>
          <label class="field">Stat lines (one per line: player, stat, number, team a or b)<textarea class="admin-textarea" name="lines" rows="4" placeholder="biglester1, pass_yds, 512, a&#10;97ISP, rec_yds, 140, a"></textarea></label>
          <p class="muted small">Stats: ${gs.data.stats.map((s) => `${s.key}`).join(", ")}. A player left out counts as not having played.</p>
          <div class="admin-actions"><button class="btn btn-primary btn-sm" ${pm.busy ? "disabled" : ""}>Post sample final</button></div>
        </form>
      </div>`;
  }

  // Every alias that leads to this player, so their box score lines are found under any old name
  const pmAliasesOf = (name) => [...ALIASES.keys()].filter((k) => rawAlias(k).toLowerCase() === name.toLowerCase());

  async function pmDo(work, okMsg) {
    pm.busy = true; pm.err = ""; pm.msg = "";
    pmRedraw();
    try {
      const out = await work();
      pm.msg = typeof okMsg === "function" ? okMsg(out) : okMsg || "";
      pmFresh();
      delete pm.data.config; // balance and sign-in may have changed
      loadAccount(); // the header's points too
      return out;
    } catch (err) {
      pm.err = err.message;
      if (err.status === 401) delete pm.data.config;
      return null;
    } finally {
      pm.busy = false;
      pmRedraw();
    }
  }

  // Called by render() for #/uff-predictions[/m/<id> | /me | /leaders | /manage]
  function pmRoute(parts) {
    const view = parts[1] || "";
    const id = view === "m" || view === "c" ? Number(parts[2]) : null;
    if (view !== pm.view || id !== pm.id) { pm.msg = pm.err = ""; pm.preview = null; pm.confirm = null; pm.prompt = false; }
    pm.view = view; pm.id = id;
    pmFresh();
    // Who's signed in and their balance can change elsewhere (a settled market, another tab): check again,
    // keeping the last answer on screen until the new one comes
    if (pm.data.config && pm.data.config.data) {
      pmFetch("/config").then((data) => { pm.data.config = { data }; pmRedraw(); }, () => {});
    }
  }

  let pmSearchWait = null;
  document.addEventListener("input", (e) => {
    if (e.target.id === "pmSearch") {
      clearTimeout(pmSearchWait);
      pmSearchWait = setTimeout(() => { pm.q = e.target.value.trim(); pmRedraw(); }, 250);
    }
    if (e.target.matches("[data-pm-input]")) pm.form[e.target.name] = e.target.value;
  });
  document.addEventListener("change", (e) => {
    if (e.target.id === "pmSort") { pm.sort = e.target.value; pmRedraw(); }
    if (e.target.matches("[data-pm-form]")) {
      pm.form[e.target.name] = e.target.value;
      if (e.target.name === "gameId" || e.target.name === "kind") { pm.form.playerTeam = ""; pm.form.player = ""; pm.form.closesAt = ""; }
      if (e.target.name === "playerTeam") pm.form.player = "";
      pmRedraw();
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && (pm.confirm || pm.prompt) && !pm.busy) { pm.confirm = null; pm.prompt = false; pmRedraw(); } });

  document.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-pm], [data-pm-kind], [data-pm-status], [data-pm-pick], [data-pm-admin]");
    if (!t || !app.contains(t)) {
      if ((pm.confirm || pm.prompt) && e.target.classList && e.target.classList.contains("pm-modal") && !pm.busy) { pm.confirm = null; pm.prompt = false; pmRedraw(); }
      return;
    }
    e.preventDefault();
    const d = t.dataset;
    if (d.pmKind) { pm.kind = d.pmKind; return pmRedraw(); }
    if (d.pmPick) {
      // A guest gets a sign-in prompt (and comes back here afterwards)
      if (!pmCfg().user) { pm.prompt = true; pmRedraw(); const a = document.querySelector(".pm-modal .btn-primary"); if (a) a.focus(); return; }
      pm.confirm = { id: pm.id, selection: d.pmPick };
      pmRedraw();
      const ok = document.querySelector("[data-pm='confirm']");
      if (ok) ok.focus();
      return;
    }
    if (d.pm === "retry") { pm.data = {}; return pmRedraw(); }
    if (d.pm === "cancel") { pm.confirm = null; return pmRedraw(); }
    if (d.pm === "confirm" && pm.confirm) {
      const { id, selection } = pm.confirm;
      // Saved or refused (closed, already picked, not enough points), the dialog closes and the page says which
      await pmDo(() => pmFetch(`/markets/${id}/predict`, { selection }), "Pick saved. It's on My Predictions.");
      pm.confirm = null;
      return pmRedraw();
    }
    if (d.pmAdmin) {
      const id = pm.id, a = d.pmAdmin;
      const note = (document.getElementById("pmNote") || {}).value || "";
      if (a === "preview") {
        pm.busy = true; pm.err = ""; pmRedraw();
        try { pm.preview = { id, ...(await pmFetch(`/admin/markets/${id}/preview`)) }; } catch (err) { pm.err = err.message; }
        pm.busy = false;
        return pmRedraw();
      }
      if (a === "void" && !confirm("Void this market and give every pick its points back? This can't be undone.")) return;
      if (a === "dispute" && !note.trim()) { pm.err = "Write what's disputed in the Reason box first."; return pmRedraw(); }
      if (a === "void" && !note.trim()) { pm.err = "Write why it's void in the Reason box first (for example: game canceled)."; return pmRedraw(); }
      if (a === "dispute" && pm.data[`market:${id}`] && pm.data[`market:${id}`].data.market.status === "resolved" &&
        !confirm("Disputing takes back every payout from this market until it's settled again. Go ahead?")) return;
      pm.preview = null;
      const labels = { open: "Picks are open.", lock: "Picks are locked.", postpone: "Marked postponed: picks stay, no new ones.", clearHold: "Hold cleared.",
        dispute: "Marked disputed.", void: "Market void: everyone got their points back.", resolve: "Settled." };
      return pmDo(() => pmFetch(`/admin/markets/${id}`, { action: a, note }), (out) => (out && out.already ? "That was already settled; nothing changed." : labels[a]));
    }
  });

  document.addEventListener("submit", async (e) => {
    const f = e.target;
    if (!["pmCreate", "pmSeries", "pmClose", "pmManual", "pmDemo", "chForm"].includes(f.id)) return;
    e.preventDefault();
    if (f.id === "chForm") {
      const picks = {};
      f.querySelectorAll("input[type=radio]:checked").forEach((r) => { picks[r.name.slice(4)] = r.value; });
      const legs = new Set([...f.querySelectorAll("input[type=radio]")].map((r) => r.name));
      if (Object.keys(picks).length < legs.size) { pm.err = "Answer every leg first."; pm.msg = ""; return pmRedraw(); }
      return pmDo(() => pmFetch(`/api/challenges/${pm.id}/enter`, { picks }), (o) => (o.updated ? "Entry updated. You can still change it until the deadline." : "Entry submitted. Good luck!"));
    }
    const v = Object.fromEntries(new FormData(f));
    if (f.id === "pmCreate") {
      const body = { kind: pm.form.kind || "player_ou", gameId: v.gameId, stake: v.stake === "" ? null : Number(v.stake),
        opensAt: pmFromInput(v.opensAt), closesAt: pmFromInput(v.closesAt) };
      if (body.kind === "player_ou") Object.assign(body, { player: v.player, playerTeam: v.playerTeam, statKey: v.statKey || "pass_yds",
        line: v.line === "" ? null : Number(v.line), playerNames: pmAliasesOf(String(v.player || "")) });
      const out = await pmDo(() => pmFetch("/admin/markets", body), (o) => `Market #${o.id} created.`);
      if (out) { pm.form = { kind: body.kind, gameId: body.gameId, playerTeam: v.playerTeam || "" }; pmRedraw(); }
      return;
    }
    if (f.id === "pmSeries") {
      pm.form.series = Number(v.series);
      if (e.submitter && e.submitter.name === "remove") {
        if (!confirm(`Remove every Game Winner market in Series ${v.series} that isn't settled yet? Picks on them are voided.`)) return;
        return pmDo(() => pmFetch("/admin/series-markets/void", { series: Number(v.series) }), (o) => `Series ${o.series}: ${o.removed} market${o.removed === 1 ? "" : "s"} removed. Post the series again to make new ones.`);
      }
      return pmDo(() => pmFetch("/admin/series-markets", { series: Number(v.series), stake: v.stake === "" ? null : Number(v.stake), closesAt: pmFromInput(v.closesAt) }),
        (o) => `Series ${o.series}: ${o.created.length} market${o.created.length === 1 ? "" : "s"} posted${o.skipped.length ? `, ${o.skipped.length} skipped (${o.skipped.map((s) => `${s.gameId} ${s.why}`).join("; ")})` : ""}.`);
    }
    if (f.id === "pmClose") return pmDo(() => pmFetch(`/admin/markets/${pm.id}`, { action: "edit", changes: { closesAt: pmFromInput(v.closesAt) } }), "Closing time saved.");
    if (f.id === "pmManual") {
      if (!confirm("Settle this market by hand with these numbers? Points are paid right away.")) return;
      return pmDo(() => pmFetch(`/admin/markets/${pm.id}`, { action: "resolve", mode: "manual", ...v }), (o) => (o.already ? "That was already settled; nothing changed." : "Settled by hand."));
    }
    if (f.id === "pmDemo") {
      const lines = String(v.lines || "").split(/\r?\n/).map((l) => l.split(",").map((s) => s.trim())).filter((p) => p[0])
        .map(([player, statKey, value, side]) => ({ player, statKey, value: Number(value), side: /^b$/i.test(side || "") ? 1 : 0 }));
      const out = await pmDo(() => pmFetch("/admin/demo-result", { gameId: v.gameId, scoreA: Number(v.scoreA), scoreB: Number(v.scoreB), lines }),
        (o) => `Sample final posted for ${o.gameId}. Lock its markets, then use Check result.`);
      if (out) f.reset();
    }
  });

  // ---- Challenges (in UFF Predictions) ----
  // Multi-pick challenges: answer every leg (each one an existing market) before the deadline. Free to enter;
  // correct answers earn the fixed points shown, and nothing is ever taken.

  const CH_STATUS = { open: "Open", locked: "Locked", settled: "Completed", cancelled: "Cancelled", draft: "Draft" };
  const chStatus = (c) => `<span class="pm-status pm-status--${c.status === "settled" ? "resolved" : c.status === "cancelled" ? "void" : c.status === "draft" ? "upcoming" : c.status}">${CH_STATUS[c.status] || esc(c.status)}</span>`;
  const chAward = (c) => [c.pointsPerLeg ? `${c.pointsPerLeg} pts per correct leg` : "", c.perfectBonus ? `${c.perfectBonus}-pt perfect bonus` : ""].filter(Boolean).join(" + ");
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  function pmChallengesPage() {
    const slot = pmLoad("challenges", "/api/challenges");
    if (!slot.data) return pmState(slot, "challenges");
    const list = slot.data.challenges;
    const intro = `<p class="muted small pm-intro">Multi-pick challenges: answer every leg before the deadline. Free to enter. Nothing is ever taken from your points, and correct answers earn the fixed points shown.</p>`;
    if (!list.length) return intro + empty("No challenges yet", "UFF staff post multi-pick challenges here.");
    return `${intro}
      <div class="pm-grid">${list.map((c) => `
        <a class="card pm-card ch-card" href="#/uff-predictions/c/${c.id}">
          <div class="pm-card-top">${chStatus(c)}${c.sample ? `<span class="pm-sample">Sample</span>` : ""}<span class="muted small">${plural(c.legCount, "leg", "legs")}</span></div>
          <b class="ch-title">${esc(c.title)}</b>
          ${c.description ? `<span class="muted small ch-desc">${esc(c.description)}</span>` : ""}
          <div class="ch-award"><span class="eyebrow">Up to</span><b>${c.maxAward}</b><span class="muted small">pts &middot; ${esc(chAward(c))}</span></div>
          <div class="pm-card-foot"><span>${plural(c.entries, "entry", "entries")}</span>${c.mine
            ? `<span class="pm-mine pm-mine--${c.mine.result === "scored" ? (c.mine.award > 0 ? "won" : "lost") : c.mine.result === "void" ? "void" : "pending"}">${c.mine.result === "pending" ? "Entered" : c.mine.result === "void" ? "Void" : `+${c.mine.award} pts`}</span>`
            : `<span>${c.status === "open" ? `Closes <b data-kickoff="${c.entryDeadline}">${untilKickoff(c.entryDeadline) || "now"}</b>` : CH_STATUS[c.status]}</span>`}</div>
        </a>`).join("")}</div>`;
  }

  function chLeg(l, canEnter) {
    const m = l.market;
    if (!m) return "";
    const result = l.mine && l.mine.result !== "pending" ? l.mine.result : null;
    const opts = m.options.map((o) => {
      const t = m.kind === "game_winner" ? m.teams[o.key === "a" ? 0 : 1] : null;
      const label = t ? `${t.name} win` : `${o.key === "over" ? "Over" : "Under"} ${pmLine(m.line)}`;
      const isResult = l.outcome === o.key;
      return `
        <label class="ch-opt ${isResult ? "won" : ""}">
          <input type="radio" name="leg-${l.id}" value="${o.key}" ${l.mine && l.mine.selection === o.key ? "checked" : ""} ${canEnter ? "" : "disabled"} required>
          ${t ? pmTeamLogo(t, "md") : ""}<span>${esc(label)}</span>${isResult ? `<span class="pm-choice-tag">Result</span>` : ""}
        </label>`;
    }).join("");
    const who = m.kind === "player_ou"
      ? `<div class="pm-player">${pmAvatar(m.player)}<span class="pm-player-who"><b>${esc(m.player)}</b><span class="muted small">${m.playerTeam ? `${pmTeamLogo(m.playerTeam)} ${esc(pmShort(m.playerTeam))} &middot; ` : ""}${esc(m.stat.label)}</span></span><span class="pm-line"><span class="eyebrow">Line</span><b>${pmLine(m.line)}</b></span></div>`
      : `<div class="ch-teams">${m.teams.map((t) => `<span class="pm-team">${pmTeamLogo(t, "md")}<span><b>${esc(t.name)}</b>${t.record ? `<span class="muted small">${t.record.w}-${t.record.l}</span>` : ""}</span></span>`).join(`<span class="pm-vs">vs</span>`)}</div>`;
    const tag = result ? `<span class="pm-mine pm-mine--${result}">${result === "won" ? "Correct" : result === "lost" ? "Incorrect" : "Void"}</span>`
      : l.outcome === "void" ? `<span class="pm-mine pm-mine--void">Void</span>` : l.outcome ? `<span class="pm-mine">Settled</span>` : "";
    return `
      <fieldset class="card ch-leg">
        <legend class="ch-leg-head"><span class="ch-leg-num">Leg ${l.position}</span><span class="muted small">${esc(m.kindLabel)} &middot; Game ${esc(m.gameId)}${m.kickoffAt ? ` &middot; ${pmWhen(m.kickoffAt)}` : ""}</span>${tag}</legend>
        ${who}
        <div class="ch-opts">${opts}</div>
        <a class="link small" href="#/uff-predictions/m/${m.id}">Market details and stats</a>
      </fieldset>`;
  }

  function pmChallengePage(cfg) {
    const slot = pmLoad(`challenge:${pm.id}`, `/api/challenges/${pm.id}`);
    const back = `<a class="link pm-back" href="#/uff-predictions/challenges">&larr; All challenges</a>`;
    if (!slot.data) return back + (slot.status === 404 ? empty("Challenge not found", "It may not be published yet.") : pmState(slot, "this challenge"));
    const c = slot.data.challenge;
    const user = cfg.user;
    const canEnter = c.status === "open" && !(user && user.isStaff);
    const mine = c.mine;
    const result = c.status === "settled" && mine
      ? `<div class="pm-result pm-result--resolved"><b>${mine.result === "void" ? "Void: no leg counted" : `${mine.correct} of ${mine.correct + mine.wrong} correct &middot; +${mine.award} pts`}</b><span class="muted small">${mine.voided ? `${plural(mine.voided, "void leg", "void legs")} didn't count.` : "Every leg counted."}</span></div>`
      : c.status === "cancelled" ? `<div class="pm-result"><b>Cancelled</b><span class="muted small">${esc(c.cancelNote || "")} No points were given or taken.</span></div>` : "";
    const why = user && user.isStaff ? "Staff and admin accounts run challenges, so they can't enter."
      : c.status === "open" ? (mine ? `Entry saved ${pmWhen(mine.updatedAt)}. You can change your answers until the deadline.` : user ? "Answer every leg, then submit. It's free." : "")
      : c.status === "locked" ? (mine ? "Your entry is locked. Points are added once every leg has settled." : "Entries are closed.") : "";
    return `
      ${back}
      <form class="card pm-detail ch-detail" id="chForm" novalidate>
        <div class="pm-card-top">${chStatus(c)}${c.sample ? `<span class="pm-sample">Sample</span>` : ""}<span class="muted small">${plural(c.legCount, "leg", "legs")} &middot; ${plural(c.entries, "entry", "entries")}</span></div>
        <h2 class="ch-h">${esc(c.title)}</h2>
        ${c.description ? `<p class="muted ch-lead">${esc(c.description)}</p>` : ""}
        <div class="pm-facts">
          <span><span class="eyebrow">Entry deadline</span>${pmWhen(c.entryDeadline)}</span>
          <span><span class="eyebrow">Per correct leg</span>${c.pointsPerLeg} pts</span>
          <span><span class="eyebrow">Perfect bonus</span>${c.perfectBonus} pts</span>
          <span><span class="eyebrow">Most you can earn</span>${c.maxAward} pts</span>
        </div>
        ${result}
        <div class="ch-legs">${c.legs.map((l) => chLeg(l, canEnter)).join("")}</div>
        ${canEnter ? (user ? `<button class="btn btn-primary ch-submit" ${pm.busy ? "disabled" : ""}>${mine ? "Update entry" : "Submit entry"}</button>`
          : signInPrompt("Sign in to enter this challenge", here(), "Challenges are free. Your answers are saved to your account.")) : ""}
        ${why ? `<p class="muted small pm-why">${why}</p>` : ""}
      </form>
      <div class="card admin-card pm-rules"><div class="admin-subhead">Scoring rules</div><ul>${c.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>`;
  }

  // On My Predictions
  function pmMyChallenges() {
    const slot = pmLoad("mychallenges", "/api/challenges/mine");
    if (!slot.data) return pmState(slot, "your challenge entries");
    const list = slot.data.entries;
    return `
      <div class="card admin-card"><div class="admin-subhead">Challenge entries<span class="muted small">${list.length}</span></div>
        ${list.length ? `<div class="pm-rows">${list.map((c) => `
          <a class="pm-row" href="#/uff-predictions/c/${c.id}">
            <span class="pm-row-main"><b>${esc(c.title)}</b><span class="muted small">${plural(c.legCount, "leg", "legs")} &middot; deadline ${pmWhen(c.entryDeadline)}</span></span>
            <span class="pm-row-pick">${c.mine.result === "scored" ? `${c.mine.correct} of ${c.mine.correct + c.mine.wrong} correct` : c.mine.result === "void" ? "Void" : "Waiting on results"}<span class="muted small">${c.status === "open" ? "Answers can still change" : "Locked"}</span></span>
            <span class="pm-row-state">${chStatus(c)}<span class="muted small">${c.mine.result === "scored" ? `+${c.mine.award} pts` : ""}</span></span>
          </a>`).join("")}</div>` : `<p class="muted small">No entries yet. <a class="link-strong" href="#/uff-predictions/challenges">See challenges</a>.</p>`}
      </div>`;
  }

  // ---- Shared: a section's data, loaded once and redrawn when it arrives ----

  function sectionLoader(store, section, page) {
    const redraw = () => {
      if (location.hash.replace(/^#\/?/, "").split("/")[0] !== section) return;
      const y = window.scrollY;
      const el = document.activeElement;
      const focus = el && el.id && app.contains(el) ? { id: el.id, at: el.selectionStart } : null;
      app.innerHTML = page();
      fillAvatars();
      window.scrollTo(0, y);
      const back = focus && document.getElementById(focus.id);
      if (back) { back.focus(); try { if (focus.at != null) back.setSelectionRange(focus.at, focus.at); } catch (e) {} }
    };
    const load = (key, path) => {
      if (store[key]) return store[key];
      const slot = (store[key] = { loading: true });
      localApi(path).then((d) => { slot.data = d; }, (e) => { slot.error = e.message; slot.status = e.status; slot.code = e.code; })
        .then(() => { slot.loading = false; if (store[key] === slot) redraw(); });
      return slot;
    };
    const fresh = () => Object.keys(store).forEach((k) => delete store[k]);
    return { load, redraw, fresh };
  }
  const newKey = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`);

  // ---- Rewards (Redeem) ----
  // League-approved, non-monetary awards bought with earned virtual points. The server checks the balance and stock
  // and takes the points once per request (a retry sends the same request id).

  const rw = { data: {}, view: "", confirm: null, busy: false, msg: "", err: "" };
  const rwL = sectionLoader(rw.data, "rewards", () => rewardsPage());
  const RD_LABEL = { pending: "Pending", approved: "Approved", fulfilled: "Fulfilled", rejected: "Rejected", cancelled: "Cancelled", refunded: "Refunded" };
  const rdStatus = (st) => `<span class="rd-status rd-status--${st}">${RD_LABEL[st] || esc(st)}</span>`;
  const rewardArt = (r) => (r.image ? `<img class="rw-img" src="${esc(r.image)}" alt="">` : `<span class="rw-ico">${icon(ICONS[r.icon] ? r.icon : "star")}</span>`);

  function rewardsRoute(parts) {
    const view = parts[1] === "mine" ? "mine" : "";
    if (view !== rw.view) { rw.msg = rw.err = ""; rw.confirm = null; }
    rw.view = view;
    rwL.fresh();
    // Balance, role or sign-in may have changed elsewhere: ask the server again, then redraw
    loadAccount().then(() => rwL.redraw());
  }

  function rewardsPage() {
    const u = ACCT.user;
    const head = `
      <div class="page-head page-head--row">
        <div><h1>Rewards</h1><p class="muted">Hit your parlays, cash in your points: trade what you win from UFF parlays and picks for badges, titles, profile decorations and in-game cosmetics.</p></div>
        ${u && !u.isStaff ? `<div class="pm-account"><span class="pill pill-navy">${pmPts(u.balance)}</span></div>` : ""}
      </div>`;
    if (!SITE_ACCOUNTS) return `<div class="wrap">${head}${empty("Not available here", "Rewards are being tested and aren't on the live site yet.")}</div>`;
    if (ACCT.error) return `<div class="wrap">${head}${authUnavailable()}</div>`;
    return `
      <div class="wrap pm-page">
        ${head}
        <div class="pm-banner">Virtual points have no cash value. Rewards can't be bought with money, exchanged for money, transferred or resold.</div>
        <nav class="segmented pm-tabs" aria-label="Rewards">${[["", "Rewards"], ["mine", "My Redemptions"]].map(([k, l]) =>
          `<a href="#/rewards${k ? `/${k}` : ""}" class="${rw.view === k ? "active" : ""}">${l}</a>`).join("")}</nav>
        ${rw.msg ? `<div class="admin-flash">${esc(rw.msg)}</div>` : ""}
        ${rw.err && !rw.confirm ? `<p class="login-error pm-err" role="alert">${esc(rw.err)}</p>` : ""}
        ${rw.view === "mine" ? myRedemptions() : rewardsCatalog()}
        ${rw.confirm ? redeemModal() : ""}
      </div>`;
  }

  function rewardsCatalog() {
    const slot = rwL.load("catalog", "/api/rewards");
    if (!slot.data) return pmState(slot, "rewards");
    const d = slot.data, u = ACCT.user;
    const cards = d.rewards.map((r) => {
      const short = u && !u.isStaff ? r.cost - u.balance : 0;
      const avail = r.left === 0 ? "Out of stock" : r.perUserLimit && r.mine >= r.perUserLimit ? "Limit reached" : r.left == null ? "Available" : `${r.left} left`;
      const btn = u && u.isStaff ? `<span class="muted small">Staff accounts can't redeem.</span>`
        : !r.available ? `<button type="button" class="btn btn-ghost btn-sm" disabled>${avail}</button>`
        : u && short > 0 ? `<button type="button" class="btn btn-ghost btn-sm" disabled>Need ${short.toLocaleString("en-US")} more points</button>`
        : `<button type="button" class="btn btn-primary btn-sm" data-rw-redeem="${r.id}">Redeem${icon("arrowR", "sm")}</button>`;
      return `
        <div class="card rw-card">
          <div class="rw-top">${rewardArt(r)}<div class="rw-who"><b class="rw-name">${esc(r.name)}</b><span class="muted small">${esc(r.categoryLabel)}</span></div>${r.demo ? `<span class="pm-sample">Demo</span>` : ""}</div>
          ${r.description ? `<p class="rw-desc">${esc(r.description)}</p>` : ""}
          ${r.requirements ? `<p class="muted small"><b>Requirements:</b> ${esc(r.requirements)}</p>` : ""}
          <div class="rw-meta"><span class="rw-cost">${r.cost.toLocaleString("en-US")}<span>pts</span></span>
            <span class="muted small">${avail}${r.perUserLimit ? ` &middot; ${r.perUserLimit} per person` : ""}<br>${r.requiresApproval ? "Needs staff approval" : "No approval needed"}</span></div>
          ${btn}
        </div>`;
    }).join("");
    return `
      ${d.rewards.length ? `<div class="rw-grid">${cards}
        <div class="card rw-card rw-soon" aria-label="More rewards coming soon">
          <span class="rw-ico">${icon("star")}</span>
          <b class="rw-name">More coming soon</b>
          <p class="muted small">New rewards get added through the season. Keep hitting your parlays and stacking points.</p>
        </div></div>` : empty("No rewards yet", "UFF staff haven't set up any rewards yet. Check back later.")}
      <div class="card admin-card pm-rules"><div class="admin-subhead">How redeeming works</div><ul>${d.policy.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`;
  }

  function redeemModal() {
    const slot = rw.data.catalog;
    const r = slot && slot.data && slot.data.rewards.find((x) => x.id === rw.confirm.id);
    if (!r) return "";
    const u = ACCT.user;
    if (!u) return `<div class="pm-modal" role="dialog" aria-modal="true" aria-label="Sign in to redeem">${signInPrompt("Sign in to redeem rewards", "#/rewards", "Rewards use the virtual points saved to your account.")}</div>`;
    return `
      <div class="pm-modal" role="dialog" aria-modal="true" aria-labelledby="rwTitle">
        <div class="card pm-modal-card">
          <h2 id="rwTitle">Redeem this reward?</h2>
          <div class="rw-top">${rewardArt(r)}<div class="rw-who"><b class="rw-name">${esc(r.name)}</b><span class="muted small">${esc(r.categoryLabel)}</span></div></div>
          <ul class="pm-modal-facts">
            <li>Costs <b>${r.cost.toLocaleString("en-US")}</b> points: your balance goes from ${u.balance.toLocaleString("en-US")} to <b>${(u.balance - r.cost).toLocaleString("en-US")}</b>.</li>
            <li>${r.requiresApproval ? "UFF staff review it first. If they reject it, your points come back." : "No approval needed. Staff hand it out in game."}</li>
            <li>You can cancel while it's pending and get your points back.</li>
            <li>No cash value. It can't be transferred or resold.</li>
          </ul>
          ${rw.err ? `<p class="login-error" role="alert">${esc(rw.err)}</p>` : ""}
          <div class="admin-actions">
            <button type="button" class="btn btn-primary" data-rw="confirm" ${rw.busy ? "disabled" : ""}>${rw.busy ? "Sending&hellip;" : rw.err ? "Try again" : "Confirm"}</button>
            <button type="button" class="btn btn-ghost" data-rw="cancel">Cancel</button>
          </div>
        </div>
      </div>`;
  }

  function myRedemptions() {
    const u = ACCT.user;
    if (!ACCT.ready) return `<div class="card pm-state"><span class="pm-spin"></span>Loading&hellip;</div>`;
    if (!u) return signInPrompt("Sign in to see your redemptions", "#/rewards/mine");
    const slot = rwL.load("mine", "/api/rewards/mine");
    if (!slot.data) return pmState(slot, "your redemptions");
    const list = slot.data.redemptions;
    if (!list.length) return empty("No redemptions yet", `<a class="link-strong" href="#/rewards">Browse rewards</a>`);
    return `
      <div class="card admin-card"><div class="pm-rows">${list.map((r) => `
        <div class="pm-row rd-row">
          <span class="pm-row-main"><b>${esc(r.rewardName)}</b><span class="muted small">${r.cost.toLocaleString("en-US")} pts &middot; requested ${pmWhen(r.createdAt)}</span></span>
          <span class="pm-row-pick">${rdStatus(r.status)}<span class="muted small">${[r.decision && r.decision.note ? `Staff: ${esc(r.decision.note)}` : "",
            r.fulfillment ? `Fulfilled ${pmWhen(r.fulfillment.at)}${r.fulfillment.note ? `: ${esc(r.fulfillment.note)}` : ""}` : "",
            r.refund ? `Points returned${r.refund.note ? ` (${esc(r.refund.note)})` : ""}` : ""].filter(Boolean).join(" &middot; ")}</span></span>
          <span class="pm-row-state">${r.status === "pending" ? `<button type="button" class="btn btn-ghost btn-sm" data-rw-cancel="${r.id}">Cancel request</button>` : ""}</span>
        </div>`).join("")}</div></div>`;
  }

  document.addEventListener("click", async (e) => {
    const t = e.target.closest ? e.target.closest("[data-rw], [data-rw-redeem], [data-rw-cancel]") : null;
    if (!t) {
      if (rw.confirm && !rw.busy && e.target.classList && e.target.classList.contains("pm-modal") && location.hash.startsWith("#/rewards")) { rw.confirm = null; rw.err = ""; rwL.redraw(); }
      return;
    }
    if (!app.contains(t)) return;
    e.preventDefault();
    if (t.dataset.rwRedeem) {
      // One request id per attempt: pressing Confirm again after an error retries the same request
      rw.confirm = { id: Number(t.dataset.rwRedeem), key: newKey() };
      rw.msg = rw.err = "";
      rwL.redraw();
      const b = document.querySelector(".pm-modal .btn-primary");
      if (b) b.focus();
      return;
    }
    if (t.dataset.rw === "cancel") { rw.confirm = null; rw.err = ""; return rwL.redraw(); }
    if (t.dataset.rw === "confirm" && rw.confirm && !rw.busy) {
      rw.busy = true; rw.err = "";
      rwL.redraw();
      try {
        const out = await localApi("/api/rewards/redeem", { rewardId: rw.confirm.id, idempotencyKey: rw.confirm.key });
        const r = out.redemption;
        rw.msg = r.status === "pending" ? `Requested ${r.rewardName}. It's waiting for staff approval (see My Redemptions).` : `Redeemed ${r.rewardName}. Staff will hand it out (see My Redemptions).`;
        rw.confirm = null;
      } catch (err) {
        rw.err = err.message; // the dialog stays open, so trying again sends the same request id
      }
      rw.busy = false;
      rwL.fresh();
      await loadAccount();
      return rwL.redraw();
    }
    if (t.dataset.rwCancel) {
      if (!confirm("Cancel this request? Your points come back.")) return;
      try { await localApi(`/api/rewards/redemptions/${t.dataset.rwCancel}/cancel`, {}); rw.msg = "Request cancelled. Your points are back."; rw.err = ""; } catch (err) { rw.err = err.message; }
      rwL.fresh();
      await loadAccount();
      rwL.redraw();
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && rw.confirm && !rw.busy && location.hash.startsWith("#/rewards")) { rw.confirm = null; rw.err = ""; rwL.redraw(); } });

  // ---- UFF Admin ----
  // Challenges, users, credits, rewards, redemptions, permissions and the audit log. The server checks every request
  // (role, permission, and that admin tools are unlocked on this session); this page only shows what the role allows.

  const UA_TABS = [["overview", "Overview", "admin.view"], ["challenges", "Prediction Challenges", "challenges.manage_own"], ["users", "User Management", "users.view"],
    ["credits", "Credits Management", "credits.manage"], ["rewards", "Rewards Catalog", "rewards.manage"], ["redemptions", "Redemption Requests", "redemptions.review"],
    ["permissions", "Admin Permissions", "roles.manage"], ["audit", "Audit Logs", "audit.view"]];
  const PERM_LABEL = { "admin.view": "See the admin overview", "challenges.manage_own": "Build and run their own challenges", "challenges.manage_all": "Manage every challenge",
    "redemptions.review": "Approve, reject and fulfill reward requests", "redemptions.refund": "Refund reward requests", "markets.manage": "Create and settle markets",
    "users.view": "Look up accounts", "users.suspend": "Suspend and reactivate accounts", "credits.manage": "Adjust virtual points", "rewards.manage": "Edit the rewards catalog",
    "audit.view": "Read the audit log", "roles.manage": "Give and take away roles" };
  const LEDGER_LABEL = { grant: "Starting points", stake: "Pick (held)", payout: "Correct pick", refund: "Returned", reversal: "Taken back (dispute)", challenge_award: "Challenge award",
    admin_credit: "Admin: added", admin_debit: "Admin: removed", admin_set: "Admin: set balance", redeem: "Redeemed", redeem_refund: "Redemption refund" };
  const ua = { data: {}, tab: "overview", msg: "", err: "", busy: false, confirm: null, builder: null, reward: null, rdFilter: "pending",
    q: { users: "", credits: "", permissions: "" }, sel: { users: null, credits: null, permissions: null }, adjust: null, history: null,
    audit: { action: "", actor: "", before: null, stack: [] } };
  const uaL = sectionLoader(ua.data, "uff-admin", () => uffAdminPage());
  function uffAdminChanged() { uaL.fresh(); }
  const can_ = (p) => !!(ACCT.user && (ACCT.user.perms || []).includes(p));
  const UA_ICONS = { overview: "predict", challenges: "trend", users: "teams", credits: "stats", rewards: "awards", redemptions: "updates", permissions: "shield", audit: "records" };

  // One Admin tab row for both halves of Admin: the league's sections (they save to the live site, so they need the
  // league staff login) and, on this computer, UFF Predictions' sections (a site account with a staff/admin role).
  // active = "league:<tab>" or "uff:<tab>"
  function adminTabRow(active) {
    const session = getAdmin();
    const league = session && session.user ? ADMIN_TABS.filter(([k]) => tabAllowed(k)).map(([k, label, ic]) => [`#/admin/${k}`, label, ic, `league:${k}`]) : [];
    const uff = SITE_ACCOUNTS && ACCT.user && ACCT.user.isStaff
      ? UA_TABS.filter(([, , p]) => can_(p)).map(([k, label]) => [`#/uff-admin/${k}`, k === "overview" ? "Predictions Overview" : label, UA_ICONS[k], `uff:${k}`]) : [];
    const link = ([href, label, ic, key]) => `<a href="${href}" class="admin-tab ${key === active ? "active" : ""}" ${key === active ? 'aria-current="page"' : ""}>${icon(ic, "sm")}${label}</a>`;
    return `
      <nav class="admin-tabs" aria-label="Admin sections">
        ${league.map(link).join("")}
        ${!league.length && uff.length ? `<a href="#/admin" class="admin-tab">${icon("shield", "sm")}League tools (log in)</a>` : ""}
        ${uff.length ? `<span class="admin-tabs-group">UFF Predictions</span>${uff.map(link).join("")}` : ""}
      </nav>`;
  }

  function uaRoute(parts) {
    const tab = UA_TABS.some(([k]) => k === parts[1]) ? parts[1] : "overview";
    if (tab !== ua.tab) { ua.msg = ua.err = ""; ua.confirm = null; }
    ua.tab = tab;
    uaL.fresh();
    // A role or an unlock can change (or run out) while the page is open: always ask the server again
    loadAccount().then(() => uaL.redraw());
  }

  function uffAdminPage() {
    const u = ACCT.user;
    const head = `
      <div class="page-head page-head--row">
        <div><h1>Admin</h1><p class="muted">League tools and UFF Predictions in one place. The server checks every action and records it in the audit log.</p></div>
        ${u && u.isStaff ? `<div class="pm-account"><span class="pill">${esc(u.username)} &middot; ${ROLE_NAMES[u.role]}</span></div>` : ""}
      </div>`;
    if (!SITE_ACCOUNTS) return `<div class="wrap"><div class="page-head"><h1>Admin</h1><p class="muted">Authorized UFF staff only</p></div><section class="card" style="padding:24px"><h2>League administration</h2><p>Sign in with Discord to open the secure staff dashboard.</p><a class="btn btn-primary" href="https://uff.badermousq.workers.dev/admin">Sign in with Discord</a></section></div>`;
    if (ACCT.error) return `<div class="wrap">${head}${authUnavailable()}</div>`;
    if (!ACCT.ready) return `<div class="wrap">${head}<div class="card pm-state"><span class="pm-spin"></span>Loading&hellip;</div></div>`;
    if (!u) return `<div class="wrap">${head}${signInPrompt("Sign in to open Admin", "#/uff-admin", "Only accounts with a staff or admin role can use it.")}</div>`;
    if (!u.isStaff) return `<div class="wrap">${head}${empty("No admin access", "Your account doesn't have a staff or admin role. A Super Admin can give one on Admin Permissions.")}</div>`;
    const tabs = UA_TABS.filter(([, , p]) => can_(p));
    if (!tabs.some(([k]) => k === ua.tab)) ua.tab = "overview";
    const body = { overview: uaOverview, challenges: uaChallenges, users: uaUsers, credits: uaCredits, rewards: uaRewards,
      redemptions: uaRedemptions, permissions: uaPermissions, audit: uaAudit }[ua.tab]();
    return `
      <div class="wrap pm-page ua-page">
        ${head}
        ${adminTabRow(`uff:${ua.tab}`)}
        ${ua.msg ? `<div class="admin-flash" role="status">${esc(ua.msg)}</div>` : ""}
        ${ua.err && !ua.confirm ? `<p class="login-error pm-err" role="alert">${esc(ua.err)}</p>` : ""}
        ${body}
        ${ua.confirm ? uaConfirmModal() : ""}
      </div>`;
  }

  // One confirm dialog for every sensitive change: what will happen, an optional reason, then the server call
  function uaConfirmModal() {
    const c = ua.confirm;
    return `
      <div class="pm-modal" role="dialog" aria-modal="true" aria-labelledby="uaConfirmTitle">
        <div class="card pm-modal-card">
          <h2 id="uaConfirmTitle">${esc(c.title)}</h2>
          ${c.body}
          ${c.reason ? `<label class="field">${esc(c.reason)}<input id="uaReason" maxlength="300" ${c.reasonOptional ? "" : "required"} autocomplete="off"></label>` : ""}
          ${ua.err ? `<p class="login-error" role="alert">${esc(ua.err)}</p>` : ""}
          <div class="admin-actions">
            <button type="button" class="btn ${c.danger ? "btn-ghost pm-danger" : "btn-primary"}" data-ua="confirm-yes" ${ua.busy ? "disabled" : ""}>${ua.busy ? "Working&hellip;" : esc(c.label || "Confirm")}</button>
            <button type="button" class="btn btn-ghost" data-ua="confirm-no" ${ua.busy ? "disabled" : ""}>Cancel</button>
          </div>
        </div>
      </div>`;
  }
  const uaAsk = (c) => {
    ua.err = "";
    ua.confirm = c;
    uaL.redraw();
    const el = document.getElementById("uaReason") || document.querySelector("[data-ua='confirm-yes']");
    if (el) el.focus();
  };

  // Runs a server call; on success the section reloads and the message shows
  async function uaRun(work, ok) {
    ua.busy = true; ua.err = "";
    uaL.redraw();
    try {
      const out = await work();
      ua.msg = typeof ok === "function" ? ok(out) : ok;
      ua.confirm = null;
      uaL.fresh();
      return out;
    } catch (err) {
      ua.err = err.message;
      return null;
    } finally {
      ua.busy = false;
      uaL.redraw();
    }
  }

  function uaOverview() {
    const slot = uaL.load("overview", "/api/admin/overview");
    if (!slot.data) return pmState(slot, "the overview");
    const d = slot.data, c = d.challenges, r = d.redemptions;
    const chip = (label, num, sub = "") => `<div class="card stat-chip"><span class="eyebrow">${label}</span><span class="num">${num}</span>${sub ? `<span class="muted small">${sub}</span>` : ""}</div>`;
    return `
      <div class="stat-chips pm-chips">
        ${chip("Accounts", d.users.total, `${d.users.staff} with a role &middot; ${d.users.suspended} suspended`)}
        ${chip("Live challenges", c.published || 0, `${c.draft || 0} drafts &middot; ${c.settled || 0} settled`)}
        ${chip("Requests to review", r.pending || 0, `${r.approved || 0} approved, waiting to be fulfilled`)}
        ${chip("Rewards on offer", d.rewards.enabled, `${d.rewards.total} in the catalog`)}
        ${d.points ? chip("Points held by players", d.points.held.toLocaleString("en-US"), d.points.mismatches
          ? `<b class="ua-bad">${d.points.mismatches} balance(s) don't match the ledger</b>` : `Ledger check: every balance matches (${d.points.ledgerRows} rows)`) : ""}
      </div>
      <div class="pm-cols">
        <div class="card admin-card"><div class="admin-subhead">Your access<span class="muted small">${esc(d.you.roleLabel)}</span></div>
          <ul class="ua-perms">${d.you.perms.map((p) => `<li>${esc(PERM_LABEL[p] || p)}</li>`).join("")}</ul>
          </div>
        <div class="card admin-card"><div class="admin-subhead">Shortcuts</div><div class="ua-links">
          ${can_("markets.manage") ? `<a class="btn btn-ghost btn-sm" href="#/uff-predictions/manage">Markets (UFF Predictions &rarr; Manage)</a>` : ""}
          ${can_("challenges.manage_own") ? `<button type="button" class="btn btn-ghost btn-sm" data-ua="new-challenge">New challenge</button>` : ""}
          ${can_("redemptions.review") ? `<a class="btn btn-ghost btn-sm" href="#/uff-admin/redemptions">Review requests (${r.pending || 0})</a>` : ""}
          ${can_("credits.manage") ? `<a class="btn btn-ghost btn-sm" href="#/uff-admin/credits">Adjust credits</a>` : ""}
          <a class="btn btn-ghost btn-sm" href="#/rewards">Rewards page</a>
        </div></div>
      </div>`;
  }

  /* -- Prediction Challenges -- */

  function uaChallenges() {
    if (ua.builder) return uaBuilder();
    const slot = uaL.load("challenges", "/api/admin/challenges");
    if (!slot.data) return pmState(slot, "challenges");
    const list = slot.data.challenges;
    const actions = (c) => !c.canManage ? `<a class="btn btn-ghost btn-sm" href="#/uff-predictions/c/${c.id}">View</a>` : [
      c.storedStatus === "draft" ? `<button type="button" class="btn btn-ghost btn-sm" data-ua-ch="edit" data-id="${c.id}">Edit</button><button type="button" class="btn btn-primary btn-sm" data-ua-ch="publish" data-id="${c.id}">Publish</button>` : "",
      c.status === "open" ? `<button type="button" class="btn btn-ghost btn-sm" data-ua-ch="extend" data-id="${c.id}">Extend deadline</button>` : "",
      c.storedStatus === "published" ? `<button type="button" class="btn btn-ghost btn-sm" data-ua-ch="settle" data-id="${c.id}">Settle</button>` : "",
      ["draft", "published"].includes(c.storedStatus) ? `<button type="button" class="btn btn-ghost btn-sm pm-danger" data-ua-ch="cancel" data-id="${c.id}">Cancel</button>` : "",
      c.storedStatus !== "draft" ? `<a class="btn btn-ghost btn-sm" href="#/uff-predictions/c/${c.id}">View</a>` : ""].join("");
    return `
      <div class="admin-actions ua-bar"><button type="button" class="btn btn-primary btn-sm" data-ua="new-challenge">New challenge</button></div>
      <div class="card admin-card">${list.length ? `<div class="ua-table-wrap"><table class="pm-log ua-table">
        <thead><tr><th>#</th><th>Challenge</th><th>Status</th><th class="pm-n">Legs</th><th class="pm-n">Entries</th><th>Deadline</th><th><span class="sr-hide">Actions</span></th></tr></thead>
        <tbody>${list.map((c) => `<tr>
          <td>${c.id}</td>
          <td><b>${esc(c.title)}</b>${c.sample ? ` <span class="pm-sample">Sample</span>` : ""}<div class="muted small">by ${esc(c.owner)} &middot; up to ${c.maxAward} pts</div></td>
          <td>${chStatus(c)}</td><td class="pm-n">${c.legCount}</td><td class="pm-n">${c.entries}</td><td class="small">${pmWhen(c.entryDeadline)}</td>
          <td class="ua-row-actions">${actions(c)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted small">No challenges yet.</p>`}
      </div>`;
  }

  function uaBuilder() {
    const b = ua.builder;
    const slot = uaL.load("legopts", "/api/admin/challenges/leg-options");
    if (!slot.data) return pmState(slot, "open markets");
    const markets = slot.data.markets;
    const byId = new Map(markets.map((m) => [m.id, m]));
    const label = (id) => (byId.get(id) ? byId.get(id).label : `Market #${id} (no longer taking picks)`);
    const firstClose = b.legs.map((id) => byId.get(id)).filter(Boolean).reduce((min, m) => Math.min(min, m.closesAt), Infinity);
    const per = Number(b.per) || 0, bonus = Number(b.bonus) || 0;
    const max = b.legs.length * per + (b.legs.length >= 2 ? bonus : 0);
    const legRow = (id, i) => {
      const m = byId.get(id);
      return `
        <li class="ua-leg">
          <span class="ch-leg-num">${i + 1}</span>
          <span class="ua-leg-main"><b>${esc(label(id))}</b><span class="muted small">${m ? `${m.kind === "game_winner" ? "Game Winner" : "Player Over/Under"} &middot; Game ${esc(m.gameId)} &middot; picks close ${pmWhen(m.closesAt)}` : ""}</span></span>
          <span class="ua-leg-btns">
            <button type="button" class="btn btn-ghost btn-sm" data-ua-leg="up" data-i="${i}" ${i ? "" : "disabled"} aria-label="Move leg ${i + 1} up">&uarr;</button>
            <button type="button" class="btn btn-ghost btn-sm" data-ua-leg="down" data-i="${i}" ${i < b.legs.length - 1 ? "" : "disabled"} aria-label="Move leg ${i + 1} down">&darr;</button>
            <button type="button" class="btn btn-ghost btn-sm pm-danger" data-ua-leg="remove" data-i="${i}">Remove</button>
          </span>
        </li>`;
    };
    return `
      <div class="admin-actions ua-bar"><button type="button" class="btn btn-ghost btn-sm" data-ua="close-builder">&larr; All challenges</button></div>
      <div class="pm-cols ua-builder">
        <form class="card admin-card" id="uaChallengeForm" novalidate>
          <div class="admin-subhead">${b.id ? `Edit draft #${b.id}` : "New challenge"}</div>
          <label class="field">Title<input name="title" maxlength="80" required value="${esc(b.title)}" data-ua-b></label>
          <label class="field">Description<textarea class="admin-textarea" name="description" rows="2" maxlength="600" data-ua-b>${esc(b.description)}</textarea></label>
          <div class="pm-fields">
            <label class="field">Entry deadline<input type="datetime-local" name="deadline" required value="${esc(b.deadline)}" data-ua-b></label>
            <label class="field">Points per correct leg<input type="number" name="per" min="0" max="1000" step="1" value="${esc(b.per)}" data-ua-b></label>
            <label class="field">Perfect-entry bonus<input type="number" name="bonus" min="0" max="5000" step="1" value="${esc(b.bonus)}" data-ua-b></label>
          </div>
          ${firstClose !== Infinity ? `<p class="muted small">Every leg has to stay open until the deadline: set it no later than ${pmWhen(firstClose)}.</p>` : ""}
          <div class="admin-subhead admin-subhead--small">Legs (${b.legs.length})</div>
          ${b.legs.length ? `<ol class="ua-legs">${b.legs.map(legRow).join("")}</ol>` : `<p class="muted small">Add at least two legs. Each leg is an existing market.</p>`}
          <label class="field">Add a leg<select class="select" id="uaAddLeg">
            <option value="">Pick an open market</option>
            ${markets.filter((m) => !b.legs.includes(m.id)).map((m) => `<option value="${m.id}">${m.sample ? "[SAMPLE] " : ""}#${m.id} ${esc(m.label)} (picks close ${esc(pmWhen(m.closesAt))})</option>`).join("")}
          </select></label>
          ${markets.length ? "" : `<p class="muted small">No markets are taking picks. Make some on <a class="link-strong" href="#/uff-predictions/manage">UFF Predictions &rarr; Manage</a> first.</p>`}
          <div class="admin-actions">
            <button class="btn btn-ghost btn-sm" ${ua.busy ? "disabled" : ""}>${b.id ? "Save draft" : "Create draft"}</button>
            ${b.id ? `<button type="button" class="btn btn-primary btn-sm" data-ua-ch="publish" data-id="${b.id}">Publish</button>` : ""}
          </div>
        </form>
        <div class="card admin-card ua-preview">
          <div class="admin-subhead">Preview<span class="muted small">what players see</span></div>
          <h3 class="ch-h">${esc(b.title || "Untitled challenge")}</h3>
          ${b.description ? `<p class="muted small">${esc(b.description)}</p>` : ""}
          <p class="small">Deadline: ${b.deadline ? pmWhen(new Date(b.deadline).getTime()) : "not set"}<br>Up to <b>${max}</b> pts (${per} per correct leg${bonus ? ` + ${bonus} for a perfect entry` : ""})</p>
          <ol class="ua-preview-legs">${b.legs.map((id) => `<li>${esc(label(id))}</li>`).join("")}</ol>
          <p class="muted small">Free to enter. Nothing is ever taken from anyone's points.</p>
        </div>
      </div>`;
  }

  /* -- Accounts: search shared by User Management, Credits and Permissions -- */

  const uaSearch = (scope) => `
    <form class="ua-search" data-ua-search="${scope}" role="search">
      <label class="search">${icon("search")}<input id="uaQ-${scope}" name="q" placeholder="Type a UFF username" value="${esc(ua.q[scope])}" autocomplete="off" aria-label="Search usernames" maxlength="20"></label>
      <button class="btn btn-ghost btn-sm">Search</button>
    </form>`;
  function uaResults(scope) {
    if (!ua.q[scope]) return "";
    const slot = uaL.load(`search:${ua.q[scope]}`, `/api/admin/users?q=${encodeURIComponent(ua.q[scope])}`);
    if (!slot.data) return pmState(slot, "accounts");
    const list = slot.data.users;
    if (!list.length) return `<p class="muted small">No usernames start with &ldquo;${esc(ua.q[scope])}&rdquo;.</p>`;
    return `<div class="ua-results">${list.map((u) => `
      <button type="button" class="ua-result ${ua.sel[scope] === u.accountId ? "active" : ""}" data-ua-pick="${scope}" data-id="${u.accountId}">
        <b>${esc(u.username)}</b><span class="muted small">${ROLE_NAMES[u.role]} &middot; ${u.status} &middot; ${u.balance.toLocaleString("en-US")} pts</span>
      </button>`).join("")}</div>`;
  }
  const uaPerson = (scope) => (ua.sel[scope] ? uaL.load(`user:${ua.sel[scope]}`, `/api/admin/users/${ua.sel[scope]}`) : null);
  const facts = (u) => `
    <dl class="acct-facts">
      <div><dt>Username</dt><dd>${esc(u.username)}</dd></div>
      <div><dt>Account ID</dt><dd><code>${esc(u.accountId)}</code></dd></div>
      <div><dt>Role</dt><dd>${ROLE_NAMES[u.role]}${u.roleGrantedAt ? ` &middot; since ${pmWhen(u.roleGrantedAt)}${u.roleGrantedBy ? ` by ${esc(u.roleGrantedBy)}` : " (local setup)"}` : ""}</dd></div>
      <div><dt>Status</dt><dd>${u.status === "active" ? "Active" : "<b class='ua-bad'>Suspended</b>"}</dd></div>
      <div><dt>Virtual points</dt><dd>${u.balance.toLocaleString("en-US")}</dd></div>
      <div><dt>Member since</dt><dd>${pmWhen(u.createdAt)}${u.lastSignInAt ? ` &middot; last sign-in ${pmWhen(u.lastSignInAt)}` : ""}</dd></div>
    </dl>`;

  function uaUsers() {
    const slot = uaPerson("users");
    let detail = "";
    if (slot && !slot.data) detail = pmState(slot, "the account");
    else if (slot) {
      const d = slot.data, u = d.user;
      detail = `
        <div class="card admin-card">
          <div class="admin-subhead">${esc(u.username)}<span class="muted small">${d.picks.n} picks &middot; ${d.picks.won}-${d.picks.lost}</span></div>
          ${facts(u)}
          <div class="admin-actions">
            ${can_("users.suspend") ? (u.status === "active" ? `<button type="button" class="btn btn-ghost btn-sm pm-danger" data-ua-status="suspended">Suspend account</button>` : `<button type="button" class="btn btn-ghost btn-sm" data-ua-status="active">Reactivate account</button>`) : ""}
            ${can_("credits.manage") ? `<button type="button" class="btn btn-ghost btn-sm" data-ua-go="credits">Credits</button>` : ""}
            ${can_("roles.manage") ? `<button type="button" class="btn btn-ghost btn-sm" data-ua-go="permissions">Role</button>` : ""}
          </div>
          <p class="muted small">Accounts aren't deleted (their history stays for the audit log); suspend one instead. Suspending signs them out and stops sign-ins, picks and redemptions.</p>
        </div>`;
    }
    return `<div class="card admin-card"><div class="admin-subhead">Find an account</div>${uaSearch("users")}${uaResults("users")}</div>${detail}`;
  }

  /* -- Credits Management -- */

  function uaCredits() {
    const slot = uaPerson("credits");
    let detail = "";
    if (slot && !slot.data) detail = pmState(slot, "the account");
    else if (slot) {
      const d = slot.data, u = d.user;
      if (!ua.adjust || ua.adjust.accountId !== u.accountId) ua.adjust = { accountId: u.accountId, type: "add", amount: "", reasonCode: "", note: "", key: newKey() };
      const a = ua.adjust;
      const reasons = uaL.load("reasons", "/api/admin/credit-reasons");
      const ledgerRows = (rows) => rows.map((r) => `<tr><td class="small">${pmWhen(r.at)}</td><td>${esc(LEDGER_LABEL[r.kind] || r.kind)}</td>
        <td class="pm-n ${r.delta < 0 ? "ua-neg" : "ua-pos"}">${r.delta > 0 ? "+" : ""}${r.delta.toLocaleString("en-US")}</td><td class="pm-n">${r.after.toLocaleString("en-US")}</td>
        <td class="small">${esc(r.actor || "")}</td><td class="small ua-note">${esc(r.note || "")}</td></tr>`).join("");
      const hist = ua.history && ua.history.accountId === u.accountId ? ua.history : null;
      detail = `
        <div class="pm-cols">
          <div class="card admin-card">
            <div class="admin-subhead">${esc(u.username)}<span class="ua-balance">${u.balance.toLocaleString("en-US")} pts</span></div>
            ${facts(u)}
            <div class="admin-subhead admin-subhead--small">Recent challenge results</div>
            ${d.challenges.length ? `<ul class="ua-mini">${d.challenges.map((c) => `<li><a class="link" href="#/uff-predictions/c/${c.challengeId}">${esc(c.title)}</a> &middot; ${c.result === "scored" ? `${c.correct}-${c.wrong}, +${c.award} pts` : esc(c.result)}</li>`).join("")}</ul>` : `<p class="muted small">None.</p>`}
            <div class="admin-subhead admin-subhead--small">Pending reward requests</div>
            ${d.redemptions.length ? `<ul class="ua-mini">${d.redemptions.map((r) => `<li>${esc(r.rewardName)} &middot; ${r.cost} pts &middot; ${esc(RD_LABEL[r.status])}</li>`).join("")}</ul>` : `<p class="muted small">None.</p>`}
          </div>
          <form class="card admin-card" id="uaAdjustForm" novalidate>
            <div class="admin-subhead">Adjust credits</div>
            <div class="segmented ua-types" role="radiogroup" aria-label="Adjustment type">${[["add", "Add"], ["remove", "Remove"], ["set", "Set balance"]].map(([k, l]) =>
              `<label class="${a.type === k ? "active" : ""}"><input type="radio" name="type" value="${k}" ${a.type === k ? "checked" : ""} data-ua-a>${l}</label>`).join("")}</div>
            <label class="field">${a.type === "set" ? "New balance" : "Points"}<input type="number" name="amount" min="${a.type === "set" ? 0 : 1}" step="1" required value="${esc(a.amount)}" data-ua-a></label>
            <label class="field">Reason<select class="select" name="reasonCode" required data-ua-a><option value="">Pick a reason</option>${reasons.data ? Object.entries(reasons.data.reasons).map(([k, l]) =>
              `<option value="${k}" ${a.reasonCode === k ? "selected" : ""}>${esc(l)}</option>`).join("") : ""}</select></label>
            <label class="field">Details<input name="note" maxlength="300" required placeholder="e.g. Week 3 watch party winner" value="${esc(a.note)}" data-ua-a></label>
            <div class="admin-actions"><button class="btn btn-primary btn-sm" ${ua.busy ? "disabled" : ""}>Review change</button></div>
            <p class="muted small">Virtual points only: no cash value, can't be transferred. Every change is a permanent ledger entry with your name and the reason.</p>
          </form>
        </div>
        <div class="card table-card">
          <div class="table-title">Transaction history<span class="muted small">${esc(u.username)}</span></div>
          <div class="ua-table-wrap"><table class="pm-log ua-table"><thead><tr><th>When</th><th>Type</th><th class="pm-n">Change</th><th class="pm-n">Balance</th><th>By</th><th>Reason</th></tr></thead>
          <tbody>${ledgerRows(hist ? hist.rows : d.ledger)}</tbody></table></div>
          <div class="admin-actions ua-pad">${hist ? (hist.next ? `<button type="button" class="btn btn-ghost btn-sm" data-ua="more-history">Older</button>` : `<span class="muted small">That's everything.</span>`)
            : `<button type="button" class="btn btn-ghost btn-sm" data-ua="full-history">Full history</button>`}</div>
        </div>`;
    }
    return `<div class="card admin-card"><div class="admin-subhead">Find an account</div>${uaSearch("credits")}${uaResults("credits")}</div>${detail}`;
  }

  /* -- Rewards Catalog -- */

  function uaRewards() {
    const slot = uaL.load("rewards", "/api/admin/rewards");
    if (!slot.data) return pmState(slot, "rewards");
    const d = slot.data;
    if (ua.reward) {
      const r = ua.reward;
      return `
        <div class="admin-actions ua-bar"><button type="button" class="btn btn-ghost btn-sm" data-ua="close-reward">&larr; All rewards</button></div>
        <form class="card admin-card" id="uaRewardForm" novalidate>
          <div class="admin-subhead">${r.id ? `Edit reward #${r.id}` : "New reward"}</div>
          <div class="pm-fields">
            <label class="field pm-grow">Name<input name="name" maxlength="60" required value="${esc(r.name)}" data-ua-r></label>
            <label class="field">Category<select class="select" name="category" data-ua-r>${Object.entries(d.categories).map(([k, l]) => `<option value="${k}" ${r.category === k ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></label>
            <label class="field">Icon<select class="select" name="icon" data-ua-r>${d.icons.map((k) => `<option ${r.icon === k ? "selected" : ""}>${k}</option>`).join("")}</select></label>
          </div>
          <label class="field">Description<textarea class="admin-textarea" name="description" rows="2" maxlength="500" data-ua-r>${esc(r.description)}</textarea></label>
          <label class="field">Requirements (optional)<input name="requirements" maxlength="300" value="${esc(r.requirements)}" data-ua-r></label>
          <label class="field">Picture (optional: gfx/... or logos/... on this site, or an https:// image)<input name="image" maxlength="300" value="${esc(r.image)}" data-ua-r></label>
          <div class="pm-fields">
            <label class="field">Cost (points)<input type="number" name="cost" min="1" step="1" required value="${esc(r.cost)}" data-ua-r></label>
            <label class="field">Stock (blank = no limit)<input type="number" name="inventory" min="0" step="1" value="${esc(r.inventory)}" data-ua-r></label>
            <label class="field">Per person (blank = no limit)<input type="number" name="perUserLimit" min="1" step="1" value="${esc(r.perUserLimit)}" data-ua-r></label>
          </div>
          <label class="ua-check"><input type="checkbox" name="requiresApproval" ${r.requiresApproval ? "checked" : ""} data-ua-r> Staff approve each request first</label>
          <label class="ua-check"><input type="checkbox" name="enabled" ${r.enabled ? "checked" : ""} data-ua-r> On offer (shown on the Rewards page)</label>
          <div class="admin-actions"><button class="btn btn-primary btn-sm" ${ua.busy ? "disabled" : ""}>${r.id ? "Save reward" : "Create reward"}</button></div>
          <p class="muted small">Only rewards UFF staff actually intend to give. No cash, gift cards or anything with money value.</p>
        </form>`;
    }
    return `
      <div class="admin-actions ua-bar"><button type="button" class="btn btn-primary btn-sm" data-ua="new-reward">New reward</button></div>
      <div class="card admin-card">${d.rewards.length ? `<div class="ua-table-wrap"><table class="pm-log ua-table">
        <thead><tr><th>Reward</th><th>Category</th><th class="pm-n">Cost</th><th class="pm-n">Stock</th><th>Approval</th><th>On offer</th><th></th></tr></thead>
        <tbody>${d.rewards.map((r) => `<tr>
          <td><b>${esc(r.name)}</b>${r.demo ? ` <span class="pm-sample">Demo</span>` : ""}</td><td>${esc(r.categoryLabel)}</td>
          <td class="pm-n">${r.cost.toLocaleString("en-US")}</td><td class="pm-n">${r.inventory == null ? "&infin;" : `${r.left} / ${r.inventory}`}</td>
          <td>${r.requiresApproval ? "Needed" : "Not needed"}</td><td>${r.enabled ? "Yes" : "<span class='muted'>No</span>"}</td>
          <td class="ua-row-actions"><button type="button" class="btn btn-ghost btn-sm" data-ua-reward="${r.id}">Edit</button></td></tr>`).join("")}</tbody>
      </table></div>` : `<p class="muted small">No rewards yet.</p>`}</div>`;
  }

  /* -- Redemption Requests -- */

  function uaRedemptions() {
    const slot = uaL.load(`redemptions:${ua.rdFilter}`, `/api/admin/redemptions?status=${encodeURIComponent(ua.rdFilter)}`);
    const filters = `<div class="filter-row">${[["pending", "Pending"], ["approved", "Approved"], ["fulfilled", "Fulfilled"], ["rejected", "Rejected"], ["refunded", "Refunded"], ["cancelled", "Cancelled"], ["", "All"]].map(([k, l]) =>
      `<button type="button" class="filter ${ua.rdFilter === k ? "active" : ""}" data-ua-rdf="${k}">${l}</button>`).join("")}</div>`;
    if (!slot.data) return filters + pmState(slot, "requests");
    const list = slot.data.redemptions;
    const btn = (r, action, label, cls = "btn-ghost") => `<button type="button" class="btn ${cls} btn-sm" data-ua-rd="${action}" data-id="${r.id}">${label}</button>`;
    return `${filters}
      <div class="card admin-card">${list.length ? `<div class="pm-rows">${list.map((r) => `
        <div class="pm-row rd-row ua-rd">
          <span class="pm-row-main"><b>${esc(r.rewardName)}</b><span class="muted small">${esc(r.user.username || "?")} &middot; ${r.cost.toLocaleString("en-US")} pts &middot; ${pmWhen(r.createdAt)}</span>
            ${r.decision ? `<span class="muted small">${esc(r.decision.by || "")}: ${esc(r.decision.note || "(no note)")}</span>` : ""}
            ${r.fulfillment ? `<span class="muted small">Fulfilled by ${esc(r.fulfillment.by || "")}${r.fulfillment.note ? `: ${esc(r.fulfillment.note)}` : ""}</span>` : ""}
            ${r.refund ? `<span class="muted small">Refund: ${esc(r.refund.note || "")}</span>` : ""}</span>
          <span class="pm-row-pick">${rdStatus(r.status)}</span>
          <span class="pm-row-state ua-row-actions">
            ${r.status === "pending" ? btn(r, "approve", "Approve", "btn-primary") : ""}
            ${["pending", "approved"].includes(r.status) ? btn(r, "reject", "Reject") : ""}
            ${r.status === "approved" ? btn(r, "fulfill", "Mark fulfilled", "btn-primary") : ""}
            ${can_("redemptions.refund") && ["approved", "fulfilled"].includes(r.status) ? btn(r, "refund", "Refund") : ""}
          </span>
        </div>`).join("")}</div>` : `<p class="muted small">No ${esc(ua.rdFilter || "")} requests.</p>`}</div>`;
  }

  /* -- Admin Permissions (Super Admin) -- */

  function uaPermissions() {
    const staff = uaL.load("staff", "/api/admin/staff");
    const slot = uaPerson("permissions");
    let detail = "";
    if (slot && !slot.data) detail = pmState(slot, "the account");
    else if (slot) {
      const u = slot.data.user;
      const self = ACCT.user && u.username.toLowerCase() === ACCT.user.username.toLowerCase();
      detail = `
        <form class="card admin-card" id="uaRoleForm" novalidate>
          <div class="admin-subhead">${esc(u.username)}<span class="muted small">${ROLE_NAMES[u.role]}</span></div>
          ${facts(u)}
          ${self ? `<p class="muted small">You can't change your own role. Another Super Admin has to.</p>`
            : !u.verified ? `<p class="muted small">This account hasn't been made and signed into through the site, so it can't be given a role.</p>`
            : `<div class="pm-fields"><label class="field">New role<select class="select" name="role">${Object.entries(ROLE_NAMES).map(([k, l]) => `<option value="${k}" ${u.role === k ? "selected" : ""}>${l}</option>`).join("")}</select></label></div>
              <div class="admin-actions"><button class="btn btn-primary btn-sm" ${ua.busy ? "disabled" : ""}>Review change</button></div>
              <p class="muted small">Staff: run their own challenges and review reward requests. Admin: also markets, users, credits, rewards and the audit log. Super Admin: also roles.
              It takes effect as soon as you confirm; they just sign in as usual.</p>`}
        </form>`;
    }
    return `
      <div class="card table-card">
        <div class="table-title">Accounts with a role</div>
        ${staff.data ? `<div class="ua-table-wrap"><table class="pm-log ua-table"><thead><tr><th>Username</th><th>Role</th><th>Since</th><th>Given by</th><th></th></tr></thead><tbody>
          ${staff.data.staff.map((u) => `<tr><td><b>${esc(u.username)}</b></td><td>${ROLE_NAMES[u.role]}</td><td class="small">${u.roleGrantedAt ? pmWhen(u.roleGrantedAt) : ""}</td>
            <td class="small">${esc(u.roleGrantedBy || "local setup")}</td>
            <td class="ua-row-actions"><button type="button" class="btn btn-ghost btn-sm" data-ua-pick="permissions" data-id="${u.accountId}">Change</button></td></tr>`).join("")}
        </tbody></table></div>` : pmState(staff, "staff")}
      </div>
      <div class="card admin-card"><div class="admin-subhead">Give or change a role</div>${uaSearch("permissions")}${uaResults("permissions")}</div>
      ${detail}`;
  }

  /* -- Audit Logs -- */

  const AUDIT_GROUPS = [["", "Everything"], ["role.", "Roles"], ["credits.", "Credits"], ["challenge.", "Challenges"], ["reward.", "Rewards catalog"],
    ["redemption.", "Redemptions"], ["market.", "Markets"], ["user.", "Account status"]];
  function auditSummary(d) {
    const parts = [];
    if (d.username) parts.push(esc(d.username));
    if (d.before && d.after) {
      Object.keys(d.after).forEach((k) => {
        const b = d.before[k], a = d.after[k];
        if (JSON.stringify(b) !== JSON.stringify(a)) parts.push(`${esc(k)}: ${esc(typeof b === "object" ? JSON.stringify(b) : b)} &rarr; <b>${esc(typeof a === "object" ? JSON.stringify(a) : a)}</b>`);
      });
    }
    ["reason", "note", "reward", "pointsAwarded", "refunded", "delta"].forEach((k) => { if (d[k] != null && d[k] !== "") parts.push(`${k}: ${esc(d[k])}`); });
    return parts.join(" &middot; ");
  }
  function uaAudit() {
    const f = ua.audit;
    const qs = new URLSearchParams({ action: f.action, actor: f.actor, ...(f.before ? { before: f.before } : {}) });
    const slot = uaL.load(`audit:${qs}`, `/api/admin/audit?${qs}`);
    const form = `
      <form class="pm-fields ua-audit-form" id="uaAuditForm">
        <label class="field">Kind<select class="select" name="action">${AUDIT_GROUPS.map(([k, l]) => `<option value="${k}" ${f.action === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label class="field">By (username)<input name="actor" maxlength="20" value="${esc(f.actor)}" autocomplete="off"></label>
        <span class="admin-actions"><button class="btn btn-ghost btn-sm">Filter</button></span>
      </form>`;
    if (!slot.data) return form + pmState(slot, "the audit log");
    const rows = slot.data.rows;
    return `${form}
      <div class="card admin-card">${rows.length ? `<div class="pm-audit ua-audit">${rows.map((r) => `
        <div class="activity-row"><span class="activity-text"><b>${esc(r.action)}</b> by ${esc(r.by)}${r.targetType ? ` <span class="muted small">on ${esc(r.targetType)} ${esc(r.targetId || "")}</span>` : ""}<br><span class="muted small">${auditSummary(r.detail)}</span></span>
        <span class="activity-time">${pmWhen(r.at)}</span></div>`).join("")}</div>` : `<p class="muted small">Nothing here.</p>`}
        <div class="admin-actions ua-pad">
          ${f.stack.length ? `<button type="button" class="btn btn-ghost btn-sm" data-ua="audit-newer">Newer</button>` : ""}
          ${slot.data.nextBefore ? `<button type="button" class="btn btn-ghost btn-sm" data-ua="audit-older" data-before="${slot.data.nextBefore}">Older</button>` : ""}
        </div>
        <p class="muted small">The audit log can't be edited or deleted. PINs, passwords and sessions are never written to it.</p>
      </div>`;
  }

  /* -- UFF Admin events -- */

  const toInput = (ms) => { const d = new Date(ms - new Date(ms).getTimezoneOffset() * 6e4); return d.toISOString().slice(0, 16); };
  const blankBuilder = () => ({ id: null, title: "", description: "", deadline: "", per: 25, bonus: 100, legs: [] });
  const blankReward = () => ({ id: null, name: "", category: "badge", icon: "star", description: "", requirements: "", image: "", cost: 500, inventory: "", perUserLimit: "", requiresApproval: true, enabled: false });

  document.addEventListener("input", (e) => {
    const el = e.target;
    if (!el.matches) return;
    if (el.matches("[data-ua-b]") && ua.builder) ua.builder[el.name] = el.value;
    if (el.matches("[data-ua-a]") && ua.adjust && el.type !== "radio") ua.adjust[el.name] = el.value;
    if (el.matches("[data-ua-r]") && ua.reward) ua.reward[el.name] = el.type === "checkbox" ? el.checked : el.value;
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (!el.matches) return;
    if (el.id === "uaAddLeg" && el.value && ua.builder) { ua.builder.legs.push(Number(el.value)); return uaL.redraw(); }
    if (el.matches("[data-ua-b]") && ua.builder) { ua.builder[el.name] = el.value; return uaL.redraw(); }
    if (el.matches("[data-ua-a]") && ua.adjust) { ua.adjust[el.name] = el.value; if (el.name === "type") uaL.redraw(); return; }
    if (el.matches("[data-ua-r]") && ua.reward) ua.reward[el.name] = el.type === "checkbox" ? el.checked : el.value;
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && ua.confirm && !ua.busy && location.hash.startsWith("#/uff-admin")) { ua.confirm = null; ua.err = ""; uaL.redraw(); } });

  document.addEventListener("click", async (e) => {
    const t = e.target.closest ? e.target.closest("[data-ua], [data-ua-ch], [data-ua-leg], [data-ua-pick], [data-ua-rd], [data-ua-rdf], [data-ua-reward], [data-ua-status], [data-ua-go]") : null;
    if (!t) {
      if (ua.confirm && !ua.busy && e.target.classList && e.target.classList.contains("pm-modal") && location.hash.startsWith("#/uff-admin")) { ua.confirm = null; ua.err = ""; uaL.redraw(); }
      return;
    }
    if (!app.contains(t)) return;
    const d = t.dataset;
    if (d.ua === "confirm-no") { ua.confirm = null; ua.err = ""; return uaL.redraw(); }
    if (d.ua === "confirm-yes" && ua.confirm && !ua.busy) {
      const reasonEl = document.getElementById("uaReason");
      const reason = reasonEl ? reasonEl.value.trim() : "";
      if (ua.confirm.reason && !ua.confirm.reasonOptional && reason.length < 3) { ua.err = "Write a reason first (at least 3 characters)."; return uaL.redraw(); }
      return ua.confirm.run(reason);
    }
    if (d.ua === "new-challenge") { location.hash = "#/uff-admin/challenges"; ua.builder = blankBuilder(); return uaL.redraw(); }
    if (d.ua === "close-builder") { ua.builder = null; return uaL.redraw(); }
    if (d.ua === "new-reward") { ua.reward = blankReward(); return uaL.redraw(); }
    if (d.ua === "close-reward") { ua.reward = null; return uaL.redraw(); }
    if (d.ua === "full-history" || d.ua === "more-history") {
      const id = ua.sel.credits;
      const before = d.ua === "more-history" && ua.history ? ua.history.next : null;
      try {
        const page = await localApi(`/api/admin/users/${id}/ledger${before ? `?before=${before}` : ""}`);
        ua.history = { accountId: id, rows: [...(before && ua.history ? ua.history.rows : []), ...page.rows], next: page.nextBefore };
      } catch (err) { ua.err = err.message; }
      return uaL.redraw();
    }
    if (d.ua === "audit-older") { ua.audit.stack.push(ua.audit.before); ua.audit.before = Number(d.before); return uaL.redraw(); }
    if (d.ua === "audit-newer") { ua.audit.before = ua.audit.stack.pop() || null; return uaL.redraw(); }
    if (d.uaLeg && ua.builder) {
      const i = Number(d.i), legs = ua.builder.legs;
      if (d.uaLeg === "remove") legs.splice(i, 1);
      if (d.uaLeg === "up" && i > 0) [legs[i - 1], legs[i]] = [legs[i], legs[i - 1]];
      if (d.uaLeg === "down" && i < legs.length - 1) [legs[i + 1], legs[i]] = [legs[i], legs[i + 1]];
      return uaL.redraw();
    }
    if (d.uaPick) {
      ua.sel[d.uaPick] = d.id;
      ua.history = null;
      ua.msg = ua.err = "";
      return uaL.redraw();
    }
    if (d.uaGo) { ua.sel[d.uaGo] = ua.sel.users; ua.q[d.uaGo] = ua.q.users; location.hash = `#/uff-admin/${d.uaGo}`; return; }
    if (d.uaRdf !== undefined) { ua.rdFilter = d.uaRdf; return uaL.redraw(); }
    if (d.uaReward) {
      const r = ua.data.rewards.data.rewards.find((x) => x.id === Number(d.uaReward));
      ua.reward = { id: r.id, name: r.name, category: r.category, icon: r.icon, description: r.description, requirements: r.requirements, image: r.image || "",
        cost: r.cost, inventory: r.inventory ?? "", perUserLimit: r.perUserLimit ?? "", requiresApproval: r.requiresApproval, enabled: r.enabled };
      return uaL.redraw();
    }
    if (d.uaStatus) {
      const u = ua.data[`user:${ua.sel.users}`].data.user;
      const suspend = d.uaStatus === "suspended";
      return uaAsk({ title: suspend ? `Suspend ${u.username}?` : `Reactivate ${u.username}?`, danger: suspend, label: suspend ? "Suspend" : "Reactivate",
        body: `<p>${suspend ? "They'll be signed out everywhere and can't sign in, make picks or redeem rewards until reactivated." : "They'll be able to sign in again."}</p>`,
        reason: "Reason (goes in the audit log)",
        run: (reason) => uaRun(() => localApi("/api/admin/users/status", { accountId: u.accountId, username: u.username, status: d.uaStatus, reason }),
          `${u.username} is ${suspend ? "suspended" : "active again"}.`) });
    }
    if (d.uaCh) {
      const id = Number(d.id);
      const list = ua.data.challenges && ua.data.challenges.data ? ua.data.challenges.data.challenges : [];
      const c = list.find((x) => x.id === id) || (ua.builder && ua.builder.id === id ? { id, title: ua.builder.title } : { id, title: `#${id}` });
      if (d.uaCh === "edit") {
        ua.builder = { id: c.id, title: c.title, description: c.description || "", deadline: toInput(c.entryDeadline), per: c.pointsPerLeg, bonus: c.perfectBonus, legs: [...c.legs] };
        return uaL.redraw();
      }
      if (d.uaCh === "publish") {
        return uaAsk({ title: `Publish "${c.title}"?`, label: "Publish",
          body: `<p>Players can enter as soon as it's published. A published challenge can't be edited, only cancelled.</p>`,
          run: () => uaRun(() => localApi(`/api/admin/challenges/${id}`, { action: "publish" }), () => { ua.builder = null; return `"${c.title}" is live.`; }) });
      }
      if (d.uaCh === "extend") {
        return uaAsk({ title: `Extend "${c.title}"?`, label: "Extend deadline",
          body: `<p>Now: ${pmWhen(c.entryDeadline)}. Entries stay as they are; players get longer to enter or change answers. Every leg's market has to stay open until the new deadline.</p>
            <label class="field">New deadline<input type="datetime-local" id="uaExtendTo" value="${toInput(c.entryDeadline + 86400000)}" required></label>`,
          run: () => {
            const v = (document.getElementById("uaExtendTo") || {}).value;
            return uaRun(() => localApi(`/api/admin/challenges/${id}`, { action: "extend", entryDeadline: v ? new Date(v).getTime() : null }),
              (o) => `"${c.title}" now closes ${pmWhen(o.entryDeadline)}.`);
          } });
      }
      if (d.uaCh === "cancel") {
        return uaAsk({ title: `Cancel "${c.title}"?`, danger: true, label: "Cancel challenge", reason: "Why (players see this)",
          body: `<p>Every entry ends void. No points are given or taken (entries were free).</p>`,
          run: (note) => uaRun(() => localApi(`/api/admin/challenges/${id}`, { action: "cancel", note }), `"${c.title}" is cancelled.`) });
      }
      if (d.uaCh === "settle") {
        let p;
        try { p = await localApi(`/api/admin/challenges/${id}/settle-preview`); } catch (err) { ua.err = err.message; return uaL.redraw(); }
        if (!p.deadlinePassed) { ua.err = "Entries are still open. Settle after the deadline."; return uaL.redraw(); }
        if (!p.ready) { ua.err = `Waiting on market${p.waitingOn.length > 1 ? "s" : ""} ${p.waitingOn.map((m) => `#${m}`).join(", ")} to settle first.`; return uaL.redraw(); }
        return uaAsk({ title: `Settle "${c.title}"?`, label: "Settle and award points",
          body: `<p>Scores ${plural(p.entries, "entry", "entries")} from each leg's official result and adds the published points. This happens once; settling again does nothing.</p>`,
          run: () => uaRun(() => localApi(`/api/admin/challenges/${id}`, { action: "settle" }), (o) => o.already ? "That challenge was already settled." : `Settled: ${plural(o.entries, "entry", "entries")}, ${o.pointsAwarded} points awarded.`) });
      }
    }
    if (d.uaRd) {
      const id = Number(d.id), a = d.uaRd;
      const r = ua.data[`redemptions:${ua.rdFilter}`].data.redemptions.find((x) => x.id === id);
      const who = `${r.user.username}'s ${r.rewardName}`;
      const conf = {
        approve: { title: `Approve ${who}?`, label: "Approve", reason: "Note (optional)", reasonOptional: true, body: `<p>Next, hand it out and mark it fulfilled.</p>` },
        reject: { title: `Reject ${who}?`, label: "Reject and return points", danger: true, reason: "Why (they see this)", body: `<p>Their ${r.cost.toLocaleString("en-US")} points come back.</p>` },
        fulfill: { title: `Mark ${who} fulfilled?`, label: "Mark fulfilled", reason: "Fulfillment note (optional)", reasonOptional: true, body: `<p>Only once it's actually been given in game.</p>` },
        refund: { title: `Refund ${who}?`, label: "Refund points", danger: true, reason: "Why", body: `<p>Their ${r.cost.toLocaleString("en-US")} points come back and the request is marked refunded.</p>` }
      }[a];
      return uaAsk({ ...conf, run: (note) => uaRun(() => localApi(`/api/admin/redemptions/${id}`, { action: a, note }),
        (o) => (o.already ? "Nothing changed: that was already done." : `${RD_LABEL[o.redemption.status]}: ${who}.`)) });
    }
  });

  document.addEventListener("submit", async (e) => {
    const f = e.target;
    if (f.dataset && f.dataset.uaSearch) {
      e.preventDefault();
      const scope = f.dataset.uaSearch;
      ua.q[scope] = (f.querySelector("input[name=q]").value || "").trim();
      ua.sel[scope] = null;
      ua.msg = ua.err = "";
      return uaL.redraw();
    }
    if (!["uaChallengeForm", "uaAdjustForm", "uaRewardForm", "uaRoleForm", "uaAuditForm"].includes(f.id)) return;
    e.preventDefault();
    if (f.id === "uaAuditForm") {
      ua.audit = { action: f.querySelector("[name=action]").value, actor: f.querySelector("[name=actor]").value.trim(), before: null, stack: [] };
      return uaL.redraw();
    }
    if (f.id === "uaChallengeForm") {
      const b = ua.builder;
      const body = { title: b.title, description: b.description, entryDeadline: b.deadline ? new Date(b.deadline).getTime() : null,
        pointsPerLeg: Number(b.per), perfectBonus: Number(b.bonus), legs: b.legs };
      const out = await uaRun(() => (b.id ? localApi(`/api/admin/challenges/${b.id}`, { action: "update", challenge: body }) : localApi("/api/admin/challenges", body)),
        () => (b.id ? "Draft saved." : "Draft created. Publish it when it's ready."));
      if (out && !b.id) ua.builder.id = out.id;
      return uaL.redraw();
    }
    if (f.id === "uaRewardForm") {
      const r = ua.reward;
      const body = { name: r.name, category: r.category, icon: r.icon, description: r.description, requirements: r.requirements, image: r.image,
        cost: Number(r.cost), inventory: r.inventory === "" ? null : Number(r.inventory), perUserLimit: r.perUserLimit === "" ? null : Number(r.perUserLimit),
        requiresApproval: !!r.requiresApproval, enabled: !!r.enabled };
      const out = await uaRun(() => (r.id ? localApi(`/api/admin/rewards/${r.id}`, body) : localApi("/api/admin/rewards", body)), r.id ? "Reward saved." : "Reward created.");
      if (out) ua.reward = null;
      return uaL.redraw();
    }
    if (f.id === "uaAdjustForm") {
      const a = ua.adjust;
      const u = ua.data[`user:${ua.sel.credits}`].data.user;
      const n = Number(a.amount);
      if (a.amount === "" || !Number.isInteger(n) || n < 0 || (a.type !== "set" && n === 0)) { ua.err = "Enter a whole number of points."; return uaL.redraw(); }
      if (!a.reasonCode || String(a.note).trim().length < 5) { ua.err = "Pick a reason and describe it (at least 5 characters)."; return uaL.redraw(); }
      const after = a.type === "add" ? u.balance + n : a.type === "remove" ? u.balance - n : n;
      return uaAsk({ title: a.type === "set" ? `Set ${u.username}'s balance to ${n.toLocaleString("en-US")}?` : `${a.type === "add" ? "Add" : "Remove"} ${n.toLocaleString("en-US")} points ${a.type === "add" ? "to" : "from"} ${u.username}?`,
        danger: a.type !== "add", label: "Apply change",
        body: `<ul class="pm-modal-facts"><li>Account: <b>${esc(u.username)}</b> <code>${esc(u.accountId)}</code></li>
          <li>Balance: ${u.balance.toLocaleString("en-US")} &rarr; <b>${after.toLocaleString("en-US")}</b></li>
          <li>Reason: ${esc(a.note)}</li><li>This is permanent: a ledger entry with your name.</li></ul>`,
        run: () => uaRun(() => localApi("/api/admin/credits", { accountId: u.accountId, username: u.username, type: a.type, amount: n, target: n,
          reasonCode: a.reasonCode, note: a.note, confirmSet: a.type === "set", idempotencyKey: a.key }),
          (o) => { ua.adjust = null; ua.history = null; return o.repeated ? "That change was already made (nothing applied twice)." : `Done: ${u.username} now has ${o.tx.after.toLocaleString("en-US")} points.`; }) });
    }
    if (f.id === "uaRoleForm") {
      const u = ua.data[`user:${ua.sel.permissions}`].data.user;
      const role = f.querySelector("[name=role]").value;
      if (role === u.role) { ua.err = `${u.username} is already ${ROLE_NAMES[role]}.`; return uaL.redraw(); }
      return uaAsk({ title: `Make ${u.username} ${ROLE_NAMES[role]}?`, danger: role === "super_admin", label: "Change role", reason: "Why (goes in the audit log)",
        body: `<ul class="pm-modal-facts"><li>${ROLE_NAMES[u.role]} &rarr; <b>${ROLE_NAMES[role]}</b></li>
          ${role === "super_admin" ? "<li>Super Admins can give and take away every role, including yours.</li>" : ""}
          <li>Less access takes effect right away.</li></ul>`,
        run: (reason) => uaRun(() => localApi("/api/admin/roles", { accountId: u.accountId, username: u.username, role, reason }),
          (o) => `${u.username} is now ${ROLE_NAMES[o.user.role]}.`) });
    }
  });

  // ---- Past United Flag Bowls ----

  const roman = (n) => [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].reduce((out, [v, s]) => { while (n >= v) { out += s; n -= v; } return out; }, "");

  const VERIFIED_BOWL_HISTORY = {
  "1": {
    "champion": "Saskatoon Stampede",
    "runnerUp": "Columbus Colts",
    "scoreA": 66,
    "scoreB": 64
  },
  "2": {
    "champion": "Laredo Longhorns",
    "runnerUp": "Savannah Raiders",
    "scoreA": 48,
    "scoreB": 34
  },
  "3": {
    "champion": "Seattle Skyclaws",
    "runnerUp": "Shiroishi Samurai",
    "scoreA": 30,
    "scoreB": 16
  },
  "4": {
    "champion": "New York Dragons",
    "runnerUp": "Virginia Venom",
    "scoreA": 54,
    "scoreB": 42
  },
  "5": {
    "champion": "Virginia Venom",
    "runnerUp": "Columbus Colts",
    "scoreA": 42,
    "scoreB": 20
  },
  "6": {
    "champion": "Sinaloa Red Devils",
    "runnerUp": "Salem Snowhawks",
    "scoreA": 44,
    "scoreB": 6
  },
  "7": {
    "champion": "Baltimore Bluejays",
    "runnerUp": "San Jose Scarecrows",
    "scoreA": 36,
    "scoreB": 0
  }
};

  // Every bowl: the built-in history with Admin -> Bowl History edits on top (an edit wins), plus bowls added there.
  // Keys are the season ("7"), or the season and a letter for another bowl that season ("7b").
  const bowlSeason = (key) => parseInt(key, 10);
  function bowlEntries() {
    const saved = SAVED.bowls || {};
    const keys = [...new Set([...Object.keys(VERIFIED_BOWL_HISTORY), ...Object.keys(saved)])].filter((k) => /^\d{1,2}[a-z]?$/.test(k));
    return keys.map((key) => ({ key, s: bowlSeason(key), ...(VERIFIED_BOWL_HISTORY[key] || {}), ...(saved[key] || {}), builtIn: !!VERIFIED_BOWL_HISTORY[key] }))
      .sort((a, b) => b.s - a.s || a.key.localeCompare(b.key));
  }
  const bowlName = (b) => b.name || `United Flag Bowl ${roman(b.s)}`;
  const bowlLogo = (b) => b.logo || (LEAGUE.bowlLogos || {})[b.key] || "";
  function bowlsPage() {
    const rows = bowlEntries().filter((b) => !b.hide && (b.champion || b.runnerUp));
    // This season's bowl comes from the playoff bracket until it's typed in
    if (!rows.some((b) => b.s === LEAGUE.season && b.champion) && bracketFinal()) {
      const hid = (SAVED.bowls || {})[String(LEAGUE.season)];
      if (!(hid && hid.hide)) rows.unshift({ key: String(LEAGUE.season), s: LEAGUE.season, ...bracketFinal(), fromBracket: true });
    }
    return `
      <div class="wrap">
        <div class="page-head">
          <h1 class="title-icon">${icon("bowl")}Past Champions</h1>
          <p class="muted">Every United Flag Bowl champion.</p><div class="bowl-summary"><div><span>CHAMPIONSHIP HISTORY</span><strong>${rows.length} United Flag Bowls</strong></div><div><span>REIGNING CHAMPION</span><strong>${esc(rows[0]?.champion || "TBD")}</strong></div><a href="#/playoff">Season ${roman(LEAGUE.season)} playoffs →</a></div>
        </div>
        ${rows.length ? `<div class="bowl-list">${rows.map((b) => `
          <div class="card bowl-card">
            <div class="bowl-head"><span class="bowl-name">${esc(bowlName(b))}</span><span class="pill">Season ${b.s}</span></div>
            <div class="bowl-body">
              <div class="bowl-side bowl-side--win"><span class="eyebrow">Champion</span>${teamChip(b.champion, "lg")}</div>
              <div class="bowl-mid">
                ${bowlLogo(b) ? `<img class="bowl-logo" src="${esc(bowlLogo(b))}${/^https?:/.test(bowlLogo(b)) ? "" : `?v=${LEAGUE.logoVersion || ""}`}" alt="${esc(bowlName(b))} logo" loading="lazy">` : ""}
                <div class="bowl-score">${b.scoreA || b.scoreB ? `${esc(b.scoreA)}<span class="muted">&ndash;</span>${esc(b.scoreB)}` : `<span class="muted">def.</span>`}</div>
              </div>
              <div class="bowl-side"><span class="eyebrow">Runner-up</span>${teamChip(b.runnerUp, "lg")}</div>
            </div>
          </div>`).join("")}</div>`
          : empty("No bowls recorded yet", "United Flag Bowl results will show up here.")}
      </div>`;
  }

  // ---- Admin: live streams, playoff editor, bowl history, activity log ----

  function streamsAdminSection() {
    const list = SAVED.streams || [];
    return `
      <section>
        <div class="section-head section-head--left"><h2>Live Streams</h2></div>
        <form class="card admin-card" id="streamForm" autocomplete="off">
          <p class="muted small admin-note">Add a YouTube or Twitch link and it plays at the top of the home page. Twitch channel (twitch.tv/name), YouTube video or stream (watch?v=... or youtu.be/...), or a YouTube /channel/UC... link. Pick the game to also put a <strong>Watch live</strong> button next to its box score that plays the stream right in the game card. When the broadcast ends, <strong>End &mdash; keep on game</strong> takes it off the home page but leaves it on the game card as the replay (best with a past-broadcast link like twitch.tv/videos/...; a channel link only shows the channel). <strong>Remove</strong> deletes it.</p>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Title</span><input name="title" maxlength="80" placeholder="Week 3 · Jazz vs Samurai" required></label>
            <label class="field admin-grow"><span>YouTube or Twitch link</span><input name="url" placeholder="https://www.twitch.tv/..." required></label>
          </div>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Game (optional)</span>${gamePicker()}</label>
            <button class="btn btn-primary" type="submit">Add live stream</button>
          </div>
          <div class="admin-subhead admin-subhead--small">On the home page now (${list.length})</div>
          ${list.length ? list.map((s) => `
            <div class="list-row">
              <div><strong>${esc(s.title)}</strong><div class="muted small">${[s.gameId && gameLabel(s.gameId), esc(s.url)].filter(Boolean).join(" &middot; ")}</div></div>
              <span class="stream-actions">
                ${s.gameId ? `<button type="button" class="btn btn-primary btn-sm" data-del-stream="${esc(s.id)}" data-keep title="Off the home page; stays on the game card as its replay">End &mdash; keep on game</button>` : ""}
                <button type="button" class="btn btn-ghost btn-sm" data-del-stream="${esc(s.id)}">Remove</button>
              </span>
            </div>`).join("") : `<p class="muted small">No live streams added.</p>`}
        </form>
      </section>`;
  }

  // ---- Admin: series deadlines ----
  // Date and time in Eastern for a date-time picker ("2026-11-02T23:59")
  const etLocal = (iso) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: DL_TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
    return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
  };
  // Every series: the ones with a deadline, plus the schedule's series (or weeks, when it has none) that have none yet
  function deadlineRows() {
    const rows = new Map(((SAVED.deadlines || {}).series || []).map((s) => [s.series, s]));
    LEAGUE.schedule.forEach((w) => {
      const n = w.series || w.week;
      const row = rows.get(n);
      if (!row) rows.set(n, { series: n, weeks: [w.week], deadline: null, edited: false, bot: null });
      else if (!row.deadline && !row.weeks.includes(w.week)) row.weeks.push(w.week);
    });
    return [...rows.values()].sort((a, b) => a.series - b.series);
  }
  const weeksText = (weeks) => (weeks.length > 1 && weeks[weeks.length - 1] - weeks[0] === weeks.length - 1
    ? `Weeks ${weeks[0]}-${weeks[weeks.length - 1]}` : `Week${weeks.length > 1 ? "s" : ""} ${weeks.join(", ")}`);

  function deadlinesAdminSection() {
    const dl = SAVED.deadlines || {};
    const rows = deadlineRows();
    return `
      <section>
        <div class="section-head section-head--left"><h2>Series Deadlines</h2></div>
        <form class="card admin-card" id="dlRecalc" autocomplete="off">
          <p class="muted small admin-note">Every game in a series has to be played by its deadline. The Discord bot sends them; a date changed here wins over the bot's (Discord shows it too) until you press <strong>Reset to bot's date</strong>. All times are Eastern. <strong>Recalculate all</strong> sets every series from a start date: Series 1 = start + the days between, Series 2 = start + twice that, and so on, at 11:59 PM.</p>
          <div class="admin-fields">
            <label class="field"><span>Start date</span><input type="date" name="start" value="${esc(dl.start || "")}" required></label>
            <label class="field"><span>Days between</span><input type="number" name="days" min="1" max="60" value="${esc(dl.days || 10)}" required></label>
            <button class="btn btn-primary" type="submit">Recalculate all</button>
          </div>
        </form>
        <div class="card admin-card dl-admin">
          ${rows.length ? rows.map((s) => `
            <form class="dl-row" data-series="${s.series}" data-weeks="${s.weeks.join(",")}" autocomplete="off">
              <div class="dl-row-name">
                <strong>Series ${s.series}</strong> <span class="muted small">${weeksText(s.weeks)}</span>
                ${s.edited ? `<span class="pill dl-edited">Edited on site</span>` : ""}
                <div class="muted small">${s.deadline ? `${fmtDeadline(s.deadline)} &middot; ${deadlineInfo(s).when}` : "No deadline yet"}${s.edited ? ` &middot; Bot's date: ${s.bot ? fmtDeadline(s.bot) : "none"}` : ""}</div>
              </div>
              <span class="dl-row-actions">
                <input type="datetime-local" name="local" value="${s.deadline ? etLocal(s.deadline) : ""}" aria-label="Series ${s.series} deadline (Eastern)" required>
                <button class="btn btn-primary btn-sm" type="submit">Save</button>
                ${s.edited ? `<button type="button" class="btn btn-ghost btn-sm" data-dl-reset="${s.series}">${s.bot ? "Reset to bot's date" : "Clear"}</button>` : ""}
              </span>
            </form>`).join("") : `<p class="muted small">No schedule yet. Deadlines show up here once the bot sends the schedule.</p>`}
        </div>
      </section>`;
  }

  // ---- Admin: primetime games ----
  function primetimeAdminSection() {
    const pt = SAVED.primetime || {};
    const set = pt.settings || { perSeries: 1, topSeeds: 6 };
    const seeds = (g) => g.teams.map((n, i) => `${g.seeds[i] ? `<span class="pt-seed">#${g.seeds[i]}</span>` : ""}${esc(shortName(n))}`).join(` <span class="muted">vs</span> `);
    return `
      <section>
        <div class="section-head section-head--left"><h2>Primetime Games</h2></div>
        <form class="card admin-card" id="ptSettings" autocomplete="off">
          <p class="muted small admin-note">Each series' primetime games are its games between two top seeds, best matchup first (seeds come from the standings). They get a gold card with a &#11088; badge on the Schedule and Scores pages, a strip at the top of the series and a card on the home page; Discord reads them too. Starring or unstarring a game here wins over the automatic pick. A series that has started, or is within 48 hours of its first game time, keeps its automatic pick.</p>
          ${pt.seeded === false ? `<p class="muted small admin-note"><strong>No game is final yet</strong>, so there are no seeds and nothing is picked automatically. Star games by hand until the first scores are in.</p>` : ""}
          <div class="admin-fields">
            <label class="field"><span>Primetime games per series</span><input type="number" name="perSeries" min="0" max="3" value="${esc(set.perSeries)}" required></label>
            <label class="field"><span>Top seeds</span><input type="number" name="topSeeds" min="2" max="32" value="${esc(set.topSeeds)}" required></label>
            <button class="btn btn-primary" type="submit">Save settings</button>
          </div>
        </form>
        ${(pt.series || []).length ? pt.series.map((s) => `
          <div class="card admin-card pt-admin">
            <div class="pt-admin-head">
              <div><strong>Series ${s.series}</strong> <span class="muted small">${weeksText(s.weeks)}</span>
                ${s.locked ? `<span class="pill pt-pill" title="Started, or within 48 hours of its first game: the automatic pick stays">Locked</span>` : ""}</div>
              ${s.all.some((g) => g.manual !== null) ? `<button type="button" class="btn btn-ghost btn-sm" data-pt-reset="${s.series}">Reset to automatic</button>` : ""}
            </div>
            ${s.all.map((g) => `
              <div class="pt-row ${g.primetime ? "on" : ""}">
                <button type="button" class="pt-star" data-pt-star="${esc(g.id)}" data-on="${g.primetime ? "" : "1"}" aria-pressed="${g.primetime}" title="${g.primetime ? "Unstar: not primetime" : "Star: make it primetime"}">${g.primetime ? "&#9733;" : "&#9734;"}</button>
                <div class="pt-row-game">
                  <span class="pt-row-id">${esc(g.id)}</span> ${seeds(g)}
                  ${g.final ? `<span class="muted small">Final</span>` : ""}
                  ${g.manual !== null ? `<span class="pill pt-pill">Set by admin</span>` : g.auto ? `<span class="pill pt-pill pt-pill--auto">Automatic</span>` : ""}
                </div>
                ${g.primetime ? `
                  <form class="pt-label-form" data-id="${esc(g.id)}" autocomplete="off">
                    <input type="text" name="label" maxlength="24" placeholder="Primetime" value="${esc(g.label || "")}" aria-label="${esc(g.id)} label">
                    <button class="btn btn-ghost btn-sm" type="submit">Save label</button>
                  </form>` : ""}
              </div>`).join("")}
          </div>`).join("") : `<div class="card admin-card"><p class="muted small">No schedule yet. Games show up here once the bot sends the schedule.</p></div>`}
      </section>`;
  }

  // ---- Admin: schedule ----
  // Posts schedule weeks the way the Discord bot does (each week sent replaces that week), plus optional primetime
  // picks. The box starts with schedule-draft.json from the site when there is one.
  let schedDraft = null; // the text in the box; null until schedule-draft.json has been looked for
  function scheduleAdminSection() {
    if (schedDraft === null) {
      schedDraft = "";
      fetch(`schedule-draft.json?nc=${Date.now()}`).then((r) => (r.ok ? r.text() : "")).catch(() => "")
        .then((text) => { if (text && !schedDraft) { schedDraft = text; if (adminTab === "schedule") renderKeepScroll(); } });
    }
    let parsed = null, problem = "";
    try { parsed = schedDraft.trim() ? JSON.parse(schedDraft) : null; } catch (e) { problem = "That isn't valid JSON."; }
    const weeks = (parsed && parsed.schedule && parsed.schedule.weeks) || [];
    const picks = (parsed && parsed.primetime) || {};
    const team = (n) => { const t = TEAMS.find((x) => [x.name, x.code].includes(n)); return esc(shortName(t ? t.name : n)); };
    if (parsed && !weeks.length) problem = "There are no weeks in it.";
    // No two teams play each other twice (posted weeks this doesn't replace count too), and SF never plays OLY
    if (weeks.length && !problem) {
      const full = (n) => { const t = TEAMS.find((x) => [x.name, x.code].includes(n)); return t ? t.name : n; };
      const posting = new Set(weeks.map((w) => w.week));
      const seen = new Map(), bad = [];
      for (const w of [...(SAVED.schedule || []).filter((x) => !posting.has(x.week)), ...weeks]) {
        for (const g of w.games || []) {
          const k = (g.teams || []).map(full).sort().join("|");
          if (k === [full("SF"), full("OLY")].sort().join("|")) bad.push(`${team("SF")} vs ${team("OLY")} (week ${w.week}) isn't allowed`);
          if (seen.has(k)) bad.push(`${(g.teams || []).map(team).join(" vs ")} play twice (weeks ${seen.get(k)} and ${w.week})`);
          else seen.set(k, w.week);
        }
      }
      if (bad.length) problem = `Fix these first: ${bad.join("; ")}.`;
    }
    return `
      <section>
        <div class="section-head section-head--left"><h2>Schedule</h2></div>
        <form class="card admin-card" id="schedPost" autocomplete="off">
          <p class="muted small admin-note">Each week here replaces that week on the site (other weeks stay). A game id that becomes a different matchup loses its score, stream and VOD link. With primetime picks, each series posted has exactly those games starred, with those labels.</p>
          <label class="field"><span>Schedule (JSON)</span><textarea name="json" id="schedJson" rows="10" spellcheck="false">${esc(schedDraft)}</textarea></label>
          ${problem ? `<p class="admin-error">${problem}</p>` : ""}
          <div class="admin-actions"><button class="btn btn-primary" type="submit" ${weeks.length && !problem ? "" : "disabled"}>Post ${weeks.length} week${weeks.length === 1 ? "" : "s"}</button></div>
        </form>
        ${weeks.map((w) => `
          <div class="card admin-card pt-admin">
            <div class="pt-admin-head"><div><strong>Week ${esc(w.week)}</strong> <span class="muted small">Series ${esc(w.series || w.week)}</span></div></div>
            ${(w.games || []).map((g) => `
              <div class="pt-row ${picks[g.id] ? "on" : ""}">
                <span class="pt-star" aria-hidden="true">${picks[g.id] ? "&#9733;" : ""}</span>
                <div class="pt-row-game"><span class="pt-row-id">${esc(g.id)}</span> ${(g.teams || []).map(team).join(` <span class="muted">vs</span> `)}
                  ${picks[g.id] ? `<span class="pill pt-pill">${esc(picks[g.id])}</span>` : ""}</div>
              </div>`).join("")}
          </div>`).join("")}
      </section>`;
  }

  // ---- Admin: teams ----

  let teamEditKey = null; // the team being edited (its original name), or "+new"
  let teamLogoDraft = null;
  const teamPlaces = () => LEAGUE.conferences.flatMap((c) => c.divisions.map((d) => [c.name, d.name]));

  function teamsAdminSection() {
    const edits = SAVED.teams || {};
    const isNew = teamEditKey === "+new";
    const t = isNew ? null : TEAMS.find((x) => x.key === teamEditKey);
    const logo = teamLogoDraft != null ? teamLogoDraft : t ? t.logo || "" : "";
    const place = t ? `${t.conference}||${t.division}` : "";
    return `
      <section>
        <div class="section-head section-head--left"><h2>Teams</h2></div>
        <div class="team-admin">
          <div class="card admin-card team-admin-list">
            <button type="button" class="btn btn-primary team-new" id="teamNew">+ New team</button>
            ${LEAGUE.conferences.map((c) => `
              <div class="admin-subhead admin-subhead--small">${esc(c.name)}</div>
              ${TEAMS.filter((x) => x.conference === c.name).map((x) => `
                <button type="button" class="team-pick ${x.key === teamEditKey ? "active" : ""}" data-team-pick="${esc(x.key)}">
                  ${teamLogo(x)}<span>${esc(x.name)}</span>${x.key in edits ? `<span class="pill">Edited</span>` : ""}
                </button>`).join("")}`).join("")}
          </div>
          <div class="card admin-card">
            ${t || isNew ? `
              <form id="teamForm" autocomplete="off">
                <div class="admin-subhead">${isNew ? "New team" : esc(t.name)}</div>
                ${t ? `<p class="muted small admin-note">Record ${t.w}-${t.l} &middot; PF ${t.pf} &middot; PA ${t.pa}. Records come from game results automatically.</p>` : ""}
                <div class="team-logo-edit">
                  ${logo ? `<img src="${esc(logo)}" alt="">` : `<span class="po-logo-empty">?</span>`}
                  <label class="btn btn-ghost btn-sm">Upload logo<input type="file" id="teamLogoFile" accept="image/*" hidden></label>
                </div>
                <div class="admin-fields">
                  <label class="field admin-grow"><span>Team name</span><input name="name" value="${esc(t ? t.name : "")}" maxlength="60" required></label>
                  <label class="field"><span>Short code</span><input name="code" value="${esc(t ? t.code || "" : "")}" maxlength="5" placeholder="KCJ"></label>
                  <label class="field admin-grow"><span>Head coach</span><input name="coach" value="${esc(t ? t.coach || "" : "")}" maxlength="40" list="playerNames"></label>
                  <label class="field"><span>Main color</span><input type="color" name="color" class="color-input" value="${esc(t && t.color ? t.color : "#1f2547")}"></label>
                  <label class="field"><span>Secondary color</span><input type="color" name="color2" class="color-input" value="${esc(t && t.color2 ? t.color2 : "#ffffff")}"></label>
                  <label class="field admin-grow"><span>Conference &middot; Division</span>
                    <select name="place" class="select" required>
                      ${teamPlaces().map(([c, d]) => `<option value="${esc(`${c}||${d}`)}" ${`${c}||${d}` === place ? "selected" : ""}>${esc(c)} &middot; ${esc(d)}</option>`).join("")}
                    </select>
                  </label>
                </div>
                <datalist id="playerNames">${knownPlayers().map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
                <div class="admin-actions">
                  <button class="btn btn-primary" type="submit">Save team</button>
                  ${t && t.key in edits ? `<button type="button" class="btn btn-ghost" id="teamReset">${t.key.startsWith("+") ? "Remove team" : "Undo my changes"}</button>` : ""}
                </div>
                <p class="muted small">Renaming a team keeps its transactions, games and playoff spots.</p>
              </form>` : `<p class="muted">Pick a team on the left to edit it, or add a new one.</p>`}
          </div>
        </div>
      </section>`;
  }

  // ---- Admin: hand-edited player stats ----

  const STAT_EDIT = {
    passing: [["comp", "CMP"], ["att", "ATT"], ["yds", "YDS"], ["td", "TD"], ["int", "INT"], ["lng", "LNG"], ["sacked", "SCKD"]],
    rushing: [["att", "ATT"], ["yds", "YDS"], ["td", "TD"], ["fum", "FUM"], ["lng", "LNG"], ["pre", "PRE"]],
    receiving: [["tgt", "TGT"], ["rec", "REC"], ["yds", "YDS"], ["td", "TD"], ["drop", "DROP"], ["lng", "LNG"]],
    defense: [["tak", "TAK"], ["tfl", "TFL"], ["sck", "SCK"], ["saf", "SAF"], ["int", "INT"], ["pbu", "PBU"], ["pre", "PRE"], ["td", "TD"], ["yda", "YDA"], ["tda", "TDA"]]
  };
  // The player loaded on Admin -> Player Stats stays loaded after a save reloads the page
  let statsEditName = "";
  try { statsEditName = sessionStorage.getItem("uffStatsEdit") || ""; sessionStorage.removeItem("uffStatsEdit"); } catch (e) {}

  // Every box score line this player has in a final game, with where it's saved so one line can be fixed.
  // spots = their places in the saved list (two or more when merged accounts both have a line in that game).
  function playerGameLines(name) {
    const out = [];
    const key = name.toLowerCase();
    playerGames(name).forEach(({ g, wk, i, lines }) => {
      const saved = SAVED.results.find((r) => r.id === g.id && Array.isArray(r.box));
      Object.entries(lines).forEach(([group, line]) => {
        const list = (saved && saved.box[i] && saved.box[i][group]) || [];
        const spots = list.map((r, ix) => (r && String(r.player).toLowerCase() === key ? ix : -1)).filter((ix) => ix >= 0);
        out.push({ g, wk, i, group, line, index: spots.length ? spots[0] : -1, spots, was: spots.map((ix) => list[ix].savedAs || list[ix].player) });
      });
    });
    return out;
  }
  const HAND_TOTALS_NOTE = (name) => `${name}'s season totals are typed in by hand, so they'd ignore this line. ` +
    "This also switches them back to adding up the box scores (the totals above go away). Continue?";
  // Save (or remove, stats = null) one of those lines: the first saved spot gets it, any others are taken out
  async function saveGameLine(btn, d, stats) {
    const spots = d.spots.split(",").map(Number);
    const was = JSON.parse(d.was || "[]");
    if (btn) btn.disabled = true;
    adminError = adminFlash = "";
    try {
      // Highest spot first so taking one out doesn't move the ones still to do
      for (let n = spots.length - 1; n >= 0; n--) {
        await adminCall({ action: "editGameLine", id: d.game, side: Number(d.side), group: d.group, index: spots[n], was: was[n], stats: n ? null : stats });
      }
      // Season totals typed in by hand win over the box scores, so a fixed line wouldn't show anywhere:
      // go back to adding up the box scores (the caller asked first)
      if (statSeasonEdited(statsEditName)) await adminCall({ action: "setStats", name: statsEditName, stats: null });
      return true;
    } catch (err) {
      adminError = err.message;
      render();
      return false;
    }
  }

  function gameLinesSection(name) {
    const lines = playerGameLines(name);
    const games = SAVED.results.filter((r) => Array.isArray(r.score) && Array.isArray(r.box))
      .map((r) => allGames().find(({ g }) => g.id === r.id)).filter(Boolean);
    return `
      <div class="card admin-card admin-list">
        <div class="admin-subhead">Game by Game<span class="muted small">${lines.length} stat line${lines.length === 1 ? "" : "s"}</span></div>
        <p class="muted small admin-note">Fix one game's box score line (the season totals, leaders and records add up from these).${statSeasonEdited(name) ? " <strong>This player's season totals are typed in by hand above, so they ignore these lines. Saving or removing a line switches them back to adding up the box scores.</strong>" : ""}</p>
        ${lines.length ? lines.map(({ g, wk, i, group, line, index, spots, was }) => `
          <form class="game-line-form" data-game="${esc(g.id)}" data-side="${i}" data-group="${group}" data-spots="${spots.join(",")}" data-was="${esc(JSON.stringify(was))}" autocomplete="off">
            <div class="admin-subhead admin-subhead--small">Week ${wk.week} &middot; ${i === 0 ? "vs" : "@"} ${esc(g.teams[1 - i])} &middot; ${BOX[group].label}<span class="muted small">${esc(g.id)} &middot; ${g.score[i]}-${g.score[1 - i]}</span></div>
            <div class="stat-edit-group">
              ${STAT_EDIT[group].map(([f, h]) => `<label class="field"><span>${h}</span><input name="${f}" value="${line[f] || 0}" inputmode="decimal" ${index < 0 ? "disabled" : ""}></label>`).join("")}
            </div>
            ${index < 0 ? `<p class="muted small">This game's stats are in data.js, so change them there.</p>` : `
              <div class="admin-actions">
                <button class="btn btn-primary btn-sm" type="submit">Save line</button>
                <button class="btn btn-ghost btn-sm" type="button" data-del-line>Remove line</button>
              </div>`}
          </form>`).join("") : `<p class="muted small">No box score lines for ${esc(name)} yet.</p>`}
        ${games.length ? `
          <form id="gameLineAdd" class="admin-fields game-line-add" autocomplete="off">
            <label class="field admin-grow"><span>Missing from a game? Add a line</span>
              <select name="spot" class="select" required>
                <option value="">Pick the game and team...</option>
                ${games.map(({ g, wk }) => g.teams.map((n, s) => `<option value="${esc(g.id)}|${s}">Week ${wk.week} &middot; ${esc(n)} (${s === 0 ? "vs" : "@"} ${esc(g.teams[1 - s])})</option>`).join("")).join("")}
              </select>
            </label>
            <label class="field"><span>Stats</span>
              <select name="group" class="select">${Object.keys(STAT_EDIT).map((k) => `<option value="${k}">${BOX[k].label}</option>`).join("")}</select>
            </label>
            <button class="btn btn-ghost" type="submit">Add line</button>
          </form>` : ""}
      </div>`;
  }

  // All-time career totals, one stat tab at a time (QB, RB, WR, ...). What's saved replaces the player's total in
  // that tab (old stat sheets + this season's box scores) everywhere: All-Time stats, records, player page.
  const allTimeEdited = (name, key) => {
    const list = (SAVED.allTimeEdits || {})[key] || {};
    const k = Object.keys(list).find((n) => n.toLowerCase() === name.toLowerCase());
    return k && list[k] ? k : null;
  };
  function allTimeSection(name) {
    const cats = LEAGUE.stats.categories.filter((c) => c.allTime && c.allTime.columns);
    return `
      <div class="card admin-card admin-list">
        <div class="admin-subhead">All-Time Totals<span class="muted small">career, every season</span></div>
        <p class="muted small admin-note">Fix ${esc(name)}'s career totals in a stat tab. What you save replaces the total from the old stat sheets and this season's box scores on the All-Time stats pages, records and their player page. Fantasy points are worked out from the numbers. Undo goes back to adding them up.</p>
        ${cats.map((c) => {
          const row = careerRow(c.key, name) || {};
          const edited = allTimeEdited(name, c.key);
          const cols = c.allTime.columns.filter(([k]) => k !== "fpts");
          return `
            <form class="alltime-form" data-cat="${esc(c.key)}" autocomplete="off">
              <div class="admin-subhead admin-subhead--small">${esc(c.key)}${edited ? `<span class="pill">Edited by hand</span>` : ""}${typeof row.fpts === "number" ? `<span class="muted small">${row.fpts} FPTS</span>` : ""}</div>
              <div class="stat-edit-group">
                ${cols.map(([k, h]) => `<label class="field"><span>${esc(h)}</span><input name="${esc(k)}" value="${row[k] || 0}" inputmode="decimal"></label>`).join("")}
              </div>
              <div class="admin-actions">
                <button class="btn btn-primary btn-sm" type="submit">Save ${esc(c.key)}</button>
                ${edited ? `<button type="button" class="btn btn-ghost btn-sm" data-alltime-reset="${esc(c.key)}">Undo</button>` : ""}
              </div>
            </form>`;
        }).join("")}
      </div>`;
  }

  function playerStatsAdminSection() {
    const name = statsEditName;
    const key = name.toLowerCase();
    const edit = name && statEditFor(name);
    const staleEdit = name && !edit && seasonEditRaw(name) ? seasonEditRaw(name) : null; // saved, but older than the box scores
    const rows = Object.fromEntries(Object.keys(STAT_EDIT).map((g) => [g, BOX_TOTALS[g][key] || {}]));
    const gp = edit && edit.gp != null ? edit.gp : Math.max(0, ...Object.values(rows).map((r) => r.gp || 0));
    const editedNames = Object.keys(SAVED.statEdits || {}).sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
    return `
      <section>
        <div class="section-head section-head--left"><h2>Player Stats &middot; Season ${LEAGUE.season}</h2></div>
        <form class="card admin-card" id="statPick" autocomplete="off">
          <p class="muted small admin-note">Fix a player's Season ${LEAGUE.season} totals by hand if a recap was wrong. What you save replaces their totals from the box scores on the Stats page, leaders, award candidates, records and their player page. Undo it any time to go back to the box scores.</p>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Player</span><input name="player" value="${esc(name)}" list="playerNames" required></label>
            <button class="btn btn-primary" type="submit">Load stats</button>
          </div>
          <datalist id="playerNames">${knownPlayers().map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
        </form>
        ${name ? `
          <form class="card admin-card admin-list" id="statForm" autocomplete="off">
            <div class="admin-subhead">${esc(name)}${edit ? `<span class="pill">Edited by hand</span>` : staleEdit ? `<span class="pill pill--warn">Hand edit out of date</span>` : `<span class="muted small">from box scores</span>`}</div>
            ${staleEdit ? `<p class="muted small admin-note">These stats were typed in by hand for ${staleEdit.gp} game${staleEdit.gp === 1 ? "" : "s"}, but the box scores now have more games, so the site uses the box scores (shown below). "Clear the old hand edit" removes it; saving types them in by hand again.</p>` : ""}
            <div class="stat-edit-group">
              <label class="field"><span>Games</span><input name="gp" value="${gp}" inputmode="numeric"></label>
            </div>
            ${Object.entries(STAT_EDIT).map(([g, cols]) => `
              <div class="admin-subhead admin-subhead--small">${BOX[g].label}</div>
              <div class="stat-edit-group">
                ${cols.map(([f, h]) => `<label class="field"><span>${h}</span><input name="${g}.${f}" value="${rows[g][f] || 0}" inputmode="decimal"></label>`).join("")}
              </div>`).join("")}
            <div class="admin-actions">
              <button class="btn btn-primary" type="submit">Save stats</button>
              ${edit || staleEdit ? `<button type="button" class="btn btn-ghost" id="statReset">${staleEdit ? "Clear the old hand edit" : "Undo &mdash; use the box scores"}</button>` : ""}
            </div>
          </form>
          ${allTimeSection(name)}
          ${gameLinesSection(name)}` : ""}
        ${adminRole() === "owner" && editedNames.length ? `
          <div class="card admin-card admin-list">
            <div class="admin-subhead admin-subhead--small">Edited by hand (${editedNames.length})</div>
            ${editedNames.map((n) => `<div class="list-row"><span>${playerLink(n)}${statEditStale(n) ? ` <span class="muted small">&middot; out of date, box scores used</span>` : ""}</span><button type="button" class="btn btn-ghost btn-sm" data-stat-load="${esc(n)}">Edit</button></div>`).join("")}
          </div>` : ""}
      </section>`;
  }

  // ---- VODs ----

  const ytId = (url) => {
    const m = String(url).match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|live\/|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/i);
    return m ? m[1] : null;
  };
  const gameLabel = (id) => {
    const e = allGames().find(({ g }) => g.id === id);
    return e ? `Week ${e.wk.week} &middot; ${esc(e.g.teams[0])} vs ${esc(e.g.teams[1])}` : id ? esc(id) : "";
  };

  // Every scheduled game, by week, for tying a stream or VOD to a game
  const gamePicker = () => `
    <select name="gameId" class="select">
      <option value="">Not tied to a game</option>
      ${LEAGUE.schedule.map((wk) => `<optgroup label="Week ${wk.week}">${wk.games.map((g) => `<option value="${esc(g.id)}">${esc(g.id)} &middot; ${esc(g.teams[0])} vs ${esc(g.teams[1])}</option>`).join("")}</optgroup>`).join("")}
    </select>`;

  function vodsAdminSection() {
    const list = SAVED.vods || [];
    return `
      <section>
        <div class="section-head section-head--left"><h2>VODs</h2></div>
        <form class="card admin-card" id="vodForm" autocomplete="off">
          <p class="muted small admin-note">Add YouTube videos or Twitch past broadcasts and clips. Pick the game to put a <strong>Stream</strong> button next to its box score that plays the video right in the game card. Every VOD is also listed on the VODs page, newest first.</p>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Title</span><input name="title" maxlength="80" placeholder="Week 1 · Jazz vs Samurai" required></label>
            <label class="field admin-grow"><span>YouTube or Twitch link</span><input name="url" placeholder="https://www.youtube.com/watch?v=..." required></label>
          </div>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Game (optional)</span>${gamePicker()}</label>
            <label class="field admin-grow"><span>Note (optional)</span><input name="note" maxlength="80" placeholder="Season 7 · Week 1"></label>
            <button class="btn btn-primary" type="submit">Add VOD</button>
          </div>
          <div class="admin-subhead admin-subhead--small">Added VODs (${list.length})</div>
          ${list.length ? list.map((v) => `
            <div class="list-row">
              <div><strong>${esc(v.title)}</strong><div class="muted small">${[v.gameId && gameLabel(v.gameId), esc(v.note || ""), esc(v.url)].filter(Boolean).join(" &middot; ")}</div></div>
              <button type="button" class="btn btn-ghost btn-sm" data-del-vod="${esc(v.id)}">Remove</button>
            </div>`).join("") : `<p class="muted small">No VODs added yet.</p>`}
        </form>
      </section>`;
  }

  // A VOD's game and two teams: the teams the bot sent with it, otherwise its game's
  function vodMatchup(v) {
    const game = (v.gameId && allGames().find(({ g }) => g.id === v.gameId)) || null;
    const names = Array.isArray(v.teams) && v.teams.length === 2 ? v.teams : game ? game.g.teams : null;
    return { game, teams: names ? names.map((n) => TEAMS.find((t) => t.name === n) || { name: n }) : null };
  }

  // A VOD's thumbnail, the same on the VODs page and the home page's Featured Media: a game's replay shows both
  // teams' logos facing each other over their colors; anything else its YouTube picture, or the league logo
  function vodThumb(v) {
    const { teams } = vodMatchup(v);
    if (teams) {
      const [a, b] = teams;
      const color = (t, fallback) => (/^#[0-9a-f]{6}$/i.test(t.color || "") ? t.color : fallback);
      return `<div class="vod-thumb vod-thumb--match" style="--team-a:${color(a, "#2f3f96")};--team-b:${color(b, "#1f2547")}">
          <span class="vod-match">${teamLogo(a, "lg")}<span class="vod-vs">vs</span>${teamLogo(b, "lg")}</span>
          <span class="vod-play">&#9654;</span>
        </div>`;
    }
    const yt = ytId(v.url);
    return `<div class="vod-thumb ${yt ? "" : "vod-thumb--league"}">${yt
      ? `<img src="https://img.youtube.com/vi/${yt}/hqdefault.jpg" alt="" loading="lazy">`
      : `<img class="vod-league-logo" src="${LEAGUE.brandLogo}" alt="">`}<span class="vod-play">&#9654;</span></div>`;
  }

  function vodsPage() {
    const list=mediaEntries();
    return `<div class="wrap uff-media-page">${pageHead("Highlights & replays","Watch UFF game footage and browse community highlights.")}<div class="uff-media-grid">${list.map(mediaTile).join("")}</div><p class="muted small media-source-note">Videos and collections open on their original platforms. Older broadcasts may expire.</p></div>`;
  }

  // ---- Suspensions ----
  // Community service takes games off: streaming a game = 2, refereeing a game = 2, a media post = 1 (sitting out a game = 1)
  const SUSP_KINDS = [["game", "Sat out a game (not counted yet)", 1], ["stream", "Streamed a game", 2], ["ref", "Refereed a game", 2], ["media", "Media post", 1]];
  // Games come off by themselves too: on a team, 1 for every game that team finishes after the suspension starts;
  // a free agent (on no roster), 2 for every series (week) that finishes after it starts. "After" = not already final
  // when it was added (s.before is those game ids; an older entry without it goes by the day it was added).
  const finalIds = () => allGames().filter(({ g }) => Array.isArray(g.score)).map(({ g }) => g.id);
  function suspAuto(s) {
    const before = Array.isArray(s.before) ? new Set(s.before) : null;
    const day = new Date(s.at || 0).toLocaleDateString("en-CA");
    const isNew = (g) => Array.isArray(g.score) && (before ? !before.has(g.id) : String(g.date || "") > day);
    const key = aliasName(s.player).toLowerCase();
    const slugOn = Object.keys(ROSTERS).find((k) => ROSTERS[k].has(key));
    const t = slugOn && TEAMS.find((x) => x.slug === slugOn);
    if (t) {
      const games = allGames().filter(({ g }) => g.teams.includes(t.name) && isNew(g));
      return { games: games.length, text: games.length ? `${t.name} played ${games.length} game${games.length === 1 ? "" : "s"}` : "", team: t };
    }
    const weeks = LEAGUE.schedule.filter((wk) => wk.games.length && wk.games.every((g) => Array.isArray(g.score)) && wk.games.some(isNew));
    return { games: weeks.length * 2, text: weeks.length ? `Free agent: ${weeks.length} series passed (Week ${weeks.map((w) => w.week).join(", ")})` : "", team: null };
  }
  const suspServed = (s) => (s.served || []).reduce((n, x) => n + (x.games || 0), 0) + suspAuto(s).games;
  const suspLeft = (s) => (s.cleared ? 0 : Math.max(0, s.games - suspServed(s)));
  const suspActive = (s) => suspLeft(s) > 0;
  const bailText = (b) => (/^\d/.test(b) ? `${b}$` : b); // "25" -> "25$"; "awaiting" stays as it is
  // The line to paste in Discord, e.g. "@Sigma (@goodnoob9870)® - suspended 16 doxxing bail 25$" (games still left)
  const suspText = (s) => {
    const who = s.discord || `@${s.player}`;
    if (!suspActive(s)) return `${who} - suspension ${s.cleared ? "cleared" : "served"}`;
    return [`${who} - suspended ${suspLeft(s)}`, s.reason, s.bail ? `bail ${bailText(s.bail)}` : ""].filter(Boolean).join(" ");
  };
  const suspServedText = (x) => {
    const n = (c, w) => `${c} ${w}${c === 1 ? "" : "s"}`;
    const did = { game: `Sat out ${n(x.times, "game")}`, stream: `Streamed ${n(x.times, "game")}`, ref: `Refereed ${n(x.times, "game")}`, media: n(x.times, "media post") }[x.kind] || x.kind;
    return `${did} &middot; -${x.games}${x.note ? ` &middot; ${esc(x.note)}` : ""}`;
  };
  // A red Suspended tag next to the name on a suspended player's page
  const suspendedTag = (name, small) => {
    const s = (SAVED.suspensions || []).find((x) => suspActive(x) && aliasName(x.player).toLowerCase() === aliasName(name).toLowerCase());
    const left = s ? suspLeft(s) : 0;
    if (!s) return "";
    const games = `${left} game${left === 1 ? "" : "s"} left`;
    return small ? ` <a class="pill pill-suspended pill-suspended--sm" href="#/suspensions" title="Suspended, ${games}${s.reason ? ` (${esc(s.reason)})` : ""}">Suspended</a>`
      : `<a class="pill pill-suspended" href="#/suspensions" title="${esc(s.reason || "Suspended")}">Suspended &middot; ${games}</a>`;
  };
  const suspCopyBtn = (s) => `<button type="button" class="btn btn-ghost btn-sm" data-susp-copy="${esc(s.id)}">Copy</button>`;

  function suspCard(s, adminView) {
    const left = suspLeft(s);
    const status = s.cleared ? `<span class="pill">Cleared</span>` : left ? `<span class="pill pill-disbanded pill-out">${left} game${left === 1 ? "" : "s"} left</span>` : `<span class="pill">Served</span>`;
    return `
      <div class="card susp-card">
        <div class="susp-top">
          <div>
            <div class="susp-name">${playerLink(s.player)} ${status}</div>
            <div class="muted small">${[`Suspended ${s.games} game${s.games === 1 ? "" : "s"}`, s.reason && esc(s.reason), s.bail && `Bail ${esc(bailText(s.bail))}`,
              s.at && fmtDate(new Date(s.at).toLocaleDateString("en-CA"))].filter(Boolean).join(" &middot; ")}</div>
          </div>
        </div>
        ${(() => { const a = suspAuto(s); return a.games ? `<div class="susp-served"><div class="susp-served-row"><span class="muted small">${esc(a.text)} &middot; -${a.games}</span></div></div>` : ""; })()}
        ${(s.served || []).length ? `<div class="susp-served">${s.served.map((x) => `
          <div class="susp-served-row"><span class="muted small">${suspServedText(x)}</span>${adminView
            ? `<button type="button" class="btn btn-ghost btn-sm" data-susp-undo="${esc(s.id)}" data-serve-id="${esc(x.id)}">Undo</button>` : ""}</div>`).join("")}</div>` : ""}
        ${adminView && suspActive(s) ? `
          <form class="admin-fields susp-serve-form" data-id="${esc(s.id)}" autocomplete="off">
            <label class="field"><span>Also took games off for</span><select name="kind" class="select">${SUSP_KINDS.map(([k, label, g]) => `<option value="${k}">${label} (-${g})</option>`).join("")}</select></label>
            <label class="field susp-times"><span>How many</span><input name="times" type="number" min="1" max="99" value="1"></label>
            <label class="field admin-grow"><span>Note (optional)</span><input name="note" maxlength="80" placeholder="W8-3 stream"></label>
            <button class="btn btn-primary" type="submit">Take off</button>
          </form>` : ""}
        <div class="susp-copy"><code>${esc(suspText(s))}</code>${suspCopyBtn(s)}</div>
        ${adminView ? `<div class="admin-actions">
          ${s.cleared ? `<button type="button" class="btn btn-ghost btn-sm" data-susp-clear="${esc(s.id)}" data-clear="0">Put back</button>`
            : suspActive(s) ? `<button type="button" class="btn btn-ghost btn-sm" data-susp-clear="${esc(s.id)}" data-clear="1">Clear (done early)</button>` : ""}
          <button type="button" class="btn btn-ghost btn-sm" data-susp-del="${esc(s.id)}">Delete</button>
        </div>` : ""}
      </div>`;
  }

  function suspensionsPage() {
    const list = SAVED.suspensions || [];
    const active = list.filter(suspActive);
    const done = list.filter((s) => !suspActive(s));
    return `
      <div class="wrap">
        ${pageHead("Suspensions", "Official league disciplinary rulings.")}
        ${suspensionBoard()}
        ${active.length ? `
          <div class="section-head section-head--left"><h2>Suspended (${active.length})</h2>
            <button type="button" class="btn btn-ghost btn-sm" data-susp-copy-all="1">Copy all</button></div>
          <div class="susp-grid">${active.map((s) => suspCard(s, false)).join("")}</div>` : ""}
        ${done.length ? `
          <div class="section-head section-head--left"><h2>Served or cleared</h2></div>
          <div class="susp-grid">${done.map((s) => suspCard(s, false)).join("")}</div>` : ""}
      </div>`;
  }

  function suspensionsAdminSection() {
    const list = SAVED.suspensions || [];
    const active = list.filter(suspActive);
    const done = list.filter((s) => !suspActive(s));
    return `
      <section>
        <div class="section-head section-head--left"><h2>Suspensions</h2></div>
        <form class="card admin-card" id="suspForm" autocomplete="off">
          <p class="muted small admin-note">Games come off by themselves: <strong>1 for every game their team plays</strong>, or <strong>2 for every series that passes</strong> if they're a free agent (counting from when the suspension is added). Community service takes more off: <strong>streaming a game = 2</strong>, <strong>refereeing a game = 2</strong>, <strong>a media post = 1</strong>. Each one has a line to copy and paste, like <code>@Sigma (@goodnoob9870)® - suspended 16 doxxing bail 25$</code>. It always shows the games still left.</p>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Player</span><input name="player" list="playerNames" required></label>
            <label class="field admin-grow"><span>Discord (as it shows in the copy line)</span><input name="discord" maxlength="120" placeholder="@Sigma (@goodnoob9870)®"></label>
          </div>
          <div class="admin-fields">
            <label class="field susp-times"><span>Games</span><input name="games" type="number" min="1" max="999" required></label>
            <label class="field admin-grow"><span>Reason</span><input name="reason" maxlength="120" placeholder="doxxing"></label>
            <label class="field susp-times"><span>Bail ($)</span><input name="bail" maxlength="20" placeholder="25"></label>
            <button class="btn btn-primary" type="submit">Add suspension</button>
          </div>
          <datalist id="playerNames">${knownPlayers().map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
        </form>
        <div class="admin-subhead">Suspended (${active.length})${active.length ? ` <button type="button" class="btn btn-ghost btn-sm" data-susp-copy-all="1">Copy all</button>` : ""}</div>
        ${active.length ? `<div class="susp-grid">${active.map((s) => suspCard(s, true)).join("")}</div>` : `<p class="muted small">No one is suspended.</p>`}
        ${done.length ? `<div class="admin-subhead">Served or cleared (${done.length})</div><div class="susp-grid">${done.map((s) => suspCard(s, true)).join("")}</div>` : ""}
      </section>`;
  }

  let poDraft = null;
  const newGame = () => ({ a: "", b: "", sa: "", sb: "", seedA: "", seedB: "", adv: "", fromA: null, fromB: null });
  const emptyBracket = () => ({ title: `Season ${LEAGUE.season} Playoffs`, logo: (LEAGUE.bowlLogos || {})[LEAGUE.season] || "", rounds: [] });
  const draftPlayoffs = () => (poDraft = poDraft || (bracket() && !bracket().preview ? clone(bracket()) : emptyBracket()));

  function playoffEditor() {
    const d = draftPlayoffs();
    const opts = (val) => {
      const names = TEAMS.map((t) => t.name);
      if (val && !names.includes(val)) names.push(val);
      return `<option value="">TBD</option>${names.map((n) => `<option value="${esc(n)}" ${n === val ? "selected" : ""}>${esc(n)}</option>`).join("")}`;
    };
    return `
      <div class="admin-fields">
        <label class="field admin-grow"><span>Bracket title</span><input data-po-title value="${esc(d.title)}" maxlength="80"></label>
        <div class="po-logo">
          ${d.logo ? `<img src="${d.logo}" alt="">` : `<span class="po-logo-empty">${icon("awards")}</span>`}
          <label class="btn btn-ghost btn-sm">Upload logo<input type="file" id="poLogo" accept="image/*" hidden></label>
          ${d.logo ? `<button type="button" class="btn btn-ghost btn-sm" data-po-act="removeLogo">Remove logo</button>` : ""}
        </div>
      </div>
      ${d.rounds.map((round, r) => `
        <div class="po-round">
          <div class="po-round-head">
            <input class="po-input" data-po-round="${r}" value="${esc(round.name)}" maxlength="40" aria-label="Round name">
            <button type="button" class="btn btn-ghost btn-sm" data-po-act="addGame" data-r="${r}">+ Add game</button>
            <button type="button" class="btn btn-ghost btn-sm" data-po-act="send" data-r="${r}">Send winners to next round</button>
            <button type="button" class="btn btn-ghost btn-sm" data-po-act="delRound" data-r="${r}">Delete round</button>
          </div>
          ${round.games.length ? round.games.map((g, gi) => `
            <div class="po-game">
              <input class="po-score po-seed" data-r="${r}" data-g="${gi}" data-po-f="seedA" value="${esc(g.seedA || "")}" maxlength="3" placeholder="#" aria-label="Seed" title="Seed">
              <select class="select" data-r="${r}" data-g="${gi}" data-po-f="a">${opts(g.a)}</select>
              <input class="po-score" data-r="${r}" data-g="${gi}" data-po-f="sa" value="${esc(g.sa)}" inputmode="numeric" maxlength="4" aria-label="Score">
              <span class="muted small">vs</span>
              <input class="po-score" data-r="${r}" data-g="${gi}" data-po-f="sb" value="${esc(g.sb)}" inputmode="numeric" maxlength="4" aria-label="Score">
              <select class="select" data-r="${r}" data-g="${gi}" data-po-f="b">${opts(g.b)}</select>
              <input class="po-score po-seed" data-r="${r}" data-g="${gi}" data-po-f="seedB" value="${esc(g.seedB || "")}" maxlength="3" placeholder="#" aria-label="Seed" title="Seed">
              <select class="select" data-r="${r}" data-g="${gi}" data-po-f="adv">
                <option value="">Advances: choose...</option>
                <option value="a" ${g.adv === "a" ? "selected" : ""}>${esc(g.a || "Team 1")} advances</option>
                <option value="b" ${g.adv === "b" ? "selected" : ""}>${esc(g.b || "Team 2")} advances</option>
              </select>
              <button type="button" class="btn btn-ghost btn-sm" data-po-act="delGame" data-r="${r}" data-g="${gi}" aria-label="Remove game">&#10005;</button>
            </div>`).join("") : `<p class="muted small">No games yet.</p>`}
        </div>`).join("")}
      <div class="admin-actions">
        <button type="button" class="btn btn-ghost" data-po-act="addRound">+ Add round</button>
        <button type="button" class="btn btn-primary" data-po-act="save">Save playoffs</button>
        ${d.rounds.length ? `<button type="button" class="btn btn-ghost" data-po-act="clear">Clear bracket</button>` : ""}
      </div>`;
  }

  function playoffsAdminSection() {
    return `
      <section>
        <div class="section-head section-head--left"><h2>Playoffs &middot; Season ${LEAGUE.season}</h2></div>
        <div class="card admin-card">
          <p class="muted small admin-note">Build the bracket round by round: add games, pick the two teams, type the score if you like, then choose who advances. Leave a spot as <strong>TBD</strong> for the winner of the round before, and <strong>Send winners to next round</strong> fills those in (a game with no pick uses the higher score). Press <strong>Save playoffs</strong> to publish it on the Playoff page; Predictions use the same bracket.</p>
          <div id="poEditor">${playoffEditor()}</div>
        </div>
      </section>`;
  }

  // Fill the next round's TBD spots with this round's winners (or make the next round)
  function sendWinners(r) {
    const d = draftPlayoffs();
    // Each winner keeps its seed as it moves on
    const winners = d.rounds[r].games.map((g) => { const s = winnerSide(g); return s ? { team: g[s], seed: seedOf(g, s) } : null; });
    let next = d.rounds[r + 1];
    if (!next) {
      next = { name: `Round ${r + 2}`, games: [] };
      for (let k = 0; k < winners.length; k += 2) {
        const [wa, wb] = [winners[k], winners[k + 1]];
        next.games.push({ ...newGame(), a: wa ? wa.team : "", seedA: wa ? wa.seed : "", b: wb ? wb.team : "", seedB: wb ? wb.seed : "", fromA: k, fromB: k + 1 < winners.length ? k + 1 : null });
      }
      d.rounds.push(next);
      return;
    }
    feederSlots(next, r + 1).forEach(([gi, s, k]) => {
      if (!winners[k]) return;
      next.games[gi][s] = winners[k].team;
      next.games[gi][s === "a" ? "seedA" : "seedB"] = winners[k].seed;
      next.games[gi][s === "a" ? "fromA" : "fromB"] = k;
    });
  }

  // One bowl's editor card. A bowl already on the page keeps its season; a new one picks it.
  function bowlAdminRow(b = {}) {
    const isNew = !b.key;
    const logo = b.key ? bowlLogo(b) : b.logo || "";
    const teamLogoBox = (name) => { const l = name ? teamHofLogo(name) : ""; return `<span class="bwa-team-logo${l ? "" : " is-none"}">${l ? `<img src="${esc(l)}" alt="" onerror="${THF_IMG_ERR}">` : "?"}</span>`; };
    return `<div class="bwa-row${b.hide ? " is-hidden" : ""}" data-bowl-row data-key="${esc(b.key || "")}">
      <span class="bwa-logo${logo ? "" : " is-none"}">${logo ? `<img src="${esc(logo)}" alt="" onerror="${THF_IMG_ERR}">` : "?"}</span>
      <div class="bwa-fields">
        <label class="field bwa-season"><span>Season</span><input name="season" type="number" min="1" max="99" step="1" value="${esc(b.s || "")}"${isNew ? "" : " readonly"}></label>
        <label class="field bwa-name"><span>Bowl name</span><input name="name" maxlength="80" value="${esc(b.name || "")}" placeholder="${b.s ? esc(`United Flag Bowl ${roman(b.s)}`) : "United Flag Bowl"}"></label>
        <label class="field bwa-logo-link"><span>Bowl logo link</span><input name="logo" maxlength="2048" value="${esc(b.logo || "")}" placeholder="https://cdn.discordapp.com/emojis/….png"></label>
        <label class="field bwa-team"><span>Champion</span><span class="bwa-team-in">${teamLogoBox(b.champion)}<input name="champion" list="bowlTeams" maxlength="80" value="${esc(b.champion || "")}" placeholder="Winning team"></span></label>
        <label class="field bwa-score"><span>Score</span><input name="scoreA" maxlength="4" inputmode="numeric" value="${esc(b.scoreA ?? "")}"></label>
        <label class="field bwa-team"><span>Runner-up</span><span class="bwa-team-in">${teamLogoBox(b.runnerUp)}<input name="runnerUp" list="bowlTeams" maxlength="80" value="${esc(b.runnerUp || "")}" placeholder="Losing team"></span></label>
        <label class="field bwa-score"><span>Score</span><input name="scoreB" maxlength="4" inputmode="numeric" value="${esc(b.scoreB ?? "")}"></label>
      </div>
      <div class="bwa-side">
        <label class="lge-hide"><input type="checkbox" name="hide"${b.hide ? " checked" : ""}><span>Hide</span></label>
        ${b.builtIn ? "" : `<button type="button" class="lge-remove" data-bowl-remove title="Remove this bowl" aria-label="Remove this bowl">&times;</button>`}
      </div>
    </div>`;
  }
  // League graphics to tap into a bowl's logo: the bowls channel's UFB emojis, then the franchise announcements' graphics
  // (an emoji id becomes its Discord link; a file on this site becomes its full https link, so it saves like any other link)
  function bowlPicker() {
    const link = (v) => (/^\d+$/.test(v) ? `https://cdn.discordapp.com/emojis/${v}.png` : new URL(v, "https://uffofficial.github.io/").href);
    const groups = [["Bowls channel", LEAGUE.bowlGraphics || []], ["Franchise announcements", LEAGUE.franchiseGraphics || []]].filter(([, l]) => l.length);
    if (!groups.length) return "";
    return `<div class="bwa-pick">
      <div class="bwa-pick-head"><strong>League graphics</strong><span class="muted small">Tap a bowl below, then a graphic to use it as that bowl's logo.</span></div>
      ${groups.map(([title, list]) => `
        <div class="bwa-pick-group"><span class="bwa-pick-label">${esc(title)}</span>
          <div class="bwa-pick-list">${list.map(([n, v]) => `<button type="button" class="bwa-pick-btn" data-bowl-pick="${esc(link(v))}" title="${esc(n)}"><img src="${esc(/^\d+$/.test(v) ? `${link(v)}?size=96` : v)}" alt="" loading="lazy"><span>${esc(n)}</span></button>`).join("")}</div>
        </div>`).join("")}
    </div>`;
  }
  function bowlsAdminSection() {
    const { current, old } = teamHofTeamNames();
    return `
      <section>
        <div class="section-head section-head--left"><h2>United Flag Bowl History</h2></div>
        <form class="card admin-card bwa" id="bowlForm" autocomplete="off">
          <p class="muted small admin-note">Every bowl on the Past Bowls page. Change the teams, scores, name or logo of any bowl, or add one (another season, or a second bowl in a season). For a logo, tap a league graphic below, or paste any image link (right-click a Discord emoji, Copy Link). A bowl with no link of its own uses its UFB emoji from the bowls channel. Tick Hide to take a bowl off the page. Leave Season ${LEAGUE.season}'s champion empty to use the playoff bracket's result.</p>
          <datalist id="bowlTeams">${[...current, ...old].map((n) => `<option value="${esc(n)}"></option>`).join("")}</datalist>
          ${bowlPicker()}
          <div class="bwa-list" id="bowlList">${bowlEntries().map(bowlAdminRow).join("")}</div>
          <div class="admin-actions"><button type="button" class="btn" data-bowl-add>+ Add a bowl</button><button class="btn btn-primary" type="submit">Save bowl history</button></div>
        </form>
      </section>`;
  }
  // Logos show as you type
  document.addEventListener("input", (e) => {
    const row = e.target.closest && e.target.closest("[data-bowl-row]");
    if (!row) return;
    const n = e.target.name, v = e.target.value.trim();
    const put = (box, link) => { box.className = `${box.className.split(" ")[0]}${link ? "" : " is-none"}`; box.innerHTML = link ? `<img src="${esc(link)}" alt="" onerror="${THF_IMG_ERR}">` : "?"; };
    if (n === "logo") put(row.querySelector(".bwa-logo"), /^https:\/\/\S+$/.test(v) ? v : bowlLogo({ key: row.dataset.key || "" }));
    else if (n === "champion" || n === "runnerUp") put(e.target.parentNode.querySelector(".bwa-team-logo"), v ? teamHofLogo(v) : "");
    else if (n === "season") row.querySelector("[name=name]").placeholder = Number(v) > 0 ? `United Flag Bowl ${roman(Number(v))}` : "United Flag Bowl";
  });
  document.addEventListener("change", (e) => { if (e.target.matches && e.target.matches("[data-bowl-row] [name=hide]")) e.target.closest("[data-bowl-row]").classList.toggle("is-hidden", e.target.checked); });
  document.addEventListener("click", (e) => {
    const add = e.target.closest && e.target.closest("[data-bowl-add]");
    if (add) {
      const list = document.getElementById("bowlList");
      list.insertAdjacentHTML("afterbegin", bowlAdminRow({ s: LEAGUE.season }));
      list.firstElementChild.querySelector("[name=champion]").focus();
      return;
    }
    const rm = e.target.closest && e.target.closest("[data-bowl-remove]");
    if (rm) return rm.closest("[data-bowl-row]").remove();
    const pick = e.target.closest && e.target.closest("[data-bowl-pick]");
    if (pick) {
      const row = document.querySelector("[data-bowl-row].is-picking") || document.querySelector("[data-bowl-row]");
      if (!row) return;
      const input = row.querySelector("[name=logo]");
      input.value = pick.dataset.bowlPick;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      row.classList.add("is-picked");
      setTimeout(() => row.classList.remove("is-picked"), 900);
      return;
    }
    // The bowl you tapped last is the one a league graphic goes to
    const row = e.target.closest && e.target.closest("[data-bowl-row]");
    if (row) { document.querySelectorAll("[data-bowl-row].is-picking").forEach((r) => r.classList.remove("is-picking")); row.classList.add("is-picking"); }
  });
  document.addEventListener("focusin", (e) => {
    const row = e.target.closest && e.target.closest("[data-bowl-row]");
    if (row && !row.classList.contains("is-picking")) { document.querySelectorAll("[data-bowl-row].is-picking").forEach((r) => r.classList.remove("is-picking")); row.classList.add("is-picking"); }
  });
  // The form as { key: bowl }; a new bowl's key is its season, or the season and the next free letter
  function bowlFormData(form) {
    const out = {}, errors = [];
    const rows = [...form.querySelectorAll("[data-bowl-row]")];
    const taken = new Set(rows.map((r) => r.dataset.key).filter(Boolean));
    rows.forEach((row) => {
      const v = (n) => row.querySelector(`[name=${n}]`).value.trim();
      const s = Number(v("season"));
      const e = { champion: v("champion"), runnerUp: v("runnerUp"), scoreA: v("scoreA"), scoreB: v("scoreB") };
      if (v("name")) e.name = v("name");
      if (v("logo")) e.logo = v("logo");
      if (row.querySelector("[name=hide]").checked) e.hide = true;
      let key = row.dataset.key;
      if (!key) {
        if (!e.champion && !e.runnerUp && !e.name) return; // an empty new card
        if (!(Number.isInteger(s) && s >= 1 && s <= 99)) return errors.push("Give every new bowl a season (1-99).");
        key = String(s);
        for (let i = 1; taken.has(key) && i < 26; i++) key = `${s}${"bcdefghijklmnopqrstuvwxyz"[i - 1]}`;
        taken.add(key);
      }
      if (e.logo && !/^https:\/\/\S+$/.test(e.logo)) errors.push(`${bowlName({ ...e, s: bowlSeason(key) })}: the logo link needs to start with https://`);
      if (!e.hide && !e.champion && bowlSeason(key) !== LEAGUE.season) errors.push(`${bowlName({ ...e, s: bowlSeason(key) })} needs a champion (or tick Hide).`);
      if ([e.scoreA, e.scoreB].some((x) => x && !/^\d{1,3}$/.test(x))) errors.push(`${bowlName({ ...e, s: bowlSeason(key) })}: scores are numbers.`);
      out[key] = e;
    });
    return { bowls: out, error: errors[0] || "" };
  }

  const ACTIVITY_LABELS = {
    saveResult: "Results", deleteResult: "Results", clearGame: "Results", saveUpdates: "Transactions", deleteUpdate: "Transactions",
    setPosition: "Positions", addStream: "Live stream", removeStream: "Live stream", savePlayoffs: "Playoffs", saveBowls: "Bowl history", saveSchedule: "Schedule", renamePlayers: "Player names", syncRosters: "Rosters", editPlayer: "Players", undoPlayerEdit: "Players", giveAward: "Honors", giveRecord: "Honors", undoHonor: "Honors",
    deadlines: "Deadlines", setDeadline: "Deadlines", recalcDeadlines: "Deadlines", resetDeadline: "Deadlines",
    primetime: "Primetime", ptSettings: "Primetime", ptStar: "Primetime", ptLabel: "Primetime", ptReset: "Primetime",
    saveTeam: "Teams", removeTeam: "Teams", setStats: "Player stats", editGameLine: "Player stats", addVod: "VODs", removeVod: "VODs",
    addSuspension: "Suspensions", serveSuspension: "Suspensions", undoServe: "Suspensions", clearSuspension: "Suspensions", removeSuspension: "Suspensions",
    setRating: "Build a Team", setFrRating: "Franchise Mode", saveFantasy: "Fantasy points", saveAllFlag: "All-Flag", deleteAllFlag: "All-Flag", saveHallOfFame: "Hall of Fame",
    savePowerRankings: "Power rankings", saveRivalries: "Rivalries", backupNow: "Backups", restoreBackup: "Backups", archiveSeason: "Seasons",
    deleteArchive: "Seasons", saveSettings: "Settings", ptLock: "Primetime", setAllTime: "All-time stats", revertChange: "Undo"
  };
  function activitySection(limit = 100, undo = false) {
    return `
      <section>
        <div class="section-head section-head--left"><h2>Recent Activity</h2></div>
        <div class="card list-card" id="activityList" data-limit="${limit}"${undo ? ` data-undo="1"` : ""}><p class="muted admin-pad">Loading...</p></div>
      </section>`;
  }
  // ---- Admin: Undo Changes. Any save in the activity log can be put back the way it was right before it ----
  const OWNER_UNDO = new Set(["restoreBackup", "saveSettings", "archiveSeason", "deleteArchive"]);
  const canUndo = (a) => (a.changed || []).some(Boolean) && (adminRole() === "owner" || (!OWNER_UNDO.has(a.action) && !(a.changed || []).includes("settings")));
  function undoChangesSection() {
    return `
      <section>
        <div class="section-head section-head--left"><h2>Undo Changes</h2></div>
        <div class="card admin-card">
          <p class="muted small admin-note">Every save made in this panel is listed here, newest first. <strong>Undo</strong> puts what that save changed back the way it was right before it, for everyone. If the same thing was changed again later, undo the newer change first. An undo shows up in this list too, so you can undo the undo. Entries with no Undo button didn't save anything that can be put back here (use Backups &amp; Seasons for those).</p>
        </div>
      </section>
      ${activitySection(300, true)}`;
  }
  async function loadActivity() {
    const box = document.getElementById("activityList");
    if (!box) return;
    try {
      const { activity } = await adminCall({ action: "activity" });
      const list = (activity || []).slice(0, Number(box.dataset.limit) || 100);
      if (!document.body.contains(box)) return;
      box.innerHTML = list.length ? list.map((a) => `
        <div class="activity-row">
          <div>
            <span class="eyebrow">${esc(ACTIVITY_LABELS[a.action] || a.action)}</span>
            <div class="activity-text">${esc(a.text)}</div>
            <div class="muted small">by ${esc(a.by)}</div>
          </div>
          <span class="muted small activity-time">${new Date(a.at).toLocaleString()}${box.dataset.undo && canUndo(a) ? `<br><button type="button" class="btn btn-ghost btn-sm" data-undo-change="${esc(String(a.id))}" data-undo-text="${esc(a.text)}" data-undo-action="${esc(a.action)}">Undo</button>` : ""}</span>
        </div>`).join("") : `<p class="muted admin-pad">Nothing yet. Admin saves will be listed here.</p>`;
    } catch (err) {
      box.innerHTML = `<p class="login-error admin-pad">${esc(err.message)}</p>`;
    }
  }

  // ---- Admin: power rankings, rivalries, Hall of Fame (one per line, parts split by |) ----
  const lines = (text) => String(text || "").split("\n").map((l) => l.trim()).filter(Boolean);
  const parts = (l) => l.split("|").map((x) => x.trim());
  function listsAdminSection() {
    const pr = (SAVED.powerRankings || []).map((x) => (x.note ? `${x.team} | ${x.note}` : x.team)).join("\n");
    const rv = (SAVED.rivalries || []).map((r) => [`${r.teams[0]} vs ${r.teams[1]}`, r.name, r.note].filter(Boolean).join(" | ")).join("\n");
    const hof = (SAVED.hallOfFame || []).map((h) => [h.player, h.season || "", h.note || ""].join(" | ").replace(/(\s\|\s)+$/, "")).join("\n");
    const box = (id, title, note, value, rows, ph) => `
      <form class="card admin-card" id="${id}" autocomplete="off">
        <div class="admin-subhead">${title}</div>
        <p class="muted small admin-note">${note}</p>
        <label class="field"><textarea name="text" rows="${rows}" spellcheck="false" placeholder="${esc(ph)}">${esc(value)}</textarea></label>
        <div class="admin-actions"><button class="btn btn-primary" type="submit">Save</button></div>
      </form>`;
    return `
      <section>
        <div class="section-head section-head--left"><h2>Rankings, Rivalries &amp; Hall of Fame</h2></div>
        ${box("prForm", "Power Rankings", "One team per line, #1 first. Add a note after a | if you want. Leave it empty to rank teams by record. The home page uses this order.", pr, 10, "Kansas City Jazz | Still unbeaten")}
        ${box("rvForm", "Rivalries", "One per line: Team vs Team, then a | and the rivalry's name, then a | and a note (both optional).", rv, 6, "Kansas City Jazz vs Lua Lions | The Border War")}
        ${box("hofForm", "Hall of Fame", "One player per line: name | season inducted | note (season and note optional).", hof, 8, "PlayerName | 5 | Three-time MVP")}
      </section>`;
  }

  // ---- Admin: Legacy Editor. Changes sit on top of the Nova legacy board; an empty box keeps the bot's number ----
  const LEGACY_TIERS = [["", "Auto (by points)"], ["hof", "Hall of Fame"], ["veteran", "Veteran (400+)"], ["allpro", "All-Pro (250+)"], ["pro", "Pro (100+)"], ["unranked", "Unranked"]];
  // (fused accounts as one row, so the editor's grey numbers are their joined totals)
  const novaBoardRows = () => legacyFuse(novaRawRows());
  // A player by any of their names (the board can use an older one: "biglester" is biglester1)
  const legacyKey = (n) => String((verifiedIdentity(n) || {}).name || aliasName(n)).toLowerCase();
  const novaBoardFind = (name) => {
    const typed = String(name || "").trim();
    if (!typed) return null;
    const rows = novaBoardRows();
    const near = legacyNearest(typed, rows.map((p) => p.name));
    return rows.find((p) => p.name.toLowerCase() === typed.toLowerCase()) || rows.find((p) => legacyKey(p.name) === legacyKey(typed)) || (near && rows.find((p) => p.name === near)) || null;
  };
  function legacyEditRow(e = {}) {
    const base = novaBoardFind(e.player) || {};
    const numBox = (name, label, max, val, ph) => `<label class="field lge-num"><span>${label}</span><input name="${name}" type="number" min="0" max="${max}" step="1" inputmode="numeric" value="${val ?? ""}" placeholder="${esc(String(ph ?? ""))}"></label>`;
    return `<div class="lge-row" data-lge-row>
      <label class="field lge-name"><span>Player</span><input name="player" list="lgePlayers" maxlength="60" value="${esc(e.player || "")}" placeholder="Roblox username"></label>
      ${numBox("score", "Points", 100000, e.score, base.score)}
      ${numBox("crowns", "Crowns", 999, e.crowns, base.crowns)}
      ${numBox("titles", "Titles", 999, e.titles, base.titles)}
      <label class="field lge-tier"><span>Tier</span><select name="tier">${LEGACY_TIERS.map(([v, l]) => `<option value="${v}"${(e.tier || "") === v ? " selected" : ""}>${l}</option>`).join("")}</select></label>
      <label class="lge-hide"><input type="checkbox" name="hide"${e.hide ? " checked" : ""}><span>Hide</span></label>
      <button type="button" class="lge-remove" data-lge-remove title="Remove this row" aria-label="Remove this row">&times;</button>
    </div>`;
  }
  function legacyAdminSection() {
    const edits = SAVED.legacyEdits || [];
    const board = novaBoardRows();
    return `
      <section>
        <div class="section-head section-head--left"><h2>Legacy Editor</h2></div>
        <form class="card admin-card lge" id="legacyForm" autocomplete="off">
          <p class="muted small admin-note">Change players on the Legacy rankings. Pick a player, then fill in only what you want to change: an empty box keeps what the Nova bot says (shown in grey). Set the tier to Hall of Fame to induct someone, or pick another tier to override theirs. Tick Hide to take a player off the board. A name that isn't on the board is added to it (give them points). The board re-orders by points.${board.length ? ` ${board.length} players are on the Nova board right now.` : " The Nova board can't be reached right now, so the current numbers aren't shown."}</p>
          <datalist id="lgePlayers">${board.map((p) => `<option value="${esc(p.name)}"></option>`).join("")}</datalist>
          <div class="lge-list" id="lgeList">${[...edits, {}].map(legacyEditRow).join("")}</div>
          <div class="admin-actions"><button type="button" class="btn" data-lge-add>+ Add a player</button><button class="btn btn-primary" type="submit">Save</button></div>
        </form>
      </section>`;
  }
  document.addEventListener("click", (e) => {
    const add = e.target.closest && e.target.closest("[data-lge-add]");
    if (add) { document.getElementById("lgeList").insertAdjacentHTML("beforeend", legacyEditRow()); document.querySelector("#lgeList [data-lge-row]:last-child input[name=player]").focus(); return; }
    const rm = e.target.closest && e.target.closest("[data-lge-remove]");
    if (rm) { const row = rm.closest("[data-lge-row]"), list = row.parentNode; row.remove(); if (!list.children.length) list.insertAdjacentHTML("beforeend", legacyEditRow()); }
  });
  // Picking a player shows their current Nova numbers in the empty boxes
  document.addEventListener("input", (e) => {
    if (!e.target.matches || !e.target.matches("[data-lge-row] input[name=player]")) return;
    const base = novaBoardFind(e.target.value) || {}, row = e.target.closest("[data-lge-row]");
    ["score", "crowns", "titles"].forEach((k) => { row.querySelector(`input[name=${k}]`).placeholder = base[k] ?? ""; });
  });
  function legacyFormList(form) {
    return [...form.querySelectorAll("[data-lge-row]")].map((row) => {
      const v = (n) => row.querySelector(`[name=${n}]`).value.trim();
      const e = { player: v("player") };
      if (!e.player) return null;
      ["score", "crowns", "titles"].forEach((k) => { if (v(k) !== "") e[k] = Number(v(k)); });
      if (v("tier")) e.tier = v("tier");
      if (row.querySelector("[name=hide]").checked) e.hide = true;
      // a row with nothing changed is dropped
      return Object.keys(e).length > 1 ? e : null;
    }).filter(Boolean);
  }

  // ---- Admin: Team Hall of Fame. The saved list replaces data.js teamHof; nothing saved = data.js ----
  // { team: { player: positions } }, the shape data.js uses
  function teamHofMap() {
    if (!Array.isArray(SAVED.teamHof)) return LEAGUE.teamHof || {};
    const out = {};
    SAVED.teamHof.forEach((e) => { if (e && e.team && e.player) (out[e.team] = out[e.team] || {})[e.player] = e.pos || ""; });
    return out;
  }
  const teamHofRows = () => Object.entries(teamHofMap()).flatMap(([team, list]) => Object.entries(list).map(([player, pos]) => ({ team, player, pos })));
  // A team's logo: today's team, else the old team's logo set here, else data.js pastTeams
  const teamHofLogo = (name) => { const t = teamByName(name); return t ? t.logo : (SAVED.pastLogos || {})[name] || (LEAGUE.pastTeams || {})[name] || ""; };
  // A logo that fails to load turns into the red "?" box
  const THF_IMG_ERR = "this.parentNode.classList.add('is-none');this.replaceWith('?')";
  // A logo box for each old team in the list: paste an image link (a Discord emoji link works)
  function teamHofLogoBoxes(teams) {
    if (!teams.length) return "";
    return `<div class="thf-logos">
      <div class="admin-subhead">Old team logos</div>
      <p class="muted small admin-note">These old teams' logo files are missing from the site, so their badges show only a code. Paste a picture link for any of them (right-click a Discord emoji, Copy Link, then paste). Leave a box empty to keep it as it is.</p>
      ${teams.map((n) => { const cur = (SAVED.pastLogos || {})[n] || ""; const logo = teamHofLogo(n); return `
        <label class="thf-logorow" data-thf-logo="${esc(n)}">
          <span class="thf-logo${logo ? "" : " is-none"}">${logo ? `<img src="${esc(logo)}" alt="" onerror="${THF_IMG_ERR}">` : "?"}</span>
          <span class="thf-logoname">${esc(n)}</span>
          <input type="url" name="logo" maxlength="2048" value="${esc(cur)}" placeholder="https://cdn.discordapp.com/emojis/….png">
        </label>`; }).join("")}
    </div>`;
  }
  function teamHofTeamNames() {
    const current = TEAMS.filter((t) => !t.disbanded).map((t) => t.name).sort((a, b) => a.localeCompare(b));
    const old = [...new Set([...Object.keys(LEAGUE.pastTeams || {}), ...Object.keys(LEAGUE.teamHof || {}), ...teamHofRows().map((r) => r.team), ...TEAMS.filter((t) => t.disbanded).map((t) => t.name)])]
      .filter((n) => !current.includes(n)).sort((a, b) => a.localeCompare(b));
    return { current, old };
  }
  function teamHofOptions(selected) {
    const { current, old } = teamHofTeamNames();
    const opt = (n) => `<option value="${esc(n)}"${n === selected ? " selected" : ""}>${esc(n)}</option>`;
    return `<optgroup label="Current teams">${current.map(opt).join("")}</optgroup><optgroup label="Old teams">${old.map(opt).join("")}</optgroup>`;
  }
  function teamHofRow(e = {}) {
    const logo = teamHofLogo(e.team || "");
    const now = !!teamByName(e.team || "");
    return `<div class="thf-row" data-thf-row>
      <span class="thf-logo${logo ? "" : " is-none"}" title="${logo ? "" : "No logo for this team"}">${logo ? `<img src="${esc(logo)}" alt="" onerror="${THF_IMG_ERR}">` : "?"}</span>
      <label class="field"><span>Team${e.team && !now ? ` <em class="thf-old">old team</em>` : ""}</span><select name="team"><option value="">Pick a team</option>${teamHofOptions(e.team || "")}</select></label>
      <label class="field"><span>Player</span><input name="player" list="thfPlayers" maxlength="60" value="${esc(e.player || "")}" placeholder="Roblox username"></label>
      <label class="field"><span>Positions</span><input name="pos" maxlength="30" value="${esc(e.pos || "")}" placeholder="QB/WR/DB"></label>
      <button type="button" class="lge-remove" data-thf-remove title="Remove" aria-label="Remove this entry">&times;</button>
    </div>`;
  }
  function teamHofAdminSection() {
    const rows = teamHofRows().sort((a, b) => a.team.localeCompare(b.team) || a.player.localeCompare(b.player));
    const { current, old } = teamHofTeamNames();
    const usedOld = [...new Set(rows.map((r) => r.team))].filter((n) => !current.includes(n));
    const people = [...new Set([...rows.map((r) => r.player), ...(verifiedRoster ? Object.values(verifiedRoster.teams).flat() : [])])].sort((a, b) => a.localeCompare(b));
    return `
      <section>
        <div class="section-head section-head--left"><h2>Team Hall of Fame</h2></div>
        <form class="card admin-card thf" id="teamHofForm" autocomplete="off">
          <p class="muted small admin-note">Each team's Hall of Fame shows on the player's profile as a team badge. Old teams that aren't in the league any more show as a code with no logo, so move their players to the team they are now. Change a row's team, or use Move below to move a whole old team at once. Changes show for everyone after you Save.${Array.isArray(SAVED.teamHof) ? "" : " <strong>Right now these come from the site file (data.js).</strong>"}</p>
          ${usedOld.length ? `<div class="thf-move">
            <span class="thf-move-label">Move every player from</span>
            <select data-thf-from>${usedOld.map((n) => `<option value="${esc(n)}">${esc(n)} (${rows.filter((r) => r.team === n).length})</option>`).join("")}</select>
            <span class="thf-move-label">to</span>
            <select data-thf-to>${current.map((n) => `<option value="${esc(n)}">${esc(n)}</option>`).join("")}</select>
            <button type="button" class="btn" data-thf-move>Move</button>
          </div>` : `<p class="thf-ok">Every team Hall of Fame entry is on a current team.</p>`}
          ${teamHofLogoBoxes([...new Set([...usedOld, ...Object.keys(SAVED.pastLogos || {})])].sort((a, b) => a.localeCompare(b)))}
          <div class="admin-subhead thf-entries-head">Entries</div>
          <datalist id="thfPlayers">${people.map((n) => `<option value="${esc(n)}"></option>`).join("")}</datalist>
          <div class="thf-list" id="thfList">${[...rows, {}].map(teamHofRow).join("")}</div>
          <div class="admin-actions">
            <button type="button" class="btn" data-thf-add>+ Add a player</button>
            <button class="btn btn-primary" type="submit">Save</button>
            ${Array.isArray(SAVED.teamHof) ? `<button type="button" class="btn btn-ghost" data-thf-reset>Reset to the site file</button>` : ""}
          </div>
        </form>
      </section>`;
  }
  const thfRefreshRow = (row) => {
    const team = row.querySelector("[name=team]").value, logo = teamHofLogo(team), box = row.querySelector(".thf-logo");
    box.className = `thf-logo${logo ? "" : " is-none"}`;
    box.innerHTML = logo ? `<img src="${esc(logo)}" alt="" onerror="${THF_IMG_ERR}">` : "?";
    const label = row.querySelector("[name=team]").closest("label").querySelector("span");
    label.innerHTML = `Team${team && !teamByName(team) ? ` <em class="thf-old">old team</em>` : ""}`;
  };
  document.addEventListener("change", (e) => { if (e.target.matches && e.target.matches("[data-thf-row] [name=team]")) thfRefreshRow(e.target.closest("[data-thf-row]")); });
  // A pasted logo link shows right away (and on the rows of that team)
  document.addEventListener("input", (e) => {
    if (!e.target.matches || !e.target.matches("[data-thf-logo] [name=logo]")) return;
    const row = e.target.closest("[data-thf-logo]"), team = row.dataset.thfLogo, link = e.target.value.trim();
    const show = /^https:\/\/\S+$/.test(link) ? link : teamHofLogo(team);
    const box = row.querySelector(".thf-logo");
    box.className = `thf-logo${show ? "" : " is-none"}`;
    box.innerHTML = show ? `<img src="${esc(show)}" alt="" onerror="${THF_IMG_ERR}">` : "?";
    document.querySelectorAll("[data-thf-row]").forEach((r) => {
      if (r.querySelector("[name=team]").value !== team) return;
      const b = r.querySelector(".thf-logo");
      b.className = `thf-logo${show ? "" : " is-none"}`;
      b.innerHTML = show ? `<img src="${esc(show)}" alt="" onerror="${THF_IMG_ERR}">` : "?";
    });
  });
  function teamHofFormLogos(form) {
    const out = {};
    form.querySelectorAll("[data-thf-logo]").forEach((row) => { const v = row.querySelector("[name=logo]").value.trim(); if (v) out[row.dataset.thfLogo] = v; });
    return out;
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-thf-add], [data-thf-remove], [data-thf-move], [data-thf-reset]");
    if (!t) return;
    const listEl = document.getElementById("thfList");
    if (t.matches("[data-thf-add]")) { listEl.insertAdjacentHTML("beforeend", teamHofRow()); listEl.lastElementChild.querySelector("select").focus(); }
    else if (t.matches("[data-thf-remove]")) { t.closest("[data-thf-row]").remove(); if (!listEl.children.length) listEl.insertAdjacentHTML("beforeend", teamHofRow()); }
    else if (t.matches("[data-thf-move]")) {
      const from = document.querySelector("[data-thf-from]").value, to = document.querySelector("[data-thf-to]").value;
      let n = 0;
      listEl.querySelectorAll("[data-thf-row]").forEach((row) => { const s = row.querySelector("[name=team]"); if (s.value === from) { s.value = to; thfRefreshRow(row); n++; } });
      adminFlash = `Moved ${n} player${n === 1 ? "" : "s"} from ${from} to ${to}. Press Save to keep it.`;
      const note = document.querySelector(".thf-move");
      note.insertAdjacentHTML("afterend", `<p class="thf-ok">${esc(adminFlash)}</p>`);
      adminFlash = "";
    } else if (t.matches("[data-thf-reset]")) {
      if (!confirm("Go back to the team Halls of Fame in the site file? Your saved changes here are dropped.")) return;
      adminSave(t, { action: "saveTeamHof", reset: true }, () => reloadWithFlash("The team Halls of Fame are back to the site file."));
    }
  });
  function teamHofFormList(form) {
    return [...form.querySelectorAll("[data-thf-row]")].map((row) => {
      const v = (n) => row.querySelector(`[name=${n}]`).value.trim();
      return { team: v("team"), player: v("player"), pos: v("pos") };
    }).filter((e) => e.team || e.player);
  }

  // ---- Admin: backups, restore, seasons ----
  const kb = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
  function downloadJson(name, data) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: "application/json" }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  function backupsAdminSection() {
    const owner = adminRole() === "owner";
    const seasons = Object.keys(SAVED.archive || {}).sort((a, b) => b - a);
    return `
      <section>
        <div class="section-head section-head--left"><h2>Backups</h2></div>
        <form class="card admin-card" id="backupForm" autocomplete="off">
          <p class="muted small admin-note">A backup is a copy of everything saved from this Admin page. One is made every day by itself, and before every restore or season archive. The newest 40 are kept.${owner ? " Restoring puts the site back to how it was in that backup (a backup of right now is made first, so a restore can be undone too)." : " Only an owner can restore one."}</p>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Note (optional)</span><input name="note" maxlength="120" placeholder="Before week 4 scores"></label>
            <button class="btn btn-primary" type="submit">Make a backup now</button>
            <button class="btn btn-ghost" type="button" data-lt="downloadNow">Download everything (JSON)</button>
          </div>
          ${owner ? `<div class="admin-fields"><label class="btn btn-ghost btn-sm">Restore from a downloaded file<input type="file" id="restoreFile" accept="application/json,.json" hidden></label></div>` : ""}
        </form>
        <div class="card list-card" id="backupList"><p class="muted admin-pad">Loading...</p></div>
      </section>
      <section>
        <div class="section-head section-head--left"><h2>Seasons</h2></div>
        ${owner ? `
        <form class="card admin-card" id="archiveForm" autocomplete="off">
          <p class="muted small admin-note">Archiving saves a season's results, schedule, stat fixes, transactions, playoffs and deadlines in the season archive. Tick <strong>Start a new season</strong> to also clear them off the current pages (a backup is made first).</p>
          <div class="admin-fields">
            <label class="field"><span>Season</span><input name="season" type="number" min="1" max="99" value="${esc(LEAGUE.season)}" required></label>
            <label class="ua-check"><input type="checkbox" name="clear"> Start a new season (clear the current one)</label>
            <button class="btn btn-primary" type="submit">Archive season</button>
          </div>
        </form>` : ""}
        <div class="card list-card">
          ${seasons.length ? seasons.map((s) => `
            <div class="list-row">
              <div><strong>Season ${esc(s)}</strong><div class="muted small">${(SAVED.archive[s].results || []).length} results &middot; archived ${esc(new Date(SAVED.archive[s].at).toLocaleDateString())}</div></div>
              <span>
                <button type="button" class="btn btn-ghost btn-sm" data-lt="archiveDownload" data-season="${esc(s)}">Download</button>
                ${owner ? `<button type="button" class="btn btn-ghost btn-sm" data-lt="archiveDelete" data-season="${esc(s)}">Delete</button>` : ""}
              </span>
            </div>`).join("") : `<p class="muted admin-pad">No archived seasons yet.</p>`}
        </div>
      </section>`;
  }
  async function loadBackups() {
    const box = document.getElementById("backupList");
    if (!box) return;
    try {
      const { backups } = await adminCall({ action: "listBackups" });
      if (!document.body.contains(box)) return;
      const owner = adminRole() === "owner";
      box.innerHTML = backups.length ? backups.map((b) => `
        <div class="list-row">
          <div><strong>${esc(new Date(b.at).toLocaleString())}</strong><div class="muted small">${esc(b.note)} &middot; by ${esc(b.by)} &middot; ${kb(b.size)}</div></div>
          <span>
            <button type="button" class="btn btn-ghost btn-sm" data-lt="backupDownload" data-id="${esc(b.id)}">Download</button>
            ${owner ? `<button type="button" class="btn btn-ghost btn-sm" data-lt="backupRestore" data-id="${esc(b.id)}" data-when="${esc(new Date(b.at).toLocaleString())}">Restore</button>` : ""}
          </span>
        </div>`).join("") : `<p class="muted admin-pad">No backups yet. The first daily one is made after the first save.</p>`;
    } catch (err) {
      box.innerHTML = `<p class="login-error admin-pad">${esc(err.message)}</p>`;
    }
  }

  // ---- Admin: staff roles and settings (owners) ----
  function staffAdminSection() {
    return `
      <section>
        <div class="section-head section-head--left"><h2>Staff &amp; Settings</h2></div>
        <form class="card admin-card" id="settingsForm" autocomplete="off">
          <p class="muted small admin-note">Who can sign in here is decided by Discord roles in the UFF server. <strong>Owners</strong> (the roles set on the server: Founder, Co-Founder, Board) can do everything. <strong>Admins</strong> can change everything except restoring backups, archiving seasons and these settings. <strong>Stats staff</strong> can only add scores, box scores, stat fixes, positions, streams and VODs. Paste Discord role IDs, separated by commas. Someone who loses the role is signed out within 10 minutes.</p>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Admin role IDs</span><input name="admin" id="setAdminRoles" placeholder="Loading..."></label>
          </div>
          <div class="admin-fields">
            <label class="field admin-grow"><span>Stats staff role IDs</span><input name="stats" id="setStatsRoles" placeholder="Loading..."></label>
          </div>
          <div class="admin-actions"><button class="btn btn-primary" type="submit">Save settings</button></div>
        </form>
      </section>
      ${activitySection(300)}`;
  }
  async function loadStaffSettings() {
    const a = document.getElementById("setAdminRoles");
    if (!a) return;
    try {
      const { settings } = await adminCall({ action: "whoami" });
      const roles = (settings && settings.roles) || {};
      a.value = (roles.admin || []).join(", "); a.placeholder = "";
      const s = document.getElementById("setStatsRoles"); s.value = (roles.stats || []).join(", "); s.placeholder = "";
    } catch (err) { adminError = err.message; }
  }

  async function leagueToolSubmit(form) {
    const f = new FormData(form), id = form.id, btn = form.querySelector("button[type=submit]");
    if (id === "prForm") {
      const list = lines(f.get("text")).map((l) => { const [team, note] = parts(l); return { team, note: note || "" }; });
      return adminSave(btn, { action: "savePowerRankings", list }, () => reloadWithFlash("Saved the power rankings. Everyone sees them now."));
    }
    if (id === "rvForm") {
      try {
        const list = lines(f.get("text")).map((l) => {
          const [pair, name, note] = parts(l), teams = pair.split(/\s+vs\.?\s+/i).map((x) => x.trim());
          if (teams.length !== 2) throw new Error(`"${l}" needs two teams with "vs" between them.`);
          return { teams, name: name || "", note: note || "" };
        });
        return adminSave(btn, { action: "saveRivalries", list }, () => reloadWithFlash("Saved the rivalries."));
      } catch (err) { adminError = err.message; return renderKeepScroll(); }
    }
    if (id === "legacyForm") {
      const list = legacyFormList(form);
      const twice = list.map((x) => legacyKey(x.player)).find((n, i, a) => a.indexOf(n) !== i);
      if (twice) { adminError = `${list.find((x) => legacyKey(x.player) === twice).player} is listed twice.`; return renderKeepScroll(); }
      const newcomer = list.find((x) => !x.hide && !novaBoardFind(x.player) && x.score === undefined && novaBoardRows().length);
      if (newcomer) { adminError = `${newcomer.player} isn't on the Nova board. Give them points to add them, or check the spelling.`; return renderKeepScroll(); }
      return adminSave(btn, { action: "saveLegacyEdits", list }, () => reloadWithFlash(`Saved ${list.length} legacy change${list.length === 1 ? "" : "s"}. Everyone sees them on the Legacy page now.`));
    }
    if (id === "bowlForm") {
      const { bowls, error } = bowlFormData(form);
      if (error) { adminError = error; return renderKeepScroll(); }
      return adminSave(btn, { action: "saveBowls", bowls }, () => reloadWithFlash(`Saved the United Flag Bowl history (${Object.values(bowls).filter((b) => !b.hide).length} bowls). It's on the Past Bowls page now.`));
    }
    if (id === "teamHofForm") {
      const list = teamHofFormList(form);
      const half = list.find((x) => !x.team || !x.player);
      if (half) { adminError = half.player ? `Pick a team for ${half.player}.` : `A ${half.team} row has no player name.`; return renderKeepScroll(); }
      const k = (x) => `${x.team}|${aliasName(x.player).toLowerCase()}`;
      const twice = list.find((x, i) => list.findIndex((y) => k(y) === k(x)) !== i);
      if (twice) { adminError = `${twice.player} is in the ${twice.team} Hall of Fame twice.`; return renderKeepScroll(); }
      const logos = teamHofFormLogos(form);
      const badLink = Object.entries(logos).find(([, u]) => !/^https:\/\/\S+$/.test(u));
      if (badLink) { adminError = `The ${badLink[0]} logo needs a link that starts with https://`; return renderKeepScroll(); }
      return adminSave(btn, { action: "saveTeamHof", list, logos }, () => reloadWithFlash(`Saved the team Halls of Fame (${list.length} entries). Everyone sees them now.`));
    }
    if (id === "hofForm") {
      const list = lines(f.get("text")).map((l) => { const [player, season, note] = parts(l); return { player, season: season ? Number(season) : undefined, note: note || "" }; });
      return adminSave(btn, { action: "saveHallOfFame", list }, () => reloadWithFlash("Saved the Hall of Fame."));
    }
    if (id === "backupForm") {
      return adminSave(btn, { action: "backupNow", note: String(f.get("note") || "").trim() || undefined }, () => { adminFlash = "Made a backup."; });
    }
    if (id === "archiveForm") {
      const season = Number(f.get("season")), clear = !!f.get("clear");
      let confirm = "";
      if (clear) {
        confirm = prompt(`This archives Season ${season} and CLEARS its results, schedule, stat fixes, transactions, playoffs and deadlines from the site so a new season can start.\n\nA backup is made first. Type ARCHIVE to go ahead.`) || "";
        if (confirm !== "ARCHIVE") return;
      } else if (!window.confirm(`Save a copy of Season ${season} in the archive? Nothing is cleared.`)) return;
      return adminSave(btn, { action: "archiveSeason", season, clear, confirm }, () => reloadWithFlash(`Archived Season ${season}.${clear ? " The current season is cleared." : ""}`));
    }
    if (id === "settingsForm") {
      const ids = (v) => String(v || "").split(/[\s,]+/).filter(Boolean);
      const bad = [...ids(f.get("admin")), ...ids(f.get("stats"))].filter((x) => !/^\d{17,20}$/.test(x));
      if (bad.length) { adminError = `These aren't Discord role IDs: ${esc(bad.join(", "))}`; return renderKeepScroll(); }
      return adminSave(btn, { action: "saveSettings", settings: { roles: { admin: ids(f.get("admin")), stats: ids(f.get("stats")) } } }, () => { adminFlash = "Saved the staff roles."; });
    }
  }
  async function leagueToolClick(t) {
    const d = t.dataset;
    try {
      if (d.lt === "downloadNow" || d.lt === "backupDownload") {
        t.disabled = true;
        const { backup } = await adminCall({ action: "getBackup", ...(d.id ? { id: d.id } : {}) });
        downloadJson(`uff-backup-${(backup.at || "").slice(0, 10) || "now"}.json`, backup);
        t.disabled = false;
        return;
      }
      if (d.lt === "archiveDownload") return downloadJson(`uff-season-${d.season}.json`, SAVED.archive[d.season]);
      if (d.lt === "backupRestore") {
        if (prompt(`Put the whole league back to the backup from ${d.when}? Everything saved after it is replaced (a backup of right now is made first).\n\nType RESTORE to go ahead.`) !== "RESTORE") return;
        return adminSave(t, { action: "restoreBackup", id: d.id, confirm: "RESTORE" }, (res) => reloadWithFlash(`Restored the backup from ${d.when}. To undo it, restore the "right before a restore" backup.`));
      }
      if (d.lt === "archiveDelete") {
        if (prompt(`Delete the Season ${d.season} archive? A backup is made first. Type DELETE to go ahead.`) !== "DELETE") return;
        return adminSave(t, { action: "deleteArchive", season: Number(d.season), confirm: "DELETE" }, () => reloadWithFlash(`Deleted the Season ${d.season} archive.`));
      }
    } catch (err) {
      t.disabled = false;
      adminError = err.message;
      renderKeepScroll();
    }
  }
  async function restoreFromFile(file) {
    let backup;
    try { backup = JSON.parse(await file.text()); } catch (e) { adminError = "That file isn't a backup."; return renderKeepScroll(); }
    if (prompt(`Replace the whole league with ${file.name}${backup.at ? ` (from ${new Date(backup.at).toLocaleString()})` : ""}? A backup of right now is made first.\n\nType RESTORE to go ahead.`) !== "RESTORE") return;
    return adminSave(null, { action: "restoreBackup", backup, confirm: "RESTORE" }, () => reloadWithFlash(`Restored ${file.name}.`));
  }

  // Shrink an uploaded logo so it stays small enough to save
  function shrinkImage(file, max = 256) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const s = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * s);
        c.height = Math.round(img.height * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(img.src);
        resolve(c.toDataURL("image/png"));
      };
      img.onerror = () => reject(new Error("That file isn't an image."));
      img.src = URL.createObjectURL(file);
    });
  }

  /* ---------- Build a Team: spin for legends, draft them into a 7v7 offense, play a 9-game season ---------- */

  const BT_SLOTS = [
    { id: "QB", label: "QB", side: "off", group: "QB", weight: 2 },
    { id: "WR1", label: "WR", side: "off", group: "WR" }, { id: "WR2", label: "WR", side: "off", group: "WR" },
    { id: "WR3", label: "WR", side: "off", group: "WR" }, { id: "WR4", label: "WR", side: "off", group: "WR" },
    { id: "WR5", label: "WR", side: "off", group: "WR" },
    { id: "TE", label: "TE", side: "off", group: "TE" }
  ];
  const BT_GROUPS = {
    QB: { cats: ["QB"], award: "QBOTY", side: "off" },
    WR: { cats: ["WR"], award: "WROTY", side: "off" },
    TE: { cats: ["TE"], award: "TEOTY", side: "off" }
  };
  // Who's in Build a Team, with hand-set ratings (keyed by lowercase league name; old names work too).
  // A position left out comes from the formula in legendRatings(), never above the player's hand-set best; {} = all formula.
  const BT_ROSTER = {
    // QB
    "dictator 10": { QB: 99 }, breakxu: { QB: 96 }, jvkethings: { QB: 95 }, biggiecheese: { QB: 94 }, hellraiser: { QB: 92 },
    exanious: { QB: 91 }, soto: { QB: 89 }, sk8erboy111: { QB: 87, WR: 82 }, wery: {}, discoversoul: {},
    // WR
    "lord 9": { WR: 99 }, n4w: { WR: 95 }, splndd: { WR: 93 }, kamil08: { WR: 92 }, coaserh: { WR: 90 }, "2kaiju": { WR: 89 },
    curfaw: { WR: 89 }, hurdle: { WR: 88 }, "130kami": { WR: 88 }, mr_devy1122: { WR: 87 }, xjupp: { WR: 86 }, yavientt: { WR: 86 },
    ast1: { WR: 94 }, fraeology: { WR: 85 }, kevskiiiiiii: { WR: 85 }, rosewood: { WR: 85 }, pravings: { WR: 85 },
    vboppppppppppp: { WR: 85 }, rcbkailer: { WR: 94 }, synappseuser: { WR: 83 }, stunaaaaaaaaaaaaa: { WR: 83 }, fooge: { WR: 82 },
    superkarbfulboy9999: { WR: 82 }, vampviolences: { WR: 80 }, gabe08130: { WR: 79 }, seaboy: { WR: 79 }, knql: { WR: 78 },
    jadnlations: { WR: 76 }, goatnotgood: { WR: 72 }, ewikoro: { WR: 70 }, galan: { WR: 65 },
    uufaailen: { WR: 64 }, lynnvxd: { WR: 64 }, descended: { WR: 64 }, "10": { WR: 64 }, "130": { WR: 64 }, bloodhill: { WR: 64 },
    influx: { WR: 64 }, shyne6712: { WR: 64 }, mar: { WR: 64 }, offline9178393958402: { WR: 64 }, reapadread: { WR: 64 },
    sinsession: { WR: 64 }, xoxo: { WR: 64 }, "シシシシシシシシシシシシシシシシ": { WR: 64 },
    // TE
    day: { TE: 99 }, elim: { TE: 98 }, shazam: { TE: 97 }, phentric: { TE: 90 }, ripburied: { TE: 88 }, liarliarliar: { WR: 64, TE: 87 },
    knqq: { TE: 83 }
  };
  // Chance (%) a spin offers at least one legend rated this OVR or better; OVRs between rows are filled in
  const BT_ODDS = {
    99: 3, 98: 4, 97: 5, 96: 6, 95: 7, 94: 9, 93: 11, 92: 13, 91: 15, 90: 18, 89: 22, 88: 26, 87: 30, 86: 35, 85: 40,
    84: 45, 83: 50, 82: 55, 81: 60, 80: 65, 79: 70, 78: 75, 77: 80, 76: 84, 75: 87, 72: 90, 71: 92, 70: 94, 66: 96,
    65: 97, 64: 98, 63: 99, 62: 99.5
  };
  const BT_GAMES = 9;
  const BT_RESPINS = 1;
  // Change the name to reset everyone's "Your best" (older bests don't carry over); the old ones are cleared off each device
  const BT_BEST_KEY = "uffBuildBest3";
  try { ["uffBuildBestOff9", "uffBuildBest2"].forEach((k) => localStorage.removeItem(k)); } catch (e) {}

  // BT_ROSTER with the overalls set on Admin -> Build a Team on top (null there = left out): Map(key -> { raw, set, edited })
  function btRoster() {
    const out = new Map(Object.entries(BT_ROSTER).map(([raw, set]) => [aliasName(raw).toLowerCase(), { raw, set, edited: false }]));
    Object.entries(SAVED.btRatings || {}).forEach(([raw, set]) => {
      const key = aliasName(raw).toLowerCase();
      if (!set) out.delete(key);
      else out.set(key, { raw, set, edited: true });
    });
    return out;
  }

  // Each Build a Team player's 60-99 rating at each position group, worked out once
  let btLegends = null;
  function legendRatings() {
    if (btLegends) return btLegends;
    const legacy = computeLegacy();
    const maxScore = Math.max(1, ...legacy.map((p) => p.score));
    // Where each player ranks (0 = lowest, 1 = best) in each All-Time stat tab, by FPTS
    const pct = {};
    Object.values(BT_GROUPS).flatMap((g) => g.cats).forEach((cat) => {
      const rows = statRowsFor(allTimeCat(cat), "alltime").filter((r) => (r.fpts || 0) > 0).sort((a, b) => a.fpts - b.fpts);
      pct[cat] = new Map(rows.map((r, i) => [r.player.toLowerCase(), rows.length > 1 ? i / (rows.length - 1) : 1]));
    });
    const legacyOf = new Map(legacy.map((p) => [aliasName(p.name).toLowerCase(), p]));
    btLegends = new Map();
    btRoster().forEach(({ raw, set, edited }, key) => {
      const p = legacyOf.get(key); // players who aren't on the Legacy list get no Legacy points
      const name = p ? p.name : aliasName(raw);
      const honors = Object.fromEntries(playerHonors(name, p).map((h) => [h.code, h.n]));
      const legacyPart = p ? 10 * Math.sqrt(p.score / maxScore) : 0;
      const top = Math.max(0, ...Object.values(set));
      const ratings = {};
      Object.entries(BT_GROUPS).forEach(([g, def]) => {
        if (g in set) return (ratings[g] = set[g]);
        const statPart = 20 * Math.max(0, ...def.cats.map((c, i) => (pct[c].get(key) || 0) * (i ? 0.8 : 1)));
        const awardPart = 6 * Math.min(2, honors[def.award] || 0);
        const sidePart = Math.min(3, 1.5 * ((honors.MVP || 0) + (def.side === "off" ? honors.OPOTY || 0 : honors.DPOTY || 0)));
        ratings[g] = Math.min(top || 99, Math.round(60 + statPart + awardPart + legacyPart + sidePart));
      });
      btLegends.set(key, { name, hof: p ? p.hof : false, tier: p && p.tier, ratings, set, edited });
    });
    return btLegends;
  }

  // BT_ODDS for any OVR, in between rows by straight line
  function btOddsAtLeast(ovr) {
    const rows = Object.keys(BT_ODDS).map(Number).sort((a, b) => a - b);
    if (ovr <= rows[0]) return ovr < rows[0] ? 100 : BT_ODDS[rows[0]];
    if (ovr >= rows[rows.length - 1]) return BT_ODDS[rows[rows.length - 1]];
    const hi = rows.find((r) => r >= ovr), lo = rows[rows.indexOf(hi) - 1];
    return hi === ovr ? BT_ODDS[hi] : BT_ODDS[lo] + ((BT_ODDS[hi] - BT_ODDS[lo]) * (ovr - lo)) / (hi - lo);
  }

  let bt = null; // the run in progress
  const btNew = () => ({ slots: {}, spin: null, choosing: null, respins: BT_RESPINS, result: null });
  const btOpen = (run) => BT_SLOTS.filter((s) => !run.slots[s.id]);
  const btUsedOn = (run, side) => new Set(BT_SLOTS.filter((s) => s.side === side && run.slots[s.id]).map((s) => run.slots[s.id]));
  // Open spots a legend can still take (once on offense, once on defense)
  const btSpotsFor = (run, key) => btOpen(run).filter((s) => !btUsedOn(run, s.side).has(key));
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const BT_OPTIONS = 6;
  // A legend's OVR for the spin: their best rating at a spot still open
  const btOfferOvr = (run, key) => Math.max(...btSpotsFor(run, key).map((s) => legendRatings().get(key).ratings[s.group]));
  function btSpin(run) {
    const byOvr = new Map();
    [...legendRatings().keys()].filter((k) => btSpotsFor(run, k).length).forEach((k) => {
      const o = btOfferOvr(run, k);
      byOvr.set(o, (byOvr.get(o) || []).concat(k));
    });
    const levels = [...byOvr.keys()].sort((a, b) => b - a);
    if (!levels.length) return null;
    // Each option rolls its own OVR, so a spin offers at least one that good at BT_ODDS's chance:
    // one roll reaches OVR o with chance 1 - (1 - odds)^(1/6)
    let reached = 0;
    const chance = levels.map((o, i) => {
      const atLeast = i === levels.length - 1 ? 1 : 1 - Math.pow(1 - btOddsAtLeast(o) / 100, 1 / BT_OPTIONS);
      const c = Math.max(0, atLeast - reached);
      reached = Math.max(reached, atLeast);
      return c;
    });
    const left = levels.map((o) => shuffle(byOvr.get(o).slice()));
    const options = [];
    const want = Math.min(BT_OPTIONS, left.flat().length);
    while (options.length < want) {
      // An OVR whose legends are all on this spin already rolls again
      const open = chance.map((c, i) => (left[i].length ? c : 0));
      let roll = Math.random() * open.reduce((a, b) => a + b, 0);
      const hit = open.findIndex((c) => c && (roll -= c) < 0);
      options.push(left[hit >= 0 ? hit : left.findIndex((l) => l.length)].pop());
    }
    run.spin = { options };
    run.choosing = null;
    return run.spin;
  }

  const btUnitOvr = (run, side) => {
    const slots = BT_SLOTS.filter((s) => s.side === side && run.slots[s.id]);
    const w = slots.reduce((n, s) => n + (s.weight || 1), 0);
    return w ? slots.reduce((n, s) => n + legendRatings().get(run.slots[s.id]).ratings[s.group] * (s.weight || 1), 0) / w : 0;
  };

  // The season: 9 games against random UFF teams (better lineups win more often, higher-ranked teams are harder to beat),
  // then the top 14 records make a bracket like the UFB: Sweet 14, Elite 8, Final 4 and the United Flag Bowl
  const BT_PLAYOFF_TEAMS = 14;
  const BT_ROUNDS = ["Sweet 14", "Elite 8", "Final 4", "United Flag Bowl"];
  // 1 v 16, 8 v 9, 5 v 12... so the top seeds meet as late as possible; each half is one side of the bracket.
  // With 14 teams there's no 15 or 16, so seeds 1 and 2 get a first-round bye.
  const BT_SEEDING = [1, 16, 8, 9, 5, 12, 4, 13, 6, 11, 3, 14, 7, 10, 2, 15];
  const BT_YOU = "Your Team";
  const BT_FINISH = ["Missed the playoffs", "Lost in the Sweet 14", "Lost in the Elite 8", "Lost in the Final 4", "Lost the United Flag Bowl", "United Flag Bowl Champions"];
  const BT_FINISH_SHORT = ["Missed playoffs", "Sweet 14", "Elite 8", "Final 4", "Runner-up", "Champion"];

  const rnd = (a, b) => a + Math.random() * (b - a);
  const poisson = (mean) => { let k = 0, p = Math.exp(-mean), s = p; const u = Math.random(); while (u > s && k < 20) { k++; p *= mean / k; s += p; } return k; };
  // n picks from a list without repeats, more likely the higher their weight
  const weightedPick = (list, n, weight) => list.map((x) => ({ x, k: Math.pow(Math.random(), 1 / Math.max(1e-6, weight(x))) }))
    .sort((a, b) => b.k - a.k).slice(0, n).map((o) => o.x);

  // Power Rankings #1 plays like an 85, the last-ranked team like a 74; a good or bad day is worth 1.5 either way
  const btLeague = () => {
    const order = powerRankingOrder().list.filter((t) => !t.disbanded);
    return order.map((t, i) => ({ name: t.name, rank: i + 1, rating: 85 - (11 * i) / Math.max(1, order.length - 1) }));
  };
  const btDay = () => rnd(-1.5, 1.5);
  const btWinChance = (a, b) => 1 / (1 + Math.exp(-(a - b) / 7));
  // Games between two UFF teams follow the Power Rankings more closely, so the top-ranked teams usually get the top seeds
  // (the #1 team is the #1 seed about 45% of the time and a top-4 seed about 85%)
  const btCpuChance = (a, b) => 1 / (1 + Math.exp(-(a - b) / 3));
  // Scores go up by touchdowns (7, or 6 when the extra point is missed)
  const btScore = () => {
    const hi = 21 + 7 * Math.floor(Math.random() * 5);
    const lo = Math.max(0, hi - 7 * (1 + Math.floor(Math.random() * 3)) - (Math.random() < 0.25 ? 1 : 0));
    return [hi, lo];
  };

  // One game's box score for your lineup. It's a 7v7 passing offense, so every touchdown is a passing TD;
  // the numbers follow real UFF games (about 100 passing yards per TD, roughly 30 yards a catch, 1-2 picks)
  function btGameStats(run, pts, win) {
    const L = legendRatings();
    const qb = L.get(run.slots.QB);
    const qbr = qb.ratings.QB;
    const catchers = BT_SLOTS.filter((s) => s.id !== "QB").map((s) => {
      const l = L.get(run.slots[s.id]);
      return { player: l.name, pos: s.label, r: l.ratings[s.group], tgt: 0, rec: 0, yds: 0, td: 0, drop: 0, lng: 0 };
    });
    const td = Math.ceil(pts / 7);
    const yds = Math.max(td * 20, Math.round(td * rnd(85, 120) + rnd(40, 160) * (0.8 + (qbr - 60) / 100)));
    const comp = Math.max(td, Math.round(yds / rnd(25, 33)), 1);
    const att = Math.max(comp, Math.round(comp / Math.min(0.92, 0.6 + (qbr - 60) * 0.005 + rnd(-0.06, 0.06))));
    const int = Math.min(att - comp, poisson(0.45 + Math.max(0, 95 - qbr) * 0.04 + (win ? 0 : 0.5)));

    // Who gets thrown to: better receivers see more of the ball (the TE a little less)
    const targets = [];
    for (let i = 0; i < att; i++) {
      let roll = Math.random() * catchers.reduce((n, c) => n + Math.exp((c.r - 80) / 10) * (c.pos === "TE" ? 0.8 : 1), 0);
      targets.push(catchers.find((c) => (roll -= Math.exp((c.r - 80) / 10) * (c.pos === "TE" ? 0.8 : 1)) < 0) || catchers[0]);
    }
    targets.forEach((c) => c.tgt++);
    const slots = targets.map((c, i) => ({ c, i }));
    const caught = weightedPick(slots, comp, (s) => 0.5 + (s.c.r - 60) / 60);
    const caughtSet = new Set(caught.map((s) => s.i));
    // Yards: each catch gets a share, then they're scaled to the game total
    const shares = caught.map((s) => rnd(0.25, 1.75) * (0.8 + (s.c.r - 60) / 100));
    const total = shares.reduce((a, b) => a + b, 0);
    let left = yds;
    const gains = shares.map((sh, i) => {
      const g = i === shares.length - 1 ? left : Math.max(1, Math.round((yds * sh) / total));
      left -= g;
      return g;
    });
    if (gains.length && gains[gains.length - 1] < 1) { gains[gains.indexOf(Math.max(...gains))] += gains[gains.length - 1] - 1; gains[gains.length - 1] = 1; }
    caught.forEach((s, i) => { s.yds = gains[i]; s.c.rec++; s.c.yds += gains[i]; s.c.lng = Math.max(s.c.lng, gains[i]); });
    // Touchdowns go to catches, the long ones more often
    weightedPick(caught, td, (s) => s.yds).forEach((s) => s.c.td++);
    // Some of the incompletions are drops (fewer for better hands)
    slots.filter((s) => !caughtSet.has(s.i)).forEach((s) => { if (Math.random() < Math.min(0.25, Math.max(0.03, 0.25 - (s.c.r - 60) * 0.005))) s.c.drop++; });

    return {
      passing: { player: qb.name, comp, att, yds, td, int, lng: Math.max(0, ...gains) },
      receiving: catchers.filter((c) => c.tgt).map(({ r, ...line }) => line)
    };
  }

  // One of your games against a team rated `opp.rating`
  function btGame(run, ovr, opp) {
    const win = Math.random() < btWinChance(ovr, opp.rating + btDay());
    const [hi, lo] = btScore();
    const us = win ? hi : lo, them = win ? lo : hi;
    return { team: opp.name, rank: opp.rank, seed: opp.seed, win, us, them, box: btGameStats(run, us, win) };
  }

  function btPlaySeason(run) {
    const ovr = btUnitOvr(run, "off");
    const league = btLeague();
    const games = shuffle(league.slice()).slice(0, BT_GAMES).map((o) => btGame(run, ovr, o));
    const wins = games.filter((g) => g.win).length;

    // Everyone else's season (their game against you counts as it went), so there are standings to seed from
    const vsYou = new Map(games.map((g) => [g.team, g.win ? 0 : 1]));
    const table = league.map((t) => {
      let w = vsYou.has(t.name) ? vsYou.get(t.name) : 0;
      const others = league.filter((o) => o !== t);
      for (let i = vsYou.has(t.name) ? 1 : 0; i < BT_GAMES; i++) {
        const o = others[Math.floor(Math.random() * others.length)];
        if (Math.random() < btCpuChance(t.rating + btDay(), o.rating + btDay())) w++;
      }
      return { ...t, w, l: BT_GAMES - w, tb: t.rating + rnd(0, 0.5) }; // same record: the higher-ranked team
    });
    const you = { name: BT_YOU, you: true, rating: ovr, w: wins, l: BT_GAMES - wins, tb: ovr + rnd(0, 0.5) };
    const standings = [...table, you].sort((a, b) => b.w - a.w || b.tb - a.tb);
    standings.forEach((t, i) => { t.seed = i + 1; });

    run.result = { ovr: Math.round(ovr), wins, losses: BT_GAMES - wins, games, standings, seed: you.seed, rounds: null, path: [], stage: 0 };
    run.reveal = 0;
    run.statTab = "reg";
    if (you.seed > BT_PLAYOFF_TEAMS) return btSaveBest(run);

    // The bracket: your games are played out with stats, the rest by team rating
    let alive = BT_SEEDING.map((s) => (s <= BT_PLAYOFF_TEAMS ? standings[s - 1] : null));
    const rounds = BT_ROUNDS.map((name, r) => {
      const round = { name, games: [] };
      const next = [];
      for (let k = 0; k < alive.length; k += 2) {
        const [a, b] = [alive[k], alive[k + 1]];
        let aWins, sa, sb;
        if (!b) {
          // A bye: straight into the next round
          round.games.push({ a: a.name, b: "", seedA: a.seed, seedB: "", sa: "", sb: "", bye: true });
          next.push(a);
          continue;
        }
        if (a.you || b.you) {
          const opp = a.you ? b : a;
          const g = btGame(run, ovr, opp);
          run.result.path.push({ ...g, round: name, r });
          aWins = a.you ? g.win : !g.win;
          [sa, sb] = a.you ? [g.us, g.them] : [g.them, g.us];
        } else {
          aWins = Math.random() < btCpuChance(a.rating + btDay(), b.rating + btDay());
          const [hi, lo] = btScore();
          [sa, sb] = aWins ? [hi, lo] : [lo, hi];
        }
        round.games.push({ a: a.name, b: b.name, seedA: a.seed, seedB: b.seed, sa, sb });
        next.push(aWins ? a : b);
      }
      alive = next;
      return round;
    });
    const last = run.result.path[run.result.path.length - 1];
    run.result.rounds = rounds;
    run.result.champion = alive[0].name;
    run.result.stage = last.win ? 5 : last.r + 1;
  }

  // Your best run on this device: deepest playoff finish, then most wins, then OVR (saved once the run is fully shown)
  function btSaveBest(run) {
    const r = run.result;
    try {
      const best = JSON.parse(localStorage.getItem(BT_BEST_KEY));
      const better = !best || r.stage > best.stage || (r.stage === best.stage && (r.wins > best.wins || (r.wins === best.wins && r.ovr > best.ovr)));
      if (better) localStorage.setItem(BT_BEST_KEY, JSON.stringify({ stage: r.stage, wins: r.wins, ovr: r.ovr }));
    } catch (e) {}
  }
  // How many bracket rounds are shown; everything is shown once it reaches the end (or you missed the playoffs)
  const btDone = (run) => !run.result.rounds || run.reveal >= BT_ROUNDS.length;
  // Playoff games of yours shown so far
  const btShownPath = (run) => run.result.path.filter((g) => g.r < run.reveal);

  // Season totals from a list of your games: { passing: [...], receiving: [...] }
  function btTotals(list) {
    const pass = new Map(), rec = new Map();
    list.forEach((g) => {
      const p = g.box.passing;
      addLine(pass.get(p.player) || pass.set(p.player, { player: p.player }).get(p.player), { ...p, gp: 1 });
      g.box.receiving.forEach((l) => addLine(rec.get(l.player) || rec.set(l.player, { player: l.player, pos: l.pos }).get(l.player), { ...l, gp: 1 }));
    });
    return { passing: [...pass.values()], receiving: [...rec.values()].sort((a, b) => b.yds - a.yds) };
  }
  // Season MVP: the most fantasy points over every game (same scoring as Award Candidates)
  function btMvp(run) {
    const all = btTotals(run.result.games.concat(run.result.path));
    const pts = [...all.passing.map((r) => ({ ...r, pos: "QB", pts: fantasyPoints("passing", r) })), ...all.receiving.map((r) => ({ ...r, pts: fantasyPoints("receiving", r) }))];
    return pts.sort((a, b) => b.pts - a.pts)[0];
  }

  // Only used by offline tests (window.UFF_TEST is never set on the real site)
  if (window.UFF_TEST) Object.assign(window.UFF_TEST, { legendRatings, btOddsAtLeast, btOfferOvr, btNew, btSpin, btSpotsFor, btOpen, btPlaySeason, btGameStats, btTotals, BT_SLOTS });

  const btRatingClass = (r) => (r >= 90 ? "elite" : r >= 80 ? "good" : r >= 70 ? "ok" : "low");

  function btResultText(run) {
    const r = run.result;
    const line = (s) => `${s.label} ${legendRatings().get(run.slots[s.id]).name} (${legendRatings().get(run.slots[s.id]).ratings[s.group]})`;
    const po = r.rounds ? ` · #${r.seed} seed · ${BT_FINISH[r.stage]}` : ` · ${BT_FINISH[0]}`;
    return [`UFF Build a Team: ${r.wins}-${r.losses}${po} | OVR ${r.ovr}`,
      BT_SLOTS.map(line).join(", "),
      "uffleague.github.io/#/build"].join("\n");
  }

  // The bracket as far as it's been played: rounds not reached yet show TBD
  function btBracket(run) {
    const r = run.result;
    const match = (g, ri) => {
      const known = ri <= run.reveal, played = ri < run.reveal;
      const win = played ? (g.bye || g.sa > g.sb ? "a" : "b") : "";
      const row = (s) => {
        if (g.bye && s === "b") return `<div class="match-team bt-bye"><span class="team-cell muted">Bye</span></div>`;
        const name = known ? g[s] : "";
        const seed = known ? (s === "a" ? g.seedA : g.seedB) : "";
        const you = name === BT_YOU;
        const tint = you ? { cls: "bt-you", style: "" } : teamTint(name);
        return `
          <div class="match-team ${tint.cls} ${win === s ? "win" : win ? "lose" : ""}" style="${tint.style}">
            ${you ? `<span class="team-cell"><img class="team-logo" src="${LEAGUE.brandLogo}" alt=""><span class="seed">${seed}</span><span>YOU</span></span>` : bracketTeam(name, seed)}
            <span class="match-score">${played ? (s === "a" ? g.sa : g.sb) : ""}</span>
          </div>`;
      };
      return `<div class="card match">${row("a")}${row("b")}</div>`;
    };
    const champ = `
      <div class="card bracket-champ ${btDone(run) && r.stage === 5 ? "bt-champ-you" : ""}">
        <span class="eyebrow">Champion</span>
        ${!btDone(run) ? `<span class="muted">To be decided</span>`
          : r.champion === BT_YOU ? `<span class="team-cell"><img class="team-logo" src="${LEAGUE.brandLogo}" alt=""><span>YOU</span></span>` : bracketTeam(r.champion)}
      </div>`;
    const po = { logo: (LEAGUE.bowlLogos || {})[LEAGUE.season] || "" };
    return bracketBoard(po, r.rounds, match, champ);
  }

  function btStatsSection(run) {
    const r = run.result;
    const shown = btShownPath(run);
    const tab = run.statTab === "po" && shown.length ? "po" : "reg";
    const t = btTotals(tab === "po" ? shown : r.games);
    const num = (v) => (v || 0).toLocaleString();
    return `
      <section class="card admin-card bt-stats">
        <div class="bt-stats-head">
          <span class="admin-subhead">Season Stats</span>
          <div class="hx-scope bt-scope" role="group" aria-label="Which games">
            <button type="button" class="${tab === "reg" ? "on" : ""}" data-bt-stats="reg" aria-pressed="${tab === "reg"}">Regular Season</button>
            <button type="button" class="${tab === "po" ? "on" : ""}" data-bt-stats="po" aria-pressed="${tab === "po"}" ${shown.length ? "" : "disabled"}>Playoffs${shown.length ? ` (${shown.length})` : ""}</button>
          </div>
        </div>
        <div class="table-scroll">
          <table class="tp-table">
            <thead><tr><th class="team-col">Passing</th><th>GP</th><th>CMP/ATT</th><th>YDS</th><th>TD</th><th>INT</th><th>CMP%</th><th>LNG</th></tr></thead>
            <tbody>${t.passing.map((p) => `
              <tr><td class="team-col"><strong>${esc(p.player)}</strong> <span class="muted small">QB</span></td><td>${p.gp}</td><td>${p.comp}/${p.att}</td><td>${num(p.yds)}</td><td>${p.td}</td><td>${p.int}</td>
                <td>${p.att ? ((p.comp / p.att) * 100).toFixed(1) : "0.0"}</td><td>${p.lng}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="table-scroll">
          <table class="tp-table">
            <thead><tr><th class="team-col">Receiving</th><th>GP</th><th>TGT</th><th>REC</th><th>YDS</th><th>TD</th><th>DROP</th><th>LNG</th></tr></thead>
            <tbody>${t.receiving.map((p) => `
              <tr><td class="team-col"><strong>${esc(p.player)}</strong> <span class="muted small">${p.pos}</span></td><td>${p.gp}</td><td>${p.tgt}</td><td>${p.rec}</td><td>${num(p.yds)}</td><td>${p.td}</td><td>${p.drop}</td><td>${p.lng}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>`;
  }

  function buildPage() {
    bt = bt || btNew();
    const legends = legendRatings();
    const filled = BT_SLOTS.length - btOpen(bt).length;
    let best = null;
    try { best = JSON.parse(localStorage.getItem(BT_BEST_KEY)); } catch (e) {}
    const badge = (l) => (l.hof ? `<span class="tier tier--hof">HOF</span>` : l.tier ? tierBadge(l.tier) : "");
    const slotRow = (s) => {
      const k = bt.slots[s.id];
      const l = k && legends.get(k);
      return `
        <div class="bt-slot ${l ? "filled" : ""}">
          <span class="bt-pos">${s.label}</span>
          ${l ? `<span class="bt-name">${esc(l.name)}</span><span class="bt-rating bt-rating--${btRatingClass(l.ratings[s.group])}">${l.ratings[s.group]}</span>` : `<span class="muted">Open</span>`}
        </div>`;
    };
    const unit = (side, title) => `
      <div class="bt-unit">
        <div class="admin-subhead admin-subhead--small">${title}${btUnitOvr(bt, side) ? `<span class="muted small">OVR ${Math.round(btUnitOvr(bt, side))}</span>` : ""}</div>
        ${BT_SLOTS.filter((s) => s.side === side).map(slotRow).join("")}
      </div>`;
    const gameRow = (g, label) => `
      <div class="bt-game ${g.win ? "win" : "loss"}" title="${esc(`${g.box.passing.player}: ${g.box.passing.comp}/${g.box.passing.att}, ${g.box.passing.yds} YDS, ${g.box.passing.td} TD, ${g.box.passing.int} INT`)}">
        <span class="bt-wl">${g.win ? "W" : "L"}</span>${anyTeamLogo(g.team)}${label}<span class="bt-opp">${esc(teamShort(g.team))}</span><span class="bt-score">${g.us}-${g.them}</span>
      </div>`;

    let panel, extra = "";
    if (bt.result) {
      const r = bt.result;
      const done = btDone(bt);
      const shown = btShownPath(bt);
      const lastShown = shown[shown.length - 1];
      const out = lastShown && !lastShown.win; // your loss has been shown
      // Your next round to play (a bye round counts: it moves you on without a game)
      const lastGame = r.path[r.path.length - 1];
      const nextRound = !out && lastGame && bt.reveal <= lastGame.r ? BT_ROUNDS[bt.reveal] : null;
      const bye = r.rounds && r.seed <= 2;
      const mvp = done && btMvp(bt);
      panel = `
        <div class="card admin-card bt-result">
          <span class="eyebrow">Your season</span>
          <div class="bt-record">${r.wins}-${r.losses}</div>
          <div class="bt-grade">${r.rounds ? `#${r.seed} seed &middot; ${bye ? "First-round bye" : r.seed <= 4 ? "Title contender" : r.seed <= 8 ? "In the field" : "Snuck in"}` : `#${r.seed} of ${r.standings.length} in the standings &middot; top ${BT_PLAYOFF_TEAMS} make it`}</div>
          <div class="muted">Offense OVR <strong>${r.ovr}</strong></div>
          ${done || out ? `<div class="bt-finish bt-finish--${r.stage === 5 ? "champ" : r.stage ? "out" : "miss"}">${r.stage === 5 ? icon("scores") : ""}${BT_FINISH[r.stage]}</div>` : ""}
          ${mvp ? `<div class="bt-mvp">Season MVP <strong>${esc(mvp.player)}</strong> <span class="muted small">${mvp.pos} &middot; ${fmtPts(mvp.pts)} fpts</span></div>` : ""}
          <div class="admin-subhead admin-subhead--small bt-sub">Regular Season</div>
          <div class="bt-games">${r.games.map((g) => gameRow(g, g.rank ? `<span class="seed">#${g.rank}</span>` : "")).join("")}</div>
          ${shown.length || (bye && bt.reveal) ? `
            <div class="admin-subhead admin-subhead--small bt-sub">Playoffs</div>
            <div class="bt-games bt-games--po">${bye ? `<div class="bt-po"><span class="bt-po-round">${BT_ROUNDS[0]}</span><div class="bt-game bt-game--bye"><span class="bt-wl">&ndash;</span><span class="bt-opp">First-round bye</span></div></div>` : ""}${shown.map((g) => `<div class="bt-po"><span class="bt-po-round">${g.round}</span>${gameRow(g, `<span class="seed">#${g.seed}</span>`)}</div>`).join("")}</div>` : ""}
          <div class="admin-actions">
            ${nextRound ? `<button class="btn btn-primary" id="btNext">Play the ${nextRound}</button><button class="btn btn-ghost" id="btSimAll">Sim to the end</button>`
              : !done ? `<button class="btn btn-primary" id="btSimAll">See who wins it all</button>`
              : `<button class="btn btn-primary" id="btAgain">Play again</button><button class="btn btn-ghost" id="btCopy">Copy result</button>`}
          </div>
        </div>`;
      extra = `
        ${r.rounds ? `
          <section class="bt-bracket">
            <div class="section-head section-head--left"><h2>${icon("playoff", "accent")} Playoffs</h2><span class="muted small">Top ${BT_PLAYOFF_TEAMS} records &middot; ${BT_ROUNDS.join(", ")}</span></div>
            ${btBracket(bt)}
          </section>` : ""}
        ${btStatsSection(bt)}`;
    } else if (!bt.spin) {
      panel = `
        <div class="card admin-card bt-spin-panel">
          <div class="bt-round">Pick ${filled + 1} of ${BT_SLOTS.length}</div>
          <p class="muted">Spin to get 6 legends, then draft one. The higher the rating, the rarer they are.</p>
          <button class="btn btn-primary bt-spin-btn" id="btSpin">Spin</button>
        </div>`;
    } else {
      const choosing = bt.choosing && legends.get(bt.choosing);
      panel = `
        <div class="card admin-card bt-spin-panel">
          <div class="bt-round">Pick ${filled + 1} of ${BT_SLOTS.length}</div>
          <div class="bt-options">
            ${bt.spin.options.map((k) => {
              const l = legends.get(k);
              const spots = btSpotsFor(bt, k);
              const top = [...new Map(spots.map((s) => [s.group, s])).values()]
                .map((s) => [s.label, l.ratings[s.group]])
                .sort((a, b) => b[1] - a[1]).slice(0, 3);
              return `
                <button type="button" class="bt-option ${bt.choosing === k ? "active" : ""}" data-bt-pick="${esc(k)}">
                  <span class="bt-option-name">${esc(l.name)} ${badge(l)}</span>
                  <span class="bt-option-ratings">${top.map(([p, r]) => `<span>${p} <b class="bt-rating--${btRatingClass(r)}">${r}</b></span>`).join("")}</span>
                </button>`;
            }).join("")}
          </div>
          ${choosing ? `
            <div class="bt-place">
              <div class="muted small">Put <strong>${esc(choosing.name)}</strong> at:</div>
              <div class="bt-place-spots">
                ${btSpotsFor(bt, bt.choosing)
                  .filter((s, i, all) => all.findIndex((x) => x.side === s.side && x.label === s.label) === i) // one button per kind of spot
                  .sort((a, b) => choosing.ratings[b.group] - choosing.ratings[a.group]).map((s) => `
                  <button type="button" class="btn btn-ghost btn-sm" data-bt-slot="${s.id}">${s.label} &middot; <b>${choosing.ratings[s.group]}</b></button>`).join("")}
              </div>
            </div>` : `<p class="muted small">Pick a legend, then choose their spot.</p>`}
          <div class="admin-actions">
            <button class="btn btn-ghost btn-sm" id="btRespin" ${bt.respins ? "" : "disabled"}>Re-spin (${bt.respins} left)</button>
          </div>
        </div>`;
    }

    return `
      <div class="wrap bt-page">
        <div class="page-head page-head--row">
          <div>
            <h1>Build a Team</h1>
            <p class="muted">Spin for legends, draft them into your 7v7 offense (QB, 5 WR, TE), play a ${BT_GAMES}-game season, then chase the United Flag Bowl through the Sweet 14, Elite 8 and Final 4.</p>
          </div>
          ${best && best.stage != null ? `<span class="pill">Your best: ${BT_FINISH_SHORT[best.stage]} &middot; ${best.wins}-${BT_GAMES - best.wins} &middot; OVR ${best.ovr}</span>` : ""}
        </div>
        <div class="bt-layout">
          <div>${panel}</div>
          <div class="card admin-card bt-roster">
            ${unit("off", "Offense")}
            ${filled && !bt.result ? `<button class="btn btn-ghost btn-sm" id="btReset">Start over</button>` : ""}
          </div>
        </div>
        ${extra}
      </div>`;
  }

  const placeholder = (title, sub) => () => `
    <div class="wrap">
      ${pageHead(title)}
      ${empty("Coming soon", sub)}
    </div>`;

  function notFound() {
    return `<div class="wrap">${empty("Page not found", '<a class="link" href="#/">Back to home</a>')}</div>`;
  }

  /* ---------- Franchise Mode: take over a UFF team. Set the lineup, sign free agents, make trades, play a
     10-week season and a playoff for the United Flag Bowl, then go again. Everything saves in this browser. ---------- */

  const FR_KEY = "uffFranchise1";
  const FR_WEEKS = 10, FR_PLAYOFF = 8, FR_MAX_ROSTER = 14, FR_MIN_ROSTER = 9, FR_DRAFT_ROUNDS = 10, FR_DEADLINE = 7;
  const FR_ROUNDS = ["Elite 8", "Final 4", "United Flag Bowl"];
  const FR_POS = ["QB", "WR", "TE", "DE", "LB", "DB"];
  const FR_OFF = [{ id: "QB", pos: "QB", w: 2 }, { id: "WR1", pos: "WR" }, { id: "WR2", pos: "WR" }, { id: "WR3", pos: "WR" }, { id: "WR4", pos: "WR" }, { id: "WR5", pos: "WR" }, { id: "TE", pos: "TE" }];
  // Defense: 1 DE, 1 LB, 5 DB (there used to be a second LB, "LB2"; saved franchises move to DB5 when opened)
  const FR_DEF = [{ id: "DE", pos: "DE" }, { id: "LB1", pos: "LB" }, { id: "DB1", pos: "DB" }, { id: "DB2", pos: "DB" }, { id: "DB3", pos: "DB" }, { id: "DB4", pos: "DB" }, { id: "DB5", pos: "DB" }];
  // Which all-time stat sheets a position's rating comes from (a sheet for a nearby position counts for less)
  const FR_CATS = { QB: [["QB", 1]], WR: [["WR", 1], ["TE", 0.85]], TE: [["TE", 1], ["WR", 0.85]], DE: [["DE", 1], ["Tackles", 0.7]], LB: [["LB", 1], ["Tackles", 0.9], ["DB", 0.7]], DB: [["DB", 1], ["LB", 0.75]] };
  const FR_DIFF = { easy: ["Easy", 0.85], normal: ["Normal", 1], hard: ["Hard", 1.15] };
  const FR_CAPS = [100, 125, 150];
  const frHash = (s) => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const frSalary = (ovr) => Math.round((0.6 + 26 * Math.pow(Math.max(0, ovr - 58) / 41, 2.4)) * 10) / 10;
  const frMoney = (m) => `${(Math.round(m * 10) / 10).toLocaleString()}M`;
  const frValue = (p) => Math.exp((p.ovr - 60) / 8);
  const frOvrClass = (r) => (r >= 90 ? "elite" : r >= 80 ? "good" : r >= 70 ? "ok" : "low");

  // Every player's 55-99 rating at each position, from two things only: all-time stats and past awards.
  //  Stats (up to +32): where they rank in that position's All-Time stat tab by fantasy points, blended with how close
  //    their career total is to the leader's (a nearby position's tab counts for less, see FR_CATS).
  //  Awards (up to +16): that position's award of the year (QBOTY, WROTY ...), MVP, OPOTY / DPOTY, UFB MVP,
  //    All-Flag teams, ROTY / MIPOTY and the Hall of Fame.
  const FR_AWARD = { QB: "QBOTY", WR: "WROTY", TE: "TEOTY", DE: "DEOTY", LB: "LBOTY", DB: "DBOTY" };
  const FR_SIDE_AWARD = { QB: "OPOTY", WR: "OPOTY", TE: "OPOTY", DE: "DPOTY", LB: "DPOTY", DB: "DPOTY" };
  let frRateCache = null;
  function frRatings() {
    if (frRateCache) return frRateCache;
    const pct = {}, names = new Map();
    ["QB", "WR", "TE", "DE", "LB", "DB", "Tackles"].forEach((cat) => {
      const c = allTimeCat(cat);
      if (!c) return (pct[cat] = new Map());
      const rows = statRowsFor(c, "alltime").filter((r) => (r.fpts || 0) > 0).sort((a, b) => a.fpts - b.fpts);
      const top = rows.length ? rows[rows.length - 1].fpts : 1;
      pct[cat] = new Map(rows.map((r, i) => {
        const nm = aliasName(r.player);
        names.set(nm.toLowerCase(), nm);
        const rank = rows.length > 1 ? i / (rows.length - 1) : 1;
        return [nm.toLowerCase(), 0.6 * rank + 0.4 * Math.sqrt(r.fpts / top)];
      }));
    });
    const legacy = new Map(computeLegacy().map((p) => [aliasName(p.name).toLowerCase(), p]));
    const hofNames = new Set([...(LEAGUE.legacy.hallOfFame || []), ...(LEAGUE.legacy.boardHallOfFame || [])].map((n) => aliasName(n).toLowerCase()));
    // Overalls set by hand on Admin -> Franchise Mode (only the positions set there)
    const set = new Map();
    Object.entries(SAVED.frRatings || {}).forEach(([raw, r]) => {
      if (r && typeof r === "object") set.set(String(aliasName(raw)).toLowerCase(), { name: aliasName(raw), r });
    });
    const auto = (name) => {
      name = String(name);
      const key = String(aliasName(name)).toLowerCase();
      const leg = legacy.get(key);
      const won = Object.fromEntries(playerHonors(leg ? leg.name : name, leg).map((h) => [h.code, h.n]));
      const n = (code, max) => Math.min(max, won[code] || 0);
      const stat = Object.fromEntries(FR_POS.map((pos) => [pos, Math.max(0, ...FR_CATS[pos].map(([c, w]) => ((pct[c] && pct[c].get(key)) || 0) * w))]));
      // Award of the year at this position (a nearby position's counts for less)
      const posAward = Object.fromEntries(FR_POS.map((pos) => [pos, Math.max(0, ...FR_CATS[pos].map(([c, w]) => (FR_AWARD[c] ? 4 * w * n(FR_AWARD[c], 3) : 0)))]));
      // MVP, All-Flag, Hall of Fame ... count at the positions they actually played (all of them if there's no stat line)
      const played = FR_POS.filter((pos) => stat[pos] > 0 || posAward[pos] > 0);
      const common = 3 * n("MVP", 2) + 2 * n("UFB_MVP", 2) + Math.min(4, 1.5 * (won.FIRST_TEAM || 0) + 0.75 * (won.SECOND_TEAM || 0) + 0.5 * (won.THIRD_TEAM || 0))
        + n("ROTY", 1) + n("MIPOTY", 1) + (hofNames.has(key) || (leg && leg.hof) ? 3 : 0);
      const r = {};
      FR_POS.forEach((pos) => {
        const counts = !played.length || played.includes(pos);
        const awards = Math.min(16, posAward[pos] + (counts ? common + 2 * n(FR_SIDE_AWARD[pos], 2) : 0));
        r[pos] = Math.round(Math.min(99, Math.max(55, 56 + 32 * stat[pos] + awards)));
      });
      return r;
    };
    const editOf = (name) => set.get(String(aliasName(String(name))).toLowerCase()) || null;
    const rate = (name) => {
      const r = auto(name), e = editOf(name);
      if (e) FR_POS.forEach((p) => { if (Number.isFinite(Number(e.r[p]))) r[p] = Math.max(55, Math.min(99, Math.round(Number(e.r[p])))); });
      return r;
    };
    set.forEach((e) => names.set(e.name.toLowerCase(), e.name)); // a hand-rated player is in the player pool even without stats
    // Every account in the verified Nova roster is eligible for Franchise Mode, even
    // when they have not appeared in an official box score or an all-time sheet yet.
    // Their position ratings start at the neutral floor and improve as league data is added.
    verifiedNames.forEach((p) => names.set(p.name.toLowerCase(), p.name));
    frRateCache = { rate, auto, set, editOf, names: [...names.values()] };
    return frRateCache;
  }
  // What an admin edit looks like on a player (so a franchise in progress picks up each new edit once)
  const frEditSig = (name) => { const e = frRatings().editOf(name); return e ? JSON.stringify(FR_POS.filter((p) => p in e.r).map((p) => [p, e.r[p]])) : ""; };
  // Franchises already in progress: put each new admin edit on the player (positions an edit stops covering go back to the formula)
  function frSyncEdits() {
    if (!fr || !fr.players) return;
    let changed = false;
    Object.values(fr.players).forEach((p) => {
      const sig = frEditSig(p.name);
      if (sig === (p.es || "")) return;
      const before = p.es ? JSON.parse(p.es) : [], e = frRatings().editOf(p.name), base = frRatings().auto(p.name);
      before.forEach(([pos]) => { if (!e || !(pos in e.r)) p.r[pos] = base[pos]; });
      if (e) FR_POS.forEach((pos) => { if (pos in e.r) p.r[pos] = frRatings().rate(p.name)[pos]; });
      p.pos = FR_POS.reduce((b, x) => (p.r[x] > p.r[b] ? x : b), p.pos);
      p.ovr = p.r[p.pos];
      p.sal = frSalary(p.ovr);
      p.es = sig;
      changed = true;
    });
    if (changed) frSave();
  }
  // Franchise Mode is its own sandbox. It can include the current league plus the
  // four Season VIII expansion/returning franchises without changing official
  // standings, schedules, or the public TEAMS data used elsewhere on the site.
  const FR_EXTRA_TEAM_INFO = [
    { name: "Tampa Bay Blackjacks", code: "TBB", color: "#1f4e79", color2: "#f6c945" },
    { name: "Sunny Isle Sea Serpents", code: "SIS", color: "#087f8c", color2: "#f4d35e" },
    { name: "Vice City Makos", code: "VCM", color: "#6d28d9", color2: "#00d4ff" },
    { name: "Oklahoma City Warriors", code: "OKC", color: "#0f766e", color2: "#f97316" }
  ];
  const frExtraTeam = (info) => ({ ...info, slug: slug(info.name), logo: (LEAGUE.pastTeams || {})[info.name] || "", w: 0, l: 0, pf: 0, pa: 0, streak: "-" });
  const frTeamInfo = (name) => TEAMS.find((t) => t.name === name) || FR_EXTRA_TEAM_INFO.map(frExtraTeam).find((t) => t.name === name) || null;
  const frActiveTeams = () => [
    ...expectedRosterTeams.map((n) => TEAMS.find((t) => t.name === n)).filter((t) => t && !t.disbanded),
    ...FR_EXTRA_TEAM_INFO.map(frExtraTeam)
  ];
  // ROSTERS is a Map when the verified Nova snapshot is unavailable. Use its
  // values rather than spreading [playerKey, displayName] entries into aliasName.
  const frRealRoster = (t) => {
    const source = verifiedRoster
      ? (verifiedRoster.teams[t.name] || []).slice()
      : ROSTERS[t.slug] instanceof Map
        ? [...ROSTERS[t.slug].values()]
        : [...(ROSTERS[t.slug] || [])];
    return source.map((n) => aliasName(typeof n === "string" ? n : n && n.name ? n.name : "")).filter(Boolean);
  };
  function frMakePlayer(fr, name) {
    const r = frRatings().rate(name);
    const pos = FR_POS.reduce((b, p) => (r[p] > r[b] ? p : b), "QB");
    const id = `p${fr.nextId++}`;
    fr.players[id] = { id, name, r, pos, ovr: r[pos], sal: frSalary(r[pos]), es: frEditSig(name) };
    return id;
  }

  let fr = null; // the franchise in progress
  const frUi = { tab: "play", tradeWith: "", give: new Set(), get: new Set(), faPos: "all", draftPos: "all", msg: "", setup: { mode: "real", cap: true, capSize: 125, diff: "normal", deadline: true } };
  function frLoad() {
    if (fr) return fr;
    try { const s = JSON.parse(localStorage.getItem(FR_KEY)); if (s && s.v === 1 && s.teams && s.players) fr = s; } catch (e) {}
    if (fr) {
      // Older saves predate Head-to-Head. Add the exhibition ledger without touching season data.
      fr.versus ||= { homeTeam: fr.me, awayTeam: fr.teams.find((t) => t.name !== fr.me)?.name || "", homeName: "Player 1", awayName: "Player 2", games: [], last: null };
      fr.versus.games ||= [];
      fr.versus.homeTeam ||= fr.me;
      fr.versus.awayTeam ||= fr.teams.find((t) => t.name !== fr.me)?.name || "";
      fr.versus.homeName ||= "Player 1";
      fr.versus.awayName ||= "Player 2";
    }
    return fr;
  }
  function frSave() { try { localStorage.setItem(FR_KEY, JSON.stringify(fr)); } catch (e) { frUi.msg = "This browser couldn't save your franchise (storage is full or blocked)."; } }
  const frTeam = (name) => fr.teams.find((t) => t.name === name);
  const frMe = () => frTeam(fr.me);
  const frP = (id) => fr.players[id];
  function frVersusState() {
    const v = fr.versus || (fr.versus = { homeTeam: fr.me, awayTeam: "", homeName: "Player 1", awayName: "Player 2", games: [], last: null });
    v.games ||= [];
    v.homeTeam ||= fr.me;
    v.awayTeam ||= fr.teams.find((t) => t.name !== v.homeTeam)?.name || "";
    v.homeName ||= "Player 1";
    v.awayName ||= "Player 2";
    if (!frTeam(v.homeTeam)) v.homeTeam = fr.me;
    if (!frTeam(v.awayTeam) || v.awayTeam === v.homeTeam) v.awayTeam = fr.teams.find((t) => t.name !== v.homeTeam)?.name || "";
    return v;
  }
  const frPayroll = (tm) => tm.roster.reduce((n, id) => n + frP(id).sal, 0);
  const frCapRoom = (tm) => (fr.settings.cap ? fr.settings.capSize - frPayroll(tm) : Infinity);
  const frFreeAgents = () => { const on = new Set(fr.teams.flatMap((t) => t.roster)); return Object.values(fr.players).filter((p) => !on.has(p.id)).sort((a, b) => b.ovr - a.ovr); };
  // Injuries: fr.inj[id] = games still to miss. Turned off (league owner's call): nobody gets hurt, and injuries
  // already saved in a franchise are ignored. Set to true to bring them back.
  const FR_INJURIES = false;
  const frHurt = (id) => FR_INJURIES && !!(fr && fr.inj && fr.inj[id] > 0);
  const frHurtTag = (id) => (frHurt(id) ? `<span class="fr-inj" title="Injured">OUT ${fr.inj[id]}</span>` : "");
  const frTeamOf = (id) => (fr.teams.find((t) => t.roster.includes(id)) || {}).name || "";
  // Fantasy-style points for awards and Player of the Week
  const frOffPts = (s) => (s.pyds || 0) * 0.04 + (s.ptd || 0) * 4 - (s.int || 0) * 2 + (s.ryds || 0) * 0.1 + (s.rtd || 0) * 6 + (s.rec || 0) * 0.5;
  const frDefPts = (s) => (s.tak || 0) + (s.sck || 0) * 3 + (s.dint || 0) * 5;
  const frPts = (s) => frOffPts(s) + frDefPts(s);
  function frLineOf(s) {
    const parts = [];
    if (s.att) parts.push(`${s.comp}/${s.att} · ${s.pyds} yds · ${s.ptd} TD · ${s.int} INT`);
    if (s.rec) parts.push(`${s.rec} rec · ${s.ryds} yds · ${s.rtd} TD`);
    if (s.tak || s.sck || s.dint) parts.push(`${s.tak} tkl · ${s.sck} sck · ${s.dint} INT`);
    return parts.join(" · ");
  }
  // The best (healthy if possible) player left on a roster for a spot
  const frBestFor = (tm, pos, used) => {
    const pool = tm.roster.filter((id) => !used.has(id)), healthy = pool.filter((id) => !frHurt(id));
    return (healthy.length ? healthy : pool).sort((a, b) => frP(b).r[pos] - frP(a).r[pos])[0];
  };

  function frNew(teamName, setup) {
    fr = { v: 1, me: teamName, season: 1, week: 0, settings: { cap: setup.cap, capSize: setup.capSize, diff: setup.diff, deadline: setup.deadline }, nextId: 1, players: {}, teams: [], schedule: [], results: [], stats: {}, news: [], last: null, playoffs: null, history: [], draft: null,
      versus: { homeTeam: teamName, awayTeam: "", homeName: "Player 1", awayName: "Player 2", games: [], last: null } };
    const taken = new Set();
    const add = (name) => { const k = name.toLowerCase(); if (!name || taken.has(k)) return null; taken.add(k); return frMakePlayer(fr, name); };
    fr.teams = frActiveTeams().map((t) => ({ name: t.name, roster: [], lineup: {}, w: 0, l: 0, pf: 0, pa: 0 }));
    const real = new Map(frActiveTeams().map((t) => [t.name, frRealRoster(t)]));
    if (setup.mode === "real") fr.teams.forEach((tm) => { tm.roster = real.get(tm.name).map(add).filter(Boolean); });
    else real.forEach((list) => list.forEach(add)); // drafted later: everyone starts in the pool
    // Everyone else with an all-time stat line is a free agent
    frRatings().names.forEach(add);
    // Keep the pool to the best few hundred so saves stay small
    const keep = new Set(fr.teams.flatMap((t) => t.roster));
    // Do not prune a verified UFF account from the free-agent pool. This makes
    // every verified server member draftable/signable, including rookies with no stats.
    const verifiedPool = new Set([...verifiedNames.values()].map((p) => p.name.toLowerCase()));
    Object.values(fr.players).forEach((p) => { if (verifiedPool.has(p.name.toLowerCase())) keep.add(p.id); });
    // (the best 220 free agents, plus 100 bench-level ones so short rosters have fill-ins)
    const rest = Object.values(fr.players).filter((p) => !keep.has(p.id)).sort((a, b) => b.ovr - a.ovr);
    const bench = new Set(shuffle(rest.slice(220)).slice(0, 100).map((p) => p.id));
    rest.slice(220).forEach((p) => { if (!bench.has(p.id)) delete fr.players[p.id]; });
    if (setup.mode === "draft") {
      const order = shuffle(fr.teams.map((t) => t.name));
      fr.draft = { order, pick: 0, total: order.length * FR_DRAFT_ROUNDS, log: [] };
      frDraftAuto();
    } else frStartSeason();
    frUi.tab = "play";
    frSave();
  }

  // Short rosters (and every AI team) get free agents until they have a starting group
  function frFillRosters(includeMe) {
    fr.teams.forEach((tm) => {
      if (tm.name === fr.me && !includeMe) return;
      while (tm.roster.length < FR_MIN_ROSTER) {
        // Fill-ins are bench-level players (75 or lower), picked at random from the better ones
        const need = FR_POS.find((pos) => !tm.roster.some((id) => frP(id).pos === pos)) || null;
        const pool = frFreeAgents().filter((p) => p.ovr <= 75 && (!fr.settings.cap || p.sal <= Math.max(1, frCapRoom(tm))));
        const choose = (list) => list.slice(0, 12)[Math.floor(Math.random() * Math.min(12, list.length))];
        const pick = (need && choose(pool.filter((p) => p.pos === need))) || choose(pool) || frFreeAgents().slice(-1)[0];
        if (!pick) break;
        tm.roster.push(pick.id);
      }
    });
  }
  // The best lineup from a roster: QB first, then the rest of the offense, then the defense (a player can play both ways)
  function frAutoLineup(tm) {
    const lu = {};
    [FR_OFF, FR_DEF].forEach((slots) => {
      const used = new Set();
      [...slots].sort((a, b) => (b.w || 1) - (a.w || 1)).forEach((s) => {
        const best = frBestFor(tm, s.pos, used);
        if (best) { lu[s.id] = best; used.add(best); }
      });
    });
    tm.lineup = lu;
  }
  // The lineup that actually plays: injured starters sit and the best healthy player left takes the spot
  function frGameLineup(tm) {
    const lu = { ...(tm.lineup || {}) };
    [FR_OFF, FR_DEF].forEach((slots) => {
      const used = new Set(slots.map((s) => lu[s.id]).filter((id) => id && !frHurt(id)));
      slots.forEach((s) => {
        if (lu[s.id] && !frHurt(lu[s.id])) return;
        const best = tm.roster.filter((id) => !used.has(id) && !frHurt(id)).sort((a, b) => frP(b).r[s.pos] - frP(a).r[s.pos])[0];
        if (best) { lu[s.id] = best; used.add(best); } else if (lu[s.id]) used.add(lu[s.id]); // nobody healthy left: he plays hurt
      });
    });
    return lu;
  }
  // Players who left are taken out of the lineup and the open spots filled with the best player left
  function frFixLineup(tm) {
    const lu = tm.lineup || {};
    Object.keys(lu).forEach((k) => { if (!tm.roster.includes(lu[k])) delete lu[k]; });
    [FR_OFF, FR_DEF].forEach((slots) => {
      const used = new Set(slots.map((s) => lu[s.id]).filter(Boolean));
      slots.forEach((s) => {
        if (lu[s.id]) return;
        const best = frBestFor(tm, s.pos, used);
        if (best) { lu[s.id] = best; used.add(best); }
      });
    });
    tm.lineup = lu;
  }
  function frRatingOf(tm) {
    const lu = tm.lineup || {};
    const unit = (slots) => { const w = slots.reduce((n, s) => n + (s.w || 1), 0); return slots.reduce((n, s) => n + (lu[s.id] ? frP(lu[s.id]).r[s.pos] : 48) * (s.w || 1), 0) / w; };
    const off = unit(FR_OFF), def = unit(FR_DEF);
    return { off, def, ovr: Math.round(off * 0.55 + def * 0.45) };
  }
  function frSchedule(names) {
    const list = shuffle(names.slice());
    if (list.length % 2) list.push(null);
    const n = list.length, weeks = [];
    for (let r = 0; r < Math.min(FR_WEEKS, n - 1); r++) {
      const games = [];
      for (let i = 0; i < n / 2; i++) {
        const a = list[i], b = list[n - 1 - i];
        if (a && b) games.push((r + i) % 2 ? { h: a, a: b } : { h: b, a });
      }
      weeks.push(shuffle(games));
      list.splice(1, 0, list.pop());
    }
    return weeks;
  }
  function frStartSeason() {
    frFillRosters(true);
    fr.teams.forEach((tm) => { tm.w = tm.l = tm.pf = tm.pa = 0; if (tm.name === fr.me && Object.keys(tm.lineup || {}).length) frFixLineup(tm); else frAutoLineup(tm); });
    fr.schedule = frSchedule(fr.teams.map((t) => t.name));
    fr.results = [];
    fr.stats = {};
    fr.week = 0;
    fr.last = null;
    fr.playoffs = null;
    fr.inj = {}; fr.injNew = {}; fr.offer = null; fr.pr = null; fr.prPrev = null; // everyone heals over the offseason
    fr.news = [`Season ${fr.season} is here. ${fr.teams.length} teams, ${fr.schedule.length} weeks, then the top ${FR_PLAYOFF} play for the United Flag Bowl.`];
    frAiOffseason();
  }

  /* --- the game --- */
  const frStat = (ctx, id) => (ctx.st[id] = ctx.st[id] || { comp: 0, att: 0, pyds: 0, ptd: 0, int: 0, sk: 0, rec: 0, ryds: 0, rtd: 0, tak: 0, sck: 0, dint: 0 });
  const frPick = (ids, weight) => { const list = ids.filter(Boolean); if (!list.length) return null; let roll = Math.random() * list.reduce((n, id) => n + weight(id), 0); return list.find((id) => (roll -= weight(id)) < 0) || list[0]; };
  function frSimGame(home, away, detail) {
    const tms = [frTeam(home), frTeam(away)];
    tms.forEach((tm) => (tm.name === fr.me ? frFixLineup(tm) : frAutoLineup(tm)));
    const lus = tms.map(frGameLineup); // injured starters sit this one out
    // Every game each side has a good or bad day (about ±4 either way), so a better team can still lose
    const form = () => (Math.random() + Math.random() + Math.random() - 1.5) * 5;
    const rt = lus.map((lineup) => frRatingOf({ lineup })).map((r) => { const f = form(); return { ...r, off: r.off + f, def: r.def + f }; });
    const ctx = { s: [0, 0], plays: [], st: {} };
    const nm = (id) => (id ? frP(id).name : "a teammate");
    const offense = (i) => FR_OFF.filter((s) => s.pos !== "QB").map((s) => lus[i][s.id]).filter(Boolean);
    const defense = (i) => FR_DEF.map((s) => lus[i][s.id]).filter(Boolean);
    const recW = (i) => (id) => Math.exp((frP(id).r[frP(id).pos === "TE" ? "TE" : "WR"] - 75) / 8);
    const tackW = (id) => ({ LB: 1.4, DB: 1, DE: 0.6 }[frP(id).pos] || 0.8);
    const intW = (id) => ({ DB: 1.3, LB: 0.8 }[frP(id).pos] || 0.3) * Math.exp((frP(id).r.DB - 75) / 10);
    const drive = (i) => {
      const o = rt[i], d = rt[1 - i], qb = lus[i].QB;
      const pTD = Math.min(0.64, Math.max(0.2, 0.42 + (o.off - d.def) / 95 + (i === 0 ? 0.02 : 0)));
      const pINT = Math.min(0.16, Math.max(0.03, 0.08 + (d.def - o.off) / 220));
      const q = qb ? frStat(ctx, qb) : { comp: 0, att: 0, pyds: 0, ptd: 0, int: 0, sk: 0 };
      const roll = Math.random();
      const short = 1 + Math.floor(Math.random() * 4);
      for (let k = 0; k < short; k++) {
        const r = frPick(offense(i), recW(i)), y = 3 + Math.floor(Math.random() * 16);
        q.comp++; q.att++; q.pyds += y;
        if (r) { const s = frStat(ctx, r); s.rec++; s.ryds += y; }
        const t = frPick(defense(1 - i), tackW);
        if (t) frStat(ctx, t).tak++;
      }
      q.att += Math.floor(Math.random() * 3);
      if (Math.random() < Math.min(0.3, Math.max(0.05, 0.13 + (d.def - o.off) / 150))) {
        q.sk++;
        const de = lus[1 - i].DE || frPick(defense(1 - i), () => 1);
        if (de) frStat(ctx, de).sck++;
      }
      if (roll < pINT) {
        q.att++; q.int++;
        const who = frPick(defense(1 - i), intW);
        if (who) frStat(ctx, who).dint++;
        if (detail) ctx.plays.push({ i: 1 - i, s: ctx.s.slice(), text: `${nm(who)} picks off ${nm(qb)}`, kind: "int" });
      } else if (roll < pINT + pTD) {
        const r = frPick(offense(i), recW(i)), y = 5 + Math.floor(Math.random() * 62);
        q.comp++; q.att++; q.pyds += y; q.ptd++;
        if (r) { const s = frStat(ctx, r); s.rec++; s.ryds += y; s.rtd++; }
        const pts = Math.random() < 0.88 ? 7 : 6;
        ctx.s[i] += pts;
        if (detail) ctx.plays.push({ i, s: ctx.s.slice(), text: `${nm(qb)} finds ${nm(r)} for a ${y}-yard touchdown${pts === 6 ? " (extra point no good)" : ""}` });
      }
    };
    const drives = 7 + Math.floor(Math.random() * 3);
    for (let k = 0; k < drives; k++) { drive(0); drive(1); }
    let ot = 0;
    while (ctx.s[0] === ctx.s[1] && ot < 8) { ot++; drive(ot % 2 ? 0 : 1); drive(ot % 2 ? 1 : 0); }
    if (ctx.s[0] === ctx.s[1]) ctx.s[Math.random() < 0.5 ? 0 : 1] += 7;
    // Season totals
    lus.forEach((lu) => new Set(Object.values(lu)).forEach((id) => { (fr.stats[id] = fr.stats[id] || { gp: 0 }).gp++; }));
    Object.entries(ctx.st).forEach(([id, s]) => { const t = (fr.stats[id] = fr.stats[id] || { gp: 0 }); Object.entries(s).forEach(([k, v]) => (t[k] = (t[k] || 0) + v)); });
    // About 1 in 80 starters gets hurt in a game and misses 1-3 games
    const hurt = [];
    lus.forEach((lu, k) => new Set(Object.values(lu)).forEach((id) => {
      if (!FR_INJURIES || frHurt(id) || Math.random() >= 0.0125) return;
      const wk = 1 + Math.floor(Math.random() * 3);
      (fr.injNew = fr.injNew || {})[id] = wk;
      hurt.push({ id, team: tms[k].name, wk });
    }));
    const g = { h: home, a: away, s: ctx.s, ot, st: ctx.st, hurt };
    if (detail) g.detail = { plays: ctx.plays, box: tms.map((tm) => ({ team: tm.name, lines: Object.entries(ctx.st).filter(([id]) => tm.roster.includes(id)).map(([id, s]) => ({ id, ...s })) })) };
    return g;
  }
  const frRecord = (g) => {
    const [h, a] = [frTeam(g.h), frTeam(g.a)];
    h.pf += g.s[0]; h.pa += g.s[1]; a.pf += g.s[1]; a.pa += g.s[0];
    if (g.s[0] > g.s[1]) { h.w++; a.l++; } else { a.w++; h.l++; }
  };
  function frNews(g) {
    const big = (g.detail ? g.detail.box.flatMap((b) => b.lines) : []).sort((a, b) => b.ptd + b.rtd - (a.ptd + a.rtd))[0];
    const win = g.s[0] > g.s[1] ? g.h : g.a, lose = win === g.h ? g.a : g.h;
    const hi = Math.max(...g.s), lo = Math.min(...g.s);
    if (g.ot) return `${win} beat ${lose} ${hi}-${lo} in ${g.ot > 1 ? `${g.ot} overtimes` : "overtime"}.`;
    if (hi - lo >= 35) return `${win} ran past ${lose} ${hi}-${lo}.`;
    if (big && big.ptd >= 5) return `${frP(big.id).name} threw ${big.ptd} touchdowns.`;
    return null;
  }
  function frPlayWeek() {
    if (fr.week >= fr.schedule.length) return;
    const games = fr.schedule[fr.week].map((g) => {
      const mine = g.h === fr.me || g.a === fr.me;
      const out = frSimGame(g.h, g.a, mine);
      frRecord(out);
      if (mine) { const { st, hurt, ...keep } = out; fr.last = { ...keep, week: fr.week + 1 }; }
      return out;
    });
    fr.results[fr.week] = games.map(({ detail, st, hurt, ...g }) => g);
    const wk = fr.week + 1;
    const notes = games.map(frNews).filter(Boolean).slice(0, 2).map((t) => `Week ${wk}: ${t}`);
    // Player of the Week: the best game anyone had
    const potw = games.flatMap((g) => Object.entries(g.st)).map(([id, s]) => ({ id, s, pts: frPts(s) })).sort((a, b) => b.pts - a.pts)[0];
    if (potw && fr.players[potw.id]) {
      fr.potw = [{ week: wk, id: potw.id, team: frTeamOf(potw.id), line: frLineOf(potw.s) }, ...(fr.potw || [])].slice(0, 30);
      notes.unshift(`Week ${wk} Player of the Week: ${frP(potw.id).name} (${frTeamOf(potw.id) || "free agent"}), ${frLineOf(potw.s)}.`);
    }
    notes.push(...frHurtNews(games));
    fr.news = notes.concat(fr.news).slice(0, 14);
    frHeal();
    // Other teams keep working free agency all season (they made their big signings before week 1)
    frAiSign(fr.week === 0 ? 2 : 0.3);
    fr.week++;
    fr.prPrev = fr.pr; fr.pr = frPowerOrder();
    frMaybeOffer();
    if (fr.week >= fr.schedule.length) frStartPlayoffs();
  }
  // Injury news: anyone on your team, and the other teams' stars
  const frHurtNews = (games) => (FR_INJURIES ? games : []).flatMap((g) => g.hurt || []).filter((h) => h.team === fr.me || frP(h.id).ovr >= 84)
    .map((h) => `${h.team === fr.me ? "Injury: " : ""}${frP(h.id).name} (${h.team}) is hurt and out ${h.wk} game${h.wk === 1 ? "" : "s"}.`);
  // A week passes: the injured get a game closer to coming back, then this week's new injuries start
  function frHeal() {
    const inj = fr.inj || {};
    Object.keys(inj).forEach((id) => { if (--inj[id] <= 0) delete inj[id]; });
    Object.assign(inj, fr.injNew || {});
    fr.inj = inj; fr.injNew = {};
  }
  // Power rankings: record, point differential and how good the lineup is
  function frPowerOrder() {
    const score = (t) => { const gp = t.w + t.l; return (gp ? (t.w / gp) * 40 + ((t.pf - t.pa) / gp) * 0.35 : 20) + frRatingOf(t).ovr * 0.75; };
    return [...fr.teams].sort((a, b) => score(b) - score(a)).map((t) => t.name);
  }

  // Other teams sometimes call with a trade offer for one of your players (it lasts until you play the next week)
  function frMaybeOffer() {
    if (fr.offer) { fr.news.unshift(`${fr.offer.from}'s trade offer expired.`); fr.offer = null; }
    if (!frTradeOpen() || Math.random() > 0.35) return;
    const me = frMe();
    const mine = [...me.roster].sort((a, b) => frP(b).ovr - frP(a).ovr).slice(0, 8);
    if (!mine.length) return;
    const val = (ids) => ids.reduce((n, id) => n + frValue(frP(id)), 0);
    for (const them of shuffle(fr.teams.filter((t) => t.name !== fr.me)).slice(0, 5)) {
      const want = mine[Math.floor(Math.random() * mine.length)], v = val([want]) * rnd(0.92, 1.12);
      const ids = them.roster, cands = ids.map((id) => [id]);
      for (let a = 0; a < ids.length; a++) for (let b = a + 1; b < ids.length; b++) cands.push([ids[a], ids[b]]);
      const best = cands.map((c) => ({ c, v: val(c) })).filter((x) => x.v >= v * 0.85 && x.v <= v * 1.25 && !frTradeProblem(me, them, [want], x.c))
        .sort((x, y) => Math.abs(x.v - v) - Math.abs(y.v - v))[0];
      if (best) {
        fr.offer = { from: them.name, give: best.c, get: [want] };
        fr.news.unshift(`${them.name} called with a trade offer for ${frP(want).name}.`);
        return;
      }
    }
  }
  function frAcceptOffer() {
    const o = fr.offer, me = frMe(), them = o && frTeam(o.from);
    if (!o) return;
    fr.offer = null;
    const still = them && o.get.every((id) => me.roster.includes(id)) && o.give.every((id) => them.roster.includes(id));
    const why = !still ? "That offer isn't there anymore." : !frTradeOpen() ? "The trade deadline has passed." : frTradeProblem(me, them, o.get, o.give);
    if (why) return (frUi.msg = why);
    frSwap(me, them, o.get, o.give);
    frUi.msg = `Done. You traded ${o.get.map((id) => frP(id).name).join(", ")} to ${them.name}.`;
    frSave();
  }

  // Other teams sign the best free agent they can afford: into an open spot, or (with a full roster)
  // in place of their worst player when the free agent is clearly better
  // (`rounds` above 1 = that many signing passes; below 1 = each team's chance of one signing)
  function frAiSign(rounds, quiet) {
    const passes = rounds >= 1 ? rounds : 1;
    for (let k = 0; k < passes; k++) {
      shuffle(fr.teams.filter((t) => t.name !== fr.me)).forEach((tm) => {
        if (rounds < 1 && Math.random() > rounds) return;
        const worst = tm.roster.map(frP).sort((a, b) => a.ovr - b.ovr)[0];
        const full = tm.roster.length >= 12;
        const room = frCapRoom(tm) + (full && worst ? worst.sal : 0);
        const p = frFreeAgents().find((x) => x.sal <= room && x.ovr > (worst ? worst.ovr : 0) + (full ? 5 : 2));
        if (!p) return;
        if (full) tm.roster = tm.roster.filter((id) => id !== worst.id);
        tm.roster.push(p.id);
        frAutoLineup(tm);
        if (!quiet) fr.news.unshift(`${tm.name} signed ${p.name} (${p.pos} ${p.ovr})${full ? ` and released ${worst.name}` : ""}.`);
      });
    }
    fr.news = fr.news.slice(0, 14);
  }
  // Before each season the other teams make their offseason signings, so the best free agents don't all wait for you
  function frAiOffseason() {
    const before = new Set(fr.teams.filter((t) => t.name !== fr.me).flatMap((t) => t.roster));
    frAiSign(3, true);
    const signed = fr.teams.filter((t) => t.name !== fr.me).flatMap((t) => t.roster.filter((id) => !before.has(id)).map((id) => `${frP(id).name} (${t.name})`));
    if (signed.length) fr.news.push(`Offseason: ${signed.length} free agent${signed.length === 1 ? "" : "s"} signed elsewhere, including ${signed.slice(0, 3).join(", ")}.`);
  }

  /* --- playoffs --- */
  const frStandings = () => [...fr.teams].sort((a, b) => b.w - a.w || (b.pf - b.pa) - (a.pf - a.pa) || b.pf - a.pf);
  function frStartPlayoffs() {
    const seeds = frStandings().slice(0, FR_PLAYOFF).map((t) => t.name);
    const order = [1, 8, 4, 5, 2, 7, 3, 6].map((s) => seeds[s - 1]).filter(Boolean);
    fr.playoffs = { seeds, rounds: [], alive: order, champion: null };
    fr.news.unshift(`The regular season is over. ${seeds.includes(fr.me) ? `You're the #${seeds.indexOf(fr.me) + 1} seed.` : "You missed the playoffs."}`);
  }
  function frPlayRound() {
    const po = fr.playoffs;
    if (!po || po.champion) return;
    const games = [], next = [], full = [];
    for (let k = 0; k < po.alive.length; k += 2) {
      const [a, b] = [po.alive[k], po.alive[k + 1]];
      if (!b) { next.push(a); continue; }
      const mine = a === fr.me || b === fr.me;
      const g = frSimGame(a, b, mine);
      const { detail, st, hurt, ...plain } = g;
      if (mine) fr.last = { ...plain, detail, week: FR_ROUNDS[po.rounds.length] };
      games.push(plain);
      full.push(g);
      next.push(g.s[0] > g.s[1] ? a : b);
    }
    po.rounds.push(games);
    po.alive = next;
    const hurtNews = frHurtNews(full);
    if (hurtNews.length) fr.news = hurtNews.concat(fr.news).slice(0, 14);
    frHeal();
    if (next.length === 1) {
      // Finals MVP: the best game on the winning side of the United Flag Bowl
      const g = full[full.length - 1], champRoster = new Set(frTeam(next[0]).roster);
      const best = g ? Object.entries(g.st).filter(([id]) => champRoster.has(id)).map(([id, s]) => ({ id, pts: frPts(s) })).sort((x, y) => y.pts - x.pts)[0] : null;
      frEndSeason(next[0], best ? best.id : null);
    }
  }
  // The season's best by a points formula (all of it, offense only or defense only)
  function frSeasonBest(pts, skip) {
    const best = Object.entries(fr.stats).filter(([id]) => fr.players[id] && id !== skip).map(([id, s]) => ({ id, pts: pts(s) })).sort((a, b) => b.pts - a.pts)[0];
    return best && best.pts > 0 ? best.id : null;
  }
  function frSeasonMvp() { const id = frSeasonBest(frPts); return id ? frP(id).name : ""; }
  function frEndSeason(champ, fmvpId) {
    const po = fr.playoffs;
    po.champion = champ;
    const me = frMe();
    const lostAt = po.rounds.findIndex((r) => r.some((g) => (g.h === fr.me || g.a === fr.me) && (g.s[0] > g.s[1] ? g.a : g.h) === fr.me));
    const finish = champ === fr.me ? "Won the United Flag Bowl" : !po.seeds.includes(fr.me) ? "Missed the playoffs" : lostAt >= 0 ? `Lost in the ${FR_ROUNDS[lostAt]}` : "Lost in the playoffs";
    // Season awards: MVP, Offensive and Defensive Player of the Year, Finals MVP
    const mvpId = frSeasonBest(frPts), opId = frSeasonBest(frOffPts, mvpId), dpId = frSeasonBest(frDefPts, mvpId);
    const nameOf = (id) => (id && fr.players[id] ? frP(id).name : "");
    po.mvp = nameOf(mvpId);
    po.awards = { mvp: nameOf(mvpId), opoty: nameOf(opId), dpoty: nameOf(dpId), fmvp: nameOf(fmvpId) };
    fr.honors = fr.honors || {};
    [[mvpId, "MVP"], [opId, "OPOTY"], [dpId, "DPOTY"], [fmvpId, "Finals MVP"]].forEach(([id, a]) => { if (id) (fr.honors[id] = fr.honors[id] || []).push(`S${fr.season} ${a}`); });
    frTeam(champ).roster.forEach((id) => (fr.honors[id] = fr.honors[id] || []).push(`S${fr.season} Champion`));
    // Career totals across every season of this franchise
    fr.career = fr.career || {};
    Object.entries(fr.stats).forEach(([id, s]) => { const c = (fr.career[id] = fr.career[id] || { seasons: 0 }); c.seasons++; Object.entries(s).forEach(([k, v]) => (c[k] = (c[k] || 0) + v)); });
    fr.offer = null;
    fr.history.unshift({ season: fr.season, w: me.w, l: me.l, finish, champion: champ, mvp: po.mvp, opoty: po.awards.opoty, dpoty: po.awards.dpoty, fmvp: po.awards.fmvp });
    fr.news.unshift(`${champ} won the Season ${fr.season} United Flag Bowl. MVP: ${po.mvp}.${po.awards.fmvp ? ` Finals MVP: ${po.awards.fmvp}.` : ""}`);
  }
  function frNextSeason() {
    fr.season++;
    // A new season: players get a little better or worse (stars past 82 tend to slip, so dynasties have to rebuild);
    // contracts follow their new rating
    Object.values(fr.players).forEach((p) => {
      const d = Math.round(rnd(-3, 3.4) - Math.max(0, p.ovr - 82) / 6);
      FR_POS.forEach((pos) => (p.r[pos] = Math.max(55, Math.min(99, p.r[pos] + d))));
      p.pos = FR_POS.reduce((b, x) => (p.r[x] > p.r[b] ? x : b), p.pos);
      p.ovr = p.r[p.pos];
      p.sal = frSalary(p.ovr);
    });
    frStartSeason();
    frUi.tab = "play";
  }

  /* --- draft --- */
  const frDraftTeamAt = (pick) => { const n = fr.draft.order.length, r = Math.floor(pick / n), i = pick % n; return fr.draft.order[r % 2 ? n - 1 - i : i]; };
  function frDraftPick(team, id) {
    frTeam(team).roster.push(id);
    fr.draft.log.unshift({ pick: fr.draft.pick + 1, team, id });
    fr.draft.pick++;
  }
  // With the cap on, a pick has to leave room for the cheapest player in every round still to come
  const frDraftAfford = (tm, p) => !fr.settings.cap || p.sal <= frCapRoom(tm) - 0.6 * Math.max(0, FR_DRAFT_ROUNDS - tm.roster.length - 1);
  // AI teams pick the best player left, filling a missing position first late in the draft
  function frDraftAuto(all) {
    while (fr.draft && fr.draft.pick < fr.draft.total) {
      const team = frDraftTeamAt(fr.draft.pick);
      if (team === fr.me && !all) return;
      const tm = frTeam(team), pool = frFreeAgents().filter((p) => frDraftAfford(tm, p));
      const roundsLeft = FR_DRAFT_ROUNDS - tm.roster.length;
      const need = FR_POS.filter((pos) => !tm.roster.some((id) => frP(id).pos === pos));
      const pick = (need.length >= roundsLeft && pool.find((p) => need.includes(p.pos))) || (!tm.roster.some((id) => frP(id).pos === "QB") && tm.roster.length >= 2 && pool.find((p) => p.pos === "QB")) || pool[0];
      if (!pick) break;
      frDraftPick(team, pick.id);
    }
    if (fr.draft && fr.draft.pick >= fr.draft.total) { fr.draft = null; frStartSeason(); fr.news.unshift("The fantasy draft is done."); }
  }

  /* --- trades and signings --- */
  const frTradeOpen = () => !fr.playoffs && !(fr.settings.deadline && fr.week >= FR_DEADLINE);
  // Roster size, salary cap and QB rules for a trade (you give `give`, they give `get`); "" when it's allowed
  function frTradeProblem(me, them, give, get) {
    const sizeMe = me.roster.length - give.length + get.length, sizeThem = them.roster.length - get.length + give.length;
    // (a real roster can start above the limit; a trade just can't make an over-full roster bigger)
    if ((sizeMe > FR_MAX_ROSTER && sizeMe > me.roster.length) || (sizeThem > FR_MAX_ROSTER && sizeThem > them.roster.length)) return `Rosters can have ${FR_MAX_ROSTER} players at most.`;
    if (sizeMe < 7 || sizeThem < 7) return "Both teams need at least 7 players after the trade.";
    const sal = (ids) => ids.reduce((n, id) => n + frP(id).sal, 0);
    // Over the cap is allowed only when the trade doesn't add salary
    if (fr.settings.cap && sal(get) > sal(give) && frPayroll(me) - sal(give) + sal(get) > fr.settings.capSize) return "That trade puts you over the salary cap.";
    if (fr.settings.cap && sal(give) > sal(get) && frPayroll(them) - sal(get) + sal(give) > fr.settings.capSize) return `That trade puts ${them.name} over the salary cap.`;
    // A team won't trade away its only QB unless it gets one back
    const qbs = (ids) => ids.filter((id) => frP(id).pos === "QB").length;
    if (qbs(get) && them.roster.filter((id) => frP(id).pos === "QB").length - qbs(get) + qbs(give) < 1) return `${them.name} won't give up their only QB.`;
    return "";
  }
  function frSwap(me, them, give, get) {
    me.roster = me.roster.filter((id) => !give.includes(id)).concat(get);
    them.roster = them.roster.filter((id) => !get.includes(id)).concat(give);
    frFixLineup(me); frAutoLineup(them);
    fr.news.unshift(`Trade: ${fr.me} get ${get.map((id) => frP(id).name).join(", ")} from ${them.name} for ${give.map((id) => frP(id).name).join(", ")}.`);
  }
  function frTryTrade() {
    const me = frMe(), them = frTeam(frUi.tradeWith);
    const give = [...frUi.give].filter((id) => me.roster.includes(id)), get = [...frUi.get].filter((id) => them && them.roster.includes(id));
    if (!them || !give.length || !get.length) return (frUi.msg = "Pick at least one of your players and one of theirs.");
    if (!frTradeOpen()) return (frUi.msg = "The trade deadline has passed.");
    const problem = frTradeProblem(me, them, give, get);
    if (problem) return (frUi.msg = problem);
    const val = (ids) => ids.reduce((n, id) => n + frValue(frP(id)), 0);
    // They want more back for their two best players, and for a trade that makes their lineup worse
    const theirBest = them.roster.map(frP).sort((a, b) => b.ovr - a.ovr).slice(0, 2).map((p) => p.id);
    const star = get.some((id) => theirBest.includes(id)) ? 1.2 : 1;
    const ratingWith = (roster) => { const tm = { roster, lineup: {} }; frAutoLineup(tm); return frRatingOf(tm).ovr; };
    const drop = Math.max(0, ratingWith(them.roster) - ratingWith(them.roster.filter((id) => !get.includes(id)).concat(give)));
    const need = val(get) * FR_DIFF[fr.settings.diff][1] * star * (1 + 0.12 * drop);
    if (val(give) < need) return (frUi.msg = `${them.name} said no. They want more value back (${Math.round((val(give) / need) * 100)}% of what they're asking)${drop ? `: this trade makes their lineup ${drop} point${drop === 1 ? "" : "s"} worse` : star > 1 ? ": that's one of their best players" : ""}.`);
    frSwap(me, them, give, get);
    frUi.give.clear(); frUi.get.clear();
    frUi.msg = `Done. ${them.name} accepted the trade.`;
    frSave();
  }
  function frSign(id) {
    const me = frMe(), p = frP(id);
    if (!p || fr.teams.some((t) => t.roster.includes(id))) return;
    if (me.roster.length >= FR_MAX_ROSTER) return (frUi.msg = `Your roster is full (${FR_MAX_ROSTER}). Release someone first.`);
    if (p.sal > frCapRoom(me)) return (frUi.msg = `Not enough cap room to sign ${p.name} (${frMoney(p.sal)}).`);
    me.roster.push(id);
    frFixLineup(me);
    fr.news.unshift(`${fr.me} signed ${p.name}.`);
    frUi.msg = `Signed ${p.name}.`;
    frSave();
  }
  function frRelease(id) {
    const me = frMe();
    if (me.roster.length <= 7) return (frUi.msg = "You need at least 7 players.");
    me.roster = me.roster.filter((x) => x !== id);
    frFixLineup(me);
    fr.news.unshift(`${fr.me} released ${frP(id).name}.`);
    frUi.msg = `Released ${frP(id).name}. He's a free agent now.`;
    frSave();
  }

  /* --- pages --- */
  const frLogo = (name) => { const t = frTeamInfo(name); return t ? teamLogo(t) : `<img class="team-logo" src="${LEAGUE.brandLogo}" alt="">`; };
  const frCode = (name) => { const t = frTeamInfo(name); return (t && t.code) || shortName(name); };
  const frOvr = (r) => `<b class="fr-ovr fr-ovr--${frOvrClass(r)}">${r}</b>`;
  function frStatLine(id) {
    const s = fr.stats[id];
    if (!s || !s.gp) return "no stats yet";
    return frLineOf(s) || `${s.gp} GP`;
  }

  function frSetupPage() {
    const st = frUi.setup;
    const rate = frRatings().rate;
    const cards = frActiveTeams().map((t) => {
      const roster = frRealRoster(t).map((n) => ({ n, ovr: Math.max(...Object.values(rate(n))) })).sort((a, b) => b.ovr - a.ovr);
      const top = roster.slice(0, 9);
      const avg = top.length ? Math.round(top.reduce((n, p) => n + p.ovr, 0) / top.length) : 0;
      const expansion = FR_EXTRA_TEAM_INFO.some((x) => x.name === t.name);
      return `<button type="button" class="fr-teamcard" data-fr="start" data-arg="${esc(t.name)}" style="--club:${/^#[0-9a-f]{6}$/i.test(t.color || "") ? t.color : "#283050"}">
        <span class="fr-teamcard-top">${teamLogo(t)}<span><strong>${esc(t.name)}</strong><small>${roster.length} players${t.w + t.l ? ` · real record ${t.w}-${t.l}` : ""}${expansion ? " · Franchise expansion" : ""}</small></span>${st.mode === "real" && avg ? frOvr(avg) : ""}</span>
        <span class="fr-teamcard-stars">${st.mode === "real" ? (roster.slice(0, 3).map((p) => `${esc(p.n)} <b>${p.ovr}</b>`).join(" · ") || "Free agents fill this roster") : "Starts empty: you draft your team"}</span>
      </button>`;
    }).join("");
    const seg = (key, opts) => `<div class="fr-seg" role="group">${opts.map(([v, l]) => `<button type="button" data-fr="set" data-key="${key}" data-arg="${v}" aria-pressed="${String(st[key]) === String(v)}">${l}</button>`).join("")}</div>`;
    return `
      <section class="fr-setup">
        <div class="fr-block">
          <h2 class="fr-h">How do you want to start?</h2>
          <div class="fr-modes">
            <button type="button" class="fr-mode" data-fr="set" data-key="mode" data-arg="real" aria-pressed="${st.mode === "real"}"><strong>Real rosters</strong><span>Start with your team's real UFF players. Short rosters get free agents.</span></button>
            <button type="button" class="fr-mode" data-fr="set" data-key="mode" data-arg="draft" aria-pressed="${st.mode === "draft"}"><strong>Fantasy draft</strong><span>Every team starts empty. ${FR_DRAFT_ROUNDS} rounds, snake order. Draft from every player in the league.</span></button>
          </div>
        </div>
        <details class="fr-block fr-settings">
          <summary>League settings · ${st.cap ? `cap ${frMoney(st.capSize)}` : "no cap"} · ${FR_DIFF[st.diff][0].toLowerCase()} trades · deadline ${st.deadline ? "on" : "off"}</summary>
          <div class="fr-setrow"><span><b>Salary cap</b><small>Every player has a salary from his rating. Signings and trades must fit under the cap.</small></span>${seg("cap", [[true, "On"], [false, "Off"]])}</div>
          ${st.cap ? `<div class="fr-setrow"><span><b>Cap size</b><small>The most stacked real rosters start near ${frMoney(150)}. A team over the cap can't sign free agents or add salary in a trade.</small></span>${seg("capSize", FR_CAPS.map((c) => [c, frMoney(c)]))}</div>` : ""}
          <div class="fr-setrow"><span><b>Trades</b><small>How much value other teams want back.</small></span>${seg("diff", Object.entries(FR_DIFF).map(([k, [l]]) => [k, l]))}</div>
          <div class="fr-setrow"><span><b>Trade deadline</b><small>Trades close after week ${FR_DEADLINE}.</small></span>${seg("deadline", [[true, "On"], [false, "Off"]])}</div>
        </details>
        <div class="fr-block">
          <h2 class="fr-h">Choose your franchise</h2>
          <div class="fr-teams">${cards}</div>
          <p class="muted small">You play the whole UFF franchise pool: ${frActiveTeams().length} teams, a ${FR_WEEKS}-week season, then the top ${FR_PLAYOFF} play the Elite 8, Final 4 and United Flag Bowl. ${verifiedRoster ? `${verifiedRoster.totalPlayers} verified UFF players are eligible to draft or sign.` : "Verified roster sync is unavailable, so the site archive is used."} Ratings come from each player's all-time stats and past awards (position awards, MVP, OPOTY / DPOTY, All-Flag, Hall of Fame).</p>
        </div>
      </section>`;
  }

  function frDraftPage() {
    const d = fr.draft, n = d.order.length;
    const onClock = frDraftTeamAt(d.pick);
    const pool = frFreeAgents().filter((p) => frUi.draftPos === "all" || p.pos === frUi.draftPos).slice(0, 60);
    const mine = frMe().roster.map(frP);
    return `
      <section class="fr-draft">
        <div class="fr-block fr-clock">
          <span class="fr-kick">Fantasy draft · round ${Math.floor(d.pick / n) + 1} of ${FR_DRAFT_ROUNDS} · pick ${d.pick + 1}</span>
          <h2>${onClock === fr.me ? "You're on the clock" : `${esc(onClock)} are picking`}</h2>
          <div class="fr-actions"><button type="button" class="btn" data-fr="draftauto">Auto-draft the rest for me</button></div>
        </div>
        <div class="fr-grid">
          <div class="fr-block">
            <div class="fr-filter">${["all", ...FR_POS].map((p) => `<button type="button" data-fr="draftpos" data-arg="${p}" aria-pressed="${frUi.draftPos === p}">${p === "all" ? "All" : p}</button>`).join("")}</div>
            <div class="fr-list">${pool.map((p) => `
              <div class="fr-prow"><span class="fr-pos">${p.pos}</span><span class="fr-pname">${esc(p.name)}<small>${FR_POS.filter((x) => x !== p.pos && p.r[x] >= p.ovr - 4).map((x) => `${x} ${p.r[x]}`).join(" · ")}</small></span>${frOvr(p.ovr)}${fr.settings.cap ? `<span class="fr-sal">${frMoney(p.sal)}</span>` : ""}<button type="button" class="btn btn-primary btn-sm" data-fr="draft" data-arg="${p.id}"${onClock !== fr.me || !frDraftAfford(frMe(), p) ? " disabled" : ""}>Draft</button></div>`).join("")}
            </div>
          </div>
          <aside class="fr-block">
            <h3 class="fr-h3">Your picks (${mine.length})</h3>
            ${mine.length ? mine.map((p) => `<div class="fr-mini"><span class="fr-pos">${p.pos}</span>${esc(p.name)} ${frOvr(p.ovr)}</div>`).join("") : `<p class="muted small">No picks yet.</p>`}
            <h3 class="fr-h3">Last picks</h3>
            ${d.log.slice(0, 8).map((x) => `<div class="fr-mini"><span class="muted">#${x.pick}</span> ${frLogo(x.team)} ${esc(frP(x.id).name)} ${frOvr(frP(x.id).ovr)}</div>`).join("")}
          </aside>
        </div>
      </section>`;
  }

  function frGameCard(g) {
    if (!g) return "";
    const box = g.detail ? g.detail.box : [];
    const side = (name, pts, won) => `<span class="fr-side${won ? " is-win" : ""}">${frLogo(name)}<b>${esc(frCode(name))}</b><i>${pts}</i></span>`;
    // A game you just played comes in play by play
    const fresh = frUi.fresh;
    frUi.fresh = false;
    const lines = (b) => b.lines.filter((l) => l.att || l.rec || l.tak || l.sck || l.dint).sort((x, y) => (y.att - x.att) || (y.ryds - x.ryds)).map((l) => `<li><span>${esc(frP(l.id).name)}</span><small>${[l.att ? `${l.comp}/${l.att}, ${l.pyds} yds, ${l.ptd} TD, ${l.int} INT` : "", l.rec ? `${l.rec} rec, ${l.ryds} yds${l.rtd ? `, ${l.rtd} TD` : ""}` : "", l.tak || l.sck || l.dint ? `${l.tak} tkl${l.sck ? `, ${l.sck} sck` : ""}${l.dint ? `, ${l.dint} INT` : ""}` : ""].filter(Boolean).join(" · ")}</small></li>`).join("");
    return `
      <div class="fr-block fr-game">
        <span class="fr-kick">Last game · ${typeof g.week === "number" ? `Week ${g.week}` : esc(g.week)}${g.ot ? ` · ${g.ot > 1 ? `${g.ot}OT` : "OT"}` : ""}</span>
        <div class="fr-score">${side(g.h, g.s[0], g.s[0] > g.s[1])}<span class="fr-final">Final</span>${side(g.a, g.s[1], g.s[1] > g.s[0])}</div>
        ${g.versusMvp ? `<div class="fr-versus-mvp"><span class="fr-kick">Player of the Game</span><b>${esc(g.versusMvp.name)}</b><small>${g.versusMvp.pts} exhibition points</small></div>` : ""}
        ${g.detail ? `<ol class="fr-plays${fresh ? " is-fresh" : ""}">${g.detail.plays.map((p, i) => `<li class="${p.kind === "int" ? "is-int" : ""}"${fresh ? ` style="animation-delay:${(i * 0.28).toFixed(2)}s"` : ""}><b>${p.s[0]}–${p.s[1]}</b><span>${esc(p.text)}</span></li>`).join("")}</ol>
        <details class="fr-box"><summary>Box score</summary><div class="fr-boxcols">${box.map((b) => `<div><h4>${esc(b.team)}</h4><ul>${lines(b)}</ul></div>`).join("")}</div></details>` : ""}
      </div>`;
  }

  // Head-to-Head is an exhibition mode. It deliberately keeps its own stats and
  // never changes official season standings, player totals, injuries, or results.
  function frPlayVersus() {
    const v = frVersusState();
    const home = frTeam(v.homeTeam), away = frTeam(v.awayTeam);
    if (!home || !away || home.name === away.name) {
      frUi.msg = "Choose two different franchises before starting the matchup.";
      return;
    }
    const old = {
      stats: fr.stats,
      inj: fr.inj,
      injNew: fr.injNew,
      lineups: [home, away].map((tm) => ({ ...(tm.lineup || {}) }))
    };
    let g;
    fr.stats = {};
    fr.inj = {};
    fr.injNew = {};
    try {
      g = frSimGame(home.name, away.name, true);
    } catch (err) {
      frUi.msg = "That exhibition could not be simulated. Try the matchup again.";
    } finally {
      fr.stats = old.stats;
      fr.inj = old.inj;
      fr.injNew = old.injNew;
      [home, away].forEach((tm, i) => { tm.lineup = old.lineups[i]; });
    }
    if (!g) return;
    g.week = "Head-to-head exhibition";
    const standout = g.detail && g.detail.box.flatMap((b) => b.lines).map((line) => ({ ...line, pts: frPts(line) })).sort((a, b) => b.pts - a.pts)[0];
    if (standout && frP(standout.id)) g.versusMvp = { id: standout.id, name: frP(standout.id).name, pts: Math.round(standout.pts * 10) / 10 };
    v.last = g;
    v.games = [{ home: home.name, away: away.name, s: g.s.slice(), ot: g.ot, at: Date.now(), homePlayer: v.homeName, awayPlayer: v.awayName }, ...(v.games || [])].slice(0, 20);
    frUi.fresh = true;
    const winner = g.s[0] === g.s[1] ? "tied" : g.s[0] > g.s[1] ? `${v.homeName} won` : `${v.awayName} won`;
    const board = frVersusStats(v);
    frUi.msg = `${winner} the head-to-head, ${g.s[0]}–${g.s[1]}. Series: ${board.homeWins}-${board.awayWins}${board.ties ? `-${board.ties}` : ""}. Official season stats were not changed.`;
    frSave();
  }

  function frVersusStats(v) {
    const games = v.games || [];
    let homeWins = 0, awayWins = 0, ties = 0, margin = 0;
    games.forEach((g) => {
      if (!g.s || g.s.length < 2) return;
      if (g.s[0] > g.s[1]) homeWins++;
      else if (g.s[1] > g.s[0]) awayWins++;
      else ties++;
      margin += Math.abs(g.s[0] - g.s[1]);
    });
    const last = games[0], lastLabel = !last ? "No games yet" : last.s[0] === last.s[1] ? "Last game was a tie" : last.s[0] > last.s[1] ? `${v.homeName} leads` : `${v.awayName} leads`;
    return { games: games.length, homeWins, awayWins, ties, avgMargin: games.length ? Math.round((margin / games.length) * 10) / 10 : 0, lastLabel };
  }

  function frVersusTab() {
    const v = frVersusState();
    const board = frVersusStats(v);
    const optionList = (selected) => fr.teams.map((tm) => `<option value="${esc(tm.name)}"${tm.name === selected ? " selected" : ""}>${esc(tm.name)}</option>`).join("");
    const eligiblePlayers = [...new Set([
      ...[...verifiedNames.values()].map((p) => p.name),
      ...Object.values(fr.players || {}).map((p) => p.name)
    ])].sort((a, b) => a.localeCompare(b));
    const teamSummary = (tm) => tm ? `${tm.w}-${tm.l} record · ${frRatingOf(tm).ovr} rating` : "Choose a franchise";
    const past = (v.games || []).slice(0, 10).map((g) => {
      const ot = g.ot ? ` · ${g.ot > 1 ? `${g.ot}OT` : "OT"}` : "";
      const winner = g.s[0] === g.s[1] ? "Tie" : g.s[0] > g.s[1] ? esc(g.homePlayer || "Player 1") : esc(g.awayPlayer || "Player 2");
      return `<li><span><b>${esc(g.homePlayer || "Player 1")}</b> · ${frLogo(g.home)} ${esc(frCode(g.home))} <strong>${g.s[0]}</strong> <em>vs</em> <strong>${g.s[1]}</strong> ${frLogo(g.away)} ${esc(frCode(g.away))} · <b>${esc(g.awayPlayer || "Player 2")}</b></span><small>${winner} · ${new Date(g.at || Date.now()).toLocaleDateString()}${ot}</small></li>`;
    }).join("");
    const home = frTeam(v.homeTeam), away = frTeam(v.awayTeam);
    const homeColor = (frTeamInfo(v.homeTeam) || {}).color || "#283050";
    const awayColor = (frTeamInfo(v.awayTeam) || {}).color || "#c8102e";
    const homeRating = home ? frRatingOf(home).ovr : 0, awayRating = away ? frRatingOf(away).ovr : 0;
    return `<div class="fr-versus">
      <section class="fr-block fr-versus-hero">
        <span class="fr-kick">Franchise Mode · Exhibition</span>
        <h2>Play Someone · Head-to-Head</h2>
        <p>Pass the keyboard to another verified UFF player and run a one-game franchise matchup. This local exhibition is separate from the official season: no standings, fantasy totals, injuries, or records are changed.</p>
        <div class="fr-versus-hero-meta"><span><b>${board.games}</b><small>games played</small></span><span><b>${board.homeWins}-${board.awayWins}${board.ties ? `-${board.ties}` : ""}</b><small>series record</small></span><span><b>${board.avgMargin || "–"}</b><small>avg margin</small></span></div>
      </section>
      ${board.games ? `<section class="fr-block fr-versus-series"><div><span class="fr-kick">Series board</span><h3 class="fr-h3">${esc(v.homeName)} vs ${esc(v.awayName)}</h3></div><strong>${board.lastLabel}</strong><div class="fr-versus-series-score"><span><b>${board.homeWins}</b><small>${esc(v.homeName)} wins</small></span><i>–</i><span><b>${board.awayWins}</b><small>${esc(v.awayName)} wins</small></span>${board.ties ? `<span><b>${board.ties}</b><small>ties</small></span>` : ""}</div></section>` : ""}
      <section class="fr-block fr-versus-setup">
        <div class="fr-versus-side" style="--club:${homeColor}">
          <span class="fr-kick">Home · Player 1</span>
          <div class="fr-versus-team">${frLogo(v.homeTeam)}<span><b>${esc(v.homeTeam || "Choose a team")}</b><small>${teamSummary(home)}</small></span></div>
          <label>Player name<input type="text" maxlength="24" list="frVerifiedPlayers" data-fr-vs="homeName" value="${esc(v.homeName)}" placeholder="Verified UFF player"></label>
          <label>Franchise<select data-fr-vs="homeTeam">${optionList(v.homeTeam)}</select></label>
        </div>
        <div class="fr-versus-side" style="--club:${awayColor}">
          <span class="fr-kick">Away · Player 2</span>
          <div class="fr-versus-team">${frLogo(v.awayTeam)}<span><b>${esc(v.awayTeam || "Choose a team")}</b><small>${teamSummary(away)}</small></span></div>
          <label>Player name<input type="text" maxlength="24" list="frVerifiedPlayers" data-fr-vs="awayName" value="${esc(v.awayName)}" placeholder="Verified UFF player"></label>
          <label>Franchise<select data-fr-vs="awayTeam">${optionList(v.awayTeam)}</select></label>
        </div>
        <div class="fr-versus-ratings"><span>${esc(frCode(v.homeTeam))}<b>${homeRating}</b></span><div><i style="width:${Math.max(4, Math.min(100, homeRating))}%"></i><i style="width:${Math.max(4, Math.min(100, awayRating))}%"></i></div><span><b>${awayRating}</b>${esc(frCode(v.awayTeam))}</span></div>
        <div class="fr-versus-action"><button type="button" class="btn btn-primary" data-fr="versus-play">Play matchup →</button><button type="button" class="btn" data-fr="versus-random">Random opponent</button><span class="muted small">Pass-and-play exhibition · safe to replay</span></div>
      </section>
      <datalist id="frVerifiedPlayers">${eligiblePlayers.map((n) => `<option value="${esc(n)}"></option>`).join("")}</datalist>
      ${v.last ? `${frGameCard(v.last)}<div class="fr-versus-actions"><button type="button" class="btn btn-primary" data-fr="versus-rematch">Rematch →</button><button type="button" class="btn" data-fr="versus-swap">Swap sides</button></div>` : `<section class="fr-block fr-versus-empty"><b>No head-to-head played yet.</b><span>Choose two franchises, enter both player names, then run the matchup.</span></section>`}
      ${past ? `<section class="fr-block fr-versus-history"><h3 class="fr-h3">Recent head-to-heads</h3><ol>${past}</ol></section>` : ""}
    </div>`;
  }

  function frPlayTab() {
    const po = fr.playoffs, me = frMe();
    let next = "";
    if (!po) {
      const g = fr.schedule[fr.week].find((x) => x.h === fr.me || x.a === fr.me);
      const opp = g ? (g.h === fr.me ? g.a : g.h) : null;
      const o = opp && frTeam(opp);
      next = `
        <div class="fr-block fr-next">
          <span class="fr-kick">Week ${fr.week + 1} of ${fr.schedule.length}${g ? ` · ${g.h === fr.me ? "home" : "away"}` : " · bye"}</span>
          ${o ? `<div class="fr-matchup"><span>${frLogo(fr.me)}<b>${esc(fr.me)}</b><small>${me.w}-${me.l} · rating ${frRatingOf(me).ovr}</small></span><i>vs</i><span>${frLogo(opp)}<b>${esc(opp)}</b><small>${o.w}-${o.l} · rating ${frRatingOf(o).ovr}</small></span></div>` : `<p>You have a bye this week.</p>`}
          <div class="fr-actions"><button type="button" class="btn btn-primary" data-fr="week">Play week ${fr.week + 1} →</button><button type="button" class="btn" data-fr="simseason">Sim rest of season</button></div>
        </div>`;
    } else if (!po.champion) {
      const alive = po.alive.includes(fr.me);
      const round = FR_ROUNDS[po.rounds.length];
      const k = po.alive.indexOf(fr.me), opp = alive ? po.alive[k % 2 ? k - 1 : k + 1] : null;
      next = `
        <div class="fr-block fr-next">
          <span class="fr-kick">Playoffs · ${esc(round)}</span>
          ${alive && opp ? `<div class="fr-matchup"><span>${frLogo(fr.me)}<b>${esc(fr.me)}</b><small>#${po.seeds.indexOf(fr.me) + 1} seed</small></span><i>vs</i><span>${frLogo(opp)}<b>${esc(opp)}</b><small>#${po.seeds.indexOf(opp) + 1} seed</small></span></div>` : `<p>${po.seeds.includes(fr.me) ? "You're out. The playoffs go on without you." : "You missed the playoffs."}</p>`}
          <div class="fr-actions"><button type="button" class="btn btn-primary" data-fr="round">${alive ? `Play the ${esc(round)} →` : "Play next round →"}</button>${alive ? "" : `<button type="button" class="btn" data-fr="simplayoffs">Sim to the end</button>`}</div>
        </div>`;
    } else {
      const h = fr.history[0];
      next = `
        <div class="fr-block fr-next fr-champ${po.champion === fr.me ? " is-me" : ""}">
          <span class="fr-kick">Season ${fr.season} is over</span>
          <div class="fr-champline">${frLogo(po.champion)}<span><small>United Flag Bowl champions</small><b>${esc(po.champion)}</b></span></div>
          <p>${esc(fr.me)}: ${h.w}-${h.l} · ${esc(h.finish)}.</p>
          <div class="fr-awards">${[["MVP", h.mvp], ["Offensive Player of the Year", h.opoty], ["Defensive Player of the Year", h.dpoty], ["Finals MVP", h.fmvp]].filter(([, n]) => n).map(([a, n]) => `<span><small>${a}</small><b>${esc(n)}</b></span>`).join("")}</div>
          <div class="fr-actions"><button type="button" class="btn btn-primary" data-fr="nextseason">Start Season ${fr.season + 1} →</button></div>
        </div>`;
    }
    // Hurt starters: who's out and who fills in
    const lu = me.lineup || {}, game = frGameLineup(me);
    const out = [...FR_OFF, ...FR_DEF].filter((s) => lu[s.id] && frHurt(lu[s.id]));
    const hurtBox = out.length && !(po && po.champion) ? `<div class="fr-block fr-hurt"><span class="fr-kick">Injury report</span><ul>${out.map((s) => `<li>${frHurtTag(lu[s.id])}<b>${esc(frP(lu[s.id]).name)}</b> (${s.id.replace(/\d$/, "")}) misses ${fr.inj[lu[s.id]] === 1 ? "the next game" : `the next ${fr.inj[lu[s.id]]} games`}${game[s.id] && game[s.id] !== lu[s.id] ? `. ${esc(frP(game[s.id]).name)} starts in his place.` : "."}</li>`).join("")}</ul></div>` : "";
    return `${frOfferCard()}${next}${hurtBox}${frBracket()}${frGameCard(fr.last)}
      <div class="fr-block"><h3 class="fr-h3">League news</h3><ul class="fr-news">${fr.news.slice(0, 8).map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>`;
  }
  function frBracket() {
    const po = fr.playoffs;
    if (!po) return "";
    const seed = (n) => po.seeds.indexOf(n) + 1;
    const first = [];
    const start = [1, 8, 4, 5, 2, 7, 3, 6].map((s) => po.seeds[s - 1]).filter(Boolean);
    for (let k = 0; k < start.length; k += 2) first.push([start[k], start[k + 1]]);
    const rounds = FR_ROUNDS.map((name, r) => {
      const played = po.rounds[r];
      let pairs = r === 0 ? first : null;
      if (!pairs && po.rounds[r - 1]) { const w = po.rounds[r - 1].map((g) => (g.s[0] > g.s[1] ? g.h : g.a)); pairs = []; for (let k = 0; k < w.length; k += 2) pairs.push([w[k], w[k + 1]]); }
      return `<div class="fr-round"><h4>${name}</h4><div class="fr-rgames">${(pairs || Array.from({ length: Math.max(1, first.length >> r) }, () => [null, null])).map(([a, b], i) => {
        const g = played && played[i];
        const row = (n, sc, won) => `<div class="fr-bteam${won ? " is-win" : ""}${n === fr.me ? " is-me" : ""}">${n ? `${frLogo(n)}<span>${seed(n)} ${esc(frCode(n))}</span>` : `<span class="muted">TBD</span>`}<b>${g ? sc : ""}</b></div>`;
        return `<div class="fr-bgame">${row(a, g && g.s[0], g && g.s[0] > g.s[1])}${row(b, g && g.s[1], g && g.s[1] > g.s[0])}</div>`;
      }).join("")}</div></div>`;
    }).join("");
    return `<div class="fr-block"><h3 class="fr-h3">Playoff bracket</h3><div class="fr-bracket">${rounds}</div></div>`;
  }
  function frStandingsTab() {
    const pr = fr.pr || frPowerOrder(), prev = fr.prPrev || null;
    const move = (name, i) => {
      const was = prev ? prev.indexOf(name) : -1;
      if (was < 0 || was === i) return `<span class="fr-move">–</span>`;
      return was > i ? `<span class="fr-move is-up">▲${was - i}</span>` : `<span class="fr-move is-down">▼${i - was}</span>`;
    };
    return `<div class="fr-grid">
      <div class="fr-block"><h3 class="fr-h3">Standings</h3><div class="table-scroll"><table class="fr-table">
        <thead><tr><th>#</th><th class="team-col">Team</th><th>W</th><th>L</th><th>PF</th><th>PA</th><th>DIFF</th><th>RTG</th></tr></thead>
        <tbody>${frStandings().map((t, i) => `<tr class="${t.name === fr.me ? "is-me" : ""}${i === FR_PLAYOFF - 1 ? " fr-cut" : ""}"><td>${i + 1}</td><td class="team-col"><button type="button" class="fr-tm fr-link" data-fr="viewteam" data-arg="${esc(t.name)}">${frLogo(t.name)}${esc(t.name)}</button></td><td>${t.w}</td><td>${t.l}</td><td>${t.pf}</td><td>${t.pa}</td><td>${t.pf - t.pa > 0 ? "+" : ""}${t.pf - t.pa}</td><td>${frRatingOf(t).ovr}</td></tr>`).join("")}</tbody>
      </table></div><p class="muted small">The top ${FR_PLAYOFF} make the playoffs. Tap a team to see its roster.</p></div>
      <div class="fr-block"><h3 class="fr-h3">Power rankings${fr.week ? ` · after week ${fr.week}` : " · preseason"}</h3>
        <ol class="fr-power">${pr.map((n, i) => { const t = frTeam(n); return t ? `<li class="${n === fr.me ? "is-me" : ""}"><b>${i + 1}</b>${move(n, i)}<button type="button" class="fr-tm fr-link" data-fr="viewteam" data-arg="${esc(n)}">${frLogo(n)}<span>${esc(n)}</span></button><small>${t.w}-${t.l} · ${frRatingOf(t).ovr}</small></li>` : ""; }).join("")}</ol>
      </div>
    </div>`;
  }

  // Any team's roster, lineup and season
  function frTeamsTab() {
    if (!frTeam(frUi.viewTeam || "")) frUi.viewTeam = (fr.teams.find((t) => t.name !== fr.me) || fr.teams[0]).name;
    const tm = frTeam(frUi.viewTeam), rt = frRatingOf(tm), mine = tm.name === fr.me;
    const rank = frStandings().findIndex((t) => t.name === tm.name) + 1, pwr = (fr.pr || frPowerOrder()).indexOf(tm.name) + 1;
    const titles = fr.history.filter((h) => h.champion === tm.name).length;
    const lu = frGameLineup(tm), open = frTradeOpen();
    const slot = (s) => { const id = lu[s.id]; return `<div class="fr-mini"><span class="fr-pos">${s.id.replace(/\d$/, "")}</span><span>${id ? esc(frP(id).name) : `<span class="muted">Empty</span>`}</span>${id ? frOvr(frP(id).r[s.pos]) : ""}</div>`; };
    const row = (id) => {
      const p = frP(id), hon = (fr.honors && fr.honors[id]) || [];
      return `<div class="fr-prow fr-prow--team"><span class="fr-pos">${p.pos}</span><span class="fr-pname">${playerLink(p.name)} ${frHurtTag(id)}${hon.length ? ` <span class="fr-hon" title="${esc(hon.join(", "))}">${hon.length > 1 ? `${hon.length}×` : ""}🏆</span>` : ""}<small>${frStatLine(id)}</small><span class="fr-rats">${FR_POS.map((x) => `<i class="${x === p.pos ? "is-main" : ""}">${x} ${p.r[x]}</i>`).join("")}</span></span>${frOvr(p.ovr)}<span class="fr-sal">${frMoney(p.sal)}</span>${mine ? "" : `<button type="button" class="btn btn-sm" data-fr="tradefor" data-arg="${id}"${open ? "" : " disabled"}>Trade for</button>`}</div>`;
    };
    return `
      <div class="fr-block">
        <div class="fr-teampick">${[...fr.teams].sort((a, b) => a.name.localeCompare(b.name)).map((t) => `<button type="button" data-fr="viewteam" data-arg="${esc(t.name)}" aria-pressed="${t.name === tm.name}" title="${esc(t.name)}">${frLogo(t.name)}<span>${esc(frCode(t.name))}</span></button>`).join("")}</div>
      </div>
      <div class="fr-teambar fr-teambar--view" style="--club:${(frTeamInfo(tm.name) || {}).color || "#283050"}">${frLogo(tm.name)}<span><b>${esc(tm.name)}${mine ? " (you)" : ""}</b><small>${tm.w}-${tm.l} · #${rank} in the standings · #${pwr} in the power rankings · rating ${rt.ovr} (offense ${Math.round(rt.off)}, defense ${Math.round(rt.def)})${fr.settings.cap ? ` · payroll ${frMoney(frPayroll(tm))}` : ""}${titles ? ` · ${titles} title${titles === 1 ? "" : "s"}` : ""}</small></span></div>
      <div class="fr-grid">
        <div class="fr-block">
          <h3 class="fr-h3">Roster · ${tm.roster.length} players</h3>
          ${mine ? `<p class="muted small">Set your lineup and release players on the Roster tab.</p>` : open ? `<p class="muted small">Tap Trade for to start a trade with ${esc(tm.name)}.</p>` : `<p class="muted small">Trades are closed right now.</p>`}
          <div class="fr-list">${[...tm.roster].sort((a, b) => frP(b).ovr - frP(a).ovr).map(row).join("")}</div>
        </div>
        <div class="fr-block">
          <h3 class="fr-h3">Starting lineup</h3>
          <div class="fr-unit"><h4>Offense</h4>${FR_OFF.map(slot).join("")}</div>
          <div class="fr-unit"><h4>Defense</h4>${FR_DEF.map(slot).join("")}</div>
        </div>
      </div>`;
  }

  // A trade another team offered you
  function frOfferCard() {
    const o = fr.offer;
    if (!o || !frTeam(o.from)) return "";
    const list = (ids) => ids.map((id) => { const p = frP(id); return `<div class="fr-mini"><span class="fr-pos">${p.pos}</span><span>${esc(p.name)} ${frHurtTag(id)}<small class="muted"> ${frMoney(p.sal)}</small></span>${frOvr(p.ovr)}</div>`; }).join("");
    return `<div class="fr-block fr-offer">
      <span class="fr-kick">Trade offer</span>
      <div class="fr-offerhead">${frLogo(o.from)}<b>${esc(o.from)}</b><span class="muted small">want to make a deal. It's on the table until you play the next game.</span></div>
      <div class="fr-grid fr-grid--even"><div><h4>You give</h4>${list(o.get)}</div><div><h4>You get</h4>${list(o.give)}</div></div>
      <div class="fr-actions"><button type="button" class="btn btn-primary" data-fr="offeryes">Accept</button><button type="button" class="btn" data-fr="offerno">Decline</button><button type="button" class="btn btn-ghost" data-fr="offercounter">Counter in Trades</button></div>
    </div>`;
  }
  function frScheduleTab() {
    return `<div class="fr-block"><ol class="fr-sched">${fr.schedule.map((wk, i) => {
      const g = wk.find((x) => x.h === fr.me || x.a === fr.me);
      const res = fr.results[i] && g && fr.results[i].find((x) => x.h === g.h && x.a === g.a);
      const opp = g ? (g.h === fr.me ? g.a : g.h) : null;
      const us = res ? res.s[res.h === fr.me ? 0 : 1] : 0, them = res ? res.s[res.h === fr.me ? 1 : 0] : 0;
      return `<li class="${i === fr.week && !fr.playoffs ? "is-next" : ""}"><span class="fr-wk">Week ${i + 1}</span>${opp ? `<span class="fr-tm">${g.h === fr.me ? "vs" : "at"} ${frLogo(opp)}${esc(opp)}</span>` : `<span class="muted">Bye</span>`}<span class="fr-res">${res ? `<b class="${us > them ? "is-w" : "is-l"}">${us > them ? "W" : "L"}</b> ${us}-${them}` : ""}</span></li>`;
    }).join("")}</ol></div>`;
  }
  function frRosterTab() {
    const me = frMe(), lu = me.lineup || {};
    const slotRow = (s) => {
      const cur = lu[s.id];
      const opts = [...me.roster].sort((a, b) => frP(b).r[s.pos] - frP(a).r[s.pos]);
      return `<label class="fr-slot"><span class="fr-pos">${s.id.replace(/\d$/, "")}</span><select data-fr-slot="${s.id}">${cur ? "" : `<option value="">Empty</option>`}${opts.map((id) => `<option value="${id}"${id === cur ? " selected" : ""}>${esc(frP(id).name)} · ${frP(id).r[s.pos]}${frHurt(id) ? ` (hurt, out ${fr.inj[id]})` : ""}</option>`).join("")}</select>${cur ? frHurtTag(cur) + frOvr(frP(cur).r[s.pos]) : ""}</label>`;
    };
    const rt = frRatingOf(me);
    return `
      <div class="fr-grid">
        <div class="fr-block">
          <h3 class="fr-h3">Starting lineup · team rating ${rt.ovr}</h3>
          <p class="muted small">Offense ${Math.round(rt.off)} · Defense ${Math.round(rt.def)}. A player can start on offense and defense.</p>
          <div class="fr-unit"><h4>Offense</h4>${FR_OFF.map(slotRow).join("")}</div>
          <div class="fr-unit"><h4>Defense</h4>${FR_DEF.map(slotRow).join("")}</div>
          <div class="fr-actions"><button type="button" class="btn" data-fr="autolineup">Auto-set best lineup</button></div>
        </div>
        <div class="fr-block">
          <h3 class="fr-h3">Roster · ${me.roster.length}/${FR_MAX_ROSTER}${fr.settings.cap ? ` · payroll ${frMoney(frPayroll(me))} of ${frMoney(fr.settings.capSize)}` : ""}</h3>
          <div class="fr-list">${[...me.roster].sort((a, b) => frP(b).ovr - frP(a).ovr).map((id) => { const p = frP(id); return `
            <div class="fr-prow"><span class="fr-pos">${p.pos}</span><span class="fr-pname">${playerLink(p.name)} ${frHurtTag(id)}<small>${frStatLine(id)}</small></span>${frOvr(p.ovr)}<span class="fr-sal">${frMoney(p.sal)}</span><button type="button" class="btn btn-sm" data-fr="release" data-arg="${id}">Release</button></div>`; }).join("")}
          </div>
        </div>
      </div>`;
  }
  function frFaTab() {
    const me = frMe();
    const list = frFreeAgents().filter((p) => frUi.faPos === "all" || p.pos === frUi.faPos).slice(0, 50);
    return `<div class="fr-block">
      <h3 class="fr-h3">Free agents · ${me.roster.length}/${FR_MAX_ROSTER} on your roster${fr.settings.cap ? ` · cap room ${frMoney(frCapRoom(me))}` : ""}</h3>
      <p class="muted small">${fr.week === 0 && !fr.playoffs ? "You get first look. After week 1 the other teams start signing free agents too." : "Other teams sign free agents during the season too."}</p>
      <div class="fr-filter">${["all", ...FR_POS].map((p) => `<button type="button" data-fr="fapos" data-arg="${p}" aria-pressed="${frUi.faPos === p}">${p === "all" ? "All" : p}</button>`).join("")}</div>
      <div class="fr-list">${list.map((p) => `
        <div class="fr-prow"><span class="fr-pos">${p.pos}</span><span class="fr-pname">${playerLink(p.name)}<small>${FR_POS.filter((x) => x !== p.pos && p.r[x] >= p.ovr - 4).map((x) => `${x} ${p.r[x]}`).join(" · ") || "&nbsp;"}</small></span>${frOvr(p.ovr)}<span class="fr-sal">${frMoney(p.sal)}</span><button type="button" class="btn btn-primary btn-sm" data-fr="sign" data-arg="${p.id}"${me.roster.length >= FR_MAX_ROSTER || p.sal > frCapRoom(me) ? " disabled" : ""}>Sign</button></div>`).join("") || `<p class="muted">No free agents at this position.</p>`}
      </div></div>`;
  }
  function frTradesTab() {
    const me = frMe();
    const others = fr.teams.filter((t) => t.name !== fr.me).map((t) => t.name);
    if (!others.includes(frUi.tradeWith)) frUi.tradeWith = others[0];
    const them = frTeam(frUi.tradeWith);
    const val = (set) => [...set].reduce((n, id) => n + frValue(frP(id)), 0);
    const pick = (tm, set, kind) => [...tm.roster].sort((a, b) => frP(b).ovr - frP(a).ovr).map((id) => { const p = frP(id); return `
      <label class="fr-prow fr-pick${set.has(id) ? " is-on" : ""}"><input type="checkbox" data-fr-trade="${kind}" value="${id}"${set.has(id) ? " checked" : ""}><span class="fr-pos">${p.pos}</span><span class="fr-pname">${esc(p.name)}<small>${frStatLine(id)}</small></span>${frOvr(p.ovr)}<span class="fr-sal">${frMoney(p.sal)}</span></label>`; }).join("");
    const open = frTradeOpen();
    return `<div class="fr-block">
      <div class="fr-tradehead"><h3 class="fr-h3">Make a trade</h3><label class="fr-with">Trade with <select data-fr-with>${others.map((n) => `<option${n === frUi.tradeWith ? " selected" : ""}>${esc(n)}</option>`).join("")}</select></label></div>
      ${open ? "" : `<p class="fr-note">${fr.playoffs ? "Trades are closed during the playoffs." : `The trade deadline (after week ${FR_DEADLINE}) has passed.`}</p>`}
      <div class="fr-grid fr-grid--even">
        <div><h4>You give <small>${val(frUi.give).toFixed(1)} value</small></h4><div class="fr-list">${pick(me, frUi.give, "give")}</div></div>
        <div><h4>${frLogo(them.name)} You get <small>${val(frUi.get).toFixed(1)} value</small></h4><div class="fr-list">${pick(them, frUi.get, "get")}</div></div>
      </div>
      <div class="fr-actions"><button type="button" class="btn btn-primary" data-fr="trade"${open ? "" : " disabled"}>Propose trade</button><span class="muted small">${FR_DIFF[fr.settings.diff][0]} trades: they want ${Math.round(FR_DIFF[fr.settings.diff][1] * 100)}% of the value back.</span></div>
    </div>`;
  }
  function frLeadersTab() {
    const career = frUi.leadView === "career";
    // All-time: every finished season of this franchise, plus this one if it's still going
    const totals = {};
    const add = (src) => Object.entries(src || {}).forEach(([id, s]) => { const t = (totals[id] = totals[id] || {}); Object.entries(s).forEach(([k, v]) => (t[k] = (t[k] || 0) + v)); });
    if (career) { add(fr.career); if (!(fr.playoffs && fr.playoffs.champion)) add(fr.stats); } else add(fr.stats);
    const rows = Object.entries(totals).filter(([id]) => fr.players[id]).map(([id, s]) => ({ id, ...s }));
    const team = frTeamOf;
    const board = (title, key, unit) => {
      const top = rows.filter((r) => r[key]).sort((a, b) => b[key] - a[key]).slice(0, 5);
      return `<div class="fr-block fr-lead"><h3 class="fr-h3">${title}</h3>${top.length ? `<ol>${top.map((r) => `<li class="${team(r.id) === fr.me ? "is-me" : ""}">${frLogo(team(r.id))}<span>${esc(frP(r.id).name)}</span><b>${r[key].toLocaleString()}</b><small>${unit}</small></li>`).join("")}</ol>` : `<p class="muted small">No games yet.</p>`}</div>`;
    };
    const potw = (fr.potw || []).filter((x) => fr.players[x.id]).slice(0, 10);
    return `<div class="fr-filter">${[["season", `Season ${fr.season}`], ["career", "All-time"]].map(([k, l]) => `<button type="button" data-fr="leadview" data-arg="${k}" aria-pressed="${(career ? "career" : "season") === k}">${l}</button>`).join("")}</div>
      <div class="fr-leaders">${board("Passing yards", "pyds", "yds")}${board("Passing TDs", "ptd", "TD")}${board("Receiving yards", "ryds", "yds")}${board("Receiving TDs", "rtd", "TD")}${board("Tackles", "tak", "tkl")}${board("Sacks", "sck", "sck")}${board("Interceptions", "dint", "INT")}</div>
      ${!career && potw.length ? `<div class="fr-block fr-lead"><h3 class="fr-h3">Players of the Week</h3><ol>${potw.map((x) => `<li class="${x.team === fr.me ? "is-me" : ""}"><small>Wk ${x.week}</small>${frLogo(x.team)}<span>${esc(frP(x.id).name)}</span><small>${esc(x.line)}</small></li>`).join("")}</ol></div>` : ""}`;
  }
  function frHistoryTab() {
    const h = fr.history, titles = h.filter((x) => x.champion === fr.me).length;
    const trips = h.filter((x) => x.finish !== "Missed the playoffs").length;
    const best = [...h].sort((a, b) => b.w - a.w || a.l - b.l)[0];
    const allW = h.reduce((n, x) => n + x.w, 0), allL = h.reduce((n, x) => n + x.l, 0);
    const byTeam = {};
    h.forEach((x) => (byTeam[x.champion] = (byTeam[x.champion] || 0) + 1));
    const myHonors = Object.entries(fr.honors || {}).filter(([id]) => fr.players[id] && frTeamOf(id) === fr.me).map(([id, l]) => ({ id, l: l.filter((x) => !/Champion$/.test(x)) })).filter((x) => x.l.length);
    const stat = (n, l) => `<div class="fr-trophy"><b>${n}</b><small>${l}</small></div>`;
    return `<div class="fr-block fr-case">
        <h3 class="fr-h3">Trophy case</h3>
        <div class="fr-trophies">${stat(`${titles ? "🏆".repeat(Math.min(titles, 5)) : "0"}${titles > 5 ? `×${titles}` : ""}`, titles === 1 ? "Title" : "Titles")}${stat(h.length, h.length === 1 ? "Season" : "Seasons")}${stat(`${allW}-${allL}`, "All-time record")}${stat(trips, "Playoff trips")}${stat(best ? `${best.w}-${best.l}` : "–", best ? `Best record (S${best.season})` : "Best record")}</div>
        ${myHonors.length ? `<p class="muted small">Award winners on your roster: ${myHonors.map((x) => `<b>${esc(frP(x.id).name)}</b> (${esc(x.l.join(", "))})`).join(" · ")}</p>` : ""}
      </div>
      <div class="fr-block"><h3 class="fr-h3">Your seasons</h3>${h.length ? `<div class="table-scroll"><table class="fr-table"><thead><tr><th>Season</th><th>Record</th><th class="team-col">Finish</th><th class="team-col">Champion</th><th class="team-col">MVP</th><th class="team-col">OPOTY</th><th class="team-col">DPOTY</th><th class="team-col">Finals MVP</th></tr></thead><tbody>${h.map((x) => `<tr class="${x.champion === fr.me ? "is-me" : ""}"><td>${x.season}</td><td>${x.w}-${x.l}</td><td class="team-col">${esc(x.finish)}</td><td class="team-col"><span class="fr-tm">${frLogo(x.champion)}${esc(x.champion)}</span></td><td class="team-col">${esc(x.mvp || "")}</td><td class="team-col">${esc(x.opoty || "")}</td><td class="team-col">${esc(x.dpoty || "")}</td><td class="team-col">${esc(x.fmvp || "")}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">Finish a season to see it here.</p>`}
        ${Object.keys(byTeam).length ? `<h4 class="fr-sub">Titles by team</h4><div class="fr-titles">${Object.entries(byTeam).sort((a, b) => b[1] - a[1]).map(([n, c]) => `<span class="fr-tm">${frLogo(n)}${esc(n)} <b>${c}</b></span>`).join("")}</div>` : ""}
      <div class="fr-actions"><button type="button" class="btn" data-fr="reset">Start a new franchise</button></div></div>`;
  }

  function franchisePage() {
    frLoad();
    frSyncEdits();
    // Saved before the defense had one LB: drop the old LB2 spot and fill the new DB5 spot with the best player left
    if (fr && fr.teams && fr.teams.some((tm) => tm.lineup && "LB2" in tm.lineup)) {
      fr.teams.forEach((tm) => { if (tm.lineup && "LB2" in tm.lineup) { delete tm.lineup.LB2; frFixLineup(tm); } });
      frSave();
    }
    // Injuries are off: clear any saved from before, and their news lines
    if (!FR_INJURIES && fr && (Object.keys(fr.inj || {}).length || Object.keys(fr.injNew || {}).length || (fr.news || []).some((n) => / is hurt and out \d+ games?\./.test(n)))) {
      fr.inj = {}; fr.injNew = {};
      fr.news = (fr.news || []).filter((n) => !/ is hurt and out \d+ games?\./.test(n));
      frSave();
    }
    const head = `
      <header class="fr-head">
        <span class="fr-kick">UFF · Franchise Mode</span>
        <h1>Franchise Mode</h1>
        <p>Take over a UFF team. Set the lineup, sign free agents, make trades, play the season and chase the United Flag Bowl. Your franchise saves in this browser.</p>
      </header>`;
    const msg = frUi.msg ? `<div class="fr-msg" role="status">${esc(frUi.msg)}</div>` : "";
    if (!fr) return `<div class="wrap fr">${head}${msg}${frSetupPage()}</div>`;
    const resetBtn = `<button type="button" class="fr-reset" data-fr="reset" title="Delete this franchise and pick a team again">&#8635; Reset franchise</button>`;
    if (fr.draft) return `<div class="wrap fr">${head}<div class="fr-resetrow">${resetBtn}</div>${msg}${frDraftPage()}</div>`;
    const me = frMe(), rt = frRatingOf(me);
    const tabs = [["play", fr.offer ? "Play •" : "Play"], ["versus", "Head-to-Head"], ["standings", "Standings"], ["schedule", "Schedule"], ["roster", "Roster"], ["teams", "Teams"], ["fa", "Free agency"], ["trades", "Trades"], ["leaders", "Leaders"], ["history", "History"]];
    const body = { play: frPlayTab, versus: frVersusTab, standings: frStandingsTab, schedule: frScheduleTab, roster: frRosterTab, teams: frTeamsTab, fa: frFaTab, trades: frTradesTab, leaders: frLeadersTab, history: frHistoryTab }[frUi.tab] || frPlayTab;
    return `<div class="wrap fr">${head}
      <div class="fr-teambar" style="--club:${(frTeamInfo(fr.me) || {}).color || "#283050"}">${frLogo(fr.me)}<span><b>${esc(fr.me)}</b><small>Season ${fr.season} · ${me.w}-${me.l} · team rating ${rt.ovr}${fr.settings.cap ? ` · payroll ${frMoney(frPayroll(me))}/${frMoney(fr.settings.capSize)}` : ""}</small></span>${resetBtn}</div>
      <nav class="fr-tabs" aria-label="Franchise">${tabs.map(([k, l]) => `<button type="button" data-fr="tab" data-arg="${k}" aria-current="${frUi.tab === k ? "page" : "false"}">${l}</button>`).join("")}</nav>
      ${msg}${body()}</div>`;
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-fr]");
    if (!t || !app.contains(t)) return;
    const a = t.dataset.fr, arg = t.dataset.arg;
    frUi.msg = "";
    if (a === "set") { const k = t.dataset.key; frUi.setup[k] = arg === "true" ? true : arg === "false" ? false : /^\d+$/.test(arg) ? Number(arg) : arg; }
    else if (a === "start") { frNew(arg, frUi.setup); scrollTo(0, 0); }
    else if (!fr) return;
    else if (a === "tab") { frUi.tab = arg; frUi.give.clear(); frUi.get.clear(); }
    else if (a === "versus-play" || a === "versus-rematch") frPlayVersus();
    else if (a === "versus-swap") { const v = frVersusState(); [v.homeTeam, v.awayTeam] = [v.awayTeam, v.homeTeam]; [v.homeName, v.awayName] = [v.awayName, v.homeName]; frSave(); }
    else if (a === "versus-random") { const v = frVersusState(), options = fr.teams.map((t) => t.name).filter((n) => n !== v.homeTeam); if (options.length) v.awayTeam = options[Math.floor(Math.random() * options.length)]; frSave(); }
    else if (a === "week") { frPlayWeek(); frUi.fresh = true; frSave(); }
    else if (a === "simseason") { while (!fr.playoffs) frPlayWeek(); frSave(); }
    else if (a === "round") { frPlayRound(); frUi.fresh = true; frSave(); }
    else if (a === "viewteam") { frUi.tab = "teams"; frUi.viewTeam = arg; }
    else if (a === "tradefor" && frP(arg)) { frUi.tradeWith = frTeamOf(arg); frUi.give.clear(); frUi.get.clear(); frUi.get.add(arg); frUi.tab = "trades"; }
    else if (a === "offeryes") frAcceptOffer();
    else if (a === "offerno" && fr.offer) { fr.news.unshift(`You turned down ${fr.offer.from}'s trade offer.`); fr.offer = null; frSave(); }
    else if (a === "offercounter" && fr.offer) { frUi.tradeWith = fr.offer.from; frUi.give = new Set(fr.offer.get); frUi.get = new Set(fr.offer.give); frUi.tab = "trades"; }
    else if (a === "leadview") frUi.leadView = arg;
    else if (a === "simplayoffs") { while (fr.playoffs && !fr.playoffs.champion) frPlayRound(); frSave(); }
    else if (a === "nextseason") { frNextSeason(); frSave(); scrollTo(0, 0); }
    else if (a === "autolineup") { frAutoLineup(frMe()); frSave(); frUi.msg = "Set your best lineup."; }
    else if (a === "release") frRelease(arg);
    else if (a === "sign") frSign(arg);
    else if (a === "fapos") frUi.faPos = arg;
    else if (a === "draftpos") frUi.draftPos = arg;
    else if (a === "draft" && fr.draft && frDraftTeamAt(fr.draft.pick) === fr.me && frP(arg) && frDraftAfford(frMe(), frP(arg))) { frDraftPick(fr.me, arg); frDraftAuto(); frSave(); }
    else if (a === "draftauto" && fr.draft) { frDraftAuto(true); frSave(); }
    else if (a === "trade") frTryTrade();
    else if (a === "reset") {
      if (!confirm(`Reset Franchise Mode? Your ${fr.me} franchise (Season ${fr.season}) is deleted from this browser and you pick a team again. This can't be undone.`)) return;
      fr = null; try { localStorage.removeItem(FR_KEY); } catch (x) {}
      frUi.tab = "play"; frUi.give.clear(); frUi.get.clear();
      frUi.msg = "Franchise reset. Pick a team to start a new one.";
      scrollTo(0, 0);
    }
    renderKeepScroll();
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (!fr || !el.matches || !app.contains(el)) return;
    if (el.matches("[data-fr-vs]")) {
      const v = frVersusState(), key = el.dataset.frVs;
      if (["homeName", "awayName"].includes(key)) v[key] = (el.value || "").trim().slice(0, 24) || (key === "homeName" ? "Player 1" : "Player 2");
      else if (["homeTeam", "awayTeam"].includes(key)) v[key] = el.value;
      frSave(); renderKeepScroll();
    } else if (el.matches("[data-fr-slot]")) {
      const me = frMe(), slot = el.dataset.frSlot, id = el.value;
      const side = FR_OFF.some((s) => s.id === slot) ? FR_OFF : FR_DEF;
      // Someone already starting elsewhere on this side swaps spots
      const was = side.find((s) => s.id !== slot && me.lineup[s.id] === id);
      if (was) me.lineup[was.id] = me.lineup[slot];
      me.lineup[slot] = id;
      frSave(); renderKeepScroll();
    } else if (el.matches("[data-fr-with]")) { frUi.tradeWith = el.value; frUi.get.clear(); renderKeepScroll(); }
    else if (el.matches("[data-fr-trade]")) { const set = el.dataset.frTrade === "give" ? frUi.give : frUi.get; el.checked ? set.add(el.value) : set.delete(el.value); renderKeepScroll(); }
  });


  const ROUTES = {
    "": home,
    shop: shopPage,
    teams,
    standings,
    schedule,
    scores,
    "recap-preview": recapPreviewPage,
    stats,
    players: playerDirectory,
    compare: comparePage,
    awards,
    allflag: allFlagPage,
    playoff: playoffPage,
    predictions: predictionsPage,
    "uff-predictions": uffPredictionsPage,
    "sign-in": () => signInPage(authParts()),
    "create-account": () => createAccountPage(authParts()),
    account: accountPage,
    rewards: rewardsPage,
    "uff-admin": uffAdminPage,
    vods: vodsPage,
    suspensions: suspensionsPage,
    news: newsPage,
    gfx: gfxPage,
    build: buildPage,
    franchise: franchisePage,
    bowls: bowlsPage,
    legacy,
    records,
    updates,
    admin
  };

  /* ---------- Router ---------- */

  const app = document.getElementById("app");
  const nav = document.getElementById("nav");
  const topnav = document.getElementById("topnav");
  const menuBtn = document.getElementById("menuBtn");
  const menuPanel = document.getElementById("menuPanel");
  const bottomNav = document.getElementById("bottomNav");

  // The dark theme is a presentation layer only: it never changes league data,
  // routes, permissions, or the existing crest theme. Save the preference so
  // members get the same view on their next visit, with a one-click light-mode
  // fallback for accessibility.
  const THEME_KEY = "uff-theme";
  const themeToggle = document.getElementById("themeToggle");
  function applyTheme(mode) {
    const dark = mode === "dark";
    document.documentElement.classList.toggle("uff-dark", dark);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(dark));
      const label = themeToggle.querySelector("span:last-child");
      if (label) label.textContent = dark ? "Light mode" : "Dark mode";
      themeToggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }
    try { localStorage.setItem(THEME_KEY, dark ? "dark" : "light"); } catch (e) {}
  }
  let savedTheme = "";
  try { savedTheme = localStorage.getItem(THEME_KEY) || ""; } catch (e) {}
  applyTheme(savedTheme || "dark");
  themeToggle?.addEventListener("click", () => {
    applyTheme(document.documentElement.classList.contains("uff-dark") ? "light" : "dark");
  });

  document.getElementById("seasonNum").textContent = `Season ${LEAGUE.season}`;
  document.getElementById("seasonYear").textContent = LEAGUE.year;
  document.querySelectorAll(".brand img").forEach((img) => (img.src = LEAGUE.brandLogo));

  // Organized directory: all original routes stay accessible.
  const primaryPaths = ["", "news", "teams", "schedule", "scores", "standings", "stats"];
  const menuGroups = [
    ["League", ["", "teams", "schedule", "scores", "standings", "playoff", "predictions"]],
    ["Players & stats", ["players", "stats", "compare", "awards", "allflag", "build", "franchise"]],
    ["History", ["bowls", "legacy", "records"]],
    ["News & extras", ["news", "updates", "suspensions", "vods", "gfx", "shop"]]
  ];
  const groupedPaths = new Set(menuGroups.flatMap(([,paths]) => paths));
  const extraPages = NAV.filter(n => !groupedPaths.has(n.path)).map(n => n.path);
  if (extraPages.length) menuGroups.push(["More", extraPages]);
  const navItem = n => `<a href="#/${n.path}" data-path="${n.path}">${icon(n.icon)}<span>${n.label}</span></a>`;
  // On desktop the top links are a sidebar with room for more: the main seven, then short labelled groups
  const sideGroups = [
    ["Players", [["players", "Players"], ["compare", "Compare"], ["awards", "Awards"], ["allflag", "All-Flag"]]],
    ["Playoffs", [["playoff", "Bracket"], ["predictions", "Predictions"]]],
    ["Play", [["franchise", "Franchise Mode"], ["build", "Build a Team"]]],
    ["History", [["legacy", "Legacy"], ["bowls", "Past Bowls"], ["records", "Records"]]],
    ["More", [["updates", "Transactions"], ["vods", "Highlights"], ["gfx", "Graphics"], ["shop", "Shop"]]]
  ];
  topnav.innerHTML = primaryPaths.map(path => NAV.find(n => n.path === path)).filter(Boolean).map(n => `<a href="#/${n.path}" data-path="${n.path}">${n.label}</a>`).join("")
    + sideGroups.map(([label, links]) => `<span class="topnav-group">${label}</span>${links.filter(([path]) => NAV.some(n => n.path === path)).map(([path, text]) => `<a class="topnav-more" href="#/${path}" data-path="${path}">${text}</a>`).join("")}`).join("");
  nav.innerHTML = menuGroups.map(([label,paths]) => `<section class="menu-category"><h2>${label}</h2>${paths.map(path=>NAV.find(n=>n.path===path)).filter(Boolean).map(navItem).join("")}</section>`).join("");
  const mobilePaths = [["","Home","home"],["scores","Games","schedule"],["teams","Teams","teams"],["stats","Stats","stats"]];
  bottomNav.innerHTML = mobilePaths.map(([path,label,ic])=>`<a href="#/${path}" data-path="${path}">${icon(ic)}<span>${label}</span></a>`).join("") + '<button id="bottomMore" type="button" aria-expanded="false" aria-controls="menuPanel"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg><span>Menu</span></button>';
  const bottomMore = document.getElementById("bottomMore");

  if (SITE_ACCOUNTS) {
    const adminLink = document.getElementById("adminLink");
    adminLink.insertAdjacentHTML("beforebegin", '<div class="acct" id="acctBox"></div>');
    adminLink.hidden = true;
  }

  let lastTeamOpen = null;
  let lastSection = null;
  const AUTH_TITLES = { "sign-in": "Sign In", "create-account": "Create Account", account: "Your Account", "uff-admin": "Admin" };
  let lastStatsView = null;
  function render() {
    gfxClose();
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const [section, sub] = parts;
    if (section === "schedule") scheduleWeek = sub ? Number(sub) : currentWeek();
    if (section === "allflag") allFlagSeason = Number(sub) || null;
    if (section === "compare") {
      cmp.scope = sub === "alltime" ? "alltime" : "season";
      try { cmp.a = decodeURIComponent(parts[2] || ""); cmp.b = decodeURIComponent(parts[3] || ""); } catch (e) {}
    }
    if (section === "uff-predictions") pmRoute(parts);
    if (section === "rewards") rewardsRoute(parts);
    if (section === "uff-admin") uaRoute(parts);
    if (section === "account" && lastSection !== "account") accountData = null;
    if (section !== "sign-in" && section !== "create-account") { signin.error = signup.error = ""; if (section !== lastSection) signin.step = 1; }
    // Admin's tab row includes the UFF Predictions tabs when the signed-in site account has a role: check it again
    // on the way in (a role may have been given or taken since the page loaded)
    if (section === "admin" && SITE_ACCOUNTS && lastSection !== "admin") {
      loadAccount().then(() => { if (location.hash.replace(/^#\/?/, "").split("/")[0] === "admin") render(); });
    }
    lastSection = section;
    if (section === "updates") updatesFilter = sub === "archive" || UPDATE_TYPES[sub] ? sub : "all";
    if (section === "stats") {
      // #/stats with no choice opens on this season once it has a box score (All-Time while it has none)
      const seasonHasStats = LEAGUE.schedule.some((w) => w.games.some((g) => Array.isArray(g.box) && g.box.length));
      statsScope = sub === "season" ? "season" : sub === "alltime" ? "alltime" : seasonHasStats ? "season" : "alltime";
      const pos = parts[2] && LEAGUE.stats.categories.find((c) => c.key.toLowerCase() === parts[2].toLowerCase());
      if (pos) statsPos = pos.key;
      // #/stats/season/DB/int = ranked by INT; "-yda" = lowest YDA first; none = the tab's usual order
      statsSortBy = pos && parts[3] ? decodeURIComponent(parts[3]) : "";
    }
    if (section === "awards") {
      const s = Number(sub);
      awardsSeason = s >= 1 && s <= LEAGUE.season ? s : LEAGUE.season;
    }
    if (section === "admin") {
      const tab = ADMIN_TABS.some(([k]) => k === sub) ? sub : "overview";
      // A message from one tab doesn't follow you to another
      if (tab !== adminTab) adminError = adminFlash = "";
      adminTab = tab;
    }
    const page = section === "teams" && sub ? () => team(sub, parts[2])
      : section === "players" && sub ? () => player(sub, parts[2])
      : ROUTES[section] || notFound;
    app.innerHTML = page();
    if (section === "stats" && "IntersectionObserver" in window) observeStatAvatars();
    else { if (statAvatarObserver) statAvatarObserver.disconnect(); fillAvatars(); }
    document.body.classList.toggle("is-home", page === home);
    document.body.classList.toggle("is-shop", section === "shop");
    document.body.classList.toggle("is-playoff", page === playoffPage); // UFB VIII is in Iceland: aurora, snow and mountains behind the bracket (crest.css)
    [nav, topnav, bottomNav].forEach((list) => list.querySelectorAll("a").forEach((a) => {
      const active = a.dataset.path === (section || "");
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
    }));
    bottomMore.classList.toggle("active", !mobilePaths.some(([path])=>path===section));
    document.body.dataset.page = section || "home";
    const adminLink = document.getElementById("adminLink");
    adminLink.classList.toggle("active", section === "admin");
    adminLink.textContent = "Admin";
    drawAccount();
    if (section !== "admin") adminError = adminFlash = "";
    const label = NAV.find((n) => n.path === (section || ""));
    document.title = AUTH_TITLES[section] ? `${AUTH_TITLES[section]} | UFF` : label && label.path ? `${label.label} | UFF` : "UFF | United Flag Football";
    if (AUTH_TITLES[section] && section !== "account" && section !== "uff-admin") focusAuth();
    closeMenu();
    // Switching tabs on a team page keeps your place
    const teamOpen = section === "teams" && sub ? sub : null;
    // So does ranking a stat tab by another column
    const statsView = section === "stats" ? `${statsScope}/${statsPos}` : null;
    const sameStats = statsView && statsView === lastStatsView;
    if (!sameStats && (!teamOpen || teamOpen !== lastTeamOpen)) window.scrollTo(0, 0);
    lastTeamOpen = teamOpen;
    lastStatsView = statsView;
    if (section === "admin" && getAdmin()) { loadActivity(); loadBackups(); loadStaffSettings(); }
    if (section === "admin" && adminTab === "honors") recordPicked();
  }

  function closeMenu() {
    menuPanel.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    bottomMore.setAttribute("aria-expanded", "false");
    document.body.classList.remove("explore-open");
  }
  function toggleMenu() {
    if (!menuPanel.hidden) return closeMenu();
    menuPanel.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    bottomMore.setAttribute("aria-expanded", "true");
    document.body.classList.add("explore-open");
  }
  menuBtn.addEventListener("click", toggleMenu);
  bottomMore.addEventListener("click", toggleMenu);
  document.getElementById("exploreClose").addEventListener("click", closeMenu);
  nav.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  bottomNav.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("click", (e) => { if (!menuPanel.hidden && !e.target.closest("#menuPanel, #menuBtn, #bottomMore")) closeMenu(); });

  // ---- Compare player dropdowns ----
  const comboClose = (box) => {
    if (!box) return;
    box.querySelector(".combo-list").hidden = true;
    box.querySelector(".combo-input").setAttribute("aria-expanded", "false");
  };
  const comboFill = (input) => {
    const list = input.closest(".combo").querySelector(".combo-list");
    list.innerHTML = comboOptions(input);
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    const sel = list.querySelector(".combo-opt.selected");
    if (sel) list.scrollTop = sel.offsetTop - list.clientHeight / 2 + sel.offsetHeight / 2;
  };
  const comboPick = (box, name) => {
    const side = box.dataset.combo;
    location.hash = `#/compare/${cmp.scope}/${encodeURIComponent(side === "a" ? name : cmp.a)}/${encodeURIComponent(side === "b" ? name : cmp.b)}`;
  };
  const comboMove = (box, step) => {
    const opts = [...box.querySelectorAll(".combo-opt")];
    if (!opts.length) return;
    const cur = opts.findIndex((o) => o.classList.contains("active"));
    const next = cur < 0 ? (step > 0 ? 0 : opts.length - 1) : Math.max(0, Math.min(opts.length - 1, cur + step));
    opts.forEach((o, i) => o.classList.toggle("active", i === next));
    opts[next].scrollIntoView({ block: "nearest" });
  };
  app.addEventListener("focusin", (e) => {
    if (!e.target.classList.contains("combo-input")) return;
    e.target.select();
    comboFill(e.target);
  });
  app.addEventListener("input", (e) => {
    if (e.target.classList.contains("combo-input")) comboFill(e.target);
    if (e.target.id === "editPlayer") editPlayerHint();
  });
  app.addEventListener("keydown", (e) => {
    if (!e.target.classList.contains("combo-input")) return;
    const box = e.target.closest(".combo");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (box.querySelector(".combo-list").hidden) comboFill(e.target);
      comboMove(box, e.key === "ArrowDown" ? 1 : -1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const opt = box.querySelector(".combo-opt.active") || box.querySelector(".combo-opt");
      if (opt) comboPick(box, opt.dataset.comboOpt);
    } else if (e.key === "Escape" || e.key === "Tab") comboClose(box);
  });
  // mousedown (not click) so picking happens before the box loses focus
  app.addEventListener("mousedown", (e) => {
    const opt = e.target.closest("[data-combo-opt]");
    if (opt) { e.preventDefault(); comboPick(opt.closest(".combo"), opt.dataset.comboOpt); return; }
    document.querySelectorAll(".combo").forEach((box) => { if (!box.contains(e.target)) comboClose(box); });
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  // Admin -> Schedule: keep what's typed, and redraw the preview once you leave the box
  app.addEventListener("input", (e) => { if (e.target.id === "schedJson") schedDraft = e.target.value; });

  // Admin -> Stats Adder (Pictures): typing keeps the draft; leaving a box redraws the errors
  app.addEventListener("input", (e) => {
    const el = e.target;
    if (el.dataset.picScore) pic.score[Number(el.dataset.picScore)] = el.value;
    else if (el.id === "picDate") pic.date = el.value;
    else if (el.dataset.picCell) (pic.edits[el.dataset.picCell] = pic.edits[el.dataset.picCell] || {})[el.dataset.f] = el.value;
    else if (el.dataset.picName) pic.names[el.dataset.picName] = el.value;
  });
  app.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.seasonPick) { location.hash = el.value; return; } // player page: Season picker
    if (el.id === "picFiles") { picAdd(el.files); return renderKeepScroll(); }
    if (el.id === "picGame") { pic.gameId = el.value; return renderKeepScroll(); }
    if (el.dataset.picTeam) pic.teams[el.dataset.picTeam] = el.value;
    if (el.dataset.picTeam || el.dataset.picScore || el.dataset.picCell || el.dataset.picName) picRefresh();
  });
  // Ctrl+V a screenshot straight onto the page (anywhere but a box being typed in)
  const picOpen = () => location.hash.startsWith("#/admin") && adminTab === "pictures";
  document.addEventListener("paste", (e) => {
    const el = e.target || {};
    if (!picOpen() || el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && el.type !== "file")) return;
    const cd = e.clipboardData;
    // Some apps put the picture only in the clipboard's items, not its files
    let files = [...((cd && cd.files) || [])];
    if (!files.length && cd) files = [...cd.items].filter((i) => i.kind === "file" && /^image\//.test(i.type)).map((i) => i.getAsFile()).filter(Boolean);
    if (!files.length) return;
    e.preventDefault();
    picAdd(files);
    renderKeepScroll();
  });
  // Drag pictures onto the paste area
  app.addEventListener("dragover", (e) => {
    const zone = e.target.closest && e.target.closest("#picDrop");
    if (!zone) return;
    e.preventDefault();
    zone.classList.add("over");
  });
  app.addEventListener("dragleave", (e) => { const zone = e.target.closest && e.target.closest("#picDrop"); if (zone) zone.classList.remove("over"); });
  app.addEventListener("drop", (e) => {
    if (!(e.target.closest && e.target.closest("#picDrop"))) return;
    e.preventDefault();
    picAdd(e.dataTransfer.files);
    renderKeepScroll();
  });
  // The Paste button: read the clipboard directly (the browser may ask once for permission)
  async function picPasteButton() {
    try {
      if (!navigator.clipboard || !navigator.clipboard.read) throw new Error("This browser can't paste with a button. Press Ctrl+V instead.");
      const files = [];
      for (const item of await navigator.clipboard.read()) {
        const type = item.types.find((t) => /^image\//.test(t));
        if (type) files.push(new File([await item.getType(type)], "Pasted picture", { type }));
      }
      if (!files.length) throw new Error("There's no picture on the clipboard. Copy a screenshot first.");
      adminError = "";
      picAdd(files);
    } catch (err) {
      adminError = err.name === "NotAllowedError" ? "The browser blocked the Paste button. Press Ctrl+V instead." : err.message;
    }
    renderKeepScroll();
  }
  app.addEventListener("click", async (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.id === "picRead") return picRead();
    if (t.id === "picPaste") return picPasteButton();
    if (t.id === "picClear") { pic.shots.forEach((s) => URL.revokeObjectURL(s.url)); Object.assign(pic, { shots: [], edits: {}, teams: {}, names: {} }); return renderKeepScroll(); }
    if (t.dataset.picRemove) { const [s] = pic.shots.splice(Number(t.dataset.picRemove), 1); URL.revokeObjectURL(s.url); return renderKeepScroll(); }
    if (t.id !== "picSave") return;
    const { game, errors, box } = picBuild();
    if (errors.length) return;
    const score = pic.score.map((v) => Number(String(v).trim()));
    const saved = SAVED.results.find((r) => r.id === game.id);
    if (saved && !confirm(`${game.id} already has a result. Replace it with these stats and ${score[0]}-${score[1]}?`)) return;
    const result = { id: game.id, score, date: pic.date || localDay(), box };
    await adminSave(t, { action: "saveResult", result, label: `${resultLabel(game, score)} (Stats Adder Pictures)` }, () => {
      pic.shots.forEach((s) => URL.revokeObjectURL(s.url));
      reloadWithFlash(`Saved ${game.id}: ${game.teams[0]} ${score[0]}-${score[1]} ${game.teams[1]} with the stats from the screenshots. Everyone sees it now.`);
    });
  });
  app.addEventListener("change", (e) => { if (e.target.id === "schedJson") renderKeepScroll(); });

  app.addEventListener("submit", async (e) => {
    const id = e.target.id;
    if (id === "suspForm" || e.target.classList.contains("susp-serve-form")) {
      e.preventDefault();
      const form = new FormData(e.target);
      const btn = e.target.querySelector("button[type=submit]");
      if (id === "suspForm") {
        const typed = String(form.get("player") || "").trim();
        const player = knownPlayers().find((n) => n.toLowerCase() === aliasName(typed).toLowerCase()) || aliasName(typed);
        return adminSave(btn, { action: "addSuspension", player, before: finalIds(), discord: String(form.get("discord") || "").trim(), games: Number(form.get("games")),
          reason: String(form.get("reason") || "").trim(), bail: String(form.get("bail") || "").trim() }, (res) => {
          SAVED.suspensions = res.suspensions;
          adminFlash = `Suspended ${esc(player)}. It's on the Suspensions page now.`;
        });
      }
      return adminSave(btn, { action: "serveSuspension", id: e.target.dataset.id, kind: String(form.get("kind")), times: Number(form.get("times")) || 1,
        note: String(form.get("note") || "").trim() }, (res) => {
        SAVED.suspensions = res.suspensions;
        adminFlash = "Took the games off. Everyone sees it now.";
      });
    }
    // Admin -> Primetime: the settings, or a primetime game's label
    if (id === "ptSettings" || e.target.classList.contains("pt-label-form")) {
      e.preventDefault();
      const form = new FormData(e.target);
      const body = id === "ptSettings"
        ? { action: "ptSettings", perSeries: Number(form.get("perSeries")), topSeeds: Number(form.get("topSeeds")) }
        : { action: "ptLabel", id: e.target.dataset.id, label: String(form.get("label") || "").trim() };
      const y = window.scrollY;
      await adminSave(e.target.querySelector("button[type=submit]"), body, (res) => {
        SAVED.primetime = res.primetime;
        adminFlash = id === "ptSettings" ? "Saved the primetime settings. The automatic picks were made again (locked series kept theirs)."
          : body.label ? `${body.id} now shows "${esc(body.label)}" on its badge.` : `${body.id} shows PRIMETIME on its badge again.`;
      });
      if (id !== "ptSettings") window.scrollTo(0, y);
      return;
    }
    // Admin -> Schedule: post the weeks (and primetime picks) in the box
    if (id === "schedPost") {
      e.preventDefault();
      const p = JSON.parse(schedDraft);
      return adminSave(e.target.querySelector("button[type=submit]"), { action: "saveSchedule", schedule: p.schedule, primetime: p.primetime },
        () => reloadWithFlash(`Posted weeks ${p.schedule.weeks.map((w) => w.week).join(", ")}.`));
    }
    // Admin -> Deadlines: one series' date, or every series from a start date
    if (e.target.classList.contains("dl-row") || id === "dlRecalc") {
      e.preventDefault();
      const form = new FormData(e.target);
      const d = e.target.dataset;
      const body = id === "dlRecalc"
        ? { action: "recalcDeadlines", start: String(form.get("start") || ""), days: Number(form.get("days")),
            list: deadlineRows().map((s) => ({ series: s.series, weeks: s.weeks })) }
        : { action: "setDeadline", series: Number(d.series), weeks: d.weeks.split(",").map(Number), local: String(form.get("local") || "") };
      return adminSave(e.target.querySelector("button[type=submit]"), body, (res) => {
        SAVED.deadlines = res.deadlines;
        adminFlash = id === "dlRecalc" ? "Recalculated every series deadline. The site and Discord show them now."
          : `Saved the Series ${d.series} deadline. The site and Discord show it now.`;
      });
    }
    // Admin -> Player Stats: one game's stat line, or a new line for a game
    if (e.target.classList.contains("game-line-form") || id === "gameLineAdd") {
      e.preventDefault();
      const form = new FormData(e.target);
      const d = e.target.dataset;
      let body;
      if (id === "gameLineAdd") {
        const [gameId, side] = String(form.get("spot") || "").split("|");
        const group = String(form.get("group"));
        body = { action: "editGameLine", id: gameId, side: Number(side), group, index: -1, player: statsEditName,
          stats: Object.fromEntries(STAT_EDIT[group].map(([f]) => [f, 0])) };
      } else {
        const stats = Object.fromEntries(STAT_EDIT[d.group].map(([f]) => [f, Number(form.get(f)) || 0]));
        if (statSeasonEdited(statsEditName) && !confirm(HAND_TOTALS_NOTE(statsEditName))) return;
        if (await saveGameLine(e.target.querySelector("button[type=submit]"), d, stats)) reloadWithFlash(`Saved ${statsEditName}'s line for ${d.game}. Everyone sees it now.`);
        return;
      }
      return adminSave(e.target.querySelector("button[type=submit]"), body, () =>
        reloadWithFlash(`Added a stat line for ${statsEditName}. Fill it in below.`));
    }
    if (id === "btForm") {
      e.preventDefault();
      const form = new FormData(e.target);
      const typed = String(form.get("player") || "").trim();
      const name = knownPlayers().find((n) => n.toLowerCase() === aliasName(typed).toLowerCase()) || aliasName(typed);
      const ratings = Object.fromEntries(BT_POS.filter((p) => String(form.get(p) || "").trim()).map((p) => [p, Number(form.get(p))]));
      return adminSave(e.target.querySelector("button[type=submit]"), { action: "setRating", name, ratings }, () =>
        reloadWithFlash(`Saved ${name}'s Build a Team overall. Everyone sees it now.`));
    }
    if (id === "frOvrForm") {
      e.preventDefault();
      const form = new FormData(e.target);
      const typed = String(form.get("player") || "").trim();
      const pool = [...new Set([...knownPlayers(), ...frRatings().names])];
      const name = pool.find((n) => n.toLowerCase() === String(aliasName(typed)).toLowerCase()) || aliasName(typed);
      // A box counts as hand-set if it was already set by hand, or its number differs from the formula's.
      // Unchanged formula numbers stay on the formula; an emptied box goes back to the formula.
      const ratings = Object.fromEntries(FR_POS.filter((p) => {
        const v = String(form.get(p) || "").trim(), box = document.getElementById(`frOvr${p}`);
        if (!v) return false;
        return !box || box.dataset.set === "1" || box.dataset.auto === "" || box.dataset.auto === undefined || Number(v) !== Number(box.dataset.auto);
      }).map((p) => [p, Number(form.get(p))]));
      if (!Object.keys(ratings).length) {
        if (!frRatings().editOf(name)) { adminError = "Change at least one overall before saving."; adminFlash = ""; return render(); }
        if (!confirm(`Clear ${name}'s hand-set overalls and go back to the formula?`)) return;
        return adminSave(e.target.querySelector("button[type=submit]"), { action: "setFrRating", name, reset: true }, () =>
          reloadWithFlash(`${name}'s Franchise Mode overalls are back to the formula.`));
      }
      return adminSave(e.target.querySelector("button[type=submit]"), { action: "setFrRating", name, ratings }, () =>
        reloadWithFlash(`Saved ${name}'s Franchise Mode overalls. Everyone sees them now.`));
    }
    if (id === "fantasyForm") {
      e.preventDefault();
      const form = new FormData(e.target);
      const fantasy = Object.fromEntries(FANTASY_GROUPS.map(([g]) => [g,
        Object.fromEntries(STAT_EDIT[g].filter(([f]) => f !== "lng").map(([f]) => [f, Number(form.get(`${g}.${f}`)) || 0]))]));
      return adminSave(e.target.querySelector("button[type=submit]"), { action: "saveFantasy", fantasy }, () =>
        reloadWithFlash("Saved the fantasy points. Everyone's FPTS and the Award Candidates use them now."));
    }
    if (id === "scoreForm") {
      e.preventDefault();
      const form = new FormData(e.target);
      const g = allGames().find((x) => x.g.id === e.target.dataset.id).g;
      const score = [form.get("s0"), form.get("s1")].map((v) => String(v).trim());
      if (score.some((v) => !/^\d{1,3}$/.test(v))) { adminError = "Scores must be whole numbers."; return renderKeepScroll(); }
      const saved = SAVED.results.find((r) => r.id === g.id) || {};
      const r = { id: g.id, score: score.map(Number), date: String(form.get("date") || "") || saved.date, potg: String(form.get("potg") || "").trim() || undefined, box: saved.box };
      return adminSave(e.target.querySelector("button[type=submit]"), { action: "saveResult", result: r, label: `${resultLabel(g, r.score)} (Score Editor)` },
        () => reloadWithFlash(`Saved ${g.id}: ${g.teams[0]} ${r.score[0]}-${r.score[1]} ${g.teams[1]}. Everyone sees it now.`));
    }
    if (["prForm", "rvForm", "hofForm", "legacyForm", "teamHofForm", "bowlForm", "backupForm", "archiveForm", "settingsForm"].includes(id)) { e.preventDefault(); return leagueToolSubmit(e.target); }
    if (e.target.classList.contains("alltime-form")) {
      e.preventDefault();
      const form = new FormData(e.target), cat = e.target.dataset.cat;
      const stats = Object.fromEntries([...form.entries()].map(([k, v]) => [k, Number(v) || 0]));
      return adminSave(e.target.querySelector("button[type=submit]"), { action: "setAllTime", name: statsEditName, cat, stats },
        () => reloadWithFlash(`Saved ${statsEditName}'s all-time ${cat} totals. Everyone sees them now.`));
    }
    if (!["posForm", "adminLogin", "streamForm", "teamForm", "statPick", "statForm", "vodForm", "playerForm", "fuseForm", "awardForm", "recordForm"].includes(id)) return;
    e.preventDefault();
    const form = new FormData(e.target);
    const btn = e.target.querySelector("button[type=submit]");
    if (btn) btn.disabled = true;
    adminError = adminFlash = "";
    try {
      if (id === "posForm") await savePosition(form);
      else if (id === "playerForm") return await savePlayerEdit(form);
      else if (id === "fuseForm") return await saveFuse(form);
      else if (id === "awardForm") return await saveAward(form);
      else if (id === "recordForm") return await saveRecord(form);
      else if (id === "statPick") {
        const typed = String(form.get("player") || "").trim();
        statsEditName = knownPlayers().find((n) => n.toLowerCase() === aliasName(typed).toLowerCase()) || aliasName(typed);
      } else if (id === "statForm") {
        const stats = { gp: form.get("gp") };
        Object.entries(STAT_EDIT).forEach(([g, cols]) => {
          stats[g] = Object.fromEntries(cols.map(([f]) => [f, Number(form.get(`${g}.${f}`)) || 0]));
        });
        await adminCall({ action: "setStats", name: statsEditName, stats });
        return reloadWithFlash(`Saved ${statsEditName}'s Season ${LEAGUE.season} stats. Everyone sees them now.`);
      } else if (id === "teamForm") {
        const [conference, division] = String(form.get("place") || "").split("||");
        const current = TEAMS.find((x) => x.key === teamEditKey);
        const team = {
          name: String(form.get("name") || "").trim(), code: String(form.get("code") || "").trim().toUpperCase(),
          coach: String(form.get("coach") || "").trim(), conference, division,
          color: String(form.get("color") || ""), color2: String(form.get("color2") || ""),
          logo: teamLogoDraft != null ? teamLogoDraft : current ? current.logo : ""
        };
        const key = teamEditKey === "+new" ? `+${crypto.randomUUID()}` : teamEditKey;
        await adminCall({ action: "saveTeam", key, team });
        return reloadWithFlash(`Saved ${team.name}. Everyone sees it now.`);
      } else if (id === "vodForm") {
        const url = String(form.get("url") || "").trim();
        if (!streamEmbed(url)) throw new Error("That isn't a YouTube or Twitch link.");
        const res = await adminCall({ action: "addVod", title: String(form.get("title") || ""), url, gameId: String(form.get("gameId") || ""), note: String(form.get("note") || "") });
        SAVED.vods = res.vods;
        adminFlash = "Added the VOD. It's on the VODs page now.";
      }
      else if (id === "streamForm") {
        const url = String(form.get("url") || "").trim();
        if (!streamEmbed(url)) throw new Error("That isn't a YouTube or Twitch link the site can play.");
        const res = await adminCall({ action: "addStream", title: String(form.get("title") || ""), url, gameId: String(form.get("gameId") || "") });
        SAVED.streams = res.streams;
        adminFlash = "Added the live stream. It's on the home page now.";
      } else if (LOCAL_SITE && form.get("saveAuto")) {
        const s = await localApi("/api/auth/league-login/save", { username: String(form.get("username") || ""), password: String(form.get("password") || "") });
        setAdmin({ user: s.user, token: s.token, auto: true });
        leagueAuto.error = "";
        adminFlash = "Saved. Staff and admin site accounts on this computer now skip the league login.";
      } else {
        const s = await adminCall({
          action: "login", username: String(form.get("username") || ""),
          password: String(form.get("password") || ""), name: String(form.get("name") || (ACCT.user ? ACCT.user.username : ""))
        });
        setAdmin({ user: s.name || s.username, token: s.token });
      }
    } catch (err) {
      adminError = err.message;
    }
    render();
  });

  const showResultPreview = () => { document.getElementById("resPreview").innerHTML = resultPreview(); };

  const showPoEditor = () => { document.getElementById("poEditor").innerHTML = playoffEditor(); };

  // Run an admin save, then show the result (or the error) at the top of the Admin page
  async function adminSave(btn, body, after) {
    if (btn) btn.disabled = true;
    adminError = adminFlash = "";
    try {
      after(await adminCall(body));
    } catch (err) {
      adminError = err.message;
    }
    render();
  }

  // Redraw the page but stay where you were scrolled
  const renderKeepScroll = () => { const y = window.scrollY; render(); window.scrollTo(0, y); };

  app.addEventListener("click", async (e) => {
    const t = e.target.closest("button, [data-pick]") || e.target;

    // Suspensions: the filter buttons just show or hide cards, so the page doesn't redraw or jump
    if (t.dataset && t.dataset.suspFilter) {
      suspFilter = t.dataset.suspFilter;
      const feed = app.querySelector(".susp-feed");
      if (feed) feed.dataset.filter = suspFilter;
      app.querySelectorAll("[data-susp-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      return;
    }
    // Legacy leaderboard: tier filters and "Show all" redraw just the list
    if (t.dataset && (t.dataset.novaTier || t.dataset.novaMore)) {
      if (t.dataset.novaTier) {
        nova.tier = t.dataset.novaTier;
        app.querySelectorAll("[data-nova-tier]").forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      } else nova.all = true;
      const box = document.getElementById("novaList");
      if (box) { box.innerHTML = novaListHtml(); fillAvatars(); }
      return;
    }

    // Home: banner arrows / dots and the Stat Leaders tabs
    if (t.dataset && t.dataset.hero) {
      const h = t.dataset.hero;
      return heroGo(h === "next" ? heroAt + 1 : h === "prev" ? heroAt - 1 : Number(h));
    }
    if (t.dataset && t.dataset.gfx) {
      const g = t.dataset.gfx;
      return gfxGo(g === "next" ? gfxAt + 1 : g === "prev" ? gfxAt - 1 : Number(g));
    }
    const gfxOpen = e.target.closest("[data-gfx-open]");
    if (gfxOpen) return gfxView(Number(gfxOpen.dataset.gfxOpen));
    if (t.dataset && "rankAll" in t.dataset) {
      rankAll = !rankAll;
      const rankArea = t.closest(".hx-panel");
      if (rankArea) rankArea.outerHTML = powerRankingsPanel(); else renderKeepScroll();
      return;
    }
    // The Stat Leaders panel (wherever the home page puts it): redraw it in place for the scope picked
    if (t.dataset && t.dataset.leadScope) {
      leadScope = t.dataset.leadScope;
      const leadArea = t.closest(".hx-panel");
      if (leadArea) { leadArea.outerHTML = leadersPanel(); fillAvatars(); } else renderKeepScroll();
      return;
    }
    if (t.dataset && t.dataset.leadTab) {
      leadTab = Number(t.dataset.leadTab);
      document.querySelectorAll("[data-lead-tab]").forEach((b) => b.classList.toggle("on", b === t));
      document.querySelectorAll("[data-lead-pane]").forEach((p) => { p.hidden = Number(p.dataset.leadPane) !== leadTab; });
      return;
    }

    // Box score open / close
    // Stream / VOD player inside a game card: one player per card, the iframe only loads while it's open
    if (t.dataset && t.dataset.watch) {
      const card = t.closest(".game-card");
      const pane = card.querySelector(".watch");
      const frame = pane.querySelector("iframe");
      const open = !t.classList.contains("open");
      card.querySelectorAll("[data-watch]").forEach((b) => { b.classList.remove("open"); b.setAttribute("aria-expanded", "false"); });
      if (open) {
        if (frame.getAttribute("src") !== t.dataset.watch) frame.src = t.dataset.watch;
        t.classList.add("open");
        t.setAttribute("aria-expanded", "true");
      } else frame.removeAttribute("src"); // stops the video
      pane.hidden = !open;
      return;
    }

    if (t.hasAttribute && t.hasAttribute("data-box-toggle")) {
      const box = t.closest(".game-card").querySelector(".box");
      const open = box.hidden;
      box.hidden = !open;
      t.classList.toggle("open", open);
      t.setAttribute("aria-expanded", String(open));
      return;
    }

    // Build a Team
    if (t.id === "btSpin" || t.id === "btRespin") {
      if (t.id === "btRespin") bt.respins--;
      btSpin(bt);
      return renderKeepScroll();
    }
    if (t.dataset.btPick) { bt.choosing = bt.choosing === t.dataset.btPick ? null : t.dataset.btPick; return renderKeepScroll(); }
    if (t.dataset.btSlot) {
      bt.slots[t.dataset.btSlot] = bt.choosing;
      bt.spin = null;
      bt.choosing = null;
      if (!btOpen(bt).length) btPlaySeason(bt);
      return renderKeepScroll();
    }
    if (t.id === "btReset" || t.id === "btAgain") {
      if (t.id === "btReset" && !confirm("Start over with an empty lineup?")) return;
      bt = btNew();
      return renderKeepScroll();
    }
    if (t.id === "btNext" || t.id === "btSimAll") {
      bt.reveal = t.id === "btSimAll" ? BT_ROUNDS.length : bt.reveal + 1;
      if (btDone(bt)) btSaveBest(bt);
      return renderKeepScroll();
    }
    if (t.dataset.btStats) { bt.statTab = t.dataset.btStats; return renderKeepScroll(); }
    if (t.id === "btCopy") {
      const done = () => { t.textContent = "Copied!"; };
      if (navigator.clipboard) navigator.clipboard.writeText(btResultText(bt)).then(done, () => prompt("Copy your result:", btResultText(bt)));
      else prompt("Copy your result:", btResultText(bt));
      return;
    }

    // Admin: teams, player stats, VODs
    if (t.dataset && t.dataset.lt) return leagueToolClick(t);
    if (t.dataset && t.dataset.alltimeReset) {
      const cat = t.dataset.alltimeReset;
      if (!confirm(`Undo the hand edits to ${statsEditName}'s all-time ${cat} totals and add them up again?`)) return;
      return adminSave(t, { action: "setAllTime", name: statsEditName, cat, stats: null }, () =>
        reloadWithFlash(`${statsEditName}'s all-time ${cat} totals are added up from the stats again.`));
    }
    if (t.id === "teamNew" || t.dataset.teamPick) {
      teamEditKey = t.id === "teamNew" ? "+new" : t.dataset.teamPick;
      teamLogoDraft = null;
      return renderKeepScroll();
    }
    if (t.dataset && (t.dataset.btReset || t.dataset.btRemove)) {
      const name = t.dataset.btReset || t.dataset.btRemove;
      if (t.dataset.btRemove && !confirm(`Take ${name} out of Build a Team?`)) return;
      return adminSave(t, { action: "setRating", name, [t.dataset.btRemove ? "remove" : "reset"]: true }, () =>
        reloadWithFlash(t.dataset.btRemove ? `${name} is out of Build a Team.` : `${name}'s Build a Team overall is back to the original.`));
    }
    if (t.dataset && t.dataset.frTopPos) { frTopPos = t.dataset.frTopPos; frTopShow = 25; return renderKeepScroll(); }
    if (t.dataset && t.dataset.frTopMore) { frTopShow += 25; return renderKeepScroll(); }
    if (t.dataset && t.dataset.frOvrEdit) {
      // Load the player into the form above (fills their hand-set overalls and the "Now:" line)
      const input = document.getElementById("frOvrPlayer");
      if (!input) return;
      input.value = t.dataset.frOvrEdit;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      document.getElementById("frOvrForm").scrollIntoView({ behavior: "smooth", block: "center" });
      const first = document.getElementById(`frOvr${frTopPos === "ALL" ? FR_POS[0] : frTopPos}`);
      if (first) setTimeout(() => first.focus({ preventScroll: true }), 300);
      return;
    }
    if (t.dataset && t.dataset.frOvrReset) {
      const name = t.dataset.frOvrReset;
      if (!confirm(`Clear ${name}'s hand-set Franchise Mode overalls?`)) return;
      return adminSave(t, { action: "setFrRating", name, reset: true }, () =>
        reloadWithFlash(`${name}'s Franchise Mode overalls are back to the formula.`));
    }
    if (t.id === "fantasyReset") {
      if (!confirm("Go back to the default fantasy points?")) return;
      return adminSave(t, { action: "saveFantasy", fantasy: null }, () =>
        reloadWithFlash("The fantasy points are back to the defaults."));
    }
    if (t.id === "teamReset") {
      const current = TEAMS.find((x) => x.key === teamEditKey);
      const isAdded = teamEditKey.startsWith("+");
      if (!confirm(isAdded ? `Remove ${current.name} from the league?` : `Undo all your changes to ${current.name}?`)) return;
      return adminSave(t, { action: "removeTeam", key: teamEditKey }, () =>
        reloadWithFlash(isAdded ? `Removed ${current.name}.` : `${current.name} is back to its original details.`));
    }
    if (t.dataset && "delLine" in t.dataset) {
      const d = t.closest(".game-line-form").dataset;
      if (!confirm(`Remove ${statsEditName}'s ${BOX[d.group].label.toLowerCase()} line from ${d.game}?` +
        (statSeasonEdited(statsEditName) ? `\n\n${HAND_TOTALS_NOTE(statsEditName)}` : ""))) return;
      if (await saveGameLine(t, d, null)) reloadWithFlash(`Removed ${statsEditName}'s line from ${d.game}.`);
      return;
    }
    if (t.dataset.statLoad) { statsEditName = t.dataset.statLoad; return renderKeepScroll(); }
    if (t.id === "statReset") {
      if (!confirm(`Undo the hand edits for ${statsEditName} and use the box scores again?`)) return;
      return adminSave(t, { action: "setStats", name: statsEditName, stats: null }, () =>
        reloadWithFlash(`${statsEditName}'s stats come from the box scores again.`));
    }
    if (t.dataset.undoHonor) {
      t.disabled = true;
      return adminCall({ action: "undoHonor", id: t.dataset.undoHonor })
        .then(() => reloadWithFlash("Undone. Everyone sees it now."))
        .catch((err) => { adminError = err.message; render(); });
    }
    if (t.dataset.removeManual) {
      const name = t.dataset.removeManual;
      if (!confirm(`Take ${name} off this team? They'll be a free agent.`)) return;
      t.disabled = true;
      return adminCall({ action: "editPlayer", player: name, team: "" })
        .then(() => reloadWithFlash(`${name} is a free agent now. Everyone sees it now.`))
        .catch((err) => { t.disabled = false; alert(err.message); });
    }
    if (t.dataset.undoPlayerEdit) {
      t.disabled = true;
      return adminCall({ action: "undoPlayerEdit", id: t.dataset.undoPlayerEdit })
        .then(() => reloadWithFlash("Undone. Everyone sees it now."))
        .catch((err) => { adminError = err.message; render(); });
    }
    if (t.dataset.suspCopy || t.dataset.suspCopyAll) {
      const list = SAVED.suspensions || [];
      const text = t.dataset.suspCopyAll ? list.filter(suspActive).map(suspText).join("\n") : suspText(list.find((x) => x.id === t.dataset.suspCopy) || {});
      const done = () => { const was = t.textContent; t.textContent = "Copied!"; setTimeout(() => (t.textContent = was), 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => prompt("Copy this:", text));
      else prompt("Copy this:", text);
      return;
    }
    if (t.dataset.suspClear) {
      const clear = t.dataset.clear === "1";
      return adminSave(t, { action: "clearSuspension", id: t.dataset.suspClear, clear }, (res) => {
        SAVED.suspensions = res.suspensions;
        adminFlash = clear ? "Cleared the suspension." : "Put the suspension back.";
      });
    }
    if (t.dataset.suspUndo) {
      return adminSave(t, { action: "undoServe", id: t.dataset.suspUndo, serveId: t.dataset.serveId }, (res) => {
        SAVED.suspensions = res.suspensions;
        adminFlash = "Put those games back on.";
      });
    }
    if (t.dataset.suspDel) {
      const gone = (SAVED.suspensions || []).find((x) => x.id === t.dataset.suspDel);
      if (!confirm(`Delete ${gone ? gone.player : "this"}'s suspension for good?`)) return;
      return adminSave(t, { action: "removeSuspension", id: t.dataset.suspDel }, (res) => {
        SAVED.suspensions = res.suspensions;
        adminFlash = "Deleted the suspension.";
      });
    }
    if (t.dataset.delVod) {
      return adminSave(t, { action: "removeVod", id: t.dataset.delVod }, (res) => {
        SAVED.vods = res.vods;
        adminFlash = "Removed the VOD.";
      });
    }

    // Predictions (saved in this browser only)
    if (t.dataset.pick || t.id === "predLock" || t.id === "predReset" || t.id === "predStandings") {
      const state = loadPred();
      if (t.dataset.pick) state.picks[t.dataset.pick] = t.dataset.team;
      if (t.id === "predLock") state.locked = !state.locked;
      if (t.id === "predReset") {
        if (!confirm(bracket() ? "Clear all your picks?" : "Clear your playoff teams and all your picks?")) return;
        state.seeds = {};
        state.picks = {};
      }
      if (t.id === "predStandings") {
        LEAGUE.conferences.forEach((c) => { state.seeds[c.name] = standingsOrder(c.name).slice(0, PRED_SEEDS).map((x) => x.name); });
      }
      savePred(state);
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
      return;
    }

    // Playoff bracket editor
    const act = t.dataset.poAct;
    if (act) {
      const d = draftPlayoffs();
      const r = Number(t.dataset.r), g = Number(t.dataset.g);
      if (act === "addRound") d.rounds.push({ name: d.rounds.length ? `Round ${d.rounds.length + 1}` : "Round 1", games: [newGame()] });
      if (act === "addGame") d.rounds[r].games.push(newGame());
      if (act === "delGame") d.rounds[r].games.splice(g, 1);
      if (act === "delRound" && confirm(`Delete ${d.rounds[r].name} and its games?`)) d.rounds.splice(r, 1);
      if (act === "send") sendWinners(r);
      if (act === "removeLogo") d.logo = "";
      if (act === "clear") {
        if (!confirm("Clear the whole bracket? The Playoff page goes back to \"Coming soon\" once you save.")) return;
        poDraft = emptyBracket();
        adminError = "";
        adminFlash = "Bracket cleared. Press Save playoffs to take it off the site.";
        return render();
      }
      if (act === "save") {
        return adminSave(t, { action: "savePlayoffs", playoffs: d }, (res) => {
          SAVED.playoffs = res.playoffs;
          poDraft = null;
          adminFlash = "Saved the playoff bracket. It's on the Playoff page now.";
        });
      }
      showPoEditor();
      return;
    }
    // Admin -> Primetime: star / unstar a game (stays where you were in the list), or a series back to automatic
    if (t.dataset.ptStar || t.dataset.ptReset) {
      const body = t.dataset.ptStar ? { action: "ptStar", id: t.dataset.ptStar, on: !!t.dataset.on } : { action: "ptReset", series: Number(t.dataset.ptReset) };
      const y = window.scrollY;
      await adminSave(t, body, (res) => {
        SAVED.primetime = res.primetime;
        adminFlash = body.action === "ptReset" ? `Series ${body.series} is back to the automatic pick.`
          : `${body.id} is ${body.on ? "now" : "no longer"} a primetime game.`;
      });
      window.scrollTo(0, y);
      return;
    }
    if (t.dataset.dlReset) {
      return adminSave(t, { action: "resetDeadline", series: Number(t.dataset.dlReset) }, (res) => {
        SAVED.deadlines = res.deadlines;
        adminFlash = `Series ${t.dataset.dlReset} is back to the bot's date.`;
      });
    }
    if (t.dataset.delStream) {
      const keep = "keep" in t.dataset;
      return adminSave(t, { action: "removeStream", id: t.dataset.delStream, keep }, (res) => {
        SAVED.streams = res.streams;
        SAVED.vods = res.vods;
        adminFlash = keep
          ? "Took the stream off the home page. It stays on its game card as the replay (it's also on the VODs page)."
          : "Removed the live stream from the home page.";
      });
    }

    if (t.id === "resClear") { resDraft = null; render(); return; }
    if (t.id === "txClear") { txDraft = null; render(); return; }
    // Compare: swap the two players
    if (t.id === "cmpSwap") {
      location.hash = `#/compare/${cmp.scope}/${encodeURIComponent(cmp.b)}/${encodeURIComponent(cmp.a)}`;
      return;
    }

    // All-Flag adder
    if (t.id === "afClear") { afDraft = null; return renderKeepScroll(); }
    if (t.id === "afSave" || t.dataset.afDel) {
      const del = t.dataset.afDel;
      if (del && !confirm(`Delete the Season ${del} All-Flag teams?`)) return;
      if (!del && !afDraft.parsed.season) { adminError = "Type the season first."; return renderKeepScroll(); }
      if (!del && afDraft.parsed.picks.some((p) => !p.player)) { adminError = "Every pick needs a player name."; return renderKeepScroll(); }
      t.disabled = true;
      try {
        if (del) {
          await adminCall({ action: "deleteAllFlag", season: del });
          reloadWithFlash(`Deleted the Season ${del} All-Flag teams.`);
        } else {
          const { season, picks } = afDraft.parsed;
          await adminCall({ action: "saveAllFlag", season, picks: picks.map(({ tier, side, pos, team, player }) => ({ tier, side, pos, team, player })) });
          afDraft = null;
          reloadWithFlash(`Saved the Season ${season} All-Flag teams (${picks.length} picks). Everyone sees them now.`);
        }
      } catch (err) {
        adminError = err.message;
        renderKeepScroll();
      }
      return;
    }

    if (t.id === "txSave" || t.dataset.delUpdate) {
      const del = t.dataset.delUpdate;
      if (del && !confirm("Delete this transaction? It comes off the Updates page and the roster.")) return;
      t.disabled = true;
      try {
        if (del) {
          await adminCall({ action: "deleteUpdate", id: del });
          reloadWithFlash("Deleted the transaction.");
        } else {
          const list = txDraft.parsed.list.filter((u) => !u.dup).map(({ dup, ...u }) => u);
          await adminCall({ action: "saveUpdates", updates: list, source: txDraft.text });
          txDraft = null;
          reloadWithFlash(`Saved ${list.length} transaction${list.length === 1 ? "" : "s"}. Everyone sees ${list.length === 1 ? "it" : "them"} now.`);
        }
      } catch (err) {
        adminFlash = "";
        adminError = err.message;
        render();
      }
      return;
    }
    if (t.dataset.undoChange) {
      const what = t.dataset.undoText;
      const extra = t.dataset.undoAction === "clearGame" ? "\n\nThe recap and its stats come back. A Discord /score that was removed stays removed: post /score again for it." : "";
      if (!confirm(`Undo this change?\n\n"${what}"\n\nWhat it changed goes back to how it was right before it, for everyone.${extra}`)) return;
      t.disabled = true;
      try {
        await adminCall({ action: "revertChange", id: Number(t.dataset.undoChange) });
        reloadWithFlash(`Undone: ${what}`);
      } catch (err) {
        adminFlash = "";
        adminError = err.message;
        t.disabled = false;
        render();
      }
      return;
    }
    if (t.dataset.clearGame) {
      const id = t.dataset.clearGame;
      const e2 = allGames().find(({ g }) => g.id === id);
      const label = e2 ? (Array.isArray(e2.g.score) ? resultLabel(e2.g, e2.g.score) : `${id}: ${e2.g.teams[0]} vs ${e2.g.teams[1]}`) : id;
      if (!confirm(`Remove ${label}?\n\nEvery player's stats for this game and its score come off the site. The game goes back to not played.`)) return;
      t.disabled = true;
      try {
        await adminCall({ action: "clearGame", id, label });
        boxEditId = "";
        reloadWithFlash(`Removed every stat and the score of ${label}.`);
      } catch (err) {
        adminFlash = "";
        adminError = err.message;
        t.disabled = false;
        render();
      }
      return;
    }
    if (t.id === "resSave" || t.dataset.delResult) {
      const del = t.dataset.delResult;
      if (del && !confirm(`Remove the result for ${del}? Its score and stats come off the site.`)) return;
      t.disabled = true;
      try {
        if (del) {
          const saved = SAVED.results.find((x) => x.id === del);
          const e2 = allGames().find(({ g }) => g.id === del);
          await adminCall({ action: "deleteResult", id: del, label: saved && e2 ? resultLabel(e2.g, saved.score) : del });
          reloadWithFlash(`Removed the result for ${del}.`);
        } else {
          const g = allGames().find(({ g }) => g.id === resDraft.gameId).g;
          const { r, merge } = draftResult(g);
          // A merge doesn't send the recap text: the server turns away a recap it already has, even one with new lines,
          // and the merge itself keeps lines from being added twice
          await adminCall({ action: "saveResult", result: r, ...(merge ? {} : { source: resDraft.text }), label: resultLabel(g, r.score) });
          resDraft = null;
          reloadWithFlash(merge
            ? `Updated ${g.id}: added ${merge.added.length} and updated ${merge.updated.length} stat line${merge.updated.length === 1 ? "" : "s"}; ${merge.same} already in were left alone.`
            : `Saved ${g.id}: ${g.teams[0]} ${r.score[0]}-${r.score[1]} ${g.teams[1]}. Everyone sees it now.`);
        }
      } catch (err) {
        adminFlash = "";
        adminError = err.message;
        render();
      }
      return;
    }
    if (t.id !== "adminLogout") return;
    adminCall({ action: "logout" }).catch(() => {});
    setAdmin(null);
    leagueAuto.off = true;
    render();
  });

  app.addEventListener("input", (e) => {
    const el = e.target;
    // Typing in the bracket editor / bowl history only updates the draft (no redraw, so focus stays)
    if (el.tagName === "INPUT" && (el.hasAttribute("data-po-title") || el.dataset.poRound || el.dataset.poF)) {
      const d = draftPlayoffs();
      if (el.hasAttribute("data-po-title")) d.title = el.value;
      else if (el.dataset.poRound) d.rounds[Number(el.dataset.poRound)].name = el.value;
      else d.rounds[Number(el.dataset.r)].games[Number(el.dataset.g)][el.dataset.poF] = el.value.trim();
      return;
    }
    if (e.target.id === "resPaste") {
      updateResultDraft(e.target.value);
      showResultPreview();
      return;
    }
    if (e.target.id === "afPaste") {
      afDraft = e.target.value.trim() ? { text: e.target.value, parsed: parseAllFlag(e.target.value) } : null;
      document.getElementById("afPreview").innerHTML = allFlagPreview();
      return;
    }
    if (afDraft && e.target.id === "afSeason") { afDraft.parsed.season = Number(e.target.value) || null; return; }
    if (afDraft && e.target.dataset.afI) { afDraft.parsed.picks[Number(e.target.dataset.afI)].player = e.target.value.trim(); return; }
    if (e.target.id === "txPaste") {
      updateTxDraft(e.target.value);
      document.getElementById("txPreview").innerHTML = txPreview();
      return;
    }
    if (e.target.id === "btPlayer") {
      // Fill in the overalls a Build a Team player has now (hand-set ones; formula spots stay empty)
      const l = legendRatings().get(aliasName(e.target.value.trim()).toLowerCase());
      if (l) BT_POS.forEach((p) => { document.getElementById(`bt${p}`).value = p in l.set ? l.set[p] : ""; });
      return;
    }
    if (e.target.id === "frOvrPlayer") {
      // Fill in the hand-set overalls (formula positions stay empty) and show what the player has now
      const name = e.target.value.trim(), now = document.getElementById("frOvrNow");
      const { editOf, rate, auto, names } = frRatings();
      const known = name && [...names.values(), ...knownPlayers()].some((n) => n.toLowerCase() === String(aliasName(name)).toLowerCase());
      const ed = known ? editOf(name) : null;
      const r = known ? rate(name) : null, a = known ? auto(name) : null;
      // Every box shows the overall the player has now; data-auto = the formula's number, data-set = set by hand
      FR_POS.forEach((p) => {
        const box = document.getElementById(`frOvr${p}`);
        box.value = r ? r[p] : "";
        box.dataset.auto = a ? a[p] : "";
        box.dataset.set = ed && p in ed.r ? "1" : "";
        box.classList.toggle("is-set", !!(ed && p in ed.r));
      });
      // With hand-set overalls, show what the formula would give (what an emptied box goes back to)
      if (now) now.textContent = ed ? `Formula without the hand edits: ${FR_POS.map((p) => `${p} ${a[p]}`).join(" · ")}` : "";
      return;
    }
    if (e.target.id === "posPlayer") {
      // Show the player's current positions once a known name is typed
      const name = e.target.value.trim();
      if (!knownPlayers().some((n) => n.toLowerCase() === name.toLowerCase())) return;
      document.getElementById("posOff").value = positionOf(name, "receiving");
      document.getElementById("posDef").value = positionOf(name, "defense");
      return;
    }
    if (e.target.id === "directorySearch") {
      document.getElementById("directoryResults").innerHTML=directoryResults(e.target.value);
      clearTimeout(directoryAvatarTimer);
      directoryAvatarTimer=setTimeout(fillAvatars,350);
      return;
    }
    if (e.target.id === "statsSearch") {
      const q = e.target.value.trim().toLowerCase();
      document.getElementById("statsList").innerHTML = statsTable(
        statsRows.filter((r) => r.player.toLowerCase().includes(q) || (r.team || "").toLowerCase().includes(q))
      );
      if ("IntersectionObserver" in window) observeStatAvatars(); else fillAvatars();
      return;
    }
    if (e.target.id === "novaSearch") {
      nova.q = e.target.value;
      document.getElementById("novaList").innerHTML = novaListHtml();
      fillAvatars();
      return;
    }
    if (e.target.id !== "legacySearch") return;
    const q = e.target.value.trim().toLowerCase();
    document.getElementById("legacyList").innerHTML =
      legacyRows(legacyList.filter((p) => p.name.toLowerCase().includes(q)));
  });

  app.addEventListener("change", async (e) => {
    const el = e.target;
    if (el.id === "recordPick") return recordPicked();
    if (el.id === "scorePick") { scoreEditId = el.value; return renderKeepScroll(); }
    if (el.id === "boxPick") { boxEditId = el.value; return renderKeepScroll(); }
    if (el.dataset.seedConf) {
      const state = loadPred();
      const list = (state.seeds[el.dataset.seedConf] = (state.seeds[el.dataset.seedConf] || []).slice());
      list[Number(el.dataset.seedI)] = el.value;
      savePred(state);
      return renderKeepScroll();
    }
    if (el.tagName === "SELECT" && el.dataset.poF) {
      const game = draftPlayoffs().rounds[Number(el.dataset.r)].games[Number(el.dataset.g)];
      const f = el.dataset.poF;
      game[f] = el.value;
      // Back to TBD = the winner of the round before goes here again
      if ((f === "a" || f === "b") && !el.value) game[f === "a" ? "fromA" : "fromB"] = null;
      if ((f === "a" || f === "b") && game.adv === f && !el.value) game.adv = "";
      showPoEditor();
      return;
    }
    if (el.id === "restoreFile" && el.files && el.files[0]) { const f = el.files[0]; el.value = ""; return restoreFromFile(f); }
    if (el.id === "teamLogoFile" && el.files && el.files[0]) {
      try {
        const res = await adminCall({ action: "uploadImage", image: await shrinkImage(el.files[0]) });
        teamLogoDraft = res.url;
        adminError = "";
        adminFlash = "Logo uploaded. Press Save team to use it.";
      } catch (err) {
        adminFlash = "";
        adminError = err.message;
      }
      return renderKeepScroll();
    }
    if (el.id === "poLogo" && el.files && el.files[0]) {
      try {
        draftPlayoffs().logo = await shrinkImage(el.files[0]);
      } catch (err) {
        alert(err.message);
      }
      showPoEditor();
      return;
    }
    if (e.target.id === "resGame" && resDraft) {
      resDraft.gameId = e.target.value;
      showResultPreview();
    }
    if (e.target.id === "txDay" && txDraft && e.target.value) {
      updateTxDraft(txDraft.text, e.target.value);
      document.getElementById("txPreview").innerHTML = txPreview();
    }
    if (e.target.id === "awardSeason") location.hash = `#/awards/${e.target.value}`;
    if (e.target.id === "scheduleWeek") location.hash = `#/schedule/${e.target.value}`;
    if (e.target.id === "allFlagSeason") location.hash = `#/allflag/${e.target.value}`;
    if (e.target.id === "cmpScope") location.hash = `#/compare/${e.target.value}/${encodeURIComponent(cmp.a)}/${encodeURIComponent(cmp.b)}`;
  });

  // For interact.js (quick search + player previews): read-only views of the league data
  window.UFFSite = {
    find(q) {
      q = String(q || "").trim().toLowerCase();
      if (!q) return [];
      const pages = NAV.filter((n) => n.label.toLowerCase().includes(q)).map((n) => ({ kind: "Page", label: n.label, href: `#/${n.path}`, icon: icon(n.icon) }));
      const teams = TEAMS.filter((t) => t.name.toLowerCase().includes(q) || String(t.code || "").toLowerCase() === q)
        .map((t) => ({ kind: "Team", label: t.name, sub: `${t.w}–${t.l} · ${t.division || t.conference || ""}`, href: `#/teams/${t.slug}`, icon: teamLogo(t) }));
      const players = directoryMatches(q).filter((p) => p.name.toLowerCase().includes(q))
        .map((p) => ({ ...p, starts: p.name.toLowerCase().startsWith(q), played: compareTabs("alltime").some((c) => c.rows.has(p.name.toLowerCase())) }))
        .sort((a, b) => (b.starts - a.starts) || (b.played - a.played) || a.name.localeCompare(b.name, undefined, { sensitivity: "base" }))
        .slice(0, 8).map((p) => ({ kind: "Player", label: p.name, sub: p.t ? p.t.name : "", href: `#/players/${encodeURIComponent(p.name)}`, icon: playerArt(p.name) }));
      return [...players, ...teams.slice(0, 5), ...pages.slice(0, 4)];
    },
    peek(name) {
      const v = verifiedIdentity(name), n = v ? v.name : aliasName(name), low = n.toLowerCase();
      const t = currentTeam(n), pos = listedPositions(n);
      const lines = this.career(n);
      return `<div class="peek-top">${playerArt(n)}<div><strong>${esc(n)}</strong><small>${t ? esc(t.name) : "Free agent / archive"}${pos.length ? ` · ${esc(pos.join(", "))}` : ""}</small></div>${t ? teamLogo(t) : ""}</div>
        ${lines.length ? `<div class="peek-label">All-time</div>${lines.join("")}` : '<p class="peek-none">No career stats yet</p>'}`;
    },
    // A player's three best all-time stat tabs (by fantasy points), as short lines
    // (compact: leave out fantasy points, for small spaces like the team page's flipped roster cards)
    career(name, max = 3, compact = false) {
      const v = verifiedIdentity(name), low = (v ? v.name : aliasName(name)).toLowerCase();
      return compareTabs("alltime").map(({ key, rows }) => ({ key, r: rows.get(low), cat: allTimeCat(key) }))
        .filter((x) => x.r && x.cat).sort((a, b) => (Number(b.r.fpts) || 0) - (Number(a.r.fpts) || 0)).slice(0, max)
        .map(({ key, r, cat }) => {
          const cols = cat.columns.filter(([k]) => k !== "gp" && !(compact && k === "fpts") && r[k] != null).slice(0, 3);
          return `<div class="peek-line"><b>${esc(key)}</b>${cols.map(([k, h]) => `<span><em>${typeof r[k] === "number" ? r[k].toLocaleString() : esc(r[k])}</em>${esc(h)}</span>`).join("")}</div>`;
        });
    },
    // A team's next game with a known kickoff time: { at (ms), opp, week }
    teamKickoff(slug) {
      const t = TEAMS.find((x) => x.slug === slug);
      if (!t) return null;
      const next = teamSchedule(t).find(({ g }) => !Array.isArray(g.score));
      if (!next) return null;
      const at = Number(ptStart(next.g.id)) || Date.parse(ptStart(next.g.id) || "") || 0;
      return at > Date.now() ? { at, opp: next.g.teams.find((n) => n !== t.name) || "", week: next.wk.week } : null;
    },
    // Someone with career stats, for the search box's Random player button
    randomPlayer() {
      const names = [...new Set(compareTabs("alltime").flatMap(({ rows }) => [...rows.values()].map((r) => r.player)))];
      return names.length ? names[Math.floor(Math.random() * names.length)] : "";
    },
    fillAvatars: () => fillAvatars()
  };

  /* ---------- First visit: the intro ---------- */

  // Plays once per browser (add ?intro to the address to see it again). The crest and name come in,
  // then a welcome card with the season at a glance and four places to start. Esc, Skip or Enter closes it.
  const INTRO_KEY = "uffIntroSeen1";
  function showIntro() {
    if (window.__UFF_TAKEOVER__) return;
    let seen = false;
    try { seen = !!localStorage.getItem(INTRO_KEY); localStorage.setItem(INTRO_KEY, String(Date.now())); } catch { seen = true; }
    if (seen && !/[?&]intro\b/.test(location.search)) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const champ = (bowlEntries().find((b) => !b.hide && b.champion) || {}).champion || "";
    const bowls = bowlEntries().filter((b) => !b.hide && b.champion).length;
    const champTeam = TEAMS.find((t) => t.name === champ);
    const stops = [
      ["#/scores", "Scores & Schedule", "Every game, every week, live box scores"],
      ["#/teams", "Teams", `${TEAMS.length} franchises, rosters and logos`],
      ["#/legacy", "Stats & Legacy", "Leaders, records and the all-time board"],
      ["#/franchise", "Franchise Mode", "Draft a team and run your own season"]
    ];
    const box = document.createElement("div");
    box.className = `uff-intro${still ? " is-still" : ""}`;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Welcome to UFF");
    box.innerHTML = `
      <div class="ui-field" aria-hidden="true">${Array.from({ length: 11 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>
      <div class="ui-glow" aria-hidden="true"></div>
      <button type="button" class="ui-skip" data-intro-close>Skip intro</button>
      <div class="ui-splash">
        <div class="ui-crest"><span class="ui-ring"></span><img src="logo-main.png" alt=""></div>
        <h1 class="ui-name"><span>United</span> <span>Flag</span> <span>Football</span></h1>
        <p class="ui-tag">Season ${roman(LEAGUE.season)} &middot; The league is live</p>
      </div>
      <div class="ui-card">
        <div class="ui-card-head">
          <img src="logo-main.png" alt="">
          <div><span class="ui-eyebrow">Welcome to</span><h2>UFF</h2></div>
        </div>
        <p class="ui-lede">The home of United Flag Football: every score, stat, signing and story from around the league.</p>
        <div class="ui-facts">
          <div><b>${roman(LEAGUE.season)}</b><span>Season</span></div>
          <div><b>${TEAMS.length}</b><span>Teams</span></div>
          <div><b>${bowls}</b><span>Flag Bowls</span></div>
          ${champ ? `<div class="ui-champ">${champTeam && champTeam.logo ? `<img src="${esc(gfxSrc(champTeam.logo))}" alt="">` : ""}<span><small>Reigning champion</small>${esc(champ)}</span></div>` : ""}
        </div>
        <div class="ui-stops">${stops.map(([href, title, sub], i) => `
          <a href="${href}" class="ui-stop" data-intro-close style="--d:${i}"><strong>${esc(title)}</strong><span>${esc(sub)}</span><em aria-hidden="true">&rarr;</em></a>`).join("")}
        </div>
        <button type="button" class="ui-enter" data-intro-close>Enter the site</button>
      </div>`;
    document.body.appendChild(box);
    document.documentElement.classList.add("uff-intro-open");
    const toCard = () => { if (!box.classList.contains("show-card")) { box.classList.add("show-card"); setTimeout(() => box.querySelector(".ui-enter")?.focus({ preventScroll: true }), 50); } };
    // The splash waits for the crest to load (at most 1.5s), so a slow phone still sees the whole thing
    let timer = 0;
    const go = () => { if (!box.classList.contains("is-wait")) return; box.classList.remove("is-wait"); timer = setTimeout(toCard, 2600); };
    if (still) toCard();
    else {
      box.classList.add("is-wait");
      const crest = box.querySelector(".ui-crest img");
      if (crest.complete && crest.naturalWidth) go();
      else { crest.addEventListener("load", go, { once: true }); crest.addEventListener("error", go, { once: true }); setTimeout(go, 1500); }
    }
    const close = () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      box.classList.add("is-leaving");
      document.documentElement.classList.remove("uff-intro-open");
      setTimeout(() => box.remove(), still ? 0 : 450);
    };
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "Tab") { // keep the keyboard inside the intro
        const f = [...box.querySelectorAll("button, a")].filter((x) => x.offsetParent);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    box.addEventListener("click", (e) => {
      const t = e.target.closest("[data-intro-close]");
      if (t) return close();
      if (!box.classList.contains("show-card")) toCard(); // a tap on the splash skips ahead
    });
  }

  window.addEventListener("hashchange", render);
  render();
  try { showIntro(); } catch (err) { console.warn("intro", err); }
  window.dispatchEvent(new Event("uffsite-ready")); // interact.js starts now (after the first page is drawn)
  loadAccount().then(() => { if (/^#\/(sign-in|create-account|account|admin|uff-admin|rewards|uff-predictions)/.test(location.hash)) render(); });

  /* ---------- Live updates ---------- */

  // While the page is open it checks the server every 30 seconds (and as soon as you come back to the tab).
  // When a score, transaction, stream or anything else changed, the page reloads where you were. If that would
  // interrupt you (typing, a video playing, Admin, a game of Build a Team), a "New updates" button shows instead.
  const LIVE_EVERY = 30 * 1000;
  const NO_RELOAD = ["admin", "build", "franchise", "predictions", "uff-predictions", "compare", "sign-in", "create-account", "account", "uff-admin", "rewards"];
  let liveBusy = false, updateWaiting = false;

  const interrupts = () => {
    const section = location.hash.replace(/^#\/?/, "").split("/")[0];
    const typing = document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    const watching = [...document.querySelectorAll("iframe")].some((f) => f.getAttribute("src") && f.offsetParent !== null);
    return NO_RELOAD.includes(section) || typing || watching;
  };

  function reloadInPlace() {
    try { sessionStorage.setItem("uffScroll", JSON.stringify({ hash: location.hash, y: window.scrollY })); } catch (e) {}
    location.reload();
  }

  function showUpdateButton() {
    if (document.getElementById("liveUpdate")) return;
    const btn = document.createElement("button");
    btn.id = "liveUpdate";
    btn.type = "button";
    btn.className = "live-update";
    btn.innerHTML = `<span class="live-dot"></span>New updates &middot; Refresh`;
    btn.addEventListener("click", reloadInPlace);
    document.body.appendChild(btn);
  }

  async function checkForUpdates() {
    if(document.hidden||liveBusy||updateWaiting)return;
    liveBusy=true;
    try{
      const [league,legacy]=await Promise.all([readNova("league"),readNova("legacy")]);
      if((league&&JSON.stringify(league)!==JSON.stringify(novaLeagueData))||(legacy&&JSON.stringify(legacy)!==JSON.stringify(novaLegacyData))){
        updateWaiting=true;showUpdateButton();
      }
      // Something saved on the Admin page (by anyone) shows the update button too
      if(!updateWaiting){
        const res=await fetch(API,{cache:"no-store",signal:AbortSignal.timeout(6000)});
        const text=res.ok?await res.text():"";
        if(text&&savedText&&text!==savedText){updateWaiting=true;showUpdateButton();}
      }
    }catch(e){
    }finally{liveBusy=false;}
    return; // Original archive endpoint is not a live feed.
    if (document.hidden || liveBusy) return;
    if (updateWaiting) return interrupts() ? showUpdateButton() : reloadInPlace();
    liveBusy = true;
    try {
      const res = await fetch(API, { cache: "no-store" });
      const text = res.ok ? await res.text() : "";
      if (text && savedText && text !== savedText) {
        updateWaiting = true;
        if (interrupts()) showUpdateButton();
        else reloadInPlace();
      }
    } catch (e) {}
    liveBusy = false;
  }

  loadLiveGraphics();
  setInterval(loadLiveGraphics, 60000);
  loadPublicFeeds();
  loadNews();
  setInterval(loadPublicFeeds, 120000);
  setInterval(checkForUpdates, LIVE_EVERY);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) checkForUpdates(); });
  // Back where you were after an update reload
  try {
    const at = JSON.parse(sessionStorage.getItem("uffScroll") || "null");
    sessionStorage.removeItem("uffScroll");
    if (at && at.hash === location.hash) requestAnimationFrame(() => window.scrollTo(0, at.y));
  } catch (e) {}
})();
