// Tech Board quick links: Google Sheet + Apps Script.
// The board reads and adds links through this script. A PIN keeps the list private.
//
// One-time setup (about 10 minutes):
// 1. Make a new Google Sheet (any name, e.g. "Tech Board Links").
// 2. Extensions > Apps Script. Delete what's there and paste this whole file. Save.
// 3. Change the PIN below to your own, pick setup from the function menu, click Run, allow access.
//    That creates the Links tab and saves the PIN. You can change the PIN here later and run setup again.
// 4. Deploy > New deployment > type: Web app.
//      Execute as: Me
//      Who has access: Anyone
//    Click Deploy and copy the Web app URL (ends in /exec).
// 5. Send that URL to Claude to put in links-config.js.
// If the district account won't allow "Anyone", do steps 1-4 with a personal Google account.
//
// Editing links by hand: open the sheet. Column A = name, B = link, C = group (optional).
//
// TYPING ARCADE (board's Typing Arcade tile): set the five ARC_ IDs below in your copy, then deploy a new
// version the same way. Google will ask to allow "connect to an external service" (that is the push).
//
// TODAY (board's plan card): reads ONLY Weeks, Plan, MD Plan and Config from the gradebook.
// It never reads the roster or behavior data, never writes to the gradebook, and only sends
// activity names, links, class times, teacher names and teams.
// To turn it on: paste the gradebook spreadsheet ID into GRADEBOOK_ID below (the long part of
// the gradebook's URL between /d/ and /edit), save, then Deploy > Manage deployments > pencil >
// Version: New version > Deploy. The web app URL stays the same.
// A Plan row can open a board guide: put  guide: <guide id>  in its Notes, e.g. guide: 2026-11-16-name-typing

const GRADEBOOK_ID = '';   // <- paste the gradebook spreadsheet ID here

// TYPING ARCADE dashboard (board's Typing Arcade tile). Reads the arcade's Sheets, never writes to them.
// The only write is a push: one Control Form answer, the same thing the game's teacher push bar sends.
// Paste the IDs in YOUR copy only. Never put them in the public board repo.
const ARC_PICKER    = '';   // <- Picker Sheet ID
const ARC_CHECK     = '';   // <- check-in response Sheet ID
const ARC_CONTROL   = '';   // <- Control Sheet ID
const ARC_CTL_FORM  = '';   // <- Control Form ID (starts 1FAIpQL)
const ARC_CTL_ENTRY = '';   // <- Control Form entry, like entry.123456

function setup() {
  const PIN = '1234';   // <- change this, then Run setup
  PropertiesService.getScriptProperties().setProperty('PIN', String(PIN));
  sheet_();
}

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName('Links');
  if (!sh) { sh = ss.insertSheet('Links'); sh.appendRow(['Name', 'Link', 'Group']); sh.setFrozenRows(1); }
  return sh;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  const pin = PropertiesService.getScriptProperties().getProperty('PIN');
  if (!pin || String(p.pin) !== pin) return out_({ error: 'pin' });
  if (p.action === 'today') return out_(today_(p.date));
  if (p.action === 'arcade') return out_(arcade_(p.cls));
  if (p.action === 'push') return out_(arcPush_(p.word));
  if (p.action === 'lap') return out_(arcLap_(p.name, p.mode));
  const sh = sheet_();
  if (p.action === 'add') {
    const name = String(p.name || '').trim().slice(0, 120), url = String(p.url || '').trim().slice(0, 2000);
    if (!name || !/^https?:\/\//i.test(url)) return out_({ error: 'bad' });
    sh.appendRow([name, url, String(p.group || '').trim().slice(0, 60)]);
  }
  if (p.action === 'remove') {
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) {
      if (String(rows[i][0]) === String(p.name) && String(rows[i][1]) === String(p.url)) { sh.deleteRow(i + 1); break; }
    }
  }
  const links = sh.getDataRange().getValues().slice(1)
    .filter(r => r[0] && r[1])
    .map(r => ({ name: String(r[0]), url: String(r[1]), group: String(r[2] || '') }));
  return out_({ links: links });
}

// ---------------- TODAY: read-only plan for the board ----------------

const TB_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const TB_SCOPES = ['All', 'Day', 'Team', 'Class'];

function tbLink_(rtv) {
  if (!rtv) return '';
  const whole = rtv.getLinkUrl();
  if (whole) return whole;
  let runs = [];
  try { runs = rtv.getRuns() || []; } catch (e) { return ''; }
  for (let i = 0; i < runs.length; i++) { const u = runs[i].getLinkUrl(); if (u) return u; }
  return '';
}

// Only the guide id leaves the Notes column. The rest of Notes stays private.
function tbGuide_(notes) {
  const m = String(notes || '').match(/guide:\s*([\w-]+)/i);
  return m ? m[1] : '';
}

