// The figure: a made-up town on the ground (xz): a street with people going about, its places, a fire truck going
// out on a call, a city, a suburb and a farm, a bus on its loop and a park clean-up, one scene per idea along +x.
// Colour code: red is what the page follows (the place named now, the fire truck, the bus, a planted tree); blue the
// helpers and the riders. Every place, count and stop comes from model.js.
import * as THREE from 'three';
import { person, child, house, building, tree, road, ground, car, crate, pop, V } from '../town.js';
import { part, box, cyl } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, places: 40, helpers: 80, kinds: 120, bus: 160, park: 200 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  const live = (at, text, cls = 'num') => labels.push({ cls, html: '', at, text });
  const still = g => { g.traverse(o => { if (o.isMesh) o.userData.home = null; }); return g; };
  // the places of a town, along a street at z = 0: [x, kind]
  function placeAt(g, x, z, kind, pal = 'paper') {
    const o = kind === 'home' ? house(g, { name: "Sebuah rumah", pal }) : kind === 'park' ? tree(g, { name: "Taman", pal: pal === 'red' ? 'red' : 'base' })
      : building(g, { name: kind[0].toUpperCase() + kind.slice(1), pal, w: 1.8, h: kind === 'library' ? 1.4 : 1.1, d: 1.2 });
    o.position.set(x, 0, z); return o;
  }

  // ---------- opener: one street, people going about ----------
  {
    const ox = ST.open;
    const sg = asm('street0', root, { title: "Jalan kita", sub: "rumah-rumah, sebuah sekolah, dan sebuah toko" });
    ground(sg, 13, 7, [ox, 0], { name: "Tanah" }); road(sg, [ox - 6, 0.6], [ox + 6, 0.6], { w: 1.2 });
    ['home', 'home', 'school', 'store', 'home'].forEach((k, i) => placeAt(sg, ox - 4.8 + i * 2.4, -1.2, k));
    [-4, 0, 4].forEach(x => tree(sg, { name: "Sebuah pohon", s: 0.8 }).position.set(ox + x, 0, 2.4));
    const pg = asm('people0', root, { title: "Orang", sub: "masyarakat adalah orang-orangnya, bukan hanya bangunannya" });
    const ws = Array.from({ length: M.WALKERS0 }, (_, i) => still((i % 2 ? child : person)(pg, { pal: i === 0 ? 'red' : 'blue', name: "Seorang tetangga" })));
    ups.push(c => ws.forEach((w, i) => { const t = M.walk0(c, i), a = t * 2 * Math.PI; w.position.set(ox + Math.sin(a) * 5.2, 0, 1.55 + (i % 2 ? 0.25 : -0.05) + Math.cos(a) * 0.15); }));
  }

  // ---------- D2.Civ.6.K-2 places in a community ----------
  {
    const ox = ST.places, pos = [[-4, -1.5], [-1.3, -1.5], [1.4, -1.5], [4.1, -1.5], [-2.6, 2.4], [2.6, 2.4]];
    const tg = asm('town1', root, { title: "Sebuah masyarakat", sub: "tempat-tempat orang tinggal, belajar, bekerja, dan bermain" });
    ground(tg, 12, 8, [ox, 0], { name: "Tanah" }); road(tg, [ox - 5.8, 0.5], [ox + 5.8, 0.5], { w: 1.2 });
    M.PLACES1.forEach(([k], i) => { const [x, z] = pos[i]; placeAt(tg, ox + x, z, k, k === 'fire station' ? 'base' : 'paper'); mark(k, V(ox + x, 0, z + 1.05)); });
    [[-3.4, 2.0], [-1.9, 2.9]].forEach(([x, z]) => tree(tg, { name: "Taman", s: 0.8 }).position.set(ox + x, 0, z));
    const fg = asm('here1', root, { title: "Tempat ini", sub: "tempat yang disebut sekarang" });
    const pin = still(new THREE.Group()); fg.add(pin);
    part(pin, cyl(0.04, 0.5, 10), { pal: 'dark', tone: 'mid', name: "Pasak", pos: [0, 0.25, 0] });
    part(pin, new THREE.SphereGeometry(0.18, 16, 12), { pal: 'red', tone: 'hi', name: "Pasak", pos: [0, 0.6, 0] });
    still(pin);
    const top = [2.1, 1.7, 1.7, 2.0, 1.9, 1.7];
    ups.push(c => { const i = M.place1(c), j = (i + 1) % pos.length, m = M.smooth(0.8, 1, M.hop1(c)), A = pos[i], B = pos[j];
      pin.position.set(ox + A[0] + (B[0] - A[0]) * m, top[i] + (top[j] - top[i]) * m + Math.sin(Math.PI * m) * 1.2, A[1] + (B[1] - A[1]) * m); });
  }

  // ---------- D2.Civ.2.K-2 community helpers: the fire truck goes out ----------
  {
    const ox = ST.helpers, xs = ox - 4.5, xh = ox + 4.2;
    const sg = asm('station2', root, { title: "Pos pemadam kebakaran", sub: "tempat mobil pemadam kebakaran menunggu" });
    ground(sg, 12, 7, [ox, 0], { name: "Tanah" }); road(sg, [ox - 5.8, 0.5], [ox + 5.8, 0.5], { w: 1.2 });
    building(sg, { w: 2.2, d: 1.4, h: 1.5, name: "Pos pemadam kebakaran", pal: 'base' }).position.set(xs, 0, -1.4);
    const hg = asm('house2', root, { title: "Sebuah rumah", sub: "seseorang memanggil bantuan" });
    house(hg, { name: "Rumah" }).position.set(xh, 0, -1.4);
    const tg = asm('truck2', root, { title: "Mobil pemadam kebakaran", sub: "petugas pemadam kebakaran mengendarainya untuk menolong" });
    const tk = still(car(tg, { len: 2.0, h: 0.5, pal: 'red', name: "Mobil pemadam kebakaran" }));
    part(tk, box(1.5, 0.06, 0.12, 0.02), { pal: 'paper', tone: 'mid', name: "Tangga", pos: [-0.1, 0.92, 0] }); still(tk);
    const fg = asm('crew2', root, { title: "Petugas pemadam kebakaran", sub: "mereka menolong ketika seseorang memanggil" });
    const crew = [0, 1].map(() => still(person(fg, { pal: 'blue', name: "Petugas pemadam kebakaran" })));
    const og = asm('others2', root, { title: "Penolong lainnya", sub: "seorang polisi, seorang dokter, dan seorang tukang pos" });
    [["polisi", -1.6], ['doctor', 0], ["tukang pos", 1.6]].forEach(([nm, x]) => { person(og, { pal: 'blue', name: nm[0].toUpperCase() + nm.slice(1) }).position.set(ox + x, 0, 2.6); mark(nm, V(ox + x, -0.1, 3.3)); });
    ups.push(c => { const t = M.truck2(c), at = M.where2(c) === 'at the house'; tk.position.set(xs + (xh - 1.3 - xs) * t, 0, 0.5);
      crew.forEach((p, i) => { p.visible = at; p.position.set(xh - 0.6 + i * 0.6, 0, -0.35); }); });
  }

  // ---------- D2.Geo.8.K-2 a city, a suburb, a farm ----------
  {
    const ox = ST.kinds, xs = [-5, 0, 5];
    const keys = ['city3', 'suburb3', 'rural3'];
    const gs = M.KINDS3.map(([k, sub], i) => { const g = asm(keys[i], root, { title: k[0].toUpperCase() + k.slice(1), sub }); ground(g, 4.6, 5, [ox + xs[i], -0.6], { name: k }); mark(k, V(ox + xs[i], 0, 2.4), 'num'); return g; });
    [[-1.4, -2], [-0.3, -2.1], [0.9, -1.9], [-1.0, -0.8], [0.3, -0.9], [1.3, -0.7]].forEach(([x, z], i) => building(gs[0], { w: 0.9, d: 0.9, h: 2.2 + (i * 7 % 5) * 0.5, rows: 4, cols: 2, name: "Gedung tinggi" }).position.set(ox + xs[0] + x, 0, z));
    [[-1.2, -2], [1.0, -2], [-1.2, -0.6], [1.0, -0.6]].forEach(([x, z]) => { house(gs[1], { name: "Sebuah rumah", w: 0.9, d: 0.8, h: 0.6 }).position.set(ox + xs[1] + x, 0, z); tree(gs[1], { s: 0.55, name: "Pohon di halaman" }).position.set(ox + xs[1] + x + 0.7, 0, z + 0.2); });
    for (let r = 0; r < 4; r++) part(gs[2], box(2.4, 0.1, 0.22, 0.03), { pal: 'base', tone: 'lo', name: "Sebuah padang", pos: [ox + xs[2] + 0.5, 0.05, -2.3 + r * 0.45] });
    house(gs[2], { name: "Lumbung", w: 1.2, d: 1.0, h: 0.9, roof: 'dark' }).position.set(ox + xs[2] - 1.2, 0, -0.6);
    tree(gs[2], { s: 0.7, name: "Sebuah pohon" }).position.set(ox + xs[2] + 1.3, 0, -0.5);
    road(root, [ox - 7.3, 1.2], [ox + 7.3, 1.2], { w: 0.7 });
    const cg = asm('car3', root, { title: "Sebuah mobil", sub: "melaju dari kota ke desa" });
    const k3 = still(car(cg, { pal: 'red', name: "Mobil" }));
    ups.push(c => { k3.position.set(ox - 7 + M.drive3(c) * 14, 0, 1.2); pop(k3, M.ends(M.U(c))); });
  }

  // ---------- D2.Geo.7.K-2 getting around: a bus route ----------
  {
    const ox = ST.bus, a = 4.2, b = 2.6;   // the loop: a rectangle 2a × 2b, the bus going counterclockwise seen from above
    const corners = [[-a, b], [a, b], [a, -b], [-a, -b]];
    const P = t => { const s = (t % 1 + 1) % 1 * 4, k = Math.floor(s), f = s - k, A = corners[k], B = corners[(k + 1) % 4]; return [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, Math.atan2(-(B[1] - A[1]), B[0] - A[0])]; };
    const rg = asm('route4', root, { title: "Rute bus", sub: `jalan yang dilalui bus berputar, dengan ${M.STOPS4} perhentian` });
    ground(rg, 11, 7.6, [ox, 0], { name: "Tanah" });
    for (let k = 0; k < 4; k++) road(rg, [ox + corners[k][0], corners[k][1]], [ox + corners[(k + 1) % 4][0], corners[(k + 1) % 4][1]], { w: 0.9 });
    building(rg, { w: 2.6, d: 1.6, h: 1.2, name: "Terminal bus", pal: 'base' }).position.set(ox - a + 1.9, 0, b - 1.5);
    const sg = asm('stops4', root, { title: "Halte bus", sub: "orang menunggu di sini untuk naik" });
    const waiting = M.WAITING4.map((n, k) => { const [x, z] = P(0.25 * (k + 1)); const out = [x > 0 ? 0.8 : -0.8, z > 0 ? 0.8 : -0.8]; mark(`stop ${k + 1}`, V(ox + x + out[0] * 1.5, 0, z + out[1] * 1.2));
      return Array.from({ length: n }, (_, j) => { const p = still(person(sg, { pal: 'blue', name: "Seorang penumpang", s: 0.8 })); p.position.set(ox + x + out[0] * (1 + j * 0.35), 0, z + out[1]); return p; }); });
    const bg = asm('bus4', root, { title: "Bus", sub: "membawa banyak orang sekaligus" });
    const bus = still(car(bg, { len: 2.2, h: 0.6, pal: 'red', name: "Bus", cab: false }));
    ups.push(c => { const [x, z, ang] = P(M.bus4(c)); bus.position.set(ox + x, 0, z); bus.rotation.y = ang; const u = M.U(c);
      waiting.forEach((ps, k) => ps.forEach(p => { p.visible = u < M.board4(k) || u >= 0.96; })); });
    live(() => V(ox, 2.6, 0), () => `${M.aboard4(now)} riders`, "num red");
  }

  // ---------- D2.Civ.14.K-2 making it better: a park clean-up ----------
  {
    const ox = ST.park;
    const pg = asm('park5', root, { title: "Taman", sub: "tempat yang dipakai bersama oleh semua orang" });
    ground(pg, 10, 7, [ox, 0], { name: "Taman", pal: 'base' });
    part(pg, box(1.8, 0.4, 0.5, 0.03), { pal: 'paper', tone: 'mid', name: "Sebuah bangku", pos: [ox - 3, 0.2, -2.2] });
    const bg = asm('bin5', root, { title: "Tempat sampah", sub: "sampah dibuang ke sini, bukan ke tanah" });
    part(bg, cyl(0.4, 0.9, 24, 0.33), { pal: 'dark', tone: 'mid', name: "Tempat sampah", pos: [ox + 3.8, 0.45, -2.2] });
    const tg = asm('trash5', root, { title: "Sampah", sub: `${M.TRASH5} potong di atas rumput` });
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const trash = Array.from({ length: M.TRASH5 }, () => { const m = crate(tg, 0.22, { name: "Sepotong sampah", pal: 'paper' }); m.userData.home = null; m.position.set(ox - 3.5 + rnd() * 6, 0.11, -1 + rnd() * 3); m.rotation.y = rnd() * 3; return m; });
    const vg = asm('helpers5', root, { title: "Para tetangga menolong", sub: "mereka membersihkan dan menanam pohon" });
    [[-1.5, 2.6], [0, 2.8], [1.5, 2.6]].forEach(([x, z], i) => (i === 1 ? child : person)(vg, { pal: 'blue', name: "Seorang tetangga" }).position.set(ox + x, 0, z));
    const ng = asm('trees5', root, { title: "Pohon baru", sub: `${M.TREES5} pohon ditanam` });
    const trees = [-2, 0.5, 3].map(x => { const t = still(tree(ng, { name: "Sebuah pohon baru", pal: 'red' })); t.position.set(ox + x, 0, 0.6); return t; });
    ups.push(c => { const n = M.picked5(c), g = M.grow5(c); trash.forEach((m, i) => { m.visible = i >= n; }); trees.forEach(t => pop(t, g)); });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
