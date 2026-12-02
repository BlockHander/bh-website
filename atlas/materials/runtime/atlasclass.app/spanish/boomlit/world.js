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
    const mp = asm('map', root, { title: 'Latin America', sub: 'where the unit’s authors wrote from' });
    const map = hexMap(mp, 'americas', { at: [X, 0, -3], width: 24, crop: [-118, -34, -56, 33], graticule: 10, name: 'Land' });
    const countries = [...new Set(M.WORKS.map(w => w.country))];
    const cl = asm('countries', root, { title: 'The authors’ countries', sub: countries.join(', ') });
    const layers = Object.fromEntries(countries.map(c => [c, map.layer(cl, { pal: 'red', name: c, lift: 0.5, grow: 0, where: t => t.country === c })]));
    const pn = asm('pins', root, { title: 'The places', sub: [...new Set(M.WORKS.map(w => w.city))].join(' · ') });
    const seen = new Set();
    for (const w of M.WORKS) if (!seen.has(w.city)) { seen.add(w.city); map.pin(pn, ...w.place, { pal: 'ink', name: w.city, s: 2.2 }); }
    const tlA = asm('timeline', root, { title: 'The works, by year', sub: `${M.TL.from}–${M.TL.to}; the Boom decade in blue` });
    const tl = timeline(tlA, { at: [X, 0, 14], from: M.TL.from, to: M.TL.to, width: 24, step: 5, label: 10, name: 'The years' });
    tl.span(M.BOOM.from, M.BOOM.to, { pal: 'blue', name: 'The Boom: the 1960s', row: -1, h: 0.14 });
    const ticks = M.WORKS.map((w, i) => { const m = part(tlA, box(0.16, 0.7, 0.16, 0.03), { pal: 'paper', tone: 'mid', name: `${w.title} (${w.year})`, pos: [tl.X(w.year).x, 0.45, 14 + 0.24 * (i % 2)] }); return m; });
    const litMat = shadeMat('red'), offMat = shadeMat('paper');
    let k = 0;
    labels.push(...tl.tickLabels(), mark('the Boom', () => tl.X(M.BOOM.from + 5, 0.3).add(V(-0.6, 0, -0.9)), 'vec blue'),
      live(() => ticks[k].position.clone().add(V(0, 0.7, 0)), () => `“${M.WORKS[k].title}” · ${M.WORKS[k].year}`, 'vec red'),
      live(() => map.P(...M.WORKS[k].place, 1.6), () => `${M.WORKS[k].author}`, 'mark'),
      mark('Ciudad de México', () => map.P(-99.1, 19.4, 0.6).add(V(1.2, 0, 0.3)), 'tick'), mark('Buenos Aires', () => map.P(-58.4, -34.6, 0.6).add(V(1.4, 0, 0)), 'tick'));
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
    const yo = asm('yo', root, { title: '“yo”', sub: 'the private self who walks Buenos Aires and lives' });
    slab(yo, 3.4, 0.2, 3.4, [YX, 0.1, 0], { pal: 'base', tone: 'lo', name: 'The private ground' });
    pawn(yo, { pal: 'blue', name: 'Yo, the one who lives', pos: [YX, 0.2, 0], s: 1.6 });
    const bo = asm('borges', root, { title: '“Borges”', sub: 'the public author: the name in the biographical dictionary' });
    slab(bo, 2.4, 1.6, 2.4, [BX, 0.8, 0], { pal: 'paper', tone: 'lo', name: 'A plinth: fame' });
    pawn(bo, { pal: 'red', name: 'Borges, the author', pos: [BX, 1.6, 0], s: 2.2 });
    const pg = asm('pagina', root, { title: 'This page', sub: 'written by one of the two; the narrator cannot say which' });
    const L = leaf(pg, [44, 52, 38, 50, 46, 30, 48, 20], { pos: [X, 0, -1.2], width: 2.6, gap: 0.36, name: 'The page', lineName: () => 'A line of the page' });
    const tk = asm('gustos', root, { title: 'The tastes', sub: M.TASTES.join(', ') });
    const toks = swarm(tk, TOKEN, M.TASTES.length, { pal: 'blue', tone: 'hi', name: 'A taste', o: [X, 2, 0], r: 8 });
    const at = (i, side) => V(side + 1.4 * Math.cos(i * 1.05), side === YX ? 0.6 + 0.25 * i : 3.4 + 0.25 * i, 1.4 * Math.sin(i * 1.05));
    const q = asm('pregunta', root, { title: 'The last line', sub: '“No sé cuál de los dos escribe esta página.”' });
    const qm = part(q, RING, { pal: 'red', tone: 'hi', name: 'Which of the two?', rot: [0, 0, 0], pos: [X, L.height + 0.8, -1.2] }); qm.userData.home = null; qm.scale.setScalar(0.5);
    let p = M.borgesU(0);
    labels.push(mark('yo', () => V(YX, 2.0, 0), 'vec blue'), mark('Borges', () => V(BX, 4.4, 0), 'vec red'),
      ...M.TASTES.map((t, i) => live(() => p.go > i + 0.9 && p.out < 0.5 ? at(i, BX).add(V(0.3, 0.3, 0)) : null, () => t, 'tick')),
      live(() => p.page > 0.5 && p.out < 0.5 ? V(X, L.height + 1.6, -1.2) : null, () => '“No sé cuál de los dos escribe esta página.”', 'qmark'));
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
    const lg = asm('linajes', root, { title: 'The two lineages', sub: `Johannes Dahlmann (arrived ${M.SUR.arrived}) · Francisco Flores, killed on the frontier` });
    slab(lg, 1.0, 2.6, 1.0, [X - 10, 1.3, -3.5], { pal: 'blue', name: 'Johannes Dahlmann, a German pastor: the European line' });
    slab(lg, 1.0, 2.6, 1.0, [X - 8.4, 1.3, -3.5], { pal: 'red', name: 'Francisco Flores, a soldier lanced on the frontier: the criollo line Dahlmann chose' });
    const ci = asm('ciudad', root, { title: 'Buenos Aires', sub: 'the library, the sanatorium: the city' });
    slab(ci, 7, 0.2, 5, [X - 6.5, 0.1, 1], { pal: 'base', tone: 'lo', name: 'The city' });
    slab(ci, 2, 1.4, 1.4, [X - 8, 0.9, 1.6], { pal: 'blue', name: 'The library on calle Córdoba' });
    slab(ci, 2, 1.8, 1.4, [X - 4.8, 1.1, -0.4], { pal: 'blue', name: 'The sanatorium' });
    const tr = asm('tren', root, { title: 'The train south', sub: 'out of the city and into the past' });
    const rail = rod(tr, { r: 0.05, pal: 'ink', tone: 'mid', name: 'The railway south' }); setRod(rail, V(X - 3, 0.05, 1.2), V(X + 4, 0.05, 1.2));
    const ll = asm('llanura', root, { title: 'The plain', sub: 'the almacén, the gaucho, the knife: the South' });
    slab(ll, 9, 0.12, 6, [X + 7.5, 0.06, 1], { pal: 'red', tone: 'lo', name: 'The plain' });
    slab(ll, 1.6, 1.0, 1.2, [X + 5.2, 0.62, -0.6], { pal: 'paper', name: 'The almacén' });
    const knife = part(ll, box(0.9, 0.05, 0.1, 0.01), { pal: 'ink', tone: 'hi', name: 'The dagger the old gaucho throws him', pos: [X + 7.4, 0.3, 1.8] }); knife.userData.home = null;
    const da = asm('dahlmann', root, { title: 'Juan Dahlmann', sub: `a librarian, ${M.SUR.year}` });
    const man = pawn(da, { pal: 'paper', name: 'Juan Dahlmann', s: 1.2 });
    const walk = path([V(X - 8, 0.2, 3), V(X - 4.8, 0.2, 1.2), V(X - 3, 0.2, 1.6), V(X + 4, 0.2, 1.6), V(X + 5.2, 0.12, 0.6), V(X + 8.6, 0.12, 2.2)]);
    const dr = asm('sueno', root, { title: 'The dream reading', sub: 'perhaps he never left the sanatorium' });
    const dome = part(dr, new THREE.SphereGeometry(1, 32, 16, 0, TAU, 0, Math.PI / 2), { pal: 'blue', tone: 'faint', name: 'Perhaps all of it a dream in the sanatorium', mat: fader('blue', 0) });
    dome.userData.home = null; dome.scale.set(8.6, 3.2, 4.6); dome.position.set(X + 3.4, 0, 1);
    const tie = rod(dr, { r: 0.04, pal: 'blue', tone: 'mid', name: 'The sanatorium and the plain' });
    let p = M.surU(0);
    labels.push(mark('la biblioteca', () => V(X - 8, 2.0, 2.6), 'tick'), mark('el sanatorio', () => V(X - 4.8, 2.4, 0), 'tick'), mark('el almacén', () => V(X + 5.2, 1.6, -0.2), 'tick'),
      mark('la ciudad · civilización', () => V(X - 6.5, -0.6, 4.2), 'vec blue'), mark('la llanura · barbarie', () => V(X + 7.5, -0.6, 4.6), 'vec red'),
      mark('Dahlmann', () => V(X - 10, 3.0, -3.5), 'tick'), mark('Flores', () => V(X - 8.4, 3.0, -3.5), 'tick'),
      live(() => p.dream > 0.5 && p.out < 0.5 ? V(X + 3.4, 3.8, 1) : null, () => '¿un sueño en el sanatorio?', 'vec blue'));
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
    const rd = asm('camino', root, { title: 'The road at night', sub: 'from the hills toward Tonaya' });
    slab(rd, 18, 0.2, 6, [X - 2, -0.1, 0.5], { pal: 'base', tone: 'lo', name: 'The hills' });
    const road = rod(rd, { r: 0.08, pal: 'paper', tone: 'lo', name: 'The road' }); setRod(road, A.clone().setY(0.02), B.clone().setY(0.02));
    const tw = asm('tonaya', root, { title: 'Tonaya', sub: 'the town with a doctor, the end of the walk' });
    for (let i = 0; i < 5; i++) slab(tw, 0.9, 0.7 + 0.2 * (i % 2), 0.9, [X + 6 + 1.1 * (i % 3), 0.4, -1.8 + 1.0 * Math.floor(i / 3)], { pal: 'paper', name: 'A house of Tonaya' });
    const lu = asm('luna', root, { title: 'The moon', sub: 'the night’s only light; their shadow is one' });
    const moon = dot(lu, { r: 0.6, pal: 'paper', name: 'The moon' }); moon.position.set(X - 2, 6.5, -4);
    const fa = asm('padre', root, { title: 'The father', sub: 'old, carrying his grown son on his shoulders' });
    const dad = pawn(fa, { pal: 'blue', name: 'The father', s: 1.3 });
    const so = asm('hijo', root, { title: 'Ignacio', sub: 'the son, wounded; a thief and a killer; perhaps already dead' });
    const son = new THREE.Group(); so.add(son);
    const sonP = pawn(son, { pal: 'red', name: 'Ignacio, on his father’s shoulders', s: 1.1 }); sonP.position.set(0, 0.95, 0);
    const pr = asm('perros', root, { title: 'The barking', sub: 'heard only when they arrive' });
    const rings = Array.from({ length: 3 }, () => { const r = part(pr, RING, { pal: 'red', tone: 'hi', name: 'The dogs barking', rot: [Math.PI / 2, 0, 0], mat: fader('red', 0) }); r.userData.home = null; return r; });
    let p = M.perrosU(0);
    labels.push(mark('Tonaya', () => V(X + 7.2, 2.0, -1.8), 'board'),
      live(() => p.walk > 0.05 && p.walk < 0.95 ? dad.position.clone().add(V(0, 2.7, 0)) : null, () => '“¿No oyes ladrar los perros?”', 'vec blue'),
      live(() => p.bark > 0.3 && p.out < 0.5 ? V(X + 7.2, 3.2, -1.2) : null, () => 'the dogs bark: hope, too late', 'vec red'));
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
    const hs = asm('casa', root, { title: 'The house', sub: 'Filiberto’s old family house in Mexico City, and its basement' });
    slab(hs, 8, 0.2, 5, [X, 1.5, 0], { pal: 'paper', tone: 'lo', name: 'The ground floor' });
    slab(hs, 8, 3.4, 0.2, [X, 1.6, -2.5], { pal: 'paper', tone: 'lo', name: 'The wall' });
    slab(hs, 0.2, 3.4, 5, [X - 4, 1.6, 0], { pal: 'paper', tone: 'lo', name: 'The wall' });
    slab(hs, 8, 0.2, 5, [X, -1.6, 0], { pal: 'base', tone: 'lo', name: 'The basement floor' });
    const wt = asm('agua', root, { title: 'The water', sub: 'leaks flood the basement; the statue drinks it' });
    const water = block(wt, 'blue', 'The water in the basement', { opacity: 0.35 });
    const cm = asm('chacmool', root, { title: 'The Chac Mool', sub: 'a statue of the rain god, bought at La Lagunilla, coming to life' });
    const stone = new THREE.Group(), flesh = new THREE.Group(); cm.add(stone, flesh);
    // a reclining figure: legs bent up, torso raised on the elbows, the head turned, a bowl on the belly
    const fig = (g, pal, name) => {
      slab(g, 1.6, 0.4, 0.8, [0, 0.2, 0], { pal, name });
      slab(g, 0.4, 0.9, 0.7, [0.9, 0.45, 0], { pal, name });
      slab(g, 0.8, 0.5, 0.7, [-0.7, 0.55, 0], { pal, name });
      part(g, SPH, { pal, name, pos: [-1.1, 1.0, 0.1] }).scale.setScalar(0.55);
      part(g, cyl(0.25, 0.12, 20), { pal, name, pos: [0, 0.46, 0] });
    };
    fig(stone, 'dark', 'The Chac Mool: stone'); fig(flesh, 'red', 'The Chac Mool: alive');
    stone.position.set(X, -1.5, 0); flesh.position.copy(stone.position);
    const sea = asm('acapulco', root, { title: 'Acapulco', sub: 'where Filiberto flees, and drowns' });
    slab(sea, 5, 0.1, 5, [X + 8, -0.05, 0], { pal: 'blue', tone: 'lo', name: 'The sea at Acapulco', opacity: 0.5 });
    const fi = asm('filiberto', root, { title: 'Filiberto', sub: 'a clerk; his diary tells the story' });
    const fil = pawn(fi, { pal: 'paper', name: 'Filiberto', s: 1.2 });
    const dy = asm('diario', root, { title: 'The diary', sub: 'read by the friend who brings home the body' });
    const D = leaf(dy, [40, 46, 30, 48, 42, 36, 44, 22], { pos: [X - 7.2, 0, 1], width: 2.2, gap: 0.34, name: 'Filiberto’s diary', lineName: () => 'An entry' });
    const flee = path([V(X + 1, 1.6, 1), V(X + 4.2, 1.6, 1.6), V(X + 8, 0, 0.4)]);
    let p = M.chacU(0);
    labels.push(mark('el sótano', () => V(X + 3.4, -0.6, 2.6), 'tick'), mark('Acapulco', () => V(X + 8, 0.8, -2.2), 'board'),
      live(() => p.flesh > 0.5 && p.out < 0.5 ? V(X - 1.1, 0.4, 0.6) : null, () => 'stone → flesh', 'vec red'),
      live(() => p.door > 0.5 && p.out < 0.5 ? V(X - 2, 3.6, 1) : null, () => 'at the door: “un indio amarillo”', 'vec red'));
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
    const ci = asm('ciudad2', root, { title: 'The city and the hospital', sub: 'the motorcycle, the accident, the ward: read first as real' });
    const top = new THREE.Group(); ci.add(top);
    slab(top, 10, 0.2, 5, [0, 0, 0], { pal: 'blue', tone: 'lo', name: 'The plane of the city', opacity: 0.6 });
    for (let i = 0; i < 4; i++) slab(top, 1, 1 + 0.4 * i, 1, [-3.6 + 2.4 * i, 0.6 + 0.2 * i, -1.6], { pal: 'paper', tone: 'lo', name: 'A building of the city' });
    slab(top, 1.6, 0.4, 0.8, [2.6, 0.3, 1.2], { pal: 'paper', name: 'A hospital bed: lying face up' });
    const sj = asm('selva', root, { title: 'The jungle', sub: 'a Moteca fleeing the Aztecs’ guerra florida' });
    const bot = new THREE.Group(); sj.add(bot);
    slab(bot, 10, 0.2, 5, [0, 0, 0], { pal: 'red', tone: 'lo', name: 'The plane of the jungle', opacity: 0.6 });
    for (let i = 0; i < 6; i++) { const c = part(bot, new THREE.ConeGeometry(0.4, 1.4, 12), { pal: 'paper', tone: 'lo', name: 'The jungle', pos: [-4 + 1.4 * i, 0.8, -1.6 + 0.4 * (i % 2)] }); }
    slab(bot, 1.6, 0.5, 1.0, [3, 0.35, 1.2], { pal: 'dark', name: 'The sacrificial stone' });
    top.position.set(X, HI, 0); bot.position.set(X, LO, 0);
    const mn = asm('hombre', root, { title: 'The man', sub: 'one consciousness, two worlds; each wakes from the other' });
    const man = pawn(mn, { pal: 'ink', name: 'The man', s: 1.1 });
    const tm = asm('tiempo', root, { title: 'The episodes', sub: M.EPISODES.join(' → ') });
    const steps = M.EPISODES.map((e, i) => part(tm, box(0.8, 0.3, 0.6, 0.03), { pal: M.PLANE[i] ? 'blue' : 'red', tone: 'mid', name: e, pos: [X - 3.5 + 1.4 * i, 0, 4.2] }));
    const cur = arrow(tm, 'ink', { r: 0.04, head: 0.25, headR: 0.12, name: 'Now' });
    let p = M.nocheU(0);
    const yOf = pl => lerp(pl ? HI : LO, pl ? LO : HI, p.swap);
    labels.push(live(() => V(X - 5.6, yOf(1) + 0.6, 2.6), () => p.swap > 0.5 ? 'the city: the dream' : 'the city', 'vec blue'),
      live(() => V(X - 5.6, yOf(0) + 0.6, 2.6), () => p.swap > 0.5 ? 'the jungle: the waking' : 'the jungle: a dream?', 'vec red'),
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
    const tn = asm('pueblo', root, { title: 'The town', sub: 'hot, shut for the siesta; then watching' });
    slab(tn, 16, 0.2, 9, [X, -0.1, 0], { pal: 'base', tone: 'lo', name: 'The town' });
    const fronts = Array.from({ length: M.WINDOWS }, (_, i) => { const x = X - 5 + 1.3 * (i % 5), z = i < 5 ? -2.6 : 2.6; slab(tn, 1.1, 1.3, 1.0, [x, 0.65, z], { pal: 'paper', tone: 'lo', name: 'A house shut for the siesta' }); return V(x, 0, z + (i < 5 ? 0.7 : -0.7)); });
    const ch = asm('casacural', root, { title: 'The priest’s house', sub: 'where she asks for the key to the cemetery' });
    slab(ch, 1.8, 1.8, 1.6, [X + 3.6, 0.9, -2.4], { pal: 'paper', name: 'The parish house' });
    const tr = asm('tren2', root, { title: 'The train', sub: 'through the banana plantations, in the heat' });
    const train = slab(tr, 3, 0.8, 0.9, [X - 8, 0.4, 0], { pal: 'paper', name: 'The train' }); train.userData.home = null;
    const md = asm('madre', root, { title: 'The mother', sub: 'Carlos Centeno’s mother: upright, in mourning, she does not hide' });
    const mom = pawn(md, { pal: 'red', name: 'The mother', s: 1.25 });
    const hj = asm('nina', root, { title: 'The daughter', sub: 'twelve, holding the flowers' });
    const girl = pawn(hj, { pal: 'blue', name: 'The daughter', s: 0.9 });
    const gz = asm('mirada', root, { title: 'The town’s gaze', sub: 'faces at every window, children at the door' });
    const eyes = pawns(gz, M.WINDOWS + 6, { pal: 'dark', name: 'The townspeople', o: [X, 0, 0], r: 10 });
    const walk = path([V(X - 6, 0, 0.4), V(X + 1, 0, 0.4), V(X + 3.6, 0, -1.2), V(X + 3.6, 0, 0.6), V(X + 7, 0, 0.6)]);
    let p = M.siestaU(0);
    labels.push(mark('la casa cural', () => V(X + 3.6, 2.4, -2.4), 'tick'),
      live(() => p.gaze > 0.4 && p.out < 0.5 ? V(X - 2, 2.6, 2.6) : null, () => 'el pueblo mira', 'vec grey'),
      live(() => p.walk > 0.05 && p.out < 0.5 ? mom.position.clone().add(V(0, 1.4, 0)) : null, () => 'la madre', 'vec red'));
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
    const bc = asm('playa', root, { title: 'The beach and the sea', sub: 'a barren cape; the sea that brings him and takes him back' });
    slab(bc, 16, 0.2, 4, [X, -0.1, 3], { pal: 'base', tone: 'lo', name: 'The beach' });
    slab(bc, 16, 0.1, 4, [X, -0.15, 7], { pal: 'blue', tone: 'lo', name: 'The sea', opacity: 0.5 });
    const vl = asm('aldea', root, { title: 'The village', sub: `about ${M.HOUSES} houses of boards, with no flowers` });
    const H = Array.from({ length: M.HOUSES }, (_, i) => { const x = X - 7 + 1.5 * (i % 10), z = -2.6 + 1.6 * Math.floor(i / 10); const b = block(vl, 'paper', 'A house of the village'); return { b, x, z }; });
    const paint = shadeMat('blue'), bare = shadeMat('paper');
    const dm = asm('ahogado', root, { title: 'The drowned man', sub: 'Esteban: the tallest, strongest, most handsome man they had ever seen' });
    const body = new THREE.Group(); dm.add(body);
    slab(body, 3.4, 0.5, 0.9, [0, 0.25, 0], { pal: 'red', name: 'The drowned man, too big for any house' });
    part(body, SPH, { pal: 'red', name: 'The drowned man', pos: [2.0, 0.35, 0] }).scale.setScalar(0.7);
    const lk = asm('mujeres', root, { title: 'The women', sub: 'they clean him, name him, sew him clothes' });
    const women = pawns(lk, 8, { pal: 'paper', name: 'The village women', o: [X, 0, 2.6], r: 6 });
    let p = M.ahogadoU(0);
    labels.push(live(() => p.grow > 0.5 && p.out < 0.5 ? body.position.clone().add(V(0, 1.2, 0)) : null, () => 'hipérbole: he grows as they look', 'vec red'),
      live(() => p.paint > 0.5 && p.out < 0.5 ? V(X, 2.2, -2.6) : null, () => 'the houses repainted, the doors widened', 'vec blue'));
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
    const bl = asm('belisa', root, { title: 'Belisa Crepusculario', sub: 'she sells words: verses, letters, insults, dreams' });
    const bel = pawn(bl, { pal: 'red', name: 'Belisa Crepusculario', pos: [X - 6, 0, 0], s: 1.3 });
    slab(bl, 1.8, 0.7, 1, [X - 6, 0.35, 1.2], { pal: 'paper', name: 'Her stall' });
    const co = asm('coronel', root, { title: 'The Colonel', sub: 'a warlord who wants to be President' });
    const col = pawn(co, { pal: 'blue', name: 'The Colonel', s: 1.5 });
    const sp = asm('discurso', root, { title: 'The speech', sub: 'written for him, to win the people' });
    const S = leaf(sp, [30, 36, 26, 34, 28], { pos: [X + 1, 0, -2.4], width: 1.8, gap: 0.36, name: 'The speech', lineName: () => 'A line of the speech' });
    const cr = asm('pueblo2', root, { title: 'The crowd', sub: 'who vote for the voice' });
    const crowd = pawns(cr, M.CROWD, { pal: 'paper', name: 'The crowd', o: [X + 5, 0, 1], r: 6 });
    const wd = asm('dospalabras', root, { title: 'The two words', sub: 'her gift, secret: the reader never learns them' });
    const two = swarm(wd, TOKEN, 2, { pal: 'red', tone: 'hi', name: 'One of the two words', o: [X, 1.5, 0], r: 8 });
    const words = swarm(sp, TOKEN, 10, { pal: 'paper', tone: 'mid', name: 'The speech’s words', o: [X + 3, 1.5, 0], r: 8 });
    const homeC = V(X + 1, 0, 0.8), nearB = V(X - 4.6, 0, 0.4);
    let p = M.palabrasU(0);
    labels.push(mark('“Belisa Crepusculario”', () => V(X - 6, 2.4, 0), 'vec red'),
      live(() => p.two > 0.3 && p.out < 0.5 ? col.position.clone().add(V(0, 2.4, 0)) : null, () => 'two words, only for him', 'vec red'),
      live(() => p.crowd > 0.5 && p.out < 0.5 ? V(X + 5, 1.8, 1) : null, () => 'the speech: for everyone', 'mark'));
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
    const lf = asm('fatal', root, { title: '“Lo fatal”', sub: 'Rubén Darío, Cantos de vida y esperanza (1905): not on the required list' });
    const P = estrofas(lf, M.FATAL_SIZES, M.FATAL.map(l => l.length), { pos: [LX, 0, 0], width: 4.2, gap: 0.36, name: '“Lo fatal”', lineName: i => `“${M.FATAL[i]}”` });
    const rq = asm('borgesyo', root, { title: '“Borges y yo”', sub: 'the required work, in your own summary: one line at most from it' });
    const R = leaf(rq, [40, 44, 36, 42, 30, 44, 38, 26], { pos: [RX, 0, 0], width: 3.2, gap: 0.42, name: 'Your notes on “Borges y yo”', lineName: () => 'A note' });
    const th = asm('tema', root, { title: 'The theme', sub: 'la introspección: the self examining the self' });
    const T = block(th, 'blue', 'The theme: la introspección');
    const ties = M.FATAL_MARKS.map(() => lazo(th, { pal: 'red', name: 'A device at work' }));
    const tie2 = [lazo(th, { pal: 'red', name: 'A device at work' }), lazo(th, { pal: 'red', name: 'A device at work' })];
    const ts = asm('tesis', root, { title: 'The thesis', sub: 'a comparison, not two summaries' });
    const TS = block(ts, 'paper', 'The thesis');
    const markMat = shadeMat('red'), base0 = R.bars[1].material;
    let p = M.comparaU(0);
    const TC = V(X, 1.4, 1);
    labels.push(mark('Texto 1 · Darío', () => V(LX, P.height + 0.5, 0), 'board'), mark('Texto 2 · Borges', () => V(RX, R.height + 0.5, 0), 'board'),
      live(() => p.ties > 0.5 && p.out < 0.5 ? V(X, 3.0, 1) : null, () => 'la introspección', 'vec blue'),
      live(() => p.thesis > 0.5 && p.out < 0.5 ? V(X, -0.8, 2.4) : null, () => 'tesis: both selves suffer from knowing themselves', 'mark'));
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
