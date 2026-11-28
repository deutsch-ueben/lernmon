// Lernmon – Musik 1.–4. Klasse. Töne erzeugt der Browser selbst (Web Audio), Noten werden gezeichnet.
'use strict';
(function () {
  // Tonnamen (deutsch, mit h) und Frequenzen
  const NOTEN = [['c', 261.63], ['d', 293.66], ['e', 329.63], ['f', 349.23], ['g', 392.0], ['a', 440.0], ['h', 493.88], ['c', 523.25], ['d', 587.33], ['e', 659.25], ['f', 698.46], ['g', 783.99]];
  // Position auf dem Notensystem (Violinschlüssel): Index in NOTEN -> Schritte über c1 (c1 = 0)
  const frq = i => NOTEN[i][1];
  const wahl = (frage, richtig, falsche, extra = {}) => Object.assign({ typ: 'wahl', frage, optionen: [richtig, ...falsche.filter(x => x !== richtig)].slice(0, 4), richtig }, extra);

  // Notensystem mit einer Note (index in NOTEN, 0 = c1)
  function notenBild(i, wert = 'viertel') {
    const unten = 100, schritt = 6; // y der unteren Linie (e1) = 100
    const y = unten - (i - 2) * schritt; // e1 hat Index 2
    let s = '';
    for (let l = 0; l < 5; l++) s += `<line x1="10" y1="${unten - l * 12}" x2="250" y2="${unten - l * 12}" stroke="#2d2a4a" stroke-width="2"/>`;
    s += `<text x="16" y="${unten + 14}" font-size="78" font-family="'Segoe UI Symbol','Noto Music','Apple Symbols',serif" fill="#2d2a4a">𝄞</text>`;
    if (i === 0) s += `<line x1="128" y1="${unten + 12}" x2="162" y2="${unten + 12}" stroke="#2d2a4a" stroke-width="2"/>`; // Hilfslinie für c1
    const voll = wert === 'viertel' || wert === 'achtel';
    s += `<ellipse cx="145" cy="${y}" rx="8.5" ry="6" transform="rotate(-20 145 ${y})" fill="${voll ? '#2d2a4a' : '#fff'}" stroke="#2d2a4a" stroke-width="2.5"/>`;
    if (wert !== 'ganze') {
      const oben = i < 6; // unter der Mittellinie: Hals nach oben
      s += oben ? `<line x1="153" y1="${y - 2}" x2="153" y2="${y - 42}" stroke="#2d2a4a" stroke-width="2.5"/>` : `<line x1="137" y1="${y + 2}" x2="137" y2="${y + 42}" stroke="#2d2a4a" stroke-width="2.5"/>`;
      if (wert === 'achtel') s += oben ? `<path d="M153 ${y - 42} q14 10 10 26" fill="none" stroke="#2d2a4a" stroke-width="3"/>` : `<path d="M137 ${y + 42} q14 -10 10 -26" fill="none" stroke="#2d2a4a" stroke-width="3"/>`;
    }
    return Bild.svg(260, 130, s);
  }
  function notenwertBild(wert) {
    const y = 60; let s = '';
    const voll = wert === 'viertel' || wert === 'achtel';
    s += `<ellipse cx="60" cy="${y}" rx="13" ry="9" transform="rotate(-20 60 ${y})" fill="${voll ? '#2d2a4a' : '#fff'}" stroke="#2d2a4a" stroke-width="3"/>`;
    if (wert !== 'ganze') s += `<line x1="72" y1="${y - 3}" x2="72" y2="${y - 55}" stroke="#2d2a4a" stroke-width="3"/>`;
    if (wert === 'achtel') s += `<path d="M72 ${y - 55} q18 12 13 34" fill="none" stroke="#2d2a4a" stroke-width="3.5"/>`;
    return Bild.svg(120, 80, s);
  }
  const WERTE = { ganze: ['ganze Note', 4], halbe: ['halbe Note', 2], viertel: ['Viertelnote', 1], achtel: ['Achtelnote', 0.5] };

  const INSTRUMENTE = [['🎻', 'Geige'], ['🎸', 'Gitarre'], ['🎹', 'Klavier'], ['🥁', 'Trommel'], ['🎺', 'Trompete'], ['🎷', 'Saxofon'], ['🪗', 'Akkordeon']];
  const GRUPPEN = { Saiteninstrument: ['Geige', 'Gitarre', 'Harfe', 'Cello', 'Kontrabass', 'Zither'], Blasinstrument: ['Trompete', 'Posaune', 'Tuba', 'Horn', 'Querflöte', 'Blockflöte', 'Klarinette', 'Oboe', 'Saxofon'], Schlaginstrument: ['Trommel', 'Pauke', 'Xylophon', 'Becken', 'Triangel', 'Tamburin'], Tasteninstrument: ['Klavier', 'Orgel', 'Keyboard', 'Cembalo'] };
  const BLAS = { Holzblasinstrument: ['Querflöte', 'Blockflöte', 'Klarinette', 'Oboe', 'Fagott', 'Saxofon'], Blechblasinstrument: ['Trompete', 'Posaune', 'Tuba', 'Horn'] };

  // Rhythmus: 'ta' = Viertel (0,5 s), 'ti' = Achtel (0,25 s)
  const RHYTHMEN = ['ta ta ta ta', 'ta ta ti-ti ta', 'ti-ti ta ta ta', 'ta ti-ti ta ta', 'ti-ti ti-ti ta ta', 'ta ta ti-ti ti-ti', 'ti-ti ta ti-ti ta', 'ta ti-ti ti-ti ta'];
  const rhythmusTon = r => r.split(' ').flatMap(x => x === 'ta' ? [['k', 0.5]] : [['k', 0.25], ['k', 0.25]]);
  const rhythmusZeichen = r => r.split(' ').map(x => x === 'ta' ? '♩' : '♫').join(' ');

  function themen(k) {
    const p = `mu${k}-`;
    const leicht = k <= 2;
    const t = [
      { id: p + 'hoch-tief', titel: 'Hoch und tief', symbol: '↕️', bereich: 'Hören', uebungen: [
        { id: p + 'hoeher', titel: 'Welcher Ton ist höher?', erzeuge: () => { const abstand = leicht ? h.zz(4, 7) : h.zz(1, 3); const a = h.zz(0, 11 - abstand); const erst = Math.random() < .5; const t1 = erst ? a + abstand : a, t2 = erst ? a : a + abstand; return { typ: 'wahl', frage: 'Hör gut zu: Welcher Ton ist höher?', ton: [[frq(t1), 0.7], [0, 0.35], [frq(t2), 0.7]], optionen: ['1️⃣ der erste', '2️⃣ der zweite'], fest: true, richtig: erst ? '1️⃣ der erste' : '2️⃣ der zweite', hilfe: 'Hohe Töne klingen hell wie ein Vogel, tiefe Töne dunkel wie ein Bär.' }; } },
        { id: p + 'richtung', titel: 'Hinauf oder hinunter?', erzeuge: () => { const n = leicht ? 4 : 5; const auf = Math.random() < .5; const st = auf ? h.zz(0, 11 - n) : h.zz(n - 1, 11); const folge = Array.from({ length: n }, (_, i) => auf ? st + i : st - i); return { typ: 'wahl', frage: 'Geht die Melodie hinauf oder hinunter?', ton: folge.map(i => [frq(i), 0.4]), optionen: ['⬆️ hinauf', '⬇️ hinunter'], fest: true, richtig: auf ? '⬆️ hinauf' : '⬇️ hinunter' }; } },
        { id: p + 'tier-ton', titel: 'Tiere und Töne', aufgaben: [['🐘', 'tief'], ['🐦', 'hoch'], ['🐻', 'tief'], ['🐭', 'hoch'], ['🦁', 'tief'], ['🐤', 'hoch'], ['🐮', 'tief'], ['🦗', 'hoch'], ['🐋', 'tief'], ['🐱', 'hoch'], ['🐸', 'tief'], ['🐝', 'hoch']].map(([b, r]) => ({ typ: 'wahl', frage: 'Macht dieses Tier eher hohe oder tiefe Töne?', bild: b, optionen: ['hoch', 'tief'], fest: true, richtig: r })) },
      ] },
      { id: p + 'lang-kurz', titel: 'Lang, kurz, laut, leise', symbol: '🔊', bereich: 'Hören', uebungen: [
        { id: p + 'lang', titel: 'Lang oder kurz?', erzeuge: () => { const lang = Math.random() < .5; return { typ: 'wahl', frage: 'Ist der Ton lang oder kurz?', ton: [[frq(h.zz(2, 9)), lang ? 1.6 : 0.25]], optionen: ['〰️ lang', '• kurz'], fest: true, richtig: lang ? '〰️ lang' : '• kurz' }; } },
        { id: p + 'laut', titel: 'Welcher Ton ist lauter?', erzeuge: () => { const erst = Math.random() < .5; const f = frq(h.zz(3, 8)); return { typ: 'wahl', frage: 'Welcher Ton ist lauter?', ton: [[f, 0.7, erst ? 1 : 0.25], [0, 0.35], [f, 0.7, erst ? 0.25 : 1]], optionen: ['1️⃣ der erste', '2️⃣ der zweite'], fest: true, richtig: erst ? '1️⃣ der erste' : '2️⃣ der zweite', hilfe: 'Stell den Ton am Gerät nicht zu leise.' }; } },
        { id: p + 'gleich', titel: 'Gleich oder verschieden?', erzeuge: () => { const n = leicht ? 3 : 4; const m = Array.from({ length: n }, () => h.zz(0, 9)); const gleich = Math.random() < .5; const m2 = m.slice(); if (!gleich) { const i = h.zz(1, n - 1); m2[i] = (m2[i] + h.waehle([2, 3, -2, -3]) + 12) % 10; } return { typ: 'stimmt', frage: 'Hör dir beide Melodien an!', aussage: 'Die beiden Melodien sind gleich.', ton: [...m.map(i => [frq(i), 0.35]), [0, 0.8], ...m2.map(i => [frq(i), 0.35])], richtig: gleich || m.join() === m2.join() }; } },
      ] },
      { id: p + 'rhythmus', titel: 'Rhythmus', symbol: '🥁', bereich: 'Rhythmus', uebungen: [
        { id: p + 'klopfen', titel: 'Wie oft wurde geklopft?', erzeuge: () => { const n = h.zz(2, leicht ? 6 : 9); return { typ: 'wahl', frage: 'Zähle mit: Wie oft hat es geklopft?', ton: Array.from({ length: n }, () => ['k', 0.45]), optionen: [n, n + 1, n - 1, n + 2].map(String), richtig: String(n) }; } },
        { id: p + 'rhythmus-erkennen', titel: 'Welcher Rhythmus?', erzeuge: () => { const r = h.waehle(RHYTHMEN); const f = h.einige(RHYTHMEN.filter(x => x !== r), leicht ? 1 : 2); return { typ: 'wahl', frage: 'Welchen Rhythmus hörst du? (♩ = ta, ♫ = ti-ti)', ton: rhythmusTon(r), optionen: [r, ...f].map(rhythmusZeichen), richtig: rhythmusZeichen(r), hilfe: '♩ ist ein langer Schlag („ta“), ♫ sind zwei schnelle Schläge („ti-ti“).' }; } },
      ] },
      { id: p + 'instrumente', titel: 'Instrumente', symbol: '🎻', bereich: 'Instrumente', uebungen: [
        { id: p + 'instrument-name', titel: 'Wie heißt das Instrument?', erzeuge: () => { const [b, n] = h.waehle(INSTRUMENTE); return wahl('Wie heißt dieses Instrument?', n, h.einige(INSTRUMENTE.filter(x => x[1] !== n), 3).map(x => x[1]), { bild: b }); } },
        { id: p + 'spielweise', titel: 'Wie spielt man es?', erzeuge: () => ({ typ: 'paare', frage: 'Wie macht man auf dem Instrument Musik? Verbinde!', paare: h.einige([['🎻 Geige', 'streichen'], ['🎸 Gitarre', 'zupfen'], ['🎺 Trompete', 'blasen'], ['🥁 Trommel', 'schlagen'], ['🎹 Klavier', 'Tasten drücken']], 4) }) },
        ...(k >= 2 ? [{ id: p + 'gruppen', titel: 'Instrumentengruppen', erzeuge: () => { const gr = h.einige(Object.keys(GRUPPEN), k >= 3 ? 3 : 2); const el = gr.flatMap(g => h.einige(GRUPPEN[g], 2).map(i => [i, g])); return { typ: 'zuordnen', frage: 'Zu welcher Gruppe gehört das Instrument?', gruppen: gr, elemente: el, hilfe: 'Saiten werden gezupft oder gestrichen, Blasinstrumente angeblasen, Schlaginstrumente geschlagen, Tasteninstrumente haben Tasten.' }; } }] : []),
        ...(k >= 3 ? [{ id: p + 'holz-blech', titel: 'Holz oder Blech?', erzeuge: () => ({ typ: 'zuordnen', frage: 'Holzblas- oder Blechblasinstrument?', gruppen: Object.keys(BLAS), elemente: Object.entries(BLAS).flatMap(([g, l]) => h.einige(l, 3).map(i => [i, g])), hilfe: 'Blechblasinstrumente haben ein Mundstück, in das man mit den Lippen „brummt“. Saxofon und Querflöte zählen zu den Holzblasinstrumenten, obwohl sie aus Metall sind.' }) }] : []),
      ] },
      { id: p + 'werke', titel: 'Musik zum Kennenlernen', symbol: '🎼', bereich: 'Musik hören', uebungen: [
        { id: p + 'peter-wolf', titel: 'Peter und der Wolf', erzeuge: () => ({ typ: 'paare', frage: 'In „Peter und der Wolf“ spielt jedes Instrument eine Figur. Verbinde!', paare: h.einige([['🐦 Vogel', 'Querflöte'], ['🦆 Ente', 'Oboe'], ['🐈 Katze', 'Klarinette'], ['👴 Großvater', 'Fagott'], ['🐺 Wolf', 'Hörner'], ['👦 Peter', 'Streicher'], ['🎯 Jäger', 'Pauken']], k <= 1 ? 3 : 4), hilfe: '„Peter und der Wolf“ ist ein musikalisches Märchen von Sergei Prokofjew.' }) },
        ...(k >= 2 ? [{ id: p + 'karneval', titel: 'Karneval der Tiere', aufgaben: [
          { typ: 'wahl', frage: 'Wer hat „Der Karneval der Tiere“ komponiert?', optionen: ['Camille Saint-Saëns', 'Wolfgang Amadeus Mozart', 'Sergei Prokofjew'], richtig: 'Camille Saint-Saëns' },
          { typ: 'wahl', frage: 'Welches Instrument spielt den Schwan?', bild: '🦢', optionen: ['Cello', 'Trompete', 'Trommel'], richtig: 'Cello' },
          { typ: 'wahl', frage: 'Welches tiefe Instrument spielt den schweren Elefanten?', bild: '🐘', optionen: ['Kontrabass', 'Querflöte', 'Triangel'], richtig: 'Kontrabass' },
          { typ: 'wahl', frage: 'Welches Instrument ruft wie ein Kuckuck aus dem Wald?', bild: '🐦', optionen: ['Klarinette', 'Tuba', 'Pauke'], richtig: 'Klarinette' },
          { typ: 'stimmt', aussage: 'Im „Karneval der Tiere“ hat jedes Tier sein eigenes Musikstück.', richtig: true },
          { typ: 'stimmt', aussage: 'Der Löwe wird mit leisen, zarten Tönen gespielt.', richtig: false },
          { typ: 'wahl', frage: 'Die Elefanten tanzen langsam. Wie klingt ihre Musik?', bild: '🐘', optionen: ['tief und schwer', 'hoch und leicht'], richtig: 'tief und schwer' },
          { typ: 'wahl', frage: 'Die Vögel flattern schnell. Wie klingt ihre Musik?', bild: '🐦', optionen: ['hoch und schnell', 'tief und langsam'], richtig: 'hoch und schnell' },
        ] }] : []),
        ...(k >= 3 ? [{ id: p + 'komponisten', titel: 'Musik aus Österreich', aufgaben: [
          { typ: 'wahl', frage: 'In welcher Stadt wurde Wolfgang Amadeus Mozart geboren?', optionen: ['Salzburg', 'Graz', 'Linz', 'Innsbruck'], richtig: 'Salzburg' },
          { typ: 'wahl', frage: 'Welche Oper hat Mozart geschrieben?', optionen: ['Die Zauberflöte', 'Peter und der Wolf', 'Der Nussknacker'], richtig: 'Die Zauberflöte' },
          { typ: 'wahl', frage: 'Wer wird „Walzerkönig“ genannt?', optionen: ['Johann Strauss (Sohn)', 'Franz Schubert', 'Joseph Haydn'], richtig: 'Johann Strauss (Sohn)' },
          { typ: 'wahl', frage: 'Welcher berühmte Walzer ist nach einem Fluss benannt?', optionen: ['An der schönen blauen Donau', 'Die Moldau', 'Wiener Blut'], richtig: 'An der schönen blauen Donau' },
          { typ: 'stimmt', aussage: 'Franz Schubert wurde in Wien geboren und schrieb viele Lieder.', richtig: true },
          { typ: 'stimmt', aussage: 'Mozart konnte schon als Kind Klavier spielen und komponieren.', richtig: true },
          { typ: 'stimmt', aussage: 'Joseph Haydn kam in Niederösterreich zur Welt.', richtig: true },
          { typ: 'stimmt', aussage: 'Mozart lebte vor 50 Jahren.', richtig: false, hilfe: 'Mozart lebte im 18. Jahrhundert, von 1756 bis 1791.' },
          { typ: 'paare', frage: 'Verbinde Komponist und Werk!', paare: [['Mozart', 'Die Zauberflöte'], ['Johann Strauss', 'Donauwalzer'], ['Prokofjew', 'Peter und der Wolf'], ['Saint-Saëns', 'Karneval der Tiere']] },
        ] }] : []),
      ] },
    ];
    if (k >= 2) t.push({ id: p + 'noten', titel: 'Noten', symbol: '🎵', bereich: 'Noten', uebungen: [
      { id: p + 'notenwerte', titel: 'Notenwerte', erzeuge: () => { const w = h.waehle(k <= 2 ? ['ganze', 'halbe', 'viertel'] : ['ganze', 'halbe', 'viertel', 'achtel']); return wahl('Welche Note ist das?', WERTE[w][0], Object.values(WERTE).map(x => x[0]).filter(x => x !== WERTE[w][0]).slice(0, k <= 2 ? 2 : 3), { bild: notenwertBild(w) }); } },
      { id: p + 'hoeher-note', titel: 'Welche Note steht höher?', erzeuge: () => { const a = h.zz(0, 11), b = h.waehle([...Array(12).keys()].filter(x => Math.abs(x - a) >= 2)); const hoeher = a > b; return { typ: 'wahl', frage: 'Welche Note klingt höher? Die linke oder die rechte?', bild: `<div style="display:flex;justify-content:center;gap:4px">${notenBild(a)}${notenBild(b)}</div>`, ton: [[frq(a), 0.6], [0, 0.3], [frq(b), 0.6]], optionen: ['⬅️ die linke', '➡️ die rechte'], fest: true, richtig: hoeher ? '⬅️ die linke' : '➡️ die rechte', hilfe: 'Je weiter oben die Note steht, desto höher klingt sie.' }; } },
      ...(k >= 3 ? [
        { id: p + 'notennamen', titel: 'Notennamen', erzeuge: () => { const i = h.zz(k >= 4 ? 0 : 2, k >= 4 ? 11 : 10); const r = NOTEN[i][0]; return wahl('Wie heißt diese Note?', r, h.einige(['c', 'd', 'e', 'f', 'g', 'a', 'h'].filter(x => x !== r), 3), { bild: notenBild(i), ton: [[frq(i), 0.8]], hilfe: 'Die unterste Linie ist das e, darüber im Zwischenraum das f, auf der 2. Linie das g. Bei uns heißt der Ton nach a nicht b, sondern h.' }); } },
        { id: p + 'notenrechnen', titel: 'Notenwerte rechnen', erzeuge: () => { const v = h.zz(1, 3); if (v === 1) return { typ: 'eingabe', tastatur: 'zahl', frage: 'Wie viele Viertelnoten dauern so lang wie eine ganze Note?', loesung: '4', bild: notenwertBild('ganze') }; if (v === 2) { const a = h.waehle(['halbe', 'viertel']), b = h.waehle(['halbe', 'viertel']); return { typ: 'eingabe', tastatur: 'zahl', frage: `Eine ${WERTE[a][0]} und eine ${WERTE[b][0]}: Wie viele Viertel dauert das zusammen?`, loesung: String(WERTE[a][1] + WERTE[b][1]) }; } return { typ: 'eingabe', tastatur: 'zahl', frage: 'Wie viele Achtelnoten dauern so lang wie eine Viertelnote?', loesung: '2', bild: notenwertBild('viertel') }; } },
      ] : []),
      ...(k >= 4 ? [{ id: p + 'schritt-sprung', titel: 'Schritt oder Sprung?', erzeuge: () => { const sprung = Math.random() < .5; const a = h.zz(0, 7), b = sprung ? a + h.zz(2, 4) : a + 1; const auf = Math.random() < .5; return { typ: 'wahl', frage: 'Geht die Melodie in einem Schritt (zum Nachbarton) oder in einem Sprung?', ton: auf ? [[frq(a), 0.6], [frq(b), 0.8]] : [[frq(b), 0.6], [frq(a), 0.8]], bild: `<div style="display:flex;justify-content:center;gap:4px">${notenBild(auf ? a : b)}${notenBild(auf ? b : a)}</div>`, optionen: ['👣 Schritt', '🦘 Sprung'], fest: true, richtig: sprung ? '🦘 Sprung' : '👣 Schritt' }; } }] : []),
    ] });
    return t;
  }

  Inhalte.fach('musik', { 1: themen(1), 2: themen(2), 3: themen(3), 4: themen(4) });
})();
