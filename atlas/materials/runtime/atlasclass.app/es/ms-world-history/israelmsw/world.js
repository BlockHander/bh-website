// The figure for Ancient Israel and Judaism: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover, 4.1, 4.4, 4.5): blue the rivers; red Canaan, and Abraham's journey as the Bible tells it
// (4.1); on 4.4 red the one kingdom and then Judah, blue Israel in the north after the split; on 4.5 red Judah
// and the exiles' road to Babylon and back. The tablets (4.2): red the commandment being read. The scroll (4.3): red
// the book of the Torah the scroll is open at, and the Torah in the Hebrew Bible. The diaspora (4.6): red the roads
// from Jerusalem to the Jewish communities abroad. The roots (4.7): red Judaism, blue the two faiths that grew from it.
// Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { hexMap, pawn, placed, camAt as cam, inPoly, mark, mover, sc, homeless, strip, yr, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, tab: 44, scroll: 74, dias: 112, roots: 160 };
const MAP = { map: { key: 'islam', w: 24, crop: [28, 49, 26, 39] }, dias: { key: 'islam', w: 34, crop: [-10, 52, 24, 48] } };
export const camAt = (s, lon, lat) => cam(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop, lon, lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, parent) => hexMap(parent, MAP[s].key, { ...placed(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop), name: "Tierra" });
  let now = 0, lk = {};

  // ---------- cover, 4.1, 4.2, 4.4, 4.5: Canaan between Egypt and Mesopotamia ----------
  {
    const map = mapOf('map', asm('land', root, { title: "Asia sudoccidental y Egipto", sub: "Canaán está entre el Nilo y la Media Luna Fértil" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const cg = asm('canaan', root, { title: "Canaán", sub: "la tierra entre el río Jordán y el mar Mediterráneo" });
    const canaan = map.layer(cg, { pal: 'red', name: "Canaán", where: t => inPoly(M.CANAAN, t.lon, t.lat), grow: 0 });
    const kg = asm('kingdom', root, { title: "El reino de David y Salomón", sub: `un solo reino, de hacia ${yr(M.DAVID)} a hacia ${yr(M.SPLIT)}` });
    const unitedI = map.layer(kg, { pal: 'red', name: "El reino unido", where: t => inPoly(M.ISRAEL, t.lon, t.lat), grow: 0 });
    const ig = asm('israel', root, { title: "El reino de Israel", sub: `el norte, capital Samaria; conquistado por Asiria hacia ${yr(M.ASSYRIA)}` });
    const israel = map.layer(ig, { pal: 'blue', name: "Israel", where: t => inPoly(M.ISRAEL, t.lon, t.lat), grow: 0 });
    const jg = asm('judah', root, { title: "El reino de Judá", sub: `el sur, capital Jerusalén; conquistado por Babilonia en ${yr(M.EXILE.fall)}` });
    const judah = map.layer(jg, { pal: 'red', name: "Judá", where: t => inPoly(M.JUDAH, t.lon, t.lat), grow: 0 });
    const ag = asm('abraham', root, { title: "El viaje de Abraham", sub: "como lo cuenta el Génesis: desde Ur, pasando por Harán, hasta Canaán" });
    const abe = map.growRoute(ag, M.ABRAHAM_ROUTE, { pal: 'red', r: 0.07, lift: 0.3, name: "El viaje de Abraham", n: 120 });
    const abeP = homeless(pawn(ag, { pal: 'red', name: "Abraham y su familia", s: 2 }));
    const eg = asm('exile', root, { title: "El camino al destierro", sub: `De Jerusalén a Babilonia, ${yr(M.EXILE.fall)}; de regreso a casa después de ${yr(M.EXILE.cyrus)}` });
    const exr = map.route(eg, M.EXILE_ROUTE, { pal: 'red', tone: 'hi', r: 0.06, lift: 0.25, name: "El camino a Babilonia" });
    const exP = [0, 1, 2].map(() => homeless(pawn(eg, { pal: 'red', name: "Desterrados de Judá", s: 1.6 })));
    const wg = asm('rivers', root, { title: "Los grandes ríos", sub: "el Nilo en Egipto; el Éufrates y el Tigris en Mesopotamia" });
    for (const [n, pts] of Object.entries(M.RIVERS)) map.route(wg, pts, { pal: 'blue', tone: 'mid', r: 0.06, lift: 0.12, name: n[0].toUpperCase() + n.slice(1) });
    const pg = asm('places', root, { title: "Posiciones", sub: "ciudades de los relatos y de los reinos" });
    for (const k of ['ur', 'harran', 'jerusalem', 'samaria', 'babylon', 'memphis', 'nineveh', 'damascus']) map.pin(pg, ...M.PL[k], { pal: 'ink', name: k[0].toUpperCase() + k.slice(1), s: 1.2 });
    const on = (key, html, at) => mark(html, () => (lk[key] || 0) > 0.5 ? at() : null);
    const any = (keys, html, at, cls) => mark(html, () => keys.some(k => (lk[k] || 0) > 0.5) || (keys.includes('cover') && !['abe', 'king', 'exile'].some(k => (lk[k] || 0) > 0.5)) ? at() : null, cls);
    labels.push(mark("mar Mediterráneo", () => P(31, 34, 0)), mark("Desierto de Arabia", () => P(41, 29, 0), 'tick'),
      mark("Éufrates", () => P(40.6, 35.6, 0), 'tick'), mark("Tigris", () => P(44.6, 35.4, 0), 'tick'), mark("Nilo", () => P(31.9, 27.6, 0), 'tick'),
      any(['abe', 'exile'], "Ur", () => P(...M.PL.ur).add(V(0.7, 0, 0.3))), on('abe', "Harán", () => P(...M.PL.harran).add(V(0, 0, -0.5))),
      any(['cover', 'abe'], "Canaán", () => P(35.4, 32.4, 0.4).add(V(1.4, 0, 0))), mark("Egipto", () => P(30.2, 28.0, 0), 'tick'),
      any(['king', 'exile'], "Jerusalén", () => P(...M.PL.jerusalem).add(V(-1.3, 0, 0.3))), on('king', "Samaria", () => P(...M.PL.samaria).add(V(-1.2, 0, -0.3))),
      on('king', "Israel", () => P(36.9, 33.0, 0.3)), on('king', "Judá", () => P(36.6, 31.0, 0.3)), on('king', "Asiria", () => P(...M.PL.nineveh).add(V(0, 0, -0.5))),
      any(['exile'], "Babilonia", () => P(...M.PL.babylon).add(V(0.4, 0, 0.6))));
    ups.push((s, look) => {
      lk = look; const ab = look.abe || 0, ki = look.king || 0, xl = look.exile || 0;
      const yk = M.kingYear(s.c), ye = M.exYear(s.c);
      canaan.all(Math.max(0, 1 - ki - xl));
      unitedI.all(ki * (yk < M.SPLIT ? 1 : 0)); israel.all(ki * (yk >= M.SPLIT && yk < M.ASSYRIA ? 1 : 0));
      judah.all(Math.max(ki, xl * (ye < M.EXILE.fall || ye >= M.EXILE.cyrus + 12 ? 1 : 0.15)));
      const ua = M.abeU(s.c); abe.set(ab > 0.5 ? ua : 0); sc(abeP, ab > 0.5 && ua > 0.01 ? 1 : 0); if (abeP.visible) abeP.position.copy(abe.at(ua));
      exr.visible = xl > 0.5; const uu = M.exU(ye);
      exP.forEach((p, i) => { sc(p, xl > 0.5 && ye >= M.EXILE.first ? 1 : 0); if (p.visible) p.position.copy(exr.at(Math.max(uu - i * 0.03, 0))); });
      map.flush();
    });
  }

  // ---------- 4.2 the Ten Commandments: two tablets, read one line at a time ----------
  {
    const X = ST.tab;
    part(root, box(16, 0.2, 9, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X, -0.1, 0] });
    const mg = asm('sinai', root, { title: "Monte Sinaí", sub: "donde, según la Biblia, Dios dio los mandamientos a Moisés" });
    part(mg, new THREE.ConeGeometry(3.4, 4.2, 7), { pal: 'base', tone: 'lo', name: "Monte Sinaí", pos: [X, 2.1, -3.2] });
    const tg = asm('tablets', root, { title: "Las dos tablas", sub: "diez mandamientos en dos tablas de piedra (Éxodo 20, Deuteronomio 5)" });
    const rows = [];
    for (const [sx, k0] of [[-1, 0], [1, 5]]) {
      const tx = X + sx * 1.15;
      part(tg, box(1.9, 2.4, 0.3, 0.03), { pal: 'paper', tone: 'mid', name: "Tabla de piedra", pos: [tx, 1.4, 0] });
      part(tg, cyl(0.95, 0.3, 32), { pal: 'paper', tone: 'mid', name: "Tabla de piedra", pos: [tx, 2.6, 0], rot: [Math.PI / 2, 0, 0] });
      for (let i = 0; i < 5; i++) rows.push(part(tg, box(1.4, 0.1, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: M.TEN[k0 + i], pos: [tx, 2.6 - i * 0.48, 0.17] }));
    }
    const lg = asm('law', root, { title: "El mandamiento que se lee", sub: "leyes sobre Dios y leyes sobre cómo tratar a otras personas" });
    const lit = mover(lg, box(1.5, 0.14, 0.06, 0.01), { pal: 'red', tone: 'hi', name: "Este mandamiento" });
    const who = pawn(mg, { pal: 'paper', name: "Moisés", s: 3 }); who.position.set(X - 3.2, 0, 1.2);
    labels.push(mark("Monte Sinaí", () => V(X, 4.7, -3.2)), mark("Moisés", () => V(X - 3.2, 1.4, 1.2), 'tick'),
      { ...mark('', () => V(X, 3.9, 0.6), 'board'), text: () => `${M.tabStep(now) + 1}. ${M.TEN[M.tabStep(now)]}` });
    ups.push(s => { const i = M.tabStep(s.c); lit.position.copy(rows[i].position).add(V(0, 0, 0.03)); });
  }

  // ---------- 4.3 the Torah scroll, and the three parts of the Hebrew Bible ----------
  {
    const X = ST.scroll, W = 7, N = M.BOOKS.length;
    part(root, box(16, 0.2, 8, 0.03), { pal: 'board', tone: 'faint', name: "Suelo", pos: [X + 2, -0.1, 0] });
    const sg = asm('scroll', root, { title: "Un rollo de la Torá", sub: "los cinco libros de Moisés, escritos a mano sobre pergamino y enrollados en dos varas" });
    const rollers = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(X - 1.5 + sx * (W / 2 + 0.2), 0, 0); sg.add(g);
      part(g, cyl(0.06, 3.6, 10), { pal: 'dark', tone: 'mid', name: "Vara de madera", pos: [0, 1.8, 0] });
      part(g, cyl(0.26, 2.4, 24), { pal: 'paper', tone: 'mid', name: "Pergamino enrollado", pos: [0, 1.8, 0] }); return homeless(g); });
    part(sg, box(W, 2.3, 0.04, 0.01), { pal: 'paper', tone: 'lo', name: "Pergamino", pos: [X - 1.5, 1.8, 0] });
    const cols = M.BOOKS.map((b, i) => part(sg, box(W / N - 0.3, 1.8, 0.06, 0.01), { pal: 'base', tone: 'lo', name: `El libro de ${b}`, pos: [X - 1.5 - W / 2 + W * (i + 0.5) / N, 1.8, 0.04] }));
    const bg = asm('book', root, { title: "El libro en el que está abierto el rollo", sub: "se lee en voz alta en la sinagoga, una porción cada semana" });
    const lit = mover(bg, box(W / N - 0.28, 1.82, 0.08, 0.01), { pal: 'red', tone: 'mid', name: "Este libro" });
    const hg = asm('tanakh', root, { title: "La Biblia hebrea", sub: "Torá, Profetas y Escritos: en hebreo, el Tanaj" });
    M.TANAKH.forEach(([n], i) => part(hg, box(1.8, 0.5, 1.2, 0.03), { pal: i ? 'paper' : 'red', tone: 'mid', name: n, pos: [X + 5.2, 0.25 + i * 0.52, 0] }));
    labels.push(...M.BOOKS.map((b, i) => mark(b, () => V(X - 1.5 - W / 2 + W * (i + 0.5) / N, 0.4, 0.3), 'tick')), mark("la Torá", () => V(X - 1.5, 3.9, 0)),
      ...M.TANAKH.map(([n], i) => mark(n, () => V(X + 6.6, 0.25 + i * 0.52, 0.6), 'tick')), mark("la Biblia hebrea", () => V(X + 5.2, 2.2, 0)));
    ups.push(s => {
      const i = M.bookAt(s.c), u = M.scrollU(s.c);
      lit.position.copy(cols[i].position).add(V(0, 0, 0.02));
      rollers.forEach(r => { r.rotation.y = 6 * u; });
    });
  }

  // ---------- 4.6 the diaspora: from Jerusalem to Jewish communities around the Mediterranean and beyond ----------
  {
    const map = mapOf('dias', asm('diasland', root, { title: "El mundo mediterráneo", sub: "de España a Persia" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const jg = asm('jerusalem', root, { title: "Jerusalén", sub: `el Segundo Templo destruido por Roma en ${M.TEMPLE_FALL} d. C.` });
    map.pin(jg, ...M.PL.jerusalem, { pal: 'red', name: "Jerusalén", s: 1.8 });
    const dg = asm('diaspora', root, { title: "La diáspora", sub: "comunidades judías que viven fuera de la tierra de Israel" });
    const roads = M.COMMUNITIES.map(([n, k]) => map.growRoute(dg, [M.PL.jerusalem, M.PL[k]], { pal: 'red', r: 0.06, lift: 0.2, arc: 0.12, name: `A ${n}`, n: 48 }));
    const cg = asm('communities', root, { title: "Comunidades judías", sub: "algunas de las más grandes, en la época romana y después" });
    const pins = M.COMMUNITIES.map(([n, k]) => homeless(map.pin(cg, ...M.PL[k], { pal: 'ink', name: n, s: 1.4 })));
    labels.push(mark("Jerusalén", () => P(...M.PL.jerusalem).add(V(0.4, 0, 0.8))), ...M.COMMUNITIES.map(([n, k], i) => mark(n, () => M.diaU(i, now) > 0.5 ? P(...M.PL[k], 0.8).add(V(0, 0, -0.5)) : null)),
      mark("mar Mediterráneo", () => P(18, 35, 0), 'tick'));
    ups.push(s => {
      roads.forEach((r, i) => r.set(M.diaU(i, s.c)));
      pins.forEach((p, i) => { const u = M.diaU(i, s.c); p.visible = u > 0.95; });
      map.flush();
    });
  }

  // ---------- 4.7 roots: Judaism, and the two faiths that grew from it ----------
  {
    const X = ST.roots, T = M.ROOTS;
    const tg = asm('timeline', root, { title: "Tres religiones a lo largo del tiempo", sub: "la barra de cada religión comienza cuando los historiadores fechan su inicio" });
    const tl = strip(tg, { at: [X, 0, 0], from: T.from, to: T.to, width: 15, step: 100, label: 400 });
    const g0 = asm('judaism', root, { title: 'Judaism', sub: M.FAITHS[0].what });
    const g1 = asm('daughters', root, { title: "El cristianismo y el islam", sub: "ambos remontan su fe a Abraham y al único Dios" });
    const bars = M.FAITHS.map((f, i) => ({ f, i, m: mover(i ? g1 : g0, box(1, 0.3, 0.5, 0.03), { pal: i ? 'blue' : 'red', tone: 'mid', name: f.name }) }));
    const links = [1, 2].map(i => arrow(g1, 'ink', { r: 0.05, head: 0.3, headR: 0.14, name: `${M.FAITHS[i].name} surgió del judaísmo` }));
    const Z = i => -1 - i * 1.3;
    labels.push(...tl.tickLabels(), ...bars.map(({ f, i }) => mark(f.name, () => now && M.rootsYear(now) > f.from ? tl.X(f.from, 0.6).add(V(0.9, 0, Z(i))) : null)),
      { ...mark('', () => V(X, 3.2, -2.5), 'board'), text: () => yr(Math.round(M.rootsYear(now) / 10) * 10) });
    ups.push(s => {
      const y = M.rootsYear(s.c);
      for (const { f, i, m } of bars) {
        const w = Math.max((y - f.from) * tl.u, 0); m.visible = w > 0.02; m.scale.set(Math.max(w, 1e-3), 1, 1);
        m.position.copy(tl.X(f.from, 0.2)).add(V(w / 2, 0, Z(i)));
      }
      links.forEach((a, j) => { const f = M.FAITHS[j + 1], on = y > f.from; a.visible = on; if (on) setArrow(a, tl.X(f.from, 0.4).add(V(0, 0, Z(0) - 0.2)), V(0, 0, Z(j + 1) - Z(0) + 0.5)); });
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
