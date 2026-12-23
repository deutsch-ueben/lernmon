// Lernmon – die Sammelwesen (eigene Figuren, als SVG gezeichnet).
'use strict';

const ELEMENTE = {
  blitz:   { name: 'Blitz',   symbol: '⚡', fach: 'mathe' },
  feuer:   { name: 'Feuer',   symbol: '🔥', fach: 'deutsch' },
  wasser:  { name: 'Wasser',  symbol: '💧', fach: 'lesen' },
  pflanze: { name: 'Pflanze', symbol: '🌿', fach: 'sach' },
  kristall:{ name: 'Kristall', symbol: '💎', fach: 'konz' },
  wind:    { name: 'Wind',    symbol: '🌀', fach: 'englisch' },
  klang:   { name: 'Klang',   symbol: '🎵', fach: 'musik' },
  stern:   { name: 'Stern',   symbol: '⭐', fach: null },
  legende: { name: 'Legende', symbol: '✨', fach: null },
  mythisch:{ name: 'Mythisch', symbol: '🔮', fach: null },
  bogen:   { name: 'Regenbogen', symbol: '🌈', fach: null },
};

// form: rund | hoch | birne ; ohren: spitz | rund | hase | keine ; augen: gross | schlitz
const FAMILIEN = [
  { key: 'zappel',  element: 'blitz',   namen: ['Zappel', 'Zapplor', 'Zappladon'],      farbe: '#5ad1e6', bauch: '#d9f7fc', akzent: '#ffd23f', form: 'rund',  ohren: 'keine' },
  { key: 'funzel',  element: 'blitz',   namen: ['Funzel', 'Funzelbert', 'Funzelfürst'], farbe: '#9b8cff', bauch: '#e2dcff', akzent: '#ffd23f', form: 'birne', ohren: 'keine' },
  { key: 'ziffi',   element: 'blitz',   namen: ['Ziffi', 'Ziffrax', 'Ziffragon'],       farbe: '#ffb03b', bauch: '#ffe6bf', akzent: '#ffef5c', form: 'hoch',  ohren: 'rund' },
  { key: 'glutti',  element: 'feuer',   namen: ['Glutti', 'Glutbert', 'Glutrex'],       farbe: '#ff6b4a', bauch: '#ffd2b8', akzent: '#ffcc33', form: 'rund',  ohren: 'rund' },
  { key: 'kokeli',  element: 'feuer',   namen: ['Kokeli', 'Kokelo', 'Kokelkaiser'],     farbe: '#e84a7f', bauch: '#ffc9dc', akzent: '#ff9a3c', form: 'hoch',  ohren: 'spitz' },
  { key: 'brutzel', element: 'feuer',   namen: ['Brutzel', 'Brutzlino', 'Brutzelkönig'],farbe: '#c0392b', bauch: '#f5b7a8', akzent: '#ffb02e', form: 'birne', ohren: 'hase' },
  { key: 'tropfi',  element: 'wasser',  namen: ['Tropfi', 'Tropfling', 'Tropfadon'],    farbe: '#4fb3ff', bauch: '#d4eeff', akzent: '#1e6fd9', form: 'birne', ohren: 'keine' },
  { key: 'blubbs',  element: 'wasser',  namen: ['Blubbs', 'Blubbert', 'Blubberwal'],    farbe: '#27c2b5', bauch: '#c8f5f0', akzent: '#0e7c86', form: 'rund',  ohren: 'rund' },
  { key: 'plitsch', element: 'wasser',  namen: ['Plitsch', 'Platscher', 'Platschkönig'],farbe: '#5b6ee8', bauch: '#d6dbff', akzent: '#9fe3ff', form: 'hoch',  ohren: 'hase' },
  { key: 'knospi',  element: 'pflanze', namen: ['Knospi', 'Knospling', 'Knospenhorn'],  farbe: '#7bd35a', bauch: '#e2f8d4', akzent: '#ff8fb3', form: 'rund',  ohren: 'keine' },
  { key: 'moosi',   element: 'pflanze', namen: ['Moosi', 'Moosbär', 'Moosriese'],       farbe: '#4f9d57', bauch: '#cdeac4', akzent: '#a0702e', form: 'birne', ohren: 'rund' },
  { key: 'zweigi',  element: 'pflanze', namen: ['Zweigi', 'Zweigolin', 'Zweigodor'],    farbe: '#b5884f', bauch: '#f0dcc0', akzent: '#5fbf4a', form: 'hoch',  ohren: 'spitz' },
  { key: 'glimmi',  element: 'kristall', namen: ['Glimmi', 'Glimmora', 'Glimmerion'],   farbe: '#b388ff', bauch: '#efe5ff', akzent: '#7fe3ff', form: 'birne', ohren: 'spitz' },
  { key: 'fokki',   element: 'kristall', namen: ['Fokki', 'Fokkulus', 'Fokkadin'],      farbe: '#ff8fc8', bauch: '#ffe3f1', akzent: '#c78bff', form: 'rund',  ohren: 'hase' },
  { key: 'flatti',  element: 'wind',    namen: ['Flatti', 'Flattoro', 'Flattarion'],   farbe: '#7fd8d8', bauch: '#e3fafa', akzent: '#b8ecff', form: 'birne', ohren: 'hase' },
  { key: 'wuschi',  element: 'wind',    namen: ['Wuschi', 'Wuschel', 'Wuschelsturm'],  farbe: '#a3b8ff', bauch: '#eef1ff', akzent: '#7fe3d8', form: 'rund',  ohren: 'rund' },
  { key: 'troeti',  element: 'klang',   namen: ['Tröti', 'Trötolo', 'Trötissimo'],     farbe: '#ff9ecf', bauch: '#ffe6f3', akzent: '#ffd84a', form: 'hoch',  ohren: 'keine' },
  { key: 'bimmel',  element: 'klang',   namen: ['Bimmel', 'Bimmelino', 'Bimmelkönig'], farbe: '#ffcf5c', bauch: '#fff4d1', akzent: '#e84393', form: 'rund',  ohren: 'spitz' },
  { key: 'drakoni', element: 'legende', selten: true, namen: ['Drakoni', 'Drakonius', 'Drakonarch'], farbe: '#7b5cff', bauch: '#e9e2ff', akzent: '#ffd84a', form: 'hoch',  ohren: 'spitz' },
  { key: 'lunari',  element: 'legende', selten: true, namen: ['Lunari', 'Lunaron', 'Lunarion'],       farbe: '#3a4fa8', bauch: '#dfe6ff', akzent: '#c9f0ff', form: 'rund',  ohren: 'hase' },
  { key: 'aureli',  element: 'legende', selten: true, namen: ['Aureli', 'Aurelion', 'Aurelikus'],     farbe: '#ffc93c', bauch: '#fff6d6', akzent: '#ff7b3c', form: 'birne', ohren: 'rund' },
  { key: 'nebuli',  element: 'legende', selten: true, namen: ['Nebuli', 'Nebulon', 'Nebularis'],      farbe: '#ff7eb6', bauch: '#ffe8f3', akzent: '#8ff0e0', form: 'rund',  ohren: 'spitz' },
  { key: 'orakeli', element: 'mythisch', mythisch: true, namen: ['Orakeli', 'Orakelon', 'Orakelion'],  farbe: '#5fc9c4', bauch: '#e2f8f6', akzent: '#b98cff', form: 'birne', ohren: 'keine' },
  { key: 'chronix', element: 'mythisch', mythisch: true, namen: ['Chronix', 'Chronikus', 'Chronarch'],   farbe: '#9fb4d6', bauch: '#eef3fb', akzent: '#ffd84a', form: 'hoch',  ohren: 'spitz' },
  { key: 'kosmona', element: 'mythisch', mythisch: true, namen: ['Kosmona', 'Kosmonara', 'Kosmonaria'], farbe: '#2c2f6e', bauch: '#cfd3ff', akzent: '#ff9de2', form: 'rund',  ohren: 'hase' },
  { key: 'prismo',  element: 'mythisch', mythisch: true, namen: ['Prismo', 'Prismaro', 'Prismarion'],    farbe: '#eef1ff', bauch: '#ffffff', akzent: '#7fd3ff', form: 'rund',  ohren: 'rund' },
  { key: 'sternli', element: 'stern',   namen: ['Sternli', 'Sternix', 'Sternenglanz'],  farbe: '#2f3a7a', bauch: '#c9cff7', akzent: '#ffd84a', form: 'rund',  ohren: 'spitz' },
  { key: 'bogi',    element: 'bogen',   namen: ['Bogi', 'Bogolino', 'Regenbogolin'],    farbe: '#ffffff', bauch: '#ffeefa', akzent: '#ff6fb5', form: 'birne', ohren: 'hase' },
];

