// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: red is heat and the hotter thing (Q, a gauge pressure, the thermometers' columns); blue is work and
// flow (W, a moving fluid, the absolute pressure, the path a state follows). Ink is boundaries and fixed lines.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region } from '../kit.js';
import { part, box, cyl, xAxis, arrow, setArrow, swarm, atomGeo, glassMat, dashes, dashedBox, cylinder, energyBars, thermometer, stream, mark, live, V } from '../thermo.js';
import * as M from './model.js';

export const ST = { kinds: 0, split: 32, mano: 60, scales: 88, path: 114 };
const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V(), g3 = [0, 0, 0];
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 1.0 / 1.1 closed, open and isolated systems ----------
  {
    const X = ST.kinds, cx = X - 6.6, y0 = -2.4, W = 2.8, D = 2.0, hk = 2.2;   // hk: world height per unit of the gas's volume
    const cg = asm('closed', root, { title: "一個封閉系統", sub: "固定質量的氣體:能量穿過,物質不穿過" });
    const pg = asm('piston', root, { title: "活塞與砝碼", sub: "邊界會移動的部分" });
    const cyl0 = cylinder(cg, pg, { x: cx, y0, W, D, HC: 4.4 });
    const sw = swarm(cg, atomGeo, M.SYS_GAS.length, { name: "氣體:系統", o: [cx, y0 + 1.6, 0], r: 2.6 });
    const bg = asm('boundary', root, { title: "界面", sub: "圍繞系統的表面;這裡它隨活塞移動" });
    const edges = [0, 1, 2, 3].map(() => rod(bg, { r: 0.025, pal: 'ink', tone: 'mid', name: "邊界線" }));
    const qg = asm('heatIn', root, { title: "熱 Q", sub: "因溫差而穿過的能量" });
    const qa = [-0.8, 0, 0.8].map(() => arrow(qg, 'red', { r: 0.045, head: 0.22, headR: 0.12, name: "熱" }));
    const wg = asm('workOut', root, { title: "功 W", sub: "以力作用一段距離的形式穿過的能量" });
    const wa = arrow(wg, 'blue', { r: 0.05, head: 0.24, headR: 0.13, name: "氣體所做的功" });
    // the nozzle: an open system, mass crossing its control surface
    const nx = X, ny = -0.6;
    const og = asm('open', root, { title: "一個開放系統:噴嘴", sub: "控制體積:質量與能量都會穿過" });
    part(og, xAxis(cyl(0.65, 3.4, 32, 0.28)), { tone: 'lo', name: "噴嘴", mat: glassMat(0.2), pos: [nx, ny, 0] });
    const st = stream(og, [V(nx - 3.0, ny, 0), V(nx + 3.0, ny, 0)], M.FLOW.n, { name: "流動的流體" });
    const cs = asm('surface', root, { title: "控制面", sub: "畫在裝置外面的固定邊界" });
    dashedBox(cs, [nx - 2.0, ny - 1.1], [nx + 2.0, ny + 1.1], 0.9);
    const mi = arrow(og, 'blue', { r: 0.04, head: 0.2, headR: 0.1, name: "流入的質量" }), mo = arrow(og, 'blue', { r: 0.04, head: 0.2, headR: 0.1, name: "流出的質量" });
    setArrow(mi, V(nx - 3.2, ny + 1.0, 0), V(0.9, 0, 0)); setArrow(mo, V(nx + 2.3, ny + 1.0, 0), V(0.9, 0, 0));
    // the sealed, insulated flask: an isolated system
    const fx = X + 6.4, fy = -2.0, FW = 2.6, FH = 2.6;
    const ig = asm('isolated', root, { title: "一個孤立系統", sub: "隔熱且密封:沒有熱、沒有功、沒有質量" });
    part(ig, box(FW + 0.5, FH + 0.5, 2.3, 0.1), { pal: 'base', tone: 'mid', name: "隔熱壁", mat: glassMat(0.12), pos: [fx, fy + FH / 2, 0] });
    part(ig, box(FW, FH, 1.8, 0.04), { tone: 'lo', name: "內牆", mat: glassMat(0.16), pos: [fx, fy + FH / 2, 0] });
    const fsw = swarm(ig, atomGeo, M.FLASK_GAS.length, { name: "裡面的氣體", o: [fx, fy + FH / 2, 0], r: 2 });
    labels.push(mark('closed', () => V(cx, y0 - 0.55, 1.1)), mark('open', () => V(nx, ny - 1.55, 1.0)), mark('isolated', () => V(fx, fy - 0.6, 1.2)),
      mark("<i>Q</i>", () => V(cx - 1.5, y0 - 0.9, 0.4), "vec red"), mark("<i>W</i>", () => V(cx + W / 2 + 0.75, y0 + 3.6, 0), "vec blue"),
      mark('boundary', () => V(cx - W / 2 - 0.85, y0 + 1.0, 0.9)), mark("控制面", () => V(nx, ny + 1.45, 0.9)),
      mark("<i>m</i><sub>in</sub>", () => V(nx - 2.9, ny + 1.35, 0), "vec blue"), mark("<i>m</i><sub>out</sub>", () => V(nx + 2.9, ny + 1.35, 0), "vec blue"));
    ups.push(s => {
      const vol = M.sysV(s.c), h = vol * hk, rate = M.sysRate(s.c), laps = M.sysLaps(s.c);
      cyl0.set(h);
      sw.begin(); M.SYS_GAS.forEach(g => { M.gasAt(g, laps, g3); sw.put(cx - W / 2 + 0.15 + g3[0] * (W - 0.3), y0 + 0.15 + g3[1] * (h - 0.3), -D / 2 + 0.15 + g3[2] * (D - 0.3)); }); sw.end();
      const bx0 = cx - W / 2 - 0.12, bx1 = cx + W / 2 + 0.12, by0 = y0 - 0.1, by1 = y0 + h + 0.02, z = D / 2 + 0.12;
      setRod(edges[0], V(bx0, by0, z), V(bx1, by0, z)); setRod(edges[1], V(bx1, by0, z), V(bx1, by1, z));
      setRod(edges[2], V(bx1, by1, z), V(bx0, by1, z)); setRod(edges[3], V(bx0, by1, z), V(bx0, by0, z));
      qa.forEach((a, i) => { const x = cx + [-0.8, 0, 0.8][i]; if (rate > 0) setArrow(a, tmp.set(x, y0 - 1.3, 0.4), tmp2.set(0, 1.0 * rate, 0)); else setArrow(a, tmp.set(x, y0 - 0.25, 0.4), tmp2.set(0, 1.0 * rate, 0)); });
      setArrow(wa, tmp.set(cx + W / 2 + 0.45, y0 + h + 0.2, 0), tmp2.set(0, 1.2 * rate, 0));
      // the fluid speeds up as the nozzle narrows: each bead's place along it, from a speed that grows along x
      st.set(i => { const u0 = (i / M.FLOW.n + 2 * s.c / M.FLOW.run) % 1; return [0.5 * u0 + 0.5 * u0 * u0, 1]; });
      fsw.begin(); M.FLASK_GAS.forEach(g => { M.gasAt(g, laps, g3); fsw.put(fx - FW / 2 + 0.15 + g3[0] * (FW - 0.3), fy + 0.15 + g3[1] * (FH - 0.3), -0.75 + g3[2] * 1.5); }); fsw.end();
    });
  }

  // ---------- 1.2 intensive and extensive: a box of air split in two ----------
  {
    const X = ST.split, W = 4.4, H = 3.0, D = 2.0, y0 = -1.9;
    const lg = asm('halfA', root, { title: "左半邊", sub: "質量、體積與能量各為一半;T、P 與 ρ 相同" });
    const rg = asm('halfB', root, { title: "右半邊", sub: "與左半邊相同" });
    const walls = [lg, rg].map((g, i) => { const m = part(g, box(W / 2, H, D, 0.03), { tone: 'lo', name: i ? "右半邊" : "左半邊", mat: glassMat(0.15) }); m.userData.home = null; return m; });
    const sws = [lg, rg].map((g, i) => swarm(g, atomGeo, M.BLK_GAS.length / 2, { name: "空氣分子", o: [X + (i ? 1 : -1) * W / 4, y0 + H / 2, 0], r: 2 }));
    const ptg = asm('partition', root, { title: "隔板", sub: "把系統切成兩半,卻不改變它的狀態" });
    const wall = part(ptg, box(0.08, H - 0.04, D - 0.04, 0.01), { pal: 'base', tone: 'mid', name: "隔板" }); wall.userData.home = null;
    labels.push(
      live(() => V(X - W / 4 - M.blkGap(cur) * 1.4, y0 + H + 0.75, 0), () => M.blkSplit(cur) > 0.5 ? `<i>m</i> = ${(M.BLK_M / 2).toFixed(3)} kg · <i>V</i> = ${(M.BLK.V / 2).toFixed(3)} m³` : ''),
      live(() => V(X + W / 4 + M.blkGap(cur) * 1.4, y0 + H + 0.75, 0), () => M.blkSplit(cur) > 0.5 ? `<i>m</i> = ${(M.BLK_M / 2).toFixed(3)} kg · <i>V</i> = ${(M.BLK.V / 2).toFixed(3)} m³` : ''),
      live(() => V(X, y0 + H + 0.75, 0), () => M.blkSplit(cur) > 0.5 ? '' : `<i>m</i> = ${M.BLK_M.toFixed(3)} kg · <i>V</i> = ${M.BLK.V.toFixed(3)} m³`),
      mark(`<i>T</i> = ${M.BLK.T} K · <i>P</i> = ${M.BLK.P} kPa · ρ = ${M.BLK_RHO.toFixed(3)} kg/m³`, () => V(X, y0 - 0.6, 0.6)));
    ups.push(s => {
      const sp = M.blkSplit(s.c), gap = M.blkGap(s.c) * 1.4, laps = s.c / M.BLK.run * 2;
      walls.forEach((m, i) => m.position.set(X + (i ? 1 : -1) * (W / 4 + gap), y0 + H / 2, 0));
      wall.position.set(X - gap, y0 + H / 2 + (1 - sp) * (H + 0.3), 0); wall.visible = sp > 0.5;
      sws.forEach((sw, i) => {
        const x0 = X + (i ? 0 : -W / 2) + (i ? 1 : -1) * gap;
        sw.begin(); M.BLK_GAS.forEach((g, k) => { if (k % 2 !== i) return; M.gasAt(g, laps, g3); sw.put(x0 + 0.15 + g3[0] * (W / 2 - 0.3), y0 + 0.15 + g3[1] * (H - 0.3), -D / 2 + 0.15 + g3[2] * (D - 0.3)); }); sw.end();
      });
    });
  }

  // ---------- 1.3 pressure: a tank on a mercury U-tube manometer, and absolute, gauge and atmospheric bars ----------
  {
    const X = ST.mano, y0 = -2.6, hw = 4.0;          // hw: world units per metre of mercury
    const tg = asm('tank', root, { title: "一個氣體槽", sub: "它的絕對壓力在 120 與 160 kPa 之間擺動" });
    part(tg, box(2.6, 3.2, 2.0, 0.06), { tone: 'lo', name: "水槽", mat: glassMat(0.2), pos: [X - 6.0, y0 + 2.4, 0] });
    const tgas = swarm(tg, atomGeo, 24, { name: "氣體", o: [X - 6.0, y0 + 2.4, 0], r: 2 });
    const tgasL = M.makeGas(24);
    const ug = asm('mano', root, { title: "U 形管壓力計", sub: "水銀柱的高度差:P − Pₐₜₘ = ρgh" });
    const lx = X - 3.6, rx = X - 1.6, base = y0 + 0.4, mid = base + 1.6;
    part(ug, cyl(0.16, 4.4, 20), { tone: 'lo', name: "左腿", mat: glassMat(0.3), pos: [lx, base + 2.2, 0] });
    part(ug, cyl(0.16, 4.4, 20), { tone: 'lo', name: "右管(對空氣開放)", mat: glassMat(0.3), pos: [rx, base + 2.2, 0] });
    part(ug, xAxis(cyl(0.16, rx - lx, 20)), { tone: 'lo', name: "U 形彎管", mat: glassMat(0.3), pos: [(lx + rx) / 2, base, 0] });
    part(ug, xAxis(cyl(0.12, 1.1, 16)), { tone: 'lo', name: "通向槽的管線", mat: glassMat(0.3), pos: [X - 4.15, base + 3.9, 0] });
    part(ug, xAxis(cyl(0.12, rx - lx + 0.2, 16)), { pal: 'dark', tone: 'mid', name: "水銀", pos: [(lx + rx) / 2, base, 0] });
    const colL = part(ug, cyl(0.12, 1, 16).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: "水銀,槽側", pos: [lx, base, 0] });
    const colR = part(ug, cyl(0.12, 1, 16).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: "水銀,開放側", pos: [rx, base, 0] });
    colL.userData.home = colR.userData.home = null;
    const hRod = rod(ug, { r: 0.022, pal: 'red', tone: 'hi', name: "高度差 h" });
    const lvl = [rod(ug, { r: 0.012, pal: 'ink', tone: 'lo', name: "水平線" }), rod(ug, { r: 0.012, pal: 'ink', tone: 'lo', name: "水平線" })];
    const bg = asm('pbars', root, { title: "三種壓力", sub: "絕對壓力 = 大氣壓力 + 錶壓力" });
    const set = energyBars(bg, [X + 2.0, X + 3.2, X + 4.4], y0, { k: 0.022, pals: ['blue', 'dark', 'red'], names: ["絕對壓力", "大氣壓力", "錶壓"] });
    labels.push(mark("<i>P</i><sub>abs</sub>", () => V(X + 2.0, y0 - 0.4, 0.5), "vec blue"), mark("<i>P</i><sub>atm</sub>", () => V(X + 3.2, y0 - 0.4, 0.5), "vec grey"),
      mark("<i>P</i><sub>gage</sub>", () => V(X + 4.4, y0 - 0.4, 0.5), "vec red"),
      live(() => V(X + 2.0, y0 + M.manoP(cur) * 0.022 + 0.35, 0.5), () => `${f(M.manoP(cur), 1)}`, 'tick'), mark(`${M.PATM}`, () => V(X + 3.2, y0 + M.PATM * 0.022 + 0.35, 0.5), 'tick'),
      live(() => V(X + 4.4, y0 + (M.manoP(cur) - M.PATM) * 0.022 + 0.35, 0.5), () => `${f(M.manoP(cur) - M.PATM, 1)}`, 'tick'),
      live(() => V(rx + 1.15, mid, 0), () => `<i>h</i> = ${(M.manoH(M.manoP(cur)) * 100).toFixed(1)} cm`, "vec red"),
      mark("<i>P</i><sub>atm</sub>", () => V(rx, base + 4.75, 0), "vec grey"), mark('tank', () => V(X - 6.0, y0 + 4.3, 0)));
    ups.push(s => {
      const P = M.manoP(s.c), h = M.manoH(P) * hw, laps = s.c / M.MANO.run * 2;
      // the tank side is pushed down by h/2, the open side rises by h/2 (equal legs)
      colL.scale.y = mid - h / 2 - base; colR.scale.y = mid + h / 2 - base;
      setRod(hRod, V(rx + 0.3, mid - h / 2, 0), V(rx + 0.3, mid + h / 2, 0));
      setRod(lvl[0], V(lx - 0.3, mid - h / 2, 0), V(rx + 0.45, mid - h / 2, 0)); setRod(lvl[1], V(rx - 0.3, mid + h / 2, 0), V(rx + 0.45, mid + h / 2, 0));
      set([P, M.PATM, P - M.PATM]);
      tgas.begin(); tgasL.forEach(g => { M.gasAt(g, laps * (1 + (P - 120) / 80), g3); tgas.put(X - 7.15 + g3[0] * 2.3, y0 + 0.95 + g3[1] * 2.9, -0.85 + g3[2] * 1.7); }); tgas.end();
    });
  }

  // ---------- 1.4 temperature scales: one reading on four thermometers ----------
  {
    const X = ST.scales, y0 = -2.6, k = 0.042;          // world height per °C
    const names = [['kelvin', 'K', M.toK], ["攝氏", '°C', C => C], ["華氏", '°F', M.toF], ["蘭氏", 'R', M.toR]];
    const sets = names.map(([nm, u, fn], i) => {
      const g = asm(`th${i}`, root, { title: `${nm} 溫標`, sub: { K: "絕對溫標,SI:T(K) = T(°C) + 273.15", '°C': "水在 0 結冰,在 100 沸騰(在 1 atm 下)", '°F': "T(°F) = 1.8 T(°C) + 32", R: "絕對溫標,英制單位:T(R) = T(°F) + 459.67" }[u] });
      const x = X - 4.5 + i * 3.0;
      const set = thermometer(g, x, y0, 0, 5.6, `${nm} thermometer`);
      for (const C of [0, 100]) labels.push(mark(`${+fn(C).toFixed(2)}`, () => V(x + 0.55, y0 + 0.3 + (C - M.SCALE.lo) * k, 0), 'tick'));
      labels.push(mark(nm, () => V(x, y0 - 0.55, 0)), live(() => V(x, y0 + 6.1, 0), () => `${fn(M.scaleC(cur)).toFixed(1)} ${u}`, "vec red"));
      return set;
    });
    const lv = asm('levels', root, { title: "固定點", sub: "1 atm 下的冰點與蒸汽點" });
    for (const C of [0, 100]) dashes(lv, V(X - 5.0, y0 + 0.3 + (C - M.SCALE.lo) * k, -0.1), V(X + 5.3, y0 + 0.3 + (C - M.SCALE.lo) * k, -0.1), 40);
    labels.push(mark("冰點", () => V(X + 6.3, y0 + 0.3 + (0 - M.SCALE.lo) * k, 0)), mark("蒸汽點", () => V(X + 6.4, y0 + 0.3 + (100 - M.SCALE.lo) * k, 0)));
    ups.push(s => { const C = M.scaleC(s.c); sets.forEach(set => set(0.3 + (C - M.SCALE.lo) * k - 0.1)); });
  }

  // ---------- 1.5 a process and a cycle on a P-v diagram ----------
  {
    const X = ST.path;
    const B = graphBoard(root, { at: [X - 4.0, -2.8, 0], x: [0, 0.9], y: [0, 1500], unit: [8.0, 0.0036], grid: [0.05, 100], ticks: [0.2, 500] });
    const cg = asm('cycle', root, { title: "一個循環", sub: "四個過程,結束時回到開始的地方" });
    curve(B, cg, M.LEGS[0].P, M.CYC.v2, M.CYC.v1, { r: 0.03, pal: 'ink', tone: 'mid', name: "1→2 壓縮" });
    curve(B, cg, M.LEGS[2].P, M.CYC.v2, M.CYC.v1, { r: 0.03, pal: 'ink', tone: 'mid', name: "3→4 膨脹" });
    setRod(rod(cg, { r: 0.03, pal: 'ink', tone: 'mid', name: "2→3 定容加熱" }), B.P(M.CYC.v2, M.P2, 0.03), B.P(M.CYC.v2, M.CYC.P3, 0.03));
    setRod(rod(cg, { r: 0.03, pal: 'ink', tone: 'mid', name: "4→1 定容冷卻" }), B.P(M.CYC.v1, M.P4, 0.03), B.P(M.CYC.v1, M.CYC.P1, 0.03));
    const st = [[M.CYC.v1, M.CYC.P1], [M.CYC.v2, M.P2], [M.CYC.v2, M.CYC.P3], [M.CYC.v1, M.P4]];
    st.forEach(([v, P], i) => { putAt(B, dot(cg, { r: 0.09, pal: 'ink', name: `狀態 ${i + 1}` }), v, P, 0.06); labels.push(mark(`${i + 1}`, () => B.P(v, P).add(V(i % 3 === 0 ? 0.35 : -0.35, i === 2 ? 0.25 : 0, 0)), 'board')); });
    const ng = asm('now', root, { title: "現在的狀態", sub: "圖上的一個點:每個過程都是穿過平衡狀態的一條路徑" });
    const lc = liveCurve(B, ng, { pal: 'blue', r: 0.05, n: 100, name: "到目前為止的路徑" }), vr = rod(ng, { r: 0.05, pal: 'blue', name: "到目前為止的路徑" });
    const sd = dot(ng, { r: 0.13, pal: 'blue', name: "現在的狀態" });
    const ag = asm('net', root, { title: "所圍的面積", sub: "循環的淨功" });
    region(B, ag, { pal: 'blue', opacity: 0.18, name: "淨功" }).set(M.LEGS[0].P, M.LEGS[2].P, M.CYC.v2, M.CYC.v1);
    labels.push(...B.tickLabels({ xName: "<i>v</i> (m³/kg)", yName: "<i>P</i> (kPa)", skipY: [1500] }),
      live(() => B.P(0.45, 1380), () => { const L = M.LEGS[M.cycLeg(cur)]; return `${L.from}→${L.to}: ${L.name}`; }));
    ups.push(s => {
      const L = M.LEGS[M.cycLeg(s.c)], u = Math.max(M.cycU(s.c), 0.002), [v, P] = M.cycAt(s.c);
      if (L.from % 2) { lc.visible = true; vr.visible = false; lc.set(L.P, L.v(0), v); }
      else { lc.visible = false; setRod(vr, B.P(v, L.P(v, 0), 0.05), B.P(v, P, 0.05)); }
      putAt(B, sd, v, P, 0.1);
    });
  }

  return { labels, update: s => { for (const fn of ups) fn(s); } };
}
