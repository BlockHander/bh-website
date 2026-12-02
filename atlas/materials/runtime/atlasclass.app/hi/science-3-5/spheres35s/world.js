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
function tree(parent, { pos = [0, 0, 0], h = 2.2, pal = 'red', name = "पेड़" } = {}) {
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
    const geo = asm('geo1', root, { title: "स्थलमंडल", sub: "चट्टान, मिट्टी और रेत" });
    const prof = []; for (let x = -8; x <= 1.01; x += 0.25) prof.push([x0 + x, hill(x)]);
    part(geo, slab([...prof, [x0 + 1, 0], [x0 + 8, -0.9], [x0 + 8, -2.4], [x0 - 8, -2.4]], D), { pal: 'base', tone: 'mid', name: "चट्टान और मिट्टी" });
    const hy = asm('hydro1', root, { title: "जलमंडल", sub: "महासागर, नदियाँ, बर्फ़, बादल और भूजल" });
    part(hy, slab([[x0 + 1, 0], [x0 + 8, 0], [x0 + 8, -0.9]], D - 0.1), { pal: 'blue', tone: 'mid', name: "महासागर", mat: ghost('blue', 0.6) });
    const cl = cloud(hy, { s: 1, name: "बादल" });
    const at = asm('atmo1', root, { title: "वायुमंडल", sub: "पृथ्वी के चारों ओर की हवा, जहाँ मौसम बनता है" });
    part(at, box(16, 5.4, D, 0.02), { pal: 'paper', tone: 'faint', pos: [x0, 2.7 + 0.05, 0], name: "वायु", mat: ghost('paper', 0.18) });
    const bio = asm('bio1', root, { title: "जैवमंडल", sub: "सभी जीवित चीज़ें, ज़मीन पर, पानी में और हवा में" });
    for (const [x, h] of [[-5.8, 2], [-4.2, 2.4], [-1.4, 1.8]]) tree(bio, { pos: [x0 + x, hill(x) - 0.05, 0.4], h, name: "पेड़" });
    pawn(bio, { pal: 'red', h: 1.1, pos: [x0 - 0.2, 0.1, 1], name: "व्यक्ति" });
    const fish = [0, 1, 2].map(i => mover(bio, ball, { pal: 'red', tone: 'hi', name: "मछली" }));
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
    const ld = asm('hill2', root, { title: "एक पहाड़ी", sub: "स्थलमंडल: चट्टान और मिट्टी, जो धीरे-धीरे घिसती है" });
    const prof = []; for (let x = -7; x <= 6.01; x += 0.25) prof.push([x0 + x, hill(x)]);
    part(ld, slab([...prof, [x0 + 6, -1.2], [x0 - 7, -1.2]], D), { pal: 'base', tone: 'mid', name: "पहाड़ी" });
    const cg = asm('rain2', root, { title: "बारिश और एक नदी", sub: "जलमंडल ज़मीन को घिस रहा है" });
    const cl = cloud(cg, { s: 1.1, name: "बारिश का बादल" }); cl.position.set(x0 - 2, 5.6, 0);
    const drops = [...Array(10)].map((_, i) => ({ i, x: -3.4 + 2.8 * rand(), z: (rand() - 0.5) * 2, m: mover(cg, new THREE.CapsuleGeometry(0.04, 0.16, 4, 8), { pal: 'blue', tone: 'hi', name: "वर्षा की बूँद" }) }));
    const rv = []; for (let x = -1.2; x <= 4.5; x += 0.3) rv.push(V(x0 + x, hill(x) + 0.05, D / 2 - 0.4));
    tube(cg, rv, { r: 0.07, pal: 'blue', tone: 'mid', name: "धारा" });
    const sg = asm('sand2', root, { title: "चलती हुई रेत", sub: "पहाड़ी से बहकर आई और जहाँ पानी धीमा हुआ वहाँ छूट गई" });
    const rp = path(rv), grains = [...Array(8)].map((_, i) => ({ i, m: mover(sg, ball, { pal: 'red', tone: 'hi', name: "रेत का कण" }) }));
    for (let i = 0; i < 9; i++) part(sg, ball, { pal: 'red', tone: 'mid', pos: [x0 + 4.6 + 0.25 * (i % 3), 0.06 + 0.12 * Math.floor(i / 3) * 0.6, D / 2 - 0.6 + 0.25 * Math.floor(i / 3)], name: "रेत का ढेर" }).scale.setScalar(0.1);
    const rk = asm('rock2', root, { title: "जड़ से टूटी एक चट्टान", sub: "जैवमंडल स्थलमंडल को तोड़ रहा है" });
    const halves = [-1, 1].map(s => mover(rk, new THREE.SphereGeometry(0.8, 20, 12, s < 0 ? 0 : Math.PI, Math.PI), { pal: 'dark', tone: 'mid', name: "चट्टान" }));
    const tg = asm('tree2', root, { title: "एक पेड़", sub: "इसकी जड़ें चट्टान की दरार में बढ़ती हैं" });
    tree(tg, { pos: [x0 - 5.6, hill(-5.6) - 0.1, -1.1], h: 2.4, pal: 'paper', name: "पेड़" });
    const root2 = mover(tg, cyl(0.06, 1.4, 10, 0.12), { pal: 'red', tone: 'hi', name: "जड़" });
    const rx = x0 - 5.6, ry = hill(-5.6) + 0.15, rz = 0.6;
    ups.push(c => {
      const r = M.raining(c), w = M.crack(c);
      drops.forEach(d => { const t = M.dropU(c, d.i, 10, 4); d.m.position.set(x0 + d.x, 5.2 - (5.2 - hill(d.x)) * t, d.z); d.m.visible = r > 0.3 && t < 0.97; });
      grains.forEach(g => { const t = M.dropU(c, g.i, 8, 2); rp.at(t, g.m.position); g.m.position.y += 0.1; g.m.scale.setScalar(0.11 * ends(t, 0.1) * Math.max(r, 0.001)); });
      halves.forEach((h, k) => { h.position.set(rx + (k ? 1 : -1) * (0.02 + 0.25 * w), ry, rz); h.rotation.set(0, Math.PI / 2, (k ? -1 : 1) * 0.15 * w); });
      root2.position.set(rx, ry + 0.2 - 0.3 * w, rz); root2.scale.set(1, 0.4 + 0.6 * w, 1);
    });
    labels.push(mark('rain', () => V(x0 - 2, 3.4, 1.4), 'tick'), mark("रेत पहाड़ी से नीचे बही", () => V(x0 + 4.2, 1.2, D / 2), 'tick'),
      mark("जड़ चट्टान को तोड़ती है", () => V(rx, ry + 1.2, rz + 0.6), 'tick'));
  }

  // ---------- 10.3 where the water is: all of it, then the fresh 2.5% blown up ----------
  {
    const x0 = ST.water, H = 8, W = 1.8, D = 1.8, y0 = -3.6;
    const col = (list, x, keys, pals, of) => { let y = y0; return list.map(([n, p], i) => {
      const g = asm(keys[i], root, { title: n[0].toUpperCase() + n.slice(1), sub: `${of} का ${p}%` });
      const c = { y, h: H * p / 100, n, p, x, m: mover(g, box(W, 1, D, 0.01), { pal: pals[i], tone: 'mid', name: n }) }; y += c.h; return c; }); };
    const A = col(M.ALL, x0 - 3, ['ocean3', 'salty3', 'fresh3'], ['blue', 'dark', 'red'], "सारा पानी");
    const F = col(M.FRESH, x0 + 3, ['ice3', 'ground3', 'surface3'], ['paper', 'blue', 'red'], "मीठा जल");
    const zg = asm('zoom3', root, { title: "ज़ूम करना", sub: "दाईं ओर का स्तंभ बाईं ओर की लाल पतली पट्टी है, जिसे ऊँचा खींचकर फैलाया गया है" });
    tube(zg, [V(x0 - 3 + W / 2, y0 + H * 0.975, 0), V(x0 + 3 - W / 2, y0 + H, 0)], { r: 0.02, pal: 'red', tone: 'lo', name: "ज़ूम रेखा" });
    tube(zg, [V(x0 - 3 + W / 2, y0 + H, 0), V(x0 + 3 - W / 2, y0, 0)], { r: 0.02, pal: 'red', tone: 'lo', name: "ज़ूम रेखा" });
    ups.push(c => { const f = M.fill(c); for (const C of [...A, ...F]) { const h = Math.max(C.h * f, 0.001); C.m.scale.y = h; C.m.position.set(C.x, y0 + (C.y - y0) * f + h / 2, 0); } });
    labels.push(...A.map(C => mark(`${C.n} ${C.p}%`, () => V(x0 - 3 - W / 2 - 1.9, C.y + C.h / 2 + (C.n === 'fresh water' ? 0.35 : C.n.startsWith('salty') ? -0.1 : 0), 0), 'tick')),
      ...F.map(C => mark(`${C.n} ${C.p}%`, () => V(x0 + 3 + W / 2 + 2.1, C.y + C.h / 2 + (C.n.startsWith('lakes') ? 0.25 : 0), 0), 'tick')),
      mark("पृथ्वी का सारा पानी", () => V(x0 - 3, y0 + H + 0.8, 0), 'board'), mark("केवल मीठा जल", () => V(x0 + 3, y0 + H + 0.8, 0), 'board'));
  }

  // ---------- 10.4 saving water: a long shower's water and a short one's (made-up) ----------
  {
    const x0 = ST.protect, k = 0.07;                 // metres of bar per liter
    const fl = asm('floor4', root, { title: "एक घर", sub: "जहाँ एक परिवार तय करता है कि कितना पानी इस्तेमाल करना है" });
    ground(fl, x0, 12, 4);
    const lg = asm('long4', root, { title: `${M.SHOWER.long} मिनट की बौछार`, sub: `${M.SHOWER.perMin} लीटर प्रति मिनट (काल्पनिक)` });
    const lb = bar(lg, x0 - 2.4, { w: 1.6, d: 1.6, pal: 'blue', name: "इस्तेमाल हुआ पानी" });
    const sg = asm('short4', root, { title: `${M.SHOWER.short} मिनट की बौछार`, sub: "वही बौछार, आधे समय की" });
    const sb = bar(sg, x0, { w: 1.6, d: 1.6, pal: 'blue', name: "इस्तेमाल हुआ पानी" });
    const vg = asm('saved4', root, { title: "बचा हुआ पानी", sub: `हर बौछार में ${M.SAVED_L} लीटर` });
    const vb = bar(vg, x0, { w: 1.62, d: 1.62, pal: 'red', name: "बचा हुआ पानी" });
    vb.material = ghost('red', 0.45);
    const og = asm('more4', root, { title: "पृथ्वी की रक्षा के दूसरे तरीके", sub: "पुनर्चक्रण, और जीवित चीज़ों के लिए घर बचाए रखना" });
    part(og, box(1.2, 1.4, 1, 0.05), { pal: 'paper', tone: 'mid', pos: [x0 + 3, 0.7, 0], name: "पुनर्चक्रण का डिब्बा" });
    tree(og, { pos: [x0 + 4.8, 0, -0.6], h: 2.4, pal: 'paper', name: "पार्क में एक पेड़" });
    ups.push(c => {
      setBar(lb, M.LONG_L * k * M.used(c)); setBar(sb, M.SHORT_L * k * M.usedShort(c));
      const v = M.usedShort(c) > 0.98 ? 1 : 0; vb.visible = v > 0; vb.userData.y0 = M.SHORT_L * k; setBar(vb, M.SAVED_L * k * smooth01(M.U(c)));
    });
    const smooth01 = u => M.smooth(0.7, 0.8, u) * (1 - M.smooth(0.9, 1, u));
    labels.push(mark(`${M.SHOWER.long} min`, () => V(x0 - 2.4, -0.5, 1.2), 'tick'), mark(`${M.SHOWER.short} min`, () => V(x0, -0.5, 1.2), 'tick'),
      { cls: 'vec blue', html: '', at: () => V(x0 - 2.4, M.LONG_L * k * M.used(now) + 0.4, 0), text: () => `${Math.round(M.LONG_L * M.used(now))} L` },
      { cls: 'vec blue', html: '', at: () => V(x0, M.SHORT_L * k * M.usedShort(now) + 0.4, 0), text: () => `${Math.round(M.SHORT_L * M.usedShort(now))} L` },
      mark(`${M.SAVED_L} L बचे`, () => smooth01(M.U(now)) > 0.9 ? V(x0 + 1.3, M.LONG_L * k - 0.4, 0.8) : null, "vec red"),
      mark('recycling', () => V(x0 + 3, 1.9, 0), 'tick'));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
