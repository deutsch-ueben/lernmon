// Lernmon – Darstellung und Auswertung der Aufgabentypen.
'use strict';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const istEmoji = s => /^[\p{Extended_Pictographic}️‍\s\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}]+$/u.test(String(s)) && String(s).trim().length > 0;
const istMarkup = s => typeof s === 'string' && s.trim().startsWith('<');
const ohneSatzzeichen = w => w.replace(/^[„"»«(‚']+|[.,!?;:"“»«)‘']+$/g, '');
function normText(s) {
  return String(s).replace(/[  ]/g, ' ').replace(/[„“”»«]/g, '"').replace(/[‚‘’]/g, "'").replace(/\s+/g, ' ').trim();
}
function normZahl(s) { return String(s).replace(/[\s  .]/g, '').replace(/^0+(?=\d)/, ''); }

let tastenHandler = null;
document.addEventListener('keydown', e => { if (tastenHandler) tastenHandler(e); });

const Uebung = {
  // el: Container, a: Aufgabe, ctx: { fertig(ergebnis), klasse }
  zeige(el, a, ctx) {
    tastenHandler = null;
    el.innerHTML = '';
    const typ = a.typ, spr = a.sprache || 'de';
    if (typ === 'stimmt' && !a.frage) a = Object.assign({}, a, { frage: 'Stimmt das?' });
    Uebung.aktuell = a;
    const kopf = document.createElement('div');
    const vorleseText = a.vorlesen || (typ === 'stimmt' ? a.aussage : typ === 'luecke' ? (a.frage + ' ' + a.satz.replace('__', '…')) : a.frage);
    if (typ !== 'lesetext') {
      kopf.innerHTML = `<button class="rund-knopf vorlese" title="Vorlesen">🔊</button>` +
        (a.frage ? `<div class="frage">${esc(a.frage)}</div>` : '') +
        (a.bild ? `<div class="bild">${istMarkup(a.bild) ? a.bild : esc(a.bild)}</div>` : '');
      kopf.querySelector('.vorlese').onclick = () => {
        if (a.sprich) Ton.sprechen(a.sprich, false, spr); else Ton.sprechen(vorleseText);
      };
      // Hören (z. B. Englisch: Wort hören, Bild antippen) und Musik (Töne anhören)
      if ((a.sprich && typ !== 'eingabe') || a.ton) {
        const hz = document.createElement('div'); hz.className = 'zeile'; hz.style.cssText = 'justify-content:center;margin-bottom:10px;flex-wrap:wrap';
        if (a.ton) { hz.innerHTML = '<button class="knopf">▶ Anhören</button>'; hz.children[0].onclick = () => Ton.spiele(a.ton, a.klang); }
        else { hz.innerHTML = '<button class="knopf weiss">🔊 Nochmal hören</button><button class="knopf weiss">🐢 Langsam</button>'; hz.children[0].onclick = () => Ton.sprechen(a.sprich, false, spr); hz.children[1].onclick = () => Ton.sprechen(a.sprich, true, spr); }
        kopf.appendChild(hz);
      }
      el.appendChild(kopf);
    }
    const bereich = document.createElement('div');
    el.appendChild(bereich);
    const f = this[typ];
    if (!f) { bereich.textContent = 'Unbekannter Aufgabentyp: ' + typ; ctx.fertig({ richtig: true }); return; }
    f.call(this, bereich, a, ctx);
    if (a.ton) setTimeout(() => { if (el.isConnected) Ton.spiele(a.ton, a.klang); }, 400);
    else if (ctx.autoVorlesen && typ !== 'lesetext') setTimeout(() => { if (a.sprich) Ton.sprechen(a.sprich, false, spr); else Ton.sprechen(vorleseText); }, 250);
    else if (a.sprich) setTimeout(() => Ton.sprechen(a.sprich, false, spr), 250);
  },

  // ---------- Auswahl ----------
  optionsKnoepfe(bereich, optionen, richtig, ctx, nachher) {
    const liste = document.createElement('div');
    const alleEmoji = optionen.every(istEmoji);
    const lang = optionen.some(o => !istMarkup(o) && String(o).length > 18);
    liste.className = 'optionen' + (lang ? ' eins' : '');
    for (const o of optionen) {
      const b = document.createElement('button');
      b.className = 'option' + (alleEmoji ? ' emoji' : '');
      b.innerHTML = istMarkup(o) ? o : esc(o);
      b.dataset.wert = String(o);
      b.onclick = () => {
        if (liste.classList.contains('gesperrt')) return;
        liste.classList.add('gesperrt');
        const ok = String(o) === String(richtig);
        b.classList.add(ok ? 'richtig' : 'falsch');
        if (!ok) [...liste.children].forEach(x => { if (x.dataset.wert === String(richtig)) x.classList.add('richtig'); });
        if (nachher) nachher(o, ok);
        ctx.fertig({ richtig: ok, antwort: String(o), loesung: String(richtig) });
      };
      liste.appendChild(b);
    }
    bereich.appendChild(liste);
  },

  wahl(bereich, a, ctx) {
    const opt = a.fest ? a.optionen : h.mischen(a.optionen);
    if (!a.blitz) return this.optionsKnoepfe(bereich, opt, a.richtig, ctx);
    // Blitzlesen: Wort kurz zeigen, dann verdecken
    const blitz = document.createElement('div'); blitz.className = 'aktuell'; blitz.style.cssText = 'font-size:44px;min-height:90px;max-width:none';
    const los = document.createElement('button'); los.className = 'knopf gruen breit'; los.textContent = '⚡ Zeig mir das Wort!';
    bereich.appendChild(blitz); bereich.appendChild(los);
    blitz.textContent = '👀';
    los.onclick = () => {
      los.remove(); blitz.textContent = '•••';
      this.nachZeit(blitz, 700, () => {
        blitz.textContent = a.blitz;
        this.nachZeit(blitz, a.zeit || 900, () => { blitz.textContent = '❓'; this.optionsKnoepfe(bereich, opt, a.richtig, ctx); });
      });
    };
  },

  luecke(bereich, a, ctx) {
    const [vor, nach] = a.satz.split('__');
    const s = document.createElement('div');
    s.className = 'satz';
    s.innerHTML = `${esc(vor)}<span class="luecke">&nbsp;?&nbsp;</span>${esc(nach)}`;
    bereich.appendChild(s);
    const l = s.querySelector('.luecke');
    this.optionsKnoepfe(bereich, a.fest ? a.optionen : h.mischen(a.optionen), a.richtig, ctx, (o, ok) => {
      l.textContent = ok ? o : a.richtig; l.classList.add('ok');
    });
  },

  stimmt(bereich, a, ctx) {
    const s = document.createElement('div');
    s.className = 'satz';
    s.textContent = a.aussage;
    bereich.appendChild(s);
    const liste = document.createElement('div');
    liste.className = 'optionen';
    (a.wahrFalsch ? [['✅ wahr', true], ['❌ falsch', false]] : [['👍 Stimmt', true], ['👎 Stimmt nicht', false]]).forEach(([t, w]) => {
      const b = document.createElement('button');
      b.className = 'option'; b.textContent = t;
      b.onclick = () => {
        if (liste.classList.contains('gesperrt')) return;
        liste.classList.add('gesperrt');
        const ok = w === a.richtig;
        b.classList.add(ok ? 'richtig' : 'falsch');
        if (!ok) liste.children[a.richtig ? 0 : 1].classList.add('richtig');
        ctx.fertig({ richtig: ok, antwort: t, loesung: a.wahrFalsch ? (a.richtig ? 'wahr' : 'falsch') : (a.richtig ? 'Stimmt' : 'Stimmt nicht') });
      };
      liste.appendChild(b);
    });
    bereich.appendChild(liste);
  },

  // ---------- Eingabe ----------
  tastatur(bereich, art, feld, onPruefen, opt = {}) {
    let wert = '', gross = false;
    const zeige = () => {
      feld.innerHTML = esc(wert).replace(/ /g, '&nbsp;') + '<span class="cursor"></span>';
      pruef.disabled = opt.mindestens ? !opt.mindestens(wert) : !wert.trim();
      if (opt.aenderung) opt.aenderung(wert);
    };
    const tippe = z => {
      if (feld.classList.contains('ok') || feld.classList.contains('nein')) return;
      if (z === '⌫') wert = wert.slice(0, -1);
      else if (z === '⇧') { gross = !gross; malen(); return; }
      else if (wert.length < (opt.max || 40)) {
        wert += gross ? z.toUpperCase() : z;
        if (gross && z !== '⇧') { gross = false; malen(); }
      }
      Ton.klick();
      zeige();
    };
    const tast = document.createElement('div');
    tast.className = 'tastatur' + (art === 'zahl' ? ' zahl-tastatur' : '');
    const reihen = art === 'zahl'
      ? [['7', '8', '9'], ['4', '5', '6'], ['1', '2', '3'], [opt.komma ? ',' : '', '0', '⌫']]
      : [['q', 'w', 'e', 'r', 't', 'z', 'u', 'i', 'o', 'p', 'ü'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ö', 'ä'], ['⇧', 'y', 'x', 'c', 'v', 'b', 'n', 'm', 'ß', '⌫'], [',', '.', '?', '!', ' ', ':', '"', '-']];
    const malen = () => {
      tast.innerHTML = '';
      for (const r of reihen) {
        const re = document.createElement('div'); re.className = 'reihe';
        for (const z of r) {
          if (!z) { const sp = document.createElement('span'); sp.style.flex = '1'; sp.style.maxWidth = '76px'; re.appendChild(sp); continue; }
          const b = document.createElement('button');
          b.className = 'taste' + (z === ' ' ? ' leer' : (z === '⇧' || z === '⌫') ? ' breit' : '') + (z === '⇧' && gross ? ' an' : '');
          b.textContent = z === ' ' ? 'Leertaste' : (gross && z.length === 1 && z !== 'ß' ? z.toUpperCase() : z);
          b.onclick = () => tippe(z);
          re.appendChild(b);
        }
        tast.appendChild(re);
      }
    };
    malen();
    const pruef = document.createElement('button');
    pruef.className = 'knopf gruen breit';
    pruef.style.marginTop = '12px';
    pruef.textContent = opt.knopf || 'Prüfen ✓';
    pruef.onclick = () => { if (pruef.disabled) return; const fehlt = opt.pruefen ? opt.pruefen(wert) : ''; if (fehlt) { zeigeToast(fehlt); Ton.falsch(); return; } pruef.disabled = true; tastenHandler = null; onPruefen(wert); };
    bereich.appendChild(tast);
    bereich.appendChild(pruef);
    tastenHandler = e => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === 'Enter') { e.preventDefault(); pruef.click(); return; }
      if (e.key === 'Backspace') { e.preventDefault(); tippe('⌫'); return; }
      if (e.key.length === 1) {
        if (art === 'zahl' && !/[0-9,]/.test(e.key)) return;
        e.preventDefault();
        if (wert.length < (opt.max || 40)) { wert += e.key; Ton.klick(); zeige(); }
      }
    };
    zeige();
  },

  eingabe(bereich, a, ctx) {
    const loesungen = (Array.isArray(a.loesung) ? a.loesung : [a.loesung]).map(String);
    const zeile = document.createElement('div');
    zeile.className = 'eingabe-zeile';
    const lang = a.tastatur === 'text' && (loesungen[0].length > 12 || a.sprich);
    zeile.innerHTML = (a.vor ? `<span>${esc(a.vor)}</span>` : '') + `<span class="feld${lang ? ' lang' : ''}"></span>` + (a.nach ? `<span>${esc(a.nach)}</span>` : '');
    if (a.sprich) {
      const hz = document.createElement('div');
      hz.className = 'zeile'; hz.style.justifyContent = 'center';
      hz.innerHTML = '<button class="knopf weiss">🔊 Nochmal hören</button><button class="knopf weiss">🐢 Langsam</button>';
      hz.children[0].onclick = () => Ton.sprechen(a.sprich, false, a.sprache || 'de');
      hz.children[1].onclick = () => Ton.sprechen(a.sprich, true, a.sprache || 'de');
      bereich.appendChild(hz);
    }
    bereich.appendChild(zeile);
    const feld = zeile.querySelector('.feld');
    const komma = loesungen.some(l => l.includes(','));
    this.tastatur(bereich, a.tastatur, feld, wert => {
      let ok, hinweis = '';
      if (a.tastatur === 'zahl') ok = loesungen.some(l => normZahl(l) === normZahl(wert));
      else {
        // Bei Sätzen zählt auch das Satzzeichen am Ende; bei einzelnen Wörtern nicht
        // Steht in der Lösung ein Satzzeichen am Ende, muss es genau stimmen; sonst ist ein Punkt am Ende egal
        const w = normText(wert), ohnePunkt = x => x.replace(/[.!?]$/, ''), mitZeichen = l => /[.!?]$/.test(normText(l));
        ok = loesungen.some(l => normText(l) === w || (!mitZeichen(l) && normText(l) === ohnePunkt(w)));
        if (!ok && loesungen.some(l => mitZeichen(l) && ohnePunkt(normText(l)) === ohnePunkt(w))) hinweis = 'Fast! Achte auf das Satzzeichen am Ende.';
        if (!ok && !hinweis && loesungen.some(l => normText(l).toLowerCase() === w.toLowerCase() || ohnePunkt(normText(l)).toLowerCase() === ohnePunkt(w).toLowerCase())) hinweis = 'Fast! Achte auf Groß- und Kleinschreibung.';
      }
      feld.classList.add(ok ? 'ok' : 'nein');
      ctx.fertig({ richtig: ok, antwort: wert, loesung: loesungen[0], hinweis });
    }, { komma, max: a.sprich ? 80 : 40 });
  },

  // ---------- Sortieren ----------
  sortieren(bereich, a, ctx) {
    const ziel = document.createElement('div'); ziel.className = 'chips ziel';
    const pool = document.createElement('div'); pool.className = 'chips';
    bereich.appendChild(ziel); bereich.appendChild(pool);
    let gemischt = h.mischen(a.elemente.map((t, i) => ({ t, i })));
    if (gemischt.every((x, k) => x.i === k)) gemischt = gemischt.slice(1).concat(gemischt[0]);
    let naechstes = 0, fehler = 0;
    for (const x of gemischt) {
      const b = document.createElement('button');
      b.className = 'chip'; b.innerHTML = istMarkup(x.t) ? x.t : esc(x.t);
      b.onclick = () => {
        if (x.i === naechstes) {
          Ton.klick(); b.classList.add('ok', 'pop'); ziel.appendChild(b); b.onclick = null; naechstes++;
          if (naechstes === a.elemente.length) ctx.fertig({ richtig: fehler === 0, antwort: fehler ? fehler + '× falsch getippt' : '', loesung: a.elemente.join(' – ') });
        } else {
          fehler++; Ton.falsch(); b.classList.remove('wackeln'); void b.offsetWidth; b.classList.add('wackeln');
        }
      };
      pool.appendChild(b);
    }
  },

  // ---------- Zuordnen ----------
  zuordnen(bereich, a, ctx) {
    const elemente = h.mischen(a.elemente);
    let i = 0, fehler = 0;
    const akt = document.createElement('div'); akt.className = 'aktuell';
    const koerbe = document.createElement('div'); koerbe.className = 'korb-reihe';
    koerbe.style.gridTemplateColumns = `repeat(${a.gruppen.length === 4 ? 2 : a.gruppen.length}, 1fr)`;
    bereich.appendChild(akt); bereich.appendChild(koerbe);
    const drin = {};
    for (const g of a.gruppen) {
      const k = document.createElement('button'); k.className = 'korb';
      k.innerHTML = `<div class="name">${esc(g)}</div><div class="drin"></div>`;
      drin[g] = k.querySelector('.drin');
      k.onclick = () => {
        if (i >= elemente.length) return;
        const [t, richtig] = elemente[i];
        if (g === richtig) {
          Ton.klick();
          const sp = document.createElement('span'); sp.textContent = t; drin[g].appendChild(sp);
          k.classList.remove('pop'); void k.offsetWidth; k.classList.add('pop');
          i++; zeigeAkt();
        } else {
          fehler++; Ton.falsch(); k.classList.remove('wackeln'); void k.offsetWidth; k.classList.add('wackeln');
          if (!akt.dataset.f) { akt.dataset.f = '1'; }
        }
      };
      koerbe.appendChild(k);
    }
    const zeigeAkt = () => {
      if (i >= elemente.length) {
        akt.textContent = '✔️'; akt.classList.add('emoji');
        ctx.fertig({ richtig: fehler === 0, antwort: fehler ? fehler + '× falsch einsortiert' : '', loesung: a.gruppen.map(g => g + ': ' + a.elemente.filter(e => e[1] === g).map(e => e[0]).join(', ')).join(' | ') });
        return;
      }
      const t = elemente[i][0];
      akt.className = 'aktuell pop' + (istEmoji(t) ? ' emoji' : '');
      akt.textContent = t;
    };
    zeigeAkt();
  },

  // ---------- Paare ----------
  paare(bereich, a, ctx) {
    const wrap = document.createElement('div'); wrap.className = 'paare';
    const L = document.createElement('div'), R = document.createElement('div');
    L.className = R.className = 'spalte';
    wrap.appendChild(L); wrap.appendChild(R); bereich.appendChild(wrap);
    let gewaehlt = null, fehler = 0, fertigN = 0;
    const knopf = (text, idx, seite) => {
      const b = document.createElement('button');
      b.className = 'option' + (istEmoji(text) ? ' emoji' : '');
      b.style.minHeight = '58px';
      b.innerHTML = istMarkup(text) ? text : esc(text);
      b.dataset.idx = idx; b.dataset.seite = seite;
      b.onclick = () => {
        if (b.classList.contains('fertig')) return;
        if (!gewaehlt || gewaehlt.dataset.seite === seite) {
          if (gewaehlt) gewaehlt.classList.remove('gewaehlt');
          gewaehlt = b; b.classList.add('gewaehlt'); Ton.klick(); return;
        }
        if (gewaehlt.dataset.idx === b.dataset.idx) {
          Ton.richtig();
          [gewaehlt, b].forEach(x => { x.classList.remove('gewaehlt'); x.classList.add('richtig'); setTimeout(() => x.classList.add('fertig'), 350); });
          fertigN++; gewaehlt = null;
          if (fertigN === a.paare.length) setTimeout(() => ctx.fertig({ richtig: fehler === 0, antwort: fehler ? fehler + '× falsch verbunden' : '', loesung: a.paare.map(p => p[0] + ' – ' + p[1]).join(', '), stumm: true }), 400);
        } else {
          fehler++; Ton.falsch();
          [gewaehlt, b].forEach(x => { x.classList.remove('wackeln'); void x.offsetWidth; x.classList.add('wackeln'); });
          gewaehlt.classList.remove('gewaehlt'); gewaehlt = null;
        }
      };
      return b;
    };
    h.mischen(a.paare.map((p, i) => [p[0], i])).forEach(([t, i]) => L.appendChild(knopf(t, i, 'l')));
    h.mischen(a.paare.map((p, i) => [p[1], i])).forEach(([t, i]) => R.appendChild(knopf(t, i, 'r')));
  },

  // ---------- Markieren ----------
  markieren(bereich, a, ctx) {
    const s = document.createElement('div'); s.className = 'satz';
    const woerter = a.satz.split(/\s+/);
    const soll = new Set(a.richtig);
    const spans = woerter.map(w => {
      const sp = document.createElement('span'); sp.className = 'wort'; sp.textContent = w;
      sp.dataset.ok = soll.has(ohneSatzzeichen(w)) ? '1' : '';
      sp.onclick = () => { if (!s.classList.contains('gesperrt')) { sp.classList.toggle('an'); Ton.klick(); } };
      s.appendChild(sp); s.appendChild(document.createTextNode(' '));
      return sp;
    });
    bereich.appendChild(s);
    const b = document.createElement('button'); b.className = 'knopf gruen breit'; b.textContent = 'Fertig ✓';
    b.onclick = () => {
      s.classList.add('gesperrt'); b.disabled = true;
      let ok = true;
      for (const sp of spans) {
        const an = sp.classList.contains('an'), soll = !!sp.dataset.ok;
        sp.classList.remove('an');
        if (an && soll) sp.classList.add('ok');
        else if (an && !soll) { sp.classList.add('falsch'); ok = false; }
        else if (!an && soll) { sp.classList.add('vergessen'); ok = false; }
      }
      ctx.fertig({ richtig: ok, antwort: spans.filter(x => x.classList.contains('ok') || x.classList.contains('falsch')).map(x => x.textContent).join(' '), loesung: a.richtig.join(', ') });
    };
    bereich.appendChild(b);
  },

  // ---------- Ankreuzen: alle richtigen Sätze ankreuzen (wie auf einem Arbeitsblatt) ----------
  ankreuzen(bereich, a, ctx) {
    const liste = document.createElement('div'); liste.className = 'ankreuz-liste';
    const zeilen = (a.fest ? a.saetze : h.mischen(a.saetze)).map(([text, wahr]) => {
      const b = document.createElement('button'); b.className = 'ankreuz';
      b.innerHTML = `<span class="kaestchen"></span><span>${esc(text)}</span>`;
      b.dataset.wahr = wahr ? '1' : '';
      b.onclick = () => { if (liste.classList.contains('gesperrt')) return; b.classList.toggle('an'); Ton.klick(); };
      liste.appendChild(b); return b;
    });
    bereich.appendChild(liste);
    const f = document.createElement('button'); f.className = 'knopf gruen breit'; f.style.marginTop = '12px'; f.textContent = 'Fertig ✓';
    f.onclick = () => {
      if (!zeilen.some(z => z.classList.contains('an'))) { zeigeToast('Kreuze mindestens einen Satz an!'); return; }
      liste.classList.add('gesperrt'); f.disabled = true;
      let ok = true;
      for (const z of zeilen) {
        const an = z.classList.contains('an'), wahr = !!z.dataset.wahr;
        z.classList.add(an && wahr ? 'ok' : an && !wahr ? 'falsch' : !an && wahr ? 'vergessen' : 'neutral');
        if (an !== wahr) ok = false;
      }
      ctx.fertig({ richtig: ok, antwort: zeilen.filter(z => z.classList.contains('an')).map(z => z.textContent).join(' / '), loesung: a.saetze.filter(x => x[1]).map(x => x[0]).join(' / '), hinweis: ok ? '' : 'Gestrichelt = vergessen, rot = stimmt nicht.' });
    };
    bereich.appendChild(f);
  },

  // ---------- Lesen ----------
  lesetext(bereich, a, ctx) {
    const t = document.createElement('div'); t.className = 'lesetext';
    t.innerHTML = `<h3>${esc(a.titel)}</h3>` + esc(a.text);
    bereich.appendChild(t);
    const z = document.createElement('div'); z.className = 'zeile lese-knopf';
    z.innerHTML = '<button class="knopf weiss">🔊 Vorlesen</button><button class="knopf gruen wachsen">Fertig gelesen ✓</button>';
    z.children[0].onclick = () => Ton.sprechen(a.titel + '. ' + a.text);
    z.children[1].onclick = () => { Ton.still(); ctx.fertig({ richtig: null }); };
    bereich.appendChild(z);
  },

  // ---------- Spuren ----------
  spuren(bereich, a, ctx) {
    const zeichen = a.zeichen;
    const breite = Math.min(bereich.clientWidth || 600, 640), hoehe = zeichen.length > 1 ? 200 : 260;
    const box = document.createElement('div'); box.className = 'spur-box';
    box.style.width = breite + 'px'; box.style.height = hoehe + 'px';
    const vorlage = document.createElement('canvas'), mal = document.createElement('canvas');
    [vorlage, mal].forEach(c => { c.width = breite; c.height = hoehe; box.appendChild(c); });
    bereich.appendChild(box);
    let fs = zeichen.length > 1 ? Math.min(150, breite / (zeichen.length * 0.62)) : 210;
    const schrift = `600 ${fs}px "Segoe UI", "Helvetica Neue", Arial, sans-serif`;
    const v = vorlage.getContext('2d');
    v.fillStyle = '#faf9ff'; v.fillRect(0, 0, breite, hoehe);
    // Hilfslinien (Vierlinien-Schema angedeutet)
    v.strokeStyle = '#e3def8'; v.lineWidth = 2;
    const grund = hoehe * 0.78;
    [grund - fs * 0.72, grund - fs * 0.52, grund].forEach(y => { v.beginPath(); v.moveTo(10, y); v.lineTo(breite - 10, y); v.stroke(); });
    v.font = schrift; v.textAlign = 'center'; v.textBaseline = 'alphabetic';
    v.fillStyle = '#ddd6fb'; v.fillText(zeichen, breite / 2, grund);
    v.setLineDash([6, 8]); v.strokeStyle = '#a29bfe'; v.lineWidth = 2; v.strokeText(zeichen, breite / 2, grund); v.setLineDash([]);
    // Maske für die Auswertung
    const maske = document.createElement('canvas'); maske.width = breite; maske.height = hoehe;
    const m = maske.getContext('2d'); m.font = schrift; m.textAlign = 'center'; m.fillStyle = '#000'; m.fillText(zeichen, breite / 2, grund);

    // Genaue Kontrolle: Striche werden gespeichert und mit der Vorlage verglichen
    const c = mal.getContext('2d');
    const duenn = Math.max(8, fs * 0.07);
    c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = duenn; c.strokeStyle = '#6c5ce7';
    let zeichnet = false, striche = [];
    const pos = e => { const r = mal.getBoundingClientRect(); return [(e.clientX - r.left) * breite / r.width, (e.clientY - r.top) * hoehe / r.height]; };
    mal.addEventListener('pointerdown', e => { e.preventDefault(); try { mal.setPointerCapture(e.pointerId); } catch (x) { /* ohne */ } zeichnet = true; const p0 = pos(e); striche.push([p0]); c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p0[0] + .1, p0[1]); c.stroke(); });
    mal.addEventListener('pointermove', e => { if (!zeichnet) return; e.preventDefault(); const p1 = pos(e); striche[striche.length - 1].push(p1); c.lineTo(p1[0], p1[1]); c.stroke(); });
    const ende = () => { zeichnet = false; };
    mal.addEventListener('pointerup', ende); mal.addEventListener('pointercancel', ende);
    const malAuf = (ctx2, breiteStrich) => { ctx2.lineCap = 'round'; ctx2.lineJoin = 'round'; ctx2.lineWidth = breiteStrich; ctx2.strokeStyle = '#000'; for (const st of striche) { ctx2.beginPath(); ctx2.moveTo(st[0][0], st[0][1]); if (st.length === 1) ctx2.lineTo(st[0][0] + .1, st[0][1]); for (const q of st.slice(1)) ctx2.lineTo(q[0], q[1]); ctx2.stroke(); } };
    const neu = () => { const k = document.createElement('canvas'); k.width = breite; k.height = hoehe; return k.getContext('2d'); };
    // Toleranz: Vorlage plus schmaler Rand
    const tz = neu(); tz.font = schrift; tz.textAlign = 'center'; tz.fillStyle = '#000'; tz.strokeStyle = '#000'; tz.lineJoin = 'round'; tz.lineWidth = fs * 0.09;
    tz.fillText(zeichen, breite / 2, grund); tz.strokeText(zeichen, breite / 2, grund);

    let versuche = 0;
    const z = document.createElement('div'); z.className = 'zeile'; z.style.marginTop = '12px';
    z.innerHTML = '<button class="knopf weiss">↺ Nochmal</button><button class="knopf gruen wachsen">Fertig ✓</button>';
    const loeschen = () => { c.clearRect(0, 0, breite, hoehe); striche = []; };
    z.children[0].onclick = loeschen;
    z.children[1].onclick = () => {
      if (!striche.length) { zeigeToast('Fahr zuerst mit dem Finger die Linie nach!'); return; }
      const breitPinsel = neu(); malAuf(breitPinsel, fs * 0.16);
      const md = m.getImageData(0, 0, breite, hoehe).data, td = tz.getImageData(0, 0, breite, hoehe).data;
      const bd = breitPinsel.getImageData(0, 0, breite, hoehe).data, cd = c.getImageData(0, 0, breite, hoehe).data;
      let soll = 0, getroffen = 0, gemalt = 0, daneben = 0, x0 = breite, x1 = 0, y0 = hoehe, y1 = 0;
      const punkte = [];
      for (let y = 0; y < hoehe; y += 3) for (let x = 0; x < breite; x += 3) {
        const i = (y * breite + x) * 4 + 3;
        if (md[i] > 128) { soll++; const t = bd[i] > 0; if (t) getroffen++; punkte.push([x, y, t]); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        if (cd[i] > 0) { gemalt++; if (td[i] < 10) daneben++; }
      }
      // Jeder Teil der Form muss getroffen werden (Raster 3 × 3 über dem Buchstaben)
      const felder = {};
      for (const [x, y, t] of punkte) { const k2 = Math.min(2, Math.floor((x - x0) / ((x1 - x0 + 1) / 3))) + '-' + Math.min(2, Math.floor((y - y0) / ((y1 - y0 + 1) / 3))); const f2 = felder[k2] || (felder[k2] = [0, 0]); f2[0]++; if (t) f2[1]++; }
      const schwach = Object.values(felder).filter(([n2, t]) => n2 >= soll * 0.04 && t / n2 < 0.6).length;
      // Nicht kritzeln: Gesamtlänge der Striche begrenzt
      const laenge = striche.reduce((sum, st) => sum + st.slice(1).reduce((l, q, k) => l + Math.hypot(q[0] - st[k][0], q[1] - st[k][1]), 0), 0);
      const erwartet = soll * 9 / (fs * 0.12);
      const deckung = soll ? getroffen / soll : 0, aussen = gemalt ? daneben / gemalt : 1;
      versuche++;
      const gut = deckung >= 0.8 && schwach === 0 && aussen <= 0.15 && laenge <= erwartet * 2.2;
      if (gut) {
        z.children[1].disabled = true; z.children[0].disabled = true;
        ctx.fertig({ richtig: true, antwort: zeichen, loesung: zeichen, lob: deckung > 0.92 && aussen < 0.06 ? 'Wunderschön nachgespurt!' : 'Gut nachgespurt!' });
      } else if (versuche >= 3) {
        z.children[1].disabled = true; z.children[0].disabled = true;
        ctx.fertig({ richtig: false, antwort: 'nicht genau genug nachgespurt', loesung: zeichen, hinweis: 'Fahr langsam und genau auf der Linie – die ganze Form, ohne zu kritzeln.' });
      } else {
        Ton.falsch();
        zeigeToast(laenge > erwartet * 2.2 ? 'Nicht kritzeln – fahr die Linie ruhig nach! 🖍️' : aussen > 0.15 ? 'Bleib genau auf der Linie! 🖍️' : 'Fahr die ganze Form nach – es fehlt noch ein Stück! 🖍️');
        loeschen();
      }
    };
    bereich.appendChild(z);
  },

  // ---------- Freies Schreiben ----------
  frei(bereich, a, ctx) {
    const min = a.mindestWoerter || 3;
    const feld = document.createElement('div'); feld.className = 'feld lang';
    feld.style.minHeight = '120px'; feld.style.alignItems = 'flex-start'; feld.style.fontSize = '24px'; feld.style.width = '100%';
    const info = document.createElement('div'); info.className = 'klein mitte';
    bereich.appendChild(feld); bereich.appendChild(info);
    const woerter = w => (w.trim().match(/[A-Za-zÄÖÜäöüß]+/g) || []).length;
    this.tastatur(bereich, 'text', feld, wert => {
      ctx.fertig({ richtig: true, antwort: wert, frei: true, lob: 'Toll geschrieben! Mama oder Papa schauen es sich im Schreibheft an. 📒' });
    }, { max: 1200, knopf: 'Fertig geschrieben ✓', pruefen: w => { const t = w.trim(); if (!/^[A-ZÄÖÜ„"]/.test(t)) return 'Beginne mit einem großen Buchstaben!'; if (!/[.!?"“]$/.test(t)) return 'Setz am Ende ein Satzzeichen (. ! ?)!'; return ''; }, mindestens: w => woerter(w) >= min, aenderung: w => { const n = woerter(w); info.textContent = n >= min ? `${n} Wörter – super!` : `${n} von mindestens ${min} Wörtern`; } });
  },

  // ================= Konzentration =================
  zeit(ms) { return Uebung.schnell ? 20 : ms; },
  nachZeit(el, ms, fn) { setTimeout(() => { if (el.isConnected) fn(); }, this.zeit(ms)); },
  zellenRaster(spalten, grosse = 44) {
    const g = document.createElement('div');
    g.style.cssText = `display:grid;grid-template-columns:repeat(${spalten},1fr);gap:8px;max-width:${spalten * 92}px;margin:8px auto`;
    g.dataset.gross = grosse;
    return g;
  },
  zelle(inhalt, grosse) {
    const b = document.createElement('button');
    b.className = 'option'; b.style.fontSize = grosse + 'px'; b.style.padding = '4px'; b.style.minHeight = '64px';
    b.innerHTML = istMarkup(inhalt) ? inhalt : esc(inhalt);
    return b;
  },

  // Memory: a.paare = [[x, y], …]; zwei Karten mit gleichem Paar-Index gehören zusammen
  memory(bereich, a, ctx) {
    const karten = h.mischen(a.paare.flatMap((p, i) => [{ t: p[0], i }, { t: p[1], i }]));
    const spalten = karten.length <= 12 ? 4 : karten.length <= 16 ? 4 : 5;
    const g = this.zellenRaster(spalten); g.style.maxWidth = spalten * 110 + 'px';
    const info = document.createElement('div'); info.className = 'klein mitte'; info.textContent = 'Züge: 0';
    let offen = [], zuege = 0, gefunden = 0, sperre = false;
    for (const k of karten) {
      const b = this.zelle('', 30); b.style.aspectRatio = '1.15';
      b.style.background = '#a29bfe'; b.style.color = '#fff'; b.textContent = '?'; b.dataset.paar = k.i;
      b.onclick = () => {
        if (sperre || b.classList.contains('richtig') || offen.includes(b)) return;
        b.style.background = '#fff'; b.style.color = ''; b.style.fontSize = istEmoji(k.t) ? '40px' : '19px'; b.innerHTML = istMarkup(k.t) ? k.t : esc(k.t); b._k = k; Ton.klick();
        offen.push(b);
        if (offen.length === 2) {
          zuege++; info.textContent = 'Züge: ' + zuege;
          const [x, y] = offen;
          if (x._k.i === y._k.i) {
            Ton.richtig(); x.classList.add('richtig'); y.classList.add('richtig'); offen = []; gefunden++;
            if (gefunden === a.paare.length) {
              const gut = zuege <= Math.ceil(a.paare.length * 2);
              this.nachZeit(g, 500, () => ctx.fertig({ richtig: gut, antwort: zuege + ' Züge', loesung: 'höchstens ' + Math.ceil(a.paare.length * 2) + ' Züge', lob: `Alle Paare in ${zuege} Zügen gefunden!`, hinweis: gut ? '' : `Geschafft in ${zuege} Zügen – merk dir noch besser, wo die Karten liegen!` }));
            }
          } else {
            sperre = true;
            this.nachZeit(g, 900, () => { [x, y].forEach(z => { z.style.background = '#a29bfe'; z.style.color = '#fff'; z.style.fontSize = '30px'; z.textContent = '?'; }); offen = []; sperre = false; });
          }
        }
      };
      g.appendChild(b);
    }
    bereich.appendChild(info); bereich.appendChild(g);
  },

  // Zahlen/Buchstaben der Reihe nach antippen: a.zeichen = Liste in richtiger Reihenfolge, a.spalten
  schulte(bereich, a, ctx) {
    const g = this.zellenRaster(a.spalten, 28);
    const info = document.createElement('div'); info.className = 'klein mitte';
    let naechstes = 0, fehler = 0; const start = Date.now();
    const zeigeInfo = () => { info.textContent = naechstes < a.zeichen.length ? `Tippe jetzt: ${a.zeichen[naechstes]}` : ''; };
    for (const z of h.mischen(a.zeichen)) {
      const b = this.zelle(z, 28);
      b.onclick = () => {
        if (b.classList.contains('richtig')) return;
        if (z === a.zeichen[naechstes]) {
          Ton.klick(); b.classList.add('richtig'); naechstes++; zeigeInfo();
          if (naechstes === a.zeichen.length) {
            const sek = Math.round((Date.now() - start) / 1000);
            ctx.fertig({ richtig: fehler === 0, antwort: fehler + ' Fehler', loesung: 'der Reihe nach', lob: `Geschafft in ${sek} Sekunden!`, hinweis: fehler > 0 ? `${fehler}× daneben getippt. Schau genau, bevor du tippst!` : '' });
          }
        } else { fehler++; Ton.falsch(); b.classList.remove('wackeln'); void b.offsetWidth; b.classList.add('wackeln'); }
      };
      g.appendChild(b);
    }
    zeigeInfo();
    bereich.appendChild(info); bereich.appendChild(g);
  },

  // Reihenfolge merken: a.folge (wird nacheinander gezeigt), a.palette (Auswahl), a.zeit (ms je Bild)
  merken(bereich, a, ctx) {
    const buehne = document.createElement('div'); buehne.className = 'aktuell emoji'; buehne.style.minHeight = '96px';
    const reihe = document.createElement('div'); reihe.className = 'chips ziel';
    const pal = document.createElement('div'); pal.className = 'chips';
    bereich.appendChild(buehne); bereich.appendChild(reihe); bereich.appendChild(pal);
    let i = 0;
    const zeige = () => {
      if (!buehne.isConnected) return;
      if (i < a.folge.length) {
        buehne.textContent = a.folge[i]; buehne.classList.remove('pop'); void buehne.offsetWidth; buehne.classList.add('pop'); Ton.ton(500 + i * 60, 0, .12, 'sine', .08);
        i++; this.nachZeit(buehne, a.zeit || 1100, () => { buehne.textContent = ''; this.nachZeit(buehne, 250, zeige); });
      } else eingeben();
    };
    const eingeben = () => {
      buehne.textContent = '🤔'; buehne.style.fontSize = '40px';
      const kopf = bereich.parentElement.querySelector('.frage'); if (kopf) kopf.textContent = a.rueckwaerts ? 'Tippe sie jetzt RÜCKWÄRTS an – das letzte zuerst!' : 'Tippe jetzt in der richtigen Reihenfolge!';
      const gewaehlt = [];
      for (const p of h.mischen(a.palette)) {
        const b = document.createElement('button'); b.className = 'chip'; b.style.fontSize = istEmoji(p) ? '34px' : '24px'; b.textContent = p;
        b.onclick = () => {
          if (gewaehlt.length >= a.folge.length) return;
          gewaehlt.push(p); Ton.klick();
          const c = document.createElement('span'); c.className = 'chip'; c.style.fontSize = b.style.fontSize; c.textContent = p; reihe.appendChild(c);
          if (gewaehlt.length === a.folge.length) {
            const soll = a.rueckwaerts ? a.folge.slice().reverse() : a.folge;
            const ok = gewaehlt.every((x, k) => x === soll[k]);
            [...reihe.children].forEach((c, k) => c.classList.add(gewaehlt[k] === soll[k] ? 'ok' : 'nein'));
            ctx.fertig({ richtig: ok, antwort: gewaehlt.join(' '), loesung: soll.join(' ') });
          }
        };
        pal.appendChild(b);
      }
      const z = document.createElement('button'); z.className = 'knopf weiss'; z.textContent = '⌫ Zurück'; z.style.marginTop = '8px';
      z.onclick = () => { if (gewaehlt.length && gewaehlt.length < a.folge.length) { gewaehlt.pop(); reihe.lastChild.remove(); } };
      bereich.appendChild(z);
    };
    buehne.textContent = '👀'; this.nachZeit(buehne, 900, zeige);
  },

  // Was hat sich verändert? a.bilder (Raster), a.stelle (Index), a.neu (neues Bild), a.zeit (ms Merkzeit), a.spalten
  veraendert(bereich, a, ctx) {
    const g = this.zellenRaster(a.spalten || 3);
    const balken = document.createElement('div'); balken.className = 'balken'; balken.innerHTML = '<div style="width:100%;transition:width linear"></div>';
    bereich.appendChild(balken); bereich.appendChild(g);
    g.style.maxWidth = (a.spalten || 3) * 112 + 'px';
    const zellen = a.bilder.map(t => { const b = this.zelle(t, 50); b.style.minHeight = '88px'; b.style.pointerEvents = 'none'; g.appendChild(b); return b; });
    const zeit = this.zeit(a.zeit || 5000);
    requestAnimationFrame(() => { balken.firstChild.style.transitionDuration = zeit + 'ms'; balken.firstChild.style.width = '0%'; });
    this.nachZeit(g, a.zeit || 5000, () => {
      zellen.forEach(z => { z.textContent = ''; });
      this.nachZeit(g, 700, () => {
        const kopf = bereich.parentElement.querySelector('.frage'); if (kopf) kopf.textContent = 'Was ist anders? Tippe darauf!';
        balken.remove();
        zellen.forEach((z, k) => {
          z.textContent = k === a.stelle ? a.neu : a.bilder[k]; z.style.pointerEvents = '';
          z.onclick = () => {
            if (g.classList.contains('gesperrt')) return; g.classList.add('gesperrt');
            const ok = k === a.stelle;
            z.classList.add(ok ? 'richtig' : 'falsch'); if (!ok) zellen[a.stelle].classList.add('richtig');
            ctx.fertig({ richtig: ok, antwort: z.textContent, loesung: `${a.bilder[a.stelle]} wurde zu ${a.neu}` });
          };
        });
      });
    });
  },

  // Suchbild: a.raster (Liste), a.ziel, a.spalten – alle Ziel-Felder antippen
  finden(bereich, a, ctx) {
    const g = this.zellenRaster(a.spalten, 30);
    g.style.gap = '5px'; g.style.maxWidth = a.spalten * 64 + 'px';
    const anzahl = a.raster.filter(x => x === a.ziel).length;
    const info = document.createElement('div'); info.className = 'klein mitte'; info.textContent = `Gefunden: 0 von ${anzahl}`;
    let gef = 0, fehler = 0;
    const zellen = a.raster.map(t => {
      const b = this.zelle(t, 28); b.style.minHeight = '50px'; b.style.fontFamily = 'Arial, sans-serif';
      b.onclick = () => {
        if (g.classList.contains('gesperrt') || b.classList.contains('richtig')) return;
        if (t === a.ziel) { Ton.klick(); b.classList.add('richtig'); gef++; info.textContent = `Gefunden: ${gef} von ${anzahl}`; if (gef === anzahl) ende(); }
        else { fehler++; Ton.falsch(); b.classList.remove('wackeln'); void b.offsetWidth; b.classList.add('wackeln'); }
      };
      g.appendChild(b); return b;
    });
    const auf = document.createElement('button'); auf.className = 'knopf weiss breit'; auf.style.marginTop = '8px'; auf.textContent = 'Ich finde keine mehr';
    const ende = () => {
      g.classList.add('gesperrt'); auf.disabled = true;
      zellen.forEach((z, k) => { if (a.raster[k] === a.ziel && !z.classList.contains('richtig')) z.classList.add('falsch'); });
      ctx.fertig({ richtig: gef === anzahl && fehler === 0, antwort: `${gef} von ${anzahl} gefunden, ${fehler}× daneben`, loesung: `alle ${anzahl} ${a.ziel}` });
    };
    auf.onclick = ende;
    bereich.appendChild(info); bereich.appendChild(g); bereich.appendChild(auf);
  },

  // ---------- Reaktion: Bilder erscheinen nacheinander ----------
  // a.folge (Liste), a.ziel, a.zeit (ms je Bild), a.modus: 'treffer' (nur bei ziel tippen) | 'ausser' (bei allem außer ziel tippen)
  reaktion(bereich, a, ctx) {
    const feld = document.createElement('button'); feld.className = 'aktuell emoji'; feld.style.cssText = 'display:block;width:100%;min-height:150px;font-size:84px;border:none;cursor:pointer';
    const info = document.createElement('div'); info.className = 'klein mitte';
    const start = document.createElement('button'); start.className = 'knopf gruen breit'; start.textContent = 'Los geht’s! ▶';
    bereich.appendChild(info); bereich.appendChild(feld); bereich.appendChild(start);
    const soll = x => a.modus === 'ausser' ? x !== a.ziel : x === a.ziel;
    let i = -1, getippt = false, treffer = 0, fehlalarm = 0, verpasst = 0, laeuft = false, sichtbar = false;
    info.textContent = a.modus === 'ausser' ? `Tippe bei jedem Bild – nur NICHT bei ${a.ziel}!` : `Tippe nur, wenn ${a.ziel} kommt!`;
    feld.textContent = a.ziel; feld.style.opacity = '.35';
    feld.onclick = () => {
      if (!laeuft || i < 0 || getippt || !sichtbar) return;
      getippt = true;
      if (soll(a.folge[i])) { treffer++; Ton.klick(); feld.style.background = 'var(--gruen-hg)'; }
      else { fehlalarm++; Ton.falsch(); feld.style.background = 'var(--rot-hg)'; }
    };
    const weiter = () => {
      if (!feld.isConnected) return;
      if (i >= 0 && soll(a.folge[i]) && !getippt) verpasst++;
      i++; getippt = false; feld.style.background = '';
      if (i >= a.folge.length) {
        laeuft = false; feld.textContent = '🏁';
        const noetig = a.folge.filter(soll).length;
        ctx.fertig({ richtig: verpasst === 0 && fehlalarm === 0, antwort: `${treffer} von ${noetig} erwischt, ${fehlalarm}× zu viel getippt`, loesung: `alle ${noetig} erwischen`, lob: `Super reagiert: ${treffer} von ${noetig}!`, hinweis: verpasst ? `${verpasst}× verpasst.` : '' });
        return;
      }
      // kurze Pause, damit man auch zwei gleiche Bilder hintereinander erkennt
      feld.textContent = ''; sichtbar = false;
      this.nachZeit(feld, 180, () => { feld.textContent = a.folge[i]; sichtbar = true; this.nachZeit(feld, a.zeit || 1200, weiter); });
    };
    start.onclick = () => { start.remove(); feld.style.opacity = '1'; laeuft = true; feld.textContent = '3'; this.nachZeit(feld, 600, () => { feld.textContent = '2'; this.nachZeit(feld, 600, () => { feld.textContent = '1'; this.nachZeit(feld, 600, weiter); }); }); };
  },

  // ---------- Zahlentafel (Hundertertafel, Tausendertafel …): richtiges Feld antippen ----------
  tafel(bereich, a, ctx) {
    const g = document.createElement('div');
    g.style.cssText = `display:grid;grid-template-columns:repeat(${a.spalten},1fr);gap:2px;max-width:560px;margin:8px auto;font-variant-numeric:tabular-nums`;
    const mark = new Set((a.markiert || []).map(String));
    const klein = String(a.start + (a.anzahl - 1) * (a.schritt || 1)).length > 3;
    for (let i = 0; i < a.anzahl; i++) {
      const v = a.start + i * (a.schritt || 1);
      const b = document.createElement('button');
      b.style.cssText = `aspect-ratio:1;border:1px solid #cfc8f5;border-radius:6px;background:${mark.has(String(v)) ? '#ffe680' : '#fff'};font-weight:700;font-size:${klein ? 10 : 13}px;padding:0;color:#2d2a4a`;
      b.textContent = a.leer && !mark.has(String(v)) ? '' : v;
      b.onclick = () => {
        if (g.classList.contains('gesperrt')) return;
        g.classList.add('gesperrt');
        const ok = v === a.richtig;
        b.style.background = ok ? '#2ecc71' : '#e74c3c'; b.style.color = '#fff'; b.textContent = v;
        if (!ok) { const r = g.children[Math.round((a.richtig - a.start) / (a.schritt || 1))]; if (r) { r.style.background = '#2ecc71'; r.style.color = '#fff'; r.textContent = a.richtig; } }
        ctx.fertig({ richtig: ok, antwort: String(v), loesung: String(a.richtig) });
      };
      g.appendChild(b);
    }
    bereich.appendChild(g);
  },

  // ---------- Rechnen und Ausmalen ----------
  ausmalen(bereich, a, ctx) {
    let farbe = null, fehler = 0, fertig = 0;
    const pal = document.createElement('div'); pal.className = 'zeile'; pal.style.cssText = 'flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:10px';
    const knoepfe = a.farben.map(f => {
      const b = document.createElement('button'); b.className = 'chip';
      b.innerHTML = `<span style="display:inline-block;width:22px;height:22px;border-radius:6px;background:${f.farbe};vertical-align:middle;border:2px solid #0002"></span> = ${esc(f.e)}`;
      b.onclick = () => { farbe = f; knoepfe.forEach(k => k.style.outline = ''); b.style.outline = '4px solid #6c5ce7'; Ton.klick(); };
      pal.appendChild(b); return b;
    });
    const g = document.createElement('div');
    g.style.cssText = `display:grid;grid-template-columns:repeat(${a.spalten},1fr);gap:3px;max-width:${a.spalten * 78}px;margin:0 auto`;
    const info = document.createElement('div'); info.className = 'klein mitte'; info.textContent = 'Tippe zuerst eine Farbe an, dann die passenden Felder.';
    a.felder.forEach(f => {
      const b = document.createElement('button');
      b.style.cssText = 'aspect-ratio:1.2;border:2px solid #cfc8f5;border-radius:8px;background:#fff;font-weight:700;font-size:15px;padding:2px;color:#2d2a4a;line-height:1.1';
      b.textContent = f.t;
      b.onclick = () => {
        if (b.dataset.fertig) return;
        if (!farbe) { zeigeToast('Wähle zuerst eine Farbe!'); return; }
        if (String(farbe.e) === String(f.e)) {
          b.dataset.fertig = '1'; b.style.background = farbe.farbe; b.style.color = 'transparent'; b.style.borderColor = farbe.farbe; Ton.klick(); fertig++;
          if (fertig === a.felder.length) { Ton.fanfare(); g.querySelectorAll('button').forEach(x => x.style.borderRadius = '0'); g.style.gap = '0'; info.textContent = 'Fertig! Schau, was entstanden ist! 🎨'; ctx.fertig({ richtig: fehler <= 1, antwort: fehler ? fehler + '× falsche Farbe' : '', loesung: 'Bild fertig', lob: 'Wunderschön ausgemalt! 🎨' }); }
        } else { fehler++; Ton.falsch(); b.classList.remove('wackeln'); void b.offsetWidth; b.classList.add('wackeln'); }
      };
      g.appendChild(b);
    });
    bereich.appendChild(pal); bereich.appendChild(info); bereich.appendChild(g);
  },

  // ---------- Rechendomino (Formen legen, Steine mit Tieren) ----------
  // a.kette = [{ t: '3 · 4', e: 12 }, …]; Stein i: links das Ergebnis des vorigen Steins, rechts die Rechnung i.
  // Formen: Schlange und Treppe (mit Start und Ziel) oder Viereck (geschlossener Ring).
  dominoFormen: {
    schlange: { name: '🐍 Schlange', zellen(n2) { const breite = 6, z = []; for (let i = 0; i < n2; i++) { const r = Math.floor(i / breite), c = i % breite; z.push([r % 2 ? breite - 1 - c : c, r]); } return z; } },
    viereck: { name: '🔲 Viereck', ring: true, zellen(n2) { let w = 2, hh = 2; const opt = []; for (let x = 3; x <= 7; x++) for (let y = 3; y <= 7; y++) if (2 * (x + y) - 4 === n2) opt.push([x, y]); [w, hh] = opt.sort((p, q) => Math.abs(p[0] - p[1]) - Math.abs(q[0] - q[1]))[0] || [3, 3]; const z = []; for (let x = 0; x < w; x++) z.push([x, 0]); for (let y = 1; y < hh; y++) z.push([w - 1, y]); for (let x = w - 2; x >= 0; x--) z.push([x, hh - 1]); for (let y = hh - 2; y >= 1; y--) z.push([0, y]); return z; } },
    treppe: { name: '🪜 Treppe', zellen(n2) { const z = []; let x = 0, y = 0; for (let i = 0; i < n2 / 2; i++) { if (i % 2 === 0) { z.push([x, y], [x + 1, y]); x += 1; y += 1; } else { z.push([x, y], [x, y + 1]); x += 1; y += 1; } } return z; } },
  },
  domino(bereich, a, ctx) {
    const formen = this.dominoFormen;
    const start = form => { bereich.innerHTML = ''; this.dominoLegen(bereich, a, ctx, form); };
    if (Uebung.schnell) return start(a.form || 'schlange');
    const wahl = document.createElement('div');
    wahl.innerHTML = '<div class="klein mitte" style="margin-bottom:8px">Welche Form möchtest du legen?</div>';
    const z = document.createElement('div'); z.className = 'optionen';
    for (const [k, f] of Object.entries(formen)) { const b = document.createElement('button'); b.className = 'option'; b.textContent = f.name; b.onclick = () => { Ton.klick(); start(k); }; z.appendChild(b); }
    wahl.appendChild(z); bereich.appendChild(wahl);
  },
  dominoLegen(bereich, a, ctx, formKey) {
    const form = this.dominoFormen[formKey], ring = !!form.ring, k = a.kette, n = k.length;
    const TIERE = ['🐶', '🐱', '🐭', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🦉', '🐢', '🐙', '🦋', '🐞', '🦄', '🐝', '🐳'];
    const FARBEN = ['#fff1e6', '#e8f7ee', '#e8f1ff', '#fff8d6', '#f6e8ff', '#ffe8ef', '#e6fbfa', '#f0f0ff'];
    const tiere = h.mischen(TIERE);
    // Steine: Ring = n Steine (Stein 0 links = letztes Ergebnis); sonst n + 1 Steine mit Start und Ziel
    const steine = ring
      ? k.map((x, i) => ({ l: String(k[(i - 1 + n) % n].e), r: x.t, i }))
      : [{ l: '▶', r: k[0].t, i: 0 }, ...k.slice(1).map((x, i) => ({ l: String(k[i].e), r: x.t, i: i + 1 })), { l: String(k[n - 1].e), r: '🏁', i: n }];
    steine.forEach((st, j) => { st.tier = tiere[j % tiere.length]; st.farbe = FARBEN[j % FARBEN.length]; });
    const zellen = form.zellen(steine.length * 2);
    const cols = Math.max(...zellen.map(c => c[0])) + 1, rows = Math.max(...zellen.map(c => c[1])) + 1;
    const platz = Math.min(560, (bereich.clientWidth || 560)) - 8;
    const u = Math.max(46, Math.min(66, Math.floor(platz / cols)));
    const brett = document.createElement('div'); brett.className = 'domino-brett';
    const G = 18; // Abstand zwischen den Reihen (Platz für die Tiere)
    const Y = r => r * (u + G);
    brett.style.cssText = `position:relative;width:${cols * u}px;height:${rows * u + (rows - 1) * G + 16}px;margin:20px auto 10px;max-width:100%`;
    const info = document.createElement('div'); info.className = 'klein mitte';
    const pool = document.createElement('div'); pool.className = 'domino-pool';
    bereich.appendChild(brett); bereich.appendChild(info); bereich.appendChild(pool);
    const fs = u < 54 ? 13 : 15;
    // Stein auf das Brett legen (Zellen 2j und 2j+1)
    const aufBrett = (st, j) => {
      const [c1, c2] = [zellen[2 * j], zellen[2 * j + 1]];
      const x = Math.min(c1[0], c2[0]), y = Math.min(c1[1], c2[1]), quer = c1[1] === c2[1];
      const d = document.createElement('div'); d.className = 'domino-stein pop';
      d.style.cssText = `position:absolute;left:${x * u + 2}px;top:${Y(y) + 2}px;width:${(quer ? 2 : 1) * u - 4}px;height:${quer ? u - 4 : 2 * u + G - 4}px;background:${st.farbe};font-size:${fs}px`;
      const halb = (txt, c, erste) => `<span style="position:absolute;left:${(c[0] - x) * u}px;top:${(c[1] - y) * (u + G)}px;width:${u - 4}px;height:${u - 4}px;display:flex;align-items:center;justify-content:center;${erste ? 'color:#1e6fd9' : ''}">${esc(txt)}</span>`;
      d.innerHTML = halb(st.l, c1, true) + halb(st.r, c2, false) + `<span class="domino-tier" style="left:${quer ? u - 2 - 16 : (u - 4) / 2 - 16}px;top:${quer ? -14 : u - 2 + G / 2 - 16}px">${st.tier}</span>` +
        `<i style="position:absolute;${quer ? `left:${u - 3}px;top:6px;bottom:6px;width:2px` : `top:${u - 3 + G / 2}px;left:6px;right:6px;height:2px`};background:#2d2a4a55"></i>`;
      brett.appendChild(d);
    };
    const leerPlatz = j => {
      brett.querySelectorAll('.domino-frei').forEach(x => x.remove());
      if (j >= steine.length) return;
      const [c1, c2] = [zellen[2 * j], zellen[2 * j + 1]];
      const x = Math.min(c1[0], c2[0]), y = Math.min(c1[1], c2[1]), quer = c1[1] === c2[1];
      const f = document.createElement('div'); f.className = 'domino-frei';
      f.style.cssText = `position:absolute;left:${x * u + 2}px;top:${Y(y) + 2}px;width:${(quer ? 2 : 1) * u - 4}px;height:${quer ? u - 4 : 2 * u + G - 4}px`;
      brett.appendChild(f);
    };
    aufBrett(steine[0], 0);
    let naechster = 1, fehler = 0;
    leerPlatz(1);
    const zeigeInfo = () => { info.textContent = naechster < steine.length ? `Rechne ${steine[naechster - 1].r}. Welcher Stein passt daneben?` : ''; };
    const legen = d => {
      if (+d.dataset.i === steine[naechster].i) {
        Ton.klick(); aufBrett(steine[naechster], naechster); d.remove(); naechster++; leerPlatz(naechster); zeigeInfo();
        if (naechster === steine.length) {
          Ton.richtig(); setTimeout(() => Ton.fanfare(), 300);
          info.textContent = ring ? 'Der Ring ist geschlossen! 🎉' : 'Geschafft – bis zum Ziel! 🏁';
          ctx.fertig({ richtig: fehler === 0, antwort: fehler ? fehler + '× falsch angelegt' : '', loesung: 'Domino fertig', lob: ring ? 'Ring geschlossen! 🎉' : 'Domino komplett! 🏁' });
        }
      } else { fehler++; Ton.falsch(); d.classList.remove('wackeln'); void d.offsetWidth; d.classList.add('wackeln'); }
    };
    for (const st of h.mischen(steine.slice(1))) {
      const d = document.createElement('div'); d.className = 'domino';
      d.style.background = st.farbe;
      d.innerHTML = `<span>${esc(st.l)}</span><span>${esc(st.r)}</span><span class="domino-tier">${st.tier}</span>`;
      d.dataset.i = st.i;
      let s0 = null, zieht = false;
      d.addEventListener('pointerdown', e => { s0 = [e.clientX, e.clientY]; try { d.setPointerCapture(e.pointerId); } catch (x) { /* ohne Zeiger-Fang */ } });
      d.addEventListener('pointermove', e => { if (!s0) return; const dx = e.clientX - s0[0], dy = e.clientY - s0[1]; if (!zieht && Math.hypot(dx, dy) > 8) { zieht = true; d.classList.add('zieht'); } if (zieht) d.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`; });
      const los = e => { if (!s0) return; const war = zieht; s0 = null; zieht = false; d.classList.remove('zieht'); d.style.transform = ''; if (!war) return legen(d); const r = brett.getBoundingClientRect(); if (e.clientY < r.bottom + 30 && e.clientY > r.top - 30) legen(d); };
      d.addEventListener('pointerup', los);
      d.addEventListener('pointercancel', () => { s0 = null; zieht = false; d.classList.remove('zieht'); d.style.transform = ''; });
      pool.appendChild(d);
    }
    zeigeInfo();
  },

  // ---------- Uhr stellen ----------
  uhrstellen(bereich, a, ctx) {
    let std = 12, min = 0;
    const schritt = a.schritt || 5;
    const bild = document.createElement('div'); bild.className = 'bild';
    const zeile = document.createElement('div'); zeile.className = 'optionen';
    zeile.innerHTML = '<button class="option">◀ Stunde</button><button class="option">Stunde ▶</button><button class="option">◀ Minuten</button><button class="option">Minuten ▶</button>';
    const male = () => { bild.innerHTML = Bild.uhr(std, min); };
    const [s1, s2, m1, m2] = zeile.children;
    s1.onclick = () => { std = (std + 10) % 12 + 1; male(); Ton.klick(); };
    s2.onclick = () => { std = std % 12 + 1; male(); Ton.klick(); };
    m1.onclick = () => { min -= schritt; if (min < 0) { min += 60; std = (std + 10) % 12 + 1; } male(); Ton.klick(); };
    m2.onclick = () => { min += schritt; if (min >= 60) { min -= 60; std = std % 12 + 1; } male(); Ton.klick(); };
    bereich.appendChild(bild); bereich.appendChild(zeile);
    const b = document.createElement('button'); b.className = 'knopf gruen breit'; b.style.marginTop = '12px'; b.textContent = 'Prüfen ✓';
    b.onclick = () => {
      b.disabled = true; zeile.classList.add('gesperrt');
      const ok = (std % 12) === (a.std % 12) && min === a.min;
      ctx.fertig({ richtig: ok, antwort: `${std}:${String(min).padStart(2, '0')}`, loesung: `${a.std}:${String(a.min).padStart(2, '0')}` });
      if (!ok) { std = a.std; min = a.min; male(); }
    };
    bereich.appendChild(b);
    male();
  },
};
