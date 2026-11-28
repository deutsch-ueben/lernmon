// Lernmon – Sprachausgabe (eingebaute Stimme des Geräts) und kleine Töne (Web Audio).
'use strict';

const Ton = {
  ctx: null,
  stimmen: [],
  alleStimmen: [],
  einst: { stimme: '', tempo: 0.9, toene: true },
  init() {
    if ('speechSynthesis' in window) {
      const laden = () => { this.alleStimmen = speechSynthesis.getVoices(); this.stimmen = this.alleStimmen.filter(v => /^de/i.test(v.lang)); };
      laden();
      speechSynthesis.onvoiceschanged = laden;
    }
  },
  stimme() {
    if (!this.stimmen.length) return null;
    return this.stimmen.find(v => v.name === this.einst.stimme)
      || this.stimmen.find(v => /de-AT/i.test(v.lang))
      || this.stimmen.find(v => /de-DE/i.test(v.lang) && /natural|online/i.test(v.name))
      || this.stimmen.find(v => /de-DE/i.test(v.lang)) || this.stimmen[0];
  },
  // Englische Stimme (für das Fach Englisch): britisch bevorzugt
  stimmeEn() {
    const en = this.alleStimmen.filter(v => /^en/i.test(v.lang));
    return en.find(v => /en-GB/i.test(v.lang) && /natural|online/i.test(v.name)) || en.find(v => /en-GB/i.test(v.lang)) || en.find(v => /en-US/i.test(v.lang)) || en[0] || null;
  },
  hatStimme() { return 'speechSynthesis' in window && this.stimmen.length > 0; },
  sprechen(text, langsam = false, sprache = 'de') {
    if (!('speechSynthesis' in window) || !text) return;
    speechSynthesis.cancel();
    // Emojis, Unterstriche und Mittelpunkte nicht vorlesen
    const t = String(text).replace(/\p{Extended_Pictographic}|️|‍/gu, ' ').replace(/_{2,}/g, ' … ').replace(/·/g, '').replace(/\s+/g, ' ').trim();
    if (!t) return;
    const u = new SpeechSynthesisUtterance(t);
    u.lang = sprache === 'en' ? 'en-GB' : 'de-AT';
    const v = sprache === 'en' ? this.stimmeEn() : this.stimme(); if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = (this.einst.tempo || 0.9) * (langsam ? 0.7 : 1);
    speechSynthesis.speak(u);
  },
  still() { if ('speechSynthesis' in window) speechSynthesis.cancel(); },
  audio() {
    if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },
  ton(freq, start, dauer, typ = 'sine', laut = 0.18, immer = false) {
    const c = this.audio(); if (!c || (!this.einst.toene && !immer)) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = typ; o.frequency.value = freq;
    const t = c.currentTime + start;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + dauer);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dauer + 0.05);
  },
  richtig() { this.ton(660, 0, .15, 'triangle'); this.ton(990, .1, .25, 'triangle'); },
  falsch() { this.ton(220, 0, .25, 'square', .07); this.ton(180, .15, .3, 'square', .07); },
  klick() { this.ton(520, 0, .06, 'triangle', .1); },
  fanfare() { [523, 659, 784, 1046].forEach((f, i) => this.ton(f, i * .13, .35, 'triangle', .16)); },
  funkeln() { for (let i = 0; i < 8; i++) this.ton(1200 + Math.random() * 900, i * .07, .15, 'sine', .08); },
  ruckeln() { this.ton(300, 0, .12, 'triangle', .12); },
  // Musik: Liste von [Frequenz, Dauer in s, Lautstärke 0..1] – Frequenz 0 = Pause, 'k' = Klopfen
  spiele(noten, klang = 'triangle') {
    let t = 0.05;
    for (const [f, d, l = 1] of noten) {
      if (f === 'k') { this.ton(180, t, 0.09, 'square', 0.12 * l, true); this.ton(90, t, 0.12, 'sine', 0.25 * l, true); }
      else if (f > 0) { this.ton(f, t, Math.max(0.12, d * 0.95), klang, 0.22 * l, true); this.ton(f * 2, t, Math.max(0.1, d * 0.6), 'sine', 0.04 * l, true); }
      t += d;
    }
    return t;
  },
  entwicklung() { for (let i = 0; i < 12; i++) this.ton(300 + i * 70, i * .1, .2, 'sine', .1); this.ton(1046, 1.3, .6, 'triangle', .18); },
};
Ton.init();
