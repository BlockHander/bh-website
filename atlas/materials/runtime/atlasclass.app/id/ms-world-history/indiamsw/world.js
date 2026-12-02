// The figure for Ancient India: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover, 5.1, 5.5): blue the Indus and the Ganges and the wet summer monsoon winds (dry winter
// winds in grey); red the lands of the Indus civilization on the cover, then the Maurya Empire spreading from Magadha
// (5.5), its edicts as blue pins; the Himalaya raised in grey. The Indus city (5.2): red the water running in its
// covered drains, blue the Great Bath. The ideas (5.3, 5.4, 5.6): red the soul going round the cycle of rebirth, the
// spoke of the Eightfold Path being read, and the zero holding an empty place. Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { hexMap, pawn, placed, camAt as cam, mark, mover, sc, homeless, block, tiers, dome, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, city: 42, ideas: 80 };
const MAP = { key: 'asia', w: 22, crop: [60, 98, 5, 38] };
export const camAt = (lon, lat) => cam(MAP.key, ST.map, MAP.w, MAP.crop, lon, lat);
const TAU = 2 * Math.PI;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0, lk = {};

  // ---------- cover, 5.1, 5.5: the subcontinent, its rivers, mountains and monsoon, and the Maurya Empire ----------
  {
    const X = ST.map, map = hexMap(asm('land', root, { title: "Asia Selatan", sub: "anak benua India" }), MAP.key, { ...placed(MAP.key, X, MAP.w, MAP.crop), name: "Daratan" });
    const P = (lo, la, y = 0.4) => map.P(lo, la, y);
    const hg = asm('himalaya', root, { title: "Himalaya", sub: `pegunungan tertinggi di dunia; Everest setinggi ${M.k(M.EVEREST)} m` });
    map.layer(hg, { pal: 'dark', name: "Himalaya", where: t => M.inPoly(M.HIMALAYA, t.lon, t.lat), lift: 0.5, grow: 0 }).all(1);
    const ig = asm('indusland', root, { title: "Peradaban Indus", sub: `kota-kota di sepanjang Indus, sekitar ${M.bce(M.INDUS_AGE.from)}–${M.bce(M.INDUS_AGE.to)}` });
    const indus = map.layer(ig, { pal: 'red', name: "Wilayah peradaban Indus", where: t => M.inPoly(M.INDUS_LAND, t.lon, t.lat), grow: 0 });
    const mg = asm('maurya', root, { title: "Kekaisaran Maurya", sub: `dari sekitar ${M.bce(M.MAURYA.from)}; paling luas pada masa Ashoka` });
    const maurya = map.layer(mg, { pal: 'red', name: "Kekaisaran Maurya", where: t => M.inMaurya(t.lon, t.lat) });
    const rg = asm('rivers', root, { title: "Indus dan Gangga", sub: "keduanya diisi oleh salju dan hujan dari Himalaya" });
    map.route(rg, M.INDUS, { pal: 'blue', tone: 'hi', r: 0.07, lift: 0.05, name: "Sungai Indus" });
    map.route(rg, M.GANGES, { pal: 'blue', tone: 'hi', r: 0.07, lift: 0.05, name: "Sungai Gangga" });
    const pg = asm('places', root, { title: "Tempat", sub: "kota-kota di Indus, dan di dataran Gangga" });
    for (const p of M.PLACES) map.pin(pg, p.lon, p.lat, { pal: 'ink', name: `${p.name}: ${p.what}`, s: 1.3 });
    const eg = asm('edicts', root, { title: "Prasasti Ashoka", sub: "diukir pada batu dan pilar di seluruh kekaisaran" });
    const edicts = M.EDICTS.map(([lo, la, nm]) => homeless(map.pin(eg, lo, la, { pal: 'blue', name: `Prasasti: ${nm}`, s: 1.1 })));
    // the monsoon: blue wet winds from the sea in summer, grey dry winds from the land in winter
    const wg = asm('monsoon', root, { title: "Muson", sub: "angin musim panas dari samudra membawa hujan yang dibutuhkan tanaman" });
    const SUM = [[64, 12, 8, 7], [70, 9, 8, 7], [80, 7, 4, 8], [86, 12, 2, 8]], WIN = [[90, 26, -6, -7], [84, 24, -7, -6], [78, 22, -7, -6]];
    const wet = SUM.map(() => arrow(wg, 'blue', { r: 0.09, head: 0.5, headR: 0.22, name: "Angin basah musim panas" }));
    const dry = WIN.map(() => arrow(wg, 'dark', { r: 0.07, head: 0.42, headR: 0.18, name: "Angin kering musim dingin" }));
    const OFF = { harappa: [1.6, -0.2], mohenjo: [-2.0, 0], pataliputra: [1.3, -0.4], bodhgaya: [1.3, 0.5] };
    labels.push(...M.PLACES.map(p => mark(p.name, () => P(p.lon, p.lat, 0.7).add(V(OFF[p.key][0], 0, OFF[p.key][1])))),
      mark("Indus", () => P(70.6, 29.2, 0.3).add(V(-0.9, 0, 0)), 'tick'), mark("Gangga", () => P(81.5, 25.8, 0.3).add(V(0, 0, -0.6)), 'tick'), mark("Himalaya", () => P(84, 31.5, 1.2)),
      mark("Laut Arab", () => P(64, 16, 0)), mark("Teluk Benggala", () => P(89, 15, 0)), mark("Samudra Hindia", () => P(78, 6.5, 0)));
    ups.push((s, look) => {
      lk = look; const emp = look.emp || 0, mon = look.mon || 0, w = M.wind(s.c);
      indus.all(1 - emp);
      maurya.set(t => emp * M.mauryaOn(t.lon, t.lat, s.c));
      const y = M.mauryaYear(s.c), live = 1 - M.smooth(0.92, 0.99, M.mauryaU(s.c));
      edicts.forEach(e => sc(e, emp * M.smooth(M.ASHOKA.from, M.ASHOKA.from + 6, y) * live));
      const pulse = M.frac(s.c / 4);
      SUM.forEach(([lo, la, dx, dy], i) => { const a = Math.max(w, 0) * mon; const p0 = P(lo, la, 0.6), p1 = P(lo + dx, la + dy, 0.6); setArrow(wet[i], p0, p1.sub(p0).multiplyScalar(0.55 + 0.35 * pulse), a); wet[i].visible = a > 0.02; });
      WIN.forEach(([lo, la, dx, dy], i) => { const a = Math.max(-w, 0) * mon; const p0 = P(lo, la, 0.6), p1 = P(lo + dx, la + dy, 0.6); setArrow(dry[i], p0, p1.sub(p0).multiplyScalar(0.55 + 0.35 * pulse), a); dry[i].visible = a > 0.02; });
      map.flush();
    });
  }

  // ---------- 5.2 an Indus city: a grid of streets, a raised citadel with the Great Bath, covered drains ----------
  {
    const X = ST.city, [nx, nz] = M.CITY.blocks, BW = 1.9, SW = 0.6;   // block width, street width
    part(root, box(16, 0.2, 12, 0.03), { pal: 'board', tone: 'faint', name: "Tanah", pos: [X + 1, -0.1, 0] });
    const hg = asm('houses', root, { title: "Rumah dari bata bakar", sub: "banyak yang punya kamar mandi, sumur, dan halaman" });
    const x0 = X - 4.5, z0 = -3.5;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) for (const [dx, dz] of [[0, 0], [0.95, 0], [0, 0.95], [0.95, 0.95]])
      block(hg, { w: 0.85, d: 0.85, h: 0.3 + 0.18 * ((i + j + dx * 2) % 2), pal: 'paper', name: "Rumah bata", pos: [x0 + i * (BW + SW) + dx, 0, z0 + j * (BW + SW) + dz] });
    // the drains: covered brick channels down the middle of each street, water running to the outfall
    const dg = asm('drains', root, { title: "Saluran tertutup", sub: "parit bata di bawah jalan membawa air limbah keluar dari kota" });
    const sx = i => x0 - SW / 2 - 0.05 + i * (BW + SW), sz = j => z0 - SW / 2 - 0.05 + j * (BW + SW);
    const xEnd = x0 + nx * (BW + SW) - SW / 2, zEnd = z0 + nz * (BW + SW) - SW / 2;
    for (let j = 1; j < nz; j++) part(dg, box(xEnd - x0 + SW, 0.08, 0.22, 0.02), { pal: 'dark', tone: 'mid', name: "Saluran tertutup", pos: [(x0 - SW + xEnd) / 2, 0.04, sz(j)] });
    part(dg, box(0.22, 0.08, zEnd - z0 + SW, 0.02), { pal: 'dark', tone: 'mid', name: "Saluran utama", pos: [xEnd + 0.15, 0.04, (z0 - SW + zEnd) / 2] });
    const drops = Array.from({ length: 24 }, () => mover(dg, new THREE.SphereGeometry(0.1, 10, 8), { pal: 'red', tone: 'hi', name: "Air limbah" }));
    // each drop runs along a street's drain to the main drain, then down it to the outfall
    const runs = Array.from({ length: nz - 1 }, (_, j) => [V(x0 - SW / 2, 0.14, sz(j + 1)), V(xEnd + 0.15, 0.14, sz(j + 1)), V(xEnd + 0.15, 0.14, zEnd + 0.8)]);
    const along = (p, u) => { const a = p[0].distanceTo(p[1]), b = p[1].distanceTo(p[2]), d = u * (a + b); return d < a ? p[0].clone().lerp(p[1], d / a) : p[1].clone().lerp(p[2], (d - a) / b); };
    // the citadel: a raised platform of brick, with the Great Bath on it
    const C = [X + 8.2, 0, -1.2], cg = asm('citadel', root, { title: "Benteng", sub: "panggung bata yang tinggi dengan bangunan umum besar" });
    part(cg, box(4.0, 1.0, 5.0, 0.04), { pal: 'base', tone: 'mid', name: "Gundukan benteng", pos: [C[0], 0.5, C[2]] });
    const bg = asm('bath', root, { title: "Pemandian Besar", sub: "kolam bata yang kedap air, mungkin untuk bersuci" });
    part(bg, box(2.0, 0.3, 1.4, 0.03), { pal: 'paper', tone: 'mid', name: "Pemandian Besar", pos: [C[0], 1.15, C[2] - 0.6] });
    part(bg, box(1.6, 0.06, 1.0, 0.02), { pal: 'blue', tone: 'mid', name: "Air Pemandian Besar", pos: [C[0], 1.28, C[2] - 0.6] });
    const pg = asm('people', root, { title: "Penduduk kota", sub: `mungkin ${M.k(M.MOHENJO_POP)} orang tinggal di Mohenjo-daro` });
    const walkers = [0, 1, 2, 3].map(() => homeless(pawn(pg, { pal: 'paper', name: "Penduduk kota", s: 1.5 })));
    labels.push(mark('houses', () => V(x0 + 1, 1.0, z0 - 1.0)), mark("saluran tertutup", () => V(x0 - 1.4, 0.4, sz(2)), 'tick'), mark('citadel', () => V(C[0], 1.9, C[2] + 2.6)), mark("Pemandian Besar", () => V(C[0], 1.8, C[2] - 1.6), 'tick'),
      mark("jalan berpetak", () => V(X + 1, 0.4, zEnd + 1.4), 'tick'));
    ups.push(s => {
      drops.forEach((d, i) => { const u = M.frac(s.c / M.CITY.run * 2 + i / drops.length); d.position.copy(along(runs[i % runs.length], u)); sc(d, Math.sin(Math.PI * u) ** 0.3); });
      walkers.forEach((p, i) => { const u = M.frac(s.c / M.CITY.run + i / 4), z = sz(1 + (i % (nz - 1))), x = x0 - SW / 2 + (xEnd - x0) * (i % 2 ? 1 - u : u); p.position.set(x, 0, z + 0.25); });
    });
  }

  // ---------- 5.3 the cycle of rebirth; 5.4 the wheel of the teaching; 5.6 place value with a zero ----------
  {
    const X = ST.ideas;
    // samsara: a ring with four stations; the red soul goes round it
    const R = 2.2, rgp = asm('samsara', root, { title: "Samsara", sub: "siklus kelahiran, kematian, dan kelahiran kembali; karma membentuk setiap kehidupan baru" });
    part(rgp, new THREE.TorusGeometry(R, 0.08, 10, 80).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Siklus kelahiran kembali", pos: [X - 6, 0.2, 0] });
    M.SAMSARA.forEach(([u]) => part(rgp, cyl(0.25, 0.3, 20), { pal: 'base', tone: 'mid', name: "Stasiun", pos: [X - 6 + R * Math.sin(TAU * u), 0.15, R * Math.cos(TAU * u)] }));
    const soulG = asm('soul', root, { title: "Jiwa (atman)", sub: "dilahirkan kembali berkali-kali sampai dibebaskan (moksha)" });
    const soul = homeless(pawn(soulG, { pal: 'red', name: "Jiwa", s: 2.4 }));
    // the dharma wheel: eight spokes for the Eightfold Path
    const W = [X + 1.5, 2.4, 0], wg = asm('wheel', root, { title: "Roda ajaran", sub: "delapan jeruji untuk Jalan Mulia Berunsur Delapan" });
    const wheel = new THREE.Group(); wheel.position.set(...W); wg.add(wheel);
    part(wheel, new THREE.TorusGeometry(2.0, 0.12, 12, 64), { pal: 'paper', tone: 'mid', name: "Pelek" });
    part(wheel, cyl(0.35, 0.3, 24).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', name: "Naf" });
    M.PATH8.forEach((nm, i) => { const a = TAU * i / 8, m = part(wheel, cyl(0.06, 1.65, 8), { pal: 'paper', tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1) }); m.position.set(Math.sin(a) * 1.18, Math.cos(a) * 1.18, 0); m.rotation.z = -a; });
    homeless(wheel);
    const sg = asm('spoke', root, { title: "Satu langkah dari jalan itu", sub: "kedelapannya dijalani bersama-sama, bukan satu per satu" });
    const lit = mover(sg, cyl(0.1, 1.65, 8), { pal: 'red', tone: 'hi', name: "Langkah dari jalan itu" });
    part(wg, cyl(0.1, 0.4, 10), { pal: 'paper', tone: 'mid', name: "Penyangga", pos: [W[0], 0.2, 0] });
    // a stupa, a Buddhist shrine (Ashoka built many)
    const tg = asm('stupa', root, { title: "Sebuah stupa", sub: "tempat suci berkubah yang menyimpan relik; Ashoka membangun banyak stupa, seperti di Sanchi" });
    const st = tiers(tg, { n: 1, w0: 2.6, h: 0.3, pal: 'base', name: "Teras stupa" }); st.group.position.set(X + 6.2, 0, 0);
    dome(tg, { r: 1.0, h: 0.2, pal: 'paper', name: "Kubah stupa", pos: [X + 6.2, 0.3, 0] });
    // place value: four columns of counters; an empty column is held by a zero
    const N0 = X + 11, ng = asm('placevalue', root, { title: "Nilai tempat", sub: "nilai sebuah angka bergantung pada tempatnya: ribuan, ratusan, puluhan, satuan" });
    part(ng, box(5.4, 0.12, 1.6, 0.03), { pal: 'board', tone: 'lo', name: "Papan hitung", pos: [N0 + 1.5, 0.06, 0] });
    const counters = [0, 1, 2, 3].map(col => Array.from({ length: 9 }, (_, j) => mover(ng, cyl(0.38, 0.14, 24), { pal: 'paper', tone: 'mid', name: `Penghitung (${['thousands', 'hundreds', 'tens', 'ones'][col]})`, pos: [N0 + col * 1.3 - 0.45, 0.19 + j * 0.16, 0] })));
    const zg = asm('zero', root, { title: "Nol", sub: "tanda untuk “tidak ada apa-apa di tempat ini”, sehingga 205 tidak bisa dibaca sebagai 25" });
    const zeros = [0, 1, 2, 3].map(col => mover(zg, new THREE.TorusGeometry(0.34, 0.07, 10, 40).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "Nol", pos: [N0 + col * 1.3 - 0.45, 0.2, 0] }));
    labels.push(mark('samsara', () => V(X - 6, 0.6, R + 1.1)), ...M.SAMSARA.map(([u, t]) => mark(t.split(':')[0].split(',')[0], () => V(X - 6 + (R + 0.9) * Math.sin(TAU * u), 0.5, (R + 0.9) * Math.cos(TAU * u)), 'tick')),
      mark("Jalan Mulia Berunsur Delapan", () => V(W[0], 4.9, 0)), mark('stupa', () => V(X + 6.2, 2.0, 0.6), 'tick'),
      ...['1000s', '100s', '10s', '1s'].map((t, col) => mark(t, () => V(N0 + col * 1.3 - 0.45, 0.2, 1.2), 'tick')),
      { ...mark('', () => V(N0 + 1.5, 2.6, 0), 'board'), text: () => `${M.numNow(now)}` },
      { ...mark('', () => lit.position.clone().add(V(0, 0, 0.4)), 'tick'), text: () => M.PATH8[M.spoke(now)] });
    ups.push(s => {
      const u = M.ringU(s.c); soul.position.set(X - 6 + R * Math.sin(TAU * u), 0.2, R * Math.cos(TAU * u));
      const turn = -TAU * M.frac(s.c / M.WHEEL.run); wheel.rotation.z = turn;
      const a = TAU * M.spoke(s.c) / 8 - turn;
      lit.position.set(W[0] + Math.sin(a) * 1.18, W[1] + Math.cos(a) * 1.18, 0.05); lit.rotation.set(0, 0, -a);
      const d = M.digits(M.numNow(s.c)), lead = String(M.numNow(s.c)).length;
      counters.forEach((col, c) => col.forEach((m, j) => { m.visible = j < d[c]; }));
      zeros.forEach((z, c) => { z.visible = d[c] === 0 && c >= 4 - lead; });
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
