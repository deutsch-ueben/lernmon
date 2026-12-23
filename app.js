// Lernmon – Bildschirme, Spielstand, Runden, Belohnungen, Elternbereich.
'use strict';

const SPEICHER = 'lernmon-v1';
const STARTER = ['zappel', 'glutti', 'tropfi', 'knospi'];
const LOB = ['Super!', 'Toll!', 'Richtig!', 'Klasse!', 'Spitze!', 'Bravo!', 'Genau!', 'Stark!', 'Wow!', 'Prima!'];

function neuerStand() {
  return {
    version: 1, klasse: null, partner: null, wesen: {}, leckerli: 0, sterne: {}, gespielt: {},
    verlauf: [], fehler: [], schreibheft: [], mixTage: {}, neuesLob: 0, spitznamen: {}, team: [], karten: [], perfekt: 0, glueck: 0, neueDreier: 0, megaSteine: 0, fang: 0, letztesElement: null, letztesKartenElement: null,
    anlass: { faecher: {}, tage: 0, letzterTag: null }, starterOffen: [], // Starter-Wahl zu besonderen Anlässen
    kampfRunden: 0, kampfOffen: 0, kampfPreise: [], // Freundschaftskampf (kampf.js) nach je 10 guten Runden in Mathe und/oder Deutsch
    fehlerfrei: {}, truhenOffen: 0, // Schatztruhe nach je 5 fehlerfreien Runden in Deutsch
    riesen: { ladung: 0, runden: 0 }, // entwVersion NICHT hier: sonst übersprängen alte Spielstände die Übernahme
    einst: { runde: 8, autoVorlesen: null, stimme: '', tempo: 0.9, toene: true },
  };
}
function laden() {
  try {
    const s = JSON.parse(localStorage.getItem(SPEICHER) || 'null');
    if (s && s.version === 1) { const n = neuerStand(); return Object.assign(n, s, { einst: Object.assign(n.einst, s.einst || {}) }); }
  } catch (e) { /* kaputter Speicher: neu anfangen */ }
  return neuerStand();
}
let S = laden();
// ---------- Team: bis zu 6 Lernmons, das erste ist der Partner ----------
const TEAM_MAX = 6;
function teamPruefen() {
  if (!Array.isArray(S.team)) S.team = [];
  // Einmalig beim Update: Partner + die stärksten Lernmons ins Team
  if (S.teamVersion !== 1) {
    const alle = Object.keys(S.wesen).filter(k => k !== S.partner).sort((a, b) => (S.wesen[b].xp || 0) - (S.wesen[a].xp || 0));
    S.team = [S.partner, ...alle].filter(Boolean).slice(0, TEAM_MAX);
    S.teamVersion = 1;
  }
  S.team = [...new Set(S.team.filter(k => S.wesen[k]))];
  if (S.partner && S.wesen[S.partner]) S.team = [S.partner, ...S.team.filter(k => k !== S.partner)];
  if (!S.team.length) { const alle = Object.keys(S.wesen).sort((a, b) => (S.wesen[b].xp || 0) - (S.wesen[a].xp || 0)); S.team = alle.slice(0, TEAM_MAX); }
  S.team = S.team.slice(0, TEAM_MAX);
  if (S.team.length && !S.team.includes(S.partner)) S.partner = S.team[0];
}
// Partner wählen: kommt an die erste Stelle; ist das Team voll, geht das letzte zurück ins Album
function partnerSetzen(key) {
  S.team = (S.team || []).filter(k => k !== key);
  S.team.unshift(key);
  let raus = null;
  if (S.team.length > TEAM_MAX) raus = S.team.pop();
  S.partner = key; speichern();
  return raus;
}
// Neu gefangenes Lernmon ins Team, wenn Platz ist
function insTeam(key) { if (!S.team.includes(key) && S.team.length < TEAM_MAX) { S.team.push(key); return true; } return S.team.includes(key); }
teamPruefen();
entwicklungUebernehmen();
function speichern() { try { localStorage.setItem(SPEICHER, JSON.stringify(S)); } catch (e) { zeigeToast('Speichern nicht möglich (Browser-Speicher voll oder gesperrt).'); } if (window.Abgleich) Abgleich.geaendert('lernmon.json'); }
function einstUebernehmen() { Ton.einst.stimme = S.einst.stimme; Ton.einst.tempo = S.einst.tempo; Ton.einst.toene = S.einst.toene; }
einstUebernehmen();

const heute = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const fachInfo = key => FAECHER.find(f => f.key === key);
const autoVorlesen = () => S.einst.autoVorlesen === null ? S.klasse === 1 : S.einst.autoVorlesen;
const app = document.getElementById('app');

// Läuft die App eingebettet (privater Link)? Dort gehen Drucken und Downloads nicht.
const IM_RAHMEN = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();

// Eigener Bestätigungsdialog (confirm() ist im eingebetteten Link gesperrt)
function bestaetige(text, ja, jaText = 'Ja', neinText = 'Nein') {
  const o = document.createElement('div'); o.className = 'gross-karte';
  o.innerHTML = `<div class="karte mitte" style="max-width:420px;font-size:20px"><p style="margin-top:0">${esc(text)}</p><div class="zeile" style="justify-content:center;flex-wrap:wrap"><button class="knopf weiss" data-a="nein">${esc(neinText)}</button><button class="knopf" data-a="ja">${esc(jaText)}</button></div></div>`;
  o.querySelector('[data-a=nein]').onclick = () => o.remove();
  o.querySelector('[data-a=ja]').onclick = () => { o.remove(); ja(); };
  document.body.appendChild(o);
}

function zeigeToast(text, ms = 2600) {
  const t = document.getElementById('toast');
  t.textContent = text; t.classList.add('zeigen');
  clearTimeout(zeigeToast.t); zeigeToast.t = setTimeout(() => t.classList.remove('zeigen'), ms);
}
function konfetti(n = 30) {
  const z = ['⭐', '✨', '🎉', '💫', '🌟'];
  for (let i = 0; i < n; i++) {
    const k = document.createElement('div'); k.className = 'konfetti'; k.textContent = h.waehle(z);
    k.style.left = Math.random() * 100 + 'vw'; k.style.animationDuration = (1.8 + Math.random() * 1.8) + 's'; k.style.animationDelay = Math.random() * .6 + 's';
    document.body.appendChild(k); setTimeout(() => k.remove(), 4500);
  }
}
function sterneHtml(n, max = 3) { let s = '<span class="sterne">'; for (let i = 0; i < max; i++) s += i < n ? '★' : '<span class="leer">★</span>'; return s + '</span>'; }

// ---------- Wesen-Hilfen ----------
function wesenInfo(key) {
  const w = S.wesen[key]; if (!w) return null;
  const l = levelAusXp(w.xp || 0);
  // w.stufe merkt sich die schon erreichte Stufe: Ein Lernmon wird nie wieder kleiner (wichtig, seit die Entwicklung später kommt)
  return { ...l, stufe: w.mega ? 4 : Math.max(w.stufe || 1, stufeAusLevel(l.level)), F: familie(key), xp: w.xp || 0 };
}
// Einmalig (28. November 2026): Stufen, die mit den alten Entwicklungs-Leveln schon erreicht waren, bleiben erhalten
function entwicklungUebernehmen() {
  if (S.entwVersion === 2) return;
  for (const w of Object.values(S.wesen || {})) {
    const lv = levelAusXp(w.xp || 0).level;
    const alt = lv >= ENTWICKLUNG_ALT[2] ? 3 : lv >= ENTWICKLUNG_ALT[1] ? 2 : 1;
    w.stufe = Math.max(w.stufe || 1, alt);
  }
  S.entwVersion = 2;
}
// Riesenform des Partners (nach RIESEN_LADUNG fehlerfreien Runden, für RIESEN_RUNDEN Runden; jede richtige Antwort bringt dann 1 Leckerli)
const RIESEN_LADUNG = 2, RIESEN_RUNDEN = 3, RIESEN_EXTRA = 3;
function riesigAktiv() { return !!(S.riesen && S.riesen.runden > 0); }
function wesenName(key) { if (S.spitznamen && S.spitznamen[key]) return S.spitznamen[key]; const i = wesenInfo(key); return i ? stufenName(i.F, i.stufe) : familie(key).namen[0]; }
function artName(key) { const i = wesenInfo(key); return i ? stufenName(i.F, i.stufe) : familie(key).namen[0]; }
function wesenBild(key, stufe) { const i = wesenInfo(key); return zeichneWesen(key, stufe || (i ? i.stufe : 1), { riesig: key === S.partner && riesigAktiv(), glanz: hatGlanz(key) }); }
function hatGlanz(key) { return !!(S.wesen[key] && S.wesen[key].glanz); }

// XP geben; liefert {levelVorher, levelNachher, stufeVorher, stufeNachher}
function xpGeben(key, menge) {
  const w = S.wesen[key]; if (!w) return null;
  const vor = wesenInfo(key);
  w.xp = (w.xp || 0) + menge;
  const nach = wesenInfo(key);
  if (nach.stufe < 4 && nach.stufe > (w.stufe || 1)) w.stufe = nach.stufe;
  return { levelVorher: vor.level, levelNachher: nach.level, stufeVorher: vor.stufe, stufeNachher: nach.stufe };
}

// ---------- Navigation ----------
let imRunde = false;
// Zurück-Taste von Tablet/Browser führt zur Startseite statt aus der App hinaus.
window.addEventListener('popstate', () => {
  try { history.pushState({ s: 1 }, ''); } catch (e) { /* eingebettet */ }
  if (imRunde) { bestaetige('Runde wirklich abbrechen?', () => { imRunde = false; Ton.still(); zeigeHome(); }, 'Abbrechen', 'Weiterspielen'); return; }
  if (S.klasse && S.partner) zeigeHome();
});
function seite(html) {
  tastenHandler = null; Ton.still();
  document.querySelectorAll('.konfetti').forEach(k => k.style.zIndex = 40);
  app.innerHTML = html; window.scrollTo(0, 0);
}
function kopfleiste(titel, zurueck) {
  return `<div class="kopf">${zurueck ? '<button class="rund-knopf" id="zurueck" title="Zurück">←</button>' : ''}<div class="titel">${titel}</div>` +
    `<span class="pille" title="Leckerli">🍬 ${S.leckerli}</span><span class="pille" title="Sterne">⭐ ${gesamtSterne()}</span></div>`;
}
function gesamtSterne() { return Object.values(S.sterne).reduce((a, b) => a + b, 0); }
function anZurueck(fn) { const b = document.getElementById('zurueck'); if (b) b.onclick = fn; }

// ---------- Start ----------
function zeigeStart() {
  seite(`<div class="mitte" style="padding-top:20px">
    <div class="zeile" style="justify-content:center">${STARTER.map(k => `<div class="wesen-wahl huepfen" style="width:110px">${zeichneWesen(k, 1)}</div>`).join('')}</div>
    <h1 style="font-size:34px">Willkommen bei Lernmon!</h1>
    <p>Hier übst du Mathe, Deutsch, Lesen, Sachunterricht und Konzentration.<br>Für jede Runde bekommst du Sterne, und deine Lernmons werden stärker.</p>
    <h2>In welche Klasse gehst du?</h2>
    <div class="raster vier" id="klassen">${[1, 2, 3, 4].map(k => `<button class="knopf" data-k="${k}" style="font-size:26px">${k}. Klasse</button>`).join('')}</div>
    <div class="karte" style="margin-top:28px;text-align:left"><h3>👪 Für Eltern</h3>
      <p class="klein">Gibt es den Spielstand schon auf einem anderen Gerät? Dann hier die Sicherungsdatei laden oder den Abgleich einschalten.</p>
      <button class="knopf weiss" id="s-import">📂 Sicherung laden</button><input type="file" id="s-datei" accept=".json,application/json" class="versteckt">
      ${IM_RAHMEN ? '' : '<div id="abgleichKarte" style="margin-top:14px"></div>'}</div>
  </div>`);
  Ton.sprechen('Willkommen bei Lernmon! In welche Klasse gehst du?');
  app.querySelectorAll('#klassen button').forEach(b => b.onclick = () => { S.klasse = +b.dataset.k; speichern(); zeigePartnerWahl(); });
  document.getElementById('s-import').onclick = () => document.getElementById('s-datei').click();
  document.getElementById('s-datei').onchange = e => sicherungEinlesen(e.target.files[0]);
  if (document.getElementById('abgleichKarte') && window.Abgleich) Abgleich.karte(document.getElementById('abgleichKarte'));
}
function zeigePartnerWahl() {
  seite(`<h1 class="mitte">Such dir dein erstes Lernmon aus!</h1>
    <p class="mitte">Es lernt mit dir und wird mit jeder Runde stärker. Die anderen kannst du später fangen.</p>
    <div class="raster vier">${STARTER.map(k => { const F = familie(k), E = ELEMENTE[F.element]; return `<button class="karte mitte wesen-wahl" data-k="${k}" style="margin:0"><div class="huepfen">${zeichneWesen(k, 1)}</div><b style="font-size:22px">${F.namen[0]}</b><div class="klein">${E.symbol} ${E.name} · wird stark in ${fachInfo(E.fach).kurz}</div></button>`; }).join('')}</div>`);
  Ton.sprechen('Such dir dein erstes Lernmon aus!');
  app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
    const k = b.dataset.k;
    S.wesen[k] = { xp: 0, seit: heute() }; S.partner = k; S.team = [k]; speichern();
    Ton.fanfare(); konfetti();
    zeigeToast(familie(k).namen[0] + ' ist jetzt dein Partner!');
    Ton.sprechen(familie(k).namen[0] + ' freut sich auf dich!');
    zeigeHome();
  });
}

