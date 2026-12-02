// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Bits are tiles that turn over (a paper face for 0, a red face for 1); memory cells and list slots are paper boxes
// holding values; programs run on the figure with the running line lit red.
// Color code: red is what the page is about (a 1 bit, the value being read or moved, the stored approximation, the line
// running); blue the second quantity (what remains to convert, the true signal, the second colour, the most so far).
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, curve, dot, rod, setRod, putAt, bars, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat, arrow, setArrow } from '../engine/parts.js';
import { codeLabels } from '../cs.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { count: 0, abstr: 30, b2d: 60, d2b: 90, double: 120, limits: 150, sample: 180, rle: 210, lossy: 240, corr: 270, meta: 300, clean: 330, bias: 360, filter: 390, chart: 420 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// one place, two looks: label b (its class) while cond() holds, else label a
const either = (at, cond, a, b, ca = 'val', cb = "val 紅色") => [{ cls: ca, html: '', at: () => cond() ? null : at(), text: a }, { cls: cb, html: '', at: () => cond() ? at() : null, text: b }];
const sup = n => `2<sup>${n}</sup>`;
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block moved and sized every frame
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
// a bit tile: a paper face (0) and a red face (1) back to back; set(f) turns it over, 0 → 1
function tile(parent, name, s = 0.9, pos = [0, 0, 0]) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  part(g, box(s, s, 0.12, 0.04), { pal: 'paper', tone: 'mid', name: `${name}：0 面`, pos: [0, 0, 0.065], ex: [0, 0, 0.35] });
  part(g, box(s, s, 0.12, 0.04), { pal: 'red', tone: 'mid', name: `${name}：1 面`, pos: [0, 0, -0.065], ex: [0, 0, -0.35] });
  g.set = f => { g.rotation.x = Math.PI * f; };
  return g;
}
// a paper cell (memory, list slot, table cell)
const cell = (parent, name, w, h, pos, pal = 'paper', d = 0.3) => part(parent, box(w, h, d, 0.04), { pal, tone: 'mid', name, pos });
const lerp = (a, b, t) => a + (b - a) * t;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a byte counting, place values above, the decimal value read out ----------
  {
    const X = ST.count, pitch = 1.2, x = i => X - 4.2 + i * pitch, y = 0.6;
    part(asm('rail', root, { title: "位值", sub: "每個位置的值是它右邊那一位的兩倍" }), box(10.2, 0.16, 1.4, 0.04), { pal: 'base', tone: 'lo', name: "梯邊", pos: [X, y - 0.62, 0] });
    const tl = asm('tiles', root, { title: "八個位元：一個位元組", sub: "每個方塊是 0 或 1" });
    const T = M.PV(8).map((pv, i) => tile(tl, `${pv} 的位元`, 0.9, [x(i), y, 0]));
    const vc = asm('value', root, { title: "十進位值", sub: "同樣的位元當作數字時的意義" });
    cell(vc, "十進位讀數", 3.4, 1.0, [X, y - 2.4, 0], 'paper', 0.24);
    let st = M.countAt(0);
    labels.push(...M.PV(8).map((pv, i) => mark(`${pv}`, () => V(x(i), y + 0.85, 0))),
      ...M.PV(8).map((_, i) => mark(sup(7 - i), () => V(x(i), y + 1.35, 0), 'tick')),
      ...M.PV(8).map((_, i) => live(() => V(x(i), y - 1.05, 0.3), () => `${M.bit(st.v, 7 - i)}`, 'val')),
      live(() => V(X, y - 2.4, 0.3), () => `${M.toBin(st.v, 8)} = ${st.v}`, "vec red"));
    ups.push(s => { st = M.countAt(M.U(s, 'count')); T.forEach((t, i) => t.set(st.flip[7 - i])); });
  }

  // ---------- 2.1 one byte, read as a number, a character, a colour ----------
  {
    const X = ST.abstr, pitch = 0.95, x = i => X - 3.33 + i * pitch, y = 2.0;
    const bg = asm('byte', root, { title: "一個位元組", sub: `${M.BYTE.bits}：八個位元，本身沒有意義` });
    M.PV(8).forEach((pv, i) => tile(bg, `${pv} 的位元`, 0.75, [x(i), y, 0]).set(+M.BYTE.bits[i]));
    const cx = [-3.6, 0, 3.6].map(d => X + d), cy = -1.6;
    const keys = [['asnum', "當作數字", "二進位位值"], ['aschar', "當作字元", "ASCII 與 Unicode 編碼"], ['ascol', "當作顏色", "從 0 到 255 的亮度"]];
    const cards = keys.map(([k, title, sub], j) => { const g = asm(k, root, { title, sub }); const c = cell(g, `${title}：卡片`, 2.8, 2.4, [cx[j], cy, 0], 'paper', 0.2); c.userData.home = null; return { g, c }; });
    // the colour card's swatch: the byte as a grey level
    const grey = shadeMat('paper').clone(), gv = M.BYTE.v / 255;
    grey.uniforms.uTop.value.setScalar(gv * 1.25).convertSRGBToLinear(); grey.uniforms.uLight.value.setScalar(gv).convertSRGBToLinear(); grey.uniforms.uDark.value.setScalar(gv * 0.8).convertSRGBToLinear();
    const sw = part(cards[2].g, box(1.3, 1.0, 0.16, 0.03), { name: "色票：亮度 65（最大 255）", mat: grey }); sw.userData.home = null;
    const ar = arrow(root, 'red', { name: "讀取位元組" });
    let a = M.abstrAt(0);
    const top = j => V(cx[j], cy + 1.2 + (j === a.k ? a.up * 0.6 : 0), j === a.k ? a.up * 0.6 : 0);
    labels.push(...M.PV(8).map((_, i) => mark(M.BYTE.bits[i], () => V(x(i), y - 0.75, 0.3), 'val')),
      mark("8 位元 = 1 位元組", () => V(X + 4.4, y, 0), 'board'),
      ...keys.map(([, t], j) => live(() => top(j).add(V(0, -0.45, 0.15)), () => t.replace('As a ', 'a '), 'mark')),
      live(() => top(0).add(V(0, -1.3, 0.2)), () => `${M.BYTE.v}`, "vec red"),
      live(() => top(1).add(V(0, -1.3, 0.2)), () => M.BYTE.char, "vec red"),
      live(() => top(2).add(V(0, -2.15, 0.2)), () => `灰階 ${M.BYTE.v} / 255`, 'mark'));
    ups.push(s => {
      a = M.abstrAt(M.U(s, 'abstr'));
      cards.forEach(({ c }, j) => { const t = top(j); c.position.set(cx[j], t.y - 1.2, t.z); if (j === 2) sw.position.set(cx[j], t.y - 1.3, t.z + 0.12); });
      const tip = top(a.k).add(V(0, 0.1, 0)), from = V(X, y - 1.1, 0.2);
      setArrow(ar, from, tip.sub(from), a.up);
    });
  }

  // ---------- 2.1 binary to decimal: read left to right, each 1 drops its place value into the sum ----------
  {
    const X = ST.b2d, pitch = 1.1, x = i => X - 3.85 + i * pitch, y = 1.4, B = M.B2D;
    const tg = asm('b2dbits', root, { title: "二進位數", sub: `${B.bits}` });
    M.PV(8).forEach((pv, i) => tile(tg, `${pv} 的位元`, 0.85, [x(i), y, 0]).set(+B.bits[i]));
    const rd = asm('reader', root, { title: "讀取一個位置", sub: "位元 × 位值" });
    const fr = block(rd, 'dark', "讀者", { opacity: 0.35 });
    const sg = asm('b2dsum', root, { title: "總和", sub: "各個 1 位元的位值" });
    const slot = k => V(X - 3.6 + k * 1.8, -1.6, 0);
    const tok = B.terms.map(pv => { const m = cell(sg, `位值 ${pv}`, 1.1, 0.6, [0, 0, 0], 'paper', 0.2); m.userData.home = null; return m; });
    const idx = PVi => M.PV(8).indexOf(PVi);
    let sc = M.scanAt(0);
    // where term k is: still in its tile, falling, or in its slot
    const tokAt = k => { const i = idx(B.terms[k]), f = sc.i > i ? 1 : sc.i === i ? M.smooth((sc.p - 0.25) / 0.5) : 0, a = V(x(i), y, 0.2), b = slot(k);
      return { f, p: a.lerp(b, f).add(V(0, Math.sin(Math.PI * f) * 0.5, 0)) }; };
    labels.push(...M.PV(8).map((pv, i) => mark(`${pv}`, () => V(x(i), y + 0.8, 0))), ...M.PV(8).map((_, i) => mark(sup(7 - i), () => V(x(i), y + 1.3, 0), 'tick')),
      ...M.PV(8).map((_, i) => mark(B.bits[i], () => V(x(i), y - 0.8, 0.3), 'val')),
      ...B.terms.map((pv, k) => live(() => { const t = tokAt(k); return t.f > 0.02 && sc.show > 0.5 ? t.p.add(V(0, 0, 0.2)) : null; }, () => `${pv}`, "val 紅色")),
      ...B.terms.slice(1).map((_, k) => live(() => tokAt(k + 1).f > 0.98 && sc.show > 0.5 ? slot(k + 1).add(V(-0.9, 0, 0.2)) : null, () => '+', 'val')),
      live(() => sc.show > 0.5 ? V(X, -2.8, 0.2) : null, () => `= ${M.b2dSum(sc.i, sc.p)}`, "vec red"),
      live(() => sc.i >= 0 && sc.i < 8 ? V(x(sc.i), y - 1.35, 0.3) : null, () => `${B.bits[sc.i]} × ${M.PV(8)[sc.i]}`, 'mark'));
    ups.push(s => {
      sc = M.scanAt(M.U(s, 'b2d'));
      const i = Math.min(Math.max(sc.i, 0), 7), on = sc.i >= 0 && sc.i < 8;
      fr.visible = on; fr.scale.set(1.0, 1.0 + 0.9, 0.1); fr.position.set(x(i), y - 0.3, -0.12);
      tok.forEach((m, k) => { const t = tokAt(k); m.visible = t.f > 0.02 && sc.show > 0.5; m.position.copy(t.p); });
    });
  }

  // ---------- 2.1 decimal to binary: the largest place value that fits, taken from what remains ----------
  {
    const X = ST.d2b, pitch = 1.1, x = i => X - 3.85 + i * pitch, y = 1.4, D = M.D2B, k = 8 / D.v, by = -1.9;
    const tg = asm('d2bbits', root, { title: "二進位數", sub: `${D.v} 變成 ${D.bits}` });
    const T = M.PV(8).map((pv, i) => tile(tg, `${pv} 的位元`, 0.85, [x(i), y, 0]));
    const rg = asm('d2brem', root, { title: "剩下的部分", sub: `從 ${D.v} 開始；每個 1 都減掉它的位值` });
    const rem = block(rg, 'blue', "剩餘的值"), chunk = block(rg, 'red', "減掉的位值");
    let sc = M.scanAt(0);
    labels.push(...M.PV(8).map((pv, i) => mark(`${pv}`, () => V(x(i), y + 0.8, 0))), ...M.PV(8).map((_, i) => mark(sup(7 - i), () => V(x(i), y + 1.3, 0), 'tick')),
      ...M.PV(8).map((_, i) => live(() => V(x(i), y - 0.8, 0.3), () => `${sc.i > i || (sc.i === i && sc.p > 0.6) ? +D.steps[i].fits : '·'}`, 'val')),
      live(() => sc.i >= 0 && sc.i < 8 ? V(x(sc.i), y + 1.85, 0) : null, () => { const st = D.steps[sc.i]; return `${st.pv} ${st.fits ? '≤' : '>'} ${st.rem}: ${st.fits ? '1' : '0'}`; }, "vec red"),
      live(() => V(X - 4 + M.d2bRem(sc.i, sc.p) * k + 0.5, by, 0.3), () => `${M.d2bRem(sc.i, sc.p)} left`, "vec blue"),
      mark(`${D.v}`, () => V(X - 4, by - 0.75, 0), 'tick'));
    ups.push(s => {
      sc = M.scanAt(M.U(s, 'd2b'));
      T.forEach((t, i) => t.set(D.steps[i].fits ? (sc.i > i ? 1 : sc.i === i ? M.smooth((sc.p - 0.6) / 0.3) : 0) : 0));
      const r = M.d2bRem(sc.i, sc.p), x0 = X - 4;
      rem.visible = r > 0; rem.scale.set(Math.max(r * k, 1e-3), 0.6, 0.6); rem.position.set(x0 + r * k / 2, by, 0);
      // a 1: its place value breaks off the end of the bar and rises into the tile
      const st = sc.i >= 0 && sc.i < 8 ? D.steps[sc.i] : null, f = st && st.fits ? M.smooth((sc.p - 0.1) / 0.5) : -1;
      chunk.visible = f >= 0 && f < 1 && sc.show > 0.5;
      if (chunk.visible) { const w = st.pv * k * (1 - f) + 0.85 * f, a = V(x0 + st.after * k + st.pv * k / 2, by, 0), b = V(x(sc.i), y, 0.3);
        chunk.scale.set(w, 0.6 + 0.25 * f, 0.6); chunk.position.copy(a.lerp(b, f)); }
    });
  }

  // ---------- 2.1 n bits, 2ⁿ patterns: each column is the one before, twice, with a 0 and then a 1 in front ----------
  {
    const X = ST.double, s = 0.34, pitch = 0.4, top = 3.1, colX = [X - 5.0, X - 3.2, X - 0.7, X + 2.6];
    const g = asm('patterns', root, { title: "n 位元的所有型樣", sub: "多一個位元，數量就加倍" });
    const geo = box(s, s, s * 0.6, 0.03);
    // column n, row r, bit b (0 = leftmost): its mesh
    const cols = [1, 2, 3, 4].map(n => M.patterns(n).map((p, r) => [...p].map((c, b) => { const m = part(g, geo, { pal: c === '1' ? 'red' : 'paper', tone: 'mid', name: `${n} 位元型樣 ${p}` }); m.userData.home = null; return m; })));
    const pos = (n, r, b) => V(colX[n - 1] + b * pitch, top - r * pitch, 0);
    let st = [1, 2, 3, 4].map(n => M.doubleAt(0, n));
    labels.push(...[1, 2, 3, 4].map(n => live(() => st[n - 1].g > 0.6 && st[n - 1].out < 0.5 ? V(colX[n - 1] + (n - 1) * pitch / 2, top - 2 ** n * pitch - 0.1, 0.2) : null,
      () => n > 1 ? `${n} bits: ${M.VALUES(n)}` : `1 位元: ${M.VALUES(1)}`, n === 4 ? "vec red" : 'mark')),
      mark(`8 位元：${M.VALUES(8)} 種型樣`, () => V(X - 2.4, -4.0, 0), 'board'));
    ups.push(sv => {
      const u = M.U(sv, 'double'); st = [1, 2, 3, 4].map(n => M.doubleAt(u, n));
      cols.forEach((rows, n0) => { const n = n0 + 1, { g: gg, out } = st[n0], h = 2 ** (n - 1);
        rows.forEach((bitsM, r) => bitsM.forEach((m, b) => {
          m.visible = gg > 0.001 && out < 0.999; const sc = 1 - out;
          if (n === 1) { m.position.copy(pos(1, r, 0)); m.scale.setScalar(Math.max(gg, 1e-3) * sc); return; }
          if (b === 0) {   // the new leading bit drops in
            const f = M.smooth((gg - 0.5) / 0.5); m.position.copy(pos(n, r, 0)).add(V(-0.6 * (1 - f), 0.8 * (1 - f), 0)); m.scale.setScalar(Math.max(f, 1e-3) * sc); return; }
          // the rest: a copy of row r mod h of the column before slides over
          const f = M.smooth(gg / 0.6), a = pos(n - 1, r % h, b - 1), z = pos(n, r, b);
          m.position.copy(a.lerp(z, f)); m.scale.setScalar(sc);
        })); });
    });
  }

  // ---------- 2.1 the limits of fixed bits: a 4-bit counter overflows; a 3-bit fraction rounds ----------
  {
    const X = ST.limits, R = M.REG, pitch = 1.1, x = i => X - 1.4 + i * pitch, y = 2.0;
    const rg = asm('reg', root, { title: "4 位元計數器", sub: `可存 0 到 ${R.max}` });
    const T = M.PV(4).map((pv, i) => tile(rg, `${pv} 的位元`, 0.85, [x(i), y, 0]));
    const gh = asm('nobit', root, { title: "沒有第五個位元", sub: "進位無處可去" });
    cell(gh, "缺少 16 的位", 0.85, 0.85, [x(-1), y, 0], 'dark', 0.12).material = shadeMat('dark', { opacity: 0.18 });
    const ball = dot(gh, { r: 0.2, pal: 'red', name: "遺失的進位" }); ball.userData.home = null;
    // the number line: values with 3 fraction bits are the multiples of 1/8
    const L0 = X - 4.5, L1 = X + 4.5, ly = -2.0, lx = v => lerp(L0, L1, v);
    const ln = asm('fline', root, { title: "3 個小數位元能存放的值", sub: `間隔為 1/${2 ** M.FRAC.bits} = ${M.FRAC.q}` });
    setRod(rod(ln, { r: 0.03, pal: 'ink', tone: 'mid', name: "數線" }), V(L0, ly, 0), V(L1, ly, 0));
    for (let k = 0; k <= 2 ** M.FRAC.bits; k++) part(ln, box(0.06, 0.4, 0.06, 0.01), { pal: 'ink', tone: 'mid', name: `可表示的 ${k}/8`, pos: [lx(k * M.FRAC.q), ly, 0] });
    const tv = asm('ftrue', root, { title: "真值", sub: "任何實數" });
    const td = dot(tv, { r: 0.16, pal: 'blue', name: "真值" }); td.userData.home = null;
    const sv = asm('fstored', root, { title: "儲存的值", sub: "位元能存放的最接近的值" });
    const sd = dot(sv, { r: 0.19, pal: 'red', name: "儲存的值" }); sd.userData.home = null;
    const er = rod(sv, { r: 0.05, pal: 'red', tone: 'hi', name: "捨入誤差" });
    let r = M.regAt(0), xv = M.fracX(0);
    const flip = i => { const j = 3 - i, prev = r.v ? r.v - 1 : R.max; return M.bit(prev, j) + (M.bit(r.v, j) - M.bit(prev, j)) * M.smooth((r.p * R.step - j * 0.1) / 0.25); };
    labels.push(...M.PV(4).map((pv, i) => mark(`${pv}`, () => V(x(i), y + 0.8, 0))), mark('16?', () => V(x(-1), y + 0.8, 0), 'tick'),
      ...M.PV(4).map((_, i) => live(() => V(x(i), y - 0.8, 0.3), () => `${M.bit(r.v, 3 - i)}`, 'val')),
      live(() => V(x(3) + 1.3, y, 0), () => `= ${r.v}`, "vec red"),
      live(() => r.v === 0 && r.p < 0.9 ? V(x(-1) - 0.2, y - 1.25, 0.2) : null, () => `${R.max} + 1 → 0：溢位`, "vec red"),
      mark('0', () => V(lx(0), ly - 0.55, 0), 'val'), mark('0.5', () => V(lx(0.5), ly - 0.55, 0), 'val'), mark('1', () => V(lx(1), ly - 0.55, 0), 'val'),
      live(() => V(lx(xv), ly + 0.6, 0.2), () => `${xv.toFixed(3)}`, "vec blue"),
      live(() => V(lx(M.stored(xv)), ly - 1.1, 0.2), () => `${M.stored(xv).toFixed(3)}`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'limits'); r = M.regAt(u); xv = M.fracX(u);
      T.forEach((t, i) => t.set(flip(i)));
      const f = r.v === 0 ? M.smooth(r.p / 0.8) : 1;
      ball.visible = r.v === 0 && f < 1; ball.position.set(x(0) - f * 1.4, y + Math.sin(Math.PI * Math.min(f * 1.6, 1)) * 0.6 - Math.max(0, f - 0.6) * 6, 0.3);
      td.position.set(lx(xv), ly + 0.12, 0.15); sd.position.set(lx(M.stored(xv)), ly - 0.12, 0.2);
      setRod(er, V(lx(xv), ly - 0.12, 0.2), V(lx(M.stored(xv)), ly - 0.12, 0.2));
    });
  }

  // ---------- 2.1 sampling: a smooth signal measured at regular intervals, each sample rounded to a level ----------
  {
    const X = ST.sample;
    const B = graphBoard(root, { at: [X - 4.6, -0.6, 0], x: [0, 1], y: [-1, 1], unit: [9.2, 2.3], grid: [0.125, 0.25], ticks: [2, 2] });
    const wg = asm('wave', root, { title: "類比訊號", sub: "平滑地改變，不是一階一階" });
    curve(B, wg, M.wave, 0, 1, { pal: 'blue', r: 0.04, name: "類比訊號" });
    const sg = asm('samples', root, { title: "樣本", sub: "以固定間隔測量，四捨五入到某個等級" });
    const passes = M.PASSES.map(P => ({ P,
      dots: Array.from({ length: P.n }, (_, i) => { const d = dot(sg, { r: 0.12, pal: 'red', name: `樣本 ${i + 1}` }); d.userData.home = null; return d; }),
      steps: Array.from({ length: P.n }, (_, i) => rod(sg, { r: 0.035, pal: 'red', tone: 'hi', name: `儲存的等級 ${i + 1}` })),
      risers: Array.from({ length: P.n - 1 }, (_, i) => rod(sg, { r: 0.025, pal: 'red', tone: 'mid', name: `步驟 ${i + 1}` })),
      lv: lines(sg, Array.from({ length: P.levels }, (_, k) => { const yv = -1 + 2 * k / (P.levels - 1), a = B.P(0, yv, 0.01), b = B.P(1, yv, 0.01); return [a.x, a.y, a.z, b.x, b.y, b.z]; }).flat(), COLOR.redLo) }));
    const scan = rod(asm('scanner', root, { title: "取樣器", sub: "每個間隔測量一次" }), { r: 0.02, pal: 'dark', tone: 'mid', name: "取樣器" });
    let st = M.sampleAt(0);
    labels.push(mark('time', () => B.P(1, -1).add(V(0.2, -0.3, 0)), 'axis'), mark('signal', () => B.P(0, 1).add(V(-0.1, 0.3, 0)), 'axis'),
      live(() => B.P(0.5, 1).add(V(0, 0.75, 0)), () => { const P = M.PASSES[st.k]; return `${P.n} 個樣本 × ${P.b} 位元 = ${P.total} 位元`; }, "vec red"),
      live(() => B.P(1, 1).add(V(0.2, 0.3, 0)), () => `${M.PASSES[st.k].levels} levels`, 'tick'));
    ups.push(s => {
      st = M.sampleAt(M.U(s, 'sample'));
      passes.forEach(({ P, dots, steps, risers, lv }, k) => {
        const on = k === st.k && st.show > 0.5; lv.visible = on;
        const L = i => M.level(M.wave(M.sampleT(i, P.n)), P.b), seen = i => on && st.scan * P.n > i + 0.5;
        dots.forEach((d, i) => { d.visible = seen(i); putAt(B, d, M.sampleT(i, P.n), L(i), 0.1); });
        steps.forEach((m, i) => { setRod(m, B.P(i / P.n, L(i), 0.08), B.P((i + 1) / P.n, L(i), 0.08)); m.visible = m.visible && seen(i); });
        risers.forEach((m, i) => { setRod(m, B.P((i + 1) / P.n, L(i), 0.08), B.P((i + 1) / P.n, L(i + 1), 0.08)); m.visible = m.visible && seen(i + 1); });
      });
      setRod(scan, B.P(st.scan, -1, 0.06), B.P(st.scan, 1, 0.06)); scan.visible = st.show > 0.5 && st.scan > 0.001 && st.scan < 0.999;
    });
  }

  // ---------- 2.2 lossless: run-length encoding a row of pixels, and decoding it back exactly ----------
  {
    const X = ST.rle, R = M.RLE, s = 0.4, pitch = 0.46, gap = 0.4, y = 1.4, ty = -1.6;
    const pal = { W: 'paper', R: 'red', B: 'blue' };
    const rows = asm('row', root, { title: "一列像素", sub: `${R.before} 個像素，每個一位元組` });
    const runOf = [], within = []; R.runs.forEach((r, k) => { for (let j = 0; j < r.n; j++) { runOf.push(k); within.push(j); } });
    const w0 = R.before * pitch + (R.runs.length - 1) * gap, x0 = X - w0 / 2 + s / 2;
    const px = [...R.row].map((c, i) => { const m = part(rows, box(s, s, 0.24, 0.03), { pal: pal[c], tone: 'mid', name: `像素 ${i + 1}：${M.COLOUR[c]}` }); m.userData.home = null; return m; });
    const cg = asm('runs', root, { title: "編碼", sub: `${R.runs.length} 段，每段是一個計數和一種顏色` });
    const cnt = R.runs.map((r, k) => { const m = cell(cg, `Count: ${r.n}`, 0.62, 0.62, [0, 0, 0], 'paper', 0.24); m.userData.home = null; return m; });
    let a = M.rleAt(0);
    const rowX = (i, g) => x0 + i * pitch + runOf[i] * gap * g;
    const runC = (k, g) => { const first = runOf.indexOf(k); return (rowX(first, g) + rowX(first + R.runs[k].n - 1, g)) / 2; };
    labels.push(...R.runs.map((r, k) => live(() => a.pack > 0.5 && a.show > 0.5 ? V(runC(k, 1) - 0.4, ty, 0.3) : null, () => `${r.n}`, 'val')),
      live(() => V(X, y + 0.85, 0), () => a.pack > 0.5 ? '' : a.group > 0.5 ? `runs: ${R.code}` : `${R.before} 個像素 = ${R.before} 位元組`, 'mark'),
      live(() => a.pack > 0.5 ? V(X, ty - 0.95, 0) : null, () => `${R.code}：${R.after} 位元組`, "vec red"));
    ups.push(sv => {
      a = M.rleAt(M.U(sv, 'rle'));
      px.forEach((m, i) => { const k = runOf[i], A = V(rowX(i, a.group), y, 0), Bp = V(runC(k, 1) + 0.4, ty, 0), f = a.pack;
        m.position.copy(A.lerp(Bp, f)); m.scale.setScalar(Math.max(a.show, 1e-3)); m.visible = a.show > 0.01; });
      cnt.forEach((m, k) => { m.visible = a.pack > 0.02 && a.show > 0.5; m.position.set(runC(k, 1) - 0.4, ty, 0); m.scale.setScalar(Math.max(a.pack, 1e-3)); });
    });
  }

  // ---------- 2.2 lossy: each pair of pixels kept as one average; the detail is gone for good ----------
  {
    const X = ST.lossy, L = M.LOSSY, w = 0.42, pitch = 0.55, k = 3.6 / 255, y0 = -1.6, D = 0.4;
    const x = i => X - 4.1 + i * pitch, pc = i => (x(i & ~1) + x(i | 1)) / 2;
    part(asm('lbase', root, { title: "一列像素", sub: "長條高度 = 亮度，0 到 255" }), box(9.6, 0.14, 1.2, 0.03), { pal: 'base', tone: 'lo', name: "鹼基", pos: [X + 0.03, y0 - 0.07, 0] });
    const og = asm('orig', root, { title: "原本的資料", sub: `${L.v.length} 個像素，${L.v.length} 位元組` });
    L.v.forEach((v, i) => part(og, box(w, v * k, 0.1, 0.02), { pal: 'dark', tone: 'lo', name: `原本的像素 ${i + 1}：${v}`, pos: [x(i), y0 + v * k / 2, -0.3], mat: shadeMat('dark', { opacity: 0.35 }) }));
    const kg = asm('approx', root, { title: "保留：每一對一個平均值", sub: `${L.kept.length} 位元組；解碼後只是近似值` });
    const bs = L.v.map((v, i) => block(kg, 'red', `像素 ${i + 1}`));
    let a = M.lossyAt(0);
    labels.push(live(() => V(X, 2.9, 0), () => a.spread > 0.5 ? `解碼：${L.v.length} 個像素，其中 ${L.changed} 個改變了` : a.merge > 0.5 ? `儲存：${L.kept.length} 個平均值 = ${L.kept.length} 位元組` : `原本：${L.v.length} 位元組`, "vec red"),
      mark("灰色幽靈：原本的值，已經遺失", () => V(X, y0 - 0.6, 0.6), 'mark'));
    ups.push(sv => {
      a = M.lossyAt(M.U(sv, 'lossy'));
      bs.forEach((m, i) => { const h = lerp(L.v[i], L.back[i], a.merge) * k * a.show, xx = lerp(x(i), pc(i), a.merge * (1 - a.spread));
        m.visible = h > 1e-3; m.scale.set(w, Math.max(h, 1e-3), D); m.position.set(xx, y0 + h / 2, 0); });
    });
  }

  // ---------- 2.3 correlation: two quantities rising together, both driven by a third (hypothetical) ----------
  {
    const X = ST.corr, C = M.CORR;
    const B = graphBoard(root, { at: [X - 4.4, -2.8, 0], x: [0, 240], y: [0, 14], unit: [0.037, 0.4], grid: [20, 2], ticks: [40, 2] });
    const pg = asm('points', root, { title: "這些日子", sub: `${C.n} 個假設的日子；紅色：${C.hot} °C 以上` });
    const ds = C.days.map((d, i) => { const m = dot(pg, { r: 0.13, pal: d.T >= C.hot ? 'red' : 'blue', name: `第 ${i + 1} 天：${d.T} °C，賣出 ${d.sales}，曬傷 ${d.burns}` }); m.userData.home = null; putAt(B, m, d.sales, d.burns, 0.1); return m; });
    const tg = asm('trend', root, { title: "趨勢", sub: `相關性 r = ${C.r.toFixed(2)}` });
    const tr = rod(tg, { r: 0.035, pal: 'ink', tone: 'hi', name: "趨勢線" });
    let a = M.corrAt(0);
    labels.push(...B.tickLabels({ xName: "賣出的冰淇淋", yName: "曬傷案例", skipY: [14] }),
      live(() => a.line > 0.5 ? B.P(150, 13.2) : null, () => `r = ${C.r.toFixed(2)}`, 'vec'),
      live(() => a.line > 0.9 ? B.P(205, 4.2) : null, () => "炎熱的日子：兩者都比較多", "vec red"),
      live(() => a.line > 0.9 ? B.P(60, 8.5) : null, () => "涼爽的日子：兩者都比較少", "vec blue"));
    ups.push(s => {
      a = M.corrAt(M.U(s, 'corr'));
      ds.forEach((m, i) => { m.visible = i < a.k && a.show > 0.5; });
      const x1 = lerp(0, 240, a.line); setRod(tr, B.P(0, C.line(0), 0.08), B.P(x1, C.line(x1), 0.08)); tr.visible = tr.visible && a.line > 0.01 && a.show > 0.5;
    });
  }

  // ---------- 2.3 metadata: a tag on a photo, edited while the pixels stay the same ----------
  {
    const X = ST.meta, I = M.IMG, Mt = M.META, s = 0.44, pitch = 0.5, ix = X - 3.4, iy = 1.75;
    const ig = asm('image', root, { title: "資料：一張照片", sub: `${Mt.w} × ${Mt.h} 像素` });
    part(ig, box(Mt.w * pitch + 0.3, Mt.h * pitch + 0.3, 0.1, 0.03), { pal: 'base', tone: 'lo', name: "照片底板", pos: [ix, iy - (Mt.h - 1) * pitch / 2, -0.1] });
    I.forEach((row, r) => [...row].forEach((c, q) => part(ig, box(s, s, 0.16, 0.02), { pal: c === 'R' ? 'red' : c === 'B' ? 'blue' : 'paper', tone: 'mid', name: `像素列 ${r + 1}，行 ${q + 1}`, pos: [ix - (Mt.w - 1) * pitch / 2 + q * pitch, iy - r * pitch, 0] })));
    const tg = asm('tag', root, { title: "中介資料", sub: "關於資料的資料" });
    const tx = X + 2.6, ty = 0;
    part(tg, box(3.8, 3.6, 0.12, 0.05), { pal: 'paper', tone: 'mid', name: "中介資料卡", pos: [tx, ty, 0] });
    setRod(rod(tg, { r: 0.025, pal: 'ink', tone: 'mid', name: "附在照片上" }), V(ix + Mt.w * pitch / 2 + 0.1, iy - 0.6, 0), V(tx - 1.9, ty + 1.2, 0));
    const hl = block(tg, 'red', "被編輯的欄位", { opacity: 0.25 });
    let a = M.metaAt(0);
    const fields = [['file', Mt.file], ['created', Mt.date], ['size', `${Mt.w} × ${Mt.h} px，${Mt.bytes} 位元組`]];
    labels.push(...fields.map(([k, v], j) => mark(`${k}: ${v}`, () => V(tx - 1.65, ty + 1.2 - j * 0.65, 0.1), 'board')),
      live(() => V(tx - 1.65, ty + 1.2 - 3 * 0.65, 0.1), () => `tags: ${a.edit < 0.5 ? Mt.tags0 : Mt.tags1}`, 'board'),
      live(() => V(ix, iy - Mt.h * pitch - 0.25, 0.1), () => `改變的像素：0 / ${Mt.w * Mt.h}`, "vec blue"));
    ups.push(s => { a = M.metaAt(M.U(s, 'meta')); hl.visible = a.edit > 0.02; hl.scale.set(3.5 * a.edit, 0.5, 0.05); hl.position.set(tx - 1.75 + 1.75 * a.edit, ty + 1.2 - 3 * 0.65, 0.08); });
  }

  // ---------- 2.3 cleaning: an open-field form made uniform; missing and invalid entries flagged ----------
  {
    const X = ST.clean, C = M.CLEAN, rh = 0.62, y = r => 2.0 - r * rh, cx = X - 1.6, ax = X + 0.9, fx = X + 2.6;
    const tb = asm('table', root, { title: "這些資料", sub: `${C.rows.length} 筆假設的註冊資料，在開放欄位中輸入` });
    C.rows.forEach((r, i) => { cell(tb, `第 ${i + 1} 列：城市`, 2.8, rh - 0.06, [cx, y(i), 0], 'paper', 0.16); cell(tb, `第 ${i + 1} 列：年齡`, 1.2, rh - 0.06, [ax, y(i), 0], 'paper', 0.16); });
    const fg = asm('flags', root, { title: "已標記", sub: "不完整或無效：要檢查，不要用猜的" });
    const fl = C.rows.map((r, i) => { const m = cell(fg, `第 ${i + 1} 列：${C.flag(r)}`, 1.6, rh - 0.12, [fx, y(i), 0], 'blue', 0.12); m.userData.home = null; return m; });
    const sw = block(asm('sweep', root, { title: "清理的過程", sub: "一次一列" }), 'red', "清理過程", { opacity: 0.18 });
    let a = M.cleanAt(0);
    const done = i => a.done > i + 0.5;
    labels.push(mark('city', () => V(cx, y(-1) + 0.1, 0), 'axis'), mark('age', () => V(ax, y(-1) + 0.1, 0), 'axis'),
      ...C.rows.flatMap((r, i) => either(() => V(cx, y(i), 0.2), () => done(i) && M.CANON(r[0]) !== r[0], () => r[0], () => M.CANON(r[0]))),
      ...C.rows.map((r, i) => mark(r[1] || '—', () => V(ax, y(i), 0.2), 'val')),
      ...C.rows.map((r, i) => live(() => C.flag(r) && done(i) && a.show > 0.5 ? V(fx, y(i), 0.2) : null, () => C.flag(r), 'mark')),
      live(() => V(X - 0.3, y(C.rows.length) - 0.2, 0), () => `不同的拼法：${a.done >= C.rows.length - 0.01 ? C.after : new Set(C.rows.map((r, i) => done(i) ? M.CANON(r[0]) : r[0])).size}`, "vec red"));
    ups.push(s => {
      a = M.cleanAt(M.U(s, 'clean'));
      fl.forEach((m, i) => { m.visible = !!C.flag(C.rows[i]) && done(i) && a.show > 0.5; });
      const on = a.done > 0.02 && a.done < C.rows.length - 0.02; sw.visible = on;
      sw.scale.set(4.4, rh, 0.4); sw.position.set(X - 0.9, y(a.done - 0.5), 0.05);
    });
  }

  // ---------- 2.3 bias: a poll that reaches only part of the population; more answers, the same bias ----------
  {
    const X = ST.bias, Bi = M.BIAS, p = 0.42, x = c => X - (Bi.cols - 1) * p / 2 + c * p, y = r => 1.6 - r * p;
    const pg = asm('pop', root, { title: "族群", sub: `${Math.round(Bi.pop * 100)}% 持紅色意見（假設的）` });
    const geo = new THREE.SphereGeometry(0.13, 16, 12);
    const ds = Bi.dots.map((d, i) => { const m = part(pg, geo, { pal: d.red ? 'red' : 'blue', tone: 'mid', name: d.red ? "人：紅色意見" : "人：藍色意見" }); m.userData.home = null; m.position.set(x(d.c), y(d.r), 0); return m; });
    const rg = asm('reach', root, { title: "民調觸及的人", sub: "只有母體的左半邊" });
    const reachW = Bi.reach * p;
    part(rg, box(reachW + 0.1, Bi.rows * p + 0.2, 0.06, 0.03), { pal: 'dark', tone: 'lo', name: "民調接觸到的人", pos: [x(0) - p / 2 + reachW / 2, y(0) - (Bi.rows - 1) * p / 2, -0.2], mat: shadeMat('dark', { opacity: 0.16 }) });
    const inS = new Map(Bi.order.map((d, k) => [d, k]));
    let a = M.biasAt(0);
    labels.push(mark("民調觸及的", () => V(x(0) - p / 2 + reachW / 2, y(0) + 0.55, 0), 'mark'), mark("從未被問到", () => V(x(Bi.reach) + (Bi.cols - Bi.reach) * p / 2 - p / 2, y(0) + 0.55, 0), 'mark'),
      live(() => V(X, y(Bi.rows) - 0.4, 0), () => `${a.n} 份回答：${Math.round(M.biasShare(a.n) * 100)}% 為紅；母體 ${Math.round(Bi.pop * 100)}% 為紅`, "vec red"));
    ups.push(s => {
      a = M.biasAt(M.U(s, 'bias'));
      ds.forEach((m, i) => { const k = inS.get(i), on = k !== undefined && k < a.n && a.show > 0.5; m.position.z = on ? 0.45 : 0; m.scale.setScalar(on ? 1.45 : 1); });
    });
  }

  // ---------- 2.4 a program that filters a list: each item read, tested, and kept or passed over ----------
  {
    const X = ST.filter, F = M.FILTER, cx = X - 6.4, cy = 2.4, sx = i => X + 0.4 + i * 1.05, dy = 1.4, oy = -1.3;
    const dg = asm('data', root, { title: "串列 data", sub: `${F.data.length} 個數，索引 1 到 ${F.data.length}` });
    const slots = F.data.map((v, i) => { const m = cell(dg, `data[${i + 1}]`, 0.9, 0.8, [sx(i), dy, 0]); m.userData.home = null; return m; });
    const og = asm('out', root, { title: "串列 positives", sub: "一開始是空的；APPEND 加在最後" });
    const outs = F.out.map((v, k) => { const m = cell(og, `positives[${k + 1}]`, 0.9, 0.8, [sx(k), oy, 0], 'paper'); m.userData.home = null; return m; });
    const ng = asm('nvar', root, { title: "變數 n", sub: "依序取 data 的每個項目" });
    cell(ng, 'n', 1.0, 0.8, [X + 5.0, oy, 0], 'paper');
    let a = M.filterAt(0);
    const tokP = () => { const f = M.smooth(a.p / 0.85); return V(sx(a.i), dy, 0.3).lerp(V(sx(a.n), oy, 0.3), f).add(V(0, Math.sin(Math.PI * f) * 0.7, 0)); };
    labels.push(...codeLabels(M.FILTER_CODE, [cx, cy, 0.05], { now: () => a.line }),
      mark('data', () => V(sx(0) - 1.0, dy, 0), 'axis'), mark('positives', () => V(sx(0) - 1.0, oy, 0), 'axis'),
      ...F.data.flatMap((v, i) => either(() => V(sx(i), dy + (a.i === i ? 0.25 : 0), 0.3), () => a.i === i, () => `${v}`.replace('-', '−'), () => `${v}`.replace('-', '−'))),
      ...F.data.map((_, i) => mark(`${i + 1}`, () => V(sx(i) + 0.1, dy - 0.65, 0), 'tick')),
      ...F.out.map((v, k) => live(() => k < a.n && a.fade < 0.5 ? V(sx(k), oy, 0.3) : null, () => `${v}`, 'val')),
      live(() => a.app && a.p < 0.85 ? tokP() : null, () => `${F.data[a.i]}`, "val 紅色"),
      live(() => V(X + 5.0, oy, 0.3), () => a.i >= 0 ? `${F.data[a.i]}`.replace('-', '−') : '', "val 紅色"),
      mark('n', () => V(X + 5.0, oy - 0.65, 0), 'tick'),
      live(() => a.i >= 0 && a.line === 4 ? V(sx(a.i), dy + 0.95, 0.3) : null, () => `${F.data[a.i]} > 0: ${F.data[a.i] > 0 ? 'true' : 'false'}`.replace('-', '−'), 'mark'));
    ups.push(s => {
      a = M.filterAt(M.U(s, 'filter'));
      slots.forEach((m, i) => m.position.set(sx(i), dy + (a.i === i ? 0.25 : 0), a.i === i ? 0.3 : 0));
      outs.forEach((m, k) => { m.visible = k < a.n && a.fade < 0.5; });
    });
  }

  // ---------- 2.4 a program that combines (a total, the most) while the chart forms ----------
  {
    const X = ST.chart, C = M.CHART, cx = X - 7.0, cy = 2.6;
    const B = graphBoard(root, { at: [X + 0.6, -2.2, 0], x: [0, 6], y: [0, 25], unit: [0.8, 0.18], grid: [1, 5], ticks: [7, 5] });
    const bg = asm('bars', root, { title: "圖表", sub: `每週的報名人數，${C.weeks.length} 週（假設的）` });
    const br = bars(B, bg, C.weeks.length, { pal: 'red', depth: 0.3, opacity: 1, name: "一週" });
    const mg = asm('most', root, { title: "到目前為止的最大值", sub: "與每個新值比較" });
    const md = dot(mg, { r: 0.17, pal: 'blue', name: "到目前為止的最大值" }); md.userData.home = null;
    const vg = asm('vars', root, { title: "變數", sub: "total 和 most" });
    const vx = [X + 1.6, X + 4.0], vy = -3.6;
    vx.forEach((xx, j) => cell(vg, ['total', 'most'][j], 1.3, 0.8, [xx, vy, 0]));
    let a = M.chartAt(0);
    labels.push(...codeLabels(M.CHART_CODE, [cx, cy, 0.05], { lh: 0.4, now: () => a.line }),
      ...C.weeks.map((_, i) => mark(`${i + 1}`, () => B.P(i + 0.5, 0).add(V(0, -0.3, 0)), 'tick')),
      ...[5, 10, 15, 20, 25].map(v => mark(`${v}`, () => B.P(0, v).add(V(-0.1, 0, 0)), 'tick')),
      mark('week', () => B.P(6, 0).add(V(0.4, -0.3, 0)), 'axis'), mark('sign-ups', () => B.P(0, 25).add(V(0.3, 0.35, 0)), 'axis'),
      live(() => V(vx[0], vy, 0.3), () => `${a.total}`, "val 紅色"), live(() => V(vx[1], vy, 0.3), () => `${a.line >= 1 || a.i >= 0 || a.bars > 0 ? C.weeks[a.best] : ''}`, 'val blue'),
      mark('total', () => V(vx[0], vy - 0.65, 0), 'tick'), mark('most', () => V(vx[1], vy - 0.65, 0), 'tick'),
      live(() => a.shown && a.fade < 0.5 ? V(X + 3.0, 2.95, 0) : null, () => `displays ${C.total} ${C.most}`, "vec red"));
    ups.push(s => {
      a = M.chartAt(M.U(s, 'chart'));
      const sh = 1 - a.fade;
      br.set(C.weeks.map((v, i) => i < Math.floor(a.bars) ? [i + 0.15, i + 0.85, v * sh] : i === Math.floor(a.bars) ? [i + 0.15, i + 0.85, v * (a.bars - i) * sh] : null));
      const show = a.bars > 0.9 && sh > 0.5; md.visible = show; putAt(B, md, a.best + 0.5, C.weeks[a.best] + 1.6, 0.3);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
