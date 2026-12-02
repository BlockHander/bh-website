// The figure: one scene per idea along +x, the camera flying between them page by page. Rain carrying sand down a hill
// into a lake, a fast landslide beside a slowly deepening canyon, water washing a sand hill, a bare and a planted hill
// in the same rain, a model landscape to read as a map, and where Earth's water is. Colour code: red is the land on the
// move (sand grains, the sliding rock, the feature named); blue is water. Every number comes from model.js.
import * as THREE from 'three';
import { ball, ground, plant, slab, tube, swarm, board, mark, live, mover, pop, rng, ghost, DROP, V, TAU } from '../k2s.js';
import { part, box, cyl } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, speed: 40, sand: 80, slow: 120, map: 160, water: 200 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  // a hill's outline as [x, y] points (its foot at y = 0), drawn as a card `d` deep; along(k) walks down its right slope
  const hill = (parent, pts, { d = 2.4, pal = 'base', name = "Bukit" } = {}) => slab(parent, pts, { depth: d, pal, name, z: -d / 2, tone: 'mid' });
  const walker = pts => { const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), T = L.reduce((a, b) => a + b, 0);
    return (k, out) => { let s = k * T; for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const f = Math.min(s / L[i], 1); return out.set(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, 0); } s -= L[i]; } return out; }; };
  const water = (parent, x0, x1, { y = 0, deep = 0.4, d = 2.4, name = "Air" } = {}) => part(parent, box(x1 - x0, deep, d, 0.03), { pal: 'blue', tone: 'mid', name, pos: [(x0 + x1) / 2, y - deep / 2, 0], mat: ghost('blue', 0.6) });
  const tmp = V(), cups = n => `${n} cup${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;

  // ---------- opener: rain carries sand down the hill into the lake ----------
  {
    const ox = ST.open, H = [[-5, 0], [-4, 1.4], [-2.6, 2.6], [-1.6, 2.4], [0.2, 0.8], [1, 0]].map(([x, y]) => [ox + x, y]);
    const hg = asm('hill0', root, { title: "Sebuah bukit", sub: "hujan mengalir turun dan membawa pasir bersamanya" });
    hill(hg, H);
    const lg = asm('lake0', root, { title: "Tasik", sub: "pasir mendap di dasarnya" });
    ground(lg, ox + 1, ox + 5, { d: 2.4 }); water(lg, ox + 1, ox + 5, { y: 0.02, name: "Tasik" });
    const sg = asm('sand0', root, { title: "Pasir", sub: "dibawa turun oleh air yang mengalir" });
    const grains = swarm(sg, new THREE.SphereGeometry(0.07, 8, 6), M.GRAINS0, { pal: 'red', name: "Butir pasir" });
    const rain = swarm(root, DROP, 20, { pal: 'blue', name: "Hujan" }), r = rng(2), rx = Array.from({ length: 20 }, () => [ox - 5 + r() * 9, r()]);
    const path = walker([[ox - 2.0, 2.55], [ox - 1.6, 2.4], [ox + 0.2, 0.8], [ox + 1, 0.05], [ox + 3.5, -0.3]]);
    labels.push(mark('hill', V(ox - 2.6, 3.4, 0)), mark('lake', V(ox + 3, 1.0, 0)));
    ups.push(t => {
      for (let i = 0; i < M.GRAINS0; i++) { path(M.carry0(t, i), tmp); grains.place(i, tmp.x, tmp.y + 0.1, ((i * 7) % 11) / 11 - 0.5, 1); } grains.done();
      rx.forEach(([x, p], i) => { const f = M.frac(M.U(t) * 8 + p); rain.place(i, x, 5.5 - 5 * f, 0.8, f < 0.92 ? 1 : 0); }); rain.done();
    });
  }

  // ---------- 9.1 fast: a landslide; slow: a river cutting a canyon ----------
  {
    const ox = ST.speed, xa = ox - 3.6, xb = ox + 2.8;
    const fg = asm('slide1', root, { title: "Tanah runtuh", sub: "cepat: batu dan tanah menggelongsor turun dalam beberapa minit" });
    hill(fg, [[-2.2, 0], [-0.6, 3.0], [0.2, 3.0], [2.2, 0]].map(([x, y]) => [xa + x, y]));
    const rock = mover(fg, new THREE.DodecahedronGeometry(0.55, 0), { pal: 'red', tone: 'hi', name: "Batu yang menggelongsor" });
    ground(root, xa - 2.6, xb + 3.2, { d: 2.4 });
    const cg = asm('canyon1', root, { title: "Sebuah ngarai", sub: `perlahan: Grand Canyon mengambil masa kira-kira ${M.CANYON_MYR[0]} hingga ${M.CANYON_MYR[1]} juta tahun` });
    for (const sd of [-1, 1]) part(cg, box(1.6, 2.6, 2.4, 0.04), { pal: 'base', tone: 'mid', name: "Dinding batu", pos: [xb + sd * 1.4, 1.3, 0] });
    const mid = mover(cg, box(1.2, 1, 2.4, 0.02), { pal: 'base', tone: 'mid', name: "Batu yang dihakis oleh sungai" });
    const river = mover(cg, box(1.2, 0.12, 2.4, 0.02), { pal: 'blue', tone: 'mid', name: "Sungai" });
    labels.push(mark('fast', V(xa, 4.2, 0), "num red"), mark('slow', V(xb, 4.2, 0), 'num'));
    labels.push(live(() => V(xb, -0.8, 0.8), () => `kira-kira ${M.years1(now).toFixed(1)} juta tahun`, 'mark'));
    labels.push(live(() => V(xa, -0.8, 0.8), () => M.slide1(now) > 0.9 ? "siap dalam beberapa minit" : M.slide1(now) > 0.05 ? 'sliding!' : '', 'mark'));
    ups.push(t => {
      const k = M.slide1(t); rock.position.set(xa - 0.2 + 2.6 * k, 3.4 - 3.0 * k + 0.1, 0.4); rock.rotation.z = -k * 4;
      const h = 2.6 - 2.3 * M.carve1(t); mid.scale.y = h; mid.position.set(xb, h / 2, 0); river.position.set(xb, h + 0.06, 0);
    });
  }

  // ---------- 9.2 water moves sand: a sand hill in a tray, watered ----------
  {
    const ox = ST.sand;
    const tg = asm('tray2', root, { title: "Dulang berisi pasir", sub: "bukit pasir di satu hujung" });
    part(tg, box(8, 0.2, 2.6, 0.04), { pal: 'board', tone: 'lo', name: "Dulang", pos: [ox, -0.1, 0] });
    hill(tg, [[-4, 0], [-4, 2.2], [-3, 2.2], [0, 0]].map(([x, y]) => [ox + x, y]), { pal: 'base', name: "Bukit pasir" });
    const wg = asm('water2', root, { title: "Air", sub: `${M.POUR2} cawan dituang di atasnya` });
    const cup = part(wg, cyl(0.35, 0.7, 20, 0.28), { pal: 'paper', tone: 'mid', name: "Cawan", pos: [ox - 3.4, 3.8, 0] }); cup.rotation.z = -0.8;
    const drops = swarm(wg, DROP, 10, { pal: 'blue', name: "Air" });
    const sg = asm('grains2', root, { title: "Pasir yang bergerak", sub: "air membawanya turun dan menyebarkannya" });
    const grains = swarm(sg, new THREE.SphereGeometry(0.08, 8, 6), M.GRAINS2, { pal: 'red', name: "Butir pasir" });
    const r = rng(5), g0 = Array.from({ length: M.GRAINS2 }, () => [r(), r() - 0.5, r()]);
    const slope = walker([[ox - 3.2, 2.2], [ox, 0.02], [ox + 3.6, 0.02]]);
    labels.push(live(() => V(ox, 3.6, 0), () => M.flow2(now) > 0.6 ? "pasir bergerak ke bawah" : "tuang air", 'num'));
    ups.push(t => {
      const f = M.flow2(t);
      g0.forEach(([a, z, b], i) => { slope(Math.min(1, 0.05 * a + f * (0.4 + 0.6 * b)), tmp); grains.place(i, tmp.x, tmp.y + 0.08, z * 1.8, 1); }); grains.done();
      for (let i = 0; i < 10; i++) { const k = M.frac(M.U(t) * 6 + i / 10), on = M.U(t) > 0.05 && M.U(t) < 0.75; drops.place(i, ox - 3.1 + i * 0.03, 3.5 - 1.2 * k, 0, on ? 1 : 0); } drops.done();
    });
  }

  // ---------- 9.3 slowing it down: a bare hill and a planted hill in the same rain ----------
  {
    const ox = ST.slow, xs = [ox - 3.0, ox + 3.0], prof = x => [[-2.4, 0], [-0.4, 2.0], [0.4, 2.0], [2.4, 0]].map(([a, y]) => [x + a, y]);
    ground(root, ox - 6, ox + 6, { d: 2.6 });
    const bg = asm('bare3', root, { title: "Bukit gondol", sub: `ujian sebuah kelas: ${M.BARE3} cawan pasir hanyut ke bawah` });
    hill(bg, prof(xs[0]), { name: "Bukit gondol" });
    const pg = asm('planted3', root, { title: "Bukit yang ditanam", sub: `akar menahan tanah: hanya ${M.PLANTED3} cawan hanyut ke bawah` });
    hill(pg, prof(xs[1]), { name: "Bukit yang ditanam" });
    [-1.4, -0.7, 0, 0.7, 1.4].forEach(dx => { const p = plant(pg, { h: 0.9, leaves: 1, flower: false, pot: false, name: "Rumput" }); p.position.set(xs[1] + dx, 2.0 - Math.max(0, Math.abs(dx) - 0.4) * 1.0, 0.6); });
    const rain = swarm(root, DROP, 24, { pal: 'blue', name: "Hujan" }), r = rng(3), rx = Array.from({ length: 24 }, (_, i) => [xs[i % 2] - 2 + r() * 4, r()]);
    const sg = asm('washed3', root, { title: "Pasir yang hanyut ke bawah", sub: "setiap butir mewakili satu cawan" });
    const grains = swarm(sg, new THREE.SphereGeometry(0.12, 10, 8), M.BARE3 + M.PLANTED3, { pal: 'red', name: "Pasir yang hanyut ke bawah" });
    const paths = xs.map(x => walker([[x + 0.3, 2.05], [x + 2.4, 0.05], [x + 2.9, 0.05]]));
    labels.push(live(() => V(xs[0], -0.8, 0.8), () => `${cups(Math.round(M.wash3(now) * M.BARE3))}`, "num red"), live(() => V(xs[1], -0.8, 0.8), () => `${cups(Math.round(M.wash3(now) * M.PLANTED3))}`, "num red"));
    labels.push(mark('bare', V(xs[0], 3.2, 0)), mark('planted', V(xs[1], 3.4, 0)));
    ups.push(t => {
      const w = M.wash3(t);
      for (let i = 0; i < M.BARE3 + M.PLANTED3; i++) { const h = i < M.BARE3 ? 0 : 1, j = h ? i - M.BARE3 : i, n = h ? M.PLANTED3 : M.BARE3; paths[h](Math.min(1, w * (0.75 + 0.25 * j / n)), tmp); grains.place(i, tmp.x + (w > 0.95 ? j * 0.0 : 0), tmp.y + 0.12 + (w > 0.98 ? 0 : 0), -0.8 + 1.6 * j / n, 1); }
      grains.done();
      const k = M.rain3(t); rx.forEach(([x, p], i) => { const f = M.frac(M.U(t) * 8 + p); rain.place(i, x, 5.2 - 4 * f, 0.8, k > 0.1 && f < 0.92 ? 1 : 0); }); rain.done();
    });
  }

  // ---------- 9.4 a model landscape, to read like a map ----------
  {
    const ox = ST.map;
    const lg = asm('land4', root, { title: "Daratan", sub: "sebuah gunung, sebuah bukit dan tanah rata" });
    part(lg, box(7, 0.2, 6, 0.04), { pal: 'base', tone: 'lo', name: "Tanah rata", pos: [ox - 1, -0.1, 0] });
    part(lg, new THREE.ConeGeometry(1.4, 2.6, 7), { pal: 'paper', tone: 'mid', name: "Gunung", pos: [ox - 3.2, 1.3, -1.6] });
    part(lg, new THREE.SphereGeometry(1, 28, 14, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Bukit", pos: [ox - 0.6, 0, -1.8] }).scale.set(1.2, 0.7, 1.0);
    const wg = asm('water4', root, { title: "Air", sub: "sebuah sungai, sebuah tasik dan lautan" });
    const riv = [V(ox - 2.6, 0.03, -0.6), V(ox - 1.6, 0.03, 0.2), V(ox - 0.4, 0.03, 0.4), V(ox + 0.8, 0.03, 1.0), V(ox + 2.5, 0.03, 1.2)];
    tube(wg, riv, { r: 0.12, pal: 'blue', name: "Sungai" });
    part(wg, cyl(0.9, 0.06, 32), { pal: 'blue', tone: 'mid', name: "Tasik", pos: [ox - 3.2, 0.03, 1.4] }).scale.set(1, 1, 0.7);
    part(wg, box(3, 0.1, 6, 0.03), { pal: 'blue', tone: 'mid', name: "Lautan", pos: [ox + 4, -0.05, 0] });
    const at = { mountain: V(ox - 3.2, 2.9, -1.6), hill: V(ox - 0.6, 1.0, -1.8), river: V(ox - 0.4, 0.3, 0.4), lake: V(ox - 3.2, 0.3, 1.4), ocean: V(ox + 4, 0.3, 0) };
    M.FEATURES4.forEach(f => labels.push(mark(f, at[f].clone().add(V(0, 0.5, 0)))));
    const ring = mover(root, new THREE.TorusGeometry(0.5, 0.06, 8, 40).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "Ciri yang dinamakan" });
    labels.push(live(() => V(ox, 4.4, 0), () => M.FEATURES4[M.named4(now)], 'num'));
    ups.push(t => { const f = M.FEATURES4[M.named4(t)]; ring.position.copy(at[f]).add(V(0, 0.1, 0)); ring.scale.setScalar(1 + 0.15 * Math.sin(TAU * M.U(t) * 5)); });
  }

  // ---------- 9.5 where Earth's water is: 100 drops, and solid or liquid ----------
  {
    const ox = ST.water, x0 = ox - 4.6, gap = 0.36;
    const bg = asm('drops5', root, { title: "100 titik air Bumi", sub: `kira-kira ${M.OCEAN_PCT} berada di lautan yang masin` });
    board(bg, V(x0 + 4.5 * gap, 1.8, -0.1), 10 * gap + 0.5, 10 * gap + 0.5, "Papan");
    const drops = Array.from({ length: M.DROPS5 }, (_, i) => { const m = ball(bg, 0.12, { pal: i < M.OCEAN_PCT ? 'blue' : 'paper', name: i < M.OCEAN_PCT ? "Air laut (masin)" : "Air tawar dan ais" }); m.position.set(x0 + (i % 10) * gap, 1.8 + (4.5 - Math.floor(i / 10)) * gap, 0); return m; });
    const ig = asm('ice5', root, { title: "Ais", sub: "air boleh menjadi pepejal (ais) atau cecair" });
    ground(root, ox + 0.5, ox + 5, { d: 2.4 });
    part(ig, new THREE.ConeGeometry(1.5, 2.6, 6), { pal: 'base', tone: 'mid', name: "Gunung", pos: [ox + 2.4, 1.3, -0.4] });
    const cap = mover(ig, new THREE.ConeGeometry(0.62, 1.08, 6), { pal: 'paper', tone: 'hi', name: "Ais dan salji", mat: ghost('paper', 0.9) }); cap.position.set(ox + 2.4, 2.07, -0.4);
    const pool = mover(ig, cyl(0.7, 0.08, 28), { pal: 'blue', tone: 'mid', name: "Air leburan" }); pool.position.set(ox + 4.1, 0.04, 0.6);
    labels.push(mark("lautan: masin", V(x0 + 4.5 * gap, -0.1, 0.4)), mark("air tawar dan ais", V(x0 + 10 * gap + 1.2, 1.8 - 4.5 * gap, 0.2)));
    labels.push(live(() => V(ox + 2.6, 3.7, 0), () => M.melt5(now) > 0.5 ? "ais cair: cecair" : "ais: pepejal", 'num'));
    ups.push(t => { const n = M.fill5(t); drops.forEach((m, i) => pop(m, i < n ? 1 : 0, 0.12)); const k = M.melt5(t); pop(cap, 1 - 0.75 * k); pool.scale.set(0.2 + 0.8 * k, 1, 0.2 + 0.8 * k); pool.visible = k > 0.05; });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
