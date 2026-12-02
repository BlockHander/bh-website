// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: a
// butterfly's life cycle in a ring, a cat family, two bean plants, a school of fish and its hunter, moths on a tree,
// and a cliff of rock with sea shells in it.
// Colour code: red for what the page is about (the stage being lived, the lines of inheritance, the watered plant, the
// school, the dark moths that survive, the fossil shells); blue for the second thing (water, the light moths, the sea).
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { V, mark, mover, ends, ground, ball, ring, tube, slab, seeded, ghost, bar, setBar } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
// an HTML label whose text can change (text: () => html)
const lab = (html, at, cls, text) => ({ cls, html, at, text });

export const ST = { cycle: 0, traits: 30, plants: 60, school: 90, moths: 120, fossils: 150 };

// a cat: body, head, two ears and a tail, standing on y = 0 of its group; s: size
function cat(parent, { pal = 'paper', s = 1, name = "Kucing" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, ball, { pal, tone: 'mid', pos: [0, 0.55 * s, 0], name }).scale.set(0.7 * s, 0.42 * s, 0.4 * s);
  part(g, ball, { pal, tone: 'mid', pos: [0.62 * s, 0.95 * s, 0], name }).scale.setScalar(0.3 * s);
  for (const z of [-0.14, 0.14]) part(g, new THREE.ConeGeometry(0.1 * s, 0.24 * s, 12), { pal, tone: 'mid', pos: [0.66 * s, 1.27 * s, z * s], name });
  part(g, cyl(0.05 * s, 0.8 * s, 8), { pal, tone: 'mid', pos: [-0.8 * s, 0.85 * s, 0], rot: [0, 0, 0.5], name });
  for (const x of [-0.35, 0.35]) for (const z of [-0.18, 0.18]) part(g, cyl(0.07 * s, 0.4 * s, 8), { pal, tone: 'mid', pos: [x * s, 0.2 * s, z * s], name });
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- opener and 2.1: a butterfly's life cycle, four stages round a ring ----------
  {
    const x0 = ST.cycle, R = 4;
    const at = i => { const a = Math.PI / 2 - i * Math.PI / 2; return V(x0 + R * Math.cos(a), R * Math.sin(a), 0); };
    const rg = asm('ring1', root, { title: "Kitar hidup", sub: "telur, ulat, kekrisalis, dewasa, dan berulang semula" });
    ring(rg, V(x0, 0, 0), R, { tilt: 90, pal: 'dark', tone: 'lo', name: "Kitar hidup" });
    const st = [];
    // egg on a leaf
    { const g = asm('egg1', root, { title: "Ovum", sub: "diletakkan oleh rama-rama dewasa pada daun yang boleh dimakan oleh ulat" }); const p = at(0);
      part(g, box(1.4, 0.06, 0.9, 0.03), { pal: 'base', tone: 'lo', pos: [p.x, p.y - 0.25, 0], rot: [0.4, 0, 0], name: "Daun" });
      st.push(part(g, ball, { pal: 'paper', tone: 'hi', pos: [p.x, p.y - 0.05, 0.1], name: "Ovum" })); st[0].scale.set(0.16, 0.22, 0.16); }
    // caterpillar: a chain of balls
    { const g = asm('larva1', root, { title: "Ulat (larva)", sub: "makan dan membesar, menyalin kulitnya apabila menjadi lebih besar" }); const p = at(1), seg = new THREE.Group(); seg.position.copy(p); g.add(seg);
      for (let i = 0; i < 7; i++) part(seg, ball, { pal: 'paper', tone: 'mid', pos: [-0.9 + 0.3 * i, 0.08 * Math.sin(i * 1.3), 0], name: "Ulat" }).scale.setScalar(i === 6 ? 0.22 : 0.18);
      st.push(seg); }
    // chrysalis hanging from a twig
    { const g = asm('pupa1', root, { title: "Kekrisalis (pupa)", sub: "di dalamnya, badan ulat dibina semula menjadi rama-rama" }); const p = at(2);
      part(g, cyl(0.04, 1.6, 8), { pal: 'dark', tone: 'mid', pos: [p.x, p.y + 0.9, 0], rot: [0, 0, Math.PI / 2], name: "Ranting" });
      const m = part(g, ball, { pal: 'paper', tone: 'mid', pos: [p.x, p.y + 0.15, 0], name: "Kekrisalis" }); m.scale.set(0.3, 0.6, 0.3); st.push(m); }
    // adult butterfly: a body and four wings that flap
    const wings = [];
    { const g = asm('adult1', root, { title: "Rama-rama dewasa", sub: "terbang, mencari pasangan dan bertelur: kitaran bermula semula" }); const p = at(3), bf = new THREE.Group(); bf.position.copy(p); g.add(bf);
      part(bf, cyl(0.07, 1.0, 10), { pal: 'ink', tone: 'mid', name: "Badan" });
      for (const sd of [-1, 1]) { const w = new THREE.Group(); bf.add(w); wings.push([w, sd]);
        part(w, slab([[0, 0], [0.9, 0.6], [1.1, 0.1], [0.5, -0.1]], 0.03).rotateX(Math.PI / 2).scale(sd, 1, 1), { pal: 'paper', tone: 'mid', name: "Sayap" });
        part(w, slab([[0, 0], [0.7, -0.15], [0.6, -0.6], [0.15, -0.45]], 0.03).rotateX(Math.PI / 2).scale(sd, 1, 1), { pal: 'paper', tone: 'mid', name: "Sayap" }); }
      bf.rotation.x = Math.PI / 2; st.push(bf); }
    // the marker: a red ball going round, one stage per quarter
    const lg = asm('now1', root, { title: "Di mana sekarang", sub: "peringkat yang sedang dilalui, mengelilingi kitaran" });
    const dot = mover(lg, ball, { pal: 'red', tone: 'hi', name: "Sekarang" });
    const base = st.map(m => m.scale.clone());
    ups.push(c => {
      const a = Math.PI / 2 - 2 * Math.PI * (M.U(c) - 1 / 8);   // centred on each stage while it is lived
      dot.position.set(x0 + R * Math.cos(a), R * Math.sin(a), 0.2); dot.scale.setScalar(0.18);
      const k = M.stageAt(c);
      st.forEach((m, i) => m.scale.copy(base[i]).multiplyScalar(i === k ? 1.35 : 1));
      const flap = 0.7 * Math.sin(2 * Math.PI * c / 0.5);   // 0.5 s divides the run
      for (const [w, sd] of wings) w.rotation.y = sd * flap;
    });
    M.BUTTERFLY.forEach((n, i) => { const p = at(i), out = p.clone().sub(V(x0, 0, 0)).multiplyScalar(0.45); labels.push(mark(n, () => p.clone().add(out), 'mark')); });
  }

  // ---------- 2.2 traits from parents: two cats and a litter of kittens, each like one parent or the other ----------
  {
    const x0 = ST.traits;
    const fl = asm('floor2', root, { title: "Lantai", sub: "tempat keluarga kucing duduk" });
    ground(fl, x0, 14, 5);
    const pa = asm('parents2', root, { title: "Ibu bapa", sub: "seekor ibu kelabu dan seekor bapa putih" });
    const mom = cat(pa, { pal: 'dark', s: 1.3, name: "Kucing ibu" }); mom.position.set(x0 - 2.4, 0, -1.2);
    const dad = cat(pa, { pal: 'paper', s: 1.3, name: "Kucing bapa" }); dad.position.set(x0 + 2.4, 0, -1.2); dad.rotation.y = Math.PI;
    const kg = asm('kittens2', root, { title: "Anak kucing", sub: "setiap satu mendapat ciri daripada kedua-dua ibu bapa, jadi mereka serupa tetapi tidak sama" });
    const kits = M.KIT_FUR.map((pal, i) => { const k = cat(kg, { pal, s: 0.6 + 0.06 * (i % 3), name: pal === 'dark' ? "Anak kucing kelabu" : "Anak kucing putih" }); k.position.set(x0 - 3 + 2 * i, 0, 1.5); k.children.forEach(m => { m.userData.home = null; }); return k; });
    const lin = asm('lines2', root, { title: "Ciri yang diwarisi", sub: "diturunkan daripada ibu bapa kepada anaknya" });
    const lines = kits.map((k, i) => tube(lin, [V(x0 + (M.KIT_FUR[i] === 'dark' ? -2.4 : 2.4), 1.9, -1.2), V(x0 - 3 + 2 * i, 2.5, 0.3), V(x0 - 3 + 2 * i, 1.3, 1.5)], { r: 0.035, pal: 'red', tone: 'hi', name: "Diwarisi daripada ibu atau bapa" }));
    ups.push(c => { const n = M.kitShown(c); kits.forEach((k, i) => k.scale.setScalar(i < n ? 1 : 0.001)); lines.forEach((l, i) => { l.visible = i < n; }); });
    labels.push(mark('mother', () => V(x0 - 2.6, 2.4, -1.2), 'mark'), mark('father', () => V(x0 + 2.6, 2.4, -1.2), 'mark'),
      mark('kittens', () => V(x0, -0.4, 2.6), 'tick'));
  }

  // ---------- 2.3 the environment: two bean plants from one packet, one watered and one dry ----------
  {
    const x0 = ST.plants, H = 7 / M.WET_CM;   // figure units per cm: the watered plant's 30 cm is 7 units tall
    const tb = asm('table3', root, { title: "Ambang tingkap", sub: "cahaya dan tanah yang sama untuk kedua-duanya" });
    ground(tb, x0, 12, 4, { name: "Ambang tingkap" });
    const plant = (dx, key, title, sub, pal, cm) => {
      const g = asm(key, root, { title, sub });
      part(g, cyl(0.9, 1.2, 24, 0.7), { pal: 'base', tone: 'mid', pos: [x0 + dx, 0.6, 0], name: "Periuk" });
      const stem = mover(g, cyl(0.07, 1, 10), { pal, tone: 'hi', name: "Batang" });
      const leaves = [0, 1, 2, 3].map(i => mover(g, ball, { pal, tone: 'mid', name: "Daun" }));
      return h => { const top = 1.2 + h; stem.scale.y = Math.max(h, 0.001); stem.position.set(x0 + dx, 1.2 + h / 2, 0);
        leaves.forEach((L, i) => { const y = 1.2 + h * (0.4 + 0.18 * i), s = Math.min(1, h / 2) * (cm === M.WET_CM ? 0.5 : 0.3); L.position.set(x0 + dx + (i % 2 ? 0.45 : -0.45) * (s / 0.5 + 0.2), Math.min(y, top), 0); L.scale.set(s, s * 0.35, s * 0.6); }); };
    };
    const wet = plant(-2.6, 'wet3', "Disiram setiap hari", `${M.WET_CM} cm tinggi selepas ${M.WEEKS} minggu (rekaan)`, 'red', M.WET_CM);
    const dry = plant(2.6, 'dry3', "Hampir tidak disiram", `${M.DRY_CM} cm tinggi selepas ${M.WEEKS} minggu (rekaan)`, 'paper', M.DRY_CM);
    const wg = asm('water3', root, { title: "Air", sub: "satu-satunya perkara yang berbeza" });
    const drops = [0, 1, 2, 3, 4].map(i => mover(wg, ball, { pal: 'blue', tone: 'hi', name: "Titisan air" }));
    ups.push(c => { const g = M.grow(c); wet(g * M.WET_CM * H); dry(g * M.DRY_CM * H);
      drops.forEach((d, i) => { const t = M.frac(c / 1 + i / 5); d.position.set(x0 - 2.6 + 0.3 * (i - 2), 9.2 - 7.8 * t, 0.3); d.scale.set(0.09, 0.14, 0.09); d.visible = t < 0.95; }); });
    labels.push(mark('watered', () => V(x0 - 2.6, -0.5, 1.6), 'mark'), mark('dry', () => V(x0 + 2.6, -0.5, 1.6), 'mark'),
      lab('', () => V(x0 - 4.2, 1.2 + M.grow(now) * M.WET_CM * H, 0), 'tick', () => `${Math.round(M.grow(now) * M.WET_CM)} cm`),
      lab('', () => V(x0 + 4.0, 1.2 + M.grow(now) * M.DRY_CM * H, 0), 'tick', () => `${Math.round(M.grow(now) * M.DRY_CM)} cm`));
  }

  // ---------- 2.4 a school of fish turning together, and a hunter that gives up ----------
  {
    const x0 = ST.school, rand = seeded(11);
    const wt = asm('sea4', root, { title: "Air terbuka", sub: "tiada tempat bersembunyi kecuali dalam kumpulan" });
    part(wt, box(16, 0.1, 8, 0.02), { pal: 'blue', tone: 'faint', pos: [x0, -1.2, 0], name: "Dasar laut", mat: ghost('blue', 0.25) });
    const sg = asm('school4', root, { title: "The school", sub: `${M.FISH} ikan berenang bersama: banyak mata, dan sukar memilih seekor` });
    const fishGeo = new THREE.SphereGeometry(1, 14, 10);
    const fish = [...Array(M.FISH)].map((_, i) => ({ r: 0.4 + 1.2 * rand(), y: (rand() - 0.5) * 1.6, ph: rand() * Math.PI * 2, m: mover(sg, fishGeo, { pal: 'red', tone: 'hi', name: "Ikan" }) }));
    const hg = asm('hunter4', root, { title: "Seorang pemburu", sub: "seekor ikan besar yang mencari seekor ikan yang bersendirian" });
    const hu = new THREE.Group(); hg.add(hu);
    part(hu, ball, { pal: 'ink', tone: 'mid', name: "Pemburu" }).scale.set(1.3, 0.45, 0.4);
    part(hu, new THREE.ConeGeometry(0.4, 0.7, 4).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'mid', pos: [-1.5, 0, 0], name: "Ekor" });
    hu.children.forEach(m => { m.userData.home = null; });
    const cx = x0 - 1;
    ups.push(c => {
      const a = 2 * Math.PI * M.SCHOOL_TURNS * M.U(c);
      fish.forEach(F => { const r = 2 + F.r * 0.6, b = a + F.ph * 0.25; F.m.position.set(cx + r * Math.cos(b), 0.8 + F.y, r * Math.sin(b) * 0.7); F.m.rotation.y = -b; F.m.scale.set(0.12, 0.12, 0.34); });
      const h = M.hunter(c); hu.position.set(x0 + 7.5 - 3.5 * h, 0.8, 0); hu.rotation.y = 0;
    });
    labels.push(mark("sekumpulan ikan", () => V(cx, 3.4, 0), 'mark'), mark('hunter', () => V(x0 + 7.5 - 3.5 * M.hunter(now), 1.8, 0), 'mark'));
  }

  // ---------- 2.5 variation: dark and light moths on dark bark, and how many are left as the summer goes ----------
  {
    const x0 = ST.moths, rand = seeded(5);
    const tr = asm('tree5', root, { title: "Pokok berkulit kayu gelap", sub: "tempat ama-ama berehat pada waktu siang" });
    part(tr, cyl(1.3, 9, 32, 1.5), { pal: 'ink', tone: 'mid', pos: [x0 - 2, 4.5, 0], name: "Batang pokok" });
    ground(tr, x0, 14, 5);
    const wing = new THREE.CircleGeometry(0.45, 3);
    const mk = (key, title, sub, pal, n) => { const g = asm(key, root, { title, sub });
      return [...Array(n)].map(() => { const a = (rand() - 0.5) * 2.2, y = 1 + 7 * rand(), m = mover(g, wing, { pal, tone: pal === 'paper' ? 'hi' : 'lo', name: pal === 'paper' ? "Rama-rama cerah" : "Rama-rama gelap" });
        m.position.set(x0 - 2 + 1.42 * Math.sin(a), y, 1.42 * Math.cos(a)); m.rotation.y = a; m.rotation.z = Math.PI / 6; m.scale.set(1, 0.7, 1); return m; }); };
    const dark = mk('dark5', "Rama-rama gelap", "sukar dilihat oleh burung pada kulit kayu yang gelap", 'dark', M.MOTHS.dark);
    const light = mk('light5', "Rama-rama cerah", "mudah dikesan oleh burung pada kulit kayu yang gelap", 'paper', M.MOTHS.light);
    const cg = asm('count5', root, { title: "Ama-ama yang tinggal", sub: "dikira apabila musim panas berlalu (rekaan)" });
    const bD = bar(cg, x0 + 3.2, { pal: 'red', name: "Ama-ama gelap yang tinggal" }), bL = bar(cg, x0 + 4.6, { pal: 'blue', name: "Ama-ama cerah yang tinggal" });
    ups.push(c => { const nd = M.alive('dark', c), nl = M.alive('light', c);
      dark.forEach((m, i) => { m.visible = i < nd; }); light.forEach((m, i) => { m.visible = i < nl; });
      setBar(bD, 0.5 * nd); setBar(bL, 0.5 * nl); });
    labels.push(lab('', () => V(x0 + 3.2, 0.5 * M.alive('dark', now) + 0.5, 0.6), "vec red", () => `${M.alive('dark', now)} dark`),
      lab('', () => V(x0 + 4.6, 0.5 * M.alive('light', now) + 0.5, 0.6), "vec blue", () => `${M.alive('light', now)} light`));
  }

  // ---------- 2.6 fossils: sea shells in the rock of a dry hill, and the sea that once covered it ----------
  {
    const x0 = ST.fossils, W = 10, D = 3;
    const rk = asm('rock6', root, { title: "Lapisan batuan", sub: "lapisan paling bawah terbentuk dahulu, pada zaman dahulu" });
    const pals = ['dark', 'base', 'paper', 'base'], hs = [1.2, 1.0, 1.1, 0.9];
    let y = 0; hs.forEach((h, i) => { part(rk, box(W, h, D, 0.02), { pal: pals[i], tone: 'mid', pos: [x0, y + h / 2, 0], name: i === 1 ? "Lapisan dengan cangkerang" : "Lapisan batuan" }); y += h; });
    const top = y;
    const sh = asm('shells6', root, { title: "Cangkerang laut fosil", sub: "haiwan laut yang menjadi batu: tanah ini pernah berada di bawah laut" });
    for (let i = 0; i < 5; i++) part(sh, new THREE.TorusGeometry(0.22, 0.09, 8, 16), { pal: 'red', tone: 'hi', pos: [x0 - 3.6 + 1.8 * i, 1.7, D / 2 + 0.02], name: "Cangkerang fosil" });
    const sg = asm('sea6', root, { title: "Laut pada zaman dahulu", sub: "ia menutupi tempat ini apabila lapisan cangkerang terbentuk" });
    const water = mover(sg, box(W + 0.4, 1, D + 0.4, 0.02), { pal: 'blue', tone: 'lo', name: "Laut purba", mat: ghost('blue', 0.3) });
    const today = asm('land6', root, { title: "Hari ini", sub: "daratan kering, dengan rumput di atasnya" });
    for (let i = 0; i < 9; i++) part(today, cyl(0.03, 0.4, 6), { pal: 'dark', tone: 'mid', pos: [x0 - 4 + i, top + 0.2, 0.4 * ((i % 3) - 1)], name: "Rumput" });
    ups.push(c => { const s = M.sea(c), h = 0.001 + s * 3.4; water.scale.y = h; water.position.set(x0, 1.2 + h / 2, 0); water.visible = s > 0.01; });
    labels.push(mark("cangkerang fosil", () => V(x0 + 5.8, 1.7, D / 2), 'mark'), mark("laut pada zaman dahulu", () => M.sea(now) > 0.5 ? V(x0, 5.2, 0) : null, "vec blue"),
      mark('oldest', () => V(x0 - 5.9, 0.6, D / 2), 'tick'), mark('youngest', () => V(x0 - 5.9, top - 0.4, D / 2), 'tick'));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
