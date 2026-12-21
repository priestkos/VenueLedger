// VenueLedger mock-up kit: sample data plus the window pieces MainWindow.cs draws.
// Every string in VL_DATA was printed by the plugin's own logic files (Board.Build, Travel.Preview, Exporter.Build,
// Importer.Preview, AlertPlanner.Check, LedgerLink.Describe, ListView.Apply) compiled into a scratch console harness,
// for five made-up venues at 2026-11-17 15:15 UTC (Tuesday 20:45 on an IST system clock, board clock = system).
window.VL_DATA = {
 "clock": "20:45:00",
 "header": "your time  |  5 venues | compare in IST · Asia/Kolkata UTC+05:30  |  system clock: IST · Asia/Kolkata UTC+05:30",
 "boardZoneText": "IST · Asia/Kolkata UTC+05:30",
 "rows": [
  {
   "name": "* Moonlit Lounge",
   "line": "closed - opens in 15m",
   "detail": "21:00-01:00 your time | Tue-Sat (IST)",
   "own": "21:00-01:00 IST",
   "your": "21:00-01:00 +1d",
   "len": "4h",
   "status": "closed - opens at 21:00 (in 15m)",
   "days": "Tue-Sat (IST)",
   "segs": [
    [
     21,
     24,
     0
    ]
   ],
   "schedule": "21:00-01:00 IST   ->   21:00-01:00 +1d IST   (4h)",
   "travel": "/li ultros goblet 12 8",
   "travelIsCmd": true,
   "listLine": "Moonlit Lounge - 21:00-01:00 IST (closed - opens at 21:00 (in 15m)) - Tue-Sat (IST)"
  },
  {
   "name": "Gilded Quill Cafe",
   "line": "closed - opens in 8h 45m",
   "detail": "05:30-09:30 your time",
   "own": "19:00-23:00 ET",
   "your": "05:30-09:30",
   "len": "4h",
   "status": "closed - opens tomorrow at 05:30 (in 8h 45m)",
   "days": "",
   "segs": [
    [
     5.5,
     9.5,
     0
    ]
   ],
   "schedule": "19:00-23:00 ET   ->   05:30-09:30 IST   (4h)",
   "travel": "/li ultros lavender 3 14",
   "travelIsCmd": true,
   "listLine": "Gilded Quill Cafe - 05:30-09:30 IST (closed - opens tomorrow at 05:30 (in 8h 45m)) - every day"
  },
  {
   "name": "Starfall Bathhouse",
   "line": "closed - opens in 3d 21h",
   "detail": "18:30-22:30 your time | Sat (JST)",
   "own": "22:00-02:00 JST",
   "your": "18:30-22:30",
   "len": "4h",
   "status": "closed - opens Sat 21 Nov at 18:30 (in 3d 21h)",
   "days": "Sat (JST)",
   "segs": [],
   "schedule": "22:00-02:00 JST   ->   18:30-22:30 IST   (4h)",
   "travel": "/li ultros shirogane 7 22",
   "travelIsCmd": true,
   "listLine": "Starfall Bathhouse - 18:30-22:30 IST (closed - opens Sat 21 Nov at 18:30 (in 3d 21h)) - Sat (JST)"
  },
  {
   "name": "* Ashen Rose",
   "line": "closed - opens in 3d 3h",
   "detail": "00:30-04:30 your time | Fri, Sat (CET)",
   "own": "20:00-00:00 CET",
   "your": "00:30-04:30",
   "len": "4h",
   "status": "closed - opens Sat 21 Nov at 00:30 (in 3d 3h)",
   "days": "Fri, Sat (CET)",
   "segs": [],
   "schedule": "20:00-00:00 CET   ->   00:30-04:30 IST   (4h)",
   "travel": "/li ultros empyreum 20 41",
   "travelIsCmd": true,
   "listLine": "Ashen Rose - 00:30-04:30 IST (closed - opens Sat 21 Nov at 00:30 (in 3d 3h)) - Fri, Sat (CET)"
  },
  {
   "name": "Lantern Tea House",
   "line": "open - closes in 1h 45m",
   "detail": "18:30-22:30 your time",
   "own": "13:00-17:00 GMT",
   "your": "18:30-22:30",
   "len": "4h",
   "status": "OPEN - closes in 1h 45m",
   "days": "",
   "segs": [
    [
     18.5,
     22.5,
     1
    ]
   ],
   "schedule": "13:00-17:00 GMT   ->   18:30-22:30 IST   (4h)",
   "travel": "/li ultros mist w5 subdivision apartment 12",
   "travelIsCmd": true,
   "listLine": "Lantern Tea House - 18:30-22:30 IST (OPEN - closes in 1h 45m) - every day"
  }
 ],
 "nowHours": 20.75,
 "dayHours": 24,
 "gridHours": [
  6,
  12,
  18
 ],
 "board_All": [
  "Lantern Tea House",
  "Moonlit Lounge",
  "Gilded Quill Cafe",
  "Ashen Rose",
  "Starfall Bathhouse"
 ],
 "board_Next12Hours": [
  "Lantern Tea House",
  "Moonlit Lounge",
  "Gilded Quill Cafe"
 ],
 "board_OpenNow": [
  "Lantern Tea House"
 ],
 "board_Favourites": [
  "Moonlit Lounge",
  "Ashen Rose"
 ],
 "ledger_All": [
  "Moonlit Lounge",
  "Gilded Quill Cafe",
  "Starfall Bathhouse",
  "Ashen Rose",
  "Lantern Tea House"
 ],
 "tags": [
  "bathhouse",
  "café",
  "club",
  "lounge"
 ],
 "export": "VENUE LEDGER - 5 venues\nBoard clock: IST · Asia/Kolkata UTC+05:30 - exported Tue 17 Nov 2026 20:45\nOpen right now: 1 venue\n\n1. Moonlit Lounge   [CLOSED - OPENS AT 21:00 (IN 15M)]\n   Location  World Ultros · The Goblet · Ward 12 · Plot 8\n   Address   World Ultros · The Goblet · Ward 12 · Plot 8\n   Travel    /li ultros goblet 12 8\n   Hours     21:00-01:00 IST  ->  21:00-01:00 +1d IST  (4h)\n   Days      Tue-Sat (IST)\n   Tags      club, lounge\n   Website   https://moonlit.example\n   Discord   https://discord.gg/example\n   Notes     Doors at 9. Formal on Saturdays.\n\n2. Gilded Quill Cafe   [CLOSED - OPENS TOMORROW AT 05:30 (IN 8H 45M)]\n   Location  Ward 3, Plot 14, Lavender Beds, Ultros\n   Address   World Ultros · Lavender Beds · Ward 3 · Plot 14\n   Travel    /li ultros lavender 3 14\n   Hours     19:00-23:00 ET  ->  05:30-09:30 IST  (4h)\n   Days      every day\n   Tags      café\n\n3. Starfall Bathhouse   [CLOSED - OPENS SAT 21 NOV AT 18:30 (IN 3D 21H)]\n   Address   World Ultros · Shirogane · Ward 7 · Plot 22\n   Travel    /li ultros shirogane 7 22\n   Hours     22:00-02:00 JST  ->  18:30-22:30 IST  (4h)\n   Days      Sat (JST)\n   Tags      bathhouse\n\n4. Ashen Rose   [CLOSED - OPENS SAT 21 NOV AT 00:30 (IN 3D 3H)]\n   Address   World Ultros · Empyreum · Ward 20 · Plot 41\n   Travel    /li ultros empyreum 20 41\n   Hours     20:00-00:00 CET  ->  00:30-04:30 IST  (4h)\n   Zone      Europe/Paris\n   Days      Fri, Sat (CET)\n   Tags      club\n\n5. Lantern Tea House   [OPEN - CLOSES IN 1H 45M]\n   Address   World Ultros · Mist · Ward 5 · Apartment 12 (subdivision)\n   Travel    /li ultros mist w5 subdivision apartment 12\n   Hours     13:00-17:00 GMT  ->  18:30-22:30 IST  (4h)\n   Days      every day\n   Tags      café\n",
 "alerts": [
  "Moonlit Lounge opens in 15 min (21:00 your time)."
 ],
 "doorbell": "5 opens · last 2026-11-14 21:00, 4h 2m, 14 guests, peak 11",
 "importText": "Club Nebula - Fri 9pm-1am EST\nVelvet Room - Sat 10pm-2am CST\nStarfall Bathhouse - Sat 10pm-2am JST\nGilded Quill Cafe - daily 6pm-11pm ET",
 "importCounts": [
  1,
  1,
  1,
  1
 ],
 "importItems": [
  {
   "kind": "New",
   "name": "Club Nebula",
   "sel": true,
   "changes": "",
   "summary": "21:00-01:00 America/New_York | Fri",
   "note": "EST read as the local US clock (America/New_York), which follows daylight saving."
  },
  {
   "kind": "Duplicate",
   "name": "Starfall Bathhouse",
   "sel": false,
   "changes": "",
   "summary": "22:00-02:00 Asia/Tokyo | Sat",
   "note": ""
  },
  {
   "kind": "Changed",
   "name": "Gilded Quill Cafe",
   "sel": false,
   "changes": "hours",
   "summary": "18:00-23:00 America/New_York | every day",
   "note": ""
  }
 ],
 "importProblems": [
  "Velvet Room - Sat 10pm-2am CST  ->  CST is ambiguous: US Central or China Standard Time - write CT or America/Chicago (US), Asia/Shanghai (China)."
 ],
 "worldLabel": "Ultros (Primal)",
 "zones": [
  "System - IST · Asia/Kolkata UTC+05:30",
  "JST · Asia/Tokyo UTC+09:00",
  "ET · America/New_York UTC-05:00",
  "CET · Europe/Paris UTC+01:00",
  "GMT · Europe/London UTC+00:00"
 ],
 "daysLabel": "(IST days)"
};