// ---------- Home ----------
function wochenTage() {
  const d = new Date(), wt = (d.getDay() + 6) % 7, r = [];
  const geuebt = new Set(S.verlauf.map(v => v.d));
  for (let i = 0; i < 7; i++) {
    const x = new Date(d); x.setDate(d.getDate() - wt + i);
    const key = x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
    r.push({ name: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'][i], ja: geuebt.has(key), heute: i === wt });
  }
  return r;
}
function fachFortschritt(fach) {
  let n = 0, s = 0;
  for (const t of Inhalte.themen(fach, S.klasse)) for (const u of t.uebungen) { n += 3; s += S.sterne[u.id] || 0; }
  return { s, n };
}
function zeigeHome() {
  imRunde = false;
  if (!S.klasse) return zeigeStart();
  if (!S.partner) return zeigePartnerWahl();
  const p = wesenInfo(S.partner);
  const naechste = p.stufe < 3 ? ENTWICKLUNG[p.stufe] : null;
  const woche = wochenTage();
  const gefangen = Object.keys(S.wesen).length;
  seite(`<div class="kopf"><div class="titel">Lernmon</div>
      <button class="pille" id="klasse" title="Klasse wechseln">🎒 ${S.klasse}. Klasse</button>
      <span class="pille">🍬 ${S.leckerli}</span><span class="pille">⭐ ${gesamtSterne()}</span>
      <button class="rund-knopf" id="eltern" title="Für Eltern: 1 Sekunde gedrückt halten">⚙️</button></div>
    <div class="karte partner">
      <button class="bild huepfen${riesigAktiv() ? ' riesig' : ''}" id="partnerBild">${wesenBild(S.partner)}</button>
      <div class="wachsen">
        <div style="font-size:24px;font-weight:800">${riesigAktiv() ? '⚡ Riesen-' : ''}${wesenName(S.partner)} <span class="klein">Level ${p.level}</span></div>
        <div class="balken" style="margin:8px 0"><div style="width:${Math.round(p.rest / p.noetig * 100)}%"></div></div>
        <div class="klein">${naechste ? `Ab Level ${naechste} entwickelt es sich! ✨` : p.stufe === 4 ? 'Mega-Form! 💠' : `Mega-Entwicklung ab Level ${MEGA_LEVEL} mit einem 💠 Megastein (du hast ${S.megaSteine || 0})`}</div>
        ${riesenZeileHtml()}
        <div class="team-leiste" title="Dein Team"><span class="klein">🎒 Team ${S.team.length}/${TEAM_MAX}</span>${Array.from({ length: TEAM_MAX }, (_, i) => S.team[i] ? `<button class="team-platz${S.team[i] === S.partner ? ' partner' : ''}" data-team="${S.team[i]}" title="${esc(wesenName(S.team[i]))}">${wesenBild(S.team[i])}</button>` : '<span class="team-platz leer"></span>').join('')}</div>
        <div class="zeile" style="margin-top:10px;flex-wrap:wrap"><button class="knopf weiss" id="album">📒 Album (${gefangen}/${FAMILIEN.length})</button><button class="knopf weiss" id="mappe">🃏 Karten (${new Set(S.karten.map(k => k.f + k.r)).size}/${KARTEN_GESAMT()})</button></div>
        ${naechsteBelohnungenHtml()}
      </div>
    </div>
    ${(S.starterOffen || []).length ? '<button class="karte starter-geschenk" id="starterWahl">🎁 <b>Du darfst dir ein Starter-Lernmon aussuchen!</b> Tippe hier.</button>' : ''}
    ${(S.kampfPreise || []).length ? '<button class="karte starter-geschenk" id="kampfPreis">🏆 <b>Such dir deine Belohnung vom Kampf aus!</b> Tippe hier.</button>' : ''}
    ${S.kampfOffen > 0 ? '<button class="karte starter-geschenk" id="kampfOffen">⚔️ <b>Ein Kampf gegen den PC wartet!</b> Tippe hier.</button>' : ''}
    ${S.truhenOffen > 0 ? '<button class="karte starter-geschenk" id="truheOffen">🎁 <b>Eine Schatztruhe wartet auf dich!</b> Tippe hier.</button>' : ''}
    <button class="mix" id="mix"><span class="sym">🎲</span><span class="wachsen">Tagesmix<div class="klein" style="color:#fff;font-weight:600">${S.mixTage[heute()] ? '✅ Heute schon geschafft – morgen gibt es wieder Belohnungen' : '10 gemischte Aufgaben aus allen Fächern'}</div>
      <div class="woche">${woche.map(t => `<span class="${t.ja ? 'ja' : ''}" title="${t.name}">${t.ja ? '★' : t.name}</span>`).join('')}</div></span></button>
    <div class="raster faecher">${FAECHER.map(f => { const fp = fachFortschritt(f.key); return `<button class="fach" data-f="${f.key}" style="background:${f.farbe}"><span class="sym">${f.symbol}</span>${f.kurz}<div class="fortschritt">⭐ ${fp.s} / ${fp.n}</div></button>`; }).join('')}</div>
    <div class="mitte" style="margin-top:18px"><button class="knopf weiss" id="elternKnopf">👪 Für Eltern</button></div>`);
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => zeigeFach(b.dataset.f));
  document.getElementById('mix').onclick = () => starteRunde({ art: 'mix' });
  document.getElementById('album').onclick = zeigeAlbum;
  const kp = document.getElementById('kampfPreis'); if (kp) kp.onclick = () => zeigeKampfPreis(zeigeHome);
  const ko = document.getElementById('kampfOffen'); if (ko) ko.onclick = () => zeigeKampfWahl(zeigeHome);
  const to = document.getElementById('truheOffen'); if (to) to.onclick = () => zeigeTruhe(zeigeHome);
  const sw = document.getElementById('starterWahl'); if (sw) sw.onclick = () => zeigeStarterWahl(zeigeHome);
  app.querySelectorAll('[data-team]').forEach(b => b.onclick = () => zeigeWesenDetail(b.dataset.team));
  document.getElementById('mappe').onclick = () => zeigeMappe();
  document.getElementById('partnerBild').onclick = () => { Ton.funkeln(); Ton.sprechen(wesenName(S.partner) + ' freut sich, dass du da bist!'); const b = document.getElementById('partnerBild'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); };
  document.getElementById('klasse').onclick = zeigeKlassenWahl;
  langDruck(document.getElementById('eltern'), () => zeigeEltern(), () => elternSchloss());
  document.getElementById('elternKnopf').onclick = elternSchloss;
  if (S.neuesLob) { setTimeout(() => { Ton.fanfare(); zeigeToast(`Dein Schreiben wurde gelobt! Du bekommst ${S.neuesLob} 🍬`); S.neuesLob = 0; speichern(); }, 500); }
}
function langDruck(el, lang, kurz) {
  let t = null, ausgeloest = false;
  el.addEventListener('pointerdown', () => { ausgeloest = false; t = setTimeout(() => { ausgeloest = true; lang(); }, 1000); });
  const stop = () => { clearTimeout(t); };
  el.addEventListener('pointerup', () => { stop(); if (!ausgeloest && kurz) kurz(); });
  el.addEventListener('pointerleave', stop); el.addEventListener('pointercancel', stop);
  el.addEventListener('contextmenu', e => e.preventDefault());
}
function zeigeKlassenWahl() {
  seite(kopfleiste('Klasse wählen', true) + `<div class="karte mitte"><h2>Welche Klasse möchtest du üben?</h2>
    <div class="raster vier" id="klassen">${[1, 2, 3, 4].map(k => `<button class="knopf ${k === S.klasse ? 'gruen' : ''}" data-k="${k}" style="font-size:24px">${k}. Klasse</button>`).join('')}</div>
    <p class="klein">Deine Sterne und Lernmons bleiben erhalten.</p></div>`);
  anZurueck(zeigeHome);
  app.querySelectorAll('#klassen button').forEach(b => b.onclick = () => { S.klasse = +b.dataset.k; speichern(); zeigeHome(); });
}

// ---------- Fach und Thema ----------
function zeigeFach(fach) {
  const f = fachInfo(fach);
  const themen = Inhalte.themen(fach, S.klasse);
  seite(kopfleiste(`${f.symbol} ${f.name} · ${S.klasse}. Klasse`, true) +
    (fach === 'englisch' && 'speechSynthesis' in window && !Ton.stimmeEn() ? '<div class="karte" style="background:#fff4dc">🔈 <b>Für Eltern:</b> Auf diesem Gerät fehlt eine <b>englische Stimme</b>, darum klingen die englischen Wörter falsch. Am einfachsten im <b>Edge-Browser</b> öffnen (dort gibt es englische Online-Stimmen). Oder in Windows: <i>Einstellungen → Zeit und Sprache → Sprache → Sprache hinzufügen → Englisch (Vereinigtes Königreich)</i> mit „Sprachausgabe“. Am Tablet: <i>Einstellungen → Text-in-Sprache</i> → englische Stimme laden.</div>' : '') +
    (themen.length ? `<p class="klein" style="margin:0 4px 10px">🎁 ${rundenText(bisStarter(fach), 'gute Runde', 'gute Runden').replace('noch', 'Noch')} in ${f.kurz}, dann darfst du dir ein Starter-Lernmon aussuchen!${TRUHEN_FAECHER.includes(fach) ? `<br>🗝️ ${rundenText(bisTruhe(fach), 'fehlerfreie Runde', 'fehlerfreie Runden').replace('noch', 'Noch')} in ${f.kurz} bis zur Schatztruhe!` : ''}${KAMPF_FAECHER.includes(fach) ? `<br>⚔️ ${rundenText(bisKampf(), 'gute Runde', 'gute Runden').replace('noch', 'Noch')} in Mathe oder Deutsch bis zum Freundschaftskampf!` : ''}</p>` : '') +
    (themen.length ? '' : '<div class="karte">Für diese Klasse gibt es hier noch keine Übungen.</div>') +
    themen.map((t, i) => {
      const max = t.uebungen.length * 3, s = t.uebungen.reduce((a, u) => a + (S.sterne[u.id] || 0), 0);
      return `<button class="karte thema" data-i="${i}"><span class="sym" style="background:${f.farbe}22">${t.symbol}</span><span class="wachsen"><b style="font-size:20px">${esc(t.titel)}</b><div class="klein">${esc(t.bereich)} · ${t.uebungen.length} Übung${t.uebungen.length > 1 ? 'en' : ''}</div></span><span class="sterne">⭐ ${s}/${max}</span></button>`;
    }).join(''));
  anZurueck(zeigeHome);
  app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => zeigeThema(fach, themen[+b.dataset.i]));
}
function zeigeThema(fach, thema) {
  const f = fachInfo(fach);
  seite(kopfleiste(`${thema.symbol} ${esc(thema.titel)}`, true) + `<div class="karte">` +
    thema.uebungen.map((u, i) => { const fertig = (S.sterne[u.id] || 0) >= 2; if (u.id === letzteUebung()) return `<div class="uebung" style="opacity:.6"><span class="wachsen"><b style="font-size:19px">🔒 ${esc(u.titel)}</b><div>${sterneHtml(S.sterne[u.id] || 0)} <span class="klein">gerade gut gemacht – zuerst eine andere Übung machen</span></div></span><button class="knopf weiss" data-gesperrt="1">🔒</button></div>`; return `<div class="uebung"><span class="wachsen"><b style="font-size:19px">${fertig ? '✅ ' : ''}${esc(u.titel)}</b><div>${sterneHtml(S.sterne[u.id] || 0)} <span class="klein">${S.sterne[u.id] === 2 ? 'geschafft – mit allem richtig holst du dir noch den 3. Stern' : fertig ? 'geschafft – nur noch zum Üben, ohne Sterne' : S.gespielt[u.id] ? S.gespielt[u.id] + '× gespielt – hier kannst du dich noch verbessern' : 'neu'}</span></div></span><button class="knopf${fertig ? ' weiss' : ''}" data-i="${i}" style="${fertig ? '' : `background:${f.farbe};box-shadow:0 4px 0 rgba(0,0,0,.2)`}">${fertig ? 'Üben' : 'Los! ▶'}</button></div>`; }).join('') +
    `</div>`);
  anZurueck(() => zeigeFach(fach));
  app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => starteRunde({ art: 'uebung', fach, thema, uebung: thema.uebungen[+b.dataset.i] }));
  app.querySelectorAll('[data-gesperrt]').forEach(b => b.onclick = () => { zeigeToast('Abwechseln! Diese Übung hast du gerade gut gemacht. Such dir zuerst eine andere aus.'); if (S.klasse <= 2) Ton.sprechen('Abwechseln! Such dir zuerst eine andere Übung aus.'); });
}
// Abwechseln: War die letzte Runde gut (mind. 2 Sterne erreicht, auch bei Wiederholungen), ist diese Übung gesperrt,
// bis eine andere Übung (oder der Tagesmix) gespielt wurde. Hat es noch nicht geklappt, darf er sie gleich nochmal machen.
function letzteUebung() { const v = S.verlauf && S.verlauf[0]; return v && (v.e !== undefined ? v.e : v.s) >= 2 ? v.u : null; }

// ---------- Runde zusammenstellen ----------
function schritteAus(aufgabe, quelle) {
  if (aufgabe.typ === 'lesen') {
    const text = { titel: aufgabe.titel, text: aufgabe.text };
    return [{ a: { typ: 'lesetext', titel: aufgabe.titel, text: aufgabe.text }, quelle, zaehlt: false, lesen: true }]
      .concat(aufgabe.fragen.map(q => ({ a: q, quelle, zaehlt: true, text })));
  }
  return [{ a: aufgabe, quelle, zaehlt: true }];
}
function punkte(schritte) { return schritte.filter(s => s.zaehlt).length; }
function aufgabenAus(uebung, anzahl, filter) {
  const r = [];
  if (typeof uebung.erzeuge === 'function') {
    const schon = new Set();
    for (let v = 0; r.length < anzahl && v < anzahl * 6; v++) {
      const a = uebung.erzeuge(h);
      const key = JSON.stringify([a.frage, a.vor, a.satz, a.aussage, a.bild, a.loesung, a.richtig, a.sprich]);
      if (schon.has(key) && v < anzahl * 5) continue;
      schon.add(key); r.push(a);
    }
    return r;
  }
  let liste = h.mischen(uebung.aufgaben);
  if (filter) { const f = liste.filter(filter); if (f.length) liste = f; }
  let p = 0;
  for (const a of liste) { if (p >= anzahl) break; r.push(a); p += a.typ === 'lesen' ? a.fragen.length : 1; }
  return r;
}
function mixZusammenstellen() {
  const alle = Inhalte.alleUebungen(S.klasse);
  const schritte = [], bloecke = [];
  const ziel = 10;
  let runde = 0;
  while (punkte(schritte) < ziel && runde < 40) {
    const fach = FAECHER[runde % FAECHER.length].key; runde++;
    const kand = alle.filter(x => x.fach === fach);
    if (!kand.length) continue;
    const gew = kand.map(x => { const s = S.sterne[x.uebung.id]; return s === undefined ? 3 : s < 2 ? 2 : 1; });
    let z = Math.random() * gew.reduce((a, b) => a + b, 0), k = 0;
    while (z > gew[k]) { z -= gew[k]; k++; }
    const wahl = kand[k];
    const passend = a => a.typ !== 'frei' && !(a.typ === 'lesen' && a.fragen.length > 3) && a.typ !== 'memory' && a.typ !== 'reaktion' && a.typ !== 'ausmalen';
    const [a] = aufgabenAus(wahl.uebung, 1, passend);
    if (!a || a.typ === 'frei' || (a.typ === 'lesen' && punkte(schritte) + a.fragen.length > ziel + 2)) continue;
    const block = schritteAus(a, { fach: wahl.fach, uebungId: wahl.uebung.id, titel: wahl.uebung.titel });
    schritte.push(...block); bloecke.push(block);
  }
  return h.mischen(bloecke).flat();
}

