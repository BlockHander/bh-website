// The figure for Movements and Debates, 1940s–2000s: one scene per idea along +x, the camera flying between them.
// Colour code. 4.1–4.2 (the Atlantic map): red the African and Caribbean nations winning independence, year by year;
// blue the United States, home of the Black Freedom movement; dark the Black states independent long before (Haiti,
// Liberia, Ethiopia). 4.3: red the two loans Black veterans got, blue the Double V's victory abroad, red its victory at home.
// 4.4: red the fight against segregation (above the strip), blue segregation and resistance to integration (below).
// 4.5: blue the neighborhoods graded A and B, dark C, red D ("hazardous"). 4.6: blue the four organizations' years, red
// Black registration after the Voting Rights Act, dark before it. 4.7: blue the leader-centered group, red Ella Baker's
// group-centered one and the 1964 boycott. 4.8: red the leader's call, blue the answering chorus. 4.9–4.12: blue the
// civil rights side, red Black Power. 4.13–4.14: red race, blue gender, dark class, the person where they meet.
// 4.15–4.16: red Black Americans' figures, blue the comparison. 4.17–4.19: red the African American line of music,
// blue the genres it shaped beyond it. 4.20–4.21: blue science and medicine, red imagined futures (Afrofuturism).
// Every loop closes on its scene's run (model.js: 30 s). No likenesses: people are pawns.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, bars, dot, putAt, rod, setRod } from '../kit.js';
import { hexMap, pawn, crowd, house, timeline } from '../maps.js';
import * as M from './model.js';

