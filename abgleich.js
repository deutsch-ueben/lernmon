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
      localStorage.removeItem(ZUGANG); localStorage.removeItem(FAMILIE);
      for (const t of opt.teile) localStorage.removeItem(metaKey(t.datei));
    } catch (e) { /* egal */ }
    status = { text: '', fehler: false };
  }

  async function start(o) {
    opt = o;
    window.addEventListener('pagehide', () => { if (timer) { clearTimeout(timer); timer = null; abgleichen('weg'); } });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') { if (timer) { clearTimeout(timer); timer = null; abgleichen('weg'); } }
      else if (Date.now() - zuletzt > 15000) abgleichen('zurueck');
    });
    window.addEventListener('online', () => abgleichen('online'));
    if (/[#&]abgleich=/.test(location.hash || '')) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* egal */ } } // alter Verbindungslink: Schlüssel aus der Adresse entfernen
    if (!zugang()) { bereit = true; return; }
    try { await ersterAbgleich(t => confirm(t)); } catch (e) { /* offline – später */ }
    await abgleichen('start');
    bereit = true;
    for (const d of spaeter) geaendert(d);
    spaeter.clear();
  }

  // ---------- Familiencode: kurzer Code statt langem Schlüssel ----------
  // Der Schlüssel liegt mit dem Code verschlüsselt (PBKDF2 + AES-GCM) als familie.json öffentlich bei Mundwerk.
  // Ohne Code ist die Datei nutzlos; 10 Zeichen aus 30 ≈ 49 Bit, dazu 600 000 PBKDF2-Runden.
  const FAMILIE = 'abgleich-familiencode';
  const ZEICHEN = 'ABCDEFGHJKMNPQRSTVWXYZ23456789';
  const RUNDEN = 600000;
  const familieUrl = () => /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? '/familie.json' : 'https://deutsch-ueben.github.io/mundwerk/familie.json';
  function codeNeu() {
    const b = crypto.getRandomValues(new Uint8Array(10)); let c = '';
    for (const x of b) c += ZEICHEN[x % ZEICHEN.length];
    return c.slice(0, 4) + '-' + c.slice(4, 8) + '-' + c.slice(8);
  }
  function codeNorm(s) {
    const c = String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, ''); // Codes enthalten nie 0, O, 1, I, L, U (leicht zu verwechseln)
    if (c.length !== 10 || ![...c].every(z => ZEICHEN.includes(z))) return null;
    return c.slice(0, 4) + '-' + c.slice(4, 8) + '-' + c.slice(8);
  }
  const bytesB64 = b => btoa(String.fromCharCode.apply(null, b));
  const b64Bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function codeSchluessel(code, salz, runden) {
    const basis = await crypto.subtle.importKey('raw', new TextEncoder().encode(code.replace(/-/g, '')), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salz, iterations: runden, hash: 'SHA-256' }, basis, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function familieDatei(code, z) {
    const salz = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const k = await codeSchluessel(code, salz, RUNDEN);
    const inhalt = new TextEncoder().encode(JSON.stringify({ token: z.token, api: z.api }));
    const geheim = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, inhalt));
    return JSON.stringify({ art: 'familiencode', v: 1, runden: RUNDEN, salz: bytesB64(salz), iv: bytesB64(iv), daten: bytesB64(geheim) });
  }
  async function familieLesen(code) {
    let f;
    try { const r = await fetch(familieUrl(), { cache: 'no-store' }); if (r.status === 404) throw new AbgleichFehler('Es gibt noch keinen Familiencode. Bitte zuerst an einem verbundenen Gerät „Familiencode erstellen“ und die Datei familie.json hochladen.', 404); f = await r.json(); }
    catch (e) { if (e instanceof AbgleichFehler) throw e; throw new AbgleichFehler('Kein Internet – der Familiencode lässt sich gerade nicht prüfen.', 'netz'); }
    try {
      const k = await codeSchluessel(code, b64Bytes(f.salz), f.runden);
      const klar = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64Bytes(f.iv) }, k, b64Bytes(f.daten));
      return JSON.parse(new TextDecoder().decode(klar));
    } catch (e) { throw new AbgleichFehler('Der Familiencode stimmt nicht. Bitte nochmal genau vergleichen (nur Großbuchstaben und Ziffern 2–9).', 'code'); }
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
      el.innerHTML = kopf + `<p style="margin:0 0 6px"><b>Aus.</b> Zum Einschalten den <b>Familiencode</b> eintippen (steht auf deinem Zettel, z. B. KX7Q-M4RT-9B).</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <input type="text" id="abgCode" placeholder="Familiencode" autocomplete="off" spellcheck="false" autocapitalize="characters" style="flex:1;min-width:180px;font-size:20px;letter-spacing:2px;font-family:monospace;text-transform:uppercase;padding:8px;border-radius:8px;border:1px solid #bbb">
          <button class="knopf" id="abgCodeEin">Einschalten</button></div>
        <details style="margin-top:10px"><summary>Noch kein Familiencode? Mit dem Schlüssel einschalten</summary>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:6px">
          <input type="text" id="abgSchluessel" placeholder="Schlüssel (github_pat_…)" autocomplete="off" spellcheck="false" style="flex:1;min-width:200px;font-size:14px;font-family:monospace;padding:8px;border-radius:8px;border:1px solid #bbb">
          <button class="knopf" id="abgEin">Einschalten</button></div></details>`;
      el.querySelector('#abgCodeEin').onclick = async () => {
        const knopf = el.querySelector('#abgCodeEin');
        const code = codeNorm(el.querySelector('#abgCode').value);
        if (!code) { alert('Der Familiencode hat 10 Zeichen (Buchstaben und Ziffern), z. B. KX7Q-M4RT-9B. Bitte nochmal nachschauen.'); return; }
        knopf.disabled = true; knopf.textContent = 'Wird geprüft …';
        let z2;
        try { z2 = await familieLesen(code); }
        catch (e) { alert(e.message); knopf.disabled = false; knopf.textContent = 'Einschalten'; return; }
        schreib(FAMILIE, code);
        await einschalten(z2.token, z2.api);
        karteAuffrischen();
      };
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
    const fc = lies(FAMILIE, '');
    el.innerHTML = kopf + `<p style="margin:0 0 8px"><b>✅ An.</b> <span style="color:${status.fehler ? '#c0392b' : 'inherit'}">${esc(status.text || 'Wird abgeglichen …')}</span></p>
      <p style="margin:0 0 8px">${fc ? `👪 Familiencode: <b style="font-family:monospace;font-size:20px;letter-spacing:2px">${esc(fc)}</b><br><span style="font-size:90%">Neues Gerät verbinden: dort den Link öffnen, unter „Abgleich“ diesen Code eintippen.</span>`
        : 'Noch kein Familiencode. Mit „👪 Familiencode erstellen“ bekommst du einen kurzen Code, mit dem du jedes neue Gerät verbinden kannst.'}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="knopf" id="abgJetzt">🔄 Jetzt abgleichen</button>
        <button class="knopf" id="abgFamilie">👪 ${fc ? 'Neuen Familiencode erstellen' : 'Familiencode erstellen'}</button>
        <button class="knopf" id="abgAus" style="background:#888">Ausschalten</button></div>
      <div id="abgFamilieInfo" style="margin-top:10px"></div>`;
    el.querySelector('#abgJetzt').onclick = () => { status.text = 'Wird abgeglichen …'; karteAuffrischen(); abgleichen('knopf'); };
    el.querySelector('#abgFamilie').onclick = async () => {
      if (fc && !confirm(`Einen neuen Familiencode erstellen? Der bisherige Code (${fc}) funktioniert dann nicht mehr, sobald die neue Datei hochgeladen ist. Bereits verbundene Geräte bleiben verbunden.`)) return;
      const code = codeNeu();
      const datei = await familieDatei(code, z);
      schreib(FAMILIE, code);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([datei], { type: 'application/json' })); a.download = 'familie.json';
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
      karteAuffrischen();
      karteEl.querySelector('#abgFamilieInfo').innerHTML = `<div style="border:2px solid #2e7d32;border-radius:10px;padding:10px">
        <p style="margin:0 0 6px"><b>Dein Familiencode:</b></p>
        <p style="margin:0 0 8px;font-family:monospace;font-size:28px;letter-spacing:3px;font-weight:bold">${esc(code)}</p>
        <p style="margin:0 0 6px">1. Den Code <b>aufschreiben</b> und gut aufheben.</p>
        <p style="margin:0">2. Die Datei <b>familie.json</b> ist jetzt im Download-Ordner. Sie muss <b>einmal</b> zu Mundwerk auf GitHub (Ablage mundwerk → „Add file“ → „Upload files“). Erst danach funktioniert der Code auf anderen Geräten. Die Datei enthält den Schlüssel nur verschlüsselt, ohne den Code ist sie nutzlos.</p></div>`;
    };
    el.querySelector('#abgAus').onclick = () => {
      if (!confirm('Abgleich auf diesem Gerät ausschalten? Der Spielstand bleibt hier erhalten, wird aber nicht mehr mit den anderen Geräten abgeglichen.')) return;
      ausschalten(); karteAuffrischen();
    };
  }

  window.Abgleich = { start, geaendert, karte, abgleichen, an: () => !!zugang(),
    _codeNeu: codeNeu, _codeNorm: codeNorm, _familieDatei: familieDatei, _familieLesen: familieLesen };
})();