// ---------- Runde spielen ----------
function starteRunde(cfg) {
  let schritte;
  if (cfg.art === 'mix') {
    schritte = mixZusammenstellen();
    cfg.titel = '🎲 Tagesmix'; cfg.farbe = '#ee5a9f';
  } else {
    const quelle = { fach: cfg.fach, uebungId: cfg.uebung.id, titel: cfg.uebung.titel };
    schritte = [];
    // Lange Spiele (Memory, Domino …) bekommen kürzere Runden
    const probe = typeof cfg.uebung.erzeuge === 'function' ? cfg.uebung.erzeuge(h) : cfg.uebung.aufgaben[0];
    const anzahl = probe.typ === 'ausmalen' ? 1 : ['memory', 'domino', 'reaktion', 'schulte'].includes(probe.typ) ? Math.min(3, S.einst.runde)
      : ['merken', 'veraendert', 'finden'].includes(probe.typ) ? Math.min(5, S.einst.runde) : S.einst.runde;
    for (const a of aufgabenAus(cfg.uebung, anzahl)) schritte.push(...schritteAus(a, quelle));
    cfg.titel = cfg.uebung.titel; cfg.farbe = fachInfo(cfg.fach).farbe;
  }
  if (!schritte.length) { zeigeToast('Hier gibt es noch keine Aufgaben.'); return; }
  imRunde = true;
  const R = { cfg, schritte, i: 0, ergebnisse: [], start: Date.now(), wiederholt: new Set(), serie: 0 };
  R.belohnt = cfg.art === 'mix' ? !S.mixTage[heute()] : !((S.sterne[cfg.uebung.id] || 0) >= 2);
  R.riesig = riesigAktiv(); R.riesenZuckerl = 0;
  zeigeSchritt(R);
}
function zeigeSchritt(R) {
  const st = R.schritte[R.i];
  const gezaehlt = R.schritte.filter(s => s.zaehlt && !s.wiederholung);
  let k = 0;
  const dots = gezaehlt.map(s => { const e = R.ergebnisse[k++]; return `<i class="${e === undefined ? (s === st ? 'jetzt' : '') : e ? 'ok' : 'nein'}"></i>`; }).join('');
  seite(`<div class="runde-kopf"><button class="rund-knopf" id="abbruch" title="Runde beenden">✕</button><div class="punkte">${dots}</div></div>
    ${st.wiederholung ? '<div class="klein mitte" style="margin-bottom:6px">🔁 Noch einmal üben</div>' : ''}
    ${st.text ? '<button class="knopf weiss" id="textZeigen" style="margin-bottom:10px">📖 Text ansehen</button><div id="textBox" class="versteckt" style="margin-bottom:10px"></div>' : ''}
    <div class="aufgabe" id="aufgabe"></div><div class="platz-unten"></div>
    <div class="rueck" id="rueck"><div class="innen"><div class="mini">${wesenBild(S.partner)}</div><div class="text" id="rueckText"></div><button class="knopf" id="weiter">Weiter ➜</button></div></div>`);
  document.getElementById('abbruch').onclick = () => { bestaetige('Runde wirklich beenden? Sterne und Karten gibt es nur für fertige Runden.', () => { imRunde = false; Ton.still(); R.cfg.art === 'mix' ? zeigeHome() : zeigeThema(R.cfg.fach, R.cfg.thema); }, 'Beenden', 'Weiterspielen'); };
  if (st.text) {
    const tb = document.getElementById('textBox');
    tb.innerHTML = `<div class="lesetext"><h3>${esc(st.text.titel)}</h3>${esc(st.text.text)}</div>`;
    document.getElementById('textZeigen').onclick = () => tb.classList.toggle('versteckt');
  }
  const el = document.getElementById('aufgabe');
  Uebung.zeige(el, st.a, { klasse: S.klasse, autoVorlesen: autoVorlesen(), fertig: res => schrittFertig(R, st, res) });
}
function schrittFertig(R, st, res) {
  if (res.richtig === null) { R.i++; return weiterOderEnde(R); }
  const ok = res.richtig;
  if (st.zaehlt && !st.wiederholung) {
    R.serie = ok ? R.serie + 1 : 0;
    if (ok && R.belohnt && !R.zwischenGehabt && R.serie >= 4 && Math.random() < 0.35) { const z = zufallsLernmon(R.cfg); if (z) { R.zwischen = z; R.zwischenGehabt = true; } }
    R.ergebnisse.push(ok);
    if (!ok) {
      S.fehler.unshift({ d: heute(), u: st.quelle.uebungId, t: st.quelle.titel, f: aufgabeText(st.a), a: res.antwort || '', l: res.loesung || '' });
      S.fehler = S.fehler.slice(0, 200);
      if (!st.text && !['spuren', 'frei', 'paare', 'sortieren', 'zuordnen', 'memory', 'schulte', 'merken', 'veraendert', 'finden', 'domino', 'reaktion', 'ausmalen', 'tafel'].includes(st.a.typ) && !R.wiederholt.has(st)) {
        R.wiederholt.add(st);
        R.schritte.push({ ...st, wiederholung: true });
      }
    }
  }
  if (res.frei) {
    S.schreibheft.unshift({ d: heute(), f: st.a.frage, t: res.antwort, gelobt: false });
    S.schreibheft = S.schreibheft.slice(0, 300);
  }
  speichern();
  ok ? Ton.richtig() : Ton.falsch();
  const rueck = document.getElementById('rueck');
  const text = document.getElementById('rueckText');
  rueck.className = 'rueck zeigen ' + (ok ? 'gut' : 'schlecht');
  if (ok) {
    const lob = res.lob || h.waehle(LOB);
    // Riesenform: jede richtige Antwort bringt sofort ein Leckerli
    const riesenPlus = R.riesig && R.belohnt && st.zaehlt && !st.wiederholung;
    if (riesenPlus) { R.riesenZuckerl++; S.leckerli++; speichern(); }
    text.innerHTML = esc(lob) + (riesenPlus ? ` <span class="riesen-plus">⚡ +1 🍬</span>` : Math.random() < .25 ? ` <span class="klein">${esc(wesenName(S.partner))} jubelt!</span>` : '');
    if (S.klasse <= 2 && Math.random() < .5) Ton.sprechen(lob);
  } else {
    const loes = res.loesung && !['sortieren', 'zuordnen', 'paare', 'memory', 'schulte', 'finden', 'domino', 'reaktion', 'ausmalen', 'tafel'].includes(st.a.typ) ? `Richtig ist: <b>${esc(res.loesung)}</b>` : 'Nicht ganz! Schau es dir nochmal an.';
    text.innerHTML = (res.hinweis ? esc(res.hinweis) + '<br>' : '') + loes + (st.a.hilfe ? `<div class="hilfe">💡 ${esc(st.a.hilfe)}</div>` : '');
    if (['sortieren', 'zuordnen', 'paare', 'memory', 'schulte', 'finden', 'domino', 'reaktion', 'ausmalen', 'tafel'].includes(st.a.typ)) text.innerHTML = 'Geschafft – aber mit Fehlern. Das üben wir weiter! 💪' + (st.a.hilfe ? `<div class="hilfe">💡 ${esc(st.a.hilfe)}</div>` : '');
  }
  const weiter = document.getElementById('weiter');
  weiter.focus();
  const geh = () => { tastenHandler = null; R.i++; if (R.zwischen) { const z = R.zwischen; R.zwischen = null; return fangSpiel(z, () => weiterOderEnde(R), { zwischendurch: true }); } weiterOderEnde(R); };
  weiter.onclick = geh;
  tastenHandler = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); geh(); } };
}
function aufgabeText(a) {
  const t = a.frage || '';
  const z = a.satz ? ' ' + a.satz : a.aussage ? ' ' + a.aussage : a.vor ? ' ' + a.vor + ' ___ ' + (a.nach || '') : a.sprich ? ' (Diktat: ' + a.sprich + ')' : '';
  return (t + z).slice(0, 160);
}
function weiterOderEnde(R) {
  if (R.i < R.schritte.length) return zeigeSchritt(R);
  imRunde = false;
  rundeAuswerten(R);
}

