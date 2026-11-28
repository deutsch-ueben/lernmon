// Lernmon – Konzentration (alle Klassen; schwieriger je höher die Klasse). Alles wird zufällig erzeugt.
'use strict';
(function () {
  const TIERE = ['🐶', '🐱', '🐭', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🦆', '🦉', '🐴', '🦄', '🐝', '🐞', '🦋', '🐢', '🐍', '🐙', '🐟', '🐬', '🐳'];
  const DINGE = ['🍎', '🍌', '🍓', '🍒', '🍐', '🥕', '🌽', '🍕', '🎈', '⚽', '🚗', '🚲', '✈️', '🚀', '⭐', '🌙', '☀️', '🌈', '🔔', '🎁', '📚', '✏️', '🎸', '🥁', '🏠', '🌳', '🌻', '🍄', '❄️', '🔥'];
  const WORT_BILD = [['Hund', '🐶'], ['Katze', '🐱'], ['Maus', '🐭'], ['Apfel', '🍎'], ['Ball', '⚽'], ['Auto', '🚗'], ['Haus', '🏠'], ['Baum', '🌳'], ['Mond', '🌙'], ['Sonne', '☀️'], ['Fisch', '🐟'], ['Biene', '🐝'], ['Buch', '📚'], ['Rad', '🚲'], ['Eis', '🍦'], ['Kuh', '🐮'], ['Igel', '🦔'], ['Pilz', '🍄'], ['Stern', '⭐'], ['Torte', '🎂']];
  const SCHATTEN = ['🐘', '🦒', '🐇', '🦕', '🐈', '🦀', '🐌', '🦜', '🚁', '🎸', '🍐', '🦔', '🐢', '🦩', '🐿️', '🦌', '🚂', '⛵', '🌵', '🐓'];
  const FARBEN = [['rot', '#e53935'], ['blau', '#1e6fd9'], ['grün', '#2e9e46'], ['gelb', '#e6b800'], ['lila', '#8e44ad'], ['orange', '#f07b16']];
  const PAARE_ZEICHEN = [['b', 'd'], ['p', 'q'], ['6', '9'], ['M', 'N'], ['E', 'F'], ['ie', 'ei'], ['O', 'Q'], ['m', 'n'], ['u', 'n'], ['21', '12'], ['🐟', '🐠'], ['🙂', '🙃'], ['🌝', '🌚'], ['⬅️', '➡️'], ['🔼', '🔽']];

  // Schwierigkeit je Klasse
  const stufe = k => ({
    memoryPaare: [0, 6, 6, 8, 8][k],
    schulteSpalten: [0, 3, 4, 5, 5][k],
    merkLaenge: [0, 3, 4, 5, 6][k],
    merkZeit: [0, 1300, 1100, 950, 800][k],
    veraendertN: [0, 4, 6, 8, 9][k],
    veraendertZeit: [0, 6000, 5500, 5000, 4500][k],
    suchSpalten: [0, 4, 5, 6, 7][k], suchZeilen: [0, 4, 5, 6, 6][k], suchZiele: [0, 2, 3, 4, 5][k],
    ziffern: [0, 3, 4, 6, 7][k],
    wimmel: [0, 12, 16, 20, 24][k],
  });

  const SEITLICH = ['🦒', '🐌', '🦕', '🐊', '🐇', '🦘', '🐕', '🐎', '🦜', '🐿️', '🚂', '🚲', '✈️', '🦔', '🐓', '🦩', '🐈', '🦖'];
  const dreh = (e, t) => `<span style="display:inline-block;transform:${t};font-size:54px">${e}</span>`;
  function themenFuer(k) {
    const s = stufe(k), p = `k${k}-`;
    const memoryRechnen = () => {
      const r = [], schon = new Set();
      while (r.length < Math.min(s.memoryPaare, 6)) {
        let t, e;
        if (k === 1) { const a = h.zz(1, 5), b = h.zz(1, 5); t = `${a} + ${b}`; e = a + b; }
        else if (k === 2) { const a = h.zz(2, 10), b = h.zz(2, 5); t = `${a} · ${b}`; e = a * b; }
        else if (k === 3) { const a = h.zz(2, 9), b = h.zz(2, 9); t = `${a} · ${b}`; e = a * b; }
        else { const a = h.zz(2, 9), b = h.zz(2, 9); t = `${a * b} : ${a}`; e = b; }
        if (schon.has(e)) continue; schon.add(e); r.push([t, String(e)]);
      }
      return r;
    };
    return [
      { id: p + 'memory', titel: 'Memory', symbol: '🃏', bereich: 'Merkfähigkeit', uebungen: [
        { id: p + 'memory-bilder', titel: 'Bilder-Memory', erzeuge: () => ({ typ: 'memory', frage: 'Finde alle Paare! Merk dir, wo die Karten liegen.', paare: h.einige(TIERE.concat(DINGE), s.memoryPaare).map(e => [e, e]) }) },
        { id: p + 'memory-woerter', titel: 'Wort und Bild', erzeuge: () => ({ typ: 'memory', frage: 'Finde zu jedem Wort das passende Bild!', paare: h.einige(WORT_BILD, Math.min(s.memoryPaare, 6)) }) },
      ] },
      { id: p + 'jagen', titel: 'Zahlen jagen', symbol: '🎯', bereich: 'Aufmerksamkeit', uebungen: [
        { id: p + 'jagen-zahlen', titel: 'Zahlen der Reihe nach', erzeuge: () => { const n = s.schulteSpalten ** 2; return { typ: 'schulte', frage: `Tippe die Zahlen von 1 bis ${n} der Reihe nach an – so schnell du kannst!`, zeichen: Array.from({ length: n }, (_, i) => String(i + 1)), spalten: s.schulteSpalten }; } },
        { id: p + 'jagen-abc', titel: 'Buchstaben nach dem ABC', erzeuge: () => { const n = Math.min(s.schulteSpalten ** 2, 25); return { typ: 'schulte', frage: 'Tippe die Buchstaben nach dem ABC an!', zeichen: 'ABCDEFGHIJKLMNOPQRSTUVWXY'.slice(0, n).split(''), spalten: s.schulteSpalten }; } },
        ...(k >= 3 ? [{ id: p + 'jagen-rueckwaerts', titel: 'Rückwärts zählen', erzeuge: () => { const n = 16; return { typ: 'schulte', frage: `Tippe die Zahlen von ${n} bis 1 rückwärts an!`, zeichen: Array.from({ length: n }, (_, i) => String(n - i)), spalten: 4 }; } }] : []),
      ] },
      { id: p + 'merken', titel: 'Gut gemerkt!', symbol: '🧠', bereich: 'Merkfähigkeit', uebungen: [
        { id: p + 'merken-bilder', titel: 'Reihenfolge merken', erzeuge: () => { const pal = h.einige(TIERE, 6); const folge = Array.from({ length: s.merkLaenge }, () => h.waehle(pal)); return { typ: 'merken', frage: 'Pass gut auf! Merk dir die Reihenfolge der Tiere.', folge, palette: pal, zeit: s.merkZeit }; } },
        { id: p + 'merken-zahlen', titel: 'Zahlen merken', erzeuge: () => { const pal = ['1', '2', '3', '4', '5', '6', '7', '8', '9']; const folge = Array.from({ length: s.merkLaenge }, () => h.waehle(pal)); return { typ: 'merken', frage: 'Merk dir die Zahlen in der richtigen Reihenfolge!', folge, palette: pal, zeit: s.merkZeit }; } },
        ...(k >= 2 ? [{ id: p + 'merken-rueckwaerts', titel: 'Rückwärts merken', erzeuge: () => { const pal = h.einige(DINGE, 6); const folge = h.einige(pal, Math.max(3, s.merkLaenge - 1)); return { typ: 'merken', frage: 'Merk dir die Bilder! Danach tippst du sie RÜCKWÄRTS an.', folge, palette: pal, zeit: s.merkZeit, rueckwaerts: true }; } }] : []),
        { id: p + 'veraendert', titel: 'Was hat sich verändert?', erzeuge: () => { const bilder = h.einige(TIERE.concat(DINGE), s.veraendertN); const neu = h.waehle(TIERE.concat(DINGE).filter(x => !bilder.includes(x))); return { typ: 'veraendert', frage: 'Schau dir die Bilder genau an. Gleich verändert sich eines!', bilder, stelle: h.zz(0, bilder.length - 1), neu, zeit: s.veraendertZeit, spalten: s.veraendertN <= 4 ? 2 : 3 }; } },
      ] },
      { id: p + 'hinschauen', titel: 'Genau hinschauen', symbol: '🔍', bereich: 'Wahrnehmung', uebungen: [
        { id: p + 'suchbild', titel: 'Suchbild', erzeuge: () => { const [ziel, anders] = h.mischen(h.waehle(PAARE_ZEICHEN.slice(0, k <= 2 ? 15 : 10))); const n = s.suchSpalten * s.suchZeilen; const raster = Array(n).fill(anders); h.einige([...Array(n).keys()], s.suchZiele).forEach(i => { raster[i] = ziel; }); return { typ: 'finden', frage: `Finde alle „${ziel}“!`, vorlesen: `Finde alle Felder mit dem Zeichen, das oben steht.`, raster, ziel, spalten: s.suchSpalten }; } },
        { id: p + 'schatten', titel: 'Welcher Schatten passt?', erzeuge: () => { const opt = h.einige(SCHATTEN, k <= 1 ? 3 : 4); const r = opt[0]; return { typ: 'wahl', frage: 'Welcher Schatten gehört zu diesem Bild?', bild: r, optionen: opt.map(o => `<span style="filter:brightness(0);font-size:52px">${o}</span>`), richtig: `<span style="filter:brightness(0);font-size:52px">${r}</span>` }; } },
        { id: p + 'spiegelbild', titel: 'Spiegelbild', erzeuge: () => { const e = h.waehle(SEITLICH); const r = dreh(e, 'scaleX(-1)'); return { typ: 'wahl', frage: 'So sieht das Bild aus. Wie sieht es im Spiegel aus?', bild: dreh(e, 'none').replace('54px', '84px'), optionen: [r, dreh(e, 'scaleY(-1)'), dreh(e, 'rotate(90deg)'), dreh(e, 'rotate(-90deg)')], richtig: r, hilfe: 'Im Spiegel ist links und rechts vertauscht, oben bleibt oben.' }; } },
        { id: p + 'zaehlen', titel: 'Wie viele sind es?', erzeuge: () => { const ziel = h.waehle(DINGE.slice(0, 12)); const andere = h.einige(DINGE.filter(d => d !== ziel), 3); const n = h.zz(3, Math.min(9, s.wimmel - 4)); const feld = h.mischen(Array(n).fill(ziel).concat(Array.from({ length: s.wimmel - n }, () => h.waehle(andere)))); return { typ: 'eingabe', tastatur: 'zahl', frage: `Wie viele ${ziel} siehst du?`, loesung: String(n), bild: `<div style="font-size:34px;line-height:1.35;max-width:360px;margin:0 auto;word-break:break-all">${feld.join(' ')}</div>` }; } },
      ] },
      { id: p + 'reaktion', titel: 'Schnell reagieren', symbol: '⚡', bereich: 'Aufmerksamkeit', uebungen: [
        { id: p + 'reaktion-treffer', titel: 'Fang das Tier!', erzeuge: () => { const [ziel, ...andere] = h.einige(TIERE, 4); const n = 10 + k * 2, t = 2 + k; const folge = h.mischen(Array(t).fill(ziel).concat(Array.from({ length: n - t }, () => h.waehle(andere)))); return { typ: 'reaktion', frage: `Tippe auf das große Feld, sobald ${ziel} kommt!`, vorlesen: 'Tippe auf das Feld, sobald das Tier von oben kommt!', folge, ziel, modus: 'treffer', zeit: [0, 1500, 1300, 1100, 950][k] }; } },
        ...(k >= 2 ? [{ id: p + 'reaktion-ausser', titel: 'Bloß nicht tippen!', erzeuge: () => { const [ziel, ...andere] = h.einige(DINGE, 4); const n = 10 + k * 2, t = 2 + Math.floor(k / 2); const folge = h.mischen(Array(t).fill(ziel).concat(Array.from({ length: n - t }, () => h.waehle(andere)))); return { typ: 'reaktion', frage: `Tippe bei jedem Bild – aber NICHT bei ${ziel}!`, vorlesen: 'Tippe bei jedem Bild, aber nicht beim Bild von oben!', folge, ziel, modus: 'ausser', zeit: [0, 1500, 1400, 1200, 1000][k] }; } }] : []),
        { id: p + 'pfeile', titel: 'Pfeile-Trick', erzeuge: () => { const m = h.waehle(['⬅️', '➡️']), rand = Math.random() < .6 ? (m === '⬅️' ? '➡️' : '⬅️') : m; const n = k <= 2 ? 2 : 3; const reihe = Array(n).fill(rand).concat(m, Array(n).fill(rand)); return { typ: 'wahl', frage: 'In welche Richtung zeigt der Pfeil in der MITTE?', bild: `<div style="font-size:48px;letter-spacing:4px">${reihe.join('')}</div>`, optionen: ['⬅️ nach links', '➡️ nach rechts'], fest: true, richtig: m === '⬅️' ? '⬅️ nach links' : '➡️ nach rechts', hilfe: 'Schau nur auf den mittleren Pfeil und lass dich von den anderen nicht ablenken.' }; } },
      ] },
      { id: p + 'trick', titel: 'Knifflig!', symbol: '🎨', bereich: 'Aufmerksamkeit', uebungen: [
        { id: p + 'farbwoerter', titel: 'Farben-Trick', erzeuge: () => { const [wort] = h.waehle(FARBEN); let farbe = h.waehle(FARBEN); if (Math.random() < .75) while (farbe[0] === wort[0]) farbe = h.waehle(FARBEN); const opt = h.einige(FARBEN.filter(f => f[0] !== farbe[0]), 3).map(f => f[0]).concat(farbe[0]); return { typ: 'wahl', frage: 'In welcher FARBE ist das Wort geschrieben? (Nicht lesen – schauen!)', bild: `<div style="font-size:64px;font-weight:900;color:${farbe[1]};letter-spacing:2px">${wort[0].toUpperCase()}</div>`, optionen: opt, richtig: farbe[0], hilfe: 'Schau nur auf die Farbe der Buchstaben, nicht darauf, was das Wort heißt.' }; } },
        { id: p + 'gleich', titel: 'Gleich oder verschieden?', erzeuge: () => { const l = s.ziffern; const a = Array.from({ length: l }, () => h.zz(0, 9)).join(''); let b = a; const gleich = Math.random() < .5; if (!gleich) { const i = h.zz(0, l - 1); if (Math.random() < .5 && i < l - 1 && a[i] !== a[i + 1]) b = a.slice(0, i) + a[i + 1] + a[i] + a.slice(i + 2); else b = a.slice(0, i) + String((+a[i] + h.zz(1, 8)) % 10) + a.slice(i + 1); } return { typ: 'stimmt', frage: 'Vergleiche genau Ziffer für Ziffer!', bild: `<div style="font-size:40px;font-family:monospace;letter-spacing:6px">${a}<br>${b}</div>`, aussage: 'Die beiden Zahlen sind gleich.', richtig: a === b }; } },
        { id: p + 'anders', titel: 'Was passt nicht?', erzeuge: () => { const gruppen = [TIERE.slice(0, 20), ['🍎', '🍌', '🍓', '🍒', '🍐', '🍇', '🍉', '🍑'], ['🚗', '🚲', '✈️', '🚀', '🚂', '🚌', '⛵', '🚁'], ['⚽', '🏀', '🎾', '🏐', '🏈', '⚾'], ['🌳', '🌻', '🌵', '🌷', '🍄', '🌲']]; const [g1, g2] = h.einige(gruppen, 2); const gleich = h.einige(g1, 3), fremd = h.waehle(g2.filter(x => !g1.includes(x))); return { typ: 'wahl', frage: 'Was passt nicht dazu?', optionen: gleich.concat(fremd), richtig: fremd }; } },
      ] },
    ];
  }

  Inhalte.fach('konz', { 1: themenFuer(1), 2: themenFuer(2), 3: themenFuer(3), 4: themenFuer(4) });
})();
