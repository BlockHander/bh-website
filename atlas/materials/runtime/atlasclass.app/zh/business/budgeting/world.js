// The figure for Personal goals, budgeting, and investing: one scene per idea along +x, the camera flying between them.
// Most scenes are graph paper from the calculus kit; the rest are plinths and pawns. Colour code:
//   red   what the page is about: the tax being explained, the taxes withheld, saving, the claims a pool pays, the
//         high-deductible plan, the payday loan, the 30-year mortgage, the early saver, the real return, stocks
//   blue  the second thing: Medicare beside Social Security, the average rate beside the marginal, pretax deductions,
//         wants, the premiums pooled, what a policy covers, the low-deductible plan, the 15-year mortgage, the later
//         saver, insured assets, bonds
//   dark/paper/ink  the rest: gross and net pay, needs, the column of a schedule
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, region, putAt, V } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { taxes: 0, fica: 30, brackets: 60, credits: 90, stub: 120, budget: 150, pool: 180, policies: 212, deduct: 244, fraud: 274, house: 304, retire: 334, assets: 364, compound: 394, drag: 424, mix: 454 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const usd = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usd0 = v => '$' + Math.round(v).toLocaleString('en-US');
const k$ = v => `$${Math.round(v / 1000)}k`;
const pc = (v, n = 1) => `${+(v * 100).toFixed(n)}%`;
const { smooth, env } = M;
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
const moved = m => { m.userData.home = null; return m; };
// a block standing out of a board, from (xa, ya) to (xb, yb) in the board's units: bars, stacks and waterfalls
const CUBE = new THREE.BoxGeometry(1, 1, 1);
function slab(parent, pal, name, { tone = 'mid', opacity = 1, depth = 0.22 } = {}) {
  const m = part(parent, CUBE, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; m.visible = false;
  m.put = (B, xa, xb, ya, yb, z = 0) => {
    const w = (xb - xa) * B.ux, h = (yb - ya) * B.uy;
    m.visible = w > 1e-3 && h > 1e-3;
    if (!m.visible) return;
    m.scale.set(Math.max(w - 0.012, 0.005), h, depth); m.position.copy(B.P((xa + xb) / 2, (ya + yb) / 2, depth / 2 + z));
  };
  return m;
}
const axes = (B, xName, yName, note, o = {}) => [...B.tickLabels({ xName, yName, skipY: [B.y1], ...o }), ...(note ? [mark(note, () => B.P((B.x0 + B.x1) / 2, B.y0).add(V(0, -1.15, 0)), 'tick')] : [])];
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 5.1 the taxes an individual pays: five plinths, the turn's tax lifted in red ----------
  {
    const X = ST.taxes, n = M.TAXES.length, xs = i => X + (i - (n - 1) / 2) * 1.75, top = -0.6;
    M.TAXES.forEach((t, i) => {
      const g = asm(`tx-${t.k}`, root, { title: t.name, sub: `关于 ${t.on}` });
      part(g, box(1.5, 1.4, 1.3, 0.06), { pal: 'paper', tone: 'mid', name: `${t.name.toLowerCase()} 针对的是什么：${t.on}`, pos: [xs(i), top - 0.7, 0] });
      part(g, box(1.5, 0.32, 1.3, 0.04), { pal: 'dark', tone: 'mid', name: t.name, pos: [xs(i), top + 0.16, 0], ex: [0, 0.6, 0] });
      labels.push(mark(`<b>${t.name}</b>`, () => V(xs(i), top - 1.75 - (i % 2) * 0.4, 0.7)));
    });
    const now = asm('taxnow', root, { title: "轮到的税", sub: "谁来收，针对什么收" });
    const red = moved(part(now, box(1.56, 0.36, 1.36, 0.04), { pal: 'red', tone: 'hi', name: "正在解释的税" }));
    let t = M.taxesAt(0);
    const eg = k => ({ income: `每份薪水代扣 ${usd0(M.FEDW)}`, gains: `长期税率 ${M.LTCG.join(', ')}%`, payroll: `工资的 ${pc(M.FICA_EMP, 2)}，配缴`,
      property: `${usd0(M.PROP.value)} × ${pc(M.PROP.rate)} = 每年 ${usd0(M.PROP_TAX)}`, sales: `${usd(M.SALES.price)} × ${pc(M.SALES.rate)} = ${usd(M.SALES_TAX)}` })[k];
    labels.push(live(() => V(X, 2.5, 0), () => `<b>${M.TAXES[t.k].name}</b>，对 ${M.TAXES[t.k].on}：<br>${M.TAXES[t.k].who}`, 'board'),
      live(() => V(xs(t.k), top + 0.75 + 1.3 * env(t.v), 0.75), () => eg(M.TAXES[t.k].k), "vec red"));
    ups.push(s => { t = M.taxesAt(M.clk(s, 'taxes')); red.position.set(xs(t.k), top + 0.16 + 1.3 * env(t.v), 0); red.visible = env(t.v) > 0.02; });
  }

  // ---------- 5.1 payroll taxes: Social Security and Medicare, the employee's, the employer's, the self-employed's ----------
  {
    const B = board(root, ST.fica - 3.3, -2.7, [0, 3], [0, 16], [2.2, 0.33], [0, 1], [10, 2]);
    const ss = asm('ss', root, { title: "社会保障", sub: `雇员 ${pc(M.FICA.ss)}，雇主 ${pc(M.FICA.ss)}，直到工资上限` });
    const md = asm('med', root, { title: "医疗保险", sub: `双方各 ${pc(M.FICA.med, 2)}，按全部工资` });
    const cols = M.FICA_COLS.map(([who], i) => [slab(ss, 'red', `社会保障：${who}`), slab(md, 'blue', `Medicare: ${who}`)]);
    guide(root, COLOR.lo).set(B.P(0, M.FICA_EMP * 100, 0.03), B.P(3, M.FICA_EMP * 100, 0.03));
    const g = [0, 0, 0];
    labels.push(...axes(B, '', '%', '', { xTicks: false }),
      mark(pc(M.FICA_EMP, 2), () => B.P(3, M.FICA_EMP * 100).add(V(0.45, 0, 0)), 'tick'),
      mark("工资税，占工资的百分比（FICA）", () => B.P(1.5, 16).add(V(0, 0.45, 0)), 'board'),
      ...M.FICA_COLS.flatMap(([who, a, b], i) => [mark(who, () => B.P(i + 0.5, 0).add(V(0, -0.35, 0)), 'tick'),
        live(() => g[i] > 0.9 ? B.P(i + 0.5, (a + b) * 100).add(V(0, 0.35, 0.3)) : null, () => pc(a + b, 2), 'vec'),
        live(() => g[i] > 0.9 ? B.P(i + 0.8, a * 50).add(V(0.5, 0, 0.3)) : null, () => pc(a, 1), "vec red"),
        live(() => g[i] > 0.9 ? B.P(i + 0.8, a * 100 + b * 50).add(V(0.55, 0, 0.3)) : null, () => pc(b, 2), "vec blue")]));
    ups.push(s => M.FICA_COLS.forEach(([, a, b], i) => {
      g[i] = M.ficaG(M.clk(s, 'fica'), i);
      cols[i][0].put(B, i + 0.2, i + 0.8, 0, a * 100 * g[i]); cols[i][1].put(B, i + 0.2, i + 0.8, a * 100 * g[i], (a + b) * 100 * g[i]);
    }));
  }

  // ---------- 5.1 a progressive tax: the marginal rate as steps; the tax as the area under them; the average rate ----------
  {
    const B = board(root, ST.brackets - 3.5, -2.7, [0, 140], [0, 30], [0.05, 0.18], [10, 5], [20, 10]);
    const mg = asm('marg', root, { title: "边际税率", sub: "下一美元适用的税率，一个税级一个税级" });
    const ends = M.BRACKETS.map(([lo], i) => [lo / 1000, i + 1 < M.BRACKETS.length ? M.BRACKETS[i + 1][0] / 1000 : 140]);
    M.BRACKETS.forEach(([, r], i) => { setRod(rod(mg, { r: 0.05, pal: 'red', name: `${pc(r, 0)} 档` }), B.P(ends[i][0], r * 100, 0.06), B.P(ends[i][1], r * 100, 0.06)); });
    ends.slice(1).forEach(([a], i) => guide(mg, COLOR.lo).set(B.P(a, M.BRACKETS[i][1] * 100, 0.04), B.P(a, M.BRACKETS[i + 1][1] * 100, 0.04)));
    const av = asm('avg', root, { title: "平均税率", sub: "总税额 ÷ 应税收入：始终低于所缴的最高税率" });
    curve(B, av, x => M.avgRate(x * 1000) * 100, 0.5, 140, { r: 0.045, pal: 'blue', name: "平均税率" });
    const ar = asm('taxarea', root, { title: "应缴税额", sub: "每个税级的税率乘以落在其中的收入：台阶下方的面积" });
    const area = region(B, ar, { pal: 'red', opacity: 0.22, name: "应纳税额", n: 420 });
    const inc = asm('income', root, { title: "应税收入", sub: "扣除之后的收入" });
    const line = rod(inc, { r: 0.03, pal: 'ink', name: "应税收入" });
    const dm = moved(dot(inc, { r: 0.14, pal: 'red', name: "此处的边际税率" })), da = moved(dot(inc, { r: 0.14, pal: 'blue', name: "此处的平均税率" }));
    let x = 50;
    labels.push(...axes(B, 'income', 'rate', "应税收入（千 $）· 税率（%）"),
      mark("一张简化的税表（假想）", () => B.P(70, 30).add(V(0, 0.45, 0)), 'board'),
      ...M.BRACKETS.map(([lo, r], i) => mark(pc(r, 0), () => B.P((ends[i][0] + ends[i][1]) / 2, r * 100).add(V(0, 0.3, 0)), "vec red")),
      mark('average', () => B.P(128, M.avgRate(128000) * 100).add(V(0, -0.35, 0)), "vec blue"),
      live(() => B.P(x / 2, 3), () => `tax ${usd0(M.taxOn(x * 1000))}`, 'vec'),
      live(() => B.P(x, 0).add(V(0, -0.55, 0)), () => usd0(x * 1000), 'vec'));
    ups.push(s => {
      x = M.brX(M.clk(s, 'brackets')) / 1000;
      area.set(() => 0, u => M.marginal(u * 1000) * 100, 0, x);
      setRod(line, B.P(x, 0, 0.05), B.P(x, 30, 0.05));
      putAt(B, dm, x, M.marginal(x * 1000) * 100, 0.1); putAt(B, da, x, M.avgRate(x * 1000) * 100, 0.1);
    });
  }

  // ---------- 5.1 a $2,000 deduction slides down the tax curve; a $2,000 credit drops straight down ----------
  {
    const B = board(root, ST.credits - 3.5, -2.7, [40, 70], [4, 10], [0.233, 0.9], [2, 0.5], [5, 1]);
    const T = x => M.taxOn(x * 1000) / 1000, x0 = M.CR.x / 1000, a = M.CR.amt / 1000;
    const tc = asm('taxcurve', root, { title: "应纳税额", sub: "简化税表上，随应税收入的变化" });
    curve(B, tc, T, 40, 70, { r: 0.04, pal: 'ink', name: "应纳税额" });
    const dd = asm('ded', root, { title: "一笔 $2,000 的扣除额", sub: `减少应税收入：价值是边际税率 × $2,000 = ${usd0(M.CR_DED)}` });
    const dRod = rod(dd, { r: 0.06, pal: 'blue', name: "扣除额节省的税" }), dGuide = guide(dd, COLOR.blue);
    const cc = asm('cred', root, { title: "一笔 $2,000 的抵免额", sub: "直接减少税额，一美元抵一美元" });
    const cRod = rod(cc, { r: 0.06, pal: 'red', name: "抵免额节省的税" });
    const bl = asm('crball', root, { title: "她的税", sub: `应税收入为 ${usd0(M.CR.x)} 时` });
    const ball = moved(dot(bl, { r: 0.17, pal: 'ink', name: "应税收入和税" }));
    putAt(B, dot(bl, { r: 0.09, pal: 'dark', name: "选择前" }), x0, T(x0), 0.08);
    let e = M.crAt(0);
    labels.push(...axes(B, 'income', 'tax', "应税收入和税，千 $"),
      live(() => B.P(55, 10).add(V(0, 0.45, 0)), () => e.half ? "抵免额：税额整个减少 $2,000" : "扣除额：收入减少 $2,000，税额减少税率 × $2,000", 'board'),
      live(() => e.d > 0.6 ? B.P(x0 - a, T(x0 - a)).add(V(-1.2, -0.1, 0)) : null, () => `−${usd0(M.CR_DED)}`, "vec blue"),
      live(() => e.k > 0.6 ? B.P(x0, T(x0) - a / 2).add(V(0.95, 0, 0)) : null, () => `−${usd0(M.CR_CRED)}`, "vec red"),
      mark(usd0(M.taxOn(M.CR.x)), () => B.P(x0, T(x0)).add(V(-0.9, 0.3, 0)), 'tick'));
    ups.push(s => {
      e = M.crAt(M.clk(s, 'credits'));
      const xd = x0 - a * e.d, y = T(xd) - a * e.k;
      putAt(B, ball, xd, y, 0.14);
      setRod(dRod, B.P(x0 - a * e.d, T(x0 - a * e.d), 0.08), B.P(x0 - a * e.d, T(x0), 0.08)); dRod.visible = e.d > 0.02;
      dGuide.set(B.P(x0 - a * e.d, T(x0), 0.04), B.P(x0, T(x0), 0.04)); dGuide.visible = e.d > 0.02;
      setRod(cRod, B.P(x0, T(x0) - a * e.k, 0.08), B.P(x0, T(x0), 0.08)); cRod.visible = e.k > 0.02;
    });
  }

  // ---------- 5.1 Maya's pay stub as a waterfall: gross pay, each deduction falling off it, net pay ----------
  {
    const B = board(root, ST.stub - 3.6, -2.7, [0, 8], [0, 2000], [0.9, 0.0027], [0, 250], [10, 500]);
    const gr = asm('gross', root, { title: "税前工资", sub: `每年 ${usd0(M.PAY.salary)} ÷ ${M.PAY.periods} 份薪水` });
    slab(gr, 'paper', "税前工资").put(B, 0.12, 0.88, 0, M.GROSS);
    const pre = asm('pre', root, { title: "自愿的税前扣除项", sub: "401(k) 和健康保险，由 Maya 选择" });
    const mand = asm('mand', root, { title: "强制扣除项", sub: "所得税和工资税，依法代扣" });
    const net = asm('net', root, { title: "税后工资", sub: "到达她银行账户的钱" });
    const blocks = M.STUB.map(([name, , kind]) => slab(kind === 'pre' ? pre : mand, kind === 'pre' ? 'blue' : 'red', name));
    const nb = slab(net, 'dark', "税后工资");
    const tops = M.STUB.map((_, i) => M.GROSS - M.sum(M.STUB.slice(0, i).map(l => l[1])));
    const g = M.STUB.map(() => 0); let gn = 0;
    const short = ['401(k)', 'health', 'federal', 'state', "社保", "医疗保险"];
    labels.push(...axes(B, '', '$', '', { xTicks: false }),
      mark("一份薪水，从总收入到净收入（$）", () => B.P(4, 2000).add(V(0, 0.45, 0)), 'board'),
      mark('gross', () => B.P(0.5, 0).add(V(0, -0.35, 0)), 'tick'), mark(usd(M.GROSS), () => B.P(0.5, M.GROSS).add(V(0, 0.3, 0.3)), 'vec'),
      ...short.map((n, i) => mark(n, () => B.P(i + 1.5, 0).add(V(0, -0.35 - (i % 2) * 0.3, 0)), 'tick')),
      ...M.STUB.map(([, amt, kind], i) => live(() => g[i] > 0.9 ? B.P(i + 1.5, tops[i] - amt).add(V(0, -0.25, 0.3)) : null, () => `−${usd0(amt)}`, 'tick')),
      mark('net', () => B.P(7.5, 0).add(V(0, -0.35, 0)), 'tick'), live(() => gn > 0.9 ? B.P(7.5, M.NET).add(V(0, 0.3, 0.3)) : null, () => usd(M.NET), 'vec'));
    ups.push(s => {
      const c = M.clk(s, 'stub');
      M.STUB.forEach(([, amt], i) => { g[i] = M.stubG(c, i); const dy = (1 - g[i]) * 250; blocks[i].put(B, i + 1.12, i + 1.88, tops[i] - amt + dy, tops[i] + dy); blocks[i].visible &&= g[i] > 0.01; });
      gn = M.stubG(c, M.STUB.length); nb.put(B, 7.12, 7.88, 0, M.NET * gn);
    });
  }

  // ---------- 5.1 a month's net pay as a budget, against the 50/30/20 rule of thumb ----------
  {
    const N = M.MONTH_NET, B = board(root, ST.budget - 3.4, -1.9, [0, 3200], [0, 2], [0.0021, 1.7], [400, 0], [800, 1]);
    const pl = asm('plan', root, { title: "Maya 的月度计划", sub: "需要（灰色）和欲望（蓝色），逐项列出" });
    const sv = asm('saving', root, { title: "储蓄", sub: "支出之后剩下的，先付给自己" });
    const ru = asm('rule', root, { title: "50/30/20 经验法则", sub: "50% 需要，30% 欲望，20% 储蓄：一个起点，而不是法律" });
    const xs = [0]; M.BUDGET.forEach(b => xs.push(xs.at(-1) + b[1]));
    const lines = M.BUDGET.map(([name, , kind]) => slab(pl, kind === 'need' ? 'dark' : 'blue', name));
    const save = slab(sv, 'red', "储蓄：Maya 的计划"), rsave = slab(sv, 'red', "储蓄：法则");
    const rx = [0, M.RULE[0] * N, (M.RULE[0] + M.RULE[1]) * N, N];
    const rneed = slab(ru, 'dark', "需要：法则"), rwant = slab(ru, 'blue', "欲望：法则");
    let g = 0;
    const cut = (a, b) => [a, Math.min(b, g * N)];
    labels.push(...B.tickLabels({ yName: '', xName: '$' }).filter(l => l.cls !== 'tick' || !/^[012]$/.test(l.html)),
      mark(`一个月的净收入：${usd(N)}`, () => B.P(1600, 2).add(V(0, 0.4, 0)), 'board'),
      mark("Maya 的计划", () => B.P(300, 1.75).add(V(0, 0.25, 0)), 'tick'), mark("50/30/20 法则", () => B.P(400, 0.85).add(V(0, 0.25, 0)), 'tick'),
      live(() => g > 0.75 ? B.P(M.NEEDS / 2, 1.75).add(V(0, 0.25, 0.3)) : null, () => `需要 ${usd0(M.NEEDS)}（${pc(M.NEEDS / N, 0)}）`, 'vec'),
      live(() => g > 0.9 ? B.P(M.NEEDS + M.WANTS / 2, 1.75).add(V(0, 0.25, 0.3)) : null, () => `wants ${usd0(M.WANTS)}`, "vec blue"),
      live(() => g > 0.98 ? B.P(M.NEEDS + M.WANTS + M.SAVE / 2, 1.15).add(V(0, -0.25, 0.3)) : null, () => `save ${usd0(M.SAVE)}`, "vec red"),
      live(() => g > 0.6 ? B.P(rx[1] / 2, 0.25).add(V(0.6, -0.25, 0.3)) : null, () => `needs ${usd0(rx[1])}`, 'vec'),
      live(() => g > 0.9 ? B.P((rx[1] + rx[2]) / 2, 0.25).add(V(0, -0.25, 0.3)) : null, () => `wants ${usd0(rx[2] - rx[1])}`, "vec blue"),
      live(() => g > 0.98 ? B.P((rx[2] + rx[3]) / 2, 0.25).add(V(0, -0.25, 0.3)) : null, () => `save ${usd0(rx[3] - rx[2])}`, "vec red"));
    ups.push(s => {
      g = M.budG(M.clk(s, 'budget'));
      lines.forEach((m, i) => { const [a, b] = cut(xs[i], xs[i + 1]); m.put(B, a, b, 1.15, 1.75); });
      { const [a, b] = cut(M.NEEDS + M.WANTS, N); save.put(B, a, b, 1.15, 1.75); }
      { const [a, b] = cut(rx[0], rx[1]); rneed.put(B, a, b, 0.25, 0.85); }
      { const [a, b] = cut(rx[1], rx[2]); rwant.put(B, a, b, 0.25, 0.85); }
      { const [a, b] = cut(rx[2], rx[3]); rsave.put(B, a, b, 0.25, 0.85); }
    });
  }

  // ---------- 5.2 insurance as a pool: 100 drivers pay premiums in; two losses are paid out ----------
  {
    const X = ST.pool, fy = -2.2, dr = asm('drivers', root, { title: "投保人", sub: `${M.POOL.n} 位司机，每人每年缴 ${usd0(M.POOL.premium)}` });
    const at = i => V(X - 4.6 + (i % 10) * 0.36, fy + 0.2, -1.62 + Math.floor(i / 10) * 0.36);
    const pawn = cyl(0.11, 0.36, 20);
    for (let i = 0; i < M.POOL.n; i++) part(dr, pawn, { pal: 'paper', tone: 'lo', name: "一位司机", pos: at(i).toArray() });
    part(dr, box(3.9, 0.12, 3.9, 0.03), { pal: 'base', tone: 'faint', name: "被保险的司机", pos: [X - 2.98, fy - 0.06, 0] });
    const cl = asm('claims', root, { title: "损失", sub: `每人有 ${pc(M.POOL.p, 0)} 的概率遭受 ${usd0(M.POOL.loss)} 的损失：今年有 ${M.HIT.length}` });
    const hit = M.HIT.map(i => moved(part(cl, cyl(0.14, 0.46, 20), { pal: 'red', tone: 'hi', name: "发生损失的司机", pos: at(i).toArray() })));
    const outs = M.HIT.map(() => arrow(cl, 'red', { r: 0.04, head: 0.24, headR: 0.12, name: "一笔已赔付的理赔" }));
    const pl = asm('pool', root, { title: "保险公司的保险池", sub: "收入的是保费，支出的是理赔：众人为少数人买单" });
    const tank = { x: X + 2.4, w: 2, h: 3.6 };
    part(pl, box(tank.w, tank.h, tank.w, 0.05), { pal: 'paper', tone: 'lo', name: "资金池", pos: [tank.x, fy + tank.h / 2, 0], mat: shadeMat('paper', { opacity: 0.22 }) });
    const fill = moved(part(pl, CUBE, { pal: 'blue', tone: 'mid', name: "保险池里的钱" }));
    const inArrow = arrow(pl, 'blue', { r: 0.05, head: 0.3, headR: 0.15, name: "缴入的保费" });
    let p = M.poolAt(0), amt = 0;
    labels.push(live(() => V(X - 0.6, 2.6, 0), () => p.claim > 0.5 ? `支出的理赔：${M.HIT.length} × ${usd0(M.POOL.loss)} = ${usd0(M.POOL_OUT)}` : p.hit > 0.5 ? `${M.POOL.n} 位司机中有 ${M.HIT.length} 位遭受 ${usd0(M.POOL.loss)} 的损失` : `收入的保费：${M.POOL.n} × ${usd0(M.POOL.premium)} = ${usd0(M.POOL_IN)}`, 'board'),
      live(() => V(tank.x, fy + tank.h + 0.45, 0), () => `pool ${usd0(amt)}`, "vec blue"),
      mark(`${M.POOL.n} drivers`, () => V(X - 2.98, fy - 0.5, 2.1), 'tick'),
      live(() => p.hit > 0.5 && p.off < 0.5 ? at(M.HIT[0]).add(V(0, 0.75, 0)) : null, () => `−${usd0(M.POOL.loss)}`, "vec red"));
    ups.push(s => {
      p = M.poolAt(M.clk(s, 'pool'));
      const on = 1 - p.off;
      amt = (M.POOL_IN * p.pay - M.POOL_OUT * p.claim) * on;
      const h = Math.max(0.001, (tank.h - 0.2) * amt / M.POOL_IN);
      fill.scale.set(tank.w - 0.2, h, tank.w - 0.2); fill.position.set(tank.x, fy + 0.05 + h / 2, 0); fill.visible = amt > 1;
      hit.forEach(m => sc(m, p.hit * on));
      outs.forEach((a, i) => { const to = at(M.HIT[i]).add(V(0, 0.45, 0)), from = V(tank.x - tank.w / 2, fy + 1.4, 0); setArrow(a, from, to.sub(from).multiplyScalar(0.92), p.claim > 0.02 && p.claim < 0.98 ? 1 : 0); });
      const f = V(X - 0.8, fy + 0.6, 0); setArrow(inArrow, f, V(tank.x - tank.w / 2 - 0.2, fy + 0.6, 0).sub(f), p.pay > 0.02 && p.pay < 0.98 ? 1 : 0);
    });
  }

  // ---------- 5.2 kinds of insurance: five plinths; on each, three slots (personal, property, liability) filled blue where it covers ----------
  {
    const X = ST.policies, n = M.POLICIES.length, xs = i => X + (i - (n - 1) / 2) * 1.85, top = -0.8;
    M.POLICIES.forEach((p, i) => {
      const g = asm(`pol-${i}`, root, { title: `${p.name}保险`, sub: p.what });
      part(g, box(1.65, 1.4, 1.3, 0.06), { pal: 'paper', tone: 'mid', name: `${p.name}保险`, pos: [xs(i), top - 0.7, 0] });
      p.covers.forEach((c, j) => part(g, box(0.42, c ? 0.5 : 0.08, 0.8, 0.04), { pal: c ? 'blue' : 'base', tone: c ? 'mid' : 'faint', name: `${M.RISKS[j][0]}风险：${c ? 'covered' : "不在承保范围"}`, pos: [xs(i) + (j - 1) * 0.5, top + (c ? 0.25 : 0.04), 0], ex: [0, 0.5, 0] }));
      labels.push(mark(`<b>${p.short ?? p.name}</b>`, () => V(xs(i), top - 1.75 - (i % 2) * 0.4, 0.7)));
    });
        const now = asm('polnow', root, { title: "轮到的保单", sub: "它承保什么，谁必须有它" });
    const red = moved(part(now, box(1.71, 0.2, 1.36, 0.04), { pal: 'red', tone: 'hi', name: "正在解释的保单" }));
    let t = M.polAt(0);
    labels.push(live(() => V(X, 2.4, 0), () => { const p = M.POLICIES[t.k]; return `<b>${p.name}</b>：${p.what}<br>覆盖${M.RISKS.filter((_, j) => p.covers[j]).map(r => r[0]).join(', ')}风险（蓝色）`; }, 'board'));
    ups.push(s => { t = M.polAt(M.clk(s, 'policies')); red.position.set(xs(t.k), top + 0.75 + 0.9 * env(t.v), 0); red.visible = env(t.v) > 0.02; });
  }

  // ---------- 5.2 premium against deductible: a year's cost of two plans against the size of the loss ----------
  {
    const B = board(root, ST.deduct - 3.4, -2.7, [0, 4000], [0, 3500], [0.0017, 0.00154], [250, 250], [1000, 500]);
    const [A, Bp] = M.PLANS;
    const pa = asm('planA', root, { title: "低免赔额", sub: `每月 ${usd0(A.prem)}，免赔额 ${usd0(A.ded)}` });
    curve(B, pa, L => M.planCost(A, L), 0, 4000, { r: 0.045, pal: 'blue', name: "低免赔额计划：一年的费用" });
    const pb = asm('planB', root, { title: "高免赔额", sub: `每月 ${usd0(Bp.prem)}，免赔额 ${usd0(Bp.ded)}` });
    curve(B, pb, L => M.planCost(Bp, L), 0, 4000, { r: 0.045, pal: 'red', name: "高免赔额计划：一年的费用" });
    const cr = asm('cross', root, { title: "盈亏平衡", sub: `一笔 ${usd0(M.DED_CROSS)} 的损失在两个计划下花费相同` });
    putAt(B, dot(cr, { r: 0.13, pal: 'ink', name: "盈亏平衡的损失" }), M.DED_CROSS, M.planCost(A, M.DED_CROSS), 0.1);
    guide(cr, COLOR.lo).set(B.P(M.DED_CROSS, 0, 0.03), B.P(M.DED_CROSS, M.planCost(A, M.DED_CROSS), 0.03));
    const ls = asm('loss', root, { title: "今年的医疗账单", sub: "损失：超过免赔额的部分，计划全部赔付" });
    const line = rod(ls, { r: 0.03, pal: 'ink', name: "丢失" });
    const da = moved(dot(ls, { r: 0.15, pal: 'blue', name: "低免赔额的费用" })), db = moved(dot(ls, { r: 0.15, pal: 'red', name: "高免赔额的费用" }));
    let L = 0;
    labels.push(...axes(B, 'bills', 'cost', "账单及她一年的费用（保费 + 她的份额），$"),
      mark("两个健康保险计划（假想）", () => B.P(2000, 3500).add(V(0, 0.45, 0)), 'board'),
      mark("低免赔额", () => B.P(3300, M.planCost(A, 3300)).add(V(0, -0.35, 0)), "vec blue"),
      mark("高免赔额", () => B.P(3300, M.planCost(Bp, 3300)).add(V(0, 0.35, 0)), "vec red"),
      mark(`账单为 ${usd0(M.DED_CROSS)} 时花费相同`, () => B.P(M.DED_CROSS, M.planCost(A, M.DED_CROSS)).add(V(0.2, -0.5, 0)), 'tick'),
      live(() => B.P(L, 0).add(V(0, -0.55, 0)), () => usd0(L), 'vec'));
    ups.push(s => {
      L = M.dedL(M.clk(s, 'deduct'));
      setRod(line, B.P(L, 0, 0.05), B.P(L, 3500, 0.05));
      putAt(B, da, L, M.planCost(A, L), 0.12); putAt(B, db, L, M.planCost(Bp, L), 0.12);
    });
  }

  // ---------- 5.2 predatory lending: the yearly rate on three ways to borrow $400 for two weeks ----------
  {
    const B = board(root, ST.fraud - 3.3, -2.7, [0, 3], [0, 450], [2.2, 0.012], [0, 50], [10, 100]);
    const keys = ['cu', 'card', 'payday'], pals = ['blue', 'dark', 'red'];
    const bars = M.LOANS.map((l, i) => slab(asm(keys[i], root, { title: l.name[0].toUpperCase() + l.name.slice(1), sub: `每年 ${pc(M.loanApr(l), 0)}；借 ${usd0(M.LOAN.amt)}、${M.LOAN.days} 天要付 ${usd(M.loanCost(l))}` }), pals[i], l.name));
    const g = [0, 0, 0];
    labels.push(...axes(B, '', 'APR', "年名义利率，%", { xTicks: false }),
      mark(`借 ${usd0(M.LOAN.amt)}、${M.LOAN.days} 天的三种报价（假想）`, () => B.P(1.5, 450).add(V(0, 0.45, 0)), 'board'),
      ...M.LOANS.flatMap((l, i) => [mark(l.name, () => B.P(i + 0.5, 0).add(V(0, -0.35, 0)), 'tick'),
        live(() => g[i] > 0.9 ? B.P(i + 0.5, M.loanApr(l) * 100).add(V(0, 0.35, 0.3)) : null, () => `${pc(M.loanApr(l), 0)}：花费 ${usd(M.loanCost(l))}`, i === 2 ? "vec red" : 'vec')]));
    ups.push(s => bars.forEach((m, i) => { g[i] = M.fraudG(M.clk(s, 'fraud'), i); m.put(B, i + 0.22, i + 0.78, 0, M.loanApr(M.LOANS[i]) * 100 * g[i]); }));
  }

  // ---------- 5.3 a home: the monthly payment on $240,000 against the interest rate, 30 years and 15 ----------
  {
    const B = board(root, ST.house - 3.4, -2.7, [0, 10], [0, 3000], [0.68, 0.0018], [1, 250], [2, 500]);
    const [t30, t15] = M.MORT.terms;
    const m30 = asm('m30', root, { title: `${t30} 年期固定利率`, sub: "月供较低，利息多得多" });
    curve(B, m30, r => M.payment(M.LOAN_AMT, r / 100, t30), 0, 10, { r: 0.045, pal: 'red', name: `${t30} 年期月供` });
    const m15 = asm('m15', root, { title: `${t15} 年期固定利率`, sub: "月供较高，还清得更早" });
    curve(B, m15, r => M.payment(M.LOAN_AMT, r / 100, t15), 0, 10, { r: 0.045, pal: 'blue', name: `${t15} 年期月供` });
    const rt = asm('rate', root, { title: "利率", sub: "在贷款期内固定，或可调整" });
    const line = rod(rt, { r: 0.03, pal: 'ink', name: "利率" });
    const d30 = moved(dot(rt, { r: 0.15, pal: 'red', name: `现在的 ${t30} 年期月供` })), d15 = moved(dot(rt, { r: 0.15, pal: 'blue', name: `现在的 ${t15} 年期月供` }));
    let r = 6;
    labels.push(...axes(B, 'rate', '$', "利率 % · 月供 $"),
      mark(`一套 ${usd0(M.HOME.price)} 的房子，首付 ${pc(M.HOME.down, 0)}：一笔 ${usd0(M.LOAN_AMT)} 的抵押贷款`, () => B.P(5, 3000).add(V(0, 0.45, 0)), 'board'),
      mark(`${t30} years`, () => B.P(9, M.payment(M.LOAN_AMT, 0.09, t30)).add(V(0.3, -0.4, 0)), "vec red"),
      mark(`${t15} years`, () => B.P(9, M.payment(M.LOAN_AMT, 0.09, t15)).add(V(0.3, 0.35, 0)), "vec blue"),
      live(() => B.P(r, M.payment(M.LOAN_AMT, r / 100, t30)).add(V(1.1, -0.25, 0)), () => usd0(M.payment(M.LOAN_AMT, r / 100, t30)), "vec red"),
      live(() => B.P(r, M.payment(M.LOAN_AMT, r / 100, t15)).add(V(-1.1, 0.25, 0)), () => usd0(M.payment(M.LOAN_AMT, r / 100, t15)), "vec blue"),
      live(() => B.P(r, 0).add(V(0, -0.55, 0)), () => pc(r / 100, 2), 'vec'));
    ups.push(s => {
      r = M.mortRate(M.clk(s, 'house')) * 100;
      setRod(line, B.P(r, 0, 0.05), B.P(r, 3000, 0.05));
      putAt(B, d30, r, M.payment(M.LOAN_AMT, r / 100, t30), 0.12); putAt(B, d15, r, M.payment(M.LOAN_AMT, r / 100, t15), 0.12);
    });
  }

  // ---------- 5.3 retirement: a couple's monthly income stacked source by source, against what they spend ----------
  {
    const B = board(root, ST.retire - 2.4, -2.7, [0, 1], [0, 6000], [3.4, 0.0009], [0, 500], [10, 1000]);
    const keys = ['rss', 'r401', 'rira', 'rwork'], pals = ['blue', 'ink', 'dark', 'paper'];
    const subs = ["从 62 岁起的福利，推迟领取得越久越多，最晚到 70 岁", "工作期间通过工资扣款存下", "自己储蓄并投资", "继续工作的收入"];
    const bs = M.RETIRE.map(([name], i) => slab(asm(keys[i], root, { title: name[0].toUpperCase() + name.slice(1), sub: subs[i] }), pals[i], name, { depth: 0.5 }));
    const nd = asm('rneed', root, { title: "他们的支出", sub: `退休后每月 ${usd0(M.RET_NEED)}` });
    const need = rod(nd, { r: 0.05, pal: 'red', name: "每月支出" });
    setRod(need, B.P(0.05, M.RET_NEED, 0.6), B.P(0.95, M.RET_NEED, 0.6));
    const lo = M.RETIRE.map((_, i) => M.sum(M.RETIRE.slice(0, i).map(r => r[1])));
    const g = M.RETIRE.map(() => 0);
    labels.push(...axes(B, '', '$', '', { xTicks: false }),
      mark("一对退休夫妇每月的收入（假想）", () => B.P(0.5, 6000).add(V(0, 0.45, 0)), 'board'),
      mark(`spending ${usd0(M.RET_NEED)}`, () => B.P(0.95, M.RET_NEED).add(V(1.2, 0, 0)), "vec red"),
      ...M.RETIRE.map(([name, v], i) => live(() => g[i] > 0.9 ? B.P(0.75, lo[i] + v / 2).add(V(1.55, 0, 0.6)) : null, () => `${name} ${usd0(v)}`, 'tick')));
    // each layer stands on the ones below as they are now, so the stack never has a gap
    ups.push(s => { let y = 0; M.RETIRE.forEach(([, v], i) => { g[i] = M.retG(M.clk(s, 'retire'), i); bs[i].put(B, 0.25, 0.75, y, y + v * g[i]); y += v * g[i]; }); });
  }

  // ---------- 5.3 risk against expected return: six kinds of financial asset ----------
  {
    const B = board(root, ST.assets - 3.4, -2.7, [0, 40], [0, 10], [0.17, 0.54], [5, 1], [10, 2]);
    M.ASSETS.forEach((a, i) => {
      const g = asm(`as-${i}`, root, { title: a.name[0].toUpperCase() + a.name.slice(1), sub: `风险 ±${a.risk} 个百分点，预期回报每年 ${a.ret}%（示意）${a.insured ? "；有保险" : ''}` });
      putAt(B, dot(g, { r: 0.17, pal: a.insured ? 'blue' : 'dark', name: a.name }), a.risk, a.ret, 0.1);
    });
    guide(root, COLOR.lo).set(B.P(0, 2.5, 0.03), B.P(40, 10, 0.03));
    const now = asm('asnow', root, { title: "轮到的资产", sub: "只有为了更高的预期回报，才承担更多的风险" });
    const ring = moved(part(now, new THREE.TorusGeometry(0.34, 0.06, 12, 40), { pal: 'red', tone: 'hi', name: "正在解释的资产" }));
    let t = M.assetAt(0);
    const side = i => [V(1.25, -0.25, 0), V(0.5, 0.42, 0), V(1.2, -0.3, 0), V(0, 0.42, 0), V(0, 0.42, 0), V(-0.4, 0.42, 0)][i];
    labels.push(...axes(B, 'risk', 'return', "风险，每年 ± 个百分点 · 回报，每年 %"),
      mark("示意，不是数据", () => B.P(20, 10).add(V(0, 0.45, 0)), 'board'),
      ...M.ASSETS.map((a, i) => live(() => B.P(a.risk, a.ret).add(side(i)), () => t.k === i ? `<b>${a.name}</b>` : a.name, a.insured ? "vec blue" : 'tick')));
    ups.push(s => { t = M.assetAt(M.clk(s, 'assets')); const a = M.ASSETS[t.k]; ring.position.copy(B.P(a.risk, a.ret, 0.12)); sc(ring, 0.4 + 0.6 * env(t.v)); });
  }

  // ---------- 5.3 compounding: Ana saves for 10 years from 25, Ben for 30 years from 35; both at 7% to 65 ----------
  {
    const B = board(root, ST.compound - 3.4, -2.7, [25, 65], [0, 300], [0.17, 0.018], [5, 25], [10, 50]);
    const [A, Bn] = M.SAVERS, keys = ['ana', 'ben'], pals = ['red', 'blue'];
    const cv = M.SAVERS.map((sv, i) => liveCurve(B, asm(keys[i], root, { title: `${sv.name}：从 ${sv.from} 岁存到 ${sv.to - 1} 岁`, sub: `每年 ${usd0(M.CMP.per)}：投入 ${usd0(M.PUT_IN[i])}` }), { r: 0.05, pal: pals[i], name: `${sv.name} 的余额` }));
    const dots = M.SAVERS.map((sv, i) => moved(dot(cv[i].parent, { r: 0.15, pal: pals[i], name: `现在 ${sv.name}` })));
    const yr = asm('years', root, { title: "每个人存款的年份", sub: "Ana：10 笔存款；Ben：30 笔" });
    M.SAVERS.forEach((sv, i) => slab(yr, pals[i], `${sv.name} 的储蓄年份`, { depth: 0.1 }).put(B, sv.from, sv.to, -30 - i * 14, -22 - i * 14));
    let a = 25;
    const bal = i => M.balance(M.SAVERS[i], a) / 1000;
    labels.push(...axes(B, 'age', '$k', ''),
      mark(`每年 ${usd0(M.CMP.per)}，按假想的 ${pc(M.CMP.rate, 0)}`, () => B.P(45, 300).add(V(0, 0.45, 0)), 'board'),
      mark(`${A.name}, ${A.from}–${A.to - 1}`, () => B.P((A.from + A.to) / 2, -42).add(V(0, -0.05, 0.2)), "vec red"), mark(`${Bn.name}, ${Bn.from}–${Bn.to - 1}`, () => B.P((Bn.from + Bn.to) / 2, -56).add(V(0, -0.05, 0.2)), "vec blue"),
      ...M.SAVERS.map((sv, i) => live(() => a > 26 && bal(i) > 1 ? B.P(a, bal(i)).add(V(i ? 0.75 : 0.15, i ? -0.3 : 0.4, 0)) : null, () => `${sv.name} ${k$(bal(i) * 1000)}`, i ? "vec blue" : "vec red")));
    ups.push(s => {
      a = M.cmpAge(M.clk(s, 'compound'));
      cv.forEach((c, i) => { const ok = a - 25 > 0.05; c.visible = ok; if (ok) c.set(x => M.balance(M.SAVERS[i], x) / 1000, 25, a); putAt(B, dots[i], a, bal(i), 0.12); });
    });
  }

  // ---------- 5.3 what eats a return: $10,000 at 7%, after a 1% fee, and after 3% inflation ----------
  {
    const B = board(root, ST.drag - 3.4, -2.7, [0, 30], [0, 80], [0.227, 0.0675], [5, 10], [5, 20]);
    const fns = [M.growNom, M.growFee, M.growReal], keys = ['nom', 'fee', 'real'], pals = ['ink', 'blue', 'red'];
    const subs = [`每年 ${pc(M.DRAG.ret, 0)}，任何扣除之前`, `每年 ${pc(M.DRAG.ret - M.DRAG.fee, 0)}，扣除每年 ${pc(M.DRAG.fee, 0)} 的费用之后`, `扣除费用和 ${pc(M.DRAG.infl, 0)} 的通胀之后：以今天的美元计`];
    const titles = ["名义回报", "扣费后", "实际回报"];
    const cv = fns.map((f, i) => liveCurve(B, asm(keys[i], root, { title: titles[i], sub: subs[i] }), { r: 0.05, pal: pals[i], name: titles[i] }));
    const dots = cv.map((c, i) => moved(dot(c.parent, { r: 0.14, pal: pals[i], name: `现在 ${titles[i]}` })));
    let t = 0;
    labels.push(...axes(B, 'years', '$k', ''),
      mark(`一次性投资 ${usd0(M.DRAG.P)}（假想的回报率）`, () => B.P(15, 80).add(V(0, 0.45, 0)), 'board'),
      ...fns.map((f, i) => live(() => t > 1 ? B.P(t, f(t) / 1000).add(V(0.2, i === 0 ? 0.35 : i === 1 ? 0.05 : -0.35, 0)) : null, () => `${['nominal', "扣费后", 'real'][i]} ${k$(f(t))}`, ['vec', "vec blue", "vec red"][i])));
    ups.push(s => {
      t = M.dragT(M.clk(s, 'drag'));
      cv.forEach((c, i) => { const ok = t > 0.05; c.visible = ok; if (ok) c.set(x => fns[i](x) / 1000, 0, t); putAt(B, dots[i], t, fns[i](t) / 1000, 0.12); });
    });
  }

  // ---------- 5.3 time horizon and diversification: $10,000 in stocks, bonds or a 60/40 mix, through a crash ----------
  {
    const B = board(root, ST.mix - 3.4, -2.7, [0, 10], [0, 20], [0.68, 0.27], [1, 2], [2, 5]);
    const keys = ['stock', 'bond', 'mixp'], pals = ['red', 'blue', 'ink'], titles = ["股票基金", "债券基金", `${pc(M.MIX_W, 0)} 股票，${pc(1 - M.MIX_W, 0)} 债券`];
    const subs = ["预期回报更高；第 3 年下跌 30%", "回报更低，更平稳", "分散投资：介于两者之间，下跌幅度更小"];
    const cv = keys.map((k, i) => liveCurve(B, asm(k, root, { title: titles[i], sub: subs[i] }), { r: 0.05, pal: pals[i], name: titles[i] }));
    const dots = cv.map((c, i) => moved(dot(c.parent, { r: 0.14, pal: pals[i], name: `现在 ${titles[i]}` })));
    const nd = asm('need3', root, { title: "一个短时间跨度", sub: `这笔钱在第 ${M.MIX.need} 年之后要用：正好在下跌之后` });
    guide(nd, COLOR.ink).set(B.P(M.MIX.need, 0, 0.03), B.P(M.MIX.need, 20, 0.03));
    guide(root, COLOR.lo).set(B.P(0, 10, 0.03), B.P(10, 10, 0.03));
    let t = 0;
    labels.push(...axes(B, 'years', '$k', ''),
      mark("$10,000 经历一次崩盘（假想的回报）", () => B.P(5, 20).add(V(0, 0.45, 0)), 'board'),
      mark(`第 ${M.MIX.need} 年要用`, () => B.P(M.MIX.need, 18.5).add(V(1.0, 0, 0)), 'tick'),
      ...keys.map((k, i) => live(() => t > 0.5 ? B.P(t, M.valAt(i, t) / 1000).add(V(0.35, [0.5, -0.5, 0][i], 0)) : null, () => ['stocks', 'bonds', 'mix'][i], ["vec red", "vec blue", 'vec'][i])));
    ups.push(s => {
      t = M.mixT(M.clk(s, 'mix'));
      cv.forEach((c, i) => { const ok = t > 0.05; c.visible = ok; if (ok) c.set(x => M.valAt(i, x) / 1000, 0, t); putAt(B, dots[i], t, M.valAt(i, t) / 1000, 0.12); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
