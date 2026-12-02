// The figure: one scene per idea along +x, the camera flying between them page by page. Shapes are cut from card and
// stand on the page. Colour code: red is the idea of the page (the newest piece of a pattern, the piece that comes next,
// the half that folds out to match, the small block that balances the big one, the focal point, the step of looking
// being taken); blue the second thing (the repeating unit, the half it matches, the parts round a centre, the hills in
// the picture). Every list and moment comes from model.js.
import * as THREE from 'three';
import { sheet, slab, ngon, disc, rect, pen, pop, V } from '../k5a.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, pattern: 40, sym: 80, balance: 120, emph: 160, look: 200 };

const out = c => 1 - M.smooth(0.93, 0.995, M.U(c));    // what was added is taken away at the end of a run
const OUTLINE = { A: disc(0.38), B: rect(0.7, 0.7), C: ngon(3, 0.46).map(([x, y]) => [x, y - 0.1]) };
// a butterfly's left wing: two lobes, closed along the body's line (x = 0)
const WING = Array.from({ length: 97 }, (_, i) => { const a = Math.PI / 2 + Math.PI * i / 96, r = 1.9 * (0.5 + 0.5 * Math.abs(Math.sin(2 * a))); return [r * Math.cos(a), r * Math.sin(a)]; });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  const piece = (g, k, pal, name) => slab(g, OUTLINE[k], { pal, depth: 0.12, name: name ?? M.SHAPE_OF[k][0].toUpperCase() + M.SHAPE_OF[k].slice(1) });

  // ---------- opener: a pattern built piece by piece ----------
  {
    const ox = ST.open;
    const g = asm('row0', root, { title: "Sebuah corak", sub: "bulatan, segi empat sama, bulatan, segi empat sama: dua yang sama, berulang kali" });
    const ps = [...M.OPEN].map((k, i) => { const m = piece(g, k, 'paper'); m.position.set(ox + (i - 4.5) * 1.05, 0, 0); m.userData.home = null; return m; });
    ups.push(c => { const n = M.openShown(c), o = out(c); ps.forEach((m, i) => { pop(m, n > i ? o : 0); m.material = shadeMat(i === n - 1 ? 'red' : 'paper'); }); });
  }

  // ---------- VA:Cr2 three patterns: the unit, shown twice, then what comes next ----------
  {
    const ox = ST.pattern, x0 = ox - 3.6, sp = 1.05;
    const ug = asm('units', root, { title: "Unit berulang", sub: "bahagian corak yang berulang" });
    const ng = asm('next', root, { title: "Apa yang seterusnya", sub: "unit itu bermula semula" });
    M.PATTERNS.forEach((unit, j) => {
      const y = 2.3 - j * 2.3, row = M.rowOf(unit), g = asm(unit.toLowerCase(), root, { title: `Corak ${unit}`, sub: `unitnya mempunyai ${unit.length} bahagian: ${[...unit].map(k => M.SHAPE_OF[k]).join(', ')}` });
      [...row].forEach((k, i) => piece(g, k, 'paper').position.set(x0 + i * sp, y, 0));
      const nx = piece(ng, M.nextOf(unit), 'red', "Bahagian seterusnya"); nx.position.set(x0 + row.length * sp, y, 0); nx.userData.home = null;
      const L = x0 - 0.45, R = x0 + (unit.length - 1) * sp + 0.45, t = y + 0.65;
      pen(ug, { pal: 'blue', r: 0.04, n: 6, name: "Kurungan di atas unit", pts: [V(L, t - 0.15, 0.1), V(L, t, 0.1), V(R, t, 0.1), V(R, t - 0.15, 0.1)] });
      mark(unit.split('').join(' '), V(x0 - 1.4, y, 0.1), "num sm");
      mark('?', () => M.guess(now) < 0.5 ? V(x0 + row.length * sp, y, 0.2) : null, "num red");
      ups.push(c => pop(nx, M.guess(c)));
    });
  }

  // ---------- VA:Re7 symmetry: one half folds out over the mirror line and matches the other ----------
  {
    const ox = ST.sym;
    const lg = asm('left', root, { title: "Satu perdua", sub: "sayap kiri" });
    slab(lg, WING, { pal: 'blue', depth: 0.08, name: "Sayap kiri", pos: [ox, 0, 0] });
    const spots = [[-1.1, 0.9, 0.3], [-0.9, -0.85, 0.22]];
    for (const [x, y, r] of spots) slab(lg, disc(r), { pal: 'paper', depth: 0.05, name: "Bintik", pos: [ox + x, y, 0.08] });
    const rg = asm('mirror', root, { title: "Separuh yang sepadan", sub: "rupa yang sama, diterbalikkan melintasi garis" });
    const hinge = new THREE.Group(); hinge.position.set(ox, 0, 0.02); rg.add(hinge);
    slab(hinge, WING.map(([x, y]) => [-x, y]).reverse(), { pal: 'red', tone: 'hi', depth: 0.08, name: "Sayap kanan" });
    for (const [x, y, r] of spots) slab(hinge, disc(r), { pal: 'paper', depth: 0.05, name: "Bintik", pos: [-x, y, 0.08] });
    hinge.traverse(o => { if (o.isMesh) o.userData.home = null; });
    const bg = asm('line', root, { title: "Paksi simetri", sub: "lipat di sini dan kedua-dua separuh sepadan" });
    part(bg, cyl(0.16, 2.6, 20), { pal: 'ink', tone: 'mid', name: "Badan", pos: [ox, 0, 0.12] });
    for (let k = -6; k <= 6; k += 2) part(bg, cyl(0.025, 0.4, 8), { pal: 'dark', tone: 'lo', name: "Paksi simetri", pos: [ox, k * 0.33, 0.3] });
    ups.push(c => { hinge.rotation.y = Math.PI * (1 - M.unfold(c)); });
  }

  // ---------- VA:Re7 a big block near the middle balances a small one far out; parts round a centre ----------
  {
    const ox = ST.balance, px = ox - 3.2, step = 1.5;
    const fg = asm('seesaw', root, { title: "Sebuah jungkat-jungkit", sub: "ia mendatar apabila kedua-dua sisi seimbang" });
    part(fg, new THREE.ConeGeometry(0.55, 1.1, 3), { pal: 'dark', tone: 'mid', name: "Pangsi", pos: [px, -2.25, 0] });
    const beam = new THREE.Group(); beam.position.set(px, -1.65, 0); fg.add(beam);
    part(beam, box(7, 0.16, 0.8, 0.03), { pal: 'paper', name: "Alang" });
    for (const d of [-2, -1, 1, 2]) part(beam, box(0.04, 0.2, 0.82, 0.01), { pal: 'ink', tone: 'lo', name: `Tandakan ${Math.abs(d)} langkah${Math.abs(d) > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''} keluar`, pos: [d * step, 0.02, 0] });
    const big = part(asm('big', root, { title: "Sebuah blok besar", sub: `berat ${M.BIG.w}, ${M.BIG.d} langkah dari tengah` }), box(1.25, 1.25, 0.8, 0.04), { pal: 'paper', name: "Blok besar" });
    const small = part(asm('small', root, { title: "Sebuah blok kecil", sub: `berat ${M.SMALL.w}: ia seimbang ${M.BALANCE_D} langkah keluar` }), box(0.8, 0.8, 0.6, 0.04), { pal: 'red', tone: 'hi', name: "Blok kecil" });
    big.userData.home = small.userData.home = null;
    const onBeam = (m, d, h) => m.position.copy(beam.localToWorld(V(d * step, 0.08 + h / 2, 0)));
    const rg = asm('radial', root, { title: "Keseimbangan radial", sub: `${M.PETALS} bahagian sepadan disusun mengelilingi pusat` });
    const wheel = new THREE.Group(); wheel.position.set(ox + 3.6, 0, 0); rg.add(wheel);
    const petal = Array.from({ length: 40 }, (_, i) => { const a = 2 * Math.PI * i / 40; return [0.42 * Math.cos(a), 1.2 + 0.75 * Math.sin(a)]; });
    for (let k = 0; k < M.PETALS; k++) { const m = slab(wheel, petal, { pal: 'blue', depth: 0.08, name: "Kelopak" }); m.rotation.z = k * 2 * Math.PI / M.PETALS; m.userData.home = null; }
    slab(wheel, disc(0.5), { pal: 'paper', depth: 0.14, name: "Pusat" });
    mark('asymmetrical', V(px, -3.4, 0.2)); mark('radial', V(ox + 3.6, -2.6, 0.2));
    ups.push(c => {
      beam.rotation.z = M.tilt(c); beam.updateMatrixWorld();
      onBeam(big, -M.BIG.d, 1.25); onBeam(small, M.smallD(c), 0.8);
      big.rotation.z = small.rotation.z = beam.rotation.z;
      wheel.rotation.z = -M.turn(c) / 4;   // a quarter turn a run: with 8 parts, the picture looks the same every eighth
    });
  }

  // ---------- VA:Re7 emphasis: one disc different from all the rest ----------
  {
    const ox = ST.emph, [C, R] = M.GRID, sp = 1.15;
    const cg = asm('crowd', root, { title: "Orang ramai", sub: "banyak benda yang serupa: mata bergerak melepasinya" });
    const fg = asm('focal', root, { title: "Titik fokus", sub: "yang berbeza: mata menuju ke situ dahulu" });
    for (let i = 0; i < C * R; i++) {
      const x = ox + (i % C - (C - 1) / 2) * sp, y = (R - 1) / 2 * sp - Math.floor(i / C) * sp;
      const m = slab(i === M.FOCAL ? fg : cg, disc(0.42), { pal: 'paper', depth: 0.12, name: i === M.FOCAL ? "Titik fokus" : "Cakera", pos: [x, y, 0] });
      if (i === M.FOCAL) { m.userData.home = null; ups.push(c => { const k = M.focus(c); m.material = shadeMat(k > 0.5 ? 'red' : 'paper'); m.scale.set(1 + 0.45 * k, 1 + 0.45 * k, 1); m.position.z = 0.3 * k; }); }
    }
  }

  // ---------- VA:Re7, Re8, Re9 looking at a picture, one step at a time ----------
  {
    const ox = ST.look, cy = 1.3;
    const ag = asm('artwork', root, { title: "Sebuah karya seni", sub: "sebuah landskap: bukit, sebuah rumah dan matahari" });
    sheet(ag, 5.4, 3.6, [ox, cy, -0.05], { name: "Kanvas" });
    for (const [x, y, w, h] of [[0, 1.9, 5.8, 0.18], [0, -1.9, 5.8, 0.18], [-2.8, 0, 0.18, 3.98], [2.8, 0, 0.18, 3.98]]) part(ag, box(w, h, 0.2, 0.02), { pal: 'ink', tone: 'mid', name: "Bingkai", pos: [ox + x, cy + y, 0] });
    slab(ag, Array.from({ length: 33 }, (_, i) => { const a = Math.PI * i / 32; return [1.6 * Math.cos(a), 1.1 * Math.sin(a)]; }), { pal: 'blue', depth: 0.06, name: "Bukit", pos: [ox - 1.1, cy - 1.75, 0] });
    slab(ag, Array.from({ length: 33 }, (_, i) => { const a = Math.PI * i / 32; return [1.3 * Math.cos(a), 0.8 * Math.sin(a)]; }), { pal: 'blue', depth: 0.06, name: "Bukit", pos: [ox + 1.4, cy - 1.75, 0.02] });
    slab(ag, disc(0.42), { pal: 'red', depth: 0.06, name: "Matahari", pos: [ox + 1.6, cy + 0.9, 0] });
    slab(ag, [[-0.35, 0], [0.35, 0], [0.35, 0.5], [0, 0.85], [-0.35, 0.5]], { pal: 'dark', depth: 0.08, name: "Dewan Perwakilan", pos: [ox - 0.6, cy - 0.75, 0.06] });
    const sg = asm('steps', root, { title: "Empat langkah melihat", sub: "memerihal, menganalisis, mentafsir, menilai" });
    const xs = [-4.5, -1.5, 1.5, 4.5];
    const cards = M.STEPS.map(([k, q], i) => {
      const m = part(sg, box(2.7, 1.3, 0.1, 0.03), { pal: 'board', tone: 'lo', name: `Langkah ${i + 1}: ${k}` }); m.userData.home = null;
      mark(`${i + 1}. ${k}`, () => m.position.clone().add(V(0, 0.25, 0.1)), 'mark');
      mark(q, () => m.position.clone().add(V(0, -0.25, 0.1)), 'mark');
      return m;
    });
    const bar = part(sg, box(2.7, 0.16, 0.16, 0.03), { pal: 'red', tone: 'hi', name: "Langkah yang sedang diambil" }); bar.userData.home = null;
    ups.push(c => { const k = M.stepNow(c); cards.forEach((m, i) => m.position.set(ox + xs[i], -2.3 + (i === k ? 0.2 : 0), i === k ? 0.25 : 0)); bar.position.set(ox + xs[k], -3.15, 0.2); });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