function tbItem_(activity, rich, notes) {
  return { activity: String(activity).trim(), link: tbLink_(rich), guide: tbGuide_(notes) };
}

function today_(dateParam) {
  if (!GRADEBOOK_ID) return { error: 'notset' };
  const ss = SpreadsheetApp.openById(GRADEBOOK_ID);
  const tz = 'America/New_York';
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(String(dateParam || '')) ? String(dateParam)
            : Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const d = new Date(iso + 'T12:00:00');
  const day = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getDay()];
  const res = { date: iso, day: day, week: null, classes: [] };
  if (TB_DAYS.indexOf(day) < 0) return res;

  // Week number from the Weeks sheet (A week, B start, C end as yyyy-MM-dd)
  const wk = ss.getSheetByName('Weeks');
  if (wk && wk.getLastRow() >= 2) {
    wk.getRange(2, 1, wk.getLastRow() - 1, 3).getDisplayValues().forEach(r => {
      if (String(r[0]).trim() && iso >= String(r[1]).trim() && iso <= String(r[2]).trim()) res.week = Number(r[0]);
    });
  }
  if (res.week === null) return res;

  // Today's blocks from Config (A day, B block, C time, D teacher, E room, F team)
  const cfg = ss.getSheetByName('Config');
  const blocks = [];
  if (cfg && cfg.getLastRow() >= 2) {
    cfg.getRange(2, 1, cfg.getLastRow() - 1, 6).getDisplayValues().forEach(r => {
      if (String(r[0]).trim() === day && String(r[3]).trim()) {
        blocks.push({ block: Number(r[1]), time: String(r[2]).trim(), teacher: String(r[3]).trim(), team: String(r[5]).trim() });
      }
    });
  }
  blocks.sort((a, b) => a.block - b.block);

  // Plan rows for this week (A week, B scope, C target, D activity, E notes)
  const plan = [];
  const ps = ss.getSheetByName('Plan');
  if (ps && ps.getLastRow() >= 2) {
    const rng = ps.getRange(2, 1, ps.getLastRow() - 1, 5);
    const disp = rng.getDisplayValues(), rich = rng.getRichTextValues();
    disp.forEach((r, i) => {
      if (Number(r[0]) !== res.week || !String(r[3]).trim()) return;
      plan.push({ scope: String(r[1]).trim(), target: String(r[2]).trim(), item: tbItem_(r[3], rich[i][3], r[4]) });
    });
  }

  // MD Plan rows (A week or Every, B class or Both, C activity, D notes)
  const md = [];
  const ms = ss.getSheetByName('MD Plan');
  if (ms && ms.getLastRow() >= 2) {
    const rng = ms.getRange(2, 1, ms.getLastRow() - 1, 4);
    const disp = rng.getDisplayValues(), rich = rng.getRichTextValues();
    disp.forEach((r, i) => {
      if (!String(r[2]).trim()) return;
      const wkRaw = String(r[0]).trim();
      const standing = wkRaw.toLowerCase() === 'every';
      if (!standing && Number(wkRaw) !== res.week) return;
      md.push({ standing: standing, cls: (String(r[1]).trim() || 'Both').toLowerCase(), item: tbItem_(r[2], rich[i][2], r[3]) });
    });
  }

  res.classes = blocks.map(b => {
    let acts = [];
    if (b.team.toUpperCase() === 'MD') {
      const mine = md.filter(r => r.cls === 'both' || r.cls === b.teacher.toLowerCase());
      acts = mine.filter(r => r.standing).concat(mine.filter(r => !r.standing)).map(r => r.item);
    } else {
      TB_SCOPES.forEach(sc => plan.forEach(r => {
        if (r.scope.toLowerCase() !== sc.toLowerCase()) return;
        const t = r.target.toLowerCase();
        const hit = sc === 'All' || (sc === 'Day' && t === day.toLowerCase())
                 || (sc === 'Team' && t === b.team.toLowerCase()) || (sc === 'Class' && t === b.teacher.toLowerCase());
        if (hit) acts.push(r.item);
      }));
    }
    return { block: b.block, time: b.time, teacher: b.teacher, team: b.team, activities: acts };
  });
  return res;
}

// ---------------- TYPING ARCADE: teacher dashboard ----------------
// Sends the board only: class label, teacher, star totals, Super Typer first names,
// and for the class on screen each kid's name as the Picker shows it (First L) with stars and flags.

const ARC_WORDS = ['Stop', 'Warm-up', 'Letters', 'Words', 'Keys', 'Scores', 'Choice'];

// Must match the game exactly (FNV-1a).
function arcCode_(n) {
  let h = 2166136261; const s = String(n).toLowerCase();
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return h.toString(36);
}

function arcRows_(ss, name) {
  const sh = ss.getSheetByName(name);
  return sh ? sh.getDataRange().getValues().slice(1) : [];
}