(() => {
  const D = window.VL_DATA;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const w = (px) => (px == null ? "" : typeof px === "number" ? `width:${px}px;` : `width:${px};`);
  const frame = (val, width, hint, cls) => `<span class="frame${hint ? " hint" : ""}${cls ? " " + cls : ""}" style="${w(width)}">${esc(val)}</span>`;
  // MaterialKos.Button(label, kind, FontAwesomeIcon) as MainWindow.cs draws each one; sized by its label (kos.js).
  const KINDS = { "New venue": ["filled", "Plus"], "Duplicate": ["tonal", "Clone"], "Delete": ["text", "TrashAlt"],
    "Copy travel": ["tonal", "Copy"], "Open": ["tonal", "ExternalLinkAlt"], "Copy": ["text", "Copy"], "Copy list": ["filled", "Copy"],
    "Save .txt": ["tonal", "Save"], "Preview": ["filled", "Eye"], "Clear": ["text", "Eraser"] };
  const btn = (label, width, cls) => {
    const [kind, icon] = KINDS[label] || (/^Apply \d+ ticked$/.test(label) ? ["filled", "Check"] : ["tonal", null]);
    return window.KOS.btn(label, kind, icon, { state: /\bhover\b/.test(cls || "") ? "hover" : undefined })
      .replace('class="mb ', `data-label="${esc(label)}" class="btn ${(cls || "").replace(/\bhover\b/, "")} mb `);
  };
  const combo = (val, width, cls) => `<span class="combo${cls ? " " + cls : ""}" style="${w(width)}"><span class="v">${esc(val)}</span><span class="a">&#x25BC;</span></span>`;
  const int = (val, width, id) => `<span class="int"${id ? ` id="${id}"` : ""} style="${w(width)}"><span class="v">${esc(val)}</span><span class="pm">-</span><span class="pm">+</span></span>`;
  // MaterialKos.Switch(label, ref on)
  const check = (on, label, cls) => window.KOS.sw(label, on).replace('class="sw ', `class="sw ${cls ? cls + " " : ""}`);
  const t = (text, cls) => `<div class="t${cls ? " " + cls : ""}">${esc(text)}</div>`;
  // MainWindow.Section = Kos.Section: Spacing, the diamond, the title in capitals, the rule.
  const sec = (label) => window.KOS.section(label);

  const HEADER_TAIL = D.header.slice(D.header.indexOf("your time"));
  // DrawHeader: the HH:mm:ss clock, SameLine, the TextDisabled summary, Separator.
  const header = (clock) => `<div class="row" style="margin-bottom:0"><span>${esc(clock || D.clock)}</span><span class="dis pre">${esc(HEADER_TAIL)}</span></div><div class="sep"></div>`;
  const TABS = ["Ledger", "Board", "Export", "Import", "Settings"];
  const tabs = (sel) => `<div class="tabbar">${TABS.map((n, i) => `<span class="tab${i === sel ? " sel" : ""}" data-tab="${i}">${esc(n)}</span>`).join("")}</div>`;
  // DrawFooter: Spacing, Separator, New venue (120) / Duplicate (100) / Delete (80), the flash line.
  const footer = (flash) => `<div class="sp"></div><div class="sep"></div><div class="row" style="margin-bottom:0">${btn("New venue", 120)}${btn("Duplicate", 100)}${btn("Delete", 80)}${flash ? `<span class="flash">${esc(flash)}</span>` : ""}</div>`;

  const row = (name) => D.rows.find((r) => r.name.replace(/^\* /, "") === name);

  // ------------------------------------------------------------ Ledger tab
  function ledger(o) {
    o = o || {};
    const sel = o.selected || "Moonlit Lounge";
    const list = D.ledger_All.map((n) => {
      const r = row(n);
      return `<div class="selectable${n === sel ? " on" : ""}" data-venue="${esc(n)}">${esc(r.name)}</div>` +
        `<div class="ind">${t(r.line, "dis nw")}${r.detail ? t(r.detail, "dis nw") : ""}</div><div class="sp"></div>`;
    }).join("");
    const r = row(sel);
    const v = VENUES[sel];
    const fr = (label, body) => `<tr><td>${esc(label)}</td><td>${body}</td></tr>`;
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => check(v.days.includes(d), d)).join("");
    const editor = sec("Venue") + `<table class="fields">` +
      fr("Name", `<div class="row">${frame(v.name, null, false, "grow")}${check(v.favourite, "Favourite")}</div>`) +
      fr("Tags", `<div class="row">${frame(v.tags, "100%")}</div>`) +
      fr("Location", `<div class="row">${v.location ? frame(v.location, "100%") : frame("Ward 12, Plot 30, Lavender Beds, Mateus", "100%", true)}</div>` +
        `<div class="row"><span${r.travelIsCmd ? "" : ' class="dis"'}>${esc(r.travel)}</span>${btn("Copy travel", null, o.copyHover ? "hover" : "")}</div>`) +
      fr("Address", `<div class="row">${combo(D.worldLabel, 150)}${combo(v.district, 140)}${int(String(v.ward), 92)}${int(String(v.plot), 92)}</div>` +
        `<div class="row">${combo("House", 110)}</div>` +
        t("The address is optional - district, ward and plot build the travel command.", "dis nw")) +
      fr("Website", `<div class="row">${frame(v.website, null, false, "grow")}${btn("Open")}${btn("Copy")}</div>`) +
      fr("Discord", `<div class="row">${frame(v.discord, null, false, "grow")}${btn("Open")}${btn("Copy")}</div>`) +
      fr("Opens", `<div class="row">${frame(v.opens, 78)}${combo(D.zones[0], 272)}<span class="dis">(${esc(r.len)} session)</span></div>`) +
      fr("Closes", `<div class="row">${frame(v.closes, 78)}${combo(D.zones[0], 272)}</div>`) +
      fr("Days", `<div class="row" style="gap:4px 8px">${days}<span class="dis">${esc(D.daysLabel)}</span></div>`) +
      fr("Schedule", t(r.schedule, "pre") + t(r.status)) +
      (o.doorbell === false ? "" : fr("Doorbell14", `<div class="t" id="doorbell">${esc(D.doorbell)}</div>`)) +
      fr("Notes", `<div class="frame multi" style="width:100%;height:84px">${esc(v.notes)}</div>`) +
      `</table>`;
    return `<div class="panes" data-fill="44" style="display:flex;gap:8px;flex:none">` +
      `<div class="child" style="width:264px;flex:none">${sec("Ledger")}` +
        `<div class="row">${frame("filter (name, location, tag)", "100%", true)}</div>` +
        `<div class="row">${combo("All venues", "calc(50% - 4px)")}${combo("Ledger order", "calc(50% - 4px)")}</div>` +
        `<div class="row">${combo("any tag", "100%")}</div>${list}</div>` +
      `<div class="child editor" style="flex:1"><div class="scroller">${editor}</div></div>` +
      `</div>`;
  }
  const VENUES = {
    "Moonlit Lounge": {
      name: "Moonlit Lounge", favourite: true, tags: "club, lounge", location: "World Ultros \u00b7 The Goblet \u00b7 Ward 12 \u00b7 Plot 8",
      district: "The Goblet", ward: 12, plot: 8, website: "https://moonlit.example", discord: "https://discord.gg/example",
      opens: "21:00", closes: "01:00", days: ["Tue", "Wed", "Thu", "Fri", "Sat"], notes: "Doors at 9. Formal on Saturdays.",
    },
  };

  // ------------------------------------------------------------ Board tab
  const SHOW = ["All venues", "Open now", "Next 12 hours", "Favourites"];
  const SHOW_KEY = ["board_All", "board_OpenNow", "board_Next12Hours", "board_Favourites"];
  function strip(r) {
    const pct = (h) => `${(h / D.dayHours) * 100}%`;
    return `<div class="strip">${D.gridHours.map((h) => `<span class="g" style="left:${pct(h)}"></span>`).join("")}` +
      r.segs.map(([a, b, live]) => `<span class="seg${live ? " live" : ""}" style="left:${pct(a)};width:calc(${pct(b - a)})"></span>`).join("") +
      `<span class="now" style="left:${pct(D.nowHours)}"></span></div>`;
  }
  function board(o) {
    o = o || {};
    const show = o.show || 0;
    const rows = D[SHOW_KEY[show]].map(row);
    const table = `<table class="btable"><colgroup><col style="width:56%"><col style="width:132px"><col style="width:120px"><col style="width:56px"><col style="width:44%"><col style="width:170px"></colgroup>` +
      `<tr><th>Venue</th><th>Hours</th><th>Your time</th><th>Length</th><th>Status</th><th>Today</th></tr>` +
      rows.map((r) => `<tr><td>${t(r.name)}${r.days ? t(r.days, "dis") : ""}</td><td>${esc(r.own)}</td><td>${esc(r.your)}</td><td>${esc(r.len)}</td><td>${esc(r.status)}</td><td>${strip(r)}</td></tr>`).join("") +
      `</table>`;
    return `<div class="child" data-fill="44" style="flex:none">${sec("Board")}` +
      `<div class="row">${check(true, "24h")}${combo(SHOW[show], 140, o.showOpen ? "open" : "")}${combo("any tag", 140)}</div>` +
      t("Every venue's hours projected onto " + D.boardZoneText + ". The line marks now.", "dis nw") +
      table + `</div>`;
  }

  // ------------------------------------------------------------ Export tab
  function exportTab() {
    return sec("Export") +
      `<div class="row">${check(true, "Include travel commands")}${check(true, "Include notes")}<span class="dis">24-hour is set on the board.</span></div>` +
      `<div class="sp"></div>` +
      `<div class="child exportbox" data-fill="96" style="flex:none"><div class="scroller" style="white-space:pre-wrap;line-height:var(--line)">${esc(D.export)}</div></div>` +
      `<div class="sp"></div><div class="row">${btn("Copy list", 120)}${btn("Save .txt", 120)}</div>`;
  }

  // ------------------------------------------------------------ Import tab
  function importTab(o) {
    o = o || {};
    const previewed = o.previewed !== false;
    const text = o.text == null ? D.importText : o.text;
    const [nNew, nChanged, nDup, nRefused] = D.importCounts;
    const items = D.importItems.map((it) => {
      let head;
      if (it.kind === "Duplicate") head = t("already in the ledger - " + it.name, "dis");
      else head = `<div class="row" style="margin-bottom:0">${check(it.sel, (it.kind === "New" ? "add - " : "overwrite - ") + it.name)}${it.kind === "Changed" ? `<span class="dis">changes: ${esc(it.changes)}</span>` : ""}</div>`;
      return head + `<div class="ind24">${t(it.summary, "dis nw")}${it.note ? t(it.note, "dis nw") : ""}</div>`;
    }).join("");
    const ticked = D.importItems.filter((i) => i.sel && i.kind !== "Duplicate").length;
    const box = `<div class="frame multi" ${previewed ? 'style="width:100%;height:110px;flex:none"' : 'data-fill="80" style="width:100%;flex:none"'}>${esc(text)}</div>`;
    return sec("Import") +
      t("Paste text from this plugin's Export, or listing lines like \"Club Nebula - Fri 9pm-1am ET\". Nothing changes until you press Apply.", "dis nw") +
      box + `<div class="sp"></div>` +
      `<div class="row">${btn("Preview", 100, "preview-btn")}${btn("Clear", 80)}` +
      (previewed ? `<span class="dis">Listing lines: ${nNew} new, ${nChanged} changed, ${nDup} already in the ledger, ${nRefused} refused.</span>` : "") + `</div>` +
      (previewed
        ? `<div class="child" data-fill="69" style="flex:none">${items}<div class="sp"></div>${t("Refused (nothing was guessed):")}` +
          D.importProblems.map((p) => `<div class="refused" style="line-height:var(--line);white-space:normal">${esc(p)}</div>`).join("") + `</div>` +
          `<div class="sp"></div><div class="row">${btn("Apply " + ticked + " ticked", 140)}</div>`
        : "");
  }

  // ------------------------------------------------------------ Settings tab
  function settings(o) {
    o = o || {};
    const lbl = (s) => `<span style="width:142px">${esc(s)}</span>`; // SameLine(150): the combo starts at x = 150
    return sec("Settings") +
      `<div class="row">${lbl("Compare in")}${combo(D.zones[0], 272)}</div>` +
      t("The clock the Board, the \"your time\" column, the export and /venue list convert into.", "dis nw") +
      `<div class="sp"></div>` +
      `<div class="row">${lbl("New venues start in")}${combo(D.zones[0], 272)}</div>` +
      t("The opening and closing zone a venue made with New venue begins with. Existing venues keep theirs.", "dis nw") +
      `<div class="sp"></div><div class="row">${check(true, "24-hour clock")}</div>` +
      `<div class="sp"></div>${t("Board clock now: " + D.boardZoneText, "dis")}` +
      sec("Window") +
      `<div class="row">${check(false, "Frosted window")}<span class="dis">(?)</span></div>` +
      sec("Opens-soon alerts") +
      `<div class="row">${check(true, "Alert before a favourite opens", "alerts-check")}</div>` +
      `<div class="row">${int("15", 110)}<span>minutes before</span></div>` +
      `<div class="row">${combo("Toast + chat echo", 180)}<span>shown as</span></div>`;
  }

  // ------------------------------------------------------------ the window
  // Window("Venue Ledger###VenueLedgerMain"), NoCollapse: title bar with the close button, resizable.
  function win(opts, tab, body, flash, clock) {
    return `<div class="win" style="left:${opts.left}px;top:${opts.top}px;width:${opts.width}px;height:${opts.height}px">` +
      `<div class="titlebar"><span>Venue Ledger</span><span class="x">&#x2715;</span></div>` +
      `<div class="wbody">${header(clock)}${tabs(tab)}${body}${tab === 4 ? "" : ""}<div class="footer-anchor"></div>${footer(flash)}</div>` +
      `<div class="grip"></div></div>`;
  }

  // ImGui children sized avail.Y - N (data-fill = N): avail runs to the window's content bottom.
  function fit(root) {
    root.querySelectorAll(".win").forEach((wn) => {
      const body = wn.querySelector(".wbody");
      const bottom = body.getBoundingClientRect().bottom - 8;
      wn.querySelectorAll("[data-fill]").forEach((el) => {
        const top = el.getBoundingClientRect().top;
        el.style.height = `${Math.max(80, bottom - top - Number(el.dataset.fill))}px`;
      });
      // Content past the window's bottom: ImGui gives the window itself a scrollbar, scrolled to the top. (The Import
      // list is avail.Y - 44 - FrameHeightWithSpacing = 44 + 21 + 4, so the Apply row and the footer fit below it.)
      const full = body.scrollHeight, client = body.clientHeight;
      if (full > client + 1) {
        body.classList.add("overflow");
        const h = (client * client) / full;
        const bar = document.createElement("div");
        bar.className = "scrollbar";
        bar.style.top = `${body.offsetTop}px`;
        bar.style.bottom = "1px";
        bar.innerHTML = `<div class="thumb" style="height:${h}px;top:0"></div>`;
        wn.appendChild(bar);
      }
    });
  }

  // A child with default flags scrolled to `top`: thumb = client^2 / scrollHeight, placed by the scroll ratio.
  function scroll(child, top) {
    const sc = child.querySelector(".scroller") || child;
    const client = child.clientHeight - 16;
    const full = sc.scrollHeight;
    if (full <= client) return false;
    top = Math.min(top, full - client);
    sc.style.transform = `translateY(${-top}px)`;
    child.style.paddingRight = "22px";
    const h = (client * client) / full;
    const bar = document.createElement("div");
    bar.className = "scrollbar";
    bar.innerHTML = `<div class="thumb" style="height:${h}px;top:${(top / (full - client)) * (child.clientHeight - h)}px"></div>`;
    child.appendChild(bar);
    return true;
  }

  function tooltip(target, text, dx, dy) {
    const r = target.getBoundingClientRect();
    const tip = document.createElement("div");
    tip.className = "tooltip";
    tip.textContent = text;
    tip.style.left = `${dx === 9999 ? r.right + 10 : r.left + (dx ?? r.width / 2 + 16)}px`;
    tip.style.top = `${r.top + (dy ?? r.height / 2 + 14)}px`;
    document.body.appendChild(tip);
    return tip;
  }

  function popup(target, items, sel, hover) {
    const r = target.getBoundingClientRect();
    const p = document.createElement("div");
    p.className = "popup";
    p.style.left = `${r.left}px`;
    p.style.top = `${r.bottom}px`;
    p.style.minWidth = `${r.width}px`;
    p.innerHTML = items.map((s, i) => `<div class="${i === sel ? "on" : ""}${i === hover ? " hover" : ""}">${esc(s)}</div>`).join("");
    document.body.appendChild(p);
    return p;
  }

  window.VL = { D, esc, win, ledger, board, exportTab, importTab, settings, fit, scroll, tooltip, popup, row, SHOW };
})();
