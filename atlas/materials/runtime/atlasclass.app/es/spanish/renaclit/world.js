// The figure for El siglo XVI: one scene per idea along +x, the camera flying between them page by page. The century on
// the Atlantic map; Lazarillo as a road of masters, three blows, a locked chest and an empty house, and two curves that
// cross; Tenochtitlan as an island in a lake; the eight omens round a temple; Garcilaso's sonnet as fourteen bars with
// its rhymes tied; Botticelli's Venus beside it. Colour code: red is what the page is about (Lázaro, the conquest route,
// Spain, the city Cortés describes, the omens, the sonnet's A rhyme and its rose); blue the second thing (the masters and
// Vuestra Merced, Mexico, the lake, the honour the reader sees, the B rhyme, the painting's matches). Every loop closes
// on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot } from '../kit.js';
import { leaf, pawn, pawns, swarm, TOKEN, block, place, slab, fader, setFade, arcAt, ends, lerp, mark, live } from '../text.js';
import { verso, estrofas, lazo } from '../verso.js';
import { hexMap, ship, timeline } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { map: 0, frame: 50, bull: 86, hunger: 122, summit: 158, lake: 194, omens: 230, sonnet: 266, venus: 302 };
// the Atlantic map, cropped to Spain and Mexico and centred on the scene (history/maps.js's projection, solved for `at`)
const A = MAPS.atlantic, MW = 60, CROP = [-110, 5, 8, 48];
const MK = MW / ((A.lon[1] - A.lon[0]) * Math.cos(A.ref * Math.PI / 180)), lonC = (A.lon[0] + A.lon[1]) / 2, latC = (A.lat[0] + A.lat[1]) / 2;
export const MAP_AT = [ST.map - ((CROP[0] + CROP[1]) / 2 - lonC) * MW / (A.lon[1] - A.lon[0]), 0, ((CROP[2] + CROP[3]) / 2 - latC) * MK];

const TAU = 2 * Math.PI, { smooth, frac } = M;
// label offsets for the Spanish pins, which stand close together
const PIN_AT = { 'Salamanca': [-3.6, 0.5, 0], Toledo: [0.3, 0.6, 0], Sevilla: [-1.6, -0.6, 0.6] };
let seed = 1554;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const T1 = V(), T2 = V();
const CONE = new THREE.ConeGeometry(0.5, 1, 18), SPH = new THREE.SphereGeometry(0.5, 20, 14), DOME = new THREE.SphereGeometry(0.5, 24, 12, 0, TAU, 0, Math.PI / 2);

// the poem and prose the leaves stand for (lengths only; the words are in pages.js)
const SONNET = ["En tanto que de rosa y azucena", "se muestra la color en vuestro gesto,", "y que vuestro mirar ardiente, honesto,", "enciende el corazón y lo refrena,",
  "y en tanto que el cabello, que en la vena", "del oro se escogió, con vuelo presto,", "por el hermoso cuello blanco, enhiesto,", "el viento mueve, esparce y desordena;",
  "coged de vuestra alegre primavera", "el dulce fruto, antes que el tiempo airado", "cubra de nieve la hermosa cumbre.",
  "Marchitará la rosa el viento helado,", "todo lo mudará la edad ligera,", "por no hacer mudanza en su costumbre."];
