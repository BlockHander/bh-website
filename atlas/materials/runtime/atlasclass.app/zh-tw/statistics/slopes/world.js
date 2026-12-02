// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the kit for every plot; points as small balls, bars as boxes, normal and t curves as tubes with
// shaded regions; the population's normal curves stand up out of the paper. Red marks the thing that matters.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, bars, region, V } from '../kit.js';
import { part, box, lines, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { model: 0, fan: 30, resid: 64, ci: 98, nul: 128, tdist: 154, choose: 182 };
const AXIS = COLOR.axis;

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const f = (v, d = 2) => (v < -1e-12 ? '−' : '') + Math.abs(v).toFixed(d);
// a thin dashed line between two world points
function dashed(parent, a, b, color = COLOR.mid) {
  const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.12, gapSize: 0.08 }));
  l.userData = { noEdge: true }; l.computeLineDistances(); parent.add(l);
  return l;
}
// axis lines along the bottom and the left of a board whose ranges leave out 0
const frame = (B, parent) => lines(parent, [...B.P(B.x0, B.y0, 0.003).toArray(), ...B.P(B.x1, B.y0, 0.003).toArray(), ...B.P(B.x0, B.y0, 0.003).toArray(), ...B.P(B.x0, B.y1, 0.003).toArray()], AXIS);
// numbers along the bottom edge only (for boards whose own axes would cut through the middle)
const xTicks = (B, vals, fmt = v => f(v, 0)) => vals.map(v => ({ cls: 'tick', html: fmt(v), at: () => B.P(v, B.y0).add(V(0.12, -0.22, 0)) }));
const ball = (parent, r, pal, name) => { const m = dot(parent, { r, pal, name, tone: 'mid' }); m.userData.home = null; return m; };
// a straight line y = a + b·x across the board's x range
const lineOn = (B, m, a, b, lift = 0.05) => setRod(m, B.P(B.x0, a + b * B.x0, lift), B.P(B.x1, a + b * B.x1, lift));

// up to n thin grey lines (earlier samples' fitted lines), set each frame: set([[A, B], …]) in world points
function linePool(parent, n, color = COLOR.lo) {
  const pos = new Float32Array(n * 6), geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = segs => { segs.slice(0, n).forEach(([a, b], k) => pos.set([a.x, a.y, a.z, b.x, b.y, b.z], k * 6)); geo.setDrawRange(0, 2 * Math.min(segs.length, n)); geo.attributes.position.needsUpdate = true; };
  return l;
}
const ends = (B, a, b, lift = 0.04) => [B.P(B.x0, a + b * B.x0, lift), B.P(B.x1, a + b * B.x1, lift)];

