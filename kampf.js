// Lernmon – Freundschaftskampf: nach je 10 guten Runden in Deutsch und/oder Mathe tritt ein eigenes Lernmon kurz gegen den PC an.
// Der PC lost sein Lernmon aus. Nach einem Sieg darf man sich eine Belohnung aussuchen, bei einer Niederlage verliert man nichts.
'use strict';

const KAMPF_FAECHER = ['mathe', 'deutsch'], KAMPF_ZIEL = 10;
const KAMPF_KRAFT = 100, KAMPF_SCHILDE = 2, KAMPF_SIEG = { xp: 20, leckerli: 0 }, KAMPF_NIEDERLAGE = { xp: 10, leckerli: 1 };
const KAMPF_PREIS_LECKERLI = 8, KAMPF_PREIS_XP = 40;
let KAMPF_TEMPO = 1; // nur für Tests kleiner stellen

function bisKampf() { return KAMPF_ZIEL - ((S.kampfRunden || 0) % KAMPF_ZIEL); }

// ---------- Rechenregeln ----------
// Jedes Lernmon kann alle Attacken seiner Art, jede wirkt anders. Dazu der Schild (halbiert den nächsten Treffer, gibt etwas Kraft zurück).
const KAMPF_ZUEGE = {
  schnell: { min: 20, max: 28, treffer: 1, bild: '🎯', info: 'trifft immer' },
  heilen: { min: 14, max: 20, treffer: 1, heilt: 10, bild: '💚', info: 'trifft, gibt dir 10 Kraft' },
  stark: { min: 38, max: 50, treffer: 0.7, bild: '💥', info: 'geht manchmal daneben' },
  riesig: { min: 58, max: 72, treffer: 0.45, bild: '🌟', info: 'geht oft daneben' },
};
// Welche Attacke wie wirkt: der Reihe nach, wie sie in ATTACKEN stehen (manche Arten haben nur drei)
function kampfAttacken(element) { return Object.keys(KAMPF_ZUEGE).slice(0, ATTACKEN[element].length).map((art, i) => ({ art, name: ATTACKEN[element][i] })); }
function kampfWirkung(vonEl, aufEl) {
  const r = TYP_REGELN[aufEl] || {};
  return r.schwach === vonEl ? 1.3 : r.stark === vonEl ? 0.75 : 1;
}
function kampfSchaden(von, auf, art) {
  const z = KAMPF_ZUEGE[art];
  if (Math.random() >= z.treffer) return { daneben: true, schaden: 0, wirkung: 1 };
  const wirkung = kampfWirkung(von.element, auf.element);
  const level = Math.max(0.85, Math.min(1.2, 1 + (von.level - auf.level) * 0.02));
  let s = h.zz(z.min, z.max) * wirkung * level * (von.bremse || 1);
  if (auf.schild) s /= 2;
  return { daneben: false, schaden: Math.max(1, Math.round(s)), wirkung };
}
function kaempferAus(key) {
  const i = wesenInfo(key);
  return { key, name: wesenName(key), element: i.F.element, level: i.level, stufe: i.stufe, glanz: hatGlanz(key), kraft: KAMPF_KRAFT, schild: false };
}
// Der PC lost aus allen normalen Lernmons eines aus, etwa gleich stark wie das eigene
function pcGegner(gegen) {
  const F = h.waehle(FAMILIEN.filter(f => !f.selten && !f.mythisch && f.key !== gegen.key));
  const level = Math.max(1, gegen.level + h.zz(-2, 1)), stufe = stufeAusLevel(level);
  return { key: F.key, name: stufenName(F, stufe), element: F.element, level, stufe, glanz: false, kraft: KAMPF_KRAFT, schild: false };
}

