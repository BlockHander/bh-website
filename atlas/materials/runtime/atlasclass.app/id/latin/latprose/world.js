// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Caesar's Gaul on a
// relief map; seven of his sentences as rows of word tiles, each as wide as its word, the words that agree arched
// together and each clause underlined by a bar; his bridge over the Rhine built post by post to the measurements of 4.17;
// and the Druids, above the common people and gathered in the land of the Carnutes.
// Colour code: red is what the page is about (the part of Gaul in turn, the Helvetii, the subject and what agrees with
// it, the construction the page teaches, the braces that hold the bridge, the Druids); blue the second thing (the rivers,
// a second pair or clause, the river's current, the knights). The Province is dark. Every moving thing runs on loops
// whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, arrow, setArrow, liveTube, shadeMat, V } from '../engine/parts.js';
import { pawn, pawns, mark, live, slab } from '../text.js';
import { tileRow } from '../latin.js';
import { hexMap, inPoly } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { gaul: 0, s1: 60, s2: 95, s3: 135, s4: 170, s5: 205, s6: 240, s7: 280, bridge: 320, druids: 375 };
export const SENT = ['s1', 's2', 's3', 's4', 's5', 's6', 's7'];
// the map of Gaul
export const MAP = { key: 'europe', at: [ST.gaul, 0, 0], width: 60, crop: [-5, 12, 42, 52.5] };
export function geoAt(lon, lat, y = 0.3) {
  const m = MAPS[MAP.key], cosR = Math.cos(m.ref * Math.PI / 180), k = MAP.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [MAP.at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, y, MAP.at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k];
}

