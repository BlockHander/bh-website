// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Settings are paper
// dioramas (rooms, a rise, a heath, a stage); light and weather (a sun, clouds, fog, smoke, snow, wind) are the moving
// parts; characters, speakers and readers are pawns; a passage is a leaf whose bars are its real lines. Colour code:
// red is what the page is about (the setting detail doing the work: the marked words, the Heights, the lane, the fog,
// the stage directions); blue the second thing (what it acts on or is set against: the Grange, the Sheridans' house,
// the time of day, the narrator's gloom, a character, the claim). Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, V } from '../engine/parts.js';
import { graphBoard, curve, rod, setRod, dot } from '../kit.js';
import { leaf, pawn, pawns, swarm, TOKEN, block, place, slab, fader, setFade, arcAt, ends, lerp, mark, live } from '../text.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { contrast: 0, nest: 36, slope: 72, usher: 108, heath: 144, room: 180, tree: 216, city: 252, fog: 288, woods: 324, stage: 360, claim: 396 };

const TAU = 2 * Math.PI, { smooth, frac } = M;
let seed = 1847;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const T1 = V(), T2 = V();
const CONE = new THREE.ConeGeometry(0.5, 1, 18), SPH = new THREE.SphereGeometry(0.5, 20, 14), DOME = new THREE.SphereGeometry(0.5, 20, 10, 0, TAU, 0, Math.PI / 2);
// a tree: a trunk and a cone of foliage, h tall
const tree = (g, x, z, h, { pal = 'paper', name = "Un árbol", tone = 'lo' } = {}) => {
  part(g, cyl(0.06 * h, 0.35 * h, 10), { pal: 'dark', tone, name, pos: [x, 0.175 * h, z] });
  const c = part(g, CONE, { pal, tone, name, pos: [x, 0.62 * h, z] }); c.scale.set(0.42 * h, 0.7 * h, 0.42 * h); return c;
};
// a sphere solid scaled to (sx, sy, sz)
const ball = (g, pos, s, opt) => { const m = part(g, SPH, { ...opt, pos }); m.scale.set(...s); return m; };
// a polyline as a function of t in 0..1 (by length)
const path = pts => {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  return (t, out) => { const d = Math.min(Math.max(t, 0), 1) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; return out.lerpVectors(pts[i - 1], pts[i], (d - L[i - 1]) / (L[i] - L[i - 1] || 1)); };
};

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and SET-1.F: the storm-beaten Heights and the lit Grange, and Catherine between them ----------
  {
    const X = ST.contrast, HX = X - 6, GX = X + 6;
    const moor = asm('moor', root, { title: "El páramo", sub: "las cuatro millas entre las dos casas" });
    slab(moor, 22, 0.3, 8, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El páramo" });
    const ht = asm('heights', root, { title: "Wuthering Heights", sub: "“atmospheric tumult”: viento, una colina, piedra" });
    slab(ht, 8.4, 1.2, 6.4, [HX, 0.6, -0.4], { pal: 'paper', tone: 'lo', name: "La cima de la colina" });
    slab(ht, 3.4, 2.4, 2.4, [HX, 2.4, -1.2], { pal: 'paper', name: "Wuthering Heights: el arquitecto tuvo la previsión de “to build it strong”", ex: [0, 0.8, 0] });
    for (const [dx, dz] of [[-1.7, -0.05], [1.7, -0.05], [-1.7, -2.35], [1.7, -2.35]]) slab(ht, 0.42, 2.5, 0.42, [HX + dx, 2.45, -1.2 + dz + 1.2], { pal: 'dark', tone: 'lo', name: "Las esquinas “defended with large jutting stones”" });
    for (let i = 0; i < 3; i++) slab(ht, 0.3, 0.9, 0.06, [HX - 0.9 + i * 0.9, 2.6, 0.02], { pal: 'ink', tone: 'lo', name: "Una ventana angosta, “deeply set in the wall”" });
    // the firs lean away from the north wind; the thorns stretch one way
    for (let i = 0; i < 3; i++) { const c = part(ht, CONE, { pal: 'dark', tone: 'lo', name: "Un abeto raquítico", pos: [HX + 2.4 + i * 0.6, 1.8, -2.2 + i * 0.3], rot: [0, 0, -0.45] }); c.scale.set(0.45, 1.2, 0.45); }
    for (let i = 0; i < 4; i++) part(ht, cyl(0.04, 1.4, 6), { pal: 'dark', name: "Un espino escuálido", pos: [HX - 3.2 + i * 0.5, 1.7, 1.6], rot: [0, 0, -0.7] });
    const wd = asm('wind', root, { title: "El viento del norte", sub: "“blowing over the edge”" });
    const winds = Array.from({ length: 5 }, () => arrow(wd, 'red', { r: 0.05, head: 0.35, headR: 0.15, name: "El viento" }));
    const gr = asm('grange', root, { title: "Thrushcross Grange", sub: "“a splendid place carpeted with crimson”" });
    slab(gr, 6, 0.24, 4.4, [GX, 0.12, -0.4], { pal: 'blue', name: "La alfombra, carmesí" });
    slab(gr, 6, 3.4, 0.2, [GX, 1.7, -2.6], { pal: 'paper', name: "La pared del salón" });
    slab(gr, 0.2, 3.4, 1.6, [GX - 3, 1.7, -1.8], { pal: 'paper', name: "La pared del salón" });
    slab(gr, 0.2, 3.4, 1.4, [GX - 3, 1.7, 1.1], { pal: 'paper', name: "La pared del salón" });
    slab(gr, 0.2, 1.1, 1.4, [GX - 3, 0.55, -0.3], { pal: 'paper', name: "Bajo la ventana" });
    slab(gr, 6.2, 0.2, 4.6, [GX, 3.5, -0.4], { pal: 'paper', tone: 'lo', name: "“a pure white ceiling bordered by gold”", opacity: 0.35 });
    for (const [dx, dz, w] of [[0.6, -0.8, 1.6], [2.0, 0.6, 0.7], [-0.8, 0.8, 0.7]]) slab(gr, w, 0.7, 0.8, [GX + dx, 0.6, dz], { pal: 'blue', name: "Sillas y mesas forradas de carmesí" });
    const glass = swarm(gr, TOKEN, 19, { pal: 'paper', tone: 'mid', name: "“a shower of glass-drops”", o: [GX + 0.6, 2.6, -0.6], r: 2 });
    const drops = Array.from({ length: 19 }, (_, i) => { const a = i * 2.39996, r = 0.12 * Math.sqrt(i + 0.5); return [GX + 0.6 + r * Math.cos(a), 2.9 - 0.08 * i, -0.6 + r * Math.sin(a)]; });
    part(gr, cyl(0.02, 0.6, 6), { pal: 'dark', name: "Cadenas de plata", pos: [GX + 0.6, 3.15, -0.6] });
    const ca = asm('cathy', root, { title: "Catherine", sub: `afuera, en el páramo; ${M.GRANGE_WEEKS} semanas en el Grange; de vuelta en casa` });
    const wild = pawn(ca, { pal: 'red', name: "Catherine, descalza del páramo", s: 1.1 }), lady = pawn(ca, { pal: 'blue', name: "Catherine, de regreso del Grange", s: 1.1 });
    const walk = path([V(HX + 0.2, 1.2, 0.9), V(HX + 3.6, 1.2, 1.6), V(HX + 4.6, 0, 2.2), V(GX - 4.2, 0, 1.4), V(GX - 3.5, 0, 0.6)]);
    let p = M.contrastU(0);
    labels.push(mark("Wuthering Heights", () => V(HX - 2.6, 5.2, -1.2), 'board'), mark("Thrushcross Grange", () => V(GX - 2.2, 4.6, -0.6), 'board'),
      mark("tormenta · altura · salvajismo", () => V(HX, -0.8, 3.4), "vec red"), mark("refugio · riqueza · buenos modales", () => V(GX, -0.8, 3.4), "vec blue"),
      mark("“atmospheric tumult”", () => V(HX - 2.6, 4.4, 1.4)), mark("“carpeted with crimson”", () => V(GX + 1.6, 3.9, 1.4)),
      live(() => wild.visible ? wild.position.clone().add(V(0, 1.2, 0)) : null, () => "“a wild, hatless little savage”", "vec red"),
      live(() => lady.visible ? lady.position.clone().add(V(0, 1.2, 0)) : null, () => "“you look like a lady now”", "vec blue"));
    ups.push(s => {
      const c = M.clk(s, 'contrast'), u = M.U(s, 'contrast'); p = M.contrastU(u);
      winds.forEach((a, i) => { const t = frac(c / 4 + i / 5), y = 3.4 + 0.9 * Math.sin(i * 2.1); setArrow(a, V(HX - 5.4 + 8 * t, y - 0.4 * t, -2.2 + i * 0.9), V(1.5, -0.25, 0), ends(t, 0.15)); });
      glass.begin(); drops.forEach(([x, y, z], i) => glass.put(x, y, z, 0.5 + 0.12 * Math.sin(TAU * (c / 5 + i / 7)))); glass.end();
      // out as the wild girl, hidden inside, back as the lady; the swap happens unseen
      walk(u < 0.5 ? p.out : 1 - p.back, T1);
      wild.visible = u < 0.42; lady.visible = u > 0.58 && u < 0.97;
      wild.position.copy(T1); lady.position.copy(T1);
      wild.rotation.y = lady.rotation.y = u < 0.5 ? -0.6 : 2.4;
    });
  }

  // ---------- SET-1.A Araby: place from the city to one room; time from the season to dusk ----------
  {
    const X = ST.nest, sz = [[13, 8], [9, 5.8], [5.4, 3.6], [2.8, 2]], TH = 0.8;
    const pl = asm('place', root, { title: "Dónde", sub: M.PLACES.join(' → ') });
    const tiers = sz.map(([w, d], i) => block(pl, i === 3 ? 'red' : i % 2 ? 'base' : 'paper', M.PLACES[i], { tone: i === 3 ? 'mid' : 'lo' }));
    const houses = Array.from({ length: 4 }, () => block(pl, 'paper', "Una casa de la calle, “conscious of decent lives within”", { tone: 'lo' }));
    const boy = pawn(pl, { name: "El niño que cuenta la historia", pos: [X, 4 * TH, 0.2], s: 0.9 });
    const tm = asm('time', root, { title: "Cuándo", sub: M.TIMES.join(' → ') });
    const sun = dot(tm, { r: 0.42, pal: 'blue', name: "El sol de un breve día de invierno" }); sun.userData.home = null;
    const lamps = Array.from({ length: 4 }, (_, i) => {
      part(tm, cyl(0.04, 1.3, 8), { pal: 'dark', name: "Una farola", pos: [X - 3.4 + i * 2.27, TH * 2 + 0.65, 2.6] });
      const h = part(tm, TOKEN, { pal: 'paper', name: "“their feeble lanterns”", pos: [X - 3.4 + i * 2.27, TH * 2 + 1.38, 2.6] }); return h;
    });
    const litMat = shadeMat('blue'), offMat = shadeMat('paper');
    let p = M.nestU(0);
    labels.push(...M.PLACES.map((n, i) => live(() => p.tier[i] > 0.6 && p.out < 0.5 ? V(X - sz[i][0] / 2 - 0.2, (i + 0.5) * TH, sz[i][1] / 2) : null, () => n, 'tick')),
      mark('where', () => V(X - 7.4, 4.0, -3.4), 'board'),
      live(() => p.sun > 0.02 && p.sun < 0.98 ? sun.position.clone().add(V(0.6, 0.5, 0)) : null, () => "invierno: el día corto", "vec blue"),
      live(() => p.lamps > 0.5 && p.out < 0.5 ? V(X + 3.6, TH * 2 + 2.0, 2.6) : null, () => "“dusk fell before we had well eaten our dinners”", 'mark'),
      mark("“North Richmond Street, being blind”", () => V(X + 3.2, TH + 0.5, -3.6)));
    ups.push(s => {
      p = M.nestU(M.U(s, 'nest'));
      const o = 1 - p.out;
      sz.forEach(([w, d], i) => { const g = p.tier[i] * o; tiers[i].visible = g > 0.01; place(tiers[i], X - w / 2, X + w / 2, i * TH, i * TH + TH * Math.max(g, 0.01), -d / 2, d / 2); });
      const g1 = p.tier[1] * o;
      houses.forEach((m, i) => { const x = X - 3.9 + i * 2.6, z = -2.35; m.visible = g1 > 0.01; place(m, x - 0.5, x + 0.5, 2 * TH * g1, 2 * TH * g1 + 1.1 * g1, z - 0.5, z + 0.5); });
      boy.visible = p.tier[3] > 0.9 && o > 0.5;
      const a = p.sun; sun.visible = a > 0.01 && a < 0.99;
      sun.position.set(X + 7 - 14 * a, 1.2 + 3.2 * Math.sin(Math.PI * a), -4.4);
      lamps.forEach((h, i) => { h.material = p.lamps * o > (i + 1) / 5 ? litMat : offMat; });
    });
  }

  // ---------- SET-1.B and SET-1.E The Garden Party: the house up the rise, the lane at the bottom; Laura goes down ----------
  {
    const X = ST.slope;
    const hl = asm('rise', root, { title: "La cuesta", sub: "“a steep rise that led up to the house”; un camino ancho en medio" });
    slab(hl, 8, 3, 6.4, [X - 6.6, 1.5, 0], { pal: 'paper', tone: 'lo', name: "El jardín de los Sheridan, arriba" });
    part(hl, box(5.2, 0.3, 6.4, 0.04), { pal: 'paper', tone: 'lo', name: "La cuesta", pos: [X - 0.6, 1.5, 0], rot: [0, 0, -Math.atan2(3, 4)] });
    slab(hl, 9.6, 0.3, 6.4, [X + 6.4, -0.15, 0], { pal: 'base', tone: 'lo', name: "La hondonada" });
    slab(hl, 1.8, 0.06, 6.4, [X + 2.6, 0.03, 0], { pal: 'paper', tone: 'lo', name: "“A broad road ran between”" });
    const hs = asm('sheridans', root, { title: "La casa de los Sheridan", sub: "carpa, céspedes, rosas, una banda" });
    slab(hs, 4, 2.6, 2.8, [X - 7.4, 4.3, -1.4], { pal: 'blue', name: "La casa de los Sheridan" });
    slab(hs, 0.5, 1.0, 0.5, [X - 8.6, 6.1, -1.4], { pal: 'blue', name: "Una chimenea" }); slab(hs, 0.5, 1.0, 0.5, [X - 6.2, 6.1, -1.4], { pal: 'blue', name: "Una chimenea" });
    part(hs, CONE, { pal: 'paper', name: "La carpa", pos: [X - 4.6, 3.6, 1.4] }).scale.set(2.2, 1.2, 2.2);
    const ln = asm('lane', root, { title: "El callejón", sub: `${M.COTTAGES} “little mean dwellings painted a chocolate brown”` });
    const cx = i => X + 4.6 + i * 1.5;
    for (let i = 0; i < M.COTTAGES; i++) { slab(ln, 1.1, 0.9, 1.0, [cx(i), 0.45, -1.4], { pal: 'red', name: "Una casita" }); slab(ln, 0.2, 0.36, 0.2, [cx(i) + 0.3, 1.08, -1.4], { pal: 'red', name: "Una chimenea" }); }
    const folk = pawns(ln, 6, { pal: 'dark', name: "Lavanderas, deshollinadores, un zapatero remendón; niños", o: [X + 7, 0, 0] });
    folk.begin(); [[4.2, 0.2], [5.7, -0.1], [7.3, 0.4], [8.6, 0.0], [9.6, 0.5], [6.4, 0.9]].forEach(([dx, z]) => folk.put(X + dx, 0, z, 0.8)); folk.end();
    const sm = asm('smoke', root, { title: "El humo", sub: "“great silvery plumes”, y “little rags and shreds”" });
    const plumes = swarm(sm, SPH, 16, { pal: 'paper', tone: 'lo', name: "“great silvery plumes”", o: [X - 7.4, 7, -1.4], r: 5 });
    const rags = swarm(sm, SPH, 30, { pal: 'dark', tone: 'lo', name: "“little rags and shreds of smoke”", o: [X + 7, 1.6, -1.4], r: 6 });
    const la = asm('laura', root, { title: "Laura", sub: "la hija de los Sheridan, enviada con una canasta" });
    const laura = pawn(la, { pal: 'paper', name: "Laura", s: 0.95 });
    const sky = dot(la, { r: 0.5, pal: 'paper', name: "El sol, luego el anochecer" }); sky.userData.home = null;
    const down = path([V(X - 3.4, 3, 1.8), V(X + 1.4, 0, 1.8), V(X + 3.8, 0, 1.6), V(X + 6.2, 0, 0.0)]);
    let walkLook = 0, p = M.slopeU(0);
    labels.push(mark("los Sheridan", () => V(X - 9.4, 7.2, -1.4), 'board'), mark("el callejón", () => V(X + 4.0, 2.4, -1.4), 'board'),
      mark("“great silvery plumes”", () => V(X - 4.8, 8.4, -1.4), "vec blue"), mark("“rags and shreds of smoke”", () => V(X + 8.2, 3.6, -1.4), "vec red"),
      live(() => walkLook < 0.5 ? V(X + 2.6, -0.4, 3.6) : null, () => "“at the very bottom of a steep rise”", 'mark'),
      live(() => walkLook > 0.5 && p.walk > 0.02 && p.walk < 0.5 ? laura.position.clone().add(V(0, 1.3, 0)) : null, () => "“It was just growing dusky”", 'mark'),
      live(() => walkLook > 0.5 && p.walk >= 0.5 && p.out < 0.5 ? laura.position.clone().add(V(0, 1.3, 0)) : null, () => "“The lane began, smoky and dark”", "vec red"));
    ups.push((s, look) => {
      const c = M.clk(s, 'slope'), u = M.U(s, 'slope'); p = M.slopeU(u); walkLook = look.walk || 0;
      plumes.begin(); for (let i = 0; i < 8; i++) for (const dx of [-1.2, 1.2]) { const t = frac(c / M.SMOKE_P + i / 8); plumes.put(X - 7.4 + dx + 1.4 * t, 6.8 + 2.4 * t, -1.4, (0.5 + 0.9 * t) * ends(t, 0.2)); } plumes.end();
      rags.begin(); for (let i = 0; i < M.COTTAGES; i++) for (let k = 0; k < 6; k++) { const t = frac(c / M.SMOKE_P + k / 6 + i * 0.13); rags.put(cx(i) + 0.3 + 0.5 * t + 0.12 * Math.sin(TAU * (t * 2 + i)), 1.3 + 1.7 * t, -1.4, (0.16 + 0.12 * t) * ends(t, 0.2), undefined, (0.16 + 0.12 * t) * ends(t, 0.2) * 0.6); } rags.end();
      // on the page about the change of setting she walks down at dusk; otherwise she stands in the garden
      down(p.walk, T1); T2.set(X - 5, 3, 1.6); laura.position.lerpVectors(T2, T1, walkLook);
      laura.visible = walkLook < 0.5 || p.out < 0.98;
      const d = p.dusk * walkLook; sky.position.set(X + 3 - 3 * d, lerp(9.4, 3.4, d), -4.6);
    });
  }

  // ---------- SET-1.C Usher: each marked phrase darkens one part of the scene; the last fills the narrator's gloom ----------
  {
    const X = ST.usher, LX = X - 8.4;
    const lf = asm('usherleaf', root, { title: "El pasaje", sub: "Poe, “The Fall of the House of Usher” (1839), su comienzo" });
    const L = leaf(lf, M.USHER_LINES.map(l => l.length), { pos: [LX, 0, 0], width: 5.4, gap: 0.5, name: "El pasaje", lineName: i => `“${M.USHER_LINES[i].trim()}”` });
    M.USHER_PHRASES.forEach(ph => L.mark(ph.line, 'red')); L.mark(M.USHER_GLOOM.line, 'blue');
    const sc = asm('domain', root, { title: "La escena que construye", sub: "cielo, nube, suelo, luz, casa" });
    const DX = X + 3.4;
    slab(sc, 10, 0.3, 6, [DX, -0.15, 0], { pal: 'base', tone: 'lo', name: "“a singularly dreary tract of country”" });
    const gnd = part(sc, box(10.02, 0.31, 6.02, 0.04), { name: "“a singularly dreary tract of country”", pos: [DX, -0.15, 0], mat: fader('ink', 0) }); gnd.userData.home = null;
    slab(sc, 10, 6.4, 0.2, [DX, 3.2, -3.1], { pal: 'board', tone: 'faint', name: "El cielo" });
    const dim = part(sc, box(10.02, 6.42, 0.22, 0.04), { name: "“a dull, dark, and soundless day”", pos: [DX, 3.2, -3.08], mat: fader('dark', 0) }); dim.userData.home = null;
    slab(sc, 4, 2.6, 2.4, [DX + 0.6, 1.3, -1.4], { pal: 'paper', name: "The House of Usher" });
    const eyes = [-0.8, 0.8].map(dx => block(sc, 'ink', "“the vacant eye-like windows”"));
    for (let i = 0; i < 3; i++) part(sc, cyl(0.07, 1.8, 8), { pal: 'paper', name: "“white trunks of decayed trees”", pos: [DX - 3.4 + i * 0.6, 0.9, 0.6 - i * 0.5], rot: [0, 0, 0.12 * (i - 1)] });
    const clouds = [[-2.6, 0], [0.4, -0.6], [3.0, 0.2]].map(() => block(sc, 'red', "“the clouds hung oppressively low”"));
    const sun = dot(sc, { r: 0.45, pal: 'paper', name: "“the shades of the evening drew on”" }); sun.userData.home = null;
    const nr = asm('narrator', root, { title: "El narrador", sub: "“a sense of insufferable gloom pervaded my spirit”" });
    pawn(nr, { pal: 'paper', name: "El narrador, a caballo", pos: [DX - 4.2, 0.6, 2.0] });
    slab(nr, 1.3, 0.6, 0.5, [DX - 4.2, 0.3, 2.0], { pal: 'dark', name: "Su caballo" });
    const gloom = block(nr, 'blue', "Su pesadumbre");
    const tk = asm('words', root, { title: "Las palabras marcadas", sub: "cada una llevada a la escena" });
    const tok = swarm(tk, TOKEN, 2, { pal: 'red', tone: 'hi', name: "Una frase en acción", o: [X, 3, 0], r: 12 });
    const btok = swarm(tk, TOKEN, 1, { pal: 'blue', tone: 'hi', name: "“insufferable gloom”", o: [X, 3, 0], r: 12 });
    const TO = { sky: V(DX + 3.4, 5.4, -2.8), clouds: V(DX, 5.6, 0), ground: V(DX + 3, 0.2, 1.6), sun: V(DX + 3.8, 3.6, -2.6), house: V(DX + 0.6, 1.8, -0.1) };
    const G = V(DX - 3.2, 1.4, 2.0);
    let p = M.usherU(0);
    labels.push(...M.USHER_PHRASES.map((ph, i) => live(() => p.go > i + 0.75 && p.out < 0.5 ? TO[ph.to].clone().add(V(0, 0.5, 0.4)) : null, () => `“${ph.words}”`, 'mark')),
      live(() => p.go >= M.USHER_MARKS - 0.02 && p.out < 0.5 ? G.clone().add(V(0.2, 1.6, 0)) : null, () => 'gloom', "vec blue"),
      mark("las palabras", () => V(LX - 3.2, L.height + 0.5, 0), 'board'), mark("la escena que construyen", () => V(DX - 4.6, 6.9, -3), 'board'));
    ups.push(s => {
      p = M.usherU(M.U(s, 'usher'));
      const o = 1 - p.out, step = i => Math.min(Math.max(p.go - i, 0), 1) * o, done = i => smooth(0.75, 1, step(i));
      tok.begin(); btok.begin();
      M.USHER_PHRASES.forEach((ph, i) => { const t = step(i); if (t > 0.02 && t < 0.8) { arcAt(L.at(ph.line), TO[ph.to], 2.2, 1.6, t / 0.8, T1); tok.put(T1.x, T1.y, T1.z, 1.6); } });
      const g = Math.min(Math.max(p.go - (M.USHER_MARKS - 1), 0), 1);
      if (g > 0.05 && g < 0.75) { arcAt(L.at(M.USHER_GLOOM.line), G, 1.4, 2.0, g / 0.75, T1); btok.put(T1.x, T1.y, T1.z, 1.6); }
      tok.end(); btok.end();
      setFade(dim, 0.55 * done(0));
      clouds.forEach((m, i) => { const y = lerp(7.4, 4.4, done(1)), x = DX + [-2.6, 0.4, 3.0][i], z = [0, -0.6, 0.2][i]; place(m, x - 1.5, x + 1.5, y - 0.2, y + 0.2, z - 0.9, z + 0.9); });
      setFade(gnd, 0.35 * done(2));
      sun.position.set(DX + 3.8, lerp(5.6, 0.6, done(3)), -2.6);
      eyes.forEach((m, i) => { const x = DX + 0.6 + (i ? 0.8 : -0.8), h = 0.15 + 0.55 * done(4); place(m, x - 0.32, x + 0.32, 1.7 - h / 2, 1.7 + h / 2, -0.2, -0.12); });
      const gh = 2.4 * smooth(0.75, 1, g) * o; gloom.visible = gh > 0.01; place(gloom, G.x - 0.2, G.x + 0.2, 0.05, 0.05 + gh, G.z - 0.2, G.z + 0.2);
    });
  }

  // ---------- SET-1.C Egdon Heath: the heath goes dark half an hour before the sky ----------
  {
    const X = ST.heath, HX = X - 4.4, H = M.HEATH;
    const ht = asm('heath', root, { title: "Egdon Heath", sub: "“the darkest vegetation”" });
    slab(ht, 8, 0.4, 6, [HX, -0.2, 0], { pal: 'base', tone: 'lo', name: "Egdon Heath" });
    const dark = part(ht, box(8.02, 0.41, 6.02, 0.04), { name: "El páramo, oscureciéndose", pos: [HX, -0.2, 0], mat: fader('ink', 0) }); dark.userData.home = null;
    for (let i = 0; i < 7; i++) { const m = part(ht, DOME, { pal: 'dark', tone: 'lo', name: "“rounds and hollows”", pos: [HX - 3 + rand() * 6, 0, -2.4 + rand() * 4.6] }); m.scale.set(1.4 + rand(), 0.5 + rand() * 0.4, 1.3 + rand()); }
    pawn(ht, { pal: 'paper', name: "Un cortador de aulaga", pos: [HX + 2.2, 0, 1.8], s: 0.8 });
    const sk = asm('heavens', root, { title: "El cielo", sub: "“a tent which had the whole heath for its floor”" });
    slab(sk, 8.4, 0.16, 6.4, [HX, 5.2, 0], { pal: 'board', tone: 'faint', name: "“the hollow stretch of whitish cloud”", opacity: 0.6 });
    const skyDim = part(sk, box(8.42, 0.17, 6.42, 0.04), { name: "El cielo, oscureciéndose", pos: [HX, 5.2, 0], mat: fader('ink', 0) }); skyDim.userData.home = null;
    const B = graphBoard(root, { at: [X + 0.8, 0.2, 0], x: [0, H.span], y: [0, 1], unit: [0.05, 4.4], grid: [30, 0.25], ticks: [30, 0.5] });
    const lt = asm('light', root, { title: "La luz, minuto a minuto", sub: "la curva del páramo es la del cielo, media hora antes" });
    curve(B, lt, M.skyB, 0, H.span, { pal: 'blue', name: "Luz en el cielo" });
    curve(B, lt, M.heathB, 0, H.span, { pal: 'red', name: "Luz en el páramo" });
    const ds = dot(lt, { r: 0.14, pal: 'blue', name: "El cielo ahora" }), dh = dot(lt, { r: 0.14, pal: 'red', name: "El páramo ahora" }); ds.userData.home = dh.userData.home = null;
    const cur = rod(lt, { r: 0.02, pal: 'dark', name: "Ahora" });
    const gap = arrow(lt, 'ink', { r: 0.03, head: 0.22, headR: 0.1, name: "“half an hour”" });
    setArrow(gap, B.P(H.fall - H.lead, 0.5, 0.12), V(H.lead * B.ux, 0, 0));
    const hm = m => { const t = 210 + m, h = Math.floor(t / 60) % 12 || 12; return `${h}:${String(Math.round(t % 60)).padStart(2, '0')}`; };
    let t = 0;
    labels.push(...[0, 30, 60, 90, 120].map(m => ({ cls: 'tick', html: hm(m), at: () => B.P(m, 0).add(V(0.25, -0.3, 0)) })),
      { cls: 'axis', html: 'light', at: () => B.P(0, 1).add(V(0.2, 0.3, 0)) },
      mark('sky', () => B.P(18, M.skyB(18)).add(V(0, 0.35, 0)), "vec blue"), mark('heath', () => B.P(18, M.heathB(18)).add(V(0, -0.45, 0)), "vec red"),
      mark("“half an hour to evening”", () => B.P(H.fall - H.lead / 2, 0.5).add(V(0, 0.4, 0))),
      live(() => V(HX - 4, 6.4, 0), () => `${hm(t)} p. m., un sábado de noviembre`, 'board'));
    ups.push(s => {
      t = M.heathT(M.U(s, 'heath'));
      setFade(dark, 0.75 * (1 - M.heathB(t))); setFade(skyDim, 0.6 * (1 - M.skyB(t)));
      ds.position.copy(B.P(t, M.skyB(t), 0.08)); dh.position.copy(B.P(t, M.heathB(t), 0.08));
      setRod(cur, B.P(t, 0, 0.05), B.P(t, 1, 0.05));
    });
  }

  // ---------- SET-1.D The Yellow Wallpaper: four things in the room, four things they tell about her ----------
  {
    const X = ST.room;
    const rm = asm('nursery', root, { title: "El consultorio", sub: "“nursery first and then playground and gymnasium”" });
    slab(rm, 8, 0.2, 6, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: "El piso" });
    slab(rm, 8, 4.4, 0.2, [X, 2.2, -3], { pal: 'paper', tone: 'lo', name: "La pared del fondo" });
    slab(rm, 0.2, 4.4, 6, [X - 4, 2.2, 0], { pal: 'paper', tone: 'lo', name: "La pared lateral" });
    const ob = asm('things', root, { title: "Lo que hay en ella", sub: M.ROOM.map(r => r.what).join('; ') });
    slab(ob, 1.8, 1.6, 0.06, [X - 1.8, 2.6, -2.88], { pal: 'board', tone: 'lo', name: "“windows that look all ways”" });
    for (let i = 0; i < 5; i++) part(ob, cyl(0.04, 1.6, 8), { pal: 'red', name: "“the windows are barred for little children”", pos: [X - 2.5 + i * 0.35, 2.6, -2.8] });
    for (let i = 0; i < 3; i++) part(ob, new THREE.TorusGeometry(0.24, 0.05, 8, 24), { pal: 'red', name: "“rings and things in the walls”", pos: [X - 3.86, 2.4, -1.4 + i * 1.2], rot: [0, Math.PI / 2, 0] });
    for (const [dx, y, w, h] of [[1.0, 1.9, 1.3, 0.8], [2.3, 1.5, 0.9, 1.0], [1.6, 2.6, 0.8, 0.5], [-3.0, 0.5, 1.2, 0.6]]) slab(ob, w, h, 0.04, [X + dx, y, -2.87], { pal: 'red', name: "El papel, “stripped off … in great patches”" });
    slab(ob, 2.2, 0.6, 3.0, [X + 1.6, 0.5, -1.4], { pal: 'paper', name: "“this great immovable bed”" });
    slab(ob, 2.2, 1.2, 0.16, [X + 1.6, 0.8, -2.86], { pal: 'paper', name: "El armazón de la cama" });
    for (const [dx, dz] of [[-1.0, -0.1], [1.0, -0.1]]) part(ob, cyl(0.06, 0.5, 8), { pal: 'red', name: "“it is nailed down, I believe”", pos: [X + 1.6 + dx, 0.15, -1.4 + 1.5 + dz] });
    const hr = asm('her', root, { title: "El narrador", sub: "una esposa, una “nervous patient”, mantenida en el cuarto de niños" });
    const her = pawn(hr, { pal: 'blue', name: "El narrador", pos: [X - 0.6, 0, 1.4] });
    const tok = swarm(hr, TOKEN, 1, { pal: 'red', tone: 'hi', name: "Lo que dice la habitación", o: [X, 2, 0], r: 8 });
    const FROM = { bars: V(X - 1.8, 2.6, -2.6), rings: V(X - 3.7, 2.4, -0.2), paper: V(X + 1.6, 2.0, -2.7), bed: V(X + 1.6, 0.8, 0.1) };
    const TO = V(X - 0.6, 1.0, 1.4);
    let p = M.roomU(0);
    labels.push(...M.ROOM.map((r, i) => live(() => p.go > i + 0.8 && p.out < 0.5 ? V(X - 4.2, -0.5 - i * 0.62, 3.2) : null, () => `${r.what} → <i>${r.says}</i>`, 'board')),
      mark("“It is a big, airy room”", () => V(X - 3.8, 4.9, -3), 'board'));
    ups.push(s => {
      p = M.roomU(M.U(s, 'room'));
      tok.begin();
      M.ROOM.forEach((r, i) => { const t = Math.min(Math.max(p.go - i, 0), 1) * (1 - p.out); if (t > 0.02 && t < 0.8) { arcAt(FROM[r.key], TO, 1.2, 1.4, t / 0.8, T1); tok.put(T1.x, T1.y, T1.z, 1.5); } });
      tok.end();
      her.scale.setScalar(1 - 0.12 * smooth(0, M.ROOM.length, p.go) * (1 - p.out));
    });
  }

  // ---------- SET-1.G A White Heron: Sylvia climbs the great pine; at the top the world opens ----------
  {
    const X = ST.tree;
    const wd = asm('woods', root, { title: "El bosque", sub: "“a whole forest of sturdy trees, pines and oaks and maples”" });
    slab(wd, 16, 0.3, 8, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El bosque" });
    for (let i = 0; i < 16; i++) { const x = (i % 2 ? 1 : -1) * (2.6 + rand() * 4.6); tree(wd, X + x, -0.6 - rand() * 3, 2.2 + rand() * 1.6); }
    const pn = asm('pine', root, { title: "El gran pino", sub: "“the last of its generation”" });
    part(pn, cyl(0.24, 10, 14, 0.12), { pal: 'paper', name: "El “great rough trunk” del pino", pos: [X, 5, 0] });
    for (let i = 0; i < 5; i++) { const c = part(pn, CONE, { pal: 'paper', tone: 'lo', name: "Las “dark boughs” del pino", pos: [X, 4.6 + i * 1.25, 0] }); c.scale.set(1.3 - i * 0.18, 1.5, 1.3 - i * 0.18); }
    const ok = asm('oak', root, { title: "El roble blanco", sub: "crece a su lado; su rama alta “chafed against the pine trunk”" });
    part(ok, cyl(0.16, 3.6, 12), { pal: 'paper', name: "El roble blanco", pos: [X - 1.5, 1.8, 0.4] });
    ball(ok, [X - 1.5, 3.8, 0.4], [2.2, 1.6, 2.0], { pal: 'paper', tone: 'lo', name: "Las “dark branches and the green leaves” del roble" });
    const wl = asm('world', root, { title: "Lo que ve", sub: "“truly it was a vast and awesome world”" });
    const sea = part(wl, box(4, 0.1, 7, 0.03), { name: "“there was the sea”", pos: [X + 10.2, 0.05, 0], mat: fader('blue', 0) }); sea.userData.home = null;
    const vill = Array.from({ length: 4 }, (_, i) => { const m = part(wl, box(0.6, 0.6, 0.6, 0.03), { name: "“white villages”", pos: [X - 8.8 + (i % 2) * 1.0, 0.3, -2 + i * 1.3], mat: fader('paper', 0) }); m.userData.home = null; return m; });
    const sy = asm('sylvia', root, { title: "Sylvia", sub: "nueve años, en casa en el bosque" });
    const girl = pawn(sy, { pal: 'blue', name: "Sylvia", s: 0.6 });
    const pts = [V(X - 4, 0, 2.4), V(X - 1.7, 0, 0.9), V(X - 1.65, 3.5, 0.75), V(X - 0.42, 3.9, 0.2)];
    for (let i = 0; i <= 60; i++) { const a = 0.4 + i / 60 * 3.2 * TAU, y = 3.9 + i / 60 * 6.2, r = 0.8 - 0.45 * i / 60; pts.push(V(X - r * Math.cos(a), y, r * Math.sin(a) + 0.12)); }
    const climb = path(pts), N = 96;
    const trail = liveTube(N, 0.05, 6), tr = part(sy, trail, { pal: 'red', tone: 'hi', name: "Su ascenso" }); tr.userData.home = null;
    const tp = Array.from({ length: N + 1 }, () => V());
    let p = M.treeU(0);
    labels.push(mark("“the monstrous ladder”", () => V(X + 1.6, 6.2, 0.6)), mark("“like angry talons”", () => V(X + 1.4, 4.4, 0.6)),
      mark("“a great main-mast to the voyaging earth”", () => V(X + 0.6, 11.0, 0)),
      live(() => p.view > 0.5 && p.out < 0.5 ? V(X + 10.2, 0.8, 2.5) : null, () => "“there was the sea”", "vec blue"),
      live(() => p.view > 0.5 && p.out < 0.5 ? V(X - 8.4, 1.4, 2.6) : null, () => "“white villages”", 'mark'));
    ups.push(s => {
      p = M.treeU(M.U(s, 'tree'));
      const o = 1 - p.out, k = p.climb * o;
      for (let i = 0; i <= N; i++) climb(k * i / N, tp[i]);
      trail.update(tp); tr.visible = k > 0.01;
      climb(k, T1); girl.position.copy(T1); girl.visible = o > 0.05;
      setFade(sea, 0.85 * p.view * o); vill.forEach(m => setFade(m, p.view * o));
    });
  }

  // ---------- SET-1.H one city, two speakers: Wordsworth on the bridge at dawn, Blake in the streets at midnight ----------
  {
    const X = ST.city;
    const ct = asm('london', root, { title: "Londres", sub: "“Ships, towers, domes, theatres, and temples”" });
    slab(ct, 18, 0.3, 9, [X, -0.15, -1], { pal: 'base', tone: 'lo', name: "Londres" });
    slab(ct, 18, 0.06, 2.2, [X, 0.03, 2.0], { pal: 'paper', tone: 'lo', name: "El Támesis" });
    for (let i = 0; i < 14; i++) {
      const x = X - 7.6 + i * 1.15, z = -2.2 - (i % 3) * 1.1, h = 0.8 + rand() * 1.8;
      slab(ct, 0.9, h, 0.9, [x, h / 2, z], { pal: 'paper', tone: 'lo', name: i % 4 === 1 ? "Un teatro" : "Una casa" });
      if (i % 5 === 2) part(ct, DOME, { pal: 'paper', name: "Una cúpula", pos: [x, h, z] }).scale.setScalar(0.9);
      if (i % 5 === 4) slab(ct, 0.4, 1.6, 0.4, [x, h + 0.8, z], { pal: 'paper', name: "Una torre" });
    }
    for (let i = 0; i < 3; i++) { slab(ct, 1.0, 0.3, 0.4, [X + 2 + i * 1.8, 0.2, 2.2], { pal: 'paper', name: "Un barco" }); part(ct, cyl(0.03, 1.2, 6), { pal: 'dark', name: "Un mástil", pos: [X + 2 + i * 1.8, 0.9, 2.2] }); }
    slab(ct, 1.4, 0.3, 3.4, [X - 4.8, 0.35, 2.0], { pal: 'paper', name: "Westminster Bridge" });
    slab(ct, 17, 7, 0.2, [X, 3.5, -5.4], { pal: 'board', tone: 'faint', name: "El cielo" });
    const ink = part(ct, box(17.02, 7.02, 0.22, 0.04), { name: "Medianoche", pos: [X, 3.5, -5.38], mat: fader('dark', 0) }); ink.userData.home = null;
    const sun = dot(ct, { r: 0.5, pal: 'paper', name: "El sol al amanecer" }); sun.userData.home = null;
    const cone = (pal, name) => { const g = new THREE.ConeGeometry(2.6, 7, 28, 1, true); g.translate(0, -3.5, 0); const m = part(root, g, { pal, tone: 'faint', name, mat: fader(pal, 0) }); m.userData.home = null; return m; };
    const ww = asm('wordsworth', root, { title: "El hablante de Wordsworth", sub: `en el puente al amanecer (${M.POEM_YEARS.wordsworth})` });
    const wP = pawn(ww, { pal: 'blue', name: "El hablante de Wordsworth", pos: [X - 4.8, 0.5, 2.6] });
    const wC = cone('blue', "Lo que ve"); ww.add(wC);
    const bk = asm('blake', root, { title: "El hablante de Blake", sub: `en las calles “chartered” a medianoche (${M.POEM_YEARS.blake})` });
    const bP = pawn(bk, { pal: 'red', name: "El hablante de Blake", pos: [X + 3.2, 0, -0.6] });
    const bC = cone('red', "Lo que ve"); bk.add(bC);
    const aim = (c, from, to) => { c.position.copy(from); c.quaternion.setFromUnitVectors(V(0, -1, 0), T1.subVectors(to, from).normalize()); };
    aim(wC, V(X - 4.8, 1.1, 2.6), V(X + 0.5, 1.6, -2.6)); aim(bC, V(X + 3.2, 0.6, -0.6), V(X - 2.6, 0.8, 0.0));
    const crowd = pawns(bk, 8, { pal: 'paper', name: "“every face I meet”", o: [X, 0, 0], r: 8 });
    const marks = swarm(bk, TOKEN, 8, { pal: 'red', tone: 'hi', name: "“Marks of weakness, marks of woe”", o: [X, 1, 0], r: 8 });
    const faces = Array.from({ length: 8 }, (_, i) => [X - 3.4 + i * 0.8, -0.6 + (i % 2) * 0.6]);
    let p = M.cityU(0);
    labels.push(live(() => p.morn > 0.5 ? V(X - 4, 6.8, -2) : null, () => "“This City now doth like a garment wear / The beauty of the morning”", 'mark'),
      live(() => p.morn > 0.5 ? V(X - 4.8, 2.0, 3.0) : null, () => "“silent, bare”", "vec blue"),
      live(() => p.morn > 0.5 ? V(X + 1.0, 4.4, -2) : null, () => "“the very houses seem asleep”", 'mark'),
      live(() => p.night > 0.5 ? V(X - 4, 6.8, -2) : null, () => "“I wander through each chartered street”", 'mark'),
      live(() => p.night > 0.5 ? V(X + 3.2, 1.6, -0.2) : null, () => "“A mark in every face I meet”", "vec red"),
      live(() => p.night > 0.5 ? V(X - 1.0, 4.0, -2) : null, () => "“the mind-forged manacles”", 'mark'));
    ups.push(s => {
      const u = M.U(s, 'city'); p = M.cityU(u);
      setFade(wC, 0.22 * p.morn); setFade(bC, 0.22 * p.night); setFade(ink, 0.35 * p.night);
      wP.visible = u < 0.5; bP.visible = u >= 0.5;
      sun.visible = p.morn > 0.02; sun.position.set(X + 6, lerp(0.5, 5.4, p.sun), -5.0);
      crowd.begin(); marks.begin();
      faces.forEach(([x, z], i) => { const g = p.night * smooth(i / 10, i / 10 + 0.2, p.moon); crowd.put(x, 0, z, 0.8 * p.night); if (g > 0.05) marks.put(x, 0.0, z + 0.2, g); });
      crowd.end(); marks.end();
    });
  }

  // ---------- FIG-1.AB Bleak House: fog everywhere, densest at the court, where it becomes a symbol ----------
  {
    const X = ST.fog, R = 8;
    const mp = asm('map', root, { title: "Londres y el estuario", sub: "río, pantanos, alturas, barcos, calles" });
    slab(mp, 18, 0.2, 10, [X, -0.1, 0], { pal: 'board', tone: 'lo', name: "Londres y el estuario" });
    const rv = liveTube(80, 0.16, 8); rv.update(Array.from({ length: 81 }, (_, i) => V(X - 8.6 + i * 0.215, 0.05, 1.2 * Math.sin(i / 80 * 5) + 0.6)));
    part(mp, rv, { pal: 'dark', tone: 'lo', name: "El río" });
    slab(mp, 3.4, 0.08, 2.2, [X + 6.4, 0.04, -2.8], { pal: 'base', name: "“the Essex marshes”" });
    part(mp, DOME, { pal: 'paper', name: "“the Kentish heights”", pos: [X + 6, 0, 3.4] }).scale.set(3.4, 1.0, 2.0);
    for (let i = 0; i < 4; i++) slab(mp, 0.7, 0.3, 0.3, [X - 6 + i * 3.6, 0.2, 1.2 * Math.sin((i * 3.6 + 2.4) / 17.2 * 5) + 0.6], { pal: 'paper', name: i % 2 ? "Un bergantín carbonero" : "Una barcaza" });
    const ch = asm('chancery', root, { title: "El Tribunal de la Cancillería", sub: "Lincoln’s Inn Hall, “at the very heart of the fog”" });
    slab(ch, 2.2, 1.4, 1.6, [X - 0.6, 0.7, -1.6], { pal: 'red', name: "Lincoln’s Inn Hall" });
    pawn(ch, { pal: 'paper', name: "El Lord Canciller", pos: [X - 0.6, 1.4, -1.6], s: 0.7 });
    const ring = part(ch, new THREE.TorusGeometry(1, 0.05, 8, 48), { pal: 'red', tone: 'hi', name: "El símbolo", rot: [Math.PI / 2, 0, 0], pos: [X - 0.6, 0.15, -1.6] }); ring.userData.home = null;
    const fg = asm('fogs', root, { title: "La niebla", sub: "“Fog everywhere”" });
    const fog = new THREE.InstancedMesh(SPH, shadeMat('dark', { opacity: 0.22 }), M.FOG_N);
    fog.userData = { tone: 0, baseTone: 0, part: "Niebla", home: null, ex: V() }; fog.frustumCulled = false; fg.add(fog);
    const puffs = Array.from({ length: M.FOG_N }, () => { const r = R * Math.pow(rand(), 0.8), a = rand() * TAU; return { x: X - 0.6 + r * Math.cos(a), z: -1.6 + r * 0.55 * Math.sin(a), r: r / R, ph: rand(), k: 1 + Math.floor(rand() * 2) }; });
    const MX = new THREE.Matrix4(), QI = new THREE.Quaternion(), P3 = V(), S3 = V();
    let p = M.fogU(0);
    labels.push(mark("“Fog up the river”", () => V(X - 7.6, 1.0, 2.6)), mark("“fog on the Kentish heights”", () => V(X + 6, 1.6, 4.6)), mark("“Fog on the Essex marshes”", () => V(X + 6.4, 0.8, -4.4)),
      live(() => p.sym > 0.5 && p.out < 0.5 ? V(X - 0.6, 3.2, -1.6) : null, () => "niebla = la confusión del tribunal", "vec red"),
      mark("“at the very heart of the fog”", () => V(X - 0.6, -0.4, 0.6)));
    ups.push(s => {
      const c = M.clk(s, 'fog'), u = M.U(s, 'fog'); p = M.fogU(u);
      const o = 1 - p.out;
      // thicker toward the court: each puff swells as the fog comes on, more near the centre
      puffs.forEach((f, i) => {
        const g = smooth(f.r * 0.5, f.r * 0.5 + 0.5, p.thick) * o, a = TAU * (c / M.RUN.fog * f.k + f.ph);
        P3.set(f.x + 0.3 * Math.cos(a), 0.6 + 0.25 * Math.sin(a), f.z + 0.3 * Math.sin(a)); S3.set(1.5 * g * (1.4 - f.r * 0.8), 0.4 * g, 1.5 * g * (1.4 - f.r * 0.8));
        MX.compose(P3, QI, S3); fog.setMatrixAt(i, MX);
      });
      fog.instanceMatrix.needsUpdate = true;
      ring.visible = p.sym > 0.01 && o > 0.02; ring.scale.setScalar(lerp(0.4, 2.2, p.sym));
    });
  }

  // ---------- FIG-1.AC Frost's woods: snow, the darkest evening, the woods' pull, and the road on ----------
  {
    const X = ST.woods;
    const gd = asm('snowfield', root, { title: "La nieve", sub: "“easy wind and downy flake”" });
    slab(gd, 16, 0.3, 8, [X, -0.15, 0], { pal: 'board', tone: 'lo', name: "Nieve" });
    part(gd, cyl(1, 0.06, 40), { pal: 'base', name: "El “frozen lake”", pos: [X + 3.6, 0.03, -1.8] }).scale.set(3.4, 1, 1.6);
    const wd = asm('dark', root, { title: "El bosque", sub: "“lovely, dark and deep”" });
    for (let i = 0; i < 22; i++) tree(wd, X - 7 + rand() * 6.4, -3.4 + rand() * 3.4, 2.4 + rand() * 1.8, { pal: 'dark' });
    const pull = part(wd, new THREE.TorusGeometry(1, 0.05, 8, 48), { pal: 'red', tone: 'hi', name: "La atracción del bosque", rot: [Math.PI / 2, 0, 0], pos: [X - 3.8, 0.1, -1.7] }); pull.userData.home = null;
    const rd = asm('road', root, { title: "La carretera", sub: "“And miles to go before I sleep”" });
    slab(rd, 16, 0.04, 1.2, [X, 0.02, 2.2], { pal: 'blue', tone: 'lo', name: "El camino que sigue" });
    const hz = asm('rider', root, { title: "El hablante y su caballito", sub: "“He gives his harness bells a shake”" });
    const rider = new THREE.Group(); hz.add(rider);
    slab(rider, 1.4, 0.6, 0.5, [0, 1.0, 0], { pal: 'paper', name: "El caballito" });
    slab(rider, 0.4, 0.6, 0.36, [0.8, 1.4, 0], { pal: 'paper', name: "El caballito" });
    for (const [dx, dz] of [[-0.5, -0.15], [-0.5, 0.15], [0.5, -0.15], [0.5, 0.15]]) part(rider, cyl(0.06, 0.7, 6), { pal: 'paper', name: "El caballito", pos: [dx, 0.35, dz] });
    pawn(rider, { pal: 'paper', name: "El hablante", pos: [-0.1, 1.2, 0], s: 0.8 });
    const snow = swarm(gd, TOKEN, M.SNOW_N, { pal: 'paper', tone: 'lo', name: "Un copo suave", o: [X, 4, 0], r: 10 });
    const flakes = Array.from({ length: M.SNOW_N }, () => [X - 8 + rand() * 16, -3.6 + rand() * 7.2, rand()]);
    let p = M.woodsU(0);
    labels.push(mark("bosque: lo desconocido, el descanso", () => V(X - 3.6, 5.6, -2), "vec red"), mark("nieve, la tarde más oscura: quietud, fin del año", () => V(X + 3.6, 4.2, -2)),
      mark("el camino: el deber, el viaje que sigue", () => V(X + 1.0, -0.4, 3.4), "vec blue"),
      live(() => p.stop ? rider.position.clone().add(V(0, 2.6, 0)) : null, () => "“The woods are lovely, dark and deep”", 'mark'),
      live(() => p.leave > 0.05 && p.leave < 0.6 ? rider.position.clone().add(V(0, 2.6, 0)) : null, () => "“But I have promises to keep”", "vec blue"));
    ups.push(s => {
      const c = M.clk(s, 'woods'), u = M.U(s, 'woods'); p = M.woodsU(u);
      snow.begin(); flakes.forEach(([x, z, ph]) => { const t = frac(c / M.SNOW_P + ph); snow.put(x + 0.3 * Math.sin(TAU * (t + ph)), 7.6 - 7.6 * t, z, 0.5 * ends(t, 0.1)); }); snow.end();
      rider.position.set(lerp(lerp(X - 7.4, X - 1.6, p.arrive), X + 6.6, p.leave), 0, 2.2);
      rider.visible = u < 0.96 && u > 0.01;
      const g = smooth(0.2, 0.32, u) * (1 - smooth(0.6, 0.7, u)); pull.visible = g > 0.01; pull.scale.setScalar(lerp(1, 3.6, g));
    });
  }

  // ---------- Trifles: the stage directions as a set; the men go to the stove, the women stay by the door ----------
  {
    const X = ST.stage;
    const st = asm('set', root, { title: "El escenario", sub: "“a gloomy kitchen” en la granja abandonada de John Wright" });
    slab(st, 11, 0.4, 7, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "El escenario" });
    slab(st, 11, 4.6, 0.2, [X, 2.3, -3.4], { pal: 'paper', tone: 'lo', name: "La pared de la cocina" });
    slab(st, 0.2, 4.6, 7, [X - 5.5, 2.3, 0], { pal: 'paper', tone: 'lo', name: "La pared de la cocina" });
    slab(st, 0.2, 4.6, 7, [X + 5.5, 2.3, 0], { pal: 'paper', tone: 'lo', name: "La pared de la cocina" });
    slab(st, 12, 0.3, 0.3, [X, 4.75, 3.5], { pal: 'paper', tone: 'lo', name: "El proscenio" }); for (const d of [-6, 6]) slab(st, 0.3, 4.9, 0.3, [X + d, 2.45, 3.5], { pal: 'paper', tone: 'lo', name: "El proscenio" });
    slab(st, 1.4, 2.6, 0.08, [X - 0.6, 1.3, -3.28], { pal: 'dark', name: "La puerta exterior, al fondo" });
    slab(st, 1.3, 1.1, 1.1, [X - 3.6, 0.55, -1.8], { pal: 'ink', name: "La estufa" });
    part(st, cyl(0.12, 3.2, 10), { pal: 'dark', name: "El tubo de la estufa", pos: [X - 3.6, 2.7, -2.0] });
    const dr = asm('disorder', root, { title: "Señales de trabajo inconcluso", sub: "“left without having been put in order”" });
    slab(dr, 1.8, 1.0, 0.9, [X + 3.6, 0.5, -2.7], { pal: 'paper', name: "El fregadero" });
    for (let i = 0; i < 3; i++) part(dr, cyl(0.22, 0.2, 16), { pal: 'red', name: "“unwashed pans under the sink”", pos: [X + 3.0 + i * 0.55, 0.1, -1.9] });
    slab(dr, 2.4, 0.12, 1.3, [X + 1.4, 1.0, 0.2], { pal: 'paper', name: "La tabla" });
    for (const [dx, dz] of [[-1, -0.5], [1, -0.5], [-1, 0.5], [1, 0.5]]) part(dr, cyl(0.05, 1.0, 6), { pal: 'paper', name: "La tabla", pos: [X + 1.4 + dx, 0.5, 0.2 + dz] });
    slab(dr, 0.9, 0.5, 0.5, [X + 2.0, 1.31, -0.1], { pal: 'paper', name: "La panera" });
    slab(dr, 0.55, 0.26, 0.32, [X + 1.0, 1.19, -0.1], { pal: 'red', name: "“a loaf of bread outside the bread-box”" });
    slab(dr, 0.7, 0.03, 0.45, [X + 1.0, 1.08, 0.5], { pal: 'red', name: "“a dish-towel on the table”" });
    const mn = asm('men', root, { title: "El sheriff, el County Attorney, Hale", sub: "“all are much bundled up and go at once to the stove”" });
    const men = [0, 1, 2].map(i => pawn(mn, { pal: 'paper', name: ["El sheriff", "El County Attorney", "Hale"][i] }));
    const wm = asm('women', root, { title: "Mrs Peters y Mrs Hale", sub: "“stand close together near the door”" });
    const women = [0, 1].map(i => pawn(wm, { pal: 'blue', name: ["Mrs Peters", "Mrs Hale"][i] }));
    const DOOR = V(X - 0.6, 0, -3.0), STOVE = [V(X - 3.6, 0, -0.7), V(X - 2.6, 0, -1.0), V(X - 4.4, 0, -0.6)], NEAR = [V(X - 0.9, 0, -2.0), V(X - 0.3, 0, -2.0)];
    let p = M.stageU(0);
    labels.push(mark("“a gloomy kitchen”", () => V(X - 5.2, 5.8, 3.4), 'board'),
      mark("“unwashed pans under the sink”", () => V(X + 3.6, 1.5, -2.7), 'mark'), mark("“a loaf of bread outside the bread-box”", () => V(X + 2.4, 2.6, -0.1), 'mark'),
      mark("“a dish-towel on the table”", () => V(X + 3.4, -0.6, 3.6), 'mark'),
      live(() => p.men > 0.8 && p.out < 0.5 ? V(X - 4.4, 1.6, 0.8) : null, () => "“go at once to the stove”", 'mark'),
      live(() => p.women > 0.8 && p.out < 0.5 ? V(X - 2.8, -0.6, 3.6) : null, () => "“stand close together near the door”", "vec blue"));
    ups.push(s => {
      p = M.stageU(M.U(s, 'stage'));
      const o = p.out < 0.99;
      men.forEach((m, i) => { const g = smooth(i * 0.12, i * 0.12 + 0.76, p.men); m.position.lerpVectors(DOOR, STOVE[i], g); m.visible = p.men > 0.01 && o; });
      women.forEach((m, i) => { m.position.lerpVectors(DOOR, NEAR[i], p.women); m.visible = p.women > 0.01 && o; m.rotation.y = 0.8 * p.look * (i ? -1 : 1); });
    });
  }

  // ---------- writing about setting: detail → function → claim ----------
  {
    const X = ST.claim, LX = X - 9;
    const lf = asm('fromeleaf', root, { title: "El pasaje", sub: "Wharton, Ethan Frome (1911): el narrador ve conducir a Ethan" });
    const L = leaf(lf, M.FROME_LINES.map(l => l.length), { pos: [LX, 0, 0], width: 5.6, gap: 0.5, lineName: i => `“${M.FROME_LINES[i]}”` });
    M.FROME_MARKS.forEach(m => L.mark(m.line, 'red'));
    const dt = asm('details', root, { title: "Los detalles", sub: "tres frases que funden al hombre con el lugar" });
    const cubes = M.FROME_MARKS.map(() => block(dt, 'red', "Un detalle"));
    const fn = asm('function', root, { title: "Su función", sub: "lo que hacen los detalles: convertir el paisaje en su vida interior" });
    const fb = block(fn, 'paper', "Función");
    const cl = asm('claim', root, { title: "La afirmación", sub: "una interpretación defendible, construida a partir de los detalles" });
    const cb = block(cl, 'blue', "La afirmación");
    const a1 = arrow(root, 'ink', { r: 0.04, head: 0.3, headR: 0.13, name: "porque" }), a2 = arrow(root, 'ink', { r: 0.04, head: 0.3, headR: 0.13, name: "así que" });
    const tok = swarm(dt, TOKEN, 1, { pal: 'red', tone: 'hi', name: "Un detalle en camino", o: [X, 2, 0], r: 10 });
    const DX = X + 0.4, FX = X + 3.6, CX = X + 7.0, cube = i => V(DX, 0.35 + i * 0.75, 0.3);
    let p = M.claimU(0);
    labels.push(mark('detail', () => V(DX - 0.6, 3.2, 0), 'board'), mark('function', () => V(FX - 0.8, 3.2, 0), 'board'), mark('claim', () => V(CX - 0.6, 3.2, 0), 'board'),
      ...M.FROME_MARKS.map((m, i) => live(() => p.go > i + 0.8 && p.out < 0.5 ? cube(i).add(V(-0.75, 0, 0.6)) : null, () => `“${m.words}”`, 'tick')),
      live(() => p.fn > 0.6 && p.out < 0.5 ? V(FX, -0.4, 1.2) : null, () => "hombre y paisaje son uno", 'mark'),
      live(() => p.claim > 0.6 && p.out < 0.5 ? V(CX - 0.6, -1.4, 1.2) : null, () => "su silencio es el del invierno", "vec blue"));
    ups.push(s => {
      p = M.claimU(M.U(s, 'claim'));
      const o = 1 - p.out;
      tok.begin();
      M.FROME_MARKS.forEach((m, i) => {
        const t = Math.min(Math.max(p.go - i, 0), 1) * o, at = cube(i);
        if (t > 0.02 && t < 0.8) { arcAt(L.at(m.line), at, 1.6, 1.4, t / 0.8, T1); tok.put(T1.x, T1.y, T1.z, 1.4); }
        const g = smooth(0.75, 1, t); cubes[i].visible = g > 0.01; place(cubes[i], at.x - 0.6 * g, at.x + 0.6 * g, at.y - 0.3 * g, at.y + 0.3 * g, -0.3, 0.3 + 0.6 * g);
      });
      tok.end();
      const f = p.fn * o, k = p.claim * o;
      fb.visible = f > 0.01; place(fb, FX - 0.9, FX + 0.9, 0, 2.4 * f + 0.001, -0.6, 0.6);
      cb.visible = k > 0.01; place(cb, CX - 1.1, CX + 1.1, 0, 2.6 * k + 0.001, -0.7, 0.7);
      setArrow(a1, V(DX + 0.75, 1.1, 0.3), V(FX - DX - 1.8, 0, 0), f); setArrow(a2, V(FX + 1.0, 1.1, 0.3), V(CX - FX - 2.2, 0, 0), k);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
