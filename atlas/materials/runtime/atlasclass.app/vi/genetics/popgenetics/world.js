// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Color code: allele M (or the allele followed) red, N (or the other) blue; heterozygotes and sums ink.
// On the graphs the measured or selected quantity is red and its comparison blue.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, bars, dot, region, V } from '../kit.js';
import { part, lines } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { mark, card, person, pedLines, rod, setRod, glass, moving } from '../gen.js';
import * as M from './model.js';

export const ST = { freq: 0, hw: 20, chi: 40, inb: 60, sel: 80, drift: 100, quant: 120 };
const boxGeo = new THREE.BoxGeometry(1, 1, 1);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const hline = (B, y, a = B.x0, b = B.x1) => lines(root, [B.P(a, y).x, B.P(a, y).y, 0.01, B.P(b, y).x, B.P(b, y).y, 0.01], COLOR.axis);

  // ---------- opener and 7.1: 1,000 genotypes become 2,000 alleles ----------
  {
    const X = ST.freq, W = 8, yG = 1.1, yA = -1.4, h = 0.5, k1 = W / M.N_PEOPLE, k2 = W / (2 * M.N_PEOPLE);
    card(root, [X, 0], [9.6, 5.8]);
    const gg = asm('genotypes', root, { title: `${M.N_PEOPLE} người theo kiểu gen`, sub: "mỗi người có hai alen: nửa trên và nửa dưới của thanh" });
    const ga = asm('alleles', root, { title: `${2 * M.N_PEOPLE} alen`, sub: `M: ${M.P_M}, N: ${M.Q_N.toFixed(4)}` });
    // six strips: [genotype, upper or lower, allele]
    const S = [['MM', 0, 'M'], ['MM', 1, 'M'], ['MN', 0, 'M'], ['MN', 1, 'N'], ['NN', 0, 'N'], ['NN', 1, 'N']];
    let gx = X - W / 2; const gStart = {}; for (const g of ['MM', 'MN', 'NN']) { gStart[g] = gx; gx += M.MN[g] * k1; }
    let ax = X - W / 2;
    const strips = S.map(([g, half, a]) => {
      const n = M.MN[g], from = { x: gStart[g] + n * k1 / 2, y: yG + (half ? -h / 2 : h / 2), w: n * k1 }, to = { x: ax + n * k2 / 2, y: yA, w: n * k2 };
      ax += n * k2;
      const m = moving(part(gg, boxGeo, { pal: a === 'M' ? 'red' : 'blue', tone: 'mid', name: `Alen ${a} (từ ${g})` }));
      return { m, from, to };
    });
    const outline = moving(part(ga, boxGeo, { pal: 'board', tone: 'lo', name: "Tất cả các alen trong mẫu" })); outline.position.set(X, yA, -0.08); outline.scale.set(W + 0.1, h + 0.1, 0.04);
    let u = 0;
    labels.push(...['MM', 'MN', 'NN'].map(g => mark(`<i>${g}</i> ${M.MN[g]}`, () => V(gStart[g] + M.MN[g] * k1 / 2, yG + 0.75, 0), 'tick')),
      mark('genotypes', () => V(X, yG + 1.35, 0), 'board'),
      { ...mark('', () => u > 0.5 ? V(X - W / 2 + M.P_M * W / 2, yA - 0.6, 0) : null, 'tick'), text: () => `M ${2 * M.MN.MM + M.MN.MN} = ${M.P_M}` },
      { ...mark('', () => u > 0.5 ? V(X + M.P_M * W / 2, yA - 0.6, 0) : null, 'tick'), text: () => `N ${2 * M.MN.NN + M.MN.MN} = ${M.Q_N.toFixed(4)}` },
      mark('alleles', () => V(X, yA - 1.15, 0), 'board'));
    ups.push(st => {
      u = M.freqU(st.c);
      strips.forEach(({ m, from, to }, i) => {
        const e = M.clamp01(u * 1.3 - i * 0.06);
        m.position.set(from.x + (to.x - from.x) * e, from.y + (to.y - from.y) * e, 0.06);
        m.scale.set((from.w + (to.w - from.w) * e) - 0.02, h - 0.02, 0.12);
      });
    });
  }

  // ---------- 7.2 Hardy–Weinberg proportions against p ----------
  {
    const X = ST.hw;
    card(root, [X, 0], [9.4, 6.6]);
    const B = graphBoard(root, { at: [X - 3.6, -2.5, 0], x: [0, 1], y: [0, 1], unit: [7.2, 4.6], grid: [0.1, 0.1], ticks: [0.2, 0.25] });
    const gh = asm('hwHom', root, { title: "Các thể đồng hợp", sub: "AA = p² (đỏ), aa = q² (xanh lam)" });
    const gz = asm('hwHet', root, { title: "Các thể dị hợp", sub: "Aa = 2pq, tối đa ½, tại p = ½" });
    curve(B, gh, p => p * p, 0, 1, { pal: 'red', name: "AA, p²" });
    curve(B, gh, p => (1 - p) ** 2, 0, 1, { pal: 'blue', name: "aa, q²" });
    curve(B, gz, p => 2 * p * (1 - p), 0, 1, { pal: 'ink', name: "Aa, 2pq" });
    const ds = ['red', 'blue', 'ink'].map(pal => dot(pal === 'ink' ? gz : gh, { pal, r: 0.11, name: "Tại p này" }));
    const vr = rod(root, { r: 0.015, pal: 'dark', name: 'p' });
    let p = 0.5;
    labels.push(...B.tickLabels({ xName: "p, tần số của A", yName: "tần số kiểu gen" }),
      mark("<i>AA</i>", () => B.P(0.93, 0.93), 'tick'), mark("<i>aa</i>", () => B.P(0.07, 0.93), 'tick'), mark("<i>Aa</i>", () => B.P(0.5, 0.56), 'tick'),
      { ...mark('', () => B.P(0.5, 0.88), 'board'), text: () => { const f = M.hw(p); return `p = ${p.toFixed(2)}: ${f.AA.toFixed(2)} + ${f.Aa.toFixed(2)} + ${f.aa.toFixed(2)} = 1`; } });
    ups.push(st => {
      p = M.hwP(st.c); const f = M.hw(p);
      ds[0].position.copy(B.P(p, f.AA, 0.08)); ds[1].position.copy(B.P(p, f.aa, 0.08)); ds[2].position.copy(B.P(p, f.Aa, 0.08));
      setRod(vr, B.P(p, 0, 0.02), B.P(p, 1, 0.02));
    });
  }

  // ---------- 7.3 observed against expected, the MN sample ----------
  {
    const X = ST.chi, K = ['MM', 'MN', 'NN'];
    card(root, [X, 0], [9.4, 6.6]);
    const B = graphBoard(root, { at: [X - 3.6, -2.5, 0], x: [0, 3], y: [0, 600], unit: [2.4, 0.0075], grid: [0, 100], ticks: [0, 100] });
    const go = asm('observed', root, { title: "Quan sát", sub: "số lượng kiểu gen của mẫu" });
    const ge = asm('expected', root, { title: "Dự kiến", sub: `từ p = ${M.P_M}: Np², 2Npq, Nq²` });
    const bo = bars(B, go, 3, { pal: 'red', name: "Số đếm quan sát" }), be = bars(B, ge, 3, { pal: 'blue', name: "Số lượng kì vọng" });
    labels.push(...B.tickLabels({ xName: '', yName: 'people' }),
      ...K.map((k, i) => mark(`<i>${k}</i>`, () => B.P(i + 0.5, 0).add(V(0, -0.35, 0)), 'tick')),
      ...K.map((k, i) => mark(`${M.MN[k]} / ${M.EXPECTED[k].toFixed(1)}`, () => B.P(i + 0.5, Math.max(M.MN[k], M.EXPECTED[k]) + 50), 'tick')),
      mark(`χ² = ${M.CHI2.toFixed(2)}, df ${M.DF}: dưới ${M.CRIT}, phù hợp`, () => B.P(1.5, 570), 'board'));
    ups.push(st => {
      const g = M.chiGrow(st.c);
      bo.set(K.map((k, i) => [i + 0.12, i + 0.48, M.MN[k] * g]));
      be.set(K.map((k, i) => [i + 0.52, i + 0.88, M.EXPECTED[k] * g]));
    });
  }

  // ---------- 7.4 a first-cousin marriage and its two loops ----------
  {
    const X = ST.inb;
    card(root, [X, 0.15], [9.6, 7]);
    const gf = asm('family', root, { title: "Gia đình", sub: "hai ông bà, hai người con của họ, một cặp anh chị em họ" });
    const gA = asm('loopA', root, { title: "Vòng đi qua ông nội", sub: "5 người: (½)⁵ = 1/32" });
    const gB = asm('loopB', root, { title: "Vòng đi qua bà nội", sub: "5 người: (½)⁵ = 1/32" });
    const y = [2.2, 0.7, -0.8, -2.3];
    const P = { gf: [-0.9, y[0], 'm'], gm: [0.9, y[0], 'f'], s1: [-1.6, y[1], 'm'], w1: [-3.0, y[1], 'f'], s2: [1.6, y[1], 'f'], h2: [3.0, y[1], 'm'], c1: [-2.3, y[2], 'm'], c2: [2.3, y[2], 'f'], kid: [0, y[3], 'f'] };
    const NAMES = { gf: "I-1, ông", gm: "I-2, bà", s1: "II-2, con trai của họ", w1: "II-1, vợ của ông (không có quan hệ họ hàng)", s2: "II-3, con gái của họ", h2: "II-4, chồng của bà (không có quan hệ họ hàng)", c1: "III-1, người anh chị em họ", c2: "III-2, người anh chị em họ", kid: "IV-1, con của cặp anh chị em họ" };
    for (const [k, [x, yy, sex]] of Object.entries(P)) { const m = person(gf, [X + x, yy], sex, false, NAMES[k]); if (k === 'kid') m.material = glass('paper', 0.5); }
    pedLines(root, [[X - 0.6, y[0], X + 0.6, y[0]], [X, y[0], X, y[0] - 0.8], [X - 1.6, y[0] - 0.8, X + 1.6, y[0] - 0.8], [X - 1.6, y[0] - 0.8, X - 1.6, y[1] + 0.3], [X + 1.6, y[0] - 0.8, X + 1.6, y[1] + 0.3],
      [X - 2.7, y[1], X - 1.9, y[1]], [X - 2.3, y[1], X - 2.3, y[2] + 0.3], [X + 1.9, y[1], X + 2.7, y[1]], [X + 2.3, y[1], X + 2.3, y[2] + 0.3],
      [X - 2.0, y[2] - 0.04, X + 2.0, y[2] - 0.04], [X - 2.0, y[2] + 0.04, X + 2.0, y[2] + 0.04], [X, y[2], X, y[3] + 0.3]]);
    const loop = (g, pal, via) => { const pts = ['c1', 's1', via, 's2', 'c2'].map(k => V(X + P[k][0], P[k][1], 0.2)); return pts.slice(1).map((b, i) => { const r = rod(g, { r: 0.05, pal, name: "Đường truyền alen" }); setRod(r, pts[i], b); return r; }); };
    const la = loop(gA, 'red', 'gf'), lb = loop(gB, 'blue', 'gm');
    lb.forEach(r => { r.position.z += 0.08; });
    let step = 0;
    labels.push(mark('I', () => V(X - 4.2, y[0], 0), 'board'), mark('II', () => V(X - 4.2, y[1], 0), 'board'), mark('III', () => V(X - 4.2, y[2], 0), 'board'), mark('IV', () => V(X - 4.2, y[3], 0), 'board'),
      mark('?', () => V(X, y[3], 0.3), 'qmark'),
      mark('(½)⁵ = 1/32', () => step >= 1 ? V(X - 2.6, y[0], 0) : null), mark('(½)⁵ = 1/32', () => step >= 2 ? V(X + 2.6, y[0], 0) : null),
      { ...mark('', () => V(X, y[0] + 0.72, 0), 'board'), text: () => M.INB_STEPS[step][1] });
    ups.push(st => { step = M.inbStep(st.c); la.forEach(r => { r.visible = step >= 1; }); lb.forEach(r => { r.visible = step >= 2; }); });
  }

  // ---------- 7.5 selection, generation by generation ----------
  {
    const X = ST.sel;
    card(root, [X, 0], [9.4, 6.6]);
    const B = graphBoard(root, { at: [X - 3.6, -2.5, 0], x: [0, M.SEL.gens], y: [0, 0.5], unit: [0.12, 9.2], grid: [10, 0.1], ticks: [10, 0.1] });
    const gl = asm('lethal', root, { title: "Alen lặn gây chết", sub: "q giảm theo q₀/(1 + tq₀): càng lúc càng chậm" });
    const gh = asm('hetAdv', root, { title: "Ưu thế dị hợp", sub: `tăng đến q̂ = s/(s + t) = ${M.Q_HAT}` });
    curve(B, gl, t => M.at(M.LETHAL_PATH, t), 0, M.SEL.gens, { pal: 'red', name: "q, alen lặn gây chết" });
    curve(B, gh, t => M.at(M.HETADV_PATH, t), 0, M.SEL.gens, { pal: 'blue', name: "q, ưu thế dị hợp" });
    hline(B, M.Q_HAT);
    const d1 = dot(gl, { pal: 'red', r: 0.12, name: "Thế hệ này" }), d2 = dot(gh, { pal: 'blue', r: 0.12, name: "Thế hệ này" });
    let t = 0;
    labels.push(...B.tickLabels({ xName: 'generations', yName: 'q' }), mark(`q̂ = ${M.Q_HAT}`, () => B.P(M.SEL.gens - 4, M.Q_HAT + 0.03), 'tick'),
      { ...mark('', () => B.P(36, 0.44), 'board'), text: () => `thế hệ ${Math.round(t)}: q = ${M.at(M.LETHAL_PATH, t).toFixed(3)} và ${M.at(M.HETADV_PATH, t).toFixed(3)}` });
    ups.push(st => { t = M.selT(st.c); d1.position.copy(B.P(t, M.at(M.LETHAL_PATH, t), 0.08)); d2.position.copy(B.P(t, M.at(M.HETADV_PATH, t), 0.08)); });
  }

  // ---------- 7.6 drift: ten small populations ----------
  {
    const X = ST.drift, D = M.DRIFT;
    card(root, [X, 0], [9.4, 6.6]);
    const B = graphBoard(root, { at: [X - 3.6, -2.5, 0], x: [0, D.gens], y: [0, 1], unit: [0.09, 4.6], grid: [10, 0.25], ticks: [20, 0.25] });
    const gp = asm('paths', root, { title: `${D.pops} quần thể, mỗi quần thể ${D.N}`, sub: "mỗi thế hệ 2N alen được lấy ngẫu nhiên từ thế hệ trước" });
    const gm = asm('meanLine', root, { title: "Giá trị trung bình giữ nguyên", sub: `xác suất một alen cố định bằng tần số của nó, ${D.p0}` });
    const C = M.PATHS.map(a => liveCurve(B, gp, { n: D.gens, r: 0.025, pal: a[D.gens] === 1 ? 'red' : a[D.gens] === 0 ? 'blue' : 'dark', name: a[D.gens] === 1 ? "Quần thể: alen cố định" : a[D.gens] === 0 ? "Quần thể: alen mất" : "Quần thể: vẫn còn phân li" }));
    const mean = liveCurve(B, gm, { n: D.gens, r: 0.04, pal: 'ink', name: "Tần số trung bình của mười quần thể" });
    let t = 0;
    const count = (v) => M.PATHS.filter(a => a[Math.floor(t)] === v).length;
    labels.push(...B.tickLabels({ xName: 'generations', yName: 'p' }),
      { ...mark('', () => B.P(60, 0.62), 'board'), text: () => `thế hệ ${Math.floor(t)}: cố định ${count(1)}, mất ${count(0)}` });
    ups.push(st => {
      t = Math.max(M.driftT(st.c), 1e-3);
      C.forEach((c, i) => c.set(x => M.at(M.PATHS[i], Math.min(x, D.gens - 1e-9)), 0, t));
      mean.set(x => M.PATHS.reduce((s, a) => s + M.at(a, Math.min(x, D.gens - 1e-9)), 0) / D.pops, 0, t);
    });
  }

  // ---------- 7.7 selection on a quantitative trait: R = h²S ----------
  {
    const X = ST.quant, Q = M.QT, x0 = Q.mean - 3.6 * Q.sd, x1 = Q.mean + 4 * Q.sd;
    card(root, [X, 0], [9.4, 6.6]);
    const B = graphBoard(root, { at: [X - 3.8 - x0 * 0.068, -2.5, 0], x: [x0, x1], y: [0, 0.03], unit: [0.068, 150], grid: [10, 0.005], ticks: [20, 0.01] });
    const gp = asm('population', root, { title: "Quần thể", sub: `trung bình ${Q.mean}, độ lệch chuẩn ${Q.sd}` });
    const gs = asm('selected', root, { title: "Các cá thể bố mẹ được chọn", sub: `${Math.round(M.SHARE * 100)}% cao nhất, trung bình ${Q.sel}: S = ${M.S_DIFF}` });
    const gk = asm('offspring', root, { title: "Đời con của chúng", sub: `trung bình ${Q.mean + M.RESP}: R = h²S = ${Q.h2} × ${M.S_DIFF} = ${M.RESP}` });
    curve(B, gp, x => M.pdf(x), x0, x1, { pal: 'blue', name: "Quần thể" });
    const reg = region(B, gs, { pal: 'red', opacity: 0.3, name: "Bố mẹ được chọn" });
    const kid = liveCurve(B, gk, { pal: 'red', name: "Đời con" });
    const rods = ['blue', 'red', 'red'].map(pal => rod(root, { r: 0.02, pal, name: "Trung bình" }));
    let S = { sel: 0, kids: 0 };
    labels.push(...B.tickLabels({ xName: 'trait', yName: '' }),
      mark('S', () => S.sel > 0.5 ? B.P((Q.mean + Q.sel) / 2, 0.0285) : null, 'tick'), mark('R', () => S.kids > 0.5 ? B.P(Q.mean + M.RESP / 2, 0.0315) : null, 'tick'),
      { ...mark('', () => B.P(x1 - 18, 0.022), 'board'), text: () => S.kids > 0.5 ? `R = ${Q.h2} × ${M.S_DIFF} = ${M.RESP}` : S.sel > 0.5 ? `S = ${Q.sel} − ${Q.mean} = ${M.S_DIFF}` : `mean ${Q.mean}` });
    ups.push(st => {
      S = M.qtStage(st.c);
      reg.set(() => 0, x => M.pdf(x) * S.sel, M.TRUNC, x1);
      kid.visible = S.kids > 0.01; kid.set(x => M.pdf(x, Q.mean + M.RESP) * S.kids, x0, x1);
      setRod(rods[0], B.P(Q.mean, 0, 0.03), B.P(Q.mean, 0.028, 0.03));
      rods[1].visible = S.sel > 0.01; if (S.sel > 0.01) setRod(rods[1], B.P(Q.sel, 0, 0.03), B.P(Q.sel, 0.028 * S.sel, 0.03));
      rods[2].visible = S.kids > 0.01; if (S.kids > 0.01) setRod(rods[2], B.P(Q.mean + M.RESP, 0, 0.03), B.P(Q.mean + M.RESP, 0.03 * S.kids, 0.03));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
