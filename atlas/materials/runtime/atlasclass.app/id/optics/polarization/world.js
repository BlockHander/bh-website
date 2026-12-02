// The figure for Polarization: one scene per idea, spread along +x. Light travels along +x; its electric field swings
// in the y–z plane, so these scenes are drawn in three dimensions and seen from a little to the side. Colour code: red
// is the light arriving (or the y part of the field, or s), blue the light leaving (or the z part, or p); ink is the
// field itself.
import * as THREE from 'three';
import { graphBoard, curve, dot, rod, setRod, V } from '../kit.js';
import { part, box, lines, arrow, setArrow } from '../engine/parts.js';
import { ray, glassMat, trace, mark, live } from '../light.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { states: 0, malus: 32, brewster: 64, plate: 96, scatter: 128 };

const TAU = 2 * Math.PI;
// a polarizer: a thin grey disc facing along x, with its transmission axis drawn across it. g.turn(deg from +y)
function polarizer(parent, x, name) {
  const g = new THREE.Group(); parent.add(g); g.position.set(x, 0, 0);
  part(g, new THREE.CylinderGeometry(1.9, 1.9, 0.08, 48).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'lo', name, mat: glassMat(0.35) });
  const ring = part(g, new THREE.TorusGeometry(1.9, 0.06, 10, 64).rotateY(Math.PI / 2), { pal: 'dark', tone: 'mid', name });
  const ax = part(g, new THREE.CylinderGeometry(0.05, 0.05, 3.6, 12), { pal: 'ink', tone: 'hi', name: `${name}: sumbu transmisi`, pos: [0.06, 0, 0] });
  ax.userData.home = ring.userData.home = null;
  g.turn = deg => { ax.rotation.x = deg * Math.PI / 180; };
  return g;
}
// field arrows from the axis at n points along [a, b]: set(fn(x) → [Ey, Ez])
function fieldArrows(parent, n, a, b, { pal = 'ink', name = "Medan listrik", r = 0.022 } = {}) {
  const list = Array.from({ length: n }, () => arrow(parent, pal, { r, head: 0.16, headR: 0.07, name }));
  const from = V(), vec = V();
  return fn => list.forEach((m, i) => { const x = a + (b - a) * (i + 0.5) / n, [ey, ez] = fn(x); setArrow(m, from.set(x, 0, 0), vec.set(0, ey, ez)); });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = (s, k) => M.T(s, k);

  // ---------- 7.1 the states: the y and z parts of the field and the phase between them ----------
  {
    const X = ST.states, a = X - 7.5, b = X + 7.5, lam = 5, A = 1.7;
    lines(root, [a - 0.5, 0, 0, b + 2.6, 0, 0], COLOR.axis);
    const yg = asm('eY', root, { title: "Bagian y medan", sub: "E_y = E cos(kx − ωt)" }), zg = asm('eZ', root, { title: "Bagian z medan", sub: "E_z = E cos(kx − ωt − φ)" });
    const wy = trace(yg, { n: 160, pal: 'red', tone: 'mid', r: 0.02, name: "bagian y" }), wz = trace(zg, { n: 160, pal: 'blue', tone: 'mid', r: 0.02, name: "bagian z" });
    const fg = asm('eField', root, { title: "Medan listrik", sub: "jumlah kedua bagian, digambar sepanjang berkas" });
    const tip = trace(fg, { n: 200, pal: 'ink', r: 0.035, name: "Ujung medan" }), arr = fieldArrows(fg, 18, a, b);
    const eg = asm('endOn', root, { title: "Memandang sepanjang berkas", sub: "lintasan yang digambar ujung medan dalam satu siklus" });
    const xs = b + 2.2;
    part(eg, box(0.06, 4.4, 4.4, 0.02), { pal: 'board', tone: 'faint', name: "Pandangan dari ujung", pos: [xs + 0.1, 0, 0] });
    lines(eg, [xs, -2, 0, xs, 2, 0, xs, 0, -2, xs, 0, 2], COLOR.grid);
    const ell = trace(eg, { n: 72, pal: 'ink', tone: 'mid', r: 0.025, name: "Lintasan ujung" }), now = arrow(eg, 'ink', { r: 0.03, head: 0.2, headR: 0.09, name: "Medan saat ini" });
    let phi = 0;
    labels.push(live(() => V(X - 7.5, 3.2, 0), () => `<i>φ</i> = ${(phi / Math.PI).toFixed(2)}π`, 'vec'), live(() => V(xs - 1.5, 3.2, 0), () => M.stateName(phi), 'board'),
      mark("<i>y</i>", () => V(a - 0.6, A + 0.2, 0), 'axis'), mark("<i>z</i>", () => V(a - 0.6, 0, A + 0.3), 'axis'), mark("<i>x</i>", () => V(b + 0.9, -0.35, 0), 'axis'));
    const pts = Array.from({ length: 201 }, () => V()), py = Array.from({ length: 161 }, () => V()), pz = Array.from({ length: 161 }, () => V()), pe = Array.from({ length: 73 }, () => V()), v = V();
    ups.push(s => {
      const c = t(s, 'states'), w = TAU * c / M.PERIOD; phi = M.phiOf(c);
      const E = x => { const ps = TAU * (x - X) / lam - w; return [A * Math.cos(ps), A * Math.cos(ps - phi)]; };
      pts.forEach((p, i) => { const x = a + (b - a) * i / 200, [ey, ez] = E(x); p.set(x, ey, ez); }); tip.set(pts);
      py.forEach((p, i) => { const x = a + (b - a) * i / 160; p.set(x, E(x)[0], 0); }); wy.set(py);
      pz.forEach((p, i) => { const x = a + (b - a) * i / 160; p.set(x, 0, E(x)[1]); }); wz.set(pz);
      arr(E);
      pe.forEach((p, i) => { const ps = TAU * i / 72; p.set(xs, A * Math.cos(ps), A * Math.cos(ps - phi)); }); ell.set(pe);
      const [ey, ez] = E(b); setArrow(now, V(xs, 0, 0), v.set(0, ey, ez));
    });
  }

  // ---------- 7.2 Malus: unpolarized → first polarizer (half) → second at θ (cos² θ) ----------
  {
    const X = ST.malus, lam = 3, A = 1.6, x1 = X - 2.5, x2 = X + 2.5, a = X - 9, b = X + 9;
    lines(root, [a, 0, 0, b, 0, 0], COLOR.axis);
    const ug = asm('unpol', root, { title: "Cahaya tak terpolarisasi", sub: "medannya berayun ke segala arah, berubah arah secara acak" });
    const un = [0, 1, 2].map(() => trace(ug, { n: 80, pal: 'ink', tone: 'lo', r: 0.018, name: "Cahaya tak terpolarisasi" }));
    const p1g = asm('pol1', root, { title: "Polarisator pertama", sub: "hanya meneruskan bagian medan yang searah sumbunya" }), P1 = polarizer(p1g, x1, "Polarisator pertama");
    const mg = asm('between', root, { title: "Cahaya terpolarisasi", sub: "setengah intensitas, medan sepanjang sumbu pertama" });
    const mid = trace(mg, { n: 80, pal: 'red', r: 0.03, name: "Cahaya di antara kedua polarisator" });
    const p2g = asm('pol2', root, { title: "Polarisator kedua", sub: "diputar θ dari yang pertama" }), P2 = polarizer(p2g, x2, "Polarisator kedua");
    const og = asm('after', root, { title: "Cahaya yang lolos", sub: "I = ½ I₀ cos² θ" });
    const out = trace(og, { n: 80, pal: 'blue', r: 0.03, name: "Cahaya yang diteruskan" });
    P1.turn(0);
    const G = graphBoard(root, { at: [X - 4.5, -6.2, 0], x: [0, 90], y: [0, 0.5], unit: [0.1, 6], grid: [15, 0.1], ticks: [30, 0.25], axes: true });
    const gg = asm('malusPlot', root, { title: "Hukum Malus", sub: "intensitas yang melewati kedua polarisator saat θ berputar" });
    curve(G, gg, th => 0.5 * M.malus(th), 0, 90, { pal: 'ink', name: "I / I₀ = ½ cos² θ" });
    const pd = dot(gg, { pal: 'blue', r: 0.14, name: "Sekarang" }); pd.userData.home = null;
    let th = 0;
    labels.push(...G.tickLabels({ xName: "θ (°)", yName: "<i>I</i> / <i>I</i><sub>0</sub>" }),
      live(() => V(x2 + 0.6, 2.6, 0), () => `<i>θ</i> = ${th.toFixed(0)}°`, 'vec'), live(() => V(b - 2.5, 2.6, 0), () => `${(0.5 * M.malus(th)).toFixed(2)} <i>I</i><sub>0</sub>`, "vec blue"),
      mark("½ <i>I</i><sub>0</sub>", () => V(X - 1.4, 2.6, 0), "vec red"), mark("<i>I</i><sub>0</sub>", () => V(a + 1, 2.6, 0), 'vec'));
    const buf = Array.from({ length: 81 }, () => V());
    const run = (m, x0, x3, amp, deg, w) => { const d = deg * Math.PI / 180; buf.forEach((p, i) => { const x = x0 + (x3 - x0) * i / 80, e = amp * Math.cos(TAU * (x - X) / lam - w); p.set(x, e * Math.cos(d), e * Math.sin(d)); }); m.set(buf); };
    ups.push(s => {
      const c = t(s, 'malus'), w = TAU * c / M.PERIOD; th = M.malusAngle(c);
      un.forEach((m, k) => run(m, a, x1, A, k * 60 + 15, w + k * 2.1));
      run(mid, x1, x2, A / Math.SQRT2, 0, w);
      P2.turn(th);
      const amp = A / Math.SQRT2 * Math.cos(th * Math.PI / 180);
      run(out, x2, b, Math.max(amp, 1e-3), th, w); out.visible = amp > 0.02;
      pd.position.copy(G.P(th, 0.5 * M.malus(th), 0.1));
    });
  }

  // ---------- 7.3 Brewster: at tan θ = n, the reflected light is purely s ----------
  {
    const X = ST.brewster, U = 0.55, B = graphBoard(root, { at: [X - 3.5, 0, 0], x: [-7, 7], y: [-6, 6], unit: U, grid: [1, 1], axes: false });
    const gl = asm('glass', root, { title: "Kaca", sub: `n = ${M.BR.n2.toFixed(2)}` });
    part(gl, box(14 * U + 0.3, 6 * U + 0.15, 0.4, 0.04), { tone: 'mid', name: "Kaca", mat: glassMat(0.26), pos: [B.P(0, -3).x, B.P(0, -3).y, 0] });
    lines(root, [...B.P(0, 5.5, 0.25).toArray(), ...B.P(0, -5.5, 0.25).toArray()], COLOR.axis);
    const ig = asm('incident', root, { title: "Cahaya tak terpolarisasi yang datang", sub: "baik s (melintang halaman) maupun p (di dalam halaman)" });
    const rg = asm('reflected', root, { title: "Cahaya pantul", sub: "p memudar hingga tak ada pada sudut Brewster" });
    const tg = asm('refracted', root, { title: "Cahaya bias", sub: "membawa seluruh cahaya p pada sudut Brewster" });
    const inc = ray(ig, "Cahaya datang", { legs: 1 }), ref = ray(rg, "Cahaya pantul", { legs: 1, pal: 'blue' }), tra = ray(tg, "Cahaya bias", { legs: 1 });
    // the field marks on each ray: p as short strokes in the page, s as short strokes out of the page
    const mk = (g, n, pal, name) => Array.from({ length: n }, () => rod(g, { r: 0.035, pal, name }));
    const ip = mk(ig, 3, 'blue', "bagian p"), is = mk(ig, 3, 'red', "bagian s"), rp = mk(rg, 3, 'blue', "bagian p"), rs = mk(rg, 3, 'red', "bagian s"), tp = mk(tg, 3, 'blue', "bagian p"), ts = mk(tg, 3, 'red', "bagian s");
    const G = graphBoard(root, { at: [X - 3.5 - 4.5, -9.6, 0], x: [0, 90], y: [0, 1], unit: [0.1, 4], grid: [15, 0.1], ticks: [30, 0.5], axes: true });
    const fg = asm('fresnelPlot', root, { title: "Seberapa banyak yang dipantulkan", sub: "reflektansi Fresnel untuk cahaya s dan p, dari udara ke kaca" });
    curve(G, fg, x => M.fresnel(x).Rs, 0, 89.9, { pal: 'red', name: "reflektansi s" }); curve(G, fg, x => M.fresnel(x).Rp, 0, 89.9, { pal: 'blue', name: "reflektansi p" });
    const ds = dot(fg, { pal: 'red', r: 0.12, name: "s saat ini" }), dp = dot(fg, { pal: 'blue', r: 0.12, name: "p saat ini" }); ds.userData.home = dp.userData.home = null;
    let th = 0;
    labels.push(...G.tickLabels({ xName: "θ (°)", yName: "<i>R</i>" }), mark("<i>R</i><sub>s</sub>", () => G.P(80, 0.86), "vec red"), mark("<i>R</i><sub>p</sub>", () => G.P(64, 0.12), "vec blue"),
      mark('air', () => B.P(-6.6, 5.4), 'board'), mark('glass', () => B.P(-6.6, -0.7), 'board'),
      live(() => B.P(-6.6, 4.4), () => `<i>θ</i> = ${th.toFixed(1)}°`, 'vec'),
      live(() => B.P(2.2, 5.4), () => `<i>R</i><sub>s</sub> ${(M.fresnel(th).Rs * 100).toFixed(1)}% &nbsp; <i>R</i><sub>p</sub> ${(M.fresnel(th).Rp * 100).toFixed(1)}%`, 'vec'),
      live(() => B.P(1.6, -5.4), () => `pantul terhadap bias ${(180 - th - M.snellT(th)).toFixed(1)}°`, 'board'));
    const L = 7, unit = (x, y) => V(x, y, 0);
    const marks = (list, kind, P0, d, amp) => list.forEach((m, k) => {
      const c = P0.clone().addScaledVector(d, (k + 1) / 4), half = 0.45 * Math.min(amp, 1.2), u = d.clone().normalize(), side = kind === 'p' ? V(-u.y, u.x, 0) : V(0, 0, 1);
      setRod(m, c.clone().addScaledVector(side, -half), c.clone().addScaledVector(side, half)); m.visible = amp > 0.04;
      if (kind === 's') m.scale.x = m.scale.z = 2.6 * Math.min(amp, 1.2);
    });
    ups.push(s => {
      th = M.brTheta(t(s, 'brewster'));
      const i = th * Math.PI / 180, tt = M.snellT(th) * Math.PI / 180, O = B.P(0, 0, 0.4);
      const din = unit(Math.sin(i), -Math.cos(i)), dre = unit(Math.sin(i), Math.cos(i)), dtr = unit(Math.sin(tt), -Math.cos(tt));
      const S = O.clone().addScaledVector(din, -L * U), R = O.clone().addScaledVector(dre, L * U), Tr = O.clone().addScaledVector(dtr, 5.8 * U);
      inc([S, O]); ref([O, R]); tra([O, Tr]);
      const f = M.fresnel(th);
      marks(ip, 'p', S, din.clone().multiplyScalar(L * U), 1); marks(is, 's', S, din.clone().multiplyScalar(L * U), 1);
      marks(rp, 'p', O, dre.clone().multiplyScalar(L * U), Math.sqrt(f.Rp / 0.6)); marks(rs, 's', O, dre.clone().multiplyScalar(L * U), Math.sqrt(f.Rs / 0.6));
      marks(tp, 'p', O, dtr.clone().multiplyScalar(5.8 * U), Math.sqrt(1 - f.Rp)); marks(ts, 's', O, dtr.clone().multiplyScalar(5.8 * U), Math.sqrt(1 - f.Rs));
      ds.position.copy(G.P(th, f.Rs, 0.1)); dp.position.copy(G.P(th, f.Rp, 0.1));
    });
  }

  // ---------- 7.4 a wave plate: the slow part falls behind; linear in, elliptical, circular, turned linear out ----------
  {
    const X = ST.plate, a = X - 9, b = X + 9, p0 = X - 1.5, p1 = X + 1.5, lam = 4, A = 1.4;
    lines(root, [a - 0.5, 0, 0, b + 2.6, 0, 0], COLOR.axis);
    const pg = asm('plate', root, { title: "Pelat gelombang", sub: "sepotong kristal birefringen: kuarsa, mika, atau plastik yang diregangkan" });
    part(pg, box(p1 - p0, 4.2, 4.2, 0.04), { tone: 'mid', name: "Pelat gelombang", mat: glassMat(0.22), pos: [X, 0, 0] });
    const ag = asm('axes', root, { title: "Sumbu cepat dan sumbu lambat", sub: "cahaya yang terpolarisasi sepanjang yang satu merambat lebih cepat daripada sepanjang yang lain" });
    const fa = rod(ag, { r: 0.04, pal: 'red', name: "Sumbu cepat" }), sa = rod(ag, { r: 0.04, pal: 'blue', name: "Sumbu lambat" });
    setRod(fa, V(p0 - 0.05, -2, 0), V(p0 - 0.05, 2, 0)); setRod(sa, V(p0 - 0.05, 0, -2), V(p0 - 0.05, 0, 2));
    const ig = asm('inLight', root, { title: "Cahaya yang datang", sub: "terpolarisasi linear pada 45° terhadap sumbu-sumbunya: bagian cepat dan lambat sama besar" });
    const og = asm('outLight', root, { title: "Cahaya yang keluar", sub: "bagian lambat tertinggal sebesar Γ" });
    const tin = trace(ig, { n: 80, pal: 'ink', r: 0.035, name: "Cahaya yang datang" }), tmid = trace(pg, { n: 40, pal: 'ink', tone: 'mid', r: 0.03, name: "Cahaya di dalam pelat" }), tout = trace(og, { n: 120, pal: 'ink', r: 0.035, name: "Cahaya yang keluar" });
    const ain = fieldArrows(ig, 7, a, p0), aout = fieldArrows(og, 10, p1, b);
    const eg = asm('exitEnd', root, { title: "Cahaya yang keluar, dilihat dari ujung", sub: "lintasan ujung medan" });
    const xs = b + 2.2;
    part(eg, box(0.06, 4, 4, 0.02), { pal: 'board', tone: 'faint', name: "Pandangan dari ujung", pos: [xs + 0.1, 0, 0] });
    lines(eg, [xs, -1.8, 0, xs, 1.8, 0, xs, 0, -1.8, xs, 0, 1.8], COLOR.grid);
    const ell = trace(eg, { n: 72, pal: 'ink', tone: 'mid', r: 0.025, name: "Lintasan ujung" });
    let g = 0;
    const state = () => { const q = g / (2 * Math.PI); return q < 0.01 ? "linear, tidak berubah" : Math.abs(q - 0.25) < 0.012 ? "melingkar (seperempat gelombang)" : q > 0.49 ? "linear, diputar 90° (setengah gelombang)" : 'elliptical'; };
    labels.push(live(() => V(X - 6.5, 3.2, 0), () => `<i>Γ</i> = ${(g / (2 * Math.PI)).toFixed(3)} <i>λ</i>`, 'vec'), live(() => V(xs - 1.6, 3.0, 0), () => state(), 'board'),
      mark('fast', () => V(p0 - 0.3, 2.3, 0), "vec red"), mark('slow', () => V(p0 - 0.3, 0, 2.4), "vec blue"));
    const phase = x => (x <= p0 ? 0 : x >= p1 ? g : g * (x - p0) / (p1 - p0));
    const buf = n => Array.from({ length: n + 1 }, () => V()), b1 = buf(80), b2 = buf(40), b3 = buf(120), be = buf(72);
    ups.push(s => {
      const c = t(s, 'plate'), w = TAU * c / M.PERIOD; g = M.gammaOf(c);
      const E = x => { const ps = TAU * (x - X) / lam - w; return [A * Math.cos(ps), A * Math.cos(ps - phase(x))]; };
      const fill = (arr, x0, x3) => arr.forEach((p, i) => { const x = x0 + (x3 - x0) * i / (arr.length - 1), [ey, ez] = E(x); p.set(x, ey, ez); });
      fill(b1, a, p0); tin.set(b1); fill(b2, p0, p1); tmid.set(b2); fill(b3, p1, b); tout.set(b3);
      ain(E); aout(E);
      be.forEach((p, i) => { const ps = TAU * i / 72; p.set(xs, A * Math.cos(ps), A * Math.cos(ps - g)); }); ell.set(be);
    });
  }

  // ---------- 7.5 scattering: small molecules scatter blue most, and the light at 90° is polarized ----------
  {
    const X = ST.scatter, lam = 2.4, A = 1.1, Mx = X - 3, My = 0;
    lines(root, [X - 11, 0, 0, X + 3, 0, 0], COLOR.axis);
    const sg = asm('sunlight', root, { title: "Sinar matahari", sub: "tak terpolarisasi: medan sepanjang y dan z dalam bagian yang sama" });
    const sy = trace(sg, { n: 80, pal: 'red', tone: 'mid', r: 0.025, name: "Cahaya matahari, bagian y" }), sz = trace(sg, { n: 80, pal: 'red', tone: 'mid', r: 0.025, name: "Cahaya matahari, bagian z" });
    const mg = asm('molecule', root, { title: "Molekul udara", sub: "elektronnya didorong bergetar sepanjang y dan z" });
    const mol = dot(mg, { pal: 'paper', r: 0.35, name: "Molekul udara" }); mol.position.set(Mx, My, 0);
    const ug = asm('scatterUp', root, { title: "Cahaya yang dihamburkan ke atas", sub: "hanya getaran z yang mengirim cahaya ke arah ini: terpolarisasi sepanjang z" });
    const up = trace(ug, { n: 80, pal: 'blue', r: 0.035, name: "Cahaya hamburan" });
    const fg = asm('forward', root, { title: "Berkas yang terus berjalan", sub: "sedikit cahaya yang lebih biru telah diambil" });
    const fy = trace(fg, { n: 40, pal: 'red', tone: 'lo', r: 0.02, name: "Cahaya matahari yang terus berjalan" }), fz = trace(fg, { n: 40, pal: 'red', tone: 'lo', r: 0.02, name: "Cahaya matahari yang terus berjalan" });
    const G = graphBoard(root, { at: [X - 7.5 - 400 * 0.03, -7.2, 0], x: [400, 700], y: [0, 10], unit: [0.03, 0.4], grid: [50, 1], ticks: [100, 5], axes: true });
    const pg = asm('scatterPlot', root, { title: "Seberapa kuat tiap warna dihamburkan", sub: "Rayleigh: ∝ 1/λ⁴, dibandingkan dengan merah pada 700 nm" });
    curve(G, pg, l => M.rayleighRel(l), 400, 700, { pal: 'ink', name: "(700 nm / λ)⁴" });
    const pd = dot(pg, { pal: 'blue', r: 0.14, name: "Sekarang" }); pd.userData.home = null;
    let l = 0;
    labels.push(...G.tickLabels({ xName: "λ (nm)", yName: 'scattering' }), live(() => G.P(560, 9), () => `${l.toFixed(0)} nm: ${M.rayleighRel(l).toFixed(2)}×`, 'vec'),
      mark('sun', () => V(X - 11, 1.6, 0), 'board'), mark("bagi pengamat di atas", () => V(Mx + 0.5, 6.6, 0), 'board'));
    const buf = n => Array.from({ length: n + 1 }, () => V()), b1 = buf(80), b2 = buf(80), b3 = buf(80), b4 = buf(40), b5 = buf(40);
    ups.push(s => {
      const c = t(s, 'scatter'), w = TAU * c / M.PERIOD; l = M.lamOf(c);
      const ph = x => TAU * x / lam - w;
      b1.forEach((p, i) => { const x = X - 11 + (Mx - X + 11) * i / 80; p.set(x, A * Math.cos(ph(x)), 0); }); sy.set(b1);
      b2.forEach((p, i) => { const x = X - 11 + (Mx - X + 11) * i / 80; p.set(x, 0, A * Math.cos(ph(x) + 1.3)); }); sz.set(b2);
      b3.forEach((p, i) => { const y = 0.4 + 5.6 * i / 80; p.set(Mx, y, 0.9 * A * Math.cos(TAU * y / lam - w + 1.3)); }); up.set(b3);
      b4.forEach((p, i) => { const x = Mx + 0.4 + 5 * i / 40; p.set(x, 0.85 * A * Math.cos(ph(x)), 0); }); fy.set(b4);
      b5.forEach((p, i) => { const x = Mx + 0.4 + 5 * i / 40; p.set(x, 0, 0.85 * A * Math.cos(ph(x) + 1.3)); }); fz.set(b5);
      pd.position.copy(G.P(l, M.rayleighRel(l), 0.1));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
