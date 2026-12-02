// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: red is the wave function's real part as it runs (the moving crests, the transmitted wave, the STM's
// trace); blue its probability density |ψ|² and the electrons that tunnel. Potentials are grey slabs or ink lines.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region, V } from '../kit.js';
import { part, box, arrow, setArrow } from '../engine/parts.js';
import { mark, live, ends, bead, dashes } from '../waves.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { free: 0, step: 30, barrier: 60, stm: 90, alpha: 120 };
const re = z => z[0], a2 = z => z[0] * z[0] + z[1] * z[1];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [], tmp = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 4.1 a free packet: it moves at the group velocity, its crests at half that, and it spreads ----------
  {
    const X = ST.free, F = M.FREE, B = graphBoard(root, { at: [X - 5.5 * 0.54, -0.6, 0], x: [-5, 16], y: [-0.9, 0.9], unit: [0.54, 3.2], grid: [1, 0.25], ticks: [5, 0.5] });
    const pg = asm('dens', root, { title: "|ψ|²", sub: "onde a partícula pode ser encontrada: se movendo e se espalhando" });
    const dc = liveCurve(B, pg, { n: 300, r: 0.035, pal: 'red', name: "|ψ(x, t)|²" });
    const rg = asm('repart', root, { title: "Re ψ", sub: "as cristas dentro do pacote" });
    const rc = liveCurve(B, rg, { n: 400, r: 0.016, pal: 'blue', tone: 'mid', name: "Re ψ(x, t)" });
    const vg = asm('speeds', root, { title: "Duas velocidades", sub: "o pacote a ħk/m, cada crista a ħk/2m" });
    const gd = dot(vg, { r: 0.13, pal: 'red', name: "O centro do pacote: velocidade de grupo" }), cd = dot(vg, { r: 0.1, pal: 'blue', name: "Uma crista: velocidade de fase" });
    const wg = asm('width', root, { title: "A largura", sub: "σ(t) = σ√(1 + (ħt/2mσ²)²)" });
    const wr = rod(wg, { r: 0.025, pal: 'ink', name: "σ(t) de cada lado do centro" });
    labels.push(...B.tickLabels({ xName: 'x', yName: '', skipY: [-0.5, 0.5] }),
      live(() => B.P(12, 0.75), () => `<i>t</i> = ${M.freeT(cur).toFixed(1)}   σ = ${M.packetWidth(M.freeT(cur), F.s).toFixed(2)}`));
    ups.push(s => {
      const t = M.freeT(s.c), fade = ends(M.freeU(s.c), 0.06), p = { s: F.s, k0: F.k0, x0: F.x0 };
      dc.set(x => 0.9 * 2 * fade * a2(M.packet(x, t, p)), -5, 16);
      rc.set(x => 0.9 * fade * M.packet(x, t, p)[0], -5, 16);
      putAt(B, gd, M.freeCenter(t), 0, 0.1); putAt(B, cd, M.freeCrest(t), -0.75, 0.1);
      gd.scale.setScalar(Math.max(fade, 1e-3)); cd.scale.setScalar(Math.max(fade, 1e-3));
      const w = M.packetWidth(t, F.s); setRod(wr, B.P(M.freeCenter(t) - w, -0.45, 0.08), B.P(M.freeCenter(t) + w, -0.45, 0.08)); wr.visible = fade > 0.05;
    });
  }

  // ---------- 4.2 a step: above it, a little reflected; below it, all reflected with a tail inside ----------
  {
    const X = ST.step;
    const mk = (y, key, title, sub, S, E) => {
      const B = graphBoard(root, { at: [X + 0.62, y, 0], x: [-8, 6], y: [-2.2, 4.4], unit: [0.62, 0.48], grid: [1, 1], ticks: [4, 2], axes: false });
      const g = asm(key, root, { title, sub });
      region(B, g, { pal: 'dark', opacity: 0.13, name: "O degrau, V₀" }).set(() => -2.2, () => 4.4, 0, 6);
      const rc = liveCurve(B, g, { n: 320, r: 0.03, pal: 'red', name: "Re ψ" });
      const dc = liveCurve(B, g, { n: 320, r: 0.022, pal: 'blue', tone: 'mid', name: "|ψ|²" });
      setRod(rod(root, { r: 0.012, pal: 'dark', tone: 'lo', name: 'axis' }), B.P(-8, 0, 0.02), B.P(6, 0, 0.02));
      ups.push(s => { const Et = M.stepEt(s.c, E); rc.set(x => re(M.turn(S.psi(x), Et)), -8, 6); dc.set(x => a2(S.psi(x)), -8, 6); });
      return B;
    };
    const A = mk(0.6, 'above', "E acima do degrau", `E = 2V₀: R = ${M.SA.R.toFixed(3)}, T = ${M.SA.T.toFixed(3)}`, M.SA, M.STEP.Ehi);
    const Bb = mk(-4.4, 'below', "E abaixo do degrau", "E = V₀/2: R = 1, uma cauda dentro do degrau", M.SB, M.STEP.Elo);
    labels.push(mark("<i>E</i> = 2<i>V</i><sub>0</sub>", () => A.P(-6, 4.0)), mark("<i>E</i> = <i>V</i><sub>0</sub>/2", () => Bb.P(-6, 4.0)),
      mark('step', () => A.P(3, 4.0), 'tick'), mark('step', () => Bb.P(3, 4.0), 'tick'),
      { cls: 'vec blue', html: "|ψ|<sup>2</sup>", at: () => A.P(-1.6, 2.6) }, mark("Re ψ", () => Bb.P(-7.2, -1.8), 'tick'));
  }

  // ---------- 4.3 a barrier: the wave decays across it and a smaller one leaves ----------
  {
    const X = ST.barrier, B = graphBoard(root, { at: [X, 0.2, 0], x: [-8, 8], y: [-2.2, 4.4], unit: [0.56, 0.52], grid: [1, 1], ticks: [4, 2], axes: false });
    const bg = asm('wall', root, { title: "A barreira", sub: `altura ${M.BAR.V0}E: uma partícula clássica é rebatida` });
    const wall = region(B, bg, { pal: 'dark', opacity: 0.16, name: "Anteparo" });
    const wg = asm('wave', root, { title: "A onda", sub: "incidente e refletida à esquerda, decaindo dentro, transmitida à direita" });
    const rc = liveCurve(B, wg, { n: 400, r: 0.03, pal: 'red', name: "Re ψ" });
    const dg = asm('bdens', root, { title: "|ψ|²", sub: "ondula onde a onda refletida encontra a incidente; constante além" });
    const dc = liveCurve(B, dg, { n: 400, r: 0.022, pal: 'blue', tone: 'mid', name: "|ψ|²" });
    setRod(rod(root, { r: 0.012, pal: 'dark', tone: 'lo', name: 'axis' }), B.P(-8, 0, 0.02), B.P(8, 0, 0.02));
    const G = graphBoard(root, { at: [X - 1.8, -4.4, 0], x: [0.5, 2.1], y: [0, 1], unit: [3.0, 2.4], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const tg = asm('tcurve', root, { title: "T em função da largura", sub: "caindo aproximadamente de forma exponencial, como e^(−2κa)" });
    curve(G, tg, a => M.barrierT(M.BAR.E, M.BAR.V0, a, 1), 0.5, 2.1, { r: 0.03, pal: 'red', name: 'T(a)' });
    const td = dot(tg, { r: 0.1, pal: 'red', name: "Esta largura" });
    labels.push(...G.tickLabels({ xName: "largura <i>a</i>", yName: "<i>T</i>" }),
      live(() => B.P(5.0, 4.0), () => `<i>T</i> = ${M.barrier(M.barA(cur)).T.toFixed(3)}`), live(() => B.P(-6.5, 4.0), () => `<i>R</i> = ${M.barrier(M.barA(cur)).R.toFixed(3)}`, 'vec blue'),
      live(() => B.P(M.barA(cur) / 2, -2.0), () => `<i>a</i> = ${M.barA(cur).toFixed(2)}`, 'tick'));
    ups.push(s => {
      const a = M.barA(s.c), S = M.barrier(a), Et = M.barEt(s.c);
      wall.set(() => -2.2, () => 4.4, 0, a);
      rc.set(x => re(M.turn(S.psi(x), Et)), -8, 8); dc.set(x => a2(S.psi(x)), -8, 8);
      putAt(G, td, a, S.T, 0.08);
    });
  }

  // ---------- 4.4 the scanning tunneling microscope: a tip that follows the atoms by their tunneling current ----------
  {
    const X = ST.stm, Y = -2.6, gap = 0.55;
    const sg = asm('surface', root, { title: "A superfície", sub: "uma fileira de átomos, condutora" });
    part(sg, box(8.6, 0.5, 2.0, 0.05), { pal: 'base', tone: 'lo', name: "Exemplo", pos: [X, Y - 0.55, 0] });
    for (let i = -3; i <= 3; i++) part(sg, new THREE.SphereGeometry(0.42, 22, 14), { pal: 'paper', tone: 'mid', name: "Átomo da superfície", pos: [X + i, Y, 0] });
    const tg = asm('tip', root, { title: "A ponta", sub: "afiada até um único átomo" });
    const tip = part(tg, new THREE.ConeGeometry(0.45, 2.2, 28), { pal: 'dark', tone: 'mid', name: "Ponta de tungstênio", rot: [Math.PI, 0, 0] }); tip.userData.home = null;
    const eg = asm('tunnel', root, { title: "Elétrons que tunelam", sub: `a corrente cai ${M.STM_GAIN.toFixed(1)}× a cada 0.1 nm de vão` });
    const els = Array.from({ length: 4 }, () => bead(eg, 0.07, 'blue', "Elétron tunelando através do vão", 'hi'));
    const B = graphBoard(root, { at: [X, 2.0, 0], x: [-3, 3], y: [0, 0.5], unit: [1, 3.0], grid: [0.5, 0.25], ticks: [1, 0.5], axes: false });
    const hg = asm('trace', root, { title: "O traço de altura", sub: "a altura da ponta com corrente constante: uma imagem dos átomos" });
    const tr = liveCurve(B, hg, { n: 240, r: 0.035, pal: 'red', name: "Altura da ponta" });
    labels.push(mark('tip', () => tip.position.clone().add(V(0.9, 0.6, 0))), mark('atoms', () => V(X + 3.8, Y, 0.5)),
      mark("altura da ponta", () => B.P(-3, 0.65), 'board'),
      live(() => V(X + 2.6, -0.4, 0), () => `vão ${(0.5).toFixed(1)} nm: <i>I</i> ∝ <i>e</i><sup>−2κ<i>d</i></sup>`, 'tick'));
    ups.push(s => {
      const x = M.stmX(s.c), h = M.surf(x);
      tip.position.set(X + x, Y + 0.42 + h + gap + 1.1, 0);
      // the trace is drawn up to where the tip has been on this pass
      const u = M.phase(s.c, M.STM.run) / M.STM.run, a = u < 0.5 ? -3 : x, b = u < 0.5 ? x : 3;
      tr.set(q => (q >= Math.min(a, b) && q <= Math.max(a, b) ? M.surf(q) + 0.12 : NaN), -3, 3);
      els.forEach((e, i) => { const w = M.frac(s.c * 1.4 + i / els.length); e.position.set(X + x + 0.05 * (i - 1.5), Y + 0.42 + h + gap * (1 - w), 0.2); });
    });
  }

  // ---------- 4.5 alpha decay: an alpha rattling inside the nucleus, leaking through the Coulomb barrier ----------
  {
    const X = ST.alpha, A = M.ALPHA, B = graphBoard(root, { at: [X - 5.6, -1.4, 0], x: [0, 12], y: [-1.6, 3.4], unit: [0.95, 1.05], grid: [1, 0.5], ticks: [4, 1], axes: false });
    const vg = asm('coulomb', root, { title: "O potencial", sub: "o poço da força forte dentro, a barreira de Coulomb fora" });
    curve(B, vg, r => Math.min(M.alphaV(r), 3.3), A.R + 0.01, 12, { r: 0.035, pal: 'ink', name: "Barreira de Coulomb" });
    curve(B, vg, () => -1.2, 0, A.R, { r: 0.035, pal: 'ink', name: "Poço nuclear" });
    setRod(rod(vg, { r: 0.035, pal: 'ink', name: "Poço nuclear" }), B.P(A.R, -1.2, 0.03), B.P(A.R, M.alphaV(A.R + 0.01), 0.03));
    const rt = 6.0 * A.R / 2.2 / M.ALPHA_E;
    const eg = asm('aenergy', root, { title: "A energia da alfa", sub: "abaixo do topo da barreira" });
    dashes(eg, B.P(0, M.ALPHA_E, 0.04), B.P(12, M.ALPHA_E, 0.04), 40, COLOR.mid);
    setRod(rod(eg, { r: 0.016, pal: 'dark', tone: 'mid', name: 'E' }), B.P(0, M.ALPHA_E, 0.04), B.P(0.6, M.ALPHA_E, 0.04));
    const wg = asm('awave', root, { title: "A onda da alfa (esquemática)", sub: "grande dentro, decaindo através da barreira, pequena fora" });
    const wc = liveCurve(B, wg, { n: 360, r: 0.03, pal: 'red', name: "Re ψ (esquemática)" });
    const env = r => (r < A.R ? 1 : r < rt ? Math.exp(-1.05 * (r - A.R)) : Math.exp(-1.05 * (rt - A.R)));
    labels.push(mark('nucleus', () => B.P(A.R / 2, -1.5)), mark("Barreira de Coulomb", () => B.P(3.4, 3.0)), mark("<i>E</i>", () => B.P(11.6, M.ALPHA_E + 0.3), 'tick'),
      mark("<i>r</i>", () => B.P(12.2, -1.3), 'axis'), mark("fora: livre, escapando", () => B.P(8.6, M.ALPHA_E - 0.9), 'tick'));
    ups.push(s => { const ph = M.alphaEt(s.c); wc.set(r => M.ALPHA_E + 0.85 * env(r) * (r > A.R && r < rt ? Math.cos(ph) : Math.cos(5.0 * r - ph)), 0, 12); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