function arcade_(clsParam) {
  if (!ARC_PICKER || !ARC_CHECK || !ARC_CONTROL) return { error: 'notset' };
  const tz = 'America/New_York', now = Date.now(), d = new Date(now);
  const day = Utilities.formatDate(d, tz, 'EEEE');
  const mins = Number(Utilities.formatDate(d, tz, 'H')) * 60 + Number(Utilities.formatDate(d, tz, 'm'));

  const pk = SpreadsheetApp.openById(ARC_PICKER);
  const pick = arcRows_(pk, 'Picker').filter(r => r[0] && r[3])
    .map(r => ({ day: String(r[0]), from: +r[1], to: +r[2], names: String(r[3]).split('|').filter(String) }));
  const board = arcRows_(pk, 'Board').filter(r => r[0] && r[0] !== 'Label')
    .map(r => ({ label: String(r[0]), teacher: String(r[1]), day: String(r[2]), from: +r[3], to: +r[4],
                 thisWeek: +r[5] || 0, lastWeek: +r[6] || 0, sup: String(r[7] || '').split('|').filter(String).slice(0, 3),
                 mode: String(r[8] || ''), kids: +r[9] || 0 }));

  // Class on the schedule now (later class wins in the overlap), else the last class with stars.
  let cur = -1;
  board.forEach((b, i) => { if (b.day === day && b.from <= mins && mins <= b.to && (cur < 0 || b.from >= board[cur].from)) cur = i; });
  const isNow = cur >= 0;
  if (cur < 0) { board.forEach((b, i) => { if (b.thisWeek > 0) cur = i; }); if (cur < 0) cur = 0; }
  let idx = parseInt(clsParam, 10);
  if (isNaN(idx) || idx < 0 || idx >= board.length) idx = cur;

  // Class race: stars per kid this week.
  const race = board.map((b, i) => ({ i: i, v: b.kids > 0 ? b.thisWeek / b.kids : 0 })).filter(x => x.v > 0).sort((a, b) => b.v - a.v);
  const rank = race.findIndex(x => x.i === idx) + 1;

  const ctlV = SpreadsheetApp.openById(ARC_CONTROL).getSheetByName('Control').getRange('B1:C1').getValues()[0];
  const res = { now: now, isNow: isNow && idx === cur, cls: idx, count: board.length,
                ctl: { word: String(ctlV[0] || ''), t: +ctlV[1] || 0 }, board: null, live: [] };
  if (!board.length) return res;
  const b = board[idx];
  res.board = { label: b.label, teacher: b.teacher, day: b.day, from: b.from, to: b.to, thisWeek: b.thisWeek,
                lastWeek: b.lastWeek, sup: b.sup, mode: b.mode, rank: rank, of: race.length };

  // That class's names: the Picker row on the same day that overlaps it most.
  let best = null, bestO = 0;
  pick.forEach(p => { if (p.day !== b.day) return; const o = Math.min(p.to, b.to) - Math.max(p.from, b.from); if (o > bestO) { bestO = o; best = p; } });
  if (!best) return res;

  // Latest 250 check-ins.
  const ck = SpreadsheetApp.openById(ARC_CHECK).getSheetByName('Form Responses 1');
  const last = ck.getLastRow(), n = Math.min(250, last - 1);
  const rows = n > 0 ? ck.getRange(last - n + 1, 2, n, 1).getValues() : [];
  const byCode = {}, teach = {};
  rows.forEach(r => {
    const a = String(r[0] || '').split('|'); if (a.length < 8) return;
    const x = { code: a[0], dev: a[1], stars: +a[2] || 0, part: a[3], wrong: +a[4] || 0, presses: +a[5] || 0, late: +a[6] || 0, t: +a[7] || 0, slow: +a[13] || 0 };   // v18: 14th field slowN (missing = 0)
    if (now - x.t >= 45 * 60000) return;
    // v15: teacher command rows (dev 'teacher', part 'lap' or 'free') are never kid data.
    if (x.dev === 'teacher') { if (!teach[x.code] || x.t > teach[x.code].t) teach[x.code] = x; return; }
    (byCode[x.code] = byCode[x.code] || []).push(x);
  });

  res.live = best.names.map(nm => {
    const code = arcCode_(nm), rs = (byCode[code] || []).sort((p, q) => q.t - p.t), r = rs[0];
    const cmd = teach[code] ? teach[code].part : '', lap = cmd === 'lap', redo = cmd === 'redo';
    if (!r) return { n: nm, st: 'off', lap: lap, redo: redo };
    // v17 two-Chromebook rule: a device is on only if its LATEST row is under 2 min old and not 'away'.
    // Spans (first..last) come from non-away rows only.
    const latest = {}, span = {};
    rs.forEach(x => {
      if (!latest[x.dev] || x.t > latest[x.dev].t) latest[x.dev] = x;
      if (x.part === 'away') return;
      const s = span[x.dev] = span[x.dev] || { a: x.t, b: x.t }; s.a = Math.min(s.a, x.t); s.b = Math.max(s.b, x.t);
    });
    const live = Object.keys(span).filter(k => now - latest[k].t < 120000 && latest[k].part !== 'away');
    const dup = live.some(k => live.some(k2 => k2 !== k && span[k2].b > span[k].a + 1000 && span[k].b > span[k2].a + 1000));
    return { n: nm, st: now - r.t > 120000 ? 'idle' : 'on', s: r.stars, part: r.part,
             mash: (r.presses >= 20 && r.wrong * 2 > r.presses) || r.slow >= 3, late: r.late > 60, dup: dup, lap: lap, redo: redo };
  });
  return res;
}

