// Lernmon – Lesen 2. Klasse: kurze Geschichten mit Bingo, dem Kuschelfuchs, und den Lernmons. Jede Geschichte hat eine Moral.
'use strict';
(function () {
  // g(titel, text, [wahr-Satz, falsch-Satz], [[Satz, stimmt?], …], [richtige Moral, falsche, falsche])
  const g = (titel, text, wf, kreuz, moral) => ({
    typ: 'lesen', titel, text,
    fragen: [
      { typ: 'stimmt', wahrFalsch: true, frage: 'Wahr oder falsch?', aussage: wf[0], richtig: true },
      { typ: 'stimmt', wahrFalsch: true, frage: 'Wahr oder falsch?', aussage: wf[1], richtig: false },
      { typ: 'ankreuzen', frage: 'Kreuze alle Sätze an, die richtig sind!', saetze: kreuz },
      { typ: 'wahl', frage: 'Was lernen wir aus der Geschichte?', optionen: moral, richtig: moral[0] },
    ],
  });

  const teil1 = [
    g('Bingo teilt seine Beeren',
      'Bingo ist ein kleiner Kuschelfuchs. In der Nacht wird er lebendig und erlebt Abenteuer mit den Lernmons.\n\nIm Wald findet Bingo einen Korb voller Himbeeren. „Die gehören alle mir!“, denkt er. Da kommt Knospi vorbei. Knospi ist hungrig und schaut traurig auf den Korb.\n\nBingo überlegt kurz. Dann gibt er Knospi eine Handvoll Beeren. Knospi strahlt und zeigt Bingo dafür einen geheimen Platz mit süßen Walderdbeeren. Am Ende sind beide satt und froh.',
      ['Bingo findet einen Korb mit Himbeeren.', 'Knospi nimmt Bingo alle Beeren weg.'],
      [['Knospi ist hungrig.', true], ['Bingo gibt Knospi Beeren.', true], ['Knospi zeigt Bingo einen geheimen Platz.', true], ['Bingo isst alle Beeren allein.', false]],
      ['Wer teilt, macht andere und sich selbst froh.', 'Beeren darf man nie essen.', 'Man soll nie in den Wald gehen.']),
    g('Zappel und die Vase',
      'Zappel saust durchs Wohnzimmer. Plötzlich klirrt es! Die blaue Vase von Oma Lisl liegt in Scherben. Zappel erschrickt. „Ich verstecke die Scherben unter dem Sofa“, denkt es.\n\nAber Bingo sagt leise: „Sag lieber die Wahrheit.“ Zappel hat Herzklopfen. Dann geht es zu Oma Lisl und erzählt ihr alles.\n\nOma Lisl ist kurz traurig. Dann lächelt sie: „Danke, dass du ehrlich bist.“ Gemeinsam kleben sie die Vase wieder zusammen.',
      ['Die Vase ist blau.', 'Zappel versteckt die Scherben unter dem Sofa.'],
      [['Zappel hat Herzklopfen.', true], ['Oma Lisl schimpft lange mit Zappel.', false], ['Sie kleben die Vase zusammen.', true], ['Bingo rät Zappel, ehrlich zu sein.', true]],
      ['Ehrlich sein ist mutig und richtig.', 'Fehler soll man immer verstecken.', 'Vasen sind langweilig.']),
    g('Glutti und die Siebenerreihe',
      'Glutti soll die 7er-Reihe lernen. „Das ist viel zu schwer!“, ruft es und wirft das Heft auf den Boden. Bingo hebt das Heft auf. „Weißt du was? Wir üben jeden Tag ein bisschen“, sagt er.\n\nAm Montag kann Glutti 7, 14 und 21. Am Mittwoch kommt es schon bis 42. Und am Freitag sagt Glutti die ganze Reihe auf – ohne einen Fehler!\n\nGlutti ist stolz. „Wenn ich jeden Tag ein wenig übe, schaffe ich auch schwere Sachen.“',
      ['Glutti soll die 7er-Reihe lernen.', 'Am Montag kann Glutti schon die ganze Reihe.'],
      [['Glutti wirft zuerst das Heft auf den Boden.', true], ['Bingo hilft Glutti beim Üben.', true], ['Am Freitag macht Glutti keinen Fehler.', true], ['Glutti gibt am Ende auf.', false]],
      ['Wer jeden Tag ein bisschen übt, schafft viel.', 'Rechnen braucht man nie.', 'Hefte soll man wegwerfen.']),
    g('Blubbs und die neue Brille',
      'Blubbs hat eine neue Brille. In der Pause lacht Funzel: „Du siehst aus wie eine Eule!“ Blubbs wird ganz still und schaut auf den Boden.\n\nBingo setzt sich neben Blubbs. „Deine Brille ist toll. Damit siehst du alles ganz scharf.“ Dann fragt er Funzel: „Wie würdest du dich fühlen, wenn man dich auslacht?“\n\nFunzel denkt nach. Dann sagt es: „Entschuldige, Blubbs. Das war gemein von mir.“ Am Nachmittag spielen alle drei zusammen Fangen.',
      ['Blubbs hat eine neue Brille.', 'Bingo lacht auch über Blubbs.'],
      [['Funzel sagt, Blubbs sieht aus wie eine Eule.', true], ['Blubbs freut sich über das Lachen.', false], ['Funzel entschuldigt sich.', true], ['Am Nachmittag spielen alle zusammen.', true]],
      ['Man soll niemanden auslachen.', 'Brillen sind hässlich.', 'Wer eine Brille hat, darf nicht mitspielen.']),
    g('Knospi im Dunkeln',
      'In der Nacht hört Knospi ein Knarren. „Ein Gespenst!“, flüstert es und zieht die Decke über den Kopf.\n\nBingo kuschelt sich zu Knospi. „Angst haben ist nicht schlimm. Komm, wir schauen gemeinsam nach.“ Mit einer Taschenlampe gehen die beiden zum Fenster.\n\nDa sehen sie: Der Wind bewegt nur den alten Fensterladen hin und her. Knospi lacht erleichtert. „Zu zweit ist man viel mutiger!“',
      ['Knospi hört in der Nacht ein Knarren.', 'Im Zimmer ist ein echtes Gespenst.'],
      [['Bingo und Knospi nehmen eine Taschenlampe.', true], ['Der Wind bewegt den Fensterladen.', true], ['Bingo lacht Knospi aus.', false], ['Knospi zieht die Decke über den Kopf.', true]],
      ['Angst ist nicht schlimm, und gemeinsam ist man mutiger.', 'Man muss immer allein bleiben.', 'Taschenlampen machen Angst.']),
    g('Streit um die Schaukel',
      'Sternli und Bogi wollen beide auf die rote Schaukel. „Ich war zuerst da!“, ruft Sternli. „Nein, ich!“, schreit Bogi. Beide ziehen fest an der Schaukel.\n\nBingo kommt vorbei. „So schaukelt keiner von euch“, sagt er. „Wie wäre es, wenn ihr euch abwechselt? Jeder darf schaukeln, bis der andere bis zwanzig gezählt hat.“\n\nSternli schaukelt zuerst, dann Bogi. Bald lachen beide wieder. Am Ende geben sie sich gegenseitig Schwung.',
      ['Die Schaukel ist rot.', 'Bingo nimmt die Schaukel für sich.'],
      [['Sternli und Bogi streiten.', true], ['Die beiden wechseln sich ab.', true], ['Jeder zählt bis hundert.', false], ['Am Ende lachen beide wieder.', true]],
      ['Abwechseln ist fair.', 'Wer am lautesten schreit, gewinnt.', 'Schaukeln ist verboten.']),
  ];

  const teil2 = [
    g('Bingos grünes Halstuch',
      'Bingo trägt immer ein grünes Halstuch. Eines Tages ist es weg! Bingo sucht unter dem Bett, im Garten und hinter dem Kasten. Er ist sehr traurig.\n\nDa kommen seine Freunde. Flatti fliegt hoch in die Luft und schaut von oben. Moosi sucht im hohen Gras. Tröti trötet laut: „Wer hat ein grünes Halstuch gesehen?“\n\nEndlich findet Moosi das Tuch am Gartenzaun. Bingo umarmt alle. „Danke! Mit Freunden findet man alles wieder.“',
      ['Bingos Halstuch ist grün.', 'Bingo sucht ganz allein.'],
      [['Flatti schaut von oben.', true], ['Moosi findet das Tuch am Gartenzaun.', true], ['Tröti singt ein Lied über Äpfel.', false], ['Bingo bedankt sich bei allen.', true]],
      ['Freunde helfen einander.', 'Halstücher sind unwichtig.', 'Man muss nie Danke sagen.']),
    g('Ziffi gibt an',
      'Ziffi kann sehr schnell rechnen. „Ich bin der Klügste von allen!“, prahlt es jeden Tag. Die anderen Lernmons wollen das nicht mehr hören und spielen lieber ohne Ziffi.\n\nZiffi sitzt allein auf der Bank. Bingo setzt sich dazu. „Du kannst toll rechnen. Aber die anderen können auch Dinge, die du nicht kannst.“\n\nAm nächsten Tag hilft Ziffi Glutti beim Rechnen. Und Glutti zeigt Ziffi, wie man einen Purzelbaum macht. Jetzt lachen alle zusammen.',
      ['Ziffi kann schnell rechnen.', 'Ziffi kann schon lange einen Purzelbaum.'],
      [['Ziffi prahlt jeden Tag.', true], ['Die anderen spielen lieber ohne Ziffi.', true], ['Glutti zeigt Ziffi einen Purzelbaum.', true], ['Bingo schimpft Ziffi aus.', false]],
      ['Jeder kann etwas gut – Angeben macht einsam.', 'Nur Rechnen ist wichtig.', 'Purzelbäume sind gefährlich.']),
    g('Fokkis Versprechen',
      'Fokki verspricht Bingo: „Morgen helfe ich dir beim Aufräumen.“ Am nächsten Tag ruft Glimmi: „Komm, wir gehen zum Teich!“ Fokki möchte so gern mitgehen.\n\nAber Fokki denkt an das Versprechen. „Zuerst helfe ich Bingo. Ich komme später nach.“ Zu zweit sind die Spielsachen schnell weggeräumt.\n\nDann gehen Bingo und Fokki gemeinsam zum Teich. Glimmi freut sich, dass jetzt sogar zwei Freunde kommen.',
      ['Fokki verspricht, beim Aufräumen zu helfen.', 'Fokki geht sofort zum Teich.'],
      [['Glimmi will zum Teich gehen.', true], ['Fokki hält sein Versprechen.', true], ['Bingo räumt ganz allein auf.', false], ['Am Ende gehen Bingo und Fokki zum Teich.', true]],
      ['Ein Versprechen soll man halten.', 'Aufräumen ist nur etwas für Erwachsene.', 'Freunde darf man vergessen.']),
    g('Der Marillenkuchen',
      'Glutti und Bingo backen einen Marillenkuchen. Der Kuchen muss eine halbe Stunde im Rohr bleiben. Aber Glutti öffnet immer wieder die Tür. „Ist er schon fertig?“\n\nBingo sagt: „Wenn du dauernd aufmachst, wird der Kuchen nicht schön.“ Glutti setzt sich hin und malt ein Bild, bis die Uhr läutet.\n\nDann holen sie einen goldbraunen, duftenden Kuchen heraus. „Das Warten hat sich gelohnt!“, sagt Glutti und nimmt sich ein großes Stück.',
      ['Glutti und Bingo backen einen Marillenkuchen.', 'Der Kuchen bleibt zwei Stunden im Rohr.'],
      [['Glutti öffnet immer wieder die Tür.', true], ['Glutti malt ein Bild, während es wartet.', true], ['Der Kuchen verbrennt.', false], ['Am Ende ist der Kuchen goldbraun.', true]],
      ['Manchmal muss man geduldig warten.', 'Kuchen schmeckt nie gut.', 'Die Rohrtür soll immer offen sein.']),
    g('Moosi baut einen Turm',
      'Moosi ist langsamer als die anderen Lernmons. Beim Wettlaufen wird es immer Letzter. „Mit dir gewinnen wir nie“, sagt Zappel.\n\nDann wollen alle einen hohen Turm aus Ästen bauen. Die anderen sind zu hastig, und ihre Türme fallen immer wieder um. Moosi baut ganz langsam und sorgfältig. Sein Turm bleibt stehen!\n\nZappel staunt: „Du kannst etwas, das ich nicht kann.“ Ab jetzt baut Moosi, und Zappel holt die Äste. Zusammen sind sie ein tolles Team.',
      ['Moosi wird beim Wettlaufen immer Letzter.', 'Zappels Turm steht am besten.'],
      [['Moosi baut langsam und sorgfältig.', true], ['Die anderen bauen zu hastig.', true], ['Zappel holt am Ende die Äste.', true], ['Moosi will nicht mitspielen.', false]],
      ['Jeder ist anders, und jeder kann etwas gut.', 'Wer langsam ist, darf nicht mitspielen.', 'Türme bauen ist dumm.']),
    g('Tröti ist zu laut',
      'Tröti liebt es, laut zu tröten. Doch Oma Lisl hat Kopfweh, und das Baby von nebenan schläft. „Bitte sei ein bisschen leiser“, sagt Bingo.\n\nTröti ist zuerst beleidigt. Dann hat es eine Idee: Es trötet ganz leise und sanft, wie ein Wiegenlied.\n\nDas Baby schläft weiter, und Oma Lisl lächelt. „So schön hast du noch nie getrötet!“ Tröti merkt: Auf andere Rücksicht nehmen kann sogar Spaß machen.',
      ['Oma Lisl hat Kopfweh.', 'Tröti trötet am Ende noch lauter.'],
      [['Das Baby von nebenan schläft.', true], ['Tröti spielt ein leises Wiegenlied.', true], ['Oma Lisl ärgert sich über das Lied.', false], ['Bingo bittet Tröti, leiser zu sein.', true]],
      ['Auf andere Rücksicht nehmen ist wichtig.', 'Man soll immer so laut wie möglich sein.', 'Babys schlafen nie.']),
  ];

  Inhalte.fach('lesen', {
    2: [{ id: 'l2-bingo', titel: 'Bingo und die Lernmons', symbol: '🦊', bereich: 'Lesen', uebungen: [
      { id: 'l2-bingo-1', titel: 'Geschichten mit Moral (1)', aufgaben: teil1 },
      { id: 'l2-bingo-2', titel: 'Geschichten mit Moral (2)', aufgaben: teil2 },
    ] }],
  });
})();
