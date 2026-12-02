// The figure: one scene per idea, spread along +x. A landscape cut open to show what people settle near (a river,
// fertile soil, groundwater, coal, ore); a seismogram and energy cubes for quakes of magnitude 6, 7 and 8; life-cycle
// emissions of six ways to make electricity; a simulated fishery fished gently and too hard; and the ozone hole
// opening and closing as chlorine rises and falls.
// Colour code: red for what the page is about (the ore, the quake, coal, the overfished stock, chlorine), blue for
// water and the second quantity (the river and aquifer, the sustainable stock, the ozone layer).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, TAU, mark, mover, ends, slab, ring, tube, path, guide, prng } from '../es.js';
import * as M from './model.js';

export const ST = { land: 0, hazards: 28, energy: 56, sustain: 84, ozone: 112 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const ball = new THREE.SphereGeometry(1, 24, 16);

  // ---------- 8.1 a landscape cut open: what people settle near ----------
  {
    const x0 = ST.land, D = 3, r = prng(31);
    const ld = asm('ground', root, { title: "Đất đai", sub: "núi, một thung lũng sông và một bờ biển" });
    part(ld, slab([[-8, -3], [8, -3], [8, -0.4], [5.2, -0.4], [4, 0], [-1.5, 0], [-3, 0.6], [-4.5, 2.6], [-5.6, 3.4], [-6.6, 2.6], [-8, 1.6]], D), { pal: 'base', tone: 'mid', pos: [x0, 0, 0], name: "Đá" });
    const sl = asm('soil', root, { title: "Đất bãi bồi màu mỡ", sub: "được lũ bồi đắp: những trang trại đầu tiên mọc trên đất như thế này" });
    part(sl, slab([[-1.5, -0.45], [4, -0.45], [4, 0.02], [-1.5, 0.02]], D + 0.04), { pal: 'dark', tone: 'mid', pos: [x0, 0, 0], name: "Đất" });
    const aq = asm('aquifer', root, { title: "Một tầng ngậm nước", sub: "đá xốp chứa nước ngầm, được lấy bằng giếng" });
    part(aq, slab([[-3, -1.6], [5, -1.6], [5, -1.0], [-3, -1.0]], D + 0.04), { pal: 'blue', tone: 'lo', pos: [x0, 0, 0], name: "Nước ngầm", mat: shadeMat('blue', { opacity: 0.75 }) });
    const co = asm('seam', root, { title: "Một vỉa than", sub: "thực vật đầm lầy bị chôn và nén qua hàng triệu năm" });
    part(co, slab([[-2, -2.5], [6, -2.5], [6, -2.15], [-2, -2.15]], D + 0.04), { pal: 'ink', tone: 'mid', pos: [x0, 0, 0], name: "Than" });
    const or = asm('ore', root, { title: "Một mỏ quặng", sub: "kim loại được tập trung bởi các dòng chất lưu nóng quanh magma cổ, dưới các ngọn núi" });
    for (let i = 0; i < 9; i++) part(or, new THREE.DodecahedronGeometry(0.22 + 0.12 * r()), { pal: 'red', tone: 'hi', pos: [x0 - 5.6 + 1.6 * (r() - 0.5), 0.2 + 1.8 * r(), D / 2 - 0.1], name: "Quặng" });
    const oc = asm('ocean', root, { title: "Bờ biển", sub: "bến cảng, đánh cá và thương mại" });
    part(oc, box(2.8, 0.36, D, 0.01), { pal: 'blue', tone: 'mid', pos: [x0 + 6.6, -0.2, 0], name: "Biển", mat: shadeMat('blue', { opacity: 0.6 }) });
    const tw = asm('town', root, { title: "Một thị trấn", sub: "bên một con sông, trên đất bằng màu mỡ, gần bờ biển" });
    [[0.4, 0.5], [0.95, 0.8], [1.5, 0.6], [2.1, 1.0], [2.7, 0.55]].forEach(([x, h]) => part(tw, box(0.45, h, 0.45, 0.01), { pal: 'paper', tone: 'hi', pos: [x0 + x, h / 2 + 0.02, -0.7], name: "Công trình" }));
    const rv = asm('river', root, { title: "Một dòng sông", sub: "nước ngọt, giao thông, năng lượng và lũ bồi đắp phù sa; cũng có nguy cơ lũ lụt" });
    const bank = [V(x0 - 4.6, 2.65, 0.3), V(x0 - 3, 0.7, 0.4), V(x0 - 1.4, 0.08, 0.5), V(x0 + 2, 0.08, 0.6), V(x0 + 5.3, -0.2, 0.6)];
    tube(rv, bank, { r: 0.09, pal: 'blue', tone: 'mid', name: "Sông" });
    const rp = path(bank), drops = [...Array(8)].map((_, i) => ({ ph: i / 8, m: mover(rv, ball, { pal: 'blue', tone: 'hi', name: "Nước" }) }));
    const wl = asm('well', root, { title: "Một giếng", sub: "bơm nước ngầm nhanh hơn mưa bổ sung làm hạ mực nước ngầm" });
    part(wl, cyl(0.06, 1.3, 10), { pal: 'ink', tone: 'hi', pos: [x0 + 3.4, -0.55, 0.9], name: "Giếng" });
    const wd = mover(wl, ball, { pal: 'blue', tone: 'hi', name: "Nước" });
    ups.push(s => {
      const u0 = s.c / M.LAND.run;
      drops.forEach(d => { const u = M.frac(u0 + d.ph); rp.at(u, d.m.position); d.m.position.y += 0.1; d.m.scale.setScalar(0.1 * ends(u, 0.06)); });
      const u = M.frac(u0 * 3); wd.position.set(x0 + 3.4, -1.25 + 1.4 * u, 0.9); wd.scale.setScalar(0.09 * ends(u, 0.1));
    });
    labels.push(mark('mountains', () => V(x0 - 5.6, 4.0, 0), 'tick'), mark('valley', () => V(x0 + 1.2, 2.0, 0), 'tick'), mark('coast', () => V(x0 + 6.6, 0.8, 0), 'tick'),
      mark('ore', () => V(x0 - 5.6, -0.5, D / 2), 'vec red'), mark('groundwater', () => V(x0 + 1, -1.3, D / 2 + 0.1), 'tick'), mark('coal', () => V(x0 + 2, -2.8, D / 2 + 0.1), 'tick'));
  }

  // ---------- 8.2 earthquakes: ground motion ×10 and energy ×32 per magnitude ----------
  {
    const x0 = ST.hazards, B = graphBoard(root, { at: [x0 - 7.6, 0.6, 0], x: [0, 30], y: [-3.4, 3.4], unit: [0.2, 0.55], grid: [5, 1], axes: false });
    const sg = asm('seismo', root, { title: "Một địa chấn đồ", sub: "cùng một trạm, các trận động đất độ lớn 6, 7 và 8: mỗi dao động gấp 10× dao động trước" });
    curve(B, sg, () => 0, 0, 30, { pal: 'dark', tone: 'lo', r: 0.015, name: "Đường cơ sở" });
    const lc = liveCurve(B, sg, { n: 700, pal: 'red', r: 0.025, name: "Chuyển động mặt đất" });
    const cubes = [6, 7, 8].map((m, i) => {
      const g = asm(`m${m}`, root, { title: `Độ lớn ${m}`, sub: i ? `khoảng ${Math.round(M.ENERGY_STEP)}× năng lượng của độ lớn ${m - 1}` : "nhỏ nhất được vẽ" });
      const s = 0.32 * Math.cbrt(M.ENERGY_STEP) ** i;
      part(g, box(s, s, s, 0.02), { pal: 'paper', tone: 'mid', pos: [x0 + 0.6 + [0, 1.4, 4.1][i], -3.6 + s / 2, 0], name: `Năng lượng, độ lớn ${m}` });
      labels.push(mark(`M${m}`, () => V(x0 + 0.6 + [0, 1.4, 4.1][i], -4.0, s / 2 + 0.1), 'tick'));
      return part(g, box(s * 1.01, s * 1.01, s * 1.01, 0.02), { pal: 'red', tone: 'hi', pos: [x0 + 0.6 + [0, 1.4, 4.1][i], -3.6 + s / 2, 0], name: `Độ lớn ${m} hiện tại` });
    });
    cubes.forEach(c => { c.userData.home = null; });
    let mNow = 6;
    const wave = (A, x) => { const t = x - 4; return t < 0 ? 0 : A * Math.exp(-t / 6) * Math.sin(TAU * t / 1.3) * Math.min(1, t / 0.6); };
    ups.push(s => {
      const m = mNow = M.magAt(s.c), u = M.magU(s.c), A = 0.003 * M.AMP_STEP ** (m - 6 + 1.5);   // 0.095, 0.95, 9.5 board units: clipped at the top
      lc.set(x => Math.max(-3.4, Math.min(3.4, wave(A, x))), 0, 30 * Math.min(1, u / 0.8));
      cubes.forEach((c, i) => { c.visible = i === m - 6; });
    });
    labels.push({ cls: 'vec red', html: '', at: () => B.P(7, 3.0, 0.1), text: () => `magnitude ${mNow}` }, mark("năng lượng giải phóng", () => V(x0 + 3, -0.4, 0), 'tick'));
  }

  // ---------- 8.3 life-cycle emissions of electricity ----------
  {
    const x0 = ST.energy, w = 1.2, gap = 0.5, H = 6.4 / 820;
    const bs = M.LIFE.map((L, i) => {
      const g = asm(L.key, root, { title: L.name, sub: `khoảng ${L.g} g CO₂ tương đương trên mỗi kWh, từ khai thác đến loại bỏ` });
      const x = x0 - 4.2 + i * (w + gap);
      labels.push(mark(L.key, () => V(x, -3.7, 0.7), 'tick'), mark(`${L.g}`, () => V(x, -3.2 + L.g * H + 0.4, 0.7), 'tick'));
      return { L, m: mover(g, box(1, 1, 1, 0.02), { pal: L.key === 'coal' ? 'red' : L.key === 'gas' ? 'dark' : 'blue', tone: 'mid', name: L.name }), x };
    });
    const ax = asm('axis3', root, { title: "Gam CO₂ tương đương trên mỗi kWh", sub: "Trung vị vòng đời của IPCC AR5" });
    part(ax, box(11, 0.04, 1.4, 0.005), { pal: 'ink', tone: 'hi', pos: [x0, -3.22, 0], name: "Base" });
    ups.push(s => { const u = M.frac(s.c / M.ENERGY.run), f = M.smooth(u / 0.35) * Math.min(1, (1 - u) / 0.06 + 0.0001);
      bs.forEach(b => { const h = Math.max(0.02, b.L.g * H * Math.max(0.02, f)); b.m.scale.set(w, h, 1.2); b.m.position.set(b.x, -3.2 + h / 2, 0); }); });
    labels.push(mark("g CO₂e trên mỗi kWh", () => V(x0 - 4.6, 3.9, 0), 'axis'));
  }

  // ---------- 8.4 a fishery, simulated: fished gently, and too hard ----------
  {
    const x0 = ST.sustain, B = graphBoard(root, { at: [x0 - 5.4, -3.2, 0], x: [0, 50], y: [0, 110], unit: [0.21, 0.06], grid: [10, 20], axes: false });
    const cp = asm('capacity', root, { title: "Lượng nhiều nhất mà biển có thể chứa", sub: `${M.FISH.K} nghìn tấn cá (những con số bịa ra)` });
    const gl = guide(cp); gl.set(B.P(0, M.FISH.K, 0.02), B.P(50, M.FISH.K, 0.02));
    const lo = asm('gentle', root, { title: `Đánh bắt ${M.FISH.low} mỗi năm`, sub: `dưới mức ${M.MSY} mà cá có thể bù lại: đàn cá ổn định` });
    const hi = asm('hard', root, { title: `Đánh bắt ${M.FISH.high} mỗi năm`, sub: `nhiều hơn lượng cá có thể bù lại: đàn cá sụp đổ` });
    const lcL = liveCurve(B, lo, { pal: 'blue', r: 0.045, name: "Đàn cá, đánh bắt nhẹ" }), lcH = liveCurve(B, hi, { pal: 'red', r: 0.045, name: "Đàn cá, đánh bắt quá mức" });
    const dL = dot(lo, { r: 0.12, pal: 'blue', name: "Hiện tại" }), dH = dot(hi, { r: 0.12, pal: 'red', name: "Hiện tại" }); dL.userData.home = dH.userData.home = null;
    ups.push(s => {
      const y = Math.max(0.02, M.fishY(s.c));
      lcL.set(x => M.at(M.LOW, x), 0, y); lcH.set(x => M.at(M.HIGH, x), 0, y);
      dL.position.copy(B.P(y, M.at(M.LOW, y), 0.08)); dH.position.copy(B.P(y, M.at(M.HIGH, y), 0.08));
    });
    labels.push(...[0, 10, 20, 30, 40, 50].map(t => mark(`${t}`, () => B.P(t, 0).add(V(0, -0.35, 0)), 'tick')),
      ...[0, 50, 100].map(n => mark(`${n}`, () => B.P(0, n).add(V(-0.45, 0, 0)), 'tick')),
      mark('years', () => B.P(25, 0).add(V(0, -0.85, 0)), 'axis'), mark("cá (nghìn tấn)", () => B.P(0, 110).add(V(1.6, 0.4, 0)), 'axis'));
  }

  // ---------- 8.5 the ozone hole opens and closes with chlorine ----------
  {
    const x0 = ST.ozone, B = graphBoard(root, { at: [x0 - 7.6, -3.0, 0], x: [0, 120], y: [0, 4], unit: [0.065, 1.4], grid: [20, 1], axes: false });
    const X = t => t - M.OZ.t0;
    const ch = asm('chlorine', root, { title: "Clo trong tầng bình lưu", sub: "từ CFC; đạt đỉnh vào cuối những năm 1990, giảm dần từ đó (sơ đồ)" });
    const lc = liveCurve(B, ch, { pal: 'red', r: 0.045, name: "Clo" });
    const mp = asm('protocol', root, { title: "Nghị định thư Montreal, 1987", sub: "mọi quốc gia đồng ý loại bỏ dần CFC" });
    const g1 = guide(mp); g1.set(B.P(X(M.MONTREAL), 0, 0.02), B.P(X(M.MONTREAL), 4, 0.02));
    const oz = asm('ozone', root, { title: "Tầng ozone trên Nam Cực", sub: "hấp thụ tia cực tím có hại của Mặt Trời" });
    const R = 2.4, cx = x0 + 4.6;
    part(oz, ring(0, 0.5, 0.06, 48), { pal: 'board', tone: 'mid', pos: [cx, 0.4, -0.05], name: "Nam Cực" }).scale.setScalar(R * 0.55 / 0.5);
    const layer = mover(oz, ring(0, R, 0.12, 96), { pal: 'blue', tone: 'mid', name: "Ozone", mat: shadeMat('blue', { opacity: 0.8 }) });
    const ho = asm('hole', root, { title: "Lỗ thủng ozone", sub: `trở lại mức năm 1980 vào khoảng ${M.RECOVER.antarctic}` });
    const hole = mover(ho, ring(0, 1, 0.13, 96), { pal: 'red', tone: 'hi', name: "Lỗ thủng ozone", mat: shadeMat('red', { opacity: 0.35 }) });
    let tNow = M.OZ.t0;
    ups.push(s => {
      tNow = M.ozT(s.c);
      lc.set(x => M.chlorine(x + M.OZ.t0), 0, X(tNow));
      const h = 0.1 + 1.6 * M.holeAt(tNow);
      layer.position.set(cx, 0.4, 0); hole.position.set(cx, 0.4, 0.01); hole.scale.setScalar(h); hole.visible = M.holeAt(tNow) > 0.01;
    });
    labels.push(...[1960, 1980, 2000, 2020, 2040, 2060, 2080].map(t => mark(`${t}`, () => B.P(X(t), 0).add(V(0, -0.35, 0)), 'tick')),
      mark("clo (sơ đồ)", () => B.P(0, 4).add(V(1.4, 0.4, 0)), 'axis'), mark("Nghị định thư Montreal", () => B.P(X(M.MONTREAL), 3.6).add(V(1.6, 0, 0)), 'tick'),
      { cls: 'vec red', html: '', at: () => V(cx, 0.4 + R + 0.5, 0.1), text: () => `${Math.floor(tNow)}` }, mark("Nam Cực", () => V(cx, 0.4 - R - 0.4, 0.1), 'tick'));
  }

  return { labels, update(s) { ups.forEach(f => f(s)); } };
}
