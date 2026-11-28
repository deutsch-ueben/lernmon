// Lernmon – Kern: Inhalte-Register, Hilfsfunktionen, Prüfung der Inhalte.
'use strict';

const FAECHER = [
  { key: 'mathe',   name: 'Mathematik',     kurz: 'Mathe',  symbol: '🔢', farbe: '#f5b301', element: 'blitz' },
  { key: 'deutsch', name: 'Deutsch',        kurz: 'Deutsch', symbol: '✏️', farbe: '#ef5a3c', element: 'feuer' },
  { key: 'lesen',   name: 'Lesen',          kurz: 'Lesen',  symbol: '📖', farbe: '#2d8ee6', element: 'wasser' },
  { key: 'sach',    name: 'Sachunterricht', kurz: 'Sachunterricht', symbol: '🌍', farbe: '#3fae4a', element: 'pflanze' },
  { key: 'englisch', name: 'Englisch',     kurz: 'Englisch', symbol: '💬', farbe: '#0fa3a3', element: 'wind' },
  { key: 'musik',   name: 'Musik',          kurz: 'Musik',  symbol: '🎵', farbe: '#e84393', element: 'klang' },
  { key: 'konz',    name: 'Konzentration',  kurz: 'Konzentration', symbol: '🧠', farbe: '#8e44ad', element: 'kristall' },
];

const Inhalte = {
  daten: {},           // daten[fach][klasse] = [themen]
  fach(key, nachKlasse) {
    this.daten[key] = this.daten[key] || {};
    for (const k of [1, 2, 3, 4]) {
      this.daten[key][k] = (this.daten[key][k] || []).concat(nachKlasse[k] || []);
    }
  },
  themen(fach, klasse) { return (this.daten[fach] && this.daten[fach][klasse]) || []; },
  alleUebungen(klasse) {
    const r = [];
    for (const f of FAECHER) for (const t of this.themen(f.key, klasse)) for (const u of t.uebungen) r.push({ fach: f.key, thema: t, uebung: u });
    return r;
  },
  finde(uebungId) {
    for (const f of FAECHER) for (const k of [1, 2, 3, 4]) for (const t of this.themen(f.key, k))
      for (const u of t.uebungen) if (u.id === uebungId) return { fach: f.key, klasse: k, thema: t, uebung: u };
    return null;
  },
};

