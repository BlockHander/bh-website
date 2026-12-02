// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// The circular flow and the labor force stand on a flat sheet, seen from above; the rest are boards and stacks
// standing up. Colour code: red is what the page measures (money spent, value added, the unemployed, this year's
// prices, nominal values, output below potential, the borrower); blue the second quantity (goods and factors, income,
// base-year prices, real values, output above potential, the lender). Every motion closes on its scene's run (M.RUN).
import * as THREE from 'three';
import { part, box, cyl, lines, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, dot, rod, setRod, putAt, liveCurve, region } from '../kit.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { flow: 0, three: 36, limits: 72, labor: 108, types: 144, cpi: 180, costs: 216, real: 252, cycle: 288 };

const { smooth } = M;
let seed = 2026;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const $n = v => Math.round(v).toLocaleString('en-US');
const fm1 = v => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(1);
const pc = (v, n = 1) => `${(100 * v).toFixed(n)}%`;
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block sized every frame (or once) by place()
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.visible = y1 - y0 > 1e-3; m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a thin dashed line between two world points
function guide(parent, a, b, color = COLOR.mid) {
  const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.14, gapSize: 0.09 }));
  l.userData = { noEdge: true }; l.computeLineDistances(); parent.add(l); return l;
}
// many copies of one small solid (people): put(x, y, z) between begin() and end()
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(1, 1, 1);
function swarm(parent, geo, n, { pal, tone = 'lo', name, o = [0, 0, 0], r = 8 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z) => { if (k < n) { P3.set(x - o[0], y - o[1], z - o[2]); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); } };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a closed path through corner points (x, z) on the floor; at(u) is the point a fraction u of the way round
function loopPath(pts) {
  const seg = pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return [p, q, Math.hypot(q[0] - p[0], q[1] - p[1])]; });
  const L = seg.reduce((a, s) => a + s[2], 0);
  return u => { let d = (u - Math.floor(u)) * L; for (const [p, q, l] of seg) { if (d <= l) return [p[0] + (q[0] - p[0]) * d / l, p[1] + (q[1] - p[1]) * d / l]; d -= l; } return pts[0]; };
}
// a floor track: thin rods along the edges of a closed (or open) path
function track(parent, pts, closed, pal, y = 0.03) {
  const n = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; setRod(rod(parent, { r: 0.035, pal, tone: 'lo', name: "Alur" }), V(p[0], y, p[1]), V(q[0], y, q[1])); }
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 2.1: the circular flow, money one way and goods and factors the other ----------
  {
    const X = ST.flow, HW = 6.6, HD = 4.5, hw = 5.4, hd = 3.5;
    const hh = asm('households', root, { title: "Rumah tangga", sub: "memiliki faktor produksi; membeli barang dan jasa" });
    part(hh, box(2.4, 1.3, 2.0), { pal: 'paper', pos: [X - 6, 0.65, 0], name: "Rumah tangga", ex: [-1.2, 0, 0] });
    const roof = new THREE.ConeGeometry(1.75, 0.6, 4); roof.rotateY(Math.PI / 4);
    part(hh, roof, { pal: 'base', pos: [X - 6, 1.6, 0], name: "Rumah tangga", ex: [-1.2, 1.2, 0] });
    const fm = asm('firms', root, { title: "Perusahaan", sub: "mempekerjakan faktor produksi; membuat dan menjual barang dan jasa" });
    part(fm, box(2.4, 1.7, 2.0), { pal: 'paper', pos: [X + 6, 0.85, 0], name: "Perusahaan", ex: [1.2, 0, 0] });
    part(fm, cyl(0.2, 1.1), { pal: 'base', pos: [X + 6.6, 2.2, -0.4], name: "Perusahaan", ex: [1.2, 1.2, 0] });
    for (let i = 0; i < 3; i++) part(fm, box(0.8, 0.45, 2.0), { pal: 'base', pos: [X + 5.2 + 0.8 * i, 1.85, 0], rot: [0, 0, 0.35], name: "Perusahaan", ex: [1.2, 0.8, 0] });
    const pm = asm('product', root, { title: "Pasar produk", sub: "tempat barang dan jasa dibeli dan dijual" });
    part(pm, box(3.6, 0.5, 1.8), { pal: 'paper', pos: [X, 0.25, -4], name: "Pasar produk", ex: [0, 0.8, -0.8] });
    const fa = asm('factor', root, { title: "Pasar faktor produksi", sub: "tempat tenaga kerja, tanah, modal, dan kewirausahaan dipekerjakan" });
    part(fa, box(3.6, 0.5, 1.8), { pal: 'paper', pos: [X, 0.25, 4], name: "Pasar faktor produksi", ex: [0, 0.8, 0.8] });
    // the two loops: money (outer, red) clockwise seen from above; goods and factors (inner, blue) the other way
    const MP = [[X - HW, 0], [X - HW, -HD], [X + HW, -HD], [X + HW, HD], [X - HW, HD]];
    const GP = [[X + hw, 0], [X + hw, -hd], [X - hw, -hd], [X - hw, hd], [X + hw, hd]];
    const mon = asm('money', root, { title: "Arus uang", sub: "pengeluaran menjadi pendapatan perusahaan, lalu pendapatan rumah tangga" });
    const rea = asm('real', root, { title: "Arus barang dan faktor produksi", sub: "barang dan jasa ke satu arah; tenaga kerja, tanah, dan modal ke arah sebaliknya" });
    track(mon, MP, true, 'red'); track(rea, GP, true, 'blue');
    const coinG = cyl(0.26, 0.09, 24), cubeG = box(0.34, 0.34, 0.34, 0.03);
    const N = 20, mPath = loopPath(MP), gPath = loopPath(GP);
    const coins = Array.from({ length: N }, () => { const m = part(mon, coinG, { pal: 'red', tone: 'hi', name: "Dolar" }); m.userData.home = null; return m; });
    const cubes = Array.from({ length: N }, () => { const m = part(rea, cubeG, { pal: 'blue', tone: 'mid', name: "Barang dan faktor produksi" }); m.userData.home = null; return m; });
    // government in the middle; the rest of the world behind the product market (look.sectors)
    const gv = asm('gov', root, { title: "Pemerintahan", sub: "memungut pajak; membeli barang dan jasa (G); membayar transfer" });
    const gg = new THREE.Group(); gv.add(gg); gg.position.set(X, 0, 0);
    part(gg, box(2.6, 0.3, 1.6), { pal: 'base', pos: [0, 0.15, 0], name: "Pemerintahan" });
    for (let i = 0; i < 4; i++) part(gg, cyl(0.1, 0.9, 12), { pal: 'paper', pos: [-0.9 + 0.6 * i, 0.75, 0.55], name: "Pemerintahan" });
    part(gg, box(2.6, 0.9, 1.0), { pal: 'paper', pos: [0, 0.75, -0.2], name: "Pemerintahan" });
    part(gg, box(2.9, 0.25, 1.8), { pal: 'base', pos: [0, 1.32, 0], name: "Pemerintahan" });
    const wd = asm('world', root, { title: "Seluruh dunia lainnya", sub: "membeli ekspor kita; menjual impor kepada kita" });
    const wg = new THREE.Group(); wd.add(wg); wg.position.set(X, 0, -8.2);
    part(wg, new THREE.SphereGeometry(1.0, 32, 20), { pal: 'paper', pos: [0, 1.0, 0], name: "Seluruh dunia lainnya" });
    part(wg, new THREE.TorusGeometry(1.02, 0.04, 8, 48), { pal: 'base', pos: [0, 1.0, 0], rot: [Math.PI / 2, 0, 0], name: "Seluruh dunia lainnya" });
    const side = [[[X - 4.8, -0.35], [X - 1.4, -0.35]], [[X + 0.4, -0.85], [X + 0.4, -3.0]], [[X - 1.4, 0.35], [X - 4.8, 0.35]], [[X - 0.5, -5.0], [X - 0.5, -7.2]], [[X + 0.5, -7.2], [X + 0.5, -5.0]]];
    const sideNames = ["Pajak", "Pembelian pemerintah", "Pembayaran transfer", "Pengeluaran untuk impor", "Pengeluaran untuk ekspor kita"];
    side.forEach((p, i) => track(i < 3 ? gv : wd, p, false, 'red'));
    const K = 3, sideCoins = side.map((p, i) => Array.from({ length: K }, () => { const m = part(i < 3 ? gv : wd, coinG, { pal: 'red', tone: 'hi', name: sideNames[i] }); m.userData.home = null; return m; }));
    let sect = 0;
    const show = () => sect > 0.5;
    labels.push(
      mark('households', () => V(X - 6, 3.0, 0), 'board'), mark('firms', () => V(X + 6, 3.3, 0), 'board'),
      mark("pasar produk", () => V(X, 0.9, -4)), mark("pasar faktor produksi", () => V(X, 0.9, 4)),
      mark("pengeluaran →", () => V(X - 3.2, 0.3, -HD - 0.55), "vec red"), mark("penerimaan →", () => V(X + 3.2, 0.3, -HD - 0.55), "vec red"),
      mark("← upah, sewa, bunga, laba", () => V(X + 3.9, 0.3, HD + 0.6), "vec red"), mark("← pendapatan", () => V(X - 3.6, 0.3, HD + 0.6), "vec red"),
      mark("← barang dan jasa", () => V(X - 2.9, 0.3, -hd + 0.55), "vec blue"), mark("tenaga kerja, tanah, modal →", () => V(X + 2.9, 0.3, hd - 0.55), "vec blue"),
      mark('government', () => show() ? V(X, 2.0, 0) : null), mark("seluruh dunia lainnya", () => show() ? V(X, 2.5, -8.2) : null),
      mark("pajak →", () => show() ? V(X - 3.1, 0.3, -0.75) : null, "vec red"), mark("← transfer", () => show() ? V(X - 3.1, 0.3, 0.8) : null, "vec red"),
      mark("<i>G</i>", () => show() ? V(X + 0.85, 0.3, -2.0) : null, "vec red"),
      mark('imports', () => show() ? V(X - 1.5, 0.3, -6.1) : null, "vec red"), mark('exports', () => show() ? V(X + 1.5, 0.3, -6.1) : null, "vec red"),
    );
    ups.push((s, look) => {
      const u = M.U(s, 'flow'); sect = look.sectors || 0;
      coins.forEach((m, i) => { const [x, z] = mPath(u * 2 + i / N); m.position.set(x, 0.18, z); });
      cubes.forEach((m, i) => { const [x, z] = gPath(u * 2 + i / N); m.position.set(x, 0.22, z); });
      const g = smooth(0, 1, sect);
      for (const o of [gg, wg]) { o.scale.setScalar(Math.max(g, 1e-3)); o.visible = g > 0.01; }
      gv.visible = wd.visible = g > 0.01;
      sideCoins.forEach((list, i) => list.forEach((m, k) => {
        const [[ax, az], [bx, bz]] = side[i], v = M.frac(u * 4 + k / K);
        m.position.set(ax + (bx - ax) * v, 0.18, az + (bz - az) * v); m.scale.setScalar(Math.max(g, 1e-3));
      }));
    });
  }

  // ---------- 2.1 GDP three ways: value added along a chain; spending and income for the whole economy ----------
  {
    const X = ST.three, Y0 = -3.2, D = 1.0, k = 0.02, W = 1.1;
    const cx = [X - 10.5, X - 8.6, X - 6.7], sx = X - 4.1;
    lines(root, [X - 11.6, Y0, 0, X - 3.0, Y0, 0, X - 0.2, Y0, 0, X + 8.6, Y0, 0], COLOR.axis);
    const ch = asm('chain', root, { title: "Rantai produksi", sub: "harga jual tiap perusahaan: apa yang dibelinya (abu-abu) ditambah nilai tambahnya (merah)" });
    const bought = CHAIN_COLS(ch, 'dark', "Dibeli dari tahap sebelumnya"), added = CHAIN_COLS(ch, 'red', "Nilai tambah");
    M.CHAIN.forEach((c, i) => {
      const prev = i ? M.CHAIN[i - 1][2] : 0;
      place(bought[i], cx[i] - W / 2, cx[i] + W / 2, Y0, Y0 + prev * k, 0, D);
      place(added[i], cx[i] - W / 2, cx[i] + W / 2, Y0 + prev * k, Y0 + c[2] * k, 0, D);
    });
    const va = asm('vastack', root, { title: "Jumlah nilai tambah", sub: "sama dengan harga barang akhir, dihitung sekali" });
    const fly = M.VA.map(() => block(va, 'red', "Nilai tambah"));
    const sp = asm('spend', root, { title: "Pendekatan pengeluaran", sub: "GDP = C + I + G + (X − M)" });
    const inc = asm('income', root, { title: "Pendekatan pendapatan", sub: "apa yang dibayarkan oleh pengeluaran: upah, sewa, bunga, laba, dan lainnya" });
    const ex = X + 1.6, ix = X + 5.6, kk = 0.0055, EW = 1.5;
    const eParts = [['C', M.EX.C], ['I', M.EX.I], ['G', M.EX.G], ["X − M", M.XN]];
    const eb = eParts.map((p, i) => block(sp, i % 2 ? 'paper' : 'red', p[0]));
    const ib = M.INCOME.map((p, i) => block(inc, i % 2 ? 'paper' : 'blue', p[1]));
    guide(root, V(ex - 1.0, Y0 + M.GDP * kk, 0.6), V(ix + 1.0, Y0 + M.GDP * kk, 0.6), COLOR.ink);
    let u = 0;
    const cum = a => a.map((_, i) => a.slice(0, i).reduce((s, p) => s + p[a === eParts ? 1 : 2], 0));
    const eCum = cum(eParts), iCum = cum(M.INCOME);
    const ePhase = i => smooth(0.46 + 0.07 * i, 0.53 + 0.07 * i, u) * (1 - smooth(0.9, 0.98, u));
    labels.push(
      ...M.CHAIN.map((c, i) => mark(`${c[0]}<br>${c[1]} $${c[2]}`, () => V(cx[i], Y0 - 0.55, D))),
      ...M.VA.map((v, i) => live(() => V(cx[i] + W / 2 + 0.45, Y0 + ((i ? M.CHAIN[i - 1][2] : 0) + v / 2) * k, D), () => `+${v}`, "vec red")),
      mark("nilai tambah<br>= $" + M.VA.reduce((a, b) => a + b), () => V(sx, Y0 - 0.55, D)),
      live(() => u > 0.42 && u < 0.92 ? V(sx, Y0 + M.CHAIN[2][2] * k + 0.45, D) : null, () => `$${M.CHAIN[2][2]}, bukan $${M.ALL_SALES}`, "vec red"),
      mark('spending', () => V(ex, Y0 - 0.5, D)), mark('income', () => V(ix, Y0 - 0.5, D)),
      ...eParts.map((p, i) => live(() => ePhase(i) > 0.9 ? V(ex - EW / 2 - 0.85, Y0 + (eCum[i] + p[1] / 2) * kk, D) : null, () => `<i>${p[0]}</i> ${p[1]}`, 'tick')),
      // rent and interest are thin slices: one label for both
      ...[[0], [1, 2], [3], [4]].map(js => { const a = iCum[js[0]], b = iCum[js.at(-1)] + M.INCOME[js.at(-1)][2]; const txt = js.map(j => `${M.INCOME[j][0]} ${M.INCOME[j][2]}`).join(', '); return mark(txt, () => ePhase(js.at(-1)) > 0.9 ? V(ix + EW / 2 + 0.3 + 0.072 * txt.length, Y0 + (a + b) / 2 * kk, D) : null, 'mark'); }),   // centred labels: shifted by half their length
      live(() => u > 0.8 && u < 0.92 ? V((ex + ix) / 2, Y0 + M.GDP * kk + 0.5, 0.6) : null, () => `$${M.GDP} miliar dengan cara apa pun`, 'board'),
      mark("ekonomi hipotetis, miliar $", () => V((ex + ix) / 2, Y0 - 1.2, D), 'tick'),
    );
    ups.push(s => {
      u = M.U(s, 'three');
      // each value-added slab lifts off its column and settles on the stack, then goes home at the end
      let base = 0;
      M.VA.forEach((v, i) => {
        const a = smooth(0.1 + 0.1 * i, 0.2 + 0.1 * i, u) * (1 - smooth(0.92, 0.99, u));
        const y0 = Y0 + (i ? M.CHAIN[i - 1][2] : 0) * k, y1 = Y0 + base * k, x = cx[i] + (sx - cx[i]) * a, y = y0 + (y1 - y0) * a + Math.sin(Math.PI * a) * 1.2;
        place(fly[i], x - W / 2, x + W / 2, y, y + v * k, D + 0.05, D + 0.05 + D);
        fly[i].visible = a > 0.01; base += v;
      });
      eParts.forEach((p, i) => { const g = ePhase(i), y = Y0 + eCum[i] * kk + (1 - g) * 3; place(eb[i], ex - EW / 2, ex + EW / 2, y, y + p[1] * kk * g, 0, D); });
      M.INCOME.forEach((p, i) => { const g = ePhase(i), y = Y0 + iCum[i] * kk + (1 - g) * 3; place(ib[i], ix - EW / 2, ix + EW / 2, y, y + p[2] * kk * g, 0, D); });
    });
    function CHAIN_COLS(parent, pal, name) { return M.CHAIN.map(() => block(parent, pal, name)); }
  }

  // ---------- 2.2 what GDP counts: each transaction drops into GDP or is set aside ----------
  {
    const X = ST.limits, n = M.ITEMS.length, CW = 2.0, CH = 1.2, T = 0.12;
    const belt = asm('belt', root, { title: "Transaksi tahun ini", sub: "masing-masing diuji: apakah ini barang atau jasa akhir yang baru, diproduksi di sini pada tahun ini?" });
    part(belt, box(9, 0.3, 1.6), { pal: 'base', pos: [X - 5.5, -0.15, 0], name: "Sabuk" });
    for (let i = 0; i < 9; i++) part(belt, cyl(0.16, 1.6, 16), { pal: 'paper', pos: [X - 9.5 + i, -0.45, 0], rot: [Math.PI / 2, 0, 0], name: "Rol" });
    const bin = asm('bin', root, { title: "GDP", sub: "dihitung: barang dan jasa akhir, baru diproduksi, pada harga pasar" });
    const binX = X + 3.6, trayX = X + 3.6, binY = 0.4, trayY = -4.6;
    const walls = (g, x, y, pal, name) => {
      part(g, box(3.2, 0.12, 2.0), { pal, pos: [x, y, 0], name });
      part(g, box(0.12, 1.6, 2.0), { pal, pos: [x - 1.6, y + 0.8, 0], name, ex: [-0.6, 0, 0] });
      part(g, box(0.12, 1.6, 2.0), { pal, pos: [x + 1.6, y + 0.8, 0], name, ex: [0.6, 0, 0] });
      part(g, box(3.2, 1.6, 0.12), { pal, pos: [x, y + 0.8, -1.0], name, ex: [0, 0, -0.6] });
    };
    walls(bin, binX, binY, 'paper', 'GDP');
    const out = asm('left', root, { title: "Tidak dihitung dalam GDP", sub: "barang antara, barang bekas, keuangan, transfer, nonpasar; impor dikurangkan" });
    walls(out, trayX, trayY, 'base', "Tidak dihitung");
    const cards = M.ITEMS.map(it => { const m = part(it[1] ? bin : out, box(CW, CH, T, 0.03), { pal: 'paper', tone: 'mid', name: it[0] }); m.userData.home = null; return m; });
    let cur = 0, ph = 0, inN = 0, outN = 0;
    const span = 0.9 / n;
    // where card i is at loop point u
    const pose = (i, u, m) => {
      const t = (u - i * span) / span, fade = 1 - smooth(0.92, 0.99, u);
      if (t < 0) { m.visible = false; return; }
      m.visible = fade > 0.01;
      const yes = M.ITEMS[i][1], k = M.ITEMS.slice(0, i).filter(it => it[1] === yes).length;
      const a = smooth(0, 0.45, t), b = smooth(0.62, 0.95, t);
      const sx = X - 9.5 + 9.0 * a, sy = CH / 2 + 0.02;
      const ex = (yes ? binX : trayX) + (k % 2 ? 0.25 : -0.25) * 0, ey = (yes ? binY : trayY) + 0.12 + 0.13 * (k + 0.5);
      m.position.set(sx + (ex - sx) * b, sy + (ey - sy) * b + Math.sin(Math.PI * b) * (yes ? 1.6 : 0.4), 0.0);
      m.rotation.x = -Math.PI / 2 * b;
      m.scale.setScalar(Math.max(fade, 1e-3));
      m.material = shadeMat(b > 0.5 ? (yes ? 'red' : 'dark') : 'paper');
    };
    labels.push(
      live(() => V(binX, binY + 2.3, 0), () => `dalam PDB: ${inN}`, 'board'), live(() => V(trayX, trayY + 2.3, 0), () => `tidak dihitung: ${outN}`, 'board'),
      live(() => cur < n && ph < 0.6 ? cards[cur].position.clone().add(V(0, 1.2, 0)) : null, () => M.ITEMS[cur]?.[0] ?? '', 'mark'),
      live(() => cur < n && ph >= 0.6 ? V(X - 4.5, 2.2, 0) : null, () => M.ITEMS[cur] ? `${M.ITEMS[cur][1] ? "<b>dihitung</b>" : "<b>tidak dihitung</b>"}: ${M.ITEMS[cur][2]}` : '', 'board'),
    );
    ups.push(s => {
      const u = M.U(s, 'limits');
      cur = Math.min(Math.floor(u / span), n); ph = (u - cur * span) / span;
      inN = 0; outN = 0;
      cards.forEach((m, i) => { pose(i, u, m); const t = (u - i * span) / span; if (t > 0.8 && u < 0.92) M.ITEMS[i][1] ? inN++ : outN++; });
      if (cur < n) cards[cur].material = shadeMat(ph > 0.8 ? (M.ITEMS[cur][1] ? 'red' : 'dark') : 'paper');
    });
  }

  // ---------- 2.3 a hypothetical country's adults, sorted into the labor force ----------
  {
    const X = ST.labor, P = M.PEOPLE, sp = 0.62;
    // pens: [centre x, columns, slots]
    const PEN = { nilf: [X - 6.6, 6, 42], emp: [X + 0.6, 8, 64], unemp: [X + 6.8, 3, 6] };
    const penZ0 = 0.8;
    const slot = (pen, k) => { const [cx, cols] = PEN[pen]; return [cx + ((k % cols) - (cols - 1) / 2) * sp, penZ0 + Math.floor(k / cols) * sp]; };
    const crowd = k => [X + ((k % 20) - 9.5) * sp, -5.6 + Math.floor(k / 20) * sp];
    const pads = { nilf: asm('nilf', root, { title: "Bukan angkatan kerja", sub: "tidak bekerja dan tidak mencari kerja: pelajar, pensiunan, ibu rumah tangga, pekerja putus asa" }),
      emp: asm('employed', root, { title: "Bekerja", sub: "melakukan pekerjaan berbayar pada minggu survei (bahkan 1 jam), atau punya pekerjaan dan sedang tidak masuk" }),
      unemp: asm('unemployed', root, { title: "Menganggur", sub: "tidak bekerja, siap bekerja, dan mencari kerja dalam 4 minggu terakhir (atau dirumahkan sementara)" }) };
    const ad = asm('adults', root, { title: "Orang dewasa berusia 16 tahun ke atas", sub: "penduduk sipil non-institusional: bukan anggota angkatan bersenjata, penghuni penjara, atau panti jompo" });
    for (const [key, [cx, cols, slots]] of Object.entries(PEN)) {
      const rows = Math.ceil(slots / cols);
      part(pads[key], box(cols * sp + 0.4, 0.12, rows * sp + 0.4), { pal: key === 'unemp' ? 'red' : key === 'nilf' ? 'dark' : 'base', tone: 'lo', pos: [cx, 0.0, penZ0 + (rows - 1) * sp / 2], name: pads[key].userData.title });
    }
    // who is who: shuffled, so each group comes out of the whole crowd
    const order = [...Array(P.pop).keys()]; for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const ppl = order.map((home, i) => {
      const g = i < P.nilf ? 'nilf' : i < P.nilf + P.emp ? 'emp' : 'unemp', k = g === 'nilf' ? i : g === 'emp' ? i - P.nilf : i - P.nilf - P.emp;
      return { home: crowd(home), g, to: slot(g, k), quit: g === 'unemp' && k >= P.unemp - P.gaveUp, quitTo: slot('nilf', P.nilf + (k - (P.unemp - P.gaveUp))), d: rand() * 0.14 };
    });
    // ponytail: the people who quit keep their pen slot in "unemployed" empty rather than the others closing ranks
    const bodyG = cyl(0.13, 0.46, 14, 0.09), headG = new THREE.SphereGeometry(0.12, 16, 10);
    const sw = {};
    for (const [pal, g] of [['base', ad], ['dark', pads.nilf], ['paper', pads.emp], ['red', pads.unemp]])
      sw[pal] = [swarm(g, bodyG, P.pop, { pal, tone: 'mid', name: g.userData.title, o: [X, 0, 0], r: 9 }), swarm(g, headG, P.pop, { pal, tone: 'mid', name: g.userData.title, o: [X, 0, 0], r: 9 })];
    const PAL = { nilf: 'dark', emp: 'paper', unemp: 'red' };
    let cnt = { nilf: 0, emp: 0, unemp: 0 }, q = 0, crowdN = 0;
    labels.push(
      live(() => crowdN ? V(X, 0.9, -5.6 - 0.7) : null, () => `dewasa 16 tahun ke atas: ${crowdN}`),
      live(() => V(PEN.nilf[0], 0.2, penZ0 + 7 * sp + 1.1), () => `bukan angkatan kerja<br>${cnt.nilf}`),
      live(() => V(PEN.emp[0], 0.2, penZ0 + 8 * sp + 1.1), () => `bekerja<br>${cnt.emp}`),
      live(() => V(PEN.unemp[0], 0.2, penZ0 + 2 * sp + 1.1), () => `menganggur<br>${cnt.unemp}`, "vec red"),
      live(() => cnt.emp + cnt.unemp ? V((PEN.emp[0] + PEN.unemp[0]) / 2 + 0.6, 1.0, penZ0 - 1.0) : null, () => `angkatan kerja ${cnt.emp + cnt.unemp}`, 'board'),
    );
    ups.push(s => {
      const u = M.U(s, 'labor');
      for (const [b, h] of Object.values(sw)) { b.begin(); h.begin(); }
      cnt = { nilf: 0, emp: 0, unemp: 0 }; crowdN = 0;
      q = smooth(M.LAB.quit[0], M.LAB.quit[1], u);
      for (const p of ppl) {
        const a = smooth(M.LAB.sort[0] + p.d, M.LAB.sort[1] - 0.14 + p.d, u) * (1 - smooth(M.LAB.back[0] + p.d * 0.5, M.LAB.back[1] - 0.07 + p.d * 0.5, u));
        let [tx, tz] = p.to, g = p.g;
        if (p.quit) { const w = smooth(M.LAB.quit[0] + p.d * 0.3, M.LAB.quit[1], u); tx += (p.quitTo[0] - tx) * w; tz += (p.quitTo[1] - tz) * w; if (w > 0.5) g = 'nilf'; }
        const x = p.home[0] + (tx - p.home[0]) * a, z = p.home[1] + (tz - p.home[1]) * a;
        const pal = a > 0.5 ? PAL[g] : 'base', hop = 0.18 * Math.abs(Math.sin(Math.PI * 6 * a)) * (a > 0.02 && a < 0.98 ? 1 : 0);
        sw[pal][0].put(x, 0.29 + hop, z); sw[pal][1].put(x, 0.64 + hop, z);
        if (a > 0.5) cnt[g]++; else crowdN++;
      }
      for (const [b, h] of Object.values(sw)) { b.end(); h.end(); }
    });
  }

  // ---------- 2.3 kinds of unemployment over a cycle, and the natural rate ----------
  {
    const X = ST.types, Y = [0, 8], T = [0, M.TY.years];
    const B = graphBoard(root, { at: [X - 8.4, -3.2, 0], x: T, y: Y, unit: [1.15, 0.8], grid: [1, 1], ticks: [1, 2] });
    const bd = asm('kinds', root, { title: "Friksional dan struktural", sub: "selalu ada: orang di antara dua pekerjaan, serta keterampilan atau lokasi yang tidak cocok dengan pekerjaan" });
    region(B, bd, { pal: 'dark', opacity: 0.4, name: "Friksional" }).set(() => 0, () => M.KIND.fric, T[0], T[1]);
    region(B, bd, { pal: 'dark', opacity: 0.16, name: "Struktural" }).set(() => M.KIND.fric, () => M.NATURAL, T[0], T[1]);
    const nat = asm('natural', root, { title: "Tingkat pengangguran alamiah", sub: "friksional + struktural: tingkat pada kesempatan kerja penuh" });
    setRod(rod(nat, { r: 0.045, pal: 'ink', name: "Tingkat alamiah" }), B.P(T[0], M.NATURAL, 0.04), B.P(T[1], M.NATURAL, 0.04));
    const cy = asm('cyclical', root, { title: "Pengangguran siklis", sub: "di atas tingkat alamiah saat resesi; di bawah nol saat ledakan ekonomi" });
    const up = region(B, cy, { pal: 'red', opacity: 0.42, name: "Siklis, resesi" }), dn = region(B, cy, { pal: 'blue', opacity: 0.42, name: "Di bawah tingkat alamiah" });
    const cv = liveCurve(B, cy, { pal: 'ink', r: 0.04, name: "Tingkat pengangguran" });
    const pt = dot(cy, { r: 0.16, pal: 'red', name: "Sekarang" }); pt.userData.home = null;
    // the rate now, as a stack: frictional, structural, and cyclical on top (or cut out of it, blue)
    const sx = X + 5.0, k = 0.8, y0 = -3.2, W = 1.3, D = 1.2;
    const st = asm('stack', root, { title: "Tingkat pengangguran saat ini", sub: "friksional + struktural + siklis" });
    place(block(st, 'dark', "Friksional"), sx - W / 2, sx + W / 2, y0, y0 + M.KIND.fric * k, 0, D);
    place(block(st, 'base', "Struktural"), sx - W / 2, sx + W / 2, y0 + M.KIND.fric * k, y0 + M.NATURAL * k, 0, D);
    const cb = block(st, 'red', "Siklis"), nb = block(st, 'blue', "Di bawah tingkat alamiah", { opacity: 0.6 });
    let t = 0;
    labels.push(...B.tickLabels({ xName: 'year', yName: "tingkat pengangguran (%)", skipY: [8] }),
      mark('frictional', () => B.P(0.9, M.KIND.fric / 2, 0.1), 'tick'), mark('structural', () => B.P(0.9, (M.KIND.fric + M.NATURAL) / 2, 0.1), 'tick'),
      mark(`tingkat alamiah ${M.NATURAL.toFixed(1)}%`, () => B.P(T[1], M.NATURAL).add(V(0.4, 0.3, 0)), 'board'),
      mark('recession', () => B.P(M.TY.years / 4, 7.3), "vec red"), mark('boom', () => B.P(3 * M.TY.years / 4, 7.3), "vec blue"),
      mark('frictional', () => V(sx - W / 2 - 0.2, y0 + M.KIND.fric * k / 2, D), 'tick'), mark('structural', () => V(sx - W / 2 - 0.2, y0 + (M.KIND.fric + M.NATURAL) * k / 2, D), 'tick'),
      live(() => V(sx + W / 2 + 0.9, y0 + (M.NATURAL + Math.max(M.cyc(t), 0) / 2 + Math.min(M.cyc(t), 0) / 2) * k, D), () => `cyclical ${M.cyc(t) < 0 ? '−' : '+'}${Math.abs(M.cyc(t)).toFixed(1)}`),
      live(() => V(sx, y0 + Math.max(M.urate(t), M.NATURAL) * k + 0.5, D), () => `${M.urate(t).toFixed(1)}%`, 'board'));
    ups.push(s => {
      t = M.tyT(M.U(s, 'types'));
      const tt = Math.max(t, 1e-3);
      up.set(() => M.NATURAL, x => Math.max(M.urate(x), M.NATURAL), 0, tt);
      dn.set(x => Math.min(M.urate(x), M.NATURAL), () => M.NATURAL, 0, tt);
      cv.set(M.urate, 0, tt); cv.visible = t > 0.02;
      putAt(B, pt, t, M.urate(t), 0.12);
      const c = M.cyc(t);
      place(cb, sx - W / 2, sx + W / 2, y0 + M.NATURAL * k, y0 + (M.NATURAL + Math.max(c, 0)) * k, 0, D);
      place(nb, sx - W / 2 - 0.02, sx + W / 2 + 0.02, y0 + (M.NATURAL + Math.min(c, 0)) * k, y0 + M.NATURAL * k, -0.02, D + 0.02);
    });
  }

  // ---------- 2.4 a market basket priced in three years ----------
  {
    const X = ST.cpi, Y0 = -3.4, k = 0.0026, W = 1.7, D = 1.6, xs = [X - 4.4, X - 1.2, X + 2.0];
    lines(root, [X - 7.6, Y0, 0, X + 4.2, Y0, 0], COLOR.axis);
    const keys = ['base', 'year2', 'year3'];
    const cols = keys.map((key, y) => asm(key, root, { title: `Keranjang pada tahun ${y + 1}${y ? '' : " (tahun dasar)"}`, sub: `barang yang sama, pada harga tahun ${y + 1}` }));
    const blocks = cols.map((g, y) => M.BASKET.map((b, i) => block(g, i % 2 ? 'paper' : y ? 'red' : 'blue', b[0])));
    const cum = y => M.BASKET.map((_, i) => M.BASKET.slice(0, i).reduce((s, b) => s + b[1][y], 0));
    const C = [0, 1, 2].map(cum);
    const ref = asm('baseline', root, { title: "Biaya tahun dasar", sub: "patokan: IHK = biaya ÷ biaya tahun dasar × 100" });
    guide(ref, V(xs[0] - W / 2, Y0 + M.COST[0] * k, D + 0.02), V(xs[2] + W / 2 + 0.3, Y0 + M.COST[0] * k, D + 0.02), COLOR.blue);
    let u = 0;
    const g = i => smooth(0.06 + 0.1 * i, 0.15 + 0.1 * i, u) * (1 - smooth(0.92, 0.99, u));
    const done = () => u > 0.5 && u < 0.92;
    labels.push(
      ...M.BASKET.map((b, i) => live(() => g(i) > 0.9 ? V(xs[0] - W / 2 - 0.2, Y0 + (C[0][i] + b[1][0] / 2) * k, D) : null, () => `${b[0]}`, 'tick')),
      ...keys.map((_, y) => mark(`year ${y + 1}`, () => V(xs[y], Y0 - 0.5, D))),
      ...keys.map((_, y) => live(() => done() ? V(xs[y], Y0 + M.COST[y] * k + 0.95, D) : null, () => `$${$n(M.COST[y])}<br>IHK ${M.CPI[y].toFixed(0)}`, y ? "vec red" : "vec blue")),
      mark("keranjang bulanan hipotetis, $", () => V(X - 1.2, Y0 - 1.15, D), 'tick'),
    );
    ups.push(s => {
      u = M.U(s, 'cpi');
      blocks.forEach((list, y) => list.forEach((m, i) => { const a = g(i), yy = Y0 + C[y][i] * k + (1 - a) * 2.5; place(m, xs[y] - W / 2, xs[y] + W / 2, yy, yy + M.BASKET[i][1][y] * k * a, 0, D); }));
    });
  }

  // ---------- 2.5 who gains from unexpected inflation: a loan's real rate as inflation varies ----------
  {
    const X = ST.costs, L = M.LOAN;
    const B = graphBoard(root, { at: [X - 8.2, -1.6, 0], x: [0, 8], y: [-3, 7], unit: [1.0, 0.62], grid: [1, 1], ticks: [1, 1] });
    const ln = asm('rline', root, { title: "Suku bunga riil", sub: `suku bunga riil = suku bunga nominal (${L.i}%) − inflasi aktual` });
    setRod(rod(ln, { r: 0.05, pal: 'ink', name: "Suku bunga riil" }), B.P(0, M.realRate(0), 0.05), B.P(8, M.realRate(8), 0.05));
    const zz = asm('zones', root, { title: "Siapa yang diuntungkan", sub: "inflasi di atas yang diharapkan menguntungkan peminjam; di bawahnya, pemberi pinjaman" });
    region(B, zz, { pal: 'blue', opacity: 0.25, name: "Pemberi pinjaman diuntungkan" }).set(x => M.EXP_REAL, x => M.realRate(x), 0, L.pe);
    region(B, zz, { pal: 'red', opacity: 0.25, name: "Peminjam diuntungkan" }).set(x => M.realRate(x), () => M.EXP_REAL, L.pe, 8);
    setRod(rod(zz, { r: 0.025, pal: 'dark', name: "Suku bunga riil yang diharapkan" }), B.P(0, M.EXP_REAL, 0.03), B.P(8, M.EXP_REAL, 0.03));
    const pt = dot(ln, { r: 0.17, pal: 'red', name: "Inflasi aktual saat ini" }); pt.userData.home = null;
    // the seesaw: lender on the left, borrower on the right; the gainer rises
    const sw = asm('seesaw', root, { title: "Pemberi pinjaman dan peminjam", sub: `pinjaman $${$n(L.amt)} dengan bunga ${L.i}%, diberikan dengan perkiraan inflasi ${L.pe}%` });
    const sx = X + 3.6, sy = -1.2;
    part(sw, new THREE.ConeGeometry(0.6, 1.0, 3), { pal: 'base', pos: [sx, sy, 0.5], name: "Titik tumpu" });
    const plank = new THREE.Group(); plank.position.set(sx, sy + 0.55, 0.5); sw.add(plank);
    part(plank, box(6.0, 0.16, 1.2), { pal: 'paper', name: "Kontrak pinjaman" });
    part(plank, box(1.1, 1.1, 1.1), { pal: 'blue', pos: [-2.4, 0.63, 0], name: "Pemberi pinjaman" });
    part(plank, box(1.1, 1.1, 1.1), { pal: 'red', pos: [2.4, 0.63, 0], name: "Peminjam" });
    let pi = L.pe;
    const tmp = V();
    labels.push(...B.tickLabels({ xName: "inflasi aktual (%)", yName: "suku bunga riil (%)", skipY: [7] }),
      mark(`suku bunga riil yang diharapkan ${M.EXP_REAL}%`, () => B.P(8, M.EXP_REAL).add(V(0.3, 0.3, 0)), 'tick'),
      mark("pemberi pinjaman diuntungkan", () => B.P(1.2, 6.6, 0.1), "vec blue"), mark("peminjam diuntungkan", () => B.P(5.6, 3.0, 0.1), "vec red"),
      live(() => plank.localToWorld(tmp.set(-2.4, 1.6, 0)), () => 'lender', "vec blue"),
      live(() => plank.localToWorld(tmp.set(2.4, 1.6, 0)), () => 'borrower', "vec red"),
      live(() => B.P(pi, M.realRate(pi)).add(V(-0.5, -0.65, 0)), () => `${pi.toFixed(1)}% → riil ${fm1(M.realRate(pi))}%`, "vec red"));
    ups.push(s => {
      pi = M.piAt(M.U(s, 'costs'));
      putAt(B, pt, pi, M.realRate(pi), 0.12);
      plank.rotation.z = 0.07 * (pi - L.pe);
    });
  }

  // ---------- 2.6 nominal and real GDP, year by year; the deflator between them ----------
  {
    const X = ST.real, n = M.YEARS.length;
    const B = graphBoard(root, { at: [X - 6.5, -3.4, 0], x: [0, n + 0.6], y: [0, 1300], unit: [1.9, 0.0054], grid: [0, 100], ticks: [20, 200] });
    const nom = asm('nominal', root, { title: "GDP nominal", sub: "output tahun ini pada harga tahun ini" });
    const rl = asm('realgdp', root, { title: "GDP riil", sub: "output tahun ini pada harga tahun dasar: nominal ÷ deflator × 100" });
    const nb = M.YEARS.map(() => block(nom, 'red', "GDP nominal")), rb = M.YEARS.map(() => block(rl, 'blue', "GDP riil"));
    const by = asm('baseyear', root, { title: "Tahun dasar", sub: "deflator 100: PDB nominal dan riil sama" });
    const b0 = B.P(M.BASE + 1 - 0.5, 0), b1 = B.P(M.BASE + 1 + 0.5, 1300);
    place(block(by, 'dark', "Tahun dasar", { opacity: 0.12 }), b0.x, b1.x, b0.y, b1.y, -0.02, 0.0);
    let st = M.realAt(0);
    const W = 0.32 * B.ux, D = 0.7;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "GDP (miliar $)", skipY: [1200] }),
      ...M.YEARS.map((y, i) => mark(`year ${y}`, () => B.P(i + 1, 0).add(V(0, -0.4, D)))),
      ...M.YEARS.map((y, i) => live(() => st.k > i || (st.k === i && st.v > 0.75) ? B.P(i + 1, Math.max(M.NOM[i], M.REAL[i])).add(V(0, 0.7, D)) : null, () => `deflator ${M.DEFL[i]}`, 'tick')),
      mark("tahun dasar", () => B.P(M.BASE + 1, 1300).add(V(0, 0.25, 0)), 'board'),
      mark('nominal', () => B.P(0.45, 1250), "vec red"), mark('real', () => B.P(0.45, 1170), "vec blue"));
    ups.push(s => {
      st = M.realAt(M.U(s, 'real'));
      const fade = 1 - smooth(0.93, 0.99, M.U(s, 'real'));
      M.YEARS.forEach((_, i) => {
        const v = i < st.k ? 1 : i === st.k ? st.v : 0, a = smooth(0, 0.45, v) * fade, b = smooth(0.5, 0.95, v);
        const p0 = B.P(i + 1 - 0.36, 0), p1 = B.P(i + 1, M.NOM[i] * a), q1 = B.P(i + 1 + 0.36, (M.NOM[i] + (M.REAL[i] - M.NOM[i]) * b) * (b > 0 ? fade : 0));
        place(nb[i], p0.x, p0.x + W, p0.y, p1.y, 0, D);
        place(rb[i], q1.x - W, q1.x, p0.y, q1.y, 0, D);
      });
    });
  }

  // ---------- 2.7 the business cycle: actual output around potential, and unemployment ----------
  {
    const X = ST.cycle, T = [0, M.CY.years];
    const B = graphBoard(root, { at: [X - 7.5, -1.4 - 90 * 0.155, 0], x: T, y: [90, 130], unit: [1.2, 0.155], grid: [1, 5], ticks: [2, 10] });
    const U2 = graphBoard(root, { at: [X - 7.5, -5.6, 0], x: T, y: [0, 8], unit: [1.2, 0.36], grid: [1, 1], ticks: [2, 2] });
    const po = asm('potential', root, { title: "Output potensial", sub: "PDB riil pada kesempatan kerja penuh: tren jangka panjang" });
    setRod(rod(po, { r: 0.04, pal: 'ink', name: "Output potensial" }), B.P(0, M.potential(0), 0.04), B.P(T[1], M.potential(T[1]), 0.04));
    const ac = asm('actual', root, { title: "GDP riil aktual", sub: "naik turun di sekitar potensial: puncak, resesi, lembah, ekspansi" });
    const cv = liveCurve(B, ac, { pal: 'red', r: 0.05, name: "GDP riil" });
    const pt = dot(ac, { r: 0.18, pal: 'red', name: "Sekarang" }); pt.userData.home = null;
    const gp = asm('gaps', root, { title: "Kesenjangan output", sub: "merah: di bawah potensial (resesi); biru: di atasnya (inflasi)" });
    const rg = region(B, gp, { pal: 'red', opacity: 0.3, name: "Kesenjangan resesi" }), ig = region(B, gp, { pal: 'blue', opacity: 0.3, name: "Kesenjangan inflasi" });
    // the recessions, peak to trough, shaded on both boards
    const rc = asm('recessions', root, { title: "Resesi", sub: "dari puncak hingga lembah berikutnya: output riil menurun" });
    for (let i = 0; i + 1 < M.TURNS.length; i++) if (M.TURNS[i].kind === 'peak') for (const [Bd, y0, y1] of [[B, 90, 130], [U2, 0, 8]]) {
      const a = Bd.P(M.TURNS[i].t, y0), b = Bd.P(M.TURNS[i + 1].t, y1); place(block(rc, 'dark', "Resesi", { opacity: 0.14 }), a.x, b.x, a.y, b.y, -0.02, -0.005);
    }
    const ue = asm('unemp', root, { title: "Tingkat pengangguran", sub: "di atas tingkat alamiah saat output di bawah potensial" });
    setRod(rod(ue, { r: 0.03, pal: 'dark', name: "Tingkat alamiah" }), U2.P(0, M.NATURAL, 0.03), U2.P(T[1], M.NATURAL, 0.03));
    const uc = liveCurve(U2, ue, { pal: 'ink', r: 0.04, name: "Tingkat pengangguran" });
    const ud = dot(ue, { r: 0.14, pal: 'ink', name: "Sekarang" }); ud.userData.home = null;
    let t = 0;
    const passed = x => t >= x;
    labels.push(...B.tickLabels({ xName: 'year', yName: "PDB riil", skipY: [130] }), ...U2.tickLabels({ xName: 'year', yName: "pengangguran (%)", skipY: [8] }),
      mark("output potensial", () => B.P(T[1], M.potential(T[1])).add(V(-1.2, 0.45, 0)), 'board'),
      ...M.TURNS.map(p => mark(p.kind, () => passed(p.t) ? B.P(p.t, M.actual(p.t)).add(V(0, p.kind === 'peak' ? 0.45 : -0.45, 0.1)) : null, "vec red")),
      ...M.TURNS.filter(p => p.kind === 'peak').map(p => mark('recession', () => B.P(p.t + 1.17, 128.6), 'tick')),
      mark(`tingkat alamiah ${M.NATURAL.toFixed(0)}%`, () => U2.P(T[1], M.NATURAL).add(V(0.2, 0.3, 0)), 'tick'),
      live(() => B.P(t, M.actual(t)).add(V(0.3, -0.75, 0.1)), () => M.phaseAt(t), 'board'));
    ups.push(s => {
      t = M.cyT(M.U(s, 'cycle'));
      const tt = Math.max(t, 1e-3);
      cv.set(M.actual, 0, tt); uc.set(M.ucyc, 0, tt); cv.visible = uc.visible = t > 0.02;
      rg.set(M.actual, x => Math.max(M.potential(x), M.actual(x)), 0, tt);
      ig.set(M.potential, x => Math.max(M.potential(x), M.actual(x)), 0, tt);
      putAt(B, pt, t, M.actual(t), 0.12); putAt(U2, ud, t, M.ucyc(t), 0.12);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
