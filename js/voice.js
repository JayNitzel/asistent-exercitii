/* Voce: clipuri audio pregenerate (dacă există în audio/manifest.js), altfel vocea telefonului (Web Speech). */
(function (global) {
  'use strict';
  const synth = 'speechSynthesis' in global ? global.speechSynthesis : null;

  const Voice = {
    enabled: true,
    rate: 1,
    voiceURI: '',
    voices: [],
    manifest: global.AUDIO_MANIFEST || {},
    ctx: null,
    bufs: new Map(),
    cur: null,
    onVoices: null,

    init() {
      if (!synth) return;
      const load = () => {
        this.voices = synth.getVoices();
        if (this.onVoices) this.onVoices(this.voices);
      };
      load();
      synth.addEventListener && synth.addEventListener('voiceschanged', load);
    },

    isRo(v) { return /^ro/i.test(v.lang || ''); },
    hasRomanian() { return this.voices.some((v) => this.isRo(v)) || Object.keys(this.manifest).length > 0; },
    pick() {
      if (this.voiceURI) {
        const v = this.voices.find((x) => x.voiceURI === this.voiceURI);
        if (v) return v;
      }
      return this.voices.find((v) => this.isRo(v)) || null;
    },

    /* Trebuie apelat dintr-un gest al utilizatorului (apăsarea pe Start). */
    unlock() {
      try {
        if (!this.ctx && (global.AudioContext || global.webkitAudioContext)) {
          this.ctx = new (global.AudioContext || global.webkitAudioContext)();
        }
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      } catch (e) { /* ignorat */ }
      if (synth) { try { synth.resume(); } catch (e) { /* ignorat */ } }
    },

    async _buf(file) {
      if (this.bufs.has(file)) return this.bufs.get(file);
      let buf = null;
      try {
        if (this.ctx) {
          const r = await fetch(file);
          if (r.ok) buf = await this.ctx.decodeAudioData(await r.arrayBuffer());
        }
      } catch (e) { buf = null; }
      this.bufs.set(file, buf);
      return buf;
    },

    /* Descarcă clipurile o dată, ca să rămână în cache-ul offline. */
    warmCache() {
      Array.from(new Set(Object.values(this.manifest))).forEach((f) => { fetch(f).catch(() => {}); });
    },

    preload() {
      const files = Array.from(new Set(Object.values(this.manifest)));
      files.forEach((f) => this._buf(f));
    },

    cancel() {
      try { if (this.cur) { const c = this.cur; this.cur = null; c.stop(); } } catch (e) { /* ignorat */ }
      if (synth) { try { synth.cancel(); } catch (e) { /* ignorat */ } }
    },

    speak(text, opts) {
      const interrupt = !opts || opts.interrupt !== false;
      if (!this.enabled || !text) return Promise.resolve();
      if (interrupt) this.cancel();
      const file = this.manifest[text];
      if (file) {
        return this._buf(file).then((buf) => {
          if (!buf) return this._tts(text, interrupt);
          return new Promise((res) => {
            const src = this.ctx.createBufferSource();
            src.buffer = buf;
            src.playbackRate.value = this.rate;
            src.connect(this.ctx.destination);
            src.onended = () => { if (this.cur === src) this.cur = null; res(); };
            this.cur = src;
            src.start();
          });
        });
      }
      return this._tts(text, interrupt);
    },

    _tts(text, delayed) {
      return new Promise((res) => {
        if (!synth) return res();
        const u = new SpeechSynthesisUtterance(text);
        const v = this.pick();
        if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'ro-RO'; }
        u.rate = this.rate;
        let done = false, tm = null;
        const fin = () => { if (!done) { done = true; clearTimeout(tm); res(); } };
        u.onend = fin; u.onerror = fin;
        tm = setTimeout(fin, 2500 + (text.length * 95) / Math.max(0.5, this.rate));
        // după cancel(), Chrome pe Android ignoră uneori speak() imediat
        setTimeout(() => { if (!done) synth.speak(u); }, delayed ? 60 : 0);
      });
    }
  };

  global.Voice = Voice;
})(window);