// ---------- Auswahl: Wer kämpft gegen wen? ----------
function kampfKachel(key) {
  const i = wesenInfo(key), E = ELEMENTE[i.F.element];
  return `<button class="karte mitte wesen-wahl" data-k="${key}" style="margin:0"><div>${zeichneWesen(key, i.stufe, { glanz: hatGlanz(key) })}</div><b style="font-size:19px">${esc(wesenName(key))}</b><div class="klein">${E.symbol} ${E.name} · Level ${i.level}</div></button>`;
}
// Alle gefangenen Lernmons: zuerst das Team, dann die anderen, die stärksten vorne
function kampfLernmons() {
  const andere = Object.keys(S.wesen).filter(k => !S.team.includes(k)).sort((a, b) => (S.wesen[b].xp || 0) - (S.wesen[a].xp || 0));
  return [...S.team, ...andere];
}
function zeigeKampfWahl(danach) {
  seite(`<div class="buehne"><h1 class="k-titel">⚔️ Freundschaftskampf!</h1>
    <p style="font-size:20px"><b>${KAMPF_ZIEL} gute Runden in Mathe und Deutsch</b> geschafft!<br>Du kämpfst gegen den PC. Welches Lernmon soll für dich antreten?</p>
    <div class="raster vier">${kampfLernmons().map(k => kampfKachel(k)).join('')}</div>
    <button class="knopf weiss" id="spaeter" style="margin-top:16px">Später kämpfen</button></div>`);
  Ton.fanfare(); Ton.sprechen('Freundschaftskampf! Welches Lernmon soll gegen den PC antreten?');
  document.getElementById('spaeter').onclick = danach;
  app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => zeigeGegner(b.dataset.k, danach));
}
function zeigeGegner(key, danach) {
  const ich = kaempferAus(key), er = pcGegner(ich), E = ELEMENTE[er.element];
  const reihe = h.einige(FAMILIEN.filter(f => !f.selten && !f.mythisch && f.key !== er.key), 9);
  seite(`<div class="buehne"><h1 class="k-titel">🖥️ Der PC lost aus …</h1>
    <div class="gross" id="pcBild"></div>
    <p id="ansage" style="font-size:20px;min-height:84px" aria-live="polite">Welches Lernmon schickt der PC?</p>
    <button class="knopf breit versteckt" id="los" style="max-width:420px">⚔️ Kämpfen!</button></div>`);
  Ton.sprechen('Der PC lost sein Lernmon aus!');
  const bild = document.getElementById('pcBild'), knopf = document.getElementById('los');
  let i = 0;
  const weiter = () => {
    if (!bild.isConnected) return;
    if (i < reihe.length) { bild.innerHTML = zeichneWesen(reihe[i].key, 1); Ton.klick(); i++; return setTimeout(weiter, (110 + i * 22) * KAMPF_TEMPO); }
    bild.innerHTML = zeichneWesen(er.key, er.stufe); bild.classList.add('pop');
    const w = kampfWirkung(ich.element, er.element);
    app.querySelector('h1').textContent = `🖥️ Der PC schickt ${er.name}!`;
    document.getElementById('ansage').innerHTML = `<b>${esc(er.name)}</b> · ${E.symbol} ${E.name} · Level ${er.level}${w > 1 ? `<br>👍 Die Attacken von ${esc(ich.name)} wirken hier besonders gut!` : w < 1 ? `<br>🤔 Die Attacken von ${esc(ich.name)} wirken hier nur wenig. Der Schild kann helfen!` : ''}`;
    knopf.classList.remove('versteckt'); Ton.fanfare(); Ton.sprechen(`Der PC schickt ${er.name}!`);
  };
  knopf.onclick = () => kampfSpiel(ich, er, danach);
  weiter();
}

