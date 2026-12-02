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
    const cg = asm('closed', root, { title: "Um sistema fechado", sub: "uma massa fixa de gás: a energia cruza, a matéria não" });
    const pg = asm('piston', root, { title: "Êmbolo e peso", sub: "a parte móvel da fronteira" });
    const cyl0 = cylinder(cg, pg, { x: cx, y0, W, D, HC: 4.4 });
    const sw = swarm(cg, atomGeo, M.SYS_GAS.length, { name: "O gás: o sistema", o: [cx, y0 + 1.6, 0], r: 2.6 });
    const bg = asm('boundary', root, { title: "A fronteira", sub: "a superfície em volta do sistema; aqui ela se move com o êmbolo" });
    const edges = [0, 1, 2, 3].map(() => rod(bg, { r: 0.025, pal: 'ink', tone: 'mid', name: "Fronteira" }));
    const qg = asm('heatIn', root, { title: "Calor Q", sub: "energia cruzando por causa de uma diferença de temperatura" });
    const qa = [-0.8, 0, 0.8].map(() => arrow(qg, 'red', { r: 0.045, head: 0.22, headR: 0.12, name: "Calor" }));
    const wg = asm('workOut', root, { title: "Trabalho W", sub: "energia cruzando como uma força ao longo de uma distância" });
    const wa = arrow(wg, 'blue', { r: 0.05, head: 0.24, headR: 0.13, name: "Trabalho realizado pelo gás" });
    // the nozzle: an open system, mass crossing its control surface
    const nx = X, ny = -0.6;
    const og = asm('open', root, { title: "Um sistema aberto: um bocal", sub: "um volume de controle: massa e energia cruzam" });
    part(og, xAxis(cyl(0.65, 3.4, 32, 0.28)), { tone: 'lo', name: "Bocal", mat: glassMat(0.2), pos: [nx, ny, 0] });
    const st = stream(og, [V(nx - 3.0, ny, 0), V(nx + 3.0, ny, 0)], M.FLOW.n, { name: "Fluido em escoamento" });
    const cs = asm('surface', root, { title: "A superfície de controle", sub: "uma fronteira fixa desenhada em volta do dispositivo" });
    dashedBox(cs, [nx - 2.0, ny - 1.1], [nx + 2.0, ny + 1.1], 0.9);
    const mi = arrow(og, 'blue', { r: 0.04, head: 0.2, headR: 0.1, name: "Massa que entra" }), mo = arrow(og, 'blue', { r: 0.04, head: 0.2, headR: 0.1, name: "Massa que sai" });
    setArrow(mi, V(nx - 3.2, ny + 1.0, 0), V(0.9, 0, 0)); setArrow(mo, V(nx + 2.3, ny + 1.0, 0), V(0.9, 0, 0));
    // the sealed, insulated flask: an isolated system
    const fx = X + 6.4, fy = -2.0, FW = 2.6, FH = 2.6;
    const ig = asm('isolated', root, { title: "Um sistema isolado", sub: "isolado e selado: sem calor, sem trabalho, sem massa" });
    part(ig, box(FW + 0.5, FH + 0.5, 2.3, 0.1), { pal: 'base', tone: 'mid', name: "Parede isolante", mat: glassMat(0.12), pos: [fx, fy + FH / 2, 0] });
    part(ig, box(FW, FH, 1.8, 0.04), { tone: 'lo', name: "Muro interno", mat: glassMat(0.16), pos: [fx, fy + FH / 2, 0] });
    const fsw = swarm(ig, atomGeo, M.FLASK_GAS.length, { name: "Gás no interior", o: [fx, fy + FH / 2, 0], r: 2 });
    labels.push(mark('closed', () => V(cx, y0 - 0.55, 1.1)), mark('open', () => V(nx, ny - 1.55, 1.0)), mark('isolated', () => V(fx, fy - 0.6, 1.2)),
      mark("<i>Q</i>", () => V(cx - 1.5, y0 - 0.9, 0.4), "vec red"), mark("<i>W</i>", () => V(cx + W / 2 + 0.75, y0 + 3.6, 0), "vec blue"),
      mark('boundary', () => V(cx - W / 2 - 0.85, y0 + 1.0, 0.9)), mark("superfície de controle", () => V(nx, ny + 1.45, 0.9)),
      mark("<i>m</i><sub>ent</sub>", () => V(nx - 2.9, ny + 1.35, 0), "vec blue"), mark("<i>m</i><sub>sai</sub>", () => V(nx + 2.9, ny + 1.35, 0), "vec blue"));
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
    const lg = asm('halfA', root, { title: "A metade esquerda", sub: "metade da massa, do volume e da energia; as mesmas T, P e ρ" });
    const rg = asm('halfB', root, { title: "A metade direita", sub: "igual à esquerda" });
    const walls = [lg, rg].map((g, i) => { const m = part(g, box(W / 2, H, D, 0.03), { tone: 'lo', name: i ? "Metade direita" : "Metade esquerda", mat: glassMat(0.15) }); m.userData.home = null; return m; });
    const sws = [lg, rg].map((g, i) => swarm(g, atomGeo, M.BLK_GAS.length / 2, { name: "Moléculas de ar", o: [X + (i ? 1 : -1) * W / 4, y0 + H / 2, 0], r: 2 }));
    const ptg = asm('partition', root, { title: "A divisória", sub: "corta o sistema em dois sem mudar seu estado" });
    const wall = part(ptg, box(0.08, H - 0.04, D - 0.04, 0.01), { pal: 'base', tone: 'mid', name: "Divisória" }); wall.userData.home = null;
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
    const tg = asm('tank', root, { title: "Um tanque de gás", sub: "sua pressão absoluta oscila entre 120 e 160 kPa" });
    part(tg, box(2.6, 3.2, 2.0, 0.06), { tone: 'lo', name: "Tanque", mat: glassMat(0.2), pos: [X - 6.0, y0 + 2.4, 0] });
    const tgas = swarm(tg, atomGeo, 24, { name: "Gás", o: [X - 6.0, y0 + 2.4, 0], r: 2 });
    const tgasL = M.makeGas(24);
    const ug = asm('mano', root, { title: "Um manômetro de tubo em U", sub: "a diferença de altura da coluna de mercúrio: P − Pₐₜₘ = ρgh" });
    const lx = X - 3.6, rx = X - 1.6, base = y0 + 0.4, mid = base + 1.6;
    part(ug, cyl(0.16, 4.4, 20), { tone: 'lo', name: "Perna esquerda", mat: glassMat(0.3), pos: [lx, base + 2.2, 0] });
    part(ug, cyl(0.16, 4.4, 20), { tone: 'lo', name: "Ramo direito (aberto ao ar)", mat: glassMat(0.3), pos: [rx, base + 2.2, 0] });
    part(ug, xAxis(cyl(0.16, rx - lx, 20)), { tone: 'lo', name: "Curva em U", mat: glassMat(0.3), pos: [(lx + rx) / 2, base, 0] });
    part(ug, xAxis(cyl(0.12, 1.1, 16)), { tone: 'lo', name: "Tubo até o tanque", mat: glassMat(0.3), pos: [X - 4.15, base + 3.9, 0] });
    part(ug, xAxis(cyl(0.12, rx - lx + 0.2, 16)), { pal: 'dark', tone: 'mid', name: "Mercúrio", pos: [(lx + rx) / 2, base, 0] });
    const colL = part(ug, cyl(0.12, 1, 16).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: "Mercúrio, lado do tanque", pos: [lx, base, 0] });
    const colR = part(ug, cyl(0.12, 1, 16).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: "Mercúrio, lado aberto", pos: [rx, base, 0] });
    colL.userData.home = colR.userData.home = null;
    const hRod = rod(ug, { r: 0.022, pal: 'red', tone: 'hi', name: "Diferença de altura h" });
    const lvl = [rod(ug, { r: 0.012, pal: 'ink', tone: 'lo', name: "Nível" }), rod(ug, { r: 0.012, pal: 'ink', tone: 'lo', name: "Nível" })];
    const bg = asm('pbars', root, { title: "Três pressões", sub: "absoluta = atmosférica + manométrica" });
    const set = energyBars(bg, [X + 2.0, X + 3.2, X + 4.4], y0, { k: 0.022, pals: ['blue', 'dark', 'red'], names: ["Pressão absoluta", "Pressão atmosférica", "Pressão manométrica"] });
    labels.push(mark("<i>P</i><sub>abs</sub>", () => V(X + 2.0, y0 - 0.4, 0.5), "vec blue"), mark("<i>P</i><sub>atm</sub>", () => V(X + 3.2, y0 - 0.4, 0.5), "vec grey"),
      mark("<i>P</i><sub>man</sub>", () => V(X + 4.4, y0 - 0.4, 0.5), "vec red"),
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
    const names = [['kelvin', 'K', M.toK], ["Celsius", '°C', C => C], ["Fahrenheit", '°F', M.toF], ["Rankine", 'R', M.toR]];
    const sets = names.map(([nm, u, fn], i) => {
      const g = asm(`th${i}`, root, { title: `A escala ${nm}`, sub: { K: "absoluta, SI: T(K) = T(°C) + 273.15", '°C': "a água congela a 0, ferve a 100 (a 1 atm)", '°F': "T(°F) = 1.8 T(°C) + 32", R: "absoluta, unidades inglesas: T(R) = T(°F) + 459.67" }[u] });
      const x = X - 4.5 + i * 3.0;
      const set = thermometer(g, x, y0, 0, 5.6, `${nm} thermometer`);
      for (const C of [0, 100]) labels.push(mark(`${+fn(C).toFixed(2)}`, () => V(x + 0.55, y0 + 0.3 + (C - M.SCALE.lo) * k, 0), 'tick'));
      labels.push(mark(nm, () => V(x, y0 - 0.55, 0)), live(() => V(x, y0 + 6.1, 0), () => `${fn(M.scaleC(cur)).toFixed(1)} ${u}`, "vec red"));
      return set;
    });
    const lv = asm('levels', root, { title: "Os pontos fixos", sub: "ponto de gelo e ponto de vapor a 1 atm" });
    for (const C of [0, 100]) dashes(lv, V(X - 5.0, y0 + 0.3 + (C - M.SCALE.lo) * k, -0.1), V(X + 5.3, y0 + 0.3 + (C - M.SCALE.lo) * k, -0.1), 40);
    labels.push(mark("ponto de gelo", () => V(X + 6.3, y0 + 0.3 + (0 - M.SCALE.lo) * k, 0)), mark("ponto de vapor", () => V(X + 6.4, y0 + 0.3 + (100 - M.SCALE.lo) * k, 0)));
    ups.push(s => { const C = M.scaleC(s.c); sets.forEach(set => set(0.3 + (C - M.SCALE.lo) * k - 0.1)); });
  }

  // ---------- 1.5 a process and a cycle on a P-v diagram ----------
  {
    const X = ST.path;
    const B = graphBoard(root, { at: [X - 4.0, -2.8, 0], x: [0, 0.9], y: [0, 1500], unit: [8.0, 0.0036], grid: [0.05, 100], ticks: [0.2, 500] });
    const cg = asm('cycle', root, { title: "Um ciclo", sub: "quatro processos que terminam onde começaram" });
    curve(B, cg, M.LEGS[0].P, M.CYC.v2, M.CYC.v1, { r: 0.03, pal: 'ink', tone: 'mid', name: "1→2 compressão" });
    curve(B, cg, M.LEGS[2].P, M.CYC.v2, M.CYC.v1, { r: 0.03, pal: 'ink', tone: 'mid', name: "3→4 expansão" });
    setRod(rod(cg, { r: 0.03, pal: 'ink', tone: 'mid', name: "2→3 aquecimento a volume constante" }), B.P(M.CYC.v2, M.P2, 0.03), B.P(M.CYC.v2, M.CYC.P3, 0.03));
    setRod(rod(cg, { r: 0.03, pal: 'ink', tone: 'mid', name: "4→1 resfriamento a volume constante" }), B.P(M.CYC.v1, M.P4, 0.03), B.P(M.CYC.v1, M.CYC.P1, 0.03));
    const st = [[M.CYC.v1, M.CYC.P1], [M.CYC.v2, M.P2], [M.CYC.v2, M.CYC.P3], [M.CYC.v1, M.P4]];
    st.forEach(([v, P], i) => { putAt(B, dot(cg, { r: 0.09, pal: 'ink', name: `Estado ${i + 1}` }), v, P, 0.06); labels.push(mark(`${i + 1}`, () => B.P(v, P).add(V(i % 3 === 0 ? 0.35 : -0.35, i === 2 ? 0.25 : 0, 0)), 'board')); });
    const ng = asm('now', root, { title: "O estado agora", sub: "um ponto no diagrama: todo processo é um caminho por estados de equilíbrio" });
    const lc = liveCurve(B, ng, { pal: 'blue', r: 0.05, n: 100, name: "O caminho até agora" }), vr = rod(ng, { r: 0.05, pal: 'blue', name: "O caminho até agora" });
    const sd = dot(ng, { r: 0.13, pal: 'blue', name: "O estado agora" });
    const ag = asm('net', root, { title: "A área delimitada", sub: "o trabalho líquido do ciclo" });
    region(B, ag, { pal: 'blue', opacity: 0.18, name: "Trabalho líquido" }).set(M.LEGS[0].P, M.LEGS[2].P, M.CYC.v2, M.CYC.v1);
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