// Hilfsbibliothek für Erzeuger
const h = {
  zz(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
  waehle(l) { return l[Math.floor(Math.random() * l.length)]; },
  mischen(l) { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  einige(l, n) { return h.mischen(l).slice(0, n); },
  // Ganze Zahl mit österreichischem Tausenderpunkt: 12345 -> "12 345"? In der VS üblich: Leerzeichen-Gruppen.
  zahl(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); },
  komma(x, stellen = 2) { return x.toFixed(stellen).replace('.', ','); },
  // Falsche Antworten in der Nähe der richtigen Zahl
  nahe(richtig, n = 3, streuung = 3, min = 0) {
    const s = new Set();
    let v = 0;
    while (s.size < n && v++ < 200) {
      const d = h.zz(-streuung, streuung);
      const x = richtig + d;
      if (d !== 0 && x >= min) s.add(x);
    }
    return [...s];
  },
};

// Formatprüfung (für test.html und zur Sicherheit beim Start)
function pruefeAufgabe(a, ort, fehler, inLesen = false) {
  const F = m => fehler.push(ort + ': ' + m);
  if (!a || typeof a !== 'object') return F('keine Aufgabe');
  const s = v => typeof v === 'string' && v.trim().length > 0;
  const typen = ['wahl', 'luecke', 'stimmt', 'eingabe', 'sortieren', 'zuordnen', 'paare', 'markieren', 'lesen', 'spuren', 'frei', 'uhrstellen', 'memory', 'schulte', 'merken', 'veraendert', 'finden', 'domino', 'reaktion', 'tafel', 'ausmalen', 'ankreuzen'];
  if (!typen.includes(a.typ)) return F('unbekannter typ ' + a.typ);
  if (a.typ !== 'lesen' && a.typ !== 'stimmt' && !s(a.frage)) F('frage fehlt');
  if (a.sprache && !['de', 'en'].includes(a.sprache)) F('sprache nur de oder en');
  if (a.blitz !== undefined && (a.typ !== 'wahl' || !s(a.blitz))) F('blitz nur bei wahl mit Wort');
  switch (a.typ) {
    case 'wahl':
    case 'luecke':
      if (!Array.isArray(a.optionen) || a.optionen.length < 2 || a.optionen.length > 6) F('optionen: 2–6 nötig');
      else {
        if (!a.optionen.map(String).includes(String(a.richtig))) F('richtig "' + a.richtig + '" nicht in optionen');
        if (new Set(a.optionen.map(String)).size !== a.optionen.length) F('optionen doppelt');
      }
      if (a.typ === 'luecke' && (!s(a.satz) || a.satz.split('__').length !== 2)) F('satz braucht genau ein __');
      break;
    case 'stimmt':
      if (!s(a.aussage)) F('aussage fehlt');
      if (typeof a.richtig !== 'boolean') F('richtig muss true/false sein');
      break;
    case 'eingabe': {
      const l = Array.isArray(a.loesung) ? a.loesung : [a.loesung];
      if (!l.length || !l.every(x => s(String(x)))) F('loesung fehlt');
      if (!['zahl', 'text'].includes(a.tastatur)) F('tastatur zahl/text fehlt');
      if (a.tastatur === 'zahl' && !l.every(x => /^[0-9.,\s -]+$/.test(String(x)))) F('zahl-Lösung enthält Buchstaben');
      break;
    }
    case 'sortieren':
      if (!Array.isArray(a.elemente) || a.elemente.length < 3 || a.elemente.length > 7) F('elemente: 3–7 nötig');
      else if (new Set(a.elemente).size !== a.elemente.length) F('elemente doppelt');
      break;
    case 'zuordnen':
      if (!Array.isArray(a.gruppen) || a.gruppen.length < 2 || a.gruppen.length > 4) F('gruppen: 2–4 nötig');
      if (!Array.isArray(a.elemente) || a.elemente.length < 3 || a.elemente.length > 8) F('elemente: 3–8 nötig');
      else for (const e of a.elemente) if (!Array.isArray(e) || !a.gruppen.includes(e[1])) F('element ' + JSON.stringify(e) + ' ohne gültige Gruppe');
      break;
    case 'paare':
      if (!Array.isArray(a.paare) || a.paare.length < 3 || a.paare.length > 6) F('paare: 3–6 nötig');
      else {
        const L = a.paare.map(p => p[0]), R = a.paare.map(p => p[1]);
        if (new Set(L).size !== L.length || new Set(R).size !== R.length) F('paare: linke oder rechte Seite doppelt');
      }
      break;
    case 'markieren': {
      if (!s(a.satz)) { F('satz fehlt'); break; }
      const w = a.satz.split(/\s+/).map(x => x.replace(/^[„"»«(]+|[.,!?;:"“»«)]+$/g, ''));
      if (!Array.isArray(a.richtig) || !a.richtig.length) F('richtig fehlt');
      else for (const r of a.richtig) if (!w.includes(r)) F('Wort "' + r + '" steht nicht im satz');
      break;
    }
    case 'lesen':
      if (inLesen) F('lesen in lesen');
      if (!s(a.titel) || !s(a.text)) F('titel/text fehlt');
      if (!Array.isArray(a.fragen) || a.fragen.length < 1 || a.fragen.length > 6) F('fragen: 1–6 nötig');
      else a.fragen.forEach((q, i) => pruefeAufgabe(q, ort + ' Frage ' + (i + 1), fehler, true));
      break;
    case 'spuren':
      if (!s(a.zeichen) || a.zeichen.length > 5) F('zeichen: 1–5 Zeichen');
      break;
    case 'frei':
      break;
    case 'memory':
      if (!Array.isArray(a.paare) || a.paare.length < 3 || a.paare.length > 10) F('memory: 3–10 paare');
      break;
    case 'schulte':
      if (!Array.isArray(a.zeichen) || a.zeichen.length < 4 || new Set(a.zeichen).size !== a.zeichen.length || !(a.spalten > 1)) F('schulte: zeichen/spalten');
      break;
    case 'merken':
      if (!Array.isArray(a.folge) || !Array.isArray(a.palette) || !a.folge.every(x => a.palette.includes(x))) F('merken: folge muss aus palette sein');
      break;
    case 'veraendert':
      if (!Array.isArray(a.bilder) || !(a.stelle >= 0 && a.stelle < a.bilder.length) || a.neu === a.bilder[a.stelle]) F('veraendert: bilder/stelle/neu');
      break;
    case 'ankreuzen':
      if (!Array.isArray(a.saetze) || a.saetze.length < 3 || a.saetze.length > 6 || !a.saetze.every(x => Array.isArray(x) && s(x[0]) && typeof x[1] === 'boolean') || !a.saetze.some(x => x[1])) F('ankreuzen: 3–6 saetze [text, true/false], mind. einer richtig');
      break;
    case 'tafel':
      if (!(a.spalten > 1) || !(a.anzahl > 3) || a.richtig === undefined) F('tafel: spalten/anzahl/richtig');
      break;
    case 'ausmalen':
      if (!Array.isArray(a.felder) || !Array.isArray(a.farben) || !a.felder.every(x => a.farben.some(c => String(c.e) === String(x.e)))) F('ausmalen: jedes Feld braucht eine Farbe');
      break;
    case 'reaktion':
      if (!Array.isArray(a.folge) || !a.folge.includes(a.ziel) || !['treffer', 'ausser'].includes(a.modus)) F('reaktion: folge/ziel/modus');
      break;
    case 'domino':
      if (!Array.isArray(a.kette) || a.kette.length < 3 || a.kette.length > 9) F('domino: kette 3–9');
      else if (new Set(a.kette.map(x => String(x.e))).size !== a.kette.length) F('domino: Ergebnisse müssen verschieden sein');
      break;
    case 'finden':
      if (!Array.isArray(a.raster) || !a.raster.includes(a.ziel) || !(a.spalten > 1)) F('finden: raster/ziel/spalten');
      break;
  }
}

