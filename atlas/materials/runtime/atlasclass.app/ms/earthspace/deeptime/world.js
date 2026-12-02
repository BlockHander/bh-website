// The figure: one scene per idea, spread along +x. A tray of 100 atoms decaying beside the halving curve; columns of
// the oldest dated things on Earth, the Moon, Mars and in meteorites; the ocean floor aging away from its ridge; Earth's
// history as a 24-hour clock; and oxygen rising in the air as life changed the planet.
// Colour code: red for what the page is about (parent atoms, Earth's age, the drilled sample, the clock's hand, oxygen),
// blue for a second quantity (daughter atoms, the ocean, the Phanerozoic, the oceans' banded iron).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { V, TAU, mark, mover, ring, slab } from '../es.js';
import * as M from './model.js';

export const ST = { decay: 0, age: 28, seafloor: 56, clock: 84, oxygen: 112 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const ball = new THREE.SphereGeometry(1, 20, 14);
  let nowN = 0;

  // ---------- 4.1 a hundred atoms decaying, and the halving curve ----------
  {
    const x0 = ST.decay - 4, D = M.DECAY, g = 0.55, h = (D.cols - 1) / 2;
    const tray = asm('tray', root, { title: "Sampel 100 atom", sub: "setiap satu mereput pada saat yang rawak" });
    part(tray, box(D.cols * g + 0.4, 0.12, D.cols * g + 0.4), { pal: 'board', tone: 'faint', pos: [x0, -0.12, 0], name: "Dulang" });
    const pa = asm('parent', root, { title: "Atom induk", sub: "radioaktif: katakan uranium-238" }), da = asm('daughter', root, { title: "Atom anak", sub: "hasil reputannya: katakan plumbum-206" });
    const atoms = M.T_DECAY.map((t, i) => {
      const pos = V(x0 + (i % D.cols - h) * g, 0.18, (Math.floor(i / D.cols) - h) * g);
      return { t, p: part(pa, ball, { pal: 'red', tone: 'hi', pos: pos.toArray(), name: "Atom induk" }), d: part(da, new THREE.BoxGeometry(1.4, 1.4, 1.4), { pal: 'blue', tone: 'hi', pos: pos.toArray(), name: "Atom anak" }) };
    });
    atoms.forEach(A => { A.p.scale.setScalar(0.18); A.d.scale.setScalar(0.15); });
    const B = graphBoard(root, { at: [ST.decay + 2.5, -3, 0], x: [0, 4], y: [0, 1], unit: [1.6, 5.2], grid: [1, 0.125], ticks: [1, 0.25] });
    labels.push(...B.tickLabels({ xName: 'half-lives', yName: "induk tinggal" }));
    const cv = asm('halving', root, { title: "Lengkung reputan", sub: "separuh daripada yang tinggal mereput dalam setiap separuh hayat" });
    curve(B, cv, n => M.left(n), 0, 4, { pal: 'ink', r: 0.035, name: "N/N₀ = (1/2)ⁿ" });
    const pd = mover(cv, ball, { pal: 'red', tone: 'hi', name: "Sampel ini" });
    ups.push(s => {
      const n = nowN = M.halvesAt(s.c);
      atoms.forEach(A => { A.p.visible = A.t > n; A.d.visible = A.t <= n; });
      pd.position.copy(B.P(n, M.parentsAt(n) / D.n, 0.1)); pd.scale.setScalar(0.12);
    });
    labels.push({ cls: 'board', html: '', at: () => V(x0, 0.9, -3), text: () => `${M.parentsAt(nowN)} induk · ${D.n - M.parentsAt(nowN)} anak` });
  }

  // ---------- 4.2 the oldest things, dated ----------
  {
    const x0 = ST.age, w = 1.1, hk = 1.35;   // world units per billion years
    const n = M.AGES.length;
    M.AGES.forEach((A, i) => {
      const g = asm(A.key, root, { title: A.what[0].toUpperCase() + A.what.slice(1), sub: `${A.age} bilion tahun` });
      const hh = A.age * hk, x = x0 - (n - 1) * w * 0.65 + i * w * 1.3;
      part(g, box(w, hh, w), { pal: A.key === 'earth' ? 'red' : A.key === 'ocean' ? 'blue' : ['zircon', 'acasta'].includes(A.key) ? 'paper' : 'base', tone: 'mid', pos: [x, -3 + hh / 2, 0], name: A.what, ex: [0, 0, 1.2] });
      labels.push(mark(`${A.age}`, () => V(x, -3 + hh + 0.35, 0), 'tick'), mark(A.where, () => V(x, -3.4, 0.6), 'tick'));
    });
    labels.push(mark("bilion tahun usia", () => V(x0, 4, 0), 'axis'));
  }

  // ---------- 4.3 the ocean floor, youngest at the ridge ----------
  {
    const x0 = ST.seafloor, F = M.FLOOR, D = 3, y0 = -0.4, th = 0.5;
    const oc = asm('crust', root, { title: "Kerak lautan", sub: "dibuat di rabung dan dibawa menjauh di kedua-dua sisi" });
    const stripes = [];
    for (const side of [1, -1]) for (let k = 0; k < F.halfW + 1; k++)
      stripes.push({ side, k, m: mover(oc, box(1, th, D, 0.01), { pal: k % 2 ? 'base' : 'paper', tone: 'mid', name: "Kerak lautan" }) });
    const rg = asm('ridge', root, { title: "Rabung tengah lautan", sub: "magma naik dan menyejuk menjadi kerak baharu: umur sifar" });
    part(rg, box(0.25, 0.9, D, 0.02), { pal: 'red', tone: 'hi', pos: [x0, y0 + 0.1, 0], name: "Permatang" });
    const sea = asm('sea', root, { title: "Lautan", sub: "lebih dalam di atas kerak yang lebih tua dan lebih sejuk" });
    part(sea, box(2 * F.halfW + 0.3, 0.05, D, 0.01), { pal: 'blue', tone: 'lo', pos: [x0, 1.3, 0], name: "Permukaan laut", mat: shadeMat('blue', { opacity: 0.35 }) });
    const ct = asm('cont', root, { title: "Kerak benua", sub: "terlalu ringan untuk tenggelam: sebahagiannya berusia 4 bilion tahun" });
    part(ct, box(2.2, 2.4, D), { pal: 'dark', tone: 'mid', pos: [x0 + F.halfW + 1.25, 0.25, 0], name: "Benua" });
    const pb = asm('drill', root, { title: "Teras gerudi", sub: "umurnya bertambah dengan jarak dari rabung" });
    const pm = mover(pb, cyl(0.12, 2.2, 16), { pal: 'red', tone: 'hi', name: "Teras gerudi" });
    M.SITES.forEach(([km, a]) => { const x = x0 + km / F.kmPerUnit; part(pb, cyl(0.08, 1.6, 12), { pal: 'dark', tone: 'mid', pos: [x, y0 + 0.4, D / 2 - 0.3], name: `Teras: ${a} juta tahun` }); labels.push(mark(`${a} Jt`, () => V(x, y0 + 1.5, D / 2 - 0.3), 'tick')); });
    ups.push(s => {
      const off = M.frac(s.c / F.run) * F.stripe;
      stripes.forEach(S => { const a = Math.max(0, S.k + off - 0.5), b = Math.min(F.halfW, S.k + off + 0.5), len = b - a;
        S.m.visible = len > 0.02; if (!S.m.visible) return; S.m.scale.set(len, 1, 1); S.m.position.set(x0 + S.side * (a + b) / 2, y0 - 0.025 * (a + b) / 2, 0); });
      const km = M.probeKm(s.c); pm.position.set(x0 + km / F.kmPerUnit, y0 + 0.6, 0); pm.visible = km > 30;
    });
    labels.push(mark("rabung: 0", () => V(x0, y0 + 1.05, 0), 'board'), ...[2, 4, 6].flatMap(d => [-1, 1].map(sd => mark(`${Math.round(M.ageAt(d * F.kmPerUnit))} Jt`, () => V(x0 + sd * d, y0 - 0.75, D / 2), 'tick'))),
      mark('continent', () => V(x0 + F.halfW + 1.25, 1.8, 0), 'tick'));
  }

  // ---------- 4.4 Earth's history on a 24-hour clock ----------
  {
    const x0 = ST.clock, R = 4.4, ang = h => Math.PI / 2 - TAU * h / 24;   // midnight at the top, clockwise
    M.EONS.forEach((e, i) => {
      const g = asm(e.key, root, { title: `Eon ${e.name}`, sub: `${e.from} hingga ${e.to} bilion tahun lalu` });
      const a0 = ang(M.clockH(e.to)), a1 = ang(M.clockH(e.from));
      part(g, ring(R * 0.62, R, 0.3 + 0.06 * i, 72, a0, a1), { pal: e.key === 'phanerozoic' ? 'blue' : ['paper', 'base', 'board'][i], tone: 'mid', pos: [x0, 0, 0], name: `Eon ${e.name}` });
      const mid = (a0 + a1) / 2; labels.push(mark(e.name, () => V(x0 + R * 0.81 * Math.cos(mid), R * 0.81 * Math.sin(mid), 0.4), e.key === 'phanerozoic' ? 'tick' : 'mark'));
    });
    const ev = asm('events', root, { title: "Peristiwa dalam sejarah Bumi", sub: `1 jam pada jam = ${Math.round(M.MYR_PER_HOUR)} juta tahun` });
    M.EVENTS.filter(([n]) => ["zirkon tertua", "tanda hidupan paling awal", "oksigen terkumpul dalam udara", 'Cambrian explosion', 'end-Permian extinction', 'dinosaurs die out'].includes(n)).forEach(([n, ga], i) => { const a = ang(M.clockH(ga)); part(ev, box(0.05, 0.5, 0.05), { pal: 'ink', tone: 'hi', pos: [x0 + (R + 0.3) * Math.cos(a), (R + 0.3) * Math.sin(a), 0], rot: [0, 0, a - Math.PI / 2], name: n });
      labels.push(mark(n, () => V(x0 + (R + 1.1 + (i % 2) * 0.6) * Math.cos(a), (R + 1.1 + (i % 2) * 0.6) * Math.sin(a), 0), 'tick')); });
    for (let h = 0; h < 24; h += 3) { const a = ang(h); labels.push(mark(`${h}:00`, () => V(x0 + R * 0.5 * Math.cos(a), R * 0.5 * Math.sin(a), 0.3), 'tick')); }
    const hd = asm('hand', root, { title: "Jarum jam", sub: "tengah malam ke tengah malam: pembentukan Bumi hingga hari ini" });
    const hand = rod(hd, { r: 0.06, pal: 'red', tone: 'hi', name: "Jarum" });
    part(hd, ball, { pal: 'red', tone: 'hi', pos: [x0, 0, 0.3], name: "Hab" }).scale.setScalar(0.18);
    ups.push(s => { const a = ang(M.clockNow(s.c)); setRod(hand, V(x0, 0, 0.35), V(x0 + R * 0.95 * Math.cos(a), R * 0.95 * Math.sin(a), 0.35)); });
  }

  // ---------- 4.5 oxygen in the air through time ----------
  {
    const x0 = ST.oxygen;
    const B = graphBoard(root, { at: [x0 + 5, -2.8, 0], x: [-4, 0], y: [0, 1.1], unit: [2.5, 5], grid: [0.5, 0.25], ticks: [1, 0.25], axes: false });
    const P = (ga, f, lift = 0.05) => B.P(-ga, f, lift);
    const cv = asm('o2', root, { title: "Oksigen dalam udara", sub: "sebagai bahagian daripada paras hari ini (skema)" });
    const lc = liveCurve(B, cv, { pal: 'red', r: 0.045, name: "Oksigen" });
    const pm = mover(cv, ball, { pal: 'red', tone: 'hi', name: "Kini pada lengkung" });
    const gz = asm('goe', root, { title: "Peristiwa Pengoksidaan Besar", sub: `${M.GOE[0]} hingga ${M.GOE[1]} bilion tahun lalu` });
    part(gz, box((M.GOE[0] - M.GOE[1]) * 2.5, 5.5, 0.04), { pal: 'red', tone: 'faint', pos: [P((M.GOE[0] + M.GOE[1]) / 2, 0).x, -2.8 + 2.75, -0.02], name: "Peristiwa Pengoksidaan Besar", mat: shadeMat('red', { opacity: 0.15 }) });
    const lf = asm('life', root, { title: "Peristiwa penting hidupan", sub: "apa yang dilakukan benda hidup kepada planet, dan sebaliknya" });
    [[M.STROMATOLITE, 'stromatolites'], [M.GOE[0], "oksigen daripada sianobakteria"], [0.539, "haiwan mempelbagai"], [0.47, 'plants on land']].forEach(([ga, n], i) => {
      part(lf, box(0.04, 0.6, 0.04), { pal: 'ink', tone: 'hi', pos: [P(ga, 0).x, -2.8 + 0.3, 0.05], name: n });
      labels.push(mark(n, () => P(ga, 0.14 + 0.13 * (i % 2)), 'tick'));
    });
    ups.push(s => { const ga = M.oxyGa(s.c); lc.set(x => M.o2At(-x), -4, -ga); pm.position.copy(P(ga, M.o2At(ga), 0.12)); pm.scale.setScalar(0.13); });
    labels.push(...[4, 3, 2, 1, 0].map(g => mark(`${g}`, () => P(g, 0).add(V(0, -0.35, 0)), 'tick')), ...[0.5, 1].map(f => mark(`${f * 100}%`, () => P(4, f).add(V(-0.45, 0, 0)), 'tick')),
      mark("bilion tahun lalu", () => P(2, 0).add(V(0, -0.85, 0)), 'axis'), mark("oksigen, % daripada paras hari ini", () => P(4, 1.1).add(V(1.4, 0.4, 0)), 'axis'));
  }

  return { labels, update(s) { ups.forEach(f => f(s)); } };
}
