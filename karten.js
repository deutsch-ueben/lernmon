// Lernmon – Sammelkarten: nach jeder Runde eine Karte, je besser die Runde, desto seltener und stärker.
'use strict';

const SELTENHEIT = {
  normal:    { name: 'Normal',   sym: '●', stufe: 1, kp: [30, 60],   schaden: [10, 30] },
  selten:    { name: 'Selten',   sym: '◆', stufe: 2, kp: [70, 110],  schaden: [40, 70] },
  glitzer:   { name: 'Glitzer',  sym: '★', stufe: 3, kp: [120, 170], schaden: [80, 120] },
  legendaer: { name: 'Legendär', sym: '👑', stufe: 3, kp: [200, 250], schaden: [130, 200] },
};
const SELTEN_REIHE = ['normal', 'selten', 'glitzer', 'legendaer'];
const KARTEN_GESAMT = () => FAMILIEN.length * SELTEN_REIHE.length;

const ELEMENT_FARBE = {
  blitz: ['#f5c400', '#fff6c4'], feuer: ['#ef5a3c', '#ffe1d6'], wasser: ['#2d8ee6', '#dbeeff'], pflanze: ['#3fae4a', '#e0f6dd'],
  kristall: ['#8e44ad', '#f1e3ff'], wind: ['#0fa3a3', '#dff7f7'], legende: ['#b8860b', '#fff6d6'], mythisch: ['#5a3fa0', '#efe8ff'], klang: ['#e84393', '#ffe6f3'], stern: ['#2f3a7a', '#dfe3ff'], bogen: ['#ff6fb5', '#fff0f8'],
};
const ATTACKEN = {
  blitz: ['Funkenschlag', 'Donnerhüpfer', 'Zahlenblitz', 'Stromstoß'],
  feuer: ['Glutpuster', 'Funkenregen', 'Flammenwirbel', 'Buchstabenfeuer'],
  wasser: ['Blubberstrahl', 'Tropfenregen', 'Wellenwirbel', 'Lesestrudel'],
  pflanze: ['Blätterwirbel', 'Rankenpeitsche', 'Samenhagel', 'Waldbrise'],
  kristall: ['Glitzerblick', 'Kristallschild', 'Gedankenblitz', 'Spiegeltrick'],
  wind: ['Hello-Wirbel', 'Wortbrise', 'Sturmsprung', 'Weltreise'],
  mythisch: ['Gedankenwelle', 'Zeitsprung', 'Sternentor', 'Prismastrahl'],
  legende: ['Sternenregen', 'Goldglanz', 'Himmelssturm', 'Wunderstrahl'],
  klang: ['Trötenstoß', 'Glockenklang', 'Rhythmustrommel', 'Melodiewelle'],
  stern: ['Sternenstaub', 'Kometenschweif', 'Mondsprung'],
  bogen: ['Regenbogenstrahl', 'Farbenzauber', 'Wolkentanz'],
};
const ATTACKE_TEXT = {
  blitz: 'Lädt sich mit jeder richtigen Rechnung auf.', feuer: 'Brennt vor Eifer beim Schreiben.', wasser: 'Fließt leicht durch jeden Text.',
  pflanze: 'Wächst mit allem, was es über die Welt lernt.', kristall: 'Bleibt ganz ruhig und konzentriert.', wind: 'Fliegt mit jedem neuen englischen Wort weiter.', legende: 'Zeigt sich nur nach vielen guten Runden.', mythisch: 'Uralt, geheimnisvoll und sehr klug.', klang: 'Singt jede Melodie nach dem ersten Hören.', stern: 'Leuchtet am hellsten nach dem Tagesmix.', bogen: 'Zeigt sich nur echten Profis.',
};

function kartenNummer(familienKey, seltenheit) {
  return FAMILIEN.findIndex(f => f.key === familienKey) * SELTEN_REIHE.length + SELTEN_REIHE.indexOf(seltenheit) + 1;
}

