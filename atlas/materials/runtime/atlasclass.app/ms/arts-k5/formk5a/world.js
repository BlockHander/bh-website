// The figure: one scene per idea along +x, the camera flying between them page by page. Shapes are flat card; forms are
// paper solids that take up room; texture is a surface you could touch. Colour code: red is the idea of the page (the
// shape growing depth, the form turning, the sculpture's top, the positive shape, the tree moving back, the finger
// feeling a surface); blue the second thing (the relief beside the sculpture in the round). Every list and moment comes
// from model.js.
import * as THREE from 'three';
import { sheet, slab, ngon, disc, rect, pen, path, V } from '../k5a.js';
import { part, box, cyl } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, pairs: 40, sculpt: 80, space: 120, depth: 160, texture: 200 };

const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const cap = s => s[0].toUpperCase() + s.slice(1);
// a tree drawn on paper, as one flat outline: trunk, then a triangle of leaves; its foot at the origin
const TREE = [[-0.15, 0], [0.15, 0], [0.15, 0.5], [0.8, 0.5], [0, 2.2], [-0.8, 0.5], [-0.15, 0.5]];
// a five-pointed star, ten corners alternating out and in
const STAR = Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.68 : 1.6; return [r * Math.cos(a), r * Math.sin(a)]; });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });

  // ---------- opener: a circle grows depth into a sphere, a square into a cube ----------
  {
    const ox = ST.open;
    const sg = asm('sphere0', root, { title: "Bulatan menjadi sfera", sub: "tambah kedalaman pada rupa yang rata dan ia memerlukan ruang" });
    const sp = part(sg, new THREE.SphereGeometry(1.4, 48, 32), { pal: 'red', tone: 'hi', name: "Bulatan, kemudian sfera", pos: [ox - 2.4, 0, 0] }); sp.userData.home = null;
    const cg = asm('cube0', root, { title: "Segi empat sama menjadi kubus", sub: "tinggi, lebar, dan kini kedalaman" });
    const cb = part(cg, box(2.4, 2.4, 2.4, 0.04), { pal: 'paper', tone: 'mid', name: "Segi empat sama, kemudian kubus", pos: [ox + 2.4, 0, 0] }); cb.userData.home = null;
    labels.push(live(() => V(ox - 2.4, -2.1, 0.2), () => M.depth(now) < 0.5 ? 'circle' : 'sphere'), live(() => V(ox + 2.4, -2.1, 0.2), () => M.depth(now) < 0.5 ? 'square' : 'cube'));
    ups.push(c => {
      const k = Math.max(M.depth(c), 0.02), a = 0.55 * k * M.sweep(c, M.RUN);
      sp.scale.set(1, 1, k); cb.scale.set(1, 1, k);
      sp.rotation.y = a; cb.rotation.set(0.25 * k, a + 0.5 * k, 0);
    });
  }

  // ---------- VA:Cr2 each flat shape above the form it comes from ----------
  {
    const ox = ST.pairs, xs = [-4.8, -1.6, 1.6, 4.8];
    const flat = { circle: disc(0.9), square: rect(1.6, 1.6), triangle: ngon(3, 1.05).map(([x, y]) => [x, y - 0.2]), rectangle: rect(1.2, 1.8) };
    const solid = { sphere: () => new THREE.SphereGeometry(0.9, 40, 28), cube: () => box(1.5, 1.5, 1.5, 0.03), cone: () => new THREE.ConeGeometry(0.85, 1.7, 48), cylinder: () => cyl(0.6, 1.8, 48) };
    M.PAIRS.forEach(([s, f], i) => {
      const x = ox + xs[i];
      slab(asm(s, root, { title: `A ${s}`, sub: "rupa yang rata: tinggi dan lebar" }), flat[s], { pal: 'paper', depth: 0.06, name: cap(s), pos: [x, 1.9, 0] });
      const g = new THREE.Group(); g.position.set(x, -1.5, 0); asm(f, root, { title: `A ${f}`, sub: "sebuah bentuk: tinggi, lebar dan kedalaman" }).add(g);
      part(g, solid[f](), { pal: f === 'cube' ? 'red' : 'paper', tone: f === 'cube' ? 'hi' : 'mid', name: cap(f) });
      mark(s, V(x, 0.55, 0.1)); mark(f, V(x, -2.9, 0.1));
      ups.push(c => { g.rotation.set(0.3, M.turn(c) + i * 0.4, 0); });
    });
  }

  // ---------- VA:Re7 a sculpture in the round turns; a relief stays on its wall ----------
  {
    const ox = ST.sculpt;
    const rg = asm('round', root, { title: "Arca bebas", sub: "bentuk yang boleh anda jalani mengelilinginya sepenuhnya" });
    part(rg, box(2.6, 0.8, 2.6, 0.04), { pal: 'base', tone: 'lo', name: "Pemegang", pos: [ox - 3.2, -2.6, 0] });
    const g = new THREE.Group(); g.position.set(ox - 3.2, 0, 0); rg.add(g);
    part(g, box(1.5, 1.5, 1.5, 0.04), { pal: 'paper', name: "Kubus", pos: [0, -1.45, 0] });
    part(g, cyl(0.45, 1.3, 40), { pal: 'paper', name: "Silinder", pos: [0.15, -0.05, 0.1] });
    part(g, new THREE.SphereGeometry(0.62, 40, 28), { pal: 'red', tone: 'hi', name: "Sfera", pos: [-0.1, 1.15, 0] });
    const lg = asm('relief', root, { title: "Bantuan", sub: "bentuk yang timbul daripada latar belakang yang rata, dilihat dari hadapan" });
    sheet(lg, 5, 4.6, [ox + 3, 0, -0.05], { pal: 'base', tone: 'lo', name: "Panel latar belakang", d: 0.2 });
    [[-1.2, 1, 0.7], [1.1, 0.9, 0.5], [0, -1.1, 0.8]].forEach(([x, y, r]) => { const m = part(lg, new THREE.SphereGeometry(r, 32, 20), { pal: 'blue', tone: 'mid', name: "Kubah timbul", pos: [ox + 3 + x, y, 0.05] }); m.scale.z = 0.4; });
    part(lg, box(1.2, 0.7, 0.3, 0.04), { pal: 'blue', name: "Blok timbul", pos: [ox + 4.2, -1.3, 0.15] });
    mark("dalam bentuk bulat", V(ox - 3.2, -3.4, 0.4)); mark('relief', V(ox + 3, -2.75, 0.2));
    ups.push(c => { g.rotation.y = M.turn(c); });
  }

  // ---------- VA:Re7 positive and negative space: a star cut from a card ----------
  {
    const ox = ST.space, cx = ox - 2;
    const ng = asm('negative', root, { title: "Ruang negatif", sub: "ruang di sekeliling dan di dalam: di sini, lubang itu dan kad di sekelilingnya" });
    const card = new THREE.Shape(rect(5.2, 5.2).map(([x, y]) => new THREE.Vector2(x, y)));
    card.holes.push(new THREE.Path(STAR.map(([x, y]) => new THREE.Vector2(x, y)).reverse()));
    slab(ng, card, { pal: 'paper', depth: 0.1, name: "Kad dengan lubang berbentuk bintang", pos: [cx, 0, 0] });
    const pg = asm('positive', root, { title: "Ruang positif", sub: "rupa itu sendiri: bintang" });
    const star = slab(pg, STAR, { pal: 'red', tone: 'hi', depth: 0.1, name: "Bintang", pos: [cx, 0, 0] }); star.userData.home = null;
    mark("ruang negatif", () => M.slide(now) > 0.5 ? V(cx, -3.1, 0.2) : null);
    labels.push(live(() => star.position.clone().add(V(0, -2.1, 0.2)), () => "ruang positif", 'mark'));
    ups.push(c => { const k = M.slide(c); star.position.set(cx + 4.8 * k, 0, 0.05 + 0.6 * Math.sin(Math.PI * k)); });
  }

  // ---------- VA:Cr2 space on flat paper: a tree moves back, getting smaller and higher, behind the others ----------
  {
    const ox = ST.depth;
    const pic = asm('picture', root, { title: "Sebuah gambar rata", sub: "sehelai kertas yang menunjukkan dekat dan jauh" });
    sheet(pic, 11, 7, [ox, 0, -0.1], { name: "Kertas" });
    pen(pic, { pal: 'ink', tone: 'lo', r: 0.03, n: 2, name: "Garis ufuk", pts: [V(ox - 5.3, 0.9, -0.05), V(ox + 5.3, 0.9, -0.05)] });
    const tg = asm('trees', root, { title: "Pokok yang kekal diam", sub: "satu dekat (besar, rendah pada halaman), satu jauh (kecil, tinggi)" });
    const tree = (g, pal, x, y, s, z, name) => { const m = slab(g, TREE, { pal, depth: 0.04, name, pos: [x, y, z] }); m.scale.set(s, s, 1); return m; };
    tree(tg, 'dark', ox - 3, -3.2, 1.5, 0, "Pokok yang dekat");
    tree(tg, 'dark', ox + 2.9, 0.4, 0.6, 0.2, "Pokok yang jauh");
    const mg = asm('moving', root, { title: "Sebatang pokok bergerak ke belakang", sub: "lebih kecil, lebih tinggi pada halaman, dan bertindih semasa ia bergerak" });
    const red = tree(mg, 'red', 0, 0, 1, 0, "Pokok yang bergerak"); red.userData.home = null;
    ups.push(c => {
      const a = M.away(c), s = 1.4 + (1.4 * M.FAR_SCALE - 1.4) * a;
      red.position.set(ox - 1.8 + 4 * a, -3.1 + 3.6 * a, 0.3 - 0.4 * a); red.scale.set(s, s, 1);
    });
    labels.push(live(() => V(ox + 4.2, -3, 0.2), () => M.away(now) > 0.5 ? "jauh: kecil, tinggi, di belakang" : "dekat: besar, rendah, di hadapan"));
  }

  // ---------- VA:Cr2 texture: two surfaces you can feel, and one that is drawn ----------
  {
    const ox = ST.texture, xs = [-3.8, 0, 3.8], W = 3;
    const [bx, rx, dx] = xs.map(x => ox + x), sp = W / M.BUMPS;
    const bg = asm('bumpy', root, { title: "Permukaan yang berbonjol", sub: "tekstur sebenar: jari anda boleh merasainya" });
    sheet(bg, W, W, [bx, 0, -0.05], { pal: 'base', tone: 'lo', name: "Jubin", d: 0.1 });
    const bump = new THREE.SphereGeometry(sp * 0.42, 16, 10);
    for (let i = 0; i < M.BUMPS; i++) for (let j = 0; j < M.BUMPS; j++) { const m = part(bg, bump, { pal: 'paper', tone: 'mid', name: "Bonjolan", pos: [bx - W / 2 + sp * (i + 0.5), -W / 2 + sp * (j + 0.5), 0] }); m.scale.z = 0.6; }
    const rg = asm('ridged', root, { title: "Permukaan beralur", sub: "tekstur sebenar: barisan rabung, seperti kain korduroi" });
    sheet(rg, W, W, [rx, 0, -0.05], { pal: 'base', tone: 'lo', name: "Jubin", d: 0.1 });
    for (let j = 0; j < M.BUMPS; j++) { const m = part(rg, cyl(sp * 0.36, W * 0.94, 24).rotateZ(Math.PI / 2), { pal: 'paper', name: "Permatang", pos: [rx, -W / 2 + sp * (j + 0.5), 0] }); m.scale.z = 0.6; }
    const dg = asm('drawn', root, { title: "Tekstur yang dilukis", sub: "tekstur tersirat: garisan yang hanya kelihatan kasar; kertas itu licin" });
    sheet(dg, W, W, [dx, 0, -0.05], { pal: 'board', tone: 'lo', name: "Kertas", d: 0.1 });
    for (let k = 0; k < 8; k++) for (const s of [1, -1]) {
      const t = -0.85 + k * 1.7 / 7, A = V(dx + t - 0.45 * s, -1.25, 0.02), B = V(dx + t + 0.45 * s, 1.25, 0.02);
      pen(dg, { pal: 'ink', r: 0.022, n: 2, name: "Garisan lorekan", pts: [A, B] });
    }
    const fg = asm('touch', root, { title: "Hujung jari", sub: "merasai bonjolan semasa ia bergerak melintasinya" });
    const tip = part(fg, new THREE.SphereGeometry(0.24, 24, 16), { pal: 'red', tone: 'hi', name: "Hujung jari" }); tip.userData.home = null;
    M.TEXTURES.forEach(([k, kind], i) => { mark(k, V(xs[i] + ox, -2, 0.1)); mark(kind, V(xs[i] + ox, -2.45, 0.1)); });
    ups.push(c => {
      const x = -W / 2 + sp * 0.5 + (W - sp) * M.roll(c), ph = (x + W / 2) / sp - 0.5;
      tip.position.set(bx + x, 0.25 * sp, 0.24 + sp * 0.25 + 0.12 * Math.cos(2 * Math.PI * ph));
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
