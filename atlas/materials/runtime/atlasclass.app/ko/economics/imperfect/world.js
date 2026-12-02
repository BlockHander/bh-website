// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for every market, drawn as the AP exam draws it (P up, Q across; D, MR, MC, ATC);
// firms as paper blocks; the game as a 2 × 2 matrix of paper cells.
// Red marks what the page is about: MR set against MC, the deadweight loss, a loss, the shifting demand, excess
// capacity, the entrant, Firm A's best responses. Blue is the second thing: what is gained (profit, consumer surplus,
// a new unit's revenue) and Firm B's best responses.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, region, putAt, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { welfare: 0, spectrum: 32, mr: 64, mono: 94, elastic: 124, natural: 154, pd: 184, mcomp: 214, olig: 244, game: 274, change: 304 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const f1 = v => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(1);
const usd = v => `$${v.toFixed(2)}`;
const g = v => `${+v.toFixed(2)}`;
const p1 = v => `${+v.toFixed(1)}`;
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
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.visible = x1 - x0 > 1e-3 && y1 - y0 > 1e-3; m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
const moved = m => { m.userData.home = null; return m; };
// up from the x-axis and across to the y-axis, through a point: the dashed reading lines of every market graph
function readLines(B, parent) {
  const up = guide(parent), across = guide(parent);
  return (x, y) => { up.set(B.P(x, B.y0, 0.03), B.P(x, y, 0.03)); across.set(B.P(x, y, 0.03), B.P(B.x0, y, 0.03)); };
}
// a flat area on the paper that fades in and out: .show(k) scales its opacity
function area(B, parent, pal, opacity, name) {
  const r = region(B, parent, { pal, opacity, name });
  r.show = k => { r.material.uniforms.uOpacity.value = opacity * k; r.visible = k > 0.01; };
  return r;
}
const rect = (r, x0, x1, y0, y1) => r.set(() => Math.min(y0, y1), () => Math.max(y0, y1), x0, x1);
// the price and quantity read off the axes, where the dashed lines meet them
const axisReads = (B, q, p, cls = 'vec', fq = v => g(v), fp = usd) => [live(() => B.P(q(), 0).add(V(0, -0.62, 0)), () => fq(q()), cls), live(() => B.P(0, p()).add(V(-0.78, 0, 0)), () => fp(p()), cls)];
const qp = (B, units) => [...B.tickLabels({ xName: "<i>Q</i>", yName: "<i>P</i>" }), mark(units, () => B.P((B.x0 + B.x1) / 2, 0).add(V(0, -1.1, 0)), 'tick')];
// a line of text over a board, starting at its left edge
const title = (B, text) => live(() => B.P(B.x0, B.y1).add(V(-0.1, 0.8, 0)), text, 'board');
const name = (B, html, x, y, dx = 0.3, dy = 0, cls = 'vec') => mark(html, () => B.P(x, y).add(V(dx, dy, 0)), cls);
// the drug market's board: Q 0–14 thousand doses, P $0–20
const drug = (parent, x) => board(parent, x - 3.3, -2.7, [0, 14], [0, 20], [0.47, 0.27], [1, 1], [2, 4]);
const DRUG = "<i>P</i>는 1회분당 $, <i>Q</i>는 월 천 회분";