function arcPush_(word) {
  const w = ARC_WORDS.filter(x => x.toLowerCase() === String(word || '').toLowerCase())[0];
  if (!w) return { error: 'bad' };
  // 1) Submit the Control Form as you (it may only accept signed-in PLSD users).
  //    The form is found through the Control Sheet it feeds, so no extra ID is needed.
  try {
    const url = SpreadsheetApp.openById(ARC_CONTROL).getFormUrl();
    if (url) {
      const form = FormApp.openByUrl(url);
      const item = form.getItems().filter(it => it.getType() === FormApp.ItemType.MULTIPLE_CHOICE)[0];
      if (item) {
        const mc = item.asMultipleChoiceItem();
        if (!mc.getChoices().some(c => c.getValue() === w)) return { error: 'form', why: 'not a choice' };
        form.createResponse().withItemResponse(mc.createResponse(w)).submit();
        return { ok: true, word: w, via: 'form' };
      }
    }
  } catch (e) { /* fall through to the plain post */ }
  // 2) Plain post, like the game's push bar. A sign-in redirect means it did not land.
  if (!ARC_CTL_FORM || !ARC_CTL_ENTRY) return { error: 'notset' };
  const r = UrlFetchApp.fetch('https://docs.google.com/forms/d/e/' + ARC_CTL_FORM + '/formResponse', {
    method: 'post', contentType: 'application/x-www-form-urlencoded',
    payload: ARC_CTL_ENTRY + '=' + encodeURIComponent(w), muteHttpExceptions: true, followRedirects: false });
  const code = r.getResponseCode();
  return code === 200 ? { ok: true, word: w, via: 'post' } : { error: 'form', code: code };
}

// v15 Practice Lap / v19 Redo: send one kid to the Practice Lap (mode 'lap'), make them redo the
// whole warm-up on their own timer (mode 'redo'), or let them go / cancel either (mode 'free').
// Writes one teacher row to the Check-in Form, the same row the game's own teacher screen sends:
//   <nameCode>|teacher|0|<lap|redo|free>|0|0|0|<epoch ms>|0|0|0|0|0
// The name must be on a Picker class list. Only the scrambled code is written, never the name.
function arcLap_(name, mode) {
  const m = String(mode || '').toLowerCase();
  if (m !== 'lap' && m !== 'free' && m !== 'redo') return { error: 'bad' };
  if (!ARC_PICKER || !ARC_CHECK) return { error: 'notset' };
  const nm = String(name || '');
  const known = arcRows_(SpreadsheetApp.openById(ARC_PICKER), 'Picker')
    .some(r => String(r[3] || '').split('|').indexOf(nm) >= 0);
  if (!known) return { error: 'bad' };
  const val = [arcCode_(nm), 'teacher', 0, m, 0, 0, 0, Date.now(), 0, 0, 0, 0, 0].join('|');
  try {
    const url = SpreadsheetApp.openById(ARC_CHECK).getFormUrl();
    const form = FormApp.openByUrl(url);
    const item = form.getItems().filter(it => it.getType() === FormApp.ItemType.TEXT || it.getType() === FormApp.ItemType.PARAGRAPH_TEXT)[0];
    const ir = item.getType() === FormApp.ItemType.TEXT ? item.asTextItem().createResponse(val) : item.asParagraphTextItem().createResponse(val);
    form.createResponse().withItemResponse(ir).submit();
    return { ok: true, mode: m };
  } catch (e) { return { error: 'form' }; }
}

// Run this ONCE from the editor (pick authorizeArcade in the function menu, click Run, Allow)
// so the web app may use Google Forms for the push. It only reads; it sends nothing.
function authorizeArcade() {
  const url = SpreadsheetApp.openById(ARC_CONTROL).getFormUrl();
  Logger.log('Control Form: ' + FormApp.openByUrl(url).getTitle());
  UrlFetchApp.fetch('https://www.google.com', { muteHttpExceptions: true });
  Logger.log('OK. Push can use the form now.');
}
