// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Molecules are balls in closed boxes; concentrations, rates and Q are drawn on graph paper from the kit; the
// saturated solutions are beakers with a crystal on the bottom. Colour code: A (and the reactant side) blue,
// B (and the product side) red; Ag⁺ blue, Cl⁻ red, Na⁺ grey.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, bars, V } from '../kit.js';
import { part, box, lines, arrow, setArrow, shadeMat, TONE } from '../engine/parts.js';
import { atom, bond } from '../molecules.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { box: 0, dir: 30, hi: 56, mag: 84, props: 108, part: 132, stress: 158, sat: 186 };
export const BOX = { c: [ST.box - 3.4, 0.2, 0], s: 4.2, r: 0.17 };
const TAU = 2 * Math.PI;
const tri = u => 1 - 2 * Math.abs(u - 2 * Math.floor(u / 2) - 1);   // a triangle wave of period 2, in [−1, 1]
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), S3 = V(), P3 = V();

// a mesh that isn't made by part(): pickable and lit like one
const tag = (m, name, tone = 'mid') => { Object.assign(m.userData, { part: name, tone: TONE[tone], baseTone: TONE[tone], home: null, ex: V() }); return m; };
// a closed box of side s centred on c: ink edges and a faint floor
function crate(parent, c, s) {
  const h = s / 2, seg = [];
  for (const a of [-h, h]) for (const b of [-h, h]) seg.push(c.x - h, c.y + a, c.z + b, c.x + h, c.y + a, c.z + b, c.x + a, c.y - h, c.z + b, c.x + a, c.y + h, c.z + b, c.x + a, c.y + b, c.z - h, c.x + a, c.y + b, c.z + h);
  lines(parent, seg, COLOR.axis);
  part(parent, box(s + 0.3, 0.06, s + 0.3, 0.01), { pal: 'board', tone: 'faint', pos: [c.x, c.y - h - 0.06, c.z], name: "Lantai" });
}
// a pool of balls of one colour, placed each frame: begin(), put(p, scale), end()
function pool(parent, n, r, pal, name, centre, radius) {
  const m = tag(new THREE.InstancedMesh(new THREE.SphereGeometry(r, 18, 12), shadeMat(pal), n), name, 'lo');
  m.frustumCulled = false; m.boundingSphere = new THREE.Sphere(centre.clone(), radius); m.count = 0; parent.add(m);
  let k = 0;
  return { m, begin() { k = 0; }, put(p, s = 1) { S3.set(s, s, s); M4.compose(p, Q4, S3); m.setMatrixAt(k++, M4); }, end() { m.count = k; m.instanceMatrix.needsUpdate = true; } };
}
// n molecules bouncing inside a box of side s at c: a fixed random start and speed each, so the motion never jumps
function bouncers(n, c, s, r, seed, speed = 0.45) {
  const R = M.rng(seed), h = s / 2 - r;
  const list = Array.from({ length: n }, () => ({ u: [R() * 2, R() * 2, R() * 2], v: [0, 1, 2].map(() => (0.5 + R()) * speed / h) }));
  return (i, t, out) => { const p = list[i]; return out.set(c.x + h * tri(p.u[0] + p.v[0] * t), c.y + h * tri(p.u[1] + p.v[1] * t), c.z + h * tri(p.u[2] + p.v[2] * t)); };
}
// a dashed vertical guide on a board at math x, from y0 to y1
function dashV(B, parent, x, y0, y1, step = 0.04, color = COLOR.mid) {
  const seg = [];
  for (let y = y0; y < y1; y += 2 * step) seg.push(...B.P(x, y, 0.01).toArray(), ...B.P(x, Math.min(y + step, y1), 0.01).toArray());
  return lines(parent, seg, color);
}
function dashH(B, parent, y, x0, x1, step = 0.25, color = COLOR.mid) {
  const seg = [];
  for (let x = x0; x < x1; x += 2 * step) seg.push(...B.P(x, y, 0.01).toArray(), ...B.P(Math.min(x + step, x1), y, 0.01).toArray());
  return lines(parent, seg, color);
}
const sup = n => `10<sup>${n < 0 ? '−' : ''}${Math.abs(n)}</sup>`;
const sciU = (x, n) => { const [m, e] = x.toExponential(n).split('e'); return `${m} × 10${String(+e).replace(/[-0-9]/g, ch => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(ch)])}`; };   // plain-text 4.0 × 10²

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 7.1: A ⇌ B in a box; its concentrations and the two rates ----------
  {
    const c = V(...BOX.c), N = M.AB.N;
    const bx = asm('box', root, { title: "Bekas tindak balas", sub: `${N} molekul, A ⇌ B, dalam kotak tertutup` });
    crate(bx, c, BOX.s);
    const ga = asm('molA', root, { title: "Molekul A", sub: "bahan tindak balas (biru)" }), gb = asm('molB', root, { title: "Molekul B", sub: "hasil (merah)" });
    const pa = pool(ga, N, BOX.r, 'blue', 'A', c, BOX.s), pb = pool(gb, N, BOX.r, 'red', 'B', c, BOX.s);
    const at = bouncers(N, c, BOX.s, BOX.r, 3);
    const C = graphBoard(root, { at: [ST.box + 1.2, 0.7, 0], x: [0, 18], y: [0, 1], unit: [0.3, 3], grid: [1, 0.1], ticks: [3, 0.25] });
    const R = graphBoard(root, { at: [ST.box + 1.2, -3.6, 0], x: [0, 18], y: [0, 0.3], unit: [0.3, 10], grid: [1, 0.025], ticks: [3, 0.1] });
    const cg = asm('conc', root, { title: "Kepekatan", sub: "[A] menurun, [B] meningkat, kedua-duanya mendatar" });
    const ca = liveCurve(C, cg, { pal: 'blue', r: 0.035, name: "[A]" }), cb = liveCurve(C, cg, { pal: 'red', r: 0.035, name: "[B]" });
    dashH(C, root, M.AB_EQ[0], 0, 18); dashH(C, root, M.AB_EQ[1], 0, 18);
    const rg = asm('rates', root, { title: "Kadar ke depan dan kadar songsang", sub: "kf[A] dan kr[B]: keduanya bertemu pada keseimbangan" });
    const rf = liveCurve(R, rg, { pal: 'ink', r: 0.035, name: "Kadar ke depan" }), rr = liveCurve(R, rg, { pal: 'dark', r: 0.035, name: "Kadar songsang" });
    const now = [dot(cg, { pal: 'blue', r: 0.08 }), dot(cg, { pal: 'red', r: 0.08 }), dot(rg, { pal: 'ink', r: 0.08 }), dot(rg, { pal: 'dark', r: 0.08 })];
    const A = t => M.abConc(M.AB.total, 0, t)[0], Bf = t => M.abConc(M.AB.total, 0, t)[1];
    labels.push(...C.tickLabels({ xName: "t (s)", yName: 'M' }), ...R.tickLabels({ xName: "t (s)", yName: 'M/s' }),
      mark('[A]', () => C.P(15.5, M.AB_EQ[0] + 0.1)), mark('[B]', () => C.P(15.5, M.AB_EQ[1] + 0.1)),
      mark('forward', () => R.P(2.6, 0.27)), mark('reverse', () => R.P(2.6, 0.035)),
      mark('equal', () => R.P(15.5, M.RATE_EQ + 0.03)));
    const p = V();
    ups.push(s => {
      const t = M.boxT(s.c), tt = Math.max(t, 0.05);
      pa.begin(); pb.begin();
      for (let i = 0; i < N; i++) {
        at(i, s.c, p);
        const fl = M.FLIPS[i].find(x => x <= t && t - x < 0.5), sc = fl !== undefined ? 1.6 - 1.2 * (t - fl) : 1;
        (M.isB(i, t) ? pb : pa).put(p, sc);
      }
      pa.end(); pb.end();
      ca.set(A, 0, tt); cb.set(Bf, 0, tt);
      rf.set(x => M.rateF(A(x)), 0, tt); rr.set(x => M.rateR(Bf(x)), 0, tt);
      putAt(C, now[0], t, A(t), 0.07); putAt(C, now[1], t, Bf(t), 0.07);
      putAt(R, now[2], t, M.rateF(A(t)), 0.07); putAt(R, now[3], t, M.rateR(Bf(t)), 0.07);
    });
  }

  // ---------- 7.2 and 7.3: two runs from opposite sides; their concentrations and their Q ----------
  {
    const C = graphBoard(root, { at: [ST.dir, 0.8, 0], x: [0, 12], y: [0, 1], unit: [0.42, 3], grid: [1, 0.1], ticks: [2, 0.25] });
    const L = graphBoard(root, { at: [ST.dir, -3.4, 0], x: [0, 12], y: [-1.5, 1.5], unit: [0.42, 1.1], grid: [1, 0.5], ticks: [2, 1] });
    const runs = M.DIR.starts.map((st, k) => {
      const g = asm(k ? 'run2' : 'run1', root, { title: k ? "Larian 2: kebanyakannya B pada permulaan" : "Larian 1: kebanyakannya A pada permulaan", sub: `[A]₀ = ${st[0]} M, [B]₀ = ${st[1]} M` });
      const a = liveCurve(C, g, { pal: 'blue', r: k ? 0.022 : 0.035, name: "[A]" }), b = liveCurve(C, g, { pal: 'red', r: k ? 0.022 : 0.035, name: "[B]" });
      const q = liveCurve(L, g, { pal: k ? 'dark' : 'ink', r: 0.035, name: "log Q" });
      const da = dot(g, { pal: 'blue', r: 0.075 }), db = dot(g, { pal: 'red', r: 0.075 }), dq = dot(g, { pal: k ? 'dark' : 'ink', r: 0.08 });
      return { st, a, b, q, da, db, dq };
    });
    const kg = asm('kline', root, { title: "Pemalar keseimbangan", sub: `K = [B]/[A] = ${M.K_AB} pada keseimbangan` });
    curve(L, kg, () => Math.log10(M.K_AB), 0, 12, { pal: 'red', r: 0.03, name: 'K' });
    labels.push(...C.tickLabels({ xName: "t (s)", yName: 'M' }),
      ...L.tickLabels({ xName: "t (s)", yName: "Q = [B]/[A]", skipY: [-1, 0, 1] }),
      ...[-1, 0, 1].map(n => ({ cls: 'tick', html: n === 0 ? '1' : sup(n), at: () => L.P(0, n).add(V(-0.08, 0, 0)) })),
      mark("<i>K</i> = 3", () => L.P(10.9, Math.log10(M.K_AB) + 0.3)),
      mark("larian 1", () => L.P(0.9, -1.15)), mark("larian 2", () => L.P(0.9, 1.15)),
      mark("[B] → 0.75", () => C.P(10.4, 0.86)), mark("[A] → 0.25", () => C.P(10.4, 0.14)));
    ups.push(s => {
      const t = M.dirT(s.c), tt = Math.max(t, 0.05);
      for (const r of runs) {
        const fa = x => M.abConc(r.st[0], r.st[1], x)[0], fb = x => M.abConc(r.st[0], r.st[1], x)[1];
        r.a.set(fa, 0, tt); r.b.set(fb, 0, tt); r.q.set(x => Math.log10(fb(x) / fa(x)), 0, tt);
        putAt(C, r.da, t, fa(t), 0.07); putAt(C, r.db, t, fb(t), 0.07); putAt(L, r.dq, t, Math.log10(fb(t) / fa(t)), 0.07);
      }
    });
  }

  // ---------- 7.4: H₂ + I₂ ⇌ 2HI, three experiments settling; 7.7: experiment 1 by ICE ----------
  {
    const B = graphBoard(root, { at: [ST.hi, 0.4, 0], x: [0, 12], y: [0, 0.2], unit: [0.45, 18], grid: [1, 0.02], ticks: [20, 0.05] });
    const sp = [['H₂', 'dark'], ['I₂', 'blue'], ['HI', 'red']];
    const exps = M.HI.exps.map((e, k) => {
      const g = asm(`exp${k + 1}`, root, { title: `Eksperimen ${k + 1}`, sub: `bermula [H₂] ${e[0]}, [I₂] ${e[1]}, [HI] ${e[2]} M` });
      return sp.map(([name, pal]) => bars(B, g, 1, { pal, tone: 'hi', name, depth: 0.25, opacity: 1 }));
    });
    labels.push(...B.tickLabels({ xName: '', yName: 'M', xTicks: false }),
      ...M.HI.exps.map((_, k) => mark(`experiment ${k + 1}`, () => B.P(2 + 4 * k, 0).add(V(0, -0.3, 0)))),
      ...M.HI.exps.flatMap((_, k) => sp.map(([n], j) => mark(n, () => B.P(0.95 + 4 * k + j * 1.05, 0).add(V(0, -0.65, 0))))));
    // ICE: experiment 1 over time, with the change x marked
    const I = graphBoard(root, { at: [ST.hi, -7, 0], x: [0, 5], y: [0, 0.2], unit: [1, 17], grid: [0.5, 0.02], ticks: [1, 0.05] });
    const ig = asm('ice', root, { title: "Eksperimen 1, melalui ICE", sub: "H₂ dan I₂ berkurang sebanyak x, HI bertambah sebanyak 2x" });
    const ih = liveCurve(I, ig, { pal: 'blue', r: 0.035, name: "[H₂] = [I₂]" }), ii = liveCurve(I, ig, { pal: 'red', r: 0.035, name: "[HI]" });
    const dh = dot(ig, { pal: 'blue', r: 0.08 }), di = dot(ig, { pal: 'red', r: 0.08 });
    const xg = asm('change', root, { title: "Perubahan", sub: `x = ${M.ICE.x.toFixed(4)} M` });
    const [eh, , ec] = M.HI_EQ[0], x0 = 4.8;
    const mx = rod(xg, { pal: 'blue', r: 0.03, name: "−x" }), m2 = rod(xg, { pal: 'red', r: 0.03, name: "+2x" });
    setRod(mx, I.P(x0, M.HI.exps[0][0], 0.06), I.P(x0, eh, 0.06)); setRod(m2, I.P(x0 - 0.3, 0, 0.06), I.P(x0 - 0.3, ec, 0.06));
    dashH(I, root, M.HI.exps[0][0], 0, 5, 0.12); dashH(I, root, eh, 0, 5, 0.12); dashH(I, root, ec, 0, 5, 0.12);
    labels.push(...I.tickLabels({ xName: "t (s)", yName: 'M' }),
      mark("−<i>x</i>", () => I.P(x0 + 0.35, (M.HI.exps[0][0] + eh) / 2)), mark("+2<i>x</i>", () => I.P(x0 - 0.65, ec / 2)),
      mark('[HI]', () => I.P(1.2, 0.17)), mark("[H₂] = [I₂]", () => I.P(1.6, 0.045)));
    ups.push(s => {
      const t = M.hiT(s.c), tt = Math.max(t, 0.05);
      exps.forEach((bs, k) => { const y = M.HI_RUNS[k](t); bs.forEach((b, j) => b.set([[0.5 + 4 * k + j * 1.05, 1.4 + 4 * k + j * 1.05, y[j]]])); });
      const f = M.HI_RUNS[0];
      const ti = Math.min(tt, 5); ih.set(x => f(x)[0], 0, ti); ii.set(x => f(x)[2], 0, ti);
      putAt(I, dh, ti, f(ti)[0], 0.07); putAt(I, di, ti, f(ti)[2], 0.07);
    });
  }

  // ---------- 7.5: three boxes, K = 9, 1, 1/9, the molecules still trading places ----------
  {
    const s = 2.7, r = 0.15, N = M.MAG.N;
    M.MAG.Ks.forEach((K, k) => {
      const c = V(ST.mag + (k - 1) * 3.6, 0, 0), names = ['bigK', 'oneK', 'smallK'];
      const g = asm(names[k], root, { title: ["K = 9", "K = 1", "K = 1/9"][k], sub: ["hasil tindak balas diutamakan", "tiada sebelah diutamakan", "bahan tindak balas diutamakan"][k] });
      crate(g, c, s);
      const pa = pool(g, N, r, 'blue', 'A', c, s), pb = pool(g, N, r, 'red', 'B', c, s), at = bouncers(N, c, s, r, 21 + k, 0.4), p = V();
      labels.push(mark(["<i>K</i> = 9", "<i>K</i> = 1", "<i>K</i> = 1/9"][k], () => V(c.x, c.y + s / 2 + 0.45, c.z), 'board'),
        mark(`${M.magB(K)} B : ${N - M.magB(K)} A`, () => V(c.x, c.y - s / 2 - 0.45, c.z + s / 2)));
      ups.push(st => {
        pa.begin(); pb.begin();
        for (let i = 0; i < N; i++) { at(i, st.c, p); (M.magState(k, i, st.c) ? pb : pa).put(p, 1 + 0.7 * M.magFlash(k, i, st.c)); }
        pa.end(); pb.end();
      });
    });
  }

  // ---------- 7.6: adding, reversing and multiplying reactions, on a log scale ----------
  {
    const B = graphBoard(root, { at: [ST.props, -1.6, 0], x: [-4, 6], y: [0, 4], unit: [0.55, 0.85], grid: [1, 0.5], ticks: [1, 10], axes: false });
    lines(root, [...B.P(0, 0, 0.005).toArray(), ...B.P(0, 4, 0.005).toArray()], COLOR.axis);
    const l1 = Math.log10(M.PROPS.K1), l2 = Math.log10(M.PROPS.K2);
    const g1 = asm('step1', root, { title: "Tindak balas (1)", sub: `A ⇌ B, K₁ = ${sciU(M.PROPS.K1, 1)}` });
    const g2 = asm('step2', root, { title: "Tindak balas (2)", sub: `B ⇌ C, K₂ = ${sciU(M.PROPS.K2, 1)}` });
    const go = asm('overall', root, { title: "Tindak balas keseluruhan", sub: "nilai K-nya, dibina daripada yang lain" });
    const mk = (g, pal) => arrow(g, pal, { r: 0.05, head: 0.3, headR: 0.14, name: g.userData.title });
    const a1 = mk(g1, 'blue'), a2 = mk(g2, 'blue'), ao = mk(go, 'red');
    const W = (x0, x1, y, a) => setArrow(a, B.P(x0, y, 0.08), V((x1 - x0) * B.ux, 0, 0));
    let ph = 0;
    const row = (y, txt) => ({ cls: 'board', html: '', at: () => B.P(-3.9, y + 0.35), text: txt });
    labels.push(...[-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(n => ({ cls: 'tick', html: n === 0 ? '1' : sup(n), at: () => B.P(n, 0).add(V(0.12, -0.25, 0)) })),
      mark("<i>K</i> (skala log)", () => B.P(6, 0).add(V(0.35, -0.6, 0)), 'axis'),
      row(3, () => ["(1)  A ⇌ B", "(1) diterbalikkan:  B ⇌ A", "(1)  A ⇌ B"][ph]),
      row(2, () => ["(2)  B ⇌ C", '', "(1) sekali lagi"][ph]),
      row(1, () => ["(1) + (2):  A ⇌ C,  <i>K</i>₁<i>K</i>₂", "<i>K</i> = 1/<i>K</i>₁", "2A ⇌ 2B,  <i>K</i>₁²"][ph]));
    ups.push(s => {
      ph = M.propPhase(s.c); const u = M.propU(s.c);
      if (ph === 0) { W(0, l1, 3, a1); W(l1, l1 + l2 * u, 2, a2); W(0, l1 + l2 * u, 1, ao); }
      if (ph === 1) { W(0, l1 * (1 - 2 * u), 3, a1); a2.visible = false; W(0, l1 * (1 - 2 * u), 1, ao); }
      if (ph === 2) { W(0, l1, 3, a1); W(l1, l1 + l1 * u, 2, a2); W(0, l1 * (1 + u), 1, ao); }
    });
  }

  // ---------- 7.8: A₂ + B₂ ⇌ 2AB, counted: the start, at equilibrium, and a mixture that is not ----------
  {
    const s = 3, sc = 0.55, bl = 0.42;
    const names = ['start', 'equil', 'other'];
    const titles = [["Pada permulaan", "Q = 0: bergerak ke depan"], ["Pada keseimbangan", `Q = K = ${M.K_PART}`], ["Campuran lain", `Q = ${M.qPart(M.PART.boxes[2])} > K: berjalan songsang`]];
    M.PART.boxes.forEach(([na, nb, nab], k) => {
      const c = V(ST.part + (k - 1) * 3.9, 0, 0);
      const g = asm(names[k], root, { title: titles[k][0], sub: titles[k][1] });
      crate(g, c, s);
      const kinds = [...Array(na).fill(['red', 'red', 'A₂']), ...Array(nb).fill(['blue', 'blue', 'B₂']), ...Array(nab).fill(['red', 'blue', 'AB'])];
      const at = bouncers(kinds.length, c, s, 0.42, 41 + k, 0.35), R = M.rng(61 + k);
      const mols = kinds.map(([p1, p2, name]) => {
        const m = new THREE.Group(); g.add(m);
        atom(m, 'X', [-bl / 2, 0, 0], { scale: sc, pal: p1, tone: 'lo', name }); atom(m, 'X', [bl / 2, 0, 0], { scale: sc, pal: p2, tone: 'lo', name });
        bond(m, V(-bl / 2, 0, 0), V(bl / 2, 0, 0), { r: 0.05, name });
        return { m, w: [R() - 0.5, R() - 0.5].map(v => v * 1.6), ph: R() * TAU };
      });
      labels.push(mark(`<i>Q</i> = ${M.qPart(M.PART.boxes[k])}`, () => V(c.x, c.y + s / 2 + 0.45, c.z), 'board'),
        mark(`${na} A₂  ${nb} B₂  ${nab} AB`, () => V(c.x, c.y - s / 2 - 0.45, c.z + s / 2)));
      ups.push(st => mols.forEach((o, i) => { at(i, st.c, o.m.position); o.m.rotation.set(o.ph, o.ph + o.w[0] * st.c, o.w[1] * st.c); }));
    });
  }

  // ---------- 7.9 and 7.10: N₂O₄ ⇌ 2NO₂ under three stresses; its Q chasing K ----------
  {
    const T = M.NO.run, at = M.NO.at;
    const C = graphBoard(root, { at: [ST.stress, 0.6, 0], x: [0, T], y: [0, 1.4], unit: [0.2, 2.3], grid: [1, 0.1], ticks: [3, 0.2] });
    const Qb = graphBoard(root, { at: [ST.stress, -5.4, 0], x: [0, T], y: [0, 0.8], unit: [0.2, 3.6], grid: [1, 0.05], ticks: [3, 0.2] });
    const gn = asm('n2o4', root, { title: "[N₂O₄]", sub: "dimer tanpa warna" }), gd = asm('no2', root, { title: "[NO₂]", sub: "gas perang" });
    const cn = liveCurve(C, gn, { pal: 'blue', r: 0.035, name: "[N₂O₄]", n: 240 }), cd = liveCurve(C, gd, { pal: 'red', r: 0.035, name: "[NO₂]", n: 240 });
    const dn = dot(gn, { pal: 'blue', r: 0.08 }), dd = dot(gd, { pal: 'red', r: 0.08 });
    const gq = asm('qno', root, { title: "Hasil bahagi tindak balas", sub: "Q = [NO₂]²/[N₂O₄]" }), gk = asm('kno', root, { title: "Pemalar keseimbangan", sub: "K berubah hanya dengan suhu" });
    const cq = liveCurve(Qb, gq, { pal: 'ink', r: 0.035, name: 'Q', n: 240 }), dq = dot(gq, { pal: 'ink', r: 0.08 });
    curve(Qb, gk, () => M.NO.K1, 0, at.heat - 0.02, { pal: 'red', r: 0.028, name: 'K' }); curve(Qb, gk, () => M.NO.K2, at.heat + 0.02, T, { pal: 'red', r: 0.028, name: 'K' });
    const kj = rod(gk, { pal: 'red', r: 0.028, name: 'K' }); setRod(kj, Qb.P(at.heat, M.NO.K1, 0.03), Qb.P(at.heat, M.NO.K2, 0.03));
    for (const x of [at.add, at.vol, at.heat]) { dashV(C, root, x, 0, 1.4); dashV(Qb, root, x, 0, 0.8); }
    labels.push(...C.tickLabels({ xName: "t (s)", yName: 'M' }), ...Qb.tickLabels({ xName: "t (s)", yName: "Q dan K" }),
      mark("tambah NO₂", () => C.P(at.add + 2.6, 1.32)), mark("kurangkan <i>V</i> separuh", () => C.P(at.vol + 2.4, 1.32)), mark('heat', () => C.P(at.heat + 1.6, 1.32)),
      mark('[N₂O₄]', () => C.P(1.6, 0.56)), mark('[NO₂]', () => C.P(1.6, 0.2)),
      mark("<i>K</i>", () => Qb.P(1, M.NO.K1 + 0.07)), mark("<i>K</i> pada <i>T</i> yang lebih tinggi", () => Qb.P(23.5, M.NO.K2 + 0.08)), mark("<i>Q</i>", () => Qb.P(at.add + 1.1, 0.6)));
    ups.push(s => {
      const t = M.noT(s.c), tt = Math.max(t, 0.05), [n, d] = M.noAt(t);
      cn.set(x => M.noAt(x)[0], 0, tt); cd.set(x => M.noAt(x)[1], 0, tt); cq.set(x => { const [a, b] = M.noAt(x); return M.Qno(a, b); }, 0, tt);
      putAt(C, dn, t, n, 0.07); putAt(C, dd, t, d, 0.07); putAt(Qb, dq, t, Math.min(M.Qno(n, d), 0.8), 0.07);
    });
  }

  // ---------- 7.11 and 7.12: AgCl, saturated in water and in NaCl solution ----------
  {
    const Rb = 1.6, Hb = 3.4, hw = 2.7, a = 0.34, P = M.SAT.period;
    const glassGeo = new THREE.CylinderGeometry(Rb, Rb, Hb, 48, 1, true), waterGeo = new THREE.CylinderGeometry(Rb - 0.03, Rb - 0.03, hw, 48);
    const glass = shadeMat('board', { opacity: 0.22 }).clone(); glass.side = THREE.DoubleSide; glass.depthWrite = false;
    const water = shadeMat('base', { opacity: 0.18 }).clone(); water.depthWrite = false;
    const ionGeo = { Ag: new THREE.SphereGeometry(0.13, 18, 12), Cl: new THREE.SphereGeometry(0.17, 18, 12), Na: new THREE.SphereGeometry(0.12, 18, 12) };
    const ion = (g, kind, pos) => part(g, ionGeo[kind], { pal: { Ag: 'blue', Cl: 'red', Na: 'dark' }[kind], tone: 'lo', name: { Ag: 'Ag⁺', Cl: 'Cl⁻', Na: 'Na⁺' }[kind], pos });
    const beaker = (k, x, free, nTravel) => {
      const c = V(x, 0, 0), y0 = c.y - Hb / 2, R = M.rng(81 + k);
      const gb = asm(k ? 'beaker2' : 'beaker', root, { title: k ? "AgCl tepu dalam NaCl 0.10 M" : "AgCl tepu dalam air", sub: k ? "ion sepunya, Cl⁻, sudah ada" : "pepejal dan ion pada keseimbangan" });
      const gl = part(gb, glassGeo, { mat: glass, pos: [x, c.y, 0], name: "Kaca", tone: 'faint' }); gl.userData.noEdge = true;
      const wm = part(gb, waterGeo, { mat: water, pos: [x, y0 + 0.06 + hw / 2, 0], name: "Penyelesaian", tone: 'faint' }); wm.userData.noEdge = true;
      part(gb, new THREE.CylinderGeometry(Rb + 0.04, Rb + 0.04, 0.06, 48), { pal: 'paper', tone: 'mid', pos: [x, y0 + 0.03, 0], name: "Kaca" });
      part(gb, new THREE.TorusGeometry(Rb, 0.03, 8, 64), { pal: 'paper', tone: 'mid', pos: [x, y0 + Hb, 0], rot: [Math.PI / 2, 0, 0], name: "Kaca" });
      // the crystal: a 4 × 4 × 2 block of alternating ions on the bottom
      const gs = asm(k ? 'solid2' : 'solid', root, { title: "AgCl pepejal", sub: "kekisi Ag⁺ dan Cl⁻; ditinggalkan daripada Ksp" });
      const sites = [];
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let l = 0; l < 2; l++) {
        const p = [x + (i - 1.5) * a, y0 + 0.06 + 0.17 + l * a, (j - 1.5) * a], kind = (i + j + l) % 2 ? "Cl" : 'Ag';
        if (l === 1) sites.push({ p, kind }); else ion(gs, kind, p);
      }
      const yLo = y0 + 0.06 + 0.17 + 2 * a + 0.2, yHi = y0 + hw - 0.2, w = 0.72 * (Rb - 0.2);
      const wander = () => ({ n: [1 + Math.floor(R() * 3), 1 + Math.floor(R() * 3), 1 + Math.floor(R() * 2)], ph: [R() * TAU, R() * TAU, R() * TAU] });
      const place = (o, cl, out) => out.set(x + w * M.wave(cl, o.n[0], o.ph[0]), (yLo + yHi) / 2 + (yHi - yLo) / 2 * M.wave(cl, o.n[2], o.ph[2]), w * M.wave(cl, o.n[1], o.ph[1]));
      const gi = asm(k ? 'ions2' : 'ions', root, k ? { title: "Ag⁺ dalam larutan NaCl", sub: "jauh lebih sedikit daripada dalam air" } : { title: "Ion yang terlarut", sub: "Ag⁺ dan Cl⁻, meninggalkan dan menyertai semula hablur" });
      const gc = k ? asm('common', root, { title: "Na⁺ dan Cl⁻ daripada NaCl", sub: `${M.KSP.NaCl} M Cl⁻ menolak AgCl kembali menjadi pepejal` }) : gi;
      const movers = free.map(kind => ({ m: ion(kind === 'Ag' ? gi : gc, kind, [x, c.y, 0]), o: wander() }));
      movers.forEach(v => v.m.userData.home = null);
      // travellers: top-layer ions that dissolve, wander and come back to their place; the rest of the top layer stays
      const order = sites.map((_, i) => i).sort(() => R() - 0.5), trav = [];
      order.forEach((si, n) => {
        const st = sites[si];
        if (n < nTravel) { const m = ion(gi, st.kind, st.p); m.userData.home = null; trav.push({ m, s: V(...st.p), o: wander(), per: P / (2 + (n % 2)), ph: n / nTravel }); }
        else ion(gs, st.kind, st.p);
      });
      ups.push(s => {
        for (const v of movers) place(v.o, s.c, v.m.position);
        for (const v of trav) { place(v.o, s.c, P3); v.m.position.copy(v.s).lerp(P3, M.away(s.c, v.per, v.ph)); }
      });
      return c;
    };
    beaker(0, ST.sat - 2.1, ['Ag', 'Ag', "Cl", "Cl"], 6);
    beaker(1, ST.sat + 2.1, ['Ag', ...Array(9).fill("Cl"), ...Array(9).fill("Na")], 2);
    labels.push(mark("dalam air", () => V(ST.sat - 2.1, 2.25, 0), 'board'), mark("dalam NaCl 0.10 M", () => V(ST.sat + 2.1, 2.25, 0), 'board'));
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