// ---------- Der Kampf ----------
function kampfSpiel(ich, er, danach) {
  er.bremse = 0.8; // der PC trifft etwas schwächer, damit es fair bleibt
  const meine = kampfAttacken(ich.element), namenAus = el => Object.fromEntries(kampfAttacken(el).map(a => [a.art, a.name]));
  const namen = { ich: namenAus(ich.element), er: namenAus(er.element) };
  const seiteHtml = (x, id) => { const E = ELEMENTE[x.element]; return `<div class="k-seite" id="k-${id}"><div class="klein"><b>${id === 'ich' ? '🙂 Du' : '🖥️ PC'}</b></div><div class="k-name">${esc(x.name)}</div><div class="klein">${E.symbol} Level ${x.level}</div>
    <div class="balken k-balken"><div id="kb-${id}" style="width:100%"></div></div><div class="klein"><b id="kz-${id}">${KAMPF_KRAFT}</b> Kraft</div>
    <div class="k-bild" id="kw-${id}">${zeichneWesen(x.key, x.stufe, { glanz: x.glanz })}<span class="k-schild">🛡️</span></div></div>`; };
  seite(`<div class="buehne"><div class="k-arena">${seiteHtml(ich, 'ich')}<div class="k-vs">⚔️</div>${seiteHtml(er, 'er')}</div>
    <p id="ansage" style="font-size:19px;min-height:56px" aria-live="polite">${esc(ich.name)} gegen ${esc(er.name)}! Welche Attacke soll ${esc(ich.name)} einsetzen?</p>
    <div class="k-zuege" id="zuege">
      ${meine.map(a => `<button class="knopf" data-z="${a.art}">${KAMPF_ZUEGE[a.art].bild} ${esc(a.name)}<span class="k-info">${KAMPF_ZUEGE[a.art].info}</span></button>`).join('')}
      <button class="knopf weiss k-breit" data-z="schild">🛡️ Schild (<span id="schildZahl">${KAMPF_SCHILDE}</span>×)<span class="k-info">schützt und gibt Kraft zurück</span></button>
    </div></div>`);
  const $ = id => document.getElementById(id), arena = app.querySelector('.k-arena');
  const warte = (ms, fn) => setTimeout(() => { if (arena.isConnected) fn(); }, ms * KAMPF_TEMPO);
  const ansage = t => { $('ansage').innerHTML = t; };
  let schilde = KAMPF_SCHILDE; // sonst könnte ein Kampf endlos dauern
  const knoepfe = an => app.querySelectorAll('#zuege button').forEach(b => { b.disabled = !an || (b.dataset.z === 'schild' && schilde <= 0); });
  const anzeigen = () => { for (const [x, id] of [[ich, 'ich'], [er, 'er']]) { const p = x.kraft / KAMPF_KRAFT * 100, b = $('kb-' + id); b.style.width = p + '%'; b.style.background = p > 50 ? '#2ecc71' : p > 20 ? '#f5b301' : '#e74c3c'; $('kz-' + id).textContent = x.kraft; $('kw-' + id).classList.toggle('geschuetzt', x.schild); } };
  const bewege = (id, klasse) => { const e = $('kw-' + id); e.classList.remove('k-links', 'k-rechts', 'k-treffer'); void e.offsetWidth; e.classList.add(klasse); };
  anzeigen(); Ton.sprechen(`${ich.name} gegen ${er.name}!`);

  function zug(von, auf, vonId, aufId, art, weiter) {
    if (art === 'schild') {
      von.schild = true; von.kraft = Math.min(KAMPF_KRAFT, von.kraft + 12); anzeigen(); Ton.funkeln();
      ansage(`<b>${esc(von.name)}</b> macht den Schild an und sammelt Kraft.`);
      return warte(1300, weiter);
    }
    bewege(vonId, vonId === 'ich' ? 'k-rechts' : 'k-links');
    ansage(`<b>${esc(von.name)}</b> setzt <b>${esc(namen[vonId][art])}</b> ein!`); Ton.ton(420, 0, .25, 'triangle', .12);
    warte(700, () => {
      const e = kampfSchaden(von, auf, art);
      if (e.daneben) { ansage(`<b>${esc(namen[vonId][art])}</b> geht daneben!`); Ton.ton(260, 0, .3, 'sine', .1); return warte(1100, weiter); }
      auf.kraft = Math.max(0, auf.kraft - e.schaden);
      const hatteSchild = auf.schild; auf.schild = false;
      const heilt = Math.min(KAMPF_ZUEGE[art].heilt || 0, KAMPF_KRAFT - von.kraft); von.kraft += heilt;
      bewege(aufId, 'k-treffer'); Ton.ruckeln(); anzeigen();
      ansage(`Treffer! <b>${esc(auf.name)}</b> verliert ${e.schaden} Kraft.${heilt > 0 ? ` ${esc(von.name)} bekommt ${heilt} Kraft zurück. 💚` : ''}${hatteSchild ? ' Der Schild hat geholfen! 🛡️' : e.wirkung > 1 ? ' Das wirkt besonders gut! 👍' : e.wirkung < 1 ? ' Das wirkt nur wenig.' : ''}`);
      warte(1400, weiter);
    });
  }
  function gegnerZug() {
    const art = er.kraft < 40 && !er.schild && Math.random() < 0.3 ? 'schild' : h.waehle(['schnell', 'schnell', 'heilen', 'stark', ...(namen.er.riesig ? ['riesig'] : ['schnell'])]);
    zug(er, ich, 'er', 'ich', art, () => {
      if (ich.kraft <= 0) return ende(false);
      ansage(`Welche Attacke soll <b>${esc(ich.name)}</b> jetzt einsetzen?`); knoepfe(true);
    });
  }
  app.querySelectorAll('#zuege button').forEach(b => b.onclick = () => {
    if (b.disabled) return;
    if (b.dataset.z === 'schild') $('schildZahl').textContent = --schilde;
    knoepfe(false);
    zug(ich, er, 'ich', 'er', b.dataset.z, () => er.kraft <= 0 ? ende(true) : gegnerZug());
  });

  function ende(sieg) {
    const lohn = sieg ? KAMPF_SIEG : KAMPF_NIEDERLAGE;
    S.kampfOffen = Math.max(0, (S.kampfOffen || 0) - 1); S.leckerli += lohn.leckerli;
    if (sieg) S.kampfPreise = [...(S.kampfPreise || []), ich.key]; // bleibt gespeichert, bis die Belohnung ausgesucht ist
    const ew = xpGeben(ich.key, lohn.xp);
    speichern();
    const g = sieg ? ich : er;
    seite(`<div class="buehne${sieg ? ' selten-buehne' : ''}"><h1>${sieg ? '🏆 Gewonnen!' : 'Gut gekämpft!'}</h1>
      <div class="gross huepfen">${zeichneWesen(g.key, g.stufe, { glanz: g.glanz })}</div>
      <p style="font-size:21px">${sieg ? `<b>${esc(ich.name)}</b> hat gegen den PC gewonnen und bekommt <b>+${lohn.xp} XP</b>!<br>Du darfst dir jetzt eine Belohnung aussuchen.` : `Diesmal war <b>${esc(er.name)}</b> vom PC stärker. ${esc(ich.name)} ist nur müde und ruht sich aus.<br><b>${esc(ich.name)}</b> bekommt <b>+${lohn.xp} XP</b> und du bekommst <b>${lohn.leckerli} 🍬</b>.`}</p>
      <button class="knopf breit" id="weiter" style="max-width:420px">${sieg ? '🎁 Belohnung aussuchen' : 'Weiter ➜'}</button></div>`);
    if (sieg) { konfetti(45); Ton.fanfare(); } else Ton.funkeln();
    Ton.sprechen(sieg ? `Gewonnen! ${ich.name} war super! Such dir eine Belohnung aus!` : 'Gut gekämpft! Diesmal hat der PC gewonnen.');
    const nachher = () => sieg ? zeigeKampfPreis(danach) : danach();
    document.getElementById('weiter').onclick = () => ew && ew.stufeNachher > ew.stufeVorher ? zeigeEntwicklung(ich.key, ew.stufeVorher, ew.stufeNachher, nachher) : nachher();
  }
}

