(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const qs = new URLSearchParams(location.search);
  const SPEED = Math.max(0.25, parseFloat(qs.get('speed')) || 1); // doar pentru teste
  const W = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă', 'zece',
    'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece',
    'nouăsprezece', 'douăzeci'];
  const PROGRAMS = window.PROGRAMS;
  let prog = PROGRAMS[0];
  let PH = prog.phrases;
  const setProg = (idx) => { prog = PROGRAMS[idx]; PH = prog.phrases; };
  // exercițiile cu „variante" (ex. genunchii tot mai puțin îndoiți) folosesc prima variantă pentru demonstrație și estimări
  PROGRAMS.forEach((p) => p.exercises.forEach((ex) => { if (!ex.steps && ex.variants) ex.steps = ex.variants[0]; }));
  const fmt = (tpl, v) => tpl.replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : ''));
  const GO = 'Și!';
  // exercițiile din fișe pot avea: reps (repetări fixe), sets (serii), sides (părți: câte o variantă de pași pentru fiecare)
  // părți (ex. piciorul drept / stâng); la exercițiile „legSides" se poate lăsa doar piciorul afectat (Setări)
  const exInfo = (ex, p) => {
    const sides = ex.sides || null;
    let idx = sides ? sides.map((_, i) => i) : [0];
    if (sides && ex.legSides) {
      if (settings.knee === 'right') idx = [0];
      else if (settings.knee === 'left') idx = [1];
    }
    return { N: ex.reps || repsOf(p), sets: ex.sets || 1, sides, sideIdx: idx };
  };
  const NUM5 = { 5: 'cinci', 10: 'zece', 15: 'cincisprezece', 20: 'douăzeci', 25: 'douăzeci și cinci', 30: 'treizeci' };
  const stepsFor = (ex, info, sideIdx, r) => {
    if (info.sides) return ex.variants[sideIdx];
    if (ex.variants) return ex.variants[Math.min(ex.variants.length - 1, Math.floor(((r - 1) * ex.variants.length) / info.N))];
    return ex.steps;
  };
  const secOf = (steps) => steps.reduce((a, s) => a + (s.move || 2) + (s.hold || 0) + (s.pause || 0), 0);
  const demoSteps = (ex) => (ex.sides ? [].concat(...ex.variants) : ex.steps);
  const sideName = (s) => s.replace(/\.$/, '');

  /* ---------- stocare + setări ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignorat */ } }
  };
  const settings = Object.assign(
    { repsBy: {}, rest: prog.defaults.rest, rate: 1, voiceOn: true, voiceURI: '', knee: 'both' },
    store.get('settings', {})
  );
  if (!settings.repsBy) settings.repsBy = {};
  const saveSettings = () => store.set('settings', settings);
  // numărul de repetări: setarea utilizatorului pentru program, altfel valoarea implicită a programului
  const repsOf = (p) => {
    if (qs.has('reps')) return Math.min(10, Math.max(1, parseInt(qs.get('reps'), 10) || p.defaults.reps));
    return settings.repsBy[p.id] || p.defaults.reps;
  };
  const todayKey = (p) => {
    const d = new Date(); // data locală, nu UTC
    const ymd = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    return 'sessions-' + p.id + '-' + ymd;
  };

  /* ---------- ceas care îngheață la pauză ---------- */
  const Clock = {
    t: 0, last: performance.now(), paused: false,
    _sync() { const n = performance.now(); if (!this.paused) this.t += (n - this.last) * SPEED; this.last = n; },
    now() { this._sync(); return this.t; },
    pause() { this._sync(); this.paused = true; },
    resume() { this._sync(); this.paused = false; }
  };

  /* ---------- semnale de control (oprește / sari / înapoi) ---------- */
  class Sig { constructor(type) { this.type = type; } }
  let run = { sig: null };
  let inPlayer = false;
  let exStart = 0;
  let introSkip = null;

  const sleep = (ms) => new Promise((res, rej) => {
    const end = Clock.now() + ms;
    const poll = () => {
      if (run.sig) return rej(run.sig);
      if (Clock.now() >= end) return res();
      setTimeout(poll, 40);
    };
    poll();
  });
  const gate = async () => {
    while (Clock.paused) {
      if (run.sig) throw run.sig;
      await new Promise((r) => setTimeout(r, 80));
    }
    if (run.sig) throw run.sig;
  };
  const cancelable = (p) => new Promise((res, rej) => {
    let done = false;
    p.then((v) => { done = true; res(v); }, (e) => { done = true; rej(e); });
    const poll = () => { if (done) return; if (run.sig) return rej(run.sig); setTimeout(poll, 40); };
    poll();
  });
  // dacă Pauza oprește vocea în mijlocul frazei, fraza se reia de la început la „Continuă” (altfel fluxul ar sări mai departe)
  let pauseCount = 0;
  const say = async (text) => {
    for (;;) {
      await gate();
      const pc = pauseCount;
      await cancelable(Voice.speak(text));
      if (pc === pauseCount) return;
    }
  };
  const signal = (type) => { run.sig = new Sig(type); Voice.cancel(); if (introSkip) introSkip(); };

  /* ---------- UI ---------- */
  let curScreen = 'home', homeScroll = 0, viewIdx = 0;
  const show = (id) => {
    ['home', 'progScreen', 'settingsScreen', 'player', 'done'].forEach((x) => { $(x).hidden = x !== id; });
    inPlayer = id === 'player';
    curScreen = id;
    window.scrollTo(0, id === 'home' ? homeScroll : 0);
  };
  const setCue = (t) => { $('cue').textContent = t || ''; };
  const setTimer = (n, of) => {
    $('timerNum').textContent = n === '' ? '' : String(n);
    $('timerOf').textContent = of === '' ? '' : (typeof of === 'number' ? 'din ' + of : of);
  };
  const setRep = (r, N) => { $('repLabel').textContent = r ? `Repetarea ${r} din ${N}` : ' '; };
  const setBar = (f) => { $('bar').style.width = Math.round(Math.min(1, Math.max(0, f)) * 100) + '%'; };
  const setPauseBtn = (paused) => { $('btnPause').textContent = paused ? '▶ Continuă' : '⏸ Pauză'; };
  // exerciții cu două vederi (ex. lateral + de sus): a doua figură repetă aceeași mișcare, cu pozele ei (ex.poses2)
  let Figure2 = null;
  const useMirror = (ex) => {
    const dual = !!(ex.view2 && ex.poses2);
    if (dual) {
      if (!Figure2) { Figure2 = Object.create(Figure); Figure2.mirror = null; Figure2.init($('fig2'), () => Clock.now()); }
      Figure2.hlSwap = !!ex.hlSwap2;
      Figure.mirror = { fig: Figure2, map: ex.poses2 };
    } else Figure.mirror = null;
    $('stage2').hidden = !dual;
    $('stages').classList.toggle('dual', dual);
  };
  const showExercise = (ex, i) => {
    useMirror(ex);
    $('exCount').textContent = `Exercițiul ${i + 1} din ${prog.exercises.length}`;
    $('exTitle').textContent = ex.title;
    $('plain').textContent = ex.plain;
    Figure.set(ex.start);
    Figure.setHl([]);
  };

  /* ---------- ecran Acasă ---------- */
  const estSec = (ex, p) => {
    const i = exInfo(ex, p);
    const lists = i.sides ? i.sideIdx.map((k) => ex.variants[k]) : [ex.steps];
    const perSet = lists.reduce((a, L) => a + i.N * (secOf(L) + 2) + 8, 0);
    return Math.round(i.sets * perSet + (i.sets - 1) * (ex.setRest || settings.rest) + 14);
  };
  const metaText = (ex, p) => {
    const i = exInfo(ex, p);
    return `${i.sets > 1 ? i.sets + ' serii × ' : ''}${i.N} repetări${i.sides ? (i.sideIdx.length > 1 ? ' pe fiecare parte' : ' pe o parte') : ''} · ${fmtMin(estSec(ex, p))}`;
  };
  const fmtMin = (s) => { const m = Math.round(s / 60); return m < 1 ? '< 1 min' : '≈ ' + m + ' min'; };

  const progTotal = (p) => p.exercises.reduce((a, e) => a + estSec(e, p), 0) + (p.exercises.length - 1) * settings.rest;
  const hasLegSides = (p) => p.exercises.some((e) => e.legSides);

  // indexul: grupe pliabile, câte un rând pe program
  function renderIndex() {
    const box = $('phases');
    const closed = store.get('grpClosed', {});
    box.innerHTML = '';
    const groups = [];
    PROGRAMS.forEach((p, pi) => {
      const g = p.group || 'Programe';
      let G = groups.find((x) => x.name === g);
      if (!G) { G = { name: g, items: [] }; groups.push(G); }
      G.items.push(pi);
    });
    groups.forEach((G) => {
      const det = document.createElement('details');
      det.className = 'grp';
      det.open = !closed[G.name];
      det.innerHTML = '<summary><span></span><span class="cnt"></span></summary><div class="plist"></div>';
      det.querySelector('summary span').textContent = G.name;
      det.querySelector('.cnt').textContent = G.items.length + (G.items.length === 1 ? ' program' : ' programe');
      det.addEventListener('toggle', () => { const c = store.get('grpClosed', {}); if (det.open) delete c[G.name]; else c[G.name] = 1; store.set('grpClosed', c); });
      const list = det.querySelector('.plist');
      G.items.forEach((pi) => {
        const p = PROGRAMS[pi];
        const n = store.get(todayKey(p), 0);
        const b = document.createElement('button');
        b.className = 'prow';
        b.innerHTML = '<div class="pt"><b></b><span></span></div><i class="chip" hidden></i><span class="chev">›</span>';
        b.querySelector('b').textContent = p.title;
        b.querySelector('.pt span').textContent = `${p.exercises.length} exerciții · ${fmtMin(progTotal(p))}`;
        if (n > 0) {
          const c = b.querySelector('.chip');
          c.hidden = false;
          c.className = 'chip' + (n >= p.defaults.perDay ? ' ok' : '');
          c.textContent = n >= p.defaults.perDay ? 'Azi ✓' : `Azi ${n}/${p.defaults.perDay}`;
        }
        b.addEventListener('click', () => go({ s: 'prog', pi }));
        list.appendChild(b);
      });
      box.appendChild(det);
    });
  }

  // pagina unui program: durată, opțiuni, pornire, sfaturi, lista exercițiilor
  function renderProg() {
    const pi = viewIdx, p = PROGRAMS[pi];
    const body = $('progBody');
    body.innerHTML = '';
    $('progScreen').querySelector('.sub-title').textContent = p.group || 'Program';
    const h = document.createElement('h1'); h.textContent = p.title; body.appendChild(h);
    if (p.subtitle) { const sp = document.createElement('p'); sp.className = 'mute'; sp.textContent = p.subtitle; body.appendChild(sp); }
    const card = document.createElement('section');
    card.className = 'card';
    card.innerHTML = '<p class="mute note1"></p><div class="opts"></div>' +
      '<p class="today">Azi: <b></b> din <span></span> sesiuni făcute</p>' +
      '<button class="btn primary big">▶ Începe tot programul</button>';
    card.querySelector('.note1').textContent = `${p.note} Durată totală: ${fmtMin(progTotal(p))}.`;
    const opts = card.querySelector('.opts');
    const addOpt = (label, values, cur, onch) => {
      const lab = document.createElement('label'); lab.className = 'opt'; lab.append(label);
      const sel = document.createElement('select');
      values.forEach(([v, t]) => { const o = document.createElement('option'); o.value = v; o.textContent = t; sel.appendChild(o); });
      sel.value = cur; sel.onchange = () => onch(sel.value);
      lab.appendChild(sel); opts.appendChild(lab);
    };
    if (p.repsRange) {
      const vals = [];
      for (let n = p.repsRange[0]; n <= p.repsRange[1]; n++) vals.push([String(n), String(n)]);
      addOpt('Repetări', vals, String(settings.repsBy[p.id] || p.defaults.reps),
        (v) => { settings.repsBy[p.id] = +v; saveSettings(); renderHome(); });
    }
    if (hasLegSides(p)) {
      addOpt('Genunchiul afectat', [['both', 'Ambii genunchi (pe rând)'], ['right', 'Doar piciorul drept'], ['left', 'Doar piciorul stâng']],
        settings.knee || 'both', (v) => { settings.knee = v; $('setKnee').value = v; saveSettings(); renderHome(); });
    }
    card.querySelector('.today b').textContent = store.get(todayKey(p), 0);
    card.querySelector('.today span').textContent = p.defaults.perDay;
    card.querySelector('.btn.primary').addEventListener('click', () => start(pi, 0, false));
    if (p.tips && p.tips.length) { // sfaturi și precauții (ex. din sursele web)
      const tp = document.createElement('details');
      tp.className = 'tips';
      tp.innerHTML = '<summary>Sfaturi și precauții</summary><ul></ul>';
      p.tips.forEach((t) => { const li = document.createElement('li'); li.textContent = t; tp.querySelector('ul').appendChild(li); });
      card.appendChild(tp);
    }
    body.appendChild(card);
    const h3 = document.createElement('h3'); h3.className = 'sec'; h3.textContent = `Exercițiile (${p.exercises.length})`; body.appendChild(h3);
    const ol = document.createElement('ol'); ol.className = 'exlist';
    p.exercises.forEach((ex, i) => {
      const li = document.createElement('li');
      li.innerHTML =
        `<div class="head"><div class="num">${i + 1}</div><div><h3></h3><div class="meta"></div></div></div>` +
        `<p></p><details><summary>Textul din fișă</summary><span></span></details>` +
        `<button class="btn small">▶ Doar acest exercițiu</button>`;
      li.querySelector('h3').textContent = ex.title;
      li.querySelector('.meta').textContent = metaText(ex, p);
      li.querySelector('p').textContent = ex.plain;
      li.querySelector('details span').textContent = ex.sheet;
      li.querySelector('button').addEventListener('click', () => start(pi, i, true));
      ol.appendChild(li);
    });
    body.appendChild(ol);
  }

  function renderHome() { renderIndex(); if (curScreen === 'progScreen') renderProg(); }

  /* ---------- navigare (butonul „înapoi” al telefonului merge între ecrane) ---------- */
  function route(st) {
    st = st || { s: 'home' };
    if (st.s === 'prog' || st.s === 'player') { viewIdx = Math.min(PROGRAMS.length - 1, Math.max(0, st.pi || 0)); renderProg(); show('progScreen'); }
    else if (st.s === 'settings') { buildRepSettings(); show('settingsScreen'); }
    else { renderIndex(); show('home'); }
  }
  function go(st) {
    if (curScreen === 'home') homeScroll = window.scrollY;
    history.pushState(st, '');
    route(st);
  }
  window.addEventListener('popstate', (e) => {
    if (inPlayer) { signal('stop'); return; } // „înapoi” în timpul exercițiilor = oprește (goHome arată pagina programului)
    route(e.state);
  });

  /* ---------- setări ---------- */
  // numărul de repetări, câte unul pentru fiecare program la care poate fi ales (același cu cel din pagina programului)
  function buildRepSettings() {
    const box = $('repSettings');
    box.innerHTML = '';
    PROGRAMS.forEach((p) => {
      if (!p.repsRange) return;
      const lab = document.createElement('label');
      lab.append(`Repetări – ${p.title}`);
      const sel = document.createElement('select');
      for (let n = p.repsRange[0]; n <= p.repsRange[1]; n++) { const o = document.createElement('option'); o.value = o.textContent = String(n); sel.appendChild(o); }
      sel.value = String(settings.repsBy[p.id] || p.defaults.reps);
      sel.onchange = () => { settings.repsBy[p.id] = +sel.value; saveSettings(); renderHome(); };
      lab.appendChild(sel);
      box.appendChild(lab);
    });
  }

  function initSettings() {
    buildRepSettings();
    $('setKnee').value = settings.knee || 'both';
    $('setKnee').onchange = (e) => { settings.knee = e.target.value; saveSettings(); renderHome(); };
    $('setRest').value = settings.rest;
    $('setVoiceOn').checked = settings.voiceOn;
    $('setRate').value = settings.rate;
    $('rateVal').textContent = Number(settings.rate).toFixed(2);
    $('setRest').onchange = (e) => {
      settings.rest = Math.min(60, Math.max(3, parseInt(e.target.value, 10) || 10));
      e.target.value = settings.rest; saveSettings(); renderHome();
    };
    $('setVoiceOn').onchange = (e) => { settings.voiceOn = e.target.checked; saveSettings(); applyVoice(); };
    $('setRate').oninput = (e) => {
      settings.rate = +e.target.value; $('rateVal').textContent = settings.rate.toFixed(2); saveSettings(); applyVoice();
    };
    $('setVoice').onchange = (e) => { settings.voiceURI = e.target.value; saveSettings(); applyVoice(); };
    $('testVoice').onclick = async () => {
      Voice.unlock(); applyVoice(); Voice.enabled = true; Voice.work([PROGRAMS[0].phrases.test]);
      Voice.last.error = '';
      const box = $('voiceDiag');
      box.hidden = false; box.textContent = 'Se redă…';
      const t = performance.now();
      await Voice.speak(PROGRAMS[0].phrases.test);
      const ms = Math.round(performance.now() - t);
      box.textContent = Voice.diag(ms) + (ms < 400 ? '\n⚠ Redarea a fost prea scurtă: probabil nu se aude nimic.' : '');
    };
  }
  function applyVoice() {
    Voice.enabled = settings.voiceOn && !qs.has('mute');
    Voice.rate = settings.rate;
    Voice.voiceURI = settings.voiceURI;
    $('btnVoice').textContent = Voice.enabled ? '🔊' : '🔇';
  }
  function fillVoices() {
    const sel = $('setVoice');
    const ro = Voice.voices.filter((v) => Voice.isRo(v));
    const list = ro.length ? ro : Voice.voices;
    sel.innerHTML = '';
    const auto = document.createElement('option');
    auto.value = ''; auto.textContent = ro.length ? 'Automat (română)' : 'Automat';
    sel.appendChild(auto);
    list.forEach((v) => {
      const o = document.createElement('option');
      o.value = v.voiceURI; o.textContent = `${v.name} (${v.lang})`;
      sel.appendChild(o);
    });
    sel.value = settings.voiceURI;
    const warn = $('voiceWarn');
    if (!Voice.hasRomanian()) {
      warn.hidden = false;
      warn.textContent = 'Nu am găsit o voce în limba română pe acest dispozitiv. Pe Samsung: Setări → Administrare generală → ' +
        'Conversie text în vorbire → motorul Google → Instalează datele vocale → Română. Apoi reîncarcă pagina.';
    } else warn.hidden = true;
  }

  /* ---------- wake lock (ecranul rămâne aprins) ---------- */
  let wl = null;
  async function wake() { try { if ('wakeLock' in navigator) wl = await navigator.wakeLock.request('screen'); } catch (e) { wl = null; } }
  function unwake() { try { if (wl) wl.release(); } catch (e) { /* ignorat */ } wl = null; }
  document.addEventListener('visibilitychange', () => {
    if (!inPlayer) return;
    if (document.visibilityState === 'visible') wake();
    else if (!Clock.paused) pause();
  });

  /* ---------- pauză ---------- */
  function pause() { pauseCount++; Clock.pause(); Voice.cancel(); setPauseBtn(true); }
  function resume() { Clock.resume(); setPauseBtn(false); }

  /* ---------- derularea exercițiilor ---------- */
  async function runStep(st) {
    await gate();
    setCue(st.label || st.cue);
    setTimer('', '');
    Figure.setHl(st.hl || []);
    const mv = Figure.tween(st.pose, st.move || 2, st.via);
    const sp = st.quiet ? Promise.resolve() : say(st.cue); // pașii „quiet" nu repetă indicația vocală
    await Promise.all([cancelable(mv), sp]);
    if (st.hold) {
      // „... ține zece secunde. Și! 1, 2, 3 ..." – un semnal scurt înainte de numărătoare
      await say(GO);
      const long = st.hold > 15; // ținerile lungi: se rostește doar din 5 în 5 secunde, cifrele apar pe ecran în fiecare secundă
      // st.cycle: în timpul numărătorii figura continuă mișcarea ciclic prin pozele din listă (ex. pedalatul de la „Bicicleta în aer")
      let cycling = !!st.cycle;
      if (st.cycle) (async () => { for (let i = 0; cycling; i++) await Figure.tween(st.cycle[i % st.cycle.length], st.cycleSec || 1.5); })().catch(() => {});
      try {
        for (let k = 1; k <= st.hold; k++) {
          await gate();
          setTimer(k, st.hold);
          if (!long) Voice.speak(W[k]);
          else if (k % 5 === 0 && NUM5[k]) Voice.speak(NUM5[k]);
          await sleep(1000);
        }
      } finally { cycling = false; }
      setTimer('', '');
    }
    if (st.pause) { // pauză cu numărătoare inversă pe ecran, fără voce (ex. „relaxează 30 de secunde")
      for (let k = st.pause; k >= 1; k--) {
        await gate();
        setTimer(k, 'sec');
        await sleep(1000);
      }
      setTimer('', '');
    }
  }

  /* Demonstrație în buclă (fără numărătoare, mișcări puțin mai rapide) cât timp vocea explică. */
  async function demoLoop(ex, stopped) {
    try {
      while (!stopped()) {
        for (const st of demoSteps(ex)) {
          if (stopped()) return;
          setCue(st.label || st.cue);
          Figure.setHl(st.hl || []);
          await Figure.tween(st.pose, Math.min(st.move || 2, 2.2), st.via);
          if (stopped()) return;
          if (st.cycle) for (const c of st.cycle.concat(st.cycle)) { if (stopped()) return; await Figure.tween(c, Math.min(st.cycleSec || 1.5, 1.2)); }
          await sleep(st.hold ? 1200 : 250);
        }
      }
    } catch (e) { /* oprit prin semnal */ }
  }

  /* Frazele pe care le rostește un exercițiu; doar clipurile lor sunt ținute decodate în memorie. */
  function exerciseTexts(ex, i, info) {
    const T = settings.rest;
    const t = [fmt(PH.exIntro, { i: W[i + 1], title: ex.title, intro: ex.intro }), PH.exDone, PH.repLast,
      fmt(PH.repFirst, { n: W[1], N: W[info.N] })];
    (ex.variants || [ex.steps]).forEach((L) => L.forEach((st) => { if (!st.quiet) t.push(st.cue); }));
    if (info.sides) info.sides.forEach((s) => t.push(s));
    if ((ex.variants || [ex.steps]).some((L) => L.some((st) => st.hold > 15))) Object.values(NUM5).forEach((w) => t.push(w));
    for (let n = 2; n < info.N; n++) t.push(fmt(PH.repN, { n: W[n] }));
    if (info.sets > 1) {
      for (let s = 1; s <= info.sets; s++) t.push(fmt(PH.setN, { n: W[s], N: W[info.sets] }));
      t.push(ex.setRest ? PH.setRestShort : fmt(PH.setRest, { T: W[T] || T }));
    }
    for (let k = 1; k <= 10; k++) t.push(W[k]);
    t.push(GO);
    const nxt = prog.exercises[i + 1];
    if (nxt) t.push(fmt(PH.rest, { T: W[T] || T, next: nxt.title }));
    return t;
  }

  async function runSetRest(ex) {
    const T = ex.setRest || settings.rest;
    Figure.setHl([]);
    setCue('Pauză între serii');
    $('repLabel').textContent = ' ';
    Voice.speak(ex.setRest ? PH.setRestShort : fmt(PH.setRest, { T: W[T] || T }));
    for (let k = T; k >= 1; k--) {
      await gate();
      setTimer(k, 'sec');
      await sleep(1000);
    }
    setTimer('', '');
  }

  async function runExercise(i) {
    const ex = prog.exercises[i];
    const info = exInfo(ex, prog);
    const { N, sets, sides } = info;
    const sideIdx = info.sideIdx;
    Voice.work(exerciseTexts(ex, i, info));
    exStart = Clock.now();
    showExercise(ex, i);
    setTimer('', '');
    setRep(0, N);
    setBar(0);
    setCue('Pregătește-te');

    // Pregătire: cât timp vocea explică exercițiul, figura îl demonstrează în buclă.
    const skip = new Promise((r) => { introSkip = r; });
    $('btnGo').hidden = false;
    let aborted = false;
    let demoStop = false;
    $('repLabel').textContent = 'Demonstrație';
    demoLoop(ex, () => aborted || demoStop);
    const intro = (async () => {
      await say(fmt(PH.exIntro, { i: W[i + 1], title: ex.title, intro: ex.intro }));
      if (aborted) return;
      demoStop = true;
      setCue('Pregătește-te');
      $('repLabel').textContent = ' ';
      Figure.setHl([]);
      await Figure.tween(ex.start, 1.2);
      if (aborted) return;
      await sleep(2500);
    })();
    try { await Promise.race([cancelable(intro), skip]); } finally { aborted = true; introSkip = null; $('btnGo').hidden = true; }
    Figure.set(ex.start);
    Figure.setHl([]);
    setCue('Pregătește-te');
    await gate();

    let total = 0;
    for (let s = 1; s <= sets; s++) for (const k of sideIdx) for (let r = 1; r <= N; r++) total += stepsFor(ex, info, k, r).length;
    let done = 0;
    for (let s = 1; s <= sets; s++) {
      if (sets > 1) {
        setCue(`Seria ${s} din ${sets}`);
        await say(fmt(PH.setN, { n: W[s], N: W[sets] }));
      }
      for (const k of sideIdx) {
        if (sides) {
          setCue(sideName(sides[k]));
          await say(sides[k]);
        }
        for (let r = 1; r <= N; r++) {
          $('repLabel').textContent = (sets > 1 ? `Seria ${s}/${sets} · ` : '') + (sides ? sideName(sides[k]) + ' · ' : '') + `Repetarea ${r} din ${N}`;
          await say(N > 1 && r === N ? PH.repLast : r === 1 ? fmt(PH.repFirst, { n: W[r], N: W[N] }) : fmt(PH.repN, { n: W[r] }));
          for (const st of stepsFor(ex, info, k, r)) {
            await runStep(st);
            setBar(++done / total);
          }
        }
      }
      if (s < sets) await runSetRest(ex);
    }
    Figure.setHl([]);
    setCue('Bravo! Exercițiu terminat');
    await say(PH.exDone);
    await sleep(600);
  }

  async function runRest(nextIdx) {
    const next = prog.exercises[nextIdx];
    const T = settings.rest;
    useMirror(next);
    Figure.set(next.start);
    $('exCount').textContent = `Urmează: exercițiul ${nextIdx + 1} din ${prog.exercises.length}`;
    $('exTitle').textContent = next.title;
    $('plain').textContent = next.plain;
    setCue('Pauză');
    setRep(0, 0);
    Voice.speak(fmt(PH.rest, { T: W[T] || T, next: next.title }));
    for (let k = T; k >= 1; k--) {
      await gate();
      setTimer(k, 'sec');
      await sleep(1000);
    }
    setTimer('', '');
  }

  async function start(progIdx, from, only) {
    setProg(progIdx);
    viewIdx = progIdx;
    history.pushState({ s: 'player', pi: progIdx }, '');
    Voice.unlock();
    applyVoice();
    run = { sig: null };
    Clock.t = 0; Clock.last = performance.now(); Clock.paused = false;
    setPauseBtn(false);
    show('player');
    wake();
    const N = prog.exercises.length;
    let i = from;
    while (i < N) {
      try {
        await runExercise(i);
        if (only) break;
        if (i < N - 1) await runRest(i + 1);
        i++;
      } catch (sig) {
        if (!(sig instanceof Sig)) throw sig;
        run.sig = null;
        Clock.resume(); setPauseBtn(false);
        if (sig.type === 'stop') { goHome(); return; }
        if (sig.type === 'next') { if (only && i >= N - 1) { goHome(); return; } i++; }
        else if (sig.type === 'prev') { if (Clock.now() - exStart < 5000) i = Math.max(0, i - 1); }
      }
    }
    // terminat
    const key = todayKey(prog);
    store.set(key, store.get(key, 0) + 1);
    unwake();
    show('done');
    $('doneTitle').textContent = only ? 'Exercițiu terminat' : 'Ai terminat: ' + prog.title;
    $('doneText').textContent = `Sesiuni făcute azi: ${store.get(key, 0)} din ${prog.defaults.perDay}.`;
    if (!only) { applyVoice(); Voice.speak(PH.phaseDone); }
  }

  function goHome() {
    Voice.cancel();
    unwake();
    renderProg();
    show('progScreen');
    if (history.state && history.state.s === 'player') history.back();
  }

  /* ---------- evenimente ---------- */
  $('btnStop').addEventListener('click', () => signal('stop'));
  $('btnNext').addEventListener('click', () => signal('next'));
  $('btnPrev').addEventListener('click', () => signal('prev'));
  $('btnGo').addEventListener('click', () => { Voice.cancel(); if (introSkip) introSkip(); });
  $('btnPause').addEventListener('click', () => { if (Clock.paused) resume(); else pause(); });
  $('btnVoice').addEventListener('click', () => {
    settings.voiceOn = !settings.voiceOn; saveSettings(); applyVoice(); $('setVoiceOn').checked = settings.voiceOn;
    if (!Voice.enabled) Voice.cancel();
  });
  $('btnHome').addEventListener('click', goHome);
  $('btnSettings').addEventListener('click', () => go({ s: 'settings' }));
  // reîncărcare completă: scoate service worker-ul și memoria cache a codului (clipurile audio rămân), apoi încarcă din nou de pe server
  $('btnReload').addEventListener('click', async () => {
    $('btnReload').disabled = true;
    try { const regs = await navigator.serviceWorker.getRegistrations(); await Promise.all(regs.map((r) => r.unregister())); } catch (e) { /* ignorat */ }
    try {
      for (const k of await caches.keys()) {
        if (k === 'asistent-audio') continue;
        await caches.delete(k);
      }
    } catch (e) { /* ignorat */ }
    // memoria cache a browserului (GitHub Pages cere păstrarea fișierelor ~10 minute): reîncarcă toate fișierele aplicației direct de pe server
    try {
      const urls = new Set([location.pathname, 'manifest.webmanifest', 'audio/manifest.js']);
      document.querySelectorAll('script[src], link[rel="stylesheet"][href]').forEach((e) => urls.add(e.getAttribute('src') || e.getAttribute('href')));
      await Promise.all([...urls].map((u) => fetch(u, { cache: 'reload' }).catch(() => null)));
    } catch (e) { /* ignorat */ }
    const u = new URL(location.href);
    u.searchParams.set('r', String(Date.now()));
    location.replace(u.toString());
  });
  if (qs.has('r')) { const u = new URL(location.href); u.searchParams.delete('r'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); }
  document.querySelectorAll('.icon.back').forEach((b) => b.addEventListener('click', () => history.back()));

  /* ---------- ecran complet ---------- */
  const fsEl = document.documentElement;
  const fsSupported = !!(fsEl.requestFullscreen || fsEl.webkitRequestFullscreen);
  const inFullscreen = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  function syncFull() {
    const on = inFullscreen();
    $('icoExpand').hidden = on;
    $('icoCompress').hidden = !on;
    $('btnFull').setAttribute('aria-label', on ? 'Ieși din ecran complet' : 'Ecran complet');
    $('btnFull').title = on ? 'Ieși din ecran complet' : 'Ecran complet';
  }
  if (fsSupported) {
    $('btnFull').hidden = false;
    $('btnFull').addEventListener('click', () => {
      try {
        if (inFullscreen()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        else (fsEl.requestFullscreen || fsEl.webkitRequestFullscreen).call(fsEl);
      } catch (e) { /* ignorat */ }
    });
    document.addEventListener('fullscreenchange', syncFull);
    document.addEventListener('webkitfullscreenchange', syncFull);
    syncFull();
  }

  /* ---------- pornire ---------- */
  Figure.init($('fig'), () => Clock.now());
  (function frame() { Figure.update(); if (Figure2) Figure2.update(); requestAnimationFrame(frame); })();
  Voice.onVoices = fillVoices;
  Voice.init();
  fillVoices();
  initSettings();
  applyVoice();
  history.replaceState(history.state || { s: 'home' }, '');
  route(history.state);
  // legătură directă (pentru verificări): ?prog=<id>[&ex=<număr>] deschide programul sau pornește doar acel exercițiu
  if (qs.has('prog')) {
    const pi = PROGRAMS.findIndex((p) => p.id === qs.get('prog'));
    if (pi >= 0) {
      history.replaceState({ s: 'prog', pi }, '');
      route({ s: 'prog', pi });
      const en = parseInt(qs.get('ex'), 10);
      if (en >= 1 && en <= PROGRAMS[pi].exercises.length) start(pi, en - 1, true);
    }
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* ignorat */ });
  }
  if (navigator.onLine) setTimeout(() => Voice.warmCache(), 1500);
  window.__app = { start, settings, Clock, Figure };
})();
