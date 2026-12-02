// The figure: one scene per idea along +x, the camera flying between them page by page. A bee carrying pollen from
// flower to flower, three plants in a two-week test of water and light, seeds travelling on the wind, on fur and on
// water, a pond and a field with their living things counted, and a fuzzy stick used as a model bee. Colour code: red
// is the helper the page is about (the bee, the pollen, the moving seeds, the counted living thing); blue is water.
// Every number comes from model.js.
import * as THREE from 'three';
import { ball, ground, plant, tree, animal, bird, slab, swarm, mark, live, mover, pop, rng, ghost, V, TAU } from '../k2s.js';
import { part, box, cyl } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, test: 40, seeds: 80, pollen: 120, habitat: 160, model: 200 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  // a bee from paper solids, facing +x: a striped body, a head, two see-through wings; buzz(t) beats the wings
  const bee = (parent, name = "Lebah") => {
    const g = new THREE.Group(); parent.add(g);
    part(g, new THREE.SphereGeometry(1, 24, 16), { pal: 'red', tone: 'hi', name: `${name}, badan` }).scale.set(0.42, 0.26, 0.26);
    for (const x of [-0.12, 0.08]) part(g, new THREE.TorusGeometry(0.25, 0.04, 6, 24).rotateY(Math.PI / 2), { pal: 'ink', tone: 'mid', name: `${name}, garis`, pos: [x, 0, 0] });
    part(g, new THREE.SphereGeometry(0.16, 16, 12), { pal: 'ink', tone: 'mid', name: `${name}, kepala`, pos: [0.46, 0.04, 0] });
    const wings = [-1, 1].map(sd => { const w = new THREE.Group(); w.position.set(0, 0.2, sd * 0.08); g.add(w); const m = part(w, new THREE.SphereGeometry(1, 16, 10), { pal: 'paper', tone: 'lo', name: `${name}, sayap`, mat: ghost('paper', 0.6), pos: [-0.05, 0.22, 0] }); m.scale.set(0.2, 0.3, 0.04); m.userData.home = null; w.userData.sd = sd; return w; });
    const pol = Array.from({ length: 5 }, (_, i) => { const m = mover(g, new THREE.SphereGeometry(0.05, 8, 6), { pal: 'red', tone: 'mid', name: "Serbuk sari pada lebah" }); m.position.set(-0.2 + i * 0.1, -0.2, 0.2 - (i % 2) * 0.1); return m; });
    g.buzz = t => wings.forEach(w => { w.rotation.x = w.userData.sd * (0.3 + 0.4 * Math.sin(TAU * t)); });
    g.pollen = k => pol.forEach((m, i) => { m.visible = k * pol.length > i; });
    return g;
  };
  // flowers in a row on the ground, each a plant without a pot
  const flowers = (parent, x0, step, n, h = 2.2, name = "Bunga") => Array.from({ length: n }, (_, i) => { const p = plant(parent, { h, leaves: 2, pot: false, flowerPal: 'paper', name: `${name} ${i + 1}` }); p.position.set(x0 + i * step, 0, 0); return V(x0 + i * step, h + 0.12, 0); });

  // ---------- opener: a bee carries pollen from flower to flower ----------
  {
    const ox = ST.open, step = 3.0;
    ground(root, ox - 5, ox + 5, { d: 2.6 });
    const fg = asm('flowers0', root, { title: "Bunga", sub: "masing-masing membutuhkan serbuk sari dari bunga lain untuk menghasilkan biji" });
    const tops = flowers(fg, ox - step, step, M.FLOWERS);
    const bg = asm('bee0', root, { title: "Seekor lebah", sub: "lebah meminum nektar, dan membawa serbuk sari selama bergerak" });
    const b = bee(bg);
    ups.push(t => { const { from, to, v } = visit(t); b.position.lerpVectors(tops[from], tops[to], v).add(V(0, 0.55 + Math.sin(Math.PI * v) * 1.2, 0.2)); b.rotation.y = to < from ? Math.PI : 0; b.buzz(M.U(t) * M.BUZZ); b.pollen(1); });
  }
  function visit(t) { return M.visit(t); }

  // ---------- 8.1 three plants for two weeks: water and light, no water, no light ----------
  {
    const ox = ST.test, step = 3.2, K = 0.22, HMAX = Math.max(...M.TEST1.map(p => p.cm)) * K;   // K: metres in the figure per cm of plant
    const g = asm('plants1', root, { title: "Tiga tanaman", sub: M.TEST1.map(p => p.name.toLowerCase()).join(' · ') });
    const ps = M.TEST1.map((p, i) => { const q = plant(g, { h: HMAX, leaves: 2, flower: false, name: p.name }); q.position.set(ox + (i - 1) * step, 0, 0); return q; });
    ground(root, ox - 5, ox + 5, { d: 2.6 });
    const bxg = asm('box1', root, { title: "Sebuah kotak", sub: "menghalangi cahaya" });
    part(bxg, box(1.8, 3.4, 1.6, 0.04), { pal: 'ink', tone: 'mid', name: "Kotak di atas tanaman", pos: [ox + step, 1.7, -0.2], mat: ghost('ink', 0.35) });
    const wg = asm('water1', root, { title: "Air", sub: "dua tanaman mendapat air setiap hari" });
    const drops = swarm(wg, new THREE.SphereGeometry(0.07, 8, 6).scale(1, 1.6, 1), 8, { pal: 'blue', name: "Air" });
    M.TEST1.forEach((p, i) => labels.push(mark(p.name.toLowerCase(), V(ox + (i - 1) * step, -0.6, 0.8))));
    M.TEST1.forEach((p, i) => labels.push(live(() => V(ox + (i - 1) * step + 0.9, 0.6 + M.height1(now, i) * K + 0.6, 0), () => `${Math.round(M.height1(now, i))} cm`, "num sm")));
    labels.push(live(() => V(ox, 4.8, 0), () => `hari ${M.day1(now)} dari ${M.DAYS1}`, 'num'));
    ups.push(t => {
      ps.forEach((q, i) => { q.grow(M.height1(t, i) * K / HMAX); q.droop(M.droop1(t, i)); });
      let k = 0; for (const i of [0, 2]) for (let j = 0; j < 4; j++) { const f = M.frac(M.U(t) * 8 + j / 4); drops.place(k++, ox + (i - 1) * step - 0.6 + j * 0.1, 0.9 + 1.4 * (1 - f), 0.4, f < 0.95 ? 1 : 0); }
      drops.done();
    });
  }

  // ---------- 8.2 how seeds travel: wind, fur, water ----------
  {
    const ox = ST.seeds;
    ground(root, ox - 6, ox + 1.5, { d: 2.6 });
    const wg = asm('wind2', root, { title: "Biji dandelion", sub: M.WAYS2[0].how });
    const stalk = plant(wg, { h: 1.8, leaves: 1, flower: false, pot: false, name: "Dandelion" }); stalk.position.set(ox - 4.5, 0, 0);
    part(wg, new THREE.SphereGeometry(0.4, 16, 12), { pal: 'paper', tone: 'lo', name: "Kepala biji", pos: [ox - 4.5, 2.0, 0], mat: ghost('paper', 0.5) });
    const r = rng(4), path = Array.from({ length: M.SEEDS2 }, () => [r() * TAU, 0.5 + r() * 1.2]);
    const seeds = swarm(wg, new THREE.SphereGeometry(0.06, 6, 4), M.SEEDS2, { pal: 'red', name: "Biji dandelion" });
    const fg = asm('fur2', root, { title: "Biji berduri", sub: M.WAYS2[1].how });
    const dog = animal(fg, { s: 0.9, name: "Anjing", ears: 'flop' });
    const burr = ball(fg, 0.16, { pal: 'red', tone: 'hi', name: "Burr" });
    const ag = asm('water2', root, { title: "Sebutir kelapa", sub: M.WAYS2[2].how });
    slab(ag, [[0, -0.6], [5, -0.6], [5, 0], [0, 0]], { depth: 2.6, pal: 'blue', name: "Laut", z: -1.3, opacity: 0.5 }).position.x = ox + 1.5;
    const nut = ball(ag, 0.38, { pal: 'dark', name: "Kelapa" });
    labels.push(mark('wind', V(ox - 4.5, 3.6, 0)), mark('fur', V(ox - 1.6, 3.6, 0)), mark('water', V(ox + 4, 3.6, 0)));
    ups.push(t => {
      for (let i = 0; i < M.SEEDS2; i++) { const k = M.blow2(t, i), [a, h] = path[i]; seeds.place(i, ox - 4.5 + k * 3.5, 2.0 + h * Math.sin(Math.PI * k) + Math.sin(a + k * 6) * 0.15, Math.cos(a) * 0.3, k < 0.97 ? 1 : 0); }
      seeds.done();
      const w = M.walk2(t); dog.position.set(ox - 3 + 3.6 * w, 0, 0.6); dog.step(w * 8);
      const on = w > 0.25; burr.position.copy(on ? dog.position.clone().add(V(-0.3, 1.0, 0.25)) : V(ox - 3 + 3.6 * 0.25 + 0.4, 0.18, 0.85));
      const f = M.float2(t); nut.position.set(ox + 2.0 + 3.0 * f, -0.05 + Math.sin(TAU * 4 * f) * 0.06, 0); pop(nut, M.smooth(0, 0.05, f) * (1 - M.smooth(0.95, 1, f)), 0.38);
    });
  }

  // ---------- 8.4 a pond and a field: many kinds of living things in each ----------
  {
    const ox = ST.habitat;
    const pg = asm('pond4', root, { title: "Sebuah kolam", sub: `${M.POND4.length} jenis yang dihitung: ${M.POND4.join(', ')}` });
    slab(pg, [[-3.2, -0.5], [-0.4, -0.5], [-0.4, 0], [-3.2, 0]], { depth: 2.4, pal: 'blue', name: "Air kolam", z: -1.2, opacity: 0.55 }).position.x = ox;
    const fish = ball(pg, 0.25, { pal: 'paper', name: "Ikan", sy: 0.5 }); fish.position.set(ox - 2.4, -0.25, 0.4);
    const frog = ball(pg, 0.28, { pal: 'dark', name: "Katak", sy: 0.6, moving: false }); frog.position.set(ox - 1.0, 0.15, 0.6);
    const duck = bird(pg, { s: 0.8, name: "Bebek" }); duck.position.set(ox - 2.0, 0.25, -0.4);
    part(pg, cyl(0.35, 0.04, 24), { pal: 'paper', tone: 'mid', name: "Teratai", pos: [ox - 3.0, 0.02, 0.6] });
    const fg = asm('field4', root, { title: "Sebuah padang", sub: `${M.FIELD4.length} jenis yang dihitung: ${M.FIELD4.join(', ')}` });
    ground(fg, ox - 0.4, ox + 4.4, { d: 2.4 });
    tree(fg, { h: 2.8, r: 0.9 }).position.set(ox + 3.2, 0, -0.5);
    animal(fg, { s: 0.6, name: "Kelinci" }).position.set(ox + 1.0, 0, 0.6);
    bird(fg, { s: 0.6, name: "Burung" }).position.set(ox + 3.4, 2.9, 0.2);
    plant(fg, { h: 1.0, leaves: 1, pot: false, flowerPal: 'paper', name: "Bunga" }).position.set(ox + 2.0, 0, 0.8);
    const grass = swarm(fg, cyl(0.02, 0.35, 4).translate(0, 0.17, 0), 30, { pal: 'paper', name: "Rumput" }); { const r = rng(6); for (let i = 0; i < 30; i++) grass.place(i, ox - 0.2 + r() * 4.4, 0, -1 + r() * 2, 1); grass.done(); }
    const where = { fish: () => fish.position, frog: () => frog.position, duck: () => duck.position, 'water lily': () => V(ox - 3.0, 0.02, 0.6), grass: () => V(ox + 0.4, 0.2, 0), tree: () => V(ox + 3.2, 2.0, -0.5), rabbit: () => V(ox + 1.2, 0.8, 0.6), bird: () => V(ox + 3.4, 2.9, 0.2), flower: () => V(ox + 2.0, 1.1, 0.8) };
    const ring = mover(root, new THREE.TorusGeometry(0.45, 0.04, 8, 40), { pal: 'red', tone: 'hi', name: "Pencacahan" });
    labels.push(mark('pond', V(ox - 1.8, 3.8, 0)), mark('field', V(ox + 2.0, 3.8, 0)));
    labels.push(live(() => V(ox, 4.6, 0), () => `${M.show4(now) ? 'field' : 'pond'}: ${M.counted4(now)} jenis`, 'num'));
    ups.push(t => {
      const list = M.show4(t) ? M.FIELD4 : M.POND4, n = M.counted4(t);
      fish.position.x = ox - 2.4 + Math.sin(TAU * M.U(t) * 2) * 0.5; duck.flap(M.U(t) * 4);
      ring.visible = n > 0; if (n > 0) ring.position.copy(where[list[n - 1]]()).add(V(0, 0, 0.5));
    });
  }

  // ---------- 8.5 a model pollinator: a fuzzy stick carries powder between two flowers ----------
  {
    const ox = ST.model, xa = ox - 2.2, xb = ox + 2.2, h = 1.8;
    ground(root, ox - 4.5, ox + 4.5, { d: 2.6 });
    const fg = asm('flowers5', root, { title: "Dua bunga kertas", sub: `serbuk dipakai sebagai pengganti serbuk sari: ${M.DOTS5} titik pada bunga pertama` });
    for (const x of [xa, xb]) { part(fg, cyl(0.05, h, 8), { pal: 'paper', tone: 'mid', name: "Batang", pos: [x, h / 2, 0] }); part(fg, cyl(0.7, 0.08, 32), { pal: 'paper', tone: 'mid', name: "Bunga kertas", pos: [x, h, 0] }); }
    const r = rng(8), spots = Array.from({ length: M.DOTS5 }, () => { const a = r() * TAU, d = Math.sqrt(r()) * 0.5; return [Math.cos(a) * d, Math.sin(a) * d]; });
    const dots = Array.from({ length: M.DOTS5 }, () => mover(fg, new THREE.SphereGeometry(0.06, 8, 6), { pal: 'red', tone: 'mid', name: "Serbuk" }));
    const sg = asm('stick5', root, { title: "Lebah model", sub: `sebuah tongkat berbulu: mengambil ${M.STUCK5} titik dan meninggalkan ${M.LEFT5} titik di bunga kedua` });
    const stick = new THREE.Group(); sg.add(stick);
    part(stick, cyl(0.16, 1.6, 16), { pal: 'paper', tone: 'mid', name: "Tongkat berbulu", pos: [0, 0.8, 0] }).userData.home = null;
    labels.push(mark("bunga 1", V(xa, -0.6, 0.8)), mark("bunga 2", V(xb, -0.6, 0.8)));
    labels.push(live(() => V(ox, 4.0, 0), () => M.dropped5(now) ? `${M.LEFT5} titik berpindah ke bunga 2` : M.picked5(now) ? `${M.STUCK5} titik pada tongkat` : `${M.DOTS5} titik pada bunga 1`, 'num'));
    ups.push(t => {
      const k = M.move5(t), d = M.dip5(t), x = xa + (xb - xa) * k; stick.position.set(x, h + 0.1 + (1 - d) * 0.6 + Math.sin(Math.PI * k) * 1.0, 0);
      dots.forEach((m, i) => {
        const [dx, dz] = spots[i];
        if (i >= M.STUCK5 || !M.picked5(t)) m.position.set(xa + dx, h + 0.06, dz);
        else if (i < M.LEFT5 && M.dropped5(t)) m.position.set(xb + dx, h + 0.06, dz);
        else m.position.set(x + dx * 0.25, stick.position.y + 0.05, dz * 0.25 + 0.12);
      });
    });
  }

  // ---------- 8.3 pollen makes seeds: the bee's pollen lands on a flower, which then makes seeds ----------
  {
    const ox = ST.pollen, step = 3.6;
    ground(root, ox - 4, ox + 4, { d: 2.6 });
    const fg = asm('flower3', root, { title: "Dua bunga", sub: "serbuk sari dari satu bunga membantu bunga lain menghasilkan biji" });
    const tops = flowers(fg, ox - step / 2, step, 2, 2.4);
    const sg = asm('seeds3', root, { title: "Biji baru", sub: "terbentuk di dalam bunga setelah serbuk sari tiba" });
    const seeds = Array.from({ length: 6 }, (_, i) => { const m = mover(sg, new THREE.SphereGeometry(0.09, 10, 8).scale(1, 1.5, 1), { pal: 'dark', tone: 'mid', name: "Biji" }); const a = i * TAU / 6; m.position.copy(tops[1]).add(V(Math.cos(a) * 0.2, Math.sin(a) * 0.2, 0.25)); return m; });
    const bg = asm('bee3', root, { title: "Seekor lebah", sub: "membawa serbuk sari dari bunga pertama ke bunga kedua" });
    const b = bee(bg);
    labels.push(live(() => V(ox, 4.4, 0), () => M.U(now) < 0.4 ? "lebah mengambil serbuk sari" : M.U(now) < 0.6 ? "serbuk sari mendarat di bunga kedua" : "bunga menghasilkan biji", 'num'));
    ups.push(t => {
      const u = M.U(t), k = M.hold(u, 0.15, 0.45, 0.9, 0.99);
      b.position.lerpVectors(tops[0], tops[1], k).add(V(0, 0.55 + Math.sin(Math.PI * k) * 1.2, 0.2)); b.rotation.y = u > 0.6 && u < 0.99 && k < 0.98 ? Math.PI : 0; b.buzz(u * M.BUZZ); b.pollen(u < 0.5 ? 1 : 0.4);
      const s = M.hold(u, 0.55, 0.75, 0.9, 0.99); seeds.forEach(m => pop(m, s));
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
