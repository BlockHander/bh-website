// The figure: a mass on a spring pushed in time with its own swing, beside the record of its growing swing, and sheets
// for a particular solution, beats and the amplitude response.
// Colour code: red is the response (the mass, its curve); blue is what drives or bounds it (the push, the envelope, the
// particular solution every response approaches); grey is everything else.
import * as THREE from 'three';
import { curve, liveCurve, dot, putAt, rod, setRod } from '../kit.js';
import { part, box, arrow, setArrow } from '../engine/parts.js';
import { board, centers, dashes, coil, V } from '../de.js';
import * as M from './model.js';

const S = {
  res: { at: [-2, 0, 0], x: [0, 30], y: [-16, 16], sx: 0.26, sy: 0.19, grid: [2, 2], ticks: [6, 4], names: ['t', 'y'] },
  undet: { at: [16, -3.2, 0], x: [0, 5], y: [-1, 6], sx: 1.4, sy: 0.95, grid: [0.5, 0.5], ticks: [1, 1], names: ['t', 'y'] },
  varpar: { at: [32, -1.6, 0], x: [-1.6, 1.6], y: [-1.6, 2], sx: 2.2, sy: 1.9, grid: [0.25, 0.25], ticks: [0.5, 0.5], names: ['t', 'y'] },
  beats: { at: [41, 0, 0], x: [0, 63], y: [-3, 3], sx: 0.125, sy: 1.0, grid: [5, 0.5], ticks: [10, 1], names: ['t', 'y'] },
  ampl: { at: [53, 0.6, 0], x: [0, 2.5], y: [0, 4.5], sx: 2.8, sy: 0.75, grid: [0.25, 0.5], ticks: [0.5, 1], names: ['ω', "<i>A</i>(ω)"] },
  steady: { at: [53, -2.1, 0], x: [0, 20], y: [-4.5, 4.5], sx: 0.35, sy: 0.22, grid: [2, 1], ticks: [4, 2], names: ['t', 'y'] },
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

  // ---------- opener and 4.4 · resonance ----------
  const br = B.res, HX = br.P(0, 0).x - 2.2, TOP = br.P(0, 16).y + 1.4;
  const mS = asm('mass', root, { title: "La masa en su resorte", sub: "m = 1, k = 1: oscila a ω₀ = 1" });
  part(mS, box(1.2, 0.12, 0.8, 0.02), { tone: 'mid', pal: 'board', name: "Apoyo", pos: [HX, TOP + 0.06, 0] });
  const blk = part(mS, box(0.7, 0.7, 0.7, 0.04), { tone: 'hi', pal: 'red', name: "Masa" }); blk.userData.home = null;
  const sp = coil(mS, { coils: 10, R: 0.17, wire: 0.022 });
  const push = asm('push', root, { title: "El empuje", sub: "F cos t: en fase con el vaivén" });
  const pA = arrow(push, 'blue', { r: 0.05, head: 0.26, headR: 0.13, name: "Fuerza" });
  const rEnv = asm('resEnvelope', root, { title: "La envolvente", sub: "±t/2: crece sin cota" });
  for (const s of [1, -1]) dashes(br, rEnv, [0, 0], [30, s * M.resEnv(30)], { n: 28, pal: 'blue', tone: 'mid', r: 0.02 });
  const rT = asm('resTrace', root, { title: "y = (t/2) sin t", sub: "la respuesta, desde el reposo" });
  const rCurve = liveCurve(br, rT, { r: 0.04, n: 400 }), rDot = dot(rT, { pal: 'red' }), rGuide = rod(rT, { pal: 'dark', r: 0.012, name: "Nivel" });
  const YS = br.sy;   // the mass moves on the board's own scale

  // ---------- 4.1 · undetermined coefficients ----------
  const bu = B.undet;
  const uY = asm('particular', root, { title: "Y = t", sub: "la solución particular: A = 1, B = 0" });
  curve(bu, uY, M.Yu, 0, 5, { pal: 'blue', r: 0.042, name: "Y = t" });
  const uF = asm('undFamily', root, { title: "y = t + c₁e^(−t) + c₂e^(−2t)", sub: "otras condiciones iniciales" });
  for (const [a, b] of M.UND_FAMILY) curve(bu, uF, M.undet(a, b), 0, 5, { pal: 'dark', tone: 'mid', r: 0.024 });
  const uI = asm('undIVP', root, { title: "y = t + e^(−t)", sub: "y(0) = 1, y′(0) = 0" });
  curve(bu, uI, M.UND_IVP, 0, 5, { pal: 'ink', r: 0.03 });
  const uL = asm('undLive', root, { title: "Una más", sub: "c₁ y c₂ giran; la cola siempre es t" });
  const uCurve = liveCurve(bu, uL, { r: 0.042 }), uDot = dot(uL, { pal: 'red' });
  mark("<i>Y</i> = <i>t</i>", () => bu.P(5, 5).add(V(0.45, 0, 0)));

  // ---------- 4.2 · variation of parameters ----------
  const bv = B.varpar;
  const vB = asm('vpBasis', root, { title: "cos t y sin t", sub: "las soluciones homogéneas, W = 1" });
  curve(bv, vB, Math.cos, -1.6, 1.6, { pal: 'dark', tone: 'mid', r: 0.022 }); curve(bv, vB, Math.sin, -1.6, 1.6, { pal: 'dark', tone: 'mid', r: 0.022 });
  const vA = asm('vpEdges', root, { title: "t = ±π/2", sub: "donde sec t se dispara" });
  for (const x of [-Math.PI / 2, Math.PI / 2]) dashes(bv, vA, [x, -1.6], [x, 2], { n: 16, pal: 'ink', tone: 'mid' });
  const vY = asm('vpY', root, { title: "Y = cos t ln(cos t) + t sin t", sub: "u₁y₁ + u₂y₂" });
  curve(bv, vY, M.Yv, -1.56, 1.56, { pal: 'red', r: 0.042, name: 'Y' });
  const vN = asm('vpNow', root, { title: "Las dos partes", sub: "u₁ cos t (gris) y u₂ sin t (azul), apiladas" });
  const vDot = dot(vN, { pal: 'red' }), vBar1 = rod(vN, { pal: 'dark', r: 0.035 }), vBar2 = rod(vN, { pal: 'blue', r: 0.035 });
  mark("cos <i>t</i>", () => bv.P(0, 1).add(V(0.15, 0.25, 0)));
  mark("sin <i>t</i>", () => bv.P(1.2, Math.sin(1.2)).add(V(0.5, -0.1, 0)));

  // ---------- 4.3 · beats ----------
  const bb = B.beats;
  const bE = asm('beatEnvelope', root, { title: "La envolvente", sub: "±2.78 sin(0.1t): el batimiento lento" });
  curve(bb, bE, M.beatEnv, 0, 63, { pal: 'blue', r: 0.022, tone: 'mid' }); curve(bb, bE, t => -M.beatEnv(t), 0, 63, { pal: 'blue', r: 0.022, tone: 'mid' });
  const bS = asm('beatSol', root, { title: "y = 2.78 sin(0.1t) sin(0.9t)", sub: "la onda rápida dentro de ella" });
  curve(bb, bS, M.beats, 0, 63, { pal: 'dark', tone: 'mid', r: 0.02, n: 600 });
  const bL = asm('beatNow', root, { title: "La respuesta hasta ahora", sub: "hinchándose y apagándose" });
  const bCurve = liveCurve(bb, bL, { r: 0.034, n: 600 }), bDot = dot(bL, { pal: 'red' });
  putAt(bb, dot(bE, { pal: 'blue', r: 0.09, name: "Silencio" }), M.BEAT_HALF, 0, 0.07);

  // ---------- 4.5 · amplitude response and the steady state ----------
  const ba = B.ampl, bs = B.steady;
  const aC = asm('response', root, { title: "Respuesta en amplitud A(ω)", sub: "1/√((1 − ω²)² + (0.25ω)²)" });
  curve(ba, aC, M.amp, 0, 2.5, { name: 'A(ω)', n: 400 });
  const aP = asm('peak', root, { title: "El pico", sub: `ω ≈ ${M.W_PEAK.toFixed(3)}, A ≈ ${M.A_PEAK.toFixed(2)}` });
  putAt(ba, dot(aP, { pal: 'blue', r: 0.1 }), M.W_PEAK, M.A_PEAK, 0.08);
  const aN = asm('drive', root, { title: "Esta frecuencia de forzamiento", sub: "ω barre de 0.3 a 2.2" });
  const aDot = dot(aN, { pal: 'red' }), aDrop = rod(aN, { pal: 'red', r: 0.016 });
  const sF = asm('forcing', root, { title: "El forzamiento cos ωt", sub: "amplitud 1" });
  const sFc = liveCurve(bs, sF, { pal: 'blue', r: 0.024, tone: 'mid', n: 300 });
  const sR = asm('steadyState', root, { title: "El estado estable", sub: "A cos(ωt − φ): la misma ω, escalada y retrasada" });
  const sRc = liveCurve(bs, sR, { r: 0.04, n: 300 });
  live('', () => ba.P(1.8, 4.0), () => `ω = ${fmt(wNow)}`);
  let wNow = 1;

  return {
    labels,
    update(s, look) {
      // resonance: the mass, its push and its trace
      const t = M.grow(M.clk(s, 'res'), M.RES_T), y = M.res(t), cy = br.P(0, y).y;
      blk.position.set(HX, cy, 0); sp.set(V(HX, TOP, 0), V(HX, cy + 0.35, 0));
      setArrow(pA, V(HX + 0.6, cy, 0.5), V(0, Math.cos(t) * 1.2, 0));
      rCurve.visible = t > 0.05; if (rCurve.visible) rCurve.set(M.res, 0, t); putAt(br, rDot, t, y, 0.08);
      setRod(rGuide, V(HX + 0.4, cy, 0.03), br.P(t, y, 0.03));
      // undetermined coefficients
      const [c1, c2] = M.undC(M.clk(s, 'undet')), g = M.undet(c1, c2);
      uCurve.set(g, 0, 5); putAt(bu, uDot, 0, g(0), 0.09);
      // variation of parameters
      const tv = M.vpT(M.clk(s, 'varpar')), a = M.u1(tv) * Math.cos(tv), b = M.u2(tv) * Math.sin(tv);
      putAt(bv, vDot, tv, a + b, 0.09); setRod(vBar1, bv.P(tv - 0.025, 0, 0.06), bv.P(tv - 0.025, a, 0.06)); setRod(vBar2, bv.P(tv + 0.025, a, 0.06), bv.P(tv + 0.025, a + b, 0.06));
      // beats
      const tb = M.grow(M.clk(s, 'beats'), 63);
      bCurve.visible = tb > 0.1; if (bCurve.visible) bCurve.set(M.beats, 0, tb); putAt(bb, bDot, tb, M.beats(tb), 0.08);
      // amplitude response
      wNow = M.steadyW(M.clk(s, 'steady'));
      putAt(ba, aDot, wNow, M.amp(wNow), 0.09); setRod(aDrop, ba.P(wNow, 0, 0.05), ba.P(wNow, M.amp(wNow), 0.05));
      sFc.set(x => Math.cos(wNow * x), 0, 20); sRc.set(M.steady(wNow), 0, 20);
    },
  };
}
