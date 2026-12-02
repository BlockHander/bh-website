// The figure: masses hanging on springs beside graph paper, each mass level with the point it is drawing, and sheets
// for the three kinds of roots. Displacement y is up on the paper and on the spring alike, so a block and its curve
// move together.
// Colour code: red is the solution (the moving mass and its curve, the net force); blue is what it is built from or held
// inside (the basis solutions, the envelope, the spring force); grey is everything else.
import * as THREE from 'three';
import { curve, liveCurve, dot, putAt, rod, setRod } from '../kit.js';
import { part, box, arrow, setArrow } from '../engine/parts.js';
import { board, centers, dashes, coil, V } from '../de.js';
import * as M from './model.js';

const S = {
  spring: { at: [-1, 0, 0], x: [0, 12], y: [-1.2, 1.2], sx: 0.6, sy: 2.2, grid: [1, 0.25], ticks: [2, 0.5], names: ['t', 'y'] },
  real: { at: [16, -2.2, 0], x: [0, 4], y: [-2.2, 3.2], sx: 1.8, sy: 1.2, grid: [0.25, 0.5], ticks: [1, 1], names: ['t', 'y'] },
  complex: { at: [28, 0, 0], x: [0, 5], y: [-1.2, 1.2], sx: 1.5, sy: 2.6, grid: [0.25, 0.25], ticks: [1, 0.5], names: ['t', 'y'] },
  repeated: { at: [40.5, -2.2, 0], x: [0, 4], y: [-1, 2.2], sx: 1.8, sy: 1.9, grid: [0.25, 0.25], ticks: [1, 0.5], names: ['t', 'y'] },
  basis: { at: [52.5, 0, 0], x: [0, M.BASIS_T], y: [-1.5, 1.5], sx: 1.2, sy: 2.0, grid: [Math.PI / 8, 0.25], ticks: [1, 0.5], names: ['t', 'y'] },
  damping: { at: [72, 0, 0], x: [0, 8], y: [-1, 1.2], sx: 0.95, sy: 2.6, grid: [0.5, 0.25], ticks: [2, 0.5], names: ['t', 'y'] },
};
export const CENTER = centers(S);
const fmt = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(2);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], B = {};
  for (const k of Object.keys(S)) { B[k] = board(root, S[k]); labels.push(...B[k].tickLabels()); }
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });
  const live = (html, at, text, cls = 'mark') => labels.push({ cls, html, at, text });
  // a block hanging on a spring at world x, its centre at the board height of y; set(y) moves it
  function hang(parent, Bd, x, { top = Bd.P(0, Bd.y1).y + 1.6, s = 0.7, name = "Jisim" } = {}) {
    part(parent, box(1.2, 0.12, 0.8, 0.02), { tone: 'mid', pal: 'board', name: "Penyokong", pos: [x, top + 0.06, 0] });
    const b = part(parent, box(s, s, s, 0.04), { tone: 'hi', pal: 'red', name }); b.userData.home = null;
    const sp = coil(parent, { coils: 10, R: 0.17, wire: 0.022 });
    return { set(y) { const c = Bd.P(0, y).y; b.position.set(x, c, 0); sp.set(V(x, top, 0), V(x, c + s / 2, 0)); }, at: y => V(x, Bd.P(0, y).y, 0) };
  }

  // ---------- opener and 3.1 · the mass, the spring and the trace it draws ----------
  const bs = B.spring, HX = bs.P(0, 0).x - 2.0;
  const mS = asm('mass', root, { title: "Jisim pada springnya", sub: `m = ${M.MS} kg, k = ${M.KS} N/m, c = ${M.CS} N·s/m` });
  const H1 = hang(mS, bs, HX);
  dashes(bs, mS, [-3.2, 0], [-0.1, 0], { n: 8, tone: 'faint' });
  mark('rest', () => V(HX + 0.65, bs.P(0, 0).y + 0.2, 0));
  const tr = asm('trace', root, { title: 'y(t)', sub: "e^(−t/4)(cos ωt + 0.126 sin ωt), ω ≈ 1.984" });
  const sCurve = liveCurve(bs, tr, { r: 0.04 }), sDot = dot(tr, { pal: 'red' }), sGuide = rod(tr, { pal: 'dark', r: 0.012, name: "Aras" });
  const fS = asm('springForce', root, { title: "Daya spring", sub: "−ky: kembali ke arah rehat" });
  const fsA = arrow(fS, 'blue', { r: 0.045, head: 0.24, headR: 0.12, name: "Daya spring" });
  const fD = asm('damperForce', root, { title: "Daya lembapan", sub: "−cy′: menentang gerakan" });
  const fdA = arrow(fD, 'dark', { r: 0.045, head: 0.24, headR: 0.12, name: "Daya lembapan" });
  const FS = 0.45;   // world units per newton
  live('', () => fsOn ? V(HX - 0.9, bs.P(0, yS).y, 0) : null, () => "−<i>ky</i>");
  live('', () => fsOn ? V(HX + 1.1, bs.P(0, yS).y, 0) : null, () => "−<i>cy</i>′");
  let fsOn = false, yS = 1;

  // ---------- 3.2 · two real roots ----------
  const br = B.real;
  const rA = asm('realA', root, { title: "3e^(−2t)", sub: "daripada punca r = −2" });
  curve(br, rA, t => M.REAL.A * Math.exp(-2 * t), 0, 4, { pal: 'blue', r: 0.03, name: "3e^(−2t)" });
  const rB = asm('realB', root, { title: "−2e^(−3t)", sub: "daripada punca r = −3" });
  curve(br, rB, t => M.REAL.B * Math.exp(-3 * t), 0, 4, { pal: 'dark', r: 0.03, name: "−2e^(−3t)" });
  const rS = asm('realSum', root, { title: "y = 3e^(−2t) − 2e^(−3t)", sub: "hasil tambahnya: y(0) = 1, y′(0) = 0" });
  curve(br, rS, M.REAL.y, 0, 4, { pal: 'red', r: 0.042, name: 'y(t)' });
  const rN = asm('realNow', root, { title: "Menambahnya", sub: "dua ketinggian, disusun" });
  const rDot = dot(rN, { pal: 'red' }), rBar1 = rod(rN, { pal: 'blue', r: 0.035 }), rBar2 = rod(rN, { pal: 'dark', r: 0.035 });
  mark("3<i>e</i><sup>−2<i>t</i></sup>", () => br.P(0.35, 1.7).add(V(0.5, 0.3, 0)));
  mark("−2<i>e</i><sup>−3<i>t</i></sup>", () => br.P(0.35, -0.75).add(V(0.6, -0.3, 0)));

  // ---------- 3.3 · complex roots ----------
  const bk = B.complex;
  const kE = asm('envelope', root, { title: "Sampul", sub: "±(√5/2)e^(−t): daripada bahagian nyata, −1" });
  for (const s of [1, -1]) curve(bk, kE, t => s * M.CPX_AMP * Math.exp(-t), 0, 5, { pal: 'blue', r: 0.022, tone: 'mid', name: "Sampul" });
  const kS = asm('cpxSol', root, { title: "y = e^(−t)(cos 2t + ½ sin 2t)", sub: "berayun pada bahagian khayal, 2" });
  curve(bk, kS, M.CPX.y, 0, 5, { pal: 'dark', r: 0.026, tone: 'mid', name: 'y(t)' });
  const kL = asm('cpxNow', root, { title: "Penyelesaian setakat ini", sub: "dilukis apabila masa berjalan" });
  const kCurve = liveCurve(bk, kL, { r: 0.042 }), kDot = dot(kL, { pal: 'red' });
  const kP = asm('period', root, { title: "Kuasi-tempoh", sub: "ia menyentuh sampul setiap 2π/2 = π" });
  for (const t of [0, Math.PI]) putAt(bk, dot(kP, { pal: 'blue', r: 0.08, name: "Puncak" }), t + Math.atan2(M.CPX.B, M.CPX.A) / 2, M.CPX.y(t + Math.atan2(M.CPX.B, M.CPX.A) / 2), 0.07);

  // ---------- 3.4 · a repeated root ----------
  const bp = B.repeated;
  const pB = asm('repBasis', root, { title: "e^(−2t) dan te^(−2t)", sub: "penyelesaian kedua mendapat faktor t" });
  curve(bp, pB, t => Math.exp(-2 * t), 0, 4, { pal: 'blue', r: 0.03, name: "e^(−2t)" });
  curve(bp, pB, t => t * Math.exp(-2 * t), 0, 4, { pal: 'blue', r: 0.03, name: "te^(−2t)" });
  const pS = asm('repSol', root, { title: "y = (1 + 2t)e^(−2t)", sub: "y(0) = 1, y′(0) = 0" });
  curve(bp, pS, M.REP.y, 0, 4, { pal: 'dark', r: 0.032, name: 'y(t)' });
  const pL = asm('repLive', root, { title: "(1 + bt)e^(−2t)", sub: "semuanya bermula pada 1; y′(0) = b − 2" });
  const pCurve = liveCurve(bp, pL, { r: 0.042 });
  putAt(bp, dot(pL, { pal: 'red', r: 0.1, name: '(0, 1)' }), 0, 1, 0.08);
  live('', () => bp.P(2.6, 2.0), () => `<i>b</i> = ${fmt(repNow)}`);
  mark("<i>e</i><sup>−2<i>t</i></sup>", () => bp.P(0.55, Math.exp(-1.1)).add(V(0.45, 0.2, 0)));
  mark("<i>te</i><sup>−2<i>t</i></sup>", () => bp.P(1.4, 1.4 * Math.exp(-2.8)).add(V(0.3, 0.3, 0)));
  let repNow = 2;

  // ---------- 3.5 · superposition ----------
  const bb = B.basis;
  const bC = asm('cos', root, { title: "y₁ = cos 2t", sub: "satu penyelesaian bagi y″ + 4y = 0" });
  curve(bb, bC, t => Math.cos(2 * t), 0, M.BASIS_T, { pal: 'blue', r: 0.022, tone: 'mid', name: "cos 2t" });
  const bS = asm('sin', root, { title: "y₂ = sin 2t", sub: "satu lagi, bukan gandaan yang pertama" });
  curve(bb, bS, t => Math.sin(2 * t), 0, M.BASIS_T, { pal: 'dark', r: 0.022, tone: 'mid', name: "sin 2t" });
  const bL = asm('combo', root, { title: "c₁ cos 2t + c₂ sin 2t", sub: "setiap penyelesaian ialah salah satu daripada ini" });
  const bCurve = liveCurve(bb, bL, { r: 0.042 });
  const bAmp = asm('amplitude', root, { title: "Amplitud R", sub: "√(c₁² + c₂²)" });
  const ampRods = [1, -1].map(() => rod(bAmp, { pal: 'red', r: 0.016, tone: 'mid' }));
  live('', () => bb.P(M.BASIS_T, 1.45).add(V(0.4, 0, 0)), () => `<i>c</i>₁ = ${fmt(cNow[0])}<br><i>c</i>₂ = ${fmt(cNow[1])}`);
  let cNow = [1, 0];

  // ---------- 3.6 · under, critical and over damping ----------
  const bd = B.damping, DX = bd.P(0, 0).x;
  const dH = M.DAMP.map((d, i) => {
    const pal = ['red', 'blue', 'dark'][i];
    const g = asm(d.name, root, { title: `${d.name[0].toUpperCase() + d.name.slice(1)}terlembap, c = ${d.c}`, sub: d.name === 'under' ? "c² < 4mk: berayun" : d.name === 'critical' ? "c² = 4mk: kembali paling pantas, tiada lampauan" : "c² > 4mk: merayap kembali" });
    curve(bd, g, d.y, 0, 8, { pal, tone: 'mid', r: 0.026, name: 'y(t)' });
    const lc = liveCurve(bd, g, { pal, r: 0.042 }), dt = dot(g, { pal });
    return { d, lc, dt, h: hang(g, bd, DX - 4.6 + i * 1.35, { s: 0.55, name: `c = ${d.c}` }) };
  });
  M.DAMP.forEach((d, i) => mark(`<i>c</i> = ${d.c}`, () => V(DX - 4.6 + i * 1.35, bd.P(0, 1.2).y + 2.2, 0)));

  return {
    labels,
    update(s, look) {
      // spring and trace
      const ts = M.grow(M.clk(s, 'spring'), M.SPRING_T); yS = M.SPRING.y(ts);
      H1.set(yS); sCurve.visible = ts > 0.05; if (sCurve.visible) sCurve.set(M.SPRING.y, 0, ts); putAt(bs, sDot, ts, yS, 0.08);
      setRod(sGuide, H1.at(yS).add(V(0.4, 0, 0)), bs.P(ts, yS, 0.03));
      fsOn = (look.forces || 0) > 0.5; fS.visible = fD.visible = fsOn;
      const c0 = H1.at(yS);
      setArrow(fsA, c0.clone().add(V(-0.55, 0, 0.5)), V(0, -M.KS * yS * FS, 0));
      setArrow(fdA, c0.clone().add(V(0.55, 0, 0.5)), V(0, -M.CS * M.SPRING.dy(ts) * FS, 0));
      // real roots: the two terms stacked at the moving t
      const tr2 = M.grow(M.clk(s, 'real'), M.REAL_T), a = M.REAL.A * Math.exp(-2 * tr2), b = M.REAL.B * Math.exp(-3 * tr2);
      putAt(br, rDot, tr2, a + b, 0.09);
      setRod(rBar1, br.P(tr2 - 0.04, 0, 0.06), br.P(tr2 - 0.04, a, 0.06)); setRod(rBar2, br.P(tr2 + 0.04, a, 0.06), br.P(tr2 + 0.04, a + b, 0.06));
      // complex
      const tk = M.grow(M.clk(s, 'complex'), M.CPX_T);
      kCurve.visible = tk > 0.05; if (kCurve.visible) kCurve.set(M.CPX.y, 0, tk); putAt(bk, kDot, tk, M.CPX.y(tk), 0.09);
      // repeated
      repNow = M.repB(M.clk(s, 'repeated')); pCurve.set(M.repFamily(repNow), 0, 4);
      // superposition
      cNow = M.basis(M.clk(s, 'basis')); bCurve.set(M.comb(...cNow), 0, M.BASIS_T);
      const R = Math.hypot(...cNow); ampRods.forEach((m, i) => setRod(m, bb.P(0, (i ? -1 : 1) * R, 0.05), bb.P(M.BASIS_T, (i ? -1 : 1) * R, 0.05)));
      // damping
      const td = M.grow(M.clk(s, 'damping'), M.DAMP_T);
      for (const { d, lc, dt, h } of dH) { lc.visible = td > 0.05; if (lc.visible) lc.set(d.y, 0, td); putAt(bd, dt, td, d.y(td), 0.09); h.set(d.y(td)); }
    },
  };
}
