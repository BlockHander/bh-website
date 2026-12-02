// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for every curve; each worker's marginal product and revenue product as a bar.
// Red marks what the page is about: the wage the firm takes, the MRP of each worker, the curve that shifts, the
// marginal resource cost, the minimum wage. Blue is the second thing: the firm's demand for labor beside a red wage,
// the wage paid out of each worker's MRP, capital beside labor, the workers left without a job.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, V } from '../kit.js';
import { part, shadeMat, arrow, setArrow } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { side: 0, labor: 34, tp: 64, mrp: 96, hire: 128, ld: 158, ls: 188, cost: 218, profit: 250, mono: 282, monoeq: 312, minw: 342 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const usd0 = v => `$${Math.round(v)}`;
const f1 = v => (v < -1e-9 ? '−' : '') + (+Math.abs(v).toFixed(1)).toString();
const f2 = v => (+v.toFixed(2)).toString();
// graph paper with its lower-left corner (of the data range) at world (ox, oy)
const board = (parent, ox, oy, x, y, unit, grid, ticks = grid) =>
  graphBoard(parent, { at: [ox - x[0] * unit[0], oy - y[0] * unit[1], 0], x, y, unit, grid, ticks });
// a wage board: workers (or hundreds of them) across, dollars a day up
const wageBoard = (parent, ox, oy) => board(parent, ox, oy, [0, 8], [0, 80], [0.7, 0.06], [1, 10], [1, 20]);
const wageLabels = (B, xName = "<i>Q</i><sub>L</sub>", note = "賃金($/日)、労働者数") =>
  [...B.tickLabels({ xName, yName: "<i>W</i>", skipY: [80] }), mark(note, () => B.P(4, 0).add(V(0, -0.9, 0)), 'tick')];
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
const place = (m, x0, x1, y0, y1, z0, z1) => { m.visible = x1 - x0 > 1e-3 && y1 - y0 > 1e-3; m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a bar on board B from math (xa, h0) to (xb, h1), standing d out of the paper
const barOn = (B, m, xa, xb, h1, d = 0.3, h0 = 0) => { const a = B.P(xa, h0), b = B.P(xb, h1); place(m, a.x, b.x, a.y, b.y, 0.02, 0.02 + d); };
const moved = m => { m.userData.home = null; return m; };
// up from the x-axis and across to the y-axis, through a point: the dashed reading lines of every market graph
function readLines(B, parent) {
  const up = guide(parent), across = guide(parent);
  return (x, y) => { up.set(B.P(x, B.y0, 0.03), B.P(x, y, 0.03)); across.set(B.P(x, y, 0.03), B.P(B.x0, y, 0.03)); };
}
const hline = (B, m, y, a = B.x0, b = B.x1, lift = 0.06) => setRod(m, B.P(a, y, lift), B.P(b, y, lift));
// the market for pickers: demand and supply, each shifted by a or b (hundreds of workers)
const dOf = a => [L => M.wD(L, a), Math.max(0, M.qD(80, a)), Math.min(8, 8 + a)];
const sOf = b => [L => M.wS(L, b), Math.max(0, b), Math.min(8, M.qS(80, b))];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 5.3: the market sets the wage; the farm takes it and hires to where MRP meets it ----------
  {
    const A = wageBoard(root, ST.side - 6.8, -2.5), F = wageBoard(root, ST.side + 1.2, -2.5);
    const mk = asm('market', root, { title: "摘み手の市場", sub: "労働の需要と供給が賃金を決める" });
    curve(A, mk, L => M.wD(L), 0, 8, { r: 0.045, pal: 'ink', name: "労働の市場需要" });
    curve(A, mk, L => M.wS(L), 0, 8, { r: 0.025, pal: 'dark', tone: 'lo', name: "シフト前の供給", lift: 0.02 });
    const sv = liveCurve(A, mk, { r: 0.045, pal: 'ink', name: "労働の市場供給" });
    const eqd = moved(dot(mk, { r: 0.17, pal: 'ink', name: "市場均衡" }));
    const readA = readLines(A, mk);
    const fw = asm('firmwage', root, { title: "農家が受け取る賃金", sub: "S = MRC = W: 労働者をもう1人雇う費用は常に市場賃金" });
    const wl = rod(fw, { r: 0.05, pal: 'red', name: "賃金: 農家への労働供給" });
    const link = guide(fw, COLOR.redDark);
    const fm = asm('firmmrp', root, { title: "農家の労働需要", sub: "その限界収入生産物、MRP = MP × P" });
    curve(F, fm, M.mrpOf, 0, 8, { r: 0.045, pal: 'blue', name: "限界収入生産物" });
    M.MRP.forEach((v, i) => putAt(F, dot(fm, { r: 0.08, pal: 'blue', name: `労働者 ${i + 1}: MRP $${v}` }), i + 1, v, 0.05));
    const fh = asm('firmhire', root, { title: "雇われた労働者", sub: "MRP = MRC = W のところ" });
    const hd = moved(dot(fh, { r: 0.19, pal: 'ink', name: "雇われた労働者" }));
    const readF = readLines(F, fh);
    let e = M.sideAt(0);
    labels.push(...wageLabels(A, "<i>Q</i><sub>L</sub>", "$/日、百人単位の労働者"), ...wageLabels(F, "<i>Q</i><sub>L</sub>", "$/日、労働者"),
      mark("市場", () => A.P(4, 80).add(V(0, 0.45, 0)), 'board'), mark("農家", () => F.P(4, 80).add(V(0, 0.45, 0)), 'board'),
      mark("<i>D</i><sub>L</sub>", () => A.P(7.2, M.wD(7.2)).add(V(0.3, 0.45, 0)), 'vec'),
      live(() => { const L = Math.min(7.4, M.qS(76, e.b)); return A.P(L, M.wS(L, e.b)).add(V(0.45, -0.1, 0)); }, () => Math.abs(e.b) > 0.3 ? "<i>S</i><sub>L1</sub>" : "<i>S</i><sub>L</sub>", 'vec'),
      mark("<i>D</i> = MRP", () => F.P(7, M.mrpOf(7)).add(V(0.75, 0.45, 0)), "vec blue"),
      live(() => F.P(6.4, e.W).add(V(0, 0.35, 0)), () => "<i>S</i> = MRC = <i>W</i>", "vec red"),
      live(() => A.P(0, e.W).add(V(-0.7, 0, 0)), () => usd0(e.W), "vec red"),
      live(() => A.P(e.L, 0).add(V(0, -0.5, 0)), () => `${Math.round(e.L * 100)}`, 'vec'),
      live(() => F.P(e.l, 0).add(V(0, -0.5, 0)), () => f1(e.l), 'vec'));
    ups.push(s => {
      e = M.sideAt(M.U(s, 'side'));
      sv.set(...sOf(e.b));
      putAt(A, eqd, e.L, e.W, 0.12); readA(e.L, e.W);
      hline(F, wl, e.W); link.set(A.P(e.L, e.W, 0.04), F.P(0, e.W, 0.04));
      putAt(F, hd, e.l, e.W, 0.14); readF(e.l, e.W);
    });
  }

  // ---------- 5.1 the labor market: as the wage rises, firms want fewer workers and more people want to work ----------
  {
    const B = wageBoard(root, ST.labor - 2.8, -2.5);
    const mk = asm('lmkt', root, { title: "労働の需要と供給", sub: "企業が労働を需要し、家計が供給する" });
    curve(B, mk, L => M.wD(L), 0, 8, { r: 0.045, pal: 'ink', name: "労働需要" });
    curve(B, mk, L => M.wS(L), 0, 8, { r: 0.045, pal: 'ink', name: "労働供給" });
    putAt(B, dot(mk, { r: 0.15, pal: 'ink', name: "つり合いの位置" }), M.E0.L, M.E0.W, 0.1);
    const gp = asm('lgap', root, { title: "労働者が多すぎる、または少なすぎる", sub: "固定された賃金での、労働供給量と労働需要量の差" });
    const gap = rod(gp, { r: 0.08, pal: 'red', name: "労働の超過供給または不足" });
    const push = arrow(gp, 'red', { r: 0.04, head: 0.22, headR: 0.11, name: "賃金にかかる圧力" });
    const wl = asm('lwage', root, { title: "賃金", sub: "均衡の上または下に固定" });
    const line = guide(wl, COLOR.ink);
    const dd = moved(dot(wl, { r: 0.12, pal: 'ink', name: "労働需要量" })), ss = moved(dot(wl, { r: 0.12, pal: 'ink', name: "労働供給量" }));
    let w = M.E0.W;
    const gapTxt = () => { const g = M.qS(w) - M.qD(w); return Math.abs(g) < 0.1 ? '' : g > 0 ? `労働の超過供給: ${Math.round(g * 100)}` : `労働の不足: ${Math.round(-g * 100)}`; };
    labels.push(...wageLabels(B, "<i>Q</i><sub>L</sub>", "賃金($/日)、百人単位の労働者"),
      mark("<i>D</i><sub>L</sub>", () => B.P(7.6, M.wD(7.6)).add(V(0.3, 0.3, 0)), 'vec'), mark("<i>S</i><sub>L</sub>", () => B.P(7.6, M.wS(7.6)).add(V(0.4, 0, 0)), 'vec'),
      live(() => Math.abs(w - M.E0.W) > 3 ? B.P((M.qD(w) + M.qS(w)) / 2, w).add(V(0, w > M.E0.W ? 0.42 : -0.42, 0)) : null, gapTxt, "vec red"),
      live(() => B.P(8, w).add(V(0.6, 0, 0)), () => usd0(w), 'vec'));
    ups.push(s => {
      w = M.heldW(M.U(s, 'labor'));
      const a = M.qD(w), b = M.qS(w), off = Math.abs(w - M.E0.W);
      line.set(B.P(0, w, 0.03), B.P(8, w, 0.03));
      putAt(B, dd, a, w, 0.1); putAt(B, ss, b, w, 0.1);
      setRod(gap, B.P(Math.min(a, b), w, 0.08), B.P(Math.max(a, b), w, 0.08));
      const mid = B.P((a + b) / 2, w, 0.2), dir = w > M.E0.W ? -1 : 1;
      setArrow(push, mid.add(V(0, dir * 0.12, 0)), V(0, dir * Math.min(0.8, off * 0.05), 0), off > 3 ? 1 : 0);
    });
  }

  // ---------- 5.1 total and marginal product: each worker adds fewer crates than the one before ----------
  {
    const B = board(root, ST.tp - 6.8, -2.5, [0, 8], [0, 60], [0.7, 0.08], [1, 5], [1, 10]);
    const tc = asm('tpcurve', root, { title: "総生産物", sub: "0〜7人の労働者が1日に摘む箱" });
    curve(B, tc, M.tpOf, 0, M.N, { r: 0.045, pal: 'ink', name: "総生産物" });
    M.TP.forEach((q, L) => putAt(B, dot(tc, { r: 0.09, pal: 'ink', name: `労働者 ${L} 人: ${q} 箱` }), L, q, 0.05));
    const st = asm('tpsteps', root, { title: "段階", sub: "青: 労働者をもう1人。赤: その労働者が加える箱" });
    const across = M.MP.map(() => rod(st, { r: 0.04, pal: 'blue', name: "労働者をもう1人" }));
    const ups2 = M.MP.map(() => block(st, 'red', "加わる箱"));
    const wk = asm('tpwalker', root, { title: "農家の労働者数", sub: "総生産物上の1点、労働者1人ずつ" });
    const ball = moved(dot(wk, { r: 0.2, pal: 'ink', name: "労働者と生産量" }));
    const R = board(root, ST.tp + 1.2, -2.5, [0, 8], [0, 16], [0.7, 0.3], [1, 2], [1, 4]);
    const mb = asm('mpbars', root, { title: "限界生産物", sub: "各労働者が加える箱: 下がっていく" });
    const bars = M.MP.map((_, i) => block(mb, 'red', `労働者 ${i + 1} の限界生産物`));
    let x = 0;
    labels.push(...B.tickLabels({ xName: "<i>L</i>", yName: 'TP', skipY: [60] }), ...R.tickLabels({ xName: "<i>L</i>", yName: 'MP', skipY: [16] }),
      mark("1日あたりの箱", () => B.P(4, 0).add(V(0, -0.9, 0)), 'tick'), mark("労働者 <i>L</i> が加える箱", () => R.P(4, 0).add(V(0, -0.9, 0)), 'tick'),
      ...M.MP.map((h, k) => live(() => x > k + 0.98 ? R.P(k + 1, h).add(V(0, 0.35, 0.3)) : null, () => `${h}`, "vec red")),
      live(() => B.P(4, 60).add(V(0, 0.45, 0)), () => `労働者 ${f1(x)} 人、${f1(M.tpOf(x))} 箱`, 'board'));
    ups.push(s => {
      x = M.tpX(M.U(s, 'tp'));
      putAt(B, ball, x, M.tpOf(x), 0.12);
      M.MP.forEach((h, k) => {
        const p = M.clamp(x - k), hh = M.clamp(2 * p), vv = M.clamp(2 * p - 1), y0 = M.TP[k];
        setRod(across[k], B.P(k, y0, 0.06), B.P(k + hh, y0, 0.06)); across[k].visible = hh > 0.01;
        const a = B.P(k + 1, y0), b = B.P(k + 1, y0 + h * vv);
        place(ups2[k], a.x - 0.06, a.x + 0.06, a.y, b.y, 0.02, 0.22);
        barOn(R, bars[k], k + 0.7, k + 1.3, h * M.clamp((p - 0.5) * 2), 0.4);
      });
    });
  }

  // ---------- 5.1 marginal revenue product: each worker's crates times the price (and, at a price setter, times MR) ----------
  {
    const A = board(root, ST.mrp - 6.8, -2.5, [0, 8], [0, 16], [0.7, 0.3], [1, 2], [1, 4]);
    const B = wageBoard(root, ST.mrp + 1.2, -2.5);
    const mp = asm('mpb', root, { title: "限界生産物", sub: "各労働者が加える箱" });
    M.MP.forEach((h, i) => barOn(A, block(mp, 'blue', `労働者 ${i + 1}: ${h} 箱`), i + 0.7, i + 1.3, h, 0.35));
    const rp = asm('mrpb', root, { title: "限界収入生産物", sub: `MP × P: 各労働者の箱を1箱 $${M.PRICE} で` });
    const rbars = M.MRP.map((v, i) => block(rp, 'red', `労働者 ${i + 1}: MRP $${v}`));
    const gh = asm('mrpghost', root, { title: "MP × P", sub: "価格が決して下がらない場合に、労働者が農家にもたらす額" });
    const gbars = M.MRP.map((v, i) => block(gh, 'dark', `労働者 ${i + 1}: MP × P $${v}`, { opacity: 0.2, tone: 'faint' }));
    const mr = asm('mrb', root, { title: "価格が下がらざるをえない場合のMRP", sub: "MP × MR: 各労働者の箱を、それがもたらす限界収入で" });
    const mbars = M.MRP_MR.map((v, i) => block(mr, 'red', `労働者 ${i + 1}: MP × MR $${v}`));
    const wg = asm('mrwage', root, { title: "賃金", sub: `$${M.WAGE}/日` });
    const wl = rod(wg, { r: 0.04, pal: 'blue', name: "賃金" });
    let n = 0, k = 0;
    labels.push(...A.tickLabels({ xName: "<i>L</i>", yName: 'MP', skipY: [16] }), ...wageLabels(B, "<i>L</i>", "ドル/日、労働者"),
      mark("労働者 <i>L</i> が加える箱", () => A.P(4, 0).add(V(0, -0.9, 0)), 'tick'),
      live(() => V(ST.mrp, 0.6, 0), () => k < 0.5 ? `× $${M.PRICE}` : "× MR", 'board'),
      live(() => k > 0.5 ? B.P(8, M.WAGE).add(V(0.85, 0, 0)) : null, () => `<i>W</i> = $${M.WAGE}`, "vec blue"),
      ...M.MRP.map((v, i) => live(() => n > i + 0.9 ? B.P(i + 1, k < 0.5 ? v : M.MRP_MR[i]).add(V(0, 0.32, 0.3)) : null, () => `${k < 0.5 ? v : M.MRP_MR[i]}`, "vec red")));
    ups.push((s, look) => {
      n = M.mrpN(M.U(s, 'mrp')); k = look.mr || 0;
      M.MRP.forEach((v, i) => {
        const g = M.clamp(n - i);
        barOn(B, rbars[i], i + 0.7, i + 1.3, k < 0.5 ? v * g : 0, 0.4);
        barOn(B, gbars[i], i + 0.7, i + 1.3, k >= 0.5 ? v : 0, 0.05);
        barOn(B, mbars[i], i + 0.75, i + 1.25, k >= 0.5 ? M.MRP_MR[i] * g : 0, 0.42);
      });
      wl.visible = k > 0.5; if (wl.visible) hline(B, wl, M.WAGE, 0, 8, 0.5);
    });
  }

  // ---------- 5.1–5.3 hire while MRP ≥ the wage: the wage paid and what each worker adds beyond it ----------
  {
    const B = wageBoard(root, ST.hire - 2.8, -2.5);
    const ml = asm('hmrp', root, { title: "MRP: 企業の労働需要", sub: "農家が各労働者に払ってもよい最大の額" });
    curve(B, ml, M.mrpOf, 0, 8, { r: 0.025, pal: 'dark', tone: 'lo', name: "限界収入生産物", lift: 0.5 });
    const gn = asm('hgain', root, { title: "賃金を上回るMRP", sub: "雇われた各労働者が利潤に加える分" });
    const gain = M.MRP.map((_, i) => block(gn, 'red', `労働者 ${i + 1}: 賃金を上回るMRP`));
    const pd = asm('hpaid', root, { title: "支払われる賃金", sub: "雇われたすべての労働者でMRC = W" });
    const paid = M.MRP.map((_, i) => block(pd, 'blue', `労働者 ${i + 1}: 支払われる賃金`));
    const gs = asm('hghost', root, { title: "雇われない", sub: "MRPが賃金を下回る: 雇えば農家は損をする" });
    const ghost = M.MRP.map((v, i) => block(gs, 'dark', `労働者 ${i + 1}: MRP $${v}`, { opacity: 0.18, tone: 'faint' }));
    const wg = asm('hwage', root, { title: "賃金", sub: "すべての労働者の限界資源費用" });
    const wl = rod(wg, { r: 0.05, pal: 'ink', name: "賃金 = MRC" });
    const ck = asm('hcheck', root, { title: "次の労働者", sub: "MRP ≥ MRC なら雇う" });
    const pin = moved(arrow(ck, 'ink', { r: 0.04, head: 0.22, headR: 0.11, name: "検討中の労働者" }));
    let w = M.WAGE, k = 0;
    labels.push(...wageLabels(B, "<i>L</i>", "ドル/日、労働者"),
      mark("MRP = <i>D</i><sub>L</sub>", () => B.P(7.3, M.mrpOf(7.3)).add(V(0.8, 0.5, 0)), "vec grey"),
      live(() => B.P(0, w).add(V(-1.25, 0, 0)), () => `MRC = <i>W</i><br>${usd0(w)}`, 'vec'),
      live(() => B.P(4, 80).add(V(0, 0.4, 0)), () => `労働者 ${k + 1}: MRP $${M.MRP[k]} ${M.MRP[k] >= w - 1e-9 ? '≥' : '<'} ${usd0(w)}: ${M.MRP[k] >= w - 1e-9 ? 'hire' : 'stop'}`, "vec red"),
      live(() => B.P(4, 80).add(V(0, 0.95, 0)), () => `賃金 ${usd0(w)}: ${M.hires(w)} 人を雇う`, 'board'));
    ups.push((s, look) => {
      const u = M.U(s, 'hire'), sw = look.sweep || 0;
      w = M.WAGE + sw * (M.stepThrough(u, M.HIRE_STOPS).x - M.WAGE);
      k = M.hireK(sw > 0.5 ? M.frac(u * M.HIRE_STOPS.length) : u);
      M.MRP.forEach((v, i) => {
        const on = v >= w - 1e-9;
        barOn(B, paid[i], i + 0.7, i + 1.3, on ? w : 0, 0.35);
        barOn(B, gain[i], i + 0.7, i + 1.3, on ? v : 0, 0.35, w);
        barOn(B, ghost[i], i + 0.7, i + 1.3, on ? 0 : v, 0.05);
      });
      hline(B, wl, w, 0, 8, 0.45);
      const top = B.P(k + 1, Math.max(M.MRP[k], w), 0.5);
      setArrow(pin, top.clone().add(V(0, 0.9, 0)), V(0, -0.75, 0), 1);
    });
  }

  // ---------- 5.2 a shift of labor demand, then of labor supply; the wage and employment slide to the new crossing ----------
  for (const [key, side] of [['ld', 'D'], ['ls', 'S']]) {
    const B = wageBoard(root, ST[key] - 2.8, -2.5), isD = side === 'D';
    const g0 = asm(`${key}0`, root, { title: "シフト前", sub: "元の需要、供給、均衡" });
    curve(B, g0, L => M.wD(L), 0, 8, { r: 0.03, pal: 'dark', name: "元の労働需要" });
    curve(B, g0, L => M.wS(L), 0, 8, { r: 0.03, pal: 'dark', name: "元の労働供給" });
    putAt(B, dot(g0, { r: 0.13, pal: 'dark', name: "元の均衡" }), M.E0.L, M.E0.W, 0.08);
    const g1 = asm(`${key}1`, root, { title: isD ? "労働需要のシフト" : "労働供給のシフト", sub: isD ? "生産物価格または生産性の変化" : "この仕事をしたい人の増減" });
    const cv = liveCurve(B, g1, { r: 0.05, pal: 'red', name: isD ? "労働需要" : "労働供給" });
    const ep = asm(`${key}eq`, root, { title: "新しい均衡", sub: "賃金と雇用者数" });
    const ball = moved(dot(ep, { r: 0.19, pal: 'ink', name: "つり合いの位置" }));
    const read = readLines(B, ep);
    let a = 0, e = M.E0, sgn = 1;
    labels.push(...wageLabels(B, "<i>Q</i><sub>L</sub>", "賃金($/日)、百人単位の労働者"),
      mark("<i>S</i><sub>L</sub>", () => B.P(7.6, M.wS(7.6)).add(V(0.4, 0, 0)), "vec grey"), mark("<i>D</i><sub>L</sub>", () => B.P(7.6, M.wD(7.6)).add(V(0.3, 0.3, 0)), "vec grey"),
      live(() => Math.abs(a) < 0.3 ? null : isD ? B.P(Math.min(7.2, 7.2 + a), M.wD(Math.min(7.2, 7.2 + a), a)).add(V(0.35, 0.3, 0)) : (L => B.P(L, M.wS(L, a)).add(V(0.45, -0.1, 0)))(Math.min(7.4, M.qS(76, a))),
        () => `<i>${side}</i><sub>L1</sub>`, "vec red"),
      live(() => B.P(4, 80).add(V(0, 0.5, 0)), () => `${(isD ? M.DCASES : M.SCASES)[sgn > 0 ? 0 : 1]}: ${side === 'D' ? 'demand' : 'supply'} ${sgn > 0 ? 'right' : 'left'}`, 'board'),
      live(() => B.P(0, e.W).add(V(-0.7, 0, 0)), () => usd0(e.W), "vec red"),
      live(() => B.P(e.L, 0).add(V(0, -0.5, 0)), () => `${Math.round(e.L * 100)}`, "vec red"));
    ups.push(s => {
      const sh = M.shiftAt(M.U(s, key)); sgn = sh.sgn; a = M.SH * sh.g * sh.sgn;
      e = isD ? M.mkt(a, 0) : M.mkt(0, a);
      cv.set(...(isD ? dOf(a) : sOf(a)));
      putAt(B, ball, e.L, e.W, 0.14); read(e.L, e.W);
    });
  }

  // ---------- 5.3 MP per dollar (least cost) and MRP per dollar (most profit), labor beside capital ----------
  for (const [key, L, K, stops, top, tk] of [['cost', M.perL, M.perK, M.COST_STOPS, 0.45, 0.1], ['profit', M.revL, M.revK, M.PROFIT_STOPS, 2.25, 0.5]]) {
    const uy = 4.6 / top, isC = key === 'cost';
    const A = board(root, ST[key] - 5.6, -2.5, [0, 8], [0, top], [0.6, uy], [1, tk / 2], [1, tk]);
    const C = board(root, ST[key] + 0.6, -2.5, [0, 5], [0, top], [0.6, uy], [1, tk / 2], [1, tk]);
    const la = asm(`${key}L`, root, { title: isC ? "労働: 1ドルあたりMP" : "労働: 1ドルあたりMRP", sub: isC ? `各労働者のMP ÷ 賃金、$${M.WAGE}` : `各労働者のMRP ÷ 賃金、$${M.WAGE}` });
    const lb = L.map((v, i) => block(la, 'red', `労働者 ${i + 1}: ${f2(v)}`)), lg = L.map((v, i) => block(la, 'dark', `労働者 ${i + 1}: ${f2(v)}`, { opacity: 0.18, tone: 'faint' }));
    const ka = asm(`${key}K`, root, { title: isC ? "資本: 1ドルあたりMP" : "資本: 1ドルあたりMRP", sub: isC ? `各機械のMP ÷ 賃借料、$${M.RENT}` : `各機械のMRP ÷ 賃借料、$${M.RENT}` });
    const kb = K.map((v, i) => block(ka, 'blue', `機械 ${i + 1}: ${f2(v)}`)), kg = K.map((v, i) => block(ka, 'dark', `機械 ${i + 1}: ${f2(v)}`, { opacity: 0.18, tone: 'faint' }));
    const ln = asm(`${key}line`, root, { title: isC ? "最後の1ドルの限界生産物" : "最後の1ドルからの収入", sub: "すべての投入が同じ水準まで使われる" });
    const rl = rod(ln, { r: 0.04, pal: 'ink', name: "水準" }), rl2 = rod(ln, { r: 0.04, pal: 'ink', name: "水準" });
    let lv = stops[0], k = 0;
    labels.push(...A.tickLabels({ xName: "<i>L</i>", yName: isC ? "MP<sub>L</sub>/<i>W</i>" : "MRP<sub>L</sub>/<i>W</i>" }).slice(0, -1), ...C.tickLabels({ xName: "<i>K</i>", yName: isC ? "MP<sub>K</sub>/<i>r</i>" : "MRP<sub>K</sub>/<i>r</i>" }).slice(0, -1),
      mark(isC ? "MP<sub>L</sub>/<i>W</i>" : "MRP<sub>L</sub>/<i>W</i>", () => A.P(4, top).add(V(0, 0.35, 0)), 'tick'), mark(isC ? "MP<sub>K</sub>/<i>r</i>" : "MRP<sub>K</sub>/<i>r</i>", () => C.P(2.5, top).add(V(0, 0.35, 0)), 'tick'),
      mark('workers', () => A.P(4, 0).add(V(0, -0.9, 0)), 'tick'), mark('machines', () => C.P(2.5, 0).add(V(0, -0.9, 0)), 'tick'),
      ...L.map((v, i) => mark(f2(v), () => A.P(i + 1, v).add(V(0, 0.25, 0.4)), 'tick')), ...K.map((v, i) => mark(f2(v), () => C.P(i + 1, v).add(V(0, 0.25, 0.4)), 'tick')),
      live(() => C.P(5, lv).add(V(0.55, 0, 0)), () => f2(+lv.toFixed(2)), 'vec'),
      live(() => V(ST[key] - 0.8, 3.3, 0), () => `労働者 ${M.useAt(L, lv)} 人、機械 ${M.useAt(K, lv)} 台${Math.abs(lv - (isC ? 1 / M.PRICE : 1)) < 1e-6 ? (isC ? '' : ": 最大の利潤") : ''}`, 'board'));
    ups.push(s => {
      const st = M.stepThrough(M.U(s, key), stops); lv = st.x; k = st.k;
      L.forEach((v, i) => { const on = v >= lv - 1e-6; barOn(A, lb[i], i + 0.7, i + 1.3, on ? v : 0, 0.35); barOn(A, lg[i], i + 0.7, i + 1.3, on ? 0 : v, 0.05); });
      K.forEach((v, i) => { const on = v >= lv - 1e-6; barOn(C, kb[i], i + 0.7, i + 1.3, on ? v : 0, 0.35); barOn(C, kg[i], i + 0.7, i + 1.3, on ? 0 : v, 0.05); });
      hline(A, rl, lv, 0, 8, 0.45); hline(C, rl2, lv, 0, 5, 0.45);
    });
  }

  // ---------- 5.4 monopsony: each new worker's wage, plus the raise everyone already there must get ----------
  {
    const B = wageBoard(root, ST.mono - 2.8, -2.5);
    const sp = asm('msup', root, { title: "町の唯一の雇い手への労働供給", sub: "各人数を引き寄せるために提示しなければならない賃金" });
    curve(B, sp, M.sW, 0, 8, { r: 0.045, pal: 'ink', name: "労働供給" });
    const mc = asm('mmrc', root, { title: "限界資源費用", sub: "労働者をもう1人雇うことで賃金総額に加わる分: 供給より上" });
    curve(B, mc, M.mrcOf, 1, 8, { r: 0.045, pal: 'red', name: "限界資源費用" });
    const wg = asm('mwage', root, { title: "新しい労働者の賃金", sub: "供給曲線から読む" });
    const wb = M.MRC.map((_, i) => block(wg, 'blue', `労働者 ${i + 1} の賃金`));
    const rs = asm('mraise', root, { title: "ほかの全員の昇給", sub: "より高い賃金は、すでにいる全員に支払われる" });
    const rb = M.MRC.map((_, i) => block(rs, 'red', `労働者 ${i + 1} を雇ったときの昇給`));
    let n = 1;
    labels.push(...wageLabels(B, "<i>L</i>", "ドル/日、労働者"),
      mark("<i>S</i><sub>L</sub>", () => B.P(8, M.sW(8)).add(V(0.4, 0, 0)), 'vec'), mark('MRC', () => B.P(7.6, M.mrcOf(7.6)).add(V(0.55, 0.1, 0)), "vec red"),
      live(() => B.P(4, 80).add(V(0, 0.45, 0)), () => `労働者 ${n}: 賃金 $${M.sW(n)} + ${n - 1} × $${M.SUP.b} の昇給 = MRC $${M.MRC[n - 1]}`, 'board'));
    ups.push(s => {
      n = M.monoN(M.U(s, 'mono'));
      M.MRC.forEach((v, i) => { const on = i < n; barOn(B, wb[i], i + 0.72, i + 1.28, on ? M.sW(i + 1) : 0, 0.3); barOn(B, rb[i], i + 0.72, i + 1.28, on && i ? v : 0, 0.3, M.sW(i + 1)); });
    });
  }

  // ---------- 5.4 the monopsony's choice: hire where MRP = MRC, pay the wage off supply; against competition ----------
  {
    const B = wageBoard(root, ST.monoeq - 2.8, -2.5);
    const cv = asm('qcurves', root, { title: "MRPと労働供給", sub: "労働需要と、労働者が必要とする賃金" });
    curve(B, cv, M.mrpOf, 0, 8, { r: 0.045, pal: 'blue', name: "限界収入生産物" });
    curve(B, cv, M.sW, 0, 8, { r: 0.045, pal: 'ink', name: "労働供給" });
    const mc = asm('qmrc', root, { title: "限界資源費用", sub: "供給より上: 雇うたびに全員の賃金が上がる" });
    curve(B, mc, M.mrcOf, 1, 8, { r: 0.045, pal: 'red', name: "限界資源費用" });
    const mo = asm('qmono', root, { title: "買い手独占の結果", sub: `$${M.MONO.W} で ${M.MONO.L} 人` });
    putAt(B, dot(mo, { r: 0.13, pal: 'red', name: "MRP = MRC" }), M.MONO.L, M.MONO.mrc, 0.1);
    const wd = dot(mo, { r: 0.17, pal: 'red', name: "買い手独占の賃金" }); putAt(B, wd, M.MONO.L, M.MONO.W, 0.1);
    const dn = guide(mo, COLOR.redDark); dn.set(B.P(M.MONO.L, M.MONO.mrc, 0.03), B.P(M.MONO.L, M.MONO.W, 0.03));
    readLines(B, mo)(M.MONO.L, M.MONO.W);
    const co = asm('qcomp', root, { title: "競争的な結果", sub: `$${M.COMP.W} で ${M.COMP.L} 人: MRPが供給と交わるところ` });
    putAt(B, dot(co, { r: 0.15, pal: 'dark', name: "競争的な結果" }), M.COMP.L, M.COMP.W, 0.1);
    readLines(B, co)(M.COMP.L, M.COMP.W);
    const mv = asm('qmove', root, { title: "競争から買い手独占へ", sub: "労働者は少なく、賃金は低く" });
    const ball = moved(dot(mv, { r: 0.21, pal: 'ink', name: "雇用と賃金" }));
    let g = 0;
    labels.push(...wageLabels(B, "<i>L</i>", "ドル/日、労働者"),
      mark("<i>S</i><sub>L</sub>", () => B.P(8, M.sW(8)).add(V(0.4, 0, 0)), 'vec'), mark('MRC', () => B.P(7.6, M.mrcOf(7.6)).add(V(0.55, 0.1, 0)), "vec red"),
      mark("MRP = <i>D</i><sub>L</sub>", () => B.P(7.4, M.mrpOf(7.4)).add(V(0.75, 0.45, 0)), "vec blue"),
      mark(`<i>W</i><sub>m</sub> $${M.MONO.W}`, () => B.P(0, M.MONO.W).add(V(-1.05, -0.12, 0)), "vec red"), mark(`<i>W</i><sub>c</sub> $${M.COMP.W}`, () => B.P(0, M.COMP.W).add(V(-1.05, 0.12, 0)), "vec grey"),
      mark(`<i>Q</i><sub>m</sub>`, () => B.P(M.MONO.L, 0).add(V(0, -0.5, 0)), "vec red"), mark(`<i>Q</i><sub>c</sub>`, () => B.P(M.COMP.L, 0).add(V(0, -0.5, 0)), "vec grey"),
      live(() => B.P(4, 80).add(V(0, 0.5, 0)), () => g < 0.5 ? "競争的: MRP = 供給" : "買い手独占: MRP = MRC、賃金は供給から", 'board'));
    ups.push(s => {
      const u = M.U(s, 'monoeq'); g = M.smooth(0.15, 0.4, u) - M.smooth(0.65, 0.9, u);
      const L = M.COMP.L + (M.MONO.L - M.COMP.L) * g; putAt(B, ball, L, M.sW(L), 0.16);
    });
  }

  // ---------- 5.4 a minimum wage in a monopsony: MRC goes flat at the floor, until it meets supply ----------
  {
    const B = wageBoard(root, ST.minw - 2.8, -2.5);
    const cv = asm('fcurves', root, { title: "買い手独占の曲線", sub: "MRP、労働供給、下限がない場合のMRC" });
    curve(B, cv, M.mrpOf, 0, 8, { r: 0.04, pal: 'blue', name: "限界収入生産物" });
    curve(B, cv, M.sW, 0, 8, { r: 0.04, pal: 'ink', name: "労働供給" });
    curve(B, cv, M.mrcOf, 1, 8, { r: 0.025, pal: 'dark', tone: 'lo', name: "下限がない場合のMRC", lift: 0.02 });
    const fl = asm('ffloor', root, { title: "最低賃金", sub: "供給と交わるところまでは、どの労働者の費用もちょうど最低賃金: MRCは水平" });
    const flat = rod(fl, { r: 0.055, pal: 'red', name: "最低賃金: 新しいMRC" });
    const gp = asm('fgap', root, { title: "仕事のない労働者", sub: "最低賃金で働く意思はあるが、雇われない" });
    const gap = rod(gp, { r: 0.08, pal: 'blue', name: "失業者" });
    const pt = asm('fpt', root, { title: "雇われた労働者", sub: "MRPが新しいMRCと交わるところ" });
    const ball = moved(dot(pt, { r: 0.2, pal: 'ink', name: "雇用" }));
    const read = readLines(B, pt);
    let o = M.FLOOR_END[0], w = 0;
    labels.push(...wageLabels(B, "<i>L</i>", "ドル/日、労働者"),
      mark("<i>S</i><sub>L</sub>", () => B.P(8, M.sW(8)).add(V(0.4, 0, 0)), 'vec'), mark('MRP', () => B.P(7.4, M.mrpOf(7.4)).add(V(0.55, 0.35, 0)), "vec blue"),
      mark('MRC', () => B.P(7.6, M.mrcOf(7.6)).add(V(0.55, 0.1, 0)), "vec grey"),
      live(() => w > M.MONO.W ? B.P(0, w).add(V(-1.05, 0, 0)) : null, () => `<i>W</i><sub>min</sub> ${usd0(w)}`, "vec red"),
      live(() => B.P(4, 80).add(V(0, 0.5, 0)), () => w <= M.MONO.W ? `最低賃金なし: $${M.MONO.W} で ${M.MONO.L} 人を雇う` : `最低賃金 ${usd0(w)}: ${f1(o.L)} 人を雇う${o.willing - o.L > 0.05 ? `、仕事のない人 ${f1(o.willing - o.L)}` : ''}`, 'board'),
      live(() => o.willing - o.L > 0.3 ? B.P((o.L + o.willing) / 2, o.W).add(V(0, 0.42, 0)) : null, () => 'unemployed', "vec blue"));
    ups.push(s => {
      w = M.stepThrough(M.U(s, 'minw'), M.FLOORS).x; o = M.floorOut(w);
      flat.visible = w > M.MONO.W; if (flat.visible) setRod(flat, B.P(0, w, 0.07), B.P(o.willing, w, 0.07));
      gap.visible = o.willing - o.L > 0.02; if (gap.visible) setRod(gap, B.P(o.L, o.W, 0.1), B.P(o.willing, o.W, 0.1));
      putAt(B, ball, o.L, o.W, 0.15); read(o.L, o.W);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
