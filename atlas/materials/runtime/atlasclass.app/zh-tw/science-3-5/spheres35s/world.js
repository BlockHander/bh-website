// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: a slice
// of Earth with its land, ocean, air and living things; a hill where rain carries sand down and a root splits a rock;
// columns of all Earth's water and its fresh part; and two showers' water side by side.
// Colour code: red for what the page is about (living things, the sand being moved, the fresh water, the water saved),
// blue for water (the ocean, rain, rivers, the water used).
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { V, mark, mover, ends, slab, tube, path, ghost, seeded, pawn, ground, cloud, bar, setBar, ball } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { spheres: 0, interact: 32, water: 64, protect: 96 };

// a tree: a trunk and a round crown, standing on y = 0 of its group
function tree(parent, { pos = [0, 0, 0], h = 2.2, pal = 'red', name = "樹" } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
  part(g, cyl(h * 0.06, h * 0.55, 12), { pal: 'dark', tone: 'mid', pos: [0, h * 0.27, 0], name });
  part(g, ball, { pal, tone: 'mid', pos: [0, h * 0.72, 0], name }).scale.setScalar(h * 0.3);
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- opener and 10.1: a slice of Earth, its four spheres ----------
  {
    const x0 = ST.spheres, D = 4;
    const hill = x => 2.2 * Math.exp(-((x + 3) ** 2) / 6);
    const geo = asm('geo1', root, { title: "地圈", sub: "岩石、土壤和沙子" });
    const prof = []; for (let x = -8; x <= 1.01; x += 0.25) prof.push([x0 + x, hill(x)]);
    part(geo, slab([...prof, [x0 + 1, 0], [x0 + 8, -0.9], [x0 + 8, -2.4], [x0 - 8, -2.4]], D), { pal: 'base', tone: 'mid', name: "岩石和土壤" });
    const hy = asm('hydro1', root, { title: "水圈", sub: "海洋、河流、冰、雲和地下水" });
    part(hy, slab([[x0 + 1, 0], [x0 + 8, 0], [x0 + 8, -0.9]], D - 0.1), { pal: 'blue', tone: 'mid', name: "海洋", mat: ghost('blue', 0.6) });
    const cl = cloud(hy, { s: 1, name: "雲" });
    const at = asm('atmo1', root, { title: "大氣", sub: "包圍地球的空氣,天氣在這裡發生" });
    part(at, box(16, 5.4, D, 0.02), { pal: 'paper', tone: 'faint', pos: [x0, 2.7 + 0.05, 0], name: "空氣", mat: ghost('paper', 0.18) });
    const bio = asm('bio1', root, { title: "生物圈", sub: "所有的生物,在陸地上、水裡和空中" });
    for (const [x, h] of [[-5.8, 2], [-4.2, 2.4], [-1.4, 1.8]]) tree(bio, { pos: [x0 + x, hill(x) - 0.05, 0.4], h, name: "樹" });
    pawn(bio, { pal: 'red', h: 1.1, pos: [x0 - 0.2, 0.1, 1], name: "人" });
    const fish = [0, 1, 2].map(i => mover(bio, ball, { pal: 'red', tone: 'hi', name: "魚" }));
    ups.push(c => {
      const u = M.U(c);
      cl.position.set(x0 + 2 - 5 * Math.sin(2 * Math.PI * u) * 0.6, 4.3, -0.4);
      fish.forEach((f, i) => { const a = 2 * Math.PI * (u * (i + 1) + i / 3); f.position.set(x0 + 5 + 1.6 * Math.cos(a), -0.45, 0.6 * Math.sin(a) + (i - 1) * 0.6); f.scale.set(0.22, 0.1, 0.1); f.rotation.y = -a - Math.PI / 2; });
    });
    labels.push(mark('geosphere', () => V(x0 - 2, -1.6, D / 2), 'board'), mark('hydrosphere', () => V(x0 + 5, -0.5, D / 2), 'board'),
      mark('atmosphere', () => V(x0 + 4.5, 4.8, 0), 'board'), mark('biosphere', () => V(x0 - 4.5, 3.4, D / 2), 'board'));
  }

  // ---------- 10.2 the spheres together: rain carries sand down a hill; a root splits a rock ----------
  {
    const x0 = ST.interact, D = 3.6, rand = seeded(5);
    const hill = x => 3.2 * Math.exp(-((x + 2) ** 2) / 5);
    const ld = asm('hill2', root, { title: "一座山丘", sub: "地圈:岩石和土壤,慢慢被磨小" });
    const prof = []; for (let x = -7; x <= 6.01; x += 0.25) prof.push([x0 + x, hill(x)]);
    part(ld, slab([...prof, [x0 + 6, -1.2], [x0 - 7, -1.2]], D), { pal: 'base', tone: 'mid', name: "山丘" });
    const cg = asm('rain2', root, { title: "雨和河流", sub: "水圈把土地磨小" });
    const cl = cloud(cg, { s: 1.1, name: "雨雲" }); cl.position.set(x0 - 2, 5.6, 0);
    const drops = [...Array(10)].map((_, i) => ({ i, x: -3.4 + 2.8 * rand(), z: (rand() - 0.5) * 2, m: mover(cg, new THREE.CapsuleGeometry(0.04, 0.16, 4, 8), { pal: 'blue', tone: 'hi', name: "雨滴" }) }));
    const rv = []; for (let x = -1.2; x <= 4.5; x += 0.3) rv.push(V(x0 + x, hill(x) + 0.05, D / 2 - 0.4));
    tube(cg, rv, { r: 0.07, pal: 'blue', tone: 'mid', name: "溪流" });
    const sg = asm('sand2', root, { title: "移動中的沙子", sub: "被沖下山坡,在水流變慢的地方沉下來" });
    const rp = path(rv), grains = [...Array(8)].map((_, i) => ({ i, m: mover(sg, ball, { pal: 'red', tone: 'hi', name: "沙粒" }) }));
    for (let i = 0; i < 9; i++) part(sg, ball, { pal: 'red', tone: 'mid', pos: [x0 + 4.6 + 0.25 * (i % 3), 0.06 + 0.12 * Math.floor(i / 3) * 0.6, D / 2 - 0.6 + 0.25 * Math.floor(i / 3)], name: "一堆沙子" }).scale.setScalar(0.1);
    const rk = asm('rock2', root, { title: "被樹根撐裂的岩石", sub: "生物圈破壞了地圈" });
    const halves = [-1, 1].map(s => mover(rk, new THREE.SphereGeometry(0.8, 20, 12, s < 0 ? 0 : Math.PI, Math.PI), { pal: 'dark', tone: 'mid', name: "岩石" }));
    const tg = asm('tree2', root, { title: "一棵樹", sub: "它的根長進岩石的裂縫" });
    tree(tg, { pos: [x0 - 5.6, hill(-5.6) - 0.1, -1.1], h: 2.4, pal: 'paper', name: "樹" });
    const root2 = mover(tg, cyl(0.06, 1.4, 10, 0.12), { pal: 'red', tone: 'hi', name: "根" });
    const rx = x0 - 5.6, ry = hill(-5.6) + 0.15, rz = 0.6;
    ups.push(c => {
      const r = M.raining(c), w = M.crack(c);
      drops.forEach(d => { const t = M.dropU(c, d.i, 10, 4); d.m.position.set(x0 + d.x, 5.2 - (5.2 - hill(d.x)) * t, d.z); d.m.visible = r > 0.3 && t < 0.97; });
      grains.forEach(g => { const t = M.dropU(c, g.i, 8, 2); rp.at(t, g.m.position); g.m.position.y += 0.1; g.m.scale.setScalar(0.11 * ends(t, 0.1) * Math.max(r, 0.001)); });
      halves.forEach((h, k) => { h.position.set(rx + (k ? 1 : -1) * (0.02 + 0.25 * w), ry, rz); h.rotation.set(0, Math.PI / 2, (k ? -1 : 1) * 0.15 * w); });
      root2.position.set(rx, ry + 0.2 - 0.3 * w, rz); root2.scale.set(1, 0.4 + 0.6 * w, 1);
    });
    labels.push(mark('rain', () => V(x0 - 2, 3.4, 1.4), 'tick'), mark("沙子被帶下山坡", () => V(x0 + 4.2, 1.2, D / 2), 'tick'),
      mark("樹根撐裂岩石", () => V(rx, ry + 1.2, rz + 0.6), 'tick'));
  }

  // ---------- 10.3 where the water is: all of it, then the fresh 2.5% blown up ----------
  {
    const x0 = ST.water, H = 8, W = 1.8, D = 1.8, y0 = -3.6;
    const col = (list, x, keys, pals, of) => { let y = y0; return list.map(([n, p], i) => {
      const g = asm(keys[i], root, { title: n[0].toUpperCase() + n.slice(1), sub: `${of}的 ${p}%` });
      const c = { y, h: H * p / 100, n, p, x, m: mover(g, box(W, 1, D, 0.01), { pal: pals[i], tone: 'mid', name: n }) }; y += c.h; return c; }); };
    const A = col(M.ALL, x0 - 3, ['ocean3', 'salty3', 'fresh3'], ['blue', 'dark', 'red'], "全部的水");
    const F = col(M.FRESH, x0 + 3, ['ice3', 'ground3', 'surface3'], ['paper', 'blue', 'red'], "淡水");
    const zg = asm('zoom3', root, { title: "放大", sub: "右邊的柱子,就是左邊那一小條紅色細片拉長後的樣子" });
    tube(zg, [V(x0 - 3 + W / 2, y0 + H * 0.975, 0), V(x0 + 3 - W / 2, y0 + H, 0)], { r: 0.02, pal: 'red', tone: 'lo', name: "放大線" });
    tube(zg, [V(x0 - 3 + W / 2, y0 + H, 0), V(x0 + 3 - W / 2, y0, 0)], { r: 0.02, pal: 'red', tone: 'lo', name: "放大線" });
    ups.push(c => { const f = M.fill(c); for (const C of [...A, ...F]) { const h = Math.max(C.h * f, 0.001); C.m.scale.y = h; C.m.position.set(C.x, y0 + (C.y - y0) * f + h / 2, 0); } });
    labels.push(...A.map(C => mark(`${C.n} ${C.p}%`, () => V(x0 - 3 - W / 2 - 1.9, C.y + C.h / 2 + (C.n === 'fresh water' ? 0.35 : C.n.startsWith('salty') ? -0.1 : 0), 0), 'tick')),
      ...F.map(C => mark(`${C.n} ${C.p}%`, () => V(x0 + 3 + W / 2 + 2.1, C.y + C.h / 2 + (C.n.startsWith('lakes') ? 0.25 : 0), 0), 'tick')),
      mark("地球的全部水量", () => V(x0 - 3, y0 + H + 0.8, 0), 'board'), mark("只有淡水", () => V(x0 + 3, y0 + H + 0.8, 0), 'board'));
  }

  // ---------- 10.4 saving water: a long shower's water and a short one's (made-up) ----------
  {
    const x0 = ST.protect, k = 0.07;                 // metres of bar per liter
    const fl = asm('floor4', root, { title: "一個家", sub: "家人決定要用多少水的地方" });
    ground(fl, x0, 12, 4);
    const lg = asm('long4', root, { title: `一次 ${M.SHOWER.long} 分鐘的淋浴`, sub: `每分鐘 ${M.SHOWER.perMin} 公升(虛構)` });
    const lb = bar(lg, x0 - 2.4, { w: 1.6, d: 1.6, pal: 'blue', name: "用掉的水" });
    const sg = asm('short4', root, { title: `一次 ${M.SHOWER.short} 分鐘的淋浴`, sub: "同樣的淋浴,時間少了一半" });
    const sb = bar(sg, x0, { w: 1.6, d: 1.6, pal: 'blue', name: "用掉的水" });
    const vg = asm('saved4', root, { title: "省下的水", sub: `每次洗澡 ${M.SAVED_L} 公升` });
    const vb = bar(vg, x0, { w: 1.62, d: 1.62, pal: 'red', name: "省下的水" });
    vb.material = ghost('red', 0.45);
    const og = asm('more4', root, { title: "保護地球的其他方法", sub: "回收,並替生物保留家園" });
    part(og, box(1.2, 1.4, 1, 0.05), { pal: 'paper', tone: 'mid', pos: [x0 + 3, 0.7, 0], name: "回收箱" });
    tree(og, { pos: [x0 + 4.8, 0, -0.6], h: 2.4, pal: 'paper', name: "公園裡的一棵樹" });
    ups.push(c => {
      setBar(lb, M.LONG_L * k * M.used(c)); setBar(sb, M.SHORT_L * k * M.usedShort(c));
      const v = M.usedShort(c) > 0.98 ? 1 : 0; vb.visible = v > 0; vb.userData.y0 = M.SHORT_L * k; setBar(vb, M.SAVED_L * k * smooth01(M.U(c)));
    });
    const smooth01 = u => M.smooth(0.7, 0.8, u) * (1 - M.smooth(0.9, 1, u));
    labels.push(mark(`${M.SHOWER.long} min`, () => V(x0 - 2.4, -0.5, 1.2), 'tick'), mark(`${M.SHOWER.short} min`, () => V(x0, -0.5, 1.2), 'tick'),
      { cls: 'vec blue', html: '', at: () => V(x0 - 2.4, M.LONG_L * k * M.used(now) + 0.4, 0), text: () => `${Math.round(M.LONG_L * M.used(now))} L` },
      { cls: 'vec blue', html: '', at: () => V(x0, M.SHORT_L * k * M.usedShort(now) + 0.4, 0), text: () => `${Math.round(M.SHORT_L * M.usedShort(now))} L` },
      mark(`省下 ${M.SAVED_L} 公升`, () => smooth01(M.U(now)) > 0.9 ? V(x0 + 1.3, M.LONG_L * k - 0.4, 0.8) : null, "vec red"),
      mark('recycling', () => V(x0 + 3, 1.9, 0), 'tick'));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
