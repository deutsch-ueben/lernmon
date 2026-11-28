// Lernmon – Fach Lesen (Klasse 1–4). Alle Texte selbst geschrieben.
// Konvention der Hilfsfunktionen: Bei wahl/luecke ist die ERSTE Option die richtige
// (die App mischt die Reihenfolge).
(function () {
  'use strict';

  // ---------- Hilfsfunktionen ----------
  const W = (frage, optionen, extra) => Object.assign({ typ: 'wahl', frage, optionen, richtig: optionen[0] }, extra || {});
  const S = (aussage, richtig, extra) => Object.assign({ typ: 'stimmt', frage: 'Stimmt das?', aussage, richtig }, extra || {});
  const L = (satz, optionen, frage, extra) => Object.assign({ typ: 'luecke', frage: frage || 'Welches Wort passt?', satz, optionen, richtig: optionen[0] }, extra || {});
  const E = (frage, loesung, extra) => Object.assign({ typ: 'eingabe', frage, loesung, tastatur: 'text' }, extra || {});
  const EZ = (frage, loesung, extra) => Object.assign({ typ: 'eingabe', frage, loesung, tastatur: 'zahl' }, extra || {});
  const SO = (frage, elemente, extra) => Object.assign({ typ: 'sortieren', frage, elemente }, extra || {});
  const T = (titel, text, fragen) => ({ typ: 'lesen', titel, text, fragen });

  // Klasse 1: Vorlesen verrät die Lösung nicht
  const SILBE = (wort, bild, f1, f2) => ({ typ: 'wahl', frage: 'Lies: ' + wort, vorlesen: 'Lies die Silben. Welches Bild passt?', optionen: [bild, f1, f2], richtig: bild });
  const SILBEN = (bild, elemente) => ({ typ: 'sortieren', frage: 'Bilde das Wort. Tippe die Silben der Reihe nach an.', bild, elemente });
  const WORT = (wort, bild, f1, f2) => ({ typ: 'wahl', frage: 'Lies: ' + wort, vorlesen: 'Lies das Wort. Welches Bild passt?', optionen: [bild, f1, f2], richtig: bild });
  const BILDWORT = (bild, optionen) => ({ typ: 'wahl', frage: 'Welches Wort passt zum Bild?', bild, optionen, richtig: optionen[0] });
  const SATZ = (satz, optionen) => ({ typ: 'wahl', frage: 'Lies: ' + satz, vorlesen: 'Lies den Satz. Welches Bild passt?', optionen, richtig: optionen[0] });
  const BILDSATZ = (bild, optionen) => ({ typ: 'wahl', frage: 'Welcher Satz passt zum Bild?', bild, optionen, richtig: optionen[0] });
  const TUN = (frage, optionen) => ({ typ: 'wahl', frage, vorlesen: 'Lies genau und tippe auf das Richtige.', optionen, richtig: optionen[0] });
  const STIMMT1 = (aussage, richtig) => ({ typ: 'stimmt', frage: 'Stimmt das?', vorlesen: 'Lies den Satz. Stimmt das?', aussage, richtig });
  const REIM = (wort, optionen) => ({ typ: 'wahl', frage: 'Was reimt sich auf „' + wort + '“?', optionen, richtig: optionen[0] });
  const REIMPAARE = paare => ({ typ: 'paare', frage: 'Verbinde die Reimwörter.', paare });

  // =====================================================================
  // KLASSE 1
  // =====================================================================
  const K1 = [
    {
      id: 'l1-silben', titel: 'Silben lesen', symbol: '🐝', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l1-silben-bild', titel: 'Silben und Bilder',
          aufgaben: [
            SILBE('Ba·na·ne', '🍌', '🍎', '🍐'),
            SILBE('Ka·rot·te', '🥕', '🥔', '🌽'),
            SILBE('Me·lo·ne', '🍉', '🍋', '🍒'),
            SILBE('Zi·tro·ne', '🍋', '🍉', '🍓'),
            SILBE('Gi·raf·fe', '🦒', '🐘', '🦓'),
            SILBE('E·le·fant', '🐘', '🦒', '🐪'),
            SILBE('Kro·ko·dil', '🐊', '🐢', '🐍'),
            SILBE('Pin·gu·in', '🐧', '🦆', '🦉'),
            SILBE('Schmet·ter·ling', '🦋', '🐝', '🐞'),
            SILBE('Ra·ke·te', '🚀', '✈️', '🚁'),
            SILBE('Te·le·fon', '☎️', '📺', '⏰'),
            SILBE('Mu·schel', '🐚', '🐟', '⭐'),
            SILBE('Son·nen·blu·me', '🌻', '🌹', '🌷'),
            SILBE('Re·gen·bo·gen', '🌈', '☀️', '☁️'),
            SILBE('Schnee·mann', '⛄', '🎄', '🌨️'),
            SILBE('Lö·we', '🦁', '🐯', '🐻'),
            SILBE('Ku·chen', '🍰', '🍕', '🍦'),
            SILBE('Pa·ra·dei·ser', '🍅', '🍓', '🌶️'),
          ],
        },
        {
          id: 'l1-silben-bauen', titel: 'Wörter aus Silben',
          aufgaben: [
            SILBEN('🍌', ['Ba', 'na', 'ne']),
            SILBEN('🥕', ['Ka', 'rot', 'te']),
            SILBEN('🍉', ['Me', 'lo', 'ne']),
            SILBEN('🦒', ['Gi', 'raf', 'fe']),
            SILBEN('🐘', ['E', 'le', 'fant']),
            SILBEN('🐊', ['Kro', 'ko', 'dil']),
            SILBEN('🐧', ['Pin', 'gu', 'in']),
            SILBEN('🦋', ['Schmet', 'ter', 'ling']),
            SILBEN('🚀', ['Ra', 'ke', 'te']),
            SILBEN('🌻', ['Son', 'nen', 'blu', 'me']),
            SILBEN('🍅', ['Pa', 'ra', 'dei', 'ser']),
            SILBEN('🐢', ['Schild', 'krö', 'te']),
            SILBEN('🍍', ['A', 'na', 'nas']),
            SILBEN('🚁', ['Hub', 'schrau', 'ber']),
          ],
        },
      ],
    },
    {
      id: 'l1-wort-bild', titel: 'Wort und Bild', symbol: '🖼️', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l1-wort-zum-bild', titel: 'Welches Bild passt?',
          aufgaben: [
            WORT('Hund', '🐶', '🐱', '🐭'),
            WORT('Maus', '🐭', '🏠', '🐮'),
            WORT('Haus', '🏠', '🐭', '🌳'),
            WORT('Sonne', '☀️', '🌙', '⭐'),
            WORT('Mond', '🌙', '☀️', '⭐'),
            WORT('Baum', '🌳', '🌸', '🍄'),
            WORT('Auto', '🚗', '🚲', '🚌'),
            WORT('Buch', '📖', '✏️', '🎒'),
            WORT('Eis', '🍦', '🍰', '🍪'),
            WORT('Fisch', '🐟', '🐦', '🐢'),
            WORT('Kuh', '🐮', '🐷', '🐑'),
            WORT('Hut', '🎩', '👟', '🧤'),
            WORT('Rad', '🚲', '🚗', '🛴'),
            WORT('Igel', '🦔', '🐿️', '🐰'),
            WORT('Uhr', '⏰', '📱', '💡'),
            WORT('Ei', '🥚', '🍞', '🧀'),
          ],
        },
        {
          id: 'l1-bild-zum-wort', titel: 'Welches Wort passt?',
          aufgaben: [
            BILDWORT('🐟', ['Fisch', 'Tisch', 'Fass']),
            BILDWORT('🐭', ['Maus', 'Haus', 'Mais']),
            BILDWORT('🌹', ['Rose', 'Hose', 'Dose']),
            BILDWORT('🐐', ['Ziege', 'Wiege', 'Fliege']),
            BILDWORT('🦁', ['Löwe', 'Möwe', 'Lose']),
            BILDWORT('🧀', ['Käse', 'Hase', 'Vase']),
            BILDWORT('🍞', ['Brot', 'Boot', 'Bart']),
            BILDWORT('⛵', ['Boot', 'Brot', 'Bett']),
            BILDWORT('🌙', ['Mond', 'Mund', 'Wind']),
            BILDWORT('👄', ['Mund', 'Hund', 'Mond']),
            BILDWORT('🦷', ['Zahn', 'Hahn', 'Kran']),
            BILDWORT('🐓', ['Hahn', 'Zahn', 'Kahn']),
            BILDWORT('🔑', ['Schlüssel', 'Schüssel', 'Sessel']),
            BILDWORT('🐻', ['Bär', 'Beere', 'Bart']),
          ],
        },
      ],
    },
    {
      id: 'l1-reime', titel: 'Reimwörter', symbol: '🎵', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l1-reime-finden', titel: 'Was reimt sich?',
          aufgaben: [
            REIM('Maus', ['Haus', 'Hose', 'Mond']),
            REIM('Hose', ['Rose', 'Hase', 'Hut']),
            REIM('Kanne', ['Tanne', 'Katze', 'Kuh']),
            REIM('Tisch', ['Fisch', 'Tor', 'Topf']),
            REIM('Bein', ['Schwein', 'Bett', 'Ball']),
            REIM('Hand', ['Sand', 'Hund', 'Hemd']),
            REIM('Ball', ['Stall', 'Bär', 'Baum']),
            REIM('Nase', ['Vase', 'Nuss', 'Nest']),
            REIM('Topf', ['Kopf', 'Tor', 'Tasche']),
            REIM('Sonne', ['Tonne', 'Sand', 'Suppe']),
            REIM('Biene', ['Schiene', 'Birne', 'Buch']),
            REIM('Brille', ['Grille', 'Brot', 'Blume']),
            REIM('Ziege', ['Fliege', 'Zange', 'Zelt']),
            REIM('Hut', ['gut', 'Hund', 'Haut']),
            REIM('Kuchen', ['suchen', 'Kuh', 'Kette']),
          ],
        },
        {
          id: 'l1-reime-paare', titel: 'Reimpaare verbinden',
          aufgaben: [
            REIMPAARE([['Maus', 'Haus'], ['Hose', 'Rose'], ['Tisch', 'Fisch'], ['Bein', 'Schwein']]),
            REIMPAARE([['Hand', 'Sand'], ['Nase', 'Vase'], ['Topf', 'Kopf'], ['Ball', 'Stall']]),
            REIMPAARE([['Kanne', 'Tanne'], ['Biene', 'Schiene'], ['Brille', 'Grille'], ['Ziege', 'Fliege']]),
            REIMPAARE([['Hut', 'Mut'], ['Sonne', 'Tonne'], ['Katze', 'Tatze'], ['Wand', 'Strand']]),
            REIMPAARE([['Keller', 'Teller'], ['Hase', 'Nase'], ['Rock', 'Stock'], ['Stein', 'Bein']]),
            REIMPAARE([['Wurm', 'Turm'], ['Fuß', 'Gruß'], ['Kiste', 'Liste'], ['Riese', 'Wiese']]),
            REIMPAARE([['Feder', 'Leder'], ['Socke', 'Glocke'], ['Mücke', 'Brücke'], ['Schnecke', 'Decke']]),
            REIMPAARE([['Zahn', 'Hahn'], ['Puppe', 'Suppe'], ['Nuss', 'Kuss'], ['Baum', 'Traum']]),
          ],
        },
      ],
    },
    {
      id: 'l1-saetze', titel: 'Sätze lesen', symbol: '📝', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l1-satz-bild', titel: 'Welches Bild passt?',
          aufgaben: [
            SATZ('Die Katze schläft.', ['🐱💤', '🐶💤', '🐱⚽']),
            SATZ('Der Hund spielt Ball.', ['🐶⚽', '🐱⚽', '🐶💤']),
            SATZ('Es regnet.', ['🌧️', '🌨️', '☀️']),
            SATZ('Es schneit.', ['🌨️', '🌧️', '☀️']),
            SATZ('Mia isst ein Eis.', ['👧🍦', '👧🍕', '👦🍦']),
            SATZ('Tim fährt Rad.', ['👦🚲', '👦🚗', '👧🚲']),
            SATZ('Der Vogel fliegt zum Baum.', ['🐦🌳', '🐦🌊', '🐟🌳']),
            SATZ('Der Fisch schwimmt im Meer.', ['🐟🌊', '🐟🌳', '🐦🌊']),
            SATZ('Zwei Enten schwimmen.', ['🦆🦆', '🦆', '🐟🐟']),
            SATZ('Da liegen drei Äpfel.', ['🍎🍎🍎', '🍎🍎', '🍐🍐🍐']),
            SATZ('Die Maus mag Käse.', ['🐭🧀', '🐭🍰', '🐱🧀']),
            SATZ('Das Baby schläft.', ['👶💤', '👶🍼', '👵💤']),
            SATZ('Oma liest ein Buch.', ['👵📖', '👵☕', '👴📖']),
            SATZ('Der Mond und die Sterne leuchten.', ['🌙⭐', '☀️⭐', '🌙☁️']),
          ],
        },
        {
          id: 'l1-bild-satz', titel: 'Welcher Satz passt?',
          aufgaben: [
            BILDSATZ('🐶🛁', ['Der Hund badet.', 'Der Hund bellt.', 'Die Katze badet.']),
            BILDSATZ('👦⚽', ['Ein Bub spielt Fußball.', 'Ein Bub liest ein Buch.', 'Ein Mädchen spielt Fußball.']),
            BILDSATZ('🐱🐟', ['Die Katze hat einen Fisch.', 'Die Katze hat eine Maus.', 'Der Hund hat einen Fisch.']),
            BILDSATZ('🌳🍎', ['Am Baum hängen Äpfel.', 'Am Baum hängen Birnen.', 'Am Haus hängen Äpfel.']),
            BILDSATZ('👧🎂', ['Das Mädchen hat eine Torte.', 'Das Mädchen hat einen Hut.', 'Der Bub hat eine Torte.']),
            BILDSATZ('🐮🥛', ['Die Kuh gibt Milch.', 'Die Kuh gibt Saft.', 'Die Ziege gibt Milch.']),
            BILDSATZ('🚌🏫', ['Der Bus fährt zur Schule.', 'Das Auto fährt zur Schule.', 'Der Bus fährt zum Zoo.']),
            BILDSATZ('🐝🌻', ['Die Biene fliegt zur Blume.', 'Die Biene fliegt zum Baum.', 'Die Fliege fliegt zur Blume.']),
            BILDSATZ('⛄🥕', ['Der Schneemann hat eine Karotte.', 'Der Schneemann hat einen Apfel.', 'Der Hase hat eine Karotte.']),
            BILDSATZ('🐵🍌', ['Der Affe isst eine Banane.', 'Der Affe isst einen Apfel.', 'Der Bär isst eine Banane.']),
            BILDSATZ('🐻🍯', ['Der Bär nascht Honig.', 'Der Bär nascht Eis.', 'Der Hund nascht Honig.']),
            BILDSATZ('🐔🥚', ['Das Huhn legt ein Ei.', 'Das Huhn frisst ein Ei.', 'Die Ente legt ein Ei.']),
          ],
        },
      ],
    },
    {
      id: 'l1-stimmt', titel: 'Stimmt das?', symbol: '✅', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l1-stimmt-saetze', titel: 'Stimmt oder stimmt nicht?',
          aufgaben: [
            STIMMT1('Ein Hund kann bellen.', true),
            STIMMT1('Eine Katze kann fliegen.', false),
            STIMMT1('Der Schnee ist weiß.', true),
            STIMMT1('Fische leben im Wasser.', true),
            STIMMT1('Eine Kuh legt Eier.', false),
            STIMMT1('Die Sonne scheint in der Nacht.', false),
            STIMMT1('Ein Auto hat vier Räder.', true),
            STIMMT1('Bananen sind blau.', false),
            STIMMT1('Im Winter ist es kalt.', true),
            STIMMT1('Ein Fisch fährt Rad.', false),
            STIMMT1('Ein Vogel hat Federn.', true),
            STIMMT1('Ein Elefant ist kleiner als eine Maus.', false),
            STIMMT1('Eis ist kalt.', true),
            STIMMT1('Der Hase trägt eine Brille.', false),
            STIMMT1('Eine Woche hat sieben Tage.', true),
            STIMMT1('Ein Schwein sagt Muh.', false),
            STIMMT1('Mit den Ohren kann man hören.', true),
            STIMMT1('Oma fährt mit der Badewanne zum Bäcker.', false),
            STIMMT1('Hühner legen Eier.', true),
          ],
        },
      ],
    },
    {
      id: 'l1-tippen', titel: 'Lies und tippe', symbol: '👆', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l1-tippen-auftraege', titel: 'Lies den Auftrag',
          aufgaben: [
            TUN('Tippe auf das Tier, das fliegen kann.', ['🐦', '🐟', '🐢']),
            TUN('Tippe auf das Obst.', ['🍎', '🚗', '👟']),
            TUN('Tippe auf das rote Herz.', ['❤️', '💙', '💚']),
            TUN('Tippe auf das gelbe Herz.', ['💛', '💜', '💙']),
            TUN('Tippe auf die Zahl Drei.', ['3', '8', '5']),
            TUN('Tippe auf das Tier, das im Wasser lebt.', ['🐟', '🐄', '🐓']),
            TUN('Tippe auf etwas zum Anziehen.', ['🧦', '🍌', '🔨']),
            TUN('Tippe auf das größte Tier.', ['🐘', '🐭', '🐰']),
            TUN('Tippe auf etwas, mit dem man schreibt.', ['✏️', '🍴', '🔑']),
            TUN('Tippe auf etwas, das man essen kann.', ['🍞', '🧸', '🎈']),
            TUN('Tippe auf das Tier mit dem langen Hals.', ['🦒', '🐷', '🐶']),
            TUN('Tippe auf das, was in der Nacht leuchtet.', ['🌙', '🌳', '🏠']),
            TUN('Tippe auf das Ding, das fliegt.', ['✈️', '🚂', '🚲']),
            TUN('Tippe auf den Buchstaben M.', ['M', 'N', 'W']),
            TUN('Tippe auf das Tier mit Stacheln.', ['🦔', '🐱', '🐸']),
          ],
        },
      ],
    },
    {
      id: 'l1-geschichten', titel: 'Mini-Geschichten', symbol: '📖', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l1-geschichten-kurz', titel: 'Kurze Geschichten',
          aufgaben: [
            T('Der rote Ball', 'Tim hat einen roten Ball. Der Ball rollt in den Teich. Papa holt den Ball wieder heraus.', [
              W('Welche Farbe hat der Ball?', ['rot', 'blau', 'gelb']),
              W('Wohin rollt der Ball?', ['in den Teich', 'in den Wald', 'unter das Bett']),
            ]),
            T('Mias Katze', 'Mia hat eine Katze. Die Katze heißt Mimi. Mimi schläft gern in der Sonne.', [
              E('Wie heißt die Katze?', 'Mimi'),
              S('Mimi schläft gern im Regen.', false),
            ]),
            T('Die Jause', 'Ali hat Hunger. In seiner Box ist eine Semmel. Ali isst die Semmel und einen Apfel.', [
              S('Ali hat Hunger.', true),
              W('Was isst Ali?', ['eine Semmel und einen Apfel', 'eine Banane und ein Ei', 'eine Torte und ein Eis']),
            ]),
            T('Im Schnee', 'Es ist Winter. Lena und Jonas bauen einen Schneemann. Er bekommt eine Karotte als Nase.', [
              W('Was bauen Lena und Jonas?', ['einen Schneemann', 'eine Sandburg', 'ein Haus']),
              W('Was ist die Nase?', ['eine Karotte', 'ein Knopf', 'ein Stein']),
            ]),
            T('Bello', 'Bello ist ein kleiner Hund. Er bellt laut. Dann bekommt er einen Knochen. Jetzt ist er still.', [
              S('Bello ist ein großer Hund.', false),
              W('Was bekommt Bello?', ['einen Knochen', 'eine Wurst', 'einen Ball']),
            ]),
            T('Am Bauernhof', 'Emma ist bei Opa am Bauernhof. Sie füttert die Hühner. Ein Huhn legt ein Ei.', [
              W('Wen füttert Emma?', ['die Hühner', 'die Kühe', 'die Katzen']),
              S('Emma ist bei Oma.', false),
            ]),
            T('Der Regen', 'Es regnet. Tim zieht seine Gummistiefel an. Er springt in jede Lacke. Platsch!', [
              W('Was zieht Tim an?', ['Gummistiefel', 'Hausschuhe', 'Sandalen']),
              S('Tim springt in die Lacken.', true),
            ]),
          ],
        },
      ],
    },
    {
      id: 'l1-monster', titel: 'Lernmon-Geschichten', symbol: '👾', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l1-monster-kurz', titel: 'Kleine Lernmons',
          aufgaben: [
            T('Glutti friert', 'Glutti ist ein kleines Feuer-Lernmon. Heute ist es kalt. Glutti friert. Er macht ein Feuer. Jetzt ist ihm warm.', [
              W('Was für ein Lernmon ist Glutti?', ['ein Feuer-Lernmon', 'ein Wasser-Lernmon', 'ein Blitz-Lernmon']),
              S('Heute ist es heiß.', false),
            ]),
            T('Tropfi im Bad', 'Tropfi liebt Wasser. Er springt in die Badewanne. Platsch! Das ganze Bad ist nass.', [
              S('Tropfi mag kein Wasser.', false),
              W('Wohin springt Tropfi?', ['in die Badewanne', 'in den Kasten', 'in das Bett']),
            ]),
            T('Knospi und die Blume', 'Knospi pflanzt einen Samen. Jeden Tag gießt Knospi den Samen. Bald wächst eine gelbe Blume.', [
              W('Was macht Knospi jeden Tag?', ['Knospi gießt.', 'Knospi isst.', 'Knospi sucht.']),
              W('Welche Farbe hat die Blume?', ['gelb', 'rot', 'blau']),
            ]),
            T('Das Wettrennen', 'Zappel und Moosi laufen um die Wette. Zappel ist sehr schnell. Moosi ist langsam. Wer gewinnt? Zappel!', [
              W('Wer ist langsam?', ['Moosi', 'Zappel']),
              E('Wer gewinnt?', 'Zappel'),
            ]),
            T('Sternli in der Nacht', 'Es ist Nacht. Eine Maus sucht ihr Haus. Da kommt Sternli. Sternli leuchtet hell. Jetzt findet die Maus den Weg.', [
              S('Sternli leuchtet in der Nacht.', true),
              W('Wer sucht sein Haus?', ['die Maus', 'der Hund', 'die Katze']),
            ]),
            T('Das Fest', 'Blubbs hat heute Geburtstag. Alle Lernmons kommen. Es gibt eine Torte mit fünf Kerzen.', [
              EZ('Wie viele Kerzen sind auf der Torte?', '5'),
              S('Niemand kommt zum Fest.', false),
            ]),
          ],
        },
      ],
    },
  ];

  // =====================================================================
  // KLASSE 2
  // =====================================================================
  const K2 = [
    {
      id: 'l2-genau', titel: 'Genau lesen', symbol: '👀', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-genau-bild', titel: 'Welches Wort ist es?',
          aufgaben: [
            BILDWORT('🌹', ['Rose', 'Hose', 'Dose', 'Rosine']),
            BILDWORT('👖', ['Hose', 'Rose', 'Hase', 'Dose']),
            BILDWORT('🐰', ['Hase', 'Nase', 'Hose', 'Vase']),
            BILDWORT('🐦', ['Vogel', 'Nagel', 'Kugel', 'Hagel']),
            BILDWORT('🔨', ['Hammer', 'Jammer', 'Kammer', 'Hummer']),
            BILDWORT('🦞', ['Hummer', 'Hammer', 'Nummer', 'Kummer']),
            BILDWORT('🐞', ['Käfer', 'Kiefer', 'Käfig', 'Schäfer']),
            BILDWORT('🦉', ['Eule', 'Beule', 'Keule', 'Säule']),
            BILDWORT('🍓', ['Erdbeere', 'Erdbeben', 'Erdkugel', 'Erdhügel']),
            BILDWORT('🧤', ['Handschuh', 'Handtuch', 'Hausschuh', 'Handy']),
            BILDWORT('🐌', ['Schnecke', 'Schnee', 'Ecke', 'Decke']),
            BILDWORT('🏰', ['Burg', 'Berg', 'Bug', 'Bürste']),
            BILDWORT('🐒', ['Affe', 'Kaffee', 'Karaffe', 'Giraffe']),
            BILDWORT('🍄', ['Pilz', 'Pelz', 'Filz', 'Pinsel']),
          ],
        },
        {
          id: 'l2-genau-satz', titel: 'Welches Wort passt in den Satz?',
          aufgaben: [
            L('Ich ziehe meine __ an.', ['Hose', 'Rose', 'Dose']),
            L('In der Vase steht eine __.', ['Rose', 'Hose', 'Rosine']),
            L('Der __ hat lange Ohren.', ['Hase', 'Hose', 'Nase']),
            L('Mit der __ kann ich riechen.', ['Nase', 'Vase', 'Hase']),
            L('Der __ singt im Baum.', ['Vogel', 'Nagel', 'Kugel']),
            L('Papa schlägt einen __ in die Wand.', ['Nagel', 'Vogel', 'Nebel']),
            L('Im Winter liegt viel __.', ['Schnee', 'Schnecke', 'Schnabel']),
            L('Die __ kriecht langsam über das Blatt.', ['Schnecke', 'Schnee', 'Schere']),
            L('Am Abend gehe ich ins __.', ['Bett', 'Brett', 'Beet']),
            L('Im __ wachsen Karotten.', ['Beet', 'Bett', 'Boot']),
            L('Auf dem See fährt ein __.', ['Boot', 'Brot', 'Beet']),
            L('Zum Frühstück esse ich ein __ mit Butter.', ['Brot', 'Boot', 'Brett']),
            L('Oma backt einen __.', ['Kuchen', 'Kuckuck', 'Küche']),
            L('In der __ kocht Mama die Suppe.', ['Küche', 'Kuchen', 'Kirche']),
            L('Der Hund wedelt mit dem __.', ['Schwanz', 'Schwan', 'Schwamm']),
            L('Auf dem Teich schwimmt ein weißer __.', ['Schwan', 'Schwanz', 'Schwamm']),
          ],
        },
      ],
    },
    {
      id: 'l2-satz-bild', titel: 'Satz und Bild', symbol: '🖼️', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-satz-zum-bild', titel: 'Welches Bild passt?',
          aufgaben: [
            SATZ('Zwei Katzen trinken Milch.', ['🐱🐱🥛', '🐱🥛', '🐶🐶🥛']),
            SATZ('Der Bub spielt mit dem Hund im Schnee.', ['👦🐶❄️', '👦🐱❄️', '👦🐶☀️']),
            SATZ('Drei Fische und ein Krebs schwimmen im Meer.', ['🐟🐟🐟🦀', '🐟🐟🦀', '🐟🐟🐟🐙']),
            SATZ('Das Mädchen fährt mit dem Rad zur Schule.', ['👧🚲🏫', '👧🚌🏫', '👦🚲🏫']),
            SATZ('Opa liest die Zeitung und trinkt Kaffee.', ['👴📰☕', '👴📖☕', '👵📰☕']),
            SATZ('In der Nacht scheinen der Mond und viele Sterne.', ['🌙⭐⭐⭐', '☀️⭐⭐⭐', '🌙☁️☁️']),
            SATZ('Ein Hase knabbert an einer Karotte.', ['🐰🥕', '🐰🍎', '🐭🥕']),
            SATZ('Vier Äpfel und eine Birne liegen auf dem Tisch.', ['🍎🍎🍎🍎🍐', '🍎🍎🍎🍐', '🍎🍎🍎🍎🍌']),
            SATZ('Es regnet, aber der Bub hat einen Schirm.', ['🌧️👦☂️', '🌧️👦', '☀️👦☂️']),
            SATZ('Die Kuh steht neben dem Schwein.', ['🐮🐷', '🐮🐑', '🐴🐷']),
            SATZ('Zum Geburtstag gibt es Torte und Luftballons.', ['🎂🎈', '🎂🎁', '🍕🎈']),
            SATZ('Der Affe sitzt im Baum und isst eine Banane.', ['🌳🐵🍌', '🌳🐵🍎', '🌳🐻🍌']),
          ],
        },
        {
          id: 'l2-bild-zum-satz', titel: 'Welcher Satz passt?',
          aufgaben: [
            BILDSATZ('🐶🛁', ['Der Hund sitzt in der Badewanne.', 'Der Hund sitzt in seinem Korb.', 'Die Katze sitzt in der Badewanne.']),
            BILDSATZ('🦊🌲🌙', ['In der Nacht schleicht ein Fuchs durch den Wald.', 'Am Tag schleicht ein Fuchs durch den Wald.', 'In der Nacht schleicht eine Katze durch den Wald.']),
            BILDSATZ('👦⚽🥅', ['Der Bub schießt ein Tor.', 'Der Bub wirft einen Korb.', 'Das Mädchen schießt ein Tor.']),
            BILDSATZ('🐦🐦🐦🌳', ['Drei Vögel sitzen im Baum.', 'Zwei Vögel sitzen im Baum.', 'Drei Vögel sitzen am Dach.']),
            BILDSATZ('⛄🧣🎩', ['Der Schneemann trägt Schal und Hut.', 'Der Schneemann trägt eine Haube.', 'Der Schneemann hat keinen Hut.']),
            BILDSATZ('🐻🍯🐝', ['Der Bär nascht Honig, eine Biene summt.', 'Der Bär schläft, eine Biene summt.', 'Der Hase nascht Honig, eine Biene summt.']),
            BILDSATZ('🚒🔥', ['Die Feuerwehr fährt zum Brand.', 'Die Rettung fährt zum Brand.', 'Die Feuerwehr fährt zum Bäcker.']),
            BILDSATZ('🌧️🐸', ['Im Regen sitzt ein Frosch.', 'In der Sonne sitzt ein Frosch.', 'Im Regen sitzt eine Schnecke.']),
            BILDSATZ('🐔🥚🥚', ['Das Huhn hat zwei Eier gelegt.', 'Das Huhn hat drei Eier gelegt.', 'Die Ente hat zwei Eier gelegt.']),
            BILDSATZ('👧📖🛏️', ['Das Mädchen liest im Bett.', 'Das Mädchen schläft im Bett.', 'Das Mädchen liest im Garten.']),
          ],
        },
      ],
    },
    {
      id: 'l2-unsinn', titel: 'Unsinn finden', symbol: '🤪', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-unsinn-stimmt', titel: 'Kann das stimmen?',
          aufgaben: [
            S('Die Kuh fährt mit dem Fahrrad in die Schule.', false, { frage: 'Kann das stimmen?' }),
            S('Im Sommer gehen viele Kinder ins Schwimmbad.', true, { frage: 'Kann das stimmen?' }),
            S('Der Fisch klettert schnell auf den hohen Baum.', false, { frage: 'Kann das stimmen?' }),
            S('Am Morgen putze ich mir die Zähne.', true, { frage: 'Kann das stimmen?' }),
            S('Der Schneemann schwitzt in der Sauna.', false, { frage: 'Kann das stimmen?' }),
            S('Im Herbst fallen die Blätter von den Bäumen.', true, { frage: 'Kann das stimmen?' }),
            S('Mein Hund hat mir heute ein Buch vorgelesen.', false, { frage: 'Kann das stimmen?' }),
            S('Zum Frühstück esse ich eine Semmel mit Butter.', true, { frage: 'Kann das stimmen?' }),
            S('Am Abend geht die Sonne unter.', true, { frage: 'Kann das stimmen?' }),
            S('Der Elefant versteckt sich in der Zuckerdose.', false, { frage: 'Kann das stimmen?' }),
            S('Wenn es regnet, wird die Wiese nass.', true, { frage: 'Kann das stimmen?' }),
            S('Papa tankt das Auto mit Orangensaft voll.', false, { frage: 'Kann das stimmen?' }),
            S('Im Jänner ist es bei uns meistens kalt.', true, { frage: 'Kann das stimmen?' }),
            S('Die Katze fliegt mit dem Flugzeug zum Mond.', false, { frage: 'Kann das stimmen?' }),
          ],
        },
        {
          id: 'l2-unsinn-wort', titel: 'Welches Wort passt nicht?',
          aufgaben: [
            { typ: 'markieren', frage: 'Ein Wort passt nicht. Tippe es an.', satz: 'Die Kuh gibt jeden Tag frische Limonade.', richtig: ['Limonade'], hilfe: 'Die Kuh gibt Milch, keine Limonade.' },
            { typ: 'markieren', frage: 'Ein Wort passt nicht. Tippe es an.', satz: 'Wir trinken heißen Tee aus der Gabel.', richtig: ['Gabel'], hilfe: 'Tee trinkt man aus einer Tasse oder einem Häferl.' },
            { typ: 'markieren', frage: 'Ein Wort passt nicht. Tippe es an.', satz: 'Der Hund bellt, die Katze miaut und die Kuh kräht.', richtig: ['kräht'], hilfe: 'Die Kuh muht. Krähen tut der Hahn.' },
            { typ: 'markieren', frage: 'Ein Wort passt nicht. Tippe es an.', satz: 'Ich schneide das Brot mit dem Löffel.', richtig: ['Löffel'], hilfe: 'Brot schneidet man mit einem Messer.' },
            { typ: 'markieren', frage: 'Ein Wort passt nicht. Tippe es an.', satz: 'Mama gießt die Blumen mit Ketchup.', richtig: ['Ketchup'], hilfe: 'Blumen gießt man mit Wasser.' },
            { typ: 'markieren', frage: 'Ein Wort passt nicht. Tippe es an.', satz: 'Ich putze mir die Zähne mit der Haarbürste.', richtig: ['Haarbürste'], hilfe: 'Zähne putzt man mit der Zahnbürste.' },
            { typ: 'markieren', frage: 'Ein Wort passt nicht. Tippe es an.', satz: 'Die Maus frisst gern Käse und Steine.', richtig: ['Steine'], hilfe: 'Steine kann man nicht fressen.' },
            { typ: 'markieren', frage: 'Ein Wort passt nicht. Tippe es an.', satz: 'Der Bäcker backt frische Semmeln und Schuhe.', richtig: ['Schuhe'], hilfe: 'Schuhe kann man nicht backen.' },
            { typ: 'markieren', frage: 'Ein Wort passt nicht. Tippe es an.', satz: 'Der Fisch schwimmt im Kleiderkasten.', richtig: ['Kleiderkasten'], hilfe: 'Fische schwimmen im Wasser, zum Beispiel im Teich.' },
            { typ: 'markieren', frage: 'Ein Wort passt nicht. Tippe es an.', satz: 'Der Vogel baut sein Nest aus Schokolade.', richtig: ['Schokolade'], hilfe: 'Vögel bauen Nester aus Zweigen, Gras und Moos.' },
          ],
        },
      ],
    },
    {
      id: 'l2-raetsel', titel: 'Wer bin ich?', symbol: '❓', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-raetsel-wer', titel: 'Leserätsel',
          aufgaben: [
            W('Ich habe lange Ohren und einen kurzen Schwanz. Ich hopple über die Wiese und mag Karotten. Wer bin ich?', ['🐰', '🐭', '🐿️', '🦊'], { vorlesen: 'Lies das Rätsel. Wer bin ich?' }),
            W('Ich habe einen harten Panzer. Ich bin sehr langsam. Wenn ich Angst habe, ziehe ich den Kopf ein. Wer bin ich?', ['🐢', '🐌', '🦔', '🐸'], { vorlesen: 'Lies das Rätsel. Wer bin ich?' }),
            W('Ich bin gelb und krumm. Affen essen mich gern. Was bin ich?', ['🍌', '🍋', '🍐', '🌽'], { vorlesen: 'Lies das Rätsel. Was bin ich?' }),
            W('Ich habe viele Stacheln. In der Nacht suche ich Futter. Im Winter halte ich Winterschlaf. Wer bin ich?', ['🦔', '🐻', '🦉', '🐿️'], { vorlesen: 'Lies das Rätsel. Wer bin ich?' }),
            W('Ich bin kalt und weiß. Im Winter falle ich leise vom Himmel. Was bin ich?', ['❄️', '☁️', '🌧️', '⭐'], { vorlesen: 'Lies das Rätsel. Was bin ich?' }),
            W('Ich bin groß und gelb. Jeden Morgen bringe ich viele Kinder zur Schule. Was bin ich?', ['🚌', '🚲', '🚂', '🚑'], { vorlesen: 'Lies das Rätsel. Was bin ich?' }),
            W('Ich habe Zeiger und Ziffern. Ich zeige dir, wie spät es ist. Was bin ich?', ['⏰', '📅', '📏', '💡'], { vorlesen: 'Lies das Rätsel. Was bin ich?' }),
            W('Ich lebe im Meer. Ich habe acht Arme und kann Tinte spritzen. Wer bin ich?', ['🐙', '🦀', '🐟', '🐳'], { vorlesen: 'Lies das Rätsel. Wer bin ich?' }),
            W('Ich bin rot und rund. Aus mir macht man Ketchup und Soße. Was bin ich?', ['🍅', '🍎', '🍒', '🌶️'], { vorlesen: 'Lies das Rätsel. Was bin ich?' }),
            W('Ich bin sehr groß und grau. Ich habe einen langen Rüssel und große Ohren. Wer bin ich?', ['🐘', '🦏', '🦒', '🐪'], { vorlesen: 'Lies das Rätsel. Wer bin ich?' }),
            W('Ich habe bunte Flügel, aber ich bin kein Vogel. Früher war ich eine Raupe. Wer bin ich?', ['🦋', '🐦', '🐝', '🦇'], { vorlesen: 'Lies das Rätsel. Wer bin ich?' }),
            W('Man findet mich im Wald. Ich habe einen Hut, aber keinen Kopf. Viele sagen Schwammerl zu mir. Was bin ich?', ['🍄', '🌰', '🌲', '🍂'], { vorlesen: 'Lies das Rätsel. Was bin ich?' }),
            W('Ich bin ein Lernmon. In meinem Bauch brennt ein Feuer. Wenn ich niese, fliegen Funken. Wer bin ich?', ['Glutti', 'Tropfi', 'Knospi', 'Zappel'], { vorlesen: 'Lies das Rätsel. Wer bin ich?' }),
            W('Ich bin ein Lernmon aus Wasser. Wo ich hingehe, gibt es nasse Lacken. Mein Name klingt wie ein Tropfen. Wer bin ich?', ['Tropfi', 'Glutti', 'Sternli', 'Zweigi'], { vorlesen: 'Lies das Rätsel. Wer bin ich?' }),
            W('Ich bin ein Lernmon. In der Nacht leuchte ich am Himmel wie ein Stern. Wer bin ich?', ['Sternli', 'Moosi', 'Brutzel', 'Blubbs'], { vorlesen: 'Lies das Rätsel. Wer bin ich?' }),
          ],
        },
      ],
    },
    {
      id: 'l2-anweisungen', titel: 'Lies und tu es!', symbol: '🎯', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-anweisungen-tippen', titel: 'Lies und tippe',
          aufgaben: [
            TUN('Tippe auf das Tier, das bellen kann.', ['🐶', '🐱', '🐮', '🐔']),
            TUN('Tippe auf das Obst, das gelb ist.', ['🍌', '🍎', '🍇', '🍓']),
            TUN('Tippe auf die Zahl, die nach 7 kommt.', ['8', '6', '9', '17']),
            TUN('Tippe auf das Fahrzeug, das auf Schienen fährt.', ['🚂', '🚗', '🚲', '✈️']),
            TUN('Tippe auf das Tier, das keine Beine hat.', ['🐍', '🐸', '🐔', '🕷️']),
            TUN('Tippe auf das Wort, das mit „Sch“ beginnt.', ['Schule', 'Sonne', 'Tasche', 'Fisch']),
            TUN('Tippe auf das kürzeste Wort.', ['Ei', 'Hund', 'Katze', 'Banane']),
            TUN('Tippe auf das Wort mit den meisten Buchstaben.', ['Schokolade', 'Kuchen', 'Torte', 'Eis']),
            TUN('Tippe auf das Ding, das man im Winter braucht.', ['🧣', '👙', '🕶️', '⛱️']),
            TUN('Tippe auf die Zahl, die zwischen 4 und 6 liegt.', ['5', '3', '7', '46']),
            TUN('Tippe auf das Tier, das Eier legt und gut schwimmen kann.', ['🦆', '🐔', '🐶', '🐴']),
            TUN('Tippe auf das Wort, das kein Tier ist.', ['Tisch', 'Fisch', 'Frosch', 'Fuchs']),
            TUN('Tippe auf den Namen, den man auch rückwärts gleich liest.', ['Anna', 'Lena', 'Emma', 'Mia']),
            TUN('Tippe auf das Gemüse.', ['🥕', '🍓', '🍒', '🍪']),
          ],
        },
        {
          id: 'l2-anweisungen-schreiben', titel: 'Lies und schreib',
          aufgaben: [
            E('Welches Tier bellt: Katze, Hund oder Kuh? Schreib es auf.', 'Hund'),
            E('Ein Wort passt nicht: Apfel, Birne, Auto, Banane. Schreib es auf.', 'Auto'),
            EZ('Zähle die Buchstaben im Wort SONNE. Schreib die Zahl.', '5'),
            E('Welcher Monat kommt nach dem Dezember? Schreib ihn auf.', ['Jänner', 'Januar']),
            E('Schreib das längste Wort ab: Ei, Haus, Schmetterling.', 'Schmetterling'),
            E('Welches Wort reimt sich auf „Maus“: Haus, Hose oder Hut? Schreib es auf.', 'Haus'),
            E('Nimm das Wort „Hose“. Tausche das H gegen ein R. Schreib das neue Wort.', 'Rose'),
            E('Nimm das Wort „Maus“. Tausche das M gegen ein H. Schreib das neue Wort.', 'Haus'),
            E('Was ist kleiner: ein Elefant oder eine Maus? Schreib das Tier auf.', 'Maus'),
            E('Welches kurze Wort steckt am Anfang von „Haustür“? Schreib es auf.', 'Haus'),
            EZ('Wie viele Wörter hat dieser Satz: Der Hund schläft.', '3'),
          ],
        },
      ],
    },
    {
      id: 'l2-reihenfolge', titel: 'Was passiert zuerst?', symbol: '🔢', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-reihenfolge-saetze', titel: 'Sätze ordnen',
          aufgaben: [
            SO('Bring die Sätze in die richtige Reihenfolge.', ['Lena legt einen Samen in den Topf.', 'Sie gießt die Erde jeden Tag.', 'Nach ein paar Wochen blüht eine Blume.']),
            SO('Bring die Sätze in die richtige Reihenfolge.', ['Es beginnt zu schneien.', 'Die Kinder bauen einen Schneemann.', 'Die Sonne kommt und der Schneemann schmilzt.']),
            SO('Bring die Sätze in die richtige Reihenfolge.', ['Mama schlägt die Eier in die Schüssel.', 'Sie rührt Mehl und Milch dazu.', 'Sie bäckt die Palatschinken in der Pfanne.', 'Alle essen die Palatschinken mit Marmelade.']),
            SO('Bring die Sätze in die richtige Reihenfolge.', ['Der Wecker klingelt.', 'Ali steigt aus dem Bett.', 'Ali zieht die Schuhe an und geht los.', 'Ali kommt in der Schule an.']),
            SO('Bring die Sätze in die richtige Reihenfolge.', ['Eine Raupe schlüpft aus dem Ei.', 'Die Raupe frisst viele Blätter.', 'Sie wird zu einer Puppe.', 'Aus der Puppe schlüpft ein Schmetterling.']),
            SO('Bring die Sätze in die richtige Reihenfolge.', ['Glutti findet ein Ei im Gras.', 'Glutti wärmt das Ei mit seinem Feuer.', 'Das Ei bekommt einen Riss.', 'Ein kleines Küken schlüpft heraus.']),
            SO('Bring die Sätze in die richtige Reihenfolge.', ['Emma kauft ein Geschenk.', 'Sie packt es in buntes Papier ein.', 'Sie schenkt es Mia zum Geburtstag.', 'Mia packt es aus und freut sich.']),
            SO('Bring die Sätze in die richtige Reihenfolge.', ['Tropfi sieht eine große Lacke.', 'Tropfi nimmt Anlauf.', 'Tropfi springt hinein.', 'Alle sind nass und lachen.']),
            SO('Bring die Sätze in die richtige Reihenfolge.', ['Der Hund sieht eine Katze.', 'Er rennt los und bellt.', 'Die Katze springt auf den Baum.', 'Der Hund sitzt unten und wartet.']),
            SO('Bring die Sätze in die richtige Reihenfolge.', ['Jonas putzt sich die Zähne.', 'Er legt sich ins Bett.', 'Papa liest ihm eine Geschichte vor.', 'Jonas schläft ein.']),
            SO('Bring die Sätze in die richtige Reihenfolge.', ['Knospi gräbt ein Loch.', 'Knospi setzt einen kleinen Baum hinein.', 'Knospi schüttet Erde darauf und gießt.', 'Viele Jahre später ist der Baum groß.']),
            SO('Bring die Sätze in die richtige Reihenfolge.', ['Zappel sieht dunkle Wolken.', 'Es donnert und blitzt.', 'Es regnet lange.', 'Danach steht ein Regenbogen am Himmel.']),
            SO('Bring die Sätze in die richtige Reihenfolge.', ['Die Kinder ziehen die Turnschuhe an.', 'Sie laufen in den Turnsaal.', 'Die Lehrerin pfeift.', 'Das Spiel beginnt.']),
          ],
        },
      ],
    },
    {
      id: 'l2-geschichten', titel: 'Geschichten', symbol: '📖', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-geschichten-alltag', titel: 'Geschichten zum Lesen',
          aufgaben: [
            T('Der verschwundene Turnbeutel',
              'Am Montag hat Lena Turnen. Doch ihr Turnbeutel ist weg! Sie sucht in der Garderobe und unter ihrem Tisch. Nichts.\n\nDa kommt Ali in die Klasse. Er hält einen blauen Beutel hoch. „Gehört der dir? Er lag im Bus“, sagt er.\n\nLena strahlt. „Danke, Ali! Ohne Turnschuhe hätte ich nicht mitturnen dürfen.“ In der Pause teilt sie ihre Jause mit Ali.', [
              W('Wo sucht Lena den Beutel?', ['in der Garderobe', 'im Turnsaal', 'im Bus']),
              W('Wo war der Turnbeutel?', ['im Bus', 'im Turnsaal', 'in der Garderobe']),
              W('Welche Farbe hat der Beutel?', ['blau', 'rot', 'grün']),
              S('Lena teilt ihre Jause mit Ali.', true),
            ]),
            T('Ein Igel im Garten',
              'Am Abend sieht Jonas etwas im Garten. Es raschelt unter der Hecke. Ein kleiner Igel schnuppert im Laub.\n\nJonas will ihm Milch geben. Aber Oma sagt: „Milch macht Igeln Bauchweh. Gib ihm lieber ein Schälchen Wasser.“\n\nJonas stellt eine Schale Wasser hin. Der Igel trinkt ein paar Schlucke. Dann trippelt er davon. „Komm morgen wieder!“, ruft Jonas leise.', [
              W('Wann sieht Jonas den Igel?', ['am Abend', 'am Morgen', 'zu Mittag']),
              S('Igel sollen Milch trinken.', false),
              W('Was gibt Jonas dem Igel?', ['Wasser', 'Milch', 'Saft']),
              L('Der Igel schnuppert im __.', ['Laub', 'Schnee', 'Sand']),
            ]),
            T('Beim Bäcker',
              'Mia darf heute allein zum Bäcker gehen. Mama gibt ihr fünf Euro und einen Zettel. Darauf steht: vier Semmeln und ein Kipferl.\n\nBeim Bäcker ist es warm und es riecht nach frischem Brot. Mia liest den Zettel vor. Die Verkäuferin packt alles in ein Sackerl.\n\n„Das macht vier Euro“, sagt sie. Mia bekommt einen Euro zurück. Stolz läuft sie nach Hause.', [
              EZ('Wie viele Semmeln soll Mia kaufen?', '4'),
              W('Was kauft Mia noch?', ['ein Kipferl', 'ein Brot', 'eine Torte']),
              EZ('Wie viele Euro bekommt Mia zurück?', '1'),
              W('Wie fühlt sich Mia am Ende?', ['stolz', 'traurig', 'wütend']),
            ]),
            T('Das Wettrennen',
              'Beim Sportfest laufen Tim und Emma um die Wette. Tim ist schnell gestartet. Doch in der Kurve stolpert er und fällt hin.\n\nEmma bleibt stehen. Sie hilft Tim auf. Gemeinsam laufen sie weiter und kommen als Letzte ins Ziel.\n\nDie anderen Kinder klatschen trotzdem am lautesten. Die Lehrerin sagt: „Ihr zwei bekommt heute den Preis für die beste Freundschaft.“', [
              W('Was passiert in der Kurve?', ['Tim stolpert.', 'Emma stolpert.', 'Tim gewinnt.']),
              S('Emma läuft allein weiter.', false),
              W('Welchen Preis bekommen die beiden?', ['für die beste Freundschaft', 'für das schnellste Rennen', 'für den weitesten Sprung']),
              SO('Was passiert zuerst? Bring in die richtige Reihenfolge.', ['Tim stolpert.', 'Emma hilft Tim auf.', 'Die Kinder klatschen.']),
            ]),
            T('Schwammerl suchen',
              'Am Sonntag geht Familie Berger in den Wald. Sie wollen Schwammerl suchen. Papa hat einen Korb dabei.\n\nLisa findet einen großen roten Pilz mit weißen Punkten. „Nicht angreifen!“, ruft Papa. „Das ist ein Fliegenpilz. Der ist giftig.“\n\nBald entdeckt Lisa ein paar gelbe Eierschwammerl. Papa schaut sie genau an. Die darf sie pflücken. Am Abend kocht Mama daraus eine Soße mit Knödeln.', [
              W('Was sucht die Familie im Wald?', ['Schwammerl', 'Beeren', 'Kastanien']),
              W('Wie sieht der Fliegenpilz aus?', ['rot mit weißen Punkten', 'gelb mit braunen Punkten', 'weiß mit roten Streifen']),
              S('Der Fliegenpilz ist giftig.', true),
              L('Mama kocht eine Soße mit __.', ['Knödeln', 'Nudeln', 'Reis']),
            ]),
          ],
        },
      ],
    },
    {
      id: 'l2-monster', titel: 'Lernmon-Abenteuer', symbol: '👾', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-monster-geschichten', titel: 'Abenteuer der Lernmons',
          aufgaben: [
            T('Glutti backt Kekse',
              'Glutti will für seine Freunde Kekse backen. Er rührt Butter, Zucker und Mehl zusammen. Dann formt er kleine Sterne.\n\nEinen Backofen braucht Glutti nicht. Er pustet einfach heiße Luft auf das Blech. Doch er pustet zu stark! Die Kekse werden schwarz.\n\nGlutti ist traurig. Aber Tropfi hat eine Idee: „Versuch es noch einmal, aber ganz sanft!“ Beim zweiten Mal werden die Kekse goldbraun und knusprig.', [
              W('Welche Form haben die Kekse?', ['Sterne', 'Herzen', 'Monde']),
              W('Warum werden die Kekse schwarz?', ['Glutti pustet zu stark.', 'Glutti vergisst die Kekse.', 'Der Ofen ist kaputt.']),
              E('Wer hat eine Idee? Schreib den Namen.', 'Tropfi'),
              S('Beim zweiten Mal gelingen die Kekse.', true),
            ]),
            T('Zappel als Lampe',
              'Es ist ein stürmischer Abend. Plötzlich wird es im ganzen Haus dunkel. Der Strom ist weg! Mia kann ihr Buch nicht mehr lesen.\n\nDa summt es unter dem Bett. Zappel kriecht hervor. Er knistert und leuchtet hellblau wie eine kleine Lampe.\n\nMia lacht. Sie kuschelt sich mit dem Buch an Zappel und liest weiter. Als der Strom wieder da ist, schlafen beide schon tief.', [
              W('Warum wird es dunkel?', ['Der Strom ist weg.', 'Mia dreht das Licht ab.', 'Die Sonne geht unter.']),
              W('Wie leuchtet Zappel?', ['hellblau', 'rot', 'grün']),
              S('Mia fürchtet sich vor Zappel.', false),
              W('Was macht Mia mit Zappel?', ['Sie liest weiter.', 'Sie spielt Karten.', 'Sie geht hinaus.']),
            ]),
            T('Knospi und der kahle Baum',
              'Im Herbst sitzt Knospi traurig unter einem Baum. Jeden Tag fallen mehr Blätter herunter. Bald ist der Baum ganz kahl.\n\n„Ist der Baum krank?“, fragt Knospi die alte Eule. Die Eule lacht. „Nein, er ruht sich nur aus. Im Winter schläft er. Im Frühling bekommt er neue Blätter.“\n\nKnospi wartet geduldig. Und wirklich: Im März sieht er kleine grüne Knospen an den Zweigen.', [
              W('Warum ist Knospi traurig?', ['Der Baum verliert seine Blätter.', 'Knospi hat großen Hunger.', 'Die Eule ist weggeflogen.']),
              W('Wen fragt Knospi?', ['die alte Eule', 'den Igel', 'den Fuchs']),
              S('Der Baum ist krank.', false),
              L('Im März sieht Knospi kleine grüne __.', ['Knospen', 'Äpfel', 'Vögel']),
            ]),
            T('Der Schlüssel im See',
              'Opa Franz sitzt am Steg und ist ganz unglücklich. Sein Schlüssel ist ins Wasser gefallen. Der See ist tief.\n\nBlubbs und Plitsch hören das. Blubbs taucht hinunter bis zum Grund. Dort ist es dunkel. Plitsch bleibt oben. Er sieht den Schlüssel im Wasser glitzern und ruft: „Links! Weiter links!“\n\nEndlich packt Blubbs den Schlüssel. Opa Franz freut sich so sehr, dass er beide auf ein Eis einlädt.', [
              W('Was ist ins Wasser gefallen?', ['Opas Schlüssel', 'Opas Brille', 'Opas Hut']),
              W('Wer taucht hinunter?', ['Blubbs', 'Plitsch', 'Opa Franz']),
              W('Was macht Plitsch?', ['Er ruft, wohin Blubbs muss.', 'Er holt eine lange Angel.', 'Er springt auch ins Wasser.']),
              S('Opa lädt die beiden auf ein Eis ein.', true),
            ]),
            T('Bogi sucht seine Farben',
              'Nach einem Gewitter wacht Bogi auf. Bogi ist das Regenbogen-Lernmon. Aber oje: Bogi ist ganz weiß! Alle Farben sind weg.\n\nBogi fragt die Blumen auf der Wiese. Der Mohn schenkt ihm Rot, die Sonnenblume Gelb. Das Gras gibt ihm Grün und der Himmel Blau.\n\nAm Ende leuchtet Bogi wieder in allen Farben. Er bedankt sich und spannt sich als Regenbogen über das ganze Tal.', [
              W('Was ist nach dem Gewitter los?', ['Bogis Farben sind weg.', 'Bogi ist sehr krank.', 'Bogi hat sich verirrt.']),
              W('Wer schenkt Bogi die Farbe Gelb?', ['die Sonnenblume', 'der Mohn', 'das Gras']),
              L('Das Gras gibt Bogi __.', ['Grün', 'Blau', 'Rot']),
              S('Am Ende ist Bogi wieder bunt.', true),
            ]),
          ],
        },
      ],
    },
    {
      id: 'l2-sachtexte', titel: 'Tiere und Natur', symbol: '🦔', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-sachtexte-tiere', titel: 'Sachtexte lesen',
          aufgaben: [
            T('Der Igel',
              'Der Igel ist ein kleines Säugetier. Auf seinem Rücken hat er etwa 6000 bis 8000 Stacheln. Wenn er Angst hat, rollt er sich zu einer stacheligen Kugel zusammen.\n\nAm Tag schläft der Igel. In der Nacht sucht er Futter. Er frisst Käfer, Würmer, Schnecken und Raupen.\n\nIm Herbst frisst er sich ein dickes Fettpolster an. Dann baut er sich ein Nest aus Laub und hält Winterschlaf, oft bis in den April.', [
              W('Wann sucht der Igel Futter?', ['in der Nacht', 'am Vormittag', 'zu Mittag']),
              W('Was macht der Igel, wenn er Angst hat?', ['Er rollt sich zusammen.', 'Er läuft schnell weg.', 'Er klettert auf einen Baum.']),
              S('Der Igel frisst Schnecken und Würmer.', true),
              L('Im Winter hält der Igel __.', ['Winterschlaf', 'Mittagsschlaf', 'Wache']),
            ]),
            T('Das Eichhörnchen',
              'Eichhörnchen leben im Wald und in Parks. Mit ihren scharfen Krallen klettern sie flink auf Bäume. Der buschige Schwanz hilft ihnen, beim Springen das Gleichgewicht zu halten.\n\nIhr Nest heißt Kobel. Es ist rund und aus Zweigen, Moos und Blättern gebaut.\n\nIm Herbst vergraben Eichhörnchen Nüsse und Samen im Boden. Im Winter holen sie sich ihre Vorräte. Nicht alle Verstecke finden sie wieder. Aus manchen Samen wachsen dann neue Bäume.', [
              E('Wie heißt das Nest des Eichhörnchens?', 'Kobel'),
              W('Wozu braucht es den buschigen Schwanz?', ['für das Gleichgewicht', 'zum Graben', 'zum Schwimmen']),
              S('Eichhörnchen finden alle ihre Verstecke wieder.', false),
              W('Was kann aus einem vergessenen Samen wachsen?', ['ein Baum', 'ein Pilz', 'ein Stein']),
            ]),
            T('Vom Laich zum Frosch',
              'Im Frühling legt das Froschweibchen viele Eier ins Wasser. Diese Eier heißen Laich. Sie sehen aus wie kleine Kugeln aus Gelee.\n\nAus dem Laich schlüpfen Kaulquappen. Sie haben einen Schwanz und atmen wie Fische mit Kiemen.\n\nNach und nach wachsen ihnen zuerst die Hinterbeine, dann die Vorderbeine. Der Schwanz wird immer kürzer. Nach einigen Wochen ist aus der Kaulquappe ein kleiner Frosch geworden. Jetzt kann er auch an Land leben.', [
              E('Wie heißen die Eier des Frosches?', 'Laich'),
              SO('Bring in die richtige Reihenfolge.', ['Laich', 'Kaulquappe', 'Frosch']),
              W('Welche Beine wachsen zuerst?', ['die Hinterbeine', 'die Vorderbeine', 'alle zugleich']),
              S('Kaulquappen atmen mit Kiemen.', true),
            ]),
            T('Die Honigbiene',
              'Honigbienen leben in einem großen Volk zusammen. In einem Bienenstock wohnen im Sommer bis zu 50 000 Bienen. Die wichtigste Biene ist die Königin. Sie legt alle Eier.\n\nDie Arbeiterinnen fliegen von Blüte zu Blüte. Sie sammeln süßen Nektar und gelben Blütenstaub. Aus dem Nektar machen sie Honig.\n\nHat eine Biene viele Blüten gefunden, tanzt sie im Stock. So zeigt sie den anderen, wo das Futter ist.', [
              W('Wer legt die Eier?', ['die Königin', 'die Arbeiterinnen', 'alle Bienen']),
              W('Woraus machen Bienen Honig?', ['aus Nektar', 'aus Blättern', 'aus Wasser']),
              S('Bienen tanzen, um den Weg zum Futter zu zeigen.', true),
            ]),
            T('Der Marienkäfer',
              'Der Marienkäfer ist ein kleiner Käfer mit roten Flügeldecken. Viele Marienkäfer haben sieben schwarze Punkte. Darum heißen sie Siebenpunkt.\n\nManche Leute glauben, die Punkte zeigen das Alter des Käfers. Das stimmt aber nicht! Die Zahl der Punkte bleibt immer gleich.\n\nMarienkäfer sind bei Gärtnerinnen und Gärtnern sehr beliebt. Sie fressen nämlich Blattläuse, die den Pflanzen schaden. Ein einziger Marienkäfer frisst in seinem Leben Tausende Blattläuse.', [
              EZ('Wie viele Punkte hat der Siebenpunkt?', '7'),
              S('Die Punkte zeigen, wie alt der Käfer ist.', false),
              W('Warum mögen Gärtner Marienkäfer?', ['Sie fressen Blattläuse.', 'Sie singen sehr schön.', 'Sie fressen das Unkraut.']),
            ]),
          ],
        },
      ],
    },
  ];

  // =====================================================================
  // KLASSE 3
  // =====================================================================
  const K3 = [
    {
      id: 'l3-geschichten', titel: 'Geschichten', symbol: '📚', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-geschichten-alltag', titel: 'Geschichten verstehen',
          aufgaben: [
            T('Das neue Mädchen',
              'Nach den Semesterferien steht ein fremdes Mädchen vor der 3b. Sie heißt Nora und kommt aus Graz. Frau Huber setzt sie neben Ali.\n\nNora sagt den ganzen Vormittag kein Wort. In der großen Pause steht sie allein beim Fenster und schaut auf den Schulhof. Ali merkt, dass sie traurig aussieht.\n\n„Spielst du mit uns Fangen?“, fragt er. Nora schüttelt den Kopf. „Ich kenne doch niemanden.“\n\n„Mich kennst du schon“, sagt Ali und grinst. „Ich sitze neben dir.“ Da muss Nora lachen. Zögernd läuft sie mit hinaus.\n\nAm nächsten Tag wartet Nora schon vor dem Schultor auf Ali. In der Hand hält sie zwei Kipferl. „Eins ist für dich“, sagt sie. „Danke, dass du gestern gefragt hast.“', [
              W('Woher kommt Nora?', ['aus Graz', 'aus Linz', 'aus Salzburg']),
              W('Warum sagt Nora am ersten Tag kein Wort?', ['Sie ist neu und kennt niemanden.', 'Sie hat Halsweh und ist krank.', 'Sie mag Ali überhaupt nicht.']),
              S('Nora will sofort mitspielen.', false),
              W('Wie fühlt sich Nora am nächsten Tag wohl?', ['froh und dankbar', 'wütend und enttäuscht', 'müde und gelangweilt']),
              L('Nora bringt Ali ein __ mit.', ['Kipferl', 'Buch', 'Bild']),
            ]),
            T('Der Drache im Baum',
              'An einem windigen Samstag im Oktober wollen Emma und ihr Bruder Max ihren neuen Drachen steigen lassen. Er ist rot und hat einen langen Schwanz aus bunten Schleifen.\n\nAuf der Wiese hinter dem Haus läuft Max los. Emma hält die Schnur. Der Drache steigt höher und höher, bis er plötzlich in einem Baum hängen bleibt.\n\n„Jetzt ist alles kaputt!“, schimpft Max und stampft auf. Emma überlegt. Sie zieht ganz vorsichtig an der Schnur, immer ein Stück nach links, dann nach rechts. Langsam rutscht der Drache aus den Ästen.\n\nNur ein Ast hat ein kleines Loch in das Papier gerissen. Zu Hause kleben die beiden ein Pflaster darauf. „Jetzt hat er eine Kampfverletzung“, lacht Max. Am Sonntag fliegt der Drache wieder.', [
              W('In welchem Monat spielt die Geschichte?', ['im Oktober', 'im Mai', 'im Jänner']),
              W('Wo bleibt der Drache hängen?', ['in einem Baum', 'auf einem Dach', 'an einem Zaun']),
              W('Wie fühlt sich Max, als der Drache hängen bleibt?', ['wütend', 'erleichtert', 'stolz']),
              S('Emma reißt fest an der Schnur.', false),
              SO('Bring die Handlung in die richtige Reihenfolge.', ['Max läuft mit dem Drachen los.', 'Der Drache bleibt im Baum hängen.', 'Emma befreit den Drachen.', 'Die Kinder kleben ein Pflaster auf das Loch.']),
            ]),
            T('Ferien auf der Alm',
              'In den Sommerferien besucht Jonas seine Tante auf der Alm. Die Hütte steht hoch oben in den Bergen, weit weg von jeder Straße. Es gibt keinen Fernseher und kaum Handyempfang.\n\n„Hier ist es langweilig“, mault Jonas am ersten Abend.\n\nDoch am nächsten Morgen weckt ihn die Tante schon um sechs Uhr. Gemeinsam melken sie die Kühe. Danach zeigt sie ihm, wie man aus Rahm Butter rührt. Am Nachmittag wandern sie zu einem kleinen See. Dort pfeift plötzlich ein Murmeltier. „Es warnt seine Familie vor uns“, erklärt die Tante.\n\nAm Abend sitzt Jonas müde vor der Hütte und schaut in den Himmel. So viele Sterne hat er in der Stadt noch nie gesehen. „Darf ich nächstes Jahr wiederkommen?“, fragt er.', [
              W('Wen besucht Jonas?', ['seine Tante', 'seinen Opa', 'seinen Freund']),
              W('Warum findet Jonas die Alm zuerst langweilig?', ['Es gibt keinen Fernseher und kaum Empfang.', 'Er muss den ganzen Tag im Bett liegen.', 'Er darf nicht aus der Hütte hinaus.']),
              W('Warum pfeift das Murmeltier?', ['Es warnt seine Familie.', 'Es singt ein Lied.', 'Es ruft nach Futter.']),
              S('Am Ende will Jonas nie wieder auf die Alm.', false),
            ]),
            T('Das Rätsel der Socken',
              'Bei Familie Yilmaz verschwinden seit Tagen Socken. Immer nur eine von jedem Paar! Mama sucht in der Waschmaschine, Papa hinter dem Kasten. Nichts.\n\n„Vielleicht gibt es ein Sockengespenst“, flüstert Ali seiner kleinen Schwester zu. Elif kichert, aber ein bisschen unheimlich findet sie es schon.\n\nAli will das Rätsel lösen. Er legt eine rote Socke mitten ins Vorzimmer und versteckt sich hinter der Tür. Lange passiert nichts. Dann tappen leise Pfoten über den Boden. Bello, der junge Hund, schnappt die Socke und trägt sie in sein Körbchen.\n\nUnter Bellos Decke finden sie elf Socken. Alle lachen, nur Bello schaut beleidigt, als Mama ihm seinen Schatz wegnimmt. Seitdem bekommt er eine alte Socke zum Spielen.', [
              W('Was verschwindet bei Familie Yilmaz?', ['immer eine Socke von einem Paar', 'immer ein Schuh von einem Paar', 'immer eine Haube vom Haken']),
              W('Warum legt Ali eine Socke ins Vorzimmer?', ['Er will den Dieb beobachten.', 'Er hat sie dort verloren.', 'Er will Elif damit ärgern.']),
              EZ('Wie viele Socken finden sie unter der Decke?', '11'),
              W('Warum schaut Bello beleidigt?', ['Mama nimmt ihm seinen Schatz weg.', 'Er bekommt heute kein Futter.', 'Ali schimpft laut mit ihm.']),
              S('Es gibt wirklich ein Sockengespenst.', false),
            ]),
          ],
        },
      ],
    },
    {
      id: 'l3-monster', titel: 'Lernmon-Abenteuer', symbol: '👾', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-monster-geschichten', titel: 'Mutige Lernmons',
          aufgaben: [
            T('Brutzel im Schnee',
              'Im Jänner liegt im Lernmon-Wald hoher Schnee. Die Feuer-Lernmons mögen den Winter nicht besonders, denn Kälte macht ihr Feuer schwach. Brutzel bleibt am liebsten in seiner warmen Höhle.\n\nEines Morgens klopft es aufgeregt. Draußen steht Moosi, ganz steif vor Kälte. „Hilfe! Die Vogelfamilie in der alten Eiche ist eingeschneit. Die Kleinen frieren!“\n\nBrutzel zögert. Doch dann denkt er an die kleinen Vögel. Er wickelt sich einen dicken Schal um und stapft los.\n\nBei der Eiche schmilzt Brutzel mit seinem warmen Atem den Schnee vom Astloch. Dann setzt er sich vor den Baum und glüht, so hell er kann. Bald piepsen die Vogelkinder wieder fröhlich.\n\nAls Brutzel zurück in seiner Höhle ist, ist er müde und durchgefroren. Aber er lächelt. „Manchmal muss man eben mutig sein“, sagt er.', [
              W('Warum bleibt Brutzel im Winter gern in der Höhle?', ['Kälte macht sein Feuer schwach.', 'Er hat Angst vor den Vögeln.', 'Er ist schon lange krank.']),
              W('Wer bittet Brutzel um Hilfe?', ['Moosi', 'Tropfi', 'Zappel']),
              W('Wie hilft Brutzel den Vögeln?', ['Er schmilzt den Schnee und wärmt sie.', 'Er trägt sie in seine warme Höhle.', 'Er baut ihnen ein neues Nest.']),
              S('Brutzel geht sofort los, ohne zu zögern.', false),
              W('Was meint Brutzel mit seinem letzten Satz?', ['Man soll helfen, auch wenn es schwer ist.', 'Im Winter soll man daheim bleiben.', 'Vögel sind gefährliche Tiere.']),
            ]),
            T('Ziffi zählt die Sterne',
              'Ziffi liebt Zahlen. Er zählt alles: die Stufen der Stiege, die Blätter am Kleeblatt, die Schuppen am Tannenzapfen. Eines Nachts beschließt er: „Heute zähle ich alle Sterne!“\n\nEr legt sich ins Gras und beginnt: „Eins, zwei, drei …“ Bei 347 weiß er nicht mehr, welche Sterne er schon gezählt hat. Er fängt von vorne an. Und noch einmal. Ziffi wird ganz zappelig vor Ärger.\n\nDa schwebt Sternli herbei. „Niemand kann alle Sterne zählen“, sagt Sternli. „Es sind viel zu viele. Aber ich zeige dir einen Trick.“ Sternli zeigt auf sieben helle Sterne. „Das ist der Große Wagen. Siehst du den Kasten und die Deichsel?“\n\nZiffi zählt nach. Genau sieben! Von nun an sucht er jede Nacht Sternbilder statt einzelner Sterne. Und die kann man wirklich zählen.', [
              W('Was will Ziffi in dieser Nacht tun?', ['alle Sterne zählen', 'einen Stern fangen', 'Sternli besuchen']),
              EZ('Bis zu welcher Zahl kommt Ziffi beim ersten Versuch?', '347'),
              W('Warum ärgert sich Ziffi?', ['Er verliert immer wieder den Überblick.', 'Sternli lacht ihn laut aus.', 'Es beginnt plötzlich zu regnen.']),
              EZ('Aus wie vielen hellen Sternen besteht der Große Wagen?', '7'),
              W('Was bedeutet „zappelig“ in der Geschichte?', ['unruhig', 'müde', 'fröhlich']),
            ]),
            T('Plitsch rettet den Bach',
              'Plitsch wohnt in einem klaren Bach am Waldrand. Jeden Morgen schwimmt er mit den Forellen um die Wette. Doch eines Tages ist das Wasser trüb. Zwischen den Steinen hängen Sackerl, Dosen und ein kaputter Schwimmreifen. Die Forellen sind verschwunden.\n\n„Wer macht so etwas?“, fragt Plitsch traurig. Er schwimmt bachaufwärts. Bei der Brücke findet er den Grund: Nach einem Fest haben Leute ihren Müll einfach liegen gelassen. Der Wind hat ihn in den Bach geweht.\n\nPlitsch holt seine Freunde. Zweigi baut aus Ästen einen Rechen und fischt damit den Müll aus dem Wasser. Kokeli sortiert alles in Papier, Plastik und Metall. Und Tropfi malt ein großes Schild: „Bitte Müll mitnehmen!“\n\nNach ein paar Tagen ist der Bach wieder klar. Und eines Morgens sind auch die Forellen zurück.', [
              W('Woran merkt Plitsch, dass etwas nicht stimmt?', ['Das Wasser ist trüb.', 'Der Bach ist ausgetrocknet.', 'Es regnet seit Tagen.']),
              W('Wie ist der Müll in den Bach gekommen?', ['Der Wind hat ihn hineingeweht.', 'Die Forellen haben ihn gebracht.', 'Zweigi hat ihn dort verloren.']),
              W('Wer malt das Schild?', ['Tropfi', 'Kokeli', 'Zweigi']),
              SO('Bring die Handlung in die richtige Reihenfolge.', ['Das Wasser ist trüb.', 'Plitsch findet den Müll bei der Brücke.', 'Die Freunde räumen den Bach auf.', 'Die Forellen kommen zurück.']),
            ]),
          ],
        },
      ],
    },
    {
      id: 'l3-sachtexte', titel: 'Sachtexte', symbol: '🔬', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-sachtexte-natur', titel: 'Tiere und Natur',
          aufgaben: [
            T('Die Fledermaus',
              'Fledermäuse sind die einzigen Säugetiere, die richtig fliegen können. Ihre Flügel sind eine dünne Flughaut, die zwischen den langen Fingern gespannt ist.\n\nTagsüber schlafen Fledermäuse an dunklen Orten, zum Beispiel in Höhlen, auf Dachböden oder in hohlen Bäumen. Dabei hängen sie mit dem Kopf nach unten.\n\nErst in der Dämmerung gehen sie auf die Jagd. Die Fledermäuse in Österreich fressen Insekten, vor allem Mücken und Nachtfalter. Im Dunkeln finden sie ihre Beute mit den Ohren: Sie stoßen sehr hohe Rufe aus, die wir Menschen nicht hören können. Das Echo verrät ihnen, wo ein Insekt fliegt oder wo ein Hindernis ist.\n\nIm Winter gibt es keine Insekten. Darum halten Fledermäuse Winterschlaf. Wer sie dabei weckt, kann sie in Lebensgefahr bringen.', [
              W('Woraus bestehen die Flügel der Fledermaus?', ['aus einer Haut zwischen den Fingern', 'aus Federn an den Armen', 'aus harten Flügeldecken']),
              W('Wann jagen Fledermäuse?', ['in der Dämmerung und nachts', 'am frühen Vormittag', 'zu Mittag in der Sonne']),
              W('Wie finden Fledermäuse im Dunkeln ihre Beute?', ['mit Rufen und deren Echo', 'mit ihrer sehr guten Nase', 'mit ihren großen Augen']),
              S('Die Fledermäuse in Österreich fressen Früchte.', false),
              W('Warum soll man Fledermäuse im Winterschlaf nicht wecken?', ['Es kann für sie lebensgefährlich sein.', 'Sie beißen dann sofort zu.', 'Sie fliegen sonst nach Afrika.']),
            ]),
            T('Die Donau',
              'Die Donau ist nach der Wolga der zweitlängste Fluss Europas. Sie ist etwa 2850 Kilometer lang. Ihre Reise beginnt im Schwarzwald in Deutschland. Dort fließen zwei kleine Flüsse zusammen, die Brigach und die Breg.\n\nDanach fließt die Donau nach Osten. In Österreich kommt sie an Linz, Krems und Wien vorbei. Besonders schön ist die Wachau: Dort wachsen an den Hängen Weinreben und Marillenbäume.\n\nKein anderer Fluss der Welt fließt durch so viele Länder wie die Donau. Es sind zehn! Am Ende mündet sie in Rumänien ins Schwarze Meer.\n\nAuf der Donau fahren Frachtschiffe mit Waren und Ausflugsschiffe mit Gästen. In ihren Auen leben Biber, Reiher und viele Fische.', [
              W('Wo beginnt die Donau?', ['im Schwarzwald in Deutschland', 'in den Tiroler Alpen', 'am Schwarzen Meer']),
              EZ('Durch wie viele Länder fließt die Donau?', '10'),
              W('Welche Stadt liegt an der Donau?', ['Linz', 'Graz', 'Innsbruck']),
              L('In der Wachau wachsen Weinreben und __.', ['Marillenbäume', 'Bananenstauden', 'Palmen']),
              S('Die Donau ist der längste Fluss Europas.', false),
            ]),
            T('Das Murmeltier',
              'Murmeltiere leben in den Alpen, hoch oben auf Bergwiesen. Sie wohnen in Familien zusammen und graben tiefe Baue mit vielen Gängen in die Erde.\n\nIm Sommer fressen sie Gräser, Kräuter und Blüten. So legen sie sich eine dicke Fettschicht an. Die brauchen sie dringend, denn der Winter in den Bergen ist lang.\n\nWährend die anderen fressen, hält ein Murmeltier Wache. Es stellt sich auf die Hinterbeine und schaut sich um. Sieht es einen Adler oder einen Fuchs, stößt es einen lauten, schrillen Pfiff aus. Blitzschnell verschwinden alle in ihren Löchern.\n\nIm Herbst verschließt die Familie den Bau mit Erde und Gras. Dann kuscheln sich alle eng aneinander und halten etwa sechs Monate Winterschlaf. Dabei schlägt ihr Herz nur noch wenige Male in der Minute.', [
              W('Wo leben Murmeltiere?', ['auf Bergwiesen in den Alpen', 'in Teichen und Bächen', 'in großen Städten']),
              W('Warum pfeift ein Murmeltier?', ['Es warnt die anderen vor Gefahr.', 'Es ruft die anderen zum Essen.', 'Es freut sich über die Sonne.']),
              EZ('Wie viele Monate dauert der Winterschlaf ungefähr?', '6'),
              S('Im Winterschlaf schlägt das Herz besonders schnell.', false),
            ]),
          ],
        },
      ],
    },
    {
      id: 'l3-fabeln', titel: 'Fabeln', symbol: '🦊', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-fabeln-lesen', titel: 'Fabeln und ihre Lehre',
          aufgaben: [
            T('Der stolze Hahn',
              'Ein Hahn stolzierte jeden Morgen über den Bauernhof. „Seht mich an!“, krähte er. „Meine Federn glänzen wie Gold. Ich bin das schönste Tier hier.“ Die anderen Tiere verdrehten die Augen.\n\nEines Tages fiel ein Kätzchen in den Teich. Es strampelte und miaute verzweifelt. Der Hahn flatterte aufgeregt am Ufer hin und her, doch ins Wasser traute er sich nicht. Seine schönen Federn wären ja nass geworden!\n\nDa schwamm die unscheinbare braune Ente heran. Sie schob das Kätzchen mit ihrem Körper ans Ufer.\n\nAm Abend sprachen alle Tiere nur von der Ente. Den Hahn beachtete niemand.\n\nLehre: Was jemand wert ist, zeigt sich an seinen Taten, nicht an seinem Aussehen.', [
              W('Was hält der Hahn von sich?', ['Er hält sich für das schönste Tier.', 'Er hält sich für das schnellste Tier.', 'Er hält sich für das klügste Tier.']),
              W('Warum hilft der Hahn dem Kätzchen nicht?', ['Er will seine Federn nicht nass machen.', 'Er sieht das Kätzchen gar nicht.', 'Er schläft gerade im Stall.']),
              W('Welcher Satz passt zur Lehre?', ['Taten zählen mehr als schöne Federn.', 'Schönheit ist das Wichtigste.', 'Wasser ist für alle gefährlich.']),
            ]),
            T('Die Schnecke und die Schwalbe',
              'Eine Schwalbe sauste über die Wiese und lachte die Schnecke aus. „Du kriechst ja so langsam! Bis du beim Gartenzaun bist, ist der Sommer vorbei.“\n\nDie Schnecke antwortete ruhig: „Ich habe es nicht eilig.“\n\nAm Nachmittag zog ein heftiges Gewitter auf. Hagelkörner prasselten auf die Wiese. Die Schwalbe flog, so schnell sie konnte, zu ihrem Nest unter dem Dach. Doch der Weg war weit, und als sie ankam, war sie völlig durchnässt und zitterte.\n\nDie Schnecke zog sich einfach in ihr Haus zurück und wartete, bis das Unwetter vorüber war.\n\nAls die Sonne wieder schien, kroch die Schnecke trocken weiter. Die Schwalbe saß zerzaust auf dem Dach und war sehr still geworden.\n\nLehre: Jeder hat seine eigenen Stärken. Lach niemanden aus, nur weil er anders ist.', [
              W('Warum lacht die Schwalbe die Schnecke aus?', ['Die Schnecke ist so langsam.', 'Die Schnecke ist so klein.', 'Die Schnecke hat kein Nest.']),
              W('Was macht die Schnecke beim Gewitter?', ['Sie zieht sich in ihr Haus zurück.', 'Sie kriecht schnell unter das Dach.', 'Sie versteckt sich im Nest.']),
              W('Was ist die Lehre der Fabel?', ['Jeder hat eigene Stärken.', 'Schnell sein ist am besten.', 'Gewitter sind gefährlich.']),
              S('In einer Fabel sprechen und handeln Tiere wie Menschen.', true),
            ]),
            T('Die zwei Eichhörnchen',
              'Zwei Eichhörnchen fanden unter einem Haselstrauch gleichzeitig eine große Nuss. „Die gehört mir, ich habe sie zuerst gesehen!“, rief das eine. „Nein, mir! Ich war zuerst da!“, rief das andere.\n\nSie zogen und zerrten an der Nuss. Sie schimpften und keiften so laut, dass der ganze Wald es hörte. Keines wollte nachgeben.\n\nPlötzlich rutschte ihnen die Nuss aus den Pfoten und kullerte ins Gras. Ein Dachs, der in der Nähe geschnüffelt hatte, schnappte sie sich und verschwand damit in seinem Bau.\n\nVerdutzt sahen die beiden Eichhörnchen einander an. „Hätten wir sie doch geteilt“, seufzte das eine.\n\nLehre: Wenn zwei sich streiten, freut sich der Dritte.', [
              W('Worum streiten die Eichhörnchen?', ['um eine Nuss', 'um einen Baum', 'um ein Nest']),
              W('Wer bekommt am Ende die Nuss?', ['der Dachs', 'das erste Eichhörnchen', 'das zweite Eichhörnchen']),
              W('Was hätten die Eichhörnchen besser tun sollen?', ['die Nuss teilen', 'lauter schreien', 'schneller laufen']),
            ]),
          ],
        },
      ],
    },
    {
      id: 'l3-gedichte', titel: 'Gedichte', symbol: '🎶', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-gedichte-lesen', titel: 'Gedichte lesen',
          aufgaben: [
            T('Herbstwind',
              'Der Herbstwind pfeift ums alte Haus,\ner bläst die letzten Blätter aus.\nSie tanzen rot und gelb und braun\nund fliegen über Weg und Zaun.\n\nDer Igel baut sich voller Fleiß\naus Laub ein Bett, nicht kalt, nicht heiß.\nEr rollt sich ein und schläft geschwind,\nund draußen singt der kalte Wind.', [
              W('Welche Farben haben die Blätter im Gedicht?', ['rot, gelb und braun', 'grün, blau und weiß', 'rosa, lila und grau']),
              L('Der Herbstwind pfeift ums alte Haus, er bläst die letzten Blätter __.', ['aus', 'an', 'weg'], 'Welches Reimwort passt?'),
              W('Woraus baut der Igel sein Bett?', ['aus Laub', 'aus Moos', 'aus Stroh']),
              EZ('Wie viele Strophen hat das Gedicht?', '2'),
            ]),
            T('Lernmon-Frühstück',
              'Glutti isst zum Frühstück Glut,\ndas schmeckt dem kleinen Lernmon gut.\nTropfi trinkt den Morgentau\naus einer Glockenblume blau.\n\nKnospi knabbert frischen Klee,\ndazu ein Häferl Kräutertee.\nZappel nascht ein Blitzgewitter,\ndas ist knusprig und nicht bitter.\n\nUnd Sternli? Sternli isst nur Licht,\ndenn Semmeln mag ein Sternli nicht!', [
              W('Was isst Glutti zum Frühstück?', ['Glut', 'Klee', 'Licht']),
              W('Welches Wort reimt sich im Gedicht auf „Licht“?', ['nicht', 'Glut', 'Tee']),
              W('Was ist ein Häferl?', ['eine Tasse', 'ein Teller', 'ein Löffel']),
              S('Sternli isst gern Semmeln.', false),
            ]),
            T('Am Badesee',
              'Die Sonne glitzert auf dem See,\nich renne los, juchhe, juchhe!\nIch springe mit dem Bauch voran,\nso weit, wie ich nur springen kann.\n\nDas Wasser spritzt, die Mama lacht,\nder Papa hat ein Eis gebracht.\nEs tropft mir auf die nasse Hand,\nich schleck es schnell im warmen Sand.\n\nAm Abend fallen mir die Augen zu,\nder See liegt still in tiefer Ruh.', [
              W('Wo spielt das Gedicht?', ['an einem Badesee', 'in einem Hallenbad', 'am Meer']),
              W('Was hat Papa mitgebracht?', ['ein Eis', 'eine Semmel', 'einen Ball']),
              L('Das Wasser spritzt, die Mama lacht, der Papa hat ein Eis __.', ['gebracht', 'gekauft', 'geholt'], 'Welches Reimwort passt?'),
              EZ('Wie viele Strophen hat das Gedicht?', '3'),
            ]),
          ],
        },
        {
          id: 'l3-gedichte-reime', titel: 'Reimwörter finden',
          aufgaben: [
            L('Die Katze liegt im Sonnenschein, sie schläft und schnurrt und träumt ganz __.', ['fein', 'laut', 'leise'], 'Welches Reimwort passt?'),
            L('Im Garten steht ein Apfelbaum, er ist so hoch, man glaubt es __.', ['kaum', 'nicht', 'schon'], 'Welches Reimwort passt?'),
            L('Der Schnee fällt leise auf das Dach, die Kinder werden früh schon __.', ['wach', 'müde', 'munter'], 'Welches Reimwort passt?'),
            L('Der Frosch, der springt in seinen Teich, und alle Fische fliehen __.', ['gleich', 'schnell', 'weg'], 'Welches Reimwort passt?'),
            L('Ich bau ein Häuschen für die Maus, da schaut sie früh am Morgen __.', ['raus', 'herum', 'hervor'], 'Welches Reimwort passt?'),
            L('Am Himmel funkelt hell ein Stern, ich hab ihn ganz besonders __.', ['gern', 'lieb', 'viel'], 'Welches Reimwort passt?'),
            L('Der Hase hoppelt übers Feld, er ist der Schnellste auf der __.', ['Welt', 'Wiese', 'Erde'], 'Welches Reimwort passt?'),
            L('Die Sonne scheint, der Tag ist warm, ich nehm mein Kätzchen auf den __.', ['Arm', 'Schoß', 'Rücken'], 'Welches Reimwort passt?'),
            L('Im Herbst, da sind die Nächte kalt, der Nebel kriecht durch Feld und __.', ['Wald', 'Wiese', 'Stadt'], 'Welches Reimwort passt?'),
            L('Ein Eichhörnchen mit buschigem Schwanz macht auf dem Ast einen lustigen __.', ['Tanz', 'Sprung', 'Hupfer'], 'Welches Reimwort passt?'),
            L('Der Regen tropft auf meinen Hut, doch mit dem Schirm geht es mir __.', ['gut', 'schlecht', 'warm'], 'Welches Reimwort passt?'),
            L('Die Biene summt den ganzen Tag, weil sie die bunten Blumen __.', ['mag', 'liebt', 'sucht'], 'Welches Reimwort passt?'),
          ],
        },
      ],
    },
    {
      id: 'l3-ueberschrift', titel: 'Überschriften finden', symbol: '🏷️', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-ueberschrift-waehlen', titel: 'Welche Überschrift passt?',
          aufgaben: [
            T('Text ohne Überschrift',
              'Jeden Freitag ist in unserer Klasse Vorlesetag. Ein Kind darf sein Lieblingsbuch mitbringen und eine Seite daraus vorlesen. Alle sitzen dabei im Kreis auf Pölstern. Letzte Woche hat Tim aus einem Buch über Drachen gelesen. Danach wollten viele Kinder das Buch ausborgen.', [
              W('Welche Überschrift passt am besten?', ['Vorlesetag in unserer Klasse', 'Ein echter Drache im Klassenzimmer', 'Ein Ausflug in die Bücherei']),
              S('Der Vorlesetag ist am Montag.', false),
            ]),
            T('Text ohne Überschrift',
              'Moosi hat ein Problem: Auf seinem Rücken wachsen kleine Pilze. Das kitzelt fürchterlich! Knospi und Zweigi wollen ihm helfen. Vorsichtig zupfen sie einen Pilz nach dem anderen ab. Danach kann Moosi endlich wieder ruhig schlafen.', [
              W('Welche Überschrift passt am besten?', ['Moosi und die kitzelnden Pilze', 'Moosi geht schwimmen', 'Ein Pilz als Geschenk für Zweigi']),
              W('Wer hilft Moosi?', ['Knospi und Zweigi', 'Tropfi und Glutti', 'Sternli und Bogi']),
            ]),
            T('Text ohne Überschrift',
              'Wenn du über die Straße gehst, benutze den Schutzweg. Bleib am Rand des Gehsteigs stehen. Schau zuerst nach links, dann nach rechts und noch einmal nach links. Erst wenn kein Auto kommt oder alle Autos stehen, gehst du zügig hinüber. Lauf nie zwischen parkenden Autos auf die Fahrbahn.', [
              W('Welche Überschrift passt am besten?', ['Sicher über die Straße', 'Autos in der großen Stadt', 'Mein neues Fahrrad']),
              W('Wohin schaust du zuerst?', ['nach links', 'nach rechts', 'nach hinten']),
            ]),
            T('Text ohne Überschrift',
              'Im Herbst sammeln wir im Park Kastanien. Zu Hause bohrt Papa mit einem kleinen Bohrer Löcher hinein. Dann stecken wir Zahnstocher in die Löcher. So entstehen Beine, Hälse und Köpfe. Aus drei Kastanien hat Emma eine Giraffe gebaut, ich habe einen Igel gemacht.', [
              W('Welche Überschrift passt am besten?', ['Basteln mit Kastanien', 'Ein Besuch im Tiergarten', 'Ein Spaziergang im Wald']),
              W('Wer bohrt die Löcher?', ['Papa', 'Emma', 'die Lehrerin']),
            ]),
            T('Text ohne Überschrift',
              'Glutti hat Schluckauf. Bei jedem Hicks fliegt ein kleiner Funke aus seinem Mund. Die Freunde versuchen alles: Tropfi erschreckt ihn, Zappel kitzelt ihn und Blubbs bringt ihm ein Glas Wasser. Nichts hilft. Erst als Glutti ein Lied summt, ist der Schluckauf vorbei.', [
              W('Welche Überschrift passt am besten?', ['Gluttis Schluckauf', 'Ein Lied für Tropfi', 'Funken im Wald']),
              S('Das Glas Wasser hilft gegen den Schluckauf.', false),
            ]),
            T('Text ohne Überschrift',
              'Der Gepard ist das schnellste Landtier der Welt. Auf kurzen Strecken schafft er mehr als 90 Kilometer in der Stunde. Damit ist er so schnell wie ein Auto auf der Landstraße. Lange kann er aber nicht so rennen. Schon nach wenigen hundert Metern ist er erschöpft und muss sich ausruhen.', [
              W('Welche Überschrift passt am besten?', ['Der schnellste Läufer der Welt', 'Ein Tag im Tiergarten', 'Autos auf der Landstraße']),
              W('Wie lange kann der Gepard so schnell laufen?', ['nur kurz', 'einen ganzen Tag', 'eine Stunde lang']),
            ]),
          ],
        },
      ],
    },
    {
      id: 'l3-wortbedeutung', titel: 'Was bedeutet das?', symbol: '🔍', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-wortbedeutung-zusammenhang', titel: 'Wörter aus dem Satz verstehen',
          aufgaben: [
            W('„Nach dem langen Wandertag war Opa völlig erschöpft.“ Was bedeutet „erschöpft“?', ['sehr müde', 'sehr hungrig', 'sehr fröhlich']),
            W('„Die Kinder flüsterten, damit das Baby nicht aufwachte.“ Was bedeutet „flüstern“?', ['ganz leise sprechen', 'laut singen', 'schnell laufen']),
            W('„Der Hund verschlang seine Wurst in einer Sekunde.“ Was bedeutet „verschlingen“?', ['ganz schnell essen', 'langsam kauen', 'gut verstecken']),
            W('„Nach dem Gewitter war der Weg voller Gatsch.“ Was ist „Gatsch“?', ['Schlamm', 'Schnee', 'Laub']),
            W('„Mia war neugierig und öffnete das Paket sofort.“ Was bedeutet „neugierig“?', ['Sie wollte wissen, was drin ist.', 'Sie hatte große Angst davor.', 'Sie war schon sehr müde.']),
            W('„Der Ritter war tapfer und kämpfte gegen den Drachen.“ Was bedeutet „tapfer“?', ['mutig', 'faul', 'ängstlich']),
            W('„Der alte Baum war morsch und brach beim Sturm um.“ Was bedeutet „morsch“?', ['brüchig und alt', 'jung und stark', 'frisch gestrichen']),
            W('„Ich habe mir das Fahrrad von Ali ausgeborgt.“ Was bedeutet „ausborgen“?', ['für kurze Zeit leihen', 'für immer kaufen', 'jemandem schenken']),
            W('„Der Fuchs schlich lautlos durch das hohe Gras.“ Was bedeutet „lautlos“?', ['ohne ein Geräusch', 'sehr laut', 'mit Musik']),
            W('„Das Wasser im Teich ist so trüb, dass man den Grund nicht sieht.“ Was bedeutet „trüb“?', ['nicht klar', 'sehr warm', 'ganz sauber']),
            W('„Emma schmollte, weil sie nicht mitspielen durfte.“ Was bedeutet „schmollen“?', ['beleidigt sein', 'laut lachen', 'schnell rennen']),
            W('„Papa hat die Semmeln beim Bäcker besorgt.“ Was bedeutet „besorgen“ hier?', ['holen', 'essen', 'backen']),
            W('„Die Bank im Park war frisch gestrichen.“ Was ist hier eine „Bank“?', ['eine Sitzbank', 'ein Geldinstitut', 'ein Bankomat']),
            W('„Der Schimmel galoppierte über die Weide.“ Was ist hier ein „Schimmel“?', ['ein weißes Pferd', 'ein Belag auf altem Brot', 'ein großer Hund']),
            W('„Die Kinder schmückten den Christbaum mit Strohsternen.“ Was bedeutet „schmücken“?', ['verzieren', 'absägen', 'gießen']),
          ],
        },
      ],
    },
    {
      id: 'l3-plaene', titel: 'Pläne und Rezepte', symbol: '🗓️', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-plaene-lesen', titel: 'Tabellen und Pläne lesen',
          aufgaben: [
            T('Stundenplan der 3b',
              'Montag: Deutsch – Mathematik – Sachunterricht – Turnen\n\nDienstag: Mathematik – Deutsch – Musik – Englisch\n\nMittwoch: Deutsch – Mathematik – Werken – Sachunterricht\n\nDonnerstag: Religion – Deutsch – Mathematik – Zeichnen\n\nFreitag: Mathematik – Deutsch – Turnen – Lesestunde', [
              W('An welchen Tagen hat die 3b Turnen?', ['Montag und Freitag', 'Dienstag und Donnerstag', 'nur am Mittwoch']),
              W('Was hat die 3b am Dienstag in der 3. Stunde?', ['Musik', 'Englisch', 'Deutsch']),
              W('An welchem Tag beginnt der Unterricht mit Religion?', ['am Donnerstag', 'am Montag', 'am Mittwoch']),
              EZ('Wie viele Deutschstunden hat die 3b in der Woche?', '5'),
            ]),
            T('Mit dem Bus ins Freibad',
              'Lena und Ali wollen am Samstag ins Freibad fahren. Sie treffen sich um halb zehn beim Bahnhof. Das ist der Fahrplan der Linie 23:\n\nBahnhof: ab 8:05 – 9:35 – 13:05\n\nRathausplatz: 8:12 – 9:42 – 13:12\n\nSchule: 8:18 – 9:48 – 13:18\n\nFreibad: an 8:30 – 10:00 – 13:30', [
              W('Mit welchem Bus fahren Lena und Ali?', ['um 9:35', 'um 8:05', 'um 13:05']),
              W('Wann kommen sie im Freibad an?', ['um 10:00', 'um 9:48', 'um 8:30']),
              EZ('Wie viele Minuten dauert die Fahrt vom Bahnhof bis zum Freibad?', '25'),
              W('Welche Haltestelle kommt nach dem Rathausplatz?', ['Schule', 'Bahnhof', 'Freibad']),
            ]),
            T('Rezept: Topfencreme mit Erdbeeren',
              'Zutaten für 4 Personen: 250 g Topfen, 1 Becher Joghurt, 2 Esslöffel Honig, 1 Packung Vanillezucker, 200 g Erdbeeren\n\n1. Wasche die Erdbeeren und schneide sie in kleine Stücke.\n\n2. Verrühre Topfen, Joghurt, Honig und Vanillezucker in einer Schüssel.\n\n3. Rühre die Erdbeeren vorsichtig unter die Creme.\n\n4. Stelle die Creme für 30 Minuten in den Kühlschrank.\n\nGuten Appetit!', [
              EZ('Für wie viele Personen ist das Rezept?', '4'),
              W('Was machst du zuerst?', ['die Erdbeeren waschen', 'die Creme kühl stellen', 'den Honig dazugeben']),
              EZ('Wie viele Minuten kommt die Creme in den Kühlschrank?', '30'),
              S('Für die Creme braucht man Eier.', false),
            ]),
            T('Ergebnisse vom Lernmon-Sportfest',
              'Weitsprung: 1. Plitsch (3 m 20 cm) – 2. Zappel (2 m 90 cm) – 3. Moosi (1 m 50 cm)\n\nWettlauf über 50 m: 1. Zappel (6 Sekunden) – 2. Ziffi (8 Sekunden) – 3. Brutzel (11 Sekunden)\n\nTauchen: 1. Blubbs (4 Minuten) – 2. Tropfi (3 Minuten) – 3. Knospi (1 Minute)', [
              W('Wer hat den Weitsprung gewonnen?', ['Plitsch', 'Zappel', 'Moosi']),
              W('Wer war beim Wettlauf am langsamsten?', ['Brutzel', 'Ziffi', 'Zappel']),
              EZ('Wie viele Minuten konnte Tropfi tauchen?', '3'),
              W('Wer steht in zwei Bewerben auf dem Siegerpodest?', ['Zappel', 'Plitsch', 'Blubbs']),
            ]),
          ],
        },
      ],
    },
  ];

  // =====================================================================
  // KLASSE 4
  // =====================================================================
  const FM = (aussage, richtig) => ({ typ: 'wahl', frage: 'Fakt oder Meinung? ' + aussage, optionen: ['Fakt', 'Meinung'], richtig, fest: true, hilfe: 'Ein Fakt lässt sich überprüfen. Eine Meinung sagt, was jemand denkt oder fühlt.' });
  const TS = (auszug, optionen) => ({ typ: 'wahl', frage: 'Lies: ' + auszug + ' Welche Textsorte ist das?', optionen, richtig: optionen[0] });

  const K4 = [
    {
      id: 'l4-geschichten', titel: 'Geschichten', symbol: '📚', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-geschichten-lesen', titel: 'Längere Geschichten',
          aufgaben: [
            T('Die Radfahrprüfung',
              'Seit Wochen übt Tim für die Radfahrprüfung. Mit Papa fährt er jeden Abend durch die Siedlung: Handzeichen geben, Vorrang beachten, beim Linksabbiegen nach hinten schauen. Die Theorie kann er auswendig. Trotzdem hat er Bauchweh, als der große Tag endlich da ist.\n\nVor der Schule warten zwei Polizistinnen. Jedes Kind bekommt eine Startnummer. Tim hat die Nummer 13. „Ausgerechnet!“, denkt er.\n\nDie Strecke führt durch drei Straßen und über eine Kreuzung mit Ampel. Tim fährt los. Er gibt brav Handzeichen und hält bei der Stopptafel genau an der Haltelinie. Doch dann passiert es: Ein Hund läuft plötzlich auf die Fahrbahn. Tim bremst scharf und kommt ins Wackeln, aber er stürzt nicht. Er wartet, bis der Hund wieder auf dem Gehsteig ist, schaut sich um und fährt ruhig weiter.\n\nIm Ziel klopft ihm eine Polizistin auf die Schulter. „Das war die beste Reaktion des Tages“, sagt sie. „Gefahren erkennen und ruhig bleiben, genau darum geht es.“\n\nEine Woche später hält Tim stolz seinen Fahrradausweis in den Händen. Die Nummer 13 hat ihm doch Glück gebracht.', [
              W('Warum hat Tim Bauchweh?', ['Er ist wegen der Prüfung aufgeregt.', 'Er hat zu viel zum Frühstück gegessen.', 'Er hat sich beim Üben verletzt.']),
              W('Warum denkt Tim bei der Nummer 13 „Ausgerechnet!“?', ['Viele halten 13 für eine Unglückszahl.', 'Er wollte lieber die Nummer 1 haben.', 'Die Nummer passt nicht auf sein Rad.']),
              W('Was passiert während der Fahrt?', ['Ein Hund läuft auf die Fahrbahn.', 'Bei Tims Rad springt die Kette ab.', 'Die Ampel fällt plötzlich aus.']),
              S('Tim stürzt, steht aber schnell wieder auf.', false),
              W('Wofür lobt die Polizistin Tim?', ['Er hat die Gefahr erkannt und ist ruhig geblieben.', 'Er ist die Strecke am schnellsten gefahren.', 'Er hat die Theorie fehlerlos gewusst.']),
            ]),
            T('Unser Schulgarten blüht',
              'Schülerzeitung der Volksschule Lindengasse, Juni\n\nAm Freitag, dem 6. Juni, eröffneten die Kinder der 4a ihren neuen Schulgarten. Seit März hatten sie jede Woche im Sachunterricht daran gearbeitet.\n\nZuerst mussten die Kinder den harten Boden umgraben und Steine aufsammeln. Ein Vater, der Gärtner ist, half beim Bau von drei Hochbeeten. Danach säten die Kinder Radieschen, Karotten und Kräuter. Außerdem pflanzten sie Paradeiser und Erdbeeren. Ein Insektenhotel aus Holz und Schilf soll Wildbienen anlocken.\n\nNicht alles klappte auf Anhieb. Im April fraßen Schnecken fast alle Salatpflanzen auf. „Wir waren richtig enttäuscht“, erzählt Lea (10). Seitdem sammeln die Kinder die Schnecken jeden Morgen ein und bringen sie auf eine Wiese am Waldrand.\n\nBei der Eröffnung gab es Kräuteraufstrich auf frischem Brot und Erdbeeren aus eigener Ernte. Die Direktorin bedankte sich bei allen Helferinnen und Helfern. In den Sommerferien gießen Familien aus der Nachbarschaft abwechselnd die Beete.', [
              W('Welche Textsorte ist das?', ['ein Bericht', 'ein Märchen', 'ein Gedicht']),
              W('Seit wann arbeiteten die Kinder am Garten?', ['seit März', 'seit Jänner', 'seit Juni']),
              EZ('Wie viele Hochbeete wurden gebaut?', '3'),
              W('Welches Problem gab es im April?', ['Schnecken fraßen den Salat.', 'Es regnete wochenlang nicht.', 'Ein Sturm zerstörte das Insektenhotel.']),
              W('Wozu dient das Insektenhotel?', ['Es soll Wildbienen anlocken.', 'Es ist ein Spielhaus für Kinder.', 'Dort wohnen die Schnecken.']),
            ]),
            T('Die Erzählerin',
              'Die 4b probt ein Theaterstück für das Schulschlussfest. Es heißt „Die verzauberte Krone“. Emma und Sophie wollen beide unbedingt die Königin spielen. Frau Novak lässt beide vorsprechen und entscheidet sich schließlich für Sophie.\n\nEmma ist am Boden zerstört. Sie bekommt die Rolle der Erzählerin. „Die Erzählerin! Die steht doch nur am Rand und liest vor“, schimpft sie zu Hause. Am liebsten würde sie gar nicht mehr mitmachen.\n\nIhre Oma hört ruhig zu. Dann holt sie ein altes Foto aus der Lade. Darauf ist sie selbst als junges Mädchen zu sehen, im Kostüm eines Baumes. „Ich hatte damals keinen einzigen Satz“, sagt Oma. „Aber ich habe so geraschelt und geschwankt, dass das ganze Publikum gelacht hat. Es gibt keine kleinen Rollen.“\n\nEmma denkt lange nach. Bei der nächsten Probe liest sie ihren Text nicht einfach ab. Sie flüstert, wenn es spannend wird, und spricht mit tiefer Stimme, wenn der böse Zauberer auftritt. Alle hören gebannt zu.\n\nNach der Aufführung kommt Sophie zu ihr. „Du warst die Beste“, sagt sie. „Ohne dich hätte niemand die Geschichte verstanden.“ Emma wird rot und lächelt.', [
              W('Warum ist Emma enttäuscht?', ['Sie bekommt nicht die Rolle der Königin.', 'Das Schulschlussfest wird abgesagt.', 'Sophie will nicht mit ihr spielen.']),
              W('Was will Oma mit ihrer Geschichte sagen?', ['Auch eine kleine Rolle kann wichtig sein.', 'Theaterspielen ist meistens langweilig.', 'Ein Baumkostüm ist das schönste Kostüm.']),
              W('Was macht Emma bei der nächsten Probe anders?', ['Sie liest mit viel Ausdruck.', 'Sie liest viel schneller.', 'Sie bleibt einfach zu Hause.']),
              W('Was bedeutet „gebannt zuhören“?', ['ganz gespannt zuhören', 'gelangweilt zuhören', 'gar nicht zuhören']),
              S('Am Ende ist Sophie neidisch und böse auf Emma.', false),
            ]),
          ],
        },
      ],
    },
    {
      id: 'l4-sachtexte', titel: 'Sachtexte', symbol: '🔬', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-sachtexte-natur', titel: 'Natur und Körper',
          aufgaben: [
            T('Wie Pflanzen sich ernähren',
              'Menschen und Tiere müssen essen, um zu leben. Pflanzen dagegen stellen ihre Nahrung selbst her. Diesen Vorgang nennt man Photosynthese.\n\nDafür brauchen Pflanzen drei Dinge: Wasser, Kohlenstoffdioxid und Sonnenlicht. Das Wasser nehmen sie mit den Wurzeln aus dem Boden auf. Es wird durch den Stängel bis in die Blätter geleitet. Das Kohlenstoffdioxid ist ein Gas aus der Luft. Es gelangt durch winzige Öffnungen an der Unterseite der Blätter in die Pflanze. Diese Öffnungen heißen Spaltöffnungen.\n\nIn den Blättern steckt ein grüner Farbstoff, das Chlorophyll. Man nennt es auch Blattgrün. Es fängt das Sonnenlicht ein. Mit der Energie des Lichts verwandelt die Pflanze Wasser und Kohlenstoffdioxid in Traubenzucker. Den Zucker braucht sie zum Wachsen.\n\nDabei entsteht noch etwas sehr Wichtiges: Sauerstoff. Die Pflanze gibt ihn an die Luft ab. Menschen und Tiere brauchen ihn zum Atmen. Ohne Pflanzen gäbe es also kein Leben auf der Erde, wie wir es kennen.', [
              W('Was stellen Pflanzen bei der Photosynthese her?', ['Traubenzucker und Sauerstoff', 'Wasser und frische Erde', 'Kohlenstoffdioxid und Salz']),
              E('Wie heißt der grüne Farbstoff in den Blättern?', ['Chlorophyll', 'Blattgrün']),
              W('Wie gelangt das Wasser in die Blätter?', ['über Wurzeln und Stängel', 'durch die Spaltöffnungen', 'mit dem Sonnenlicht']),
              L('Kohlenstoffdioxid gelangt durch die __ in das Blatt.', ['Spaltöffnungen', 'Wurzeln', 'Blüten']),
              W('Warum sind Pflanzen für uns lebenswichtig?', ['Sie geben Sauerstoff ab.', 'Sie haben grüne Blätter.', 'Sie wachsen sehr schnell.']),
            ]),
            T('Gletscher – Eisriesen in den Alpen',
              'In den Hochalpen ist es so kalt, dass im Sommer nicht der ganze Schnee schmilzt. Jahr für Jahr kommt neuer Schnee dazu. Die unteren Schichten werden zusammengedrückt. Zuerst entsteht körniger Altschnee, der Firn. Nach vielen Jahren wird daraus festes Gletschereis.\n\nEin Gletscher ist nicht starr. Durch sein riesiges Gewicht fließt er ganz langsam talwärts, meist nur wenige Zentimeter am Tag. Das untere Ende nennt man Gletscherzunge. Dort schmilzt das Eis, und aus dem Schmelzwasser entsteht ein Gletscherbach. Wo das Eis über Unebenheiten fließt, reißen tiefe Gletscherspalten auf. Sie sind für Bergsteigerinnen und Bergsteiger sehr gefährlich.\n\nDer größte Gletscher Österreichs ist die Pasterze am Fuß des Großglockners. Mit 3798 Metern ist der Großglockner der höchste Berg Österreichs.\n\nSeit über 150 Jahren werden die Gletscher in den Alpen immer kleiner. Der Grund ist die Erwärmung des Klimas. Forscherinnen und Forscher vermessen die Gletscher regelmäßig, um zu verstehen, wie schnell sie schmelzen.', [
              SO('Wie entsteht Gletschereis? Bring in die richtige Reihenfolge.', ['Schnee', 'Firn', 'Gletschereis']),
              W('Wie heißt das untere Ende eines Gletschers?', ['Gletscherzunge', 'Gletscherspalte', 'Gletscherbach']),
              W('Welcher ist der höchste Berg Österreichs?', ['der Großglockner', 'die Pasterze', 'der Dachstein']),
              EZ('Wie hoch ist der Großglockner? (in Metern)', '3798'),
              W('Warum werden die Gletscher kleiner?', ['Das Klima wird wärmer.', 'Es fällt zu viel Schnee.', 'Die Gletscher fließen bergauf.']),
            ]),
            T('Das Herz – unsere Pumpe',
              'Das Herz ist ein kräftiger Muskel. Es liegt im Brustkorb, etwas links von der Mitte, und ist ungefähr so groß wie deine Faust. Ohne Pause pumpt es Blut durch den ganzen Körper, Tag und Nacht, ein Leben lang.\n\nDas Blut fließt in Röhren, die man Blutgefäße nennt. Die Gefäße, die das Blut vom Herzen wegführen, heißen Arterien. Sie bringen Sauerstoff und Nährstoffe zu allen Teilen des Körpers. Die Gefäße, die das Blut zurück zum Herzen leiten, heißen Venen. Das Herz schickt das Blut dann in die Lunge, wo es neuen Sauerstoff aufnimmt.\n\nBei jedem Herzschlag spürst du an deinem Handgelenk oder am Hals einen kleinen Stoß. Das ist der Puls. Bei einem Erwachsenen in Ruhe schlägt das Herz etwa 60- bis 80-mal in der Minute. Bei Kindern schlägt es schneller. Wenn du rennst oder Fußball spielst, braucht dein Körper mehr Sauerstoff. Dann schlägt dein Herz schneller und kräftiger.\n\nDamit das Herz gesund bleibt, helfen viel Bewegung, gesundes Essen und genug Schlaf.', [
              W('Wie groß ist das Herz ungefähr?', ['so groß wie die eigene Faust', 'so groß wie ein Fußball', 'so groß wie eine Erbse']),
              W('Wie heißen die Gefäße, die das Blut vom Herzen wegführen?', ['Arterien', 'Venen', 'Lungen']),
              W('Wo nimmt das Blut neuen Sauerstoff auf?', ['in der Lunge', 'im Magen', 'im Handgelenk']),
              S('Beim Laufen schlägt das Herz langsamer.', false),
              E('Wie heißt der Stoß, den man am Handgelenk spürt?', 'Puls'),
            ]),
            T('Der Biber – Baumeister am Fluss',
              'Der Biber ist das größte Nagetier Europas. Er kann über einen Meter lang und bis zu 30 Kilogramm schwer werden. Sein Fell ist so dicht, dass kein Wasser bis zur Haut dringt. Zwischen den Zehen seiner Hinterfüße hat er Schwimmhäute. Sein flacher, schuppiger Schwanz heißt Kelle. Er dient beim Schwimmen als Steuer und speichert Fett für den Winter. Bei Gefahr schlägt der Biber mit der Kelle laut aufs Wasser und warnt so die anderen.\n\nBiber sind reine Pflanzenfresser. Im Sommer fressen sie Kräuter, Gräser und Wasserpflanzen, im Winter vor allem Rinde und Zweige. Mit ihren scharfen, orangefarbenen Nagezähnen fällen sie sogar dicke Bäume. Die Zähne wachsen ein Leben lang nach.\n\nAus Ästen, Schlamm und Steinen bauen Biber Dämme. So stauen sie Bäche auf. Ihre Wohnung, die Biberburg, hat einen Eingang unter Wasser. So kommen Feinde nicht hinein.\n\nIm 19. Jahrhundert war der Biber in Österreich ausgerottet. Seit einigen Jahrzehnten ist er zurück, zum Beispiel in den Donauauen. Heute steht er unter Schutz.', [
              W('Wie heißt der Schwanz des Bibers?', ['Kelle', 'Rute', 'Flosse']),
              W('Wozu baut der Biber Dämme?', ['um Bäche aufzustauen', 'um Fische zu fangen', 'um sich zu wärmen']),
              W('Warum liegt der Eingang der Biberburg unter Wasser?', ['damit keine Feinde hineinkommen', 'damit es drinnen immer nass ist', 'weil der Biber nicht gehen kann']),
              S('Biber fressen am liebsten Fische.', false),
              L('Im 19. Jahrhundert war der Biber in Österreich __.', ['ausgerottet', 'überall zu finden', 'ein Haustier']),
            ]),
          ],
        },
      ],
    },
    {
      id: 'l4-sagen', titel: 'Sagen aus Österreich', symbol: '🏰', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-sagen-lesen', titel: 'Sagen lesen',
          aufgaben: [
            T('Der Basilisk von Wien',
              'Vor vielen hundert Jahren lebte in Wien ein Bäckermeister. Eines Morgens schickte er seinen Lehrling zum Brunnen im Hof, um Wasser zu holen. Doch der Bub kam kreidebleich zurück. „Unten im Brunnen glüht etwas!“, stammelte er. „Und es stinkt fürchterlich!“\n\nMutig stieg ein Geselle mit einer Fackel hinunter. Kurz darauf zog man ihn bewusstlos wieder herauf. Bevor er ohnmächtig wurde, hatte er ein schreckliches Wesen gesehen: halb Hahn, halb Kröte, mit einer Krone auf dem Kopf und Augen, die wie Feuer glühten.\n\nEin gelehrter Mann erklärte: „Das ist ein Basilisk. Er ist aus einem Ei geschlüpft, das ein Hahn gelegt und eine Kröte ausgebrütet hat. Wer ihm in die Augen schaut, erstarrt zu Stein. Doch es gibt ein Mittel: Der Basilisk muss sein eigenes Spiegelbild sehen.“\n\nEin junger Bäckergeselle meldete sich. Er hängte sich einen großen Spiegel um und ließ sich in den Brunnen hinab. Als der Basilisk sein eigenes schreckliches Gesicht erblickte, stieß er einen gellenden Schrei aus und zersprang in tausend Stücke. Zur Sicherheit schütteten die Leute den Brunnen danach mit Erde zu.\n\nNoch heute erinnert in der Wiener Innenstadt ein Haus an die Sage: das Basiliskenhaus in der Schönlaterngasse.', [
              W('Wo hauste der Basilisk?', ['in einem Brunnen', 'in einem Keller', 'in einer Höhle']),
              W('Wie sah der Basilisk aus?', ['halb Hahn, halb Kröte', 'halb Fisch, halb Vogel', 'halb Löwe, halb Adler']),
              W('Wie wurde der Basilisk besiegt?', ['mit einem Spiegel', 'mit einem Schwert', 'mit Feuer']),
              W('Woran erkennt man, dass das eine Sage ist?', ['Sie spielt an einem echten Ort.', 'Sie beginnt mit „Es war einmal“.', 'Am Ende steht eine Lehre.']),
              E('In welcher Gasse steht das Basiliskenhaus?', 'Schönlaterngasse'),
            ]),
            T('Der Lindwurm von Klagenfurt',
              'Vor langer Zeit lag dort, wo heute Klagenfurt ist, ein weites Sumpfgebiet. Nebel hingen über dem Moor, und niemand wagte sich hinein. Denn im Sumpf hauste ein Lindwurm, ein gewaltiger geflügelter Drache. Immer wieder holte er sich Rinder und Schafe von den Weiden. Die Menschen lebten in ständiger Angst.\n\nDer Herzog ließ verkünden: „Wer das Untier tötet, dem schenke ich das Land rund um den Sumpf.“ Einige mutige junge Männer dachten sich eine List aus. Am Rand des Sumpfes bauten sie einen festen Turm. Dann banden sie einen fetten Stier an eine dicke Kette. An der Kette befestigten sie einen großen eisernen Haken mit Widerhaken.\n\nAls der Stier laut brüllte, kam der Lindwurm angeflogen. Gierig verschlang er das Tier mitsamt dem Haken. Nun hing er fest wie ein Fisch an der Angel. Er zappelte, brüllte und schlug mit dem Schwanz. Da stürmten die Männer aus dem Turm und erschlugen ihn mit Keulen.\n\nDer Sumpf wurde trockengelegt, und rund um den Turm entstand eine Siedlung: die Stadt Klagenfurt. Auf dem Neuen Platz steht heute der Lindwurmbrunnen, das Wahrzeichen der Stadt.\n\nÜbrigens: Ein Schädel, den man früher für den Kopf des Lindwurms hielt, stammt in Wirklichkeit von einem Wollnashorn aus der Eiszeit.', [
              W('Wo lebte der Lindwurm?', ['in einem Sumpf', 'in einer Höhle', 'auf einem Berg']),
              W('Mit welcher List fingen die Männer den Lindwurm?', ['mit einem Stier an einer Kette mit Haken', 'mit einem großen Netz aus Seilen', 'mit einer tiefen, versteckten Grube']),
              SO('Bring die Handlung in die richtige Reihenfolge.', ['Der Lindwurm raubt Rinder und Schafe.', 'Die Männer bauen einen Turm.', 'Der Lindwurm verschlingt den Stier mit dem Haken.', 'Rund um den Turm entsteht eine Stadt.']),
              S('Der alte Schädel stammt wirklich von einem Drachen.', false),
              W('Was ist das Wahrzeichen von Klagenfurt?', ['der Lindwurmbrunnen', 'der Stephansdom', 'das Goldene Dachl']),
            ]),
            T('Die Saligen',
              'In den Bergen Tirols und Kärntens erzählte man sich früher von den Saligen. Das waren geheimnisvolle Frauen in schneeweißen Kleidern, mit langen, hellen Haaren. Sie wohnten in Höhlen hoch über den Almen und kannten jedes Kraut und jedes Tier.\n\nWer gut zu ihnen war, dem halfen sie. Einer armen Bäuerin, die ihnen im Winter Milch und Brot vor die Höhle gestellt hatte, schenkten sie ein Knäuel Garn. „Du kannst davon spinnen und stricken, so viel du willst“, sagten sie. „Es wird nie zu Ende gehen. Nur eines darfst du nicht: Du darfst nie nachmessen, wie viel noch übrig ist.“\n\nJahrelang strickte die Bäuerin warme Socken und Jacken für ihre Kinder, und das Knäuel wurde nicht kleiner. Doch eines Abends wurde sie neugierig. Sie wickelte das Garn ab und wollte wissen, wie lang es war. Im selben Augenblick war der Faden zu Ende.\n\nVon da an ließen sich die Saligen in der Gegend nie mehr blicken. Man sagt, sie seien weitergezogen, weil die Menschen immer gieriger und neugieriger geworden waren. Manche alten Leute meinen aber, wer im Nebel auf einer Alm ein leises Singen hört, könne ihnen noch heute begegnen.', [
              W('Wie sahen die Saligen aus?', ['Frauen in weißen Kleidern mit hellen Haaren', 'kleine Männer mit roten Mützen und Bärten', 'Riesen mit Keulen und dunklen Mänteln']),
              W('Warum bekam die Bäuerin das Knäuel?', ['Sie war gut zu den Saligen.', 'Sie hat es auf dem Markt gekauft.', 'Sie hat es im Wald gefunden.']),
              W('Was durfte die Bäuerin nicht tun?', ['nachmessen, wie viel Garn übrig ist', 'anderen Leuten davon erzählen', 'etwas anderes als Socken stricken']),
              S('Das Garn ging zu Ende, weil die Bäuerin zu viel gestrickt hatte.', false),
              W('Wie fühlt sich die Bäuerin wohl, als der Faden zu Ende ist?', ['erschrocken und traurig', 'fröhlich und erleichtert', 'stolz und zufrieden']),
            ]),
            T('Der Kaiser im Untersberg',
              'Südlich der Stadt Salzburg erhebt sich ein mächtiger Berg, der Untersberg. Er ist voller Höhlen und Schluchten. Die Leute erzählen sich, dass tief im Inneren des Berges ein alter Kaiser schläft. Manche sagen, es sei Karl der Große.\n\nDer Kaiser sitzt an einem steinernen Tisch, umgeben von seinen Rittern. Sein weißer Bart ist so lang geworden, dass er schon zweimal um den Tisch herumreicht. Wenn er ein drittes Mal herumgewachsen ist, so heißt es, wird der Kaiser erwachen.\n\nAlle hundert Jahre öffnet der Kaiser kurz die Augen. Er schickt einen Zwerg hinaus, der nachsehen soll, ob noch Raben um den Gipfel fliegen. Kommt der Zwerg zurück und sagt: „Ja, Herr, die Raben fliegen noch“, dann seufzt der Kaiser und schläft weitere hundert Jahre.\n\nEinmal soll sich ein Holzknecht im Nebel verirrt haben. Er fand eine offene Tür im Fels und kam in einen prächtigen Saal. Ein Zwerg bewirtete ihn mit Speis und Trank. Am nächsten Morgen ging der Holzknecht heim, doch im Dorf kannte ihn niemand mehr. Er war nicht eine Nacht, sondern hundert Jahre im Berg gewesen.', [
              W('Wo liegt der Untersberg?', ['bei Salzburg', 'bei Wien', 'bei Graz']),
              W('Was soll der Zwerg alle hundert Jahre nachsehen?', ['ob noch Raben um den Berg fliegen', 'ob es draußen schon schneit', 'ob der Bart schon lang genug ist']),
              W('Was geschieht, wenn der Bart ein drittes Mal um den Tisch reicht?', ['Der Kaiser erwacht.', 'Der Berg stürzt ein.', 'Die Raben fliegen fort.']),
              S('Der Holzknecht war nur eine einzige Nacht fort.', false),
              E('Welches Wort aus der Sage bedeutet „Holzfäller“?', 'Holzknecht'),
            ]),
          ],
        },
      ],
    },
    {
      id: 'l4-textsorten', titel: 'Textsorten erkennen', symbol: '📑', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-textsorten-welche', titel: 'Welche Textsorte ist das?',
          aufgaben: [
            TS('„Es war einmal ein König, der hatte drei Töchter. Die jüngste war so klug, dass sogar die Eulen sie um Rat fragten.“', ['Märchen', 'Sage', 'Bericht', 'Rezept']),
            TS('„Am Dienstag, dem 3. Mai, besuchte die 4a die Feuerwehr in Hallein. Die Kinder durften das Löschfahrzeug besichtigen.“', ['Bericht', 'Märchen', 'Gedicht', 'Fabel']),
            TS('„Der Fuchs sagte zur Gans: ‚Komm doch näher, ich tu dir nichts.‘ … Lehre: Trau nicht jedem, der dir schmeichelt.“', ['Fabel', 'Bericht', 'Rezept', 'Brief']),
            TS('„Zutaten: 3 Eier, 200 g Mehl, ¼ Liter Milch, 1 Prise Salz. Verrühre alles zu einem glatten Teig.“', ['Rezept', 'Gedicht', 'Bericht', 'Sage']),
            TS('„Du brauchst: eine leere Klopapierrolle, Farben und Kleber. 1. Bemale die Rolle. 2. Klebe Ohren aus Papier an.“', ['Anleitung', 'Märchen', 'Gedicht', 'Brief']),
            TS('„Der Mond steht still am Himmelszelt, / die Sterne funkeln übers Feld, / die Eule ruft im dunklen Baum, / und ich bin längst in meinem Traum.“', ['Gedicht', 'Bericht', 'Rezept', 'Sage']),
            TS('„Liebe Oma! Wie geht es dir? Bei uns hat es gestern zum ersten Mal geschneit. … Viele Grüße, dein Jonas“', ['Brief', 'Bericht', 'Fabel', 'Anleitung']),
            TS('„Vor langer Zeit hauste in einer Höhle am Dachstein ein Riese. Noch heute zeigen die Leute im Ort den Felsen, den er ins Tal geschleudert haben soll.“', ['Sage', 'Märchen', 'Bericht', 'Rezept']),
            TS('„Gestern um 17 Uhr brach in einer Bäckerei in Linz ein Feuer aus. Die Feuerwehr war nach fünf Minuten zur Stelle. Verletzt wurde niemand.“', ['Bericht', 'Sage', 'Märchen', 'Gedicht']),
            TS('„So baust du ein Futterhäuschen: Säge zuerst das Brett in vier gleich lange Teile. Dann …“', ['Anleitung', 'Fabel', 'Brief', 'Sage']),
            TS('„Tief im Wald lebte ein armer Holzfäller. Eines Tages schenkte ihm eine gute Fee drei Wünsche.“', ['Märchen', 'Bericht', 'Rezept', 'Anleitung']),
            W('Woran erkennst du ein Märchen?', ['Es beginnt oft mit „Es war einmal“, und es gibt Zauberei.', 'Es spielt an einem echten Ort und hat einen wahren Kern.', 'Es beantwortet die W-Fragen kurz und sachlich.']),
            W('Woran erkennst du eine Fabel?', ['Tiere handeln wie Menschen, und am Ende steht eine Lehre.', 'Es gibt Zutaten, Mengen und einzelne Arbeitsschritte.', 'Die Zeilen reimen sich und bilden mehrere Strophen.']),
            W('Woran erkennst du einen Bericht?', ['Er beantwortet die W-Fragen sachlich und genau.', 'Er beginnt mit „Es war einmal“ und endet gut.', 'Er hat Strophen, Reime und einen Rhythmus.']),
            W('Woran erkennst du eine Sage?', ['Sie spielt an einem echten Ort und hat oft einen wahren Kern.', 'Am Ende steht immer eine Lehre für die Leserinnen und Leser.', 'Sie besteht aus Material und nummerierten Schritten.']),
          ],
        },
      ],
    },
    {
      id: 'l4-hauptaussage', titel: 'Das Wichtigste finden', symbol: '💡', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-hauptaussage-finden', titel: 'Was ist die Hauptaussage?',
          aufgaben: [
            T('Mehr als ein Spiel',
              'Viele Kinder spielen in ihrer Freizeit Schach. Dabei lernen sie, vorauszudenken und geduldig zu sein. Wer Schach spielt, muss sich gut konzentrieren und sich viele Züge merken. Außerdem lernt man, mit Niederlagen umzugehen, denn jeder verliert einmal. Schach ist also viel mehr als nur ein Brettspiel.', [
              W('Was ist die Hauptaussage des Textes?', ['Beim Schachspielen lernt man viel.', 'Schach ist ein sehr altes Spiel.', 'Beim Schach verliert man meistens.']),
              S('Beim Schach muss man sich gut konzentrieren.', true),
            ]),
            T('Zappel ist schlapp',
              'Zappel war immer der Schnellste unter den Lernmons. Doch seit Tagen ist er schlapp. Er schläft viel zu wenig, weil er bis spät in die Nacht Blitze in den Himmel schickt. Tropfi rät ihm, früher schlafen zu gehen. Zappel probiert es aus. Nach drei Nächten mit genug Schlaf ist er wieder voller Energie und gewinnt jedes Rennen.', [
              W('Was ist die Hauptaussage des Textes?', ['Genug Schlaf gibt Kraft.', 'Blitze sind gefährlich.', 'Tropfi läuft sehr schnell.']),
              W('Warum war Zappel schlapp?', ['Er hat zu wenig geschlafen.', 'Er hatte großen Hunger.', 'Er hatte eine Grippe.']),
            ]),
            T('Müll trennen',
              'In Österreich trennen die meisten Familien ihren Müll. Altpapier kommt in die rote Tonne, Glas in den Glascontainer und Plastikflaschen in den gelben Sack oder die gelbe Tonne. Bioabfälle wie Obstschalen kommen in die braune Biotonne. Aus getrenntem Müll können neue Dinge hergestellt werden: Aus Altpapier wird neues Papier, aus Altglas werden neue Flaschen. So sparen wir Rohstoffe und Energie.', [
              W('Was ist die Hauptaussage des Textes?', ['Mülltrennen hilft, Rohstoffe zu sparen.', 'Glasflaschen sind sehr schwer.', 'Die Biotonne ist braun.'], { hilfe: 'Dass die Biotonne braun ist, stimmt zwar – aber das ist nur eine Einzelheit, nicht die Hauptaussage.' }),
              W('Wohin kommen Obstschalen?', ['in die Biotonne', 'in die rote Tonne', 'in den Glascontainer']),
            ]),
            T('Die Lesepatin',
              'Jeden Donnerstag kommt Frau Berger in die Volksschule. Sie ist 72 Jahre alt und Lesepatin. In einem gemütlichen Eck der Bibliothek liest sie mit einzelnen Kindern. Wer stockt, bekommt Zeit. Wer ein Wort nicht kennt, darf fragen. Viele Kinder, die früher nicht gern gelesen haben, freuen sich jetzt auf den Donnerstag. Ein Bub hat sogar schon sein erstes dickes Buch allein fertig gelesen.', [
              W('Was ist die Hauptaussage des Textes?', ['Mit der Lesepatin lesen Kinder lieber.', 'Frau Berger ist schon 72 Jahre alt.', 'Die Bibliothek hat ein gemütliches Eck.']),
              E('An welchem Wochentag kommt Frau Berger?', 'Donnerstag'),
            ]),
            T('Genug trinken',
              'Unser Körper besteht zu mehr als der Hälfte aus Wasser. Jeden Tag verlieren wir Wasser, zum Beispiel beim Schwitzen, beim Atmen und auf der Toilette. Dieses Wasser müssen wir wieder auffüllen. Kinder sollten etwa einen Liter am Tag trinken, am besten Leitungswasser oder ungesüßten Tee. Wer zu wenig trinkt, wird müde und kann sich schlechter konzentrieren.', [
              W('Was ist die Hauptaussage des Textes?', ['Wir müssen jeden Tag genug trinken.', 'Ungesüßter Tee schmeckt gut.', 'Beim Schwitzen wird uns warm.']),
              S('Wer zu wenig trinkt, kann sich besser konzentrieren.', false),
            ]),
            T('Kokeli lernt Gitarre',
              'Kokeli wollte Gitarre spielen lernen. Nach der ersten Stunde klangen die Töne schief, und Kokeli warf die Gitarre wütend in die Ecke. Brutzel hob sie auf. „Ich habe auch ein Jahr gebraucht, bis mein erstes Lied geklappt hat“, sagte er. Also übte Kokeli jeden Tag ein bisschen. Nach vielen Wochen spielte sie beim Lernmon-Fest ihr erstes Lied, und alle tanzten.', [
              W('Was ist die Hauptaussage des Textes?', ['Wer dranbleibt und übt, schafft es.', 'Gitarre spielen ist zu schwer.', 'Brutzel spielt gern auf Festen.']),
              W('Was macht Kokeli nach der ersten Stunde?', ['Sie wirft die Gitarre in die Ecke.', 'Sie spielt gleich ein ganzes Lied.', 'Sie kauft sich eine neue Gitarre.']),
            ]),
          ],
        },
      ],
    },
    {
      id: 'l4-fakt-meinung', titel: 'Fakt oder Meinung?', symbol: '⚖️', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-fakt-meinung-unterscheiden', titel: 'Fakt oder Meinung unterscheiden',
          aufgaben: [
            FM('„Wien ist die Hauptstadt von Österreich.“', 'Fakt'),
            FM('„Wien ist die schönste Stadt der Welt.“', 'Meinung'),
            FM('„Österreich hat neun Bundesländer.“', 'Fakt'),
            FM('„Mathematik ist das spannendste Fach.“', 'Meinung'),
            FM('„Der Großglockner ist der höchste Berg Österreichs.“', 'Fakt'),
            FM('„Hunde sind bessere Haustiere als Katzen.“', 'Meinung'),
            FM('„Eine Stunde hat 60 Minuten.“', 'Fakt'),
            FM('„Marillenknödel schmecken besser als Pizza.“', 'Meinung'),
            FM('„Wasser gefriert bei 0 Grad Celsius.“', 'Fakt'),
            FM('„Der Sommer ist die schönste Jahreszeit.“', 'Meinung'),
            FM('„Wale sind Säugetiere.“', 'Fakt'),
            FM('„Fußball ist langweilig.“', 'Meinung'),
            FM('„Die Donau fließt durch Linz.“', 'Fakt'),
            FM('„Das neue Buch über Drachen ist total spannend.“', 'Meinung'),
            FM('„Im Dezember sind die Tage bei uns kürzer als im Juli.“', 'Fakt'),
            FM('„Im Winter ist es viel gemütlicher als im Sommer.“', 'Meinung'),
            { typ: 'zuordnen', frage: 'Sortiere: Fakt oder Meinung?', gruppen: ['Fakt', 'Meinung'], elemente: [['Ein Jahr hat zwölf Monate.', 'Fakt'], ['Bienen machen Honig.', 'Fakt'], ['Salzburg liegt in Österreich.', 'Fakt'], ['Rot ist die schönste Farbe.', 'Meinung'], ['Turnen macht am meisten Spaß.', 'Meinung'], ['Spinat schmeckt grauslich.', 'Meinung']] },
            { typ: 'zuordnen', frage: 'Sortiere: Fakt oder Meinung?', gruppen: ['Fakt', 'Meinung'], elemente: [['Ein Dreieck hat drei Ecken.', 'Fakt'], ['Der Igel hat Stacheln.', 'Fakt'], ['Graz liegt an der Mur.', 'Fakt'], ['Katzen sind die süßesten Tiere.', 'Meinung'], ['Regentage sind furchtbar.', 'Meinung'], ['Lesen ist das beste Hobby.', 'Meinung']] },
          ],
        },
      ],
    },
    {
      id: 'l4-nachschlagen', titel: 'Nachschlagen', symbol: '🔎', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-nachschlagen-lesen', titel: 'Inhaltsverzeichnis und Lexikon',
          aufgaben: [
            T('Inhaltsverzeichnis: Tiere in Österreich',
              'Tiere im Wald – Seite 4\n\n• Reh und Hirsch – Seite 6\n\n• Fuchs – Seite 10\n\n• Specht – Seite 13\n\nTiere am Wasser – Seite 16\n\n• Biber – Seite 18\n\n• Fischotter – Seite 22\n\n• Graureiher – Seite 25\n\nTiere in den Bergen – Seite 28\n\n• Murmeltier – Seite 30\n\n• Steinbock – Seite 34\n\n• Steinadler – Seite 37\n\nStichwörter von A bis Z (Register) – Seite 40', [
              EZ('Auf welcher Seite beginnt der Text über den Biber?', '18'),
              W('In welchem Kapitel steht der Steinbock?', ['Tiere in den Bergen', 'Tiere am Wasser', 'Tiere im Wald']),
              W('Du willst wissen, was der Specht frisst. Welche Seite schlägst du auf?', ['Seite 13', 'Seite 16', 'Seite 4']),
              W('Wo findest du schnell ein Stichwort nach dem ABC?', ['im Register auf Seite 40', 'im Kapitel über den Wald', 'beim Fuchs auf Seite 10']),
            ]),
            T('Lexikon: Wörter mit zwei Bedeutungen',
              'Kiefer, die: Nadelbaum. Seine langen Nadeln wachsen meist zu zweit.\n\nKiefer, der: Knochen im Gesicht, in dem die Zähne sitzen. Man unterscheidet Oberkiefer und Unterkiefer.\n\nLeiter, die: Gerät mit Sprossen zum Hinauf- und Hinuntersteigen.\n\nLeiter, der: Person, die eine Gruppe oder einen Betrieb führt, zum Beispiel ein Schulleiter.\n\nStrauß, der: 1. großer Laufvogel aus Afrika; er kann nicht fliegen. 2. mehrere zusammengebundene Blumen.', [
              W('„Die Zahnärztin untersucht meinen Kiefer.“ Welche Bedeutung passt?', ['Knochen im Gesicht', 'Nadelbaum']),
              W('„Papa steigt auf die Leiter.“ Welche Bedeutung passt?', ['Gerät mit Sprossen', 'Person, die eine Gruppe führt']),
              W('„Zum Muttertag pflückt Lena einen bunten Strauß.“ Was ist gemeint?', ['zusammengebundene Blumen', 'ein großer Laufvogel']),
              S('Laut Lexikon kann der Strauß fliegen.', false),
            ]),
            T('Lexikon: Alpensteinbock',
              'Steinbock, der (Alpensteinbock): Wildziege der Alpen.\n\nLebensraum: steile, felsige Hänge oberhalb der Waldgrenze.\n\nAussehen: graubraunes Fell. Die Männchen haben bis zu einen Meter lange, nach hinten gebogene Hörner mit dicken Wülsten. Die Weibchen heißen Geißen und haben viel kürzere Hörner.\n\nNahrung: Gräser, Kräuter, Flechten.\n\nBesonderheit: Steinböcke sind sehr gute Kletterer. Ihre Hufe haben einen harten Rand und eine weiche Sohle. So rutschen sie auf dem Fels nicht ab.\n\nGeschichte: Vor rund 200 Jahren war der Steinbock fast ausgerottet. Nur in Italien überlebte eine kleine Gruppe. Alle Steinböcke der Alpen stammen von diesen Tieren ab.', [
              E('Wie heißen die weiblichen Steinböcke?', ['Geißen', 'Geiß']),
              W('Was frisst der Steinbock?', ['Gräser, Kräuter und Flechten', 'Mäuse, Käfer und Würmer', 'Fische und Frösche']),
              W('Warum kann der Steinbock so gut klettern?', ['Seine Hufe haben einen harten Rand und eine weiche Sohle.', 'Er hat lange, spitze Krallen an allen vier Füßen.', 'Er hält sich mit seinen langen Hörnern am Fels fest.']),
              S('Alle Steinböcke der Alpen stammen von einer kleinen Gruppe in Italien ab.', true),
            ]),
          ],
        },
      ],
    },
    {
      id: 'l4-monster', titel: 'Lernmon-Abenteuer', symbol: '👾', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-monster-geschichten', titel: 'Große Lernmon-Abenteuer',
          aufgaben: [
            T('Funzel im dunklen Stollen',
              'Die Lernmons wollen zum Sommerfest auf der anderen Seite des Berges. Der kürzeste Weg führt durch einen alten Bergwerksstollen. Doch drinnen ist es stockfinster. „Funzel, du musst vorausgehen“, sagt Tropfi. „Du bist doch unser Licht.“\n\nFunzel schluckt. Er hat es noch niemandem gesagt, aber er fürchtet sich im Dunkeln. Und er leuchtet nur, wenn er fröhlich ist. Gerade ist ihm überhaupt nicht fröhlich zumute. Sein Licht flackert schwach wie eine alte Kerze.\n\nNach ein paar Schritten bleibt er stehen. „Ich kann nicht“, flüstert er. „Ich habe Angst.“ Für einen Moment ist es ganz still. Dann nimmt Moosi seine Hand. „Weißt du was? Ich habe auch ein bisschen Angst“, gibt er zu. „Aber zusammen ist es nur halb so schlimm.“\n\nDa beginnt Blubbs, ein lustiges Lied zu singen. Zappel trommelt dazu auf seinem Bauch, und Kokeli macht so komische Tanzschritte, dass alle lachen müssen. Funzel lacht mit, und plötzlich leuchtet er so hell wie noch nie. Die Wände des Stollens glitzern, als wären sie aus Kristall.\n\nAm Ende des Tunnels wartet schon das Fest. „Du warst unsere Lampe“, sagt Tropfi. Funzel schüttelt den Kopf. „Nein“, sagt er, „ihr wart meine.“', [
              W('Warum soll Funzel vorausgehen?', ['Er kann leuchten.', 'Er kennt den Weg.', 'Er ist der Größte.']),
              W('Wann leuchtet Funzel?', ['wenn er fröhlich ist', 'wenn es regnet', 'wenn er schläft']),
              W('Wie hilft Moosi?', ['Er gibt zu, dass er auch Angst hat.', 'Er trägt Funzel durch den Stollen.', 'Er zündet eine helle Fackel an.']),
              W('Was meint Funzel mit „Ihr wart meine“?', ['Die Freunde haben ihm Mut gemacht.', 'Die Freunde hatten Taschenlampen.', 'Die Freunde sind vor ihm gegangen.']),
              S('Funzel erzählt allen gleich am Anfang von seiner Angst.', false),
            ]),
            T('Zweigi und der Borkenkäfer',
              'Zweigi wohnt in einem großen Fichtenwald. In einem heißen, trockenen Sommer bemerkt er etwas Seltsames: Die Nadeln einiger Fichten werden braun und rieseln herab. Am Fuß der Stämme liegt feines braunes Pulver, wie Sägemehl. In der Rinde sind winzige Löcher.\n\nZweigi läuft zur Försterin. Sie sieht sich die Bäume genau an und seufzt. „Das ist der Borkenkäfer“, sagt sie. „Er ist nur so groß wie ein Reiskorn. Die Käfer und ihre Larven fressen Gänge unter der Rinde. Dadurch wird der Baum nicht mehr richtig versorgt und stirbt ab.“\n\n„Aber warum gerade jetzt?“, fragt Zweigi. „Weil es so lange nicht geregnet hat“, erklärt die Försterin. „Gesunde Fichten wehren die Käfer mit ihrem Harz ab. Durstige Bäume schaffen das nicht.“\n\nDie befallenen Bäume müssen schnell gefällt und aus dem Wald gebracht werden, damit sich die Käfer nicht weiter ausbreiten. Zweigi ist traurig. Doch die Försterin hat einen Plan: Auf der freien Fläche pflanzen sie gemeinsam junge Buchen, Ahorne, Lärchen und Tannen. „Ein Mischwald ist stärker“, sagt sie. „Wenn eine Baumart krank wird, bleiben die anderen stehen.“\n\nZweigi gießt die kleinen Bäume jeden Tag. Er weiß: Bis daraus ein Wald wird, dauert es viele Jahre. Aber er hat Geduld.', [
              W('Woran erkennt Zweigi, dass die Fichten krank sind?', ['braune Nadeln, Pulver und kleine Löcher', 'grüne Nadeln und sehr viele Zapfen', 'Vögel singen nicht mehr in den Ästen']),
              W('Warum konnten sich die Käfer so gut ausbreiten?', ['Die Bäume waren durch die Trockenheit geschwächt.', 'Der Winter davor war besonders kalt und lang.', 'Die Försterin hatte die Käfer in den Wald gebracht.']),
              W('Womit wehren sich gesunde Fichten?', ['mit Harz', 'mit Stacheln', 'mit Gift']),
              W('Was ist ein Mischwald?', ['ein Wald mit verschiedenen Baumarten', 'ein Wald nur aus lauter Fichten', 'ein Wald ganz ohne Tiere']),
              S('Zweigi glaubt, dass der neue Wald in ein paar Wochen fertig ist.', false),
            ]),
            T('Drei Lernmons in Wien',
              'Ziffi hat einen Plan für die Ferien: eine Reise nach Wien! Mit dem Zug fahren Ziffi, Sternli und Plitsch in die Hauptstadt. Ziffi hat natürlich alles ausgerechnet: Abfahrt 8:15 Uhr, Ankunft 10:45 Uhr, das sind genau zweieinhalb Stunden.\n\nZuerst besuchen sie den Stephansdom. Ziffi will die Stufen des Südturms zählen. Bei 343 kommen sie oben an, ganz außer Atem. Von dort oben sehen sie über die ganze Stadt bis zu den Hügeln des Wienerwalds.\n\nAm Nachmittag fahren sie mit dem Riesenrad im Prater. Es dreht sich so langsam, dass Plitsch fast einschläft. „Das Riesenrad gibt es schon seit 1897“, liest Sternli aus dem Reiseführer vor.\n\nDann bekommt Plitsch Hunger. In einem Kaffeehaus bestellen sie Apfelstrudel und Kakao. Plitsch kleckert Schlagobers auf Sternlis Reiseführer. Alle lachen, sogar der Ober.\n\nAm Abend sitzen die drei müde im Zug nach Hause. „Was war das Beste?“, fragt Sternli. Ziffi überlegt nicht lange: „Die 343 Stufen!“ Plitsch gähnt: „Das Schlagobers.“', [
              EZ('Wie viele Stufen zählt Ziffi im Südturm?', '343'),
              W('Wie lange dauert die Zugfahrt nach Wien?', ['zweieinhalb Stunden', 'eineinhalb Stunden', 'dreieinhalb Stunden']),
              W('Seit wann gibt es das Riesenrad?', ['seit 1897', 'seit 1997', 'seit 1797']),
              W('Was ist Schlagobers?', ['geschlagener süßer Rahm', 'ein kleiner Kuchen', 'ein Kellner']),
              W('Was war für Ziffi das Beste?', ['die Stufen im Südturm', 'die Fahrt im Riesenrad', 'der Apfelstrudel']),
            ]),
          ],
        },
      ],
    },
  ];

  // =====================================================================
  // ERGÄNZUNGEN (November 2026): weitere Übungen in bestehenden Themen und neue Themen
  // =====================================================================
  const dazu = (liste, themaId, ...uebungen) => {
    const t = liste.find(x => x.id === themaId);
    if (!t) throw new Error('Thema fehlt: ' + themaId);
    t.uebungen.push(...uebungen);
  };
  const PA = (frage, paare, extra) => Object.assign({ typ: 'paare', frage, paare }, extra || {});
  const MEM = (frage, paare) => ({ typ: 'memory', frage, paare });
  const MK = (frage, satz, richtig, hilfe) => Object.assign({ typ: 'markieren', frage, satz, richtig }, hilfe ? { hilfe } : {});
  // Klasse 1: Rätsel und Bild-Sätze, Vorlesen verrät die Lösung nicht
  const RAET1 = (text, optionen) => ({ typ: 'wahl', frage: text + ' Wer bin ich?', vorlesen: 'Lies das Rätsel. Tippe auf das richtige Bild.', optionen, richtig: optionen[0] });
  const STB = (bild, aussage, richtig) => ({ typ: 'stimmt', frage: 'Passt der Satz zum Bild?', vorlesen: 'Lies den Satz. Passt er zum Bild?', bild, aussage, richtig });
  const RICHTIG1 = (bild, optionen) => ({ typ: 'wahl', frage: 'Welches Wort ist richtig geschrieben?', vorlesen: 'Schau genau. Welches Wort ist richtig geschrieben?', bild, optionen, richtig: optionen[0] });

  // ---------- Klasse 1 ----------
  dazu(K1, 'l1-silben', {
    id: 'l1-silben-neu', titel: 'Neue Silbenwörter',
    aufgaben: [
      SILBE('Ti·ger', '🐯', '🦁', '🐻'),
      SILBE('Ze·bra', '🦓', '🐴', '🐮'),
      SILBE('Ka·mel', '🐪', '🐘', '🦒'),
      SILBE('Pa·pa·gei', '🦜', '🦆', '🐧'),
      SILBE('Kän·gu·ru', '🦘', '🐰', '🐿️'),
      SILBE('Gi·tar·re', '🎸', '🥁', '🎺'),
      SILBE('Kür·bis', '🎃', '🍎', '🥔'),
      SILBE('Bre·zel', '🥨', '🥐', '🍞'),
      SILBE('Ker·ze', '🕯️', '💡', '🔦'),
      SILBE('Feu·er·wehr', '🚒', '🚑', '🚓'),
      SILBE('Scho·ko·la·de', '🍫', '🍪', '🍬'),
      SILBE('Am·pel', '🚦', '🚧', '⛽'),
      MEM('Finde zu jedem Wort das Bild!', [['Ti·ger', '🐯'], ['Ze·bra', '🦓'], ['Ka·mel', '🐪'], ['Kän·gu·ru', '🦘']]),
      MEM('Finde zu jedem Wort das Bild!', [['Gi·tar·re', '🎸'], ['Kür·bis', '🎃'], ['Bre·zel', '🥨'], ['Ker·ze', '🕯️']]),
      MEM('Finde zu jedem Wort das Bild!', [['Ba·na·ne', '🍌'], ['Ra·ke·te', '🚀'], ['Me·lo·ne', '🍉'], ['Lö·we', '🦁']]),
      MEM('Finde zu jedem Wort das Bild!', [['Am·pel', '🚦'], ['Pa·pa·gei', '🦜'], ['Schnee·mann', '⛄'], ['Mu·schel', '🐚']]),
    ],
  });

  dazu(K1, 'l1-wort-bild', {
    id: 'l1-wort-richtig', titel: 'Richtig geschrieben?',
    aufgaben: [
      RICHTIG1('🐶', ['Hund', 'Hnud', 'Hudn']),
      RICHTIG1('🐭', ['Maus', 'Muas', 'Msau']),
      RICHTIG1('🏠', ['Haus', 'Hasu', 'Huas']),
      RICHTIG1('🌳', ['Baum', 'Buam', 'Bamu']),
      RICHTIG1('🐟', ['Fisch', 'Fsich', 'Fichs']),
      RICHTIG1('🍞', ['Brot', 'Bort', 'Brto']),
      RICHTIG1('🚗', ['Auto', 'Atuo', 'Auot']),
      RICHTIG1('🌙', ['Mond', 'Mnod', 'Modn']),
      RICHTIG1('🐮', ['Kuh', 'Khu', 'Ukh']),
      RICHTIG1('⚽', ['Ball', 'Blal', 'Abll']),
      RICHTIG1('🍎', ['Apfel', 'Afpel', 'Apefl']),
      RICHTIG1('🐸', ['Frosch', 'Forsch', 'Frsoch']),
      RICHTIG1('🌹', ['Rose', 'Orse', 'Rsoe']),
      RICHTIG1('🧀', ['Käse', 'Kseä', 'Käes']),
    ],
  });

  dazu(K1, 'l1-saetze', {
    id: 'l1-saetze-verbinden', titel: 'Sätze verbinden',
    aufgaben: [
      PA('Was passt zusammen? Verbinde.', [['Die Katze', 'miaut.'], ['Der Hund', 'bellt.'], ['Die Kuh', 'muht.']]),
      PA('Was passt zusammen? Verbinde.', [['Der Fisch', 'schwimmt.'], ['Der Vogel', 'fliegt.'], ['Der Hase', 'hoppelt.']]),
      PA('Was passt zusammen? Verbinde.', [['Die Sonne', 'scheint.'], ['Der Regen', 'tropft.'], ['Der Wind', 'weht.']]),
      PA('Was passt zusammen? Verbinde.', [['Ich esse', 'eine Semmel.'], ['Ich trinke', 'einen Tee.'], ['Ich lese', 'ein Buch.']]),
      PA('Was passt zusammen? Verbinde.', [['Im Winter', 'fällt Schnee.'], ['Im Sommer', 'ist es heiß.'], ['Im Herbst', 'fallen Blätter.']]),
      PA('Was passt zusammen? Verbinde.', [['Oma backt', 'einen Kuchen.'], ['Papa fährt', 'mit dem Auto.'], ['Mia malt', 'ein Bild.']]),
      PA('Was passt zusammen? Verbinde.', [['Der Bäcker', 'backt Brot.'], ['Die Ärztin', 'hilft Kranken.'], ['Der Koch', 'kocht Suppe.']]),
      PA('Was passt zusammen? Verbinde.', [['Die Biene', 'summt.'], ['Der Hahn', 'kräht.'], ['Das Schaf', 'blökt.']]),
      PA('Was passt zusammen? Verbinde.', [['Am Abend', 'gehe ich ins Bett.'], ['In der Früh', 'stehe ich auf.'], ['Zu Mittag', 'esse ich Suppe.']]),
    ],
  });

  dazu(K1, 'l1-stimmt', {
    id: 'l1-stimmt-bild', titel: 'Passt der Satz zum Bild?',
    aufgaben: [
      STB('🐶⚽', 'Der Hund spielt Ball.', true),
      STB('🐱💤', 'Die Katze frisst.', false),
      STB('🌧️☂️', 'Es regnet.', true),
      STB('☀️🏖️', 'Es schneit.', false),
      STB('🍎🍎🍎', 'Da sind drei Äpfel.', true),
      STB('🐟🐟', 'Da sind drei Fische.', false),
      STB('👧🚲', 'Das Mädchen fährt Rad.', true),
      STB('👦📖', 'Der Bub spielt Fußball.', false),
      STB('🐰🥕', 'Der Hase hat eine Karotte.', true),
      STB('🐵🍌', 'Der Affe hat einen Apfel.', false),
      STB('⛄🎩', 'Der Schneemann hat einen Hut.', true),
      STB('🐔🥚', 'Die Ente legt ein Ei.', false),
      STB('🌙⭐', 'Es ist Nacht.', true),
      STB('🐮🥛', 'Die Kuh gibt Saft.', false),
    ],
  });

  dazu(K1, 'l1-tippen', {
    id: 'l1-tippen-genau', titel: 'Ganz genau lesen',
    aufgaben: [
      TUN('Tippe auf zwei Äpfel.', ['🍎🍎', '🍎', '🍎🍎🍎']),
      TUN('Tippe auf den Hund mit dem Ball.', ['🐶⚽', '🐶', '🐱⚽']),
      TUN('Tippe auf drei Sterne.', ['⭐⭐⭐', '⭐⭐', '⭐']),
      TUN('Tippe auf die Katze mit dem Fisch.', ['🐱🐟', '🐱', '🐶🐟']),
      TUN('Tippe auf das blaue Herz.', ['💙', '❤️', '💚']),
      TUN('Tippe auf die Sonne und die Wolke.', ['🌤️', '☀️', '☁️']),
      TUN('Tippe auf das kleinste Tier.', ['🐞', '🐘', '🐄']),
      TUN('Tippe auf die Zahl Zehn.', ['10', '1', '100']),
      TUN('Tippe auf das Wort Oma.', ['Oma', 'Opa', 'Ona']),
      TUN('Tippe auf den Buchstaben B.', ['B', 'D', 'P']),
      TUN('Tippe auf etwas, das man trinkt.', ['🥛', '🍞', '🧸']),
      TUN('Tippe auf das Tier, das hüpfen kann.', ['🐸', '🐌', '🐟']),
      TUN('Tippe auf etwas für den Regen.', ['☂️', '🕶️', '👡']),
    ],
  });

  dazu(K1, 'l1-geschichten', {
    id: 'l1-geschichten-neu', titel: 'Noch mehr Geschichten',
    aufgaben: [
      T('Das Sackerl', 'Mama kauft Äpfel. Lisa trägt das Sackerl. Das Sackerl ist schwer.', [
        W('Was kauft Mama?', ['Äpfel', 'Birnen', 'Eier']),
        W('Wer trägt das Sackerl?', ['Lisa', 'Mama', 'Papa']),
        S('Das Sackerl ist leicht.', false),
      ]),
      T('In der Wanne', 'Ben sitzt in der Wanne. Er hat eine gelbe Ente. Die Ente schwimmt.', [
        W('Wo sitzt Ben?', ['in der Wanne', 'im Bett', 'im Auto']),
        W('Welche Farbe hat die Ente?', ['gelb', 'rot', 'grün']),
        S('Die Ente schwimmt.', true),
      ]),
      T('Der Drachen', 'Es ist Herbst. Es ist windig. Opa und Lea lassen einen Drachen steigen. Der Drachen fliegt hoch.', [
        W('Welche Jahreszeit ist es?', ['Herbst', 'Sommer', 'Winter']),
        W('Wer ist bei Lea?', ['Opa', 'Oma', 'Mama']),
        S('Der Drachen fliegt hoch.', true),
      ]),
      T('Der Kuchen', 'Oma backt einen Kuchen. Der Kuchen ist rund. Tom isst zwei Stück. Mmh!', [
        W('Wer backt den Kuchen?', ['Oma', 'Tom', 'Papa']),
        EZ('Wie viele Stück isst Tom?', '2'),
        W('Wie ist der Kuchen?', ['rund', 'eckig', 'spitz']),
      ]),
      T('Der Bus', 'Max wartet auf den Bus. Der Bus ist rot. Max steigt ein. Er fährt zur Schule.', [
        W('Worauf wartet Max?', ['auf den Bus', 'auf den Zug', 'auf Oma']),
        W('Welche Farbe hat der Bus?', ['rot', 'gelb', 'blau']),
        W('Wohin fährt Max?', ['zur Schule', 'in den Zoo', 'zu Oma']),
      ]),
    ],
  });

  dazu(K1, 'l1-monster', {
    id: 'l1-monster-mehr', titel: 'Noch mehr Lernmons',
    aufgaben: [
      T('Funzel im Keller', 'Im Keller ist es dunkel. Ben hat Angst. Da kommt Funzel. Funzel leuchtet hell. Jetzt hat Ben keine Angst mehr.', [
        W('Wo ist es dunkel?', ['im Keller', 'im Garten', 'in der Küche']),
        W('Wer leuchtet?', ['Funzel', 'Ben', 'Glutti']),
        S('Am Ende hat Ben Angst.', false),
      ]),
      T('Ziffi zählt', 'Ziffi zählt Äpfel. Eins, zwei, drei, vier. Dann isst Ziffi einen Apfel. Jetzt sind es nur noch drei.', [
        W('Was zählt Ziffi?', ['Äpfel', 'Birnen', 'Eier']),
        EZ('Wie viele Äpfel sind es am Ende?', '3'),
        W('Was macht Ziffi mit einem Apfel?', ['Er isst ihn.', 'Er wirft ihn.', 'Er malt ihn.']),
      ]),
      T('Kokeli tanzt', 'Kokeli hört Musik. Kokeli tanzt im Kreis. Dann ist Kokeli müde. Kokeli schläft ein.', [
        W('Was hört Kokeli?', ['Musik', 'Regen', 'Vögel']),
        S('Kokeli tanzt im Kreis.', true),
        W('Was macht Kokeli am Ende?', ['Kokeli schläft.', 'Kokeli singt.', 'Kokeli isst.']),
      ]),
      T('Plitsch und der Fisch', 'Plitsch schwimmt im Teich. Da sieht er einen Fisch. Der Fisch ist orange. Sie spielen Fangen.', [
        W('Wo schwimmt Plitsch?', ['im Teich', 'im Meer', 'in der Wanne']),
        W('Welche Farbe hat der Fisch?', ['orange', 'grün', 'blau']),
        W('Was spielen die beiden?', ['Fangen', 'Ball', 'Karten']),
      ]),
    ],
  });

  K1.push({
    id: 'l1-sachen', titel: 'Tiere und Rätsel', symbol: '🐞', bereich: 'Lesen',
    uebungen: [
      {
        id: 'l1-sachen-texte', titel: 'Kleine Sachtexte',
        aufgaben: [
          T('Die Kuh', 'Die Kuh lebt am Bauernhof. Sie frisst Gras. Die Kuh gibt Milch.', [
            W('Wo lebt die Kuh?', ['am Bauernhof', 'im Meer', 'im Wald']),
            W('Was frisst die Kuh?', ['Gras', 'Fleisch', 'Kuchen']),
            W('Was gibt die Kuh?', ['Milch', 'Saft', 'Eier']),
          ]),
          T('Die Biene', 'Die Biene fliegt zu den Blumen. Dort sammelt sie Nektar. Daraus macht sie Honig.', [
            W('Wohin fliegt die Biene?', ['zu den Blumen', 'zu den Fischen', 'in den Keller']),
            W('Was macht die Biene aus Nektar?', ['Honig', 'Milch', 'Käse']),
            S('Die Biene kann fliegen.', true),
          ]),
          T('Die Ente', 'Die Ente hat Federn. Sie kann schwimmen und fliegen. Ihr Kind heißt Küken.', [
            W('Was hat die Ente?', ['Federn', 'Stacheln', 'Fell']),
            S('Die Ente kann schwimmen.', true),
            E('Wie heißt das Kind der Ente?', 'Küken'),
          ]),
          T('Der Schmetterling', 'Der Schmetterling hat bunte Flügel. Er fliegt von Blume zu Blume. Früher war er eine Raupe.', [
            W('Wie sind die Flügel?', ['bunt', 'grau', 'schwarz']),
            W('Was war der Schmetterling früher?', ['eine Raupe', 'ein Vogel', 'eine Biene']),
            S('Der Schmetterling hat keine Flügel.', false),
          ]),
        ],
      },
      {
        id: 'l1-sachen-raetsel', titel: 'Wer bin ich?',
        aufgaben: [
          RAET1('Ich bin gelb und schwarz. Ich mache Honig.', ['🐝', '🐞', '🦋']),
          RAET1('Ich bin rund. Man kann mich kicken.', ['⚽', '🍎', '🎈']),
          RAET1('Ich bin grün. Ich quake im Teich.', ['🐸', '🐢', '🐍']),
          RAET1('Ich bin kalt und süß. Man schleckt mich.', ['🍦', '🍕', '🍞']),
          RAET1('Ich habe vier Räder. Ich fahre auf der Straße.', ['🚗', '🚲', '✈️']),
          RAET1('Ich bin rot und rund. Ich wachse am Baum.', ['🍎', '🍌', '🥕']),
          RAET1('Ich habe Stacheln. Ich bin ein Tier.', ['🦔', '🐰', '🐟']),
          RAET1('Ich scheine am Tag. Ich bin heiß.', ['☀️', '🌙', '⭐']),
          RAET1('Ich sage Muh.', ['🐮', '🐷', '🐑']),
          RAET1('Ich lebe im Wasser. Ich habe Flossen.', ['🐟', '🐦', '🐶']),
          RAET1('Ich bin weiß und kalt. Ich falle im Winter vom Himmel.', ['❄️', '☀️', '🍂']),
          RAET1('Ich habe ein Haus auf dem Rücken. Ich bin sehr langsam.', ['🐌', '🐇', '🐎']),
        ],
      },
    ],
  });

  // ---------- Klasse 2 ----------
  const RAET = (text, optionen) => W(text + ' Wer bin ich?', optionen, { vorlesen: 'Lies das Rätsel. Wer bin ich?' });
  const WITZ = (witz, optionen) => W('Lies den Witz: ' + witz + ' Warum ist das lustig?', optionen);
  const BILDFOLGE = elemente => SO('Bring die Bildergeschichte in die richtige Reihenfolge.', elemente);
  const VERTAUSCHT = (satz, wort, richtig) => MK('Ein Wort hat vertauschte Buchstaben. Tippe es an.', satz, [wort], 'Richtig heißt es: ' + richtig + '.');

  dazu(K2, 'l2-genau', {
    id: 'l2-genau-vertauscht', titel: 'Buchstaben vertauscht',
    aufgaben: [
      VERTAUSCHT('Der Hnud spielt im Garten.', 'Hnud', 'Hund'),
      VERTAUSCHT('Mama kauft frische Smemeln.', 'Smemeln', 'Semmeln'),
      VERTAUSCHT('Im Winter bauen wir einen Schneemnan.', 'Schneemnan', 'Schneemann'),
      VERTAUSCHT('Die Katze trinkt Mlich.', 'Mlich', 'Milch'),
      VERTAUSCHT('Am Mrogen gehe ich in die Schule.', 'Mrogen', 'Morgen'),
      VERTAUSCHT('Opa liest die Zeitnug.', 'Zeitnug', 'Zeitung'),
      VERTAUSCHT('Der Vgoel singt im Baum.', 'Vgoel', 'Vogel'),
      VERTAUSCHT('Wir fahren mit dem Bsu nach Hause.', 'Bsu', 'Bus'),
      W('Welches Wort ist richtig geschrieben?', ['Schule', 'Shcule', 'Schlue']),
      W('Welches Wort ist richtig geschrieben?', ['Fenster', 'Fesnter', 'Fentser']),
      W('Welches Wort ist richtig geschrieben?', ['Tasche', 'Tashce', 'Tsache']),
      W('Welches Wort ist richtig geschrieben?', ['Garten', 'Gatren', 'Gartne']),
      W('Welches Wort ist richtig geschrieben?', ['Blume', 'Bulme', 'Blmue']),
      W('Welches Wort ist richtig geschrieben?', ['Kinder', 'Kidner', 'Knider']),
    ],
  });

  dazu(K2, 'l2-raetsel', {
    id: 'l2-raetsel-mehr', titel: 'Noch mehr Rätsel',
    aufgaben: [
      RAET('Ich bringe Briefe und Pakete. Mein Auto ist oft gelb.', ['die Briefträgerin', 'die Bäckerin', 'die Ärztin', 'die Köchin']),
      RAET('Ich stehe ganz früh auf. Ich backe Semmeln, Brot und Kipferl.', ['der Bäcker', 'der Maler', 'der Gärtner', 'der Tischler']),
      RAET('Ich untersuche kranke Hunde, Katzen und Pferde.', ['die Tierärztin', 'die Zahnärztin', 'die Lehrerin', 'die Friseurin']),
      RAET('Ich schneide und färbe Haare.', ['der Friseur', 'der Fleischhauer', 'der Fischer', 'der Förster']),
      RAET('Ich habe einen sehr langen Hals und lebe in Afrika. Ich fresse Blätter von hohen Bäumen.', ['🦒', '🐘', '🦓', '🐪']),
      RAET('Ich bin schwarz-weiß gestreift und sehe aus wie ein Pferd.', ['🦓', '🐴', '🐄', '🐼']),
      RAET('Ich habe zwei Räder und eine Klingel. Man tritt in die Pedale.', ['🚲', '🛴', '🚗', '🛵']),
      RAET('Ich habe viele Seiten aus Papier. Man kann in mir lesen und blättern.', ['📖', '📺', '🧸', '⚽']),
      RAET('Ich bin ein Vogel. Ich kann nicht fliegen, aber sehr gut schwimmen. Ich lebe dort, wo es eiskalt ist.', ['🐧', '🦆', '🦉', '🦢']),
      RAET('Ich bin aus Holz. Im Winter setzt man sich auf mich und saust den Hang hinunter.', ['🛷', '⛸️', '🎿', '🚲']),
      RAET('Ich bin ein Lernmon mit einer runden Brille. Ich finde alles, was andere verlieren.', ['Fokki', 'Glimmi', 'Moosi', 'Brutzel']),
      RAET('Ich bin ein Lernmon aus Kristall. In der Sonne glitzere ich in allen Farben.', ['Glimmi', 'Zappel', 'Plitsch', 'Knospi']),
      RAET('Ich bin ein Lernmon und liebe Zahlen. Ich zähle einfach alles.', ['Ziffi', 'Kokeli', 'Funzel', 'Tropfi']),
    ],
  });

  dazu(K2, 'l2-reihenfolge', {
    id: 'l2-reihenfolge-bilder', titel: 'Bildergeschichten ordnen',
    aufgaben: [
      BILDFOLGE(['🥚 Im Nest liegt ein Ei.', '🐣 Ein Küken schlüpft.', '🐥 Das Küken läuft herum.', '🐔 Es ist ein großes Huhn geworden.']),
      BILDFOLGE(['Ali steckt einen Kern in die Erde.', '🌱 Ein Keim wächst heraus.', '🌿 Die Pflanze wird größer.', '🌻 Die Sonnenblume blüht.']),
      BILDFOLGE(['☁️ Dunkle Wolken ziehen auf.', '🌧️ Es regnet stark.', '🌤️ Die Sonne kommt wieder hervor.', '🌈 Ein Regenbogen leuchtet am Himmel.']),
      BILDFOLGE(['⏰ Der Wecker läutet.', '🥣 Mia frühstückt.', '🎒 Sie packt ihre Schultasche.', '🏫 Sie geht in die Schule.']),
      BILDFOLGE(['🛒 Oma kauft Mehl und Eier.', '🥣 Sie rührt den Teig.', '🔥 Der Kuchen bäckt im Ofen.', '🎂 Alle essen ein Stück.']),
      BILDFOLGE(['❄️ Es hat viel geschneit.', '🧤 Jonas zieht Haube und Handschuhe an.', '🛷 Er saust mit dem Schlitten den Hang hinunter.', '☕ Zu Hause trinkt er einen warmen Kakao.']),
      BILDFOLGE(['🤒 Ben hat Fieber.', '🏥 Er geht mit Papa zur Ärztin.', '💊 Er bekommt eine Medizin.', '😊 Nach ein paar Tagen ist er wieder gesund.']),
      BILDFOLGE(['🔥 Glutti macht ein kleines Feuer.', '🌽 Er röstet einen Maiskolben.', '😋 Glutti und Tropfi essen den Mais.', '💧 Tropfi löscht das Feuer.']),
      BILDFOLGE(['✉️ Lena schreibt einen Brief.', '📮 Sie wirft ihn in den Postkasten.', '🚚 Der Brief wird gebracht.', '📬 Oma holt den Brief aus dem Briefkasten.']),
      BILDFOLGE(['🎈 Tim bläst einen Luftballon auf.', '🧵 Er bindet eine Schnur daran.', '💨 Der Wind reißt ihm den Ballon aus der Hand.', '🌳 Der Ballon hängt im Baum.']),
    ],
  });

  dazu(K2, 'l2-geschichten', {
    id: 'l2-geschichten-neu', titel: 'Noch mehr Geschichten',
    aufgaben: [
      T('Der Wackelzahn',
        'Schon seit Tagen wackelt Emils Zahn. Beim Essen tut er ein bisschen weh. Am Sonntag beißt Emil in einen Apfel. Knack! Der Zahn steckt im Apfel.\n\nEmil legt den Zahn unter seinen Polster. In der Nacht schläft er tief und fest.\n\nAm Morgen findet er statt des Zahns eine glänzende Münze und einen kleinen Zettel. Darauf steht: „Danke für den schönen Zahn! Putz die anderen gut!“', [
        W('Worin steckt der Zahn?', ['im Apfel', 'im Brot', 'in der Semmel']),
        W('An welchem Tag fällt der Zahn heraus?', ['am Sonntag', 'am Montag', 'am Freitag']),
        W('Wohin legt Emil den Zahn?', ['unter den Polster', 'in eine Schachtel', 'auf den Tisch']),
        S('Am Morgen findet Emil eine Münze.', true),
      ]),
      T('Der Laternenumzug',
        'Am 11. November ist Martinsfest. Lena hat in der Schule eine Laterne gebastelt. Sie ist rund und orange wie ein Kürbis.\n\nAm Abend treffen sich alle Kinder vor der Kirche. Die Laternen leuchten in der Dunkelheit. Gemeinsam gehen sie durch die Straßen und singen Laternenlieder.\n\nPlötzlich bläst der Wind Lenas Kerze aus. Ihr Freund Paul hält seine Laterne neben ihre. „Wir gehen einfach zusammen“, sagt er. Zum Schluss gibt es für alle ein warmes Kipferl.', [
        W('Wann ist das Martinsfest?', ['am 11. November', 'am 24. Dezember', 'am 1. Mai']),
        W('Wie sieht Lenas Laterne aus?', ['rund und orange', 'eckig und blau', 'groß und grün']),
        W('Was passiert mit Lenas Kerze?', ['Der Wind bläst sie aus.', 'Sie fällt auf den Boden.', 'Paul nimmt sie ihr weg.']),
        S('Paul geht mit Lena zusammen weiter.', true),
      ]),
      T('Eine Nachricht von Oma',
        'Liebe Mia!\n\nIch komme am Samstag mit dem Zug um 10 Uhr an. Holst du mich mit Papa vom Bahnhof ab? Ich bringe dir etwas mit. Es ist weich, hat lange Ohren und hoppelt nicht. Rate mal!\n\nAm Nachmittag machen wir zusammen Marillenknödel. Du darfst die Marillen in den Teig wickeln.\n\nBis bald, deine Oma', [
        W('Wer schreibt die Nachricht?', ['Oma', 'Papa', 'Mia']),
        W('Wann kommt Oma an?', ['am Samstag um 10 Uhr', 'am Sonntag um 10 Uhr', 'am Samstag um 12 Uhr']),
        W('Was bringt Oma wohl mit?', ['einen Stoffhasen', 'einen echten Hasen', 'eine große Torte']),
        L('Am Nachmittag machen sie __.', ['Marillenknödel', 'Kekse', 'Brot']),
      ]),
    ],
  });

  dazu(K2, 'l2-monster', {
    id: 'l2-monster-neu', titel: 'Neue Lernmon-Abenteuer',
    aufgaben: [
      T('Moosi und der Regenwurm',
        'Moosi gräbt im Garten ein Beet um. Da kommt ein Regenwurm aus der Erde. „Pass auf, du hättest mich fast erwischt!“, ruft der Wurm.\n\nMoosi erschrickt. „Entschuldigung! Was machst du denn hier unten?“\n\n„Ich arbeite“, sagt der Regenwurm stolz. „Ich fresse alte Blätter und mache daraus gute Erde. Und meine Gänge bringen Luft in den Boden.“\n\nVon nun an gräbt Moosi ganz vorsichtig. Er weiß jetzt: Regenwürmer sind wichtige Helfer im Garten.', [
        W('Was macht Moosi im Garten?', ['Er gräbt ein Beet um.', 'Er gießt die Blumen.', 'Er mäht den Rasen.']),
        W('Was frisst der Regenwurm?', ['alte Blätter', 'frische Äpfel', 'kleine Steine']),
        W('Was bringen die Gänge des Wurms in den Boden?', ['Luft', 'Licht', 'Sand']),
        S('Am Ende gräbt Moosi vorsichtiger.', true),
      ]),
      T('Fokki findet alles',
        'Fokki trägt eine runde Brille. Damit sieht er alles ganz genau. Er findet alles, was andere verlieren.\n\nAm Montag sucht Tropfi seinen blauen Schal. Fokki entdeckt ihn hinter dem Sofa. Am Dienstag vermisst Glutti seinen Löffel. Fokki findet ihn im Blumentopf.\n\nAm Mittwoch ist Fokki selbst ganz aufgeregt. „Wo ist meine Brille?“, ruft er und sucht überall. Die Freunde lachen. „Fokki, die Brille sitzt doch auf deiner Nase!“', [
        W('Was sucht Tropfi?', ['seinen Schal', 'seinen Löffel', 'seine Brille']),
        W('Wo findet Fokki Gluttis Löffel?', ['im Blumentopf', 'hinter dem Sofa', 'unter dem Bett']),
        W('An welchem Tag sucht Fokki seine Brille?', ['am Mittwoch', 'am Montag', 'am Dienstag']),
        W('Wo ist Fokkis Brille?', ['auf seiner Nase', 'im Blumentopf', 'hinter dem Sofa']),
      ]),
      T('Glimmi und der graue Stein',
        'Glimmi ist ein Kristall-Lernmon. Wenn die Sonne auf Glimmi scheint, glitzert es in allen Farben.\n\nEines Tages findet Glimmi am Bach einen grauen, langweiligen Stein. Glimmi nimmt ihn trotzdem mit nach Hause. Zweigi lacht: „Was willst du mit dem hässlichen Ding?“\n\nGlimmi klopft den Stein vorsichtig mit einem Hammer auf. Innen ist er hohl und voller lila Kristalle! „Man darf nicht nur von außen schauen“, sagt Glimmi und lächelt.', [
        W('Was für ein Lernmon ist Glimmi?', ['ein Kristall-Lernmon', 'ein Feuer-Lernmon', 'ein Wasser-Lernmon']),
        W('Wie sieht der Stein außen aus?', ['grau und langweilig', 'bunt und glänzend', 'rot und rund']),
        W('Was ist im Stein?', ['lila Kristalle', 'ein kleiner Wurm', 'ein Goldstück']),
        W('Was meint Glimmi mit dem letzten Satz?', ['Auch das Innere zählt.', 'Steine sind langweilig.', 'Hämmer sind gefährlich.']),
      ]),
    ],
  });

  dazu(K2, 'l2-sachtexte', {
    id: 'l2-sachtexte-neu', titel: 'Mehr Sachtexte',
    aufgaben: [
      T('Die Feuerwehr',
        'Wenn es brennt, ruft man die Feuerwehr. Die Notrufnummer ist 122. In vielen Orten in Österreich gibt es eine Freiwillige Feuerwehr. Dort helfen Frauen und Männer in ihrer Freizeit.\n\nDie Feuerwehr löscht aber nicht nur Feuer. Sie pumpt Wasser aus Kellern, befreit Menschen nach Unfällen aus Autos und holt manchmal sogar Katzen vom Baum.\n\nDamit sie schnell helfen können, üben die Feuerwehrleute regelmäßig. Ihre Schutzkleidung und der Helm schützen sie vor Hitze und Rauch.', [
        EZ('Welche Notrufnummer hat die Feuerwehr?', '122'),
        W('Wann helfen die Leute bei der Freiwilligen Feuerwehr?', ['in ihrer Freizeit', 'nur am Sonntag', 'nur in der Nacht']),
        S('Die Feuerwehr löscht nur Feuer.', false),
        W('Wovor schützt die Schutzkleidung?', ['vor Hitze und Rauch', 'vor Regen und Kälte', 'vor Lärm und Staub']),
      ]),
      T('Der Maulwurf',
        'Der Maulwurf lebt fast immer unter der Erde. Mit seinen breiten Vorderpfoten gräbt er lange Gänge. Die Erde schiebt er nach oben. So entstehen die Maulwurfshügel auf der Wiese.\n\nSeine Augen sind winzig. Er sieht nur hell und dunkel. Dafür kann er sehr gut riechen und fühlen.\n\nDer Maulwurf frisst vor allem Regenwürmer und Insektenlarven. Pflanzen frisst er nicht. Er hält auch keinen Winterschlaf. Im Winter gräbt er einfach tiefer.', [
        W('Womit gräbt der Maulwurf?', ['mit den Vorderpfoten', 'mit der Nase', 'mit den Zähnen']),
        W('Wie entstehen Maulwurfshügel?', ['Er schiebt Erde nach oben.', 'Er baut sie aus Gras.', 'Der Wind weht Erde zusammen.']),
        S('Der Maulwurf frisst gern Karotten.', false),
        W('Was macht der Maulwurf im Winter?', ['Er gräbt tiefer.', 'Er hält Winterschlaf.', 'Er zieht in den Süden.']),
      ]),
      T('Der Apfelbaum im Jahr',
        'Im Frühling bekommt der Apfelbaum weiße und rosa Blüten. Bienen fliegen von Blüte zu Blüte und bestäuben sie. Danach fallen die Blütenblätter ab.\n\nIm Sommer wachsen aus den Blüten kleine grüne Äpfel. Sie werden langsam größer.\n\nIm Herbst sind die Äpfel reif. Je nach Sorte sind sie rot, gelb oder grün. Jetzt kann man sie pflücken.\n\nIm Winter hat der Baum keine Blätter. Er ruht sich aus, bis es wieder Frühling wird.', [
        SO('Bring in die richtige Reihenfolge.', ['Der Baum blüht.', 'Kleine grüne Äpfel wachsen.', 'Die Äpfel sind reif.', 'Der Baum hat keine Blätter.']),
        W('Wer bestäubt die Blüten?', ['Bienen', 'Vögel', 'Ameisen']),
        W('Wann sind die Äpfel reif?', ['im Herbst', 'im Frühling', 'im Winter']),
        S('Im Winter trägt der Baum viele Blätter.', false),
      ]),
    ],
  });

  K2.push({
    id: 'l2-briefe', titel: 'Briefe, Rezepte, Witze', symbol: '✉️', bereich: 'Lesen',
    uebungen: [
      {
        id: 'l2-briefe-lesen', titel: 'Brief, Rezept und Gedicht',
        aufgaben: [
          T('Ein Brief aus den Ferien',
            'Liebe Klasse 2a!\n\nViele Grüße vom Wörthersee! Das Wasser ist warm und ganz klar. Jeden Tag gehe ich schwimmen. Gestern sind wir mit dem Schiff gefahren. Ich habe sogar eine Entenmama mit sieben Küken gesehen.\n\nAm Abend essen wir oft ein Eis. Mein Lieblingseis ist Erdbeere.\n\nIch freue mich schon auf euch und auf die Schule!\n\nEuer Jakob', [
            W('Wer schreibt den Brief?', ['Jakob', 'die Klasse 2a', 'die Lehrerin']),
            W('Wo macht Jakob Ferien?', ['am Wörthersee', 'am Meer', 'in den Bergen']),
            EZ('Wie viele Küken hat Jakob gesehen?', '7'),
            W('Welches Eis mag Jakob am liebsten?', ['Erdbeere', 'Schokolade', 'Vanille']),
          ]),
          T('Rezept: Obstspieße',
            'Obstspieße für 4 Kinder\n\nDu brauchst: 1 Banane, 1 Apfel, 10 Weintrauben, 8 Erdbeeren, 4 Holzspieße\n\n1. Wasche das Obst gut.\n\n2. Schäle die Banane und schneide sie in Scheiben.\n\n3. Schneide den Apfel in kleine Stücke. Lass dir dabei von einem Erwachsenen helfen.\n\n4. Stecke das Obst abwechselnd auf die Spieße.\n\nFertig! Lass es dir schmecken.', [
            EZ('Wie viele Holzspieße brauchst du?', '4'),
            W('Was machst du zuerst?', ['das Obst waschen', 'die Banane schälen', 'das Obst aufstecken']),
            W('Wobei soll dir ein Erwachsener helfen?', ['beim Apfelschneiden', 'beim Obstwaschen', 'beim Aufessen']),
            S('Für die Spieße braucht man Kiwis.', false),
          ]),
          T('Mein Schneemann',
            'Ich bau mir einen Schneemann\nmit Kugeln, groß und rund.\nAls Nase eine Karotte,\naus Kohlestücken der Mund.\n\nIch geb ihm meine Haube\nund einen alten Besen.\nDoch als die Sonne wiederkam,\nda ist er weg gewesen.\n\nNur Haube, Kohle, Karotte\nliegen in einer Lacke.\nIch sage: „Bis zum Winter!“\nund pack sie in die Jacke.', [
            W('Woraus ist die Nase des Schneemanns?', ['aus einer Karotte', 'aus Kohle', 'aus einem Stein']),
            L('Als Nase eine Karotte, aus Kohlestücken der __.', ['Mund', 'Hut', 'Bauch'], 'Welches Reimwort passt?'),
            W('Warum ist der Schneemann weg?', ['Die Sonne hat ihn geschmolzen.', 'Ein Hund hat ihn umgeworfen.', 'Die Kinder haben ihn weggetragen.']),
            EZ('Wie viele Strophen hat das Gedicht?', '3'),
          ]),
        ],
      },
      {
        id: 'l2-briefe-witze', titel: 'Witze verstehen',
        aufgaben: [
          WITZ('Die Lehrerin sagt: „Nenne mir fünf Tiere aus Afrika!“ Paul antwortet: „Zwei Löwen und drei Elefanten.“', ['Paul nennt nur zwei Tierarten.', 'Paul nennt Tiere aus Europa.', 'Paul kennt gar keine Tiere.']),
          WITZ('„Warum nimmt Max eine Leiter mit in die Schule?“ – „Weil er in eine höhere Klasse will!“', ['Er nimmt „höher“ ganz wörtlich.', 'Die Schule hat keine Stiege.', 'Er will dort Äpfel pflücken.']),
          WITZ('„Was ist grün und klopft an die Tür?“ – „Ein Klopfsalat!“', ['Aus Kopfsalat wird Klopfsalat.', 'Salat kann wirklich klopfen.', 'Die Tür ist grün angemalt.']),
          WITZ('Ein Gast ruft: „Herr Ober, in meiner Suppe schwimmt eine Fliege!“ Der Ober sagt: „Keine Sorge, die trinkt nicht viel.“', ['Der Ober versteht das Problem falsch.', 'Die Fliege ist wirklich durstig.', 'Die Suppe ist viel zu heiß.']),
          WITZ('Die Lehrerin fragt: „Tim, warum kommst du so spät?“ Tim sagt: „Auf dem Schild stand: Schule – langsam fahren!“', ['Das Schild gilt für Autos, nicht für Tim.', 'Tim ist mit dem Auto gekommen.', 'Tim hat das Schild nicht gesehen.']),
          WITZ('Zwei Kerzen stehen am Tisch. Fragt die eine: „Ist Wasser gefährlich?“ Sagt die andere: „Ja, davon kann man ausgehen!“', ['„Ausgehen“ heißt bei Kerzen „erlöschen“.', 'Kerzen können sehr gut schwimmen.', 'Wasser ist für Kerzen sehr gesund.']),
          WITZ('Ein Mann fragt einen Fischer: „Beißen die Fische heute?“ Der Fischer sagt: „Nein, die sind ganz harmlos.“', ['Beim Angeln heißt „beißen“ „anbeißen“.', 'Die Fische haben keine Zähne.', 'Der Fischer hat große Angst.']),
          WITZ('„Papa, kannst du im Dunkeln schreiben?“ – „Ich glaube schon.“ – „Dann mach bitte das Licht aus und unterschreib mein Zeugnis.“', ['Papa soll die Noten nicht sehen.', 'Papa soll schöner schreiben lernen.', 'Das Licht im Zimmer ist kaputt.']),
          WITZ('„Mama, die Lehrerin hat mich heute gelobt!“ – „Was hat sie denn gesagt?“ – „Von allen Kindern bist du das lauteste!“', ['Das ist gar kein echtes Lob.', 'Die Lehrerin war sehr laut.', 'Mama hat das Kind gelobt.']),
        ],
      },
    ],
  });

  K2.push({
    id: 'l2-saetze', titel: 'Sätze verbinden', symbol: '🔗', bereich: 'Lesen',
    uebungen: [
      {
        id: 'l2-saetze-paare', titel: 'Satzanfang und Satzende',
        aufgaben: [
          PA('Verbinde Satzanfang und Satzende.', [['Der Bäcker backt', 'frische Semmeln.'], ['Die Ärztin hilft', 'kranken Menschen.'], ['Der Gärtner gießt', 'die Blumen.'], ['Die Lehrerin erklärt', 'eine Rechnung.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Im Winter fahren wir', 'mit dem Schlitten.'], ['Im Sommer gehen wir', 'ins Schwimmbad.'], ['Im Herbst sammeln wir', 'Kastanien.'], ['Im Frühling blühen', 'die ersten Blumen.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Der Hund wedelt', 'mit dem Schwanz.'], ['Die Katze putzt', 'ihr Fell.'], ['Das Pferd frisst', 'Heu im Stall.'], ['Der Vogel baut', 'ein Nest.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Ich putze mir', 'die Zähne.'], ['Ich kämme mir', 'die Haare.'], ['Ich ziehe mir', 'die Jacke an.'], ['Ich binde mir', 'die Schuhe zu.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Wenn es regnet,', 'nehme ich einen Schirm.'], ['Wenn ich Hunger habe,', 'esse ich meine Jause.'], ['Wenn ich müde bin,', 'gehe ich ins Bett.'], ['Wenn es dunkel ist,', 'mache ich Licht.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Tropfi springt', 'in die Lacke.'], ['Glutti wärmt sich', 'am Feuer.'], ['Knospi gießt', 'die Blumen.'], ['Zappel lässt es', 'blitzen.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Die Kuh gibt', 'Milch.'], ['Das Huhn legt', 'Eier.'], ['Die Biene macht', 'Honig.'], ['Der Hahn kräht', 'am Morgen.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Am Montag', 'beginnt die Schulwoche.'], ['Am Samstag und Sonntag', 'ist keine Schule.'], ['Im Dezember', 'ist Weihnachten.'], ['Im Jänner', 'beginnt das neue Jahr.']]),
        ],
      },
      {
        id: 'l2-saetze-memory', titel: 'Satz-Bild-Memory',
        aufgaben: [
          MEM('Finde zu jedem Satz das passende Bild!', [['Der Hund schläft.', '🐶💤'], ['Die Katze trinkt.', '🐱🥛'], ['Der Hase isst.', '🐰🥕'], ['Der Affe klettert.', '🐵🌳']]),
          MEM('Finde zu jedem Satz das passende Bild!', [['Es regnet.', '🌧️'], ['Es schneit.', '🌨️'], ['Die Sonne scheint.', '☀️'], ['Es blitzt.', '⚡']]),
          MEM('Finde zu jedem Satz das passende Bild!', [['Oma liest.', '👵📖'], ['Opa trinkt Kaffee.', '👴☕'], ['Das Baby schläft.', '👶💤'], ['Mama telefoniert.', '👩📱']]),
          MEM('Finde zu jedem Satz das passende Bild!', [['Da sind zwei Fische.', '🐟🐟'], ['Da sind drei Vögel.', '🐦🐦🐦'], ['Da ist ein Frosch.', '🐸'], ['Da sind vier Käfer.', '🐞🐞🐞🐞']]),
          MEM('Finde zu jedem Satz das passende Bild!', [['Der Bus fährt.', '🚌'], ['Das Flugzeug fliegt.', '✈️'], ['Das Schiff fährt.', '🚢'], ['Der Zug fährt.', '🚂']]),
          MEM('Finde zu jedem Satz das passende Bild!', [['Ich esse Eis.', '🍦'], ['Ich esse Pizza.', '🍕'], ['Ich esse Suppe.', '🍲'], ['Ich esse Brot.', '🍞']]),
          MEM('Finde zu jedem Satz das passende Bild!', [['Die Biene summt.', '🐝'], ['Die Schnecke kriecht.', '🐌'], ['Die Ente schwimmt.', '🦆'], ['Die Eule ruft.', '🦉']]),
          MEM('Finde zu jedem Satz das passende Bild!', [['Wir spielen Fußball.', '⚽'], ['Wir fahren Ski.', '⛷️'], ['Wir gehen schwimmen.', '🏊'], ['Wir lesen Bücher.', '📚']]),
        ],
      },
    ],
  });

  // ---------- Klasse 3 ----------
  const SCHLAG = (meldung, optionen) => W('Welche Schlagzeile passt zur Meldung? ' + meldung, optionen);
  const SYN = (satz, wort, optionen) => W(satz + ' Welches Wort bedeutet hier dasselbe wie „' + wort + '“?', optionen);
  const UNSINN = (satz, wort, hilfe) => MK('Ein Wort passt nicht. Tippe es an.', satz, [wort], hilfe);

  dazu(K3, 'l3-geschichten', {
    id: 'l3-geschichten-neu', titel: 'Neue Geschichten',
    aufgaben: [
      T('Der Sprung vom Dreimeter-Brett',
        'Im Freibad steht Lukas schon zum dritten Mal auf dem Dreimeter-Brett. Unten glitzert das Wasser. Von hier oben sieht das Becken winzig aus. Seine Knie zittern.\n\nHinter ihm warten andere Kinder. „Geh endlich!“, ruft ein großer Bub. Lukas wird rot. Er dreht um und klettert die Leiter wieder hinunter.\n\nAm Beckenrand setzt sich seine große Schwester Hanna neben ihn. „Weißt du was? Ich habe mich zwei Sommer lang nicht getraut“, erzählt sie. „Probier es zuerst vom Einmeter-Brett. Dann ein Stück höher.“\n\nLukas springt fünfmal vom Einmeter-Brett. Es macht richtig Spaß. Am späten Nachmittag, als kaum noch jemand wartet, steigt er noch einmal hinauf. Er holt tief Luft, hält sich die Nase zu und springt.\n\nAls er auftaucht, klatscht Hanna laut. Lukas grinst über das ganze Gesicht.', [
        W('Warum klettert Lukas zuerst wieder hinunter?', ['Er traut sich nicht zu springen.', 'Das Becken ist gerade gesperrt.', 'Er hat seine Badehose vergessen.']),
        W('Was rät ihm Hanna?', ['zuerst vom Einmeter-Brett zu springen', 'gar nicht mehr zu springen', 'mit dem Kopf voran zu springen']),
        EZ('Wie oft springt Lukas vom Einmeter-Brett?', '5'),
        W('Wann springt Lukas vom Dreimeter-Brett?', ['am späten Nachmittag', 'gleich am Morgen', 'genau zu Mittag']),
        W('Wie fühlt sich Lukas am Ende?', ['stolz und froh', 'traurig und müde', 'wütend und enttäuscht']),
      ]),
      T('Der Flohmarkt',
        'Am Samstag veranstaltet die Volksschule einen Flohmarkt. Mit dem Geld sollen neue Bücher für die Schulbibliothek gekauft werden.\n\nElena hat eine Kiste mit alten Spielsachen gepackt: Puzzles, ein Kartenspiel und ihren Teddybären Brummi. Der Bär ist schon ein bisschen zerzaust, und ein Auge hält nur noch mit einem Faden.\n\nBald kommt ein kleines Mädchen mit seinem Opa vorbei. Es drückt Brummi sofort an sich. „Was kostet er?“, fragt der Opa. Elena zögert. Plötzlich möchte sie Brummi gar nicht mehr hergeben.\n\nDoch dann sieht sie, wie glücklich das Mädchen ist. „Fünfzig Cent“, sagt Elena leise. Das Mädchen strahlt. „Ich werde gut auf ihn aufpassen!“\n\nAm Ende des Tages haben die Kinder 312 Euro eingenommen. Elena ist ein bisschen traurig, aber auch stolz. Brummi hat ein neues Zuhause, und die Bibliothek bekommt neue Bücher.', [
        W('Wofür ist das Geld vom Flohmarkt?', ['für neue Bücher in der Bibliothek', 'für einen Ausflug in den Tiergarten', 'für neue Bälle für den Turnsaal']),
        W('Wer ist Brummi?', ['Elenas Teddybär', 'Elenas Hund', 'ein Kartenspiel']),
        W('Warum zögert Elena?', ['Sie will Brummi doch behalten.', 'Sie weiß den Preis nicht.', 'Der Opa ist unfreundlich.']),
        EZ('Wie viele Euro nehmen die Kinder ein?', '312'),
        S('Elena verkauft Brummi für fünf Euro.', false),
      ]),
      T('Post aus dem Krankenhaus',
        'Liebe 3a!\n\nVielen Dank für eure Karte und die vielen bunten Zeichnungen! Ich habe sie alle neben mein Bett geklebt. Die Krankenschwester sagt, so ein schönes Zimmer hat sonst niemand auf der Station.\n\nMein Bein ist eingegipst, weil ich beim Skifahren gestürzt bin. Es tut nicht mehr so weh. Am meisten nervt mich, dass es unter dem Gips so juckt. Kratzen darf ich aber nicht, sagt der Arzt.\n\nZum Glück ist es hier nicht langweilig. Im Spielzimmer gibt es viele Bücher und Brettspiele. Gestern habe ich gegen einen Buben aus Bludenz dreimal Schach gewonnen.\n\nNächste Woche darf ich nach Hause. Dann komme ich mit Krücken in die Schule. Hebt mir bitte einen Platz in der ersten Reihe auf!\n\nEure Clara', [
        W('Warum ist Clara im Krankenhaus?', ['Sie ist beim Skifahren gestürzt.', 'Sie hat sehr hohes Fieber.', 'Sie ist vom Fahrrad gefallen.']),
        W('Was stört Clara am meisten?', ['Es juckt unter dem Gips.', 'Das Essen schmeckt ihr nicht.', 'Sie kann nicht gut schlafen.']),
        W('Was hat Clara neben ihr Bett geklebt?', ['die Zeichnungen der Klasse', 'Fotos von ihrer Familie', 'ein Poster vom Skifahren']),
        EZ('Wie oft hat Clara Schach gewonnen?', '3'),
        W('Wie kommt Clara bald in die Schule?', ['mit Krücken', 'im Rollstuhl', 'mit dem Rad']),
      ]),
    ],
  });

  dazu(K3, 'l3-monster', {
    id: 'l3-monster-neu', titel: 'Neue Lernmon-Abenteuer',
    aufgaben: [
      T('Bogi und die grauen Tage',
        'Seit einer Woche regnet es im Lernmon-Tal. Der Himmel ist grau, die Wiesen sind grau, und auch die Lernmons sind grau gelaunt. Niemand will spielen.\n\nBogi, das Regenbogen-Lernmon, wartet ungeduldig. Ein Regenbogen entsteht nämlich nur, wenn Regen fällt und gleichzeitig die Sonne scheint. Und die Sonne lässt sich einfach nicht blicken.\n\n„Dann bringe ich die Farben eben anders zurück“, beschließt Bogi. Mit Knospi sammelt er bunte Blätter, Beeren und Blüten. Zappel spannt eine Schnur zwischen zwei Bäume, und Kokeli hängt alles daran auf. Bald flattert eine lange, bunte Kette im Wind.\n\nDa lugt die Sonne endlich zwischen den Wolken hervor. Die Regentropfen glitzern, und über dem Tal erscheint ein riesiger Regenbogen. Die Lernmons jubeln. „Zwei Regenbogen an einem Tag“, lacht Bogi, „einer von uns und einer vom Himmel!“', [
        W('Wann entsteht ein Regenbogen?', ['wenn es regnet und die Sonne scheint', 'wenn es schneit und sehr windig ist', 'wenn es in der Nacht sehr kalt ist']),
        W('Was bedeutet „grau gelaunt“?', ['schlecht gelaunt', 'sehr müde', 'ganz nass']),
        W('Wer hängt die bunten Dinge auf?', ['Kokeli', 'Zappel', 'Knospi']),
        W('Welche zwei Regenbogen meint Bogi am Ende?', ['die bunte Kette und den echten', 'zwei echte Regenbogen am Himmel', 'zwei bunte Ketten im Wind']),
      ]),
      T('Tropfi auf großer Reise',
        'Tropfi liegt faul in einer Lacke und lässt sich von der Sonne wärmen. Plötzlich fühlt er sich ganz leicht. Die Wärme verwandelt ihn in Wasserdampf, und er schwebt hinauf in den Himmel.\n\nHoch oben ist es kalt. Tropfi wird wieder zu einem winzigen Tröpfchen und trifft viele andere. Gemeinsam bilden sie eine dicke Wolke. Der Wind trägt sie über die Berge.\n\nIn der Wolke wird es immer enger. Die Tröpfchen werden größer und schwerer. Da fällt Tropfi als Regentropfen auf eine Bergwiese. Er sickert in den Boden und kommt weiter unten in einer Quelle wieder heraus.\n\nVon dort springt er in einen Bach, der in einen Fluss mündet. Der Fluss trägt ihn bis ins Meer. Tropfi lacht. „Hier scheint die Sonne auch“, denkt er. „Bestimmt geht meine Reise bald wieder von vorne los!“', [
        SO('Bring Tropfis Reise in die richtige Reihenfolge.', ['Tropfi verdunstet in der Lacke.', 'Er wird Teil einer Wolke.', 'Er fällt als Regen auf eine Wiese.', 'Er fließt mit dem Fluss ins Meer.']),
        W('Was macht die Sonne mit Tropfi?', ['Sie verwandelt ihn in Wasserdampf.', 'Sie friert ihn zu Eis ein.', 'Sie färbt ihn bunt.']),
        W('Warum fällt Tropfi aus der Wolke?', ['Die Tröpfchen werden groß und schwer.', 'Der Wind hört plötzlich auf.', 'Die Wolke wird zu warm.']),
        S('Tropfis Reise kann immer wieder von vorne beginnen.', true),
      ]),
      T('Fokki und die Schatzkarte',
        'Auf dem Dachboden findet Fokki eine alte Karte. Darauf steht: „Vom großen Stein geh 20 Schritte nach Norden. Dann geh 10 Schritte nach Osten. Wo drei Birken stehen, grab!“\n\n„Ein Schatz!“, ruft Ziffi begeistert. Doch wo ist Norden? Fokki holt seinen Kompass. Die Nadel zeigt immer nach Norden. „Wenn ich nach Norden schaue, ist Osten rechts“, erklärt er.\n\nAm großen Stein zählt Ziffi laut mit. Nach 20 Schritten nach Norden biegen sie nach rechts ab. Nach 10 weiteren Schritten stehen sie tatsächlich vor drei Birken.\n\nSie graben und graben. Endlich stößt die Schaufel auf etwas Hartes: eine rostige Blechdose. Darin liegen ein paar Murmeln, ein Brief und ein Foto. Im Brief steht: „Diese Dose haben Moosi und Zweigi vor vielen Jahren vergraben. Wer sie findet, soll einen neuen Schatz hineinlegen.“\n\nFokki legt seine schönste Feder hinein. Ziffi zeichnet eine neue Karte.', [
        W('Wohin zeigt die Kompassnadel?', ['immer nach Norden', 'immer nach Süden', 'immer zum Schatz']),
        W('Wo ist Osten, wenn man nach Norden schaut?', ['rechts', 'links', 'hinten']),
        EZ('Wie viele Schritte gehen sie nach Osten?', '10'),
        W('Was ist in der Dose?', ['Murmeln, ein Brief und ein Foto', 'Goldmünzen und Edelsteine', 'Kekse und eine schöne Feder']),
        W('Was legt Fokki in die Dose?', ['seine schönste Feder', 'eine neue Karte', 'ein paar Murmeln']),
      ]),
    ],
  });

  dazu(K3, 'l3-sachtexte', {
    id: 'l3-sachtexte-neu', titel: 'Berufe, Technik, Österreich',
    aufgaben: [
      T('Beruf: Tierärztin',
        'Frau Dr. Wagner ist Tierärztin in einem Dorf in Oberösterreich. Ihr Arbeitstag ist sehr abwechslungsreich.\n\nAm Vormittag kommen Menschen mit ihren Haustieren in die Praxis. Ein Hund hat sich die Pfote verletzt, eine Katze braucht eine Impfung, und ein Meerschweinchen frisst nicht mehr. Frau Dr. Wagner untersucht die Tiere genau. Sie hört das Herz ab, tastet den Bauch ab und schaut in Ohren und Maul. Manchmal macht sie auch ein Röntgenbild.\n\nAm Nachmittag fährt sie mit dem Auto zu den Bauernhöfen. Kühe, Pferde und Schweine kann man ja nicht so leicht in die Praxis bringen. Einmal hat sie mitten in der Nacht einem Kälbchen auf die Welt geholfen.\n\nUm Tierärztin zu werden, muss man nach der Matura Veterinärmedizin studieren. In Österreich geht das an der Veterinärmedizinischen Universität in Wien. Man braucht viel Wissen, ruhige Hände und Liebe zu Tieren.', [
        W('Wohin fährt die Tierärztin am Nachmittag?', ['zu den Bauernhöfen', 'in den Tiergarten', 'in die große Stadt']),
        W('Warum fährt sie zu den Bauernhöfen?', ['Große Tiere kann man schwer in die Praxis bringen.', 'In ihrer Praxis ist am Nachmittag kein Platz.', 'Die Bauern haben keine Zeit für den Weg.']),
        W('Was hat sie einmal in der Nacht gemacht?', ['einem Kälbchen auf die Welt geholfen', 'einen kranken Hund geimpft', 'ein Meerschweinchen operiert']),
        W('Wo kann man in Österreich Tiermedizin studieren?', ['in Wien', 'in Graz', 'in Salzburg']),
      ]),
      T('Vom Laufrad zum Fahrrad',
        'Das erste Fahrrad hatte keine Pedale. Im Jahr 1817 erfand Karl Drais in Deutschland die Laufmaschine. Sie war fast ganz aus Holz. Man saß darauf und stieß sich mit den Füßen vom Boden ab, ähnlich wie bei einem Laufrad für kleine Kinder.\n\nEtwa 50 Jahre später bekamen die Räder Pedale. Sie waren direkt am Vorderrad befestigt. Je größer das Vorderrad war, desto schneller konnte man fahren. So entstand das Hochrad. Sein Vorderrad war manchmal mehr als einen Meter hoch. Das Fahren war aber gefährlich, denn bei einem Sturz fiel man tief.\n\nUm 1885 entstand das Fahrrad, wie wir es heute kennen. Beide Räder waren gleich groß, und eine Kette übertrug die Kraft der Pedale auf das Hinterrad. Später kamen Luftreifen, bessere Bremsen und Gangschaltungen dazu.\n\nHeute ist das Fahrrad eines der beliebtesten Verkehrsmittel der Welt. Es ist leise, braucht keinen Treibstoff und hält fit.', [
        EZ('In welchem Jahr erfand Karl Drais die Laufmaschine?', '1817'),
        W('Wie bewegte man die Laufmaschine vorwärts?', ['Man stieß sich mit den Füßen ab.', 'Man trat kräftig in die Pedale.', 'Ein kleiner Motor trieb sie an.']),
        W('Warum war das Hochrad gefährlich?', ['Bei einem Sturz fiel man tief.', 'Es hatte gar keine Bremsen.', 'Es fuhr nur bergab.']),
        W('Was überträgt beim heutigen Fahrrad die Kraft auf das Hinterrad?', ['die Kette', 'das Vorderrad', 'die Klingel']),
        S('Das Fahrrad braucht Treibstoff.', false),
      ]),
      T('Das weiße Gold',
        'Salz ist für uns heute ganz normal. Früher war es aber so wertvoll, dass man es „weißes Gold“ nannte. Ohne Kühlschrank konnte man Fleisch und Fisch nur haltbar machen, indem man sie einsalzte.\n\nIn den österreichischen Bergen gibt es viel Salz. Es ist vor vielen Millionen Jahren entstanden, als hier noch ein Meer war. Das Wasser verdunstete, und das Salz blieb zurück. Später wurde es von Gestein bedeckt.\n\nSchon vor etwa 7000 Jahren holten Menschen in Hallstatt Salz aus dem Berg. Das Salzbergwerk dort gehört zu den ältesten der Welt. Auch die Stadt Salzburg hat ihren Namen vom Salz. Es wurde früher mit Schiffen auf der Salzach transportiert.\n\nHeute löst man das Salz im Berg mit Wasser auf. Die salzige Flüssigkeit heißt Sole. Sie fließt durch lange Rohre zu einer Fabrik. Dort wird das Wasser verdampft, und das reine Salz bleibt übrig.', [
        W('Warum nannte man Salz früher „weißes Gold“?', ['Es war sehr wertvoll.', 'Es glänzte wie Gold.', 'Man fand es neben Gold.']),
        W('Wozu brauchte man früher viel Salz?', ['um Fleisch haltbar zu machen', 'um Häuser zu bauen', 'um Feuer zu machen']),
        E('Wie heißt die salzige Flüssigkeit aus dem Berg?', 'Sole'),
        W('Woher hat die Stadt Salzburg ihren Namen?', ['vom Salz', 'von einer Burg aus Salz', 'von einem König Salz']),
        S('Das Salz in den Bergen stammt von einem uralten Meer.', true),
      ]),
    ],
  });

  dazu(K3, 'l3-fabeln', {
    id: 'l3-fabeln-neu', titel: 'Neue Fabeln',
    aufgaben: [
      T('Die Elster und die Krähe',
        'Eine Elster und eine Krähe wohnten im selben Baum. Den ganzen Herbst über flog die Elster durch das Dorf und sammelte alles, was glänzte: Knöpfe, Ringe, Glasscherben und silbernes Papier. Stolz zeigte sie ihre Schätze her. „Sieh nur, wie das funkelt!“, rief sie.\n\nDie Krähe sammelte Nüsse und Samen und versteckte sie in Ritzen und unter Moos. „Wie langweilig“, spottete die Elster. „Deine Schätze sind braun und grau.“\n\nDann kam der Winter. Schnee bedeckte die Felder, und es gab nichts mehr zu fressen. Die Elster saß hungrig auf ihren glitzernden Knöpfen. Doch die kann man nicht essen.\n\nDie Krähe holte ihre Vorräte aus den Verstecken. Als sie die hungrige Nachbarin sah, gab sie ihr einige Nüsse ab. Beschämt nahm die Elster sie an.\n\nLehre: Es ist nicht alles Gold, was glänzt.', [
        W('Was sammelte die Elster?', ['glänzende Dinge', 'Nüsse und Samen', 'Moos und Zweige']),
        W('Warum spottete die Elster über die Krähe?', ['Ihre Schätze waren braun und grau.', 'Die Krähe konnte nicht fliegen.', 'Die Krähe hatte kein Nest.']),
        W('Warum hungerte die Elster im Winter?', ['Knöpfe kann man nicht essen.', 'Die Krähe stahl ihre Nüsse.', 'Sie war zu faul zum Fliegen.']),
        W('Welcher Satz passt zur Lehre?', ['Was nützlich ist, ist mehr wert als Glitzer.', 'Elstern sind klüger als alle Krähen.', 'Im Winter fällt immer sehr viel Schnee.']),
      ]),
      T('Der Biber und der Fischotter',
        'Ein Biber baute an einem Bach seinen Damm. Er schleppte Äste heran, verschmierte sie mit Schlamm und arbeitete von früh bis spät. Ein Fischotter schwamm vorbei und lachte. „Warum plagst du dich so? Komm lieber spielen!“ Der Biber schüttelte den Kopf. „Wenn das Hochwasser kommt, brauche ich ein festes Zuhause.“\n\nDer Otter rutschte lieber die Uferböschung hinunter und tauchte nach Fischen. Seine Höhle grub er schnell und flach ins Ufer.\n\nIm Frühling schmolz in den Bergen der Schnee. Der Bach schwoll an und wurde reißend. Das Wasser spülte die Höhle des Otters fort. Nass und frierend klopfte er bei der Biberburg an. „Darf ich hereinkommen?“\n\nDer Biber ließ ihn ein. „Spielen ist schön“, sagte er, „aber wer vorsorgt, muss sich vor dem Hochwasser nicht fürchten.“ Seitdem hilft der Otter jeden Herbst beim Bauen.\n\nLehre: Wer rechtzeitig vorsorgt, ist in der Not gut geschützt.', [
        W('Warum arbeitet der Biber so fleißig?', ['Er will für das Hochwasser vorsorgen.', 'Er will den Otter ärgern.', 'Er sucht nach Fischen.']),
        W('Was passiert im Frühling?', ['Der Bach wird reißend.', 'Der Bach trocknet aus.', 'Der Bach friert zu.']),
        W('Was geschieht mit der Höhle des Otters?', ['Das Wasser spült sie fort.', 'Der Biber zerstört sie.', 'Ein Fuchs zieht dort ein.']),
        W('Welche Lehre hat die Fabel?', ['Wer vorsorgt, ist in der Not geschützt.', 'Spielen ist immer verboten.', 'Otter sind sehr faule Tiere.']),
      ]),
    ],
  });

  dazu(K3, 'l3-plaene', {
    id: 'l3-plaene-neu', titel: 'Steckbrief, Anleitung, Einladung',
    aufgaben: [
      T('Steckbrief: Feuersalamander',
        'Name: Feuersalamander\n\nTiergruppe: Lurche (Amphibien)\n\nGröße: 15 bis 20 Zentimeter\n\nAussehen: glänzend schwarze Haut mit leuchtend gelben Flecken\n\nLebensraum: feuchte Laubwälder mit Bächen, oft im Bergland\n\nNahrung: Würmer, Schnecken, Spinnen und Insekten\n\nUnterwegs: vor allem in der Nacht und bei Regen\n\nNachwuchs: Das Weibchen setzt im Frühling kleine Larven in klare Bäche. Sie atmen zuerst mit Kiemen.\n\nBesonderheit: Seine Haut enthält ein Gift, das Feinde abschreckt. Die gelbe Farbe ist eine Warnung.\n\nSchutz: Der Feuersalamander steht in Österreich unter Naturschutz. Man darf ihn nicht fangen.\n\nTipp: Wer einen Salamander berührt hat, soll sich die Hände waschen und sich nicht die Augen reiben.', [
        W('Zu welcher Tiergruppe gehört der Feuersalamander?', ['zu den Lurchen', 'zu den Kriechtieren', 'zu den Säugetieren']),
        W('Wann ist der Feuersalamander vor allem unterwegs?', ['nachts und bei Regen', 'zu Mittag in der Sonne', 'nur im Winter']),
        W('Was bedeutet die gelbe Farbe?', ['Sie warnt Feinde.', 'Sie lockt Futter an.', 'Sie wärmt das Tier.']),
        S('Man darf Feuersalamander in Österreich fangen.', false),
      ]),
      T('Anleitung: Kresse säen',
        'Kresse auf der Fensterbank\n\nDu brauchst: eine flache Schale, Watte oder Küchenpapier, Kressesamen, Wasser, einen hellen Platz\n\n1. Lege den Boden der Schale mit Watte oder mehreren Lagen Küchenpapier aus.\n\n2. Gieße so viel Wasser darauf, dass die Watte gut feucht ist. Es soll aber kein Wasser in der Schale stehen.\n\n3. Streue die Samen gleichmäßig darauf. Sie dürfen nicht übereinanderliegen.\n\n4. Stelle die Schale an einen hellen Platz, zum Beispiel auf die Fensterbank.\n\n5. Kontrolliere jeden Tag, ob die Watte noch feucht ist. Sprühe bei Bedarf etwas Wasser darauf.\n\nSchon nach ein bis zwei Tagen siehst du kleine Keime. Nach etwa einer Woche ist die Kresse fünf bis acht Zentimeter hoch. Dann kannst du sie mit einer Schere abschneiden. Sie schmeckt würzig auf einem Butterbrot.', [
        W('Was legst du zuerst in die Schale?', ['Watte oder Küchenpapier', 'die Kressesamen', 'Erde aus dem Garten']),
        S('In der Schale soll viel Wasser stehen.', false),
        W('Wo soll die Schale stehen?', ['an einem hellen Platz', 'im dunklen Keller', 'im Kühlschrank']),
        W('Wann kannst du die Kresse ernten?', ['nach etwa einer Woche', 'schon nach einem Tag', 'nach einem Monat']),
      ]),
      T('Einladung zum Lesefest',
        'Einladung zum Lesefest der 3a und 3b\n\nWann? Freitag, 14. März, von 16 bis 18 Uhr\n\nWo? Im Turnsaal der Volksschule\n\nWas erwartet euch?\n\n16:00 Uhr: Begrüßung durch die Direktorin\n\n16:15 Uhr: Die 3a spielt das Theaterstück „Der Drache, der kein Feuer spucken konnte“\n\n16:45 Uhr: Lesestationen in den Klassen: Gruselgeschichten, Witze und Rätsel\n\n17:30 Uhr: Bücherflohmarkt und Buffet\n\nBitte mitbringen: ein altes Buch für den Flohmarkt und eine Taschenlampe für die Gruselstation!\n\nDer Eintritt ist frei. Spenden für die Schulbibliothek sind willkommen. Für kleine Geschwister gibt es eine Malecke mit Buntstiften.\n\nWir freuen uns auf euch!\n\nDie Kinder der 3a und 3b', [
        W('Wo findet das Lesefest statt?', ['im Turnsaal', 'in der Bibliothek', 'im Park']),
        W('Was passiert um 16:15 Uhr?', ['Die 3a spielt Theater.', 'Der Flohmarkt beginnt.', 'Die Direktorin begrüßt alle.']),
        W('Wozu braucht man eine Taschenlampe?', ['für die Gruselstation', 'für den Heimweg', 'für das Theaterstück']),
        EZ('Wie viele Stunden dauert das Lesefest?', '2'),
        S('Man muss für das Fest Eintritt zahlen.', false),
      ]),
    ],
  });

  dazu(K3, 'l3-ueberschrift', {
    id: 'l3-ueberschrift-schlagzeilen', titel: 'Schlagzeilen zuordnen',
    aufgaben: [
      SCHLAG('„In der Nacht auf Montag fiel in Tirol bis zu einem halben Meter Neuschnee. Die Skigebiete freuen sich.“', ['Viel Neuschnee in Tirol', 'Hitzewelle in Tirol', 'Skigebiete bleiben geschlossen']),
      SCHLAG('„Ein Hund hat bei Graz einen verletzten Wanderer gefunden und so lange gebellt, bis Hilfe kam.“', ['Hund rettet Wanderer', 'Wanderer rettet Hund', 'Hund in Graz verschwunden']),
      SCHLAG('„Die Kinder einer Volksschule in Wels haben an einem Tag 200 Kilogramm Müll aus dem Wald geholt.“', ['Kinder räumen den Wald auf', 'Neuer Wald für Wels', 'Müllabfuhr streikt in Wels']),
      SCHLAG('„Im Tiergarten ist ein Elefantenbaby auf die Welt gekommen. Es wiegt schon 100 Kilogramm.“', ['Elefantenbaby im Tiergarten geboren', 'Elefant aus dem Tiergarten entlaufen', 'Tiergarten bekommt neue Giraffen']),
      SCHLAG('„Wegen eines Rohrbruchs hatten 300 Haushalte in Villach einen Tag lang kein Wasser.“', ['Kein Wasser nach Rohrbruch', 'Hochwasser in Villach', 'Neues Hallenbad eröffnet']),
      SCHLAG('„Beim Mathematik-Wettbewerb gewann eine Schülerin aus Eisenstadt den ersten Platz.“', ['Schülerin gewinnt Rechenwettbewerb', 'Schule in Eisenstadt geschlossen', 'Lehrerin gewinnt Wettlauf']),
      PA('Welche Schlagzeile passt zu welcher Meldung? Verbinde.', [['Die Feuerwehr hat eine Katze vom Kirchturm geholt.', 'Katze in luftiger Höhe gerettet'], ['Seit drei Wochen hat es nicht geregnet.', 'Große Trockenheit im Land'], ['Die neue Bücherei hat schon 1000 Bücher verliehen.', 'Bücherei ist ein großer Erfolg']]),
      PA('Welche Schlagzeile passt zu welcher Meldung? Verbinde.', [['Ein Sturm hat viele Bäume umgeworfen.', 'Sturm wütet im Wald'], ['Der Bürgermeister eröffnet einen neuen Spielplatz.', 'Neuer Spielplatz für Kinder'], ['Ein Bub hat eine Geldtasche gefunden und abgegeben.', 'Ehrlicher Finder gibt Geld zurück']]),
      PA('Welche Schlagzeile passt zu welcher Meldung? Verbinde.', [['Die Schulmannschaft hat das Fußballturnier gewonnen.', 'Turniersieg für unsere Schule'], ['Im Teich wurden seltene Frösche entdeckt.', 'Seltener Fund im Teich'], ['Der Zug nach Linz hatte zwei Stunden Verspätung.', 'Lange Wartezeit am Bahnhof']]),
    ],
  });

  dazu(K3, 'l3-wortbedeutung', {
    id: 'l3-wortbedeutung-synonyme', titel: 'Wörter mit gleicher Bedeutung',
    aufgaben: [
      SYN('„Der Hund rannte über die Wiese.“', 'rannte', ['lief', 'schlief', 'fraß']),
      SYN('„Das Mädchen war sehr froh über das Geschenk.“', 'froh', ['glücklich', 'traurig', 'müde']),
      SYN('„Der Weg zur Hütte war ziemlich schmal.“', 'schmal', ['eng', 'breit', 'lang']),
      SYN('„Wir beginnen jetzt mit dem Spiel.“', 'beginnen', ['starten', 'beenden', 'verlieren']),
      SYN('„Die Prüfung war schwer.“', 'schwer', ['schwierig', 'leicht', 'lustig']),
      SYN('„Im Zimmer war es ganz still.“', 'still', ['leise', 'laut', 'hell']),
      SYN('„Ali schaute aus dem Fenster.“', 'schaute', ['blickte', 'sprang', 'rief']),
      SYN('„Die Torte für das Fest ist riesig.“', 'riesig', ['sehr groß', 'sehr süß', 'sehr klein']),
      SYN('„Mama kauft im Geschäft ein.“', 'Geschäft', ['Laden', 'Garten', 'Bahnhof']),
      SYN('„Das Wasser im Bergsee ist eiskalt.“', 'eiskalt', ['sehr kalt', 'sehr warm', 'sehr tief']),
      SYN('„Nach dem Regen ist die Wiese nass.“', 'nass', ['feucht', 'trocken', 'sauber']),
      SYN('„Er antwortete sofort.“', 'sofort', ['gleich', 'später', 'nie']),
      SYN('„Der Fuchs ist ein schlaues Tier.“', 'schlaues', ['kluges', 'langsames', 'dummes']),
    ],
  });

  K3.push({
    id: 'l3-raetsel', titel: 'Leserätsel', symbol: '🧩', bereich: 'Lesen',
    uebungen: [
      {
        id: 'l3-raetsel-wer', titel: 'Wer oder was bin ich?',
        aufgaben: [
          W('Ich habe Zeiger, aber keine Finger. Was bin ich?', ['eine Uhr', 'ein Kalender', 'ein Kompass', 'ein Lineal']),
          W('Ich werde nass, während ich dich trockne. Was bin ich?', ['ein Handtuch', 'ein Regenschirm', 'eine Badewanne', 'ein Föhn']),
          W('Je mehr man von mir wegnimmt, desto größer werde ich. Was bin ich?', ['ein Loch', 'ein Berg', 'ein Kuchen', 'ein Ballon']),
          W('Ich habe einen Hals, aber keinen Kopf. Oft trage ich einen Korken. Was bin ich?', ['eine Flasche', 'eine Giraffe', 'ein Pullover', 'eine Gitarre']),
          W('Ich arbeite im Wald. Ich pflanze junge Bäume und achte darauf, dass der Wald gesund bleibt. Wer bin ich?', ['die Försterin', 'die Gärtnerin', 'die Bäuerin', 'die Jägerin']),
          W('Ich bin der höchste Berg Österreichs. Wer bin ich?', ['der Großglockner', 'der Dachstein', 'der Schneeberg', 'der Ötscher']),
          W('Ich bin ein Fluss. Ich fließe durch Linz und Wien und münde ins Schwarze Meer. Wer bin ich?', ['die Donau', 'die Mur', 'der Inn', 'die Salzach']),
          W('Ich bin eine Stadt in Österreich. Bei mir steht ein Haus mit dem Goldenen Dachl. Wer bin ich?', ['Innsbruck', 'Salzburg', 'Graz', 'Linz']),
          W('Ich schlafe am Tag mit dem Kopf nach unten. In der Nacht finde ich meine Beute mit den Ohren. Wer bin ich?', ['die Fledermaus', 'die Eule', 'der Igel', 'die Maus']),
          W('Ich habe vier Beine, aber ich kann nicht gehen. Man sitzt auf mir. Was bin ich?', ['ein Sessel', 'ein Pferd', 'ein Hund', 'ein Kasten']),
          W('Man kann mich brechen, ohne mich anzufassen. Was bin ich?', ['ein Versprechen', 'ein Glas', 'ein Ast', 'ein Teller']),
          W('Ich bin ein Lernmon. Ich erscheine nur, wenn Regen und Sonne zusammenkommen. Wer bin ich?', ['Bogi', 'Tropfi', 'Zappel', 'Sternli']),
          W('Ich bin ein Lernmon. Wenn ich fröhlich bin, leuchte ich. Im Dunkeln fürchte ich mich manchmal. Wer bin ich?', ['Funzel', 'Sternli', 'Glutti', 'Bogi']),
        ],
      },
      {
        id: 'l3-raetsel-anweisung', titel: 'Lies genau und tu es',
        aufgaben: [
          E('Nimm das Wort „Rose“. Tausche das R gegen ein H. Schreib das neue Wort.', 'Hose'),
          E('Tausche in „Kanne“ das K gegen ein T. Welcher Baum entsteht?', 'Tanne'),
          E('Nimm das Wort „Sonnenschein“ und streiche „Sonnen“. Was bleibt übrig?', 'Schein'),
          E('Setze „Haus“ und „Tür“ zu einem Wort zusammen.', 'Haustür'),
          E('Welches Wort liest man vorwärts und rückwärts gleich: Rentner, Lehrer oder Bäcker?', 'Rentner'),
          EZ('Wie oft kommt der Buchstabe E oder e im Wort „Erdbeere“ vor?', '4'),
          EZ('Wie viele Silben hat das Wort „Schokolade“?', '4'),
          E('Welcher Monat liegt zwischen Mai und Juli?', 'Juni'),
          E('Welcher Wochentag kommt zwei Tage nach dem Montag?', 'Mittwoch'),
          E('Ordne die Buchstaben zu einem Tier: U – H – N – D', 'Hund'),
          E('Ordne die Buchstaben zu einem Obst: F – P – E – L – A', 'Apfel'),
          E('Welches Nomen steckt hinten im Wort „Apfelbaum“?', 'Baum'),
          MK('Tippe alle Wörter an, die eine Farbe nennen.', 'Die rote Rose und das grüne Gras stehen neben dem blauen Haus.', ['rote', 'grüne', 'blauen']),
          MK('Tippe alle Tiere an.', 'Am Bach sitzen ein Frosch, eine Ente und ein Bub mit seinem Hund.', ['Frosch', 'Ente', 'Hund']),
        ],
      },
    ],
  });

  K3.push({
    id: 'l3-saetze', titel: 'Sätze verstehen', symbol: '🔗', bereich: 'Lesen',
    uebungen: [
      {
        id: 'l3-saetze-verbinden', titel: 'Satzanfang und Satzende',
        aufgaben: [
          PA('Verbinde Satzanfang und Satzende.', [['Ich nehme einen Schirm mit,', 'weil es regnet.'], ['Ich ziehe eine Haube an,', 'weil es kalt ist.'], ['Ich trinke ein Glas Wasser,', 'weil ich Durst habe.'], ['Ich gehe früh ins Bett,', 'weil ich müde bin.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Wenn der Wecker läutet,', 'stehe ich auf.'], ['Wenn die Ampel rot ist,', 'bleibe ich stehen.'], ['Wenn das Telefon klingelt,', 'hebe ich ab.'], ['Wenn es dunkel wird,', 'schalte ich das Licht ein.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Der Förster pflanzt', 'junge Bäume.'], ['Die Tischlerin baut', 'einen Kasten.'], ['Der Maler streicht', 'die Wände.'], ['Die Pilotin fliegt', 'ein Flugzeug.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Die Fledermaus jagt', 'in der Nacht.'], ['Der Igel hält', 'Winterschlaf.'], ['Das Eichhörnchen vergräbt', 'Nüsse.'], ['Der Biber baut', 'einen Damm.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Obwohl es regnet,', 'gehen wir spazieren.'], ['Weil ich krank bin,', 'bleibe ich zu Hause.'], ['Als ich klein war,', 'hatte ich einen Teddy.'], ['Bevor ich esse,', 'wasche ich mir die Hände.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Brutzel wärmt die Vögel,', 'weil sie frieren.'], ['Plitsch räumt den Bach auf,', 'weil er voller Müll ist.'], ['Ziffi zählt die Sterne,', 'weil er Zahlen liebt.'], ['Funzel leuchtet hell,', 'weil er fröhlich ist.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Im Frühling', 'blühen die Krokusse.'], ['Im Sommer', 'reifen die Marillen.'], ['Im Herbst', 'färbt sich das Laub.'], ['Im Winter', 'frieren die Teiche zu.']]),
          PA('Verbinde Satzanfang und Satzende.', [['Zuerst wasche ich die Erdbeeren,', 'dann schneide ich sie.'], ['Zuerst ziehe ich die Socken an,', 'dann die Schuhe.'], ['Zuerst klopfe ich an,', 'dann öffne ich die Tür.'], ['Zuerst lese ich die Frage,', 'dann antworte ich.']]),
        ],
      },
      {
        id: 'l3-saetze-unsinn', titel: 'Was passt nicht?',
        aufgaben: [
          UNSINN('Der Igel rollt sich bei Gefahr zusammen und zeigt seine weichen Stacheln.', 'weichen', 'Igelstacheln sind spitz und hart.'),
          UNSINN('Weil es so heiß war, zogen wir unsere Winterjacken an.', 'Winterjacken', 'Bei Hitze zieht man leichte Kleidung an.'),
          UNSINN('Die Fledermaus schläft am Tag und jagt in der Nacht nach Bananen.', 'Bananen', 'Unsere Fledermäuse jagen Insekten.'),
          UNSINN('Nach dem Gewitter leuchtete ein bunter Regenbogen im Keller.', 'Keller', 'Einen Regenbogen sieht man am Himmel.'),
          UNSINN('Der Bäcker steht früh auf, damit die Semmeln am Abend frisch sind.', 'Abend', 'Er steht früh auf, damit die Semmeln am Morgen frisch sind.'),
          UNSINN('Mit dem Thermometer misst man, wie schwer etwas ist.', 'schwer', 'Mit dem Thermometer misst man, wie warm etwas ist.'),
          UNSINN('Der Pinguin fliegt mit seinen Flügeln hoch über das Eis.', 'fliegt', 'Pinguine können nicht fliegen, aber sehr gut schwimmen.'),
          UNSINN('Im Winter halten die Murmeltiere einen langen Sommerschlaf.', 'Sommerschlaf', 'Murmeltiere halten Winterschlaf.'),
          UNSINN('Die Donau fließt durch Wien und mündet in die Nordsee.', 'Nordsee', 'Die Donau mündet ins Schwarze Meer.'),
          UNSINN('Damit die Pflanzen wachsen, gießt Knospi sie jeden Tag mit Limonade.', 'Limonade', 'Pflanzen gießt man mit Wasser.'),
          UNSINN('Tropfi ist ein Feuer-Lernmon und liebt das Wasser.', 'Feuer-Lernmon', 'Tropfi ist ein Wasser-Lernmon.'),
          UNSINN('Im Herbst ernten wir Äpfel, Birnen und Schneeglöckchen.', 'Schneeglöckchen', 'Schneeglöckchen sind Blumen, die man nicht erntet. Sie blühen am Ende des Winters.'),
        ],
      },
    ],
  });

  // ---------- Klasse 4 ----------
  const SPRW = (spruch, optionen) => W('„' + spruch + '“ Was bedeutet dieses Sprichwort?', optionen);
  const REDE = (satz, optionen) => W(satz + ' Was bedeutet das?', optionen);
  const MEINUNG = (satz, wort) => MK('Welches Wort zeigt eine Meinung? Tippe es an.', satz, [wort], 'Ob etwas schön, langweilig oder großartig ist, kann jeder anders sehen. Das ist eine Meinung.');
  const ABC = elemente => SO('Ordne die Wörter nach dem ABC.', elemente);

  dazu(K4, 'l4-geschichten', {
    id: 'l4-geschichten-neu', titel: 'Neue Geschichten',
    aufgaben: [
      T('Der Umzug',
        'Als Mama beim Abendessen sagt, dass die Familie im Sommer von Salzburg nach Wien zieht, legt Mira die Gabel weg. „Und meine Freundinnen? Und mein Fußballverein?“ Niemand antwortet. Den restlichen Abend redet Mira kein Wort mehr.\n\nIn den nächsten Wochen packt die Familie Kisten. Mira klebt auf jede ihrer Kisten einen Zettel mit einem traurigen Gesicht. Beim Abschiedsfest schenken ihr die Freundinnen ein Freundschaftsbuch, in das alle etwas geschrieben haben. Mira muss weinen, aber sie verspricht, jeden Sonntag anzurufen.\n\nDie neue Wohnung liegt im vierten Stock. Vom Fenster aus sieht man einen Park mit einem Fußballplatz. Am ersten Tag in der neuen Schule fühlt sich Mira fremd. Alle kennen sich schon, nur sie kennt niemanden.\n\nIn der Pause steht sie allein am Rand des Schulhofs. Da rollt ein Ball vor ihre Füße. Ohne nachzudenken, stoppt sie ihn mit der Sohle und spielt ihn mit einem genauen Pass zurück. „Wow!“, ruft ein Mädchen mit roter Kappe. „Spielst du im Verein? Wir trainieren jeden Dienstag im Park!“\n\nAm Sonntag ruft Mira wie versprochen in Salzburg an. Sie hat viel zu erzählen. Und von ihrer letzten Umzugskiste zieht sie das traurige Gesicht ab.', [
        W('Wohin zieht Miras Familie?', ['von Salzburg nach Wien', 'von Wien nach Salzburg', 'von Graz nach Linz']),
        W('Was schenken ihr die Freundinnen zum Abschied?', ['ein Freundschaftsbuch', 'einen neuen Fußball', 'eine rote Kappe']),
        W('Wie fühlt sich Mira am ersten Schultag?', ['fremd und allein', 'fröhlich und stolz', 'müde und hungrig']),
        W('Wie findet Mira in der neuen Schule Anschluss?', ['Sie spielt einen genauen Pass.', 'Die Lehrerin stellt sie vor.', 'Sie verteilt kleine Geschenke.']),
        W('Was zeigt es, dass Mira das traurige Gesicht abzieht?', ['Mira ist nicht mehr traurig.', 'Mira will zurück nach Salzburg.', 'Die Kiste ist kaputt gegangen.']),
      ]),
      T('Brief aus der Skiwoche',
        'Kaprun, Mittwoch, 4. Februar\n\nLiebe Oma, lieber Opa!\n\nSeit Montag bin ich mit meiner Klasse auf Skikurs in Kaprun. Wir wohnen in einem großen Jugendgästehaus. Ich schlafe mit Leonie, Aylin und Marie in einem Zimmer. Am Abend reden wir oft noch lange, bis die Lehrerin klopft und „Licht aus!“ ruft.\n\nAm ersten Tag war ich in der Anfängergruppe. Ich bin ständig hingefallen und war ganz verzweifelt. Unser Skilehrer heißt Florian. Er hat gesagt: „Hinfallen gehört dazu. Wichtig ist nur, dass du wieder aufstehst.“ Am Dienstag bin ich schon mit dem Schlepplift gefahren, ohne herauszufallen. Heute habe ich meine erste rote Piste geschafft!\n\nDas Essen ist gut, nur die Spinatknödel mag ich nicht so. Am liebsten esse ich den Kaiserschmarren, den es zu Mittag auf der Hütte gibt.\n\nMorgen Abend gibt es ein Skirennen. Wer gewinnt, bekommt eine Medaille. Ich glaube nicht, dass ich gewinne, aber ich will auf jeden Fall ins Ziel kommen, ohne zu stürzen.\n\nAm Samstag bin ich wieder zu Hause. Dann erzähle ich euch alles ganz genau.\n\nViele Bussi\n\neure Johanna\n\nPS: Gebt meinem Hamster Krümel bitte nicht zu viele Sonnenblumenkerne!', [
        W('Wo findet der Skikurs statt?', ['in Kaprun', 'in Schladming', 'in Kitzbühel']),
        W('Was sagt der Skilehrer über das Hinfallen?', ['Es gehört einfach dazu.', 'Es ist streng verboten.', 'Es passiert nur Kindern.']),
        W('Was hat Johanna am Mittwoch geschafft?', ['ihre erste rote Piste', 'das große Skirennen', 'eine schwarze Piste']),
        W('Was ist Johannas Ziel beim Skirennen?', ['ohne Sturz ins Ziel kommen', 'unbedingt die Medaille gewinnen', 'schneller als Florian sein']),
        E('Welche Speise isst Johanna am liebsten?', ['Kaiserschmarren', 'Kaiserschmarrn']),
      ]),
    ],
  });

  dazu(K4, 'l4-sachtexte', {
    id: 'l4-sachtexte-neu', titel: 'Österreich und Technik',
    aufgaben: [
      T('Österreich und seine Bundesländer',
        'Österreich ist ein Bundesstaat. Das bedeutet, dass es aus mehreren Ländern besteht, den Bundesländern. Es sind neun: Wien, Niederösterreich, Oberösterreich, Burgenland, Steiermark, Kärnten, Salzburg, Tirol und Vorarlberg.\n\nJedes Bundesland hat eine Landeshauptstadt. Die Landeshauptstadt von Niederösterreich ist St. Pölten, die von Oberösterreich Linz. In der Steiermark ist es Graz, in Kärnten Klagenfurt und im Burgenland Eisenstadt. Das Bundesland Salzburg und seine Hauptstadt haben denselben Namen. Die Hauptstadt Tirols ist Innsbruck, die von Vorarlberg Bregenz. Wien ist etwas Besonderes: Es ist Bundesland und Stadt zugleich und außerdem die Hauptstadt von ganz Österreich.\n\nDas flächenmäßig größte Bundesland ist Niederösterreich, das kleinste ist Wien. In Wien leben aber die meisten Menschen, nämlich rund zwei Millionen.\n\nDie Bundesländer sind sehr verschieden. Im Westen, in Tirol und Vorarlberg, gibt es hohe Berge und viele Skigebiete. Im Salzkammergut, das zu Oberösterreich, Salzburg und der Steiermark gehört, liegen viele Seen, etwa der Wolfgangsee und der Attersee. Im Osten, im Burgenland, ist das Land flach. Dort liegt der Neusiedler See, ein großer Steppensee, der nirgends tiefer als etwa zwei Meter ist.\n\nJedes Bundesland hat einen eigenen Landtag und eine Landesregierung. An der Spitze steht die Landeshauptfrau oder der Landeshauptmann.', [
        EZ('Wie viele Bundesländer hat Österreich?', '9'),
        W('Was ist die Landeshauptstadt von Niederösterreich?', ['St. Pölten', 'Linz', 'Wien']),
        W('Warum ist Wien etwas Besonderes?', ['Es ist Bundesland und Stadt zugleich.', 'Es ist das größte Bundesland.', 'Es liegt ganz im Westen.']),
        W('Welches Bundesland ist flächenmäßig am größten?', ['Niederösterreich', 'Tirol', 'Steiermark']),
        S('Der Neusiedler See ist sehr tief.', false),
      ]),
      T('Strom aus Wasserkraft',
        'Wenn du das Licht einschaltest, denkst du wahrscheinlich nicht darüber nach, woher der Strom kommt. In Österreich wird ein großer Teil davon mit Wasserkraft erzeugt. Das liegt an den vielen Flüssen und den hohen Bergen.\n\nEs gibt zwei Arten von Wasserkraftwerken. Flusskraftwerke stehen direkt an großen Flüssen wie der Donau. Dort wird der Fluss gestaut. Das Wasser strömt durch große Turbinen und bringt sie zum Drehen. Speicherkraftwerke findet man in den Bergen. Hohe Staumauern halten das Wasser in Stauseen zurück. Bei Bedarf schießt das Wasser durch Rohre tief hinunter ins Tal und treibt dort die Turbinen an.\n\nIn beiden Fällen ist die Turbine mit einem Generator verbunden. Er verwandelt die Drehbewegung in elektrischen Strom. Über Hochspannungsleitungen gelangt der Strom in die Städte und Dörfer und schließlich in deine Steckdose.\n\nWasserkraft hat einen großen Vorteil: Sie verbraucht kein Öl, keine Kohle und kein Gas. Das Wasser fließt immer wieder nach, weil es regnet und schneit. Man nennt das eine erneuerbare Energie.\n\nAllerdings verändern Kraftwerke die Flüsse. Fische können oft nicht mehr flussaufwärts schwimmen. Deshalb baut man heute Fischtreppen. Über diese kleinen Stufen und Becken können die Fische das Kraftwerk umgehen.', [
        W('Warum gibt es in Österreich viel Wasserkraft?', ['wegen der vielen Flüsse und Berge', 'wegen der vielen großen Städte', 'wegen der langen Meeresküste']),
        W('Wo findet man Speicherkraftwerke?', ['in den Bergen', 'direkt an der Donau', 'unter großen Städten']),
        W('Was macht der Generator?', ['Er verwandelt Drehung in Strom.', 'Er staut das Wasser im See.', 'Er baut Treppen für Fische.']),
        W('Warum nennt man Wasserkraft erneuerbar?', ['Regen und Schnee füllen das Wasser immer nach.', 'Die Kraftwerke werden jedes Jahr erneuert.', 'Man braucht dafür sehr viel Kohle und Gas.']),
        E('Wie heißen die Stufen, über die Fische ein Kraftwerk umgehen?', ['Fischtreppen', 'Fischtreppe']),
      ]),
      T('Gutenberg und der Buchdruck',
        'Stell dir vor, du müsstest jedes Buch mit der Hand abschreiben. Genau so war es im Mittelalter. In Klöstern saßen Mönche oft monatelang an einer einzigen Bibel. Bücher waren deshalb sehr selten und teuer. Nur wenige Menschen konnten lesen.\n\nUm das Jahr 1450 hatte Johannes Gutenberg in Mainz eine geniale Idee. Er goss einzelne Buchstaben aus Metall. Diese beweglichen Lettern konnte man zu Wörtern und Zeilen zusammensetzen. War eine Seite fertig, wurde sie mit Druckfarbe bestrichen. Mit einer Presse drückte man Papier fest darauf. So konnte man dieselbe Seite viele Male hintereinander drucken. Danach nahm man die Lettern wieder auseinander und setzte daraus die nächste Seite.\n\nGutenbergs berühmtestes Werk ist eine Bibel. Er druckte etwa 180 Stück davon. Einige dieser Bibeln gibt es noch heute.\n\nDie Erfindung veränderte die Welt. Bücher wurden schneller hergestellt und billiger. Immer mehr Menschen lernten lesen. Wissen und Ideen verbreiteten sich viel rascher als vorher. Bald gab es in vielen Städten Europas Druckereien, auch in Wien.\n\nHeute werden Bücher mit modernen Maschinen gedruckt, und viele Menschen lesen auch am Bildschirm. Die Idee, Texte schnell zu vervielfältigen, geht aber auf Gutenberg zurück.', [
        W('Wie wurden Bücher vor Gutenberg hergestellt?', ['Man schrieb sie mit der Hand ab.', 'Man druckte sie mit Maschinen.', 'Man brachte sie aus Amerika.']),
        W('Was sind bewegliche Lettern?', ['einzelne Buchstaben aus Metall', 'ganze Seiten aus Holz', 'Briefe von Gutenberg']),
        EZ('Wie viele Bibeln druckte Gutenberg ungefähr?', '180'),
        W('Was war eine Folge der Erfindung?', ['Mehr Menschen lernten lesen.', 'Bücher wurden noch teurer.', 'Es gab weniger Bücher als vorher.']),
        SO('Bring die Arbeitsschritte in die richtige Reihenfolge.', ['Lettern zu einer Seite zusammensetzen', 'Druckfarbe auftragen', 'Papier mit der Presse aufdrücken', 'Lettern wieder auseinandernehmen']),
      ]),
    ],
  });

  dazu(K4, 'l4-sagen', {
    id: 'l4-sagen-neu', titel: 'Noch mehr Sagen',
    aufgaben: [
      T('Der liebe Augustin',
        'Im Jahr 1679 wütete in Wien die Pest. Tausende Menschen starben an der schrecklichen Krankheit. Die Stadt war voller Angst und Trauer.\n\nIn dieser schweren Zeit lebte in Wien ein Musikant namens Augustin. Mit seinem Dudelsack zog er von Gasthaus zu Gasthaus. Er sang lustige Lieder und brachte die Leute zum Lachen. Darum nannten sie ihn den „lieben Augustin“.\n\nEines Abends hatte Augustin wieder einmal viel zu viel Wein getrunken. Auf dem Heimweg stolperte er und schlief mitten auf der Straße ein. In der Nacht kamen die Pestknechte mit ihrem Karren vorbei. Sie hielten den schnarchenden Mann für tot. Kurzerhand luden sie ihn auf und warfen ihn in eine Grube, in der die Pesttoten lagen.\n\nAm nächsten Morgen wachte Augustin auf. Verwundert sah er sich um. Statt zu verzweifeln, griff er zu seinem Dudelsack und spielte, so laut er konnte. Leute, die vorbeikamen, hörten die Musik aus der Grube und zogen ihn heraus.\n\nDas Erstaunliche: Augustin wurde nicht krank. Viele meinten, der viele Wein habe ihn geschützt. Das Lied „O du lieber Augustin“ singen Kinder in Wien bis heute.\n\nIn der Wiener Innenstadt und im 7. Bezirk erinnern Figuren und ein Brunnen an den fröhlichen Musikanten.', [
        EZ('In welchem Jahr spielt die Sage?', '1679'),
        W('Warum nannten die Leute ihn den „lieben Augustin“?', ['Er brachte sie zum Lachen.', 'Er heilte die Kranken.', 'Er schenkte ihnen Wein.']),
        W('Warum landete Augustin in der Grube?', ['Man hielt ihn für tot.', 'Er wollte sich verstecken.', 'Er suchte seinen Dudelsack.']),
        W('Wie machte Augustin auf sich aufmerksam?', ['Er spielte Dudelsack.', 'Er schrie laut um Hilfe.', 'Er kletterte selbst hinaus.']),
        S('Augustin erkrankte an der Pest.', false),
      ]),
      T('Der Wassermann vom Erzberg',
        'Vor langer Zeit machten Bauern in der Gegend von Eisenerz in der Steiermark einen seltsamen Fang. Im Netz zappelte ein Wesen mit einem Gesicht wie ein Mensch, einem langen grünen Bart und Händen mit Schwimmhäuten. Es war ein Wassermann, der im Leopoldsteiner See wohnte. Er war nachts in ihr Netz geraten, als er ihre Fische stehlen wollte.\n\nDer Wassermann bettelte: „Lasst mich frei! Dann schenke ich euch einen Schatz. Ihr dürft wählen: Gold für ein Jahr, Silber für zehn Jahre oder Eisen für immer.“\n\nDie Bauern steckten die Köpfe zusammen. Gold klang verlockend. Doch ein alter, kluger Mann sagte: „Was nützt uns Gold, wenn es nach einem Jahr verbraucht ist? Unsere Kinder und Enkel sollen auch noch etwas davon haben.“ Nach langem Hin und Her entschieden sie sich für das Eisen.\n\nDer Wassermann nickte zufrieden. Er zeigte auf einen Berg in der Nähe und rief: „Dort findet ihr Eisen für alle Zeiten!“ Dann sprang er in den See und verschwand.\n\nSeitdem wird am Erzberg Eisenerz abgebaut. Die Sage hat einen wahren Kern: Der Berg ist tatsächlich voller Eisenerz, und schon seit vielen Jahrhunderten arbeiten dort Bergleute. Heute sieht er aus wie eine riesige Stufenpyramide, weil das Erz im Tagbau Stufe für Stufe abgetragen wird.', [
        W('Wo spielt die Sage?', ['in der Steiermark', 'in Tirol', 'in Kärnten']),
        W('Welche Schätze bot der Wassermann an?', ['Gold, Silber und Eisen', 'Gold, Diamanten und Salz', 'Silber, Kupfer und Eisen']),
        W('Warum wählten die Bauern das Eisen?', ['Es sollte für immer reichen.', 'Es glänzte am schönsten.', 'Gold war ihnen zu schwer.']),
        W('Was ist der wahre Kern der Sage?', ['Im Erzberg gibt es wirklich Eisenerz.', 'Es gibt wirklich Wassermänner.', 'Im See liegt wirklich Gold.']),
        W('Warum sieht der Erzberg wie eine Pyramide aus?', ['Das Erz wird stufenweise abgetragen.', 'Der Wassermann hat ihn so gebaut.', 'Er war früher ein großer Vulkan.']),
      ]),
    ],
  });

  dazu(K4, 'l4-monster', {
    id: 'l4-monster-neu', titel: 'Neue Lernmon-Abenteuer',
    aufgaben: [
      T('Glimmi im Spiegellabyrinth',
        'Auf dem Jahrmarkt im Lernmon-Tal gibt es eine neue Attraktion: ein Spiegellabyrinth. „Wer als Erster den Ausgang findet, bekommt eine Riesenbrezel!“, ruft der Mann an der Kasse. Das lassen sich die Lernmons nicht zweimal sagen.\n\nZappel saust sofort los und kracht prompt gegen einen Spiegel. Brutzel rennt im Kreis, bis ihm schwindlig wird. Überall sieht man Dutzende Zappels und Brutzels, und niemand weiß mehr, welcher der echte ist.\n\nGlimmi bleibt erst einmal stehen und denkt nach. Als Kristall-Lernmon kennt sie sich mit Licht aus. „Ein Spiegel wirft das Licht zurück“, überlegt sie. „Wo ich mich selbst sehe, ist eine Wand. Wo ich hindurchsehen kann, ist ein Gang.“\n\nSie streckt eine Hand aus und geht ganz langsam. Mit der rechten Hand berührt sie die Wand und lässt sie nicht mehr los. „Wenn ich immer an der rechten Wand bleibe, komme ich irgendwann hinaus“, erklärt sie Fokki, der ihr folgt.\n\nEs dauert zwar länger, aber nach einer Weile sehen sie einen Lichtstreifen. Der Ausgang! Draußen warten schon Zappel und Brutzel mit Beulen und hochroten Köpfen. Sie haben aufgegeben und sind durch den Eingang zurückgegangen.\n\nGlimmi teilt die Riesenbrezel in vier Stücke. „Langsam und überlegt ist manchmal schneller als schnell“, sagt sie und beißt hinein.', [
        W('Was bekommt, wer zuerst den Ausgang findet?', ['eine Riesenbrezel', 'eine Medaille', 'einen Teddybären']),
        W('Was passiert Zappel?', ['Er kracht gegen einen Spiegel.', 'Er findet sofort den Ausgang.', 'Er schläft im Labyrinth ein.']),
        W('Welchen Trick verwendet Glimmi?', ['Sie bleibt immer an der rechten Wand.', 'Sie zerbricht die Spiegel.', 'Sie folgt Zappels Spuren.']),
        W('Was meint Glimmi mit dem letzten Satz?', ['Nachdenken bringt oft schneller ans Ziel.', 'Wer langsam ist, verliert immer.', 'Brezeln isst man besser langsam.']),
        S('Zappel und Brutzel haben den Ausgang vor Glimmi gefunden.', false),
      ]),
      T('Sternli und die Sternschnuppen',
        'Jedes Jahr im August freut sich Sternli auf eine besondere Nacht. Dann ziehen besonders viele Sternschnuppen über den Himmel. Heuer will Sternli seinen Freunden das Schauspiel zeigen.\n\nMit Decken, Polstern und einer Thermoskanne Tee steigen die Lernmons auf eine Bergwiese. Weit weg von den Lichtern des Dorfes ist der Himmel ganz dunkel. „Hier sieht man am meisten“, erklärt Sternli. „In der Stadt überstrahlen die Lampen die Sterne.“\n\nTropfi gähnt. „Und wann kommen sie endlich?“ „Geduld“, sagt Sternli. „Eure Augen müssen sich erst an die Dunkelheit gewöhnen. Das dauert ungefähr zwanzig Minuten.“\n\nWährend sie warten, erklärt Sternli, was Sternschnuppen eigentlich sind. „Das sind gar keine Sterne. Es sind winzige Staubkörnchen aus dem Weltall, oft nicht größer als ein Sandkorn. Wenn sie mit großer Geschwindigkeit in die Lufthülle der Erde rasen, werden sie so heiß, dass sie aufleuchten und verglühen.“\n\nPlötzlich zischt ein heller Streifen über den Himmel. „Da! Ich habe mir etwas gewünscht!“, ruft Kokeli. Bald zählen sie eine Sternschnuppe nach der anderen. Ziffi führt natürlich eine Strichliste. Um Mitternacht hat er 37 Striche gemacht.\n\nAuf dem Heimweg fragt Tropfi: „Was hast du dir gewünscht, Kokeli?“ Kokeli lächelt geheimnisvoll. „Das darf man nicht verraten, sonst geht es nicht in Erfüllung.“', [
        W('In welchem Monat gibt es besonders viele Sternschnuppen?', ['im August', 'im Dezember', 'im April']),
        W('Warum gehen die Lernmons auf die Bergwiese?', ['Dort ist der Himmel ganz dunkel.', 'Dort sind die Sterne größer.', 'Dort ist es wärmer als im Dorf.']),
        W('Was sind Sternschnuppen?', ['winzige Staubkörnchen, die verglühen', 'kleine Sterne, die herunterfallen', 'Funken von einem großen Feuer']),
        EZ('Wie viele Sternschnuppen hat Ziffi bis Mitternacht gezählt?', '37'),
        S('Kokeli verrät ihren Wunsch.', false),
      ]),
    ],
  });

  dazu(K4, 'l4-hauptaussage', {
    id: 'l4-hauptaussage-absaetze', titel: 'Absätze verstehen',
    aufgaben: [
      T('Bäume in der Stadt',
        'In vielen Städten werden heute mehr Bäume gepflanzt als früher. Das hat gute Gründe.\n\nAn heißen Sommertagen heizen sich Straßen, Plätze und Hausmauern stark auf. In der Stadt ist es oft um mehrere Grad wärmer als auf dem Land. Bäume spenden Schatten. Außerdem verdunsten sie über ihre Blätter Wasser. Dadurch kühlen sie ihre Umgebung ab, ähnlich wie Schweiß unsere Haut kühlt.\n\nBäume verbessern auch die Luft. Ihre Blätter filtern Staub aus der Luft. Bei der Photosynthese nehmen sie Kohlenstoffdioxid auf und geben Sauerstoff ab.\n\nAuch für Tiere sind Stadtbäume wichtig. Vögel bauen in den Kronen ihre Nester, Eichhörnchen springen von Ast zu Ast, und in der Rinde leben viele Insekten. Ein einziger großer, alter Baum kann Hunderten Tierarten ein Zuhause bieten.\n\nNicht zuletzt tun Bäume uns Menschen gut. Wer im Grünen spazieren geht, fühlt sich danach oft ruhiger und entspannter. Kinder spielen gern unter Bäumen, und viele Menschen treffen sich im Schatten auf einer Parkbank.\n\nDas Leben eines Stadtbaums ist allerdings nicht leicht. Er hat wenig Platz für seine Wurzeln, bekommt oft zu wenig Wasser und muss Abgase aushalten. Deshalb brauchen junge Bäume in den ersten Jahren besonders viel Pflege. In manchen Städten können Familien eine Baumpatenschaft übernehmen und ihren Baum im Sommer gießen.', [
        W('Worum geht es im zweiten Absatz?', ['Bäume kühlen die Stadt.', 'Bäume filtern Staub.', 'Bäume brauchen Pflege.']),
        W('Worum geht es im vierten Absatz?', ['Bäume sind ein Zuhause für Tiere.', 'Bäume machen Menschen ruhiger.', 'Bäume haben zu wenig Platz.']),
        W('Was ist die Hauptaussage des ganzen Textes?', ['Bäume sind für die Stadt sehr wertvoll.', 'In der Stadt ist es im Sommer heiß.', 'Eichhörnchen leben gern in Parks.']),
        W('Warum hat es ein Stadtbaum schwer?', ['Er hat wenig Platz und Wasser.', 'Er wird viel zu oft gegossen.', 'Es gibt zu viele Vögel.']),
        W('Was macht eine Familie mit einer Baumpatenschaft?', ['Sie kümmert sich um einen Baum.', 'Sie pflanzt einen Wald.', 'Sie fällt einen alten Baum.']),
      ]),
      T('Zu Fuß in die Schule',
        'Jeden Morgen bilden sich vor vielen Volksschulen lange Autoschlangen. Eltern bringen ihre Kinder mit dem Auto bis direkt vor das Schultor. Dabei hätte der Weg zu Fuß viele Vorteile.\n\nWer zu Fuß geht, bewegt sich schon am Morgen. Die frische Luft macht munter, und das Gehirn wird besser mit Sauerstoff versorgt. Viele Lehrerinnen und Lehrer berichten, dass Kinder, die zu Fuß kommen, im Unterricht aufmerksamer sind.\n\nAußerdem lernen Kinder auf dem Schulweg, sich sicher im Straßenverkehr zu bewegen. Sie achten auf Ampeln und Schutzwege und lernen, Gefahren einzuschätzen. Das brauchen sie später, wenn sie allein mit dem Rad oder dem Bus unterwegs sind.\n\nDer gemeinsame Schulweg ist auch ein Stück Freiheit. Kinder treffen Freundinnen und Freunde, unterhalten sich und entdecken unterwegs viel: eine Katze auf der Mauer, die ersten Krokusse im Frühling oder Lacken, die über Nacht zugefroren sind.\n\nNicht zuletzt hilft der Fußweg der Umwelt. Jedes Auto, das stehen bleibt, verursacht keine Abgase. Und vor der Schule wird es ruhiger und sicherer für alle.\n\nManche Schulen organisieren deshalb einen „Pedibus“. Dabei gehen Kinder in einer Gruppe auf einer festen Route zur Schule, begleitet von Erwachsenen. An bestimmten „Haltestellen“ steigen weitere Kinder zu, genau wie bei einem richtigen Bus, nur eben auf zwei Beinen.', [
        W('Was ist die Hauptaussage des Textes?', ['Der Schulweg zu Fuß hat viele Vorteile.', 'Vor Schulen gibt es lange Autoschlangen.', 'Ein Pedibus ist ein besonderer Bus.']),
        W('Worum geht es im dritten Absatz?', ['Kinder lernen, sicher im Verkehr zu sein.', 'Kinder treffen unterwegs ihre Freunde.', 'Die Umwelt wird weniger belastet.']),
        W('Warum sind Kinder, die zu Fuß kommen, oft aufmerksamer?', ['Bewegung und frische Luft machen munter.', 'Sie haben am Morgen länger geschlafen.', 'Sie haben mehr zum Frühstück gegessen.']),
        W('Was ist ein „Pedibus“?', ['eine begleitete Gehgruppe zur Schule', 'ein kleiner Schulbus mit Pedalen', 'ein eigener Radweg zur Schule']),
        S('Im Text steht, dass Autos vor der Schule für mehr Sicherheit sorgen.', false),
      ]),
    ],
  });

  dazu(K4, 'l4-textsorten', {
    id: 'l4-textsorten-schlagzeilen', titel: 'Schlagzeilen und Meldungen',
    aufgaben: [
      SCHLAG('„Nach starken Regenfällen ist der Inn in Tirol über die Ufer getreten. Mehrere Keller stehen unter Wasser.“', ['Hochwasser am Inn', 'Trockenheit in Tirol', 'Neue Brücke über den Inn']),
      SCHLAG('„Ein zwölfjähriger Bub aus Bregenz hat eine App erfunden, die beim Mülltrennen hilft.“', ['Junger Erfinder hilft beim Mülltrennen', 'Müllabfuhr kommt jetzt öfter', 'Neue Spielkonsole aus Bregenz']),
      SCHLAG('„Die Störche sind aus Afrika zurück. Im burgenländischen Rust brüten wieder viele Paare auf den Dächern.“', ['Störche zurück in Rust', 'Störche fliegen nach Afrika', 'Dächer in Rust werden erneuert']),
      SCHLAG('„Wegen Glatteis kam es am Morgen auf der Westautobahn zu langen Staus. Verletzt wurde niemand.“', ['Glatteis sorgt für Staus', 'Schwerer Unfall mit Verletzten', 'Sommerhitze auf der Autobahn']),
      SCHLAG('„Der Gemeinderat hat beschlossen, dass vor der Volksschule künftig Tempo 30 gilt.“', ['Tempo 30 vor der Schule', 'Neue Schule wird gebaut', 'Schulweg wird gesperrt']),
      PA('Welche Schlagzeile passt zu welcher Meldung? Verbinde.', [['Ein Bergsteiger wurde mit dem Hubschrauber gerettet.', 'Rettung aus der Luft'], ['Ein Orchester spielt am Sonntag gratis im Park.', 'Konzert für alle'], ['Im Supermarkt kosten die Marillen nur die Hälfte.', 'Marillen zum halben Preis']]),
      PA('Welche Schlagzeile passt zu welcher Meldung? Verbinde.', [['Im Nationalpark Kalkalpen wurde ein Luchs gefilmt.', 'Seltenes Raubtier vor der Kamera'], ['Die Volksschule bekommt einen neuen Turnsaal.', 'Mehr Platz für Bewegung'], ['Ein Bauer hat einen 500 Kilogramm schweren Kürbis geerntet.', 'Riesenkürbis sorgt für Staunen']]),
      PA('Welche Schlagzeile passt zu welcher Meldung? Verbinde.', [['Nach dem Gewitter fiel in vielen Häusern der Strom aus.', 'Stromausfall nach Unwetter'], ['Die 4b hat den Lesewettbewerb gewonnen.', 'Lesesieg für die 4b'], ['Der Bürgermeister pflanzt mit Kindern 100 Bäume.', 'Neuer Wald dank Schulkindern']]),
    ],
  });

  dazu(K4, 'l4-fakt-meinung', {
    id: 'l4-fakt-meinung-woerter', titel: 'Meinungswörter finden',
    aufgaben: [
      MEINUNG('Das neue Freibad ist wunderschön.', 'wunderschön'),
      MEINUNG('Der Film dauert zwei Stunden und ist langweilig.', 'langweilig'),
      MEINUNG('Linz liegt an der Donau und hat eine herrliche Altstadt.', 'herrliche'),
      MEINUNG('Spinat enthält Eisen, schmeckt aber scheußlich.', 'scheußlich'),
      MEINUNG('Unsere Lehrerin kennt die spannendsten Geschichten.', 'spannendsten'),
      MEINUNG('Der Großglockner ist 3798 Meter hoch und sieht großartig aus.', 'großartig'),
      MEINUNG('Im Winter wird es früh dunkel, was ich furchtbar finde.', 'furchtbar'),
      MEINUNG('Der Igel frisst Schnecken und ist das niedlichste Tier im Garten.', 'niedlichste'),
      { typ: 'zuordnen', frage: 'Sortiere: Fakt oder Meinung?', gruppen: ['Fakt', 'Meinung'], elemente: [['Der Neusiedler See liegt im Burgenland.', 'Fakt'], ['Ein Fußballspiel dauert 90 Minuten.', 'Fakt'], ['Die Erde kreist um die Sonne.', 'Fakt'], ['Schwimmen ist der beste Sport.', 'Meinung'], ['Der Herbst ist die traurigste Jahreszeit.', 'Meinung'], ['Kaiserschmarren ist die beste Mehlspeise.', 'Meinung']] },
      { typ: 'zuordnen', frage: 'Sortiere: Fakt oder Meinung?', gruppen: ['Fakt', 'Meinung'], elemente: [['Pinguine können nicht fliegen.', 'Fakt'], ['Innsbruck ist die Hauptstadt von Tirol.', 'Fakt'], ['Eine Woche hat sieben Tage.', 'Fakt'], ['Pinguine sind die lustigsten Vögel.', 'Meinung'], ['Innsbruck ist die schönste Stadt.', 'Meinung'], ['Der Montag ist der schlimmste Tag.', 'Meinung']] },
    ],
  });

  dazu(K4, 'l4-nachschlagen', {
    id: 'l4-nachschlagen-abc', titel: 'Wörterbuch und ABC',
    aufgaben: [
      ABC(['Apfel', 'Banane', 'Kirsche', 'Marille', 'Zitrone']),
      ABC(['Bach', 'Baum', 'Berg', 'Biene', 'Boot']),
      ABC(['Schaf', 'Schere', 'Schiff', 'Schnee', 'Schule']),
      ABC(['Hand', 'Haus', 'Hecke', 'Hund']),
      ABC(['Kamel', 'Kanne', 'Kasten', 'Katze']),
      ABC(['Ofen', 'Ohr', 'Onkel', 'Opa', 'Ostern']),
      ABC(['Stein', 'Stern', 'Stiege', 'Storch', 'Strand']),
      W('Oben auf der Wörterbuchseite stehen die Leitwörter „Kaffee – Kanne“. Welches Wort findest du auf dieser Seite?', ['Kamel', 'Katze', 'Kiste', 'Kabel']),
      W('Oben auf der Wörterbuchseite stehen die Leitwörter „Mond – Mut“. Welches Wort findest du auf dieser Seite?', ['Mund', 'Maus', 'Mittag', 'Nase']),
      W('Oben auf der Wörterbuchseite stehen die Leitwörter „Tag – Tisch“. Welches Wort findest du auf dieser Seite?', ['Tante', 'Tür', 'Ton', 'Turm']),
      W('Welches Wort steht im Wörterbuch ganz vorne?', ['Igel', 'Imker', 'Insel', 'Iris']),
      W('Unter welchem Stichwort findest du „Häuser“ im Wörterbuch?', ['Haus', 'Häuser', 'Häuschen']),
      W('Unter welchem Stichwort findest du „lief“ im Wörterbuch?', ['laufen', 'lief', 'Lauf']),
      W('Unter welchem Stichwort findest du „größer“ im Wörterbuch?', ['groß', 'größer', 'Größe']),
    ],
  });

  K4.push({
    id: 'l4-sprichwoerter', titel: 'Sprichwörter', symbol: '💬', bereich: 'Lesen',
    uebungen: [
      {
        id: 'l4-sprichwoerter-bedeutung', titel: 'Was bedeutet das Sprichwort?',
        aufgaben: [
          SPRW('Übung macht den Meister.', ['Wer viel übt, wird gut.', 'Nur Meister dürfen üben.', 'Üben ist meist langweilig.']),
          SPRW('Morgenstund hat Gold im Mund.', ['Wer früh beginnt, schafft viel.', 'Am Morgen findet man Gold.', 'Das Frühstück ist sehr teuer.']),
          SPRW('Ohne Fleiß kein Preis.', ['Erfolg braucht Anstrengung.', 'Preise gibt es geschenkt.', 'Fleißige werden alle reich.']),
          SPRW('Wer im Glashaus sitzt, soll nicht mit Steinen werfen.', ['Wer selbst Fehler hat, soll andere nicht kritisieren.', 'Häuser aus Glas gehen sehr leicht kaputt.', 'Mit Steinen darf man nie spielen.']),
          SPRW('Lügen haben kurze Beine.', ['Lügen kommen schnell heraus.', 'Wer lügt, bleibt klein.', 'Lügner laufen langsam.']),
          SPRW('Der Apfel fällt nicht weit vom Stamm.', ['Kinder sind oft wie ihre Eltern.', 'Äpfel fallen im Herbst herunter.', 'Apfelbäume sind sehr stark.']),
          SPRW('Viele Köche verderben den Brei.', ['Wenn zu viele mitreden, geht es schief.', 'Köche kochen meistens schlechten Brei.', 'Brei schmeckt nur einem einzigen Koch.']),
          SPRW('Aller Anfang ist schwer.', ['Etwas Neues ist zuerst oft schwierig.', 'Man soll nie etwas Neues anfangen.', 'Das Ende ist immer ganz leicht.']),
          SPRW('Wer zuletzt lacht, lacht am besten.', ['Wer am Ende Erfolg hat, freut sich am meisten.', 'Man soll über andere niemals lachen.', 'Am Abend lacht man lauter als am Morgen.']),
          SPRW('Reden ist Silber, Schweigen ist Gold.', ['Manchmal ist es klüger, nichts zu sagen.', 'Gold ist mehr wert als Silber.', 'Man soll immer sehr viel reden.']),
          SPRW('Es ist noch kein Meister vom Himmel gefallen.', ['Niemand kann etwas sofort perfekt.', 'Meister können fliegen.', 'Vom Himmel fällt nur Regen.']),
          SPRW('Eile mit Weile.', ['Auch wenn es eilt, arbeite sorgfältig.', 'Man muss immer ganz schnell rennen.', 'Wer langsam ist, kommt nie an.']),
          SPRW('Wo ein Wille ist, ist auch ein Weg.', ['Wer etwas wirklich will, findet eine Lösung.', 'Jeder Weg führt irgendwann nach Hause.', 'Wege in den Bergen sind sehr lang.']),
        ],
      },
      {
        id: 'l4-sprichwoerter-paare', titel: 'Sprichwörter zusammensetzen',
        aufgaben: [
          PA('Setze die Sprichwörter zusammen.', [['Übung macht', 'den Meister.'], ['Lügen haben', 'kurze Beine.'], ['Aller Anfang', 'ist schwer.'], ['Ohne Fleiß', 'kein Preis.']]),
          PA('Setze die Sprichwörter zusammen.', [['Morgenstund hat', 'Gold im Mund.'], ['Viele Köche', 'verderben den Brei.'], ['Eile', 'mit Weile.'], ['Reden ist Silber,', 'Schweigen ist Gold.']]),
          PA('Setze die Sprichwörter zusammen.', [['Der Apfel fällt', 'nicht weit vom Stamm.'], ['Wer zuletzt lacht,', 'lacht am besten.'], ['Wo ein Wille ist,', 'ist auch ein Weg.'], ['Wer A sagt,', 'muss auch B sagen.']]),
          PA('Setze die Sprichwörter zusammen.', [['Ende gut,', 'alles gut.'], ['Kommt Zeit,', 'kommt Rat.'], ['Wie man in den Wald hineinruft,', 'so schallt es heraus.'], ['Wer andern eine Grube gräbt,', 'fällt selbst hinein.']]),
          PA('Was bedeutet das Sprichwort? Verbinde.', [['Lügen haben kurze Beine.', 'Lügen fliegen bald auf.'], ['Übung macht den Meister.', 'Üben bringt Können.'], ['Ende gut, alles gut.', 'Ein gutes Ende lässt Ärger vergessen.'], ['Kommt Zeit, kommt Rat.', 'Mit Geduld findet sich eine Lösung.']]),
          PA('Was bedeutet das Sprichwort? Verbinde.', [['Wie man in den Wald hineinruft, so schallt es heraus.', 'Wie du andere behandelst, so behandeln sie dich.'], ['Wer A sagt, muss auch B sagen.', 'Was man beginnt, soll man fertig machen.'], ['Wer andern eine Grube gräbt, fällt selbst hinein.', 'Wer anderen schaden will, schadet sich selbst.'], ['Der Apfel fällt nicht weit vom Stamm.', 'Kinder ähneln ihren Eltern.']]),
          PA('Was bedeutet das Sprichwort? Verbinde.', [['Eile mit Weile.', 'Lieber sorgfältig als hastig.'], ['Viele Köche verderben den Brei.', 'Zu viele Mitredende stören.'], ['Aller Anfang ist schwer.', 'Neues fällt zuerst nicht leicht.'], ['Ohne Fleiß kein Preis.', 'Erfolg braucht Anstrengung.']]),
          PA('Was bedeutet das Sprichwort? Verbinde.', [['Morgenstund hat Gold im Mund.', 'Früh anfangen lohnt sich.'], ['Reden ist Silber, Schweigen ist Gold.', 'Manchmal ist Schweigen klüger.'], ['Wo ein Wille ist, ist auch ein Weg.', 'Wer etwas will, schafft es.'], ['Wer zuletzt lacht, lacht am besten.', 'Der Erfolg am Ende zählt.']]),
        ],
      },
    ],
  });

  K4.push({
    id: 'l4-wortschatz', titel: 'Wörter im Text', symbol: '🗝️', bereich: 'Lesen',
    uebungen: [
      {
        id: 'l4-wortschatz-synonyme', titel: 'Sinnverwandte Wörter',
        aufgaben: [
          SYN('„Die Wanderer erreichten erschöpft den Gipfel.“', 'Gipfel', ['Bergspitze', 'Talboden', 'Bergsee']),
          SYN('„Der Zauberer verschwand plötzlich.“', 'plötzlich', ['auf einmal', 'ganz langsam', 'niemals']),
          SYN('„Die Kinder bewunderten das Feuerwerk.“', 'bewunderten', ['bestaunten', 'fürchteten', 'übersahen']),
          SYN('„Das alte Schloss wirkte in der Nacht unheimlich.“', 'unheimlich', ['gruselig', 'gemütlich', 'modern']),
          SYN('„Der Bürgermeister verkündete die Neuigkeit.“', 'verkündete', ['gab bekannt', 'verschwieg', 'vergaß']),
          SYN('„Mira war über den Umzug bekümmert.“', 'bekümmert', ['traurig', 'begeistert', 'erstaunt']),
          SYN('„Der Händler bot am Markt frisches Gemüse an.“', 'Händler', ['Verkäufer', 'Käufer', 'Zuschauer']),
          SYN('„Bei der Prüfung blieb Tim ganz gelassen.“', 'gelassen', ['ruhig', 'nervös', 'wütend']),
          SYN('„Das Hochwasser richtete großen Schaden an.“', 'Schaden', ['Zerstörung', 'Nutzen', 'Freude']),
          SYN('„Die Forscherin untersuchte das seltene Tier.“', 'seltene', ['kaum vorkommende', 'sehr häufige', 'besonders laute']),
          SYN('„Der Fuchs in der Fabel ist listig.“', 'listig', ['schlau', 'faul', 'ängstlich']),
          SYN('„Der Zug fährt gleich ab, wir müssen uns sputen.“', 'sputen', ['beeilen', 'ausruhen', 'verstecken']),
          SYN('„Das Essen im Gasthaus war köstlich.“', 'köstlich', ['ausgezeichnet', 'sehr teuer', 'eiskalt']),
        ],
      },
      {
        id: 'l4-wortschatz-redewendungen', titel: 'Redewendungen verstehen',
        aufgaben: [
          REDE('„Tim hat Tomaten auf den Augen.“', ['Er übersieht etwas.', 'Er isst gern Tomaten.', 'Er hat rote Augen.']),
          REDE('„Lena hat zwei linke Hände.“', ['Sie ist ungeschickt.', 'Sie schreibt mit links.', 'Sie hat kalte Hände.']),
          REDE('„Papa macht aus einer Mücke einen Elefanten.“', ['Er übertreibt.', 'Er kann zaubern.', 'Er mag Tiere.']),
          REDE('„Die Prüfung war ein Kinderspiel.“', ['Sie war sehr leicht.', 'Sie war nur für Kinder.', 'Sie war sehr lustig.']),
          REDE('„Ali hat den Nagel auf den Kopf getroffen.“', ['Er hat genau das Richtige gesagt.', 'Er hat sich mit dem Hammer verletzt.', 'Er hat ein Bild an die Wand gehängt.']),
          REDE('„Emma ist mit dem linken Fuß aufgestanden.“', ['Sie ist schlecht gelaunt.', 'Sie hat sich den Fuß verletzt.', 'Sie ist sehr früh aufgestanden.']),
          REDE('„Max fiel aus allen Wolken.“', ['Er war sehr überrascht.', 'Er sprang aus einem Flugzeug.', 'Er träumte von Wolken.']),
          REDE('„Ich drücke dir die Daumen.“', ['Ich wünsche dir Glück.', 'Ich tue dir weh.', 'Ich zeige dir etwas.']),
          REDE('„Jonas steht auf der Leitung.“', ['Er versteht etwas nicht sofort.', 'Er steht auf einem Kabel.', 'Er telefoniert gerade.']),
          REDE('„Opa hat Schwein gehabt.“', ['Er hatte Glück.', 'Er hatte ein Haustier.', 'Er hat Schweinsbraten gegessen.']),
          REDE('„Der kleine Felix hat Hummeln im Hintern.“', ['Er kann nicht still sitzen.', 'Er wurde gestochen.', 'Er mag Insekten.']),
          REDE('„Mama hat mir reinen Wein eingeschenkt.“', ['Sie hat mir die Wahrheit gesagt.', 'Sie hat mir einen Saft gegeben.', 'Sie hat ein Glas verschüttet.']),
          REDE('„Die beiden sind ein Herz und eine Seele.“', ['Sie verstehen sich sehr gut.', 'Sie sind Zwillinge.', 'Sie sind beide krank.']),
        ],
      },
    ],
  });

  // ENDE ERGÄNZUNGEN

  // =====================================================================
  // ERGÄNZUNG NACH ANTON-VERGLEICH (19. November 2026)
  // Lesen und Ausmalen, Bildzeichen, Tabellen und Diagramme, Textarten,
  // Märchen, Bibliothek und Bücher, Balladen, Logicals und Sprachspielereien,
  // Texte mit Zahlen, Beschreibungen, Schlüsselwörter. Alle Texte selbst geschrieben;
  // Märchen in eigenen Worten nacherzählt, „Der Erlkönig“ (Goethe, gemeinfrei) in Auszügen.
  // Eigener Block, damit sich Namen nicht mit den Hilfsfunktionen oben überschneiden.
  // =====================================================================
  {
    // Klasse 1: Vorlesen verrät die Lösung nicht
    const FARBE1 = (text, optionen) => ({ typ: 'wahl', frage: text, vorlesen: 'Lies genau. Tippe auf die richtige Farbe.', optionen, richtig: optionen[0] });
    const BILD1 = (text, optionen) => ({ typ: 'wahl', frage: 'Lies: ' + text, vorlesen: 'Lies genau. Welches Bild passt?', optionen, richtig: optionen[0] });
    const ZEICHEN = (bild, optionen) => ({ typ: 'wahl', frage: 'Was bedeutet das Zeichen?', bild, optionen, richtig: optionen[0] });
    const ZEICHEN1 = (text, optionen) => ({ typ: 'wahl', frage: 'Lies: ' + text, vorlesen: 'Lies den Satz. Welches Zeichen passt?', optionen, richtig: optionen[0] });
    const FARBE = (text, optionen) => W(text, optionen);
    const BILD = (text, optionen) => W('Welches Bild passt? ' + text, optionen);
    const SCHILD = (text, optionen) => W(text, optionen);
    const TEEK = (erklaerung, optionen) => W('Teekesselchen: Welches Wort passt zu beiden Erklärungen? ' + erklaerung, optionen);
    const ZO = (frage, gruppen, elemente) => ({ typ: 'zuordnen', frage, gruppen, elemente });

    // ---------- Klasse 1 ----------
    K1.push({
      id: 'l1-ausmalen', titel: 'Lies und male', symbol: '🎨', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l1-ausmalen-farbe', titel: 'Lies und wähle die Farbe',
          aufgaben: [
            FARBE1('Male den Frosch grün an.', ['🟩', '🟥', '🟦', '🟨']),
            FARBE1('Male die Sonne gelb an.', ['🟨', '🟦', '🟩', '🟥']),
            FARBE1('Male das Herz rot an.', ['🟥', '🟨', '🟦', '🟩']),
            FARBE1('Male das Meer blau an.', ['🟦', '🟥', '🟨', '🟫']),
            FARBE1('Male den Bären braun an.', ['🟫', '🟩', '🟦', '🟨']),
            FARBE1('Male die Karotte orange an.', ['🟧', '🟪', '🟦', '🟩']),
            FARBE1('Male die Blume lila an.', ['🟪', '🟧', '🟩', '🟨']),
            FARBE1('Male den Schnee weiß an.', ['⬜', '⬛', '🟫', '🟦']),
            FARBE1('Male die Katze schwarz an.', ['⬛', '⬜', '🟧', '🟩']),
            FARBE1('Der Ball ist rot. Der Hut ist blau. Welche Farbe hat der Hut?', ['🟦', '🟥', '🟨', '🟩']),
            FARBE1('Die Tür ist grün. Das Dach ist rot. Welche Farbe hat das Dach?', ['🟥', '🟩', '🟦', '🟨']),
            FARBE1('Tropfi hat einen gelben Schirm. Welche Farbe hat der Schirm?', ['🟨', '🟦', '🟥', '🟩']),
            FARBE1('Glutti malt ein Bild. Er nimmt nur Blau. Welche Farbe hat das Bild?', ['🟦', '🟥', '🟧', '🟩']),
            FARBE1('Die Banane ist reif. Sie ist nicht mehr grün. Welche Farbe hat sie?', ['🟨', '🟩', '🟦', '🟪']),
            MEM('Finde zu jedem Farbwort die Farbe!', [['rot', '🟥'], ['blau', '🟦'], ['gelb', '🟨'], ['grün', '🟩']]),
            MEM('Finde zu jedem Farbwort die Farbe!', [['orange', '🟧'], ['lila', '🟪'], ['braun', '🟫'], ['schwarz', '⬛']]),
          ],
        },
        {
          id: 'l1-ausmalen-bild', titel: 'Welches Bild passt?',
          aufgaben: [
            BILD1('ein roter Apfel', ['🍎', '🍏', '🍐']),
            BILD1('ein grüner Apfel', ['🍏', '🍎', '🍋']),
            BILD1('ein blaues Herz', ['💙', '❤️', '💛']),
            BILD1('ein gelbes Herz', ['💛', '💚', '💜']),
            BILD1('ein blauer Kreis', ['🔵', '🟦', '🔴']),
            BILD1('ein rotes Viereck', ['🟥', '🔴', '🟦']),
            BILD1('ein grüner Kreis', ['🟢', '🟩', '🟡']),
            BILD1('zwei Katzen', ['🐱🐱', '🐱', '🐱🐱🐱']),
            BILD1('drei Sterne', ['⭐⭐⭐', '⭐⭐', '⭐⭐⭐⭐']),
            BILD1('ein Hund und eine Katze', ['🐶🐱', '🐶🐶', '🐱🐭']),
            BILD1('eine Maus ohne Käse', ['🐭', '🐭🧀', '🧀']),
            BILD1('ein Bär mit Honig', ['🐻🍯', '🐻', '🐝🍯']),
            BILD1('ein Fisch und zwei Enten', ['🐟🦆🦆', '🐟🐟🦆', '🦆']),
            BILD1('ein gelbes Auto', ['🚕', '🚗', '🚓']),
            BILD1('Sonne und Regen', ['🌦️', '☀️', '🌧️']),
          ],
        },
      ],
    });

    K1.push({
      id: 'l1-bildzeichen', titel: 'Bildzeichen', symbol: '🚸', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l1-bildzeichen-bedeutung', titel: 'Was bedeutet das Zeichen?',
          aufgaben: [
            ZEICHEN('🚻', ['Toilette', 'Turnsaal', 'Garderobe']),
            ZEICHEN('🚭', ['Hier nicht rauchen!', 'Hier grillen!', 'Hier Kerzen kaufen!']),
            ZEICHEN('♿', ['Platz für Rollstühle', 'Platz für Fahrräder', 'Platz für Hunde']),
            ZEICHEN('🚏', ['Bushaltestelle', 'Bahnhof', 'Tankstelle']),
            ZEICHEN('🅿️', ['Parkplatz', 'Spielplatz', 'Sportplatz']),
            ZEICHEN('🚰', ['Hier gibt es Trinkwasser.', 'Hier ist ein Schwimmbad.', 'Hier kannst du duschen.']),
            ZEICHEN('📵', ['Handy ausschalten!', 'Hier telefonieren!', 'Handy aufladen!']),
            ZEICHEN('🔇', ['Bitte leise sein!', 'Bitte laut singen!', 'Musik einschalten!']),
            ZEICHEN('🚯', ['Keinen Müll wegwerfen!', 'Hier Müll abladen!', 'Hier gibt es Eis.']),
            ZEICHEN('🚳', ['Keine Fahrräder!', 'Hier ist ein Radweg.', 'Hier Fahrräder kaufen.']),
            ZEICHEN('⚠️', ['Achtung, Gefahr!', 'Alles ist sicher.', 'Hier ist der Eingang.']),
            ZEICHEN('🚸', ['Achtung, Kinder!', 'Hier ist ein Geschäft.', 'Hier ist ein Zoo.']),
            ZEICHEN('🛑', ['Stopp! Halt!', 'Bitte schnell fahren!', 'Hier parken!']),
            ZEICHEN('🏥', ['Krankenhaus', 'Schule', 'Hotel']),
          ],
        },
        {
          id: 'l1-bildzeichen-finden', titel: 'Welches Zeichen passt?',
          aufgaben: [
            ZEICHEN1('Hier ist die Toilette.', ['🚻', '🚏', '🅿️']),
            ZEICHEN1('Hier hält der Bus.', ['🚏', '🚻', '🏥']),
            ZEICHEN1('Hier darf das Auto parken.', ['🅿️', '🚳', '🚸']),
            ZEICHEN1('Hier bitte nicht rauchen!', ['🚭', '🔇', '📵']),
            ZEICHEN1('Bitte leise sein!', ['🔇', '🚭', '⚠️']),
            ZEICHEN1('Schalte dein Handy aus!', ['📵', '🔇', '🚰']),
            ZEICHEN1('Achtung, Gefahr!', ['⚠️', '🚻', '🅿️']),
            ZEICHEN1('Hier gibt es Wasser zum Trinken.', ['🚰', '🚯', '🚭']),
            ZEICHEN1('Hier dürfen keine Fahrräder fahren.', ['🚳', '🚸', '🚏']),
            ZEICHEN1('Wirf keinen Müll weg!', ['🚯', '🚰', '🚻']),
            ZEICHEN1('Hier ist ein Platz für Rollstühle.', ['♿', '🅿️', '🚳']),
            ZEICHEN1('Stopp! Hier musst du halten.', ['🛑', '⚠️', '🚏']),
            ZEICHEN1('Achtung, hier gehen Kinder über die Straße.', ['🚸', '🚳', '🚭']),
            MEM('Finde zu jedem Zeichen das Wort!', [['🚻', 'Toilette'], ['🚏', 'Bus'], ['🅿️', 'Parkplatz'], ['🏥', 'Krankenhaus']]),
          ],
        },
      ],
    });

    // ---------- Klasse 2 ----------
    K2.push({
      id: 'l2-ausmalen', titel: 'Lies und male', symbol: '🎨', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-ausmalen-farbe', titel: 'Lies genau: Welche Farbe?',
          aufgaben: [
            FARBE('Der Ball ist nicht rot und nicht gelb. Er ist auch nicht grün. Welche Farbe hat der Ball?', ['🟦', '🟥', '🟨', '🟩']),
            FARBE('Mische Gelb und Blau. Welche Farbe bekommst du?', ['🟩', '🟧', '🟪', '🟫']),
            FARBE('Mische Gelb und Rot. Welche Farbe bekommst du?', ['🟧', '🟩', '🟪', '🟦']),
            FARBE('Mische Rot und Blau. Welche Farbe bekommst du?', ['🟪', '🟧', '🟩', '🟨']),
            FARBE('Lena hat einen roten Pulli und eine blaue Hose. Ihre Haube hat dieselbe Farbe wie der Pulli. Welche Farbe hat die Haube?', ['🟥', '🟦', '🟩', '🟨']),
            FARBE('Das Haus hat ein rotes Dach. Die Tür ist braun. Die Fenster sind blau. Welche Farbe haben die Fenster?', ['🟦', '🟥', '🟫', '🟩']),
            FARBE('Im Herbst werden viele Blätter gelb, orange oder rot. Welche Farbe kommt in diesem Satz nicht vor?', ['🟦', '🟨', '🟧', '🟥']),
            FARBE('Knospi gießt die Blumen. Die Tulpen sind rot, die Narzissen sind gelb. Welche Farbe haben die Narzissen?', ['🟨', '🟥', '🟪', '🟦']),
            FARBE('Tim malt den Himmel blau und die Wiese grün. Für die Sonne nimmt er die Farbe der Zitrone. Welche Farbe hat die Sonne?', ['🟨', '🟦', '🟩', '🟧']),
            FARBE('Ein Marienkäfer ist rot mit schwarzen Punkten. Welche Farbe haben die Punkte?', ['⬛', '🟥', '⬜', '🟨']),
            FARBE('Ein Eisbär hat ein weißes Fell. Seine Nase ist schwarz. Welche Farbe hat die Nase?', ['⬛', '⬜', '🟫', '🟥']),
            FARBE('Ziffi hat drei Stifte: einen gelben, einen grünen und einen roten. Ziffi verschenkt den gelben und den roten. Welcher Stift bleibt übrig?', ['🟩', '🟨', '🟥', '🟦']),
            FARBE('Bei welcher Farbe der Fußgängerampel darfst du über die Straße gehen?', ['🟩', '🟥', '🟧', '🟦']),
            ZO('Welche Farbe hat das? Sortiere.', ['rot', 'gelb', 'grün'], [['Erdbeere', 'rot'], ['Paradeiser', 'rot'], ['Zitrone', 'gelb'], ['Küken', 'gelb'], ['Gurke', 'grün'], ['Gras', 'grün']]),
          ],
        },
        {
          id: 'l2-ausmalen-bild', titel: 'Welches Bild passt?',
          aufgaben: [
            BILD('Im Glas schwimmen zwei Fische und ein Frosch.', ['🐟🐟🐸', '🐟🐸🐸', '🐟🐟🐟']),
            BILD('Am Himmel sind drei Wolken und eine Sonne.', ['☁️☁️☁️☀️', '☁️☀️☀️', '☁️☁️☀️']),
            BILD('Auf dem Teller liegen eine Birne, zwei Äpfel und keine Banane.', ['🍐🍎🍎', '🍐🍎🍌', '🍎🍎🍌']),
            BILD('Der Hund hat einen Knochen, aber keinen Ball.', ['🐶🦴', '🐶⚽', '🐶🦴⚽']),
            BILD('Auf der Wiese blühen vier Blumen.', ['🌼🌼🌼🌼', '🌼🌼🌼', '🌼🌼🌼🌼🌼']),
            BILD('Zwei Kinder fahren mit dem Rad, ein Kind läuft.', ['🚴🚴🏃', '🚴🏃🏃', '🚴🚴🚴']),
            BILD('Im Nest liegen zwei Eier und ein Küken.', ['🥚🥚🐥', '🥚🐥🐥', '🥚🥚🥚']),
            BILD('Am Baum hängen Äpfel und Birnen, aber keine Zitronen.', ['🍎🍐', '🍎🍋', '🍐🍋']),
            BILD('Tropfi hat einen Regenschirm und Gummistiefel dabei.', ['☂️👢', '☂️🧢', '🕶️👢']),
            BILD('Im Korb sind mehr Erdbeeren als Kirschen.', ['🍓🍓🍓🍒', '🍓🍒🍒🍒', '🍓🍓🍒🍒']),
            BILD('Im Aquarium sind weniger Fische als Schnecken.', ['🐟🐌🐌', '🐟🐟🐌', '🐟🐟🐌🐌']),
            BILD('Es ist Nacht. Der Mond und viele Sterne leuchten.', ['🌙⭐⭐⭐', '☀️⭐⭐⭐', '🌙☁️☁️']),
            BILD('Ein Hase sitzt zwischen zwei Igeln.', ['🦔🐰🦔', '🐰🦔🦔', '🦔🦔🐰']),
            BILD('Links steht ein Baum, rechts ein Haus.', ['🌳🏠', '🏠🌳', '🌳🌳']),
          ],
        },
      ],
    });

    K2.push({
      id: 'l2-zeichen', titel: 'Schilder und Zeichen', symbol: '⚠️', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-zeichen-bedeutung', titel: 'Was bedeutet das Zeichen?',
          aufgaben: [
            ZEICHEN('ℹ️', ['Hier bekommst du Auskunft.', 'Hier gibt es Eis.', 'Hier ist der Ausgang.']),
            ZEICHEN('♻️', ['Das kann wiederverwertet werden.', 'Das ist giftig.', 'Das ist zerbrechlich.']),
            ZEICHEN('🚷', ['Hier dürfen Fußgänger nicht gehen.', 'Hier ist ein Gehsteig.', 'Hier ist ein Zebrastreifen.']),
            ZEICHEN('🚱', ['Kein Trinkwasser!', 'Hier gibt es Trinkwasser.', 'Hier ist ein Schwimmbad.']),
            ZEICHEN('⛔', ['Kein Zutritt!', 'Bitte eintreten!', 'Hier ist die Kassa.']),
            ZEICHEN('🆘', ['Hilfe, Notfall!', 'Alles in Ordnung!', 'Gute Reise!']),
            ZEICHEN('🚾', ['WC', 'Wasserfall', 'Wartezimmer']),
            ZEICHEN('🚼', ['Wickelplatz für Babys', 'Spielplatz für Kinder', 'Kindergarten']),
            ZEICHEN('🚮', ['Müll in den Mistkübel!', 'Kein Müll erlaubt!', 'Hier ist ein Kino.']),
            ZEICHEN('🔕', ['Ton ausschalten!', 'Glocke läuten!', 'Wecker stellen!']),
            ZEICHEN('⚡', ['Achtung, Strom!', 'Achtung, Regen!', 'Achtung, Wind!']),
            PA('Welches Zeichen bedeutet was? Verbinde.', [['🚮', 'Müll in den Mistkübel'], ['🚯', 'keinen Müll wegwerfen'], ['🚰', 'Trinkwasser'], ['🚱', 'kein Trinkwasser']]),
            PA('Welches Zeichen bedeutet was? Verbinde.', [['🔇', 'leise sein'], ['📵', 'Handy aus'], ['🚭', 'nicht rauchen'], ['🚳', 'keine Fahrräder']]),
          ],
        },
        {
          id: 'l2-zeichen-schilder', titel: 'Schilder lesen',
          aufgaben: [
            SCHILD('Im Tiergarten steht: „Bitte die Tiere nicht füttern!“ Was darfst du nicht tun?', ['den Tieren Futter geben', 'die Tiere anschauen', 'im Tiergarten spazieren']),
            SCHILD('Auf einer Parkbank klebt ein Zettel: „Frisch gestrichen!“ Was sollst du tun?', ['die Bank nicht angreifen', 'mich sofort hinsetzen', 'die Bank anmalen']),
            SCHILD('Am Teich steht: „Betreten der Eisfläche verboten!“ Was bedeutet das?', ['Du darfst nicht auf das Eis gehen.', 'Du darfst hier Eis essen.', 'Du musst hier Eis laufen.']),
            SCHILD('Im Park steht: „Hunde bitte an die Leine!“ Wer muss das beachten?', ['Menschen mit Hund', 'Menschen mit Fahrrad', 'Kinder mit Ball']),
            SCHILD('Auf einer Tür steht: „Ziehen“. Wie öffnest du die Tür?', ['Ich ziehe die Tür zu mir.', 'Ich drücke die Tür weg.', 'Ich klopfe an die Tür.']),
            SCHILD('An der Bäckerei hängt: „Heute geschlossen“. Was bedeutet das?', ['Heute kannst du dort nichts kaufen.', 'Heute ist alles gratis.', 'Heute ist sehr lange offen.']),
            SCHILD('Im Gang steht: „Achtung, Rutschgefahr!“ Was sollst du tun?', ['vorsichtig gehen', 'schnell laufen', 'auf dem Boden rutschen']),
            SCHILD('Über einer Tür steht: „Notausgang“. Wann benützt du diese Tür?', ['wenn es brennt oder eine Gefahr droht', 'wenn ich Hunger habe', 'wenn ich müde bin']),
            SCHILD('Auf einem Schild steht: „Rasen bitte nicht betreten!“ Was darfst du nicht?', ['auf der Wiese gehen', 'auf dem Weg gehen', 'die Blumen anschauen']),
            SCHILD('An der Bücherei steht: „Geöffnet: Montag bis Freitag von 8 bis 12 Uhr“. Wann kannst du hingehen?', ['am Dienstag um 10 Uhr', 'am Samstag um 10 Uhr', 'am Montag um 15 Uhr']),
            SCHILD('An der Haustür steht: „Bitte läuten!“ Was sollst du tun?', ['auf die Klingel drücken', 'laut rufen', 'gleich hineingehen']),
            SCHILD('Beim Brunnen steht: „Kein Trinkwasser“. Was bedeutet das?', ['Dieses Wasser soll man nicht trinken.', 'Dieses Wasser ist besonders gut zum Trinken.', 'Hier gibt es Limonade.']),
            SCHILD('Vor dem Turnsaal steht: „Bitte Schuhe ausziehen!“ Was musst du tun?', ['die Schuhe ausziehen', 'die Jacke anziehen', 'die Hände waschen']),
          ],
        },
      ],
    });

    K2.push({
      id: 'l2-tabellen', titel: 'Tabellen lesen', symbol: '📊', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-tabellen-bild', titel: 'Bildtabellen lesen',
          aufgaben: [
            T('Lieblingstiere der 2a',
              'Die Kinder der 2a haben abgestimmt: Welches Tier mögen sie am liebsten? Jedes Bild steht für ein Kind.\n\nHund: 🐶🐶🐶🐶🐶🐶\nKatze: 🐱🐱🐱🐱\nPferd: 🐴🐴🐴🐴🐴\nHase: 🐰🐰🐰\nHamster: 🐹🐹', [
              W('Welches Tier ist am beliebtesten?', ['der Hund', 'das Pferd', 'die Katze']),
              EZ('Wie viele Kinder mögen Katzen am liebsten?', '4'),
              W('Welches Tier haben die wenigsten Kinder gewählt?', ['den Hamster', 'den Hasen', 'die Katze']),
              EZ('Wie viele Kinder haben abgestimmt?', '20'),
            ]),
            T('Das Wetter in einer Woche',
              'Die 2b hat eine Woche lang das Wetter beobachtet.\n\n☀️ = sonnig · 🌧️ = Regen · ⛅ = bewölkt\n\nMontag: ☀️\nDienstag: ☀️\nMittwoch: 🌧️\nDonnerstag: 🌧️\nFreitag: ⛅\nSamstag: 🌧️\nSonntag: ☀️', [
              EZ('An wie vielen Tagen hat es geregnet?', '3'),
              W('Wie war das Wetter am Freitag?', ['bewölkt', 'sonnig', 'regnerisch']),
              W('An welchem Tag hat es zum ersten Mal geregnet?', ['am Mittwoch', 'am Montag', 'am Samstag']),
              S('Am Samstag und am Sonntag war es sonnig.', false),
            ]),
            T('Wie kommst du zur Schule?',
              'Die Kinder der 2c haben eine Tabelle gemacht.\n\nzu Fuß: 9 Kinder\nmit dem Rad: 3 Kinder\nmit dem Bus: 6 Kinder\nmit dem Auto: 4 Kinder', [
              W('Wie kommen die meisten Kinder zur Schule?', ['zu Fuß', 'mit dem Bus', 'mit dem Auto']),
              EZ('Wie viele Kinder fahren mit dem Bus?', '6'),
              EZ('Wie viele Kinder kommen mit dem Rad oder mit dem Auto?', '7'),
              W('Womit kommen die wenigsten Kinder?', ['mit dem Rad', 'mit dem Auto', 'zu Fuß']),
            ]),
            T('Der Obstkorb beim Klassenfest',
              'So viel Obst liegt im Korb:\n\n🍎 Äpfel: 8\n🍌 Bananen: 5\n🍐 Birnen: 3\n🍓 Erdbeeren: 12', [
              EZ('Wie viele Bananen sind im Korb?', '5'),
              W('Von welchem Obst gibt es am meisten?', ['Erdbeeren', 'Äpfel', 'Bananen']),
              EZ('Wie viele Äpfel und Birnen sind es zusammen?', '11'),
              W('Von welchem Obst gibt es weniger als Bananen?', ['Birnen', 'Äpfel', 'Erdbeeren']),
            ]),
          ],
        },
        {
          id: 'l2-tabellen-listen', titel: 'Pläne und Listen',
          aufgaben: [
            T('Klassendienste der 2a',
              'Wer hat diese Woche welchen Dienst?\n\nTafel putzen: Mia und Ben\nBlumen gießen: Lea\nMüll wegbringen: Jonas\nAusteilen: Emma und Ali\nTür und Licht: Noah', [
              W('Wer gießt die Blumen?', ['Lea', 'Mia', 'Noah']),
              W('Welchen Dienst hat Jonas?', ['Müll wegbringen', 'Tafel putzen', 'Austeilen']),
              EZ('Wie viele Kinder putzen die Tafel?', '2'),
              S('Emma teilt zusammen mit Ali aus.', true),
            ]),
            T('Geburtstage im Frühling',
              'Geburtstagskalender der 2b\n\nMärz: Lukas (4. März), Sara (21. März)\nApril: Elif (9. April)\nMai: Tom (2. Mai), Anna (15. Mai), Felix (30. Mai)', [
              W('Wer hat im April Geburtstag?', ['Elif', 'Sara', 'Tom']),
              W('In welchem Monat haben die meisten Kinder Geburtstag?', ['im Mai', 'im März', 'im April']),
              W('Wer feiert im Frühling als Erster Geburtstag?', ['Lukas', 'Sara', 'Tom']),
              EZ('Wie viele Kinder haben im März Geburtstag?', '2'),
            ]),
            T('Der Einkaufszettel',
              'Mama schreibt einen Einkaufszettel für das Wochenende:\n\n– 1 Laib Brot\n– 6 Eier\n– 2 Liter Milch\n– 1 Kilo Erdäpfel\n– 3 Paprika\n– 1 Becher Topfen', [
              EZ('Wie viele Eier soll Mama kaufen?', '6'),
              W('Wovon braucht Mama 2 Liter?', ['Milch', 'Topfen', 'Erdäpfel']),
              S('Auf dem Zettel stehen Äpfel.', false),
              W('Was kauft Mama in einem Becher?', ['Topfen', 'Milch', 'Eier']),
            ]),
            T('Stundenplan der 2c',
              'Montag: Deutsch – Mathematik – Turnen – Sachunterricht\nDienstag: Mathematik – Deutsch – Zeichnen – Musik\nMittwoch: Deutsch – Sachunterricht – Mathematik – Religion', [
              W('Was hat die 2c am Dienstag in der 1. Stunde?', ['Mathematik', 'Deutsch', 'Musik']),
              W('An welchem Tag hat die 2c Turnen?', ['am Montag', 'am Dienstag', 'am Mittwoch']),
              EZ('Wie viele Stunden Mathematik hat die 2c an diesen drei Tagen?', '3'),
              W('Was hat die 2c am Mittwoch in der letzten Stunde?', ['Religion', 'Mathematik', 'Deutsch']),
            ]),
          ],
        },
      ],
    });

    K2.push({
      id: 'l2-maerchen', titel: 'Märchen', symbol: '👑', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-maerchen-lesen', titel: 'Märchen lesen',
          aufgaben: [
            T('Rotkäppchen',
              'Es war einmal ein Mädchen, das trug immer eine rote Kappe. Darum nannten es alle Rotkäppchen. Eines Tages sollte es der kranken Großmutter Kuchen und Saft bringen. Die Großmutter wohnte mitten im Wald.\n\nIm Wald traf Rotkäppchen den Wolf. „Schau, wie schön die Blumen blühen!“, sagte der Wolf. Rotkäppchen lief vom Weg ab und pflückte einen Strauß. Inzwischen rannte der Wolf zum Haus der Großmutter. Er fraß sie auf und legte sich in ihr Bett.\n\nAls Rotkäppchen kam, fraß er auch das Mädchen. Dann schlief er ein und schnarchte laut. Ein Jäger hörte das Schnarchen. Er befreite Rotkäppchen und die Großmutter aus dem Bauch des Wolfes. Von da an blieb Rotkäppchen immer auf dem Weg.', [
              W('Warum heißt das Mädchen Rotkäppchen?', ['Es trägt eine rote Kappe.', 'Es hat rote Haare.', 'Es wohnt in einem roten Haus.']),
              W('Wohin soll Rotkäppchen gehen?', ['zur Großmutter', 'zum Jäger', 'in die Schule']),
              W('Was macht Rotkäppchen, während der Wolf zur Großmutter läuft?', ['Es pflückt Blumen.', 'Es schläft im Wald.', 'Es backt einen Kuchen.']),
              W('Wer rettet Rotkäppchen und die Großmutter?', ['ein Jäger', 'der Wolf', 'die Mutter']),
            ]),
            T('Der süße Brei',
              'Es war einmal ein armes Mädchen. Es lebte mit seiner Mutter allein, und oft hatten die beiden Hunger. Eines Tages schenkte ihm eine alte Frau im Wald ein Töpfchen. Sagte man: „Töpfchen, koche!“, dann kochte es süßen Hirsebrei. Sagte man: „Töpfchen, steh!“, dann hörte es wieder auf.\n\nNun hatten Mutter und Tochter immer genug zu essen. Einmal war das Mädchen nicht zu Hause. Die Mutter sagte: „Töpfchen, koche!“ Doch dann wusste sie die Worte zum Aufhören nicht mehr. Das Töpfchen kochte und kochte. Der Brei lief über den Herd, durch die Küche und hinaus auf die Straße.\n\nEndlich kam das Mädchen heim und rief: „Töpfchen, steh!“ Wer danach in die Stadt wollte, musste sich durch den Brei hindurchessen.', [
              W('Was schenkt die alte Frau dem Mädchen?', ['ein Töpfchen', 'einen Löffel', 'einen Korb']),
              W('Was muss man sagen, damit das Töpfchen aufhört?', ['„Töpfchen, steh!“', '„Töpfchen, koche!“', '„Töpfchen, danke!“']),
              W('Warum kocht das Töpfchen immer weiter?', ['Die Mutter weiß die Worte nicht mehr.', 'Das Mädchen will noch mehr Brei.', 'Das Töpfchen ist kaputt.']),
              S('Der Brei fließt bis auf die Straße.', true),
            ]),
            T('Die Bremer Stadtmusikanten',
              'Ein alter Esel konnte keine schweren Säcke mehr tragen. Sein Bauer wollte ihn nicht mehr haben. Da lief der Esel fort. Er wollte in Bremen Stadtmusikant werden. Unterwegs traf er einen alten Hund, eine alte Katze und einen Hahn. Auch sie wurden nicht mehr gebraucht. Alle zogen mit.\n\nAm Abend sahen sie im Wald ein Licht. Es kam aus einem Räuberhaus. Die Räuber saßen am Tisch und aßen. Da hatten die Tiere eine Idee. Der Hund stieg auf den Esel, die Katze auf den Hund und der Hahn ganz nach oben. Dann machten sie zusammen Musik: Der Esel schrie, der Hund bellte, die Katze miaute und der Hahn krähte.\n\nDie Räuber erschraken so sehr, dass sie davonliefen. Die vier Freunde aber blieben in dem Haus und lebten dort glücklich.', [
              EZ('Wie viele Tiere ziehen zusammen los?', '4'),
              W('Wohin wollen die Tiere?', ['nach Bremen', 'nach Wien', 'ans Meer']),
              W('Wer steht ganz oben?', ['der Hahn', 'der Esel', 'der Hund']),
              W('Warum laufen die Räuber davon?', ['Sie erschrecken über den Lärm.', 'Die Polizei kommt.', 'Es beginnt zu regnen.']),
            ]),
            T('Die Sterntaler',
              'Es war einmal ein armes Mädchen. Es hatte keine Eltern mehr und kein Zuhause. Es besaß nur die Kleider, die es anhatte, und ein Stück Brot.\n\nAuf seinem Weg traf es einen hungrigen Mann. Das Mädchen schenkte ihm sein Brot. Dann kam ein Kind, das am Kopf fror. Das Mädchen gab ihm seine Mütze. Einem anderen Kind schenkte es sein Jäckchen und noch einem sein Röckchen.\n\nAm Abend kam das Mädchen in einen dunklen Wald. Dort bat ein Kind um ein Hemd. Das Mädchen dachte: „Es ist dunkel, niemand sieht mich.“ Und es gab auch sein Hemd her.\n\nDa fielen plötzlich die Sterne vom Himmel und wurden zu glänzenden Goldtalern. Auf einmal hatte das Mädchen ein neues, feines Hemd an. Es sammelte die Taler ein und war sein Leben lang reich.', [
              W('Was verschenkt das Mädchen zuerst?', ['sein Brot', 'seine Mütze', 'sein Hemd']),
              W('Warum gibt das Mädchen im Wald auch sein Hemd her?', ['Es ist dunkel, und niemand sieht es.', 'Das Hemd ist ihm zu klein.', 'Es will ein neues Hemd kaufen.']),
              W('Was wird aus den Sternen?', ['Goldtaler', 'Schneeflocken', 'Blumen']),
              W('Wie ist das Mädchen?', ['gutherzig und hilfsbereit', 'geizig und böse', 'faul und frech']),
            ]),
          ],
        },
        {
          id: 'l2-maerchen-figuren', titel: 'Märchenfiguren',
          aufgaben: [
            W('Wer schläft hundert Jahre lang?', ['Dornröschen', 'Rotkäppchen', 'Schneewittchen']),
            W('Wer wohnt bei den sieben Zwergen?', ['Schneewittchen', 'Dornröschen', 'Aschenputtel']),
            W('Wer verliert auf der Stiege einen goldenen Schuh?', ['Aschenputtel', 'Rapunzel', 'Rotkäppchen']),
            W('Wer hat sehr lange Haare und wohnt in einem Turm?', ['Rapunzel', 'Schneewittchen', 'Gretel']),
            W('Wer will Rotkäppchen fressen?', ['der Wolf', 'der Fuchs', 'der Bär']),
            W('Wer findet im Wald ein Haus aus Lebkuchen?', ['Hänsel und Gretel', 'Schneewittchen und die Zwerge', 'Rotkäppchen und der Jäger']),
            W('Welches Tier wird im Märchen zu einem Königssohn?', ['ein Frosch', 'ein Hase', 'ein Igel']),
            W('Wer fragt: „Spieglein, Spieglein an der Wand …“?', ['die böse Königin', 'Schneewittchen', 'der Jäger']),
            W('In welchem Märchen steht ein Hahn auf einer Katze?', ['Die Bremer Stadtmusikanten', 'Rotkäppchen', 'Dornröschen']),
            S('In vielen Märchen können Tiere sprechen.', true),
            PA('Wer gehört zusammen? Verbinde.', [['Rotkäppchen', 'der Wolf'], ['Schneewittchen', 'die sieben Zwerge'], ['Hänsel', 'Gretel'], ['Dornröschen', 'die Dornenhecke']]),
            PA('Was gehört zu welchem Märchen? Verbinde.', [['Aschenputtel', 'ein goldener Schuh'], ['Schneewittchen', 'ein giftiger Apfel'], ['Rapunzel', 'ein hoher Turm'], ['Der süße Brei', 'ein Töpfchen']]),
          ],
        },
      ],
    });

    K2.push({
      id: 'l2-buecher', titel: 'Bücher', symbol: '📚', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-buecher-lesen', titel: 'Ein Buch genau ansehen',
          aufgaben: [
            T('Ein Igel im Schnee',
              'Vorne auf dem Buch steht:\n\nEin Igel im Schnee\nvon Lisa Berger\nmit Bildern von Paul Hahn\n\nHinten auf dem Buch steht:\n\nDer kleine Igel Stupsi kann einfach nicht einschlafen. Dabei ist doch schon Winter! Alle anderen Igel schlafen längst. Was wird Stupsi draußen im Schnee erleben?', [
              W('Wie heißt das Buch?', ['Ein Igel im Schnee', 'Lisa Berger', 'Stupsi']),
              W('Wer hat die Geschichte geschrieben?', ['Lisa Berger', 'Paul Hahn', 'Stupsi']),
              W('Was hat Paul Hahn gemacht?', ['die Bilder gemalt', 'die Geschichte geschrieben', 'das Buch verkauft']),
              W('Was ist Stupsis Problem?', ['Er kann nicht einschlafen.', 'Er hat Hunger.', 'Er hat sich verlaufen.']),
            ]),
            T('In der Schulbibliothek',
              'In unserer Schule gibt es eine Bibliothek. Jeden Mittwoch darf die 2a dorthin gehen.\n\nBei den Bilderbüchern und Geschichten stehen Bücher über Hexen, Piraten und Freunde. Im Regal für Sachbücher findest du Bücher über Tiere, Pflanzen und Fahrzeuge.\n\nWer ein Buch ausleihen will, zeigt seinen Leseausweis. Dann darf man das Buch zwei Wochen lang behalten. In der Bibliothek ist es leise, damit alle in Ruhe lesen können. Und natürlich gehen wir mit den Büchern vorsichtig um.', [
              EZ('Wie viele Wochen darfst du ein Buch behalten?', '2'),
              W('Wo stehen die Bücher über Tiere?', ['im Regal für Sachbücher', 'bei den Bilderbüchern', 'bei den Piratenbüchern']),
              S('In der Bibliothek darf man laut herumlaufen.', false),
              W('Was zeigst du, wenn du ein Buch ausleihen willst?', ['meinen Leseausweis', 'mein Zeugnis', 'meine Jause']),
            ]),
            T('Mein Lieblingsbuch',
              'Mein Lieblingsbuch heißt „Der Drache Fridolin“. Es ist von Anna Moser. Fridolin ist ein kleiner grüner Drache. Er kann kein Feuer spucken, nur Seifenblasen. Darüber lachen die anderen Drachen.\n\nAber dann kommt ein großer Brand im Wald. Fridolin bläst so viele Seifenblasen, dass das Feuer ausgeht. Jetzt lacht niemand mehr über ihn.\n\nDas Buch hat 48 Seiten und viele bunte Bilder. Ich habe es schon dreimal gelesen.', [
              W('Wie heißt das Lieblingsbuch?', ['Der Drache Fridolin', 'Anna Moser', 'Der große Brand']),
              W('Was kann Fridolin?', ['Seifenblasen blasen', 'Feuer spucken', 'sehr schnell fliegen']),
              EZ('Wie viele Seiten hat das Buch?', '48'),
              S('Am Ende lachen die anderen Drachen über Fridolin.', false),
            ]),
          ],
        },
        {
          id: 'l2-buecher-begriffe', titel: 'Rund ums Buch',
          aufgaben: [
            W('Wie nennt man den Namen eines Buches?', ['Titel', 'Seite', 'Regal']),
            W('Wie nennt man eine Frau, die Bücher schreibt?', ['Autorin', 'Leserin', 'Verkäuferin']),
            W('Wie nennt man jemanden, der die Bilder für ein Buch malt?', ['Illustrator', 'Bibliothekar', 'Briefträger']),
            W('Wo kannst du Bücher ausleihen?', ['in der Bücherei', 'in der Apotheke', 'in der Trafik']),
            W('Was ist ein Sachbuch?', ['ein Buch, das Wissen erklärt', 'ein Buch mit erfundenen Geschichten', 'ein Buch ganz ohne Text']),
            W('Was steht meistens hinten auf einem Buch?', ['ein kurzer Text über den Inhalt', 'das Ende der Geschichte', 'alle Seitenzahlen']),
            W('Wozu brauchst du ein Lesezeichen?', ['damit du die Seite wiederfindest', 'damit das Buch gut riecht', 'damit das Buch schneller trocknet']),
            W('Was zeigt dir die Seitenzahl?', ['auf welcher Seite du gerade bist', 'wie alt das Buch ist', 'wie viel das Buch kostet']),
            SO('Wie leihst du ein Buch aus? Bring in die richtige Reihenfolge.', ['ein Buch aussuchen', 'das Buch mit dem Leseausweis ausleihen', 'das Buch zu Hause lesen', 'das Buch zurückbringen']),
            ZO('Sachbuch oder Geschichte? Sortiere.', ['Sachbuch', 'Geschichte'], [['Alles über Dinosaurier', 'Sachbuch'], ['Wie fährt ein Zug?', 'Sachbuch'], ['Das Leben der Bienen', 'Sachbuch'], ['Der Drache, der nicht fliegen wollte', 'Geschichte'], ['Mia und das Zauberpony', 'Geschichte'], ['Abenteuer auf der Pirateninsel', 'Geschichte']]),
            ZO('Sachbuch oder Geschichte? Sortiere.', ['Sachbuch', 'Geschichte'], [['Unser Körper', 'Sachbuch'], ['Pflanzen im Garten', 'Sachbuch'], ['Feuerwehrautos erklärt', 'Sachbuch'], ['Die freche Hexe Wanda', 'Geschichte'], ['Ein Gespenst im Klassenzimmer', 'Geschichte'], ['Tropfi und der Zauberstein', 'Geschichte']]),
            S('Ein Buch, das erklärt, wie Pferde leben, ist ein Sachbuch.', true),
          ],
        },
      ],
    });

    K2.push({
      id: 'l2-knobeln', titel: 'Knobeln mit Wörtern', symbol: '🧩', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l2-knobeln-wer', titel: 'Wer ist wer?',
          aufgaben: [
            T('Wer hat welches Haustier?',
              'Mia, Ben und Lea haben je ein Haustier: einen Hund, eine Katze und einen Hasen.\n\nMia hat keinen Hund und keine Katze.\nBen hat keinen Hund.', [
              W('Welches Tier hat Mia?', ['einen Hasen', 'einen Hund', 'eine Katze']),
              W('Welches Tier hat Ben?', ['eine Katze', 'einen Hund', 'einen Hasen']),
              W('Wer hat den Hund?', ['Lea', 'Mia', 'Ben']),
            ]),
            T('Wer wohnt im roten Haus?',
              'Glutti, Tropfi und Knospi wohnen in drei Häusern: in einem roten, einem blauen und einem gelben Haus.\n\nTropfi wohnt im blauen Haus.\nGlutti wohnt nicht im gelben Haus.', [
              W('Wer wohnt im roten Haus?', ['Glutti', 'Tropfi', 'Knospi']),
              W('In welchem Haus wohnt Knospi?', ['im gelben Haus', 'im roten Haus', 'im blauen Haus']),
            ]),
            T('Wer ist am größten?',
              'Ali ist größer als Tim.\nTim ist größer als Emma.', [
              W('Wer ist am größten?', ['Ali', 'Tim', 'Emma']),
              W('Wer ist am kleinsten?', ['Emma', 'Tim', 'Ali']),
              SO('Ordne von groß nach klein.', ['Ali', 'Tim', 'Emma']),
            ]),
            T('Wer sitzt wo?',
              'Jonas, Sara und Elif sitzen nebeneinander auf einer Bank.\n\nSara sitzt in der Mitte.\nJonas sitzt links von Sara.', [
              W('Wer sitzt ganz rechts?', ['Elif', 'Jonas', 'Sara']),
              W('Wer sitzt ganz links?', ['Jonas', 'Sara', 'Elif']),
            ]),
            T('Wer isst was?',
              'Zur Jause gibt es eine Semmel, einen Apfel und eine Banane. Lena, Noah und Paul nehmen sich je eines davon.\n\nLena mag kein Obst.\nNoah isst keinen Apfel.', [
              W('Was isst Lena?', ['die Semmel', 'den Apfel', 'die Banane']),
              W('Wer isst den Apfel?', ['Paul', 'Noah', 'Lena']),
            ]),
          ],
        },
        {
          id: 'l2-knobeln-wortspiele', titel: 'Wortspielereien',
          aufgaben: [
            TEEK('1. Man kann darauf sitzen. 2. Dort kann man Geld holen.', ['Bank', 'Sessel', 'Kassa']),
            TEEK('1. Es wächst am Baum. 2. Es ist eine Seite aus Papier.', ['Blatt', 'Ast', 'Heft']),
            TEEK('1. Damit klopft man. 2. Er wächst an deinem Finger.', ['Nagel', 'Hammer', 'Ring']),
            TEEK('1. Sie ist ein Obst. 2. Sie leuchtet in der Lampe.', ['Birne', 'Kerze', 'Kirsche']),
            TEEK('1. Darin wohnt ein König. 2. Damit sperrt man ein Fahrrad ab.', ['Schloss', 'Burg', 'Kette']),
            W('Welches Tier steckt im Wort „Haselnuss“?', ['Hase', 'Igel', 'Maus']),
            W('Welches Tier steckt im Wort „Saal“?', ['Aal', 'Hai', 'Wal']),
            W('Welches Tier steckt im Wort „Kamelie“?', ['Kamel', 'Hai', 'Elch']),
            W('Welches Wort heißt rückwärts gelesen genau gleich?', ['Uhu', 'Hund', 'Kuh']),
            W('Lies „Leben“ rückwärts. Welches Wort entsteht?', ['Nebel', 'Nabel', 'Leben']),
            W('Lies „Tor“ rückwärts. Welches Wort entsteht?', ['rot', 'Rat', 'Ort']),
            SO('Bilde eine Wortkette: Das Ende eines Wortes ist der Anfang vom nächsten.', ['Haustür', 'Türschloss', 'Schlossgarten', 'Gartenzaun']),
            SO('Bilde eine Wortkette: Das Ende eines Wortes ist der Anfang vom nächsten.', ['Apfelbaum', 'Baumhaus', 'Hausschuh', 'Schuhschrank']),
            SO('Bilde eine Wortkette: Das Ende eines Wortes ist der Anfang vom nächsten.', ['Wasserball', 'Ballspiel', 'Spielplatz', 'Platzregen']),
          ],
        },
      ],
    });

    // ---------- Klasse 3 ----------
    const TA = (auszug, optionen) => W('Lies: ' + auszug + ' Welche Textart ist das?', optionen);
    const BESCHR = (text, optionen) => W('Welches Bild passt zur Beschreibung? ' + text, optionen);

    K3.push({
      id: 'l3-diagramme', titel: 'Diagramme und Tabellen', symbol: '📊', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-diagramme-bilder', titel: 'Bilddiagramme lesen',
          aufgaben: [
            T('Lieblingssport der 3a',
              'Jedes Kind der 3a durfte einmal abstimmen. Jedes 🟦 steht für 2 Kinder.\n\nFußball: 🟦🟦🟦🟦\nSchwimmen: 🟦🟦🟦\nTurnen: 🟦🟦\nReiten: 🟦\nTanzen: 🟦🟦', [
              EZ('Wie viele Kinder mögen Fußball am liebsten?', '8'),
              EZ('Wie viele Kinder mögen Schwimmen am liebsten?', '6'),
              W('Welche zwei Sportarten sind gleich beliebt?', ['Turnen und Tanzen', 'Fußball und Schwimmen', 'Reiten und Turnen']),
              EZ('Wie viele Kinder gehen in die 3a?', '24'),
            ]),
            T('Lesemonat der 3b',
              'Die 3b hat im November gezählt, wie viele Bücher sie gelesen hat. Jedes 📕 steht für 5 Bücher.\n\n1. Woche: 📕📕\n2. Woche: 📕📕📕\n3. Woche: 📕📕📕📕📕\n4. Woche: 📕📕📕📕', [
              EZ('Wie viele Bücher wurden in der 1. Woche gelesen?', '10'),
              W('In welcher Woche wurden die meisten Bücher gelesen?', ['in der 3. Woche', 'in der 4. Woche', 'in der 2. Woche']),
              EZ('Wie viele Bücher waren es in der 4. Woche?', '20'),
              EZ('Wie viele Bücher hat die 3b im ganzen Monat gelesen?', '70'),
            ]),
            T('Besuch im Freibad',
              'So viele Menschen waren am Wochenende im Freibad. Jedes 🟦 steht für 100 Menschen.\n\nSamstag Vormittag: 🟦🟦\nSamstag Nachmittag: 🟦🟦🟦🟦🟦\nSonntag Vormittag: 🟦🟦🟦\nSonntag Nachmittag: 🟦🟦🟦🟦🟦🟦', [
              EZ('Wie viele Menschen waren am Samstag am Vormittag im Freibad?', '200'),
              W('Wann waren die meisten Menschen im Freibad?', ['am Sonntag am Nachmittag', 'am Samstag am Nachmittag', 'am Sonntag am Vormittag']),
              EZ('Wie viele Menschen waren am Sonntag insgesamt im Freibad?', '900'),
              W('Wann war das Freibad an beiden Tagen voller?', ['am Nachmittag', 'am Vormittag']),
            ]),
            T('Temperatur am Morgen',
              'Die 3c misst eine Woche lang jeden Morgen um 8 Uhr die Temperatur vor der Schule.\n\nMontag: 4 Grad\nDienstag: 6 Grad\nMittwoch: 2 Grad\nDonnerstag: 0 Grad\nFreitag: 3 Grad', [
              W('An welchem Tag war es am kältesten?', ['am Donnerstag', 'am Mittwoch', 'am Montag']),
              W('An welchem Tag war es am wärmsten?', ['am Dienstag', 'am Montag', 'am Freitag']),
              EZ('Um wie viele Grad war es am Dienstag wärmer als am Montag?', '2'),
              S('Am Freitag war es wärmer als am Mittwoch.', true),
            ]),
          ],
        },
        {
          id: 'l3-diagramme-tabellen', titel: 'Tabellen lesen',
          aufgaben: [
            T('Tiere aus dem Wald',
              'Tier – Länge – Gewicht\n\nIgel – etwa 25 cm – etwa 1 kg\nFuchs – etwa 70 cm – etwa 7 kg\nDachs – etwa 75 cm – etwa 12 kg\nReh – etwa 120 cm – etwa 20 kg\n\nDie Länge ist ohne Schwanz gemessen.', [
              W('Welches Tier ist am schwersten?', ['das Reh', 'der Dachs', 'der Fuchs']),
              W('Welches Tier ist am kürzesten?', ['der Igel', 'der Fuchs', 'der Dachs']),
              EZ('Um wie viele Kilogramm ist der Dachs schwerer als der Fuchs?', '5'),
              S('Der Fuchs ist länger als der Dachs.', false),
            ]),
            T('Öffnungszeiten der Stadtbücherei',
              'Montag: geschlossen\nDienstag: 9 bis 12 Uhr und 14 bis 18 Uhr\nMittwoch: 14 bis 18 Uhr\nDonnerstag: 9 bis 12 Uhr und 14 bis 19 Uhr\nFreitag: 9 bis 12 Uhr\nSamstag: 9 bis 12 Uhr\nSonntag: geschlossen', [
              W('An welchem Tag ist die Bücherei am längsten offen?', ['am Donnerstag', 'am Dienstag', 'am Freitag']),
              W('Kannst du am Mittwoch um 10 Uhr Bücher ausleihen?', ['Nein, da ist noch geschlossen.', 'Ja, da ist offen.']),
              W('An welchen Tagen ist die Bücherei den ganzen Tag geschlossen?', ['am Montag und am Sonntag', 'am Samstag und am Sonntag', 'nur am Sonntag']),
              EZ('Bis wie viel Uhr ist die Bücherei am Donnerstag offen?', '19'),
            ]),
            T('Preisliste am Schulbuffet',
              'Semmel mit Käse: 1,80 €\nVollkornweckerl mit Schinken: 2,20 €\nApfel: 0,50 €\nJoghurt: 1,20 €\nKakao: 1,00 €\nWasser: 0,80 €', [
              W('Was ist am teuersten?', ['das Vollkornweckerl mit Schinken', 'die Semmel mit Käse', 'das Joghurt']),
              W('Was kostet ein Kakao?', ['1,00 €', '0,80 €', '1,20 €']),
              W('Sara hat 2 €. Was kann sie sich davon kaufen?', ['eine Semmel mit Käse', 'ein Vollkornweckerl mit Schinken', 'zwei Joghurts']),
              W('Was kosten ein Apfel und ein Wasser zusammen?', ['1,30 €', '1,20 €', '1,50 €']),
            ]),
          ],
        },
      ],
    });

    K3.push({
      id: 'l3-maerchen', titel: 'Märchen', symbol: '🐸', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-maerchen-lesen', titel: 'Märchen lesen',
          aufgaben: [
            T('Frau Holle',
              'Eine Witwe hatte zwei Töchter. Die eine war fleißig, die andere faul. Die Mutter mochte die faule Tochter lieber. Die fleißige musste die ganze Arbeit machen.\n\nEines Tages fiel der fleißigen Tochter die Spule in den Brunnen. Voller Angst sprang sie hinterher und erwachte auf einer schönen Wiese. Dort rief ein Ofen voller Brot: „Zieh mich heraus, sonst verbrenne ich!“ Das Mädchen holte die Brote heraus. Ein Apfelbaum rief: „Schüttle mich!“ Auch das tat sie.\n\nSo kam sie zum Haus der Frau Holle. Dort schüttelte das Mädchen jeden Tag die Betten kräftig aus. Dann schneite es auf der Erde. Als das Mädchen wieder nach Hause wollte, regnete es Gold auf sie herab. Seitdem hieß sie Goldmarie.\n\nNun sprang auch die faule Schwester in den Brunnen. Doch sie half weder dem Ofen noch dem Baum. Auch bei Frau Holle war sie bald faul. Zum Abschied wurde sie mit schwarzem Pech übergossen. Das klebte ihr ganzes Leben an ihr. Man nannte sie Pechmarie.', [
              W('Warum springt die fleißige Tochter in den Brunnen?', ['Ihre Spule ist hineingefallen.', 'Sie will darin baden.', 'Sie sucht ihre Schwester.']),
              W('Was passiert auf der Erde, wenn das Mädchen die Betten schüttelt?', ['Es schneit.', 'Es regnet.', 'Es blitzt.']),
              W('Wem hilft die faule Tochter auf der Wiese?', ['niemandem', 'nur dem Ofen', 'nur dem Apfelbaum']),
              W('Was will das Märchen zeigen?', ['Fleiß und Hilfsbereitschaft werden belohnt.', 'Wer faul ist, wird reich.', 'Man soll nie in einen Brunnen schauen.']),
            ]),
            T('Der Froschkönig',
              'Eine Königstochter spielte gern mit ihrer goldenen Kugel am Brunnen. Eines Tages fiel die Kugel ins tiefe Wasser. Die Prinzessin weinte laut. Da streckte ein Frosch seinen Kopf aus dem Wasser. „Ich hole dir die Kugel“, sagte er, „wenn ich dein Freund sein darf. Ich möchte von deinem Tellerchen essen und in deinem Bettchen schlafen.“ Die Prinzessin versprach alles. Doch kaum hatte sie die Kugel, lief sie davon.\n\nAm nächsten Tag klopfte der Frosch an die Schlosstür. Der König sagte streng: „Was du versprochen hast, musst du auch halten.“ So durfte der Frosch neben der Prinzessin essen. Dann wollte er auch in ihr Bett. Da wurde die Prinzessin wütend und warf ihn an die Wand.\n\nIm selben Augenblick wurde aus dem Frosch ein Königssohn. Eine böse Hexe hatte ihn verzaubert. Nun war der Zauber gebrochen. Später feierten die beiden Hochzeit.', [
              W('Was fällt der Prinzessin in den Brunnen?', ['ihre goldene Kugel', 'ihre Krone', 'ihr Ring']),
              W('Was verspricht die Prinzessin dem Frosch?', ['dass er ihr Freund sein darf', 'dass sie ihm Gold schenkt', 'dass sie ihn im Teich besucht']),
              W('Was sagt der König zu seiner Tochter?', ['Versprechen muss man halten.', 'Frösche gehören in den Teich.', 'Du darfst ihn wegschicken.']),
              W('Wer hatte den Königssohn verzaubert?', ['eine böse Hexe', 'der König', 'die Prinzessin']),
            ]),
            T('Das hässliche Entlein',
              'Dieses Märchen hat Hans Christian Andersen erfunden.\n\nAuf einem Bauernhof brütete eine Entenmutter ihre Eier aus. Aus einem besonders großen Ei schlüpfte ein graues, plumpes Küken. Es sah ganz anders aus als seine Geschwister. „Wie hässlich!“, riefen die anderen Tiere. Sie lachten das Entlein aus und hackten nach ihm.\n\nTraurig lief das Entlein davon. Es kam zu Wildenten, zu einer alten Frau und in einen Sumpf. Überall war es allein. Einmal sah es am Himmel wunderschöne weiße Vögel mit langen Hälsen. Es wünschte sich, so zu sein wie sie.\n\nDer Winter war hart und kalt. Doch das Entlein überlebte. Im Frühling breitete es seine Flügel aus und flog zu einem Teich. Dort schwammen die weißen Vögel. Das Entlein beugte den Kopf und sah sein Spiegelbild im Wasser. Es war kein graues Entlein mehr. Es war ein prächtiger Schwan! Die anderen Schwäne begrüßten ihn freundlich.', [
              W('Warum wird das Entlein ausgelacht?', ['Es sieht anders aus als die anderen.', 'Es kann nicht schwimmen.', 'Es ist sehr frech.']),
              W('Welche Jahreszeit ist für das Entlein besonders schwer?', ['der Winter', 'der Sommer', 'der Herbst']),
              W('Was erkennt das Entlein im Wasser?', ['dass es ein Schwan geworden ist', 'dass ein Fisch unter ihm schwimmt', 'dass es eine Krone trägt']),
              W('Wer hat dieses Märchen erfunden?', ['Hans Christian Andersen', 'die Brüder Grimm', 'die Entenmutter']),
            ]),
          ],
        },
        {
          id: 'l3-maerchen-merkmale', titel: 'Märchenmerkmale',
          aufgaben: [
            W('Wie beginnen viele Märchen?', ['„Es war einmal …“', '„Gestern um 8 Uhr …“', '„Du brauchst: …“']),
            W('Wie enden viele Märchen?', ['„… und wenn sie nicht gestorben sind, dann leben sie noch heute.“', '„… Viele Grüße, dein Jonas“', '„… Guten Appetit!“']),
            W('Welche Zahlen kommen in Märchen besonders oft vor?', ['3, 7 und 12', '5, 10 und 100', '2, 4 und 8']),
            W('Wie sind die Figuren im Märchen meistens?', ['entweder sehr gut oder sehr böse', 'alle gleich nett', 'alle ein bisschen böse']),
            W('Wann und wo spielen Märchen?', ['irgendwann und irgendwo, nicht genau bestimmt', 'an einem genauen Tag in einer echten Stadt', 'immer in der Zukunft']),
            W('Wie gehen Märchen meistens aus?', ['Das Gute gewinnt.', 'Das Böse gewinnt.', 'Niemand gewinnt.']),
            W('Wer hat vor etwa 200 Jahren viele Märchen gesammelt und aufgeschrieben?', ['die Brüder Grimm', 'zwei Ärzte aus Wien', 'zwei Bäcker aus Salzburg']),
            W('Was ist eine typische Märchenfigur?', ['eine Fee', 'eine Polizistin', 'eine Pilotin']),
            S('In Märchen gibt es oft Zauberei.', true),
            S('Märchen erzählen von Dingen, die wirklich so passiert sind.', false),
            MK('Tippe alle Märchenwesen an.', 'Im Wald trafen die Kinder eine Fee, einen Bäcker, einen Zwerg und eine Hexe.', ['Fee', 'Zwerg', 'Hexe']),
            ZO('Passt das zu einem Märchen? Sortiere.', ['passt', 'passt nicht'], [['eine Hexe', 'passt'], ['ein sprechender Frosch', 'passt'], ['ein Zauberspruch', 'passt'], ['ein Handy', 'passt nicht'], ['ein genaues Datum', 'passt nicht'], ['eine Bushaltestelle', 'passt nicht']]),
            PA('Welcher Zauberspruch gehört zu welchem Märchen? Verbinde.', [['„Töpfchen, koche!“', 'Der süße Brei'], ['„Spieglein, Spieglein an der Wand …“', 'Schneewittchen'], ['„Rapunzel, lass dein Haar herunter!“', 'Rapunzel']]),
          ],
        },
      ],
    });

    K3.push({
      id: 'l3-textarten', titel: 'Textarten', symbol: '📄', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-textarten-lesen', titel: 'Witz, Lexikon, Anleitung, Steckbrief',
          aufgaben: [
            T('Witzecke',
              '1. Die Lehrerin fragt: „Was ist noch flüssiger als Wasser?“ Paul ruft: „Hausübungen! Die sind überflüssig!“\n\n2. Ein kleiner Igel geht in der Nacht spazieren. Plötzlich stößt er an einen Kaktus. „Oh, Entschuldigung, Mama!“, sagt der Igel.\n\n3. Der Lehrer fragt: „Wie viele Jahreszeiten gibt es?“ Tim antwortet: „Zwei: Ferien und Schule!“', [
              W('Welche Textart ist das?', ['Witze', 'ein Steckbrief', 'eine Anleitung']),
              W('Mit welchen Wörtern spielt der erste Witz?', ['flüssig und überflüssig', 'Wasser und Wüste', 'Haus und Maus']),
              W('Warum sagt der Igel „Mama“ zum Kaktus?', ['Der Kaktus hat Stacheln wie ein Igel.', 'Der Kaktus ist sehr groß.', 'Der Igel hat großen Hunger.']),
              W('Welche zwei „Jahreszeiten“ nennt Tim?', ['Ferien und Schule', 'Sommer und Winter', 'Frühling und Herbst']),
            ]),
            T('Marienkäfer',
              'Marienkäfer, der\n\nKleiner, runder Käfer mit sechs Beinen. Bei uns ist der Siebenpunkt-Marienkäfer am häufigsten. Er hat rote Flügeldecken mit sieben schwarzen Punkten. Die Zahl der Punkte verrät nicht, wie alt ein Marienkäfer ist.\n\nNahrung: vor allem Blattläuse. Darum freuen sich Gärtnerinnen und Gärtner über Marienkäfer.\n\nFeinde: Vögel. Bei Gefahr gibt der Käfer eine gelbe, bittere Flüssigkeit ab. Dann lassen ihn die Feinde in Ruhe.\n\nWinter: Viele Marienkäfer überwintern in Gruppen, versteckt unter Laub oder in Mauerritzen.', [
              W('Welche Textart ist das?', ['ein Lexikon-Eintrag', 'ein Witz', 'eine Anleitung']),
              EZ('Wie viele Punkte hat der Siebenpunkt-Marienkäfer?', '7'),
              W('Warum freuen sich Gärtner über Marienkäfer?', ['Sie fressen Blattläuse.', 'Sie fressen Schnecken.', 'Sie lockern die Erde.']),
              S('An den Punkten erkennt man, wie alt ein Marienkäfer ist.', false),
            ]),
            T('Ochs am Berg',
              'Spielanleitung: Ochs am Berg\n\nMitspielende: ab 4 Kinder\nOrt: Turnsaal, Garten oder Schulhof\n\n1. Ein Kind ist der Ochs. Es stellt sich an eine Wand und dreht den anderen den Rücken zu.\n\n2. Die anderen Kinder stellen sich etwa 15 Meter entfernt in einer Reihe auf.\n\n3. Der Ochs ruft: „Ochs am Berg, eins, zwei, drei!“ Währenddessen schleichen die anderen nach vorne.\n\n4. Bei „drei“ dreht sich der Ochs schnell um. Jetzt müssen alle wie Statuen stehen bleiben.\n\n5. Wer sich noch bewegt, muss zurück an den Start.\n\nZiel: Wer zuerst die Wand berührt, gewinnt und ist in der nächsten Runde der Ochs.', [
              W('Welche Textart ist das?', ['eine Anleitung', 'ein Lexikon-Eintrag', 'ein Steckbrief']),
              W('Was ruft der Ochs?', ['„Ochs am Berg, eins, zwei, drei!“', '„Fangen, los!“', '„Achtung, fertig, los!“']),
              W('Was passiert mit einem Kind, das sich noch bewegt?', ['Es muss zurück an den Start.', 'Es hat gewonnen.', 'Es wird sofort der Ochs.']),
              EZ('Ab wie vielen Kindern kann man das Spiel spielen?', '4'),
            ]),
            T('Steckbrief: Alpenmurmeltier',
              'Tiergruppe: Säugetiere (Nagetiere)\nGröße: etwa 50 Zentimeter, dazu ein buschiger Schwanz\nGewicht: im Herbst bis zu 6 Kilogramm, im Frühling viel weniger\nLebensraum: Bergwiesen in den Alpen, oberhalb der Waldgrenze\nNahrung: Gräser, Kräuter und Blüten\nWohnung: Bau unter der Erde mit vielen Gängen\nWinter: etwa sechs Monate Winterschlaf\nBesonderheit: Droht Gefahr, warnt ein Murmeltier die anderen mit einem lauten Pfiff.', [
              W('Welche Textart ist das?', ['ein Steckbrief', 'ein Witz', 'ein Märchen']),
              W('Warum ist das Murmeltier im Frühling leichter als im Herbst?', ['Es hat im Winterschlaf nichts gegessen.', 'Es hat im Frühling zu viel gespielt.', 'Es verliert im Frühling seinen Schwanz.']),
              W('Wie warnt ein Murmeltier die anderen?', ['mit einem lauten Pfiff', 'mit einem Klopfen', 'mit einem Brummen']),
              EZ('Wie viele Monate dauert der Winterschlaf ungefähr?', '6'),
            ]),
          ],
        },
        {
          id: 'l3-textarten-erkennen', titel: 'Welche Textart ist das?',
          aufgaben: [
            TA('„Sagt die Null zur Acht: ‚Schöner Gürtel!‘“', ['Witz', 'Lexikon-Eintrag', 'Anleitung', 'Steckbrief']),
            TA('„Fuchs, der: Raubtier mit rotbraunem Fell und buschigem Schwanz. Lebt in Wäldern und am Stadtrand. Nahrung: Mäuse, Käfer, Früchte.“', ['Lexikon-Eintrag', 'Witz', 'Einladung', 'Gedicht']),
            TA('„Name: Zappel. Alter: 8 Jahre. Lieblingsessen: Blitzkekse. Hobby: Wettrennen.“', ['Steckbrief', 'Anleitung', 'Witz', 'Märchen']),
            TA('„Du brauchst: Papier, Schere, Kleber. 1. Schneide einen Kreis aus. 2. Falte ihn in der Mitte.“', ['Anleitung', 'Steckbrief', 'Lexikon-Eintrag', 'Brief']),
            TA('„Liebe Oma! Danke für das tolle Buch. Ich lese jeden Abend darin. Bussi, deine Hanna“', ['Brief', 'Lexikon-Eintrag', 'Anleitung', 'Witz']),
            TA('„Komm zu meiner Geburtstagsfeier! Wann? Am Samstag um 15 Uhr. Wo? Bei mir zu Hause.“', ['Einladung', 'Steckbrief', 'Witz', 'Lexikon-Eintrag']),
            TA('„Die Lehrerin fragt: ‚Wie heißt die Mehrzahl von Baum?‘ Max sagt: ‚Wald!‘“', ['Witz', 'Rezept', 'Brief', 'Steckbrief']),
            W('Woran erkennst du einen Steckbrief?', ['kurze Angaben, zum Beispiel Name, Größe und Nahrung', 'eine lustige Pointe am Schluss', 'nummerierte Arbeitsschritte']),
            W('Woran erkennst du eine Anleitung?', ['Material und Schritte, die man der Reihe nach macht', 'Reime und Strophen', 'ein Stichwort mit einer kurzen Erklärung']),
            W('Woran erkennst du einen Lexikon-Eintrag?', ['Ein Stichwort wird kurz und sachlich erklärt.', 'Er endet mit einer lustigen Pointe.', 'Er beginnt mit „Es war einmal“.']),
            W('Was braucht jeder gute Witz?', ['eine überraschende Pointe', 'eine Liste mit Zutaten', 'ein Inhaltsverzeichnis']),
            ZO('Wozu liest du diesen Text? Sortiere.', ['zum Lachen', 'zum Nachschlagen', 'zum Basteln'], [['Witzebuch', 'zum Lachen'], ['Scherzfragen', 'zum Lachen'], ['Lexikon', 'zum Nachschlagen'], ['Wörterbuch', 'zum Nachschlagen'], ['Bastelanleitung', 'zum Basteln'], ['Faltanleitung für Papierflieger', 'zum Basteln']]),
          ],
        },
      ],
    });

    K3.push({
      id: 'l3-bibliothek', titel: 'Bibliothek und Bücher', symbol: '📚', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-bibliothek-lesen', titel: 'Klappentext und Inhaltsverzeichnis',
          aufgaben: [
            T('Der Klappentext',
              'Hinten auf dem Buch „Das Geheimnis der alten Mühle“ steht:\n\nIn den Sommerferien besucht Nina ihren Opa auf dem Land. Hinter seinem Haus steht eine alte Mühle. Nachts flackert dort ein Licht. Dabei wohnt doch schon seit vielen Jahren niemand mehr in der Mühle! Gemeinsam mit Emil, dem Nachbarsbuben, will Nina herausfinden, was dort vor sich geht.\n\nEin spannendes Abenteuer für Kinder ab 8 Jahren.', [
              W('Wozu dient ein Klappentext?', ['Er macht neugierig auf das Buch.', 'Er verrät das Ende der Geschichte.', 'Er zählt alle Seiten auf.']),
              W('Wo verbringt Nina die Ferien?', ['bei ihrem Opa auf dem Land', 'am Meer', 'in einem Zeltlager']),
              W('Was ist an der Mühle seltsam?', ['Nachts flackert dort ein Licht.', 'Sie dreht sich ohne Wind.', 'Sie ist ganz neu.']),
              EZ('Ab wie vielen Jahren ist das Buch gedacht?', '8'),
            ]),
            T('Das Inhaltsverzeichnis',
              'Das Geheimnis der alten Mühle\n\n1. Ankunft bei Opa – Seite 5\n2. Ein Licht in der Nacht – Seite 14\n3. Emil – Seite 23\n4. Spuren im Mehlstaub – Seite 31\n5. Der geheime Gang – Seite 42\n6. Das Rätsel ist gelöst – Seite 55', [
              EZ('Wie viele Kapitel hat das Buch?', '6'),
              EZ('Auf welcher Seite beginnt das Kapitel „Emil“?', '23'),
              W('In welchem Kapitel erfährt man wohl, wer hinter dem Licht steckt?', ['Das Rätsel ist gelöst', 'Ankunft bei Opa', 'Emil']),
              EZ('Wie viele Seiten hat das 1. Kapitel?', '9'),
            ]),
            T('Ordnung in der Bücherei',
              'In der Bücherei hat jedes Buch seinen Platz. Auf dem Buchrücken klebt ein kleines Schild. Darauf steht die Signatur. Sie zeigt, wo das Buch im Regal steht.\n\nGeschichten sind nach dem Nachnamen der Autorin oder des Autors geordnet, also nach dem ABC. Ein Buch von Anna Huber steht deshalb vor einem Buch von Max Wagner.\n\nSachbücher stehen nach Themen geordnet: Tiere, Technik, Länder, Sport und so weiter.\n\nFindest du ein Buch nicht, kannst du am Computer der Bücherei suchen oder die Bibliothekarin fragen.', [
              W('Wo klebt das Schild mit der Signatur?', ['auf dem Buchrücken', 'auf der ersten Seite', 'auf dem Regal']),
              W('Wonach sind Geschichten geordnet?', ['nach dem Nachnamen der Autorin oder des Autors', 'nach der Farbe des Buches', 'nach der Zahl der Seiten']),
              W('Welches Buch steht am weitesten vorne?', ['ein Buch von Lisa Berger', 'ein Buch von Tom Ziegler', 'ein Buch von Eva Moser']),
              W('Wie sind Sachbücher geordnet?', ['nach Themen', 'nach dem Vornamen', 'nach dem Alter']),
            ]),
          ],
        },
        {
          id: 'l3-bibliothek-ordnen', titel: 'Bücher ordnen und finden',
          aufgaben: [
            SO('Stelle die Bücher ins Regal: nach dem Nachnamen, von A bis Z.', ['Zoe Bauer', 'Max Fuchs', 'Ida Lang', 'Ben Novak', 'Ali Weber']),
            SO('Stelle die Bücher ins Regal: nach dem Nachnamen, von A bis Z.', ['Ben Hofer', 'Uwe Huber', 'Ida Kern', 'Ali Koller', 'Eva Kunz']),
            W('Ein Buch heißt „Alles über Vulkane“. In welches Regal gehört es?', ['Sachbücher: Erde und Natur', 'Märchen', 'Gedichte']),
            W('Du suchst ein Buch über Fußball. Wo schaust du nach?', ['bei den Sachbüchern zum Thema Sport', 'bei den Gedichten', 'bei den Märchen']),
            W('Was ist eine Bibliothekarin?', ['eine Frau, die in der Bücherei arbeitet', 'eine Frau, die Bücher druckt', 'eine Frau, die Bilder malt']),
            W('Was ist ein Klappentext?', ['ein kurzer Text über den Inhalt, meist hinten am Buch', 'das letzte Kapitel eines Buches', 'eine Liste aller Kapitel']),
            W('Was findest du im Inhaltsverzeichnis?', ['die Kapitel mit ihren Seitenzahlen', 'den Preis des Buches', 'die Adresse der Autorin']),
            W('Was bedeutet „Leihfrist“?', ['die Zeit, bis du das Buch zurückbringen musst', 'die Zeit, die du für eine Seite brauchst', 'der Preis für ein neues Buch']),
            W('Warum soll man in der Bücherei leise sein?', ['damit andere in Ruhe lesen können', 'damit die Bücher nicht aufwachen', 'weil es sonst dunkel wird']),
            ZO('In welches Regal gehört das Buch?', ['Tiere', 'Technik', 'Länder'], [['Das Leben der Wölfe', 'Tiere'], ['Pferde richtig pflegen', 'Tiere'], ['Wie fliegt ein Flugzeug?', 'Technik'], ['Roboter selbst bauen', 'Technik'], ['Eine Reise durch Italien', 'Länder'], ['Japan entdecken', 'Länder']]),
            S('Ein Buch von Mia Weber steht im Regal vor einem Buch von Ben Novak.', false),
          ],
        },
      ],
    });

    K3.push({
      id: 'l3-logicals', titel: 'Logicals', symbol: '🔍', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-logicals-loesen', titel: 'Logicals lösen',
          aufgaben: [
            T('Die neuen Fahrräder',
              'Lena, Paul und Mira haben neue Fahrräder: ein rotes, ein grünes und ein blaues. Die drei wohnen in der Gartengasse, in der Bergstraße und am Bachweg.\n\n1. Mira wohnt in der Bergstraße.\n2. Lena wohnt nicht in der Gartengasse.\n3. Das Kind aus der Gartengasse fährt ein blaues Fahrrad.\n4. Mira fährt kein rotes Fahrrad.', [
              W('Wer fährt das blaue Fahrrad?', ['Paul', 'Lena', 'Mira']),
              W('Wo wohnt Lena?', ['am Bachweg', 'in der Gartengasse', 'in der Bergstraße']),
              W('Welche Farbe hat Miras Fahrrad?', ['grün', 'rot', 'blau']),
              W('Wer wohnt in der Gartengasse?', ['Paul', 'Lena', 'Mira']),
            ]),
            T('Die Lernmon-Gasse',
              'In der Lernmon-Gasse stehen drei Häuser nebeneinander: links ein rotes, in der Mitte ein gelbes und rechts ein blaues. Darin wohnen Glutti, Tropfi und Knospi. Jedes Lernmon hat ein anderes Lieblingsessen: Suppe, Kuchen oder Salat.\n\n1. Tropfi wohnt ganz rechts.\n2. Glutti wohnt nicht neben Tropfi.\n3. Wer in der Mitte wohnt, isst am liebsten Salat.\n4. Tropfi mag keinen Kuchen.', [
              W('Wer wohnt im roten Haus?', ['Glutti', 'Tropfi', 'Knospi']),
              W('Wer wohnt im gelben Haus?', ['Knospi', 'Glutti', 'Tropfi']),
              W('Was isst Tropfi am liebsten?', ['Suppe', 'Kuchen', 'Salat']),
              W('Wer isst am liebsten Kuchen?', ['Glutti', 'Knospi', 'Tropfi']),
            ]),
            T('Das Wettrennen',
              'Ali, Bea, Cem und Dora laufen um die Wette.\n\n1. Bea ist schneller als Ali.\n2. Dora ist langsamer als Ali.\n3. Cem kommt direkt nach Bea ins Ziel.', [
              W('Wer gewinnt das Rennen?', ['Bea', 'Cem', 'Ali']),
              W('Wer kommt als Dritter ins Ziel?', ['Ali', 'Cem', 'Dora']),
              SO('In welcher Reihenfolge kommen die Kinder ins Ziel?', ['Bea', 'Cem', 'Ali', 'Dora']),
            ]),
            T('Haustiere im Wohnhaus',
              'In einem Haus wohnen drei Familien: im Erdgeschoß, im 1. Stock und im 2. Stock. Sie heißen Berger, Huber und Wagner. Jede Familie hat ein Haustier: einen Hund, eine Katze oder einen Wellensittich.\n\n1. Familie Huber wohnt ganz oben.\n2. Der Hund wohnt im Erdgeschoß.\n3. Familie Berger hat keinen Hund.\n4. Die Katze wohnt direkt über dem Hund.', [
              W('Welche Familie hat den Hund?', ['Familie Wagner', 'Familie Berger', 'Familie Huber']),
              W('Wo wohnt Familie Berger?', ['im 1. Stock', 'im Erdgeschoß', 'im 2. Stock']),
              W('Welches Tier hat Familie Huber?', ['einen Wellensittich', 'eine Katze', 'einen Hund']),
            ]),
          ],
        },
        {
          id: 'l3-logicals-sprachspiele', titel: 'Sprachspielereien',
          aufgaben: [
            TEEK('1. ein weißes Pferd 2. ein pelziger Belag auf altem Brot', ['Schimmel', 'Fohlen', 'Kruste']),
            TEEK('1. ein Insekt, das sticht 2. damit hältst du dein Fahrrad an', ['Bremse', 'Wespe', 'Klingel']),
            TEEK('1. ein großes Musikinstrument 2. damit fliegt ein Vogel', ['Flügel', 'Feder', 'Geige']),
            TEEK('1. Haare, die in die Stirn fallen 2. ein kleines Pferd', ['Pony', 'Zopf', 'Esel']),
            TEEK('1. ein schmaler Teppich im Vorzimmer 2. ein Sportler, der rennt', ['Läufer', 'Turner', 'Vorhang']),
            W('Welches Tier versteckt sich in den Buchstaben von „Torte“? Stelle sie um!', ['Otter', 'Ratte', 'Kröte']),
            W('Welches Wort hat genau dieselben Buchstaben wie „Lampe“?', ['Palme', 'Lampion', 'Klappe']),
            W('Welches Wort liest sich vorwärts und rückwärts gleich?', ['Rentner', 'Rätsel', 'Ritter']),
            W('Welche Zahl versteckt sich im Wort „Klavier“?', ['vier', 'zwei', 'sechs']),
            W('Welche Zahl versteckt sich im Wort „Nacht“?', ['acht', 'neun', 'eins']),
            W('Rätsel: Was wird nass, während es trocknet?', ['ein Handtuch', 'ein Regenschirm', 'ein Fisch']),
            W('Rätsel: Je mehr man davon wegnimmt, desto größer wird es. Was ist das?', ['ein Loch', 'ein Kuchen', 'ein Berg']),
            SO('Bilde eine Wortkette: Das Ende eines Wortes ist der Anfang vom nächsten.', ['Fußball', 'Ballspiel', 'Spielzeug', 'Zeugnis']),
          ],
        },
      ],
    });

    K3.push({
      id: 'l3-beschreibungen', titel: 'Beschreibungen', symbol: '🔎', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-beschreibungen-bild', titel: 'Was wird beschrieben?',
          aufgaben: [
            BESCHR('Dieses Tier hat acht Beine und baut ein Netz.', ['🕷️', '🐜', '🦂']),
            BESCHR('Dieses Fahrzeug hat zwei Räder und einen Motor.', ['🏍️', '🚲', '🛴']),
            BESCHR('Dieses Gebäude hat einen Turm mit Glocken und ein Kreuz.', ['⛪', '🏰', '🏠']),
            BESCHR('Diese Frucht ist außen grün und innen rot mit schwarzen Kernen.', ['🍉', '🍎', '🥝']),
            BESCHR('Dieser Vogel kann nicht fliegen, aber sehr gut schwimmen und tauchen.', ['🐧', '🦅', '🦉']),
            BESCHR('Dieses Tier hat einen harten Panzer und vier kurze Beine. Es ist sehr langsam.', ['🐢', '🦔', '🐌']),
            BESCHR('Dieses Instrument hat schwarze und weiße Tasten.', ['🎹', '🎸', '🥁']),
            BESCHR('Dieses Werkzeug hat einen Stiel und einen schweren Kopf aus Metall.', ['🔨', '🔧', '✂️']),
            BESCHR('Dieses Tier ist schwarz-weiß gestreift und sieht aus wie ein Pferd.', ['🦓', '🐴', '🐄']),
            BESCHR('Diese Blume ist groß und gelb und hat in der Mitte viele Kerne.', ['🌻', '🌷', '🌹']),
            BESCHR('Dieses Tier hat einen langen Rüssel und große Ohren.', ['🐘', '🦏', '🐭']),
            BESCHR('Er ist rund, aus Gummi und springt hoch, wenn man ihn auf den Boden wirft.', ['🏀', '🎈', '🥚']),
            MK('Tippe die Wörter an, die beschreiben, wie die Katze aussieht.', 'Die Katze hat ein graues Fell, grüne Augen und einen langen Schwanz.', ['graues', 'grüne', 'langen']),
          ],
        },
        {
          id: 'l3-beschreibungen-lesen', titel: 'Beschreibungen lesen',
          aufgaben: [
            T('Wer ist Opa Franz?',
              'Beim Fest im Park sitzen drei ältere Männer auf einer Bank.\n\nDer erste trägt einen grünen Hut mit einer Feder. Er hat einen grauen Schnurrbart.\n\nDer zweite hat eine Glatze und eine runde Brille. Er liest Zeitung.\n\nDer dritte hat weiße Locken und einen Spazierstock. Er füttert die Tauben.\n\nLena sagt: „Mein Opa Franz hat keine Haare mehr auf dem Kopf.“', [
              W('Welcher Mann ist Lenas Opa?', ['der zweite Mann', 'der erste Mann', 'der dritte Mann']),
              W('Was macht Opa Franz gerade?', ['Er liest Zeitung.', 'Er füttert Tauben.', 'Er schläft.']),
              W('Wer hat einen Spazierstock?', ['der dritte Mann', 'der erste Mann', 'der zweite Mann']),
              S('Der Mann mit dem Hut hat einen Schnurrbart.', true),
            ]),
            T('Der Weg zur Bücherei',
              'Ali erklärt Sara den Weg von der Schule zur Bücherei:\n\n„Wenn du aus dem Schultor kommst, gehst du nach links. Bei der Bäckerei biegst du rechts in die Lindengasse ein. Du gehst an der Apotheke vorbei bis zur Ampel. Dort überquerst du die Straße. Gleich danach kommt ein Spielplatz. Die Bücherei ist das gelbe Haus hinter dem Spielplatz.“', [
              W('In welche Richtung geht Sara beim Schultor?', ['nach links', 'nach rechts', 'geradeaus']),
              W('Wo biegt sie in die Lindengasse ein?', ['bei der Bäckerei', 'bei der Apotheke', 'beim Spielplatz']),
              SO('In welcher Reihenfolge kommt Sara an diesen Orten vorbei?', ['Bäckerei', 'Apotheke', 'Ampel', 'Spielplatz']),
              W('Woran erkennt Sara die Bücherei?', ['Es ist das gelbe Haus hinter dem Spielplatz.', 'Es ist das rote Haus neben der Apotheke.', 'Sie ist im Keller der Schule.']),
            ]),
            T('Verloren: ein Turnsackerl',
              'Am schwarzen Brett hängt ein Zettel:\n\nVerloren! Am Dienstag habe ich nach dem Turnen mein Turnsackerl im Turnsaal vergessen. Es ist dunkelblau und hat weiße Schnüre. Vorne ist ein gelber Blitz aufgenäht. Darin sind rote Turnschuhe, eine graue Turnhose und ein grünes Leiberl. Bitte bei Jonas in der 3b abgeben! Danke!', [
              W('Welche Farbe hat das Turnsackerl?', ['dunkelblau', 'rot', 'grau']),
              W('Was ist vorne aufgenäht?', ['ein gelber Blitz', 'ein weißer Stern', 'ein roter Ball']),
              W('Welches Sackerl gehört Jonas?', ['das blaue mit dem gelben Blitz', 'das blaue mit dem weißen Stern', 'das gelbe mit dem blauen Blitz']),
              S('Im Sackerl sind rote Turnschuhe.', true),
            ]),
          ],
        },
      ],
    });

    K3.push({
      id: 'l3-schluesselwoerter', titel: 'Wichtige Wörter', symbol: '🔑', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l3-schluesselwoerter-antippen', titel: 'Wichtige Wörter antippen',
          aufgaben: [
            MK('Welches Tier hat Lena gesehen? Tippe es an.', 'Im Garten hat Lena heute Morgen einen Igel unter der Hecke gesehen.', ['Igel']),
            MK('Womit fährt Opa in die Stadt? Tippe das Wort an.', 'Weil sein Auto kaputt ist, fährt Opa heute mit dem Zug in die Stadt.', ['Zug']),
            MK('Wie viele Minuten dauert die Fahrt? Tippe die Zahl an.', 'Die Fahrt mit dem Bus zum Bauernhof dauert ungefähr 40 Minuten.', ['40']),
            MK('Was frisst der Biber? Tippe die zwei Wörter an.', 'Der Biber frisst im Sommer Kräuter und im Winter Baumrinde.', ['Kräuter', 'Baumrinde']),
            MK('Wer hat den Kuchen gebacken? Tippe den Namen an.', 'Den Schokoladekuchen für die Feier hat Rosa gebacken, nicht Emma.', ['Rosa']),
            MK('Welche Farbe hat die Jacke? Tippe das Wort an.', 'Ben sucht seine Jacke. Sie ist grün und hat eine Kapuze.', ['grün']),
            MK('Warum bleibt Mia zu Hause? Tippe das wichtigste Wort an.', 'Mia bleibt heute zu Hause, weil sie Fieber hat.', ['Fieber']),
            MK('Wie viele Beine hat eine Spinne? Tippe die Zahl an.', 'Insekten haben sechs Beine, Spinnen aber haben acht Beine.', ['acht']),
            MK('Wohin fährt die Klasse? Tippe den Ort an.', 'Am Freitag fährt die 3a mit dem Bus nach Hallstatt.', ['Hallstatt']),
            MK('Was braucht die Pflanze laut diesem Satz? Tippe die drei Wörter an.', 'Eine Pflanze braucht zum Wachsen Licht, Wasser und Luft.', ['Licht', 'Wasser', 'Luft']),
            MK('Wer rettet die Katze? Tippe das Wort an.', 'Die Katze saß hoch oben im Baum, bis die Feuerwehr sie herunterholte.', ['Feuerwehr']),
            MK('Was hat Tropfi verloren? Tippe das Wort an.', 'Tropfi sucht überall. Unter dem Bett liegen nur Socken. Endlich ist der Schlüssel wieder da, er lag im Schuh.', ['Schlüssel']),
            MK('Wann blühen die Schneeglöckchen? Tippe das Wort an.', 'Die Schneeglöckchen blühen schon im Vorfrühling, oft liegt dann noch Schnee.', ['Vorfrühling']),
          ],
        },
        {
          id: 'l3-schluesselwoerter-texte', titel: 'Das Wichtige im Text',
          aufgaben: [
            T('Die Honigbiene',
              'Honigbienen leben in großen Völkern. In einem Bienenstock wohnen im Sommer bis zu 50 000 Bienen. Es gibt nur eine Königin. Sie legt alle Eier.\n\nDie Arbeiterinnen fliegen von Blüte zu Blüte. Mit ihrem Rüssel saugen sie süßen Nektar. Im Stock machen sie daraus Honig. Den Honig lagern sie in Waben aus Wachs.\n\nBeim Sammeln bleibt Blütenstaub an den Bienen hängen. So tragen sie ihn zur nächsten Blüte. Das nennt man Bestäubung. Ohne Bienen gäbe es viel weniger Äpfel, Kirschen und Erdbeeren.', [
              W('Welche Wörter sind im 2. Absatz am wichtigsten?', ['Nektar, Honig, Waben', 'fliegen, süß, Stock', 'von, zu, aus']),
              W('Welche Frage beantwortet der 3. Absatz?', ['Warum sind Bienen für Obst wichtig?', 'Wie alt wird eine Königin?', 'Wie baut man einen Bienenstock?']),
              EZ('Wie viele Königinnen leben in einem Bienenvolk?', '1'),
              W('Woraus machen die Bienen Honig?', ['aus Nektar', 'aus Wachs', 'aus Blättern']),
            ]),
            T('Elternbrief: Wandertag',
              'Liebe Eltern!\n\nAm Donnerstag, dem 12. Mai, wandert die 3a auf den Hausberg. Wir treffen uns um 8 Uhr vor der Schule. Zurück sind wir gegen 14 Uhr.\n\nBitte geben Sie Ihrem Kind feste Schuhe, eine Regenjacke, eine Jause und genug zu trinken mit. Für die Hütte brauchen die Kinder 3 Euro für ein Getränk.\n\nBei starkem Regen findet der Wandertag nicht statt. Dann ist normaler Unterricht.\n\nMit freundlichen Grüßen\nMaria Gruber, Klassenlehrerin', [
              W('Welche Wörter sagen, wann der Wandertag ist?', ['Donnerstag, 12. Mai, 8 Uhr', 'Hausberg, Hütte, Schule', 'Schuhe, Jause, Regenjacke']),
              W('Was ist bei starkem Regen?', ['Dann ist normaler Unterricht.', 'Dann wandern alle trotzdem.', 'Dann bleiben alle zu Hause.']),
              EZ('Wie viele Euro brauchen die Kinder für die Hütte?', '3'),
              S('Die Kinder sollen Hausschuhe mitnehmen.', false),
            ]),
            T('Der Feldhase',
              'Der Feldhase lebt auf Wiesen und Feldern. Anders als das Wildkaninchen gräbt er keinen Bau. Er ruht in einer flachen Mulde im Boden. Diese Mulde heißt Sasse.\n\nDer Feldhase hat sehr lange Ohren und kräftige Hinterbeine. Auf der Flucht schlägt er Haken. Er kann bis zu 70 Kilometer in der Stunde schnell laufen.\n\nJunge Feldhasen kommen mit Fell und offenen Augen auf die Welt. Die Mutter lässt sie tagsüber allein und säugt sie nur ein- bis zweimal am Tag. Wer ein junges Häschen allein findet, soll es deshalb nicht mitnehmen.', [
              W('Welches Fachwort erklärt der 1. Absatz?', ['Sasse', 'Wiese', 'Boden']),
              W('Welche Wörter sind im 2. Absatz am wichtigsten?', ['Ohren, Hinterbeine, schnell', 'sehr, und, bis', 'Feld, Mulde, Bau']),
              W('Warum soll man ein junges Häschen nicht mitnehmen?', ['Die Mutter kommt nur selten, aber sie kommt wieder.', 'Junge Hasen beißen fest zu.', 'Junge Hasen sind giftig.']),
              S('Der Feldhase gräbt einen tiefen Bau.', false),
            ]),
          ],
        },
      ],
    });

    // ---------- Klasse 4 ----------
    K4.push({
      id: 'l4-maerchen', titel: 'Märchen', symbol: '👑', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-maerchen-lesen', titel: 'Märchen lesen',
          aufgaben: [
            T('Des Kaisers neue Kleider',
              'Nach einem Märchen von Hans Christian Andersen\n\nVor langer Zeit lebte ein Kaiser, der nichts so sehr liebte wie schöne, neue Kleider. Für jede Stunde des Tages hatte er ein anderes Gewand.\n\nEines Tages kamen zwei Betrüger in die Stadt. Sie behaupteten, sie könnten den prächtigsten Stoff der Welt weben. Dieser Stoff habe eine besondere Eigenschaft: Wer dumm sei oder nicht für sein Amt tauge, könne ihn nicht sehen. Der Kaiser war begeistert und gab ihnen viel Gold und feine Seide. Die Betrüger steckten alles ein und taten so, als würden sie an leeren Webstühlen arbeiten.\n\nDer Kaiser schickte seinen klügsten Minister, um nachzusehen. Der Minister sah nichts. Doch er wollte nicht für dumm gehalten werden und lobte den Stoff. Auch alle anderen am Hof taten so, als sähen sie die herrlichen Farben. Schließlich ließ sich der Kaiser die neuen Kleider anziehen. Er selbst sah ebenfalls nichts, aber er schwieg.\n\nIn seinen „neuen Kleidern“ zog der Kaiser durch die Stadt. Alle Leute riefen: „Wie wunderschön!“ Da sagte ein kleines Kind: „Aber er hat ja gar nichts an!“ Nun flüsterten es alle weiter, bis die ganze Menge rief: „Er hat ja gar nichts an!“ Der Kaiser ahnte, dass sie recht hatten. Doch er schritt stolz weiter bis zum Ende des Umzugs.', [
              W('Was liebte der Kaiser über alles?', ['neue Kleider', 'gutes Essen', 'Pferde und Kutschen']),
              W('Was behaupteten die Betrüger über ihren Stoff?', ['Wer dumm ist, kann ihn nicht sehen.', 'Er wird niemals schmutzig.', 'Er leuchtet in der Nacht.']),
              W('Warum lobte der Minister den Stoff, obwohl er nichts sah?', ['Er wollte nicht für dumm gehalten werden.', 'Er war mit den Betrügern befreundet.', 'Er hatte seine Brille vergessen.']),
              W('Wer sagte als Erster die Wahrheit?', ['ein kleines Kind', 'der Minister', 'der Kaiser']),
              W('Was will das Märchen zeigen?', ['Man soll ehrlich sagen, was man sieht, auch wenn alle anderen schweigen.', 'Neue Kleider machen immer glücklich.', 'Kinder sollen bei Umzügen still sein.']),
            ]),
            T('Rumpelstilzchen',
              'Ein armer Müller wollte sich beim König wichtigmachen. Er prahlte: „Meine Tochter kann Stroh zu Gold spinnen.“ Der König ließ das Mädchen in eine Kammer voller Stroh sperren. „Bis morgen früh muss alles Gold sein“, befahl er, „sonst musst du sterben.“\n\nDas Mädchen weinte, denn es konnte das gar nicht. Da ging die Tür auf, und ein kleines Männchen trat herein. Für die Halskette des Mädchens spann es das ganze Stroh zu Gold. In der zweiten Nacht bekam es dafür den Ring des Mädchens. Doch in der dritten Nacht hatte das Mädchen nichts mehr. Da verlangte das Männchen: „Versprich mir dein erstes Kind, wenn du Königin bist.“ In seiner Not versprach es das Mädchen.\n\nDer König heiratete die Müllerstochter. Ein Jahr später bekam die Königin ein Kind. Da stand das Männchen plötzlich vor ihr. Die Königin weinte so sehr, dass es sagte: „Drei Tage gebe ich dir Zeit. Wenn du meinen Namen errätst, darfst du dein Kind behalten.“\n\nDie Königin ließ im ganzen Land nach Namen suchen. Am dritten Tag erzählte ein Bote: „Im Wald tanzt ein Männchen um ein Feuer und singt: ‚Ach, wie gut, dass niemand weiß, dass ich Rumpelstilzchen heiß!‘“ Als das Männchen kam, fragte die Königin: „Heißt du vielleicht Rumpelstilzchen?“ Vor Wut stampfte das Männchen so fest auf, dass es im Boden versank.', [
              W('Was behauptet der Müller über seine Tochter?', ['Sie kann Stroh zu Gold spinnen.', 'Sie kann zaubern und fliegen.', 'Sie ist die Klügste im ganzen Land.']),
              W('Was gibt das Mädchen dem Männchen in der ersten Nacht?', ['seine Halskette', 'seinen Ring', 'sein Kind']),
              EZ('Wie viele Tage hat die Königin Zeit, den Namen zu erraten?', '3'),
              W('Wie erfährt die Königin den Namen?', ['Ein Bote hört das Männchen im Wald singen.', 'Das Männchen verrät ihn selbst.', 'Der König kennt ihn schon.']),
              W('Welche Märchenzahl kommt in diesem Märchen mehrmals vor?', ['drei', 'sieben', 'zwölf']),
            ]),
            T('Das tapfere Schneiderlein',
              'Ein kleiner Schneider saß an seinem Tisch und aß ein Brot mit Mus. Bald summten Fliegen um das süße Mus. Der Schneider schlug mit einem Tuch zu – und sieben Fliegen lagen tot da. Stolz nähte er sich einen Gürtel und stickte darauf: „Siebene auf einen Streich!“\n\nDann zog er in die Welt hinaus. Alle, die den Gürtel lasen, glaubten, er habe sieben Menschen auf einmal besiegt. So kam er an den Hof eines Königs. Der König sagte: „Im Wald hausen zwei Riesen. Wenn du sie besiegst, bekommst du meine Tochter und das halbe Königreich.“\n\nDas Schneiderlein ging in den Wald. Die Riesen schliefen unter einem Baum. Es kletterte hinauf und warf einen Stein nach dem anderen auf die beiden. Jeder Riese dachte, der andere hätte ihn getroffen. Sie stritten so heftig, dass sie sich gegenseitig besiegten.\n\nDer König stellte noch weitere Aufgaben: Das Schneiderlein sollte ein wildes Einhorn und ein Wildschwein fangen. Auch das gelang ihm mit List. Am Ende heiratete das Schneiderlein die Königstochter und wurde selbst König.', [
              EZ('Wie viele Fliegen erschlägt der Schneider auf einmal?', '7'),
              W('Was glauben die Leute, die den Gürtel lesen?', ['Er hat sieben Menschen auf einmal besiegt.', 'Er hat sieben Gürtel genäht.', 'Er ist erst sieben Jahre alt.']),
              W('Wie besiegt das Schneiderlein die Riesen?', ['mit einer List: Die Riesen streiten miteinander.', 'mit einem großen Schwert', 'mit einem Zaubertrank']),
              W('Welche Tiere soll das Schneiderlein danach fangen?', ['ein Einhorn und ein Wildschwein', 'einen Drachen und einen Bären', 'einen Wolf und einen Fuchs']),
              W('Wie ist das Schneiderlein vor allem?', ['schlau und mutig', 'stark und riesengroß', 'faul und ängstlich']),
            ]),
          ],
        },
        {
          id: 'l4-maerchen-wissen', titel: 'Grimm und Andersen',
          aufgaben: [
            W('Wie hießen die Brüder Grimm mit Vornamen?', ['Jacob und Wilhelm', 'Hans und Franz', 'Peter und Paul']),
            W('Woher hatten die Brüder Grimm ihre Märchen?', ['Sie hörten sie von anderen Menschen und schrieben sie auf.', 'Sie haben alle Märchen selbst erfunden.', 'Sie haben sie aus dem Englischen übersetzt.']),
            W('Hans Christian Andersen hat seine Märchen selbst erfunden. Wie nennt man solche Märchen?', ['Kunstmärchen', 'Volksmärchen', 'Sagen']),
            W('Aus welchem Land kam Hans Christian Andersen?', ['aus Dänemark', 'aus Österreich', 'aus Italien']),
            W('Welches Märchen stammt von Hans Christian Andersen?', ['Die kleine Meerjungfrau', 'Rotkäppchen', 'Hänsel und Gretel']),
            W('Welches Märchen stammt aus der Sammlung der Brüder Grimm?', ['Rumpelstilzchen', 'Des Kaisers neue Kleider', 'Das hässliche Entlein']),
            ZO('Grimm oder Andersen? Sortiere.', ['Brüder Grimm', 'Andersen'], [['Schneewittchen', 'Brüder Grimm'], ['Frau Holle', 'Brüder Grimm'], ['Der Froschkönig', 'Brüder Grimm'], ['Das hässliche Entlein', 'Andersen'], ['Die Prinzessin auf der Erbse', 'Andersen'], ['Des Kaisers neue Kleider', 'Andersen']]),
            SO('Bring den typischen Aufbau eines Märchens in die richtige Reihenfolge.', ['Wer? Wo? Die Hauptfigur wird vorgestellt.', 'Ein Problem oder eine schwierige Aufgabe taucht auf.', 'Die Heldin oder der Held besteht Prüfungen.', 'Das Märchen endet glücklich.']),
            W('Was unterscheidet eine Sage von einem Märchen?', ['Eine Sage spielt an einem echten Ort, ein Märchen irgendwo.', 'Ein Märchen hat am Schluss immer eine Lehre.', 'Eine Sage beginnt immer mit „Es war einmal“.']),
            W('Was unterscheidet eine Fabel von einem Märchen?', ['In der Fabel stehen Tiere im Mittelpunkt, und am Ende steht eine Lehre.', 'In der Fabel gibt es immer Hexen und Feen.', 'Eine Fabel ist immer viel länger als ein Märchen.']),
            W('Wofür steht die Zahl drei oft in Märchen?', ['drei Wünsche, drei Brüder oder drei Aufgaben', 'drei Uhrzeiten am Tag', 'drei Seiten im Buch']),
            S('Märchen wurden früher vor allem mündlich weitererzählt.', true),
          ],
        },
      ],
    });

    K4.push({
      id: 'l4-balladen', titel: 'Balladen', symbol: '⛈️', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-balladen-erlkoenig', titel: 'Der Erlkönig',
          aufgaben: [
            T('Der Erlkönig (1. Teil)',
              'Johann Wolfgang von Goethe hat diese Ballade im Jahr 1782 geschrieben. Hier sind die ersten beiden Strophen.\n\nWer reitet so spät durch Nacht und Wind?\nEs ist der Vater mit seinem Kind;\nEr hat den Knaben wohl in dem Arm,\nEr fasst ihn sicher, er hält ihn warm.\n\n„Mein Sohn, was birgst du so bang dein Gesicht?“ –\n„Siehst, Vater, du den Erlkönig nicht?\nDen Erlenkönig mit Kron und Schweif?“ –\n„Mein Sohn, es ist ein Nebelstreif.“', [
              W('Wer reitet durch die Nacht?', ['ein Vater mit seinem Kind', 'ein König mit seiner Krone', 'zwei Brüder']),
              W('Was bedeutet „Knabe“?', ['Bub', 'Pferd', 'Mantel']),
              W('Was bedeutet „Was birgst du so bang dein Gesicht?“', ['Warum versteckst du ängstlich dein Gesicht?', 'Warum wäschst du dein Gesicht?', 'Warum lachst du so fröhlich?']),
              W('Wen sieht das Kind?', ['den Erlkönig', 'einen Wolf', 'seine Mutter']),
              W('Was ist der Erlkönig für den Vater?', ['ein Nebelstreif', 'ein Baum', 'ein anderer Reiter']),
            ]),
            T('Der Erlkönig (2. Teil)',
              'In der dritten Strophe spricht der Erlkönig selbst. In der vierten Strophe sprechen das Kind und der Vater.\n\n„Du liebes Kind, komm, geh mit mir!\nGar schöne Spiele spiel ich mit dir;\nManch bunte Blumen sind an dem Strand,\nMeine Mutter hat manch gülden Gewand.“\n\nMein Vater, mein Vater, und hörest du nicht,\nWas Erlenkönig mir leise verspricht? –\nSei ruhig, bleibe ruhig, mein Kind;\nIn dürren Blättern säuselt der Wind. –', [
              W('Womit lockt der Erlkönig das Kind?', ['mit Spielen, Blumen und goldenen Kleidern', 'mit Süßigkeiten und Spielzeug', 'mit einem schnellen Pferd']),
              W('Was bedeutet „gülden“?', ['golden', 'grün', 'gültig']),
              W('Wie erklärt der Vater, was das Kind hört?', ['Der Wind rauscht in den trockenen Blättern.', 'Ein Vogel singt im Baum.', 'Ein Bach plätschert im Wald.']),
              W('Wie fühlt sich das Kind?', ['Es hat große Angst.', 'Es freut sich.', 'Es ist gelangweilt.']),
            ]),
            T('Der Erlkönig (Schluss)',
              'In den nächsten Strophen lockt der Erlkönig immer stärker. Er verspricht, dass seine Töchter mit dem Kind tanzen und singen. Der Vater sieht aber nur alte, graue Weiden im Nebel. Zuletzt schreit das Kind voller Angst, dass der Erlkönig es anfasst. So endet die Ballade:\n\nDem Vater grauset’s, er reitet geschwind,\nEr hält in Armen das ächzende Kind,\nErreicht den Hof mit Müh und Not;\nIn seinen Armen das Kind war tot.', [
              W('Was sieht der Vater statt der Töchter des Erlkönigs?', ['alte, graue Weiden', 'weiße Pferde', 'tanzende Kinder']),
              W('Was bedeutet „Dem Vater grauset’s“?', ['Dem Vater wird angst und bange.', 'Der Vater bekommt graue Haare.', 'Dem Vater ist es zu warm.']),
              W('Wie endet die Ballade?', ['traurig: Das Kind ist tot.', 'fröhlich: Alle feiern ein Fest.', 'lustig: Der Erlkönig fällt vom Pferd.']),
              W('Warum ist „Der Erlkönig“ eine Ballade?', ['Es ist ein Gedicht, das eine spannende, unheimliche Geschichte erzählt.', 'Es ist ein Bericht über einen Ausritt.', 'Es ist ein Märchen mit glücklichem Ende.']),
            ]),
          ],
        },
        {
          id: 'l4-balladen-merkmale', titel: 'Was ist eine Ballade?',
          aufgaben: [
            T('Die Sturmnacht',
              'Am Ufer steht die kleine Kim,\nder Himmel wird schon schwarz und schlimm.\nIhr Bruder Jan ist noch am See,\nim Boot, so weiß wie frischer Schnee.\n\nDer Sturm, er heult, die Wellen schlagen,\ndas Boot wird hin und her getragen.\n„Komm heim!“, ruft Kim, „komm schnell zurück!“\nDoch Jan sieht nichts – er hat kein Glück.\n\nDa nimmt sie Opas Lampe mit\nund läuft zum Steg mit schnellem Schritt.\nSie schwenkt das Licht, mal tief, mal hoch,\nund Jan, er sieht den Schimmer doch!\n\nEr rudert fest dem Lichte zu\nund ist am Steg in einem Nu.\nGanz nass, doch heil steigt er heraus:\n„Dein Licht, das brachte mich nach Haus!“', [
              W('Warum hat Kim Angst?', ['Ihr Bruder ist bei Sturm im Boot auf dem See.', 'Sie hat sich im Wald verlaufen.', 'Ihre Lampe ist kaputt.']),
              W('Wie hilft Kim ihrem Bruder?', ['Sie zeigt ihm mit einer Lampe den Weg.', 'Sie schwimmt zu ihm hinaus.', 'Sie holt Hilfe mit dem Handy.']),
              EZ('Wie viele Strophen hat die Ballade?', '4'),
              W('Welches Reimwort zu „zurück“ steht in der Ballade?', ['Glück', 'Stück', 'Blick']),
              W('Wie endet die Ballade?', ['gut: Jan kommt heil an.', 'traurig: Das Boot geht unter.', 'offen: Man erfährt es nicht.']),
            ]),
            W('Was ist eine Ballade?', ['ein Gedicht, das eine spannende Geschichte erzählt', 'ein kurzer Witz mit Pointe', 'ein Bericht in der Zeitung']),
            W('Welche Merkmale hat eine Ballade?', ['Strophen, Reime und eine spannende Handlung', 'Zutaten und Arbeitsschritte', 'Datum, Ort und W-Fragen']),
            W('Was kommt in Balladen oft vor?', ['wörtliche Rede, fast wie im Theater', 'Tabellen mit Zahlen', 'Preise und Öffnungszeiten']),
            W('Wer schrieb die Ballade „Der Erlkönig“?', ['Johann Wolfgang von Goethe', 'die Brüder Grimm', 'Hans Christian Andersen']),
            W('Welche drei Arten von Texten mischt eine Ballade?', ['Gedicht, Geschichte und Theater', 'Rezept, Brief und Witz', 'Lexikon, Tabelle und Plan']),
            S('Eine Ballade hat meistens Strophen und Reime.', true),
            S('In einer Ballade passiert meistens gar nichts.', false),
            ZO('Ballade oder nicht? Sortiere.', ['Ballade', 'keine Ballade'], [['ein Gedicht über einen Reiter in einer Sturmnacht', 'Ballade'], ['ein Gedicht über eine Rettung aus Seenot', 'Ballade'], ['ein Gedicht über einen Geist im Schloss', 'Ballade'], ['ein Rezept für Palatschinken', 'keine Ballade'], ['ein Zeitungsbericht über ein Fußballspiel', 'keine Ballade'], ['ein Lexikon-Eintrag über Reiher', 'keine Ballade']]),
          ],
        },
      ],
    });

    K4.push({
      id: 'l4-zahlen', titel: 'Zahlen und Diagramme', symbol: '📈', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-zahlen-texte', titel: 'Texte mit Zahlen',
          aufgaben: [
            T('Der Großglockner',
              'Der Großglockner ist mit 3798 Metern der höchste Berg Österreichs. Er liegt in den Hohen Tauern, an der Grenze zwischen Kärnten und Osttirol.\n\nIm Jahr 1800 standen zum ersten Mal Menschen auf seinem Gipfel. Damals gab es weder Seilbahnen noch moderne Ausrüstung. Heute steigen jeden Sommer viele Bergsteigerinnen und Bergsteiger auf den Großglockner. Dafür braucht man Erfahrung, denn der Weg führt über Eis und Fels.\n\nAm Fuß des Berges liegt die Pasterze. Sie ist der größte Gletscher Österreichs und etwa 8 Kilometer lang. Weil es immer wärmer wird, schmilzt sie jedes Jahr ein Stück weiter ab.\n\nSeit 1935 kann man mit dem Auto in die Nähe des Großglockners fahren. Die Großglockner-Hochalpenstraße ist 48 Kilometer lang und hat 36 Kehren. Ihr höchster Punkt ist das Hochtor auf 2504 Metern. Im Winter liegt dort so viel Schnee, dass die Straße gesperrt ist. Meistens ist sie von Anfang Mai bis Ende Oktober geöffnet.', [
              EZ('Wie viele Meter hoch ist der Großglockner?', '3798'),
              EZ('Wie viele Jahre nach der ersten Besteigung wurde die Hochalpenstraße eröffnet?', '135'),
              EZ('Um wie viele Meter ist der Gipfel höher als das Hochtor?', '1294'),
              W('Wie lang ist die Pasterze ungefähr?', ['8 Kilometer', '48 Kilometer', '36 Kilometer']),
              W('Wann ist die Straße meistens geöffnet?', ['von Mai bis Oktober', 'von November bis April', 'das ganze Jahr']),
            ]),
            T('Die Donau',
              'Die Donau ist nach der Wolga der zweitlängste Fluss Europas. Sie ist etwa 2850 Kilometer lang. Ihre Quelle liegt im Schwarzwald in Deutschland. Von dort fließt sie nach Osten bis ins Schwarze Meer.\n\nAuf ihrem Weg fließt die Donau durch zehn Länder: Deutschland, Österreich, die Slowakei, Ungarn, Kroatien, Serbien, Rumänien, Bulgarien, Moldau und die Ukraine. Durch so viele Länder fließt kein anderer Fluss der Welt. Vier Hauptstädte liegen an der Donau: Wien, Bratislava, Budapest und Belgrad.\n\nIn Österreich ist die Donau ungefähr 350 Kilometer lang. Sie fließt durch Oberösterreich, Niederösterreich und Wien. Die größten Städte an der österreichischen Donau sind Wien und Linz. Zwischen Melk und Krems liegt die Wachau. Dort wachsen an den Hängen Weinreben und Marillenbäume.\n\nAuf der Donau fahren Frachtschiffe und Ausflugsschiffe. Am Ufer führt der Donauradweg entlang. Viele Menschen radeln dort im Sommer, manche sogar von Passau bis nach Wien.', [
              EZ('Wie viele Kilometer lang ist die Donau ungefähr?', '2850'),
              EZ('Durch wie viele Länder fließt die Donau?', '10'),
              EZ('Wie viele Kilometer der Donau liegen ungefähr außerhalb von Österreich?', '2500'),
              W('Welche Hauptstadt liegt laut Text NICHT an der Donau?', ['Prag', 'Bratislava', 'Budapest', 'Belgrad']),
              W('Wo liegt die Wachau?', ['zwischen Melk und Krems', 'zwischen Linz und Passau', 'zwischen Wien und Bratislava']),
            ]),
            T('Ein Herz, das nie Pause macht',
              'Dein Herz ist ungefähr so groß wie deine Faust. Es ist ein kräftiger Muskel und liegt in der Brust, etwas links von der Mitte. Bei Erwachsenen wiegt es etwa 300 Gramm.\n\nDas Herz arbeitet wie eine Pumpe. Mit jedem Schlag drückt es Blut durch die Adern. Das Blut bringt Sauerstoff und Nährstoffe in alle Teile des Körpers. In Ruhe pumpt das Herz eines Erwachsenen etwa 5 Liter Blut in der Minute.\n\nIn Ruhe schlägt das Herz eines Erwachsenen etwa 70-mal in der Minute. Bei Kindern schlägt es schneller, ungefähr 90-mal. Wenn du läufst oder tobst, schlägt dein Herz noch viel schneller. Dann braucht dein Körper mehr Sauerstoff.\n\nDen Herzschlag kannst du selbst fühlen: Lege zwei Finger an die Innenseite deines Handgelenks. Dort spürst du den Puls. Zähle 15 Sekunden lang mit und nimm die Zahl mal vier. Dann weißt du, wie oft dein Herz in einer Minute schlägt.', [
              W('Wie groß ist das Herz ungefähr?', ['so groß wie die eigene Faust', 'so groß wie ein Fußball', 'so groß wie eine Erbse']),
              EZ('Wie viele Liter Blut pumpt das Herz eines Erwachsenen in Ruhe in einer Minute?', '5'),
              EZ('Wie viele Liter sind das in 10 Minuten?', '50'),
              W('Warum schlägt das Herz beim Laufen schneller?', ['Der Körper braucht mehr Sauerstoff.', 'Das Herz wird dabei kleiner.', 'Das Blut wird kälter.']),
              EZ('Lena zählt in 15 Sekunden 22 Pulsschläge. Wie oft schlägt ihr Herz in einer Minute?', '88'),
            ]),
          ],
        },
        {
          id: 'l4-zahlen-diagramme', titel: 'Diagramme und Tabellen',
          aufgaben: [
            T('Einwohner der Landeshauptstädte',
              'So viele Menschen leben ungefähr in den Landeshauptstädten (Zahlen gerundet):\n\nWien: etwa 2 000 000\nGraz: etwa 300 000\nLinz: etwa 210 000\nSalzburg: etwa 155 000\nInnsbruck: etwa 130 000\nKlagenfurt: etwa 105 000\nSt. Pölten: etwa 55 000\nBregenz: etwa 30 000\nEisenstadt: etwa 15 000', [
              W('Welche Landeshauptstadt ist nach Wien die größte?', ['Graz', 'Linz', 'Salzburg']),
              W('Welche Landeshauptstadt hat die wenigsten Einwohner?', ['Eisenstadt', 'Bregenz', 'St. Pölten']),
              EZ('Wie viele Landeshauptstädte haben laut Tabelle mehr als 200 000 Einwohner?', '3'),
              W('Welche Stadt hat ungefähr doppelt so viele Einwohner wie Eisenstadt?', ['Bregenz', 'St. Pölten', 'Klagenfurt']),
            ]),
            T('Der Schulweg im Kreisdiagramm',
              'In die Volksschule Seeblick gehen 200 Kinder. Ein Kreisdiagramm zeigt, wie sie zur Schule kommen:\n\nDie Hälfte des Kreises: zu Fuß\nEin Viertel des Kreises: mit dem Rad oder dem Roller\nEin Achtel des Kreises: mit dem Bus\nEin Achtel des Kreises: mit dem Auto', [
              EZ('Wie viele Kinder kommen zu Fuß?', '100'),
              EZ('Wie viele Kinder kommen mit dem Rad oder dem Roller?', '50'),
              EZ('Wie viele Kinder kommen mit dem Bus?', '25'),
              W('Womit kommen gleich viele Kinder?', ['mit dem Bus und mit dem Auto', 'zu Fuß und mit dem Rad', 'mit dem Rad und mit dem Bus']),
            ]),
            T('Der Lesewettbewerb',
              'Drei Klassen haben zwei Wochen lang gezählt, wie viele Seiten sie gelesen haben.\n\nKlasse – 1. Woche – 2. Woche\n4a – 1250 Seiten – 1480 Seiten\n4b – 1390 Seiten – 1210 Seiten\n4c – 1105 Seiten – 1600 Seiten', [
              EZ('Wie viele Seiten hat die 4a insgesamt gelesen?', '2730'),
              W('Welche Klasse hat insgesamt am meisten gelesen?', ['4a', '4b', '4c']),
              W('Welche Klasse hat in der 2. Woche weniger gelesen als in der 1. Woche?', ['4b', '4a', '4c']),
              EZ('Um wie viele Seiten hat die 4c in der 2. Woche mehr gelesen als in der 1. Woche?', '495'),
            ]),
          ],
        },
      ],
    });

    K4.push({
      id: 'l4-logicals', titel: 'Logicals und Wortspiele', symbol: '🕵️', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-logicals-loesen', titel: 'Logicals lösen',
          aufgaben: [
            T('Die Projektwoche',
              'Amira, Felix, Hannah und Leon präsentieren ihre Projekte an vier Tagen: Montag, Dienstag, Mittwoch und Donnerstag. Die Projekte heißen Theater, Schulgarten, Schülerzeitung und Robotik. Jedes Kind hat ein anderes Projekt und einen anderen Tag.\n\n1. Felix präsentiert als Erster in der Woche.\n2. Das Theaterprojekt wird am Montag gezeigt.\n3. Hannah präsentiert am letzten Tag.\n4. Leon präsentiert direkt nach Felix.\n5. Die Robotik-Gruppe präsentiert am Mittwoch.\n6. Hannah arbeitet nicht im Schulgarten.', [
              W('Welches Projekt hat Leon?', ['Schulgarten', 'Robotik', 'Schülerzeitung', 'Theater']),
              W('An welchem Tag präsentiert Amira?', ['am Mittwoch', 'am Dienstag', 'am Donnerstag', 'am Montag']),
              W('Wer schreibt für die Schülerzeitung?', ['Hannah', 'Amira', 'Leon', 'Felix']),
              W('Welches Projekt wird am Dienstag gezeigt?', ['Schulgarten', 'Theater', 'Robotik', 'Schülerzeitung']),
            ]),
            T('Die vier Häuser',
              'In einer Reihe stehen vier Häuser nebeneinander, von links nach rechts gezählt. Sie sind rot, blau, grün und gelb. Darin wohnen Glutti, Tropfi, Knospi und Zappel.\n\n1. Das blaue Haus steht ganz rechts.\n2. Tropfi wohnt im blauen Haus.\n3. Das gelbe Haus steht direkt links neben dem blauen Haus.\n4. Knospi wohnt im ersten Haus von links.\n5. Glutti wohnt direkt neben Knospi.\n6. Glutti wohnt nicht im grünen Haus.', [
              W('Wer wohnt im roten Haus?', ['Glutti', 'Knospi', 'Zappel', 'Tropfi']),
              W('Welche Farbe hat das Haus von Zappel?', ['gelb', 'grün', 'rot', 'blau']),
              W('Welche Farbe hat das Haus von Knospi?', ['grün', 'gelb', 'rot', 'blau']),
              W('Welches Haus steht zwischen dem grünen und dem gelben Haus?', ['das rote Haus', 'das blaue Haus']),
            ]),
            T('Die Geburtstagsgeschenke',
              'Jonas, Lara und Mehmet bekommen je ein Geschenk: ein Buch, einen Ball oder ein Puzzle. Die Geschenke sind in verschiedenes Papier eingepackt: gestreift, gepunktet oder kariert.\n\n1. Das Buch ist in gestreiftes Papier eingepackt.\n2. Mehmet bekommt weder das Buch noch das Puzzle.\n3. Das Geschenk von Jonas ist nicht gestreift.\n4. Der Ball ist nicht kariert.', [
              W('Was bekommt Lara?', ['ein Buch', 'einen Ball', 'ein Puzzle']),
              W('In welchem Papier ist das Geschenk von Mehmet?', ['gepunktet', 'gestreift', 'kariert']),
              W('Wer bekommt das Puzzle?', ['Jonas', 'Lara', 'Mehmet']),
              W('Was ist in kariertes Papier eingepackt?', ['das Puzzle', 'der Ball', 'das Buch']),
            ]),
          ],
        },
        {
          id: 'l4-logicals-wortspiele', titel: 'Sprachspielereien',
          aufgaben: [
            W('Stelle die Buchstaben von „Ampel“ um. Welches Wort entsteht?', ['Lampe', 'Apfel', 'Kamel']),
            W('Lass bei „Brille“ den ersten Buchstaben weg. Welches Wort entsteht?', ['Rille', 'Grille', 'Brise']),
            W('Tausche einen Buchstaben aus: Aus „Hund“ wird ein Teil des Gesichts.', ['Mund', 'Nase', 'Kinn']),
            W('Welches Wort passt hinter alle drei: Haus-, Tür-, Fahrrad-?', ['Schlüssel', 'Dach', 'Rad']),
            W('Welches Wort passt vor alle drei: -ball, -mann, -flocke?', ['Schnee', 'Regen', 'Wasser']),
            W('Welches Wort passt vor alle drei: -schirm, -bogen, -wurm?', ['Regen', 'Sonnen', 'Schnee']),
            W('Welches Wort liest sich vorwärts und rückwärts gleich?', ['Lagerregal', 'Lagerfeuer', 'Regenbogen']),
            TEEK('1. ein Spielzeug zum Werfen 2. ein festliches Tanzfest, zum Beispiel in Wien', ['Ball', 'Kugel', 'Walzer']),
            TEEK('1. ein langes Tier ohne Beine 2. viele Menschen, die hintereinander warten', ['Schlange', 'Wurm', 'Reihe']),
            TEEK('1. eine Speise, die gekocht wird 2. dort entscheiden Richterinnen und Richter', ['Gericht', 'Speisekarte', 'Rathaus']),
            TEEK('1. eine kleine Hülsenfrucht 2. ein geschliffenes Glas, zum Beispiel in einer Lupe', ['Linse', 'Bohne', 'Scheibe']),
            W('Rätsel: Welches Wort wird „kürzer“, wenn man es verlängert?', ['kurz', 'klein', 'eng']),
            MK('Tippe alle Namen und Wörter an, die rückwärts gelesen gleich bleiben.', 'Anna sieht einen Uhu mit Otto am Teich.', ['Anna', 'Uhu', 'Otto']),
          ],
        },
      ],
    });

    K4.push({
      id: 'l4-beschreibungen', titel: 'Beschreibungen', symbol: '🧭', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-beschreibungen-lesen', titel: 'Beschreibungen lesen',
          aufgaben: [
            T('Kater Mogli wird vermisst',
              'Zettel im Stiegenhaus:\n\nKater Mogli vermisst!\n\nSeit Sonntagabend ist unser Kater Mogli verschwunden. Er ist vier Jahre alt, ziemlich groß und kräftig. Sein Fell ist grau mit dunklen Streifen. Brust und Vorderpfoten sind weiß, die Hinterpfoten aber grau. Seine Augen sind gelbgrün. An der Spitze seines linken Ohres fehlt ein kleines Stück.\n\nMogli trägt ein rotes Halsband mit einem silbernen Glöckchen. Auf einem Anhänger stehen sein Name und unsere Telefonnummer.\n\nMogli ist freundlich, aber bei Fremden etwas scheu. Bitte nicht einfangen! Wenn Sie ihn sehen, rufen Sie uns bitte an. Vielleicht hat er sich in einem Keller oder in einer Garage versteckt. Bitte schauen Sie nach, ob er irgendwo eingesperrt ist.\n\nVielen Dank!\nFamilie Lechner, 2. Stock', [
              W('Welche Farbe haben Moglis Vorderpfoten?', ['weiß', 'grau', 'schwarz']),
              W('Woran erkennt man Mogli besonders gut?', ['An seinem linken Ohr fehlt ein Stück.', 'Er hat einen sehr kurzen Schwanz.', 'Er hat ein blaues Auge.']),
              W('Welcher Kater könnte Mogli sein?', ['grau gestreift, weiße Brust, rotes Halsband mit Glöckchen', 'schwarz, weiße Pfoten, blaues Halsband', 'rot gestreift, ohne Halsband']),
              W('Was sollen die Nachbarn tun, wenn sie Mogli sehen?', ['die Familie anrufen', 'ihn sofort einfangen', 'ihn füttern und behalten']),
              S('Mogli ist erst ein paar Wochen alt.', false),
            ]),
            T('Der Markttag',
              'Leonie beschreibt ein Bild aus ihrem Lesebuch:\n\nAuf dem Bild sieht man einen Marktplatz an einem sonnigen Frühlingsvormittag. In der Mitte steht ein alter Brunnen aus Stein. Auf seinem Rand sitzt eine Taube.\n\nIm Vordergrund ist ein Gemüsestand mit einem grün-weiß gestreiften Dach. Dort verkauft eine Bäuerin Radieschen, Salat und Erdbeeren. Ein kleiner Bub kauft gerade eine Schachtel Erdbeeren.\n\nLinks vom Brunnen steht ein Blumenstand mit vielen bunten Tulpen. Rechts vom Brunnen spielt ein Mann mit Hut auf einer Ziehharmonika. Vor ihm liegt ein offener Koffer für Münzen.\n\nIm Hintergrund sieht man ein Rathaus mit einem hohen Turm. Die Turmuhr zeigt zehn Uhr. Über den blauen Himmel ziehen ein paar weiße Wolken.\n\nMir gefällt das Bild, weil es so fröhlich und bunt ist.', [
              W('Was steht in der Mitte des Bildes?', ['ein alter Brunnen', 'ein Gemüsestand', 'ein Rathaus']),
              W('Was ist im Hintergrund zu sehen?', ['ein Rathaus mit einem hohen Turm', 'ein Blumenstand', 'ein Mann mit Ziehharmonika']),
              W('Wo steht der Blumenstand?', ['links vom Brunnen', 'rechts vom Brunnen', 'im Hintergrund']),
              W('Welcher Satz beschreibt nicht das Bild, sondern sagt Leonies Meinung?', ['Mir gefällt das Bild, weil es so fröhlich und bunt ist.', 'In der Mitte steht ein alter Brunnen aus Stein.', 'Die Turmuhr zeigt zehn Uhr.']),
              W('Wofür liegt der offene Koffer vor dem Musiker?', ['für Münzen', 'für Blumen', 'für Erdbeeren']),
            ]),
            T('Die Schatzsuche',
              'Die 4b ist im Schullandheim. Am Nachmittag gibt es eine Schatzsuche. Jede Gruppe bekommt einen Kompass und diese Wegbeschreibung:\n\n„Startet beim großen Ahornbaum vor dem Haus. Geht von dort nach Norden bis zum Bach. Folgt dem Bach nach Osten, bis ihr zu einer Holzbrücke kommt. Geht nicht über die Brücke! Biegt stattdessen nach Süden ab und geht den schmalen Pfad hinauf. Nach etwa hundert Schritten seht ihr einen großen Felsen voller Moos. Hinter dem Felsen steht eine alte Fichte. Zwischen ihren Wurzeln ist der Schatz versteckt.“\n\nDie Gruppe von Elias läuft los. Am Bach streiten die Kinder kurz, wo Osten liegt. Elias schaut auf den Kompass und zeigt nach rechts. Wenig später finden sie unter der Fichte eine Kiste mit Schokotalern.', [
              W('Wo beginnt die Schatzsuche?', ['beim großen Ahornbaum', 'bei der Holzbrücke', 'bei der alten Fichte']),
              SO('In welcher Reihenfolge geht die Gruppe?', ['nach Norden bis zum Bach', 'am Bach entlang nach Osten', 'nach Süden den Pfad hinauf', 'zum Felsen und zur Fichte']),
              S('Die Kinder sollen über die Holzbrücke gehen.', false),
              W('Warum zeigt Elias am Bach nach rechts?', ['Wer nach Norden schaut, hat Osten rechts.', 'Rechts ist immer Westen.', 'Er hat den Schatz schon gesehen.']),
              W('Wo ist der Schatz versteckt?', ['zwischen den Wurzeln der Fichte', 'unter der Holzbrücke', 'im Bach']),
            ]),
          ],
        },
        {
          id: 'l4-beschreibungen-merkmale', titel: 'Gute Beschreibungen',
          aufgaben: [
            W('Was gehört in eine gute Tierbeschreibung?', ['Größe, Fell, Farbe und besondere Merkmale', 'was das Tier gestern erlebt hat', 'warum du das Tier lieber magst als andere']),
            W('In welcher Zeitform schreibt man eine Beschreibung?', ['in der Gegenwart', 'in der Mitvergangenheit', 'in der Zukunft']),
            W('Welcher Satz passt in eine Wegbeschreibung?', ['Bei der Kirche biegst du links ab.', 'Gestern bin ich zur Kirche gegangen.', 'Die Kirche ist das schönste Haus im Ort.']),
            W('Welcher Satz beschreibt am genauesten?', ['Die Tasche ist rot und hat zwei schwarze Riemen.', 'Die Tasche ist schön.', 'Ich mag die Tasche sehr.']),
            W('Was bedeutet „im Vordergrund“ bei einem Bild?', ['ganz vorne, nahe bei der Betrachterin oder dem Betrachter', 'ganz hinten, weit weg', 'ganz oben am Himmel']),
            W('Was gehört in eine Personenbeschreibung?', ['Größe, Haare, Kleidung und besondere Kennzeichen', 'die Lieblingsspeise der Eltern', 'die Telefonnummer der Schule']),
            SO('Bring die Wegbeschreibung in die richtige Reihenfolge.', ['Geh aus dem Schultor nach rechts.', 'Geh bis zur Kreuzung mit der Ampel.', 'Überquere dort bei Grün die Straße.', 'Das Museum ist das zweite Haus auf der linken Seite.']),
            ZO('Genau oder ungenau beschrieben? Sortiere.', ['genau', 'ungenau'], [['Der Schlüssel hat einen blauen Anhänger.', 'genau'], ['Das Fahrrad ist grün und hat vorne einen Korb.', 'genau'], ['Der Hund hat ein weißes Fell und schwarze Ohren.', 'genau'], ['Das Ding ist irgendwie komisch.', 'ungenau'], ['Die Jacke sieht cool aus.', 'ungenau'], ['Der Rucksack ist ziemlich normal.', 'ungenau']]),
            MK('Tippe die Wörter an, die eine Farbe beschreiben.', 'Der kleine Hund hat ein braunes Fell, einen weißen Fleck und schwarze Pfoten.', ['braunes', 'weißen', 'schwarze']),
            MK('Tippe die Wörter an, die sagen, wo etwas ist.', 'Links steht ein Brunnen, rechts ein Baum und hinten eine Kirche.', ['Links', 'rechts', 'hinten']),
            S('In eine Beschreibung gehört vor allem die eigene Meinung.', false),
          ],
        },
      ],
    });

    K4.push({
      id: 'l4-schluesselwoerter', titel: 'Schlüsselwörter', symbol: '🔑', bereich: 'Lesen',
      uebungen: [
        {
          id: 'l4-schluesselwoerter-antippen', titel: 'Schlüsselwörter finden',
          aufgaben: [
            MK('Welches Gas geben Pflanzen an die Luft ab? Tippe das Wort an.', 'Pflanzen nehmen Kohlendioxid auf und geben Sauerstoff an die Luft ab.', ['Sauerstoff']),
            MK('Wie hoch ist der Großglockner? Tippe die Zahl an.', 'Der Großglockner ist mit 3798 Metern der höchste Berg Österreichs.', ['3798']),
            MK('In welchem Bundesland liegt der Neusiedler See? Tippe es an.', 'Der Neusiedler See liegt im Burgenland, sein südlicher Teil gehört zu Ungarn.', ['Burgenland']),
            MK('Was fressen Fledermäuse bei uns vor allem? Tippe das Wort an.', 'Die Fledermäuse in Österreich jagen in der Nacht und fressen vor allem Insekten.', ['Insekten']),
            MK('Von wann bis wann halten Murmeltiere Winterschlaf? Tippe die zwei Monate an.', 'Murmeltiere schlafen ungefähr von Oktober bis April in ihrem Bau.', ['Oktober', 'April']),
            MK('Welche Farben hat die Flagge Österreichs? Tippe sie an.', 'Die Flagge Österreichs hat zwei Farben: Rot und Weiß.', ['Rot', 'Weiß']),
            MK('Was erfand Josef Ressel? Tippe das Wort an.', 'Der Österreicher Josef Ressel erfand die Schiffsschraube.', ['Schiffsschraube']),
            MK('Aus wie vielen Bundesländern besteht Österreich? Tippe das Wort an.', 'Österreich besteht aus neun Bundesländern, die größte Stadt ist Wien.', ['neun']),
            MK('Wann entsteht ein Regenbogen? Tippe die zwei wichtigsten Wörter an.', 'Ein Regenbogen entsteht, wenn Sonnenlicht auf Regentropfen trifft.', ['Sonnenlicht', 'Regentropfen']),
            MK('Welcher Fluss fließt durch Graz? Tippe ihn an.', 'Durch Graz fließt die Mur, durch Innsbruck fließt der Inn.', ['Mur']),
            MK('Wozu dienen die gelben Flecken des Feuersalamanders? Tippe das wichtigste Wort an.', 'Die gelben Flecken des Feuersalamanders sind eine Warnung für Feinde.', ['Warnung']),
            MK('Ab wie vielen Jahren darf man in Österreich wählen? Tippe die Zahl an.', 'In Österreich darf man ab 16 Jahren bei Wahlen seine Stimme abgeben.', ['16']),
            MK('Womit atmen Fische? Tippe das Wort an.', 'Fische atmen nicht mit einer Lunge, sondern mit Kiemen.', ['Kiemen']),
          ],
        },
        {
          id: 'l4-schluesselwoerter-texte', titel: 'Das Wichtigste im Text',
          aufgaben: [
            T('Die Wachau',
              'Die Wachau ist ein etwa 36 Kilometer langes Tal der Donau in Niederösterreich. Sie liegt zwischen den Städten Melk und Krems. Seit dem Jahr 2000 gehört die Wachau zum Welterbe der UNESCO. Das bedeutet, dass ihre Landschaft und ihre alten Bauten besonders geschützt werden.\n\nAn den steilen Hängen über der Donau wachsen Weinreben. Schon vor vielen hundert Jahren haben die Menschen dort Steinmauern gebaut. So entstanden schmale Terrassen, auf denen die Reben stehen. Berühmt ist die Wachau auch für ihre Marillen. Im Frühling blühen Tausende Marillenbäume weiß und zartrosa.\n\nIn der Wachau gibt es viele Sehenswürdigkeiten. Am Anfang des Tals steht auf einem Felsen das Stift Melk, ein riesiges Kloster mit einer prächtigen Kirche. In Dürnstein sieht man die Ruine einer Burg. Dort wurde im Mittelalter der englische König Richard Löwenherz gefangen gehalten.\n\nViele Gäste erkunden die Wachau mit dem Schiff oder mit dem Fahrrad auf dem Donauradweg.', [
              W('Welche Schlüsselwörter passen am besten zum 2. Absatz?', ['Weinreben, Terrassen, Marillen', 'Melk, Krems, UNESCO', 'Schiff, Fahrrad, Gäste']),
              W('Welche Frage beantwortet der 1. Absatz?', ['Wo liegt die Wachau?', 'Was isst man in der Wachau?', 'Wie alt ist das Stift Melk?']),
              EZ('Seit welchem Jahr gehört die Wachau zum Welterbe?', '2000'),
              W('Wer wurde in Dürnstein gefangen gehalten?', ['der englische König Richard Löwenherz', 'ein Ritter aus Melk', 'ein Weinbauer aus Krems']),
              W('Welche Überschrift passt zum 3. Absatz?', ['Sehenswürdigkeiten', 'Wein und Marillen', 'Lage und Welterbe']),
            ]),
            T('Der Biber ist zurück',
              'Der Biber ist das größte Nagetier Europas. Er kann über einen Meter lang und bis zu 30 Kilogramm schwer werden. Sein breiter, flacher Schwanz heißt Kelle. Damit steuert er beim Schwimmen. Bei Gefahr schlägt er mit der Kelle laut auf das Wasser und warnt so seine Familie.\n\nBiber fressen nur Pflanzen. Im Sommer fressen sie Kräuter, Gräser und Wasserpflanzen. Im Winter nagen sie die Rinde von Ästen und Zweigen ab. Mit ihren scharfen Zähnen fällen sie sogar dicke Bäume.\n\nBiber bauen Burgen aus Ästen und Schlamm. Der Eingang liegt immer unter Wasser. So kommen Feinde nicht hinein. Ist das Wasser zu seicht, staut der Biber den Bach mit einem Damm auf.\n\nIm 19. Jahrhundert wurden die Biber in Österreich ausgerottet. Man jagte sie wegen ihres Fells und ihres Fleisches. Vor rund 50 Jahren wurden in den Donau-Auen wieder Biber ausgesetzt. Heute leben in Österreich wieder mehrere Tausend Biber.', [
              W('Welche Schlüsselwörter passen am besten zum 3. Absatz?', ['Burg, Eingang, Damm', 'Rinde, Zweige, Zähne', 'Fell, Jagd, Donau-Auen']),
              W('Wozu verwendet der Biber seine Kelle?', ['zum Steuern und zum Warnen', 'zum Graben von Höhlen', 'zum Fangen von Fischen']),
              S('Biber fressen Fische.', false),
              W('Warum liegt der Eingang der Biberburg unter Wasser?', ['damit Feinde nicht hineinkommen', 'damit es drinnen kühl bleibt', 'damit der Biber trinken kann']),
              W('Welche Frage beantwortet der letzte Absatz?', ['Wie kam der Biber nach Österreich zurück?', 'Wie schwer wird ein Biber?', 'Was frisst der Biber im Winter?']),
            ]),
            T('Die Erfindung des Buchdrucks',
              'Früher gab es nur wenige Bücher. Jedes Buch musste mit der Hand abgeschrieben werden. Diese Arbeit machten vor allem Mönche in Klöstern. Für ein dickes Buch brauchten sie oft mehrere Jahre. Bücher waren deshalb sehr wertvoll, und nur wenige Menschen konnten lesen.\n\nUm das Jahr 1450 hatte Johannes Gutenberg in Mainz eine geniale Idee. Er goss einzelne Buchstaben aus Metall. Diese Lettern konnte man zu Wörtern und Zeilen zusammensetzen. Dann wurde Farbe aufgetragen, und man presste ein Blatt Papier darauf. War eine Seite fertig gedruckt, nahm man die Lettern wieder auseinander und verwendete sie für die nächste Seite.\n\nSo konnte man viele gleiche Seiten in kurzer Zeit herstellen. Gutenbergs berühmtestes Werk ist eine Bibel. Von ihr druckte er etwa 180 Stück.\n\nDurch den Buchdruck wurden Bücher billiger. Immer mehr Menschen konnten sich Bücher leisten und lernten lesen. Wissen und neue Ideen verbreiteten sich viel schneller als vorher. Darum gilt der Buchdruck als eine der wichtigsten Erfindungen der Geschichte.', [
              W('Welche Schlüsselwörter passen am besten zum 2. Absatz?', ['Gutenberg, Lettern, drucken', 'Mönche, Klöster, abschreiben', 'billiger, Wissen, Ideen']),
              W('Wer schrieb früher vor allem Bücher ab?', ['Mönche in Klöstern', 'Kinder in der Schule', 'Bauern auf dem Feld']),
              EZ('Um welches Jahr erfand Gutenberg den Buchdruck?', '1450'),
              W('Was war das Besondere an den Lettern?', ['Man konnte sie immer wieder neu zusammensetzen.', 'Sie schrieben ganz von allein.', 'Sie waren aus Papier und sehr leicht.']),
              W('Welche Folge hatte der Buchdruck?', ['Mehr Menschen konnten sich Bücher leisten und lesen lernen.', 'Danach gab es keine Klöster mehr.', 'Bücher wurden noch teurer.']),
            ]),
          ],
        },
      ],
    });

    dazu(K4, 'l4-textsorten', {
      id: 'l4-textsorten-mehr', titel: 'Witz, Lexikon, Steckbrief …',
      aufgaben: [
        TS('„Treffen sich zwei Magnete. Sagt der eine: ‚Was soll ich heute bloß anziehen?‘“', ['Witz', 'Lexikon-Eintrag', 'Steckbrief', 'Bericht']),
        TS('„Biber, der: größtes Nagetier Europas; lebt an Flüssen und Seen; baut Burgen und Dämme.“', ['Lexikon-Eintrag', 'Witz', 'Ballade', 'Brief']),
        TS('„Name: Steinadler · Spannweite: bis 2,3 m · Lebensraum: Hochgebirge · Nahrung: Murmeltiere, Hasen“', ['Steckbrief', 'Anleitung', 'Märchen', 'Witz']),
        TS('„1. Lege das Blatt quer vor dich hin. 2. Falte die obere Kante nach unten. 3. Streiche den Knick glatt.“', ['Anleitung', 'Steckbrief', 'Ballade', 'Bericht']),
        TS('„Wer reitet so spät durch Nacht und Wind? / Es ist der Vater mit seinem Kind …“', ['Ballade', 'Rezept', 'Lexikon-Eintrag', 'Witz']),
        TS('„Vor langer Zeit lebte ein Kaiser, der nichts so sehr liebte wie neue Kleider …“', ['Märchen', 'Bericht', 'Steckbrief', 'Anleitung']),
        TS('„Der Lehrer sagt: ‚Nenne mir ein Tier aus Afrika!‘ – ‚Ein Löwe!‘ – ‚Gut. Und noch eines?‘ – ‚Noch ein Löwe!‘“', ['Witz', 'Sage', 'Bericht', 'Steckbrief']),
        TS('„In der Nacht auf Dienstag fielen in Tirol bis zu 40 Zentimeter Neuschnee. Mehrere Straßen waren gesperrt.“', ['Bericht', 'Ballade', 'Witz', 'Märchen']),
        W('Wie sind die Einträge in einem Lexikon geordnet?', ['nach dem ABC', 'nach der Länge', 'nach dem Datum']),
        W('Wozu schreibt man eine Anleitung?', ['damit andere etwas Schritt für Schritt nachmachen können', 'damit andere darüber lachen', 'damit andere eine Meinung lesen']),
        W('Was ist die Pointe eines Witzes?', ['die überraschende Wendung am Schluss', 'die Überschrift', 'der erste Satz']),
        ZO('Welche Textsorte? Sortiere.', ['Witz', 'Steckbrief', 'Anleitung'], [['Pointe am Schluss', 'Witz'], ['Wortspiel zum Lachen', 'Witz'], ['Stichpunkte wie Größe und Nahrung', 'Steckbrief'], ['kurze Angaben zu einem Tier', 'Steckbrief'], ['nummerierte Schritte', 'Anleitung'], ['Liste mit Material', 'Anleitung']]),
      ],
    });
  }
  // ENDE ERGÄNZUNG NACH ANTON-VERGLEICH

  Inhalte.fach('lesen', { 1: K1, 2: K2, 3: K3, 4: K4 });
})();
