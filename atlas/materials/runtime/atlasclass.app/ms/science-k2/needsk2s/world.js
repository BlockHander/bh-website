// The figure: one scene per idea along +x, the camera flying between them page by page. A plant and a rabbit by a pond,
// two potted plants (one watered, one not), a rabbit going to food, water and shelter, tree roots lifting a sidewalk
// and a squirrel digging, the links between sun, grass, pond and rabbit, and a class recycling and planting trees.
// Colour code: red is the thing the page is about (the flower that thrives, the stop the rabbit is at, the roots, the
// link being shown, the new trees); blue is water. Every number comes from model.js.
import * as THREE from 'three';
import { block, ground, sun, swarm, DROP, plant, tree, animal, arrow, setArrow, mark, live, pop, ghost, mover, V } from '../k2s.js';
import { part, box, cyl } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, plants: 40, animals: 80, change: 120, system: 160, help: 200 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const pond = (parent, x, r = 1.3, name = "Kolam") => part(parent, cyl(r, 0.12, 40), { pal: 'blue', tone: 'mid', name, pos: [x, 0.06, 0], mat: ghost('blue', 0.7) });
  const grass = (parent, x, n = 9, name = "Rumput") => { for (let i = 0; i < n; i++) part(parent, new THREE.ConeGeometry(0.08, 0.5 + (i * 7 % 5) * 0.08, 6), { pal: 'paper', tone: 'mid', name, pos: [x - 0.8 + i * 0.2, 0.25, -0.3 + (i % 3) * 0.3] }); };
  const face = (a, dir) => { a.rotation.y = dir < 0 ? Math.PI : 0; };

  // ---------- opener: a plant in the sun, a rabbit going to the pond for a drink ----------
  {
    const ox = ST.open;
    ground(root, ox - 5, ox + 5);
    const sg = asm('sun0', root, { title: "Matahari", sub: "cahaya untuk tumbuhan" });
    sun(sg, V(ox + 1.4, 4.4, -0.6), { r: 0.5, pal: 'paper' });
    const pg = asm('plant0', root, { title: "Sebatang tumbuhan", sub: `ia memerlukan ${M.PLANT_NEEDS.join(', ')}` });
    const p = plant(pg, { h: 2.8, leaves: 3, pot: false, name: "Tumbuhan" }); p.position.set(ox - 2.4, 0, 0);
    const wg = asm('pond0', root, { title: "Sebuah kolam", sub: "air untuk tumbuhan dan arnab" });
    pond(wg, ox + 2.4);
    const rg = asm('rabbit0', root, { title: "Seekor arnab", sub: `ia memerlukan ${M.ANIMAL_NEEDS.join(', ')}` });
    const r = animal(rg, { s: 0.8, name: "Arnab" });
    labels.push(mark('plant', V(ox - 2.4, -0.5, 0.6)), mark('animal', V(ox, -0.5, 0.6)));
    ups.push(c => {
      const k = M.drink0(c), u = M.U(c); r.position.set(ox - 0.7 + k * 1.3, 0, 0.3); face(r, u < 0.55 ? 1 : -1);
      r.step(k > 0.02 && k < 0.98 ? c * 2 : 0); p.rotation.z = Math.sin(M.U(c) * Math.PI * 4) * 0.03;
    });
  }

  // ---------- 3.1 two plants: one watered, one not ----------
  {
    const ox = ST.plants, xa = ox - 2, xb = ox + 2, H = 3.4, N = 24;
    ground(root, ox - 5, ox + 5);
    sun(asm('sun1', root, { title: "Matahari", sub: "kedua-dua tumbuhan mendapat cahaya yang sama" }), V(ox, 5.4, -0.8), { r: 0.5, pal: 'paper' });
    const ag = asm('wet1', root, { title: "Disiram", sub: `${M.START1} cm pada mulanya, ${M.TALL1} cm selepas ${M.DAYS1} hari` });
    const a = plant(ag, { h: H, leaves: 3, name: "Tumbuhan yang disiram" }); a.position.set(xa, 0, 0);
    const drops = swarm(ag, DROP, N, { pal: 'blue', name: "Air" });
    const bg = asm('dry1', root, { title: "Tidak disiram", sub: `${M.START1} cm pada mulanya, ${M.SHORT1} cm selepas ${M.DAYS1} hari` });
    const b = plant(bg, { h: H, leaves: 3, flower: false, name: "Tumbuhan kering" }); b.position.set(xb, 0, 0);
    labels.push(mark('water', V(xa, -0.5, 0.6)), mark("tiada air", V(xb, -0.5, 0.6)));
    labels.push(live(() => V(xa + 1.4, 1.2, 0.4), () => `${M.wet1(now)} cm`, "num sm red"), live(() => V(xb + 1.4, 1.2, 0.4), () => `${M.dry1(now)} cm`, "num sm"));
    labels.push(live(() => V(ox, 4.2, 0), () => `day ${M.day1(now)}`, 'num'));
    ups.push(c => {
      a.grow(M.wet1(c) / M.TALL1); b.grow(M.dry1(c) / M.TALL1); b.droop(0.7 * M.prog1(c));
      const on = frac(c / 2) < 0.4 && M.prog1(c) > 0.02 && M.prog1(c) < 0.98; drops.visible = on;
      for (let i = 0; i < N; i++) drops.place(i, xa - 0.5 + (i * 7 % 12) / 12, 4.0 - frac((i * 5 % 24) / 24 + c) * 3.2, -0.2 + (i % 3) * 0.2);
      drops.done();
    });
  }

  // ---------- 3.2 a rabbit goes for food, then water, then shelter ----------
  {
    const ox = ST.animals;
    ground(root, ox - 6, ox + 6);
    const gg = asm('grass2', root, { title: "Rumput", sub: "makanan" }); grass(gg, ox - 3.4);
    const wg = asm('pond2', root, { title: "Sebuah kolam", sub: "air" }); pond(wg, ox, 1.1);
    const hg = asm('burrow2', root, { title: "Lubang tempat tinggal", sub: "tempat berlindung: tempat selamat untuk berehat" });
    part(hg, new THREE.SphereGeometry(1.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Lubang tempat tinggal", pos: [ox + 3.6, 0, -0.2] }).scale.set(1, 0.7, 0.8);
    part(hg, cyl(0.35, 0.05, 24), { pal: 'ink', tone: 'mid', name: "Lubang masuk tempat tinggal", pos: [ox + 3.3, 0.35, 0.65], rot: [Math.PI / 2, 0, 0] });
    const at = [ox - 3.4, ox - 1.5, ox + 2.4, ox - 5.2];          // where the rabbit stands: food, water, shelter, start
    const ring = mover(root, new THREE.TorusGeometry(0.9, 0.06, 8, 48).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "Di mana sekarang" });
    const rg = asm('rabbit2', root, { title: "Seekor arnab", sub: `ia memerlukan ${M.ANIMAL_NEEDS.join(', ')}` });
    const r = animal(rg, { s: 0.8, name: "Arnab" });
    M.STOPS2.forEach((s, i) => labels.push(mark(s, V([ox - 3.4, ox, ox + 3.6][i], -0.5, 0.8))));
    labels.push(live(() => V(ox, 4.0, 0), () => M.where2(now), "num big"));
    ups.push(c => {
      const L = M.leg2(c), w = M.smooth(0, 0.4, M.within2(c)), from = at[(L + 3) % 4], to = at[L];
      r.position.set(from + (to - from) * w, 0, 0.6); face(r, to - from); r.step(w > 0 && w < 1 ? c * 2 : 0);
      const here = [ox - 3.4, ox, ox + 3.6][L]; ring.visible = L < 3 && w > 0.98; if (ring.visible) ring.position.set(here, 0.03, 0.2);
    });
  }

  // ---------- 3.3 tree roots lift a sidewalk; a squirrel digs a hole ----------
  {
    const ox = ST.change, x0 = ox - 3.6, sw = 1.5;
    ground(root, ox - 6, ox + 6);
    const tg = asm('tree3', root, { title: "Sebatang pokok", sub: "akarnya tumbuh keluar di bawah kaki lima" });
    tree(tg, { h: 4.0, r: 1.2 }).position.set(x0 - 0.3, 0, -1.0);
    const slabs = [0, 1, 2].map(i => block(tg, [sw - 0.06, 0.16, 1.4], { pal: 'base', name: "Kaki lima", pos: [x0 + 0.4 + i * sw, 0.08, 0.3], moving: true }));
    const og = asm('roots3', root, { title: "Akar", sub: "apabila menjadi tebal, ia menolak kaki lima ke atas" });
    const root3 = mover(og, cyl(0.12, 1, 12, 0.05).rotateZ(-Math.PI / 2).translate(0.5, 0, 0), { pal: 'red', tone: 'hi', name: "Akar" });
    const qg = asm('squirrel3', root, { title: "Seekor tupai", sub: "ia menggali lubang untuk menyorokkan kacang" });
    const q = animal(qg, { s: 0.7, name: "Tupai", ears: 'up' }); q.position.set(ox + 2.6, 0, 0.4); face(q, -1);
    const pile = mover(qg, new THREE.ConeGeometry(0.7, 0.6, 24).translate(0, 0.3, 0), { pal: 'dark', name: "Longgokan tanah" });
    part(qg, cyl(0.45, 0.04, 24), { pal: 'ink', tone: 'mid', name: "Lubang", pos: [ox + 1.6, 0.02, 0.4] });
    pile.position.set(ox + 3.8, 0, 0.2);
    labels.push(mark("akar mengangkat kaki lima", V(x0 + 2.4, 2.4, 0)), mark("seekor tupai menggali", V(ox + 2.8, 2.4, 0)));
    ups.push(c => {
      const k = M.lift3(c); root3.position.set(x0 - 0.6, -0.05, 0.3); root3.scale.set(0.4 + k * 2.0, 1 + k * 1.6, 1 + k * 1.6);
      slabs[1].rotation.z = 0; slabs[0].rotation.z = M.TIP3 * k; slabs[0].position.y = 0.08 + k * 0.3;
      const d = M.dig3(c); pile.scale.setScalar(Math.max(d, 0.01)); pile.visible = d > 0.02;
      q.rotation.z = d > 0.02 && d < 0.98 ? Math.sin(M.scoop3(c) * Math.PI * 2) * 0.12 : 0;
    });
  }

  // ---------- 3.4 one place meets the rabbit's needs: sun, grass, pond ----------
  {
    const ox = ST.system;
    ground(root, ox - 5, ox + 5);
    const P = { 'the Sun': V(ox - 3.2, 5.0, 0), 'the grass': V(ox - 2.6, 1.0, 0.6), 'the pond': V(ox + 2.8, 0.6, 0.6), 'the rabbit': V(ox + 0.2, 2.0, -1.2) };
    sun(asm('sun4', root, { title: "Matahari", sub: "cahaya untuk rumput" }), P['the Sun'], { r: 0.6, pal: 'paper' });
    const gg = asm('grass4', root, { title: "Rumput", sub: "ia memerlukan cahaya dan air; ia ialah makanan" }); grass(gg, ox - 2.6, 11);
    pond(asm('pond4', root, { title: "Sebuah kolam", sub: "air untuk rumput dan arnab" }), ox + 2.8);
    const r = animal(asm('rabbit4', root, { title: "Seekor arnab", sub: "ia tinggal di tempat ia menemui makanan, air dan tempat berlindung" }), { s: 0.7, name: "Arnab" }); r.position.set(ox - 0.4, 0, -1.2);
    const lg = asm('links4', root, { title: "Apa yang pergi ke mana", sub: M.LINKS4.map(([a, b, w]) => `${w}: ${a} ke ${b}`).join(' · ') });
    const arrows = M.LINKS4.map(() => arrow(lg, 'blue', { r: 0.04, head: 0.28, headR: 0.13, name: "Pautan" })), hot = arrow(lg, 'red', { r: 0.07, head: 0.4, headR: 0.2, name: "Hubungan sekarang" });
    const tmp = V(), d = V();
    const set = (a, [from, to], sh = 0.7) => { d.subVectors(P[to], P[from]); const L = d.length(); tmp.copy(P[from]).addScaledVector(d, sh / L); setArrow(a, tmp.clone(), d.setLength(L - 2 * sh)); };
    M.LINKS4.forEach((l, i) => set(arrows[i], l));
    labels.push(live(() => V(ox, 4.4, 0), () => { const [a, b, w] = M.LINKS4[M.link4(now)]; return `${w}: ${a} → ${b}`; }, 'num'));
    ups.push(c => { const i = M.link4(c), w = M.within4(c); arrows.forEach((a, j) => { a.visible = j !== i; }); if (w > 0.08 && w < 0.95) set(hot, M.LINKS4[i]); else hot.visible = false; });
  }

  // ---------- 3.5 people can help: recycle, and plant trees ----------
  {
    const ox = ST.help, bx = ox - 2.8;
    ground(root, ox - 6, ox + 6);
    const bg = asm('bin5', root, { title: "Tong kitar semula", sub: `${M.ITEMS5.join(', ')}: dijadikan benda baharu, tidak dibuang` });
    part(bg, cyl(0.9, 1.6, 32, 0.75), { pal: 'blue', tone: 'mid', name: "Tong kitar semula", pos: [bx, 0.8, 0] });
    const items = [
      mover(bg, cyl(0.18, 0.5, 18), { pal: 'dark', name: "Sebuah tin" }),
      mover(bg, cyl(0.16, 0.8, 18), { pal: 'paper', name: "Sebotol" }),
      mover(bg, box(0.6, 0.45, 0.45, 0.03), { pal: 'base', name: "Kotak" }),
    ];
    const tg = asm('trees5', root, { title: `${M.TREES5} pokok baharu`, sub: "ditanam oleh sebuah kelas: rumah dan makanan untuk haiwan" });
    const trees = Array.from({ length: M.TREES5 }, (_, i) => { const t = tree(tg, { h: 3.0, r: 0.8, pal: 'red', name: `Pokok ${i + 1}` }); t.position.set(ox + 0.2 + i * 1.7, 0, -0.4); return t; });
    labels.push(mark('recycle', V(bx, -0.5, 0.9)), mark("tanam pokok", V(ox + 1.9, -0.5, 0.9)));
    labels.push(live(() => V(bx, 3.6, 0), () => `${M.inBin5(now)} dalam tong`, "num sm"));
    ups.push(c => {
      items.forEach((m, i) => { const k = M.drop5(i, c); m.visible = k < 0.97; m.position.set(bx - 2.2 + i * 0.2 + k * (2.2 - i * 0.2), 3.0 * (1 - k * k) + 1.4 * k, 0.4 - k * 0.4); m.rotation.z = k * 2; });
      const g = M.grow5(c); trees.forEach((t, i) => pop(t, M.smooth(i * 0.2, 0.6 + i * 0.2, g)));
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
const frac = x => x - Math.floor(x);
