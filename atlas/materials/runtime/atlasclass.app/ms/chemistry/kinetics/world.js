// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for every plot and energy profile; atoms from the molecules kit for collisions
// and mechanisms; boxes of wandering particles for concentrations. Red marks the thing that matters on the page.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region, V } from '../kit.js';
import { part, box, lines, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { atom } from '../molecules.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { decay: 0, initial: 30, plots: 60, pairs: 92, collide: 118, profile: 146, mech: 174, pre: 202, multi: 228, cat: 254 };
export const MB_Y = -6.8;                       // the Maxwell–Boltzmann board, below the collision
const GREY = COLOR.lo, RED = COLOR.red;

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// a thin dashed line between two world points, moved with .set(a, b)
function guide(parent, color = COLOR.mid) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.08 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); };
  return l;
}
const dashed = (parent, a, b, color) => guide(parent, color).set(a, b);
// box edges in ink lines: a closed container of half-sizes h around c
function crate(parent, c, [hx, hy, hz]) {
  const e = [];
  for (const [a, b] of [[[-1, -1, -1], [1, -1, -1]], [[-1, 1, -1], [1, 1, -1]], [[-1, -1, 1], [1, -1, 1]], [[-1, 1, 1], [1, 1, 1]],
    [[-1, -1, -1], [-1, 1, -1]], [[1, -1, -1], [1, 1, -1]], [[-1, -1, 1], [-1, 1, 1]], [[1, -1, 1], [1, 1, 1]],
    [[-1, -1, -1], [-1, -1, 1]], [[1, -1, -1], [1, -1, 1]], [[-1, 1, -1], [-1, 1, 1]], [[1, 1, -1], [1, 1, 1]]])
    e.push(c.x + a[0] * hx, c.y + a[1] * hy, c.z + a[2] * hz, c.x + b[0] * hx, c.y + b[1] * hy, c.z + b[2] * hz);
  lines(parent, e, COLOR.axis);
  part(parent, box(2 * hx, 0.04, 2 * hz, 0.01), { pal: 'board', tone: 'faint', pos: [c.x, c.y - hy - 0.03, c.z] });
}
const ballGeo = new Map();
const ball = (parent, r, pal, name) => {
  const m = part(parent, ballGeo.get(r) ?? ballGeo.set(r, new THREE.SphereGeometry(r, 20, 14)).get(r), { pal, tone: 'mid', name });
  m.userData.home = null; return m;
};
// a tangent of world half-length `half` through math (x, y) with slope s on board B (units may differ per axis)
function tangent(B, m, x, y, s, half, lift = 0.07) {
  const d = half / Math.hypot(B.ux, s * B.uy);
  setRod(m, B.P(x - d, y - s * d, lift), B.P(x + d, y + s * d, lift));
}
// the point on an energy profile at x, lifted off the curve along its normal by r (a ball resting on it)
const nrm = V();
function onCurve(B, f, x, r, out) {
  const h = 1e-3, sw = (f(x + h) - f(x - h)) / (2 * h) * B.uy / B.ux;
  nrm.set(-sw, 1, 0).normalize();
  return out.copy(B.P(x, f(x), 0.08)).addScaledVector(nrm, r);
}
// keyframes: times[k] and poses[k][i] = [x, y]; positions eased between keys, written to out[i] = [x, y]
function keyed(times, poses) {
  return (t, out) => {
    let k = 0; while (k < times.length - 2 && t > times[k + 1]) k++;
    const u = M.smooth((t - times[k]) / (times[k + 1] - times[k])), a = poses[k], b = poses[k + 1];
    for (let i = 0; i < a.length; i++) { out[i][0] = a[i][0] + (b[i][0] - a[i][0]) * u; out[i][1] = a[i][1] + (b[i][1] - a[i][1]) * u; }
    return out;
  };
}
const ang = ([x, y], r, d) => [x + r * Math.cos(d * Math.PI / 180), y + r * Math.sin(d * Math.PI / 180)];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const tmp = V(), tmp2 = V();

  // ---------- opener, 5.1: 2 N2O5 → 4 NO2 + O2 in a box, and the concentrations on graph paper ----------
  {
    const BX = V(ST.decay - 6.2, 3.1, 0), HB = [2.3, 2.7, 1.3];
    const bx = asm('box', root, { title: "Campuran tindak balas", sub: "2 N₂O₅ → 4 NO₂ + O₂, satu bola bagi setiap molekul" });
    crate(bx, BX, HB);
    const n = M.DECAY.n, wa = V();
    const reac = Array.from({ length: n }, (_, i) => ({ m: ball(bx, 0.21, 'ink', 'N₂O₅'), life: M.lifeOf((i * 7) % n) }));
    const prod = [];
    reac.forEach((r, i) => {
      for (let j = 0; j < 2; j++) prod.push({ m: ball(bx, 0.15, 'blue', 'NO₂'), parent: i, id: 100 + 2 * i + j });
      if (i % 2 === 0) prod.push({ m: ball(bx, 0.16, 'dark', 'O₂'), parent: i, id: 300 + i });
    });
    const legend = [['ink', 0.21, "N<sub>2</sub>O<sub>5</sub>"], ['blue', 0.15, "NO<sub>2</sub>"], ['dark', 0.16, "O<sub>2</sub>"]];
    legend.forEach(([pal, r, html], k) => {
      const p = V(BX.x - 1.9 + k * 1.6, BX.y - HB[1] - 0.75, 0);
      const m = ball(bx, r, pal, "Kekunci"); m.position.copy(p);
      labels.push(mark(html, () => p.clone().add(V(0.8, 0, 0))));
    });
    const inBox = (out, id, c) => M.wander(out, id, c, HB[0] - 0.3, HB[1] - 0.3, HB[2] - 0.3, 1.6).add(BX);

    const B = graphBoard(root, { at: [ST.decay - 1.8, 0, 0], x: [0, 4000], y: [0, 0.2], unit: [0.002, 30], grid: [500, 0.02], ticks: [1000, 0.04] });
    const ra = asm('reactant', root, { title: "[N₂O₅]", sub: "menurun, semakin perlahan" });
    const ca = liveCurve(B, ra, { pal: 'ink', r: 0.04, name: "[N₂O₅]" });
    const pr = asm('products', root, { title: "[NO₂] dan [O₂]", sub: "meningkat, dengan nisbah 4 : 1" });
    const cn = liveCurve(B, pr, { pal: 'blue', r: 0.035, name: "[NO₂]" }), co = liveCurve(B, pr, { pal: 'dark', r: 0.03, name: "[O₂]" });
    const tg = asm('tangent', root, { title: "Kadar seketika", sub: "kecerunan tangen kepada [N₂O₅] melawan t" });
    const tl = rod(tg, { r: 0.035, name: "Tangen" }), tp = dot(tg, { pal: 'red', r: 0.12, name: "Sekarang" });
    let t = 0;
    labels.push(...B.tickLabels({ xName: "<i>t</i> (s)", yName: "kepekatan (M)" }),
      mark("[N<sub>2</sub>O<sub>5</sub>]", () => B.P(380, M.A(380) + 0.014)),
      mark("[NO<sub>2</sub>]", () => t > 2600 ? B.P(2600, M.NO2(2600) + 0.014) : null),
      mark("[O<sub>2</sub>]", () => t > 3000 ? B.P(3200, M.O2(3200) + 0.012) : null));
    ups.push(s => {
      const c = M.clk(s, 'decay'); t = M.decayT(c);
      const cyc = M.DECAY.run + M.DECAY.rest, cc = c % cyc, c0 = c - cc;
      for (const r of reac) { r.m.visible = r.life > t; if (r.m.visible) inBox(r.m.position, reac.indexOf(r), c); }
      for (const p of prod) {
        const life = reac[p.parent].life, ci = life / M.DECAY.tmax * M.DECAY.run;
        p.m.visible = life <= t;
        if (!p.m.visible) continue;
        // born where its parent was, drifting off on its own path
        inBox(wa, p.parent, c0 + ci); inBox(p.m.position, p.id, c0 + ci);
        wa.sub(p.m.position);
        inBox(p.m.position, p.id, c).addScaledVector(wa, Math.exp(-(cc - ci) / 0.7));
      }
      const te = Math.max(t, 1);
      ca.set(M.A, 0, te); cn.set(M.NO2, 0, te); co.set(M.O2, 0, te);
      tangent(B, tl, t, M.A(t), -M.useRate(t), 1.7); putAt(B, tp, t, M.A(t), 0.1);
    });
  }

  // ---------- 5.2 the method of initial rates: [O2] in three trials, and the rate of each now ----------
  {
    const B = graphBoard(root, { at: [ST.initial - 5.2, 0, 0], x: [0, 0.5], y: [0, 20], unit: [14, 0.3], grid: [0.05, 2], ticks: [0.1, 5] });
    const pals = ['ink', 'red', 'blue'];
    const tr = asm('trials', root, { title: "Tiga percubaan", sub: "[O₂] melawan masa, daripada tiga campuran awal" });
    const cs = pals.map((pal, i) => liveCurve(B, tr, { pal, r: 0.04, name: `Percubaan ${i + 1}` }));
    const ends = pals.map((pal, i) => dot(tr, { pal, r: 0.1, name: `Percubaan ${i + 1}, sekarang` }));
    const tg = asm('tangents0', root, { title: "Kecerunan awal", sub: "tangen pada t = 0: kadar awal" });
    M.INIT.trials.forEach(([, o2], i) => {
      const s = -M.RATES0[i] * 1000, t1 = Math.min(0.2, o2 * 1000 / -s * 0.8);
      setRod(rod(tg, { r: 0.016, pal: pals[i], name: `Kecerunan awal, percubaan ${i + 1}` }), B.P(0, o2 * 1000, 0.06), B.P(t1, o2 * 1000 + s * t1, 0.06));
    });
    const R = graphBoard(root, { at: [ST.initial + 4.2, 0, 0], x: [0, 3], y: [0, 30], unit: [1.3, 0.2], grid: [0, 5], ticks: [1, 10] });
    const br = asm('bars', root, { title: "Kadar sekarang", sub: "k[NO]²[O₂] dalam setiap percubaan; garis menandakan kadar awalnya" });
    const unit = new THREE.BoxGeometry(1, 1, 1);
    const bars = pals.map((pal, i) => { const m = part(br, unit, { pal, tone: 'hi', name: `Kadar, percubaan ${i + 1}` }); m.userData.home = null; return m; });
    const seg = [];
    M.RATES0.forEach((r, i) => { const a = R.P(i + 0.2, r * 1000, 0.2), b = R.P(i + 0.8, r * 1000, 0.2); seg.push(...a.toArray(), ...b.toArray()); });
    lines(br, seg, COLOR.ink);
    let t = 0;
    labels.push(...B.tickLabels({ xName: "<i>t</i> (s)", yName: "[O<sub>2</sub>] (10<sup>−3</sup> M)" }),
      ...R.tickLabels({ xTicks: false, xName: '', yName: "kadar (10<sup>−3</sup> M/s)" }),
      ...[0, 1, 2].map(i => mark(`${i + 1}`, () => R.P(i + 0.5, 0).add(V(0, -0.3, 0)))),
      mark('trial', () => R.P(1.5, 0).add(V(0, -0.75, 0)), 'axis'),
      ...[0, 1, 2].map(i => mark(`${i + 1}`, () => B.P(0.012, M.INIT.trials[i][1] * 1000 + (i === 1 ? -1.4 : 1.1)))));
    ups.push(s => {
      t = M.initT(M.clk(s, 'initial'));
      const te = Math.max(t, 1e-3);
      M.INIT.trials.forEach(([no0, o20], i) => {
        cs[i].set(x => M.o2At(i, x) * 1000, 0, te); putAt(B, ends[i], t, M.o2At(i, t) * 1000, 0.1);
        const o = M.o2At(i, t), no = no0 - 2 * (o20 - o), r = M.INIT.k * no * no * o * 1000;
        bars[i].scale.set(0.6 * R.ux, Math.max(r * R.uy, 0.01), 0.3); bars[i].position.copy(R.P(i + 0.5, r / 2, 0.15));
      });
    });
  }

  // ---------- 5.3 one first-order decay, three ways: [A], ln[A] and 1/[A] against t ----------
  {
    const ux = 0.00125, boards = [
      { key: 'aplot', y: [0, 0.1], uy: 50, grid: 0.01, tick: 0.02, f: M.A, name: "[A] (M)", title: "[A] melawan t", sub: "melengkung: satu pereputan" },
      { key: 'lnplot', y: [-5.5, -2], uy: 5 / 3.5, grid: 0.5, tick: 1, f: t => Math.log(M.A(t)), name: "ln[A]", title: "ln[A] melawan t", sub: "lurus: tertib pertama, kecerunan −k" },
      { key: 'invplot', y: [0, 170], uy: 5 / 170, grid: 10, tick: 50, f: t => 1 / M.A(t), name: "1/[A] (M<sup>−1</sup>)", title: "1/[A] melawan t", sub: "melengkung: bukan tertib kedua" },
    ];
    const dots = [];
    boards.forEach((d, k) => {
      const B = graphBoard(root, { at: [ST.plots - 9.6 + k * 7.1, -d.y[0] * d.uy, 0], x: [0, 4000], y: d.y, unit: [ux, d.uy], grid: [500, d.grid], ticks: [1000, d.tick] });
      const g = asm(d.key, root, { title: d.title, sub: d.sub });
      curve(B, g, d.f, 0, 4000, { r: 0.04, pal: d.key === 'lnplot' ? 'red' : 'ink' });
      for (const [t] of M.DTABLE) putAt(B, dot(g, { r: 0.08, name: `t = ${t} s` }), t, d.f(t), 0.08);
      dots.push([B, d.f, dot(g, { pal: d.key === 'lnplot' ? 'ink' : 'red', r: 0.13, name: "Sekarang" })]);
      labels.push(...B.tickLabels({ xName: "<i>t</i> (s)", yName: d.name }), mark(d.title.replace(/ t$/, ' <i>t</i>'), () => B.P(0, d.y[1]).add(V(0.1, 0.75, 0)), 'board'));
      if (k === 0) {   // half-lives: each halves what is left
        const seg = [];
        for (let h = 1; h <= 3; h++) { const a = M.DECAY.A0 / 2 ** h, t = h * M.DECAY.half; seg.push(...B.P(0, a, 0.01).toArray(), ...B.P(t, a, 0.01).toArray(), ...B.P(t, a, 0.01).toArray(), ...B.P(t, 0, 0.01).toArray()); }
        lines(g, seg, COLOR.mid);
        labels.push(...[1, 2, 3].map(h => mark(`<i>t</i><sub>½</sub>${h > 1 ? '×' + h : ''}`, () => B.P(h * M.DECAY.half + 120, M.DECAY.A0 / 2 ** h + 0.0045))));
      }
    });
    ups.push(s => { const t = M.plotsT(M.clk(s, 'plots')); for (const [B, f, m] of dots) putAt(B, m, t, f(t), 0.12); });
  }

  // ---------- 5.4 two boxes: every A–B pair is a possible collision; pairs that meet light red ----------
  {
    const H = [2.1, 2.1, 1.1];
    [['pairsL', M.PAIRS.left, -3.1], ['pairsR', M.PAIRS.right, 3.1]].forEach(([key, [na, nb], dx]) => {
      const c = V(ST.pairs + dx, 2.6, 0);
      const g = asm(key, root, { title: `${na} A dan ${nb} B`, sub: `${na * nb} pasangan A–B yang boleh berlanggar` });
      crate(g, c, H);
      const As = Array.from({ length: na }, () => ball(g, 0.24, 'blue', 'A')), Bs = Array.from({ length: nb }, () => ball(g, 0.24, 'ink', 'B'));
      const np = na * nb, pos = new Float32Array(np * 6), col = new Float32Array(np * 6);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const ls = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ vertexColors: true }));
      ls.userData = { noEdge: true }; ls.frustumCulled = false; g.add(ls);
      const grey = new THREE.Color(GREY), red = new THREE.Color(RED);
      let meet = 0;
      labels.push(mark(`${na} A, ${nb} B: ${na} × ${nb} = ${na * nb} pasangan`, () => c.clone().add(V(0, H[1] + 0.6, 0)), 'board'),
        live(() => c.clone().add(V(0, -H[1] - 0.55, 0)), () => `bertemu sekarang: ${meet}`));
      const seed = dx < 0 ? 0 : 40;
      ups.push(s => {
        const t = M.clk(s, 'pairs');
        As.forEach((m, i) => M.wander(m.position, seed + i, t, H[0] - 0.3, H[1] - 0.3, H[2] - 0.3, 2.2).add(c));
        Bs.forEach((m, i) => M.wander(m.position, seed + 20 + i, t, H[0] - 0.3, H[1] - 0.3, H[2] - 0.3, 2.2).add(c));
        meet = 0;
        let k = 0;
        for (const a of As) for (const b of Bs) {
          const close = a.position.distanceTo(b.position) < M.PAIRS.near; if (close) meet++;
          pos.set([a.position.x, a.position.y, a.position.z, b.position.x, b.position.y, b.position.z], k * 6);
          const cl = close ? red : grey; col.set([cl.r, cl.g, cl.b, cl.r, cl.g, cl.b], k * 6); k++;
        }
        geo.attributes.position.needsUpdate = geo.attributes.color.needsUpdate = true;
      });
    });
  }

  // ---------- 5.5 NO + O3 → NO2 + O2: three tries; below, the Maxwell–Boltzmann distribution ----------
  {
    const S = 1.6, Y0 = 2.6, W = ([x, y], out) => out.set(ST.collide + x * S, Y0 + y * S, 0);
    const O3 = [[0, 0.3], [-1.091, -0.369], [1.091, -0.369]], yl = -0.369;
    // atoms in order: O (centre of O3), O, O (the one NO takes), N, O (of NO)
    const nLead = (d, th = 0) => { const N = [1.091 + d, yl]; return [...O3, N, ang(N, 1.15, th)]; };
    const oLead = (d, th = 0) => { const On = [1.091 + d, yl]; return [...O3, ang(On, 1.15, th), On]; };
    const made = (dx, dy, ox) => { const N = [2.5 + dx, -0.55 + dy], Oc = [-0.15 - ox, 0.3]; return [Oc, ang(Oc, 1.21, -150), ang(N, 1.2, 180), N, ang(N, 1.2, 46)]; };
    const tries = {
      wrong: { play: keyed([0, 1.5, 2.2, 4.5], [oLead(5.5), oLead(1.3), oLead(1.9, 18), oLead(6.2, 70)]), hit: 1.5 },
      slow: { play: keyed([0, 2.4, 4.5], [nLead(4.4), nLead(2.1), nLead(5.0)]), hit: 2.4 },
      good: { play: keyed([0, 1.2, 1.7, 4.5], [nLead(5.5), nLead(1.35), made(0, 0, 0), made(3.6, 0.5, 3.4)]), hit: 1.2, swap: 1.45 },
    };
    const o3g = asm('o3', root, { title: "Ozon, O₃", sub: "sasaran" }), nog = asm('no', root, { title: "Nitrogen monoksida, NO", sub: "peluru: anak panahnya ialah halajunya" });
    const atoms = [atom(o3g, 'O', [0, 0, 0], { name: 'O' }), atom(o3g, 'O', [0, 0, 0], { name: 'O' }), atom(o3g, 'O', [0, 0, 0], { name: 'O' }),
      atom(nog, 'N', [0, 0, 0], { name: 'N' }), atom(nog, 'O', [0, 0, 0], { name: 'O' })];
    for (const a of atoms) a.userData.home = null;
    const bonds = [[0, 1, o3g, () => true], [0, 2, o3g, (k, t) => !(k === 'good' && t > tries.good.swap)], [3, 4, nog, () => true], [3, 2, nog, (k, t) => k === 'good' && t > tries.good.swap]]
      .map(([i, j, g, on]) => ({ i, j, on, m: rod(g, { r: 0.08, pal: 'dark', tone: 'lo', name: "Ikatan" }) }));
    const vel = arrow(nog, 'red', { r: 0.05, head: 0.3, headR: 0.15, name: "Halaju" });
    const pose = Array.from({ length: 5 }, () => [0, 0]), pose2 = Array.from({ length: 5 }, () => [0, 0]), wp = atoms.map(() => V());
    const words = { wrong: "orientasi salah: hujung O dahulu, ia melantun", slow: "orientasi betul, tenaga terlalu sedikit: ia melantun", good: "orientasi betul, tenaga mencukupi: O dipindahkan" };
    let tryNow = { kind: 'wrong', u: 0 };
    labels.push(live(() => V(ST.collide, Y0 + 3.2, 0), () => words[tryNow.kind], 'board'),
      mark("O<sub>3</sub>", () => tryNow.kind !== 'good' || tryNow.u * M.COLL.each < 1.5 ? V(ST.collide - 1.4, Y0 + 1.2, 0) : null));
    ups.push(s => {
      const c = M.clk(s, 'collide'); tryNow = M.collTry(c);
      const T = tries[tryNow.kind], t = tryNow.u * M.COLL.each, fade = M.smooth(t / 0.3) * M.smooth((M.COLL.each - t) / 0.3);
      T.play(t, pose); T.play(t + 0.05, pose2);
      atoms.forEach((a, i) => { W(pose[i], a.position); wp[i].copy(a.position); a.scale.setScalar(Math.max(fade, 1e-3)); });
      for (const b of bonds) { b.m.visible = b.on(tryNow.kind, t); if (b.m.visible) setRod(b.m, wp[b.i], wp[b.j]); if (b.m.visible) b.m.scale.x = b.m.scale.z = Math.max(fade, 1e-3); }
      // velocity of NO's centre, drawn from its far end until the hit
      tmp.set((pose2[3][0] + pose2[4][0] - pose[3][0] - pose[4][0]) / 2, 0, 0).multiplyScalar(S / 0.05 * 0.32);
      const back = wp[3].x > wp[4].x ? wp[3] : wp[4];
      setArrow(vel, tmp2.copy(back).add(V(0.35, 0, 0)), tmp, t < T.hit && fade > 0.5 ? 1 : 0);
    });

    // the Maxwell–Boltzmann distribution, its temperature sweeping 300 ↔ 400 K
    const B = graphBoard(root, { at: [ST.collide - 4.2, MB_Y, 0], x: [0, 16], y: [0, 0.25], unit: [0.5, 20], grid: [1, 0.025], ticks: [4, 0.05] });
    const mg = asm('mbcurve', root, { title: "Taburan Maxwell–Boltzmann", sub: "cara tenaga kinetik dikongsi antara molekul" });
    curve(B, mg, E => M.mb(E, M.MB.T1), 0, 16, { r: 0.018, pal: 'dark', tone: 'lo', name: "300 K" });
    curve(B, mg, E => M.mb(E, M.MB.T2), 0, 16, { r: 0.018, pal: 'dark', tone: 'lo', name: "400 K" });
    const lc = liveCurve(B, mg, { pal: 'ink', r: 0.04, name: "Sekarang" });
    const tl = asm('tail', root, { title: "Hujung taburan", sub: "molekul dengan sekurang-kurangnya Eₐ: yang boleh bertindak balas" });
    const rg = region(B, tl, { pal: 'red', opacity: 0.45, name: "E ≥ Eₐ" });
    const ea = asm('eaLine', root, { title: "Tenaga pengaktifan, Eₐ", sub: `${M.MB.Ea} kJ/mol untuk contoh ini` });
    setRod(rod(ea, { r: 0.025, pal: 'red', name: "Eₐ" }), B.P(M.MB.Ea, 0, 0.05), B.P(M.MB.Ea, 0.24, 0.05));
    let T = M.MB.T1;
    labels.push(...B.tickLabels({ xName: "tenaga kinetik (kJ/mol)", yName: "pecahan per kJ/mol" }),
      mark("<i>E</i><sub>a</sub>", () => B.P(M.MB.Ea + 0.5, 0.235)),
      live(() => B.P(M.RT(T) / 2 + 1.2, M.mb(M.RT(T) / 2, T) + 0.012), () => `${Math.round(T)} K`),
      live(() => B.P(M.MB.Ea + 3.3, 0.06), () => `${(M.above(M.MB.Ea, T) * 100).toFixed(1)}% ≥ <i>E</i><sub>a</sub>`));
    ups.push(s => {
      T = s.reduced ? M.MB.T2 : M.mbT(s.c);
      lc.set(E => M.mb(E, T), 0, 16); rg.set(() => 0, E => M.mb(E, T), M.MB.Ea, 16);
    });
  }

  // ---------- energy profiles: a board with its curve, and a ball that rolls on it ----------
  function profileBoard({ x0, y, uy, f, key, title, sub, pal = 'ink', ticks = 0 }) {
    const B = graphBoard(root, { at: [x0, 0, 0], x: [0, 7.2], y, unit: [1.4, uy], grid: [0, ticks], ticks: [0, ticks], axes: false });
    const g = asm(key, root, { title, sub });
    curve(B, g, f, 0, 7.2, { r: 0.05, pal, n: 300 });
    labels.push({ cls: 'axis', html: "kemajuan tindak balas", at: () => B.P(7.2, y[0]).add(V(0.2, -0.35, 0)) },
      { cls: 'axis', html: ticks ? "tenaga (kJ/mol)" : 'energy', at: () => B.P(0, y[1]).add(V(1.6, 0.35, 0)) });
    lines(root, [...B.P(0, y[0], 0.01).toArray(), ...B.P(7.2, y[0], 0.01).toArray(), ...B.P(0, y[0], 0.01).toArray(), ...B.P(0, y[1], 0.01).toArray()], COLOR.axis);
    if (ticks) for (let e = Math.ceil(y[0] / ticks) * ticks; e <= y[1]; e += ticks) labels.push({ cls: 'tick', html: `${e < 0 ? '−' : ''}${Math.abs(e)}`, at: () => B.P(0, e).add(V(-0.08, 0, 0)) });
    B.g = g;
    return B;
  }
  // a vertical arrow on board B at x, from energy a to b, with a dashed level line from x = from
  function gap(B, parent, x, a, b, pal = 'red', from) {
    const ar = arrow(parent, pal, { r: 0.035, head: 0.26, headR: 0.12, name: 'Arrow' });
    const p = B.P(x, a, 0.15), q = B.P(x, b, 0.15);
    setArrow(ar, p, q.clone().sub(p));
    if (from !== undefined) dashed(root, B.P(from, a, 0.02), B.P(x + 0.25, a, 0.02));
    return ar;
  }

  // ---------- 5.6 one step: reactants, the transition state, products ----------
  {
    const f = M.prof, P = M.PROF;
    const B = profileBoard({ x0: ST.profile - 5, y: [-80, 140], uy: 0.032, f, key: 'curve', title: "Profil tenaga", sub: "A + B → C + D, dalam satu langkah", ticks: 20 });
    const ea = asm('ea', root, { title: "Tenaga pengaktifan, Eₐ", sub: `${P.Ea} kJ/mol: dari bahan tindak balas ke keadaan peralihan` });
    gap(B, ea, 3.5, 0, P.Ea, 'red', 0.8);
    const dh = asm('dh', root, { title: "Perubahan entalpi, ΔH", sub: `${P.dH} kJ/mol: hasil tolak bahan tindak balas` });
    gap(B, dh, 6.45, 0, P.dH, 'blue', 3.6);
    const bg = asm('ball', root, { title: "Sepasang molekul", sub: "tenaganya semasa ia bergerak dari bahan tindak balas ke hasil" });
    const b = dot(bg, { pal: 'ink', r: 0.24, name: "Pasangan yang bertindak balas" }); b.userData.home = null;
    labels.push(mark("A + B", () => B.P(0.6, 0).add(V(0, 0.45, 0))), mark("C + D", () => B.P(6.3, P.dH).add(V(0, -0.5, 0))),
      mark("keadaan peralihan ‡", () => B.P(3.5, P.Ea).add(V(0, 0.55, 0))),
      mark(`<i>E</i><sub>a</sub> = ${P.Ea}`, () => B.P(3.5, P.Ea / 2).add(V(0.9, 0, 0))), mark(`Δ<i>H</i> = −${-P.dH}`, () => B.P(6.45, P.dH / 2).add(V(-1.0, 0, 0))));
    ups.push(s => { onCurve(B, f, M.along(M.PROF_WAY, M.profT(M.clk(s, 'profile'))), 0.29, b.position); });
  }

  // ---------- 5.7–5.8 NO2 + CO → NO + CO2: step 1 NO2 + NO2 → NO3 + NO (slow), step 2 NO3 + CO → NO2 + CO2 (fast) ----------
  {
    const Y0 = 1.3, W = ([x, y], out) => out.set(ST.mech + x, Y0 + y, 0);
    // atoms: 0 N(a) 1 O(a, moves) 2 O(a) 3 N(b) 4 O(b, moves) 5 O(b) 6 C 7 O(c)
    const Nb = [0, 0], CO = (C, d) => [C, ang(C, 1.13, d)];
    const k0 = [[-6.5, 0.6], ang([-6.5, 0.6], 1.2, -20), ang([-6.5, 0.6], 1.2, 114), [6, -0.4], ang([6, -0.4], 1.2, 67), ang([6, -0.4], 1.2, -67), ...CO([4.6, 4.4], 60)];
    const k1 = [[-2.6, 0.45], ang([-2.6, 0.45], 1.2, -20), ang([-2.6, 0.45], 1.2, 114), Nb, ang(Nb, 1.2, 67), ang(Nb, 1.2, -67), ...CO([4.4, 4.3], 60)];
    const k2 = [[-3.0, 0.7], ang(Nb, 1.24, 180), ang([-3.0, 0.7], 1.15, 150), Nb, ang(Nb, 1.24, 60), ang(Nb, 1.24, -60), ...CO([4.3, 4.3], 60)];
    const k3 = [[-6.2, 2.4], ang(Nb, 1.24, 180), ang([-6.2, 2.4], 1.15, 150), Nb, ang(Nb, 1.24, 60), ang(Nb, 1.24, -60), ...CO([3.5, 4.4], 60)];
    const ob = ang(Nb, 1.24, 60), cHit = ang(ob, 1.45, 60);
    const k4 = [k3[0], k3[1], k3[2], Nb, ob, k3[5], ...CO(cHit, 60)];
    const o5 = ang(Nb, 1.95, 60), c5 = ang(o5, 1.16, 60);
    const k5 = [k3[0], ang(Nb, 1.2, 173), k3[2], Nb, o5, ang(Nb, 1.2, -53), c5, ang(c5, 1.16, 60)];
    const o6 = [2.4, 3.4], c6 = ang(o6, 1.16, 60), N6 = [0.4, -0.5];
    const k6 = [k3[0], ang(N6, 1.2, 173), k3[2], N6, o6, ang(N6, 1.2, -53), c6, ang(c6, 1.16, 60)];
    const play = keyed([0, 3.6, 4.6, 7, 9.6, 10.6, 13.5, 16], [k0, k1, k2, k3, k4, k5, k6, k6]);
    const sw1 = 4.1, sw2 = 10.1;
    const ng = asm('nitro', root, { title: "Dua NO₂", sub: "langkah 1: satu O berpindah dari satu NO₂ kepada yang lain" });
    const cg = asm('co', root, { title: "CO", sub: "langkah 2: mengambil satu O daripada NO₃ dan menjadi CO₂" });
    const els = ['N', 'O', 'O', 'N', 'O', 'O', 'C', 'O'], grp = [ng, ng, ng, ng, ng, ng, cg, cg];
    const atoms = els.map((el, i) => { const a = atom(grp[i], el, [0, 0, 0], { name: el }); a.userData.home = null; return a; });
    const bonds = [[0, 1, 0, sw1], [0, 2, 0, 99], [3, 4, 0, sw2], [3, 5, 0, 99], [3, 1, sw1, 99], [6, 7, 0, 99], [6, 4, sw2, 99]]
      .map(([i, j, on, off]) => ({ i, j, on, off, m: rod(j === 4 && i === 6 ? cg : grp[i], { r: 0.08, pal: 'dark', tone: 'lo', name: "Ikatan" }) }));
    const ig = asm('intermediate', root, { title: "Perantaraan, NO₃", sub: "dihasilkan dalam langkah 1, digunakan dalam langkah 2" });
    const halo = part(ig, new THREE.SphereGeometry(1.95, 32, 20), { pal: 'red', tone: 'faint', name: "NO₃", mat: shadeMat('red', { opacity: 0.2 }) });
    halo.userData.noEdge = true; halo.userData.home = null; halo.material.depthWrite = false;
    // the two steps, each a plaque whose bar fills while that step happens
    const steps = [['step1', "Langkah 1 · perlahan", "NO<sub>2</sub> + NO<sub>2</sub> → NO<sub>3</sub> + NO", M.MECH.step1, -3.4], ['step2', "Langkah 2 · cepat", "NO<sub>3</sub> + CO → NO<sub>2</sub> + CO<sub>2</sub>", M.MECH.step2, -4.9]]
      .map(([key, h, eq, span, y]) => {
        const g = asm(key, root, { title: h.replace(' · ', ', '), sub: eq.replace(/<\/?sub>/g, '') });
        const c = V(ST.mech, Y0 + y, 0);
        part(g, box(9.6, 1.1, 0.14, 0.04), { pal: 'paper', tone: 'lo', pos: [c.x, c.y, -0.07], name: h });
        const bar = part(g, new THREE.BoxGeometry(1, 1, 1), { pal: key === 'step1' ? 'red' : 'blue', tone: 'mid', name: "Kemajuan" }); bar.userData.home = null;
        labels.push(mark(`<b>${h}</b>&ensp;${eq}`, () => c.clone().add(V(0, 0.1, 0.1))));
        return { bar, span, c };
      });
    const pose = els.map(() => [0, 0]), wp = els.map(() => V());
    let t = 0;
    labels.push(mark('NO', () => t > 6 ? W([-6.2, 3.5], tmp).clone() : null),
      mark("NO<sub>3</sub>", () => t > sw1 + 0.3 && t < sw2 - 0.3 ? W([1.3, -1.6], tmp).clone() : null),
      mark("CO<sub>2</sub>", () => t > 12 ? W([4.4, 5.8], tmp).clone() : null),
      mark("NO<sub>2</sub>", () => t > 12 ? W([0.4, -2.1], tmp).clone() : null));
    ups.push(s => {
      t = M.mechT(M.clk(s, 'mech'));
      const P = M.MECH.period, fade = Math.max(M.smooth(t / M.MECH.fade) * M.smooth((P - t) / M.MECH.fade), 1e-3);
      play(t, pose);
      atoms.forEach((a, i) => { W(pose[i], a.position); wp[i].copy(a.position); a.scale.setScalar(fade); });
      for (const b of bonds) { b.m.visible = t >= b.on && t < b.off; if (b.m.visible) { setRod(b.m, wp[b.i], wp[b.j]); b.m.scale.x = b.m.scale.z = fade; } }
      halo.visible = t > sw1 && t < sw2; halo.position.copy(wp[3]);
      for (const st of steps) {
        const u = M.smooth((t - st.span[0]) / (st.span[1] - st.span[0])) * fade, w = Math.max(9.2 * u, 0.001);
        st.bar.scale.set(w, 0.12, 0.05); st.bar.position.set(st.c.x - 4.6 + w / 2, st.c.y - 0.4, 0.04);
      }
    });
  }

  // ---------- 5.9 a fast equilibrium before a slow step: the ball shuttles over the low barrier many times ----------
  {
    const f = M.preProf;
    const B = profileBoard({ x0: ST.pre - 5, y: [-6, 7.5], uy: 0.5, f, key: 'preCurve', title: "Profil tenaga", sub: "2 NO + O₂ → 2 NO₂ melalui keseimbangan pantas, kemudian langkah perlahan" });
    const bg = asm('preBall', root, { title: "Sistem yang bertindak balas", sub: "berulang-alik merentasi langkah 1, jarang melepasi langkah 2" });
    const b = dot(bg, { pal: 'red', r: 0.24, name: "Sistem" }); b.userData.home = null;
    let n1 = [0, 0], n2 = [0, 0];
    labels.push(mark("2 NO + O<sub>2</sub>", () => B.P(0.5, 0).add(V(0, -0.5, 0))), mark("N<sub>2</sub>O<sub>2</sub> + O<sub>2</sub>", () => B.P(2.9, 1.1).add(V(0, -0.5, 0))),
      mark("2 NO<sub>2</sub>", () => B.P(6.6, -5.2).add(V(0, 0.5, 0))),
      mark("langkah 1: cepat, ⇌", () => B.P(1.7, 2.4).add(V(0, 0.55, 0))), mark("langkah 2: perlahan", () => B.P(4.6, 6.2).add(V(0, 0.55, 0))),
      live(() => B.P(5.4, 3.6).add(V(1.3, 0, 0)), () => `merentasi langkah 1: ${n1[0]} → , ${n1[1]} ←<br>merentasi langkah 2: ${n2[0]}`));
    ups.push(s => {
      const t = M.preT(M.clk(s, 'pre'));
      onCurve(B, f, M.along(M.PRE_WAY, t), 0.29, b.position);
      n1 = M.crossings(M.PRE_WAY, 1.7, t); n2 = M.crossings(M.PRE_WAY, 4.6, t);
    });
  }

  // ---------- 5.10 NO2 + CO: two humps, a valley for the intermediate ----------
  {
    const f = M.multiProf, [r0, ts1, i1, ts2, p1] = f.pts;
    const B = profileBoard({ x0: ST.multi - 5, y: [-250, 160], uy: 0.016, f, key: 'multiCurve', title: "Profil tenaga", sub: "NO₂ + CO → NO + CO₂ dalam dua langkah" });
    const e1 = asm('ea1', root, { title: "Eₐ langkah 1", sub: "sawar yang lebih tinggi: langkah 1 ialah langkah perlahan yang menentukan kadar" });
    gap(B, e1, ts1[0], 0, ts1[1], 'red', r0[0]);
    const e2 = asm('ea2', root, { title: "Eₐ langkah 2", sub: "diukur ke atas dari perantaraan: lebih kecil, jadi langkah 2 pantas" });
    gap(B, e2, ts2[0], i1[1], ts2[1], 'blue', i1[0]);
    const dh = asm('multiDH', root, { title: "ΔH bagi tindak balas keseluruhan", sub: `${M.MULTI_DH.toFixed(0)} kJ/mol, daripada entalpi pembentukan` });
    gap(B, dh, 6.95, 0, M.MULTI_DH, 'dark', ts2[0]);
    const b = dot(asm('multiBall', root, { title: "Sistem yang bertindak balas", sub: "melepasi kedua-dua halangan, mengikut turutan" }), { pal: 'ink', r: 0.24, name: "Sistem" }); b.userData.home = null;
    labels.push(mark("2 NO<sub>2</sub> + CO", () => B.P(0.4, 0).add(V(0, -0.5, 0))), mark("NO<sub>3</sub> + NO + CO", () => B.P(i1[0], i1[1]).add(V(0, -0.55, 0))),
      mark("NO<sub>2</sub> + NO + CO<sub>2</sub>", () => B.P(p1[0] - 0.4, p1[1]).add(V(0, 0.5, 0))),
      mark('‡<sub>1</sub>', () => B.P(ts1[0], ts1[1]).add(V(0, 0.5, 0))), mark('‡<sub>2</sub>', () => B.P(ts2[0], ts2[1]).add(V(0, 0.5, 0))),
      mark('intermediate', () => B.P(i1[0], i1[1]).add(V(0, -1.0, 0))),
      mark(`Δ<i>H</i> = −${Math.round(-M.MULTI_DH)} kJ/mol`, () => B.P(6.95, M.MULTI_DH / 2).add(V(1.0, 0, 0))));
    ups.push(s => { onCurve(B, f, M.along(M.MULTI_WAY, M.multiT(M.clk(s, 'multi'))), 0.29, b.position); });
  }

  // ---------- 5.11 2 H2O2 → 2 H2O + O2: the uncatalysed path, and a lower one with I⁻ ----------
  {
    const C = M.CAT;
    const B = profileBoard({ x0: ST.cat - 5, y: [-230, 110], uy: 0.02, f: M.uncat, key: 'uncat', title: "Tanpa mangkin", sub: `satu langkah, Eₐ kira-kira ${C.Ea} kJ/mol` });
    const cg = asm('catpath', root, { title: "Dengan iodida, I⁻", sub: `mekanisme baharu, dua langkah; Eₐ kira-kira ${C.EaCat} kJ/mol` });
    curve(B, cg, M.catProf, 0, 7.2, { r: 0.05, pal: 'red', n: 300 });
    const ea = asm('eaCat', root, { title: "Dua tenaga pengaktifan", sub: `${C.Ea} kJ/mol tanpa I⁻, ${C.EaCat} kJ/mol dengan I⁻` });
    gap(B, ea, 3.4, 0, C.Ea, 'ink', 0.5); gap(B, ea, 2.1, 0, C.EaCat, 'red');
    const dh = asm('catDH', root, { title: "ΔH, sama sahaja", sub: `${C.dH} kJ bagi 2 H₂O₂ → 2 H₂O + O₂` });
    gap(B, dh, 6.95, 0, C.dH, 'dark', 4.4);
    const bu = dot(B.g, { pal: 'ink', r: 0.22, name: "Tanpa mangkin" }), bc = dot(cg, { pal: 'red', r: 0.22, name: "Bermangkin" });
    bu.userData.home = bc.userData.home = null;
    labels.push(mark("2 H<sub>2</sub>O<sub>2</sub>", () => B.P(0.4, 0).add(V(0, -0.5, 0))), mark("2 H<sub>2</sub>O + O<sub>2</sub>", () => B.P(6.3, C.dH).add(V(-0.4, -0.45, 0))),
      mark('without', () => B.P(3.4, C.Ea).add(V(0, 0.5, 0))), mark("dengan I<sup>−</sup>", () => B.P(2.1, C.EaCat).add(V(-0.9, 0.35, 0))),
      mark(`${C.Ea}`, () => B.P(3.4, C.Ea / 2).add(V(0.45, 0, 0))), mark(`${C.EaCat}`, () => B.P(2.1, C.EaCat / 2).add(V(-0.45, 0, 0))),
      mark(`Δ<i>H</i> = −${-C.dH} kJ`, () => B.P(6.95, C.dH / 2).add(V(1.3, 0, 0))));
    ups.push(s => {
      const t = M.catT(M.clk(s, 'cat'));
      onCurve(B, M.catProf, M.along(M.CAT_WAY, t), 0.27, bc.position);
      onCurve(B, M.uncat, M.along(M.UNCAT_WAY, t), 0.27, bu.position);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
