// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Atoms are the molecules kit's balls at stick-model size (C ink, O red, H paper); bonds are sticks that break and form.
// Color code: red for what the page is about (the oxygen a fuel takes, the CO₂ it makes, the marker, a flame, H⁺ ions);
// blue for a second actor (carbon monoxide, the electrons in a fuel cell's circuit).
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, arrow, setArrow, lines, shadeMat } from '../engine/parts.js';
import { ELEMENTS } from '../molecules.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { burn: 0, oxy: 30, fossil: 58, energy: 86, bio: 114, cell: 142 };
const TAU = Math.PI * 2;
const { smooth, frac } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const unit = new THREE.SphereGeometry(1, 28, 18);
const ball = (parent, pal, r, name, tone = 'mid') => { const m = part(parent, unit, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; m.userData.r = r; return m; };
const mover = (parent, el, name, k = 0.55) => { const [pal, r] = ELEMENTS[el] ?? ELEMENTS.X; return ball(parent, pal, r * k, name ?? el); };
const stick = (parent, name = "बंध", r = 0.05) => rod(parent, { r, pal: 'dark', tone: 'lo', name });
// a stick between two atoms, or hidden (w: 0…1 grows it in from nothing)
const join = (m, a, b, w = 1) => { if (w < 0.02) { m.visible = false; return; } setRod(m, a.position, b.position); m.scale.x = m.scale.z = w; };
// a fade at both ends of a trip s ∈ [0, 1]
const ends = (s, e = 0.12) => smooth(s / e) * (1 - smooth((s - 1 + e) / e));
const NAMES = { C: "कार्बन", H: "हाइड्रोजन", O: "ऑक्सीजन" };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = M.tOf;
  const tmp = V(), tmp2 = V(), side = V();

  // ---------- 1.3 complete and incomplete combustion of methane, atom by atom ----------
  {
    const X = ST.burn;
    // each atom: [element, start (x, y), end (x, y)] about the row's centre; bonds [i, j, order] before and after
    const rows = [
      { key: 'complete', y: 2.4, title: "पूर्ण: CH<sub>4</sub> + 2O<sub>2</sub> → CO<sub>2</sub> + 2H<sub>2</sub>O", q: -M.FUELS.ch4.dHc,
        atoms: [['C', [-4, 0], [2, 0]], ['H', [-3.5, 0.5], [3.75, 0.4]], ['H', [-4.5, 0.5], [4.65, 0.4]], ['H', [-3.5, -0.5], [3.75, -0.95]], ['H', [-4.5, -0.5], [4.65, -0.95]],
          ['O', [-2.32, 0.6], [1.35, 0]], ['O', [-1.68, 0.6], [4.2, 0.75]], ['O', [-2.32, -0.6], [2.65, 0]], ['O', [-1.68, -0.6], [4.2, -0.6]]],
        before: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [5, 6, 2], [7, 8, 2]],
        after: [[0, 5, 2], [0, 7, 2], [6, 1, 1], [6, 2, 1], [8, 3, 1], [8, 4, 1]] },
      { key: 'incomplete', y: -2.6, title: "अपूर्ण: 2CH<sub>4</sub> + 3O<sub>2</sub> → 2CO + 4H<sub>2</sub>O", q: 2 * M.Q_CO,
        atoms: [['C', [-4.2, 0.75], [1.2, 0.6]], ['H', [-3.78, 1.11], [2.95, 0.55]], ['H', [-4.62, 1.11], [3.85, 0.55]], ['H', [-3.78, 0.39], [4.45, 0.55]], ['H', [-4.62, 0.39], [5.35, 0.55]],
          ['C', [-4.2, -0.75], [1.2, -0.6]], ['H', [-3.78, -0.39], [2.95, -0.95]], ['H', [-4.62, -0.39], [3.85, -0.95]], ['H', [-3.78, -1.11], [4.45, -0.95]], ['H', [-4.62, -1.11], [5.35, -0.95]],
          ['O', [-2.32, 1.0], [1.8, 0.6]], ['O', [-1.68, 1.0], [3.4, 0.9]], ['O', [-2.32, 0], [4.9, 0.9]], ['O', [-1.68, 0], [3.4, -0.6]], ['O', [-2.32, -1.0], [1.8, -0.6]], ['O', [-1.68, -1.0], [4.9, -0.6]]],
        before: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [5, 6, 1], [5, 7, 1], [5, 8, 1], [5, 9, 1], [10, 11, 2], [12, 13, 2], [14, 15, 2]],
        after: [[0, 10, 3], [5, 14, 3], [11, 1, 1], [11, 2, 1], [12, 3, 1], [12, 4, 1], [13, 6, 1], [13, 7, 1], [15, 8, 1], [15, 9, 1]] },
    ];
    const hg = asm('heatOut', root, { title: "मुक्त ऊर्जा", sub: "और अधिक जब कार्बन पूरी तरह CO₂ तक जाता है" });
    const R = rows.map(rw => {
      const g = asm(rw.key, root, { title: rw.key === 'complete' ? "पूर्ण दहन" : "अपूर्ण दहन", sub: rw.key === 'complete' ? "पर्याप्त ऑक्सीजन: कार्बन डाइऑक्साइड और जल" : "बहुत कम ऑक्सीजन: कार्बन मोनोऑक्साइड और जल" });
      const atoms = rw.atoms.map(([el]) => mover(g, el, NAMES[el]));
      const bonds = list => list.map(([i, j, n]) => ({ i, j, n, m: Array.from({ length: n }, () => stick(g, n === 1 ? "एकल आबंध" : n === 2 ? "द्विआबंध" : "त्रिआबंध", 0.04)) }));
      const ar = arrow(g, 'ink', { r: 0.035, head: 0.25, headR: 0.12, name: "अभिक्रिया का तीर" });
      setArrow(ar, V(X - 0.75, rw.y, 0), V(1.3, 0, 0));
      const heat = arrow(hg, 'red', { r: 0.05, head: 0.28, headR: 0.15, name: "ऊष्मा बाहर" });
      return { rw, atoms, before: bonds(rw.before), after: bonds(rw.after), heat };
    });
    labels.push(...rows.map(rw => mark(rw.title, () => V(X + 0.3, rw.y + 1.75, 0), 'board')),
      ...rows.map(rw => live(() => V(X - 0.1, rw.y - 1.55, 0.3), () => M.burnU(t(cur, 'burn')) > 0.9 ? `${rw.q.toFixed(0)} kJ बाहर` : '', "vec red")));
    let cur = { c: 0 };
    const place = (b, atoms, w, Y) => b.m.forEach((m, q) => {
      const A = atoms[b.i].position, Bp = atoms[b.j].position;
      if (w < 0.02) { m.visible = false; return; }
      side.subVectors(Bp, A).cross(tmp.set(0, 0, 1)).normalize().multiplyScalar((q - (b.n - 1) / 2) * 0.11);
      setRod(m, tmp.copy(A).add(side), tmp2.copy(Bp).add(side)); m.scale.x = m.scale.z = w;
    });
    ups.push(s => {
      cur = s;
      const c = t(s, 'burn'), k = M.burnU(c);
      for (const { rw, atoms, before, after, heat } of R) {
        atoms.forEach((a, i) => {
          const [, p0, p1] = rw.atoms[i];
          a.position.set(X + p0[0] + (p1[0] - p0[0]) * k, rw.y + p0[1] + (p1[1] - p0[1]) * k, 0.55 * Math.sin(Math.PI * k) * (i % 2 ? 1 : -1));
        });
        for (const b of before) place(b, atoms, 1 - smooth(k * 3), rw.y);
        for (const b of after) place(b, atoms, smooth(k * 3 - 2), rw.y);
        const h = smooth((k - 0.85) / 0.15);
        setArrow(heat, tmp.set(X - 0.1, rw.y - 0.35, 0.2), tmp2.set(0, -0.75 * h * rw.q / -M.FUELS.ch4.dHc / (rw.key === 'complete' ? 1 : 2), 0), h);
      }
    });
  }

  // ---------- 1.3 how much oxygen: octane's products as the O₂ supplied rises ----------
  {
    const X = ST.oxy, ux = 0.95, uy = 0.52, x0 = 4, x1 = 13;
    const B = graphBoard(root, { at: [X - 4.3 - x0 * ux, -2.2, 0], x: [x0, x1], y: [0, 8], unit: [ux, uy], grid: [0.5, 1], ticks: [1, 2] });
    const sg = asm('sootC', root, { title: "कार्बन (कालिख)", sub: "ऑक्सीजन बहुत कम: कार्बन C के रूप में बचा" });
    curve(B, sg, M.soot, M.OXY.lo, M.OXY.hi, { pal: 'ink', r: 0.045, name: "mol C" });
    const cg = asm('coC', root, { title: "कार्बन मोनोऑक्साइड", sub: "बढ़ता है, फिर CO₂ को जगह दे देता है" });
    curve(B, cg, M.co, M.OXY.lo, M.OXY.hi, { pal: 'blue', r: 0.045, name: "mol CO" });
    const dg = asm('co2C', root, { title: "कार्बन डाइऑक्साइड", sub: "केवल CO के शिखर के बाद" });
    curve(B, dg, M.co2, M.OXY.lo, M.OXY.hi, { pal: 'red', r: 0.045, name: "mol CO₂" });
    const kg = asm('oxMarker', root, { title: "अभी दी गई ऑक्सीजन", sub: "ऑक्टेन के प्रत्येक mol के लिए mol O₂" });
    const vr = rod(kg, { r: 0.02, pal: 'red', tone: 'mid', name: "दी गई O₂" });
    const ds = [['ink', M.soot], ['blue', M.co], ['red', M.co2]].map(([pal, fn]) => [dot(kg, { r: 0.12, pal, name: "अभी की मात्रा" }), fn]);
    labels.push(...B.tickLabels({ xName: "mol O<sub>2</sub> प्रति mol C<sub>8</sub>H<sub>18</sub>", yName: "उत्पाद के mol", skipX: [4, 13] }),
      mark("C (कालिख)", () => B.P(5.1, 7.3), 'board'), mark('CO', () => B.P(7.0, 6.6), 'board'), mark("CO<sub>2</sub>", () => B.P(11.6, 7.4), 'board'),
      mark("सब CO", () => B.P(M.OCT_CO, 0).add(V(0, -0.6, 0)), 'tick'), mark("सब CO<sub>2</sub>", () => B.P(M.OXY.hi, 0).add(V(0, -0.6, 0)), 'tick'),
      live(() => B.P(M.oxyX(t(cur, 'oxy')), 8).add(V(0.15, 0.75, 0)), () => `${M.oxyX(t(cur, 'oxy')).toFixed(1)} O<sub>2</sub>`, "vec red"));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const x = M.oxyX(t(s, 'oxy'));
      setRod(vr, B.P(x, 0, 0.05), B.P(x, 8, 0.05));
      for (const [d, fn] of ds) putAt(B, d, x, fn(x), 0.1);
    });
  }

  // ---------- 1.3 fossil fuels: coal, crude oil, natural gas, and the CO₂ each makes per MJ ----------
  {
    const X = ST.fossil, xs = [-3.4, 0, 3.4], y0 = -2.5, yb = -1.25, k = 0.034;
    const bg = asm('co2Bars', root, { title: "प्रति मेगाजूल CO₂", sub: "प्रति MJ ऊष्मा पर कार्बन डाइऑक्साइड के ग्राम" });
    const bars = M.FOSSIL.map((F, i) => {
      const cx = X + xs[i];
      if (F.key === 'c') {
        const g = asm('coal', root, { title: "कोयला", sub: "ज़्यादातर कार्बन: दलदलों में दबे पौधों से" });
        [[-0.35, 0.3, 0.9], [0.3, 0.35, 0.8], [0, 0.85, 0.7]].forEach(([dx, dy, s], q) => { const m = part(g, box(s, s * 0.8, s * 0.9, 0.12), { pal: 'ink', tone: 'mid', name: "कोयला", pos: [cx + dx, y0 + dy, 0] }); m.rotation.set(0.3 * q, 0.5 + q, 0.2 * q); });
      } else if (F.key === 'oct') {
        const g = asm('oil', root, { title: "कच्चा तेल", sub: "हाइड्रोकार्बनों का मिश्रण: समुद्री प्लवकों से" });
        part(g, cyl(0.6, 1.5), { pal: 'ink', tone: 'mid', name: "तेल का पीपा", pos: [cx, y0 + 0.75, 0] });
        [0.35, 1.15].forEach(h => part(g, cyl(0.63, 0.08), { pal: 'dark', tone: 'mid', name: "वलय", pos: [cx, y0 + h, 0] }));
      } else {
        const g = asm('gas', root, { title: "प्राकृतिक गैस", sub: "ज़्यादातर मीथेन: तेल जैसे ही स्रोतों से" });
        part(g, cyl(0.5, 1.2), { pal: 'base', tone: 'mid', name: "गैस सिलिंडर", pos: [cx, y0 + 0.6, 0] });
        part(g, unit, { pal: 'base', tone: 'mid', name: "गैस सिलिंडर", pos: [cx, y0 + 1.2, 0] }).scale.set(0.5, 0.35, 0.5);
        part(g, cyl(0.12, 0.3), { pal: 'dark', tone: 'mid', name: "वाल्व", pos: [cx, y0 + 1.62, 0] });
      }
      const m = part(bg, box(1.0, 1, 0.5, 0.03), { pal: 'red', tone: 'mid', name: `प्रति MJ CO₂, ${F.name}` }); m.userData.home = null;
      return { F, cx, m, h: M.co2PerMJ(F.key) * k };
    });
    labels.push(...bars.map(({ F, cx }) => mark(F.name, () => V(cx, y0 - 0.45, 0.8), 'board')),
      ...bars.map(({ F, cx }) => mark(`H : C ${F.HC === 0 ? '≈ 0' : `= ${+F.HC.toFixed(2)}`}`, () => V(cx, y0 - 0.95, 0.8), 'tick')),
      ...bars.map(({ F, cx, h }) => live(() => V(cx, yb + h * M.fossU(t(cur, 'fossil')) + 0.4, 0.3), () => `${(M.co2PerMJ(F.key) * M.fossU(t(cur, 'fossil'))).toFixed(0)} g`, "vec red")),
      mark("मुक्त g CO<sub>2</sub> प्रति MJ", () => V(X, yb + 4.6, 0), 'board'));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const u = M.fossU(t(s, 'fossil'));
      for (const { cx, m, h } of bars) { const hh = Math.max(h * u, 0.01); m.scale.set(1, hh, 1); m.position.set(cx, yb + hh / 2, -0.6); m.visible = u > 0.01; }
    });
  }

  // ---------- 1.3 specific energy against energy density: five fuels ----------
  {
    const X = ST.energy;
    const B = graphBoard(root, { at: [X - 4.8, -2.3, 0], x: [0, 150], y: [0, 40], unit: [0.065, 0.11], grid: [10, 5], ticks: [25, 10] });
    const fg = asm('fuelDots', root, { title: "पाँच ईंधन", sub: "हर एक MJ प्रति kg और MJ प्रति लीटर से रखा गया" });
    for (const k of M.SCAT) putAt(B, dot(fg, { r: 0.1, pal: 'ink', name: M.FUELS[k].name }), M.specE(k), M.densE(k), 0.08);
    const lg = asm('densLine', root, { title: "इसका घनत्व", sub: "ऊर्जा घनत्व = विशिष्ट ऊर्जा × घनत्व: ढाल" });
    const ln = rod(lg, { r: 0.02, pal: 'red', tone: 'mid', name: "मूल बिंदु से रेखा: ढाल = घनत्व" });
    const kg = asm('scatMarker', root, { title: "अभी का ईंधन", sub: "मार्कर एक ईंधन से दूसरे पर जाता है" });
    const mk = dot(kg, { r: 0.17, pal: 'red', name: "यह ईंधन" });
    labels.push(...B.tickLabels({ xName: "विशिष्ट ऊर्जा (MJ kg<sup>−1</sup>)", yName: '<i></i>' }), mark("<i>ऊर्जा घनत्व (MJ L<sup>−1</sup>)</i>", () => B.P(0, 40).add(V(2.0, 0.4, 0)), 'axis'),
      ...M.SCAT.map(k => mark(M.FUELS[k].f, () => B.P(M.specE(k), M.densE(k)).add(V(k === 'meoh' ? -0.5 : 0.15, k === 'meoh' ? -0.3 : 0.3, 0)), 'tick')),
      live(() => { const k = M.scatNow(t(cur, 'energy')); return B.P(M.specE(k), M.densE(k)).add(V(0.3, 0.75, 0)); }, () => M.FUELS[M.scatNow(t(cur, 'energy'))].name, "vec red"));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const { i, j, u } = M.scatAt(t(s, 'energy')), a = M.SCAT[i], b = M.SCAT[j];
      const x = M.specE(a) + (M.specE(b) - M.specE(a)) * u, y = M.densE(a) + (M.densE(b) - M.densE(a)) * u, r = Math.min(150 / x, 40 / y);
      putAt(B, mk, x, y, 0.14);
      setRod(ln, B.P(0, 0, 0.05), B.P(x * r, y * r, 0.05));
    });
  }

  // ---------- 1.3 biofuel: six carbons from the air through a plant, ethanol and a flame, and back ----------
  {
    const X = ST.bio, Y = 0.1, Rr = 3.0;
    const st = a => V(X + Rr * Math.cos(a), Y + Rr * Math.sin(a), 0);
    const A = { air: Math.PI / 2, plant: 0, ferm: -Math.PI / 2, burn: -Math.PI };
    const ring = []; for (let i = 0; i < 96; i++) { const a = i / 96 * TAU, b = (i + 1) / 96 * TAU; ring.push(X + Rr * Math.cos(a), Y + Rr * Math.sin(a), -0.3, X + Rr * Math.cos(b), Y + Rr * Math.sin(b), -0.3); }
    lines(root, ring, COLOR.lo);
    const pg = asm('plant', root, { title: "प्रकाश संश्लेषण", sub: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, प्रकाश के साथ" });
    const P0 = st(A.plant).add(V(0.55, -0.9, 0));
    part(pg, box(0.7, 0.45, 0.6, 0.05), { pal: 'base', tone: 'mid', name: "बर्तन", pos: [P0.x, P0.y, 0] });
    part(pg, cyl(0.05, 1.5), { pal: 'dark', tone: 'mid', name: "तना", pos: [P0.x, P0.y + 0.95, 0] });
    [[-0.3, 0.9, 0.6], [0.32, 1.25, -0.5], [-0.22, 1.6, 0.4]].forEach(([dx, dy, r]) => { const m = part(pg, unit, { pal: 'dark', tone: 'mid', name: "पत्ती", pos: [P0.x + dx, P0.y + dy, 0] }); m.scale.set(0.36, 0.14, 0.24); m.rotation.z = r; });
    const fg = asm('fermenter', root, { title: "किण्वन", sub: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂, यीस्ट द्वारा" });
    const F0 = st(A.ferm).add(V(0.9, -0.3, 0));
    part(fg, cyl(0.55, 1.0), { pal: 'paper', tone: 'mid', name: "किण्वक", pos: [F0.x, F0.y, 0] });
    part(fg, cyl(0.6, 0.1), { pal: 'dark', tone: 'mid', name: "ढक्कन", pos: [F0.x, F0.y + 0.55, 0] });
    const bg = asm('burner', root, { title: "दहन", sub: "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O" });
    const B0 = st(A.burn).add(V(-0.9, -0.6, 0));
    part(bg, cyl(0.4, 0.5, 32, 0.25), { pal: 'base', tone: 'mid', name: "स्पिरिट बर्नर", pos: [B0.x, B0.y, 0] });
    part(bg, new THREE.ConeGeometry(0.2, 0.6, 24), { pal: 'red', tone: 'mid', name: "लपट", pos: [B0.x, B0.y + 0.6, 0] });
    const cg = asm('carbons', root, { title: "छह कार्बन परमाणु", sub: "हवा में CO₂ के रूप में, पौधे में ग्लूकोज़ के रूप में, किण्वक में एथेनॉल के रूप में" });
    const toks = Array.from({ length: M.BIO.n }, (_, k) => ({ k, C: ball(cg, 'ink', 0.17, "कार्बन परमाणु"), O: [ball(cg, 'red', 0.15, "ऑक्सीजन (CO₂ के रूप में)"), ball(cg, 'red', 0.15, "ऑक्सीजन (CO₂ के रूप में)")], off: V(0.42 * Math.cos(k * TAU / 6 + 0.3), 0.32 * Math.sin(k * TAU / 6 + 0.3), 0) }));
    labels.push(mark("हवा में CO<sub>2</sub>", () => st(A.air).add(V(0, 0.85, 0)), 'board'), mark('photosynthesis', () => st(A.plant).add(V(0.55, -1.6, 0)), 'board'),
      mark('fermentation', () => st(A.ferm).add(V(0.9, -1.15, 0)), 'board'), mark('combustion', () => st(A.burn).add(V(-0.9, -1.2, 0)), 'board'),
      mark("2 CO<sub>2</sub>", () => V(X + 0.35, Y - 0.6, 0), 'tick'), mark("4 CO<sub>2</sub>", () => st(-Math.PI * 1.25).add(V(-0.55, 0.2, 0)), 'tick'));
    const sm = (u, a, b) => smooth((u - a) / (b - a));
    const T = M.BIOT;
    ups.push(s => {
      const c = t(s, 'bio');
      for (const { k, C, O, off } of toks) {
        const u = frac(c / M.BIO.run - k * 0.012), early = k < M.BIO.ferm;
        let p, co2;
        if (u < T.leave || u >= T.home) { p = st(A.air); co2 = 1; }
        else if (u < T.plant) { const a = A.air + (A.plant - A.air) * sm(u, T.leave, T.plant); p = st(a); co2 = 1 - sm(u, T.plant - 0.03, T.plant); }
        else if (u < T.ferm) { p = st(A.plant + (A.ferm - A.plant) * sm(u, T.plant, T.ferm)); co2 = 0; }
        else if (early) { const w = sm(u, T.ferm, T.burn); p = st(A.ferm).lerp(st(A.air), w); co2 = sm(u, T.ferm, T.ferm + 0.03); }
        else if (u < T.burn) { p = st(A.ferm + (A.burn - A.ferm) * sm(u, T.ferm, T.burn)); co2 = 0; }
        else { p = st(A.burn + (A.air - TAU - A.burn) * sm(u, T.burn, T.home)); co2 = sm(u, T.burn, T.burn + 0.03); }
        if (early && u >= T.burn && u < T.home) { p = st(A.air); co2 = 1; }
        p.add(off);
        C.position.copy(p);
        O.forEach((o, q) => { o.position.set(p.x + (q ? 0.3 : -0.3), p.y, p.z); o.scale.setScalar(0.15 * co2 + 1e-3); o.visible = co2 > 0.02; });
      }
    });
  }

  // ---------- 1.3 fuel cells: hydrogen above, methanol below ----------
  {
    const X = ST.cell, glow = shadeMat('glow');
    const rows = [{ key: 'h2Cell', y: 3.2, fuel: 'h2', title: "हाइड्रोजन ईंधन सेल", sub: "ऐनोड पर H₂ → 2H⁺ + 2e⁻; कैथोड पर O₂ + 4H⁺ + 4e⁻ → 2H₂O",
        left: "H<sub>2</sub> → 2H<sup>+</sup> + 2e<sup>−</sup>", right: "O<sub>2</sub> + 4H<sup>+</sup> + 4e<sup>−</sup> → 2H<sub>2</sub>O" },
      { key: 'meohCell', y: -3.8, fuel: 'meoh', title: "मेथेनॉल ईंधन सेल", sub: "ऐनोड पर CH₃OH + H₂O → CO₂ + 6H⁺ + 6e⁻",
        left: "CH<sub>3</sub>OH + H<sub>2</sub>O → CO<sub>2</sub> + 6H<sup>+</sup> + 6e<sup>−</sup>", right: "1½O<sub>2</sub> + 6H<sup>+</sup> + 6e<sup>−</sup> → 3H<sub>2</sub>O" }];
    const eg = asm('circuit', root, { title: "बाहरी परिपथ में इलेक्ट्रॉन", sub: "ऐनोड से, लैंप से होकर, कैथोड तक" });
    const mg = asm('membrane', root, { title: "वैद्युत-अपघट्य झिल्ली", sub: "H⁺ आयनों को जाने देती है, इलेक्ट्रॉनों को नहीं" });
    const ig = asm('fuelIn', root, { title: "ईंधन और ऑक्सीजन अंदर", sub: "ऐनोड पर ईंधन, कैथोड पर ऑक्सीजन" });
    const og = asm('products', root, { title: "उत्पाद बाहर", sub: "जल; और मेथेनॉल से CO₂" });
    // a molecule that travels: balls at offsets, moved as one
    const mol = (parent, spec, name) => spec.map(([el, dx, dy]) => [mover(parent, el, `${NAMES[el]} (${name})`, 0.5), dx, dy]);
    const putMol = (m, x, y, f) => m.forEach(([b, dx, dy]) => { b.position.set(x + dx, y + dy, 0.3); b.scale.setScalar(b.userData.r * f + 1e-3); b.visible = f > 0.02; });
    const R = rows.map(rw => {
      const g = asm(rw.key, root, { title: rw.title, sub: rw.sub });
      const y = rw.y, xa = X - 1.1, xc = X + 1.1;
      part(g, box(0.5, 2.1, 1.3, 0.05), { pal: 'ink', tone: 'mid', name: "ऐनोड (−)", pos: [xa, y, 0] });
      part(g, box(0.5, 2.1, 1.3, 0.05), { pal: 'dark', tone: 'mid', name: "कैथोड (+)", pos: [xc, y, 0] });
      part(mg, box(0.22, 2.1, 1.3, 0.03), { pal: 'base', tone: 'mid', name: "झिल्ली", pos: [X, y, 0] });
      const top = y + 1.85;
      for (const [a, b] of [[[xa, y + 1.05], [xa, top]], [[xa, top], [xc, top]], [[xc, top], [xc, y + 1.05]]]) setRod(rod(eg, { r: 0.025, pal: 'dark', tone: 'lo', name: "तार" }), V(a[0], a[1], 0), V(b[0], b[1], 0));
      part(eg, unit, { name: "लैंप", pos: [X, top, 0], mat: glow }).scale.setScalar(0.24);
      const path = [V(xa, y + 1.05, 0.06), V(xa, top, 0.06), V(xc, top, 0.06), V(xc, y + 1.05, 0.06)];
      const es = Array.from({ length: 7 }, () => ball(eg, 'blue', 0.08, "इलेक्ट्रॉन", 'hi'));
      const hs = Array.from({ length: 4 }, () => ball(mg, 'red', 0.1, "H⁺ आयन"));
      const fuels = Array.from({ length: 3 }, () => mol(ig, rw.fuel === 'h2' ? [['H', -0.17, 0], ['H', 0.17, 0]] : [['C', -0.15, 0], ['O', 0.22, 0.05], ['H', 0.38, 0.3]], rw.fuel === 'h2' ? 'H₂' : 'CH₃OH'));
      const oxy = Array.from({ length: 3 }, () => mol(ig, [['O', -0.17, 0], ['O', 0.17, 0]], 'O₂'));
      const water = Array.from({ length: 3 }, () => mol(og, [['O', 0, 0.06], ['H', -0.24, -0.14], ['H', 0.24, -0.14]], 'H₂O'));
      const co2 = rw.fuel === 'meoh' ? Array.from({ length: 2 }, () => mol(og, [['O', -0.3, 0], ['C', 0, 0], ['O', 0.3, 0]], 'CO₂')) : [];
      labels.push(mark(rw.title, () => V(X, y + 2.6, 0), 'board'), mark("ऐनोड (−)", () => V(xa - 0.1, y - 1.35, 0.7), 'tick'), mark("कैथोड (+)", () => V(xc + 0.1, y - 1.35, 0.7), 'tick'),
        mark(rw.left, () => V(X - 2.3, y - 1.85, 0.7), 'tick'), mark(rw.right, () => V(X + 2.3, y - 1.85, 0.7), 'tick'),
        mark("e<sup>−</sup>", () => V(xa - 0.35, top - 0.3, 0), "vec blue"), mark("H<sup>+</sup>", () => V(X, y + 1.3, 0.7), "vec red"),
        mark(rw.fuel === 'h2' ? "H<sub>2</sub>" : "CH<sub>3</sub>OH", () => V(X - 3.6, y + 0.75, 0), 'tick'), mark("O<sub>2</sub>", () => V(X + 3.6, y + 0.75, 0), 'tick'),
        mark("H<sub>2</sub>O", () => V(X + 3.6, y - 0.95, 0), 'tick'), ...(co2.length ? [mark("CO<sub>2</sub>", () => V(X - 3.6, y - 0.95, 0), 'tick')] : []));
      return { rw, xa, xc, path, es, hs, fuels, oxy, water, co2 };
    });
    const along = (pts, s) => {
      const L = pts.slice(1).map((p, i) => p.distanceTo(pts[i])), tot = L.reduce((a, b) => a + b, 0);
      let d = s * tot;
      for (let i = 0; i < L.length; i++) { if (d <= L[i]) return tmp.lerpVectors(pts[i], pts[i + 1], d / L[i]); d -= L[i]; }
      return tmp.copy(pts[pts.length - 1]);
    };
    ups.push(s => {
      const c = t(s, 'cell');
      for (const { rw, xa, xc, path, es, hs, fuels, oxy, water, co2 } of R) {
        const y = rw.y;
        es.forEach((e, k) => e.position.copy(along(path, frac(c / M.CELL.e + k / es.length))));
        hs.forEach((h, k) => { const u = frac(c / M.CELL.h + k / hs.length); h.position.set(xa + 0.3 + (xc - xa - 0.6) * u, y - 0.65 + 0.43 * k, 0.72); h.scale.setScalar(0.1 * ends(u, 0.1) + 1e-3); });
        fuels.forEach((m, k) => { const u = frac(c / M.CELL.fuel + k / fuels.length); putMol(m, X - 4.0 + (xa - 0.45 - X + 4.0) * u, y + 0.35 + 0.12 * Math.sin(TAU * u + k), ends(u)); });
        oxy.forEach((m, k) => { const u = frac(c / M.CELL.fuel + k / oxy.length + 0.17); putMol(m, X + 4.0 - (X + 4.0 - xc - 0.45) * u, y + 0.35 + 0.12 * Math.sin(TAU * u + k), ends(u)); });
        water.forEach((m, k) => { const u = frac(c / M.CELL.out + k / water.length); putMol(m, xc + 0.5 + (X + 4.0 - xc - 0.5) * u, y - 0.45 - 0.2 * u, ends(u)); });
        co2.forEach((m, k) => { const u = frac(c / M.CELL.out + k / co2.length + 0.3); putMol(m, xa - 0.5 - (xa - 0.5 - X + 4.0) * u, y - 0.45 - 0.2 * u, ends(u)); });
      }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
