// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for every curve and table; resources as small paper solids; costs and benefits as blocks.
// Red is cost, whatever is given up: opportunity cost on a frontier, marginal cost, the implicit cost, dollars spent, the
// utility lost to one taco too many, the curve that shifts. Blue is benefit: what is gained (one more unit, output),
// marginal benefit, total and marginal utility, the range of terms of trade. Ink is the chosen point.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, region, putAt, V } from '../kit.js';
import { part, box, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { margin: 0, scarce: 32, systems: 62, ppc: 92, eff: 120, shapes: 150, grow: 182, trade: 212, cost: 244, net: 272, utility: 304, budget: 334 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const f1 = v => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(1), sg = v => (v < -1e-9 ? '−' : '') + Math.abs(v);
// graph paper with its lower-left corner (of the data range) at world (ox, oy)
const board = (parent, ox, oy, x, y, unit, grid, ticks = grid) =>
  graphBoard(parent, { at: [ox - x[0] * unit[0], oy - y[0] * unit[1], 0], x, y, unit, grid, ticks });
// a thin dashed line between two world points, moved with .set(a, b)
function guide(parent, color = COLOR.mid) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.08 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); return l; };
  return l;
}
// a block moved and sized every frame or once
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.visible = x1 - x0 > 1e-3 && Math.abs(y1 - y0) > 1e-3; if (y1 < y0) [y0, y1] = [y1, y0]; m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a bar on board B from math (xa, y0) to (xb, y1), standing d out of the paper
const barOn = (B, m, xa, xb, y1, d = 0.3, y0 = 0) => { const a = B.P(xa, y0), b = B.P(xb, y1); place(m, a.x, b.x, a.y, b.y, 0.02, 0.02 + d); };
const moved = m => { m.userData.home = null; return m; };
// a polyline through math points as rods, re-set with .set(points)
function polyline(B, parent, n, opts) {
  const rs = Array.from({ length: n - 1 }, () => rod(parent, opts));
  return { rods: rs, set: pts => rs.forEach((r, i) => setRod(r, B.P(...pts[i], 0.05), B.P(...pts[i + 1], 0.05))) };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 1.6: the margin. Crew by crew, marginal benefit against marginal cost ----------
  {
    const B = board(root, ST.margin - 3.4, -3, [0, 7], [0, 60], [0.95, 0.1], [0, 5], [1, 10]);
    const mb = asm('mb', root, { title: "边际效益", sub: "每多一支队伍增加的量：越来越少" });
    const mc = asm('mc', root, { title: "边际成本", sub: "每多一支队伍花费的量：越来越多" });
    const dim = k => k > M.QSTAR ? { opacity: 0.35, tone: 'lo' } : {};
    const bBars = M.MB.map((_, i) => block(mb, 'blue', `第 ${i + 1} 支队伍的边际效益`, dim(i + 1)));
    const cBars = M.MC.map((_, i) => block(mc, 'red', `第 ${i + 1} 支队伍的边际成本`, dim(i + 1)));
    const st = asm('stop', root, { title: "在哪里停下", sub: `第 ${M.QSTAR} 支队伍之后：下一支花费的比它增加的多` });
    setRod(rod(st, { r: 0.04, pal: 'ink', name: "最优数量" }), B.P(M.QSTAR + 0.5, 0, 0.06), B.P(M.QSTAR + 0.5, 56, 0.06));
    let n = 0;
    const g = k => M.clamp(n - (k - 1));
    labels.push(...B.tickLabels({ xTicks: false, xName: 'crews', yName: "千美元", skipY: [60] }),
      ...M.MB.map((_, i) => mark(`${i + 1}`, () => B.P(i + 1, 0).add(V(0, -0.3, 0)), 'tick')),
      ...M.MB.map((v, i) => live(() => g(i + 1) > 0.95 ? B.P(i + 0.8, v).add(V(0, 0.28, 0.3)) : null, () => `${v}`, "vec blue")),
      ...M.MC.map((v, i) => live(() => g(i + 1) > 0.95 ? B.P(i + 1.2, v).add(V(0, 0.28, 0.3)) : null, () => `${v}`, "vec red")),
      mark('MB', () => B.P(0.8, M.MB[0]).add(V(-0.75, 0.3, 0)), "vec blue"), mark('MC', () => B.P(6.2, M.MC[5]).add(V(0.6, 0, 0)), "vec red"),
      mark(`<i>q</i>* = ${M.QSTAR}`, () => B.P(M.QSTAR + 0.5, 56).add(V(0, 0.3, 0)), 'tick'),
      live(() => B.P(3.5, 60).add(V(0, 0.55, 0)), () => { const k = Math.min(M.NC, Math.max(1, Math.round(n + 0.4))), b = M.MB[k - 1], c = M.MC[k - 1];
        return n < 0.3 ? "一次一支队伍" : `第 ${k} 支队伍：MB ${b} ${b >= c ? '≥' : '<'} MC ${c}：${b >= c ? 'hire' : 'don’t'}`; }, 'board'));
    ups.push(s => {
      n = M.margQ(M.clk(s, 'margin'));
      M.MB.forEach((v, i) => barOn(B, bBars[i], i + 0.62, i + 0.98, v * g(i + 1), 0.4));
      M.MC.forEach((v, i) => barOn(B, cBars[i], i + 1.02, i + 1.38, v * g(i + 1), 0.4));
    });
  }

  // ---------- 1.1 scarcity: 20 units of resources, each at the bakery or the bike works; know-how used by both ----------
  {
    const S = 0.6, RH = 0.62, y0 = 0.2, W = 5 * S, H = 4 * RH, xa = ST.scarce - 6.2, xb = ST.scarce + 1.8;
    const tr = asm('shops', root, { title: "两种用途", sub: "每个单位的资源要么在面包房干活，要么在自行车厂干活，不能两处兼顾" });
    for (const x0 of [xa, xb]) part(tr, box(W + 0.2, H + 0.2, 0.08, 0.02), { pal: 'board', tone: 'faint', name: x0 === xa ? "面包房" : "自行车厂", pos: [x0 + W / 2, y0 + H / 2, -0.04] });
    const fa = asm('factors', root, { title: "生产要素", sub: `土地、劳动、资本和企业家才能：${M.RES.n} 个单位，不会更多` });
    const geos = [box(0.4, 0.4, 0.1, 0.02), new THREE.CylinderGeometry(0.13, 0.13, 0.4, 20), box(0.3, 0.3, 0.3, 0.03), new THREE.ConeGeometry(0.17, 0.4, 24)];
    const slot = (x0, i) => V(x0 + S / 2 + Math.floor(i / 4) * S, y0 + (3.5 - i % 4) * RH, 0.2);
    const toks = Array.from({ length: M.RES.n }, (_, i) => moved(part(fa, geos[i % 4], { pal: 'paper', tone: 'mid', name: M.FACTORS[i % 4][0].toUpperCase() + M.FACTORS[i % 4].slice(1) })));
    // know-how: one recipe sheet, at work in both shops at once (non-rival)
    const kn = asm('knowhow', root, { title: "技术诀窍", sub: "既有的知识：在一家店里使用它，不影响另一家使用" });
    for (const x0 of [xa, xb]) part(kn, box(0.9, 0.62, 0.05, 0.02), { pal: 'blue', tone: 'mid', name: "技术诀窍", pos: [x0 + W / 2, y0 + H + 0.75, 0.1], rot: [0, 0, 0.06] });
    // what gets made, against what people want
    const G1 = board(root, xa + 0.6, -4.6, [0, 1], [0, 40], [1.8, 0.075], [0, 10], [10, 10]);
    const G2 = board(root, xb + 0.6, -4.6, [0, 1], [0, 10], [1.8, 0.3], [0, 1], [10, 2]);
    const out = asm('outputs', root, { title: "生产了什么", sub: "两处各自在用的资源所生产的面包和自行车" });
    const breadBar = block(out, 'blue', "生产的面包"), bikeBar = block(out, 'blue', "生产的自行车");
    const wa = asm('wants', root, { title: "人们想要什么", sub: "比资源的任何分配所能生产的都多" });
    barOn(G1, block(wa, 'dark', "想要的面包", { opacity: 0.16, tone: 'faint' }), 0.2, 0.8, M.WANT.bread, 0.05);
    barOn(G2, block(wa, 'dark', "想要的自行车", { opacity: 0.16, tone: 'faint' }), 0.2, 0.8, M.WANT.bikes, 0.05);
    let n = 0;
    const x = () => M.bikesOf(n);
    labels.push(...G1.tickLabels({ xTicks: false, xName: '', yName: '' }).slice(0, -2), ...G2.tickLabels({ xTicks: false, xName: '', yName: '' }).slice(0, -2),
      mark('bakery', () => V(xa + W / 2, y0 + H + 1.45, 0), 'board'), mark("自行车厂", () => V(xb + W / 2, y0 + H + 1.45, 0), 'board'),
      mark('know-how', () => V((xa + W + xb) / 2, y0 + H + 0.75, 0), "vec blue"),
      ...M.FACTORS.map((f, r) => mark(f, () => V((xa + W + xb) / 2, y0 + (3.5 - r) * RH, 0))),
      mark("面包（千个）", () => G1.P(0.5, 0).add(V(0, -0.45, 0)), 'board'), mark("自行车（百辆）", () => G2.P(0.5, 0).add(V(0, -0.45, 0)), 'board'),
      mark(`wanted ${M.WANT.bread}`, () => G1.P(1, M.WANT.bread).add(V(0.85, 0, 0)), "vec grey"), mark(`wanted ${M.WANT.bikes}`, () => G2.P(1, M.WANT.bikes).add(V(0.85, 0, 0)), "vec grey"),
      live(() => G1.P(1, M.bread(x())).add(V(0.55, 0, 0)), () => f1(M.bread(x())), "vec blue"),
      live(() => G2.P(1, x()).add(V(0.55, 0, 0)), () => f1(x()), "vec blue"));
    const red = shadeMat('red'), paper = shadeMat('paper');
    ups.push(s => {
      n = M.resN(M.clk(s, 'scarce'));
      const k = Math.floor(n), p = M.smooth(0.1, 0.9, n - k);
      toks.forEach((m, i) => {
        const a = slot(xa, i), b = slot(xb, i), u = i < k ? 1 : i === k ? p : 0;
        m.position.lerpVectors(a, b, u); m.position.z += 1.4 * Math.sin(Math.PI * u);
        m.material = i === k && p > 0.01 && p < 0.99 ? red : paper;
      });
      barOn(G1, breadBar, 0.25, 0.75, M.bread(x()), 0.4);
      barOn(G2, bikeBar, 0.25, 0.75, x(), 0.4);
    });
  }

  // ---------- 1.2 economic systems: who answers what, how and for whom, from a plan to prices ----------
  {
    const L = 7.6, x0 = ST.systems - 3.2, rows = M.SYS.rows, yR = r => 2.2 - r * 1.5;
    const pl = asm('plan', root, { title: "计划", sub: "政府来决定：它拥有资源并制定产出" });
    const pr = asm('prices', root, { title: "价格与市场", sub: "买者和卖者通过价格来决定，实行私有财产" });
    const plan = rows.map(r => block(pl, 'dark', `${r[0].toUpperCase() + r.slice(1)}：由计划决定`));
    const mkt = rows.map(r => block(pr, 'blue', `${r[0].toUpperCase() + r.slice(1)}：由市场决定`));
    const sp = asm('spectrum', root, { title: "经济体制", sub: "一端是命令经济，另一端是市场经济；现实中的经济都是混合的" });
    setRod(rod(sp, { r: 0.035, pal: 'ink', name: "从命令到市场" }), V(x0, -3.1, 0.05), V(x0 + L, -3.1, 0.05));
    for (const u of [0, 0.5, 1]) setRod(rod(sp, { r: 0.025, pal: 'ink', name: "刻度" }), V(x0 + u * L, -3.3, 0.05), V(x0 + u * L, -2.9, 0.05));
    const pt = asm('pointer', root, { title: "这个经济体", sub: "它在计划与价格之间的位置" });
    const ptr = moved(part(pt, new THREE.ConeGeometry(0.2, 0.45, 24), { pal: 'red', tone: 'hi', name: "这个经济体", rot: [Math.PI, 0, 0] }));
    let st = M.sysAt(0);
    labels.push(...rows.map((r, i) => mark(r, () => V(x0, yR(i) + 0.5, 0), 'board')),
      mark('command', () => V(x0, -3.75, 0), 'tick'), mark('mixed', () => V(x0 + L / 2, -3.75, 0), 'tick'), mark('market', () => V(x0 + L, -3.75, 0), 'tick'),
      mark('plan', () => V(x0 - 0.7, yR(1), 0), "vec grey"), mark('prices', () => V(x0 + L + 0.8, yR(1), 0), "vec blue"),
      live(() => V(x0 + L / 2, 3.7, 0), () => M.SYS.names[st.k], 'board'));
    ups.push(s => {
      st = M.sysAt(M.clk(s, 'systems'));
      rows.forEach((_, r) => { const m = M.sysShare(st, r), y = yR(r); place(plan[r], x0, x0 + L * (1 - m), y - 0.3, y + 0.3, 0.02, 0.42); place(mkt[r], x0 + L * (1 - m), x0 + L, y - 0.3, y + 0.3, 0.02, 0.42); });
      ptr.position.set(x0 + L * st.at, -2.6, 0.1);
    });
  }

  // ---------- 1.3 the bowed frontier, walked A → F: each hundred bicycles costs more bread ----------
  {
    const B = board(root, ST.ppc - 3.4, -3, [0, 6], [0, 28], [0.95, 0.22], [0.5, 1], [1, 5]);
    const fr = asm('frontier', root, { title: "生产可能性曲线", sub: "自行车和面包的每一个最大产出组合" });
    curve(B, fr, M.bread, 0, M.MAXX, { r: 0.045, pal: 'ink', name: "生产可能性曲线" });
    M.TABLE.forEach(p => putAt(B, dot(fr, { r: 0.1, pal: 'ink', name: `点 ${p.name}` }), p.bikes, p.bread, 0.05));
    const st = asm('steps', root, { title: "各个台阶", sub: "蓝色：多 1 百辆自行车；红色：为此放弃的面包" });
    const across = M.OC.map(() => rod(st, { r: 0.04, pal: 'blue', name: "多一百辆自行车" }));
    const drops = M.OC.map(() => block(st, 'red', "放弃的面包"));
    const pt = asm('walker', root, { title: "小镇的选择", sub: "曲线上的一个点,从 A 移到 F" });
    const ball = moved(dot(pt, { r: 0.2, pal: 'ink', name: "所选组合" }));
    let x = 0;
    labels.push(...B.tickLabels({ xName: 'bicycles', yName: 'bread', skipY: [25] }),
      ...M.TABLE.map(p => mark(p.name, () => B.P(p.bikes, p.bread).add(V(0.25, 0.3, 0)), 'tick')),
      ...M.OC.map((h, k) => live(() => x > k + 0.98 ? B.P(k + 1, M.bread(k) - h / 2).add(V(0.45, 0, 0.3)) : null, () => `−${h}`, "vec red")),
      live(() => B.P(x, M.bread(x)).add(V(-1.1, -0.55, 0)), () => `(${f1(x)}, ${f1(M.bread(x))})`, 'vec'),
      mark("自行车以百辆计，面包以千个计", () => B.P(3, 0).add(V(0, -0.85, 0)), 'tick'));
    ups.push(s => {
      x = M.ppcX(M.clk(s, 'ppc'));
      putAt(B, ball, x, M.bread(x), 0.12);
      M.OC.forEach((h, k) => {
        const p = M.clamp(x - k), hh = M.clamp(2 * p), vv = M.clamp(2 * p - 1), y0 = M.bread(k);
        setRod(across[k], B.P(k, y0, 0.06), B.P(k + hh, y0, 0.06)); across[k].visible = hh > 0.01;
        const a = B.P(k + 1, y0 - h * vv), b = B.P(k + 1, y0);
        place(drops[k], a.x - 0.07, a.x + 0.07, a.y, b.y, 0.02, 0.22);
      });
    });
  }

  // ---------- 1.3 inside, on and outside the frontier ----------
  {
    const B = board(root, ST.eff - 3.4, -3, [0, 6], [0, 28], [0.95, 0.22], [0.5, 1], [1, 5]);
    const fr = asm('effcurve', root, { title: "生产可能性边界及其内部区域", sub: "在曲线上或内侧：可以达到；外侧：以今天的资源无法达到" });
    curve(B, fr, M.bread, 0, M.MAXX, { r: 0.045, pal: 'ink', name: "生产可能性曲线" });
    region(B, fr, { pal: 'blue', opacity: 0.1, name: "可实现" }).set(() => 0, M.bread, 0, M.MAXX);
    const mv = asm('mover', root, { title: "一个生产点", sub: "依次在曲线内、曲线上和曲线外" });
    const ball = moved(dot(mv, { r: 0.2, pal: 'ink', name: "生产点" }));
    const gp = asm('waste', root, { title: "损失的产出", sub: "闲置或使用不当的资源本可以生产、且无需成本的东西" });
    const gap = rod(gp, { r: 0.07, pal: 'red', name: "没有生产的面包" });
    let at = M.effAt(0);
    labels.push(...B.tickLabels({ xName: 'bicycles', yName: 'bread' }),
      mark('attainable', () => B.P(1.1, 5)), mark('unattainable', () => B.P(4.5, 21)),
      live(() => at.k === 0 && Math.abs(at.bikes - M.STOPS[0].bikes) < 0.05 ? B.P(M.STOPS[0].bikes, (M.STOPS[0].bread + M.bread(2)) / 2).add(V(0.95, 0, 0)) : null, () => `+${M.bread(2) - M.STOPS[0].bread}，不花代价`, "vec red"),
      live(() => B.P(3, 28).add(V(0, 0.5, 0)), () => M.STOPS[at.k].kind, 'board'));
    ups.push(s => {
      at = M.effAt(M.clk(s, 'eff')); putAt(B, ball, at.bikes, at.bread, 0.12);
      const inside = at.bread < M.bread(at.bikes) - 0.3;
      gap.visible = inside; if (inside) setRod(gap, B.P(at.bikes, at.bread + 0.9, 0.08), B.P(at.bikes, M.bread(at.bikes), 0.08));
    });
  }

  // ---------- 1.3 three shapes: constant, increasing, decreasing opportunity cost ----------
  {
    const U = [0.55, 0.17];
    M.SHAPES.forEach((sh, j) => {
      const B = board(root, ST.shapes - 6.6 + j * 4.6, -2.4, [0, 5], [0, 25], U, [0.5, 1], [1, 5]);
      const g = asm(sh.key, root, { title: sh.name[0].toUpperCase() + sh.name.slice(1), sub: { constant: "资源在两种产品上生产能力相同:一条直线", increasing: "资源有专长：外凸", decreasing: "每一步都比上一步便宜：内凹" }[sh.key] });
      curve(B, g, sh.f, 0, M.MAXX, { r: 0.04, pal: 'ink', name: `${sh.name}的边界` });
      const across = sh.oc.map(() => rod(g, { r: 0.035, pal: 'blue', name: "多一百辆自行车" }));
      const drops = sh.oc.map(() => block(g, 'red', "放弃的面包"));
      const ball = moved(dot(g, { r: 0.15, pal: 'ink', name: "所选组合" }));
      let x = 0;
      labels.push(...B.tickLabels({ xName: 'bikes', yName: 'bread', skipY: [25] }), mark(sh.name, () => B.P(2.5, 25).add(V(0, 0.75, 0)), 'board'),
        ...sh.oc.map((h, k) => live(() => x > k + 0.98 ? B.P(k + 1, sh.f(k) - h / 2).add(V(0.32, 0, 0.3)) : null, () => `${h}`, "vec red")));
      ups.push(s => {
        x = M.shapeX(M.clk(s, 'shapes'));
        putAt(B, ball, x, sh.f(x), 0.1);
        sh.oc.forEach((h, k) => {
          const p = M.clamp(x - k), hh = M.clamp(2 * p), vv = M.clamp(2 * p - 1), y0 = sh.f(k);
          setRod(across[k], B.P(k, y0, 0.06), B.P(k + hh, y0, 0.06)); across[k].visible = hh > 0.01;
          const a = B.P(k + 1, y0 - h * vv), b = B.P(k + 1, y0);
          place(drops[k], a.x - 0.05, a.x + 0.05, a.y, b.y, 0.02, 0.18);
        });
      });
    });
  }

  // ---------- 1.3 the frontier shifts: out, pivots, and in ----------
  {
    const B = board(root, ST.grow - 3.4, -3, [0, 7.5], [0, 34], [0.8, 0.17], [0.5, 2], [1, 5]);
    const g0 = asm('ppc0', root, { title: "当前的边界", sub: "资源和技术保持现状" });
    curve(B, g0, M.bread, 0, M.MAXX, { r: 0.035, pal: 'dark', name: "原边界" });
    const g1 = asm('ppc1', root, { title: "边界的移动", sub: "资源增减,技术改进" });
    const cv = liveCurve(B, g1, { r: 0.05, pal: 'red', name: "新边界" });
    let g = M.growAt(0);
    labels.push(...B.tickLabels({ xName: 'bicycles', yName: 'bread' }),
      mark("PPC<sub>1</sub>", () => B.P(1.4, M.bread(1.4)).add(V(-0.3, -0.4, 0)), "vec grey"),
      live(() => g.g > 0.05 ? B.P(3.2 * g.kx, M.scaled(g.kx, g.ky)(3.2 * g.kx)).add(V(0.5, 0.35, 0)) : null, () => "PPC<sub>2</sub>", "vec red"),
      live(() => B.P(3.75, 34).add(V(0, 0.5, 0)), () => M.GROW.cases[g.k].name, 'board'));
    ups.push(s => { g = M.growAt(M.clk(s, 'grow')); cv.set(M.scaled(g.kx, g.ky), 0, M.MAXX * g.kx); cv.visible = g.g > 0.002; });
  }

  // ---------- 1.4 Alta and Bora: specialize, trade, consume beyond the frontier ----------
  {
    const T = M.TR, U = [0.075, 0.12], X = [0, 90], Y = [0, 45];
    const A = board(root, ST.trade - 8.2, -1.6, X, Y, U, [5, 5], [20, 10]);
    const Bb = board(root, ST.trade + 1.2, -1.6, X, Y, U, [5, 5], [20, 10]);
    const pa = asm('ppcA', root, { title: "Alta 的边界", sub: `${T.Alta.corn} 吨玉米或 ${T.Alta.steel} 吨钢铁` });
    setRod(rod(pa, { r: 0.045, pal: 'ink', name: "Alta 的边界" }), A.P(0, T.Alta.steel, 0.04), A.P(T.Alta.corn, 0, 0.04));
    const pb = asm('ppcB', root, { title: "Bora 的边界", sub: `${T.Bora.corn} 吨玉米或 ${T.Bora.steel} 吨钢铁` });
    setRod(rod(pb, { r: 0.045, pal: 'ink', name: "Bora 的边界" }), Bb.P(0, T.Bora.steel, 0.04), Bb.P(T.Bora.corn, 0, 0.04));
    const cs = asm('consume', root, { title: "各国的消费", sub: "贸易前在生产可能性边界上;贸易后在边界之外" });
    putAt(A, dot(cs, { r: 0.12, pal: 'dark', name: "Alta 无贸易时" }), ...T.aut.Alta, 0.05);
    putAt(Bb, dot(cs, { r: 0.12, pal: 'dark', name: "Bora 无贸易时" }), ...T.aut.Bora, 0.05);
    const da = moved(dot(cs, { r: 0.2, pal: 'ink', name: "Alta 的消费" })), db = moved(dot(cs, { r: 0.2, pal: 'ink', name: "Bora 的消费" }));
    const cr = asm('crates', root, { title: "贸易", sub: `Alta 的 ${T.sent} 吨玉米换 Bora 的 ${M.GOT} 钢铁` });
    const cc = moved(part(cr, box(0.6, 0.45, 0.45, 0.04), { pal: 'paper', tone: 'mid', name: `${T.sent} 吨玉米` }));
    const sc = moved(part(cr, box(0.6, 0.45, 0.45, 0.04), { pal: 'dark', tone: 'mid', name: `${M.GOT} 吨钢铁` }));
    // the terms of trade: any price between the two opportunity costs helps both
    const R = board(root, ST.trade - 4, -4.9, [0.3, 1.2], [0, 1], [8, 0.5], [0.05, 0], [0.25, 0]);
    const tm = asm('terms', root, { title: "贸易条件", sub: "每吨玉米支付的钢铁：介于两个机会成本之间" });
    region(R, tm, { pal: 'blue', opacity: 0.22, name: "双方都接受的条件" }).set(() => 0, () => 1, M.OCC.Alta, M.OCC.Bora);
    putAt(R, dot(tm, { r: 0.15, pal: 'ink', name: "商定的条件" }), T.terms, 0.5, 0.05);
    let t = M.tradeAt(0);
    const arc = (a, b, u, h) => a.clone().lerp(b, u).add(V(0, h * Math.sin(Math.PI * u), 0.6 * Math.sin(Math.PI * u)));
    labels.push(...A.tickLabels({ xName: 'corn', yName: 'steel' }), ...Bb.tickLabels({ xName: 'corn', yName: 'steel' }),
      mark("Alta", () => A.P(45, 45).add(V(0, 0.45, 0)), 'board'), mark("Bora", () => Bb.P(45, 45).add(V(0, 0.45, 0)), 'board'),
      mark(`1 吨玉米花费 ${M.OCC.Alta} 钢铁`, () => A.P(58, 30)), mark(`1 吨玉米花费 ${M.OCC.Bora} 钢铁`, () => Bb.P(52, 30)),
      ...R.tickLabels({ xName: "每吨玉米换钢铁", yName: '' }),
      mark("Alta 的成本", () => R.P(M.OCC.Alta, 1).add(V(-0.4, 0.3, 0)), 'tick'), mark("Bora 的成本", () => R.P(M.OCC.Bora, 1).add(V(0.4, 0.3, 0)), 'tick'),
      mark('terms', () => R.P(T.terms, 1).add(V(0, 0.8, 0)), 'vec'),
      live(() => A.P(...t.Alta).add(V(0.55, 0.45, 0)), () => `(${t.Alta[0].toFixed(0)}, ${t.Alta[1].toFixed(0)})`, 'vec'),
      live(() => Bb.P(...t.Bora).add(V(0.55, 0.45, 0)), () => `(${t.Bora[0].toFixed(0)}, ${t.Bora[1].toFixed(0)})`, 'vec'),
      live(() => V(ST.trade - 0.4, 4.6, 0), () => t.phase, 'board'),
      live(() => t.ship > 0.02 && t.ship < 0.98 ? cc.position.clone().add(V(0, 0.45, 0)) : null, () => `${T.sent} corn`, "vec grey"),
      live(() => t.ship > 0.02 && t.ship < 0.98 ? sc.position.clone().add(V(0, -0.45, 0)) : null, () => `${M.GOT} steel`, "vec grey"));
    ups.push(s => {
      t = M.tradeAt(M.clk(s, 'trade'));
      putAt(A, da, ...t.Alta, 0.12); putAt(Bb, db, ...t.Bora, 0.12);
      cc.visible = sc.visible = t.ship > 0.01 && t.ship < 0.99;
      cc.position.copy(arc(A.P(T.Alta.corn, 4, 0.3), Bb.P(6, 4, 0.3), t.ship, 2.6));
      sc.position.copy(arc(Bb.P(4, T.Bora.steel, 0.3), A.P(T.Alta.corn - 10, 16, 0.3), t.ship, 1.4));
    });
  }

  // ---------- 1.5 Sam's concert: explicit costs, the implicit one, and the benefit ----------
  {
    const G = M.GIG, B = board(root, ST.cost - 3, -3, [0, 5], [0, 160], [1.2, 0.036], [0, 20], [1, 20]);
    const ex = asm('explicit', root, { title: "显性成本", sub: "付出的货币：票价和路费" });
    const tk = block(ex, 'dark', "票价"), tv = block(ex, 'dark', "路费", { tone: 'lo' });
    const im = asm('implicit', root, { title: "隐性成本", sub: "没有货币易手：山姆放弃的那个班次的报酬" });
    const sh = block(im, 'red', "放弃的班次");
    const be = asm('benefit', root, { title: "收益", sub: "这场演唱会对山姆的价值" });
    const wb = block(be, 'blue', "对山姆的价值");
    const ln = guide(root, COLOR.blue);
    let a = M.costAt(0);
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: '$', skipY: [160] }),
      mark('cost', () => B.P(0.9, 0).add(V(0, -0.35, 0)), 'board'), mark('benefit', () => B.P(4.1, 0).add(V(0, -0.35, 0)), 'board'),
      live(() => a.ticket > 0.9 ? B.P(2.5, G.ticket / 2) : null, () => `票价 $${G.ticket}`, "vec grey"),
      live(() => a.travel > 0.9 ? B.P(2.5, G.ticket + G.travel / 2) : null, () => `路费 $${G.travel}`, "vec grey"),
      live(() => a.shift > 0.9 ? B.P(2.5, M.EXPLICIT + G.shift / 2) : null, () => `放弃的班次 $${G.shift}`, "vec red"),
      live(() => a.worth > 0.9 ? B.P(4.1, G.worth).add(V(0, 0.35, 0.4)) : null, () => `值 $${G.worth}`, "vec blue"),
      live(() => a.shift > 0.9 ? B.P(0.9, M.ECON).add(V(0, 0.35, 0.4)) : null, () => `$${M.ECON}`, "vec red"),
      live(() => B.P(2.5, 160).add(V(0, 0.5, 0)), () => a.phase, 'board'));
    ups.push(s => {
      a = M.costAt(M.clk(s, 'cost'));
      barOn(B, tk, 0.4, 1.4, G.ticket * a.ticket, 0.4);
      barOn(B, tv, 0.4, 1.4, G.ticket + G.travel * a.travel, 0.4, G.ticket); tv.visible = a.travel > 0.01;
      barOn(B, sh, 0.4, 1.4, M.EXPLICIT + G.shift * a.shift, 0.4, M.EXPLICIT); sh.visible = a.shift > 0.01;
      barOn(B, wb, 3.6, 4.6, G.worth * a.worth, 0.4);
      ln.visible = a.worth > 0.9; ln.set(B.P(0.2, G.worth, 0.45), B.P(4.8, G.worth, 0.45));
    });
  }

  // ---------- 1.5 total benefit and total cost of litter crews; net benefit, and a sunk cost that changes nothing ----------
  {
    const B = board(root, ST.net - 7.2, -3, [0, 6.5], [0, 220], [0.9, 0.025], [0.5, 20], [1, 50]);
    const N = board(root, ST.net + 1.4, -1.25, [0, 6.5], [-70, 60], [0.75, 0.03], [0.5, 10], [1, 30]);
    const tb = asm('tb', root, { title: "总效益", sub: "所有队伍合起来对小镇的价值" });
    const tbl = polyline(B, tb, M.NC + 1, { r: 0.045, pal: 'blue', name: "总效益" }); tbl.set(M.TB.map((v, i) => [i, v]));
    M.TB.forEach((v, i) => putAt(B, dot(tb, { r: 0.09, pal: 'blue', name: `总效益，${i} 支队伍` }), i, v, 0.06));
    const tc = asm('tc', root, { title: "总成本", sub: "所有队伍合起来的成本；有沉没成本时，各处都抬高同样的数额" });
    const tcl = polyline(B, tc, M.NC + 1, { r: 0.045, pal: 'red', name: "总成本" });
    const tcd = M.TC.map((_, i) => moved(dot(tc, { r: 0.09, pal: 'red', name: `总成本，${i} 支队伍` })));
    const gh = asm('tc0', root, { title: "沉没成本之前的总成本", sub: "同样的队伍，没有已经买下的卡车" });
    curve(B, gh, x => { const i = Math.min(Math.floor(x), M.NC - 1); return M.TC[i] + (M.TC[i + 1] - M.TC[i]) * (x - i); }, 0, M.NC, { r: 0.025, pal: 'dark', name: "没有沉没成本的总成本" });
    const nb = asm('nb', root, { title: "净效益", sub: "总效益减总成本：在最佳选择处最大" });
    const nbars = M.NB.map((_, i) => block(nb, 'blue', `净效益，${i} 支队伍`));
    const cu = asm('cursor', root, { title: "队伍数", sub: "以及该处总效益与总成本之间的差距" });
    const gap = rod(cu, { r: 0.06, pal: 'ink', name: "净效益" });
    let q = 0, F = 0;
    const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };
    const tcAt = x => lin(M.TC, x) + F;
    labels.push(...B.tickLabels({ xName: 'crews', yName: "千美元" }), ...N.tickLabels({ xName: 'crews', yName: "净效益" }),
      mark('TB', () => B.P(6, M.TB[6]).add(V(0.5, 0.25, 0)), "vec blue"), mark('TC', () => B.P(6.2, 200).add(V(0.3, 0.2, 0)), "vec red"),
      live(() => F > 1 ? B.P(1, M.TC[1] + F).add(V(-0.5, 0.4, 0)) : null, () => `+ $${M.FIXED} 沉没`, "vec red"),
      live(() => B.P(q, (lin(M.TB, q) + tcAt(q)) / 2).add(V(-0.6, 0, 0.2)), () => `${sg(Math.round(lin(M.TB, q) - tcAt(q)))}`, 'vec'),
      live(() => q > M.QSTAR - 0.02 ? N.P(M.QSTAR, M.NB[M.QSTAR] - F).add(V(0, 0.4, 0.3)) : null, () => `best: ${M.QSTAR}`, "vec blue"));
    const blue = shadeMat('blue'), red = shadeMat('red');
    ups.push((s, look) => {
      q = M.netQ(M.clk(s, 'net')); F = M.FIXED * (look.fixed || 0);
      tcl.set(M.TC.map((v, i) => [i, v + F])); M.TC.forEach((v, i) => putAt(B, tcd[i], i, v + F, 0.06));
      gh.visible = F > 0.5;
      setRod(gap, B.P(q, lin(M.TB, q), 0.1), B.P(q, tcAt(q), 0.1));
      M.NB.forEach((v, i) => { const h = v - F; barOn(N, nbars[i], i - 0.3, i + 0.3, i <= q + 0.02 ? h : 0, 0.35); nbars[i].material = h < 0 ? red : blue; });
    });
  }

  // ---------- 1.6 Jo's tacos: total utility climbs ever more slowly, marginal utility falls ----------
  {
    const B = board(root, ST.utility - 7, -3, [0, 8.5], [0, 90], [0.62, 0.06], [0.5, 10], [1, 20]);
    const R = board(root, ST.utility + 1.4, -1.7, [0, 8.5], [-8, 28], [0.62, 0.15], [0.5, 4], [1, 8]);
    const tu = asm('tu', root, { title: "总效用", sub: "乔到目前为止吃所有玉米卷得到的满足" });
    const base = M.MUX.map((_, i) => block(tu, 'blue', `第 ${i + 1} 个玉米卷之前的总效用`, { opacity: 0.35, tone: 'lo' }));
    const top = M.MUX.map((u, i) => block(tu, u < 0 ? 'red' : 'blue', u < 0 ? `第 ${i + 1} 个玉米卷损失的效用` : `第 ${i + 1} 个玉米卷增加的效用`));
    const mu = asm('mu', root, { title: "边际效用", sub: "每多一个玉米卷增加的量：每次都更少" });
    const mbar = M.MUX.map((u, i) => block(mu, u < 0 ? 'red' : 'blue', `第 ${i + 1} 个玉米卷的边际效用`));
    let n = 0;
    const g = k => M.clamp(n - (k - 1));
    labels.push(...B.tickLabels({ xName: 'tacos', yName: 'utils' }), ...R.tickLabels({ xName: 'tacos', yName: 'MU' }),
      mark("总效用", () => B.P(4.25, 90).add(V(0, 0.5, 0)), 'board'), mark("边际效用", () => R.P(4.25, 28).add(V(0, 0.5, 0)), 'board'),
      ...M.MUX.map((u, i) => live(() => g(i + 1) > 0.95 ? R.P(i + 1, u).add(V(0, u < 0 ? -0.3 : 0.3, 0.3)) : null, () => sg(u), u < 0 ? "vec red" : "vec blue")),
      ...M.TUX.slice(1).map((t, i) => live(() => g(i + 1) > 0.95 ? B.P(i + 1, Math.max(t, M.TUX[i])).add(V(0, 0.3, 0.3)) : null, () => `${t}`, 'tick')),
      live(() => n > M.SATED + 0.95 ? R.P(M.SATED + 1, 0).add(V(0, 0.75, 0.3)) : null, () => "MU 为 0：TU 处于顶点", 'vec'));
    ups.push(s => {
      n = M.eatN(M.clk(s, 'utility'));
      M.MUX.forEach((u, i) => {
        const p = g(i + 1), t0 = M.TUX[i];
        barOn(B, base[i], i + 0.65, i + 1.35, p > 0 ? t0 : 0, 0.35); base[i].visible = p > 0.01;
        barOn(B, top[i], i + 0.65, i + 1.35, t0 + u * p, 0.4, t0); top[i].visible = p > 0.01;
        barOn(R, mbar[i], i + 0.65, i + 1.35, u * p, 0.4); mbar[i].visible = p > 0.01;
      });
    });
  }

  // ---------- 1.6 spending $24: each purchase on the higher marginal utility per dollar ----------
  {
    const U = [0.55, 0.3];
    const BX = board(root, ST.budget - 8, -2.6, [0, 6.5], [0, 16], U, [0.5, 1], [1, 4]);
    const BY = board(root, ST.budget - 2.6, -2.6, [0, 6.5], [0, 16], U, [0.5, 1], [1, 4]);
    const W = board(root, ST.budget + 2.6, -2.6, [0, 1], [0, 24], [1.1, 0.2], [0, 2], [10, 4]);
    const tx = asm('tacos', root, { title: "玉米卷，每个 $2", sub: "每个玉米卷的每美元边际效用" });
    const ty = asm('smoothies', root, { title: "奶昔，每杯 $4", sub: "每杯奶昔的每美元边际效用" });
    const ghost = (g, n, name) => Array.from({ length: n }, (_, i) => block(g, 'dark', `${name} ${i + 1}，未购买`, { opacity: 0.14, tone: 'faint' }));
    const gx = ghost(tx, M.NX, "玉米卷"), gy = ghost(ty, M.NY, "奶昔");
    const bx = M.MUPX.map((_, i) => block(tx, 'blue', `玉米卷 ${i + 1}`)), by = M.MUPY.map((_, i) => block(ty, 'blue', `奶昔 ${i + 1}`));
    M.MUPX.forEach((v, i) => barOn(BX, gx[i], i + 0.65, i + 1.35, v, 0.05));
    M.MUPY.forEach((v, i) => barOn(BY, gy[i], i + 0.65, i + 1.35, v, 0.05));
    const wa = asm('wallet', root, { title: "预算", sub: `$${M.INCOME}：花掉的部分变红` });
    barOn(W, block(wa, 'dark', "预算", { opacity: 0.14, tone: 'faint' }), 0.2, 0.8, M.INCOME, 0.05);
    const spent = block(wa, 'red', "已花");
    const lv = asm('level', root, { title: "最后一次购买", sub: "它的每美元边际效用，横跨两种商品" });
    const line = rod(lv, { r: 0.03, pal: 'ink', name: "最后一次购买的每美元边际效用" });
    let n = 0;
    const cur = () => M.BUYS[Math.min(Math.floor(n), M.BUYS.length - 1)], done = () => Math.min(Math.round(n), M.BUYS.length);
    const sp = () => { const k = Math.floor(n), prev = k ? M.BUYS[k - 1].spent : 0; return k >= M.BUYS.length ? M.INCOME : prev + (M.BUYS[k].spent - prev) * (n - k); };
    labels.push(...BX.tickLabels({ xName: 'tacos', yName: "每美元 MU", skipY: [16] }), ...BY.tickLabels({ xName: 'smoothies', yName: "每美元 MU", skipY: [16] }),
      ...W.tickLabels({ xTicks: false, xName: '', yName: '$' }).slice(0, -2),
      mark("玉米卷，$2", () => BX.P(3.25, 16).add(V(0, 0.5, 0)), 'board'), mark("奶昔，$4", () => BY.P(3.25, 16).add(V(0, 0.5, 0)), 'board'), mark(`预算 $${M.INCOME}`, () => W.P(0.5, 24).add(V(0, 0.5, 0)), 'board'),
      ...M.MUPX.map((v, i) => mark(`${v}`, () => BX.P(i + 1, v).add(V(0, 0.28, 0.1)), 'tick')),
      ...M.MUPY.map((v, i) => mark(`${v}`, () => BY.P(i + 1, v).add(V(0, 0.28, 0.1)), 'tick')),
      live(() => W.P(1, sp()).add(V(0.55, 0, 0)), () => `$${Math.round(sp())}`, "vec red"),
      live(() => V(ST.budget - 2, 3.4, 0), () => { if (n < 0.05) return `可花 $${M.INCOME}`; const b = M.BUYS[Math.min(Math.ceil(n) - 1, M.BUYS.length - 1)];
        return `买${b.g === 'x' ? `taco ${b.k}` : `smoothie ${b.k}`}：每美元 ${b.mup} 个效用单位`; }, 'board'));
    ups.push(s => {
      n = M.buyN(M.clk(s, 'budget'));
      const k = Math.floor(n), have = { x: 0, y: 0 }, now = k < M.BUYS.length ? cur() : null, p = n - k;
      M.BUYS.slice(0, k).forEach(b => { have[b.g] = b.k; });
      bx.forEach((m, i) => { const g = i < have.x ? 1 : now && now.g === 'x' && now.k === i + 1 ? p : 0; barOn(BX, m, i + 0.65, i + 1.35, M.MUPX[i] * g, 0.35); m.visible = g > 0.01; });
      by.forEach((m, i) => { const g = i < have.y ? 1 : now && now.g === 'y' && now.k === i + 1 ? p : 0; barOn(BY, m, i + 0.65, i + 1.35, M.MUPY[i] * g, 0.35); m.visible = g > 0.01; });
      barOn(W, spent, 0.25, 0.75, sp(), 0.35);
      const last = done() ? M.BUYS[done() - 1].mup : 0;
      line.visible = done() > 0; if (line.visible) setRod(line, BX.P(0, last, 0.4), BY.P(6.5, last, 0.4));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