const { smooth } = M, TAU = 2 * Math.PI;
// an arch that grows from A to B (two words that agree): set(u) draws it to u
function growArch(parent, { pal = 'red', r = 0.05, name = "Kesesuaian", n = 40 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null; m.visible = false;
  const pts = Array.from({ length: n + 1 }, () => V());
  let c = null;
  m.between = (A, B, h) => { const top = Math.max(A.y, B.y) + h; c = new THREE.CubicBezierCurve3(A.clone(), V(A.x, top, A.z), V(B.x, top, B.z), B.clone()); };
  m.set = u => { m.visible = !!c && u > 0.02; if (!m.visible) return; for (let i = 0; i <= n; i++) c.getPoint(u * i / n, pts[i]); geo.update(pts); };
  return m;
}
// a word's grammar, shortened for the label under its tile: the part before the colon, first phrase, abbreviated
const ABBR = [[/nominative/g, 'nom.'], [/accusative/g, 'acc.'], [/genitive/g, 'gen.'], [/dative/g, 'dat.'], [/ablative/g, 'abl.'], [/singular/g, 'sg.'], [/plural/g, 'pl.'],
  [/feminine/g, 'f.'], [/neuter/g, 'n.'], [/present/g, 'pres.'], [/imperfect/g, 'impf.'], [/perfect/g, 'perf.'], [/passive/g, 'pass.'], [/active/g, 'act.'],
  [/indicative/g, 'ind.'], [/subjunctive/g, 'subj.'], [/infinitive/g, 'inf.'], [/participle/g, 'ptc.'], [/preposition/g, 'prep.'], [/conjunction/g, 'conj.'], [/relative pronoun/g, "pron. rel."], [/adverb/g, 'adv.']];
// the width of a sentence's row of tiles (tileRow's arithmetic), so pages can frame it
const LINE_Z = 4.2;   // how far in front the second line of a long sentence sits
export const linesOf = key => { const n = M.S[key].words.length, b = M.S[key].wrap; return b ? [[0, b], [b, n]] : [[0, n]]; };
export const rowWidth = key => Math.max(...linesOf(key).map(([a, b]) => M.S[key].words.slice(a, b).reduce((s, w) => s + Math.max(1.15, w.w.length * 0.3), 0) + 0.34 * (b - a - 1)));
export const rowDepth = key => (linesOf(key).length - 1) * LINE_Z;
export const tag = g => ABBR.reduce((s, [re, r]) => s.replace(re, r), g.split(':')[0].split(',')[0].split(' of ')[0].split(' with ')[0]).replace(/ of the deponent.*/, '');
const cls = pal => pal === 'red' ? "vec red" : pal === 'blue' ? "vec blue" : 'mark';

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let look = {};

  // ---------- opener and 1.1-1.2: Gaul in three parts ----------
  {
    const map = hexMap(root, MAP.key, { at: MAP.at, width: MAP.width, crop: MAP.crop, graticule: 2, name: "Daratan" });
    const reg = new Int8Array(map.tiles.length).fill(-1);   // 0-2 the parts, 3 the Province, 4 the Helvetii
    for (const t of map.tiles) {
      if (!M.GAUL_COUNTRIES.includes(t.country) || inPoly(M.GERMANI.poly, t.lon, t.lat) || t.lat > 52.4) continue;
      reg[t.i] = inPoly(M.HELVETII.poly, t.lon, t.lat) ? 4 : inPoly(M.PROVINCE.poly, t.lon, t.lat) ? 3 : inPoly(M.PARTS[1].poly, t.lon, t.lat) ? 1 : inPoly(M.PARTS[0].poly, t.lon, t.lat) ? 0 : t.country === 'Switzerland' ? -1 : 2;
    }
    const pa = asm('parts', root, { title: "“Gallia est omnis divisa in partes tres”", sub: "Belgae, Aquitani, dan Celtae, yang disebut Romawi sebagai Galli (1.1.1)" });
    const lit = M.PARTS.map((p, k) => map.layer(pa, { where: t => reg[t.i] === k, pal: 'red', name: p.name, lift: 0.5 }));
    const dim = M.PARTS.map((p, k) => map.layer(pa, { where: t => reg[t.i] === k, pal: 'base', name: p.name, lift: 0.2 }));
    const pr = asm('province', root, { title: "Provinsi", sub: "“provincia nostra”: provinsi Romawi di Gallia selatan, bukan salah satu dari tiga bagian" });
    const prov = map.layer(pr, { where: t => reg[t.i] === 3, pal: 'dark', name: "Provinsi", lift: 0.1 });
    const hv = asm('helvetii', root, { title: "Orang Helvetii", sub: "terkurung oleh Sungai Rhine, Pegunungan Jura, dan Danau Jenewa beserta Sungai Rhone (1.2.3)" });
    const helvR = map.layer(hv, { where: t => reg[t.i] === 4, pal: 'red', name: "Orang Helvetii", lift: 0.6 });
    const helvB = map.layer(hv, { where: t => reg[t.i] === 4, pal: 'base', name: "Orang Helvetii", lift: 0.2 });
    const rv = asm('rivers', root, { title: "Sungai-sungai", sub: "batas-batas yang Caesar sebut: Garumna; Matrona dan Sequana; Rhenus; Rhodanus" });
    const rivers = M.RIVERS.map(r => map.growRoute(rv, r.pts, { pal: 'blue', r: 0.09, lift: 0.75, name: r.name }));
    const pl = asm('places', root, { title: "Tempat", sub: "Genava, orang Carnutes, jembatan" });
    M.PLACES.forEach(p => map.pin(pl, ...p.at, { pal: 'ink', name: `${p.name}: ${p.why}`, s: 1.6 }));
    let g = M.gaulU(0);
    labels.push(...M.PARTS.map((p, k) => live(() => V(...geoAt(...p.label, 1.6)), () => p.la, 'board')),
      mark("Provincia", () => V(...geoAt(...M.PROVINCE.label, 1.4)), 'board'), mark("Helvetii", () => V(...geoAt(...M.HELVETII.label, 1.8)), 'board'),
      mark("Germani", () => V(...geoAt(...M.GERMANI.label, 1)), 'board'),
      ...M.RIVERS.map(r => mark(r.name.split(' ')[0], () => { const q = r.pts[Math.floor(r.pts.length / 2)]; return V(...geoAt(q[0] + 0.35, q[1] + 0.25, 1.2)); }, "vec blue")),
      ...M.PLACES.map(p => mark(p.name, () => V(...geoAt(p.at[0], p.at[1] - 0.45, 1.6)), 'tick')));
    ups.push(s => {
      g = M.gaulU(M.U(s, 'gaul'));
      const helv = (look.helv ?? 0) > 0.5;
      lit.forEach((L, k) => L.all(!helv && k === g.k ? 0.4 + 0.6 * g.rise : 0));
      dim.forEach((L, k) => L.all(helv || k !== g.k ? 1 : 0));
      prov.all(1); helvR.all(helv ? 1 : 0); helvB.all(helv ? 0 : 1);
      rivers.forEach(r => r.set(1));
      map.flush();
    });
  }

  // ---------- 1.1-1.3: seven sentences as word tiles ----------
  for (const key of SENT) {
    const X = ST[key], D = M.S[key], n = D.words.length, lines = linesOf(key);
    const sa = asm(key, root, { title: `Caesar ${D.ref}`, sub: D.words.map(w => w.w).join(' ') });
    // one tileRow per line, the second line in front of the first; word i lives in line L[i] at index i - lines[L[i]][0]
    const rows = lines.map(([a, b], li) => {
      const R = tileRow(sa, D.words.slice(a, b).map(w => w.w), { cw: 0.3, min: 1.15, h: 0.3, d: 1.2, gap: 0.34, pal: i => D.words[a + i].pal ?? 'paper', name: (w, i) => `${w}: ${D.words[a + i].g}` });
      R.group.position.set(X - R.width / 2, 0, li * LINE_Z); R.group.updateMatrixWorld(true); return R;
    });
    const L = D.words.map((_, i) => lines.findIndex(([a, b]) => i >= a && i < b));
    const at = (i, y) => rows[L[i]].at(i - lines[L[i]][0], y);
    const xOf = (i, side) => rows[L[i]].group.position.x + rows[L[i]].x(i - lines[L[i]][0]) + side * rows[L[i]].w(i - lines[L[i]][0]) / 2;
    const ag = asm(`${key}agree`, root, { title: "Kesesuaian", sub: "kata yang sepadan dalam gender, jumlah, dan kasus (atau kata kerja dan kasus yang dipakainya)" });
    const arches = D.arches.map(([i, j, pal], k) => { const a = growArch(ag, { pal, name: `${D.words[i].w} … ${D.words[j].w}` }); a.between(at(i, 0.05), at(j, 0.05), 1 + 0.55 * k); return a; });
    // a clause's bar under each line it covers
    const bars = D.clauses.flatMap(([i0, i1, pal, lab], k) => {
      const c = asm(`${key}c${k}`, root, { title: lab, sub: D.words.slice(i0, i1 + 1).map(w => w.w).join(' ') });
      return lines.map(([a, b], li) => [Math.max(a, i0), Math.min(b - 1, i1), li]).filter(([u, v]) => u <= v).map(([u, v, li], seg) => {
        const x0 = xOf(u, -1), x1 = xOf(v, 1), z = li * LINE_Z + 0.95 + 0.8 * k;
        const m = part(c, box(x1 - x0, 0.16, 0.26, 0.04), { pal, tone: 'hi', name: lab, pos: [(x0 + x1) / 2, 0.08, z], ex: [0, 0, 0.6] });
        m.userData.home = null; m.userData.x0 = x0; m.userData.w = x1 - x0;
        if (seg === 0) labels.push(mark(lab, () => V((x0 + x1) / 2, 0, z + 0.45), pal === 'red' ? "vec red" : "vec blue"));
        return m;
      });
    });
    labels.push(...D.words.map((w, i) => mark(w.w, () => at(i, 0.3), cls(w.pal))),
      ...D.words.map((w, i) => mark(tag(w.g), () => at(i, -0.25).add(V(0, 0, -1.3)), 'tick')));
    const tiles = rows.flatMap(R => R.tiles);
    ups.push(s => {
      const p = M.tileU(M.U(s, key));
      tiles.forEach((t, i) => { const v = smooth(i / n * 0.75, i / n * 0.75 + 0.25, p.tiles) * p.out; t.scale.y = Math.max(v, 1e-3); t.visible = v > 0.01; });
      arches.forEach((a, k) => a.set(smooth(k / arches.length, (k + 1) / arches.length, p.arches) * p.out));
      bars.forEach(m => { const v = p.clauses * p.out; m.visible = v > 0.01; m.scale.x = Math.max(v, 1e-3); m.position.x = m.userData.x0 + m.userData.w * v / 2; });
    });
  }

  // ---------- 1.4: the Rhine bridge, 4.17, to Caesar's measurements ----------
  {
    const X = ST.bridge, B = M.BRIDGE, F = M.FT, depth = B.depth * F, top = 0.6, half = B.between * F / 2;
    const len = (depth + top) / Math.cos(B.slope), lean = (depth + top) * Math.tan(B.slope), span = (B.trestles - 1) * B.bay * F;
    const xs = Array.from({ length: B.trestles }, (_, i) => X - span / 2 + i * B.bay * F);
    const rvr = asm('river', root, { title: "Sungai Rhine", sub: "“propter latitudinem, rapiditatem altitudinemque fluminis”: lebar, deras, dan dalam (4.17.2)" });
    part(rvr, box(span + 8, 0.2, 2 * half + 11, 0.05), { pal: 'base', tone: 'lo', name: "Dasar sungai", pos: [X, -depth - 0.2, 0] });
    part(rvr, box(span + 8, depth, 2 * half + 11, 0.05), { pal: 'blue', tone: 'faint', name: "Sungai", pos: [X, -depth / 2, 0], mat: shadeMat('blue', { opacity: 0.12 }) });
    const cur = asm('current', root, { title: "Arusnya", sub: "“quo maior vis aquae se incitavisset, hoc artius inligata tenerentur”: semakin keras air mendorong, semakin kuat ia bertahan (4.17.7)" });
    const flows = Array.from({ length: 6 }, (_, i) => arrow(cur, 'blue', { r: 0.07, head: 0.45, headR: 0.21, name: "Arusnya" }));
    const po = asm('posts', root, { title: "“tigna bina sesquipedalia”", sub: "tiang berpasangan, setebal satu setengah kaki, berjarak dua kaki, diruncingkan di bagian bawah, condong mengikuti arus (4.17.3-4)" });
    const op = asm('opposed', root, { title: "Pasangan yang berlawanan", sub: "“intervallo pedum quadragenum ab inferiore parte”: empat puluh kaki ke hilir, condong melawan arus (4.17.5)" });
    const tr = asm('trabs', root, { title: "“bipedales trabes”", sub: "balok melintang setebal dua kaki, dipasang pada celah dua kaki di setiap pasangan (4.17.6)" });
    const fb = asm('fibulae', root, { title: "“binis utrimque fibulis”", sub: "dua penyangga di setiap ujung menahan pasangan tetap terpisah dan mengunci balok (4.17.6-7)" });
    const dk = asm('deck', root, { title: "Lantai jembatan", sub: "“derecta materia … longuriis cratibusque”: kayu dipasang memanjang, galah dan anyaman (4.17.8)" });
    const bt = asm('buttress', root, { title: "“sublicae … pro ariete”", sub: "tiang pancang dipancang miring ke hilir, menyangga setiap penopang seperti alat penumbuk (4.17.9)" });
    const fd = asm('fenders', root, { title: "“defensores”", sub: "tiang sedikit di hulu, untuk menahan batang pohon atau perahu yang mungkin dikirim bangsa Jermanik (4.17.10)" });
    const beamGeo = box(B.beam * F, len, B.beam * F, 0.04), dz = (B.pairGap + B.beam) * F / 2;
    const items = [[], [], [], [], [], [], []];   // by build stage: { m, home: Vector3 }
    const put = (st, m) => { m.userData.home = null; items[st].push({ m, home: m.position.clone() }); return m; };
    for (const x of xs) {
      // upstream pair (z < 0) leans downstream (+z at the top); the downstream pair leans upstream
      for (const [side, grp, st] of [[-1, po, 0], [1, op, 1]]) for (const o of [-dz, dz]) {
        const zc = side * half + o, m = part(grp, beamGeo, { pal: 'paper', name: side < 0 ? "Sebuah tiang, pasangan di hulu" : "Sebuah tiang, pasangan di hilir" });
        m.position.set(x, -depth + (depth + top) / 2, zc - side * lean / 2); m.rotation.x = -side * B.slope; put(st, m);
      }
      const tl = 2 * (half - lean) + 2 * dz;
      put(2, part(tr, box(B.trabs * F, B.trabs * F, tl, 0.04), { pal: 'paper', name: "Sebuah balok melintang, setebal dua kaki", pos: [x, top - B.trabs * F / 2, 0] }));
      for (const side of [-1, 1]) for (const sx of [-1, 1]) put(3, part(fb, box(0.13, 0.6, 0.13, 0.02), { pal: 'red', tone: 'hi', name: "Sebuah penyangga (fibula)", pos: [x + sx * (B.beam * F / 2 + 0.09), top - 0.2, side * (half - lean + 2 * dz + 0.08)] }));
      const sm = part(bt, box(0.32, len * 0.9, 0.32, 0.03), { pal: 'dark', name: "Sebuah tiang penopang (sublica)", pos: [x, -depth + len * 0.42, half + 1.7] }); sm.rotation.x = -0.55; put(5, sm);
      const fm = part(fd, box(0.28, depth + 0.8, 0.28, 0.03), { pal: 'dark', name: "Sebuah tiang penangkis", pos: [x + 1.2, -depth / 2 + 0.4, -half - 3.5] }); put(6, fm);
    }
    for (const dzk of [-1.6, -0.5, 0.5, 1.6]) put(4, part(dk, box(span + 1, 0.1, 0.35, 0.02), { pal: 'base', name: "Sebuah kayu memanjang (derecta materia)", pos: [X, top + 0.05, dzk * (half - lean) / 1.8] }));
    put(4, part(dk, box(span + 1, 0.07, 2 * (half - lean), 0.02), { pal: 'base', tone: 'lo', name: "Galah dan anyaman (longurii, crates)", pos: [X, top + 0.14, 0], mat: shadeMat('base', { opacity: 0.45 }) }));
    let p = M.bridgeU(0);
    labels.push(live(() => p.stage[0] > 0.5 ? V(xs[0] - 0.5, top + 1.4, -half) : null, () => "tigna bina sesquipedalia", "vec red"),
      live(() => p.stage[0] > 0.5 ? V(xs[0] - 0.5, top + 0.8, -half) : null, () => `tebal ${B.beam} kaki, berjarak ${B.pairGap} kaki`, 'tick'),
      live(() => p.stage[1] > 0.5 ? V(xs[0] - 0.5, top + 0.8, 0) : null, () => `${B.between} ft`, 'tick'),
      live(() => p.stage[2] > 0.5 ? V(xs[xs.length - 1] + 0.8, top + 0.6, 0) : null, () => `trabes bipedales: ${B.trabs} kaki`, 'mark'),
      live(() => p.stage[3] > 0.5 ? V(xs[xs.length - 1] + 0.6, top + 0.2, half - lean + 0.7) : null, () => 'fibulae', "vec red"),
      live(() => p.stage[5] > 0.5 ? V(xs[xs.length - 1] + 1, -0.5, half + 2.5) : null, () => "sublicae pro ariete", 'mark'),
      live(() => p.stage[6] > 0.5 ? V(xs[xs.length - 1] + 2, 1.1, -half - 3.5) : null, () => 'defensores', 'mark'),
      mark("ke hilir ↓", () => V(X + span / 2 + 3, 0.2, half + 3), "vec blue"));
    ups.push(s => {
      p = M.bridgeU(M.U(s, 'bridge'));
      items.forEach((list, st) => { const v = p.stage[st] * p.out; for (const { m, home } of list) { m.visible = v > 0.01; m.position.copy(home); m.position.y += (st < 2 || st > 4 ? 7 : 2) * (1 - v); } });
      const c = M.clk(s, 'bridge'), g = 1 + 1.2 * p.flood;
      flows.forEach((a, i) => { const z = -half - 5 + 3 * ((c / M.FLOW + i / flows.length) % 1); setArrow(a, V(X - span / 2 - 2 + i * (span + 4) / 5, 0.3, z), V(0, 0, 1.6 * g), p.out); });
    });
  }

  // ---------- 1.4: the Druids, 6.13-14 ----------
  {
    const X = ST.druids;
    const tier = asm('classes', root, { title: "Dua golongan yang berarti", sub: "“genera sunt duo … alterum est druidum, alterum equitum” (6.13.1-3)" });
    slab(tier, 9, 1.2, 4, [X - 9, 0.6, -1], { pal: 'base', name: "Pangkat dan kehormatan" });
    const dr = asm('druids', root, { title: "Para Druid", sub: "pendeta dan hakim: “rebus divinis intersunt … de omnibus controversiis … constituunt” (6.13.4-5)" });
    const dp = pawns(dr, 5, { pal: 'red', name: "Druid" });
    const eq = asm('knights', root, { title: "Para kesatria (equites)", sub: "kaum bangsawan prajurit, golongan lain yang dihormati (6.13.3; 6.15)" });
    const ep = pawns(eq, 5, { pal: 'blue', name: "Kesatria" });
    const pb = asm('plebs', root, { title: "Rakyat jelata", sub: "“plebes paene servorum habetur loco”: dianggap hampir seperti budak (6.13.1)" });
    const pp = pawns(pb, 12, { pal: 'paper', name: "Rakyat jelata" });
    const ch = asm('chief', root, { title: "“unus praeest”", sub: "satu Druid memimpin semua yang lain, dengan wewenang tertinggi (6.13.8)" });
    pawn(ch, { pal: 'red', name: "Kepala Druid", pos: [X + 7, 0.5, 0], s: 2.2 });
    slab(ch, 2.2, 0.5, 2.2, [X + 7, 0.25, 0], { pal: 'base', name: "Tempat yang disucikan" });
    const as = asm('assembly', root, { title: "Kode assembly", sub: "“in finibus Carnutum … in loco consecrato”: semua orang yang bersengketa datang dan menaati keputusan mereka (6.13.10)" });
    const crowd = pawns(as, M.CROWD, { pal: 'paper', name: "Orang Gallia yang bersengketa" });
    dp.begin(); for (let i = 0; i < 5; i++) dp.put(X - 11.6 + 0.8 * i, 1.2, -1.4, 1.5); dp.end();
    ep.begin(); for (let i = 0; i < 5; i++) ep.put(X - 7.4 + 0.8 * i, 1.2, -1.4, 1.5); ep.end();
    pp.begin(); for (let i = 0; i < 12; i++) pp.put(X - 13 + 0.75 * i, 0, 2.4, 1.2); pp.end();
    let p = M.druidU(0);
    labels.push(mark('druides', () => V(X - 10.7, 3.2, -1.4), "vec red"), mark('equites', () => V(X - 6, 3.2, -1.4), "vec blue"), mark('plebes', () => V(X - 9, 1.7, 3.2), 'mark'),
      live(() => p.hold > 0.5 ? V(X + 7, 3.8, 0) : null, () => "“eorumque decretis iudiciisque parent”", "vec red"));
    ups.push(s => {
      p = M.druidU(M.U(s, 'druids'));
      crowd.begin();
      for (let i = 0; i < M.CROWD; i++) { const a = TAU * i / M.CROWD, r = 9 - 5.6 * smooth(i / M.CROWD * 0.4, i / M.CROWD * 0.4 + 0.6, p.gather); crowd.put(X + 7 + r * Math.cos(a), 0, r * Math.sin(a), 1.2 * p.out); }
      crowd.end();
    });
  }

  return { labels, update(s, lk) { look = lk || {}; for (const f of ups) f(s); } };
}
