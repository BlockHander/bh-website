// The figure: bodies moving through water, one board per idea along +x. The wake is seen from above in the boat's
// frame (the pattern stands still, the water streams past); hulls and models are side views; the cavitation board
// stands a blade section under its pressure curve. Colour code: water translucent blue, water parcels blue dots,
// velocities blue; red is the page's idea (the wake's wedge, the hull's own wave, the friction curve, the cavitating
// band); hulls and foils are paper solids with ink edges. Every number comes from model.js.
import * as THREE from 'three';
import { graphBoard, region, dot, putAt, V } from '../kit.js';
import { swarm, vec, setVec, tipOf, rng, path, livePath, dashed } from '../flow.js';
import * as M from './model.js';

const K = M.KELVIN, HL = M.HULL, SP = M.SHIP, MD = M.MODEL, PR = M.PROP;
const S = {
  wake: { at: [0, 0, 0], x: [-80, 12], y: [-32, 32], unit: [0.1, 0.1] },
  hull: { at: [16, 1.8, 0], x: [-6, 26], y: [-3, 2.4], unit: [0.28, 0.6] },
  resist: { at: [29, 0, 0], x: [0, 6], y: [0, 1200], unit: [1.5, 0.003], axes: true },
  ship: { at: [42, 2.4, 0], x: [-4, 14], y: [-1.5, 1.2], unit: [0.45, 0.45] },
  model: { at: [42, -0.6, 0], x: [-4 / MD.scale, 14 / MD.scale], y: [-1.5 / MD.scale, 1.2 / MD.scale], unit: [0.45 * MD.scale, 0.45 * MD.scale] },
  cav: { at: [55, -0.6, 0], x: [-0.1, 1.1], y: [-0.25, 1.6], unit: [6.5, 2.4], axes: true },
};
export const CENTER = Object.fromEntries(Object.entries(S).map(([k, s]) => [k, [s.at[0] + (s.x[0] + s.x[1]) / 2 * s.unit[0], s.at[1] + (s.y[0] + s.y[1]) / 2 * s.unit[1], 0]]));
const fmt = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  const B = {};
  for (const [k, s] of Object.entries(S)) B[k] = graphBoard(root, { at: s.at, x: s.x, y: s.y, unit: s.unit, grid: k === 'resist' ? [0.5, 100] : k === 'cav' ? [0.1, 0.2] : [0, 0], ticks: k === 'resist' ? [1, 200] : [0.2, 0.4], axes: !!s.axes });
  labels.push(...B.resist.tickLabels({ xName: "<i>V</i> (m/s)", yName: "<i>R</i><sub>F</sub> (N)" }));
  labels.push(...B.cav.tickLabels({ xName: "<i>s</i>/cuerda", yName: "−<i>C</i><sub>p</sub>" }).filter(l => l.cls === 'axis'));
  const TAU = 2 * Math.PI;
  // a hull in side view: a waterline length L from x0, draft d, with a raked bow; a paper solid
  function hull(b, parent, x0, L, d, name = "Casco") {
    const bot = x => { const u = (x - x0) / L; return -d * Math.min(1, M.smooth(u / 0.15)) * Math.min(1, M.smooth((1 - u) / 0.25)); };
    const r = region(b, parent, { pal: 'paper', opacity: 1, name }); r.set(bot, () => 0.35 * d, x0, x0 + L); r.position.z = 0.012;   // over the water region
    path(b, parent, Array.from({ length: 61 }, (_, i) => { const x = x0 + L * i / 60; return [x, bot(x)]; }), { r: 0.03, name, tone: 'hi' });
    return r;
  }

  // ---------- 3.1 · the Kelvin wake (and the opener) ----------
  const bw = B.wake;
  const gK = asm('crests', root, { title: "Las crestas de la estela", sub: `olas transversales λ = 2πV²/g = ${fmt(K.L, 1)} m` });
  for (let n = 1; n <= 4; n++) path(bw, gK, Array.from({ length: 121 }, (_, i) => M.crest(n, -1.5 + 3.0 * i / 120)), { r: 0.05, pal: 'blue', tone: 'hi', name: `Cresta ${n}` });
  const gWd = asm('wedge', root, { title: "La cuña de Kelvin", sub: `semiángulo sin⁻¹(1/3) = ${fmt(K.half * 180 / Math.PI, 2)}°, a cualquier rapidez` });
  for (const e of [-1, 1]) dashed(bw, gWd, [0, 0], [-78, e * 78 * Math.tan(K.half)], { n: 22, pal: 'red', tone: 'hi', r: 0.035 });
  const boat = asm('boat', root, { title: "El barco", sub: `${K.V} m/s, hacia arriba en la página` });
  { const r = region(bw, boat, { pal: 'paper', opacity: 1, name: "Lancha" }); r.set(x => -1.6 * Math.sqrt(Math.max(0, 1 - ((x + 2.5) / 3.5) ** 2)) * (x < -2.5 ? 1 : 1 - ((x + 2.5) / 3.5) ** 2 * 0.2), x => 1.6 * Math.sqrt(Math.max(0, 1 - ((x + 2.5) / 3.5) ** 2)) * (x < -2.5 ? 1 : 1 - ((x + 2.5) / 3.5) ** 2 * 0.2), -6, 1); }
  const rnd = rng(31), pts = Array.from({ length: 360 }, () => [rnd(), -30 + 60 * rnd()]), dK = swarm(gK, 360, { r: 0.05, pal: 'blue' });
  const vK = vec(boat, 'blue', 1.4); setVec(bw, vK, 3, 0, 8, 0);
  mark(`<i>V</i> = ${K.V} m/s`, () => tipOf(vK), "vec blue");
  mark(`${fmt(K.half * 180 / Math.PI, 1)}°`, () => bw.P(-40, 40 * Math.tan(K.half) + 4), "vec red");
  mark(`λ = ${fmt(K.L, 1)} m`, () => bw.P(-K.L * 1.5, -3));

  // ---------- 3.2 · hull speed: the boat rides its own wave ----------
  const bh = B.hull, XB = 10;   // stern at 0, bow at 10
  const gH = asm('hull', root, { title: `Un casco de ${HL.L} m`, sub: "visto de lado, moviéndose a la derecha" });
  const wH = region(bh, gH, { pal: 'blue', opacity: 0.2, name: "Agua" }), sH = livePath(bh, gH, { n: 200, r: 0.03, name: "Superficie del agua" });
  hull(bh, gH, 0, HL.L, 1.2);
  const gHw = asm('ownwave', root, { title: "La ola propia del casco", sub: "λ = 2πV²/g: una longitud de casco a velocidad de casco" });
  const lamH = livePath(bh, gHw, { n: 2, r: 0.025, pal: 'red', name: "Longitud de onda" });
  let vh = HL.Vh;
  mark('', () => bh.P(XB - Math.min(M.waveLen(vh), 30) / 2, 1.85), "vec red", () => `λ = ${fmt(M.waveLen(vh), 1)} m`);
  const vH = vec(gH, 'blue', 0.9); mark('', () => tipOf(vH), "vec blue", () => `<i>V</i> = ${fmt(vh)} m/s`);
  const hEta = (x, V) => { const k = G2 / (V * V); return x <= XB ? 0.45 * Math.cos(k * (XB - x)) * M.ss(-6, 2, x + 6) : 0.45 * Math.exp(-(((x - XB) / 0.8) ** 2)); };
  const G2 = M.G;

  // ---------- 3.3 · friction resistance against speed ----------
  const br = B.resist;
  const gR = asm('friction', root, { title: "Fricción superficial", sub: `R_F = ½ρV²S C_F, ITTC 1957; S = ${SP.S} m²` });
  path(br, gR, Array.from({ length: 81 }, (_, i) => { const v = 0.2 + 5.8 * i / 80; return [v, M.friction(v)]; }), { r: 0.035, pal: 'red', name: "R_F(V)" });
  const dR = dot(gR, { pal: 'red', name: "Ahora" }), d3 = dot(gR, { pal: 'ink', name: "El ejemplo de 3 m/s" }); putAt(br, d3, SP.V, SP.RF);
  mark(`${fmt(SP.RF, 0)} N a ${SP.V} m/s`, () => br.P(SP.V + 0.1, SP.RF - 70).add(V(0.9, 0, 0)));
  const gHs = asm('hullspeed', root, { title: "Velocidad de casco", sub: "desde aquí la formación de olas sube de golpe" });
  dashed(br, gHs, [HL.Vh, 0], [HL.Vh, 1150], { n: 16, pal: 'blue', tone: 'mid' });
  mark(`velocidad de casco ${fmt(HL.Vh)} m/s`, () => br.P(HL.Vh + 0.1, 1100).add(V(0.9, 0, 0)));

  // ---------- 3.4 · ship and model at the same Froude number ----------
  const gS = asm('ship', root, { title: `El barco, ${SP.L} m`, sub: `${SP.V} m/s: Fn = ${fmt(MD.FnShip, 3)}` });
  const gM = asm('model', root, { title: `El modelo, 1 : ${MD.scale}`, sub: `${fmt(MD.V, 2)} m/s en el tanque: el mismo Fn` });
  for (const [b, g, L, Vv, nm] of [[B.ship, gS, SP.L, SP.V, 'ship'], [B.model, gM, MD.L, MD.V, 'model']]) {
    const k = M.G / (Vv * Vv), x0 = b.x0, x1 = b.x1, eta = x => x <= L ? 0.3 * L / 10 * Math.cos(k * (L - x)) * M.ss(x0, x0 + 0.4 * L, x) : 0.3 * L / 10 * Math.exp(-(((x - L) / (0.08 * L)) ** 2));
    region(b, g, { pal: 'blue', opacity: 0.2, name: "Agua" }).set(() => b.y0, eta, x0, x1);
    path(b, g, Array.from({ length: 161 }, (_, i) => { const x = x0 + (x1 - x0) * i / 160; return [x, eta(x)]; }), { r: 0.03, pal: 'blue', name: "Superficie del agua" });
    hull(b, g, 0, L, 0.12 * L, nm === 'ship' ? "Barco" : "Modelo");
    mark(`${nm}: <i>L</i> ${nm === 'ship' ? `${L} m` : `${fmt(L * 100, 0)} cm`}, <i>V</i> ${fmt(Vv, 2)} m/s, ola ${nm === 'ship' ? `${fmt(M.waveLen(Vv), 2)} m` : `${fmt(M.waveLen(Vv) * 100, 1)} cm`}`, () => b.P(x0, b.y1).add(V(2.6, 0.1, 0)));
  }

  // ---------- 3.5 · cavitation on a blade section ----------
  const bc = B.cav, TH = 0.12;   // thickness, chord fractions (drawn 2× thick)
  const YF = -0.14, thick = s => 5 * TH * (0.2969 * Math.sqrt(s) - 0.126 * s - 0.3516 * s * s + 0.2843 * s ** 3 - 0.1036 * s ** 4) * 2 / 2.4 * 1.3;   // NACA 4-digit shape
  const gF = asm('foil', root, { title: "Una sección de pala", sub: "el agua la encuentra a la rapidez de la punta" });
  { const r = region(bc, gF, { pal: 'paper', opacity: 1, name: "Sección de pala" }); r.set(s => YF - thick(s), s => YF + thick(s), 0, 1); r.position.z = 0.012;
    path(bc, gF, [...Array.from({ length: 61 }, (_, i) => { const s = (1 - i / 60) ** 2; return [s, YF + thick(s)]; }), ...Array.from({ length: 61 }, (_, i) => { const s = (i / 60) ** 2; return [s, YF - thick(s)]; })], { r: 0.02, name: "Sección de pala" }); }
  const gCp = asm('cp', root, { title: "Succión en la pala", sub: `−C_p a lo largo de la cuerda (ilustrativo), pico ${fmt(M.CP_PEAK)}` });
  path(bc, gCp, Array.from({ length: 101 }, (_, i) => [i / 100, M.minusCp(i / 100)]), { r: 0.025, name: "−Cp" });
  const gSg = asm('sigma', root, { title: "El número de cavitación σ", sub: "(p − p_v) / ½ρV²: donde −C_p lo pasa, el agua hierve" });
  const sgLine = livePath(bc, gSg, { n: 2, r: 0.022, pal: 'blue', name: 'σ' });
  const band = livePath(bc, gSg, { n: 40, r: 0.03, pal: 'red', name: "Banda de cavitación" });
  const bub = swarm(gSg, 140, { pal: 'dark', r: 0.035 }), bubR = rng(53), bubs = Array.from({ length: 140 }, () => [bubR(), bubR()]);
  let sg = 1;
  mark('', () => bc.P(1.02, sg).add(V(0.4, 0, 0)), "vec blue", () => `σ = ${fmt(sg)}`);

  function update(s) {
    // 3.1 · water streams past the boat at V (the boat's frame)
    { const t = M.T(s, 'wake'); dK.begin(); for (const [u, y] of pts) { const x = 12 - 92 * M.frac(u + t * K.V / 92); dK.put(bw.P(x, y, 0.06)); } dK.end(); }
    // 3.2 · the hull speeds up and slows; its wave stretches
    { const V = vh = M.hullV(M.T(s, 'hull')); sH.set(u => { const x = -6 + 32 * u; return [x, hEta(x, V)]; }); wH.set(() => -3, x => hEta(x, V), -6, 26);
      const L = M.waveLen(V); lamH.set(u => [XB - u * Math.min(L, 16), 1.6]); setVec(bh, vH, 12, 1.0, V * 1.4, 0); }
    // 3.3
    { const v = M.resistV(M.T(s, 'resist')); putAt(br, dR, v, M.friction(v), 0.08); }
    // 3.5 · σ falls as the blade speeds up: a band of vapor where −Cp > σ
    { sg = M.sigmaAt(M.T(s, 'cav')); sgLine.set(u => [-0.05 + 1.1 * u, sg]);
      const bd = M.cavBand(sg); band.visible = !!bd; if (bd) band.set(u => { const x = bd[0] + (bd[1] - bd[0]) * u; return [x, M.minusCp(x)]; });
      bub.begin(); if (bd) for (const [a, b] of bubs) { const x = bd[0] + (bd[1] - bd[0]) * a; bub.put(bc.P(x, YF + thick(x) + 0.015 + 0.05 * b, 0.07)); } bub.end(); }
  }
  return { labels, update };
}