const PROLOGUE = ["Suplico a vuestra M. reciba el pobre servicio de mano de quien lo", "hiciera más rico si su poder y deseo se conformaran. Y pues V.M.", "escribe se le escriba y relate el caso por muy extenso, parecióme no", "tomalle por el medio, sino por el principio, porque se tenga entera", "noticia de mi persona"];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: Spain, the crossing, Mexico; the century's timeline in front ----------
  {
    const X = ST.map;
    const map = hexMap(root, 'atlantic', { at: MAP_AT, width: MW, crop: CROP, graticule: 10, name: "Tierra" });
    const sp = map.layer(asm('spain', root, { title: 'Spain', sub: "Castilla y Aragón, una sola corona desde 1479; Granada tomada en 1492" }), { pal: 'red', name: 'Spain', where: t => t.country === 'Spain' });
    const mx = map.layer(asm('mexico', root, { title: 'Mexico', sub: "el imperio mexica (azteca), conquistado en 1519–1521" }), { pal: 'blue', name: 'Mexico', where: t => t.country === 'Mexico' });
    sp.all(1); mx.all(1); map.flush();
    const rg = asm('route', root, { title: "El cruce", sub: "De Sevilla al Caribe; de Cuba a Veracruz, 1519; tierra adentro hasta Tenochtitlan" });
    const route = map.growRoute(rg, M.ROUTE, { pal: 'red', r: 0.09, lift: 0.18, name: "La ruta de la conquista" });
    const boat = ship(rg, { s: 1.2, sail: 'red', name: "Un barco" }); boat.userData.home = null;
    const pg = asm('places', root, { title: "Los lugares del capítulo", sub: M.PLACES.map(p => p.name).join(' · ') });
    const pins = M.PLACES.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'ink', name: p.name, s: 1.6 }) }));
    const TZ = 11, tl = timeline(asm('century', root, { title: "El siglo", sub: `${M.TIME.from}–${M.TIME.to}` }), { at: [X, 0, TZ], from: M.TIME.from, to: M.TIME.to, width: 36, step: M.TIME.step });
    M.EVENTS.forEach((e, i) => tl.span(e.y, e.to ?? e.y + 0.6, { pal: e.pal, row: i % 3, name: `${e.y}${e.to ? `–${e.to}` : ''}: ${e.what}`, h: 0.16 }));
    const now = dot(root, { r: 0.22, pal: 'red', name: "El año" }); now.userData.home = null;
    let p = M.mapU(0);
    labels.push(...tl.tickLabels(), ...pins.map(({ p: q, g }) => mark(q.name, () => g.top().add(V(...(PIN_AT[q.name] ?? [0.2, 0.3, 0]))), 'mark')),
      // one event at a time, the latest the year has passed, over the year's dot
      ...M.EVENTS.map((e, i) => live(() => p.year >= e.y && (M.EVENTS[i + 1]?.y ?? 1e9) > p.year && p.out < 0.5 ? tl.X(e.y).add(V(0, 0.9, -0.6)) : null, () => `${e.y}${e.to ? `–${e.to}` : ''}: ${e.what}`, e.pal === 'red' ? "vec red" : e.pal === 'blue' ? "vec blue" : 'mark')),
      mark("España", () => map.P(-3, 35.2, 0.4), 'board'), mark("la Nueva España", () => map.P(-103, 25, 1.2), 'board'));
    ups.push(s => {
      p = M.mapU(M.U(s, 'map'));
      const o = 1 - p.out; route.set(p.sail * o);
      boat.visible = p.sail > 0.01 && p.sail < 0.99 && o > 0.5; if (boat.visible) { route.at(p.sail).toArray().forEach((v, i) => boat.position.setComponent(i, v)); T1.copy(route.at(Math.min(p.sail + 0.01, 1))); boat.lookAt(T1); boat.rotateY(-Math.PI / 2); }
      now.position.copy(tl.X(p.year, 0.35));
    });
  }

  // ---------- Lazarillo: the road of masters, and the letter to Vuestra Merced ----------
  {
    const X = ST.frame, x0 = X - 13, dx = 2.6, sx = i => x0 + i * dx;
    const rd = asm('road', root, { title: "Siete tratados, siete amos", sub: M.MASTERS.map(m => `${m.t}: ${m.who}`).join(' · ') });
    slab(rd, 7 * dx + 1.4, 0.2, 2.2, [x0 + 3 * dx, -0.1, 0], { pal: 'base', tone: 'lo', name: "La carretera" });
    const ms = asm('masters', root, { title: "Los amos", sub: "los cuatro que exige el CED van al frente" });
    M.MASTERS.forEach((m, i) => { const req = M.REQUIRED.includes(m.t); slab(ms, 1.6, 0.18, 1.2, [sx(i), 0.09, -1.6], { pal: req ? 'paper' : 'base', tone: 'lo', name: `Tratado ${m.t}: ${m.who}` }); pawn(ms, { pal: req ? 'blue' : 'dark', name: `Tratado ${m.t}: ${m.who} (${m.where})`, pos: [sx(i), 0.18, -1.6], s: req ? 1.2 : 0.95, tone: req ? 'mid' : 'lo' }); });
    const lz = asm('lazaro', root, { title: "Lázaro", sub: `del río Tormes a pregonero en Toledo` });
    const boy = pawn(lz, { pal: 'red', name: "Lázaro", s: 0.9 }); boy.userData.home = null;
    const lt = asm('letter', root, { title: "La carta", sub: "el prólogo: escribe porque Vuestra Merced preguntó por “el caso”" });
    const L = leaf(lt, PROLOGUE.map(l => l.length), { pos: [X + 9.4, 0, -1.6], width: 5.4, gap: 0.42, name: "El último párrafo del prólogo", lineName: i => `“${PROLOGUE[i]}”` });
    L.mark(2, 'red');
    const vm = asm('vm', root, { title: "Vuestra Merced", sub: "el narratario: el poderoso lector a quien escribe" });
    pawn(vm, { pal: 'blue', name: "Vuestra Merced", pos: [X + 13.4, 0, 0.8], s: 1.3 });
    const adult = pawn(lt, { pal: 'red', name: "Lázaro, ya adulto, escribiendo", pos: [X + 5.6, 0, 0.8], s: 1.3 });
    const ar = arrow(root, 'red', { r: 0.05, head: 0.3, headR: 0.14, name: "Le escribe a él" });
    let p = M.frameU(0);
    labels.push(...M.MASTERS.map((m, i) => mark(`${m.t}`, () => V(sx(i) - 0.15, -0.3, -0.6), 'tick')),
      mark("los amos", () => V(x0 - 1.4, 2.4, -1.6), 'board'), mark("“relate el caso”", () => L.at(2).add(V(0.2, 0, 0)), "vec red"),
      mark("Vuestra Merced", () => V(X + 13.4, -0.5, 1.4), "vec blue"), mark("Lázaro adulto", () => V(X + 5.2, -0.5, 1.4), "vec red"),
      live(() => boy.visible ? boy.position.clone().add(V(0, 1.4, 0)) : null, () => `${M.MASTERS[Math.min(Math.floor(p.walk), 6)].who}`, 'mark'));
    ups.push(s => {
      p = M.frameU(M.U(s, 'frame'));
      const w = Math.min(p.walk, M.MASTERS.length - 0.001), i = Math.floor(w), f = smooth(0.55, 1, frac(w));
      boy.visible = p.out < 0.5 && p.letter < 0.5; boy.position.set(lerp(sx(i), sx(Math.min(i + 1, 6)), f), 0, -0.4);
      setArrow(ar, V(X + 6.3, 1.2, 0.8), V(6.2, 0, 0), p.letter * (1 - p.out));
      adult.scale.setScalar(1.3 * (0.6 + 0.4 * p.letter));
    });
  }

  // ---------- Tratado 1: the stone bull, the jar, the post ----------
  {
    const X = ST.bull, PX = [X - 5.5, X, X + 5.5];
    const tb = asm('bull', root, { title: "El toro de piedra", sub: "en el puente a la salida de Salamanca: la primera lección" });
    slab(tb, 2.4, 1.2, 1.1, [PX[0], 1.1, -0.6], { pal: 'dark', name: "El toro de piedra (el verraco de Salamanca)" });
    slab(tb, 2.4, 0.5, 1.1, [PX[0], 0.25, -0.6], { pal: 'base', tone: 'lo', name: "Su pedestal" });
    for (const dz of [-0.3, 0.3]) { const h = part(tb, CONE, { pal: 'dark', name: "Un cuerno", pos: [PX[0] - 1.45, 2.0, -0.6 + dz], rot: [0, 0, 0.9] }); h.scale.set(0.16, 0.6, 0.16); }
    const jr = asm('jar', root, { title: "La jarra", sub: "una paja, luego un agujero tapado con cera; luego la venganza del ciego" });
    const jar = part(jr, cyl(0.38, 0.9, 20, 0.28), { pal: 'blue', name: "“aquel dulce y amargo jarro”" }); jar.userData.home = null;
    const pt = asm('post', root, { title: "El poste", sub: "en Escalona: la venganza de Lázaro, y su salida" });
    part(pt, cyl(0.32, 3.4, 18), { pal: 'paper', name: "El poste de piedra de la plaza", pos: [PX[2] + 1.0, 1.7, -0.6] });
    slab(pt, 3.8, 0.06, 1.2, [PX[2] - 0.6, 0.03, 0.6], { pal: 'blue', name: "El arroyo", opacity: 0.4 });
    const cg = asm('ciego', root, { title: "El ciego", sub: "“después de Dios, éste me dio la vida”" });
    const blind = pawn(cg, { pal: 'blue', name: "El ciego", s: 1.6 }); blind.userData.home = null;
    const lg = asm('lazaro1', root, { title: "Lázaro, un niño", sub: "“me cumple avivar el ojo y avisar”" });
    const boy = pawn(lg, { pal: 'red', name: "Lázaro", s: 1.15 }); boy.userData.home = null;
    const hit = arrow(root, 'red', { r: 0.07, head: 0.36, headR: 0.17, name: "El golpe" });
    let p = M.bullU(0);
    labels.push(...M.BLOWS.map((b, i) => mark(`${b.who} → ${b.to}`, () => V(PX[i] - 1.2, 4.2, 0), i < 2 ? "vec blue" : "vec red")),
      ...M.BLOWS.map((b, i) => live(() => p.step === i && p.hit > 0.3 ? V(PX[i] - 0.6, -0.6, 1.4) : null, () => `“${b.words}”`, 'mark')),
      mark("el toro", () => V(PX[0], 2.6, -0.6), 'board'), mark("el jarro", () => V(PX[1], 2.6, -0.6), 'board'), mark("el poste", () => V(PX[2] + 1, 3.9, -0.6), 'board'));
    ups.push(s => {
      p = M.bullU(M.U(s, 'bull'));
      const x = PX[p.step], h = p.hit;
      if (p.step === 0) { boy.position.set(x - 0.4 - 0.5 * h, 0, 0.2); blind.position.set(x + 1.2, 0, 0.6); setArrow(hit, V(x + 0.8, 1.0, 0.4), V(-1.2, 0, -0.2), h); }
      if (p.step === 1) { boy.position.set(x, 0, 0.3); blind.position.set(x + 1.0, 0, 0.3); setArrow(hit, V(x + 0.2, 2.6, 0.3), V(0, -1.0, 0), h); }
      if (p.step === 2) { blind.position.set(x - 2.2 + 2.6 * smooth(0.2, 0.5, p.k), 0, -0.6); boy.position.set(x + 1.9, 0, 0.4); setArrow(hit, V(x - 0.6, 1.0, -0.6), V(1.0, 0, 0), h); }
      jar.position.set(PX[1] + 0.2, p.step === 1 ? 1.9 - 0.8 * h : 1.6, 0.3); jar.rotation.z = p.step === 1 ? 2.4 * h : 0;
      boy.rotation.y = p.step === 0 ? Math.PI / 2 : 0; blind.rotation.y = -Math.PI / 2;
    });
  }

  // ---------- Tratados 2–3: the priest's locked chest, and the squire's empty house ----------
  {
    const X = ST.hunger, CX = X - 7, SX = X + 6;
    const ch = asm('arcaz', root, { title: "El arcaz", sub: "el clérigo de Maqueda encierra el pan; la llave en su capa" });
    slab(ch, 3.0, 1.4, 1.6, [CX, 0.7, 0], { pal: 'paper', name: "El viejo cofre" });
    const lid = slab(ch, 3.1, 0.18, 1.7, [CX, 1.5, 0], { pal: 'dark', name: "Su tapa, cerrada con llave" }); lid.userData.home = null;
    const loaves = swarm(ch, SPH, 6, { pal: 'red', tone: 'mid', name: "Los bodigos, panes de ofrenda", o: [CX, 1, 0], r: 3 });
    const cl = asm('clerigo', root, { title: "El clérigo", sub: `una cebolla cada ${M.ONION_DAYS} días para Lázaro` });
    pawn(cl, { pal: 'blue', name: "El clérigo de Maqueda", pos: [CX - 2.6, 0, 0.6], s: 1.25 });
    const sq = asm('escudero', root, { title: "El escudero", sub: `“razonable vestido, bien peinado”; ${M.SQUIRE_DAYS} días sin probar bocado` });
    const front = slab(sq, 3.2, 3.6, 0.2, [SX, 1.8, 1.4], { pal: 'blue', name: "Lo que ve la calle: capa, espada, un palillo" }); front.userData.home = null;
    slab(sq, 3.4, 0.14, 3.0, [SX, 0.07, -0.2], { pal: 'base', tone: 'lo', name: "La casa: “lóbrega, triste, obscura”" });
    for (const dx of [-1.6, 1.6]) slab(sq, 0.12, 2.6, 3.0, [SX + dx, 1.3, -0.2], { pal: 'paper', tone: 'lo', name: "Un cuarto vacío", opacity: 0.4 });
    const man = pawn(sq, { pal: 'paper', name: "El escudero, escarbándose los dientes con una paja", pos: [SX, 0, -0.6], s: 1.3 });
    const straw = part(sq, cyl(0.02, 0.5, 6), { pal: 'red', tone: 'hi', name: "“una paja… escarbando los dientes que nada entre sí tenían”", pos: [SX + 0.18, 0.74 * 1.3, -0.4], rot: [0, 0, 1.2] });
    let p = M.hungerU(0);
    labels.push(mark('hambre', () => V(CX - 1.2, 3.4, 0), 'board'), mark('honra', () => V(SX - 1.2, 4.5, 0), 'board'),
      live(() => p.bread > 0.5 && p.out < 0.5 ? V(CX + 1.8, 2.1, 0.6) : null, () => "“toda la laceria del mundo estaba encerrada en éste”", 'mark'),
      live(() => p.cape > 0.1 && p.out < 0.5 ? V(SX + 1.9, 3.6, 1.4) : null, () => 'parecer', "vec blue"),
      live(() => p.cape > 0.6 && p.out < 0.5 ? V(SX + 1.9, 1.0, -0.6) : null, () => "ser: nada", "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'hunger'); p = M.hungerU(M.U(s, 'hunger'));
      lid.position.y = 1.5 + 0.5 * Math.sin(Math.PI * p.bread) * (1 - p.out); lid.rotation.z = 0.5 * Math.sin(Math.PI * p.bread);
      loaves.begin(); for (let i = 0; i < 6; i++) loaves.put(CX - 1 + 0.4 * i, 1.0, 0.1 * Math.sin(i * 2), 0.5); loaves.end();
      // the cape wall stands while the street looks, then lowers to show the house: nothing inside
      front.position.y = 1.8 - 1.7 * p.cape; front.scale.y = 1 - 0.95 * p.cape; front.position.y = 1.8 * front.scale.y;
      straw.rotation.z = 1.2 + 0.15 * Math.sin(TAU * c / 4);
      man.position.x = SX + 0.3 * Math.sin(TAU * c / 10);
    });
  }

  // ---------- Tratado 7: "la cumbre de toda buena fortuna", told and judged ----------
  {
    const X = ST.summit, B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, 7], y: [0, 5], unit: [2.2, 1.2], grid: [1, 1] });
    const tg = asm('told', root, { title: "Como lo cuenta Lázaro", sub: "desde el río hasta “la cumbre de toda buena fortuna”" });
    const told = liveCurve(B, tg, { pal: 'red', name: "Su fortuna, como él la cuenta" });
    const jg = asm('judged', root, { title: "Como la juzga el lector", sub: "su honra, vendida por pan: un pregonero cuya mujer sirve al arcipreste" });
    const judged = liveCurve(B, jg, { pal: 'blue', name: "Su honra, como la ve el lector" });
    const top = dot(tg, { r: 0.18, pal: 'red', name: "La cumbre" }); top.userData.home = null;
    const lerpArr = (a, x) => { const i = Math.min(Math.floor(x - 1), a.length - 2); return lerp(a[Math.max(i, 0)], a[Math.max(i, 0) + 1], x - 1 - Math.max(i, 0)); };
    let p = M.summitU(0);
    labels.push(...B.tickLabels({ xName: 'tratado', yName: '' }).filter(l => l.cls !== 'tick' || /^[1-7]$/.test(l.html)),
      live(() => p.told > 0.95 && p.out < 0.5 ? B.P(7, M.TOLD[6]).add(V(-2.4, 0.6, 0)) : null, () => "“la cumbre de toda buena fortuna”", "vec red"),
      live(() => p.judged > 0.95 && p.out < 0.5 ? B.P(7, M.JUDGED[6]).add(V(-1.4, -0.5, 0)) : null, () => "la honra", "vec blue"));
    ups.push(s => {
      p = M.summitU(M.U(s, 'summit')); const o = 1 - p.out;
      const a = 1 + 6 * p.told * o, b = 1 + 6 * p.judged * o;
      told.visible = a > 1.02; if (told.visible) told.set(x => lerpArr(M.TOLD, x), 1, a);
      judged.visible = b > 1.02; if (judged.visible) judged.set(x => lerpArr(M.JUDGED, x), 1, b);
      top.visible = told.visible; top.position.copy(B.P(a - 1 >= 0 ? a : 1, lerpArr(M.TOLD, a), 0.06));
    });
  }

  // ---------- Cortés: Tenochtitlan in the salt lake ----------
  {
    const X = ST.lake, R = 9;
    const lk = asm('lake', root, { title: "El lago salado", sub: "“está fundada en esta laguna salada”: Texcoco" });
    part(lk, cyl(R, 0.12, 64), { pal: 'blue', tone: 'lo', name: "El lago (Texcoco)", pos: [X, 0.06, 0], mat: shadeMat('blue', { opacity: 0.35 }) });
    const ct = asm('city', root, { title: "Temixtitan", sub: "“tan grande… como Sevilla y Córdoba”" });
    part(ct, cyl(3.0, 0.5, 48), { pal: 'paper', name: "La ciudad isleña", pos: [X, 0.25, 0] });
    const homes = swarm(ct, new THREE.BoxGeometry(0.4, 0.4, 0.4), 70, { pal: 'paper', tone: 'lo', name: "Casas y canales", o: [X, 0.7, 0], r: 4 });
    homes.begin(); for (let i = 0; i < 70; i++) { const a = rand() * TAU, r = 1.0 + 1.8 * Math.sqrt(rand()); homes.put(X + r * Math.cos(a), 0.7, r * Math.sin(a), 0.6 + 0.6 * rand()); } homes.end();
    const pyr = asm('templo', root, { title: "El Templo Mayor", sub: "el gran templo en el centro" });
    [1.6, 1.2, 0.8].forEach((w, i) => slab(pyr, w, 0.45, w, [X, 0.72 + i * 0.45, 0], { pal: 'paper', name: "El Templo Mayor" }));
    const cw = asm('causeways', root, { title: "Cuatro calzadas", sub: "“cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas”" });
    const ways = M.CAUSEWAYS.map(a => block(cw, 'paper', "Una calzada", { tone: 'mid' }));
    const mk = asm('market', root, { title: "La plaza del mercado", sub: `“tan grande como dos veces la ciudad de Salamanca”; “arriba de sesenta mil ánimas”` });
    slab(mk, 1.6, 0.06, 1.6, [X + 1.5, 0.53, 1.2], { pal: 'red', name: "La plaza (Tlatelolco)" });
    const crowd = swarm(mk, TOKEN, M.MARKET_TOKENS, { pal: 'red', tone: 'lo', name: `La multitud, ${M.CITY.souls.toLocaleString('en-US')} al día (una ficha por cada 500)`, o: [X + 1.5, 0.6, 1.2], r: 2 });
    const sal = asm('salamanca', root, { title: "Salamanca, dos veces", sub: "la vara de medir de su lector español" });
    for (let i = 0; i < 2; i++) slab(sal, 1.1, 0.4, 1.1, [X + 11 + i * 1.3, 0.2, 4], { pal: 'base', name: "Salamanca (como escala)" });
    const cn = asm('canoes', root, { title: "Canoas", sub: "“por la cual andan en sus canoas”" });
    const canoes = swarm(cn, new THREE.BoxGeometry(0.7, 0.14, 0.22), 14, { pal: 'dark', tone: 'lo', name: "Una canoa", o: [X, 0.2, 0], r: R });
    const narr = pawn(asm('cortes', root, { title: "Cortés", sub: "narrador testigo, escribiendo a Carlos V: “con nuestros propios ojos”" }), { pal: 'red', name: "Cortés, el testigo presencial", pos: [X - 11, 0, 4], s: 1.4 });
    let p = M.lakeU(0);
    labels.push(mark("Temixtitan", () => V(X - 1.4, 2.8, 0), 'board'), mark("laguna salada", () => V(X - 7, 0.4, 5.5), "vec blue"),
      mark("Salamanca × 2", () => V(X + 11, 1.0, 4.6), 'tick'), mark("Cortés", () => narr.position.clone().add(V(0, 2.1, 0)), "vec red"),
      ...M.GOODS.map((g, i) => live(() => p.goods > i + 0.5 && p.out < 0.5 ? V(X + 5 + (i % 2) * 2.4, 4.8 - 0.42 * i, 1.2) : null, () => i ? `de ${g},` : `joyas de ${g},`, 'tick')));
    ups.push(s => {
      const c = M.clk(s, 'lake'); p = M.lakeU(M.U(s, 'lake')); const o = 1 - p.out;
      M.CAUSEWAYS.forEach((a, i) => {
        const r = a * Math.PI / 180, L = 3 + (R + 0.5 - 3) * p.ways * o, dx = Math.cos(r), dz = -Math.sin(r);
        ways[i].visible = L > 3.05; ways[i].position.set(X + dx * (3 + L) / 2, 0.2, dz * (3 + L) / 2); ways[i].scale.set(L - 3, 0.18, 0.4); ways[i].rotation.y = r;
      });
      crowd.begin(); const n = Math.round(M.MARKET_TOKENS * smooth(0.3, 0.6, M.U(s, 'lake')) * o);
      for (let i = 0; i < n; i++) crowd.put(X + 1.5 + 0.7 * Math.sin(i * 2.399) * Math.sqrt(i / M.MARKET_TOKENS) * 1.6, 0.6, 1.2 + 0.7 * Math.cos(i * 2.399) * Math.sqrt(i / M.MARKET_TOKENS) * 1.6, 0.5);
      crowd.end();
      canoes.begin(); for (let i = 0; i < 14; i++) { const a = TAU * (i / 14 + c / M.RUN.lake * (i % 2 ? 1 : -1)), r = 4.2 + 3.6 * ((i * 0.37) % 1); canoes.put(X + r * Math.cos(a), 0.2, r * Math.sin(a), 1, new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), -a)); } canoes.end();
    });
  }

  // ---------- Visión de los vencidos: the eight omens, then the fallen city ----------
  {
    const X = ST.omens, R = 6;
    const tp = asm('temple', root, { title: "Tenochtitlan", sub: "la ciudad antes de que llegaran los españoles, tal como la recordaban los informantes nahuas" });
    const steps = [3.6, 2.8, 2.0, 1.2].map((w, i) => slab(tp, w, 0.7, w, [X, 0.35 + i * 0.7, 0], { pal: 'paper', name: "El Templo Mayor" }));
    steps.forEach(m => { m.userData.home = null; m.userData.y0 = m.position.y; });
    const om = asm('omens', root, { title: "Los ocho presagios", sub: "Los informantes de Sahagún, Libro XII, capítulo 1: señales vistas antes de la conquista" });
    const pillars = M.OMENS.map((o, i) => { const a = TAU * i / 8; return part(om, cyl(0.3, 2.2, 16), { pal: 'paper', name: `Presagio ${i + 1}: ${o}`, pos: [X + R * Math.cos(a), 1.1, R * Math.sin(a)] }); });
    const red = shadeMat('red'), plain = shadeMat('paper');
    let p = M.omensU(0);
    labels.push(...M.OMENS.map((o, i) => live(() => p.lit > i + 0.5 && p.out < 0.5 ? pillars[i].position.clone().add(V(0, 1.6, 0)) : null, () => `${i + 1}`, "vec red")),
      live(() => p.fall > 0.5 && p.out < 0.5 ? V(X - 2, 3.6, 0) : null, () => "la ciudad perdida (1521)", "vec blue"));
    ups.push(s => {
      p = M.omensU(M.U(s, 'omens')); const o = 1 - p.out;
      pillars.forEach((m, i) => { m.material = p.lit * o > i + 0.5 ? red : plain; });
      // the temple falls, top step first
      steps.forEach((m, i) => { const f = smooth(0.15 * (3 - i), 0.15 * (3 - i) + 0.55, p.fall * o); m.position.y = m.userData.y0 * (1 - f) + 0.2 * f; m.position.x = X + (i - 1.5) * 1.1 * f; });
    });
  }

  // ---------- Garcilaso, Soneto XXIII: fourteen lines, four stanzas, five rhymes ----------
  {
    const X = ST.sonnet;
    const sn = asm('sonnet', root, { title: "Soneto XXIII", sub: "14 endecasílabos: dos cuartetos y dos tercetos" });
    const P = estrofas(sn, M.SONNET.stanzas, SONNET.map(l => l.length), { pos: [X - 2, 0, 0], width: 6.4, gap: 0.42, name: "Soneto XXIII", lineName: i => `${i + 1}: “${SONNET[i]}”` });
    const rh = asm('rhymes', root, { title: "Las rimas", sub: "ABBA ABBA CDE DCE, todas consonantes: -ena, -esto; -era, -ado, -umbre" });
    const sc = M.SONNET.scheme, pal = ch => ch === 'A' ? 'red' : ch === 'B' ? 'blue' : 'dark';
    const pairs = [];
    for (let i = 0; i < 14; i++) { const j = sc.indexOf(sc[i], i + 1); if (j > 0) pairs.push([i, j, lazo(rh, { pal: pal(sc[i]), name: `Rima ${sc[i]}: versos ${i + 1} y ${j + 1}`, r: 0.03 })]); }
    for (let i = 0; i < 14; i++) if (sc[i] === 'A') P.mark(i, 'red'); else if (sc[i] === 'B') P.mark(i, 'blue');
    const ln = asm('line1', root, { title: "Verso 1, escandido", sub: "en-tan-to-que-de-RO-sa y a-zu-CE-na: 11 sílabas, acento en la 6 y la 10" });
    const v = verso(ln, M.SONNET.syl, { pos: [X - 5.8, 0, 3.4], w: 0.62, gap: 0.12, stress: M.STRESS, name: i => `Sílaba ${i + 1}` });
    M.STRESS.forEach(k => v.mark(k - 1, 'red'));
    const rs = asm('rose', root, { title: "La rosa y la nieve", sub: "“Marchitará la rosa el viento helado”" });
    const rose = part(rs, SPH, { pal: 'red', name: "La rosa", pos: [X + 7.4, 1.6, 0.6] }); rose.scale.setScalar(1.1);
    const snow = part(rs, DOME, { pal: 'paper', name: "“cubra de nieve la hermosa cumbre”", pos: [X + 7.4, 1.6, 0.6], mat: fader('paper', 0) }); snow.userData.home = null;
    part(rs, cyl(0.06, 1.2, 8), { pal: 'dark', name: "El tallo", pos: [X + 7.4, 0.6, 0.6] });
    const SYL = ["En", 'tan', 'to', 'que', 'de', 'ro', "sa y", 'a', 'zu', 'ce', 'na'];
    let p = M.sonnetU(0);
    labels.push(...SYL.map((t, i) => live(() => p.count > i + 0.5 && p.out < 0.5 ? v.at(i).add(V(-0.12, 0.3, 0)) : null, () => t, M.STRESS.includes(i + 1) ? "vec red" : 'tick')),
      ...[...sc].map((ch, i) => live(() => p.rhyme > 0.05 && p.out < 0.5 ? P.at(i).add(V(1.6, 0, 0)) : null, () => ch, ch === 'A' ? "vec red" : ch === 'B' ? "vec blue" : 'tick')),
      mark('cuartetos', () => P.left(1).add(V(-1.6, 0, 0)), 'board'), mark('tercetos', () => P.left(11).add(V(-1.4, 0, 0)), 'board'),
      live(() => p.snow > 0.5 && p.out < 0.5 ? V(X + 6, 3.2, 0.6) : null, () => "carpe diem: “coged…”", "vec red"));
    ups.push(s => {
      p = M.sonnetU(M.U(s, 'sonnet')); const o = 1 - p.out;
      v.show(Math.round(p.count * o));
      pairs.forEach(([i, j, m], k) => m.set(P.at(i), P.at(j), 0.5 + 0.12 * (j - i), smooth(k / pairs.length, k / pairs.length + 0.3, p.rhyme) * o));
      setFade(snow, p.snow * o); snow.scale.setScalar(1.18 * (0.8 + 0.2 * p.snow));
    });
  }

  // ---------- text and art: El nacimiento de Venus beside the sonnet ----------
  {
    const X = ST.venus, PX = X - 5, TX = X + 5;
    const pt = asm('painting', root, { title: "El nacimiento de Venus", sub: `Botticelli, ${M.VENUS.year}; ${M.VENUS.medium}; ${M.VENUS.where}` });
    slab(pt, 7.2, 4.6, 0.14, [PX, 2.6, -0.4], { pal: 'board', tone: 'lo', name: "El lienzo" });
    const shell = part(pt, DOME, { pal: 'paper', name: "El shell", pos: [PX, 0.75, 0.0], rot: [Math.PI, 0, 0] }); shell.scale.set(2.0, 0.5, 0.9);
    const venus = pawn(pt, { pal: 'paper', name: "Venus, nacida ya adulta del mar", pos: [PX, 0.8, 0.1], s: 2.2 });
    const hair = part(pt, SPH, { pal: 'red', name: "Su cabello dorado, agitado por el viento", pos: [PX + 0.3, 2.1, 0.2] }); hair.scale.set(0.5, 0.9, 0.3); hair.userData.home = null;
    const zw = asm('zephyr', root, { title: "Céfiro", sub: "el viento del oeste la empuja hacia la orilla; con él caen rosas" });
    const winds = Array.from({ length: 3 }, () => arrow(zw, 'blue', { r: 0.05, head: 0.3, headR: 0.14, name: "El viento" }));
    const roses = swarm(zw, SPH, 10, { pal: 'red', tone: 'lo', name: "Rosas que caen", o: [PX, 3, 0.3], r: 4 });
    const tx = asm('sonnet2', root, { title: "Soneto XXIII", sub: "el mismo ideal: rosa y azucena, cabello dorado al viento, primavera" });
    const L = estrofas(tx, M.SONNET.stanzas, SONNET.map(l => l.length), { pos: [TX, 0, -0.4], width: 4.6, gap: 0.32, name: "Soneto XXIII", lineName: i => `${i + 1}: “${SONNET[i]}”` });
    const HIT = [0, 7, 8];   // the lines the shared features sit in: rosa y azucena; el viento mueve; primavera
    HIT.forEach(i => L.mark(i, 'red'));
    const links = M.SHARED.map(() => lazo(root, { pal: 'blue', name: "Un rasgo compartido", r: 0.03 }));
    const ART = [V(PX + 1.2, 1.6, 0.3), V(PX + 0.4, 2.4, 0.4), V(PX + 2.6, 2.2, 0.2)];
    let p = M.venusU(0);
    labels.push(mark("Botticelli", () => V(PX - 3.4, 5.4, -0.4), 'board'), mark("Garcilaso", () => V(TX - 2.6, 5.9, -0.4), 'board'),
      ...M.SHARED.map((sh, i) => live(() => p.link > i + 0.6 && p.out < 0.5 ? V(PX + 0.4, -0.5 - 0.55 * i, 0.4) : null, () => `“${sh.text}” · ${sh.art}`, 'mark')));
    ups.push(s => {
      const c = M.clk(s, 'venus'); p = M.venusU(M.U(s, 'venus')); const o = 1 - p.out;
      winds.forEach((a, i) => { const t = frac(c / 5 + i / 3); setArrow(a, V(PX - 3.4 + 2.2 * t, 3.6 - 0.5 * i, 0.4), V(1.2, -0.25, 0), ends(t, 0.2)); });
      roses.begin(); for (let i = 0; i < 10; i++) { const t = frac(c / 10 + i / 10); roses.put(PX - 2.8 + 0.5 * i, 4.4 - 3.4 * t, 0.4 + 0.2 * Math.sin(i), 0.22 * ends(t, 0.15)); } roses.end();
      hair.rotation.z = 0.2 + 0.12 * Math.sin(TAU * c / 5);
      links.forEach((m, i) => m.set(ART[i], L.left(HIT[i]), 1.2, Math.min(Math.max(p.link - i, 0), 1) * o, V(0, 0, 1)));
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
