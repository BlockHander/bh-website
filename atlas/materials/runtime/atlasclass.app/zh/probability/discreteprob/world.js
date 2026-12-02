// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Color code: red is the distribution or value the page is about (the PMF, the hypergeometric, the expected counts,
// a match, the face being squared); blue a second distribution beside it (the CDF's partner, the binomial it is
// compared with, the data). Graph paper from the kit; an urn, rows of trials, a grid of corps-years, hats and squares
// built here from parts. Every random outcome comes from model.js (seeded).
import * as THREE from 'three';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, bars, V } from '../kit.js';
import { part, box } from '../engine/parts.js';
import { mark, live, small, ball, block, named, pmfBoard, bracket, wedge, dashed } from '../prob.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { dice: 0, binom: 30, hyper: 60, nbin: 90, poisson: 120, hats: 150, spread: 180 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const f3 = x => x.toFixed(3);

  // ---------- 3.1 X = the sum of two dice: its PMF, the rolls so far, and its CDF ----------
  {
    const x0 = ST.dice;
    const B = pmfBoard(root, labels, { at: [x0 - 8.4, 0.3, 0], xs: M.SUMS, ymax: 0.2, unit: [0.6, 26], grid: 0.02, tick: 0.04, xName: "<i>x</i>，点数和", yName: 'P(<i>X</i> = <i>x</i>)' });
    const pg = asm('pmf', root, { title: "X 的 PMF", sub: "两个骰子之和的 P(X = x)：在 7 处达到峰值的三角形" });
    bars(B, pg, 11, { pal: 'blue', opacity: 1, name: 'P(X = x)' }).set(M.SUMS.map((s, i) => [B.vx(s) - 0.36, B.vx(s) + 0.36, M.PSUM[i]]));
    labels.push(...[2, 7, 12].map(s => small(`${6 - Math.abs(s - 7)}/36`, () => B.P(B.vx(s), M.PSUM[s - 2]).add(V(0, 0.25, 0)))));
    const rg = asm('rolls', root, { title: "目前的掷骰次数", sub: "每种点数和的掷骰比例；它们逐渐稳定到柱子的位置" });
    const obs = M.SUMS.map(() => dot(rg, { pal: 'red', r: 0.1, name: "掷骰比例" }));
    const C = pmfBoard(root, labels, { at: [x0 + 0.6, 0.3, 0], xs: M.SUMS, ymax: 1, unit: [0.6, 5.2], grid: 0.1, tick: 0.2, xName: "<i>x</i>", yName: 'F(<i>x</i>) = P(<i>X</i> ≤ <i>x</i>)' });
    const cg = asm('cdf', root, { title: "X 的 CDF", sub: "F(x) = P(X ≤ x)：在每个取值处向上跳 P(X = x)，最后升到 1" });
    M.SUMS.forEach((s, i) => {
      setRod(rod(cg, { r: 0.03, pal: 'ink', name: `F(${s})` }), C.P(C.vx(s), M.CSUM[i], 0.05), C.P(Math.min(C.vx(s) + 1, 11), M.CSUM[i], 0.05));
      putAt(C, dot(cg, { r: 0.08, name: `F(${s})` }), C.vx(s), M.CSUM[i], 0.06);
      if (i) dashed(cg, C.P(C.vx(s), M.CSUM[i - 1], 0.05), C.P(C.vx(s), M.CSUM[i], 0.05));
    });
    labels.push(small(`F(4) = ${f3(M.CSUM[2])}`, () => C.P(C.vx(4), M.CSUM[2]).add(V(-0.2, 0.35, 0))), small('1', () => C.P(11, 1).add(V(0.3, 0, 0))));
    let n = 1;
    labels.push(live(() => B.P(11, 0.2).add(V(-1.6, 0.55, 0)), () => `${n} rolls`, 'board'));
    ups.push(s => { n = M.rollN(M.clk(s, 'dice')); M.freqAt(n).forEach((v, i) => putAt(B, obs[i], B.vx(M.SUMS[i]), Math.min(v, 0.2), 0.3)); });
  }

  // ---------- 3.2 the binomial: Bin(20, p) as p sweeps from 0.1 to 0.9 and back ----------
  {
    const x0 = ST.binom, N = M.BIN.n, ks = Array.from({ length: N + 1 }, (_, k) => k);
    const B = pmfBoard(root, labels, { at: [x0 - 5.6, 0.6, 0], xs: ks, ymax: 0.3, unit: [0.52, 18], grid: 0.05, tick: 0.1, xName: "<i>k</i>，20 次试验中的成功次数", yName: 'P(<i>X</i> = <i>k</i>)', every: 2 });
    const bg = asm('binbars', root, { title: 'Bin(20, p)', sub: "P(X = k) = C(20, k) pᵏ (1 − p)²⁰⁻ᵏ" });
    const bb = bars(B, bg, N + 1, { pal: 'blue', opacity: 1, name: 'P(X = k)' });
    const mg = asm('binmean', root, { title: "均值 np", sub: "平衡点随 p 滑动" });
    const wd = wedge(mg, 'red', "E(X) = np");
    // p on a slider below the board
    const sg = asm('slider', root, { title: "p，每次试验成功的概率", sub: "从 0.1 扫到 0.9，再扫回来" });
    const a = B.P(0.5, 0).add(V(0, -1.6, 0)), b = B.P(N + 0.5, 0).add(V(0, -1.6, 0));
    setRod(rod(sg, { r: 0.03, pal: 'dark', name: "p 从 0 到 1" }), a, b);
    const knob = ball(sg, 0.2, 'red', 'p', 'hi');
    let p = 0.5;
    labels.push(small('0', () => a.clone().add(V(-0.35, 0, 0))), small('1', () => b.clone().add(V(0.3, 0, 0))),
      live(() => a.clone().lerp(b, p).add(V(0, 0.45, 0)), () => `p = ${p.toFixed(2)}`, "vec red"),
      live(() => B.P(B.vx(N * p), 0).add(V(1.1, -0.45, 0)), () => `np = ${(N * p).toFixed(1)}`, "vec red"));
    ups.push(s => {
      p = M.binP(M.clk(s, 'binom'));
      bb.set(ks.map(k => [B.vx(k) - 0.34, B.vx(k) + 0.34, Math.min(M.binomPdf(k, N, p), 0.3)]));
      wd.position.copy(B.P(B.vx(N * p), 0)).add(V(0, -0.42, 0.1));
      knob.position.copy(a).lerp(b, p);
    });
  }

  // ---------- 3.3 the hypergeometric: an urn of 8 red and 12 black; draw 6 without replacement ----------
  {
    const x0 = ST.hyper, U = M.URN, cellAt = i => V(x0 - 7.4 + (i % 5) * 0.72, 4.8 - Math.floor(i / 5) * 0.72, 0);
    const ug = asm('urn', root, { title: "瓮", sub: `${U.w} 个红球和 ${U.b} 个黑球；不放回抽取 6 个` });
    part(ug, box(4.1, 3.3, 0.08, 0.04), { pal: 'board', tone: 'lo', name: "瓮", pos: [x0 - 5.95, 3.7, -0.3] });
    const balls = Array.from({ length: U.w + U.b }, (_, i) => ball(ug, 0.28, i < U.w ? 'red' : 'ink', i < U.w ? "一个红球" : "一个黑球"));
    const slot = j => V(x0 - 7.4 + j * 0.72, 1.1, 0);
    labels.push(mark('drawn', () => slot(0).add(V(-0.2, -0.7, 0)), 'board'));
    const B = pmfBoard(root, labels, { at: [x0 - 0.6, 0.3, 0], xs: M.HKS, ymax: 0.4, unit: [1.05, 13], grid: 0.05, tick: 0.1, xName: "<i>k</i>，抽到的红球数", yName: 'P(<i>X</i> = <i>k</i>)' });
    const hg = asm('hpmf', root, { title: 'HGeom(8, 12, 6)', sub: "不放回：C(8, k) C(12, 6 − k) / C(20, 6)" });
    const bg = asm('bpmf', root, { title: 'Bin(6, 0.4)', sub: "同样的抽取，但放回" });
    bars(B, hg, 7, { pal: 'red', opacity: 1, name: "超几何分布" }).set(M.HKS.map(k => [B.vx(k) - 0.4, B.vx(k) + 0.02, M.HPMF[k]]));
    bars(B, bg, 7, { pal: 'blue', opacity: 1, name: "二项分布" }).set(M.HKS.map(k => [B.vx(k) + 0.04, B.vx(k) + 0.4, M.BPMF[k]]));
    labels.push(small(`<span style="color:${COLOR.red}">■</span> 不放回&ensp;<span style="color:${COLOR.blue}">■</span> 放回`, () => B.P(3.5, 0.4).add(V(0, 0.55, 0))));
    const marker = ball(hg, 0.16, 'ink', "这次抽取的 X");
    let di = 0, st = 0;
    labels.push(live(() => slot(3).add(V(0, -1.35, 0)), () => `第 ${di + 1} 次抽取：${Math.min(st, U.n)} 个中有 ${M.redOf(M.ORDERS[di].slice(0, Math.min(st, U.n)))} 个红球`, 'board'));
    ups.push(s => {
      const c = M.clk(s, 'hyper'); di = M.drawIdx(c); st = M.drawStep(c);
      const ord = M.ORDERS[di], u = M.smooth(((c % U.each) / U.each) / 0.6);
      balls.forEach((m, i) => { const j = ord.indexOf(i); m.position.copy(j >= 0 && j < st ? slot(j) : j === st && st < U.n ? cellAt(i).lerp(slot(j), u) : cellAt(i)); });
      const k = M.redOf(ord.slice(0, Math.min(st, U.n)));
      marker.visible = st > U.n; marker.position.copy(B.P(B.vx(k) - 0.19, M.HPMF[k], 0.1)).add(V(0, 0.3, 0));
    });
  }

  // ---------- 3.4 the negative binomial: failures before the 3rd success ----------
  {
    const x0 = ST.nbin, P = M.NB;
    const B = pmfBoard(root, labels, { at: [x0 - 5.4, -0.4, 0], xs: M.NKS, ymax: 0.16, unit: [0.64, 30], grid: 0.02, tick: 0.04, xName: "<i>x</i>，第 3 次成功之前的失败次数", yName: 'P(<i>X</i> = <i>x</i>)' });
    const ng = asm('nbars', root, { title: 'NBin(3, 0.4)', sub: "P(X = x) = C(x + 2, 2)(0.4)³(0.6)ˣ" });
    bars(B, ng, P.show, { pal: 'blue', opacity: 1, name: 'P(X = x)' }).set(M.NPMF.map((p, k) => [B.vx(k) - 0.34, B.vx(k) + 0.34, p]));
    const mg = asm('nmean', root, { title: "均值 r(1 − p)/p", sub: `平均 ${M.NB_MU.toFixed(1)} 次失败` });
    setRod(rod(mg, { r: 0.035, pal: 'red', name: 'E(X)' }), B.P(B.vx(M.NB_MU), 0, 0.25), B.P(B.vx(M.NB_MU), 0.15, 0.25));
    labels.push(mark(`E(<i>X</i>) = ${M.NB_MU.toFixed(1)}`, () => B.P(B.vx(M.NB_MU), 0.15).add(V(0.9, 0.2, 0)), "vec red"));
    // one run: trials in a row until the 3rd success
    const tg = asm('trials', root, { title: "一次试验", sub: "直到第 3 次成功的试验：红色表示成功，白色表示失败" });
    const cube = box(0.5, 0.5, 0.5, 0.05), tx = j => B.P(0, 0.16).x + 0.4 + j * 0.62;
    const cells = Array.from({ length: P.show + P.r }, (_, j) => [part(tg, cube, { pal: 'paper', tone: 'mid', name: "一次失败", pos: [tx(j), 6.4, 0] }), part(tg, cube, { pal: 'red', tone: 'mid', name: "一次成功", pos: [tx(j), 6.4, 0] })]);
    cells.flat().forEach(m => { m.userData.home = null; });
    const land = ball(tg, 0.15, 'ink', "这次试验的 X");
    let g = { i: 0, open: 1, done: false };
    labels.push(live(() => V(tx(0) - 0.3, 7.25, 0), () => { const t = M.RUNS[g.i]; return `第 ${g.i + 1} 次试验:${g.done ? `第 3 次成功之前有 ${t.length - P.r} 次失败` : `第 ${g.open} 次试验……`}`; }, 'board'));
    ups.push(s => {
      g = M.nbAt(M.clk(s, 'nbin'));
      const t = M.RUNS[g.i];
      cells.forEach(([fl, sc], j) => { fl.visible = j < g.open && !t[j]; sc.visible = j < g.open && !!t[j]; });
      land.visible = g.done; const x = t.length - P.r;
      land.position.copy(B.P(B.vx(x), M.NPMF[x], 0.1)).add(V(0, 0.25, 0));
    });
  }

  // ---------- 3.5 the Poisson: 200 corps-years of horse-kick deaths, against Pois(0.61) ----------
  {
    const x0 = ST.poisson, K = M.KICKS;
    const B = pmfBoard(root, labels, { at: [x0 - 8.0, 0.2, 0], xs: K.deaths, ymax: 120, unit: [1.25, 0.046], grid: 10, tick: 20, xName: "一个军团年中的死亡人数", yName: 'corps-years' });
    const dg = asm('data', root, { title: "数据", sub: "10 个普鲁士军团 20 年里被马踢死的人数：共 200 个军团年" });
    const db = bars(B, dg, 5, { pal: 'blue', opacity: 1, name: "军团年" });
    const eg = asm('expected', root, { title: "泊松，λ = 0.61", sub: "200 × e^(−0.61) 0.61ᵏ / k!：泊松模型预期的计数" });
    M.EXPECT.forEach((e, k) => setRod(rod(eg, { r: 0.05, pal: 'red', name: `期望值，${k} 人死亡` }), B.P(B.vx(k) - 0.45, e, 0.25), B.P(B.vx(k) + 0.45, e, 0.25)));
    let n = 0, cnt = [0, 0, 0, 0, 0];
    labels.push(...K.deaths.map(k => live(() => B.P(B.vx(k), Math.max(cnt[k], M.EXPECT[k])).add(V(0, 0.4, 0)), () => `<span style="font-size:12px">${cnt[k]}&ensp;<span style="color:${COLOR.red}">${M.EXPECT[k].toFixed(1)}</span></span>`)));
    // the 200 corps-years: a tile each, darker for more deaths
    const gg = asm('grid', root, { title: "军团年", sub: "每个军团每年一块方砖：白色表示无，灰色表示一人，蓝色表示两人，红色表示三人或四人" });
    const tile = box(0.36, 0.36, 0.08, 0.02), at = i => V(x0 + 0.4 + (i % 20) * 0.4, 5.6 - Math.floor(i / 20) * 0.4, 0);
    const tiles = M.YEARS.map((d, i) => { const m = part(gg, tile, { pal: ['paper', 'dark', 'blue', 'red', 'red'][d], tone: d ? 'mid' : 'lo', name: `死亡人数：${d}`, pos: [at(i).x, at(i).y, 0] }); m.userData.home = null; return m; });
    labels.push(small("20 年 →", () => at(10).add(V(0, 0.45, 0))), small("10 个军团", () => at(180).add(V(-0.9, 1.8, 0))),
      live(() => at(190).add(V(0, -0.75, 0)), () => `${n} 个军团年，${M.YEARS.slice(0, n).reduce((a, b) => a + b, 0)} 人死亡`, 'board'));
    ups.push(s => {
      n = M.kickN(M.clk(s, 'poisson')); cnt = M.countsAt(n);
      db.set(K.deaths.map(k => [B.vx(k) - 0.38, B.vx(k) + 0.38, cnt[k]]));
      tiles.forEach((m, i) => { m.visible = i < n; });
    });
  }

  // ---------- 3.6 linearity: 10 hats handed back at random; the number of matches averages 1 ----------
  {
    const x0 = ST.hats, N = M.HATS.n, px = i => x0 - 7.6 + i * 0.86;
    const pg = asm('people', root, { title: "十个人", sub: "每人寄存了一顶帽子；帽子被随机还回" });
    for (let i = 0; i < N; i++) { part(pg, new THREE.CylinderGeometry(0.2, 0.3, 0.9, 20), { pal: 'paper', tone: 'mid', name: `第 ${i + 1} 个人`, pos: [px(i), 2.0, 0] }); ball(pg, 0.24, 'paper', `第 ${i + 1} 个人`).position.set(px(i), 2.75, 0); labels.push(small(`${i + 1}`, () => V(px(i), 1.25, 0))); }
    const hg = asm('hatsg', root, { title: "帽子", sub: "第 i 顶帽子给第 i 个人就是一次匹配（红色）；每个人匹配的概率是 1/10" });
    const hatGeo = new THREE.ConeGeometry(0.28, 0.42, 20);
    const hats = Array.from({ length: N }, (_, i) => [part(hg, hatGeo, { pal: 'ink', tone: 'mid', name: `帽子 ${i + 1}` }), part(hg, hatGeo, { pal: 'red', tone: 'hi', name: `帽子 ${i + 1}，匹配` })]);
    hats.flat().forEach(m => { m.userData.home = null; });
    const B = graphBoard(root, { at: [x0 + 1.4, 0.4, 0], x: [0, 120], y: [0, 3], unit: [0.055, 1.6], grid: [20, 0.5], ticks: [40, 1] });
    named(labels, B, { xName: 'rounds', yName: "平均匹配数" });
    const ag = asm('average', root, { title: "目前的平均值", sub: "E(matches) = 10 × 1/10 = 1，无论是否相关" });
    const avg = liveCurve(B, ag, { n: 240, r: 0.035, pal: 'ink', name: "平均匹配数" }), now = dot(ag, { r: 0.09, name: "此刻" });
    setRod(rod(ag, { r: 0.025, pal: 'red', name: "E = 1" }), B.P(0, 1, 0.02), B.P(120, 1, 0.02));
    let k = 0;
    labels.push(mark('1', () => B.P(120, 1).add(V(0.3, 0, 0)), "vec red"),
      live(() => V(px(4.5), 0.55, 0), () => `第 ${k + 1} 轮，匹配数：${M.matches(M.SHUF[k])}`, 'board'));
    ups.push(s => {
      const c = M.clk(s, 'hats'); k = M.roundIdx(c);
      const u = M.smooth(((c % M.HATS.each) / M.HATS.each) / 0.4), prev = M.SHUF[(k + M.HATS.rounds - 1) % M.HATS.rounds], cur = M.SHUF[k];
      // cur[i] = the hat person i gets back; hat h sits on person cur.indexOf(h)
      for (let h = 0; h < N; h++) {
        const x = px(prev.indexOf(h)) + (px(cur.indexOf(h)) - px(prev.indexOf(h))) * u, y = 3.2 + 0.6 * Math.sin(Math.PI * u), hit = cur.indexOf(h) === h && u > 0.98;
        hats[h].forEach((m, j) => { m.visible = j ? hit : !hit; m.position.set(x, y, 0); });
      }
      avg.set(x => M.meanSoFar(Math.min(Math.max(Math.floor(x), 0), k)), 0, Math.max(k, 0.5)); putAt(B, now, k, M.meanSoFar(k), 0.08);
    });
  }

  // ---------- 3.7 variance: a die's PMF, its mean, and the squared distances (x − μ)² as squares ----------
  {
    const x0 = ST.spread, S = 0.62;
    const B = pmfBoard(root, labels, { at: [x0 - 7.8, 1.6, 0], xs: M.DIE, ymax: 0.25, unit: [0.9, 16], grid: 0.05, tick: 0.05, xName: "<i>x</i>，一次掷骰", yName: 'P(<i>X</i> = <i>x</i>)' });
    const dg = asm('die', root, { title: "一个均匀的骰子", sub: "每个面 1/6" });
    bars(B, dg, 6, { pal: 'blue', opacity: 1, name: 'P(X = x)' }).set(M.DIE.map(x => [B.vx(x) - 0.35, B.vx(x) + 0.35, 1 / 6]));
    const mg = asm('dmean', root, { title: "μ = 3.5", sub: "平衡点" });
    wedge(mg, 'red', 'μ').position.copy(B.P(B.vx(M.D_MU), 0)).add(V(0, -0.42, 0.1));
    const sg = asm('dsd', root, { title: "σ = √(35/12)", sub: `${M.D_SD.toFixed(3)}：到均值的典型距离` });
    bracket(sg, 'ink', "μ ± σ").set(B.P(B.vx(M.D_MU - M.D_SD), 0.21, 0.2), B.P(B.vx(M.D_MU + M.D_SD), 0.21, 0.2));
    labels.push(mark(`μ = ${M.D_MU}`, () => B.P(B.vx(M.D_MU), 0).add(V(0, -1.0, 0)), "vec red"), mark(`σ = ${M.D_SD.toFixed(2)}`, () => B.P(B.vx(M.D_MU + M.D_SD), 0.21).add(V(0.8, 0, 0))));
    // the squares: side |x − μ|, area (x − μ)²; their average area is the variance
    const qg = asm('squares', root, { title: "距离的平方", sub: "每个面的 (x − μ)²；按 1/6 加权的平均值就是 Var(X) = 35/12" });
    const sq = M.DIE.map(x => { const d = Math.abs(x - M.D_MU); const m = part(qg, box(d * S, d * S, 0.1, 0.02), { pal: 'paper', tone: 'mid', name: `(${x} − 3.5)² = ${(d * d).toFixed(2)}` }); m.position.set(x0 + 0.6 + (x - 1) * 1.25, 1.6 + d * S / 2, 0); m.userData.home = null; return m; });
    const hi = M.DIE.map((x, i) => { const m = part(qg, box(Math.abs(x - M.D_MU) * S + 0.02, Math.abs(x - M.D_MU) * S + 0.02, 0.12, 0.02), { pal: 'red', tone: 'hi', name: `(${x} − 3.5)²` }); m.position.copy(sq[i].position); m.userData.home = null; return m; });
    labels.push(...M.DIE.map((x, i) => small(`${x}:&ensp;${((x - M.D_MU) ** 2).toFixed(2)}`, () => V(x0 + 0.6 + i * 1.25, 1.1, 0))),
      mark(`平均面积 = ${(M.D_VAR).toFixed(3)} = Var(<i>X</i>)`, () => V(x0 + 3.7, 4.3, 0), 'board'));
    let k = 0;
    ups.push(s => { k = M.faceAt(M.clk(s, 'spread')); hi.forEach((m, i) => { m.visible = i === k; }); sq.forEach((m, i) => { m.visible = i !== k; }); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