// ---------- Auswertung, Belohnung ----------
function rundeAuswerten(R) {
  const n = R.ergebnisse.length, r = R.ergebnisse.filter(Boolean).length, q = n ? r / n : 1;
  // Strengere Sterne: 3 nur ohne Fehler, 2 ab 80 %, 1 ab 60 %
  const erreicht = n > 0 && r === n ? 3 : q >= 0.8 ? 2 : q >= 0.6 ? 1 : 0;
  const cfg = R.cfg;
  const uid = cfg.art === 'mix' ? 'mix' : cfg.uebung.id;
  // Belohnung nur beim ersten Mal (oder solange die Übung noch nicht gut war); Tagesmix einmal pro Tag
  const vorher = cfg.art === 'mix' ? undefined : S.sterne[uid];
  // Wiederholung einer geschafften Übung zählt nur, wenn sie den Rekord verbessert (2 → 3 Sterne)
  const belohnt = cfg.art === 'mix' ? !S.mixTage[heute()] : !(vorher >= 2) || erreicht > vorher;
  const sterne = belohnt ? erreicht : 0;
  let neuerRekord = false;
  if (cfg.art !== 'mix') {
    if (belohnt && sterne > (S.sterne[uid] || 0)) { S.sterne[uid] = sterne; neuerRekord = vorher !== undefined; }
    S.gespielt[uid] = (S.gespielt[uid] || 0) + 1;
    if (belohnt && sterne === 3) { S.neueDreier = (S.neueDreier || 0) + 1; if (S.neueDreier % MEGA_ZIEL === 0) { S.megaSteine = (S.megaSteine || 0) + 1; R.neuerMegastein = true; } }
  } else if (belohnt && sterne >= 1) S.mixTage[heute()] = true;
  S.verlauf.unshift({ d: heute(), u: uid, f: cfg.art === 'mix' ? 'mix' : cfg.fach, k: S.klasse, n, r, s: sterne, e: erreicht, b: belohnt, sek: Math.round((Date.now() - R.start) / 1000) });
  S.verlauf = S.verlauf.slice(0, 1500);
  const xp = belohnt ? r * 2 + sterne * 3 + (cfg.art === 'mix' ? 5 : 0) : 0;
  const entw = xpGeben(S.partner, xp);
  // Die anderen Team-Mitglieder lernen mit (40 %)
  const teamXp = Math.round(xp * 0.4);
  const teamEntw = teamXp ? S.team.filter(k => k !== S.partner).map(k => ({ k, e: xpGeben(k, teamXp) })).filter(x => x.e && x.e.stufeNachher > x.e.stufeVorher) : [];
  const begegnung = sterne >= 1 ? begegnungAuslosen(cfg, sterne) : null;
  R.kampfNeu = anlassPruefen(cfg, sterne);
  let karte = null;
  // Karten sind schwerer zu bekommen: erst ab 2 Sternen, seltene nur bei fehlerfreien Runden
  let selt = null;
  // Jede fehlerfreie (belohnte) Runde bringt 1 Leckerli
  const neuesLeckerli = belohnt && sterne === 3 ? 1 : 0;
  S.leckerli += neuesLeckerli;
  // Riesenform: fehlerfreie Runden laden die Riesenkraft; ist sie voll, ist der Partner für ein paar Runden riesig
  if (!S.riesen) S.riesen = { ladung: 0, runden: 0 };
  let riesenNeu = false, riesenExtra = 0;
  if (R.riesig && R.belohnt) {
    if (sterne === 3) { riesenExtra = RIESEN_EXTRA; S.leckerli += riesenExtra; }
    S.riesen.runden = Math.max(0, (S.riesen.runden || 0) - 1);
  } else if (!R.riesig && belohnt && sterne === 3) {
    S.riesen.ladung = (S.riesen.ladung || 0) + 1;
    if (S.riesen.ladung >= RIESEN_LADUNG) { S.riesen.ladung = 0; S.riesen.runden = RIESEN_RUNDEN; riesenNeu = true; }
  }
  if (belohnt && sterne === 3) {
    S.perfekt = (S.perfekt || 0) + 1;
    // Planbar: jede 10. fehlerfreie Runde legendär, jede 3. Glitzer, sonst Selten oder Normal
    selt = S.perfekt % LEGENDAER_ZIEL === 0 ? 'legendaer' : S.perfekt % GLITZER_ZIEL === 0 ? 'glitzer' : Math.random() < 0.5 ? 'selten' : 'normal';
  } else if (belohnt && sterne === 2 && Math.random() < 0.4) selt = 'normal';
  if (selt) {
    karte = neueKarte(selt, kartenElement(cfg, selt));
    karte.neu = !S.karten.some(k => k.f === karte.f && k.r === karte.r);
    S.karten.push(Object.assign({}, karte, { neu: undefined }));
  }
  speichern();

  const p = wesenInfo(S.partner);
  seite(`<div class="buehne">
    <h1>${!belohnt ? 'Gut geübt!' : sterne === 3 ? 'Fantastisch!' : sterne === 2 ? 'Super gemacht!' : sterne === 1 ? 'Gut gemacht!' : 'Weiter üben!'}</h1>
    ${!belohnt ? `<div class="karte" style="background:#fff4dc;max-width:520px;margin:0 auto 10px">🔁 ${cfg.art === 'mix' ? 'Den Tagesmix hast du heute schon geschafft. Morgen gibt es wieder Belohnungen!' : vorher === 2 ? 'Diese Übung hast du schon mit 2 Sternen geschafft. Belohnungen gibt es hier nur noch, wenn du <b>alles richtig</b> hast – oder du suchst dir eine <b>neue Übung</b> aus!' : 'Diese Übung hast du schon mit 3 Sternen geschafft. Für Sterne, Karten und neue Lernmons such dir eine <b>neue Übung</b> aus!'}</div>` : ''}
    ${R.neuerMegastein ? `<div class="karte" style="background:#e9f7ff;max-width:520px;margin:0 auto 10px">💠 <b>Du hast einen Megastein bekommen!</b> Damit kann ein Lernmon ab Level ${MEGA_LEVEL} eine Mega-Entwicklung machen (im Album).</div>` : ''}
    <div class="grosse-sterne" id="gs" style="${belohnt ? '' : 'display:none'}"><span>⭐</span><span>⭐</span><span>⭐</span></div>
    <p style="font-size:22px"><b>${r}</b> von <b>${n}</b> richtig${neuerRekord ? ' · <b>neuer Rekord!</b>' : ''}</p>
    ${neuesLeckerli ? `<div class="karte" id="neues-leckerli" style="background:#fff0f6;max-width:520px;margin:0 auto 10px">🍬 <b>Alles richtig – du bekommst 1 Leckerli!</b> Damit kannst du im Album ein Lernmon füttern.</div>` : ''}
    ${R.riesig && R.belohnt ? `<div class="karte riesen-karte" style="max-width:520px;margin:0 auto 10px">⚡ <b>Riesenkraft: +${R.riesenZuckerl + riesenExtra} 🍬</b>${riesenExtra ? ` (davon ${riesenExtra} Extra für alles richtig)` : ''}<br>${S.riesen.runden ? `Noch <b>${S.riesen.runden}</b> Riesen-Runde${S.riesen.runden === 1 ? '' : 'n'}!` : `${esc(wesenName(S.partner))} ist jetzt wieder normal groß. Mit ${RIESEN_LADUNG} fehlerfreien Runden wird es wieder riesig!`}</div>`
      : !R.riesig && belohnt && sterne === 3 && !riesenNeu ? `<div class="karte riesen-karte" style="max-width:520px;margin:0 auto 10px">⚡ <b>Riesenkraft geladen: ${S.riesen.ladung}/${RIESEN_LADUNG}</b> – noch ${RIESEN_LADUNG - S.riesen.ladung} fehlerfreie Runde${RIESEN_LADUNG - S.riesen.ladung === 1 ? '' : 'n'}, dann wird ${esc(wesenName(S.partner))} riesig!</div>` : ''}
    <div class="karte partner" style="max-width:520px;margin:0 auto 14px;text-align:left;${belohnt ? '' : 'display:none'}">
      <div class="bild huepfen" style="width:110px;height:110px">${wesenBild(S.partner, entw.stufeVorher)}</div>
      <div class="wachsen"><b>${esc(S.spitznamen[S.partner] || stufenName(familie(S.partner), entw.stufeVorher))}</b> bekommt <b>+${xp} XP</b>${teamXp && S.team.length > 1 ? `<div class="klein">🎒 Dein Team bekommt je +${teamXp} XP</div>` : ''}
        <div class="balken" style="margin:8px 0"><div id="xpb" style="width:0%"></div></div>
        <div class="klein" id="lvtext">Level ${entw.levelVorher}</div></div>
    </div>
    ${belohnt ? `<div style="max-width:520px;margin:0 auto 10px">${naechsteBelohnungenHtml(true)}</div>` : ''}
    <button class="knopf breit" id="weiter" style="max-width:520px">Weiter ➜</button></div>`);
  const spans = app.querySelectorAll('#gs span');
  for (let i = 0; i < sterne; i++) setTimeout(() => { spans[i].classList.add('an'); Ton.ton(700 + i * 200, 0, .2, 'triangle'); }, 400 + i * 450);
  if (sterne === 3) setTimeout(() => { konfetti(); Ton.fanfare(); }, 1800);
  if (S.klasse <= 2) Ton.sprechen(`${r} von ${n} richtig!`);
  setTimeout(() => {
    if (!document.getElementById('xpb')) return;
    document.getElementById('xpb').style.width = Math.round(p.rest / p.noetig * 100) + '%';
    if (entw.levelNachher > entw.levelVorher) { document.getElementById('lvtext').innerHTML = `<b>Level ${entw.levelNachher}!</b> 🎉`; Ton.funkeln(); }
  }, 600);
  document.getElementById('weiter').onclick = () => {
    const kampf = () => S.kampfOffen > 0 && R.kampfNeu ? zeigeKampfWahl(() => zurueckNachRunde(cfg)) : zurueckNachRunde(cfg);
    const starter = () => S.starterOffen.length ? zeigeStarterWahl(kampf) : kampf();
    const nachher = () => S.truhenOffen > 0 ? zeigeTruhe(starter) : starter();
    const ende = () => begegnung ? zeigeBegegnung(begegnung, nachher) : nachher();
    // Entwicklungen nacheinander zeigen: zuerst der Partner, dann das Team
    const liste = (entw.stufeNachher > entw.stufeVorher ? [{ k: S.partner, e: entw }] : []).concat(teamEntw);
    const danach = () => { const x = liste.shift(); if (!x) return riesenNeu ? zeigeRiesenVerwandlung(ende) : ende(); zeigeEntwicklung(x.k, x.e.stufeVorher, x.e.stufeNachher, danach); };
    if (karte) zeigeNeueKarte(karte, danach); else danach();
  };
}
// Riesenkraft-Anzeige auf der Startseite
function riesenZeileHtml() {
  const r = S.riesen || { ladung: 0, runden: 0 };
  if (r.runden > 0) return `<div class="riesen-zeile an">⚡ <b>Riesenform!</b> Noch ${r.runden} Runde${r.runden === 1 ? '' : 'n'}: jede richtige Antwort = 1 🍬</div>`;
  const punkte = Array.from({ length: RIESEN_LADUNG }, (_, i) => `<span class="${i < (r.ladung || 0) ? 'voll' : ''}">⚡</span>`).join('');
  return `<div class="riesen-zeile">Riesenkraft <span class="riesen-punkte">${punkte}</span> <span class="klein">– ${RIESEN_LADUNG - (r.ladung || 0)} fehlerfreie Runde${RIESEN_LADUNG - (r.ladung || 0) === 1 ? '' : 'n'} bis zur Riesenform</span></div>`;
}
// Zeigt, wie viele Runden noch bis zur nächsten Belohnung fehlen
function rundenText(n, einzahl, mehrzahl) { return `noch <b>${n}</b> ${n === 1 ? einzahl : mehrzahl}`; }
function naechsteBelohnungenHtml(kurz = false) {
  const fang = FANG_ZIEL - ((S.fang || 0) % FANG_ZIEL);
  const glueck = GLUECK_ZIEL - (S.glueck || 0);
  const p = S.perfekt || 0;
  let bisGlitzer = 1; while ((p + bisGlitzer) % GLITZER_ZIEL !== 0 || (p + bisGlitzer) % LEGENDAER_ZIEL === 0) bisGlitzer++;
  const bisLegendaer = LEGENDAER_ZIEL - (p % LEGENDAER_ZIEL);
  const bisMega = MEGA_ZIEL - ((S.neueDreier || 0) % MEGA_ZIEL);
  const normaleOffen = FAMILIEN.some(f => !f.selten && !f.mythisch && ELEMENTE[f.element].fach && !S.wesen[f.key]);
  const selteneOffen = FAMILIEN.some(f => f.selten && !S.wesen[f.key]);
  const sterne = Array.from({ length: GLUECK_ZIEL }, (_, i) => `<span class="${i < (S.glueck || 0) ? 'voll' : ''}">★</span>`).join('');
  const zeilen = [
    ['🎯', 'Lernmon fangen', normaleOffen ? rundenText(fang, 'gute Runde', 'gute Runden') : 'alle gefangen – dafür gibt es Leckerli'],
    ['✨', `Seltenes Lernmon <span class="glueck">${sterne}</span>`, selteneOffen ? rundenText(glueck, 'gute Runde', 'gute Runden') : 'alle gefangen – dafür gibt es 5 Leckerli'],
    ['★', 'Glitzerkarte', rundenText(bisGlitzer, 'fehlerfreie Runde', 'fehlerfreie Runden')],
    ['👑', 'Legendäre Karte', rundenText(bisLegendaer, 'fehlerfreie Runde', 'fehlerfreie Runden')],
  ];
  const nf = naechstesStarterFach();
  zeilen.push(['🎁', 'Starter aussuchen', rundenText(nf.n, 'gute Runde', 'gute Runden') + ' in ' + nf.f.kurz]);
  zeilen.push(['⚔️', 'Freundschaftskampf', rundenText(bisKampf(), 'gute Runde', 'gute Runden') + ' in Mathe oder Deutsch']);
  for (const f of TRUHEN_FAECHER) zeilen.push(['🗝️', 'Schatztruhe', rundenText(bisTruhe(f), 'fehlerfreie Runde', 'fehlerfreie Runden') + ' in ' + fachInfo(f).kurz]);
  if (!kurz) zeilen.push(['🍬', 'Leckerli', 'jede fehlerfreie Runde']);
  if (!kurz) zeilen.push(['💠', 'Megastein', rundenText(bisMega, 'neue Übung', 'neue Übungen') + ' mit 3 Sternen']);
  return `<div class="naechstes"><div class="klein" style="font-weight:800;margin-bottom:4px">${kurz ? 'So geht es weiter:' : 'Was kommt als Nächstes?'}</div>${zeilen.map(([i, t, w]) => `<div class="naechst-zeile"><span>${i}</span><span class="wachsen">${t}</span><span class="klein">${w}</span></div>`).join('')}<div class="klein" style="margin-top:4px">Gute Runde = neue Übung mit mind. 2 Sternen · fehlerfrei = alles richtig</div></div>`;
}
function zurueckNachRunde(cfg) { cfg.art === 'mix' ? zeigeHome() : zeigeThema(cfg.fach, cfg.thema); }

// Glücksleiste: nach so vielen guten Runden (mind. 2 Sterne) erscheint ein seltenes Lernmon
const GLUECK_ZIEL = 5;
// Planbare Belohnungen: Lernmon nach jeder 3. guten Runde, Glitzerkarte bei jeder 3., legendäre Karte bei jeder 10. fehlerfreien Runde
const FANG_ZIEL = 3, GLITZER_ZIEL = 3, LEGENDAER_ZIEL = 10;
// Mega-Entwicklung: 1 Megastein für je MEGA_ZIEL neue Übungen mit 3 Sternen; Lernmon braucht Level MEGA_LEVEL und Stufe 3
const MEGA_ZIEL = 8, MEGA_LEVEL = 22; // bis 28. November 2026: 15
function gewichtetWaehlen(liste, gewichte) { let z = Math.random() * gewichte.reduce((a, b) => a + b, 0), i = 0; while (i < liste.length - 1 && z > gewichte[i]) { z -= gewichte[i]; i++; } return liste[i]; }
// Art (Element) abwechseln: die Art des Fachs nur manchmal, sonst eine andere, von der noch wenig gesammelt ist – nie zweimal dieselbe hintereinander
function elementAbwechseln(kandidaten, fachEl, letztes) {
  let kand = kandidaten.filter(e => e !== letztes); if (!kand.length) kand = kandidaten;
  if (fachEl && kand.includes(fachEl) && Math.random() < 0.35) return fachEl;
  const gef = e => FAMILIEN.filter(f => f.element === e && S.wesen[f.key]).length;
  return gewichtetWaehlen(kand, kand.map(e => 1 / (1 + gef(e))));
}
function kartenElement(cfg, selt) {
  if (selt === 'legendaer' && Math.random() < 0.25 && FAMILIEN.some(f => f.mythisch && S.wesen[f.key])) return 'mythisch';
  if (selt === 'legendaer' && Math.random() < 0.5) return 'legende';
  if (Math.random() < 0.06) return 'legende';
  const alle = [...new Set(FAMILIEN.filter(f => ELEMENTE[f.element].fach).map(f => f.element))];
  const el = elementAbwechseln(alle, cfg.art === 'mix' ? null : fachInfo(cfg.fach).element, S.letztesKartenElement);
  S.letztesKartenElement = el;
  return el;
}
function begegnungAuslosen(cfg, sterne) {
  if (sterne >= 2) { S.glueck = (S.glueck || 0) + 1; S.fang = (S.fang || 0) + 1; }
  if ((S.glueck || 0) >= GLUECK_ZIEL) {
    S.glueck = 0;
    const selten = FAMILIEN.filter(f => f.selten && !S.wesen[f.key]);
    return selten.length ? { key: h.waehle(selten).key, selten: true } : { leckerli: 5, selten: true };
  }
  if (cfg.art === 'mix') {
    if (!S.wesen.sternli) return { key: 'sternli' };
    const tage = Object.keys(S.mixTage).length;
    if (!S.wesen.bogi && tage >= 5) return { key: 'bogi' };
  }
  // Mythische Lernmons erscheinen, sobald ihre Aufgabe erfüllt ist (bis sie gefangen sind)
  const myth = MYTHEN.find(m => !S.wesen[m.key] && m.erfuellt());
  if (myth) return { key: myth.key, mythisch: true };
  if ((S.fang || 0) < FANG_ZIEL) return null;
  S.fang = 0;
  return zufallsLernmon(cfg) || { leckerli: 2 };
}
function zufallsLernmon(cfg) {
  const frei = FAMILIEN.filter(f => !f.selten && !f.mythisch && ELEMENTE[f.element].fach && !S.wesen[f.key]);
  if (!frei.length) return null;
  const el = elementAbwechseln([...new Set(frei.map(f => f.element))], cfg.art === 'mix' ? null : fachInfo(cfg.fach).element, S.letztesElement);
  S.letztesElement = el;
  return { key: h.waehle(frei.filter(f => f.element === el)).key };
}
// Mythische Lernmons und ihre Aufgaben
const MYTHEN = [
  { key: 'orakeli', text: 'an 10 verschiedenen Tagen üben', stand: () => [new Set(S.verlauf.map(v => v.d)).size, 10] },
  { key: 'chronix', text: '40 Übungen schaffen (mind. 2 Sterne)', stand: () => [Object.values(S.sterne).filter(x => x >= 2).length, 40] },
  { key: 'kosmona', text: 'in allen 7 Fächern je 5 Übungen schaffen', stand: () => [FAECHER.filter(f => [1, 2, 3, 4].reduce((n, k) => n + Inhalte.themen(f.key, k).reduce((m, t) => m + t.uebungen.filter(u => (S.sterne[u.id] || 0) >= 2).length, 0), 0) >= 5).length, FAECHER.length] },
  { key: 'prismo', text: 'alle normalen Lernmons fangen', stand: () => { const n = FAMILIEN.filter(f => !f.selten && !f.mythisch && ELEMENTE[f.element].fach); return [n.filter(f => S.wesen[f.key]).length, n.length]; } },
].map(m => Object.assign(m, { erfuellt() { const [a, b] = m.stand(); return a >= b; } }));

