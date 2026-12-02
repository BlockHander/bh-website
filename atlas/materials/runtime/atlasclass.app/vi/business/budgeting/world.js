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
      const g = asm(`tx-${t.k}`, root, { title: t.name, sub: `trên ${t.on}` });
      part(g, box(1.5, 1.4, 1.3, 0.06), { pal: 'paper', tone: 'mid', name: `${t.name.toLowerCase()} đánh trên: ${t.on}`, pos: [xs(i), top - 0.7, 0] });
      part(g, box(1.5, 0.32, 1.3, 0.04), { pal: 'dark', tone: 'mid', name: t.name, pos: [xs(i), top + 0.16, 0], ex: [0, 0.6, 0] });
      labels.push(mark(`<b>${t.name}</b>`, () => V(xs(i), top - 1.75 - (i % 2) * 0.4, 0.7)));
    });
    const now = asm('taxnow', root, { title: "Loại thuế đến lượt", sub: "ai thu, và thu trên cái gì" });
    const red = moved(part(now, box(1.56, 0.36, 1.36, 0.04), { pal: 'red', tone: 'hi', name: "Loại thuế đang được giải thích" }));
    let t = M.taxesAt(0);
    const eg = k => ({ income: `${usd0(M.FEDW)} bị khấu trừ mỗi kỳ lương`, gains: `thuế suất dài hạn ${M.LTCG.join(', ')}%`, payroll: `${pc(M.FICA_EMP, 2)} tiền lương, người sử dụng lao động đóng tương ứng`,
      property: `${usd0(M.PROP.value)} × ${pc(M.PROP.rate)} = ${usd0(M.PROP_TAX)} một năm`, sales: `${usd(M.SALES.price)} × ${pc(M.SALES.rate)} = ${usd(M.SALES_TAX)}` })[k];
    labels.push(live(() => V(X, 2.5, 0), () => `<b>${M.TAXES[t.k].name}</b>, trên ${M.TAXES[t.k].on}:<br>${M.TAXES[t.k].who}`, 'board'),
      live(() => V(xs(t.k), top + 0.75 + 1.3 * env(t.v), 0.75), () => eg(M.TAXES[t.k].k), "vec red"));
    ups.push(s => { t = M.taxesAt(M.clk(s, 'taxes')); red.position.set(xs(t.k), top + 0.16 + 1.3 * env(t.v), 0); red.visible = env(t.v) > 0.02; });
  }

  // ---------- 5.1 payroll taxes: Social Security and Medicare, the employee's, the employer's, the self-employed's ----------
  {
    const B = board(root, ST.fica - 3.3, -2.7, [0, 3], [0, 16], [2.2, 0.33], [0, 1], [10, 2]);
    const ss = asm('ss', root, { title: "An sinh Xã hội", sub: `${pc(M.FICA.ss)} từ người lao động và ${pc(M.FICA.ss)} từ người sử dụng lao động, đến mức lương tính thuế tối đa` });
    const md = asm('med', root, { title: "Medicare", sub: `${pc(M.FICA.med, 2)} từ mỗi bên, trên toàn bộ tiền lương` });
    const cols = M.FICA_COLS.map(([who], i) => [slab(ss, 'red', `An sinh Xã hội: ${who}`), slab(md, 'blue', `Medicare: ${who}`)]);
    guide(root, COLOR.lo).set(B.P(0, M.FICA_EMP * 100, 0.03), B.P(3, M.FICA_EMP * 100, 0.03));
    const g = [0, 0, 0];
    labels.push(...axes(B, '', '%', '', { xTicks: false }),
      mark(pc(M.FICA_EMP, 2), () => B.P(3, M.FICA_EMP * 100).add(V(0.45, 0, 0)), 'tick'),
      mark("thuế lương, % tiền lương (FICA)", () => B.P(1.5, 16).add(V(0, 0.45, 0)), 'board'),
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
    const mg = asm('marg', root, { title: "Thuế suất biên", sub: "thuế suất trên mỗi đô la tiếp theo, từng bậc một" });
    const ends = M.BRACKETS.map(([lo], i) => [lo / 1000, i + 1 < M.BRACKETS.length ? M.BRACKETS[i + 1][0] / 1000 : 140]);
    M.BRACKETS.forEach(([, r], i) => { setRod(rod(mg, { r: 0.05, pal: 'red', name: `Bậc ${pc(r, 0)}` }), B.P(ends[i][0], r * 100, 0.06), B.P(ends[i][1], r * 100, 0.06)); });
    ends.slice(1).forEach(([a], i) => guide(mg, COLOR.lo).set(B.P(a, M.BRACKETS[i][1] * 100, 0.04), B.P(a, M.BRACKETS[i + 1][1] * 100, 0.04)));
    const av = asm('avg', root, { title: "Thuế suất trung bình", sub: "tổng thuế ÷ thu nhập chịu thuế: luôn thấp hơn mức thuế suất cao nhất phải nộp" });
    curve(B, av, x => M.avgRate(x * 1000) * 100, 0.5, 140, { r: 0.045, pal: 'blue', name: "Thuế suất trung bình" });
    const ar = asm('taxarea', root, { title: "Số thuế phải nộp", sub: "thuế suất của mỗi bậc nhân với thu nhập trong bậc đó: vùng dưới các bậc" });
    const area = region(B, ar, { pal: 'red', opacity: 0.22, name: "Thuế phải nộp", n: 420 });
    const inc = asm('income', root, { title: "Thu nhập chịu thuế", sub: "thu nhập sau các khoản khấu trừ" });
    const line = rod(inc, { r: 0.03, pal: 'ink', name: "Thu nhập chịu thuế" });
    const dm = moved(dot(inc, { r: 0.14, pal: 'red', name: "Thuế suất biên tại đây" })), da = moved(dot(inc, { r: 0.14, pal: 'blue', name: "Thuế suất trung bình tại đây" }));
    let x = 50;
    labels.push(...axes(B, 'income', 'rate', "thu nhập chịu thuế tính bằng $ nghìn · thuế suất tính bằng %"),
      mark("một biểu thuế đơn giản hóa (giả định)", () => B.P(70, 30).add(V(0, 0.45, 0)), 'board'),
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
    const tc = asm('taxcurve', root, { title: "Thuế phải nộp", sub: "theo biểu thuế đơn giản hóa, so với thu nhập chịu thuế" });
    curve(B, tc, T, 40, 70, { r: 0.04, pal: 'ink', name: "Thuế phải nộp" });
    const dd = asm('ded', root, { title: "Một khoản khấu trừ $2,000", sub: `cắt giảm thu nhập chịu thuế: trị giá thuế suất biên × $2,000 = ${usd0(M.CR_DED)}` });
    const dRod = rod(dd, { r: 0.06, pal: 'blue', name: "Thuế tiết kiệm nhờ khoản khấu trừ" }), dGuide = guide(dd, COLOR.blue);
    const cc = asm('cred', root, { title: "Một tín dụng thuế $2,000", sub: "cắt giảm chính số thuế, từng đô la một" });
    const cRod = rod(cc, { r: 0.06, pal: 'red', name: "Thuế tiết kiệm nhờ tín dụng thuế" });
    const bl = asm('crball', root, { title: "Thuế của cô", sub: `ở mức ${usd0(M.CR.x)} thu nhập chịu thuế` });
    const ball = moved(dot(bl, { r: 0.17, pal: 'ink', name: "Thu nhập chịu thuế và thuế" }));
    putAt(B, dot(bl, { r: 0.09, pal: 'dark', name: "Trước" }), x0, T(x0), 0.08);
    let e = M.crAt(0);
    labels.push(...axes(B, 'income', 'tax', "thu nhập chịu thuế và thuế, $ nghìn"),
      live(() => B.P(55, 10).add(V(0, 0.45, 0)), () => e.half ? "một tín dụng thuế: thuế giảm toàn bộ $2,000" : "một khoản khấu trừ: thu nhập giảm $2,000, thuế giảm thuế suất × $2,000", 'board'),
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
    const gr = asm('gross', root, { title: "Lương gộp", sub: `${usd0(M.PAY.salary)} một năm ÷ ${M.PAY.periods} kỳ lương` });
    slab(gr, 'paper', "Lương gộp").put(B, 0.12, 0.88, 0, M.GROSS);
    const pre = asm('pre', root, { title: "Các khoản khấu trừ tự nguyện trước thuế", sub: "401(k) và bảo hiểm y tế, do Maya chọn" });
    const mand = asm('mand', root, { title: "Các khoản khấu trừ bắt buộc", sub: "thuế thu nhập và thuế lương, khấu trừ theo luật" });
    const net = asm('net', root, { title: "Lương thực nhận", sub: "phần đến tài khoản ngân hàng của cô" });
    const blocks = M.STUB.map(([name, , kind]) => slab(kind === 'pre' ? pre : mand, kind === 'pre' ? 'blue' : 'red', name));
    const nb = slab(net, 'dark', "Lương thực nhận");
    const tops = M.STUB.map((_, i) => M.GROSS - M.sum(M.STUB.slice(0, i).map(l => l[1])));
    const g = M.STUB.map(() => 0); let gn = 0;
    const short = ['401(k)', 'health', 'federal', 'state', "An sinh XH", "Medicare"];
    labels.push(...axes(B, '', '$', '', { xTicks: false }),
      mark("một kỳ lương, từ gộp đến thực nhận ($)", () => B.P(4, 2000).add(V(0, 0.45, 0)), 'board'),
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
    const pl = asm('plan', root, { title: "Kế hoạch hằng tháng của Maya", sub: "thiết yếu (xám) và mong muốn (xanh), từng dòng" });
    const sv = asm('saving', root, { title: "Tiết kiệm", sub: "phần còn lại sau chi tiêu, trả cho chính mình trước" });
    const ru = asm('rule', root, { title: "Quy tắc kinh nghiệm 50/30/20", sub: "50% thiết yếu, 30% mong muốn, 20% tiết kiệm: một điểm xuất phát, không phải một điều luật" });
    const xs = [0]; M.BUDGET.forEach(b => xs.push(xs.at(-1) + b[1]));
    const lines = M.BUDGET.map(([name, , kind]) => slab(pl, kind === 'need' ? 'dark' : 'blue', name));
    const save = slab(sv, 'red', "Tiết kiệm: kế hoạch của Maya"), rsave = slab(sv, 'red', "Tiết kiệm: theo quy tắc");
    const rx = [0, M.RULE[0] * N, (M.RULE[0] + M.RULE[1]) * N, N];
    const rneed = slab(ru, 'dark', "Thiết yếu: theo quy tắc"), rwant = slab(ru, 'blue', "Mong muốn: theo quy tắc");
    let g = 0;
    const cut = (a, b) => [a, Math.min(b, g * N)];
    labels.push(...B.tickLabels({ yName: '', xName: '$' }).filter(l => l.cls !== 'tick' || !/^[012]$/.test(l.html)),
      mark(`một tháng lương thực nhận: ${usd(N)}`, () => B.P(1600, 2).add(V(0, 0.4, 0)), 'board'),
      mark("Kế hoạch của Maya", () => B.P(300, 1.75).add(V(0, 0.25, 0)), 'tick'), mark("quy tắc 50/30/20", () => B.P(400, 0.85).add(V(0, 0.25, 0)), 'tick'),
      live(() => g > 0.75 ? B.P(M.NEEDS / 2, 1.75).add(V(0, 0.25, 0.3)) : null, () => `thiết yếu ${usd0(M.NEEDS)} (${pc(M.NEEDS / N, 0)})`, 'vec'),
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
    const X = ST.pool, fy = -2.2, dr = asm('drivers', root, { title: "Những người mua bảo hiểm", sub: `${M.POOL.n} tài xế, mỗi người trả ${usd0(M.POOL.premium)} một năm` });
    const at = i => V(X - 4.6 + (i % 10) * 0.36, fy + 0.2, -1.62 + Math.floor(i / 10) * 0.36);
    const pawn = cyl(0.11, 0.36, 20);
    for (let i = 0; i < M.POOL.n; i++) part(dr, pawn, { pal: 'paper', tone: 'lo', name: "Một tài xế", pos: at(i).toArray() });
    part(dr, box(3.9, 0.12, 3.9, 0.03), { pal: 'base', tone: 'faint', name: "Các tài xế được bảo hiểm", pos: [X - 2.98, fy - 0.06, 0] });
    const cl = asm('claims', root, { title: "Các tổn thất", sub: `mỗi người có ${pc(M.POOL.p, 0)} khả năng chịu tổn thất ${usd0(M.POOL.loss)}: ${M.HIT.length} trong năm nay` });
    const hit = M.HIT.map(i => moved(part(cl, cyl(0.14, 0.46, 20), { pal: 'red', tone: 'hi', name: "Một tài xế có tổn thất", pos: at(i).toArray() })));
    const outs = M.HIT.map(() => arrow(cl, 'red', { r: 0.04, head: 0.24, headR: 0.12, name: "Một yêu cầu bồi thường được chi trả" }));
    const pl = asm('pool', root, { title: "Quỹ chung của công ty bảo hiểm", sub: "phí bảo hiểm thu vào, bồi thường chi ra: số đông trả cho số ít" });
    const tank = { x: X + 2.4, w: 2, h: 3.6 };
    part(pl, box(tank.w, tank.h, tank.w, 0.05), { pal: 'paper', tone: 'lo', name: "Quỹ chung", pos: [tank.x, fy + tank.h / 2, 0], mat: shadeMat('paper', { opacity: 0.22 }) });
    const fill = moved(part(pl, CUBE, { pal: 'blue', tone: 'mid', name: "Tiền trong quỹ chung" }));
    const inArrow = arrow(pl, 'blue', { r: 0.05, head: 0.3, headR: 0.15, name: "Phí bảo hiểm đã đóng vào" });
    let p = M.poolAt(0), amt = 0;
    labels.push(live(() => V(X - 0.6, 2.6, 0), () => p.claim > 0.5 ? `bồi thường chi ra: ${M.HIT.length} × ${usd0(M.POOL.loss)} = ${usd0(M.POOL_OUT)}` : p.hit > 0.5 ? `${M.HIT.length} trong ${M.POOL.n} tài xế có tổn thất ${usd0(M.POOL.loss)}` : `phí bảo hiểm thu vào: ${M.POOL.n} × ${usd0(M.POOL.premium)} = ${usd0(M.POOL_IN)}`, 'board'),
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
      const g = asm(`pol-${i}`, root, { title: `Bảo hiểm ${p.name}`, sub: p.what });
      part(g, box(1.65, 1.4, 1.3, 0.06), { pal: 'paper', tone: 'mid', name: `Bảo hiểm ${p.name}`, pos: [xs(i), top - 0.7, 0] });
      p.covers.forEach((c, j) => part(g, box(0.42, c ? 0.5 : 0.08, 0.8, 0.04), { pal: c ? 'blue' : 'base', tone: c ? 'mid' : 'faint', name: `Rủi ro ${M.RISKS[j][0]}: ${c ? 'covered' : "không được bao phủ"}`, pos: [xs(i) + (j - 1) * 0.5, top + (c ? 0.25 : 0.04), 0], ex: [0, 0.5, 0] }));
      labels.push(mark(`<b>${p.short ?? p.name}</b>`, () => V(xs(i), top - 1.75 - (i % 2) * 0.4, 0.7)));
    });
        const now = asm('polnow', root, { title: "Hợp đồng đến lượt", sub: "nó bao phủ những gì, và ai bắt buộc phải có" });
    const red = moved(part(now, box(1.71, 0.2, 1.36, 0.04), { pal: 'red', tone: 'hi', name: "Hợp đồng đang được giải thích" }));
    let t = M.polAt(0);
    labels.push(live(() => V(X, 2.4, 0), () => { const p = M.POLICIES[t.k]; return `<b>${p.name}</b>: ${p.what}<br>bao phủ rủi ro ${M.RISKS.filter((_, j) => p.covers[j]).map(r => r[0]).join(', ')} (xanh)`; }, 'board'));
    ups.push(s => { t = M.polAt(M.clk(s, 'policies')); red.position.set(xs(t.k), top + 0.75 + 0.9 * env(t.v), 0); red.visible = env(t.v) > 0.02; });
  }

  // ---------- 5.2 premium against deductible: a year's cost of two plans against the size of the loss ----------
  {
    const B = board(root, ST.deduct - 3.4, -2.7, [0, 4000], [0, 3500], [0.0017, 0.00154], [250, 250], [1000, 500]);
    const [A, Bp] = M.PLANS;
    const pa = asm('planA', root, { title: "Khấu trừ thấp", sub: `${usd0(A.prem)} một tháng, khấu trừ ${usd0(A.ded)}` });
    curve(B, pa, L => M.planCost(A, L), 0, 4000, { r: 0.045, pal: 'blue', name: "Gói khấu trừ thấp: chi phí một năm" });
    const pb = asm('planB', root, { title: "Khấu trừ cao", sub: `${usd0(Bp.prem)} một tháng, khấu trừ ${usd0(Bp.ded)}` });
    curve(B, pb, L => M.planCost(Bp, L), 0, 4000, { r: 0.045, pal: 'red', name: "Gói khấu trừ cao: chi phí một năm" });
    const cr = asm('cross', root, { title: "Hòa vốn", sub: `một khoản tổn thất ${usd0(M.DED_CROSS)} có chi phí như nhau ở cả hai gói` });
    putAt(B, dot(cr, { r: 0.13, pal: 'ink', name: "Tổn thất hòa vốn" }), M.DED_CROSS, M.planCost(A, M.DED_CROSS), 0.1);
    guide(cr, COLOR.lo).set(B.P(M.DED_CROSS, 0, 0.03), B.P(M.DED_CROSS, M.planCost(A, M.DED_CROSS), 0.03));
    const ls = asm('loss', root, { title: "Hóa đơn y tế năm nay", sub: "tổn thất: gói chi trả toàn bộ phần vượt quá mức khấu trừ" });
    const line = rod(ls, { r: 0.03, pal: 'ink', name: "Sự mất mát" });
    const da = moved(dot(ls, { r: 0.15, pal: 'blue', name: "Chi phí khấu trừ thấp" })), db = moved(dot(ls, { r: 0.15, pal: 'red', name: "Chi phí khấu trừ cao" }));
    let L = 0;
    labels.push(...axes(B, 'bills', 'cost', "hóa đơn và chi phí hằng năm của cô (phí bảo hiểm + phần cô tự trả), $"),
      mark("hai gói bảo hiểm y tế (giả định)", () => B.P(2000, 3500).add(V(0, 0.45, 0)), 'board'),
      mark("khấu trừ thấp", () => B.P(3300, M.planCost(A, 3300)).add(V(0, -0.35, 0)), "vec blue"),
      mark("khấu trừ cao", () => B.P(3300, M.planCost(Bp, 3300)).add(V(0, 0.35, 0)), "vec red"),
      mark(`chi phí bằng nhau ở mức ${usd0(M.DED_CROSS)}`, () => B.P(M.DED_CROSS, M.planCost(A, M.DED_CROSS)).add(V(0.2, -0.5, 0)), 'tick'),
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
    const bars = M.LOANS.map((l, i) => slab(asm(keys[i], root, { title: l.name[0].toUpperCase() + l.name.slice(1), sub: `${pc(M.loanApr(l), 0)} một năm; ${usd(M.loanCost(l))} để vay ${usd0(M.LOAN.amt)} trong ${M.LOAN.days} ngày` }), pals[i], l.name));
    const g = [0, 0, 0];
    labels.push(...axes(B, '', 'APR', "lãi suất phần trăm hằng năm, %", { xTicks: false }),
      mark(`ba đề nghị vay ${usd0(M.LOAN.amt)} trong ${M.LOAN.days} ngày (giả định)`, () => B.P(1.5, 450).add(V(0, 0.45, 0)), 'board'),
      ...M.LOANS.flatMap((l, i) => [mark(l.name, () => B.P(i + 0.5, 0).add(V(0, -0.35, 0)), 'tick'),
        live(() => g[i] > 0.9 ? B.P(i + 0.5, M.loanApr(l) * 100).add(V(0, 0.35, 0.3)) : null, () => `${pc(M.loanApr(l), 0)}: tốn ${usd(M.loanCost(l))}`, i === 2 ? "vec red" : 'vec')]));
    ups.push(s => bars.forEach((m, i) => { g[i] = M.fraudG(M.clk(s, 'fraud'), i); m.put(B, i + 0.22, i + 0.78, 0, M.loanApr(M.LOANS[i]) * 100 * g[i]); }));
  }

  // ---------- 5.3 a home: the monthly payment on $240,000 against the interest rate, 30 years and 15 ----------
  {
    const B = board(root, ST.house - 3.4, -2.7, [0, 10], [0, 3000], [0.68, 0.0018], [1, 250], [2, 500]);
    const [t30, t15] = M.MORT.terms;
    const m30 = asm('m30', root, { title: `${t30} năm, lãi suất cố định`, sub: "khoản trả thấp hơn, tiền lãi nhiều hơn hẳn" });
    curve(B, m30, r => M.payment(M.LOAN_AMT, r / 100, t30), 0, 10, { r: 0.045, pal: 'red', name: `khoản trả ${t30} năm` });
    const m15 = asm('m15', root, { title: `${t15} năm, lãi suất cố định`, sub: "khoản trả cao hơn, trả hết sớm hơn" });
    curve(B, m15, r => M.payment(M.LOAN_AMT, r / 100, t15), 0, 10, { r: 0.045, pal: 'blue', name: `khoản trả ${t15} năm` });
    const rt = asm('rate', root, { title: "Lãi suất", sub: "cố định suốt thời gian vay, hoặc điều chỉnh được" });
    const line = rod(rt, { r: 0.03, pal: 'ink', name: "Lãi suất" });
    const d30 = moved(dot(rt, { r: 0.15, pal: 'red', name: `khoản trả ${t30} năm hiện tại` })), d15 = moved(dot(rt, { r: 0.15, pal: 'blue', name: `khoản trả ${t15} năm hiện tại` }));
    let r = 6;
    labels.push(...axes(B, 'rate', '$', "lãi suất tính bằng % · khoản trả hằng tháng tính bằng $"),
      mark(`một ngôi nhà ${usd0(M.HOME.price)}, trả trước ${pc(M.HOME.down, 0)}: một khoản thế chấp ${usd0(M.LOAN_AMT)}`, () => B.P(5, 3000).add(V(0, 0.45, 0)), 'board'),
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
    const subs = ["một khoản trợ cấp từ 62 tuổi, càng hoãn lâu càng lớn, đến 70 tuổi", "tiết kiệm bằng khấu trừ vào lương khi còn đi làm", "tự tiết kiệm và đầu tư", "thu nhập từ việc tiếp tục làm việc"];
    const bs = M.RETIRE.map(([name], i) => slab(asm(keys[i], root, { title: name[0].toUpperCase() + name.slice(1), sub: subs[i] }), pals[i], name, { depth: 0.5 }));
    const nd = asm('rneed', root, { title: "Họ chi tiêu bao nhiêu", sub: `${usd0(M.RET_NEED)} một tháng khi nghỉ hưu` });
    const need = rod(nd, { r: 0.05, pal: 'red', name: "Chi tiêu hằng tháng" });
    setRod(need, B.P(0.05, M.RET_NEED, 0.6), B.P(0.95, M.RET_NEED, 0.6));
    const lo = M.RETIRE.map((_, i) => M.sum(M.RETIRE.slice(0, i).map(r => r[1])));
    const g = M.RETIRE.map(() => 0);
    labels.push(...axes(B, '', '$', '', { xTicks: false }),
      mark("thu nhập một tháng của một cặp vợ chồng đã nghỉ hưu (giả định)", () => B.P(0.5, 6000).add(V(0, 0.45, 0)), 'board'),
      mark(`spending ${usd0(M.RET_NEED)}`, () => B.P(0.95, M.RET_NEED).add(V(1.2, 0, 0)), "vec red"),
      ...M.RETIRE.map(([name, v], i) => live(() => g[i] > 0.9 ? B.P(0.75, lo[i] + v / 2).add(V(1.55, 0, 0.6)) : null, () => `${name} ${usd0(v)}`, 'tick')));
    // each layer stands on the ones below as they are now, so the stack never has a gap
    ups.push(s => { let y = 0; M.RETIRE.forEach(([, v], i) => { g[i] = M.retG(M.clk(s, 'retire'), i); bs[i].put(B, 0.25, 0.75, y, y + v * g[i]); y += v * g[i]; }); });
  }

  // ---------- 5.3 risk against expected return: six kinds of financial asset ----------
  {
    const B = board(root, ST.assets - 3.4, -2.7, [0, 40], [0, 10], [0.17, 0.54], [5, 1], [10, 2]);
    M.ASSETS.forEach((a, i) => {
      const g = asm(`as-${i}`, root, { title: a.name[0].toUpperCase() + a.name.slice(1), sub: `rủi ro ±${a.risk} điểm, lợi suất kỳ vọng ${a.ret}% một năm (minh họa)${a.insured ? "; được bảo hiểm" : ''}` });
      putAt(B, dot(g, { r: 0.17, pal: a.insured ? 'blue' : 'dark', name: a.name }), a.risk, a.ret, 0.1);
    });
    guide(root, COLOR.lo).set(B.P(0, 2.5, 0.03), B.P(40, 10, 0.03));
    const now = asm('asnow', root, { title: "Tài sản đến lượt", sub: "chỉ chấp nhận rủi ro cao hơn để đổi lấy lợi suất kỳ vọng cao hơn" });
    const ring = moved(part(now, new THREE.TorusGeometry(0.34, 0.06, 12, 40), { pal: 'red', tone: 'hi', name: "Tài sản đang được giải thích" }));
    let t = M.assetAt(0);
    const side = i => [V(1.25, -0.25, 0), V(0.5, 0.42, 0), V(1.2, -0.3, 0), V(0, 0.42, 0), V(0, 0.42, 0), V(-0.4, 0.42, 0)][i];
    labels.push(...axes(B, 'risk', 'return', "rủi ro tính bằng điểm ± một năm · lợi suất tính bằng % một năm"),
      mark("minh họa, không phải dữ liệu", () => B.P(20, 10).add(V(0, 0.45, 0)), 'board'),
      ...M.ASSETS.map((a, i) => live(() => B.P(a.risk, a.ret).add(side(i)), () => t.k === i ? `<b>${a.name}</b>` : a.name, a.insured ? "vec blue" : 'tick')));
    ups.push(s => { t = M.assetAt(M.clk(s, 'assets')); const a = M.ASSETS[t.k]; ring.position.copy(B.P(a.risk, a.ret, 0.12)); sc(ring, 0.4 + 0.6 * env(t.v)); });
  }

  // ---------- 5.3 compounding: Ana saves for 10 years from 25, Ben for 30 years from 35; both at 7% to 65 ----------
  {
    const B = board(root, ST.compound - 3.4, -2.7, [25, 65], [0, 300], [0.17, 0.018], [5, 25], [10, 50]);
    const [A, Bn] = M.SAVERS, keys = ['ana', 'ben'], pals = ['red', 'blue'];
    const cv = M.SAVERS.map((sv, i) => liveCurve(B, asm(keys[i], root, { title: `${sv.name}: tiết kiệm từ ${sv.from} đến ${sv.to - 1} tuổi`, sub: `${usd0(M.CMP.per)} một năm: ${usd0(M.PUT_IN[i])} đã bỏ vào` }), { r: 0.05, pal: pals[i], name: `Số dư của ${sv.name}` }));
    const dots = M.SAVERS.map((sv, i) => moved(dot(cv[i].parent, { r: 0.15, pal: pals[i], name: `${sv.name} lúc này` })));
    const yr = asm('years', root, { title: "Những năm mỗi người tiết kiệm", sub: "Ana: 10 lần gửi; Ben: 30" });
    M.SAVERS.forEach((sv, i) => slab(yr, pals[i], `Những năm tiết kiệm của ${sv.name}`, { depth: 0.1 }).put(B, sv.from, sv.to, -30 - i * 14, -22 - i * 14));
    let a = 25;
    const bal = i => M.balance(M.SAVERS[i], a) / 1000;
    labels.push(...axes(B, 'age', '$k', ''),
      mark(`${usd0(M.CMP.per)} một năm với mức giả định ${pc(M.CMP.rate, 0)}`, () => B.P(45, 300).add(V(0, 0.45, 0)), 'board'),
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
    const subs = [`${pc(M.DRAG.ret, 0)} một năm, trước khi bị trừ bất cứ khoản nào`, `${pc(M.DRAG.ret - M.DRAG.fee, 0)} một năm sau khoản phí ${pc(M.DRAG.fee, 0)} mỗi năm`, `sau phí và ${pc(M.DRAG.infl, 0)} lạm phát: tính theo đô la ngày nay`];
    const titles = ["Lợi suất danh nghĩa", "Sau phí", "Lợi suất thực"];
    const cv = fns.map((f, i) => liveCurve(B, asm(keys[i], root, { title: titles[i], sub: subs[i] }), { r: 0.05, pal: pals[i], name: titles[i] }));
    const dots = cv.map((c, i) => moved(dot(c.parent, { r: 0.14, pal: pals[i], name: `${titles[i]} lúc này` })));
    let t = 0;
    labels.push(...axes(B, 'years', '$k', ''),
      mark(`${usd0(M.DRAG.P)} đầu tư một lần (lãi suất giả định)`, () => B.P(15, 80).add(V(0, 0.45, 0)), 'board'),
      ...fns.map((f, i) => live(() => t > 1 ? B.P(t, f(t) / 1000).add(V(0.2, i === 0 ? 0.35 : i === 1 ? 0.05 : -0.35, 0)) : null, () => `${['nominal', "sau phí", 'real'][i]} ${k$(f(t))}`, ['vec', "vec blue", "vec red"][i])));
    ups.push(s => {
      t = M.dragT(M.clk(s, 'drag'));
      cv.forEach((c, i) => { const ok = t > 0.05; c.visible = ok; if (ok) c.set(x => fns[i](x) / 1000, 0, t); putAt(B, dots[i], t, fns[i](t) / 1000, 0.12); });
    });
  }

  // ---------- 5.3 time horizon and diversification: $10,000 in stocks, bonds or a 60/40 mix, through a crash ----------
  {
    const B = board(root, ST.mix - 3.4, -2.7, [0, 10], [0, 20], [0.68, 0.27], [1, 2], [2, 5]);
    const keys = ['stock', 'bond', 'mixp'], pals = ['red', 'blue', 'ink'], titles = ["Quỹ cổ phiếu", "Quỹ trái phiếu", `${pc(M.MIX_W, 0)} cổ phiếu, ${pc(1 - M.MIX_W, 0)} trái phiếu`];
    const subs = ["lợi suất kỳ vọng cao hơn; giảm 30% ở năm thứ 3", "lợi suất thấp hơn, ổn định hơn", "đa dạng hóa: nằm giữa hai loại, với mức giảm nhỏ hơn"];
    const cv = keys.map((k, i) => liveCurve(B, asm(k, root, { title: titles[i], sub: subs[i] }), { r: 0.05, pal: pals[i], name: titles[i] }));
    const dots = cv.map((c, i) => moved(dot(c.parent, { r: 0.14, pal: pals[i], name: `${titles[i]} lúc này` })));
    const nd = asm('need3', root, { title: "Kỳ hạn đầu tư ngắn", sub: `tiền cần dùng sau năm ${M.MIX.need}: ngay sau đợt giảm` });
    guide(nd, COLOR.ink).set(B.P(M.MIX.need, 0, 0.03), B.P(M.MIX.need, 20, 0.03));
    guide(root, COLOR.lo).set(B.P(0, 10, 0.03), B.P(10, 10, 0.03));
    let t = 0;
    labels.push(...axes(B, 'years', '$k', ''),
      mark("$10,000 qua một đợt sụp đổ (lợi suất giả định)", () => B.P(5, 20).add(V(0, 0.45, 0)), 'board'),
      mark(`cần dùng ở năm thứ ${M.MIX.need}`, () => B.P(M.MIX.need, 18.5).add(V(1.0, 0, 0)), 'tick'),
      ...keys.map((k, i) => live(() => t > 0.5 ? B.P(t, M.valAt(i, t) / 1000).add(V(0.35, [0.5, -0.5, 0][i], 0)) : null, () => ['stocks', 'bonds', 'mix'][i], ["vec red", "vec blue", 'vec'][i])));
    ups.push(s => {
      t = M.mixT(M.clk(s, 'mix'));
      cv.forEach((c, i) => { const ok = t > 0.05; c.visible = ok; if (ok) c.set(x => M.valAt(i, x) / 1000, 0, t); putAt(B, dots[i], t, M.valAt(i, t) / 1000, 0.12); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
