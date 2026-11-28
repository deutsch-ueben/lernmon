// Lernmon – Englisch (1.–4. Klasse), Volksschule Österreich, britisches Englisch.
// Format: siehe INHALTE-FORMAT.md. Kl. 1/2 vor allem Hören → Bild (sprache:'en' + sprich),
// ab Kl. 3 auch Lesen, kurze Sätze und Hördiktate. Eigene Inhalte.
(function () {
  'use strict';

  // ===================================================================
  // Hilfen
  // ===================================================================
  const gross = s => s.charAt(0).toUpperCase() + s.slice(1);
  const artikel = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
  // Wort = [englisch, Bild, deutsch, Satz (optional)]
  const satzVon = w => w[3] || `This is ${artikel(w[0])}.`;
  const mitSatz = (L, f) => L.map(w => [w[0], w[1], w[2], f(w)]);
  // für Übersetzungsfragen nur Wörter, die auf Deutsch anders heißen (nicht „August = August“)
  const verschieden = L => L.filter(w => w[0].toLowerCase() !== w[2].toLowerCase());

  // Farbkreis als SVG (auch Rosa und Grau eindeutig)
  const kreis = (farbe, g = 64) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="${g}" height="${g}"><circle cx="20" cy="20" r="17" fill="${farbe}" stroke="#555" stroke-width="2"/></svg>`;

  // Uhr als SVG (rot = kleiner Zeiger, blau = großer Zeiger)
  function uhr(st, mi = 0, g = 96) {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${g}" height="${g}"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#333" stroke-width="4"/>`;
    for (let i = 0; i < 12; i++) {
      const w = i * Math.PI / 6;
      if (i % 3) s += `<line x1="${(50 + 40 * Math.sin(w)).toFixed(1)}" y1="${(50 - 40 * Math.cos(w)).toFixed(1)}" x2="${(50 + 44 * Math.sin(w)).toFixed(1)}" y2="${(50 - 44 * Math.cos(w)).toFixed(1)}" stroke="#333" stroke-width="2.5"/>`;
    }
    s += '<g font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="bold" fill="#333" text-anchor="middle"><text x="50" y="18">12</text><text x="86" y="54">3</text><text x="50" y="90">6</text><text x="14" y="54">9</text></g>';
    const hw = ((st % 12) + mi / 60) * Math.PI / 6, mw = mi * Math.PI / 30;
    s += `<line x1="50" y1="50" x2="${(50 + 18 * Math.sin(hw)).toFixed(1)}" y2="${(50 - 18 * Math.cos(hw)).toFixed(1)}" stroke="#d11" stroke-width="6" stroke-linecap="round"/>`;
    s += `<line x1="50" y1="50" x2="${(50 + 28 * Math.sin(mw)).toFixed(1)}" y2="${(50 - 28 * Math.cos(mw)).toFixed(1)}" stroke="#1d5fbf" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="3.5" fill="#333"/></svg>`;
    return s;
  }

  // Zahlwörter
  const EINER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const ZEHNER = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const zahlwort = n => n === 100 ? 'one hundred' : n < 20 ? EINER[n] : ZEHNER[Math.floor(n / 10)] + (n % 10 ? '-' + EINER[n % 10] : '');
  // typische Verwechslungen (13/30, 14/41, 12/2 …)
  function verwechsel(n) {
    const r = [n + 10, n - 10, n + 1, n - 1];
    if (n >= 13 && n <= 19) r.push((n - 10) * 10);
    if (n >= 30 && n <= 90 && n % 10 === 0) r.push(n / 10 + 10);
    if (n >= 12) r.push((n % 10) * 10 + Math.floor(n / 10));
    return r;
  }
  function andere(h, n, min, max, k, extra = []) {
    const s = [];
    for (const x of h.mischen(extra)) if (x !== n && x >= min && x <= max && !s.includes(x) && s.length < k - 1) s.push(x);
    let v = 0;
    while (s.length < k && v++ < 500) { const x = h.zz(min, max); if (x !== n && !s.includes(x)) s.push(x); }
    return s;
  }
  const euro = p => zahlwort(p) + (p === 1 ? ' euro' : ' euros');

  // Kurzformen für feste Aufgaben
  const opt = (o, bild, hilfe) => Object.assign(o, bild ? { bild } : {}, hilfe ? { hilfe } : {});
  const S = (aussage, richtig, bild, hilfe) => opt({ typ: 'stimmt', frage: 'Hör zu! Stimmt das?', aussage, richtig, sprache: 'en', sprich: aussage }, bild, hilfe);
  const LU = (satz, optionen, richtig, bild, hilfe) => opt({ typ: 'luecke', frage: 'Was passt in die Lücke?', satz, optionen, richtig, sprache: 'en', sprich: satz.replace('__', '...') }, bild, hilfe);
  const HW = (sprich, optionen, richtig, frage, hilfe) => opt({ typ: 'wahl', frage: frage || 'Hör zu! Was antwortest du?', sprache: 'en', sprich, optionen, richtig }, null, hilfe);
  const TX = (text, optionen, richtig, hilfe) => opt({ typ: 'wahl', frage: text, sprache: 'en', sprich: text.replace(/\n+/g, ' '), optionen, richtig }, null, hilfe);
  const SORT = (elemente, frage, sprich) => Object.assign({ typ: 'sortieren', frage: frage || 'Bau den Satz! Tippe die Wörter der Reihe nach an.', elemente }, sprich ? { sprache: 'en', sprich } : {});
  const SATZ = (woerter) => SORT(woerter, 'Hör zu und bau den Satz!', woerter.join(' '));
  const GESPRAECH = (zeilen) => SORT(zeilen, 'Bring das Gespräch in die richtige Reihenfolge.');

  // ===================================================================
  // Erzeuger aus Wortlisten
  // ===================================================================
  const G = {
    // Hören → Bild
    hoer(h, L, o) {
      const [t, ...r] = h.einige(L, o.n || 4);
      return { typ: 'wahl', frage: o.frageHoer || 'Hör gut zu! Welches Bild passt?', sprache: 'en', sprich: o.hoerSatz ? satzVon(t) : t[0], optionen: [t, ...r].map(w => w[1]), richtig: t[1], hilfe: `${t[0]} = ${t[2]}` };
    },
    // Bild → englisches Wort
    bild(h, L, o) {
      const [t, ...r] = h.einige(L, 3);
      const q = o.fragEn || 'What is it?';
      return { typ: 'wahl', frage: q, bild: t[1], optionen: [t, ...r].map(w => w[0]), richtig: t[0], sprache: 'en', sprich: q, hilfe: `${t[0]} = ${t[2]}` };
    },
    // Satz hören, Bild anschauen: passt das?
    stimmt(h, L, o) {
      const [t, x] = h.einige(L, 2);
      const ok = Math.random() < 0.5, s = satzVon(t);
      return { typ: 'stimmt', frage: 'Hör zu und schau! Passt der Satz zum Bild?', bild: ok ? t[1] : x[1], aussage: s, sprache: 'en', sprich: s, richtig: ok,
        hilfe: ok ? `Ja! ${t[0]} = ${t[2]}` : `Nein. ${t[0]} = ${t[2]}. Auf dem Bild ist: ${x[0]} (${x[2]}).` };
    },
    // Satz lesen (ohne Vorlesen), Bild anschauen
    lesestimmt(h, L) {
      const [t, x] = h.einige(L, 2);
      const ok = Math.random() < 0.5;
      return { typ: 'stimmt', frage: 'Lies! Passt der Satz zum Bild?', bild: ok ? t[1] : x[1], aussage: satzVon(t), richtig: ok,
        hilfe: ok ? `Ja! ${t[0]} = ${t[2]}` : `Nein. ${t[0]} = ${t[2]}. Auf dem Bild ist: ${x[0]} (${x[2]}).` };
    },
    // Bild → passender Satz (lesen)
    lesesatz(h, L) {
      const [t, ...r] = h.einige(L, 3);
      return { typ: 'wahl', frage: 'Lies! Welcher Satz passt zum Bild?', bild: t[1], optionen: [t, ...r].map(satzVon), richtig: satzVon(t), hilfe: `${t[0]} = ${t[2]}` };
    },
    memory(h, L, o) {
      return { typ: 'memory', frage: 'Memory: Finde Bild und englisches Wort!', paare: h.einige(L, o.nm || 5).map(w => [w[1], w[0]]) };
    },
    bildPaare(h, L, o) {
      return { typ: 'paare', frage: 'Verbinde Bild und englisches Wort!', paare: h.einige(L, o.np || 4).map(w => [w[1], w[0]]) };
    },
    dePaare(h, L, o) {
      return { typ: 'paare', frage: 'Was passt zusammen? Englisch – Deutsch', paare: h.einige(L, o.np || 5).map(w => [w[0], w[2]]) };
    },
    deEn(h, L) {
      const t = h.waehle(verschieden(L)), r = h.einige(L.filter(w => w !== t), 2);
      return { typ: 'wahl', frage: `Was heißt „${t[2]}“ auf Englisch?`, optionen: [t, ...r].map(w => w[0]), richtig: t[0], hilfe: `${t[2]} = ${t[0]}` };
    },
    enDe(h, L) {
      const t = h.waehle(verschieden(L)), r = h.einige(L.filter(w => w !== t), 2);
      return { typ: 'wahl', frage: 'Hör zu! Was heißt das auf Deutsch?', sprache: 'en', sprich: t[0], optionen: [t, ...r].map(w => w[2]), richtig: t[2], hilfe: `${t[0]} = ${t[2]}` };
    },
    // kurzes Hördiktat (nur Kl. 3/4)
    diktat(h, L, o) {
      const K = L.filter(w => new RegExp(`^[A-Za-z]{2,${o.diktatMax || 7}}$`).test(w[0]));
      const t = h.waehle(K);
      return Object.assign({ typ: 'eingabe', frage: 'Hör gut zu und schreib das englische Wort.', sprache: 'en', sprich: t[0], tastatur: 'text',
        loesung: t[0] === gross(t[0]) ? t[0] : [t[0], gross(t[0])], hilfe: `So schreibt man es: ${t[0]}` }, t[1] ? { bild: t[1] } : {});
    },
  };
  const mix = (L, arten, o = {}) => h => G[h.waehle(arten)](h, L, o);

  // ===================================================================
  // Wortlisten
  // ===================================================================
  const HELLO1 = [['Hello!', '👋', 'Hallo!'], ['Good morning!', '🌅', 'Guten Morgen!'], ['Good night!', '🌙', 'Gute Nacht!'], ['Happy birthday!', '🎂', 'Alles Gute zum Geburtstag!'], ['Thank you!', '🙏', 'Danke!']];
  const HELLO2 = HELLO1.concat([['Merry Christmas!', '🎄', 'Frohe Weihnachten!'], ['Happy Easter!', '🐣', 'Frohe Ostern!']]);
  const PHRASES3 = [['Hello!', '', 'Hallo!'], ['Goodbye!', '', 'Auf Wiedersehen!'], ['Please.', '', 'Bitte.'], ['Thank you!', '', 'Danke!'], ['Sorry!', '', 'Entschuldigung!'], ['Good morning!', '', 'Guten Morgen!'], ['Good afternoon!', '', 'Guten Tag! (am Nachmittag)'], ['Good evening!', '', 'Guten Abend!'], ['Good night!', '', 'Gute Nacht!'], ['How are you?', '', 'Wie geht es dir?'], ["I'm fine.", '', 'Mir geht es gut.'], ['See you!', '', 'Bis bald!'], ["What's your name?", '', 'Wie heißt du?'], ['How old are you?', '', 'Wie alt bist du?']];

  const FARBE_HEX = { red: '#e53935', blue: '#1e66d0', yellow: '#fdd835', green: '#43a047', orange: '#fb8c00', pink: '#f48fb1', black: '#222222', white: '#ffffff', purple: '#8e24aa', brown: '#795548', grey: '#9e9e9e' };
  const FARBE_DE = { red: 'rot', blue: 'blau', yellow: 'gelb', green: 'grün', orange: 'orange', pink: 'rosa', black: 'schwarz', white: 'weiß', purple: 'lila', brown: 'braun', grey: 'grau' };
  const farbListe = keys => keys.map(k => [k, kreis(FARBE_HEX[k]), FARBE_DE[k], `It is ${k}.`]);
  const F1 = ['red', 'blue', 'yellow', 'green', 'orange', 'pink', 'black', 'white'];
  const F2 = F1.concat(['purple', 'brown', 'grey']);
  const COLOURS1 = farbListe(F1), COLOURS2 = farbListe(F2);
  // Dinge mit eindeutiger Farbe
  const FARBDINGE = {
    red: ['🍎', '🍓', '🍅', '🚒'], yellow: ['🍌', '🌻', '🍋', '🐥'], green: ['🥦', '🐸', '🥒', '🍀'], blue: ['💙', '👖', '🦋'],
    orange: ['🍊', '🥕', '🎃'], pink: ['🐷', '🌸', '🦩'], white: ['⛄', '🥛', '🦢'], black: ['🎱', '🎩', '🖤'],
    purple: ['🍇', '🍆', '💜'], brown: ['🐻', '🍫', '🌰'], grey: ['🐘', '🐨', '🐺'],
  };
  function farbDing(h, keys) {
    const [c, ...r] = h.einige(keys, 3);
    const ziel = h.waehle(FARBDINGE[c]);
    return { typ: 'wahl', frage: 'Hör gut zu! Was hat diese Farbe?', sprache: 'en', sprich: c, optionen: [ziel, ...r.map(k => h.waehle(FARBDINGE[k]))], richtig: ziel, hilfe: `${c} = ${FARBE_DE[c]}` };
  }
  function farbeWort(h, keys) {
    const [c, ...r] = h.einige(keys, 3);
    return { typ: 'wahl', frage: 'What colour is it?', bild: h.waehle(FARBDINGE[c]), optionen: [c, ...r], richtig: c, sprache: 'en', sprich: 'What colour is it?', hilfe: `${c} = ${FARBE_DE[c]}` };
  }

  const BODY1 = [['eyes', '👀', 'Augen', 'These are my eyes.'], ['ear', '👂', 'Ohr', 'This is my ear.'], ['nose', '👃', 'Nase', 'This is my nose.'], ['mouth', '👄', 'Mund', 'This is my mouth.'], ['hand', '✋', 'Hand', 'This is my hand.'], ['foot', '🦶', 'Fuß', 'This is my foot.'], ['leg', '🦵', 'Bein', 'This is my leg.'], ['arm', '💪', 'Arm', 'This is my arm.']];
  const BODY2 = BODY1.concat([['tooth', '🦷', 'Zahn', 'This is a tooth.'], ['tongue', '👅', 'Zunge', 'This is my tongue.'], ['finger', '☝️', 'Finger', 'This is my finger.']]);

  const FAMILY = [['mum', '👩', 'Mama', 'This is my mum.'], ['dad', '👨', 'Papa', 'This is my dad.'], ['baby', '👶', 'Baby', 'This is a baby.'], ['sister', '👧', 'Schwester', 'This is my sister.'], ['brother', '👦', 'Bruder', 'This is my brother.'], ['grandma', '👵', 'Oma', 'This is my grandma.'], ['grandpa', '👴', 'Opa', 'This is my grandpa.'], ['family', '👪', 'Familie', 'This is my family.']];

  const SCHOOL1 = [['pencil', '✏️', 'Bleistift'], ['book', '📕', 'Buch'], ['ruler', '📏', 'Lineal'], ['scissors', '✂️', 'Schere', 'These are scissors.'], ['schoolbag', '🎒', 'Schultasche'], ['crayon', '🖍️', 'Wachsmalkreide']];
  const SCHOOL2 = SCHOOL1.concat([['pen', '🖊️', 'Kugelschreiber'], ['chair', '🪑', 'Sessel'], ['teacher', '👩‍🏫', 'Lehrerin', 'This is my teacher.'], ['computer', '💻', 'Computer'], ['paper', '📄', 'Papier', 'This is paper.'], ['school', '🏫', 'Schule'], ['bin', '🗑️', 'Mistkübel']]);

  const TOYS1 = [['ball', '⚽', 'Ball'], ['teddy', '🧸', 'Teddy'], ['kite', '🪁', 'Drachen'], ['robot', '🤖', 'Roboter'], ['puzzle', '🧩', 'Puzzle'], ['balloon', '🎈', 'Luftballon'], ['house', '🏠', 'Haus'], ['bed', '🛏️', 'Bett'], ['door', '🚪', 'Tür'], ['car', '🚗', 'Auto']];
  const TOYS2 = TOYS1.concat([['train', '🚂', 'Zug'], ['drum', '🥁', 'Trommel'], ['yo-yo', '🪀', 'Jo-Jo'], ['sofa', '🛋️', 'Sofa'], ['bath', '🛁', 'Badewanne'], ['TV', '📺', 'Fernseher'], ['key', '🔑', 'Schlüssel'], ['toilet', '🚽', 'Klo']]);

  const FOOD1 = [['apple', '🍎', 'Apfel'], ['banana', '🍌', 'Banane'], ['pear', '🍐', 'Birne'], ['orange', '🍊', 'Orange'], ['strawberry', '🍓', 'Erdbeere'], ['carrot', '🥕', 'Karotte'], ['tomato', '🍅', 'Paradeiser'], ['bread', '🍞', 'Brot', 'This is bread.'], ['milk', '🥛', 'Milch', 'This is milk.'], ['cake', '🍰', 'Kuchen']];
  const FOOD2 = FOOD1.concat([['cherries', '🍒', 'Kirschen', 'These are cherries.'], ['grapes', '🍇', 'Weintrauben', 'These are grapes.'], ['lemon', '🍋', 'Zitrone'], ['watermelon', '🍉', 'Wassermelone'], ['pineapple', '🍍', 'Ananas'], ['potato', '🥔', 'Erdapfel'], ['cucumber', '🥒', 'Gurke'], ['broccoli', '🥦', 'Brokkoli', 'This is broccoli.'], ['corn', '🌽', 'Mais', 'This is corn.'], ['mushroom', '🍄', 'Schwammerl'], ['onion', '🧅', 'Zwiebel'], ['cheese', '🧀', 'Käse', 'This is cheese.'], ['egg', '🥚', 'Ei'], ['water', '💧', 'Wasser', 'This is water.'], ['juice', '🧃', 'Saft', 'This is juice.'], ['ice cream', '🍦', 'Eis']]);
  const FOOD3 = FOOD2.concat([['honey', '🍯', 'Honig', 'This is honey.'], ['butter', '🧈', 'Butter', 'This is butter.'], ['sandwich', '🥪', 'Sandwich'], ['pizza', '🍕', 'Pizza'], ['chips', '🍟', 'Pommes', 'These are chips.'], ['soup', '🍲', 'Suppe', 'This is soup.'], ['chocolate', '🍫', 'Schokolade', 'This is chocolate.'], ['sweets', '🍬', 'Zuckerl', 'These are sweets.']]);

  const ANIMALS1 = [['dog', '🐶', 'Hund'], ['cat', '🐱', 'Katze'], ['mouse', '🐭', 'Maus'], ['rabbit', '🐰', 'Hase'], ['fish', '🐟', 'Fisch'], ['bird', '🐦', 'Vogel'], ['cow', '🐮', 'Kuh'], ['pig', '🐷', 'Schwein'], ['horse', '🐴', 'Pferd'], ['duck', '🦆', 'Ente'], ['sheep', '🐑', 'Schaf'], ['lion', '🦁', 'Löwe'], ['elephant', '🐘', 'Elefant'], ['monkey', '🐵', 'Affe'], ['frog', '🐸', 'Frosch'], ['bear', '🐻', 'Bär']];
  const ANIMALS2 = ANIMALS1.concat([['hen', '🐔', 'Huhn'], ['goat', '🐐', 'Ziege'], ['tiger', '🐯', 'Tiger'], ['giraffe', '🦒', 'Giraffe'], ['snake', '🐍', 'Schlange'], ['hamster', '🐹', 'Hamster'], ['zebra', '🦓', 'Zebra'], ['owl', '🦉', 'Eule'], ['bee', '🐝', 'Biene'], ['spider', '🕷️', 'Spinne']]);
  const ANIMALS3 = ANIMALS2.concat([['crocodile', '🐊', 'Krokodil'], ['kangaroo', '🦘', 'Känguru'], ['penguin', '🐧', 'Pinguin'], ['butterfly', '🦋', 'Schmetterling'], ['snail', '🐌', 'Schnecke'], ['ladybird', '🐞', 'Marienkäfer'], ['hedgehog', '🦔', 'Igel'], ['squirrel', '🐿️', 'Eichhörnchen'], ['fox', '🦊', 'Fuchs'], ['whale', '🐳', 'Wal'], ['dolphin', '🐬', 'Delfin']]);
  const ANIMALS4 = [['lion', '🦁', 'Löwe'], ['tiger', '🐯', 'Tiger'], ['elephant', '🐘', 'Elefant'], ['giraffe', '🦒', 'Giraffe'], ['zebra', '🦓', 'Zebra'], ['monkey', '🐵', 'Affe'], ['kangaroo', '🦘', 'Känguru'], ['crocodile', '🐊', 'Krokodil'], ['snake', '🐍', 'Schlange'], ['hippo', '🦛', 'Nilpferd'], ['gorilla', '🦍', 'Gorilla'], ['camel', '🐫', 'Kamel'], ['whale', '🐳', 'Wal'], ['dolphin', '🐬', 'Delfin'], ['shark', '🦈', 'Hai'], ['octopus', '🐙', 'Krake'], ['crab', '🦀', 'Krabbe'], ['turtle', '🐢', 'Schildkröte'], ['penguin', '🐧', 'Pinguin'], ['eagle', '🦅', 'Adler'], ['bat', '🦇', 'Fledermaus']];

  const CLOTHES1 = [['T-shirt', '👕', 'T-Shirt'], ['jeans', '👖', 'Jeans', 'These are jeans.'], ['dress', '👗', 'Kleid'], ['socks', '🧦', 'Socken', 'These are socks.'], ['cap', '🧢', 'Kappe'], ['scarf', '🧣', 'Schal'], ['gloves', '🧤', 'Handschuhe', 'These are gloves.'], ['coat', '🧥', 'Mantel'], ['shoe', '👟', 'Schuh']];
  const CLOTHES2 = CLOTHES1.concat([['hat', '👒', 'Hut'], ['boot', '👢', 'Stiefel'], ['shorts', '🩳', 'kurze Hose', 'These are shorts.'], ['glasses', '👓', 'Brille', 'These are glasses.'], ['shirt', '👔', 'Hemd'], ['bikini', '👙', 'Bikini']]);

  const WEATHER1 = [['sunny', '☀️', 'sonnig', "It's sunny."], ['rainy', '🌧️', 'regnerisch', "It's rainy."], ['cloudy', '☁️', 'bewölkt', "It's cloudy."], ['snowy', '🌨️', 'es schneit', "It's snowy."], ['windy', '🌬️', 'windig', "It's windy."]];
  const WEATHER2 = WEATHER1.concat([['stormy', '⛈️', 'stürmisch, Gewitter', "It's stormy."], ['foggy', '🌫️', 'neblig', "It's foggy."], ['rainbow', '🌈', 'Regenbogen', 'This is a rainbow.']]);
  const SEASONS = [['spring', '🌷', 'Frühling', 'It is spring.'], ['summer', '🏖️', 'Sommer', 'It is summer.'], ['autumn', '🍂', 'Herbst', 'It is autumn.'], ['winter', '⛄', 'Winter', 'It is winter.']];

  const FEELINGS1 = [['happy', '😀', 'froh', 'I am happy.'], ['sad', '😢', 'traurig', 'I am sad.'], ['angry', '😠', 'wütend', 'I am angry.'], ['tired', '😴', 'müde', 'I am tired.'], ['scared', '😨', 'ängstlich', 'I am scared.']];
  const FEELINGS2 = FEELINGS1.concat([['surprised', '😲', 'überrascht', 'I am surprised.'], ['ill', '🤒', 'krank', 'I am ill.'], ['hot', '🥵', 'heiß', 'I am hot.'], ['cold', '🥶', 'kalt', 'I am cold.'], ['silly', '🤪', 'albern', 'I am silly.']]);

  const FESTE1 = [['Christmas tree', '🎄', 'Christbaum'], ['Father Christmas', '🎅', 'Weihnachtsmann', 'This is Father Christmas.'], ['present', '🎁', 'Geschenk'], ['star', '⭐', 'Stern'], ['candle', '🕯️', 'Kerze'], ['snowman', '⛄', 'Schneemann'], ['Easter egg', '🥚', 'Osterei'], ['Easter bunny', '🐰', 'Osterhase', 'This is the Easter bunny.'], ['chick', '🐣', 'Küken'], ['basket', '🧺', 'Korb']];
  const FESTE2 = FESTE1.concat([['bell', '🔔', 'Glocke'], ['angel', '👼', 'Engel'], ['reindeer', '🦌', 'Rentier'], ['biscuit', '🍪', 'Keks'], ['flower', '🌷', 'Blume'], ['lamb', '🐑', 'Lamm']]);
  const FESTE4 = [['pumpkin', '🎃', 'Kürbis'], ['ghost', '👻', 'Gespenst'], ['bat', '🦇', 'Fledermaus'], ['spider', '🕷️', 'Spinne'], ['witch', '🧙‍♀️', 'Hexe'], ['sweets', '🍬', 'Zuckerl', 'These are sweets.'], ['skull', '💀', 'Totenkopf'], ['Christmas tree', '🎄', 'Christbaum'], ['Father Christmas', '🎅', 'Weihnachtsmann', 'This is Father Christmas.'], ['present', '🎁', 'Geschenk'], ['reindeer', '🦌', 'Rentier'], ['angel', '👼', 'Engel'], ['candle', '🕯️', 'Kerze'], ['star', '⭐', 'Stern'], ['bell', '🔔', 'Glocke'], ['snowman', '⛄', 'Schneemann'], ['Easter egg', '🥚', 'Osterei'], ['Easter bunny', '🐰', 'Osterhase', 'This is the Easter bunny.'], ['chick', '🐣', 'Küken'], ['basket', '🧺', 'Korb'], ['birthday cake', '🎂', 'Geburtstagstorte'], ['balloon', '🎈', 'Luftballon']];

  const HOBBIES3 = mitSatz([['play football', '⚽', 'Fußball spielen'], ['swim', '🏊', 'schwimmen'], ['ride a bike', '🚴', 'Rad fahren'], ['read', '📖', 'lesen'], ['paint', '🎨', 'malen'], ['dance', '💃', 'tanzen'], ['sing', '🎤', 'singen'], ['play the piano', '🎹', 'Klavier spielen'], ['play the guitar', '🎸', 'Gitarre spielen'], ['ski', '⛷️', 'Ski fahren'], ['cook', '🍳', 'kochen'], ['climb', '🧗', 'klettern'], ['play tennis', '🎾', 'Tennis spielen'], ['skate', '⛸️', 'Eis laufen'], ['play computer games', '🎮', 'Computerspiele spielen']], w => `I can ${w[0]}.`);

  const TRANSPORT3 = [['car', '🚗', 'Auto'], ['bus', '🚌', 'Bus'], ['train', '🚆', 'Zug'], ['bike', '🚲', 'Fahrrad'], ['plane', '✈️', 'Flugzeug'], ['ship', '🚢', 'Schiff'], ['tram', '🚋', 'Straßenbahn'], ['taxi', '🚕', 'Taxi'], ['lorry', '🚚', 'Lastwagen'], ['motorbike', '🏍️', 'Motorrad'], ['helicopter', '🚁', 'Hubschrauber'], ['tractor', '🚜', 'Traktor'], ['scooter', '🛴', 'Roller'], ['rocket', '🚀', 'Rakete'], ['underground', '🚇', 'U-Bahn', 'This is the underground.'], ['fire engine', '🚒', 'Feuerwehrauto'], ['ambulance', '🚑', 'Rettungsauto']];

  const HOUSE3 = [['bed', '🛏️', 'Bett'], ['sofa', '🛋️', 'Sofa'], ['bath', '🛁', 'Badewanne'], ['shower', '🚿', 'Dusche'], ['toilet', '🚽', 'Klo'], ['chair', '🪑', 'Sessel'], ['door', '🚪', 'Tür'], ['key', '🔑', 'Schlüssel'], ['TV', '📺', 'Fernseher'], ['clock', '🕰️', 'Uhr'], ['picture', '🖼️', 'Bild'], ['light', '💡', 'Licht'], ['phone', '📱', 'Handy'], ['house', '🏠', 'Haus'], ['bin', '🗑️', 'Mistkübel'], ['computer', '💻', 'Computer']];

  const SPORTS4 = mitSatz([['football', '⚽', 'Fußball'], ['basketball', '🏀', 'Basketball'], ['tennis', '🎾', 'Tennis'], ['volleyball', '🏐', 'Volleyball'], ['swimming', '🏊', 'Schwimmen'], ['skiing', '⛷️', 'Skifahren'], ['cycling', '🚴', 'Radfahren'], ['running', '🏃', 'Laufen'], ['horse riding', '🏇', 'Reiten'], ['table tennis', '🏓', 'Tischtennis'], ['ice hockey', '🏒', 'Eishockey'], ['climbing', '🧗', 'Klettern'], ['judo', '🥋', 'Judo'], ['gymnastics', '🤸', 'Turnen'], ['snowboarding', '🏂', 'Snowboarden'], ['surfing', '🏄', 'Surfen']], w => `This is ${w[0]}.`);

  const JOBS4 = [['teacher', '👩‍🏫', 'Lehrerin', 'She is a teacher.'], ['doctor', '👨‍⚕️', 'Arzt', 'He is a doctor.'], ['farmer', '👩‍🌾', 'Bäuerin', 'She is a farmer.'], ['cook', '👨‍🍳', 'Koch', 'He is a cook.'], ['police officer', '👮', 'Polizist', 'This is a police officer.'], ['firefighter', '👩‍🚒', 'Feuerwehrfrau', 'She is a firefighter.'], ['pilot', '👨‍✈️', 'Pilot', 'He is a pilot.'], ['mechanic', '👨‍🔧', 'Mechaniker', 'He is a mechanic.'], ['scientist', '👩‍🔬', 'Forscherin', 'She is a scientist.'], ['artist', '👩‍🎨', 'Künstlerin', 'She is an artist.'], ['singer', '👨‍🎤', 'Sänger', 'He is a singer.'], ['astronaut', '👩‍🚀', 'Astronautin', 'She is an astronaut.'], ['builder', '👷', 'Bauarbeiter', 'This is a builder.']];

  const ROUTINE4 = [['get up', '⏰', 'aufstehen', 'I get up.'], ['have a shower', '🚿', 'duschen', 'I have a shower.'], ['brush my teeth', '🪥', 'Zähne putzen', 'I brush my teeth.'], ['get dressed', '👕', 'sich anziehen', 'I get dressed.'], ['have breakfast', '🥣', 'frühstücken', 'I have breakfast.'], ['go to school', '🏫', 'in die Schule gehen', 'I go to school.'], ['do my homework', '📝', 'Hausübung machen', 'I do my homework.'], ['watch TV', '📺', 'fernsehen', 'I watch TV.'], ['have dinner', '🍽️', 'zu Abend essen', 'I have dinner.'], ['read a book', '📖', 'ein Buch lesen', 'I read a book.'], ['go to bed', '🛏️', 'ins Bett gehen', 'I go to bed.']];

  const MENU4 = [['pizza', '🍕', 'Pizza', "I'd like a pizza, please."], ['chips', '🍟', 'Pommes', "I'd like some chips, please."], ['burger', '🍔', 'Hamburger', "I'd like a burger, please."], ['soup', '🍲', 'Suppe', "I'd like some soup, please."], ['salad', '🥗', 'Salat', "I'd like a salad, please."], ['spaghetti', '🍝', 'Spaghetti', "I'd like some spaghetti, please."], ['sandwich', '🥪', 'Sandwich', "I'd like a sandwich, please."], ['chicken', '🍗', 'Hendl', "I'd like some chicken, please."], ['pancakes', '🥞', 'Palatschinken', "I'd like some pancakes, please."], ['ice cream', '🍨', 'Eisbecher', "I'd like an ice cream, please."], ['cake', '🍰', 'Kuchen', "I'd like a piece of cake, please."], ['juice', '🧃', 'Saft', "I'd like a juice, please."], ['water', '💧', 'Wasser', "I'd like a glass of water, please."], ['lemonade', '🥤', 'Limo', "I'd like a lemonade, please."]];

  const COUNTRIES = [['Austria', '', 'Österreich'], ['Germany', '', 'Deutschland'], ['Italy', '', 'Italien'], ['France', '', 'Frankreich'], ['Spain', '', 'Spanien'], ['England', '', 'England'], ['Switzerland', '', 'Schweiz'], ['Hungary', '', 'Ungarn'], ['America', '', 'Amerika'], ['Australia', '', 'Australien'], ['China', '', 'China'], ['Japan', '', 'Japan'], ['Greece', '', 'Griechenland'], ['Croatia', '', 'Kroatien']];

  const SCHOOL4 = SCHOOL2.concat([['clock', '🕰️', 'Uhr'], ['calendar', '📅', 'Kalender'], ['notebook', '📓', 'Heft'], ['glasses', '👓', 'Brille', 'These are glasses.']]);

  // ===================================================================
  // Zahlen, Uhr, Tage, Monate, Preise
  // ===================================================================
  const DINGE = [['⭐', 'star', 'stars'], ['🍎', 'apple', 'apples'], ['🎈', 'balloon', 'balloons'], ['🐞', 'ladybird', 'ladybirds'], ['🐟', 'fish', 'fish'], ['🚗', 'car', 'cars']];
  const Z = {
    hoer(h, min, max, k) {
      const n = h.zz(min, max);
      const r = [n, ...andere(h, n, min, max, k, verwechsel(n))];
      return { typ: 'wahl', frage: 'Hör gut zu! Welche Zahl ist das?', sprache: 'en', sprich: zahlwort(n), optionen: r.map(String), richtig: String(n), hilfe: `${zahlwort(n)} = ${n}` };
    },
    menge(h, max) {
      const d = h.waehle(DINGE.slice(0, 4)), n = h.zz(1, max);
      const r = [n, ...andere(h, n, 1, max, 2)];
      return { typ: 'wahl', frage: 'Hör gut zu! Wo sind es so viele?', sprache: 'en', sprich: zahlwort(n), optionen: r.map(x => d[0].repeat(x)), richtig: d[0].repeat(n), hilfe: `${zahlwort(n)} = ${n}` };
    },
    stimmt(h, max) {
      const d = h.waehle(DINGE), n = h.zz(1, max), ok = Math.random() < 0.5;
      const m = ok ? n : andere(h, n, 1, max, 1, [n + 1, n - 1])[0];
      const s = `I can see ${zahlwort(n)} ${n === 1 ? d[1] : d[2]}.`;
      return { typ: 'stimmt', frage: 'Hör zu und zähl! Stimmt das?', bild: d[0].repeat(m), aussage: s, sprache: 'en', sprich: s, richtig: ok, hilfe: `${zahlwort(n)} = ${n}. Auf dem Bild sind es ${m}.` };
    },
    bildWort(h, max) {
      const n = h.zz(1, max);
      const r = [n, ...andere(h, n, 1, max, 2, verwechsel(n))];
      return { typ: 'wahl', frage: 'What number is it?', bild: String(n), optionen: r.map(zahlwort), richtig: zahlwort(n), sprache: 'en', sprich: 'What number is it?', hilfe: `${n} = ${zahlwort(n)}` };
    },
    memory(h, max) {
      return { typ: 'memory', frage: 'Memory: Finde Zahl und Zahlwort!', paare: h.einige([...Array(max)].map((_, i) => i + 1), 5).map(n => [String(n), zahlwort(n)]) };
    },
    rechnung(h, max) {
      let a, b, plus = Math.random() < 0.5;
      if (max <= 20) {
        if (plus) { a = h.zz(1, max - 1); b = h.zz(1, max - a); } else { a = h.zz(2, max); b = h.zz(1, a - 1); }
      } else if (plus) { a = h.zz(1, 8) * 10; b = h.waehle([h.zz(1, 9), h.zz(1, 9 - a / 10) * 10]); }
      else { a = h.zz(2, 10) * 10; b = h.zz(1, a / 10 - 1) * 10; }
      return { e: plus ? a + b : a - b, s: `${zahlwort(a)} ${plus ? 'plus' : 'minus'} ${zahlwort(b)}`, t: `${a} ${plus ? '+' : '−'} ${b}` };
    },
    rechnenWahl(h, max) {
      const r = Z.rechnung(h, max);
      const o = [r.e, ...andere(h, r.e, 0, max, 2, [r.e + 1, r.e - 1, r.e + 10, r.e - 10])];
      return { typ: 'wahl', frage: 'Hör zu und rechne!', bild: '🧮', sprache: 'en', sprich: r.s, optionen: o.map(String), richtig: String(r.e), hilfe: `${r.s}: ${r.t} = ${r.e}` };
    },
    rechnenEingabe(h, max) {
      const r = Z.rechnung(h, max);
      return { typ: 'eingabe', frage: 'Hör zu und rechne! Schreib das Ergebnis.', sprache: 'en', sprich: r.s, tastatur: 'zahl', loesung: String(r.e), hilfe: `${r.s}: ${r.t} = ${r.e}` };
    },
    eingabe(h, max) {
      const n = h.zz(1, max);
      return { typ: 'eingabe', frage: 'Hör gut zu und schreib die Zahl.', bild: '🎧', sprache: 'en', sprich: zahlwort(n), tastatur: 'zahl', loesung: String(n), hilfe: `${zahlwort(n)} = ${n}` };
    },
    wortZuZahl(h, max) {
      const n = h.zz(11, max);
      const r = [n, ...andere(h, n, 1, max, 2, verwechsel(n))];
      return { typ: 'wahl', frage: `Lies! Welche Zahl ist das?\n${zahlwort(n)}`, vorlesen: 'Lies! Welche Zahl ist das?', optionen: r.map(String), richtig: String(n), hilfe: `${zahlwort(n)} = ${n}` };
    },
    zahlZuWort(h, max) {
      const n = h.zz(11, max);
      const r = [n, ...andere(h, n, 1, max, 2, verwechsel(n))];
      return { typ: 'wahl', frage: 'Wie heißt die Zahl auf Englisch?', bild: String(n), optionen: r.map(zahlwort), richtig: zahlwort(n), hilfe: `${n} = ${zahlwort(n)}` };
    },
  };

  const zeitText = (st, mi) => mi === 0 ? `${zahlwort(st)} o'clock` : mi === 30 ? `half past ${zahlwort(st)}` : mi === 15 ? `quarter past ${zahlwort(st)}` : `quarter to ${zahlwort(st % 12 + 1)}`;
  function zeitenWahl(h, halb, k) {
    const r = [];
    let v = 0;
    while (r.length < k && v++ < 200) {
      const z = [h.zz(1, 12), halb ? h.waehle([0, 30, 15, 45]) : 0];
      if (!r.some(x => x[0] === z[0] && x[1] === z[1])) r.push(z);
    }
    return r;
  }
  const U = {
    hoer(h, halb) {
      const r = zeitenWahl(h, halb, 3), s = `It's ${zeitText(...r[0])}.`;
      return { typ: 'wahl', frage: 'Hör gut zu! Welche Uhr passt?', sprache: 'en', sprich: s, optionen: r.map(z => uhr(z[0], z[1], 90)), richtig: uhr(r[0][0], r[0][1], 90), hilfe: s };
    },
    wort(h, halb) {
      const r = zeitenWahl(h, halb, 3);
      return { typ: 'wahl', frage: 'What time is it?', bild: uhr(r[0][0], r[0][1], 130), sprache: 'en', sprich: 'What time is it?', optionen: r.map(z => `It's ${zeitText(...z)}.`), richtig: `It's ${zeitText(...r[0])}.`, hilfe: 'Der kurze rote Zeiger zeigt die Stunde, der lange blaue die Minuten.' };
    },
    stimmt(h, halb) {
      const r = zeitenWahl(h, halb, 2), ok = Math.random() < 0.5, s = `It's ${zeitText(...r[0])}.`;
      const b = ok ? r[0] : r[1];
      return { typ: 'stimmt', frage: 'Hör zu und schau auf die Uhr! Stimmt das?', bild: uhr(b[0], b[1], 130), aussage: s, sprache: 'en', sprich: s, richtig: ok, hilfe: `Auf der Uhr ist es ${zeitText(...b)}.` };
    },
    zahl(h) {
      const st = h.zz(1, 12);
      return { typ: 'eingabe', frage: 'Hör zu! Wie viel Uhr ist es? Schreib die Zahl.', bild: '🕰️', sprache: 'en', sprich: `It's ${zahlwort(st)} o'clock.`, tastatur: 'zahl', loesung: [String(st), String(st + 12)], hilfe: `${zahlwort(st)} o'clock = ${st} Uhr` };
    },
  };

  const TAGE = [['Monday', '', 'Montag'], ['Tuesday', '', 'Dienstag'], ['Wednesday', '', 'Mittwoch'], ['Thursday', '', 'Donnerstag'], ['Friday', '', 'Freitag'], ['Saturday', '', 'Samstag'], ['Sunday', '', 'Sonntag']];
  const MONATE = [['January', '', 'Jänner'], ['February', '', 'Feber'], ['March', '', 'März'], ['April', '', 'April'], ['May', '', 'Mai'], ['June', '', 'Juni'], ['July', '', 'Juli'], ['August', '', 'August'], ['September', '', 'September'], ['October', '', 'Oktober'], ['November', '', 'November'], ['December', '', 'Dezember']];
  function nachbar(h, L, wort) {
    const i = h.zz(0, L.length - 1), vor = Math.random() < 0.5 && i > 0, nach = !vor && i < L.length - 1;
    if (!vor && !nach) return nachbar(h, L, wort);
    const z = L[vor ? i - 1 : i + 1];
    const f = `What ${wort} comes ${vor ? 'before' : 'after'} ${L[i][0]}?`;
    const r = h.einige(L.filter(x => x !== z && x !== L[i]), 2);
    return { typ: 'wahl', frage: f, sprache: 'en', sprich: f, optionen: [z, ...r].map(x => x[0]), richtig: z[0], hilfe: `${vor ? 'Vor' : 'Nach'} ${L[i][2]} kommt ${z[2]}: ${z[0]}.` };
  }
  const T = {
    sort(h) {
      const n = h.zz(4, 7), s = h.zz(0, 7 - n);
      return { typ: 'sortieren', frage: n === 7 ? 'Ordne die Wochentage. Fang mit Monday an.' : 'Ordne die Tage der Reihe nach.', elemente: TAGE.slice(s, s + n).map(x => x[0]) };
    },
    nachbar(h) { return nachbar(h, TAGE, 'day'); },
    hoer(h) { return G.enDe(h, TAGE); },
    deEn(h) { return G.deEn(h, TAGE); },
    paare(h) { return G.dePaare(h, TAGE, { np: 4 }); },
    diktat(h) {
      const t = h.waehle(TAGE.filter(x => x[0].length <= 7));
      return { typ: 'eingabe', frage: 'Hör gut zu und schreib den Wochentag. Denk an den großen Anfangsbuchstaben!', bild: '📅', sprache: 'en', sprich: t[0], tastatur: 'text', loesung: t[0], hilfe: `So schreibt man es: ${t[0]} (${t[2]}). Wochentage schreibt man im Englischen groß.` };
    },
  };
  const M = {
    sort(h) {
      const idx = h.einige([...Array(12)].map((_, i) => i), h.zz(4, 5)).sort((a, b) => a - b);
      return { typ: 'sortieren', frage: 'Ordne die Monate: Was kommt im Jahr zuerst?', elemente: idx.map(i => MONATE[i][0]) };
    },
    nachbar(h) { return nachbar(h, MONATE, 'month'); },
    hoer(h) { return G.enDe(h, MONATE); },
    deEn(h) { return G.deEn(h, MONATE); },
    paare(h) { return G.dePaare(h, MONATE, { np: 5 }); },
  };
  const mixFn = fns => h => h.waehle(fns)(h);

  const WAREN = [['apple', '🍎'], ['banana', '🍌'], ['bread', '🍞'], ['cheese', '🧀'], ['milk', '🥛'], ['ice cream', '🍦'], ['cake', '🍰'], ['pizza', '🍕'], ['ball', '⚽'], ['teddy', '🧸'], ['book', '📕'], ['pencil', '✏️'], ['T-shirt', '👕'], ['cap', '🧢']];
  const P = {
    wieviel(h) {
      const [w] = h.einige(WAREN, 1), p = h.zz(1, 12);
      const r = [p, ...andere(h, p, 1, 20, 2, verwechsel(p))];
      return { typ: 'wahl', frage: `How much is the ${w[0]}?`, bild: `${w[1]} ${p} €`, sprache: 'en', sprich: `How much is the ${w[0]}?`, optionen: r.map(x => `It's ${euro(x)}.`), richtig: `It's ${euro(p)}.`, hilfe: `${p} € = ${euro(p)}` };
    },
    hoer(h) {
      const ws = h.einige(WAREN, 3), ps = h.einige([...Array(15)].map((_, i) => i + 1), 3);
      const s = `The ${ws[0][0]} is ${euro(ps[0])}.`;
      return { typ: 'wahl', frage: 'Hör zu! Welches Preisschild passt?', sprache: 'en', sprich: s, optionen: ws.map((w, i) => `${w[1]} ${ps[i]} €`), richtig: `${ws[0][1]} ${ps[0]} €`, hilfe: s };
    },
    eingabe(h) {
      const [w] = h.einige(WAREN, 1), p = h.zz(1, 20);
      return { typ: 'eingabe', frage: 'Hör zu! Wie viel kostet es? Schreib die Zahl.', bild: w[1], sprache: 'en', sprich: `The ${w[0]} is ${euro(p)}.`, tastatur: 'zahl', loesung: String(p), nach: '€', hilfe: `${euro(p)} = ${p} €` };
    },
  };

  // ===================================================================
  // Inhalte
  // ===================================================================
  Inhalte.fach('englisch', {

    // =================================================================
    // 1. KLASSE – fast nur Hören → Bild
    // =================================================================
    1: [
      {
        id: 'e1-hello', titel: 'Hello & Goodbye', symbol: '👋', bereich: 'Hören und Sprechen',
        uebungen: [
          { id: 'e1-hello-hoeren', titel: 'Hör zu!', erzeuge: mix(HELLO1, ['hoer'], { n: 3 }) },
          { id: 'e1-hello-memory', titel: 'Bild und Wort', erzeuge: mix(HELLO1, ['hoer', 'memory', 'bildPaare'], { n: 4, nm: 4, np: 3 }) },
        ],
      },
      {
        id: 'e1-colours', titel: 'Colours', symbol: '🎨', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e1-colours-hoeren', titel: 'Welche Farbe?', erzeuge: mix(COLOURS1, ['hoer', 'hoer', 'stimmt'], { n: 3, frageHoer: 'Hör gut zu! Welche Farbe ist das?' }) },
          { id: 'e1-colours-dinge', titel: 'Was ist rot?', erzeuge: h => farbDing(h, F1) },
        ],
      },
      {
        id: 'e1-numbers', titel: 'Numbers 1–10', symbol: '🔢', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e1-numbers-hoeren', titel: 'Zahlen hören', erzeuge: h => Z.hoer(h, 1, 10, 2) },
          { id: 'e1-numbers-menge', titel: 'Wie viele?', erzeuge: h => (Math.random() < 0.6 ? Z.menge(h, 6) : Z.stimmt(h, 6)) },
        ],
      },
      {
        id: 'e1-body', titel: 'My body', symbol: '👃', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e1-body-hoeren', titel: 'Hör zu!', erzeuge: mix(BODY1, ['hoer'], { n: 3 }) },
          { id: 'e1-body-stimmt', titel: 'Stimmt das?', erzeuge: mix(BODY1, ['hoer', 'stimmt', 'stimmt'], { n: 3 }) },
        ],
      },
      {
        id: 'e1-family', titel: 'My family', symbol: '👪', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e1-family-hoeren', titel: 'Hör zu!', erzeuge: mix(FAMILY, ['hoer'], { n: 3 }) },
          { id: 'e1-family-stimmt', titel: 'Stimmt das?', erzeuge: mix(FAMILY, ['hoer', 'stimmt', 'stimmt'], { n: 3 }) },
        ],
      },
      {
        id: 'e1-school', titel: 'At school', symbol: '🎒', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e1-school-hoeren', titel: 'Hör zu!', erzeuge: mix(SCHOOL1, ['hoer'], { n: 3 }) },
          { id: 'e1-school-stimmt', titel: 'Stimmt das?', erzeuge: mix(SCHOOL1, ['hoer', 'stimmt', 'stimmt', 'memory'], { n: 3, nm: 4 }) },
        ],
      },
      {
        id: 'e1-toys', titel: 'Toys & house', symbol: '🧸', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e1-toys-hoeren', titel: 'Hör zu!', erzeuge: mix(TOYS1, ['hoer'], { n: 3 }) },
          { id: 'e1-toys-stimmt', titel: 'Stimmt das?', erzeuge: mix(TOYS1, ['hoer', 'stimmt', 'stimmt', 'memory'], { n: 4, nm: 4 }) },
        ],
      },
      {
        id: 'e1-food', titel: 'Food & drinks', symbol: '🍎', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e1-food-hoeren', titel: 'Hör zu!', erzeuge: mix(FOOD1, ['hoer'], { n: 3 }) },
          { id: 'e1-food-stimmt', titel: 'Stimmt das?', erzeuge: mix(FOOD1, ['hoer', 'stimmt', 'stimmt', 'memory'], { n: 4, nm: 4 }) },
        ],
      },
      {
        id: 'e1-animals', titel: 'Animals', symbol: '🐶', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e1-animals-hoeren', titel: 'Hör zu!', erzeuge: mix(ANIMALS1, ['hoer'], { n: 3 }) },
          { id: 'e1-animals-stimmt', titel: 'Stimmt das?', erzeuge: mix(ANIMALS1, ['hoer', 'stimmt', 'stimmt', 'memory'], { n: 4, nm: 4 }) },
        ],
      },
      {
        id: 'e1-clothes', titel: 'Clothes', symbol: '👕', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e1-clothes-hoeren', titel: 'Hör zu!', erzeuge: mix(CLOTHES1, ['hoer'], { n: 3 }) },
          { id: 'e1-clothes-stimmt', titel: 'Stimmt das?', erzeuge: mix(CLOTHES1, ['hoer', 'stimmt', 'stimmt'], { n: 4 }) },
        ],
      },
      {
        id: 'e1-weather', titel: 'Weather', symbol: '☀️', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e1-weather-hoeren', titel: 'Hör zu!', erzeuge: mix(WEATHER1, ['hoer'], { n: 3 }) },
          { id: 'e1-weather-stimmt', titel: 'Stimmt das?', erzeuge: mix(WEATHER1, ['hoer', 'stimmt', 'stimmt'], { n: 4 }) },
        ],
      },
      {
        id: 'e1-feelings', titel: 'Feelings', symbol: '😀', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e1-feelings-hoeren', titel: 'Hör zu!', erzeuge: mix(FEELINGS1, ['hoer'], { n: 3 }) },
          { id: 'e1-feelings-stimmt', titel: 'Stimmt das?', erzeuge: mix(FEELINGS1, ['hoer', 'stimmt', 'stimmt'], { n: 4 }) },
        ],
      },
      {
        id: 'e1-feste', titel: 'Christmas & Easter', symbol: '🎄', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e1-feste-hoeren', titel: 'Hör zu!', erzeuge: mix(FESTE1, ['hoer'], { n: 3 }) },
          { id: 'e1-feste-stimmt', titel: 'Stimmt das?', erzeuge: mix(FESTE1, ['hoer', 'stimmt', 'stimmt', 'memory'], { n: 4, nm: 4 }) },
        ],
      },
    ],

    // =================================================================
    // 2. KLASSE – Hören, erste Wörter lesen
    // =================================================================
    2: [
      {
        id: 'e2-hello', titel: 'Hello & Goodbye', symbol: '👋', bereich: 'Hören und Sprechen',
        uebungen: [
          { id: 'e2-hello-hoeren', titel: 'Hör zu!', erzeuge: mix(HELLO2, ['hoer', 'hoer', 'memory', 'bildPaare'], { n: 4, nm: 5, np: 4 }) },
          {
            id: 'e2-hello-antworten', titel: 'Was sagst du?',
            aufgaben: [
              HW("What's your name?", ['My name is Tropfi.', 'I am fine.', 'I am seven.'], 'My name is Tropfi.', null, "What's your name? = Wie heißt du?"),
              HW('How are you?', ["I'm fine, thank you.", 'My name is Knospi.', 'Goodbye!'], "I'm fine, thank you.", null, 'How are you? = Wie geht es dir?'),
              HW('How old are you?', ["I'm seven.", "I'm fine.", 'Hello!'], "I'm seven.", null, 'How old are you? = Wie alt bist du?'),
              HW('Good morning!', ['Good morning!', 'Good night!', 'Happy birthday!'], 'Good morning!'),
              HW('Goodbye!', ['Bye-bye!', 'Good morning!', 'Thank you!'], 'Bye-bye!'),
              HW('Happy birthday!', ['Thank you!', 'Good night!', "I'm seven."], 'Thank you!'),
              { typ: 'wahl', frage: 'Du gehst ins Bett. Was sagst du?', optionen: ['Good night!', 'Good morning!', 'Hello!'], richtig: 'Good night!' },
              { typ: 'wahl', frage: 'Du kommst in die Klasse. Was sagst du?', optionen: ['Hello!', 'Good night!', 'Happy birthday!'], richtig: 'Hello!' },
              { typ: 'wahl', frage: 'Du gehst nach Hause. Was sagst du?', optionen: ['Goodbye!', 'Hello!', 'Good morning!'], richtig: 'Goodbye!' },
              { typ: 'wahl', frage: 'Jemand schenkt dir etwas. Was sagst du?', optionen: ['Thank you!', 'Goodbye!', 'Good night!'], richtig: 'Thank you!' },
              { typ: 'paare', frage: 'Was passt zusammen? Englisch – Deutsch', paare: [['Hello!', 'Hallo!'], ['Goodbye!', 'Auf Wiedersehen!'], ['Thank you!', 'Danke!'], ['Please.', 'Bitte.'], ['Good night!', 'Gute Nacht!']] },
              S('Good night!', true, '🌙'),
              S('Good night!', false, '🌅', 'Good night sagt man am Abend. Am Morgen sagt man: Good morning!'),
              S('Happy birthday!', true, '🎂'),
              S('Good morning!', false, '🌙', 'In der Nacht sagt man: Good night!'),
              GESPRAECH(['Hello!', "Hi! What's your name?", 'My name is Knospi.', 'Nice to meet you!']),
            ],
          },
        ],
      },
      {
        id: 'e2-colours', titel: 'Colours', symbol: '🎨', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e2-colours-hoeren', titel: 'Welche Farbe?', erzeuge: mix(COLOURS2, ['hoer', 'hoer', 'stimmt', 'memory'], { n: 4, nm: 5, frageHoer: 'Hör gut zu! Welche Farbe ist das?' }) },
          { id: 'e2-colours-dinge', titel: 'What colour is it?', erzeuge: h => (Math.random() < 0.5 ? farbDing(h, F2) : farbeWort(h, F2)) },
          {
            id: 'e2-colours-saetze', titel: 'Bananas are yellow',
            aufgaben: [
              S('Bananas are yellow.', true, '🍌'),
              S('Frogs are pink.', false, '🐸', 'Frogs are green. Frösche sind grün.'),
              S('Snow is white.', true, '⛄'),
              S('Carrots are blue.', false, '🥕', 'Carrots are orange.'),
              S('Strawberries are red.', true, '🍓'),
              S('Chocolate is brown.', true, '🍫'),
              S('Elephants are grey.', true, '🐘'),
              S('Lemons are purple.', false, '🍋', 'Lemons are yellow.'),
              S('Pigs are pink.', true, '🐷'),
              S('Grapes are orange.', false, '🍇', 'These grapes are purple.'),
              S('Knospi is green.', true, null, 'Knospi ist grün – green.'),
              S('Tropfi is red.', false, null, 'Tropfi ist blau – blue.'),
              { typ: 'zuordnen', frage: 'Red or yellow? Sortiere!', gruppen: ['red 🔴', 'yellow 🟡'], elemente: [['🍎', 'red 🔴'], ['🍓', 'red 🔴'], ['🚒', 'red 🔴'], ['🍌', 'yellow 🟡'], ['🌻', 'yellow 🟡'], ['🍋', 'yellow 🟡']] },
              { typ: 'zuordnen', frage: 'Green or blue? Sortiere!', gruppen: ['green 🟢', 'blue 🔵'], elemente: [['🥦', 'green 🟢'], ['🐸', 'green 🟢'], ['🍀', 'green 🟢'], ['💙', 'blue 🔵'], ['👖', 'blue 🔵'], ['🦋', 'blue 🔵']] },
              { typ: 'zuordnen', frage: 'Orange or brown? Sortiere!', gruppen: ['orange 🟠', 'brown 🟤'], elemente: [['🍊', 'orange 🟠'], ['🥕', 'orange 🟠'], ['🎃', 'orange 🟠'], ['🐻', 'brown 🟤'], ['🍫', 'brown 🟤'], ['🌰', 'brown 🟤']] },
              LU('The sun is __.', ['yellow', 'blue', 'black'], 'yellow', '☀️'),
              LU('The sky is __.', ['blue', 'green', 'pink'], 'blue', '🌤️'),
              LU('Grass is __.', ['green', 'white', 'purple'], 'green', '🌱'),
            ],
          },
        ],
      },
      {
        id: 'e2-numbers', titel: 'Numbers 1–20', symbol: '🔢', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e2-numbers-hoeren', titel: 'Zahlen hören', erzeuge: h => (Math.random() < 0.65 ? Z.hoer(h, 1, 20, 3) : Z.stimmt(h, 10)) },
          { id: 'e2-numbers-woerter', titel: 'Zahlwörter', erzeuge: h => (Math.random() < 0.75 ? Z.bildWort(h, 20) : Z.memory(h, 20)) },
          { id: 'e2-numbers-rechnen', titel: 'Rechnen auf Englisch', erzeuge: h => Z.rechnenWahl(h, 20) },
        ],
      },
      {
        id: 'e2-body', titel: 'My body', symbol: '👃', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e2-body-hoeren', titel: 'Hör zu!', erzeuge: mix(BODY2, ['hoer', 'hoer', 'stimmt']) },
          { id: 'e2-body-woerter', titel: 'Bild und Wort', erzeuge: mix(BODY2, ['bild', 'memory', 'bildPaare']) },
          {
            id: 'e2-body-saetze', titel: 'Touch your nose!',
            aufgaben: [
              HW('Touch your nose!', ['👃', '👂', '🦶', '👄'], '👃', 'Hör zu! Was sollst du berühren?', 'nose = Nase'),
              HW('Touch your ears!', ['👂', '👃', '✋', '🦵'], '👂', 'Hör zu! Was sollst du berühren?', 'ears = Ohren'),
              HW('Touch your mouth!', ['👄', '👀', '🦶', '💪'], '👄', 'Hör zu! Was sollst du berühren?', 'mouth = Mund'),
              HW('Touch your foot!', ['🦶', '👂', '👃', '👅'], '🦶', 'Hör zu! Was sollst du berühren?', 'foot = Fuß'),
              HW('Clap your hands!', ['👏', '🦶', '👃'], '👏', 'Hör zu! Was sollst du tun?', 'clap your hands = klatsch in die Hände'),
              HW('Close your eyes!', ['🙈', '👏', '🦵'], '🙈', 'Hör zu! Was sollst du tun?', 'close your eyes = mach die Augen zu'),
              S('I have got two eyes.', true, '👀'),
              S('I have got one nose.', true, '👃'),
              S('I have got three ears.', false, '👂', 'Du hast zwei Ohren: two ears.'),
              S('I have got ten fingers.', true, '🙌'),
              S('I have got two mouths.', false, '👄', 'Du hast einen Mund: one mouth.'),
              S('I have got four arms.', false, '💪', 'Du hast zwei Arme: two arms.'),
              S('I have got two legs.', true, '🦵'),
              S('A dog has got four legs.', true, '🐶'),
              S('A bird has got four legs.', false, '🐦', 'Ein Vogel hat zwei Beine: two legs.'),
            ],
          },
        ],
      },
      {
        id: 'e2-family', titel: 'My family', symbol: '👪', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e2-family-hoeren', titel: 'Hör zu!', erzeuge: mix(FAMILY, ['hoer', 'hoer', 'stimmt']) },
          { id: 'e2-family-woerter', titel: 'Bild und Wort', erzeuge: mix(FAMILY, ['bild', 'memory', 'bildPaare'], { fragEn: 'Who is it?' }) },
        ],
      },
      {
        id: 'e2-school', titel: 'At school', symbol: '🎒', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e2-school-hoeren', titel: 'Hör zu!', erzeuge: mix(SCHOOL2, ['hoer', 'hoer', 'stimmt']) },
          { id: 'e2-school-woerter', titel: 'Bild und Wort', erzeuge: mix(SCHOOL2, ['bild', 'memory', 'bildPaare']) },
        ],
      },
      {
        id: 'e2-toys', titel: 'Toys & house', symbol: '🧸', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e2-toys-hoeren', titel: 'Hör zu!', erzeuge: mix(TOYS2, ['hoer', 'hoer', 'stimmt']) },
          { id: 'e2-toys-woerter', titel: 'Bild und Wort', erzeuge: mix(TOYS2, ['bild', 'memory', 'bildPaare']) },
        ],
      },
      {
        id: 'e2-food', titel: 'Food & drinks', symbol: '🍎', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e2-food-hoeren', titel: 'Hör zu!', erzeuge: mix(FOOD2, ['hoer', 'hoer', 'stimmt']) },
          { id: 'e2-food-woerter', titel: 'Bild und Wort', erzeuge: mix(FOOD2, ['bild', 'memory', 'bildPaare']) },
          {
            id: 'e2-food-fruit', titel: 'Fruit or vegetables?',
            aufgaben: [
              { typ: 'zuordnen', frage: 'Fruit or vegetables? Sortiere!', gruppen: ['fruit 🍎', 'vegetables 🥕'], elemente: [['🍌 banana', 'fruit 🍎'], ['🍐 pear', 'fruit 🍎'], ['🍓 strawberry', 'fruit 🍎'], ['🥕 carrot', 'vegetables 🥕'], ['🥔 potato', 'vegetables 🥕'], ['🥦 broccoli', 'vegetables 🥕']] },
              { typ: 'zuordnen', frage: 'Fruit or vegetables? Sortiere!', gruppen: ['fruit 🍎', 'vegetables 🥕'], elemente: [['🍒 cherries', 'fruit 🍎'], ['🍍 pineapple', 'fruit 🍎'], ['🍋 lemon', 'fruit 🍎'], ['🧅 onion', 'vegetables 🥕'], ['🥬 lettuce', 'vegetables 🥕'], ['🥒 cucumber', 'vegetables 🥕']] },
              { typ: 'zuordnen', frage: 'Fruit or vegetables? Sortiere!', gruppen: ['fruit 🍎', 'vegetables 🥕'], elemente: [['🍇 grapes', 'fruit 🍎'], ['🍉 watermelon', 'fruit 🍎'], ['🍊 orange', 'fruit 🍎'], ['🥕 carrot', 'vegetables 🥕'], ['🧅 onion', 'vegetables 🥕'], ['🥔 potato', 'vegetables 🥕']] },
              HW('I like bananas.', ['🍌', '🍎', '🍓'], '🍌', 'Hör zu! Was mag das Kind?', 'bananas = Bananen'),
              HW('I like apples.', ['🍎', '🍐', '🥕'], '🍎', 'Hör zu! Was mag das Kind?', 'apples = Äpfel'),
              HW('I like cherries.', ['🍒', '🍇', '🍋'], '🍒', 'Hör zu! Was mag das Kind?', 'cherries = Kirschen'),
              HW('I like carrots.', ['🥕', '🥦', '🥔'], '🥕', 'Hör zu! Was mag das Kind?', 'carrots = Karotten'),
              HW('I like cheese.', ['🧀', '🍞', '🥚'], '🧀', 'Hör zu! Was mag das Kind?', 'cheese = Käse'),
              HW('I like ice cream.', ['🍦', '🍰', '🍉'], '🍦', 'Hör zu! Was mag das Kind?', 'ice cream = Eis'),
              HW('A glass of milk, please.', ['🥛', '💧', '🧃'], '🥛', 'Hör zu! Was möchte das Kind trinken?', 'milk = Milch'),
              HW('A glass of water, please.', ['💧', '🥛', '🧃'], '💧', 'Hör zu! Was möchte das Kind trinken?', 'water = Wasser'),
              HW('Some juice, please.', ['🧃', '🥛', '💧'], '🧃', 'Hör zu! Was möchte das Kind trinken?', 'juice = Saft'),
              S('A banana is a vegetable.', false, '🍌', 'Eine Banane ist Obst: fruit.'),
              S('A carrot is a vegetable.', true, '🥕'),
              S('An apple is a fruit.', true, '🍎'),
            ],
          },
        ],
      },
      {
        id: 'e2-animals', titel: 'Animals', symbol: '🐶', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e2-animals-hoeren', titel: 'Hör zu!', erzeuge: mix(ANIMALS2, ['hoer', 'hoer', 'stimmt']) },
          { id: 'e2-animals-woerter', titel: 'Bild und Wort', erzeuge: mix(ANIMALS2, ['bild', 'memory', 'bildPaare']) },
          {
            id: 'e2-animals-laute', titel: 'Pets, farm & wild',
            aufgaben: [
              HW('Woof! Woof!', ['🐶', '🐱', '🐮'], '🐶', 'Hör zu! Welches Tier macht so?', 'Der Hund macht „woof“.'),
              HW('Miaow!', ['🐱', '🐶', '🐷'], '🐱', 'Hör zu! Welches Tier macht so?', 'Die Katze macht „miaow“.'),
              HW('Moo!', ['🐮', '🐑', '🦆'], '🐮', 'Hör zu! Welches Tier macht so?', 'Die Kuh macht „moo“.'),
              HW('Oink! Oink!', ['🐷', '🐴', '🐶'], '🐷', 'Hör zu! Welches Tier macht so?', 'Das Schwein macht „oink“.'),
              HW('Quack! Quack!', ['🦆', '🐮', '🐱'], '🦆', 'Hör zu! Welches Tier macht so?', 'Die Ente macht „quack“.'),
              HW('Baa!', ['🐑', '🐷', '🦁'], '🐑', 'Hör zu! Welches Tier macht so?', 'Das Schaf macht „baa“.'),
              HW('Roar!', ['🦁', '🐭', '🐔'], '🦁', 'Hör zu! Welches Tier macht so?', 'Der Löwe brüllt: „roar“.'),
              HW('Tweet! Tweet!', ['🐦', '🐮', '🐸'], '🐦', 'Hör zu! Welches Tier macht so?', 'Der Vogel singt: „tweet“.'),
              { typ: 'zuordnen', frage: 'Pet, farm or wild? Sortiere!', gruppen: ['pet 🏠', 'farm 🚜', 'wild 🌳'], elemente: [['🐹', 'pet 🏠'], ['🐱', 'pet 🏠'], ['🐮', 'farm 🚜'], ['🐷', 'farm 🚜'], ['🦁', 'wild 🌳'], ['🦒', 'wild 🌳']] },
              { typ: 'zuordnen', frage: 'Pet, farm or wild? Sortiere!', gruppen: ['pet 🏠', 'farm 🚜', 'wild 🌳'], elemente: [['🐶', 'pet 🏠'], ['🐹', 'pet 🏠'], ['🐑', 'farm 🚜'], ['🐐', 'farm 🚜'], ['🐘', 'wild 🌳'], ['🦓', 'wild 🌳']] },
              { typ: 'zuordnen', frage: 'Farm or wild? Sortiere!', gruppen: ['farm 🚜', 'wild 🌳'], elemente: [['🐔', 'farm 🚜'], ['🐮', 'farm 🚜'], ['🐑', 'farm 🚜'], ['🐯', 'wild 🌳'], ['🐵', 'wild 🌳'], ['🦁', 'wild 🌳']] },
              S('An elephant is big.', true, '🐘'),
              S('A mouse is big.', false, '🐭', 'A mouse is small. Eine Maus ist klein.'),
              S('A frog is green.', true, '🐸'),
            ],
          },
        ],
      },
      {
        id: 'e2-clothes', titel: 'Clothes', symbol: '👕', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e2-clothes-hoeren', titel: 'Hör zu!', erzeuge: mix(CLOTHES2, ['hoer', 'hoer', 'stimmt']) },
          { id: 'e2-clothes-woerter', titel: 'Bild und Wort', erzeuge: mix(CLOTHES2, ['bild', 'memory', 'bildPaare']) },
        ],
      },
      {
        id: 'e2-weather', titel: 'Weather', symbol: '☀️', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e2-weather-hoeren', titel: 'Hör zu!', erzeuge: mix(WEATHER2, ['hoer', 'hoer', 'stimmt']) },
          { id: 'e2-weather-woerter', titel: 'Bild und Wort', erzeuge: mix(WEATHER2, ['bild', 'memory', 'bildPaare'], { fragEn: "What's the weather like?" }) },
          {
            id: 'e2-weather-brauchen', titel: 'What do you need?',
            aufgaben: [
              HW("It's sunny.", ['🕶️', '🧤', '☂️'], '🕶️', 'Hör zu! Was brauchst du?', 'sunny = sonnig'),
              HW("It's rainy.", ['☂️', '🕶️', '🩳'], '☂️', 'Hör zu! Was brauchst du?', 'rainy = regnerisch'),
              HW("It's snowy.", ['🧤', '🕶️', '🩳'], '🧤', 'Hör zu! Was brauchst du?', 'snowy = es schneit'),
              HW("It's cold.", ['🧣', '🩳', '🕶️'], '🧣', 'Hör zu! Was brauchst du?', 'cold = kalt'),
              HW("It's hot.", ['🩳', '🧣', '🧤'], '🩳', 'Hör zu! Was brauchst du?', 'hot = heiß'),
              HW("It's rainy. Put on your boots!", ['👢', '👙', '🧢'], '👢', 'Hör zu! Was sollst du anziehen?', 'boots = Stiefel'),
              HW("It's windy. Let's fly a kite!", ['🪁', '⛄', '🏊'], '🪁', 'Hör zu! Was machen wir?', 'kite = Drachen'),
              HW("It's snowy. Let's build a snowman!", ['⛄', '🪁', '🏖️'], '⛄', 'Hör zu! Was machen wir?', 'snowman = Schneemann'),
              HW("It's sunny and hot. Let's go swimming!", ['🏊', '⛄', '🧣'], '🏊', 'Hör zu! Was machen wir?', 'swimming = schwimmen'),
              S('In winter it is cold.', true, '⛄'),
              S('In summer it is snowy.', false, '🏖️', 'Im Sommer ist es meistens heiß: hot.'),
              S('In summer it is hot.', true, '🏖️'),
              S("It's rainy. I need an umbrella.", true, '☂️'),
              S("It's sunny. I need gloves.", false, '☀️', 'Bei Sonne brauchst du eine Sonnenbrille: sunglasses.'),
            ],
          },
        ],
      },
      {
        id: 'e2-feelings', titel: 'Feelings', symbol: '😀', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e2-feelings-hoeren', titel: 'Hör zu!', erzeuge: mix(FEELINGS2, ['hoer', 'hoer', 'stimmt']) },
          { id: 'e2-feelings-woerter', titel: 'Bild und Wort', erzeuge: mix(FEELINGS2, ['bild', 'memory', 'bildPaare'], { fragEn: 'How do you feel?' }) },
        ],
      },
      {
        id: 'e2-feste', titel: 'Christmas & Easter', symbol: '🎄', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e2-feste-hoeren', titel: 'Hör zu!', erzeuge: mix(FESTE2, ['hoer', 'hoer', 'stimmt']) },
          { id: 'e2-feste-woerter', titel: 'Bild und Wort', erzeuge: mix(FESTE2, ['bild', 'memory', 'bildPaare']) },
        ],
      },
    ],

    // =================================================================
    // 3. KLASSE – Hören, Lesen, erste Sätze, kurze Hördiktate
    // =================================================================
    3: [
      {
        id: 'e3-talk', titel: 'Hello & me', symbol: '💬', bereich: 'Hören und Sprechen',
        uebungen: [
          {
            id: 'e3-talk-antworten', titel: 'Was antwortest du?',
            aufgaben: [
              HW("What's your name?", ['My name is Knospi.', "I'm nine.", "I'm fine."], 'My name is Knospi.'),
              HW('How old are you?', ["I'm eight.", "I'm from Austria.", 'I like pizza.'], "I'm eight."),
              HW('Where are you from?', ["I'm from Austria.", "I'm eight.", "I'm fine."], "I'm from Austria."),
              HW('How are you?', ["I'm fine, thank you.", "I'm from Austria.", "It's Monday."], "I'm fine, thank you."),
              HW('Have you got a pet?', ['Yes, I have got a cat.', 'Yes, I am.', "It's sunny."], 'Yes, I have got a cat.'),
              HW("What's your favourite colour?", ['My favourite colour is blue.', "I'm nine.", "It's a dog."], 'My favourite colour is blue.'),
              HW('Can you swim?', ['Yes, I can.', 'Yes, I am.', 'Yes, it is.'], 'Yes, I can.', null, 'Auf „Can you …?“ antwortest du mit „Yes, I can.“ oder „No, I can\'t.“'),
              HW('Do you like apples?', ['Yes, I do.', 'Yes, I can.', 'Yes, I am.'], 'Yes, I do.', null, 'Auf „Do you …?“ antwortest du mit „Yes, I do.“ oder „No, I don\'t.“'),
              HW('Are you happy?', ['Yes, I am.', 'Yes, I do.', 'Yes, I can.'], 'Yes, I am.', null, 'Auf „Are you …?“ antwortest du mit „Yes, I am.“ oder „No, I\'m not.“'),
              HW('Where do you live?', ['I live in Graz.', "I'm seven.", 'Yes, I do.'], 'I live in Graz.'),
              HW('When is your birthday?', ["It's in May.", "It's blue.", "I'm ten."], "It's in May."),
              GESPRAECH(['Hello!', "Hi! What's your name?", 'My name is Tropfi. And you?', 'My name is Zappel.']),
              GESPRAECH(['How old are you?', "I'm nine. And you?", "I'm eight."]),
              SATZ(['My', 'name', 'is', 'Knospi.']),
              LU('My __ is Glutti.', ['name', 'old', 'fine'], 'name'),
              LU('I __ nine years old.', ['am', 'is', 'are'], 'am', null, 'I am – ich bin.'),
            ],
          },
          { id: 'e3-talk-woerter', titel: 'Wichtige Sätze', erzeuge: mix(PHRASES3, ['dePaare', 'deEn', 'enDe'], { np: 4 }) },
        ],
      },
      {
        id: 'e3-numbers', titel: 'Numbers 1–100', symbol: '🔢', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e3-numbers-hoeren', titel: 'Zahlen hören', erzeuge: h => (Math.random() < 0.5 ? Z.hoer(h, 1, 100, 3) : Z.eingabe(h, 100)) },
          { id: 'e3-numbers-woerter', titel: 'Zahlwörter lesen', erzeuge: h => (Math.random() < 0.5 ? Z.wortZuZahl(h, 100) : Z.zahlZuWort(h, 100)) },
          { id: 'e3-numbers-rechnen', titel: 'Rechnen auf Englisch', erzeuge: h => (Math.random() < 0.5 ? Z.rechnenWahl(h, 100) : Z.rechnenEingabe(h, 100)) },
        ],
      },
      {
        id: 'e3-days', titel: 'Days of the week', symbol: '📅', bereich: 'Zahlen und Zeit',
        uebungen: [
          { id: 'e3-days-ordnen', titel: 'Hören und ordnen', erzeuge: mixFn([T.sort, T.nachbar, T.hoer]) },
          { id: 'e3-days-schreiben', titel: 'Lesen und schreiben', erzeuge: mixFn([T.deEn, T.paare, T.diktat]) },
        ],
      },
      {
        id: 'e3-months', titel: 'Months', symbol: '🗓️', bereich: 'Zahlen und Zeit',
        uebungen: [
          { id: 'e3-months-ordnen', titel: 'Die zwölf Monate', erzeuge: mixFn([M.sort, M.nachbar, M.hoer, M.deEn, M.paare]) },
          {
            id: 'e3-months-wann', titel: 'When is …?',
            aufgaben: [
              S('Christmas is in December.', true, '🎄'),
              S('Halloween is in May.', false, '🎃', 'Halloween ist am 31. Oktober: in October.'),
              S('In Austria it is often hot in July.', true, '☀️'),
              S('In Austria it often snows in August.', false, '❄️', 'Im August ist Sommer. Schnee gibt es meistens im Winter.'),
              S('January is the first month of the year.', true, '📅'),
              S('There are ten months in a year.', false, null, 'Ein Jahr hat zwölf Monate: twelve months.'),
              S('Easter is in March or April.', true, '🐣'),
              HW('What is the last month of the year?', ['December', 'January', 'October'], 'December', 'Hör zu und wähle!'),
              HW('When is Christmas?', ['In December.', 'In June.', 'In March.'], 'In December.'),
              { typ: 'zuordnen', frage: 'Winter oder Sommer in Österreich? Sortiere!', gruppen: ['winter ⛄', 'summer 🏖️'], elemente: [['December', 'winter ⛄'], ['January', 'winter ⛄'], ['February', 'winter ⛄'], ['June', 'summer 🏖️'], ['July', 'summer 🏖️'], ['August', 'summer 🏖️']] },
              { typ: 'zuordnen', frage: 'Frühling oder Herbst? Sortiere!', gruppen: ['spring 🌷', 'autumn 🍂'], elemente: [['March', 'spring 🌷'], ['April', 'spring 🌷'], ['May', 'spring 🌷'], ['September', 'autumn 🍂'], ['October', 'autumn 🍂'], ['November', 'autumn 🍂']] },
              LU('My birthday is __ May.', ['in', 'on', 'at'], 'in', '🎂', 'Bei Monaten sagt man „in“: in May.'),
              LU('There are twelve __ in a year.', ['months', 'days', 'weeks'], 'months'),
              LU('The first month is __.', ['January', 'Monday', 'spring'], 'January'),
              LU('Halloween is in __.', ['October', 'April', 'July'], 'October', '🎃'),
            ],
          },
        ],
      },
      {
        id: 'e3-time', titel: "Time: o'clock", symbol: '🕒', bereich: 'Zahlen und Zeit',
        uebungen: [
          { id: 'e3-time-uhr', titel: 'What time is it?', erzeuge: h => h.waehle([U.hoer, U.wort, U.stimmt])(h, false) },
          { id: 'e3-time-schreiben', titel: 'Uhrzeit hören', erzeuge: h => (Math.random() < 0.5 ? U.zahl(h) : U.hoer(h, false)) },
        ],
      },
      {
        id: 'e3-me', titel: 'Me & my family', symbol: '👪', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e3-me-hoeren', titel: 'Hören und lesen', erzeuge: mix(FAMILY.concat(BODY2), ['hoer', 'bild', 'stimmt', 'enDe']) },
          { id: 'e3-me-schreiben', titel: 'Wörter schreiben', erzeuge: mix(FAMILY.concat(BODY2), ['deEn', 'dePaare', 'memory', 'diktat']) },
        ],
      },
      {
        id: 'e3-hobbies', titel: 'Hobbies', symbol: '⚽', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e3-hobbies-hoeren', titel: 'I can …', erzeuge: mix(HOBBIES3, ['hoer', 'bild', 'stimmt', 'enDe'], { fragEn: 'What can you do?' }) },
          { id: 'e3-hobbies-schreiben', titel: 'Wörter schreiben', erzeuge: mix(HOBBIES3, ['deEn', 'dePaare', 'memory', 'diktat']) },
        ],
      },
      {
        id: 'e3-transport', titel: 'Transport', symbol: '🚌', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e3-transport-woerter', titel: 'Hören und lesen', erzeuge: mix(TRANSPORT3, ['hoer', 'bild', 'stimmt', 'deEn', 'dePaare', 'diktat']) },
          {
            id: 'e3-transport-schule', titel: 'How do you get to school?',
            aufgaben: [
              HW('I go to school by bike.', ['🚲', '🚌', '🚗'], '🚲', 'Hör zu! Wie kommt das Kind in die Schule?', 'by bike = mit dem Fahrrad'),
              HW('I go to school by bus.', ['🚌', '🚲', '🚋'], '🚌', 'Hör zu! Wie kommt das Kind in die Schule?', 'by bus = mit dem Bus'),
              HW('I go to school by car.', ['🚗', '🚆', '🛴'], '🚗', 'Hör zu! Wie kommt das Kind in die Schule?', 'by car = mit dem Auto'),
              HW('I go to school on foot.', ['🚶', '🚗', '🚌'], '🚶', 'Hör zu! Wie kommt das Kind in die Schule?', 'on foot = zu Fuß'),
              HW('I go to school by tram.', ['🚋', '🚲', '🚗'], '🚋', 'Hör zu! Wie kommt das Kind in die Schule?', 'by tram = mit der Straßenbahn'),
              LU('I go to school __ bus.', ['by', 'with', 'in'], 'by', '🚌', 'mit dem Bus = by bus'),
              LU('We fly to London by __.', ['plane', 'bike', 'tram'], 'plane', '✈️'),
              LU('A __ has got two wheels.', ['bike', 'car', 'bus'], 'bike', '🚲'),
              S('A plane can fly.', true, '✈️'),
              S('A ship can fly.', false, '🚢', 'Ein Schiff fährt auf dem Wasser.'),
              S('A bike has got four wheels.', false, '🚲', 'Ein Fahrrad hat zwei Räder: two wheels.'),
              S('A helicopter can fly.', true, '🚁'),
              S('A train goes on the road.', false, '🚆', 'Ein Zug fährt auf Schienen.'),
              S('A fire engine is red.', true, '🚒'),
            ],
          },
        ],
      },
      {
        id: 'e3-shopping', titel: 'Shopping', symbol: '🛒', bereich: 'Hören und Sprechen',
        uebungen: [
          { id: 'e3-shopping-preise', titel: 'How much is it?', erzeuge: mixFn([P.wieviel, P.hoer, P.eingabe]) },
          {
            id: 'e3-shopping-laden', titel: 'Im Geschäft',
            aufgaben: [
              HW('Can I help you?', ['Yes, please. Can I have an apple?', "I'm fine, thank you.", 'My name is Zappel.'], 'Yes, please. Can I have an apple?'),
              HW('Here you are.', ['Thank you!', 'Hello!', "I'm nine."], 'Thank you!'),
              HW('Can I have a banana, please?', ['🍌', '🍎', '🍞'], '🍌', 'Hör zu! Was möchte das Kind kaufen?'),
              HW('Can I have some bread, please?', ['🍞', '🧀', '🥛'], '🍞', 'Hör zu! Was möchte das Kind kaufen?'),
              HW('Can I have two apples, please?', ['🍎🍎', '🍎', '🍎🍎🍎'], '🍎🍎', 'Hör zu! Was möchte das Kind kaufen?'),
              HW('Can I have three oranges, please?', ['🍊🍊🍊', '🍊🍊', '🍊'], '🍊🍊🍊', 'Hör zu! Was möchte das Kind kaufen?'),
              HW("That's five euros.", ['5 €', '15 €', '50 €'], '5 €', 'Hör zu! Wie viel kostet es?'),
              HW("That's twelve euros.", ['12 €', '20 €', '2 €'], '12 €', 'Hör zu! Wie viel kostet es?'),
              HW("That's thirty euros.", ['30 €', '13 €', '3 €'], '30 €', 'Hör zu! Wie viel kostet es?'),
              GESPRAECH(['Hello! Can I help you?', 'Yes, please. Can I have a cake?', "Here you are. That's two euros.", 'Thank you! Goodbye!']),
              LU('Can I __ a pizza, please?', ['have', 'has', 'am'], 'have'),
              LU('How __ is it?', ['much', 'many', 'old'], 'much'),
              LU('Here you __.', ['are', 'is', 'am'], 'are'),
              { typ: 'wahl', frage: 'Du möchtest wissen, was etwas kostet. Was fragst du?', optionen: ['How much is it?', 'How old are you?', 'What colour is it?'], richtig: 'How much is it?' },
              { typ: 'wahl', frage: 'Die Verkäuferin gibt dir die Ware. Was sagst du?', optionen: ['Thank you!', 'Sorry!', 'Good night!'], richtig: 'Thank you!' },
            ],
          },
        ],
      },
      {
        id: 'e3-food', titel: 'Food & drinks', symbol: '🍕', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e3-food-hoeren', titel: 'Hören und lesen', erzeuge: mix(FOOD3, ['hoer', 'bild', 'stimmt', 'enDe']) },
          { id: 'e3-food-schreiben', titel: 'Wörter schreiben', erzeuge: mix(FOOD3, ['deEn', 'dePaare', 'memory', 'diktat']) },
        ],
      },
      {
        id: 'e3-animals', titel: 'Animals', symbol: '🦒', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e3-animals-hoeren', titel: 'Hören und lesen', erzeuge: mix(ANIMALS3, ['hoer', 'bild', 'stimmt', 'enDe']) },
          { id: 'e3-animals-schreiben', titel: 'Wörter schreiben', erzeuge: mix(ANIMALS3, ['deEn', 'dePaare', 'memory', 'diktat']) },
          {
            id: 'e3-animals-koennen', titel: 'What can it do?',
            aufgaben: [
              S('A fish can swim.', true, '🐟'),
              S('A bird can fly.', true, '🐦'),
              S('A cat can fly.', false, '🐱', 'Katzen können nicht fliegen.'),
              S('A frog can jump.', true, '🐸'),
              S('A snail can run fast.', false, '🐌', 'Eine Schnecke ist sehr langsam.'),
              S('A kangaroo can jump.', true, '🦘'),
              S('A penguin can fly.', false, '🐧', 'Pinguine können nicht fliegen, aber gut schwimmen.'),
              S('A monkey can climb.', true, '🐵'),
              S('A dog can talk.', false, '🐶', 'Hunde können bellen, aber nicht sprechen.'),
              S('A duck can swim.', true, '🦆'),
              S('An elephant can fly.', false, '🐘'),
              S('A horse can run.', true, '🐴'),
              { typ: 'zuordnen', frage: "Can it fly? Sortiere!", gruppen: ['It can fly.', "It can't fly."], elemente: [['🐦', 'It can fly.'], ['🦋', 'It can fly.'], ['🐝', 'It can fly.'], ['🐶', "It can't fly."], ['🐘', "It can't fly."], ['🐌', "It can't fly."]] },
              { typ: 'zuordnen', frage: "Can it fly? Sortiere!", gruppen: ['It can fly.', "It can't fly."], elemente: [['🦉', 'It can fly.'], ['🐞', 'It can fly.'], ['🦆', 'It can fly.'], ['🐧', "It can't fly."], ['🐴', "It can't fly."], ['🐸', "It can't fly."]] },
            ],
          },
        ],
      },
      {
        id: 'e3-clothes', titel: 'Clothes', symbol: '🧥', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e3-clothes-woerter', titel: 'Hören und schreiben', erzeuge: mix(CLOTHES2, ['hoer', 'bild', 'stimmt', 'deEn', 'dePaare', 'diktat']) },
          {
            id: 'e3-clothes-anziehen', titel: 'What do you wear?',
            aufgaben: [
              LU('In winter I wear a __.', ['scarf', 'bikini', 'T-shirt'], 'scarf', '❄️'),
              LU('In summer I wear __.', ['shorts', 'gloves', 'boots'], 'shorts', '☀️'),
              LU("It's raining. I need my __.", ['umbrella', 'sunglasses', 'bikini'], 'umbrella', '🌧️'),
              LU('I wear __ on my feet.', ['socks', 'gloves', 'a scarf'], 'socks'),
              LU('I wear __ on my hands.', ['gloves', 'socks', 'shoes'], 'gloves'),
              LU('I wear a cap on my __.', ['head', 'foot', 'hand'], 'head', '🧢'),
              LU('At the pool I wear a __.', ['swimsuit', 'coat', 'scarf'], 'swimsuit', '🏊'),
              S('I wear gloves in summer.', false, '☀️', 'Handschuhe trägst du im Winter.'),
              S('A scarf is warm.', true, '🧣'),
              S('I wear shoes on my head.', false, '👟'),
              S('Socks are for your feet.', true, '🧦'),
              HW('Put on your coat!', ['🧥', '👗', '🩳'], '🧥', 'Hör zu! Was sollst du anziehen?', 'coat = Mantel'),
              HW('Put on your boots!', ['👢', '🧢', '🧤'], '👢', 'Hör zu! Was sollst du anziehen?', 'boots = Stiefel'),
              HW('Take off your cap!', ['🧢', '👟', '🧣'], '🧢', 'Hör zu! Was sollst du ausziehen?', 'cap = Kappe'),
            ],
          },
        ],
      },
      {
        id: 'e3-house', titel: 'In the house', symbol: '🏠', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e3-house-woerter', titel: 'Hören und schreiben', erzeuge: mix(HOUSE3, ['hoer', 'bild', 'stimmt', 'deEn', 'dePaare', 'diktat']) },
          {
            id: 'e3-house-zimmer', titel: 'Rooms',
            aufgaben: [
              { typ: 'zuordnen', frage: 'In welches Zimmer gehört es?', gruppen: ['kitchen 🍳', 'bathroom 🛁', 'bedroom 🛏️'], elemente: [['fridge', 'kitchen 🍳'], ['cooker', 'kitchen 🍳'], ['shower', 'bathroom 🛁'], ['toilet', 'bathroom 🛁'], ['bed', 'bedroom 🛏️'], ['wardrobe', 'bedroom 🛏️']] },
              { typ: 'zuordnen', frage: 'In welches Zimmer gehört es?', gruppen: ['living room 🛋️', 'kitchen 🍳', 'bathroom 🛁'], elemente: [['sofa', 'living room 🛋️'], ['armchair', 'living room 🛋️'], ['fridge', 'kitchen 🍳'], ['cooker', 'kitchen 🍳'], ['bath', 'bathroom 🛁'], ['toothbrush', 'bathroom 🛁']] },
              { typ: 'zuordnen', frage: 'In welches Zimmer gehört es?', gruppen: ['bedroom 🛏️', 'living room 🛋️'], elemente: [['bed', 'bedroom 🛏️'], ['pillow', 'bedroom 🛏️'], ['wardrobe', 'bedroom 🛏️'], ['sofa', 'living room 🛋️'], ['armchair', 'living room 🛋️']] },
              LU('I sleep in the __.', ['bedroom', 'kitchen', 'bathroom'], 'bedroom'),
              LU('I cook in the __.', ['kitchen', 'bedroom', 'garden'], 'kitchen'),
              LU('I have a shower in the __.', ['bathroom', 'living room', 'kitchen'], 'bathroom'),
              LU('I play football in the __.', ['garden', 'bathroom', 'kitchen'], 'garden'),
              LU('The cat is __ the box.', ['in', 'an', 'is'], 'in', '🐱📦'),
              S('The fridge is in the kitchen.', true),
              S('The bed is in the bathroom.', false, '🛏️', 'Das Bett steht im Schlafzimmer: in the bedroom.'),
              S('The car is in the garage.', true, '🚗'),
              S('The sofa is in the living room.', true, '🛋️'),
              HW("Where is the cat? It's on the bed.", ['🛏️', '🛋️', '🚽'], '🛏️', 'Hör zu! Wo ist die Katze?', 'on the bed = auf dem Bett'),
              HW("Where is the key? It's in the door.", ['🚪', '🛁', '📺'], '🚪', 'Hör zu! Wo ist der Schlüssel?', 'in the door = in der Tür'),
            ],
          },
        ],
      },
      {
        id: 'e3-saetze', titel: 'I like, I can …', symbol: '🗨️', bereich: 'Lesen und Schreiben',
        uebungen: [
          {
            id: 'e3-saetze-luecke', titel: 'Was passt?',
            aufgaben: [
              LU('I __ apples.', ['like', 'likes', 'am'], 'like', '🍎', 'I like = ich mag'),
              LU('Glutti __ apples.', ['likes', 'like', 'am'], 'likes', '🍎', 'Bei he, she und Namen hängt man ein -s an: Glutti likes.'),
              LU('I __ swim.', ['can', 'am', 'is'], 'can', '🏊', 'I can = ich kann'),
              LU('This __ my dog.', ['is', 'am', 'are'], 'is', '🐶'),
              LU('I __ a cat.', ['have got', 'has got', 'am'], 'have got', '🐱', 'I have got = ich habe'),
              LU("I __ like spiders.", ["don't", 'not', 'no'], "don't", '🕷️', "I don't like = ich mag nicht"),
              LU('__ is my sister.', ['This', 'These', 'I'], 'This', '👧'),
              LU('I can __ a bike.', ['ride', 'swim', 'read'], 'ride', '🚴'),
              LU('I can play the __.', ['guitar', 'swim', 'bike'], 'guitar', '🎸'),
              LU('I like __.', ['pizza', 'swim', 'blue'], 'pizza', '🍕'),
              LU('This is my __.', ['grandma', 'grandpa', 'brother'], 'grandma', '👵'),
              LU('Tropfi can __.', ['swim', 'ski', 'sing'], 'swim', '🏊'),
              LU('I like __.', ['dogs', 'cats', 'mice'], 'dogs', '🐶'),
              LU('My favourite colour is __.', ['green', 'red', 'blue'], 'green', kreis(FARBE_HEX.green, 90)),
              LU("It's a __ day.", ['sunny', 'rainy', 'snowy'], 'sunny', '☀️'),
            ],
          },
          {
            id: 'e3-saetze-bauen', titel: 'Sätze bauen',
            aufgaben: [
              SATZ(['I', 'like', 'pizza.']),
              SATZ(['I', 'can', 'swim.']),
              SATZ(['This', 'is', 'my', 'dog.']),
              SATZ(['I', 'can', 'play', 'football.']),
              SATZ(['I', 'have', 'got', 'a', 'cat.']),
              SATZ(['I', "don't", 'like', 'spiders.']),
              SATZ(['This', 'is', 'my', 'mum.']),
              SATZ(['Glutti', 'can', 'ride', 'a', 'bike.']),
              SATZ(['I', 'like', 'red', 'apples.']),
              SATZ(['This', 'is', 'Tropfi.']),
              SATZ(['Can', 'you', 'swim?']),
              SATZ(['I', 'am', 'eight.']),
              SATZ(['Knospi', 'likes', 'green', 'apples.']),
            ],
          },
        ],
      },
      {
        id: 'e3-weather', titel: 'Weather & seasons', symbol: '🌦️', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e3-weather-woerter', titel: 'Hören und schreiben', erzeuge: mix(WEATHER2.concat(SEASONS), ['hoer', 'bild', 'stimmt', 'deEn', 'dePaare', 'diktat'], { fragEn: "What's the weather like?" }) },
          {
            id: 'e3-weather-jahreszeiten', titel: 'Seasons',
            aufgaben: [
              S("In winter it's often cold and snowy.", true, '⛄'),
              S("In summer it's very cold.", false, '🏖️', 'Im Sommer ist es meistens heiß.'),
              S('In autumn the leaves fall from the trees.', true, '🍂'),
              S('In spring the flowers grow.', true, '🌷'),
              HW("It's rainy.", ['☂️', '🕶️', '🩳'], '☂️', 'Hör zu! Was brauchst du?'),
              HW("It's sunny and hot.", ['🕶️', '🧣', '🧤'], '🕶️', 'Hör zu! Was brauchst du?'),
              HW("It's cold and snowy.", ['🧤', '🩳', '👙'], '🧤', 'Hör zu! Was brauchst du?'),
              { typ: 'sortieren', frage: 'Ordne die Jahreszeiten. Fang mit spring an.', elemente: ['spring', 'summer', 'autumn', 'winter'] },
              LU("It's __ today. Let's fly a kite!", ['windy', 'foggy', 'snowy'], 'windy', '🪁'),
              LU("It's __. I can build a snowman.", ['snowy', 'sunny', 'hot'], 'snowy', '⛄'),
              LU("Look, a __! It's red, orange, yellow, green, blue and purple.", ['rainbow', 'cloud', 'sun'], 'rainbow', '🌈'),
              HW('autumn', ['Herbst', 'Frühling', 'Sommer'], 'Herbst', 'Hör zu! Welche Jahreszeit ist das?'),
              HW('spring', ['Frühling', 'Winter', 'Herbst'], 'Frühling', 'Hör zu! Welche Jahreszeit ist das?'),
              { typ: 'paare', frage: 'Was passt zusammen? Englisch – Deutsch', paare: [['spring', 'Frühling'], ['summer', 'Sommer'], ['autumn', 'Herbst'], ['winter', 'Winter']] },
            ],
          },
        ],
      },
    ],

    // =================================================================
    // 4. KLASSE – Sätze, Dialoge, kurze Lesetexte
    // =================================================================
    4: [
      {
        id: 'e4-sports', titel: 'Hobbies & sports', symbol: '🏀', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e4-sports-woerter', titel: 'Sportarten', erzeuge: mix(SPORTS4, ['hoer', 'bild', 'stimmt', 'deEn', 'dePaare', 'diktat'], { fragEn: 'What sport is it?' }) },
          {
            id: 'e4-sports-playgodo', titel: 'play, go or do?',
            aufgaben: [
              LU('I __ football.', ['play', 'go', 'do'], 'play', '⚽', 'Ballspiele: play football, play tennis …'),
              LU('I __ swimming.', ['go', 'play', 'do'], 'go', '🏊', 'Wörter mit -ing: go swimming, go skiing …'),
              LU('I __ judo.', ['do', 'play', 'go'], 'do', '🥋', 'Kampfsport und Turnen: do judo, do gymnastics.'),
              LU('I __ tennis.', ['play', 'go', 'do'], 'play', '🎾'),
              LU('We __ skiing in winter.', ['go', 'play', 'do'], 'go', '⛷️'),
              LU('She __ gymnastics.', ['does', 'plays', 'goes'], 'does', '🤸'),
              LU('He __ basketball.', ['plays', 'goes', 'does'], 'plays', '🏀'),
              LU('They __ cycling on Sundays.', ['go', 'play', 'do'], 'go', '🚴'),
              LU('I __ table tennis with my dad.', ['play', 'go', 'do'], 'play', '🏓'),
              LU('We __ ice hockey.', ['play', 'go', 'do'], 'play', '🏒'),
              LU('I __ climbing with my friends.', ['go', 'play', 'do'], 'go', '🧗'),
              LU('My sister __ horse riding.', ['goes', 'plays', 'does'], 'goes', '🏇'),
              S('You need a ball for football.', true, '⚽'),
              S('You need a ball for swimming.', false, '🏊', 'Zum Schwimmen brauchst du Wasser, keinen Ball.'),
              S('You need snow for skiing.', true, '⛷️'),
            ],
          },
        ],
      },
      {
        id: 'e4-jobs', titel: 'Jobs', symbol: '👩‍🚒', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e4-jobs-woerter', titel: 'Berufe', erzeuge: mix(JOBS4, ['hoer', 'bild', 'stimmt', 'deEn', 'dePaare', 'diktat'], { fragEn: "What's the job?" }) },
          {
            id: 'e4-jobs-raetsel', titel: 'Who am I?',
            aufgaben: [
              TX('I work in a hospital.\nI help ill people.\nWho am I?', ['a doctor', 'a pilot', 'a farmer'], 'a doctor'),
              TX('I fly planes.\nWho am I?', ['a pilot', 'a cook', 'a teacher'], 'a pilot'),
              TX('I work at a school.\nI help children learn.\nWho am I?', ['a teacher', 'a mechanic', 'a singer'], 'a teacher'),
              TX('I cook food in a restaurant.\nWho am I?', ['a cook', 'a firefighter', 'a builder'], 'a cook'),
              TX('I have got cows, pigs and hens.\nWho am I?', ['a farmer', 'a doctor', 'an artist'], 'a farmer'),
              TX('I put out fires.\nWho am I?', ['a firefighter', 'a teacher', 'a pilot'], 'a firefighter'),
              TX('I repair cars.\nWho am I?', ['a mechanic', 'a singer', 'a cook'], 'a mechanic'),
              TX('I fly into space in a rocket.\nWho am I?', ['an astronaut', 'a farmer', 'a builder'], 'an astronaut'),
              TX('I sing songs on a big stage.\nWho am I?', ['a singer', 'a mechanic', 'a doctor'], 'a singer'),
              TX('I paint beautiful pictures.\nWho am I?', ['an artist', 'a pilot', 'a firefighter'], 'an artist'),
              TX('I build houses.\nWho am I?', ['a builder', 'a teacher', 'a singer'], 'a builder'),
              TX('I help ill animals.\nWho am I?', ['a vet', 'a cook', 'a pilot'], 'a vet', 'vet = Tierärztin oder Tierarzt'),
              TX('I make bread and rolls.\nWho am I?', ['a baker', 'a mechanic', 'an astronaut'], 'a baker', 'baker = Bäckerin oder Bäcker'),
              TX('I help people and catch thieves.\nWho am I?', ['a police officer', 'a farmer', 'an artist'], 'a police officer'),
              TX('I do experiments in a lab.\nWho am I?', ['a scientist', 'a builder', 'a singer'], 'a scientist'),
            ],
          },
        ],
      },
      {
        id: 'e4-routine', titel: 'My day', symbol: '⏰', bereich: 'Hören und Sprechen',
        uebungen: [
          { id: 'e4-routine-woerter', titel: 'Was machst du?', erzeuge: mix(ROUTINE4, ['hoer', 'bild', 'stimmt', 'deEn', 'dePaare'], { hoerSatz: true, fragEn: 'What do you do?' }) },
          {
            id: 'e4-routine-tag', titel: 'Mein Tagesablauf',
            aufgaben: [
              SORT(['I get up.', 'I have breakfast.', 'I go to school.', 'I do my homework.', 'I go to bed.'], 'Ordne den Tag: Was kommt zuerst?'),
              SORT(['I get up.', 'I get dressed.', 'I have breakfast.', 'I go to school.'], 'Was kommt zuerst? Ordne den Morgen.'),
              LU('I __ my teeth.', ['brush', 'wash', 'have'], 'brush', '🪥'),
              LU('I have __ at seven o\'clock.', ['breakfast', 'bed', 'school'], 'breakfast', '🥣'),
              LU("I __ to bed at eight o'clock.", ['go', 'get', 'have'], 'go', '🛏️'),
              LU("I __ up at seven o'clock.", ['get', 'go', 'do'], 'get', '⏰'),
              LU('I __ a shower.', ['have', 'get', 'go'], 'have', '🚿'),
              LU('I __ my homework.', ['do', 'make', 'go'], 'do', '📝', 'Hausübung machen = do my homework'),
              LU('I get __.', ['dressed', 'school', 'breakfast'], 'dressed', '👕'),
              LU('In the evening I __ TV.', ['watch', 'see', 'look'], 'watch', '📺'),
              TX("Zappel gets up at seven o'clock. Zappel has breakfast at half past seven. Then Zappel goes to school.\n\nWhen does Zappel get up?", ["at seven o'clock", "at eight o'clock", 'at half past seven'], "at seven o'clock"),
              TX("Knospi does the homework at three o'clock. Then Knospi plays in the garden.\n\nWhat does Knospi do after the homework?", ['Knospi plays in the garden.', 'Knospi goes to bed.', 'Knospi has breakfast.'], 'Knospi plays in the garden.'),
              S("I have breakfast in the evening.", false, '🥣', 'Frühstück gibt es am Morgen: in the morning.'),
              S("I go to bed at night.", true, '🛏️'),
            ],
          },
        ],
      },
      {
        id: 'e4-restaurant', titel: 'Food & restaurant', symbol: '🍽️', bereich: 'Hören und Sprechen',
        uebungen: [
          { id: 'e4-restaurant-woerter', titel: 'Bestellen', erzeuge: mix(MENU4, ['hoer', 'bild', 'deEn', 'dePaare', 'diktat'], { hoerSatz: true, fragEn: 'What would you like?', frageHoer: 'Hör zu! Was bestellt das Kind?' }) },
          {
            id: 'e4-restaurant-dialog', titel: 'Im Restaurant',
            aufgaben: [
              HW('What would you like?', ["I'd like a pizza, please.", "I'm fine, thank you.", "It's three o'clock."], "I'd like a pizza, please."),
              HW('Anything to drink?', ['An orange juice, please.', 'Yes, I can.', "It's sunny."], 'An orange juice, please.'),
              HW('Here you are. Enjoy your meal!', ['Thank you.', 'Goodbye.', "I'm ten."], 'Thank you.'),
              TX('MENU\nPizza 7 €\nSpaghetti 6 €\nSalad 4 €\n\nHow much is the salad?', ['four euros', 'six euros', 'seven euros'], 'four euros'),
              TX('MENU\nSoup 3 €\nBurger 8 €\nPancakes 5 €\n\nHow much are the pancakes?', ['five euros', 'three euros', 'eight euros'], 'five euros'),
              TX('MENU\nChips 3 €\nChicken 9 €\nIce cream 4 €\n\nWhat costs nine euros?', ['the chicken', 'the chips', 'the ice cream'], 'the chicken'),
              GESPRAECH(['Hello! What would you like?', "I'd like spaghetti, please.", 'Anything to drink?', 'Water, please.']),
              LU("I'd __ a burger, please.", ['like', 'likes', 'liking'], 'like', '🍔'),
              LU('Can I __ the menu, please?', ['have', 'has', 'am'], 'have'),
              LU('You eat soup with a __.', ['spoon', 'fork', 'knife'], 'spoon', '🍲'),
              S('You drink water from a glass.', true, '💧'),
              S('Pancakes are a drink.', false, '🥞', 'Palatschinken isst man – they are food.'),
              S('Chips are made from potatoes.', true, '🍟'),
              { typ: 'wahl', frage: 'Du möchtest höflich bestellen. Was sagst du?', optionen: ["I'd like a salad, please.", 'Salad! Now!', 'Goodbye!'], richtig: "I'd like a salad, please." },
              { typ: 'wahl', frage: 'Du möchtest zahlen. Was sagst du?', optionen: ['Can I have the bill, please?', 'Can I have the menu, please?', 'Good morning!'], richtig: 'Can I have the bill, please?', hilfe: 'bill = Rechnung' },
            ],
          },
        ],
      },
      {
        id: 'e4-animals', titel: 'Wild & water animals', symbol: '🐬', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e4-animals-woerter', titel: 'Tiere', erzeuge: mix(ANIMALS4, ['hoer', 'bild', 'stimmt', 'deEn', 'dePaare', 'diktat']) },
          {
            id: 'e4-animals-bewegung', titel: 'How do animals move?',
            aufgaben: [
              S('A dolphin can swim.', true, '🐬'),
              S('A shark can fly.', false, '🦈', 'Ein Hai schwimmt im Meer.'),
              S('An eagle can fly.', true, '🦅'),
              S('A snake can walk.', false, '🐍', 'Eine Schlange hat keine Beine. Sie kriecht.'),
              S('A monkey can climb trees.', true, '🐵'),
              S('A crocodile can swim.', true, '🐊'),
              S('A penguin can swim.', true, '🐧'),
              S('A bat can fly.', true, '🦇'),
              S('A turtle is very fast.', false, '🐢', 'Schildkröten sind langsam: slow.'),
              S('A giraffe has got a long neck.', true, '🦒'),
              S('A whale is a small animal.', false, '🐳', 'Wale sind riesig: very big.'),
              { typ: 'zuordnen', frage: 'Where does it live? Sortiere!', gruppen: ['in the water 🌊', 'on land 🌳'], elemente: [['🐬', 'in the water 🌊'], ['🦈', 'in the water 🌊'], ['🐙', 'in the water 🌊'], ['🐳', 'in the water 🌊'], ['🦁', 'on land 🌳'], ['🦒', 'on land 🌳'], ['🐫', 'on land 🌳'], ['🦓', 'on land 🌳']] },
              { typ: 'wahl', frage: 'Where does a camel live?', optionen: ['in the desert', 'in the sea', 'in the snow'], richtig: 'in the desert', sprache: 'en', sprich: 'Where does a camel live?', bild: '🐫' },
              { typ: 'wahl', frage: 'Where does a shark live?', optionen: ['in the sea', 'in the desert', 'in a tree'], richtig: 'in the sea', sprache: 'en', sprich: 'Where does a shark live?', bild: '🦈' },
              { typ: 'wahl', frage: 'Where does a monkey live?', optionen: ['in the jungle', 'in the sea', 'in the desert'], richtig: 'in the jungle', sprache: 'en', sprich: 'Where does a monkey live?', bild: '🐵' },
              LU('A kangaroo can __.', ['jump', 'fly', 'swim'], 'jump', '🦘'),
              LU('A fish can __.', ['swim', 'climb', 'run'], 'swim', '🐟'),
              LU('A bird can __.', ['fly', 'swim', 'talk'], 'fly', '🐦'),
            ],
          },
        ],
      },
      {
        id: 'e4-world', titel: 'Around the world', symbol: '🌍', bereich: 'Lesen und Schreiben',
        uebungen: [
          {
            id: 'e4-world-laender', titel: 'Countries',
            aufgaben: [
              HW('What is the capital of Austria?', ['Vienna', 'Berlin', 'London'], 'Vienna', 'Hör zu und wähle!', 'Vienna = Wien'),
              HW('What is the capital of Germany?', ['Berlin', 'Rome', 'Paris'], 'Berlin', 'Hör zu und wähle!'),
              HW('What is the capital of England?', ['London', 'Madrid', 'Vienna'], 'London', 'Hör zu und wähle!'),
              HW('What is the capital of Italy?', ['Rome', 'Paris', 'Berlin'], 'Rome', 'Hör zu und wähle!', 'Rome = Rom'),
              HW('What is the capital of France?', ['Paris', 'London', 'Madrid'], 'Paris', 'Hör zu und wähle!'),
              HW('What language do people speak in England?', ['English', 'German', 'Italian'], 'English', 'Hör zu und wähle!'),
              HW('What language do people speak in Austria?', ['German', 'English', 'French'], 'German', 'Hör zu und wähle!'),
              HW('What language do people speak in Italy?', ['Italian', 'Spanish', 'German'], 'Italian', 'Hör zu und wähle!'),
              HW('What language do people speak in France?', ['French', 'English', 'Italian'], 'French', 'Hör zu und wähle!'),
              { typ: 'paare', frage: 'Land und Hauptstadt: Was passt zusammen?', paare: [['Austria', 'Vienna'], ['Germany', 'Berlin'], ['Italy', 'Rome'], ['France', 'Paris'], ['Spain', 'Madrid']] },
              HW('Where do kangaroos live?', ['in Australia', 'in Austria', 'in Italy'], 'in Australia', 'Hör zu und wähle!', 'Australia (Australien) ist nicht Austria (Österreich)!'),
              HW('Which country is next to Austria?', ['Germany', 'Australia', 'America'], 'Germany', 'Hör zu und wähle!'),
              S('London is in Austria.', false, null, 'London ist in England.'),
              S('Vienna is the capital of Austria.', true),
              S('People in America speak English.', true),
              S('Big Ben is a famous clock in London.', true, '🕰️'),
              { typ: 'wahl', frage: 'In Spain, people say “Hola!” What does it mean?', optionen: ['Hello!', 'Goodbye!', 'Thank you!'], richtig: 'Hello!', hilfe: 'Hola heißt auf Spanisch Hallo.' },
            ],
          },
          { id: 'e4-world-namen', titel: 'Länder auf Englisch', erzeuge: mix(COUNTRIES, ['dePaare', 'deEn', 'enDe', 'diktat'], { np: 5 }) },
        ],
      },
      {
        id: 'e4-special', titel: 'Special days', symbol: '🎃', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e4-special-woerter', titel: 'Halloween, Christmas …', erzeuge: mix(FESTE4, ['hoer', 'bild', 'stimmt', 'deEn', 'dePaare', 'diktat']) },
          {
            id: 'e4-special-feste', titel: 'Feste im Jahr',
            aufgaben: [
              S('At Halloween children say “Trick or treat!”', true, '🎃'),
              S('Halloween is in December.', false, '🎃', 'Halloween ist am 31. Oktober.'),
              S('Christmas is in December.', true, '🎄'),
              S('In England, Father Christmas brings the presents.', true, '🎅'),
              S('At Easter children look for eggs.', true, '🥚'),
              S('At Halloween many children wear costumes.', true, '👻'),
              S('A pumpkin is blue.', false, '🎃', 'Ein Kürbis ist meistens orange.'),
              S("Reindeer pull Father Christmas's sleigh.", true, '🦌', 'sleigh = Schlitten'),
              { typ: 'wahl', frage: 'What do children say at Halloween?', optionen: ['Trick or treat!', 'Merry Christmas!', 'Happy Easter!'], richtig: 'Trick or treat!', sprache: 'en', sprich: 'What do children say at Halloween?' },
              { typ: 'wahl', frage: 'What do you say on 25th December?', optionen: ['Merry Christmas!', 'Happy Easter!', 'Trick or treat!'], richtig: 'Merry Christmas!', sprache: 'en', sprich: 'What do you say on the twenty-fifth of December?' },
              { typ: 'wahl', frage: 'What do you say at Easter?', optionen: ['Happy Easter!', 'Merry Christmas!', 'Good night!'], richtig: 'Happy Easter!', sprache: 'en', sprich: 'What do you say at Easter?' },
              { typ: 'wahl', frage: "What do you say on your friend's birthday?", optionen: ['Happy birthday!', 'Trick or treat!', 'Goodbye!'], richtig: 'Happy birthday!', sprache: 'en', sprich: "What do you say on your friend's birthday?" },
              { typ: 'sortieren', frage: 'Was kommt im Jahr zuerst? Ordne!', elemente: ['Easter', 'summer holidays', 'Halloween', 'Christmas'] },
              LU('At Christmas we put a __ on top of the tree.', ['star', 'pumpkin', 'egg'], 'star', '⭐'),
              LU('At Halloween we make lanterns from __.', ['pumpkins', 'eggs', 'presents'], 'pumpkins', '🎃'),
            ],
          },
        ],
      },
      {
        id: 'e4-dialoge', titel: 'Short dialogues', symbol: '💬', bereich: 'Hören und Sprechen',
        uebungen: [
          {
            id: 'e4-dialoge-lesen', titel: 'Lies und hör zu',
            aufgaben: [
              TX("Glutti: Hi! How old are you?\nTropfi: I'm nine. And you?\nGlutti: I'm eight.\n\nHow old is Tropfi?", ['nine', 'eight', 'ten'], 'nine'),
              TX("Knospi: What's your favourite animal?\nZappel: I love horses!\n\nWhat is Zappel's favourite animal?", ['horses', 'dogs', 'cats'], 'horses'),
              TX("Tropfi: Can you swim?\nKnospi: No, I can't. But I can ride a bike.\n\nWhat can Knospi do?", ['ride a bike', 'swim', 'ski'], 'ride a bike'),
              TX("Glutti: Where are you from?\nBlubbs: I'm from Italy.\n\nWhere is Blubbs from?", ['Italy', 'Austria', 'England'], 'Italy'),
              TX("Moosi: Is it cold outside?\nZiffi: Yes, it's snowing!\n\nWhat's the weather like?", ["It's snowing.", "It's sunny.", "It's hot."], "It's snowing."),
              TX("Shop assistant: Can I help you?\nZappel: Yes, please. Two bananas, please.\nShop assistant: That's two euros.\n\nHow much are the bananas?", ['two euros', 'ten euros', 'one euro'], 'two euros'),
              TX("Glutti: What time is it?\nTropfi: It's half past three.\n\nWhat time is it?", ['half past three', "three o'clock", 'half past two'], 'half past three'),
              TX("Knospi: Have you got a pet?\nMoosi: Yes, I've got a hamster.\n\nWhat pet has Moosi got?", ['a hamster', 'a dog', 'a fish'], 'a hamster'),
              TX("Waiter: What would you like?\nZiffi: Pancakes, please.\nWaiter: And to drink?\nZiffi: Milk, please.\n\nWhat does Ziffi drink?", ['milk', 'water', 'juice'], 'milk'),
              TX("Blubbs: When is your birthday?\nZappel: It's in July.\n\nWhen is Zappel's birthday?", ['in July', 'in June', 'in January'], 'in July'),
              TX("Tropfi: Let's play football!\nGlutti: Sorry, I can't. I have to do my homework.\n\nWhat does Glutti have to do?", ['homework', 'football', 'shopping'], 'homework'),
              TX("Teacher: Open your books, please.\nKnospi: Which page?\nTeacher: Page twelve.\n\nWhich page?", ['12', '20', '2'], '12'),
              TX("Moosi: How are you today?\nBlubbs: I'm tired. I went to bed very late.\n\nHow is Blubbs?", ['tired', 'happy', 'hungry'], 'tired'),
              TX("Zappel: What's your favourite subject?\nZiffi: Art! I love painting.\n\nWhat's Ziffi's favourite subject?", ['Art', 'Maths', 'Music'], 'Art'),
              TX("Glutti: Where's my cap?\nTropfi: It's under the bed.\n\nWhere is the cap?", ['under the bed', 'on the table', 'in the bag'], 'under the bed'),
            ],
          },
          {
            id: 'e4-dialoge-antworten', titel: 'Was antwortest du?',
            aufgaben: [
              HW("What's your favourite food?", ['I love pizza.', "I'm ten.", "It's Monday."], 'I love pizza.'),
              HW('What do you do in your free time?', ['I play basketball.', "It's half past four.", "I'm from Austria."], 'I play basketball.'),
              HW('What time do you get up?', ["At seven o'clock.", 'In July.', 'By bus.'], "At seven o'clock."),
              HW('How do you get to school?', ['By bus.', "At eight o'clock.", 'In the kitchen.'], 'By bus.'),
              HW("What's the weather like today?", ["It's cloudy.", "I'm fine.", 'Yes, I can.'], "It's cloudy."),
              HW('What would you like to drink?', ['Apple juice, please.', 'Pancakes, please.', "I'm hungry."], 'Apple juice, please.'),
              HW('What do you want to be?', ['I want to be a pilot.', 'I want a pizza.', 'I am nine.'], 'I want to be a pilot.'),
              HW("Where's the bathroom, please?", ["It's next to the kitchen.", "It's sunny.", "It's three euros."], "It's next to the kitchen."),
              HW('Can you play the guitar?', ["No, I can't.", "No, I don't.", "No, I'm not."], "No, I can't."),
              HW('Do you like spiders?', ["No, I don't.", "No, I can't.", "No, it isn't."], "No, I don't."),
              HW('Is it your birthday today?', ['Yes, it is.', 'Yes, I do.', 'Yes, I can.'], 'Yes, it is.'),
              HW('Have you got a brother?', ['Yes, I have.', 'Yes, I am.', 'Yes, I do.'], 'Yes, I have.'),
              HW('Thank you very much!', ["You're welcome.", "I'm eight.", "It's cold."], "You're welcome."),
              HW("Sorry, I'm late.", ["That's OK.", 'Happy birthday!', 'Yes, I can.'], "That's OK."),
            ],
          },
        ],
      },
      {
        id: 'e4-lesen', titel: 'Short stories', symbol: '📖', bereich: 'Lesen und Schreiben',
        uebungen: [
          {
            id: 'e4-lesen-texte', titel: 'Kurze Texte',
            aufgaben: [
              TX('My name is Knospi. I am nine years old. I live in a small house with a big garden. I have got a dog. His name is Rocky.\n\nWhat pet has Knospi got?', ['a dog', 'a cat', 'a horse'], 'a dog'),
              TX('Tropfi loves the sea. Every summer Tropfi goes to Italy with the family. Tropfi swims and plays in the sand.\n\nWhere does Tropfi go in summer?', ['to Italy', 'to England', 'to the mountains'], 'to Italy'),
              TX('It is winter. It is very cold and it is snowing. Glutti puts on a warm coat, a scarf and gloves. Then Glutti builds a snowman.\n\nWhat does Glutti build?', ['a snowman', 'a house', 'a sandcastle'], 'a snowman'),
              TX("Zappel gets up at seven o'clock. Zappel has bread with honey and a glass of milk. Then Zappel goes to school by bus.\n\nHow does Zappel go to school?", ['by bus', 'by bike', 'on foot'], 'by bus'),
              TX('Moosi has got a big family: a mum, a dad, two sisters and one brother. Grandma lives with them, too.\n\nHow many sisters has Moosi got?', ['two', 'one', 'three'], 'two'),
              TX("Ziffi's favourite day is Saturday. On Saturday there is no school. Ziffi plays football in the park and watches a film in the evening.\n\nWhy does Ziffi like Saturday?", ['There is no school.', 'It is cold.', 'Ziffi goes to the doctor.'], 'There is no school.'),
              TX('Blubbs is at the zoo. Blubbs sees lions, monkeys and a big grey elephant. The monkeys are funny. They eat bananas.\n\nWhat do the monkeys eat?', ['bananas', 'apples', 'carrots'], 'bananas'),
              TX('Today is Monday. The children have English, Maths and Music. In Music they sing a song about animals.\n\nWhat do the children do in Music?', ['They sing a song.', 'They paint a picture.', 'They play football.'], 'They sing a song.'),
              TX('Zappel and Knospi go shopping. They buy apples, bread and cheese. It costs eight euros.\n\nHow much does it cost?', ['eight euros', 'six euros', 'ten euros'], 'eight euros'),
              TX("It is Halloween. Moosi wears a ghost costume. Moosi knocks on doors and says “Trick or treat!” Moosi gets lots of sweets.\n\nWhat does Moosi get?", ['sweets', 'presents', 'flowers'], 'sweets'),
              { typ: 'stimmt', frage: "Knospi's birthday is in May. Knospi has a party with six friends. They eat chocolate cake and play games.\n\nStimmt das?", aussage: "Knospi's birthday is in June.", richtig: false, sprache: 'en', sprich: "Knospi's birthday is in May. Knospi has a party with six friends. They eat chocolate cake and play games. Knospi's birthday is in June.", hilfe: 'Im Text steht: in May.' },
              { typ: 'stimmt', frage: 'Glutti likes hot days and sunny weather. Glutti does not like rain.\n\nStimmt das?', aussage: 'Glutti likes rain.', richtig: false, sprache: 'en', sprich: 'Glutti likes hot days and sunny weather. Glutti does not like rain. Glutti likes rain.', hilfe: 'Im Text steht: Glutti does not like rain.' },
              { typ: 'stimmt', frage: 'In the morning Tropfi is very hungry. Tropfi eats two eggs and a big apple.\n\nStimmt das?', aussage: 'Tropfi eats two eggs.', richtig: true, sprache: 'en', sprich: 'In the morning Tropfi is very hungry. Tropfi eats two eggs and a big apple. Tropfi eats two eggs.' },
              SORT(['Zappel gets up.', 'Zappel has breakfast.', 'Zappel goes to school.', 'Zappel comes home.'], 'Ordne die Geschichte!'),
            ],
          },
          { id: 'e4-lesen-saetze', titel: 'Lies: Passt der Satz?', erzeuge: h => G[h.waehle(['lesestimmt', 'lesesatz'])](h, h.waehle([ANIMALS3, FOOD3, CLOTHES2, TRANSPORT3, HOUSE3, JOBS4, FEELINGS2]), {}) },
        ],
      },
      {
        id: 'e4-time', titel: 'Time & calendar', symbol: '🕒', bereich: 'Zahlen und Zeit',
        uebungen: [
          { id: 'e4-time-uhr', titel: 'Half past, quarter to', erzeuge: h => h.waehle([U.hoer, U.wort, U.stimmt])(h, true) },
          { id: 'e4-time-kalender', titel: 'Days & months', erzeuge: mixFn([T.nachbar, T.diktat, M.sort, M.nachbar, M.deEn]) },
        ],
      },
      {
        id: 'e4-school', titel: 'School & subjects', symbol: '🏫', bereich: 'Wortschatz',
        uebungen: [
          { id: 'e4-school-woerter', titel: 'In der Schule', erzeuge: mix(SCHOOL4, ['hoer', 'bild', 'deEn', 'dePaare', 'diktat']) },
          {
            id: 'e4-school-faecher', titel: 'Subjects',
            aufgaben: [
              TX('In this subject you sing songs.\nWhat is it?', ['Music', 'Maths', 'PE'], 'Music'),
              TX('In this subject you count and add numbers.\nWhat is it?', ['Maths', 'Art', 'Music'], 'Maths'),
              TX('In this subject you paint pictures.\nWhat is it?', ['Art', 'Maths', 'English'], 'Art'),
              TX('In this subject you run and play games in the gym.\nWhat is it?', ['PE', 'German', 'Art'], 'PE', 'PE = Bewegung und Sport'),
              TX('In this subject you learn English words.\nWhat is it?', ['English', 'Music', 'PE'], 'English'),
              TX('TIMETABLE – Monday\n1. Maths\n2. German\n3. English\n4. PE\n\nWhat is the third lesson?', ['English', 'Maths', 'PE'], 'English'),
              TX('TIMETABLE – Tuesday\n1. German\n2. Music\n3. Maths\n4. Art\n\nWhat is the last lesson?', ['Art', 'German', 'Music'], 'Art'),
              TX('TIMETABLE – Friday\n1. English\n2. Maths\n3. PE\n4. German\n\nWhat is the first lesson?', ['English', 'PE', 'German'], 'English'),
              LU('My favourite __ is Art.', ['subject', 'teacher', 'day'], 'subject'),
              S('In PE we play football.', true, '⚽'),
              S('In Maths we sing songs.', false, '🔢', 'In Maths rechnen wir. Singen tun wir in Music.'),
              S('In Art we paint pictures.', true, '🎨'),
              { typ: 'paare', frage: 'Schulfächer: Was passt zusammen?', paare: [['Maths', 'Mathematik'], ['German', 'Deutsch'], ['English', 'Englisch'], ['Music', 'Musik'], ['PE', 'Bewegung und Sport'], ['Art', 'Bildnerische Erziehung']] },
              LU('Open your __, please.', ['books', 'chairs', 'doors'], 'books', '📕'),
            ],
          },
        ],
      },
    ],
  });
})();