// ---------- Starter-Wahl zu besonderen Anlässen ----------
// Anlässe: 5, 15, 30, 50 gute Runden in einem Fach (danach alle 25) und jeder 7. Übungstag
const STARTER_ZIELE = [5, 15, 30, 50], STARTER_WEITER = 25, STARTER_TAGE = 7, STARTER_AUSWAHL = 4;
function istStarterZiel(n) { const max = STARTER_ZIELE[STARTER_ZIELE.length - 1]; return STARTER_ZIELE.includes(n) || (n > max && (n - max) % STARTER_WEITER === 0); }
function bisStarter(fach) { const n = S.anlass.faecher[fach] || 0; let d = 1; while (!istStarterZiel(n + d)) d++; return d; }
function naechstesStarterFach() { return FAECHER.map(f => ({ f, n: bisStarter(f.key) })).reduce((a, b) => b.n < a.n ? b : a); }
// Gibt zurück, ob gerade ein neuer Freundschaftskampf dazugekommen ist
function anlassPruefen(cfg, sterne) {
  const A = S.anlass; let kampfNeu = false;
  if (sterne >= 2 && KAMPF_FAECHER.includes(cfg.fach)) {
    S.kampfRunden = (S.kampfRunden || 0) + 1;
    if (S.kampfRunden % KAMPF_ZIEL === 0) { S.kampfOffen = (S.kampfOffen || 0) + 1; kampfNeu = true; }
  }
  if (sterne >= 2 && cfg.art !== 'mix') {
    const n = A.faecher[cfg.fach] = (A.faecher[cfg.fach] || 0) + 1;
    if (istStarterZiel(n)) S.starterOffen.push(`${n} gute Runden in ${fachInfo(cfg.fach).name}`);
  }
  if (sterne === 3 && TRUHEN_FAECHER.includes(cfg.fach)) {
    const n = S.fehlerfrei[cfg.fach] = (S.fehlerfrei[cfg.fach] || 0) + 1;
    if (n % TRUHE_ZIEL === 0) S.truhenOffen++;
  }
  if (sterne >= 1 && A.letzterTag !== heute()) {
    A.letzterTag = heute(); A.tage++;
    if (A.tage % STARTER_TAGE === 0) S.starterOffen.push(`${A.tage} Tage fleißig geübt`);
  }
  return kampfNeu;
}
// Zur Wahl stehen zuerst die Starter, dann andere normale Lernmons. Hat er eines schon, bekommt es die Glanz-Farbe.
function starterKandidaten() {
  const offen = k => !hatGlanz(k);
  const andere = FAMILIEN.filter(f => !f.selten && !f.mythisch && ELEMENTE[f.element].fach && !STARTER.includes(f.key) && offen(f.key)).map(f => f.key);
  return STARTER.filter(offen).concat(h.mischen(andere)).slice(0, STARTER_AUSWAHL);
}
// Die offene Wahl bleibt gespeichert, bis er sich entschieden hat (auch wenn die App dazwischen geschlossen wird)
function zeigeStarterWahl(danach) {
  const grund = S.starterOffen[0], liste = starterKandidaten();
  if (!liste.length) { S.starterOffen.shift(); S.leckerli += 5; speichern(); zeigeToast('Du hast schon alle Starter mit Glanz! Dafür gibt es 5 🍬'); return danach(); }
  seite(`<div class="buehne selten-buehne" style="padding-bottom:14px"><h1>🎁 Such dir ein Starter-Lernmon aus!</h1>
    <p style="font-size:20px"><b>${esc(grund)}</b> – das ist ein besonderer Anlass!</p>
    <div class="raster vier">${liste.map(k => { const F = familie(k), E = ELEMENTE[F.element], i = wesenInfo(k); return `<button class="karte mitte wesen-wahl" data-k="${k}" style="margin:0"><div class="huepfen">${zeichneWesen(k, i ? i.stufe : 1, { glanz: !!i })}</div><b style="font-size:20px">${esc(i ? wesenName(k) : F.namen[0])}</b><div class="klein">${E.symbol} ${E.name}</div><div class="klein"><b>${i ? '✨ hast du schon: bekommt die Glanz-Farbe' : 'Neu!'}</b></div></button>`; }).join('')}</div></div>`);
  Ton.fanfare(); konfetti(25);
  Ton.sprechen(`${grund}! Such dir ein Starter-Lernmon aus!`);
  app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => starterNehmen(b.dataset.k, danach));
}
function starterNehmen(key, danach) {
  const neu = !S.wesen[key];
  if (neu) S.wesen[key] = { xp: 0, seit: heute() }; else S.wesen[key].glanz = true;
  const imTeam = insTeam(key);
  S.starterOffen.shift(); speichern();
  const name = wesenName(key), i = wesenInfo(key);
  const text = neu ? `${name} gehört jetzt dir!` : `${name} hat jetzt eine Glanz-Farbe!`;
  seite(`<div class="buehne"><h1>${neu ? 'Willkommen!' : '✨ Glanz-Farbe!'}</h1><div class="gross huepfen">${zeichneWesen(key, i.stufe, { glanz: !neu })}</div>
    <p style="font-size:22px"><b>${esc(text)}</b><br><span class="klein">${imTeam ? 'Es ist in deinem Team. 🎒' : 'Dein Team ist voll, es wartet im Album. 📒'}</span></p>
    <button class="knopf breit" id="weiter" style="max-width:420px">Weiter ➜</button>
    ${key === S.partner ? '' : '<button class="knopf weiss breit" id="alsPartner" style="max-width:420px;margin-top:10px">🤝 Als Partner nehmen</button>'}</div>`);
  Ton.fanfare(); konfetti(40); Ton.sprechen(text);
  const weiter = () => S.starterOffen.length ? zeigeStarterWahl(danach) : danach();
  document.getElementById('weiter').onclick = weiter;
  const p = document.getElementById('alsPartner');
  if (p) p.onclick = () => { const raus = partnerSetzen(key); zeigeToast(wesenName(key) + ' ist jetzt dein Partner!' + (raus ? ` ${wesenName(raus)} wartet im Album.` : '')); weiter(); };
}

// ---------- Schatztruhe: nach je 5 fehlerfreien Runden in Deutsch sucht er sich eines von drei Geschenken aus ----------
const TRUHEN_FAECHER = ['deutsch'], TRUHE_ZIEL = 5, TRUHE_LECKERLI = 10;
function bisTruhe(fach) { return TRUHE_ZIEL - ((S.fehlerfrei[fach] || 0) % TRUHE_ZIEL); }
function truheSvg() {
  return `<svg viewBox="0 0 160 130" width="190" role="img" aria-label="Schatztruhe"><path d="M18 62 q0 -44 62 -44 q62 0 62 44 z" fill="#b5702e" stroke="#6b3d12" stroke-width="4"/><rect x="14" y="60" width="132" height="58" rx="6" fill="#d08a3f" stroke="#6b3d12" stroke-width="4"/><path d="M36 26 V116 M124 26 V116" stroke="#ffcf33" stroke-width="10"/><path d="M14 62 H146" stroke="#6b3d12" stroke-width="5"/><rect x="66" y="50" width="28" height="32" rx="6" fill="#ffcf33" stroke="#8a6200" stroke-width="3"/><circle cx="80" cy="63" r="4.5" fill="#6b3d12"/><path d="M80 64 v10" stroke="#6b3d12" stroke-width="4" stroke-linecap="round"/>${stern(24, 14, 8, '#ffe680')}${stern(140, 16, 10, '#ffe680')}${stern(82, 9, 6, '#ffe680')}</svg>`;
}
function zeigeTruhe(danach) {
  const geschenke = [
    { sym: '💠', name: '1 Megastein', text: `für eine Mega-Entwicklung ab Level ${MEGA_LEVEL}`, nimm: () => { S.megaSteine = (S.megaSteine || 0) + 1; } },
    { sym: '★', name: '1 Glitzerkarte', text: 'für deine Kartenmappe', karte: true },
    { sym: '🍬', name: `${TRUHE_LECKERLI} Leckerli`, text: 'zum Füttern deiner Lernmons', nimm: () => { S.leckerli += TRUHE_LECKERLI; } },
  ];
  seite(`<div class="buehne selten-buehne" style="padding-bottom:14px"><h1>🗝️ Eine Schatztruhe!</h1><div class="pop">${truheSvg()}</div>
    <p style="font-size:20px"><b>${TRUHE_ZIEL} fehlerfreie Runden in Deutsch</b> – das ist spitze!<br>Such dir <b>ein</b> Geschenk aus:</p>
    <div class="raster truhe">${geschenke.map((g, i) => `<button class="karte mitte wesen-wahl" data-g="${i}" style="margin:0"><div style="font-size:52px;line-height:1.2;color:#e0a100">${g.sym}</div><b style="font-size:20px">${g.name}</b><div class="klein">${g.text}</div></button>`).join('')}</div></div>`);
  Ton.fanfare(); konfetti(25);
  Ton.sprechen('Eine Schatztruhe! Such dir ein Geschenk aus!');
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
    const g = geschenke[+b.dataset.g]; S.truhenOffen--;
    const weiter = () => S.truhenOffen > 0 ? zeigeTruhe(danach) : danach();
    if (g.karte) {
      const k = neueKarte('glitzer', kartenElement({ art: 'mix' }, 'glitzer'));
      k.neu = !S.karten.some(x => x.f === k.f && x.r === k.r);
      S.karten.push(Object.assign({}, k, { neu: undefined })); speichern();
      return zeigeNeueKarte(k, weiter);
    }
    g.nimm(); speichern(); Ton.funkeln(); zeigeToast(`${g.sym} ${g.name} – gehört jetzt dir!`); weiter();
  });
}

function zeigeBegegnung(b, danach) {
  if (b.leckerli) {
    S.leckerli += b.leckerli; speichern();
    seite(`<div class="buehne"><h1>Ein Geschenk!</h1><div style="font-size:96px" class="pop">🍬</div>
      <p style="font-size:22px">${b.selten ? 'Deine Glücksleiste ist voll, und alle seltenen Lernmons hast du schon! Dafür gibt es' : 'Ein Lernmon hat dir'} <b>${b.leckerli} Leckerli</b>${b.selten ? '.' : ' dagelassen.'}<br>Damit kannst du im Album deine Lernmons füttern.</p>
      <button class="knopf breit" id="weiter" style="max-width:420px">Weiter ➜</button></div>`);
    Ton.funkeln();
    document.getElementById('weiter').onclick = danach;
    return;
  }
  fangSpiel(b, danach);
}

