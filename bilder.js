// Lernmon – gezeichnete Bilder (SVG) für Aufgaben: Uhr, Zahlenstrahl, Geld, Formen, Diagramme …
'use strict';

const Bild = {
  svg(w, hh, inhalt) { return `<svg viewBox="0 0 ${w} ${hh}" width="${w}" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">${inhalt}</svg>`; },

  uhr(std, min, opt = {}) {
    const c = 110, r = 96;
    let s = `<circle cx="${c}" cy="${c}" r="${r}" fill="#fff" stroke="#6c5ce7" stroke-width="8"/>`;
    for (let i = 0; i < 60; i++) {
      const w = i * 6 * Math.PI / 180, l = i % 5 ? 6 : 13;
      s += `<line x1="${c + Math.sin(w) * (r - 6)}" y1="${c - Math.cos(w) * (r - 6)}" x2="${c + Math.sin(w) * (r - 6 - l)}" y2="${c - Math.cos(w) * (r - 6 - l)}" stroke="#2d2a4a" stroke-width="${i % 5 ? 1.5 : 3.5}"/>`;
    }
    for (let i = 1; i <= 12; i++) {
      const w = i * 30 * Math.PI / 180;
      s += `<text x="${c + Math.sin(w) * (r - 30)}" y="${c - Math.cos(w) * (r - 30) + 7}" font-size="20" font-weight="700" text-anchor="middle" fill="#2d2a4a">${i}</text>`;
    }
    const wm = min * 6 * Math.PI / 180, ws = ((std % 12) + min / 60) * 30 * Math.PI / 180;
    s += `<line x1="${c}" y1="${c}" x2="${c + Math.sin(ws) * 50}" y2="${c - Math.cos(ws) * 50}" stroke="#e74c3c" stroke-width="9" stroke-linecap="round"/>`;
    s += `<line x1="${c}" y1="${c}" x2="${c + Math.sin(wm) * 76}" y2="${c - Math.cos(wm) * 76}" stroke="#2d2a4a" stroke-width="6" stroke-linecap="round"/>`;
    s += `<circle cx="${c}" cy="${c}" r="7" fill="#2d2a4a"/>`;
    return this.svg(220, 220, s);
  },

  // Zahlenstrahl von a bis b, Striche alle 'schritt', Beschriftung alle 'beschr', Pfeil bei 'markiert'
  zahlenstrahl(a, b, schritt, beschr, markiert, opt = {}) {
    const w = 640, x0 = 30, x1 = w - 30, y = 70;
    const X = v => x0 + (v - a) / (b - a) * (x1 - x0);
    let s = `<line x1="${x0 - 10}" y1="${y}" x2="${x1 + 14}" y2="${y}" stroke="#2d2a4a" stroke-width="3"/><path d="M${x1 + 18} ${y} l-10 -6 v12 z" fill="#2d2a4a"/>`;
    for (let v = a; v <= b + 1e-9; v += schritt) {
      const gross = Math.abs((v - a) % beschr) < 1e-9 || Math.abs(((v - a) % beschr) - beschr) < 1e-9;
      s += `<line x1="${X(v)}" y1="${y - (gross ? 14 : 8)}" x2="${X(v)}" y2="${y + (gross ? 14 : 8)}" stroke="#2d2a4a" stroke-width="${gross ? 3 : 1.5}"/>`;
      if (gross && !(opt.ohne || []).includes(v)) s += `<text x="${X(v)}" y="${y + 38}" font-size="${b >= 100000 ? 12 : b >= 10000 ? 15 : 20}" text-anchor="middle" fill="#2d2a4a">${h.zahl(v)}</text>`;
    }
    if (markiert !== undefined && markiert !== null) s += `<path d="M${X(markiert)} ${y - 18} l-11 -22 h22 z" fill="#e74c3c"/>`;
    return this.svg(w, 120, s);
  },

  // Plättchen im Zehnerfeld/Zwanzigerfeld
  punkte(n, opt = {}) {
    const felder = n > 10 || opt.zwanzig ? 20 : 10;
    const zeilen = felder / 5, g = 44;
    let s = '';
    for (let i = 0; i < felder; i++) {
      const z = Math.floor(i / 5), sp = i % 5, x = 10 + sp * g + (sp >= 5 ? 6 : 0), yy = 10 + z * g + (z >= 2 ? 10 : 0);
      s += `<rect x="${x}" y="${yy}" width="${g}" height="${g}" fill="#fff" stroke="#6c5ce7" stroke-width="2"/>`;
      if (i < n) s += `<circle cx="${x + g / 2}" cy="${yy + g / 2}" r="15" fill="${i < 10 ? '#e74c3c' : '#2d8ee6'}"/>`;
    }
    return this.svg(5 * g + 20, zeilen * g + 30, s);
  },

  // Zehnerstangen und Einerwürfel (Hunderterwürfel optional)
  stellen(hu, ze, ei) {
    let s = '', x = 10;
    for (let i = 0; i < hu; i++) { s += `<rect x="${x}" y="10" width="80" height="80" fill="#ffd84a" stroke="#c99a00" stroke-width="2"/>`; for (let k = 1; k < 10; k++) s += `<line x1="${x + k * 8}" y1="10" x2="${x + k * 8}" y2="90" stroke="#c99a00" stroke-width=".6"/><line x1="${x}" y1="${10 + k * 8}" x2="${x + 80}" y2="${10 + k * 8}" stroke="#c99a00" stroke-width=".6"/>`; x += 90; }
    for (let i = 0; i < ze; i++) { s += `<rect x="${x}" y="10" width="10" height="80" fill="#2d8ee6" stroke="#1b5fa3" stroke-width="1.5"/>`; for (let k = 1; k < 10; k++) s += `<line x1="${x}" y1="${10 + k * 8}" x2="${x + 10}" y2="${10 + k * 8}" stroke="#1b5fa3" stroke-width=".6"/>`; x += 14; }
    x += 6;
    for (let i = 0; i < ei; i++) { s += `<rect x="${x + (i % 3) * 12}" y="${66 - Math.floor(i / 3) * 12}" width="10" height="10" fill="#e74c3c" stroke="#a5281b" stroke-width="1.2"/>`; }
    x += 40;
    return this.svg(Math.max(x, 120), 100, s);
  },

  // Geld: Liste in Cent (Münzen und Scheine)
  geld(liste) {
    let s = '', x = 6;
    const scheinFarbe = { 500: '#9ea7ad', 1000: '#e07a6e', 2000: '#6f9fd8', 5000: '#f0a35a', 10000: '#6fbf73' };
    for (const c of liste) {
      if (c >= 500) {
        s += `<rect x="${x}" y="8" width="112" height="62" rx="6" fill="${scheinFarbe[c] || '#aaa'}" stroke="#555" stroke-width="1.5"/><rect x="${x + 8}" y="16" width="38" height="46" rx="4" fill="#fff" opacity=".35"/><text x="${x + 80}" y="50" font-size="24" font-weight="800" text-anchor="middle" fill="#fff" stroke="#333" stroke-width=".6">${c / 100} €</text>`;
        x += 120;
      } else {
        const gr = { 1: 15, 2: 17, 5: 19, 10: 18, 20: 20, 50: 22, 100: 21, 200: 23 }[c];
        const kupfer = c <= 5, gold = c >= 10 && c <= 50;
        const cx = x + gr + 2;
        if (c === 100) s += `<circle cx="${cx}" cy="40" r="${gr}" fill="#e8c35a" stroke="#8a6d1a" stroke-width="1.5"/><circle cx="${cx}" cy="40" r="${gr * .68}" fill="#d9dde0" stroke="#888" stroke-width="1"/>`;
        else if (c === 200) s += `<circle cx="${cx}" cy="40" r="${gr}" fill="#d9dde0" stroke="#777" stroke-width="1.5"/><circle cx="${cx}" cy="40" r="${gr * .68}" fill="#e8c35a" stroke="#8a6d1a" stroke-width="1"/>`;
        else s += `<circle cx="${cx}" cy="40" r="${gr}" fill="${kupfer ? '#d08b55' : gold ? '#e8c35a' : '#ccc'}" stroke="${kupfer ? '#8a4f24' : '#8a6d1a'}" stroke-width="1.5"/>`;
        s += `<text x="${cx}" y="${46}" font-size="${c >= 100 ? 15 : 14}" font-weight="800" text-anchor="middle" fill="#2d2a4a">${c >= 100 ? c / 100 + '€' : c + 'c'}</text>`;
        x += gr * 2 + 8;
      }
    }
    return this.svg(Math.max(x, 60), 80, s);
  },

  form(name, farbe = '#6c5ce7') {
    const f = `fill="${farbe}" fill-opacity=".25" stroke="${farbe}" stroke-width="5" stroke-linejoin="round"`;
    const d = {
      Kreis: `<circle cx="80" cy="70" r="55" ${f}/>`,
      Dreieck: `<path d="M80 12 L145 128 L15 128 z" ${f}/>`,
      Quadrat: `<rect x="22" y="12" width="116" height="116" ${f}/>`,
      Rechteck: `<rect x="5" y="30" width="150" height="80" ${f}/>`,
      Fünfeck: `<path d="M80 10 L142 55 L118 128 L42 128 L18 55 z" ${f}/>`,
      Sechseck: `<path d="M45 12 L115 12 L150 70 L115 128 L45 128 L10 70 z" ${f}/>`,
      Oval: `<ellipse cx="80" cy="70" rx="72" ry="45" ${f}/>`,
    }[name];
    return this.svg(160, 140, d);
  },

  koerper(name) {
    const L = 'stroke="#2d2a4a" stroke-width="3" stroke-linejoin="round"';
    const d = {
      Würfel: `<path d="M30 60 h80 v80 h-80 z" fill="#ffd84a" ${L}/><path d="M30 60 l35 -30 h80 l-35 30 z" fill="#ffe680" ${L}/><path d="M110 60 l35 -30 v80 l-35 30 z" fill="#e6bf2e" ${L}/>`,
      Quader: `<path d="M15 70 h120 v65 h-120 z" fill="#6fbf73" ${L}/><path d="M15 70 l30 -28 h120 l-30 28 z" fill="#9ad49d" ${L}/><path d="M135 70 l30 -28 v65 l-30 28 z" fill="#4f9d57" ${L}/>`,
      Kugel: `<circle cx="90" cy="85" r="60" fill="#e74c3c" ${L}/><ellipse cx="70" cy="62" rx="16" ry="11" fill="#fff" opacity=".5"/>`,
      Zylinder: `<path d="M45 40 v90 a45 14 0 0 0 90 0 v-90" fill="#2d8ee6" ${L}/><ellipse cx="90" cy="40" rx="45" ry="14" fill="#7fbdf5" ${L}/>`,
      Kegel: `<path d="M90 15 L140 130 a50 15 0 0 1 -100 0 z" fill="#ff9f43" ${L}/><path d="M40 130 a50 15 0 0 0 100 0" fill="none" ${L}/>`,
      Pyramide: `<path d="M90 15 L35 120 L110 140 z" fill="#c39bd3" ${L}/><path d="M90 15 L110 140 L150 110 z" fill="#9b59b6" ${L}/>`,
    }[name];
    return this.svg(180, 160, d);
  },

  // Säulendiagramm: [[Beschriftung, Wert], …]
  saeulen(daten, opt = {}) {
    const max = Math.max(...daten.map(d => d[1])), step = opt.schritt || (max > 20 ? 5 : max > 10 ? 2 : 1);
    const oben = Math.ceil(max / step) * step, w = 70 + daten.length * 80, hh = 230, y0 = 190, sk = 160 / oben;
    let s = '';
    for (let v = 0; v <= oben; v += step) s += `<line x1="50" y1="${y0 - v * sk}" x2="${w - 10}" y2="${y0 - v * sk}" stroke="#ddd"/><text x="42" y="${y0 - v * sk + 6}" font-size="15" text-anchor="end" fill="#555">${v}</text>`;
    const farben = ['#e74c3c', '#2d8ee6', '#3fae4a', '#f5b301', '#9b59b6', '#ff7f50'];
    daten.forEach((d, i) => {
      const x = 66 + i * 80;
      s += `<rect x="${x}" y="${y0 - d[1] * sk}" width="50" height="${d[1] * sk}" fill="${farben[i % 6]}" rx="4"/><text x="${x + 25}" y="${y0 + 26}" font-size="${d[0].length > 3 ? 16 : 26}" text-anchor="middle">${d[0]}</text>`;
    });
    s += `<line x1="50" y1="${y0}" x2="${w - 10}" y2="${y0}" stroke="#2d2a4a" stroke-width="2"/>`;
    return this.svg(w, hh, s);
  },

  // Strichliste für Zahl n
  striche(n) {
    let s = '', x = 10;
    for (let i = 0; i < n; i++) {
      if (i % 5 === 4) { s += `<line x1="${x - 52}" y1="52" x2="${x - 4}" y2="12" stroke="#2d2a4a" stroke-width="4" stroke-linecap="round"/>`; x += 18; continue; }
      s += `<line x1="${x}" y1="10" x2="${x}" y2="55" stroke="#2d2a4a" stroke-width="4" stroke-linecap="round"/>`; x += 14;
    }
    return this.svg(Math.max(x + 10, 60), 65, s);
  },

  // Bruch als Kreis oder Streifen
  bruch(nenner, zaehler, art = 'kreis') {
    let s = '';
    if (art === 'kreis') {
      const c = 80, r = 70;
      for (let i = 0; i < nenner; i++) {
        const a0 = -Math.PI / 2 + i * 2 * Math.PI / nenner, a1 = a0 + 2 * Math.PI / nenner;
        const gr = (a1 - a0) > Math.PI ? 1 : 0;
        const p = nenner === 1 ? `<circle cx="${c}" cy="${c}" r="${r}"` : `<path d="M${c} ${c} L${c + r * Math.cos(a0)} ${c + r * Math.sin(a0)} A${r} ${r} 0 ${gr} 1 ${c + r * Math.cos(a1)} ${c + r * Math.sin(a1)} z"`;
        s += `${p} fill="${i < zaehler ? '#ff9f43' : '#fff'}" stroke="#2d2a4a" stroke-width="3"/>`;
      }
      return this.svg(160, 160, s);
    }
    const w = 300 / nenner;
    for (let i = 0; i < nenner; i++) s += `<rect x="${10 + i * w}" y="10" width="${w}" height="60" fill="${i < zaehler ? '#2d8ee6' : '#fff'}" stroke="#2d2a4a" stroke-width="3"/>`;
    return this.svg(320, 80, s);
  },

  // Rechteck auf Kästchenraster (b × h Kästchen)
  raster(b, hh, opt = {}) {
    const g = Math.min(36, Math.floor(300 / Math.max(b, hh))), w = (b + 2) * g, H = (hh + 2) * g;
    let s = '';
    for (let x = 0; x <= b + 2; x++) s += `<line x1="${x * g}" y1="0" x2="${x * g}" y2="${H}" stroke="#d6e4f5"/>`;
    for (let y = 0; y <= hh + 2; y++) s += `<line x1="0" y1="${y * g}" x2="${w}" y2="${y * g}" stroke="#d6e4f5"/>`;
    s += `<rect x="${g}" y="${g}" width="${b * g}" height="${hh * g}" fill="${opt.fuellen === false ? 'none' : '#ffd84a'}" fill-opacity=".55" stroke="#e74c3c" stroke-width="4"/>`;
    if (opt.mass) s += `<text x="${g + b * g / 2}" y="${g - 6}" font-size="16" text-anchor="middle" fill="#2d2a4a">${opt.mass[0]}</text><text x="${g + b * g + 6}" y="${g + hh * g / 2 + 5}" font-size="16" fill="#2d2a4a">${opt.mass[1]}</text>`;
    return this.svg(w + (opt.mass ? 60 : 0), H, s);
  },

  // Schriftliche Rechnung untereinander. zeilen: ['345', '+ 128'] ; ergebnis leer
  schriftlich(zeilen, opt = {}) {
    const stellen = Math.max(...zeilen.map(z => z.replace(/[^\d]/g, '').length)) + 1, g = 34;
    const w = (stellen + 1) * g + 20;
    let s = '';
    for (let x = 0; x <= stellen + 1; x++) s += `<line x1="${10 + x * g}" y1="0" x2="${10 + x * g}" y2="${(zeilen.length + 1.3) * g}" stroke="#d6e4f5"/>`;
    zeilen.forEach((z, i) => {
      const zeichen = z.replace(/\s/g, '');
      const op = /^[+−\-·×:]/.test(zeichen) ? zeichen[0] : '';
      const ziffern = op ? zeichen.slice(1) : zeichen;
      if (op) s += `<text x="${10 + g / 2}" y="${(i + 1) * g - 8}" font-size="26" text-anchor="middle" fill="#2d2a4a">${op}</text>`;
      [...ziffern].reverse().forEach((c, k) => { s += `<text x="${10 + (stellen + .5 - k) * g}" y="${(i + 1) * g - 8}" font-size="28" font-weight="700" text-anchor="middle" fill="#2d2a4a">${c}</text>`; });
    });
    s += `<line x1="10" y1="${zeilen.length * g + 3}" x2="${w - 10}" y2="${zeilen.length * g + 3}" stroke="#2d2a4a" stroke-width="3"/>`;
    return this.svg(w, (zeilen.length + 1.3) * g, s);
  },

  // Muster aus Emojis/Formen mit Lücke am Ende
  reihe(elemente) {
    return `<div style="font-size:46px;letter-spacing:4px">${elemente.join(' ')}</div>`;
  },

  // Rechenmauer mit 3 Ebenen; werte = [unten1, unten2, unten3, mitte1, mitte2, oben]; null = Lücke "?"
  mauer(werte) {
    const g = 80, pos = [[0, 2], [1, 2], [2, 2], [.5, 1], [1.5, 1], [1, 0]];
    let s = '';
    pos.forEach(([x, y], i) => {
      const X = 10 + x * g, Y = 10 + y * 50;
      s += `<rect x="${X}" y="${Y}" width="${g}" height="50" fill="${werte[i] === null ? '#fff7d6' : '#fff'}" stroke="#c0392b" stroke-width="3"/><text x="${X + g / 2}" y="${Y + 34}" font-size="24" font-weight="700" text-anchor="middle" fill="${werte[i] === null ? '#e67e22' : '#2d2a4a'}">${werte[i] === null ? '?' : werte[i]}</text>`;
    });
    return this.svg(3 * g + 20, 170, s);
  },

  // Symmetrie: Kästchenmuster mit Spiegelachse; links gefüllt, Frage ob rechts symmetrisch
  spiegel(links, rechts) {
    const g = 26, n = links.length; let s = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < 4; x++) {
      s += `<rect x="${10 + x * g}" y="${10 + y * g}" width="${g}" height="${g}" fill="${links[y][x] ? '#2d8ee6' : '#fff'}" stroke="#ccc"/>`;
      s += `<rect x="${10 + (4 + x) * g + 6}" y="${10 + y * g}" width="${g}" height="${g}" fill="${rechts[y][x] ? '#2d8ee6' : '#fff'}" stroke="#ccc"/>`;
    }
    s += `<line x1="${10 + 4 * g + 3}" y1="2" x2="${10 + 4 * g + 3}" y2="${n * g + 18}" stroke="#e74c3c" stroke-width="4" stroke-dasharray="8 5"/>`;
    return this.svg(8 * g + 26, n * g + 20, s);
  },

  // Stellentafel: kopf ['H','Z','E'], werte ['3','?','5']
  stellentafel(kopf, werte) {
    const g = 64, w = kopf.length * g + 20;
    let s = '';
    kopf.forEach((k, i) => {
      s += `<rect x="${10 + i * g}" y="10" width="${g}" height="40" fill="#e8e4ff" stroke="#6c5ce7" stroke-width="2"/><text x="${10 + i * g + g / 2}" y="38" font-size="22" font-weight="800" text-anchor="middle" fill="#2d2a4a">${k}</text>`;
      s += `<rect x="${10 + i * g}" y="50" width="${g}" height="56" fill="${werte[i] === '?' ? '#fff7d6' : '#fff'}" stroke="#6c5ce7" stroke-width="2"/><text x="${10 + i * g + g / 2}" y="88" font-size="28" font-weight="800" text-anchor="middle" fill="${werte[i] === '?' ? '#e67e22' : '#2d2a4a'}">${werte[i]}</text>`;
    });
    return this.svg(w, 116, s);
  },

  // Hunderterfeld: 10 × 10 Punkte, die ersten n gefärbt
  hunderterfeld(n) {
    let s = '';
    for (let i = 0; i < 100; i++) {
      const r = Math.floor(i / 10), c = i % 10;
      s += `<circle cx="${18 + c * 26 + (c >= 5 ? 6 : 0)}" cy="${18 + r * 26 + (r >= 5 ? 6 : 0)}" r="10" fill="${i < n ? '#e74c3c' : '#fff'}" stroke="#bbb" stroke-width="1.5"/>`;
    }
    return this.svg(290, 290, s);
  },

  // Verstreute Punkte zum Schätzen
  streuung(n) {
    let s = ''; const pos = [];
    for (let i = 0; i < n; i++) {
      let x, y, v = 0;
      do { x = 15 + Math.random() * 370; y = 15 + Math.random() * 170; v++; } while (v < 30 && pos.some(([a, b]) => Math.hypot(a - x, b - y) < 14));
      pos.push([x, y]); s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="6" fill="#2d8ee6"/>`;
    }
    return this.svg(400, 200, s);
  },

  // Würfelbau: Türme nebeneinander (Höhen), schräg von vorne
  wuerfelbau(hoehen) {
    const g = 34, d = 14; let s = '';
    const H = Math.max(...hoehen);
    hoehen.forEach((hh, i) => {
      for (let k = 0; k < hh; k++) {
        const x = 12 + i * g, y = 12 + d + (H - k - 1) * g;
        s += `<path d="M${x} ${y} l${d} ${-d} h${g} l${-d} ${d} z" fill="#ffe680" stroke="#8a6d1a" stroke-width="1.5"/>`;
        s += `<path d="M${x + g} ${y} l${d} ${-d} v${g} l${-d} ${d} z" fill="#e6bf2e" stroke="#8a6d1a" stroke-width="1.5"/>`;
        s += `<rect x="${x}" y="${y}" width="${g}" height="${g}" fill="#ffd84a" stroke="#8a6d1a" stroke-width="1.5"/>`;
      }
    });
    return this.svg(hoehen.length * g + d + 26, H * g + d + 24, s);
  },

  // Malkreuz: kopfZeile (z. B. [20, 3]), kopfSpalte ([10, 4]), werte[r][c] oder '?'
  malkreuz(oben, links, werte) {
    const g = 70; const w = (oben.length + 1) * g + 20, hh = (links.length + 1) * 44 + 20;
    let s = `<rect x="10" y="10" width="${g}" height="44" fill="#e8e4ff" stroke="#6c5ce7" stroke-width="2"/><text x="${10 + g / 2}" y="40" font-size="24" font-weight="800" text-anchor="middle">·</text>`;
    oben.forEach((o, i) => { s += `<rect x="${10 + (i + 1) * g}" y="10" width="${g}" height="44" fill="#e8e4ff" stroke="#6c5ce7" stroke-width="2"/><text x="${10 + (i + 1.5) * g}" y="40" font-size="22" font-weight="800" text-anchor="middle">${o}</text>`; });
    links.forEach((l, r) => {
      s += `<rect x="10" y="${10 + (r + 1) * 44}" width="${g}" height="44" fill="#e8e4ff" stroke="#6c5ce7" stroke-width="2"/><text x="${10 + g / 2}" y="${40 + (r + 1) * 44}" font-size="22" font-weight="800" text-anchor="middle">${l}</text>`;
      oben.forEach((o, c) => { const v = werte[r][c]; s += `<rect x="${10 + (c + 1) * g}" y="${10 + (r + 1) * 44}" width="${g}" height="44" fill="${v === '?' ? '#fff7d6' : '#fff'}" stroke="#6c5ce7" stroke-width="2"/><text x="${10 + (c + 1.5) * g}" y="${40 + (r + 1) * 44}" font-size="22" font-weight="700" text-anchor="middle" fill="${v === '?' ? '#e67e22' : '#2d2a4a'}">${v}</text>`; });
    });
    return this.svg(w, hh, s);
  },

  // Tabelle (Rechentabelle): kopf, zeilen (2D, '?' = Lücke)
  tabelle(kopf, zeilen) {
    const g = 64, w = kopf.length * g + 20;
    let s = '';
    kopf.forEach((k, i) => { s += `<rect x="${10 + i * g}" y="10" width="${g}" height="42" fill="#e8e4ff" stroke="#6c5ce7" stroke-width="2"/><text x="${10 + i * g + g / 2}" y="38" font-size="20" font-weight="800" text-anchor="middle">${k}</text>`; });
    zeilen.forEach((z, r) => z.forEach((v, i) => { s += `<rect x="${10 + i * g}" y="${52 + r * 42}" width="${g}" height="42" fill="${v === '?' ? '#fff7d6' : '#fff'}" stroke="#6c5ce7" stroke-width="2"/><text x="${10 + i * g + g / 2}" y="${80 + r * 42}" font-size="20" font-weight="700" text-anchor="middle" fill="${v === '?' ? '#e67e22' : '#2d2a4a'}">${v}</text>`; }));
    return this.svg(w, 62 + zeilen.length * 42, s);
  },

  // Linien: 'strecke' | 'gerade' | 'strahl' | 'parallel' | 'senkrecht' | 'schneiden'
  linien(art) {
    const L = 'stroke="#2d2a4a" stroke-width="4" stroke-linecap="round"', P = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="#e74c3c"/>`;
    const pfeil = (x, y, r) => `<path d="M${x} ${y} l${-14 * r} -8 v16 z" fill="#2d2a4a"/>`;
    const d = {
      strecke: `<line x1="40" y1="60" x2="240" y2="60" ${L}/>${P(40, 60)}${P(240, 60)}`,
      gerade: `<line x1="20" y1="60" x2="262" y2="60" ${L}/>${pfeil(276, 60, 1)}<path d="M6 60 l14 -8 v16 z" fill="#2d2a4a"/>`,
      strahl: `<line x1="40" y1="60" x2="262" y2="60" ${L}/>${P(40, 60)}${pfeil(276, 60, 1)}`,
      parallel: `<line x1="30" y1="35" x2="260" y2="35" ${L}/><line x1="30" y1="85" x2="260" y2="85" ${L}/>`,
      senkrecht: `<line x1="30" y1="95" x2="260" y2="95" ${L}/><line x1="145" y1="95" x2="145" y2="10" ${L}/><path d="M145 75 h20 v20" fill="none" stroke="#e74c3c" stroke-width="3"/>`,
      schneiden: `<line x1="30" y1="20" x2="260" y2="100" ${L}/><line x1="30" y1="100" x2="260" y2="30" ${L}/>`,
    }[art];
    return this.svg(290, 120, d);
  },

  // Winkel
  winkel(art) {
    const p = { recht: 'M40 140 L40 30 M40 140 L160 140', spitz: 'M40 140 L120 40 M40 140 L170 140', stumpf: 'M90 140 L20 50 M90 140 L190 140' }[art];
    const m = art === 'recht' ? '<path d="M40 115 h25 v25" fill="none" stroke="#e74c3c" stroke-width="3"/><circle cx="52" cy="128" r="3" fill="#e74c3c"/>' : '';
    return this.svg(200, 160, `<path d="${p}" stroke="#2d2a4a" stroke-width="5" stroke-linecap="round" fill="none"/>${m}`);
  },
};
