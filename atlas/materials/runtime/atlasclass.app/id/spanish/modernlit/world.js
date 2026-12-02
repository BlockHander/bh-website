// The figure for La Generación del 98 y el Modernismo: one scene per page along +x, the camera flying between them.
// Colour code: red is what the page is about (the colonies Spain lost in 1898, Modernismo, Martí's trees in line, "la
// América nuestra", the counted syllable and the walker's good people, Don Manuel, the son at the fence, the marked
// words); blue the second thing (Spain, the Generación del 98, the giant of seven leagues, the United States, the
// assonance, Ángela the narrator, the son the father imagines, the claim). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { dot, rod, setRod } from '../kit.js';
import { leaf, pawn, pawns, swarm, TOKEN, block, place, slab, fader, setFade, arcAt, ends, mark, live } from '../text.js';
import { verso, estrofas } from '../verso.js';
import { hexMap, timeline } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { map: 0, movements: 44, marti: 88, roosevelt: 128, machado: 168, unamuno: 212, quiroga: 252, skill: 296 };

const TAU = 2 * Math.PI, { smooth, frac } = M;
const T1 = V();
const CONE = new THREE.ConeGeometry(0.5, 1, 18);
// a tree: a trunk and a cone of foliage, h tall, in its own group (so it can move)
const tree = (parent, h, { pal = 'paper', name = "Sebuah pohon", tone = 'lo' } = {}) => {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.06 * h, 0.35 * h, 10), { pal: 'dark', tone, name, pos: [0, 0.175 * h, 0] });
  const c = part(g, CONE, { pal, tone, name, pos: [0, 0.62 * h, 0] }); c.scale.set(0.42 * h, 0.7 * h, 0.42 * h);
  return g;
};
// a map cropped to [lon0, lon1, lat0, lat1], scaled to fit W × H world units and centred on (X, Z) (as geography's chapters)
function fitMap(parent, key, crop, W, H, X, Z, opts = {}) {
  const m = MAPS[key], cs = Math.cos(m.ref * Math.PI / 180), k = Math.min(W / ((crop[1] - crop[0]) * cs), H / (crop[3] - crop[2]));
  const lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2, lo = (crop[0] + crop[1]) / 2, la = (crop[2] + crop[3]) / 2;
  return hexMap(parent, key, { at: [X - (lo - lonC) * cs * k, 0, Z + (la - latC) * k], width: k * (m.lon[1] - m.lon[0]) * cs, crop, ...opts });
}
const grow = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: 1898, the colonies Spain lost, and where the unit's writers wrote ----------
  {
    const X = ST.map;
    const map = fitMap(root, 'atlantic', [-100, 8, -36, 46], 34, 26, X, 0, { name: "Daratan", graticule: 10 });
    const es = map.layer(asm('spain', root, { title: 'Spain', sub: "perang terakhir sang imperium, 1898: “Bencana”" }), { pal: 'blue', name: 'Spain', where: t => t.country === 'Spain' });
    const lost = map.layer(asm('colonies', root, { title: "Koloni yang hilang pada 1898", sub: `Perjanjian Paris, 10 Desember ${M.WAR.treaty}: ${M.WAR.lost.join(', ')}` }), { pal: 'red', name: "Kuba dan Puerto Riko, hilang pada 1898", lift: 0.6, where: t => t.country === 'Cuba' || t.country === 'Puerto Rico' });
    es.all(1);
    const wr = asm('writers', root, { title: "Para penulis unit ini", sub: "Spanyol, Karibia, Amerika Tengah, Río de la Plata" });
    const pins = M.PLACES.map(p => ({ p, g: map.pin(wr, ...p.at, { pal: p.at[0] > -20 ? 'blue' : 'red', name: `${p.name}: ${p.who}`, s: 2.2 }) }));
    const ph = arrow(root, 'red', { r: 0.06, head: 0.5, headR: 0.2, name: "Ke Filipina dan Guam, yang juga hilang" });
    let p = M.mapU(0);
    labels.push(mark('1898', () => V(X - 15, 1.2, -12), 'board'),
      ...pins.filter(({ p: pl }) => pl.key !== 'salamanca' && pl.key !== 'soria').map(({ p: pl, g }) => live(() => g.visible && g.scale.x > 0.8 ? g.top().add(V(0.3, 0.4, 0)) : null, () => pl.key === 'madrid' ? "Madrid, Salamanca, Soria" : pl.name, 'mark')),
      live(() => p.lost > 0.5 ? map.P(-72, 15, 1.4) : null, () => "Kuba, Puerto Riko: hilang", "vec red"),
      live(() => p.lost > 0.5 ? V(X + 8.6, 1.6, 3.6) : null, () => "ke Filipina, Guam", "vec red"));
    ups.push(s => {
      p = M.mapU(M.U(s, 'map'));
      lost.all(p.lost); map.flush();
      pins.forEach(({ g }, i) => grow(g, smooth(i / pins.length, (i + 1) / pins.length, p.pins)));
      setArrow(ph, V(X + 9, 1.2, 4.5), V(3, 0, 0), p.lost);
    });
  }

  // ---------- two movements on one timeline, 1880–1940 ----------
  {
    const X = ST.movements, W = 22;
    const tg = asm('timeline', root, { title: `${M.TL.from}–${M.TL.to}`, sub: "tahun-tahun karya unit ini" });
    const tl = timeline(tg, { at: [X, 0, 0], from: M.TL.from, to: M.TL.to, width: W, step: 5, label: 10, name: "Lini masa" });
    labels.push(...tl.tickLabels());
    const spans = M.SPANS.map((sp, i) => {
      const g = asm(sp.key, root, { title: sp.name, sub: sp.note }), z = i ? 1.4 : -1.4;
      const x0 = tl.X(sp.a).x, x1 = tl.X(sp.b).x;
      slab(g, x1 - x0, 0.3, 0.9, [(x0 + x1) / 2, 0.15, z], { pal: sp.pal, name: `${sp.name}, ${sp.a}–${sp.b}` });
      labels.push(mark(sp.name, () => V((x0 + x1) / 2 - 1.5, 0.2, z + (i ? 1.2 : -0.9)), `vec ${sp.pal}`));
      return g;
    });
    const wk = asm('works', root, { title: "Karya-karya wajib", sub: M.WORKS.map(w => `${w.what} (${w.y})`).join('; ') });
    const books = M.WORKS.map(w => { const b = block(wk, w.side === 'modernismo' ? 'red' : 'blue', `${w.who}, ${w.what} (${w.y})`); return { w, b, x: tl.X(w.y).x, z: w.side === 'modernismo' ? -1.4 : 1.4 }; });
    const now = rod(root, { r: 0.05, pal: 'ink', name: "Tahun" });
    let yr = M.TL.from;
    labels.push(...books.map(({ w, x, z }) => live(() => yr >= w.y ? V(x - 0.6, z > 0 ? -0.2 : 2.3, z > 0 ? z + 1.9 : z) : null, () => `${w.what}, ${w.y}`, 'tick')),
      live(() => V(tl.X(yr).x, 3.4, 0), () => `${Math.floor(yr)}`, 'mark'));
    ups.push(s => {
      yr = M.tlYear(M.U(s, 'movements'));
      books.forEach(({ w, b, x, z }) => { const g = smooth(w.y, w.y + 2, yr); b.visible = g > 0.01; place(b, x - 0.35, x + 0.35, 0.3, 0.3 + 1.6 * g, z - 0.45, z + 0.45); });
      setRod(now, V(tl.X(yr).x, 0, 0), V(tl.X(yr).x, 3, 0));
    });
  }

  // ---------- Martí: the scattered trees fall into line before the giant of seven leagues; the tiger waits ----------
  {
    const X = ST.marti;
    const gd = asm('ground', root, { title: "Nuestra América", sub: "tanah yang diminta esai itu agar dikenali rakyatnya" });
    slab(gd, 26, 0.3, 12, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Latar" });
    const tr = asm('trees', root, { title: "“los árboles se han de poner en fila”", sub: "bangsa-bangsa Amerika, bersatu agar sang raksasa tak bisa lewat" });
    let seed = 1891; const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const trees = Array.from({ length: M.TREES }, (_, i) => ({ g: tree(tr, 2.2 + 0.6 * rand(), { name: "“el pueblo de hojas”: satu bangsa Amerika" }), from: V(X - 5 + 11 * rand(), 0, -5 + 9 * rand()), to: V(X - 3.6 + i * 0.9, 0, 0.6) }));
    const line = rod(tr, { r: 0.06, pal: 'red', name: "Berbaris: “la marcha unida”" });
    const gi = asm('giant', root, { title: "“el gigante de las siete leguas”", sub: "tetangga yang berkuasa, dengan sepatu bot tujuh league" });
    const boot = new THREE.Group(); gi.add(boot); boot.userData.home = null;
    part(boot, box(1.4, 3.2, 1.2, 0.08), { pal: 'blue', name: "Sepatu bot tujuh league", pos: [0, 1.6, 0] });
    part(boot, box(2.6, 0.7, 1.3, 0.08), { pal: 'blue', name: "Sepatu bot tujuh league", pos: [0.6, 0.35, 0] });
    const tg = asm('tiger', root, { title: "“El tigre espera, detrás de cada árbol”", sub: "bahaya dari dalam: koloni yang terus hidup di dalam republik" });
    const tiger = part(tg, new THREE.SphereGeometry(0.5, 18, 12), { pal: 'dark', name: "Si harimau “con zarpas de terciopelo”" }); tiger.scale.set(1.2, 0.45, 0.5); tiger.userData.home = null;
    let p = M.martiU(0);
    labels.push(live(() => p.line > 0.8 ? V(X - 1, 4.2, 0.6) : null, () => "“¡los árboles se han de poner en fila…!”", "vec red"),
      live(() => p.giant > 0.3 ? boot.position.clone().add(V(-1, 4, 0)) : null, () => `“el gigante de las ${M.LEAGUES} leguas”`, "vec blue"),
      live(() => tiger.position.clone().add(V(0, 0.8, 0)), () => "“el tigre”", 'tick'),
      live(() => p.line < 0.2 ? V(X, 4.4, -3) : null, () => "“el pueblo de hojas, que vive en el aire”", 'mark'));
    ups.push(s => {
      const c = M.clk(s, 'marti'), u = M.U(s, 'marti'); p = M.martiU(u);
      trees.forEach(({ g, from, to }, i) => { g.position.lerpVectors(from, to, smooth(i * 0.04, 0.68 + i * 0.04, p.line)); g.rotation.z = 0.08 * Math.sin(TAU * (c / 6 + i / 9)) * (1 - p.line); });
      setRod(line, V(X - 4, 0.05, 1.6), V(X - 4 + 8.4 * Math.max(p.line, 0.001), 0.05, 1.6)); line.visible = p.line > 0.02;
      boot.position.set(X - 12 + 5 * p.giant, 0, 0.6); boot.visible = p.giant > 0.02;
      const a = TAU * c / M.RUN.marti; tiger.position.set(X + 1 + 4.5 * Math.cos(a), 0.25, -2.6 + 1.2 * Math.sin(a)); tiger.rotation.y = -a;
    });
  }

  // ---------- Darío: “Eres los Estados Unidos” against “la América nuestra”, and the one thing missing ----------
  {
    const X = ST.roosevelt, LX = X - 4.5, RX = X + 4.5, H = 0.8;
    const us = asm('us', root, { title: "“Eres los Estados Unidos”", sub: "potret Roosevelt dan bangsanya dalam puisi" });
    const am = asm('america', root, { title: "“la América nuestra”", sub: "jawaban puisi: pribumi, Katolik, berbahasa Spanyol" });
    const ub = M.US_TRAITS.map(t => block(us, 'blue', `“${t}”`)), ab = M.AM_TRAITS.map(t => block(am, 'red', `“${t}”`));
    const gd = asm('god', root, { title: "“falta una cosa: Dios!”", sub: "larik terakhir: segalanya kecuali Tuhan" });
    const god = part(gd, box(2.4, H * 0.9, 2.4, 0.04), { pal: 'paper', tone: 'hi', name: "Balok yang hilang: Tuhan", mat: fader('paper', 0) }); god.userData.home = null;
    const sp = asm('poet', root, { title: "Suara puitis", sub: "berbicara langsung kepada Roosevelt: sebuah apostrof" });
    slab(sp, 2, 0.3, 2, [X, 0.15, 3], { pal: 'base', tone: 'lo', name: "Tempat suara itu berdiri" });
    pawn(sp, { pal: 'paper', name: "Suara puitis", pos: [X, 0.3, 3], s: 1.4 });
    const ap = arrow(root, 'ink', { r: 0.05, head: 0.4, headR: 0.16, name: "“…hasta ti, Cazador!”" });
    let p = M.rooseveltU(0);
    const k = (v, n) => Math.min(Math.floor(v * n + 0.001), n);
    labels.push(mark("Estados Unidos", () => V(LX - 1.6, -0.6, 1.6), "vec blue"), mark("la América nuestra", () => V(RX - 1.6, -0.6, 1.6), "vec red"),
      ...M.US_TRAITS.map((t, i) => live(() => k(p.us, ub.length) > i ? V(LX - 3.8, H * i + 0.4, 0) : null, () => t, 'tick')),
      ...M.AM_TRAITS.map((t, i) => live(() => k(p.am, ab.length) > i ? V(RX + 1.5, H * i + 0.4, 0) : null, () => t, 'tick')),
      live(() => p.god > 0.5 ? V(LX - 1.4, H * ub.length + 1.2, 0) : null, () => "“falta una cosa: Dios!”", 'mark'),
      live(() => p.us > 0.1 && p.am < 0.1 ? V(X - 1.5, 2.6, 3) : null, () => '“Cazador!”', 'mark'));
    ups.push(s => {
      p = M.rooseveltU(M.U(s, 'roosevelt'));
      const stack = (bs, x, v) => bs.forEach((b, i) => { const g = Math.min(Math.max(v * bs.length - i, 0), 1); b.visible = g > 0.01; place(b, x - 1.2, x + 1.2, H * i, H * i + H * 0.9 * g, -1.2, 1.2); });
      stack(ub, LX, p.us); stack(ab, RX, p.am);
      god.position.set(LX, H * ub.length + H * 0.45, 0); setFade(god, 0.35 * p.god);
      setArrow(ap, V(X - 0.6, 1.4, 2.6), V(-2.6, 1.6, -2.2), p.us * (1 - p.am));
    });
  }

  // ---------- Machado: an octosílabo counted out; the leaf's even lines assonant; the walker and the two peoples ----------
  {
    const X = ST.machado, LX = X - 10;
    const lf = asm('poem', root, { title: "“He andado muchos caminos”", sub: `${M.MACHADO.filter(Boolean).length} octosílabo; larik genap beraliterasi asonansi ${M.ASSONANCE}` });
    const lines = M.MACHADO.filter(Boolean);
    const P = estrofas(lf, M.MACHADO_STANZAS, lines.map(l => l.length), { pos: [LX, 0, 0], width: 4.4, gap: 0.24, stanzaGap: 0.16, lineName: i => `“${lines[i]}”` });
    lines.forEach((_, i) => { if (i % 2) P.mark(i, 'blue'); });
    const mt = asm('meter', root, { title: "Octosílabo", sub: `${M.SYL} suku kata, tekanan terakhir pada suku kata ke-${M.STRESS}; “He‿an-” dihitung satu (sinalefa)` });
    const v = verso(mt, M.SYL, { pos: [X - 4.6, 0, 3.4], w: 0.8, gap: 0.14, h: 0.4, stress: [M.STRESS], name: i => `Suku kata ${i + 1}: “${M.LINE1[i]}”` });
    v.mark(M.STRESS - 1, 'red');
    const rd = asm('road', root, { title: "Jalan", sub: "“He andado muchos caminos”: sang pejalan sebagai saksi" });
    slab(rd, 16, 0.2, 1.4, [X + 2, 0.1, 0], { pal: 'base', tone: 'lo', name: "Sebuah jalan" });
    const walker = pawn(rd, { pal: 'paper', name: "Suara puitis, seorang pejalan", s: 1.2 }); walker.userData.home = null;
    const bad = asm('bad', root, { title: "“Mala gente que camina”", sub: "si angkuh, si muram, si sok tahu “que miran, callan y piensan que saben”" });
    const good = asm('good', root, { title: "“buenas gentes”", sub: "mereka menari, menggarap “sus cuatro palmos de tierra”, bermimpi, dan beristirahat “bajo la tierra”" });
    const bp = pawns(bad, 4, { pal: 'dark', name: "Mala gente", o: [X - 2, 0, -2.4] });
    const gp = pawns(good, 5, { pal: 'red', name: "Buenas gentes", o: [X + 5, 0, -2.4] });
    const plots = Array.from({ length: 5 }, (_, i) => slab(good, 0.9, 0.08, 0.9, [X + 3 + i * 1.1, 0.04, -2.4], { pal: 'paper', tone: 'lo', name: "“sus cuatro palmos de tierra”" }));
    let p = M.machadoU(0);
    labels.push(...M.LINE1.map((sy, i) => live(() => p.count > i + 0.5 && p.out < 0.5 ? v.at(i).add(V(-0.25, 0.25, 0)) : null, () => sy, i === M.STRESS - 1 ? "vec red" : 'tick')),
      live(() => V(X - 5.4, 1.8, 3.4), () => `${Math.min(Math.floor(p.count + 0.001), M.SYL)} / ${M.SYL}`, 'mark'),
      mark(`é-a`, () => P.at(1).add(V(0.4, 0, 0)), "vec blue"),
      mark("mala gente", () => V(X - 3.5, 1.6, -2.4), 'tick'), mark("buenas gentes", () => V(X + 4, 1.6, -2.4), "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'machado'); p = M.machadoU(M.U(s, 'machado'));
      v.show(Math.min(Math.floor(p.count + 0.001), M.SYL) * (p.out < 0.5));
      walker.position.set(X - 5 + 14 * p.walk, 0.2, 0); walker.rotation.y = 0;
      bp.begin(); for (let i = 0; i < 4; i++) bp.put(X - 3.4 + i * 0.9, 0, -2.4 + 0.2 * (i % 2), 0.9); bp.end();
      gp.begin(); for (let i = 0; i < 5; i++) gp.put(X + 3 + i * 1.1, 0.08 + 0.18 * Math.max(0, Math.sin(TAU * (c / 2 + i / 5))), -2.4, 0.9); gp.end();
    });
  }

  // ---------- Unamuno: the lake and the mountain, the village under the water, and the frames of the telling ----------
  {
    const X = ST.unamuno;
    const fr = asm('frames', root, { title: "Siapa yang bercerita", sub: M.FRAMES.join(' ⊃ ') });
    const plinths = M.FRAMES.map((f, i) => block(fr, i === 1 ? 'blue' : 'paper', f, { tone: 'lo' }));
    const lk = asm('lake', root, { title: "Danau", sub: "tenang, dengan sebuah desa tenggelam di bawahnya, “según la leyenda”" });
    const lake = part(lk, cyl(4.2, 0.12, 48), { pal: 'blue', tone: 'lo', name: "Danau Valverde de Lucerna", mat: shadeMat('blue', { opacity: 0.45 }) }); lake.userData.home = null;
    const vg = asm('village', root, { title: "Desa di bawah danau", sub: "legenda tentang sebuah kota yang tenggelam di bawah air" });
    const houses = Array.from({ length: 6 }, (_, i) => { const m = block(vg, 'paper', "Sebuah rumah di desa yang tenggelam", { tone: 'lo' }); return { m, x: X + 1.5 * Math.cos(i * 1.05) * 1.6, z: 1.4 * Math.sin(i * 1.05) * 1.4 }; });
    const mo = asm('mountain', root, { title: "Gunung", sub: "berdiri di atas danau: iman yang tegak, dan air tenang keraguan" });
    const mtn = part(mo, CONE, { pal: 'paper', name: "Gunung" }); mtn.userData.home = null;
    const dm = asm('manuel', root, { title: "Don Manuel", sub: "sang pastor yang menjaga iman desa padahal ia sendiri tak bisa percaya" });
    const man = pawn(dm, { pal: 'red', name: "Don Manuel", s: 1.3 }); man.userData.home = null;
    const an = asm('angela', root, { title: "Ángela Carballino", sub: "sang narator: ia menuliskan hidup Don Manuel bertahun-tahun setelah kematiannya" });
    const ang = pawn(an, { pal: 'blue', name: "Ángela Carballino, sang narator", s: 1.1 }); ang.userData.home = null;
    let p = M.unamunoU(0);
    const TH = 0.5, sz = [[18, 12], [15, 10], [12, 8]];
    const top = i => TH * (i + 1);
    labels.push(...M.FRAMES.map((f, i) => live(() => p.frames > i + 0.6 && p.out < 0.5 ? V(X - sz[i][0] / 2 + 0.2, top(i) - 0.2, sz[i][1] / 2 + 0.2) : null, () => f, i === 1 ? "vec blue" : 'tick')),
      live(() => p.sunk > 0.5 ? V(X + 4.4, top(2) + 0.6, 2.6) : null, () => "desa di bawah air", 'mark'),
      live(() => man.visible ? man.position.clone().add(V(0, 2.1, 0)) : null, () => "Don Manuel", "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'unamuno'); p = M.unamunoU(M.U(s, 'unamuno'));
      const o = 1 - p.out;
      plinths.forEach((b, i) => { const g = Math.min(Math.max(p.frames - i, 0), 1) * o; b.visible = g > 0.01; place(b, X - sz[i][0] / 2, X + sz[i][0] / 2, TH * i, TH * i + TH * Math.max(g, 0.01), -sz[i][1] / 2, sz[i][1] / 2); });
      const on = p.frames > 2.6 && o > 0.5, y = top(2);
      lake.visible = on; lake.position.set(X + 0.5, y + 0.06, 0.6);
      mtn.visible = on; mtn.scale.set(5, 5.6, 5); mtn.position.set(X + 0.5, y + 2.8, -3.6);
      houses.forEach(({ m, x, z }) => { m.visible = on && p.sunk > 0.02; place(m, x + 0.25, x + 0.75, y, y + 0.1 * p.sunk + 0.001, z + 0.35, z + 0.85); });
      man.visible = ang.visible = on;
      man.position.set(X - 4.8 + 0.6 * Math.sin(TAU * c / M.RUN.unamuno), y, 3);
      ang.position.set(X - 6.6, TH * 2, 4.6);
    });
  }

  // ---------- Quiroga: the father's day by the clock; the son he walks home with is not there ----------
  {
    const X = ST.quiroga, FX = X - 7, MX = X + 6;
    const gd = asm('monte', root, { title: "Misiones: meseta dan monte", sub: "“un poderoso día de verano”" });
    slab(gd, 26, 0.3, 12, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Tanah merah di picada" });
    for (let i = 0; i < 12; i++) { const t = tree(gd, 2.4 + (i % 3) * 0.5, { name: "Monte" }); t.position.set(MX + 1 + (i % 4) * 1.4, 0, -3.6 + Math.floor(i / 4) * 1.4); }
    const sh = asm('workshop', root, { title: "Bengkel sang ayah", sub: "tempat ia bekerja, dan pernah “melihat” putranya terluka" });
    slab(sh, 3, 2, 2.4, [FX - 1.4, 1, -2.4], { pal: 'paper', name: "Bengkel" });
    const fn = asm('fence', root, { title: "Alambrado", sub: "kawat berduri di antara tiang: tempat sang anak jatuh, pukul sepuluh" });
    const posts = [0, 1, 2, 3].map(i => part(fn, cyl(0.07, 1.4, 8), { pal: 'dark', name: "Sebuah unggahan", pos: [MX - 2 + i * 1.6, 0.7, 2.4] }));
    for (const y of [0.5, 0.9, 1.2]) { const w = rod(fn, { r: 0.02, pal: 'ink', name: "Kawat berduri" }); setRod(w, V(MX - 2, y, 2.4), V(MX + 2.8, y, 2.4)); }
    const fa = asm('father', root, { title: "Sang ayah", sub: "seorang duda, berpenglihatan lemah, rentan halusinasi" });
    const dad = pawn(fa, { pal: 'paper', name: "Sang ayah", s: 1.3 }); dad.userData.home = null;
    const sn = asm('son', root, { title: "Sang anak", sub: `${M.SON_AGE} tahun, membawa Saint-Étienne, pergi berburu` });
    const son = pawn(sn, { pal: 'red', name: "Sang anak", s: 1.1 }); son.userData.home = null;
    const gh = asm('ghost', root, { title: "Anak yang dilihat sang ayah", sub: "“alucinada felicidad”: anak yang pulang berjalan bersamanya" });
    const ghost = new THREE.Group(); gh.add(ghost); ghost.userData.home = null;
    for (const [g, y, pos] of [[cyl(0.1, 0.44, 14, 0.17), 0.22], [new THREE.SphereGeometry(0.13, 16, 12), 0.56]]) { const m = part(ghost, g, { pal: 'blue', name: "Sang anak, dalam bayangan", mat: fader('blue', 0.5) }); m.position.y = y; }
    ghost.scale.setScalar(1.1);
    const ck = asm('clock', root, { title: "Jam", sub: "tembakan pukul sepuluh; tengah hari; setengah satu; pukul tiga" });
    slab(ck, 2.6, 2.6, 0.2, [X - 1, 4.6, -4.8], { pal: 'paper', name: "Jam" });
    const hand = rod(ck, { r: 0.06, pal: 'red', name: "Jamnya" }), mins = rod(ck, { r: 0.035, pal: 'ink', name: "Menit-menit" });
    let t = M.DAY[0];
    labels.push(live(() => V(X + 0.6, 6, -4.8), () => M.hm(t), 'mark'),
      live(() => t >= M.TIMES.shot && t < M.TIMES.shot + 25 ? V(MX, 3, 2.4) : null, () => "“un estampido”", "vec red"),
      live(() => t > M.TIMES.three - 30 && t < DAYEND() ? ghost.position.clone().add(V(0.3, 1.4, 0)) : null, () => '“Piapiá…”', "vec blue"),
      live(() => t >= DAYEND() ? son.position.clone().add(V(-4.5, 1.6, 0)) : null, () => "“muerto desde las diez de la mañana”", "vec red"));
    function DAYEND() { return M.DAY[1] - 10; }
    const at = (a, b, u, out) => out.lerpVectors(a, b, Math.min(Math.max(u, 0), 1));
    ups.push(s => {
      t = M.quirogaT(M.U(s, 'quiroga'));
      // the son: out to the monte from nine, down at the fence from ten
      const out = (t - M.DAY[0]) / (M.TIMES.shot - M.DAY[0]);
      at(V(FX, 0, 0.6), V(MX + 0.4, 0, 2.0), out, son.position);
      son.rotation.set(0, 0, t >= M.TIMES.shot ? Math.PI / 2 : 0); if (t >= M.TIMES.shot) son.position.set(MX + 0.8, 0.15, 2.0);
      // the father: at work until half past twelve, out to the monte, back by three with the boy he imagines
      const go = (t - M.TIMES.half) / 90, back = (t - M.TIMES.three + 30) / 30;
      if (t < M.TIMES.half) dad.position.set(FX, 0, 0);
      else if (t < M.TIMES.three - 30) at(V(FX, 0, 0), V(MX - 1, 0, 1), go, dad.position);
      else at(V(MX - 1, 0, 1), V(FX + 1, 0, 0), back, dad.position);
      ghost.visible = t > M.TIMES.three - 30 && t < DAYEND();
      ghost.position.copy(dad.position).add(V(0.7, 0, 0.4));
      const h = t / 60, a = TAU * (h % 12) / 12, b = TAU * (t % 60) / 60, C = V(X - 1, 4.6, -4.6);
      setRod(hand, C, C.clone().add(V(0.7 * Math.sin(a), 0.7 * Math.cos(a), 0))); setRod(mins, C, C.clone().add(V(1.05 * Math.sin(b), 1.05 * Math.cos(b), 0)));
    });
  }

  // ---------- the exam skill: text explanation, from three marked phrases to author, period and theme ----------
  {
    const X = ST.skill, LX = X - 9;
    const lf = asm('hijoleaf', root, { title: "Kutipan", sub: "larik-larik terakhir “El hijo”" });
    const L = leaf(lf, M.HIJO_LINES.map(l => l.length), { pos: [LX, 0, 0], width: 5.6, gap: 0.6, lineName: i => `“${M.HIJO_LINES[i]}”` });
    M.HIJO_MARKS.forEach(m => L.mark(m.line, 'red'));
    const dt = asm('evidence', root, { title: "Buktinya", sub: "tiga frasa yang dikutip persis" });
    const cubes = M.HIJO_MARKS.map(() => block(dt, 'red', "Sebuah frasa"));
    const wh = asm('who', root, { title: "Pengarang dan zaman", sub: "Horacio Quiroga; awal abad ke-20 (setelah Modernismo)" });
    const wb = block(wh, 'paper', "Pengarang dan zaman");
    const cl = asm('claim', root, { title: "Tema, dijelaskan", sub: "bagaimana kutipan itu mengembangkannya, dalam kaitannya dengan seluruh cerita" });
    const cb = block(cl, 'blue', "Penjelasan");
    const a1 = arrow(root, 'ink', { r: 0.04, head: 0.3, headR: 0.13, name: "jadi" }), a2 = arrow(root, 'ink', { r: 0.04, head: 0.3, headR: 0.13, name: "jadi" });
    const tok = swarm(dt, TOKEN, 1, { pal: 'red', tone: 'hi', name: "Sebuah frasa dalam perjalanannya", o: [X, 2, 0], r: 10 });
    const DX = X + 0.4, FX = X + 3.6, CX = X + 7.0, cube = i => V(DX, 0.35 + i * 0.75, 0.3);
    let p = M.skillU(0);
    labels.push(mark('evidence', () => V(DX - 0.6, 3.2, 0), 'board'), mark("pengarang, zaman", () => V(FX - 1, 3.2, 0), 'board'), mark('theme', () => V(CX - 0.4, 3.2, 0), 'board'),
      ...M.HIJO_MARKS.map((m, i) => live(() => p.go > i + 0.8 && p.out < 0.5 ? cube(i).add(V(-0.75, 0, 0.6)) : null, () => `“${m.words}”`, 'tick')),
      live(() => p.who > 0.6 && p.out < 0.5 ? V(FX - 0.4, -0.4, 1.2) : null, () => "Quiroga · siglo XX", 'mark'),
      live(() => p.claim > 0.6 && p.out < 0.5 ? V(CX - 0.8, -1.4, 1.2) : null, () => "la realidad y la alucinación", "vec blue"));
    ups.push(s => {
      p = M.skillU(M.U(s, 'skill'));
      const o = 1 - p.out;
      tok.begin();
      M.HIJO_MARKS.forEach((m, i) => {
        const t = Math.min(Math.max(p.go - i, 0), 1) * o, at = cube(i);
        if (t > 0.02 && t < 0.8) { arcAt(L.at(m.line), at, 1.6, 1.4, t / 0.8, T1); tok.put(T1.x, T1.y, T1.z, 1.4); }
        const g = smooth(0.75, 1, t); cubes[i].visible = g > 0.01; place(cubes[i], at.x - 0.6 * g, at.x + 0.6 * g, at.y - 0.3 * g, at.y + 0.3 * g, -0.3, 0.3 + 0.6 * g);
      });
      tok.end();
      const f = p.who * o, k = p.claim * o;
      wb.visible = f > 0.01; place(wb, FX - 0.9, FX + 0.9, 0, 2.4 * f + 0.001, -0.6, 0.6);
      cb.visible = k > 0.01; place(cb, CX - 1.1, CX + 1.1, 0, 2.6 * k + 0.001, -0.7, 0.7);
      setArrow(a1, V(DX + 0.75, 1.1, 0.3), V(FX - DX - 1.8, 0, 0), f); setArrow(a2, V(FX + 1.0, 1.1, 0.3), V(CX - FX - 2.2, 0, 0), k);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
