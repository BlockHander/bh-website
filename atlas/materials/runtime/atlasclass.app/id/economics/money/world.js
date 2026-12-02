// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for every market; money, reserves and assets as paper blocks standing off it.
// Color code: red is what the page is about (new deposits and money, the bond's price, the real rate, the curve
// that shifts); blue the second quantity (reserves, liquidity, the curve that stays, the rest of M2).
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, setLineThrough, putAt, region, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { chain: 0, assets: 34, bond: 62, real: 90, mstock: 116, tacct: 142, mm: 168, policy: 198, reserves: 232, lf: 260 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const $ = v => '$' + Math.round(v).toLocaleString('en-US');
const pc = (v, n = 1) => (v < -1e-9 ? '−' : '') + (Math.abs(v) * 100).toFixed(n) + '%';
const f2 = v => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(2);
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
// a block moved and sized every frame
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => {
  m.visible = Math.abs(y1 - y0) > 1e-3 && x1 > x0;
  m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(Math.abs(y1 - y0), 1e-3), z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
};
// a vertical line at x on board B, and a horizontal one at y
const vline = (B, m, x, lift = 0.05) => setRod(m, B.P(x, B.y0, lift), B.P(x, B.y1, lift));
const hline = (B, m, y, a = B.x0, b = B.x1, lift = 0.05) => setRod(m, B.P(a, y, lift), B.P(b, y, lift));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 4.4: one bank's loan is the next bank's deposit ----------
  {
    const C = M.CHAIN, D = 0.7;
    const B = board(root, ST.chain - 9.2, -3.6, [0, C.n], [0, 1000], [0.62, 0.0072], [1, 100], [1, 250]);
    const T = board(root, ST.chain + 0.9, -3.6, [0, 2], [0, M.MAXD], [1.5, 0.00072], [0, 1000], [1, 2500]);
    const bk = asm('banks', root, { title: "Rantai bank", sub: `masing-masing menyimpan ${pc(C.rr, 0)} dari setiap simpanan baru dan meminjamkan sisanya` });
    const kept = Array.from({ length: C.n }, (_, k) => block(bk, 'blue', `Bank ${k + 1}: cadangan yang disimpan`));
    const lent = Array.from({ length: C.n }, (_, k) => block(bk, 'red', `Bank ${k + 1}: dipinjamkan`));
    const ln = asm('loan', root, { title: "Sebuah pinjaman, disimpan kembali", sub: "dibelanjakan, lalu disimpan di bank berikutnya" });
    const coin = part(ln, cyl(0.26, 0.09, 32), { pal: 'red', tone: 'hi', name: "Pinjaman", rot: [Math.PI / 2, 0, 0] }); coin.userData.home = null;
    const tt = asm('totals', root, { title: "Total sejauh ini", sub: `simpanan menuju ${$(M.MAXD)}; cadangan menuju ${$(C.d0)}` });
    const td = block(tt, 'red', "Semua simpanan baru"), tr = block(tt, 'blue', "Semua cadangan yang ditahan");
    const lim = rod(tt, { r: 0.02, pal: 'ink', tone: 'mid', name: "Batasnya, $1,000 ÷ rr" }); setRod(lim, T.P(0, M.MAXD, 0.05), T.P(2, M.MAXD, 0.05));
    let n = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "simpanan baru ($)", skipY: [1000] }), mark('bank', () => B.P(C.n / 2, 0).add(V(0, -0.65, 0)), 'axis'), ...T.tickLabels({ xTicks: false, xName: '', yName: "total ($)", skipY: [10000] }),
      ...[1, 4, 8, 12].map(j => ({ cls: 'tick', html: `${j}`, at: () => B.P(j - 0.5, 0).add(V(0, -0.25, 0)) })),
      mark(`${$(C.d0)} × ${M.MULT} = ${$(M.MAXD)}`, () => T.P(0.8, M.MAXD).add(V(0, 0.36, 0)), 'board'),
      live(() => T.P(0.55, M.depSoFar(n)).add(V(0, 0.32, 0.4)), () => $(M.depSoFar(n)), "vec red"),
      live(() => T.P(1.45, C.rr * M.depSoFar(n)).add(V(0, 0.32, 0.4)), () => $(C.rr * M.depSoFar(n)), "vec blue"),
      mark('deposits', () => T.P(0.55, 0).add(V(0, -0.3, 0))), mark('reserves', () => T.P(1.45, 0).add(V(0, -0.3, 0))),
      mark("dipinjamkan", () => B.P(9.6, 900), "vec red"), mark("ditahan sebagai cadangan", () => B.P(9.6, 800), "vec blue"));
    const tmp = V(), a = V(), b = V();
    ups.push(s => {
      n = M.chainN(M.U(s, 'chain'));
      const k = Math.floor(n), p = M.frac(n);
      for (let j = 0; j < C.n; j++) {
        const g = j < k ? 1 : j === k ? M.grow(p) : 0, d = M.dep(j) * g, x0 = B.P(j + 0.14, 0).x, x1 = B.P(j + 0.86, 0).x, y0 = B.P(0, 0).y;
        place(kept[j], x0, x1, y0, y0 + C.rr * d * B.uy, 0, D);
        place(lent[j], x0, x1, y0 + C.rr * d * B.uy, y0 + d * B.uy, 0, D);
      }
      // the loan leaves the top of the bank before and lands on this one
      const fl = M.fly(p);
      coin.visible = k > 0 && k < C.n && fl > 0 && fl < 1;
      if (coin.visible) {
        a.copy(B.P(k - 0.5, M.dep(k - 1), D + 0.3)); b.copy(B.P(k + 0.5, 0, D + 0.3));
        tmp.lerpVectors(a, b, fl); tmp.y += Math.sin(Math.PI * fl) * 0.9; coin.position.copy(tmp);
      }
      const tot = M.depSoFar(n), o = T.P(0, 0);
      place(td, T.P(0.12, 0).x, T.P(0.92, 0).x, o.y, o.y + tot * T.uy, 0, D);
      place(tr, T.P(1.08, 0).x, T.P(1.88, 0).x, o.y, o.y + C.rr * tot * T.uy, 0, D);
    });
  }

  // ---------- 4.1 four assets: liquidity against risk and expected return ----------
  {
    const x0 = ST.assets - 5.4, gap = 3.2, y0 = -3, k = 1.55, D = 0.6;
    part(asm('shelf', root, { title: "Aset keuangan", sub: "sebuah peringkat, bukan data" }), box(13.4, 0.2, 2.2, 0.04), { pal: 'base', tone: 'lo', name: "Rak", pos: [ST.assets, y0 - 0.1, 0] });
    const g = asm('assetbars', root, { title: "Likuiditas dan imbal hasil", sub: "semakin likuid, semakin kecil imbal hasilnya" });
    const liq = M.ASSETS.map(a => block(g, 'blue', `${a.name}: likuiditas`)), ret = M.ASSETS.map(a => block(g, 'red', `${a.name}: risiko dan imbal hasil yang diharapkan`));
    const mk = part(asm('pick', root, { title: "Aset ini", sub: "satu per satu" }), box(2.4, 0.06, 2.0, 0.02), { pal: 'dark', tone: 'mid', name: "Aset ini" }); mk.userData.home = null;
    let at = M.assetsAt(0);
    labels.push(...M.ASSETS.map((a, i) => mark(a.name, () => V(x0 + i * gap, y0 - 0.5, 1))),
      mark('liquidity', () => V(x0 - 0.5, y0 + M.ASSETS[0].liq * k + 0.4, 0.3), "vec blue"),
      mark("risiko dan imbal hasil yang diharapkan", () => V(x0 + 3 * gap + 0.45, y0 + M.ASSETS[3].ret * k + 0.35, 0.3), "vec red"),
      live(() => at.k >= 0 ? V(x0 + at.k * gap, y0 - 0.95, 1) : null, () => at.k >= 0 ? ["uang itu sendiri", "uang, menghasilkan sedikit", "meminjamkan kepada pemerintah", "memiliki sebagian perusahaan"][at.k] : '', "vec grey"));
    ups.push(s => {
      at = M.assetsAt(M.U(s, 'assets'));
      M.ASSETS.forEach((a, i) => {
        const x = x0 + i * gap, z = i === at.k ? 0.5 : 0;
        place(liq[i], x - 0.95, x - 0.05, y0, y0 + a.liq * k * at.grow, z, z + D);
        place(ret[i], x + 0.05, x + 0.95, y0, y0 + a.ret * k * at.grow, z, z + D);
      });
      mk.visible = at.k >= 0; mk.position.set(x0 + Math.max(at.k, 0) * gap, y0 + 0.04, 0.4);
    });
  }

  // ---------- 4.1 a bond's price falls as the interest rate rises: the curve, and a seesaw ----------
  {
    const Bd = M.BOND;
    const B = board(root, ST.bond - 3.6, -0.6, [0, 0.12], [900, 1060], [60, 0.03], [0.01, 10], [0.02, 50]);
    const cv = asm('pricecurve', root, { title: "Harga terhadap suku bunga pasar", sub: `obligasi satu tahun yang membayar ${$(Bd.face + Bd.coupon)}` });
    curve(B, cv, M.bondPrice, 0, 0.12, { pal: 'ink', name: "Harga obligasi" });
    const pt = asm('bondnow', root, { title: "Obligasi saat ini", sub: "harganya pada suku bunga pasar hari ini" });
    const d = dot(pt, { r: 0.16, pal: 'red', name: "Harga sekarang" }); d.userData.home = null;
    const up = guide(pt), across = guide(pt);
    putAt(B, dot(cv, { r: 0.1, pal: 'dark', name: "Diterbitkan pada 5%" }), Bd.coupon / Bd.face, Bd.face, 0.06);
    // the seesaw: rate on the left end, price on the right
    const sw = asm('seesaw', root, { title: "Jungkat-jungkit", sub: "suku bunga naik, harga turun" });
    const px = ST.bond, py = -3.9;
    part(sw, cyl(0.7, 0.9, 3).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', name: "Titik tumpu", pos: [px, py - 0.35, 0] });
    const beam = new THREE.Group(); beam.position.set(px, py + 0.12, 0); sw.add(beam);
    part(beam, box(5.6, 0.14, 0.9, 0.03), { pal: 'paper', tone: 'mid', name: "Balok" });
    part(beam, box(0.9, 0.9, 0.9, 0.05), { pal: 'blue', tone: 'mid', name: "Suku bunga", pos: [-2.3, 0.52, 0] });
    part(beam, box(0.9, 0.9, 0.9, 0.05), { pal: 'red', tone: 'mid', name: "Harga obligasi", pos: [2.3, 0.52, 0] });
    let i = Bd.lo;
    const end = sx => V(sx, 1.3, 0).applyMatrix4(beam.matrixWorld);
    labels.push(...B.tickLabels({ xTicks: false, xName: "suku bunga pasar", yName: "harga obligasi ($)", skipY: [1050] }),
      ...[0.02, 0.04, 0.06, 0.08, 0.1, 0.12].map(x => ({ cls: 'tick', html: pc(x, 0), at: () => B.P(x, 900).add(V(0.12, -0.2, 0)) })),
      mark("diterbitkan: 5%, $1,000", () => B.P(0.05, 1000).add(V(-0.9, -0.4, 0))),
      live(() => B.P(i, M.bondPrice(i)).add(V(0.35, 0.35, 0)), () => `${pc(i)}: ${$(M.bondPrice(i))}`, "vec red"),
      live(() => end(-2.3), () => `rate ${pc(i)}`, "vec blue"), live(() => end(2.3), () => `price ${$(M.bondPrice(i))}`, "vec red"));
    ups.push(s => {
      i = M.bondI(M.U(s, 'bond'));
      const p = M.bondPrice(i);
      putAt(B, d, i, p, 0.1);
      up.set(B.P(i, 900, 0.04), B.P(i, p, 0.04)); across.set(B.P(i, p, 0.04), B.P(0, p, 0.04));
      beam.rotation.z = -(i - 0.06) / 0.04 * 0.22; beam.updateMatrixWorld();
    });
  }

  // ---------- 4.2 the nominal rate, inflation, and what is left: the real rate ----------
  {
    const R = M.REAL;
    const B = board(root, ST.real - 3.6, -1.8, [0, 3], [-0.03, 0.09], [2.1, 52], [0, 0.01], [1, 0.02]);
    const D = 0.6;
    const nb = asm('nominal', root, { title: "Suku bunga nominal", sub: `${pc(R.i, 0)} tertulis dalam perjanjian pinjaman` });
    const nom = block(nb, 'blue', "Suku bunga nominal");
    const ib = asm('inflation', root, { title: "Inflasi", sub: `yang diharapkan ${pc(R.pe, 0)}; yang sebenarnya bervariasi` });
    const inf = block(ib, 'dark', "Inflasi aktual");
    const rb = asm('realrate', root, { title: "Suku bunga riil", sub: "nominal − inflasi" });
    const rl = block(rb, 'red', "Suku bunga riil");
    const ex = rod(rb, { r: 0.02, pal: 'ink', tone: 'mid', name: "Suku bunga riil yang diharapkan" }); setRod(ex, B.P(2.1, M.REAL_EXP, D + 0.02), B.P(2.8, M.REAL_EXP, D + 0.02));
    const pe = rod(ib, { r: 0.02, pal: 'ink', tone: 'mid', name: "Inflasi yang diharapkan" }); setRod(pe, B.P(1.1, R.pe, D + 0.02), B.P(1.8, R.pe, D + 0.02));
    let pi = R.pe;
    const r = () => M.realRate(R.i, pi);
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: 'rate' }).map(L => ({ ...L, html: L.html.replace(/^([−\d.]+)$/, v => `${Math.round(+v.replace('−', '-') * 100)}%`.replace('-', '−')) })),
      mark("nominal <i>i</i>", () => B.P(0.45, -0.03).add(V(0, -0.3, 0))), mark("inflasi <i>π</i>", () => B.P(1.45, -0.03).add(V(0, -0.3, 0))), mark("riil <i>r</i> = <i>i</i> − <i>π</i>", () => B.P(2.45, -0.03).add(V(0, -0.3, 0))),
      mark(`expected ${pc(M.REAL_EXP, 0)}`, () => B.P(2.8, M.REAL_EXP).add(V(0.85, 0, D))), mark(`<i>π</i><sup>e</sup> ${pc(R.pe, 0)}`, () => B.P(1.95, R.pe).add(V(0, 0, D)), "vec grey"),
      live(() => B.P(1.45, Math.max(pi, 0)).add(V(0, 0.3, D)), () => pc(pi), "vec grey"),
      live(() => B.P(2.45, Math.max(r(), 0)).add(V(0, 0.3, D)), () => pc(r()), "vec red"),
      mark(pc(R.i, 0), () => B.P(0.45, R.i).add(V(0, 0.3, D)), "vec blue"),
      live(() => B.P(1.5, 0.09).add(V(0, 1.2, 0)), () => Math.abs(pi - R.pe) < 0.004 ? "sesuai harapan" : pi > R.pe ? "inflasi lebih tinggi dari yang diharapkan: peminjam diuntungkan" : "inflasi lebih rendah dari yang diharapkan: pemberi pinjaman diuntungkan", 'board'));
    ups.push(s => {
      pi = M.realPi(M.U(s, 'real'));
      const o = B.P(0, 0).y, xs = j => [B.P(j + 0.18, 0).x, B.P(j + 0.72, 0).x];
      place(nom, ...xs(0), o, o + R.i * B.uy, 0, D);
      place(inf, ...xs(1), o, o + pi * B.uy, 0, D);
      const v = r(); place(rl, ...xs(2), Math.min(o, o + v * B.uy), Math.max(o, o + v * B.uy), 0, D);
    });
  }

  // ---------- 4.3 M1 and M2 stacked, from the Fed's H.6 ----------
  {
    const S = M.MSTOCK, k = 7.2 / S.m2, y0 = -3.4, W = 2.2, D = 1.2, xa = ST.mstock - 2.2, xb = ST.mstock + 1.6;
    part(asm('mbase', root, { title: "Jumlah uang beredar", sub: `${S.month}, disesuaikan secara musiman` }), box(9, 0.16, 2.6, 0.03), { pal: 'base', tone: 'lo', name: "Basa", pos: [ST.mstock - 0.3, y0 - 0.08, 0] });
    const pieces = [['cur', "Uang kartal"], ['dd', 'Demand deposits'], ['old', "Simpanan likuid lainnya (termasuk tabungan)"]];
    const m1 = asm('m1', root, { title: "M1", sub: "uang kartal dan simpanan likuid" });
    const m1b = pieces.map(([, nm]) => block(m1, 'red', nm));
    const m2 = asm('m2', root, { title: "M2", sub: "M1 ditambah uang kuasi" });
    const m2b = [...pieces.map(([, nm]) => block(m2, 'red', `${nm} (dalam M2)`)), block(m2, 'blue', "Deposito berjangka kecil dan dana pasar uang ritel")];
    const tops = [S.cur, S.cur + S.dd, S.m1, S.m2], bot = j => j ? tops[j - 1] : 0;
    let u = 0;
    labels.push(...pieces.map(([key, nm], j) => mark(`${nm.replace(' (incl. savings)', '<br>(incl. savings)').replace('Demand deposits', 'Demand<br>deposits')}<br>${$(S[key])} miliar`, () => V(xa - W / 2 - 1.8, y0 + (bot(j) + tops[j]) / 2 * k, D / 2))),
      mark(`deposito berjangka kecil,<br>dana pasar uang ritel<br>${$(S.rest)} miliar`, () => V(xb + W / 2 + 1.3, y0 + (S.m1 + S.m2) / 2 * k, D / 2)),
      mark(`M1 ${$(S.m1)} miliar`, () => V(xa, y0 + S.m1 * k + 0.4, 0), "vec red"), mark(`M2 ${$(S.m2)} miliar`, () => V(xb, y0 + S.m2 * k + 0.4, 0), "vec blue"),
      mark(`Federal Reserve H.6, ${S.month}`, () => V(ST.mstock - 0.3, y0 - 0.55, 1.3)));
    // each block falls into place in turn, the stacks hold, then all lift away
    const drop = (m, x, j, t0) => {
      const g = M.ss(t0, t0 + 0.08, u), off = (1 - g) * 3 + M.ss(0.88, 1, u) * 6;
      place(m, x - W / 2, x + W / 2, y0 + bot(j) * k + off, y0 + tops[j] * k + off - 0.02, -D / 2, D / 2);
      m.visible = m.visible && g > 0.01 && u < 0.99;
    };
    ups.push(s => {
      u = M.U(s, 'mstock');
      m1b.forEach((m, j) => drop(m, xa, j, 0.04 + j * 0.1));
      m2b.forEach((m, j) => drop(m, xb, j, 0.36 + j * 0.1));
    });
  }

  // ---------- 4.4 one bank's T-account: a cash deposit, reserves split, the excess lent ----------
  {
    const T = M.TACCT, k = 4.4 / T.dep, y0 = -2.6, D = 0.7, top = 2.6;
    const tf = asm('tframe', root, { title: "Akun T", sub: "aset di kiri, kewajiban di kanan" });
    setRod(rod(tf, { r: 0.03, pal: 'ink', tone: 'mid', name: "Akun T" }), V(ST.tacct - 5.8, top, 0), V(ST.tacct + 5.8, top, 0));
    setRod(rod(tf, { r: 0.03, pal: 'ink', tone: 'mid', name: "Akun T" }), V(ST.tacct, top, 0), V(ST.tacct, y0 - 0.3, 0));
    const xr = ST.tacct - 3.9, xl = ST.tacct - 1.6, xd = ST.tacct + 2.9, w = 1.7;
    const lb = asm('liab', root, { title: "Kewajiban", sub: "apa yang terutang oleh bank: simpanan" });
    const dep = block(lb, 'red', "Simpanan giro");
    const rs = asm('resv', root, { title: "Cadangan", sub: `wajib ${pc(T.rr, 0)}, sisanya kelebihan` });
    const req = block(rs, 'blue', "Cadangan wajib"), exc = block(rs, 'blue', 'Excess reserves');
    const solid = shadeMat('blue'), ghost = shadeMat('blue', { opacity: 0.4 }), loanMat = shadeMat('dark');
    let a = M.tacctAt(0);
    labels.push(mark("Aset", () => V(ST.tacct - 2.9, top + 0.45, 0), 'board'), mark("Kewajiban", () => V(ST.tacct + 2.9, top + 0.45, 0), 'board'),
      live(() => a.show > 0.5 ? V(xd, y0 - 0.45, D) : null, () => `simpanan +${$(T.dep)}`, "vec red"),
      live(() => a.show > 0.5 ? V(xr, y0 - 0.45, D) : null, () => a.lend > 0.5 ? `cadangan +${$(T.req)}` : `cadangan +${$(T.dep)}`, "vec blue"),
      live(() => a.lend > 0.5 ? V(xl, y0 - 0.45, D) : null, () => `pinjaman +${$(T.exc)}`),
      live(() => a.split > 0.5 && a.lend < 0.5 ? V(xr + w / 2 + 1.0, y0 + (T.req + T.dep / 2) * k, D) : null, () => `excess ${$(T.exc)}`, "vec blue"),
      live(() => a.split > 0.5 ? V(xr - w / 2 - 1.7, y0 + T.req * k / 2, D) : null, () => `required ${$(T.req)}`, "vec blue"));
    ups.push(s => {
      a = M.tacctAt(M.U(s, 'tacct'));
      const h = a.show, gap = 0.08 * a.split;
      place(dep, xd - w / 2, xd + w / 2, y0, y0 + T.dep * k * h, 0, D);
      place(req, xr - w / 2, xr + w / 2, y0, y0 + T.req * k * h, 0, D);
      // the excess slides from reserves to loans, down onto the ground line
      const x = xr + (xl - xr) * a.lend, lift = (T.req * k + gap) * (1 - a.lend) + Math.sin(Math.PI * a.lend) * 0.6;
      place(exc, x - w / 2, x + w / 2, y0 + lift, y0 + lift + T.exc * k * h, 0, D);
      exc.material = a.lend > 0.5 ? loanMat : a.split > 0.5 ? ghost : solid;
      exc.userData.part = a.lend > 0.5 ? 'Loans' : 'Excess reserves';
    });
  }

  // ---------- 4.5 the money market: vertical supply, falling demand, the nominal rate between them ----------
  {
    const R = M.MM;
    const B = board(root, ST.mm - 3.4, -3, [0, 10], [0, 10], [0.62, 0.55], [1, 1], [20, 2]);
    const gh = asm('mmghost', root, { title: "Titik awal", sub: `i = ${M.MM_I0}%` });
    const ms0 = rod(gh, { r: 0.02, pal: 'dark', tone: 'lo', name: "Penawaran uang sebelum" }); vline(B, ms0, R.q0, 0.03);
    curve(B, gh, q => M.md(q), 0, 10, { r: 0.02, pal: 'dark', tone: 'lo', name: "Permintaan uang sebelum", lift: 0.02 });
    const sp = asm('ms', root, { title: "Penawaran uang", sub: "ditetapkan oleh bank sentral: vertikal" });
    const ms = rod(sp, { r: 0.045, pal: 'red', name: "Penawaran uang" });
    const dm = asm('md', root, { title: "Permintaan uang", sub: "transaksi dan aset; turun saat i naik" });
    const mdc = liveCurve(B, dm, { pal: 'blue', r: 0.04, name: "Permintaan uang" });
    const eq = asm('mmeq', root, { title: "Kesetimbangan", sub: "suku bunga nominal" });
    const d = dot(eq, { r: 0.16, pal: 'ink', name: "Kesetimbangan" }); d.userData.home = null;
    const across = guide(eq), down = guide(eq);
    let q = R.q0, sd = 0, i = M.MM_I0;
    labels.push(...B.tickLabels({ xTicks: false, xName: "jumlah uang", yName: "suku bunga nominal (%)", skipY: [10] }),
      live(() => B.P(q, 10).add(V(0, 0.3, 0)), () => "<i>MS</i>", "vec red"), live(() => B.P(Math.min(10, 9.6), M.md(9.6, sd)).add(V(0.15, 0.3, 0)), () => "<i>MD</i>", "vec blue"),
      live(() => B.P(0, i).add(V(-0.75, 0.25, 0)), () => `${i.toFixed(2)}%`, "vec grey"));
    ups.push((s, look) => {
      const u = M.U(s, 'mm'), m = look.md || 0, sh = R.sh * M.mmShift(u);
      q = R.q0 + sh * (1 - m); sd = sh * m; i = M.md(q, sd);
      vline(B, ms, q); mdc.set(x => M.md(x, sd), 0, 10);
      putAt(B, d, q, i, 0.1); across.set(B.P(q, i, 0.04), B.P(0, i, 0.04)); down.set(B.P(q, i, 0.04), B.P(q, 0, 0.04));
    });
  }

  // ---------- 4.6 the policy chain: money market → investment → aggregate demand ----------
  {
    // the two rate graphs side by side on one rate scale, aggregate demand below them
    const R = M.MM, uy = 0.44;
    const A = board(root, ST.policy - 5.4, 0.7, [0, 10], [0, 10], [0.44, uy], [1, 1], [20, 2]);
    const I = board(root, ST.policy + 0.9, 0.7, [0, 20], [0, 10], [0.22, uy], [2, 1], [5, 2]);
    const G = board(root, ST.policy - 2.25, -5.4, [85, 115], [85, 115], [0.15, 0.15], [5, 5], [50, 50]);
    const mm = asm('pmm', root, { title: "Pasar uang", sub: "The Fed membeli obligasi: MS bergeser ke kanan" });
    curve(A, mm, q => M.md(q), 0, 10, { r: 0.035, pal: 'blue', name: "Permintaan uang" });
    const ms = rod(mm, { r: 0.04, pal: 'red', name: "Penawaran uang" }), msg = rod(mm, { r: 0.02, pal: 'dark', tone: 'lo', name: "Penawaran uang sebelum" }); vline(A, msg, R.q0, 0.03);
    const e1 = dot(mm, { r: 0.13, pal: 'ink', name: "Suku bunga" }); e1.userData.home = null;
    const id = asm('pinv', root, { title: "Permintaan investasi", sub: "suku bunga lebih rendah: lebih banyak proyek menguntungkan" });
    // I = a − b·i, from where it meets the rate axis to where it meets the investment axis
    setRod(rod(id, { r: 0.035, pal: 'blue', name: "Permintaan investasi" }), I.P(0, M.ID.a / M.ID.b, 0.05), I.P(M.ID.a, 0, 0.05));
    const e2 = dot(id, { r: 0.13, pal: 'red', name: "Investasi" }); e2.userData.home = null;
    const ad = asm('pad', root, { title: "Permintaan agregat", sub: "investasi lebih banyak: AD bergeser ke kanan" });
    const sras = rod(ad, { r: 0.03, pal: 'ink', name: "SRAS" }); setLineThrough(G, sras, 100, 100, M.AS.k);
    const lras = rod(ad, { r: 0.025, pal: 'dark', name: "LRAS" }); vline(G, lras, M.AS.yf);
    const adl = rod(ad, { r: 0.04, pal: 'red', name: "AD" }), ad0 = rod(ad, { r: 0.02, pal: 'dark', tone: 'lo', name: "AD sebelum" });
    setLineThrough(G, ad0, 100 + M.AS.s0, 100, -1, G.x0, G.x1, 0.03);
    const e3 = dot(ad, { r: 0.13, pal: 'ink', name: "Kesetimbangan" }); e3.userData.home = null;
    const ga = guide(root), gi = guide(root);
    let st = M.policyAt(0), i = M.MM_I0;
    labels.push(...A.tickLabels({ xTicks: false, xName: 'money', yName: "<i>i</i> (%)", skipY: [10] }), ...I.tickLabels({ xName: 'investment', yName: "<i>i</i> (%)", skipY: [10] }),
      mark("<i>PL</i>", () => G.P(85, 115).add(V(0.25, 0.15, 0)), 'axis'), mark("PDB riil", () => G.P(115, 85).add(V(0.3, 0.22, 0)), 'axis'),
      mark("<i>MD</i>", () => A.P(9.4, M.md(9.4)).add(V(0.1, 0.3, 0)), "vec blue"), live(() => A.P(R.q0 + R.sh * st.ms, 10).add(V(0, 0.3, 0)), () => "<i>MS</i>", "vec red"),
      mark("<i>ID</i>", () => I.P(M.inv(7), 7).add(V(0.35, 0, 0)), "vec blue"), mark("<i>SRAS</i>", () => G.P(112, 100 + M.AS.k * 12).add(V(0.1, 0.3, 0))),
      mark("<i>LRAS</i>", () => G.P(100, 115).add(V(0, 0.3, 0))), live(() => G.P(88 + M.AS.s0 * (1 - st.ad), 112).add(V(0.5, 0, 0)), () => "<i>AD</i>", "vec red"),
      mark('→', () => V(ST.policy + 0.1, 5.3, 0), 'board'), mark('↓', () => V(ST.policy + 3.1, -0.7, 0), 'board'),
      live(() => I.P(M.inv(i), i).add(V(0.3, 0.35, 0)), () => `<i>I</i> = ${(M.inv(i)).toFixed(1)}`, "vec red"));
    ups.push(s => {
      st = M.policyAt(M.U(s, 'policy'));
      const q = R.q0 + R.sh * st.ms; i = M.md(q);
      const iv = M.MM_I0 + (M.md(R.q0 + R.sh) - M.MM_I0) * st.inv;   // investment follows the rate a beat later
      vline(A, ms, q); putAt(A, e1, q, i, 0.1);
      putAt(I, e2, M.inv(iv), iv, 0.1); i = iv;
      ga.set(A.P(q, M.md(q), 0.04), I.P(0, M.md(q), 0.04)); gi.set(I.P(0, iv, 0.04), I.P(M.inv(iv), iv, 0.04));
      const sAd = M.AS.s0 * (1 - st.ad), y = M.eqY(sAd);
      setLineThrough(G, adl, 100 + sAd, 100, -1); putAt(G, e3, y, M.srasP(y), 0.1);
    });
  }

  // ---------- 4.6 the market for reserves: scarce (supply on the slope) and ample (supply on the flat) ----------
  {
    const R = M.RS;
    const B = board(root, ST.reserves - 4.2, -2.8, [0, 10], [0, 6], [0.66, 0.85], [1, 0.5], [20, 1]);
    const dg = asm('rdemand', root, { title: "Permintaan cadangan", sub: "datar pada tingkat IORB saat cadangan melimpah" });
    const dc = liveCurve(B, dg, { pal: 'blue', r: 0.04, name: "Permintaan cadangan" });
    const d0 = liveCurve(B, dg, { pal: 'dark', r: 0.018, tone: 'lo', name: "Permintaan sebelum pemangkasan", lift: 0.02 }); d0.set(q => M.rd(q), 0, 10);
    const sg = asm('rsupply', root, { title: "Penawaran cadangan", sub: "ditetapkan oleh pembelian dan penjualan surat berharga oleh The Fed" });
    const sl = rod(sg, { r: 0.045, pal: 'red', name: "Penawaran cadangan" });
    const ad = asm('admin', root, { title: "Suku bunga administratif", sub: "IORB, dan suku bunga ON RRP sebagai batas bawah" });
    const band = region(B, ad, { pal: 'blue', opacity: 0.12, name: "Kisaran target" });
    const rrp = rod(ad, { r: 0.02, pal: 'blue', tone: 'mid', name: "Suku bunga ON RRP" });
    const eq = asm('ffr', root, { title: "Suku bunga dana federal", sub: "titik pertemuan penawaran dan permintaan" });
    const d = dot(eq, { r: 0.16, pal: 'ink', name: "Suku bunga dana federal" }); d.userData.home = null;
    const across = guide(eq);
    let a = 0, st = M.reservesAt(0, 0);
    labels.push(...B.tickLabels({ xTicks: false, xName: "jumlah cadangan", yName: "suku bunga dana federal (%)", skipY: [6] }),
      live(() => B.P(st.q, 6).add(V(0, 0.3, 0)), () => "<i>S</i>", "vec red"), mark("<i>D</i>", () => B.P(0.6, M.rd(0.6)).add(V(0.35, 0.25, 0)), "vec blue"),
      live(() => B.P(10, st.iorb).add(V(0.55, a > 0.5 ? 0.3 : 0.15, 0)), () => 'IORB', "vec blue"),
      live(() => a > 0.5 ? B.P(10, R.rrp - st.cut).add(V(0.7, -0.3, 0)) : null, () => "ON RRP", "vec blue"),
      live(() => B.P(0, st.r).add(V(-0.75, 0.25, 0)), () => `${st.r.toFixed(2)}%`, "vec grey"),
      live(() => B.P(5, 6).add(V(0, 0.75, 0)), () => a > 0.5 ? "cadangan melimpah" : "cadangan terbatas", 'board'));
    ups.push((s, look) => {
      a = look.ample || 0;
      st = M.reservesAt(M.U(s, 'reserves'), a);
      dc.set(q => M.rd(q, st.iorb), 0, 10); d0.visible = st.cut > 0.01;
      vline(B, sl, st.q); putAt(B, d, st.q, st.r, 0.1); across.set(B.P(st.q, st.r, 0.04), B.P(0, st.r, 0.04));
      band.set(() => R.rrp - st.cut, () => R.top - st.cut, 0, 10); band.visible = a > 0.5;
      hline(B, rrp, R.rrp - st.cut, 0, 10, 0.03); rrp.visible = a > 0.5;
    });
  }

  // ---------- 4.7 loanable funds: a deficit raises demand, the real rate, and crowds out private borrowing ----------
  {
    const L = M.LF;
    const B = board(root, ST.lf - 3.6, -3, [0, 10], [0, 10], [0.62, 0.55], [1, 1], [20, 2]);
    const sp = asm('lfs', root, { title: "Penawaran dana pinjaman", sub: "tabungan: rumah tangga, perusahaan, surplus pemerintah, pihak asing" });
    curve(B, sp, M.lfS, 0, 10, { pal: 'blue', r: 0.04, name: "Penawaran (tabungan)" });
    const dm = asm('lfd', root, { title: "Permintaan dana pinjaman", sub: "pinjaman: investasi perusahaan, dan defisit pemerintah" });
    const dc = liveCurve(B, dm, { pal: 'red', r: 0.04, name: "Permintaan (peminjaman)" });
    curve(B, dm, q => M.lfD(q), 0, 10, { pal: 'dark', r: 0.018, tone: 'lo', name: "Permintaan sebelum defisit", lift: 0.02 });
    const eq = asm('lfeq', root, { title: "Kesetimbangan", sub: "suku bunga riil" });
    const d = dot(eq, { r: 0.16, pal: 'ink', name: "Kesetimbangan" }); d.userData.home = null;
    const across = guide(eq), down = guide(eq);
    const co = asm('crowd', root, { title: "Efek pengusiran (crowding out)", sub: "pinjaman swasta yang hilang akibat suku bunga yang lebih tinggi" });
    const span = block(co, 'red', "Peminjaman swasta yang tergeser", { opacity: 0.55 });
    const pd = dot(co, { r: 0.11, pal: 'red', name: "Peminjaman swasta pada suku bunga baru" }); pd.userData.home = null;
    let sh = 0, e = M.LF0;
    labels.push(...B.tickLabels({ xTicks: false, xName: "jumlah dana pinjaman", yName: "suku bunga riil (%)", skipY: [10] }),
      mark("<i>S</i>", () => B.P(9.4, M.lfS(9.4) > 10 ? 10 : M.lfS(9.4)).add(V(0.3, 0, 0)), "vec blue"),
      live(() => B.P(9.4, M.lfD(9.4, sh)).add(V(0.2, 0.3, 0)), () => "<i>D</i>", "vec red"),
      live(() => B.P(0, e.r).add(V(-0.75, 0.25, 0)), () => `${e.r.toFixed(2)}%`, "vec grey"),
      live(() => sh > 0.5 * L.def ? B.P((M.LF_PRIV + M.LF0.q) / 2, 0).add(V(0, -0.5, 0)) : null, () => "tergeser (crowding out)", "vec red"));
    ups.push(s => {
      sh = L.def * M.lfShift(M.U(s, 'lf'));
      e = M.lfEq(sh);
      dc.set(q => M.lfD(q, sh), 0, 10);
      putAt(B, d, e.q, e.r, 0.1); across.set(B.P(e.q, e.r, 0.04), B.P(0, e.r, 0.04)); down.set(B.P(e.q, e.r, 0.04), B.P(e.q, 0, 0.04));
      // private borrowing at the current rate, read off the old demand: the gap from where it was
      const priv = (L.d0 - e.r) / L.db, a = B.P(priv, 0), b = B.P(M.LF0.q, 0);
      place(span, a.x, b.x, a.y + 0.02, a.y + 0.32, 0.02, 0.2);
      putAt(B, pd, priv, e.r, 0.1); pd.visible = sh > 0.05;
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
