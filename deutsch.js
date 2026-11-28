// Lernmon – Deutsch: Buchstaben, Schreiben, Rechtschreiben, Sprachbetrachtung (1.–4. Klasse)
// Österreichisches Standarddeutsch, neue Rechtschreibung. Lesen ist ein eigenes Fach.
(function () {
  'use strict';

  // ---------- kleine Helfer ----------
  const ersetze = (satz, teil) => satz.replace('__', teil);
  function luecke(frage, satz, optionen, richtig, hilfe, extra) {
    const a = { typ: 'luecke', frage, satz, optionen, richtig };
    if (hilfe) a.hilfe = hilfe;
    return Object.assign(a, extra || {});
  }
  function wahl(frage, optionen, richtig, hilfe, extra) {
    const a = { typ: 'wahl', frage, optionen, richtig };
    if (hilfe) a.hilfe = hilfe;
    return Object.assign(a, extra || {});
  }
  function markiere(frage, hilfe) {
    return ([satz, richtig, eigeneHilfe]) => ({ typ: 'markieren', frage, satz, richtig, hilfe: eigeneHilfe || hilfe });
  }
  const frei = (frage, bild, mindestWoerter) => ({ typ: 'frei', frage, bild, mindestWoerter });
  // n verschiedene Elemente, deren Schlüssel (fn) sich unterscheiden
  function verschiedene(h, liste, n, fn) {
    const r = [], gesehen = new Set();
    for (const x of h.mischen(liste)) {
      const k = fn(x);
      if (!gesehen.has(k)) { gesehen.add(k); r.push(x); }
      if (r.length === n) break;
    }
    return r;
  }

  // =====================================================================
  // Wortlisten
  // =====================================================================

  // Bild → Wort (eindeutige Bilder, für Anlaute)
  const ANLAUT = [
    ['🍎', 'Apfel'], ['🚗', 'Auto'], ['🐒', 'Affe'], ['🐜', 'Ameise'], ['🍍', 'Ananas'],
    ['🍌', 'Banane'], ['🐻', 'Bär'], ['🌳', 'Baum'], ['🐝', 'Biene'], ['🚌', 'Bus'], ['📖', 'Buch'], ['🛏️', 'Bett'], ['🍐', 'Birne'],
    ['🐬', 'Delfin'], ['🐉', 'Drache'],
    ['🥚', 'Ei'], ['🦆', 'Ente'], ['🐘', 'Elefant'], ['🦉', 'Eule'], ['🍓', 'Erdbeere'],
    ['🐟', 'Fisch'], ['🦊', 'Fuchs'], ['🐸', 'Frosch'], ['🔥', 'Feuer'], ['✈️', 'Flugzeug'],
    ['🎸', 'Gitarre'], ['🥒', 'Gurke'], ['🦒', 'Giraffe'], ['🔔', 'Glocke'],
    ['🏠', 'Haus'], ['🐶', 'Hund'], ['🦈', 'Hai'], ['❤️', 'Herz'],
    ['🦔', 'Igel'], ['🏝️', 'Insel'],
    ['🐱', 'Katze'], ['🐄', 'Kuh'], ['👑', 'Krone'], ['🌵', 'Kaktus'], ['🧀', 'Käse'], ['🐊', 'Krokodil'], ['🕯️', 'Kerze'],
    ['🦁', 'Löwe'], ['🦙', 'Lama'], ['🔍', 'Lupe'],
    ['🐭', 'Maus'], ['🌙', 'Mond'], ['🧲', 'Magnet'],
    ['👃', 'Nase'],
    ['👵', 'Oma'], ['👴', 'Opa'], ['👂', 'Ohr'],
    ['🐧', 'Pinguin'], ['🍕', 'Pizza'], ['🐼', 'Panda'], ['🦜', 'Papagei'],
    ['🚀', 'Rakete'], ['💍', 'Ring'], ['🌈', 'Regenbogen'],
    ['☀️', 'Sonne'], ['🧦', 'Socke'], ['🧼', 'Seife'],
    ['🐯', 'Tiger'], ['🥁', 'Trommel'], ['🚪', 'Tür'],
    ['⌚', 'Uhr'],
    ['🐦', 'Vogel'], ['🌋', 'Vulkan'],
    ['🐳', 'Wal'], ['☁️', 'Wolke'],
    ['🦓', 'Zebra'], ['🍋', 'Zitrone'], ['🦷', 'Zahn'], ['⛺', 'Zelt'], ['🐐', 'Ziege'], ['🧅', 'Zwiebel'],
  ];
  const ANLAUT_BUCHST = [...new Set(ANLAUT.map(x => x[1][0]))];
  const VERWECHSEL = { V: 'F', F: 'V' }; // Vogel klingt wie F – nicht gemeinsam anbieten

  // Endlaut gut hörbar (keine Auslautverhärtung)
  const ENDLAUT = [
    ['👵', 'Oma'], ['👴', 'Opa'], ['🦙', 'Lama'], ['🦓', 'Zebra'], ['🐼', 'Panda'],
    ['🦔', 'Igel'], ['🐦', 'Vogel'], ['🐊', 'Krokodil'], ['🍎', 'Apfel'], ['🏝️', 'Insel'],
    ['🦁', 'Löwe'], ['👃', 'Nase'], ['🐝', 'Biene'], ['🦆', 'Ente'], ['🦉', 'Eule'], ['🐱', 'Katze'], ['🍌', 'Banane'], ['👑', 'Krone'],
    ['⌚', 'Uhr'], ['👂', 'Ohr'], ['🐯', 'Tiger'], ['🔥', 'Feuer'],
    ['🚗', 'Auto'], ['🥚', 'Ei'], ['🦈', 'Hai'], ['🦜', 'Papagei'],
    ['🚌', 'Bus'], ['🐭', 'Maus'], ['🏠', 'Haus'], ['🍍', 'Ananas'], ['🌵', 'Kaktus'],
    ['⛺', 'Zelt'], ['🐘', 'Elefant'], ['🧲', 'Magnet'], ['🛏️', 'Bett'],
    ['🐧', 'Pinguin'], ['🦷', 'Zahn'], ['🐬', 'Delfin'], ['🌋', 'Vulkan'],
    ['🌳', 'Baum'], ['❤️', 'Herz'],
  ];
  const ENDBUCHST = ['a', 'e', 'i', 'o', 'l', 'r', 's', 't', 'n', 'm', 'z'];

  // Silben (mit Bindestrich getrennt)
  const SILBEN = [
    ['🥚', 'Ei'], ['🐭', 'Maus'], ['🐶', 'Hund'], ['🌳', 'Baum'], ['🚌', 'Bus'], ['⌚', 'Uhr'], ['⛺', 'Zelt'], ['🌙', 'Mond'],
    ['🐟', 'Fisch'], ['🦊', 'Fuchs'], ['🐸', 'Frosch'], ['🐄', 'Kuh'], ['🦷', 'Zahn'], ['🍞', 'Brot'], ['📖', 'Buch'], ['🏠', 'Haus'],
    ['👵', 'O-ma'], ['👴', 'O-pa'], ['🦔', 'I-gel'], ['🚗', 'Au-to'], ['👃', 'Na-se'], ['🦆', 'En-te'], ['🦙', 'La-ma'],
    ['☀️', 'Son-ne'], ['🐯', 'Ti-ger'], ['🦓', 'Ze-bra'], ['🐱', 'Kat-ze'], ['🐝', 'Bie-ne'], ['🍎', 'Ap-fel'], ['🐒', 'Af-fe'],
    ['🦁', 'Lö-we'], ['🦉', 'Eu-le'], ['🍐', 'Bir-ne'], ['🕯️', 'Ker-ze'], ['👑', 'Kro-ne'], ['🐼', 'Pan-da'], ['🍕', 'Piz-za'],
    ['🐦', 'Vo-gel'], ['☁️', 'Wol-ke'], ['🏝️', 'In-sel'], ['🐫', 'Ka-mel'], ['🥒', 'Gur-ke'],
    ['🍌', 'Ba-na-ne'], ['🍍', 'A-na-nas'], ['🚀', 'Ra-ke-te'], ['🦒', 'Gi-raf-fe'], ['🍋', 'Zi-tro-ne'], ['🐧', 'Pin-gu-in'],
    ['🐜', 'A-mei-se'], ['🐘', 'E-le-fant'], ['🎸', 'Gi-tar-re'], ['🦜', 'Pa-pa-gei'], ['🐊', 'Kro-ko-dil'], ['🍓', 'Erd-bee-re'],
    ['☎️', 'Te-le-fon'], ['🥕', 'Ka-rot-te'], ['🚁', 'Hub-schrau-ber'],
    ['🌈', 'Re-gen-bo-gen'], ['🍫', 'Scho-ko-la-de'], ['🥑', 'A-vo-ca-do'], ['🍅', 'Pa-ra-dei-ser'], ['🍊', 'Man-da-ri-ne'], ['🖊️', 'Ku-gel-schrei-ber'],
  ];
  // für „Silben zusammensetzen“: mind. 3 Silben, keine Silbe doppelt
  const SILBEN_BAU = SILBEN.filter(([, s]) => {
    const t = s.toLowerCase().split('-');
    return t.length >= 3 && new Set(t).size === t.length;
  });

  // Reimpaare (jede Reimendung nur einmal)
  const REIME = [
    ['Maus', 'Haus'], ['Hand', 'Sand'], ['Hose', 'Dose'], ['Bein', 'Stein'], ['Kuh', 'Schuh'], ['Fisch', 'Tisch'],
    ['Hund', 'Mund'], ['Ball', 'Stall'], ['Kanne', 'Tanne'], ['Nase', 'Hase'], ['Topf', 'Kopf'], ['Rad', 'Bad'],
    ['Katze', 'Tatze'], ['Mücke', 'Brücke'], ['Baum', 'Traum'], ['Zahn', 'Hahn'], ['Socke', 'Glocke'], ['Sonne', 'Tonne'],
  ];

  // Lautgetreue Wörter zum Bild (1. Klasse)
  const BILD_WOERTER_1 = [
    ['👵', 'Oma'], ['👴', 'Opa'], ['🦔', 'Igel'], ['🥚', 'Ei'], ['🚗', 'Auto'], ['👃', 'Nase'], ['🦙', 'Lama'],
    ['🦆', 'Ente'], ['🦉', 'Eule'], ['🐯', 'Tiger'], ['🦓', 'Zebra'], ['🍌', 'Banane'], ['🍍', 'Ananas'], ['🐫', 'Kamel'],
    ['🚀', 'Rakete'], ['🐭', 'Maus'], ['🏠', 'Haus'], ['🚌', 'Bus'], ['⛺', 'Zelt'], ['🔍', 'Lupe'], ['🏝️', 'Insel'],
    ['🕯️', 'Kerze'], ['👑', 'Krone'], ['🧼', 'Seife'], ['🦁', 'Löwe'], ['🐬', 'Delfin'], ['🧲', 'Magnet'], ['🐼', 'Panda'],
    ['🐊', 'Krokodil'], ['🐧', 'Pinguin'], ['🐟', 'Fisch'],
  ];

  // Wörter zum Bild (2. Klasse, Grundwortschatz)
  const BILD_WOERTER_2 = [
    ['☀️', 'Sonne'], ['🐱', 'Katze'], ['🐶', 'Hund'], ['🌳', 'Baum'], ['🏠', 'Haus'], ['🍎', 'Apfel'], ['🐟', 'Fisch'],
    ['🐦', 'Vogel'], ['🐌', 'Schnecke'], ['🏫', 'Schule'], ['🌙', 'Mond'], ['⭐', 'Stern'], ['📖', 'Buch'], ['👓', 'Brille'],
    ['✂️', 'Schere'], ['🕯️', 'Kerze'], ['☁️', 'Wolke'], ['🛏️', 'Bett'], ['🦷', 'Zahn'], ['⌚', 'Uhr'], ['❤️', 'Herz'],
    ['🦔', 'Igel'], ['🐭', 'Maus'], ['🐸', 'Frosch'], ['🐝', 'Biene'], ['🔔', 'Glocke'], ['🐑', 'Schaf'], ['🐷', 'Schwein'],
    ['🦆', 'Ente'], ['🐄', 'Kuh'], ['🦉', 'Eule'], ['✋', 'Hand'], ['🦶', 'Fuß'], ['👃', 'Nase'], ['👂', 'Ohr'],
    ['🍞', 'Brot'], ['🧀', 'Käse'], ['🥚', 'Ei'], ['🔑', 'Schlüssel'], ['☂️', ['Regenschirm', 'Schirm']],
  ];

  // Wörter für das ABC (nach Anfangsbuchstaben)
  const ABC_WOERTER = {
    A: ['Affe', 'Ameise', 'Apfel', 'Auto'], B: ['Ball', 'Banane', 'Baum', 'Biene'], C: ['Clown', 'Computer'],
    D: ['Dach', 'Dose', 'Drache'], E: ['Ente', 'Esel', 'Eule'], F: ['Fisch', 'Frosch', 'Fuchs'], G: ['Garten', 'Gurke', 'Giraffe'],
    H: ['Hase', 'Haus', 'Hund'], I: ['Igel', 'Insel'], J: ['Jacke', 'Jause', 'Jänner'], K: ['Katze', 'Kerze', 'Krone'],
    L: ['Lampe', 'Löwe', 'Lupe'], M: ['Maus', 'Mond', 'Marille'], N: ['Nase', 'Nest', 'Nudel'], O: ['Ofen', 'Oma', 'Opa'],
    P: ['Pinguin', 'Puppe', 'Paradeiser'], Q: ['Qualle'], R: ['Rabe', 'Rose', 'Rakete'], S: ['Sonne', 'Semmel', 'Sessel'],
    T: ['Tasse', 'Tiger', 'Topfen'], U: ['Uhr', 'Ufo'], V: ['Vogel', 'Vulkan'], W: ['Wal', 'Wolke', 'Wurm'],
    Z: ['Zebra', 'Zahn', 'Zitrone'],
  };
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // Artikel + Nomen (Austriazismen mit eindeutigem Geschlecht)
  const ARTIKEL_NOMEN = [
    ['der', 'Hund'], ['die', 'Katze'], ['das', 'Haus'], ['der', 'Baum'], ['die', 'Blume'], ['das', 'Buch'], ['der', 'Tisch'],
    ['die', 'Tür'], ['das', 'Fenster'], ['der', 'Sessel'], ['die', 'Schule'], ['das', 'Auto'], ['der', 'Mond'], ['die', 'Sonne'],
    ['das', 'Bett'], ['der', 'Apfel'], ['die', 'Birne'], ['das', 'Ei'], ['der', 'Kasten'], ['die', 'Lampe'], ['das', 'Heft'],
    ['die', 'Semmel'], ['das', 'Sackerl'], ['die', 'Jause'], ['das', 'Brot'], ['der', 'Teller'], ['die', 'Gabel'], ['das', 'Messer'],
    ['der', 'Löffel'], ['die', 'Uhr'], ['das', 'Fahrrad'], ['der', 'Ball'], ['die', 'Maus'], ['das', 'Pferd'], ['der', 'Vogel'],
    ['die', 'Ente'], ['das', 'Schaf'], ['der', 'Käse'], ['die', 'Milch'], ['das', 'Glas'], ['der', 'Topfen'], ['die', 'Marille'],
    ['das', 'Zimmer'], ['der', 'Bleistift'], ['die', 'Schere'], ['das', 'Lineal'], ['das', 'Zelt'],
  ];

  // Einzahl → Mehrzahl
  const MEHRZAHL = [
    ['der', 'Hund', 'Hunde'], ['die', 'Katze', 'Katzen'], ['das', 'Haus', 'Häuser'], ['der', 'Baum', 'Bäume'],
    ['die', 'Blume', 'Blumen'], ['das', 'Buch', 'Bücher'], ['der', 'Tisch', 'Tische'], ['die', 'Maus', 'Mäuse'],
    ['das', 'Kind', 'Kinder'], ['der', 'Apfel', 'Äpfel'], ['die', 'Banane', 'Bananen'], ['das', 'Auto', 'Autos'],
    ['der', 'Ball', 'Bälle'], ['die', 'Schule', 'Schulen'], ['das', 'Ei', 'Eier'], ['der', 'Vogel', 'Vögel'],
    ['die', 'Ente', 'Enten'], ['das', 'Bett', 'Betten'], ['die', 'Hand', 'Hände'], ['das', 'Bild', 'Bilder'],
    ['der', 'Zahn', 'Zähne'], ['die', 'Nuss', 'Nüsse'], ['das', 'Heft', 'Hefte'], ['der', 'Stern', 'Sterne'],
    ['die', 'Kuh', 'Kühe'], ['das', 'Schaf', 'Schafe'], ['der', 'Fisch', 'Fische'], ['die', 'Tür', 'Türen'],
    ['das', 'Pferd', 'Pferde'], ['der', 'Wurm', 'Würmer'], ['die', 'Uhr', 'Uhren'], ['das', 'Glas', 'Gläser'],
    ['die', 'Semmel', 'Semmeln'], ['die', 'Marille', 'Marillen'], ['die', 'Jause', 'Jausen'], ['der', 'Topf', 'Töpfe'],
    ['der', 'Frosch', 'Frösche'], ['die', 'Wand', 'Wände'], ['das', 'Blatt', 'Blätter'],
  ];

  // Wortarten 2. Klasse (Namenwort / Zeitwort / Eigenschaftswort)
  const NOMEN_LISTE = ['Hund', 'Schule', 'Baum', 'Ball', 'Mama', 'Haus', 'Blume', 'Sonne', 'Kind', 'Apfel', 'Jause', 'Semmel', 'Tasche', 'Freund', 'Wald', 'Regen', 'Sessel', 'Heft'];
  const VERB_LISTE = ['laufen', 'spielen', 'lachen', 'schlafen', 'malen', 'singen', 'springen', 'lesen', 'schreiben', 'trinken', 'schwimmen', 'tanzen', 'rufen', 'bauen', 'kochen', 'rechnen'];
  const ADJ_LISTE = ['groß', 'klein', 'rot', 'schnell', 'lustig', 'laut', 'leise', 'warm', 'kalt', 'müde', 'nett', 'süß', 'hell', 'dunkel', 'weich', 'alt', 'neu', 'grün'];

  // Gegenteile (jedes Wort nur einmal)
  const GEGENTEILE = [
    ['groß', 'klein'], ['laut', 'leise'], ['warm', 'kalt'], ['hell', 'dunkel'], ['schnell', 'langsam'], ['alt', 'jung'],
    ['dick', 'dünn'], ['lang', 'kurz'], ['nass', 'trocken'], ['voll', 'leer'], ['weich', 'hart'], ['froh', 'traurig'],
    ['süß', 'sauer'], ['schwer', 'leicht'], ['früh', 'spät'], ['sauber', 'schmutzig'], ['stark', 'schwach'],
  ];

  // ck / k
  const CK = ['Bä__er', 'Schne__e', 'Ja__e', 'Glo__e', 'So__e', 'Zu__er', 'De__e', 'Rü__en', 'Sto__', 'Sa__', 'Fle__', 'Brü__e', 'Mü__e', 'Ro__', 'We__er', 'He__e', 'Da__el', 'E__e'];
  const K = ['Ban__', 'Schran__', 'Gur__e', 'Wol__e', 'Pau__e', 'Schau__el', 'Fun__e', 'On__el', 'Bal__on', 'Par__', 'Zir__us', 'Dan__e', 'dun__el', 'Mar__t'];
  // tz / z
  const TZ = ['Ka__e', 'Mü__e', 'Pla__', 'Ta__e', 'Bli__', 'Spi__e', 'Hi__e', 'Sa__', 'Pfü__e', 'Wi__', 'Ne__', 'Scha__', 'Spa__', 'Schmu__', 'Matra__e'];
  const Z = ['Ker__e', 'Pil__', 'Wur__el', 'Sal__', 'Hol__', 'Schnau__e', 'Bre__el', 'Kreu__', 'Schwan__', 'Wei__en', 'Tan__', 'Pel__', 'Ar__t', 'Hei__ung'];
  // doppelter oder einfacher Mitlaut: [Wort, richtig, falsch]
  const DOPPEL = [
    ['So__e', 'nn', 'n'], ['Ka__e', 'nn', 'n'], ['Ba__', 'll', 'l'], ['Te__er', 'll', 'l'], ['Su__e', 'pp', 'p'], ['Pu__e', 'pp', 'p'],
    ['Mu__er', 'tt', 't'], ['Be__', 'tt', 't'], ['Ta__e', 'ss', 's'], ['Ki__en', 'ss', 's'], ['Hi__el', 'mm', 'm'], ['Ha__er', 'mm', 'm'],
    ['So__er', 'mm', 'm'], ['A__e', 'ff', 'f'], ['Ko__er', 'ff', 'f'], ['Bri__e', 'll', 'l'], ['Schi__', 'ff', 'f'], ['Wa__er', 'ss', 's'],
    ['Ho__e', 's', 'ss'], ['Na__e', 'm', 'mm'], ['Ra__e', 'b', 'bb'], ['La__a', 'm', 'mm'], ['I__el', 'g', 'gg'], ['Hu__', 't', 'tt'],
    ['Bro__', 't', 'tt'], ['Tü__', 'r', 'rr'], ['Ki__o', 'n', 'nn'], ['Rake__e', 't', 'tt'], ['So__a', 'f', 'ff'], ['Mo__d', 'n', 'nn'],
  ];

  // ie / i
  const IE = ['B__ne', 'W__se', 'Br__f', 'Sp__gel', 'Z__ge', 'Fl__ge', 'R__se', 'T__r', 'Pap__r', 'sp__len', 'sch__f', 'v__l', 'v__r', 't__f', 'St__fel', 'l__b', 'D__b', 'fr__ren'];
  const I_KURZ = ['W__nd', 'K__nd', 'T__sch', 'F__sch', 'K__ste', 'B__ld', 'P__lz', 'M__lch', 'R__ng', 'H__mmel', 'Z__mmer', 'Schr__tt'];
  const I_MERK = ['T__ger', 'K__no', 'Krokod__l', 'K__lo']; // langes i ohne e

  // Dehnungs-h, doppelter Selbstlaut, einfacher Selbstlaut: [richtig, falsch, falsch, art]
  const LANG = [
    ['Zahn', 'Zaan', 'Zan', 'h'], ['Bahn', 'Baan', 'Ban', 'h'], ['Jahr', 'Jaar', 'Jar', 'h'], ['Zahl', 'Zaal', 'Zal', 'h'],
    ['Huhn', 'Huun', 'Hun', 'h'], ['Sohn', 'Soon', 'Son', 'h'], ['Bohne', 'Boone', 'Bone', 'h'], ['Stuhl', 'Stuul', 'Stul', 'h'],
    ['Mehl', 'Meel', 'Mel', 'h'], ['Fehler', 'Feeler', 'Feler', 'h'], ['wohnen', 'woonen', 'wonen', 'h'], ['fahren', 'faaren', 'faren', 'h'],
    ['Haar', 'Hahr', 'Har', 'aa'], ['Tee', 'Teh', 'Te', 'aa'], ['Zoo', 'Zoh', 'Zo', 'aa'], ['Schnee', 'Schneh', 'Schne', 'aa'],
    ['Beere', 'Behre', 'Bere', 'aa'], ['Fee', 'Feh', 'Fe', 'aa'], ['Klee', 'Kleh', 'Kle', 'aa'], ['Saal', 'Sahl', 'Sal', 'aa'],
    ['Name', 'Nahme', 'Naame', '-'], ['Hose', 'Hohse', 'Hoose', '-'], ['Tor', 'Tohr', 'Toor', '-'], ['Ofen', 'Ohfen', 'Oofen', '-'],
    ['Schule', 'Schuhle', 'Schuule', '-'], ['Blume', 'Bluhme', 'Bluume', '-'], ['Brot', 'Broht', 'Broot', '-'], ['Rose', 'Rohse', 'Roose', '-'],
    ['Esel', 'Ehsel', 'Eesel', '-'], ['Tal', 'Tahl', 'Taal', '-'],
  ];

  // ss / ß
  const SS = ['Wa__er', 'Ta__e', 'Ki__en', 'Schlü__el', 'Kla__e', 'Me__er', 'Flu__', 'Ku__', 'Nu__', 'Schlo__', 'e__en', 'la__en', 'mü__en', 'be__er', 'na__', 'Se__el', 'Rü__el', 'Schü__el', 'wi__en'];
  const SZ = ['Stra__e', 'Fu__', 'gro__', 'sü__', 'Gru__', 'hei__', 'wei__', 'Strau__', 'drau__en', 'flei__ig', 'Grie__', 'So__e', 'gie__en', 'bei__en', 'Fü__e', 'Grö__e', 'grü__en', 'Flo__'];

  // Auslaut: verlängern  [Wort, richtig, falsch, verlängert]
  const AUSLAUT = [
    ['Hun__', 'd', 't', 'Hunde'], ['Kin__', 'd', 't', 'Kinder'], ['Wal__', 'd', 't', 'Wälder'], ['Bil__', 'd', 't', 'Bilder'],
    ['Han__', 'd', 't', 'Hände'], ['Mun__', 'd', 't', 'Münder'], ['Freun__', 'd', 't', 'Freunde'], ['Fel__', 'd', 't', 'Felder'],
    ['Lie__', 'd', 't', 'Lieder'], ['Klei__', 'd', 't', 'Kleider'], ['Mon__', 'd', 't', 'Monde'], ['run__', 'd', 't', 'runde'],
    ['Aben__', 'd', 't', 'Abende'], ['Pfer__', 'd', 't', 'Pferde'],
    ['Bro__', 't', 'd', 'Brote'], ['Hu__', 't', 'd', 'Hüte'], ['Zel__', 't', 'd', 'Zelte'], ['Wel__', 't', 'd', 'Welten'],
    ['gu__', 't', 'd', 'gute'], ['Sala__', 't', 'd', 'Salate'], ['Zei__', 't', 'd', 'Zeiten'], ['al__', 't', 'd', 'alte'],
    ['kal__', 't', 'd', 'kälter'], ['Krau__', 't', 'd', 'Kräuter'],
    ['Kor__', 'b', 'p', 'Körbe'], ['Die__', 'b', 'p', 'Diebe'], ['gel__', 'b', 'p', 'gelbe'], ['lie__', 'b', 'p', 'liebe'],
    ['Kal__', 'b', 'p', 'Kälber'], ['Sie__', 'b', 'p', 'Siebe'], ['hal__', 'b', 'p', 'halbe'], ['Stau__', 'b', 'p', 'staubig'],
    ['Ber__', 'g', 'k', 'Berge'], ['We__', 'g', 'k', 'Wege'], ['Ta__', 'g', 'k', 'Tage'], ['Zu__', 'g', 'k', 'Züge'],
    ['Zwer__', 'g', 'k', 'Zwerge'], ['klu__', 'g', 'k', 'kluge'], ['Flu__', 'g', 'k', 'Flüge'], ['Zwei__', 'g', 'k', 'Zweige'],
    ['Sie__', 'g', 'k', 'Siege'], ['Bur__', 'g', 'k', 'Burgen'],
    ['Schran__', 'k', 'g', 'Schränke'], ['kran__', 'k', 'g', 'kranke'],['star__', 'k', 'g', 'starke'], ['Vol__', 'k', 'g', 'Völker'],
  ];

  // Ableiten ä/e, äu/eu  [Wort, richtig, falsch, verwandtes Wort oder null]
  const ABLEITEN = [
    ['H__nde', 'ä', 'e', 'Hand'], ['Gl__ser', 'ä', 'e', 'Glas'], ['W__lder', 'ä', 'e', 'Wald'], ['l__nger', 'ä', 'e', 'lang'],
    ['B__nke', 'ä', 'e', 'Bank'], ['tr__gt', 'ä', 'e', 'tragen'], ['f__hrt', 'ä', 'e', 'fahren'], ['D__cher', 'ä', 'e', 'Dach'],
    ['M__nner', 'ä', 'e', 'Mann'], ['w__rmer', 'ä', 'e', 'warm'], ['schl__ft', 'ä', 'e', 'schlafen'], ['Bl__tter', 'ä', 'e', 'Blatt'], ['R__der', 'ä', 'e', 'Rad'],
    ['B__tt', 'e', 'ä', null], ['H__ft', 'e', 'ä', null], ['f__st', 'e', 'ä', null], ['W__lt', 'e', 'ä', null], ['G__ld', 'e', 'ä', null],
    ['B__rg', 'e', 'ä', null], ['H__md', 'e', 'ä', null], ['K__rze', 'e', 'ä', null],
    ['B__me', 'äu', 'eu', 'Baum'], ['M__se', 'äu', 'eu', 'Maus'], ['H__ser', 'äu', 'eu', 'Haus'], ['tr__men', 'äu', 'eu', 'Traum'],
    ['l__ft', 'äu', 'eu', 'laufen'], ['R__ber', 'äu', 'eu', 'rauben'], ['Str__cher', 'äu', 'eu', 'Strauch'], ['B__che', 'äu', 'eu', 'Bauch'],
    ['Fr__nd', 'eu', 'äu', null], ['F__er', 'eu', 'äu', null], ['n__n', 'eu', 'äu', null], ['Kr__z', 'eu', 'äu', null],
    ['Z__g', 'eu', 'äu', null], ['B__le', 'eu', 'äu', null],
  ];

  // Erzeuger für Rechtschreib-Lücken (werden auch im Mischmasch der 4. Klasse verwendet)
  const R = {
    ck(h) {
      const istCk = Math.random() < 0.55, w = h.waehle(istCk ? CK : K), r = istCk ? 'ck' : 'k';
      return luecke('ck oder k?', w, ['ck', 'k'], r,
        (istCk ? 'Nach einem kurzen Selbstlaut schreibt man ck: ' : 'Nach einem Mitlaut, einem langen Selbstlaut oder Zwielaut steht nur k: ') + ersetze(w, r), { fest: true });
    },
    tz(h) {
      const istTz = Math.random() < 0.55, w = h.waehle(istTz ? TZ : Z), r = istTz ? 'tz' : 'z';
      return luecke('tz oder z?', w, ['tz', 'z'], r,
        (istTz ? 'Nach einem kurzen Selbstlaut schreibt man tz: ' : 'Nach einem Mitlaut, einem langen Selbstlaut oder Zwielaut steht nur z: ') + ersetze(w, r), { fest: true });
    },
    doppel(h) {
      const [w, r, f] = h.waehle(DOPPEL);
      const kurz = r.length === 2;
      return luecke('Ein Mitlaut oder zwei?', w, h.mischen([r, f]), r,
        (kurz ? 'Kurzer Selbstlaut davor: Der Mitlaut wird verdoppelt: ' : 'Langer Selbstlaut davor: Nur ein Mitlaut: ') + ersetze(w, r));
    },
    ie(h) {
      const x = Math.random();
      if (x < 0.55) { const w = h.waehle(IE); return luecke('ie oder i?', w, ['ie', 'i'], 'ie', 'Das i klingt lang. Meistens schreibt man dann ie: ' + ersetze(w, 'ie'), { fest: true }); }
      if (x < 0.85) { const w = h.waehle(I_KURZ); return luecke('ie oder i?', w, ['ie', 'i'], 'i', 'Das i klingt kurz. Dann schreibt man nur i: ' + ersetze(w, 'i'), { fest: true }); }
      const w = h.waehle(I_MERK); return luecke('ie oder i?', w, ['ie', 'i'], 'i', 'Merkwort! Hier klingt das i lang, aber man schreibt nur i: ' + ersetze(w, 'i'), { fest: true });
    },
    ss(h) {
      const istSs = Math.random() < 0.5, w = h.waehle(istSs ? SS : SZ), r = istSs ? 'ss' : 'ß';
      return luecke('ss oder ß?', w, ['ss', 'ß'], r,
        (istSs ? 'Kurzer Selbstlaut davor → ss: ' : 'Langer Selbstlaut oder Zwielaut davor → ß: ') + ersetze(w, r), { fest: true });
    },
    auslaut(h) {
      const [w, r, f, lang] = h.waehle(AUSLAUT);
      const opt = [r, f].sort();
      return luecke('Welcher Buchstabe fehlt am Ende? Verlängere das Wort!', w, opt, r,
        `Verlängern: ${lang} – jetzt hörst du es. Also: ${ersetze(w, r)}`, { fest: true });
    },
    ableiten(h) {
      const [w, r, f, verwandt] = h.waehle(ABLEITEN);
      const opt = r.length === 1 ? ['ä', 'e'] : ['äu', 'eu'];
      const hilfe = verwandt
        ? `Ableiten: ${verwandt} → ${ersetze(w, r)}`
        : `Es gibt kein verwandtes Wort mit ${r === 'e' ? 'a' : 'au'}. Darum: ${ersetze(w, r)}`;
      return luecke(r.length === 1 ? 'ä oder e?' : 'äu oder eu?', w, opt, r, hilfe, { fest: true });
    },
  };

  // Zeitformen: [Person, Gegenwart, Mitvergangenheit, Vergangenheit, Zukunft]
  const VERBEN = [
    ['ich', 'laufe', 'lief', 'bin gelaufen', 'werde laufen'],
    ['du', 'schreibst', 'schriebst', 'hast geschrieben', 'wirst schreiben'],
    ['er', 'fährt', 'fuhr', 'ist gefahren', 'wird fahren'],
    ['sie', 'singt', 'sang', 'hat gesungen', 'wird singen'],
    ['wir', 'essen', 'aßen', 'haben gegessen', 'werden essen'],
    ['ihr', 'spielt', 'spieltet', 'habt gespielt', 'werdet spielen'],
    ['die Kinder', 'lachen', 'lachten', 'haben gelacht', 'werden lachen'],
    ['ich', 'trinke', 'trank', 'habe getrunken', 'werde trinken'],
    ['du', 'kommst', 'kamst', 'bist gekommen', 'wirst kommen'],
    ['es', 'regnet', 'regnete', 'hat geregnet', 'wird regnen'],
    ['wir', 'gehen', 'gingen', 'sind gegangen', 'werden gehen'],
    ['er', 'liest', 'las', 'hat gelesen', 'wird lesen'],
    ['ich', 'sehe', 'sah', 'habe gesehen', 'werde sehen'],
    ['Mia', 'schwimmt', 'schwamm', 'ist geschwommen', 'wird schwimmen'],
    ['wir', 'bringen', 'brachten', 'haben gebracht', 'werden bringen'],
    ['du', 'denkst', 'dachtest', 'hast gedacht', 'wirst denken'],
    ['er', 'nimmt', 'nahm', 'hat genommen', 'wird nehmen'],
    ['ich', 'finde', 'fand', 'habe gefunden', 'werde finden'],
    ['sie', 'hilft', 'half', 'hat geholfen', 'wird helfen'],
    ['ich', 'spiele', 'spielte', 'habe gespielt', 'werde spielen'],
    ['du', 'lachst', 'lachtest', 'hast gelacht', 'wirst lachen'],
    ['er', 'malt', 'malte', 'hat gemalt', 'wird malen'],
    ['wir', 'lernen', 'lernten', 'haben gelernt', 'werden lernen'],
    ['ich', 'gehe', 'ging', 'bin gegangen', 'werde gehen'],
    ['wir', 'singen', 'sangen', 'haben gesungen', 'werden singen'],
    ['ich', 'esse', 'aß', 'habe gegessen', 'werde essen'],
    ['wir', 'fahren', 'fuhren', 'sind gefahren', 'werden fahren'],
    ['sie', 'schläft', 'schlief', 'hat geschlafen', 'wird schlafen'],
    ['er', 'findet', 'fand', 'hat gefunden', 'wird finden'],
    ['wir', 'rufen', 'riefen', 'haben gerufen', 'werden rufen'],
    ['der Hund', 'bellt', 'bellte', 'hat gebellt', 'wird bellen'],
    ['Tim', 'baut', 'baute', 'hat gebaut', 'wird bauen'],
    ['ich', 'bin', 'war', 'bin gewesen', 'werde sein'],
    ['du', 'hast', 'hattest', 'hast gehabt', 'wirst haben'],
    ['er', 'gibt', 'gab', 'hat gegeben', 'wird geben'],
    ['ich', 'weiß', 'wusste', 'habe gewusst', 'werde wissen'],
    ['er', 'springt', 'sprang', 'ist gesprungen', 'wird springen'],
    ['ihr', 'lauft', 'lieft', 'seid gelaufen', 'werdet laufen'],
  ];
  const ZEITEN = ['Gegenwart', 'Mitvergangenheit', 'Vergangenheit', 'Zukunft'];

  // =====================================================================
  // 1. KLASSE
  // =====================================================================
  const K1 = [
    {
      id: 'd1-buchstaben', titel: 'Buchstaben spuren', symbol: '✍️', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd1-buchstaben-gross', titel: 'Große Buchstaben', erzeuge: h => {
          const z = h.waehle('ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ'.split(''));
          return { typ: 'spuren', frage: `Spur das große ${z} nach.`, zeichen: z };
        } },
        { id: 'd1-buchstaben-klein', titel: 'Kleine Buchstaben', erzeuge: h => {
          const z = h.waehle('abcdefghijklmnopqrstuvwxyzäöüß'.split(''));
          return { typ: 'spuren', frage: `Spur das kleine ${z} nach.`, zeichen: z };
        } },
        { id: 'd1-buchstaben-paare', titel: 'Groß und klein', erzeuge: h => {
          const b = h.einige('ABDEFGHKMNRTU'.split(''), 5);
          return { typ: 'paare', frage: 'Verbinde den großen und den kleinen Buchstaben.', paare: b.map(x => [x, x.toLowerCase()]) };
        } },
      ],
    },
    {
      id: 'd1-anlaute', titel: 'Anlaute', symbol: '🔤', bereich: '(Zu-)Hören und Sprechen',
      uebungen: [
        { id: 'd1-anlaute-buchstabe', titel: 'Wie beginnt das Wort?', erzeuge: h => {
          const [bild, wort] = h.waehle(ANLAUT);
          const b = wort[0];
          const andere = h.einige(ANLAUT_BUCHST.filter(x => x !== b && x !== VERWECHSEL[b]), 3);
          return { typ: 'wahl', frage: 'Mit welchem Buchstaben beginnt das Wort?', bild, optionen: [b].concat(andere), richtig: b, hilfe: `${wort} beginnt mit ${b}.` };
        } },
        { id: 'd1-anlaute-bild', titel: 'Welches Bild passt?', erzeuge: h => {
          const ziel = h.waehle(ANLAUT);
          const b = ziel[1][0];
          const andere = verschiedene(h, ANLAUT.filter(x => x[1][0] !== b && x[1][0] !== VERWECHSEL[b]), 3, x => x[1][0]);
          return { typ: 'wahl', frage: `Was beginnt mit ${b}?`, optionen: [ziel[0]].concat(andere.map(x => x[0])), richtig: ziel[0], hilfe: `${ziel[1]} beginnt mit ${b}.` };
        } },
      ],
    },
    {
      id: 'd1-laute', titel: 'Laute hören', symbol: '👂', bereich: '(Zu-)Hören und Sprechen',
      uebungen: [
        { id: 'd1-laute-ende', titel: 'Wie endet das Wort?', erzeuge: h => {
          const [bild, wort] = h.waehle(ENDLAUT);
          const e = wort.slice(-1);
          const andere = h.einige(ENDBUCHST.filter(x => x !== e), 3);
          return { typ: 'wahl', frage: 'Mit welchem Buchstaben endet das Wort?', bild, optionen: [e].concat(andere), richtig: e, hilfe: `${wort} endet mit ${e}.` };
        } },
        { id: 'd1-laute-reime', titel: 'Was reimt sich?', erzeuge: h => (
          { typ: 'paare', frage: 'Was reimt sich? Verbinde.', paare: h.einige(REIME, 4), hilfe: 'Wörter reimen sich, wenn sie am Ende gleich klingen: Maus – Haus.' }
        ) },
      ],
    },
    {
      id: 'd1-silben', titel: 'Silben klatschen', symbol: '👏', bereich: '(Zu-)Hören und Sprechen',
      uebungen: [
        { id: 'd1-silben-zaehlen', titel: 'Wie viele Silben?', erzeuge: h => {
          const [bild, s] = h.waehle(SILBEN);
          const wort = s.replace(/-/g, ''), n = s.split('-').length;
          return { typ: 'wahl', frage: `Klatsch mit! Wie viele Silben hat ${wort}?`, bild, optionen: ['1', '2', '3', '4'], richtig: String(n), fest: true,
            hilfe: n === 1 ? `${wort} hat nur eine Silbe.` : `Klatsch: ${s.split('-').join(' – ')}. Das sind ${n} Silben.` };
        } },
        { id: 'd1-silben-bauen', titel: 'Silben zusammensetzen', erzeuge: h => {
          const [bild, s] = h.waehle(SILBEN_BAU);
          return { typ: 'sortieren', frage: 'Bau das Wort! Tipp die Silben der Reihe nach an.', bild, elemente: s.split('-'), hilfe: `Das Wort heißt ${s.replace(/-/g, '')}: ${s.split('-').join(' – ')}.` };
        } },
      ],
    },
    {
      id: 'd1-verbindungen', titel: 'Au, Ei, Sch und Co.', symbol: '🐭', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd1-verbindungen-luecke', titel: 'Was fehlt?', aufgaben: [
          luecke('Was fehlt?', 'M__s', ['au', 'ei', 'eu'], 'au', 'Maus', { bild: '🐭' }),
          luecke('Was fehlt?', 'H__s', ['au', 'ei', 'eu'], 'au', 'Haus', { bild: '🏠' }),
          luecke('Was fehlt?', '__to', ['Au', 'Ei', 'Eu'], 'Au', 'Auto', { bild: '🚗' }),
          luecke('Was fehlt?', 'B__m', ['au', 'ie', 'eu'], 'au', 'Baum', { bild: '🌳' }),
          luecke('Was fehlt?', 'R__pe', ['au', 'ei', 'eu'], 'au', 'Raupe', { bild: '🐛' }),
          luecke('Was fehlt?', 'B__ne', ['ie', 'au', 'eu'], 'ie', 'Biene', { bild: '🐝' }),
          luecke('Was fehlt?', 'Zw__bel', ['ie', 'ei', 'eu'], 'ie', 'Zwiebel', { bild: '🧅' }),
          luecke('Was fehlt?', 'S__fe', ['ei', 'au', 'eu'], 'ei', 'Seife', { bild: '🧼' }),
          luecke('Was fehlt?', '__s', ['Ei', 'Ie', 'Eu'], 'Ei', 'Eis', { bild: '🍦' }),
          luecke('Was fehlt?', '__le', ['Eu', 'Au', 'Ie'], 'Eu', 'Eule', { bild: '🦉' }),
          luecke('Was fehlt?', 'F__er', ['eu', 'au', 'ie'], 'eu', 'Feuer', { bild: '🔥' }),
          luecke('Was fehlt?', 'Fi__', ['sch', 'ch', 'st'], 'sch', 'Fisch', { bild: '🐟' }),
          luecke('Was fehlt?', '__af', ['Sch', 'St', 'Ch'], 'Sch', 'Schaf', { bild: '🐑' }),
          luecke('Was fehlt?', '__ere', ['Sch', 'St', 'Sp'], 'Sch', 'Schere', { bild: '✂️' }),
          luecke('Was fehlt?', '__ern', ['St', 'Sch', 'Sp'], 'St', 'Stern', { bild: '⭐' }),
          luecke('Was fehlt?', '__uhl', ['St', 'Sch', 'Sp'], 'St', 'Stuhl', { bild: '🪑' }),
          luecke('Was fehlt?', '__inne', ['Sp', 'St', 'Sch'], 'Sp', 'Spinne', { bild: '🕷️' }),
        ].map(a => Object.assign(a, { hilfe: 'Das Wort heißt: ' + a.hilfe })) },
      ],
    },
    {
      id: 'd1-bildwoerter', titel: 'Wörter zum Bild', symbol: '🖼️', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd1-bildwoerter-schreiben', titel: 'Schreib das Wort', erzeuge: h => {
          const [bild, w] = h.waehle(BILD_WOERTER_1);
          return { typ: 'eingabe', frage: 'Was ist das? Schreib das Wort.', bild, tastatur: 'text', loesung: [w, w.toUpperCase()], hilfe: `Das Wort heißt: ${w}` };
        } },
      ],
    },
    {
      id: 'd1-saetze', titel: 'Sätze', symbol: '🧱', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd1-saetze-bauen', titel: 'Sätze bauen', aufgaben: [
          ['Die', 'Sonne', 'scheint.'], ['Mia', 'hat', 'einen', 'Hund.'], ['Der', 'Ball', 'ist', 'rot.'], ['Oma', 'backt', 'einen', 'Kuchen.'],
          ['Tim', 'malt', 'ein', 'Haus.'], ['Die', 'Maus', 'ist', 'klein.'], ['Glutti', 'isst', 'ein', 'Eis.'], ['Ich', 'lese', 'ein', 'Buch.'],
          ['Wir', 'spielen', 'im', 'Garten.'], ['Der', 'Igel', 'schläft.'], ['Tropfi', 'springt', 'in', 'die', 'Lacke.'], ['Das', 'Auto', 'fährt', 'schnell.'],
          ['Der', 'Vogel', 'singt', 'laut.'], ['Ich', 'habe', 'eine', 'Katze.'], ['Zappel', 'tanzt', 'gern.'], ['Die', 'Ente', 'schwimmt', 'im', 'Teich.'],
          ['Opa', 'liest', 'die', 'Zeitung.'], ['Das', 'Baby', 'lacht.'],
        ].map(e => ({ typ: 'sortieren', frage: 'Bau den Satz! Tipp die Wörter der Reihe nach an.', elemente: e, hilfe: 'Der Satz beginnt mit einem großen Buchstaben und endet mit einem Punkt.' })) },
        { id: 'd1-saetze-gross', titel: 'Groß oder klein?', aufgaben: [
          ['mia hat einen hund.', ['mia', 'hund']], ['der ball ist rot.', ['der', 'ball']], ['tim isst eine banane.', ['tim', 'banane']],
          ['die katze schläft.', ['die', 'katze']], ['oma backt einen kuchen.', ['oma', 'kuchen']], ['glutti mag eis.', ['glutti', 'eis']],
          ['ich male eine sonne.', ['ich', 'sonne']], ['wir fahren mit dem bus.', ['wir', 'bus']], ['lena hat ein rotes auto.', ['lena', 'auto']],
          ['der igel ist klein.', ['der', 'igel']], ['papa kocht suppe.', ['papa', 'suppe']], ['das buch ist neu.', ['das', 'buch']],
          ['tropfi spielt im regen.', ['tropfi', 'regen']], ['die ente schwimmt.', ['die', 'ente']], ['ali hat eine maus.', ['ali', 'maus']],
        ].map(markiere('Welche Wörter schreibt man groß? Tipp sie an.', 'Groß schreibt man: das erste Wort im Satz, Namen und Namenwörter (Hund, Ball).')) },
      ],
    },
    {
      id: 'd1-hoerdiktat', titel: 'Hördiktat', symbol: '🎧', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd1-hoerdiktat-woerter', titel: 'Wörter hören und schreiben', erzeuge: h => {
          const w = h.waehle(['Mama', 'Papa', 'Oma', 'Opa', 'Igel', 'Auto', 'Nase', 'Rose', 'Hose', 'Dose', 'Lama', 'Sofa', 'Limo', 'Hase', 'Esel',
            'Ofen', 'Rabe', 'Salat', 'Nudel', 'Lupe', 'Kino', 'Radio', 'Kamel', 'Rakete', 'Banane', 'Ananas', 'Melone', 'Maus', 'Haus', 'Bus', 'Zelt', 'Tor']);
          return { typ: 'eingabe', frage: 'Hör gut zu und schreib das Wort.', sprich: w, bild: '🎧', tastatur: 'text', loesung: [w, w.toUpperCase()], hilfe: `So schreibt man es: ${w}` };
        } },
      ],
    },
    {
      id: 'd1-schreibwerkstatt', titel: 'Schreibwerkstatt', symbol: '📝', bereich: 'Verfassen von Texten',
      uebungen: [
        { id: 'd1-schreibwerkstatt-bilder', titel: 'Schreib zum Bild', aufgaben: [
          frei('Schreib einen kurzen Satz zum Bild.', '🐱🧶', 3),
          frei('Was siehst du? Schreib es auf.', '☀️🏖️', 2),
          frei('Was isst du gern? Schreib es auf.', '🍦😋', 2),
          frei('Der Hund … Wie geht der Satz weiter?', '🐶🦴', 3),
          frei('Es regnet. Was brauchst du?', '🌧️☂️', 2),
          frei('Wer wohnt bei dir? Schreib es auf.', '🏠', 2),
          frei('Wie kommst du zur Schule?', '🚗🚌🚲', 3),
          frei('Welches Obst magst du?', '🍎🍌🍐', 2),
          frei('Schreib einen Satz zu den Fischen.', '🐟🐠', 3),
          frei('Was machst du im Schnee?', '⛄❄️', 3),
          frei('Was macht dich froh?', '😊', 2),
          frei('Erfinde ein Lernmon. Wie heißt es?', '👾', 2),
          frei('Wie heißt du? Was ist dein Lieblingstier?', '🐾', 3),
          frei('Was spielst du gern?', '⚽🧸', 2),
        ] },
      ],
    },
  ];

  // =====================================================================
  // 2. KLASSE
  // =====================================================================
  const K2 = [
    {
      id: 'd2-schoenschreiben', titel: 'Schön schreiben', symbol: '✍️', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd2-schoenschreiben-spuren', titel: 'Wörter spuren', erzeuge: h => {
          const w = h.waehle(['Haus', 'Maus', 'Oma', 'Opa', 'Hund', 'Igel', 'Ball', 'Baum', 'Kind', 'Mond', 'Tisch', 'Brot', 'Apfel', 'Katze',
            'Vogel', 'Fisch', 'Hand', 'Wald', 'Sonne', 'Blume', 'Hase', 'Auto', 'Eis', 'Rose', 'Nest', 'Buch', 'Uhr', 'Zelt', 'Kuh',
            'groß', 'klein', 'malen', 'lesen', 'Bogi', 'Moosi', 'Ziffi']);
          return { typ: 'spuren', frage: `Spur das Wort nach: ${w}`, zeichen: w };
        } },
        { id: 'd2-schoenschreiben-bild', titel: 'Wörter zum Bild', erzeuge: h => {
          const [bild, w] = h.waehle(BILD_WOERTER_2);
          const l = Array.isArray(w) ? w : [w];
          return { typ: 'eingabe', frage: 'Schreib das Wort zum Bild. Denk an den großen Anfangsbuchstaben!', bild, tastatur: 'text', loesung: l, hilfe: `Das Wort heißt: ${l[0]}` };
        } },
      ],
    },
    {
      id: 'd2-abc', titel: 'Das ABC', symbol: '🔤', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd2-abc-ordnen', titel: 'Nach dem ABC ordnen', erzeuge: h => {
          const buchst = h.einige(Object.keys(ABC_WOERTER), 4).sort();
          return { typ: 'sortieren', frage: 'Ordne die Wörter nach dem ABC.', elemente: h.mischen(buchst).sort().map(b => h.waehle(ABC_WOERTER[b])),
            hilfe: 'Schau auf den ersten Buchstaben. Welcher kommt im ABC zuerst?' };
        } },
        { id: 'd2-abc-nachbar', titel: 'Davor oder danach?', erzeuge: h => {
          const nach = Math.random() < 0.5;
          const i = nach ? h.zz(0, 24) : h.zz(1, 25);
          const r = ALPHABET[nach ? i + 1 : i - 1];
          const kand = [];
          for (let d = -3; d <= 4; d++) { const j = i + d; if (j >= 0 && j < 26 && j !== i && ALPHABET[j] !== r) kand.push(ALPHABET[j]); }
          return { typ: 'wahl', frage: `Welcher Buchstabe kommt im ABC ${nach ? 'nach' : 'vor'} ${ALPHABET[i]}?`, optionen: [r].concat(h.einige(kand, 3)), richtig: r,
            hilfe: `Sag das ABC auf: … ${ALPHABET.slice(Math.max(0, i - 2), i + 3).join(', ')} …` };
        } },
        { id: 'd2-abc-luecke', titel: 'ABC-Lücke', erzeuge: h => {
          const i = h.zz(1, 24);
          const r = ALPHABET[i];
          const kand = ALPHABET.filter((x, j) => Math.abs(j - i) <= 4 && j !== i && j !== i - 1 && j !== i + 1);
          return luecke('Welcher Buchstabe fehlt?', `${ALPHABET[i - 1]}  __  ${ALPHABET[i + 1]}`, [r].concat(h.einige(kand, 2)), r,
            `Im ABC kommt nach ${ALPHABET[i - 1]} das ${r}.`);
        } },
      ],
    },
    {
      id: 'd2-laute', titel: 'Selbstlaute und Co.', symbol: '🅰️', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd2-laute-sortieren', titel: 'Selbstlaut, Umlaut, Mitlaut', erzeuge: h => {
          const s = h.einige(['a', 'e', 'i', 'o', 'u'], 2).map(x => [x, 'Selbstlaut']);
          const u = h.einige(['ä', 'ö', 'ü'], 2).map(x => [x, 'Umlaut']);
          const m = h.einige('bdfghklmnprstwz'.split(''), 3).map(x => [x, 'Mitlaut']);
          return { typ: 'zuordnen', frage: 'Sortiere die Buchstaben.', gruppen: ['Selbstlaut', 'Umlaut', 'Mitlaut'], elemente: h.mischen(s.concat(u, m)),
            hilfe: 'Selbstlaute: a, e, i, o, u. Umlaute: ä, ö, ü. Alle anderen Buchstaben sind Mitlaute.' };
        } },
        { id: 'd2-laute-zwielaute', titel: 'au, ei, eu, äu', aufgaben: [
          luecke('Welcher Zwielaut fehlt?', 'Die M__s ist klein.', ['au', 'ei', 'eu'], 'au'),
          luecke('Welcher Zwielaut fehlt?', 'Mein Fr__nd heißt Ali.', ['eu', 'ei', 'au'], 'eu'),
          luecke('Welcher Zwielaut fehlt?', 'Der B__m ist hoch.', ['au', 'ei', 'eu'], 'au'),
          luecke('Welcher Zwielaut fehlt?', 'Ich habe zwei B__ne.', ['ei', 'au', 'eu'], 'ei'),
          luecke('Welcher Zwielaut fehlt?', 'Die Sonne sch__nt.', ['ei', 'au', 'eu'], 'ei'),
          luecke('Welcher Zwielaut fehlt?', 'Das F__er ist heiß.', ['eu', 'au', 'ie'], 'eu'),
          luecke('Welcher Zwielaut fehlt?', 'Am Abend ist es dr__ßen dunkel.', ['au', 'ei', 'eu'], 'au'),
          luecke('Welcher Zwielaut fehlt?', 'Wir fahren mit dem Bus nach H__se.', ['au', 'ei', 'eu'], 'au'),
          luecke('Welcher Zwielaut fehlt?', 'Die Kinder fr__en sich.', ['eu', 'au', 'ie'], 'eu'),
          luecke('Welcher Zwielaut fehlt?', 'Ich esse ein __s.', ['Ei', 'Ie', 'Eu'], 'Ei'),
          luecke('Welcher Zwielaut fehlt?', 'Die __le ruft in der Nacht.', ['Eu', 'Au', 'Ie'], 'Eu'),
          luecke('Welcher Zwielaut fehlt?', 'Wir spielen h__te im Park.', ['eu', 'ei', 'ie'], 'eu'),
          luecke('Welcher Zwielaut fehlt?', 'Mama k__ft Milch.', ['au', 'ei', 'eu'], 'au'),
          luecke('Welcher Zwielaut fehlt?', 'Der Hund b__ßt nicht.', ['ei', 'au', 'eu'], 'ei'),
          luecke('Welcher Zwielaut fehlt?', 'Die B__me sind grün.', ['äu', 'eu', 'au'], 'äu', 'Baum → Bäume. Gibt es ein Wort mit au, schreibt man äu.'),
          luecke('Welcher Zwielaut fehlt?', 'Die M__se laufen weg.', ['äu', 'eu', 'au'], 'äu', 'Maus → Mäuse. Gibt es ein Wort mit au, schreibt man äu.'),        ] },
      ],
    },
    {
      id: 'd2-nomen', titel: 'Namenwörter', symbol: '🏷️', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd2-nomen-finden', titel: 'Namenwörter finden', aufgaben: [
          ['Der Hund spielt mit dem Ball.', ['Hund', 'Ball']], ['Mia isst einen Apfel.', ['Mia', 'Apfel']],
          ['Die Katze schläft auf dem Sofa.', ['Katze', 'Sofa']], ['Im Garten blühen Blumen.', ['Garten', 'Blumen']],
          ['Oma backt einen Kuchen.', ['Oma', 'Kuchen']], ['Der Vogel sitzt auf dem Baum.', ['Vogel', 'Baum']],
          ['Glutti trinkt Kakao aus einer Tasse.', ['Glutti', 'Kakao', 'Tasse']], ['Am Morgen scheint die Sonne.', ['Morgen', 'Sonne']],
          ['Tim legt das Buch in die Schultasche.', ['Tim', 'Buch', 'Schultasche']], ['Die Kinder bauen einen Schneemann.', ['Kinder', 'Schneemann']],
          ['Papa kauft Semmeln beim Bäcker.', ['Papa', 'Semmeln', 'Bäcker']], ['Der Igel frisst eine Schnecke.', ['Igel', 'Schnecke']],
          ['Moosi wohnt im Wald.', ['Moosi', 'Wald']], ['Die Lehrerin schreibt an die Tafel.', ['Lehrerin', 'Tafel']],
          ['Ali hat eine neue Jacke.', ['Ali', 'Jacke']], ['In der Jause sind Brot und Käse.', ['Jause', 'Brot', 'Käse']],
        ].map(markiere('Tipp alle Namenwörter (Nomen) an.', 'Namenwörter sind Menschen, Tiere, Pflanzen und Dinge. Man schreibt sie groß.')) },
        { id: 'd2-nomen-begleiter', titel: 'der, die oder das?', erzeuge: h => {
          const [a, n] = h.waehle(ARTIKEL_NOMEN);
          return luecke('Welcher Begleiter passt?', `__ ${n}`, ['der', 'die', 'das'], a, `Es heißt: ${a} ${n}`, { fest: true });
        } },
        { id: 'd2-nomen-mehrzahl', titel: 'Mehrzahl schreiben', erzeuge: h => {
          const [a, ez, mz] = h.waehle(MEHRZAHL);
          return { typ: 'eingabe', frage: 'Schreib die Mehrzahl.', vor: `${a} ${ez} → die`, tastatur: 'text', loesung: mz, hilfe: `Eins: ${a} ${ez}. Viele: die ${mz}.` };
        } },
        { id: 'd2-nomen-paare', titel: 'Einzahl und Mehrzahl', erzeuge: h => (
          { typ: 'paare', frage: 'Verbinde die Einzahl mit der Mehrzahl.', paare: h.einige(MEHRZAHL, 5).map(x => [x[1], x[2]]) }
        ) },
      ],
    },
    {
      id: 'd2-wortarten', titel: 'Wortarten', symbol: '🧩', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd2-wortarten-sortieren', titel: 'Wörter sortieren', erzeuge: h => {
          const e = h.einige(NOMEN_LISTE, 2).map(x => [x, 'Namenwort'])
            .concat(h.einige(VERB_LISTE, 2).map(x => [x, 'Zeitwort']), h.einige(ADJ_LISTE, 2).map(x => [x, 'Eigenschaftswort']));
          return { typ: 'zuordnen', frage: 'Ist es ein Namenwort, ein Zeitwort oder ein Eigenschaftswort?', gruppen: ['Namenwort', 'Zeitwort', 'Eigenschaftswort'], elemente: h.mischen(e),
            hilfe: 'Namenwort (Nomen): Hund, Haus. Zeitwort (Verb): was man tut – laufen. Eigenschaftswort (Adjektiv): wie etwas ist – groß.' };
        } },
        { id: 'd2-wortarten-verben', titel: 'Zeitwörter finden', aufgaben: [
          ['Der Hund bellt laut.', ['bellt']], ['Mia singt und tanzt.', ['singt', 'tanzt']], ['Wir spielen im Hof.', ['spielen']],
          ['Tim liest ein Buch.', ['liest']], ['Die Katze schläft und schnurrt.', ['schläft', 'schnurrt']], ['Zappel springt über den Bach.', ['springt']],
          ['Oma kocht Suppe.', ['kocht']], ['Ich male einen Drachen.', ['male']], ['Die Kinder lachen.', ['lachen']],
          ['Der Vogel fliegt zum Nest.', ['fliegt']], ['Emma trinkt Saft.', ['trinkt']], ['Ali schwimmt im See.', ['schwimmt']],
          ['Wir essen Marillenknödel.', ['essen']], ['Der Wind weht und die Blätter fallen.', ['weht', 'fallen']], ['Funzel leuchtet in der Nacht.', ['leuchtet']],
        ].map(markiere('Tipp alle Zeitwörter (Verben) an.', 'Zeitwörter sagen, was jemand tut oder was passiert: laufen, lachen, schlafen.')) },
        { id: 'd2-wortarten-gegenteile', titel: 'Gegenteile', erzeuge: h => (
          { typ: 'paare', frage: 'Verbinde die Gegenteile.', paare: h.einige(GEGENTEILE, 5), hilfe: 'Eigenschaftswörter haben oft ein Gegenteil: groß – klein.' }
        ) },
      ],
    },
    {
      id: 'd2-rechtschreiben', titel: 'ck, tz und Doppelte', symbol: '🔍', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd2-rechtschreiben-ck', titel: 'ck oder k?', erzeuge: R.ck },
        { id: 'd2-rechtschreiben-tz', titel: 'tz oder z?', erzeuge: R.tz },
        { id: 'd2-rechtschreiben-doppel', titel: 'Doppelte Mitlaute', erzeuge: R.doppel },
      ],
    },
    {
      id: 'd2-saetze', titel: 'Sätze und Satzzeichen', symbol: '❓', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd2-saetze-zeichen', titel: 'Punkt oder Fragezeichen?', aufgaben: [
          ['Wie heißt du__', '?'], ['Ich heiße Lena__', '.'], ['Wo wohnst du__', '?'], ['Der Hund bellt__', '.'],
          ['Kommst du mit__', '?'], ['Heute regnet es__', '.'], ['Hast du Hunger__', '?'], ['Wir gehen in den Park__', '.'],
          ['Was isst du gern__', '?'], ['Glutti mag Marillen__', '.'], ['Wann beginnt die Schule__', '?'], ['Mein Bruder ist sechs Jahre alt__', '.'],
          ['Wer hat das gemacht__', '?'], ['Spielst du mit mir__', '?'], ['Die Blumen blühen__', '.'], ['Warum lachst du__', '?'],
        ].map(([s, r]) => luecke('Welches Satzzeichen passt?', s, ['.', '?'], r,
          r === '?' ? 'Das ist eine Frage. Am Ende steht ein Fragezeichen.' : 'Das ist ein Erzählsatz. Am Ende steht ein Punkt.', { fest: true })) },
        { id: 'd2-saetze-bauen', titel: 'Sätze bauen', aufgaben: [
          ['Ich', 'gehe', 'gern', 'in', 'die', 'Schule.'], ['Die', 'Katze', 'trinkt', 'gern', 'Milch.'], ['Am', 'Sonntag', 'fahren', 'wir', 'zur', 'Oma.'],
          ['Tropfi', 'spielt', 'mit', 'dem', 'Ball.'], ['Der', 'Bus', 'kommt', 'um', 'acht', 'Uhr.'], ['Heute', 'ist', 'das', 'Wetter', 'schön.'],
          ['Wo', 'ist', 'meine', 'Mütze?'], ['Kannst', 'du', 'mir', 'helfen?'], ['Im', 'Winter', 'bauen', 'wir', 'einen', 'Schneemann.'],
          ['Meine', 'Schwester', 'liest', 'ein', 'Buch.'], ['Die', 'Vögel', 'singen', 'im', 'Baum.'], ['Möchtest', 'du', 'eine', 'Semmel?'],
          ['Zum', 'Frühstück', 'esse', 'ich', 'ein', 'Ei.'], ['Moosi', 'hat', 'grüne', 'Haare.'], ['Wann', 'kommt', 'der', 'Zug?'],
        ].map(e => ({ typ: 'sortieren', frage: 'Bau den Satz! Tipp die Wörter der Reihe nach an.', elemente: e, hilfe: 'Das erste Wort beginnt groß. Am Ende steht ein Punkt oder ein Fragezeichen.' })) },
      ],
    },
    {
      id: 'd2-wortfamilie', titel: 'Wortfamilien', symbol: '🏡', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd2-wortfamilie-fremd', titel: 'Wer gehört nicht dazu?', aufgaben: [
          ['fahren', ['Fahrrad', 'Fahrer', 'abfahren'], 'Farbe'], ['spielen', ['Spielplatz', 'Spieler', 'verspielt'], 'Spiegel'],
          ['backen', ['Bäcker', 'Backofen', 'gebacken'], 'Bach'], ['Haus', ['Hausaufgabe', 'Häuschen', 'Haustür'], 'Haut'],
          ['schreiben', ['Schreibheft', 'Schreiber', 'abschreiben'], 'Schrei'], ['lesen', ['Lesebuch', 'Leser', 'vorlesen'], 'leise'],
          ['Schule', ['Schüler', 'Schultasche', 'Schulweg'], 'Schuh'], ['Wald', ['Waldweg', 'Waldtier', 'Urwald'], 'Wal'],
          ['Hund', ['Hundehütte', 'Hündin', 'Hundeleine'], 'Hunger'], ['Sonne', ['sonnig', 'Sonnenbrille', 'Sonnenschein'], 'Sohn'],
          ['malen', ['Maler', 'Malstift', 'bemalen'], 'Mahlzeit'], ['warm', ['Wärme', 'aufwärmen', 'lauwarm'], 'Wurm'],
          ['Brot', ['Butterbrot', 'Brotdose', 'Schwarzbrot'], 'Boot'], ['fliegen', ['Flugzeug', 'Abflug', 'Flieger'], 'Flasche'],
          ['singen', ['Sänger', 'Gesang', 'Singvogel'], 'Sinn'],
        ].map(([f, gut, fremd]) => wahl(`Welches Wort gehört nicht zur Wortfamilie „${f}“?`, gut.concat(fremd), fremd,
          `„${fremd}“ sieht ähnlich aus, hat aber mit „${f}“ nichts zu tun.`)) },
        { id: 'd2-wortfamilie-zusammen', titel: 'Wörter zusammensetzen', aufgaben: [
          ['Schnee', 'Mann'], ['Haus', 'Tür'], ['Apfel', 'Baum'], ['Fuß', 'Ball'], ['Regen', 'Schirm'], ['Zahn', 'Bürste'],
          ['Hand', 'Schuh'], ['Mond', 'Licht'], ['Feuer', 'Wehr'], ['Rad', 'Weg'], ['Eis', 'Bär'], ['Bett', 'Decke'],
          ['Topfen', 'Strudel'], ['Spiel', 'Platz'], ['Bus', 'Fahrer'], ['Wald', 'Weg'],
        ].map(([a, b]) => ({ typ: 'eingabe', frage: `Setz die Wörter zusammen: ${a} + ${b}`, tastatur: 'text', loesung: a + b.toLowerCase(),
          hilfe: `Das zweite Wort schreibst du klein dazu: ${a + b.toLowerCase()}` })) },
      ],
    },
    {
      id: 'd2-hoerdiktat', titel: 'Hördiktat', symbol: '🎧', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd2-hoerdiktat-woerter', titel: 'Wörter: groß oder klein?', erzeuge: h => {
          const w = h.waehle(['Schule', 'Freund', 'Mutter', 'Vater', 'Kind', 'Hund', 'Katze', 'Baum', 'Sonne', 'Wasser', 'Fenster', 'Tafel',
            'Heft', 'Jause', 'Semmel', 'Blume', 'Vogel', 'Zimmer', 'Straße', 'Fahrrad', 'wir spielen', 'ich laufe', 'sie lacht',
            'er schreibt', 'wir lesen', 'du rechnest', 'ich komme', 'groß', 'klein', 'schnell', 'lustig', 'heute', 'immer', 'warm', 'kalt']);
          return { typ: 'eingabe', frage: 'Hör gut zu und schreib. Groß oder klein?', sprich: w, bild: '🎧', tastatur: 'text', loesung: w,
            hilfe: `So schreibt man es: ${w}. Namenwörter schreibt man groß, die anderen Wörter klein.` };
        } },
        { id: 'd2-hoerdiktat-saetze', titel: 'Kleine Sätze', aufgaben: [
          'Der Hund bellt.', 'Ich lese gern.', 'Mama kocht.', 'Wir spielen Ball.', 'Die Sonne scheint.', 'Tim hat Hunger.',
          'Das Eis ist kalt.', 'Ich gehe zur Schule.', 'Oma backt Kekse.', 'Der Ball ist rot.', 'Die Katze schläft.',
          'Wir malen ein Bild.', 'Lena singt laut.', 'Mein Heft ist blau.',
        ].map(s => ({ typ: 'eingabe', frage: 'Hör gut zu und schreib den Satz. Denk an den Punkt!', sprich: s, bild: '🎧', tastatur: 'text', loesung: s, hilfe: `So schreibt man es: ${s}` })) },
      ],
    },
    {
      id: 'd2-schreibwerkstatt', titel: 'Schreibwerkstatt', symbol: '📝', bereich: 'Verfassen von Texten',
      uebungen: [
        { id: 'd2-schreibwerkstatt-bilder', titel: 'Schreib zum Bild', aufgaben: [
          frei('Schreib zwei Sätze zum Bild.', '🐶🌳', 6),
          frei('Wie feierst du deinen Geburtstag? Schreib zwei Sätze.', '🎂🎁', 6),
          frei('Was machst du gern im Winter?', '☃️❄️', 5),
          frei('Was ist heute in deiner Jause?', '🍎🥪', 4),
          frei('Eine Katze findet eine Schachtel. Was passiert dann?', '🐱📦', 6),
          frei('Nach dem Regen kommt ein Regenbogen. Schreib etwas dazu.', '🌧️🌈', 5),
          frei('Glutti ist ein kleines Feuer-Lernmon. Was macht Glutti heute?', '🔥😊', 6),
          frei('Was machst du in der Pause am liebsten?', '🏫', 5),
          frei('Welches Tier hättest du gern? Warum?', '🐾', 6),
          frei('Was siehst du im Herbst? Schreib zwei Sätze.', '🍂🌰', 5),
          frei('Du fliegst zum Mond. Was nimmst du mit?', '🚀🌙', 5),
          frei('Mit wem spielst du gern? Was spielt ihr?', '🤝', 6),
        ] },
      ],
    },
  ];

  // =====================================================================
  // 3. KLASSE
  // =====================================================================
  const NACHSCHLAGEN_GRUPPEN = [
    ['Ball', 'Bett', 'Biene', 'Boot', 'Brot', 'Bus', 'Blume'],
    ['Sand', 'Senf', 'Sieb', 'Sofa', 'Suppe', 'Schule', 'Stern', 'Spiel'],
    ['Maus', 'Mehl', 'Milch', 'Mond', 'Mund'],
    ['Katze', 'Kerze', 'Kino', 'Korb', 'Kuchen', 'Kleid', 'Kreis'],
    ['Tasse', 'Teller', 'Tiger', 'Topf', 'Tulpe', 'Traum'],
    ['Hase', 'Heft', 'Himmel', 'Hose', 'Hund'],
    ['Fahne', 'Feder', 'Fisch', 'Frosch', 'Fuchs', 'Flasche'],
    ['Garten', 'Geld', 'Gold', 'Gurke', 'Glas', 'Gras'],
  ];
  const GRUNDFORM = [
    ['lief', 'laufen', ['liefen', 'läuft']], ['sang', 'singen', ['sangen', 'singt']], ['schrieb', 'schreiben', ['schrieben', 'schreibt']],
    ['aß', 'essen', ['aßen', 'isst']], ['fuhr', 'fahren', ['fuhren', 'fährt']], ['rief', 'rufen', ['riefen', 'ruft']],
    ['gibt', 'geben', ['gab', 'gibst']], ['liest', 'lesen', ['las', 'lies']], ['trank', 'trinken', ['tranken', 'trinkt']],
    ['nimmt', 'nehmen', ['nahm', 'nimm']], ['flog', 'fliegen', ['flogen', 'fliegt']], ['schwamm', 'schwimmen', ['schwammen', 'schwimmt']],
    ['Häuser', 'Haus', ['Häusern', 'Hauses']], ['Bücher', 'Buch', ['Büchern', 'Buches']], ['Äpfel', 'Apfel', ['Äpfeln', 'Apfels']],
    ['größer', 'groß', ['größte', 'am größten']], ['schöner', 'schön', ['schönste', 'am schönsten']],
  ];
  const ARTIKEL_LISTE = ['der', 'die', 'das', 'ein', 'eine'];
  const STEIGERUNG = [
    ['groß', 'größer', 'größten'], ['klein', 'kleiner', 'kleinsten'], ['schnell', 'schneller', 'schnellsten'], ['langsam', 'langsamer', 'langsamsten'],
    ['alt', 'älter', 'ältesten'], ['jung', 'jünger', 'jüngsten'], ['warm', 'wärmer', 'wärmsten'], ['kalt', 'kälter', 'kältesten'],
    ['lang', 'länger', 'längsten'], ['kurz', 'kürzer', 'kürzesten'], ['hoch', 'höher', 'höchsten'], ['gut', 'besser', 'besten'],
    ['viel', 'mehr', 'meisten'], ['laut', 'lauter', 'lautesten'], ['leise', 'leiser', 'leisesten'], ['stark', 'stärker', 'stärksten'],
    ['schön', 'schöner', 'schönsten'], ['süß', 'süßer', 'süßesten'], ['hell', 'heller', 'hellsten'], ['dick', 'dicker', 'dicksten'],
    ['nett', 'netter', 'nettesten'], ['klug', 'klüger', 'klügsten'], ['nah', 'näher', 'nächsten'],
  ];
  const NACHSILBEN = [
    ['Frei', 'heit'], ['Krank', 'heit'], ['Kind', 'heit'], ['Dunkel', 'heit'], ['Klug', 'heit'], ['Neu', 'heit'],
    ['Freundlich', 'keit'], ['Fröhlich', 'keit'], ['Sauber', 'keit'], ['Müdig', 'keit'], ['Ehrlich', 'keit'], ['Pünktlich', 'keit'],
    ['Traurig', 'keit'], ['Höflich', 'keit'], ['Schwierig', 'keit'], ['Möglich', 'keit'],
    ['Zeit', 'ung'], ['Rechn', 'ung'], ['Wohn', 'ung'], ['Üb', 'ung'], ['Heiz', 'ung'], ['Hoffn', 'ung'], ['Mein', 'ung'],
    ['Ordn', 'ung'], ['Lös', 'ung'], ['Rett', 'ung'], ['Erzähl', 'ung'], ['Beweg', 'ung'],
  ];
  const ZUSAMMEN_ARTIKEL = [
    ['das Haus', 'die Tür', 'die', 'Haustür'], ['der Schnee', 'der Mann', 'der', 'Schneemann'], ['die Hand', 'der Schuh', 'der', 'Handschuh'],
    ['das Wasser', 'die Flasche', 'die', 'Wasserflasche'], ['die Schule', 'die Tasche', 'die', 'Schultasche'], ['der Fuß', 'der Ball', 'der', 'Fußball'],
    ['das Feuer', 'die Wehr', 'die', 'Feuerwehr'], ['die Sonne', 'die Brille', 'die', 'Sonnenbrille'], ['das Kind', 'der Garten', 'der', 'Kindergarten'],
    ['der Zahn', 'die Bürste', 'die', 'Zahnbürste'], ['das Auto', 'der Reifen', 'der', 'Autoreifen'], ['der Regen', 'der Schirm', 'der', 'Regenschirm'],
    ['das Spiel', 'der Platz', 'der', 'Spielplatz'], ['die Marille', 'der Knödel', 'der', 'Marillenknödel'], ['das Bett', 'die Decke', 'die', 'Bettdecke'],
    ['der Wald', 'das Tier', 'das', 'Waldtier'], ['die Nacht', 'das Hemd', 'das', 'Nachthemd'], ['der Schnee', 'die Flocke', 'die', 'Schneeflocke'],
    ['die Butter', 'das Brot', 'das', 'Butterbrot'], ['der Brief', 'der Kasten', 'der', 'Briefkasten'], ['das Glas', 'die Scheibe', 'die', 'Glasscheibe'],
    ['der Apfel', 'der Saft', 'der', 'Apfelsaft'], ['die Suppe', 'der Teller', 'der', 'Suppenteller'], ['das Haus', 'das Dach', 'das', 'Hausdach'],
  ];

  const K3 = [
    {
      id: 'd3-nachschlagen', titel: 'Nachschlagen', symbol: '📚', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd3-nachschlagen-abc', titel: 'ABC: der 2. Buchstabe', erzeuge: h => {
          const w = h.einige(h.waehle(NACHSCHLAGEN_GRUPPEN), 4).sort((a, b) => a.localeCompare(b, 'de'));
          return { typ: 'sortieren', frage: 'Ordne nach dem ABC. Alle beginnen gleich – schau auf den 2. Buchstaben!', elemente: w,
            hilfe: 'Ist der erste Buchstabe gleich, entscheidet der zweite: Ball vor Bett vor Boot.' };
        } },
        { id: 'd3-nachschlagen-grundform', titel: 'Wo finde ich das Wort?', aufgaben: GRUNDFORM.map(([w, r, f]) =>
          wahl(`Unter welchem Wort findest du „${w}“ im Wörterbuch?`, [r].concat(f), r,
            'Zeitwörter suchst du in der Grundform (laufen), Namenwörter in der Einzahl (Haus), Eigenschaftswörter in der Grundstufe (groß).')) },
      ],
    },
    {
      id: 'd3-wortarten', titel: 'Wortarten', symbol: '🧩', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd3-wortarten-sortieren', titel: 'Nomen, Verb, Adjektiv, Artikel', erzeuge: h => {
          const e = h.einige(NOMEN_LISTE, 2).map(x => [x, 'Nomen']).concat(
            h.einige(VERB_LISTE, 2).map(x => [x, 'Verb']), h.einige(ADJ_LISTE, 2).map(x => [x, 'Adjektiv']), h.einige(ARTIKEL_LISTE, 2).map(x => [x, 'Artikel']));
          return { typ: 'zuordnen', frage: 'Ordne jedes Wort seiner Wortart zu.', gruppen: ['Nomen', 'Verb', 'Adjektiv', 'Artikel'], elemente: h.mischen(e),
            hilfe: 'Nomen = Namenwort, Verb = Zeitwort, Adjektiv = Eigenschaftswort, Artikel = Begleiter (der, die, das, ein, eine).' };
        } },
        { id: 'd3-wortarten-adjektive', titel: 'Adjektive finden', aufgaben: [
          ['Der kleine Hund bellt laut.', ['kleine', 'laut']], ['Die rote Rose duftet süß.', ['rote', 'süß']], ['Glutti hat einen warmen Bauch.', ['warmen']],
          ['Der Tee ist heiß.', ['heiß']], ['Mia trägt eine gelbe Mütze.', ['gelbe']], ['Im dunklen Wald ist es still.', ['dunklen', 'still']],
          ['Die alte Katze schläft gern.', ['alte']], ['Der schnelle Zug fährt nach Wien.', ['schnelle']], ['Das Wasser im See ist kalt und klar.', ['kalt', 'klar']],
          ['Zweigi ist ein lustiges Lernmon.', ['lustiges']], ['Die Marillen sind reif und süß.', ['reif', 'süß']], ['Jonas hat einen neuen, blauen Rucksack.', ['neuen', 'blauen']],
          ['Der Himmel ist heute grau.', ['grau']], ['Wir essen frische Semmeln.', ['frische']], ['Die müden Kinder gehen schlafen.', ['müden']],
        ].map(markiere('Tipp alle Adjektive (Eigenschaftswörter) an.', 'Adjektive sagen, wie etwas ist: klein, rot, laut. Frag: Wie ist es?')) },
        { id: 'd3-wortarten-steigern', titel: 'Adjektive steigern', erzeuge: h => {
          const [g, m, s] = h.waehle(STEIGERUNG);
          const hilfe = `Grundstufe: ${g} – Mehrstufe: ${m} – Meiststufe: am ${s}`;
          if (Math.random() < 0.5) return { typ: 'eingabe', frage: 'Wie heißt die Mehrstufe?', vor: `${g} –`, nach: `– am ${s}`, tastatur: 'text', loesung: m, hilfe };
          return { typ: 'eingabe', frage: 'Wie heißt die Meiststufe?', vor: `${g} – ${m} – am`, tastatur: 'text', loesung: s, hilfe };
        } },
      ],
    },
    {
      id: 'd3-zeitformen', titel: 'Zeitformen', symbol: '⏰', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd3-zeitformen-mitvergangenheit', titel: 'Mitvergangenheit schreiben', erzeuge: h => {
          const [p, g, mv] = h.waehle(VERBEN);
          return { typ: 'eingabe', frage: 'Schreib in der Mitvergangenheit.', vor: `${p} ${g} → ${p}`, tastatur: 'text', loesung: mv,
            hilfe: `Gegenwart: ${p} ${g}. Mitvergangenheit: ${p} ${mv}.` };
        } },
        { id: 'd3-zeitformen-sortieren', titel: 'Welche Zeitform?', erzeuge: h => {
          const zeilen = verschiedene(h, VERBEN, 6, z => z[1]);
          const e = zeilen.map((z, i) => { const t = 1 + Math.floor(i / 2); return [`${z[0]} ${z[t]}`, ZEITEN[t - 1]]; });
          return { typ: 'zuordnen', frage: 'In welcher Zeitform steht das?', gruppen: ZEITEN.slice(0, 3), elemente: h.mischen(e),
            hilfe: 'Gegenwart: ich spiele. Mitvergangenheit: ich spielte. Vergangenheit: ich habe gespielt.' };
        } },
        { id: 'd3-zeitformen-habensein', titel: 'haben oder sein?', aufgaben: [
          ['Wir __ im Garten gespielt.', ['haben', 'sind'], 'haben'], ['Lena __ schnell gelaufen.', ['ist', 'hat'], 'ist'],
          ['Ich __ ein Bild gemalt.', ['habe', 'bin'], 'habe'], ['Tim __ ins Wasser gesprungen.', ['ist', 'hat'], 'ist'],
          ['Wir __ mit dem Zug gefahren.', ['sind', 'haben'], 'sind'], ['Die Katze __ lange geschlafen.', ['hat', 'ist'], 'hat'],
          ['Ich __ heute früh aufgestanden.', ['bin', 'habe'], 'bin'], ['Du __ ein Eis gegessen.', ['hast', 'bist'], 'hast'],
          ['Mia __ in die Schule gegangen.', ['ist', 'hat'], 'ist'], ['Glutti __ ein Lied gesungen.', ['hat', 'ist'], 'hat'],
          ['Wir __ den Bus verpasst.', ['haben', 'sind'], 'haben'], ['Der Vogel __ auf das Dach geflogen.', ['ist', 'hat'], 'ist'],
          ['Es __ den ganzen Tag geregnet.', ['hat', 'ist'], 'hat'], ['Ihr __ zu spät gekommen.', ['seid', 'habt'], 'seid'],
          ['Jonas __ ein Tor geschossen.', ['hat', 'ist'], 'hat'], ['Wir __ in den Wald gewandert.', ['sind', 'haben'], 'sind'],
        ].map(([s, o, r]) => luecke('Was passt in die Vergangenheit?', s, o, r,
          'Bei Bewegung von einem Ort zum anderen (gehen, laufen, fahren, fliegen …) nimmt man meist „sein“, sonst „haben“.')) },
      ],
    },
    {
      id: 'd3-lang', titel: 'Lange Selbstlaute', symbol: '🐝', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd3-lang-ie', titel: 'ie oder i?', erzeuge: R.ie },
        { id: 'd3-lang-h-aa', titel: 'Mit h, doppelt oder einfach?', erzeuge: h => {
          const [r, f1, f2, art] = h.waehle(LANG);
          const hilfe = art === 'h' ? `Merkwort mit Dehnungs-h: ${r}` : art === 'aa' ? `Merkwort mit doppeltem Selbstlaut: ${r}` : `Hier wird der lange Selbstlaut nicht extra gekennzeichnet: ${r}`;
          return wahl('Welches Wort ist richtig geschrieben?', h.mischen([r, f1, f2]), r, hilfe);
        } },
      ],
    },
    {
      id: 'd3-ss', titel: 'ss oder ß', symbol: '💧', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd3-ss-luecke', titel: 'ss oder ß?', erzeuge: R.ss },
        { id: 'd3-ss-fehler', titel: 'Fehler finden', aufgaben: [
          ['Das Wasser ist heiss.', ['heiss'], 'Langer Zwielaut ei → heiß'], ['Ich esse eine Nuß.', ['Nuß'], 'Kurzes u → Nuss'],
          ['Wir gehen über die Strasse.', ['Strasse'], 'Langes a → Straße'], ['Mein Fuss tut weh.', ['Fuss'], 'Langes u → Fuß'],
          ['Der Schlüßel liegt auf dem Tisch.', ['Schlüßel'], 'Kurzes ü → Schlüssel'], ['Im Fluß schwimmen Fische.', ['Fluß'], 'Kurzes u → Fluss'],
          ['Viele Grüsse von Oma!', ['Grüsse'], 'Langes ü → Grüße'], ['Das Messer ist scharf und das Eis ist süss.', ['süss'], 'Langes ü → süß'],
          ['Wir müßen jetzt gehen.', ['müßen'], 'Kurzes ü → müssen'], ['Draussen schneit es.', ['Draussen'], 'Zwielaut au → draußen'],
          ['Der Sessel ist weiss.', ['weiss'], 'Zwielaut ei → weiß'], ['Das Kißen ist weich.', ['Kißen'], 'Kurzes i → Kissen'],
          ['Die Soße ist heiß und die Klaße ist laut.', ['Klaße'], 'Kurzes a → Klasse'], ['Wir sitzen im Schloß.', ['Schloß'], 'Kurzes o → Schloss'],
          ['Ich weiss die Antwort.', ['weiss'], 'Zwielaut ei → weiß'],
        ].map(markiere('Ein Wort ist falsch geschrieben. Tipp es an.')) },
      ],
    },
    {
      id: 'd3-verlaengern', titel: 'Verlängern, ableiten', symbol: '🔎', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd3-verlaengern-auslaut', titel: 'd oder t, b oder p, g oder k?', erzeuge: R.auslaut },
        { id: 'd3-verlaengern-ableiten', titel: 'ä oder e, äu oder eu?', erzeuge: R.ableiten },
      ],
    },
    {
      id: 'd3-woerterbauen', titel: 'Wörter bauen', symbol: '🧱', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd3-woerterbauen-nachsilben', titel: '-ung, -heit, -keit', erzeuge: h => {
          const [s, n] = h.waehle(NACHSILBEN);
          return luecke('Welche Nachsilbe passt?', `die ${s}__`, ['ung', 'heit', 'keit'], n,
            `Richtig: die ${s}${n}. Wörter mit -ung, -heit, -keit sind Nomen. Man schreibt sie groß.`, { fest: true });
        } },
        { id: 'd3-woerterbauen-begleiter', titel: 'Zusammengesetzte Nomen', erzeuge: h => {
          const [a, b, art, w] = h.waehle(ZUSAMMEN_ARTIKEL);
          return luecke(`${a} + ${b}: Welcher Begleiter passt?`, `__ ${w}`, ['der', 'die', 'das'], art,
            `Das letzte Wort bestimmt den Begleiter: ${b} → ${art} ${w}`, { fest: true });
        } },
        { id: 'd3-woerterbauen-wortfeld', titel: 'Wortfelder', aufgaben: [
          ['gehen', ['laufen', 'rennen', 'schleichen'], 'schlafen'], ['sagen', ['rufen', 'flüstern', 'schreien'], 'springen'],
          ['sehen', ['schauen', 'blicken', 'beobachten'], 'hören'], ['essen', ['naschen', 'kauen', 'futtern'], 'schwimmen'],
          ['lachen', ['kichern', 'grinsen', 'schmunzeln'], 'weinen'], ['schön', ['hübsch', 'herrlich', 'prächtig'], 'hässlich'],
          ['groß', ['riesig', 'gewaltig', 'hoch'], 'winzig'], ['Wetter', ['Regen', 'Schnee', 'Nebel'], 'Sessel'],
          ['Obst', ['Marille', 'Birne', 'Zwetschke'], 'Karotte'], ['Gefühle', ['Freude', 'Angst', 'Wut'], 'Tisch'],
          ['Schule', ['Heft', 'Tafel', 'Lineal'], 'Pfanne'], ['leise', ['still', 'ruhig', 'lautlos'], 'laut'],
          ['schnell', ['flink', 'rasch', 'eilig'], 'träge'], ['Küche', ['Herd', 'Topf', 'Pfanne'], 'Bett'],
        ].map(([f, gut, fremd]) => wahl(`Was passt nicht zum Wortfeld „${f}“?`, gut.concat(fremd), fremd,
          `Ein Wortfeld sind Wörter mit ähnlicher Bedeutung. „${fremd}“ passt nicht dazu.`)) },
      ],
    },
    {
      id: 'd3-satzglieder', titel: 'Subjekt und Prädikat', symbol: '🎯', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd3-satzglieder-subjekt', titel: 'Satzgegenstand finden', aufgaben: [
          ['Der Hund bellt laut.', ['Der', 'Hund']], ['Mia malt ein Bild.', ['Mia']], ['Am Morgen scheint die Sonne.', ['die', 'Sonne']],
          ['Im Garten spielen die Kinder.', ['die', 'Kinder']], ['Glutti wärmt seine Pfoten am Feuer.', ['Glutti']], ['Heute kocht Papa Spaghetti.', ['Papa']],
          ['Die Katze jagt eine Maus.', ['Die', 'Katze']], ['Wir fahren nach Graz.', ['Wir']], ['Der Zug kommt pünktlich.', ['Der', 'Zug']],
          ['Morgen besucht uns Oma.', ['Oma']], ['Das Eis schmilzt in der Sonne.', ['Das', 'Eis']], ['Plötzlich bellte der Hund.', ['der', 'Hund']],
          ['Tropfi springt in die Lacke.', ['Tropfi']], ['Ich lese ein spannendes Buch.', ['Ich']], ['Auf dem Dach sitzt eine Taube.', ['eine', 'Taube']],
        ].map(markiere('Wer oder was? Tipp alle Wörter des Satzgegenstands (Subjekt) an.', 'Frag: Wer oder was tut etwas? Die Antwort ist der Satzgegenstand – mit Begleiter.')) },
        { id: 'd3-satzglieder-praedikat', titel: 'Satzaussage finden', aufgaben: [
          ['Der Vogel singt.', ['singt']], ['Lena trinkt Tee.', ['trinkt']], ['Die Kinder lachen laut.', ['lachen']],
          ['Im Winter schneit es oft.', ['schneit']], ['Zappel hüpft über den Zaun.', ['hüpft']], ['Mein Bruder spielt Fußball.', ['spielt']],
          ['Wir essen Kaiserschmarren.', ['essen']], ['Der Bus hält an der Haltestelle.', ['hält']],
          ['Am Abend liest Mama vor.', ['liest', 'vor'], 'Frag: Was tut Mama? Sie liest vor. Beide Teile gehören zur Satzaussage.'],
          ['Die Blumen blühen im Frühling.', ['blühen']], ['Jonas schreibt einen Brief.', ['schreibt']], ['Funzel leuchtet hell.', ['leuchtet']],
          ['Die Sonne geht unter.', ['geht', 'unter'], 'Frag: Was tut die Sonne? Sie geht unter. Beide Teile gehören zur Satzaussage.'],
          ['Ich putze meine Zähne.', ['putze']], ['Der Hase frisst eine Karotte.', ['frisst']],
        ].map(markiere('Was tut jemand? Tipp die Satzaussage (Prädikat) an.', 'Frag: Was tut …? Die Satzaussage ist das Verb im Satz.')) },
      ],
    },
    {
      id: 'd3-hoerdiktat', titel: 'Hördiktat', symbol: '🎧', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd3-hoerdiktat-woerter', titel: 'Schwierige Wörter', erzeuge: h => {
          const w = h.waehle(['Fahrrad', 'Straße', 'Fenster', 'Schlüssel', 'Geburtstag', 'Kühlschrank', 'Rucksack', 'Brille', 'Schnecke', 'Mütze',
            'Zahnbürste', 'Spiegel', 'Wiese', 'Stiefel', 'plötzlich', 'Fußball', 'Ferien', 'Frühling', 'Herbst', 'Familie', 'Wohnung',
            'Zeitung', 'Glück', 'fröhlich', 'spazieren', 'Mittwoch', 'Jänner', 'Fehler', 'Lehrerin', 'Kasten']);
          return { typ: 'eingabe', frage: 'Hör gut zu und schreib das Wort.', sprich: w, bild: '🎧', tastatur: 'text', loesung: w, hilfe: `So schreibt man es: ${w}` };
        } },
        { id: 'd3-hoerdiktat-saetze', titel: 'Sätze', aufgaben: [
          ['Im Sommer fahren wir ans Meer.'], ['Die Katze schläft auf dem Sessel.'], ['Ich trinke gern warmen Kakao.'], ['Mein Fahrrad ist blau.'],
          ['Der Igel sucht Futter.'], ['Wir spielen draußen im Schnee.'], ['Oma backt einen Marillenkuchen.'], ['Das Wasser im See ist kalt.'],
          ['Tim hat eine neue Brille.'], ['Am Abend lesen wir ein Buch.'], ['Die Kinder laufen schnell nach Hause.', 'Die Kinder laufen schnell nachhause.'],
          ['Im Herbst fallen die Blätter.'], ['Ich putze mir die Zähne.'], ['Der Vogel sitzt auf dem Zaun.'],
        ].map(l => ({ typ: 'eingabe', frage: 'Hör gut zu und schreib den Satz. Denk an den Punkt!', sprich: l[0], bild: '🎧', tastatur: 'text', loesung: l.length > 1 ? l : l[0], hilfe: `So schreibt man es: ${l[0]}` })) },
      ],
    },
    {
      id: 'd3-schreibwerkstatt', titel: 'Schreibwerkstatt', symbol: '📝', bereich: 'Verfassen von Texten',
      uebungen: [
        { id: 'd3-schreibwerkstatt-texte', titel: 'Geschichten und Briefe', aufgaben: [
          frei('Erzähl von deinem schönsten Ferientag. Wo warst du? Was hast du erlebt?', '☀️🏖️', 20),
          frei('Bildergeschichte: Ein Hund vergräbt einen Knochen. Später kann er ihn nicht mehr finden. Schreib die Geschichte.', '🐶🦴❓', 20),
          frei('Schreib einen Brief an Oma oder Opa. Erzähl, was du in der Schule gemacht hast. Denk an Anrede und Gruß!', '✉️', 25),
          frei('Beschreibe dein Lieblingstier: Wie sieht es aus? Was frisst es? Wo lebt es?', '🐹', 20),
          frei('Glutti hat sich im Wald verlaufen. Wie geht die Geschichte weiter?', '🌲🔥', 20),
          frei('Erzähl von einem Schneetag. Was hast du gemacht?', '❄️⛄', 20),
          frei('Schreib eine Einladung zu deinem Geburtstag: Wann? Wo? Was macht ihr?', '🎉', 15),
          frei('Was war heute lustig, spannend oder ärgerlich? Schreib einen Tagebucheintrag.', '📔', 15),
          frei('Beschreibe deinen Schulweg. Was siehst du unterwegs?', '🏫🚸', 20),
          frei('Stell dir vor, du kannst einen Tag lang fliegen. Was machst du?', '🕊️', 20),
          frei('Bildergeschichte: Ein Kind pflanzt einen Samen. Erzähl, was passiert.', '🌱🌻', 20),
          frei('Erfinde ein neues Lernmon. Wie heißt es, wie sieht es aus und was kann es?', '👾', 20),
          frei('Schreib die Geschichte weiter: Als Mia die Tür öffnete, stand ein Paket davor …', '📦', 20),
        ] },
      ],
    },
  ];

  // =====================================================================
  // 4. KLASSE
  // =====================================================================
  const FAELLE = ['1. Fall', '2. Fall', '3. Fall', '4. Fall'];
  const FALL_FRAGE = { 1: 'Wer oder was?', 2: 'Wessen?', 3: 'Wem?', 4: 'Wen oder was?' };
  const FUERWOERTER = ['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr'];
  const VORWOERTER = ['auf', 'unter', 'neben', 'hinter', 'vor', 'in', 'über', 'zwischen', 'mit', 'bei'];
  const BINDEWOERTER = ['und', 'oder', 'aber', 'weil', 'dass', 'denn', 'wenn'];
  const SINNVERWANDT = [
    ['anfangen', 'beginnen'], ['schnell', 'rasch'], ['schauen', 'blicken'], ['Angst', 'Furcht'], ['leise', 'still'], ['Pferd', 'Ross'],
    ['klug', 'schlau'], ['schön', 'hübsch'], ['sprechen', 'reden'], ['Ende', 'Schluss'], ['schwierig', 'schwer'], ['lustig', 'witzig'],
    ['rennen', 'laufen'], ['müde', 'schläfrig'], ['weinen', 'heulen'], ['wütend', 'zornig'], ['Fehler', 'Irrtum'],
    ['Kasten', 'Schrank'], ['Sessel', 'Stuhl'], ['Paradeiser', 'Tomate'], ['Marille', 'Aprikose'], ['Topfen', 'Quark'], ['Jänner', 'Januar'], ['Sackerl', 'Tüte'],
  ];

  const K4 = [
    {
      id: 'd4-faelle', titel: 'Die vier Fälle', symbol: '❔', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd4-faelle-erkennen', titel: 'Welcher Fall?', aufgaben: [
          ['Der Hund bellt.', 'Der Hund', 1, 'Wer bellt?'], ['Ich gebe dem Hund einen Knochen.', 'dem Hund', 3, 'Wem gebe ich einen Knochen?'],
          ['Ich gebe dem Hund einen Knochen.', 'einen Knochen', 4, 'Wen oder was gebe ich dem Hund?'], ['Das ist das Heft des Lehrers.', 'des Lehrers', 2, 'Wessen Heft ist das?'],
          ['Mia sieht den Vogel.', 'den Vogel', 4, 'Wen oder was sieht Mia?'], ['Der Ball gehört dem Kind.', 'dem Kind', 3, 'Wem gehört der Ball?'],
          ['Die Mutter des Kindes lacht.', 'des Kindes', 2, 'Wessen Mutter lacht?'], ['Oma kauft einen Kuchen.', 'Oma', 1, 'Wer kauft einen Kuchen?'],
          ['Tim hilft seiner Schwester.', 'seiner Schwester', 3, 'Wem hilft Tim?'], ['Wir besuchen den Zoo.', 'den Zoo', 4, 'Wen oder was besuchen wir?'],
          ['Der Schwanz der Katze ist lang.', 'der Katze', 2, 'Wessen Schwanz ist lang?'], ['Die Lehrerin lobt die Kinder.', 'die Kinder', 4, 'Wen lobt die Lehrerin?'],
          ['Glutti schenkt Moosi eine Blume.', 'Moosi', 3, 'Wem schenkt Glutti eine Blume?'], ['Glutti schenkt Moosi eine Blume.', 'eine Blume', 4, 'Wen oder was schenkt Glutti?'],
          ['Das Fahrrad meines Bruders ist rot.', 'meines Bruders', 2, 'Wessen Fahrrad ist rot?'], ['Am Nachmittag spielt Jonas Fußball.', 'Jonas', 1, 'Wer spielt Fußball?'],
          ['Ich danke dir.', 'dir', 3, 'Wem danke ich?'], ['Das Lernmon frisst einen Apfel.', 'Das Lernmon', 1, 'Wer frisst einen Apfel?'],
        ].map(([s, t, f, q]) => wahl(`In welchem Fall steht „${t}“? ${s}`, FAELLE, FAELLE[f - 1], `Frag: ${q} → ${f}. Fall (${FALL_FRAGE[f]})`, { fest: true })) },
        { id: 'd4-faelle-begleiter', titel: 'Der richtige Begleiter', aufgaben: [
          ['Ich helfe __ Mann.', ['dem', 'den', 'des'], 'dem', 'Wem helfe ich? → 3. Fall: dem Mann'],
          ['Wir sehen __ Mond.', ['den', 'dem', 'der'], 'den', 'Wen oder was sehen wir? → 4. Fall: den Mond'],
          ['Das ist das Auto __ Nachbarn.', ['des', 'dem', 'den'], 'des', 'Wessen Auto? → 2. Fall: des Nachbarn'],
          ['Ich schenke __ Lehrerin eine Blume.', ['der', 'die', 'das'], 'der', 'Wem schenke ich eine Blume? → 3. Fall: der Lehrerin'],
          ['Mia streichelt __ Katze.', ['die', 'der', 'dem'], 'die', 'Wen oder was streichelt Mia? → 4. Fall: die Katze'],
          ['Der Hund läuft zu __ Baum.', ['dem', 'den', 'der'], 'dem', 'Nach „zu“ steht der 3. Fall: zu dem Baum'],
          ['Wir warten auf __ Bus.', ['den', 'dem', 'des'], 'den', 'Auf wen oder was warten wir? → 4. Fall: auf den Bus'],
          ['Das Dach __ Hauses ist rot.', ['des', 'dem', 'das'], 'des', 'Wessen Dach? → 2. Fall: des Hauses'],
          ['Tim gibt __ Kind einen Ball.', ['dem', 'das', 'den'], 'dem', 'Wem gibt Tim einen Ball? → 3. Fall: dem Kind'],
          ['Ich suche __ Schlüssel.', ['den', 'dem', 'der'], 'den', 'Wen oder was suche ich? → 4. Fall: den Schlüssel'],
          ['Das Auto steht vor __ Haus.', ['dem', 'das', 'den'], 'dem', 'Wo steht das Auto? → 3. Fall: vor dem Haus'],
          ['Die Farbe __ Blume ist gelb.', ['der', 'die', 'dem'], 'der', 'Wessen Farbe? → 2. Fall: der Blume'],
          ['Wir gehen mit __ Hund spazieren.', ['dem', 'den', 'der'], 'dem', 'Nach „mit“ steht der 3. Fall: mit dem Hund'],
          ['Ich lese __ Buch.', ['das', 'dem', 'des'], 'das', 'Wen oder was lese ich? → 4. Fall: das Buch'],
          ['Glutti sitzt auf __ Sessel.', ['dem', 'den', 'der'], 'dem', 'Wo sitzt Glutti? → 3. Fall: auf dem Sessel'],
        ].map(([s, o, r, hi]) => luecke('Welcher Begleiter passt?', s, o, r, hi)) },
      ],
    },
    {
      id: 'd4-satzglieder', titel: 'Satzglieder', symbol: '🧱', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd4-satzglieder-zaehlen', titel: 'Wie viele Satzglieder?', aufgaben: [
          ['Lena', 'liest', 'ein Buch.'], ['Der Hund', 'bellt.'], ['Am Morgen', 'trinkt', 'Papa', 'Kaffee.'], ['Die Kinder', 'spielen', 'im Hof.'],
          ['Morgen', 'fahren', 'wir', 'mit dem Zug', 'nach Linz.'], ['Glutti', 'schenkt', 'Moosi', 'eine Blume.'], ['Der alte Mann', 'füttert', 'die Tauben.'],
          ['Im Herbst', 'fallen', 'die Blätter', 'von den Bäumen.'], ['Mein Bruder', 'spielt', 'jeden Tag', 'Fußball.'], ['Wir', 'essen', 'heute', 'Topfenstrudel.'],
          ['Die Sonne', 'scheint.'], ['Oma', 'gibt', 'dem Kind', 'einen Apfel.'], ['Nach der Schule', 'macht', 'Tim', 'seine Hausübung.'],
          ['Das Flugzeug', 'landet', 'pünktlich', 'in Wien.'], ['Die Katze', 'schläft', 'auf dem Sofa.'],
        ].map(t => wahl(`Wie viele Satzglieder hat der Satz? „${t.join(' ')}“`, ['2', '3', '4', '5', '6'], String(t.length),
          `Umstellprobe: ${t.join(' | ')} – das sind ${t.length} Satzglieder.`, { fest: true })) },
        { id: 'd4-satzglieder-ergaenzung', titel: 'Ergänzungen im 3. und 4. Fall', aufgaben: [
          ['Mia liest ein Buch.', ['ein', 'Buch'], 4], ['Der Hund sucht seinen Knochen.', ['seinen', 'Knochen'], 4], ['Wir bauen eine Sandburg.', ['eine', 'Sandburg'], 4],
          ['Papa repariert das Fahrrad.', ['das', 'Fahrrad'], 4], ['Oma strickt einen Schal.', ['einen', 'Schal'], 4], ['Glutti isst eine Semmel.', ['eine', 'Semmel'], 4],
          ['Ali bringt dem Opa die Zeitung.', ['die', 'Zeitung'], 4],
          ['Ich helfe meiner Mutter.', ['meiner', 'Mutter'], 3], ['Das Buch gehört dem Lehrer.', ['dem', 'Lehrer'], 3], ['Tim schenkt seiner Schwester eine Kette.', ['seiner', 'Schwester'], 3],
          ['Wir danken dem Busfahrer.', ['dem', 'Busfahrer'], 3], ['Die Jacke passt dem Kind nicht.', ['dem', 'Kind'], 3], ['Ali bringt dem Opa die Zeitung.', ['dem', 'Opa'], 3],
          ['Lena winkt ihrer Freundin.', ['ihrer', 'Freundin'], 3],
        ].map(([s, r, f]) => ({ typ: 'markieren', frage: f === 4 ? 'Tipp die Ergänzung im 4. Fall an (Wen oder was?).' : 'Tipp die Ergänzung im 3. Fall an (Wem?).',
          satz: s, richtig: r, hilfe: f === 4 ? 'Frag mit „Wen oder was …?“ nach dem 4. Fall.' : 'Frag mit „Wem …?“ nach dem 3. Fall.' })) },
        { id: 'd4-satzglieder-zeitort', titel: 'Zeit- und Ortsangaben', aufgaben: [
          ['Am Montag gehen wir ins Kino.', ['Am', 'Montag'], 'z'], ['Am Montag gehen wir ins Kino.', ['ins', 'Kino'], 'o'],
          ['Morgen fahren wir nach Salzburg.', ['Morgen'], 'z'], ['Morgen fahren wir nach Salzburg.', ['nach', 'Salzburg'], 'o'],
          ['Die Kinder spielen am Nachmittag im Park.', ['am', 'Nachmittag'], 'z'], ['Die Kinder spielen am Nachmittag im Park.', ['im', 'Park'], 'o'],
          ['Gestern hat es in Wien geregnet.', ['Gestern'], 'z'], ['Gestern hat es in Wien geregnet.', ['in', 'Wien'], 'o'],
          ['Um acht Uhr beginnt die Schule.', ['Um', 'acht', 'Uhr'], 'z'],
          ['Der Igel schläft im Winter unter dem Laub.', ['im', 'Winter'], 'z'], ['Der Igel schläft im Winter unter dem Laub.', ['unter', 'dem', 'Laub'], 'o'],
          ['Nach der Schule laufen wir zum Spielplatz.', ['Nach', 'der', 'Schule'], 'z'], ['Nach der Schule laufen wir zum Spielplatz.', ['zum', 'Spielplatz'], 'o'],
          ['Am Abend sitzt Funzel auf dem Dach.', ['Am', 'Abend'], 'z'], ['Am Abend sitzt Funzel auf dem Dach.', ['auf', 'dem', 'Dach'], 'o'],
          ['Jeden Sonntag gehen wir in den Wald.', ['Jeden', 'Sonntag'], 'z'], ['Jeden Sonntag gehen wir in den Wald.', ['in', 'den', 'Wald'], 'o'],
        ].map(([s, r, a]) => ({ typ: 'markieren', frage: a === 'z' ? 'Tipp alle Wörter der Zeitangabe an (Wann?).' : 'Tipp alle Wörter der Ortsangabe an (Wo? Wohin?).',
          satz: s, richtig: r, hilfe: a === 'z' ? 'Frag: Wann passiert es?' : 'Frag: Wo oder wohin?' })) },
      ],
    },
    {
      id: 'd4-zeitformen', titel: 'Zeitformen', symbol: '⏳', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd4-zeitformen-sortieren', titel: 'Vier Zeitformen', erzeuge: h => {
          const zeilen = verschiedene(h, VERBEN, 8, z => z[1]);
          const e = zeilen.map((z, i) => { const t = 1 + Math.floor(i / 2); return [`${z[0]} ${z[t]}`, ZEITEN[t - 1]]; });
          return { typ: 'zuordnen', frage: 'In welcher Zeitform steht das?', gruppen: ZEITEN, elemente: h.mischen(e),
            hilfe: 'Gegenwart: ich spiele. Mitvergangenheit: ich spielte. Vergangenheit: ich habe gespielt. Zukunft: ich werde spielen.' };
        } },
        { id: 'd4-zeitformen-schreiben', titel: 'Zeitformen schreiben', erzeuge: h => {
          const z = h.waehle(VERBEN), t = h.zz(2, 4);
          return { typ: 'eingabe', frage: `Setz in die ${ZEITEN[t - 1]}.`, vor: `${z[0]} ${z[1]} → ${z[0]}`, tastatur: 'text', loesung: z[t],
            hilfe: `${ZEITEN[t - 1]}: ${z[0]} ${z[t]}` };
        } },
      ],
    },
    {
      id: 'd4-rede', titel: 'Wörtliche Rede', symbol: '💬', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd4-rede-zeichen', titel: 'Richtig gesetzt?', aufgaben: [
          ['Mia sagt: „Ich habe Hunger.“', 'Mia sagt „Ich habe Hunger.“', 'Mia sagt: Ich habe Hunger.'],
          ['„Ich habe Hunger“, sagt Mia.', '„Ich habe Hunger.“, sagt Mia.', '„Ich habe Hunger“ sagt Mia.'],
          ['Tim ruft: „Komm schnell!“', 'Tim ruft: „Komm schnell“!', 'Tim ruft „Komm schnell!“'],
          ['„Kommst du mit?“, fragt Lena.', '„Kommst du mit“, fragt Lena?', '„Kommst du mit?“ fragt Lena.'],
          ['Oma fragt: „Wer möchte Kuchen?“', 'Oma fragt: „Wer möchte Kuchen“?', 'Oma fragt, „Wer möchte Kuchen?“'],
          ['„Das ist toll!“, ruft Ali.', '„Das ist toll“!, ruft Ali.', '„Das ist toll!“ ruft Ali.'],
          ['Glutti flüstert: „Ich bin müde.“', 'Glutti flüstert: „Ich bin müde“.', 'Glutti flüstert. „Ich bin müde.“'],
          ['„Morgen regnet es“, meint Papa.', '„Morgen regnet es.“ meint Papa.', '„Morgen regnet es“ meint Papa.'],
          ['Der Lehrer sagt: „Packt eure Hefte ein.“', 'Der Lehrer sagt: „packt eure Hefte ein.“', 'Der Lehrer sagt „Packt eure Hefte ein“.'],
          ['„Wo ist mein Schal?“, fragt Jonas.', '„Wo ist mein Schal“? fragt Jonas.', '„Wo ist mein Schal.“, fragt Jonas.'],
          ['Emma ruft: „Hurra, Ferien!“', 'Emma ruft: „hurra, Ferien!“', 'Emma ruft „Hurra, Ferien“!'],
          ['„Ich helfe dir“, sagt Zappel.', '„Ich helfe dir“ sagt Zappel.', '„Ich helfe dir“, Sagt Zappel.'],
          ['Mama fragt: „Hast du deine Jause?“', 'Mama fragt: „Hast du deine Jause“?', 'Mama fragt: „hast du deine Jause?“'],
          ['„Gute Nacht!“, sagt Opa.', '„Gute Nacht“! sagt Opa.', '„Gute Nacht!“ Sagt Opa.'],
        ].map(([r, f1, f2]) => wahl('Welcher Satz ist richtig geschrieben?', [r, f1, f2], r,
          'Begleitsatz vorne: Doppelpunkt, dann „Rede.“ – Begleitsatz hinten: „Rede“, sagt … (Frage- und Rufzeichen bleiben in der Rede, der Punkt fällt weg).')) },
        { id: 'd4-rede-finden', titel: 'Was wird gesagt?', aufgaben: [
          ['Mia sagt: „Ich bin müde.“', ['Ich', 'bin', 'müde']], ['„Komm mit!“, ruft Tim.', ['Komm', 'mit']],
          ['Oma fragt: „Wer hat Hunger?“', ['Wer', 'hat', 'Hunger']], ['„Heute ist es kalt“, sagt Papa.', ['Heute', 'ist', 'es', 'kalt']],
          ['Lena ruft: „Ich habe gewonnen!“', ['Ich', 'habe', 'gewonnen']], ['„Wo wohnst du?“, fragt Ali.', ['Wo', 'wohnst', 'du']],
          ['Glutti brummt: „Mir ist warm.“', ['Mir', 'ist', 'warm']], ['„Das schmeckt gut“, sagt Emma.', ['Das', 'schmeckt', 'gut']],
          ['Der Lehrer sagt: „Schlagt die Bücher auf.“', ['Schlagt', 'die', 'Bücher', 'auf']], ['„Ich mag Marillen“, sagt Jonas.', ['Ich', 'mag', 'Marillen']],
          ['Zappel ruft: „Fang mich doch!“', ['Fang', 'mich', 'doch']], ['„Morgen fahren wir weg“, erzählt Mia.', ['Morgen', 'fahren', 'wir', 'weg']],
        ].map(markiere('Tipp alle Wörter an, die jemand wörtlich sagt.', 'Die wörtliche Rede steht zwischen den Anführungszeichen „ “.')) },
      ],
    },
    {
      id: 'd4-dass', titel: 'das, dass, Beistrich', symbol: '✒️', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd4-dass-luecke', titel: 'das oder dass?', aufgaben: [
          ['Ich weiß, __ du recht hast.', 'dass'], ['__ Buch liegt auf dem Tisch.', 'Das'], ['Das ist das Kind, __ so schön singt.', 'das'],
          ['Mama freut sich, __ wir helfen.', 'dass'], ['Ich glaube, __ es morgen schneit.', 'dass'], ['Siehst du __ Haus dort?', 'das'],
          ['Das Auto, __ vor dem Haus steht, ist neu.', 'das'], ['Es ist schön, __ du da bist.', 'dass'], ['Hast du gesehen, __ Tim gewonnen hat?', 'dass'],
          ['Ich mag __ Eis mit Erdbeeren.', 'das'], ['Das Lernmon, __ im Wald wohnt, heißt Moosi.', 'das'], ['Glutti hofft, __ die Sonne scheint.', 'dass'],
          ['Das Fahrrad, __ mir gehört, ist rot.', 'das'], ['Wir wissen, __ du Marillenknödel magst.', 'dass'], ['__ ist mein Lieblingslied.', 'Das'],
          ['Ich hoffe, __ das Wetter hält.', 'dass'], ['Er sagt, __ er Hunger hat.', 'dass'],
        ].map(([s, r]) => {
          const gross = r[0] === 'D';
          return luecke('das oder dass?', s, gross ? ['Das', 'Dass'] : ['das', 'dass'], r,
            'Kannst du „dieses“ oder „welches“ einsetzen? Dann schreibst du das. Sonst schreibst du dass.', { fest: true });
        }) },
        { id: 'd4-dass-beistrich', titel: 'Beistriche', aufgaben: [
          ['Ich weiß, dass du kommst.', 'Ich weiß dass, du kommst.', 'Ich weiß dass du kommst.'],
          ['Wir bleiben drinnen, weil es regnet.', 'Wir bleiben drinnen weil, es regnet.', 'Wir bleiben, drinnen weil es regnet.'],
          ['Ich kaufe Äpfel, Birnen und Marillen.', 'Ich kaufe Äpfel, Birnen, und Marillen.', 'Ich kaufe Äpfel Birnen und Marillen.'],
          ['Tim ist müde, weil er spät schlafen ging.', 'Tim ist müde weil er spät schlafen ging.', 'Tim ist müde, weil, er spät schlafen ging.'],
          ['Lena mag Hunde, Katzen und Pferde.', 'Lena mag, Hunde, Katzen und Pferde.', 'Lena mag Hunde Katzen, und Pferde.'],
          ['Mama hofft, dass alle gesund sind.', 'Mama hofft dass alle gesund sind.', 'Mama, hofft dass alle gesund sind.'],
          ['Im Rucksack sind ein Heft, ein Stift und eine Jause.', 'Im Rucksack sind ein Heft ein Stift und eine Jause.', 'Im Rucksack, sind ein Heft, ein Stift und eine Jause.'],
          ['Weil es kalt ist, trage ich eine Mütze.', 'Weil es kalt ist trage ich eine Mütze.', 'Weil, es kalt ist, trage ich eine Mütze.'],
          ['Glutti freut sich, dass Ferien sind.', 'Glutti freut sich dass, Ferien sind.', 'Glutti, freut sich dass Ferien sind.'],
          ['Wir spielen Fangen, Verstecken und Tempelhüpfen.', 'Wir spielen Fangen Verstecken und Tempelhüpfen.', 'Wir spielen, Fangen, Verstecken und Tempelhüpfen.'],
          ['Ich gehe nicht hinaus, weil ich krank bin.', 'Ich gehe nicht hinaus weil ich krank bin.', 'Ich gehe nicht, hinaus weil ich krank bin.'],
          ['Es ist wichtig, dass wir Wasser trinken.', 'Es ist wichtig dass wir Wasser trinken.', 'Es ist, wichtig dass wir Wasser trinken.'],
          ['Der Hund bellt, weil er spielen will.', 'Der Hund bellt weil er spielen will.', 'Der Hund, bellt weil er spielen will.'],
          ['Rot, Gelb und Blau sind Farben.', 'Rot Gelb und Blau sind Farben.', 'Rot, Gelb, und Blau sind Farben.'],
        ].map(([r, f1, f2]) => wahl('Wo stimmen die Beistriche? Tipp den richtigen Satz an.', [r, f1, f2], r,
          'Vor „dass“ und „weil“ steht ein Beistrich. Bei Aufzählungen trennt der Beistrich die Wörter – aber nicht vor „und“.')) },
      ],
    },
    {
      id: 'd4-wortarten', titel: 'Fürwort, Vorwort & Co.', symbol: '📎', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd4-wortarten-sortieren', titel: 'Wortarten sortieren', erzeuge: h => {
          const e = h.einige(FUERWOERTER, 2).map(x => [x, 'Fürwort']).concat(
            h.einige(VORWOERTER, 2).map(x => [x, 'Vorwort']), h.einige(BINDEWOERTER, 2).map(x => [x, 'Bindewort']));
          return { typ: 'zuordnen', frage: 'Fürwort, Vorwort oder Bindewort?', gruppen: ['Fürwort', 'Vorwort', 'Bindewort'], elemente: h.mischen(e),
            hilfe: 'Fürwörter stehen für ein Nomen (ich, du, er …). Vorwörter sagen, wo etwas ist (auf, unter …). Bindewörter verbinden (und, weil …).' };
        } },
        { id: 'd4-wortarten-fuerwoerter', titel: 'Fürwörter finden', aufgaben: [
          ['Ich spiele mit dir.', ['Ich', 'dir']], ['Wir gehen heute schwimmen.', ['Wir']], ['Er gibt ihr einen Ball.', ['Er', 'ihr']],
          ['Kommst du mit uns?', ['du', 'uns']], ['Sie lacht und er singt.', ['Sie', 'er']], ['Ihr seid sehr nett.', ['Ihr']],
          ['Es regnet schon wieder.', ['Es']], ['Mia ruft mich an.', ['mich']], ['Der Hund bellt, weil er Hunger hat.', ['er']],
          ['Glutti und Moosi spielen, denn sie haben Zeit.', ['sie']], ['Wir helfen dir gern.', ['Wir', 'dir']], ['Tim besucht ihn morgen.', ['ihn']],
          ['Ich schenke euch Kekse.', ['Ich', 'euch']], ['Oma liest uns vor.', ['uns']],
        ].map(markiere('Tipp alle Fürwörter (Pronomen) an.', 'Fürwörter stehen für ein Nomen: ich, du, er, sie, es, wir, ihr – und mir, dich, ihm, uns, euch …')) },
        { id: 'd4-wortarten-vorwoerter', titel: 'Vorwörter finden', aufgaben: [
          ['Der Ball liegt unter dem Bett.', ['unter']], ['Wir fahren mit dem Bus.', ['mit']], ['Die Katze schläft auf dem Sessel.', ['auf']],
          ['Das Heft liegt in der Schultasche.', ['in']], ['Tim sitzt neben Ali.', ['neben']], ['Der Vogel fliegt über das Haus.', ['über']],
          ['Hinter dem Haus ist ein Garten.', ['Hinter']], ['Nach der Schule gehen wir zu Oma.', ['Nach', 'zu']], ['Die Lampe hängt über dem Tisch.', ['über']],
          ['Moosi wartet vor der Tür.', ['vor']], ['Das Bild hängt an der Wand.', ['an']], ['Zwischen den Bäumen steht ein Zelt.', ['Zwischen']],
          ['Wir spielen bei Mia im Garten.', ['bei', 'im'], '„im“ ist „in dem“ – auch ein Vorwort.'], ['Der Hund läuft durch den Park.', ['durch']],
        ].map(markiere('Tipp alle Vorwörter (Präpositionen) an.', 'Vorwörter sagen oft, wo etwas ist oder wohin es geht: auf, unter, neben, mit, nach …')) },
      ],
    },
    {
      id: 'd4-wortschatz', titel: 'Wortschatz', symbol: '💡', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd4-wortschatz-sinnverwandt', titel: 'Sinnverwandte Wörter', erzeuge: h => (
          { typ: 'paare', frage: 'Verbinde die Wörter, die fast dasselbe bedeuten.', paare: h.einige(SINNVERWANDT, 5),
            hilfe: 'Sinnverwandte Wörter bedeuten (fast) dasselbe: anfangen – beginnen, Marille – Aprikose.' }
        ) },
        { id: 'd4-wortschatz-passend', titel: 'Das treffende Wort', aufgaben: [
          ['Lena __ ihrer Freundin ein Geheimnis ins Ohr.', ['flüstert', 'brüllt', 'fragt'], 'flüstert'],
          ['Der Trainer __ über den ganzen Platz.', ['brüllt', 'flüstert', 'murmelt'], 'brüllt'],
          ['Die Schnecke __ langsam über das Blatt.', ['kriecht', 'rennt', 'springt'], 'kriecht'],
          ['Der Gepard __ blitzschnell davon.', ['rast', 'schleicht', 'kriecht'], 'rast'],
          ['Die Katze __ leise an die Maus heran.', ['schleicht', 'stampft', 'rast'], 'schleicht'],
          ['Der Elefant __ durch den Dschungel.', ['stampft', 'flattert', 'kriecht'], 'stampft'],
          ['Das Baby __ laut, weil es Hunger hat.', ['schreit', 'kichert', 'flüstert'], 'schreit'],
          ['Die Kinder __ über den lustigen Witz.', ['kichern', 'weinen', 'schimpfen'], 'kichern'],
          ['Der Schmetterling __ von Blüte zu Blüte.', ['flattert', 'stampft', 'kriecht'], 'flattert'],
          ['Mit dem Fernglas __ wir die Vögel.', ['beobachten', 'hören', 'riechen'], 'beobachten'],
          ['Das Wasser __ im Topf.', ['kocht', 'friert', 'schmilzt'], 'kocht'],
          ['Ich __ mich auf die Ferien.', ['freue', 'ärgere', 'fürchte'], 'freue'],
          ['Der Hund __ den Briefträger an.', ['bellt', 'miaut', 'zwitschert'], 'bellt'],
          ['Nach dem Regen __ die Sonne wieder.', ['strahlt', 'regnet', 'schneit'], 'strahlt'],
        ].map(([s, o, r]) => luecke('Welches Wort passt am besten?', s, o, r, `Am besten passt: ${ersetze(s, r)}`)) },
        { id: 'd4-wortschatz-zusammen', titel: 'Lange Wörter bauen', aufgaben: [
          ['Haus', 'Tür', 'Schlüssel'], ['Fuß', 'Ball', 'Platz'], ['Feuer', 'Wehr', 'Auto'], ['Schnee', 'Ball', 'Schlacht'], ['Tisch', 'Tennis', 'Ball'],
          ['Butter', 'Brot', 'Dose'], ['Fahrrad', 'Helm'], ['Bus', 'Haltestelle'], ['Post', 'Karte'], ['Bilder', 'Buch'], ['Haus', 'Übung'],
          ['Winter', 'Jacke'], ['Regen', 'Wolke'], ['Zahn', 'Arzt'], ['Kinder', 'Zimmer'], ['Brief', 'Marke'],
        ].map(t => {
          const w = t[0] + t.slice(1).map(x => x.toLowerCase()).join('');
          return { typ: 'eingabe', frage: `Setz zu einem Wort zusammen: ${t.join(' + ')}`, tastatur: 'text', loesung: w, hilfe: `Richtig: ${w}. Nur der Anfang wird großgeschrieben.` };
        }) },
      ],
    },
    {
      id: 'd4-rechtschreiben', titel: 'Rechtschreib-Profi', symbol: '🏆', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd4-rechtschreiben-mix', titel: 'Rechtschreib-Mischmasch', erzeuge: h => h.waehle([R.ck, R.tz, R.doppel, R.ie, R.ss, R.auslaut, R.ableiten])(h) },
        { id: 'd4-rechtschreiben-fehler', titel: 'Fehlerwort finden', aufgaben: [
          ['Die Kinder spilen im Garten.', ['spilen'], 'Richtig: spielen (langes i → ie)'], ['Mein Fahrad ist kaputt.', ['Fahrad'], 'Richtig: Fahrrad (fahren + Rad)'],
          ['Wir esen heute Nudeln.', ['esen'], 'Richtig: essen (kurzes e → ss)'], ['Der Hunt bellt laut.', ['Hunt'], 'Richtig: Hund (verlängern: Hunde)'],
          ['Im Winter ist es kald.', ['kald'], 'Richtig: kalt (verlängern: kälter)'], ['Die Katze schläft auf dem sofa.', ['sofa'], 'Richtig: Sofa (Nomen schreibt man groß)'],
          ['Ich habe einen neuen Freunt.', ['Freunt'], 'Richtig: Freund (verlängern: Freunde)'], ['Die Bäume verlieren im Herbst ihre Bleter.', ['Bleter'], 'Richtig: Blätter (ableiten: Blatt)'],
          ['Der Zug färt nach Graz.', ['färt'], 'Richtig: fährt (mit Dehnungs-h)'], ['Oma backt einen Kuchen mit Marilen.', ['Marilen'], 'Richtig: Marillen'],
          ['Das Wasser ist sehr heis.', ['heis'], 'Richtig: heiß (Zwielaut ei → ß)'], ['Wir gehen über die Brüke.', ['Brüke'], 'Richtig: Brücke (kurzes ü → ck)'],
          ['Tim hat eine Mütze und einen Schahl.', ['Schahl'], 'Richtig: Schal (ohne h)'], ['Am Morgen trinke ich Kakau.', ['Kakau'], 'Richtig: Kakao'],
          ['Glutti ist ein libes Lernmon.', ['libes'], 'Richtig: liebes (langes i → ie)'], ['Die Schüler schreiben eine geschichte in ihr Heft.', ['geschichte'], 'Richtig: Geschichte (Nomen schreibt man groß)'],
        ].map(markiere('Ein Wort ist falsch geschrieben. Tipp es an.')) },
        { id: 'd4-rechtschreiben-gross', titel: 'Groß oder klein?', aufgaben: [
          ['am montag schreiben wir eine probe.', ['am', 'montag', 'probe']], ['die kinder spielen im schnee.', ['die', 'kinder', 'schnee']],
          ['in den ferien fahren wir an den see.', ['in', 'ferien', 'see']], ['meine freundin hat einen kleinen hund.', ['meine', 'freundin', 'hund']],
          ['die gesundheit ist wichtig.', ['die', 'gesundheit']], ['im jänner liegt oft schnee.', ['im', 'jänner', 'schnee']],
          ['glutti hat große freude am feuer.', ['glutti', 'freude', 'feuer']], ['zur jause gibt es eine semmel mit käse.', ['zur', 'jause', 'semmel', 'käse']],
          ['unsere lehrerin heißt frau berger.', ['unsere', 'lehrerin', 'frau', 'berger']], ['nach dem regen kam die sonne.', ['nach', 'regen', 'sonne']],
          ['der kasten steht im kinderzimmer.', ['der', 'kasten', 'kinderzimmer']], ['tim liest ein spannendes buch über drachen.', ['tim', 'buch', 'drachen']],
          ['die zeitung liegt auf dem tisch.', ['die', 'zeitung', 'tisch']], ['ali freut sich über die neue wohnung.', ['ali', 'wohnung']],
        ].map(markiere('Welche Wörter schreibt man groß? Tipp sie an.', 'Groß schreibt man das erste Wort im Satz, Namen und alle Nomen – auch Wörter mit -ung, -heit, -keit.')) },
      ],
    },
    {
      id: 'd4-hoerdiktat', titel: 'Hördiktat', symbol: '🎧', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd4-hoerdiktat-woerter', titel: 'Schwierige Wörter', erzeuge: h => {
          const w = h.waehle(['Bibliothek', 'Geschwister', 'Kühlschrank', 'Krankenhaus', 'Gemeinde', 'Bürgermeister', 'Verkehr', 'Fahrradhelm',
            'plötzlich', 'Ergebnis', 'Abenteuer', 'Wohnzimmer', 'Frühstück', 'Verkäuferin', 'gefährlich', 'Geschichte', 'Bundesland',
            'Landeshauptstadt', 'Hausübung', 'Weihnachten', 'Nachbarin', 'gemütlich', 'wahrscheinlich', 'Erzählung', 'Schwimmbad', 'Hubschrauber', 'Österreich']);
          return { typ: 'eingabe', frage: 'Hör gut zu und schreib das Wort.', sprich: w, bild: '🎧', tastatur: 'text', loesung: w, hilfe: `So schreibt man es: ${w}` };
        } },
        { id: 'd4-hoerdiktat-saetze', titel: 'Sätze', aufgaben: [
          ['Ich hoffe, dass du morgen kommst.'], ['Weil es regnet, bleiben wir drinnen.'], ['Im Jänner fahren wir Schi.', 'Im Jänner fahren wir Ski.'],
          ['Der Bürgermeister besucht unsere Schule.'], ['Wien ist die Hauptstadt von Österreich.'], ['Das Fahrrad, das im Hof steht, gehört mir.'],
          ['Wir kaufen Äpfel, Birnen und Marillen.'], ['Plötzlich hörte ich ein lautes Geräusch.'], ['Am Wochenende besuchen wir unsere Großeltern.'],
          ['Der Hund bellt, weil er spielen will.'], ['Nach der Schule mache ich meine Hausübung.'], ['In der Nacht leuchten die Sterne.'],
          ['Die Kinder freuten sich über den Schnee.'], ['Mein Bruder ist größer als ich.'],
        ].map(l => ({ typ: 'eingabe', frage: 'Hör gut zu und schreib den Satz. Denk an Beistriche und Punkt!', sprich: l[0], bild: '🎧', tastatur: 'text', loesung: l.length > 1 ? l : l[0], hilfe: `So schreibt man es: ${l[0]}` })) },
      ],
    },
    {
      id: 'd4-schreibwerkstatt', titel: 'Schreibwerkstatt', symbol: '📝', bereich: 'Verfassen von Texten',
      uebungen: [
        { id: 'd4-schreibwerkstatt-texte', titel: 'Texte schreiben', aufgaben: [
          frei('Nacherzählung: Erzähl ein Märchen, das du kennst, mit eigenen Worten nach.', '📖', 35),
          frei('Bericht: Schreib über einen Ausflug. Beantworte: Wer? Was? Wann? Wo? Wie? Warum?', '🚌', 30),
          frei('Beschreibung: Beschreibe einen Gegenstand aus deinem Zimmer so genau, dass man ihn erkennt.', '🧸', 30),
          frei('Brief: Schreib einem Kind in einem anderen Land. Erzähl von dir und deiner Schule.', '✉️🌍', 40),
          frei('Einladung: Schreib eine Einladung zu einem Klassenfest mit allen wichtigen Angaben.', '🎉', 30),
          frei('Bei einem Picknick schnappt sich ein Hund den Korb. Erzähl die Geschichte mit Einleitung, Höhepunkt und Schluss.', '🧺🐶💨', 40),
          frei('Wie geht die Geschichte weiter? „Plötzlich ging im ganzen Haus das Licht aus …“', '🕯️', 35),
          frei('Wegbeschreibung: Beschreibe den Weg von deiner Wohnung zur Schule.', '🗺️', 30),
          frei('Meinung: Sollen Kinder ein Handy haben? Schreib deine Meinung und begründe sie.', '📱', 30),
          frei('Tierbeschreibung: Beschreibe ein Tier – Aussehen, Lebensraum und Nahrung.', '🦊', 30),
          frei('Du findest einen Schlüssel, der jede Tür öffnet. Erzähl, was passiert.', '🔑', 40),
          frei('Zeitungsbericht: „Lernmon im Klassenzimmer entdeckt!“ Schreib, was passiert ist.', '📰', 35),
          frei('Anleitung: Wie macht man ein Butterbrot? Beschreibe die Schritte der Reihe nach.', '🥪', 30),
        ] },
      ],
    },
  ];

  // =====================================================================
  // ERWEITERUNG (November 2026): weitere Übungen in allen Klassen.
  // Neue Übungen werden an bestehende Themen angehängt (IDs bleiben gleich),
  // neue Themen vor dem Hördiktat eingefügt.
  // =====================================================================
  function dazu(liste, themaId, ...uebungen) {
    const t = liste.find(x => x.id === themaId);
    if (!t) throw new Error('Thema fehlt: ' + themaId);
    t.uebungen.push(...uebungen);
  }
  function themaVor(liste, vorId, thema) {
    const i = liste.findIndex(x => x.id === vorId);
    liste.splice(i < 0 ? liste.length : i, 0, thema);
  }
  // Wort ohne Satzzeichen (so wie es die Markieren-Prüfung sieht)
  const wortRein = w => w.replace(/^[„"»«(]+|[.,!?;:"“»«)]+$/g, '');
  // Teile wieder zusammensetzen, aber eine Grenze verschieben → bis zu n falsche Varianten
  function grenzeVerschoben(h, teile, n, trenner, schritte) {
    const s = teile.join(''), g = [];
    let p = 0;
    for (const t of teile.slice(0, -1)) { p += t.length; g.push(p); }
    const bau = gg => { const r = []; let a = 0; for (const x of gg) { r.push(s.slice(a, x)); a = x; } r.push(s.slice(a)); return r.join(trenner); };
    const gesehen = new Set([bau(g)]);
    for (let v = 0; gesehen.size < n + 1 && v < 80; v++) {
      const gg = g.slice(), i = h.zz(0, gg.length - 1);
      gg[i] += h.waehle(schritte);
      if (gg.every((x, k) => x > 0 && x < s.length && (k === 0 || x > gg[k - 1]))) gesehen.add(bau(gg));
    }
    return [...gesehen].slice(1);
  }

  // ---------------------------------------------------------------------
  // 1. Klasse – neu
  // ---------------------------------------------------------------------
  const ANLAUT_MEMORY = ANLAUT.filter(([, w]) => !/^(Au|Ei|Eu|V)/.test(w)); // Zwielaute und V (klingt wie F) weglassen
  const LAUTGRUPPEN = ['au', 'ei', 'eu', 'ie', 'sch', 'st', 'sp', 'ch'];
  const BUCHSTABEN_VERWECHSLER = [
    ['b', 'd'], ['d', 'b'], ['p', 'q'], ['q', 'p'], ['m', 'n'], ['n', 'm'], ['n', 'u'], ['u', 'n'], ['E', 'F'], ['F', 'E'],
    ['M', 'N'], ['N', 'M'], ['O', 'Q'], ['h', 'n'], ['a', 'o'], ['e', 'c'], ['P', 'R'], ['ä', 'a'], ['ö', 'o'], ['ü', 'u'],
  ];
  const ORDNEN_1 = BILD_WOERTER_1.filter(([, w]) => w.length >= 3 && w.length <= 6 && new Set(w.toLowerCase()).size === w.length);
  const SATZTEILE_1 = [
    ['Die Kuh', 'gibt Milch.'], ['Der Hund', 'bellt.'], ['Die Katze', 'miaut.'], ['Der Frosch', 'quakt.'], ['Die Biene', 'summt.'],
    ['Der Hahn', 'kräht.'], ['Die Sonne', 'scheint am Tag.'], ['Der Mond', 'leuchtet in der Nacht.'], ['Die Uhr', 'tickt.'],
    ['Der Zug', 'fährt auf Schienen.'], ['Der Igel', 'hat Stacheln.'], ['Der Fisch', 'hat Flossen.'], ['Die Schnecke', 'trägt ihr Haus.'],
    ['Der Bäcker', 'backt Brot.'], ['Der Schneemann', 'hat eine Karottennase.'],
  ];
  const ANFANG_SAETZE = [
    ['Mama malt eine Maus.', 'm'], ['Der Hund holt den Hut.', 'h'], ['Lena lacht laut.', 'l'], ['Opa sitzt auf dem Sofa.', 's'],
    ['Tim trinkt Tee.', 't'], ['Die Katze kratzt am Kasten.', 'k'], ['Ali isst einen Apfel.', 'a'], ['Wir waschen das Auto.', 'w'],
    ['Papa packt die Pizza ein.', 'p'], ['Ben baut eine Burg.', 'b'], ['Rosi rennt zum Rad.', 'r'], ['Nina nimmt die Nudeln.', 'n'],
    ['Der Fuchs frisst im Feld.', 'f'], ['Gabi gießt den Garten.', 'g'], ['Der Esel isst eine Erdbeere.', 'e'], ['Zappel zeigt zehn Zebras.', 'z'],
  ];
  const SCHLANGE_1 = ['Oma lacht', 'Mama malt', 'Der Hund bellt', 'Ich mag Eis', 'Tim rennt', 'Die Maus piepst', 'Opa liest', 'Wir singen',
    'Das Eis ist kalt', 'Lena tanzt', 'Der Igel schläft', 'Ali hat Hunger', 'Tropfi lacht', 'Die Sonne scheint', 'Moosi schläft', 'Ich male'];

  dazu(K1, 'd1-anlaute',
    { id: 'd1-anlaute-memory', titel: 'Anlaut-Memory', erzeuge: h => {
      const w = verschiedene(h, ANLAUT_MEMORY, 4, x => x[1][0]);
      return { typ: 'memory', frage: 'Finde zu jedem Bild den Anfangsbuchstaben!', paare: w.map(([b, wort]) => [b, wort[0]]),
        hilfe: 'Sprich das Wort langsam. Welchen Laut hörst du ganz am Anfang?' };
    } });

  dazu(K1, 'd1-laute',
    { id: 'd1-laute-reim-memory', titel: 'Reim-Memory', erzeuge: h => (
      { typ: 'memory', frage: 'Finde die Wörter, die sich reimen!', paare: h.einige(REIME, 4), hilfe: 'Wörter reimen sich, wenn sie am Ende gleich klingen: Maus – Haus.' }
    ) });

  dazu(K1, 'd1-verbindungen',
    { id: 'd1-verbindungen-finden', titel: 'Laute suchen', erzeuge: h => {
      const ziel = h.waehle(LAUTGRUPPEN), andere = LAUTGRUPPEN.filter(x => x !== ziel), n = h.zz(4, 6);
      const raster = h.mischen(Array.from({ length: 16 }, (_, i) => (i < n ? ziel : h.waehle(andere))));
      return { typ: 'finden', frage: `Finde alle „${ziel}“!`, vorlesen: 'Finde alle Felder, auf denen dasselbe steht wie oben.', raster, ziel, spalten: 4 };
    } });

  dazu(K1, 'd1-bildwoerter',
    { id: 'd1-bildwoerter-ordnen', titel: 'Buchstaben ordnen', erzeuge: h => {
      const [bild, w] = h.waehle(ORDNEN_1);
      return { typ: 'sortieren', frage: 'Was ist das? Tipp die Buchstaben der Reihe nach an.', bild, elemente: w.split(''), hilfe: `Das Wort heißt: ${w}` };
    } });

  dazu(K1, 'd1-saetze',
    { id: 'd1-saetze-verbinden', titel: 'Satzteile verbinden', erzeuge: h => (
      { typ: 'paare', frage: 'Was passt zusammen? Verbinde den Satzanfang mit dem Satzende.', paare: h.einige(SATZTEILE_1, 4),
        hilfe: 'Lies den ganzen Satz leise vor. Passt er zusammen?' }
    ) });

  dazu(K1, 'd1-hoerdiktat',
    { id: 'd1-hoerdiktat-saetze', titel: 'Kleine Sätze', aufgaben: [
      'Oma ist da.', 'Mama malt.', 'Papa lacht.', 'Ich mag Eis.', 'Das Auto ist rot.', 'Die Maus ist klein.', 'Tim hat ein Rad.',
      'Lena malt ein Haus.', 'Opa hat ein Sofa.', 'Der Bus ist da.', 'Ich bin Ali.', 'Wir malen.', 'Der Hase ist im Gras.',
      'Mia hat Limo.', 'Ich mag Salat.', 'Die Rose ist rot.',
    ].map(s => ({ typ: 'eingabe', frage: 'Hör gut zu und schreib den Satz.', sprich: s, bild: '🎧', tastatur: 'text', loesung: s,
      hilfe: `So schreibt man es: ${s} Am Anfang groß, am Ende ein Punkt.` })) });

  dazu(K1, 'd1-schreibwerkstatt',
    { id: 'd1-schreibwerkstatt-weiter', titel: 'Satz weiterschreiben', aufgaben: [
      ['Ich mag …', '❤️'], ['Mein Lieblingsessen ist …', '🍝'], ['Im Garten sehe ich …', '🌷'], ['Am Morgen …', '🌅'],
      ['Tropfi springt in …', '💧'], ['In meiner Schultasche ist …', '🎒'], ['Im Wald wohnt …', '🌲'], ['Heute ist das Wetter …', '⛅'],
      ['Ich kann gut …', '💪'], ['Am Abend …', '🌙'], ['Mit meinen Freunden …', '🤝'], ['Im Sommer …', '☀️'],
      ['Funzel leuchtet …', '💡'], ['Im Zoo sehe ich …', '🦒'], ['Zum Geburtstag wünsche ich mir …', '🎁'],
    ].map(([anfang, bild]) => frei(`Wie geht der Satz weiter? Schreib ihn ganz auf: „${anfang}“`, bild, 3)) });

  themaVor(K1, 'd1-hoerdiktat', {
    id: 'd1-buchstabensuche', titel: 'Buchstaben-Detektiv', symbol: '🕵️', bereich: '(Recht-)Schreiben',
    uebungen: [
      { id: 'd1-buchstabensuche-finden', titel: 'Buchstaben suchen', erzeuge: h => {
        const [ziel, anders] = h.waehle(BUCHSTABEN_VERWECHSLER), n = h.zz(4, 6);
        const raster = h.mischen(Array.from({ length: 16 }, (_, i) => (i < n ? ziel : anders)));
        return { typ: 'finden', frage: `Finde alle „${ziel}“! Schau genau!`, vorlesen: 'Finde alle Felder mit dem Buchstaben, der oben steht. Schau genau!',
          raster, ziel, spalten: 4 };
      } },
      { id: 'd1-buchstabensuche-anfang', titel: 'Gleicher Anfang', aufgaben: ANFANG_SAETZE.map(([satz, b]) => ({
        typ: 'markieren', frage: `Tipp alle Wörter an, die mit ${b.toUpperCase()} oder ${b} beginnen.`, satz,
        richtig: satz.split(/\s+/).map(wortRein).filter(w => w[0].toLowerCase() === b),
        hilfe: `Schau auf den ersten Buchstaben jedes Wortes. Gesucht ist ${b.toUpperCase()} oder ${b}.` })) },
    ],
  });

  themaVor(K1, 'd1-hoerdiktat', {
    id: 'd1-woerter', titel: 'Wörter im Satz', symbol: '🐍', bereich: 'Sprachbetrachtung',
    uebungen: [
      { id: 'd1-woerter-zaehlen', titel: 'Wie viele Wörter?', aufgaben: [
        'Oma lacht.', 'Der Hund bellt.', 'Ich mag Eis.', 'Tim malt ein Haus.', 'Die Katze ist sehr müde.', 'Wir spielen heute im Garten.',
        'Mia hat einen roten Ball.', 'Papa kocht.', 'Das Auto ist blau.', 'Moosi schläft unter dem großen Baum.', 'Die Ente schwimmt.',
        'Ich lese mit Opa ein Buch.', 'Es schneit.', 'Tropfi mag Regen.', 'Der Bus kommt gleich.', 'Lena und Ali spielen Fangen.',
      ].map(s => {
        const w = s.replace(/\.$/, '').split(' ');
        return wahl(`Wie viele Wörter hat der Satz? „${s}“`, ['2', '3', '4', '5', '6'], String(w.length),
          `Zeig auf jedes Wort: ${w.join(' | ')} – das sind ${w.length} Wörter.`, { fest: true });
      }) },
      { id: 'd1-woerter-schlange', titel: 'Wörterschlange', erzeuge: h => {
        const teile = h.waehle(SCHLANGE_1).toUpperCase().split(' ');
        const richtig = teile.join(' '), schlange = teile.join('');
        return wahl(`Wo sind die Lücken? ${schlange}`, [richtig].concat(grenzeVerschoben(h, teile, 2, ' ', [-2, -1, 1, 2])), richtig,
          `Richtig ist: ${richtig}`, { vorlesen: 'In der Wörterschlange fehlen die Lücken zwischen den Wörtern. Welche Lösung ist richtig?' });
      } },
    ],
  });

  // ---------------------------------------------------------------------
  // 2. Klasse – neu
  // ---------------------------------------------------------------------
  const SILBEN_MIT_BILD = SILBEN.filter(([, s]) => s.includes('-'));
  const TRENNEN = ['Kat-ze', 'Son-ne', 'Tas-se', 'Ta-fel', 'Ho-se', 'Gar-ten', 'Kis-sen', 'Schu-le', 'Bril-le', 'Lam-pe', 'Pup-pe',
    'Was-ser', 'Win-ter', 'Ker-ze', 'Wol-ke', 'Ha-se', 'Mon-tag', 'Ti-ger', 'Zim-mer', 'Sem-mel', 'Kin-der', 'Blu-me',
    'Ba-na-ne', 'Ra-ke-te', 'Ka-rot-te', 'Te-le-fon', 'Ma-ril-le', 'Schmet-ter-ling', 'Gi-raf-fe'];
  const VERKLEINERN = [
    ['das', 'Haus', 'Häuschen', 'Hauschen', 'Häusschen'], ['der', 'Hund', 'Hündchen', 'Hundchen', 'Hündschen'],
    ['die', 'Katze', 'Kätzchen', 'Katzchen', 'Kätzechen'], ['die', 'Maus', 'Mäuschen', 'Mauschen', 'Mäusschen'],
    ['der', 'Baum', 'Bäumchen', 'Baumchen', 'Bäumschen'], ['die', 'Blume', 'Blümchen', 'Blumchen', 'Blümechen'],
    ['der', 'Hase', 'Häschen', 'Hasechen', 'Häseschen'], ['der', 'Korb', 'Körbchen', 'Korbchen', 'Körbschen'],
    ['der', 'Stern', 'Sternchen', 'Stärnchen', 'Sternschen'], ['das', 'Herz', 'Herzchen', 'Härzchen', 'Herzschen'],
    ['das', 'Glas', 'Gläschen', 'Glaschen', 'Glässchen'], ['die', 'Ente', 'Entchen', 'Äntchen', 'Entechen'],
    ['das', 'Schaf', 'Schäfchen', 'Schafchen', 'Schäfschen'], ['der', 'Topf', 'Töpfchen', 'Topfchen', 'Töpfschen'],
    ['der', 'Vogel', 'Vögelchen', 'Vogelchen', 'Vögelschen'], ['die', 'Hand', 'Händchen', 'Handchen', 'Händschen'],
    ['der', 'Bär', 'Bärchen', 'Bärschen', 'Bärechen'], ['das', 'Pferd', 'Pferdchen', 'Pfärdchen', 'Pferdschen'],
    ['der', 'Ball', 'Bällchen', 'Ballchen', 'Bällschen'],
  ];
  const VERB_STAEMME = [
    ['spiel', 'im Garten'], ['mal', 'ein Bild'], ['lach', 'laut'], ['sing', 'ein Lied'], ['koch', 'eine Suppe'], ['bau', 'eine Burg'],
    ['ruf', 'den Hund'], ['spring', 'hoch'], ['lern', 'das ABC'], ['hüpf', 'über die Lacke'], ['trink', 'Saft'], ['schwimm', 'im See'],
    ['schreib', 'einen Brief'], ['kauf', 'Brot'], ['hol', 'den Ball'], ['hör', 'Musik'], ['mach', 'die Hausübung'],
    ['schau', 'aus dem Fenster'], ['frag', 'die Lehrerin'], ['wohn', 'in Wien'],
  ];
  const PERSONEN = [['Ich', 'e'], ['Du', 'st'], ['Mia', 't'], ['Zappel', 't'], ['Er', 't'], ['Wir', 'en'], ['Ihr', 't']];
  const GRUNDFORM_2 = [
    ['er liest', 'lesen', 'liesen', 'lest'], ['sie isst', 'essen', 'issen', 'isten'], ['du fährst', 'fahren', 'fähren', 'fährsten'],
    ['er läuft', 'laufen', 'läufen', 'lauften'], ['es schläft', 'schlafen', 'schläfen', 'schlaften'], ['du nimmst', 'nehmen', 'nimmen', 'nimmsten'],
    ['er gibt', 'geben', 'giben', 'gibten'], ['du hilfst', 'helfen', 'hilfen', 'helften'], ['sie sieht', 'sehen', 'siehen', 'siehten'],
    ['er trägt', 'tragen', 'trägen', 'tragten'], ['ich bin', 'sein', 'binen', 'bin'], ['du weißt', 'wissen', 'weißen', 'wießen'],
    ['du singst', 'singen', 'singsten', 'sing'], ['er malt', 'malen', 'malten', 'malt'], ['Mia schreibt', 'schreiben', 'schreibten', 'schrieben'],
    ['er fängt', 'fangen', 'fängen', 'fingen'], ['sie wäscht', 'waschen', 'wäschen', 'wuschen'],
  ];
  const FAMILIEN = {
    fahren: ['Fahrer', 'Fahrrad', 'abfahren', 'Fahrt'], spielen: ['Spieler', 'Spielplatz', 'Spielzeug', 'mitspielen'],
    backen: ['Bäcker', 'Backofen', 'gebacken', 'Bäckerei'], schreiben: ['Schreibheft', 'abschreiben', 'Schreibtisch', 'aufschreiben'],
    Haus: ['Haustier', 'Häuser', 'Haustür', 'Häuschen'], Schule: ['Schüler', 'Schultasche', 'Schulweg', 'Schulhof'],
    lesen: ['Leser', 'Lesebuch', 'vorlesen', 'Lesezeichen'], Sonne: ['sonnig', 'Sonnenbrille', 'Sonnenschein', 'Sonnenblume'],
    Wasser: ['Wasserhahn', 'Wasserflasche', 'Wasserfall', 'Regenwasser'], singen: ['Sänger', 'Gesang', 'vorsingen', 'Singvogel'],
  };

  dazu(K2, 'd2-abc',
    { id: 'd2-abc-zuerst', titel: 'Wer kommt zuerst?', erzeuge: h => {
      const b = h.einige(Object.keys(ABC_WOERTER), 3), w = b.map(x => h.waehle(ABC_WOERTER[x]));
      const ordnung = b.slice().sort(), zuerst = Math.random() < 0.6;
      const r = w[b.indexOf(zuerst ? ordnung[0] : ordnung[2])];
      return wahl(`Welches Wort kommt im ABC ${zuerst ? 'zuerst' : 'zuletzt'}?`, w, r,
        `Schau auf den ersten Buchstaben: ${ordnung.join(' – ')}. Also: ${r}.`);
    } });

  dazu(K2, 'd2-saetze',
    { id: 'd2-saetze-schlange', titel: 'Wörterschlangen', aufgaben: [
      'Der Hund bellt.', 'Die Katze schläft.', 'Wir spielen Ball.', 'Mama kauft Milch.', 'Ich lese ein Buch.', 'Opa trinkt Tee.',
      'Die Sonne lacht.', 'Lena malt einen Baum.', 'Der Vogel singt.', 'Moosi wohnt im Wald.', 'Wir fahren mit dem Bus.',
      'Die Blumen blühen.', 'Zappel springt hoch.', 'Ich habe Hunger.', 'Mein Bruder schwimmt.', 'Das Eis ist kalt.', 'Tim hat einen Hut.',
    ].map(s => ({ typ: 'eingabe', frage: `Wörterschlange! Schreib den Satz mit Lücken: ${s.replace(/[ .]/g, '').toUpperCase()}`,
      vorlesen: 'Trenn die Wörterschlange und schreib den Satz richtig auf. Denk an die Groß- und Kleinschreibung!',
      tastatur: 'text', loesung: s, hilfe: `So heißt der Satz: ${s} Den Satzanfang und Namenwörter schreibt man groß.` })) },
    { id: 'd2-saetze-rufzeichen', titel: 'Punkt, Frage- oder Rufzeichen?', aufgaben: [
      ['Hurra, wir haben Ferien__', '!'], ['Au, das tut weh__', '!'], ['Hilfe__', '!'], ['Juhu, es schneit__', '!'],
      ['Vorsicht, die Herdplatte ist heiß__', '!'], ['Super, das hast du toll gemacht__', '!'],
      ['Wo ist meine Mütze__', '?'], ['Hast du heute Zeit__', '?'], ['Wie spät ist es__', '?'], ['Magst du Marillen__', '?'], ['Wer klopft an die Tür__', '?'],
      ['Der Bus fährt um acht Uhr__', '.'], ['Ich gehe in die zweite Klasse__', '.'], ['Funzel schläft am Tag__', '.'],
      ['Im Herbst fallen die Blätter__', '.'], ['Meine Katze heißt Mimi__', '.'],
    ].map(([s, r]) => luecke('Welches Satzzeichen passt?', s, ['.', '?', '!'], r,
      r === '!' ? 'Das ist ein Ausruf (Freude, Schmerz, Warnung). Am Ende steht ein Rufzeichen.'
        : r === '?' ? 'Das ist eine Frage. Am Ende steht ein Fragezeichen.' : 'Das ist ein Erzählsatz. Am Ende steht ein Punkt.', { fest: true })) });

  dazu(K2, 'd2-wortarten',
    { id: 'd2-wortarten-adjektive', titel: 'Eigenschaftswörter finden', aufgaben: [
      ['Der Ball ist rund.', ['rund']], ['Die Suppe ist heiß.', ['heiß']], ['Mia hat lange Haare.', ['lange']], ['Der kleine Igel schläft.', ['kleine']],
      ['Das Auto ist schnell und rot.', ['schnell', 'rot']], ['Opa hat einen weißen Bart.', ['weißen']], ['Die Zitrone ist sauer.', ['sauer']],
      ['Tropfi ist nass.', ['nass']], ['Wir essen süße Erdbeeren.', ['süße']], ['Der Elefant ist groß und stark.', ['groß', 'stark']],
      ['Im Winter ist es kalt.', ['kalt']], ['Mein Hase hat ein weiches Fell.', ['weiches']], ['Die Musik ist laut.', ['laut']],
      ['Glimmi hat ein helles Licht.', ['helles']], ['Der Tee ist warm und süß.', ['warm', 'süß']], ['Die Wiese ist grün.', ['grün']],
    ].map(markiere('Tipp alle Eigenschaftswörter (Adjektive) an.', 'Eigenschaftswörter sagen, wie etwas ist: groß, rot, heiß. Frag: Wie ist es?')) });

  dazu(K2, 'd2-rechtschreiben',
    { id: 'd2-rechtschreiben-fehler', titel: 'Fehler finden', aufgaben: [
      ['Die Kaze schläft.', ['Kaze'], 'Richtig: Katze (kurzes a → tz)'], ['Ich esse Kuchen mit Zuker.', ['Zuker'], 'Richtig: Zucker (kurzes u → ck)'],
      ['Im Somer ist es heiß.', ['Somer'], 'Richtig: Sommer (kurzes o → mm)'], ['Die Sone scheint.', ['Sone'], 'Richtig: Sonne (kurzes o → nn)'],
      ['Mein Hund hat einen Bal.', ['Bal'], 'Richtig: Ball (kurzes a → ll)'], ['Die Schneke kriecht langsam.', ['Schneke'], 'Richtig: Schnecke (kurzes e → ck)'],
      ['Zieh deine Müze an!', ['Müze'], 'Richtig: Mütze (kurzes ü → tz)'], ['Der Bliz leuchtet hell.', ['Bliz'], 'Richtig: Blitz (kurzes i → tz)'],
      ['Wir spielen auf dem Spielplaz.', ['Spielplaz'], 'Richtig: Spielplatz (kurzes a → tz)'], ['Die Supe ist heiß.', ['Supe'], 'Richtig: Suppe (kurzes u → pp)'],
      ['Meine Muter liest ein Buch.', ['Muter'], 'Richtig: Mutter (kurzes u → tt)'], ['Am Himel fliegt ein Vogel.', ['Himel'], 'Richtig: Himmel (kurzes i → mm)'],
      ['Ich trinke ein Glas Waser.', ['Waser'], 'Richtig: Wasser (kurzes a → ss)'], ['Die Jake hängt am Haken.', ['Jake'], 'Richtig: Jacke (kurzes a → ck)'],
      ['Opa trägt eine Brile.', ['Brile'], 'Richtig: Brille (kurzes i → ll)'], ['Der Vogel sizt auf dem Ast.', ['sizt'], 'Richtig: sitzt (kurzes i → tz)'],
    ].map(markiere('Ein Wort ist falsch geschrieben. Tipp es an.')) });

  dazu(K2, 'd2-wortfamilie',
    { id: 'd2-wortfamilie-sortieren', titel: 'Wortfamilien sortieren', erzeuge: h => {
      const f = h.einige(Object.keys(FAMILIEN), 2);
      const e = f.flatMap(x => h.einige(FAMILIEN[x], 3).map(w => [w, x]));
      return { typ: 'zuordnen', frage: 'Zu welcher Wortfamilie gehört das Wort?', gruppen: f, elemente: h.mischen(e),
        hilfe: 'In einer Wortfamilie steckt immer derselbe Wortstamm: fahren – Fahrer – Fahrrad.' };
    } });

  dazu(K2, 'd2-hoerdiktat',
    { id: 'd2-hoerdiktat-doppelt', titel: 'ck, tz und Doppelte', erzeuge: h => {
      const w = h.waehle(['Zucker', 'Jacke', 'Glocke', 'Socke', 'Decke', 'Brücke', 'Mücke', 'Lacke', 'Schnecke', 'Katze', 'Mütze', 'Platz',
        'Hitze', 'Blitz', 'Tatze', 'Sonne', 'Kanne', 'Teller', 'Suppe', 'Mutter', 'Wasser', 'Himmel', 'Puppe', 'Brille', 'Bett', 'Ball',
        'backen', 'sitzen', 'schwimmen', 'rennen']);
      return { typ: 'eingabe', frage: 'Hör gut zu und schreib das Wort. Achte auf ck, tz und doppelte Mitlaute!', sprich: w, bild: '🎧', tastatur: 'text', loesung: w,
        hilfe: `So schreibt man es: ${w}. Nach einem kurzen Selbstlaut folgen oft zwei Mitlaute.` };
    } });

  dazu(K2, 'd2-schreibwerkstatt',
    { id: 'd2-schreibwerkstatt-weiter', titel: 'Geschichten weiterschreiben', aufgaben: [
      frei('Tropfi findet im Park einen Schlüssel. Was passiert dann?', '💧🔑', 6),
      frei('Heute ist es sehr heiß. Was machst du?', '☀️🏊', 6),
      frei('Ein Vogel sitzt auf deinem Fensterbrett. Was erzählt er dir?', '🐦', 6),
      frei('Erzähl von deinem Lieblingsspielzeug.', '🧸', 6),
      frei('Was hast du am Wochenende gemacht? Schreib drei Sätze.', '📅', 8),
      frei('Im Schnee findest du große Spuren. Wem gehören sie?', '👣❄️', 6),
      frei('Beschreibe dein Lieblingsessen. Wie schmeckt es?', '🍝', 6),
      frei('Zappel hat Geburtstag. Was schenkst du Zappel?', '🎁', 6),
      frei('Du darfst einen Tag lang Lehrerin oder Lehrer sein. Was machst du?', '🏫', 6),
      frei('Ein kleiner Drache kann kein Feuer spucken. Wie geht die Geschichte weiter?', '🐉', 8),
      frei('Was machst du, wenn es den ganzen Tag regnet?', '🌧️', 6),
      frei('Schreib, wie dein Zimmer aussieht.', '🛏️', 6),
      frei('Moosi hat im Wald den Hut verloren. Wer hilft suchen?', '🌲🎩', 6),
      frei('Was möchtest du einmal werden? Warum?', '🚒', 6),
      frei('Erzähl von einem Ausflug mit deiner Familie.', '🚗🌳', 8),
      frei('Ein Lernmon klopft an deine Tür. Was sagt es?', '🚪', 6),
    ] });

  themaVor(K2, 'd2-hoerdiktat', {
    id: 'd2-silben', titel: 'Silben', symbol: '✂️', bereich: '(Recht-)Schreiben',
    uebungen: [
      { id: 'd2-silben-raetsel', titel: 'Silbenrätsel', erzeuge: h => {
        const [bild, s] = h.waehle(SILBEN_MIT_BILD);
        const t = s.split('-'), i = h.zz(0, t.length - 1), r = t[i];
        const pool = [...new Set(SILBEN_MIT_BILD.flatMap(([, x]) => x.split('-').filter((y, k) => (k === 0) === (i === 0))))]
          .filter(y => y.toLowerCase() !== r.toLowerCase());
        return luecke('Welche Silbe fehlt?', t.map((y, k) => (k === i ? '__' : y)).join('-'), [r].concat(h.einige(pool, 2)), r,
          `Das Wort heißt ${s.replace(/-/g, '')}: ${t.join(' – ')}`, { bild });
      } },
      { id: 'd2-silben-trennen', titel: 'Richtig trennen', erzeuge: h => {
        const w = h.waehle(TRENNEN);
        return wahl(`Wie trennt man „${w.replace(/-/g, '')}“ richtig?`, [w].concat(grenzeVerschoben(h, w.split('-'), 2, '-', [-1, 1])), w,
          `Sprich langsam und klatsch mit: ${w.split('-').join(' – ')}`);
      } },
    ],
  });

  themaVor(K2, 'd2-hoerdiktat', {
    id: 'd2-nomenspiele', titel: 'Nomen-Spiele', symbol: '🃏', bereich: 'Sprachbetrachtung',
    uebungen: [
      { id: 'd2-nomenspiele-memory', titel: 'Einzahl-Mehrzahl-Memory', erzeuge: h => (
        { typ: 'memory', frage: 'Finde zu jeder Einzahl die Mehrzahl!', paare: h.einige(MEHRZAHL, 5).map(([a, ez, mz]) => [`${a} ${ez}`, `die ${mz}`]),
          hilfe: 'Einzahl: eins (der Hund). Mehrzahl: viele (die Hunde).' }
      ) },
      { id: 'd2-nomenspiele-koerbe', titel: 'der, die, das sortieren', erzeuge: h => {
        const e = ['der', 'die', 'das'].flatMap(a => h.einige(ARTIKEL_NOMEN.filter(x => x[0] === a), 2).map(x => [x[1], a]));
        return { typ: 'zuordnen', frage: 'Welcher Begleiter passt? Sortiere die Namenwörter.', gruppen: ['der', 'die', 'das'], elemente: h.mischen(e),
          hilfe: 'Sag das Wort mit Begleiter laut: der Hund, die Katze, das Haus.' };
      } },
      { id: 'd2-nomenspiele-klein', titel: 'Ganz klein mit -chen', aufgaben: VERKLEINERN.map(([a, n, r, f1, f2]) =>
        wahl(`Mach es klein: ${a} ${n} → das …`, [r, f1, f2], r, `${a} ${n} → das ${r}. Mit -chen ist der Begleiter immer „das“.`)) },
    ],
  });

  themaVor(K2, 'd2-hoerdiktat', {
    id: 'd2-verben', titel: 'Zeitwörter', symbol: '🏃', bereich: 'Sprachbetrachtung',
    uebungen: [
      { id: 'd2-verben-formen', titel: 'ich, du, er, wir', erzeuge: h => {
        const [stamm, rest] = h.waehle(VERB_STAEMME), [p, end] = h.waehle(PERSONEN);
        const r = stamm + end;
        const opt = [r].concat(h.einige(['e', 'st', 't', 'en'].filter(x => x !== end), 2).map(x => stamm + x));
        return luecke('Welche Form passt?', `${p} __ ${rest}.`, opt, r, `Es heißt: ${p} ${r} ${rest}. (ich ${stamm}e, du ${stamm}st, er ${stamm}t, wir ${stamm}en)`);
      } },
      { id: 'd2-verben-memory', titel: 'Wer passt zu wem?', erzeuge: h => {
        const st = h.einige(VERB_STAEMME, 4);
        const p = [['ich', 'e'], ['du', 'st'], ['er', 't'], ['wir', 'en']];
        return { typ: 'memory', frage: 'Finde die Paare: Welche Form passt zu ich, du, er und wir?', paare: p.map(([x, e], i) => [x, st[i][0] + e]),
          hilfe: 'ich spiele, du spielst, er spielt, wir spielen' };
      } },
      { id: 'd2-verben-grundform', titel: 'Die Grundform', aufgaben: GRUNDFORM_2.map(([f, g, f1, f2]) =>
        wahl(`Wie heißt die Grundform? ${f}`, [g, f1, f2], g, `Die Grundform (Nennform) endet meistens auf -en: ${f} → ${g}`)) },
    ],
  });

  // ---------------------------------------------------------------------
  // 3. Klasse – neu
  // ---------------------------------------------------------------------
  const LANG_GRUPPEN = { h: 'mit Dehnungs-h', aa: 'mit doppeltem Selbstlaut', '-': 'ohne Zeichen' };
  const UN_WOERTER = ['freundlich', 'ehrlich', 'höflich', 'ordentlich', 'pünktlich', 'sicher', 'glücklich', 'möglich', 'gesund', 'bequem',
    'ruhig', 'wichtig', 'sauber', 'geduldig', 'vorsichtig', 'bekannt', 'richtig', 'fair', 'klar', 'Glück', 'Ordnung', 'Sinn', 'Ruhe'];
  const GESCHICHTEN = [
    ['Lena bekommt zum Geburtstag Blumensamen.', 'Sie steckt die Samen in einen Blumentopf.', 'Jeden Tag gießt sie die Erde.', 'Nach zwei Wochen wachsen kleine grüne Blätter.'],
    ['Am Morgen schneit es stark.', 'Tim zieht Schihose und Handschuhe an.', 'Im Garten baut er einen großen Schneemann.', 'Zum Schluss bekommt der Schneemann eine Karotte als Nase.'],
    ['Glutti hat großen Hunger.', 'Er holt Mehl, Eier und Milch.', 'Dann macht er Palatschinken.', 'Zufrieden isst er sie mit Marillenmarmelade.'],
    ['Mia packt ihre Badesachen ein.', 'Mit dem Rad fährt sie zum Schwimmbad.', 'Dort springt sie gleich ins Wasser.', 'Am Abend kommt sie müde nach Hause.'],
    ['Der Wecker läutet.', 'Ali steht auf und zieht sich an.', 'Nach dem Frühstück putzt er sich die Zähne.', 'Dann geht er zur Schule.'],
    ['Im Herbst sammelt das Eichhörnchen Nüsse.', 'Es versteckt sie in der Erde.', 'Im Winter bekommt es Hunger.', 'Es gräbt die Nüsse wieder aus.'],
    ['Es beginnt zu regnen.', 'Moosi spannt schnell einen Schirm auf.', 'Bald hört der Regen wieder auf.', 'Am Himmel erscheint ein Regenbogen.'],
    ['Papa kauft einen Christbaum.', 'Zu Hause stellt er ihn ins Wohnzimmer.', 'Die Kinder schmücken ihn mit Kugeln.', 'Am Heiligen Abend leuchten die Kerzen.'],
    ['Die Raupe frisst viele Blätter.', 'Sie wird dick und rund.', 'Dann spinnt sie sich ein.', 'Nach einiger Zeit schlüpft ein Schmetterling.'],
    ['Jonas findet eine kleine Katze vor der Tür.', 'Sie miaut laut und zittert.', 'Er bringt ihr eine Decke und etwas Futter.', 'Bald schnurrt die Katze zufrieden.'],
    ['Die Klasse macht einen Ausflug.', 'Alle steigen in den Bus.', 'Nach einer Stunde kommen sie im Tiergarten an.', 'Dort sehen sie Elefanten und Giraffen.'],
    ['Opa holt die Angel aus dem Keller.', 'Er setzt sich ans Ufer des Sees.', 'Lange wartet er geduldig.', 'Endlich beißt ein Fisch an.'],
    ['Lisa will einen Kuchen backen.', 'Sie rührt den Teig in einer Schüssel.', 'Dann schiebt sie den Kuchen in den Ofen.', 'Nach einer Stunde duftet die ganze Wohnung.'],
    ['Ein Vogel sammelt Zweige.', 'Er baut damit ein Nest.', 'Dann legt das Weibchen Eier hinein.', 'Bald schlüpfen die Küken.'],
    ['Tropfi sieht eine große Lacke.', 'Tropfi nimmt Anlauf.', 'Mit einem großen Satz springt Tropfi mitten hinein.', 'Das Wasser spritzt in alle Richtungen.'],
  ];

  dazu(K3, 'd3-zeitformen',
    { id: 'd3-zeitformen-memory', titel: 'Zeitformen-Memory', erzeuge: h => (
      { typ: 'memory', frage: 'Finde die Paare: Gegenwart und Mitvergangenheit.',
        paare: verschiedene(h, VERBEN, 5, z => z[4].split(' ').pop()).map(z => [`${z[0]} ${z[1]}`, `${z[0]} ${z[2]}`]),
        hilfe: 'Gegenwart: ich laufe. Mitvergangenheit: ich lief.' }
    ) });

  dazu(K3, 'd3-lang',
    { id: 'd3-lang-sortieren', titel: 'Wörter sortieren', erzeuge: h => {
      const e = Object.keys(LANG_GRUPPEN).flatMap(art => h.einige(LANG.filter(x => x[3] === art), 2).map(x => [x[0], LANG_GRUPPEN[art]]));
      return { typ: 'zuordnen', frage: 'Wie wird der lange Selbstlaut geschrieben?', gruppen: Object.values(LANG_GRUPPEN), elemente: h.mischen(e),
        hilfe: 'Lange Selbstlaute: manchmal mit h (Zahn), manchmal doppelt (Haar, Tee), meistens ohne Zeichen (Name). Das sind Merkwörter!' };
    } });

  dazu(K3, 'd3-ss',
    { id: 'd3-ss-hoeren', titel: 'Hören und schreiben', erzeuge: h => {
      const w = h.waehle(['Straße', 'Wasser', 'Fuß', 'Kissen', 'groß', 'Schlüssel', 'süß', 'Nuss', 'Klasse', 'Füße', 'heiß', 'Tasse', 'Fluss',
        'Gruß', 'draußen', 'essen', 'Soße', 'weiß', 'Messer', 'fleißig', 'Schloss', 'Strauß', 'gießen', 'beißen', 'lassen', 'müssen', 'Grüße']);
      return { typ: 'eingabe', frage: 'Hör gut zu und schreib das Wort. ss oder ß?', sprich: w, bild: '🎧', tastatur: 'text', loesung: w,
        hilfe: `So schreibt man es: ${w}. Kurzer Selbstlaut → ss, langer Selbstlaut oder Zwielaut → ß.` };
    } });

  dazu(K3, 'd3-verlaengern',
    { id: 'd3-verlaengern-fehler', titel: 'Fehlerwort finden', aufgaben: [
      ['Wir wandern auf einen hohen Berk.', ['Berk'], 'Richtig: Berg (verlängern: Berge)'], ['Das Kint spielt im Sand.', ['Kint'], 'Richtig: Kind (verlängern: Kinder)'],
      ['Die Kuh hat ein kleines Kalp.', ['Kalp'], 'Richtig: Kalb (verlängern: Kälber)'], ['Der Diep läuft schnell weg.', ['Diep'], 'Richtig: Dieb (verlängern: Diebe)'],
      ['Am Abent lesen wir.', ['Abent'], 'Richtig: Abend (verlängern: Abende)'], ['Die Banane ist gelp.', ['gelp'], 'Richtig: gelb (verlängern: gelbe)'],
      ['Der Zuk fährt ab.', ['Zuk'], 'Richtig: Zug (verlängern: Züge)'], ['Mama kauft frisches Brod.', ['Brod'], 'Richtig: Brot (verlängern: Brote)'],
      ['Wir gehen in den Walt.', ['Walt'], 'Richtig: Wald (verlängern: Wälder)'], ['Ich trage einen Korp mit Äpfeln.', ['Korp'], 'Richtig: Korb (verlängern: Körbe)'],
      ['Im Garten stehen zwei Beume.', ['Beume'], 'Richtig: Bäume (ableiten: Baum)'], ['Die Kinder waschen ihre Hende.', ['Hende'], 'Richtig: Hände (ableiten: Hand)'],
      ['Der Bus fehrt nach Linz.', ['fehrt'], 'Richtig: fährt (ableiten: fahren)'], ['Wir trinken aus Glesern.', ['Glesern'], 'Richtig: Gläsern (ableiten: Glas)'],
      ['Die Meuse laufen in ihr Loch.', ['Meuse'], 'Richtig: Mäuse (ableiten: Maus)'], ['Heute ist es wermer als gestern.', ['wermer'], 'Richtig: wärmer (ableiten: warm)'],
    ].map(markiere('Ein Wort ist falsch geschrieben. Tipp es an.')) });

  dazu(K3, 'd3-woerterbauen',
    { id: 'd3-woerterbauen-un', titel: 'Gegenteil mit un-', erzeuge: h => {
      const w = h.waehle(UN_WOERTER), gross = w[0] !== w[0].toLowerCase();
      const r = gross ? 'Un' + w[0].toLowerCase() + w.slice(1) : 'un' + w;
      return { typ: 'eingabe', frage: 'Bilde das Gegenteil mit un-.', vor: `${w} →`, tastatur: 'text', loesung: r,
        hilfe: `${w} → ${r}${gross ? ' (Nomen bleiben groß)' : ''}` };
    } });

  dazu(K3, 'd3-satzglieder',
    { id: 'd3-satzglieder-umstellen', titel: 'Sätze umstellen', aufgaben: [
      ['Wir fahren am Montag nach Graz.', ['Am Montag', 'fahren', 'wir', 'nach Graz.']],
      ['Die Kinder spielen im Garten.', ['Im Garten', 'spielen', 'die Kinder.']],
      ['Lena liest am Abend ein Buch.', ['Am Abend', 'liest', 'Lena', 'ein Buch.']],
      ['Der Hund schläft unter dem Tisch.', ['Unter dem Tisch', 'schläft', 'der Hund.']],
      ['Opa trinkt jeden Morgen Kaffee.', ['Jeden Morgen', 'trinkt', 'Opa', 'Kaffee.']],
      ['Wir essen heute Palatschinken.', ['Heute', 'essen', 'wir', 'Palatschinken.']],
      ['Mia schwimmt im Sommer im See.', ['Im Sommer', 'schwimmt', 'Mia', 'im See.']],
      ['Die Sonne scheint am Nachmittag.', ['Am Nachmittag', 'scheint', 'die Sonne.']],
      ['Tim spielt nach der Schule Fußball.', ['Nach der Schule', 'spielt', 'Tim', 'Fußball.']],
      ['Der Zug fährt um acht Uhr ab.', ['Um acht Uhr', 'fährt', 'der Zug', 'ab.']],
      ['Die Katze sitzt auf dem Dach.', ['Auf dem Dach', 'sitzt', 'die Katze.']],
      ['Zappel hüpft vor Freude.', ['Vor Freude', 'hüpft', 'Zappel.']],
      ['Wir bauen im Winter einen Schneemann.', ['Im Winter', 'bauen', 'wir', 'einen Schneemann.']],
      ['Mama backt am Sonntag einen Kuchen.', ['Am Sonntag', 'backt', 'Mama', 'einen Kuchen.']],
      ['Die Vögel singen im Frühling.', ['Im Frühling', 'singen', 'die Vögel.']],
    ].map(([satz, t]) => ({ typ: 'sortieren', frage: `Stell den Satz um. Beginne mit „${t[0]}“: ${satz}`, elemente: t,
      hilfe: `Umstellprobe: ${t.join(' ')} Die Satzglieder bleiben gleich, das Verb steht an zweiter Stelle.` })) });

  dazu(K3, 'd3-schreibwerkstatt',
    { id: 'd3-schreibwerkstatt-kurz', titel: 'Kurze Texte', aufgaben: [
      frei('Schreib eine Postkarte aus dem Urlaub an deine Klasse.', '🏖️✉️', 15),
      frei('Beschreibe dein Lieblingsspiel. Wie geht es?', '🎲', 15),
      frei('Bildergeschichte: Ein Kind lässt im Herbst einen Drachen steigen. Plötzlich reißt die Schnur. Erzähl!', '🍂💨', 20),
      frei('Schreib einen Entschuldigungsbrief: Du hast den Ball deines Freundes verloren.', '✉️⚽', 15),
      frei('Erzähl eine Geschichte, in der Tropfi und Glutti Freunde werden.', '💧🔥', 20),
      frei('Beschreibe einen Gegenstand, ohne ihn zu nennen. Kann jemand raten, was es ist?', '❓', 15),
      frei('Was würdest du tun, wenn du einen Tag lang unsichtbar wärst?', '✨', 20),
      frei('Erzähl von deinem lustigsten Erlebnis.', '😂', 20),
      frei('Schreib ein Rezept für einen Fantasie-Kuchen. Was kommt hinein?', '🎂', 15),
      frei('Bildergeschichte: Ein Hamster entwischt aus seinem Käfig. Erzähl, wo er überall hinläuft.', '🐹', 20),
      frei('Schreib einen Brief an ein Lernmon. Was möchtest du es fragen?', '✉️👾', 15),
      frei('Beschreibe den Herbst mit allen Sinnen: Was siehst, hörst und riechst du?', '🍂', 15),
      frei('Erzähl, wie du einmal jemandem geholfen hast.', '🤝', 20),
      frei('Stell dir vor, dein Haustier kann sprechen. Was erzählt es dir?', '🐶💬', 20),
      frei('Schreib eine Geschichte mit diesen drei Wörtern: Höhle, Laterne, Geheimnis.', '🔦', 20),
      frei('Wie sieht deine Traumschule aus? Beschreibe sie.', '🏫', 15),
    ] });

  themaVor(K3, 'd3-hoerdiktat', {
    id: 'd3-wortfeld', titel: 'Treffende Wörter', symbol: '🗣️', bereich: 'Sprachbetrachtung',
    uebungen: [
      { id: 'd3-wortfeld-sagen', titel: 'Statt „sagen“', aufgaben: [
        ['„Psst, das Baby schläft“, __ Mama.', ['flüstert', 'brüllt', 'jubelt'], 'flüstert'],
        ['„Hilfe, ich stecke fest!“, __ Tim.', ['schreit', 'flüstert', 'murmelt'], 'schreit'],
        ['„Wie spät ist es?“, __ Lena.', ['fragt', 'antwortet', 'befiehlt'], 'fragt'],
        ['„Es ist drei Uhr“, __ Opa.', ['antwortet', 'fragt', 'jubelt'], 'antwortet'],
        ['„Hurra, wir haben gewonnen!“, __ die Kinder.', ['jubeln', 'flüstern', 'fragen'], 'jubeln'],
        ['„Räum sofort dein Zimmer auf!“, __ Papa.', ['befiehlt', 'fragt', 'kichert'], 'befiehlt'],
        ['„Ich will nicht ins Bett“, __ Zappel.', ['jammert', 'jubelt', 'lobt'], 'jammert'],
        ['„Das hast du toll gemacht!“, __ die Lehrerin.', ['lobt', 'schimpft', 'jammert'], 'lobt'],
        ['„Du hast schon wieder deine Jacke vergessen!“, __ Oma.', ['schimpft', 'lobt', 'jubelt'], 'schimpft'],
        ['„Wo habe ich nur meine Brille?“, __ Opa leise vor sich hin.', ['murmelt', 'brüllt', 'jubelt'], 'murmelt'],
        ['„Komm schnell her!“, __ Ali über den ganzen Hof.', ['ruft', 'flüstert', 'murmelt'], 'ruft'],
        ['„Darf ich mitspielen?“, __ das neue Kind.', ['fragt', 'befiehlt', 'schimpft'], 'fragt'],
        ['„Mir tut der Bauch so weh“, __ Funzel.', ['klagt', 'jubelt', 'lobt'], 'klagt'],
        ['„Ha, ha, ist das lustig!“, __ Bogi.', ['lacht', 'weint', 'schimpft'], 'lacht'],
        ['„Bitte, bitte, darf ich ein Eis haben?“, __ der kleine Bruder.', ['bettelt', 'befiehlt', 'lobt'], 'bettelt'],
        ['„Achtung, der Zug fährt ein!“, __ eine Stimme aus dem Lautsprecher.', ['warnt', 'lobt', 'kichert'], 'warnt'],
      ].map(([s, o, r]) => luecke('Welches Wort passt statt „sagen“ am besten?', s, o, r, `Am besten passt: ${ersetze(s, r)}`)) },
      { id: 'd3-wortfeld-gehen', titel: 'Statt „gehen“', aufgaben: [
        ['Der Dieb __ leise durch das dunkle Haus.', ['schleicht', 'stampft', 'hüpft'], 'schleicht'],
        ['Der Hase __ über die Wiese.', ['hoppelt', 'kriecht', 'stampft'], 'hoppelt'],
        ['Am Wochenende __ wir auf einen Berg.', ['wandern', 'krabbeln', 'hoppeln'], 'wandern'],
        ['Das Baby __ auf allen vieren.', ['krabbelt', 'rennt', 'marschiert'], 'krabbelt'],
        ['Der Bär __ schwer durch den tiefen Schnee.', ['stapft', 'hüpft', 'schleicht'], 'stapft'],
        ['Beim Wettlauf __ die Kinder ins Ziel.', ['rennen', 'schlendern', 'krabbeln'], 'rennen'],
        ['Am Sonntag __ wir gemütlich durch den Park.', ['schlendern', 'rasen', 'hetzen'], 'schlendern'],
        ['Der Frosch __ in den Teich.', ['springt', 'schleicht', 'marschiert'], 'springt'],
        ['Die Musikkapelle __ durch das Dorf.', ['marschiert', 'krabbelt', 'hoppelt'], 'marschiert'],
        ['Der Pinguin __ über das Eis.', ['watschelt', 'hoppelt', 'rast'], 'watschelt'],
        ['Tropfi __ auf dem glatten Eis aus.', ['rutscht', 'marschiert', 'stapft'], 'rutscht'],
        ['Die Raupe __ langsam über den Ast.', ['kriecht', 'rennt', 'hüpft'], 'kriecht'],
        ['Weil er spät dran ist, __ Papa zum Bus.', ['eilt', 'schlendert', 'krabbelt'], 'eilt'],
        ['Zappel __ fröhlich auf einem Bein.', ['hüpft', 'kriecht', 'stapft'], 'hüpft'],
        ['Das Pferd __ über die Koppel.', ['galoppiert', 'krabbelt', 'watschelt'], 'galoppiert'],
        ['Der müde Wanderer __ langsam nach Hause.', ['schlurft', 'rast', 'hüpft'], 'schlurft'],
      ].map(([s, o, r]) => luecke('Welches Wort passt statt „gehen“ am besten?', s, o, r, `Am besten passt: ${ersetze(s, r)}`)) },
    ],
  });

  themaVor(K3, 'd3-hoerdiktat', {
    id: 'd3-ueberarbeiten', titel: 'Texte überarbeiten', symbol: '✏️', bereich: 'Verfassen von Texten',
    uebungen: [
      { id: 'd3-ueberarbeiten-ordnen', titel: 'Geschichte ordnen', aufgaben: GESCHICHTEN.map(t => ({ typ: 'sortieren',
        frage: 'Bring die Geschichte in die richtige Reihenfolge. Tipp die Sätze der Reihe nach an.', elemente: t,
        hilfe: 'Frag dich: Was passiert zuerst? Was danach? Wie endet es?' })) },
      { id: 'd3-ueberarbeiten-fuerwort', titel: 'Nicht immer dasselbe Wort', aufgaben: [
        ['Tim hat einen Hund. __ heißt Struppi.', 'Er', 'der Hund'], ['Mia spielt Geige. __ übt jeden Tag.', 'Sie', 'Mia'],
        ['Das Pferd steht im Stall. __ frisst Heu.', 'Es', 'das Pferd'], ['Die Katze liegt auf dem Sofa. __ schnurrt leise.', 'Sie', 'die Katze'],
        ['Der Bäcker steht früh auf. __ backt Semmeln.', 'Er', 'der Bäcker'], ['Das Baby weint. __ hat Hunger.', 'Es', 'das Baby'],
        ['Oma strickt einen Schal. __ ist sehr geschickt.', 'Sie', 'Oma'], ['Der Ball ist ganz neu. __ ist rot und weiß.', 'Er', 'der Ball'],
        ['Das Fahrrad steht im Hof. __ hat einen Platten.', 'Es', 'das Fahrrad'], ['Die Sonne geht auf. __ scheint ins Zimmer.', 'Sie', 'die Sonne'],
        ['Der Igel sucht Futter. __ findet eine Schnecke.', 'Er', 'der Igel'], ['Lena hat eine neue Jacke. __ ist blau.', 'Sie', 'die Jacke'],
        ['Das Auto ist kaputt. __ muss in die Werkstatt.', 'Es', 'das Auto'], ['Opa liest die Zeitung. __ trägt dabei seine Brille.', 'Er', 'Opa'],
        ['Die Blume braucht Wasser. __ ist schon ganz welk.', 'Sie', 'die Blume'], ['Das Schaf hat ein dickes Fell. __ friert im Winter nicht.', 'Es', 'das Schaf'],
      ].map(([s, r, bezug]) => luecke('Welches Fürwort passt?', s, ['Er', 'Sie', 'Es'], r,
        `${bezug} → ${r.toLowerCase()}. So musst du das Nomen nicht wiederholen.`, { fest: true })) },
    ],
  });

  // ---------------------------------------------------------------------
  // 4. Klasse – neu
  // ---------------------------------------------------------------------
  const MASKULIN = [['Hund', 'Hundes'], ['Lehrer', 'Lehrers'], ['Vogel', 'Vogels'], ['Bruder', 'Bruders'], ['Tisch', 'Tisches'], ['Apfel', 'Apfels'],
    ['Freund', 'Freundes'], ['Baum', 'Baumes'], ['Garten', 'Gartens'], ['Sessel', 'Sessels'], ['Zug', 'Zuges'], ['Ball', 'Balles']];
  const MEHRDEUTIG = [
    ['Bank', 'Wir sitzen im Park auf einer Bank.', 'eine Sitzgelegenheit', 'ein Geldinstitut'],
    ['Bank', 'Papa holt Geld von der Bank.', 'ein Geldinstitut', 'eine Sitzgelegenheit'],
    ['Tor', 'Beim Fußballspiel schießt Ali ein Tor.', 'ein Treffer beim Ballspiel', 'ein großer Eingang'],
    ['Tor', 'Das Tor zum Schlosshof ist offen.', 'ein großer Eingang', 'ein Treffer beim Ballspiel'],
    ['Maus', 'Die Maus frisst ein Stück Käse.', 'ein Tier', 'ein Teil vom Computer'],
    ['Maus', 'Ich klicke mit der Maus auf das Bild.', 'ein Teil vom Computer', 'ein Tier'],
    ['Schloss', 'Der König wohnt in einem Schloss.', 'ein prächtiges Gebäude', 'etwas zum Absperren'],
    ['Schloss', 'Der Schlüssel steckt im Schloss der Tür.', 'etwas zum Absperren', 'ein prächtiges Gebäude'],
    ['Birne', 'Die Birne am Baum ist reif.', 'eine Frucht', 'eine Glühbirne'],
    ['Birne', 'Die Birne in der Lampe ist kaputt.', 'eine Glühbirne', 'eine Frucht'],
    ['Hahn', 'Der Hahn kräht am Morgen.', 'ein Vogel', 'ein Wasserhahn'],
    ['Hahn', 'Dreh den Hahn zu, damit kein Wasser mehr rinnt.', 'ein Wasserhahn', 'ein Vogel'],
    ['Blatt', 'Ich schreibe mit dem Bleistift auf ein Blatt.', 'ein Stück Papier', 'ein Teil einer Pflanze'],
    ['Blatt', 'Im Herbst fällt das Blatt vom Baum.', 'ein Teil einer Pflanze', 'ein Stück Papier'],
    ['Schlange', 'Die Schlange kriecht durch das Gras.', 'ein Tier', 'eine Reihe wartender Menschen'],
    ['Schlange', 'Vor der Kassa steht eine lange Schlange.', 'eine Reihe wartender Menschen', 'ein Tier'],
    ['Ball', 'Wir werfen den Ball ins Netz.', 'ein Spielzeug zum Werfen', 'ein Tanzfest'],
    ['Ball', 'Die Prinzessin tanzt die ganze Nacht auf dem Ball.', 'ein Tanzfest', 'ein Spielzeug zum Werfen'],
  ];
  const ADJ_BILDEN = [
    ['die Sonne', 'sonnig', 'sonnlich', 'sonnisch'], ['der Wind', 'windig', 'windlich', 'windisch'], ['der Freund', 'freundlich', 'freundig', 'freundisch'],
    ['die Gefahr', 'gefährlich', 'gefahrig', 'gefährisch'], ['der Sturm', 'stürmisch', 'sturmig', 'stürmlich'], ['der Schmutz', 'schmutzig', 'schmutzlich', 'schmutzisch'],
    ['die Angst', 'ängstlich', 'angstig', 'ängstisch'], ['die Lust', 'lustig', 'lustlich', 'lustisch'], ['das Glück', 'glücklich', 'glückig', 'glückisch'],
    ['Österreich', 'österreichisch', 'österreichig', 'österreichlich'], ['der Durst', 'durstig', 'durstlich', 'durstisch'], ['die Ruhe', 'ruhig', 'ruhlich', 'ruhisch'],
    ['die Natur', 'natürlich', 'naturig', 'naturisch'], ['der Tag', 'täglich', 'tagig', 'tägisch'], ['der Mut', 'mutig', 'mutlich', 'mutisch'],
    ['das Salz', 'salzig', 'salzlich', 'salzisch'], ['das Gift', 'giftig', 'giftlich', 'giftisch'],
  ];

  dazu(K4, 'd4-faelle',
    { id: 'd4-faelle-sortieren', titel: 'Fälle sortieren', erzeuge: h => {
      const e = h.einige(MASKULIN, 2).flatMap(([n, g]) => {
        const f = Math.random() < 0.5 ? ['der', 'des', 'dem', 'den'] : ['ein', 'eines', 'einem', 'einen'];
        return [[`${f[0]} ${n}`, FAELLE[0]], [`${f[1]} ${g}`, FAELLE[1]], [`${f[2]} ${n}`, FAELLE[2]], [`${f[3]} ${n}`, FAELLE[3]]];
      });
      return { typ: 'zuordnen', frage: 'In welchem Fall steht das?', gruppen: FAELLE, elemente: h.mischen(e),
        hilfe: 'Männliche Nomen: der/ein (1. Fall), des/eines …s (2. Fall), dem/einem (3. Fall), den/einen (4. Fall).' };
    } });

  dazu(K4, 'd4-zeitformen',
    { id: 'd4-zeitformen-text', titel: 'Gestern, heute, morgen', aufgaben: [
      ['Gestern __ es den ganzen Tag.', ['regnete', 'regnet', 'wird regnen'], 'regnete'],
      ['Jetzt __ die Sonne.', ['scheint', 'schien', 'hat geschienen'], 'scheint'],
      ['Letzten Sommer __ wir nach Kärnten.', ['fuhren', 'fahren', 'werden fahren'], 'fuhren'],
      ['Nächste Woche __ ich meine Oma besuchen.', ['werde', 'wurde', 'habe'], 'werde'],
      ['Vor zwei Jahren __ Tim noch klein.', ['war', 'ist', 'wird'], 'war'],
      ['Im nächsten Jahr __ wir in eine neue Schule gehen.', ['werden', 'wurden', 'sind'], 'werden'],
      ['Heute __ Lena Geburtstag.', ['hat', 'hatte', 'wird haben'], 'hat'],
      ['Gestern Abend __ ich ein spannendes Buch gelesen.', ['habe', 'werde', 'bin'], 'habe'],
      ['Morgen __ es bestimmt schneien.', ['wird', 'wurde', 'hat'], 'wird'],
      ['Früher __ Opa jeden Tag mit dem Rad zur Arbeit.', ['fuhr', 'fährt', 'wird fahren'], 'fuhr'],
      ['Letzte Nacht __ der Hund laut gebellt.', ['hat', 'wird', 'ist'], 'hat'],
      ['Schau, gerade jetzt __ der Bus um die Ecke!', ['biegt', 'bog', 'wird biegen'], 'biegt'],
      ['Am Montag sind wir in den Tiergarten __.', ['gegangen', 'gehen', 'gingen'], 'gegangen'],
      ['In den nächsten Ferien __ wir ans Meer fahren.', ['werden', 'wurden', 'haben'], 'werden'],
      ['Vor hundert Jahren __ es noch keine Handys.', ['gab', 'gibt', 'wird geben'], 'gab'],
      ['Seit gestern __ Ali eine neue Brille.', ['hat', 'hatte', 'wird haben'], 'hat'],
    ].map(([s, o, r]) => luecke('Welche Form passt? Achte auf die Zeitangabe.', s, o, r, `Richtig: ${ersetze(s, r)}`)) });

  dazu(K4, 'd4-rede',
    { id: 'd4-rede-satzzeichen', titel: 'Satzzeichen einsetzen', aufgaben: [
      ['Mia sagt__ „Ich komme gleich.“', [':', ',', '.'], ':'], ['„Ich komme gleich“__ sagt Mia.', [',', '.', ':'], ','],
      ['„Wo ist mein Heft__“, fragt Tim.', ['?', '.', '!'], '?'], ['Oma ruft__ „Das Essen ist fertig!“', [':', ',', '?'], ':'],
      ['„Hurra, Schnee__“, jubelt Ali.', ['!', '.', '?'], '!'], ['„Das Buch ist spannend“__ meint Lena.', [',', '.', '!'], ','],
      ['Der Lehrer fragt__ „Wer kennt die Antwort?“', [':', ',', '.'], ':'], ['„Kommst du mit zum Spielplatz__“, fragt Jonas.', ['?', '!', '.'], '?'],
      ['Glimmi flüstert__ „Ich habe Angst im Dunkeln.“', [':', ',', '?'], ':'], ['„Ich habe heute keine Zeit“__ sagt Emma.', [',', ':', '.'], ','],
      ['„Vorsicht, heiß__“, warnt Papa.', ['!', '?', ','], '!'], ['„Wie spät ist es__“, fragt Opa.', ['?', '.', '!'], '?'],
      ['Mama sagt__ „Vergiss deine Jause nicht.“', [':', ',', '!'], ':'], ['„Morgen gehen wir schwimmen“__ verspricht Papa.', [',', '.', ':'], ','],
      ['„Wir haben gewonnen__“, schreien die Kinder.', ['!', '?', '.'], '!'], ['Bogi fragt__ „Darf ich mitspielen?“', [':', ',', '.'], ':'],
    ].map(([s, o, r]) => luecke('Welches Satzzeichen fehlt?', s, o, r,
      'Begleitsatz vorne: Doppelpunkt. Begleitsatz hinten: Beistrich nach dem Anführungszeichen. Frage- und Rufzeichen bleiben in der Rede.', { fest: true })) });

  dazu(K4, 'd4-dass',
    { id: 'd4-dass-wo', titel: 'Wo fehlt der Beistrich?', aufgaben: [
      ['Ich weiß dass du recht hast.', ['weiß']], ['Wir bleiben im Haus weil es stürmt.', ['Haus']], ['Lena hofft dass sie gewinnt.', ['hofft']],
      ['Ich kaufe Brot Butter und Käse.', ['Brot']], ['Tim lacht weil der Witz lustig ist.', ['lacht']], ['Es freut mich dass du da bist.', ['mich']],
      ['Weil es regnet nehmen wir den Schirm mit.', ['regnet']], ['Im Zoo sehen wir Affen Löwen und Zebras.', ['Affen']],
      ['Mama sagt dass wir leise sein sollen.', ['sagt']], ['Wir gehen nicht hinaus weil es zu kalt ist.', ['hinaus']],
      ['Glutti glaubt dass der Winter bald vorbei ist.', ['glaubt']], ['Dass du kommst freut mich sehr.', ['kommst']],
      ['Ich mag Rot Blau und Grün.', ['Rot']], ['Papa ist froh weil alle gesund sind.', ['froh']],
      ['Wir wissen dass die Probe schwer ist.', ['wissen']], ['Die Kinder jubeln weil die Ferien beginnen.', ['jubeln']],
    ].map(markiere('Ein Beistrich fehlt. Tipp das Wort an, nach dem er stehen muss.',
      'Vor „dass“ und „weil“ steht ein Beistrich, ebenso nach einem ganzen Nebensatz am Anfang. In Aufzählungen trennt er die Wörter, aber nicht vor „und“.')) });

  dazu(K4, 'd4-wortarten',
    { id: 'd4-wortarten-bindewort', titel: 'Das passende Bindewort', aufgaben: [
      ['Ich bleibe zu Hause, __ ich krank bin.', ['weil', 'aber', 'oder'], 'weil'], ['Möchtest du Tee __ Kakao?', ['oder', 'weil', 'dass'], 'oder'],
      ['Es regnet, __ wir gehen trotzdem hinaus.', ['aber', 'weil', 'dass'], 'aber'], ['Ich hoffe, __ du morgen kommst.', ['dass', 'oder', 'aber'], 'dass'],
      ['Tim spielt Fußball __ Lena fährt Rad.', ['und', 'weil', 'dass'], 'und'], ['Wir gehen schwimmen, __ es heiß ist.', ['weil', 'oder', 'aber'], 'weil'],
      ['Ich wollte kommen, __ ich hatte keine Zeit.', ['aber', 'dass', 'weil'], 'aber'], ['Ziehst du die rote __ die blaue Jacke an?', ['oder', 'dass', 'weil'], 'oder'],
      ['Mama freut sich, __ ich ihr helfe.', ['dass', 'oder', 'aber'], 'dass'], ['Ich ziehe eine Mütze an, __ es kalt ist.', ['weil', 'aber', 'oder'], 'weil'],
      ['Bogi ist klein, __ sehr stark.', ['aber', 'weil', 'dass'], 'aber'], ['Wir essen Suppe __ danach Kaiserschmarren.', ['und', 'weil', 'dass'], 'und'],
      ['Der Hund bellt, __ er den Briefträger sieht.', ['weil', 'oder', 'aber'], 'weil'], ['Weißt du, __ heute Mittwoch ist?', ['dass', 'oder', 'aber'], 'dass'],
      ['Spielen wir draußen __ drinnen?', ['oder', 'dass', 'weil'], 'oder'], ['Funzel leuchtet nicht mehr, __ die Batterie leer ist.', ['weil', 'aber', 'oder'], 'weil'],
    ].map(([s, o, r]) => luecke('Welches Bindewort passt?', s, o, r,
      `Richtig: ${ersetze(s, r)} – „und“ verbindet, „oder“ lässt wählen, „aber“ zeigt einen Gegensatz, „weil“ nennt einen Grund.`)) });

  dazu(K4, 'd4-wortschatz',
    { id: 'd4-wortschatz-mehrdeutig', titel: 'Ein Wort – zwei Bedeutungen', aufgaben: MEHRDEUTIG.map(([w, s, r, f]) =>
      wahl(`Was bedeutet „${w}“ in diesem Satz? ${s}`, [r, f], r, `„${w}“ hat zwei Bedeutungen. Hier ist ${r} gemeint.`)) });

  dazu(K4, 'd4-rechtschreiben',
    { id: 'd4-rechtschreiben-nomen', titel: 'Aus Verben werden Nomen', aufgaben: [
      ['Beim schwimmen trage ich eine Badehaube.', ['schwimmen']], ['Das lesen macht mir viel Spaß.', ['lesen']],
      ['Zum malen brauchst du Farben.', ['malen']], ['Beim laufen wird mir warm.', ['laufen']], ['Das singen im Chor gefällt mir.', ['singen']],
      ['Nach dem essen putzen wir die Zähne.', ['essen']], ['Beim rechnen hilft mir meine Schwester.', ['rechnen']],
      ['Das warten auf den Bus ist langweilig.', ['warten']], ['Zum schreiben nehme ich einen Füller.', ['schreiben']],
      ['Beim spielen vergisst Zappel die Zeit.', ['spielen']], ['Das lachen der Kinder hört man im ganzen Haus.', ['lachen']],
      ['Vor dem schlafen lese ich noch ein bisschen.', ['schlafen']], ['Zum radfahren brauchst du einen Helm.', ['radfahren']],
      ['Das bellen des Hundes weckt mich auf.', ['bellen']], ['Beim kochen hilft Glutti gern mit.', ['kochen']],
    ].map(markiere('Ein Verb ist hier zum Nomen geworden. Tipp das Wort an, das man großschreiben muss.',
      'Steht „das“, „beim“, „zum“ oder „vor dem“ davor, wird das Verb zum Nomen und großgeschrieben: das Lesen, beim Schwimmen.')) });

  dazu(K4, 'd4-hoerdiktat',
    { id: 'd4-hoerdiktat-merk', titel: 'Merkwörter', erzeuge: h => {
      const w = h.waehle(['Vater', 'vielleicht', 'Vogel', 'voll', 'vorbei', 'Vorsicht', 'Vulkan', 'Fahrrad', 'Ferien', 'Familie', 'ziemlich',
        'Maschine', 'Stiefel', 'Fahrzeug', 'Höhle', 'Mehl', 'Uhr', 'ihm', 'Saal', 'Haar', 'Zoo', 'Moos', 'Klee', 'fühlen', 'Zahl', 'wählen',
        'Ruhe', 'Krähe', 'Verkehr', 'Fehler']);
      return { typ: 'eingabe', frage: 'Hör gut zu und schreib das Merkwort.', sprich: w, bild: '🎧', tastatur: 'text', loesung: w,
        hilfe: `So schreibt man es: ${w}. Merkwörter muss man sich einprägen – schreib es dreimal ins Heft!` };
    } });

  dazu(K4, 'd4-schreibwerkstatt',
    { id: 'd4-schreibwerkstatt-ideen', titel: 'Schreibideen', aufgaben: [
      frei('Erfinde ein Märchen mit einem Zauberer, einem Lernmon und einem verlorenen Schatz.', '✨🗝️', 40),
      frei('Bericht: Schreib über ein Fußballspiel, das du gesehen oder gespielt hast.', '⚽', 30),
      frei('Beschreibe eine Person aus deiner Familie, ohne ihren Namen zu verraten.', '🏠', 30),
      frei('Leserbrief: Warum sollte es in der Schule mehr Bewegung geben? Begründe deine Meinung.', '🏃', 30),
      frei('Erzähl eine Geschichte aus der Sicht eines Fahrrads, das jeden Tag zur Schule fährt.', '🚲', 35),
      frei('Vorgangsbeschreibung: Wie pflanzt man eine Blume ein? Beschreibe die Schritte der Reihe nach.', '🌷', 30),
      frei('Stell dir vor, es ist das Jahr 2100. Wie sieht ein Schultag aus?', '🚀', 35),
      frei('Fantasiegeschichte: Eines Morgens kannst du mit Tieren sprechen …', '🐾', 40),
      frei('Erzähl von einem Tag, an dem alles schiefging – und wie er doch noch gut endete.', '🌈', 40),
      frei('Schreib einen Brief an die Bürgermeisterin oder den Bürgermeister: Was soll in deinem Ort besser werden?', '✉️', 35),
      frei('Beschreibe dein Bundesland: Was gibt es dort Besonderes zu sehen?', '🏔️', 30),
      frei('Erkläre einem jüngeren Kind, wie man Müll richtig trennt.', '♻️', 30),
      frei('Schreib die Geschichte weiter: „Als wir in die Höhle kamen, hörten wir ein seltsames Geräusch …“', '🔦', 40),
      frei('Was wäre, wenn es eine Woche lang keinen Strom gäbe? Schreib deine Gedanken auf.', '💡', 30),
      frei('Beschreibe ein Lernmon so genau, dass man es nach deinem Text zeichnen könnte.', '👾', 30),
      frei('Schreib ein Elfchen über den Winter (Zeile 1: ein Wort, 2: zwei, 3: drei, 4: vier, 5: ein Wort).', '❄️', 11),
    ] });

  themaVor(K4, 'd4-hoerdiktat', {
    id: 'd4-adjektive', titel: 'Adjektive für Profis', symbol: '🌟', bereich: 'Sprachbetrachtung',
    uebungen: [
      { id: 'd4-adjektive-bilden', titel: '-ig, -lich oder -isch?', aufgaben: ADJ_BILDEN.map(([n, r, f1, f2]) =>
        wahl(`Bilde ein Adjektiv: ${n} → ?`, [r, f1, f2], r, `Richtig: ${n} → ${r}. Adjektive schreibt man klein.`)) },
      { id: 'd4-adjektive-vergleich', titel: 'als oder wie?', aufgaben: [
        ['Der Elefant ist größer __ die Maus.', 'als'], ['Lena ist so groß __ ihr Bruder.', 'wie'], ['Heute ist es kälter __ gestern.', 'als'],
        ['Der Tee ist so heiß __ die Suppe.', 'wie'], ['Ein Gepard läuft schneller __ ein Pferd.', 'als'], ['Mein Rad ist genauso neu __ deines.', 'wie'],
        ['Tim rechnet besser __ ich.', 'als'], ['Glutti ist so warm __ ein Ofen.', 'wie'], ['Der Großglockner ist höher __ der Schneeberg.', 'als'],
        ['Die Katze ist nicht so schnell __ der Hund.', 'wie'], ['Wien ist größer __ Graz.', 'als'], ['Dieser Witz ist lustiger __ der letzte.', 'als'],
        ['Ali ist gleich alt __ Mia.', 'wie'], ['Das Buch ist spannender __ der Film.', 'als'], ['Moosi ist so grün __ eine Wiese.', 'wie'],
        ['Der Winter ist bei uns kälter __ der Sommer.', 'als'],
      ].map(([s, r]) => luecke('als oder wie?', s, ['als', 'wie'], r,
        'Gleich (so … wie, genauso … wie): wie. Ungleich (größer, schneller, besser): als.', { fest: true })) },
    ],
  });

  // =====================================================================
  // ERWEITERUNG 2 (19. November 2026): Themen laut ANTON-Vergleich.
  // Nur die Themen sind übernommen, alle Sätze und Aufgaben sind eigene.
  // Neue Themen kommen vor das Hördiktat (Buchstaben-Gruppen nach den Anlauten).
  // =====================================================================
  {
    // ---------- Helfer ----------
    // Blitzlesen: gruppen = Listen ähnlich aussehender Wörter; eines blitzt auf, die anderen sind Ablenker.
    function blitzUebung(id, titel, gruppen, zeit, frage) {
      return { id, titel, erzeuge: h => {
        const g = h.waehle(gruppen), w = h.waehle(g);
        return { typ: 'wahl', frage: frage || 'Welches Wort hast du gesehen?', blitz: w, zeit,
          optionen: [w].concat(h.einige(g.filter(x => x !== w), Math.min(3, g.length - 1))), richtig: w,
          hilfe: `Aufgeblitzt ist: ${w}. Schau genau auf den Anfang und das Ende!` };
      } };
    }
    // Laute, die man leicht verwechselt (werden nie gemeinsam als Antwort angeboten)
    const KLANG_AEHNLICH = [['b', 'p'], ['d', 't'], ['g', 'k'], ['f', 'v'], ['eu', 'äu'], ['sch', 'ch']];
    const aehnlich = (a, b) => { a = a.toLowerCase(); b = b.toLowerCase(); return KLANG_AEHNLICH.some(([x, y]) => (x === a && y === b) || (x === b && y === a)); };
    const partner = l => KLANG_AEHNLICH.filter(p => p.includes(l.toLowerCase())).map(p => (p[0] === l.toLowerCase() ? p[1] : p[0]));
    const enthaelt = (wort, laut) => { const w = wort.toLowerCase(), l = laut.toLowerCase(); return l === 'ch' ? /(^|[^s])ch/.test(w) : w.includes(l); };
    const faengtAn = (wort, laut) => wort.toLowerCase().startsWith(laut.toLowerCase());
    const wieLaut = (vorbild, x) => (vorbild[0] !== vorbild[0].toLowerCase() ? x[0].toUpperCase() + x.slice(1).toLowerCase() : x.toLowerCase());

    // Buchstaben-Gruppe: [Bild, Wort mit Silbenstrichen, Laut so wie er im Wort steht (Standard: erster Buchstabe)]
    function lautGruppe(laute, liste) {
      return { laute, woerter: liste.map(([bild, s, laut]) => {
        const wort = s.replace(/-/g, '');
        return { bild, s, wort, laut: laut || wort[0], silben: s.split('-') };
      }) };
    }
    function lautAufgabe(h, g) {
      const w = h.waehle(g.woerter), anfang = w.wort.startsWith(w.laut);
      const anzeige = g.laute.find(l => l.toLowerCase() === w.laut.toLowerCase()) || w.laut;
      const andereLaute = extra => g.laute.filter(l => l.toLowerCase() !== w.laut.toLowerCase() && !aehnlich(l, w.laut) && (!extra || extra(l)));
      const lueckeAufgabe = () => {
        const i = w.wort.indexOf(w.laut);
        return { typ: 'luecke', frage: 'Was fehlt?', bild: w.bild, satz: w.wort.slice(0, i) + '__' + w.wort.slice(i + w.laut.length),
          optionen: [w.laut].concat(h.einige(andereLaute(), 2).map(l => wieLaut(w.laut, l))), richtig: w.laut, hilfe: `Das Wort heißt ${w.wort}.` };
      };
      const arten = ['luecke', 'luecke', 'finden', 'bild', 'memory'];
      if (anfang) arten.push('anlaut', 'anlaut');
      if (w.silben.length >= 2) arten.push('silben');
      if (w.silben.length >= 3 && new Set(w.silben.map(x => x.toLowerCase())).size === w.silben.length) arten.push('bauen');
      if (anzeige.length <= 3) arten.push('spuren');
      const art = h.waehle(arten);
      if (art === 'anlaut') {
        return { typ: 'wahl', frage: 'Womit beginnt das Wort?', bild: w.bild, richtig: w.laut, hilfe: `${w.wort} beginnt mit ${w.laut}.`,
          optionen: [w.laut].concat(h.einige(andereLaute(l => !faengtAn(w.wort, l)), 3).map(l => wieLaut(w.laut, l))) };
      }
      if (art === 'bild') {
        const p = partner(w.laut);
        const passt = x => (anfang ? faengtAn(x.wort, w.laut) || p.some(q => faengtAn(x.wort, q)) : enthaelt(x.wort, w.laut) || p.some(q => enthaelt(x.wort, q)));
        const falsch = verschiedene(h, g.woerter.filter(x => !passt(x) && !x.bild.includes(w.bild) && !w.bild.includes(x.bild)), 3, x => x.bild);
        if (falsch.length >= 2) {
          return { typ: 'wahl', frage: anfang ? `Was beginnt mit ${w.laut}?` : `In welchem Wort hörst du „${w.laut}“?`,
            optionen: [w.bild].concat(falsch.map(x => x.bild)), richtig: w.bild,
            hilfe: anfang ? `${w.wort} beginnt mit ${w.laut}.` : `In ${w.wort} hörst du ${w.laut}.` };
        }
        return lueckeAufgabe();
      }
      if (art === 'finden') {
        const klein = Math.random() < 0.5, form = l => (klein ? l.toLowerCase() : l);
        const ziel = form(anzeige), rest = g.laute.map(form).filter(l => l !== ziel), n = h.zz(4, 6);
        const raster = h.mischen(Array.from({ length: 16 }, (_, k) => (k < n ? ziel : h.waehle(rest))));
        return { typ: 'finden', frage: `Finde alle „${ziel}“!`, vorlesen: 'Finde alle Felder, auf denen dasselbe steht wie oben.', raster, ziel, spalten: 4 };
      }
      if (art === 'silben') {
        const n = w.silben.length;
        return { typ: 'wahl', frage: `Klatsch mit! Wie viele Silben hat ${w.wort}?`, bild: w.bild, optionen: ['1', '2', '3', '4'], richtig: String(n), fest: true,
          hilfe: `Klatsch: ${w.silben.join(' – ')}. Das sind ${n} Silben.` };
      }
      if (art === 'bauen') {
        return { typ: 'sortieren', frage: 'Bau das Wort! Tipp die Silben der Reihe nach an.', bild: w.bild, elemente: w.silben, hilfe: `Das Wort heißt ${w.wort}: ${w.silben.join(' – ')}.` };
      }
      if (art === 'memory') {
        const hat = (x, l) => (x.wort.startsWith(x.laut) ? faengtAn(x.wort, l) : enthaelt(x.wort, l));
        for (let v = 0; v < 12; v++) {
          const ws = verschiedene(h, g.woerter, 4, x => x.laut.toLowerCase());
          const eindeutig = ws.every(x => ws.every(y => y === x || !hat(x, y.laut)));
          if (ws.length >= 3 && eindeutig) {
            const alleAnfang = ws.every(x => x.wort.startsWith(x.laut));
            return { typ: 'memory', frage: alleAnfang ? 'Finde zu jedem Bild den Anfangsbuchstaben!' : 'Welcher Laut steckt im Wort? Finde die Paare!',
              paare: ws.map(x => [x.bild, g.laute.find(l => l.toLowerCase() === x.laut.toLowerCase())]),
              hilfe: 'Sprich das Wort langsam und hör genau hin.' };
          }
        }
        return lueckeAufgabe();
      }
      if (art === 'spuren') return { typ: 'spuren', frage: `Spur nach: ${anzeige}`, zeichen: anzeige };
      return lueckeAufgabe();
    }

    // -------------------------------------------------------------------
    // 1. KLASSE
    // -------------------------------------------------------------------
    const GRUPPE_1 = lautGruppe(['M', 'L', 'O', 'A', 'I', 'E'], [
      ['🐭', 'Maus'], ['🌙', 'Mond'], ['🍈', 'Me-lo-ne'], ['🔪', 'Mes-ser'], ['🥛', 'Milch'],
      ['🦁', 'Lö-we'], ['🦙', 'La-ma'], ['🔍', 'Lu-pe'], ['🚂', 'Lok'], ['🍭', 'Lol-li'], ['🪜', 'Lei-ter'],
      ['👵', 'O-ma'], ['👴', 'O-pa'], ['👂', 'Ohr'], ['🦦', 'Ot-ter'],
      ['🍎', 'Ap-fel'], ['🐒', 'Af-fe'], ['🐜', 'A-mei-se'], ['🍍', 'A-na-nas'], ['⚓', 'An-ker'],
      ['🦔', 'I-gel'], ['🏝️', 'In-sel'],
      ['🦆', 'En-te'], ['🐘', 'E-le-fant'], ['🍓', 'Erd-bee-re'],
    ]);
    const GRUPPE_2 = lautGruppe(['S', 'R', 'N', 'T', 'U', 'H'], [
      ['☀️', 'Son-ne'], ['🧦', 'So-cke'], ['🧼', 'Sei-fe'], ['🥗', 'Sa-lat'],
      ['🚀', 'Ra-ke-te'], ['💍', 'Ring'], ['🌹', 'Ro-se'], ['🤖', 'Ro-bo-ter'], ['🎒', 'Ruck-sack'],
      ['👃', 'Na-se'], ['🦏', 'Nas-horn'], ['🍜', 'Nu-deln'],
      ['🐯', 'Ti-ger'], ['🥁', 'Trom-mel'], ['🚪', 'Tür'], ['🌷', 'Tul-pe'], ['☕', 'Tas-se'],
      ['⌚', 'Uhr'], ['🛸', 'U-fo'],
      ['🐶', 'Hund'], ['🏠', 'Haus'], ['🎩', 'Hut'], ['🔨', 'Ham-mer'], ['❤️', 'Herz'],
    ]);
    const GRUPPE_3 = lautGruppe(['F', 'W', 'D', 'B', 'K', 'P', 'G'], [
      ['🐟', 'Fisch'], ['🦊', 'Fuchs'], ['🐸', 'Frosch'], ['🔥', 'Feu-er'], ['🚩', 'Fah-ne'],
      ['🐳', 'Wal'], ['☁️', 'Wol-ke'], ['🐺', 'Wolf'], ['🧶', 'Wol-le'],
      ['🐬', 'Del-fin'], ['🐉', 'Dra-che'], ['🦖', 'Di-no'], ['🥫', 'Do-se'],
      ['🍌', 'Ba-na-ne'], ['🐻', 'Bär'], ['🌳', 'Baum'], ['🐝', 'Bie-ne'], ['🚌', 'Bus'], ['⚽', 'Ball'],
      ['🐱', 'Kat-ze'], ['🐄', 'Kuh'], ['👑', 'Kro-ne'], ['🌵', 'Kak-tus'], ['🧀', 'Kä-se'], ['🕯️', 'Ker-ze'],
      ['🐧', 'Pin-gu-in'], ['🍕', 'Piz-za'], ['🐼', 'Pan-da'], ['🦜', 'Pa-pa-gei'], ['🍄', 'Pilz'],
      ['🎸', 'Gi-tar-re'], ['🥒', 'Gur-ke'], ['🦒', 'Gi-raf-fe'], ['🔔', 'Glo-cke'], ['👻', 'Ge-spenst'], ['🎁', 'Ge-schenk'],
    ]);
    const GRUPPE_4 = lautGruppe(['Z', 'J', 'V', 'X', 'Y', 'C'], [
      ['🦓', 'Ze-bra'], ['🍋', 'Zi-tro-ne'], ['🦷', 'Zahn'], ['⛺', 'Zelt'], ['🐐', 'Zie-ge'], ['🧅', 'Zwie-bel'],
      ['🧥', 'Ja-cke'], ['🃏', 'Jo-ker'],
      ['🐦', 'Vo-gel'], ['🌋', 'Vul-kan'],
      ['🚕', 'Ta-xi', 'x'], ['🧙‍♀️', 'He-xe', 'x'],
      ['🧘', 'Yo-ga'],
      ['🤡', 'Clown'], ['💻', 'Com-pu-ter'],
    ]);
    const GRUPPE_5 = lautGruppe(['St', 'Sp', 'Pf'], [
      ['⭐', 'Stern', 'St'], ['👢', 'Stie-fel', 'St'], ['🪨', 'Stein', 'St'], ['🔌', 'Ste-cker', 'St'],
      ['🕷️', 'Spin-ne', 'Sp'], ['🪞', 'Spie-gel', 'Sp'], ['🍝', 'Spa-ghet-ti', 'Sp'], ['🕸️', 'Spin-nen-netz', 'Sp'],
      ['🐴', 'Pferd', 'Pf'], ['🍑', 'Pfir-sich', 'Pf'], ['🦚', 'Pfau', 'Pf'], ['🍎', 'Ap-fel', 'pf'],
    ]);
    const GRUPPE_7 = lautGruppe(['Ä', 'Ö', 'Ü', 'Äu', 'Eu', 'Au', 'Ei', 'Sch', 'Ch'], [
      ['🧀', 'Kä-se', 'ä'], ['🐻', 'Bär', 'ä'], ['🪚', 'Sä-ge', 'ä'], ['🐞', 'Kä-fer', 'ä'],
      ['🦁', 'Lö-we', 'ö'], ['🥄', 'Löf-fel', 'ö'], ['🐢', 'Schild-krö-te', 'ö'],
      ['🚪', 'Tür', 'ü'], ['📚', 'Bü-cher', 'ü'], ['🔑', 'Schlüs-sel', 'ü'], ['🌉', 'Brü-cke', 'ü'],
      ['🌳🌳', 'Bäu-me', 'äu'], ['🐭🐭', 'Mäu-se', 'äu'], ['🏠🏠', 'Häu-ser', 'äu'],
      ['🦉', 'Eu-le', 'Eu'], ['🔥', 'Feu-er', 'eu'], ['💶', 'Eu-ro', 'Eu'],
      ['🚗', 'Au-to', 'Au'], ['👁️', 'Au-ge', 'Au'], ['🐭', 'Maus', 'au'], ['🐛', 'Rau-pe', 'au'], ['🌳', 'Baum', 'au'],
      ['🥚', 'Ei', 'Ei'], ['🍦', 'Eis', 'Ei'], ['🧼', 'Sei-fe', 'ei'], ['🦄', 'Ein-horn', 'Ei'],
      ['🐑', 'Schaf', 'Sch'], ['✂️', 'Sche-re', 'Sch'], ['🐌', 'Schne-cke', 'Sch'], ['🐟', 'Fisch', 'sch'], ['👞', 'Schuh', 'Sch'], ['🏫', 'Schu-le', 'Sch'],
      ['📖', 'Buch', 'ch'], ['🐉', 'Dra-che', 'ch'], ['🥛', 'Milch', 'ch'], ['💡', 'Licht', 'ch'],
    ]);

    // Artikel mit Bild
    const ARTIKEL_BILD = [
      ['🐭', 'die', 'Maus'], ['🏠', 'das', 'Haus'], ['🌳', 'der', 'Baum'], ['🐶', 'der', 'Hund'], ['🐱', 'die', 'Katze'], ['🚗', 'das', 'Auto'],
      ['🌙', 'der', 'Mond'], ['☀️', 'die', 'Sonne'], ['🥚', 'das', 'Ei'], ['🍎', 'der', 'Apfel'], ['🍌', 'die', 'Banane'], ['📖', 'das', 'Buch'],
      ['⚽', 'der', 'Ball'], ['🦆', 'die', 'Ente'], ['🛏️', 'das', 'Bett'], ['🐟', 'der', 'Fisch'], ['🐝', 'die', 'Biene'], ['🐑', 'das', 'Schaf'],
      ['🦔', 'der', 'Igel'], ['🦉', 'die', 'Eule'], ['🐴', 'das', 'Pferd'], ['🐻', 'der', 'Bär'], ['🚪', 'die', 'Tür'], ['🍦', 'das', 'Eis'],
      ['🐸', 'der', 'Frosch'], ['🦷', 'der', 'Zahn'], ['⭐', 'der', 'Stern'], ['🌹', 'die', 'Rose'], ['🔔', 'die', 'Glocke'], ['🧀', 'der', 'Käse'],
      ['❤️', 'das', 'Herz'], ['👃', 'die', 'Nase'], ['👂', 'das', 'Ohr'], ['🐄', 'die', 'Kuh'], ['🎁', 'das', 'Geschenk'], ['🐷', 'das', 'Schwein'],
      ['🦊', 'der', 'Fuchs'], ['🍐', 'die', 'Birne'], ['⌚', 'die', 'Uhr'], ['🐘', 'der', 'Elefant'],
    ];

    themaVor(K1, 'd1-laute', {
      id: 'd1-abcgruppen', titel: 'Buchstaben-Gruppen', symbol: '🅰️', bereich: '(Zu-)Hören und Sprechen',
      uebungen: [
        { id: 'd1-abcgruppen-mloaie', titel: 'M, L, O, A, I, E', erzeuge: h => lautAufgabe(h, GRUPPE_1) },
        { id: 'd1-abcgruppen-srntuh', titel: 'S, R, N, T, U, H', erzeuge: h => lautAufgabe(h, GRUPPE_2) },
        { id: 'd1-abcgruppen-fwdbkpg', titel: 'F, W, D, B, K, P, G', erzeuge: h => lautAufgabe(h, GRUPPE_3) },
        { id: 'd1-abcgruppen-zjvxyc', titel: 'Z, J, V, X, Y, C', erzeuge: h => lautAufgabe(h, GRUPPE_4) },
      ],
    });

    themaVor(K1, 'd1-laute', {
      id: 'd1-lautgruppen', titel: 'St, Sp, Pf, Qu und Co.', symbol: '🔡', bereich: '(Zu-)Hören und Sprechen',
      uebungen: [
        { id: 'd1-lautgruppen-stsppf', titel: 'St, Sp, Pf', erzeuge: h => lautAufgabe(h, GRUPPE_5) },
        { id: 'd1-lautgruppen-qungnk', titel: 'Qu, ng, nk, ck, ß', aufgaben: [
          luecke('Was fehlt?', 'Die __alle schwimmt im Meer.', ['Qu', 'Kw'], 'Qu', 'Man hört kw, man schreibt Qu: die Qualle.', { fest: true }),
          luecke('Was fehlt?', 'Der Frosch __akt im Teich.', ['qu', 'kw'], 'qu', 'Man hört kw, man schreibt qu: Der Frosch quakt.', { bild: '🐸', fest: true }),
          luecke('Was fehlt?', 'Aus der __elle kommt frisches Wasser.', ['Qu', 'Kw'], 'Qu', 'Man hört kw, man schreibt Qu: die Quelle.', { fest: true }),
          luecke('Was fehlt?', 'Die alte Tür __ietscht.', ['qu', 'kw'], 'qu', 'Man hört kw, man schreibt qu: Die Tür quietscht.', { bild: '🚪', fest: true }),
          luecke('Was fehlt?', 'Die Schla__e zischt.', ['ng', 'nk', 'ck'], 'ng', 'Richtig: die Schlange.', { bild: '🐍' }),
          luecke('Was fehlt?', 'Der Ri__ ist aus Gold.', ['ng', 'nk', 'ck'], 'ng', 'Richtig: der Ring.', { bild: '💍' }),
          luecke('Was fehlt?', 'Wir si__en ein Lied.', ['ng', 'nk', 'ck'], 'ng', 'Richtig: Wir singen ein Lied.', { bild: '🎵' }),
          luecke('Was fehlt?', 'Die Zu__e ist rot.', ['ng', 'nk', 'ck'], 'ng', 'Richtig: die Zunge.', { bild: '👅' }),
          luecke('Was fehlt?', 'Die Ba__ steht im Park.', ['nk', 'ng', 'ck'], 'nk', 'Richtig: die Bank.'),
          luecke('Was fehlt?', 'Ich tri__e Saft.', ['nk', 'ng', 'ck'], 'nk', 'Richtig: Ich trinke Saft.', { bild: '🧃' }),
          luecke('Was fehlt?', 'In der Nacht ist es du__el.', ['nk', 'ng', 'ck'], 'nk', 'Richtig: dunkel.', { bild: '🌙' }),
          luecke('Was fehlt?', 'Wir sagen bitte und da__e.', ['nk', 'ng', 'ck'], 'nk', 'Richtig: danke.'),
          luecke('Was fehlt?', 'Die So__e ist warm.', ['ck', 'k'], 'ck', 'Nach einem kurzen o: ck. Richtig: die Socke.', { bild: '🧦', fest: true }),
          luecke('Was fehlt?', 'Die Glo__e läutet.', ['ck', 'k'], 'ck', 'Nach einem kurzen o: ck. Richtig: die Glocke.', { bild: '🔔', fest: true }),
          luecke('Was fehlt?', 'Die Schne__e kriecht.', ['ck', 'k'], 'ck', 'Nach einem kurzen e: ck. Richtig: die Schnecke.', { bild: '🐌', fest: true }),
          luecke('Was fehlt?', 'Mein Fu__ ist kalt.', ['ß', 'ss'], 'ß', 'Nach einem langen u: ß. Richtig: der Fuß.', { bild: '🦶', fest: true }),
          luecke('Was fehlt?', 'Die Stra__e ist breit.', ['ß', 'ss'], 'ß', 'Nach einem langen a: ß. Richtig: die Straße.', { fest: true }),
          luecke('Was fehlt?', 'Der Kuchen ist sü__.', ['ß', 'ss'], 'ß', 'Nach einem langen ü: ß. Richtig: süß.', { bild: '🍰', fest: true }),
          luecke('Was fehlt?', 'Der Elefant ist gro__.', ['ß', 'ss'], 'ß', 'Nach einem langen o: ß. Richtig: groß.', { bild: '🐘', fest: true }),
          { typ: 'zuordnen', frage: 'Hörst du ng oder nk? Sortiere die Wörter.', gruppen: ['ng', 'nk'],
            elemente: [['Ring', 'ng'], ['Bank', 'nk'], ['singen', 'ng'], ['trinken', 'nk'], ['Zunge', 'ng'], ['dunkel', 'nk']],
            hilfe: 'Sprich langsam: Ring – da klingt es weich (ng). Bank – da hörst du am Ende ein k (nk).' },
          { typ: 'finden', frage: 'Finde alle „ck“!', vorlesen: 'Finde alle Felder, auf denen dasselbe steht wie oben.', spalten: 4, ziel: 'ck',
            raster: ['ck', 'k', 'ck', 'ch', 'k', 'ck', 'ch', 'k', 'ck', 'k', 'ch', 'k', 'ck', 'ch', 'k', 'ch'] },
          { typ: 'finden', frage: 'Finde alle „ß“! Schau genau!', vorlesen: 'Finde alle Felder mit dem scharfen s. Schau genau!', spalten: 4, ziel: 'ß',
            raster: ['ß', 'B', 'ss', 'ß', 'B', 'ß', 'ss', 'B', 'ß', 'ss', 'B', 'ß', 'ss', 'B', 'ß', 'ss'] },
        ] },
        { id: 'd1-lautgruppen-umlaute', titel: 'Ä, Ö, Ü, Äu, Eu, Au, Ei, Sch, Ch', erzeuge: h => lautAufgabe(h, GRUPPE_7) },
      ],
    });

    themaVor(K1, 'd1-hoerdiktat', {
      id: 'd1-satzsalat', titel: 'Satzsalat', symbol: '🥗', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd1-satzsalat-bild', titel: 'Sätze zum Bild', aufgaben: [
          ['🐸', 'Der', 'Frosch', 'sitzt', 'im', 'Teich.'], ['🍦', 'Lena', 'isst', 'ein', 'Eis.'], ['🚲', 'Tim', 'fährt', 'Rad.'],
          ['🐝', 'Die', 'Biene', 'summt.'], ['🌙', 'Der', 'Mond', 'ist', 'rund.'], ['🐄', 'Die', 'Kuh', 'frisst', 'Gras.'],
          ['🎈', 'Der', 'Ballon', 'ist', 'rot.'], ['🍎', 'Opa', 'isst', 'einen', 'Apfel.'], ['⛄', 'Wir', 'bauen', 'einen', 'Schneemann.'],
          ['🐟', 'Der', 'Fisch', 'schwimmt.'], ['🎂', 'Mia', 'hat', 'Geburtstag.'], ['🦔', 'Der', 'Igel', 'hat', 'Stacheln.'],
          ['🔥', 'Glutti', 'mag', 'das', 'Feuer.'], ['🐱', 'Die', 'Katze', 'trinkt', 'Milch.'], ['🌻', 'Die', 'Blume', 'ist', 'gelb.'],
          ['🚂', 'Der', 'Zug', 'fährt', 'schnell.'], ['🐦', 'Ein', 'Vogel', 'baut', 'ein', 'Nest.'],
        ].map(([bild, ...e]) => ({ typ: 'sortieren', frage: 'Satzsalat! Bring die Wörter in die richtige Reihenfolge.', bild, elemente: e,
          hilfe: `Der Satz heißt: ${e.join(' ')} Das erste Wort beginnt groß, am Ende steht ein Punkt.` })) },
        { id: 'd1-satzsalat-richtig', titel: 'Welcher Satz stimmt?', aufgaben: [
          ['Mia malt ein Bild.', 'Mia ein Bild malt.', 'Bild ein malt Mia.'],
          ['Die Ente schwimmt im See.', 'Die Ente im See schwimmt.', 'Im schwimmt See die Ente.'],
          ['Papa kocht heute Suppe.', 'Papa heute Suppe kocht.', 'Suppe Papa kocht heute.'],
          ['Ich gehe in die Schule.', 'Ich in die Schule gehe.', 'In gehe die Schule ich.'],
          ['Der Vogel singt ein Lied.', 'Der Vogel ein Lied singt.', 'Lied der singt Vogel ein.'],
          ['Tropfi spielt gern im Regen.', 'Tropfi gern im Regen spielt.', 'Regen im spielt Tropfi gern.'],
          ['Oma liest mir vor.', 'Oma mir vor liest.', 'Vor liest Oma mir.'],
          ['Wir essen Nudeln.', 'Wir Nudeln essen.', 'Essen Nudeln wir.'],
          ['Der Bus kommt gleich.', 'Der Bus gleich kommt.', 'Gleich Bus der kommt.'],
          ['Die Kinder lachen laut.', 'Die Kinder laut lachen.', 'Laut die lachen Kinder.'],
          ['Ali hat einen Ball.', 'Ali einen Ball hat.', 'Ball hat Ali einen.'],
          ['Moosi sitzt auf einem Stein.', 'Moosi auf einem Stein sitzt.', 'Stein sitzt Moosi auf einem.'],
          ['Das Pferd frisst Heu.', 'Das Pferd Heu frisst.', 'Heu das frisst Pferd.'],
          ['Lena trinkt warmen Tee.', 'Lena warmen Tee trinkt.', 'Tee trinkt warmen Lena.'],
          ['Im Winter schneit es.', 'Im Winter es schneit.', 'Es im schneit Winter.'],
          ['Zappel tanzt mit Glutti.', 'Zappel mit Glutti tanzt.', 'Glutti mit tanzt Zappel.'],
        ].map(([r, f1, f2]) => wahl('Welcher Satz ist richtig?', [r, f1, f2], r, `Richtig ist: ${r} Lies jeden Satz leise vor – welcher klingt richtig?`)) },
      ],
    });

    themaVor(K1, 'd1-hoerdiktat', {
      id: 'd1-lueckensaetze', titel: 'Lückensätze', symbol: '🕳️', bereich: 'Lesen',
      uebungen: [
        { id: 'd1-lueckensaetze-bild', titel: 'Was passt zum Bild?', aufgaben: [
          ['🐱', 'Die __ miaut.', ['Katze', 'Kuh', 'Ente'], 'Katze'], ['🐶', 'Der __ bellt.', ['Hund', 'Hahn', 'Fisch'], 'Hund'],
          ['🐄', 'Die __ gibt Milch.', ['Kuh', 'Maus', 'Biene'], 'Kuh'], ['☀️', 'Die __ scheint.', ['Sonne', 'Tasse', 'Tür'], 'Sonne'],
          ['🐟', 'Der __ schwimmt.', ['Fisch', 'Tisch', 'Hut'], 'Fisch'], ['🚗', 'Das __ fährt.', ['Auto', 'Bett', 'Ei'], 'Auto'],
          ['🍌', 'Die __ ist gelb.', ['Banane', 'Gurke', 'Kirsche'], 'Banane'], ['⚽', 'Der __ ist rund.', ['Ball', 'Turm', 'Zaun'], 'Ball'],
          ['🐝', 'Die Biene __.', ['summt', 'bellt', 'quakt'], 'summt'], ['🐸', 'Der Frosch __.', ['quakt', 'miaut', 'kräht'], 'quakt'],
          ['🍓', 'Die Erdbeere ist __.', ['rot', 'blau', 'grün'], 'rot'], ['🐭', 'Die Maus ist __.', ['klein', 'groß', 'lang'], 'klein'],
          ['🐘', 'Der Elefant ist __.', ['groß', 'klein', 'leicht'], 'groß'], ['❄️', 'Der Schnee ist __.', ['kalt', 'heiß', 'rot'], 'kalt'],
          ['🔥', 'Das Feuer ist __.', ['heiß', 'kalt', 'nass'], 'heiß'], ['🦉', 'Die Eule ruft in der __.', ['Nacht', 'Suppe', 'Tasse'], 'Nacht'],
          ['🐔', 'Das Huhn legt ein __.', ['Ei', 'Eis', 'Ohr'], 'Ei'],
        ].map(([bild, s, o, r]) => luecke('Welches Wort passt?', s, o, r, `Richtig: ${ersetze(s, r)}`, { bild })) },
        { id: 'd1-lueckensaetze-wort', titel: 'Das passende Wort', aufgaben: [
          ['Ich __ Lena.', ['heiße', 'heißt', 'heißen'], 'heiße'], ['Wir __ im Garten.', ['spielen', 'spielt', 'spiele'], 'spielen'],
          ['Tim __ ein Buch.', ['liest', 'lesen', 'lese'], 'liest'], ['Das __ meine Mama.', ['ist', 'bin', 'sind'], 'ist'],
          ['Ich __ sechs Jahre alt.', ['bin', 'ist', 'sind'], 'bin'], ['Du __ sehr nett.', ['bist', 'bin', 'ist'], 'bist'],
          ['Oma __ einen Kuchen.', ['backt', 'backen', 'backe'], 'backt'], ['Die Kinder __ laut.', ['singen', 'singt', 'singe'], 'singen'],
          ['Mia __ einen Hund.', ['hat', 'haben', 'habe'], 'hat'], ['Wir __ Hunger.', ['haben', 'hat', 'habe'], 'haben'],
          ['Ich fahre __ dem Bus.', ['mit', 'um', 'an'], 'mit'], ['Das Eis ist kalt __ süß.', ['und', 'mit', 'im'], 'und'],
          ['Wo __ meine Mütze?', ['ist', 'bin', 'bist'], 'ist'], ['Wir gehen __ Oma.', ['zur', 'im', 'am'], 'zur'],
          ['Der Vogel sitzt __ Baum.', ['im', 'ins', 'um'], 'im'], ['Ich male __ Sonne.', ['eine', 'ein', 'einen'], 'eine'],
        ].map(([s, o, r]) => luecke('Welches Wort passt in die Lücke?', s, o, r, `Richtig: ${ersetze(s, r)}`)) },
      ],
    });

    themaVor(K1, 'd1-hoerdiktat', {
      id: 'd1-artikel', titel: 'der, die, das', symbol: '🎩', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd1-artikel-bild', titel: 'Welcher Begleiter?', erzeuge: h => {
          const [bild, a, n] = h.waehle(ARTIKEL_BILD);
          return luecke('der, die oder das?', `__ ${n}`, ['der', 'die', 'das'], a, `Es heißt: ${a} ${n}`, { bild, fest: true });
        } },
        { id: 'd1-artikel-koerbe', titel: 'Begleiter-Körbe', erzeuge: h => {
          const e = ['der', 'die', 'das'].flatMap(a => h.einige(ARTIKEL_BILD.filter(x => x[1] === a), 2).map(x => [`${x[0]} ${x[2]}`, a]));
          return { typ: 'zuordnen', frage: 'der, die oder das? Sortiere.', gruppen: ['der', 'die', 'das'], elemente: h.mischen(e),
            hilfe: 'Sag das Wort mit Begleiter laut: der Hund, die Maus, das Haus.' };
        } },
        { id: 'd1-artikel-ein', titel: 'ein oder eine?', erzeuge: h => {
          const [bild, a, n] = h.waehle(ARTIKEL_BILD), r = a === 'die' ? 'eine' : 'ein';
          return luecke('ein oder eine?', `Das ist __ ${n}.`, ['ein', 'eine'], r, `${a} ${n} → ${r} ${n}`, { bild, fest: true });
        } },
      ],
    });

    themaVor(K1, 'd1-hoerdiktat', {
      id: 'd1-zungenbrecher', titel: 'Zungenbrecher', symbol: '👅', bereich: '(Zu-)Hören und Sprechen',
      uebungen: [
        { id: 'd1-zungenbrecher-laut', titel: 'Welcher Laut?', aufgaben: [
          ['Sieben Seehunde sonnen sich am See.', 'S', ['M', 'T']], ['Mimi mag mit Milch meist Müsli.', 'M', ['N', 'L']],
          ['Lustige Lamas lecken lila Lollis.', 'L', ['M', 'R']], ['Tante Tina trinkt tausend Tassen Tee.', 'T', ['L', 'S']],
          ['Freche Frösche fressen frische Fliegen.', 'F', ['L', 'S']], ['Bunte Bienen brummen bei Blumen.', 'B', ['M', 'L']],
          ['Kleine Katzen kratzen keine Kisten.', 'K', ['S', 'L']], ['Ziegen ziehen zehn Zwiebeln zum Zelt.', 'Z', ['M', 'L']],
          ['Hungrige Hasen hoppeln hinter hohen Hecken.', 'H', ['S', 'R']], ['Wilde Wölfe wandern weit in den Wald.', 'W', ['M', 'L']],
          ['Riesige Raupen rollen rote Rüben.', 'R', ['L', 'S']], ['Putzige Pinguine packen Pakete.', 'P', ['M', 'L']],
          ['Gute Gurken gibt es im Garten.', 'G', ['M', 'S']], ['Nette Nashörner naschen Nudeln.', 'N', ['R', 'S']],
          ['Dicke Dachse dösen draußen.', 'D', ['M', 'L']], ['Schnelle Schnecken schleichen schief.', 'Sch', ['M', 'T']],
        ].map(([s, r, f]) => wahl(`Sprich den Zungenbrecher schnell! Welcher Laut kommt immer wieder? „${s}“`, [r].concat(f), r,
          `Fast alle Wörter beginnen mit ${r}. Darum ist es so schwer, den Satz schnell zu sprechen!`)) },
        { id: 'd1-zungenbrecher-ergaenzen', titel: 'Zungenbrecher ergänzen', aufgaben: [
          ['Sieben Seehunde __ sich am See.', ['sonnen', 'wärmen', 'legen'], 'sonnen'], ['Lustige Lamas lecken __ Lollis.', ['lila', 'rote', 'gelbe'], 'lila'],
          ['Tante Tina trinkt tausend Tassen __.', ['Tee', 'Kakao', 'Milch'], 'Tee'], ['Freche Frösche fressen frische __.', ['Fliegen', 'Mücken', 'Käfer'], 'Fliegen'],
          ['Bunte Bienen brummen bei __.', ['Blumen', 'Rosen', 'Tulpen'], 'Blumen'], ['Kleine Katzen kratzen keine __.', ['Kisten', 'Sessel', 'Türen'], 'Kisten'],
          ['Ziegen ziehen zehn __ zum Zelt.', ['Zwiebeln', 'Rüben', 'Äpfel'], 'Zwiebeln'], ['Hungrige Hasen hoppeln hinter hohen __.', ['Hecken', 'Bäumen', 'Zäunen'], 'Hecken'],
          ['Riesige Raupen rollen rote __.', ['Rüben', 'Äpfel', 'Bälle'], 'Rüben'], ['Putzige Pinguine packen __.', ['Pakete', 'Taschen', 'Koffer'], 'Pakete'],
          ['Nette Nashörner naschen __.', ['Nudeln', 'Kekse', 'Eis'], 'Nudeln'], ['Dicke Dachse dösen __.', ['draußen', 'gern', 'lange'], 'draußen'],
          ['Schnelle Schnecken __ schief.', ['schleichen', 'kriechen', 'gehen'], 'schleichen'], ['Glutti grillt gern grüne __.', ['Gurken', 'Paprika', 'Würstel'], 'Gurken'],
          ['Mimi mag mit Milch meist __.', ['Müsli', 'Kekse', 'Brot'], 'Müsli'], ['Wilde Wölfe wandern weit in den __.', ['Wald', 'Park', 'Zoo'], 'Wald'],
        ].map(([s, o, r]) => luecke('Im Zungenbrecher beginnen fast alle Wörter gleich. Welches Wort passt?', s, o, r, `Richtig: ${ersetze(s, r)}`)) },
      ],
    });

    themaVor(K1, 'd1-hoerdiktat', {
      id: 'd1-blitzlesen', titel: 'Blitzlesen', symbol: '⚡', bereich: 'Lesen',
      uebungen: [
        blitzUebung('d1-blitzlesen-leicht', 'Kurze Wörter', [
          ['Haus', 'Maus', 'Hase', 'Hose'], ['Oma', 'Opa', 'Ohr', 'Ort'], ['Rad', 'Bad', 'Rat', 'Rand'], ['Ball', 'Bett', 'Bild', 'bald'],
          ['Hund', 'Hand', 'Mund', 'und'], ['Eis', 'Ei', 'Eule', 'Esel'], ['Tor', 'Tür', 'Tier', 'Tag'], ['Nase', 'Hase', 'Vase', 'Dose'],
          ['Bus', 'Bau', 'Buch', 'Bach'], ['mit', 'mir', 'mich', 'man'], ['ist', 'isst', 'im', 'in'], ['und', 'um', 'uns', 'Uhr'],
          ['der', 'die', 'das', 'dem'], ['ein', 'eine', 'mein', 'dein'], ['ich', 'mich', 'dich', 'sich'], ['Mama', 'Papa', 'Lama', 'Mami'],
        ], 1200),
        blitzUebung('d1-blitzlesen-mittel', 'Längere Wörter', [
          ['Sonne', 'Tonne', 'Sofa', 'Suppe'], ['Katze', 'Kanne', 'Kasse', 'Kappe'], ['Blume', 'Bluse', 'Birne', 'Biene'], ['Tante', 'Tanne', 'Tasse', 'Taste'],
          ['Wolke', 'Wolle', 'Wolf', 'Wald'], ['Rakete', 'Raupe', 'Rabe', 'Rasen'], ['Schule', 'Schuhe', 'Schaf', 'Schal'], ['Fisch', 'Tisch', 'Frosch', 'Fleisch'],
          ['Garten', 'Gurke', 'Gabel', 'Geld'], ['Kinder', 'Kino', 'Kiste', 'Kissen'], ['lachen', 'machen', 'lesen', 'legen'], ['rennen', 'rufen', 'reiten', 'reden'],
          ['Igel', 'Insel', 'Esel', 'Engel'], ['Lama', 'Lampe', 'Lupe', 'Limo'], ['Auto', 'Ast', 'Arm', 'Apfel'],
        ], 1200),
        blitzUebung('d1-blitzlesen-schwer', 'Lange Wörter', [
          ['Schnecke', 'Schachtel', 'Schaukel', 'Schlange'], ['Elefant', 'Eltern', 'Erdbeere', 'Ende'], ['Regenbogen', 'Regenschirm', 'Regenwurm', 'Regentropfen'],
          ['Schneemann', 'Schneeball', 'Schneeflocke', 'Schneesturm'], ['Geburtstag', 'Geschenk', 'Gespenst', 'Geschichte'], ['Fahrrad', 'Fahrer', 'Fahne', 'Fenster'],
          ['Kuchen', 'Küche', 'Kugel', 'Kuh'], ['Brille', 'Brücke', 'Brief', 'Brot'], ['Sonnenschein', 'Sonnenblume', 'Sonnenbrille', 'Sonntag'],
          ['Zahnbürste', 'Zahnarzt', 'Zahnpasta', 'Zahnlücke'], ['Spielplatz', 'Spielzeug', 'Spiegel', 'Spinne'], ['Haustür', 'Haustier', 'Hausschuh', 'Hausübung'],
        ], 1300),
      ],
    });

    // -------------------------------------------------------------------
    // 2. KLASSE
    // -------------------------------------------------------------------
    const MONATE = ['Jänner', 'Feber', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
    const MONATE_FALSCH = {
      Jänner: ['Jenner', 'Jäner'], Feber: ['Feeber', 'Fäber'], März: ['Merz', 'Märtz'], April: ['Abril', 'Aprill'], Mai: ['Mei', 'Mey'],
      Juni: ['Juny', 'Junie'], Juli: ['July', 'Julie'], August: ['Augusd', 'Augusst'], September: ['Sebtember', 'Septemba'],
      Oktober: ['Octoba', 'Ocktober'], November: ['Nowember', 'Nofember'], Dezember: ['Detsember', 'Dezemba'],
    };
    const WOCHENTAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
    const TAGE_FALSCH = {
      Montag: ['Mondtag', 'Montak'], Dienstag: ['Dinstag', 'Diensttag'], Mittwoch: ['Mitwoch', 'Mittwoh'], Donnerstag: ['Donerstag', 'Donnerstack'],
      Freitag: ['Freidag', 'Frietag'], Samstag: ['Samsdag', 'Samztag'], Sonntag: ['Sontag', 'Sonntak'],
    };
    // Reihenfolge-Erzeuger für Monate und Wochentage
    function reiheAufgabe(h, liste, falsch, wort, hinweis, einheit) {
      const art = h.zz(0, 4), i = h.zz(0, liste.length - 1), r = liste[i];
      if (art === 0) {
        const s = h.zz(0, liste.length - 4);
        return { typ: 'sortieren', frage: `Bring die ${wort} in die richtige Reihenfolge.`, elemente: liste.slice(s, s + 4), hilfe: hinweis };
      }
      if (art === 1) {
        const nach = Math.random() < 0.5, ziel = liste[(i + (nach ? 1 : liste.length - 1)) % liste.length];
        const andere = h.einige(liste.filter(x => x !== ziel), 2);
        return wahl(`Was kommt ${nach ? 'nach' : 'vor'} ${r}?`, [ziel].concat(andere), ziel, hinweis);
      }
      if (art === 2) return wahl('Welches Wort ist richtig geschrieben?', [r].concat(falsch[r]), r, `Richtig: ${r}. Das ist ein Merkwort – schreib es dreimal ins Heft!`);
      if (art === 3) return { typ: 'eingabe', frage: 'Hör gut zu und schreib das Wort.', sprich: r, bild: '🎧', tastatur: 'text', loesung: r, hilfe: `So schreibt man es: ${r}` };
      return wahl(`Der wievielte ${einheit} ist der ${r}?`, h.mischen([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].slice(0, liste.length).filter(x => x !== i + 1)).slice(0, 3).concat(i + 1).map(String), String(i + 1),
        `Der ${r} ist der ${i + 1}. ${einheit}. ${hinweis}`);
    }
    const ZAHLWORT = {
      0: 'null', 1: 'eins', 2: 'zwei', 3: 'drei', 4: 'vier', 5: 'fünf', 6: 'sechs', 7: 'sieben', 8: 'acht', 9: 'neun', 10: 'zehn',
      11: 'elf', 12: 'zwölf', 13: 'dreizehn', 14: 'vierzehn', 15: 'fünfzehn', 16: 'sechzehn', 17: 'siebzehn', 18: 'achtzehn', 19: 'neunzehn',
      20: 'zwanzig', 30: 'dreißig', 40: 'vierzig', 50: 'fünfzig', 60: 'sechzig', 70: 'siebzig', 80: 'achtzig', 90: 'neunzig', 100: 'hundert',
    };
    const ZAHL_FALSCH = {
      3: ['drai', 'drey'], 5: ['fümf', 'fünv'], 6: ['seks', 'sechz'], 7: ['siben', 'siebn'], 8: ['achd', 'ahcht'], 9: ['noin', 'neyn'], 11: ['elv', 'ellf'],
      12: ['zwelf', 'zwölv'], 16: ['sechszehn', 'sekszehn'], 17: ['siebenzen', 'siebzen'], 20: ['zwanzich', 'zwansig'], 30: ['dreisig', 'dreizig'],
      60: ['sechsig', 'sekszig'], 70: ['siebzich', 'siepzig'], 100: ['hunndert', 'hundat'],
    };
    const DOPPELVOKAL = [
      ['Im Hafen liegt ein B__t.', 'oo', 'Boot'], ['Am Nachmittag trinkt Oma T__.', 'ee', 'Tee'], ['Lena hat lange H__re.', 'aa', 'Haare'],
      ['Im Z__ sehen wir Giraffen.', 'oo', 'Zoo'], ['Im Winter fällt Schn__.', 'ee', 'Schnee'], ['Die B__ren sind reif.', 'ee', 'Beeren'],
      ['Im Wald wächst weiches M__s.', 'oo', 'Moos'], ['Im Sommer fahren wir ans M__r.', 'ee', 'Meer'], ['Wir schwimmen im S__.', 'ee', 'See'],
      ['Ich habe ein P__r neue Socken.', 'aa', 'Paar'], ['Das Glas ist l__r.', 'ee', 'leer'], ['Die gute F__ hat einen Zauberstab.', 'ee', 'Fee'],
      ['Papa trinkt eine Tasse Kaff__.', 'ee', 'Kaffee'], ['Im großen S__l findet ein Konzert statt.', 'aa', 'Saal'],
      ['Auf der W__ge sehen wir, wie schwer wir sind.', 'aa', 'Waage'], ['Auf der Wiese wächst Kl__.', 'ee', 'Klee'], ['Hast du eine gute Id__?', 'ee', 'Idee'],
    ];
    const OBERBEGRIFFE = {
      Obst: ['Apfel', 'Birne', 'Marille', 'Kirsche', 'Zwetschke', 'Banane', 'Erdbeere', 'Pfirsich'],
      Gemüse: ['Karotte', 'Gurke', 'Paradeiser', 'Erdapfel', 'Zwiebel', 'Karfiol', 'Paprika', 'Kürbis'],
      Tiere: ['Hund', 'Katze', 'Pferd', 'Kuh', 'Löwe', 'Igel', 'Fuchs', 'Schaf'],
      Möbel: ['Tisch', 'Sessel', 'Kasten', 'Bett', 'Sofa', 'Regal', 'Kommode'],
      Kleidung: ['Hose', 'Jacke', 'Pullover', 'Rock', 'Mütze', 'Hemd', 'Kleid', 'Schal'],
      Fahrzeuge: ['Auto', 'Bus', 'Zug', 'Fahrrad', 'Straßenbahn', 'Traktor', 'Lastwagen'],
      Werkzeug: ['Hammer', 'Säge', 'Zange', 'Schraubenzieher', 'Bohrmaschine', 'Feile'],
      Musikinstrumente: ['Geige', 'Gitarre', 'Trommel', 'Flöte', 'Klavier', 'Trompete'],
      Schulsachen: ['Heft', 'Bleistift', 'Lineal', 'Radiergummi', 'Schere', 'Füllfeder', 'Spitzer'],
      Blumen: ['Rose', 'Tulpe', 'Gänseblümchen', 'Sonnenblume', 'Veilchen', 'Schneeglöckchen'],
      Getränke: ['Wasser', 'Saft', 'Milch', 'Tee', 'Kakao', 'Limonade'],
      Spielzeug: ['Puppe', 'Teddybär', 'Bausteine', 'Kreisel', 'Murmeln'],
    };
    const OB_NAMEN = Object.keys(OBERBEGRIFFE);
    // Spielzeug und Musikinstrumente nie gemeinsam (eine Trommel kann auch Spielzeug sein)
    const obPasst = (a, b) => a !== b && !([a, b].includes('Spielzeug') && [a, b].includes('Musikinstrumente'));
    const obAndere = (h, cs, n) => h.einige(OB_NAMEN.filter(x => cs.every(c => obPasst(c, x))), n);
    const ADJ_GRUND = ['klein', 'groß', 'neu', 'alt', 'rot', 'blau', 'grün', 'gelb', 'schön', 'bunt'];
    const ADJ_NOMEN = [
      ['der', 'Hund'], ['der', 'Ball'], ['der', 'Hut'], ['der', 'Teller'], ['der', 'Sessel'], ['der', 'Kasten'], ['der', 'Schal'], ['der', 'Stift'], ['der', 'Rucksack'],
      ['die', 'Tasche'], ['die', 'Blume'], ['die', 'Jacke'], ['die', 'Tasse'], ['die', 'Lampe'], ['die', 'Mütze'], ['die', 'Kerze'], ['die', 'Hose'],
      ['das', 'Haus'], ['das', 'Auto'], ['das', 'Buch'], ['das', 'Heft'], ['das', 'Fahrrad'], ['das', 'Kleid'], ['das', 'Bett'], ['das', 'Glas'],
    ];
    const gross1 = s => s[0].toUpperCase() + s.slice(1);
    function adjFall(h) {
      const [art, n] = h.waehle(ADJ_NOMEN), adj = h.waehle(ADJ_GRUND), unbest = Math.random() < 0.5;
      const begl = unbest ? (art === 'die' ? 'eine' : 'ein') : art;
      const form = adj + (!unbest ? 'e' : art === 'der' ? 'er' : art === 'die' ? 'e' : 'es');
      return { art, n, adj, begl, form };
    }
    const ADJ_REGEL = 'der kleine Hund – ein kleiner Hund · die kleine Katze – eine kleine Katze · das kleine Haus – ein kleines Haus';

    themaVor(K2, 'd2-hoerdiktat', {
      id: 'd2-merkwoerter', titel: 'Merkwörter', symbol: '🧠', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd2-merkwoerter-monate', titel: 'Monatsnamen', erzeuge: h => reiheAufgabe(h, MONATE, MONATE_FALSCH, 'Monate',
          'Die Monate: Jänner, Feber (auch Februar), März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember.', 'Monat im Jahr') },
        { id: 'd2-merkwoerter-wochentage', titel: 'Wochentage', erzeuge: h => reiheAufgabe(h, WOCHENTAGE, TAGE_FALSCH, 'Wochentage',
          'Die Wochentage: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.', 'Tag der Woche') },
        { id: 'd2-merkwoerter-zahlen', titel: 'Zahlwörter', erzeuge: h => {
          const zahlen = Object.keys(ZAHLWORT).map(Number), art = h.zz(0, 3);
          if (art === 0) {
            const z = h.waehle(zahlen), w = ZAHLWORT[z];
            return { typ: 'eingabe', frage: `Schreib die Zahl als Wort: ${z}`, tastatur: 'text', loesung: z === 100 ? [w, 'einhundert'] : w,
              hilfe: `${z} schreibt man: ${w}. Zahlwörter schreibt man klein.` };
          }
          if (art === 1) {
            const z = h.waehle(Object.keys(ZAHL_FALSCH).map(Number)), w = ZAHLWORT[z];
            return wahl(`Wie schreibt man ${z} richtig?`, [w].concat(ZAHL_FALSCH[z]), w, `Richtig: ${w}`);
          }
          if (art === 2) {
            const z = h.einige(zahlen, 4);
            return { typ: 'memory', frage: 'Finde die Paare: Zahl und Zahlwort.', paare: z.map(x => [String(x), ZAHLWORT[x]]), hilfe: 'Lies das Zahlwort langsam.' };
          }
          const z = h.waehle(zahlen), andere = h.einige(zahlen.filter(x => x !== z), 3);
          return wahl(`Welche Zahl ist „${ZAHLWORT[z]}“?`, [z].concat(andere).map(String), String(z), `${ZAHLWORT[z]} = ${z}`);
        } },
        { id: 'd2-merkwoerter-doppelt', titel: 'aa, ee, oo', erzeuge: h => {
          const x = Math.random();
          if (x < 0.6) {
            const [s, r, w] = h.waehle(DOPPELVOKAL), v = r[0];
            return luecke('Was fehlt?', s, [r, v + 'h', v], r, `Merkwort mit doppeltem Selbstlaut: ${w}`, { fest: true });
          }
          if (x < 0.8) {
            const e = ['aa', 'ee', 'oo'].flatMap(g => h.einige(DOPPELVOKAL.filter(d => d[1] === g), 2).map(d => [d[2], g]));
            return { typ: 'zuordnen', frage: 'aa, ee oder oo? Sortiere die Merkwörter.', gruppen: ['aa', 'ee', 'oo'], elemente: h.mischen(e),
              hilfe: 'Schau genau hin, welcher Selbstlaut doppelt geschrieben wird.' };
          }
          const w = h.waehle(DOPPELVOKAL)[2];
          return { typ: 'eingabe', frage: 'Hör gut zu und schreib das Merkwort.', sprich: w, bild: '🎧', tastatur: 'text', loesung: w, hilfe: `So schreibt man es: ${w}` };
        } },
      ],
    });

    themaVor(K2, 'd2-hoerdiktat', {
      id: 'd2-knifflig', titel: 'Sp, St, Qu, V, chs', symbol: '🧐', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd2-knifflig-spst', titel: 'Sp oder St?', aufgaben: [
          ['Am Himmel leuchtet ein __ern.', 'St'], ['Die __inne baut ein Netz.', 'Sp'], ['Ich werfe einen __ein ins Wasser.', 'St'],
          ['Im Bad hängt ein __iegel.', 'Sp'], ['Wir gehen über die __raße.', 'St'], ['In der Pause machen wir __ort.', 'Sp'],
          ['Im Winter trage ich warme __iefel.', 'St'], ['Wir spielen auf dem __ielplatz.', 'Sp'], ['Das macht großen __aß!', 'Sp'],
          ['Ich male mit einem bunten __ift.', 'St'], ['Die Kinder __ringen in die Höhe.', 'sp'], ['Am Morgen __ehe ich früh auf.', 'st'],
          ['Wir gehen im Wald __azieren.', 'sp'], ['Der Bär ist sehr __ark.', 'st'], ['Es ist schon __ät, wir müssen nach Hause.', 'sp'],
          ['Der Hund __ielt mit dem Ball.', 'sp'], ['Die Kerze __eht auf dem Tisch.', 'st'],
        ].map(([s, r]) => {
          const gross = r[0] === 'S', opt = gross ? ['St', 'Sp'] : ['st', 'sp'];
          return luecke('Sp oder St?', s, opt, r, `Man spricht „schp“ oder „scht“, man schreibt aber Sp oder St. Richtig: ${ersetze(s, r)}`, { fest: true });
        }) },
        { id: 'd2-knifflig-qu', titel: 'Qu klingt wie kw', aufgaben: [
          ...[
            ['Im Meer schwimmt eine __alle.', 'Qu'], ['Die Frösche __aken im Teich.', 'qu'], ['Aus dem Felsen sprudelt eine __elle.', 'Qu'],
            ['Das alte Fahrrad __ietscht.', 'qu'], ['Ein __adrat hat vier gleich lange Seiten.', 'Qu'], ['Der Baum liegt __er über dem Weg.', 'qu'],
            ['Red keinen __atsch!', 'Qu'], ['Im A__arium schwimmen bunte Fische.', 'qu'], ['Das Sofa ist sehr be__em.', 'qu'],
            ['Wir spielen mit den Karten __artett.', 'Qu'], ['Beim __iz weiß Lena alle Antworten.', 'Qu'],
          ].map(([s, r]) => luecke('Was fehlt?', s, r === 'Qu' ? ['Qu', 'Kw'] : ['qu', 'kw'], r, `Man hört kw, man schreibt qu: ${ersetze(s, r)}`, { fest: true })),
          wahl('Welches Wort ist richtig geschrieben?', ['Qualle', 'Kwalle', 'Kualle'], 'Qualle', 'Nach Q kommt immer ein u: Qualle.'),
          wahl('Welches Wort ist richtig geschrieben?', ['bequem', 'bekwem', 'bekuem'], 'bequem', 'Nach q kommt immer ein u: bequem.'),
          wahl('Welches Wort ist richtig geschrieben?', ['Quatsch', 'Kwatsch', 'Kuatsch'], 'Quatsch', 'Nach Q kommt immer ein u: Quatsch.'),
          wahl('Welches Wort ist richtig geschrieben?', ['quaken', 'kwaken', 'kuaken'], 'quaken', 'Nach q kommt immer ein u: quaken.'),
          { typ: 'eingabe', frage: 'Hör gut zu und schreib das Wort.', sprich: 'Quelle', bild: '🎧', tastatur: 'text', loesung: 'Quelle', hilfe: 'So schreibt man es: Quelle' },
          { typ: 'eingabe', frage: 'Hör gut zu und schreib das Wort.', sprich: 'quietschen', bild: '🎧', tastatur: 'text', loesung: 'quietschen', hilfe: 'So schreibt man es: quietschen' },
        ] },
        { id: 'd2-knifflig-v', titel: 'V oder F?', aufgaben: [
          ['Mein __ater liest Zeitung.', 'V'], ['Der __ogel singt im Baum.', 'V'], ['Ich habe __ier Stifte.', 'v'], ['Das Glas ist __oll.', 'v'],
          ['Ich habe __iel Hunger.', 'v'], ['Das Geschenk ist __on Oma.', 'v'], ['__or dem Haus steht ein Baum.', 'V'], ['__orsicht, die Platte ist heiß!', 'V'],
          ['Ich habe meine Mütze __ergessen.', 'v'], ['Ich darf den Schlüssel nicht __erlieren.', 'v'],
          ['Der __isch schwimmt im Teich.', 'F'], ['Wir __ahren mit dem Zug.', 'f'], ['Das __enster ist offen.', 'F'], ['Im __rühling blühen die Blumen.', 'F'],
          ['Ich habe einen guten __reund.', 'F'], ['Unsere Katze hat ein weiches __ell.', 'F'], ['Wir __eiern ein Fest.', 'f'], ['__ünf Kinder spielen Fangen.', 'F'],
        ].map(([s, r]) => {
          const gross = r === r.toUpperCase(), opt = gross ? ['V', 'F'] : ['v', 'f'];
          return luecke('V oder F?', s, opt, r, (r.toLowerCase() === 'v'
            ? 'Merkwort mit V! Vater, Vogel, viel, vier, voll, von, vor – und alle Wörter mit ver- und vor-. Richtig: '
            : 'Hier schreibt man ganz normal F. Richtig: ') + ersetze(s, r), { fest: true });
        }) },
        { id: 'd2-knifflig-chs', titel: 'chs oder x?', aufgaben: [
          ...[
            ['Der Fu__ schleicht durch den Wald.', 'chs'], ['Ich bin __ Jahre alt.', 'sechs'], ['Der Da__ gräbt eine Höhle.', 'chs'],
            ['Die Blumen wa__en schnell.', 'chs'], ['Der O__e zieht den Wagen.', 'chs'], ['Im Fluss schwimmt ein La__.', 'chs'],
            ['Die Eide__e sonnt sich auf dem Stein.', 'chs'], ['Die He__e fliegt auf ihrem Besen.', 'x'], ['Wir fahren mit dem Ta__i zum Bahnhof.', 'x'],
            ['Ich lese einen kurzen Te__t.', 'x'], ['Im See wohnt eine Ni__e.', 'x'], ['Papa hackt Holz mit der A__t.', 'x'],
            ['Papa mi__t Saft und Wasser.', 'x'], ['Im Le__ikon steht viel Wissen.', 'x'],
          ].map(([s, r]) => {
            if (r === 'sechs') return luecke('Welches Wort passt?', s, ['sechs', 'sechz', 'seks'], 'sechs', 'Merkwort: sechs (mit chs).', { fest: true });
            return luecke('chs oder x?', s, ['chs', 'x', 'ks'], r, `Richtig: ${ersetze(s, r)}. Man hört ks – welche Schreibweise richtig ist, muss man sich merken.`, { fest: true });
          }),
          { typ: 'zuordnen', frage: 'chs oder x? Sortiere.', gruppen: ['chs', 'x'],
            elemente: [['Fu__', 'chs'], ['Da__', 'chs'], ['wa__en', 'chs'], ['He__e', 'x'], ['Ta__i', 'x'], ['A__t', 'x']],
            hilfe: 'Fuchs, Dachs, wachsen – Hexe, Taxi, Axt. Diese Wörter muss man sich merken.' },
          { typ: 'zuordnen', frage: 'chs oder x? Sortiere.', gruppen: ['chs', 'x'],
            elemente: [['O__e', 'chs'], ['La__', 'chs'], ['Eide__e', 'chs'], ['Te__t', 'x'], ['Ni__e', 'x'], ['bo__en', 'x']],
            hilfe: 'Ochse, Lachs, Eidechse – Text, Nixe, boxen. Diese Wörter muss man sich merken.' },
        ] },
      ],
    });

    dazu(K2, 'd2-rechtschreiben',
      { id: 'd2-rechtschreiben-tz-sortieren', titel: 'tz oder z sortieren', erzeuge: h => {
        const e = h.einige(TZ, 3).map(w => [w, 'tz']).concat(h.einige(Z, 3).map(w => [w, 'z']));
        return { typ: 'zuordnen', frage: 'Fehlt tz oder z? Sortiere die Wörter.', gruppen: ['tz', 'z'], elemente: h.mischen(e),
          hilfe: 'Nach einem kurzen Selbstlaut schreibt man tz (Katze). Nach einem Mitlaut, langen Selbstlaut oder Zwielaut steht nur z (Kerze, Brezel, Kreuz).' };
      } });

    const KURZ_LANG = [
      ['Ofen', 'O', 'lang'], ['Hase', 'a', 'lang'], ['Rose', 'o', 'lang'], ['Nase', 'a', 'lang'], ['Igel', 'I', 'lang'], ['Esel', 'E', 'lang'],
      ['Hut', 'u', 'lang'], ['Brot', 'o', 'lang'], ['Tor', 'o', 'lang'], ['Name', 'a', 'lang'], ['Blume', 'u', 'lang'], ['Schule', 'u', 'lang'],
      ['Tag', 'a', 'lang'], ['Wal', 'a', 'lang'], ['lesen', 'e', 'lang'], ['Kino', 'i', 'lang'], ['Mond', 'o', 'lang'], ['Schaf', 'a', 'lang'],
      ['Zahn', 'a', 'lang'], ['Huhn', 'u', 'lang'], ['Käse', 'ä', 'lang'], ['Löwe', 'ö', 'lang'], ['Tür', 'ü', 'lang'],
      ['Sonne', 'o', 'kurz'], ['Katze', 'a', 'kurz'], ['Bett', 'e', 'kurz'], ['Ball', 'a', 'kurz'], ['Hund', 'u', 'kurz'], ['Fisch', 'i', 'kurz'],
      ['Kinder', 'i', 'kurz'], ['Mutter', 'u', 'kurz'], ['Puppe', 'u', 'kurz'], ['Teller', 'e', 'kurz'], ['Tasse', 'a', 'kurz'], ['Himmel', 'i', 'kurz'],
      ['Hand', 'a', 'kurz'], ['Kopf', 'o', 'kurz'], ['Wolke', 'o', 'kurz'], ['Bank', 'a', 'kurz'], ['Sommer', 'o', 'kurz'], ['Mücke', 'ü', 'kurz'],
      ['Hütte', 'ü', 'kurz'], ['Löffel', 'ö', 'kurz'],
    ];
    const KURZ_LANG_HILFE = 'Sprich das Wort langsam. Kurzer Selbstlaut: schnell vorbei (Sonne). Langer Selbstlaut: gedehnt (Ofen). Kurz bekommt einen Punkt darunter, lang einen Strich.';
    const KERN = /(äu|au|eu|ei|ai|ie|aa|ee|oo|[aeiouäöüy])/i;
    const VOKAL = /[aeiouäöüy]/i;
    const KERNE = ['a', 'e', 'i', 'o', 'u', 'au', 'ei', 'ie', 'ä', 'ö', 'ü', 'eu'];
    const SILBEN_KERN = SILBEN.filter(([, s]) => s.includes('-'));

    themaVor(K2, 'd2-hoerdiktat', {
      id: 'd2-kurzlang', titel: 'Kurz oder lang?', symbol: '📏', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd2-kurzlang-hoeren', titel: 'Hör genau hin', erzeuge: h => {
          const [w, v, r] = h.waehle(KURZ_LANG);
          return wahl(`Klingt das ${v} in „${w}“ kurz oder lang?`, ['kurz', 'lang'], r, KURZ_LANG_HILFE, { fest: true, vorlesen: `Klingt das ${v} in ${w} kurz oder lang?` });
        } },
        { id: 'd2-kurzlang-sortieren', titel: 'Kurz und lang sortieren', erzeuge: h => {
          const e = h.einige(KURZ_LANG.filter(x => x[2] === 'kurz'), 3).concat(h.einige(KURZ_LANG.filter(x => x[2] === 'lang'), 3)).map(x => [x[0], x[2]]);
          return { typ: 'zuordnen', frage: 'Ist der erste Selbstlaut kurz oder lang? Sortiere.', gruppen: ['kurz', 'lang'], elemente: h.mischen(e), hilfe: KURZ_LANG_HILFE };
        } },
        { id: 'd2-kurzlang-silbenkerne', titel: 'Silbenkerne', erzeuge: h => {
          const [bild, s] = h.waehle(SILBEN_KERN), t = s.split('-'), wort = s.replace(/-/g, ''), art = h.zz(0, 2);
          if (art === 0) {
            const kand = t.map((x, i) => i).filter(i => {
              const k = t[i].match(KERN)[0];
              return new Set(t[i].replace(k, '').split('').filter(c => !VOKAL.test(c))).size >= 2;
            });
            if (kand.length) {
              const x = t[h.waehle(kand)], k = x.match(KERN)[0];
              const mit = [...new Set(x.replace(k, '').split('').filter(c => !VOKAL.test(c)))];
              return wahl(`Welcher Laut ist der Silbenkern in der Silbe „${x}“ (${wort})?`, [k].concat(h.einige(mit, 2)), k,
                `Jede Silbe hat einen Silbenkern: einen Selbstlaut, Umlaut oder Zwielaut. In „${x}“ ist es „${k}“.`, { bild });
            }
          }
          if (art <= 1) {
            const i = h.zz(0, t.length - 1), k = t[i].match(KERN)[0];
            const anpassen = x => (k[0] !== k[0].toLowerCase() ? x[0].toUpperCase() + x.slice(1) : x);
            const andere = h.einige(KERNE.filter(x => x !== k.toLowerCase()), 2).map(anpassen);
            return luecke('Welcher Silbenkern fehlt?', t.map((x, j) => (j === i ? x.replace(k, '__') : x)).join('-'), [k].concat(andere), k,
              `Das Wort heißt ${wort}: ${t.join(' – ')}`, { bild });
          }
          return wahl(`Wie viele Silbenkerne hat ${wort}?`, ['1', '2', '3', '4', '5'], String(t.length),
            `Jede Silbe hat genau einen Silbenkern. ${t.join(' – ')}: ${t.length} Silben, also ${t.length} Silbenkerne.`, { bild, fest: true });
        } },
      ],
    });

    themaVor(K2, 'd2-hoerdiktat', {
      id: 'd2-oberbegriffe', titel: 'Oberbegriffe', symbol: '🗂️', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd2-oberbegriffe-finden', titel: 'Wie heißt der Oberbegriff?', erzeuge: h => {
          const c = h.waehle(OB_NAMEN), m = h.einige(OBERBEGRIFFE[c], 3);
          return wahl(`Was ist der Oberbegriff? ${m.join(', ')}`, [c].concat(obAndere(h, [c], 2)), c,
            `Der Oberbegriff für ${m.join(', ')} ist „${c}“.`);
        } },
        { id: 'd2-oberbegriffe-sortieren', titel: 'Wörter sortieren', erzeuge: h => {
          const c1 = h.waehle(OB_NAMEN), c2 = obAndere(h, [c1], 1)[0], cs = [c1, c2, obAndere(h, [c1, c2], 1)[0]], e = cs.flatMap(c => h.einige(OBERBEGRIFFE[c], 2).map(w => [w, c]));
          return { typ: 'zuordnen', frage: 'Zu welchem Oberbegriff gehört das Wort?', gruppen: cs, elemente: h.mischen(e),
            hilfe: 'Ein Oberbegriff fasst viele Wörter zusammen: Apfel, Birne und Marille sind Obst.' };
        } },
        { id: 'd2-oberbegriffe-fremd', titel: 'Was passt nicht dazu?', erzeuge: h => {
          const c = h.waehle(OB_NAMEN), m = h.einige(OBERBEGRIFFE[c], 3), f = h.waehle(OBERBEGRIFFE[obAndere(h, [c], 1)[0]]);
          return wahl(`Was passt nicht zum Oberbegriff „${c}“?`, m.concat(f), f, `${m.join(', ')} gehören zu „${c}“, ${f} nicht.`);
        } },
      ],
    });

    themaVor(K2, 'd2-hoerdiktat', {
      id: 'd2-adjektive', titel: 'Adjektive anpassen', symbol: '🎨', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd2-adjektive-endung', titel: 'Die richtige Endung', erzeuge: h => {
          const f = adjFall(h);
          return luecke('Welche Form passt?', `${f.begl} __ ${f.n}`, [f.adj + 'e', f.adj + 'er', f.adj + 'es'], f.form,
            `Richtig: ${f.begl} ${f.form} ${f.n}. (${ADJ_REGEL})`, { fest: true });
        } },
        { id: 'd2-adjektive-schreiben', titel: 'Passend schreiben', erzeuge: h => {
          const f = adjFall(h);
          return { typ: 'eingabe', frage: `${gross1(f.art)} ${f.n} ist ${f.adj}. Schreib das Eigenschaftswort passend in die Lücke.`, vor: f.begl, nach: f.n,
            tastatur: 'text', loesung: f.form, hilfe: `Richtig: ${f.begl} ${f.form} ${f.n}. (${ADJ_REGEL})` };
        } },
      ],
    });

    themaVor(K2, 'd2-hoerdiktat', {
      id: 'd2-vorsilben', titel: 'Verben mit Vorsilben', symbol: '🔧', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd2-vorsilben-luecke', titel: 'Welche Vorsilbe passt?', aufgaben: [
          ['Es ist so heiß. Ich will das Fenster __machen.', ['auf', 'zu', 'an'], 'auf'], ['Es ist kalt. Bitte die Tür __machen!', ['zu', 'auf', 'aus'], 'zu'],
          ['Es ist dunkel. Ich will das Licht __machen.', ['an', 'aus', 'zu'], 'an'], ['Der Zug wird gleich __fahren.', ['ab', 'ver', 'zer'], 'ab'],
          ['Ich darf meinen Schlüssel nicht __lieren.', ['ver', 'ab', 'zu'], 'ver'], ['Mama will mir ein Buch __lesen.', ['vor', 'ab', 'ver'], 'vor'],
          ['Kannst du mir die Aufgabe __klären?', ['er', 'ver', 'zer'], 'er'], ['Ich will das Geschenk __packen.', ['aus', 'ab', 'zer'], 'aus'],
          ['Vorsicht, das Glas kann __brechen!', ['zer', 'ver', 'ein'], 'zer'], ['Du musst dir die Hände __trocknen.', ['ab', 'ver', 'zer'], 'ab'],
          ['Ich will die Wörter von der Tafel __schreiben.', ['ab', 'ver', 'zer'], 'ab'], ['Wir wollen Oma vom Bahnhof __holen.', ['ab', 'ver', 'zer'], 'ab'],
          ['Morgen will ich mein Zimmer __räumen.', ['auf', 'er', 'zer'], 'auf'], ['Darf ich bei eurem Spiel __spielen?', ['mit', 'ver', 'zer'], 'mit'],
          ['Ich habe die Frage falsch __standen.', ['ver', 'auf', 'zer'], 'ver'], ['Wann wirst du morgen __wachen?', ['auf', 'ver', 'zer'], 'auf'],
          ['Bitte die Schuhe vor der Tür __ziehen!', ['aus', 'ver', 'zer'], 'aus'],
        ].map(([s, o, r]) => luecke('Welche Vorsilbe passt?', s, o, r, `Richtig: ${ersetze(s, r)} Die Vorsilbe verändert die Bedeutung des Zeitworts.`)) },
        { id: 'd2-vorsilben-gegenteile', titel: 'Gegenteile mit Vorsilben', erzeuge: h => (
          { typ: 'paare', frage: 'Verbinde die Gegenteile.', paare: h.einige([
            ['aufmachen', 'zumachen'], ['einsteigen', 'aussteigen'], ['anziehen', 'ausziehen'], ['einpacken', 'auspacken'], ['einschalten', 'ausschalten'],
            ['ankommen', 'abfahren'], ['aufsteigen', 'absteigen'], ['einatmen', 'ausatmen'], ['einschlafen', 'aufwachen'], ['zunehmen', 'abnehmen'],
          ], 4), hilfe: 'Oft ändert schon die Vorsilbe die Bedeutung ins Gegenteil: einsteigen – aussteigen.' }
        ) },
        { id: 'd2-vorsilben-bauen', titel: 'Zeitwörter bauen', aufgaben: [
          ['auf', 'räumen'], ['ab', 'schreiben'], ['vor', 'lesen'], ['mit', 'spielen'], ['ein', 'kaufen'], ['aus', 'packen'], ['ver', 'stecken'],
          ['zer', 'reißen'], ['an', 'rufen'], ['weg', 'laufen'], ['auf', 'stehen'], ['be', 'malen'], ['er', 'zählen'], ['zu', 'hören'],
          ['ver', 'kaufen'], ['ein', 'schlafen'],
        ].map(([v, z]) => ({ typ: 'eingabe', frage: `Bau ein Zeitwort: ${v} + ${z}`, tastatur: 'text', loesung: v + z, hilfe: `Die Vorsilbe kommt vorne dazu: ${v + z}` })) },
      ],
    });

    themaVor(K2, 'd2-schreibwerkstatt', {
      id: 'd2-textsorten', titel: 'Einladung, Liste & Co.', symbol: '📋', bereich: 'Verfassen von Texten',
      uebungen: [
        { id: 'd2-textsorten-einladung', titel: 'Eine Einladung schreiben', aufgaben: [
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'In eine Einladung gehört, wann das Fest ist.', richtig: true, hilfe: 'Die Gäste müssen wissen: Wann? Wo? Was? Wer lädt ein?' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'In eine Einladung gehört, wo das Fest stattfindet.', richtig: true, hilfe: 'Die Gäste müssen wissen: Wann? Wo? Was? Wer lädt ein?' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'In eine Einladung gehört, was es gestern zum Mittagessen gab.', richtig: false, hilfe: 'Das brauchen die Gäste nicht zu wissen. Wichtig sind: Wann? Wo? Was? Wer lädt ein?' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'In einer Einladung steht, wer einlädt.', richtig: true, hilfe: 'Am Ende steht dein Name, damit die Gäste wissen, von wem die Einladung ist.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'In einer Einladung muss deine Lieblingsfarbe stehen.', richtig: false, hilfe: 'Wichtig sind: Wann? Wo? Was? Wer lädt ein?' },
          wahl('Was fehlt in dieser Einladung? „Liebe Mia, ich lade dich zu meiner Geburtstagsfeier ein. Wir feiern bei mir zu Hause in der Gartengasse 5. Dein Tim“',
            ['Wann ist die Feier?', 'Wo ist die Feier?', 'Wer lädt ein?'], 'Wann ist die Feier?', 'Tim hat vergessen, den Tag und die Uhrzeit zu schreiben.'),
          wahl('Was fehlt in dieser Einladung? „Liebe Lena, am Samstag um 15 Uhr feiere ich meinen Geburtstag. Bitte komm! Deine Emma“',
            ['Wo ist die Feier?', 'Wann ist die Feier?', 'Wer lädt ein?'], 'Wo ist die Feier?', 'Emma hat vergessen zu schreiben, wo gefeiert wird.'),
          wahl('Was fehlt in dieser Einladung? „Hallo Ali! Komm am Freitag um 14 Uhr zu meinem Faschingsfest in den Turnsaal der Schule.“',
            ['Wer lädt ein?', 'Wann ist das Fest?', 'Wo ist das Fest?'], 'Wer lädt ein?', 'Der Name fehlt – Ali weiß nicht, von wem die Einladung ist.'),
          { typ: 'sortieren', frage: 'Bring die Einladung in die richtige Reihenfolge.',
            elemente: ['Liebe Oma,', 'ich lade dich zu unserem Schulfest ein.', 'Es ist am Freitag um 16 Uhr im Schulhof.', 'Ich freue mich auf dich!', 'Deine Mia'],
            hilfe: 'Zuerst die Anrede, dann worum es geht, wann und wo, dann ein netter Satz und zum Schluss der Name.' },
          wahl('Wie beginnt eine Einladung an deine Freundin Lena?', ['Liebe Lena,', 'Tschüss Lena,', 'Gute Nacht, Lena,'], 'Liebe Lena,', 'Eine Einladung beginnt mit einer Anrede: Liebe Lena, / Lieber Tim,'),
          wahl('Welcher Satz passt am besten an das Ende einer Einladung?', ['Ich freue mich auf dich!', 'Es war einmal ein Fest.', 'Wann ist das Fest?'], 'Ich freue mich auf dich!',
            'Am Ende steht oft ein freundlicher Satz und dann dein Name.'),
          frei('Schreib eine Einladung zu deinem Geburtstag. Denk an: Wer? Wann? Wo? Was?', '🎂✉️', 15),
          frei('Lade deine Klasse zu einem Picknick im Park ein.', '🧺🌳', 15),
          frei('Lade Oma und Opa zu einem Frühstück am Sonntag ein.', '🥐☕', 15),
          frei('Glutti lädt alle Lernmons zu einem Lagerfeuer ein. Schreib die Einladung.', '🔥✉️', 15),
          frei('Schreib eine Einladung zu einem Laternenfest.', '🏮', 15),
        ] },
        { id: 'd2-textsorten-liste', titel: 'Listen schreiben', aufgaben: [
          { typ: 'zuordnen', frage: 'Einkaufsliste oder Packliste für den Ausflug?', gruppen: ['Einkaufsliste', 'Packliste'],
            elemente: [['Milch', 'Einkaufsliste'], ['Mehl', 'Einkaufsliste'], ['Eier', 'Einkaufsliste'], ['Regenjacke', 'Packliste'], ['Trinkflasche', 'Packliste'], ['Kappe', 'Packliste']],
            hilfe: 'Auf die Einkaufsliste kommt, was man im Geschäft kauft. Auf die Packliste kommt, was in den Rucksack muss.' },
          wahl('Wie schreibt man eine Liste?', ['Wörter untereinander, ohne ganze Sätze', 'als lange Geschichte', 'wie einen Brief mit Anrede'], 'Wörter untereinander, ohne ganze Sätze',
            'Eine Liste ist kurz: ein Wort oder ein paar Wörter pro Zeile.'),
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'In einer Liste schreibt man die Dinge untereinander.', richtig: true, hilfe: 'So sieht man alles auf einen Blick.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Eine Einkaufsliste braucht eine Anrede wie „Liebe Mama“.', richtig: false, hilfe: 'Eine Liste braucht keine Anrede – nur die Dinge, die man braucht.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Wenn man etwas erledigt hat, kann man es auf der Liste abhaken.', richtig: true, hilfe: 'Abhaken hilft, nichts zu vergessen.' },
          wahl('Was passt nicht auf die Einkaufsliste für einen Kuchen?', ['Mehl', 'Zucker', 'Eier', 'Schuhe'], 'Schuhe', 'Schuhe braucht man nicht zum Backen.'),
          wahl('Was passt nicht auf die Packliste fürs Schwimmbad?', ['Badehose', 'Handtuch', 'Sonnencreme', 'Schneeschaufel'], 'Schneeschaufel', 'Eine Schneeschaufel braucht man im Schwimmbad nicht.'),
          wahl('Was passt nicht auf die Liste „Schulsachen“?', ['Heft', 'Lineal', 'Bleistift', 'Kochtopf'], 'Kochtopf', 'Ein Kochtopf gehört in die Küche, nicht in die Schultasche.'),
          wahl('Was passt nicht auf die Liste „Das brauchen wir für die Geburtstagsfeier“?', ['Luftballons', 'Kerzen', 'Torte', 'Winterreifen'], 'Winterreifen', 'Winterreifen braucht man nicht für eine Feier.'),
          { typ: 'sortieren', frage: 'Ordne die Einkaufsliste nach dem ABC.', elemente: ['Apfel', 'Brot', 'Milch', 'Topfen', 'Zucker'], hilfe: 'Schau auf den ersten Buchstaben: A, B, M, T, Z.' },
          frei('Schreib eine Einkaufsliste für ein gesundes Frühstück.', '🛒', 5),
          frei('Schreib eine Packliste für einen Tag am See.', '🏖️🎒', 5),
          frei('Schreib eine Liste mit fünf Dingen, die dich froh machen.', '😊', 5),
          frei('Schreib eine Wunschliste für deinen Geburtstag.', '🎁', 5),
          frei('Was brauchst du, um einen Schneemann zu bauen? Schreib eine Liste.', '⛄', 5),
          frei('Moosi macht einen Ausflug in den Wald. Schreib eine Packliste für Moosi.', '🌲🎒', 5),
        ] },
        { id: 'd2-textsorten-steckbrief', titel: 'Einen Steckbrief schreiben', aufgaben: [
          { typ: 'zuordnen', frage: 'Steckbrief vom Igel: Wohin gehört die Angabe?', gruppen: ['Aussehen', 'Lebensraum', 'Nahrung', 'Besonderes'],
            elemente: [['braune Stacheln', 'Aussehen'], ['Hecken und Gärten', 'Lebensraum'], ['Schnecken und Käfer', 'Nahrung'], ['hält Winterschlaf', 'Besonderes']],
            hilfe: 'Aussehen: Wie sieht er aus? Lebensraum: Wo lebt er? Nahrung: Was frisst er? Besonderes: Was ist bemerkenswert?' },
          { typ: 'zuordnen', frage: 'Steckbrief vom Eichhörnchen: Wohin gehört die Angabe?', gruppen: ['Aussehen', 'Lebensraum', 'Nahrung', 'Besonderes'],
            elemente: [['rotbraunes Fell, buschiger Schwanz', 'Aussehen'], ['Wald und Park', 'Lebensraum'], ['Nüsse und Samen', 'Nahrung'], ['versteckt Vorräte für den Winter', 'Besonderes']],
            hilfe: 'Aussehen: Wie sieht es aus? Lebensraum: Wo lebt es? Nahrung: Was frisst es? Besonderes: Was ist bemerkenswert?' },
          wahl('Was gehört nicht in einen Steckbrief über dich?', ['Name', 'Alter', 'Lieblingsessen', 'das Märchen vom Rotkäppchen'], 'das Märchen vom Rotkäppchen',
            'Ein Steckbrief enthält kurze Angaben über dich, keine Geschichten.'),
          wahl('Wie schreibt man einen Steckbrief?', ['kurz, in Stichwörtern', 'als lange Geschichte', 'mit „Es war einmal“'], 'kurz, in Stichwörtern',
            'Ein Steckbrief ist kurz und übersichtlich.'),
          wahl('Welche Zeile passt in einen Steckbrief über den Igel?', ['Nahrung: Insekten, Schnecken, Würmer', 'Ich mag den Igel sehr, weil er süß ist.', 'Gestern habe ich einen Igel gesehen.'],
            'Nahrung: Insekten, Schnecken, Würmer', 'Im Steckbrief stehen kurze Sachangaben, keine Erlebnisse.'),
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'In einem Steckbrief stehen die wichtigsten Angaben kurz und übersichtlich.', richtig: true, hilfe: 'Genau, ein Steckbrief ist kurz.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Ein Steckbrief beginnt mit „Es war einmal“.', richtig: false, hilfe: '„Es war einmal“ steht am Anfang von Märchen, nicht im Steckbrief.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'In einem Steckbrief schreibt man meistens Stichwörter statt ganzer Sätze.', richtig: true, hilfe: 'Stichwörter machen den Steckbrief kurz.' },
          { typ: 'lesen', titel: 'Steckbrief: Glutti', text: 'Name: Glutti\n\nArt: Feuer-Lernmon\n\nAussehen: klein, rund, orange, mit einer kleinen Flamme auf dem Kopf\n\nLieblingsessen: gebratene Maroni\n\nBesonderes: wird ganz warm, wenn er lacht',
            fragen: [
              wahl('Was isst Glutti am liebsten?', ['gebratene Maroni', 'Eis', 'Fisch'], 'gebratene Maroni'),
              wahl('Welche Farbe hat Glutti?', ['orange', 'blau', 'grün'], 'orange'),
              { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Glutti wird kalt, wenn er lacht.', richtig: false },
            ] },
          frei('Schreib einen Steckbrief über dich: Name, Alter, Wohnort, Hobbys, Lieblingsessen.', '🪪', 10),
          frei('Schreib einen Steckbrief über dein Lieblingstier.', '🐾', 10),
          frei('Erfinde ein Lernmon und schreib einen Steckbrief dazu.', '👾', 10),
          frei('Schreib einen Steckbrief über deine Freundin oder deinen Freund.', '🤝', 10),
          frei('Schreib einen Steckbrief über einen Baum oder eine Blume.', '🌳', 10),
        ] },
      ],
    });

    themaVor(K2, 'd2-hoerdiktat', {
      id: 'd2-blitzlesen', titel: 'Blitzlesen', symbol: '⚡', bereich: 'Lesen',
      uebungen: [
        blitzUebung('d2-blitzlesen-leicht', 'Wörter', [
          ['Jänner', 'Juni', 'Juli', 'Jause'], ['Montag', 'Mittag', 'Monat', 'Mond'], ['Freund', 'Freude', 'Feuer', 'fremd'], ['fahren', 'führen', 'fallen', 'fangen'],
          ['Straße', 'Strauß', 'Strand', 'Strom'], ['Wasser', 'Wetter', 'Messer', 'Wecker'], ['heute', 'Leute', 'Beute', 'heuer'], ['vier', 'viel', 'vor', 'von'],
          ['wir', 'wie', 'wer', 'was'], ['Uhr', 'Ohr', 'Ufer', 'Uhu'], ['Bär', 'Beere', 'Bart', 'Berg'], ['Hemd', 'Hand', 'Heft', 'Herd'], ['Zahn', 'Zahl', 'Zaun', 'zehn'],
        ], 900),
        blitzUebung('d2-blitzlesen-mittel', 'Längere Wörter', [
          ['Kalender', 'Kasten', 'Kartoffel', 'Karotte'], ['Fenster', 'Feuer', 'Ferien', 'Futter'], ['Schwester', 'Schwein', 'Schwamm', 'Schnee'],
          ['Sessel', 'Semmel', 'Sieb', 'Segel'], ['spielen', 'spüren', 'spannen', 'sparen'], ['schlafen', 'schlagen', 'schaffen', 'schälen'],
          ['Marille', 'Marmelade', 'Maschine', 'Mantel'], ['Topfen', 'Tropfen', 'Topf', 'Torte'], ['Feber', 'Februar', 'Fehler', 'Felder'],
          ['Donnerstag', 'Dienstag', 'Sonntag', 'Samstag'], ['Mittwoch', 'Mittag', 'Mitternacht', 'Mitte'],
        ], 900),
        blitzUebung('d2-blitzlesen-schwer', 'Lange Wörter', [
          ['Geburtstag', 'Geschwister', 'Geschenke', 'Gespräche'], ['Schmetterling', 'Schneeglöckchen', 'Schaukelpferd', 'Schokolade'],
          ['Weihnachten', 'Weihnachtsbaum', 'Wanderung', 'Wasserfall'], ['Feuerwehr', 'Feuerwerk', 'Feuerzeug', 'Fernseher'],
          ['Kindergarten', 'Kinderzimmer', 'Kinderwagen', 'Kinderlied'], ['Hubschrauber', 'Handschuhe', 'Hausschuhe', 'Haustiere'],
          ['Frühling', 'Frühstück', 'Freitag', 'Freundin'], ['Tiergarten', 'Tierarzt', 'Tischtennis', 'Taschenlampe'],
          ['Zahnbürste', 'Zitrone', 'Zuckerl', 'Zwiebel'], ['Spielplatz', 'Spaziergang', 'Sportplatz', 'Sparschwein'], ['Badewanne', 'Bauernhof', 'Bahnhof', 'Bäckerei'],
        ], 900),
      ],
    });

    // -------------------------------------------------------------------
    // 3. KLASSE
    // -------------------------------------------------------------------
    // [Grundform, Mitvergangenheit (ich), Mittelwort, Hilfszeitwort, Art]
    const STARK_SCHWACH = [
      ['spielen', 'spielte', 'gespielt', 'habe', 'schwach'], ['lachen', 'lachte', 'gelacht', 'habe', 'schwach'], ['malen', 'malte', 'gemalt', 'habe', 'schwach'],
      ['kochen', 'kochte', 'gekocht', 'habe', 'schwach'], ['bauen', 'baute', 'gebaut', 'habe', 'schwach'], ['lernen', 'lernte', 'gelernt', 'habe', 'schwach'],
      ['machen', 'machte', 'gemacht', 'habe', 'schwach'], ['kaufen', 'kaufte', 'gekauft', 'habe', 'schwach'], ['holen', 'holte', 'geholt', 'habe', 'schwach'],
      ['putzen', 'putzte', 'geputzt', 'habe', 'schwach'], ['tanzen', 'tanzte', 'getanzt', 'habe', 'schwach'], ['wohnen', 'wohnte', 'gewohnt', 'habe', 'schwach'],
      ['sagen', 'sagte', 'gesagt', 'habe', 'schwach'], ['hüpfen', 'hüpfte', 'gehüpft', 'bin', 'schwach'], ['zeigen', 'zeigte', 'gezeigt', 'habe', 'schwach'],
      ['fragen', 'fragte', 'gefragt', 'habe', 'schwach'],
      ['singen', 'sang', 'gesungen', 'habe', 'stark'], ['laufen', 'lief', 'gelaufen', 'bin', 'stark'], ['schreiben', 'schrieb', 'geschrieben', 'habe', 'stark'],
      ['trinken', 'trank', 'getrunken', 'habe', 'stark'], ['fahren', 'fuhr', 'gefahren', 'bin', 'stark'], ['lesen', 'las', 'gelesen', 'habe', 'stark'],
      ['schwimmen', 'schwamm', 'geschwommen', 'bin', 'stark'], ['gehen', 'ging', 'gegangen', 'bin', 'stark'], ['finden', 'fand', 'gefunden', 'habe', 'stark'],
      ['fliegen', 'flog', 'geflogen', 'bin', 'stark'], ['rufen', 'rief', 'gerufen', 'habe', 'stark'], ['schlafen', 'schlief', 'geschlafen', 'habe', 'stark'],
      ['essen', 'aß', 'gegessen', 'habe', 'stark'], ['sehen', 'sah', 'gesehen', 'habe', 'stark'], ['springen', 'sprang', 'gesprungen', 'bin', 'stark'],
      ['helfen', 'half', 'geholfen', 'habe', 'stark'], ['nehmen', 'nahm', 'genommen', 'habe', 'stark'], ['geben', 'gab', 'gegeben', 'habe', 'stark'],
    ];
    const STARK_HILFE = 'Schwache Zeitwörter bekommen in der Mitvergangenheit -te (spielen – spielte – gespielt). Starke Zeitwörter ändern den Selbstlaut (singen – sang – gesungen).';
    const ZUS_ADJ = [
      ['so weiß wie Schnee', 'schneeweiß'], ['so kalt wie Eis', 'eiskalt'], ['so schnell wie der Blitz', 'blitzschnell'], ['so süß wie Zucker', 'zuckersüß'],
      ['so leicht wie eine Feder', 'federleicht'], ['so hart wie Stein', 'steinhart'], ['so groß wie ein Riese', 'riesengroß'], ['so gelb wie eine Zitrone', 'zitronengelb'],
      ['so grün wie Gras', 'grasgrün'], ['so blau wie der Himmel', 'himmelblau'], ['so schwarz wie Pech', 'pechschwarz'], ['so stark wie ein Bär', 'bärenstark'],
      ['so still wie ein Mäuschen', 'mäuschenstill'], ['so rund wie eine Kugel', 'kugelrund'], ['so klar wie Glas', 'glasklar'], ['so glatt wie ein Spiegel', 'spiegelglatt'],
      ['so weich wie Butter', 'butterweich'], ['so rot wie Feuer', 'feuerrot'], ['so trocken wie ein Knochen', 'knochentrocken'], ['so müde wie ein Hund', 'hundemüde'],
      ['so scharf wie ein Messer', 'messerscharf'],
    ];
    const VORSILBE_BEDEUTUNG = [
      ['verlieren', 'etwas nicht mehr finden'], ['zerbrechen', 'in Stücke gehen'], ['entdecken', 'etwas Neues finden'], ['erklären', 'etwas verständlich machen'],
      ['vorlesen', 'anderen etwas laut lesen'], ['bemalen', 'Farbe auf etwas machen'], ['verschwinden', 'nicht mehr zu sehen sein'], ['missverstehen', 'etwas falsch verstehen'],
      ['abschreiben', 'etwas genau kopieren'], ['entkommen', 'davonlaufen können'], ['verstecken', 'etwas an einen geheimen Ort tun'], ['erwachen', 'munter werden'],
    ];

    themaVor(K3, 'd3-hoerdiktat', {
      id: 'd3-fuerwoerter', titel: 'Fürwörter', symbol: '👉', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd3-fuerwoerter-finden', titel: 'Persönliche Fürwörter finden', aufgaben: [
          ['Ich male heute ein Bild.', ['Ich']], ['Kommst du morgen mit?', ['du']], ['Er spielt Fußball.', ['Er']], ['Sie liest gern Bücher.', ['Sie']],
          ['Es regnet den ganzen Tag.', ['Es']], ['Wir fahren nach Linz.', ['Wir']], ['Habt ihr Hunger?', ['ihr']], ['Der Hund bellt, weil er Angst hat.', ['er']],
          ['Die Kinder lachen, denn sie sind fröhlich.', ['sie']], ['Tim und ich bauen eine Burg.', ['ich']], ['Oma backt, und wir helfen ihr.', ['wir', 'ihr']],
          ['Glutti wärmt uns die Hände.', ['uns']], ['Kannst du mir helfen?', ['du', 'mir']], ['Ich sehe dich.', ['Ich', 'dich']], ['Wir schenken euch Kekse.', ['Wir', 'euch']],
          ['Das Pferd ist müde, es will schlafen.', ['es']],
        ].map(markiere('Tipp alle persönlichen Fürwörter an.', 'Persönliche Fürwörter: ich, du, er, sie, es, wir, ihr – auch mir, mich, dir, dich, ihm, ihn, uns, euch.')) },
        { id: 'd3-fuerwoerter-ersetzen', titel: 'Welches Fürwort passt?', aufgaben: [
          ['Lena und ich spielen. __ spielen im Garten.', ['Wir', 'Ihr', 'Sie'], 'Wir'], ['Tim und du, __ seid heute dran.', ['ihr', 'wir', 'sie'], 'ihr'],
          ['Die Kinder singen. __ singen ein Lied.', ['Sie', 'Wir', 'Es'], 'Sie'], ['Der Zug kommt. __ hat Verspätung.', ['Er', 'Sie', 'Es'], 'Er'],
          ['Die Sonne scheint. __ wärmt die Erde.', ['Sie', 'Er', 'Es'], 'Sie'], ['Das Kind weint. __ hat sich wehgetan.', ['Es', 'Er', 'Sie'], 'Es'],
          ['Mama und Papa kochen. __ machen Knödel.', ['Sie', 'Wir', 'Ihr'], 'Sie'], ['Ich gebe dem Hund einen Knochen. Ich gebe __ einen Knochen.', ['ihm', 'ihn', 'ihr'], 'ihm'],
          ['Ich sehe die Katze. Ich sehe __.', ['sie', 'ihr', 'ihm'], 'sie'], ['Ich rufe den Hund. Ich rufe __.', ['ihn', 'ihm', 'er'], 'ihn'],
          ['Wir helfen der Oma. Wir helfen __.', ['ihr', 'sie', 'ihm'], 'ihr'], ['Ich danke dem Lehrer. Ich danke __.', ['ihm', 'ihn', 'er'], 'ihm'],
          ['Mia besucht ihre Freunde. Mia besucht __.', ['sie', 'ihnen', 'euch'], 'sie'], ['Tim schenkt den Kindern Zuckerl. Tim schenkt __ Zuckerl.', ['ihnen', 'sie', 'euch'], 'ihnen'],
          ['Das Buch ist spannend. Ich lese __ gern.', ['es', 'ihn', 'ihm'], 'es'], ['Der Ball ist weg. Hast du __ gesehen?', ['ihn', 'ihm', 'er'], 'ihn'],
        ].map(([s, o, r]) => luecke('Welches Fürwort passt?', s, o, r, `Richtig: ${ersetze(s, r)}`)) },
        { id: 'd3-fuerwoerter-besitz', titel: 'mein, dein, sein …', aufgaben: [
          ['Ich habe einen Hund. Das ist __ Hund.', ['mein', 'dein', 'sein'], 'mein'], ['Du hast eine Katze. Das ist __ Katze.', ['deine', 'meine', 'seine'], 'deine'],
          ['Tim hat ein Fahrrad. Das ist __ Fahrrad.', ['sein', 'ihr', 'mein'], 'sein'], ['Lena hat eine Puppe. Das ist __ Puppe.', ['ihre', 'seine', 'deine'], 'ihre'],
          ['Wir haben einen Garten. Das ist __ Garten.', ['unser', 'euer', 'ihr'], 'unser'], ['Ihr habt ein Zelt. Das ist __ Zelt.', ['euer', 'unser', 'sein'], 'euer'],
          ['Die Kinder haben einen Ball. Das ist __ Ball.', ['ihr', 'sein', 'unser'], 'ihr'], ['Glutti hat eine Flamme. Das ist __ Flamme.', ['seine', 'ihre', 'deine'], 'seine'],
          ['Ich habe neue Schuhe. Das sind __ Schuhe.', ['meine', 'mein', 'meiner'], 'meine'], ['Oma hat einen Schal. Das ist __ Schal.', ['ihr', 'sein', 'dein'], 'ihr'],
          ['Du hast ein Heft. Das ist __ Heft.', ['dein', 'mein', 'euer'], 'dein'], ['Wir haben eine Lehrerin. Das ist __ Lehrerin.', ['unsere', 'eure', 'deine'], 'unsere'],
          ['Ihr habt zwei Hunde. Das sind __ Hunde.', ['eure', 'unsere', 'seine'], 'eure'], ['Das Pferd hat einen Stall. Das ist __ Stall.', ['sein', 'ihr', 'unser'], 'sein'],
          ['Die Katze hat ein Körbchen. Das ist __ Körbchen.', ['ihr', 'sein', 'euer'], 'ihr'], ['Papa hat eine Uhr. Das ist __ Uhr.', ['seine', 'ihre', 'meine'], 'seine'],
        ].map(([s, o, r]) => luecke('Wem gehört es? Welches Fürwort passt?', s, o, r,
          `Richtig: ${ersetze(s, r)} Besitzanzeigende Fürwörter: mein, dein, sein, ihr, unser, euer.`)) },
      ],
    });

    themaVor(K3, 'd3-hoerdiktat', {
      id: 'd3-vorsilben', titel: 'Vorsilben bei Verben', symbol: '🧩', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd3-vorsilben-luecke', titel: 'ver-, be-, ent-, er- …', aufgaben: [
          ['Ich habe mich im Wald __laufen.', ['ver', 'vor', 'zer'], 'ver'], ['Die Lehrerin will uns ein Lied __singen.', ['vor', 'ver', 'be'], 'vor'],
          ['Der Vogel will aus dem Käfig __kommen.', ['ent', 'be', 'zer'], 'ent'], ['Der Sturm wird das Zelt __reißen.', ['zer', 'be', 'er'], 'zer'],
          ['Kannst du mir den Weg __klären?', ['er', 'zer', 'ent'], 'er'], ['Ich will den Brief gleich __antworten.', ['be', 'ver', 'ent'], 'be'],
          ['Die Blumen werden ohne Wasser __welken.', ['ver', 'be', 'zer'], 'ver'], ['Der Zauberer lässt den Hasen __schwinden.', ['ver', 'be', 'ab'], 'ver'],
          ['Wir wollen die Ostereier bunt __malen.', ['be', 'zer', 'ent'], 'be'], ['Ich will meinen Fehler __bessern.', ['ver', 'zer', 'ent'], 'ver'],
          ['Ich darf meine Hausübung nicht __gessen.', ['ver', 'be', 'ent'], 'ver'], ['Mama muss die Wäsche __hängen.', ['auf', 'ver', 'zer'], 'auf'],
          ['Ich möchte dir eine Geschichte __zählen.', ['er', 'ver', 'zer'], 'er'], ['Der Hund will die Katze __jagen.', ['ver', 'be', 'ent'], 'ver'],
          ['Wir wollen die Kerzen __blasen.', ['aus', 'ver', 'be'], 'aus'], ['Bitte nicht das Bild __knittern!', ['zer', 'er', 'ent'], 'zer'],
        ].map(([s, o, r]) => luecke('Welche Vorsilbe passt?', s, o, r, `Richtig: ${ersetze(s, r)} Die Vorsilbe verändert die Bedeutung des Verbs.`)) },
        { id: 'd3-vorsilben-memory', titel: 'Was bedeutet das?', erzeuge: h => (
          { typ: 'memory', frage: 'Finde die Paare: Verb und Bedeutung.', paare: h.einige(VORSILBE_BEDEUTUNG, 4),
            hilfe: 'Achte auf die Vorsilbe: ver-lieren, zer-brechen, ent-decken …' }
        ) },
        { id: 'd3-vorsilben-schreiben', titel: 'Verben mit Vorsilben schreiben', aufgaben: [
          ['ver', 'stecken', 'Die Kinder wollen sich hinter dem Baum', '.'], ['be', 'suchen', 'Morgen wollen wir Oma', '.'],
          ['ent', 'decken', 'Im Wald kann man viele Tiere', '.'], ['er', 'kennen', 'Kannst du die Melodie', '?'],
          ['zer', 'schneiden', 'Papa will das Papier', '.'], ['vor', 'lesen', 'Ich darf heute die Geschichte', '.'],
          ['ab', 'schreiben', 'Wir sollen den Text von der Tafel', '.'], ['ver', 'kaufen', 'Der Bauer will seine Äpfel', '.'],
          ['be', 'kommen', 'Zum Geburtstag möchte ich ein Buch', '.'], ['ent', 'schuldigen', 'Ich möchte mich bei dir', '.'],
          ['er', 'leben', 'In den Ferien will ich viel', '.'], ['an', 'malen', 'Wir wollen den Zaun', '.'],
          ['aus', 'ruhen', 'Nach dem Laufen muss ich mich', '.'], ['mit', 'bringen', 'Darf ich meinen Freund', '?'],
          ['ver', 'sprechen', 'Das kann ich dir nicht', '.'], ['zu', 'hören', 'Ihr sollt gut', '!'],
        ].map(([v, z, vor, nach]) => ({ typ: 'eingabe', frage: `Bilde das Verb mit der Vorsilbe „${v}-“: ${v} + ${z}`, vor, nach, tastatur: 'text', loesung: v + z,
          hilfe: `Richtig: ${vor} ${v + z}${nach}` })) },
      ],
    });

    themaVor(K3, 'd3-hoerdiktat', {
      id: 'd3-verben', titel: 'Starke, schwache Verben', symbol: '💪', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd3-verben-sortieren', titel: 'Stark oder schwach?', erzeuge: h => {
          const e = h.einige(STARK_SCHWACH.filter(x => x[4] === 'stark'), 3).concat(h.einige(STARK_SCHWACH.filter(x => x[4] === 'schwach'), 3)).map(x => [x[0], x[4]]);
          return { typ: 'zuordnen', frage: 'Stark oder schwach? Bilde in Gedanken die Mitvergangenheit (ich …).', gruppen: ['stark', 'schwach'], elemente: h.mischen(e), hilfe: STARK_HILFE };
        } },
        { id: 'd3-verben-mitvergangenheit', titel: 'Die Mitvergangenheit', erzeuge: h => {
          const [g, mv, p, , art] = h.waehle(STARK_SCHWACH), stamm = g.replace(/en$/, '');
          const falsch = art === 'stark' ? stamm + 'te' : stamm + 't';
          return luecke(`Wie heißt die Mitvergangenheit von „${g}“?`, 'ich __', [mv, falsch, p], mv, `Richtig: ich ${mv} – ${g} ist ein ${art}es Verb. ${STARK_HILFE}`);
        } },
        { id: 'd3-verben-mittelwort', titel: 'Die Vergangenheit', erzeuge: h => {
          const [g, mv, p, hz, art] = h.waehle(STARK_SCHWACH), stamm = g.replace(/en$/, '');
          const falsch = art === 'stark' ? 'ge' + stamm + 't' : 'ge' + stamm + 'en';
          return luecke(`Wie heißt die Vergangenheit von „${g}“?`, `ich ${hz} __`, [p, falsch, mv], p, `Richtig: ich ${hz} ${p}. ${STARK_HILFE}`);
        } },
      ],
    });

    themaVor(K3, 'd3-hoerdiktat', {
      id: 'd3-adjzusammen', titel: 'Adjektive bauen', symbol: '❄️', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd3-adjzusammen-schreiben', titel: 'So … wie …', aufgaben: ZUS_ADJ.map(([v, r]) => ({ typ: 'eingabe', frage: `Schreib es als ein Wort: ${v}`, tastatur: 'text', loesung: r,
          hilfe: `${v} → ${r}. Zusammengesetzte Adjektive schreibt man zusammen und klein.` })) },
        { id: 'd3-adjzusammen-memory', titel: 'Adjektiv-Memory', erzeuge: h => (
          { typ: 'memory', frage: 'Finde die Paare!', paare: h.einige(ZUS_ADJ, 5), hilfe: 'so weiß wie Schnee → schneeweiß' }
        ) },
        { id: 'd3-adjzusammen-luecke', titel: 'Das passt!', aufgaben: [
          ['Nach der langen Wanderung bin ich __.', ['hundemüde', 'zuckersüß', 'glasklar'], 'hundemüde'],
          ['Im Winter ist das Wasser im See __.', ['eiskalt', 'feuerrot', 'butterweich'], 'eiskalt'],
          ['Die Straße ist voller Eis und __.', ['spiegelglatt', 'federleicht', 'zitronengelb'], 'spiegelglatt'],
          ['Der Gepard ist __.', ['blitzschnell', 'steinhart', 'mäuschenstill'], 'blitzschnell'],
          ['Das Brot von letzter Woche ist __.', ['steinhart', 'butterweich', 'himmelblau'], 'steinhart'],
          ['Während der Probe ist die Klasse __.', ['mäuschenstill', 'bärenstark', 'kugelrund'], 'mäuschenstill'],
          ['Nach dem großen Essen ist mein Bauch __.', ['kugelrund', 'glasklar', 'pechschwarz'], 'kugelrund'],
          ['In der Nacht ohne Licht ist es __.', ['pechschwarz', 'schneeweiß', 'grasgrün'], 'pechschwarz'],
          ['Die Wiese im Frühling ist __.', ['grasgrün', 'feuerrot', 'pechschwarz'], 'grasgrün'],
          ['Das Wasser im Bergsee ist __.', ['glasklar', 'steinhart', 'hundemüde'], 'glasklar'],
          ['Die Zuckerwatte ist __ und süß.', ['federleicht', 'steinhart', 'eiskalt'], 'federleicht'],
          ['Der Gewichtheber ist __.', ['bärenstark', 'federleicht', 'mäuschenstill'], 'bärenstark'],
          ['Der frische Schnee ist __.', ['schneeweiß', 'pechschwarz', 'grasgrün'], 'schneeweiß'],
          ['Die Erdbeeren sind reif und __.', ['zuckersüß', 'steinhart', 'eiskalt'], 'zuckersüß'],
          ['Der neue Pullover ist __.', ['butterweich', 'messerscharf', 'steinhart'], 'butterweich'],
          ['Vorsicht, die Glasscherbe ist __!', ['messerscharf', 'butterweich', 'federleicht'], 'messerscharf'],
          ['Nach dem Sommer ohne Regen ist der Boden __.', ['knochentrocken', 'butterweich', 'glasklar'], 'knochentrocken'],
        ].map(([s, o, r]) => luecke('Welches Adjektiv passt?', s, o, r, `Richtig: ${ersetze(s, r)}`)) },
      ],
    });

    themaVor(K3, 'd3-hoerdiktat', {
      id: 'd3-rede', titel: 'Wörtliche Rede', symbol: '💬', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd3-rede-begleitsatz', titel: 'Wo steht der Begleitsatz?', aufgaben: [
          ['Mia sagt: „Ich habe heute Geburtstag.“', 'vorne'], ['„Komm schnell her!“, ruft Papa.', 'hinten'], ['„Morgen“, sagt Oma, „backen wir einen Kuchen.“', 'eingeschoben'],
          ['Der Lehrer fragt: „Wer hat die Hausübung?“', 'vorne'], ['„Ich bin müde“, gähnt Tim.', 'hinten'], ['„Wenn es schneit“, meint Lena, „bauen wir einen Schneemann.“', 'eingeschoben'],
          ['Glutti flüstert: „Mir ist ein bisschen kalt.“', 'vorne'], ['„Wo ist mein Schal?“, fragt Ali.', 'hinten'], ['„Heute“, erzählt Mama, „war im Büro viel los.“', 'eingeschoben'],
          ['Zappel jubelt: „Ich habe gewonnen!“', 'vorne'], ['„Das schmeckt herrlich“, sagt Opa.', 'hinten'], ['„Kommst du“, fragt Emma, „heute zu mir?“', 'eingeschoben'],
          ['Die Ärztin sagt: „Du bist bald wieder gesund.“', 'vorne'], ['„Pass auf!“, warnt Tropfi.', 'hinten'], ['„Im Sommer“, verspricht Papa, „fahren wir ans Meer.“', 'eingeschoben'],
        ].map(([s, r]) => wahl(`Wo steht der Begleitsatz? ${s}`, ['vorne', 'hinten', 'eingeschoben'], r,
          'Der Begleitsatz sagt, wer spricht. Er kann vor der Rede, nach der Rede oder mitten in der Rede (eingeschoben) stehen.', { fest: true })) },
        { id: 'd3-rede-zeichen', titel: 'Satzzeichen setzen', aufgaben: [
          ['„Morgen“__ sagt Mia, „gehen wir baden.“', [',', ':', '.'], ','], ['„Morgen“, sagt Mia__ „gehen wir baden.“', [',', ':', '.'], ','],
          ['„Ich glaube“, meint Tim, „es regnet bald__“', ['.', ',', ':'], '.'], ['„Wenn du willst“, sagt Oma, „lese ich dir vor__“', ['.', ',', ':'], '.'],
          ['„Hast du“, fragt Lena, „meine Mütze gesehen__“', ['?', '.', ','], '?'], ['„Schnell“, ruft Papa, „der Bus kommt__“', ['!', ',', ':'], '!'],
          ['Papa sagt__ „Heute gibt es Knödel.“', [':', ',', '.'], ':'], ['„Ich komme gleich“__ ruft Ali.', [',', '.', ':'], ','],
          ['„Kommst du mit__“, fragt Mia.', ['?', '.', ','], '?'], ['„Im Wald“__ erzählt Moosi, „wohnen viele Tiere.“', [',', ':', '.'], ','],
          ['„Im Wald“, erzählt Moosi__ „wohnen viele Tiere.“', [',', ':', '.'], ','], ['Die Lehrerin ruft__ „Alle in die Klasse!“', [':', ',', '.'], ':'],
          ['„Das Eis“, sagt Emma, „ist viel zu kalt__“', ['.', ',', '?'], '.'], ['„Wir haben“, jubeln die Kinder, „gewonnen__“', ['!', ',', ':'], '!'],
          ['„Wo“, fragt Opa, „ist meine Brille__“', ['?', '.', ','], '?'], ['„Leise“__ flüstert Glutti, „das Baby schläft.“', [',', ':', '.'], ','],
        ].map(([s, o, r]) => luecke('Welches Satzzeichen fehlt?', s, o, r,
          'Begleitsatz vorne: Doppelpunkt. Begleitsatz hinten: Beistrich nach der Rede. Eingeschoben: Beistrich vor und nach dem Begleitsatz.', { fest: true })) },
        { id: 'd3-rede-richtig', titel: 'Richtig geschrieben?', aufgaben: [
          ['„Morgen“, sagt Mia, „gehen wir baden.“', '„Morgen“ sagt Mia „gehen wir baden.“', '„Morgen, sagt Mia, gehen wir baden.“'],
          ['„Ich glaube“, meint Tim, „es schneit.“', '„Ich glaube“, meint Tim „es schneit.“', '„Ich glaube, meint Tim, es schneit.“'],
          ['„Hast du“, fragt Lena, „Zeit für mich?“', '„Hast du?“, fragt Lena, „Zeit für mich?“', '„Hast du“, fragt Lena, „Zeit für mich.“'],
          ['„Wenn es regnet“, sagt Papa, „bleiben wir drinnen.“', '„Wenn es regnet“, sagt Papa. „Bleiben wir drinnen.“', '„Wenn es regnet“ sagt Papa, „bleiben wir drinnen.“'],
          ['„Schnell“, ruft Ali, „der Zug fährt ab!“', '„Schnell“, ruft Ali, „Der Zug fährt ab!“', '„Schnell“, ruft Ali „der Zug fährt ab“!'],
          ['Oma fragt: „Möchtest du Tee?“', 'Oma fragt „Möchtest du Tee?“', 'Oma fragt: „Möchtest du Tee“?'],
          ['„Ich bin fertig“, sagt Emma.', '„Ich bin fertig.“, sagt Emma.', '„Ich bin fertig“ sagt Emma.'],
          ['„Wo wohnst du?“, fragt Moosi.', '„Wo wohnst du“, fragt Moosi?', '„Wo wohnst du?“ fragt Moosi.'],
          ['„Heute“, erzählt Opa, „war ich beim Fischen.“', '„Heute“, erzählt Opa, „War ich beim Fischen.“', '„Heute“ erzählt Opa „war ich beim Fischen.“'],
          ['„Im Garten“, sagt Lena, „blühen schon die Tulpen.“', '„Im Garten“, sagt Lena: „blühen schon die Tulpen.“', '„Im Garten“, sagt Lena „blühen schon die Tulpen“.'],
          ['Tim ruft: „Hurra, Schnee!“', 'Tim ruft, „Hurra, Schnee!“', 'Tim ruft: „hurra, Schnee!“'],
          ['„Nach der Schule“, sagt Mama, „gehen wir einkaufen.“', '„Nach der Schule“, sagt Mama, „Gehen wir einkaufen.“', '„Nach der Schule“, sagt Mama „gehen wir einkaufen.“'],
          ['„Pass auf“, warnt Tropfi, „da ist eine Lacke!“', '„Pass auf“ warnt Tropfi „da ist eine Lacke!“', '„Pass auf“, warnt Tropfi, „da ist eine Lacke“!'],
          ['„Bitte“, sagt Zappel, „spiel mit mir!“', '„Bitte“, sagt Zappel, „Spiel mit mir!“', '„Bitte“, sagt Zappel. „spiel mit mir!“'],
          ['„Ich habe Hunger“, jammert Bogi.', '„Ich habe Hunger“, Jammert Bogi.', '„Ich habe Hunger.“ jammert Bogi.'],
        ].map(([r, f1, f2]) => wahl('Welcher Satz ist richtig geschrieben?', [r, f1, f2], r,
          'Eingeschoben: „Teil 1“, Begleitsatz, „teil 2.“ – Beistrich vor und nach dem Begleitsatz, der zweite Teil geht klein weiter.')) },
      ],
    });

    themaVor(K3, 'd3-hoerdiktat', {
      id: 'd3-trennen', titel: 'Trennregeln', symbol: '✂️', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd3-trennen-wo', titel: 'Wo wird getrennt?', aufgaben: [
          ['Zu-cker', 'Zuc-ker', 'Zuck-er', 'ck bleibt zusammen.'], ['Kis-te', 'Ki-ste', 'Kist-e', 'st wird getrennt.'],
          ['Ap-fel', 'A-pfel', 'Apf-el', 'pf wird getrennt.'], ['Fin-ger', 'Fing-er', 'Fi-nger', 'ng wird getrennt.'],
          ['Ta-sche', 'Tas-che', 'Tasch-e', 'sch bleibt zusammen.'], ['Bü-cher', 'Büc-her', 'Büch-er', 'ch bleibt zusammen.'],
          ['Kat-ze', 'Ka-tze', 'Katz-e', 'tz wird getrennt.'], ['Haus-tür', 'Hau-stür', 'Haust-ür', 'Zusammengesetzte Wörter trennt man zwischen den Wortteilen.'],
          ['Was-ser', 'Wa-sser', 'Wass-er', 'Doppelte Mitlaute werden getrennt.'], ['Schu-le', 'Schul-e', 'Sch-ule', 'Ein einzelner Mitlaut zwischen Selbstlauten kommt in die nächste Zeile.'],
          ['Fens-ter', 'Fen-ster', 'Fenst-er', 'Von mehreren Mitlauten kommt nur der letzte in die nächste Zeile.'], ['Ho-se', 'Hos-e', 'H-ose', 'Ein einzelner Mitlaut zwischen Selbstlauten kommt in die nächste Zeile.'],
          ['Bä-cker', 'Bäc-ker', 'Bäck-er', 'ck bleibt zusammen.'], ['Kas-ten', 'Ka-sten', 'Kast-en', 'st wird getrennt.'],
          ['Spiel-platz', 'Spi-elplatz', 'Spielp-latz', 'Zusammengesetzte Wörter trennt man zwischen den Wortteilen.'], ['Sem-mel', 'Se-mmel', 'Semm-el', 'Doppelte Mitlaute werden getrennt.'],
        ].map(([r, f1, f2, regel]) => wahl(`Wie trennt man „${r.replace('-', '')}“ richtig?`, [r, f1, f2], r, `Richtig: ${r}. ${regel}`)) },
        { id: 'd3-trennen-erlaubt', titel: 'Darf man so trennen?', aufgaben: [
          ['Zu-cker', true, 'ck bleibt zusammen und kommt in die nächste Zeile.'], ['Kis-te', true, 'st darf man trennen.'], ['Ap-fel', true, 'pf darf man trennen.'],
          ['Fla-sche', true, 'sch bleibt zusammen.'], ['Fens-ter', true, 'Nur der letzte Mitlaut kommt in die nächste Zeile.'], ['Kin-der', true, 'Man trennt nach Sprechsilben.'],
          ['Na-se', true, 'Man trennt nach Sprechsilben.'], ['Hun-de', true, 'Man trennt nach Sprechsilben.'],
          ['O-fen', false, 'Ein einzelner Selbstlaut am Wortanfang wird nicht abgetrennt.'], ['I-gel', false, 'Ein einzelner Selbstlaut am Wortanfang wird nicht abgetrennt.'],
          ['E-sel', false, 'Ein einzelner Selbstlaut am Wortanfang wird nicht abgetrennt.'], ['A-bend', false, 'Ein einzelner Selbstlaut am Wortanfang wird nicht abgetrennt.'],
          ['Zuc-ker', false, 'ck bleibt zusammen: Zu-cker.'], ['Ki-ste', false, 'st wird getrennt: Kis-te.'],
          ['Ba-um', false, 'Baum hat nur eine Silbe. Man kann es nicht trennen.'], ['Tasc-he', false, 'sch bleibt zusammen: Ta-sche.'],
        ].map(([t, r, hilfe]) => ({ typ: 'stimmt', frage: 'Darf man so trennen?', aussage: `${t.replace('-', '')} → ${t}`, richtig: r, hilfe })) },
      ],
    });

    themaVor(K3, 'd3-hoerdiktat', {
      id: 'd3-zeitangaben', titel: 'Zeitangaben: groß/klein', symbol: '🕰️', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd3-zeitangaben-luecke', titel: 'Abend oder abends?', aufgaben: [
          ['Wir treffen uns heute __.', 'Abend'], ['Ich gehe __ schwimmen.', 'montags'], ['Am __ frühstücken wir gemeinsam.', 'Morgen'],
          ['Wir fahren __ nach Graz.', 'morgen'], ['Opa liest __ die Zeitung.', 'abends'], ['Gestern __ hat es geschneit.', 'Nachmittag'],
          ['Am __ gehen wir ins Kino.', 'Sonntag'], ['Ich spiele __ Fußball.', 'dienstags'], ['Wir essen um zwölf Uhr zu __.', 'Mittag'],
          ['Morgen __ fliegen wir in den Urlaub.', 'früh'], ['Der Bäcker steht __ um vier Uhr auf.', 'morgens'], ['In der __ leuchten die Sterne.', 'Nacht'],
          ['Heute __ scheint die Sonne.', 'Vormittag'], ['Wir haben __ Turnen.', 'freitags'], ['Am __ machen wir die Hausübung.', 'Nachmittag'],
          ['Wir gehen __ spazieren.', 'sonntags'], ['Gestern __ war ich bei Oma.', 'Abend'],
        ].map(([s, r]) => {
          const anders = r[0] === r[0].toUpperCase() ? r[0].toLowerCase() + r.slice(1) : r[0].toUpperCase() + r.slice(1);
          return luecke('Groß oder klein?', s, [r, anders].sort(), r,
            `Richtig: ${ersetze(s, r)} Nach am, zu, in der und nach heute, gestern, morgen schreibt man Tageszeiten groß (heute Abend). Mit -s am Ende klein (abends, montags). „morgen“ (der nächste Tag) und „früh“ schreibt man klein.`, { fest: true });
        }) },
        { id: 'd3-zeitangaben-markieren', titel: 'Was schreibt man groß?', aufgaben: [
          ['heute abend gehen wir ins kino.', ['heute', 'abend', 'kino']], ['wir spielen montags fußball.', ['wir', 'fußball']],
          ['am morgen trinke ich kakao.', ['am', 'morgen', 'kakao']], ['opa geht abends spazieren.', ['opa']],
          ['gestern mittag gab es suppe.', ['gestern', 'mittag', 'suppe']], ['die eule jagt nachts mäuse.', ['die', 'eule', 'mäuse']],
          ['am sonntag besuchen wir oma.', ['am', 'sonntag', 'oma']], ['ich habe dienstags flötenunterricht.', ['ich', 'flötenunterricht']],
          ['morgen früh fahren wir weg.', ['morgen']], ['in der nacht schneite es.', ['in', 'nacht']],
          ['mama arbeitet vormittags im büro.', ['mama', 'büro']], ['heute nachmittag kommt lena.', ['heute', 'nachmittag', 'lena']],
          ['wir essen zu mittag.', ['wir', 'mittag']], ['am freitag haben wir turnen.', ['am', 'freitag', 'turnen']],
          ['der bäcker steht morgens früh auf.', ['der', 'bäcker']], ['samstags schlafe ich lange.', ['samstags']],
        ].map(markiere('Welche Wörter schreibt man groß? Tipp sie an.',
          'Groß: das erste Wort, Namen, Nomen und Zeitangaben wie am Abend, heute Morgen. Klein: abends, montags, morgen früh.')) },
      ],
    });

    themaVor(K3, 'd3-hoerdiktat', {
      id: 'd3-berichtigen', titel: 'Fehler berichtigen', symbol: '🩹', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd3-berichtigen-wort', titel: 'Schreib es richtig', aufgaben: [
          ['Wir spilen nach der Schule Fangen.', 'spilen', 'spielen'], ['Mein Freunt heißt Ali.', 'Freunt', 'Freund'], ['Im Somer gehen wir baden.', 'Somer', 'Sommer'],
          ['Ich esse gern Schockolade.', 'Schockolade', 'Schokolade'], ['Die Strase ist nass.', 'Strase', 'Straße'], ['Wir faren mit dem Bus.', 'faren', 'fahren'],
          ['Der Teler ist leer.', 'Teler', 'Teller'], ['Die Bäume verlieren ihre Bletter.', 'Bletter', 'Blätter'], ['Ich trinke einen Schluk Wasser.', 'Schluk', 'Schluck'],
          ['Der Igel hat spize Stacheln.', 'spize', 'spitze'], ['Wir gehen in den Tiergarden.', 'Tiergarden', 'Tiergarten'], ['Lena hat lange Hare.', 'Hare', 'Haare'],
          ['Opa trinkt Kafee.', 'Kafee', 'Kaffee'], ['Die Katze schläft unter der Deke.', 'Deke', 'Decke'], ['Wir backen Kekse für Weinachten.', 'Weinachten', 'Weihnachten'],
          ['Der Fogel singt im Baum.', 'Fogel', 'Vogel'], ['Ich habe einen neuen Fahradhelm.', 'Fahradhelm', 'Fahrradhelm'],
        ].map(([s, f, r]) => ({ typ: 'eingabe', frage: `Ein Wort ist falsch geschrieben: „${s}“ Schreib „${f}“ richtig.`, tastatur: 'text', loesung: r, hilfe: `Richtig: ${r}` })) },
        { id: 'd3-berichtigen-zwei', titel: 'Zwei Fehler finden', aufgaben: [
          ['Im winter ist es kalt und es schneid.', ['winter', 'schneid'], 'Richtig: Winter, schneit'],
          ['Mein Bruder fehrt mit dem fahrrad.', ['fehrt', 'fahrrad'], 'Richtig: fährt, Fahrrad'],
          ['Mama backt einen kuchen mit Zuker.', ['kuchen', 'Zuker'], 'Richtig: Kuchen, Zucker'],
          ['Wir habn heute keine Hausübung bekomen.', ['habn', 'bekomen'], 'Richtig: haben, bekommen'],
          ['Der Hase hopelt über die wiese.', ['hopelt', 'wiese'], 'Richtig: hoppelt, Wiese'],
          ['Tim hat einen neuen Rucksak und eine Fläsche.', ['Rucksak', 'Fläsche'], 'Richtig: Rucksack, Flasche'],
          ['Am Morgen esse ich ein Brod mit honig.', ['Brod', 'honig'], 'Richtig: Brot, Honig'],
          ['Lena list ein spanendes Buch.', ['list', 'spanendes'], 'Richtig: liest, spannendes'],
          ['Die Vögel singen in den Beumen ganz laud.', ['Beumen', 'laud'], 'Richtig: Bäumen, laut'],
          ['Im Herbst fallen die blätter und es ist windich.', ['blätter', 'windich'], 'Richtig: Blätter, windig'],
          ['Ich ziehe meine Schue und meine Jake an.', ['Schue', 'Jake'], 'Richtig: Schuhe, Jacke'],
          ['Glutti sizt am Feuer und wermt sich.', ['sizt', 'wermt'], 'Richtig: sitzt, wärmt'],
          ['Oma strikt mir einen warmen schal.', ['strikt', 'schal'], 'Richtig: strickt, Schal'],
          ['Wir fahren in den ferien ans Mehr.', ['ferien', 'Mehr'], 'Richtig: Ferien, Meer'],
          ['Der Bus kommt imer pünktlich um acht ur.', ['imer', 'ur'], 'Richtig: immer, Uhr'],
          ['Die Kinder lachen über den lusstigen wiz.', ['lusstigen', 'wiz'], 'Richtig: lustigen, Witz'],
        ].map(markiere('Zwei Wörter sind falsch geschrieben. Tipp beide an.')) },
      ],
    });

    themaVor(K3, 'd3-schreibwerkstatt', {
      id: 'd3-elfchen', titel: 'Elfchen', symbol: '🧚', bereich: 'Verfassen von Texten',
      uebungen: [
        { id: 'd3-elfchen-bauplan', titel: 'Der Elfchen-Bauplan', aufgaben: [
          wahl('Wie viele Wörter hat ein Elfchen insgesamt?', ['5', '10', '11'], '11', 'Ein Elfchen hat elf Wörter: 1 + 2 + 3 + 4 + 1.', { fest: true }),
          wahl('Wie viele Zeilen hat ein Elfchen?', ['4', '5', '11'], '5', 'Ein Elfchen hat fünf Zeilen.', { fest: true }),
          ...[1, 2, 3, 4, 5].map(z => wahl(`Wie viele Wörter stehen in der ${z}. Zeile eines Elfchens?`, ['1', '2', '3', '4'], String([1, 2, 3, 4, 1][z - 1]),
            'Bauplan: 1. Zeile 1 Wort, 2. Zeile 2 Wörter, 3. Zeile 3 Wörter, 4. Zeile 4 Wörter, 5. Zeile 1 Wort.', { fest: true })),
          wahl('Was steht oft in der 1. Zeile?', ['eine Farbe oder eine Eigenschaft', 'ein langer Satz', 'eine Telefonnummer'], 'eine Farbe oder eine Eigenschaft',
            'Die erste Zeile ist ein Wort, oft eine Farbe oder Eigenschaft: Weiß.'),
          wahl('Was steht in der 5. Zeile?', ['ein Schlusswort', 'ein Satz mit vier Wörtern', 'drei Wörter'], 'ein Schlusswort', 'Die letzte Zeile ist ein einziges Schlusswort.'),
          wahl('In der 4. Zeile schreibt man oft etwas über sich selbst. Welche Zeile passt?', ['Ich mag den Schnee', 'Weiß', 'Winter', 'Der Schnee glitzert'], 'Ich mag den Schnee',
            'Die 4. Zeile hat vier Wörter und beginnt oft mit „Ich“.'),
          { typ: 'sortieren', frage: 'Bring das Elfchen in die richtige Reihenfolge.', elemente: ['Grün', 'Die Wiese', 'Sie duftet frisch', 'Ich liege im Gras', 'Sommer'],
            hilfe: 'Zeilen mit 1 – 2 – 3 – 4 – 1 Wörtern. Die Farbe kommt zuerst, das Schlusswort zuletzt.' },
          { typ: 'sortieren', frage: 'Bring das Elfchen in die richtige Reihenfolge.', elemente: ['Rot', 'Der Apfel', 'Er schmeckt süß', 'Ich beiße fröhlich hinein', 'Lecker'],
            hilfe: 'Zeilen mit 1 – 2 – 3 – 4 – 1 Wörtern. Die Farbe kommt zuerst, das Schlusswort zuletzt.' },
          { typ: 'sortieren', frage: 'Bring das Elfchen in die richtige Reihenfolge.', elemente: ['Weiß', 'Der Schnee', 'Er glitzert hell', 'Ich baue einen Schneemann', 'Winter'],
            hilfe: 'Zeilen mit 1 – 2 – 3 – 4 – 1 Wörtern. Die Farbe kommt zuerst, das Schlusswort zuletzt.' },
          { typ: 'stimmt', frage: 'Ist das ein Elfchen?', aussage: 'Blau / Das Meer / Es rauscht laut / Ich schwimme gern darin / Urlaub', richtig: true, hilfe: 'Zähl die Wörter: 1 – 2 – 3 – 4 – 1. Das passt!' },
          { typ: 'stimmt', frage: 'Ist das ein Elfchen?', aussage: 'Gelb / Die Sonne scheint / Sie wärmt / Ich lache / Sommer', richtig: false, hilfe: 'Zähl die Wörter: 1 – 3 – 2 – 2 – 1. Ein Elfchen braucht 1 – 2 – 3 – 4 – 1.' },
          { typ: 'stimmt', frage: 'Ist das ein Elfchen?', aussage: 'Bunt / Die Blätter / Sie fallen leise / Ich sammle sie ein / Herbst', richtig: true, hilfe: 'Zähl die Wörter: 1 – 2 – 3 – 4 – 1. Das passt!' },
          { typ: 'stimmt', frage: 'Ist das ein Elfchen?', aussage: 'Schwarz / Die Nacht / Alles ist still / Ich schlafe / Träume', richtig: false, hilfe: 'Die 4. Zeile hat nur zwei Wörter. Sie braucht vier.' },
        ] },
        { id: 'd3-elfchen-schreiben', titel: 'Elfchen schreiben', aufgaben: [
          ['Winter', '❄️'], ['Frühling', '🌷'], ['Sommer', '☀️'], ['Herbst', '🍂'], ['Freundschaft', '🤝'], ['dein Lieblingstier', '🐾'], ['das Meer', '🌊'],
          ['Schule', '🏫'], ['Geburtstag', '🎂'], ['Regen', '🌧️'], ['die Nacht', '🌙'], ['Glutti', '🔥'], ['deine Lieblingsfarbe', '🎨'], ['Weihnachten', '🎄'], ['Ferien', '🏖️'],
        ].map(([t, b]) => frei(`Schreib ein Elfchen zum Thema „${t}“. Bauplan: 1 – 2 – 3 – 4 – 1 Wörter.`, b, 11)) },
      ],
    });

    themaVor(K3, 'd3-schreibwerkstatt', {
      id: 'd3-reizwort', titel: 'Reizwortgeschichten', symbol: '🎯', bereich: 'Verfassen von Texten',
      uebungen: [
        { id: 'd3-reizwort-planen', titel: 'Reizwörter und Überschriften', aufgaben: [
          wahl('Welche Überschrift passt zu den Reizwörtern Schnee – Schlitten – Unfall?', ['Ein Unfall beim Rodeln', 'Ein Tag am Strand', 'Mein neues Fahrrad'], 'Ein Unfall beim Rodeln',
            'Die Überschrift soll zu allen Reizwörtern passen.'),
          wahl('Welche Überschrift passt zu den Reizwörtern Wald – Taschenlampe – Geräusch?', ['Ein unheimlicher Abend im Wald', 'Der Geburtstagskuchen', 'Im Schwimmbad'],
            'Ein unheimlicher Abend im Wald', 'Die Überschrift soll zu allen Reizwörtern passen.'),
          wahl('Welche Überschrift passt zu den Reizwörtern Tiergarten – Affe – Banane?', ['Der freche Affe', 'Die verlorene Mütze', 'Ein Wintertag'], 'Der freche Affe',
            'Die Überschrift soll zu allen Reizwörtern passen.'),
          wahl('Welche Überschrift passt zu den Reizwörtern Geburtstag – Paket – Überraschung?', ['Das geheimnisvolle Paket', 'Der kaputte Zug', 'Der Ausflug ins Museum'],
            'Das geheimnisvolle Paket', 'Die Überschrift soll zu allen Reizwörtern passen.'),
          wahl('Welche Überschrift passt zu den Reizwörtern Ferien – Meer – Muschel?', ['Die besondere Muschel', 'Der Schulweg im Schnee', 'Das Fußballspiel'],
            'Die besondere Muschel', 'Die Überschrift soll zu allen Reizwörtern passen.'),
          wahl('Welche Überschrift passt zu den Reizwörtern Schule – Hamster – verschwunden?', ['Der Klassenhamster ist weg!', 'Der Ausflug ans Meer', 'Oma backt Kekse'],
            'Der Klassenhamster ist weg!', 'Die Überschrift soll zu allen Reizwörtern passen.'),
          wahl('Welches Reizwort passt am besten zu „Gewitter“ und „Zelt“?', ['Blitz', 'Eisbär', 'Badehose'], 'Blitz', 'Gewitter, Zelt und Blitz ergeben eine spannende Geschichte.'),
          wahl('Welches Reizwort passt am besten zu „Weihnachten“ und „Schnee“?', ['Christbaum', 'Sonnencreme', 'Freibad'], 'Christbaum', 'Christbaum passt zu Weihnachten und Winter.'),
          wahl('Welches Reizwort passt am besten zu „Fußball“ und „Fenster“?', ['Scherben', 'Wolke', 'Kuchen'], 'Scherben', 'Ein Fußball fliegt ins Fenster – Scherben!'),
          wahl('Welches Reizwort passt am besten zu „Drache“ und „Schloss“?', ['Prinzessin', 'Traktor', 'Zahnbürste'], 'Prinzessin', 'Drache, Schloss und Prinzessin – das klingt nach einem Märchen.'),
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'In einer Reizwortgeschichte müssen alle Reizwörter vorkommen.', richtig: true, hilfe: 'Alle Reizwörter gehören in die Geschichte.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Alle Reizwörter müssen schon im ersten Satz stehen.', richtig: false, hilfe: 'Die Reizwörter dürfen überall in der Geschichte vorkommen.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Eine Reizwortgeschichte hat eine Einleitung, einen Hauptteil mit Höhepunkt und einen Schluss.', richtig: true, hilfe: 'Wie jede gute Geschichte.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Eine gute Überschrift verrät schon das ganze Ende.', richtig: false, hilfe: 'Die Überschrift soll neugierig machen, aber nicht alles verraten.' },
          { typ: 'sortieren', frage: 'Reizwörter: Regen – Schirm – Hund. Bring die Geschichte in die richtige Reihenfolge.',
            elemente: ['Es war ein grauer Nachmittag.', 'Plötzlich begann es stark zu regnen.', 'Ich spannte schnell meinen Schirm auf.', 'Da kam ein nasser Hund und stellte sich darunter.', 'Seitdem gehen wir jeden Tag zusammen spazieren.'],
            hilfe: 'Einleitung – Hauptteil – Höhepunkt – Schluss.' },
          wahl('Reizwörter: Baum – Katze – Feuerwehr. Welcher Satz passt am besten als Höhepunkt?',
            ['Die Feuerwehr stellte die lange Leiter an den Baum.', 'Am Morgen frühstückte ich.', 'Am Abend ging ich ins Bett.'], 'Die Feuerwehr stellte die lange Leiter an den Baum.',
            'Der Höhepunkt ist die spannendste Stelle der Geschichte.'),
        ] },
        { id: 'd3-reizwort-schreiben', titel: 'Reizwortgeschichten schreiben', aufgaben: [
          [['Schnee', 'Schlitten', 'Unfall'], '🛷'], [['Wald', 'Taschenlampe', 'Geräusch'], '🔦'], [['Tiergarten', 'Affe', 'Banane'], '🐒'],
          [['Geburtstag', 'Paket', 'Überraschung'], '🎁'], [['Ferien', 'Meer', 'Muschel'], '🐚'], [['Schule', 'Hamster', 'verschwunden'], '🐹'],
          [['Gewitter', 'Zelt', 'Blitz'], '⛈️'], [['Fußball', 'Fenster', 'Scherben'], '⚽'], [['Drache', 'Schloss', 'Prinzessin'], '🐉'],
          [['Bahnhof', 'Koffer', 'vertauscht'], '🧳'], [['Nacht', 'Dachboden', 'Kiste'], '📦'], [['Glutti', 'Regen', 'Rettung'], '🔥'],
          [['Markt', 'Marillen', 'Taube'], '🍑'], [['Rakete', 'Mond', 'Freundschaft'], '🚀'], [['Bäckerei', 'Torte', 'Missgeschick'], '🎂'],
        ].map(([w, b]) => frei(`Schreib eine Reizwortgeschichte mit den Reizwörtern: ${w.join(' – ')}. Denk an Überschrift, Einleitung, Höhepunkt und Schluss.`, b, 30)) },
      ],
    });

    themaVor(K3, 'd3-hoerdiktat', {
      id: 'd3-blitzlesen', titel: 'Blitzlesen', symbol: '⚡', bereich: 'Lesen',
      uebungen: [
        blitzUebung('d3-blitzlesen-woerter', 'ie, ei und Co.', [
          ['Wiese', 'Weise', 'Riese', 'Reise'], ['Biene', 'Beine', 'Birne', 'Bühne'], ['Lied', 'Leid', 'Lid', 'Leiter'], ['Stiefel', 'Stempel', 'Stecker', 'Stift'],
          ['viel', 'fiel', 'vier', 'Feile'], ['Schiff', 'Schilf', 'Schliff', 'Schrift'], ['Rasen', 'Rosen', 'Riesen', 'Reisen'], ['Ratte', 'Rätsel', 'Ritter', 'Rettich'],
          ['Staub', 'Strauß', 'Stau', 'Strauch'], ['Brief', 'Brei', 'Breite', 'Brise'], ['Wagen', 'Waagen', 'Wangen', 'Wiegen'],
        ], 700),
        blitzUebung('d3-blitzlesen-lang', 'Lange Wörter', [
          ['plötzlich', 'pünktlich', 'fröhlich', 'freundlich'], ['Gemeinde', 'Gemüse', 'Gewitter', 'Geschäft'], ['Fahrkarte', 'Fahrplan', 'Fahrrad', 'Fahrbahn'],
          ['erzählen', 'erklären', 'erleben', 'erlauben'], ['vielleicht', 'vorsichtig', 'verletzt', 'verloren'], ['gefährlich', 'gemütlich', 'glücklich', 'gewöhnlich'],
          ['Bürgermeister', 'Briefträger', 'Bäckerin', 'Bauarbeiter'], ['Wohnung', 'Werkzeug', 'Wanderung', 'Wettlauf'], ['schwimmen', 'schwitzen', 'schwingen', 'schweigen'],
          ['Abenteuer', 'Ameisen', 'Apotheke', 'Aufgabe'],
        ], 700),
        blitzUebung('d3-blitzlesen-gruppen', 'Wortgruppen', [
          ['im Garten', 'im Karton', 'in Gärten', 'am Garten'], ['der rote Ball', 'der rote Bus', 'die rote Bank', 'der rote Bart'],
          ['auf dem Tisch', 'auf den Tisch', 'unter dem Tisch', 'auf dem Fisch'], ['mit dem Rad', 'mit dem Bus', 'mit dem Hund', 'mit dem Rat'],
          ['ein großer Hund', 'ein großer Mund', 'ein grober Hund', 'ein großes Rind'], ['heute Abend', 'heute Morgen', 'gestern Abend', 'heute Mittag'],
          ['in der Schule', 'in der Schüssel', 'in der Stube', 'in der Scheune'], ['zu der Oma', 'zu dem Opa', 'zur Oma', 'zum Opa'],
          ['am Montag', 'am Morgen', 'am Mittag', 'am Mittwoch'], ['viele Kinder', 'viele Rinder', 'vier Kinder', 'viele Kirschen'],
          ['der kleine Igel', 'der kleine Engel', 'die kleine Insel', 'der kleine Esel'], ['nach dem Essen', 'nach dem Lesen', 'nach dem Messen', 'vor dem Essen'],
        ], 750, 'Was hast du gesehen?'),
      ],
    });

    // -------------------------------------------------------------------
    // 4. KLASSE
    // -------------------------------------------------------------------
    // [Grundform, an ein Kind, an mehrere Kinder, falsch, falsch]
    const BEFEHL = [
      ['lesen', 'Lies!', 'Lest!', 'Les!', 'Liest!'], ['geben', 'Gib!', 'Gebt!', 'Geb!', 'Gibst!'], ['nehmen', 'Nimm!', 'Nehmt!', 'Nehm!', 'Nimmst!'],
      ['helfen', 'Hilf!', 'Helft!', 'Helf!', 'Hilfst!'], ['essen', 'Iss!', 'Esst!', 'Ess!', 'Isst!'], ['sprechen', 'Sprich!', 'Sprecht!', 'Sprech!', 'Sprichst!'],
      ['sehen', 'Sieh!', 'Seht!', 'Seh!', 'Siehst!'], ['werfen', 'Wirf!', 'Werft!', 'Werf!', 'Wirfst!'], ['vergessen', 'Vergiss!', 'Vergesst!', 'Vergess!', 'Vergisst!'],
      ['laufen', 'Lauf!', 'Lauft!', 'Läuf!', 'Läufst!'], ['kommen', 'Komm!', 'Kommt!', 'Kömm!', 'Kommst!'], ['schreiben', 'Schreib!', 'Schreibt!', 'Schrieb!', 'Schreibst!'],
      ['fahren', 'Fahr!', 'Fahrt!', 'Fähr!', 'Fährst!'], ['schlafen', 'Schlaf!', 'Schlaft!', 'Schläf!', 'Schläfst!'], ['sein', 'Sei!', 'Seid!', 'Bist!', 'Sein!'],
      ['tragen', 'Trag!', 'Tragt!', 'Träg!', 'Trägst!'], ['holen', 'Hol!', 'Holt!', 'Höl!', 'Holst!'],
    ];
    const FRAGE_MIT = ['Wo wohnst du?', 'Wann kommt der Bus?', 'Wer hat das gemacht?', 'Warum lachst du?', 'Wie heißt dein Hund?', 'Was isst du gern?',
      'Wohin fahrt ihr?', 'Woher kommst du?', 'Wie spät ist es?', 'Welche Farbe magst du?', 'Wie viel kostet das Eis?'];
    const FRAGE_OHNE = ['Kommst du mit?', 'Hast du Hunger?', 'Ist das dein Heft?', 'Spielst du mit mir?', 'Regnet es draußen?', 'Magst du Marillen?',
      'Kannst du schwimmen?', 'Bist du müde?', 'Darf ich mitspielen?', 'Gehst du heute schwimmen?', 'Hast du einen Bruder?'];
    const FREMDWORT_BEDEUTUNG = [
      ['Computer', 'Rechner'], ['Team', 'Mannschaft'], ['Ticket', 'Fahrkarte'], ['Party', 'Feier'], ['Hobby', 'Freizeitbeschäftigung'], ['Baby', 'Säugling'],
      ['Restaurant', 'Gasthaus'], ['Bibliothek', 'Bücherei'], ['Information', 'Auskunft'], ['Problem', 'Schwierigkeit'], ['Idee', 'Einfall'], ['Medizin', 'Arznei'],
      ['Experiment', 'Versuch'], ['Training', 'Übung'], ['Finale', 'Endspiel'], ['Souvenir', 'Andenken'], ['Interview', 'Befragung'], ['Start', 'Beginn'],
    ];
    const V_F = ['Vater', 'Vogel', 'viel', 'vier', 'voll', 'von', 'vor', 'Vorsicht', 'Volk', 'Vieh', 'Veilchen', 'vergessen', 'Vetter'];
    const V_W = ['Vase', 'Vulkan', 'Klavier', 'Video', 'November', 'Villa', 'Vanille', 'Violine', 'Lava', 'Oliven', 'Pavian', 'Vitamin'];
    const KURZFORM = [['zum', 'zu dem'], ['zur', 'zu der'], ['im', 'in dem'], ['ins', 'in das'], ['am', 'an dem'], ['ans', 'an das'], ['beim', 'bei dem'], ['vom', 'von dem']];
    const GESPROCHEN_GESCHRIEBEN = [
      ['Hast du’s gesehen?', 'Hast du es gesehen?'], ['I hab kan Hunger.', 'Ich habe keinen Hunger.'], ['Gemma!', 'Gehen wir!'], ['Na, wie geht’s?', 'Wie geht es dir?'],
      ['Des is ur lustig!', 'Das ist sehr lustig!'], ['Ich hab’s vergessen.', 'Ich habe es vergessen.'], ['Was machst’n du da?', 'Was machst du da?'],
      ['Wart a bissl!', 'Warte ein bisschen!'], ['Is eh klar.', 'Das ist ohnehin klar.'], ['Kummst mit?', 'Kommst du mit?'],
    ];

    themaVor(K4, 'd4-hoerdiktat', {
      id: 'd4-satzarten', titel: 'Aufforderung und Frage', symbol: '❗', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd4-satzarten-aufforderung', titel: 'Die Aufforderungsform', erzeuge: h => {
          const [g, ez, mz, f1, f2] = h.waehle(BEFEHL);
          if (Math.random() < 0.6) return wahl(`Fordere ein Kind auf: „${g}“. Was ist richtig?`, [ez, f1, f2], ez,
            `Richtig: ${ez} – An mehrere Kinder: ${mz} Bei vielen Verben wird aus e ein i: lesen – lies!, geben – gib!`);
          return wahl(`Fordere mehrere Kinder auf: „${g}“. Was ist richtig?`, [mz, ez, f2], mz, `Richtig: ${mz} – An ein Kind: ${ez}`);
        } },
        { id: 'd4-satzarten-fragewort', titel: 'Mit oder ohne Fragewort?', erzeuge: h => {
          const e = h.einige(FRAGE_MIT, 3).map(x => [x, 'mit Fragewort']).concat(h.einige(FRAGE_OHNE, 3).map(x => [x, 'ohne Fragewort']));
          return { typ: 'zuordnen', frage: 'Beginnt die Frage mit einem Fragewort? Sortiere.', gruppen: ['mit Fragewort', 'ohne Fragewort'], elemente: h.mischen(e),
            hilfe: 'Fragewörter: wer, was, wo, wann, wie, warum, wohin, woher, welche … Fragen ohne Fragewort beginnen mit dem Verb (Kommst du mit?). Man antwortet mit Ja oder Nein.' };
        } },
        { id: 'd4-satzarten-fragen', titel: 'Fragen bilden', aufgaben: [
          ...[
            ['__ wohnt Oma? – In Linz.', ['Wo', 'Wann', 'Wer'], 'Wo'], ['__ beginnt die Schule? – Um acht Uhr.', ['Wann', 'Wo', 'Wie'], 'Wann'],
            ['__ hat angerufen? – Tante Rosi.', ['Wer', 'Was', 'Wo'], 'Wer'], ['__ weinst du? – Weil ich hingefallen bin.', ['Warum', 'Wann', 'Wer'], 'Warum'],
            ['__ heißt deine Katze? – Minka.', ['Wie', 'Wo', 'Wann'], 'Wie'], ['__ liegt auf dem Tisch? – Ein Buch.', ['Was', 'Wer', 'Wann'], 'Was'],
            ['__ fahrt ihr im Sommer? – Nach Kärnten.', ['Wohin', 'Woher', 'Wann'], 'Wohin'], ['__ kommst du gerade? – Vom Turnen.', ['Woher', 'Wohin', 'Wie'], 'Woher'],
            ['__ alt bist du? – Zehn Jahre.', ['Wie', 'Was', 'Wer'], 'Wie'], ['__ Jacke gehört dir? – Die rote.', ['Welche', 'Wer', 'Wo'], 'Welche'],
            ['__ Geschwister hast du? – Zwei.', ['Wie viele', 'Welche', 'Wo'], 'Wie viele'], ['__ Buch ist das? – Es gehört Lena.', ['Wessen', 'Wer', 'Wo'], 'Wessen'],
          ].map(([s, o, r]) => luecke('Welches Fragewort passt zur Antwort?', s, o, r, `Richtig: ${ersetze(s, r)}`)),
          ...[['Kommst', 'du', 'morgen', 'mit?'], ['Wann', 'beginnt', 'das', 'Konzert?'], ['Hast', 'du', 'deine', 'Jause', 'dabei?'], ['Wo', 'ist', 'der', 'Bahnhof?'],
            ['Warum', 'ist', 'der', 'Himmel', 'blau?']].map(e => ({ typ: 'sortieren', frage: 'Bau die Frage. Tipp die Wörter der Reihe nach an.', elemente: e,
            hilfe: `Die Frage heißt: ${e.join(' ')} – Am Anfang steht das Fragewort oder das Verb.` })),
        ] },
      ],
    });

    themaVor(K4, 'd4-hoerdiktat', {
      id: 'd4-fremdwoerter', titel: 'Fremdwörter und ph', symbol: '🌐', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd4-fremdwoerter-bedeutung', titel: 'Was bedeutet das Fremdwort?', erzeuge: h => (
          { typ: 'paare', frage: 'Verbinde das Fremdwort mit dem deutschen Wort.', paare: h.einige(FREMDWORT_BEDEUTUNG, 4),
            hilfe: 'Fremdwörter kommen aus anderen Sprachen. Oft gibt es ein deutsches Wort mit ähnlicher Bedeutung.' }
        ) },
        { id: 'd4-fremdwoerter-ph', titel: 'ph oder f?', aufgaben: [
          ['Das Al__abet hat 26 Buchstaben.', 'ph'], ['Das Lied hat drei Stro__en.', 'ph'], ['Das Erdbeben war eine Katastro__e.', 'ph'],
          ['Die Straße ist mit As__alt bedeckt.', 'ph'], ['Der __arao war ein König im alten Ägypten.', 'Ph'], ['In der Mittelschule lernt man __ysik.', 'Ph'],
          ['Die Mannschaft feiert ihren Trium__.', 'ph'], ['Ein Regenbogen ist ein besonderes Natur__änomen.', 'ph'], ['Ein __ilosoph denkt viel über die Welt nach.', 'Ph'],
          ['In der Sage steigt der __önix aus der Asche.', 'Ph'],
          ['Der Ele__ant hat einen langen Rüssel.', 'f'], ['Ich rufe Oma mit dem Tele__on an.', 'f'], ['In der __abrik werden Autos gebaut.', 'F'],
          ['Meine __amilie fährt ans Meer.', 'F'], ['Am Feldrand sitzt ein __asan.', 'F'], ['Im Kino sehen wir einen lustigen __ilm.', 'F'],
        ].map(([s, r]) => luecke('ph oder f?', s, r[0] === r[0].toUpperCase() ? ['Ph', 'F'] : ['ph', 'f'], r,
          `Richtig: ${ersetze(s, r)}. ph spricht man wie f – viele Fremdwörter aus dem Griechischen schreibt man mit ph.`, { fest: true })) },
        { id: 'd4-fremdwoerter-schreiben', titel: 'Fremdwörter richtig schreiben', aufgaben: [
          ['Computer', 'Kompjuter', 'Computa'], ['Pizza', 'Pitza', 'Pizzer'], ['Baby', 'Bebi', 'Beby'], ['Jeans', 'Dschiens', 'Jiens'], ['Clown', 'Klaun', 'Clawn'],
          ['Team', 'Tiem', 'Tiim'], ['Party', 'Parti', 'Paaty'], ['Hobby', 'Hobi', 'Hoppy'], ['Interview', 'Interwju', 'Intervju'], ['Restaurant', 'Restorant', 'Restaurang'],
          ['Garage', 'Garasche', 'Garahsche'], ['Chance', 'Schangse', 'Schanse'], ['Toilette', 'Toalette', 'Twalette'], ['Ballett', 'Balett', 'Ballet'],
          ['Theater', 'Teater', 'Thiater'], ['Trainer', 'Träner', 'Trener'], ['Bibliothek', 'Biblothek', 'Bibliotek'],
        ].map(([r, f1, f2]) => wahl('Welches Fremdwort ist richtig geschrieben?', [r, f1, f2], r, `Richtig: ${r}. Fremdwörter schreibt man oft anders, als man sie spricht – Merkwort!`)) },
      ],
    });

    themaVor(K4, 'd4-hoerdiktat', {
      id: 'd4-vslaute', titel: 'v-Laute und s-Laute', symbol: '🐍', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd4-vslaute-sortieren', titel: 'v wie f oder v wie w?', erzeuge: h => {
          const e = h.einige(V_F, 3).map(x => [x, 'v wie f']).concat(h.einige(V_W, 3).map(x => [x, 'v wie w']));
          return { typ: 'zuordnen', frage: 'Wie klingt das v? Sortiere.', gruppen: ['v wie f', 'v wie w'], elemente: h.mischen(e),
            hilfe: 'In deutschen Wörtern klingt v meist wie f (Vater, Vogel). In vielen Fremdwörtern klingt v wie w (Vase, Vulkan, Klavier).' };
        } },
        { id: 'd4-vslaute-fvw', titel: 'f, v oder w?', aufgaben: [
          ['Der __ogel baut ein Nest.', 'V'], ['Mein __ater kocht heute.', 'V'], ['Der __ulkan spuckt Lava.', 'V'], ['Lena spielt Kla__ier.', 'v'],
          ['Im __inter schneit es.', 'W'], ['Die Blumen stehen in einer __ase.', 'V'], ['Ich habe __ier Brüder.', 'v'], ['Der __isch schwimmt im Aquarium.', 'F'],
          ['Das __enster ist offen.', 'F'], ['Ich mag __anilleeis.', 'V'], ['Im No__ember wird es kalt.', 'v'], ['Die Flasche ist __oll.', 'v'],
          ['__orsicht, Stufe!', 'V'], ['Wir __ohnen in Wien.', 'w'], ['Der Lö__e brüllt.', 'w'], ['Meine __amilie fährt ans Meer.', 'F'], ['Wir schauen ein __ideo an.', 'V'],
        ].map(([s, r]) => luecke('f, v oder w?', s, r === r.toUpperCase() ? ['F', 'V', 'W'] : ['f', 'v', 'w'], r,
          `Richtig: ${ersetze(s, r)}. v klingt in deutschen Wörtern wie f (Vogel), in Fremdwörtern oft wie w (Vulkan).`, { fest: true })) },
        { id: 'd4-vslaute-s', titel: 's, ss oder ß?', aufgaben: [
          ['Der Ha__e hoppelt über das Feld.', 's'], ['Ich trinke ein Gla__ Wasser.', 's'], ['Die Nu__ ist hart.', 'ss'], ['Mein Fu__ tut weh.', 'ß'],
          ['Wir gehen über die Stra__e.', 'ß'], ['Das Wa__er ist kalt.', 'ss'], ['Im Garten wächst grünes Gra__.', 's'], ['Die Ro__e duftet.', 's'],
          ['Ich wei__ die Antwort.', 'ß'], ['Wir mü__en jetzt gehen.', 'ss'], ['Die Mau__ frisst Käse.', 's'], ['Mama gibt mir einen Ku__.', 'ss'],
          ['Die Sonnenblumen sind gro__.', 'ß'], ['Wir le__en ein Buch.', 's'], ['Das Schlo__ hat viele Türme.', 'ss'], ['Die Suppe ist hei__.', 'ß'],
          ['Der Kä__e schmeckt gut.', 's'], ['Die Kla__e macht einen Ausflug.', 'ss'],
        ].map(([s, r]) => luecke('s, ss oder ß?', s, ['s', 'ss', 'ß'], r,
          `Richtig: ${ersetze(s, r)}. Summendes s → s (Hase). Kurzer Selbstlaut → ss (Nuss). Langer Selbstlaut oder Zwielaut → ß (Fuß). Am Wortende verlängern: Gras – Gräser.`, { fest: true })) },
      ],
    });

    themaVor(K4, 'd4-hoerdiktat', {
      id: 'd4-eigennamen', titel: 'Mehrteilige Namen', symbol: '🏔️', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd4-eigennamen-luecke', titel: 'Groß oder klein?', aufgaben: [
          ['Im Sommer baden wir im __ See.', 'Neusiedler'], ['Das __ Kreuz hilft bei Unfällen.', 'Rote'], ['Der __ Ozean ist der größte Ozean der Erde.', 'Stille'],
          ['Der __ Kaiser ist ein Gebirge in Tirol.', 'Wilde'], ['Das __ Gebirge liegt in Oberösterreich und in der Steiermark.', 'Tote'], ['Die __ Tauern sind ein hohes Gebirge.', 'Hohen'],
          ['Wir essen ein __ Schnitzel.', 'Wiener'], ['Zur Jause gibt es __ Torte.', 'Linzer'], ['Wir baden in einem __ See.', 'kleinen'],
          ['Auf der Wiese steht ein __ Zelt.', 'rotes'], ['Am Abend ist das Meer ganz __.', 'still'], ['Das __ Meer liegt zwischen Europa und Asien.', 'Schwarze'],
          ['Im Wald finden wir einen __ Käfer.', 'schwarzen'], ['Wir besuchen die __ Staatsoper.', 'Wiener'], ['Die __ Alpen liegen in Tirol.', 'Ötztaler'],
          ['Der __ Abend ist am 24. Dezember.', 'Heilige'], ['Mama hat eine __ Jacke.', 'blaue'],
        ].map(([s, r]) => {
          const anders = r[0] === r[0].toUpperCase() ? r[0].toLowerCase() + r.slice(1) : r[0].toUpperCase() + r.slice(1);
          return luecke('Groß oder klein?', s, [r, anders].sort(), r, `Richtig: ${ersetze(s, r)} ${r[0] === r[0].toUpperCase()
            ? 'In Namen schreibt man auch das Adjektiv groß (das Rote Kreuz). Wörter auf -er von Ortsnamen schreibt man immer groß (Wiener Schnitzel).'
            : 'Hier ist es kein Name, sondern ein ganz normales Adjektiv – also klein.'}`, { fest: true });
        }) },
        { id: 'd4-eigennamen-markieren', titel: 'Was schreibt man groß?', aufgaben: [
          ['wir wandern in den hohen tauern.', ['wir', 'hohen', 'tauern']], ['das rote kreuz bringt hilfe.', ['das', 'rote', 'kreuz', 'hilfe']],
          ['im neusiedler see leben viele vögel.', ['im', 'neusiedler', 'see', 'vögel']], ['der stille ozean ist riesig.', ['der', 'stille', 'ozean']],
          ['wir essen ein wiener schnitzel.', ['wir', 'wiener', 'schnitzel']], ['am heiligen abend gibt es geschenke.', ['am', 'heiligen', 'abend', 'geschenke']],
          ['oma backt eine linzer torte.', ['oma', 'linzer', 'torte']], ['der wilde kaiser liegt in tirol.', ['der', 'wilde', 'kaiser', 'tirol']],
          ['das schwarze meer ist groß.', ['das', 'schwarze', 'meer']], ['im toten gebirge gibt es viele höhlen.', ['im', 'toten', 'gebirge', 'höhlen']],
          ['der große wagen ist ein sternbild.', ['der', 'große', 'wagen', 'sternbild']], ['wir besuchen die wiener staatsoper.', ['wir', 'wiener', 'staatsoper']],
          ['die vereinten nationen helfen vielen menschen.', ['die', 'vereinten', 'nationen', 'menschen']], ['der kleine hund schläft im körbchen.', ['der', 'hund', 'körbchen']],
          ['in den ferien fahren wir an den wörthersee.', ['in', 'ferien', 'wörthersee']], ['der hohe berg ist voller schnee.', ['der', 'berg', 'schnee']],
        ].map(markiere('Welche Wörter schreibt man groß? Tipp sie an.',
          'In mehrteiligen Namen schreibt man auch das Adjektiv groß: die Hohen Tauern, das Rote Kreuz. Wörter auf -er von Ortsnamen schreibt man groß: Wiener Schnitzel.')) },
      ],
    });

    themaVor(K4, 'd4-hoerdiktat', {
      id: 'd4-versteckt', titel: 'Versteckte Artikel', symbol: '🫣', bereich: '(Recht-)Schreiben',
      uebungen: [
        { id: 'd4-versteckt-drin', titel: 'Was steckt drin?', erzeuge: h => {
          if (Math.random() < 0.35) return { typ: 'memory', frage: 'Finde die Paare: Kurzform und Langform.', paare: h.einige(KURZFORM, 4), hilfe: 'zum = zu dem, im = in dem, ins = in das …' };
          const [k, l] = h.waehle(KURZFORM), [vw, art] = l.split(' ');
          return luecke(`Welcher Artikel steckt in „${k}“?`, `${k} = ${vw} __`, ['dem', 'der', 'das'], art, `${k} = ${l}`, { fest: true });
        } },
        { id: 'd4-versteckt-gross', titel: 'Groß oder klein?', aufgaben: [
          ['Ich gehe zum __.', 'Schwimmen'], ['Ich habe keine Lust zu __.', 'schwimmen'], ['Beim __ höre ich gern Musik.', 'Lesen'], ['Ich fange gleich an zu __.', 'lesen'],
          ['Im __ sieht man die Sterne gut.', 'Dunkeln'], ['Bei Sonnenschein gehen wir ins __.', 'Freie'], ['Vom vielen __ tut mir der Bauch weh.', 'Lachen'],
          ['Es ist Zeit zu __.', 'gehen'], ['Zum __ brauche ich einen Pinsel.', 'Malen'], ['Beim __ ist mir der Ball aus der Hand gerutscht.', 'Werfen'],
          ['Ich vergesse nie, die Zähne zu __.', 'putzen'], ['Ich bin schon am __!', 'Verhungern'], ['Wir haben vor, morgen zu __.', 'wandern'],
          ['Zum __ ist es heute zu kalt.', 'Baden'], ['Im __ ist Mia die Beste der Klasse.', 'Rechnen'], ['Beim __ muss man gut aufpassen.', 'Radfahren'],
        ].map(([s, r]) => {
          const anders = r[0] === r[0].toUpperCase() ? r[0].toLowerCase() + r.slice(1) : r[0].toUpperCase() + r.slice(1);
          return luecke('Groß oder klein?', s, [r, anders].sort(), r, `Richtig: ${ersetze(s, r)} ${r[0] === r[0].toUpperCase()
            ? 'Im Vorwort steckt ein Artikel (zum = zu dem). Darum wird das Wort zum Nomen und großgeschrieben.'
            : 'Nach „zu“ allein steckt kein Artikel – das Verb bleibt klein.'}`, { fest: true });
        }) },
      ],
    });

    themaVor(K4, 'd4-hoerdiktat', {
      id: 'd4-sprache', titel: 'Gesprochen, geschrieben', symbol: '🗨️', bereich: 'Sprachbetrachtung',
      uebungen: [
        { id: 'd4-sprache-sortieren', titel: 'So spricht man – so schreibt man', erzeuge: h => {
          const p = h.einige(GESPROCHEN_GESCHRIEBEN, 6), e = p.slice(0, 3).map(x => [x[0], 'gesprochen']).concat(p.slice(3).map(x => [x[1], 'geschrieben']));
          return { typ: 'zuordnen', frage: 'So redet man – oder so schreibt man? Sortiere.', gruppen: ['gesprochen', 'geschrieben'], elemente: h.mischen(e),
            hilfe: 'Beim Reden kürzen wir Wörter ab oder sprechen Mundart. Beim Schreiben verwenden wir die Standardsprache mit vollständigen Wörtern.' };
        } },
        { id: 'd4-sprache-standard', titel: 'In Standardsprache schreiben', aufgaben: [
          ['I hab kan Hunger.', 'Ich habe keinen Hunger.', 'Ich hab kan Hunger.', 'I habe keinen Hunger.'],
          ['Gemma ins Kino!', 'Gehen wir ins Kino!', 'Geh ma ins Kino!', 'Gemma in das Kino!'],
          ['Des is mei Hund.', 'Das ist mein Hund.', 'Des ist mein Hund.', 'Das is mei Hund.'],
          ['Wo warst’n gestern?', 'Wo warst du gestern?', 'Wo warstn du gestern?', 'Wo warst’n du gestern?'],
          ['Mir is so kalt.', 'Mir ist so kalt.', 'Mir is so kalt.', 'Mia ist so kalt.'],
          ['Kummst mit?', 'Kommst du mit?', 'Kummst du mit?', 'Kommst mit?'],
          ['I waß net.', 'Ich weiß nicht.', 'I weiß nicht.', 'Ich waß net.'],
          ['Hamma heut Turnen?', 'Haben wir heute Turnen?', 'Hamma heute Turnen?', 'Haben wir heut Turnen?'],
          ['Gib ma des Heft!', 'Gib mir das Heft!', 'Gib mir des Heft!', 'Gib ma das Heft!'],
          ['Des war ur lustig!', 'Das war sehr lustig!', 'Das war ur lustig!', 'Des war sehr lustig!'],
          ['Wart a bissl!', 'Warte ein bisschen!', 'Wart ein bisschen!', 'Warte a bissl!'],
          ['Is scho guat.', 'Es ist schon gut.', 'Is schon gut.', 'Es is scho gut.'],
          ['Mach ma die Hausübung!', 'Machen wir die Hausübung!', 'Mach ma die Hausübung!', 'Machen ma die Hausübung!'],
          ['Host an Stift?', 'Hast du einen Stift?', 'Hast an Stift?', 'Host du einen Stift?'],
          ['Hast es eh gewusst?', 'Hast du es ohnehin gewusst?', 'Hast es eh gewusst?', 'Hast du’s eh gewusst?'],
        ].map(([m, r, f1, f2]) => wahl(`So hat es jemand gesagt: „${m}“ Wie schreibt man es in der Standardsprache?`, [r, f1, f2], r,
          'Beim Reden mit Freunden ist Mundart in Ordnung. Beim Schreiben verwendet man die Standardsprache mit vollständigen Wörtern.')) },
      ],
    });

    themaVor(K4, 'd4-schreibwerkstatt', {
      id: 'd4-email', titel: 'E-Mails schreiben', symbol: '📧', bereich: 'Verfassen von Texten',
      uebungen: [
        { id: 'd4-email-aufbau', titel: 'So ist eine E-Mail aufgebaut', aufgaben: [
          { typ: 'zuordnen', frage: 'Welcher Teil der E-Mail ist das?', gruppen: ['Betreff', 'Anrede', 'Text', 'Gruß'],
            elemente: [['Einladung zum Fußballspiel', 'Betreff'], ['Lieber Jonas,', 'Anrede'], ['am Samstag spielen wir im Park. Kommst du mit?', 'Text'], ['Viele Grüße, Mia', 'Gruß']],
            hilfe: 'Betreff: Worum geht es? Anrede: Lieber …, Liebe … Text: die Nachricht. Gruß: Viele Grüße und dein Name.' },
          { typ: 'zuordnen', frage: 'Welcher Teil der E-Mail ist das?', gruppen: ['Betreff', 'Anrede', 'Text', 'Gruß'],
            elemente: [['Ausflug am Freitag', 'Betreff'], ['Liebe Kinder der 4b,', 'Anrede'], ['am Freitag fahren wir in den Tiergarten.', 'Text'], ['Liebe Grüße, eure Lehrerin', 'Gruß']],
            hilfe: 'Betreff: Worum geht es? Anrede: Lieber …, Liebe … Text: die Nachricht. Gruß: Viele Grüße und dein Name.' },
          { typ: 'sortieren', frage: 'Bring die E-Mail in die richtige Reihenfolge.',
            elemente: ['Betreff: Frage zur Hausübung', 'Liebe Frau Huber,', 'ich habe die Seite 25 nicht gefunden. Welche Aufgabe sollen wir machen?', 'Vielen Dank!', 'Ihr Tim'],
            hilfe: 'Betreff – Anrede – Text – Dank oder Gruß – Name.' },
          wahl('Was schreibt man in den Betreff?', ['worum es in der E-Mail geht', 'den ganzen Text', 'die eigene Adresse'], 'worum es in der E-Mail geht',
            'Am Betreff sieht man sofort, worum es geht.'),
          wahl('Welche Anrede passt für eine E-Mail an die Bürgermeisterin?', ['Sehr geehrte Frau Bürgermeisterin,', 'Hi!', 'Servus, Bürgermeisterin!'],
            'Sehr geehrte Frau Bürgermeisterin,', 'Bei Erwachsenen, die man nicht gut kennt, schreibt man höflich: Sehr geehrte …'),
          wahl('Welche Anrede passt für eine E-Mail an deine Oma?', ['Liebe Oma,', 'Sehr geehrte Dame,', 'Betreff: Oma'], 'Liebe Oma,', 'An die Familie schreibt man: Liebe …, Lieber …'),
          wahl('Welcher Gruß passt in eine E-Mail an deine Lehrerin?', ['Viele Grüße, Ihre Lena', 'Bussi, Lena', 'Tschüssi!!!'], 'Viele Grüße, Ihre Lena', 'Bei der Lehrerin grüßt man höflich.'),
          wahl('Welcher Betreff passt, wenn du dich für ein Geschenk bedankst?', ['Danke für das Buch!', 'Hallo', 'Wichtig!!!'], 'Danke für das Buch!', 'Der Betreff sagt kurz, worum es geht.'),
          wahl('Wo steht die E-Mail-Adresse der Person, die die E-Mail bekommt?', ['im Feld „An“', 'im Betreff', 'im Gruß'], 'im Feld „An“', 'Im Feld „An“ steht, wer die E-Mail bekommt.'),
          wahl('Welche E-Mail-Adresse ist richtig aufgebaut?', ['mia@beispiel.at', 'mia.beispiel.at', 'mia@@beispiel'], 'mia@beispiel.at', 'Eine E-Mail-Adresse hat genau ein @.'),
          luecke('Höflich schreiben: Welches Wort passt?', 'Sehr geehrte Frau Direktorin, könnten __ mir bitte helfen?', ['Sie', 'sie', 'du'], 'Sie',
            'Die höfliche Anrede „Sie“ schreibt man groß.', { fest: true }),
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Vor dem Senden sollte man die E-Mail noch einmal durchlesen.', richtig: true, hilfe: 'So findet man Fehler, bevor die E-Mail weg ist.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'In eine E-Mail an fremde Leute schreibt man sein Passwort.', richtig: false, hilfe: 'Passwörter verrät man niemandem!' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Die höfliche Anrede „Sie“ schreibt man in einer E-Mail groß.', richtig: true, hilfe: 'Sie, Ihnen, Ihr – in der höflichen Anrede groß.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Eine E-Mail braucht keinen Gruß am Ende.', richtig: false, hilfe: 'Zum Schluss grüßt man und schreibt seinen Namen.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Anhänge von Unbekannten öffnet man nicht, ohne einen Erwachsenen zu fragen.', richtig: true, hilfe: 'Anhänge können gefährlich sein.' },
        ] },
        { id: 'd4-email-schreiben', titel: 'E-Mails schreiben', aufgaben: [
          'Schreib eine E-Mail an deine Oma und erzähl ihr von deiner Woche.', 'Schreib eine E-Mail an deine Lehrerin: Du warst krank und fragst nach der Hausübung.',
          'Bedanke dich per E-Mail bei deinem Onkel für ein Geschenk.', 'Lade per E-Mail deinen Freund oder deine Freundin zu einem Ausflug ein.',
          'Schreib eine E-Mail an die Bücherei: Du möchtest wissen, wann sie geöffnet hat.', 'Schreib eine E-Mail an ein Kind in einer Partnerschule und stell dich vor.',
          'Schreib eine E-Mail an die Gemeinde: Was wünschst du dir für den Spielplatz?', 'Entschuldige dich per E-Mail bei deiner Freundin, weil du ihren Geburtstag vergessen hast.',
          'Schreib Glutti eine E-Mail und erzähl ihm, was du heute gelernt hast.', 'Schreib eine E-Mail an den Tiergarten und frag nach einer Führung für deine Klasse.',
          'Erzähl deiner Tante per E-Mail von deinem letzten Ausflug.', 'Schreib eine E-Mail an deine Klasse: Ihr plant ein Abschlussfest.',
          'Frag per E-Mail beim Sportverein nach, wann das Training ist.', 'Schreib Opa eine E-Mail und schick ihm ein Rätsel.',
          'Schreib einer Autorin oder einem Autor eine E-Mail und erzähl, wie dir das Buch gefallen hat.',
        ].map(t => frei(`${t} Denk an Betreff, Anrede, Text und Gruß.`, '📧', 25)) },
      ],
    });

    themaVor(K4, 'd4-schreibwerkstatt', {
      id: 'd4-bericht', titel: 'Bericht schreiben', symbol: '📰', bereich: 'Verfassen von Texten',
      uebungen: [
        { id: 'd4-bericht-merkmale', titel: 'Was gehört in einen Bericht?', aufgaben: [
          { typ: 'zuordnen', frage: 'Welche W-Frage wird beantwortet?', gruppen: ['Wer?', 'Wann?', 'Wo?', 'Was?'],
            elemente: [['die Klasse 4a', 'Wer?'], ['am Montag um 9 Uhr', 'Wann?'], ['im Naturhistorischen Museum', 'Wo?'], ['besuchte eine Ausstellung über Dinosaurier', 'Was?']],
            hilfe: 'Ein Bericht beantwortet die W-Fragen: Wer? Was? Wann? Wo? Wie? Warum?' },
          { typ: 'zuordnen', frage: 'Welche W-Frage wird beantwortet?', gruppen: ['Wer?', 'Wann?', 'Wo?', 'Was?'],
            elemente: [['ein Radfahrer', 'Wer?'], ['gestern Nachmittag', 'Wann?'], ['auf der Hauptstraße', 'Wo?'], ['stürzte über einen Stein', 'Was?']],
            hilfe: 'Ein Bericht beantwortet die W-Fragen: Wer? Was? Wann? Wo? Wie? Warum?' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Ein Bericht beantwortet die W-Fragen: Wer? Was? Wann? Wo? Wie? Warum?', richtig: true, hilfe: 'Genau so ist es.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'In einem Bericht schreibt man spannend und mit vielen Gefühlen.', richtig: false, hilfe: 'Ein Bericht ist sachlich. Spannend schreibt man eine Erzählung.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Ein Bericht wird meistens in der Mitvergangenheit geschrieben.', richtig: true, hilfe: 'Man berichtet über etwas, das schon passiert ist: Die Klasse besuchte …' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Wörtliche Rede gehört in jeden Bericht.', richtig: false, hilfe: 'In einem Bericht braucht man normalerweise keine wörtliche Rede.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Ein Bericht erzählt alles in der richtigen Reihenfolge.', richtig: true, hilfe: 'Der Reihe nach, so wie es passiert ist.' },
          { typ: 'stimmt', frage: 'Stimmt das?', aussage: 'Am Ende eines Berichts erfindet man ein lustiges Ende dazu.', richtig: false, hilfe: 'Ein Bericht erzählt nur, was wirklich passiert ist.' },
          wahl('Welcher Satz passt in einen Bericht?', ['Am Dienstag besuchte die 4b die Feuerwehr.', 'Uiii, war das aufregend!!!', 'Plötzlich – oh Schreck! – brannte es!'],
            'Am Dienstag besuchte die 4b die Feuerwehr.', 'Ein Bericht ist sachlich und genau.'),
          wahl('Welcher Satz passt in einen Bericht?', ['Der Unfall passierte um 8 Uhr an der Kreuzung.', 'Ich glaube, der Autofahrer war ein Riese.', 'Das war der schlimmste Tag der Welt!'],
            'Der Unfall passierte um 8 Uhr an der Kreuzung.', 'Ein Bericht ist sachlich und genau.'),
          wahl('Welche W-Frage beantwortet „im Turnsaal“?', ['Wo?', 'Wann?', 'Wer?'], 'Wo?', '„im Turnsaal“ sagt, wo etwas passiert ist.'),
          wahl('Welche W-Frage beantwortet „weil es stark geregnet hatte“?', ['Warum?', 'Wie?', 'Wo?'], 'Warum?', 'Mit „weil“ nennt man einen Grund: Warum?'),
          wahl('Welche W-Frage beantwortet „am Freitag um 10 Uhr“?', ['Wann?', 'Wo?', 'Was?'], 'Wann?', 'Das ist eine Zeitangabe: Wann?'),
          wahl('Welche Überschrift passt zu einem Bericht?', ['Schulfest mit 300 Gästen', 'Der tollste Tag meines Lebens!!!', 'Es war einmal ein Fest'], 'Schulfest mit 300 Gästen',
            'Die Überschrift eines Berichts ist kurz und sachlich.'),
          { typ: 'sortieren', frage: 'Bring den Bericht in die richtige Reihenfolge.',
            elemente: ['Am Freitag fand an unserer Schule ein Sportfest statt.', 'Zuerst liefen alle Klassen um die Wette.', 'Danach gab es einen Weitsprung-Wettbewerb.', 'Zum Schluss bekamen alle Kinder eine Urkunde.'],
            hilfe: 'Achte auf die Wörter zuerst, danach, zum Schluss.' },
        ] },
        { id: 'd4-bericht-schreiben', titel: 'Berichte schreiben', aufgaben: [
          'Schreib einen Bericht über euren letzten Wandertag.', 'Berichte über ein Fußballspiel, als wärst du Reporterin oder Reporter.',
          'Schreib einen Bericht für die Schülerzeitung über ein Schulfest.', 'Berichte über einen Besuch bei der Feuerwehr.',
          'Schreib einen Unfallbericht: Ein Kind ist im Turnsaal gestürzt.', 'Berichte über eine Lesung in der Bücherei.',
          'Schreib einen Bericht über den Laternenumzug.', 'Berichte über ein Experiment, das ihr im Sachunterricht gemacht habt.',
          'Schreib einen Bericht über einen Ausflug ins Museum.', 'Berichte über einen Tag im Schnee oder auf dem Eislaufplatz.',
          'Schreib einen Bericht über ein Konzert oder ein Theaterstück.', 'Ein Lernmon wurde im Schulgarten gesehen! Schreib einen Bericht für die Zeitung.',
          'Berichte über einen Projekttag zum Thema Mülltrennung.', 'Schreib einen Bericht über das Sportfest deiner Schule.',
          'Berichte über einen Besuch auf einem Bauernhof.',
        ].map(t => frei(`${t} Beantworte die W-Fragen und schreib sachlich.`, '📰', 35)) },
      ],
    });

    themaVor(K4, 'd4-schreibwerkstatt', {
      id: 'd4-gefuehle', titel: 'Gefühle beschreiben', symbol: '😊', bereich: 'Verfassen von Texten',
      uebungen: [
        { id: 'd4-gefuehle-erkennen', titel: 'Welches Gefühl ist das?', aufgaben: [
          ...[
            ['😊', 'fröhlich', 'wütend', 'ängstlich'], ['😢', 'traurig', 'stolz', 'fröhlich'], ['😠', 'wütend', 'glücklich', 'müde'], ['😨', 'ängstlich', 'zufrieden', 'stolz'],
            ['😲', 'überrascht', 'gelangweilt', 'traurig'], ['😴', 'müde', 'wütend', 'neugierig'], ['😳', 'verlegen', 'wütend', 'fröhlich'], ['🤔', 'nachdenklich', 'wütend', 'fröhlich'],
            ['😍', 'verliebt', 'wütend', 'ängstlich'], ['🤩', 'begeistert', 'traurig', 'ängstlich'], ['😌', 'zufrieden', 'wütend', 'ängstlich'], ['😞', 'enttäuscht', 'begeistert', 'wütend'],
            ['😟', 'besorgt', 'begeistert', 'stolz'],
          ].map(([b, r, f1, f2]) => wahl('Welches Gefühl zeigt das Gesicht?', [r, f1, f2], r, `Das Gesicht sieht ${r} aus.`, { bild: b })),
          ...[
            ['Mia hat bei der Probe ein „Sehr gut“ bekommen. Wie fühlt sie sich?', 'stolz', 'traurig', 'wütend'],
            ['Tims Eis ist auf den Boden gefallen. Wie fühlt er sich?', 'enttäuscht', 'begeistert', 'stolz'],
            ['Im dunklen Keller knackt es plötzlich. Wie fühlt sich Lena?', 'ängstlich', 'gelangweilt', 'zufrieden'],
            ['Jemand hat Alis Turm aus Bausteinen umgeworfen. Wie fühlt er sich?', 'wütend', 'dankbar', 'fröhlich'],
            ['Oma kommt unerwartet zu Besuch. Wie fühlt sich Emma?', 'überrascht', 'wütend', 'gelangweilt'],
            ['Jonas sieht seinen besten Freund nach den Ferien wieder. Wie fühlt er sich?', 'glücklich', 'wütend', 'ängstlich'],
          ].map(([s, r, f1, f2]) => wahl(s, [r, f1, f2], r, `Am besten passt: ${r}.`)),
        ] },
        { id: 'd4-gefuehle-treffend', titel: 'Gefühle treffend beschreiben', aufgaben: [
          ['Vor Freude __ Lena in die Luft.', ['springt', 'zittert', 'weint'], 'springt'], ['Vor Angst __ meine Knie.', ['zittern', 'lachen', 'hüpfen'], 'zittern'],
          ['Vor Wut wird Tims Gesicht ganz __.', ['rot', 'grün', 'blau'], 'rot'], ['Vor Aufregung klopft mein Herz ganz __.', ['schnell', 'langsam', 'leise'], 'schnell'],
          ['Weil sie traurig ist, laufen Mia Tränen über die __.', ['Wangen', 'Knie', 'Haare'], 'Wangen'], ['Vor Schreck stehen Zappel die Haare zu __.', ['Berge', 'Tal', 'Boden'], 'Berge'],
          ['Ali ist so stolz, dass er über das ganze Gesicht __.', ['strahlt', 'gähnt', 'zittert'], 'strahlt'], ['Mir ist so langweilig, dass ich dauernd __.', ['gähne', 'jubele', 'zittere'], 'gähne'],
          ['Vor Glück könnte ich die ganze Welt __.', ['umarmen', 'verstecken', 'verschlafen'], 'umarmen'], ['Die Kinder __ vor Begeisterung.', ['jubeln', 'gähnen', 'zittern'], 'jubeln'],
          ['Weil ich mich schäme, werde ich ganz __.', ['rot', 'blau', 'gelb'], 'rot'], ['Ich habe einen Kloß im __, weil ich so traurig bin.', ['Hals', 'Bauch', 'Fuß'], 'Hals'],
          ['Vor Aufregung habe ich Schmetterlinge im __.', ['Bauch', 'Kopf', 'Rucksack'], 'Bauch'], ['Glutti ist so wütend, dass er laut __.', ['schimpft', 'schnurrt', 'kuschelt'], 'schimpft'],
          ['Vor Erleichterung atme ich tief __.', ['durch', 'hinein', 'hinauf'], 'durch'], ['Vor Nervosität kaue ich an meinen __.', ['Fingernägeln', 'Zehen', 'Ohren'], 'Fingernägeln'],
        ].map(([s, o, r]) => luecke('Welches Wort passt?', s, o, r, `Richtig: ${ersetze(s, r)} So kann man ein Gefühl zeigen, ohne es zu nennen.`)) },
        { id: 'd4-gefuehle-schreiben', titel: 'Über Gefühle schreiben', aufgaben: [
          'Beschreibe, wie du dich an deinem ersten Schultag gefühlt hast.', 'Erzähl von einem Moment, in dem du sehr stolz warst.',
          'Wie fühlst du dich, wenn du wütend bist? Was hilft dir dann?', 'Beschreibe ein Erlebnis, bei dem du Angst hattest – und wie es ausging.',
          'Was macht dich richtig glücklich? Beschreibe das Gefühl genau.', 'Schreib über einen Tag, an dem du enttäuscht warst.',
          'Wie fühlt sich Vorfreude an? Beschreibe sie mit allen Sinnen.', 'Ein Lernmon hat sich im Wald verlaufen. Beschreibe, wie es sich fühlt.',
          'Beschreibe, wie du dich nach einem Streit fühlst und wie ihr euch wieder versöhnt.', 'Erzähl, wie es ist, wenn du eine Überraschung bekommst.',
          'Beschreibe das Gefühl, wenn du etwas Neues gelernt hast.', 'Wie fühlst du dich vor einer Probe? Was machst du gegen die Aufregung?',
          'Schreib einen Brief an dich selbst, wenn du wütend bist. Was rätst du dir?', 'Beschreibe, wie sich ein Kind fühlt, das neu in die Klasse kommt.',
          'Erzähl von einem Moment, in dem du sehr lachen musstest.',
        ].map(t => frei(t, '💭', 25)) },
      ],
    });

    themaVor(K4, 'd4-hoerdiktat', {
      id: 'd4-blitzlesen', titel: 'Blitzlesen', symbol: '⚡', bereich: 'Lesen',
      uebungen: [
        blitzUebung('d4-blitzlesen-lang', 'Lange Wörter', [
          ['Landeshauptstadt', 'Landeshauptmann', 'Landesgrenze', 'Landwirtschaft'], ['Bundesland', 'Bundesheer', 'Bundesstraße', 'Bundeshymne'],
          ['wahrscheinlich', 'wunderschön', 'wirklich', 'wichtig'], ['Österreich', 'Ostern', 'Österreicher', 'östlich'], ['Bibliothek', 'Biologie', 'Bildschirm', 'Bilderbuch'],
          ['Rhythmus', 'Ritter', 'Rettung', 'Reihenfolge'], ['Verkehrsschild', 'Verkehrsampel', 'Verkehrsunfall', 'Verkehrspolizist'],
          ['Experiment', 'Expedition', 'Explosion', 'Expresszug'], ['Nachrichten', 'Nachbarschaft', 'Nachmittag', 'Nachspeise'],
          ['empfehlen', 'empfangen', 'empfinden', 'entfernen'], ['gemeinsam', 'geheimnisvoll', 'gefährlich', 'gewissenhaft'],
        ], 600),
        blitzUebung('d4-blitzlesen-gruppen', 'Wortgruppen', [
          ['durch den Wald', 'durch den Wind', 'durch die Welt', 'durch das Feld'], ['seit gestern', 'seit Jahren', 'seid leise', 'seit heute'],
          ['zum Schwimmen', 'zum Schwitzen', 'beim Schwimmen', 'zum Schimpfen'], ['das schnelle Auto', 'das schnelle Boot', 'die schnelle Ente', 'das schöne Auto'],
          ['am frühen Morgen', 'am frühen Abend', 'am späten Morgen', 'am frühen Mittag'], ['im Jänner', 'im Juni', 'im Juli', 'im Jahr'],
          ['die Hohen Tauern', 'die Hohe Wand', 'die hohen Türme', 'die hohen Tannen'], ['der Neusiedler See', 'der Wörthersee', 'der Bodensee', 'der Attersee'],
          ['mit großer Freude', 'mit großer Feder', 'mit lauter Freude', 'mit großer Furcht'], ['über die Brücke', 'unter die Brücke', 'über die Straße', 'über den Bach'],
        ], 600, 'Was hast du gesehen?'),
        blitzUebung('d4-blitzlesen-saetze', 'Kurze Sätze', [
          ['Ich freue mich.', 'Ich frage mich.', 'Ich fürchte mich.', 'Ich freute mich.'], ['Er hat gewonnen.', 'Er hat begonnen.', 'Er hat gewohnt.', 'Er hat gelogen.'],
          ['Wir lesen leise.', 'Wir lesen laut.', 'Wir lachen leise.', 'Wir lernen leise.'], ['Der Hund bellt laut.', 'Der Hund bellte laut.', 'Der Hund bellt leise.', 'Die Hunde bellen laut.'],
          ['Es regnet heute.', 'Es regnete heute.', 'Es schneit heute.', 'Es regnet heuer.'], ['Tim fährt Rad.', 'Tim fährt Rodel.', 'Tom fährt Rad.', 'Tim fuhr Rad.'],
          ['Mia malt ein Bild.', 'Mia malt ein Schild.', 'Mia malte ein Bild.', 'Mia mag ein Bild.'], ['Wir warten hier.', 'Wir wandern hier.', 'Wir warten dort.', 'Wir arbeiten hier.'],
          ['Oma backt Kekse.', 'Oma backte Kekse.', 'Opa backt Kekse.', 'Oma packt Kekse.'],
        ], 700, 'Welchen Satz hast du gesehen?'),
      ],
    });
  }

  Inhalte.fach('deutsch', { 1: K1, 2: K2, 3: K3, 4: K4 });
})();
