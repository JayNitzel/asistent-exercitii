/* Voce, în ordinea preferinței:
 *   1) clipuri audio pregenerate prin WebAudio (audio/manifest.js),
 *   2) aceleași clipuri printr-un element <audio> (mai compatibil pe unele browsere de mobil),
 *   3) vocea telefonului (Web Speech).
 * Păstrează o urmă a ultimei redări, afișată în Setări › Testează vocea. */
(function (global) {
  'use strict';
  const synth = 'speechSynthesis' in global ? global.speechSynthesis : null;

  function silentWavUrl() {
    const n = 800, buf = new ArrayBuffer(44 + n), v = new DataView(buf);
    const s = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    s(0, 'RIFF'); v.setUint32(4, 36 + n, true); s(8, 'WAVE'); s(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true);
    s(36, 'data'); v.setUint32(40, n, true);
    new Uint8Array(buf, 44).fill(128);
    return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
  }

  const Voice = {
    enabled: true,
    rate: 1,
    voiceURI: '',
    voices: [],
    manifest: global.AUDIO_MANIFEST || {},
    ctx: null,
    el: null,
    bufs: new Map(),
    stopCur: null,
    seq: 0,
    nDecoded: 0,
    ctxBlocked: false,
    onVoices: null,
    last: { path: 'niciuna', error: '', clipSec: 0 },

    init() {
      if (!synth) return;
      const load = () => {
        this.voices = synth.getVoices();
        if (this.onVoices) this.onVoices(this.voices);
      };
      load();
      if (synth.addEventListener) synth.addEventListener('voiceschanged', load);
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

    /* Trebuie apelat dintr-un gest al utilizatorului (apăsarea pe un buton). */
    unlock() {
      try {
        const AC = global.AudioContext || global.webkitAudioContext;
        if (!this.ctx && AC) this.ctx = new AC();
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      } catch (e) { this.last.error = 'AudioContext: ' + (e.name || e); }
      try {
        if (!this.el) {
          this.el = new Audio();
          this.el.preload = 'auto';
          this.silent = silentWavUrl();
        }
        if (!this.elReady) {
          this.el.src = this.silent;
          const p = this.el.play();
          if (p && p.then) {
            p.then(() => { this.elReady = true; this.el.pause(); })
              .catch((e) => { if (e && e.name !== 'AbortError') this.last.error = 'element audio: ' + (e.name || e); });
          }
        }
      } catch (e) { this.last.error = 'element audio: ' + (e.name || e); }
      if (synth) { try { synth.resume(); } catch (e) { /* ignorat */ } }
    },

    /* Decodare memorată (promisiune), ca apelurile simultane să nu repete munca. */
    _buf(file) {
      if (this.bufs.has(file)) return this.bufs.get(file);
      const ctx = this.ctx;
      const p = (async () => {
        try {
          if (!ctx) return null;
          const r = await fetch(file);
          if (!r.ok) return null;
          const b = await ctx.decodeAudioData(await r.arrayBuffer());
          this.nDecoded++;
          return b;
        } catch (e) { this.last.error = 'decodare: ' + (e.name || e); return null; }
      })();
      this.bufs.set(file, p);
      p.then((b) => { if (!b) this.bufs.delete(file); });
      return p;
    },

    /* Descarcă clipurile o dată (câte 3 odată), ca să rămână în cache-ul offline. */
    warmCache() {
      const c = navigator.connection;
      if (c && c.saveData) return;
      const files = Array.from(new Set(Object.values(this.manifest)));
      let next = 0;
      const worker = async () => {
        while (next < files.length) {
          const f = files[next++];
          try { await fetch(f); } catch (e) { /* ignorat */ }
        }
      };
      for (let i = 0; i < 3; i++) worker();
    },

    /* Păstrează decodate în memorie doar clipurile frazelor date (restul se eliberează). */
    work(texts) {
      const keep = new Set(texts.map((t) => this.manifest[t]).filter(Boolean));
      for (const f of Array.from(this.bufs.keys())) if (!keep.has(f)) this.bufs.delete(f);
      keep.forEach((f) => this._buf(f));
    },

    cancel() {
      this.seq++;
      if (this.stopCur) { const s = this.stopCur; this.stopCur = null; try { s(); } catch (e) { /* ignorat */ } }
      if (synth) { try { synth.cancel(); } catch (e) { /* ignorat */ } }
    },

    async speak(text, opts) {
      const interrupt = !opts || opts.interrupt !== false;
      if (!this.enabled || !text) return;
      if (interrupt) this.cancel();
      const my = this.seq;
      const file = this.manifest[text];
      if (file) {
        let ok = false;
        if (this.ctx && this.ctx.state !== 'running' && !this.ctxBlocked) {
          // Firefox pornește contextul „suspendat" și îl activează abia după o clipă.
          // Dacă rămâne blocat (ex. Waterfox pe Android), așteptăm o singură dată și apoi folosim elementul audio.
          try { await Promise.race([this.ctx.resume(), new Promise((r) => setTimeout(r, 400))]); } catch (e) { /* ignorat */ }
          if (this.ctx.state !== 'running') this.ctxBlocked = true;
          if (my !== this.seq) return;
        }
        if (this.ctx && this.ctx.state === 'running') ok = await this._playBuf(file, my);
        if (!ok && my === this.seq && this.el) ok = await this._playEl(file, my);
        if (ok) return;
      }
      if (my !== this.seq) return;
      await this._tts(text, interrupt);
    },

    async _playBuf(file, my) {
      const buf = await this._buf(file);
      if (my !== this.seq) return true; // anulat între timp
      if (!buf) return false;
      return new Promise((res) => {
        try {
          const src = this.ctx.createBufferSource();
          src.buffer = buf;
          src.playbackRate.value = this.rate;
          src.connect(this.ctx.destination);
          src.onended = () => { if (this.stopCur === stop) this.stopCur = null; res(true); };
          const stop = () => { try { src.stop(); } catch (e) { res(true); } };
          this.stopCur = stop;
          this.last.path = 'WebAudio'; this.last.clipSec = buf.duration;
          src.start();
        } catch (e) { this.last.error = 'WebAudio: ' + (e.name || e); res(false); }
      });
    },

    _playEl(file, my) {
      return new Promise((res) => {
        const el = this.el;
        let done = false, tm = null;
        const fin = (ok) => {
          if (done) return;
          done = true; clearTimeout(tm);
          el.onended = null; el.onerror = null;
          if (this.stopCur === stop) this.stopCur = null;
          res(ok);
        };
        const stop = () => { try { el.pause(); } catch (e) { /* ignorat */ } fin(true); };
        this.stopCur = stop;
        el.onended = () => fin(true);
        el.onerror = () => { this.last.error = 'element audio: eroare la încărcare'; fin(false); };
        el.src = file;
        try { el.playbackRate = this.rate; } catch (e) { /* ignorat */ }
        tm = setTimeout(() => fin(true), 30000);
        const p = el.play();
        this.last.path = 'element audio';
        if (p && p.then) {
          p.then(() => { this.elReady = true; })
            .catch((e) => {
              if (my !== this.seq) return fin(true); // întrerupt de noi (cancel / clip nou)
              this.last.error = 'element audio: ' + (e.name || e);
              fin(false);
            });
        }
      });
    },

    _tts(text, delayed) {
      return new Promise((res) => {
        if (!synth) { this.last.path = 'niciuna'; this.last.error = this.last.error || 'fără sintetizator de voce'; return res(); }
        this.last.path = 'vocea telefonului';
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
    },

    /* Text de diagnostic pentru Setări. */
    diag(ms) {
      const decoded = this.bufs.size;
      const total = new Set(Object.values(this.manifest)).size;
      const lines = [
        'Redare folosită: ' + this.last.path,
        'AudioContext: ' + (this.ctx ? this.ctx.state : 'indisponibil'),
        'Clipuri în memorie: ' + decoded + ' (din ' + total + ' în total)',
        'Element audio: ' + (this.el ? (this.elReady ? 'deblocat' : 'blocat sau în așteptare') : 'indisponibil'),
        'Vocea telefonului: ' + (synth ? 'da (' + this.voices.length + ' voci' +
          (this.voices.some((v) => this.isRo(v)) ? ', cu română' : ', fără română') + ')' : 'nu'),
        'Durată redare: ' + (ms / 1000).toFixed(1) + ' s' +
          (this.last.clipSec ? ' (clip: ' + this.last.clipSec.toFixed(1) + ' s)' : ''),
        'Ultima eroare: ' + (this.last.error || 'niciuna')
      ];
      return lines.join('\n');
    }
  };

  global.Voice = Voice;
})(window);
