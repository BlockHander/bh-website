// The figure: one scene per idea, spread along +x. Engines and refrigerators are drawn as energy-flow diagrams: a hot
// reservoir (a red block) above, a cold one (a blue block) below, the device between, and streams of beads whose
// counts stand for the amounts of energy. Colour code: red is heat (Q_H, Q_L, the hot reservoir); blue is work (W)
// and the cold reservoir; dark is a device the second law forbids.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, region } from '../kit.js';
import { part, box, cyl, zAxis, arrow, setArrow, shadeMat, swarm, atomGeo, glassMat, cylinder, energyBars, reservoir, stream, polyTube, mark, live, ends, V } from '../thermo.js';
import * as M from './model.js';

export const ST = { engine: 0, fridge: 32, irrev: 62, carnot: 88, limits: 118 };
const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V(), g3 = [0, 0, 0];
  let cur = 0;
  ups.push(s => { cur = s.c; });
  // a device: a paper disc that turns (an engine, a compressor)
  const device = (g, x, y, name) => { const d = new THREE.Group(); d.position.set(x, y, 0); g.add(d); part(d, zAxis(cyl(0.9, 0.5, 40)), { pal: 'paper', tone: 'mid', name }); for (let i = 0; i < 3; i++) part(d, box(1.5, 0.12, 0.56, 0.02), { pal: 'base', tone: 'mid', name, rot: [0, 0, i * Math.PI / 3] }); d.children.forEach(m => { m.userData.home = null; }); return d; };
  // beads along a path, n of them, a whole number of passes per run
  const flowOn = (st, n, run, laps = 2) => c => st.set(i => [(i / n + laps * c / run) % 1, 1]);

  // ---------- 5.0 / 5.1 a heat engine between two reservoirs, and one the second law forbids ----------
  {
    const X = ST.engine, ex = X - 3.0;
    const hg = asm('hot', root, { title: "高溫熱庫", sub: "溫度為 T_H 的爐子:供熱而不冷卻" });
    reservoir(hg, [ex, 3.4, 0], 'red', "熱庫");
    const cg = asm('cold', root, { title: "低溫熱庫", sub: "溫度為 T_L 的河流或空氣:吸熱而不升溫" });
    reservoir(cg, [ex, -3.4, 0], 'blue', "冷庫");
    const eg = asm('engine', root, { title: "熱機", sub: "循環運轉:輸入熱、輸出功,其餘排出" });
    const dev = device(eg, ex, 0, "熱機");
    const fg = asm('flows', root, { title: "能量的流動", sub: `輸入 ${M.ENG.QH} MW,功 ${M.ENG.W} MW,排出 ${M.ENG_QL} MW` });
    const nW = Math.round(M.ENG_N * M.ENG_ETA), nL = M.ENG_N - nW;
    const sH = stream(fg, [V(ex, 2.7, 0.4), V(ex, 0.9, 0.4)], M.ENG_N, { pal: 'red', name: "Q_H,輸入的熱", r: 0.11 });
    const sW = stream(fg, [V(ex + 0.9, 0, 0.4), V(ex + 4.2, 0, 0.4)], nW, { pal: 'blue', name: "W,輸出的功", r: 0.11 });
    const sL = stream(fg, [V(ex, -0.9, 0.4), V(ex, -2.7, 0.4)], nL, { pal: 'red', name: "Q_L,排出的熱", r: 0.11 });
    const run = M.ENG.run, fH = flowOn(sH, M.ENG_N, run, 1), fW = flowOn(sW, nW, run, 1), fL = flowOn(sL, nL, run, 1);
    // the engine the Kelvin–Planck statement forbids: heat in, all of it out as work
    const ix = X + 5.2, ig = asm('kp', root, { title: "不可能:完美的熱機", sub: "克耳文–普朗克:沒有任何循環能把它的熱全部轉變成功" });
    part(ig, box(3.0, 1.0, 1.6, 0.08), { pal: 'dark', tone: 'lo', name: "熱庫", mat: shadeMat('dark', { opacity: 0.35 }), pos: [ix, 3.4, 0] });
    part(ig, zAxis(cyl(0.8, 0.45, 40)), { pal: 'dark', tone: 'lo', name: "不可能的熱機", mat: shadeMat('dark', { opacity: 0.35 }), pos: [ix, 0, 0] });
    setArrow(arrow(ig, 'dark', { r: 0.07, head: 0.3, headR: 0.16, name: "Q_H" }), V(ix, 2.8, 0), V(0, -1.8, 0));
    setArrow(arrow(ig, 'dark', { r: 0.07, head: 0.3, headR: 0.16, name: "W = Q_H" }), V(ix + 0.85, 0, 0), V(1.8, 0, 0));
    labels.push(mark(`<i>T</i><sub>H</sub>`, () => V(ex - 2.5, 3.4, 0), "vec red"), mark(`<i>T</i><sub>L</sub>`, () => V(ex - 2.5, -3.4, 0), "vec blue"),
      mark(`<i>Q</i><sub>H</sub> = ${M.ENG.QH} MW`, () => V(ex - 1.3, 1.8, 0), "vec red"), mark(`<i>W</i> = ${M.ENG.W} MW`, () => V(ex + 2.6, 0.55, 0), "vec blue"), mark(`<i>Q</i><sub>L</sub> = ${M.ENG_QL} MW`, () => V(ex - 1.3, -1.8, 0), "vec red"),
      mark("沒有低溫熱庫:<br>不可能", () => V(ix, -1.4, 0)), mark(`η = ${f(100 * M.ENG_ETA)}%`, () => V(ex + 1.6, -1.0, 0), 'board'));
    ups.push(s => { dev.rotation.z = -2 * Math.PI * s.c / M.ENG.run; fH(s.c); fW(s.c); fL(s.c); });
  }

  // ---------- 5.2 a refrigerator: work moves heat uphill; and the device the Clausius statement forbids ----------
  {
    const X = ST.fridge, fx = X - 3.0;
    const hg = asm('kitchen', root, { title: "廚房,T_H", sub: "熱被排到的地方" });
    reservoir(hg, [fx, 3.4, 0], 'red', "溫暖的廚房");
    const cg = asm('inside', root, { title: "冰箱內部,T_L", sub: "熱被取走的地方" });
    reservoir(cg, [fx, -3.4, 0], 'blue', "冷空間");
    const rg = asm('fridge', root, { title: "冰箱", sub: "由功驅動的循環" });
    const dev = device(rg, fx, 0, "冰箱");
    const fg = asm('rflows', root, { title: "能量的流動", sub: `Q_L ${M.FR.QL} W + W ${M.FR.W} W = Q_H ${M.FR_QH} W` });
    const n = 21, nW = 6, nL = 15;
    const sL = stream(fg, [V(fx, -2.7, 0.4), V(fx, -0.9, 0.4)], nL, { pal: 'red', name: "Q_L,移出的熱", r: 0.11 });
    const sW = stream(fg, [V(fx - 4.2, 0, 0.4), V(fx - 0.9, 0, 0.4)], nW, { pal: 'blue', name: "W,輸入的功", r: 0.11 });
    const sH = stream(fg, [V(fx, 0.9, 0.4), V(fx, 2.7, 0.4)], n, { pal: 'red', name: "Q_H,排出的熱", r: 0.11 });
    const fL = flowOn(sL, nL, M.FR.run, 1), fW = flowOn(sW, nW, M.FR.run, 1), fH = flowOn(sH, n, M.FR.run, 1);
    const ix = X + 5.2, ig = asm('clausius', root, { title: "不可能:熱免費地往高處走", sub: "克勞修斯:沒有任何循環能在不輸入功的情況下,把熱從冷處送到熱處" });
    part(ig, box(3.0, 1.0, 1.6, 0.08), { pal: 'dark', tone: 'lo', name: "溫暖", mat: shadeMat('dark', { opacity: 0.35 }), pos: [ix, 3.4, 0] });
    part(ig, box(3.0, 1.0, 1.6, 0.08), { pal: 'dark', tone: 'lo', name: "冷", mat: shadeMat('dark', { opacity: 0.35 }), pos: [ix, -3.4, 0] });
    part(ig, zAxis(cyl(0.8, 0.45, 40)), { pal: 'dark', tone: 'lo', name: "不可能的冰箱", mat: shadeMat('dark', { opacity: 0.35 }), pos: [ix, 0, 0] });
    setArrow(arrow(ig, 'dark', { r: 0.06, head: 0.3, headR: 0.16, name: 'Q' }), V(ix, -2.8, 0), V(0, 1.8, 0)); setArrow(arrow(ig, 'dark', { r: 0.06, head: 0.3, headR: 0.16, name: 'Q' }), V(ix, 0.85, 0), V(0, 1.8, 0));
    labels.push(mark(`<i>Q</i><sub>L</sub> = ${M.FR.QL} W`, () => V(fx - 1.3, -1.8, 0), "vec red"), mark(`<i>W</i> = ${M.FR.W} W`, () => V(fx - 2.6, 0.55, 0), "vec blue"), mark(`<i>Q</i><sub>H</sub> = ${M.FR_QH} W`, () => V(fx - 1.3, 1.8, 0), "vec red"),
      mark("沒有輸入功:<br>不可能", () => V(ix + 1.6, 0, 0)), mark(`COP<sub>R</sub> = ${f(M.COP_R, 1)}`, () => V(fx + 1.8, -1.0, 0), 'board'));
    ups.push(s => { dev.rotation.z = 2 * Math.PI * s.c / M.FR.run; fL(s.c); fW(s.c); fH(s.c); });
  }

  // ---------- 5.3 an irreversible process: a block slides to a stop, warming the floor ----------
  {
    const X = ST.irrev, y0 = -1.2, x0 = X - 6.0, L = 8.0;
    const fl = asm('floor', root, { title: "粗糙的地板", sub: "摩擦把木塊的運動變成內能" });
    part(fl, box(L + 3, 0.3, 2.0, 0.03), { pal: 'base', tone: 'mid', name: "地板", pos: [x0 + L / 2, y0 - 0.15, 0] });
    const warm = swarm(fl, new THREE.SphereGeometry(0.07, 10, 8), 40, { pal: 'red', name: "變熱的地板", o: [x0 + L / 2, y0, 0], r: 5 });
    const bg = asm('block', root, { title: `${M.SLIDE.m} kg 的木塊`, sub: `以 ${M.SLIDE.V} m/s 滑行,然後停下` });
    const blk = part(bg, box(1.2, 1.0, 1.2, 0.05), { pal: 'paper', tone: 'mid', name: "木塊" }); blk.userData.home = null;
    const va = arrow(bg, 'blue', { r: 0.045, head: 0.22, headR: 0.12, name: "速度" });
    const gg = asm('never', root, { title: "反向的過程", sub: "地板絕不會冷卻並把木塊推回去" });
    const ghost = part(gg, box(1.2, 1.0, 1.2, 0.05), { pal: 'dark', tone: 'lo', name: "反向(從不發生)", mat: shadeMat('dark', { opacity: 0.25 }), pos: [x0 + L, y0 + 0.5, -1.6] });
    setArrow(arrow(gg, 'dark', { r: 0.035, head: 0.2, headR: 0.1, name: "反向(從不發生)" }), V(x0 + L - 0.8, y0 + 0.5, -1.6), V(-2.4, 0, 0));
    const eb = asm('kebars', root, { title: "能量去了哪裡", sub: "動能全部變成內能" });
    const bx = [X + 3.6, X + 4.8], K = 0.25, setB = energyBars(eb, bx, y0 + 0.3, { k: K, pals: ['blue', 'red'], names: ["木塊的動能", "木塊與地板獲得的內能"] });
    labels.push(mark('KE', () => V(bx[0], y0 - 0.1, 0.5), "vec blue"), mark("Δ<i>U</i>", () => V(bx[1], y0 - 0.1, 0.5), "vec red"), mark(`${f(M.SLIDE_KE, 0)} J`, () => V((bx[0] + bx[1]) / 2, y0 + 0.3 + M.SLIDE_KE * K + 0.4, 0.5), 'tick'),
      mark("絕不會自己發生", () => V(x0 + L - 2.0, y0 + 1.3, -1.6)));
    ups.push(s => {
      const u = M.slideU(s.c), a = ends(u, 0.05), x = x0 + L * M.slideX(u), t = Math.min(u / 0.6, 1);
      blk.position.set(x, y0 + 0.5, 0); blk.visible = a > 0.05;
      setArrow(va, tmp.set(x + 0.7, y0 + 0.5, 0), tmp2.set(1.6 * (1 - t), 0, 0), a);
      warm.begin(); for (let i = 0; i < 40; i++) { const xi = i / 40; if (xi < M.slideX(u)) warm.put(x0 + L * xi, y0 + 0.02, 0.6 * Math.sin(i * 2.4), a); } warm.end();
      setB([M.SLIDE_KE * (1 - t) ** 2 * a, M.SLIDE_KE * (1 - (1 - t) ** 2) * a]);
    });
    ghost.userData.home = null;
  }

  // ---------- 5.4 the Carnot cycle: a cylinder of air on a hot reservoir, insulation, a cold reservoir, insulation ----------
  {
    const X = ST.carnot, cx = X - 6.4, y0 = -2.0, W = 2.4, D = 1.8, hk = 7.0;
    const cg = asm('gas', root, { title: "1 kg 的空氣", sub: "卡諾熱機的工作流體" });
    const pg = asm('cpiston', root, { title: "一個無摩擦的活塞", sub: "緩慢移動:每個狀態都是平衡狀態" });
    const c0 = cylinder(cg, pg, { x: cx, y0, W, D, HC: 4.4, weight: false });
    const sw = swarm(cg, atomGeo, M.CAR_GAS.length, { name: "空氣", o: [cx, y0 + 1.5, 0], r: 2.5 });
    const rg = asm('contact', root, { title: "圓筒所放的位置", sub: "高溫熱庫、絕熱材料、低溫熱庫、絕熱材料" });
    const under = [['red', "溫度為 T_H 的高溫熱庫"], ['base', "隔熱材料"], ['blue', "溫度為 T_L 的低溫熱庫"], ['base', "隔熱材料"]].map(([pal, nm]) => { const m = part(rg, box(W + 0.6, 0.6, D + 0.4, 0.05), { pal, tone: 'mid', name: nm, mat: shadeMat(pal, { opacity: 0.999 }) }); m.userData.home = null; return m; });
    const B = graphBoard(root, { at: [X - 2.4, -2.6, 0], x: [0, 0.6], y: [0, 1800], unit: [11.5, 0.0027], grid: [0.05, 100], ticks: [0.2, 500] });
    const yg = asm('cycle', root, { title: "P–v 圖上的卡諾循環", sub: "兩條等溫線以兩條絕熱線連接" });
    M.LEGS.forEach((L, i) => polyTube(yg, Array.from({ length: 61 }, (_, k) => { const st = M.carAt(i, k / 60); return B.P(st.v, st.P, 0.025); }), { r: 0.025, pal: i % 2 ? 'dark' : i ? 'blue' : 'red', tone: 'mid', name: L.name }));
    M.CSTATE.forEach((st, i) => { putAt(B, dot(yg, { r: 0.08, pal: 'ink', name: `狀態 ${i + 1}` }), st.v, st.P, 0.05); labels.push(mark(`${i + 1}`, () => B.P(st.v, st.P).add(V(i < 2 ? 0.25 : -0.25, 0.3, 0)), 'board')); });
    const ng = asm('cnow', root, { title: "現在的狀態", sub: "繞一圈:輸出淨功,即所圍的面積" });
    const sd = dot(ng, { r: 0.13, pal: 'red', name: "目前狀態" });
    const top = v => v < M.CAR.v2 ? M.Pof(M.CAR.TH, v) : M.CSTATE[1].P * (M.CAR.v2 / v) ** M.AIR.k;
    const bot = v => v < M.CV4 ? M.CSTATE[0].P * (M.CAR.v1 / v) ** M.AIR.k : M.Pof(M.CAR.TL, v);
    region(B, ng, { pal: 'blue', opacity: 0.18, name: "淨功" }).set(bot, top, M.CAR.v1, M.CV3);
    labels.push(...B.tickLabels({ xName: "<i>v</i> (m³/kg)", yName: "<i>P</i> (kPa)", skipY: [1800] }),
      mark(`<i>T</i><sub>H</sub> = ${M.CAR.TH} K`, () => B.P(0.19, 1500), "vec red"), mark(`<i>T</i><sub>L</sub> = ${M.CAR.TL} K`, () => B.P(0.46, 450), "vec blue"),
      live(() => V(cx, y0 + 5.0, 0), () => { const st = M.carAt(M.legOf(cur), M.legU(cur)); return `${st.T.toFixed(0)} K`; }));
    ups.push(s => {
      const i = M.legOf(s.c), st = M.carAt(i, M.legU(s.c)), h = st.v * hk;
      c0.set(h);
      sw.begin(); M.CAR_GAS.forEach(g => { M.gasAt(g, s.c / M.CAR.run * 4 * Math.sqrt(st.T / 500), g3); sw.put(cx - W / 2 + 0.15 + g3[0] * (W - 0.3), y0 + 0.15 + g3[1] * (h - 0.3), -D / 2 + 0.15 + g3[2] * (D - 0.3)); }); sw.end();
      under.forEach((m, k) => { m.visible = k === i; m.position.set(cx, y0 - 0.45, 0); });
      putAt(B, sd, st.v, st.P, 0.1);
    });
  }

  // ---------- 5.5 the Carnot limits: the best efficiency against the furnace temperature ----------
  {
    const X = ST.limits;
    const B = graphBoard(root, { at: [X - 4.0, -2.6, 0], x: [0, 2000], y: [0, 1], unit: [0.0036, 4.4], grid: [100, 0.1], ticks: [500, 0.2] });
    const lg = asm('etaCurve', root, { title: "卡諾效率", sub: `1 − T_L/T_H,其中 T_L = ${M.LIM.TL} K` });
    curve(B, lg, T => M.etaMax(T), M.LIM.TL, 2000, { r: 0.04, pal: 'red', name: "最大效率" });
    const xg = asm('example', root, { title: `一部在 ${M.EX_ENG.TH} K 與 ${M.EX_ENG.TL} K 之間運轉的熱機`, sub: `最多 ${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%` });
    putAt(B, dot(xg, { r: 0.09, pal: 'ink', name: "範例熱機" }), M.EX_ENG.TH, M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 0.06);
    const cl = asm('claim', root, { title: "一部宣稱的熱機", sub: `在 ${M.CLAIM.TH} K 與 ${M.CLAIM.TL} K 之間達到 ${f(100 * M.CLAIM_ETA)}%:不可能` });
    putAt(B, dot(cl, { r: 0.09, pal: 'dark', name: "宣稱的熱機" }), M.CLAIM.TH, M.CLAIM_ETA, 0.06);
    const ng = asm('limNow', root, { title: "一個爐溫與它的極限", sub: "在這兩個熱庫之間運轉的熱機,沒有一部能做得更好" });
    const sd = dot(ng, { r: 0.12, pal: 'red', name: "目前的極限" }), vr = rod(ng, { r: 0.014, pal: 'ink', tone: 'lo', name: "T_H" });
    labels.push(...B.tickLabels({ xName: "<i>T</i><sub>H</sub> (K)", yName: "η<sub>max</sub>", skipY: [1] }),
      mark(`${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%`, () => B.P(M.EX_ENG.TH, M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL)).add(V(-0.45, 0.3, 0)), 'tick'),
      mark("宣稱值:在曲線上方", () => B.P(M.CLAIM.TH, M.CLAIM_ETA).add(V(0, 0.35, 0))),
      live(() => B.P(M.limT(cur), M.etaMax(M.limT(cur))).add(V(0.6, -0.35, 0)), () => `${M.limT(cur).toFixed(0)} K:${(100 * M.etaMax(M.limT(cur))).toFixed(1)}%`, "vec red"));
    ups.push(s => { const T = M.limT(s.c); putAt(B, sd, T, M.etaMax(T), 0.1); setRod(vr, B.P(T, 0, 0.04), B.P(T, M.etaMax(T), 0.04)); });
  }

  return { labels, update: s => { for (const fn of ups) fn(s); } };
}
