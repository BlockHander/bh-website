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
const wageLabels = (B, xName = "<i>Q</i><sub>L</sub>", note = "मजदूरी $ प्रतिदिन में, श्रमिक") =>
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
    const mk = asm('market', root, { title: "तोड़ने वालों का बाज़ार", sub: "श्रम की माँग और आपूर्ति मजदूरी तय करती हैं" });
    curve(A, mk, L => M.wD(L), 0, 8, { r: 0.045, pal: 'ink', name: "श्रम की बाज़ार माँग" });
    curve(A, mk, L => M.wS(L), 0, 8, { r: 0.025, pal: 'dark', tone: 'lo', name: "पहले की आपूर्ति", lift: 0.02 });
    const sv = liveCurve(A, mk, { r: 0.045, pal: 'ink', name: "श्रम की बाज़ार आपूर्ति" });
    const eqd = moved(dot(mk, { r: 0.17, pal: 'ink', name: "बाज़ार साम्य" }));
    const readA = readLines(A, mk);
    const fw = asm('firmwage', root, { title: "वह मजदूरी जिसे खेत स्वीकार करता है", sub: "S = MRC = W: एक और श्रमिक की लागत हमेशा बाज़ार मजदूरी है" });
    const wl = rod(fw, { r: 0.05, pal: 'red', name: "मजदूरी: खेत को श्रम की आपूर्ति" });
    const link = guide(fw, COLOR.redDark);
    const fm = asm('firmmrp', root, { title: "खेत की श्रम की माँग", sub: "उसका सीमांत आगम उत्पाद, MRP = MP × P" });
    curve(F, fm, M.mrpOf, 0, 8, { r: 0.045, pal: 'blue', name: "सीमांत आगम उत्पाद" });
    M.MRP.forEach((v, i) => putAt(F, dot(fm, { r: 0.08, pal: 'blue', name: `श्रमिक ${i + 1}: MRP $${v}` }), i + 1, v, 0.05));
    const fh = asm('firmhire', root, { title: "रखे गए श्रमिक", sub: "जहाँ MRP = MRC = W" });
    const hd = moved(dot(fh, { r: 0.19, pal: 'ink', name: "रखे गए श्रमिक" }));
    const readF = readLines(F, fh);
    let e = M.sideAt(0);
    labels.push(...wageLabels(A, "<i>Q</i><sub>L</sub>", "$ प्रतिदिन; सैकड़ों श्रमिक"), ...wageLabels(F, "<i>Q</i><sub>L</sub>", "$ प्रतिदिन; श्रमिक"),
      mark("बाज़ार", () => A.P(4, 80).add(V(0, 0.45, 0)), 'board'), mark("खेत", () => F.P(4, 80).add(V(0, 0.45, 0)), 'board'),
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
    const mk = asm('lmkt', root, { title: "श्रम की माँग और आपूर्ति", sub: "फर्में श्रम की माँग करती हैं; परिवार उसकी आपूर्ति करते हैं" });
    curve(B, mk, L => M.wD(L), 0, 8, { r: 0.045, pal: 'ink', name: "श्रम की माँग" });
    curve(B, mk, L => M.wS(L), 0, 8, { r: 0.045, pal: 'ink', name: "श्रम की आपूर्ति" });
    putAt(B, dot(mk, { r: 0.15, pal: 'ink', name: "साम्यावस्था" }), M.E0.L, M.E0.W, 0.1);
    const gp = asm('lgap', root, { title: "बहुत ज़्यादा श्रमिक, या बहुत कम", sub: "रखी गई मजदूरी पर आपूर्त श्रम और माँगे गए श्रम के बीच का अंतर" });
    const gap = rod(gp, { r: 0.08, pal: 'red', name: "श्रम का आधिक्य या कमी" });
    const push = arrow(gp, 'red', { r: 0.04, head: 0.22, headR: 0.11, name: "मजदूरी पर दबाव" });
    const wl = asm('lwage', root, { title: "मजदूरी", sub: "संतुलन से ऊपर या नीचे रखी गई" });
    const line = guide(wl, COLOR.ink);
    const dd = moved(dot(wl, { r: 0.12, pal: 'ink', name: "माँगा गया श्रम" })), ss = moved(dot(wl, { r: 0.12, pal: 'ink', name: "आपूर्त श्रम" }));
    let w = M.E0.W;
    const gapTxt = () => { const g = M.qS(w) - M.qD(w); return Math.abs(g) < 0.1 ? '' : g > 0 ? `श्रम का आधिक्य: ${Math.round(g * 100)}` : `श्रम की कमी: ${Math.round(-g * 100)}`; };
    labels.push(...wageLabels(B, "<i>Q</i><sub>L</sub>", "मजदूरी $ प्रतिदिन में, श्रमिक सैकड़ों में"),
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
    const tc = asm('tpcurve', root, { title: "कुल उत्पाद", sub: "0 से 7 श्रमिकों द्वारा प्रतिदिन तोड़े गए क्रेट" });
    curve(B, tc, M.tpOf, 0, M.N, { r: 0.045, pal: 'ink', name: "कुल उत्पाद" });
    M.TP.forEach((q, L) => putAt(B, dot(tc, { r: 0.09, pal: 'ink', name: `${L} श्रमिक: ${q} क्रेट` }), L, q, 0.05));
    const st = asm('tpsteps', root, { title: "चरण", sub: "नीला: एक और श्रमिक; लाल: उस श्रमिक द्वारा जोड़े गए क्रेट" });
    const across = M.MP.map(() => rod(st, { r: 0.04, pal: 'blue', name: "एक और श्रमिक" }));
    const ups2 = M.MP.map(() => block(st, 'red', "जोड़े गए क्रेट"));
    const wk = asm('tpwalker', root, { title: "खेत के श्रमिक", sub: "कुल उत्पाद पर एक बिंदु, एक-एक श्रमिक करके" });
    const ball = moved(dot(wk, { r: 0.2, pal: 'ink', name: "श्रमिक और उत्पादन" }));
    const R = board(root, ST.tp + 1.2, -2.5, [0, 8], [0, 16], [0.7, 0.3], [1, 2], [1, 4]);
    const mb = asm('mpbars', root, { title: "सीमांत उत्पाद", sub: "हर श्रमिक द्वारा जोड़े गए क्रेट: गिरते हुए" });
    const bars = M.MP.map((_, i) => block(mb, 'red', `श्रमिक ${i + 1} का सीमांत उत्पाद`));
    let x = 0;
    labels.push(...B.tickLabels({ xName: "<i>L</i>", yName: 'TP', skipY: [60] }), ...R.tickLabels({ xName: "<i>L</i>", yName: 'MP', skipY: [16] }),
      mark("प्रतिदिन क्रेट", () => B.P(4, 0).add(V(0, -0.9, 0)), 'tick'), mark("श्रमिक <i>L</i> द्वारा जोड़े गए क्रेट", () => R.P(4, 0).add(V(0, -0.9, 0)), 'tick'),
      ...M.MP.map((h, k) => live(() => x > k + 0.98 ? R.P(k + 1, h).add(V(0, 0.35, 0.3)) : null, () => `${h}`, "vec red")),
      live(() => B.P(4, 60).add(V(0, 0.45, 0)), () => `${f1(x)} श्रमिक, ${f1(M.tpOf(x))} क्रेट`, 'board'));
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
    const mp = asm('mpb', root, { title: "सीमांत उत्पाद", sub: "हर श्रमिक द्वारा जोड़े गए क्रेट" });
    M.MP.forEach((h, i) => barOn(A, block(mp, 'blue', `श्रमिक ${i + 1}: ${h} क्रेट`), i + 0.7, i + 1.3, h, 0.35));
    const rp = asm('mrpb', root, { title: "सीमांत आगम उत्पाद", sub: `MP × P: हर श्रमिक के क्रेट $${M.PRICE} प्रति क्रेट पर` });
    const rbars = M.MRP.map((v, i) => block(rp, 'red', `श्रमिक ${i + 1}: MRP $${v}`));
    const gh = asm('mrpghost', root, { title: "MP × P", sub: "कीमत कभी न गिरने पर श्रमिक खेत के लिए जितना कमाते" });
    const gbars = M.MRP.map((v, i) => block(gh, 'dark', `श्रमिक ${i + 1}: MP × P $${v}`, { opacity: 0.2, tone: 'faint' }));
    const mr = asm('mrb', root, { title: "कीमत गिरनी पड़े तब MRP", sub: "MP × MR: हर श्रमिक के क्रेट उस सीमांत आगम पर जो वे लाते हैं" });
    const mbars = M.MRP_MR.map((v, i) => block(mr, 'red', `श्रमिक ${i + 1}: MP × MR $${v}`));
    const wg = asm('mrwage', root, { title: "मजदूरी", sub: `$${M.WAGE} प्रतिदिन` });
    const wl = rod(wg, { r: 0.04, pal: 'blue', name: "मजदूरी" });
    let n = 0, k = 0;
    labels.push(...A.tickLabels({ xName: "<i>L</i>", yName: 'MP', skipY: [16] }), ...wageLabels(B, "<i>L</i>", "डॉलर प्रतिदिन, श्रमिक"),
      mark("श्रमिक <i>L</i> द्वारा जोड़े गए क्रेट", () => A.P(4, 0).add(V(0, -0.9, 0)), 'tick'),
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
    const ml = asm('hmrp', root, { title: "MRP: फर्म की श्रम की माँग", sub: "खेत हर श्रमिक को अधिकतम जितना देगा" });
    curve(B, ml, M.mrpOf, 0, 8, { r: 0.025, pal: 'dark', tone: 'lo', name: "सीमांत आगम उत्पाद", lift: 0.5 });
    const gn = asm('hgain', root, { title: "मजदूरी से ऊपर MRP", sub: "हर रखा गया श्रमिक लाभ में क्या जोड़ता है" });
    const gain = M.MRP.map((_, i) => block(gn, 'red', `श्रमिक ${i + 1}: मजदूरी से ऊपर MRP`));
    const pd = asm('hpaid', root, { title: "चुकाई गई मजदूरी", sub: "रखे गए हर श्रमिक के लिए MRC = W" });
    const paid = M.MRP.map((_, i) => block(pd, 'blue', `श्रमिक ${i + 1}: चुकाई गई मजदूरी`));
    const gs = asm('hghost', root, { title: "रखे नहीं गए", sub: "मजदूरी से नीचे MRP: हर एक खेत को घाटा कराएगा" });
    const ghost = M.MRP.map((v, i) => block(gs, 'dark', `श्रमिक ${i + 1}: MRP $${v}`, { opacity: 0.18, tone: 'faint' }));
    const wg = asm('hwage', root, { title: "मजदूरी", sub: "हर श्रमिक की सीमांत संसाधन लागत" });
    const wl = rod(wg, { r: 0.05, pal: 'ink', name: "मजदूरी = MRC" });
    const ck = asm('hcheck', root, { title: "अगला श्रमिक", sub: "MRP ≥ MRC हो तो रखें" });
    const pin = moved(arrow(ck, 'ink', { r: 0.04, head: 0.22, headR: 0.11, name: "तौला जा रहा श्रमिक" }));
    let w = M.WAGE, k = 0;
    labels.push(...wageLabels(B, "<i>L</i>", "डॉलर प्रतिदिन, श्रमिक"),
      mark("MRP = <i>D</i><sub>L</sub>", () => B.P(7.3, M.mrpOf(7.3)).add(V(0.8, 0.5, 0)), "vec grey"),
      live(() => B.P(0, w).add(V(-1.25, 0, 0)), () => `MRC = <i>W</i><br>${usd0(w)}`, 'vec'),
      live(() => B.P(4, 80).add(V(0, 0.4, 0)), () => `श्रमिक ${k + 1}: MRP $${M.MRP[k]} ${M.MRP[k] >= w - 1e-9 ? '≥' : '<'} ${usd0(w)}: ${M.MRP[k] >= w - 1e-9 ? 'hire' : 'stop'}`, "vec red"),
      live(() => B.P(4, 80).add(V(0, 0.95, 0)), () => `मजदूरी ${usd0(w)}: ${M.hires(w)} रखें`, 'board'));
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
    const g0 = asm(`${key}0`, root, { title: "खिसकाव से पहले", sub: "मूल माँग, आपूर्ति और संतुलन" });
    curve(B, g0, L => M.wD(L), 0, 8, { r: 0.03, pal: 'dark', name: "श्रम की मूल माँग" });
    curve(B, g0, L => M.wS(L), 0, 8, { r: 0.03, pal: 'dark', name: "श्रम की मूल आपूर्ति" });
    putAt(B, dot(g0, { r: 0.13, pal: 'dark', name: "मूल साम्य" }), M.E0.L, M.E0.W, 0.08);
    const g1 = asm(`${key}1`, root, { title: isD ? "श्रम की माँग, खिसकती हुई" : "श्रम की आपूर्ति, खिसकती हुई", sub: isD ? "उत्पाद की कीमत या उत्पादकता बदलती है" : "इस काम को अधिक या कम लोग चाहते हैं" });
    const cv = liveCurve(B, g1, { r: 0.05, pal: 'red', name: isD ? "श्रम की माँग" : "श्रम की आपूर्ति" });
    const ep = asm(`${key}eq`, root, { title: "नया साम्य", sub: "मजदूरी और नियोजित श्रमिकों की संख्या" });
    const ball = moved(dot(ep, { r: 0.19, pal: 'ink', name: "साम्यावस्था" }));
    const read = readLines(B, ep);
    let a = 0, e = M.E0, sgn = 1;
    labels.push(...wageLabels(B, "<i>Q</i><sub>L</sub>", "मजदूरी $ प्रतिदिन में, श्रमिक सैकड़ों में"),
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
    const la = asm(`${key}L`, root, { title: isC ? "श्रम: प्रति डॉलर MP" : "श्रम: प्रति डॉलर MRP", sub: isC ? `हर श्रमिक का MP ÷ मजदूरी, $${M.WAGE}` : `हर श्रमिक का MRP ÷ मजदूरी, $${M.WAGE}` });
    const lb = L.map((v, i) => block(la, 'red', `श्रमिक ${i + 1}: ${f2(v)}`)), lg = L.map((v, i) => block(la, 'dark', `श्रमिक ${i + 1}: ${f2(v)}`, { opacity: 0.18, tone: 'faint' }));
    const ka = asm(`${key}K`, root, { title: isC ? "पूँजी: प्रति डॉलर MP" : "पूँजी: प्रति डॉलर MRP", sub: isC ? `हर मशीन का MP ÷ उसका किराया, $${M.RENT}` : `हर मशीन का MRP ÷ उसका किराया, $${M.RENT}` });
    const kb = K.map((v, i) => block(ka, 'blue', `मशीन ${i + 1}: ${f2(v)}`)), kg = K.map((v, i) => block(ka, 'dark', `मशीन ${i + 1}: ${f2(v)}`, { opacity: 0.18, tone: 'faint' }));
    const ln = asm(`${key}line`, root, { title: isC ? "आख़िरी डॉलर का सीमांत उत्पाद" : "आख़िरी डॉलर का आगम", sub: "हर आगत एक ही स्तर तक उपयोग की गई" });
    const rl = rod(ln, { r: 0.04, pal: 'ink', name: "स्तर" }), rl2 = rod(ln, { r: 0.04, pal: 'ink', name: "स्तर" });
    let lv = stops[0], k = 0;
    labels.push(...A.tickLabels({ xName: "<i>L</i>", yName: isC ? "MP<sub>L</sub>/<i>W</i>" : "MRP<sub>L</sub>/<i>W</i>" }).slice(0, -1), ...C.tickLabels({ xName: "<i>K</i>", yName: isC ? "MP<sub>K</sub>/<i>r</i>" : "MRP<sub>K</sub>/<i>r</i>" }).slice(0, -1),
      mark(isC ? "MP<sub>L</sub>/<i>W</i>" : "MRP<sub>L</sub>/<i>W</i>", () => A.P(4, top).add(V(0, 0.35, 0)), 'tick'), mark(isC ? "MP<sub>K</sub>/<i>r</i>" : "MRP<sub>K</sub>/<i>r</i>", () => C.P(2.5, top).add(V(0, 0.35, 0)), 'tick'),
      mark('workers', () => A.P(4, 0).add(V(0, -0.9, 0)), 'tick'), mark('machines', () => C.P(2.5, 0).add(V(0, -0.9, 0)), 'tick'),
      ...L.map((v, i) => mark(f2(v), () => A.P(i + 1, v).add(V(0, 0.25, 0.4)), 'tick')), ...K.map((v, i) => mark(f2(v), () => C.P(i + 1, v).add(V(0, 0.25, 0.4)), 'tick')),
      live(() => C.P(5, lv).add(V(0.55, 0, 0)), () => f2(+lv.toFixed(2)), 'vec'),
      live(() => V(ST[key] - 0.8, 3.3, 0), () => `${M.useAt(L, lv)} श्रमिक, ${M.useAt(K, lv)} मशीनें${Math.abs(lv - (isC ? 1 / M.PRICE : 1)) < 1e-6 ? (isC ? '' : ": सबसे अधिक लाभ") : ''}`, 'board'));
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
    const sp = asm('msup', root, { title: "शहर के अकेले नियोक्ता को श्रम की आपूर्ति", sub: "श्रमिकों की हर संख्या को आकर्षित करने के लिए उसे जो मजदूरी देनी होगी" });
    curve(B, sp, M.sW, 0, 8, { r: 0.045, pal: 'ink', name: "श्रम की आपूर्ति" });
    const mc = asm('mmrc', root, { title: "सीमांत संसाधन लागत", sub: "एक और श्रमिक मजदूरी बिल में क्या जोड़ता है: आपूर्ति के ऊपर" });
    curve(B, mc, M.mrcOf, 1, 8, { r: 0.045, pal: 'red', name: "सीमांत संसाधन लागत" });
    const wg = asm('mwage', root, { title: "नए श्रमिक की मजदूरी", sub: "आपूर्ति वक्र से पढ़ी गई" });
    const wb = M.MRC.map((_, i) => block(wg, 'blue', `श्रमिक ${i + 1} की मजदूरी`));
    const rs = asm('mraise', root, { title: "बाकी सबकी बढ़ोतरी", sub: "ऊँची मजदूरी वहाँ पहले से मौजूद हर श्रमिक को दी जाती है" });
    const rb = M.MRC.map((_, i) => block(rs, 'red', `श्रमिक ${i + 1} की नियुक्ति पर बढ़ोतरी`));
    let n = 1;
    labels.push(...wageLabels(B, "<i>L</i>", "डॉलर प्रतिदिन, श्रमिक"),
      mark("<i>S</i><sub>L</sub>", () => B.P(8, M.sW(8)).add(V(0.4, 0, 0)), 'vec'), mark('MRC', () => B.P(7.6, M.mrcOf(7.6)).add(V(0.55, 0.1, 0)), "vec red"),
      live(() => B.P(4, 80).add(V(0, 0.45, 0)), () => `श्रमिक ${n}: मजदूरी $${M.sW(n)} + बढ़ोतरी में ${n - 1} × $${M.SUP.b} = MRC $${M.MRC[n - 1]}`, 'board'));
    ups.push(s => {
      n = M.monoN(M.U(s, 'mono'));
      M.MRC.forEach((v, i) => { const on = i < n; barOn(B, wb[i], i + 0.72, i + 1.28, on ? M.sW(i + 1) : 0, 0.3); barOn(B, rb[i], i + 0.72, i + 1.28, on && i ? v : 0, 0.3, M.sW(i + 1)); });
    });
  }

  // ---------- 5.4 the monopsony's choice: hire where MRP = MRC, pay the wage off supply; against competition ----------
  {
    const B = wageBoard(root, ST.monoeq - 2.8, -2.5);
    const cv = asm('qcurves', root, { title: "MRP और श्रम आपूर्ति", sub: "श्रम की माँग, और श्रमिकों को चाहिए मजदूरी" });
    curve(B, cv, M.mrpOf, 0, 8, { r: 0.045, pal: 'blue', name: "सीमांत आगम उत्पाद" });
    curve(B, cv, M.sW, 0, 8, { r: 0.045, pal: 'ink', name: "श्रम की आपूर्ति" });
    const mc = asm('qmrc', root, { title: "सीमांत संसाधन लागत", sub: "आपूर्ति के ऊपर: हर नियुक्ति सबकी मजदूरी बढ़ाती है" });
    curve(B, mc, M.mrcOf, 1, 8, { r: 0.045, pal: 'red', name: "सीमांत संसाधन लागत" });
    const mo = asm('qmono', root, { title: "क्रेता-एकाधिकार का परिणाम", sub: `$${M.MONO.W} पर ${M.MONO.L} श्रमिक` });
    putAt(B, dot(mo, { r: 0.13, pal: 'red', name: "MRP = MRC" }), M.MONO.L, M.MONO.mrc, 0.1);
    const wd = dot(mo, { r: 0.17, pal: 'red', name: "क्रेता-एकाधिकार मजदूरी" }); putAt(B, wd, M.MONO.L, M.MONO.W, 0.1);
    const dn = guide(mo, COLOR.redDark); dn.set(B.P(M.MONO.L, M.MONO.mrc, 0.03), B.P(M.MONO.L, M.MONO.W, 0.03));
    readLines(B, mo)(M.MONO.L, M.MONO.W);
    const co = asm('qcomp', root, { title: "प्रतिस्पर्धी परिणाम", sub: `$${M.COMP.W} पर ${M.COMP.L} श्रमिक: जहाँ MRP आपूर्ति से मिलता है` });
    putAt(B, dot(co, { r: 0.15, pal: 'dark', name: "प्रतिस्पर्धी परिणाम" }), M.COMP.L, M.COMP.W, 0.1);
    readLines(B, co)(M.COMP.L, M.COMP.W);
    const mv = asm('qmove', root, { title: "प्रतिस्पर्धा से क्रेता-एकाधिकार तक", sub: "कम श्रमिक, कम मजदूरी" });
    const ball = moved(dot(mv, { r: 0.21, pal: 'ink', name: "रोज़गार और मजदूरी" }));
    let g = 0;
    labels.push(...wageLabels(B, "<i>L</i>", "डॉलर प्रतिदिन, श्रमिक"),
      mark("<i>S</i><sub>L</sub>", () => B.P(8, M.sW(8)).add(V(0.4, 0, 0)), 'vec'), mark('MRC', () => B.P(7.6, M.mrcOf(7.6)).add(V(0.55, 0.1, 0)), "vec red"),
      mark("MRP = <i>D</i><sub>L</sub>", () => B.P(7.4, M.mrpOf(7.4)).add(V(0.75, 0.45, 0)), "vec blue"),
      mark(`<i>W</i><sub>m</sub> $${M.MONO.W}`, () => B.P(0, M.MONO.W).add(V(-1.05, -0.12, 0)), "vec red"), mark(`<i>W</i><sub>c</sub> $${M.COMP.W}`, () => B.P(0, M.COMP.W).add(V(-1.05, 0.12, 0)), "vec grey"),
      mark(`<i>Q</i><sub>m</sub>`, () => B.P(M.MONO.L, 0).add(V(0, -0.5, 0)), "vec red"), mark(`<i>Q</i><sub>c</sub>`, () => B.P(M.COMP.L, 0).add(V(0, -0.5, 0)), "vec grey"),
      live(() => B.P(4, 80).add(V(0, 0.5, 0)), () => g < 0.5 ? "प्रतिस्पर्धी: MRP = आपूर्ति" : "क्रेता-एकाधिकार: MRP = MRC, मजदूरी आपूर्ति से", 'board'));
    ups.push(s => {
      const u = M.U(s, 'monoeq'); g = M.smooth(0.15, 0.4, u) - M.smooth(0.65, 0.9, u);
      const L = M.COMP.L + (M.MONO.L - M.COMP.L) * g; putAt(B, ball, L, M.sW(L), 0.16);
    });
  }

  // ---------- 5.4 a minimum wage in a monopsony: MRC goes flat at the floor, until it meets supply ----------
  {
    const B = wageBoard(root, ST.minw - 2.8, -2.5);
    const cv = asm('fcurves', root, { title: "क्रेता-एकाधिकार के वक्र", sub: "MRP, श्रम आपूर्ति और निचली सीमा के बिना MRC" });
    curve(B, cv, M.mrpOf, 0, 8, { r: 0.04, pal: 'blue', name: "सीमांत आगम उत्पाद" });
    curve(B, cv, M.sW, 0, 8, { r: 0.04, pal: 'ink', name: "श्रम की आपूर्ति" });
    curve(B, cv, M.mrcOf, 1, 8, { r: 0.025, pal: 'dark', tone: 'lo', name: "निचली सीमा के बिना MRC", lift: 0.02 });
    const fl = asm('ffloor', root, { title: "न्यूनतम मजदूरी", sub: "जहाँ तक वह आपूर्ति से मिलती है, हर श्रमिक की लागत बस न्यूनतम है: MRC समतल है" });
    const flat = rod(fl, { r: 0.055, pal: 'red', name: "न्यूनतम मजदूरी: नई MRC" });
    const gp = asm('fgap', root, { title: "बिना नौकरी के श्रमिक", sub: "न्यूनतम पर काम करने को तैयार, रखे नहीं गए" });
    const gap = rod(gp, { r: 0.08, pal: 'blue', name: "बेरोज़गार" });
    const pt = asm('fpt', root, { title: "रखे गए श्रमिक", sub: "जहाँ MRP नई MRC से मिलता है" });
    const ball = moved(dot(pt, { r: 0.2, pal: 'ink', name: "रोज़गार" }));
    const read = readLines(B, pt);
    let o = M.FLOOR_END[0], w = 0;
    labels.push(...wageLabels(B, "<i>L</i>", "डॉलर प्रतिदिन, श्रमिक"),
      mark("<i>S</i><sub>L</sub>", () => B.P(8, M.sW(8)).add(V(0.4, 0, 0)), 'vec'), mark('MRP', () => B.P(7.4, M.mrpOf(7.4)).add(V(0.55, 0.35, 0)), "vec blue"),
      mark('MRC', () => B.P(7.6, M.mrcOf(7.6)).add(V(0.55, 0.1, 0)), "vec grey"),
      live(() => w > M.MONO.W ? B.P(0, w).add(V(-1.05, 0, 0)) : null, () => `<i>W</i><sub>min</sub> ${usd0(w)}`, "vec red"),
      live(() => B.P(4, 80).add(V(0, 0.5, 0)), () => w <= M.MONO.W ? `कोई न्यूनतम नहीं: $${M.MONO.W} पर ${M.MONO.L} रखे गए` : `न्यूनतम ${usd0(w)}: ${f1(o.L)} रखे गए${o.willing - o.L > 0.05 ? `, ${f1(o.willing - o.L)} बिना नौकरी` : ''}`, 'board'),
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
