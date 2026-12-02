// The figure: one scene per idea, spread along +x. Colour code: red is heat (Q, arrows across a boundary, heaters);
// blue is work (W, a moving piston, a turning shaft, electrical work in) and the work's area on a P–V diagram; grey is
// the change in the system's own energy (ΔU, ΔE). Ink is boundaries and fixed lines.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region } from '../kit.js';
import { part, box, cyl, xAxis, arrow, setArrow, shadeMat, swarm, atomGeo, glassMat, cylinder, energyBars, mark, live, V } from '../thermo.js';
import * as M from './model.js';

export const ST = { piston: 0, forms: 32, tank: 58, bw: 84, cv: 110 };
const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V(), g3 = [0, 0, 0];
  let cur = 0;
  ups.push(s => { cur = s.c; });
  const gasIn = (sw, gas, laps, [x0, y0, z0], [w, h, d]) => { sw.begin(); gas.forEach(g => { M.gasAt(g, laps, g3); sw.put(x0 + 0.15 + g3[0] * (w - 0.3), y0 + 0.15 + g3[1] * Math.max(h - 0.3, 0.01), z0 + 0.15 + g3[2] * (d - 0.3)); }); sw.end(); };
  const heatArrows = (g, n = 3) => Array.from({ length: n }, () => arrow(g, 'red', { r: 0.045, head: 0.22, headR: 0.12, name: "Calor" }));
  const setHeat = (as, cx, y0, on, k, dx = 0.8) => as.forEach((a, i) => { const x = cx + (i - (as.length - 1) / 2) * dx; if (on) setArrow(a, tmp.set(x, y0 - 1.3, 0.4), tmp2.set(0, k, 0)); else setArrow(a, tmp.set(x, y0 - 0.25, 0.4), tmp2.set(0, -k, 0)); });

  // ---------- 3.0 / 3.4 air heated at constant pressure: cylinder, energy bars and P–V diagram ----------
  {
    const X = ST.piston, cx = X - 7.6, y0 = -2.6, W = 2.6, D = 1.9, hk = 9.0;   // hk: world height per m³
    const cg = asm('air', root, { title: `${M.PIST.m.toFixed(3)} kg de ar`, sub: "um sistema fechado: aquecido a pressão constante" });
    const pg = asm('piston', root, { title: "Êmbolo e peso", sub: `o ar permanece a ${M.PIST.P} kPa` });
    const c0 = cylinder(cg, pg, { x: cx, y0, W, D, HC: 4.4 });
    const sw = swarm(cg, atomGeo, M.PIST_GAS.length, { name: "Moléculas de ar", o: [cx, y0 + 1.5, 0], r: 2.5 });
    const qg = asm('heat', root, { title: "Calor Q", sub: "para dentro do ar enquanto ele esquenta" }), qa = heatArrows(qg);
    const wa = arrow(pg, 'blue', { r: 0.05, head: 0.24, headR: 0.13, name: "Trabalho de fronteira" });
    const bg = asm('bars', root, { title: "Q − W = ΔU", sub: "calor que entra, trabalho que sai, variação da energia interna" });
    const bx = [X - 4.0, X - 2.9, X - 1.8], BY = -2.6, BK = 0.03;
    const setB = energyBars(bg, bx, BY, { k: BK, pals: ['red', 'blue', 'dark'], names: ["Q, calor fornecido ao ar", "W, trabalho de fronteira realizado pelo ar", "ΔU, variação da energia interna"] });
    const B = graphBoard(root, { at: [X + 0.4, -2.6, 0], x: [0, 0.4], y: [0, 300], unit: [16, 0.0145], grid: [0.025, 25], ticks: [0.1, 100] });
    const vg = asm('pv', root, { title: "O caminho em um diagrama P–V", sub: "uma reta plana a 200 kPa" });
    setRod(rod(vg, { r: 0.028, pal: 'ink', tone: 'mid', name: "Caminho 1 → 2" }), B.P(M.V1, M.PIST.P, 0.03), B.P(M.V2, M.PIST.P, 0.03));
    const sd = dot(vg, { r: 0.12, pal: 'red', name: "O estado agora" });
    const ag = asm('area', root, { title: "Área sob o caminho", sub: "o trabalho de fronteira, ∫P dV" });
    const ar = region(B, ag, { pal: 'blue', opacity: 0.3, name: "Trabalho de fronteira" });
    labels.push(...B.tickLabels({ xName: "<i>V</i> (m³)", yName: "<i>P</i> (kPa)", skipY: [300] }),
      mark('1', () => B.P(M.V1, M.PIST.P).add(V(-0.2, 0.35, 0)), 'board'), mark('2', () => B.P(M.V2, M.PIST.P).add(V(0.2, 0.35, 0)), 'board'),
      ...["<i>Q</i>", "<i>W</i>", "Δ<i>U</i>"].map((h, i) => mark(h, () => V(bx[i], BY - 0.4, 0.5), 'vec ' + ['red', 'blue', 'grey'][i])),
      ...[M.pistQ, M.pistW, M.pistDU].map((fn, i) => live(() => V(bx[i], BY + fn(M.pistT(cur)) * BK + 0.3, 0.5), () => `${f(fn(M.pistT(cur)), 1)} kJ`, 'tick')),
      live(() => V(cx, y0 + 5.0, 0), () => `${M.pistT(cur).toFixed(0)} K`, 'mark'));
    ups.push(s => {
      const T = M.pistT(s.c), Vm = M.pistV(T), h = Vm * hk, on = M.heating(s.c), k = Math.min(Math.abs(Math.sin(2 * Math.PI * s.c / M.PIST.run)) * 2, 1);
      c0.set(h); gasIn(sw, M.PIST_GAS, M.pistLaps(s.c), [cx - W / 2, y0, -D / 2], [W, h, D]);
      setHeat(qa, cx, y0, on, 1.0 * k);
      setArrow(wa, tmp.set(cx + W / 2 + 0.45, y0 + h + 0.2, 0), tmp2.set(0, (on ? 1 : -1) * 1.1 * k, 0));
      setB([M.pistQ(T), M.pistW(T), M.pistDU(T)]);
      putAt(B, sd, Vm, M.PIST.P, 0.1); ar.set(() => 0, () => M.PIST.P, M.V1, Vm);
    });
  }

  // ---------- 3.1 forms of energy: a kilogram of water, moving, raised, and warmed ----------
  {
    const X = ST.forms, y0 = -2.4;
    const kg = asm('kilo', root, { title: "1 kg de água", sub: `movendo-se a ${M.FORM.V} m/s` });
    const cube = part(kg, box(1.0, 1.0, 1.0, 0.05), { tone: 'mid', name: "1 kg de água", mat: shadeMat('blue', { opacity: 0.55 }) }); cube.userData.home = null;
    part(kg, box(8.6, 0.08, 1.4, 0.02), { pal: 'base', tone: 'lo', name: "Trilho", pos: [X - 4.3, y0 - 0.04, 0] });
    const va = arrow(kg, 'blue', { r: 0.045, head: 0.22, headR: 0.12, name: "Velocidade" });
    const bg = asm('forms', root, { title: "Três quantidades de energia", sub: "cinética, potencial, interna: o mesmo quilograma" });
    const bx = [X + 1.6, X + 2.9, X + 4.2], K = 0.07;
    energyBars(bg, bx, y0, { k: K, pals: ['blue', 'dark', 'red'], names: [`Energia cinética a ${M.FORM.V} m/s`, `Energia potencial ${M.FORM.z} m acima`, `Energia interna para aquecê-la ${M.FORM.dT} K`] })([M.KE, M.PE, M.DU_W]);
    labels.push(...[[`EC<br>${f(M.KE, 2)} kJ`, M.KE], [`EP<br>${f(M.PE, 2)} kJ`, M.PE], [`Δ<i>U</i><br>${f(M.DU_W, 1)} kJ`, M.DU_W]].map(([h, v], i) => mark(h, () => V(bx[i], y0 + v * K + 0.55, 0.5), 'tick')),
      mark(`${M.FORM.V} m/s`, () => V(cube.position.x, y0 + 1.75, 0), "vec blue"));
    ups.push(s => {
      const u = M.formU(s.c), x = X - 7.8 + 6.4 * u;   // across the track once a run, fading at the ends
      cube.position.set(x, y0 + 0.5, 0); cube.visible = u > 0.02 && u < 0.98;
      setArrow(va, tmp.set(x + 0.55, y0 + 1.3, 0), tmp2.set(1.2, 0, 0)); va.visible = va.visible && cube.visible;
    });
  }

  // ---------- 3.2 heat and work crossing a boundary: a tank with a heater, a paddle wheel, and heat leaking out ----------
  {
    const X = ST.tank, tx = X - 3.2, y0 = -2.4, W = 4.0, H = 3.2, D = 2.2;
    const tg = asm('tank', root, { title: "Um tanque rígido de ar", sub: "sem trabalho de fronteira: suas paredes não se movem" });
    part(tg, box(W, H, D, 0.05), { tone: 'lo', name: "Tanque", mat: glassMat(0.16), pos: [tx, y0 + H / 2, 0] });
    const sw = swarm(tg, atomGeo, M.TANK_GAS.length, { name: "Ar", o: [tx, y0 + H / 2, 0], r: 3 });
    const pw = asm('paddle', root, { title: "Uma roda de pás", sub: `trabalho de eixo que entra: ${M.TANK.paddle * 1000} W` });
    part(pw, cyl(0.06, H + 1.4, 12), { pal: 'dark', tone: 'mid', name: "Eixo", pos: [tx + 0.8, y0 + H / 2 + 0.7, 0] });
    const wheel = new THREE.Group(); wheel.position.set(tx + 0.8, y0 + 1.0, 0); pw.add(wheel);
    for (let i = 0; i < 4; i++) { const b = part(wheel, box(1.0, 0.7, 0.06, 0.02), { pal: 'base', tone: 'mid', name: "Pá" }); b.position.set(0.5 * Math.cos(i * Math.PI / 2), 0, 0.5 * Math.sin(i * Math.PI / 2)); b.rotation.y = -i * Math.PI / 2; b.userData.home = null; }
    const hg = asm('heater', root, { title: "Um aquecedor elétrico", sub: `trabalho elétrico que entra: ${M.TANK.heater} kW` });
    for (let i = 0; i < 4; i++) part(hg, xAxis(cyl(0.06, 1.3, 12)), { pal: 'red', tone: 'mid', name: "Elemento de aquecimento", pos: [tx - 1.0, y0 + 0.6 + i * 0.32, 0] });
    part(hg, xAxis(cyl(0.03, 2.4, 8)), { pal: 'ink', tone: 'mid', name: "Arame", pos: [tx - W / 2 - 0.6, y0 + 1.4, 0] });
    const wg = asm('works', root, { title: "Trabalho fornecido", sub: "elétrico e de eixo: ambos são trabalho, não calor" });
    const we = arrow(wg, 'blue', { r: 0.05, head: 0.24, headR: 0.13, name: "Trabalho elétrico que entra" }), ws = arrow(wg, 'blue', { r: 0.04, head: 0.2, headR: 0.1, name: "Trabalho de eixo que entra" });
    setArrow(we, V(tx - W / 2 - 2.0, y0 + 1.9, 0), V(1.4, 0, 0)); setArrow(ws, V(tx + 1.2, y0 + H + 1.4, 0), V(0, -1.0, 0));
    const qg = asm('loss', root, { title: "Calor saindo", sub: `${M.TANK.Qout} kJ perdidos pelas paredes` });
    const qo = [0, 1, 2].map(() => arrow(qg, 'red', { r: 0.04, head: 0.2, headR: 0.1, name: "Calor perdido" }));
    const bg = asm('ledger', root, { title: "O balanço de dez minutos", sub: "energia que entra − energia que sai = ΔU" });
    const bx = [X + 1.4, X + 2.5, X + 3.6, X + 4.7], K = 0.0042;
    energyBars(bg, bx, y0, { k: K, pals: ['blue', 'blue', 'red', 'dark'], names: ["Trabalho elétrico que entra", "Trabalho de eixo que entra", "Calor que sai (negativo)", 'ΔU'] })([M.W_ELEC, M.W_SHAFT, -M.TANK.Qout, M.DU_TANK]);
    labels.push(...[[`<i>W</i><sub>e,ent</sub><br>${M.W_ELEC}`, M.W_ELEC], [`<i>W</i><sub>sh,ent</sub><br>${M.W_SHAFT}`, M.W_SHAFT], [`<i>Q</i><sub>sai</sub><br>${M.TANK.Qout}`, 0], [`Δ<i>U</i><br>${M.DU_TANK}`, M.DU_TANK]].map(([h, v], i) => mark(h, () => V(bx[i], y0 + v * K + 0.5, 0.5), 'tick')),
      mark("kJ em 10 min", () => V(X + 3.0, y0 - 1.05, 0.5)),
      mark("<i>W</i><sub>e</sub>", () => V(tx - W / 2 - 1.3, y0 + 2.3, 0), "vec blue"), mark("<i>W</i><sub>sh</sub>", () => V(tx + 1.6, y0 + H + 1.0, 0), "vec blue"), mark("<i>Q</i><sub>sai</sub>", () => V(tx, y0 + H + 1.1, 0), "vec red"));
    ups.push(s => {
      wheel.rotation.y = M.tankSpin(s.c);
      gasIn(sw, M.TANK_GAS, s.c / M.TANK.run * 3, [tx - W / 2, y0, -D / 2], [W, H, D]);
      const k = 0.6 + 0.3 * Math.sin(2 * Math.PI * s.c / M.TANK.run) ** 2;   // pulses, closing on the run
      setArrow(qo[0], tmp.set(tx - 0.6, y0 + H + 0.1, 0), tmp2.set(0, k, 0)); setArrow(qo[1], tmp.set(tx + W / 2 + 0.1, y0 + 2.2, 0), tmp2.set(k, 0, 0)); setArrow(qo[2], tmp.set(tx - 0.6, y0 - 0.1, 0.6), tmp2.set(0, -k, 0));
    });
  }

  // ---------- 3.3 boundary work: three paths, the area under each ----------
  {
    const X = ST.bw;
    const B = graphBoard(root, { at: [X - 4.0, -2.7, 0], x: [0, 0.35], y: [0, 450], unit: [20, 0.0105], grid: [0.025, 25], ticks: [0.1, 100] });
    const pg = asm('paths', root, { title: "Três expansões", sub: "os mesmos volumes inicial e final, caminhos diferentes" });
    for (const p of M.POLY) { curve(B, pg, p.P, M.BW.V1, M.BW.V2, { r: 0.022, pal: 'dark', tone: 'lo', name: p.name }); putAt(B, dot(pg, { r: 0.07, pal: 'ink', name: `Fim: ${p.name}` }), M.BW.V2, p.P2, 0.05); labels.push(mark(`<i>n</i> = ${p.n}`, () => B.P(M.BW.V2, p.P2).add(V(0.55, 0.05, 0)))); }
    putAt(B, dot(pg, { r: 0.09, pal: 'ink', name: "Estado 1" }), M.BW.V1, M.BW.P1, 0.05);
    const ng = asm('bwNow', root, { title: "O caminho percorrido", sub: "sua área: o trabalho de fronteira realizado pelo gás" });
    const lc = liveCurve(B, ng, { pal: 'red', r: 0.045, n: 100, name: "Caminho até agora" }), sd = dot(ng, { r: 0.12, pal: 'red', name: "Estado atual" });
    const ar = region(B, ng, { pal: 'blue', opacity: 0.3, name: "W_b = ∫P dV" });
    labels.push(...B.tickLabels({ xName: "<i>V</i> (m³)", yName: "<i>P</i> (kPa)", skipY: [450] }), mark('1', () => B.P(M.BW.V1, M.BW.P1).add(V(-0.3, 0.3, 0)), 'board'),
      live(() => B.P(0.22, 420), () => { const p = M.POLY[M.bwStage(cur)]; return `${p.name}: <i>W</i><sub>b</sub> = ${M.bwWork(p, M.bwU(cur)).toFixed(1)} kJ`; }));
    ups.push(s => {
      const p = M.POLY[M.bwStage(s.c)], u = Math.max(M.bwU(s.c), 0.003), Vn = M.BW.V1 + (M.BW.V2 - M.BW.V1) * u;
      lc.set(p.P, M.BW.V1, Vn); ar.set(() => 0, p.P, M.BW.V1, Vn); putAt(B, sd, Vn, p.P(Vn), 0.1);
    });
  }

  // ---------- 3.5 specific heats: the same warming at constant volume and at constant pressure ----------
  {
    const X = ST.cv, y0 = -2.4, W = 2.4, D = 1.8, hk = 9.0;
    const vx = X - 6.0, px = X - 2.4;
    const rg = asm('rigid', root, { title: "A volume constante", sub: "todo o calor vai para U: Q = m c_v ΔT" });
    part(rg, box(W, M.V1 * hk + 0.06, D, 0.03), { tone: 'lo', name: "Tanque rígido", mat: glassMat(0.16), pos: [vx, y0 + M.V1 * hk / 2, 0] });
    const sv = swarm(rg, atomGeo, M.CV_GAS.length, { name: "Ar", o: [vx, y0 + 1, 0], r: 2 });
    const cg = asm('free', root, { title: "A pressão constante", sub: "U aumenta tanto quanto, e o ar também realiza trabalho: Q = m c_p ΔT" });
    const pp = asm('piston2', root, { title: "Êmbolo e peso", sub: `${M.PIST.P} kPa` });
    const c1 = cylinder(cg, pp, { x: px, y0, W, D, HC: 4.0 });
    const sp = swarm(cg, atomGeo, M.CP_GAS.length, { name: "Ar", o: [px, y0 + 1.5, 0], r: 2.5 });
    const qg = asm('heat2', root, { title: "Calor entrando", sub: "cada um aquecido de 300 K a 500 K" });
    const qv = heatArrows(qg, 2), qp = heatArrows(qg, 2);
    const bg = asm('qbars', root, { title: "O calor de que cada um precisa", sub: "c_p > c_v: a diferença é o trabalho, m R ΔT" });
    const bx = [X + 1.0, X + 2.2], K = 0.03, setB = energyBars(bg, bx, y0, { k: K, pals: ['red', 'red'], names: ["Q a volume constante", "Q a pressão constante"] });
    labels.push(mark("<i>V</i> fixo", () => V(vx, y0 - 1.8, 1)), mark("<i>P</i> fixa", () => V(px, y0 - 1.8, 1)),
      mark("<i>Q</i><sub>v</sub>", () => V(bx[0], y0 - 0.4, 0.5), "vec red"), mark("<i>Q</i><sub>p</sub>", () => V(bx[1], y0 - 0.4, 0.5), "vec red"),
      live(() => V(bx[0], y0 + (M.pistT(cur) - 300) / 200 * M.QV * K + 0.3, 0.5), () => `${(M.PIST.m * M.AIR.cv * (M.pistT(cur) - 300)).toFixed(1)} kJ`, 'tick'),
      live(() => V(bx[1], y0 + (M.pistT(cur) - 300) / 200 * M.QP * K + 0.3, 0.5), () => `${(M.PIST.m * M.AIR.cp * (M.pistT(cur) - 300)).toFixed(1)} kJ`, 'tick'),
      live(() => V((vx + px) / 2, y0 + 4.6, 0), () => `ambos a ${M.pistT(cur).toFixed(0)} K`));
    ups.push(s => {
      const T = M.pistT(s.c), h = M.pistV(T) * hk, on = M.heating(s.c), k = Math.min(Math.abs(Math.sin(2 * Math.PI * s.c / M.PIST.run)) * 2, 1), laps = M.pistLaps(s.c);
      c1.set(h);
      gasIn(sv, M.CV_GAS, laps, [vx - W / 2, y0, -D / 2], [W, M.V1 * hk, D]); gasIn(sp, M.CP_GAS, laps, [px - W / 2, y0, -D / 2], [W, h, D]);
      setHeat(qv, vx, y0, on, 0.9 * k); setHeat(qp, px, y0, on, 0.9 * k);
      const u = (T - 300) / 200; setB([u * M.QV, u * M.QP]);
    });
  }

  return { labels, update: s => { for (const fn of ups) fn(s); } };
}
