// The figure for El Boom latinoamericano: one scene per work, spread along +x, the camera flying between them page by page.
// Every work here is under copyright, so the figures carry the stories' shapes (doubles, journeys, two planes, a town's gaze)
// rather than their words. Colour code: red is what the page is about (the lit country and work, the public “Borges”,
// the criollo grandfather and the plain, the carried son, the living statue, the jungle plane, the mother, the drowned man,
// Belisa's two words, the marked device); blue the second thing (the Boom decade, the private “yo”, the city, the father,
// the water, the city plane, the daughter, the repainted village, the colonel, the theme it serves). Every loop closes on
// its scene's run (model.js RUN).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { dot, rod, setRod } from '../kit.js';
import { leaf, pawn, pawns, swarm, TOKEN, block, place, slab, fader, setFade, arcAt, ends, lerp, mark, live } from '../text.js';
import { estrofas, lazo } from '../verso.js';
import { hexMap, timeline } from '../maps.js';
import * as M from './model.js';

export const ST = { boom: 0, borges: 60, sur: 100, perros: 140, chac: 180, noche: 220, siesta: 260, ahogado: 300, palabras: 340, compara: 380 };

const TAU = 2 * Math.PI, { smooth, frac } = M;
const T1 = V(), T2 = V();
const SPH = new THREE.SphereGeometry(0.5, 20, 14), RING = new THREE.TorusGeometry(1, 0.035, 8, 48);
// a polyline as a function of t in 0..1 (by length)
const path = pts => {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  return (t, out) => { const d = Math.min(Math.max(t, 0), 1) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; return out.lerpVectors(pts[i - 1], pts[i], (d - L[i - 1]) / (L[i] - L[i - 1] || 1)); };
};
const show = (o, k) => { o.visible = k > 0.01; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the authors' countries on the map of the Americas; the works on a timeline ----------
  {
    const X = ST.boom;
    const mp = asm('map', root, { title: "Amerika Latin", sub: "tempat pengarang unit ini menulis" });
    const map = hexMap(mp, 'americas', { at: [X, 0, -3], width: 24, crop: [-118, -34, -56, 33], graticule: 10, name: "Daratan" });
    const countries = [...new Set(M.WORKS.map(w => w.country))];
    const cl = asm('countries', root, { title: "Negara para pengarang", sub: countries.join(', ') });
    const layers = Object.fromEntries(countries.map(c => [c, map.layer(cl, { pal: 'red', name: c, lift: 0.5, grow: 0, where: t => t.country === c })]));
    const pn = asm('pins', root, { title: "Tempat-tempat", sub: [...new Set(M.WORKS.map(w => w.city))].join(' · ') });
    const seen = new Set();
    for (const w of M.WORKS) if (!seen.has(w.city)) { seen.add(w.city); map.pin(pn, ...w.place, { pal: 'ink', name: w.city, s: 2.2 }); }
    const tlA = asm('timeline', root, { title: "Karya, mengikut tahun", sub: `${M.TL.from}–${M.TL.to}; dekad Boom berwarna biru` });
    const tl = timeline(tlA, { at: [X, 0, 14], from: M.TL.from, to: M.TL.to, width: 24, step: 5, label: 10, name: "Tahun-tahun" });
    tl.span(M.BOOM.from, M.BOOM.to, { pal: 'blue', name: "Boom: tahun 1960-an", row: -1, h: 0.14 });
    const ticks = M.WORKS.map((w, i) => { const m = part(tlA, box(0.16, 0.7, 0.16, 0.03), { pal: 'paper', tone: 'mid', name: `${w.title} (${w.year})`, pos: [tl.X(w.year).x, 0.45, 14 + 0.24 * (i % 2)] }); return m; });
    const litMat = shadeMat('red'), offMat = shadeMat('paper');
    let k = 0;
    labels.push(...tl.tickLabels(), mark("Boom", () => tl.X(M.BOOM.from + 5, 0.3).add(V(-0.6, 0, -0.9)), "vec blue"),
      live(() => ticks[k].position.clone().add(V(0, 0.7, 0)), () => `“${M.WORKS[k].title}” · ${M.WORKS[k].year}`, "vec red"),
      live(() => map.P(...M.WORKS[k].place, 1.6), () => `${M.WORKS[k].author}`, 'mark'),
      mark("Ciudad de México", () => map.P(-99.1, 19.4, 0.6).add(V(1.2, 0, 0.3)), 'tick'), mark("Buenos Aires", () => map.P(-58.4, -34.6, 0.6).add(V(1.4, 0, 0)), 'tick'));
    ups.push(s => {
      k = M.boomK(M.U(s, 'boom'));
      const c = M.WORKS[k].country, u = frac(M.U(s, 'boom') * M.WORKS.length), e = smooth(0, 0.15, u) * (1 - smooth(0.88, 1, u));
      for (const [n, L] of Object.entries(layers)) L.all(n === c ? Math.max(e, 0.001) : 0);
      ticks.forEach((m, i) => { m.material = i === k ? litMat : offMat; });
      map.flush();
    });
  }

  // ---------- “Borges y yo”: the tastes pass from the private “yo” to the public “Borges”; the page between them ----------
  {
    const X = ST.borges, YX = X - 5, BX = X + 5;
    const yo = asm('yo', root, { title: "“yo”", sub: "diri peribadi yang berjalan di Buenos Aires dan hidup" });
    slab(yo, 3.4, 0.2, 3.4, [YX, 0.1, 0], { pal: 'base', tone: 'lo', name: "Landasan peribadi" });
    pawn(yo, { pal: 'blue', name: "Yo, yang hidup", pos: [YX, 0.2, 0], s: 1.6 });
    const bo = asm('borges', root, { title: "“Borges”", sub: "pengarang awam: nama dalam kamus biografi" });
    slab(bo, 2.4, 1.6, 2.4, [BX, 0.8, 0], { pal: 'paper', tone: 'lo', name: "Sebuah alas: kemasyhuran" });
    pawn(bo, { pal: 'red', name: "Borges, pengarang", pos: [BX, 1.6, 0], s: 2.2 });
    const pg = asm('pagina', root, { title: "Halaman ini", sub: "ditulis oleh salah seorang daripada keduanya; pencerita tidak dapat mengatakan yang mana" });
    const L = leaf(pg, [44, 52, 38, 50, 46, 30, 48, 20], { pos: [X, 0, -1.2], width: 2.6, gap: 0.36, name: "Halaman", lineName: () => "Satu baris halaman" });
    const tk = asm('gustos', root, { title: "Citarasa", sub: M.TASTES.join(', ') });
    const toks = swarm(tk, TOKEN, M.TASTES.length, { pal: 'blue', tone: 'hi', name: "Satu citarasa", o: [X, 2, 0], r: 8 });
    const at = (i, side) => V(side + 1.4 * Math.cos(i * 1.05), side === YX ? 0.6 + 0.25 * i : 3.4 + 0.25 * i, 1.4 * Math.sin(i * 1.05));
    const q = asm('pregunta', root, { title: "Baris terakhir", sub: "“No sé cuál de los dos escribe esta página.”" });
    const qm = part(q, RING, { pal: 'red', tone: 'hi', name: "Yang mana satu?", rot: [0, 0, 0], pos: [X, L.height + 0.8, -1.2] }); qm.userData.home = null; qm.scale.setScalar(0.5);
    let p = M.borgesU(0);
    labels.push(mark('yo', () => V(YX, 2.0, 0), "vec blue"), mark("Borges", () => V(BX, 4.4, 0), "vec red"),
      ...M.TASTES.map((t, i) => live(() => p.go > i + 0.9 && p.out < 0.5 ? at(i, BX).add(V(0.3, 0.3, 0)) : null, () => t, 'tick')),
      live(() => p.page > 0.5 && p.out < 0.5 ? V(X, L.height + 1.6, -1.2) : null, () => "“No sé cuál de los dos escribe esta página.”", 'qmark'));
    ups.push(s => {
      p = M.borgesU(M.U(s, 'borges'));
      const o = 1 - p.out;
      toks.begin();
      M.TASTES.forEach((_, i) => { const t = Math.min(Math.max(p.go - i, 0), 1); arcAt(at(i, YX), at(i, BX), 2.4, 1.2, t, T1); toks.put(T1.x, T1.y, T1.z, 1.6 * o); });
      toks.end();
      const g = p.page * o; qm.visible = g > 0.01; qm.scale.setScalar(Math.max(0.5 * g, 1e-3)); qm.rotation.y = TAU * frac(M.clk(s, 'borges') / 8);
    });
  }

  // ---------- “El Sur”: two grandfathers; Dahlmann's way from the library to the plain; the dream reading over it ----------
  {
    const X = ST.sur;
    const lg = asm('linajes', root, { title: "Dua salasilah", sub: `Johannes Dahlmann (tiba ${M.SUR.arrived}) · Francisco Flores, terbunuh di sempadan` });
    slab(lg, 1.0, 2.6, 1.0, [X - 10, 1.3, -3.5], { pal: 'blue', name: "Johannes Dahlmann, paderi Jerman: salasilah Eropah" });
    slab(lg, 1.0, 2.6, 1.0, [X - 8.4, 1.3, -3.5], { pal: 'red', name: "Francisco Flores, askar yang ditikam lembing di sempadan: salasilah criollo yang dipilih Dahlmann" });
    const ci = asm('ciudad', root, { title: "Buenos Aires", sub: "perpustakaan, sanatorium: bandar" });
    slab(ci, 7, 0.2, 5, [X - 6.5, 0.1, 1], { pal: 'base', tone: 'lo', name: "Bandar" });
    slab(ci, 2, 1.4, 1.4, [X - 8, 0.9, 1.6], { pal: 'blue', name: "Perpustakaan di calle Córdoba" });
    slab(ci, 2, 1.8, 1.4, [X - 4.8, 1.1, -0.4], { pal: 'blue', name: "Sanatorium" });
    const tr = asm('tren', root, { title: "Kereta api ke selatan", sub: "keluar dari bandar dan ke masa lalu" });
    const rail = rod(tr, { r: 0.05, pal: 'ink', tone: 'mid', name: "Landasan kereta api ke selatan" }); setRod(rail, V(X - 3, 0.05, 1.2), V(X + 4, 0.05, 1.2));
    const ll = asm('llanura', root, { title: "Dataran", sub: "almacén, gaucho, pisau: Selatan" });
    slab(ll, 9, 0.12, 6, [X + 7.5, 0.06, 1], { pal: 'red', tone: 'lo', name: "Dataran" });
    slab(ll, 1.6, 1.0, 1.2, [X + 5.2, 0.62, -0.6], { pal: 'paper', name: "Almacén" });
    const knife = part(ll, box(0.9, 0.05, 0.1, 0.01), { pal: 'ink', tone: 'hi', name: "Belati yang dilemparkan gaucho tua itu kepadanya", pos: [X + 7.4, 0.3, 1.8] }); knife.userData.home = null;
    const da = asm('dahlmann', root, { title: "Juan Dahlmann", sub: `seorang pustakawan, ${M.SUR.year}` });
    const man = pawn(da, { pal: 'paper', name: "Juan Dahlmann", s: 1.2 });
    const walk = path([V(X - 8, 0.2, 3), V(X - 4.8, 0.2, 1.2), V(X - 3, 0.2, 1.6), V(X + 4, 0.2, 1.6), V(X + 5.2, 0.12, 0.6), V(X + 8.6, 0.12, 2.2)]);
    const dr = asm('sueno', root, { title: "Bacaan mimpi", sub: "mungkin dia tidak pernah meninggalkan sanatorium" });
    const dome = part(dr, new THREE.SphereGeometry(1, 32, 16, 0, TAU, 0, Math.PI / 2), { pal: 'blue', tone: 'faint', name: "Mungkin semuanya mimpi di sanatorium", mat: fader('blue', 0) });
    dome.userData.home = null; dome.scale.set(8.6, 3.2, 4.6); dome.position.set(X + 3.4, 0, 1);
    const tie = rod(dr, { r: 0.04, pal: 'blue', tone: 'mid', name: "Sanatorium dan dataran" });
    let p = M.surU(0);
    labels.push(mark("la biblioteca", () => V(X - 8, 2.0, 2.6), 'tick'), mark("el sanatorio", () => V(X - 4.8, 2.4, 0), 'tick'), mark("el almacén", () => V(X + 5.2, 1.6, -0.2), 'tick'),
      mark("la ciudad · civilización", () => V(X - 6.5, -0.6, 4.2), "vec blue"), mark("la llanura · barbarie", () => V(X + 7.5, -0.6, 4.6), "vec red"),
      mark("Dahlmann", () => V(X - 10, 3.0, -3.5), 'tick'), mark("Flores", () => V(X - 8.4, 3.0, -3.5), 'tick'),
      live(() => p.dream > 0.5 && p.out < 0.5 ? V(X + 3.4, 3.8, 1) : null, () => "¿un sueño en el sanatorio?", "vec blue"));
    ups.push(s => {
      p = M.surU(M.U(s, 'sur'));
      walk(p.walk, T1); man.position.copy(T1); man.visible = p.out < 0.5;
      knife.visible = p.walk > 0.9 && p.out < 0.5;
      setFade(dome, 0.22 * p.dream * (1 - p.out));
      if (p.dream > 0.01 && p.out < 0.5) setRod(tie, V(X - 4.8, 1.9, -0.4), V(X - 4.8 + (8.2 + 4.8) * p.dream * 0.62, 1.9, 1)); else tie.visible = false;
    });
  }

  // ---------- “No oyes ladrar los perros”: the father carries the son toward Tonaya; the dogs bark only at the end ----------
  {
    const X = ST.perros, A = V(X - 9, 0, 1.5), B = V(X + 5, 0, -0.5);
    const rd = asm('camino', root, { title: "Jalan pada waktu malam", sub: "dari bukit menuju Tonaya" });
    slab(rd, 18, 0.2, 6, [X - 2, -0.1, 0.5], { pal: 'base', tone: 'lo', name: "Bukit-bukau" });
    const road = rod(rd, { r: 0.08, pal: 'paper', tone: 'lo', name: "Jalan" }); setRod(road, A.clone().setY(0.02), B.clone().setY(0.02));
    const tw = asm('tonaya', root, { title: "Tonaya", sub: "pekan yang ada doktor, penghujung perjalanan" });
    for (let i = 0; i < 5; i++) slab(tw, 0.9, 0.7 + 0.2 * (i % 2), 0.9, [X + 6 + 1.1 * (i % 3), 0.4, -1.8 + 1.0 * Math.floor(i / 3)], { pal: 'paper', name: "Sebuah rumah di Tonaya" });
    const lu = asm('luna', root, { title: "Bulan", sub: "satu-satunya cahaya malam; bayang-bayang mereka satu" });
    const moon = dot(lu, { r: 0.6, pal: 'paper', name: "Bulan" }); moon.position.set(X - 2, 6.5, -4);
    const fa = asm('padre', root, { title: "Si bapa", sub: "tua, memikul anak lelakinya yang dewasa di bahunya" });
    const dad = pawn(fa, { pal: 'blue', name: "Si bapa", s: 1.3 });
    const so = asm('hijo', root, { title: "Ignacio", sub: "si anak, cedera; pencuri dan pembunuh; mungkin sudah mati" });
    const son = new THREE.Group(); so.add(son);
    const sonP = pawn(son, { pal: 'red', name: "Ignacio, di bahu bapanya", s: 1.1 }); sonP.position.set(0, 0.95, 0);
    const pr = asm('perros', root, { title: "Salakan itu", sub: "hanya didengar apabila mereka tiba" });
    const rings = Array.from({ length: 3 }, () => { const r = part(pr, RING, { pal: 'red', tone: 'hi', name: "Anjing yang menyalak", rot: [Math.PI / 2, 0, 0], mat: fader('red', 0) }); r.userData.home = null; return r; });
    let p = M.perrosU(0);
    labels.push(mark("Tonaya", () => V(X + 7.2, 2.0, -1.8), 'board'),
      live(() => p.walk > 0.05 && p.walk < 0.95 ? dad.position.clone().add(V(0, 2.7, 0)) : null, () => "“¿No oyes ladrar los perros?”", "vec blue"),
      live(() => p.bark > 0.3 && p.out < 0.5 ? V(X + 7.2, 3.2, -1.2) : null, () => "anjing menyalak: harapan, terlalu lewat", "vec red"));
    ups.push(s => {
      p = M.perrosU(M.U(s, 'perros'));
      T1.lerpVectors(A, B, p.walk); const bob = 0.05 * Math.abs(Math.sin(TAU * M.clk(s, 'perros') / 1.5));
      dad.position.set(T1.x, bob, T1.z); son.position.set(T1.x, bob, T1.z);
      dad.visible = son.visible = p.out < 0.5;
      const c = M.clk(s, 'perros');
      rings.forEach((r, i) => { const t = frac(c / M.BARK_P + i / 3); r.position.set(X + 7, 0.3, -1.2); r.scale.setScalar(0.4 + 3 * t); setFade(r, p.bark * (1 - p.out) * (1 - t)); });
    });
  }

  // ---------- “Chac Mool”: the water rises in the basement; the stone god becomes flesh; Filiberto flees to the sea ----------
  {
    const X = ST.chac;
    const hs = asm('casa', root, { title: "Rumah", sub: "Rumah keluarga lama Filiberto di Mexico City, dan ruang bawah tanahnya" });
    slab(hs, 8, 0.2, 5, [X, 1.5, 0], { pal: 'paper', tone: 'lo', name: "Tingkat bawah" });
    slab(hs, 8, 3.4, 0.2, [X, 1.6, -2.5], { pal: 'paper', tone: 'lo', name: "Dinding" });
    slab(hs, 0.2, 3.4, 5, [X - 4, 1.6, 0], { pal: 'paper', tone: 'lo', name: "Dinding" });
    slab(hs, 8, 0.2, 5, [X, -1.6, 0], { pal: 'base', tone: 'lo', name: "Tingkat ruang bawah tanah" });
    const wt = asm('agua', root, { title: "Air", sub: "kebocoran membanjiri ruang bawah tanah; patung itu meminumnya" });
    const water = block(wt, 'blue', "Air di ruang bawah tanah", { opacity: 0.35 });
    const cm = asm('chacmool', root, { title: "Chac Mool", sub: "patung tuhan hujan, dibeli di La Lagunilla, menjadi hidup" });
    const stone = new THREE.Group(), flesh = new THREE.Group(); cm.add(stone, flesh);
    // a reclining figure: legs bent up, torso raised on the elbows, the head turned, a bowl on the belly
    const fig = (g, pal, name) => {
      slab(g, 1.6, 0.4, 0.8, [0, 0.2, 0], { pal, name });
      slab(g, 0.4, 0.9, 0.7, [0.9, 0.45, 0], { pal, name });
      slab(g, 0.8, 0.5, 0.7, [-0.7, 0.55, 0], { pal, name });
      part(g, SPH, { pal, name, pos: [-1.1, 1.0, 0.1] }).scale.setScalar(0.55);
      part(g, cyl(0.25, 0.12, 20), { pal, name, pos: [0, 0.46, 0] });
    };
    fig(stone, 'dark', "Chac Mool: batu"); fig(flesh, 'red', "Chac Mool: hidup");
    stone.position.set(X, -1.5, 0); flesh.position.copy(stone.position);
    const sea = asm('acapulco', root, { title: "Acapulco", sub: "tempat Filiberto melarikan diri, dan lemas" });
    slab(sea, 5, 0.1, 5, [X + 8, -0.05, 0], { pal: 'blue', tone: 'lo', name: "Laut di Acapulco", opacity: 0.5 });
    const fi = asm('filiberto', root, { title: "Filiberto", sub: "seorang kerani; diarinya menceritakan kisah itu" });
    const fil = pawn(fi, { pal: 'paper', name: "Filiberto", s: 1.2 });
    const dy = asm('diario', root, { title: "Diari", sub: "dibaca oleh rakan yang membawa pulang jenazah" });
    const D = leaf(dy, [40, 46, 30, 48, 42, 36, 44, 22], { pos: [X - 7.2, 0, 1], width: 2.2, gap: 0.34, name: "Diari Filiberto", lineName: () => "Satu catatan" });
    const flee = path([V(X + 1, 1.6, 1), V(X + 4.2, 1.6, 1.6), V(X + 8, 0, 0.4)]);
    let p = M.chacU(0);
    labels.push(mark("el sótano", () => V(X + 3.4, -0.6, 2.6), 'tick'), mark("Acapulco", () => V(X + 8, 0.8, -2.2), 'board'),
      live(() => p.flesh > 0.5 && p.out < 0.5 ? V(X - 1.1, 0.4, 0.6) : null, () => "batu → daging", "vec red"),
      live(() => p.door > 0.5 && p.out < 0.5 ? V(X - 2, 3.6, 1) : null, () => "di pintu: “un indio amarillo”", "vec red"));
    ups.push(s => {
      p = M.chacU(M.U(s, 'chac'));
      const o = 1 - p.out, wl = p.water * o;
      water.visible = wl > 0.01; place(water, X - 3.9, X + 3.9, -1.5, -1.5 + 2.6 * wl, -2.4, 2.4);
      stone.visible = p.flesh < 0.5; flesh.visible = !stone.visible && o > 0.5;
      const up = p.door; flesh.position.set(X - 1.2 * up, -1.5 + 3.2 * up, 1.2 * up); flesh.rotation.z = 0.9 * up;
      fil.visible = p.flee < 0.99 && o > 0.5; flee(p.flee, T1); fil.position.copy(T1);
      D.bars.forEach((b, i) => { if (b) b.visible = i < Math.ceil(D.bars.length * smooth(0, 0.85, M.U(s, 'chac'))); });
    });
  }

  // ---------- “La noche boca arriba”: two planes, the man moving between them; at the end they trade places ----------
  {
    const X = ST.noche, HI = 3.4, LO = 0;
    const ci = asm('ciudad2', root, { title: "Bandar dan hospital", sub: "motosikal, kemalangan, wad: mula-mula dibaca sebagai nyata" });
    const top = new THREE.Group(); ci.add(top);
    slab(top, 10, 0.2, 5, [0, 0, 0], { pal: 'blue', tone: 'lo', name: "Satah bandar", opacity: 0.6 });
    for (let i = 0; i < 4; i++) slab(top, 1, 1 + 0.4 * i, 1, [-3.6 + 2.4 * i, 0.6 + 0.2 * i, -1.6], { pal: 'paper', tone: 'lo', name: "Sebuah bangunan di bandar" });
    slab(top, 1.6, 0.4, 0.8, [2.6, 0.3, 1.2], { pal: 'paper', name: "Katil hospital: berbaring menelentang" });
    const sj = asm('selva', root, { title: "Hutan", sub: "seorang Moteca melarikan diri daripada guerra florida orang Aztec" });
    const bot = new THREE.Group(); sj.add(bot);
    slab(bot, 10, 0.2, 5, [0, 0, 0], { pal: 'red', tone: 'lo', name: "Satah hutan", opacity: 0.6 });
    for (let i = 0; i < 6; i++) { const c = part(bot, new THREE.ConeGeometry(0.4, 1.4, 12), { pal: 'paper', tone: 'lo', name: "Hutan", pos: [-4 + 1.4 * i, 0.8, -1.6 + 0.4 * (i % 2)] }); }
    slab(bot, 1.6, 0.5, 1.0, [3, 0.35, 1.2], { pal: 'dark', name: "Batu korban" });
    top.position.set(X, HI, 0); bot.position.set(X, LO, 0);
    const mn = asm('hombre', root, { title: "Lelaki", sub: "satu kesedaran, dua dunia; masing-masing terjaga daripada yang lain" });
    const man = pawn(mn, { pal: 'ink', name: "Lelaki", s: 1.1 });
    const tm = asm('tiempo', root, { title: "Episod", sub: M.EPISODES.join(' → ') });
    const steps = M.EPISODES.map((e, i) => part(tm, box(0.8, 0.3, 0.6, 0.03), { pal: M.PLANE[i] ? 'blue' : 'red', tone: 'mid', name: e, pos: [X - 3.5 + 1.4 * i, 0, 4.2] }));
    const cur = arrow(tm, 'ink', { r: 0.04, head: 0.25, headR: 0.12, name: "Sekarang" });
    let p = M.nocheU(0);
    const yOf = pl => lerp(pl ? HI : LO, pl ? LO : HI, p.swap);
    labels.push(live(() => V(X - 5.6, yOf(1) + 0.6, 2.6), () => p.swap > 0.5 ? "bandar: mimpi" : "bandar itu", "vec blue"),
      live(() => V(X - 5.6, yOf(0) + 0.6, 2.6), () => p.swap > 0.5 ? "hutan: kesedaran" : "hutan: mimpi?", "vec red"),
      live(() => V(X - 3.5 + 1.4 * p.ep, 0.7, 4.8), () => M.EPISODES[p.ep], 'tick'));
    ups.push(s => {
      p = M.nocheU(M.U(s, 'noche'));
      top.position.y = yOf(1); bot.position.y = yOf(0);
      const pl = M.PLANE[p.ep], bx = X - 3 + 1.2 * p.ep;
      man.position.set(bx, yOf(pl) + 0.1, 0.6); man.visible = p.out < 0.5;
      steps.forEach((m, i) => { m.position.y = i === p.ep ? 0.25 : 0.15; });
      setArrow(cur, V(X - 3.5 + 1.4 * p.ep, 1.4, 4.2), V(0, -0.9, 0), 1 - p.out);
    });
  }

  // ---------- “La siesta del martes”: the train, the walk at two in the afternoon, the town gathering at its windows ----------
  {
    const X = ST.siesta;
    const tn = asm('pueblo', root, { title: "Pekan", sub: "panas, tutup untuk siesta; kemudian menonton" });
    slab(tn, 16, 0.2, 9, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "Pekan" });
    const fronts = Array.from({ length: M.WINDOWS }, (_, i) => { const x = X - 5 + 1.3 * (i % 5), z = i < 5 ? -2.6 : 2.6; slab(tn, 1.1, 1.3, 1.0, [x, 0.65, z], { pal: 'paper', tone: 'lo', name: "Sebuah rumah tutup untuk siesta" }); return V(x, 0, z + (i < 5 ? 0.7 : -0.7)); });
    const ch = asm('casacural', root, { title: "Rumah paderi", sub: "tempat dia meminta kunci tanah perkuburan" });
    slab(ch, 1.8, 1.8, 1.6, [X + 3.6, 0.9, -2.4], { pal: 'paper', name: "Rumah paroki" });
    const tr = asm('tren2', root, { title: "Kereta api", sub: "melalui ladang pisang, dalam kepanasan" });
    const train = slab(tr, 3, 0.8, 0.9, [X - 8, 0.4, 0], { pal: 'paper', name: "Kereta api" }); train.userData.home = null;
    const md = asm('madre', root, { title: "Ibu", sub: "Ibu Carlos Centeno: tegak, berkabung, dia tidak menyembunyikan diri" });
    const mom = pawn(md, { pal: 'red', name: "Ibu", s: 1.25 });
    const hj = asm('nina', root, { title: "Si anak perempuan", sub: "dua belas tahun, memegang bunga" });
    const girl = pawn(hj, { pal: 'blue', name: "Si anak perempuan", s: 0.9 });
    const gz = asm('mirada', root, { title: "Pandangan penduduk bandar", sub: "wajah di setiap tingkap, kanak-kanak di pintu" });
    const eyes = pawns(gz, M.WINDOWS + 6, { pal: 'dark', name: "Penduduk bandar", o: [X, 0, 0], r: 10 });
    const walk = path([V(X - 6, 0, 0.4), V(X + 1, 0, 0.4), V(X + 3.6, 0, -1.2), V(X + 3.6, 0, 0.6), V(X + 7, 0, 0.6)]);
    let p = M.siestaU(0);
    labels.push(mark("la casa cural", () => V(X + 3.6, 2.4, -2.4), 'tick'),
      live(() => p.gaze > 0.4 && p.out < 0.5 ? V(X - 2, 2.6, 2.6) : null, () => "el pueblo mira", "vec grey"),
      live(() => p.walk > 0.05 && p.out < 0.5 ? mom.position.clone().add(V(0, 1.4, 0)) : null, () => "la madre", "vec red"));
    ups.push(s => {
      p = M.siestaU(M.U(s, 'siesta'));
      const o = 1 - p.out;
      train.position.x = X - 14 + 6 * p.train; train.visible = o > 0.5;
      walk(p.walk, T1); mom.position.copy(T1); girl.position.copy(T1).add(V(-0.6, 0, 0.4));
      mom.visible = girl.visible = p.train > 0.95 && o > 0.5;
      eyes.begin();
      const n = Math.floor(p.gaze * o * (M.WINDOWS + 6));
      for (let i = 0; i < n; i++) { if (i < M.WINDOWS) { const f = fronts[i]; eyes.put(f.x, 0, f.z, 0.8); } else eyes.put(X + 2.6 + 0.5 * (i - M.WINDOWS), 0, -1.2 + 0.2 * (i % 2), 0.6); }
      eyes.end();
    });
  }

  // ---------- “El ahogado más hermoso del mundo”: the body on the beach; the village made over after him ----------
  {
    const X = ST.ahogado;
    const bc = asm('playa', root, { title: "Pantai dan laut", sub: "tanjung yang tandus; laut yang membawanya dan mengambilnya semula" });
    slab(bc, 16, 0.2, 4, [X, -0.1, 3], { pal: 'base', tone: 'lo', name: "Pantai" });
    slab(bc, 16, 0.1, 4, [X, -0.15, 7], { pal: 'blue', tone: 'lo', name: "Laut", opacity: 0.5 });
    const vl = asm('aldea', root, { title: "Kampung", sub: `kira-kira ${M.HOUSES} buah rumah papan, tanpa bunga` });
    const H = Array.from({ length: M.HOUSES }, (_, i) => { const x = X - 7 + 1.5 * (i % 10), z = -2.6 + 1.6 * Math.floor(i / 10); const b = block(vl, 'paper', "Sebuah rumah di kampung"); return { b, x, z }; });
    const paint = shadeMat('blue'), bare = shadeMat('paper');
    const dm = asm('ahogado', root, { title: "Lelaki lemas itu", sub: "Esteban: lelaki paling tinggi, paling kuat dan paling kacak yang pernah mereka lihat" });
    const body = new THREE.Group(); dm.add(body);
    slab(body, 3.4, 0.5, 0.9, [0, 0.25, 0], { pal: 'red', name: "Lelaki lemas itu, terlalu besar untuk mana-mana rumah" });
    part(body, SPH, { pal: 'red', name: "Lelaki lemas itu", pos: [2.0, 0.35, 0] }).scale.setScalar(0.7);
    const lk = asm('mujeres', root, { title: "Para wanita", sub: "mereka membersihkannya, menamakannya, menjahit pakaian untuknya" });
    const women = pawns(lk, 8, { pal: 'paper', name: "Wanita kampung", o: [X, 0, 2.6], r: 6 });
    let p = M.ahogadoU(0);
    labels.push(live(() => p.grow > 0.5 && p.out < 0.5 ? body.position.clone().add(V(0, 1.2, 0)) : null, () => "hipérbole: dia membesar semasa mereka memandangnya", "vec red"),
      live(() => p.paint > 0.5 && p.out < 0.5 ? V(X, 2.2, -2.6) : null, () => "rumah dicat semula, pintu dilebarkan", "vec blue"));
    ups.push(s => {
      p = M.ahogadoU(M.U(s, 'ahogado'));
      const o = 1 - p.out, sc = 0.7 + 0.5 * p.grow;
      body.scale.setScalar(sc); body.visible = p.find > 0.05 && p.sea < 0.95 && o > 0.5;
      body.position.set(X - 1 + 2 * p.sea, 0, lerp(7, 3, p.find) + 4 * p.sea);
      women.begin(); if (p.find > 0.9 && p.sea < 0.5 && o > 0.5) for (let i = 0; i < 8; i++) women.put(X - 2 + 0.7 * i, 0, 2.2 + 0.25 * (i % 2), 1); women.end();
      H.forEach(({ b, x, z }, i) => { const g = (p.paint > (i + 1) / (M.HOUSES + 1)) * o, w = 0.5 + 0.25 * g, h = 0.8 + 0.6 * g; b.material = g ? paint : bare; place(b, x - w, x + w, 0, h, z - 0.45, z + 0.45); });
    });
  }

  // ---------- “Dos palabras”: words for sale; the speech goes out to the crowd; two words go only to the colonel ----------
  {
    const X = ST.palabras;
    const bl = asm('belisa', root, { title: "Belisa Crepusculario", sub: "dia menjual kata-kata: bait puisi, surat, cacian, mimpi" });
    const bel = pawn(bl, { pal: 'red', name: "Belisa Crepusculario", pos: [X - 6, 0, 0], s: 1.3 });
    slab(bl, 1.8, 0.7, 1, [X - 6, 0.35, 1.2], { pal: 'paper', name: "Gerainya" });
    const co = asm('coronel', root, { title: "Kolonel", sub: "seorang panglima perang yang mahu menjadi Presiden" });
    const col = pawn(co, { pal: 'blue', name: "Kolonel", s: 1.5 });
    const sp = asm('discurso', root, { title: "Ucapan", sub: "ditulis untuknya, untuk memenangi rakyat" });
    const S = leaf(sp, [30, 36, 26, 34, 28], { pos: [X + 1, 0, -2.4], width: 1.8, gap: 0.36, name: "Ucapan", lineName: () => "Satu baris ucapan" });
    const cr = asm('pueblo2', root, { title: "Orang ramai", sub: "yang mengundi kerana suara itu" });
    const crowd = pawns(cr, M.CROWD, { pal: 'paper', name: "Orang ramai", o: [X + 5, 0, 1], r: 6 });
    const wd = asm('dospalabras', root, { title: "Dua perkataan", sub: "hadiahnya, rahsia: pembaca tidak pernah mengetahuinya" });
    const two = swarm(wd, TOKEN, 2, { pal: 'red', tone: 'hi', name: "Salah satu daripada dua perkataan itu", o: [X, 1.5, 0], r: 8 });
    const words = swarm(sp, TOKEN, 10, { pal: 'paper', tone: 'mid', name: "Perkataan ucapan", o: [X + 3, 1.5, 0], r: 8 });
    const homeC = V(X + 1, 0, 0.8), nearB = V(X - 4.6, 0, 0.4);
    let p = M.palabrasU(0);
    labels.push(mark("“Belisa Crepusculario”", () => V(X - 6, 2.4, 0), "vec red"),
      live(() => p.two > 0.3 && p.out < 0.5 ? col.position.clone().add(V(0, 2.4, 0)) : null, () => "dua perkataan, hanya untuknya", "vec red"),
      live(() => p.crowd > 0.5 && p.out < 0.5 ? V(X + 5, 1.8, 1) : null, () => "ucapan: untuk semua orang", 'mark'));
    ups.push(s => {
      p = M.palabrasU(M.U(s, 'palabras'));
      const o = 1 - p.out, c = M.clk(s, 'palabras');
      col.position.lerpVectors(homeC, nearB, p.back); col.visible = o > 0.5;
      words.begin(); for (let i = 0; i < 10; i++) { const t = frac(c / 3 + i / 10); arcAt(V(X + 2, 1.6, -2.2), V(X + 4 + (i % 5) * 0.8, 1, 1 + (i % 2)), 1, 0.6, t, T1); words.put(T1.x, T1.y, T1.z, p.speech * o * ends(t, 0.1)); } words.end();
      crowd.begin(); for (let i = 0; i < Math.floor(M.CROWD * p.crowd * o); i++) crowd.put(X + 3.4 + 0.6 * (i % 7), 0, 0.6 + 0.8 * Math.floor(i / 7), 0.9); crowd.end();
      two.begin(); for (let i = 0; i < 2; i++) { arcAt(V(X - 5.6, 1.6, 0), col.position.clone().add(V(0.15 * i, 1.0, 0)), 1.6, 0.8 + 0.4 * i, p.two, T1); two.put(T1.x, T1.y, T1.z, 1.4 * (p.two > 0.02 ? 1 : 0) * o); } two.end();
    });
  }

  // ---------- writing Q4: “Lo fatal” (public domain) set beside a required work; a device in each, tied to the theme ----------
  {
    const X = ST.compara, LX = X - 6, RX = X + 6;
    const lf = asm('fatal', root, { title: "“Lo fatal”", sub: "Rubén Darío, Cantos de vida y esperanza (1905): tiada dalam senarai wajib" });
    const P = estrofas(lf, M.FATAL_SIZES, M.FATAL.map(l => l.length), { pos: [LX, 0, 0], width: 4.2, gap: 0.36, name: "“Lo fatal”", lineName: i => `“${M.FATAL[i]}”` });
    const rq = asm('borgesyo', root, { title: "“Borges y yo”", sub: "karya wajib, dalam ringkasan anda sendiri: paling banyak satu baris daripadanya" });
    const R = leaf(rq, [40, 44, 36, 42, 30, 44, 38, 26], { pos: [RX, 0, 0], width: 3.2, gap: 0.42, name: "Nota anda tentang “Borges y yo”", lineName: () => "Satu nota" });
    const th = asm('tema', root, { title: "Tema", sub: "la introspección: diri memeriksa diri" });
    const T = block(th, 'blue', "Tema: la introspección");
    const ties = M.FATAL_MARKS.map(() => lazo(th, { pal: 'red', name: "Satu peranti sedang bekerja" }));
    const tie2 = [lazo(th, { pal: 'red', name: "Satu peranti sedang bekerja" }), lazo(th, { pal: 'red', name: "Satu peranti sedang bekerja" })];
    const ts = asm('tesis', root, { title: "Tesis", sub: "satu perbandingan, bukan dua ringkasan" });
    const TS = block(ts, 'paper', "Tesis");
    const markMat = shadeMat('red'), base0 = R.bars[1].material;
    let p = M.comparaU(0);
    const TC = V(X, 1.4, 1);
    labels.push(mark("Texto 1 · Darío", () => V(LX, P.height + 0.5, 0), 'board'), mark("Texto 2 · Borges", () => V(RX, R.height + 0.5, 0), 'board'),
      live(() => p.ties > 0.5 && p.out < 0.5 ? V(X, 3.0, 1) : null, () => "la introspección", "vec blue"),
      live(() => p.thesis > 0.5 && p.out < 0.5 ? V(X, -0.8, 2.4) : null, () => "tesis: kedua-dua diri menderita kerana mengenali diri sendiri", 'mark'));
    ups.push(s => {
      p = M.comparaU(M.U(s, 'compara'));
      const o = 1 - p.out;
      M.FATAL_MARKS.forEach((l, i) => { P.mark(l, p.marks * o > (i + 1) / (M.FATAL_MARKS.length + 1) ? 'red' : 'paper'); ties[i].set(P.at(l), TC, 0.4, p.ties * o, V(0, 0, 1)); });
      [1, 5].forEach((l, i) => { R.bars[l].material = p.marks * o > 0.5 ? markMat : base0; const a = R.at(l); a.x = RX - 1.8; tie2[i].set(a, TC, 0.4, p.ties * o, V(0, 0, 1)); });
      const g = p.ties * o; T.visible = g > 0.01; place(T, X - 0.9, X + 0.9, 0, 2.4 * g + 0.001, 0.4, 1.6);
      const k = p.thesis * o; TS.visible = k > 0.01; place(TS, X - 2.4, X + 2.4, 0, 0.3, 2.0, 2.0 + 1.2 * k + 0.001);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
