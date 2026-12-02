// The figure: one scene per topic, spread along +x, the camera flying between them page by page. Cross-sections of
// the ground (a coal seam, an oil trap, a fracked well, a geothermal field) and the machines that turn a resource
// into electricity (a boiler and turbine, a reactor core, a dam, a solar cell, a fuel cell, a wind turbine).
// Colour code: red is what the page is about (the resource being used up, oil and gas moving, the fuel's heat,
// U-235, sunlight, steam, protons, heat lost); blue a second thing (water, electrons, the wind, regrowth, the
// developed countries' bars). Every moving thing runs on its scene's loop (model.js RUN) or a whole fraction of it.
import * as THREE from 'three';
import { part, box, cyl, xAxis, lines, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, putAt } from '../kit.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { stock: 0, use: 28, coal: 56, trap: 84, frack: 114, nuke: 146, bio: 176, solar: 204, hydro: 234, geo: 262, cell: 290, wind: 316, save: 346 };

const TAU = 2 * Math.PI, { smooth, frac } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// a fade at both ends of a run u ∈ [0, 1]
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
// a mesh placed every frame (never by the explode springs)
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
const ball = new THREE.SphereGeometry(1, 16, 12);
// a path drawn as a faint tube with n beads riding it: set(j → [u, scale] | null)
function beads(g, pts, n, { pal = 'blue', r = 0.09, name = "흐름", closed = false, tube = 'dark', tr = 0.03 } = {}) {
  const cv = new THREE.CatmullRomCurve3(pts.map(p => V(...p)), closed, 'centripetal');
  if (tube) part(g, new THREE.TubeGeometry(cv, 96, tr, 8, closed), { pal: tube, tone: 'lo', name });
  const ms = Array.from({ length: n }, () => mover(g, ball, { pal, tone: 'hi', name }));
  return { cv, ms, set: fn => ms.forEach((m, j) => { const v = fn(j); m.visible = !!v && v[1] > 0.01; if (!m.visible) return; m.position.copy(cv.getPointAt(Math.min(Math.max(v[0], 0), 1))); m.scale.setScalar(r * v[1]); }) };
}
// a steam turbine (rotor on a shaft, in a see-through casing) and its generator, axis along x; spin(angle)
function turbine(g, at, name = "터빈") {
  const rot = new THREE.Group(); rot.position.set(...at); g.add(rot);
  part(rot, xAxis(cyl(0.08, 1.3, 12)), { pal: 'dark', name: "축" });
  for (let k = 0; k < 6; k++) for (const dx of [-0.35, 0, 0.35]) { const a = k * TAU / 6; part(rot, box(0.07, 0.7 - Math.abs(dx) * 0.4, 0.18), { pal: 'paper', name: `날개 ${name}개`, pos: [dx, 0.4 * Math.cos(a), 0.4 * Math.sin(a)], rot: [a, 0, 0] }); }
  part(g, xAxis(cyl(0.62, 1.3, 32)), { pal: 'paper', tone: 'faint', name: `${name} 케이싱`, pos: at, mat: shadeMat('paper', { opacity: 0.25 }) });
  part(g, xAxis(cyl(0.5, 0.9, 32)), { pal: 'base', name: "발전기", pos: [at[0] + 1.2, at[1], at[2]] });
  part(g, xAxis(cyl(0.08, 0.5, 12)), { pal: 'dark', name: "축", pos: [at[0] + 0.75, at[1], at[2]] });
  return a => { rot.rotation.x = a; };
}
// a horizontal band of rock between bottom(x) and top(x) for x in [a, b], depth d: a cross-section layer
function band(lo, hi, a, b, d, n = 48) {
  const sh = new THREE.Shape();
  for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; i ? sh.lineTo(x, hi(x)) : sh.moveTo(x, hi(x)); }
  for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; sh.lineTo(x, lo(x)); }
  return new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -d / 2);
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  // each scene's update sees its own clock (its still, under reduced motion)
  const on = (key, f) => ups.push(s => f({ c: M.clk(s, key) }));

  // ---------- 6.1 a coal seam mined out, a woodlot cut as fast as it regrows, sunlight ----------
  {
    const x0 = ST.stock, S = M.STOCK;
    const gr = asm('ground1', root, { title: "배경", sub: "석탄층 위의 암석" });
    part(gr, box(15, 0.3, 3.2, 0.04), { pal: 'base', tone: 'lo', pos: [x0, -0.15, 0], name: "땅" });
    part(gr, box(4.6, 3.4, 3.2, 0.04), { pal: 'paper', tone: 'faint', pos: [x0 - 4.6, -2, 0], name: "암석", mat: shadeMat('paper', { opacity: 0.35 }) });
    part(gr, cyl(0.3, 3.6, 20), { pal: 'dark', tone: 'lo', pos: [x0 - 2.6, -1.6, 0], name: "수직 갱도", mat: shadeMat('dark', { opacity: 0.35 }) });
    const cg = asm('seam', root, { title: "석탄층", sub: "재생 불가능: 수백만 년에 걸쳐 만들어진 고정된 양" });
    const blk = (k) => V(x0 - 6.1 + (k % 4) * 0.82, -3.3 + Math.floor(k / 4) * 0.7, 0);
    const cube = box(0.7, 0.6, 1.4, 0.05);
    const blocks = Array.from({ length: S.blocks }, (_, k) => mover(cg, cube, { pal: 'ink', tone: 'mid', name: "석탄" }));
    const mg = asm('mined', root, { title: "채굴되는 석탄", sub: "수십 년이면 쓰고 영영 사라집니다" });
    const lift = mover(mg, cube, { pal: 'red', tone: 'hi', name: "채굴한 석탄" });
    const fg = asm('forest', root, { title: "조림지", sub: "다시 자라는 속도보다 빠르게 베지 않으면 재생 가능" });
    const trees = Array.from({ length: S.trees }, (_, i) => {
      const t = new THREE.Group(); t.position.set(x0 - 1.7 + i * 0.7, 0, (i % 2 ? 0.5 : -0.5)); fg.add(t);
      part(t, cyl(0.07, 0.9, 10).translate(0, 0.45, 0), { pal: 'dark', name: "줄기" });
      part(t, new THREE.ConeGeometry(0.38, 1.1, 18).translate(0, 1.35, 0), { pal: i % 2 ? 'blue' : 'paper', tone: 'mid', name: "수관" });
      return t;
    });
    const sg = asm('sun1', root, { title: "햇빛", sub: "고갈되지 않음: 써도 내일 쓸 몫이 줄지 않습니다" });
    part(sg, new THREE.SphereGeometry(0.7, 32, 20), { pal: 'paper', tone: 'hi', pos: [x0 + 5.6, 4.2, 0], name: "태양" });
    part(sg, box(2.2, 0.08, 1.4, 0.02), { pal: 'blue', tone: 'mid', pos: [x0 + 4.4, 0.55, 0], rot: [0, 0, 0.35], name: "태양 전지판" });
    part(sg, cyl(0.05, 0.6, 8), { pal: 'dark', pos: [x0 + 4.4, 0.25, 0], name: "받침대" });
    const rays = [0, 1, 2].map(() => arrow(sg, 'red', { r: 0.03, head: 0.2, headR: 0.08, name: "햇빛" }));
    labels.push(mark("석탄층", () => V(x0 - 4.9, -4.2, 1.6)), mark('woodlot', () => V(x0, 2.6, 0)), mark('sunlight', () => V(x0 + 5.6, 5.2, 0)),
      mark('nonrenewable', () => V(x0 - 4.6, 1.2, 0), 'board'), mark('renewable', () => V(x0 + 1.9, 3.6, 0), 'board'));
    on('stock', s => {
      const u = M.U(s.c, 'stock'), m = S.mined * smooth(0.05, 0.85, u), j = Math.min(Math.floor(m + 1e-9), S.mined), f = m - j, back = smooth(0.9, 1, u);
      blocks.forEach((b, k) => { const gone = k >= S.blocks - j, next = k === S.blocks - j - 1 && j < S.mined; b.position.copy(blk(k)); b.visible = !gone || back > 0.01; b.scale.setScalar(gone ? back : 1); if (next && f > 0.02) b.visible = false; });
      const k = S.blocks - j - 1; lift.visible = j < S.mined && f > 0.02;
      if (lift.visible) { const p = blk(k), sh = V(x0 - 2.6, p.y, 0), top = V(x0 - 2.6, 1.0, 0); const a = smooth(0, 0.3, f), b = smooth(0.3, 0.9, f); lift.position.copy(p).lerp(sh, a).lerp(top, b); lift.scale.setScalar(1 - smooth(0.85, 1, f)); }
      trees.forEach((t, i) => { const v = M.treePhase(i, s.c); t.rotation.z = -M.treeFall(v) * Math.PI / 2; t.scale.setScalar(Math.max(M.treeSize(v), 0.001)); });
      rays.forEach((r, i) => { const w = frac(u * 4 + i / 3); setArrow(r, V(x0 + 5.3 - i * 0.25, 3.6 - i * 0.1, 0.3 - i * 0.3), V(-0.9 + i * 0.05, -2.4, 0).multiplyScalar(0.4 + 0.6 * ends(w, 0.3))); });
    });
  }

  // ---------- 6.2 energy use per person, 2000 and 2025; the world's mix in 2023 ----------
  {
    const x0 = ST.use;
    const B = graphBoard(root, { at: [x0 - 6.4, -3.6, 0], x: [0, 8], y: [0, 350], unit: [0.95, 0.019], grid: [0, 50], ticks: [10, 50], axes: true });
    const dg = asm('developed', root, { title: "선진국", sub: "미국, 독일: 1인당 사용량이 많고 줄어드는 중" });
    const ng = asm('developing', root, { title: "개발도상국", sub: "중국, 인도: 1인당 사용량이 적고 빠르게 늘어나는 중" });
    const bd = new THREE.BoxGeometry(1, 1, 1), bars = M.PERCAP.map(p => mover(p.dev ? dg : ng, bd, { pal: p.dev ? 'blue' : 'red', tone: 'mid', name: p.name }));
    const wg = asm('worldavg', root, { title: "세계 평균", sub: `1인당 ${M.WORLD_GJ} GJ (2023)` });
    const wl = []; for (let x = 0; x < 8; x += 0.4) wl.push(...B.P(x, M.WORLD_GJ, 0.02).toArray(), ...B.P(x + 0.2, M.WORLD_GJ, 0.02).toArray());
    lines(wg, wl, COLOR.axis);
    part(wg, xAxis(cyl(0.015, 8 * 0.95, 6)), { pal: 'dark', tone: 'faint', pos: B.P(4, M.WORLD_GJ, 0.02).toArray(), name: "세계 평균" });
    const mx = asm('mix', root, { title: "세계의 에너지, 2023", sub: `${M.MIX_TOTAL} EJ: 화석 연료 약 ${Math.round(100 * M.FOSSIL_SHARE)}%` });
    let y = -3.6; const H = 7.2 / M.MIX_TOTAL, cy = [];
    M.MIX.forEach((m, i) => {
      const h = m.ej * H; cy.push(y + h / 2);
      part(mx, box(1.3, h - 0.04, 1.3, 0.03), { pal: m.fossil ? ['ink', 'dark', 'base'][i] : 'paper', tone: m.fossil ? 'mid' : 'lo', pos: [x0 + 3.4, y + h / 2, 0], name: m.name });
      y += h;
    });
    // labels to the right of the column, pushed apart where slabs are thin, each with a leader to its slab
    const ly = []; cy.forEach((c, i) => ly.push(i ? Math.max(c, ly[i - 1] + 0.5) : c));
    const short = { renew: "기타 재생에너지", hydro: "수력" }, lead = [];
    M.MIX.forEach((m, i) => {
      const txt = `${short[m.key] || m.name} ${Math.round(100 * m.ej / M.MIX_TOTAL)}%`;
      lead.push(x0 + 4.1, cy[i], 0.66, x0 + 4.65, ly[i], 0.66);
      labels.push(mark(txt, () => V(x0 + 4.8 + 0.13 * txt.length, ly[i], 0.66), 'tick'));   // a tick label hangs left of its point
    });
    lines(mx, lead, COLOR.axis);
    labels.push(...B.tickLabels({ xName: '', yName: '', xTicks: false }), mark("1인당 GJ", () => B.P(0, 350).add(V(1.1, 0.75, 0)), 'axis'),
      ...M.PERCAP.map((p, i) => mark(p.name, () => B.P(1 + 2 * i, 0).add(V(0, -0.35, 0.3)), 'tick')),
      ...M.PERCAP.map((p, i) => live(() => B.P(1 + 2 * i, M.GJ(M.perCap(p, M.yearW(cur.c)))).add(V(0, 0.3, 0.3)), () => `${Math.round(M.GJ(M.perCap(p, M.yearW(cur.c))))}`, 'tick')),
      mark("세계 평균", () => B.P(7.6, M.WORLD_GJ).add(V(0, 0.3, 0.2)), 'tick'),
      live(() => B.P(4, 350).add(V(0, 1.2, 0)), () => { const w = M.yearW(cur.c); return w < 0.01 ? `${M.YEARS[0]}` : w > 0.99 ? `${M.YEARS[1]}` : `${M.YEARS[0]} → ${M.YEARS[1]}`; }, 'board'),
      mark("세계, 2023", () => V(x0 + 3.4, 4.0, 0), 'board'));
    const cur = { c: 0 };
    on('use', s => {
      cur.c = s.c; const w = M.yearW(s.c);
      bars.forEach((b, i) => { const v = M.GJ(M.perCap(M.PERCAP[i], w)); b.scale.set(1.2 * B.ux, v * B.uy, 0.6); b.position.copy(B.P(1 + 2 * i, v / 2, 0.3)); });
    });
  }

  // ---------- 6.3 from plant matter to anthracite: buried deeper, pressed thinner, richer in carbon ----------
  {
    const x0 = ST.coal, R = M.RANKS, TH = [1.1, 0.95, 0.8, 0.68, 0.58, 0.5], PAL = ['paper', 'base', 'dark', 'dark', 'ink', 'ink'];
    const ys = []; let y = 3.6;
    R.forEach((r, i) => {
      const g = asm(r.key, root, { title: r.name, sub: r.c ? `탄소 ${r.c[0]}~${r.c[1]}%` : r.note });
      ys.push(y - TH[i] / 2);
      part(g, box(3.4, TH[i] - 0.05, 2.2, 0.03), { pal: PAL[i], tone: 'mid', pos: [x0 - 2.2, y - TH[i] / 2, 0], name: r.name });
      labels.push(mark(r.name, () => V(x0 - 5.0, ys[i], 0.8), 'tick'));
      y -= TH[i];
    });
    const hg = asm('burial', root, { title: "열과 압력", sub: "더 깊이 묻힐수록 더 뜨겁고 위의 무게가 더 큽니다" });
    const heat = R.map(() => arrow(hg, 'red', { r: 0.035, head: 0.18, headR: 0.08, name: "아래에서 오는 열" }));
    const pres = R.map(() => arrow(hg, 'dark', { r: 0.03, head: 0.16, headR: 0.07, name: "위쪽 암석의 압력" }));
    const ring = mover(hg, new THREE.TorusGeometry(1, 0.035, 8, 48).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "이 층" });
    // carbon content on graph paper: each coal's range as a floating bar
    const B = graphBoard(root, { at: [x0 + 1.2, -2.6, 0], x: [0, 6], y: [0, 100], unit: [0.75, 0.055], grid: [0, 25], ticks: [10, 25] });
    const cb = asm('carbon', root, { title: "탄소 함량", sub: "채굴 상태에서의 질량 백분율(EIA)" });
    R.forEach((r, i) => { if (!r.c) return; const [a, b] = r.c; part(cb, box(0.5, (b - a) * B.uy, 0.15, 0.02), { pal: 'red', tone: 'mid', pos: B.P(i + 0.5, (a + b) / 2, 0.08).toArray(), name: `${r.name}: 탄소 ${a}~${b}%` }); });
    labels.push(...B.tickLabels({ xName: '', yName: "탄소 %", xTicks: false }), ...R.filter(r => r.c).map(r => mark({ lignite: 'lig.', sub: "아", bit: 'bit.', anth: 'anth.' }[r.key], () => B.P(R.indexOf(r) + 0.5, 0).add(V(0, -0.3, 0.2)), 'tick')));
    on('coal', s => {
      const u = M.U(s.c, 'coal'), k = Math.min(Math.floor(u * R.length), R.length - 1), f = u * R.length - k;
      const yy = k < R.length - 1 ? ys[k] + (ys[k + 1] - ys[k]) * smooth(0.75, 1, f) : ys[k];
      ring.position.set(x0 - 2.2, yy, 0); ring.scale.set(2.3, 1, 1.6).multiplyScalar(ends(u, 0.04) || 0.001);
      R.forEach((_, i) => { const d = 0.35 + i * 0.22, p = 0.5 + 0.5 * Math.sin(TAU * (u * 2 + i / 6)); setArrow(heat[i], V(x0 + 0.1, ys[i] - 0.3, 0), V(0, d * (0.6 + 0.4 * p), 0)); setArrow(pres[i], V(x0 - 4.5, ys[i] + 0.35 + d * 0.6, 0), V(0, -d * 0.6, 0)); });
    });
  }

  // ---------- 6.4 an anticline trap: oil and gas rise from the source rock and collect under the cap rock ----------
  {
    const x0 = ST.trap, A = 1.6, fold = x => A * Math.exp(-((x / 3) ** 2)), a = -6, b = 6, D = 2.6;
    const L = [['basement', "기반암", -4.4, -3.2, 'base', 'lo'], ['source', "근원암: 유기물이 풍부한 셰일", -3.2, -2.3, 'dark', 'mid'], ['reservoir', "저류암: 다공질 사암", -2.3, -1.0, 'paper', 'mid'], ['cap', "덮개암: 셰일 또는 소금", -1.0, -0.4, 'ink', 'mid']];
    const G = new THREE.Group(); G.position.x = x0; root.add(G);
    for (const [key, title, lo, hi, pal, tone] of L) part(asm(key, G, { title, sub: { basement: "여기서는 석유가 만들어지지 않습니다", source: "묻힌 플랑크톤이 열을 받아 석유와 가스가 됩니다", reservoir: "공극에 석유, 가스, 물이 들어 있습니다", cap: "불투수성: 봉인층" }[key] }), band(x => lo + fold(x), x => hi + fold(x), a, b, D), { pal, tone, name: title });
    part(asm('over', G, { title: "위쪽 암석", sub: "습곡 위의 더 젊은 지층" }), band(x => -0.4 + fold(x), () => 2.4, a, b, D), { pal: 'paper', tone: 'faint', name: "위쪽 암석", mat: shadeMat('paper', { opacity: 0.4 }) });
    const OW = -0.3, GO = 0.2, top = x => -1.0 + fold(x), xa = 3 * Math.sqrt(-Math.log((OW + 1) / A)), xg = 3 * Math.sqrt(-Math.log((GO + 1) / A));
    const pool = asm('pool', G, { title: "트랩", sub: "습곡의 꼭대기에 갇힌 석유와 가스" });
    part(pool, band(x => Math.max(OW, -2.3 + fold(x)), x => Math.min(top(x), GO), -xa, xa, D + 0.02), { pal: 'red', tone: 'hi', name: "석유", mat: shadeMat('red', { opacity: 0.6 }) });
    part(pool, band(() => GO, top, -xg, xg, D + 0.02), { pal: 'blue', tone: 'hi', name: "천연가스", mat: shadeMat('blue', { opacity: 0.5 }) });
    const wg = asm('well1', G, { title: "유정", sub: "꼭대기까지 뚫었습니다" });
    part(wg, cyl(0.07, 2.4 - 0.2, 10), { pal: 'dark', pos: [0, 1.3, 0], name: "우물" }); part(wg, box(0.5, 0.5, 0.5), { pal: 'dark', pos: [0, 2.65, 0], name: "유정 입구" });
    const mg = asm('migrate', G, { title: "이동", sub: "석유와 가스는 물보다 가벼워 위로 올라갑니다" });
    const drops = Array.from({ length: M.TRAP.drops }, (_, i) => { const xs = (i % 2 ? 1 : -1) * (1.6 + (i * 0.37 % 1) * 3.6); return { xs, m: mover(mg, ball, { pal: 'red', tone: 'hi', name: "석유 방울" }) }; });
    labels.push(...L.map(([k, , lo, hi]) => mark(k === 'source' ? "근원암(셰일)" : k === 'reservoir' ? "저류암" : k === 'cap' ? "덮개암" : 'basement', () => V(x0 + 6.6 + 0.13 * (k === 'source' ? 19 : k === 'reservoir' ? 14 : k === 'cap' ? 8 : 8), (lo + hi) / 2 + fold(6), 1.3), 'tick')),
      mark("천연가스", () => V(x0 + 0.9, 0.45, 1.4)), mark('oil', () => V(x0 + 1.8, -0.05, 1.4)), mark('water', () => V(x0 + 3.2, -1.4, 1.4), 'tick'));
    const p = V();
    on('trap', s => drops.forEach((d, i) => {
      const u = M.dropU(i, s.c), xs = d.xs, sg = Math.sign(xs), up = smooth(0, 0.35, u), along = smooth(0.35, 0.9, u);
      const x = xs + (sg * 0.6 * (i % 3) / 2 - xs) * along * 0.92, yb = -2.7 + fold(xs), yr = -1.15 + fold(xs);
      p.set(x, yb + (yr - yb) * up, 0.6 - (i % 5) * 0.3);   // in G, which sits at x0 if (along > 0) p.y = Math.min(-1.15 + fold(x), GO + 0.25) - (i % 3) * 0.1;
      d.m.position.copy(p); d.m.scale.setScalar(0.08 * ends(u, 0.1));
    }));
  }

  // ---------- 6.5 hydraulic fracturing, and the gas burned in a steam power plant ----------
  {
    const x0 = ST.frack, W = 12.4, cx = x0 - 0.8, D = 2.4;
    const lay = (key, title, sub, y0, y1, pal, op) => part(asm(key, root, { title, sub }), box(W, y1 - y0, D, 0.02), { pal, tone: 'lo', pos: [cx, (y0 + y1) / 2, 0], name: title, mat: shadeMat(pal, { opacity: op }) });
    lay('soil5', "토양과 풍화된 암석", "지표층", 2.3, 3.0, 'paper', 0.5);
    lay('aquifer', "대수층", "우물이 식수로 끌어 쓰는 지하수", 1.2, 2.3, 'blue', 0.35);
    lay('rock5', "암석", "실제로는 수천 미터입니다", -2.3, 1.2, 'paper', 0.3);
    lay('shale', "셰일", "서로 이어지지 않은 작은 공극에 갇힌 가스", -3.6, -2.3, 'dark', 0.6);
    const wpts = [[-5, 3.4, 0], [-5, -1.6, 0], [-4.6, -2.7, 0], [-3.6, -3.0, 0], [3.4, -3.0, 0]].map(([x, y, z]) => [x0 + x, y, z]);
    const wg = asm('frackwell', root, { title: "우물", sub: "아래로 뚫은 뒤 셰일을 따라 옆으로" });
    const fluid = beads(wg, wpts, 14, { pal: 'blue', r: 0.1, name: "파쇄액", tube: 'ink', tr: 0.09 });
    part(wg, box(0.6, 0.6, 0.6), { pal: 'dark', pos: [x0 - 5, 3.4, 0], name: "유정 입구" });
    const fg = asm('fractures', root, { title: "균열", sub: "높은 압력의 유체로 갈라지고 모래로 받쳐 놓았습니다" });
    const cracks = [-2.6, -1.3, 0, 1.3, 2.6].map(x => mover(fg, box(0.05, 1, 1.6, 0.01), { pal: 'red', tone: 'hi', name: "균열" }));
    cracks.forEach((m, i) => m.position.set(x0 + [-2.6, -1.3, 0, 1.3, 2.6][i], -3.0, 0));
    const gg = asm('gasflow', root, { title: "천연가스", sub: "메테인이 균열을 통해 유정으로 빠져나옵니다" });
    const gas = beads(gg, [...wpts].reverse().concat([[x0 - 5, 3.8, 0], [x0 + 1.9, 3.8, 0], [x0 + 2.2, 3.4, 0]]), 16, { pal: 'red', r: 0.09, name: "천연가스", tube: false });
    part(gg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(x0 - 5, 3.7, 0), V(x0 - 4.8, 3.8, 0), V(x0 + 1.9, 3.8, 0), V(x0 + 2.2, 3.4, 0)]), 24, 0.06, 8), { pal: 'dark', tone: 'lo', name: "가스 파이프라인" });
    const rk = asm('risks', root, { title: "위험", sub: "지하수 오염; 대기로 방출되는 VOC" });
    const leak = Array.from({ length: 6 }, () => mover(rk, ball, { pal: 'red', tone: 'hi', name: "새는 가스와 유체" }));
    part(rk, box(1.3, 0.12, 1.2, 0.02), { pal: 'ink', tone: 'mid', pos: [x0 - 3.2, 3.06, 0], name: "역류수 저장 구덩이" });
    const voc = Array.from({ length: 6 }, () => mover(rk, ball, { pal: 'dark', tone: 'mid', name: "휘발성 유기 화합물" }));
    // the plant: gas burns under a boiler; steam spins a turbine and generator, is condensed and pumped back
    const pg = asm('plant5', root, { title: "증기 발전소", sub: `열 → 증기 → 터빈 → 전기, 효율 약 ${Math.round(100 * M.PLANT_EFF)}%` });
    part(pg, box(1.2, 1.5, 1.2, 0.04), { pal: 'base', pos: [x0 + 2.4, 4.2, 0], name: "보일러" });
    part(pg, cyl(0.18, 2.2, 16), { pal: 'dark', pos: [x0 + 1.95, 5.4, -0.3], name: "굴뚝" });
    const spin = turbine(pg, [x0 + 4.1, 4.6, 0], "터빈");
    const steam = beads(pg, [[x0 + 2.6, 4.95, 0], [x0 + 3.0, 5.4, 0], [x0 + 3.5, 4.6, 0], [x0 + 4.6, 4.6, 0], [x0 + 4.4, 3.6, 0], [x0 + 3.1, 3.5, 0], [x0 + 2.6, 3.9, 0]], 10, { pal: 'blue', r: 0.08, name: "증기와 물", closed: true });
    const flames = Array.from({ length: 5 }, () => mover(pg, new THREE.ConeGeometry(0.1, 0.3, 10), { pal: 'red', tone: 'hi', name: "타는 가스" }));
    const smoke = Array.from({ length: 4 }, () => mover(pg, ball, { pal: 'dark', tone: 'lo', name: "CO₂와 수증기" }));
    labels.push(mark('aquifer', () => V(x0 - 6.6, 1.75, 1.3), 'tick'), mark('shale', () => V(x0 - 6.6, -2.95, 1.3), 'tick'), mark('fractures', () => V(x0 + 1.3, -1.9, 1.0)),
      mark("역류수 저장 구덩이: VOC", () => V(x0 - 3.2, 4.4, 0.4), 'tick'), mark('turbine', () => V(x0 + 4.1, 5.5, 0), 'tick'), mark('generator', () => V(x0 + 5.4, 5.3, 0), 'tick'), mark('boiler', () => V(x0 + 2.4, 3.2, 0.7), 'tick'));
    on('frack', s => {
      const u = M.U(s.c, 'frack'), ph = M.frackPhase(s.c);
      fluid.set(j => { const v = frac(u * 3 + j / 14); return ph.pump > 0.02 ? [v, ph.pump * ends(v, 0.05)] : null; });
      cracks.forEach((m, i) => { const h = ph.crack * (0.7 + 0.3 * ((i * 3) % 2)); m.scale.set(1, Math.max(h * 1.6, 0.001), 1); m.visible = h > 0.01; });
      gas.set(j => { const v = frac(u * 2 + j / 16); return ph.gas > 0.02 ? [v, ph.gas * ends(v, 0.04)] : null; });
      leak.forEach((m, j) => { const v = frac(u * 2 + j / 6); m.visible = ph.gas > 0.05; m.position.set(x0 - 5 + 0.2 + v * 1.6, 1.5 + 0.12 * j, 0.5 - 0.2 * j); m.scale.setScalar(0.07 * ph.gas * ends(v, 0.2)); });
      voc.forEach((m, j) => { const v = frac(u * 3 + j / 6); m.visible = ph.gas > 0.05; m.position.set(x0 - 3.6 + 0.15 * j, 3.2 + v * 1.0, 0.3 - 0.1 * j); m.scale.setScalar(0.07 * ph.gas * ends(v, 0.2)); });
      flames.forEach((m, j) => { const v = frac(u * 6 + j / 5); m.position.set(x0 + 2.0 + j * 0.2, 3.3 + 0.1 * v, 0); m.scale.set(1, (0.5 + v) * (0.2 + ph.gas), 1); });
      smoke.forEach((m, j) => { const v = frac(u * 3 + j / 4); m.position.set(x0 + 1.95, 6.5 + v * 1.0, -0.3); m.scale.setScalar(0.12 * ends(v, 0.2) * (0.3 + ph.gas)); });
      steam.set(j => [frac(u * 4 + j / 10), 1]); spin(TAU * 8 * u);
    });
  }

  // ---------- 6.6 a reactor core, the chain reaction, and the decay of cesium-137 ----------
  {
    const x0 = ST.nuke, cx = x0 - 4.2;
    const vg = asm('vessel', root, { title: "원자로 용기", sub: "물이 열을 실어 가고 중성자를 감속시킵니다" });
    part(vg, cyl(1.7, 4.6, 40), { pal: 'paper', tone: 'faint', pos: [cx, 0, 0], name: "원자로 용기", mat: shadeMat('paper', { opacity: 0.2 }) });
    part(vg, xAxis(cyl(0.18, 2.0, 14)), { pal: 'dark', tone: 'lo', pos: [cx + 2.6, 1.6, 0], name: "뜨거운 물이 나감, 증기를 만들러" });
    part(vg, xAxis(cyl(0.18, 2.0, 14)), { pal: 'dark', tone: 'lo', pos: [cx + 2.6, -1.6, 0], name: "차가운 물이 들어옴" });
    const fr = asm('fuel', root, { title: "연료봉", sub: "U-235를 농축한 산화 우라늄 펠릿" });
    for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) part(fr, cyl(0.13, 3.2, 14), { pal: 'red', tone: 'mid', pos: [cx + (i - 1) * 0.8, -0.3, (k - 1) * 0.8], name: "연료봉" });
    const cr = asm('control', root, { title: "제어봉", sub: "중성자를 흡수합니다: 반응을 늦추려면 내립니다" });
    const rods = [[-0.4, -0.4], [0.4, 0.4], [-0.4, 0.4], [0.4, -0.4]].map(([x, z]) => mover(cr, cyl(0.09, 3.2, 12), { pal: 'ink', tone: 'hi', name: "제어봉" }));
    const cool = beads(vg, [[cx - 1.25, -2.0, 0.9], [cx - 1.25, 2.0, 0.9]], 8, { pal: 'blue', r: 0.08, name: "냉각수", tube: false });
    // the chain reaction, magnified
    const fy = 2.8, fx = x0 - 0.6;
    const fg = asm('fission', root, { title: "핵분열", sub: `중성자가 U-235를 쪼갭니다: 파편 두 개, 중성자 ${M.FISSION.neutrons}개, 약 ${M.FISSION.mev} MeV` });
    const u1 = mover(fg, ball, { pal: 'red', tone: 'hi', name: "U-235 원자핵" }), u2 = mover(fg, ball, { pal: 'red', tone: 'mid', name: "다음 U-235 원자핵" });
    const frag = [0, 1].map(() => mover(fg, ball, { pal: 'dark', tone: 'mid', name: "핵분열 파편" }));
    const ng = asm('neutrons', root, { title: "중성자", sub: "핵분열마다 더 많은 중성자가 나옵니다: 연쇄 반응" });
    const nIn = mover(ng, ball, { pal: 'blue', tone: 'hi', name: "중성자" }), nOut = [0, 1, 2].map(() => mover(ng, ball, { pal: 'blue', tone: 'hi', name: "중성자" }));
    const absorb = mover(cr, box(0.16, 1.4, 0.16), { pal: 'ink', tone: 'mid', name: "제어봉(중성자를 흡수한다)" }); absorb.position.set(fx + 2.6, fy - 1.3, 0);
    // the decay of the waste
    const B = graphBoard(root, { at: [x0 - 0.4, -4.4, 0], x: [0, 150], y: [0, 100], unit: [0.042, 0.04], grid: [30, 25], ticks: [30, 25] });
    const dg = asm('decay', root, { title: "방사성 붕괴", sub: `세슘-137: ${M.HALF.cs137}년마다 절반이 사라진다` });
    curve(B, dg, t => 100 * M.remaining(t), 0, 150, { r: 0.018, pal: 'dark', tone: 'lo', name: "붕괴 곡선" });
    const lc = liveCurve(B, dg, { pal: 'red', r: 0.04, name: "남은 Cs-137" }), hd = mover(dg, new THREE.SphereGeometry(0.1, 16, 12), { pal: 'red', tone: 'hi', name: "현재" });
    for (let k = 1; k <= 4; k++) putAt(B, dot(dg, { r: 0.06, pal: 'ink', name: `${k} ${k === 1 ? 'half-life' : 'half-lives'}` }), k * M.HALF.cs137, 100 / 2 ** k, 0.05);
    labels.push(...B.tickLabels({ xName: 'years', yName: '' }), mark("남은 비율 (%)", () => B.P(0, 100).add(V(0.7, 0.55, 0)), 'axis'), mark("원자로 노심", () => V(cx, -2.8, 1.8)), mark("제어봉", () => V(cx - 2.2, 1.8, 0), 'tick'), mark('U-235', () => V(fx + 3.9, fy - 0.7, 0.3), 'tick'), mark("연쇄 반응", () => V(fx + 1.4, fy + 1.5, 0), 'board'), mark("터빈으로", () => V(cx + 3.8 + 0.13 * 14, 1.6, 0), 'tick'));
    on('nuke', s => {
      const u = M.U(s.c, 'nuke'), ins = 1.1 + 1.0 * Math.cos(TAU * u);
      rods.forEach((m, i) => { const [x, z] = [[-0.4, -0.4], [0.4, 0.4], [-0.4, 0.4], [0.4, -0.4]][i]; m.position.set(cx + x, -0.3 + ins, z); });
      cool.set(j => [frac(u * 3 + j / 8), 1]);
      const t = M.decayT(s.c); lc.set(x => 100 * M.remaining(x), 0, Math.max(t, 0.5)); putAt(B, hd, t, 100 * M.remaining(t), 0.08);
      // fission, staged within each half loop
      const f = M.fissionU(s.c), a = smooth(0, 0.3, f), split = smooth(0.35, 0.8, f), U = V(fx + 1.4, fy, 0), fade = ends(f, 0.06);
      nIn.position.set(fx - 0.6 + 2.0 * a - 0.15 * (1 - a), fy, 0); nIn.scale.setScalar(0.09 * (f < 0.32 ? fade : 0)); nIn.visible = f < 0.32;
      u1.position.copy(U); u1.scale.set(0.38 * (1 + 0.25 * smooth(0.28, 0.35, f) * (1 - split)), 0.38, 0.38); u1.visible = split < 0.02; u1.scale.multiplyScalar(fade);
      frag.forEach((m, k) => { m.visible = split > 0.02; m.position.copy(U).add(V(k ? 0.9 : -0.6, k ? -0.8 : 0.9, 0).multiplyScalar(split)); m.scale.setScalar(0.27 * fade); });
      const dirs = [V(1.2, 0, 0), V(0.9, -0.95, 0), V(-0.4, -1.1, 0.3)];
      nOut.forEach((m, k) => { m.visible = split > 0.02; const to = k === 0 ? V(fx + 2.95, fy, 0) : k === 1 ? V(fx + 2.5, fy - 1.0, 0) : U.clone().add(dirs[2]); m.position.copy(U).lerp(to, split); m.scale.setScalar(0.09 * fade * (k === 1 ? 1 - smooth(0.9, 1, f) : 1)); });
      u2.position.set(fx + 3.4, fy, 0); u2.scale.setScalar(0.38 * (1 - 0.15 * smooth(0.85, 1, f)));
    });
  }

  // ---------- 6.7 corn ethanol: carbon round a loop, fossil energy fed in ----------
  {
    const x0 = ST.bio;
    const gg = asm('farm', root, { title: "옥수수밭", sub: "옥수수는 자라면서 CO₂를 흡수한다" });
    part(gg, box(13, 0.3, 3, 0.04), { pal: 'base', tone: 'lo', pos: [x0, -0.15, 0], name: "땅" });
    for (let i = 0; i < 6; i++) { const x = x0 - 3.6 + (i % 3) * 0.7, z = i < 3 ? -0.5 : 0.5; part(gg, cyl(0.05, 2.0, 8), { pal: 'dark', pos: [x, 1.0, z], name: "옥수수 줄기" }); part(gg, cyl(0.12, 0.5, 12), { pal: 'paper', pos: [x + 0.12, 1.3, z], rot: [0, 0, -0.4], name: "옥수수 이삭" }); }
    const tg = asm('ethanol', root, { title: "에탄올 공장", sub: "옥수수 당을 발효시켜 에탄올로 만든 뒤 증류한다" });
    part(tg, cyl(0.6, 1.6, 28), { pal: 'paper', pos: [x0 + 0.6, 0.8, 0], name: "발효 탱크" }); part(tg, cyl(0.22, 2.6, 16), { pal: 'base', pos: [x0 - 0.2, 1.3, -0.5], name: "증류탑" });
    const car = asm('car', root, { title: "에탄올을 태우는 자동차", sub: "옥수수가 흡수한 CO₂를 방출한다" });
    part(car, box(1.8, 0.55, 0.9, 0.12), { pal: 'paper', pos: [x0 + 3.4, 0.55, 0], name: "자동차 차체" }); part(car, box(1.0, 0.45, 0.85, 0.1), { pal: 'paper', pos: [x0 + 3.3, 1.0, 0], name: "객실" });
    for (const dx of [-0.6, 0.6]) for (const dz of [-0.45, 0.45]) part(car, zAxisCyl(0.2), { pal: 'ink', pos: [x0 + 3.4 + dx, 0.22, dz], name: "바퀴" });
    const ag = asm('air7', root, { title: "대기", sub: "자동차에서 나온 CO₂는 다음 작물이 흡수하는 CO₂이다" });
    part(ag, box(10, 0.18, 2.4, 0.04), { pal: 'board', tone: 'lo', pos: [x0 + 0.2, 4.6, 0], name: "대기 중 CO₂" });
    const cg = asm('cloop', root, { title: "탄소 고리", sub: "에탄올을 태워도 공기에 새로운 탄소가 더해지지 않는다" });
    const loop = beads(cg, [[-3.2, 4.4, 0.9], [-3.4, 2.2, 0.9], [-1.9, 1.2, 0.9], [0.1, 1.9, 0.9], [1.8, 0.9, 0.9], [3.0, 0.5, 0.9], [4.6, 0.6, 0.9], [4.9, 2.6, 0.9], [3.6, 4.4, 0.9], [0.2, 4.7, 0.9]].map(([x, y, z]) => [x0 + x, y, z]), M.BIO.tokens, { pal: 'ink', r: 0.12, name: "탄소", closed: true });
    const fg = asm('fossil7', root, { title: "투입되는 화석 에너지", sub: "트랙터용 경유, 비료와 증류를 위한 가스" });
    part(fg, box(0.9, 0.9, 0.9, 0.06), { pal: 'ink', pos: [x0 - 5.6, 0.45, 0], name: "화석 연료" });
    const fin = beads(fg, [[x0 - 5.6, 1.0, 0.4], [x0 - 4.2, 2.6, 0.4], [x0 - 2.0, 2.8, 0.4], [x0 - 0.2, 2.7, 0.4]], 5, { pal: 'red', r: 0.1, name: "화석 에너지", tube: 'dark' });
    // energy return: bars on graph paper
    const B = graphBoard(root, { at: [x0 + 6.0, 0, 0], x: [0, 2], y: [0, 1.5], unit: [0.9, 2.4], grid: [0, 0.5], ticks: [5, 0.5] });
    const eb = asm('eroi', root, { title: "에너지 수익", sub: `투입된 화석 에너지 1단위당 ${M.EROI}단위가 나온다(USDA, 2002)` });
    part(eb, box(0.6, 1 * B.uy, 0.2, 0.02), { pal: 'red', pos: B.P(0.5, 0.5, 0.1).toArray(), name: "투입되는 화석 에너지" });
    part(eb, box(0.6, M.EROI * B.uy, 0.2, 0.02), { pal: 'blue', pos: B.P(1.5, M.EROI / 2, 0.1).toArray(), name: "에탄올 속 에너지" });
    labels.push(...B.tickLabels({ xName: '', yName: '', xTicks: false }), mark('energy', () => B.P(0, 1.5).add(V(0.5, 0.5, 0)), 'axis'), mark('in', () => B.P(0.5, 0).add(V(0, -0.3, 0.2)), 'tick'), mark('out', () => B.P(1.5, 0).add(V(0, -0.3, 0.2)), 'tick'),
      mark("대기 중 CO₂", () => V(x0 + 0.2, 5.1, 0.9), 'board'), mark('photosynthesis', () => V(x0 - 4.5, 3.4, 1)), mark('combustion', () => V(x0 + 3.6, 3.3, 1)), mark("투입된 화석 에너지", () => V(x0 - 5.6, -0.6, 0.6)));
    on('bio', s => { const u = M.U(s.c, 'bio'); loop.set(j => [M.bioU(j, s.c), 1]); fin.set(j => { const v = frac(u * 2 + j / 5); return [v, ends(v, 0.1)]; }); });
  }
  function zAxisCyl(r) { return cyl(r, 0.12, 20).rotateX(Math.PI / 2); }

  // ---------- 6.8 a photovoltaic cell, and a passive solar house through the seasons ----------
  {
    const x0 = ST.solar, px = x0 - 4.2;
    const pv = asm('pvcell', root, { title: "광전지", sub: `두 층의 규소, 빛의 약 ${Math.round(100 * M.PV.eff)}%가 전기가 된다` });
    part(pv, box(3.2, 0.3, 2.2, 0.02), { pal: 'base', pos: [px, 0.45, 0], name: "n형 규소" });
    part(pv, box(3.2, 0.6, 2.2, 0.02), { pal: 'dark', pos: [px, 0, 0], name: "p형 규소" });
    part(pv, box(3.2, 0.08, 2.2, 0.02), { pal: 'ink', pos: [px, -0.34, 0], name: "후면 전극" });
    for (let k = 0; k < 5; k++) part(pv, box(0.06, 0.06, 2.2, 0.01), { pal: 'ink', pos: [px - 1.2 + k * 0.6, 0.63, 0], name: "전면 전극" });
    const lt = asm('photons', root, { title: "햇빛", sub: "광자가 접합부에서 전자를 떼어 낸다" });
    const ph = Array.from({ length: 8 }, () => mover(lt, ball, { pal: 'red', tone: 'hi', name: "광자" }));
    const eg = asm('current', root, { title: "전류", sub: "전자가 회로를 따라 전등을 거쳐 밀려간다" });
    const el = beads(eg, [[px + 1.4, 0.65, 1.15], [px + 1.6, 2.4, 1.15], [px + 0.2, 3.0, 1.15], [px - 1.6, 2.4, 1.15], [px - 1.7, -0.4, 1.15], [px, -0.4, 1.15], [px + 1.4, 0.2, 1.15]], 12, { pal: 'blue', r: 0.08, name: "전자", closed: true });
    part(eg, new THREE.SphereGeometry(0.3, 24, 16), { pal: 'glow', tone: 'hi', pos: [px + 0.2, 3.1, 1.15], name: "광원" });
    // the passive house: south window, overhang; the sun at noon from winter to summer
    const hx = x0 + 3.4, fy = -0.6, wy = 1.0, wall = hx - 1.6;
    const hg = asm('house8', root, { title: "수동형 태양열 주택", sub: "남향 유리창, 열용량이 큰 재료, 처마" });
    part(hg, box(3.4, 0.3, 2.6, 0.03), { pal: 'ink', tone: 'mid', pos: [hx, fy - 0.15, 0], name: "열용량 바닥(콘크리트 또는 돌)" });
    part(hg, box(0.15, 1.0, 2.6, 0.02), { pal: 'paper', pos: [wall, fy + 0.5, 0], name: "남쪽 벽" });
    part(hg, box(0.15, 0.6, 2.6, 0.02), { pal: 'paper', pos: [wall, wy + 0.7, 0], name: "남쪽 벽" });
    part(hg, box(0.04, 1.2, 2.4, 0.01), { pal: 'blue', tone: 'lo', pos: [wall, wy - 0.2 + 0.2, 0], name: "남쪽 창", mat: shadeMat('blue', { opacity: 0.3 }) });
    part(hg, box(0.15, 2.6, 2.6, 0.02), { pal: 'paper', pos: [hx + 1.6, fy + 1.3, 0], name: "북쪽 벽" });
    const og = asm('overhang', root, { title: "처마", sub: "높은 여름 태양은 막고 낮은 겨울 태양은 들인다" });
    part(og, box(3.4 + M.HOUSE.over, 0.15, 2.8, 0.02), { pal: 'base', pos: [hx - M.HOUSE.over / 2, wy + M.HOUSE.high, 0], name: "지붕과 처마" });
    const sg = asm('sun8', root, { title: "정오의 태양", sub: `${M.LAT}° N에서: 겨울에 ${M.NOON.winter.toFixed(1)}°, 여름에 ${M.NOON.summer.toFixed(1)}°` });
    const sun = mover(sg, new THREE.SphereGeometry(0.45, 28, 18), { pal: 'paper', tone: 'hi', name: "태양" });
    const ray = arrow(sg, 'red', { r: 0.035, head: 0.2, headR: 0.08, name: "햇빛" }), spot = mover(sg, new THREE.CylinderGeometry(0.25, 0.25, 0.04, 20), { pal: 'red', tone: 'hi', name: "햇빛이 드는 바닥" });
    labels.push(mark("광전지", () => V(px, -1.0, 1.2), 'tick'), mark('n-type', () => V(px - 2.1, 0.45, 1.1), 'tick'), mark('p-type', () => V(px - 2.1, 0, 1.1), 'tick'),
      mark("남쪽 창", () => V(wall - 0.3, wy - 0.9, 1.4), 'tick'), mark('overhang', () => V(hx - M.HOUSE.over - 0.2, wy + M.HOUSE.high + 0.35, 1.4), 'tick'),
      live(() => sun.position.clone().add(V(0, 0.75, 0)), () => { const e = M.sunElev(cur.c); return `${e.toFixed(0)}°`; }, 'tick'));
    const cur = { c: 0 }, W = V(wall, wy, 0.3);
    on('solar', s => {
      cur.c = s.c; const u = M.U(s.c, 'solar'), e = M.sunElev(s.c) * Math.PI / 180, d = V(Math.cos(e), -Math.sin(e), 0);
      sun.position.copy(W).addScaledVector(d, -5.2);
      const shaded = M.sunElev(s.c) > M.SHADE_ELEV;
      if (shaded) { const k = (W.y + M.HOUSE.high - sun.position.y) / d.y; setArrow(ray, sun.position, d.clone().multiplyScalar(k)); spot.visible = false; }
      else { const k = (fy + 0.02 - sun.position.y) / d.y, end = sun.position.clone().addScaledVector(d, k); end.x = Math.min(end.x, hx + 1.5); setArrow(ray, sun.position, end.clone().sub(sun.position)); spot.visible = true; spot.position.copy(end); }
      ph.forEach((m, j) => { const v = M.pvU(j, s.c); m.position.set(px - 1.4 + j * 0.38 - 0.8 * (1 - v), 0.3 + 2.4 * (1 - v), 0.6 - (j % 3) * 0.5); m.scale.setScalar(0.08 * ends(v, 0.15)); });
      el.set(j => [frac(u * 3 + j / 12), 1]);
    });
  }

  // ---------- 6.9 a dam: water falls through the penstock and spins the turbine ----------
  {
    const x0 = ST.hydro, D = 4, bed = -2.2;
    const dg = asm('dam', root, { title: "댐", sub: "저수지를 막아 수위를 높인다" });
    const sh = new THREE.Shape([[-1.0, bed], [1.0, bed], [0.3, 3.0], [-0.3, 3.0]].map(([x, y]) => new THREE.Vector2(x, y)));
    part(dg, new THREE.ExtrudeGeometry(sh, { depth: D, bevelEnabled: false }).translate(x0, 0, -D / 2), { pal: 'base', tone: 'mid', name: "콘크리트 댐" });
    part(dg, box(14, 0.3, D, 0.03), { pal: 'paper', tone: 'lo', pos: [x0, bed - 0.15, 0], name: "강바닥" });
    const rg = asm('lake9', root, { title: "저수지", sub: `터빈보다 ${M.DAM.h} m 위에 물을 가둔다(낙차)` });
    part(rg, box(5.6, 2.6 - bed, D, 0.02), { pal: 'blue', tone: 'lo', pos: [x0 - 3.7, (2.6 + bed) / 2, 0], name: "저수지", mat: shadeMat('blue', { opacity: 0.35 }) });
    part(rg, box(5.4, 0.5, D, 0.02), { pal: 'blue', tone: 'lo', pos: [x0 + 3.8, bed + 0.25, 0], name: "댐 아래의 강", mat: shadeMat('blue', { opacity: 0.35 }) });
    const tg = asm('hturb', root, { title: "터빈과 발전기", sub: "떨어지는 물이 터빈을 돌리고 발전기가 전기를 만든다" });
    const runner = new THREE.Group(); runner.position.set(x0 + 1.6, bed + 0.6, 0); tg.add(runner);
    part(runner, cyl(0.45, 0.35, 28), { pal: 'dark', name: "터빈 러너" });
    for (let k = 0; k < 8; k++) { const a = k * TAU / 8; part(runner, box(0.5, 0.3, 0.06), { pal: 'paper', pos: [0.5 * Math.cos(a), 0, 0.5 * Math.sin(a)], rot: [0, -a, 0.5], name: "터빈 날개" }); }
    part(tg, cyl(0.07, 1.2, 10), { pal: 'dark', pos: [x0 + 1.6, bed + 1.3, 0], name: "축" });
    part(tg, cyl(0.6, 0.7, 32), { pal: 'paper', pos: [x0 + 1.6, bed + 2.2, 0], name: "발전기" });
    part(tg, box(1.8, 0.1, 1.8, 0.02), { pal: 'base', tone: 'lo', pos: [x0 + 1.6, bed + 2.9, 0], name: "발전소 지붕" });
    const pg = asm('penstock', root, { title: "수압관", sub: "댐을 관통하는 관: 위치 에너지가 운동 에너지로 바뀐다" });
    const water = beads(pg, [[x0 - 1.5, 0.8, 0], [x0 - 0.6, 0.6, 0], [x0 + 0.6, bed + 0.9, 0], [x0 + 1.2, bed + 0.6, 0], [x0 + 2.0, bed + 0.5, 0], [x0 + 4.6, bed + 0.3, 0]], 14, { pal: 'blue', r: 0.11, name: "물", tube: 'dark', tr: 0.2 });
    labels.push(mark('reservoir', () => V(x0 - 3.7, 3.1, 0), 'board'), mark(`낙차 ${M.DAM.h} m`, () => V(x0 - 6.8, 0.2, 2.1), 'tick'), mark('penstock', () => V(x0 - 0.3, 1.0, 2.4), 'tick'), mark('generator', () => V(x0 + 2.7, bed + 2.4, 0.4), 'tick'), mark('turbine', () => V(x0 + 2.4, bed + 0.9, 2.4), 'tick'), mark('river', () => V(x0 + 5.4, bed + 0.8, 2.4), 'tick'));
    on('hydro', s => { const u = M.U(s.c, 'hydro'); water.set(j => { const v = M.waterU(j, s.c, 14); return [v, ends(v, 0.06)]; }); runner.rotation.y = TAU * 4 * u; });
  }

  // ---------- 6.10 geothermal: cold water down, steam up through hot rock, a turbine at the surface ----------
  {
    const x0 = ST.geo, D = 2.4, W = 12;
    const lay = (key, title, sub, y0, y1, pal, op, tone = 'lo') => part(asm(key, root, { title, sub }), box(W, y1 - y0, D, 0.02), { pal, tone, pos: [x0, (y0 + y1) / 2, 0], name: title, mat: shadeMat(pal, { opacity: op }) });
    lay('crust10', "암석", "뜨거운 지대 위의 지각", -2.2, 2.4, 'paper', 0.3);
    lay('hot', "뜨거운 암석", "아래에서 마그마가 가열한다", -4.0, -2.2, 'red', 0.45, 'mid');
    const wg = asm('geowells', root, { title: "주입정과 생산정", sub: "찬물을 퍼 넣고 증기와 뜨거운 물을 끌어올린다" });
    const path = [[1.6, 2.9, 0], [1.6, -2.6, 0], [1.0, -3.3, 0], [-1.0, -3.3, 0], [-1.6, -2.6, 0], [-1.6, 2.9, 0], [-1.2, 3.6, 0], [0.2, 3.6, 0], [1.2, 3.4, 0]].map(([x, y, z]) => [x0 + x, y, z]);
    const fl = beads(wg, path, 18, { pal: 'blue', r: 0.1, name: "물과 증기", closed: true, tube: 'ink', tr: 0.08 });
    const pg = asm('geoplant', root, { title: "발전소", sub: "증기가 터빈을 돌린 뒤 식혀서 다시 주입한다" });
    const spin = turbine(pg, [x0 - 0.6, 4.4, 0], "터빈");
    part(pg, cyl(0.6, 1.6, 28, 0.45), { pal: 'paper', pos: [x0 + 3.2, 3.2, 0], name: "냉각탑" });
    const hs = asm('h2s', root, { title: "황화 수소", sub: "깊은 물에서 나온 H₂S: 썩은 달걀 냄새가 나는 독성 기체" });
    const puffs = Array.from({ length: 5 }, () => mover(hs, ball, { pal: 'dark', tone: 'mid', name: "H₂S" }));
    const red = shadeMat('red'), blue = shadeMat('blue');
    labels.push(mark("뜨거운 암석", () => V(x0 - 5.2, -3.1, 1.3), 'tick'), mark("주입정", () => V(x0 + 1.95 + 0.13 * 14, 0.5, 1.2), 'tick'), mark("생산정", () => V(x0 - 1.9, 0.5, 1.2), 'tick'), mark('turbine', () => V(x0 - 0.6, 5.3, 0), 'tick'), mark("아래의 마그마", () => V(x0, -4.5, 1.3), 'tick'));
    on('geo', s => {
      const u = M.U(s.c, 'geo');
      fl.set(j => [M.geoU(j, s.c, 18), 1]);
      // water turns to steam in the hot rock and condenses again after the turbine: colour by place on the loop
      fl.ms.forEach((m, j) => { const v = M.geoU(j, s.c, 18); m.material = v > 0.3 && v < 0.85 ? red : blue; });
      spin(TAU * 6 * u);
      puffs.forEach((m, j) => { const v = frac(u * 2 + j / 5); m.position.set(x0 + 3.2 + 0.1 * j - 0.2, 4.1 + v * 1.4, 0); m.scale.setScalar(0.1 * ends(v, 0.2)); });
    });
  }

  // ---------- 6.11 the hydrogen fuel cell: 2 H₂ + O₂ → 2 H₂O, with electrons round the outside ----------
  {
    const x0 = ST.cell;
    const cg = asm('anode', root, { title: "양극", sub: "H₂가 양성자(H⁺)와 전자로 갈라진다" });
    part(cg, box(0.4, 3, 2, 0.03), { pal: 'dark', pos: [x0 - 1.2, 0.5, 0], name: "양극" });
    const kg = asm('cathode', root, { title: "음극", sub: "O₂, 양성자, 전자가 결합하여 물이 된다" });
    part(kg, box(0.4, 3, 2, 0.03), { pal: 'dark', pos: [x0 + 1.2, 0.5, 0], name: "음극" });
    const mg = asm('membrane', root, { title: "막", sub: "양성자는 통과시키고 전자는 통과시키지 않는다" });
    part(mg, box(0.25, 3, 2, 0.02), { pal: 'paper', tone: 'lo', pos: [x0, 0.5, 0], name: "양성자 교환막", mat: shadeMat('paper', { opacity: 0.45 }) });
    const wg = asm('circuit', root, { title: "외부 회로", sub: `전자가 모터나 전등을 거쳐 흐른다: 전지 하나당 약 ${M.CELL.volts} V` });
    part(wg, new THREE.SphereGeometry(0.3, 24, 16), { pal: 'glow', tone: 'hi', pos: [x0, 3.4, 0], name: "광원" });
    const H = (g, nm) => { const m = mover(g, new THREE.SphereGeometry(0.17, 18, 12), { pal: 'paper', tone: 'mid', name: nm }); return m; };
    const O = (g, nm) => mover(g, new THREE.SphereGeometry(0.26, 20, 14), { pal: 'dark', tone: 'mid', name: nm });
    const hg = asm('h2', root, { title: "수소", sub: "연료: H₂ 기체" }), og = asm('o2', root, { title: "산소", sub: "공기에서" });
    const hs = [0, 1, 2, 3].map(() => H(hg, "수소 원자")), os = [0, 1].map(() => O(og, "산소 원자"));
    const pg = asm('protons', root, { title: "양성자", sub: "막을 가로지르는 H⁺" });
    const pr = [0, 1, 2, 3].map(() => mover(pg, new THREE.SphereGeometry(0.12, 16, 10), { pal: 'red', tone: 'hi', name: "양성자(H⁺)" }));
    const ew = beads(wg, [[x0 - 1.2, 2.0, 0], [x0 - 1.2, 3.4, 0], [x0 - 0.3, 3.4, 0], [x0 + 0.3, 3.4, 0], [x0 + 1.2, 3.4, 0], [x0 + 1.2, 2.0, 0]], 4, { pal: 'blue', r: 0.1, name: "전자", tube: 'ink', tr: 0.04 });
    const P = V(), Q = V();
    labels.push(mark("H₂ 유입", () => V(x0 - 3.6, 2.0, 0)), mark("O₂ 유입", () => V(x0 + 3.6, 2.0, 0)), mark("H₂O 배출", () => V(x0 + 3.6, -1.4, 0)), mark('anode', () => V(x0 - 1.2, -1.3, 1.1), 'tick'), mark('membrane', () => V(x0, -1.3, 1.1), 'tick'), mark('cathode', () => V(x0 + 1.2, -1.3, 1.1), 'tick'), mark('e⁻', () => V(x0 - 0.8, 3.75, 0), 'tick'));
    on('cell', s => {
      const u = M.cellU(s.c), inn = smooth(0, 0.25, u), cross = smooth(0.28, 0.6, u), out = smooth(0.7, 1, u), f = ends(u, 0.04);
      // two H2 molecules arrive and split; their four protons cross; two O atoms (one O2) arrive and each takes two
      hs.forEach((m, k) => {
        const row = k < 2 ? 1.3 : 0.5, side = k % 2 ? 0.17 : -0.17;
        P.set(x0 - 3.6 + 2.2 * inn + side, row, 0);
        m.visible = u < 0.6 || u > 0.62; m.scale.setScalar(f);
        if (u >= 0.28 && u < 0.62) m.visible = false;
        if (u >= 0.62) { const w = k < 2 ? 0 : 1; Q.set(x0 + 1.75 + 2.0 * out, 0.4 - 0.9 * w - 0.9 * out, 0); P.copy(Q).add(V(k % 2 ? 0.22 : -0.22, -0.18, 0)); }
        m.position.copy(P);
      });
      pr.forEach((m, k) => { m.visible = u >= 0.28 && u < 0.62; const row = k < 2 ? 1.3 : 0.5; m.position.set(x0 - 1.4 + 2.9 * cross, row - 0.35 * cross + (k % 2 ? 0.15 : -0.15), 1.15); m.scale.setScalar(1); });
      os.forEach((m, k) => { m.scale.setScalar(f); const pair = k ? 0.2 : -0.2; if (u < 0.62) m.position.set(x0 + 3.6 - 2.0 * smooth(0, 0.5, u) + pair * (1 - smooth(0.5, 0.6, u)), 0.8 + (k ? -0.4 : 0.4) * smooth(0.5, 0.6, u), 0); else m.position.set(x0 + 1.75 + 2.0 * out, 0.4 - 0.9 * k - 0.9 * out, 0); });
      ew.set(j => { const v = cross * 1.36 - j * 0.12; return u >= 0.28 && u < 0.62 && v > 0 && v < 1 ? [v, 1] : null; });
    });
  }

  // ---------- 6.12 a wind turbine and its power curve ----------
  {
    const x0 = ST.wind, tx = x0 - 4.0, hub = V(tx, 3.0, 0);
    const tg = asm('tower', root, { title: "탑", sub: "더 높은 탑은 더 빠르고 더 안정적인 바람에 닿는다" });
    part(tg, cyl(0.16, 6.4, 20, 0.28), { pal: 'paper', pos: [tx + 0.3, -0.2, 0], name: "탑" });
    part(tg, box(4, 0.2, 3, 0.03), { pal: 'base', tone: 'lo', pos: [tx, -3.5, 0], name: "땅" });
    // the rotor's axis (and the wind) yawed toward the reader, so the blades are seen turning, not edge-on
    const yaw = new THREE.Group(); yaw.position.copy(hub); yaw.rotation.y = -0.9; root.add(yaw);
    const ax = V(1, 0, 0).applyAxisAngle(V(0, 1, 0), -0.9);
    const ng = asm('nacelle', yaw, { title: "나셀", sub: "기어박스와 발전기: 회전이 전기가 된다" });
    part(ng, box(1.3, 0.55, 0.6, 0.1), { pal: 'paper', pos: [0.55, 0, 0], name: "나셀" });
    part(ng, xAxis(cyl(0.18, 0.4, 16)), { pal: 'dark', pos: [0.5, 0, 0], name: "기어박스", ex: [0, 0.8, 0] });
    part(ng, xAxis(cyl(0.2, 0.4, 16)), { pal: 'base', pos: [0.95, 0, 0], name: "발전기", ex: [0.6, 0.8, 0] });
    const rg = asm('rotor', yaw, { title: "로터", sub: "바람의 운동 에너지로 돌아가는 날개" });
    const rot = new THREE.Group(); rg.add(rot);
    part(rot, new THREE.SphereGeometry(0.2, 20, 14), { pal: 'paper', name: "허브" });
    for (let k = 0; k < 3; k++) { const a = k * TAU / 3; part(rot, box(0.06, 2.6, 0.22, 0.03).translate(0, 1.4, 0).rotateX(a), { pal: 'paper', name: "날개" }); }
    const wg = asm('wind12', root, { title: "바람", sub: "움직이는 공기: 그 동력은 속도의 세제곱에 비례하여 커진다" });
    const gusts = Array.from({ length: 9 }, () => arrow(wg, 'blue', { r: 0.03, head: 0.18, headR: 0.07, name: "바람" }));
    const B = graphBoard(root, { at: [x0 - 0.6, -3.0, 0], x: [0, 26], y: [0, 3.5], unit: [0.26, 1.4], grid: [2, 0.5], ticks: [4, 1] });
    const pc = asm('pcurve', root, { title: "출력 곡선", sub: `가동 개시 ${M.TURB.cutIn} m/s, 정격 ${M.TURB.rated} m/s, 가동 중단 ${M.TURB.cutOut} m/s` });
    curve(B, pc, M.power, 0, 24.99, { r: 0.035, pal: 'ink', n: 400, name: "출력 곡선" });
    const pt = mover(pc, new THREE.SphereGeometry(0.11, 18, 12), { pal: 'red', tone: 'hi', name: "현재" });
    labels.push(...B.tickLabels({ xName: "풍속 (m/s)", yName: "출력 (MW)" }), mark('cut-out', () => B.P(M.TURB.cutOut, 0.4).add(V(0, 0.2, 0)), 'tick'), mark('rated', () => B.P(M.TURB.rated, M.TURB.P).add(V(0, 0.3, 0)), 'tick'), mark('cut-in', () => B.P(M.TURB.cutIn, 0).add(V(0, 0.45, 0)), 'tick'));
    on('wind', s => {
      const v = M.windV(s.c), u = M.U(s.c, 'wind');
      rot.rotation.x = M.rotor(s.c); putAt(B, pt, v, M.power(v), 0.08);
      gusts.forEach((a, j) => { const w = frac(u * 8 + j / 9), y = 1.4 + (j % 3) * 1.1, z = ((j * 7) % 3 - 1) * 0.6; setArrow(a, hub.clone().addScaledVector(ax, -5.2 + 3.4 * w).add(V(0, y - 3.0, 0)).addScaledVector(V(-ax.z, 0, ax.x), z * 1.6), ax.clone().multiplyScalar(0.03 * v + 0.2), ends(w, 0.15)); a.scale.setScalar(ends(w, 0.15) || 0.001); });
    });
  }

  // ---------- 6.13 conservation: a house losing heat, a thermostat set back; two bulbs ----------
  {
    const x0 = ST.save, hx = x0 - 2.4;
    const hg = asm('house13', root, { title: "겨울의 집", sub: `바깥 ${M.HEAT.out} °C` });
    part(hg, box(4, 0.2, 3, 0.03), { pal: 'base', pos: [hx, -1.6, 0], name: "바닥" });
    for (const [w, h, d, x, y, z] of [[0.12, 2.6, 3, -2, -0.2, 0], [0.12, 2.6, 3, 2, -0.2, 0], [4, 2.6, 0.12, 0, -0.2, -1.5]]) part(hg, box(w, h, d, 0.02), { pal: 'paper', tone: 'lo', pos: [hx + x, y, z], name: "벽", mat: shadeMat('paper', { opacity: 0.4 }) });
    part(hg, new THREE.ConeGeometry(3.0, 1.4, 4).rotateY(Math.PI / 4).scale(1, 1, 0.75), { pal: 'paper', tone: 'lo', pos: [hx, 1.8, 0], name: "지붕", mat: shadeMat('paper', { opacity: 0.5 }) });
    const fg = asm('furnace', root, { title: "난방기", sub: "새어 나가는 열을 보충해야 함" });
    part(fg, box(0.8, 0.9, 0.6, 0.06), { pal: 'red', tone: 'mid', pos: [hx - 1.0, -1.05, -0.8], name: "보일러" });
    const tg = asm('thermostat', root, { title: "온도 조절기", sub: `낮에는 ${M.HEAT.day} °C, 밤에는 ${M.HEAT.hours}시간 동안 ${M.HEAT.night} °C로 낮춤` });
    part(tg, box(0.4, 0.5, 0.1, 0.04), { pal: 'paper', tone: 'hi', pos: [hx + 0.6, 0.0, -1.42], name: "온도 조절기" });
    const lg = asm('heatloss', root, { title: "열 손실", sub: "벽, 지붕, 창문을 통해: 실내 − 실외 온도에 비례" });
    const out = [[V(-2, 0, 0.6), V(-1, 0, 0)], [V(-2, -0.9, -0.4), V(-1, 0, 0)], [V(2, 0, 0.6), V(1, 0, 0)], [V(2, -0.9, -0.4), V(1, 0, 0)], [V(-0.8, 2.2, 0), V(-0.5, 1, 0)], [V(0.8, 2.2, 0), V(0.5, 1, 0)], [V(0, -0.2, 1.5), V(0, 0, 1)]];
    const heat = out.map(() => arrow(lg, 'red', { r: 0.04, head: 0.2, headR: 0.09, name: "손실된 열" }));
    const bx = x0 + 3.4;
    const bg = asm('bulbs', root, { title: "두 전구, 같은 빛", sub: `백열전구 ${M.BULB.inc} W, LED ${M.BULB.led} W` });
    const inc = new THREE.Vector3(bx - 1.1, 0.6, 0), led = new THREE.Vector3(bx + 1.1, 0.6, 0);
    part(bg, new THREE.SphereGeometry(0.45, 28, 18), { pal: 'glow', tone: 'hi', pos: inc.toArray(), name: "백열전구" }); part(bg, cyl(0.2, 0.4, 16), { pal: 'dark', pos: [inc.x, 0.0, 0], name: "염기" });
    part(bg, new THREE.SphereGeometry(0.45, 28, 18), { pal: 'glow', tone: 'hi', pos: led.toArray(), name: "LED 전구" }); part(bg, cyl(0.2, 0.4, 16), { pal: 'dark', pos: [led.x, 0.0, 0], name: "염기" });
    const bh = asm('bulbheat', root, { title: "폐열", sub: `백열전구 에너지의 약 ${Math.round(100 * M.INC_HEAT)}%` });
    const dirs = Array.from({ length: 8 }, (_, k) => V(Math.cos(k * TAU / 8 + 0.2), Math.sin(k * TAU / 8 + 0.2), 0.3));
    const hi = dirs.map(() => arrow(bh, 'red', { r: 0.03, head: 0.15, headR: 0.07, name: "열" })), hl = dirs.map(() => arrow(bh, 'red', { r: 0.03, head: 0.15, headR: 0.07, name: "열" }));
    labels.push(live(() => V(hx + 0.6, 0.55, -1.3), () => `${M.thermo(cur.c).toFixed(1)} °C`, 'tick'), mark(`${M.BULB.inc} W`, () => inc.clone().add(V(0, -1.0, 0.4)), 'tick'), mark(`${M.BULB.led} W`, () => led.clone().add(V(0, -1.0, 0.4)), 'tick'), mark(`바깥 ${M.HEAT.out} °C`, () => V(hx, -2.3, 1.6), 'tick'));
    const cur = { c: 0 };
    on('save', s => {
      cur.c = s.c; const T = M.thermo(s.c), k = (T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out), u = M.U(s.c, 'save');
      heat.forEach((a, j) => { const [p, d] = out[j]; setArrow(a, V(hx, 0, 0).add(p), d.clone().normalize().multiplyScalar(1.1 * k)); });
      dirs.forEach((d, j) => { const w = 0.85 + 0.15 * Math.sin(TAU * (u * 4 + j / 8)); setArrow(hi[j], inc.clone().addScaledVector(d, 0.5), d.clone().multiplyScalar(0.9 * w)); setArrow(hl[j], led.clone().addScaledVector(d, 0.5), d.clone().multiplyScalar(0.9 * w * (1 - M.INC_HEAT) * M.BULB.led / M.BULB.inc)); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
