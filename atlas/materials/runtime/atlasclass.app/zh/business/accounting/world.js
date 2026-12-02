// The figure for Business finance and accounting: one scene per idea along +x, the camera flying between them. Every
// scene draws the books of one hypothetical company, Fernhill Ceramics (model.js), as paper blocks and graph paper.
// Colour code: red is what the page is about (costs taken away, liabilities, the loan, the year or line in question);
// blue the second thing (revenue and what is left of it, assets, the investor); dark, base and paper the rest.
//   cover     the three statements as sheets, each with its shape drawn on it; the turn's sheet steps forward
//   ledger    the accounting equation: assets against liabilities plus equity, transaction by transaction, level
//   depts     transactions flow into the accounting department, out as statements, to managers and to outsiders
//   startup   the startup costs stacked: one-time (red) and initial expenses (blue)
//   costs     graph paper: fixed costs flat (blue), total costs rising (red); a bar at the output splits the two
//   breakeven graph paper: revenue (blue) against total costs (red), crossing at break-even; the gap is loss or profit
//   capital   what the start needs, against where the money came from: the founder, an investor (blue), a loan (red)
//   returns   a share's price over the year held; the year's return on a share, a bond and a share that fell
//   pitch     the business plan as five sheets, one lifted each turn; the ownership ring the investor's price implies
//   income    the income statement as a waterfall, Year 1 then Year 2: red what each cost takes, blue what is left
//   margins   the three margins, Year 1 (blue) against Year 2 (red)
//   plan      Year 2 actual (blue) against the projected Year 3 (red, translucent)
//   balance   the balance sheet: assets against liabilities (red) plus owners' equity, Year 1 easing into Year 2
//   wc        current assets (blue) against current liabilities (red): working capital, three cases in turn
//   networth  a household's assets against its liabilities (red); net worth is the gap
//   cash      the cash flow statement as a waterfall from the opening to the closing balance
//   bridge    from net profit to the change in cash: why profit is not cash
//   ethics    true against reported profit, the invented sales growing until the audit; four controls lit in turn
// Every loop closes on M.RUN (24 s): turns divide it, builds rise and fall within it.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, rod, setRod, putAt } from '../kit.js';
import * as M from './model.js';

export const ST = { cover: 0, ledger: 40, depts: 80, startup: 120, costs: 160, breakeven: 200, capital: 240, returns: 280, pitch: 320,
  income: 360, margins: 400, plan: 440, balance: 480, wc: 520, networth: 560, cash: 600, bridge: 640, ethics: 680 };
const { smooth, clamp } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const $ = v => (v < -0.5 ? '−' : '') + '$' + Math.round(Math.abs(v)).toLocaleString('en-US');
const pc = (v, n = 1) => `${(v * 100).toFixed(n)}%`;
const env = u => smooth(0, 0.15, u) * (1 - smooth(0.85, 1, u));   // a turn's rise and fall, so the next turn starts from rest

// a block moved and sized every frame
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => {
  m.visible = Math.abs(y1 - y0) > 1e-3 && x1 > x0;
  m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(Math.abs(y1 - y0), 1e-3), z1 - z0);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
};
// graph paper with its lower-left corner (of the data range) at world (ox, oy)
const board = (parent, ox, oy, x, y, unit, grid, ticks = grid) =>
  graphBoard(parent, { at: [ox - x[0] * unit[0], oy - y[0] * unit[1], 0], x, y, unit, grid, ticks });
