// The figure: one scene per idea, spread along +x. The Aegean, with Daedalus's and Icarus's flight north from Crete
// between the islands Ovid names; a line of Ovid as word tiles whose agreeing pair arches over it; a wing built feather
// by feather, smallest first, tied with thread at the middle and wax at the base; three lines of Ovid scanned; father
// and son on the middle way between the sea and the sun; the four project passages and the two checkpoints; and the
// project essay's points as blocks.
// Colour code: red is what the page is about (the flight, the verb, the feathers, a long syllable, Icarus, the
// passages' essay, Part B); blue the second thing (the agreeing pair, the thread and wax, the beat, Daedalus,
// Part A). Every moving thing runs on loops that close on the scene's run.
import * as THREE from 'three';
import { part, box, cyl, V, shadeMat } from '../engine/parts.js';
import { leaf, pawn, mark, live, slab, block, place } from '../text.js';
import { meterRow, tileRow, arch } from '../latin.js';
import { hexMap } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { map: 0, sight: 50, wings: 85, meter: 120, middle: 160, project: 195, essay: 235 };
export const MAP = { key: 'europe', at: [ST.map, 0, 0], width: 120, crop: [22.5, 28.5, 34.6, 39.2] };
export function geoAt(lon, lat, y = 0.3) {
  const m = MAPS[MAP.key], cosR = Math.cos(m.ref * Math.PI / 180), k = MAP.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [MAP.at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, y, MAP.at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
export const ROW_Y = [4.2, 2.1, 0];
const { smooth } = M, TAU = 2 * Math.PI;

// a pair of wings on a flyer (a pawn): two thin slabs that beat
function flyer(parent, pal, name, s = 1.4) {
  const g = new THREE.Group(); parent.add(g);
  const p = pawn(g, { pal, name, s });
  const w = [-1, 1].map(sd => { const m = part(g, box(0.9 * s, 0.05, 0.5 * s, 0.02), { pal: 'paper', name: `Sayap ${name}` }); m.userData.home = null; m.sd = sd; return m; });
  g.traverse(o => { if (o.userData) o.userData.home = null; });
  g.flap = a => w.forEach(m => { m.position.set(0, 0.45 * s, m.sd * 0.5 * s); m.rotation.x = m.sd * a; });
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the flight over the Aegean (Met. 8.220-230) ----------
  {
    const map = hexMap(root, MAP.key, { at: MAP.at, width: MAP.width, crop: MAP.crop, graticule: 1, name: "Daratan" });
    const fl = asm('flight', root, { title: "Penerbangan", sub: "ke utara dari Crete di antara pulau-pulau, Samos di sebelah kiri, Lebinthos dan Calymne di sebelah kanan (8.220-222)" });
    const route = map.growRoute(fl, M.FLIGHT, { pal: 'red', r: 0.12, lift: 0.6, name: "Penerbangan dari Crete" });
    const is = asm('isles', root, { title: "Pulau-pulau", sub: "tempat-tempat yang dinamakan Ovid sepanjang perjalanan" });
    M.ISLES.forEach(p => map.pin(p.fall ? fl : is, ...p.at, { pal: p.fall ? 'red' : p.start ? 'blue' : 'ink', name: p.name, s: 2.4 }));
    labels.push(...M.ISLES.map(p => mark(p.name, () => V(...geoAt(p.at[0], p.at[1], 1.6)), p.fall ? "vec red" : 'tick')));
    ups.push(s => { const p = M.flightU(M.U(s, 'map')); route.set(Math.max(p.go, 0.005)); route.visible = p.out > 0.3 && p.go > 0.01; });
  }

  // ---------- 6.1: reading a line at sight (8.188) ----------
  {
    const X = ST.sight;
    const ln = asm('line188', root, { title: "Metamorphoses 8.188", sub: "“dixit et ignotas animum dimittit in artes”" });
    const pal = i => M.SIGHT[i].pair ? 'blue' : /^verb/.test(M.SIGHT[i].g) ? 'red' : 'paper';
    const R = tileRow(ln, M.SIGHT.map(o => o.w), { at: [X - 6.6, 0, 0], cw: 0.3, min: 0.9, h: 0.3, d: 1.2, gap: 0.3, pal, name: (w, i) => `${w}: ${M.SIGHT[i].g}` });
    const pr = asm('pair188', root, { title: "ignotas … artes", sub: "akusatif jamak feminin: seni yang tidak diketahui, membingkai separuh kedua baris" });
    const ia = M.SIGHT.map((o, i) => o.pair ? i : -1).filter(i => i >= 0);
    const a = arch(pr, R.at(ia[0], 0.05), R.at(ia[1], 0.05), { h: 1.8, pal: 'blue', name: "ignotas sepadan dengan artes" });
    let p = M.sightU(0);
    labels.push(...M.SIGHT.map((o, i) => mark(o.w, () => R.at(i, 0.45), o.pair ? "vec blue" : /^verb/.test(o.g) ? "vec red" : 'mark')),
      live(() => p.pair > 0.5 ? V(X, 3.6, 0) : null, () => M.SIGHT_EN, 'board'));
    ups.push(s => { p = M.sightU(M.U(s, 'sight')); a.visible = p.pair * p.out > 0.3; });
  }

  // ---------- 6.1: the wings (8.189-195) ----------
  {
    const X = ST.wings, n = M.FEATHERS;
    const fe = asm('feathers', root, { title: "“ponit in ordine pennas”", sub: "dia menyusun bulu mengikut turutan, bermula daripada yang paling kecil, yang lebih panjang selepas yang lebih pendek (8.189-190)" });
    const feathers = Array.from({ length: n }, (_, i) => block(fe, 'red', `Bulu ${i + 1}, ${i ? "lebih panjang daripada yang sebelumnya" : "yang paling kecil"}`));
    const th = asm('thread', root, { title: "“lino medias”", sub: "dia mengikat bahagian tengah dengan benang (8.193)" });
    const thread = block(th, 'blue', "Benang");
    const wx = asm('wax', root, { title: "“ceris alligat imas”", sub: "dan bahagian bawah dengan lilin (8.193)" });
    const wax = block(wx, 'blue', "Lilin", { opacity: 0.8 });
    const pp = asm('panpipe', root, { title: "Simile", sub: "“sic rustica quondam fistula disparibus paulatim surgit avenis”: seperti seruling gembala naik sedikit demi sedikit daripada buluh yang tidak sama panjang (8.191-192)" });
    for (let i = 0; i < 7; i++) part(pp, cyl(0.12, 0.6 + 0.25 * i, 12), { pal: 'paper', name: "Sebatang buluh seruling", pos: [X + 6 + 0.3 * i, (0.6 + 0.25 * i) / 2, -2.5] });
    const gx = i => X - 4 + 0.62 * i;
    ups.push(s => {
      const p = M.wingsU(M.U(s, 'wings'));
      feathers.forEach((f, i) => { const g = smooth(i / n, (i + 1) / n, p.lay) * p.out, L = M.featherLen(i) * g, bend = 0.25 * p.bend * i / n; place(f, gx(i) - 0.22, gx(i) + 0.22, 0.2 + bend, 0.2 + bend + L, -0.06, 0.06); f.visible = g > 0.02; });
      const mid = 0.2 + M.featherLen(n - 1) / 2;
      place(thread, gx(0) - 0.3, gx(0) - 0.3 + (gx(n - 1) - gx(0) + 0.6) * p.thread * p.out, mid - 0.05, mid + 0.05, -0.12, 0.12); thread.visible = p.thread * p.out > 0.02;
      place(wax, gx(0) - 0.35, gx(0) - 0.35 + (gx(n - 1) - gx(0) + 0.7) * p.wax * p.out, 0.05, 0.45, -0.2, 0.2); wax.visible = p.wax * p.out > 0.02;
    });
  }

  // ---------- 6.1: scanning Ovid (8.187-189) ----------
  {
    const X = ST.meter;
    const hx = asm('ovidMeter', root, { title: "Heksameter Ovid", sub: "heksameter daktilik yang sama seperti Vergil" });
    const rows = M.ROWS.map((k, j) => ({ k, R: meterRow(hx, M.SCAN[k], { at: [X - 7.2, ROW_Y[j], 0], unit: 0.6, h: 0.6, d: 0.8, gap: 0.3, name: `Metamorphoses ${k}` }) }));
    const bt = asm('beatOvid', root, { title: "Rentak", sub: "satu panjang mengambil dua kali satu pendek" });
    const dot = part(bt, new THREE.SphereGeometry(0.2, 16, 12), { pal: 'blue', tone: 'hi', name: "Rentak pembaca" }); dot.userData.home = null;
    for (const { k, R } of rows) labels.push(...M.SCAN[k].syl.map((sy, i) => mark(sy.t, () => R.top(i, 0.35), 'tick')), mark(k, () => R.at(-1.4, 0.3, 0), 'board'));
    ups.push(s => {
      const u = M.U(s, 'meter'), b = smooth(0.1, 0.9, u) * 3, j = Math.min(Math.floor(b), 2), r = rows[j], syl = M.SCAN[r.k].syl;
      const i = Math.min(Math.floor((b - j) * syl.length), syl.length - 1);
      dot.position.copy(r.R.top(i, 0.45)); dot.visible = u > 0.1 && u < 0.9;
    });
  }

  // ---------- 6.2: the middle way (8.203-206) ----------
  {
    const X = ST.middle;
    const sea = asm('sea', root, { title: "“unda gravet pennas”", sub: "terlalu rendah, dan air akan memberatkan bulu (8.205)" });
    slab(sea, 16, 0.3, 4, [X, -0.15, 0], { pal: 'blue', tone: 'lo', name: "Laut" });
    const sun = asm('sun', root, { title: "“ignis adurat”", sub: "terlalu tinggi, dan api akan membakarnya (8.205)" });
    part(sun, new THREE.SphereGeometry(1.2, 24, 16), { pal: 'red', name: "Matahari", pos: [X + 5, 9, -2] });
    const mw = asm('middle', root, { title: "“medio … limite curras”", sub: "kekal di jalan tengah (8.203); “inter utrumque vola”: terbanglah di antara keduanya (8.206)" });
    slab(mw, 16, 0.05, 1.6, [X, 4.5, 0], { pal: 'paper', tone: 'lo', name: "Jalan tengah", opacity: 0.35 });
    const dd = asm('daedalus', root, { title: "Daedalus", sub: "“me duce carpe viam”: ambillah jalan dengan aku sebagai pemandu (8.208)" });
    const D = flyer(dd, 'blue', "Daedalus");
    const ic = asm('icarus', root, { title: "Icarus", sub: "“altius egit iter”: dia memandu laluannya lebih tinggi (8.225)" });
    const I = flyer(ic, 'red', "Icarus", 1.1);
    ups.push(s => {
      const c = M.clk(s, 'middle'), u = M.U(s, 'middle'), p = M.middleU(u), a = 0.5 * Math.sin(TAU * c / M.FLAP);
      const x = X - 6 + 12 * u;
      D.position.set(x, 4.6 + 0.15 * Math.sin(TAU * c / M.FLAP), 0); D.flap(a);
      I.position.set(x - 1.6, 4.6 + 3.6 * p.rise - 8.4 * p.fall, 0.6); I.flap(a * (1 - p.fall)); I.visible = I.position.y > -0.2;
    });
  }

  // ---------- the course project: four passages, two checkpoints ----------
  {
    const X = ST.project;
    const ps = asm('passages', root, { title: "Empat petikan projek", sub: "dikeluarkan setiap musim panas: dua prosa, dua puisi, 100-150 perkataan setiap satu" });
    const leaves = [0, 1, 2, 3].map(i => leaf(ps, i < 2 ? [60, 62, 58, 61, 60, 59, 63, 40] : [44, 50, 46, 52, 45, 49, 47, 51], { pos: [X - 7.5 + 5 * i, 0, 0], width: 3.4, gap: 0.42, name: i < 2 ? `Petikan prosa ${i + 1}` : `Petikan puisi ${i - 1}`, lineName: () => "Satu baris daripada petikan" }));
    const cp = asm('checkpoints', root, { title: "Pusat semakan", sub: "Pusat semakan 1: ringkasan bertulis (2 mata); Pusat semakan 2: tafsiran dengan bukti (3 mata); 2% daripada markah" });
    const c1 = block(cp, 'blue', "Pusat semakan 1: ringkasan"), c2 = block(cp, 'red', "Pusat semakan 2: tafsiran");
    labels.push(...['prose', 'prose', 'poetry', 'poetry'].map((t, i) => mark(t, () => V(X - 7.5 + 5 * i, leaves[i].height + 0.5, 0), 'board')));
    ups.push(s => {
      const p = M.projectU(M.U(s, 'project'));
      const g1 = smooth(0, 0.5, p.cp) * p.out, g2 = smooth(0.5, 1, p.cp) * p.out;
      place(c1, X - 9, X - 9 + 3.4 * g1, 0, 0.6, 1.2, 2); c1.visible = g1 > 0.02;
      place(c2, X - 4, X - 4 + 3.4 * g2, 0, 0.6 + 0.3, 1.2, 2); c2.visible = g2 > 0.02;
    });
  }

  // ---------- FRQs 4 and 5: the points of the project essay ----------
  {
    const X = ST.essay;
    const pa = asm('partA', root, { title: "Bahagian A: ringkasan", sub: "4 mata: satu ayat ringkasan, kemudian permulaan, pertengahan dan pengakhiran" });
    const pb = asm('partB', root, { title: "Bahagian B: esei pendek", sub: "7 mata: satu tafsiran, dua contoh Latin yang dijelaskan, dan konteks atau gaya" });
    const A = M.PART_A.map(([t]) => block(pa, 'blue', t)), B = M.PART_B.map(([t]) => block(pb, 'red', t));
    labels.push(...M.PART_A.map(([t, n], i) => mark(`${t} · ${n}`, () => V(X - 6 + 2.4 * i, 1.6, 2.2), 'tick')), ...M.PART_B.map(([t, n], i) => mark(`${t} · ${n}`, () => V(X + 1.5 + 2.4 * i, 1.6 + 0.8 * n, 2.2), 'tick')));
    ups.push(s => {
      const p = M.essayU(M.U(s, 'essay'));
      A.forEach((m, i) => { const g = smooth(i / 4, (i + 1) / 4, p.a) * p.out; place(m, X - 6.9 + 2.4 * i, X - 5.1 + 2.4 * i, 0, 0.8 * M.PART_A[i][1] * g, -0.8, 0.8); m.visible = g > 0.02; });
      B.forEach((m, i) => { const g = smooth(i / 4, (i + 1) / 4, p.b) * p.out; place(m, X + 0.6 + 2.4 * i, X + 2.4 + 2.4 * i, 0, 0.8 * M.PART_B[i][1] * g, -0.8, 0.8); m.visible = g > 0.02; });
    });
  }

  return { labels, update(s) { for (const f of ups) f(s); } };
}
