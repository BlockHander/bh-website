// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Paper solids for the plates, the soil profile, the globe, the watershed, the orbit, the mountain range and the
// Pacific; graph paper (the calculus kit) for the temperature profile; a texture triangle drawn on a board.
// Colour code: red for what the page is about (magma, eroding topsoil, the soil sample, the temperature probe, the
// Hadley cells, the divide, Earth's tilted axis, the rising air parcel, warm surface water), blue for water and a
// second quantity (the sea, rain, clay, ozone and oxygen, surface winds, a beam of sunlight, cold upwelling water).
import * as THREE from 'three';
import { graphBoard, rod, setRod, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, liveTube, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { plates: 0, soil: 26, texture: 52, atmos: 80, winds: 106, shed: 132, sun: 160, shadow: 190, enso: 216 };
const D2R = Math.PI / 180;

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
// a thin dashed line between two world points, moved with .set(a, b)
function guide(parent, color = COLOR.axis) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.1, gapSize: 0.07 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); };
  return l;
}
// a mesh placed every frame (never by the explode springs)
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
// fade in and out at the ends of a 0…1 run
const ends = (u, e = 0.08) => Math.min(1, u / e, (1 - u) / e);
// a polygon in the x-y plane (a cross-section), extruded `depth` along z and centred on z = 0
const slab = (pts, depth) => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }).translate(0, 0, -depth / 2); };
// a fixed tube through world points
const tube = (parent, pts, { r = 0.03, pal = 'dark', tone = 'mid', name, closed = false } = {}) =>
  part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), Math.max(pts.length * 3, 16), r, 8, closed), { pal, tone, name });
