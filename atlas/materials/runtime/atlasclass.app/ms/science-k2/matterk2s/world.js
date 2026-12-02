// The figure: one scene per idea along +x, the camera flying between them page by page. Five blocks of everyday
// materials, sorted by one test after another; water poured from a tall glass into a wide bowl; three balls dropped and
// bouncing; eight blocks built into a tower, then a bridge; ice melting and freezing back beside an egg that cooks for
// good. Colour code: red is the thing the page is about (rubber, the tested group, the heat); blue is water (and the cloth block).
// Every number comes from model.js.
import * as THREE from 'three';
import { ball, block, ground, mark, live, mover, pop, fadeMat, ghost, thermometer, V } from '../k2s.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, sort: 40, liquid: 80, bounce: 120, build: 160, heat: 200 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mat = m => (m.name === 'Glass' ? ghost('paper', 0.35) : shadeMat(m.pal));

  // ---------- opener: five materials in a row, one named at a time ----------
  {
    const ox = ST.open, step = 1.7;
    ground(root, ox - 5, ox + 5, { d: 2.6 });
    const g = asm('mats0', root, { title: "Lima bahan", sub: M.MATS.map(m => m.name.toLowerCase()).join(', ') });
    const bs = M.MATS.map((m, i) => { const b = block(g, [1.1, 1.1, 1.1], { pal: m.pal, name: m.name, pos: [ox + (i - 2) * step, 0.55, 0], moving: true }); b.material = mat(m); return b; });
    M.MATS.forEach((m, i) => labels.push(mark(m.name.toLowerCase(), V(ox + (i - 2) * step, -0.6, 0.6))));
    labels.push(live(() => V(ox, 2.8, 0), () => { const m = M.MATS[M.shown0(now)]; return `${m.name}: ${m.hard ? 'hard' : 'soft'}, ${m.bends ? 'bends' : "tidak boleh dibengkokkan"}${m.clear ? ", lutsinar" : ''}`; }, 'num'));
    ups.push(t => { const k = M.shown0(t); bs.forEach((b, i) => { b.position.y = 0.55 + (i === k ? 0.35 * Math.sin(Math.PI * M.frac(M.U(t) * M.MATS.length)) : 0); }); });
  }

  // ---------- 7.1 sorting: each test splits the five into "yes" and "no" ----------
  {
    const ox = ST.sort, step = 1.4;
    ground(root, ox - 6, ox + 6, { d: 2.6 });
    const tg = asm('trays1', root, { title: "Dua dulang", sub: "ya di sebelah kiri, tidak di sebelah kanan" });
    for (const sd of [-1, 1]) part(tg, box(4.6, 0.12, 2.0, 0.04), { pal: sd < 0 ? 'red' : 'base', tone: sd < 0 ? 'hi' : 'lo', name: sd < 0 ? "Dulang ya" : "Dulang tidak", pos: [ox + sd * 3.2, 0.06, 0] });
    const g = asm('blocks1', root, { title: "Lima bongkah", sub: "diasingkan dengan satu ujian pada satu masa" });
    const bs = M.MATS.map(m => { const b = block(g, [0.9, 0.9, 0.9], { pal: m.pal, name: m.name, moving: true }); b.material = mat(m); return b; });
    labels.push(mark('yes', V(ox - 3.2, -0.7, 1.1), "num red"), mark('no', V(ox + 3.2, -0.7, 1.1), 'num'));
    labels.push(live(() => V(ox, 3.0, 0), () => M.TESTS[M.test1(now)].q, 'num'));
    const A = V(), B = V();
    ups.push(t => {
      const k = M.sort1(t); let ny = 0, nn = 0;
      M.MATS.forEach((m, i) => {
        const yes = M.yes1(t, i), slot = yes ? ny++ : nn++;
        A.set(ox + (i - 2) * step, 2.0, 0); B.set(ox + (yes ? -3.2 : 3.2) + (slot - 1) * 1.1, 0.57, 0);
        bs[i].position.lerpVectors(A, B, k); bs[i].position.y += Math.sin(Math.PI * k) * 0.6;
      });
    });
  }

  // ---------- 7.2 the same water in a tall glass, then a wide bowl ----------
  {
    const ox = ST.liquid, xa = ox - 2.2, xb = ox + 2.2;
    ground(root, ox - 5, ox + 5, { d: 2.6 });
    const cg = asm('cups2', root, { title: "Gelas tinggi dan mangkuk lebar", sub: "pepejal: ia mengekalkan bentuknya sendiri" });
    const glass = (x, r, h, nm) => part(cg, new THREE.CylinderGeometry(r, r, h, 40, 1, true), { pal: 'paper', tone: 'mid', name: nm, pos: [x, h / 2, 0], mat: (() => { const q = ghost('paper', 0.3).clone(); q.side = THREE.DoubleSide; return q; })() });
    glass(xa, M.R_TALL + 0.04, 3.0, "Gelas tinggi"); glass(xb, M.R_WIDE + 0.04, 1.0, "Mangkuk lebar");
    const wg = asm('water2', root, { title: "Air", sub: `cecair: ${M.WATER_ML} mL mengambil bentuk bekas yang mengisinya` });
    const wa = mover(wg, cyl(M.R_TALL, 1, 40), { pal: 'blue', tone: 'mid', name: "Air dalam gelas" });
    const wb = mover(wg, cyl(M.R_WIDE, 1, 40), { pal: 'blue', tone: 'mid', name: "Air dalam mangkuk" });
    const ice = block(cg, [0.7, 0.7, 0.7], { pal: 'paper', name: "Sebuah bongkah kayu: pepejal", pos: [ox, 0.35, 1.0] }); ice.material = shadeMat('base');
    labels.push(mark("bongkah pepejal: bentuk sama di mana-mana", V(ox, -0.7, 1.2)));
    labels.push(live(() => V(ox, 3.8, 0), () => `${M.WATER_ML} mL ${M.pour2(now) > 0.5 ? "dalam mangkuk lebar: rendah dan lebar" : "dalam gelas tinggi: tinggi dan nipis"}`, 'num'));
    ups.push(t => {
      const k = M.pour2(t), ha = M.H_TALL * (1 - k), hb = M.H_WIDE * k;
      wa.visible = ha > 0.01; wa.scale.set(1, Math.max(ha, 0.01), 1); wa.position.set(xa, ha / 2 + 0.01, 0);
      wb.visible = hb > 0.01; wb.scale.set(1, Math.max(hb, 0.01), 1); wb.position.set(xb, hb / 2 + 0.01, 0);
    });
  }

  // ---------- 7.3 which material makes the best bouncy ball? drop each from the same height ----------
  {
    const ox = ST.bounce, step = 2.4, H = 3.2, r = 0.35;
    ground(root, ox - 4.5, ox + 4.5, { d: 2.6 });
    const sg = asm('stick3', root, { title: "Pembaris pengukur", sub: `jatuhkan dari ${M.DROP_CM} cm, lihat setinggi mana ia melantun kembali` });
    part(sg, box(0.2, H, 0.08, 0.02), { pal: 'board', tone: 'lo', name: "Pembaris pengukur", pos: [ox - 3.9, H / 2, -0.6] });
    for (let k = 0; k <= 4; k++) labels.push(mark(String(k * 25), V(ox - 4.4, k / 4 * H, -0.6), 'tick k2'));
    labels.push(mark('cm', V(ox - 4.4, H + 0.45, -0.6), 'tick k2'));
    const bs = M.BALLS3.map((b, i) => {
      const g = asm(`ball3${i}`, root, { title: `bola ${b.name}`, sub: `melantun kembali ${b.cm} cm` });
      const m = ball(g, r, { pal: b.pal, tone: i === 0 ? 'hi' : 'mid', name: `bola ${b.name}` });
      labels.push(mark(b.name.toLowerCase(), V(ox + (i - 1) * step, -0.6, 0.6)));
      return m;
    });
    ups.push(t => {
      const u = M.fall3(t);
      M.BALLS3.forEach((b, i) => {
        const top = b.cm / M.DROP_CM * H, y = u < 0.5 ? H - (H * (u / 0.5) ** 2) : u < 0.75 ? top - top * ((u - 0.75) / 0.25) ** 2 : top + (H - top) * M.smooth(0.8, 1, u);   // dropped, bounced, then lifted back to the top
        bs[i].position.set(ox + (i - 1) * step, r + Math.max(0, y) * (1 - r / H), 0);
        bs[i].scale.set(r, r * (b.cm === 0 && u > 0.5 ? 0.6 : 1), r);
      });
    });
  }

  // ---------- 7.4 eight small blocks: a tower, then a bridge ----------
  {
    const ox = ST.build, s = 0.8;
    ground(root, ox - 4, ox + 4, { d: 2.6 });
    const g = asm('blocks4', root, { title: `${M.BLOCKS4} blok`, sub: "kepingan yang sama boleh menjadi menara atau jambatan" });
    const bs = Array.from({ length: M.BLOCKS4 }, (_, i) => block(g, [s * 0.96, s * 0.96, s * 0.96], { pal: i % 2 ? 'red' : 'paper', name: `Blok ${i + 1}`, moving: true }));
    labels.push(live(() => V(ox, 4.0 * s + 2.4, 0), () => M.build4(now) > 0.5 ? `sebuah jambatan: ${M.BLOCKS4} bongkah` : `sebuah menara: ${M.BLOCKS4} bongkah`, 'num'));
    const A = V(), B = V();
    ups.push(t => {
      const k = M.build4(t);
      bs.forEach((b, i) => { const [x0, y0] = M.TOWER4[i], [x1, y1] = M.BRIDGE4[i], kk = M.smooth(i * 0.06, 0.55 + i * 0.06, k); A.set(ox + x0 * s, (y0 + 0.5) * s, 0); B.set(ox + x1 * s, (y1 + 0.5) * s, 0); b.position.lerpVectors(A, B, kk); b.position.z += Math.sin(Math.PI * kk) * 1.2; });
    });
  }

  // ---------- 7.5 heating and cooling: ice melts and freezes back; an egg cooks for good ----------
  {
    const ox = ST.heat, xi = ox - 2.6, xe = ox + 2.4;
    ground(root, ox - 5.5, ox + 5.5, { d: 2.6 });
    const th = thermometer(root, V(ox, 0, -0.4), { h: 3.2 });
    const ig = asm('ice5', root, { title: "Ais", sub: `cair melebihi ${M.MELT_C} °C; membeku semula apabila disejukkan` });
    part(ig, cyl(1.1, 0.14, 40), { pal: 'board', tone: 'lo', name: "Piring", pos: [xi, 0.07, 0] });
    const cube = mover(ig, box(1, 1, 1, 0.12), { pal: 'paper', tone: 'mid', name: "Seketul ais", mat: ghost('paper', 0.75) });
    const puddle = mover(ig, cyl(1, 0.06, 40), { pal: 'blue', tone: 'mid', name: "Air" });
    const eg = asm('egg5', root, { title: "Sebiji telur", sub: "haba memasaknya; penyejukan tidak menjadikannya mentah semula" });
    part(eg, cyl(1.2, 0.12, 40), { pal: 'dark', tone: 'mid', name: "Piring", pos: [xe, 0.06, 0] });
    const white = mover(eg, cyl(0.85, 0.08, 40), { pal: 'paper', tone: 'mid', name: "Putih telur", mat: fadeMat('paper', 0.3) });
    const yolk = mover(eg, new THREE.SphereGeometry(0.32, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), { pal: 'red', tone: 'hi', name: "Kuning telur" });
    labels.push(live(() => V(ox, 4.4, 0), () => `${Math.round(M.temp5(now))} °C`, "num red"));
    labels.push(live(() => V(xi, 2.2, 0), () => M.melted5(now) > 0.9 ? 'water' : M.melted5(now) > 0.1 ? 'melting' : 'ice', 'num'));
    labels.push(live(() => V(xe, 2.2, 0), () => M.cooked5(now) > 0.9 ? "masak: kekal masak" : M.cooked5(now) > 0.1 ? 'cooking' : 'raw', 'num'));
    ups.push(t => {
      th.set(M.heat5(t) * 0.9 + 0.05);
      const m = M.melted5(t), sz = 0.9 * Math.cbrt(Math.max(1 - m, 0.001));
      cube.visible = m < 0.98; cube.scale.setScalar(sz); cube.position.set(xi, 0.14 + sz / 2 + 0.06 * m, 0);
      puddle.scale.set(0.2 + 0.8 * m, 1, 0.2 + 0.8 * m); puddle.position.set(xi, 0.16, 0); puddle.visible = m > 0.02;
      const k = M.cooked5(t), e = M.smooth(0, 0.03, M.U(t)) * (1 - M.smooth(0.97, 1, M.U(t)));
      white.material.uniforms.uOpacity.value = 0.3 + 0.7 * k; white.position.set(xe, 0.16, 0); pop(white, e); yolk.position.set(xe + 0.1, 0.2, 0); pop(yolk, e);
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
