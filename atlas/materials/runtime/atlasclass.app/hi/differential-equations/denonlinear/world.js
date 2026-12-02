// The figure: phase planes of four nonlinear systems in a row, with a pendulum swinging beside the first. Each sheet has
// its direction field, a family of trajectories, its equilibria and one solution running (red, with its trail).
// Colour code: red is the solution that moves (and the pendulum's bob, and predators); blue marks equilibria, the
// separatrix, the limit cycle and prey; gray is the field and the other trajectories.
import * as THREE from 'three';
import { dot, hole, putAt, rod, setRod } from '../kit.js';
import { part, cyl } from '../engine/parts.js';
import { board, centers, range, gridPts, dirField, livePath, path, clipRun, orbit, V } from '../de.js';
import * as M from './model.js';

const S = {
  pend: { at: [0, 0, 0], x: [-7, 7], y: [-3, 3], sx: 0.45, sy: 1.0, grid: [0.5, 0.5], ticks: [2, 1], names: ['θ', 'ω'] },
  damped: { at: [17, 0, 0], x: [-2, 8], y: [-3, 3], sx: 0.75, sy: 1.1, grid: [0.5, 0.5], ticks: [2, 1], names: ['θ', 'ω'] },
  lv: { at: [27, -3.3, 0], x: [0, 8], y: [0, 6], sx: 0.75, sy: 1.1, grid: [0.5, 0.5], ticks: [1, 1], names: ["<i>x</i> (शिकार)", "<i>y</i> (परभक्षी)"] },
  lvT: { at: [34.6, -3.3, 0], x: [0, 8], y: [0, 8], sx: 0.6, sy: 0.82, grid: [0.5, 1], ticks: [2, 2], names: ['t', ''] },
  compete: { at: [47, -3.2, 0], x: [0, 1.4], y: [0, 1.2], sx: 5, sy: 5.3, grid: [0.1, 0.1], ticks: [0.5, 0.5], names: ["<i>x</i>", "<i>y</i>"] },
  cycle: { at: [60, 0, 0], x: [-3, 3], y: [-3.6, 3.6], sx: 1.1, sy: 0.92, grid: [0.5, 0.5], ticks: [1, 1], names: ['x', 'y'] },
};
export const CENTER = centers(S);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], B = {};
  for (const k of Object.keys(S)) { B[k] = board(root, S[k]); labels.push(...B[k].tickLabels()); }
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });
  const field = (Bd, key, F, sub, nx = 12, ny = 10) => { const g = asm(key, root, { title: "दिशा क्षेत्र", sub }); dirField(Bd, g, F, gridPts(range(Bd.x0 + (Bd.x1 - Bd.x0) / nx / 2, Bd.x1 - (Bd.x1 - Bd.x0) / nx / 2, (Bd.x1 - Bd.x0) / nx), range(Bd.y0 + (Bd.y1 - Bd.y0) / ny / 2, Bd.y1 - (Bd.y1 - Bd.y0) / ny / 2, (Bd.y1 - Bd.y0) / ny)), { len: 0.32 }); };
  const family = (Bd, key, F, starts, T, { title, sub, back = T }) => { const g = asm(key, root, { title, sub }); for (const p of starts) path(Bd, g, clipRun(Bd, orbit(F, p, back, T, 600, 50)), { pal: 'dark', tone: 'mid', r: 0.022 }); };
  const eqs = (Bd, key, pts, { title, sub }) => { const g = asm(key, root, { title, sub }); for (const [[x, y], stable] of pts) putAt(Bd, stable ? dot(g, { pal: 'blue', r: 0.11, name: "साम्यावस्था" }) : hole(g, { pal: 'blue', r: 0.11, name: "साम्यावस्था" }), x, y, 0.09); };
  function runner(Bd, key, tab, { title, sub }) {
    const g = asm(key, root, { title, sub });
    const trail = livePath(Bd, g, { r: 0.04, n: 300 }), d = dot(g, { pal: 'red', r: 0.11 });
    return (t, from = 0) => { const T = tab.at(-1)[0], k0 = Math.round(from / T * (tab.length - 1)), k = Math.max(k0 + 2, Math.round(t / T * (tab.length - 1))); trail.set(clipRun(Bd, tab.slice(k0, k + 1).map(([, x, y]) => [x, y]))); const p = M.pos(tab, t); d.visible = Bd.inside(...p); if (d.visible) putAt(Bd, d, ...p, 0.1); };
  }

  // ---------- opener · the pendulum ----------
  const bp = B.pend;
  field(bp, 'pendField', M.PEND, "θ′ = ω, ω′ = −sin θ", 14, 10);
  const starts = M.PEND_E.filter(e => e < 1).map(e => [0, Math.sqrt(2 * (e + 1))]);
  const pF = asm('pendFamily', root, { title: "प्रक्षेप पथ", sub: "अचर ऊर्जा ω²/2 − cos θ के वक्र" });
  for (const c of [-2 * Math.PI, 0, 2 * Math.PI]) for (const [, w] of starts) path(bp, pF, clipRun(bp, orbit(M.PEND, [c, w], 0, 9, 900, 50)), { pal: 'dark', tone: 'mid', r: 0.022 });
  for (const e of M.PEND_E.filter(e => e > 1)) for (const s of [1, -1]) path(bp, pF, range(-7, 7, 0.05).map(th => [th, s * Math.sqrt(2 * (e + Math.cos(th)))]), { pal: 'dark', tone: 'mid', r: 0.022 });
  const pS = asm('separatrix', root, { title: "पृथक्कारी वक्र", sub: "ऊर्जा 1: वह झूला जो बस शीर्ष तक पहुँचता है" });
  for (const s of [1, -1]) path(bp, pS, range(-7, 7, 0.05).map(th => [th, s * M.sepW(th) * Math.sign(Math.cos(th / 2))]), { pal: 'blue', r: 0.032 });
  eqs(bp, 'pendEq', [[[-2 * Math.PI, 0], true], [[0, 0], true], [[2 * Math.PI, 0], true], [[-Math.PI, 0], false], [[Math.PI, 0], false]], { title: "साम्य बिंदु", sub: "नीचे लटका (भरा) और शीर्ष पर संतुलित (खाली)" });
  const runP = runner(bp, 'pendRun', M.PEND_TAB, { title: "एक झूला", sub: "2 rad से विरामावस्था में छोड़ा गया" });
  // the pendulum itself, beside the sheet
  const L = 2.2, PX = bp.P(-7, 0).x - L - 0.4, PY = bp.P(0, 3).y - 0.2;
  const pg = asm('pendulum', root, { title: "सरल लोलक", sub: "L = g: θ″ = −sin θ" });
  part(pg, cyl(0.07, 0.6, 16), { tone: 'mid', pal: 'dark', name: "आलंब", pos: [PX, PY, 0], rot: [Math.PI / 2, 0, 0] });
  const arm = new THREE.Group(); arm.position.set(PX, PY, 0); pg.add(arm);
  part(arm, cyl(0.03, L, 10).translate(0, -L / 2, 0), { tone: 'hi', pal: 'ink', name: "छड़" });
  part(arm, new THREE.SphereGeometry(0.28, 32, 24), { tone: 'hi', pal: 'red', name: "गोलक", pos: [0, -L, 0] });

  // ---------- 7.1 · the damped pendulum ----------
  const bd = B.damped;
  field(bd, 'dField', M.DAMPED, "θ′ = ω, ω′ = −0.5ω − sin θ", 14, 10);
  family(bd, 'dFamily', M.DAMPED, [[-2, 2.5], [-2, -1], [1, 3], [4, 2.9], [4, -2.9], [8, -2], [7.5, 2], [-1.9, 0.3], [2, -2.9]], 25, { title: "प्रक्षेप पथ", sub: "नीचे लटके विराम बिंदु में सर्पिल होकर समाता हुआ", back: 0 });
  eqs(bd, 'dEq', [[[0, 0], true], [[2 * Math.PI, 0], true], [[Math.PI, 0], false]], { title: "साम्य बिंदु", sub: "(0, 0), (2π, 0): सर्पिल अभिगामी; (π, 0): सैडल बिंदु" });
  const runD = runner(bd, 'dRun', M.D_TAB, { title: "एक हल", sub: "एक बार शीर्ष के ऊपर से घूमा, फिर 2π पर स्थिर" });
  mark("सर्पिल अभिगामी", () => bd.P(0, 0).add(V(0, -0.45, 0)));
  mark('saddle', () => bd.P(Math.PI, 0).add(V(0, -0.45, 0)));

  // ---------- 7.2 · predator and prey ----------
  const bl = B.lv, bt = B.lvT;
  field(bl, 'lvField', M.LV, "x′ = x(1 − 0.5y), y′ = y(−0.75 + 0.25x)", 10, 8);
  family(bl, 'lvFamily', M.LV, M.LV_STARTS, 14, { title: "बंद कक्षाएँ", sub: "हर एक किसी संरक्षित राशि का स्तर वक्र", back: 0 });
  eqs(bl, 'lvEq', [[M.LV_EQ, true], [[0, 0], false]], { title: "साम्य बिंदु", sub: "(3, 2): एक केंद्र; (0, 0): एक सैडल बिंदु" });
  const runL = runner(bl, 'lvRun', M.LV_TAB, { title: "एक चक्र", sub: "(3, 4.5) से" });
  const lT = asm('lvTime', root, { title: 'x(t) and y(t)', sub: "शिकार (नीला) परभक्षियों (लाल) से पहले शिखर पर पहुँचता है" });
  const lX = livePath(bt, lT, { pal: 'blue', r: 0.034, n: 300 }), lY = livePath(bt, lT, { pal: 'red', r: 0.034, n: 300 });
  mark('prey', () => bt.P(8, 7).add(V(0.5, 0, 0))); mark('predators', () => bt.P(8, 6.3).add(V(0.7, 0, 0)));

  // ---------- 7.3 · competing species ----------
  const bc = B.compete;
  field(bc, 'cField', M.COMP, "x′ = x(1 − x − y), y′ = y(0.75 − y − 0.5x)", 12, 10);
  family(bc, 'cFamily', M.COMP, M.C_STARTS, 40, { title: "प्रक्षेप पथ", sub: "सब (0.5, 0.5) पर समाप्त होते हैं: प्रजातियाँ सह-अस्तित्व में रहती हैं", back: 0 });
  eqs(bc, 'cEq', M.C_EQ.map((p, i) => [p, i === 3]), { title: "साम्य बिंदु", sub: "एक स्रोत, दो सैडल बिंदु और एक स्थायी नोड" });
  const runC = runner(bc, 'cRun', M.C_TAB, { title: "एक हल", sub: "प्रजाति y को कम संख्या में लाया गया" });

  // ---------- 7.4 · the limit cycle ----------
  const bv = B.cycle;
  field(bv, 'vField', M.VDP, "x′ = y, y′ = (1 − x²)y − x", 12, 12);
  const vC = asm('limitCycle', root, { title: "सीमा चक्र", sub: `एक विलगित बंद कक्षा, x −${M.VDP_AMP.toFixed(2)} से ${M.VDP_AMP.toFixed(2)} तक` });
  path(bv, vC, M.VDP_CYCLE, { pal: 'blue', r: 0.04 });
  putAt(bv, hole(vC, { pal: 'blue', r: 0.11, name: "अस्थायी साम्य" }), 0, 0, 0.09);
  const runIn = runner(bv, 'vIn', M.VDP_TAB_IN, { title: "भीतर से", sub: "(0.1, 0) से: सर्पिल होकर बाहर जाता है" });
  const runOut = runner(bv, 'vOut', M.VDP_TAB_OUT, { title: "बाहर से", sub: "(−0.5, 3.4) से: लिपटता हुआ भीतर आता है" });

  return {
    labels,
    update(s) {
      // pendulum: one full swing per run
      const tp = M.loopT(M.clk(s, 'pend'), M.PEND_PER);
      runP(tp); arm.rotation.z = M.pos(M.PEND_TAB, tp)[0];
      runD(M.grow(M.clk(s, 'damped'), M.D_T));
      // predator–prey: once round the orbit per run, the time series filling in
      const tl = M.loopT(M.clk(s, 'lv'), M.LV_PER); runL(tl);
      const rows = M.LV_TAB.filter(r => r[0] <= tl + 1e-9);
      lX.set(rows.map(([t, x]) => [t, x])); lY.set(rows.map(([t, , y]) => [t, y]));
      runC(M.grow(M.clk(s, 'compete'), M.C_T));
      const tv = M.grow(M.clk(s, 'cycle'), M.VDP_T); runIn(tv, Math.max(0, tv - 5)); runOut(tv, Math.max(0, tv - 5));
    },
  };
}