// ---------- Fangspiel: Ball nach oben wischen, Lernmon treffen, am besten wenn der Ring klein ist ----------
function ballSvg(gold) {
  const o = gold ? '#ffcf33' : '#6c5ce7', u = gold ? '#fff3b0' : '#ffe680', b = gold ? '#c99a00' : '#4b3cc4';
  return `<svg viewBox="0 0 50 50" width="100%" height="100%"><circle cx="25" cy="25" r="22" fill="${u}" stroke="${b}" stroke-width="3"/><path d="M3 25 a22 22 0 0 1 44 0 z" fill="${o}" stroke="${b}" stroke-width="3"/><rect x="3" y="22" width="44" height="6" fill="${b}"/>${stern(25, 25, 8, '#fff')}</svg>`;
}
function fangSpiel(b, danach, opt = {}) {
  const F = familie(b.key), E = ELEMENTE[F.element];
  const besonders = b.selten || b.mythisch;
  let baelle = besonders ? 4 : 3, gefangen = false, fliegt = false, laeuft = true;
  if (besonders) { konfetti(25); Ton.funkeln(); setTimeout(() => Ton.funkeln(), 400); }
  const titel = b.mythisch ? '🔮 Ein mythisches Lernmon erscheint!' : b.selten ? '✨ Ein seltenes Lernmon erscheint! ✨' : opt.zwischendurch ? 'Huch! Da hüpft ein Lernmon vorbei!' : 'Da raschelt etwas …';
  const wer = b.mythisch ? `Das mythische <b>${F.namen[0]}</b> 🔮 zeigt sich nur echten Profis!` : b.selten ? `Deine Glücksleiste ist voll! Das legendäre <b>${F.namen[0]}</b> ✨ ist da!` : `Ein <b>${F.namen[0]}</b> ${E.symbol} ist aufgetaucht!`;
  seite(`<div class="buehne${besonders ? ' selten-buehne' : ''}"><h1>${titel}</h1>
    <p id="ansage" style="font-size:18px">${wer}<br><span class="klein">Wisch den Ball nach oben oder tippe auf „Werfen“. Wer trifft, hat es gefangen!</span></p>
    <div class="fang-feld" id="feld"><div class="fang-ring" id="ring"></div><div class="fang-wesen" id="wesen">${zeichneWesen(b.key, 1)}</div><div class="fang-ball" id="ball">${ballSvg(besonders)}</div><div class="fang-text" id="ftext"></div></div>
    <div class="fang-baelle" id="baelle"></div>
    <div id="knoepfe"><button class="knopf breit" id="werfen" style="max-width:420px">${besonders ? '🟡 Goldball werfen!' : '🟣 Ball werfen!'}</button></div></div>`);
  Ton.sprechen(b.mythisch ? `Wow! Ein mythisches Lernmon! ${F.namen[0]}! Wisch den Ball nach oben!` : b.selten ? `Wow! Ein seltenes Lernmon! ${F.namen[0]}! Wisch den Goldball nach oben!` : `Ein ${F.namen[0]} ist aufgetaucht! Wisch den Ball nach oben!`);
  const feld = document.getElementById('feld'), wesen = document.getElementById('wesen'), ring = document.getElementById('ring'), ball = document.getElementById('ball'), ftext = document.getElementById('ftext');
  const zeigeBaelle = () => { document.getElementById('baelle').innerHTML = Array.from({ length: baelle }, () => `<span style="display:inline-block;width:30px;height:30px">${ballSvg(besonders)}</span>`).join(' ') || '–'; };
  zeigeBaelle();
  const W = () => feld.clientWidth, H = 300, KW = 120, KY = 34;
  // Leicht: langsam, lange Pausen
  const tempo = b.mythisch ? 1.3 : b.selten ? 1.2 : 0.9 + (S.klasse || 2) * 0.05;
  let t = 0, uhr = 0, last = performance.now(), kx = 0, ringS = 1;
  const ballStart = () => { ball.style.transition = 'none'; ball.style.opacity = '1'; ball.style.transform = 'none'; ball.style.left = (W() / 2 - 23) + 'px'; ball.style.top = (H - 62) + 'px'; };
  ballStart();
  const schleife = now => {
    if (!feld.isConnected || !laeuft) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    // Das Lernmon bleibt immer wieder kurz stehen und wird langsamer, solange der Ball fliegt
    uhr += dt;
    const pause = (uhr % 3.5) > 1.9;
    t += dt * (fliegt ? 0.15 : pause ? 0.03 : 1);
    const amp = Math.max(40, W() / 2 - KW / 2 - 10);
    kx = W() / 2 + amp * Math.sin(t * tempo) * (0.8 + 0.2 * Math.sin(t * 0.7));
    ringS = 0.55 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.3));
    wesen.style.left = (kx - KW / 2) + 'px';
    ring.style.left = (kx - 75) + 'px'; ring.style.top = (KY + KW / 2 - 75) + 'px';
    ring.style.transform = `scale(${ringS.toFixed(3)})`;
    ring.style.borderColor = ringS < 0.8 ? '#2ecc71' : ringS < 1.0 ? '#f5b301' : '#e74c3c';
    requestAnimationFrame(schleife);
  };
  requestAnimationFrame(schleife);
  const text = (tx, farbe = '#2d2a4a') => { ftext.textContent = tx; ftext.style.color = farbe; ftext.classList.remove('pop'); void ftext.offsetWidth; ftext.classList.add('pop'); };
  const fertigMachen = () => {
    const k = document.getElementById('knoepfe');
    k.innerHTML = '<button class="knopf breit" id="weiterF" style="max-width:420px">Weiter ➜</button>';
    if (gefangen) { const z = document.createElement('button'); z.className = 'knopf weiss breit'; z.style.cssText = 'max-width:420px;margin-top:10px'; z.textContent = '🤝 Als Partner nehmen'; z.onclick = () => { const raus = partnerSetzen(b.key); zeigeToast(F.namen[0] + ' ist jetzt dein Partner!' + (raus ? ` ${wesenName(raus)} wartet im Album.` : '')); laeuft = false; danach(); }; k.appendChild(z); }
    document.getElementById('weiterF').onclick = () => { laeuft = false; danach(); };
  };
  const werfen = zielX => {
    if (fliegt || gefangen || baelle <= 0) return;
    fliegt = true; Ton.still(); Ton.ton(500, 0, .35, 'sine', .1);
    const x0 = W() / 2, y0 = H - 62, zx = Math.max(25, Math.min(W() - 25, zielX)), zy = KY + KW / 2 - 23, dauer = 600, t0 = performance.now();
    const flug = now => {
      if (!feld.isConnected) return;
      const p = Math.min(1, (now - t0) / dauer);
      // Während des Flugs bewegt sich das Lernmon weiter
      ball.style.left = (x0 + (zx - x0) * p - 23) + 'px';
      ball.style.top = (y0 + (zy - y0) * p - Math.sin(p * Math.PI) * 70) + 'px';
      ball.style.transform = `scale(${1 - 0.35 * p}) rotate(${p * 720}deg)`;
      if (p < 1) return requestAnimationFrame(flug);
      treffer(zx);
    };
    fliegt = true; requestAnimationFrame(flug);
  };
  const treffer = zx => {
    const abstand = Math.abs(zx - kx);
    if (abstand > 85) {
      baelle--; zeigeBaelle(); Ton.falsch(); text('Daneben!', '#c0392b');
      ball.style.transition = 'top .5s, opacity .5s'; ball.style.top = (H + 20) + 'px'; ball.style.opacity = '0';
      setTimeout(() => { if (!feld.isConnected) return; ballStart(); fliegt = false; if (baelle <= 0) wegGelaufen(); }, 650);
      return;
    }
    // Treffer: Lernmon verschwindet im Ball, der Ball wackelt
    const bonus = ringS < 0.8 ? 0.3 : ringS < 1.0 ? 0.12 : 0;
    const chance = Math.min(0.92, (b.mythisch ? 0.32 : b.selten ? 0.4 : 0.55) + bonus);
    const klappt = true; // Wer trifft, hat das Lernmon gefangen
    text(bonus >= 0.3 ? 'Super Wurf!' : bonus > 0 ? 'Guter Wurf!' : 'Getroffen!', '#1f9d55');
    laeuft = false;
    wesen.style.transition = 'transform .35s, opacity .35s'; wesen.style.transform = 'scale(.1)'; wesen.style.opacity = '0'; ring.style.opacity = '0';
    ball.style.transition = 'top .4s'; ball.style.left = (kx - 23) + 'px'; ball.style.top = (H - 70) + 'px'; ball.style.transform = 'scale(1.1)';
    const wackler = 3;
    let w = 0;
    const wackeln = () => {
      if (!feld.isConnected) return;
      if (w < wackler) { w++; Ton.ruckeln(); ball.classList.remove('ruckeln'); void ball.offsetWidth; ball.classList.add('ruckeln'); setTimeout(wackeln, 750); return; }
      ball.classList.remove('ruckeln');
      if (klappt) {
        gefangen = true; S.wesen[b.key] = { xp: 0, seit: heute() }; const imTeam = insTeam(b.key); speichern();
        Ton.fanfare(); konfetti(b.selten || b.mythisch ? 60 : 30); ball.classList.add('funkeln');
        app.querySelector('h1').textContent = 'Gefangen! 🎉';
        document.getElementById('ansage').innerHTML = imTeam ? `Juhu! <b>${F.namen[0]}</b> ist jetzt in deinem Team! 🎒` : `Juhu! <b>${F.namen[0]}</b> ist jetzt in deinem Album! 📒<br><span class="klein">Dein Team ist voll (6). Im Album kannst du tauschen.</span>`;
        Ton.sprechen(`Juhu! ${F.namen[0]} ist jetzt in deinem Album!`);
        fertigMachen();
      } else {
        baelle--; zeigeBaelle(); Ton.falsch();
        text('Oh nein! Es ist wieder herausgesprungen!', '#c0392b');
        wesen.style.transform = 'scale(1)'; wesen.style.opacity = '1'; ring.style.opacity = '1';
        setTimeout(() => { if (!feld.isConnected) return; ballStart(); fliegt = false; if (baelle <= 0) wegGelaufen(); else { laeuft = true; last = performance.now(); requestAnimationFrame(schleife); } }, 600);
      }
    };
    setTimeout(wackeln, 500);
  };
  const wegGelaufen = () => {
    laeuft = false; wesen.style.transition = 'opacity .8s, transform .8s'; wesen.style.opacity = '0'; wesen.style.transform = 'translateX(200px)'; ring.style.opacity = '0'; ball.style.opacity = '0';
    document.getElementById('ansage').innerHTML = `${F.namen[0]} ist davongelaufen. Beim nächsten Mal klappt es bestimmt!`;
    Ton.sprechen(`${F.namen[0]} ist davongelaufen. Beim nächsten Mal klappt es bestimmt!`);
    fertigMachen();
  };
  // Der Knopf zielt automatisch auf das Lernmon
  document.getElementById('werfen').onclick = () => werfen(kx);
  // Wischen: vom Ball nach oben ziehen
  let start = null;
  feld.addEventListener('pointerdown', e => { if (fliegt || gefangen) return; const r = feld.getBoundingClientRect(); start = [e.clientX - r.left, e.clientY - r.top]; });
  feld.addEventListener('pointerup', e => {
    if (!start) return; const r = feld.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top;
    const dy = start[1] - y, dx = x - start[0]; start = null;
    // Beim Wischen hilft der Ball mit: er fliegt ein Stück zum Lernmon hin
    if (dy > 30) { const ziel = W() / 2 + dx * 2.2; werfen(ziel + (kx - ziel) * 0.6); }
  });
}

function zeigeEntwicklung(key, von, nach, danach) {
  const F = familie(key);
  const nv = stufenName(F, von), nn = stufenName(F, nach);
  seite(`<div class="buehne"><h1>${nach === 4 ? '💠 Mega-Entwicklung!' : `Nanu? ${nv} leuchtet!`}</h1>
    <div class="gross"><div id="wesen">${zeichneWesen(key, von, { glanz: hatGlanz(key) })}</div></div>
    <p style="font-size:22px" id="ansage">Was passiert da?</p>
    <button class="knopf breit versteckt" id="weiter" style="max-width:420px">Weiter ➜</button></div>`);
  Ton.sprechen(nach === 4 ? `Mega-Entwicklung! ${nv} leuchtet!` : `Nanu? ${nv} leuchtet!`);
  const w = document.getElementById('wesen');
  setTimeout(() => { w.classList.add('weiss-blitz'); Ton.entwicklung(); }, 800);
  setTimeout(() => { w.innerHTML = zeichneWesen(key, nach, { glanz: hatGlanz(key) }); }, 1700);
  setTimeout(() => {
    w.classList.remove('weiss-blitz'); konfetti(40);
    document.getElementById('ansage').innerHTML = `<b>${nv}</b> hat sich zu <b>${nn}</b> entwickelt! 🎉`;
    Ton.sprechen(`${nv} hat sich zu ${nn} entwickelt!`);
    const b = document.getElementById('weiter'); b.classList.remove('versteckt'); b.onclick = danach;
  }, 2700);
}

// Riesenform: der Partner wächst für ein paar Runden
function zeigeRiesenVerwandlung(danach) {
  const key = S.partner, i = wesenInfo(key), name = wesenName(key);
  seite(`<div class="buehne"><h1>⚡ Riesenkraft!</h1>
    <div class="gross"><div id="wesen" class="riesen-wachsen">${zeichneWesen(key, i.stufe, { glanz: hatGlanz(key) })}</div></div>
    <p style="font-size:22px" id="ansage">${esc(name)} spürt eine riesige Kraft …</p>
    <button class="knopf breit versteckt" id="weiter" style="max-width:420px">Los geht's ➜</button></div>`);
  Ton.sprechen(`Riesenkraft! ${name} wird riesig!`);
  const w = document.getElementById('wesen');
  setTimeout(() => { w.classList.add('weiss-blitz'); Ton.entwicklung(); }, 800);
  setTimeout(() => { w.innerHTML = zeichneWesen(key, i.stufe, { riesig: true, glanz: hatGlanz(key) }); w.classList.add('riesig'); }, 1700);
  setTimeout(() => {
    w.classList.remove('weiss-blitz'); konfetti(60); Ton.fanfare();
    document.getElementById('ansage').innerHTML = `<b>${esc(name)}</b> ist jetzt <b>RIESIG</b>! 🎉<br>In den nächsten <b>${RIESEN_RUNDEN} Runden</b> bringt <b>jede richtige Antwort ein Leckerli 🍬</b> – und bei „alles richtig“ gibt es ${RIESEN_EXTRA} extra!`;
    Ton.sprechen(`${name} ist jetzt riesig! In den nächsten ${RIESEN_RUNDEN} Runden bringt jede richtige Antwort ein Leckerli.`);
    const b = document.getElementById('weiter'); b.classList.remove('versteckt'); b.onclick = danach;
  }, 2700);
}

// ---------- Sammelkarten ----------
function zeigeNeueKarte(k, danach) {
  const R = SELTENHEIT[k.r];
  seite(`<div class="buehne"><h1>Eine neue Lernmon-Karte!</h1>
    <p id="kinfo">Tippe auf die Karte, um sie umzudrehen.</p>
    <button class="wende" id="wende"><div class="dreh">${karteRueckseite()}<div class="vorne">${karteHtml(k)}</div></div></button>
    <p id="kneu" style="font-size:20px;min-height:28px"></p>
    <button class="knopf breit versteckt" id="weiter" style="max-width:420px">Weiter ➜</button></div>`);
  Ton.sprechen('Eine neue Lernmon-Karte! Tippe drauf!');
  const w = document.getElementById('wende');
  w.onclick = () => {
    if (w.classList.contains('offen')) return;
    w.classList.add('offen'); Ton.klick();
    setTimeout(() => {
      const F = familie(k.f);
      if (k.r === 'glitzer' || k.r === 'legendaer') { Ton.fanfare(); konfetti(k.r === 'legendaer' ? 60 : 35); } else Ton.funkeln();
      document.getElementById('kinfo').innerHTML = `<b>${R.sym} ${{ normal: 'Normale Karte', selten: 'Seltene Karte', glitzer: 'Glitzer-Karte', legendaer: 'Legendäre Karte' }[k.r]}:</b> ${esc(F.namen[k.st - 1])} mit ${k.kp} KP`;
      document.getElementById('kneu').innerHTML = k.neu ? '✨ Neu in deiner Mappe!' : 'Die hast du schon – jetzt hast du sie mehrmals.';
      Ton.sprechen(k.r === 'legendaer' ? 'Wow! Eine legendäre Karte!' : k.r === 'glitzer' ? 'Super! Eine Glitzer-Karte, weil alles richtig war!' : k.r === 'selten' ? 'Eine seltene Karte!' : 'Eine Karte für deine Mappe!');
      const b = document.getElementById('weiter'); b.classList.remove('versteckt'); b.onclick = danach;
    }, 800);
  };
}
function zeigeMappe(filter = 'alle') {
  const anzahl = {};
  for (const k of S.karten) { const key = k.f + '|' + k.r; (anzahl[key] = anzahl[key] || []).push(k); }
  const verschieden = Object.keys(anzahl).length;
  let slots = '';
  for (const F of FAMILIEN) for (const r of SELTEN_REIHE) {
    if (filter !== 'alle' && filter !== r) continue;
    const l = anzahl[F.key + '|' + r], nr = kartenNummer(F.key, r);
    if (l) { const best = l.reduce((a, b) => b.kp > a.kp ? b : a); slots += `<button class="slot" data-k="${F.key}|${r}">${l.length > 1 ? `<span class="anzahl">×${l.length}</span>` : ''}${karteHtml(best)}</button>`; }
    else slots += `<div class="leer"><span>${SELTENHEIT[r].sym}<br>${String(nr).padStart(3, '0')}</span></div>`;
  }
  const filterKnopf = (k, t) => `<button data-filter="${k}" class="${filter === k ? 'an' : ''}">${t}</button>`;
  seite(kopfleiste(`🃏 Kartenmappe · ${verschieden} von ${KARTEN_GESAMT()}`, true) +
    `<p class="klein">Für jede fehlerfreie Runde mit einer neuen Übung gibt es eine Karte. Jede ${GLITZER_ZIEL}. bringt eine ★ Glitzerkarte, jede ${LEGENDAER_ZIEL}. eine 👑 Legendäre Karte! Mit wenigen Fehlern gibt es manchmal eine ● Normale Karte.</p>
    <div class="reiter">${filterKnopf('alle', 'Alle')}${filterKnopf('normal', '● Normal')}${filterKnopf('selten', '◆ Selten')}${filterKnopf('glitzer', '★ Glitzer')}${filterKnopf('legendaer', '👑 Legendär')}</div>
    <div class="mappe">${slots}</div>`);
  anZurueck(zeigeHome);
  app.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => zeigeMappe(b.dataset.filter));
  app.querySelectorAll('.slot').forEach(b => b.onclick = () => {
    const l = anzahl[b.dataset.k], best = l.reduce((a, c) => c.kp > a.kp ? c : a);
    const o = document.createElement('div'); o.className = 'gross-karte';
    o.innerHTML = `<div class="mitte">${karteHtml(best)}<div style="color:#fff;margin-top:12px;font-size:16px">${l.length}× in deiner Mappe · zuerst bekommen am ${new Date(l[0].d).toLocaleDateString('de-AT')}<br>Tippen zum Schließen</div></div>`;
    o.onclick = () => o.remove(); document.body.appendChild(o); Ton.funkeln();
  });
}

