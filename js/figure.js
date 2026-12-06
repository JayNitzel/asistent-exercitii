/* Manechin animat desenat în SVG.
 * Familii de vedere:
 *  - lateral (supine*, prone, seated*, standing*, quad*, lunge, floorSit): x spre dreapta, y în sus
 *    (0 = podeaua); membrele sunt rezolvate cu IK pe două segmente. Partea persoanei vizibilă din lateral
 *    („apropiată", desenată în față): culcat pe spate, capul la stânga: DREAPTA (de aceea flipLR: „legL"/„armL"
 *    din date se desenează în planul îndepărtat); culcat pe burtă și patru labe, capul la stânga: STÂNGA;
 *    așezat, în picioare, fandare, fața spre dreapta: DREAPTA (legL/armL din cod = membrele drepte).
 *  - top / topHook: persoană culcată pe spate văzută de sus (capul jos, picioarele sus pe ecran);
 *  - topSeat: persoană așezată văzută de sus (privește în sus pe ecran);
 *  - back*: persoană văzută din spate (în picioare sau așezată), cu înclinare laterală (lean);
 *  - lieView: persoană întinsă pe o parte, văzută de sus (rotații de trunchi).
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
  // k = poziția genunchiului/cotului dată direct (scurtare în perspectivă), în loc de IK
  const legS = (t, s, k) => ({ t, s, k: k || null });
  const leg = (t) => legS(t, 1);
  const arm = (t, s, k) => ({ t, s, k: k || null });
  // laba cu direcția dată (grade față de orizontală), cu pondere w: la fandare călcâiul din spate se ridică, vârful rămâne pe podea
  const legTo = (t, ang, w) => Object.assign(leg(t), { toeW: w === undefined ? 1 : w, toeAng: ang });
  const armRaw = (t, s) => ({ t, s, k: null, raw: true }); // partea cotului păstrată ca în poză (nu se normalizează anatomic)
  const rad = (d) => (d * Math.PI) / 180;

  const VIEWS = {
    supine: '35 138 540 132',
    supineTall: '35 40 540 230',
    seated: '235 -42 300 312',
    seatedTall: '235 -140 300 410',
    seatedWide: '110 -42 420 312',
    seatedWideTall: '110 -140 420 410',
    standing: '225 -140 270 410',
    standingTall: '210 -240 300 510',
    standing2: '150 -140 345 410',
    lunge: '120 -170 400 440',
    quad: '25 70 515 200',
    quadTall: '25 -15 515 285',
    floorSit: '170 30 360 240',
    top: '150 -190 300 465',
    topHook: '150 -125 300 400',
    topSeat: '215 15 170 205',
    topSeatWide: '120 15 360 205',
    lieView: '130 -20 340 300',
    back: '90 -145 420 415',
    backSeat: '190 -48 220 318',
    backSeatWide: '100 -48 400 318',
    backSeatTall: '120 -150 360 420',
    backTall: '90 -270 420 540',
    backUpper: '110 -175 380 320',
    frontSeat: '190 -48 220 318',
    frontSeatWide: '120 -100 360 370',
    lyTop: '60 20 480 200'
  };
  const family = (v) => {
    if (v.indexOf('topSeat') === 0) return 'topSeat';
    if (v.indexOf('top') === 0) return 'top';
    if (v.indexOf('back') === 0) return 'back';
    if (v.indexOf('front') === 0) return 'front';
    if (v === 'lyTop') return 'lyTop';
    if (v === 'lieView') return 'lie';
    return 'side';
  };

  /* ---------- poze laterale ---------- */
  const SIDE_BASE = {
    pillow: 0, roll: 0, wall: 0, wallGlow: 0, footRot: 90, neckAng: 0, headDx: 0, stick: 0, faceSign: 1,
    flipLR: 0, fwd: 1, wallF: 0, step: 0, band: 0, kglow: 0, glow: 0, chair: 0, chairBack: 0, rEase: 0, ghost: 0, mirror: 0
  };
  const mkSide = (defs) => (o) => Object.assign({}, SIDE_BASE, defs, o);

  const supine = mkSide({
    view: 'supine', flipLR: 1, fwd: -1, hip: HIP, torso: 180, arch: 6,
    legL: leg(rh(201, -6)), legR: leg(rh(200, -2)),
    armL: arm(rs(135, -8), 1), armR: arm(rs(134, -3), 1)
  });
  // culcat cu fața în jos, capul la stânga
  const prone = mkSide({
    view: 'supineTall', fwd: -1, hip: HIP, torso: 180, arch: 0, faceSign: -1, footRot: 0, ghost: 1,
    legL: leg(rh(201, -6)), legR: leg(rh(200, -2)),
    armL: arm(rs(-135, -8), -1), armR: arm(rs(-134, -3), -1)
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
    view: 'quad', fwd: -1, hip: [300, 109], torso: 170, arch: 0, faceSign: -1, footRot: 0,
    legL: legS([400, 9], -1), legR: legS([394, 9], -1),
    armL: arm([170, 6], 1), armR: arm([182, 6], 1)
  });
  // așezat pe podea, cu genunchii îndoiți, fața spre dreapta
  const floorSit = mkSide({
    view: 'floorSit', hip: [300, 17], torso: 90, arch: 0,
    legL: leg([402, 11]), legR: leg([396, 9]),
    armL: arm([434, 147], 1), armR: arm([430, 151], 1)
  });
  const lungeBase = (o) => standing(Object.assign({
    view: 'lunge', hip: [375, 140], legL: legTo([300, 30], -75), legR: leg([470, 9]),
    armL: arm([379, 140], 1), armR: arm([375, 140], 1)
  }, o));

  /* ---------- poze de sus (culcat pe spate) ---------- */
  const topP = (o) => Object.assign({
    view: 'top', ao: 0, kL: [278, 315], aL: [278, 415], kR: [322, 315], aR: [322, 415]
  }, o);

  /* ---------- poze de sus (așezat) ---------- */
  const C = [300, 125];
  const tsPose = (tw, hd, hands) => {
    const r = rad(tw);
    const H = [C[0] + 58 * Math.sin(r), C[1] + 58 * Math.cos(r)];
    const front = hands === 'front';
    return {
      view: 'topSeat', tw, hd,
      aL: front ? [H[0] - 5 * Math.cos(r), H[1] + 5 * Math.sin(r)] : [282, 172],
      aR: front ? [H[0] + 5 * Math.cos(r), H[1] - 5 * Math.sin(r)] : [318, 172]
    };
  };
  const tsHands = (tw, hd, aL, aR) => Object.assign(tsPose(tw, hd, 'knees'), { aL, aR });

  /* ---------- poze din spate ---------- */
  const bk = (o) => Object.assign({
    view: 'back', seat: 0, hy: 209, tilt: 0, lean: 0, stick: 0,
    aL: [262, 196], aR: [338, 196], sL: -1, sR: 1
  }, o);
  const bkSeat = (o) => bk(Object.assign({
    view: 'backSeat', seat: 1, hy: 112, aL: [258, 112], aR: [342, 112]
  }, o));
  // punct în cadrul trunchiului (x lateral, y în sus față de șold), pentru o înclinare dată
  const bkT = (hy, leanDeg) => {
    const c = Math.cos(rad(leanDeg)), s = Math.sin(rad(leanDeg));
    return (x, y) => [300 + x * c + y * s, hy - x * s + y * c];
  };
  const bkLean = (leanDeg, fn, view) => {
    const T = bkT(112, leanDeg);
    return bkSeat(Object.assign({ view: view || 'backSeatWide', lean: leanDeg }, fn(T)));
  };

  /* ---------- întins pe o parte, văzut de sus ---------- */
  const lieP = (m, open) => ({ view: 'lieView', m, open });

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

  // părți ale capului/gâtului pentru pozițiile așezat cu mâinile la ceafă
  const nape = (torso) => {
    const t = rad(torso);
    const sh = [300 + 130 * Math.cos(t), 112 + 130 * Math.sin(t)];
    const hc = [sh[0] + 31 * Math.cos(t), sh[1] + 31 * Math.sin(t)];
    return [hc[0] - 17 * Math.sin(t), hc[1] + 17 * Math.cos(t)];
  };  // mână la ceafă cu cotul dat explicit (IK cu partea s): la mișcare cotul se mută liniar, fără salt de parte
  const napeK = (torso, s, d) => {
    const t = rad(torso), n = nape(torso), tt = [n[0] + (d || 0), n[1] + (d || 0)];
    const sh = [300 + 130 * Math.cos(t), 112 + 130 * Math.sin(t)];
    const r = ik(sh, tt, L.uarm, L.farm, s);
    return { t: r.end, s, k: r.mid };
  };

  const shoulderPt = (hip, torso, len) => [hip[0] + len * Math.cos(rad(torso)), hip[1] + len * Math.sin(rad(torso))];
  const chin = (neckAng, extra) => {
    const t = rad(90 + neckAng);
    const hc = [300 + 31 * Math.cos(t), 242 + 31 * Math.sin(t)];
    return [hc[0] + 17 * Math.sin(t) + (extra ? extra[0] : 0), hc[1] - 17 * Math.cos(t) + (extra ? extra[1] : 0)];
  };
  const SHQ = [172, 132]; // umărul în poziția de patru labe
  const quadArmAt = (a) => [SHQ[0] + 134 * Math.cos(rad(a)), SHQ[1] + 134 * Math.sin(rad(a))];
  const SHS = [300, 242]; // umărul în poziția așezat
  const seatedArmAt = (a, d) => [SHS[0] + 134 * Math.cos(rad(a)) + (d || 0), SHS[1] + 134 * Math.sin(rad(a)) + (d || 0)];

  // brațul drept (umăr [345,242]) în etapele urcării spre cap: t = mâna, k = cotul; brațul stâng = oglindit față de x = 300
  const RA = {
    v1: { t: [342.6, 234], k: [374.6, 178.6] },
    v2: { t: [365.5, 263], k: [410.8, 218] },
    v3: { t: [350.7, 288], k: [410.8, 266] }
  };
  const mirA = (a) => ({ t: [600 - a.t[0], a.t[1]], k: [600 - a.k[0], a.k[1]] });
  const bsLatMid = (r, l) => bkSeat({ aR: r.t, kR: r.k, aL: l.t, kL: l.k, polar: 1 });

  const TK_REST = { armL: arm([304, 108], -1, [302, 172]), armR: arm([298, 108], -1, [299, 172]) };
  const TK_LIFT = [arm([366, 176], -1, [302, 172]), arm([340, 225], -1, [304, 172]), arm([338.5, 255.5], -1, [349.5, 192.5])];

  // urcarea brațului drept deasupra capului, vedere din spate: pe lângă corp (cotul în afară), apoi brațul se întinde în sus
  const RU = [
    { t: [348, 237], k: [385, 185] },
    { t: [376, 291], k: [414, 240] },
    { t: [352, 374], k: [360, 310] }
  ];
  const bkMir = (a) => ({ t: [600 - a.t[0], a.t[1]], k: [600 - a.k[0], a.k[1]] });
  const bkWaistL = ik([255, 242], [270, 150], L.uarm, L.farm, -1); // brațul stâng la talie
  const bkUpR = (r) => bkSeat({ view: 'backSeatTall', aR: r.t, kR: r.k, aL: bkWaistL.end, kL: bkWaistL.mid, polar: 1 });
  const bkUpL = (r) => { const m = bkMir(r); return bkSeat({ view: 'backSeatTall', aL: m.t, kL: m.k, aR: 600 - bkWaistL.end[0] === 0 ? [0, 0] : [600 - bkWaistL.end[0], bkWaistL.end[1]], kR: [600 - bkWaistL.mid[0], bkWaistL.mid[1]], polar: 1 }); };

  // etapă din arcul brațului la „stretching pentru marele dorsal": phi = unghiul brațului față de verticala în jos, lean = înclinarea; dir = +1 dreapta / -1 stânga
  const bsStrArc = (phi, lean, dir) => {
    const f = rad(phi), Sx = 45, Sy = 130;
    return bkLean(lean, (T) => {
      const H = T(dir * (Sx + 134 * Math.sin(f)), Sy - 134 * Math.cos(f)), E = T(dir * (Sx + 70 * Math.sin(f)), Sy - 70 * Math.cos(f));
      return dir > 0 ? { aR: H, kR: E, aL: T(-60, 70), sL: -1, polar: 1 } : { aL: H, kL: E, aR: T(60, 70), sR: 1, polar: 1 };
    }, 'backSeatTall');
  };

  // picior cu genunchiul calculat prin IK (din șoldul pozei „așezat pe podea”) și dat explicit, ca să se poată amesteca liniar cu alte poze cu genunchi dat
  const legK = (t) => { const r = ik([300, 17], t, L.thigh, L.shin, 1); return legS(r.end, 1, r.mid); };

  // bastonul în lateral (vedere din spate, în picioare): brațul care urcă rămâne ÎNTINS, iar mâna lui descrie un arc de cerc în jurul umărului;
  // brațul de jos e „pompa": cotul stă fix lângă corp (pivot), iar antebrațul se rotește în jurul lui și împinge bastonul în sus.
  // Lungimea bastonului dintre mâini rămâne constantă. theta = unghiul brațului care urcă față de verticala în sus (+ spre exterior).
  const STK_SR = [345, 339], STK_EL = [255, 269], STK_D = 201, STK_E0 = [225, 276]; // cot de jos: pivot sub umăr (braț vertical), antebrațul se îndoaie cel mult 90°
  const stkStage = (theta, right, idx) => {
    const t = rad(theta), H = [STK_SR[0] + 134 * Math.sin(t), STK_SR[1] + 134 * Math.cos(t)];
    const ER = [STK_SR[0] + (H[0] - STK_SR[0]) * 70 / 134, STK_SR[1] + (H[1] - STK_SR[1]) * 70 / 134];
    // cotul de jos: pornește de pe linia brațului întins și ajunge, în primele etape, la pivotul de lângă corp, unde rămâne
    const f = Math.min(1, idx / 3), EL = [STK_E0[0] + (STK_EL[0] - STK_E0[0]) * f, STK_E0[1] + (STK_EL[1] - STK_E0[1]) * f];
    let P;
    if (idx === 0) P = [198, 217.5]; // brațul întins în jos; mâna de pe capătul bastonului
    else {
      const dx = H[0] - EL[0], dy = H[1] - EL[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
      const a = (64 * 64 - STK_D * STK_D + d * d) / (2 * d), h = Math.sqrt(Math.max(0, 64 * 64 - a * a));
      const c = [EL[0] + a * ux, EL[1] + a * uy];
      const p1 = [c[0] + h * uy, c[1] - h * ux], p2 = [c[0] - h * uy, c[1] + h * ux];
      P = p1[1] < p2[1] ? p1 : p2;
      if (P[1] > EL[1]) P = [EL[0] + 64, EL[1]]; // antebrațul nu urcă niciodată peste orizontală (flexie cel mult 90°)
    }
    const mir = (q) => [600 - q[0], q[1]];
    return right
      ? bk({ view: 'backTall', stick: 1, polar: 1, aR: H, kR: ER, aL: P, kL: EL })
      : bk({ view: 'backTall', stick: 1, polar: 1, aL: mir(H), kL: mir(ER), aR: mir(P), kR: mir(EL) });
  };
  const STK_TH = [156.3, 135, 112, 90, 68, 45, 22, 0, -11.1];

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
    // brațele jos, cu cotul explicit sub umăr: antebrațul urcă (ca la flexia cotului), nu se pliază spre spate
    seatedRest: seated({ armL: arm([304, 108], -1, [302, 172]), armR: arm([298, 108], -1, [299, 172]) }),
    seatedBent: seated({ torso: 0, neckAng: -65, armL: arm([492, 8], 1), armR: arm([478, 8], 1) }),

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
    // șezut pe călcâie, brațele înainte (Faza 3 ex. 5): genunchii rămân pe loc (punct fix) pe toată durata; se mișcă doar șoldul, trunchiul și brațele
    quadK: quad({ legL: legS([400, 9], -1, [300, 12.5]), legR: legS([394, 9], -1, [297, 12.5]) }),
    childK: quad({
      hip: [386, 58], torso: 188, legL: legS([400, 9], -1, [300, 12.5]), legR: legS([394, 9], -1, [297, 12.5]),
      armL: arm([122, 6], 1), armR: arm([132, 6], 1)
    }),
    child: quad({
      hip: [386, 58], torso: 188, legL: legS([400, 9], -1), legR: legS([394, 9], -1),
      armL: arm([122, 6], 1), armR: arm([132, 6], 1)
    }),
    childT: quad({
      view: 'quadTall', hip: [386, 58], torso: 188, legL: legS([400, 9], -1), legR: legS([394, 9], -1),
      armL: arm([122, 6], 1), armR: arm([132, 6], 1)
    }),
    kneelSit: quad({
      view: 'quadTall', hip: [386, 58], torso: 90,
      legL: legS([400, 9], -1), legR: legS([394, 9], -1),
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
    tsFront: tsPose(0, 0, 'knees'),
    tsHeadL: tsPose(0, -38, 'knees'),
    tsHeadR: tsPose(0, 38, 'knees'),
    tsTwistL: tsPose(-62, -34, 'front'),
    tsTwistR: tsPose(62, 34, 'front'),
    tsStart: tsPose(0, 0, 'front'),
    pressFore: seated({ armL: arm([322, 284], -1), armR: arm([318, 288], -1) }),
    pressLift1: seated({ armL: arm([366, 176], -1, [302, 172]), armR: arm([362, 180], -1, [299, 172]) }),
    pressLift2: seated({ armL: arm([340, 225], -1, [304, 172]), armR: arm([335, 227], -1, [301, 172]) }),
    pressLift3: seated({ armL: arm([338.5, 255.5], -1, [349.5, 192.5]), armR: arm([334, 258], -1, [345, 195]) }),
    pressNape: seated({ armL: arm([281, 279], -1), armR: arm([284, 283], -1) }),
    bsLatL: bkSeat({ aL: [277, 272], sL: 1, polar: 1 }),
    bsLatR: bkSeat({ aR: [323, 272], sR: -1, polar: 1 }),
    // urcarea mâinii spre lateralul capului (vedere din spate): cotul rămâne în afară, antebrațul urcă; celălalt braț coboară invers
    bsLatV1: bsLatMid(RA.v1, mirA(RA.v3)),
    bsLatV2: bsLatMid(RA.v2, mirA(RA.v2)),
    bsLatV3: bsLatMid(RA.v3, mirA(RA.v1)),
    // bărbia trasă înapoi: mâna urcă la bărbie cu cotul sub umăr (antebrațul urcă), capul se mișcă odată cu ea
    tuckFwd: seated({ headDx: 24, neckAng: -6, armL: TK_REST.armL, armR: TK_REST.armR }),
    tuckBack: seated({ headDx: -8, neckAng: 4, armL: arm([314, 262], -1), armR: TK_REST.armR }),
    tuckLift1: seated({ headDx: 16, neckAng: -3.5, armL: TK_LIFT[0], armR: TK_REST.armR }),
    tuckLift2: seated({ headDx: 8, neckAng: -1, armL: TK_LIFT[1], armR: TK_REST.armR }),
    tuckLift3: seated({ headDx: 0, neckAng: 1.5, armL: TK_LIFT[2], armR: TK_REST.armR }),
    tuckRel1: seated({ headDx: -6, neckAng: 3, armL: TK_LIFT[2], armR: TK_REST.armR }),
    tuckRel2: seated({ headDx: -4, neckAng: 2, armL: TK_LIFT[1], armR: TK_REST.armR }),
    tuckRel3: seated({ headDx: -2, neckAng: 1, armL: TK_LIFT[0], armR: TK_REST.armR }),
    // brațele jos, cotul pe partea de flexie (înainte): la ridicarea trunchiului antebrațul nu se îndoaie înapoi
    seatedUpT: seated({ view: 'seatedTall', armL: arm([304, 108], -1), armR: arm([298, 108], -1) }),
    seatedArmsUp: seated({ view: 'seatedTall', armL: arm([306, 376], 1), armR: arm([298, 376], 1) }),
    seatedAnkles: seated({ view: 'seatedTall', torso: -8, rEase: 3.5, armL: arm([404, 16], -1), armR: arm([398, 14], -1) }),
    armsFwd: seated({ view: 'seatedWide', armL: arm([440, 242], 1), armR: arm([436, 246], 1) }),
    armsBack: seated({ view: 'seatedWide', armL: arm([166, 236], 1), armR: arm([162, 240], 1) }),
    hookT: supine(Object.assign({ view: 'supineTall' }, hookLegs, neckArms)),
    hookCurl: supine(Object.assign({ view: 'supineTall' }, hookLegs, {
      torso: 158, arch: -12, armL: arm([160, 86], -1), armR: arm([165, 90], -1)
    })),

    /* ===== Exerciții cu bastonul ===== */
    stickDown: standing({ view: 'standingTall', stick: 1, armL: arm([336, 214], -1), armR: arm([332, 214], -1) }),
    stickUp: standing({ view: 'standingTall', stick: 1, armL: arm([306, 480], -1), armR: arm([302, 480], -1) }),
    stkLow: bk({ stick: 1, aL: [210, 215], aR: [390, 215] }),
    stkLowT: stkStage(STK_TH[0], true, 0),
    stkRT: stkStage(STK_TH[8], true, 8), stkRT1: stkStage(STK_TH[1], true, 1), stkRT2: stkStage(STK_TH[2], true, 2), stkRT3: stkStage(STK_TH[3], true, 3), stkRT4: stkStage(STK_TH[4], true, 4), stkRT5: stkStage(STK_TH[5], true, 5), stkRT6: stkStage(STK_TH[6], true, 6), stkRT7: stkStage(STK_TH[7], true, 7),
    stkLT: stkStage(STK_TH[8], false, 8), stkLT1: stkStage(STK_TH[1], false, 1), stkLT2: stkStage(STK_TH[2], false, 2), stkLT3: stkStage(STK_TH[3], false, 3), stkLT4: stkStage(STK_TH[4], false, 4), stkLT5: stkStage(STK_TH[5], false, 5), stkLT6: stkStage(STK_TH[6], false, 6), stkLT7: stkStage(STK_TH[7], false, 7),
    stkR: bk({ stick: 1, aL: [314, 248], aR: [470, 338] }),
    stkL: bk({ stick: 1, aL: [130, 338], aR: [286, 248] }),
    stickBackLow: standing({ view: 'standing2', stick: 1, armL: arm([276, 212], -1), armR: arm([272, 212], -1) }),
    stickBackUp: standing({ view: 'standing2', stick: 1, armL: arm([190, 262], -1), armR: arm([186, 266], -1) }),
    // bastonul rămâne jos pe spate (sub umeri); doar coatele urcă, în spate, până la nivelul umerilor
    stickBackRaise: standing({ view: 'standing2', stick: 1, armL: arm([272, 290], -1, [231, 338]), armR: arm([268, 294], -1, [228, 341]) }),
    // bastonul tras spre piept (nu spre burtă), ca la exercițiul cu bara la piept: brațele și coatele rămân la orizontală, la nivelul umerilor;
    // coatele sunt îndreptate în lateral, deci din lateral brațul se vede scurtat
    stickFwd: standing({ stick: 1, armL: arm([436, 338], -1, [371, 338]), armR: arm([432, 342], -1, [369, 340]) }),
    stickPull: standing({ stick: 1, armL: arm([340, 336], -1, [294, 338]), armR: arm([336, 340], -1, [290, 341]) }),

    /* ===== Coloana cervicală (fișă) ===== */
    tuckStart: seated({ armL: arm([326, 262], -1) }),
    tsLevR1: tsHands(0, 40, [272, 130], [322, 100]),
    tsLevR2: tsHands(0, 58, [274, 132], [322, 100]),
    tsLevL1: tsHands(0, -40, [278, 100], [328, 130]),
    tsLevL2: tsHands(0, -58, [278, 100], [326, 132]),
    scFlexA: seated({ neckAng: -45, armL: arm(chin(-45, [2, -2]), -1) }),
    scExtA: seated({ neckAng: 25, armL: arm(chin(25, [3, -2]), -1) }),
    scFlexB: seated({ neckAng: -45, armR: arm(chin(-45, [2, -2]), -1) }),
    scLiftA1: seated({ neckAng: -12, armL: TK_LIFT[0], armR: TK_REST.armR }),
    scLiftA2: seated({ neckAng: -26, armL: TK_LIFT[1], armR: TK_REST.armR }),
    scLiftA3: seated({ neckAng: -38, armL: TK_LIFT[2], armR: TK_REST.armR }),
    scRelA1: seated({ neckAng: 16, armL: TK_LIFT[2], armR: TK_REST.armR }),
    scRelA2: seated({ neckAng: 10, armL: TK_LIFT[1], armR: TK_REST.armR }),
    scRelA3: seated({ neckAng: 4, armL: TK_LIFT[0], armR: TK_REST.armR }),
    scLiftB1: seated({ neckAng: -12, armR: TK_LIFT[0], armL: TK_REST.armL }),
    scLiftB2: seated({ neckAng: -26, armR: TK_LIFT[1], armL: TK_REST.armL }),
    scLiftB3: seated({ neckAng: -38, armR: TK_LIFT[2], armL: TK_REST.armL }),
    scRelB1: seated({ neckAng: 16, armR: TK_LIFT[2], armL: TK_REST.armL }),
    scRelB2: seated({ neckAng: 10, armR: TK_LIFT[1], armL: TK_REST.armL }),
    scRelB3: seated({ neckAng: 4, armR: TK_LIFT[0], armL: TK_REST.armL }),
    scExtB: seated({ neckAng: 25, armR: arm(chin(25, [3, -2]), -1) }),

    /* ===== Coloana lombară (fișă) ===== */
    lStand: standing({ view: 'lunge' }),
    // pasul înainte și coborârea verticală (ca în demonstrația de referință): laba din spate rămâne pe loc, piciorul din față face pasul,
    // apoi șoldul coboară; mâinile pe șold. A = piciorul din față legR; B = legL
    lgA1: lungeBase({ hip: [306, 205], legL: leg([300, 9]), legR: leg([318, 38]), armL: arm([310, 191], 1), armR: arm([306, 191], 1) }),
    lgA2: lungeBase({ hip: [320, 200], legL: leg([300, 9]), legR: leg([392, 34]), armL: arm([324, 186], 1), armR: arm([320, 186], 1) }),
    lgA3: lungeBase({ hip: [340, 192], legL: legTo([300, 14], -75, 0.3), legR: leg([460, 12]), armL: arm([344, 178], 1), armR: arm([340, 178], 1) }),
    lgA4: lungeBase({ hip: [362, 168], legL: legTo([300, 22], -75, 0.7), legR: leg([468, 9]), armL: arm([366, 154], 1), armR: arm([362, 154], 1) }),
    lgB1: lungeBase({ hip: [306, 205], legR: leg([300, 9]), legL: leg([318, 38]), armL: arm([310, 191], 1), armR: arm([306, 191], 1) }),
    lgB2: lungeBase({ hip: [320, 200], legR: leg([300, 9]), legL: leg([392, 34]), armL: arm([324, 186], 1), armR: arm([320, 186], 1) }),
    lgB3: lungeBase({ hip: [340, 192], legR: legTo([300, 14], -75, 0.3), legL: leg([460, 12]), armL: arm([344, 178], 1), armR: arm([340, 178], 1) }),
    lgB4: lungeBase({ hip: [362, 168], legR: legTo([300, 22], -75, 0.7), legL: leg([468, 9]), armL: arm([366, 154], 1), armR: arm([362, 154], 1) }),
    lungeA: lungeBase({}),
    // brațul urcă înainte și apoi în sus (poze intermediare pentru ridicarea brațului)
    lungeAU1: lungeBase({ armL: arm([491, 203], 1) }),
    lungeAU2: lungeBase({ armL: arm([491, 337], 1) }),
    lungeAU3: lungeBase({ armL: arm([440, 395], 1) }),
    lungeBU1: lungeBase({ legL: leg([470, 9]), legR: legTo([300, 30], -75), armR: arm([481, 203], 1) }),
    lungeBU2: lungeBase({ legL: leg([470, 9]), legR: legTo([300, 30], -75), armR: arm([481, 337], 1) }),
    lungeBU3: lungeBase({ legL: leg([470, 9]), legR: legTo([300, 30], -75), armR: arm([430, 395], 1) }),
    lungeAUp: lungeBase({ armL: arm([381, 408], 1) }),
    lungeAHold: lungeBase({ armL: arm([385, 408], 1) }),
    lungeB: lungeBase({ legL: leg([470, 9]), legR: legTo([300, 30], -75) }),
    lungeBUp: lungeBase({ legL: leg([470, 9]), legR: legTo([300, 30], -75), armR: arm([371, 408], 1) }),
    lungeBHold: lungeBase({ legL: leg([470, 9]), legR: legTo([300, 30], -75), armR: arm([365, 408], 1) }),
    crossA: seated({ torso: 75, legL: legS([398, 122], 1, [372, 140]), armL: arm([396, 126], 1), armR: arm([394, 112], 1) }),
    crossBend: seated({ torso: 45, legL: legS([398, 122], 1, [372, 140]), armL: arm([396, 126], 1), armR: arm([394, 112], 1) }),
    crossB: seated({ torso: 75, legR: legS([398, 122], 1, [372, 140]), armR: arm([396, 126], 1), armL: arm([394, 112], 1) }),
    crossBendB: seated({ torso: 45, legR: legS([398, 122], 1, [372, 140]), armR: arm([396, 126], 1), armL: arm([394, 112], 1) }),
    hookGlow: supine(Object.assign({}, hookLegs, { arch: 0, glow: 1 })),
    hookArch: supine(Object.assign({}, hookLegs, { arch: 14 })),
    quadHollow: quad({ torso: 168, arch: -9 }),
    kcLr: quad({ torso: 172, arch: 20, neckAng: 30, legL: legS([300, 40], -1) }),
    kcRr: quad({ torso: 172, arch: 20, neckAng: 30, legR: legS([300, 40], -1) }),

    /* ===== Coloana toracală (fișă) ===== */
    nUpright: seated({ view: 'seatedWide', armL: arm(nape(90), -1), armR: arm([nape(90)[0] + 3, nape(90)[1] + 3], -1) }),
    nFwd: seated({ view: 'seatedWide', torso: 72, armL: napeK(72, -1), armR: napeK(72, -1, 3) }),
    nExt: seated({ view: 'seatedWide', torso: 108, armL: napeK(108, 1), armR: napeK(108, 1, 3) }),
    scapOut: standing({ arch: -8, armL: arm([450, 339], 1), armR: arm([446, 343], 1) }),
    scapIn: standing({ arch: 6, armL: arm([428, 339], 1), armR: arm([424, 343], 1) }),
    bsLatStrR: bkLean(-20, (T) => ({ aR: T(52, 134 + 130 - 6), sR: 1, aL: T(-60, 70), sL: -1, polar: 1 }), 'backSeatTall'),
    bsLatStrL: bkLean(20, (T) => ({ aL: T(-52, 134 + 130 - 6), sL: -1, aR: T(60, 70), sR: 1, polar: 1 }), 'backSeatTall'),
    bsLatStrC: bkLean(0, (T) => ({ aR: T(52, 70), sR: 1, aL: T(-60, 70), sL: -1, polar: 1 }), 'backSeatTall'),
    // brațul pornește de lângă corp și face un arc (ca litera C) spre cap, în timp ce trunchiul se înclină cu el; brațul rămâne întins
    bsStrR1: bsStrArc(55, -5, 1), bsStrR2: bsStrArc(105, -11, 1), bsStrR3: bsStrArc(150, -16, 1),
    bsStrL1: bsStrArc(55, 5, -1), bsStrL2: bsStrArc(105, 11, -1), bsStrL3: bsStrArc(150, 16, -1),
    lieClosedL: lieP(1, 0), lieOpenL: lieP(1, 1),
    lieClosedR: lieP(-1, 0), lieOpenR: lieP(-1, 1),
    rollUp: supine(Object.assign({ view: 'supineTall', roll: 1 }, hookLegs, { armL: arm([192, 150], 1), armR: arm([196, 148], 1) })),
    rollOver: supine(Object.assign({ view: 'supineTall', roll: 1, arch: 10 }, hookLegs, overheadArms)),

    /* ===== Spondilită: cervical ===== */
    wallDown: standing({ view: 'standingTall', wall: 1, hip: [282, 209], armL: arm([292, 206], 1), armR: arm([288, 206], 1) }),
    wallUpArms: standing({ view: 'standingTall', wall: 1, hip: [282, 209], armL: arm([290, 480], 1), armR: arm([286, 480], 1) }),
    bsDownW: bkSeat({ view: 'backSeatWide' }),
    bsOutW: bkSeat({ view: 'backSeatWide', aL: [121, 242], aR: [479, 242] }),
    // brațele deschise, văzute de sus (test, doar la programul cervico-dorsal, exercițiul 8)
    tsArmsFwd: Object.assign(tsHands(0, 0, [255, 222], [345, 222]), { view: 'topSeatWide' }),
    tsArmsBack: Object.assign(tsHands(0, 0, [172, 82], [428, 82]), { view: 'topSeatWide' }),
    tsTurnL: tsPose(0, -75, 'knees'),
    tsTurnR: tsPose(0, 75, 'knees'),

    /* ===== Spondilită: lombar ===== */
    topChestA: topP({ view: 'topHook', ao: 1, kL: [268, 190], aL: [272, 212], kR: [332, 190], aR: [328, 212] }),
    topChestRollL: topP({ view: 'topHook', ao: 1, kL: [226, 188], aL: [244, 210], kR: [258, 192], aR: [272, 210] }),
    topChestRollR: topP({ view: 'topHook', ao: 1, kL: [342, 192], aL: [328, 210], kR: [374, 188], aR: [356, 210] }),
    topHookA: topP({ view: 'topHook', ao: 1, kL: [265, 262], aL: [267, 315], kR: [335, 262], aR: [333, 315] }),
    prFlat: prone({ armL: arm([128, 14], 1, [182, 22]), armR: arm([132, 12], 1, [186, 20]) }),
    prLegs: prone({ legL: leg(rh(188, 60)), legR: leg(rh(186, 56)), armL: arm([128, 14], 1, [182, 22]), armR: arm([132, 12], 1, [186, 20]) }),
    prArmsFlat: prone({}),
    prArmLLegR: prone({ armL: arm(rs(-126, 46), -1), legR: leg(rh(188, 60)) }),
    prArmRLegL: prone({ armR: arm(rs(-126, 50), -1), legL: leg(rh(188, 60)) }),
    prChest: prone({ torso: 156, arch: -16, armL: arm([160, 90], 1, [198, 66]), armR: arm([164, 86], 1, [200, 64]) }),
    fsUp: floorSit({}),
    fsCurl: floorSit({ torso: 98, arch: -12 }),
    fsBack: floorSit({ torso: 126, armL: arm([362, 128], 1), armR: arm([358, 132], 1) }),

    /* ===== Spondilită: dorsal ===== */
    prLiftAll: prone({ torso: 158, arch: -14, armL: arm([74, 114], -1), armR: arm([70, 110], -1) }),
    prBothArms: prone({ armL: arm(rs(-126, 46), -1), armR: arm(rs(-124, 42), -1) }),
    prArmL: prone({ armL: arm(rs(-126, 46), -1) }),
    prArmR: prone({ armR: arm(rs(-126, 50), -1) }),
    bsLeanHandsL: bkLean(-18, (T) => ({ aL: T(-17, 158), sL: 1, aR: T(17, 158), sR: -1 })),
    bsLeanHandsR: bkLean(18, (T) => ({ aL: T(-17, 158), sL: 1, aR: T(17, 158), sR: -1 })),
    bsLeanHands0: bkLean(0, (T) => ({ aL: T(-17, 158), sL: 1, aR: T(17, 158), sR: -1 })),

    /* ===== Spondilită: respirator ===== */
    rElbBack: seated({ armL: napeK(90, 1), armR: napeK(90, 1, 3) }),
    rElbFwd: seated({ armL: napeK(90, -1), armR: napeK(90, -1, 3) }),
    rBendElb: seated({ torso: 40, armL: napeK(40, 1), armR: napeK(40, 1, 3) }),
    rOneNape: seated({ armL: napeK(90, 1), armR: armRaw([310, 168], 1) }),
    rOneNapeFwd: seated({ torso: 86, armL: napeK(86, -1), armR: armRaw([310, 168], 1) }),
    rOneNape2: seated({ armR: napeK(90, 1, 3), armL: armRaw([310, 168], 1) }),
    rOneNapeFwd2: seated({ torso: 86, armR: napeK(86, -1, 3), armL: armRaw([310, 168], 1) }),
    rTwRest: seated({ armL: napeK(90, 1), armR: napeK(90, 1, 3) }),
    rTwA: seated({ torso: 38, armL: napeK(38, -1), armR: napeK(38, 1, 3) }),
    rTwB: seated({ torso: 38, armR: napeK(38, -1, 3), armL: napeK(38, 1) }),
    rTwistA: seated({ torso: 38, armL: armRaw(nape(38), 1), armR: armRaw([380, 190], 1) }),
    rTwistB: seated({ torso: 38, armR: armRaw(nape(38), 1), armL: armRaw([380, 190], 1) }),
    bsOutT: bkSeat({ view: 'backSeatTall', aL: [121, 242], aR: [479, 242] }),
    bsDownT: bkSeat({ view: 'backSeatTall', polar: 1 }),
    bsArmUpR: bkSeat({ view: 'backSeatTall', aR: [352, 376], sR: 1, aL: [270, 150], sL: -1, polar: 1 }),
    bsArmDownR: bkSeat({ view: 'backSeatTall', aR: [360, 130], sR: 1, aL: [270, 150], sL: -1, polar: 1 }),
    bsArmUpL: bkSeat({ view: 'backSeatTall', aL: [248, 376], sL: -1, aR: [330, 150], sR: 1, polar: 1 }),
    bsArmDownL: bkSeat({ view: 'backSeatTall', aL: [240, 130], sL: -1, aR: [330, 150], sR: 1, polar: 1 }),
    bsUpR1: bkUpR(RU[0]), bsUpR2: bkUpR(RU[1]), bsUpR3: bkUpR(RU[2]),
    bsUpL1: bkUpL(RU[0]), bsUpL2: bkUpL(RU[1]), bsUpL3: bkUpL(RU[2]),
    bsFloorR: bkLean(26, (T) => { const sR = T(45, 130); return { aR: [sR[0] + 14, sR[1] - 134], sR: 1, aL: T(-50, 60), sL: -1 }; }, 'backSeatTall'),
    bsFloorL: bkLean(-26, (T) => { const sL = T(-45, 130); return { aL: [sL[0] - 14, sL[1] - 134], sL: -1, aR: T(50, 60), sR: 1 }; }, 'backSeatTall')
  };

  /* ===== Exerciții pentru genunchi ===== */
  // În vederile cu fața spre dreapta (în picioare, așezat) membrul „apropiat" (legL/armL în cod) este cel DREPT;
  // în vederea culcat pe spate, legL/armL = stâng (flipLR). La culcat pe o parte, legL = piciorul de sus.
  const sideLy = (o) => supine(Object.assign({
    view: 'supineTall', flipLR: 0, arch: 0, legL: leg(rh(199, -4)), legR: legS(rh(104, -2), 1, rh(50, 24)), // piciorul de jos, îndoit: genunchiul se vede ridicat
    armL: arm([224, 13], 1, [200, 20]), armR: arm([150, 18], 1, [180, 16]) // brațul de sus, în fața pieptului (spre privitor, scurtat); cel de jos, sub cap
  }, o));
  const flatLegs = { legL: leg(rh(201, -6)), legR: leg(rh(200, -2)) };
  const cAnk = [378, 228]; // mâna pe spătarul scaunului
  Object.assign(POSES, {
    // întinderea tendonului lui Ahile, cu mâinile pe perete (piciorul drept = apropiat; stâng = îndepărtat)
    achA: standing({ wallF: 1, hip: [322, 192], torso: 76, legL: leg([232, 9]), legR: leg([380, 9]), armL: arm([432, 318], -1), armR: arm([432, 326], -1) }),
    achRA: standing({ wallF: 1, hip: [318, 200], torso: 84, legL: leg([232, 9]), legR: leg([380, 9]), armL: arm([432, 318], -1), armR: arm([432, 326], -1) }),
    achB: standing({ wallF: 1, hip: [322, 192], torso: 76, legR: leg([226, 9]), legL: leg([380, 9]), armL: arm([432, 318], -1), armR: arm([432, 326], -1) }),
    achRB: standing({ wallF: 1, hip: [318, 200], torso: 84, legR: leg([226, 9]), legL: leg([380, 9]), armL: arm([432, 318], -1), armR: arm([432, 326], -1) }),
    // întinderea cvadricepsului în picioare, cu o mână pe spătarul scaunului
    qsR: standing({ chairBack: 1, legL: leg([272, 205]), armL: arm([274, 208], 1), armR: arm(cAnk, -1) }),
    qsL: standing({ chairBack: 1, legR: leg([272, 205]), armR: arm([274, 208], 1), armL: arm(cAnk, -1) }),
    // întinderea ischiogambierilor, culcat pe spate (piciorul ridicat, mâinile în spatele coapsei)
    hsR: supine({ view: 'supineTall', legR: leg(rh(-35, 197)), legL: leg(rh(100, -6)), armL: arm([296, 112], 1), armR: arm([300, 116], 1) }),
    hsL: supine({ view: 'supineTall', legL: leg(rh(-35, 197)), legR: leg(rh(100, -6)), armL: arm([296, 112], 1), armR: arm([300, 116], 1) }),
    hsRest: supine(Object.assign({ view: 'supineTall' }, hookLegs)),
    // genuflexiune cu mâinile înainte
    sqUp: standing({ armL: arm([436, 339], 1), armR: arm([432, 343], 1) }),
    sqDown: standing({ hip: [268, 152], torso: 78, armL: arm([428, 290], 1), armR: arm([424, 292], 1) }),
    // flexia genunchiului în picioare (călcâiul spre tavan), cu mâna pe spătar
    hcRestR: standing({ chairBack: 1, armL: arm(cAnk, -1), armR: arm([374, 230], -1) }),
    hcR: standing({ chairBack: 1, legL: leg([212, 170]), armL: arm(cAnk, -1), armR: arm([374, 230], -1) }),
    hcL: standing({ chairBack: 1, legR: leg([212, 170]), armL: arm(cAnk, -1), armR: arm([374, 230], -1) }),
    // ridicare pe vârfuri pe un picior (celălalt picior ridicat)
    crDownR: standing({ chairBack: 1, legL: leg([303, 9]), legR: leg([240, 100]), armL: arm(cAnk, -1), armR: arm([374, 230], -1) }),
    crUpR: standing({ chairBack: 1, legL: leg([303, 29]), legR: leg([240, 120]), armL: arm(cAnk, -1), armR: arm([374, 230], -1) }),
    crDownL: standing({ chairBack: 1, legR: leg([297, 9]), legL: leg([240, 100]), armL: arm(cAnk, -1), armR: arm([374, 230], -1) }),
    crUpL: standing({ chairBack: 1, legR: leg([297, 29]), legL: leg([240, 120]), armL: arm(cAnk, -1), armR: arm([374, 230], -1) }),
    // extensia genunchiului, așezat
    seW: seated({ view: 'seatedWide' }),
    seExtR: seated({ view: 'seatedWide', legL: leg([499, 120]) }),
    seExtL: seated({ view: 'seatedWide', legR: leg([497, 118]) }),
    // ridicarea piciorului întins, culcat pe spate (celălalt genunchi îndoiți)
    slrRestR: supine({ legR: leg(rh(201, -4)), legL: leg(rh(100, -6)) }),
    slrR: supine({ legR: leg(rh(196, 40)), legL: leg(rh(100, -6)) }),
    slrKR: supine({ legR: leg(rh(182, 80)), legL: leg(rh(100, -6)) }),
    slrRestL: supine({ legL: leg(rh(201, -4)), legR: leg(rh(100, -6)) }),
    slrL: supine({ legL: leg(rh(196, 40)), legR: leg(rh(100, -6)) }),
    slrKL: supine({ legL: leg(rh(182, 80)), legR: leg(rh(100, -6)) }),
    // contracția cvadricepsului (piciorul întins, genunchiul apăsat în podea)
    qsetOff: supine({}),
    qsetOn: supine({ kglow: 1 }),
    // ridicarea piciorului, culcat pe burtă (un singur picior)
    prLegL: prone({ legL: leg(rh(188, 60)), armL: arm([128, 14], 1, [182, 22]), armR: arm([132, 12], 1, [186, 20]) }),
    prLegR: prone({ legR: leg(rh(186, 56)), armL: arm([128, 14], 1, [182, 22]), armR: arm([132, 12], 1, [186, 20]) }),
    // culcat pe o parte: abducția și adducția șoldului, scoica (clamshell)
    lsRest: sideLy({}),
    lsRestM: sideLy({ mirror: 1 }),
    lsAbdM: sideLy({ legL: leg(rh(142, 142)), mirror: 1 }),
    // forma inițială (abducția șoldului, Genunchi Ziua C nr. 1): picior de jos și brațe ca înainte de revizuire
    lsRestO: sideLy({ legR: legS(rh(96, -4), 1, rh(62, 4)), armL: arm([140, 24], 1, [176, 22]), armR: arm([150, 18], 1, [180, 16]) }),
    lsAbdO: sideLy(Object.assign({ legL: leg(rh(142, 142)) }, { legR: legS(rh(96, -4), 1, rh(62, 4)), armL: arm([140, 24], 1, [176, 22]), armR: arm([150, 18], 1, [180, 16]) })),
    lsAbd: sideLy({ legL: leg(rh(142, 142)) }),
    lsAdd0: sideLy({ legL: legS(rh(130, 10), 1, rh(60, 30)), legR: leg(rh(199, -6)) }),
    lsAdd1: sideLy({ legL: legS(rh(130, 10), 1, rh(60, 30)), legR: leg(rh(196, 40)) }),
    lsClamC: sideLy({ legL: legS(rh(96, 2), 1, rh(46, 26)), legR: legS(rh(94, -2), 1, rh(44, 20)) }),
    lsClamO: sideLy({ legL: legS(rh(96, 2), 1, rh(52, 66)), legR: legS(rh(94, -2), 1, rh(44, 20)) }),
    // presa cu banda elastică, așezat pe podea (piciorul drept = apropiat; band 1 / stâng: band 2)
    lpInR: floorSit({ torso: 105, legL: legK([352, 78]), legR: leg([402, 9]), armL: arm([372, 70], 1), armR: arm([368, 74], 1), band: 1 }),
    lpOutR: floorSit({ torso: 105, legL: legK([490, 50]), legR: leg([402, 9]), armL: arm([372, 70], 1), armR: arm([368, 74], 1), band: 1 }),
    lpInL: floorSit({ torso: 105, legR: legK([352, 78]), legL: leg([402, 9]), armL: arm([372, 70], 1), armR: arm([368, 74], 1), band: 2 }),
    lpOutL: floorSit({ torso: 105, legR: legK([490, 50]), legL: leg([402, 9]), armL: arm([372, 70], 1), armR: arm([368, 74], 1), band: 2 }),
    // ridicarea de pe scaun
    stsSit: seated({ view: 'seatedTall', armL: arm([430, 248], 1), armR: arm([426, 252], 1) }),
    stsMid: seated({ view: 'seatedTall', hip: [346, 162], torso: 58, armL: arm([490, 290], 1), armR: arm([486, 294], 1) }),
    stsStand: seated({ view: 'seatedTall', hip: [392, 209], torso: 90, armL: arm([520, 339], 1), armR: arm([516, 343], 1) }),
    // urcarea pe o treaptă joasă (piciorul drept = apropiat)
    suStart: standing({ view: 'standingTall', step: 1, hip: [288, 209], legL: leg([296, 9]), legR: leg([290, 9]) }),
    suMidR: standing({ view: 'standingTall', step: 1, hip: [352, 222], torso: 88, legL: leg([392, 40]), legR: leg([300, 9]) }),
    suMidL: standing({ view: 'standingTall', step: 1, hip: [352, 222], torso: 88, legR: leg([392, 40]), legL: leg([300, 9]) }),
    suTop: standing({ view: 'standingTall', step: 1, hip: [394, 245], legL: leg([398, 40]), legR: leg([388, 40]) })
  });

  // cercuri cu brațele, așezat (8 poziții, din 45° în 45°; 0° = înainte)
  for (let k = 0; k < 8; k++) {
    const a = k * 45;
    POSES['sc' + k] = seated({ view: 'seatedWideTall', armL: arm(seatedArmAt(a), 1), armR: arm(seatedArmAt(a, -5), 1) });
  }
  POSES.scRest = seated({ view: 'seatedWideTall' });
  // cerc cu brațul din patru labe (înainte → sus → înapoi); 180° = înainte (spre stânga), 0° = înapoi
  [180, 135, 90, 45, 0].forEach((a) => {
    POSES['qaL' + a] = quad({ view: 'quadTall', armL: arm(quadArmAt(a), 1) });
    POSES['qaR' + a] = quad({ view: 'quadTall', armR: arm(quadArmAt(a), 1) });
  });
  POSES.quadT = quad({ view: 'quadTall' });

  /* Stretching pentru trapez (din spate): brațul care trage capul coboară în arc, în afara corpului:
   * cotul coboară de la ~52° (sus, în afară) la ~-78° (jos), iar antebrațul se rotește de la „spre cap" la „în jos" (cot dat explicit). */
  {
    const SR = [345, 242], pol = (c, d, r) => [c[0] + r * Math.cos(rad(d)), c[1] + r * Math.sin(rad(d))];
    const armAt = (te, tf) => { const e = pol(SR, te, L.uarm); return { k: e, t: pol(e, tf, L.farm) }; };
    const mirP = (a) => ({ k: [600 - a.k[0], a.k[1]], t: [600 - a.t[0], a.t[1]] });
    const T0 = armAt(52, 184.5), T1 = armAt(-78, 254), N = 6;
    const rest = { R: [342, 112], L: [258, 112] }, restK = { R: T1.k, L: mirP(T1).k };
    const mk = (j, side) => {
      const k = j / N, a = armAt(52 + (-78 - 52) * k, 184.5 + (254 - 184.5) * k), m = mirP(a);
      const tilt = 28 * (1 - k), lerp = (u, v) => [u[0] + (v[0] - u[0]) * k, u[1] + (v[1] - u[1]) * k];
      const o = side === 'R'
        ? { aR: a.t, kR: a.k, sR: -1, aL: lerp([250, 110], rest.L), sL: -1, tilt }
        : { aL: m.t, kL: m.k, sL: 1, aR: lerp([350, 110], rest.R), sR: 1, tilt: -tilt };
      return bkSeat(Object.assign({ polar: 1, view: 'backSeatWide' }, o));
    };
    POSES.bsTrapR = mk(0, 'R'); POSES.bsTrapL = mk(0, 'L');
    for (let j = 1; j < N; j++) { POSES['bsTrapR' + j] = mk(j, 'R'); POSES['bsTrapL' + j] = mk(j, 'L'); }
    POSES.bsUpP = bkSeat({ polar: 1, view: 'backSeatWide', aR: rest.R, kR: restK.R, sR: 1, aL: rest.L, kL: restK.L, sL: -1 });
  }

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
  // IK sau, dacă poza dă direct poziția genunchiului/cotului, doar segmentele
  const solve = (root, spec, l1, l2) => (spec.k ? { mid: spec.k, end: spec.t } : ik(root, spec.t, l1, l2, spec.s));

  /* Interpolare „în arc": ținta unui membru se mișcă pe un arc în jurul articulației (umăr/șold),
   * nu pe linie dreaptă. Altfel un braț care urcă din jos spre sus ar trece prin umăr și s-ar îndoi nenatural.
   * Când cele două poziții sunt opuse (~180°), arcul trece prin „înainte" (fwd) sau, la egalitate, prin sus. */
  const shoulderOf = (p) => [p.hip[0] + L.torso * Math.cos(rad(p.torso)), p.hip[1] + L.torso * Math.sin(rad(p.torso))];
  function polarMix(rootA, tA, rootB, tB, rootR, k, fwd, rk) {
    const va = [tA[0] - rootA[0], tA[1] - rootA[1]], vb = [tB[0] - rootB[0], tB[1] - rootB[1]];
    const ra = Math.hypot(va[0], va[1]), rb = Math.hypot(vb[0], vb[1]);
    if (ra < 8 || rb < 8) return [tA[0] + (tB[0] - tA[0]) * k, tA[1] + (tB[1] - tA[1]) * k];
    const aa = Math.atan2(va[1], va[0]), ab = Math.atan2(vb[1], vb[0]);
    let d = ab - aa;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d <= -Math.PI) d += 2 * Math.PI;
    if (Math.abs(d) > Math.PI - 0.4) {
      const dPos = d >= 0 ? d : d + 2 * Math.PI, dNeg = dPos - 2 * Math.PI;
      const fa = fwd < 0 ? Math.PI : 0;
      const score = (dd) => { const m = aa + dd / 2; return Math.cos(m - fa) + 0.01 * Math.sin(m); };
      d = score(dPos) >= score(dNeg) ? dPos : dNeg;
    }
    // rk (opțional): progresul separat al razei; cu rk < k brațul rămâne întins mai mult și se îndoaie abia spre final
    const ang = aa + d * k, rad_ = ra + (rb - ra) * (rk === undefined ? k : rk);
    return [rootR[0] + rad_ * Math.cos(ang), rootR[1] + rad_ * Math.sin(ang)];
  }
  // un braț cu cot dat explicit (k) se amestecă liniar; dacă doar una dintre poze are k, celălalt cot se calculează prin IK
  const armWithK = (p, key) => {
    const sp = p[key];
    if (sp.k) return p;
    const r = ik(shoulderOf(p), sp.t, L.uarm, L.farm, sp.s);
    return Object.assign({}, p, { [key]: { t: r.end, s: sp.s, k: r.mid } });
  };
  function blendSide(a, b, k) {
    ['armL', 'armR'].forEach((key) => {
      if (!!a[key].k !== !!b[key].k) { a = armWithK(a, key); b = armWithK(b, key); }
    });
    const r = lerpPose(a, b, k);
    const shA = shoulderOf(a), shB = shoulderOf(b), shR = shoulderOf(r);
    ['armL', 'armR'].forEach((key) => {
      if (!a[key].k && !b[key].k) r[key].t = polarMix(shA, a[key].t, shB, b[key].t, shR, k, a.fwd, b.rEase ? Math.pow(k, b.rEase) : undefined);
      r[key].s = k < 0.5 ? a[key].s : b[key].s; // cotul nu trece prin „întins" la schimbarea părții
    });
    ['legL', 'legR'].forEach((key) => {
      if (!a[key].k && !b[key].k) r[key].t = polarMix(a.hip, a[key].t, b.hip, b[key].t, r.hip, k, a.fwd);
      r[key].s = k < 0.5 ? a[key].s : b[key].s;
    });
    return r;
  }
  // vederea de sus, așezat: mâinile se mișcă în arc în jurul umerilor (care se rotesc odată cu trunchiul)
  const tsShoulders = (p) => {
    const t = rad(p.tw);
    return { L: [C[0] - 45 * Math.cos(t), C[1] + 45 * Math.sin(t)], R: [C[0] + 45 * Math.cos(t), C[1] - 45 * Math.sin(t)] };
  };
  function blendTopSeat(a, b, k) {
    const r = lerpPose(a, b, k);
    const A = tsShoulders(a), B = tsShoulders(b), R = tsShoulders(r);
    r.aL = polarMix(A.L, a.aL, B.L, b.aL, R.L, k, 1);
    r.aR = polarMix(A.R, a.aR, B.R, b.aR, R.R, k, 1);
    return r;
  }
  // vederea din spate: pozele marcate „polar" pot da cotul explicit (kL / kR). Dacă doar una dintre două poze are cot dat,
  // celălalt se calculează prin IK, apoi totul se amestecă liniar (poziții de cot și de mână), ca antebrațul să nu se plieze nenatural
  function blendBack(a, b, k) {
    const norm = (p) => {
      const q = Object.assign({}, p), T = bkT(p.hy, p.lean), tw = Math.cos(rad(p.tw || 0)); // umerii ca la desenare (cu rotația trunchiului)
      [['aL', 'sL', 'kL', T(-45 * tw, 130)], ['aR', 'sR', 'kR', T(45 * tw, 130)]].forEach(([t, sk, kk, sh]) => {
        if (!q[kk]) { const r = ik(sh, q[t], L.uarm, L.farm, q[sk]); q[kk] = r.mid; q[t] = r.end; }
      });
      return q;
    };
    return lerpPose(norm(a), norm(b), k);
  }
  const blend = (a, b, k) => {
    const fa = family(a.view), fb = family(b.view);
    if (fa === 'back' && fb === 'back' && a.polar && b.polar) return blendBack(a, b, k);
    if (fa === 'side' && fb === 'side') return blendSide(a, b, k);
    if (fa === 'topSeat' && fb === 'topSeat') return blendTopSeat(a, b, k);
    return lerpPose(a, b, k);
  };

  function lerpPose(a, b, k) {
    if (typeof a === 'number') return a + (b - a) * k;
    if (Array.isArray(a)) {
      if (!Array.isArray(b)) return k < 0.5 ? a : b;
      return a.map((v, i) => lerpPose(v, b[i], k));
    }
    if (a && typeof a === 'object') {
      const r = {};
      for (const key in a) r[key] = b[key] === undefined ? a[key] : lerpPose(a[key], b[key], k);
      if (b && typeof b === 'object') for (const key in b) if (a[key] === undefined) r[key] = key === 'toeW' ? b[key] * k : b[key];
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

  /* ---------- poze din față (așezat, privit de față: stânga ecranului = dreapta persoanei) ---------- */
  const fr = (o) => Object.assign({
    view: 'frontSeat', lean: 0, hy: 112, top: 'B',
    kA: [268, 88], aA: [266, 14], kB: [332, 88], aB: [334, 14], hA: [272, 112], hB: [328, 112]
  }, o);
  // exercițiul „ridicătorul omoplatului", din față (ecranul = oglindă: stânga ecranului = dreapta persoanei). Brațul care ține capul
  // urcă în arc (cot dat explicit, ca să nu sară), apoi capul se rotește și coboară; cealaltă palmă stă sub șezut.
  const frLevSet = (() => {
    const SA = [254, 242], SB = [346, 242], N = 6, HEAD = L.head;
    const ang = (c, q) => Math.atan2(q[1] - c[1], q[0] - c[0]);
    const unw = (a0, a1) => { let d = a1 - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a0 + d; };
    const mir = (q) => [600 - q[0], q[1]];
    const seatB = [336, 100], seatA = [264, 100];
    const rest = ik(SB, seatB, L.uarm, L.farm, 1);
    const sideHand = (tilt, dn) => [300 + 30 * Math.sin(rad(tilt)) + HEAD + 6, 112 + 130 + 30 * Math.cos(rad(tilt)) - dn - 2];
    const end1 = ik(SB, sideHand(0, 0), L.uarm, L.farm, -1);
    const te0 = ang(SB, rest.mid), te1 = unw(te0, ang(SB, end1.mid));
    const tf0 = ang(rest.mid, rest.end), tf1 = unw(tf0, ang(end1.mid, end1.end));
    const chain = (u) => {
      const te = te0 + (te1 - te0) * u, tf = tf0 + (tf1 - tf0) * u;
      const e = [SB[0] + L.uarm * Math.cos(te), SB[1] + L.uarm * Math.sin(te)];
      return { k: e, t: [e[0] + L.farm * Math.cos(tf), e[1] + L.farm * Math.sin(tf)] };
    };
    const seatArm = ik(SA, seatA, L.uarm, L.farm, -1);
    // poza pentru partea R (capul spre dreapta persoanei = stânga ecranului); L = oglindită
    const poseR = (arm, head) => ({ view: 'frontSeatWide', hA: seatA, eA: seatArm.mid, hB: arm.t, eB: arm.k, sB: -1, ht: head.ht, hd: head.hd, hn: head.hn, nd: head.nd });
    const mirror = (o) => Object.assign({}, o, { hA: mir(o.hB), eA: mir(o.eB), hB: mir(o.hA), eB: mir(o.eA), sA: 1, sB: -1, ht: -o.ht, hn: -o.hn });
    const out = {};
    const nHead = (u) => ({ ht: 0, hd: 0, hn: -0.55 * Math.max(0, (u - 0.45) / 0.55), nd: 0 });
    for (let j = 0; j <= N; j++) {
      const u = j / N, o = poseR(chain(u), nHead(u));
      out['frLevRc' + j] = fr(o); out['frLevLc' + j] = fr(mirror(o));
    }
    const h2 = { ht: -18, hd: 8, hn: -0.55, nd: 6 };
    const e2 = ik(SB, sideHand(h2.ht, h2.hd), L.uarm, L.farm, -1);
    const o2 = poseR({ t: e2.end, k: e2.mid }, h2);
    out.frLevR2 = fr(o2); out.frLevL2 = fr(mirror(o2));
    const rb = ik(SA, seatA, L.uarm, L.farm, -1), rb2 = ik(SB, seatB, L.uarm, L.farm, 1);
    out.frUpW = fr({ view: 'frontSeatWide', hA: seatA, eA: rb.mid, hB: seatB, eB: rb2.mid, ht: 0, hd: 0, hn: 0, nd: 0 });
    out.frLevR1 = out.frLevRc6; out.frLevL1 = out.frLevLc6;
    return out;
  })();
  // „mușchii scaleni", din față: palma pe bărbie (brațul urcă în arc, cu cotul jos), capul se rotește spre partea opusă și bărbia coboară,
  // apoi capul se ridică în diagonală. R = mâna dreaptă a persoanei (stânga ecranului) pe bărbie; L = oglindită.
  const frScSet = (() => {
    const SA = [254, 242], SB = [346, 242], N = 6, HEAD = L.head;
    const ang = (c, q) => Math.atan2(q[1] - c[1], q[0] - c[0]);
    const unw = (a0, a1) => { let d = a1 - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a0 + d; };
    const mir = (q) => [600 - q[0], q[1]];
    const seatB = [336, 100], seatA = [264, 100];
    const restA = ik(SA, seatA, L.uarm, L.farm, -1), restB = ik(SB, seatB, L.uarm, L.farm, 1);
    const headC = (h) => [300 + 30 * Math.sin(rad(h.ht)), 112 + 130 + 30 * Math.cos(rad(h.ht)) - h.hd];
    const chinHand = (h) => { const c = headC(h); return [c[0] + h.hn * HEAD * 0.5, c[1] - HEAD * 0.8 - h.nd * 0.5]; };
    const lowElbow = (t) => { const a = ik(SA, t, L.uarm, L.farm, -1), b = ik(SA, t, L.uarm, L.farm, 1); return a.mid[1] < b.mid[1] ? a : b; };
    const h1 = { ht: 0, hd: 5, hn: 0.55, nd: 7 }, h2 = { ht: 8, hd: -2, hn: 0.55, nd: -6 };
    const end1 = lowElbow(chinHand(h1));
    const te0 = ang(SA, restA.mid), te1 = unw(te0, ang(SA, end1.mid));
    // în vederea din față antebrațul se scurtează (perspectivă) când mâna urcă spre bărbie: mâna urcă pe lângă piept, cotul rămâne jos
    const chain = (u) => {
      const te = te0 + (te1 - te0) * u;
      const e = [SA[0] + L.uarm * Math.cos(te), SA[1] + L.uarm * Math.sin(te)];
      const t = [restA.end[0] + (end1.end[0] - restA.end[0]) * u - 8 * Math.sin(Math.PI * u), restA.end[1] + (end1.end[1] - restA.end[1]) * u];
      return { k: e, t };
    };
    const poseR = (arm, h) => ({ view: 'frontSeatWide', hA: arm.t, eA: arm.k, sA: -1, hB: seatB, eB: restB.mid, ht: h.ht, hd: h.hd, hn: h.hn, nd: h.nd });
    const mirror = (o) => Object.assign({}, o, { hA: mir(o.hB), eA: mir(o.eB), hB: mir(o.hA), eB: mir(o.eA), sA: 1, sB: -1, ht: -o.ht, hn: -o.hn });
    const out = {};
    const hAt = (u) => { const g = Math.max(0, (u - 0.4) / 0.6); return { ht: 0, hd: h1.hd * g, hn: h1.hn * g, nd: h1.nd * g }; };
    for (let j = 0; j <= N; j++) {
      const u = j / N, o = poseR(chain(u), hAt(u));
      out['frScRc' + j] = fr(o); out['frScLc' + j] = fr(mirror(o));
    }
    const e2 = lowElbow(chinHand(h2));
    const o2 = poseR({ t: e2.end, k: e2.mid }, h2);
    out.frScR2 = fr(o2); out.frScL2 = fr(mirror(o2));
    out.frScR1 = out.frScRc6; out.frScL1 = out.frScLc6;
    return out;
  })();
  const frCrossA = { kA: [232, 100], aA: [326, 112], kB: [332, 88], aB: [334, 14], hA: [232, 100], hB: [326, 112], top: 'A' };
  const frCrossB = { kB: [368, 100], aB: [274, 112], kA: [268, 88], aA: [266, 14], hB: [368, 100], hA: [274, 112], top: 'B' };
  Object.assign(POSES, {
    tlRest: { view: 'lyTop', lift: 0, mirror: 0 },
    tlAbd: { view: 'lyTop', lift: 1, mirror: 0 },
    tlRestM: { view: 'lyTop', lift: 0, mirror: 1 },
    tlClamC: { view: 'lyTop', lift: 0, mirror: 0, mode: 2 },
    tlClamO: { view: 'lyTop', lift: 1, mirror: 0, mode: 2 },
    tlClamCM: { view: 'lyTop', lift: 0, mirror: 1, mode: 2 },
    tlClamOM: { view: 'lyTop', lift: 1, mirror: 1, mode: 2 },
    tlAddRest: { view: 'lyTop', lift: 0, mirror: 0, mode: 1 },
    tlAddLift: { view: 'lyTop', lift: 1, mirror: 0, mode: 1 },
    tlAddRestM: { view: 'lyTop', lift: 0, mirror: 1, mode: 1 },
    tlAddLiftM: { view: 'lyTop', lift: 1, mirror: 1, mode: 1 },
    tlAbdM: { view: 'lyTop', lift: 1, mirror: 1 },
    frUp: fr({}),
    frCrossA: fr(Object.assign({ lean: 10 }, frCrossA)),
    frCrossBend: fr(Object.assign({ lean: 42 }, frCrossA)),
    frCrossB: fr(Object.assign({ lean: 10 }, frCrossB)),
    frCrossBendB: fr(Object.assign({ lean: 42 }, frCrossB))
  });
  Object.assign(POSES, frLevSet);
  Object.assign(POSES, frScSet);
  // fandarea (Coloana lombară ex. 1) văzută din spate, doar corpul de la șold în sus: înclinare laterală + rotație (săgeată)
  {
    const bkH = (hy, o) => bk(Object.assign({ view: 'backUpper', hy, tw: 40, aL: [258, hy - 13], aR: [342, hy - 13], polar: 1 }, o));
    POSES.bkLS0 = bkH(209, {});
    POSES.bkLS1 = bkH(205, {}); POSES.bkLS2 = bkH(200, {}); POSES.bkLS3 = bkH(192, {}); POSES.bkLS4 = bkH(168, {});
    POSES.bkLSD = bkH(140, {});
    const T = bkT(140, 0);
    POSES.bkLSUpA = bkH(140, { aR: T(52, 258), sR: -1, aL: T(-60, 70), sL: -1 });
    POSES.bkLSUpB = bkH(140, { aL: T(-52, 258), sL: 1, aR: T(60, 70), sR: 1 });
    const hold = (lean, tw, ar, mir) => {
      const t = bkT(140, lean);
      return bkH(140, mir ? { lean, tw, ar, aL: t(-52, 258), sL: 1, aR: t(60, 70), sR: 1 } : { lean, tw, ar, aR: t(52, 258), sR: -1, aL: t(-60, 70), sL: -1 });
    };
    // brațul urcă în arc (cot dat explicit: pe la exterior), ca să nu se strângă la corp pe drum; 3 poze intermediare pe partea A (dreapta) și B (oglindit)
    {
      const tw = Math.cos(rad(40)), SR = T(45 * tw, 130), mirp = (q) => [600 - q[0], q[1]];
      const restR = ik(SR, [342, 127], L.uarm, L.farm, 1), endR = ik(SR, T(52, 258), L.uarm, L.farm, -1);
      const ang = (c, q) => Math.atan2(q[1] - c[1], q[0] - c[0]);
      const te0 = ang(SR, restR.mid), te1 = ang(SR, endR.mid), tf0 = ang(restR.mid, restR.end);
      let tf1 = ang(endR.mid, endR.end); while (tf1 < tf0) tf1 += 2 * Math.PI; // antebrațul se ridică pe la exterior
      let te1u = te1; while (te1u < te0 - 1e-6) te1u += 2 * Math.PI;
      const restL = ik(T(-45 * tw, 130), [258, 127], L.uarm, L.farm, -1), endL = ik(T(-45 * tw, 130), T(-60, 70), L.uarm, L.farm, -1);
      [0.25, 0.5, 0.75].forEach((u, n) => {
        const te = te0 + (te1u - te0) * u, tf = tf0 + (tf1 - tf0) * u;
        const e = [SR[0] + L.uarm * Math.cos(te), SR[1] + L.uarm * Math.sin(te)], h = [e[0] + L.farm * Math.cos(tf), e[1] + L.farm * Math.sin(tf)];
        const lk = [restL.mid[0] + (endL.mid[0] - restL.mid[0]) * u, restL.mid[1] + (endL.mid[1] - restL.mid[1]) * u];
        const lh = [restL.end[0] + (endL.end[0] - restL.end[0]) * u, restL.end[1] + (endL.end[1] - restL.end[1]) * u];
        POSES['bkLSUpAc' + (n + 1)] = bkH(140, { aR: h, kR: e, sR: -1, aL: lh, kL: lk, sL: -1 });
        POSES['bkLSUpBc' + (n + 1)] = bkH(140, { aL: mirp(h), kL: mirp(e), sL: 1, aR: mirp(lh), kR: mirp(lk), sR: 1 });
      });
    }
    POSES.bkLSHoldA = hold(-18, 40, 1, false);
    POSES.bkLSHoldB = hold(18, 40, -1, true);
  }
  // „igiena articulară": bărbia spre piept, apoi capul se rotește în sus spre o parte (săgeata în arc arată drumul)
  {
    const U = POSES.frUpW, hy = (o) => Object.assign({}, U, o);
    POSES.frHyDown = hy({ hd: 6, nd: 10, ht: 0, hn: 0, ar: 0 });
    POSES.frHyR = hy({ ht: -24, hd: -1, hn: -0.75, nd: -8, ar: -1 });
    POSES.frHyL = hy({ ht: 24, hd: -1, hn: 0.75, nd: -8, ar: 1 });
    POSES.frUpW = Object.assign({}, U, { ar: 0 });
  }

  /* Orientarea anatomică a încheieturilor în vederile laterale: cotul se îndoaie cu antebrațul spre „înainte" (față de privirea
   * figurii), genunchiul cu gamba spre „înapoi". Altfel cotul/genunchiul apare îndoit în sens invers (hiperextensie).
   * Partea (s) din poze se ignoră deci la limbele fără cot/genunchi dat explicit și se ia din sensul figurii (faceSign). */
  Object.keys(POSES).forEach((n) => {
    const p = POSES[n];
    if (family(p.view) !== 'side') return;
    const fs = p.faceSign < 0 ? -1 : 1;
    ['armL', 'armR'].forEach((key) => { if (p[key] && !p[key].k && !p[key].raw) p[key] = Object.assign({}, p[key], { s: -fs }); });
    ['legL', 'legR'].forEach((key) => { if (p[key] && !p[key].k) p[key] = Object.assign({}, p[key], { s: fs }); });
  });

  const Figure = {
    poses: POSES,
    init(svg, now) {
      this.svg = svg;
      this.now = now || (() => performance.now());
      this.anim = null;
      this.hl = new Set();
      svg.innerHTML = '';
      // etichetă „vedere din spate" (apare doar la pozele văzute din spate)
      if (svg.parentNode) {
        const tag = (this.viewTag = document.createElement('div'));
        tag.className = 'viewtag';
        tag.innerHTML = 'Ca într-o oglindă<small>stânga ta = dreapta ecranului</small>';
        svg.parentNode.appendChild(tag);
      }
      const g = (cls, parent) => mk('g', { class: cls }, parent || svg);

      const bg = (this.bg = g('bg'));
      mk('rect', { x: -200, y: FLOOR, width: 1400, height: 40, fill: '#1c2a3a' }, bg);
      mk('line', { x1: -200, y1: FLOOR, x2: 1200, y2: FLOOR, stroke: '#32465c', 'stroke-width': 3 }, bg);

      const side = (this.side = g('side'));
      const gs = (cls) => g(cls, side);
      const cc = { stroke: '#4a5f74', 'stroke-linecap': 'round' };

      // perete (aplecare cu spatele la perete)
      const wall = (this.wall = gs('wall'));
      mk('line', { x1: 258, y1: Y(0), x2: 258, y2: Y(520), stroke: '#34475b', 'stroke-width': 16 }, wall);
      this.wallGlow = mk('line', { x1: 268, x2: 268, stroke: AMBER, 'stroke-width': 4, 'stroke-linecap': 'round' }, side);
      // perete în fața persoanei (aplecare spre perete) și treaptă joasă
      const wf = (this.wallFront = gs('wallFront'));
      mk('line', { x1: 436, y1: Y(0), x2: 436, y2: Y(520), stroke: '#34475b', 'stroke-width': 16 }, wf);
      const st = (this.stepEl = gs('stepEl'));
      mk('rect', { x: 345, y: Y(31), width: 125, height: 31, rx: 5, fill: '#4a5f74' }, st);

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

      // pernă sub cap, rulou sub omoplați
      this.pillow = mk('rect', { width: 64, height: 14, rx: 7, fill: '#44586d' }, side);
      this.rollEl = mk('circle', { r: 12, fill: '#6d5a44', stroke: '#8a7358', 'stroke-width': 2 }, side);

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
      this.stickDot = mk('circle', { r: 6, fill: '#37d4c4', stroke: '#1c8d82', 'stroke-width': 1.5 }, side);
      this.bandLine = mk('line', { stroke: '#ffd27a', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-dasharray': '1 0' }, side);
      this.kneeGlow = mk('line', { stroke: AMBER, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0 }, side);

      this.buildTop(svg);
      this.buildTopSeat(svg);
      this.buildBack(svg);
      this.buildFront(svg);
      this.buildLyTop(svg);
      this.buildLie(svg);
      this.set('flat');
    },

    /* Vederea de sus, culcat pe spate: capul jos, picioarele sus. */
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
      b.setAttribute('transform', 'translate(600 0) scale(-1 1)'); // ca într-o oglindă: dreapta personajului = stânga ecranului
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
        stick: mk('line', { 'stroke-width': 7, 'stroke-linecap': 'round', stroke: '#37d4c4' }, b),
        arc: mk('path', { fill: 'none', stroke: '#37d4c4', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-dasharray': '2 6' }, b),
        arcHead: mk('path', { fill: '#37d4c4' }, b)
      };
    },

    /* Culcat pe o parte, văzut de sus (capul la stânga; fața persoanei spre partea de jos a ecranului). */
    buildLyTop(svg) {
      const t = (this.lyTopG = mk('g', { class: 'lytop' }, svg));
      mk('rect', { x: 66, y: 26, width: 468, height: 188, rx: 20, fill: '#16263a', stroke: '#26394d', 'stroke-width': 2 }, t);
      const lab = mk('text', { x: 80, y: 48, fill: '#7d8fa1', 'font-size': 12, 'font-family': 'system-ui, sans-serif', 'font-weight': 600 }, t);
      lab.textContent = 'VEDERE DE SUS';
      const fg = mk('g', {}, t); // figura (se oglindește pentru cealaltă parte)
      const line = (w) => mk('line', { 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, fg);
      this.lt = {
        g: fg,
        thighB: line(26), shinB: line(20), footB: mk('circle', { r: 9 }, fg),
        torso: line(36), head: mk('circle', { r: 21 }, fg), nose: mk('circle', { r: 4.5 }, fg),
        armT: [line(13), line(11)], handT: mk('circle', { r: 6.5 }, fg),
        legT: line(26), footT: mk('circle', { r: 10 }, fg),
        thighT: line(26), shinT: line(20)
      };
    },

    /* Vederea din față (așezat, privit de față). */
    buildFront(svg) {
      const b = (this.frontG = mk('g', { class: 'front' }, svg));
      const fl = mk('g', {}, b);
      mk('rect', { x: -200, y: FLOOR, width: 1400, height: 40, fill: '#1c2a3a' }, fl);
      mk('line', { x1: -200, y1: FLOOR, x2: 1200, y2: FLOOR, stroke: '#32465c', 'stroke-width': 3 }, fl);
      const cc = { stroke: '#4a5f74', 'stroke-linecap': 'round' };
      mk('line', Object.assign({ x1: 238, y1: Y(98), x2: 362, y2: Y(98), 'stroke-width': 14 }, cc), b);
      mk('line', Object.assign({ x1: 246, y1: Y(92), x2: 246, y2: Y(0), 'stroke-width': 8 }, cc), b);
      mk('line', Object.assign({ x1: 354, y1: Y(92), x2: 354, y2: Y(0), 'stroke-width': 8 }, cc), b);
      const line = (w, parent) => mk('line', { 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent);
      const leg = () => { const g = mk('g', {}, b); return { g, thigh: line(26, g), shin: line(19, g), foot: mk('ellipse', { rx: 13, ry: 8 }, g) }; };
      this.fr = {
        A: leg(), B: leg(),
        torso: mk('path', { 'stroke-width': 14, 'stroke-linejoin': 'round' }, b),
        neck: line(18, b),
        head: mk('circle', { r: L.head }, b),
        nose: mk('circle', { r: 4.5 }, b),
        armA: [line(13, b), line(11, b)], armB: [line(13, b), line(11, b)],
        handA: mk('circle', { r: 7 }, b), handB: mk('circle', { r: 7 }, b),
        arc: mk('path', { fill: 'none', stroke: '#37d4c4', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-dasharray': '2 6' }, b),
        arcHead: mk('path', { fill: '#37d4c4' }, b),
        face: mk('ellipse', { fill: '#bccad6' }, b), nl: mk('line', { 'stroke-linecap': 'round', stroke: '#8396a9' }, b),
        earA: mk('ellipse', { rx: 3.5, ry: 6, fill: '#bccad6' }, b), earB: mk('ellipse', { rx: 3.5, ry: 6, fill: '#bccad6' }, b)
      };
    },

    /* Întins pe o parte, văzut de sus (rotații de trunchi). */
    buildLie(svg) {
      const t = (this.lieG = mk('g', { class: 'lie' }, svg));
      mk('rect', { x: 125, y: Y(272), width: 350, height: 290, rx: 22, fill: '#16263a', stroke: '#26394d', 'stroke-width': 2 }, t);
      const line = (w) => mk('line', { 'stroke-width': w, 'stroke-linecap': 'round' }, t);
      this.ln = {
        thigh: line(26), shin: line(20), foot: line(14),
        torso: line(44), head: mk('circle', { r: 22 }, t), nose: mk('circle', { r: 5 }, t),
        armB: line(13), handB: mk('circle', { r: 7 }, t),
        armT: line(13), handT: mk('circle', { r: 7.5 }, t)
      };
    },

    viewFor(name) { return POSES[name].view; },
    set(name) {
      this.anim = null;
      this.cur = lerpPose(POSES[name], POSES[name], 0);
      this.svg.setAttribute('viewBox', VIEWS[POSES[name].view]);
      this.draw();
      if (this.mirror && this.mirror.map[name]) this.mirror.fig.set(this.mirror.map[name]);
    },
    // hlSwap: la a doua vedere (spate) brațele din listă sunt cele ale vederii laterale (armL = brațul drept al persoanei): se schimbă între ele
    setHl(list) {
      const l = this.hlSwap ? (list || []).map((n) => (n === 'armL' ? 'armR' : n === 'armR' ? 'armL' : n)) : list;
      this.hl = new Set(l || []); this.draw(); if (this.mirror) this.mirror.fig.setHl(list);
    },
    // via (opțional): poză intermediară din aceeași familie de vedere; mișcarea trece prin ea (jumătate din durată),
    // ca mâinile să urce natural (ex. din poală spre frunte) în loc să se plieze pe drumul direct
    tween(name, sec, via) {
      if (this.mirror && this.mirror.map[name]) {
        const mv = via ? [].concat(via).map((n) => this.mirror.map[n]).filter(Boolean) : undefined;
        this.mirror.fig.tween(this.mirror.map[name], sec, mv);
      }
      return new Promise((res) => {
        if (this.anim) this.anim.res();
        const to = POSES[name];
        if (to.view !== this.cur.view) this.svg.setAttribute('viewBox', VIEWS[to.view]);
        const sameFam = family(to.view) === family(this.cur.view);
        // alt tip de vedere: poza se schimbă direct (nu se pot interpola), dar pasul își păstrează durata
        if (!sameFam) { this.cur = lerpPose(to, to, 0); this.draw(); }
        if (!sec) { this.cur = lerpPose(to, to, 0); this.draw(); return res(); }
        const vs = sameFam && via ? [].concat(via).map((n) => POSES[n]).filter((q) => q && q.view === to.view) : [];
        this.anim = { from: this.cur, to, via: vs, t0: this.now(), dur: sec * 1000, res };
      });
    },
    update() {
      const a = this.anim;
      if (!a) return;
      const k = (this.now() - a.t0) / a.dur;
      if (k >= 1) { this.cur = lerpPose(a.to, a.to, 0); this.anim = null; this.draw(); a.res(); return; }
      const e = ease(Math.max(0, k));
      // cu poze intermediare: o singură mișcare continuă (fără opriri), care trece prin ele pe rând
      if (a.via && a.via.length) {
        const pts = [a.from].concat(a.via, [a.to]), m = pts.length - 1, u = e * m, i = Math.min(m - 1, Math.floor(u));
        this.cur = blend(pts[i], pts[i + 1], u - i);
      } else this.cur = blend(a.from, a.to, e);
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
      if (this.viewTag) this.viewTag.style.display = fam === 'back' || fam === 'front' ? 'block' : 'none';
      this.frontG.style.display = fam === 'front' ? '' : 'none';
      this.lyTopG.style.display = fam === 'lyTop' ? '' : 'none';
      this.lieG.style.display = fam === 'lie' ? '' : 'none';
      if (fam === 'top') return this.drawTop(p);
      if (fam === 'topSeat') return this.drawTopSeat(p);
      if (fam === 'back') return this.drawBack(p);
      if (fam === 'front') return this.drawFront(p);
      if (fam === 'lyTop') return this.drawLyTop(p);
      if (fam === 'lie') return this.drawLie(p);
      this.drawSide(p);
      this.legOutline(p);
    },

    // test: contur subțire, gri, semitransparent în jurul picioarelor (separă picioarele care se suprapun)
    legOutline(p) {
      [this.legL, this.legR].forEach((l) => {
        if (!l.ol) {
          if (p.ghost < 0.5) return;
          l.ol = l.segs.map((sg) => { const e = sg.cloneNode(false); e.removeAttribute('stroke'); sg.parentNode.insertBefore(e, l.segs[0]); return e; });
        }
        l.ol.forEach((e, i) => {
          const sg = l.segs[i];
          ['x1', 'y1', 'x2', 'y2'].forEach((a) => e.setAttribute(a, sg.getAttribute(a)));
          e.setAttribute('stroke-width', (parseFloat(sg.getAttribute('stroke-width')) + 4).toFixed(1));
          e.setAttribute('stroke', 'rgba(150,165,182,0.65)');
          e.style.display = p.ghost > 0.5 ? '' : 'none';
        });
      });
    },

    drawTop(p) {
      const hl = this.hl, tp = this.tp;
      const body = '#aebdca';
      setLine(tp.torso, [300, 80], [300, 205]);
      setLine(tp.shoulders, [254, 98], [346, 98]);
      setLine(tp.pelvis, [276, 215], [324, 215]);
      // brațele pe lângă corp (ao = 0) sau în cruce (ao = 1)
      setLine(tp.armL, [250, 98], [240 - 80 * p.ao, 190 - 92 * p.ao]);
      setLine(tp.armR, [350, 98], [360 + 80 * p.ao, 190 - 92 * p.ao]);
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
      const r = rad(p.tw);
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
      const a = rad(p.tw + p.hd);
      t.nose.setAttribute('cx', X(C[0] + 25 * Math.sin(a))); t.nose.setAttribute('cy', Y(C[1] + 4 + 25 * Math.cos(a)));
      t.nose.setAttribute('fill', '#dbe5ee');
    },

    drawLyTop(p) {
      const hl = this.hl, n = this.lt, y0 = 118;
      n.g.setAttribute('transform', p.mirror > 0.5 ? 'translate(600,0) scale(-1,1)' : '');
      const col = (act) => (act ? AMBER : '#dbe5ee');
      // piciorul de jos, îndoit: genunchiul înainte (spre jos pe ecran), glezna înapoi
      const add = p.mode > 0.5 && p.mode < 1.5, clam = p.mode > 1.5; // adducție: piciorul de sus e cel îndoit (în față), cel de jos (întins) se ridică
      // în adducție piciorul îndoit e desenat mai mare și cel întins mai scurt, ca să fie apropiate ca mărime
      const kn = add ? [358, y0 + 62] : [352, y0 + 46], an = add ? [440, y0 + 26] : [412, y0 + 14];
      setLine(n.thighB, [300, y0 + 4], kn); setLine(n.shinB, kn, an);
      n.footB.style.display = 'none'; // fără „bile”: picioarele și brațele se termină rotunjit
      [n.thighB, n.shinB].forEach((e) => e.setAttribute('stroke', add ? '#dbe5ee' : '#7d8fa1')); 
      // trunchi + cap
      setLine(n.torso, [160, y0], [300, y0]); n.torso.setAttribute('stroke', '#aebdca');
      n.head.setAttribute('cx', 122); n.head.setAttribute('cy', y0); n.head.setAttribute('fill', '#dbe5ee');
      n.nose.style.display = 'none';
      // brațul de sus, întins înainte pe podea
      setLine(n.armT[0], [176, y0 + 10], [206, y0 + 44]); setLine(n.armT[1], [206, y0 + 44], [236, y0 + 56]);
      n.armT.forEach((e) => e.setAttribute('stroke', '#dbe5ee')); n.handT.style.display = 'none';
      n.thighT.style.display = clam ? '' : 'none'; n.shinT.style.display = clam ? '' : 'none';
      if (clam) {
        // scoica: ambele picioare îndoite, tălpile lipite; genunchiul de sus se deschide (se ridică spre privitor => coapsa se scurtează și se îngroașă)
        n.legT.style.display = 'none'; n.footT.style.display = 'none';
        const ca = rad(50 * p.lift), hipT = [300, y0 - 2], kn0 = [352, y0 + 42], ank = [412, y0 + 12];
        const knT = [hipT[0] + (kn0[0] - hipT[0]) * Math.cos(ca), hipT[1] + (kn0[1] - hipT[1]) * Math.cos(ca)];
        setLine(n.thighT, hipT, knT); setLine(n.shinT, knT, ank);
        const act = hl.has('legL') || hl.has('legR'), cc = act ? AMBER : '#dbe5ee';
        n.thighT.setAttribute('stroke', cc); n.shinT.setAttribute('stroke', cc);
        n.thighT.setAttribute('stroke-width', (26 * (1 + 0.35 * Math.sin(ca))).toFixed(1));
        n.thighT.parentNode.appendChild(n.thighT); n.thighT.parentNode.appendChild(n.shinT);
        return;
      }
      n.legT.style.display = '';
      // piciorul de sus, întins: ridicat spre privitor => se scurtează și apare mai gros
      const a = rad((add ? 25 : 45) * p.lift), x0 = add ? 312 : 300, len = (add ? 160 : 205) * Math.cos(a), w = (add ? 22 : 26) * (1 + (add ? 0.2 : 0.5) * Math.sin(a));
      setLine(n.legT, [x0, y0 - 2], [x0 + len, y0 - 2 - 6 * Math.sin(a)]);
      n.legT.setAttribute('stroke-width', w.toFixed(1)); n.legT.setAttribute('stroke', (hl.has('legL') || hl.has('legR')) ? AMBER : (add ? '#7d8fa1' : '#dbe5ee'));
      n.footT.style.display = 'none';
      if (add) n.legT.parentNode.insertBefore(n.legT, n.torso); // adducție: piciorul de jos pleacă de sub trunchi, nu trece prin el
      else n.legT.parentNode.appendChild(n.legT);
    },

    drawFront(p) {
      const hl = this.hl, f = this.fr;
      const lean = rad(p.lean), cs = Math.cos(lean), sn = Math.sin(lean);
      const shy = p.hy + 130 * cs, w = 1 + 0.22 * sn;
      const shA = [300 - 46 * w, shy], shB = [300 + 46 * w, shy];
      const colr = (act) => (act ? AMBER : '#dbe5ee');
      const hipA = [278, p.hy - 6], hipB = [322, p.hy - 6];
      const leg = (o, hip, k, a, act) => {
        setLine(o.thigh, hip, k); setLine(o.shin, k, a);
        o.foot.setAttribute('cx', X(a[0])); o.foot.setAttribute('cy', Y(a[1] + (a[1] > 40 ? 0 : -5)));
        const c = colr(act);
        o.thigh.setAttribute('stroke', c); o.shin.setAttribute('stroke', c); o.foot.setAttribute('fill', c);
      };
      leg(f.A, hipA, p.kA, p.aA, hl.has('legL'));
      leg(f.B, hipB, p.kB, p.aB, hl.has('legR'));
      // piciorul care trece peste celălalt se desenează deasupra
      // (în tranziții „top" nu se interpolează: aflăm piciorul încrucișat din cât a trecut glezna peste poziția ei obișnuită)
      const crA = (p.aA[0] - 266) / 60, crB = (334 - p.aB[0]) / 60, crossed = Math.max(crA, crB) > 0.03;
      const topKey = crossed ? (crA >= crB ? 'A' : 'B') : (p.top === 'A' ? 'A' : 'B');
      f.A.g.parentNode.appendChild(f[topKey === 'A' ? 'B' : 'A'].g); f.A.g.parentNode.appendChild(f[topKey].g);
      ['torso', 'neck', 'head', 'nose'].forEach((n) => f.A.g.parentNode.appendChild(f[n]));
      // picioarele (coapsele) vin spre privitor: se desenează peste partea de jos a trunchiului / abdomen (dar sub cap și brațe)
      f.A.g.parentNode.insertBefore(f[topKey === 'A' ? 'B' : 'A'].g, f.neck); f.A.g.parentNode.insertBefore(f[topKey].g, f.neck);
      const tcol = hl.has('back') ? AMBER : '#aebdca';
      f.torso.setAttribute('d', `M278,${Y(p.hy)} L${X(shA[0])},${Y(shA[1])} L${X(shB[0])},${Y(shB[1])} L322,${Y(p.hy)} Z`);
      f.torso.setAttribute('fill', tcol); f.torso.setAttribute('stroke', tcol);
      // capul (opțional): ht = înclinare spre dreapta ecranului (grade), hd = cât coboară capul, hn = rotirea nasului (−1…1, spre stânga ecranului negativ), nd = nasul mai jos (bărbia în jos)
      const ht = rad(p.ht || 0);
      const hc = [300 + 30 * Math.sin(ht), shy + 30 * Math.cos(ht) - 14 * sn - (p.hd || 0)];
      setLine(f.neck, [300, shy], hc);
      f.neck.setAttribute('stroke', hl.has('head') ? AMBER : '#aebdca');
      f.head.setAttribute('r', (L.head * (1 + 0.3 * sn)).toFixed(1));
      f.head.setAttribute('cx', X(hc[0])); f.head.setAttribute('cy', Y(hc[1]));
      f.head.setAttribute('fill', '#cfd9e2');
      f.head.setAttribute('stroke', hl.has('head') ? AMBER : 'none'); f.head.setAttribute('stroke-width', '4');
      f.nose.setAttribute('cx', X(hc[0] + (p.hn || 0) * L.head * 0.85)); f.nose.setAttribute('cy', Y(hc[1] - 5 - (p.nd || 0))); f.nose.setAttribute('fill', '#dbe5ee');
      f.nose.setAttribute('stroke', '#7d8fa1'); f.nose.setAttribute('stroke-width', '1.5');
      // stil de față (încercare): 'dot' = nas rotund, 'oval' = oval al feței, 'line' = linia nasului, 'ear' = urechi + linia nasului
      const st = this.faceStyle || 'oval', R = L.head, hn = p.hn || 0, nd = p.nd || 0, th = Math.asin(Math.max(-1, Math.min(1, hn))) ;
      f.nose.style.display = st === 'dot' ? '' : 'none';
      f.face.style.display = st === 'oval' ? '' : 'none';
      f.nl.style.display = st === 'line' || st === 'ear' ? '' : 'none';
      f.earA.style.display = f.earB.style.display = st === 'ear' ? '' : 'none';
      if (st === 'oval') {
        f.face.setAttribute('cx', X(hc[0] + hn * R * 0.55)); f.face.setAttribute('cy', Y(hc[1] - 2 - nd * 0.35));
        f.face.setAttribute('rx', (R * 0.64 * (1 - 0.3 * Math.abs(hn))).toFixed(1)); f.face.setAttribute('ry', (R * 0.8).toFixed(1));
      }
      if (st === 'line' || st === 'ear') {
        const x = hc[0] + hn * R * 0.8, y0 = hc[1] + 1 - nd, y1 = hc[1] - 8 - nd;
        f.nl.setAttribute('x1', X(x)); f.nl.setAttribute('x2', X(x + hn * 2)); f.nl.setAttribute('y1', Y(y0)); f.nl.setAttribute('y2', Y(y1));
        f.nl.setAttribute('stroke-width', st === 'line' ? '3.2' : '2.6');
      }
      if (st === 'ear') {
        [[f.earA, th + Math.PI / 2], [f.earB, th - Math.PI / 2]].forEach(([e, ang]) => {
          const vis = Math.cos(ang) > 0.08 || true, x = hc[0] + R * Math.sin(ang);
          e.style.display = Math.cos(ang) > 0.05 ? '' : 'none';
          e.setAttribute('cx', X(x)); e.setAttribute('cy', Y(hc[1] - 1 - nd * 0.3));
        });
      }
      ['face', 'nl', 'earA', 'earB'].forEach((n) => f.A.g.parentNode.appendChild(f[n]));
      // săgeată în arc în jurul capului (p.ar: −1 = spre stânga ecranului, +1 = spre dreapta; |ar| = vizibilitatea): arată drumul rotirii
      const ar = p.ar || 0;
      f.arc.style.display = f.arcHead.style.display = Math.abs(ar) > 0.02 ? '' : 'none';
      if (Math.abs(ar) > 0.02) {
        const c0 = [300, 112 + 130 + 30], r0 = 38, sg = ar < 0 ? -1 : 1;
        const pt = (a) => [c0[0] + r0 * Math.cos(rad(a)), c0[1] + r0 * Math.sin(rad(a))];
        // de la bărbie (jos) pe lângă cap spre partea rotirii, până sus-lateral
        const a0 = -80, a1 = sg < 0 ? -215 : 35, pts = [];
        for (let i = 0; i <= 24; i++) pts.push(pt(a0 + (a1 - a0) * i / 24));
        f.arc.setAttribute('d', 'M' + pts.map((q) => X(q[0]) + ',' + Y(q[1])).join(' L'));
        const e = pts[24], q = pts[22], dx = e[0] - q[0], dy = e[1] - q[1], dl = Math.hypot(dx, dy) || 1, ux = dx / dl, uy = dy / dl;
        const tip = [e[0] + ux * 9, e[1] + uy * 9], l1 = [e[0] - uy * 6, e[1] + ux * 6], l2 = [e[0] + uy * 6, e[1] - ux * 6];
        f.arcHead.setAttribute('d', `M${X(tip[0])},${Y(tip[1])} L${X(l1[0])},${Y(l1[1])} L${X(l2[0])},${Y(l2[1])} Z`);
        f.arc.setAttribute('opacity', Math.abs(ar).toFixed(2)); f.arcHead.setAttribute('opacity', Math.abs(ar).toFixed(2));
      }
      ['arc', 'arcHead'].forEach((n) => f.A.g.parentNode.appendChild(f[n]));
      const arm = (segs, hand, root, tgt, s, active, elb) => {
        const q = elb ? { mid: elb, end: tgt } : ik(root, tgt, L.uarm, L.farm, s);
        setLine(segs[0], root, q.mid); setLine(segs[1], q.mid, q.end);
        const c = active ? AMBER : '#dbe5ee';
        segs.forEach((e) => { e.setAttribute('stroke', c); f.A.g.parentNode.appendChild(e); });
        hand.setAttribute('cx', X(q.end[0])); hand.setAttribute('cy', Y(q.end[1])); hand.setAttribute('fill', c);
        f.A.g.parentNode.appendChild(hand);
      };
      arm(f.armA, f.handA, shA, p.hA, p.sA || -1, hl.has('armL'), p.eA);
      arm(f.armB, f.handB, shB, p.hB, p.sB || 1, hl.has('armR'), p.eB);
    },

    drawBack(p) {
      const hl = this.hl, b = this.bk;
      const hy = p.hy;
      const T = bkT(hy, p.lean);
      const tw = Math.cos(rad(p.tw || 0)); // rotația trunchiului: umerii se apropie în proiecție
      const shL = T(-45 * tw, 130), shR = T(45 * tw, 130), nb = T(0, 130);
      const seated = p.seat > 0.5;
      this.bkSeat.style.display = seated ? '' : 'none';
      // picioarele: în picioare (drepte) sau, așezat, gambele care coboară de sub scaun până la podea
      if (seated) {
        setLine(b.legL, [278, 106], [274, 12]);
        setLine(b.legR, [322, 106], [326, 12]);
      } else {
        setLine(b.legL, [278, hy], [272, 9]);
        setLine(b.legR, [322, hy], [328, 9]);
      }
      b.footL.setAttribute('cx', seated ? '271' : '270'); b.footL.setAttribute('cy', Y(seated ? 9 : 8));
      b.footR.setAttribute('cx', seated ? '329' : '330'); b.footR.setAttribute('cy', Y(seated ? 9 : 8));
      [b.legL, b.legR].forEach((e) => e.setAttribute('stroke', '#dbe5ee'));
      [b.footL, b.footR].forEach((e) => e.setAttribute('fill', '#dbe5ee'));
      const tcol = hl.has('back') ? AMBER : '#aebdca';
      b.torso.setAttribute('d', `M278,${Y(hy)} L${X(shL[0])},${Y(shL[1])} L${X(shR[0])},${Y(shR[1])} L322,${Y(hy)} Z`);
      b.torso.setAttribute('fill', tcol); b.torso.setAttribute('stroke', tcol);

      const tr = rad(p.lean + p.tilt);
      const hc = [nb[0] + 31 * Math.sin(tr), nb[1] + 31 * Math.cos(tr)];
      setLine(b.neck, nb, hc);
      b.neck.setAttribute('stroke', hl.has('head') ? AMBER : '#aebdca');
      b.head.setAttribute('cx', X(hc[0])); b.head.setAttribute('cy', Y(hc[1]));
      b.head.setAttribute('fill', '#cfd9e2');
      b.head.setAttribute('stroke', hl.has('head') ? AMBER : 'none');
      b.head.setAttribute('stroke-width', '4');

      const arm = (segs, hand, root, tgt, s, active, kk) => {
        const q = kk ? { mid: kk, end: tgt } : ik(root, tgt, L.uarm, L.farm, s);
        setLine(segs[0], root, q.mid);
        setLine(segs[1], q.mid, q.end);
        const c = active ? AMBER : '#dbe5ee';
        segs.forEach((e) => e.setAttribute('stroke', c));
        hand.setAttribute('cx', X(q.end[0])); hand.setAttribute('cy', Y(q.end[1])); hand.setAttribute('fill', c);
        return q.end;
      };
      const eL = arm(b.armL, b.handL, shL, p.aL, p.sL, hl.has('armL'), p.kL);
      const eR = arm(b.armR, b.handR, shR, p.aR, p.sR, hl.has('armR'), p.kR);
      if (p.stick > 0.5) {
        const vx = eR[0] - eL[0], vy = eR[1] - eL[1], vl = Math.hypot(vx, vy) || 1;
        setLine(b.stick, eL, eR); // bastonul se termină sub palme (palma acoperă capătul ca un dop)
        b.stick.parentNode.insertBefore(b.stick, b.handL); // deasupra brațelor, sub mâini
        b.stick.style.display = '';
      } else b.stick.style.display = 'none';
      // săgeată de rotație în jurul trunchiului (p.ar: ±1 = sensul, |ar| = vizibilitatea)
      const ar = p.ar || 0;
      b.arc.style.display = b.arcHead.style.display = Math.abs(ar) > 0.02 ? '' : 'none';
      if (Math.abs(ar) > 0.02) {
        const c = T(0, 78), rx = 74, ry = 15, sg = ar < 0 ? -1 : 1, pts = [];
        for (let i = 0; i <= 24; i++) { const a = rad(200 + 140 * i / 24 * sg + (sg < 0 ? 140 : 0)); pts.push([c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)]); }
        b.arc.setAttribute('d', 'M' + pts.map((q) => X(q[0]) + ',' + Y(q[1])).join(' L'));
        const e = pts[24], q = pts[22], dx = e[0] - q[0], dy = e[1] - q[1], dl = Math.hypot(dx, dy) || 1, ux = dx / dl, uy = dy / dl;
        const tip = [e[0] + ux * 10, e[1] + uy * 10], l1 = [e[0] - uy * 6, e[1] + ux * 6], l2 = [e[0] + uy * 6, e[1] - ux * 6];
        b.arcHead.setAttribute('d', `M${X(tip[0])},${Y(tip[1])} L${X(l1[0])},${Y(l1[1])} L${X(l2[0])},${Y(l2[1])} Z`);
        b.arc.setAttribute('opacity', Math.abs(ar).toFixed(2)); b.arcHead.setAttribute('opacity', Math.abs(ar).toFixed(2));
        [b.arc, b.arcHead].forEach((e2) => b.arc.parentNode.appendChild(e2));
      }
    },

    /* Întins pe o parte, văzut de sus. m = +1: pe partea stângă, cu fața în jos pe ecran (brațul
     * de sus = cel drept); m = -1: pe partea dreaptă (oglindit). open: 0 = brațele înainte, 1 = deschis. */
    drawLie(p) {
      const hl = this.hl, n = this.ln;
      const y0 = 135, m = p.m >= 0 ? 1 : -1;
      const f = -m; // direcția „în față" pe axa y a ecranului
      const body = '#aebdca';
      setLine(n.torso, [215, y0], [330, y0]);
      n.torso.setAttribute('stroke', hl.has('back') ? AMBER : body);
      const knee = [340, y0 + f * 88];
      setLine(n.thigh, [330, y0], knee);
      setLine(n.shin, knee, [434, knee[1]]);
      setLine(n.foot, [434, knee[1]], [434, knee[1] + f * 20]);
      [n.thigh, n.shin, n.foot].forEach((e) => e.setAttribute('stroke', '#dbe5ee'));
      const ph = Math.PI * p.open; // unghiul brațului de sus: 0 = înainte, π = înapoi
      const cosv = Math.cos(ph);
      n.head.setAttribute('cx', '170'); n.head.setAttribute('cy', Y(y0));
      n.head.setAttribute('fill', '#dbe5ee');
      n.head.setAttribute('stroke', hl.has('head') ? AMBER : 'none'); n.head.setAttribute('stroke-width', '4');
      n.nose.setAttribute('cx', '170'); n.nose.setAttribute('cy', Y(y0 + f * 25 * cosv)); n.nose.setAttribute('fill', '#dbe5ee');
      // brațul de jos rămâne înainte, cel de sus se deschide
      const shB = [218, y0], handB = [224, y0 + f * 130];
      setLine(n.armB, shB, handB);
      n.handB.setAttribute('cx', X(handB[0])); n.handB.setAttribute('cy', Y(handB[1]));
      const handT = [222 + 10 * Math.sin(ph), y0 + f * 130 * cosv];
      setLine(n.armT, [215, y0], handT);
      n.handT.setAttribute('cx', X(handT[0])); n.handT.setAttribute('cy', Y(handT[1]));
      const ct = hl.has('armL') || hl.has('armR') ? AMBER : '#dbe5ee';
      [n.armT].forEach((e) => e.setAttribute('stroke', ct));
      n.handT.setAttribute('fill', ct);
      n.armB.setAttribute('stroke', '#8ea0b2'); n.handB.setAttribute('fill', '#8ea0b2');
    },

    drawSide(p) {
      const hl = this.hl;
      this.side.setAttribute('transform', p.mirror > 0.5 ? 'translate(610,0) scale(-1,1)' : ''); // oglindit: celalaltă parte (stânga/dreapta)
      const th = rad(p.torso);
      const dir = [Math.cos(th), Math.sin(th)];
      const nrm = [dir[1], -dir[0]]; // normala spre „în sus" pentru culcat (spre față)
      const hip = p.hip;
      const sh = [hip[0] + L.torso * dir[0], hip[1] + L.torso * dir[1]];
      const thH = th + rad(p.neckAng); // direcția capului față de gât
      const headDir = [Math.cos(thH), Math.sin(thH)];
      const headC = [sh[0] + L.neck * headDir[0] + p.headDx, sh[1] + L.neck * headDir[1]];

      const vis = (el, v) => { el.setAttribute('opacity', v.toFixed(2)); el.style.display = v < 0.02 ? 'none' : ''; };
      vis(this.chair, p.chair);
      vis(this.chairBack, p.chairBack);
      vis(this.wall, p.wall);
      vis(this.wallFront, p.wallF);
      vis(this.stepEl, p.step);

      // trunchi
      const mid = [(hip[0] + sh[0]) / 2 + nrm[0] * 2 * p.arch, (hip[1] + sh[1]) / 2 + nrm[1] * 2 * p.arch];
      this.torso.setAttribute('d', `M${X(hip[0])},${Y(hip[1])} Q${X(mid[0])},${Y(mid[1])} ${X(sh[0])},${Y(sh[1])}`);
      this.torso.setAttribute('stroke', hl.has('back') ? AMBER : '#aebdca');

      // lumbar lipit de podea / de perete
      setLine(this.glowLine, [hip[0] - 62, 1.5], [hip[0] - 18, 1.5]);
      this.glowLine.setAttribute('opacity', p.glow.toFixed(2));
      this.wallGlow.setAttribute('y1', Y(hip[1] + 8)); this.wallGlow.setAttribute('y2', Y(hip[1] + 70));
      this.wallGlow.setAttribute('opacity', p.wallGlow.toFixed(2));

      // pernă sub cap, rulou sub omoplați
      this.pillow.setAttribute('x', X(headC[0] - 34)); this.pillow.setAttribute('y', Y(14));
      vis(this.pillow, p.pillow);
      this.rollEl.setAttribute('cx', X(sh[0] + 16)); this.rollEl.setAttribute('cy', Y(12));
      vis(this.rollEl, p.roll);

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
      const fr = rad(p.footRot);

      const drawLeg = (obj, spec, side, active) => {
        // glezna, genunchiul și laba nu coboară sub podea (restricții continue, fără salturi): glezna ≥ 9, genunchiul ≥ 12,5 (grosimea coapsei), laba ≥ 7
        const sp = !spec.k && spec.t[1] < 9 ? Object.assign({}, spec, { t: [spec.t[0], 9] }) : spec;
        let r = solve(hip, sp, L.thigh, L.shin);
        // genunchiul se ridică la nivelul podelei (aceeași parte a liniei șold–gleznă); ponderea w crește lin cu adâncimea intrării în podea și cu înclinarea coapsei,
        // ca să nu sară dintr-o parte în alta când coapsa e aproape verticală și intrarea e mică (patru labe)
        if (!spec.k && r.mid[1] < 12.5 && Math.abs(hip[1] - 12.5) < L.thigh) {
          const dxk0 = r.mid[0] - hip[0], dy = hip[1] - 12.5, dxk = Math.sqrt(L.thigh * L.thigh - dy * dy);
          const smooth = (x) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
          const w = Math.max(smooth((Math.abs(dxk0) - 15) / 20), smooth((12.5 - r.mid[1] - 3) / 10));
          if (w > 0) {
            const cr = (kx0) => (r.end[0] - hip[0]) * (12.5 - hip[1]) - (r.end[1] - hip[1]) * (kx0 - hip[0]);
            const side0 = (r.end[0] - hip[0]) * (r.mid[1] - hip[1]) - (r.end[1] - hip[1]) * (r.mid[0] - hip[0]);
            const cR = cr(hip[0] + dxk), cL = cr(hip[0] - dxk);
            const kx1 = Math.sign(cR) !== Math.sign(cL) ? (Math.sign(cR) === Math.sign(side0) ? hip[0] + dxk : hip[0] - dxk)
              : (Math.abs(r.mid[0] - (hip[0] + dxk)) <= Math.abs(r.mid[0] - (hip[0] - dxk)) ? hip[0] + dxk : hip[0] - dxk);
            const knee = [r.mid[0] + (kx1 - r.mid[0]) * w, r.mid[1] + (12.5 - r.mid[1]) * w];
            const ex = r.end[0] - knee[0], ey = r.end[1] - knee[1], el = Math.hypot(ex, ey) || 1;
            r = { mid: knee, end: [knee[0] + (ex / el) * L.shin, knee[1] + (ey / el) * L.shin] };
          }
        }
        const sx = r.end[0] - r.mid[0], sy = r.end[1] - r.mid[1], sl = Math.hypot(sx, sy) || 1;
        const ux = sx / sl, uy = sy / sl;
        const fx = ux * Math.cos(fr) - uy * Math.sin(fr), fy = ux * Math.sin(fr) + uy * Math.cos(fr);
        let toe = [r.end[0] + fx * L.foot, r.end[1] + fy * L.foot];
        if (spec.toeW) { // direcție dată pentru laba (se amestecă lin cu direcția obișnuită)
          const t0 = Math.atan2(fy, fx);
          let dd = rad(spec.toeAng) - t0;
          while (dd > Math.PI) dd -= 2 * Math.PI;
          while (dd < -Math.PI) dd += 2 * Math.PI;
          const t1 = t0 + dd * Math.min(1, spec.toeW);
          toe = [r.end[0] + Math.cos(t1) * L.foot, r.end[1] + Math.sin(t1) * L.foot];
        }
        if (!spec.k && toe[1] < 7) { // laba nu trece prin podea: se ridică la nivelul podelei, păstrându-și lungimea
          const ddy = 7 - r.end[1], ddx = Math.sqrt(Math.max(0, L.foot * L.foot - ddy * ddy));
          toe = [r.end[0] + (p.footRot === 0 ? -p.faceSign : (fx >= 0 ? 1 : -1)) * ddx, 7]; // la patru labe / șezut pe călcâie laba stă cu vârful spre înapoi (partea opusă privirii)
        }
        setLine(obj.segs[0], hip, r.mid);
        setLine(obj.segs[1], r.mid, r.end);
        setLine(obj.segs[2], r.end, toe);
        const c = col(side, active);
        obj.segs.forEach((s) => s.setAttribute('stroke', c));
        return r.end;
      };
      const drawArm =(obj, spec, side, active, hand) => {
        // mâna nu coboară sub podea (la tranziții, ex. din patru labe în șezut pe călcâie, arcul mâinii trecea prin podea): țintă cel puțin la raza mâinii
        const sp = !spec.k && spec.t[1] < 7.5 ? Object.assign({}, spec, { t: [spec.t[0], 7.5] }) : spec;
        const r = solve(sh, sp, L.uarm, L.farm);
        setLine(obj.segs[0], sh, r.mid);
        setLine(obj.segs[1], r.mid, r.end);
        const c = col(side, active);
        obj.segs.forEach((s) => s.setAttribute('stroke', c));
        hand.setAttribute('cx', X(r.end[0])); hand.setAttribute('cy', Y(r.end[1]));
        hand.setAttribute('fill', c);
        return r.end;
      };
      // Culcat pe spate cu capul la stânga, spre privitor este partea DREAPTĂ a persoanei (flipLR):
      // membrul stâng („legL"/„armL" din date) se desenează atunci în planul îndepărtat.
      const fl = p.flipLR > 0.5;
      const eLegFar = drawLeg(this.legR, fl ? p.legL : p.legR, 'far', hl.has(fl ? 'legL' : 'legR'));
      const eLegNear = drawLeg(this.legL, fl ? p.legR : p.legL, 'near', hl.has(fl ? 'legR' : 'legL'));
      drawArm(this.armR, fl ? p.armL : p.armR, 'far', hl.has(fl ? 'armL' : 'armR'), this.hands.R);
      const eL = drawArm(this.armL, fl ? p.armR : p.armL, 'near', hl.has(fl ? 'armR' : 'armL'), this.hands.L);
      // banda elastică: de la mâini la piciorul care împinge (band: 1 = piciorul „L" din cod, 2 = „R")
      if (p.band > 0.5) {
        setLine(this.bandLine, eL, p.band < 1.5 ? eLegNear : eLegFar);
        this.bandLine.style.display = '';
      } else this.bandLine.style.display = 'none';
      // genunchiul apăsat pe podea (contracția cvadricepsului)
      setLine(this.kneeGlow, [hip[0] + 82, 1.5], [hip[0] + 128, 1.5]);
      this.kneeGlow.setAttribute('opacity', p.kglow.toFixed(2));
      // bastonul, văzut din lateral, apare ca o secțiune circulară în mâini
      if (p.stick > 0.5) {
        this.stickDot.setAttribute('cx', X(eL[0])); this.stickDot.setAttribute('cy', Y(eL[1]));
        this.stickDot.style.display = '';
      } else this.stickDot.style.display = 'none';
    }
  };

  global.Figure = Figure;
})(window);