// a polyline with arc-length lookup: at(u, out) for u in 0…1
function path(pts) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const tot = L.at(-1) || 1;
  return { pts, len: tot, at(u, out) {
    const s = Math.min(Math.max(u, 0), 1) * tot; let i = 1; while (i < L.length - 1 && L[i] < s) i++;
    const k = (s - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return out.copy(pts[i - 1]).lerp(pts[i], k);
  } };
}
// a seeded pseudo-random sequence, so the figure is the same every load
let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const ball = new THREE.SphereGeometry(1, 20, 14);

  // ---------- 4.1 plate tectonics: a mid-ocean ridge on the left, an ocean plate sinking under a continent ----------
  {
    const P = M.PLATE, x0 = ST.plates, D = 3, th = P.thick, xr = x0 + P.ridge, xt = x0 + P.trench, xl = x0 + P.left;
    const c = Math.cos(P.dip * D2R), sn = Math.sin(P.dip * D2R), yT = M.floorY(P.trench - P.ridge);
    const flatLen = P.trench - P.ridge;
    // the top of the right-hand plate, by arc length u from the ridge: flat, then down the slab
    const right = (u, out) => u <= flatLen ? out.set(xr + u, M.floorY(u), 0) : out.set(xt + (u - flatLen) * c, yT - (u - flatLen) * sn, 0);
    const slope = u => u <= flatLen ? Math.atan2(M.floorY(u + 0.01) - M.floorY(u), 0.01) : -P.dip * D2R;
    const top = [], bot = [];
    for (let u = 0.06; u <= flatLen; u += 0.25) { top.push([xr + u, M.floorY(u)]); }
    top.push([xt, yT]); top.push([xt + P.slab * c, yT - P.slab * sn]);
    const s0 = th * (1 - c) / sn;                                    // where the slab's underside meets the flat underside
    bot.push([xt + P.slab * c - th * sn, yT - P.slab * sn - th * c], [xt - th * sn + s0 * c, yT - th]);
    for (let u = flatLen - 0.25; u >= 0.06; u -= 0.25) bot.push([xr + u, M.floorY(u) - th]);
    bot.push([xr + 0.06, M.floorY(0.06) - th]);
    const oc = asm('ocean', root, { title: "Plat lautan", sub: "basalt tumpat, dibawa dari rabung ke parit dan ke bawah" });
    part(oc, slab([...top, ...bot], D), { pal: 'paper', tone: 'mid', name: "Litosfera lautan", ex: [0, 0, 0] });
    const lp = asm('west', root, { title: "Plat di sebelah lagi", sub: "bergerak ke arah bertentangan dari rabung yang sama" });
    const lt = []; for (let u = 0.06; u <= xr - xl + 1e-9; u += 0.2) lt.push([xr - u, M.floorY(u)]);
    lt.push([xl, M.floorY(xr - xl)]);
    part(lp, slab([...lt, ...lt.slice().reverse().map(([x, y]) => [x, y - th])], D), { pal: 'paper', tone: 'mid', name: "Litosfera lautan", ex: [-1, 0, 0] });
    // the continent: lighter crust riding over the slab, cut away so the melting shows
    const co = asm('cont', root, { title: "Plat benua", sub: "granit tebal dan ringan: terlalu terapung untuk tenggelam" });
    const cx1 = x0 + 6.6, yb = -2.4, xe = xt + (yT - yb) * c / sn;
    part(co, slab([[xt + 0.05, yT + 0.02], [xt + 0.9, 0.4], [cx1, 0.4], [cx1, yb], [xe, yb]], D - 0.02), { pal: 'base', tone: 'mid', name: "Kerak benua", mat: shadeMat('base', { opacity: 0.55 }), ex: [0, 1.2, 0] });
    const vx = x0 + 4.4;
    part(co, new THREE.ConeGeometry(0.9, 1.1, 32), { pal: 'paper', tone: 'mid', pos: [vx, 0.95, 0], name: "Gunung berapi", ex: [0, 1.2, 0] });
    const ma = asm('mantle', root, { title: "Astenosfera", sub: "mantel atas yang panas, mengalir perlahan di bawah plat" });
    part(ma, box(cx1 - xl, 4.6, D - 0.1, 0.02), { pal: 'base', tone: 'faint', pos: [(xl + cx1) / 2, -1.4 - 2.3, 0], name: "Astenosfera", mat: shadeMat('base', { opacity: 0.45 }) });
    const sea = asm('sea', root, { title: "Lautan", sub: "paling dalam di parit, paling cetek di atas rabung" });
    part(sea, box(xt + 0.8 - xl, 0.05, D, 0.01), { pal: 'blue', tone: 'lo', pos: [(xl + xt + 0.8) / 2, -0.02, 0], name: "Permukaan laut", mat: shadeMat('blue', { opacity: 0.4 }) });
    // magnetic stripes: rock records the field as it cools at the ridge, then rides away on both sides
    const stripeGeo = new THREE.BoxGeometry(1, 0.035, D - 0.02), stripes = [];
    const starts = []; { let o = 0; M.STRIPES.forEach((w, i) => { if (i % 2 === 0) starts.push([o, w]); o += w; }); }
    for (const side of [1, -1]) for (let k = 0; k < (side > 0 ? 7 : 3); k++) for (const [o, w] of starts)
      stripes.push({ side, o: o + k * P.stripe, w, m: mover(side > 0 ? oc : lp, stripeGeo, { pal: 'dark', tone: 'mid', name: "Jalur magnet" }) });
    const Lr = flatLen + P.slab, Ll = xr - xl, q = V();
    ups.push(s => stripes.forEach(S => {
      const L = S.side > 0 ? Lr : Ll, a = Math.max(0, S.o + M.drift(s.c) - P.stripe), b = Math.min(L, S.o + M.drift(s.c) - P.stripe + S.w);
      S.m.visible = b - a > 0.01; if (!S.m.visible) return;
      const u = (a + b) / 2;
      if (S.side > 0) right(u, q); else q.set(xr - u, M.floorY(u), 0);
      S.m.position.set(q.x, q.y + 0.018, 0); S.m.scale.set(b - a, 1, 1); S.m.rotation.z = S.side > 0 ? slope(u) : -slope(u);
    }));
    // magma rising under the ridge, and melt rising off the slab to the volcano
    const rg = asm('ridge', root, { title: "Sempadan mencapah", sub: "magma menyembur naik di antara plat yang bergerak berjauhan: dasar laut baharu" });
    const ag = asm('melt', root, { title: "Peleburan di atas papak", sub: "air daripada plat yang tenggelam melebur mantel: magma untuk gunung berapi" });
    const ys = yT - (vx - xt) * sn / c;
    const rise = [...Array(6)].map((_, i) => ({ m: mover(rg, ball, { pal: 'red', tone: 'hi', name: "Magma" }), i, a: V(xr + 0.25 * Math.sin(i * 2.1), -5.6, 0), b: V(xr, M.floorY(0) + 0.05, 0) }));
    const melt = [...Array(6)].map((_, i) => ({ m: mover(ag, ball, { pal: 'red', tone: 'hi', name: "Magma" }), i, a: V(vx + 0.2 * Math.sin(i * 1.7) - 0.4, ys + 0.1, 0), b: V(vx, 1.45, 0) }));
    part(rg, box(0.08, 0.6, D - 0.02, 0.01), { pal: 'red', tone: 'mid', pos: [xr, M.floorY(0) - 0.32, 0], name: "Retakan" });
    ups.push(s => [...rise, ...melt].forEach(R => {
      const u = M.frac(2 * s.c / P.run + R.i / 6);
      R.m.position.copy(R.a).lerp(R.b, u); R.m.scale.setScalar(0.11 * Math.max(0, ends(u, 0.12)));
    }));
    // earthquake foci down the slab
    const qg = asm('quakes', root, { title: "Fokus gempa bumi", sub: "semakin dalam sepanjang plat yang tenggelam" });
    const foci = [0.5, 1.3, 2.1, 2.9, 3.7].map(d => ({ p: V(xt + d * c - 0.1 * sn, yT - d * sn - 0.1 * c, 0.6) }));
    foci.forEach(F => { F.m = mover(qg, ball, { pal: 'ink', tone: 'hi', name: "Fokus gempa bumi" }); F.m.position.copy(F.p); });
    ups.push(s => foci.forEach((F, i) => F.m.scale.setScalar(0.04 + 0.12 * M.quake(i, s.c))));
    // which way the plates move
    const mv = asm('motion', root, { title: "Gerakan plat", sub: `kira-kira ${M.SPREAD.rate} cm setahun: sepantas kuku tumbuh` });
    setArrow(arrow(mv, 'dark', { name: "Gerakan plat" }), V(xr - 0.5, 0.5, 0), V(-1.6, 0, 0));
    setArrow(arrow(mv, 'dark', { name: "Gerakan plat" }), V(xr + 0.5, 0.5, 0), V(1.6, 0, 0));
    setArrow(arrow(mv, 'dark', { name: "Gerakan plat" }), V(cx1 - 0.3, 1.0, 0), V(-1.1, 0, 0));
    labels.push(mark("rabung tengah lautan", () => V(xr, 1.05, 0), 'board'), mark('trench', () => V(xt - 0.1, yT - 0.35, D / 2), 'tick'),
      mark('volcano', () => V(vx, 1.85, 0)), mark("plat lautan", () => V(xr + 3, M.floorY(3) - 0.35, D / 2), 'tick'),
      mark("plat benua", () => V(cx1 - 1.0, -0.4, D / 2), 'tick'), mark('asthenosphere', () => V(xl + 1.8, -4.4, D / 2), 'tick'),
      mark('earthquakes', () => V(xt + 3.6 * c + 0.9, yT - 3.6 * sn - 0.2, D / 2), 'tick'), mark("jalur magnet", () => V(xr - 1.6, M.floorY(1.6) + 0.35, D / 2), 'tick'));
  }

  // ---------- 4.2 soil formation and erosion: a profile, grass on the left half, bare ground on the right ----------
  {
    const x0 = ST.soil, W = 6, D = 3, cm = 32, y = d => -d / cm;
    const pals = { hO: 'ink', hA: 'dark', hE: 'board', hB: 'base', hC: 'paper', hR: 'dark' };
    M.HORIZONS.forEach((H, i) => {
      const g = asm(H.key, root, { title: H.name, sub: `${H.top}–${H.bot} cm: ${H.what}` });
      part(g, box(W, (H.bot - H.top) / cm, D, 0.02), { pal: pals[H.key], tone: H.key === 'hO' ? 'lo' : 'mid', pos: [x0, (y(H.top) + y(H.bot)) / 2, 0], name: H.name, ex: [0, 0, 0.5 + 0.35 * i] });
      if (H.key === 'hC') for (let k = 0; k < 9; k++) part(g, new THREE.DodecahedronGeometry(0.16 + 0.1 * rand()), { pal: 'dark', tone: 'mid', pos: [x0 - 2.5 + k * 0.62, y(H.top + 8 + 26 * rand()), D / 2 - 0.05], name: "Batuan terluluhawa", ex: [0, 0, 0.5 + 0.35 * i] });
      labels.push(mark(H.name.replace(' horizon', ''), () => V(x0 - W / 2 - 0.35, (y(H.top) + y(H.bot)) / 2, D / 2), 'tick'));
    });
    const gr = asm('grass', root, { title: "Litupan tumbuhan", sub: "akar menahan tanah; daun memecahkan jatuhan hujan" });
    const blade = new THREE.ConeGeometry(0.07, 0.5, 8).translate(0, 0.25, 0);
    for (let k = 0; k < 36; k++) part(gr, blade, { pal: 'paper', tone: 'mid', pos: [x0 - 2.85 + 2.7 * rand(), 0, -1.35 + 2.7 * rand()], name: "Rumput" });
    // rain over the whole block; on the grassed half it soaks in, on the bare half it runs off with the topsoil
    const rn = asm('rain', root, { title: "Hujan", sub: "air yang sama ada meresap atau mengalir pergi" });
    const drop = new THREE.CapsuleGeometry(0.035, 0.14, 4, 8);
    const drops = [...Array(14)].map((_, i) => ({ m: mover(rn, drop, { pal: 'blue', tone: 'hi', name: "Titisan hujan" }), x: x0 - 2.8 + 5.6 * rand(), z: -1.3 + 2.6 * rand(), ph: i / 14 }));
    const inf = asm('infil', root, { title: "Penyusupan dan larut lesap", sub: "air membawa mineral terlarut dan tanah liat ke bawah ke ufuk B" });
    const seep = [...Array(6)].map((_, i) => ({ m: mover(inf, ball, { pal: 'blue', tone: 'hi', name: "Air meresap" }), x: x0 - 2.6 + 0.45 * i, ph: i / 6 }));
    const er = asm('erosion', root, { title: "Hakisan", sub: `tanah atas dibawa pergi oleh air larian: kira-kira ${M.EROSION.bare} t/ha setahun daripada tanah gondol` });
    const grain = new THREE.BoxGeometry(0.1, 0.07, 0.1);
    const st = asm('stream', root, { title: "Sebatang sungai", sub: "tempat tanah terhakis berakhir sebagai mendapan" });
    part(st, box(1.3, 0.3, D, 0.02), { pal: 'blue', tone: 'lo', pos: [x0 + W / 2 + 0.65, -0.55, 0], name: "Sungai", mat: shadeMat('blue', { opacity: 0.7 }) });
    const grains = [...Array(12)].map((_, i) => {
      const z = -1.2 + 2.4 * rand(), x = x0 + 0.3 + 2.5 * rand();
      return { m: mover(er, grain, { pal: 'red', tone: 'hi', name: "Tanah atas" }), ph: i / 12,
        p: path([V(x, 0.04, z), V(x0 + W / 2 + 0.02, 0.04, z), V(x0 + W / 2 + 0.45, -0.38, z), V(x0 + W / 2 + 0.65, -0.4, z + 1.2)]) };
    });
    ups.push(s => {
      const u0 = s.c / M.SOIL.run;
      drops.forEach(d => { const u = M.frac(u0 * 2 + d.ph); d.m.position.set(d.x, 2.8 * (1 - u) + 0.05, d.z); d.m.visible = u < 0.98; });
      seep.forEach(d => { const u = M.frac(u0 + d.ph); d.m.position.set(d.x, y(5 + 50 * u), D / 2 + 0.04); d.m.scale.setScalar(0.08 * Math.max(0, ends(u, 0.15))); });
      grains.forEach(g => { const u = M.frac(u0 + g.ph); g.p.at(u, g.m.position); g.m.scale.setScalar(Math.max(0, ends(u, 0.1))); g.m.rotation.set(5 * u, 3 * u, 0); });
    });
    labels.push(mark("litupan rumput", () => V(x0 - 1.5, 0.95, 0), 'board'), mark("tanah terdedah", () => V(x0 + 1.5, 0.95, 0), 'board'),
      mark('stream', () => V(x0 + W / 2 + 0.7, -0.95, D / 2), 'tick'));
  }

  // ---------- 4.3 soil texture: the USDA triangle, a sample moving through it, and its settling jar ----------
  {
    const x0 = ST.texture, s = 0.075, ox = x0 - 6.2, oy = -3.4, h = Math.sqrt(3) / 2;
    const T = (sand, clay, z = 0) => V(ox + (100 - sand - clay + clay / 2) * s, oy + clay * h * s, z);
    const tri = asm('triangle', root, { title: "Segi tiga tekstur", sub: "setiap tanah ialah satu titik: peratusan pasir, kelodak dan tanah liatnya berjumlah 100" });
    part(tri, slab([[0, 0], [100 * s, 0], [50 * s, 100 * h * s]], 0.05).translate(ox, oy, -0.04), { pal: 'board', tone: 'faint', name: "Segi tiga tekstur" });
    const grid = [];
    for (let p = 10; p < 100; p += 10) grid.push(...T(100 - p, p, 0.003).toArray(), ...T(0, p, 0.003).toArray(),      // clay p: horizontal
      ...T(p, 0, 0.003).toArray(), ...T(p, 100 - p, 0.003).toArray(),                                                     // sand p: parallel to the right side
      ...T(100 - p, 0, 0.003).toArray(), ...T(0, 100 - p, 0.003).toArray());                                              // silt p: parallel to the left side
    lines(tri, grid, COLOR.grid);
    for (const [a, b] of [[[100, 0], [0, 0]], [[0, 0], [0, 100]], [[0, 100], [100, 0]]]) setRod(rod(tri, { r: 0.03, pal: 'ink', tone: 'hi', name: "Pinggir" }), T(...a, 0.02), T(...b, 0.02));
    const cl = asm('classes', root, { title: "Kelas tekstur", sub: "dua belas nama USDA, masing-masing satu kawasan dalam segi tiga" });
    for (const [a, b] of M.TEX_LINES) setRod(rod(cl, { r: 0.017, pal: 'dark', tone: 'mid', name: "Sempadan kelas" }), T(...a, 0.02), T(...b, 0.02));
    labels.push(...M.TEX_NAMES.map(([n, sa, c]) => mark(n, () => T(sa, c, 0.05), 'tick')),
      ...[20, 40, 60, 80].flatMap(p => [mark(`${p}`, () => T(100 - p, p).add(V(-0.3, 0, 0)), 'tick'), mark(`${p}`, () => T(0, 100 - p).add(V(0.35, 0.05, 0)), 'tick'), mark(`${p}`, () => T(p, 0).add(V(-0.1, -0.3, 0)), 'tick')]),
      mark("% tanah liat", () => T(50, 50).add(V(-1.3, 0.3, 0)), 'axis'), mark("% kelodak", () => T(0, 50).add(V(1.2, 0.3, 0)), 'axis'), mark("% pasir", () => T(50, 0).add(V(0, -0.75, 0)), 'axis'));
    // the sample and the three readings: clay straight left, silt up to the right side, sand down to the base
    const sg = asm('sample', root, { title: "Satu sampel tanah", sub: "baca tanah liat melintang, kelodak ke atas ke kanan, pasir ke bawah ke dasar" });
    const pt = mover(sg, new THREE.SphereGeometry(0.13, 24, 16), { pal: 'red', tone: 'hi', name: "Contoh" });
    const rc = rod(sg, { r: 0.016, pal: 'red', name: "Bacaan tanah liat" }), rs = rod(sg, { r: 0.016, pal: 'red', name: "Bacaan kelodak" }), rd = rod(sg, { r: 0.016, pal: 'red', name: "Bacaan pasir" });
    // the jar: layers settle by grain size, sand at the bottom, then silt, then clay
    const jx = x0 + 4.6, jy = -3.4, JH = 4.2, JR = 0.9;
    const jar = asm('jar', root, { title: "Balang pemendapan", sub: "tanah digoncang dalam air: butir terbesar termendap dahulu" });
    part(jar, cyl(JR + 0.06, JH + 0.6, 40), { pal: 'paper', tone: 'lo', pos: [jx, jy + (JH + 0.6) / 2, 0], name: "Balang", mat: shadeMat('paper', { opacity: 0.25 }) });
    const layer = (key, title, pal) => mover(asm(key, root, { title, sub: "ketinggiannya ialah bahagiannya daripada sampel" }), cyl(JR, 1, 40), { pal, tone: 'mid', name: title });
    const L = [layer('sandL', "Lapisan pasir", 'dark'), layer('siltL', "Lapisan kelodak", 'base'), layer('clayL', "Lapisan tanah liat", 'blue')];
    let cur = M.sample(0);
    ups.push(st => {
      cur = M.sample(st.c); const [sa, si, c] = cur, p = T(sa, c, 0.07);
      pt.position.copy(p);
      setRod(rc, p, T(100 - c, c, 0.06)); setRod(rs, p, T(0, 100 - si, 0.06)); setRod(rd, p, T(sa, 0, 0.06));
      let y0 = jy + 0.05; [sa, si, c].forEach((v, i) => { const hh = Math.max(v / 100 * JH, 0.001); L[i].scale.set(1, hh, 1); L[i].position.set(jx, y0 + hh / 2, 0); y0 += hh; });
    });
    const r = () => M.pctRound(cur);
    labels.push(
      { cls: 'tick', html: '', at: () => V(jx + JR + 1.1, jy + 0.05 + cur[0] / 200 * JH, 0), text: () => `pasir ${r()[0]}%` },
      { cls: 'tick', html: '', at: () => V(jx + JR + 1.1, jy + 0.05 + (cur[0] + cur[1] / 2) / 100 * JH, 0), text: () => `kelodak ${r()[1]}%` },
      { cls: 'tick', html: '', at: () => V(jx + JR + 1.1, jy + 0.05 + (cur[0] + cur[1] + cur[2] / 2) / 100 * JH, 0), text: () => `tanah liat ${r()[2]}%` },
      { cls: 'mark', html: '', at: () => T(cur[0], cur[2]).add(V(0, 0.4, 0.1)), text: () => M.texture(...r()) });
  }

  // ---------- 4.4 the atmosphere: temperature against altitude, layer by layer; and what dry air is made of ----------
  {
    const x0 = ST.atmos;
    const B = graphBoard(root, { at: [x0 - 2.6, -4.3, 0], x: [-100, 100], y: [0, M.ATM.top], unit: [0.04, 0.07], grid: [20, 10], ticks: [50, 20] });
    M.LAYERS.forEach((Ly, i) => {
      const g = asm(Ly.key, root, { title: Ly.name, sub: `${Ly.lo}–${Ly.hi} km: suhu ${Ly.trend}` });
      const a = B.P(-100, Ly.lo, 0.004), b = B.P(100, Ly.hi, 0.004);
      part(g, new THREE.BoxGeometry(b.x - a.x, b.y - a.y, 0.01), { pal: i % 2 ? 'base' : 'board', tone: 'faint', pos: [(a.x + b.x) / 2, (a.y + b.y) / 2, 0.004], name: Ly.name, mat: shadeMat(i % 2 ? 'base' : 'board', { opacity: 0.6 }) });
      labels.push(mark(Ly.name.toLowerCase(), () => B.P(100, (Ly.lo + Ly.hi) / 2).add(V(1.3, 0, 0)), 'tick'));
    });
    const oz = asm('ozone', root, { title: "Lapisan ozon", sub: `${M.OZONE.lo}–${M.OZONE.hi} km: O₃ menyerap cahaya ultraungu, memanaskan stratosfera` });
    { const a = B.P(-100, M.OZONE.lo, 0.01), b = B.P(100, M.OZONE.hi, 0.01);
      part(oz, new THREE.BoxGeometry(b.x - a.x, b.y - a.y, 0.012), { pal: 'blue', tone: 'faint', pos: [(a.x + b.x) / 2, (a.y + b.y) / 2, 0.01], name: "Lapisan ozon", mat: shadeMat('blue', { opacity: 0.3 }) }); }
    const tg = asm('tcurve', root, { title: "Profil suhu", sub: "Atmosfera Piawai A.S. (1976)" });
    const n = 240, geo = liveTube(n, 0.04, 10), pts = [];
    for (let i = 0; i <= n; i++) { const z = M.ATM.top * i / n; pts.push(B.P(M.tempAt(z), z, 0.04)); }
    geo.update(pts); part(tg, geo, { pal: 'ink', tone: 'hi', name: "Suhu" });
    const pg = asm('probe', root, { title: "Bacaan belon cuaca", sub: "suhu pada altitudnya" });
    const pr = mover(pg, new THREE.SphereGeometry(0.13, 24, 16), { pal: 'red', tone: 'hi', name: "Prob" });
    const gh = guide(root), gv = guide(root);
    labels.push(...B.tickLabels({ xName: "suhu (°C)", yName: "altitud (km)" }), mark("lapisan ozon", () => B.P(-60, (M.OZONE.lo + M.OZONE.hi) / 2, 0.05), 'tick'));
    ups.push(s => {
      const z = M.altitude(s.c), t = M.tempAt(z), p = B.P(t, z, 0.08);
      pr.position.copy(p); gh.set(B.P(-100, z, 0.03), p); gv.set(B.P(t, 0, 0.03), p);
    });
    // dry air, one ball per percent
    const cx = x0 + 4.6, cy = -2.2, d = 0.3, kinds = [['n2', "Nitrogen, N₂", 'paper', 78], ['o2', "Oksigen, O₂", 'blue', 21], ['ar', "Argon dan selebihnya", 'dark', 1]];
    let k = 0;
    for (const [key, title, pal, nn] of kinds) {
      const g = asm(key, root, { title, sub: `${key === 'ar' ? M.AIR[2][2] + "% argon, kemudian CO₂ pada kira-kira " + M.CO2_PPM + ' ppm' : M.AIR[key === 'n2' ? 0 : 1][2] + "% udara kering"}` });
      for (let j = 0; j < nn; j++, k++) part(g, new THREE.SphereGeometry(0.12, 14, 10), { pal, tone: 'mid', pos: [cx + (k % 10) * d, cy + Math.floor(k / 10) * d, 0], name: title, ex: [0, 0, key === 'n2' ? 0 : 1] });
    }
    labels.push(mark("udara kering: setiap bola 1%", () => V(cx + 1.35, cy + 3.3, 0), 'board'));
  }

  // ---------- 4.5 global wind patterns: three cells a hemisphere, and the surface winds they drive ----------
  {
    const x0 = ST.winds, R = 3, C = V(x0, 0, 0);
    const gl = asm('globe', root, { title: "Bumi", sub: "dipanaskan paling banyak di khatulistiwa, berputar ke timur" });
    part(gl, new THREE.SphereGeometry(R, 64, 40), { pal: 'paper', tone: 'mid', pos: C.toArray(), name: "Bumi" });
    for (const lat of [0, 30, -30, 60, -60]) part(gl, new THREE.TorusGeometry(R * Math.cos(lat * D2R) + 0.005, lat ? 0.01 : 0.018, 6, 96).rotateX(Math.PI / 2), { pal: 'dark', tone: lat ? 'faint' : 'lo', pos: [x0, R * Math.sin(lat * D2R), 0], name: lat ? `${Math.abs(lat)}° ${lat > 0 ? 'N' : 'S'}` : "Khatulistiwa" });
    part(gl, cyl(0.03, 2 * R + 1.2, 12), { pal: 'ink', tone: 'mid', pos: C.toArray(), name: "Paksi" });
    // the cells, drawn on the right-hand edge with their height exaggerated
    const at = (lat, z, out = V()) => { const r = R + 0.15 + 1.05 * z; return out.set(x0 + r * Math.cos(lat * D2R), r * Math.sin(lat * D2R), 0); };
    const meta = { hadley: "udara hangat naik di khatulistiwa, turun berhampiran 30°", ferrel: "digerakkan di antara dua yang lain: turun pada 30°, naik pada 60°", polar: "udara sejuk tenggelam di kutub, naik berhampiran 60°" };
    const toks = [];
    for (const cell of M.CELLS) {
      const [key, name] = cell, g = asm(key, root, { title: name, sub: meta[key] }), red = key === 'hadley';
      for (const south of [false, true]) {
        const pts = []; for (let i = 0; i < 48; i++) pts.push(at(...M.cellPoint(cell, i / 48, south)));
        tube(g, pts, { r: 0.022, pal: red ? 'red' : 'dark', tone: red ? 'mid' : 'lo', name, closed: true });
        for (let j = 0; j < M.WIND.perLoop; j++) toks.push({ cell, south, j, m: mover(g, new THREE.SphereGeometry(0.12, 16, 12), { pal: red ? 'red' : 'ink', tone: 'hi', name: "Bungkusan udara" }) });
      }
    }
    ups.push(s => toks.forEach(T => at(...M.cellPoint(T.cell, M.frac(s.c / M.WIND.run + T.j / M.WIND.perLoop), T.south), T.m.position)));
    // surface winds on the near face, turned by the Coriolis effect: right in the north, left in the south
    for (const w of M.SURFACE) {
      const g = asm(w.key, root, { title: w.name, sub: `${w.from}–${w.to}° U bertiup ${w.blow}; bercermin di selatan` });
      for (const sgn of [1, -1]) for (const lon of [-38, -12]) {
        const ph = sgn * (w.from + w.to) / 2 * D2R, la = lon * D2R, rr = R + 0.12;
        const p = V(rr * Math.cos(ph) * Math.sin(la), rr * Math.sin(ph), rr * Math.cos(ph) * Math.cos(la)).add(C);
        const east = V(Math.cos(la), 0, -Math.sin(la)), north = V(-Math.sin(ph) * Math.sin(la), Math.cos(ph), -Math.sin(ph) * Math.cos(la));
        const v = east.multiplyScalar(w.dir[0]).add(north.multiplyScalar(w.dir[1] * sgn)).multiplyScalar(w.key === 'easterlies' ? 0.75 : 1.1);
        setArrow(arrow(g, 'blue', { r: 0.035, head: 0.22, headR: 0.1, name: w.name }), p.clone().addScaledVector(v, -0.5), v);
      }
      labels.push(mark(w.name.toLowerCase(), () => V(x0 - R - 0.2, R * Math.sin((w.from + w.to) / 2 * D2R) + 0.1, 1.2), 'tick'));
    }
    labels.push(mark("udara naik, hujan lebat", () => at(0, 1.25).add(V(2.0, 0, 0)), 'tick'), mark("30° U: udara kering tenggelam, gurun", () => at(30, 1.2).add(V(2.6, 0.2, 0)), 'tick'),
      mark("60° U: udara naik, hujan", () => at(60, 1.25).add(V(2.0, 0.5, 0)), 'tick'), mark('equator', () => V(x0 - R + 0.6, -0.35, 1.2), 'tick'),
      mark("ketinggian dibesarkan", () => V(x0 + R + 1.4, -R - 1.2, 0), 'tick'));
  }

  // ---------- 4.6 watersheds: a valley between two divides, rain draining to one outlet ----------
  {
    const x0 = ST.shed, S = M.SHED, base = -0.8;
    const g = new THREE.BoxGeometry(2 * S.halfW, 1, 2 * S.halfL, 84, 1, 60), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) > 0 ? M.height(p.getX(i), p.getZ(i)) : base);
    g.translate(x0, 0, 0); g.computeVertexNormals();
    const land = asm('land', root, { title: "Tanah", sub: "setiap cerun menghantar airnya menuruni bukit ke titik terendah" });
    part(land, g, { pal: 'paper', tone: 'lo', name: "Daratan" });
    const W = (x, z, lift = 0.04) => V(x0 + x, M.height(x, z) + lift, z);
    const sm = asm('streamS', root, { title: "Sungai", sub: "mengumpul air larian dan membawanya ke saluran keluar" });
    const zs = []; for (let z = -S.halfL; z <= S.halfL + 1e-9; z += 0.25) zs.push(z);
    tube(sm, zs.map(z => W(0, z, 0.03)), { r: 0.07, pal: 'blue', tone: 'hi', name: "Sungai" });
    part(sm, box(2.4, 0.28, 1.2, 0.04), { pal: 'blue', tone: 'mid', pos: [x0, -0.12, S.halfL + 0.6], name: "Tasik di saluran keluar" });
    const dv = asm('divide', root, { title: "Pemisah air", sub: "puncak rabung: hujan di kedua-dua belah mengalir ke saluran keluar yang berbeza" });
    for (const sx of [-1, 1]) tube(dv, zs.map(z => W(sx * S.X, z, 0.05)), { r: 0.05, pal: 'red', tone: 'hi', name: "Pemisah air" });
    // raindrops: fall, then follow the steepest way down
    const inG = asm('inside', root, { title: "Hujan di dalam pemisah air", sub: "semuanya sampai ke saluran keluar ini" });
    const outG = asm('outside', root, { title: "Hujan di luar pemisah air", sub: "ia mengalir ke lembangan sungai seterusnya" });
    const dh = (x, z) => [(M.height(x + 0.01, z) - M.height(x - 0.01, z)) / 0.02, (M.height(x, z + 0.01) - M.height(x, z - 0.01)) / 0.02];
    const drops = [];
    for (let i = 0; i < S.drops; i++) {
      let x = -4 + 8 * (i + 0.5) / S.drops + 0.15 * (rand() - 0.5), z = -2.6 + 4.2 * rand();
      const pts = [V(x0 + x, 3.6, z)], inside = Math.abs(x) < S.X;
      for (let k = 0; k < 600; k++) {
        pts.push(W(x, z, 0.08));
        if (inside && Math.abs(x) < 0.07) { for (let zz = z + 0.25; zz < S.halfL + 0.6; zz += 0.25) pts.push(zz < S.halfL ? W(0, zz, 0.1) : V(x0, 0.08, zz)); break; }
        if (Math.abs(x) > S.halfW - 0.05 || z > S.halfL - 0.05) break;
        const [gx, gz] = dh(x, z), n = Math.hypot(gx, gz) || 1; x -= 0.05 * gx / n; z -= 0.05 * gz / n;
      }
      drops.push({ p: path(pts), ph: rand(), m: mover(inside ? inG : outG, new THREE.SphereGeometry(0.09, 14, 10), { pal: 'blue', tone: 'hi', name: "Titisan hujan" }) });
    }
    ups.push(s => drops.forEach(D => { const u = M.frac(s.c / S.run + D.ph); D.p.at(u, D.m.position); D.m.scale.setScalar(Math.max(0, ends(u, 0.06))); }));
    labels.push(mark('divide', () => W(-S.X, -S.halfL + 0.2, 0.5), 'board'), mark('divide', () => W(S.X, -S.halfL + 0.2, 0.5), 'board'),
      mark('stream', () => W(0.5, 0.6, 0.3), 'tick'), mark('outlet', () => V(x0 + 1.5, 0.15, S.halfL + 0.8), 'tick'),
      mark("lembangan sungai seterusnya", () => W(-S.halfW + 0.4, 1.2, 0.4), 'tick'), mark("lembangan sungai seterusnya", () => W(S.halfW - 0.4, 1.2, 0.4), 'tick'));
  }

  // ---------- 4.7 solar radiation and the seasons: the tilted Earth around its orbit, and a noon beam at 40° N ----------
  {
    const x0 = ST.sun, R = M.SUN.R, eps = M.TILT * D2R;
    const sg = asm('sunS', root, { title: "Matahari", sub: `${M.SOLAR} W/m² tiba di puncak atmosfera, menghadap terus` });
    part(sg, new THREE.SphereGeometry(1.1, 40, 28), { pal: 'paper', tone: 'hi', pos: [x0, 0, 0], name: "Matahari" });
    const og = asm('orbit', root, { title: "Orbit Bumi", sub: `hampir bulatan: ${M.ORBIT.peri} hingga ${M.ORBIT.aph} juta km dari Matahari` });
    part(og, new THREE.TorusGeometry(R, 0.015, 6, 160).rotateX(Math.PI / 2), { pal: 'dark', tone: 'faint', pos: [x0, 0, 0], name: "Orbit" });
    const posAt = (day, out = V()) => { const t = Math.PI + 2 * Math.PI * (day - 172) / 365.25; return out.set(x0 + R * Math.cos(t), 0, -R * Math.sin(t)); };
    const eg = asm('earth', root, { title: "Bumi", sub: "paksinya sentiasa menghala ke arah yang sama di angkasa" });
    const earth = new THREE.Group(); eg.add(earth); earth.rotation.z = -eps;
    const er = 0.8;
    part(earth, new THREE.SphereGeometry(er, 40, 28), { pal: 'paper', tone: 'mid', name: "Bumi" });
    for (const lat of [0, M.TILT, -M.TILT, 90 - M.TILT, M.TILT - 90]) part(earth, new THREE.TorusGeometry(er * Math.cos(lat * D2R) + 0.004, lat ? 0.007 : 0.012, 6, 64).rotateX(Math.PI / 2), { pal: 'dark', tone: lat ? 'faint' : 'lo', pos: [0, er * Math.sin(lat * D2R), 0], name: lat ? (Math.abs(lat) < 45 ? "Garisan sartan" : "Bulatan kutub") : "Khatulistiwa" });
    earth.children.forEach(m => { m.userData.home = null; });
    const ag = asm('axis', root, { title: "Paksi yang condong", sub: `${M.TILT}° daripada tegak: hemisfera yang condong ke arah Matahari mengalami musim panas` });
    const ax = mover(ag, cyl(0.03, 2.5, 12), { pal: 'red', tone: 'hi', name: "Paksi" });
    const sub = mover(ag, new THREE.SphereGeometry(0.09, 16, 12), { pal: 'red', tone: 'hi', name: "Matahari di atas kepala" });
    const rg = asm('rays', root, { title: "Cahaya matahari", sub: "tiba sebagai sinar selari" });
    const rays = [-0.35, 0, 0.35].map(() => arrow(rg, 'dark', { r: 0.02, head: 0.2, headR: 0.07, name: "Cahaya matahari" }));
    for (const [d, n] of [[172, "Solstis Jun"], [355.5, "Solstis Disember"], [79.5, "Ekuinoks Mac"], [265.5, "Ekuinoks September"]]) labels.push(mark(n, () => posAt(d).add(V(0, -1.35, 0)), 'tick'));
    // the inset: a beam of sunlight 1 m across at noon at 40° N, and the patch of ground it lights
    const ix = x0 + 10.4, iy = -1.6;
    const gg = asm('ground', root, { title: "Tanah pada 40° U", sub: "tompokan yang disinari satu alur cahaya membesar apabila Matahari semakin rendah" });
    part(gg, box(4.4, 0.16, 1.6, 0.02), { pal: 'base', tone: 'lo', pos: [ix, iy - 0.08, 0], name: "Tanah" });
    const bm = asm('beam', root, { title: "Alur cahaya matahari", sub: "tenaga yang sama setiap hari sepanjang tahun" });
    const beam = mover(bm, new THREE.BoxGeometry(0.8, 3.6, 1.0), { pal: 'blue', tone: 'lo', name: "Alang", mat: shadeMat('blue', { opacity: 0.35 }) });
    const pa = asm('patch', root, { title: "Tompokan yang disinari", sub: "luas ∝ 1 / sin(ketinggian Matahari): tenaga setiap m² berkurang apabila luas membesar" });
    const patch = mover(pa, new THREE.BoxGeometry(1, 0.03, 1.0), { pal: 'blue', tone: 'hi', name: "Tanah yang disinari" });
    labels.push(mark("tengah hari pada 40° U", () => V(ix, iy + 3.4, 0), 'board'));
    const sHat = V(), up = V(), q = V();
    ups.push(s => {
      const day = M.dayOf(s.c), P = posAt(day), dec = M.decl(day);
      earth.position.copy(P);
      up.set(Math.sin(eps), Math.cos(eps), 0); ax.position.copy(P); ax.quaternion.setFromUnitVectors(V(0, 1, 0), up);
      sHat.set(x0, 0, 0).sub(P).normalize();
      sub.position.copy(P).addScaledVector(sHat, er + 0.02);
      rays.forEach((a, k) => { q.set(-sHat.z, 0, sHat.x).multiplyScalar(k * 0.35 - 0.35); setArrow(a, V(x0, 0, 0).addScaledVector(sHat, -1.5).add(q), sHat.clone().multiplyScalar(-(R - 2.7))); });
      const e = M.noonElev(M.SUN.lat, dec) * D2R, dir = V(Math.cos(e), -Math.sin(e), 0);
      beam.position.set(ix, iy, 0).addScaledVector(dir, -1.8); beam.quaternion.setFromUnitVectors(V(0, 1, 0), dir.clone().negate());
      patch.scale.set(0.8 / Math.sin(e), 1, 1); patch.position.set(ix, iy + 0.02, 0);
    });
  }

  // ---------- 4.8 geography and climate: moist air from the ocean crossing a mountain range ----------
  {
    const x0 = ST.shadow, D = 3, Hh = M.RAIN.half;
    const oc = asm('sea2', root, { title: "Lautan", sub: "punca kelembapan udara" });
    part(oc, box(Hh - 3, 0.5, D, 0.02), { pal: 'blue', tone: 'lo', pos: [x0 - (Hh + 3) / 2, -0.25, 0], name: "Lautan" });
    const mt = asm('range', root, { title: "Banjaran gunung", sub: `${M.RAIN.peak} km tinggi, melintang arah angin dominan` });
    const prof = [[-3, -0.5]]; for (let x = -3; x <= 3.001; x += 0.1) prof.push([x, M.ground(x)]);
    prof.push([Hh, 0], [Hh, -0.5]);
    part(mt, slab(prof.map(([x, y]) => [x0 + x, y]), D), { pal: 'paper', tone: 'mid', name: "Gunung-ganang" });
    const fo = asm('forest', root, { title: "Hutan menghadap angin", sub: "bahagian yang basah" });
    for (let i = 0; i < 9; i++) { const x = -2.7 + 0.28 * i, z = -1.1 + 2.2 * rand(); part(fo, new THREE.ConeGeometry(0.2, 0.55, 12), { pal: 'paper', tone: 'mid', pos: [x0 + x, M.ground(x) + 0.25, z], name: "Pokok" }); }
    const cg = asm('cloud', root, { title: "Awan", sub: `terbentuk di atas ${M.RAIN.base} km, tempat udara yang naik telah menyejuk ke takat embunnya` });
    const xb = -3 * (1 - (M.RAIN.base / M.RAIN.peak) ** (1 / 1.15));             // where the slope reaches cloud base
    for (let i = 0; i < 8; i++) { const x = xb + (0 - xb) * i / 7; part(cg, new THREE.SphereGeometry(0.42 + 0.12 * rand(), 20, 14), { pal: 'paper', tone: 'lo', pos: [x0 + x, M.parcelY(x) + 0.45, -0.6 + 1.2 * rand()], name: "Awan" }); }
    const rg = asm('rainR', root, { title: "Hujan", sub: "wap air terkondensasi daripada udara yang naik" });
    const drop = new THREE.CapsuleGeometry(0.03, 0.12, 4, 8);
    const rain = [...Array(12)].map((_, i) => { const x = xb - 0.4 + (0.4 - xb) * rand(); return { x, z: -1 + 2 * rand(), top: M.parcelY(x) + 0.2, ph: i / 12, m: mover(rg, drop, { pal: 'blue', tone: 'hi', name: "Titisan hujan" }) }; });
    const pg = asm('parcel', root, { title: "Bungkusan udara", sub: "menyejuk apabila naik dan mengembang; memanas apabila tenggelam dan dimampatkan" });
    const pts = []; for (let u = 0; u <= 1.0001; u += 0.01) { const x = M.parcelX(u); pts.push(V(x0 + x, M.parcelY(x), 1.2)); }
    tube(pg, pts, { r: 0.015, pal: 'dark', tone: 'faint', name: "Laluan" });
    const parcels = [0, 1, 2].map(k => ({ k, m: mover(pg, ball, { pal: 'red', tone: 'hi', name: "Bungkusan udara" }) }));
    let lead = 0;
    ups.push(s => {
      parcels.forEach(P => { const u = M.frac(s.c / M.RAIN.run + P.k / 3), x = M.parcelX(u); if (!P.k) lead = u; P.m.position.set(x0 + x, M.parcelY(x), 1.2); P.m.scale.setScalar(0.2 * (1 + 0.08 * (M.parcelY(x) - 0.3)) * Math.max(0, ends(u, 0.05))); });
      rain.forEach(r => { const u = M.frac(3 * s.c / M.RAIN.run + r.ph), y = r.top - (r.top - M.ground(r.x)) * u; r.m.position.set(x0 + r.x, y, r.z); r.m.visible = u < 0.97; });
    });
    labels.push(mark("menghadap angin: basah", () => V(x0 - 2.6, 2.6, 0), 'board'), mark("membelakangi angin: bayang hujan", () => V(x0 + 3.6, 1.6, 0), 'board'),
      mark('ocean', () => V(x0 - Hh + 0.8, -0.8, D / 2), 'tick'), mark("dataran kering, gurun", () => V(x0 + 4.6, -0.8, D / 2), 'tick'), mark("angin dominan →", () => V(x0 - Hh + 1.3, 1.0, 1.2), 'tick'),
      { cls: 'vec red', html: '', at: () => { const x = M.parcelX(lead); return V(x0 + x, M.parcelY(x) + 0.6, 1.2); }, text: () => `${Math.round(M.parcelT(M.parcelX(lead)))} °C` });
  }

  // ---------- 4.9 El Niño and La Niña: the equatorial Pacific in section, west on the left ----------
  {
    const x0 = ST.enso, E = M.ENSO, Wd = E.halfW, D = 3, depth = 4.5;
    const cold = asm('cold', root, { title: "Air dalam yang sejuk", sub: "di bawah termoklin: sejuk dan kaya dengan nutrien" });
    part(cold, box(2 * Wd, depth, D, 0.02), { pal: 'blue', tone: 'lo', pos: [x0, -depth / 2, 0], name: "Air sejuk", mat: shadeMat('blue', { opacity: 0.25 }) });
    const wg = asm('warm', root, { title: "Air permukaan yang panas", sub: "terkumpul di barat oleh angin perdagangan" });
    const wgeo = new THREE.BoxGeometry(2 * Wd - 0.02, 1, D + 0.02, 60, 1, 1), wp = wgeo.attributes.position, wTop = Float32Array.from({ length: wp.count }, (_, i) => wp.getY(i) > 0 ? 1 : 0);
    wgeo.translate(x0, 0, 0);
    const warm = part(wg, wgeo, { pal: 'red', tone: 'mid', name: "Air panas", mat: shadeMat('red', { opacity: 0.5 }) });
    warm.userData.home = null;
    const tc = asm('thermocline', root, { title: "Termoklin", sub: `sempadannya: kira-kira ${M.WEST_M} m dalam di barat, ${M.EAST_M} m di timur, pada tahun neutral` });
    const tn = 60, tgeo = liveTube(tn, 0.035, 8), tpts = Array.from({ length: tn + 1 }, () => V());
    mover(tc, tgeo, { pal: 'ink', tone: 'hi', name: "Termoklin" });
    const asia = asm('asia', root, { title: "Indonesia dan Australia", sub: "basah pada tahun biasa, kemarau semasa El Niño" });
    part(asia, box(1.2, depth + 0.9, D, 0.03), { pal: 'paper', tone: 'mid', pos: [x0 - Wd - 0.6, -depth / 2 + 0.45, 0], name: "Indonesia" });
    const am = asm('samerica', root, { title: "Peru dan Ecuador", sub: "kering pada tahun biasa, banjir semasa El Niño" });
    part(am, box(1.4, depth + 1.1, D, 0.03), { pal: 'paper', tone: 'mid', pos: [x0 + Wd + 0.7, -depth / 2 + 0.55, 0], name: "Amerika Selatan" });
    part(am, new THREE.ConeGeometry(0.75, 1.4, 4).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', pos: [x0 + Wd + 0.7, 1.7, 0], name: "Andes" });
    const tw = asm('tradesE', root, { title: "Angin pasat", sub: "bertiup dari timur ke barat di sepanjang khatulistiwa" });
    const tws = [3.5, 0.5, -2.5].map(() => arrow(tw, 'dark', { r: 0.045, head: 0.3, headR: 0.13, name: "Angin perdagangan" }));
    const uw = asm('upwell', root, { title: "Julangan naik", sub: "air sejuk yang kaya nutrien ditarik ke atas di luar pantai Amerika Selatan: perikanan yang kaya" });
    const ups1 = [4.2, 4.9, 5.6].map(() => arrow(uw, 'blue', { r: 0.04, head: 0.26, headR: 0.11, name: "Julangan naik" }));
    const st = asm('storms', root, { title: "Ribut dan hujan", sub: "di atas air yang paling panas: ia bergerak ke timur semasa El Niño" });
    const cloud = new THREE.Group(); st.add(cloud);
    for (let i = 0; i < 5; i++) { const m = part(cloud, new THREE.SphereGeometry(0.42 + 0.1 * (i % 2), 18, 12), { pal: 'paper', tone: 'lo', pos: [-1 + 0.5 * i, 2.3 + 0.15 * (i % 2), -0.4 + 0.2 * i], name: "Awan ribut" }); m.userData.home = null; }
    const rdrop = new THREE.CapsuleGeometry(0.03, 0.12, 4, 8);
    const rain = [...Array(8)].map((_, i) => ({ dx: -1 + 0.28 * i, z: -0.5 + 0.13 * i, ph: i / 8, m: mover(st, rdrop, { pal: 'blue', tone: 'hi', name: "Titisan hujan" }) }));
    let e = 0;
    ups.push(s => {
      e = M.enso(s.c);
      for (let i = 0; i < wp.count; i++) { const x = wp.getX(i) - x0; wp.setY(i, wTop[i] ? 0 : -M.thermo(x, e)); }
      wp.needsUpdate = true; wgeo.computeVertexNormals(); wgeo.computeBoundingSphere();
      for (let i = 0; i <= tn; i++) { const x = -Wd + 2 * Wd * i / tn; tpts[i].set(x0 + x, -M.thermo(x, e), D / 2 + 0.03); }
      tgeo.update(tpts);
      const w = M.trades(e);
      tws.forEach((a, k) => setArrow(a, V(x0 + [3.5, 0.5, -2.5][k], 0.55, 0.6), V(-1.9 * w, 0, 0)));
      ups1.forEach((a, k) => setArrow(a, V(x0 + [4.2, 4.9, 5.6][k], -3.4, D / 2 + 0.05), V(0, 2.8 * Math.max(w, 0.05) / 1.85, 0)));
      const cx = Math.max(-5, -3.5 + 3.5 * e);
      cloud.position.set(x0 + cx, 0, 0);
      rain.forEach(r => { const u = M.frac(4 * s.c / E.run + r.ph); r.m.position.set(x0 + cx + r.dx, 1.95 - 1.9 * u, r.z); r.m.visible = u < 0.97; });
    });
    labels.push(mark('west', () => V(x0 - Wd + 0.6, -depth - 0.4, D / 2), 'tick'), mark('east', () => V(x0 + Wd - 0.6, -depth - 0.4, D / 2), 'tick'),
      mark("Indonesia", () => V(x0 - Wd - 0.6, 0.9, D / 2), 'tick'), mark("Peru", () => V(x0 + Wd + 0.7, 2.7, D / 2), 'tick'),
      mark('thermocline', () => V(x0 - 2, -M.thermo(-2, e) - 0.35, D / 2), 'tick'), mark("angin perdagangan", () => V(x0 + 2, 1.0, 0.6), 'tick'),
      mark('upwelling', () => V(x0 + 3.4, -2.2, D / 2), 'tick'),
      { cls: 'board', html: '', at: () => V(x0, 3.6, 0), text: () => M.phase(M.anomaly(e)) === 'neutral' ? 'neutral' : M.phase(M.anomaly(e)) });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