// ---------- Belohnung nach einem Sieg: eines von drei Geschenken ----------
function zeigeKampfPreis(danach) {
  const key = (S.kampfPreise || [])[0];
  if (!key) return danach();
  const name = wesenName(key);
  const preise = [
    { sym: '🍬', name: `${KAMPF_PREIS_LECKERLI} Leckerli`, text: 'zum Füttern deiner Lernmons' },
    { sym: '★', name: '1 Glitzerkarte', text: 'für deine Kartenmappe' },
    { sym: '💪', name: `+${KAMPF_PREIS_XP} XP`, text: `${esc(name)} wird stärker` },
  ];
  seite(`<div class="buehne selten-buehne" style="padding-bottom:14px"><h1>🏆 Deine Belohnung</h1>
    <p style="font-size:20px">Gewonnen! Such dir <b>ein</b> Geschenk aus:</p>
    <div class="raster truhe">${preise.map((g, i) => `<button class="karte mitte wesen-wahl" data-g="${i}" style="margin:0"><div style="font-size:52px;line-height:1.2;color:#e0a100">${g.sym}</div><b style="font-size:20px">${g.name}</b><div class="klein">${g.text}</div></button>`).join('')}</div></div>`);
  Ton.sprechen('Such dir eine Belohnung aus!');
  let gewaehlt = false; // schnelles Doppeltippen soll nur einmal zählen
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
    if (gewaehlt) return;
    gewaehlt = true; S.kampfPreise.shift();
    const i = +b.dataset.g, weiter = () => S.kampfPreise.length ? zeigeKampfPreis(danach) : danach();
    if (i === 1) {
      const k = neueKarte('glitzer', kartenElement({ art: 'mix' }, 'glitzer'));
      k.neu = !S.karten.some(x => x.f === k.f && x.r === k.r);
      S.karten.push(Object.assign({}, k, { neu: undefined })); speichern();
      return zeigeNeueKarte(k, weiter);
    }
    let ew = null;
    if (i === 0) S.leckerli += KAMPF_PREIS_LECKERLI; else ew = xpGeben(key, KAMPF_PREIS_XP);
    speichern(); Ton.funkeln(); zeigeToast(i === 0 ? `🍬 ${KAMPF_PREIS_LECKERLI} Leckerli gehören jetzt dir!` : `💪 ${name} bekommt +${KAMPF_PREIS_XP} XP!`);
    if (ew && ew.stufeNachher > ew.stufeVorher) return zeigeEntwicklung(key, ew.stufeVorher, ew.stufeNachher, weiter);
    weiter();
  });
}