// a normal curve standing up out of the paper at x0: centre m, SD sd, peak H world units out of the board (+z)
function bell(B, parent, x0, m, sd, H, name) {
  const g = new THREE.Group(); parent.add(g);
  const lo = Math.max(B.y0, m - 3.3 * sd), hi = Math.min(B.y1, m + 3.3 * sd), n = 60, pts = [], pos = [];
  for (let i = 0; i <= n; i++) {
    const y = lo + (hi - lo) * i / n, z = H * Math.exp(-0.5 * ((y - m) / sd) ** 2);
    pts.push(B.P(x0, y, z + 0.02));
    pos.push(...B.P(x0, y, 0.02).toArray(), ...B.P(x0, y, z + 0.02).toArray());
  }
  part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.035, 16), { pal: 'blue', tone: 'hi', name });
  const geo = new THREE.BufferGeometry(), idx = [];
  for (let i = 0; i < n; i++) { const k = 2 * i; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
  geo.setIndex(idx); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
  const mat = shadeMat('blue', { opacity: 0.22 }).clone(); mat.side = THREE.DoubleSide; mat.depthWrite = false;
  const fill = new THREE.Mesh(geo, mat); fill.userData = { noEdge: true }; g.add(fill);
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const P = M.POP;
  const hoursBoard = x0 => {
    const B = graphBoard(root, { at: [x0, -P.Y[0] * 0.07, 0], x: P.X, y: P.Y, unit: [0.8, 0.07], grid: [1, 10], ticks: [2, 20] });
    frame(B, root);
    labels.push(...B.tickLabels({ xName: "讀書時數", yName: 'score', skipY: [100] }));
    return B;
  };

  // ---------- opener and 9.1: the population model, and one sample drawn from it ----------
  {
    const B = hoursBoard(ST.model - 4.2);
    const pl = asm('popline', root, { title: "母體迴歸直線", sub: "μ_y = α + βx:每個讀書時數下的平均分數" });
    lineOn(B, rod(pl, { r: 0.045, pal: 'ink', name: "μ_y = α + βx" }), P.alpha, P.beta);
    const bl = asm('bells', root, { title: "y 的分布", sub: "在每個 x 處,分數都服從以該直線為中心的常態分布,且 σ 相同" });
    const H = 1.5;
    for (const x of M.BELLS) {
      bell(B, bl, x, M.mu(x), P.sigma, H, `${x} 小時的分數`);
      putAt(B, dot(bl, { r: 0.07, pal: 'ink', name: `${x} 小時的 μ_y` }), x, M.mu(x), 0.05);
    }
    const sm = asm('sample', root, { title: "18 位學生的一個樣本", sub: "每個分數都取自其時數對應的常態曲線" });
    const pts = M.DATA.x.map(() => ball(sm, 0.11, 'ink', "學生"));
    const ft = asm('fit0', root, { title: "樣本的最小平方直線", sub: "ŷ = a + bx:對母體直線的估計" });
    const fl = rod(ft, { r: 0.04, pal: 'red', name: "ŷ = a + bx" });
    let t = 0;
    const done = () => M.drawn(M.N - 1, t) >= 1;
    labels.push(mark("μ<sub><i>y</i></sub> = α + β<i>x</i>", () => B.P(10.5, M.mu(10.5) + 4).add(V(0.2, 0.15, 0))),
      mark("<i>ŷ</i> = <i>a</i> + <i>bx</i>", () => done() ? B.P(10.5, M.yhat(10.5) - 6).add(V(0.25, 0, 0)) : null),
      mark('σ', () => B.P(9, M.mu(9) + P.sigma).add(V(0, 0, 0.6 * H + 0.15))));
    ups.push(s => {
      t = M.modelT(M.clk(s, 'model'));
      M.DATA.x.forEach((x, i) => {
        const u = M.drawn(i, t); pts[i].visible = u > 0;
        if (u > 0) putAt(B, pts[i], x, M.mu(x) + (M.DATA.y[i] - M.mu(x)) * u, 0.12);
      });
      fl.visible = done(); if (fl.visible) lineOn(B, fl, M.FIT.a, M.FIT.b, 0.07);
    });
  }

  // ---------- 9.1 repeated samples: fitted lines fan about the true line; their slopes pile up ----------
  {
    const B = hoursBoard(ST.fan - 9.6);
    lineOn(B, rod(root, { r: 0.04, pal: 'ink', name: "母體直線" }), P.alpha, P.beta, 0.04);
    const fg = asm('fan', root, { title: "重複抽樣", sub: "相同的 18 個時數,每次都是新的分數,每次都有新的配適直線" });
    const pts = M.DATA.x.map(() => ball(fg, 0.09, 'ink', "學生"));
    const now = rod(fg, { r: 0.04, pal: 'red', name: "這個樣本的直線" });
    const old = linePool(fg, 14);
    // the dotplot of b, and the sampling distribution N(β, σ_b) scaled to counts
    const D = graphBoard(root, { at: [ST.fan + 0.9 + 0.5 * 1.3, 0.6, 0], x: [-0.5, 5.5], y: [0, 16], unit: [1.3, 0.25], grid: [0.5, 2], ticks: [1, 4], axes: false });
    frame(D, root);
    const dg = asm('dotplot', root, { title: "樣本斜率 b", sub: "每個樣本一顆球:b 的抽樣分布" });
    const scale = M.NFAN * M.FAN_BIN;
    curve(D, dg, b => scale * M.normPdf(b, P.beta, M.SIGMA_B), -0.5, 5.5, { r: 0.03, pal: 'blue', name: "常態分布,平均數 β,標準差 σ_b" });
    const level = [], seen = {};
    const bin = b => Math.floor((b + 0.5) / M.FAN_BIN);
    M.FAN.forEach(s => { const k = bin(s.b); level.push(seen[k] = (seen[k] || 0) + 1); });
    const balls = M.FAN.map(() => ball(dg, 0.12, 'ink', "一個樣本斜率"));
    setRod(rod(dg, { r: 0.02, pal: 'ink', name: 'β' }), D.P(P.beta, 0, 0.02), D.P(P.beta, 15, 0.02));
    let k = 0;
    labels.push(...xTicks(D, [0, 1, 2, 3, 4, 5]), mark("樣本斜率 <i>b</i>", () => D.P(5.5, 0).add(V(0.3, -0.62, 0)), 'axis'),
      mark("β = " + P.beta, () => D.P(P.beta, 15.6)),
      live(() => D.P(-0.4, 14.8), () => `samples: ${k}`, 'board'));
    ups.push(s => {
      const t = M.fanT(M.clk(s, 'fan')); k = M.fanCount(t);
      const cur = M.FAN[Math.max(k - 1, 0)];
      M.DATA.x.forEach((x, i) => putAt(B, pts[i], x, cur.y[i], 0.1));
      lineOn(B, now, cur.a, cur.b, 0.08);
      old.set(M.FAN.slice(Math.max(k - 15, 0), Math.max(k - 1, 0)).map(q => ends(B, q.a, q.b)));
      balls.forEach((m, i) => {
        m.visible = i < k; if (!m.visible) return;
        const drop = 3 * (1 - M.smooth((t - M.fanAt(i)) / 0.35)), bb = M.FAN[i].b, c = -0.5 + (bin(bb) + 0.5) * M.FAN_BIN;
        m.position.copy(D.P(c, level[i] - 0.5 + drop, 0.13));
        m.material = shadeMat(i === k - 1 ? 'red' : 'ink');
      });
    });
  }

  // ---------- 9.2 the fitted line, its residuals, the residual plot and the histogram of residuals ----------
  {
    const B = hoursBoard(ST.resid - 14);
    const fg = asm('fit', root, { title: "最小平方直線", sub: `ŷ = ${f(M.OUT.a, 3)} + ${f(M.OUT.b, 3)}x,取自電腦輸出` });
    lineOn(B, rod(fg, { r: 0.045, pal: 'red', name: "ŷ = a + bx" }), M.FIT.a, M.FIT.b, 0.06);
    const sg = asm('data', root, { title: "樣品", sub: "18 位學生:讀書時數與測驗分數" });
    M.DATA.x.forEach((x, i) => putAt(B, dot(sg, { r: 0.1, pal: 'ink', name: `${x} 小時,${M.DATA.y[i]}` }), x, M.DATA.y[i], 0.12));
    const rg = asm('resids', root, { title: "殘差", sub: "y − ŷ:每個點在直線上方或下方的距離" });
    const sticks = M.DATA.x.map(() => rod(rg, { r: 0.025, pal: 'blue', name: "殘差" }));

    const R = graphBoard(root, { at: [ST.resid - 3.4, 2.5, 0], x: [0, 10.5], y: [-25, 25], unit: [0.6, 0.09], grid: [1, 5], ticks: [2, 10] });
    const pg = asm('residplot', root, { title: "殘差圖", sub: "殘差對 x 作圖:沒有曲線,也沒有喇叭形,所以直線與 σ 都適用" });
    const rdots = M.DATA.x.map(() => ball(pg, 0.11, 'ink', "殘差"));
    const H = graphBoard(root, { at: [ST.resid + 7.6, 0.25, 0], x: [-25, 25], y: [0, 8], unit: [0.13, 0.5], grid: [5, 1], ticks: [10, 2], axes: false });
    frame(H, root);
    const hg = asm('hist', root, { title: "殘差的直方圖", sub: "大致對稱,只有一個峰:夠接近常態" });
    const hb = bars(H, hg, M.HIST.length, { pal: 'blue', name: "殘差", depth: 0.3 });
    labels.push(...R.tickLabels({ xName: 'hours', yName: 'residual' }), ...xTicks(H, [-20, -10, 0, 10, 20]),
      ...[2, 4, 6, 8].map(c => ({ cls: 'tick', html: `${c}`, at: () => H.P(-25, c).add(V(-0.1, 0, 0)) })),
      mark('residual', () => H.P(25, 0).add(V(0.15, -0.62, 0)), 'axis'), mark('count', () => H.P(-25, 8).add(V(0.25, 0.3, 0)), 'axis'),
      mark("<i>ŷ</i> = <i>a</i> + <i>bx</i>", () => B.P(10.5, M.yhat(10.5) - 7).add(V(0.25, 0, 0))));
    let n = 0;
    ups.push(s => {
      const t = M.residT(M.clk(s, 'resid')); n = Math.min(Math.floor(t / M.RES_RUN.each) + 1, M.N);
      M.DATA.x.forEach((x, i) => {
        const on = i < n; sticks[i].visible = rdots[i].visible = on;
        if (!on) return;
        setRod(sticks[i], B.P(x, M.yhat(x), 0.09), B.P(x, M.DATA.y[i], 0.09));
        putAt(R, rdots[i], x, M.RES[i], 0.1);
      });
      hb.set(M.HIST.map(([a, b]) => [a, b, M.RES.slice(0, n).filter(r => r >= a && r < b).length]));
    });
  }

  // ---------- 9.2–9.3 the interval for β, against 0 and a claimed value; and 25 intervals from 25 samples ----------
  {
    const B = graphBoard(root, { at: [ST.ci - 9.4 + 1.5 * 1.1, 0.6, 0], x: [-1.5, 6], y: [-0.14, 0.55], unit: [1.1, 6], grid: [0.5, 0.1], ticks: [1, 0.1], axes: false });
    lines(root, [...B.P(-1.5, 0, 0.003).toArray(), ...B.P(6, 0, 0.003).toArray()], AXIS);
    const sd = asm('sampdist', root, { title: "β 可能在哪裡", sub: "以 b 為中心的 t 曲線,離散程度 SE_b,df = n − 2" });
    const dens = x => M.tPdf((x - M.OUT.b) / M.OUT.seB, M.DF) / M.OUT.seB;
    curve(B, sd, dens, -1.5, 6, { r: 0.03, pal: 'ink', name: "b ± t·SE_b" });
    const shade = region(B, sd, { pal: 'red', opacity: 0.3, name: "中間的信賴水準 C" });
    const ig = asm('interval', root, { title: "信賴區間", sub: "b ± t*·SE_b" });
    const bar = rod(ig, { r: 0.055, pal: 'red', name: "區間" }), ends = [0, 1].map(() => ball(ig, 0.1, 'red', "端點"));
    putAt(B, dot(ig, { r: 0.13, pal: 'ink', name: 'b' }), M.OUT.b, -0.07, 0.1);
    const cg = asm('claims', root, { title: "用來檢定的數值", sub: `0(沒有線性關係)與 ${M.CLAIM}(一項宣稱)` });
    for (const v of [0, M.CLAIM]) setRod(rod(cg, { r: 0.025, pal: 'blue', name: v ? "宣稱的內容" : "沒有關係" }), B.P(v, -0.13, 0.05), B.P(v, 0.5, 0.05));
    let I = M.CI95;
    labels.push(...xTicks(B, [-1, 0, 1, 2, 3, 4, 5, 6]),
      mark("斜率 β(分/小時)", () => B.P(6, -0.14).add(V(0.3, -0.5, 0)), 'axis'),
      mark("<i>b</i>", () => B.P(M.OUT.b, -0.07).add(V(0, -0.35, 0))),
      mark('0', () => B.P(0, 0.5).add(V(0, 0.25, 0))), mark(`claim: ${M.CLAIM}`, () => B.P(M.CLAIM, 0.5).add(V(0, 0.25, 0))),
      live(() => B.P(-1.5, 0.55).add(V(0, 0.55, 0)), () => `${(100 * I.C).toFixed(0)}% 區間:${f(I.lo, 2)} 到 ${f(I.hi, 2)}`, 'board'));

    const S = graphBoard(root, { at: [ST.ci + 0.4 + 1.5 * 0.7, 0.6, 0], x: [-1.5, 6], y: [0, 26], unit: [0.7, 0.16], grid: [0.5, 0], ticks: [1, 5], axes: false });
    frame(S, root);
    const kg = asm('stack', root, { title: "25 個樣本,25 個區間", sub: `約有 95% 涵蓋 β;此處為 ${M.NSTACK} 個中的 ${M.NSTACK - M.MISSES} 個` });
    setRod(rod(kg, { r: 0.025, pal: 'ink', name: 'β' }), S.P(P.beta, 0, 0.03), S.P(P.beta, 26, 0.03));
    const ivs = M.STACK.map((iv, i) => { const m = rod(kg, { r: 0.022, pal: iv.hit ? 'dark' : 'red', name: iv.hit ? "涵蓋 β" : "未涵蓋 β" }); setRod(m, S.P(iv.lo, i + 1, 0.07), S.P(iv.hi, i + 1, 0.07)); return m; });
    const cs = M.STACK.map((iv, i) => { const m = dot(kg, { r: 0.06, pal: iv.hit ? 'ink' : 'red', name: 'b' }); putAt(S, m, iv.b, i + 1, 0.08); return m; });
    let shown = 0;
    labels.push(...xTicks(S, [0, 2, 4, 6]), mark("β = " + P.beta, () => S.P(P.beta, 26).add(V(0, 0.3, 0))),
      live(() => S.P(-1.5, 26).add(V(0, 0.75, 0)), () => `未涵蓋 β:${shown} 個中的 ${M.STACK.slice(0, shown).filter(s => !s.hit).length} 個`, 'board'));
    ups.push(s => {
      I = M.interval(M.ciC(s));
      shade.set(() => 0, dens, I.lo, I.hi);
      setRod(bar, B.P(I.lo, -0.07, 0.1), B.P(I.hi, -0.07, 0.1)); putAt(B, ends[0], I.lo, -0.07, 0.1); putAt(B, ends[1], I.hi, -0.07, 0.1);
      const t = M.stackT(M.clk(s, 'stack')); shown = Math.min(Math.floor(t / M.STACK_RUN.each) + 1, M.NSTACK);
      ivs.forEach((m, i) => { m.visible = cs[i].visible = i < shown; });
    });
  }

  // ---------- 9.4 the world of H₀: a flat true line; fitted lines from samples drawn there, against ours ----------
  {
    const B = hoursBoard(ST.nul - 4.2);
    const ng = asm('nullfan', root, { title: "若 H₀ 為真", sub: "β = 0:從水平線抽出的樣本,以及它們的配適直線" });
    lineOn(B, rod(ng, { r: 0.04, pal: 'ink', name: "β = 0" }), M.FIT.my, 0, 0.04);
    const ls = linePool(ng, M.NULL_LINES);
    const og = asm('ours', root, { title: "我們樣本的直線", sub: `斜率 ${f(M.OUT.b, 3)}:比幾乎所有虛無直線都更陡` });
    lineOn(B, rod(og, { r: 0.045, pal: 'red', name: "我們的 ŷ" }), M.FIT.a, M.FIT.b, 0.08);
    M.DATA.x.forEach((x, i) => putAt(B, dot(og, { r: 0.1, pal: 'ink', name: "學生" }), x, M.DATA.y[i], 0.1));
    let n = 0;
    labels.push(mark("β = 0", () => B.P(10.5, M.FIT.my).add(V(0.5, 0, 0))), mark('ours', () => B.P(10.5, M.yhat(10.5)).add(V(0.45, 0, 0))),
      live(() => B.P(0.3, 96), () => `虛無樣本:${n} &ensp; 與我們一樣陡:${M.NULLS.slice(0, n).filter(s => Math.abs(s.b) >= M.OUT.b).length}`, 'board'));
    ups.push(s => {
      const t = M.nullT(M.clk(s, 'nul')); n = Math.min(Math.floor(t / M.NULL_RUN.each) + 1, M.NNULL);
      ls.set(M.NULLS.slice(Math.max(n - M.NULL_LINES, 0), n).map(q => ends(B, q.a, q.b)));
    });
  }

  // ---------- 9.5 the t distribution, df = n − 2: the null samples' t values pile up; the tails beyond ours are P ----------
  {
    const B = graphBoard(root, { at: [ST.tdist, 0, 0], x: [-4.5, 4.5], y: [0, 26], unit: [1.1, 0.18], grid: [0.5, 0], ticks: [1, 5], axes: false });
    frame(B, root);
    const scale = M.NNULL * M.T_BIN, dens = t => scale * M.tPdf(t, M.DF);
    const cg = asm('tcurve', root, { title: `t 分布,df = ${M.DF}`, sub: "當 β = 0 時,t = b/SE_b 如何變動" });
    curve(B, cg, dens, -4.5, 4.5, { r: 0.035, pal: 'ink', name: `t,df = ${M.DF}` });
    const pg = asm('pvalue', root, { title: "P 值", sub: `±${M.OUT.t} 之外的面積:雙尾` });
    for (const sg of [1, -1]) region(B, pg, { pal: 'red', opacity: 0.45, name: "尾翼" }).set(() => 0, dens, sg > 0 ? M.T_OBS : -4.5, sg > 0 ? 4.5 : -M.T_OBS);
    const tg = asm('tstat', root, { title: "我們的 t 統計量", sub: `輸出中的 T = ${M.OUT.t}:b 除以 SE_b` });
    setRod(rod(tg, { r: 0.035, pal: 'red', name: 't' }), B.P(M.T_OBS, 0, 0.06), B.P(M.T_OBS, 12, 0.06));
    setRod(rod(tg, { r: 0.02, pal: 'dark', name: "−t" }), B.P(-M.T_OBS, 0, 0.06), B.P(-M.T_OBS, 12, 0.06));
    const dg = asm('nullts', root, { title: "虛無假設下各樣本的 t 值", sub: `從水平線抽出的 ${M.NNULL} 個樣本:${M.NULL_EXTREME} 個與我們一樣偏離中心` });
    const level = [], seen = {}, bin = t => Math.floor((t + 4.5) / M.T_BIN);
    M.NULLS.forEach(s => { const k = bin(s.t); level.push(seen[k] = (seen[k] || 0) + 1); });
    const balls = M.NULLS.map(s => ball(dg, 0.085, Math.abs(s.t) >= M.T_OBS ? 'red' : 'dark', "一個虛無假設下的 t"));
    let n = 0;
    labels.push(...xTicks(B, [-4, -3, -2, -1, 0, 1, 2, 3, 4]), mark("<i>t</i>", () => B.P(4.5, 0).add(V(0.3, -0.25, 0)), 'axis'),
      mark(`<i>t</i> = ${M.OUT.t}`, () => B.P(M.T_OBS, 12).add(V(0, 0.3, 0))), mark(`−${M.OUT.t}`, () => B.P(-M.T_OBS, 12).add(V(0, 0.3, 0))),
      mark(`<i>P</i> = ${M.OUT.p.toFixed(3)}`, () => B.P(3.4, 3.2)),
      live(() => B.P(-4.4, 24), () => `虛無樣本:${n} &ensp; |<i>t</i>| ≥ ${M.OUT.t}:${M.NULLS.slice(0, n).filter(s => Math.abs(s.t) >= M.T_OBS).length}`, 'board'));
    ups.push(s => {
      const t = M.nullT(M.clk(s, 'tdist')); n = Math.min(Math.floor(t / M.NULL_RUN.each) + 1, M.NNULL);
      balls.forEach((m, i) => {
        m.visible = i < n; if (!m.visible) return;
        const c = -4.5 + (bin(M.NULLS[i].t) + 0.5) * M.T_BIN, drop = 4 * (1 - M.smooth((t - i * M.NULL_RUN.each) / 0.3));
        m.position.copy(B.P(c, level[i] - 0.5 + drop, 0.1));
      });
    });
  }

  // ---------- 9.6 which procedure? a question at the top, nine procedures below; the one that fits steps out ----------
  {
    const W = 3.1, Hh = 1.15, gap = 0.3, top = 5.2;
    const qg = asm('question', root, { title: "問題", sub: "測量的是什麼、有幾個樣本、是估計還是檢定" });
    part(qg, box(3 * W + 2 * gap, 1.0, 0.2, 0.04), { pal: 'paper', tone: 'lo', pos: [ST.choose, top, 0], name: "問題" });
    const pk = asm('pick', root, { title: "推論方法", sub: "符合題意的那一個會向前出現" });
    const cards = M.PROCS.map((_, i) => {
      const c = V(ST.choose + (i % 3 - 1) * (W + gap), top - 1.6 - Math.floor(i / 3) * (Hh + gap), 0);
      const m = part(pk, box(W, Hh, 0.3, 0.05), { pal: 'paper', tone: 'lo', pos: [c.x, c.y, 0], name: M.PROCS[i][0] }); m.userData.home = null;
      const bar = part(pk, box(W - 0.3, 0.1, 0.05, 0.02), { pal: 'red', tone: 'hi', pos: [c.x, c.y - 0.38, 0.2], name: "選出的" }); bar.userData.home = null;
      return { m, bar, c };
    });
    const heads = ['categorical', 'quantitative', 'relationships'];
    let k = 0;
    labels.push(live(() => V(ST.choose - 1.5 * W - gap + 0.25, top, 0.15), () => M.CASES[k][0], 'board'),
      ...M.PROCS.map(([a, b], i) => live(() => cards[i].c.clone().add(V(-W / 2 + 0.2, 0.08, 0.25 + cards[i].m.position.z)), () => `<b>${a}</b><br><span style="font-size:13px">${b}</span>`, 'board')),
      ...heads.map((h, r) => mark(h, () => V(ST.choose + 1.5 * W + gap + 0.3, top - 1.6 - r * (Hh + gap), 0), 'board')));
    ups.push(s => {
      const c = M.clk(s, 'choose'); k = M.caseAt(c);
      const u = M.smooth(((c % M.CASE_EACH) - 0.6) / 0.5);
      cards.forEach((o, i) => {
        const on = i === M.CASES[k][1], z = on ? 0.6 * u : 0;
        o.m.position.set(o.c.x, o.c.y, z); o.bar.position.set(o.c.x, o.c.y - 0.38, z + 0.17);
        o.bar.visible = on && u > 0.05;
      });
    });
  }

  return { labels, update: s => { for (const fn of ups) fn(s); } };
}