// ---------- Album ----------
function zeigeAlbum() {
  const n = Object.keys(S.wesen).length;
  seite(kopfleiste(`📒 Album · ${n} von ${FAMILIEN.length}`, true) + `<p class="klein">Tippe auf ein Lernmon: Partner wählen, füttern, Entwicklungen ansehen. Neue Lernmons fängst du nach guten Runden in allen Fächern, und die Arten wechseln sich ab. Seltene ✨ Lernmons gibt es, wenn die Glücksleiste voll ist.</p>
    <div class="album">${FAMILIEN.map(F => {
      const i = wesenInfo(F.key), E = ELEMENTE[F.element];
      const myth = MYTHEN.find(m => m.key === F.key); const tipp = myth ? `🔮 ${myth.text} (${Math.min(...myth.stand())}/${myth.stand()[1]})` : F.selten ? `✨ selten` : E.fach ? `${E.symbol} ${E.name}` : F.key === 'sternli' ? '🎲 Tagesmix' : '🎲 5 Tage Tagesmix';
      return i ? `<button class="platz" data-k="${F.key}"><span class="lv">Lv ${i.level}</span>${F.key === S.partner ? '<span class="stern-partner">🤝</span>' : S.team.includes(F.key) ? '<span class="stern-partner">🎒</span>' : ''}${zeichneWesen(F.key, i.stufe, { glanz: hatGlanz(F.key) })}${esc(wesenName(F.key))}<div class="fach-mini">${E.symbol}${hatGlanz(F.key) ? ' ✨' : ''}${i.stufe === 4 ? ' 💠' : ''}${S.spitznamen[F.key] ? ' ' + stufenName(F, i.stufe) : ''}</div></button>`
        : `<div class="platz unbekannt">${zeichneWesen(F.key, 1)}???<div class="fach-mini">${tipp}</div></div>`;
    }).join('')}</div>`);
  anZurueck(zeigeHome);
  app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => zeigeWesenDetail(b.dataset.k));
}
function zeigeWesenDetail(key) {
  const i = wesenInfo(key), F = i.F, E = ELEMENTE[F.element];
  seite(kopfleiste(esc(wesenName(key)), true) + `<div class="karte mitte">
    <div class="buehne"><div class="gross huepfen" id="gross">${zeichneWesen(key, i.stufe, { glanz: hatGlanz(key) })}</div></div>
    <div style="font-size:22px;font-weight:800">${esc(wesenName(key))} · Level ${i.level}</div>
    ${S.spitznamen[key] ? `<div class="klein">Art: ${stufenName(F, i.stufe)}</div>` : ''}
    <div class="zeile" style="justify-content:center;margin:8px 0" id="nameZeile"><button class="knopf weiss" id="nameGeben">✏️ ${S.spitznamen[key] ? 'Namen ändern' : 'Namen geben'}</button></div>
    <div class="klein">${E.symbol} ${E.name}${E.fach ? ' · Lieblingsfach ' + fachInfo(E.fach).name : ''}${hatGlanz(key) ? ' · ✨ Glanz-Farbe' : ''}</div>
    <div class="balken" style="margin:10px auto;max-width:360px"><div style="width:${Math.round(i.rest / i.noetig * 100)}%"></div></div>
    <div class="klein">${i.stufe < 3 ? `Entwickelt sich ab Level ${ENTWICKLUNG[i.stufe]}` : i.stufe === 4 ? 'Mega-Form 💠' : `Mega-Entwicklung ab Level ${MEGA_LEVEL} mit 💠 Megastein`}</div>
    <div class="zeile" style="justify-content:center;margin:14px 0;flex-wrap:wrap">
      ${key === S.partner ? '<span class="pille">🤝 Dein Partner</span>' : '<button class="knopf" id="partner">🤝 Als Partner nehmen</button>'}
      ${key === S.partner ? '' : S.team.includes(key) ? '<button class="knopf weiss" id="teamRaus">➖ Aus dem Team</button>' : `<button class="knopf weiss" id="teamRein">🎒 Ins Team (${S.team.length}/${TEAM_MAX})</button>`}
      <button class="knopf weiss" id="fuettern" ${S.leckerli ? '' : 'disabled'}>🍬 Füttern (+15 XP)</button>
    </div>
    <h3>Entwicklungen</h3>
    <div class="stufen">${[1, 2, 3, 4].map(s => `<div class="${s <= i.stufe ? '' : 'zu'}">${zeichneWesen(key, s, { glanz: hatGlanz(key) })}${s <= i.stufe ? stufenName(F, s) : '???'}<div class="klein">${s === 1 ? 'Start' : s === 4 ? `💠 Mega ab Level ${MEGA_LEVEL}` : 'ab Level ' + ENTWICKLUNG[s - 1]}</div></div>`).join('')}</div>
    ${i.stufe === 3 ? `<div class="karte" style="background:#e9f7ff;margin-top:10px">💠 <b>Mega-Entwicklung</b>: ab Level ${MEGA_LEVEL} mit einem Megastein. Du hast <b>${S.megaSteine || 0}</b> Megastein${(S.megaSteine || 0) === 1 ? '' : 'e'}. Einen Megastein gibt es für je ${MEGA_ZIEL} neue Übungen mit 3 Sternen (noch ${MEGA_ZIEL - ((S.neueDreier || 0) % MEGA_ZIEL)}).${i.level >= MEGA_LEVEL && (S.megaSteine || 0) > 0 ? '<div style="margin-top:8px"><button class="knopf" id="mega">💠 Mega-Entwicklung starten!</button></div>' : ''}</div>` : ''}
    <p class="klein">Partner bekommen nach jeder Runde XP. Gefangen am ${new Date(S.wesen[key].seit).toLocaleDateString('de-AT')}.</p></div>`);
  anZurueck(zeigeAlbum);
  const p = document.getElementById('partner');
  if (p) p.onclick = () => { const raus = partnerSetzen(key); zeigeToast(wesenName(key) + ' ist jetzt dein Partner!' + (raus ? ` ${wesenName(raus)} wartet im Album.` : '')); Ton.funkeln(); zeigeWesenDetail(key); };
  const tr = document.getElementById('teamRein'), tx = document.getElementById('teamRaus');
  if (tr) tr.onclick = () => { if (S.team.length >= TEAM_MAX) { zeigeToast('Dein Team ist voll (6). Nimm zuerst ein Lernmon heraus.'); Ton.falsch(); return; } S.team.push(key); speichern(); Ton.funkeln(); zeigeToast(wesenName(key) + ' ist jetzt in deinem Team! 🎒'); zeigeWesenDetail(key); };
  if (tx) tx.onclick = () => { S.team = S.team.filter(k => k !== key); speichern(); zeigeToast(wesenName(key) + ' wartet jetzt im Album.'); zeigeWesenDetail(key); };
  document.getElementById('fuettern').onclick = () => {
    if (!S.leckerli) return;
    S.leckerli--;
    const e = xpGeben(key, 15); speichern();
    Ton.funkeln();
    if (e.stufeNachher > e.stufeVorher) return zeigeEntwicklung(key, e.stufeVorher, e.stufeNachher, () => zeigeWesenDetail(key));
    zeigeToast(e.levelNachher > e.levelVorher ? `Level ${e.levelNachher}! 🎉` : 'Mampf! +15 XP');
    zeigeWesenDetail(key);
  };
  document.getElementById('gross').onclick = () => { Ton.funkeln(); };
  const megaKnopf = document.getElementById('mega');
  if (megaKnopf) megaKnopf.onclick = () => { if (!(S.megaSteine > 0)) return; S.megaSteine--; S.wesen[key].mega = true; speichern(); zeigeEntwicklung(key, 3, 4, () => zeigeWesenDetail(key)); };
  document.getElementById('nameGeben').onclick = () => {
    const z = document.getElementById('nameZeile');
    z.innerHTML = `<input id="nameFeld" maxlength="16" placeholder="${stufenName(F, i.stufe)}" style="font:inherit;font-size:22px;padding:10px;border-radius:12px;border:3px solid #a29bfe;width:220px"><button class="knopf gruen" id="nameOk">✓</button>`;
    const fld = document.getElementById('nameFeld'); fld.value = S.spitznamen[key] || ''; fld.focus();
    const ok = () => { const v = fld.value.trim().slice(0, 16); if (v) S.spitznamen[key] = v; else delete S.spitznamen[key]; speichern(); Ton.funkeln(); zeigeWesenDetail(key); };
    document.getElementById('nameOk').onclick = ok;
    fld.onkeydown = e => { if (e.key === 'Enter') ok(); };
  };
}