// Neue Karte erzeugen. element: Element des Fachs (oder null = alle)
function neueKarte(seltenheit, element) {
  const kand = FAMILIEN.filter(f => element ? f.element === element : true);
  const F = h.waehle(kand), R = SELTENHEIT[seltenheit];
  const runden10 = n => Math.round(n / 10) * 10;
  return {
    f: F.key, r: seltenheit, st: R.stufe,
    kp: runden10(h.zz(R.kp[0], R.kp[1])),
    angriff: h.waehle(ATTACKEN[F.element]),
    schaden: runden10(h.zz(R.schaden[0], R.schaden[1])),
    d: new Date().toISOString().slice(0, 10),
  };
}

// Schwäche und Resistenz je Element (eigene Regeln der Lernmon-Welt)
const TYP_REGELN = {
  feuer:    { schwach: 'wasser',   stark: 'pflanze' },
  wasser:   { schwach: 'blitz',    stark: 'feuer' },
  pflanze:  { schwach: 'feuer',    stark: 'wasser' },
  blitz:    { schwach: 'pflanze',  stark: 'wasser' },
  kristall: { schwach: 'blitz',    stark: 'kristall' },
  wind:     { schwach: 'kristall', stark: 'pflanze' },
  legende:  { schwach: null,       stark: 'blitz' },
  mythisch: { schwach: null,       stark: 'legende' },
  klang:    { schwach: 'wind',     stark: 'kristall' },
  stern:    { schwach: 'kristall', stark: 'feuer' },
  bogen:    { schwach: null,       stark: 'stern' },
};
// Kleine, feste Zufallszahl aus der Karte (damit ältere Karten gleich aussehen wie beim ersten Anzeigen)
function kartenZahl(k, n) { let x = 0; for (const c of k.f + k.r + k.kp + k.angriff) x = (x * 31 + c.charCodeAt(0)) % 9973; return x % n; }

function karteHtml(k, opt = {}) {
  const F = familie(k.f), E = ELEMENTE[F.element], [farbe, hell] = ELEMENT_FARBE[F.element], R = SELTENHEIT[k.r];
  const nr = String(kartenNummer(k.f, k.r)).padStart(3, '0'), ges = String(KARTEN_GESAMT()).padStart(3, '0');
  const stufeZahl = SELTEN_REIHE.indexOf(k.r);
  const energie = E.symbol.repeat(Math.min(3, stufeZahl + 1));
  // zweite, schwächere Attacke ab „Selten“
  const andere = ATTACKEN[F.element].filter(a => a !== k.angriff);
  const angriff2 = k.angriff2 || andere[kartenZahl(k, andere.length)];
  const schaden2 = k.schaden2 || Math.max(10, Math.round(k.schaden * 0.45 / 10) * 10);
  const regel = TYP_REGELN[F.element] || {};
  const sym = el => el ? ELEMENTE[el].symbol : '–';
  const rueckzug = '◯'.repeat(Math.max(1, Math.min(3, k.st)));
  return `<div class="lkarte r-${k.r}" style="--c:${farbe};--hell:${hell}">
    <div class="innen">
      <div class="kz"><span class="kname">${esc(F.namen[k.st - 1])}</span><span class="kp">KP ${k.kp} ${E.symbol}</span></div>
      <div class="fenster">${zeichneWesen(k.f, k.st, { aura: k.r !== 'normal' })}</div>
      <div class="ktyp">Stufe ${k.st} · ${E.name}-Lernmon</div>
      ${stufeZahl >= 1 ? `<div class="angriff klein2"><span>${E.symbol} ${esc(angriff2)}</span><span>${schaden2}</span></div>` : ''}
      <div class="angriff"><span>${energie} ${esc(k.angriff)}</span><span>${k.schaden}${stufeZahl >= 2 ? '+' : ''}</span></div>
      <div class="ktext">${esc(ATTACKE_TEXT[F.element])}</div>
      <div class="kwerte"><span>Schwäche<br>${sym(regel.schwach)}${regel.schwach ? ' ×2' : ''}</span><span>Resistenz<br>${sym(regel.stark)}${regel.stark ? ' −20' : ''}</span><span>Rückzug<br>${rueckzug}</span></div>
      <div class="kfuss"><span>${R.sym} ${R.name}</span><span>Illus. Lernmon-Studio</span><span>Nr. ${nr}/${ges}</span></div>
    </div></div>`;
}

function karteRueckseite() {
  return `<div class="lkarte rueckseite"><div class="innen"><div class="logo">Lern<br>mon</div><div class="logo-stern">★</div></div></div>`;
}
