// The figure: machines that trade water's energy, one board per idea along +x. Side views: a dam and its penstock,
// a pump above its sump, a long main with a valve; face-on: a Pelton wheel; graph paper for the pump and system
// curves. Colour code: water translucent blue, moving water blue dots, velocities blue arrows; red is the page's
// idea (the head, the jet, the operating point, the NPSH margin, the pressure surge); machines are paper solids
// with ink edges. Every number comes from model.js.
import * as THREE from 'three';
import { graphBoard, region, dot, putAt, V } from '../kit.js';
import { part, cyl, box } from '../engine/parts.js';
import { swarm, vec, setVec, tipOf, rng, path, livePath, dashed } from '../flow.js';
import * as M from './model.js';

const PL = M.PLANT, PE = M.PELTON, NP = M.NPSH, HM = M.HAMMER;
const S = {
  dam: { at: [0, -1.6, 0], x: [0, 160], y: [0, 120], unit: [0.055, 0.032] },
  pelton: { at: [15, 0.4, 0], x: [-2.2, 2.2], y: [-1.5, 1.5], unit: [1.3, 1.3] },
  curves: { at: [24, -1.6, 0], x: [0, 0.16], y: [0, 40], unit: [40, 0.09], axes: true },
  npsh: { at: [37, -1.8, 0], x: [0, 12], y: [-1.5, 11.5], unit: [0.62, 0.3] },
  hammer: { at: [49, 0.2, 0], x: [0, HM.L], y: [-300, 330], unit: [0.0145, 0.0055] },
};
export const CENTER = Object.fromEntries(Object.entries(S).map(([k, s]) => [k, [s.at[0] + (s.x[0] + s.x[1]) / 2 * s.unit[0], s.at[1] + (s.y[0] + s.y[1]) / 2 * s.unit[1], 0]]));
const fmt = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  const B = {};
  for (const [k, s] of Object.entries(S)) B[k] = graphBoard(root, { at: s.at, x: s.x, y: s.y, unit: s.unit, grid: k === 'curves' ? [0.02, 5] : [0, 0], ticks: [0.04, 10], axes: !!s.axes });
  labels.push(...B.curves.tickLabels({ xName: "<i>Q</i> (m³/s)", yName: "<i>H</i> (m)" }));
  const TAU = 2 * Math.PI;
  const solid = (b, parent, lo, hi, a, c, name) => { const r = region(b, parent, { pal: 'paper', opacity: 1, name }); r.set(lo, hi, a, c); r.position.z = 0.012; return r; };

  // ---------- 4.1 · a dam, its penstock and turbine (and the opener) ----------
  const bd = B.dam;
  const gD = asm('plant', root, { title: "Una central hidroeléctrica", sub: `${fmt(PL.Q, 0)} m³/s a través de ${PL.H} m de carga` });
  path(bd, gD, [[0, 0], [160, 0]], { r: 0.05, name: "Suelo", tone: 'mid' });
  region(bd, gD, { pal: 'blue', opacity: 0.22, name: "Embalse" }).set(() => 0, () => PL.top, 0, 44);
  solid(bd, gD, () => 0, x => Math.min(116, 116 * (1 - (x - 44) / 26) + 0.0001 + Math.max(0, 0)), 44, 70, "Presa");
  region(bd, gD, { pal: 'blue', opacity: 0.22, name: "Agua de descarga" }).set(() => 0, () => PL.tail, 118, 160);
  const pen = [[40, 70], [52, 60], [100, 14], [112, 8]];
  path(bd, gD, pen, { r: 0.07, name: "Tubería de presión", pal: 'dark', tone: 'mid', corners: true });
  part(gD, cyl(0.28, 0.3, 32).rotateX(Math.PI / 2), { tone: 'hi', pal: 'paper', name: "Turbina", pos: [bd.P(114, 0).x, bd.P(0, 9).y, 0.08] });
  part(gD, box(0.5, 0.45, 0.35, 0.03), { tone: 'mid', pal: 'base', name: "Generador", pos: [bd.P(114, 0).x, bd.P(0, 26).y, 0.0] });
  const segL = pen.slice(1).map((q, i) => Math.hypot(q[0] - pen[i][0], q[1] - pen[i][1])), totL = segL.reduce((a, b) => a + b, 0);
  const along = d => { for (let i = 0; i < segL.length; i++) { if (d <= segL[i]) { const u = d / segL[i]; return [pen[i][0] + (pen[i + 1][0] - pen[i][0]) * u, pen[i][1] + (pen[i + 1][1] - pen[i][1]) * u]; } d -= segL[i]; } return pen.at(-1); };
  const dP = swarm(gD, 40, { r: 0.05 }), pr = rng(41), pp = Array.from({ length: 40 }, () => pr());
  const gHd = asm('head', root, { title: "La carga H", sub: `${PL.H} m desde la superficie del embalse hasta la del agua de descarga` });
  path(bd, gHd, [[132, PL.tail], [132, PL.top]], { r: 0.04, pal: 'red', name: "Cabeza" });
  dashed(bd, gHd, [36, PL.top], [132, PL.top], { n: 22, pal: 'red', tone: 'mid' });
  mark(`<i>H</i> = ${PL.H} m`, () => bd.P(134, 60).add(V(0.45, 0, 0)), "vec red");
  mark('reservoir', () => bd.P(18, PL.top + 7)); mark('turbine', () => bd.P(114, -6)); mark('tailwater', () => bd.P(146, PL.tail + 6));

  // ---------- 4.2 · a Pelton wheel ----------
  const bp = B.pelton;
  const gW = asm('wheel', root, { title: "Una rueda Pelton", sub: `${PE.buckets} cangilones, golpeados con u = v/2` });
  const wheel = new THREE.Group(); wheel.position.copy(bp.P(0, 0, 0.05)); gW.add(wheel); wheel.userData.home = null;
  part(wheel, cyl(PE.R * 0.82 * bp.ux, 0.12, 48).rotateX(Math.PI / 2), { tone: 'mid', pal: 'base', name: "Rueda" });
  for (let i = 0; i < PE.buckets; i++) { const th = TAU * i / PE.buckets, r = PE.R * bp.ux;
    const b = part(wheel, box(0.2, 0.16, 0.24, 0.05), { tone: 'hi', pal: 'paper', name: "Balde", pos: [r * Math.cos(th), r * Math.sin(th), 0] }); b.rotation.z = th; }
  const gJ = asm('jet', root, { title: "El chorro", sub: `v = √(2gH) = ${fmt(PE.v, 1)} m/s` });
  part(gJ, cyl(0.07, 0.6, 24, 0.12).rotateZ(Math.PI / 2), { tone: 'hi', pal: 'dark', name: "Tobera", pos: [bp.P(-1.9, 0).x, bp.P(0, -PE.R).y, 0.05] });
  const jA = vec(gJ, 'red', 1.3); setVec(bp, jA, -1.55, -PE.R, 1.3, 0, 1, 0.12);
  mark(`<i>v</i> = ${fmt(PE.v, 1)} m/s`, () => tipOf(jA, 0.2), "vec red");
  const uA = vec(gW, 'blue', 1.0); setVec(bp, uA, 0.1, -PE.R - 0.32, 0.65, 0, 1, 0.12);
  mark(`<i>u</i> = <i>v</i>/2`, () => tipOf(uA, 0.2), "vec blue");
  const dJ = swarm(gJ, 60, { r: 0.04 }), jr = rng(42), jp = Array.from({ length: 60 }, () => [jr(), jr()]);

  // ---------- 4.3 · pump and system curves ----------
  const bc = B.curves;
  const gP = asm('pump', root, { title: "La curva de la bomba", sub: `H = ${M.PUMP.H0} − ${M.PUMP.a}Q²` });
  path(bc, gP, Array.from({ length: 41 }, (_, i) => { const Q = 0.16 * i / 40; return [Q, M.pumpH(Q)]; }).filter(p => p[1] >= 0), { r: 0.035, name: "Curva de la bomba" });
  const gS = asm('system', root, { title: "La curva del sistema", sub: `H = ${M.SYS.z} + kQ²: la elevación más las pérdidas` });
  const sC = livePath(bc, gS, { n: 60, r: 0.035, pal: 'blue', name: "Curva del sistema" });
  const gO = asm('op', root, { title: "El punto de operación", sub: "donde la bomba da lo que el sistema toma" });
  const oD = dot(gO, { pal: 'red', r: 0.11, name: "Punto de operación" });
  dashed(bc, gS, [0, M.SYS.z], [0.16, M.SYS.z], { n: 16 });
  mark(`elevación estática ${M.SYS.z} m`, () => bc.P(0.13, M.SYS.z - 2.4));
  mark('pump', () => bc.P(0.02, M.pumpH(0.02) + 2.5)); mark('system', () => bc.P(0.115, 38.5), "vec blue");

  // ---------- 4.4 · NPSH: a pump lifting from a sump ----------
  const bn = B.npsh;
  const gN = asm('suction', root, { title: "Una elevación de succión", sub: "la bomba está sobre el agua que aspira" });
  path(bn, gN, [[0, -1.2], [5, -1.2]], { r: 0.04, name: "Fondo del cárcamo", tone: 'mid' });
  region(bn, gN, { pal: 'blue', opacity: 0.25, name: "Cárcamo" }).set(() => -1.2, () => 0, 0, 5);
  const pump = part(gN, box(0.7, 0.45, 0.4, 0.05), { tone: 'hi', pal: 'paper', name: "Surtidor" }); pump.userData.home = null;
  const suc = livePath(bn, gN, { n: 2, r: 0.05, pal: 'dark', tone: 'mid', name: "Tubo de succión" });
  const gM = asm('margin', root, { title: "El balance de carga en la entrada", sub: "atmósfera − vapor − elevación − pérdidas = NPSH disponible" });
  const barA = livePath(bn, gM, { n: 2, r: 0.12, pal: 'blue', name: "NPSH disponible" });
  path(bn, gM, [[7.6, NP.req], [9.6, NP.req]], { r: 0.035, pal: 'red', name: "NPSH requerida" });
  path(bn, gM, [[10.6, 0], [10.6, NP.atm - NP.vap]], { r: 0.12, pal: 'dark', tone: 'mid', name: "Atmósfera menos presión de vapor" });
  mark(`requerida ${fmt(NP.req, 1)} m`, () => bn.P(8.6, NP.req - 0.9)); mark(`(<i>p</i><sub>atm</sub> − <i>p</i><sub>v</sub>)/ρ<i>g</i> = ${fmt(NP.atm - NP.vap)} m`, () => bn.P(10.6, NP.atm - NP.vap + 0.7));
  let lift = NP.lift;
  mark('', () => bn.P(8.6, Math.max(M.npshA(lift), 0) + 0.7), "vec blue", () => `disponible ${fmt(M.npshA(lift))} m`);
  mark('', () => bn.P(2.5, lift + 1.2), 'mark', () => `elevación ${fmt(lift, 1)} m${M.npshA(lift) < NP.req ? " · cavitando" : ''}`);
  const bubN = swarm(gN, 30, { pal: 'dark', r: 0.04 }), br = rng(44), bps = Array.from({ length: 30 }, () => [br(), br()]);

  // ---------- 4.5 · water hammer ----------
  const bh = B.hammer;
  const gPi = asm('main', root, { title: `Una tubería de ${HM.L} m`, sub: `agua a ${HM.V} m/s, una válvula en el extremo lejano` });
  path(bh, gPi, [[0, 0], [HM.L, 0]], { r: 0.09, pal: 'paper', tone: 'mid', name: "Tubería" });
  part(gPi, box(0.5, 1.2, 0.5, 0.04), { tone: 'mid', pal: 'blue', name: "Embalse", pos: [bh.P(0, 0).x - 0.3, bh.P(0, 0).y, 0] });
  part(gPi, box(0.18, 0.5, 0.3, 0.03), { tone: 'hi', pal: 'ink', name: "Válvula", pos: [bh.P(HM.L, 0).x + 0.1, bh.P(0, 0).y, 0] });
  const gHm = asm('surge', root, { title: "El transitorio de presión", sub: `ΔH = aV/g = ${fmt(HM.dH, 0)} m de agua` });
  const hLine = livePath(bh, gHm, { n: 240, r: 0.035, pal: 'red', name: "Cambio de carga" });
  dashed(bh, gHm, [0, HM.dH], [HM.L, HM.dH], { n: 20, pal: 'red', tone: 'lo' }); dashed(bh, gHm, [0, -HM.dH], [HM.L, -HM.dH], { n: 20, pal: 'red', tone: 'lo' });
  mark(`+${fmt(HM.dH, 0)} m`, () => bh.P(HM.L + 30, HM.dH)); mark(`−${fmt(HM.dH, 0)} m`, () => bh.P(HM.L + 30, -HM.dH));
  const vArr = Array.from({ length: 6 }, () => vec(gPi, 'blue', 0.7));
  let hT = 0;
  mark('', () => bh.P(HM.L / 2, 300), 'mark', () => `${fmt(hT, 2)} s después de que se cierra la válvula`);

  function update(s) {
    // 4.1 · water down the penstock
    { const t = M.T(s, 'dam'); dP.begin(); for (const u of pp) { const [x, y] = along(M.frac(u + t / M.RUN.dam) * totL); dP.put(bd.P(x, y, 0.1)); } dP.end(); }
    // 4.2 · the wheel turns (slowed); jet drops strike the bottom bucket
    { const t = M.T(s, 'pelton'); wheel.rotation.z = -TAU * t / M.RUN.pelton; dJ.begin();
      for (const [u, w] of jp) { const x = -1.6 + 1.6 * M.frac(u + 4 * t / M.RUN.pelton); dJ.put(bp.P(x, -PE.R + (w - 0.5) * 0.08, 0.08)); } dJ.end(); }
    // 4.3 · the valve closes a little: the system curve steepens, the point slides
    { const k = M.valveK(M.T(s, 'curves')), o = M.operating(k); sC.set(u => { const Q = Math.min(0.16 * u, Math.sqrt((40 - M.SYS.z) / k)); return [Q, M.sysH(Q, k)]; }); putAt(bc, oD, o.Q, o.H, 0.1); }
    // 4.4 · the pump is raised: the margin shrinks
    { lift = M.liftAt(M.T(s, 'npsh')); pump.position.copy(bn.P(2.5, lift, 0.08)); suc.set(u => [2.5, -0.9 + u * (lift + 0.9 - 0.2)]);
      const a = M.npshA(lift); barA.set(u => [8.6, Math.max(a, 0.02) * u]);
      bubN.begin(); if (a < NP.req) for (const [p, q] of bps) bubN.put(bn.P(2.5 + (p - 0.5) * 0.3, lift - 0.4 - 1.6 * q, 0.1)); bubN.end(); }
    // 4.5 · the surge runs up and down the main (8× slower)
    { const t = hT = M.T(s, 'hammer') / HM.slow;
      hLine.set(u => { const x = HM.L * u; return [x, M.hammerAt(x, t)[0]]; });
      vArr.forEach((a, i) => { const x = HM.L * (i + 0.5) / 6, v = M.hammerAt(x, t)[1]; setVec(bh, a, x - v * 12, -60, v * 24, 0, Math.abs(v) > 0 ? 1 : 0); }); }
  }
  return { labels, update };
}