// a 2 × 2 payoff matrix: rows are Firm A's actions, columns Firm B's; each cell a paper slab with A's payoff (red)
// and B's (blue); a token on each payoff that is a best response
function matrix(E, root, cx, cy, key, pay) {
  const { asm } = E, W = 2.9, H = 1.75, at = (a, b) => V(cx + (b - 0.5) * (W + 0.15), cy - (a - 0.5) * (H + 0.15), 0);
  const ce = asm(`${key}cells`, root, { title: "보수 행렬", sub: "선택의 짝마다 각 기업의 이윤, A의 것이 먼저" });
  const eqA = asm(`${key}nash`, root, { title: "내쉬 균형", sub: "상대가 하는 일이 주어졌을 때 각 기업이 최선을 다함" });
  const cells = [0, 1].map(a => [0, 1].map(b => { const p = at(a, b), m = part(a === M.NASH[0] && b === M.NASH[1] ? eqA : ce, box(W, H, 0.22, 0.05), { pal: 'paper', tone: 'mid', name: `A: ${M.ACTS[a]}, B: ${M.ACTS[b]}`, pos: [p.x, p.y, 0.11] }); m.userData.home = null; return m; }));
  const tk = asm(`${key}best`, root, { title: "최선 대응", sub: "빨간색: B의 각 선택에 대한 기업 A의 최선 대응, 파란색: A의 각 선택에 대한 B의 최선 대응" });
  const tokA = [0, 1].map(b => moved(part(tk, box(0.26, 0.26, 0.26, 0.04), { pal: 'red', tone: 'hi', name: `B가 ${M.ACTS[b]}할 때 A의 최선 대응` })));
  const tokB = [0, 1].map(a => moved(part(tk, box(0.26, 0.26, 0.26, 0.04), { pal: 'blue', tone: 'hi', name: `A가 ${M.ACTS[a]}할 때 B의 최선 대응` })));
  const lift = [[0, 0], [0, 0]];
  const labels = [
    mark("기업 B", () => V(cx, cy + H + 0.95, 0), 'mark'), mark("기업 A", () => V(cx - W - 1.9, cy, 0), 'mark'),
    ...M.ACTS.map((s, b) => mark(s, () => at(0, b).add(V(0, H / 2 + 0.3, 0)), "vec blue")),
    ...M.ACTS.map((s, a) => mark(s, () => at(a, 0).add(V(-W / 2 - 0.7, 0, 0)), "vec red")),
    ...[0, 1].flatMap(a => [0, 1].flatMap(b => [
      live(() => at(a, b).add(V(-0.55, -0.15, 0.3 + lift[a][b])), () => `$${p1(pay(a, b)[0])}`, "vec red"),
      live(() => at(a, b).add(V(0.55, 0.25, 0.3 + lift[a][b])), () => `$${p1(pay(a, b)[1])}`, "vec blue")])),
  ];
  // tokens sit by the payoff they mark; s: 0..1 how far each is placed; up: how far each cell is raised
  const set = (bA, bB, sA, sB, up) => {
    [0, 1].forEach(a => [0, 1].forEach(b => { lift[a][b] = 0.5 * up[a][b]; cells[a][b].position.z = 0.11 + lift[a][b]; }));
    [0, 1].forEach(b => { const a = bA[b], p = at(a, b).add(V(-1.05, -0.15, 0.36 + lift[a][b] + 1.2 * (1 - sA[b]))); tokA[b].position.copy(p); tokA[b].visible = sA[b] > 0.01; tokA[b].scale.setScalar(Math.max(sA[b], 0.01)); });
    [0, 1].forEach(a => { const b = bB[a], p = at(a, b).add(V(1.05, 0.25, 0.36 + lift[a][b] + 1.2 * (1 - sB[a]))); tokB[a].position.copy(p); tokB[a].visible = sB[a] > 0.01; tokB[a].scale.setScalar(Math.max(sB[a], 0.01)); });
  };
  return { at, W, H, labels, set, cells, ce };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 4.2: the competitive outcome and the monopoly's; surplus moves, a triangle is lost ----------
  {
    const B = drug(root, ST.welfare);
    const mk = asm('wcurves', root, { title: "의약품 시장", sub: "수요, 한계수입, 한계비용" });
    curve(B, mk, M.pd, 0, 14, { r: 0.04, pal: 'ink', name: "요구" });
    curve(B, mk, M.mr, 0, 10, { r: 0.035, pal: 'ink', name: "한계수입" });
    curve(B, mk, M.mc, 0, 14, { r: 0.04, pal: 'ink', name: "한계비용" });
    const cs = asm('cs', root, { title: "소비자잉여", sub: "구매자가 낼 용의가 있는 금액에서 실제 내는 금액을 뺀 값" });
    const csR = area(B, cs, 'blue', 0.3, "소비자잉여");
    const ps = asm('ps', root, { title: "생산자잉여", sub: "가격에서 각 단위의 한계비용을 뺀 값" });
    const psR = area(B, ps, 'dark', 0.22, "생산자잉여");
    const dw = asm('dwl', root, { title: "사중손실", sub: "구매자에게 비용보다 가치가 크지만 만들어지지 않는 단위" });
    const dwR = area(B, dw, 'red', 0.5, "사중손실");
    const pt = asm('wpoint', root, { title: "가격과 수량", sub: "경쟁은 P = MC에서, 독점은 MR = MC에서" });
    putAt(B, dot(pt, { r: 0.12, pal: 'dark', name: "경쟁적 결과" }), M.QC, M.PC, 0.06);
    const ball = moved(dot(pt, { r: 0.19, pal: 'red', name: "시장 결과" }));
    const read = readLines(B, pt);
    let w = M.welAt(0);
    labels.push(...qp(B, DRUG), name(B, 'D', 13.2, M.pd(13.2), 0.15, 0.35), name(B, 'MR', 9.6, M.mr(9.6), 0.4, 0.15), name(B, 'MC', 13.4, M.mc(13.4), -0.5, 0.1),
      mark('CS', () => B.P(3.2, 15.4, 0.3), "vec blue"),
      live(() => B.P(1.8, (w.P + M.mc(1.8)) / 2 + 0.6), () => 'PS', "vec grey"),
      live(() => w.k > 0.3 ? B.P((2 * w.Q + M.QC) / 3, (w.P + M.mc(w.Q) + M.PC) / 3, 0.3) : null, () => 'DWL', "vec red"),
      title(B, () => w.k < 0.05 ? "경쟁: P = MC" : w.k > 0.95 ? "독점: MR = MC, P > MC" : "산출량 감소, 가격 인상"),
      ...axisReads(B, () => w.Q, () => w.P, "vec red"));
    ups.push(s => {
      w = M.welAt(M.clk(s, 'welfare'));
      csR.set(() => w.P, M.pd, 0, w.Q); csR.show(1);
      psR.set(M.mc, () => w.P, 0, w.Q); psR.show(1);
      dwR.set(M.mc, M.pd, w.Q, M.QC); dwR.show(w.k);
      putAt(B, ball, w.Q, w.P, 0.12); read(w.Q, w.P);
    });
  }

  // ---------- 4.1 the four market structures; an entrant tries each, and the barriers stop it or not ----------
  {
    const TW = 3.2, TH = 3, y0 = -0.5, xs = [-6, -2, 2, 6].map(d => ST.spectrum + d);
    const tr = asm('markets', root, { title: "네 가지 시장구조", sub: "동일한 다수 기업에서 하나까지" });
    const fi = asm('firms', root, { title: "기업들", sub: "기업이 몇 개이고 생산물이 얼마나 비슷한가" });
    const gt = asm('barriers', root, { title: "진입장벽", sub: "높은 초기 비용, 특허와 면허, 핵심 자원의 통제" });
    const en = asm('entrant', root, { title: "신규 기업", sub: "이윤에 이끌리고 장벽에 막힘" });
    xs.forEach((x, k) => {
      part(tr, box(TW, TH, 0.08, 0.02), { pal: 'board', tone: 'faint', name: M.KINDS[k].name, pos: [x, y0 + TH / 2, -0.04] });
      const h = M.KINDS[k].wall;
      if (h) part(gt, box(TW, h, 0.5, 0.03), { pal: 'dark', tone: 'mid', name: `장벽: ${M.KINDS[k].barrier}`, pos: [x, y0 - 0.1 - h / 2, 0.25] });
    });
    // perfect competition: 16 identical small firms
    for (let i = 0; i < 16; i++) part(fi, box(0.36, 0.36, 0.36, 0.03), { pal: 'paper', name: "작은 기업", pos: [xs[0] - 1.05 + (i % 4) * 0.7, y0 + 0.5 + Math.floor(i / 4) * 0.7, 0.2] });
    // monopolistic competition: 8 firms, each product a little different
    const shapes = [box(0.5, 0.42, 0.4, 0.04), cyl(0.24, 0.42), new THREE.ConeGeometry(0.26, 0.5, 24), box(0.38, 0.55, 0.38, 0.06)];
    for (let i = 0; i < 8; i++) part(fi, shapes[i % 4], { pal: 'paper', name: "자기만의 종류를 가진 기업", pos: [xs[1] - 1.05 + (i % 4) * 0.7, y0 + 0.85 + Math.floor(i / 4) * 1.2, 0.25], rot: i % 4 === 1 ? [Math.PI / 2, 0, 0] : i % 4 === 2 ? [Math.PI / 2, 0, 0] : undefined });
    // oligopoly: three large firms; monopoly: one
    for (let i = 0; i < 3; i++) part(fi, box(0.85, 0.85, 0.7, 0.05), { pal: 'paper', name: "큰 기업", pos: [xs[2] - 1 + i * 1, y0 + 1.3 + (i === 1 ? 0.6 : -0.2), 0.35] });
    part(fi, box(1.6, 1.6, 1, 0.06), { pal: 'paper', name: "유일한 기업", pos: [xs[3], y0 + 1.5, 0.5] });
    const ent = moved(part(en, box(0.4, 0.4, 0.4, 0.04), { pal: 'red', tone: 'hi', name: "진입 기업" }));
    let sa = M.specAt(0);
    labels.push(...M.KINDS.flatMap((K, k) => [
      mark(K.name.replace(' ', '<br>'), () => V(xs[k], y0 + TH + 0.6, 0), 'mark'),
      mark(`barriers: ${K.barrier}`, () => V(xs[k], y0 - 1.25, 0), 'mark')]),
      live(() => V(xs[0] - TW / 2, -3.6, 0), () => M.KINDS[sa.k].enters ? "진입 기업이 들어감: 이윤이 경쟁으로 사라짐" : "진입 기업이 막힘: 이윤이 지속될 수 있음", 'board'));
    ups.push(s => {
      const a = sa = M.specAt(M.clk(s, 'spectrum')), x = xs[a.k], h = M.KINDS[a.k].wall;
      const yb = y0 - 2.6, yg = y0 - 0.45 - h, yin = y0 + 0.35;
      let y = yb + (yg - yb) * a.rise, z = 0.2;
      if (a.inn) { y += (yin - yg) * a.inn; z += 1.2 * Math.sin(Math.PI * a.inn); }
      if (a.back) y += (yb - yg) * a.back;
      ent.position.set(x + 1.2, y, z); ent.scale.setScalar(Math.max(1 - a.fade, 0.01)); ent.visible = a.fade < 0.99;
    });
  }

  // ---------- 4.1 one more unit: a price cut on every earlier unit, so MR falls below demand ----------
  {
    const B = board(root, ST.mr - 3.3, -2.7, [0, 12], [0, 20], [0.55, 0.27], [1, 1], [1, 4]);
    const mk = asm('mrcurves', root, { title: "수요와 한계수입", sub: "MR은 수요보다 두 배 빠르게 내려감" });
    curve(B, mk, M.pd, 0, 12, { r: 0.04, pal: 'ink', name: "요구" });
    curve(B, mk, M.mr, 0, 10, { r: 0.04, pal: 'ink', name: "한계수입" });
    const rv = asm('revenue', root, { title: "총수입", sub: "가격 × 수량" });
    const rev = block(rv, 'dark', "앞선 단위의 수입", { opacity: 0.16, tone: 'lo' });
    const gn = asm('gain', root, { title: "얻음", sub: "새 단위의 가격" });
    const gain = block(gn, 'blue', "새 단위", { opacity: 0.75 });
    const ls = asm('loss', root, { title: "잃음", sub: "이미 판 모든 단위의 가격 인하" });
    const loss = block(ls, 'red', "앞선 단위의 가격 인하", { opacity: 0.85 });
    const mp = asm('mrdot', root, { title: "한계수입", sub: "얻는 것에서 잃는 것을 뺀 값, 단위의 중간에 표시" });
    const md = moved(dot(mp, { r: 0.15, pal: 'red', name: "그 단위의 한계수입" }));
    const ball = moved(dot(rv, { r: 0.16, pal: 'ink', name: "가격과 수량" }));
    let a = M.mrAt(0);
    const k = () => Math.floor(a.Q + 1e-6);
    labels.push(...B.tickLabels({ xName: "<i>Q</i>", yName: "<i>P</i>" }), mark(DRUG, () => B.P(6, 0).add(V(0, -1.1, 0)), 'tick'),
      name(B, 'D', 11.6, M.pd(11.6), 0.1, 0.35), name(B, 'MR', 9.5, M.mr(9.5), 0.45, 0.25),
      live(() => a.add > 0.3 ? B.P(k() / 2, M.pd(k()) + 0.2).add(V(0, 0.42, 0.4)) : null, () => `$${g(M.step(k()).loss)} 잃음`, "vec red"),
      live(() => a.add > 0.3 ? B.P(k() + 1, M.pd(k() + 1) / 2).add(V(1.0, 0, 0.4)) : null, () => `얻음 $${g(M.step(k()).gain)}`, "vec blue"),
      live(() => a.add > 0.7 ? B.P(k() + 0.5, M.step(k()).mr).add(V(0.85, -0.3, 0.4)) : null, () => `MR = ${g(M.step(k()).mr)}`, "vec red"),
      title(B, () => `단위 ${k() + 1} 판매: 가격 ${usd(M.pd(k()))} → ${usd(M.pd(k() + 1))}`));
    ups.push(s => {
      a = M.mrAt(M.clk(s, 'mr'));
      const q = k(), u = a.add, p = M.pd(q) - M.D.b * u;
      const lo = B.P(0, 0), at = B.P(q, p), top = B.P(q, M.pd(q));
      place(rev, lo.x, at.x, lo.y, at.y, 0.01, 0.09);
      place(loss, lo.x, at.x, at.y, top.y, 0.01, 0.2); loss.visible = u > 0.02 && q > 0;
      const r = B.P(q + 1, p); place(gain, at.x, r.x, lo.y, r.y, 0.01, 0.12 + 0.12 * u); gain.visible = u > 0.02;
      putAt(B, ball, q + u, p, 0.12);
      putAt(B, md, q + 0.5, M.step(q).mr, 0.14); md.visible = u > 0.7;
    });
  }

  // ---------- 4.2 the monopoly: MR = MC, up to demand for the price, and the profit rectangle ----------
  {
    const B = drug(root, ST.mono);
    const dm = asm('dmr', root, { title: "수요와 한계수입", sub: "독점기업은 시장 전체의 수요에 직면함" });
    curve(B, dm, M.pd, 0, 14, { r: 0.04, pal: 'ink', name: "요구" });
    curve(B, dm, M.mr, 0, 10, { r: 0.04, pal: 'ink', name: "한계수입" });
    const co = asm('costs', root, { title: "비용", sub: "한계비용과 평균총비용" });
    curve(B, co, M.mc, 0, 14, { r: 0.04, pal: 'dark', name: "한계비용" });
    curve(B, co, M.atc, 1.2, 14, { r: 0.04, pal: 'dark', name: "평균총비용" });
    const tq = asm('tryq', root, { title: "산출량 시험", sub: "MR > MC인 동안 더 만들고, MR < MC인 동안 덜 만든다" });
    const gap = rod(tq, { r: 0.07, pal: 'red', name: "MR과 MC 비교" });
    const dR = moved(dot(tq, { r: 0.12, pal: 'ink', name: "이 산출량에서의 MR" })), dC = moved(dot(tq, { r: 0.12, pal: 'ink', name: "이 산출량에서의 MC" }));
    const vl = guide(tq, COLOR.mid);
    const mp = asm('mpoint', root, { title: "독점의 선택", sub: "MR = MC인 Q, P는 그 위 수요에서" });
    const ball = moved(dot(mp, { r: 0.19, pal: 'ink', name: "가격과 수량" }));
    const read = readLines(B, mp);
    const pr = asm('profit', root, { title: "이윤", sub: "(P − ATC) × Q" });
    const prR = area(B, pr, 'blue', 0.45, "이윤");
    const ad = moved(dot(pr, { r: 0.12, pal: 'dark', name: "그 산출량에서의 ATC" }));
    let m = M.monoAt(0), show = 0, q = M.QM;
    const sign = () => { const d = M.mr(q) - M.mc(q); return Math.abs(d) < 0.25 ? "MR = MC: 최적 산출량" : d > 0 ? "MR > MC: 한 단위 더가 이윤을 더함" : "MR < MC: 한 단위 덜이 이윤을 더함"; };
    labels.push(...qp(B, DRUG), name(B, 'D', 13.2, M.pd(13.2), 0.15, 0.35), name(B, 'MR', 9.6, M.mr(9.6), 0.4, 0.15),
      name(B, 'MC', 13.4, M.mc(13.4), -0.5, 0.1), name(B, 'ATC', 14, M.atc(14), 0.45, 0),
      title(B, sign),
      live(() => show > 0.5 ? B.P(M.QM * 0.7, M.PM - 1.4).add(V(0, 0, 0.3)) : null, () => `이윤 $${g(M.PROFIT)}k`, "vec blue"),
      live(() => show > 0.5 ? B.P(0, M.ATCM).add(V(-0.78, 0, 0)) : null, () => usd(M.ATCM), "vec grey"),
      live(() => show > 0.5 ? B.P(0, M.PM).add(V(-0.78, 0, 0)) : null, () => usd(M.PM), 'vec'),
      live(() => B.P(q, 0).add(V(0, -0.62, 0)), () => g(q), "vec red"));
    ups.push((s, look) => {
      m = M.monoAt(M.clk(s, 'mono'));
      const hold = look.prof || 0; q = m.q + (M.QM - m.q) * hold; show = Math.max(m.show, hold);
      setRod(gap, B.P(q, M.mr(q), 0.08), B.P(q, M.mc(q), 0.08)); gap.visible = Math.abs(M.mr(q) - M.mc(q)) > 0.15;
      putAt(B, dR, q, M.mr(q), 0.1); putAt(B, dC, q, M.mc(q), 0.1); dR.visible = M.mr(q) >= 0;
      vl.set(B.P(q, 0, 0.02), B.P(q, M.pd(q), 0.02));
      putAt(B, ball, q, M.pd(q), 0.12); ball.visible = show > 0.02; read(show > 0.02 ? q : 0, show > 0.02 ? M.pd(q) : 0);
      rect(prR, 0, q, M.atc(q), M.pd(q)); prR.show(show);
      putAt(B, ad, q, M.atc(q), 0.1); ad.visible = show > 0.02;
    });
  }

  // ---------- 4.2 along demand: revenue rises while demand is elastic and falls after; a monopoly stays elastic ----------
  {
    const T = board(root, ST.elastic - 3.3, 0.6, [0, 20], [0, 20], [0.33, 0.16], [1, 2], [4, 10]);
    const R = board(root, ST.elastic - 3.3, -3.6, [0, 20], [0, 100], [0.33, 0.028], [1, 10], [4, 50]);
    const dm = asm('edemand', root, { title: "수요와 한계수입", sub: "수요가 탄력적이고 MR이 양수인 곳은 빨간색" });
    curve(T, dm, M.pd, 0, M.QU, { r: 0.05, pal: 'red', name: "수요의 탄력적 구간" });
    curve(T, dm, M.pd, M.QU, 20, { r: 0.04, pal: 'ink', name: "수요의 비탄력적 구간" });
    curve(T, dm, M.mr, 0, M.QU, { r: 0.035, pal: 'ink', name: "한계수입" });
    const tv = asm('trcurve', root, { title: "총수입", sub: "P × Q, MR = 0에서 최대" });
    curve(R, tv, M.tr, 0, 20, { r: 0.04, pal: 'blue', name: "총수입" });
    const mv = asm('ewalk', root, { title: "수요곡선 위의 한 점", sub: "그리고 그것이 가져오는 수입" });
    const a = moved(dot(mv, { r: 0.16, pal: 'ink', name: "가격과 수량" })), b = moved(dot(mv, { r: 0.16, pal: 'ink', name: "총수입" }));
    const link = guide(mv, COLOR.mid);
    const mq = asm('emono', root, { title: "독점의 산출량", sub: "탄력적 구간에서, MR > 0인 곳" });
    putAt(T, dot(mq, { r: 0.12, pal: 'dark', name: "독점의 가격과 수량" }), M.QM, M.PM, 0.06);
    putAt(R, dot(mq, { r: 0.12, pal: 'dark', name: "독점의 수입" }), M.QM, M.TRM, 0.06);
    let Q = M.QU;
    labels.push(...T.tickLabels({ xName: "<i>Q</i>", yName: "<i>P</i>", skipY: [20] }), ...R.tickLabels({ xName: "<i>Q</i>", yName: 'TR', skipY: [100] }),
      name(T, 'D', 19, M.pd(19), 0.2, 0.3), name(T, 'MR', 9.2, M.mr(9.2), 0.5, 0.2),
      mark('elastic', () => T.P(4.5, 17.5), "vec red"), mark('inelastic', () => T.P(15.5, 8.5), "vec grey"),
      mark("단위탄력적", () => T.P(M.QU, M.PU).add(V(0.9, 0.3, 0)), 'tick'),
      mark('monopoly', () => R.P(M.QM, M.TRM).add(V(-0.6, 0.4, 0)), 'tick'),
      live(() => R.P(Q, M.tr(Q)).add(V(0.6, 0.35, 0)), () => `$${g(M.tr(Q))}k`, "vec blue"),
      title(T, () => { const e = M.elast(Q); return `|<i>E</i><sub>d</sub>| = ${e.toFixed(2)}: ${e > 1.02 ? "탄력적, MR > 0" : e < 0.98 ? "비탄력적, MR < 0" : "단위탄력적, MR = 0"}`; }));
    ups.push(s => {
      Q = M.elAt(M.clk(s, 'elastic'));
      putAt(T, a, Q, M.pd(Q), 0.12); putAt(R, b, Q, M.tr(Q), 0.12);
      link.set(R.P(Q, 0, 0.02), T.P(Q, M.pd(Q), 0.02));
    });
  }

  // ---------- 4.2 a natural monopoly, and three prices a regulator could set ----------
  {
    const N = M.NAT, B = board(root, ST.natural - 3.3, -2.7, [0, 20], [0, 20], [0.33, 0.27], [1, 1], [4, 4]);
    const dm = asm('ncurves', root, { title: "수요와 한계수입", sub: "수도 시장" });
    curve(B, dm, M.npd, 0, 20, { r: 0.04, pal: 'ink', name: "요구" });
    curve(B, dm, M.nmr, 0, 10, { r: 0.04, pal: 'ink', name: "한계수입" });
    const co = asm('ncosts', root, { title: "비용", sub: "평균총비용은 시장 전체에서 하락하고 한계비용은 수평" });
    curve(B, co, M.natc, 2.6, 20, { r: 0.045, pal: 'dark', name: "평균총비용" });
    setRod(rod(co, { r: 0.04, pal: 'dark', name: "한계비용" }), B.P(0, N.c, 0.03), B.P(20, N.c, 0.03));
    const ou = asm('nreg', root, { title: "받는 가격", sub: "규제 없음, 공정 수익, 사회적 최적 가격" });
    const ball = moved(dot(ou, { r: 0.19, pal: 'red', name: "가격과 수량" }));
    const read = readLines(B, ou);
    const pl = asm('npl', root, { title: "이윤 또는 손실", sub: "(P − ATC) × Q: 파란색은 이윤, 빨간색은 손실" });
    const gain = area(B, pl, 'blue', 0.4, "이윤"), lose = area(B, pl, 'red', 0.4, "감소");
    M.NSTOPS.forEach(s => putAt(B, dot(ou, { r: 0.1, pal: 'dark', name: s.name }), s.Q, s.P, 0.05));
    let n = M.natAt(0);
    labels.push(...qp(B, "<i>P</i>는 천 갤런당 $, <i>Q</i>는 하루 백만 갤런"),
      name(B, 'D', 19, M.npd(19), 0.2, 0.35), name(B, 'MR', 9.4, M.nmr(9.4), 0.45, 0.2), name(B, 'ATC', 20, M.natc(20), 0.45, 0.1), name(B, 'MC', 20, N.c, 0.45, -0.1),
      title(B, () => M.NSTOPS[n.k].name),
      live(() => { const p = (n.P - M.natc(n.Q)) * n.Q; return Math.abs(p) > 2 ? B.P(n.Q / 2, (n.P + M.natc(n.Q)) / 2) : null; }, () => { const p = (n.P - M.natc(n.Q)) * n.Q; return p > 0 ? `이윤 $${p.toFixed(0)}k` : `손실 $${(-p).toFixed(0)}k`; }, 'vec'),
      ...axisReads(B, () => n.Q, () => n.P, "vec red"));
    ups.push(s => {
      n = M.natAt(M.clk(s, 'natural'));
      const C = M.natc(n.Q), p = n.P - C;
      rect(gain, 0, n.Q, C, n.P); gain.show(p > 0.05 ? 1 : 0);
      rect(lose, 0, n.Q, n.P, C); lose.show(p < -0.05 ? 1 : 0);
      putAt(B, ball, n.Q, n.P, 0.14); read(n.Q, n.P);
    });
  }

  // ---------- 4.3 price discrimination: one price, then a price for every buyer, out to P = MC ----------
  {
    const B = drug(root, ST.pd);
    const mk = asm('pcurves', root, { title: "다시 의약품 시장", sub: "수요, 한계수입, 한계비용" });
    curve(B, mk, M.pd, 0, 14, { r: 0.04, pal: 'ink', name: "요구" });
    curve(B, mk, M.mr, 0, 10, { r: 0.035, pal: 'dark', name: "한계수입(단일 가격)" });
    curve(B, mk, M.mc, 0, 14, { r: 0.04, pal: 'ink', name: "한계비용" });
    const sp = asm('oneprice', root, { title: "모두에게 한 가격", sub: "독점 가격: 구매자가 일부 잉여를 가지고 일부는 사라짐" });
    const csR = area(B, sp, 'blue', 0.3, "소비자잉여"), dwR = area(B, sp, 'dark', 0.3, "사중손실");
    const line = guide(sp, COLOR.ink);
    const st = asm('stairs', root, { title: "구매자마다의 가격", sub: "각 단위를 구매자가 낼 최대 금액에 판매" });
    const steps = area(B, st, 'red', 0.45, "각 집단의 가격, 한계비용 위");
    const stair = x => M.pd(Math.min(Math.floor(x), Math.ceil(M.PD.units) - 1) + 0.5);
    const end = asm('pdend', root, { title: "완전 가격차별", sub: "수요가 MC와 만나는 곳까지: 소비자잉여도 사중손실도 없음" });
    putAt(B, dot(end, { r: 0.16, pal: 'ink', name: "마지막 단위: P = MC" }), M.QC, M.PC, 0.12);
    putAt(B, dot(sp, { r: 0.14, pal: 'dark', name: "단일 가격" }), M.QM, M.PM, 0.1);
    let n = 0;
    const one = () => 1 - M.smooth(0, M.QM, n);
    labels.push(...qp(B, DRUG), name(B, 'D', 13.2, M.pd(13.2), 0.15, 0.35), name(B, 'MC', 13.4, M.mc(13.4), -0.5, 0.1), name(B, 'MR', 9.6, M.mr(9.6), 0.4, 0.15, "vec grey"),
      live(() => one() > 0.5 ? B.P(2.4, 16.4) : null, () => 'CS', "vec blue"),
      live(() => n < M.QM + 0.5 ? B.P(7.1, 11.1).add(V(0, 0, 0.3)) : null, () => 'DWL', "vec grey"),
      title(B, () => n < 0.1 ? `단일 가격: ${M.QM}천 회분 모두에 ${usd(M.PM)}` : n < M.PD.units - 0.05 ? "각 구매자에게 그가 낼 최대 금액을 받음" : "완전 가격차별: MR = D, P = MC까지"));
    ups.push(s => {
      n = M.pdAt(M.clk(s, 'pd')).n;
      const k = one();
      csR.set(() => M.PM, M.pd, 0, M.QM); csR.show(k);
      dwR.set(M.mc, M.pd, Math.max(M.QM, n), M.QC); dwR.show(1);
      line.set(B.P(0, M.PM, 0.03), B.P(M.QM, M.PM, 0.03)); line.visible = k > 0.05;
      steps.set(M.mc, x => Math.max(stair(x), M.mc(x)), 0, Math.max(n, 1e-3)); steps.show(n > 0.02 ? 1 : 0);
    });
  }

  // ---------- 4.4 monopolistic competition: profit draws firms in, losses drive them out, until D touches ATC ----------
  {
    const C = M.MC4, B = board(root, ST.mcomp - 3.3, -2.7, [0, 12], [0, 16], [0.55, 0.34], [1, 1], [2, 4]);
    const co = asm('ccosts', root, { title: "가게의 비용", sub: "한계비용과 평균총비용" });
    curve(B, co, M.cmc, 0, 12, { r: 0.04, pal: 'dark', name: "한계비용" });
    curve(B, co, M.catc, 0.9, 12, { r: 0.04, pal: 'dark', name: "평균총비용" });
    const dd = asm('cdemand', root, { title: "가게의 수요", sub: "우하향: 이 가게의 커피는 다른 곳과 완전히 같지 않음" });
    const dv = liveCurve(B, dd, { r: 0.05, pal: 'red', name: "이 가게의 수요" }), mv = liveCurve(B, dd, { r: 0.035, pal: 'ink', name: "한계수입" });
    const pt = asm('cpoint', root, { title: "가게의 가격과 산출량", sub: "MR = MC, 그 위 수요에서의 가격" });
    const ball = moved(dot(pt, { r: 0.18, pal: 'ink', name: "가격과 수량" }));
    const read = readLines(B, pt);
    const pl = asm('cprofit', root, { title: "이윤 또는 손실", sub: "(P − ATC) × Q: 파란색은 이윤, 빨간색은 손실" });
    const gain = area(B, pl, 'blue', 0.4, "이윤"), lose = area(B, pl, 'red', 0.4, "감소");
    const ex = asm('excess', root, { title: "초과 설비", sub: "ATC를 최소화하는 산출량에 못 미치는 장기 산출량" });
    const span = rod(ex, { r: 0.08, pal: 'red', name: "초과 설비" });
    setRod(span, B.P(M.LR.Q, 0.35, 0.08), B.P(M.QMIN, 0.35, 0.08));
    const mn = dot(ex, { r: 0.13, pal: 'red', name: "최소 ATC" }); putAt(B, mn, M.QMIN, M.ATCMIN, 0.1);
    const exLines = guide(ex, COLOR.redLo); exLines.set(B.P(M.QMIN, 0, 0.03), B.P(M.QMIN, M.ATCMIN, 0.03));
    let f = M.mcAt(0), lr = 0;
    const showEx = () => Math.max(lr, 1 - M.smooth(0.05, 0.4, Math.abs(f.A - C.A.lr)));
    labels.push(...qp(B, "<i>P</i>는 한 잔 $, <i>Q</i>는 하루 백 잔"),
      name(B, 'MC', 9.5, M.cmc(9.5), 0.45, 0), name(B, 'ATC', 12, M.catc(12), 0.45, 0),
      live(() => B.P(Math.min(f.A - 0.6, 11.4), 0.6).add(V(0.25, 0.25, 0)), () => 'D', "vec red"),
      live(() => B.P(f.A / 2 - 1.6, M.cmr(f.A / 2 - 1.6, f.A)).add(V(-0.45, 0, 0)), () => 'MR', 'vec'),
      title(B, () => f.phase),
      live(() => Math.abs(f.profit) > 1 ? B.P(f.Q / 2, Math.max(f.P, f.ATC)).add(V(0, 0.35, 0.3)) : null, () => f.profit > 0 ? `이윤 $${f.profit.toFixed(0)}` : `손실 $${(-f.profit).toFixed(0)}`, 'vec'),
      live(() => showEx() > 0.6 ? B.P(7.7, 1.2, 0.3) : null, () => "초과<br>설비", "vec red"),
      live(() => showEx() > 0.6 ? B.P(M.QMIN, M.ATCMIN).add(V(0.15, 0.55, 0.3)) : null, () => "최소 ATC", 'mark'),
      ...axisReads(B, () => f.Q, () => f.P));
    ups.push((s, look) => {
      lr = look.lr || 0;
      const raw = M.mcAt(M.clk(s, 'mcomp')), A = raw.A + (C.A.lr - raw.A) * lr;
      f = { ...raw, ...M.firm(A), phase: lr > 0.5 ? "장기: P = ATC, 이윤 0" : raw.phase };
      dv.set(Q => M.cpd(Q, A), 0, Math.min(12, A)); mv.set(Q => M.cmr(Q, A), 0, A / 2);
      putAt(B, ball, f.Q, f.P, 0.12); read(f.Q, f.P);
      rect(gain, 0, f.Q, f.ATC, f.P); gain.show(f.profit > 0.3 ? 1 : 0);
      rect(lose, 0, f.Q, f.P, f.ATC); lose.show(f.profit < -0.3 ? 1 : 0);
      const e = showEx(); span.visible = mn.visible = exLines.visible = e > 0.05; span.scale.x = span.scale.z = Math.max(e, 0.05);
    });
  }

  // ---------- 4.5 a duopoly: the cartel price, and what cheating does to it ----------
  {
    const B = board(root, ST.olig - 3.3, -2.7, [0, 20], [0, 20], [0.33, 0.27], [1, 1], [4, 4]);
    const mk = asm('ocurves', root, { title: "석유 시장", sub: "수요, 카르텔의 한계수입, 한계비용" });
    curve(B, mk, M.opd, 0, 20, { r: 0.04, pal: 'ink', name: "시장 수요" });
    curve(B, mk, Q => M.OL.a - 2 * M.OL.b * Q, 0, 10, { r: 0.035, pal: 'dark', name: "한계수입(카르텔)" });
    setRod(rod(mk, { r: 0.04, pal: 'dark', name: "한계비용 = 평균총비용" }), B.P(0, M.OL.c, 0.03), B.P(20, M.OL.c, 0.03));
    const rg = asm('orange', root, { title: "과점이 놓이는 곳", sub: "카르텔(독점) 결과와 경쟁 결과 사이" });
    curve(B, rg, M.opd, M.CARTEL.Q, M.COMP.Q, { r: 0.09, pal: 'blue', name: "과점의 결과", lift: 0.05 });
    putAt(B, dot(rg, { r: 0.13, pal: 'dark', name: "카르텔: 독점 결과" }), M.CARTEL.Q, M.CARTEL.P, 0.1);
    putAt(B, dot(rg, { r: 0.13, pal: 'dark', name: "경쟁 결과: P = MC" }), M.COMP.Q, M.COMP.P, 0.1);
    const op = asm('opoint', root, { title: "시장 가격", sub: "두 기업의 산출량 합계로 정해짐" });
    const ball = moved(dot(op, { r: 0.19, pal: 'red', name: "가격과 총산출량" }));
    const read = readLines(B, op);
    const sh = asm('oshares', root, { title: "각 기업의 산출량", sub: `A(왼쪽)와 B: 각각 ${M.OL.collude}으로 합의, 배신하면 ${M.OL.cheat}을 생산` });
    const qa = block(sh, 'paper', "기업 A의 산출량"), qb = block(sh, 'paper', "기업 B의 산출량");
    const red = shadeMat('red'), paper = shadeMat('paper');
    let o = M.olAt(0);
    const qs = () => { const s = M.OSTOPS[o.k]; return [s.a ? M.OL.cheat : M.OL.collude, s.b ? M.OL.cheat : M.OL.collude]; };
    labels.push(...qp(B, "<i>P</i>는 배럴당 $, <i>Q</i>는 하루 천 배럴"),
      name(B, 'D', 19, M.opd(19), 0.2, 0.35), name(B, 'MR', 9.4, 1.2, 0.45, 0.2, "vec grey"), name(B, "MC = ATC", 20, M.OL.c, 0.85, 0.3, "vec grey"),
      mark('cartel', () => B.P(M.CARTEL.Q, M.CARTEL.P).add(V(0.75, 0.3, 0)), 'tick'), mark('competitive', () => B.P(M.COMP.Q, M.COMP.P).add(V(0.4, 0.5, 0)), 'tick'),
      title(B, () => `${M.OSTOPS[o.k].name}: ${qs()[0]} + ${qs()[1]}천 배럴`),
      live(() => B.P(qs()[0] / 2, 1.6), () => 'A', 'tick'), live(() => B.P(qs()[0] + qs()[1] / 2, 1.6), () => 'B', 'tick'),
      ...axisReads(B, () => o.Q, () => o.P, "vec red"));
    ups.push(s => {
      o = M.olAt(M.clk(s, 'olig'));
      const [a, b] = qs(), y0 = B.P(0, 0.4).y, y1 = B.P(0, 1.2).y;
      place(qa, B.P(0, 0).x + 0.02, B.P(a, 0).x - 0.02, y0, y1, 0.02, 0.3); place(qb, B.P(a, 0).x + 0.02, B.P(a + b, 0).x - 0.02, y0, y1, 0.02, 0.3);
      qa.material = M.OSTOPS[o.k].a ? red : paper; qb.material = M.OSTOPS[o.k].b ? red : paper;
      putAt(B, ball, o.Q, o.P, 0.14); read(o.Q, o.P);
    });
  }

  // ---------- 4.5 the game: each firm's best reply to each choice of the other, and the Nash equilibrium ----------
  {
    const X = matrix(E, root, ST.game + 0.8, 0.4, 'g', (a, b) => M.PAY[a][b]);
    const fo = asm('gfocus', root, { title: "따져 보는 선택", sub: "상대 기업의 선택 중 하나를 고정함" });
    const band = block(fo, 'dark', "고정됨", { opacity: 0.18, tone: 'faint' });
    let gs = M.gameAt(0);
    const say = [
      () => `B가 담합: A는 ${M.PAY[0][0][0]} 또는 ${M.PAY[1][0][0]}을 얻으므로 A는 배신`,
      () => `B가 배신: A는 ${M.PAY[0][1][0]} 또는 ${M.PAY[1][1][0]}을 얻으므로 A는 배신`,
      () => `A가 담합: B는 ${M.PAY[0][0][1]} 또는 ${M.PAY[0][1][1]}을 얻으므로 B는 배신`,
      () => `A가 배신: B는 ${M.PAY[1][0][1]} 또는 ${M.PAY[1][1][1]}을 얻으므로 B는 배신`,
      () => "둘 다 배신: 내쉬 균형"];
    let look0 = {};
    labels.push(...X.labels, live(() => V(ST.game - 3.6, -2.6, 0), () => look0.nash > 0.5 ? say[4]() : say[gs.k](), 'board'));
    const bA = [M.bestA(0), M.bestA(1)], bB = [M.bestB(0), M.bestB(1)];
    ups.push((s, look) => {
      gs = M.gameAt(M.clk(s, 'game')); look0 = look;
      const h = look.nash || 0, pl = i => Math.max(gs.placed[i], h);
      X.set(bA, bB, [pl(0), pl(1)], [pl(2), pl(3)], [0, 1].map(a => [0, 1].map(b => a === M.NASH[0] && b === M.NASH[1] ? Math.max(gs.eq, h) : 0)));
      const k = gs.k, o = M.smooth(0, 0.15, gs.v) * (1 - M.smooth(0.85, 1, gs.v));
      if (k < 2) { const c = X.at(0, k); place(band, c.x - X.W / 2 - 0.12, c.x + X.W / 2 + 0.12, c.y - 1.5 * X.H - 0.27, c.y + X.H / 2 + 0.12, -0.02, 0.02); }
      else if (k < 4) { const c = X.at(k - 2, 0); place(band, c.x - X.W / 2 - 0.12, c.x + 1.5 * X.W + 0.3, c.y - X.H / 2 - 0.12, c.y + X.H / 2 + 0.12, -0.02, 0.02); }
      band.visible = k < 4 && o > 0.02 && h < 0.5;
    });
  }

  // ---------- 4.5 a fine on cheating: past the threshold, colluding becomes each firm's dominant strategy ----------
  {
    let fine = 0;
    const X = matrix(E, root, ST.change + 0.8, 1.1, 'c', (a, b) => M.payoff(a, b, fine));
    const R = board(root, ST.change - 2.2, -2.6, [0, M.FINE.max], [0, 1], [1.5, 0.4], [0.5, 0], [1, 0]);
    const fl = asm('fine', root, { title: "배신자에 대한 벌금", sub: `$${M.FINE.need}k를 넘으면 담합이 우월` });
    region(R, fl, { pal: 'red', opacity: 0.2, name: "충분히 큰 벌금" }).set(() => 0, () => 1, M.FINE.need, M.FINE.max);
    const fd = moved(dot(fl, { r: 0.16, pal: 'red', name: "벌금" }));
    labels.push(...X.labels, ...R.tickLabels({ xName: '', yName: '' }).slice(0, -2),
      mark("배신자에 대한 벌금, 천 $", () => R.P(M.FINE.max / 2, 0).add(V(0, -0.75, 0)), 'mark'),
      mark("담합 우월", () => R.P((M.FINE.need + M.FINE.max) / 2, 1).add(V(0, 0.32, 0)), 'mark'),
      live(() => V(ST.change - 3.6, -4.1, 0), () => { const d = [M.bestA(0, fine), M.bestA(1, fine)]; return `벌금 $${f1(fine)}k: ${d[0] === d[1] ? `${M.ACTS[d[0]]}이 각 기업의 우월전략` : "우월전략 없음: 최선 대응은 상대 기업에 달려 있음"}`; }, 'board'));
    ups.push(s => {
      fine = M.fineAt(M.clk(s, 'change'));
      const bA = [M.bestA(0, fine), M.bestA(1, fine)], bB = [M.bestB(0, fine), M.bestB(1, fine)], eq = M.nash(fine);
      X.set(bA, bB, [1, 1], [1, 1], [0, 1].map(a => [0, 1].map(b => eq.some(([x, y]) => x === a && y === b) ? 1 : 0)));
      putAt(R, fd, fine, 0.5, 0.1);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
