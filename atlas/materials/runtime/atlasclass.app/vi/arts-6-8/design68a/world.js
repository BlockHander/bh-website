// The figure for elements and principles of design: one scene per idea along +x, the camera flying between them.
// Artworks are paper boards; shapes on them are paper or ink cut-outs and solids; value is an ink film over paper.
// Colour code: red is what the page is about (the color element, the focal point, the shape doing the work); blue the
// second thing (the head-heights that measure the figure, the weights on the seesaw). Every moving thing runs on loops
// that divide its scene's run (model.js RUN), so nothing jumps.
import * as THREE from 'three';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { V, mark, live, slab, swatch, setO, cut, block, place, paint, rod, setRod, ribbon, ends, smooth, lerp, prng } from '../arts.js';
import * as M from './model.js';

export const ST = { open: 0, emph: 40, unity: 80, contrast: 120, balance: 160, prop: 200 };
const DISC = cyl(0.42, 0.16, 32).rotateX(Math.PI / 2);   // a disc facing the reader

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the seven elements, each a small thing on a shelf; one at a time rises ----------
  {
    const X = ST.open, xs = M.ELEMENTS.map((_, i) => X - 9 + i * 3);
    slab(root, 22, 0.3, 3, [X, -0.15, 0], { pal: 'base', tone: 'faint', name: "Kệ" });
    const g = M.ELEMENTS.map(([k], i) => { const a = asm(`e_${k}`, root, { title: k[0].toUpperCase() + k.slice(1), sub: M.ELEMENTS[i][1] }); const h = new THREE.Group(); h.position.set(xs[i], 0, 0); a.add(h); return h; });
    // line: a bent wire
    { const r = ribbon(g[0], { n: 40, r: 0.07, pal: 'ink', name: "Một đường" }); r.set([V(-1, 0.4, 0), V(-0.4, 1.6, 0), V(0.3, 0.9, 0), V(1, 2.0, 0)]); }
    // shape: a flat paper star
    { const pts = Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.45 : 1.05; return [r * Math.cos(a), r * Math.sin(a)]; });
      part(g[1], cut(pts, 0.08), { pal: 'paper', name: "Một hình (phẳng)", pos: [0, 1.2, 0] }); }
    // form: a sphere and a cube
    part(g[2], new THREE.SphereGeometry(0.75, 32, 20), { pal: 'paper', name: "Một khối (hình cầu)", pos: [-0.2, 0.75, 0] });
    part(g[2], box(0.9, 0.9, 0.9, 0.04), { pal: 'paper', name: "Một khối (hình lập phương)", pos: [0.75, 0.45, -0.6] });
    // value: five tiles, white to black
    for (let k = 0; k < 5; k++) swatch(g[3], 0.5, 1.8, [-1 + k * 0.5, 1.1, 0], [['paper', 1], ['ink', k / 4]], { name: "Bậc độ sáng" });
    // color: the one hue on the shelf
    part(g[4], box(1.6, 1.6, 0.3, 0.06), { pal: 'red', name: "Một màu: đỏ", pos: [0, 1.0, 0] });
    // texture: a tile of bumps
    { const r = prng(11); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) part(g[5], new THREE.SphereGeometry(0.13 + 0.05 * r(), 10, 8), { pal: 'paper', tone: 'lo', name: "Chất liệu bề mặt (các chỗ gồ ghề)", pos: [-0.8 + i * 0.4, 0.3 + j * 0.4, 0.12] });
      part(g[5], box(2.0, 2.0, 0.1, 0.02), { pal: 'base', tone: 'lo', name: "Ô chất liệu bề mặt", pos: [0, 1.1, 0] }); }
    // space: an open frame, the hole is the space
    for (const [w, h, x, y] of [[2, 0.25, 0, 2.1], [2, 0.25, 0, 0.15], [0.25, 2.2, -0.9, 1.1], [0.25, 2.2, 0.9, 1.1]]) part(g[6], box(w, h, 0.4, 0.04), { pal: 'paper', name: "Không gian: vùng trống bên trong", pos: [x, y, 0] });
    labels.push(...M.ELEMENTS.map(([k], i) => mark(k, () => V(xs[i] - 0.5, -0.8, 1.6), 'tick')));
    let k = 0;
    labels.push(live(() => V(xs[k], 3.6, 0), () => M.ELEMENTS[k][0], "vec red"));
    ups.push(s => { const c = M.cycle(s, 'open', M.ELEMENTS.length); k = c.k; g.forEach((h, i) => { h.position.y = i === k ? 0.8 * Math.sin(Math.PI * smooth(0, 1, c.u)) : 0; }); });
  }

  // ---------- 1.1 emphasis: one disc in a grid of 25 made the focal point by color, by size, by isolation ----------
  {
    const X = ST.emph, P = (r, c) => V(X - 4 + c * 2, 7 - r * 2, 0);
    slab(root, 13, 13, 0.2, [X, 3, -0.3], { pal: 'board', tone: 'faint', name: "Bức tranh" });
    const gr = asm('grid', root, { title: "24 cái còn lại", sub: "giống nhau: cùng kích thước, cùng độ sáng tối, cách đều nhau" });
    for (let r = 0; r < M.GRID; r++) for (let c = 0; c < M.GRID; c++) if (r !== M.FOCAL.row || c !== M.FOCAL.col) part(gr, DISC, { pal: 'ink', tone: 'lo', name: "Một đĩa giống các đĩa còn lại", pos: P(r, c).toArray() });
    const fo = asm('focal', root, { title: "Tiêu điểm", sub: "thứ duy nhất khác biệt" });
    const disc = part(fo, DISC, { pal: 'ink', tone: 'hi', name: "Tiêu điểm" }); disc.userData.home = null;
    const home = P(M.FOCAL.row, M.FOCAL.col), away = V(X + 4.4, 9.2, 0);
    let w = M.emphAt({ c: 0 });
    labels.push(live(() => disc.position.clone().add(V(1.2 * disc.scale.x + 0.6, 0.9, 0.3)), () => `by ${M.WAYS[w.k][0]}`, "vec red"));
    ups.push(s => {
      w = M.emphAt(s); const on = ends(w.u, 0.12);
      paint(fo, w.k === 0 && on > 0.5 ? 'red' : 'ink');
      disc.scale.setScalar(w.k === 1 ? 1 + (M.SIZE_X - 1) * on : 1);
      disc.position.copy(home).lerp(away, w.k === 2 ? on : 0);
    });
  }

  // ---------- 1.2 unity and variety: one motif in a row, alike, then varied in size, turn and color ----------
  {
    const X = ST.unity;
    slab(root, 18, 6, 0.2, [X, 2.6, -0.3], { pal: 'board', tone: 'faint', name: "Bức tranh" });
    const mo = asm('motif', root, { title: "Mô-típ", sub: "một hình, lặp lại: sự lặp lại đó là sự thống nhất" });
    const SQ = box(1.7, 1.7, 0.3, 0.06);
    const tiles = Array.from({ length: M.MOTIFS }, (_, i) => { const m = part(mo, SQ, { pal: 'ink', tone: 'hi', name: "Hình vuông lặp lại" }); m.userData.home = null; m.position.set(X - 6.9 + i * 2.75, 2.6, 0); return m; });
    const va = asm('variant', root, { title: "Một thay đổi", sub: "một ô chuyển sang đỏ: sự đa dạng, mà không mất đi sự cùng họ" });
    const odd = part(va, SQ, { pal: 'red', tone: 'hi', name: "Ô đổi màu" }); odd.userData.home = null;
    let v = 0;
    labels.push(live(() => V(X - 7.5, 6.4, 0), () => v < 0.15 ? "thống nhất: giống hệt nhau" : v > 0.85 ? "đa dạng: đã thay đổi, vẫn liên quan" : "thêm sự đa dạng", 'board'));
    ups.push(s => {
      v = M.sweep(M.U(s, 'unity'));
      tiles.forEach((m, i) => { const t = M.VARY[i]; m.scale.setScalar(lerp(1, t.s, v)); m.rotation.z = lerp(0, t.r, v); m.visible = !(i === 3 && v > 0.5); });
      odd.position.copy(tiles[3].position); odd.rotation.z = tiles[3].rotation.z; odd.scale.copy(tiles[3].scale); odd.visible = v > 0.5;
    });
  }

  // ---------- 1.3 contrast: a black square on a ground stepping from white to black ----------
  {
    const X = ST.contrast;
    const sc = asm('scale7', root, { title: "Thang sắc độ", sub: `${M.STEPS} bậc từ trắng đến đen` });
    for (let k = 0; k < M.STEPS; k++) swatch(sc, 1.6, 1.6, [X - 4.8 + k * 1.6, -0.4, 0], [['paper', 1], ['ink', M.inkOf(k)]], { name: `Bậc độ đậm nhạt ${k}` });
    const gd = asm('ground', root, { title: "Nền", sub: "hậu cảnh, độ sáng của nó thay đổi từng bậc" });
    const ground = swatch(gd, 9, 7, [X, 5.2, -0.2], [['paper', 1], ['ink', 0]], { name: "Nền" });
    const fg = asm('figure', root, { title: "Hình", sub: "một hình vuông đen: nó chỉ nổi bật khi nền sáng" });
    swatch(fg, 3, 3, [X, 5.2, 0.2], [['paper', 1], ['ink', M.inkOf(M.FIG_STEP)]], { name: "Hình vuông đen" });
    const pick = block(sc, 'red', "Bậc của nền");
    let k = 0;
    labels.push(mark('white', V(X - 5.2, -1.8, 0.4), 'tick'), mark('black', V(X + 5.4, -1.8, 0.4), 'tick'),
      live(() => V(X + 5, 8.2, 0), () => `cách nhau ${M.contrastOf(k, M.FIG_STEP)} bậc`, "vec red"));
    ups.push(s => {
      k = M.groundAt(s); setO(ground.films[0], M.inkOf(k));
      const x = X - 4.8 + k * 1.6; place(pick, x - 0.8, x + 0.8, 0.5, 0.65, -0.1, 0.1);
    });
  }

  // ---------- 1.4 balance: a seesaw, symmetrical then asymmetrical, level both times ----------
  {
    const X = ST.balance, Y = 2.2, U = 1.6;                          // U: world units per unit of distance
    const bm = asm('beam', root, { title: "Đường cân bằng", sub: "tâm của bức tranh, như điểm tựa của một chiếc bập bênh" });
    part(bm, box(14, 0.25, 1.4, 0.04), { pal: 'paper', name: "Thanh đòn", pos: [X, Y, 0] });
    part(bm, new THREE.ConeGeometry(0.9, 1.6, 3).rotateY(Math.PI / 6), { pal: 'dark', name: "Trục xoay", pos: [X, Y - 0.95, 0] });
    const lf = asm('left', root, { title: "Vế trái", sub: "một hình lớn, sáng" });
    const big = block(lf, 'paper', "Một hình lớn, sáng", { tone: 'hi' });
    const rt = asm('right', root, { title: "Vế phải", sub: "một hình nhỏ, tối xa giữa" });
    const small = block(rt, 'ink', "Một hình nhỏ, tối", { tone: 'hi' });
    const r0 = rod(bm, { r: 0.05, pal: 'blue', name: "Khoảng cách từ giữa" }), r1 = rod(bm, { r: 0.05, pal: 'blue', name: "Khoảng cách từ giữa" });
    let b = 0;
    const side = (w, d, dir, m) => { const s = 0.75 + 0.55 * w; place(m, X + dir * d * U - s / 2, X + dir * d * U + s / 2, Y + 0.12, Y + 0.12 + s, -s / 2, s / 2); };
    labels.push(live(() => V(X - 7, Y + 4.6, 0), () => b < 0.5 ? 'symmetrical' : 'asymmetrical', 'board'),
      live(() => V(X - 3.6, Y - 1.2, 0.8), () => `${b < 0.5 ? M.torque(M.SYM) : M.torque(M.ASYM.big)}`, "vec blue"),
      live(() => V(X + 3.6, Y - 1.2, 0.8), () => `${b < 0.5 ? M.torque(M.SYM) : M.torque(M.ASYM.small)}`, "vec blue"));
    ups.push(s => {
      b = M.balanceAt(s);
      const L = { w: lerp(M.SYM.w, M.ASYM.big.w, b), d: lerp(M.SYM.d, M.ASYM.big.d, b) }, R = { w: lerp(M.SYM.w, M.ASYM.small.w, b), d: lerp(M.SYM.d, M.ASYM.small.d, b) };
      side(L.w, L.d, -1, big); side(R.w, R.d, 1, small);
      paint(lf, b > 0.5 ? 'paper' : 'ink');
      setRod(r0, V(X, Y - 0.4, 0.8), V(X - L.d * U, Y - 0.4, 0.8)); setRod(r1, V(X, Y - 0.4, 0.8), V(X + R.d * U, Y - 0.4, 0.8));
    });
  }

  // ---------- 1.5 proportion: a standing figure measured in head-heights ----------
  {
    const X = ST.prop, H = M.HEAD, top = M.HEADS * H;
    const fi = asm('figure7', root, { title: "Hình", sub: `cao khoảng ${M.HEADS} đầu` });
    const p = (geo, pos, name) => part(fi, geo, { pal: 'paper', name, pos });
    p(new THREE.SphereGeometry(0.5, 24, 16).scale(0.8, 1, 0.85), [X, top - 0.5, 0], "Đầu");
    p(cyl(0.18, 0.4, 12), [X, top - 1.15, 0], "Cổ");
    p(box(1.9, 2.6, 0.9, 0.2), [X, top - 2.65, 0], "Thân");
    p(box(1.7, 0.8, 0.85, 0.2), [X, top - 4.25, 0], "Hông");
    for (const sx of [-1, 1]) {
      p(cyl(0.2, 3.1, 12, 0.24), [X + sx * 1.15, top - 3.3, 0], "Cánh tay");
      p(cyl(0.28, 3.6, 12, 0.34), [X + sx * 0.45, top - 6.3 + 0.55, 0], "Chân");
    }
    part(fi, cyl(0.04, 0.9, 8).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'hi', name: "Đường mắt: giữa chiều cao của đầu", pos: [X, top - M.EYES * H, 0.45] });
    const hd = asm('heads', root, { title: "Chiều cao đầu", sub: "cái đầu làm đơn vị đo" });
    const Y = V(X + 2.6, 0, 0);
    const marks = Array.from({ length: 8 }, (_, i) => { const m = block(hd, 'blue', `Đầu ${i + 1}`); return m; });
    let n = 0;
    labels.push(live(() => V(X + 4.2, top / 2, 0), () => `${n} heads`, "vec blue"), mark("mắt: ở giữa", () => V(X - 1.0, top - 0.5, 0.6), 'tick'));
    ups.push(s => {
      n = M.headsAt(s);
      marks.forEach((m, i) => { const h = Math.min(1, Math.max(0, n - i)); m.visible = h > 0; place(m, Y.x - 0.3, Y.x + 0.3, top - (i + h) * H + 0.04, top - i * H - 0.04, -0.3, 0.3); });
    });
  }

  return { labels, update: (s, look) => { for (const fn of ups) fn(s, look); } };
}
