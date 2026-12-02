// The figure for Interference: one scene per idea, spread along +x. Waves are live tubes on graph paper, drawn in
// units of their own wavelength. Colour code: red and blue are the two waves (or beams) that interfere; ink is what
// they make together (the sum, the fringes, the intensity).
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, V } from '../kit.js';
import { part, box, lines, shadeMat } from '../engine/parts.js';
import { ray, dashed, glassMat, wave, trace, mark, live, fmt } from '../light.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { superpose: 0, young: 32, film: 64, michelson: 96, rings: 128 };
const TAU = 2 * Math.PI;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = (s, k) => M.T(s, k);

  // ---------- 5.1 two waves and their sum, the phase between them sweeping once round ----------
  {
    const X = ST.superpose, B = graphBoard(root, { at: [X, 0, 0], x: [0, 12], y: [-4.6, 4.6], unit: [1.0, 0.75], grid: [0.5, 0.5], axes: false });
    lines(root, [...B.P(0, 2.2, 0.01).toArray(), ...B.P(12, 2.2, 0.01).toArray(), ...B.P(0, -2.2, 0.01).toArray(), ...B.P(12, -2.2, 0.01).toArray()], COLOR.axis);
    const g1 = asm('wave1', root, { title: "波 1", sub: "振幅 1,每两个网格方块一个波长" }), g2 = asm('wave2', root, { title: "波 2", sub: "相同,相位移动了 δ" });
    const w1 = wave(B, g1, { pal: 'red', name: "波 1" }), w2 = wave(B, g2, { pal: 'blue', name: "波 2" });
    const gs = asm('sum', root, { title: "两者之和", sub: "振幅 2|cos(δ/2)|:光强 4I₀ cos²(δ/2)" });
    const ws = wave(B, gs, { pal: 'ink', name: "和", r: 0.045 });
    let d = 0;
    labels.push(mark("波 1 和 2", () => B.P(0.2, 4.3), 'board'), mark("它们的和", () => B.P(0.2, -0.3), 'board'),
      live(() => B.P(9.4, 4.3), () => `<i>δ</i> = ${(d / Math.PI).toFixed(2)}π`, 'vec'), live(() => B.P(9.0, -0.3), () => `<i>I</i> = ${M.intensity(d).toFixed(2)} <i>I</i><sub>0</sub>`, 'vec'));
    ups.push(s => {
      const c = t(s, 'superpose'), ph = TAU * c / M.PERIOD; d = M.deltaOf(c);
      w1.set(x => 2.2 + Math.sin(TAU * x / 4 - ph), 0, 12); w2.set(x => 2.2 + Math.sin(TAU * x / 4 - ph + d), 0, 12);
      ws.set(x => -2.2 + Math.sin(TAU * x / 4 - ph) + Math.sin(TAU * x / 4 - ph + d), 0, 12);
    });
  }

  // ---------- 5.2 Young's two slits: circular waves overlapping into fringes on a screen ----------
  {
    const X = ST.young, Y = M.YF, U = 0.42, B = graphBoard(root, { at: [X, 0, 0], x: [-4, Y.L + 4], y: [-Y.ys, Y.ys], unit: U, grid: [1, 1], axes: false });
    const bg = asm('slits', root, { title: "两条缝", sub: `相距 ${Y.d} 个波长(示意);来自同一光源的光到达两条缝` });
    for (const [y0, y1] of [[-Y.ys, -Y.d / 2 - 0.3], [-Y.d / 2 + 0.3, Y.d / 2 - 0.3], [Y.d / 2 + 0.3, Y.ys]]) part(bg, box(0.2, (y1 - y0) * U, 0.6, 0.02), { pal: 'dark', tone: 'mid', name: "挡板", pos: [B.P(0, 0).x, B.P(0, (y0 + y1) / 2).y, 0.1] });
    const sg = asm('screen', root, { title: "屏", sub: `在 ${Y.L} 个波长之外:两路程相差整数个 λ 处是亮的` });
    part(sg, box(0.2, 2 * Y.ys * U, 0.6, 0.02), { pal: 'base', tone: 'mid', name: "屏幕", pos: [B.P(Y.L, 0).x, 0, 0.1] });
    const pat = trace(sg, { n: 200, pal: 'ink', name: "屏上的光强", r: 0.035 });
    const pts = Array.from({ length: 201 }, (_, i) => { const y = -Y.ys + 2 * Y.ys * i / 200; return B.P(Y.L + 0.4 + 2.6 * M.youngI(y), y, 0.3); });
    pat.set(pts);
    // circular wavefronts (crests) from each slit, and the plane wave arriving
    const wg = asm('waves', root, { title: "波前", sub: "波峰,相隔一个波长,从每条狭缝向外扩展" });
    const NA = 20, arcs = [[], []], plane = [];
    for (let k = 0; k < 2; k++) for (let i = 0; i < NA; i++) arcs[k].push(trace(wg, { n: 80, pal: k ? 'blue' : 'red', tone: 'mid', r: 0.018, name: "波峰" }));
    for (let i = 0; i < 4; i++) plane.push(trace(wg, { n: 2, pal: 'ink', tone: 'mid', r: 0.02, name: "入射波峰" }));
    const pg = asm('paths', root, { title: "到一点的两条路程", sub: "它们的差(以波长计)决定亮或暗" });
    const p1 = rod(pg, { r: 0.03, pal: 'red', name: "来自上缝的路径" }), p2 = rod(pg, { r: 0.03, pal: 'blue', name: "来自下缝的路径" });
    const pd = dot(pg, { name: "屏幕上的这一点", r: 0.1 }); pd.userData.home = null;
    let yP = 0;
    labels.push(live(() => B.P(Y.L - 6, yP + 0.9), () => `Δ = ${Math.abs(M.pathDiff(yP)).toFixed(2)}<i>λ</i>`, 'vec'), mark('screen', () => B.P(Y.L - 1.8, Y.ys - 0.6), 'board'));
    const tmp = [];
    ups.push(s => {
      const c = t(s, 'young'), u = (c / M.PERIOD) % 1;
      for (let k = 0; k < 2; k++) {
        const sy = (k ? -1 : 1) * Y.d / 2;
        arcs[k].forEach((a, i) => {
          const r = i + u; tmp.length = 0;
          for (let j = 0; j <= 80; j++) { const th = -Math.PI / 2 + Math.PI * j / 80, x = r * Math.cos(th), y = sy + r * Math.sin(th); if (x <= Y.L && Math.abs(y) <= Y.ys) tmp.push(B.P(x, y, 0.15)); }
          a.visible = tmp.length > 1; if (a.visible) a.set(tmp);
        });
      }
      plane.forEach((p, i) => { const x = -(i + 1) + u; p.set([B.P(x, -Y.ys, 0.15), B.P(x, Y.ys, 0.15)]); });
      yP = M.probeY(c);
      const P = B.P(Y.L, yP, 0.35); setRod(p1, B.P(0, Y.d / 2, 0.35), P); setRod(p2, B.P(0, -Y.d / 2, 0.35), P); pd.position.copy(P);
    });
  }

  // ---------- 5.3 a quarter-wave coating: two reflections that cancel ----------
  {
    const X = ST.film, nm = 0.02;                     // world units per nm of film thickness, for the cross-section
    const ag = asm('coatGlass', root, { title: "玻璃", sub: `n = ${M.N_GLASS}` });
    part(ag, box(8, 2.2, 1.2, 0.03), { tone: 'mid', name: "玻璃", mat: glassMat(0.32), pos: [X - 6, 2.2 - 1.1 - 2.2, 0] });
    const fg = asm('coat', root, { title: "镀膜", sub: `MgF₂,n = ${M.N_MGF2}` });
    const film = part(fg, box(8, 1, 1.2, 0.01), { pal: 'blue', tone: 'mid', name: "镀膜", mat: shadeMat('blue', { opacity: 0.35 }) }); film.userData.home = null;
    const ig = asm('coatIn', root, { title: "入射光", sub: "几乎垂直向下(画成倾斜的,以便区分光线)" });
    const r0 = ray(ig, "入射光", { legs: 1, pal: 'ink' });
    const rg = asm('coatRefl', root, { title: "两次反射", sub: "从膜的顶面(红)和下面的玻璃(蓝)反射" });
    const ra = ray(rg, "从镀膜反射", { legs: 1, pal: 'red' }), rb = ray(rg, "从玻璃反射", { legs: 3, pal: 'blue' });
    // the reflectance against wavelength, on graph paper to the right
    const pg = asm('coatPlot', root, { title: "反射率随波长的变化", sub: `裸玻璃 ${(M.R_BARE * 100).toFixed(1)}%;最小在 λ = 4nt` });
    const P = graphBoard(pg, { at: [X + 2 - 400 * 0.02, -2.4, 0], x: [400, 700], y: [0, 6], unit: [0.02, 0.8], grid: [50, 1], ticks: [100, 2], axes: true });
    lines(pg, [...P.P(400, M.R_BARE * 100, 0.02).toArray(), ...P.P(700, M.R_BARE * 100, 0.02).toArray()], COLOR.lo);
    const rc = wave(P, pg, { pal: 'blue', name: "反射率", r: 0.035 });
    const mk = dot(pg, { name: "反射最少处", pal: 'red', r: 0.08 }); mk.userData.home = null;
    let th = 0;
    labels.push(...P.tickLabels({ xName: "λ (nm)", yName: "R(%)" }), mark("裸玻璃", () => P.P(610, M.R_BARE * 100 + 0.5)),
      live(() => V(X - 9.6, 1.0 + th * nm / 2, 0), () => `<i>t</i> = ${th.toFixed(0)} nm`, "vec blue"), mark('air', () => V(X - 9.6, 4.2, 0), 'board'), mark('glass', () => V(X - 9.6, -1.6, 0), 'board'));
    ups.push(s => {
      th = M.filmT(t(s, 'film'));
      const h = th * nm; film.scale.y = h; film.position.set(X - 6, h / 2, 0);
      const a = 0.32, top = V(X - 6.6, h, 0.7), bot = V(X - 6.6 + h * Math.tan(a * 0.72), 0, 0.7), out = V(X - 6.6 + 2 * h * Math.tan(a * 0.72), h, 0.7);
      r0([top.clone().add(V(-3.4 * Math.sin(a), 3.4 * Math.cos(a), 0)), top]);
      ra([top, top.clone().add(V(3.4 * Math.sin(a), 3.4 * Math.cos(a), 0))]);
      rb([top, bot, out, out.clone().add(V(3.4 * Math.sin(a), 3.4 * Math.cos(a), 0))]);
      rc.set(l => 100 * M.filmR(th, l), 400, 700);
      const lm = M.filmMin(th); mk.visible = lm >= 400 && lm <= 700; if (mk.visible) mk.position.copy(P.P(lm, 100 * M.filmR(th, lm), 0.08));
    });
  }

  // ---------- 5.4 the Michelson interferometer: one mirror moves, the fringes pass ----------
  {
    const X = ST.michelson, s0 = 4.2;                 // arm length, world units
    const bsg = asm('splitter', root, { title: "分束器", sub: "45° 的半镀银镜:一半透过,一半反射" });
    part(bsg, box(1.6, 0.08, 1.0, 0.01), { tone: 'mid', name: "分束器", mat: glassMat(0.5), rot: [0, 0, Math.PI / 4], pos: [X, 0, 0] });
    const m1g = asm('mirror1', root, { title: "固定镜", sub: "在一条臂的末端" });
    part(m1g, box(1.4, 0.16, 1.0, 0.02), { pal: 'base', tone: 'mid', name: "固定镜", pos: [X, s0, 0] });
    const m2g = asm('mirror2', root, { title: "动镜", sub: "每移动半个波长,往返路程就增加 λ" });
    const m2 = part(m2g, box(0.16, 1.4, 1.0, 0.02), { pal: 'base', tone: 'mid', name: "动镜" }); m2.userData.home = null;
    const lg = asm('laser', root, { title: "激光器", sub: `${M.MICH.lam} nm,氦氖激光` });
    part(lg, box(1.8, 0.7, 0.7, 0.05), { pal: 'dark', tone: 'mid', name: "激光器", pos: [X - s0 - 0.6, 0, 0] });
    const dg = asm('detector', root, { title: "探测器", sub: "两条往返路程相差整数个 λ 时是亮的" });
    part(dg, box(1.0, 0.3, 1.0, 0.05), { pal: 'dark', tone: 'mid', name: "检测器", pos: [X, -s0, 0] });
    const bar = part(dg, box(0.5, 1, 0.5, 0.02), { pal: 'red', tone: 'mid', name: "亮度" }); bar.userData.home = null;
    const bg = asm('beams', root, { title: "两束光", sub: "被分开,沿每条臂射出,被反射,再重新合并" });
    const inB = ray(bg, "激光束", { legs: 1 }), armA = ray(bg, "射向固定镜并返回的光束", { legs: 2, pal: 'red' }), armB = ray(bg, "射向动镜并返回的光束", { legs: 2, pal: 'blue' }), outB = ray(bg, "重新合并的光束", { legs: 1 });
    const off = 0.12;
    let dm = 0;
    labels.push(live(() => V(X + s0 + 0.9, 1.2, 0), () => `<i>d</i> = ${dm.toFixed(2)}<i>λ</i>`, "vec blue"), live(() => V(X + 1.2, -s0 - 0.4, 0), () => `亮度 ${(M.michI(dm) * 100).toFixed(0)}%`, "vec red"),
      mark('laser', () => V(X - s0 - 1.4, 0.8, 0), 'board'), mark('detector', () => V(X - 2.6, -s0, 0), 'board'));
    ups.push(s => {
      dm = M.michD(t(s, 'michelson'));
      const xm = X + s0 + dm * 0.35;                 // drawn travel: 0.35 world units per wavelength (exaggerated)
      m2.position.set(xm, 0, 0);
      inB([V(X - s0, 0, 0.6), V(X, 0, 0.6)]);
      armA([V(X - off, 0, 0.6), V(X - off, s0 - 0.08, 0.6), V(X + off, 0, 0.6)]);
      armB([V(X, off, 0.6), V(xm - 0.08, off, 0.6), V(X, -off, 0.6)]);
      outB([V(X, 0, 0.6), V(X, -s0 + 0.2, 0.6)]);
      const I = M.michI(dm); bar.scale.y = 0.05 + 1.6 * I; bar.position.set(X + 0.9, -s0 + bar.scale.y / 2 - 0.15, 0);
    });
  }

  // ---------- 5.5 Newton's rings: a curved lens on flat glass, rings where the air gap is a whole number of λ/2 ----------
  {
    const X = ST.rings, rmax = 2.0, U = 2.4;           // mm across the rings; world units per mm
    const dg = asm('ringsTop', root, { title: "从上方看到的环", sub: "空气隙为 0、λ/2、λ、3λ/2 … 处是暗的" });
    part(dg, new THREE.CylinderGeometry(rmax * U, rmax * U, 0.06, 64).rotateX(Math.PI / 2), { pal: 'board', tone: 'lo', name: "平玻璃", pos: [X, 2.4, -0.05] });
    const NRG = 6, rings = Array.from({ length: NRG }, () => trace(dg, { n: 72, pal: 'ink', r: 0.05, name: "暗环" })), circ = [];
    const cdot = dot(dg, { name: "暗的中心", r: 0.12 }); cdot.position.set(X, 2.4, 0.1);
    const pg = asm('ringsPlot', root, { title: "整个环上的反射亮度", sub: "sin²(2πt/λ):在中心为零,那里空气隙闭合" });
    const P = graphBoard(pg, { at: [X, -3.8, 0], x: [-rmax, rmax], y: [0, 1.2], unit: [U, 1.6], grid: [0.25, 0.25], ticks: [1, 1], axes: false });
    lines(pg, [...P.P(-rmax, 0, 0.01).toArray(), ...P.P(rmax, 0, 0.01).toArray()], COLOR.axis);
    const curveI = wave(P, pg, { pal: 'ink', name: "亮度", n: 300 });
    const gg = asm('gapPlot', root, { title: "空气隙", sub: `t = r²/2R,R = ${M.NR.R.toFixed(2)} m` });
    const G = graphBoard(gg, { at: [X, -6.2, 0], x: [-rmax, rmax], y: [0, 1], unit: [U, 1.2], grid: [0.25, 0.5], axes: false });
    const gapC = wave(G, gg, { pal: 'blue', name: "空气隙(透镜表面)", n: 120 });
    lines(gg, [...G.P(-rmax, 0, 0.01).toArray(), ...G.P(rmax, 0, 0.01).toArray()], COLOR.axis);
    let lam = 0;
    labels.push(live(() => V(X + rmax * U + 0.4, 4.6, 0), () => `<i>λ</i> = ${lam.toFixed(0)} nm`, 'vec'), mark("<i>r</i>(mm)", () => P.P(rmax, 0).add(V(0.4, 0.2, 0)), 'axis'),
      mark("空气隙", () => G.P(-rmax, 1.05), 'board'), mark('brightness', () => P.P(-rmax, 1.25), 'board'),
      ...[-2, -1, 1, 2].map(r => ({ cls: 'tick', html: fmt(r, 0), at: () => P.P(r, 0).add(V(0.1, -0.25, 0)) })));
    const gmax = M.gap(rmax);
    ups.push(s => {
      lam = M.ringLam(t(s, 'rings'));
      rings.forEach((m, i) => { const r = M.ringR(i + 1, lam); m.visible = r < rmax; if (!m.visible) return; circ.length = 0; for (let j = 0; j <= 72; j++) circ.push(V(X + r * U * Math.cos(j / 72 * 2 * Math.PI), 2.4 + r * U * Math.sin(j / 72 * 2 * Math.PI), 0.05)); m.set(circ); });
      curveI.set(r => M.ringI(Math.abs(r), lam), -rmax, rmax);
      gapC.set(r => M.gap(Math.abs(r)) / gmax, -rmax, rmax);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