export const ST = { world: 0, war: 50, brown: 90, city: 130, orgs: 170, women: 210, songs: 250, power: 290, inter: 330, data: 370, culture: 410, future: 450 };
const TAU = 2 * Math.PI;
const { frac, smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), P3 = V(), S3 = V(), T1 = V();
// many small solids as one part (a wall of loans), placed with put() between begin() and end()
function many(parent, geo, n, { pal = 'paper', tone = 'lo', name }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => { if (k >= n) return; P3.set(x, y, z); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// pins on a timeline strip, each label ending at its pin and stepping up past earlier labels of its row (as in US
// history's 1.7), so no stem crosses a label. events: [{ y, text }], up(e) ±1, pal(e). Returns { update(year), labels, top }
function strip(tl, g, events, { up = () => 1, pal = () => 'ink', CH = 0.17, STEP = 0.45, base = 0.55 } = {}) {
  const placed = [];
  const pins = events.map(e => {
    const u = up(e), x = tl.X(e.y).x, w = e.label.length * CH + 0.3;
    const lvl = placed.filter(q => q.u === u && q.x > x - w).reduce((m, q) => Math.max(m, q.lvl + 1), 0);
    placed.push({ u, x, lvl });
    const gp = new THREE.Group(); g.add(gp); const hgt = base + STEP * lvl;
    const stem = part(gp, cyl(0.02, 1, 8).translate(0, 0.5, 0), { pal: 'dark', tone: 'mid', name: e.text }); stem.userData.home = null;
    const head = part(gp, new THREE.SphereGeometry(0.1, 16, 10), { pal: pal(e), tone: 'hi', name: e.text }); head.userData.home = null;
    gp.position.copy(tl.X(e.y)); gp.position.z -= 0.1; if (u < 0) gp.position.y -= 0.06;
    return { e, gp, stem, head, hgt, u };
  });
  let yr = -Infinity;
  const top = base + STEP * Math.max(0, ...placed.filter(q => q.u > 0).map(q => q.lvl)) + 0.5;
  const labels = pins.map(p => mark(p.e.label, () => yr >= p.e.y + 0.3 ? p.gp.position.clone().add(V(-0.16, p.u * p.hgt, 0)) : null, 'axis'));
  const update = y => {
    yr = y;
    for (const p of pins) {
      const a = smooth(p.e.y - 0.5, p.e.y + 1, y), b = smooth(p.e.y + 0.3, p.e.y + 1.5, y);
      p.stem.visible = a > 1e-3; p.stem.scale.y = Math.max(a * p.hgt, 1e-3); p.stem.rotation.x = p.u < 0 ? Math.PI : 0;
      sc(p.head, b); p.head.position.y = p.u * a * p.hgt;
    }
  };
  return { update, labels, top };
}
// a year cursor on a strip, and its board label
function cursor(tl, g, h, get) {
  const cur = part(g, box(0.05, 1, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null; cur.scale.y = h;
  return { label: { ...mark('', () => tl.X(get()).add(V(0.12, h + 0.15, 0.15)), 'board'), text: () => `${Math.round(get())}` },
    update: y => cur.position.copy(tl.X(y)).add(V(0, h / 2, 0.15)) };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 4.1–4.2 the Atlantic world, 1930–1990: independence spreading, the diaspora's hubs and links ----------
  {
    const X = ST.world, map = hexMap(root, 'atlantic', { at: [X, 0, 0], width: 30, name: "Tierra" });
    const yOf = t => M.INDEPENDENCE[t.country === 'Somaliland' ? "Somalia" : t.country];
    const ind = map.layer(asm('independence', root, { title: "Independencia", sub: "Naciones africanas y caribeñas libres del dominio europeo" }), { pal: 'red', name: "Naciones recién independizadas", where: t => yOf(t) !== undefined });
    const old = map.layer(asm('oldstates', root, { title: "Haití, Liberia, Etiopía", sub: "Estados negros independientes desde mucho antes" }), { pal: 'dark', name: "Estados negros independientes desde hace mucho", where: t => t.country in M.OLD_STATES });
    const us = map.layer(asm('usa', root, { title: "Estados Unidos", sub: "el movimiento por la libertad de los negros, de la década de 1940 a la de 1970" }), { pal: 'blue', name: "Estados Unidos", where: t => t.country === 'USA' });
    const hg = asm('hubs', root, { title: "Centros de la diáspora", sub: "Harlem, París, La Habana, Martinica, Dakar, Accra" });
    const H = Object.fromEntries(M.HUBS.map(h => [h.key, { ...h, pin: map.pin(hg, h.lon, h.lat, { pal: 'ink', name: `${h.name}: ${h.note}`, s: 1.2 }) }]));
    const lg = asm('links', root, { title: "Vínculos a través de la diáspora", sub: "escritores, artistas y activistas, 1930–1960" });
    const links = M.LINKS.map(l => ({ l, r: map.growRoute(lg, [[H[l.a].lon, H[l.a].lat], [H[l.b].lon, H[l.b].lat]], { pal: 'ink', tone: 'hi', r: 0.05, lift: 0.4, arc: 0.12, name: l.what }) }));
    let year = M.WORLD.from;
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const off = { harlem: [-1.4, -0.4], paris: [1.2, -0.4], havana: [-1.5, 0.3], martinique: [1.6, 0.3], dakar: [-1.3, 0.4], accra: [0.9, 0.6] };
    labels.push(...M.HUBS.map(h => mark(h.name, () => P(h.lon, h.lat, 0.8).add(V(...[off[h.key][0], 0, off[h.key][1]])))),
      { ...mark('', () => P(-40, 52, 0.3), 'board'), text: () => `${Math.round(year)}` },
      mark(`${M.YEAR_OF_AFRICA}: el Año de África`, () => year >= M.YEAR_OF_AFRICA && year < M.YEAR_OF_AFRICA + 4 ? P(16, -4, 1.2) : null),
      mark("Estados Unidos", () => P(-100, 38, 0.5)), mark("África", () => P(20, 18, 0.6)), mark("Caribe", () => P(-72, 12, 0.5)));
    ups.push(s => {
      year = M.worldYear(s.c);
      ind.set(t => smooth(yOf(t) - 0.5, yOf(t) + 1.2, year) * 0.5); old.all(0.5); us.all(0.5);
      for (const { l, r } of links) r.set(smooth(l.y - 1, l.y + 3, year));
      map.flush();
    });
  }

  // ---------- 4.3 the Double V and the G.I. Bill: VA loans in 13 Mississippi cities, 1947, one cube per loan ----------
  {
    const X = ST.war, COLS = M.LOAN_COLS, s = 0.1, W0 = X - 1.5;
    const wg = asm('loans', root, { title: "préstamos garantizados por la VA, 13 ciudades de Mississippi, 1947", sub: `${M.LOANS.total.toLocaleString('en-US')} préstamos: un cubo cada uno` });
    part(wg, box(COLS * s + 0.3, 0.12, 0.5, 0.02), { pal: 'board', tone: 'faint', name: "Base", pos: [W0 + COLS * s / 2 - s / 2, -0.06, 0] });
    const wall = many(wg, new THREE.BoxGeometry(0.086, 0.086, 0.086), M.LOANS.total - M.LOANS.black, { pal: 'paper', tone: 'lo', name: "Préstamos a veteranos blancos" });
    const bg = asm('black', root, { title: "Préstamos a veteranos negros", sub: `${M.LOANS.black} de ${M.LOANS.total.toLocaleString('en-US')}` });
    const BX = W0 + COLS * s + 0.9;
    part(bg, box(0.6, 0.12, 0.5, 0.02), { pal: 'board', tone: 'faint', name: "Base", pos: [BX, -0.06, 0] });
    const two = [0, 1].map(k => { const m = part(bg, box(0.086, 0.086, 0.086, 0.01), { pal: 'red', tone: 'hi', name: "Un préstamo a un veterano negro", pos: [BX - 0.06 + 0.12 * k, 0.05, 0] }); m.userData.home = null; return m; });
    // the Double V: victory abroad (blue) and at home (red), two Vs standing interlocked on a plinth
    const vg = asm('doublev', root, { title: "La Doble V", sub: `la campaña del Pittsburgh Courier, desde ${M.WAR.letter}` });
    const VX = X - 4.6;
    part(vg, box(1.9, 0.2, 0.8, 0.03), { pal: 'base', tone: 'mid', name: "Pedestal", pos: [VX, 0.1, 0] });
    const vee = (dx, pal, nm, z) => { for (const a of [-1, 1]) part(vg, box(0.16, 1.5, 0.12, 0.02), { pal, tone: 'mid', name: nm, pos: [VX + dx + a * 0.3, 0.95, z], rot: [0, 0, -a * 0.38], ex: [dx, 0.4, z] }); };
    vee(-0.3, 'blue', "Victoria en el extranjero (sobre el fascismo)", -0.08); vee(0.3, 'red', "Victoria en casa (sobre Jim Crow)", 0.08);
    // a Tuskegee trainer, its tail painted red, circling the field: three laps a run
    const pg = asm('tuskegee', root, { title: "Los Aviadores de Tuskegee", sub: "los primeros pilotos militares afroamericanos" });
    const plane = new THREE.Group(); pg.add(plane);
    part(plane, box(0.7, 0.11, 0.11, 0.04), { pal: 'paper', tone: 'mid', name: "Fuselaje" });
    part(plane, box(0.18, 0.025, 1.0, 0.01), { pal: 'paper', tone: 'mid', name: "Alas", pos: [0.06, 0, 0] });
    part(plane, box(0.12, 0.18, 0.025, 0.01), { pal: 'red', tone: 'hi', name: "Cola roja", pos: [-0.32, 0.1, 0] });
    part(plane, box(0.1, 0.02, 0.36, 0.01), { pal: 'red', tone: 'hi', name: "Cola roja", pos: [-0.32, 0.02, 0] });
    plane.traverse(m => { if (m.userData) m.userData.home = null; });
    let shown = 0;
    labels.push({ ...mark('', () => V(W0 + COLS * s / 2, COLS * s + 0.5, 0), 'board'), text: () => `${shown.toLocaleString('en-US')} loans` },
      mark(`${M.LOANS.black} a veteranos negros`, () => shown >= M.LOANS.total ? V(BX, 0.55, 0) : null),
      mark("victoria en el extranjero", () => V(VX - 0.9, 2.0, 0)), mark("victoria en casa", () => V(VX + 0.9, 2.0, 0)));
    ups.push(st => {
      shown = M.loansShown(st.c);
      const n = Math.min(shown, M.LOANS.total - M.LOANS.black);
      wall.begin(); for (let k = 0; k < n; k++) wall.put(W0 + (k % COLS) * s, 0.045 + Math.floor(k / COLS) * s, 0); wall.end();
      two.forEach((m, k) => sc(m, smooth(M.LOANS.total - 2 + k, M.LOANS.total - 1 + k, shown + 0.5)));
      const a = TAU * frac(st.c / M.PLANE), r = 1.7;
      plane.position.set(VX + r * Math.cos(a), 3.0 + 0.15 * Math.sin(2 * a), -0.6 + 0.8 * Math.sin(a));
      plane.rotation.set(0.35, -a - Math.PI / 2, 0);
    });
  }

  // ---------- 4.4 from Plessy to the Civil Rights Act on one strip; the Little Rock Nine walking in ----------
  {
    const X = ST.brown, tl = timeline(root, { at: [X, 0, 0], from: M.BROWN.from, to: M.BROWN.to, width: 18, step: 5, label: 10 });
    const tg = asm('timeline', root, { title: "El camino a Brown y la resistencia", sub: '1890–1970' });
    const pins = strip(tl, tg, M.LAW.map(e => ({ ...e, label: `${e.y} ${e.short}` })), { up: e => e.side === 'cr' ? 1 : -1, pal: e => e.side === 'cr' ? 'red' : 'blue' });
    let yr = M.BROWN.from;
    const cur = cursor(tl, tg, pins.top, () => yr);
    // two schools behind the strip; from 1957 nine students walk from one to the other's door
    const sg = asm('schools', root, { title: "Dos sistemas escolares", sub: "separados y desiguales, hasta Brown" });
    const SZ = -3.4, A = V(X - 3, 0, SZ), Bp = V(X + 3, 0, SZ);
    house(sg, { pal: 'blue', roof: 'base', name: "Una escuela blanca", w: 2.2, d: 1.2, h: 0.9 }).position.copy(Bp);
    house(sg, { pal: 'red', roof: 'base', name: "Una escuela negra", w: 1.4, d: 1.0, h: 0.6 }).position.copy(A);
    const ng = asm('nine', root, { title: "Los Nueve de Little Rock", sub: `Central High School, ${M.LAW.find(e => e.short === 'Little Rock Nine').y}` });
    const nine = crowd(ng, M.LITTLE_ROCK, { pal: 'red', tone: 'mid', name: "Estudiantes integrando una escuela", o: [X, 0, SZ], r: 5 });
    labels.push(...tl.tickLabels(), ...pins.labels, cur.label, mark("escuela negra", () => A.clone().add(V(0, 1.4, 0))), mark("escuela blanca", () => Bp.clone().add(V(0, 1.9, 0))));
    ups.push(s => {
      yr = M.brownYear(s.c); pins.update(yr); cur.update(yr);
      const go = smooth(1957, 1963, yr);
      nine.begin();
      for (let k = 0; k < M.LITTLE_ROCK; k++) { const w = clamp(go * 1.4 - k * 0.05); T1.copy(A).lerp(Bp, 0.18 + 0.62 * w); nine.put(T1.x - 0.12 * (k % 3), 0.03 * Math.abs(Math.sin(TAU * 3 * w)), T1.z + 0.9 + 0.2 * (k % 3), go > 0.01 ? 1.3 : 0); }
      nine.end();
    });
  }

  // ---------- 4.5 redlining: a schematic city graded A–D as the HOLC graded them; loans flow to A and B ----------
  {
    const X = ST.city, N = M.CITY, S = 1.0, x0 = X - (N - 1) * S / 2, z0 = -(N - 1) * S / 2;
    const gs = M.GRADES.map(g => asm(`grade${g.g}`, root, { title: `Grado ${g.g}: “${g.name}”`, sub: g.g === 'D' ? "marcado en rojo: sin préstamos con respaldo federal" : "tal como la HOLC lo coloreó en su mapa" }));
    part(root, box(N * S + 0.6, 0.08, N * S + 0.6, 0.02), { pal: 'board', tone: 'faint', name: "La ciudad", pos: [X, -0.04, 0] });
    const blocks = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const g = M.gradeOf(i, j), G = M.GRADES[g];
      const m = part(gs[g], box(0.84, 1, 0.84, 0.03), { pal: G.pal, tone: 'mid', name: `Manzana de grado ${G.g}` }); m.userData.home = null;
      blocks.push({ m, g, i, j, x: x0 + i * S, z: z0 + j * S, d: Math.hypot(i - 1.5, j - 3.5) });
    }
    const rg = asm('rail', root, { title: "Río y ferrocarril", sub: "el borde industrial junto al que estaban las manzanas más antiguas y más pobres" });
    part(rg, box(0.5, 0.04, N * S + 0.6, 0.02), { pal: 'dark', tone: 'faint', name: "Río", mat: shadeMat('dark', { opacity: 0.3 }), pos: [x0 - 0.95, 0, 0] });
    for (const dx of [-0.08, 0.08]) part(rg, box(0.03, 0.04, N * S, 0.005), { pal: 'ink', tone: 'mid', name: "Ferrocarril", pos: [x0 - 0.5 + dx, 0.03, 0] });
    // loans: coins dropping onto A and B blocks, eight in flight, each once per run
    const lg = asm('mortgages', root, { title: "Hipotecas con respaldo federal", sub: "a las manzanas con grado A y B" });
    const good = blocks.filter(b => b.g <= 1), coins = Array.from({ length: 8 }, (_, k) => { const m = part(lg, cyl(0.16, 0.05, 20), { pal: 'paper', tone: 'hi', name: "Una hipoteca" }); m.userData.home = null; return { m, k }; });
    let u0 = 0;
    labels.push(...M.GRADES.map(G => { const b = blocks.find(q => M.GRADES[q.g] === G && (G.g !== 'D' || q.i === 1)); return mark(G.g, () => V(b.x, (b.m.scale.y || 0) + 0.3, b.z)); }),
      mark('river', () => V(x0 - 0.95, 0.2, z0 - 0.9)), mark('railroad', () => V(x0 - 0.5, 0.2, -z0 + 0.8)));
    ups.push(s => {
      const u = M.cityU(s.c); u0 = u;
      for (const b of blocks) {
        const G = M.GRADES[b.g], k = smooth(0.03 + 0.03 * b.g, 0.12 + 0.03 * b.g, u) * (1 - smooth(0.93, 0.99, u));
        const h = Math.max((0.15 + G.h) * M.equity(b.g, u) * k, 1e-3); b.m.visible = k > 1e-3;
        b.m.scale.set(1, h, 1); b.m.position.set(b.x, h / 2, b.z);
      }
      for (const { m, k } of coins) {
        const v = frac(s.c / (M.RUN / 4) + k / 8), b = good[(k * 7 + Math.floor(s.c / (M.RUN / 4) + k / 8) * 3) % good.length], top = b.m.scale.y;
        const f = smooth(0.1, 0.6, v);
        m.position.set(b.x, top + 0.03 + 3 * (1 - f), b.z);
        sc(m, ends(v, 0.1) * smooth(0.25, 0.32, u) * (1 - smooth(0.9, 0.95, u)));
      }
    });
  }

  // ---------- 4.6 the Big Four on one strip, and Black registration before and after the Voting Rights Act ----------
  {
    const X = ST.orgs, tl = timeline(root, { at: [X, 0, 0], from: M.ORGS.from, to: M.ORGS.to, width: 16, step: 1, label: 5 });
    const og = asm('orgs', root, { title: "Los Cuatro Grandes", sub: "NAACP, CORE, SCLC, SNCC" });
    const spans = M.BIG4.map((o, i) => { const m = part(og, box(1, 0.12, 0.16, 0.02), { pal: 'blue', tone: 'mid', name: `${o.name}, fundada en ${o.y}` }); m.userData.home = null; return { o, m, z: 0.45 + 0.3 * i }; });
    const eg = asm('events', root, { title: "Campañas", sub: '1955–1965' });
    const pins = strip(tl, eg, M.CR_EVENTS.map(e => ({ ...e, text: e.short, label: `${e.y} ${e.short}` })), { pal: () => 'ink' });
    let yr = M.ORGS.from;
    const cur = cursor(tl, eg, pins.top, () => yr);
    const Bd = graphBoard(root, { at: [X - 3.5, 3.0, -3.2], x: [0, 7], y: [0, 70], unit: [1.0, 0.05], grid: [1, 10], ticks: [7, 10] });
    const bb = bars(Bd, asm('before', root, { title: "Antes de la Ley de Derecho al Voto", sub: "Inscripción de votantes negros, marzo de 1965" }), 7, { pal: 'dark', name: "Inscritos, 1965" });
    const ba = bars(Bd, asm('after', root, { title: "Después de la Ley de Derecho al Voto", sub: "Inscripción de votantes negros, 1967" }), 7, { pal: 'red', name: "Inscritos, 1967" });
    labels.push(...tl.tickLabels(), ...pins.labels, cur.label, ...Bd.tickLabels({ xName: '', yName: "% inscritos", xTicks: false }),
      ...M.REG.map((r, i) => mark(r.st, () => Bd.P(i + 0.5, -6, 0.1), 'tick')),
      ...spans.map(sp => mark(sp.o.name, () => yr >= Math.max(sp.o.y, M.ORGS.from) ? tl.X(Math.max(sp.o.y, M.ORGS.from) + 1.2).add(V(0, 0.22, sp.z)) : null, 'axis')));
    ups.push(s => {
      yr = M.orgYear(s.c); pins.update(yr); cur.update(yr);
      for (const sp of spans) {
        const a = Math.max(sp.o.y, M.ORGS.from), b = Math.max(a, yr), w = (b - a) * tl.u;
        sp.m.visible = b - a > 0.05; sp.m.scale.x = Math.max(w, 1e-3);
        sp.m.position.copy(tl.X((a + b) / 2)).add(V(0, 0.06, sp.z));
      }
      const k = smooth(M.VRA, M.VRA + 2, yr);
      bb.set(M.REG.map((r, i) => [i + 0.1, i + 0.45, r.before * smooth(M.VRA - 1.5, M.VRA, yr)]));
      ba.set(M.REG.map((r, i) => [i + 0.55, i + 0.9, r.after * k]));
    });
  }

  // ---------- 4.7 two ways to lead: a star round one leader, and Ella Baker's group-centered web; the 1964 boycott ----------
  {
    const X = ST.women, R = 1.6, n = M.NET.n;
    const ring = c => Array.from({ length: n }, (_, k) => V(c + R * Math.cos(TAU * k / n), 0, R * 0.8 * Math.sin(TAU * k / n)));
    const board = (x, nm) => part(root, box(4.4, 0.1, 3.6, 0.03), { pal: 'board', tone: 'faint', name: nm, pos: [x, -0.05, 0] });
    board(X - 3, 'Leader-centered'); board(X + 3, 'Group-centered');
    const sg = asm('leader', root, { title: "Centrado en el líder", sub: "cada decisión pasa por una persona" }), gg = asm('group', root, { title: "Centrado en el grupo", sub: "El estilo de Ella Baker: muchos líderes locales" });
    const Ls = ring(X - 3), Lg = ring(X + 3), C = V(X - 3, 0, 0);
    pawn(sg, { pal: 'blue', name: "El líder", s: 2.0 }).position.copy(C);
    Ls.forEach(p => { pawn(sg, { pal: 'paper', name: "Seguidores", s: 1.4 }).position.copy(p); setRod(rod(sg, { r: 0.018, pal: 'blue', tone: 'mid', name: "Línea hacia el líder" }), C.clone().setY(0.15), p.clone().setY(0.15)); });
    Lg.forEach((p, k) => { pawn(gg, { pal: 'red', name: "Organizadores locales", s: 1.5 }).position.copy(p);
      for (const d of [1, 3]) setRod(rod(gg, { r: 0.018, pal: 'red', tone: 'mid', name: "Vínculos entre organizadores" }), p.clone().setY(0.15), Lg[(k + d) % n].clone().setY(0.15)); });
    const pulse = (g, pal) => { const m = part(g, new THREE.SphereGeometry(0.1, 14, 10), { pal, tone: 'hi', name: "Un mensaje" }); m.userData.home = null; return m; };
    const ps = pulse(sg, 'blue'), pg = [0, 1, 2].map(() => pulse(gg, 'red'));
    // the 1964 New York City school boycott: one figure per 1,000 students
    const bg = asm('boycott', root, { title: "Boicot escolar de la ciudad de Nueva York, 1964", sub: `${M.WOMEN.boycotters.toLocaleString('en-US')} estudiantes faltaron a clase` });
    const NB = Math.round(M.WOMEN.boycotters / M.BOYCOTT_PER), cols = 32, folk = crowd(bg, NB, { pal: 'red', tone: 'lo', name: "Estudiantes en boicot (1 figura = 1,000)", o: [X, 0, -3.6], r: 6 });
    let shown = 0;
    labels.push(mark('leader-centered', () => V(X - 3, 0.3, 2.3)), mark('group-centered', () => V(X + 3, 0.3, 2.3)),
      { ...mark('', () => V(X + 3.6, 1.1, -3.6), 'board'), text: () => `${(shown * M.BOYCOTT_PER).toLocaleString('en-US')} students` });
    ups.push(s => {
      const v = frac(s.c / M.NET.pulse), i = Math.floor(s.c / M.NET.pulse) % n, j = (i + 3) % n;
      // the star: out to the center, then to another follower
      const a = smooth(0.05, 0.45, v), b = smooth(0.55, 0.95, v);
      ps.position.copy(Ls[i]).lerp(C, a).lerp(Ls[j], b).setY(0.5); sc(ps, ends(v, 0.06));
      // the web: three messages at once, each along a different tie
      pg.forEach((m, q) => { const k0 = (i + 3 * q) % n, k1 = (k0 + (q % 2 ? 3 : 1)) % n; m.position.copy(Lg[k0]).lerp(Lg[k1], smooth(0.05, 0.95, v)).setY(0.5); sc(m, ends(v, 0.06)); });
      shown = M.boycottShown(s.c);
      folk.begin(); for (let k = 0; k < shown; k++) folk.put(X - 3.6 + (k % cols) * 0.23, 0, -3.6 - Math.floor(k / cols) * 0.23, 0.55); folk.end();
    });
  }

  // ---------- 4.8 call and response: a leader's line, the chorus answering; marchers singing on the road ----------
  {
    const X = ST.songs, LP = V(X - 3.2, 0, 0.6);
    const lg = asm('songleader', root, { title: "El líder del canto", sub: "entona el verso" }), cg = asm('chorus', root, { title: "El coro", sub: "responde, muchas voces como una" });
    part(lg, box(1.0, 0.25, 1.0, 0.03), { pal: 'base', tone: 'mid', name: "Plataforma", pos: [LP.x, 0.125, LP.z] });
    const ld = pawn(lg, { pal: 'red', name: "Líder del canto", s: 2.2 }); ld.position.set(LP.x, 0.25, LP.z);
    const rows = 4, per = 6, ch = [];
    for (let r = 0; r < rows; r++) for (let k = 0; k < per; k++) { const p = pawn(cg, { pal: 'blue', name: "Cantantes", s: 1.6 }); p.position.set(X - 0.6 + 0.62 * k, 0, 1.4 - 0.7 * r); ch.push({ p, d: k }); }
    const wave = (g, pal, nm) => { const m = part(g, new THREE.TorusGeometry(1, 0.025, 8, 64), { pal, tone: 'hi', name: nm, rot: [Math.PI / 2, 0, 0], mat: shadeMat(pal, { opacity: 0.999 }) }); m.userData.home = null; return m; };
    const call = wave(lg, 'red', "La llamada"), resp = wave(cg, 'blue', "La respuesta");
    const mg = asm('march', root, { title: "Marchando y cantando", sub: "canciones de libertad en el camino" });
    const walkers = crowd(mg, M.MARCHERS, { pal: 'paper', tone: 'mid', name: "Marchistas", o: [X, 0, -4.4], r: 6 });
    part(mg, box(9.6, 0.04, 2.8, 0.2), { pal: 'board', tone: 'faint', name: "Camino", pos: [X, 0, -4.4] });
    labels.push(mark('call', () => V(LP.x, 2.2, LP.z)), mark('response', () => V(X + 1, 1.9, 1.4)), mark("“We Shall Overcome”", () => V(X, 0.8, -6.2)));
    ups.push(s => {
      const v = M.callU(s.c), a = smooth(0, 0.45, v), b = smooth(0.5, 0.95, v);
      // the call spreads from the leader over the chorus; the response spreads back from the chorus's middle
      call.position.set(LP.x, 0.04, LP.z); call.scale.setScalar(0.5 + 4.2 * a); sc2(call, (1 - smooth(0.7, 1, a)) * (v < 0.5 ? 1 : 0));
      resp.position.set(X + 0.95, 0.04, 0.35); resp.scale.setScalar(0.5 + 4.2 * b); sc2(resp, (1 - smooth(0.7, 1, b)) * (v >= 0.5 ? 1 : 0));
      // each singer rises as the response passes them
      for (const { p, d } of ch) p.scale.y = 1 + 0.12 * Math.max(0, Math.sin(Math.PI * clamp((v - 0.5) * 2.2 - d * 0.06)));
      ld.scale.y = 1 + 0.1 * Math.max(0, Math.sin(Math.PI * clamp(v * 2.2)));
      walkers.begin();
      for (let k = 0; k < M.MARCHERS; k++) { const t = TAU * frac(s.c / M.LAP + k / M.MARCHERS); walkers.put(X + 4.0 * Math.cos(t), 0.025 * Math.abs(Math.sin(TAU * 8 * s.c / M.LAP)), -4.4 + 0.95 * Math.sin(t), 1.2); }
      walkers.end();
    });
  }

  // ---------- 4.9–4.12 two strategies, row by row: civil rights (left) and Black Power (right) ----------
  {
    const X = ST.power, LX = X - 3.3, RX = X + 3.3, ZR = [-3.3, -1.1, 1.1, 3.3];
    const cg = asm('civilrights', root, { title: "Derechos civiles", sub: "integración mediante la no violencia, la ley y el voto" }), bg = asm('blackpower', root, { title: "Poder Negro", sub: "autodeterminación, autodefensa, orgullo cultural" });
    part(cg, box(5.6, 0.2, 9.2, 0.04), { pal: 'board', tone: 'faint', name: "Derechos civiles", pos: [LX, -0.1, 0] });
    part(bg, box(5.6, 0.2, 9.2, 0.04), { pal: 'board', tone: 'faint', name: "Poder Negro", pos: [RX, -0.1, 0] });
    const rows = ZR.map(() => ({ l: new THREE.Group(), r: new THREE.Group() }));
    rows.forEach((r, i) => { cg.add(r.l); bg.add(r.r); r.l.position.set(LX, 0, ZR[i]); r.r.position.set(RX, 0, ZR[i]); });
    const P = (g, pal, nm, x, z, s = 1.3) => { const p = pawn(g, { pal, name: nm, s }); p.position.set(x, 0, z); return p; };
    // goal: a lunch counter, its stools shared | Black-owned institutions round a common
    { const g = rows[0].l; part(g, box(3.2, 0.36, 0.4, 0.03), { pal: 'paper', tone: 'mid', name: "Mostrador de comidas", pos: [0, 0.18, -0.35] });
      for (let k = 0; k < 6; k++) { part(g, cyl(0.1, 0.22, 16), { pal: 'base', tone: 'mid', name: "Taburetes", pos: [-1.25 + 0.5 * k, 0.11, 0.1] }); P(g, k % 2 ? 'blue' : 'paper', "Clientes en un mostrador integrado", -1.25 + 0.5 * k, 0.1, 1.2).position.y = 0.22; } }
    { const g = rows[0].r; [[-1.3, 0], [0, -0.3], [1.3, 0]].forEach(([x, z], k) => house(g, { pal: 'paper', roof: 'red', name: ["Librería de propietarios negros", "Escuela comunitaria", "Banco de propietarios negros"][k], w: 0.8, d: 0.6, h: 0.5 }).position.set(x, 0, z));
      for (let k = 0; k < 5; k++) P(g, 'red', "Miembros de la comunidad", -1.0 + 0.5 * k, 0.6, 1.2); }
    // method: a column marching, arms at their sides | two standing watch at a door
    const marchers = [];
    { const g = rows[1].l; for (let k = 0; k < 6; k++) marchers.push(P(g, 'blue', "Manifestantes no violentos", -1.6 + 0.45 * k, 0, 1.3)); }
    { const g = rows[1].r; house(g, { pal: 'paper', roof: 'base', name: "Un hogar", w: 1.0, d: 0.7, h: 0.6 }).position.set(0.6, 0, -0.1);
      P(g, 'red', "Vecinos montando guardia (autodefensa)", -0.3, 0.45, 1.4); P(g, 'red', "Vecinos montando guardia (autodefensa)", 0.05, 0.6, 1.4); }
    // programs: a ballot box and a line to it | the Free Breakfast for School Children table
    { const g = rows[2].l; part(g, box(0.5, 0.5, 0.4, 0.03), { pal: 'paper', tone: 'mid', name: "Urna", pos: [1.3, 0.25, 0] }); part(g, box(0.24, 0.02, 0.05, 0.005), { pal: 'ink', tone: 'mid', name: "Urna", pos: [1.3, 0.51, 0] });
      for (let k = 0; k < 5; k++) P(g, 'blue', "Inscribiéndose para votar", 0.7 - 0.45 * k, 0.05, 1.25); }
    { const g = rows[2].r; part(g, box(2.6, 0.06, 0.6, 0.02), { pal: 'paper', tone: 'mid', name: "Mesa de desayuno", pos: [0, 0.36, 0] });
      for (const x of [-1.1, 1.1]) for (const z of [-0.2, 0.2]) part(g, cyl(0.03, 0.36, 8), { pal: 'base', tone: 'mid', name: "Mesa de desayuno", pos: [x, 0.18, z] });
      for (let k = 0; k < 5; k++) { part(g, cyl(0.09, 0.06, 16), { pal: 'red', tone: 'mid', name: "Desayuno gratuito", pos: [-1.0 + 0.5 * k, 0.42, 0.12] }); P(g, 'paper', "Escolares", -1.0 + 0.5 * k, 0.6, 0.9); } }
    // culture: a church and its choir | a print and its circle of pride
    { const g = rows[3].l; house(g, { pal: 'paper', roof: 'base', name: "Iglesia", w: 0.9, d: 0.6, h: 0.5 }).position.set(-0.6, 0, 0);
      part(g, box(0.3, 1.1, 0.3, 0.01), { pal: 'paper', tone: 'mid', name: "Iglesia", pos: [-1.2, 0.55, 0] });
      for (let k = 0; k < 4; k++) P(g, 'blue', "Coro", 0.4 + 0.4 * k, 0.2, 1.2); }
    { const g = rows[3].r; part(g, box(1.4, 1.2, 0.06, 0.02), { pal: 'paper', tone: 'mid', name: "Un grabado de Lo negro es hermoso", pos: [-0.5, 0.75, -0.2] });
      part(g, new THREE.TorusGeometry(0.42, 0.05, 10, 40), { pal: 'red', tone: 'hi', name: "Un grabado de Lo negro es hermoso", pos: [-0.5, 0.75, -0.14] });
      for (const dx of [-0.17, 0.17]) { const m = part(g, new THREE.SphereGeometry(0.15, 16, 12), { pal: 'red', tone: 'mid', name: "Un grabado de Lo negro es hermoso", pos: [-0.5 + dx, 0.75, -0.13] }); m.scale.set(0.7, 1.3, 0.3); }
      for (let k = 0; k < 3; k++) P(g, 'red', "Cabello natural, dashikis", 0.6 + 0.45 * k, 0.2, 1.3); }
    labels.push(mark("derechos civiles", () => V(LX, 0.4, -5.3)), mark("Poder Negro", () => V(RX, 0.4, -5.3)),
      ...M.ROWS.map((r, i) => mark(r.name, () => V(LX - 3.1, 0.2, ZR[i]), 'axis')));
    ups.push(s => {
      rows.forEach((r, i) => { const k = M.rowU(s.c, i); sc(r.l, k); sc(r.r, k); r.l.position.y = r.r.position.y = -0.3 * (1 - k); });
      marchers.forEach((p, k) => { p.position.x = -1.6 + 0.45 * k + M.sweep(s.c, 0, 0.9, M.RUN / 3); p.position.y = 0.02 * Math.abs(Math.sin(TAU * 6 * s.c / M.RUN + k)); });
    });
  }

  // ---------- 4.13–4.14 three systems sliding together; where they meet, one person; the terms on a strip ----------
  {
    const X = ST.inter, Rd = 1.7, CY = 3.9;
    const disc = (key, title, pal, a, z) => { const g = asm(key, root, { title, sub: "un sistema de desigualdad y privilegio" });
      const m = part(g, cyl(Rd, 0.08, 64), { pal, tone: 'mid', name: title, rot: [Math.PI / 2, 0, 0], mat: shadeMat(pal, { opacity: 0.35 }) }); m.userData.home = null; return { m, a, z }; };
    const ds = [disc('race', "Raza", 'red', TAU / 4, -0.15), disc('gender', "Género", 'blue', TAU / 4 + TAU / 3, 0), disc('class', "Clase", 'dark', TAU / 4 + 2 * TAU / 3, 0.15)];
    const ig = asm('intersection', root, { title: "Dónde se cruzan", sub: "una vida, moldeada por las tres a la vez" });
    const me = pawn(ig, { pal: 'paper', name: "Una trabajadora negra", s: 2.4 }); me.traverse(m => { if (m.userData) m.userData.home = null; });
    const tl = timeline(root, { at: [X, 0, 1.6], from: 1965, to: 1995, width: 11, step: 1, label: 5 });
    const tg = asm('terms', root, { title: "Ponerle nombre", sub: '1977–1990' });
    const pins = strip(tl, tg, M.TERMS.map(t => ({ ...t, text: t.what, label: `${t.y} ${t.what}` })), { pal: () => 'ink', CH: 0.12 });
    let u = 0;
    labels.push(...tl.tickLabels(), ...pins.labels, ...ds.map((d, k) => mark(M.AXES[k].name, () => V(X + (0.9 + 2.0 * (1 - u)) * 1.25 * Math.cos(d.a), CY + (0.9 + 2.0 * (1 - u)) * 1.25 * Math.sin(d.a), 0.3))));
    ups.push(s => {
      u = M.meet(s.c); const r = 0.9 + 2.0 * (1 - u);
      for (const d of ds) d.m.position.set(X + r * Math.cos(d.a), CY + r * Math.sin(d.a), d.z);
      me.position.set(X, CY - 0.45, 0.4); sc(me, smooth(0.6, 1, u));
      pins.update(1965 + 30 * smooth(0.05, 0.6, frac(s.c / M.RUN)) * (1 - smooth(0.92, 0.99, frac(s.c / M.RUN))));
    });
  }

  // ---------- 4.15–4.16 three graphs: wealth (2016), Black elected officials (1970, 2006), faith (2021) ----------
  {
    const X = ST.data;
    const W = graphBoard(root, { at: [X - 5.6, 0.6, 0], x: [0, 2], y: [0, 180], unit: [1.1, 0.022], grid: [1, 20], ticks: [2, 40] });
    const O = graphBoard(root, { at: [X - 1.2, 0.6, 0], x: [0, 2], y: [0, 10], unit: [1.1, 0.4], grid: [1, 1], ticks: [2, 2] });
    const F = graphBoard(root, { at: [X + 3.4, 0.6, 0], x: [0, 2], y: [0, 100], unit: [1.1, 0.04], grid: [1, 10], ticks: [2, 20] });
    const wg = asm('wealth', root, { title: "Riqueza familiar mediana, 2016", sub: "Reserva Federal, Encuesta de Finanzas del Consumidor" });
    const wb = bars(W, wg, 1, { pal: 'red', name: "Familias negras" }), ww = bars(W, wg, 1, { pal: 'blue', name: "Familias blancas" });
    const og = asm('officials', root, { title: "Funcionarios negros electos", sub: "unos 1,500 en 1970, unos 9,000 en 2006" });
    const ob = bars(O, og, 2, { pal: 'red', name: "Funcionarios negros electos" });
    const fg = asm('faith', root, { title: "Fe entre los adultos negros", sub: "Pew Research Center, 2021" });
    const fp = bars(F, fg, 1, { pal: 'red', name: "Protestante" }), fn = bars(F, fg, 1, { pal: 'blue', name: "Sin afiliación religiosa" });
    let k = 0;
    const money = x => `$${Math.round(x).toLocaleString('en-US')}`;
    labels.push(...W.tickLabels({ xName: '', yName: "miles de $", xTicks: false }), ...O.tickLabels({ xName: '', yName: 'thousands', xTicks: false }), ...F.tickLabels({ xName: '', yName: '%', xTicks: false }),
      mark("Black", () => W.P(0.5, -14, 0.1), 'tick'), mark('white', () => W.P(1.5, -14, 0.1), 'tick'),
      mark(`${M.OFFICIALS[0][0]}`, () => O.P(0.5, -0.8, 0.1), 'tick'), mark(`${M.OFFICIALS[1][0]}`, () => O.P(1.5, -0.8, 0.1), 'tick'),
      mark("Protestante", () => F.P(0.5, -8, 0.1), 'tick'), mark('none', () => F.P(1.5, -8, 0.1), 'tick'),
      { ...mark('', () => W.P(0.5, M.WEALTH.black / 1000 * k + 14, 0.1), 'board'), text: () => money(M.WEALTH.black * k) },
      { ...mark('', () => W.P(1.5, M.WEALTH.white / 1000 * k + 10, 0.1), 'board'), text: () => money(M.WEALTH.white * k) },
      mark("riqueza, 2016", () => W.P(1, 196, 0.1)), mark("funcionarios electos", () => O.P(1, 10.9, 0.1)), mark("fe, 2021", () => F.P(1, 109, 0.1)));
    ups.push(s => {
      k = M.barsU(s.c);
      wb.set([[0.2, 0.8, M.WEALTH.black / 1000 * k]]); ww.set([[1.2, 1.8, M.WEALTH.white / 1000 * k]]);
      ob.set(M.OFFICIALS.map(([, n], i) => [i + 0.2, i + 0.8, n / 1000 * k]));
      fp.set([[0.2, 0.8, M.FAITH.protestant * k]]); fn.set([[1.2, 1.8, M.FAITH.none * k]]);
    });
  }

  // ---------- 4.17–4.19 the African American line of music, genre to genre, a pulse running down it ----------
  {
    const X = ST.culture, tl = timeline(root, { at: [X, 0, 0], from: M.MUSIC.from, to: M.MUSIC.to, width: 18, step: 10, label: 50 });
    const rg = asm('tradition', root, { title: "La tradición musical afroamericana", sub: "de los espirituales al hip-hop" }), og = asm('influence', root, { title: "Lo que moldeó más allá de sí misma", sub: "rock and roll, jazz latino" });
    const at = g => tl.X(g.y).add(V(0, 1.6 + 0.85 * (g.lane + 2), 0));
    const G = Object.fromEntries(M.GENRES.map(g => { const m = part(g.out ? og : rg, new THREE.SphereGeometry(0.2, 20, 14), { pal: g.out ? 'blue' : 'red', tone: 'hi', name: g.name }); m.position.copy(at(g)); m.userData.home = null; return [g.key, { g, m, p: at(g) }]; }));
    const edges = M.GENRES.flatMap(g => g.from.map(f => { const a = G[f].p, b = G[g.key].p, mid = a.clone().lerp(b, 0.5).add(V(0, 0.25, 0));
      const c = new THREE.QuadraticBezierCurve3(a, mid, b), m = part(g.out ? og : rg, new THREE.TubeGeometry(c, 32, 0.03, 8), { pal: 'ink', tone: 'mid', name: `${G[f].g.name} → ${g.name}` }); m.userData.home = null; return { m, y: g.y }; }));
    const stems = M.GENRES.map(g => { const m = part(rg, cyl(0.015, 1, 6).translate(0, 0.5, 0), { pal: 'dark', tone: 'lo', name: g.name }); m.userData.home = null; m.position.copy(tl.X(g.y)); m.scale.y = G[g.key].p.y - 0.06; return { m, y: g.y }; });
    const line = ['spirituals', 'blues', 'rnb', 'soul', 'funk', 'hiphop'].map(k => G[k].p), path = new THREE.CatmullRomCurve3(line, false, 'centripetal');
    const pulse = part(rg, new THREE.SphereGeometry(0.13, 16, 12), { pal: 'red', tone: 'hi', name: "La tradición continúa" }); pulse.userData.home = null;
    let yr = M.MUSIC.from;
    labels.push(...tl.tickLabels(), ...M.GENRES.map(g => mark(g.name, () => yr >= g.y ? G[g.key].p.clone().add(V(0, 0.45, 0)) : null)));
    ups.push(s => {
      yr = M.musicYear(s.c);
      for (const { g, m } of Object.values(G)) sc(m, smooth(g.y - 2, g.y + 6, yr));
      for (const e of edges) e.m.visible = yr >= e.y;
      for (const e of stems) e.m.visible = yr >= e.y;
      const v = frac(s.c / (M.RUN / 3));
      pulse.position.copy(path.getPointAt(smooth(0.05, 0.9, v))).add(V(0, 0.02, 0)); sc(pulse, yr >= M.HIPHOP ? ends(v, 0.06) : 0);
    });
  }

  // ---------- 4.20–4.21 a craft in orbit round the paper earth; science and imagined futures on one strip ----------
  {
    const X = ST.future, GC = V(X, 3.6, -1.8);
    const gg = asm('globe', root, { title: "Tierra", sub: "y las órbitas que calculó Katherine Johnson" });
    part(gg, new THREE.SphereGeometry(1.2, 40, 28), { pal: 'paper', tone: 'mid', name: "Tierra", pos: GC.toArray() });
    const orb = part(gg, new THREE.TorusGeometry(2.1, 0.02, 8, 96), { pal: 'dark', tone: 'lo', name: "Órbita", pos: GC.toArray(), rot: [Math.PI / 2 - 0.35, 0, 0.2] });
    const cg = asm('orbit', root, { title: "En órbita", sub: `Mae Jemison voló en ${M.JEMISON.mission}, ${M.JEMISON.y}` });
    const craft = new THREE.Group(); cg.add(craft);
    part(craft, new THREE.ConeGeometry(0.16, 0.42, 20), { pal: 'blue', tone: 'hi', name: "Nave espacial", rot: [0, 0, -Math.PI / 2] });
    part(craft, box(0.06, 0.02, 0.6, 0.01), { pal: 'blue', tone: 'mid', name: "Nave espacial" });
    craft.traverse(m => { if (m.userData) m.userData.home = null; });
    const tl = timeline(root, { at: [X, 0, 1.4], from: M.FUTURE.from, to: M.FUTURE.to, width: 20, step: 10, label: 50 });
    const tg = asm('sciline', root, { title: "Ciencia y futuros", sub: '1721–2020' });
    const pins = strip(tl, tg, M.SCI.map(e => ({ ...e, label: `${e.y} ${e.short}` })), { up: e => e.fut ? 1 : -1, pal: e => e.fut ? 'red' : 'blue', CH: 0.2, STEP: 0.4 });
    let yr = M.FUTURE.from;
    const cur = cursor(tl, tg, pins.top, () => yr);
    labels.push(...tl.tickLabels(), ...pins.labels, cur.label);
    ups.push(s => {
      yr = M.futureYear(s.c); pins.update(yr); cur.update(yr);
      const a = TAU * frac(s.c / M.ORBIT);
      T1.set(2.1 * Math.cos(a), 2.1 * Math.sin(a), 0).applyEuler(orb.rotation).add(GC);
      craft.position.copy(T1); craft.rotation.set(0, -a, 0.3);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
const clamp = x => Math.min(Math.max(x, 0), 1);
const sc2 = (o, a) => { o.visible = a > 0.01; if (o.material.uniforms?.uOpacity) o.material.uniforms.uOpacity.value = a; };
