// The figure: one scene per cycle, spread along +x. Piston engines are a cylinder beside their P–v loop; the Brayton,
// Rankine and refrigeration cycles are drawn as flow loops of paper components with a stream of beads, and their energy
// as bars or a T–s diagram. Red is heat, blue is work and the cold side.
import * as THREE from 'three';
import { graphBoard, dot, putAt, region } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat, swarm, atomGeo, cylinder, energyBars, stream, polyTube, tsDome, mark, live, V } from '../thermo.js';
import { SAT_S, CRIT } from '../props.js';
import * as M from './model.js';

export const ST = { otto: 0, diesel: 30, brayton: 60, rankine: 92, vcr: 128 };
const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const LEGPAL = ['dark', 'red', 'dark', 'blue'];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V(), g3 = [0, 0, 0];
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // a closed piston engine beside its P–v diagram: the cylinder, the loop, the net-work area, the state now
  const pvEngine = (key, X, { S, legs, run, Pmax, names, top, bottom, heatTop }) => {
    const cx = X - 7.6, y0 = -2.4, W = 2.2, D = 1.8, hk = 4.0;
    const cg = asm(`${key}Gás`, root, { title: "1 kg de ar", sub: "o fluido de trabalho do ar padrão" });
    const pg = asm(`${key}Pistão`, root, { title: "O êmbolo", sub: "seu curso define o volume" });
    const c0 = cylinder(cg, pg, { x: cx, y0, W, D, HC: 3.9, weight: false });
    const GAS = M.makeGas(24), sw = swarm(cg, atomGeo, GAS.length, { name: "Ar", o: [cx, y0 + 1.5, 0], r: 2.5 });
    const hg = asm(`${key}Calor`, root, { title: "Calor que entra, calor que sai", sub: heatTop });
    const qin = arrow(hg, 'red', { r: 0.06, head: 0.26, headR: 0.14, name: "Calor entrando" }), qout = arrow(hg, 'red', { r: 0.06, head: 0.26, headR: 0.14, name: "Calor saindo" });
    const B = graphBoard(root, { at: [X - 3.0, -2.6, 0], x: [0, 0.9], y: [0, Pmax], unit: [7.6, 4.4 / Pmax], grid: [0.1, Pmax / 10], ticks: [0.2, Pmax / 5] });
    const lg = asm(`${key}Laço`, root, { title: names.loop, sub: names.loopSub });
    legs.forEach((L, i) => polyTube(lg, Array.from({ length: 61 }, (_, j) => { const s = L(j / 60); return B.P(s.v, s.P, 0.03); }), { r: 0.03, pal: LEGPAL[i], tone: 'mid', name: names.legs[i] }));
    S.forEach((s, i) => { putAt(B, dot(lg, { r: 0.08, pal: 'ink', name: `Estado ${i + 1}` }), s.v, s.P, 0.05); });
    const wg = asm(`${key}Trabalho`, root, { title: "Trabalho líquido", sub: "a área dentro do laço" });
    region(B, wg, { pal: 'blue', opacity: 0.18, name: "Trabalho líquido" }).set(bottom, top, S[1].v, S[0].v);
    const ng = asm(`${key}Agora`, root, { title: "O estado agora", sub: "uma volta por ciclo" });
    const sd = dot(ng, { r: 0.12, pal: 'red', name: "Estado atual" });
    labels.push(...B.tickLabels({ xName: "<i>v</i> (m³/kg)", yName: "<i>P</i> (kPa)", skipY: [Pmax] }),
      ...S.map((s, i) => mark(`${i + 1}`, () => B.P(s.v, s.P).add(V(i === 0 || i === 3 ? 0.25 : -0.3, 0.3, 0)), 'board')),
      live(() => V(cx, y0 + 4.5, 0), () => { const s = M.cycleAt(legs, cur, run); return `${s.T.toFixed(0)} K · ${s.P.toFixed(0)} kPa`; }));
    ups.push(s => {
      const st = M.cycleAt(legs, s.c, run), h = st.v * hk, u = M.frac(s.c / run) * 4 - st.i;
      c0.set(h); putAt(B, sd, st.v, st.P, 0.1);
      sw.begin(); GAS.forEach(g => { M.gasAt(g, s.c / run * 4 * Math.sqrt(st.T / 600), g3); sw.put(cx - W / 2 + 0.15 + g3[0] * (W - 0.3), y0 + 0.15 + g3[1] * (h - 0.3), -D / 2 + 0.15 + g3[2] * (D - 0.3)); }); sw.end();
      const a = Math.sin(Math.PI * Math.min(Math.max(u, 0), 1));
      setArrow(qin, tmp.set(cx - W / 2 - 1.7, y0 + h / 2 + 0.2, 0), tmp2.set(1.4, 0, 0), st.i === 1 ? a : 0);
      setArrow(qout, tmp.set(cx + W / 2 + 0.2, y0 + h / 2, 0), tmp2.set(1.4, 0, 0), st.i === 3 ? a : 0);
    });
    return B;
  };
  const isenP = (a, k = M.AIR.k) => v => a.P * (a.v / v) ** k;

  // ---------- 7.1 the Otto cycle ----------
  {
    const S = M.OT_S;
    const B = pvEngine('ot', ST.otto, { S, legs: M.OT_LEGS, run: M.OT.run, Pmax: 5000, heatTop: "calor fornecido a volume constante (a centelha), rejeitado a volume constante",
      names: { loop: "O ciclo Otto", loopSub: "duas isentrópicas e duas etapas a volume constante", legs: ["Compressão isentrópica", "Calor fornecido a volume constante", "Expansão isentrópica", "Calor rejeitado a volume constante"] },
      bottom: isenP(S[0]), top: isenP(S[2]) });
    labels.push(mark(`<i>r</i> = ${M.OT.r}`, () => B.P(0.5, 4000), "vec blue"), mark(`η = ${f(100 * M.OT_ETA, 1)}%`, () => B.P(0.5, 3400), 'board'));
  }

  // ---------- 7.2 the Diesel cycle ----------
  {
    const S = M.DI_S;
    const B = pvEngine('di', ST.diesel, { S, legs: M.DI_LEGS, run: M.DI.run, Pmax: 6000, heatTop: "calor fornecido a pressão constante (o combustível queimando à medida que é injetado)",
      names: { loop: "O ciclo Diesel", loopSub: "calor fornecido a pressão constante", legs: ["Compressão isentrópica", "Calor fornecido a pressão constante", "Expansão isentrópica", "Calor rejeitado a volume constante"] },
      bottom: isenP(S[0]), top: v => v < S[2].v ? S[1].P : isenP(S[2])(v) });
    labels.push(mark(`<i>r</i> = ${M.DI.r}, <i>r</i><sub>c</sub> = ${M.DI.rc}`, () => B.P(0.5, 4800), "vec blue"), mark(`η = ${f(100 * M.DI_ETA, 1)}%`, () => B.P(0.5, 4100), 'board'));
  }

  // ---------- 7.3 the Brayton cycle: compressor, combustor, turbine on one shaft ----------
  {
    const X = ST.brayton, y = 0.6;
    const horiz = (r1, r2, L) => new THREE.CylinderGeometry(r2, r1, L, 40).rotateZ(-Math.PI / 2);   // r1 at −x, r2 at +x
    const cg = asm('compressor', root, { title: "O compressor", sub: `${M.BR.T1} K na entrada, ${f(M.BR_T2, 1)} K na saída, pressão ×${M.BR.rp}` });
    part(cg, horiz(1.2, 0.65, 2.4), { pal: 'paper', tone: 'mid', name: "Compressor", mat: shadeMat('paper', { opacity: 0.6 }), pos: [X - 6.6, y, 0] });
    const bg = asm('combustor', root, { title: "A câmara de combustão", sub: `calor fornecido a pressão constante, até ${M.BR.T3} K` });
    part(bg, horiz(0.65, 0.65, 2.0), { pal: 'red', tone: 'mid', name: "Câmara de combustão", mat: shadeMat('red', { opacity: 0.45 }), pos: [X - 4.4, y, 0] });
    const tg = asm('turbine', root, { title: "A turbina", sub: `${M.BR.T3} K na entrada, ${f(M.BR_T4, 1)} K na saída` });
    part(tg, horiz(0.65, 1.25, 2.4), { pal: 'paper', tone: 'mid', name: "Turbina", mat: shadeMat('paper', { opacity: 0.6 }), pos: [X - 2.2, y, 0] });
    const sg = asm('shaft', root, { title: "O corpo do bastão", sub: `a turbina aciona o compressor; ${f(100 * M.BR_BWR, 1)}% do seu trabalho volta para ele` });
    part(sg, cyl(0.1, 7.4, 16).rotateZ(Math.PI / 2), { pal: 'base', tone: 'mid', name: "Eixo", pos: [X - 3.4, y - 1.7, 0] });
    for (const x of [X - 6.6, X - 2.2]) part(sg, box(0.18, 1.0, 0.18, 0.02), { pal: 'base', tone: 'mid', name: "Eixo", pos: [x, y - 1.2, 0] });
    part(sg, box(1.2, 1.2, 1.2, 0.06), { pal: 'dark', tone: 'mid', name: "Gerador", pos: [X + 0.6, y - 1.7, 0] });
    const ag = asm('airflow', root, { title: `${M.BR.m} kg/s de ar`, sub: "entra frio, sai quente: um ciclo aberto, modelado como fechado" });
    const n1 = 12, n2 = 12;
    const s1 = stream(ag, [V(X - 8.6, y, 0), V(X - 5.4, y, 0)], n1, { pal: 'blue', name: "Ar, comprimido", r: 0.1 });
    const s2 = stream(ag, [V(X - 5.4, y, 0), V(X - 0.2, y, 0)], n2, { pal: 'red', name: "Gás quente", r: 0.1 });
    const bx = [X + 3.0, X + 4.2, X + 5.4], K = 0.005;
    const eb = asm('bwork', root, { title: "Trabalho por quilograma", sub: `turbina ${f(M.BR_WT, 1)}, compressor ${f(M.BR_WC, 1)}, líquido ${f(M.BR_W, 1)} kJ/kg` });
    const setB = energyBars(eb, bx, -0.6, { k: K, pals: ['red', 'blue', 'dark'], names: ["Trabalho da turbina", "Trabalho do compressor (retirado de volta)", "Trabalho líquido"] });
    labels.push(mark('1', () => V(X - 8.0, y + 0.6, 0), 'board'), mark('2', () => V(X - 5.4, y + 0.8, 0), 'board'), mark('3', () => V(X - 3.4, y + 0.8, 0), 'board'), mark('4', () => V(X - 0.6, y + 1.5, 0), 'board'),
      mark("<i>w</i><sub>T</sub>", () => V(bx[0], -1.0, 0.6), "vec red"), mark("<i>w</i><sub>C</sub>", () => V(bx[1], 0.0 - 0.6 + 0.4, 0.6), "vec blue"), mark("<i>w</i><sub>líq</sub>", () => V(bx[2], -1.0, 0.6), 'tick'),
      mark(`${f(M.BR_WT, 1)}`, () => V(bx[0], -0.6 + M.BR_WT * K + 0.35, 0.6), 'tick'), mark(`−${f(M.BR_WC, 1)}`, () => V(bx[1], -0.6 - M.BR_WC * K - 0.35, 0.6), 'tick'), mark(`${f(M.BR_W, 1)} kJ/kg`, () => V(bx[2] + 0.3, -0.6 + M.BR_W * K + 0.35, 0.6), 'tick'),
      mark(`η = ${f(100 * M.BR_ETA, 1)}%`, () => V(X - 4.4, y + 2.0, 0), 'board'));
    ups.push(s => {
      const p = s.c / M.BR.run;
      s1.set(i => [(i / n1 + 2 * p) % 1, 1]); s2.set(i => [(i / n2 + 2.5 * p) % 1, 1.25]);
      const g = M.smooth(0.05, 0.5, M.frac(p / 2)) * (1 - M.smooth(0.9, 0.99, M.frac(p / 2)));
      setB([M.BR_WT * g, -M.BR_WC * g, M.BR_W * g]);
    });
  }

  // ---------- 7.4 the Rankine cycle: the plant as a loop, and the cycle on water's T–s diagram ----------
  {
    const X = ST.rankine, L = X - 10.0, Rr = X - 5.6, T = 2.2, Bt = -2.2;
    const pg = asm('plant', root, { title: "Uma usina termelétrica a vapor", sub: "caldeira, turbina, condensador, bomba: a água dá voltas" });
    const loop = [V(L, Bt, 0), V(L, T, 0), V(Rr, T, 0), V(Rr, Bt, 0), V(L, Bt, 0)];
    for (let i = 0; i < 4; i++) polyTube(pg, [loop[i], loop[i + 1]], { r: 0.06, pal: 'base', tone: 'lo', name: "Tubo" });
    const flow = stream(pg, loop, 26, { pal: 'blue', name: "Água e vapor", r: 0.1 });
    const bo = asm('boiler', root, { title: "A caldeira", sub: `calor fornecido a ${M.RK.PH / 1000} MPa: ${f(M.RK_QIN, 1)} kJ/kg` });
    part(bo, box(1.4, 2.8, 1.4, 0.06), { pal: 'red', tone: 'mid', name: "Caldeira", mat: shadeMat('red', { opacity: 0.5 }), pos: [L, 0.2, 0] });
    const tu = asm('rturbine', root, { title: "A turbina", sub: `expande o vapor até ${M.RK.PL} kPa: ${f(M.RK_WT, 1)} kJ/kg na saída` });
    part(tu, new THREE.CylinderGeometry(0.5, 1.1, 2.2, 40), { pal: 'paper', tone: 'mid', name: "Turbina", mat: shadeMat('paper', { opacity: 0.6 }), pos: [Rr, 0.9, 0] });
    const co = asm('condenser', root, { title: "O condensador", sub: `calor rejeitado a ${f(M.RK_T1, 1)} °C: ${f(M.RK_QOUT, 1)} kJ/kg` });
    part(co, box(1.6, 1.5, 1.4, 0.06), { pal: 'blue', tone: 'mid', name: "Condensador", mat: shadeMat('blue', { opacity: 0.5 }), pos: [Rr, -1.4, 0] });
    const pu = asm('pump', root, { title: "A bomba", sub: `líquido até ${M.RK.PH / 1000} MPa: apenas ${f(M.RK_WP, 2)} kJ/kg` });
    part(pu, cyl(0.45, 0.8, 30).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Bomba", pos: [(L + Rr) / 2, Bt, 0] });
    const ar = asm('rflows', root, { title: "Energia que entra e que sai", sub: "calor fornecido, trabalho produzido, calor rejeitado, um pouco de trabalho fornecido" });
    setArrow(arrow(ar, 'red', { r: 0.06, head: 0.26, headR: 0.14, name: "Calor entrando" }), V(L - 2.2, 0.2, 0), V(1.3, 0, 0));
    setArrow(arrow(ar, 'blue', { r: 0.06, head: 0.26, headR: 0.14, name: "Trabalho de saída" }), V(Rr + 1.2, 0.9, 0), V(1.3, 0, 0));
    setArrow(arrow(ar, 'red', { r: 0.06, head: 0.26, headR: 0.14, name: "Calor rejeitado" }), V(Rr + 0.9, -1.4, 0), V(1.3, 0, 0));
    setArrow(arrow(ar, 'blue', { r: 0.04, head: 0.2, headR: 0.1, name: "Trabalho da bomba" }), V((L + Rr) / 2, Bt - 1.4, 0), V(0, 0.85, 0));
    // the T–s diagram (T in kelvins)
    const B = graphBoard(root, { at: [X - 2.4, -2.6, 0], x: [0, 9], y: [0, 700], unit: [0.75, 0.0063], grid: [1, 50], ticks: [2, 100] });
    const dg = asm('rdome', root, { title: "Diagrama T–s da água", sub: "a campânula de saturação" });
    tsDome(B, dg, SAT_S, CRIT, { dot, putAt, yOf: t => t + M.K0 });
    const K = t => t + M.K0, TL = M.RK_T1, TB = M.RK_TB;
    const heatLiq = SAT_S.filter(r => r[0] > TL && r[0] < TB).map(r => [r[1], r[0]]);
    const path = [[M.RK_S1, TL], [M.RK_S1, TL + 0.1], ...heatLiq, [M.RK_SB[0], TB], [M.RK_SB[1], TB], ...M.RK_SUPER.slice(1).map(([t, s]) => [s, t]), [M.RK_S3, TL], [M.RK_S1, TL]];
    const pts = path.map(([s, t]) => B.P(s, K(t), 0.04));
    const cyg = asm('rcycle', root, { title: "O ciclo Rankine ideal", sub: "bomba, caldeira, turbina isentrópica, condensador" });
    const iTop = path.length - 3;
    polyTube(cyg, pts.slice(1, iTop + 1), { r: 0.035, pal: 'red', name: "Calor fornecido: caldeira" });
    polyTube(cyg, [pts[iTop], pts[iTop + 1]], { r: 0.035, pal: 'dark', name: "Expansão isentrópica: turbina" });
    polyTube(cyg, [pts[iTop + 1], pts[iTop + 2]], { r: 0.035, pal: 'blue', name: "Calor rejeitado: condensador" });
    [[M.RK_S1, TL, '1', [-0.3, -0.3]], [M.RK_SB[0], TB, '', [0, 0]], [M.RK_S3, M.RK.T3, '3', [0.3, 0.3]], [M.RK_S3, TL, '4', [0.3, -0.3]]].forEach(([s, t, nm, o]) => { if (nm) labels.push(mark(nm, () => B.P(s, K(t)).add(V(o[0], o[1], 0)), 'board')); });
    // the state now: along the path by arc length
    const seg = pts.slice(1).map((p, i) => p.distanceTo(pts[i])), Ltot = seg.reduce((a, b) => a + b, 0);
    const ng = asm('rnow', root, { title: "A água agora", sub: "uma volta pela usina" });
    const sd = dot(ng, { r: 0.12, pal: 'red', name: "Estado atual" });
    labels.push(...B.tickLabels({ xName: "<i>s</i> (kJ/kg·K)", yName: "<i>T</i> (K)", skipY: [700] }),
      mark(`${M.RK.T3} °C, ${M.RK.PH / 1000} MPa`, () => B.P(M.RK_S3, K(M.RK.T3)).add(V(1.7, 0.45, 0)), 'tick'), mark(`<i>x</i><sub>4</sub> = ${f(M.RK_X4, 4)}`, () => B.P(M.RK_S3, K(TL)).add(V(0.9, 0.3, 0)), 'tick'),
      mark(`η = ${f(100 * M.RK_ETA, 1)}%`, () => B.P(4.4, 120), 'board'));
    ups.push(s => {
      const u = M.rkU(s.c);
      flow.set(i => [(i / 26 + 2 * u) % 1, 1]);
      let d = u * Ltot, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; }
      sd.position.copy(pts[i]).lerp(pts[i + 1], Math.min(d / seg[i], 1)); sd.position.z = 0.1;
    });
  }

  // ---------- 7.5 the vapor-compression refrigeration cycle ----------
  {
    const X = ST.vcr, L = X - 9.0, Rr = X - 3.6, T = 2.2, Bt = -2.2;
    const lp = asm('vloop', root, { title: "R-134a em circulação", sub: `${M.VC.m} kg/s, entre ${M.VC.PL / 1000} e ${M.VC.PH / 1000} MPa` });
    const loop = [V(Rr, Bt, 0), V(Rr, T, 0), V(L, T, 0), V(L, Bt, 0), V(Rr, Bt, 0)];
    for (let i = 0; i < 4; i++) polyTube(lp, [loop[i], loop[i + 1]], { r: 0.06, pal: 'base', tone: 'lo', name: "Tubo" });
    const flow = stream(lp, loop, 24, { pal: 'blue', name: "Refrigerante", r: 0.1 });
    const cg = asm('vcomp', root, { title: "O compressor", sub: `vapor de ${f(M.VC_T1, 1)} °C a ${f(M.VC_T2, 1)} °C, isentrópico` });
    part(cg, cyl(0.7, 1.6, 36), { pal: 'dark', tone: 'mid', name: "Compressor", pos: [Rr, 0, 0] });
    const kg = asm('vcond', root, { title: "O condensador", sub: `calor rejeitado para o ambiente, condensando a ${f(M.VC_T3, 1)} °C` });
    part(kg, box(3.2, 0.9, 1.3, 0.06), { pal: 'red', tone: 'mid', name: "Condensador", mat: shadeMat('red', { opacity: 0.5 }), pos: [(L + Rr) / 2, T, 0] });
    const vg = asm('valve', root, { title: "A válvula de expansão", sub: `estrangulamento: h permanece ${f(M.VC_H3, 2)} kJ/kg, a pressão cai` });
    part(vg, box(0.8, 0.8, 0.8, 0.06), { pal: 'base', tone: 'mid', name: "Válvula de expansão", pos: [L, 0, 0] });
    const eg = asm('vevap', root, { title: "O evaporador", sub: `dentro da geladeira, fervendo a ${f(M.VC_T1, 1)} °C` });
    part(eg, box(3.2, 0.9, 1.3, 0.06), { pal: 'blue', tone: 'mid', name: "Evaporador", mat: shadeMat('blue', { opacity: 0.5 }), pos: [(L + Rr) / 2, Bt, 0] });
    setArrow(arrow(kg, 'red', { r: 0.06, head: 0.26, headR: 0.14, name: "Calor saindo" }), V((L + Rr) / 2, T + 0.6, 0), V(0, 1.2, 0));
    setArrow(arrow(eg, 'red', { r: 0.06, head: 0.26, headR: 0.14, name: "Calor entrando" }), V((L + Rr) / 2, Bt - 1.8, 0), V(0, 1.2, 0));
    setArrow(arrow(cg, 'blue', { r: 0.06, head: 0.26, headR: 0.14, name: "Trabalho fornecido" }), V(Rr + 2.0, 0, 0), V(-1.2, 0, 0));
    const bx = [X + 0.6, X + 1.8, X + 3.0], Kb = 0.35;
    const eb = asm('vbars', root, { title: "As taxas de energia", sub: `Q̇_L + Ẇ = Q̇_H: ${f(M.VC_QL, 2)} + ${f(M.VC_W, 2)} = ${f(M.VC_QH, 2)} kW` });
    const setB = energyBars(eb, bx, -2.2, { k: Kb, pals: ['red', 'blue', 'red'], names: ["Calor retirado, Q_L", "Potência do compressor, W", "Calor rejeitado, Q_H"] });
    labels.push(mark('1', () => V(Rr + 0.35, Bt + 0.4, 0), 'board'), mark('2', () => V(Rr + 0.35, T - 0.4, 0), 'board'), mark('3', () => V(L - 0.35, T - 0.4, 0), 'board'), mark('4', () => V(L - 0.35, Bt + 0.4, 0), 'board'),
      mark("<i>Q̇</i><sub>L</sub>", () => V(bx[0], -2.6, 0.6), "vec red"), mark("<i>Ẇ</i>", () => V(bx[1], -2.6, 0.6), "vec blue"), mark("<i>Q̇</i><sub>H</sub>", () => V(bx[2], -2.6, 0.6), "vec red"),
      mark(`${f(M.VC_QL, 2)}`, () => V(bx[0], -2.2 + M.VC_QL * Kb + 0.35, 0.6), 'tick'), mark(`${f(M.VC_W, 2)}`, () => V(bx[1], -2.2 + M.VC_W * Kb + 0.35, 0.6), 'tick'), mark(`${f(M.VC_QH, 2)} kW`, () => V(bx[2] + 0.3, -2.2 + M.VC_QH * Kb + 0.35, 0.6), 'tick'),
      mark(`COP<sub>R</sub> = ${f(M.VC_COP, 2)}`, () => V((L + Rr) / 2, 0, 0), 'board'));
    ups.push(s => {
      const p = s.c / M.VC.run;
      flow.set(i => [(i / 24 + 2 * p) % 1, 1]);
      const g = M.smooth(0.05, 0.5, M.frac(p / 2)) * (1 - M.smooth(0.9, 0.99, M.frac(p / 2)));
      setB([M.VC_QL * g, M.VC_W * g, M.VC_QH * g]);
    });
  }

  return { labels, update: s => { for (const fn of ups) fn(s); } };
}
