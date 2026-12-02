// The figure: filters drawn as schematics beside their frequency responses on graph paper: gain against frequency
// (linear, or in decibels against decades for a Bode plot), with a dot riding the curve as the frequency sweeps and
// back once per run. Red is the page's subject; blue the reference lines. Every number comes from model.js.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod } from '../kit.js';
import { sheet, schem } from '../schem.js';
import * as M from './model.js';

const fmt = (v, n = 2) => (v < 0 && +Math.abs(v).toFixed(n) ? '−' : '') + +Math.abs(v).toFixed(n);
export const SPOT = { open: [0, 0], transfer: [30, 0], bode: [60, 0], highpass: [90, 0], resonance: [120, 0], quality: [150, 0], bandstop: [180, 0] };

// graph paper about 4.4 wide and 4.6 tall (h) centred at c
function plot(root, c, x, y, { grid, ticks, names, h = 4.6 }) {
  const unit = 4.4 / (x[1] - x[0]), k = h / ((y[1] - y[0]) * unit);
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * k * unit, 0];
  const S = graphBoard(root, { at, x, y, unit: [unit, unit * k], grid, ticks });
  return Object.assign(S, { labels: S.tickLabels(names) });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  const pad = (c, x = [-3.4, 3.4], y = [-2.6, 2.6], unit = 0.66) => { const S = sheet(root, { c, x, y, unit }); return { S, K: schem(S) }; };
  const graph = (c, x, y, grid, ticks, xName, yName, h) => { const G = plot(root, c, x, y, { grid, ticks, names: { xName, yName }, h }); labels.push(...G.labels); return G; };
  const line = (g, G, a, b, opt = {}) => { const m = rod(g, { r: 0.018, pal: 'dark', tone: 'mid', name: "Guía", ...opt }); setRod(m, G.P(a[0], a[1], 0.03), G.P(b[0], b[1], 0.03)); return m; };
  const LX = "<span>log₁₀(ω/ω<sub>c</sub>)</span>";
  const bodeMag = c => graph(c, [-2, 2], [-45, 5], [0.25, 5], [1, 10], LX, "<span>|<i>H</i>| (dB)</span>");

  // an RC filter: source, then R along the top and C down (low-pass), or C along the top and R down (high-pass)
  function rcf(S, K, g, high = false) {
    K.vs(g, [-2.6, -1.6], [-2.6, 1.6], { ac: true }); K.wire(g, [[-2.6, -1.6], [2.8, -1.6]]);
    (high ? K.C : K.R)(g, [-2.6, 1.6], [0.6, 1.6]); K.wire(g, [[0.6, 1.6], [2.8, 1.6]]); K.node(g, [0.6, 1.6]); K.node(g, [0.6, -1.6]);
    (high ? K.R : K.C)(g, [0.6, 1.6], [0.6, -1.6]); K.term(g, [2.8, 1.6]); K.term(g, [2.8, -1.6]);
    mark("<i>v</i><sub>ent</sub>", () => S.P(-3.3, 0), "vec blue"); mark("<i>v</i><sub>sal</sub>", () => S.P(2.8, 0), "vec red");
    mark(high ? `${M.RC.C * 1e9} nF` : `${M.RC.R / 1e3} kΩ`, () => S.P(-1.0, 2.05)); mark(high ? `${M.RC.R / 1e3} kΩ` : `${M.RC.C * 1e9} nF`, () => S.P(1.5, 0.45));
  }
  // a series RLC with the output across R (band-pass) or across L and C (band-stop)
  function rlc(S, K, g, stop = false) {
    K.vs(g, [-2.8, -1.6], [-2.8, 1.6], { ac: true }); mark("<i>v</i><sub>ent</sub>", () => S.P(-3.35, 0), "vec blue");
    if (!stop) {
      K.L(g, [-2.8, 1.6], [-1.0, 1.6]); K.C(g, [-1.0, 1.6], [0.8, 1.6]); K.wire(g, [[0.8, 1.6], [2.8, 1.6]]); K.node(g, [0.8, 1.6]);
      K.R(g, [0.8, 1.6], [0.8, -1.6]); K.wire(g, [[-2.8, -1.6], [2.8, -1.6]]); K.node(g, [0.8, -1.6]);
      mark(`${M.RLC.L * 1e3} mH`, () => S.P(-1.9, 2.05)); mark(`${M.RLC.C * 1e6} µF`, () => S.P(-0.1, 2.15)); mark(`${M.RLC.R} Ω`, () => S.P(1.5, 0));
    } else {
      K.R(g, [-2.8, 1.6], [0.8, 1.6]); K.wire(g, [[0.8, 1.6], [2.8, 1.6]]); K.node(g, [0.8, 1.6]);
      K.L(g, [0.8, 1.6], [0.8, 0]); K.C(g, [0.8, 0], [0.8, -1.6]); K.wire(g, [[-2.8, -1.6], [2.8, -1.6]]); K.node(g, [0.8, -1.6]);
      mark(`${M.RLC.R} Ω`, () => S.P(-1.0, 2.05)); mark(`${M.RLC.L * 1e3} mH`, () => S.P(1.65, 0.8)); mark(`${M.RLC.C * 1e6} µF`, () => S.P(1.6, -0.8));
    }
    K.term(g, [2.8, 1.6]); K.term(g, [2.8, -1.6]); mark("<i>v</i><sub>sal</sub>", () => S.P(2.8, 0), "vec red");
  }

  // ---------- opener: a low-pass filter on a scope as the frequency sweeps ----------
  {
    const [cx, cy] = SPOT.open;
    const G = graph([cx - 3.0, cy], [0, 3], [-1.3, 1.3], [0.25, 0.25], [1, 1], "<span><i>t</i> (periodos)</span>", "<span><i>v</i> (V)</span>");
    const sc = asm('opScope', root, { title: "Entrada y salida", sub: "una senoide de 1 V a la entrada (azul); la salida del filtro (roja) se reduce al subir la frecuencia" });
    const vi = liveCurve(G, sc, { pal: 'blue', name: "v_ent", n: 600, r: 0.025 }), vo = liveCurve(G, sc, { pal: 'red', name: "v_sal", n: 600 });
    const B = bodeMag([cx + 3.2, cy]);
    const bd = asm('opBode', root, { title: "Ganancia contra frecuencia", sub: `plana por debajo de ω_c = ${fmt(M.WC / 1000)} krad/s, y descendiendo por encima` });
    curve(B, bd, x => M.dB(M.lpMag(10 ** x)), -2, 2, { n: 300, pal: 'red', name: "|H|" });
    const D = dot(bd, { pal: 'red', r: 0.1, name: "Esta frecuencia" });
    updates.push(c => { const u = M.ux(c), s0 = 6 * M.U(c); vi.set(x => M.vin(x + s0), 0, 3); vo.set(x => M.vout(x + s0, u), 0, 3); putAt(B, D, M.lx(c), M.dB(M.lpMag(u))); });
  }

  // ---------- 9.1 the transfer function ----------
  {
    const [cx, cy] = SPOT.transfer;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('tfCircuit', root, { title: "Un filtro RC pasa bajas", sub: `${M.RC.R / 1e3} kΩ y ${M.RC.C * 1e9} nF; la salida se toma en C` });
    rcf(S, K, g);
    const G = graph([cx + 3.3, cy], [0, 5], [0, 1.1], [0.25, 0.05], [1, 0.25], "<span>ω/ω<sub>c</sub></span>", "<span>|<i>H</i>|</span>");
    const hp = asm('tfHalf', root, { title: "El punto de media potencia", sub: `en ω_c, |H| = 1/√2 = ${fmt(M.lpMag(1), 3)}: pasa la mitad de la potencia` });
    line(hp, G, [0, M.lpMag(1)], [1, M.lpMag(1)], { pal: 'blue', tone: 'hi' }); line(hp, G, [1, 0], [1, M.lpMag(1)], { pal: 'blue', tone: 'hi' });
    const w = asm('tfCurve', root, { title: "|H(jω)|", sub: "1/√(1 + (ω/ω_c)²): vale 1 en CD y tiende a 0" });
    curve(G, w, M.lpMag, 0, 5, { n: 300, pal: 'red', name: "|H|" });
    const D = dot(w, { pal: 'red', r: 0.1, name: "Esta frecuencia" });
    updates.push(c => { const u = M.ux(c); if (u <= 5) putAt(G, D, u, M.lpMag(u)); });
  }

  // ---------- 9.2 the Bode plot ----------
  {
    const [cx, cy] = SPOT.bode;
    const B = graph([cx - 3.0, cy], [-2, 2], [-45, 5], [0.25, 5], [1, 10], LX, "<span>|<i>H</i>| (dB)</span>");
    const as = asm('bdAsymptotes', root, { title: "Las asíntotas", sub: "0 dB por debajo de ω_c; −20 dB por década por encima; se cortan en ω_c" });
    line(as, B, [-2, 0], [0, 0], { pal: 'blue', tone: 'hi' }); line(as, B, [0, 0], [2, -40], { pal: 'blue', tone: 'hi' });
    const m = asm('bdMag', root, { title: "La magnitud en decibeles", sub: `${fmt(M.dB(M.lpMag(1)))} dB en ω_c, ${fmt(M.dB(M.lpMag(10)), 1)} dB una década arriba` });
    curve(B, m, x => M.dB(M.lpMag(10 ** x)), -2, 2, { n: 300, pal: 'red', name: "|H| (dB)" });
    const Dm = dot(m, { pal: 'red', r: 0.1, name: "Esta frecuencia" });
    const P = graph([cx + 3.2, cy], [-2, 2], [-100, 10], [0.25, 10], [1, 45], LX, "<span>∠<i>H</i> (°)</span>");
    const ph = asm('bdPhase', root, { title: "La fase", sub: `de 0° a −90°, pasando por −45° en ω_c` });
    curve(P, ph, x => M.lpPh(10 ** x), -2, 2, { n: 300, pal: 'red', name: "∠H" });
    line(ph, P, [-2, -45], [0, -45], { pal: 'blue', tone: 'hi' });
    const Dp = dot(ph, { pal: 'red', r: 0.1, name: "Esta frecuencia" });
    updates.push(c => { const x = M.lx(c), u = 10 ** x; putAt(B, Dm, x, M.dB(M.lpMag(u))); putAt(P, Dp, x, M.lpPh(u)); });
  }

  // ---------- 9.3 the high-pass filter ----------
  {
    const [cx, cy] = SPOT.highpass;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('hpCircuit', root, { title: "Un filtro RC pasa altas", sub: "R y C intercambiadas: la salida se toma en R" });
    rcf(S, K, g, true);
    const B = bodeMag([cx + 3.3, cy]);
    const lo = asm('hpLow', root, { title: "El pasa bajas, para comparar", sub: "la imagen especular respecto a ω_c" });
    curve(B, lo, x => M.dB(M.lpMag(10 ** x)), -2, 2, { n: 300, pal: 'dark', tone: 'mid', name: "Pasa bajas" });
    const w = asm('hpCurve', root, { title: "La respuesta pasa altas", sub: "+20 dB por década por debajo de ω_c, plana por encima" });
    curve(B, w, x => M.dB(M.hpMag(10 ** x)), -2, 2, { n: 300, pal: 'red', name: "|H| (dB)" });
    const D = dot(w, { pal: 'red', r: 0.1, name: "Esta frecuencia" });
    updates.push(c => { const x = M.lx(c); putAt(B, D, x, M.dB(M.hpMag(10 ** x))); });
  }

  // ---------- 9.4 series resonance ----------
  {
    const [cx, cy] = SPOT.resonance;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('rsCircuit', root, { title: "Un circuito RLC en serie", sub: `${M.RLC.V} V pico a la entrada; ω₀ = 1/√(LC) = ${fmt(M.W0 / 1000)} krad/s` });
    rlc(S, K, g);
    const G = graph([cx + 3.3, cy], [0.5, 1.5], [0, 0.55], [0.05, 0.025], [0.25, 0.1], "<span>ω/ω<sub>0</sub></span>", "<span><i>I</i> (A, pico)</span>");
    const w = asm('rsCurve', root, { title: "La corriente", sub: `alcanza su máximo en ω₀, donde L y C se cancelan: I = V/R = ${fmt(M.iPk(M.RLC.R, 1))} A` });
    curve(G, w, u => M.iPk(M.RLC.R, u), 0.5, 1.5, { n: 400, pal: 'red', name: 'I(ω)' });
    line(w, G, [1, 0], [1, M.iPk(M.RLC.R, 1)]);
    const D = dot(w, { pal: 'red', r: 0.1, name: "Esta frecuencia" });
    updates.push(c => { const u = M.ur(c); putAt(G, D, u, M.iPk(M.RLC.R, u)); });
  }

  // ---------- 9.5 bandwidth and Q ----------
  {
    const [cx, cy] = SPOT.quality;
    const G = graph([cx, cy], [0.5, 1.7], [0, 1.1], [0.05, 0.05], [0.25, 0.25], "<span>ω/ω<sub>0</sub></span>", "<span>|<i>H</i>| = |<i>V</i><sub>R</sub>/<i>V</i><sub>ent</sub>|</span>");
    const lo = asm('qLow', root, { title: `Q = ${fmt(M.Q2)}`, sub: `R = ${M.RLC.R2} Ω: un pico ancho, B = ${fmt(M.bw(M.RLC.R2) / 1000)} krad/s` });
    curve(G, lo, u => M.bpMag(M.RLC.R2, u), 0.5, 1.7, { n: 300, pal: 'dark', tone: 'mid', name: `Q = ${M.Q2}` });
    const hp = asm('qHalf', root, { title: "El nivel de media potencia", sub: "|H| = 1/√2; donde cada curva lo cruza están sus frecuencias de corte" });
    line(hp, G, [0.5, Math.SQRT1_2], [1.7, Math.SQRT1_2], { pal: 'blue', tone: 'hi' });
    const w = asm('qHigh', root, { title: `Q = ${fmt(M.Q)}`, sub: `R = ${M.RLC.R} Ω: un pico agudo, B = ${fmt(M.bw(M.RLC.R) / 1000)} krad/s` });
    curve(G, w, u => M.bpMag(M.RLC.R, u), 0.5, 1.7, { n: 400, pal: 'red', name: `Q = ${M.Q}` });
    const [a, b] = M.w12(M.RLC.R).map(x => x / M.W0);
    line(w, G, [a, 0], [a, Math.SQRT1_2], { pal: 'red', tone: 'mid' }); line(w, G, [b, 0], [b, Math.SQRT1_2], { pal: 'red', tone: 'mid' });
    mark("<i>B</i>", () => G.P((a + b) / 2, 0.08), "vec red");
    const D = dot(w, { pal: 'red', r: 0.1, name: "Esta frecuencia" });
    updates.push(c => { const u = M.ur(c); putAt(G, D, u, M.bpMag(M.RLC.R, u)); });
  }

  // ---------- 9.6 the band-stop filter ----------
  {
    const [cx, cy] = SPOT.bandstop;
    const { S, K } = pad([cx - 3.3, cy]);
    const g = asm('bsCircuit', root, { title: "Un filtro rechaza banda (de muesca)", sub: "los mismos componentes, con la salida en L y C" });
    rlc(S, K, g, true);
    const G = graph([cx + 3.3, cy], [0.5, 1.5], [0, 1.1], [0.05, 0.05], [0.25, 0.25], "<span>ω/ω<sub>0</sub></span>", "<span>|<i>H</i>|</span>");
    const bp = asm('bsPass', root, { title: "El pasa banda, para comparar", sub: "siempre suman 1 como fasores: lo que uno deja pasar, el otro lo bloquea" });
    curve(G, bp, u => M.bpMag(M.RLC.R, u), 0.5, 1.5, { n: 400, pal: 'dark', tone: 'mid', name: "Pasa banda" });
    const w = asm('bsCurve', root, { title: "La muesca", sub: `salida cero en ω₀ = ${fmt(M.W0 / 1000)} krad/s, donde L y C juntas son un cortocircuito` });
    curve(G, w, u => M.bsMag(M.RLC.R, u), 0.5, 1.5, { n: 400, pal: 'red', name: "|H|" });
    const D = dot(w, { pal: 'red', r: 0.1, name: "Esta frecuencia" });
    updates.push(c => { const u = M.ur(c); putAt(G, D, u, M.bsMag(M.RLC.R, u)); });
  }

  return { labels, update(s) { for (const u of updates) u(s.c); } };
}