// a bar on board B at category x (width w in x units) from lo to hi
const bar = (B, m, x, w, lo, hi, d = 0.4) => { const a = B.P(x - w / 2, Math.min(lo, hi)), b = B.P(x + w / 2, Math.max(lo, hi)); place(m, a.x, b.x, a.y, b.y, 0.02, 0.02 + d); };
// a waterfall: totals stand from zero, changes float from the running total
const fall = steps => { let run = 0; return steps.map(([v, total]) => { const lo = total ? 0 : run, hi = total ? v : run + v; run = total ? v : run + v; return { lo: Math.min(lo, hi), hi: Math.max(lo, hi), top: run, v }; }); };
// a person: a body and a head
function person(parent, pal, name, x, y, z) {
  part(parent, cyl(0.32, 1.0, 20, 0.22), { pal, name, pos: [x, y + 0.5, z] });
  part(parent, new THREE.SphereGeometry(0.26, 18, 12), { pal, name, pos: [x, y + 1.28, z] });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the three statements, each a sheet with its shape on it ----------
  {
    const X = ST.cover, Y = M.Y2, B = M.BS2, sheets = [];
    const spec = [
      ['is', "利润表", "一段时期内的收入减去成本：利润或亏损"],
      ['bs', "资产负债表", "资产 = 负债 + 所有者权益，在某一时点"],
      ['cfs', "现金流量表", "一段时期内的现金流入与流出：现金的变化"],
    ];
    spec.forEach(([key, title, sub], i) => {
      const g = asm(key, root, { title, sub }), grp = new THREE.Group(); g.add(grp);
      const x = X + (i - 1) * 8.2;
      part(grp, box(6.4, 7.8, 0.12, 0.03), { pal: 'paper', tone: 'mid', name: title, pos: [x, 0, 0] });
      const z0 = 0.08, base = -3.0, H = 5.4;
      const col = (pal, name, cx, w, lo, hi) => place(block(grp, pal, name), cx - w / 2, cx + w / 2, base + lo * H, base + hi * H, z0, z0 + 0.12);
      if (key === 'is') {
        const f = fall([[Y.rev, 1], [-Y.cogs], [Y.gp, 1], [-Y.opexT], [-Y.interest - Y.tax], [Y.net, 1]]);
        f.forEach((s, j) => col(s.v < 0 ? 'red' : 'blue', ["收入", "销货成本", "毛利润", "营业费用", "利息和税款", "净利润"][j], x - 2.5 + j * 1.0, 0.7, s.lo / Y.rev, s.hi / Y.rev));
      } else if (key === 'bs') {
        col('blue', "流动资产", x - 1.2, 1.8, 0, B.CA / B.A); col('dark', "长期资产和无形资产", x - 1.2, 1.8, B.CA / B.A, 1);
        col('red', "负债", x + 1.2, 1.8, 0, B.L / B.A); col('base', "所有者权益", x + 1.2, 1.8, B.L / B.A, 1);
      } else {
        const C = M.CF2, top = M.CASH1 + C.operating, f = fall([[M.CASH1, 1], [C.operating], [C.investing], [C.financing], [M.CASH2, 1]]);
        f.forEach((s, j) => col(s.v < 0 ? 'red' : 'blue', ["期初现金", "经营活动现金流量", "投资", "筹资活动", "期末现金"][j], x - 2.2 + j * 1.1, 0.8, s.lo / top, s.hi / top));
      }
      labels.push(mark(`<b>${title.replace('The ', '')}</b>`, () => V(x - 2.9, 4.4, grp.position.z), 'board'));
      sheets.push(grp);
    });
    labels.push(mark(`${M.NAME}，第 2 年（假设数据）`, () => V(X, -4.7, 0)));
    ups.push(s => {
      const t = M.coverNow(M.clk(s));
      sheets.forEach((g, i) => { const e = i === t.k ? env(t.u) : 0; g.position.set(0, 0.5 * e, 1.8 * e); });
    });
  }

  // ---------- 3.3 the accounting equation, one transaction at a time ----------
  {
    const X = ST.ledger, base = -3.4, k = 7.2 / M.LEDGER.at(-1)[0], D = 2;
    part(asm('ledgerbase', root, { title: "账簿", sub: "每笔交易记录两次，使两边保持相等" }), box(14, 0.3, 3.4, 0.04), { pal: 'base', tone: 'lo', name: "账簿", pos: [X, base - 0.15, 0] });
    const A = block(asm('assets', root, { title: "资产", sub: "企业拥有的一切有价值的东西" }), 'blue', "资产");
    const L = block(asm('liabilities', root, { title: "负债", sub: "企业欠别人的东西" }), 'red', "负债");
    const Q = block(asm('equity', root, { title: "所有者权益", sub: "企业对所有者的价值" }), 'paper', "所有者权益");
    const beam = rod(asm('equals', root, { title: "资产 = 负债 + 所有者权益", sub: "基本会计等式" }), { r: 0.05, pal: 'ink', tone: 'hi', name: "持平的等式" });
    let now = [0, 0, 0], t = M.txNow(0);
    labels.push(mark("资产", () => V(X - 3.6, base - 0.75, D / 2 + 0.2), 'board'), mark("负债 + 所有者权益", () => V(X + 0.6, base - 0.75, D / 2 + 0.2), 'board'),
      mark('=', () => V(X - 0.3, base + now[0] * k + 0.6, 0), 'vec'),
      live(() => V(X - 6.8, 5.2, 0), () => `<b>${t.k + 1}.</b> ${M.TXNS[t.k].what}`, 'board'),
      live(() => now[0] > 50 ? V(X - 2.6, base + now[0] * k / 2, D / 2 + 0.1) : null, () => $(now[0]), "vec blue"),
      live(() => now[1] > 50 ? V(X + 2.9, base + now[1] * k / 2, D / 2 + 0.1) : null, () => $(now[1]), "vec red"),
      live(() => now[2] > 50 ? V(X + 2.9, base + (now[1] + now[2] / 2) * k, D / 2 + 0.1) : null, () => $(now[2]), 'vec'));
    ups.push(s => {
      t = M.txNow(M.clk(s));
      const last = t.k === M.TXNS.length - 1, prev = t.k ? M.LEDGER[t.k - 1] : [0, 0, 0], cur = M.LEDGER[t.k], g = smooth(0.1, 0.45, t.u), out = last ? 1 - smooth(0.75, 0.98, t.u) : 1;
      now = prev.map((p, i) => (p + (cur[i] - p) * g) * out);
      place(A, X - 4.2, X - 1.0, base, base + now[0] * k, -D / 2, D / 2);
      place(L, X + 1.4, X + 4.6, base, base + now[1] * k, -D / 2, D / 2);
      place(Q, X + 1.4, X + 4.6, base + now[1] * k, base + (now[1] + now[2]) * k, -D / 2, D / 2);
      const top = base + now[0] * k + 0.08;
      setRod(beam, V(X - 4.6, top, 0), V(X + 5.0, top, 0)); beam.visible = now[0] > 50;
    });
  }

  // ---------- 3.3 accounting and finance: transactions in, statements out, to the people who use them ----------
  {
    const X = ST.depts;
    const rec = asm('records', root, { title: "交易", sub: "销售、采购、工资、贷款：每一笔都要记录" });
    const chips = Array.from({ length: 6 }, () => { const m = part(rec, cyl(0.42, 0.14, 28), { pal: 'paper', name: "一笔交易", rot: [Math.PI / 2, 0, 0] }); m.userData.home = null; return m; });
    part(asm('acct', root, { title: "会计部门", sub: "识别并记录每一笔交易；编制报表" }), box(2.6, 2.6, 2.2, 0.06), { pal: 'red', tone: 'hi', name: "会计部门", pos: [X - 4.4, 0, 0] });
    const stm = asm('statements', root, { title: "财务报表", sub: "利润表、资产负债表、现金流量表" });
    for (let i = 0; i < 3; i++) part(stm, box(1.7, 2.3, 0.08, 0.02), { pal: 'paper', name: "财务报表", pos: [X - 0.6 + i * 0.32, 0.25 - i * 0.25, 0.4 - i * 0.4] });
    part(asm('finance', root, { title: "财务部门", sub: "分析数据；建议如何改善业绩" }), box(2.4, 1.6, 1.8, 0.05), { pal: 'blue', name: "财务部门", pos: [X - 0.2, -4.0, 0] });
    const inn = asm('internal', root, { title: "内部利益相关者", sub: "经理和所有者：由管理会计服务" });
    const ext = asm('external', root, { title: "外部利益相关者", sub: "股东、投资者和贷款人：由财务会计服务" });
    for (let i = 0; i < 3; i++) person(inn, 'dark', "经理", X + 5.4 + i * 1.0, 2.0, 0);
    for (let i = 0; i < 3; i++) person(ext, 'paper', "投资者和贷款人", X + 5.4 + i * 1.0, -2.8, 0);
    const a1 = arrow(stm, 'ink', { name: "向经理报告" }), a2 = arrow(stm, 'ink', { name: "向外部人士报告" }), a3 = arrow(stm, 'blue', { name: "向财务部门提供数据" });
    setArrow(a1, V(X + 0.7, 0.9, 0), V(4.0, 1.6, 0)); setArrow(a2, V(X + 0.7, -0.4, 0), V(4.0, -1.6, 0)); setArrow(a3, V(X - 0.3, -1.0, 0), V(0, -2.0, 0));
    labels.push(mark('accounting', () => V(X - 4.4, 1.85, 0), "vec red"), mark('finance', () => V(X - 0.2, -5.25, 0), "vec blue"),
      mark('statements', () => V(X - 0.3, 1.9, 0)), mark("经理：<i>管理</i>会计", () => V(X + 6.4, 4.0, 0)),
      mark("投资者、贷款人：<i>财务</i>会计", () => V(X + 6.4, -3.3, 0)), mark('transactions', () => V(X - 9.6, 1.0, 0)));
    ups.push(s => {
      const u = M.runU(M.clk(s));
      chips.forEach((m, i) => { const f = M.frac(u * 4 + i / 6), x = X - 12 + 6.2 * f, e = smooth(0, 0.15, f) * (1 - smooth(0.85, 1, f)); m.position.set(x, 0.2 * Math.sin(Math.PI * 2 * (f + i / 3)), 0); m.scale.setScalar(Math.max(e, 1e-3)); m.visible = e > 0.01; });
    });
  }

  // ---------- 3.4 the startup costs, stacked as they are added up ----------
  {
    const X = ST.startup, base = -3.8, k = 7.6 / Math.max(M.ONE_TIME, M.INITIAL), D = 1.6;
    part(asm('startbase', root, { title: "启动成本", sub: `${$(M.STARTUP_TOTAL)} 开办工作室所需` }), box(12, 0.3, 2.6, 0.04), { pal: 'base', tone: 'lo', name: "启动成本", pos: [X, base - 0.15, 0] });
    const one = asm('onetime', root, { title: "一次性支出", sub: "律师费、注册和许可费、设备" });
    const ini = asm('initial', root, { title: "初始费用", sub: "租金、研发、营销、保险、第一批存货：开业后持续发生" });
    const items = M.STARTUP.map(s => ({ s, m: block(s.kind === 'one' ? one : ini, s.kind === 'one' ? 'red' : 'blue', s.what) }));
    let prog = 0;
    const stackOf = i => { const s = M.STARTUP[i]; return M.STARTUP.slice(0, i).filter(x => x.kind === s.kind).reduce((a, x) => a + x.v, 0); };
    const xOf = s => (s.kind === 'one' ? X - 2.6 : X + 2.6);
    labels.push(mark('one-time', () => V(X - 2.6, base - 0.7, D), "vec red"), mark("初始费用", () => V(X + 2.6, base - 0.7, D), "vec blue"),
      ...M.STARTUP.map((s, i) => live(() => prog > i + 0.6 && s.v >= 600 ? V(xOf(s) + (s.kind === 'one' ? -1.25 : 1.25), base + (stackOf(i) + s.v / 2) * k, 0) : null,
        () => `${$(s.v)} ${s.what.split(':')[0]}`, s.kind === 'one' ? 'tick' : 'board')),
      live(() => V(X - 1.4, 4.9, 0), () => `total ${$(M.STARTUP.reduce((a, s, i) => a + s.v * clamp(prog - i), 0))}`, 'board'));
    ups.push(s => {
      prog = M.build(M.clk(s), M.STARTUP.length);
      items.forEach(({ s: it, m }, i) => { const f = clamp(prog - i), y0 = base + stackOf(i) * k, x = xOf(it); place(m, x - 1.0, x + 1.0, y0, y0 + it.v * k * f, -D / 2, D / 2); });
    });
  }

  // ---------- 3.4 fixed and variable costs on graph paper ----------
  const costBoard = X => board(root, X - 7.6, -4.3, [0, M.QMAX], [0, 16], [0.03, 0.52], [50, 2], [100, 4]);
  {
    const X = ST.costs, B = costBoard(X);
    const fcA = asm('fc', root, { title: "固定成本", sub: `每月 ${$(M.FIXED)}，无论产量多少：租金、工资、保险` });
    setRod(rod(fcA, { r: 0.05, pal: 'blue', name: "固定成本" }), B.P(0, M.FIXED / 1000, 0.05), B.P(M.QMAX, M.FIXED / 1000, 0.05));
    const tcA = asm('tc', root, { title: "总成本", sub: `固定成本加每个杯子 ${$(M.VC)} 的可变成本` });
    setRod(rod(tcA, { r: 0.05, pal: 'red', name: "总成本" }), B.P(0, M.tc(0) / 1000, 0.06), B.P(M.QMAX, M.tc(M.QMAX) / 1000, 0.06));
    const vcA = asm('vc', root, { title: "这个月的成本", sub: "固定部分（蓝色）和可变部分（红色）" });
    const fb = block(vcA, 'blue', "固定部分", { opacity: 0.75 }), vb = block(vcA, 'red', "可变部分", { opacity: 0.75 });
    const d = dot(vcA, { r: 0.16, pal: 'ink', name: "本月总成本" }); d.userData.home = null;
    let q = 0;
    labels.push(...B.tickLabels({ xName: "每月做出的杯数", yName: "每月成本（$ 千）" }),
      mark("固定成本", () => B.P(410, M.FIXED / 1000 - 0.9, 0.2), "vec blue"), mark("总成本", () => B.P(150, M.tc(150) / 1000 + 1.4, 0.2), "vec red"));
    ups.push(s => {
      q = M.qAt(M.clk(s));
      bar(B, fb, q, 14, 0, M.FIXED / 1000, 0.3); bar(B, vb, q, 14, M.FIXED / 1000, M.tc(q) / 1000, 0.3);
      putAt(B, d, q, M.tc(q) / 1000, 0.35);
    });
  }

  // ---------- 3.5 break-even: revenue against total costs ----------
  {
    const X = ST.breakeven, B = costBoard(X);
    const trA = asm('tr', root, { title: "收入", sub: `每个杯子 ${$(M.PRICE)}` });
    setRod(rod(trA, { r: 0.05, pal: 'blue', name: "收入" }), B.P(0, 0, 0.06), B.P(M.QMAX, M.tr(M.QMAX) / 1000, 0.06));
    const tcA = asm('tc2', root, { title: "总成本", sub: `固定 ${$(M.FIXED)} 加每个杯子 ${$(M.VC)}` });
    setRod(rod(tcA, { r: 0.05, pal: 'red', name: "总成本" }), B.P(0, M.tc(0) / 1000, 0.05), B.P(M.QMAX, M.tc(M.QMAX) / 1000, 0.05));
    const be = asm('be', root, { title: "盈亏平衡", sub: `每月 ${M.BE} 个杯子：收入刚好覆盖所有成本` });
    putAt(B, dot(be, { r: 0.2, pal: 'ink', name: "盈亏平衡点" }), M.BE, M.tr(M.BE) / 1000, 0.1);
    const gp = asm('gap', root, { title: "利润或亏损", sub: "收入与总成本之间的差额" });
    const gb = block(gp, 'red', 'Loss', { opacity: 0.7 }), lossM = shadeMat('red', { opacity: 0.7 }), profM = shadeMat('blue', { opacity: 0.7 });
    let q = 0;
    labels.push(...B.tickLabels({ xName: "每月售出杯数", yName: "$ 千/月" }),
      mark(`盈亏平衡：${M.BE} 个杯子`, () => B.P(M.BE - 30, M.tr(M.BE) / 1000 + 1.6, 0.2), 'vec'),
      mark('revenue', () => B.P(430, M.tr(430) / 1000 + 1.0, 0.2), "vec blue"), mark("总成本", () => B.P(440, M.tc(440) / 1000 - 1.2, 0.2), "vec red"),
      live(() => q > 20 && Math.abs(q - M.BE) > 25 ? B.P(q + 18, (M.tr(q) + M.tc(q)) / 2000, 0.3) : null, () => `${q < M.BE ? 'loss' : 'profit'} ${$(Math.abs(M.tr(q) - M.tc(q)))}`, 'board'));
    ups.push(s => {
      q = Math.round(M.qAt(M.clk(s)));
      bar(B, gb, q, 10, M.tr(q) / 1000, M.tc(q) / 1000, 0.25); gb.material = q < M.BE ? lossM : profM;
      gb.userData.part = q < M.BE ? 'Loss' : 'Profit';
    });
  }

  // ---------- 3.5 what the start needs, and where the money came from ----------
  {
    const X = ST.capital, base = -3.8, k = 8 / M.NEED, D = 1.8;
    part(asm('capbase', root, { title: "金融资本", sub: `需要 ${$(M.NEED)}，已筹集 ${$(M.RAISED)}` }), box(12, 0.3, 2.8, 0.04), { pal: 'base', tone: 'lo', name: "金融资本", pos: [X, base - 0.15, 0] });
    const nd = asm('need', root, { title: "开业需要什么", sub: `启动成本 ${$(M.STARTUP_TOTAL)} 加 ${$(M.RESERVE)} 的现金储备，撑到盈亏平衡` });
    const ns = block(nd, 'dark', "启动成本"), nr = block(nd, 'base', "现金储备");
    const ow = block(asm('owner', root, { title: "创始人的储蓄", sub: `${$(M.OWNER)}：自举，换取股份` }), 'paper', "创始人的储蓄");
    const iv = block(asm('investor', root, { title: "来自投资者的股权", sub: `${$(M.INVESTOR)} 换 ${pc(M.STAKE, 0)} 的股份：一位部分所有者` }), 'blue', "投资者的股权");
    const ln = block(asm('loan', root, { title: "一笔贷款", sub: `${$(M.LOAN)}，年利率 ${pc(M.RATE, 0)}：连本带息偿还` }), 'red', "贷款");
    let a = 0, b = [0, 0, 0];
    const pieces = [[ow, M.OWNER], [iv, M.INVESTOR], [ln, M.LOAN]];
    labels.push(mark('needed', () => V(X - 2.8, base - 0.7, D), 'board'), mark('raised', () => V(X + 2.2, base - 0.7, D), 'board'),
      live(() => a > 0.5 ? V(X - 5.1, base + M.STARTUP_TOTAL * k / 2, 0) : null, () => `启动成本 ${$(M.STARTUP_TOTAL)}`, 'tick'),
      live(() => a > 0.5 ? V(X - 5.1, base + (M.STARTUP_TOTAL + M.RESERVE / 2) * k, 0) : null, () => `现金储备 ${$(M.RESERVE)}`, 'tick'),
      ...pieces.map(([, v], i) => live(() => b[i] > 0.5 ? V(X + 4.1, base + (pieces.slice(0, i).reduce((s, p) => s + p[1], 0) + v / 2) * k, 0) : null,
        () => [`创始人的储蓄 ${$(M.OWNER)}`, `investor ${$(M.INVESTOR)}`, `loan ${$(M.LOAN)}`][i], ['board', "vec blue", "vec red"][i])));
    ups.push(s => {
      const u = M.runU(M.clk(s)), out = 1 - smooth(0.9, 0.99, u);
      a = smooth(0.04, 0.2, u) * out; b = [0, 1, 2].map(i => smooth(0.26 + i * 0.14, 0.38 + i * 0.14, u) * out);
      place(ns, X - 4.0, X - 1.6, base, base + M.STARTUP_TOTAL * k * a, -D / 2, D / 2);
      place(nr, X - 4.0, X - 1.6, base + M.STARTUP_TOTAL * k * a, base + (M.STARTUP_TOTAL + M.RESERVE) * k * a, -D / 2, D / 2);
      let y = base;
      pieces.forEach(([m, v], i) => { place(m, X + 1.0, X + 3.4, y, y + v * k * b[i], -D / 2, D / 2); y += v * k * b[i]; });
    });
  }

  // ---------- 3.5 returns: a share's price over a year, and the year's rate of return ----------
  {
    const X = ST.returns, S = M.SHARE;
    const B = board(root, X - 13, -3.4, [0, 12], [40, 60], [0.82, 0.34], [1, 5], [3, 5]);
    const pr = asm('price', root, { title: "股票的价格", sub: `以 ${$(S.buy)} 买入，一年后以 ${$(S.sell)} 卖出` });
    const c = liveCurve(B, pr, { pal: 'red', r: 0.045, name: "股价" });
    const d = dot(pr, { r: 0.17, pal: 'red', name: "当前价格" }); d.userData.home = null;
    const R = board(root, X + 2.2, -3.4, [0, 3], [-20, 20], [2.4, 0.17], [1, 5], [1, 10]);
    const rt = asm('rets', root, { title: "年收益率", sub: "（收入 + 资本利得）÷ 买入价格" });
    const cases = [[S.ret, 'red', "股票：股息和收益"], [M.BOND.ret, 'blue', "债券：利息和收益"], [M.SHARE_LOSS.ret, 'dark', "下跌的股票"]];
    const rb = cases.map(([, pal, name]) => block(rt, pal, name));
    let m = 0, g = 0;
    labels.push(...B.tickLabels({ xName: "持有月数", yName: "股价（$）", skipY: [40] }), ...R.tickLabels({ xTicks: false, xName: '', yName: "收益率（%）" }),
      live(() => B.P(m, M.priceAt(m) + 1.6, 0.3), () => `$${M.priceAt(m).toFixed(2)}`, "vec red"),
      ...cases.map(([r, , name], i) => live(() => g > 0.6 ? R.P(i + 0.5, r * 100 + (r < 0 ? -2.8 : 2.4), 0.3) : null, () => `${name.split(':')[0]} ${(r * 100).toFixed(1)}%`, 'tick')));
    ups.push(s => {
      const cc = M.clk(s); m = M.monthAt(cc); g = M.build(cc, 1);
      c.set(t => M.priceAt(t), 0, Math.max(m, 1e-3)); putAt(B, d, m, M.priceAt(m), 0.2);
      cases.forEach(([r], i) => bar(R, rb[i], i + 0.5, 0.6, 0, r * 100 * g, 0.4));
    });
  }

  // ---------- 3.5 the pitch: the business plan, and the valuation the investor's price implies ----------
  {
    const X = ST.pitch, PLAN = ["价值主张", "市场调研", "营销战略", "财务预测", "领导团队"];
    const pl = asm('plan', root, { title: "商业计划", sub: "贷款人和投资者在出资之前要求看的东西" });
    const paper = shadeMat('paper'), red = shadeMat('red');
    const sh = PLAN.map((n, i) => { const m = part(pl, box(2.0, 2.8, 0.08, 0.02), { pal: 'paper', name: n, pos: [X - 10 + i * 2.4, 0, 0] }); m.userData.home = null; return m; });
    const ring = asm('stake', root, { title: "谁拥有这家工作室", sub: `投资者用 ${$(M.INVESTOR)} 换得 ${pc(M.STAKE, 0)}：估值 ${$(M.POST)}` });
    const rg = new THREE.Group(); ring.add(rg); rg.position.set(X + 6, 0, 0); rg.rotation.x = Math.PI / 2;
    const wedge = (a0, len, pal, name) => part(rg, new THREE.CylinderGeometry(3, 3, 0.5, 64, 1, false, a0, len), { pal, name });
    wedge(0, 2 * Math.PI * (1 - M.STAKE), 'paper', `Founder: ${pc(1 - M.STAKE, 0)}`); wedge(2 * Math.PI * (1 - M.STAKE), 2 * Math.PI * M.STAKE, 'blue', `Investor: ${pc(M.STAKE, 0)}`);
    let t = M.turn(0, PLAN.length);
    labels.push(...PLAN.map((n, i) => mark(n, () => V(X - 10 + i * 2.4, -1.9 + (i % 2) * -0.45, 0.2), 'tick')),
      mark(`founder ${pc(1 - M.STAKE, 0)}`, () => V(X + 5.2, 0.6, 0.6), 'vec'), mark(`investor ${pc(M.STAKE, 0)}`, () => V(X + 7.9, 1.6, 0.6), "vec blue"),
      mark(`${$(M.INVESTOR)} ÷ ${pc(M.STAKE, 0)} = ${$(M.POST)}`, () => V(X + 3.0, -3.9, 0), 'board'));
    ups.push(s => {
      const c = M.clk(s); t = M.turn(c, PLAN.length);
      sh.forEach((m, i) => { const e = i === t.k ? env(t.u) : 0; m.position.set(X - 10 + i * 2.4, 1.6 * e, 1.2 * e); m.material = e > 0.3 ? red : paper; });
      rg.rotation.y = 2 * Math.PI * M.runU(c);
    });
  }

  // ---------- 3.6 the income statement as a waterfall, Year 1 then Year 2 ----------
  {
    const X = ST.income, B = board(root, X - 6.4, -4.2, [0, 8], [0, 150], [1.6, 0.056], [1, 10], [1, 30]);
    const NAMES = ['revenue', "销货成本", "毛利润", "营业费用", "营业利润", 'interest', 'taxes', "净利润"];
    const steps = y => fall([[y.rev, 1], [-y.cogs], [y.gp, 1], [-y.opexT], [y.op, 1], [-y.interest], [-y.tax], [y.net, 1]].map(([v, t]) => [v / 1000, t]));
    const left = asm('isbars', root, { title: "剩下的部分", sub: "收入、毛利润、营业利润" });
    const ded = asm('isded', root, { title: "每一项成本占去多少", sub: "销货成本、营业费用、利息、税款" });
    const net = asm('net', root, { title: "净利润", sub: "最后一行：所有者赚到的钱" });
    const bars8 = NAMES.map((n, i) => block(i === 7 ? net : [1, 3, 5, 6].includes(i) ? ded : left, i === 7 ? 'ink' : [1, 3, 5, 6].includes(i) ? 'red' : 'blue', n));
    let y = M.Y1, f = steps(y), prog = 0, yr = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "千美元" }),
      ...NAMES.map((n, i) => mark(n, () => B.P(i + 0.5, 0).add(V(0.5, -0.5 - (i % 2) * 0.4, 0.3)), 'tick')),
      live(() => V(X - 6.2, 5.1, 0), () => `<b>第 ${yr + 1} 年</b>：${y.mugs.toLocaleString('en-US')} 个杯子，每个 ${$(M.PRICE)}`, 'board'),
      ...NAMES.map((n, i) => live(() => prog > i + 0.7 ? B.P(i + 0.5, f[i].hi + 6, 0.4) : null, () => $(Math.abs(f[i].v) * 1000), 'tick')));
    ups.push(s => {
      const t = M.yearNow(M.clk(s)); yr = t.k; y = yr ? M.Y2 : M.Y1; f = steps(y);
      prog = 8 * smooth(0.04, 0.6, t.u) * (1 - smooth(0.9, 0.99, t.u));
      f.forEach((st, i) => bar(B, bars8[i], i + 0.5, 0.7, st.lo, st.lo + (st.hi - st.lo) * clamp(prog - i), 0.4));
    });
  }

  // ---------- 3.6 profit margins, Year 1 against Year 2 ----------
  {
    const X = ST.margins, B = board(root, X - 6, -4.2, [0, 3], [0, 50], [3.6, 0.16], [1, 5], [1, 10]);
    const K = [["毛利率", 'gpm'], ["营业利润率", 'opm'], ["净利率", 'npm']];
    const a1 = asm('my1', root, { title: "第 1 年", sub: `收入 ${$(M.Y1.rev)}` }), a2 = asm('my2', root, { title: "第 2 年", sub: `收入 ${$(M.Y2.rev)}` });
    const b1 = K.map(([n]) => block(a1, 'blue', `第 1 年 ${n}`)), b2 = K.map(([n]) => block(a2, 'red', `第 2 年 ${n}`));
    let g = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "利润率（占收入的 %）" }), ...K.map(([n], i) => mark(n, () => B.P(i + 0.5, 0).add(V(0.9, -0.55, 0.3)), 'tick')),
      mark("第 1 年", () => B.P(2.6, 47, 0.2), "vec blue"), mark("第 2 年", () => B.P(2.6, 42, 0.2), "vec red"),
      ...K.flatMap(([, k], i) => [[M.Y1, -0.42], [M.Y2, 0.42]].map(([y, dx]) => live(() => g > 0.6 ? B.P(i + 0.5 + dx * 0.55, y[k] * 100 * g + 2.2, 0.4) : null, () => pc(y[k]), 'tick'))));
    ups.push(s => {
      g = M.build(M.clk(s), 1);
      K.forEach(([, k], i) => { bar(B, b1[i], i + 0.5 - 0.2, 0.36, 0, M.Y1[k] * 100 * g); bar(B, b2[i], i + 0.5 + 0.2, 0.36, 0, M.Y2[k] * 100 * g); });
    });
  }

  // ---------- 3.6 the projected Year 3 against the actual Year 2 ----------
  {
    const X = ST.plan, B = board(root, X - 6, -4.2, [0, 4], [0, 180], [2.8, 0.046], [1, 20], [1, 40]);
    const K = [['revenue', 'rev'], ["销货成本", 'cogs'], ["营业费用", 'opexT'], ["净利润", 'net']];
    const ac = asm('actual', root, { title: "第 2 年，实际", sub: "来自利润表" });
    const pj = asm('proj', root, { title: "第 3 年，预测", sub: `价格 ${$(M.PRICE3)}，${M.Y3.mugs.toLocaleString('en-US')} 个杯子，来自市场调研和计划成本` });
    const b1 = K.map(([n]) => block(ac, 'blue', `第 2 年 ${n}`)), b2 = K.map(([n]) => block(pj, 'red', `第 3 年 ${n}（预测）`, { opacity: 0.55 }));
    let g = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "千美元" }), ...K.map(([n], i) => mark(n, () => B.P(i + 0.5, 0).add(V(0.7, -0.55, 0.3)), 'tick')),
      mark("第 2 年实际", () => B.P(2.9, 172, 0.2), "vec blue"), mark("第 3 年预测", () => B.P(2.9, 158, 0.2), "vec red"),
      ...K.flatMap(([, k], i) => [[M.Y2, -0.42], [M.Y3, 0.42]].map(([y, dx]) => live(() => g > 0.6 ? B.P(i + 0.5 + dx * 0.6, y[k] / 1000 * g + 7, 0.4) : null, () => $(y[k]), 'tick'))));
    ups.push(s => {
      g = M.build(M.clk(s), 1);
      K.forEach(([, k], i) => { bar(B, b1[i], i + 0.5 - 0.22, 0.4, 0, M.Y2[k] / 1000 * g); bar(B, b2[i], i + 0.5 + 0.22, 0.4, 0, M.Y3[k] / 1000 * g); });
    });
  }

  // ---------- 3.7 the balance sheet: assets against liabilities plus owners' equity ----------
  {
    const X = ST.balance, base = -3.8, k = 8.2 / M.BS2.A, D = 1.8;
    part(asm('bsbase', root, { title: "资产负债表", sub: "每年年末的快照" }), box(14, 0.3, 2.8, 0.04), { pal: 'base', tone: 'lo', name: "资产负债表", pos: [X, base - 0.15, 0] });
    const aA = asm('bsa', root, { title: "资产", sub: "流动资产（现金、应收账款、存货）、长期资产（设备）、无形资产（商标）" });
    const lA = asm('bsl', root, { title: "负债", sub: "流动负债（应付账款、今年的贷款还款）和长期负债（贷款的其余部分）" });
    const eA = asm('bse', root, { title: "所有者权益", sub: "股本和留存收益：企业的净资产" });
    const rows = b => [[...b.ca, ...b.la, ...b.ia], [...b.cl, ...b.ll], b.eq];
    const PAL = [['blue', 'blue', 'blue', 'dark', 'base'], ['red', 'red', 'red'], ['paper', 'base']], PAR = [aA, lA, eA];
    const R1 = rows(M.BS1), R2 = rows(M.BS2);
    const blocks = R1.map((col, c) => col.map(([n], i) => block(PAR[c], PAL[c][i], n)));
    let g = 0, cur = R1;
    const ys = (c, i) => { const st = c === 2 ? cur[1].reduce((a, r) => a + r[1], 0) : 0; return st + cur[c].slice(0, i).reduce((a, r) => a + r[1], 0); };
    const beam = rod(asm('bsequal', root, { title: "资产 = 负债 + 所有者权益", sub: "资产负债表等式" }), { r: 0.05, pal: 'ink', tone: 'hi', name: "两边持平" });
    // labels carry the nearer year's figures, and only while the blocks rest on one year (not mid-change)
    const near = () => (g < 0.5 ? M.BS1 : M.BS2), still = () => g < 0.02 || g > 0.98, sumOf = a => a.reduce((x, r) => x + r[1], 0);
    labels.push(mark('assets', () => V(X - 3.2, base - 0.7, D), "vec blue"), mark("负债 + 所有者权益", () => V(X + 1.4, base - 0.7, D), 'board'),
      live(() => V(X - 6.4, 5.2, 0), () => `${M.NAME}, ${g < 0.5 ? M.BAL_WHO[0] : M.BAL_WHO[1]}: ${$(near().A)} = ${$(near().L)} + ${$(near().EQ)}`, 'board'),
      ...R1[0].map(([n], i) => live(() => still() && cur[0][i][1] > 1500 ? V(X - 4.6, base + (ys(0, i) + cur[0][i][1] / 2) * k, 0) : null, () => `${n} ${$(rows(near())[0][i][1])}`, 'tick')),
      live(() => still() ? V(X + 4.6, base + sumOf(cur[1]) * k / 2, 0) : null, () => `liabilities ${$(near().L)}`, "vec red"),
      ...R1[2].map(([n], i) => live(() => still() ? V(X + 4.6, base + (ys(2, i) + cur[2][i][1] / 2) * k, 0) : null, () => `${n.split(' (')[0]} ${$(near().eq[i][1])}`, 'board')));
    ups.push(s => {
      const t = M.yearNow(M.clk(s)); g = t.k === 0 ? smooth(0.55, 0.9, t.u) : 1 - smooth(0.55, 0.9, t.u);
      cur = R1.map((col, c) => col.map(([n, v], i) => [n, v + (R2[c][i][1] - v) * g]));
      [0, 1, 2].forEach(c => cur[c].forEach((r, i) => { const x = c ? X + 2.4 : X - 2.4, y0 = base + ys(c, i) * k; place(blocks[c][i], x - 1.4, x + 1.4, y0, y0 + r[1] * k, -D / 2, D / 2); }));
      const top = base + cur[0].reduce((a, r) => a + r[1], 0) * k + 0.08; setRod(beam, V(X - 4.2, top, 0), V(X + 4.2, top, 0));
    });
  }

  // ---------- 3.7 working capital: current assets against current liabilities ----------
  {
    const X = ST.wc, base = -3.8, k = 7.6 / 26000, D = 1.8;
    part(asm('wcbase', root, { title: "营运资本", sub: "流动资产减去流动负债" }), box(10, 0.3, 2.8, 0.04), { pal: 'base', tone: 'lo', name: "营运资本", pos: [X, base - 0.15, 0] });
    const ca = block(asm('ca', root, { title: "流动资产", sub: "现金、应收账款、存货：一年内变成现金" }), 'blue', "流动资产");
    const cl = block(asm('cl', root, { title: "流动负债", sub: "应付账款、短期债务、今年的贷款还款、应计费用" }), 'red', "流动负债");
    let v = [0, 0], t = M.turn(0, 3);
    labels.push(mark("流动资产", () => V(X - 2.2, base - 0.7, D), "vec blue"), mark("流动负债", () => V(X + 2.2, base - 0.7, D), "vec red"),
      live(() => V(X - 5, 5.0, 0), () => `<b>${M.WC_CASES[t.k][0]}</b>：营运资本 ${$(v[0] - v[1])}`, 'board'),
      live(() => V(X - 2.2, base + v[0] * k + 0.5, 0), () => $(v[0]), "vec blue"), live(() => V(X + 2.2, base + v[1] * k + 0.5, 0), () => $(v[1]), "vec red"));
    ups.push(s => {
      t = M.turn(M.clk(s), 3);
      const p = M.WC_CASES[(t.k + 2) % 3], c = M.WC_CASES[t.k], g = smooth(0.05, 0.3, t.u);
      v = [p[1] + (c[1] - p[1]) * g, p[2] + (c[2] - p[2]) * g];
      place(ca, X - 3.4, X - 1.0, base, base + v[0] * k, -D / 2, D / 2); place(cl, X + 1.0, X + 3.4, base, base + v[1] * k, -D / 2, D / 2);
    });
  }

  // ---------- 3.7 a household's net worth ----------
  {
    const X = ST.networth, base = -3.8, k = 8.2 / M.HH.A, D = 1.8;
    part(asm('hhbase', root, { title: "一个家庭的净资产表", sub: "假设" }), box(12, 0.3, 2.8, 0.04), { pal: 'base', tone: 'lo', name: "净资产", pos: [X, base - 0.15, 0] });
    const ha = asm('hha', root, { title: "这个家庭的资产", sub: "储蓄和投资、房产、个人物品" });
    const hl = asm('hhl', root, { title: "这个家庭的负债", sub: "贷款和信用卡余额" });
    const nw = asm('nw', root, { title: "净资产", sub: `资产减去负债：${$(M.HH.NW)}` });
    const A = M.HH_A.map(([n]) => block(ha, 'blue', n)), L = M.HH_L.map(([n]) => block(hl, 'red', n)), N = block(nw, 'paper', "净资产", { tone: 'hi' });
    let prog = 0;
    const n = M.HH_A.length + M.HH_L.length + 1;
    labels.push(mark('assets', () => V(X - 2.4, base - 0.7, D), "vec blue"), mark("负债 + 净资产", () => V(X + 1.0, base - 0.7, D), 'board'),
      ...M.HH_A.map(([nm, v], i) => live(() => prog > i + 0.6 ? V(X - 4.5, base + (M.HH_A.slice(0, i).reduce((a, r) => a + r[1], 0) + v / 2) * k, 0) : null, () => `${nm} ${$(v)}`, 'tick')),
      ...M.HH_L.map(([nm, v], i) => live(() => prog > M.HH_A.length + i + 0.6 && v > 2000 ? V(X + 4.3, base + (M.HH_L.slice(0, i).reduce((a, r) => a + r[1], 0) + v / 2) * k, 0) : null, () => `${nm} ${$(v)}`, 'board')),
      live(() => prog > n - 0.4 ? V(X + 4.3, base + (M.HH.L + M.HH.NW / 2) * k, 0) : null, () => `<b>净资产 ${$(M.HH.NW)}</b>`, 'board'));
    ups.push(s => {
      prog = M.build(M.clk(s), n);
      let y = 0; M.HH_A.forEach(([, v], i) => { const f = clamp(prog - i); place(A[i], X - 3.4, X - 1.0, base + y * k, base + (y + v * f) * k, -D / 2, D / 2); y += v; });
      y = 0; M.HH_L.forEach(([, v], i) => { const f = clamp(prog - M.HH_A.length - i); place(L[i], X + 1.0, X + 3.4, base + y * k, base + (y + v * f) * k, -D / 2, D / 2); y += v; });
      place(N, X + 1.0, X + 3.4, base + y * k, base + (y + M.HH.NW * clamp(prog - n + 1)) * k, -D / 2, D / 2);
    });
  }

  // ---------- 3.8 the cash flow statement as a waterfall ----------
  {
    const X = ST.cash, C = M.CF2, B = board(root, X - 6, -4.2, [0, 5], [0, 25], [2.4, 0.33], [1, 2.5], [1, 5]);
    const NAMES = ["现金，第 2 年初", 'operating', 'investing', 'financing', "现金，第 2 年末"];
    const f = fall([[M.CASH1, 1], [C.operating], [C.investing], [C.financing], [M.CASH2, 1]].map(([v, t]) => [v / 1000, t]));
    const bal = asm('cashbal', root, { title: "现金余额", sub: `第 2 年初 ${$(M.CASH1)}，年末 ${$(M.CASH2)}` });
    const cfo = asm('cfo', root, { title: "经营活动现金流量", sub: `客户付了 ${$(C.customers)}；供应商、员工、利息和税款拿走 ${$(C.supEmp + C.interest + C.tax)}` });
    const cfi = asm('cfi', root, { title: "投资活动现金流量", sub: `第二座窑炉：${$(-C.investing)}` });
    const cff = asm('cff', root, { title: "筹资活动现金流量", sub: `贷款本金 ${$(M.REPAY)} 和股息 ${$(M.Y2.div)}` });
    const bs = [block(bal, 'blue', "期初现金"), block(cfo, 'blue', "经营活动现金流量"), block(cfi, 'red', "投资活动现金流量"), block(cff, 'red', "筹资活动现金流量"), block(bal, 'ink', "期末现金")];
    let prog = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "千美元" }), ...NAMES.map((n, i) => mark(n, () => B.P(i + 0.5, 0).add(V(0.6, -0.5 - (i % 2) * 0.4, 0.3)), 'tick')),
      ...f.map((st, i) => live(() => prog > i + 0.7 ? B.P(i + 0.5, st.hi + 1.2, 0.4) : null, () => (i && i < 4 ? (st.v < 0 ? '−' : '+') : '') + $(Math.abs(st.v) * 1000), 'tick')));
    ups.push(s => {
      prog = M.build(M.clk(s), 5);
      f.forEach((st, i) => { const g = clamp(prog - i), up = st.v >= 0 || i === 4; bar(B, bs[i], i + 0.5, 0.7, up ? st.lo : st.hi - (st.hi - st.lo) * g, up ? st.lo + (st.hi - st.lo) * g : st.hi, 0.4); });
    });
  }

  // ---------- 3.8 profit is not cash: from net profit to the change in cash ----------
  {
    const X = ST.bridge, B = board(root, X - 6.2, -4.2, [0, 8], [-8, 10], [1.55, 0.45], [1, 1], [1, 2]);
    const steps = M.BRIDGE.map(([, v], i) => [v / 1000, i === 0]).concat([[M.CF2.net / 1000, true]]);
    const f = fall(steps);
    const ni = asm('bni', root, { title: "净利润", sub: `利润表上的 ${$(M.Y2.net)}` });
    const adj = asm('badj', root, { title: "尚未变成现金的利润", sub: "应收账款和存货增加，应付账款增加：营运资本" });
    const oth = asm('bother', root, { title: "不经利润表而花出的现金", sub: "设备、贷款本金、股息" });
    const net = asm('bnet', root, { title: "现金的变化", sub: `${$(M.CF2.net)}：为负，尽管利润为正` });
    const NAMES = ["净利润", "应收账款增加", "存货增加", "应付账款增加", 'kiln', "已偿还的贷款", 'dividend', "现金变化"];
    const bs = f.map((st, i) => block(i === 0 ? ni : i < 4 ? adj : i < 7 ? oth : net, i === 7 ? 'red' : st.v < 0 ? 'dark' : 'blue', NAMES[i]));
    let prog = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "千美元", skipY: [] }), ...NAMES.map((n, i) => mark(n, () => B.P(i + 0.5, -8).add(V(0.5, -0.4 - (i % 2) * 0.4, 0.3)), 'tick')),
      ...f.map((st, i) => live(() => prog > i + 0.7 ? B.P(i + 0.5, (st.v < 0 && i ? st.lo - 0.9 : st.hi + 0.7), 0.4) : null, () => (st.v < 0 ? '−' : i && i < 7 ? '+' : '') + $(Math.abs(st.v) * 1000), 'tick')));
    ups.push(s => {
      prog = M.build(M.clk(s), f.length);
      f.forEach((st, i) => { const g = clamp(prog - i), dn = st.v < 0; bar(B, bs[i], i + 0.5, 0.7, dn ? st.hi - (st.hi - st.lo) * g : st.lo, dn ? st.hi : st.lo + (st.hi - st.lo) * g, 0.4); });
    });
  }

  // ---------- 3.9 ethics: true against reported profit, and the controls that catch the gap ----------
  {
    const X = ST.ethics, B = board(root, X - 9, -4.2, [0, 2], [0, 30], [2.6, 0.27], [1, 5], [1, 10]);
    const tr = block(asm('truth', root, { title: "真实的净利润", sub: `${$(M.Y2.net)}，来自真实的销售` }), 'blue', "真实的净利润");
    const ck = block(asm('cooked', root, { title: "报告的净利润", sub: `含 ${$(M.FAKE)} 的虚构销售：${$(M.COOKED.net)}` }), 'red', "报告的净利润");
    const ct = asm('controls', root, { title: "控制措施", sub: "行为准则、审计、现金处理规则" });
    const py = i => 3.0 - i * 2.2;   // the controls stand in a column, each with its name beside it
    const plinth = M.CONTROLS.map((n, i) => { const m = part(ct, box(1.8, 1.2, 1.2, 0.04), { pal: 'paper', name: n, pos: [X + 0.6, py(i), 0] }); m.userData.home = null; return m; });
    const paper = shadeMat('paper'), red = shadeMat('red');
    let fk = 0, t = M.controlNow(0);
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "净利润（$ 千）" }),
      mark('true', () => B.P(0.5, 0).add(V(0.4, -0.5, 0.3)), 'tick'), mark('reported', () => B.P(1.5, 0).add(V(0.5, -0.5, 0.3)), 'tick'),
      mark($(M.Y2.net), () => B.P(0.5, M.Y2.net / 1000 + 1.6, 0.4), "vec blue"),
      live(() => B.P(1.5, (M.Y2.net + (M.COOKED.net - M.Y2.net) * fk) / 1000 + 1.6, 0.4), () => $(M.Y2.net + (M.COOKED.net - M.Y2.net) * fk), "vec red"),
      ...M.CONTROLS.map((n, i) => mark(n, () => V(X + 2.0, py(i), 0.6), 'board')),
      live(() => fk > 0.5 ? V(X - 8.5, 5.0, 0) : null, () => "虚构的销售抬高了利润", 'board'));
    ups.push(s => {
      const c = M.clk(s); fk = M.fakeAt(c); t = M.controlNow(c);
      bar(B, tr, 0.5, 0.8, 0, M.Y2.net / 1000, 0.5); bar(B, ck, 1.5, 0.8, 0, (M.Y2.net + (M.COOKED.net - M.Y2.net) * fk) / 1000, 0.5);
      plinth.forEach((m, i) => { const e = i === t.k ? env(t.u) : 0; m.position.z = 1.4 * e; m.material = e > 0.3 ? red : paper; });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
