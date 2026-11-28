// Abgleich des Spielstands zwischen Geräten (PC ↔ Tablet) über eine PRIVATE GitHub-Ablage.
// Gleiche Datei in Mundwerk (mundwerk/abgleich.js) und Lernmon (lernmon/js/abgleich.js) – bei Änderungen beide ersetzen.
//
// So funktioniert es:
// - Jedes Gerät speichert wie bisher im Browser. Zusätzlich liegt je App eine Datei (z. B. mundwerk.json) in der Ablage.
// - Beim Öffnen und beim Zurückkehren in die App wird nachgesehen, ob es dort einen neueren Stand gibt → übernehmen.
// - Nach jeder Änderung wird der Stand nach ein paar Sekunden hochgeladen.
// - Haben beide Geräte seit dem letzten Abgleich etwas geändert, gilt der zuletzt gespeicherte Stand.
//   Der ersetzte Stand bleibt in der Ablage als ältere Version erhalten (GitHub merkt sich jede Version).
// Der Zugangsschlüssel (fein abgestufter GitHub-Schlüssel, nur für diese eine Ablage) liegt nur im Browser des Geräts.
'use strict';
(function () {
  const ZUGANG = 'abgleich-zugang';
  const ABLAGE = 'deutsch-ueben/spielstand';
  const API = 'https://api.github.com';
  const WARTEN = 6000; // so lange nach der letzten Änderung warten, dann hochladen

  let opt = null, bereit = false, spaeter = new Set(), timer = null, kette = Promise.resolve();
  let zuletzt = 0, status = { text: '', fehler: false };

  // ---------- kleiner Speicher für Zugang und Abgleich-Stand ----------
  const lies = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  const schreib = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* Speicher gesperrt */ } };
  const zugang = () => { const z = lies(ZUGANG, null); return z && z.token ? z : null; };
  const metaKey = d => 'abgleich:' + d;
  const meta = d => lies(metaKey(d), { stand: 0, geholt: 0, sha: '' });
  const hatMeta = d => { try { return localStorage.getItem(metaKey(d)) !== null; } catch (e) { return false; } };

  // ---------- Base64 für Text mit Umlauten ----------
  function zuB64(text) {
    const b = new TextEncoder().encode(text); let s = '';
    for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function vonB64(b64) {
    const s = atob(String(b64).replace(/\s/g, '')); const b = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return new TextDecoder().decode(b);
  }

  // ---------- GitHub-Schnittstelle ----------
  class AbgleichFehler extends Error { constructor(text, code) { super(text); this.code = code; } }
  async function api(pfad, init) {
    const z = zugang(); if (!z) throw new AbgleichFehler('Abgleich ist aus.', 'aus');
    init = init || {};
    let r;
    try {
      r = await fetch((z.api || API) + pfad, Object.assign({}, init, {
        cache: 'no-store',
        headers: Object.assign({ Authorization: 'Bearer ' + z.token, Accept: 'application/vnd.github+json' }, init.headers || {}),
      }));
    } catch (e) { throw new AbgleichFehler('Kein Internet – der Abgleich wird später nachgeholt.', 'netz'); }
    if (r.status === 401) throw new AbgleichFehler('GitHub kennt diesen Schlüssel nicht. Meist wurde ein älterer Schlüssel eingefügt (nach „Regenerate“ gilt nur noch der neueste) oder er wurde nicht ganz kopiert. Bitte den neuesten Schlüssel mit dem Kopier-Symbol kopieren und nochmal einfügen.', 401);
    if (r.status === 403 || r.status === 429) throw new AbgleichFehler('GitHub lässt gerade keinen Abgleich zu. Später geht es wieder.', r.status);
    return r;
  }
  async function fernSha(datei) {
    const r = await api(`/repos/${ABLAGE}/contents/${encodeURIComponent(datei)}`);
    if (r.status === 404) return '';
    if (!r.ok) throw new AbgleichFehler('Abgleich nicht möglich (Fehler ' + r.status + ').', r.status);
    return (await r.json()).sha || '';
  }
  async function fernInhalt(sha) {
    const r = await api(`/repos/${ABLAGE}/git/blobs/${sha}`);
    if (!r.ok) throw new AbgleichFehler('Abgleich nicht möglich (Fehler ' + r.status + ').', r.status);
    const j = await r.json();
    return JSON.parse(vonB64(j.content));
  }
  async function hochladen(teil, sha) {
    const m = meta(teil.datei), stand = m.stand || Date.now();
    const daten = await teil.lesen();
    if (daten == null) return 'nichts';
    const body = { message: 'Spielstand ' + teil.datei, content: zuB64(JSON.stringify({ app: opt.app, stand, daten })) };
    if (sha) body.sha = sha;
    const r = await api(`/repos/${ABLAGE}/contents/${encodeURIComponent(teil.datei)}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
    if (r.status === 409 || r.status === 422) return 'konflikt';
    if (r.status === 404) throw new AbgleichFehler('Die Ablage „spielstand“ wurde nicht gefunden oder der Schlüssel darf nicht hineinschreiben.', 404);
    if (!r.ok) throw new AbgleichFehler('Hochladen nicht möglich (Fehler ' + r.status + ').', r.status);
    const neu = (await r.json()).content.sha;
    const m2 = meta(teil.datei); // inzwischen kann sich wieder etwas geändert haben
    m2.sha = neu; m2.geholt = stand; if (!m2.stand) m2.stand = stand;
    schreib(metaKey(teil.datei), m2);
    return 'gesendet';
  }

  // ---------- Abgleich eines Teils ----------
  async function teilAbgleichen(teil) {
    for (let versuch = 0; versuch < 3; versuch++) {
      const m = meta(teil.datei);
      const lokalGeaendert = m.stand > m.geholt;
      const sha = await fernSha(teil.datei);
      if (sha && sha !== m.sha) {
        const f = await fernInhalt(sha);
        const fStand = f.stand || 0;
        if (!(lokalGeaendert && m.stand > fStand)) {
          // neuerer Stand vom anderen Gerät → übernehmen (bisherigen Stand dieses Geräts zur Sicherheit aufheben)
          try { const vorher = await teil.lesen(); if (vorher != null) localStorage.setItem('abgleich-vorher:' + teil.datei, vorher); } catch (e) { /* zu groß – egal */ }
          await teil.schreiben(f.daten);
          schreib(metaKey(teil.datei), { stand: fStand, geholt: fStand, sha });
          return 'geholt';
        }
      } else if (sha && !lokalGeaendert) return 'gleich';
      if (!sha && teil.leer && await teil.leer()) { schreib(metaKey(teil.datei), m); return 'gleich'; }
      const e = await hochladen(teil, sha);
      if (e !== 'konflikt') return e;
    }
    throw new AbgleichFehler('Der Abgleich ist gerade durcheinander gekommen. Bitte gleich nochmal versuchen.', 'konflikt');
  }

  // Alle Teile nacheinander; lädt die Seite neu, wenn ein neuerer Stand übernommen wurde
  function abgleichen(grund) {
    kette = kette.then(async () => {
      if (!opt || !zugang()) return;
      let neuLaden = false;
      try {
        for (const t of opt.teile) {
          const e = await teilAbgleichen(t);
          if (e === 'geholt') { if (t.neuLaden) neuLaden = true; else if (t.danach) t.danach(); }
        }
        zuletzt = Date.now();
        status = { text: 'Zuletzt abgeglichen um ' + new Date().toLocaleTimeString('de-AT', { hour: '2-digit', minute: '2-digit' }) + ' Uhr.', fehler: false };
      } catch (e) {
        status = { text: e.message || 'Abgleich nicht möglich.', fehler: e.code !== 'netz' };
        if (grund === 'knopf' && opt.hinweis) opt.hinweis(status.text);
      }
      karteAuffrischen();
      if (neuLaden) {
        if (opt.hinweis) opt.hinweis('Neuerer Spielstand vom anderen Gerät wird geladen …');
        setTimeout(() => location.reload(), 700);
        await new Promise(() => {}); // nichts mehr hochladen, bis die Seite neu geladen ist
      }
    }).catch(() => {});
    return kette;
  }

  // ---------- von der App aufgerufen ----------
  function geaendert(datei) {
    if (!opt || !zugang()) return;
    datei = datei || opt.teile[0].datei;
    if (!bereit) { spaeter.add(datei); return; } // Speichern während des Starts zählt erst nach dem ersten Abgleich
    const m = meta(datei); m.stand = Date.now(); schreib(metaKey(datei), m);
    clearTimeout(timer); timer = setTimeout(() => abgleichen('aenderung'), WARTEN);
  }

  // Erster Abgleich auf einem Gerät, das schon einen eigenen Spielstand hat: fragen, welcher gilt.
  async function ersterAbgleich(fragen) {
    const haupt = opt.teile[0];
    if (hatMeta(haupt.datei)) return;
    const lokalLeer = haupt.leer ? await haupt.leer() : false;
    let behalten = false;
    if (!lokalLeer) {
      const sha = await fernSha(haupt.datei);
      if (sha) {
        const f = await fernInhalt(sha);
        const wann = f.stand ? new Date(f.stand).toLocaleString('de-AT', { dateStyle: 'medium', timeStyle: 'short' }) : 'früher';
        behalten = !fragen(`${opt.app}: Im Abgleich liegt schon ein Spielstand (zuletzt gespeichert ${wann}). Auf diesem Gerät gibt es aber auch einen.\n\nOK = den Spielstand aus dem Abgleich übernehmen (der Stand auf diesem Gerät wird ersetzt).\nAbbrechen = den Stand von DIESEM Gerät behalten und für alle Geräte übernehmen.`);
      } else behalten = true;
    }
    const jetzt = Date.now();
    for (const t of opt.teile) schreib(metaKey(t.datei), behalten ? { stand: jetzt, geholt: 0, sha: '' } : { stand: 0, geholt: 0, sha: '' });
  }

  async function einschalten(token, api) {
    schreib(ZUGANG, { token: String(token).trim(), api: api || undefined });
    try {
      const r = await apiPruefen();
      if (!r) return false;
      await ersterAbgleich(t => confirm(t));
      bereit = true;
      await abgleichen('knopf');
      return true;
    } catch (e) {
      try { localStorage.removeItem(ZUGANG); } catch (x) { /* egal */ }
      alert(e.message || 'Einschalten nicht möglich.');
      return false;
    }
  }
  async function apiPruefen() {
    const r = await api(`/repos/${ABLAGE}`);
    if (r.status === 404) throw new AbgleichFehler('Mit diesem Schlüssel ist die Ablage „spielstand“ nicht erreichbar. Bitte den Schlüssel prüfen.', 404);
    if (!r.ok) throw new AbgleichFehler('Prüfen nicht möglich (Fehler ' + r.status + ').', r.status);
    return true;
  }
  function ausschalten() {
    try {
      localStorage.removeItem(ZUGANG);
      for (const t of opt.teile) localStorage.removeItem(metaKey(t.datei));
    } catch (e) { /* egal */ }
    status = { text: '', fehler: false };
  }

  // Schlüssel über den Link aus dem QR-Code (…#abgleich=SCHLÜSSEL) – danach sofort aus der Adresse entfernen
  function ausLink() {
    const m = /[#&]abgleich=([^&]+)/.exec(location.hash || '');
    if (!m) return null;
    const t = /[#&]testapi=([^&]+)/.exec(location.hash); // nur zum Testen auf diesem PC
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* egal */ }
    return { token: decodeURIComponent(m[1]), api: t && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? decodeURIComponent(t[1]) : undefined };
  }

  async function start(o) {
    opt = o;
    window.addEventListener('pagehide', () => { if (timer) { clearTimeout(timer); timer = null; abgleichen('weg'); } });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') { if (timer) { clearTimeout(timer); timer = null; abgleichen('weg'); } }
      else if (Date.now() - zuletzt > 15000) abgleichen('zurueck');
    });
    window.addEventListener('online', () => abgleichen('online'));
    const neu = ausLink();
    if (neu) { await einschalten(neu.token, neu.api); karteAuffrischen(); }
    if (!zugang()) { bereit = true; return; }
    try { await ersterAbgleich(t => confirm(t)); } catch (e) { /* offline – später */ }
    await abgleichen('start');
    bereit = true;
    for (const d of spaeter) geaendert(d);
    spaeter.clear();
  }

  // ---------- Karte im Elternbereich ----------
  let karteEl = null;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function karte(el) { karteEl = el; karteAuffrischen(); }
  function karteAuffrischen() {
    const el = karteEl; if (!el || !document.body.contains(el) || !opt) return;
    const z = zugang();
    const kopf = `<h3 style="margin:0 0 6px">🔄 Abgleich zwischen Geräten</h3>
      <p style="margin:0 0 8px">Ist er an, haben PC und Tablet denselben Spielstand. Der Spielstand liegt dann zusätzlich in einer privaten Ablage bei GitHub (Konto deutsch-ueben). Bitte nicht gleichzeitig auf zwei Geräten spielen – sonst gilt der zuletzt gespeicherte Stand.</p>`;
    if (!z) {
      el.innerHTML = kopf + `<p style="margin:0 0 6px"><b>Aus.</b> Zum Einschalten den Schlüssel einfügen. Am Tablet geht es leichter mit dem QR-Code vom PC (dort „📱 Tablet verbinden“).</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <input type="text" id="abgSchluessel" placeholder="Schlüssel (github_pat_…)" autocomplete="off" spellcheck="false" style="flex:1;min-width:200px;font-size:14px;font-family:monospace;padding:8px;border-radius:8px;border:1px solid #bbb">
          <button class="knopf" id="abgEin">Einschalten</button></div>`;
      el.querySelector('#abgEin').onclick = async () => {
        const v = el.querySelector('#abgSchluessel').value.replace(/\s+/g, '');
        if (!v) { alert('Bitte zuerst den Schlüssel einfügen.'); return; }
        if (!/^(github_pat_|ghp_)[A-Za-z0-9_]{20,}$/.test(v)) {
          alert(`Das ist kein GitHub-Schlüssel. Eingefügt wurde ein Text mit ${v.length} Zeichen, der mit „${v.slice(0, 6)}…“ beginnt.\n\nEin Schlüssel beginnt mit „github_pat_“ und ist etwa 90 Zeichen lang. Bitte auf der GitHub-Seite beim Schlüssel auf das Kopier-Symbol klicken und dann hier einfügen.`);
          return;
        }
        el.querySelector('#abgEin').disabled = true;
        await einschalten(v);
        karteAuffrischen();
      };
      return;
    }
    el.innerHTML = kopf + `<p style="margin:0 0 8px"><b>✅ An.</b> <span style="color:${status.fehler ? '#c0392b' : 'inherit'}">${esc(status.text || 'Wird abgeglichen …')}</span></p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="knopf" id="abgJetzt">🔄 Jetzt abgleichen</button>
        <button class="knopf" id="abgQR">📱 Tablet verbinden</button>
        <button class="knopf" id="abgLink">🔗 Verbindungslink kopieren</button>
        <button class="knopf" id="abgAus" style="background:#888">Ausschalten</button></div>
      <div id="abgQRBild" style="margin-top:10px"></div>`;
    el.querySelector('#abgJetzt').onclick = () => { status.text = 'Wird abgeglichen …'; karteAuffrischen(); abgleichen('knopf'); };
    el.querySelector('#abgAus').onclick = () => {
      if (!confirm('Abgleich auf diesem Gerät ausschalten? Der Spielstand bleibt hier erhalten, wird aber nicht mehr mit den anderen Geräten abgeglichen.')) return;
      ausschalten(); karteAuffrischen();
    };
    el.querySelector('#abgLink').onclick = async () => {
      const ziel = el.querySelector('#abgQRBild'); ziel.dataset.art = 'link';
      const link = opt.link + '#abgleich=' + encodeURIComponent(z.token);
      const hinweis = `<p style="margin:6px 0">Diesen Link am anderen Gerät im Browser öffnen (Chrome oder Edge). Dann ist der Abgleich dort an, für Mundwerk und Lernmon. Am besten über einen USB-Stick hinüberbringen, z. B. als Textdatei. <b>Nicht per E-Mail oder Messenger verschicken und niemandem zeigen</b>: Der Link enthält den Schlüssel.</p>`;
      let kopiert = false;
      try { await navigator.clipboard.writeText(link); kopiert = true; } catch (e) { /* z. B. ohne https */ }
      ziel.innerHTML = (kopiert ? '<p style="margin:0"><b>✅ Kopiert.</b> Jetzt mit Strg+V einfügen, z. B. in eine Textdatei auf dem USB-Stick.</p>'
        : '<p style="margin:0">Kopieren ging hier nicht automatisch. Bitte den Link unten markieren (Strg+A) und kopieren (Strg+C).</p>')
        + `<input type="text" readonly value="${esc(link)}" style="width:100%;box-sizing:border-box;margin-top:6px;font-family:monospace;font-size:13px;padding:6px;border-radius:6px;border:1px solid #bbb">` + hinweis;
      const feld = ziel.querySelector('input'); feld.onfocus = () => feld.select(); if (!kopiert) { feld.focus(); feld.select(); }
    };
    el.querySelector('#abgQR').onclick = () => {
      const ziel = el.querySelector('#abgQRBild');
      if (ziel.dataset.art === 'qr') { ziel.innerHTML = ''; ziel.dataset.art = ''; return; }
      ziel.dataset.art = 'qr';
      const link = opt.link + '#abgleich=' + encodeURIComponent(z.token);
      ziel.innerHTML = `<p style="margin:0 0 6px">Mit der <b>Kamera des Tablets</b> diesen Code scannen und den Link öffnen. Dann ist der Abgleich dort an (gilt für Mundwerk und Lernmon). <b>Den Code niemandem sonst zeigen</b> – er enthält den Schlüssel.</p>
        <div style="background:#fff;padding:8px;border-radius:8px;max-width:400px">${qrSvg(link, 6)}</div>`;
    };
  }

  // ---------- QR-Code (Byte-Modus, Fehlerkorrektur M, Version 1–20) ----------
  function qrSvg(text, px) {
    const m = qrMatrix(new TextEncoder().encode(text)); const n = m.length, rand = 4, g = n + 2 * rand;
    let pfad = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x]) pfad += `M${x + rand} ${y + rand}h1v1h-1z`;
    return `<svg xmlns="http://www.w3.org/2000/svg" style="display:block;width:${g * px}px;max-width:100%;height:auto" viewBox="0 0 ${g} ${g}" shape-rendering="crispEdges"><rect width="${g}" height="${g}" fill="#fff"/><path d="${pfad}" fill="#000"/></svg>`;
  }
  function qrMatrix(bytes) {
    // Tabellen für Fehlerkorrektur M (Index = Version)
    const ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26];
    const BLOECKE = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16];
    const roh = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v >= 7) r -= 36; } return r; };
    const datenCW = v => Math.floor(roh(v) / 8) - ECC[v] * BLOECKE[v];
    let ver = 2; // ab Version 2 (mit Ausrichtungsmuster) lesen Kameras zuverlässiger
    for (; ver <= 20; ver++) { const bits = 4 + (ver < 10 ? 8 : 16) + 8 * bytes.length; if (bits <= datenCW(ver) * 8) break; }
    if (ver > 20) throw new Error('Text zu lang für den QR-Code');
    // Bitfolge
    const bb = []; const add = (wert, n) => { for (let i = n - 1; i >= 0; i--) bb.push((wert >>> i) & 1); };
    add(4, 4); add(bytes.length, ver < 10 ? 8 : 16); for (const b of bytes) add(b, 8);
    const kap = datenCW(ver) * 8;
    add(0, Math.min(4, kap - bb.length)); add(0, (8 - bb.length % 8) % 8);
    for (let p = 0xEC; bb.length < kap; p ^= 0xEC ^ 0x11) add(p, 8);
    const daten = []; for (let i = 0; i < bb.length; i += 8) { let b = 0; for (let j = 0; j < 8; j++) b = (b << 1) | bb[i + j]; daten.push(b); }
    // Reed-Solomon
    const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 0xFF; };
    const grad = ECC[ver];
    const teiler = new Array(grad).fill(0); teiler[grad - 1] = 1; let wurzel = 1;
    for (let i = 0; i < grad; i++) { for (let j = 0; j < grad; j++) { teiler[j] = mul(teiler[j], wurzel); if (j + 1 < grad) teiler[j] ^= teiler[j + 1]; } wurzel = mul(wurzel, 0x02); }
    const rest = d => { const r = new Array(grad).fill(0); for (const b of d) { const f = b ^ r.shift(); r.push(0); teiler.forEach((c, i) => { r[i] ^= mul(c, f); }); } return r; };
    const nB = BLOECKE[ver], rohCW = Math.floor(roh(ver) / 8), kurz = nB - rohCW % nB, kurzLen = Math.floor(rohCW / nB);
    const bloecke = []; for (let i = 0, k = 0; i < nB; i++) { const d = daten.slice(k, k + kurzLen - grad + (i < kurz ? 0 : 1)); k += d.length; const e = rest(d); if (i < kurz) d.push(0); bloecke.push(d.concat(e)); }
    const cw = []; for (let i = 0; i < bloecke[0].length; i++) bloecke.forEach((b, j) => { if (i !== kurzLen - grad || j >= kurz) cw.push(b[i]); });
    // Matrix
    const n = ver * 4 + 17;
    const mod = Array.from({ length: n }, () => new Array(n).fill(false)), fn = Array.from({ length: n }, () => new Array(n).fill(false));
    const setz = (x, y, d) => { mod[y][x] = d; fn[y][x] = true; };
    for (let i = 0; i < n; i++) { setz(6, i, i % 2 === 0); setz(i, 6, i % 2 === 0); }
    const finder = (x, y) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)), xx = x + dx, yy = y + dy; if (xx >= 0 && xx < n && yy >= 0 && yy < n) setz(xx, yy, d !== 2 && d !== 4); } };
    finder(3, 3); finder(n - 4, 3); finder(3, n - 4);
    if (ver > 1) {
      const anz = Math.floor(ver / 7) + 2, schritt = Math.ceil((ver * 4 + 4) / (anz * 2 - 2)) * 2, pos = [6];
      for (let p = n - 7; pos.length < anz; p -= schritt) pos.splice(1, 0, p);
      pos.forEach((a, i) => pos.forEach((b, j) => { if ((i === 0 && j === 0) || (i === 0 && j === anz - 1) || (i === anz - 1 && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) setz(a + dx, b + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
    }
    const format = maske => {
      const d = (0 << 3) | maske; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const bits = ((d << 10) | r) ^ 0x5412; const b = i => ((bits >>> i) & 1) === 1;
      for (let i = 0; i <= 5; i++) setz(8, i, b(i));
      setz(8, 7, b(6)); setz(8, 8, b(7)); setz(7, 8, b(8));
      for (let i = 9; i < 15; i++) setz(14 - i, 8, b(i));
      for (let i = 0; i < 8; i++) setz(n - 1 - i, 8, b(i));
      for (let i = 8; i < 15; i++) setz(8, n - 15 + i, b(i));
      setz(8, n - 8, true);
    };
    format(0);
    if (ver >= 7) {
      let r = ver; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
      const bits = (ver << 12) | r;
      for (let i = 0; i < 18; i++) { const bit = ((bits >>> i) & 1) === 1, a = n - 11 + i % 3, b = Math.floor(i / 3); setz(a, b, bit); setz(b, a, bit); }
    }
    let i = 0;
    for (let rechts = n - 1; rechts >= 1; rechts -= 2) {
      if (rechts === 6) rechts = 5;
      for (let v = 0; v < n; v++) for (let j = 0; j < 2; j++) {
        const x = rechts - j, hoch = ((rechts + 1) & 2) === 0, y = hoch ? n - 1 - v : v;
        if (!fn[y][x] && i < cw.length * 8) { mod[y][x] = ((cw[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; }
      }
    }
    const MASKE = 0; // Maske 0: (x + y) gerade
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fn[y][x] && (x + y) % 2 === 0) mod[y][x] = !mod[y][x];
    format(MASKE);
    return mod;
  }

  window.Abgleich = { start, geaendert, karte, abgleichen, an: () => !!zugang(), _qrMatrix: qrMatrix, _qrSvg: qrSvg };
})();