const ENTWICKLUNG = [1, 8, 16]; // ab diesem Level: Stufe 1, 2, 3 (bis 28. November 2026: 1, 4, 9 – Wunsch: später entwickeln)
const ENTWICKLUNG_ALT = [1, 4, 9]; // nur für die einmalige Übernahme: schon erreichte Stufen bleiben

function familie(key) { return FAMILIEN.find(f => f.key === key); }

// XP, die von Level n auf n+1 nötig sind
function xpFuerLevel(n) { return 15 + 5 * n; }
function levelAusXp(xp) {
  let n = 1, rest = xp;
  while (rest >= xpFuerLevel(n) && n < 30) { rest -= xpFuerLevel(n); n++; }
  return { level: n, rest, noetig: xpFuerLevel(n) };
}
function stufeAusLevel(level) { return level >= ENTWICKLUNG[2] ? 3 : level >= ENTWICKLUNG[1] ? 2 : 1; }

function dunkler(hex, f = 0.75) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * f), g = Math.round(((n >> 8) & 255) * f), b = Math.round((n & 255) * f);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// Farben je Stufe: Baby heller, 3. Stufe kräftiger und farblich verschoben, Mega noch dunkler
function hexRgb(hex) { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function rgbHex(r, g, b) { return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
function mischen(a, b, t) { const x = hexRgb(a), y = hexRgb(b); return rgbHex(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t); }
function farbDreh(hex, grad, hell) {
  let [r, g, b] = hexRgb(hex).map(v => v / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let hh = 0, ss = 0; const l = (mx + mn) / 2;
  if (mx !== mn) { const d = mx - mn; ss = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh /= 6; }
  hh = (hh + grad / 360 + 1) % 1; const l2 = Math.max(0, Math.min(1, l * hell)); ss = Math.min(1, ss * 1.12);
  const q = l2 < .5 ? l2 * (1 + ss) : l2 + ss - l2 * ss, pp = 2 * l2 - q;
  const f = t => { t = (t + 1) % 1; return t < 1 / 6 ? pp + (q - pp) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? pp + (q - pp) * (2 / 3 - t) * 6 : pp; };
  return rgbHex(f(hh + 1 / 3) * 255, f(hh) * 255, f(hh - 1 / 3) * 255);
}
function stufenName(F, st) { return st >= 4 ? 'Mega-' + F.namen[2] : F.namen[Math.max(1, st) - 1]; }

// Zeichnet ein Wesen. stufe 1..3, 4 = Mega-Entwicklung. Gibt SVG-Markup zurück.
function zeichneWesen(key, stufe = 1, opt = {}) {
  const F = familie(key);
  const st = Math.min(4, Math.max(1, stufe));
  const basis = F.farbe;
  let c = basis === '#ffffff' ? basis : st === 1 ? mischen(basis, '#ffffff', .25) : st === 2 ? basis : st === 3 ? farbDreh(basis, 12, .9) : farbDreh(basis, -14, .72);
  // Riesenform (nach sehr guten Runden, für ein paar Runden): kräftigere, verschobene Farbe
  if (opt.riesig) c = farbDreh(c === '#ffffff' ? '#f3d2ff' : c, 30, .8);
  // Glanz-Farbe (ein zweites Mal ausgesuchtes Starter-Lernmon): ganz andere Farbe und Funkelsterne
  if (opt.glanz) c = c === '#ffffff' ? '#d9c8ff' : farbDreh(c, 150, 1.02);
  const cb = st >= 3 ? mischen(F.bauch, '#ffffff', .15) : F.bauch, ca = F.akzent, cd = dunkler(c === '#ffffff' ? '#e8d9f2' : c, 0.72);
  const rand = c === '#ffffff' ? '#c9b6dd' : cd;
  // Körpermaße je Form und Stufe
  const k = { rund: { rx: 52, ry: 46 }, hoch: { rx: 42, ry: 56 }, birne: { rx: 48, ry: 52 } }[F.form];
  const sk = [0, 0.74, 0.9, 1, 1.04][st];
  const rx = k.rx * sk, ry = k.ry * sk;
  const cx = 100, boden = 182, cy = boden - ry - 6;
  const kopfY = cy - ry * 0.25; // Augenhöhe
  const teile = { hinten: '', koerper: '', vorne: '' };
  const linie = `stroke="${rand}" stroke-width="3" stroke-linejoin="round"`;

  // --- hinten: Schweif, Flügel, Aura ---
  if (opt.riesig) {
    // Riesenform: großer Energiekranz mit Blitzen
    let d = '';
    for (let i = 0; i < 32; i++) { const w = i * Math.PI / 16, r2 = i % 2 ? ry + 28 : ry + 54; d += (i ? 'L' : 'M') + (cx + Math.cos(w) * r2).toFixed(1) + ' ' + (cy + Math.sin(w) * r2).toFixed(1); }
    teile.hinten += `<circle cx="${cx}" cy="${cy}" r="${ry + 48}" fill="#ff3d7f" opacity=".22"/><path d="${d}z" fill="#ffb000" opacity=".45"/><circle cx="${cx}" cy="${cy}" r="${ry + 24}" fill="#ffe14d" opacity=".35"/>`;
    for (let i = 0; i < 4; i++) {
      const w = Math.PI / 4 + i * Math.PI / 2, bx = cx + Math.cos(w) * (rx + 38), by = cy + Math.sin(w) * (ry + 32);
      teile.hinten += `<path d="M${bx} ${by - 14} l-7 13 h7 l-5 13 l13 -17 h-7 l5 -9 z" fill="#fff36b" stroke="#ff7a00" stroke-width="2" stroke-linejoin="round"/>`;
    }
  }
  if (st === 4 && opt.aura !== false) {
    // Mega: Strahlenkranz
    let d = '';
    for (let i = 0; i < 24; i++) { const w = i * Math.PI / 12, r2 = i % 2 ? ry + 24 : ry + 56; d += (i ? 'L' : 'M') + (cx + Math.cos(w) * r2).toFixed(1) + ' ' + (cy + Math.sin(w) * r2).toFixed(1); }
    teile.hinten += `<path d="${d}z" fill="${ca}" opacity=".38"/>`;
  }
  if ((st >= 3 || F.element === 'legende' || F.element === 'mythisch') && opt.aura !== false) {
    teile.hinten += `<circle cx="${cx}" cy="${cy}" r="${ry + 30}" fill="${ca}" opacity="${st === 4 ? .3 : .18}"/>`;
  }
  const el = F.element;
  const sx = cx + rx * 0.8, sy = cy + ry * 0.35; // Schweifansatz
  if (el === 'blitz') {
    const l = 26 + st * 10;
    teile.hinten += `<path d="M${sx} ${sy} l${l * .6} ${-l * .5} l${-l * .15} ${l * .25} l${l * .55} ${-l * .55} l${-l * .1} ${l * .45} l${-l * .35} ${-l * .05} l${l * .2} ${l * .5} z" fill="${ca}" ${linie}/>`;
  } else if (el === 'feuer') {
    const l = 18 + st * 9;
    teile.hinten += `<path d="M${sx - 4} ${sy + 4} q${l} ${-l * .2} ${l * 1.1} ${-l * 1.1}" fill="none" stroke="${c}" stroke-width="${7 + st}" stroke-linecap="round"/>` +
      flamme(sx - 4 + l * 1.1, sy + 4 - l * 1.1, 10 + st * 5, ca);
  } else if (el === 'wasser') {
    teile.hinten += `<path d="M${sx - 6} ${sy} q${18 + st * 6} ${-4} ${22 + st * 9} ${-20 - st * 6} q${-2} ${14} ${-8} ${24} q${8} ${4} ${14} ${14} q${-14} ${2} ${-28} ${-6} z" fill="${ca}" ${linie}/>`;
    for (let i = 0; i < st + 1; i++) teile.hinten += `<circle cx="${30 + i * 14}" cy="${60 + (i % 2) * 18 - i * 6}" r="${5 + (i % 2) * 3}" fill="none" stroke="${ca}" stroke-width="2.5" opacity=".7"/>`;
  } else if (el === 'pflanze') {
    teile.hinten += `<path d="M${sx - 4} ${sy + 6} q${16} ${2} ${22 + st * 4} ${-14}" fill="none" stroke="${cd}" stroke-width="5" stroke-linecap="round"/>` +
      blatt(sx + 18 + st * 4, sy - 8, 10 + st * 3, -30, '#5fbf4a');
  } else if (el === 'legende') {
    // Glitzerschweif mit Stern und Funkeln
    teile.hinten += `<path d="M${sx - 6} ${sy} q${22} ${-4} ${30 + st * 4} ${-26}" fill="none" stroke="${c}" stroke-width="${8 + st}" stroke-linecap="round"/>` + stern(sx + 24 + st * 4, sy - 28, 10 + st * 3, ca);
    for (let i = 0; i < 3 + st; i++) teile.hinten += stern(30 + (i * 47) % 140, 30 + (i * 31) % 60, 3 + (i % 3), '#fff6b0');
  } else if (el === 'mythisch') {
    // Schwebend: Schatten statt Füße, Energiekugeln, Bandschweif
    teile.hinten += `<ellipse cx="${cx}" cy="${boden + 4}" rx="${rx * .7}" ry="6" fill="#00000022"/>`;
    teile.hinten += `<path d="M${sx - 6} ${sy} q${18} ${-10} ${14 + st * 4} ${-24} q${-6} ${-14} ${12 + st * 3} ${-26}" fill="none" stroke="${ca}" stroke-width="${5 + st}" stroke-linecap="round"/>`;
    for (let i = 0; i < 3 + st; i++) { const w = i * 2 * Math.PI / (3 + st); teile.hinten += `<circle cx="${cx + Math.cos(w) * (rx + 26)}" cy="${cy + Math.sin(w) * (ry + 18)}" r="${4 + (i % 2) * 2}" fill="${ca}" opacity=".7"/>`; }
  } else if (el === 'wind') {
    // Wirbel-Schweif
    const r = 8 + st * 3;
    teile.hinten += `<path d="M${sx - 4} ${sy} q${14} ${-2} ${20 + st * 3} ${-12}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M${sx + 18 + st * 3} ${sy - 12} a${r} ${r} 0 1 1 ${r * 1.2} ${-r * .9} a${r * .6} ${r * .6} 0 1 1 ${-r * .5} ${r * .5}" fill="none" stroke="${ca}" stroke-width="${3 + st}" stroke-linecap="round"/>`;
  } else if (el === 'klang') {
    // Notenschweif
    teile.hinten += `<path d="M${sx - 4} ${sy} q${16} ${-2} ${24 + st * 3} ${-10}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` + note(sx + 24 + st * 3, sy - 12, 7 + st * 2, ca);
  } else if (el === 'kristall') {
    const g = 12 + st * 5;
    teile.hinten += `<path d="M${sx - 4} ${sy} q${14} ${-4} ${18 + st * 3} ${-16}" fill="none" stroke="${cd}" stroke-width="6" stroke-linecap="round"/>` + kristall(sx + 16 + st * 3, sy - 18 - g / 2, g, ca);
  } else if (el === 'stern' || el === 'bogen') {
    teile.hinten += `<path d="M${sx - 6} ${sy} q${20} ${-6} ${28 + st * 4} ${-24}" fill="none" stroke="${c === '#ffffff' ? '#ffd1ec' : c}" stroke-width="${8 + st}" stroke-linecap="round"/>` +
      stern(sx + 22 + st * 4, sy - 26, 9 + st * 3, ca);
  }
  // Flügel ab Stufe 3 (bei hoch und birne), Stufe 2 kleine Flügel bei stern/bogen
  if (st >= 3 || (st >= 2 && (el === 'stern' || el === 'bogen' || el === 'legende' || el === 'mythisch'))) {
    const w = st >= 3 ? 1 : 0.65;
    const flc = el === 'mythisch' ? '#e6dcff' : el === 'legende' ? '#fff3b0' : el === 'wind' ? '#d9f7ff' : el === 'klang' ? '#ffe3f1' : el === 'kristall' ? '#d7c4ff' : el === 'bogen' ? '#bde7ff' : el === 'feuer' ? ca : el === 'wasser' ? '#9fe3ff' : el === 'pflanze' ? '#8fdc6a' : el === 'stern' ? '#ffe680' : '#fff2a8';
    const ww = st === 4 ? [1.4, w] : [w];
    for (const [k2, w0] of ww.entries()) for (const s of [-1, 1]) {
      const w = w0, x0 = cx + s * rx * 0.55, y0 = cy - ry * (k2 === 0 && st === 4 ? .15 : .35);
      teile.hinten += `<path ${k2 === 0 && st === 4 ? 'opacity=".6"' : ''} d="M${x0} ${y0} q${s * 40 * w} ${-50 * w} ${s * 62 * w} ${-30 * w} q${-s * 6 * w} ${16 * w} ${-s * 16 * w} ${18 * w} q${s * 4 * w} ${14 * w} ${-s * 12 * w} ${22 * w} q${-s * 14 * w} ${0} ${-s * 34 * w} ${-10 * w} z" fill="${flc}" ${linie}/>`;
    }
  }

  // --- Ohren / Kopfschmuck (hinter dem Körper) ---
  const oy = cy - ry * 0.75;
  for (const s of [-1, 1]) {
    const ox = cx + s * rx * 0.55;
    if (F.ohren === 'spitz') {
      const hh = 22 + st * 8;
      teile.hinten += `<path d="M${ox - 13} ${oy + 10} L${ox + s * 8} ${oy - hh} L${ox + 13} ${oy + 6} z" fill="${c}" ${linie}/>` +
        `<path d="M${ox - 6} ${oy + 4} L${ox + s * 6} ${oy - hh + 12} L${ox + 7} ${oy + 2} z" fill="${cb}"/>`;
    } else if (F.ohren === 'rund') {
      const r = 11 + st * 3;
      teile.hinten += `<circle cx="${ox + s * 4}" cy="${oy - 2}" r="${r}" fill="${c}" ${linie}/><circle cx="${ox + s * 4}" cy="${oy - 2}" r="${r * .55}" fill="${cb}"/>`;
    } else if (F.ohren === 'hase') {
      const hh = 34 + st * 10;
      teile.hinten += `<ellipse cx="${ox + s * 6}" cy="${oy - hh / 2 + 6}" rx="${9 + st}" ry="${hh / 2}" transform="rotate(${s * 14} ${ox + s * 6} ${oy + 6})" fill="${c}" ${linie}/>` +
        `<ellipse cx="${ox + s * 6}" cy="${oy - hh / 2 + 8}" rx="${4 + st * .5}" ry="${hh / 2 - 6}" transform="rotate(${s * 14} ${ox + s * 6} ${oy + 6})" fill="${cb}"/>`;
    }
  }

  // --- Körper ---
  let koerper;
  if (F.form === 'birne') {
    koerper = `<path d="M${cx} ${cy - ry} C${cx + rx * .75} ${cy - ry} ${cx + rx * .8} ${cy - ry * .25} ${cx + rx * .85} ${cy + ry * .1} C${cx + rx * 1.12} ${cy + ry * .6} ${cx + rx * .7} ${cy + ry} ${cx} ${cy + ry} C${cx - rx * .7} ${cy + ry} ${cx - rx * 1.12} ${cy + ry * .6} ${cx - rx * .85} ${cy + ry * .1} C${cx - rx * .8} ${cy - ry * .25} ${cx - rx * .75} ${cy - ry} ${cx} ${cy - ry} z" fill="${c}" ${linie}/>`;
  } else {
    koerper = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" ${linie}/>`;
  }
  // Füße (mythische Lernmons schweben)
  if (el !== 'mythisch') teile.koerper += `<ellipse cx="${cx - rx * .45}" cy="${boden - 6}" rx="${12 + st * 2}" ry="8" fill="${cd}" ${linie}/><ellipse cx="${cx + rx * .45}" cy="${boden - 6}" rx="${12 + st * 2}" ry="8" fill="${cd}" ${linie}/>`;
  teile.koerper += koerper;
  // Regenbogen-Streifen für Bogi
  if (el === 'bogen') {
    const farben = ['#ff6b6b', '#ffb84d', '#ffe35c', '#6fd36f', '#5bb8ff', '#a77bff'];
    farben.forEach((f, i) => { teile.koerper += `<path d="M${cx - rx * .8} ${cy - ry * .45 + i * 5} q${rx * .8} ${-ry * .45} ${rx * 1.6} 0" fill="none" stroke="${f}" stroke-width="4" opacity=".85"/>`; });
  }
  // Bauch
  teile.koerper += `<ellipse cx="${cx}" cy="${cy + ry * .38}" rx="${rx * .58}" ry="${ry * .5}" fill="${cb}"/>`;
  // Muster je Element auf dem Bauch
  if (key === 'ziffi' && st < 3) teile.koerper += `<text x="${cx}" y="${cy + ry * .55}" font-size="${16 + st * 3}" font-weight="bold" text-anchor="middle" fill="${cd}" font-family="Arial">${['1', '+'][st - 1]}</text>`;
  // Ab Stufe 3: Brustabzeichen mit dem Zeichen der Art
  if (st >= 3) { const r3 = rx * .22; teile.koerper += `<circle cx="${cx}" cy="${cy + ry * .32}" r="${r3}" fill="#fff" stroke="${ca}" stroke-width="3.5"/><text x="${cx}" y="${cy + ry * .32 + r3 * .42}" font-size="${r3 * 1.15}" text-anchor="middle">${ELEMENTE[el].symbol}</text>`; }
  // Mega: Gürtel mit Edelstein
  if (st === 4) teile.koerper += `<path d="M${cx - rx * .86} ${cy + ry * .62} q${rx * .86} ${ry * .16} ${rx * 1.72} 0" fill="none" stroke="${cd}" stroke-width="8" stroke-linecap="round"/><circle cx="${cx}" cy="${cy + ry * .7}" r="7" fill="${ca}" stroke="#fff" stroke-width="2"/>`;
  if (key === 'sternli') for (let i = 0; i < 2 + st; i++) teile.koerper += stern(cx - rx * .55 + i * rx * .38, cy - ry * .55 + (i % 2) * 10, 3 + (i % 2) * 2, '#ffd84a');
  if (key === 'moosi') for (let i = 0; i < 3; i++) teile.koerper += `<circle cx="${cx - rx * .6 + i * rx * .6}" cy="${cy - ry * .7 + (i % 2) * 6}" r="${5 + st}" fill="#7bc96f" opacity=".8"/>`;
  // Arme ab Stufe 2, ab Stufe 3 mit Schulterpanzer
  if (st >= 2) {
    for (const s of [-1, 1]) {
      teile.koerper += `<ellipse cx="${cx + s * rx * .92}" cy="${cy + ry * .2}" rx="${8 + st}" ry="${14 + st * 2}" transform="rotate(${s * -25} ${cx + s * rx * .92} ${cy + ry * .2})" fill="${c}" ${linie}/>`;
      if (st >= 3) teile.koerper += `<path d="M${cx + s * rx * .7} ${cy - ry * .05} q${s * rx * .3} ${-ry * .22} ${s * rx * .46} ${ry * .08} q${-s * rx * .2} ${ry * .06} ${-s * rx * .46} ${-ry * .08} z" fill="${ca}" ${linie}/>`;
    }
  }

  // --- Gesicht ---
  const ax = rx * (F.form === 'hoch' ? 0.38 : 0.36), ar = (st === 1 ? 12.5 : st === 2 ? 11 : 10) * (sk + .25) / 1.1;
  // Stufe 2: Streifen auf der Stirn
  if (st === 2) for (let i = -1; i <= 1; i++) teile.vorne += `<path d="M${cx + i * 9} ${kopfY - ar * 2.3} l${i * 2} ${8}" stroke="${cd}" stroke-width="3.5" stroke-linecap="round"/>`;
  for (const s of [-1, 1]) {
    const ex = cx + s * ax;
    teile.vorne += `<ellipse cx="${ex}" cy="${kopfY}" rx="${ar}" ry="${ar * (st >= 3 ? 1.05 : 1.2)}" fill="#fff" stroke="${rand}" stroke-width="2"/>` +
      `<circle cx="${ex + s * 1.5}" cy="${kopfY + 2}" r="${ar * .62}" fill="${st === 4 ? ca : '#222'}"/>` + (st === 4 ? `<circle cx="${ex + s * 1.5}" cy="${kopfY + 2}" r="${ar * .32}" fill="#222"/>` : '') +
      `<circle cx="${ex + s * 1.5 - 3}" cy="${kopfY - 2}" r="${ar * .24}" fill="#fff"/>`;
    if (st >= 3) teile.vorne += `<path d="M${ex - s * ar * .8} ${kopfY - ar * 1.3} L${ex + s * ar} ${kopfY - ar * 1.65}" stroke="${rand}" stroke-width="3.5" stroke-linecap="round"/>`;
    // Wangen
    teile.vorne += `<ellipse cx="${cx + s * (ax + ar * .9)}" cy="${kopfY + ar * 1.5}" rx="${ar * .55}" ry="${ar * .35}" fill="#ff8fa3" opacity=".55"/>`;
  }
  const my = kopfY + ar * 1.7;
  if (st === 1) teile.vorne += `<path d="M${cx - 9} ${my} q9 11 18 0 z" fill="#7a2b2b"/><path d="M${cx - 5} ${my + 4} q5 4 10 0" fill="#ff8a8a"/>`;
  else if (st === 2) teile.vorne += `<path d="M${cx - 10} ${my} q10 9 20 0" fill="none" stroke="#3a2222" stroke-width="3" stroke-linecap="round"/>`;
  else teile.vorne += `<path d="M${cx - 12} ${my - 1} q12 12 24 0 z" fill="#7a2b2b"/><path d="M${cx - 8} ${my} l3 4 l3 -4 M${cx + 2} ${my} l3 4 l3 -4" fill="#fff"/>`;

  // --- Kopfschmuck je Element ---
  const ky = cy - ry;
  if (el === 'feuer') teile.vorne += flamme(cx, ky + 4, 8 + st * 5, ca);
  else if (el === 'blitz') teile.vorne += `<path d="M${cx + 2} ${ky + 2} l-${6 + st} -${12 + st * 4} h${8 + st * 2} l-${4} -${10 + st * 3}" fill="none" stroke="${ca}" stroke-width="${3 + st * .5}" stroke-linejoin="round" stroke-linecap="round"/>`;
  else if (el === 'wasser') teile.vorne += `<path d="M${cx} ${ky - 6 - st * 7} q${7 + st * 2} ${10 + st * 3} 0 ${14 + st * 4} q${-7 - st * 2} ${-4 - st * 3} 0 ${-14 - st * 4} z" fill="${ca}" ${linie}/>`;
  else if (el === 'pflanze') {
    teile.vorne += `<path d="M${cx} ${ky + 4} v-${8 + st * 3}" stroke="#3f8f35" stroke-width="4" stroke-linecap="round"/>` + blatt(cx - 2, ky - 4 - st * 3, 9 + st * 2, -140, '#5fbf4a') + blatt(cx + 2, ky - 4 - st * 3, 9 + st * 2, -40, '#77d65e');
    if (st >= 3) teile.vorne += blume(cx, ky - 14 - st * 3, 9, ca);
  } else if (el === 'stern') teile.vorne += `<path d="M${cx} ${ky + 2} v-${10 + st * 3}" stroke="${rand}" stroke-width="3"/>` + stern(cx, ky - 10 - st * 3, 7 + st * 2, ca);
  else if (el === 'bogen') teile.vorne += stern(cx, ky - 4 - st * 2, 6 + st * 2, '#ffd84a');
  else if (el === 'kristall') teile.vorne += kristall(cx, ky - 6 - st * 4, 10 + st * 4, ca);
  else if (el === 'legende') { for (const s2 of [-1, 1]) teile.vorne += `<path d="M${cx + s2 * 10} ${ky + 6} l${s2 * 6} ${-14 - st * 4} l${s2 * 6} ${14 + st * 4} z" fill="${ca}" stroke="#c99a00" stroke-width="2" stroke-linejoin="round"/>`; }
  else if (el === 'mythisch') teile.vorne += `<ellipse cx="${cx}" cy="${ky - 16 - st * 3}" rx="${20 + st * 3}" ry="6" fill="none" stroke="${ca}" stroke-width="4"/><path d="M${cx} ${kopfY - ar * 2.4} l6 7 l-6 7 l-6 -7 z" fill="${ca}" stroke="#fff" stroke-width="1.5"/>`;
  else if (el === 'klang') teile.vorne += note(cx + 4, ky - 4, 6 + st * 2, ca);
  else if (el === 'wind') teile.vorne += `<path d="M${cx - 10 - st * 2} ${ky - 2} q${6} ${-14 - st * 3} ${14} ${-6} q${8} ${8} ${-2} ${10}" fill="none" stroke="${ca}" stroke-width="${3 + st * .7}" stroke-linecap="round"/><path d="M${cx + 2} ${ky - 4} q${6} ${-10 - st * 3} ${12} ${-4}" fill="none" stroke="${ca}" stroke-width="${2.5 + st * .5}" stroke-linecap="round"/>`;
  // Krone in Stufe 3
  if (st >= 3 && opt.krone !== false) {
    const kw = st === 4 ? 36 : 26, kyy = ky - (el === 'pflanze' || el === 'stern' || el === 'kristall' || el === 'klang' || el === 'wind' || el === 'legende' || el === 'mythisch' ? 44 : el === 'wasser' ? 34 : el === 'feuer' ? 34 : 18);
    teile.vorne += `<path d="M${cx - kw / 2} ${kyy} l4 -14 l${kw / 4 - 4} 8 l${kw / 4 - 0} -12 l${kw / 4} 12 l${kw / 4 - 4} -8 l4 14 z" fill="#ffd84a" stroke="#c99a00" stroke-width="2" stroke-linejoin="round"/>`;
    if (st === 4) teile.vorne += `<circle cx="${cx}" cy="${kyy - 4}" r="4" fill="#e74c3c"/><circle cx="${cx - 10}" cy="${kyy - 3}" r="2.6" fill="#2d8ee6"/><circle cx="${cx + 10}" cy="${kyy - 3}" r="2.6" fill="#3fae4a"/>`;
  }

  // Riesenform: Kampfstreifen auf den Wangen, leuchtende Augen
  if (opt.riesig) for (const s of [-1, 1]) {
    const wx = cx + s * (ax + ar * 1.4);
    teile.vorne += `<path d="M${wx - 7} ${kopfY + ar * 1.1} l${4} ${5} l${4} ${-5} l${4} ${5}" fill="none" stroke="#ff2d6f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="${cx + s * ax}" cy="${kopfY}" r="${ar * 1.35}" fill="none" stroke="#ffe14d" stroke-width="2.5" opacity=".8"/>`;
  }
  if (opt.glanz) for (const [gx, gy, gr] of [[24, 44, 9], [178, 58, 7], [20, 128, 6], [182, 132, 9], [44, 18, 5], [158, 22, 6]]) teile.vorne += stern(gx, gy, gr, '#fff3a0');
  const trans = opt.riesig ? 'translate(-6 -2) scale(1.06)' : st === 4 ? 'translate(15 20) scale(.85)' : 'translate(9 12) scale(.91)';
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${opt.riesig ? 'Riesen-' : ''}${stufenName(F, st)}"${opt.riesig ? ' style="overflow:visible"' : ''}><g transform="${trans}">${teile.hinten}${teile.koerper}${teile.vorne}</g></svg>`;
}

function note(x, y, g, farbe) {
  return `<ellipse cx="${x}" cy="${y + g * .9}" rx="${g * .62}" ry="${g * .45}" transform="rotate(-20 ${x} ${y + g * .9})" fill="${farbe}" stroke="#7a2b4a" stroke-width="1.5"/><path d="M${x + g * .55} ${y + g * .8} V${y - g * 1.1} q${g * .5} ${g * .3} ${g * .9} ${g * .9}" fill="none" stroke="#7a2b4a" stroke-width="${Math.max(2, g * .22)}" stroke-linecap="round"/>`;
}
function kristall(x, y, g, farbe) {
  return `<path d="M${x} ${y - g * .6} L${x + g * .45} ${y - g * .1} L${x} ${y + g * .6} L${x - g * .45} ${y - g * .1} z" fill="${farbe}" stroke="#5b4bb7" stroke-width="2" stroke-linejoin="round"/><path d="M${x - g * .45} ${y - g * .1} L${x + g * .45} ${y - g * .1} M${x} ${y - g * .6} L${x - g * .12} ${y - g * .1} L${x} ${y + g * .6}" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/>`;
}
function flamme(x, y, g, farbe) {
  return `<path d="M${x} ${y} c${-g * .9} ${-g * .2} ${-g * .9} ${-g * 1.2} ${-g * .1} ${-g * 1.9} c${0} ${g * .6} ${g * .5} ${g * .7} ${g * .5} ${g * .1} c${g * .7} ${g * .6} ${g * .7} ${g * 1.6} ${-g * .4} ${g * 1.8} z" fill="${farbe}" stroke="#e8590c" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M${x} ${y - 2} c${-g * .4} ${-g * .1} ${-g * .4} ${-g * .6} ${0} ${-g}" fill="none" stroke="#fff3b0" stroke-width="${Math.max(2, g * .2)}" stroke-linecap="round"/>`;
}
function blatt(x, y, g, winkel, farbe) {
  return `<g transform="rotate(${winkel} ${x} ${y})"><path d="M${x} ${y} q${g} ${-g * .7} ${g * 2} 0 q${-g} ${g * .7} ${-g * 2} 0 z" fill="${farbe}" stroke="#3f8f35" stroke-width="2"/><path d="M${x} ${y} h${g * 1.7}" stroke="#3f8f35" stroke-width="1.5"/></g>`;
}
function stern(x, y, r, farbe) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const w = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r;
    d += (i ? 'L' : 'M') + (x + Math.cos(w) * rr).toFixed(1) + ' ' + (y + Math.sin(w) * rr).toFixed(1);
  }
  return `<path d="${d}z" fill="${farbe}" stroke="#c99a00" stroke-width="1.5" stroke-linejoin="round"/>`;
}
function blume(x, y, r, farbe) {
  let s = '';
  for (let i = 0; i < 5; i++) { const w = i * 72 * Math.PI / 180; s += `<circle cx="${x + Math.cos(w) * r * .7}" cy="${y + Math.sin(w) * r * .7}" r="${r * .55}" fill="${farbe}"/>`; }
  return s + `<circle cx="${x}" cy="${y}" r="${r * .45}" fill="#ffd84a"/>`;
}
