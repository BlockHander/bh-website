// The figure for Ancient Greece: one scene per idea along +x, the camera flying between them.
// Colour code. The Greek world (cover, 7.1, 7.4): red the Greek lands and the colonies ships sail out to; on 7.4 blue
// the Persian Empire and its armies' routes, red pins the battles. Athens and Sparta (7.2, 7.3): red Athens' citizens
// voting with raised hands, paper the people who could not vote; blue Sparta's rulers, dark its helots. The golden age
// (7.5): red the Parthenon's column going up, blue the line of teachers. Alexander (7.6): red his march and the land it
// takes, blue the Persian Empire before him. Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { hexMap, pawn, ship, crowd, placed, camAt as cam, mark, mover, sc, homeless, smooth, block, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { sea: 0, polis: 46, golden: 80, alex: 120 };
const MAPS = { sea: { key: 'europe', w: 28, crop: [3, 36, 33.2, 44.5] }, alex: { key: 'islam', w: 32, crop: [14, 80, 20, 46] } };
export const camAt = (s, lon, lat) => { const m = MAPS[s]; return cam(m.key, ST[s], m.w, m.crop, lon, lat); };
const deg = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, title, sub) => { const m = MAPS[s]; return hexMap(asm(`${s}land`, root, { title, sub }), m.key, { ...placed(m.key, ST[s], m.w, m.crop), name: "Tierra" }); };

  // ---------- cover, 7.1, 7.4: the Greek world, its colonies, and the Persian Wars ----------
  {
    const map = mapOf('sea', "El Mediterráneo", "montañas, islas y mar: el mundo griego");
    const greek = t => t.country === 'Greece' || (t.country === 'Turkey' && t.lon < 28.4 && t.lat < 40.4);
    const gg = asm('greeks', root, { title: "Las ciudades-estado griegas", sub: "cientos de poleis independientes, aisladas entre sí por montañas y mar" });
    const home = map.layer(gg, { pal: 'red', name: "Tierras griegas", where: greek, grow: 0 });
    const persia = t => !greek(t) && (t.country === 'Turkey' || ["Siria", "Líbano", "Irak", 'Iran', "Jordania", "Armenia", "Azerbaiyán", "Chipre del Norte", "Georgia"].includes(t.country));
    const pg = asm('persia', root, { title: "El Imperio persa", sub: "el imperio más grande de su tiempo, de Egipto a la India" });
    const per = map.layer(pg, { pal: 'blue', name: "Imperio persa", where: persia, grow: 0 });
    const cg = asm('poleis', root, { title: "Ciudades-estado", sub: "cada polis era una ciudad y sus tierras de cultivo, con sus propias leyes y su propio ejército" });
    for (const [n, lo, la] of M.POLEIS) map.pin(cg, lo, la, { pal: 'ink', name: n, s: 1 });
    const og = asm('colonies', root, { title: "Colonias", sub: "nuevas ciudades griegas fundadas alrededor del Mediterráneo y del mar Negro" });
    const cols = M.COLONIES.map(c => ({ c, r: map.route(og, c.pts, { pal: 'paper', tone: 'lo', r: 0.035, lift: 0.05, name: `Ruta marítima a ${c.name}` }), pin: map.pin(og, c.lon, c.lat, { pal: 'red', name: `${c.name}, desde ${c.from}`, s: 1 }),
      boat: homeless(ship(og, { s: 0.9, sail: 'red', name: "Barco de colonos" })) }));
    const wg = asm('armies', root, { title: "Las invasiones persas", sub: "Darío por mar en 490 a. C.; Jerjes por tierra y mar en 480 a. C." });
    const dar = map.growRoute(wg, M.DARIUS, { pal: 'blue', r: 0.08, lift: 0.15, name: "La flota de Darío, 490 a. C." });
    const xer = map.growRoute(wg, M.XERXES, { pal: 'blue', r: 0.08, lift: 0.15, name: "El ejército de Jerjes, 480 a. C." });
    const bg = asm('battles', root, { title: "Las grandes batallas", sub: "Maratón, Termópilas, Salamina" });
    const bat = M.BATTLES.map(b => map.pin(bg, b.lon, b.lat, { pal: 'red', name: `${b.name}, ${M.yr(b.y)}`, s: 1.5 }));
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    let war = 0, now = 0;
    labels.push(mark('Greece', () => war < 0.5 ? P(21.3, 39.6) : null), mark("Mar Egeo", () => P(25.2, 38.9), 'tick'), mark("mar Mediterráneo", () => P(18, 35), 'tick'), mark("Imperio persa", () => war > 0.5 ? P(33.5, 39) : null),
      ...M.POLEIS.slice(0, 2).map(([n, lo, la]) => mark(n, () => P(lo, la, 0.9).add(V(0.6, 0, 0.2)))),
      ...M.COLONIES.map(c => mark(c.name.split(' (')[0], () => war < 0.5 ? P(c.lon, c.lat, 0.9).add(V(0, 0, -0.45)) : null)),
      ...M.BATTLES.map(b => ({ ...mark('', () => war > 0.5 && M.battleOn(b, now) > 0.5 ? P(b.lon, b.lat, 1.2).add(V(b.key === 'salamis' ? 0.4 : -0.4, 0, b.key === 'salamis' ? 0.5 : -0.4)) : null), text: () => `${b.name}<br><small>${M.yr(b.y)}</small>` })));
    ups.push((s, lk) => {
      war = lk.war || 0; now = s.c;
      home.all(1); per.all(war); per.mesh.visible = war > 0.02;
      const u = M.seaU(s.c);
      cols.forEach(({ r, boat }, i) => { const v = M.frac(u + i * 0.25); r.visible = war < 0.5; sc(boat, war < 0.5 ? Math.sin(Math.PI * v) > 0.15 ? 1 : 0 : 0); if (boat.visible) { boat.position.copy(r.curve.getPointAt(v)); const d = r.curve.getTangentAt(v); boat.rotation.y = Math.atan2(-d.z, d.x); } });
      const f = M.warFade(s.c);
      dar.set(war > 0.5 && f > 0.02 ? M.dariusU(s.c) : 0); xer.set(war > 0.5 && f > 0.02 ? M.xerxesU(s.c) : 0);
      M.BATTLES.forEach((b, i) => sc(bat[i], war > 0.5 ? M.battleOn(b, s.c) : 0));
      map.flush();
    });
  }

  // ---------- 7.2, 7.3 Athens' assembly and Sparta's rulers ----------
  {
    const X = ST.polis;
    part(root, box(22, 0.15, 10, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.08, 0] });
    // Athens: the Assembly on the Pnyx hill, a semicircle of citizens around the speaker's platform
    const ag = asm('voters', root, { title: "Ciudadanos atenienses", sub: "hombres libres hijos de padres ciudadanos: solo ellos podían votar" });
    const sp = asm('speaker', root, { title: "La tribuna del orador", sub: "cualquier ciudadano podía hablar ante la Asamblea" });
    const AX = X - 5.5;
    block(sp, { w: 1.2, d: 0.8, h: 0.5, pal: 'base', name: "Tribuna del orador", pos: [AX, 0, -2.2] });
    pawn(sp, { pal: 'paper', name: "Un ciudadano hablando", s: 2.4 }).position.set(AX, 0.5, -2.2);
    const seats = Array.from({ length: M.ATHENS.voters }, (_, i) => { const row = i % 2, j = Math.floor(i / 2), n = M.ATHENS.voters / 2, a = Math.PI * (0.12 + 0.76 * j / (n - 1));
      return V(AX - Math.cos(a) * (2.6 + row * 0.9), 0, -2.2 + Math.sin(a) * (2.6 + row * 0.9)); });
    seats.forEach((p, i) => pawn(ag, { pal: 'red', name: "Ciudadano", s: 2 }).position.copy(p));
    const hg = asm('hands', root, { title: "Una votación a mano alzada", sub: "la Asamblea decidía las leyes, la guerra y la paz por mayoría" });
    const handM = seats.map(() => mover(hg, new THREE.SphereGeometry(0.11, 12, 8), { pal: 'red', tone: 'hi', name: "Una mano alzada" }));
    const og = asm('nonvoters', root, { title: "Personas que no podían votar", sub: "mujeres, personas esclavizadas y extranjeros: la mayor parte de la gente de Atenas" });
    const others = crowd(og, M.ATHENS.others, { pal: 'paper', tone: 'lo', name: "Mujeres, personas esclavizadas y extranjeros", o: [AX, 0, 2.6], r: 5 });
    // Sparta: two kings, the council of elders, the ephors, soldiers drilling, and the helots who farmed
    const SX = X + 5.5;
    const kg = asm('kings', root, { title: "Dos reyes", sub: "dirigían el ejército en la guerra" });
    for (const dx of [-0.6, 0.6]) { block(kg, { w: 0.8, d: 0.8, h: 0.8, pal: 'base', name: "Trono", pos: [SX + dx, 0, -3.2] }); pawn(kg, { pal: 'blue', name: "Rey", s: 2.4 }).position.set(SX + dx, 0.8, -3.2); }
    const eg = asm('elders', root, { title: "El consejo de ancianos", sub: `${M.SPARTA.elders} hombres mayores de ${M.SPARTA.elderAge} años, con los reyes` });
    const elders = crowd(eg, M.SPARTA.elders, { pal: 'paper', tone: 'mid', name: "Ancianos", o: [SX, 0, -1.8], r: 4 });
    const fg = asm('ephors', root, { title: "Los cinco éforos", sub: "elegidos cada año; se encargaban de los asuntos diarios y vigilaban a los reyes" });
    for (let i = 0; i < M.SPARTA.ephors; i++) pawn(fg, { pal: 'blue', name: "Éforo", s: 1.8 }).position.set(SX + 3.2 + (i - 2) * 0.5, 0, -1.2);
    const lg = asm('soldiers', root, { title: "Soldados espartanos", sub: "todo hombre espartano se entrenaba para la guerra desde los 7 años" });
    const soldiers = crowd(lg, M.SPARTA.soldiers, { pal: 'blue', tone: 'mid', name: "Hoplitas", o: [SX, 0, 1], r: 4 });
    const tg = asm('helots', root, { title: "Ilotas", sub: "agricultores esclavizados que eran muchos más que los espartanos y producían su comida" });
    const helots = crowd(tg, M.SPARTA.helots, { pal: 'dark', tone: 'mid', name: "Ilotas", o: [SX, 0, 3.3], r: 5 });
    labels.push(mark("Atenas: la Asamblea", () => V(AX, 2.2, -4.0)), mark("Esparta", () => V(SX, 2.4, -4.0)),
      { ...mark('', () => V(AX + 3.2, 1.6, -2.2), 'tick'), text: () => { const v = M.voteCount(now); return v ? `a favor ${v.yes} · en contra ${v.no}` : 'debate'; } },
      mark("no podían votar", () => V(AX, 1.1, 4.3), 'tick'), mark('helots', () => V(SX, 1.1, 4.8), 'tick'));
    let now = 0;
    ups.push(s => {
      now = s.c; const u = M.polU(s.c), h = M.hands(s.c);
      handM.forEach((m, i) => { sc(m, i < M.YES ? h : 0); m.position.copy(seats[i]).add(V(0.18, 0.95 + 0.25 * h, 0)); });
      others.begin(); for (let i = 0; i < M.ATHENS.others; i++) others.put(AX - 4.2 + (i % 13) * 0.7, 0, 3.0 + Math.floor(i / 13) * 0.7, 1.6); others.end();
      elders.begin(); for (let i = 0; i < M.SPARTA.elders; i++) elders.put(SX - 2.6 + (i % 14) * 0.4, 0, -2.0 + Math.floor(i / 14) * 0.45, 1.3); elders.end();
      // the soldiers drill: forward and back in their block, once a loop
      const d = 0.6 * Math.sin(2 * Math.PI * u);
      soldiers.begin(); for (let i = 0; i < M.SPARTA.soldiers; i++) soldiers.put(SX - 1.5 + (i % 6) * 0.6 + d, 0, 0.4 + Math.floor(i / 6) * 0.6, 1.7); soldiers.end();
      helots.begin(); for (let i = 0; i < M.SPARTA.helots; i++) helots.put(SX - 4.3 + (i % 15) * 0.6, 0.05 * Math.max(0, Math.sin(2 * Math.PI * (2 * u + i * 0.13))), 2.8 + Math.floor(i / 15) * 0.6, 1.4); helots.end();
    });
  }

  // ---------- 7.5 the golden age: the Parthenon rises, and a line of teachers ----------
  {
    const X = ST.golden, W = 5.6, D = 11.2, CH = 2.0;
    const tg = asm('parthenon', root, { title: "El Partenón", sub: `El templo de Atenea en la Acrópolis, construido ${M.span(...M.PARTH.built)}` });
    part(tg, box(W + 0.7, 0.18, D + 0.7, 0.02), { pal: 'base', tone: 'mid', name: "Pasos", pos: [X - 2, 0.09, 0] });
    part(tg, box(W + 0.35, 0.18, D + 0.35, 0.02), { pal: 'base', tone: 'mid', name: "Pasos", pos: [X - 2, 0.27, 0] });
    part(tg, box(W * 0.6, CH * 0.85, D * 0.68, 0.02), { pal: 'base', tone: 'lo', name: "Sala interior", pos: [X - 2, 0.36 + CH * 0.425, 0] });
    const spots = [];
    for (let i = 0; i < M.PARTH.cols; i++) spots.push([-W / 2 + W * (i + 0.5) / M.PARTH.cols, D / 2 - 0.3]);
    for (let j = M.PARTH.side - 2; j >= 1; j--) spots.push([W / 2 - 0.3, -D / 2 + D * (j + 0.5) / M.PARTH.side]);
    for (let i = M.PARTH.cols - 1; i >= 0; i--) spots.push([-W / 2 + W * (i + 0.5) / M.PARTH.cols, -D / 2 + 0.3]);
    for (let j = 1; j <= M.PARTH.side - 2; j++) spots.push([-W / 2 + 0.3, -D / 2 + D * (j + 0.5) / M.PARTH.side]);
    const colGeo = cyl(0.24, 1, 16, 0.2); colGeo.translate(0, 0.5, 0);
    const cols = spots.map(([x, z]) => mover(tg, colGeo, { pal: 'paper', tone: 'mid', name: "Columna dórica", pos: [X - 2 + x, 0.36, z] }));
    const ng = asm('newcol', root, { title: "La columna que se levanta", sub: "cada una hecha de tambores de mármol apilados" });
    const newc = mover(ng, colGeo, { pal: 'red', tone: 'mid', name: "Columna que se levanta" });
    const rg = asm('roof', root, { title: "Techo y escultura", sub: "un friso y frontones tallados bajo Fidias" });
    const roof = new THREE.Group(); rg.add(roof); roof.position.set(X - 2, 0.36 + CH, 0);
    part(roof, box(W + 0.2, 0.3, D + 0.2, 0.02), { pal: 'paper', tone: 'mid', name: "Friso", pos: [0, 0.15, 0] });
    const tri = new THREE.Shape([new THREE.Vector2(-W / 2 - 0.1, 0), new THREE.Vector2(W / 2 + 0.1, 0), new THREE.Vector2(0, 0.9)]);
    const pg = new THREE.ExtrudeGeometry(tri, { depth: D + 0.2, bevelEnabled: false }); pg.translate(0, 0.3, -D / 2 - 0.1);
    part(roof, pg, { pal: 'paper', tone: 'mid', name: "Frontón y techo" });
    homeless(roof);
    // the teachers: each taught the next
    const lg = asm('teachers', root, { title: "Maestro y alumno", sub: "Sócrates enseñó a Platón; Platón enseñó a Aristóteles; Aristóteles enseñó a Alejandro" });
    const tp = M.TEACHERS.map((_, i) => V(X + 3.6 + i * 1.6, 0.25 * (M.TEACHERS.length - i), 2.2 - i * 1.4));
    tp.forEach((p, i) => { block(lg, { w: 0.9, d: 0.9, h: p.y, pal: 'base', name: "Pedestal", pos: [p.x, 0, p.z] }); pawn(lg, { pal: i === 3 ? 'paper' : 'blue', name: M.TEACHERS[i][0], s: 2.6 }).position.copy(p); });
    const aw = tp.slice(0, -1).map(() => arrow(lg, 'ink', { r: 0.04, head: 0.22, headR: 0.1, name: "enseñó" }));
    labels.push(...M.TEACHERS.map(([n], i) => mark(n, () => tp[i].clone().add(V(0, 1.5, 0)))), mark("el Partenón", () => V(X - 2, 4.0, D / 2)));
    ups.push(s => {
      const r = M.roofUp(s.c); let cur = -1;
      cols.forEach((m, i) => { const h = M.colUp(i, s.c); m.scale.set(1, Math.max(h * CH, 1e-3), 1); m.visible = h > 0.01; if (h > 0.01 && h < 0.99 && cur < 0) cur = i; });
      newc.visible = cur >= 0; if (cur >= 0) { newc.position.copy(cols[cur].position); newc.scale.set(1.03, Math.max(cols[cur].scale.y, 1e-3) + 0.01, 1.03); }
      sc(roof, r);
      const u = M.parthU(s.c);
      aw.forEach((a, i) => { const w = 0.6 + 0.4 * Math.sin(Math.PI * M.frac(2 * u + i / 3)); const A = tp[i].clone().add(V(0.3, 0.8, -0.2)), B = tp[i + 1].clone().add(V(-0.3, 0.8, 0.2)); setArrow(a, A, B.sub(A).multiplyScalar(w)); });
    });
  }

  // ---------- 7.6 Alexander's march: the Persian Empire falls to him, place by place ----------
  {
    const map = mapOf('alex', "De Grecia a la India", "las tierras de la marcha de Alejandro");
    const pts = M.MARCH.map(([, lo, la]) => [lo, la]);
    // the share of the march at which each tile is taken: the first stop within 5 degrees of it
    const takenAt = map.tiles.map(t => { let best = Infinity; M.MARCH.forEach(([, lo, la], i) => { if (deg(t, lo, la) < 5.5) best = Math.min(best, i / (M.MARCH.length - 1)); }); return best; });
    const startGreek = t => t.country === 'Greece' || t.country === 'Macedonia' || (t.country === 'Bulgaria' && t.lat < 42.2);
    const pg = asm('persempire', root, { title: "El Imperio persa", sub: "antes de Alejandro: de Egipto y Anatolia al Indo" });
    const per = map.layer(pg, { pal: 'blue', name: "Imperio persa", where: t => takenAt[t.i] < Infinity && !startGreek(t), grow: 0 });
    const eg = asm('empire', root, { title: "El imperio de Alejandro", sub: "uno de los más grandes que el mundo había visto, ganado en unos diez años" });
    const emp = map.layer(eg, { pal: 'red', name: "El imperio de Alejandro", where: t => takenAt[t.i] < Infinity || startGreek(t) });
    const rg = asm('march', root, { title: "La marcha de Alejandro", sub: `${M.yr(M.MARCH[0][3])} hasta su muerte en Babilonia en ${M.yr(M.ALEX.reign[1])}` });
    const route = map.growRoute(rg, pts, { pal: 'red', r: 0.09, lift: 0.3, name: "La marcha de Alejandro", n: 300 });
    const army = homeless(pawn(rg, { pal: 'red', name: "El ejército de Alejandro", s: 2.6 }));
    const cg = asm('alexcities', root, { title: "Ciudades en el camino", sub: "Alejandría, en Egipto, se convirtió en la mayor ciudad helenística" });
    for (const n of ["Pela", "Alejandría", "Babilonia", "Persépolis"]) { const s = M.MARCH.find(m => m[0] === n); map.pin(cg, s[1], s[2], { pal: 'ink', name: n, s: 1.4 }); }
    const P = (lo, la, y = 1.2) => map.P(lo, la, y);
    labels.push(...["Pela", "Alejandría", "Babilonia", "Persépolis"].map(n => { const s = M.MARCH.find(m => m[0] === n); return mark(n, () => P(s[1], s[2]).add(V(0, 0, -0.6))); }),
      { ...mark('', () => { const u = M.marchU(now); return u > 0.01 && M.marchFade(now) > 0.5 ? route.at(u).clone().add(V(0, 1.9, 0)) : null; }, 'tick'), text: () => { const st = M.stopAt(M.marchU(now)); return `${st[0]}, ${M.yr(st[3])}`; } });
    let now = 0;
    ups.push(s => {
      now = s.c; const u = M.marchU(s.c), f = M.marchFade(s.c);
      per.set(t => 1 - (takenAt[t.i] <= u ? 1 : 0) * f); emp.set(t => (startGreek(t) || takenAt[t.i] <= u ? 1 : 0) * f);
      route.set(f > 0.02 ? u : 0); sc(army, u > 0.005 && f > 0.5 ? 1 : 0); if (army.visible) army.position.copy(route.at(u));
      map.flush();
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
