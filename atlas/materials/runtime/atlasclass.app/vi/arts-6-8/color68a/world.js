// The figure for color theory: one scene per idea along +x, the camera flying between them page by page.
// The wheel is twelve card segments, each in its own real hue (engine/colors.js HUES: this chapter's subject is colour).
// A tint, a shade or a tone is a film laid over a tile: a real blend. Colour code: each hue is itself; the segment the
// page points at lifts toward the reader. Every moving thing runs on loops that divide its scene's run.
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import '../engine/colors.js';                           // adds the wheel's hues (HUES) to the palette
import { V, mark, live, slab, swatch, setO, fader, cut, arcPoly, rod, setRod, ends, smooth, lerp } from '../arts.js';
import * as M from './model.js';

export const ST = { open: 0, mix: 40, value: 80, schemes: 120, temp: 160 };
const DISC = r => cyl(r, 0.2, 48).rotateX(Math.PI / 2);

// the wheel: twelve segments around C, each in the assembly its kind belongs to; each segment moves itself (lifts)
function wheel(groups, C, { r0 = 2.0, r1 = 4.4 } = {}) {
  const half = Math.PI / M.N - 0.035;
  return M.HUES.map((h, i) => {
    const a = M.angleOf(i), g = typeof groups === 'function' ? groups(i) : groups;
    const m = part(g, cut(arcPoly(r0, r1, a - half, a + half), 0.3), { pal: h, tone: 'mid', name: `${h[0].toUpperCase() + h.slice(1)} (${M.kind(i)})`, pos: C.toArray() });
    m.userData.home = null; return m;
  });
}
const onWheel = (C, i, r, z = 0) => V(C.x + r * Math.cos(M.angleOf(i)), C.y + r * Math.sin(M.angleOf(i)), C.z + z);
// each name clear of the wheel: a long name at the side of the wheel sits further out, so its near end misses the rim
const hueLabels = (C, r = 5.2) => M.HUES.map((h, i) => mark(h, () => onWheel(C, i, r + 0.1 * h.length * Math.abs(Math.cos(M.angleOf(i))), 0.3), 'tick'));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 2.1: the wheel, a pointer going round it hue by hue ----------
  {
    const C = V(ST.open, 3.2, 0);
    const pr = asm('primaries', root, { title: "Màu cơ bản", sub: "đỏ, vàng, lam: không thể pha từ các loại sơn khác" });
    const se = asm('secondaries', root, { title: "Màu thứ cấp", sub: "cam, lục, tím: pha từ hai màu cơ bản" });
    const te = asm('tertiaries', root, { title: "Màu bậc ba", sub: "một màu cơ bản pha với màu thứ cấp bên cạnh nó" });
    const segs = wheel(i => M.kind(i) === 'primary' ? pr : M.kind(i) === 'secondary' ? se : te, C);
    slab(root, 11, 11, 0.12, [C.x, C.y, -0.4], { pal: 'board', tone: 'faint', name: "Bảng" });
    const pointer = rod(root, { r: 0.07, pal: 'ink', name: "Con trỏ" });
    let k = 0;
    labels.push(live(() => onWheel(C, k, 6.4, 0.6), () => `${M.HUES[k]}`, "vec red"), live(() => C.clone().add(V(0, -6.2, 0)), () => M.kind(k), 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'open', M.N); k = c.k;
      segs.forEach((m, i) => { m.position.z = i === k ? 0.5 * Math.sin(Math.PI * c.u) : 0; });
      setRod(pointer, C.clone().add(V(0, 0, 0.4)), onWheel(C, k, 1.8, 0.4));
    });
  }

  // ---------- 2.1 mixing: two primaries slide together; where they meet, the secondary ----------
  {
    const X = ST.mix, Y = 3;
    const pa = asm('paints', root, { title: "Hai màu cơ bản", sub: "sơn đỏ, vàng hoặc lam" });
    const discs = M.MIXES.map(([a, b]) => [part(pa, DISC(2), { pal: M.HUES[a], tone: 'hi', name: `Sơn ${M.HUES[a]}` }), part(pa, DISC(2), { pal: M.HUES[b], tone: 'hi', name: `Sơn ${M.HUES[b]}` })]);
    discs.flat().forEach(m => { m.userData.home = null; });
    const mx = asm('mixed', root, { title: "Hỗn hợp", sub: "một màu thứ cấp" });
    const mixes = M.MIXES.map(([a, b, c]) => { const g = swatch(mx, 3.2, 3.2, [X, Y - 5.2, 0], [[M.HUES[c], 1]], { name: `${M.HUES[c]}: ${M.HUES[a]} và ${M.HUES[b]} pha với nhau` }); return g; });
    let st = M.mixAt({ c: 0 });
    labels.push(live(() => V(X - 7.2, Y + 2.6, 0), () => M.HUES[M.MIXES[st.k][0]], 'vec'), live(() => V(X + 5.4, Y + 2.6, 0), () => M.HUES[M.MIXES[st.k][1]], 'vec'),
      live(() => V(X + 2.2, Y - 5.2, 0.3), () => `= ${M.HUES[M.MIXES[st.k][2]]}`, "vec red"), mark('+', V(X, Y + 2.8, 0), 'vec'));
    ups.push(s => {
      st = M.mixAt(s); const m = smooth(0.1, 0.45, st.u) * (1 - smooth(0.88, 1, st.u)), show = ends(st.u, 0.06);
      discs.forEach(([A, B], i) => { const on = i === st.k; A.visible = B.visible = on && show > 0.02; A.position.set(X - lerp(5, 1.2, m), Y, 0); B.position.set(X + lerp(5, 1.2, m), Y, 0.02); });
      mixes.forEach((g, i) => { g.visible = i === st.k && m > 0.05; g.scale.setScalar(Math.max(0.01, m)); });
    });
  }

  // ---------- 2.2 value: tints, shades and tones of red ----------
  {
    const X = ST.value, rowY = [5.2, 2.4, -0.4], W = 1.9;
    const pu = asm('pure', root, { title: "Sắc độ thuần", sub: "màu đỏ không thêm gì" });
    swatch(pu, W, W, [X, rowY[1], 0], [['red', 1]], { name: "Đỏ thuần" });
    const groups = M.VALUE_KINDS.map(([k, add]) => asm(`${k}s`, root, { title: `${k[0].toUpperCase() + k.slice(1)}s`, sub: `đỏ thêm ${add}` }));
    const tiles = [[], [], []];
    M.LEVELS.forEach((o, j) => {
      tiles[0].push(swatch(groups[0], W, W, [X - (j + 1) * (W + 0.2), rowY[1], 0], [['red', 1], ['paper', o]], { name: `Màu pha trắng: ${o * 100}% trắng` }));
      tiles[1].push(swatch(groups[1], W, W, [X + (j + 1) * (W + 0.2), rowY[1], 0], [['red', 1], ['ink', o]], { name: `Màu pha đen: ${o * 100}% đen` }));
      tiles[2].push(swatch(groups[2], W, W, [X + (j - 1) * (W + 0.2), rowY[2] - 0.6, 0], [['red', 1], ['dark', o]], { name: `Màu pha xám: ${o * 100}% xám` }));
    });
    labels.push(mark("sáng hơn: màu pha trắng", V(X - 7.6, rowY[1] + 1.6, 0), 'board'), mark("tối hơn: màu pha đen", V(X + 2.6, rowY[1] + 1.6, 0), 'board'), mark("xỉn hơn: màu pha xám", V(X - 3.2, rowY[2] - 2.2, 0), 'board'));
    let st = M.valueAt({ c: 0 });
    ups.push(s => {
      st = M.valueAt(s); const up = Math.sin(Math.PI * smooth(0, 1, st.u));
      tiles.forEach((row, k) => row.forEach((g, j) => { g.position.z = k === st.k ? 0.6 * up * (j + 1) / 3 : 0; }));
    });
  }

  // ---------- 2.3 schemes: hues picked out on the wheel, one scheme after another ----------
  {
    const C = V(ST.schemes, 3.2, 0);
    const wh = asm('wheel2', root, { title: "Vòng màu", sub: "mười hai sắc độ" });
    const segs = wheel(wh, C);
    labels.push(...hueLabels(C));
    const pk = asm('picked', root, { title: "Bảng phối màu", sub: "các sắc độ nó chọn, nối với tâm" });
    const spokes = Array.from({ length: 3 }, () => rod(pk, { r: 0.08, pal: 'ink', name: "Một sắc độ trong bảng phối màu" }));
    let st = M.schemeAt({ c: 0 });
    labels.push(live(() => C.clone().add(V(-3.2, -6.4, 0)), () => M.SCHEMES[st.k][0], "vec red"));
    ups.push(s => {
      st = M.schemeAt(s); const hs = M.SCHEMES[st.k][2](M.BASE), on = ends(st.u, 0.1);
      segs.forEach((m, i) => { m.position.z = hs.includes(i) ? 0.7 * on : 0; });
      spokes.forEach((r, j) => { r.visible = j < hs.length && on > 0.02; if (r.visible) setRod(r, C.clone().add(V(0, 0, 0.5)), onWheel(C, hs[j], 2.0 + 1.2 * on, 0.5)); });
    });
  }

  // ---------- 2.4 warm and cool: warm hues come forward, cool ones sink back ----------
  {
    const C = V(ST.temp, 3.2, 0);
    const wa = asm('warm', root, { title: "Màu nóng", sub: "đỏ, cam, vàng: có vẻ như tiến lên phía trước" });
    const co = asm('cool', root, { title: "Màu lạnh", sub: "lục, lam, tím: có vẻ như chìm lùi lại" });
    const bt = asm('between', root, { title: "Ở giữa", sub: "vàng lục và đỏ tím có thể nghiêng về bên nào cũng được" });
    const segs = wheel(i => M.temp(i) === 'warm' ? wa : M.temp(i) === 'cool' ? co : bt, C);
    labels.push(...hueLabels(C), mark("nóng: tiến lên", C.clone().add(V(4.6, 4.2, 0)), "vec red"), mark("lạnh: lùi lại", C.clone().add(V(-8.6, -4.2, 0)), "vec blue"));
    ups.push(s => {
      const d = M.sweep(M.U(s, 'temp'));
      segs.forEach((m, i) => { const t = M.temp(i); m.position.z = t === 'warm' ? 1.6 * d : t === 'cool' ? -1.6 * d : 0; });
    });
  }

  return { labels, update: (s, look) => { for (const fn of ups) fn(s, look); } };
}