// ---------- Elternbereich ----------
// Elternschloss: eine Rechnung, die Kinder der Volksschule noch nicht im Kopf lösen
function elternSchloss() {
  const a = h.zz(12, 19), b = h.zz(6, 9);
  const o = document.createElement('div'); o.className = 'gross-karte';
  o.innerHTML = `<div class="karte mitte" style="max-width:380px;font-size:19px"><b>👪 Nur für Eltern</b><p>Wie viel ist ${a} · ${b}?</p><input id="schlossZahl" type="number" inputmode="numeric" style="font:inherit;font-size:24px;width:140px;padding:8px;border-radius:12px;border:3px solid #a29bfe;text-align:center"><div class="zeile" style="justify-content:center;margin-top:12px"><button class="knopf weiss" id="schlossNein">Abbrechen</button><button class="knopf" id="schlossJa">Öffnen</button></div></div>`;
  document.body.appendChild(o);
  const feld = o.querySelector('#schlossZahl'); feld.focus();
  const pruefen = () => { if (+feld.value === a * b) { o.remove(); zeigeEltern(); } else { feld.value = ''; feld.style.borderColor = '#e74c3c'; Ton.falsch(); } };
  o.querySelector('#schlossJa').onclick = pruefen;
  o.querySelector('#schlossNein').onclick = () => o.remove();
  feld.onkeydown = e => { if (e.key === 'Enter') pruefen(); };
}
let elternZeitraum = 7;
function uebungsName(u) {
  if (u === 'mix') return { titel: 'Tagesmix', thema: 'gemischt', symbol: '🎲' };
  const x = Inhalte.finde(u);
  return x ? { titel: x.uebung.titel, thema: x.thema.titel, symbol: fachInfo(x.fach).symbol } : { titel: u, thema: '', symbol: '•' };
}
function elternZusammenfassung() {
  const grenze = elternZeitraum ? Date.now() - elternZeitraum * 864e5 : 0;
  const v = S.verlauf.filter(x => new Date(x.d).getTime() >= grenze - 864e5 / 2);
  const tage = [...new Set(v.map(x => x.d))];
  const n = v.reduce((a, x) => a + x.n, 0), r = v.reduce((a, x) => a + x.r, 0), min = Math.round(v.reduce((a, x) => a + (x.sek || 0), 0) / 60);
  const pz = (a, b) => b ? Math.round(a / b * 100) + ' %' : '–';
  const datum = d => new Date(d).toLocaleDateString('de-AT', { weekday: 'short', day: 'numeric', month: 'numeric' });
  // je Fach
  const fachZeilen = FAECHER.map(f => { const w = v.filter(x => x.f === f.key); const geschafft = [1, 2, 3, 4].reduce((a, k) => a + Inhalte.themen(f.key, k).reduce((m, t) => m + t.uebungen.filter(u => (S.sterne[u.id] || 0) >= 2).length, 0), 0); return `<tr><td>${f.symbol} ${f.name}</td><td>${w.length}</td><td>${pz(w.reduce((a, x) => a + x.r, 0), w.reduce((a, x) => a + x.n, 0))}</td><td>${geschafft}</td></tr>`; }).join('');
  // Übungen mit Schwierigkeiten bzw. Erfolgen
  const jeUebung = {};
  for (const x of v) { if (x.u === 'mix') continue; const e = jeUebung[x.u] || (jeUebung[x.u] = { n: 0, r: 0, mal: 0 }); e.n += x.n; e.r += x.r; e.mal++; }
  const schwer = Object.entries(jeUebung).filter(([, e]) => e.n && e.r / e.n < 0.6).sort((a, b) => a[1].r / a[1].n - b[1].r / b[1].n).slice(0, 6);
  const gut = Object.entries(jeUebung).filter(([u]) => S.sterne[u] === 3).slice(0, 8);
  const tagebuch = tage.map(d => `<div class="tag"><b>${datum(d)}</b>${v.filter(x => x.d === d).map(x => { const u = uebungsName(x.u); return `<div class="tag-zeile"><span>${u.symbol} ${esc(u.titel)} <span class="klein">${esc(u.thema)}${x.k ? ' · ' + x.k + '. Kl.' : ''}</span></span><span>${x.r}/${x.n} richtig · ${x.b === false ? '<span class="klein">Wiederholung</span>' : sterneHtml(x.s || 0)} · ${Math.max(1, Math.round((x.sek || 0) / 60))} min</span></div>`; }).join('')}</div>`).join('');
  return `<div class="karte"><div class="zeile zw" style="flex-wrap:wrap"><h3 style="margin:0">📋 Zusammenfassung</h3>
      <div class="nicht-drucken"><select id="zeitraum"><option value="7" ${elternZeitraum === 7 ? 'selected' : ''}>letzte 7 Tage</option><option value="30" ${elternZeitraum === 30 ? 'selected' : ''}>letzte 30 Tage</option><option value="0" ${elternZeitraum === 0 ? 'selected' : ''}>alles</option></select> ${IM_RAHMEN ? '' : '<button class="knopf weiss" id="drucken">🖨️ Drucken</button>'}</div></div>
    <div class="kennzahlen"><div><b>${tage.length}</b><span>Lerntage</span></div><div><b>${v.length}</b><span>Runden</span></div><div><b>${min}</b><span>Minuten</span></div><div><b>${n}</b><span>Aufgaben</span></div><div><b>${pz(r, n)}</b><span>richtig</span></div></div>
    <p class="klein">Lernmons: ${Object.keys(S.wesen).length} von ${FAMILIEN.length} · Karten: ${new Set(S.karten.map(k => k.f + k.r)).size} von ${KARTEN_GESAMT()} · Klasse: ${S.klasse}</p></div>
  <div class="karte"><h3>Je Fach</h3><table class="tab"><tr><th>Fach</th><th>Runden</th><th>richtig</th><th>geschafft (≥ 2 ⭐)</th></tr>${fachZeilen}</table></div>
  <div class="karte"><h3>🧐 Hier braucht er noch Übung</h3>${schwer.length ? `<table class="tab">${schwer.map(([u, e]) => { const x = uebungsName(u); return `<tr><td>${x.symbol} ${esc(x.titel)} <span class="klein">${esc(x.thema)}</span></td><td style="color:#c0392b">${pz(e.r, e.n)} richtig</td><td>${e.mal}×</td></tr>`; }).join('')}</table><p class="klein">Die einzelnen falschen Antworten stehen unter „🧐 Schwierig“.</p>` : '<p class="klein">In diesem Zeitraum gab es keine Übung mit weniger als 60 % richtig. 👍</p>'}</div>
  <div class="karte"><h3>🌟 Das klappt schon gut</h3>${gut.length ? gut.map(([u]) => { const x = uebungsName(u); return `<div class="tag-zeile"><span>${x.symbol} ${esc(x.titel)} <span class="klein">${esc(x.thema)}</span></span><span>${sterneHtml(3)}</span></div>`; }).join('') : '<p class="klein">Noch keine fehlerfreie Übung in diesem Zeitraum.</p>'}</div>
  <div class="karte"><h3>📅 Tagebuch</h3>${tagebuch || '<p class="klein">In diesem Zeitraum wurde noch nicht geübt.</p>'}</div>`;
}
function zeigeEltern(reiter = 'zusammenfassung', klasse = S.klasse) {
  const tabs = [['zusammenfassung', '📋 Zusammenfassung'], ['fortschritt', '📊 Fortschritt'], ['schwierig', '🧐 Schwierig'], ['heft', '📒 Schreibheft'], ['einst', '⚙️ Einstellungen']];
  let inhalt = '';
  if (reiter === 'zusammenfassung') inhalt = elternZusammenfassung();
  if (reiter === 'fortschritt') inhalt = elternFortschritt(klasse);
  if (reiter === 'schwierig') inhalt = elternSchwierig();
  if (reiter === 'heft') inhalt = elternHeft();
  if (reiter === 'einst') inhalt = elternEinst();
  seite(`<div class="kopf nicht-drucken"><button class="rund-knopf" id="zurueck">←</button><div class="titel">Für Eltern</div></div>
    <div class="reiter nicht-drucken">${tabs.map(([k, t]) => `<button data-r="${k}" class="${k === reiter ? 'an' : ''}">${t}</button>`).join('')}</div>${inhalt}`);
  anZurueck(zeigeHome);
  app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => zeigeEltern(b.dataset.r, klasse));
  const ks = document.getElementById('elternKlasse'); if (ks) ks.onchange = () => zeigeEltern('fortschritt', +ks.value);
  const dr = document.getElementById('drucken'); if (dr) dr.onclick = () => window.print();
  const zr = document.getElementById('zeitraum'); if (zr) zr.onchange = () => { elternZeitraum = +zr.value; zeigeEltern('zusammenfassung'); };
  app.querySelectorAll('[data-lob]').forEach(b => b.onclick = () => {
    const e = S.schreibheft[+b.dataset.lob]; if (!e || e.gelobt) return;
    e.gelobt = true; S.leckerli += 2; S.neuesLob += 2; speichern(); zeigeToast('Gelobt! Beim nächsten Start gibt es 2 🍬.'); zeigeEltern('heft');
  });
  if (reiter === 'einst') einstVerdrahten();
}
function elternFortschritt(klasse) {
  const tage14 = new Set(), d0 = Date.now() - 14 * 864e5;
  let runden = 0, sek = 0;
  for (const v of S.verlauf) { if (new Date(v.d).getTime() >= d0) { tage14.add(v.d); runden++; sek += v.sek || 0; } }
  const stat = {};
  for (const v of S.verlauf) { const s = stat[v.u] || (stat[v.u] = { n: 0, r: 0, letzt: v.d }); s.n += v.n; s.r += v.r; }
  let html = `<div class="karte"><div class="zeile zw" style="flex-wrap:wrap"><div><b>Letzte 14 Tage:</b> an ${tage14.size} ${tage14.size === 1 ? 'Tag' : 'Tagen'} geübt, ${runden} ${runden === 1 ? 'Runde' : 'Runden'}, ca. ${Math.round(sek / 60)} Minuten.</div>
    <div class="nicht-drucken"><select id="elternKlasse">${[1, 2, 3, 4].map(k => `<option value="${k}" ${k === klasse ? 'selected' : ''}>${k}. Klasse</option>`).join('')}</select> ${IM_RAHMEN ? '' : '<button class="knopf weiss" id="drucken">🖨️ Drucken</button>'}</div></div>
    <div class="klein">Gesammelte Lernmons: ${Object.keys(S.wesen).length} von ${FAMILIEN.length}. Der Name des Kindes steht nirgends in der App.</div></div>`;
  for (const f of FAECHER) {
    const themen = Inhalte.themen(f.key, klasse);
    html += `<div class="karte"><h3>${f.symbol} ${f.name} · ${klasse}. Klasse</h3><table class="tab"><tr><th>Thema / Übung</th><th>Sterne</th><th>gespielt</th><th>richtig</th><th>zuletzt</th></tr>`;
    for (const t of themen) {
      html += `<tr><td colspan="5" style="background:#f6f4ff"><b>${t.symbol} ${esc(t.titel)}</b> <span class="klein">${esc(t.bereich)}</span></td></tr>`;
      for (const u of t.uebungen) {
        const s = stat[u.id];
        html += `<tr><td>${esc(u.titel)}</td><td>${S.sterne[u.id] !== undefined ? sterneHtml(S.sterne[u.id]) : '–'}</td><td>${S.gespielt[u.id] || 0}×</td><td>${s && s.n ? Math.round(s.r / s.n * 100) + ' %' : '–'}</td><td>${s ? new Date(s.letzt).toLocaleDateString('de-AT') : '–'}</td></tr>`;
      }
    }
    html += '</table></div>';
  }
  return html;
}
function elternSchwierig() {
  if (!S.fehler.length) return '<div class="karte">Noch keine Fehler gespeichert. 👍</div>';
  return `<div class="karte"><p class="klein">Die letzten Aufgaben, bei denen etwas nicht gestimmt hat (neueste oben). So siehst du, was noch geübt werden sollte.</p>
    <table class="tab"><tr><th>Datum</th><th>Übung</th><th>Aufgabe</th><th>Eingabe</th><th>Richtig</th></tr>${S.fehler.slice(0, 100).map(e =>
      `<tr><td>${new Date(e.d).toLocaleDateString('de-AT')}</td><td>${esc(e.t || e.u)}</td><td>${esc(e.f)}</td><td style="color:#c0392b">${esc(e.a)}</td><td style="color:#1f9d55">${esc(e.l)}</td></tr>`).join('')}</table></div>`;
}
function elternHeft() {
  if (!S.schreibheft.length) return '<div class="karte">Im Schreibheft ist noch nichts. Freie Schreibaufgaben findest du in Deutsch unter „Schreibwerkstatt“.</div>';
  return S.schreibheft.map((e, i) => `<div class="karte"><div class="klein">${new Date(e.d).toLocaleDateString('de-AT')} · ${esc(e.f)}</div>
    <div style="font-size:21px;margin:8px 0;white-space:pre-wrap;user-select:text">${esc(e.t)}</div>
    ${e.gelobt ? '<span class="pille">⭐ gelobt</span>' : `<button class="knopf gruen nicht-drucken" data-lob="${i}">⭐ Loben (+2 🍬)</button>`}</div>`).join('');
}
function elternEinst() {
  const stimmen = Ton.stimmen;
  return `<div class="karte">
    <div class="einst"><span>Klasse</span><select id="e-klasse">${[1, 2, 3, 4].map(k => `<option value="${k}" ${k === S.klasse ? 'selected' : ''}>${k}. Klasse</option>`).join('')}</select></div>
    <div class="einst"><span>Aufgaben pro Runde</span><select id="e-runde">${[5, 8, 10, 12].map(k => `<option ${k === S.einst.runde ? 'selected' : ''}>${k}</option>`).join('')}</select></div>
    <div class="einst"><span>Aufgaben automatisch vorlesen</span><select id="e-vorlesen"><option value="auto" ${S.einst.autoVorlesen === null ? 'selected' : ''}>automatisch (nur 1. Klasse)</option><option value="an" ${S.einst.autoVorlesen === true ? 'selected' : ''}>immer</option><option value="aus" ${S.einst.autoVorlesen === false ? 'selected' : ''}>nie (nur mit 🔊)</option></select></div>
    <div class="einst"><span>Stimme</span>${stimmen.length ? `<select id="e-stimme"><option value="">automatisch</option>${stimmen.map(v => `<option ${v.name === S.einst.stimme ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>` : '<span style="color:#c0392b">Keine deutsche Stimme gefunden – Vorlesen geht dann nicht.</span>'}</div>
    <div class="einst"><span>Englische Stimme</span>${Ton.stimmeEn() ? esc(Ton.stimmeEn().name) + ' ✓' : '<span style="color:#c0392b">fehlt – Englisch wird falsch ausgesprochen (Hinweis im Fach Englisch)</span>'} <button class="knopf weiss" id="e-test-en">🔊 Probe</button></div>
    <div class="einst"><span>Sprechtempo</span><span><input type="range" id="e-tempo" min="0.6" max="1.2" step="0.05" value="${S.einst.tempo}"> <button class="knopf weiss" id="e-test">🔊 Probe</button></span></div>
    <div class="einst"><span>Töne</span><select id="e-toene"><option value="1" ${S.einst.toene ? 'selected' : ''}>an</option><option value="0" ${S.einst.toene ? '' : 'selected'}>aus</option></select></div>
  </div>
  <div class="karte"><h3>Datensicherung</h3><p class="klein">Der Spielstand liegt nur in diesem Browser auf diesem Gerät. Mit einer Sicherungsdatei kannst du ihn aufheben oder auf ein anderes Gerät mitnehmen.</p>
    <div class="zeile" style="flex-wrap:wrap">${IM_RAHMEN ? '' : '<button class="knopf weiss" id="e-export">💾 Sicherung speichern</button>'}<button class="knopf weiss" id="e-import">📂 Sicherung laden</button><input type="file" id="e-datei" accept=".json,application/json" class="versteckt"></div></div>
  ${IM_RAHMEN ? '' : '<div class="karte" id="abgleichKarte"></div>'}
  <div class="karte"><h3>Neu anfangen</h3><button class="knopf weiss" id="e-reset" style="color:#c0392b">🗑️ Alles löschen</button></div>
  <div class="karte klein">Lernmon · Inhalte nach dem österreichischen Volksschul-Lehrplan 2023 · ${Inhalte.alleUebungen(S.klasse).length} Übungen in der ${S.klasse}. Klasse.</div>`;
}
// Sicherungsdatei einlesen (aus dem Elternbereich und vom Willkommens-Bildschirm)
function sicherungEinlesen(f) {
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (d.version !== 1 || !d.wesen) throw new Error();
      bestaetige('Den aktuellen Spielstand durch die Sicherung ersetzen?', () => { try { localStorage.setItem(SPEICHER, JSON.stringify(d)); } catch (x) { /* Speicher gesperrt */ } S = laden(); if (!localStorage.getItem(SPEICHER)) S = Object.assign(neuerStand(), d); teamPruefen(); entwicklungUebernehmen(); if (window.Abgleich) Abgleich.geaendert('lernmon.json'); einstUebernehmen(); zeigeToast('Sicherung geladen.'); if (S.klasse) zeigeHome(); else zeigeStart(); }, 'Ersetzen');
    } catch (x) { zeigeToast('Das ist keine Lernmon-Sicherung.'); }
  };
  r.readAsText(f);
}
function einstVerdrahten() {
  const $ = id => document.getElementById(id);
  $('e-klasse').onchange = e => { S.klasse = +e.target.value; speichern(); zeigeToast('Klasse geändert.'); };
  $('e-runde').onchange = e => { S.einst.runde = +e.target.value; speichern(); };
  $('e-vorlesen').onchange = e => { S.einst.autoVorlesen = { auto: null, an: true, aus: false }[e.target.value]; speichern(); };
  if ($('e-stimme')) $('e-stimme').onchange = e => { S.einst.stimme = e.target.value; speichern(); einstUebernehmen(); Ton.sprechen('Hallo! So klinge ich.'); };
  $('e-tempo').onchange = e => { S.einst.tempo = +e.target.value; speichern(); einstUebernehmen(); };
  $('e-test').onclick = () => Ton.sprechen('Hallo! Ich lese dir die Aufgaben vor.');
  $('e-test-en').onclick = () => Ton.sprechen('Hello! Welcome to Lernmon.', false, 'en');
  $('e-toene').onchange = e => { S.einst.toene = e.target.value === '1'; speichern(); einstUebernehmen(); };
  if ($('e-export')) $('e-export').onclick = () => {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `lernmon-sicherung-${heute()}.json`;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };
  if ($('abgleichKarte') && window.Abgleich) Abgleich.karte($('abgleichKarte'));
  $('e-import').onclick = () => $('e-datei').click();
  $('e-datei').onchange = e => sicherungEinlesen(e.target.files[0]);
  $('e-reset').onclick = () => {
    bestaetige('Wirklich ALLES löschen: Lernmons, Karten, Sterne, Schreibheft, Fortschritt?' + (window.Abgleich && Abgleich.an() ? ' Der Abgleich ist an – auch auf den anderen Geräten wird dann alles gelöscht.' : ''), () => bestaetige('Ganz sicher? Das kann man nicht rückgängig machen.', () => { S = neuerStand(); speichern(); einstUebernehmen(); zeigeStart(); }, 'Ja, alles löschen'), 'Löschen');
  };
}

// ---------- Start ----------
(function () {
  const p = pruefeInhalte();
  if (p.fehler.length) console.warn('Lernmon – Inhaltsfehler:', p.fehler);
  // Partner prüfen (falls Daten unvollständig)
  if (S.partner && !S.wesen[S.partner]) S.partner = Object.keys(S.wesen)[0] || null;
  teamPruefen();
  try { history.replaceState({ s: 0 }, ''); history.pushState({ s: 1 }, ''); } catch (e) { /* eingebettet */ }
  zeigeHome();
  // Abgleich zwischen Geräten (nur wenn im Elternbereich eingeschaltet)
  if (window.Abgleich && !IM_RAHMEN) Abgleich.start({
    app: 'Lernmon',
    link: 'https://deutsch-ueben.github.io/lernmon/',
    hinweis: t => zeigeToast(t),
    teile: [{ datei: 'lernmon.json', neuLaden: true,
      lesen: () => localStorage.getItem(SPEICHER),
      schreiben: s => localStorage.setItem(SPEICHER, s),
      leer: () => !localStorage.getItem(SPEICHER) || (!S.klasse && !Object.keys(S.wesen || {}).length) }],
  });
})();
