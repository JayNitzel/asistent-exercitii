/* Manechin animat desenat în SVG.
 * Familii de vedere:
 *  - lateral (supine*, seated*, standing*, quad): x spre dreapta, y în sus (0 = podeaua); membrele sunt
 *    rezolvate cu IK pe două segmente. În vederile cu capul la stânga (culcat, patru labe) membrul „apropiat"
 *    este cel stâng; în vederile cu fața spre dreapta, cel apropiat este cel drept.
 *  - top / topHook: persoană culcată pe spate văzută de sus (capul jos, picioarele sus pe ecran);
 *  - topSeat: persoană așezată văzută de sus (privește în sus pe ecran);
 *  - back: persoană văzută din spate (în picioare sau așezată).
 *  În vederile de sus și din spate, stânga persoanei este și stânga ecranului.
 * Pozele sunt interpolate între ele; la schimbarea familiei de vedere poza se schimbă direct. */
(function (global) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const FLOOR = 260; // y svg al podelei
  const L = { thigh: 100, shin: 100, torso: 130, neck: 31, uarm: 70, farm: 64, head: 19, foot: 22 };
  const HIP = [320, 17], SH = [190, 17];
  const rh = (dx, dy) => [HIP[0] + dx, HIP[1] + dy];
  const rs = (dx, dy) => [SH[0] + dx, SH[1] + dy];
  const legS = (t, s) => ({ t, s });
  const leg = (t) => legS(t, 1);
  const arm = (t, s) => ({ t, s });

  const VIEWS = {
    supine: '35 138 540 132',
    supineTall: '35 40 540 230',
    seated: '235 -42 300 312',
    seatedTall: '235 -140 300 410',
    seatedWide: '110 -42 420 312',
    standing: '225 -140 270 410',
    standingTall: '210 -240 300 510',
    standing2: '150 -140 345 410',
    quad: '25 70 515 200',
    quadTall: '25 0 515 270',
    top: '150 -190 300 465',
    topHook: '150 -125 300 400',
    topSeat: '215 15 170 205',
    back: '90 -145 420 415',
    backSeat: '190 -48 220 318'
  };
  const family = (v) => (v.indexOf('topSeat') === 0 ? 'topSeat' : v.indexOf('top') === 0 ? 'top' : v.indexOf('back') === 0 ? 'back' : 'side');

  /* ---------- poze laterale ---------- */
  const SIDE_BASE = {
    pillow: 0, wall: 0, wallGlow: 0, footRot: 90, neckAng: 0, headDx: 0, stick: 0, faceSign: 1,
    glow: 0, chair: 0, chairBack: 0
  };
  const mkSide = (defs) => (o) => Object.assign({}, SIDE_BASE, defs, o);

  const supine = mkSide({
    view: 'supine', hip: HIP, torso: 180, arch: 6,
    legL: leg(rh(201, -6)), legR: leg(rh(200, -2)),
    armL: arm(rs(135, -8), 1), armR: arm(rs(134, -3), 1)
  });
  const seated = mkSide({
    view: 'seated', hip: [300, 112], torso: 90, arch: 0, chair: 1,
    legL: leg([402, 9]), legR: leg([396, 9]),
    armL: arm([304, 108], 1), armR: arm([298, 108], 1)
  });
  const standing = mkSide({
    view: 'standing', hip: [300, 209], torso: 90, arch: 0,
    legL: leg([303, 9]), legR: leg([297, 9]),
    armL: arm([302, 205], 1), armR: arm([298, 205], 1)
  });
  // patru labe, cu fața spre stânga (capul la stânga, ca la poza culcat)
  const quad = mkSide({
    view: 'quad', hip: [300, 109], torso: 170, arch: 0, faceSign: -1, footRot: 0,
    legL: legS([400, 9], -1), legR: legS([394, 9], -1),
    armL: arm([170, 6], 1), armR: arm([182, 6], 1)
  });

  /* ---------- poze de sus (culcat) ---------- */
  const topP = (o) => Object.assign({
    view: 'top', kL: [278, 315], aL: [278, 415], kR: [322, 315], aR: [322, 415]
  }, o);

  /* ---------- poze de sus (așezat) ---------- */
  const C = [300, 125];
  const tsPose = (tw, hd, hands) => {
    const r = (tw * Math.PI) / 180;
    const H = [C[0] + 58 * Math.sin(r), C[1] + 58 * Math.cos(r)];
    const front = hands === 'front';
    return {
      view: 'topSeat', tw, hd,
      aL: front ? [H[0] - 5 * Math.cos(r), H[1] + 5 * Math.sin(r)] : [282, 172],
      aR: front ? [H[0] + 5 * Math.cos(r), H[1] - 5 * Math.sin(r)] : [318, 172]
    };
  };

  /* ---------- poze din spate ---------- */
  const bk =(o) => Object.assign({
    view: 'back', seat: 0, hy: 209, tilt: 0, stick: 0,
    aL: [262, 196], aR: [338, 196], sL: -1, sR: 1
  }, o);
  const bkSeat = (o) => bk(Object.assign({
    view: 'backSeat', seat: 1, hy: 112, aL: [258, 112], aR: [342, 112]
  }, o));

  const kneeA = rh(30, 43), kneeB = rh(44, 60);
  const hookLegs = { legL: leg(rh(100, -6)), legR: leg(rh(106, -4)) };
  const neckArms = { armL: arm(rs(-62, 12), -1), armR: arm(rs(-56, 9), -1) };
  const overheadArms = { armL: arm(rs(-135, -8), -1), armR: arm(rs(-134, -3), -1) };
  const chairHands = { armL: arm([378, 228], -1), armR: arm([374, 230], -1) };

  const padBase = (dx) => ({ pillow: 1, legL: leg(rh(dx, -6)), legR: leg(rh(dx + 6, -4)), arch: 8 });
  const padFlat = (dx) => Object.assign(padBase(dx), { arch: 0, glow: 1 });
  const padLift = (dx) => Object.assign(padBase(dx), {
    arch: 0, hip: [320, 62], torso: 199, legL: leg([320 + dx, 11]), legR: leg([326 + dx, 13])
  });
  const wallP = (hipY, ax) => standing({
    wall: 1, wallGlow: 1, hip: [282, hipY], legL: leg([ax + 6, 9]), legR: leg([ax, 9]),
    armL: arm([290, hipY + 4], 1), armR: arm([286, hipY + 4], 1)
  });
  const bike = (a, b) => supine({ view: 'supineTall', arch: 0, legL: leg(a), legR: leg(b) });
  const crunch = (ay) => supine(Object.assign({ view: 'supineTall' }, hookLegs, {
    torso: 150, arch: -16, armL: arm([338, ay], 1), armR: arm([346, ay + 8], 1)
  }));
  const bdLeg = [501, 118];

  const POSES = {
    /* ===== Faza 1 ===== */
    flat: supine({}),
    bendL: supine({ legL: leg(rh(92, -6)) }),
    bendR: supine({ legR: leg(rh(92, -6)) }),
    kneeL: supine({ legL: leg(kneeA), armL: arm([262, 88], 1) }),
    kneeR: supine({ legR: leg(kneeA), armR: arm([262, 88], 1) }),
    kneeBoth: supine({ legL: leg(kneeA), legR: leg(kneeB), armL: arm([262, 88], 1), armR: arm([270, 96], 1) }),
    hook: supine(Object.assign({}, hookLegs, neckArms)),
    hookKneeL: supine(Object.assign({}, hookLegs, neckArms, { legL: leg(kneeA) })),
    hookKneeR: supine(Object.assign({}, hookLegs, neckArms, { legR: leg(kneeA) })),
    tiltStart: supine(Object.assign({}, hookLegs, overheadArms, { arch: 14 })),
    tiltFlat: supine(Object.assign({}, hookLegs, overheadArms, { arch: 0, glow: 1 })),
    seatedUp: seated({}),
    seatedBent: seated({ torso: -15, armL: arm([498, 6], 1), armR: arm([484, 6], 1) }),

    /* ===== Faza 2 ===== */
    flatTall: supine({ view: 'supineTall' }),
    legRaiseL: supine({ view: 'supineTall', legL: leg(rh(86, 181)) }),
    legRaiseR: supine({ view: 'supineTall', legR: leg(rh(86, 181)) }),
    stand: standing({}),
    chairStand: standing(Object.assign({ chairBack: 1 }, chairHands)),
    chairSquat: standing(Object.assign({ chairBack: 1, hip: [255, 125], torso: 72 }, chairHands)),
    bendFwd: standing({ hip: [285, 209], torso: -35, armL: arm([398, 8], -1), armR: arm([388, 10], -1) }),
    topHook: topP({ view: 'topHook', kL: [265, 262], aL: [267, 315], kR: [335, 262], aR: [333, 315] }),
    topRollL: topP({ view: 'topHook', kL: [212, 240], aL: [267, 315], kR: [250, 255], aR: [333, 315] }),
    topRollR: topP({ view: 'topHook', kL: [350, 255], aL: [267, 315], kR: [388, 240], aR: [333, 315] }),
    topFlat: topP({}),
    topFig4L: topP({ kL: [268, 295], aL: [318, 313] }),
    topFig4LDrop: topP({ kL: [215, 285], aL: [318, 313] }),
    topFig4R: topP({ kR: [332, 295], aR: [282, 313] }),
    topFig4RDrop: topP({ kR: [385, 285], aR: [282, 313] }),

    /* ===== Faza 3 ===== */
    pad1: supine(padBase(100)), pad1Flat: supine(padFlat(100)), pad1Lift: supine(padLift(100)),
    pad2: supine(padBase(140)), pad2Flat: supine(padFlat(140)), pad2Lift: supine(padLift(140)),
    pad3: supine(padBase(175)), pad3Flat: supine(padFlat(175)), pad3Lift: supine(padLift(175)),
    wallA: wallP(190, 330), wallB: wallP(199, 304), wallC: wallP(207, 286),
    bikeA: bike(rh(81, 115), rh(164, 115)),
    bikeB: bike(rh(164, 115), rh(81, 115)),
    crunchStart: supine(Object.assign({ view: 'supineTall' }, hookLegs)),
    crunchUp: crunch(100),
    crunchUpL: crunch(76),
    crunchUpR: crunch(122),
    quad: quad({}),
    child: quad({
      hip: [386, 58], torso: 188, legL: legS([400, 9], -1), legR: legS([394, 9], -1),
      armL: arm([122, 6], 1), armR: arm([132, 6], 1)
    }),
    childT: quad({
      view: 'quadTall', hip: [386, 58], torso: 188, legL: legS([400, 9], -1), legR: legS([394, 9], -1),
      armL: arm([122, 6], 1), armR: arm([132, 6], 1)
    }),
    kneelSit: quad({
      view: 'quadTall', hip: [386, 58], torso: 90, legL: legS([400, 9], -1), legR: legS([394, 9], -1),
      armL: arm([252, 190], 1), armR: arm([248, 194], 1)
    }),
    bdArmL: quad({ armL: arm([38, 134], 1) }),
    bdArmR: quad({ armR: arm([38, 138], 1) }),
    bdLArmRLeg: quad({ armL: arm([38, 134], 1), legR: legS(bdLeg, -1) }),
    bdRArmLLeg: quad({ armR: arm([38, 138], 1), legL: legS(bdLeg, -1) }),
    bdLegL: quad({ legL: legS(bdLeg, -1) }),
    bdLegR: quad({ legR: legS(bdLeg, -1) }),
    kcL: quad({ legL: legS([300, 40], -1) }),
    kcR: quad({ legR: legS([300, 40], -1) }),
    cat: quad({ torso: 172, arch: 28, neckAng: 35 }),
    cow: quad({ torso: 166, arch: -20, neckAng: -25 }),
    hookFlat: supine(hookLegs),
    hookPullL: supine(Object.assign({}, hookLegs, { legL: leg(kneeA), armL: arm([262, 88], 1) })),
    hookPullR: supine(Object.assign({}, hookLegs, { legR: leg(kneeA), armR: arm([262, 88], 1) })),
    hookPullBoth: supine(Object.assign({}, hookLegs, {
      legL: leg(kneeA), legR: leg(kneeB), armL: arm([262, 88], 1), armR: arm([270, 96], 1)
    })),

    /* ===== Program cervico-dorsal ===== */
    neckFlex: seated({ neckAng: -55 }),
    neckExt: seated({ neckAng: 30 }),
    bsUp: bkSeat({}),
    bsTiltL: bkSeat({ tilt: -24 }),
    bsTiltR: bkSeat({ tilt: 24 }),
    tsFront: Object.assign(tsPose(0, 0, 'knees')),
    tsHeadL: tsPose(0, -38, 'knees'),
    tsHeadR: tsPose(0, 38, 'knees'),
    tsTwistL: tsPose(-62, -34, 'front'),
    tsTwistR: tsPose(62, 34, 'front'),
    tsStart: tsPose(0, 0, 'front'),
    pressFore: seated({ armL: arm([322, 284], -1), armR: arm([318, 288], -1) }),
    pressNape: seated({ armL: arm([281, 279], -1), armR: arm([284, 283], -1) }),
    bsLatL: bkSeat({ aL: [277, 272], sL: 1 }),
    bsLatR: bkSeat({ aR: [323, 272], sR: -1 }),
    tuckFwd: seated({ headDx: 24, neckAng: -6, armL: arm([344, 262], -1) }),
    tuckBack: seated({ headDx: -8, neckAng: 4, armL: arm([314, 262], -1) }),
    seatedUpT: seated({ view: 'seatedTall' }),
    seatedArmsUp: seated({ view: 'seatedTall', armL: arm([306, 376], 1), armR: arm([298, 376], 1) }),
    seatedAnkles: seated({ view: 'seatedTall', torso: -8, armL: arm([404, 16], -1), armR: arm([398, 14], -1) }),
    armsFwd: seated({ view: 'seatedWide', armL: arm([440, 242], 1), armR: arm([436, 246], 1) }),
    armsBack: seated({ view: 'seatedWide', armL: arm([166, 236], 1), armR: arm([162, 240], 1) }),
    hookT: supine(Object.assign({ view: 'supineTall' }, hookLegs, neckArms)),
    hookCurl: supine(Object.assign({ view: 'supineTall' }, hookLegs, {
      torso: 158, arch: -12, armL: arm([160, 86], -1), armR: arm([165, 90], -1)
    })),

    /* ===== Exerciții cu bastonul ===== */
    stickDown: standing({ view: 'standingTall', stick: 1, armL: arm([336, 214], 1), armR: arm([332, 214], 1) }),
    stickUp: standing({ view: 'standingTall', stick: 1, armL: arm([306, 480], 1), armR: arm([302, 480], 1) }),
    stkLow: bk({ stick: 1, aL: [210, 215], aR: [390, 215] }),
    stkR: bk({ stick: 1, aL: [314, 248], aR: [470, 338] }),
    stkL: bk({ stick: 1, aL: [130, 338], aR: [286, 248] }),
    stickBackLow: standing({ view: 'standing2', stick: 1, armL: arm([276, 212], 1), armR: arm([272, 212], 1) }),
    stickBackUp: standing({ view: 'standing2', stick: 1, armL: arm([190, 262], 1), armR: arm([186, 266], 1) }),
    stickBackRaise: standing({ view: 'standing2', stick: 1, armL: arm([272, 318], -1), armR: arm([268, 322], -1) }),
    stickFwd: standing({ stick: 1, armL: arm([436, 338], 1), armR: arm([432, 342], 1) }),
    stickPull: standing({ stick: 1, armL: arm([324, 300], -1), armR: arm([320, 304], -1) })
  };

  function ik(root, target, l1, l2, s) {
    const dx = target[0] - root[0], dy = target[1] - root[1];
    const d = Math.hypot(dx, dy) || 1e-6;
    const ux = dx / d, uy = dy / d;
    const dd = Math.min(Math.max(d, Math.abs(l1 - l2) + 0.05), l1 + l2 - 0.05);
    const a = (l1 * l1 - l2 * l2 + dd * dd) / (2 * dd);
    const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    return {
      mid: [root[0] + ux * a - s * uy * h, root[1] + uy * a + s * ux * h],
      end: [root[0] + ux * dd, root[1] + uy * dd]
    };
  }

  function lerpPose(a, b, k) {
    if (typeof a === 'number') return a + (b - a) * k;
    if (Array.isArray(a)) return a.map((v, i) => lerpPose(v, b[i], k));
    if (a && typeof a === 'object') {
      const r = {};
      for (const key in a) r[key] = lerpPose(a[key], b[key], k);
      return r;
    }
    return k < 0.5 ? a : b;
  }
  const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);

  const mk = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const Y = (y) => (FLOOR - y).toFixed(1);
  const X = (x) => x.toFixed(1);
  function setLine(el, p, q) {
    el.setAttribute('x1', X(p[0])); el.setAttribute('y1', Y(p[1]));
    el.setAttribute('x2', X(q[0])); el.setAttribute('y2', Y(q[1]));
  }
  const AMBER = '#ffb020';

  const Figure = {
    poses: POSES,
    init(svg, now) {
      this.svg = svg;
      this.now = now || (() => performance.now());
      this.anim = null;
      this.hl = new Set();
      svg.innerHTML = '';
      const g = (cls, parent) => mk('g', { class: cls }, parent || svg);

      const bg = (this.bg = g('bg'));
      mk('rect', { x: -200, y: FLOOR, width: 1400, height: 40, fill: '#1c2a3a' }, bg);
      mk('line', { x1: -200, y1: FLOOR, x2: 1200, y2: FLOOR, stroke: '#32465c', 'stroke-width': 3 }, bg);

      const side = (this.side = g('side'));
      const gs = (cls) => g(cls, side);
      const cc = { stroke: '#4a5f74', 'stroke-linecap': 'round' };

      // perete (aplecare cu spatele la perete)
      const wall = (this.wall = gs('wall'));
      mk('line', { x1: 258, y1: Y(0), x2: 258, y2: Y(440), stroke: '#34475b', 'stroke-width': 16 }, wall);
      this.wallGlow = mk('line', { x1: 268, x2: 268, stroke: AMBER, 'stroke-width': 4, 'stroke-linecap': 'round' }, side);

      // scaun cu persoana pe el (poza așezat)
      const chair = (this.chair = gs('chair'));
      mk('line', Object.assign({ x1: 258, y1: Y(100), x2: 258, y2: Y(215), 'stroke-width': 9 }, cc), chair); // spătar
      mk('line', Object.assign({ x1: 262, y1: Y(95), x2: 262, y2: Y(0), 'stroke-width': 8 }, cc), chair);
      mk('line', Object.assign({ x1: 340, y1: Y(95), x2: 340, y2: Y(0), 'stroke-width': 8 }, cc), chair);
      mk('line', Object.assign({ x1: 254, y1: Y(96), x2: 350, y2: Y(96), 'stroke-width': 12 }, cc), chair);

      // scaun în fața persoanei, cu spătarul de care se ține (genuflexiuni)
      const cb = (this.chairBack = gs('chairBack'));
      mk('line', Object.assign({ x1: 382, y1: Y(94), x2: 382, y2: Y(228), 'stroke-width': 9 }, cc), cb);
      mk('line', Object.assign({ x1: 382, y1: Y(98), x2: 472, y2: Y(98), 'stroke-width': 12 }, cc), cb);
      mk('line', Object.assign({ x1: 388, y1: Y(92), x2: 388, y2: Y(0), 'stroke-width': 8 }, cc), cb);
      mk('line', Object.assign({ x1: 464, y1: Y(92), x2: 464, y2: Y(0), 'stroke-width': 8 }, cc), cb);

      // pernă sub cap
      this.pillow = mk('rect', { width: 64, height: 14, rx: 7, fill: '#44586d' }, side);

      const limb = (parent, widths) => ({
        segs: widths.map((w) => mk('line', { 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent))
      });
      const armR = (this.armR = limb(gs('armR'), [13, 11]));
      this.legR = limb(gs('legR'), [24, 18, 14]);
      this.torso = mk('path', { fill: 'none', 'stroke-width': 32, 'stroke-linecap': 'round' }, gs('torso'));
      this.glowLine = mk('line', { stroke: AMBER, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0 }, side);
      this.legL = limb(gs('legL'), [24, 18, 14]);
      const headG = gs('head');
      this.neckLine = mk('line', { 'stroke-width': 14, 'stroke-linecap': 'round' }, headG);
      this.head = mk('circle', { r: L.head }, headG);
      this.nose = mk('circle', { r: 4.5 }, headG);
      const armL = (this.armL = limb(gs('armL'), [13, 11]));
      this.hands = {
        L: mk('circle', { r: 7.5 }, armL.segs[0].parentNode),
        R: mk('circle', { r: 6.5 }, armR.segs[0].parentNode)
      };
      this.stickDot = mk('circle', { r: 6, fill: '#c58b4e', stroke: '#6b4423', 'stroke-width': 1.5 }, side);

      this.buildTop(svg);
      this.buildTopSeat(svg);
      this.buildBack(svg);
      this.set('flat');
    },

    /* Vederea de sus, culcat: capul jos, picioarele sus. */
    buildTop(svg) {
      const t = (this.topG = mk('g', { class: 'top' }, svg));
      mk('rect', { x: 195, y: -190, width: 210, height: 460, rx: 26, fill: '#16263a', stroke: '#26394d', 'stroke-width': 2 }, t);
      const lab = (x, anchor, txt) => {
        const e = mk('text', { x, y: Y(213), 'text-anchor': anchor, fill: '#7d8fa1', 'font-size': 12,
          'font-family': 'system-ui, sans-serif', 'font-weight': 600 }, t);
        e.textContent = txt;
      };
      lab(158, 'start', 'STÂNGA');
      lab(442, 'end', 'DREAPTA');
      const line = (w, parent) => mk('line', { 'stroke-width': w, 'stroke-linecap': 'round' }, parent || t);
      this.tp = {
        head: mk('circle', { r: 24, cx: 300, cy: Y(40) }, t),
        torso: line(58), shoulders: line(26), pelvis: line(30),
        armL: line(14), armR: line(14)
      };
      const topLeg = () => {
        const gg = mk('g', {}, t);
        return { g: gg, thigh: line(30, gg), shin: line(22, gg), foot: line(16, gg), knee: mk('circle', { r: 14 }, gg) };
      };
      this.tLegR = topLeg();
      this.tLegL = topLeg();
      this.topFront = 'L';
    },

    /* Vederea de sus, așezat pe scaun (privește în sus pe ecran). */
    buildTopSeat(svg) {
      const t = (this.tsG = mk('g', { class: 'topSeat' }, svg));
      mk('rect', { x: 238, y: Y(190), width: 124, height: 130, rx: 16, fill: '#16263a', stroke: '#26394d', 'stroke-width': 2 }, t);
      const lab = (x, anchor, txt) => {
        const e = mk('text', { x, y: Y(230), 'text-anchor': anchor, fill: '#7d8fa1', 'font-size': 10,
          'font-family': 'system-ui, sans-serif', 'font-weight': 600 }, t);
        e.textContent = txt;
      };
      lab(219, 'start', 'STÂNGA');
      lab(381, 'end', 'DREAPTA');
      const line = (w) => mk('line', { 'stroke-width': w, 'stroke-linecap': 'round' }, t);
      this.ts = {
        thL: line(30), thR: line(30),
        footL: mk('ellipse', { rx: 12, ry: 8, fill: '#8ea0b2' }, t), footR: mk('ellipse', { rx: 12, ry: 8, fill: '#8ea0b2' }, t),
        pelvis: mk('ellipse', { rx: 36, ry: 24, fill: '#8ea0b2' }, t),
        shoulders: line(36),
        armL: [line(14), line(12)], armR: [line(14), line(12)],
        handL: mk('circle', { r: 7 }, t), handR: mk('circle', { r: 7 }, t),
        head: mk('circle', { r: 22 }, t),
        nose: mk('circle', { r: 5 }, t)
      };
    },

    /* Vederea din spate (în picioare sau așezat). */
    buildBack(svg) {
      const b = (this.backG = mk('g', { class: 'back' }, svg));
      const fl = (this.bkFloor = mk('g', {}, b));
      mk('rect', { x: -200, y: FLOOR, width: 1400, height: 40, fill: '#1c2a3a' }, fl);
      mk('line', { x1: -200, y1: FLOOR, x2: 1200, y2: FLOOR, stroke: '#32465c', 'stroke-width': 3 }, fl);
      const seat = (this.bkSeat = mk('g', {}, b));
      const cc = { stroke: '#4a5f74', 'stroke-linecap': 'round' };
      mk('line', Object.assign({ x1: 236, y1: Y(98), x2: 364, y2: Y(98), 'stroke-width': 14 }, cc), seat);
      mk('line', Object.assign({ x1: 246, y1: Y(92), x2: 246, y2: Y(0), 'stroke-width': 8 }, cc), seat);
      mk('line', Object.assign({ x1: 354, y1: Y(92), x2: 354, y2: Y(0), 'stroke-width': 8 }, cc), seat);
      const line = (w) => mk('line', { 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, b);
      this.bk = {
        legL: line(24), legR: line(24),
        footL: mk('circle', { r: 11 }, b), footR: mk('circle', { r: 11 }, b),
        torso: mk('path', { 'stroke-width': 14, 'stroke-linejoin': 'round' }, b),
        neck: line(18),
        head: mk('circle', { r: L.head }, b),
        armL: [line(13), line(11)], armR: [line(13), line(11)],
        handL: mk('circle', { r: 7 }, b), handR: mk('circle', { r: 7 }, b),
        stick: mk('line', { 'stroke-width': 7, 'stroke-linecap': 'round', stroke: '#c58b4e' }, b)
      };
    },

    viewFor(name) { return POSES[name].view; },
    set(name) {
      this.anim = null;
      this.cur = lerpPose(POSES[name], POSES[name], 0);
      this.svg.setAttribute('viewBox', VIEWS[POSES[name].view]);
      this.draw();
    },
    setHl(list) { this.hl = new Set(list || []); this.draw(); },
    tween(name, sec) {
      return new Promise((res) => {
        if (this.anim) this.anim.res();
        const to = POSES[name];
        if (to.view !== this.cur.view) this.svg.setAttribute('viewBox', VIEWS[to.view]);
        // alt tip de vedere: poza se schimbă direct (nu se pot interpola), dar pasul își păstrează durata
        if (family(to.view) !== family(this.cur.view)) { this.cur = lerpPose(to, to, 0); this.draw(); }
        if (!sec) { this.cur = lerpPose(to, to, 0); this.draw(); return res(); }
        this.anim = { from: this.cur, to, t0: this.now(), dur: sec * 1000, res };
      });
    },
    update() {
      const a = this.anim;
      if (!a) return;
      const k = (this.now() - a.t0) / a.dur;
      if (k >= 1) { this.cur = lerpPose(a.to, a.to, 0); this.anim = null; this.draw(); a.res(); return; }
      this.cur = lerpPose(a.from, a.to, ease(Math.max(0, k)));
      this.draw();
    },

    draw() {
      const p = this.cur;
      const fam = family(p.view);
      this.side.style.display = fam === 'side' ? '' : 'none';
      this.bg.style.display = fam === 'side' ? '' : 'none';
      this.topG.style.display = fam === 'top' ? '' : 'none';
      this.tsG.style.display = fam === 'topSeat' ? '' : 'none';
      this.backG.style.display = fam === 'back' ? '' : 'none';
      if (fam === 'top') return this.drawTop(p);
      if (fam === 'topSeat') return this.drawTopSeat(p);
      if (fam === 'back') return this.drawBack(p);
      return this.drawSide(p);
    },

    drawTop(p) {
      const hl = this.hl, tp = this.tp;
      const body = '#aebdca';
      setLine(tp.torso, [300, 80], [300, 205]);
      setLine(tp.shoulders, [254, 98], [346, 98]);
      setLine(tp.pelvis, [276, 215], [324, 215]);
      setLine(tp.armL, [250, 98], [240, 190]);
      setLine(tp.armR, [350, 98], [360, 190]);
      [tp.torso, tp.shoulders, tp.pelvis].forEach((e) => e.setAttribute('stroke', body));
      [tp.armL, tp.armR].forEach((e) => e.setAttribute('stroke', '#c3cfda'));
      tp.head.setAttribute('fill', '#dbe5ee');

      const drawLeg = (obj, hipPt, k, a, active) => {
        const c = active ? AMBER : '#dbe5ee';
        setLine(obj.thigh, hipPt, k);
        setLine(obj.shin, k, a);
        setLine(obj.foot, a, [a[0], a[1] + 24]);
        obj.knee.setAttribute('cx', X(k[0])); obj.knee.setAttribute('cy', Y(k[1]));
        [obj.thigh, obj.shin, obj.foot].forEach((e) => e.setAttribute('stroke', c));
        obj.knee.setAttribute('fill', c);
      };
      drawLeg(this.tLegL, [278, 215], p.kL, p.aL, hl.has('legL'));
      drawLeg(this.tLegR, [322, 215], p.kR, p.aR, hl.has('legR'));
      // piciorul care lucrează se desenează deasupra celuilalt
      const front = hl.has('legR') && !hl.has('legL') ? 'R' : 'L';
      if (this.topFront !== front) {
        this.topG.appendChild(front === 'R' ? this.tLegR.g : this.tLegL.g);
        this.topFront = front;
      }
    },

    drawTopSeat(p) {
      const hl = this.hl, t = this.ts;
      const r = (p.tw * Math.PI) / 180;
      const sL = [C[0] - 45 * Math.cos(r), C[1] + 45 * Math.sin(r)];
      const sR = [C[0] + 45 * Math.cos(r), C[1] - 45 * Math.sin(r)];
      setLine(t.thL, [284, 118], [280, 205]);
      setLine(t.thR, [316, 118], [320, 205]);
      [t.thL, t.thR].forEach((e) => e.setAttribute('stroke', '#6d7f92'));
      t.footL.setAttribute('cx', '280'); t.footL.setAttribute('cy', Y(215));
      t.footR.setAttribute('cx', '320'); t.footR.setAttribute('cy', Y(215));
      t.pelvis.setAttribute('cx', '300'); t.pelvis.setAttribute('cy', Y(C[1] - 5));
      setLine(t.shoulders, sL, sR);
      const body = hl.has('back') ? AMBER : '#aebdca';
      t.shoulders.setAttribute('stroke', body);
      t.pelvis.setAttribute('fill', hl.has('back') ? '#c98a1e' : '#8ea0b2');
      const arm = (segs, hand, root, tgt, s, active) => {
        const q = ik(root, tgt, 50, 45, s); // brațe mai scurte în vederea de sus (scurtare în perspectivă)
        setLine(segs[0], root, q.mid);
        setLine(segs[1], q.mid, q.end);
        const c = active ? AMBER : '#dbe5ee';
        segs.forEach((e) => e.setAttribute('stroke', c));
        hand.setAttribute('cx', X(q.end[0])); hand.setAttribute('cy', Y(q.end[1])); hand.setAttribute('fill', c);
      };
      arm(t.armL, t.handL, sL, p.aL, 1, hl.has('armL'));
      arm(t.armR, t.handR, sR, p.aR, -1, hl.has('armR'));
      t.head.setAttribute('cx', X(C[0])); t.head.setAttribute('cy', Y(C[1] + 4));
      t.head.setAttribute('fill', '#dbe5ee');
      t.head.setAttribute('stroke', hl.has('head') ? AMBER : 'none');
      t.head.setAttribute('stroke-width', '4');
      const a = ((p.tw + p.hd) * Math.PI) / 180;
      t.nose.setAttribute('cx', X(C[0] + 25 * Math.sin(a))); t.nose.setAttribute('cy', Y(C[1] + 4 + 25 * Math.cos(a)));
      t.nose.setAttribute('fill', '#dbe5ee');
    },

    drawBack(p) {
      const hl = this.hl, b = this.bk;
      const hy = p.hy, sy = hy + 130;
      const shL = [255, sy], shR = [345, sy];
      const seated = p.seat > 0.5;
      this.bkSeat.style.display = seated ? '' : 'none';
      [b.legL, b.legR, b.footL, b.footR].forEach((e) => { e.style.display = seated ? 'none' : ''; });
      if (!seated) {
        setLine(b.legL, [278, hy], [272, 9]);
        setLine(b.legR, [322, hy], [328, 9]);
        b.footL.setAttribute('cx', '270'); b.footL.setAttribute('cy', Y(8));
        b.footR.setAttribute('cx', '330'); b.footR.setAttribute('cy', Y(8));
        [b.legL, b.legR].forEach((e) => e.setAttribute('stroke', '#dbe5ee'));
        [b.footL, b.footR].forEach((e) => e.setAttribute('fill', '#dbe5ee'));
      }
      const tcol = hl.has('back') ? AMBER : '#aebdca';
      b.torso.setAttribute('d', `M278,${Y(hy)} L255,${Y(sy)} L345,${Y(sy)} L322,${Y(hy)} Z`);
      b.torso.setAttribute('fill', tcol); b.torso.setAttribute('stroke', tcol);

      const tr = (p.tilt * Math.PI) / 180;
      const hc = [300 + 31 * Math.sin(tr), sy + 31 * Math.cos(tr)];
      setLine(b.neck, [300, sy], hc);
      b.neck.setAttribute('stroke', hl.has('head') ? AMBER : '#aebdca');
      b.head.setAttribute('cx', X(hc[0])); b.head.setAttribute('cy', Y(hc[1]));
      b.head.setAttribute('fill', '#cfd9e2');
      b.head.setAttribute('stroke', hl.has('head') ? AMBER : 'none');
      b.head.setAttribute('stroke-width', '4');

      const arm = (segs, hand, root, tgt, s, active) => {
        const q = ik(root, tgt, L.uarm, L.farm, s);
        setLine(segs[0], root, q.mid);
        setLine(segs[1], q.mid, q.end);
        const c = active ? AMBER : '#dbe5ee';
        segs.forEach((e) => e.setAttribute('stroke', c));
        hand.setAttribute('cx', X(q.end[0])); hand.setAttribute('cy', Y(q.end[1])); hand.setAttribute('fill', c);
        return q.end;
      };
      const eL = arm(b.armL, b.handL, shL, p.aL, p.sL, hl.has('armL'));
      const eR = arm(b.armR, b.handR, shR, p.aR, p.sR, hl.has('armR'));
      if (p.stick > 0.5) {
        const vx = eR[0] - eL[0], vy = eR[1] - eL[1], vl = Math.hypot(vx, vy) || 1;
        setLine(b.stick, [eL[0] - (vx / vl) * 28, eL[1] - (vy / vl) * 28], [eR[0] + (vx / vl) * 28, eR[1] + (vy / vl) * 28]);
        b.stick.style.display = '';
      } else b.stick.style.display = 'none';
    },

    drawSide(p) {
      const hl = this.hl;
      const th = (p.torso * Math.PI) / 180;
      const dir = [Math.cos(th), Math.sin(th)];
      const nrm = [dir[1], -dir[0]]; // normala spre „în sus" pentru culcat (spre față)
      const hip = p.hip;
      const sh = [hip[0] + L.torso * dir[0], hip[1] + L.torso * dir[1]];
      const thH = th + (p.neckAng * Math.PI) / 180; // direcția capului față de gât
      const headDir = [Math.cos(thH), Math.sin(thH)];
      const headC = [sh[0] + L.neck * headDir[0] + p.headDx, sh[1] + L.neck * headDir[1]];

      const vis = (el, v) => { el.setAttribute('opacity', v.toFixed(2)); el.style.display = v < 0.02 ? 'none' : ''; };
      vis(this.chair, p.chair);
      vis(this.chairBack, p.chairBack);
      vis(this.wall, p.wall);

      // trunchi
      const mid = [(hip[0] + sh[0]) / 2 + nrm[0] * 2 * p.arch, (hip[1] + sh[1]) / 2 + nrm[1] * 2 * p.arch];
      this.torso.setAttribute('d', `M${X(hip[0])},${Y(hip[1])} Q${X(mid[0])},${Y(mid[1])} ${X(sh[0])},${Y(sh[1])}`);
      this.torso.setAttribute('stroke', hl.has('back') ? AMBER : '#aebdca');

      // lumbar lipit de podea / de perete
      setLine(this.glowLine, [hip[0] - 62, 1.5], [hip[0] - 18, 1.5]);
      this.glowLine.setAttribute('opacity', p.glow.toFixed(2));
      this.wallGlow.setAttribute('y1', Y(hip[1] + 8)); this.wallGlow.setAttribute('y2', Y(hip[1] + 70));
      this.wallGlow.setAttribute('opacity', p.wallGlow.toFixed(2));

      // pernă
      this.pillow.setAttribute('x', X(headC[0] - 34)); this.pillow.setAttribute('y', Y(14));
      vis(this.pillow, p.pillow);

      // gât + cap
      const hc = hl.has('head') ? AMBER : '#dbe5ee';
      setLine(this.neckLine, sh, headC);
      this.neckLine.setAttribute('stroke', hl.has('head') ? AMBER : '#aebdca');
      this.head.setAttribute('cx', X(headC[0]));
      this.head.setAttribute('cy', Y(headC[1] + (p.view.indexOf('supine') === 0 ? 2 : 0)));
      this.head.setAttribute('fill', '#dbe5ee');
      this.head.setAttribute('stroke', hl.has('head') ? AMBER : 'none');
      this.head.setAttribute('stroke-width', '4');
      const hn = [Math.sin(thH) * p.faceSign, -Math.cos(thH) * p.faceSign];
      this.nose.setAttribute('cx', X(headC[0] + hn[0] * (L.head + 1))); this.nose.setAttribute('cy', Y(headC[1] + hn[1] * (L.head + 1)));
      this.nose.setAttribute('fill', hc === AMBER ? '#dbe5ee' : '#dbe5ee');

      const col = (side, active) => (active ? AMBER : side === 'near' ? '#dbe5ee' : '#6c7d8f');
      const fr = (p.footRot * Math.PI) / 180;

      const drawLeg = (obj, spec, side, active) => {
        const r = ik(hip, spec.t, L.thigh, L.shin, spec.s);
        const sx = r.end[0] - r.mid[0], sy = r.end[1] - r.mid[1], sl = Math.hypot(sx, sy) || 1;
        const ux = sx / sl, uy = sy / sl;
        const fx = ux * Math.cos(fr) - uy * Math.sin(fr), fy = ux * Math.sin(fr) + uy * Math.cos(fr);
        const toe = [r.end[0] + fx * L.foot, r.end[1] + fy * L.foot];
        setLine(obj.segs[0], hip, r.mid);
        setLine(obj.segs[1], r.mid, r.end);
        setLine(obj.segs[2], r.end, toe);
        const c = col(side, active);
        obj.segs.forEach((s) => s.setAttribute('stroke', c));
      };
      const drawArm = (obj, spec, side, active, hand) => {
        const r = ik(sh, spec.t, L.uarm, L.farm, spec.s);
        setLine(obj.segs[0], sh, r.mid);
        setLine(obj.segs[1], r.mid, r.end);
        const c = col(side, active);
        obj.segs.forEach((s) => s.setAttribute('stroke', c));
        hand.setAttribute('cx', X(r.end[0])); hand.setAttribute('cy', Y(r.end[1]));
        hand.setAttribute('fill', c);
        return r.end;
      };
      drawLeg(this.legR, p.legR, 'far', hl.has('legR'));
      drawLeg(this.legL, p.legL, 'near', hl.has('legL'));
      drawArm(this.armR, p.armR, 'far', hl.has('armR'), this.hands.R);
      const eL = drawArm(this.armL, p.armL, 'near', hl.has('armL'), this.hands.L);
      // bastonul, văzut din lateral, apare ca o secțiune circulară în mâini
      if (p.stick > 0.5) {
        this.stickDot.setAttribute('cx', X(eL[0])); this.stickDot.setAttribute('cy', Y(eL[1]));
        this.stickDot.style.display = '';
      } else this.stickDot.style.display = 'none';
    }
  };

  global.Figure = Figure;
})(window);
