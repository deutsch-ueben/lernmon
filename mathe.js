// Lernmon – Mathematik 1.–4. Klasse (Lehrplan VS 2023). Fast alles wird zufällig erzeugt.
'use strict';
(function () {
  const Z = h.zahl;
  // Hilfen
  const ein = (frage, loesung, extra = {}) => Object.assign({ typ: 'eingabe', tastatur: 'zahl', frage, loesung: String(loesung) }, extra);
  const rechnung = (term, loesung, extra = {}) => ein(extra.frage || 'Rechne!', loesung, Object.assign({ vor: term + ' =' }, extra));
  const zwahl = (frage, richtig, falsche, extra = {}) => {
    const opt = [String(richtig)];
    for (const f of falsche) if (!opt.includes(String(f)) && opt.length < 4) opt.push(String(f));
    return Object.assign({ typ: 'wahl', frage, optionen: opt, richtig: String(richtig) }, extra);
  };
  const nahe = (r, s = 3, min = 0) => h.nahe(r, 3, s, min);
  const EMO = ['🍎', '🍓', '⭐', '🐞', '🐟', '🌸', '🍪', '⚽', '🎈', '🐥'];
  const reiheBild = (n, e) => `<div style="font-size:40px;line-height:1.3">${(e + ' ').repeat(n)}</div>`;
  const uhrText = (s, m) => `${s}:${String(m).padStart(2, '0')} Uhr`;
  const worteUhr = (s, m) => {
    const n = s % 12 + 1;
    return m === 0 ? `${s} Uhr` : m === 15 ? `viertel ${n}` : m === 30 ? `halb ${n}` : `dreiviertel ${n}`;
  };
  const einh = ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
  const zehnr = ['zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  const zehner = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  function bis999(n, amEnde) {
    const hu = Math.floor(n / 100), r = n % 100;
    let s = hu ? (hu === 1 ? 'ein' : einh[hu]) + 'hundert' : '';
    if (r === 0) return s;
    if (r < 10) return s + (r === 1 ? (amEnde ? 'eins' : 'ein') : einh[r]);
    if (r < 20) return s + zehnr[r - 10];
    const e = r % 10;
    return s + (e ? (e === 1 ? 'ein' : einh[e]) + 'und' : '') + zehner[Math.floor(r / 10)];
  }
  const zahlwort = n => n === 0 ? 'null' : (Math.floor(n / 1000) ? bis999(Math.floor(n / 1000), false) + 'tausend' : '') + bis999(n % 1000, true);
  const sachEmo = ['🍎', '🍐', '🥕', '🍪', '🖍️', '🎈', '🧁', '🥨'];
  const sachName = { '🍎': 'Äpfel', '🍐': 'Birnen', '🥕': 'Karotten', '🍪': 'Kekse', '🖍️': 'Stifte', '🎈': 'Luftballons', '🧁': 'Muffins', '🥨': 'Brezeln' };
  const kinder = ['Lena', 'Tim', 'Ali', 'Mia', 'Jonas', 'Emma', 'Noah', 'Sara'];
  const monster = ['Glutti', 'Tropfi', 'Knospi', 'Zappel', 'Ziffi', 'Moosi', 'Blubbs'];

  // ---------- 1. Klasse ----------
  const k1 = [
    { id: 'm1-zahlen10', titel: 'Zahlen bis 10', symbol: '🔟', bereich: 'Zahlen und Daten', uebungen: [
      { id: 'm1-wieviele10', titel: 'Wie viele sind es?', erzeuge: () => { const n = h.zz(1, 10), e = h.waehle(EMO); return zwahl('Wie viele sind es?', n, nahe(n, 2, 1), { bild: reiheBild(n, e) }); } },
      { id: 'm1-zehnerfeld', titel: 'Plättchen zählen', erzeuge: () => { const n = h.zz(1, 10); return ein('Wie viele Plättchen siehst du?', n, { bild: Bild.punkte(n) }); } },
      { id: 'm1-vergleichen10', titel: 'Größer, kleiner, gleich', erzeuge: () => { const a = h.zz(0, 10), b = Math.random() < .2 ? a : h.zz(0, 10); return { typ: 'luecke', frage: 'Welches Zeichen passt?', satz: `${a} __ ${b}`, optionen: ['<', '>', '='], fest: true, richtig: a < b ? '<' : a > b ? '>' : '=', hilfe: 'Das Krokodil-Maul ist immer bei der größeren Zahl offen: 3 < 5.' }; } },
      { id: 'm1-ordnen10', titel: 'Zahlen ordnen', erzeuge: () => { const z = h.einige([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5).sort((a, b) => a - b); return { typ: 'sortieren', frage: 'Tippe die Zahlen der Reihe nach an – von klein nach groß.', elemente: z.map(String) }; } },
    ] },
    { id: 'm1-zahlen20', titel: 'Zahlen bis 20', symbol: '🔢', bereich: 'Zahlen und Daten', uebungen: [
      { id: 'm1-zwanzigerfeld', titel: 'Wie viele Plättchen?', erzeuge: () => { const n = h.zz(8, 20); return ein('Wie viele Plättchen sind es?', n, { bild: Bild.punkte(n, { zwanzig: true }), hilfe: 'Zähle zuerst die vollen Zehner: eine volle Reihe oben sind 10.' }); } },
      { id: 'm1-nachbarn20', titel: 'Nachbarzahlen', erzeuge: () => { const n = h.zz(1, 19), vor = Math.random() < .5; return ein(vor ? `Welche Zahl kommt vor ${n}?` : `Welche Zahl kommt nach ${n}?`, vor ? n - 1 : n + 1); } },
      { id: 'm1-strahl20', titel: 'Zahlenstrahl', erzeuge: () => { const n = h.zz(1, 19); return zwahl('Welche Zahl zeigt der rote Pfeil?', n, nahe(n, 2, 0), { bild: Bild.zahlenstrahl(0, 20, 1, 5, n) }); } },
      { id: 'm1-vergleichen20', titel: 'Größer oder kleiner?', erzeuge: () => { const a = h.zz(0, 20), b = Math.random() < .15 ? a : h.zz(0, 20); return { typ: 'luecke', frage: 'Welches Zeichen passt?', satz: `${a} __ ${b}`, optionen: ['<', '>', '='], fest: true, richtig: a < b ? '<' : a > b ? '>' : '=' }; } },
    ] },
    { id: 'm1-zerlegen', titel: 'Zahlen zerlegen', symbol: '🏠', bereich: 'Operationen', uebungen: [
      { id: 'm1-zahlenhaus', titel: 'Zahlenhaus', erzeuge: () => { const n = h.zz(3, 10), a = h.zz(0, n); return ein(`Im Zahlenhaus wohnt die ${n}. Was fehlt?`, n - a, { vor: `${n} = ${a} +` }); } },
      { id: 'm1-zehnerfreunde', titel: 'Zehnerfreunde', erzeuge: () => { const l = h.einige([0, 1, 2, 3, 4, 5], 4); return { typ: 'paare', frage: 'Welche Zahlen ergeben zusammen 10? Verbinde!', paare: l.map(x => [String(x), String(10 - x)]) }; } },
      { id: 'm1-ergaenzen10', titel: 'Ergänze auf 10', erzeuge: () => { const a = h.zz(1, 9); return ein('Wie viel fehlt auf 10?', 10 - a, { vor: `${a} +`, nach: '= 10', bild: Bild.punkte(a) }); } },
    ] },
    { id: 'm1-plusminus10', titel: 'Plus und Minus bis 10', symbol: '➕', bereich: 'Operationen', uebungen: [
      { id: 'm1-bildrechnen', titel: 'Rechnen mit Bildern', erzeuge: () => { const e = h.waehle(EMO), a = h.zz(1, 5), b = h.zz(1, 5); return zwahl('Wie viele sind es zusammen?', a + b, nahe(a + b, 2, 1), { bild: `<div style="font-size:38px">${(e + ' ').repeat(a)} <b style="color:#6c5ce7">+</b> ${(e + ' ').repeat(b)}</div>` }); } },
      { id: 'm1-plus10', titel: 'Plus bis 10', erzeuge: () => { const a = h.zz(0, 9), b = h.zz(0, 10 - a); return rechnung(`${a} + ${b}`, a + b); } },
      { id: 'm1-minus10', titel: 'Minus bis 10', erzeuge: () => { const a = h.zz(1, 10), b = h.zz(0, a); return rechnung(`${a} − ${b}`, a - b); } },
      { id: 'm1-weg', titel: 'Weg ist weg', erzeuge: () => { const e = h.waehle(['🎈', '🍪', '🐟', '🍓']), a = h.zz(3, 9), b = h.zz(1, a - 1); return zwahl(`Es sind ${a}. ${b} sind weg. Wie viele bleiben übrig?`, a - b, nahe(a - b, 2, 0), { bild: `<div style="font-size:38px">${(e + ' ').repeat(a - b)}<span style="opacity:.25">${(e + ' ').repeat(b)}</span></div>` }); } },
    ] },
    { id: 'm1-rechnen20', titel: 'Rechnen bis 20', symbol: '🧮', bereich: 'Operationen', uebungen: [
      { id: 'm1-ohne-uebergang', titel: 'Ohne Zehnerübergang', erzeuge: () => { if (Math.random() < .5) { const e = h.zz(0, 8), b = h.zz(1, 9 - e); return rechnung(`${10 + e} + ${b}`, 10 + e + b); } const e = h.zz(1, 9), b = h.zz(1, e); return rechnung(`${10 + e} − ${b}`, 10 + e - b); } },
      { id: 'm1-mit-uebergang', titel: 'Über den Zehner', erzeuge: () => { if (Math.random() < .5) { const a = h.zz(3, 9), b = h.zz(11 - a, 9); return rechnung(`${a} + ${b}`, a + b, { hilfe: `Zuerst bis 10 auffüllen: ${a} + ${10 - a} = 10, dann noch ${b - (10 - a)} dazu.` }); } const a = h.zz(11, 18), b = h.zz(a - 9, 9); return rechnung(`${a} − ${b}`, a - b, { hilfe: `Zuerst bis 10 zurück: ${a} − ${a - 10} = 10, dann noch ${b - (a - 10)} weg.` }); } },
      { id: 'm1-verdoppeln', titel: 'Verdoppeln und Halbieren', erzeuge: () => { if (Math.random() < .5) { const a = h.zz(1, 10); return ein(`Verdopple ${a}!`, 2 * a, { vor: `${a} + ${a} =` }); } const a = 2 * h.zz(1, 10); return ein(`Die Hälfte von ${a} ist …`, a / 2); } },
      { id: 'm1-rechengeschichte', titel: 'Rechengeschichten', erzeuge: () => { const k = h.waehle(kinder), e = h.waehle(sachEmo), a = h.zz(2, 10), b = h.zz(1, 9); const plus = Math.random() < .5 || b >= a; return plus ? ein(`${k} hat ${a} ${sachName[e]}. ${k} bekommt noch ${b} dazu. Wie viele ${sachName[e]} hat ${k} jetzt?`, a + b, { bild: e }) : ein(`${k} hat ${a} ${sachName[e]}. ${k} verschenkt ${b}. Wie viele ${sachName[e]} hat ${k} noch?`, a - b, { bild: e }); } },
    ] },
    { id: 'm1-geld', titel: 'Geld bis 20 €', symbol: '💶', bereich: 'Größen', uebungen: [
      { id: 'm1-geld-zaehlen', titel: 'Wie viel Geld?', erzeuge: () => { const l = []; let s = 0; const n = h.zz(2, 4); for (let i = 0; i < n; i++) { const w = h.waehle([100, 200, 500, 1000].filter(x => s + x <= 2000)); if (!w) break; l.push(w); s += w; } l.sort((a, b) => b - a); return ein('Wie viel Geld ist das?', s / 100, { nach: '€', bild: Bild.geld(l) }); } },
      { id: 'm1-geld-mehr', titel: 'Wo ist mehr Geld?', erzeuge: () => { const a = [h.waehle([100, 200, 500]), h.waehle([100, 200])], b = [h.waehle([200, 500, 1000])]; const sa = a[0] + a[1], sb = b[0]; if (sa === sb) b[0] = 1000; return Object.assign(zwahl('Wo ist mehr Geld?', (sa > b[0] ? 'A' : 'B'), []), { optionen: ['A', 'B'], bild: `<div>A: ${Bild.geld(a)}</div><div>B: ${Bild.geld(b)}</div>`, fest: true }); } },
    ] },
    { id: 'm1-uhr', titel: 'Uhr: volle Stunden', symbol: '🕐', bereich: 'Größen', uebungen: [
      { id: 'm1-uhr-lesen', titel: 'Wie spät ist es?', erzeuge: () => { const s = h.zz(1, 12); return zwahl('Wie spät ist es?', `${s} Uhr`, h.einige([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(x => x !== s), 3).map(x => `${x} Uhr`), { bild: Bild.uhr(s, 0) }); } },
      { id: 'm1-uhr-stellen', titel: 'Stell die Uhr!', erzeuge: () => { const s = h.zz(1, 12); return { typ: 'uhrstellen', frage: `Stell die Uhr auf ${s} Uhr!`, std: s, min: 0, schritt: 30, hilfe: 'Der große Zeiger zeigt bei vollen Stunden immer auf die 12.' }; } },
    ] },
    { id: 'm1-formen', titel: 'Formen und Lage', symbol: '🔺', bereich: 'Ebene und Raum', uebungen: [
      { id: 'm1-formen-name', titel: 'Welche Form ist das?', erzeuge: () => { const f = h.waehle(['Kreis', 'Dreieck', 'Quadrat', 'Rechteck']); return zwahl('Welche Form ist das?', f, h.mischen(['Kreis', 'Dreieck', 'Quadrat', 'Rechteck'].filter(x => x !== f)), { bild: Bild.form(f, h.waehle(['#e74c3c', '#2d8ee6', '#3fae4a', '#9b59b6'])) }); } },
      { id: 'm1-formen-alltag', titel: 'Formen im Alltag', aufgaben: [
        ['🍕', 'Dreieck', 'Ein Pizzastück hat welche Form?'], ['⚽', 'Kreis', 'Ein Ball sieht von vorne aus wie ein …'], ['🪟', 'Quadrat', 'Dieses Fenster hat 4 gleich lange Seiten. Es ist ein …'], ['🚪', 'Rechteck', 'Eine Tür hat welche Form?'], ['🕒', 'Kreis', 'Eine Uhr hat welche Form?'], ['📄', 'Rechteck', 'Ein Blatt Papier hat welche Form?'], ['⚠️', 'Dreieck', 'Ein Warnschild hat welche Form?'], ['🍪', 'Kreis', 'Ein Keks hat welche Form?'], ['🎲', 'Quadrat', 'Eine Seite vom Würfel hat welche Form?'], ['📺', 'Rechteck', 'Ein Fernseher hat welche Form?'], ['🧀', 'Dreieck', 'Ein Käseeck hat welche Form?'], ['🍩', 'Kreis', 'Ein Krapfen hat welche Form?'],
      ].map(([b, r, f]) => ({ typ: 'wahl', frage: f, bild: b, optionen: ['Kreis', 'Dreieck', 'Quadrat', 'Rechteck'], richtig: r })) },
      { id: 'm1-lage', titel: 'Links, rechts, oben, unten', erzeuge: () => { const t = h.einige(['🐶', '🐱', '🐭', '🐰', '🐸', '🐻', '🐷'], 3), m = t[1]; const links = Math.random() < .5; return zwahl(links ? `Wer steht links von ${m}?` : `Wer steht rechts von ${m}?`, links ? t[0] : t[2], [links ? t[2] : t[0], m], { bild: t.join(' '), hilfe: 'Trick: Daumen und Zeigefinger der linken Hand bilden ein L wie „links“.' }); } },
    ] },
    { id: 'm1-muster', titel: 'Muster und Daten', symbol: '🧩', bereich: 'Zahlen und Daten', uebungen: [
      { id: 'm1-muster-weiter', titel: 'Wie geht es weiter?', erzeuge: () => { const z = h.einige(['🔴', '🔵', '🟢', '🟡', '⭐', '🌙', '🍎', '🍌'], 3); const m = h.waehle([[0, 1], [0, 0, 1], [0, 1, 2], [0, 1, 1]]); const reihe = []; for (let i = 0; i < 7; i++) reihe.push(z[m[i % m.length]]); const r = z[m[7 % m.length]]; return zwahl('Was kommt als Nächstes?', r, z.filter(x => x !== r), { bild: Bild.reihe(reihe.concat('❓')) }); } },
      { id: 'm1-strichliste', titel: 'Strichliste lesen', erzeuge: () => { const n = h.zz(3, 14); return ein('Wie viel zeigt die Strichliste?', n, { bild: Bild.striche(n), hilfe: 'Ein Bündel mit Querstrich sind 5.' }); } },
    ] },
    { id: 'm1-groessen', titel: 'Messen: kg, m, ℓ, h', symbol: '📏', bereich: 'Größen', uebungen: [
      { id: 'm1-einheit', titel: 'Womit misst man?', aufgaben: [
        ['Wie schwer ist ein Sack Erdäpfel?', '🥔', 'kg'], ['Wie lang ist ein Seil?', '🪢', 'm'], ['Wie viel Saft ist in der Flasche?', '🧃', 'ℓ'], ['Wie lange dauert der Film?', '🎬', 'h'], ['Wie viel kostet das Eis?', '🍦', '€'],
        ['Wie schwer ist ein Hund?', '🐕', 'kg'], ['Wie hoch ist ein Baum?', '🌳', 'm'], ['Wie viel Wasser ist in der Badewanne?', '🛁', 'ℓ'], ['Wie lange schläfst du in der Nacht?', '🛏️', 'h'], ['Wie viel kostet ein Buch?', '📕', '€'],
        ['Wie lang ist das Klassenzimmer?', '🏫', 'm'], ['Wie viel Milch ist im Packerl?', '🥛', 'ℓ'], ['Wie schwer ist ein Kürbis?', '🎃', 'kg'], ['Wie lange dauert ein Schultag?', '🏫', 'h'],
      ].map(([f, b, r]) => ({ typ: 'wahl', frage: f, bild: b, optionen: ['kg', 'm', 'ℓ', 'h', '€'], fest: true, richtig: r, hilfe: 'kg = Kilogramm (Gewicht), m = Meter (Länge), ℓ = Liter (Flüssigkeit), h = Stunde (Zeit), € = Euro (Geld)' })) },
    ] },
  ];

  // ---------- 2. Klasse ----------
  const k2 = [
    { id: 'm2-zahlen100', titel: 'Zahlen bis 100', symbol: '💯', bereich: 'Zahlen und Daten', uebungen: [
      { id: 'm2-zehner-einer', titel: 'Zehner und Einer', erzeuge: () => { const z = h.zz(1, 9), e = h.zz(0, 9); return ein('Welche Zahl ist das?', 10 * z + e, { bild: Bild.stellen(0, z, e), hilfe: 'Eine blaue Stange ist ein Zehner (10), ein roter Würfel ist ein Einer (1).' }); } },
      { id: 'm2-strahl100', titel: 'Zahlenstrahl bis 100', erzeuge: () => { const n = h.zz(1, 99); return zwahl('Welche Zahl zeigt der rote Pfeil?', n, nahe(n, 3, 0).map(x => Math.min(x, 100)), { bild: Bild.zahlenstrahl(0, 100, 1, 10, n) }); } },
      { id: 'm2-nachbarzehner', titel: 'Nachbarzehner', erzeuge: () => { let n = h.zz(11, 99); if (n % 10 === 0) n++; const kl = Math.random() < .5; return ein(kl ? `Welcher Zehner liegt vor ${n}?` : `Welcher Zehner liegt nach ${n}?`, kl ? Math.floor(n / 10) * 10 : Math.ceil(n / 10) * 10, { hilfe: `${Math.floor(n / 10) * 10} < ${n} < ${Math.ceil(n / 10) * 10}` }); } },
      { id: 'm2-ordnen100', titel: 'Ordnen und vergleichen', erzeuge: () => { if (Math.random() < .5) { const z = h.einige(Array.from({ length: 100 }, (_, i) => i + 1), 5).sort((a, b) => a - b); return { typ: 'sortieren', frage: 'Ordne von klein nach groß!', elemente: z.map(String) }; } const a = h.zz(10, 99); let b = Math.random() < .5 ? (a % 10) * 10 + Math.floor(a / 10) : h.zz(10, 99); return { typ: 'luecke', frage: 'Welches Zeichen passt?', satz: `${a} __ ${b}`, optionen: ['<', '>', '='], fest: true, richtig: a < b ? '<' : a > b ? '>' : '=', hilfe: 'Vergleiche zuerst die Zehner, dann die Einer.' }; } },
    ] },
    { id: 'm2-plusminus100', titel: 'Plus und Minus bis 100', symbol: '➕', bereich: 'Operationen', uebungen: [
      { id: 'm2-zehnerzahlen', titel: 'Mit Zehnerzahlen', erzeuge: () => { const a = h.zz(1, 9) * 10, b = h.zz(1, 10 - a / 10) * 10; return Math.random() < .5 ? rechnung(`${a} + ${b}`, a + b) : rechnung(`${a + b} − ${b}`, a); } },
      { id: 'm2-ze-e', titel: 'Plus und Minus ohne Übergang', erzeuge: () => { const z = h.zz(1, 9) * 10, e = h.zz(0, 8), b = h.zz(1, 9 - e); return Math.random() < .5 ? rechnung(`${z + e} + ${b}`, z + e + b) : rechnung(`${z + e + b} − ${b}`, z + e); } },
      { id: 'm2-uebergang', titel: 'Über den Zehner', erzeuge: () => { if (Math.random() < .5) { const a = h.zz(12, 89); const e = a % 10; if (e === 0) return rechnung(`${a} + 7`, a + 7); const b = h.zz(10 - e, 9); return rechnung(`${a} + ${b}`, a + b, { hilfe: `Zuerst bis ${Math.ceil(a / 10) * 10}, dann den Rest dazu.` }); } const a = h.zz(21, 99), e = a % 10, b = h.zz(e + 1, 9); return rechnung(`${a} − ${b}`, a - b, { hilfe: `Zuerst bis ${Math.floor(a / 10) * 10} zurück, dann den Rest weg.` }); } },
      { id: 'm2-ze-ze', titel: 'Zweistellig + zweistellig', erzeuge: () => { if (Math.random() < .5) { const a = h.zz(11, 70), b = h.zz(11, 99 - a); return rechnung(`${a} + ${b}`, a + b, { hilfe: 'Rechne zuerst die Zehner dazu, dann die Einer.' }); } const a = h.zz(30, 99), b = h.zz(11, a - 5); return rechnung(`${a} − ${b}`, a - b, { hilfe: 'Zieh zuerst die Zehner ab, dann die Einer.' }); } },
      { id: 'm2-ergaenzen100', titel: 'Ergänzen auf 100', erzeuge: () => { const a = Math.random() < .5 ? h.zz(1, 9) * 10 : h.zz(11, 95); return ein('Wie viel fehlt auf 100?', 100 - a, { vor: `${a} +`, nach: '= 100' }); } },
      { id: 'm2-mauer', titel: 'Rechenmauer', erzeuge: () => { const u = [h.zz(2, 25), h.zz(2, 25), h.zz(2, 25)]; const m = [u[0] + u[1], u[1] + u[2]], o = m[0] + m[1]; const w = [...u, ...m, o]; const luecke = h.zz(3, 5); const r = w[luecke]; w[luecke] = null; return ein('Rechenmauer: Zwei Steine nebeneinander ergeben zusammen den Stein darüber. Welche Zahl gehört zum „?“', r, { bild: Bild.mauer(w) }); } },
    ] },
    { id: 'm2-einmaleins', titel: 'Das Einmaleins', symbol: '✖️', bereich: 'Operationen', uebungen: [
      { id: 'm2-malbild', titel: 'Malbilder', erzeuge: () => { const r = h.zz(2, 5), s = h.zz(2, 5), e = h.waehle(EMO); const zeilen = Array.from({ length: r }, () => (e + ' ').repeat(s)).join('<br>'); return ein(`Wie viele sind es? Rechne ${r} · ${s}.`, r * s, { vor: `${r} · ${s} =`, bild: `<div style="font-size:34px;line-height:1.25">${zeilen}</div>` }); } },
      { id: 'm2-plus-mal', titel: 'Plus wird Mal', erzeuge: () => { const a = h.zz(2, 9), n = h.zz(2, 5); return zwahl(`Welche Malrechnung passt zu ${Array(n).fill(a).join(' + ')}?`, `${n} · ${a}`, [`${a} · ${a}`, `${n} · ${n}`, `${n + 1} · ${a}`, `${n} + ${a}`]); } },
      { id: 'm2-reihen-alle', titel: 'Alle Reihen', erzeuge: () => { const r = h.zz(2, 10), a = h.zz(1, 10); return rechnung(`${a} · ${r}`, a * r); } },
      { id: 'm2-paare-1x1', titel: 'Einmaleins-Memory', erzeuge: () => { const s = new Set(), p = []; while (p.length < 5) { const a = h.zz(2, 9), b = h.zz(2, 9); if (s.has(a * b)) continue; s.add(a * b); p.push([`${a} · ${b}`, String(a * b)]); } return { typ: 'paare', frage: 'Verbinde jede Rechnung mit dem Ergebnis!', paare: p }; } },
    ] },
    { id: 'm2-teilen', titel: 'Geteilt durch', symbol: '➗', bereich: 'Operationen', uebungen: [
      { id: 'm2-verteilen', titel: 'Gerecht verteilen', erzeuge: () => { const n = h.zz(2, 5), je = h.zz(2, 6), e = h.waehle(sachEmo); return ein(`${n * je} ${sachName[e]} werden gerecht an ${n} Kinder verteilt. Wie viele bekommt jedes Kind?`, je, { vor: `${n * je} : ${n} =`, bild: `<div style="font-size:30px">${(e + ' ').repeat(n * je)}</div>` }); } },
      { id: 'm2-geteilt', titel: 'Geteilt-Rechnungen', erzeuge: () => { const d = h.zz(2, 10), q = h.zz(1, 10); return rechnung(`${d * q} : ${d}`, q, { hilfe: `Denk an das Einmaleins: ${q} · ${d} = ${d * q}` }); } },
      { id: 'm2-umkehr', titel: 'Mal und geteilt', erzeuge: () => { const a = h.zz(2, 9), b = h.waehle([2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== a)); return zwahl(`${a} · ${b} = ${a * b}. Welche Geteilt-Rechnung passt dazu?`, `${a * b} : ${b} = ${a}`, [`${a * b} : ${b} = ${b}`, `${a * b} : ${a} = ${a}`, `${a + b} : ${b} = ${a}`]); } },
    ] },
    { id: 'm2-sachaufgaben', titel: 'Rechengeschichten', symbol: '📝', bereich: 'Operationen', uebungen: [
      { id: 'm2-sach', titel: 'Sachaufgaben', erzeuge: () => {
        const k = h.waehle(kinder), m = h.waehle(monster);
        const v = h.zz(1, 6);
        if (v === 1) { const a = h.zz(20, 60), b = h.zz(5, 35); return ein(`${k} hat ${a} Sammelkarten. Zum Geburtstag bekommt ${k} ${b} dazu. Wie viele Karten hat ${k} jetzt?`, a + b, { bild: '🃏' }); }
        if (v === 2) { const a = h.zz(40, 99), b = h.zz(10, a - 10); return ein(`Im Bus sitzen ${a} Kinder. Bei der Schule steigen ${b} aus. Wie viele sitzen noch im Bus?`, a - b, { bild: '🚌' }); }
        if (v === 3) { const n = h.zz(3, 9), p = h.zz(2, 6); return ein(`Eine Kugel Eis kostet ${p} €. ${k} kauft ${n} Kugeln für die Familie. Wie viel kostet das?`, n * p, { nach: '€', bild: '🍦' }); }
        if (v === 4) { const t = h.zz(2, 5), je = h.zz(3, 9); return ein(`In ${t} Körben liegen je ${je} Marillen. Wie viele Marillen sind es zusammen?`, t * je, { bild: '🧺' }); }
        if (v === 5) { const n = h.zz(2, 6), je = h.zz(2, 8); return ein(`${m} hat ${n * je} Glitzersteine und verteilt sie gerecht auf ${n} Freunde. Wie viele bekommt jeder?`, je, { bild: '💎' }); }
        const a = h.zz(15, 45); return ein(`${k} ist ${a} Minuten Rad gefahren und dann noch einmal genauso lang. Wie viele Minuten waren das zusammen?`, 2 * a, { bild: '🚲' });
      } },
    ] },
    { id: 'm2-geld', titel: 'Euro und Cent', symbol: '🪙', bereich: 'Größen', uebungen: [
      { id: 'm2-cent', titel: 'Cent zählen', erzeuge: () => { const l = []; let s = 0; const n = h.zz(3, 5); for (let i = 0; i < n; i++) { const w = h.waehle([1, 2, 5, 10, 20, 50].filter(x => s + x <= 100)); if (!w) break; l.push(w); s += w; } l.sort((a, b) => b - a); return ein('Wie viel Cent sind das?', s, { nach: 'c', bild: Bild.geld(l) }); } },
      { id: 'm2-euro-cent', titel: 'Euro und Cent', erzeuge: () => { const e = h.zz(1, 9), c = h.waehle([10, 20, 50, 70, 80, 90, 30, 40, 60]); return zwahl(`Wie viel Geld ist das?`, `${e} € ${c} c`, [`${e} € ${c + 10 > 90 ? c - 20 : c + 10} c`, `${e + 1} € ${c} c`, `${c} € ${e} c`], { bild: Bild.geld([...(e >= 5 ? [500] : []), ...Array(e >= 5 ? Math.floor((e - 5) / 2) : Math.floor(e / 2)).fill(200), ...((e >= 5 ? e - 5 : e) % 2 ? [100] : []), ...(c >= 50 ? [50] : []), ...Array(Math.floor((c % 50) / 20)).fill(20), ...((c % 50) % 20 ? [10] : [])]) }); } },
      { id: 'm2-auf1euro', titel: 'Wie viel fehlt auf 1 €?', erzeuge: () => { const c = h.zz(1, 19) * 5; return ein(`Du hast ${c} Cent. Wie viel fehlt auf 1 Euro?`, 100 - c, { nach: 'c', hilfe: '1 € = 100 c' }); } },
    ] },
    { id: 'm2-groessen', titel: 'Länge, Gewicht, Zeit', symbol: '📏', bereich: 'Größen', uebungen: [
      { id: 'm2-umrechnen', titel: 'Umrechnen', erzeuge: () => { const t = h.waehle([['1 m', 'cm', 100], ['1 m', 'dm', 10], ['1 dm', 'cm', 10], ['1 kg', 'dag', 100], ['1 h', 'min', 60], ['1 min', 's', 60], ['½ h', 'min', 30], ['½ m', 'cm', 50], ['2 m', 'cm', 200], ['3 dm', 'cm', 30], ['½ kg', 'dag', 50], ['2 h', 'min', 120]]); return ein(`Wie viel ist ${t[0]}?`, t[2], { vor: `${t[0]} =`, nach: t[1], hilfe: '1 m = 10 dm = 100 cm · 1 kg = 100 dag · 1 h = 60 min · 1 min = 60 s' }); } },
      { id: 'm2-schaetzen', titel: 'Was passt?', aufgaben: [
        ['Wie lang ist ein Bleistift ungefähr?', '✏️', '15 cm', ['15 m', '15 dm', '1 cm']], ['Wie hoch ist eine Tür ungefähr?', '🚪', '2 m', ['2 cm', '20 m', '2 dm']], ['Wie schwer ist eine Tafel Schokolade?', '🍫', '10 dag', ['10 kg', '1 dag', '100 kg']],
        ['Wie schwer ist ein Kind in der 2. Klasse?', '🧒', '25 kg', ['25 dag', '2 kg', '250 kg']], ['Wie lange dauert eine Schulstunde?', '🏫', '50 min', ['50 s', '5 h', '5 min']], ['Wie lange dauert es, die Zähne zu putzen?', '🪥', '3 min', ['3 h', '3 s', '30 min']],
        ['Wie lang ist ein Marienkäfer?', '🐞', '1 cm', ['1 m', '1 dm', '10 m']], ['Wie hoch ist ein Esstisch?', '🍽️', '75 cm', ['75 m', '7 cm', '7 m']], ['Wie schwer ist ein Apfel ungefähr?', '🍎', '15 dag', ['15 kg', '1 kg', '150 kg']],
        ['Wie lange dauert ein Lied im Radio?', '📻', '3 min', ['3 h', '3 s', '30 h']], ['Wie lange kannst du ungefähr die Luft anhalten?', '😮', '30 s', ['30 min', '3 h', '30 h']], ['Wie lang ist ein Fußballfeld?', '⚽', '100 m', ['100 cm', '10 cm', '1 m']], ['Wie schwer ist ein Sack Mehl?', '🌾', '1 kg', ['1 dag', '100 kg', '10 dag']],
      ].map(([f, b, r, x]) => ({ typ: 'wahl', frage: f, bild: b, optionen: [r, ...x], richtig: r })) },
      { id: 'm2-lineal', titel: 'Wie lang ist der Strich?', erzeuge: () => { const l = h.zz(2, 14); let s = ''; for (let i = 0; i <= 15; i++) s += `<line x1="${20 + i * 36}" y1="70" x2="${20 + i * 36}" y2="${i % 5 ? 82 : 88}" stroke="#2d2a4a" stroke-width="2"/><text x="${20 + i * 36}" y="106" font-size="16" text-anchor="middle">${i}</text>`; s = `<rect x="10" y="62" width="560" height="52" rx="6" fill="#fff3b0" stroke="#c99a00"/>` + s + `<line x1="20" y1="40" x2="${20 + l * 36}" y2="40" stroke="#e74c3c" stroke-width="8" stroke-linecap="round"/>`; return ein('Wie lang ist der rote Strich?', l, { nach: 'cm', bild: Bild.svg(580, 120, s) }); } },
    ] },
    { id: 'm2-uhr', titel: 'Die Uhr', symbol: '🕒', bereich: 'Größen', uebungen: [
      { id: 'm2-uhr-lesen', titel: 'Wie spät ist es?', erzeuge: () => { const s = h.zz(1, 12), m = h.waehle([0, 15, 30, 45]); const falsch = [uhrText(s, (m + 30) % 60), uhrText(s % 12 + 1, m), uhrText(s, (m + 15) % 60)]; return zwahl('Wie spät ist es?', uhrText(s, m), falsch, { bild: Bild.uhr(s, m), hilfe: 'Der kurze rote Zeiger zeigt die Stunde, der lange Zeiger die Minuten.' }); } },
      { id: 'm2-uhr-worte', titel: 'Viertel, halb, dreiviertel', erzeuge: () => { const s = h.zz(1, 12), m = h.waehle([15, 30, 45]); const r = worteUhr(s, m), n = s % 12 + 1; return zwahl(`Wie sagt man zu ${uhrText(s, m)}?`, r, [`halb ${s}`, `viertel ${s}`, `dreiviertel ${s}`, `halb ${n}`, `viertel ${n}`, `dreiviertel ${n}`].filter(x => x !== r).sort(() => Math.random() - .5), { bild: Bild.uhr(s, m), hilfe: '2:30 Uhr ist „halb 3“, 2:15 Uhr ist „viertel 3“ (Viertel nach 2), 2:45 Uhr ist „dreiviertel 3“ (Viertel vor 3).' }); } },
      { id: 'm2-uhr-stellen', titel: 'Stell die Uhr!', erzeuge: () => { const s = h.zz(1, 12), m = h.waehle([0, 15, 30, 45]); return { typ: 'uhrstellen', frage: `Stell die Uhr auf ${uhrText(s, m)}!`, std: s, min: m, schritt: 15 }; } },
    ] },
    { id: 'm2-geometrie', titel: 'Körper und Flächen', symbol: '🧊', bereich: 'Ebene und Raum', uebungen: [
      { id: 'm2-koerper', titel: 'Welcher Körper?', erzeuge: () => { const k = h.waehle(['Würfel', 'Quader', 'Kugel', 'Zylinder', 'Kegel', 'Pyramide']); return zwahl('Wie heißt dieser Körper?', k, h.mischen(['Würfel', 'Quader', 'Kugel', 'Zylinder', 'Kegel', 'Pyramide'].filter(x => x !== k)), { bild: Bild.koerper(k) }); } },
      { id: 'm2-koerper-alltag', titel: 'Körper im Alltag', aufgaben: [
        ['🎲', 'Würfel'], ['⚽', 'Kugel'], ['🥫', 'Zylinder'], ['🍦', 'Kegel'], ['📦', 'Quader'], ['🧱', 'Quader'], ['🏀', 'Kugel'], ['🕯️', 'Zylinder'], ['🎁', 'Würfel'], ['🌍', 'Kugel'], ['🧃', 'Quader'], ['🥁', 'Zylinder'],
      ].map(([b, r]) => ({ typ: 'wahl', frage: 'Welche Körperform hat das?', bild: b, optionen: h.mischen(['Würfel', 'Quader', 'Kugel', 'Zylinder', 'Kegel'].filter(x => x !== r)).slice(0, 3).concat(r), richtig: r })) },
      { id: 'm2-ecken', titel: 'Ecken und Seiten', erzeuge: () => { const f = h.waehle([['Dreieck', 3], ['Quadrat', 4], ['Rechteck', 4], ['Fünfeck', 5], ['Sechseck', 6]]); const ecken = Math.random() < .5; return ein(`Wie viele ${ecken ? 'Ecken' : 'Seiten'} hat diese Form?`, f[1], { bild: Bild.form(f[0]) }); } },
      { id: 'm2-symmetrie', titel: 'Ist es symmetrisch?', erzeuge: () => { const l = Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => Math.random() < .45)); const sym = Math.random() < .5; const r = l.map(z => z.slice().reverse()); if (!sym) { const y = h.zz(0, 3), x = h.zz(0, 3); r[y][x] = !r[y][x]; } return { typ: 'stimmt', frage: 'Spiegle an der roten Linie. Ist das Muster symmetrisch?', aussage: 'Das Muster ist symmetrisch.', bild: Bild.spiegel(l, r), richtig: sym, hilfe: 'Symmetrisch heißt: Die rechte Seite ist genau das Spiegelbild der linken.' }; } },
    ] },
    { id: 'm2-daten', titel: 'Diagramme lesen', symbol: '📊', bereich: 'Zahlen und Daten', uebungen: [
      { id: 'm2-saeulen', titel: 'Säulendiagramm', erzeuge: () => { const tiere = h.einige(['🐶', '🐱', '🐰', '🐹', '🐟', '🐦'], 4); const d = tiere.map(t => [t, h.zz(1, 10)]); const v = h.zz(1, 3); if (v === 1) { const i = h.zz(0, 3); return ein(`Lieblingstiere der Klasse: Wie viele Kinder mögen ${d[i][0]} am liebsten?`, d[i][1], { bild: Bild.saeulen(d) }); } const max = d.reduce((a, b) => b[1] > a[1] ? b : a); if (v === 2 && d.filter(x => x[1] === max[1]).length === 1) return zwahl('Welches Tier mögen die meisten Kinder?', max[0], tiere.filter(t => t !== max[0]), { bild: Bild.saeulen(d) }); const s = d.reduce((a, b) => a + b[1], 0); return ein('Wie viele Kinder wurden insgesamt gefragt?', s, { bild: Bild.saeulen(d) }); } },
    ] },
  ];

  // ---------- 3. Klasse ----------
  const k3 = [
    { id: 'm3-zahlen1000', titel: 'Zahlen bis 1000', symbol: '🔢', bereich: 'Zahlen und Daten', uebungen: [
      { id: 'm3-stellenwert', titel: 'Hunderter, Zehner, Einer', erzeuge: () => { const H = h.zz(1, 9), z = h.zz(0, 9), e = h.zz(0, 9); if (Math.random() < .5 && H <= 4) return ein('Welche Zahl ist das?', 100 * H + 10 * z + e, { bild: Bild.stellen(H, z, e) }); const n = 100 * H + 10 * z + e, was = h.waehle([['Hunderter', H], ['Zehner', z], ['Einer', e]]); return ein(`Wie viele ${was[0]} hat die Zahl ${n}?`, was[1], { hilfe: `${n} = ${H} H + ${z} Z + ${e} E` }); } },
      { id: 'm3-strahl1000', titel: 'Zahlenstrahl bis 1000', erzeuge: () => { const n = h.zz(1, 49) * 20; return zwahl('Welche Zahl zeigt der rote Pfeil?', n, [n + 20, n - 20, n + 100, n - 100].filter(x => x > 0 && x < 1000), { bild: Bild.zahlenstrahl(0, 1000, 20, 100, n) }); } },
      { id: 'm3-runden', titel: 'Runden', erzeuge: () => { const n = h.zz(101, 994); if (Math.random() < .5) return ein(`Runde ${n} auf Zehner!`, Math.round(n / 10) * 10, { hilfe: 'Bei 0, 1, 2, 3, 4 wird abgerundet, bei 5, 6, 7, 8, 9 aufgerundet.' }); return ein(`Runde ${n} auf Hunderter!`, Math.round(n / 100) * 100, { hilfe: 'Schau auf die Zehnerstelle: 0–4 abrunden, 5–9 aufrunden.' }); } },
      { id: 'm3-ordnen1000', titel: 'Ordnen', erzeuge: () => { const b = h.zz(1, 8) * 100; const z = new Set(); while (z.size < 5) z.add(b + h.zz(0, 199)); return { typ: 'sortieren', frage: 'Ordne von klein nach groß!', elemente: [...z].sort((a, b) => a - b).map(String) }; } },
    ] },
    { id: 'm3-kopfrechnen', titel: 'Rechnen bis 1000', symbol: '🧠', bereich: 'Operationen', uebungen: [
      { id: 'm3-hunderter', titel: 'Mit Hundertern und Zehnern', erzeuge: () => { const v = h.zz(1, 4); if (v === 1) { const a = h.zz(1, 8) * 100, b = h.zz(1, 9 - a / 100) * 100; return rechnung(`${a} + ${b}`, a + b); } if (v === 2) { const a = h.zz(2, 9) * 100, b = h.zz(1, a / 100 - 1) * 100; return rechnung(`${a} − ${b}`, a - b); } if (v === 3) { const a = h.zz(10, 90) * 10, b = h.zz(1, 9) * 10; return rechnung(`${a} + ${b}`, a + b); } const a = h.zz(20, 99) * 10, b = h.zz(1, 9) * 10; return rechnung(`${a} − ${b}`, a - b); } },
      { id: 'm3-halbschriftlich', titel: 'Halbschriftlich', erzeuge: () => { if (Math.random() < .5) { const a = h.zz(120, 700), b = h.zz(15, 250); return rechnung(`${a} + ${b}`, a + b, { hilfe: 'Zerlege: zuerst Hunderter, dann Zehner, dann Einer dazurechnen.' }); } const a = h.zz(300, 999), b = h.zz(15, 280); return rechnung(`${a} − ${b}`, a - b, { hilfe: 'Zerlege die zweite Zahl und zieh Schritt für Schritt ab.' }); } },
      { id: 'm3-mal-zehner', titel: 'Mal mit Zehnerzahlen', erzeuge: () => { const a = h.zz(2, 9), b = h.zz(2, 9) * 10; return Math.random() < .6 ? rechnung(`${a} · ${b}`, a * b, { hilfe: `${a} · ${b / 10} = ${a * b / 10}, also ${a} · ${b} = ${a * b}` }) : rechnung(`${a * b} : ${a}`, b); } },
      { id: 'm3-1x1', titel: 'Einmaleins blitzschnell', erzeuge: () => { const a = h.zz(2, 10), b = h.zz(2, 10); return Math.random() < .6 ? rechnung(`${a} · ${b}`, a * b) : rechnung(`${a * b} : ${b}`, a); } },
      { id: 'm3-rest', titel: 'Teilen mit Rest', erzeuge: () => { const d = h.zz(2, 9), q = h.zz(2, 9), r = h.zz(1, d - 1), n = d * q + r; return zwahl(`${n} : ${d} = ?`, `${q} Rest ${r}`, [`${q + 1} Rest ${r}`, `${q} Rest ${r + 1 < d ? r + 1 : r - 1}`, `${q - 1} Rest ${r + d}`], { hilfe: `${q} · ${d} = ${q * d}, bis ${n} fehlen noch ${r}. Der Rest muss kleiner als ${d} sein.` }); } },
    ] },
    { id: 'm3-schriftlich-plus', titel: 'Schriftlich + und −', symbol: '✍️', bereich: 'Operationen', uebungen: [
      { id: 'm3-schr-plus', titel: 'Schriftlich addieren', erzeuge: () => { const a = h.zz(120, 650), b = h.zz(100, 999 - a); return ein('Rechne schriftlich!', a + b, { bild: Bild.schriftlich([String(a), '+' + b]), hilfe: 'Beginne rechts bei den Einern. Ist eine Summe 10 oder mehr, schreib den Übertrag zur nächsten Stelle.' }); } },
      { id: 'm3-schr-minus', titel: 'Schriftlich subtrahieren', erzeuge: () => { const a = h.zz(300, 999), b = h.zz(100, a - 50); return ein('Rechne schriftlich!', a - b, { bild: Bild.schriftlich([String(a), '−' + b]), hilfe: 'Beginne bei den Einern. Ergänze von unten nach oben – denk an den Übertrag!' }); } },
      { id: 'm3-ueberschlag', titel: 'Überschlagen', erzeuge: () => { const a = h.zz(110, 590), b = h.zz(110, 390), r = Math.round(a / 100) * 100 + Math.round(b / 100) * 100; return zwahl(`Überschlage: ${a} + ${b} ist ungefähr …`, r, [r + 100, r - 100, r + 200].filter(x => x > 0), { hilfe: `Runde beide Zahlen auf Hunderter: ${Math.round(a / 100) * 100} + ${Math.round(b / 100) * 100}` }); } },
    ] },
    { id: 'm3-schriftlich-mal', titel: 'Schriftlich · und :', symbol: '📐', bereich: 'Operationen', uebungen: [
      { id: 'm3-schr-mal', titel: 'Schriftlich multiplizieren', erzeuge: () => { const b = h.zz(2, 9), a = h.zz(21, Math.floor(999 / b)); return ein('Rechne schriftlich!', a * b, { bild: Bild.schriftlich([`${a}·${b}`]), hilfe: 'Multipliziere zuerst die Einer, dann die Zehner, dann die Hunderter – mit Übertrag.' }); } },
      { id: 'm3-schr-geteilt', titel: 'Schriftlich dividieren', erzeuge: () => { const d = h.zz(2, 9), q = h.zz(12, Math.floor(999 / d)); return rechnung(`${d * q} : ${d}`, q, { frage: 'Rechne schriftlich (ohne Rest)!', hilfe: 'Wie oft passt der Teiler in die erste Stelle? Rest mit der nächsten Ziffer weiterrechnen.' }); } },
    ] },
    { id: 'm3-groessen', titel: 'Größen umrechnen', symbol: '⚖️', bereich: 'Größen', uebungen: [
      { id: 'm3-laenge', titel: 'Längen: km, m, cm, mm', erzeuge: () => { const t = h.waehle([[h.zz(1, 9), 'km', 'm', 1000], [h.zz(1, 9), 'm', 'cm', 100], [h.zz(1, 9), 'cm', 'mm', 10], [h.zz(1, 9), 'dm', 'cm', 10], [h.zz(1, 9), 'm', 'mm', 1000], [h.zz(2, 9) * 100, 'cm', 'm', 0.01], [h.zz(2, 9) * 1000, 'm', 'km', 0.001]]); const r = Math.round(t[0] * t[3] * 1000) / 1000; return ein('Rechne um!', r, { vor: `${Z(t[0])} ${t[1]} =`, nach: t[2], hilfe: '1 km = 1000 m · 1 m = 100 cm · 1 cm = 10 mm' }); } },
      { id: 'm3-masse', titel: 'Gewicht: t, kg, dag, g', erzeuge: () => { const t = h.waehle([[h.zz(1, 9), 'kg', 'dag', 100], [h.zz(1, 9), 'dag', 'g', 10], [h.zz(1, 9), 'kg', 'g', 1000], [h.zz(1, 5), 't', 'kg', 1000], [h.zz(2, 9) * 100, 'dag', 'kg', .01]]); return ein('Rechne um!', Math.round(t[0] * t[3]), { vor: `${Z(t[0])} ${t[1]} =`, nach: t[2], hilfe: '1 t = 1000 kg · 1 kg = 100 dag · 1 dag = 10 g' }); } },
      { id: 'm3-zeit-liter', titel: 'Zeit und Liter', erzeuge: () => { const t = h.waehle([[h.zz(2, 5), 'h', 'min', 60], [h.zz(2, 5), 'min', 's', 60], [h.zz(1, 5), 'ℓ', 'mℓ', 1000], [h.zz(2, 6), 'Tage', 'h', 24], [h.zz(2, 4), 'Wochen', 'Tage', 7]]); return ein('Rechne um!', t[0] * t[3], { vor: `${t[0]} ${t[1]} =`, nach: t[2], hilfe: '1 h = 60 min · 1 min = 60 s · 1 ℓ = 1000 mℓ · 1 Tag = 24 h' }); } },
      { id: 'm3-geld-komma', titel: 'Geld mit Komma', erzeuge: () => { const c = h.zz(101, 999); if (Math.random() < .5) return zwahl(`Wie schreibt man ${Math.floor(c / 100)} € ${c % 100} c mit Komma?`, `${h.komma(c / 100)} €`, [`${Math.floor(c / 100)},${c % 100 < 10 ? c % 100 : Math.floor((c % 100) / 10)} €`, `${c} €`, `${h.komma(c / 10, 1)} €`].filter(x => x !== `${h.komma(c / 100)} €`), { hilfe: 'Nach dem Komma stehen immer zwei Stellen für die Cent: 3 € 5 c = 3,05 €.' }); return ein(`Wie viele Cent sind ${h.komma(c / 100)} €?`, c, { nach: 'c' }); } },
    ] },
    { id: 'm3-geometrie', titel: 'Winkel und Umfang', symbol: '📐', bereich: 'Ebene und Raum', uebungen: [
      { id: 'm3-winkel', titel: 'Welcher Winkel?', erzeuge: () => { const w = h.waehle([['recht', 'rechter Winkel'], ['spitz', 'spitzer Winkel'], ['stumpf', 'stumpfer Winkel']]); return zwahl('Was für ein Winkel ist das?', w[1], ['rechter Winkel', 'spitzer Winkel', 'stumpfer Winkel'].filter(x => x !== w[1]), { bild: Bild.winkel(w[0]), hilfe: 'Ein rechter Winkel ist genau so wie eine Heftecke. Kleiner = spitz, größer = stumpf.' }); } },
      { id: 'm3-umfang', titel: 'Umfang berechnen', erzeuge: () => { const q = Math.random() < .35; const a = h.zz(2, 9), b = q ? a : h.zz(2, 9); return ein(`Berechne den Umfang des ${q ? 'Quadrats' : 'Rechtecks'}! (Seiten: ${a} cm${q ? '' : ' und ' + b + ' cm'})`, 2 * a + 2 * b, { nach: 'cm', bild: Bild.raster(a, b, { mass: [a + ' cm', b + ' cm'] }), hilfe: 'Umfang = alle Seiten zusammen: a + b + a + b' }); } },
      { id: 'm3-eigenschaften', titel: 'Quadrat und Rechteck', aufgaben: [
        ['Ein Quadrat hat 4 gleich lange Seiten.', true], ['Ein Rechteck hat 4 rechte Winkel.', true], ['Ein Dreieck hat 4 Ecken.', false], ['Jedes Quadrat ist auch ein Rechteck.', true], ['Jedes Rechteck ist ein Quadrat.', false], ['Bei einem Rechteck sind die gegenüberliegenden Seiten gleich lang.', true],
        ['Ein Kreis hat 2 Ecken.', false], ['Ein Würfel hat 6 Flächen.', true], ['Ein Quader hat 8 Ecken.', true], ['Eine Kugel hat eine Kante.', false], ['Ein Würfel hat 12 Kanten.', true], ['Ein rechter Winkel ist größer als ein stumpfer Winkel.', false],
      ].map(([a, r]) => ({ typ: 'stimmt', frage: 'Stimmt das?', aussage: a, richtig: r })) },
    ] },
    { id: 'm3-sachaufgaben', titel: 'Sachaufgaben', symbol: '🛒', bereich: 'Operationen', uebungen: [
      { id: 'm3-sach', titel: 'Rechengeschichten', erzeuge: () => {
        const k = h.waehle(kinder), v = h.zz(1, 6);
        if (v === 1) { const a = h.zz(150, 450), b = h.zz(100, 400); return ein(`Die Volksschule hat ${a} Kinder, die Mittelschule nebenan ${b}. Wie viele Kinder sind es zusammen?`, a + b, { bild: '🏫' }); }
        if (v === 2) { const p = h.zz(3, 9), n = h.zz(4, 9); return ein(`Ein Buch kostet ${p} €. Die Klasse kauft ${n * 3} Bücher. Wie viel kostet das?`, p * n * 3, { nach: '€', bild: '📚' }); }
        if (v === 3) { const s = h.zz(300, 900), a = h.zz(100, s - 50); return ein(`${k} spart für ein Fahrrad um ${s} €. ${k} hat schon ${a} €. Wie viel fehlt noch?`, s - a, { nach: '€', bild: '🚲' }); }
        if (v === 4) { const n = h.zz(3, 8), je = h.zz(12, 40); return ein(`Ein Bus hat ${je} Sitzplätze. Wie viele Kinder haben in ${n} Bussen Platz?`, n * je, { bild: '🚌' }); }
        if (v === 5) { const t = h.zz(2, 6), m = t * h.zz(15, 80); return ein(`${m} Semmeln werden gleichmäßig auf ${t} Körbe verteilt. Wie viele Semmeln kommen in jeden Korb?`, m / t, { bild: '🥖' }); }
        const ab = h.zz(7, 9), mi = h.waehle([10, 15, 20, 30, 40]), d = h.waehle([25, 35, 45, 50, 55]); const ende = ab * 60 + mi + d; return zwahl(`Der Ausflug beginnt um ${uhrText(ab, mi)}. Die Busfahrt dauert ${d} Minuten. Wann kommt der Bus an?`, uhrText(Math.floor(ende / 60), ende % 60), [uhrText(Math.floor(ende / 60), (ende + 10) % 60), uhrText(ab, (mi + d) % 60), uhrText(Math.floor(ende / 60) + 1, ende % 60)], { bild: '🚌' });
      } },
    ] },
    { id: 'm3-daten', titel: 'Zufall und Möglichkeiten', symbol: '🎲', bereich: 'Zahlen und Daten', uebungen: [
      { id: 'm3-wahrscheinlich', titel: 'Sicher, möglich, unmöglich', aufgaben: [
        ['Im Sackerl sind nur rote Kugeln. Du ziehst eine rote Kugel.', 'sicher', '🔴🔴🔴🔴'], ['Im Sackerl sind nur rote Kugeln. Du ziehst eine blaue Kugel.', 'unmöglich', '🔴🔴🔴🔴'], ['Im Sackerl sind rote und blaue Kugeln. Du ziehst eine blaue Kugel.', 'möglich', '🔴🔵🔴🔵'],
        ['Du würfelst mit einem normalen Spielwürfel eine 7.', 'unmöglich', '🎲'], ['Du würfelst eine Zahl, die kleiner als 7 ist.', 'sicher', '🎲'], ['Du würfelst eine 6.', 'möglich', '🎲'], ['Morgen geht die Sonne auf.', 'sicher', '🌅'],
        ['Du wirfst eine Münze und es kommt Zahl.', 'möglich', '🪙'], ['Im Glas sind 9 grüne und 1 gelbe Kugel. Du ziehst eine grüne.', 'möglich', '🟢🟢🟢🟢🟢🟢🟢🟢🟢🟡'], ['Ein Hund fliegt allein zum Mond.', 'unmöglich', '🐕'], ['Du würfelst eine gerade Zahl.', 'möglich', '🎲'], ['Nach Montag kommt Dienstag.', 'sicher', '📅'],
      ].map(([a, r, b]) => ({ typ: 'wahl', frage: a, bild: b, optionen: ['sicher', 'möglich', 'unmöglich'], fest: true, richtig: r })) },
      { id: 'm3-kombinieren', titel: 'Wie viele Möglichkeiten?', erzeuge: () => { const a = h.zz(2, 4), b = h.zz(2, 4); const t = h.waehle([['T-Shirts', 'Hosen', '👕', '👖', 'anziehen'], ['Eissorten', 'Becher-Farben', '🍦', '🥤', 'auswählen'], ['Semmeln', 'Aufstriche', '🥯', '🧈', 'zusammenstellen']]); return ein(`${h.waehle(kinder)} hat ${a} ${t[0]} und ${b} ${t[1]}. Wie viele verschiedene Möglichkeiten gibt es, je eins davon zu ${t[4]}?`, a * b, { bild: t[2].repeat(a) + ' ' + t[3].repeat(b), hilfe: `Zu jedem der ${a} gibt es ${b} Möglichkeiten: ${a} · ${b}` }); } },
    ] },
  ];

  // ---------- 4. Klasse ----------
  const k4 = [
    { id: 'm4-million', titel: 'Zahlen bis 1 Million', symbol: '🔢', bereich: 'Zahlen und Daten', uebungen: [
      { id: 'm4-zahlwort', titel: 'Zahlen lesen', erzeuge: () => { const n = h.zz(1, 99) * 1000 + h.zz(0, 999); const r = Z(n); const swap = String(n).length > 4 ? Z(Number(String(n).slice(0, -3).split('').reverse().join('') + String(n).slice(-3))) : Z(n + 100); return zwahl(`Welche Zahl ist „${zahlwort(n)}“?`, r, [Z(n + 1000), swap, Z(n - 10 > 0 ? n - 10 : n + 10)].filter(x => x !== r)); } },
      { id: 'm4-stellen', titel: 'Stellenwerte', erzeuge: () => { const n = h.zz(100000, 999999), s = String(n); const st = [['Hunderttausender', 0], ['Zehntausender', 1], ['Tausender', 2], ['Hunderter', 3], ['Zehner', 4], ['Einer', 5]]; const w = h.waehle(st); return ein(`Welche Ziffer steht in ${Z(n)} an der Stelle der ${w[0]}?`, s[w[1]], { hilfe: 'HT ZT T | H Z E' }); } },
      { id: 'm4-runden', titel: 'Runden', erzeuge: () => { const n = h.zz(10000, 999999); const a = h.waehle([[1000, 'Tausender'], [10000, 'Zehntausender'], [100, 'Hunderter']]); return ein(`Runde ${Z(n)} auf ${a[1]}!`, Math.round(n / a[0]) * a[0], { hilfe: 'Schau auf die Stelle rechts davon: 0–4 abrunden, 5–9 aufrunden.' }); } },
      { id: 'm4-ordnen', titel: 'Ordnen', erzeuge: () => { const b = h.zz(10, 90) * 1000; const z = new Set(); while (z.size < 5) z.add(b + h.zz(0, 9999)); return { typ: 'sortieren', frage: 'Ordne von klein nach groß!', elemente: [...z].sort((a, b) => a - b).map(Z) }; } },
      { id: 'm4-strahl', titel: 'Zahlenstrahl', erzeuge: () => { const sk = h.waehle([[0, 10000, 500, 1000], [0, 100000, 5000, 10000], [0, 1000000, 50000, 100000]]); const n = h.zz(1, sk[1] / sk[2] - 1) * sk[2]; return zwahl('Welche Zahl zeigt der rote Pfeil?', Z(n), [Z(n + sk[2]), Z(Math.abs(n - sk[2])), Z(n + sk[3])].filter(x => x !== Z(n)), { bild: Bild.zahlenstrahl(sk[0], sk[1], sk[2], sk[3], n) }); } },
    ] },
    { id: 'm4-schriftlich', titel: 'Schriftlich rechnen', symbol: '✍️', bereich: 'Operationen', uebungen: [
      { id: 'm4-schr-plusminus', titel: 'Plus und Minus', erzeuge: () => { if (Math.random() < .5) { const a = h.zz(10000, 500000), b = h.zz(1000, 400000); return ein('Rechne schriftlich!', a + b, { bild: Bild.schriftlich([String(a), '+' + b]) }); } const a = h.zz(50000, 999999), b = h.zz(1000, a - 1000); return ein('Rechne schriftlich!', a - b, { bild: Bild.schriftlich([String(a), '−' + b]) }); } },
      { id: 'm4-schr-mal1', titel: 'Mal einstellig', erzeuge: () => { const b = h.zz(3, 9), a = h.zz(1000, 99999); return ein('Rechne schriftlich!', a * b, { bild: Bild.schriftlich([`${a}·${b}`]) }); } },
      { id: 'm4-schr-mal2', titel: 'Mal zweistellig', erzeuge: () => { const b = h.zz(12, 79), a = h.zz(101, 999); return ein('Rechne schriftlich!', a * b, { bild: Bild.schriftlich([`${a}·${b}`]), hilfe: 'Zuerst mit den Zehnern, dann mit den Einern multiplizieren und die Teilergebnisse stellengerecht addieren.' }); } },
      { id: 'm4-schr-geteilt', titel: 'Dividieren', erzeuge: () => { if (Math.random() < .7) { const d = h.zz(2, 9), q = h.zz(101, 9999); return rechnung(`${Z(d * q)} : ${d}`, q, { frage: 'Rechne schriftlich!' }); } const d = h.zz(2, 9) * 10, q = h.zz(11, 999); return rechnung(`${Z(d * q)} : ${d}`, q, { frage: 'Rechne schriftlich! (Tipp: durch eine Zehnerzahl)' }); } },
    ] },
    { id: 'm4-brueche', titel: 'Brüche', symbol: '🍕', bereich: 'Zahlen und Daten', uebungen: [
      { id: 'm4-bruch-bild', titel: 'Welcher Bruch?', erzeuge: () => { const n = h.waehle([2, 4, 8]), z = h.zz(1, n - 1); return zwahl('Welcher Teil ist gefärbt?', `${z}/${n}`, [`${n - z}/${n}`, `${z}/${n === 8 ? 4 : n * 2}`, `${n}/${z}`, `${z + 1}/${n}`].filter(x => x !== `${z}/${n}`), { bild: Bild.bruch(n, z, Math.random() < .5 ? 'kreis' : 'streifen'), hilfe: 'Unten (Nenner): in wie viele gleiche Teile geteilt wurde. Oben (Zähler): wie viele Teile gefärbt sind.' }); } },
      { id: 'm4-bruch-menge', titel: 'Bruchteile von Mengen', erzeuge: () => { const n = h.waehle([2, 4, 8]), z = h.zz(1, n - 1), g = n * h.zz(2, 12); return ein(`Wie viel ist ${z}/${n} von ${g}?`, g / n * z, { hilfe: `${g} : ${n} = ${g / n}, dann · ${z}` }); } },
      { id: 'm4-bruch-groessen', titel: 'Bruchteile von Größen', erzeuge: () => { const t = h.waehle([['½ kg', 'dag', 50], ['¼ kg', 'dag', 25], ['¾ kg', 'dag', 75], ['½ h', 'min', 30], ['¼ h', 'min', 15], ['¾ h', 'min', 45], ['½ m', 'cm', 50], ['¼ m', 'cm', 25], ['½ ℓ', 'mℓ', 500], ['¼ ℓ', 'mℓ', 250], ['⅛ ℓ', 'mℓ', 125], ['½ km', 'm', 500]]); return ein('Rechne um!', t[2], { vor: `${t[0]} =`, nach: t[1] }); } },
      { id: 'm4-bruch-vergleich', titel: 'Brüche vergleichen', erzeuge: () => { const p = h.waehle([['1/2', '1/4'], ['1/4', '1/8'], ['3/4', '1/2'], ['2/4', '1/2'], ['3/8', '1/2'], ['2/8', '1/4'], ['5/8', '3/4'], ['1/2', '4/8']]); const w = s => { const [a, b] = s.split('/').map(Number); return a / b; }; return { typ: 'luecke', frage: 'Welches Zeichen passt?', satz: `${p[0]} __ ${p[1]}`, optionen: ['<', '>', '='], fest: true, richtig: w(p[0]) < w(p[1]) ? '<' : w(p[0]) > w(p[1]) ? '>' : '=', hilfe: 'Stell dir eine Pizza vor: Je mehr Teile, desto kleiner ist jedes Stück.' }; } },
    ] },
    { id: 'm4-groessen', titel: 'Größen und Komma', symbol: '⚖️', bereich: 'Größen', uebungen: [
      { id: 'm4-komma', titel: 'Kommaschreibweise', erzeuge: () => { const t = h.waehle([['m', 'cm', 100], ['kg', 'dag', 100], ['€', 'c', 100], ['km', 'm', 1000], ['kg', 'g', 1000], ['ℓ', 'mℓ', 1000]]); const st = t[2] === 100 ? 2 : 3; const x = h.zz(101, t[2] * 9); return ein('Rechne um!', x, { vor: `${h.komma(x / t[2], st)} ${t[0]} =`, nach: t[1], hilfe: `1 ${t[0]} = ${t[2]} ${t[1]}` }); } },
      { id: 'm4-flaechenmasse', titel: 'Flächenmaße', erzeuge: () => { const t = h.waehle([[h.zz(1, 9), 'm²', 'dm²', 100], [h.zz(1, 9), 'dm²', 'cm²', 100], [h.zz(1, 9), 'cm²', 'mm²', 100], [h.zz(1, 9), 'a', 'm²', 100], [h.zz(1, 9), 'ha', 'a', 100], [h.zz(1, 9), 'km²', 'ha', 100], [h.zz(1, 5), 'm²', 'cm²', 10000]]); return ein('Rechne um!', t[0] * t[3], { vor: `${t[0]} ${t[1]} =`, nach: t[2], hilfe: 'Bei Flächenmaßen ist die Umrechnungszahl 100: 1 m² = 100 dm², 1 a = 100 m², 1 ha = 100 a, 1 km² = 100 ha.' }); } },
      { id: 'm4-zeitspanne', titel: 'Zeitspannen', erzeuge: () => { const s1 = h.zz(7, 15), m1 = h.waehle([0, 10, 15, 20, 30, 40, 45]), d = h.waehle([25, 35, 45, 50, 65, 75, 90, 105, 125]); const e = s1 * 60 + m1 + d; return ein(`Von ${uhrText(s1, m1)} bis ${uhrText(Math.floor(e / 60), e % 60)}: Wie viele Minuten sind das?`, d, { nach: 'min', bild: '⏱️', hilfe: 'Rechne zuerst bis zur vollen Stunde, dann weiter.' }); } },
      { id: 'm4-hohlmass', titel: 'Liter und Hektoliter', erzeuge: () => { const t = h.waehle([[h.zz(1, 9), 'hℓ', 'ℓ', 100], [h.zz(1, 9), 'ℓ', 'mℓ', 1000], [h.zz(2, 9) * 100, 'ℓ', 'hℓ', .01], [h.zz(2, 9) * 1000, 'mℓ', 'ℓ', .001]]); return ein('Rechne um!', Math.round(t[0] * t[3]), { vor: `${Z(t[0])} ${t[1]} =`, nach: t[2], hilfe: '1 hℓ = 100 ℓ · 1 ℓ = 1000 mℓ' }); } },
    ] },
    { id: 'm4-flaeche', titel: 'Fläche und Umfang', symbol: '🟨', bereich: 'Ebene und Raum', uebungen: [
      { id: 'm4-kaestchen', titel: 'Kästchen zählen', erzeuge: () => { const a = h.zz(2, 8), b = h.zz(2, 6); return ein('Jedes Kästchen ist 1 cm². Wie groß ist die gelbe Fläche?', a * b, { nach: 'cm²', bild: Bild.raster(a, b), hilfe: `Eine Reihe hat ${a} Kästchen, es gibt ${b} Reihen: ${a} · ${b}` }); } },
      { id: 'm4-flaecheninhalt', titel: 'Flächeninhalt berechnen', erzeuge: () => { const a = h.zz(3, 25), b = h.zz(2, 15), e = h.waehle(['cm', 'm']); return ein(`Ein Rechteck ist ${a} ${e} lang und ${b} ${e} breit. Wie groß ist seine Fläche?`, a * b, { nach: e + '²', hilfe: 'Fläche = Länge · Breite' }); } },
      { id: 'm4-umfang-flaeche', titel: 'Umfang oder Fläche?', erzeuge: () => { const a = h.zz(3, 12), b = h.zz(2, 10), u = Math.random() < .5; return ein(`Ein Beet ist ${a} m lang und ${b} m breit. ${u ? 'Wie lang muss der Zaun rundherum sein?' : 'Wie groß ist das Beet?'}`, u ? 2 * (a + b) : a * b, { nach: u ? 'm' : 'm²', bild: u ? '🚧' : '🌷', hilfe: 'Zaun rundherum = Umfang (alle Seiten zusammen). Wie groß = Fläche (Länge · Breite).' }); } },
      { id: 'm4-netze', titel: 'Würfelnetze', erzeuge: () => {
        const gut = [[[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]], [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 3]], [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 2]], [[0, 0], [0, 1], [1, 1], [1, 2], [1, 3], [2, 3]], [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2], [2, 3]], [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]]];
        const schlecht = [[[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1]], [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [0, 2]], [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]], [[0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [1, 3]], [[0, 0], [1, 0], [1, 1], [1, 2], [0, 2], [2, 1]]];
        const ok = Math.random() < .5, n = h.waehle(ok ? gut : schlecht); const g = 40;
        let s = ''; for (const [r, c] of n) s += `<rect x="${10 + c * g}" y="${10 + r * g}" width="${g}" height="${g}" fill="#ffd84a" stroke="#c99a00" stroke-width="3"/>`;
        return { typ: 'stimmt', frage: 'Kann man aus diesem Netz einen Würfel falten?', aussage: 'Daraus kann man einen Würfel falten.', bild: Bild.svg(230, 150, s), richtig: ok, hilfe: 'Ein Würfelnetz hat 6 Quadrate; beim Falten darf sich keine Fläche doppelt überlappen und keine fehlen.' };
      } },
    ] },
    { id: 'm4-schluss', titel: 'Schlussrechnung', symbol: '🛍️', bereich: 'Operationen', uebungen: [
      { id: 'm4-schlussrechnung', titel: 'Schlussrechnungen', erzeuge: () => { const t = h.waehle([['Hefte', '€', '📒'], ['Semmeln', '€', '🥖'], ['Kinokarten', '€', '🎟️']]); const ein1 = h.zz(2, 9), n = h.zz(2, 6), m = h.zz(2, 9); return ein(`${n} ${t[0]} kosten ${n * ein1} ${t[1]}. Wie viel kosten ${m} ${t[0]}?`, m * ein1, { nach: t[1], bild: t[2], hilfe: `Zuerst ausrechnen, was 1 kostet: ${n * ein1} : ${n} = ${ein1}. Dann · ${m}.` }); } },
      { id: 'm4-massstab', titel: 'Pläne und Maßstab', erzeuge: () => { const m = h.waehle([2, 5, 10, 100]), cm = h.zz(2, 9); return ein(`Auf dem Plan ist 1 cm in Wirklichkeit ${m} m. Ein Weg ist auf dem Plan ${cm} cm lang. Wie lang ist er wirklich?`, m * cm, { nach: 'm', bild: '🗺️' }); } },
      { id: 'm4-sach', titel: 'Sachaufgaben mit mehreren Schritten', erzeuge: () => { const k = h.waehle(kinder), v = h.zz(1, 3); if (v === 1) { const p = h.zz(3, 9), n = h.zz(3, 8), g = Math.ceil(p * n / 10) * 10 + 10; return ein(`${k} kauft ${n} Packungen Wasserfarben zu je ${p} € und zahlt mit ${g} €. Wie viel Geld bekommt ${k} zurück?`, g - p * n, { nach: '€', bild: '🎨' }); } if (v === 2) { const k1 = h.zz(18, 28), kl = h.zz(3, 6), b = h.zz(2, 4); return ein(`Eine Schule hat ${kl} Klassen mit je ${k1} Kindern. Jedes Kind bekommt ${b} Hefte. Wie viele Hefte sind das?`, k1 * kl * b, { bild: '📒' }); } const km = h.zz(3, 9) * 10, t = h.zz(2, 6); return ein(`Familie Huber fährt in den Urlaub. Sie fahren jeden Tag ${km} km mit dem Rad, ${t} Tage lang. Am letzten Tag fahren sie noch einmal 25 km. Wie viele km sind das insgesamt?`, km * t + 25, { nach: 'km', bild: '🚴' }); } },
    ] },
    { id: 'm4-daten', titel: 'Daten und Zufall', symbol: '🎲', bereich: 'Zahlen und Daten', uebungen: [
      { id: 'm4-haeufigkeit', titel: 'Häufigkeiten', erzeuge: () => { const ergebnisse = [1, 2, 3, 4, 5, 6].map(z => [String(z), h.zz(1, 9)]); const v = h.zz(1, 3); const s = ergebnisse.reduce((a, b) => a + b[1], 0); if (v === 1) return ein('Wie oft wurde insgesamt gewürfelt?', s, { bild: Bild.saeulen(ergebnisse), frage: 'Lena hat gewürfelt und die Ergebnisse aufgeschrieben. Wie oft hat sie insgesamt gewürfelt?' }); const i = h.zz(0, 5); if (v === 2) return ein(`Wie oft wurde die ${i + 1} gewürfelt?`, ergebnisse[i][1], { bild: Bild.saeulen(ergebnisse) }); const g = ergebnisse[1][1] + ergebnisse[3][1] + ergebnisse[5][1]; return ein('Wie oft wurde eine gerade Zahl (2, 4, 6) gewürfelt?', g, { bild: Bild.saeulen(ergebnisse) }); } },
      { id: 'm4-chancen', titel: 'Wo ist die Chance größer?', aufgaben: [
        ['Du willst eine rote Kugel ziehen. Aus welchem Sackerl ziehst du?', '🔴🔴🔴🔵', '🔴🔵🔵🔵'], ['Du willst eine blaue Kugel ziehen. Aus welchem Sackerl ziehst du?', '🔵🔵🔴', '🔵🔴🔴'], ['Du willst einen gelben Stern ziehen. Wo ist die Chance größer?', '⭐⭐⭐⭐⚪', '⭐⚪⚪⚪⚪'],
        ['Du willst eine grüne Kugel ziehen. Wo ist die Chance größer?', '🟢🟢🟢🔴', '🟢🔴🔴🔴'], ['Du willst eine rote Kugel ziehen. Wo ist die Chance größer?', '🔴🔴⚪', '🔴⚪⚪⚪⚪⚪'], ['Du willst einen Apfel ziehen. Wo ist die Chance größer?', '🍎🍎🍎🍐', '🍎🍐🍐🍐'],
        ['Du willst eine gerade Zahl würfeln. Ist die Chance größer als bei einer 6?', 'ja', 'nein'], ['Was würfelst du eher: eine 1 oder eine 6?', 'beides gleich oft', 'eher die 6', 'eher die 1'],
      ].map(([f, r, ...x]) => ({ typ: 'wahl', frage: f, optionen: [r, ...x], richtig: r }))
        .concat([{ typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Bei einer Münze ist Kopf genauso wahrscheinlich wie Zahl.', richtig: true }, { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Wenn du dreimal eine 6 gewürfelt hast, kommt beim nächsten Mal sicher keine 6.', richtig: false }, { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Eine 7 zu würfeln ist mit einem normalen Würfel unmöglich.', richtig: true }, { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Bei 10 roten und 1 blauen Kugel ist es sicher, dass du eine rote ziehst.', richtig: false }]) },
    ] },
  ];

  // ---------- Zusätzliche Übungen (Erweiterung) ----------
  const dazu = (liste, themaId, uebungen) => { const t = liste.find(x => x.id === themaId); t.uebungen.push(...uebungen); };
  const folge = (start, schritt, n = 5) => Array.from({ length: n }, (_, i) => start + i * schritt);
  const folgeAufgabe = (min, max, schritte) => { const sch = h.waehle(schritte); const st = sch > 0 ? h.zz(min, max - 5 * sch) : h.zz(min - 5 * sch, max); const f = folge(st, sch); return ein(`Wie geht die Zahlenfolge weiter? (${sch > 0 ? '+' : '−'}${Math.abs(sch)})`, f[4], { vor: f.slice(0, 4).map(Z).join(', ') + ',', vorlesen: 'Wie geht die Zahlenfolge weiter?' }); };
  const WUERFEL = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  const kette = (start, schritte) => { let w = start; const t = [String(start)]; for (const x of schritte) { w += x; t.push((x >= 0 ? '+ ' : '− ') + Math.abs(x)); } return { text: t.join(' → '), w }; };

  // ---------- Malreihen in Gruppen (Wunsch der Lehrerin): 0/1/2/10 · 3/4 · 5/6 · 7/8/9 ----------
  const MALGRUPPEN = [
    { key: '0-1-2-10', reihen: [0, 1, 2, 10], titel: '1×1: 0, 1, 2, 10', symbol: '🔟' },
    { key: '3-4', reihen: [3, 4], titel: '1×1: 3 und 4', symbol: '🍀' },
    { key: '5-6', reihen: [5, 6], titel: '1×1: 5 und 6', symbol: '🖐️' },
    { key: '7-8-9', reihen: [7, 8, 9], titel: '1×1: 7, 8, 9', symbol: '🌈' },
  ];
  const reiheName = g => g.reihen.map(r => r + 'er').join(', ').replace(/, ([^,]*)$/, ' und $1');
  // Aufgabe aus einer Reihe: b · r (in Österreich steht die Reihe meist hinten: 3 · 4 = 4er-Reihe)
  const malAus = (g, mitGeteilt) => {
    const r = h.waehle(g.reihen), b = h.zz(0, 10);
    if (mitGeteilt && r > 0 && Math.random() < .3) { const bb = h.zz(1, 10); return { t: `${bb * r} : ${r}`, e: bb }; }
    return { t: `${b} · ${r}`, e: b * r };
  };
  const dominoKette = (g, n, mitGeteilt) => {
    for (let v = 0; v < 200; v++) {
      const k = [], schon = new Set();
      while (k.length < n) { const x = malAus(g, mitGeteilt); if (schon.has(x.e) || k.some(y => y.t === x.t)) continue; if (schon.size > 60) break; schon.add(x.e); k.push(x); }
      if (k.length === n) return k;
    }
    return [{ t: '1 · 2', e: 2 }, { t: '2 · 2', e: 4 }, { t: '3 · 2', e: 6 }];
  };
  const malThemen = MALGRUPPEN.map(g => ({ id: 'm2-1x1-' + g.key, titel: g.titel, symbol: g.symbol, bereich: 'Operationen', uebungen: [
    { id: `m2-1x1-${g.key}-rechnen`, titel: `Rechnen: ${reiheName(g)}`, erzeuge: () => { const x = malAus(g, true); return rechnung(x.t, x.e); } },
    { id: `m2-1x1-${g.key}-luecke`, titel: 'Welche Zahl fehlt?', erzeuge: () => { const r = h.waehle(g.reihen.filter(x => x > 0)), b = h.zz(1, 10); return ein('Welche Zahl fehlt?', b, { vor: '', nach: `· ${r} = ${b * r}`, hilfe: `Zähle die ${r}er-Reihe: ${r}, ${2 * r}, ${3 * r} …` }); } },
    { id: `m2-1x1-${g.key}-domino`, titel: 'Rechendomino', erzeuge: () => ({ typ: 'domino', frage: 'Leg das Domino! Rechne die Aufgabe rechts und such den Stein mit dem Ergebnis.', vorlesen: 'Leg das Domino! Rechne die Aufgabe und such den Stein mit dem Ergebnis.', kette: dominoKette(g, 6, false), hilfe: 'Antippen oder mit dem Finger an die Kette ziehen.' }) },
    { id: `m2-1x1-${g.key}-memory`, titel: 'Malreihen-Memory', erzeuge: () => ({ typ: 'memory', frage: 'Finde zu jeder Rechnung das Ergebnis!', paare: dominoKette(g, 6, true).map(x => [x.t, String(x.e)]) }) },
  ] }));
  k2.splice(k2.findIndex(t => t.id === 'm2-einmaleins') + 1, 0, ...malThemen);
  dazu(k2, 'm2-einmaleins', [
    { id: 'm2-1x1-domino-alle', titel: 'Domino: alle Reihen', erzeuge: () => ({ typ: 'domino', frage: 'Leg das Domino mit allen Reihen!', kette: dominoKette({ reihen: [2, 3, 4, 5, 6, 7, 8, 9, 10] }, 7, true) }) },
  ]);
  dazu(k3, 'm3-kopfrechnen', [
    { id: 'm3-1x1-domino', titel: 'Einmaleins-Domino', erzeuge: () => ({ typ: 'domino', frage: 'Leg das Domino! Mal und geteilt gemischt.', kette: dominoKette({ reihen: [3, 4, 6, 7, 8, 9] }, 8, true) }) },
  ]);

  dazu(k1, 'm1-zahlen10', [
    { id: 'm1-wuerfel', titel: 'Würfelaugen', erzeuge: () => { const a = h.zz(1, 6), b = h.zz(1, 4); return zwahl('Wie viele Augen sind es zusammen?', a + b, nahe(a + b, 2, 2), { bild: `<div style="font-size:84px;line-height:1">${WUERFEL[a]} ${WUERFEL[b]}</div>` }); } },
  ]);
  dazu(k1, 'm1-zahlen20', [
    { id: 'm1-zahlwort20', titel: 'Zahlwörter lesen', erzeuge: () => { const n = h.zz(1, 20); return zwahl(`Welche Zahl ist „${zahlwort(n)}“?`, n, h.einige([...Array(20).keys()].map(x => x + 1).filter(x => x !== n && Math.abs(x - n) <= 4), 3)); } },
  ]);
  dazu(k1, 'm1-plusminus10', [
    { id: 'm1-tausch', titel: 'Tauschaufgaben', erzeuge: () => { const a = h.zz(1, 6), b = h.zz(1, 9 - a + 1); return ein('Tauschaufgabe: Welche Zahl fehlt?', a, { vor: `${a} + ${b} = ${b} +`, hilfe: 'Beim Plusrechnen darf man die Zahlen tauschen. Das Ergebnis bleibt gleich.' }); } },
  ]);
  dazu(k1, 'm1-rechnen20', [
    { id: 'm1-platzhalter', titel: 'Welche Zahl fehlt?', erzeuge: () => { const a = h.zz(2, 12), b = h.zz(1, 20 - a); return Math.random() < .5 ? ein('Welche Zahl fehlt?', b, { vor: `${a} +`, nach: `= ${a + b}` }) : ein('Welche Zahl fehlt?', b, { vor: `${a + b} −`, nach: `= ${a}` }); } },
  ]);
  k1.push({ id: 'm1-knobeln', titel: 'Knobeln', symbol: '🧩', bereich: 'Zahlen und Daten', uebungen: [
    { id: 'm1-zahlenraetsel', titel: 'Zahlenrätsel', erzeuge: () => { const v = h.zz(1, 3); if (v === 1) { const a = h.zz(2, 15), d = h.zz(1, 4); return ein(`Ich bin um ${d} größer als ${a}. Welche Zahl bin ich?`, a + d, { bild: '🤔' }); } if (v === 2) { const a = h.zz(6, 20), d = h.zz(1, 5); return ein(`Ich bin um ${d} kleiner als ${a}. Welche Zahl bin ich?`, a - d, { bild: '🤔' }); } const a = h.zz(1, 9); return ein(`Ich liege genau zwischen ${a} und ${a + 2}. Welche Zahl bin ich?`, a + 1, { bild: '🤔' }); } },
    { id: 'm1-folgen', titel: 'Zahlenfolgen', erzeuge: () => folgeAufgabe(0, 20, [1, 2, -1, -2]) },
    { id: 'm1-memory', titel: 'Zahl und Menge', erzeuge: () => ({ typ: 'memory', frage: 'Finde zu jeder Zahl die passende Menge!', paare: h.einige([1, 2, 3, 4, 5, 6, 7, 8], 5).map(n => [String(n), '●'.repeat(n)]) }) },
  ] });

  dazu(k2, 'm2-zahlen100', [
    { id: 'm2-gerade', titel: 'Gerade oder ungerade?', erzeuge: () => { const z = new Set(); while (z.size < 6) z.add(h.zz(1, 99)); return { typ: 'zuordnen', frage: 'Ist die Zahl gerade oder ungerade?', gruppen: ['gerade', 'ungerade'], elemente: [...z].map(n => [String(n), n % 2 ? 'ungerade' : 'gerade']), hilfe: 'Gerade Zahlen enden auf 0, 2, 4, 6 oder 8.' }; } },
    { id: 'm2-folgen', titel: 'Zahlenfolgen', erzeuge: () => folgeAufgabe(0, 100, [2, 5, 10, 3, -2, -5, -10]) },
  ]);
  dazu(k2, 'm2-plusminus100', [
    { id: 'm2-platzhalter', titel: 'Welche Zahl fehlt?', erzeuge: () => { const a = h.zz(11, 60), b = h.zz(5, 99 - a); return Math.random() < .5 ? ein('Welche Zahl fehlt?', b, { vor: `${a} +`, nach: `= ${a + b}` }) : ein('Welche Zahl fehlt?', b, { vor: `${a + b} −`, nach: `= ${a}` }); } },
    { id: 'm2-rechenkette', titel: 'Rechenketten', erzeuge: () => { const st = h.zz(10, 40); const sch = [h.waehle([10, 20, 5, 7]), -h.waehle([5, 3, 10, 8]), h.waehle([10, 4, 6, 20])]; const k = kette(st, sch); return ein('Rechne die Kette Schritt für Schritt!', k.w, { vor: k.text + ' =' }); } },
    { id: 'm2-verdoppeln', titel: 'Verdoppeln und halbieren', erzeuge: () => Math.random() < .5 ? (a => ein(`Verdopple ${a}!`, 2 * a))(h.zz(5, 50)) : (a => ein(`Die Hälfte von ${a} ist …`, a / 2))(2 * h.zz(5, 50)) },
  ]);
  dazu(k2, 'm2-einmaleins', [
    { id: 'm2-1x1-luecke', titel: 'Welche Zahl fehlt?', erzeuge: () => { const a = h.zz(2, 10), b = h.zz(1, 10); return ein('Welche Zahl fehlt?', b, { vor: `${a} ·`, nach: `= ${a * b}`, hilfe: `Denk an die ${a}er-Reihe.` }); } },
    { id: 'm2-1x1-stimmt', titel: 'Richtig gerechnet?', erzeuge: () => { const a = h.zz(2, 10), b = h.zz(2, 10), ok = Math.random() < .5; const e = ok ? a * b : a * b + h.waehle([-a, a, 1, -1, 2]); return { typ: 'stimmt', frage: 'Hat Ziffi richtig gerechnet?', aussage: `${a} · ${b} = ${e}`, richtig: ok, bild: '🧮' }; } },
  ]);
  dazu(k2, 'm2-geld', [
    { id: 'm2-wechselgeld', titel: 'Wechselgeld', erzeuge: () => { const preis = h.zz(2, 19) * 5; const ding = h.waehle([['eine Breze', '🥨'], ['ein Eis', '🍦'], ['einen Apfel', '🍎'], ['einen Radiergummi', '🧽'], ['ein Sackerl Gummibärchen', '🍬']]); return ein(`Du kaufst ${ding[0]} um ${preis} Cent und zahlst mit 1 Euro. Wie viel bekommst du zurück?`, 100 - preis, { nach: 'c', bild: ding[1] }); } },
  ]);
  dazu(k2, 'm2-uhr', [
    { id: 'm2-zeitspanne', titel: 'Wie lange dauert es?', erzeuge: () => { if (Math.random() < .5) { const a = h.zz(1, 9), d = h.zz(1, 3); return ein(`Von ${a} Uhr bis ${a + d} Uhr. Wie viele Stunden sind das?`, d, { nach: 'h', bild: '⏳' }); } const a = h.zz(1, 11), m = h.waehle([15, 30]); return ein(`Von ${uhrText(a, 0)} bis ${uhrText(a, m)}. Wie viele Minuten sind das?`, m, { nach: 'min', bild: '⏳' }); } },
  ]);
  k2.push({ id: 'm2-knobeln', titel: 'Knobeln', symbol: '🧩', bereich: 'Zahlen und Daten', uebungen: [
    { id: 'm2-zahlenraetsel', titel: 'Zahlenrätsel', erzeuge: () => { const v = h.zz(1, 3); if (v === 1) { const z = h.zz(1, 9), e = h.zz(0, 9); return ein(`Ich habe ${z} Zehner und ${e} Einer. Welche Zahl bin ich?`, 10 * z + e, { bild: '🤔' }); } if (v === 2) { const a = h.zz(2, 9); return ein(`Wenn du mich verdoppelst, kommt ${2 * a * 5} heraus. Welche Zahl bin ich?`, a * 5, { bild: '🤔' }); } const n = h.zz(12, 98); return ein(`Ich bin der Nachbar von ${n} und größer als ${n}. Welche Zahl bin ich?`, n + 1, { bild: '🤔' }); } },
    { id: 'm2-1x1-memory', titel: 'Einmaleins-Memory', erzeuge: () => { const s = new Set(), p = []; while (p.length < 6) { const a = h.zz(2, 9), b = h.zz(2, 9); if (s.has(a * b)) continue; s.add(a * b); p.push([`${a} · ${b}`, String(a * b)]); } return { typ: 'memory', frage: 'Finde zu jeder Malrechnung das Ergebnis!', paare: p }; } },
  ] });

  dazu(k3, 'm3-zahlen1000', [
    { id: 'm3-folgen', titel: 'Zahlenfolgen', erzeuge: () => folgeAufgabe(0, 1000, [25, 50, 100, 20, -50, -100, -25]) },
    { id: 'm3-nachbarn', titel: 'Nachbarzehner und -hunderter', erzeuge: () => { let n = h.zz(101, 989); if (n % 10 === 0) n++; const v = h.zz(1, 4); const [t, r] = v === 1 ? [`Welcher Zehner liegt vor ${n}?`, Math.floor(n / 10) * 10] : v === 2 ? [`Welcher Zehner liegt nach ${n}?`, Math.ceil(n / 10) * 10] : v === 3 ? [`Welcher Hunderter liegt vor ${n}?`, Math.floor(n / 100) * 100] : [`Welcher Hunderter liegt nach ${n}?`, Math.ceil(n / 100) * 100]; return ein(t, r); } },
  ]);
  dazu(k3, 'm3-kopfrechnen', [
    { id: 'm3-punkt-strich', titel: 'Punkt vor Strich', erzeuge: () => { const a = h.zz(2, 30), b = h.zz(2, 9), c = h.zz(2, 9); return Math.random() < .5 ? rechnung(`${a} + ${b} · ${c}`, a + b * c, { hilfe: 'Punktrechnung (· und :) kommt vor Strichrechnung (+ und −).' }) : rechnung(`${b} · ${c} − ${Math.min(a, b * c)}`, b * c - Math.min(a, b * c), { hilfe: 'Zuerst mal, dann minus.' }); } },
    { id: 'm3-rechenkette', titel: 'Rechenketten', erzeuge: () => { const st = h.zz(2, 9); const k1 = st * h.zz(2, 9); const sch = [h.waehle([100, 250, 50]), -h.waehle([30, 75, 120])]; const k = kette(k1, sch); return ein('Rechne die Kette!', k.w, { vor: `${st} · ${k1 / st} → ${k.text.split(' → ').slice(1).join(' → ')} =` }); } },
  ]);
  dazu(k3, 'm3-groessen', [
    { id: 'm3-mehrnamig', titel: 'Mehrnamige Größen', erzeuge: () => { const t = h.waehle([['m', 'cm', 100, 99], ['kg', 'dag', 100, 99], ['km', 'm', 1000, 999], ['h', 'min', 60, 59], ['€', 'c', 100, 99]]); const a = h.zz(1, 9), b = h.zz(1, t[3]); return ein('Rechne um!', a * t[2] + b, { vor: `${a} ${t[0]} ${b} ${t[1]} =`, nach: t[1] }); } },
    { id: 'm3-einheit', titel: 'Welche Einheit passt?', aufgaben: [
      ['Ein Schulweg ist 2 … lang.', 'km', ['km', 'm', 'cm', 'mm']], ['Ein Radiergummi ist 4 … lang.', 'cm', ['km', 'm', 'cm', 'mm']], ['Eine Ameise ist 5 … lang.', 'mm', ['km', 'm', 'cm', 'mm']], ['Das Klassenzimmer ist 8 … lang.', 'm', ['km', 'm', 'cm', 'mm']],
      ['Ein Elefant wiegt 5 …', 't', ['t', 'kg', 'dag', 'g']], ['Ein Sack Erdäpfel wiegt 5 …', 'kg', ['t', 'kg', 'dag', 'g']], ['Eine Tafel Schokolade wiegt 10 …', 'dag', ['t', 'kg', 'dag', 'g']], ['Ein Gummibärchen wiegt 2 …', 'g', ['t', 'kg', 'dag', 'g']],
      ['In eine Badewanne passen 150 …', 'ℓ', ['ℓ', 'mℓ']], ['In einen Löffel passen 5 …', 'mℓ', ['ℓ', 'mℓ']], ['Ein Fußballspiel dauert 90 …', 'min', ['h', 'min', 's']], ['Ein Schultag dauert 5 …', 'h', ['h', 'min', 's']],
      ['Ein Lied dauert 3 …', 'min', ['h', 'min', 's']], ['Ein Blinzeln dauert weniger als 1 …', 's', ['h', 'min', 's']], ['Eine Busfahrt nach Wien dauert 2 …', 'h', ['h', 'min', 's']], ['Der Großglockner ist fast 4 … hoch.', 'km', ['km', 'm', 'cm', 'mm']],
    ].map(([f, r, o]) => ({ typ: 'wahl', frage: f, optionen: o, fest: true, richtig: r })) },
  ]);
  dazu(k3, 'm3-geometrie', [
    { id: 'm3-umfang-rueckwaerts', titel: 'Seite aus dem Umfang', erzeuge: () => { const a = h.zz(2, 15); return ein(`Ein Quadrat hat einen Umfang von ${4 * a} cm. Wie lang ist eine Seite?`, a, { nach: 'cm', hilfe: 'Ein Quadrat hat 4 gleich lange Seiten: Umfang : 4' }); } },
  ]);
  dazu(k3, 'm3-sachaufgaben', [
    { id: 'm3-wechselgeld', titel: 'Einkaufen mit Komma', erzeuge: () => { const c = h.zz(11, 95) * 5, g = c < 500 ? 500 : 1000; const r = g - c; return ein(`Du kaufst um ${h.komma(c / 100)} € ein und zahlst mit ${g / 100} €. Wie viel bekommst du zurück?`, [h.komma(r / 100), (r / 100).toString().replace('.', ',')], { nach: '€', bild: '🛒', hilfe: 'Rechne in Cent: 1 € = 100 c.' }); } },
  ]);
  k3.push({ id: 'm3-knobeln', titel: 'Knobeln', symbol: '🧩', bereich: 'Zahlen und Daten', uebungen: [
    { id: 'm3-zahlenraetsel', titel: 'Zahlenrätsel', erzeuge: () => { const v = h.zz(1, 3); if (v === 1) { const H = h.zz(1, 9), z = h.zz(0, 9), e = h.zz(0, 9); return ein(`Ich habe ${H} Hunderter, ${z} Zehner und ${e} Einer. Wer bin ich?`, 100 * H + 10 * z + e, { bild: '🤔' }); } if (v === 2) { const a = h.zz(2, 9), b = h.zz(2, 9); return ein(`Wenn du mich mit ${a} malnimmst, kommt ${a * b} heraus. Wer bin ich?`, b, { bild: '🤔' }); } const a = h.zz(100, 900); return ein(`Ich bin um 100 größer als ${a}. Wer bin ich?`, a + 100, { bild: '🤔' }); } },
    { id: 'm3-teilbar', titel: 'Teilbar oder nicht?', erzeuge: () => { const d = h.waehle([2, 3, 4, 5, 10]); const ja = d * h.zz(3, 20); const nein = h.nahe(ja, 3, 3, 1).filter(x => x % d); return zwahl(`Welche Zahl kann man ohne Rest durch ${d} teilen?`, ja, nein, { hilfe: `Denk an die ${d}er-Reihe.` }); } },
  ] });

  dazu(k4, 'm4-million', [
    { id: 'm4-zerlegen', titel: 'Zahlen zerlegen', erzeuge: () => { const n = h.zz(100000, 999999), s = String(n); const teile = [...s].map((c, i) => +c * 10 ** (5 - i)); const i = h.zz(1, 4); const anzeige = teile.map((t, k) => k === i ? '?' : Z(t)).join(' + '); return ein(`${Z(n)} = ${anzeige}. Welche Zahl gehört zum „?“`, teile[i], { vorlesen: 'Zerlege die Zahl. Welche Zahl fehlt?' }); } },
    { id: 'm4-folgen', titel: 'Zahlenfolgen', erzeuge: () => folgeAufgabe(0, 1000000, [1000, 5000, 10000, 25000, -1000, -10000, 100000]) },
  ]);
  dazu(k4, 'm4-schriftlich', [
    { id: 'm4-klammern', titel: 'Klammern und Punkt vor Strich', erzeuge: () => { const a = h.zz(2, 12), b = h.zz(2, 12), c = h.zz(2, 9); const v = h.zz(1, 3); if (v === 1) return rechnung(`(${a} + ${b}) · ${c}`, (a + b) * c, { hilfe: 'Was in der Klammer steht, rechnest du zuerst.' }); if (v === 2) return rechnung(`${a} + ${b} · ${c}`, a + b * c, { hilfe: 'Punkt vor Strich: zuerst mal, dann plus.' }); return rechnung(`${c * (a + b)} : (${a} + ${b})`, c, { hilfe: 'Zuerst die Klammer, dann teilen.' }); } },
    { id: 'm4-ueberschlag', titel: 'Überschlagen', erzeuge: () => { const a = h.zz(1100, 8900), b = h.zz(1100, 8900); const r = Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000; return zwahl(`Überschlage: ${Z(a)} + ${Z(b)} ist ungefähr …`, Z(r), [Z(r + 1000), Z(r - 1000), Z(r * 10)], { hilfe: 'Runde beide Zahlen auf Tausender und rechne dann.' }); } },
  ]);
  dazu(k4, 'm4-groessen', [
    { id: 'm4-mehrnamig', titel: 'Mehrnamige Größen', erzeuge: () => { const t = h.waehle([['kg', 'dag', 100, 99], ['t', 'kg', 1000, 999], ['h', 'min', 60, 59], ['km', 'm', 1000, 999], ['ℓ', 'mℓ', 1000, 999], ['m²', 'dm²', 100, 99]]); const a = h.zz(1, 9), b = h.zz(1, t[3]); return ein('Rechne um!', a * t[2] + b, { vor: `${a} ${t[0]} ${b} ${t[1]} =`, nach: t[1] }); } },
    { id: 'm4-zeitpunkte', titel: 'Wann ist es aus?', erzeuge: () => { const s = h.zz(8, 19), m = h.waehle([0, 10, 15, 30, 45, 50]), d = h.waehle([45, 75, 90, 95, 110, 125, 135]); const e = s * 60 + m + d; const r = uhrText(Math.floor(e / 60), e % 60); const was = h.waehle([['Ein Film', '🎬'], ['Das Fußballtraining', '⚽'], ['Die Zugfahrt', '🚆'], ['Der Ausflug', '🚌']]); return zwahl(`${was[0]} beginnt um ${uhrText(s, m)} und dauert ${Math.floor(d / 60)} h ${d % 60} min. Wann ist es aus?`, r, [uhrText(Math.floor(e / 60) + 1, e % 60), uhrText(Math.floor((e - 10) / 60), (e - 10) % 60), uhrText(Math.floor((e + 15) / 60), (e + 15) % 60)], { bild: was[1] }); } },
  ]);
  dazu(k4, 'm4-brueche', [
    { id: 'm4-bruch-gleich', titel: 'Gleich große Brüche', erzeuge: () => ({ typ: 'paare', frage: 'Verbinde Brüche, die gleich groß sind!', paare: h.einige([['1/2', '4/8'], ['1/4', '2/8'], ['3/4', '6/8'], ['1', '8/8']], 4) }) },
  ]);
  k4.push({ id: 'm4-knobeln', titel: 'Knobeln', symbol: '🧩', bereich: 'Zahlen und Daten', uebungen: [
    { id: 'm4-zahlenraetsel', titel: 'Zahlenrätsel', erzeuge: () => { const v = h.zz(1, 3); if (v === 1) { const a = h.zz(11, 99), b = h.zz(2, 9); return ein(`Ich bin das ${b}-fache von ${a}. Wer bin ich?`, a * b, { bild: '🤔' }); } if (v === 2) { const n = h.zz(10, 99) * 1000; return ein(`Ich bin um 1 000 kleiner als ${Z(n)}. Wer bin ich?`, n - 1000, { bild: '🤔' }); } const a = h.zz(2, 9), q = h.zz(11, 99); return ein(`Wenn du mich durch ${a} teilst, kommt ${q} heraus. Wer bin ich?`, a * q, { bild: '🤔' }); } },
    { id: 'm4-teilbarkeit', titel: 'Teilbarkeitsregeln', erzeuge: () => { const d = h.waehle([2, 5, 10, 3]); const ok = Math.random() < .5; let n = d * h.zz(100, 9999); if (!ok) n += h.zz(1, d - 1); return { typ: 'stimmt', frage: 'Stimmt das?', aussage: `${Z(n)} ist ohne Rest durch ${d} teilbar.`, richtig: ok, hilfe: { 2: 'Durch 2: letzte Ziffer gerade.', 5: 'Durch 5: letzte Ziffer 0 oder 5.', 10: 'Durch 10: letzte Ziffer 0.', 3: 'Durch 3: Quersumme durch 3 teilbar.' }[d] }; } },
  ] });

  // ---------- „Meine Zahl ist …“ – Rätsel mit zwei Hinweisen (Wunsch der Lehrerin) ----------
  function meineZahl(max, schritt) {
    const gr = x => x === 1 ? 'um 1' : `um ${Z(x)}`;
    for (let v = 0; v < 100; v++) {
      const art = h.zz(1, max >= 100 ? 5 : 3);
      const n = h.zz(Math.max(3, Math.round(max / 20)), max - 2);
      const a = schritt(), b = schritt();
      if (art === 1 && n - a >= 0 && n + b <= max * 1.1) return { n, t: `Meine Zahl ist ${gr(a)} größer als ${Z(n - a)} und ${gr(b)} kleiner als ${Z(n + b)}. Wie heißt meine Zahl?` };
      if (art === 2 && n + a <= max * 1.1 && n - b >= 0) return { n, t: `Meine Zahl ist ${gr(a)} kleiner als ${Z(n + a)} und ${gr(b)} größer als ${Z(n - b)}. Wie heißt meine Zahl?` };
      if (art === 3 && n % 2 === 0 && n - a >= 0) return { n, t: `Meine Zahl ist das Doppelte von ${Z(n / 2)}. Sie ist ${gr(a)} größer als ${Z(n - a)}. Wie heißt meine Zahl?` };
      if (art === 4 && n >= 10 && n < 100) { const z = Math.floor(n / 10), e = n % 10; return { n, t: `Meine Zahl hat ${z} Zehner. Sie ist ${gr(a)} größer als ${Z(n - a)}. Wie heißt meine Zahl?`.replace(` Sie ist ${gr(a)} größer als ${Z(n - a)}.`, ` Ihre Einerziffer ist ${e}.`) }; }
      if (art === 5 && n % 10 !== 0) { const unten = Math.floor(n / 10) * 10; const e = n % 10; return { n, t: `Meine Zahl liegt zwischen ${Z(unten)} und ${Z(unten + 10)}. Sie endet auf ${e}. Sie ist ${gr(a)} kleiner als ${Z(n + a)}. Wie heißt meine Zahl?` }; }
    }
    return { n: 41, t: 'Meine Zahl ist um 1 größer als 40 und um 4 kleiner als 45. Wie heißt meine Zahl?' };
  }
  const meineZahlUebung = (id, max, schritt) => ({ id, titel: 'Meine Zahl ist …', erzeuge: () => { const r = meineZahl(max, schritt); return ein(r.t, r.n, { bild: h.waehle(['🤔', '🕵️', '🔍', '❓']), hilfe: 'Rechne mit dem ersten Hinweis und prüfe mit dem zweiten, ob es stimmt.' }); } });
  dazu(k1, 'm1-knobeln', [meineZahlUebung('m1-meine-zahl', 20, () => h.zz(1, 4))]);
  dazu(k2, 'm2-knobeln', [meineZahlUebung('m2-meine-zahl', 100, () => h.waehle([1, 2, 3, 4, 5, 10, 20]))]);
  dazu(k2, 'm2-sachaufgaben', [meineZahlUebung('m2-sach-meine-zahl', 100, () => h.waehle([1, 2, 3, 4, 5, 6, 10]))]);
  dazu(k3, 'm3-knobeln', [meineZahlUebung('m3-meine-zahl', 1000, () => h.waehle([1, 5, 10, 20, 50, 100, 200]))]);
  dazu(k3, 'm3-sachaufgaben', [meineZahlUebung('m3-sach-meine-zahl', 1000, () => h.waehle([2, 9, 11, 25, 30, 99, 101]))]);
  dazu(k4, 'm4-knobeln', [meineZahlUebung('m4-meine-zahl', 100000, () => h.waehle([1, 10, 100, 1000, 500, 2500, 10000]))]);

  // ---------- Ergänzungen nach dem ANTON-Vergleich ----------
  // Rechnen und Ausmalen: Bilder (5 × 5), jeder Buchstabe eine Farbe
  const AUSMAL_BILDER = [
    { name: 'Herz', muster: ['.R.R.', 'RRRRR', 'RRRRR', '.RRR.', '..R..'], farben: { R: ['#e74c3c', 'rot'], '.': ['#cfe9ff', 'hellblau'] } },
    { name: 'Smiley', muster: ['YYYYY', 'YKYKY', 'YYYYY', 'KYYYK', 'YKKKY'], farben: { Y: ['#ffd84a', 'gelb'], K: ['#2d2a4a', 'schwarz'] } },
    { name: 'Haus', muster: ['..R..', '.RRR.', 'RRRRR', 'BYBYB', 'BBNBB'], farben: { R: ['#e74c3c', 'rot'], '.': ['#cfe9ff', 'hellblau'], B: ['#c58a4a', 'braun'], Y: ['#ffd84a', 'gelb'], N: ['#5b3a1a', 'dunkelbraun'] } },
    { name: 'Baum', muster: ['.GGG.', 'GGGGG', 'GGRGG', '..B..', 'WWBWW'], farben: { G: ['#3fae4a', 'grün'], '.': ['#cfe9ff', 'hellblau'], R: ['#e74c3c', 'rot'], B: ['#8a5a2b', 'braun'], W: ['#9be38f', 'hellgrün'] } },
    { name: 'Lernmon', muster: ['P...P', 'PPPPP', 'PWPWP', 'PPPPP', '.P.P.'], farben: { P: ['#9b8cff', 'lila'], '.': ['#fff3b0', 'hellgelb'], W: ['#ffffff', 'weiß'] } },
    { name: 'Schiff', muster: ['..W..', '..WW.', '..W..', 'RRRRR', 'BBBBB'], farben: { W: ['#ffffff', 'weiß'], '.': ['#cfe9ff', 'hellblau'], R: ['#e74c3c', 'rot'], B: ['#2d8ee6', 'blau'] } },
  ];
  // aufgabeFuer(ergebnis) liefert einen Rechenausdruck mit diesem Ergebnis; ergebnisse(n) liefert n verschiedene Ergebnisse
  const ausmalen = (ergebnisse, aufgabeFuer, frage) => () => {
    const bild = h.waehle(AUSMAL_BILDER);
    const keys = Object.keys(bild.farben);
    const werte = ergebnisse(keys.length);
    const farben = keys.map((k, i) => ({ e: werte[i], farbe: bild.farben[k][0], name: bild.farben[k][1], k }));
    const felder = bild.muster.join('').split('').map(ch => { const f = farben.find(x => x.k === ch); return { t: aufgabeFuer(f.e), e: f.e }; });
    return { typ: 'ausmalen', frage: frage || 'Rechne und male das Feld in der Farbe des Ergebnisses an. Welches Bild entsteht?', felder, spalten: 5, farben: farben.map(({ e, farbe, name }) => ({ e, farbe, name })) };
  };
  const verschieden = (n, von, bis, filter = () => true) => { const s = new Set(); let v = 0; while (s.size < n && v++ < 500) { const x = h.zz(von, bis); if (filter(x)) s.add(x); } return [...s]; };
  const plusAusdruck = (e, max) => Math.random() < .6 ? (a => `${a} + ${e - a}`)(h.zz(0, e)) : (b => `${e + b} − ${b}`)(h.zz(1, Math.max(1, max - e)));
  const malAusdruck = e => { const t = []; for (let a = 1; a <= 10; a++) if (e % a === 0 && e / a <= 10) t.push(a); const a = h.waehle(t); return e <= 10 && e * a <= 100 && Math.random() < .4 ? `${e * a} : ${a}` : `${a} · ${e / a}`; };
  const PRODUKTE = [12, 16, 18, 20, 24, 30, 36, 40, 8, 10, 14, 15, 21, 27, 28, 32, 35, 42, 45, 48, 54, 56, 63, 64, 72, 6, 9, 4];
  const ROEMISCH = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  const roemisch = n => { let r = ''; for (const [w, z] of ROEMISCH) while (n >= w) { r += z; n -= w; } return r; };
  const WOCHE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];

  // 1. Klasse
  dazu(k1, 'm1-zahlen10', [
    { id: 'm1-ziffern-spuren', titel: 'Ziffern schreiben', aufgaben: '0123456789'.split('').concat(['10', '12', '15', '20', '7', '8', '9', '6']).map(z => ({ typ: 'spuren', frage: `Spure die Zahl ${z} nach!`, zeichen: z })) },
  ]);
  dazu(k1, 'm1-zahlen20', [
    { id: 'm1-gerade20', titel: 'Gerade oder ungerade?', erzeuge: () => ({ typ: 'zuordnen', frage: 'Gerade oder ungerade?', gruppen: ['gerade', 'ungerade'], elemente: verschieden(6, 1, 20).map(n => [String(n), n % 2 ? 'ungerade' : 'gerade']), hilfe: 'Gerade Zahlen kann man in zwei gleiche Teile teilen: 2, 4, 6, 8, 10 …' }) },
    { id: 'm1-zehnerzahlen', titel: 'Zehnerzahlen bis 100', erzeuge: () => { const z = h.zz(1, 10); return Math.random() < .5 ? ein('Wie viele sind es?', z * 10, { bild: Bild.stellen(0, z, 0), hilfe: 'Jede Stange hat 10 Würfel.' }) : zwahl(`Welche Zehnerzahl hat ${z} Zehner?`, z * 10, [z, z + 10, (z + 1) * 10].filter(x => x !== z * 10)); } },
  ]);
  dazu(k1, 'm1-plusminus10', [
    { id: 'm1-umkehr', titel: 'Umkehraufgaben', erzeuge: () => { const a = h.zz(1, 6), b = h.zz(1, 10 - a); return ein(`${a} + ${b} = ${a + b}. Rechne umgekehrt!`, a, { vor: `${a + b} − ${b} =`, hilfe: 'Minus ist die Umkehrung von Plus.' }); } },
    { id: 'm1-nachbaraufgaben', titel: 'Nachbaraufgaben', erzeuge: () => { const a = h.zz(1, 5); const plus = Math.random() < .5; return ein(`${a} + ${a} = ${2 * a}. Dann ist …`, plus ? 2 * a + 1 : 2 * a - 1, { vor: plus ? `${a} + ${a + 1} =` : `${a} + ${a - 1} =`, hilfe: 'Eine Zahl mehr – das Ergebnis ist um 1 größer.' }); } },
  ]);
  dazu(k1, 'm1-rechnen20', [
    { id: 'm1-rechentabelle', titel: 'Rechentabellen', erzeuge: () => { const z = h.zz(1, 9), sp = verschieden(3, 1, 9, x => x + z <= 20); const i = h.zz(0, 2); return ein(`Rechentabelle: Jede Zahl + ${z}. Welche Zahl gehört ins „?“`, sp[i] + z, { bild: Bild.tabelle(['+', ...sp.map(String)], [[String(z), ...sp.map((x, k) => k === i ? '?' : String(x + z))]]) }); } },
  ]);
  dazu(k1, 'm1-formen', [
    { id: 'm1-symmetrie', titel: 'Symmetrie', erzeuge: () => { const l = Array.from({ length: 3 }, () => Array.from({ length: 4 }, () => Math.random() < .45)); const sym = Math.random() < .5; const r = l.map(z => z.slice().reverse()); if (!sym) { const y = h.zz(0, 2), x = h.zz(0, 3); r[y][x] = !r[y][x]; } return { typ: 'stimmt', frage: 'Ist das Bild an der roten Linie gespiegelt?', aussage: 'Beide Seiten sind gleich, nur gespiegelt.', bild: Bild.spiegel(l, r), richtig: sym }; } },
  ]);
  k1.push({ id: 'm1-ausmalen', titel: 'Rechnen und Ausmalen', symbol: '🎨', bereich: 'Operationen', uebungen: [
    { id: 'm1-ausmalen-10', titel: 'Plus und Minus bis 10', erzeuge: ausmalen(n => verschieden(n, 2, 10), e => plusAusdruck(e, 10)) },
    { id: 'm1-ausmalen-20', titel: 'Plus und Minus bis 20', erzeuge: ausmalen(n => verschieden(n, 8, 20), e => plusAusdruck(e, 20)) },
  ] });

  // 2. Klasse
  k2.splice(k2.findIndex(t => t.id === 'm2-plusminus100'), 0, { id: 'm2-hundert', titel: 'Hundertertafel & Co.', symbol: '💯', bereich: 'Zahlen und Daten', uebungen: [
    { id: 'm2-stellentafel', titel: 'Stellentafel', erzeuge: () => { const z = h.zz(1, 9), e = h.zz(0, 9); const v = h.zz(1, 3); if (v === 1) return ein('Welche Zahl steht in der Stellentafel?', 10 * z + e, { bild: Bild.stellentafel(['Z', 'E'], [String(z), String(e)]) }); if (v === 2) return ein(`Trage ${10 * z + e} ein: Wie viele Zehner?`, z, { bild: Bild.stellentafel(['Z', 'E'], ['?', String(e)]) }); return ein(`Trage ${10 * z + e} ein: Wie viele Einer?`, e, { bild: Bild.stellentafel(['Z', 'E'], [String(z), '?']) }); } },
    { id: 'm2-hunderterfeld', titel: 'Hunderterfeld', erzeuge: () => { const n = h.zz(11, 99); return ein('Wie viele rote Punkte sind es?', n, { bild: Bild.hunderterfeld(n), hilfe: 'Zähle zuerst die vollen Zehnerreihen, dann die Einzelnen.' }); } },
    { id: 'm2-hundertertafel', titel: 'Hundertertafel', erzeuge: () => { const v = h.zz(1, 4); let z; do { z = h.zz(12, 89); } while ((v === 3 && z % 10 === 0) || (v === 4 && z % 10 === 1)); const ziel = v === 1 ? z + 10 : v === 2 ? z - 10 : v === 3 ? z + 1 : z - 1; const t = ['direkt darunter', 'direkt darüber', 'direkt rechts daneben', 'direkt links daneben'][v - 1]; return { typ: 'tafel', frage: `Tippe die Zahl an, die ${t} der ${z} steht!`, start: 1, schritt: 1, anzahl: 100, spalten: 10, markiert: [z], richtig: ziel, hilfe: 'Darunter = 10 mehr, darüber = 10 weniger, rechts = 1 mehr, links = 1 weniger.' }; } },
    { id: 'm2-wege', titel: 'Wege auf der Hundertertafel', erzeuge: () => { const r = h.zz(1, 3), u = h.zz(1, 3); let z; do { z = h.zz(1, 100 - 10 * u); } while ((z - 1) % 10 + r > 9); return { typ: 'tafel', frage: `Starte bei ${z}. Geh ${u} Felder nach unten und ${r} nach rechts. Wo landest du?`, start: 1, schritt: 1, anzahl: 100, spalten: 10, markiert: [z], leer: Math.random() < .4, richtig: z + 10 * u + r, hilfe: `Nach unten: +10 pro Feld, nach rechts: +1 pro Feld. ${z} + ${10 * u} + ${r}` }; } },
    { id: 'm2-schaetzen-punkte', titel: 'Schätzen', erzeuge: () => { const n = h.waehle([10, 20, 30, 50, 70, 90]) + h.zz(-3, 3); const r = Math.round(n / 10) * 10; const o = [10, 30, 50, 70, 90].filter(x => x !== r); return zwahl('Schätze: Ungefähr wie viele Punkte sind es?', `ungefähr ${r}`, h.einige(o, 2).map(x => `ungefähr ${x}`), { bild: Bild.streuung(n) }); } },
    { id: 'm2-ungleichungen', titel: 'Größer, kleiner, gleich?', erzeuge: () => { const a = h.zz(10, 60), b = h.zz(2, 30); const l = a + b; const r = l + h.waehle([-3, -1, 0, 1, 2, 5]); const re = Math.random() < .5 ? String(r) : `${r - 10} + 10`; return { typ: 'luecke', frage: 'Welches Zeichen passt?', satz: `${a} + ${b} __ ${re}`, optionen: ['<', '>', '='], fest: true, richtig: l < r ? '<' : l > r ? '>' : '=', hilfe: 'Rechne zuerst beide Seiten aus und vergleiche dann.' }; } },
  ] });
  dazu(k2, 'm2-plusminus100', [
    { id: 'm2-rechenvorteile', titel: 'Geschickt rechnen', erzeuge: () => { const a = h.waehle([19, 29, 39, 49, 59, 18, 28, 38]), b = h.zz(11, 99 - a - 2); const rund = Math.ceil(a / 10) * 10; return ein(`Rechne geschickt: ${a} + ${b} = ${rund} + ${b} − ${rund - a}`, a + b, { vor: `${a} + ${b} =`, hilfe: `${a} ist fast ${rund}. Rechne ${rund} + ${b} und zieh dann ${rund - a} ab.` }); } },
  ]);
  dazu(k2, 'm2-teilen', [
    { id: 'm2-rest', titel: 'Teilen mit Rest', erzeuge: () => { const d = h.zz(2, 5), q = h.zz(1, 9), r = h.zz(1, d - 1), n = d * q + r; return zwahl(`${n} Zuckerl werden auf ${d} Kinder verteilt. Jedes bekommt gleich viele. Wie viele bekommt jedes, und wie viele bleiben übrig?`, `${q}, Rest ${r}`, [`${q + 1}, Rest ${r}`, `${q}, Rest ${r + d}`, `${q - 1 >= 0 ? q - 1 : q + 2}, Rest ${r}`], { bild: '🍬'.repeat(Math.min(n, 30)) }); } },
    { id: 'm2-aufgabenfamilie', titel: 'Aufgabenfamilien', erzeuge: () => { const a = h.zz(2, 9), b = h.zz(2, 9); return { typ: 'zuordnen', frage: `Gehört die Rechnung zur Familie ${a}, ${b} und ${a * b}?`, gruppen: ['gehört dazu', 'gehört nicht dazu'], elemente: h.mischen([[`${a} · ${b} = ${a * b}`, 'gehört dazu'], [`${b} · ${a} = ${a * b}`, 'gehört dazu'], [`${a * b} : ${a} = ${b}`, 'gehört dazu'], [`${a * b} : ${b} = ${a}`, 'gehört dazu'], [`${a} + ${b} = ${a + b}`, 'gehört nicht dazu'], [`${a * b} − ${a} = ${a * b - a}`, 'gehört nicht dazu']]) }; } },
  ]);
  dazu(k2, 'm2-einmaleins', [
    { id: 'm2-quadratzahlen', titel: 'Quadratzahlen', erzeuge: () => { const a = h.zz(1, 10); return Math.random() < .6 ? rechnung(`${a} · ${a}`, a * a, { bild: `<div style="font-size:20px;line-height:1">${Array.from({ length: Math.min(a, 6) }, () => '🟦'.repeat(Math.min(a, 6))).join('<br>')}</div>`, hilfe: 'Quadratzahlen: eine Zahl mal sich selbst.' }) : ein(`Welche Zahl mal sich selbst ergibt ${a * a}?`, a); } },
  ]);
  dazu(k2, 'm2-uhr', [
    { id: 'm2-kalender', titel: 'Kalender', erzeuge: () => { const v = h.zz(1, 3); if (v === 1) { const t = h.zz(0, 6), d = h.zz(1, 6); return zwahl(`Heute ist ${WOCHE[t]}. Welcher Tag ist in ${d} Tagen?`, WOCHE[(t + d) % 7], h.einige(WOCHE.filter(x => x !== WOCHE[(t + d) % 7]), 3), { bild: '📅' }); } if (v === 2) { const w = h.zz(1, 4); return ein(`Wie viele Tage haben ${w} Wochen?`, 7 * w, { nach: 'Tage', bild: '📅' }); } const m = h.waehle([['Jänner', 31], ['Feber', 28], ['März', 31], ['April', 30], ['Mai', 31], ['Juni', 30], ['September', 30], ['November', 30], ['Dezember', 31]]); return zwahl(`Wie viele Tage hat der ${m[0]}? (kein Schaltjahr)`, m[1], [28, 30, 31].filter(x => x !== m[1]), { bild: '📅', hilfe: 'Knöchel-Trick: Monate auf dem Knöchel haben 31 Tage.' }); } },
  ]);
  dazu(k2, 'm2-geometrie', [
    { id: 'm2-wuerfelbau', titel: 'Bauen mit Würfeln', erzeuge: () => { const t = Array.from({ length: h.zz(2, 4) }, () => h.zz(1, 4)); return ein('Aus wie vielen Würfeln ist das gebaut?', t.reduce((a, b) => a + b, 0), { bild: Bild.wuerfelbau(t) }); } },
    { id: 'm2-lage', titel: 'Wo ist was?', erzeuge: () => { const t = h.einige(['🐶', '🐱', '🐭', '🐰', '🐸', '🐻', '🐷', '🦊', '🐼'], 9); const i = h.zz(0, 8), r = Math.floor(i / 3), c = i % 3; const fr = []; if (r > 0) fr.push(['unter', t[i - 3]]); if (r < 2) fr.push(['über', t[i + 3]]); if (c > 0) fr.push(['rechts neben', t[i - 1]]); if (c < 2) fr.push(['links neben', t[i + 1]]); const [w, ref] = h.waehle(fr); return zwahl(`Welches Tier ist direkt ${w} ${ref}?`, t[i], h.einige(t.filter(x => x !== t[i] && x !== ref), 3), { bild: `<div style="font-size:44px;line-height:1.2">${[0, 1, 2].map(z => t.slice(z * 3, z * 3 + 3).join(' ')).join('<br>')}</div>` }); } },
  ]);
  k2.push({ id: 'm2-ausmalen', titel: 'Rechnen und Ausmalen', symbol: '🎨', bereich: 'Operationen', uebungen: [
    { id: 'm2-ausmalen-100', titel: 'Plus und Minus bis 100', erzeuge: ausmalen(n => verschieden(n, 20, 99), e => plusAusdruck(e, 100)) },
    { id: 'm2-ausmalen-1x1', titel: 'Einmaleins', erzeuge: ausmalen(n => h.einige(PRODUKTE, n), malAusdruck) },
  ] });

  // 3. Klasse
  dazu(k3, 'm3-zahlen1000', [
    { id: 'm3-tausendertafel', titel: 'Tausendertafel', erzeuge: () => { const v = h.zz(1, 4); let z; do { z = h.zz(12, 89) * 10; } while ((v === 3 && z % 100 === 0) || (v === 4 && z % 100 === 10)); const ziel = v === 1 ? z + 100 : v === 2 ? z - 100 : v === 3 ? z + 10 : z - 10; const t = ['direkt darunter', 'direkt darüber', 'direkt rechts daneben', 'direkt links daneben'][v - 1]; return { typ: 'tafel', frage: `Tippe die Zahl an, die ${t} der ${z} steht!`, start: 10, schritt: 10, anzahl: 100, spalten: 10, markiert: [z], richtig: ziel, hilfe: 'In der Tausendertafel: darunter +100, rechts +10.' }; } },
    { id: 'm3-zahlwoerter', titel: 'Zahlwörter', erzeuge: () => { const n = h.zz(101, 999); const r = zahlwort(n); const f = [zahlwort(n + 10 > 999 ? n - 10 : n + 10), zahlwort(Number(String(n).split('').reverse().join('')) || n + 1), zahlwort(n + 100 > 999 ? n - 100 : n + 100)].filter(x => x !== r); return Math.random() < .5 ? zwahl(`Wie schreibt man ${n} in Worten?`, r, f) : zwahl(`Welche Zahl ist „${r}“?`, n, [n + 10 > 999 ? n - 10 : n + 10, Number(String(n).split('').reverse().join('')), n + 100 > 999 ? n - 100 : n + 100]); } },
    { id: 'm3-stellentafel', titel: 'Stellentafel', erzeuge: () => { const H = h.zz(1, 9), z = h.zz(0, 9), e = h.zz(0, 9); const i = h.zz(0, 2); const w = [String(H), String(z), String(e)]; const r = w[i]; w[i] = '?'; return ein(`Trage ${100 * H + 10 * z + e} in die Stellentafel ein. Was gehört ins „?“`, r, { bild: Bild.stellentafel(['H', 'Z', 'E'], w) }); } },
  ]);
  dazu(k3, 'm3-kopfrechnen', [
    { id: 'm3-rechenbegriffe', titel: 'Rechenbegriffe', erzeuge: () => { const v = h.zz(1, 5); if (v === 5) return { typ: 'paare', frage: 'Verbinde den Begriff mit der Rechenart!', paare: [['Summe', 'Plus'], ['Differenz', 'Minus'], ['Produkt', 'Mal'], ['Quotient', 'Geteilt']] }; const a = h.zz(20, 400), b = h.zz(2, 9); const [w, r] = [['Summe', a + b], ['Differenz', a - b], ['Produkt', a * b], ['Quotient', null]][v - 1]; if (v === 4) { const q = h.zz(11, 99); return ein(`Wie groß ist der Quotient von ${q * b} und ${b}?`, q, { hilfe: 'Quotient = Ergebnis einer Geteilt-Rechnung.' }); } return ein(`Wie groß ist die ${w} von ${a} und ${b}?`, r, { hilfe: 'Summe = plus, Differenz = minus, Produkt = mal, Quotient = geteilt.' }); } },
    { id: 'm3-malkreuz', titel: 'Malkreuz', erzeuge: () => { const z = h.zz(1, 9) * 10, e = h.zz(1, 9), m = h.zz(3, 9); const w = [[String(m * z), String(m * e)]]; if (Math.random() < .5) { const i = h.zz(0, 1); const r = w[0][i]; w[0][i] = '?'; return ein(`Malkreuz für ${m} · ${z + e}: Welche Zahl gehört ins „?“`, r, { bild: Bild.malkreuz([z, e], [m], w) }); } return ein(`Malkreuz: Wie viel ist ${m} · ${z + e}?`, m * (z + e), { bild: Bild.malkreuz([z, e], [m], w), hilfe: `Zähle die Teilergebnisse zusammen: ${m * z} + ${m * e}` }); } },
    { id: 'm3-vielfache', titel: 'Vielfache und Teiler', erzeuge: () => { if (Math.random() < .5) { const d = h.zz(3, 9); const ja = d * h.zz(2, 10); return zwahl(`Welche Zahl ist ein Vielfaches von ${d}?`, ja, h.nahe(ja, 3, 4, 1).filter(x => x % d)); } const n = h.waehle([12, 18, 20, 24, 30, 36, 40, 42, 48]); const teiler = [2, 3, 4, 5, 6, 7, 8, 9].filter(x => n % x === 0); const nicht = [2, 3, 4, 5, 6, 7, 8, 9].filter(x => n % x); return zwahl(`Welche Zahl ist ein Teiler von ${n}?`, h.waehle(teiler), h.einige(nicht, 3)); } },
  ]);
  dazu(k3, 'm3-geometrie', [
    { id: 'm3-linien', titel: 'Strecke, Gerade, Strahl', erzeuge: () => { const a = h.waehle(['strecke', 'gerade', 'strahl']); const n = { strecke: 'Strecke', gerade: 'Gerade', strahl: 'Strahl' }; return zwahl('Was ist das?', n[a], Object.values(n).filter(x => x !== n[a]), { bild: Bild.linien(a), hilfe: 'Strecke: zwei Endpunkte. Strahl: ein Anfangspunkt, geht unendlich weiter. Gerade: kein Anfang und kein Ende.' }); } },
    { id: 'm3-wuerfelbau', titel: 'Bauen mit Würfeln', erzeuge: () => { const t = Array.from({ length: h.zz(3, 5) }, () => h.zz(1, 5)); return ein('Aus wie vielen Würfeln ist das gebaut?', t.reduce((a, b) => a + b, 0), { bild: Bild.wuerfelbau(t) }); } },
  ]);
  k3.push({ id: 'm3-ausmalen', titel: 'Rechnen und Ausmalen', symbol: '🎨', bereich: 'Operationen', uebungen: [
    { id: 'm3-ausmalen-1x1', titel: 'Einmaleins und Geteilt', erzeuge: ausmalen(n => h.einige(PRODUKTE, n), malAusdruck) },
    { id: 'm3-ausmalen-1000', titel: 'Rechnen bis 1000', erzeuge: ausmalen(n => verschieden(n, 12, 99).map(x => x * 10), e => Math.random() < .5 ? (a => `${a} + ${e - a}`)(h.zz(1, e / 10 - 1) * 10) : (b => `${e + b} − ${b}`)(h.zz(1, 20) * 10)) },
  ] });

  // 4. Klasse
  dazu(k4, 'm4-million', [
    { id: 'm4-10000', titel: 'Zahlen bis 10 000', erzeuge: () => { const T = h.zz(1, 9), H = h.zz(0, 9), z = h.zz(0, 9), e = h.zz(0, 9); const i = h.zz(0, 3); const w = [T, H, z, e].map(String); const r = w[i]; w[i] = '?'; return ein(`Trage ${Z(1000 * T + 100 * H + 10 * z + e)} in die Stellentafel ein. Was gehört ins „?“`, r, { bild: Bild.stellentafel(['T', 'H', 'Z', 'E'], w) }); } },
    { id: 'm4-roemisch', titel: 'Römische Zahlen', erzeuge: () => { const n = h.waehle([h.zz(1, 20), h.zz(20, 100), h.zz(100, 2030)]); const r = roemisch(n); return Math.random() < .5 ? zwahl(`Welche Zahl ist ${r}?`, n, [n + 1, n - 1 > 0 ? n - 1 : n + 2, n + 10, n + 5]) : zwahl(`Wie schreibt man ${n} mit römischen Zahlen?`, r, [roemisch(n + 1), roemisch(n + 10), roemisch(Math.max(1, n - 1))]); } },
  ]);
  dazu(k4, 'm4-schriftlich', [
    { id: 'm4-division-rest', titel: 'Dividieren mit Rest', erzeuge: () => { const d = h.zz(3, 9), q = h.zz(21, 999), r = h.zz(1, d - 1), n = d * q + r; return zwahl(`${Z(n)} : ${d} = ?`, `${q} Rest ${r}`, [`${q + 1} Rest ${r}`, `${q} Rest ${(r + 1) % d || d - 1}`, `${q - 1} Rest ${r + d}`], { hilfe: 'Der Rest muss immer kleiner als die Zahl sein, durch die du teilst.' }); } },
    { id: 'm4-malkreuz', titel: 'Malkreuz', erzeuge: () => { const a1 = h.zz(1, 9) * 10, a2 = h.zz(1, 9), b1 = h.zz(1, 4) * 10, b2 = h.zz(1, 9); const w = [[a1 * b1, a2 * b1], [a1 * b2, a2 * b2]].map(z => z.map(String)); const r = c => (a1 + a2) * (b1 + b2); if (Math.random() < .5) { const i = h.zz(0, 1), j = h.zz(0, 1); const rr = w[i][j]; w[i][j] = '?'; return ein(`Malkreuz für ${a1 + a2} · ${b1 + b2}: Welche Zahl gehört ins „?“`, rr, { bild: Bild.malkreuz([a1, a2], [b1, b2], w) }); } return ein(`Malkreuz: Wie viel ist ${a1 + a2} · ${b1 + b2}?`, r(), { bild: Bild.malkreuz([a1, a2], [b1, b2], w), hilfe: 'Zähle alle vier Teilergebnisse zusammen.' }); } },
  ]);
  dazu(k4, 'm4-flaeche', [
    { id: 'm4-parallel', titel: 'Parallel und senkrecht', erzeuge: () => { const a = h.waehle(['parallel', 'senkrecht', 'schneiden']); const n = { parallel: 'parallel', senkrecht: 'senkrecht zueinander', schneiden: 'schneiden sich schräg' }; return zwahl('Wie liegen die beiden Linien zueinander?', n[a], Object.values(n).filter(x => x !== n[a]), { bild: Bild.linien(a), hilfe: 'Parallel: immer gleicher Abstand, treffen sich nie. Senkrecht: sie bilden einen rechten Winkel.' }); } },
  ]);
  k4.push({ id: 'm4-ausmalen', titel: 'Rechnen und Ausmalen', symbol: '🎨', bereich: 'Operationen', uebungen: [
    { id: 'm4-ausmalen-gross', titel: 'Große Zahlen', erzeuge: ausmalen(n => verschieden(n, 11, 99).map(x => x * 100), e => Math.random() < .5 ? (a => `${Z(a)} + ${Z(e - a)}`)(h.zz(1, e / 100 - 1) * 100) : (b => `${Z(e * b)} : ${b}`)(h.zz(2, 9))) },
    { id: 'm4-ausmalen-punkt', titel: 'Punkt vor Strich', erzeuge: ausmalen(n => verschieden(n, 20, 99), e => { const b = h.zz(2, 9), c = h.zz(2, Math.max(2, Math.min(9, Math.floor((e - 1) / b)))); const rest = e - b * c; return rest >= 0 ? `${rest} + ${b} · ${c}` : `${e}`; }) },
  ] });

  Inhalte.fach('mathe', { 1: k1, 2: k2, 3: k3, 4: k4 });
})();