function pruefeInhalte() {
  const fehler = [], ids = new Set(), zaehlung = {};
  for (const f of FAECHER) for (const k of [1, 2, 3, 4]) {
    const themen = Inhalte.themen(f.key, k);
    let nU = 0, nA = 0;
    for (const t of themen) {
      const o = `${f.key} ${k}. Kl. Thema ${t.id}`;
      if (!t.id || ids.has(t.id)) fehler.push(o + ': id fehlt/doppelt'); ids.add(t.id);
      if (!t.titel || !t.symbol || !t.bereich) fehler.push(o + ': titel/symbol/bereich fehlt');
      if (!Array.isArray(t.uebungen) || !t.uebungen.length) { fehler.push(o + ': keine uebungen'); continue; }
      for (const u of t.uebungen) {
        nU++;
        const ou = o + ' Übung ' + u.id;
        if (!u.id || ids.has(u.id)) fehler.push(ou + ': id fehlt/doppelt'); ids.add(u.id);
        if (!u.titel) fehler.push(ou + ': titel fehlt');
        if (typeof u.erzeuge === 'function') {
          for (let i = 0; i < 40; i++) {
            let a; try { a = u.erzeuge(h); } catch (e) { fehler.push(ou + ': Erzeuger-Fehler ' + e.message); break; }
            pruefeAufgabe(a, ou + ' (erzeugt)', fehler); nA++;
          }
        } else if (Array.isArray(u.aufgaben)) {
          const punkte = u.aufgaben.reduce((s, a) => s + (a && a.typ === 'lesen' ? (a.fragen || []).length : 1), 0);
          if (punkte < 8) fehler.push(ou + `: nur ${punkte} Aufgaben (mind. 8, besser 12+)`);
          u.aufgaben.forEach((a, i) => pruefeAufgabe(a, ou + ' Nr. ' + (i + 1), fehler));
          nA += u.aufgaben.length;
        } else fehler.push(ou + ': weder aufgaben noch erzeuge');
      }
    }
    zaehlung[f.key + ' ' + k] = { themen: themen.length, uebungen: nU, aufgaben: nA };
  }
  return { fehler, zaehlung };
}
