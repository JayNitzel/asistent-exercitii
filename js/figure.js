/* Manechin animat (vedere laterală) desenat în SVG.
 * Coordonate: x spre dreapta, y în sus (0 = podeaua). Capul e la stânga, picioarele la dreapta.
 * Membrele sunt rezolvate cu IK pe două segmente; pozele sunt interpolate între ele. */
(function (global) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const FLOOR = 260; // y svg al podelei
  const L = { thigh: 100, shin: 100, torso: 130, neck: 31, uarm: 70, farm: 64, head: 19, foot: 22 };
  const HIP = [320, 17], SH = [190, 17];
  const rh = (dx, dy) => [HIP[0] + dx, HIP[1] + dy];
  const rs = (dx, dy) => [SH[0] + dx, SH[1] + dy];
  const leg = (t) => ({ t, s: 1 });
  const arm = (t, s) => ({ t, s });

  const VIEWS = {
    supine: '35 138 540 132',
    seated: '235 -42 300 312'
  };

  const supine = (o) => Object.assign({
    view: 'supine', hip: HIP, torso: 180, arch: 6, glow: 0, chair: 0,
    legL: leg(rh(201, -6)), legR: leg(rh(200, -2)),
    armL: arm(rs(135, -8), 1), armR: arm(rs(134, -3), 1)
  }, o);

  const seated = (o) => Object.assign({
    view: 'seated', hip: [300, 112], torso: 90, arch: 0, glow: 0, chair: 1,
    legL: leg([402, 9]), legR: leg([396, 9]),
    armL: arm([304, 108], 1), armR: arm([298, 108], 1)
  }, o);

  const kneeA = rh(30, 43), kneeB = rh(44, 60);
  const hookLegs = { legL: leg(rh(100, -6)), legR: leg(rh(106, -4)) };
  const neckArms = { armL: arm(rs(-62, 12), -1), armR: arm(rs(-56, 9), -1) };
  const overheadArms = { armL: arm(rs(-135, -8), -1), armR: arm(rs(-134, -3), -1) };

  const POSES = {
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
    seatedBent: seated({
      torso: -15,
      armL: arm([498, 6], 1), armR: arm([484, 6], 1)
    })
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

  const Figure = {
    poses: POSES,
    init(svg, now) {
      this.svg = svg;
      this.now = now || (() => performance.now());
      this.anim = null;
      this.hl = new Set();
      svg.innerHTML = '';
      const g = (cls) => mk('g', { class: cls }, svg);
      const bg = g('bg');
      mk('rect', { x: -200, y: FLOOR, width: 1400, height: 40, fill: '#1c2a3a' }, bg);
      mk('line', { x1: -200, y1: FLOOR, x2: 1200, y2: FLOOR, stroke: '#32465c', 'stroke-width': 3 }, bg);

      // scaun (vizibil doar în poza așezat)
      const chair = this.chair = g('chair');
      const cc = { stroke: '#4a5f74', 'stroke-linecap': 'round' };
      mk('line', Object.assign({ x1: 258, y1: Y(100), x2: 258, y2: Y(215), 'stroke-width': 9 }, cc), chair); // spătar
      mk('line', Object.assign({ x1: 262, y1: Y(95), x2: 262, y2: Y(0), 'stroke-width': 8 }, cc), chair);
      mk('line', Object.assign({ x1: 340, y1: Y(95), x2: 340, y2: Y(0), 'stroke-width': 8 }, cc), chair);
      mk('line', Object.assign({ x1: 254, y1: Y(96), x2: 350, y2: Y(96), 'stroke-width': 12 }, cc), chair);

      const limb = (parent, widths) => ({
        segs: widths.map((w) => mk('line', { 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent))
      });
      const armR = (this.armR = limb(g('armR'), [13, 11]));
      const legR = (this.legR = limb(g('legR'), [24, 18, 14]));
      this.torso = mk('path', { fill: 'none', 'stroke-width': 32, 'stroke-linecap': 'round' }, g('torso'));
      this.glowLine = mk('line', { stroke: '#ffb020', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0 }, svg);
      const legL = (this.legL = limb(g('legL'), [24, 18, 14]));
      const headG = g('head');
      this.head = mk('circle', { r: L.head }, headG);
      this.nose = mk('circle', { r: 4.5 }, headG);
      const armL = (this.armL = limb(g('armL'), [13, 11]));
      this.hands = {
        L: mk('circle', { r: 7.5 }, armL.segs[0].parentNode),
        R: mk('circle', { r: 6.5 }, armR.segs[0].parentNode)
      };
      this.set('flat');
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
      const p = this.cur, hl = this.hl;
      const th = (p.torso * Math.PI) / 180;
      const dir = [Math.cos(th), Math.sin(th)];
      const nrm = [dir[1], -dir[0]]; // normala spre față (anterior)
      const hip = p.hip;
      const sh = [hip[0] + L.torso * dir[0], hip[1] + L.torso * dir[1]];
      const headC = [sh[0] + L.neck * dir[0], sh[1] + L.neck * dir[1]];

      this.chair.setAttribute('opacity', p.chair.toFixed(2));
      this.chair.style.display = p.chair < 0.02 ? 'none' : '';

      // trunchi
      const mid = [(hip[0] + sh[0]) / 2 + nrm[0] * 2 * p.arch, (hip[1] + sh[1]) / 2 + nrm[1] * 2 * p.arch];
      this.torso.setAttribute('d', `M${X(hip[0])},${Y(hip[1])} Q${X(mid[0])},${Y(mid[1])} ${X(sh[0])},${Y(sh[1])}`);
      this.torso.setAttribute('stroke', hl.has('back') ? '#ffb020' : '#aebdca');

      // lumbar lipit de podea
      const g0 = [hip[0] - 62, 1.5], g1 = [hip[0] - 18, 1.5];
      setLine(this.glowLine, g0, g1);
      this.glowLine.setAttribute('opacity', p.glow.toFixed(2));

      // cap
      this.head.setAttribute('cx', X(headC[0])); this.head.setAttribute('cy', Y(headC[1] + (p.view === 'supine' ? 2 : 0)));
      const nose = [headC[0] + nrm[0] * (L.head + 1), headC[1] + nrm[1] * (L.head + 1)];
      this.nose.setAttribute('cx', X(nose[0])); this.nose.setAttribute('cy', Y(nose[1]));
      this.head.setAttribute('fill', '#dbe5ee'); this.nose.setAttribute('fill', '#dbe5ee');

      const col = (side, active) => (active ? '#ffb020' : side === 'near' ? '#dbe5ee' : '#6c7d8f');

      const drawLeg = (obj, spec, side, active) => {
        const r = ik(hip, spec.t, L.thigh, L.shin, spec.s);
        const sx = r.end[0] - r.mid[0], sy = r.end[1] - r.mid[1], sl = Math.hypot(sx, sy) || 1;
        const toe = [r.end[0] + (-sy / sl) * L.foot, r.end[1] + (sx / sl) * L.foot];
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
      };
      drawLeg(this.legR, p.legR, 'far', hl.has('legR'));
      drawLeg(this.legL, p.legL, 'near', hl.has('legL'));
      drawArm(this.armR, p.armR, 'far', hl.has('armR'), this.hands.R);
      drawArm(this.armL, p.armL, 'near', hl.has('armL'), this.hands.L);
    }
  };

  global.Figure = Figure;
})(window);
