// The figure for The Practice of Freedom, 1865–1940s: one scene per idea along +x, the camera flying between them.
// Colour code: red is African Americans' own freedom in practice, whatever the page follows (rights won, officeholders,
// a family's crop, voters, institutions, art, migrants, the UNIA); blue is what was set against it (Black Codes and the
// merchant's lien, Jim Crow law, the color line, the mob; on the map, migrants from the Caribbean, a second stream);
// dark a third party or a loss (the former Confederacy, burned Greenwood, the long gap in Congress, a plan never
// carried out). Maps are hex relief (../maps.js over ../geo.js, world history's); charts graph paper (../kit.js).
// Every loop closes on its scene's run (model.js, 30 s).
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { graphBoard, bars } from '../kit.js';
import { hexMap, ship, pawn, crowd, house, timeline } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { amend: 0, labor: 40, nadir: 80, color: 120, inst: 160, harlem: 200, school: 240, map: 300 };
// the map's placement (hexMap options), so pages.js can aim the camera at a place without building the map
export const MAPAT = { key: 'atlantic', at: [ST.map, 0, 0], width: 34 };
export function geo(lon, lat, y = 0) {
  const m = MAPS[MAPAT.key], cosR = Math.cos(m.ref * Math.PI / 180), k = MAPAT.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [MAPAT.at[0] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, 0.3 + y, MAPAT.at[2] - (lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const TAU = 2 * Math.PI;
const { frac, smooth, clamp01 } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const T1 = V();
let seed = 18651940;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const face = (o, a, b) => { const dx = b.x - a.x, dz = b.z - a.z; if (dx * dx + dz * dz > 1e-8) o.rotation.y = Math.atan2(-dz, dx); };
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = a > 0.01; }; return m; };
const see = (pal, op) => { const m = shadeMat(pal, { opacity: 0.999 }); m.uniforms.uOpacity.value = op; return m; };
// a standing sheet of paper (a document, a banner, a page)
const sheet = (g, w, h, { pal = 'board', name, pos = [0, 0, 0], rot, ex = [0, 0.3, 0.3], tone = 'mid', d = 0.05 } = {}) => part(g, box(w, h, d, 0.01), { pal, tone, name, pos, rot, ex });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 3.1 the amendments, and the Black lawmakers they made possible: terms on a strip, 1863–1931 ----------
  {
    const X = ST.amend, tl = timeline(asm('strip31', root, { title: "La Reconstrucción y después, 1863–1931", sub: "las enmiendas, los legisladores y el vacío" }), { at: [X, 0, 0], from: M.AM.from, to: M.AM.to, width: 16, step: 1, label: 10 });
    const ag = asm('amendments', root, { title: "Las Enmiendas de la Reconstrucción", sub: "XIII 1865, XIV 1868, XV 1870" });
    const tabs = M.AMEND.map((a, i) => {
      const g = new THREE.Group(); ag.add(g); g.position.copy(tl.X(a.y)).add(V(1.8 * (i - 1) + 0.6, 0, -1.9)); g.scale.setScalar(1.5); g.userData.home = null;
      sheet(g, 1.0, 1.5, { pal: 'board', name: `Enmienda ${a.n} (${a.y}): ${a.short}`, pos: [0, 0.78, 0] });
      for (let k = 0; k < 5; k++) part(g, box(0.7 - (k === 4 ? 0.3 : 0), 0.035, 0.02, 0.005), { pal: 'dark', tone: 'lo', name: `Enmienda ${a.n} (${a.y}): ${a.short}`, pos: [-(k === 4 ? 0.15 : 0), 1.15 - 0.16 * k, 0.04] });
      part(g, box(0.36, 0.2, 0.03, 0.01), { pal: 'red', tone: 'mid', name: `Enmienda ${a.n} (${a.y}): ${a.short}`, pos: [0, 1.38, 0.04] });
      return { a, g };
    });
    // the lawmakers: a red bar per term, growing with the year; a figure standing at the start of each
    const lg = asm('lawmakers', root, { title: "Miembros negros del Congreso", sub: `${M.CONGRESS.n1870_1901} sirvieron de 1870 a 1901; ninguno de 1901 a 1929` });
    const rows = M.LAWMAKERS.map((l, i) => {
      const z = 0.7 + 0.5 * i, bar = part(lg, box(1, 0.12, 0.2, 0.02), { pal: 'red', tone: 'mid', name: `${l.name} (${l.st}), ${l.house}` }); bar.userData.home = null;
      const bar2 = l.a2 ? part(lg, box(1, 0.12, 0.2, 0.02), { pal: 'red', tone: 'mid', name: `${l.name}, segundo mandato` }) : null; if (bar2) bar2.userData.home = null;
      const p = pawn(lg, { pal: 'red', name: `${l.name} (${l.st})`, s: 1.3 }); p.position.copy(tl.X(l.a)).setZ(z); p.userData.home = null;
      return { l, z, bar, bar2, p };
    });
    const gg = asm('gap', root, { title: "El largo vacío, 1901–1929", sub: "ningún afroamericano en el Congreso durante 28 años" });
    const gap = part(gg, box((M.CONGRESS.gap[1] - M.CONGRESS.gap[0]) * tl.u, 0.03, 3.4, 0.01), { pal: 'dark', tone: 'lo', name: "Ningún miembro negro del Congreso, 1901–1929", mat: see('dark', 0.35), pos: [(tl.X(1901).x + tl.X(1929).x) / 2, 0.09, 2.2] }); gap.userData.home = null;
    const cur = part(tl.group, box(0.05, 2.4, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null;
    let yr = M.AM.from;
    const bar = (m, a, b) => { const w = clamp01((Math.min(yr, b) - a) / (b - a)) * (b - a) * tl.u; m.visible = w > 0.01; if (!m.visible) return; m.scale.x = w; m.position.copy(tl.X(a)).add(V(w / 2, 0.12, 0)); };
    labels.push(...tl.tickLabels(), { ...mark('', () => tl.X(yr).add(V(0.15, 2.6, 0)), 'board'), text: () => `${Math.floor(yr)}` },
      ...tabs.map(({ a, g }) => mark(`${a.n}, ${a.y}`, () => yr >= a.y ? g.position.clone().add(V(0, 2.55, 0)) : null)),
      ...rows.map(r => mark(r.l.name.split(' ').pop(), () => yr >= r.l.a + 0.3 ? tl.X(r.l.a).setZ(r.z).add(V(-1.1, 0.2, 0)) : null, 'axis')),
      mark("ningún miembro negro del Congreso", () => yr >= 1905 ? V((tl.X(1901).x + tl.X(1929).x) / 2, 0.3, 4.2) : null, 'axis'));
    ups.push(s => {
      yr = M.amYear(s.c);
      cur.position.copy(tl.X(yr)).add(V(0, 1.2, 0.2));
      for (const { a, g } of tabs) { const k = smooth(a.y - 0.6, a.y + 0.6, yr); sc(g, 1.5 * k); }
      for (const r of rows) { r.bar.position.z = r.z; bar(r.bar, r.l.a, r.l.b); r.bar.position.z = r.z; if (r.bar2) { bar(r.bar2, r.l.a2, r.l.b2); r.bar2.position.z = r.z; } sc(r.p, 1.3 * smooth(r.l.a - 0.4, r.l.a + 0.4, yr)); r.p.position.y = 0.06; }
      const w = clamp01((yr - 1901) / 28); gap.visible = w > 0.01; gap.scale.x = Math.max(w, 1e-3); gap.position.x = tl.X(1901).x + w * 28 * tl.u / 2;
    });
  }

  // ---------- 3.2–3.3 land and labor: forty acres granted and taken back; the sharecropping ring; a family reunited ----------
  {
    const X = ST.labor;
    // Sherman's land: a coastal tract cut into plots that rise red (granted) and sink back (restored to the owners)
    const sg = asm('sherman', root, { title: "Orden Especial de Campo n.º 15", sub: `${M.SHERMAN.y}: ${M.SHERMAN.acres.toLocaleString('en-US')} acres en parcelas de ${M.SHERMAN.plot} acres, luego revocada` });
    part(sg, box(3.4, 0.16, 2.2, 0.03), { pal: 'paper', tone: 'mid', name: "La costa de Carolina del Sur, Georgia y Florida", pos: [X - 4.6, 0.08, 0] });
    const plots = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const m = part(sg, box(0.48, 0.1, 0.44, 0.02), { pal: 'red', tone: 'mid', name: "Una parcela de 40 acres" }); m.userData.home = null; m.position.set(X - 5.85 + 0.5 * i, 0.16, -0.75 + 0.5 * j); plots.push({ m, d: (i + j) / 8 }); }
    // the ring: land → store → field → settling day, a bale of cotton going round, the debt stacking up at the store
    const cg = asm('cycle', root, { title: "La aparcería y el gravamen sobre la cosecha", sub: "el año de una familia hipotética, tres años seguidos" });
    const R = 2.0, C = V(X + 0.6, 0, 0), at = i => V(C.x + R * Math.cos(TAU * i / 4 + Math.PI), 0, C.z + R * Math.sin(TAU * i / 4 + Math.PI));
    part(cg, new THREE.TorusGeometry(R, 0.04, 8, 64).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "El ciclo de la deuda", pos: [C.x, 0.04, C.z] });
    { const h = house(cg, { pal: 'paper', roof: 'base', name: "La tierra del terrateniente: una cabaña y una mula", w: 0.6, d: 0.5, h: 0.36 }); h.position.copy(at(0)); }
    { const h = house(cg, { pal: 'blue', roof: 'blue', name: "La tienda del comerciante (crédito con intereses)", w: 0.7, d: 0.5, h: 0.42 }); h.position.copy(at(1)); }
    for (let k = 0; k < 9; k++) part(cg, cyl(0.07, 0.3, 8), { pal: 'paper', tone: 'mid', name: "Algodón", pos: [at(2).x - 0.35 + 0.35 * (k % 3), 0.15, at(2).z - 0.35 + 0.35 * Math.floor(k / 3)] });
    part(cg, box(0.7, 0.06, 0.5, 0.01), { pal: 'board', tone: 'mid', name: "Día de ajuste de cuentas: el libro de cuentas", pos: [at(3).x, 0.32, at(3).z] });
    part(cg, box(0.5, 0.3, 0.4, 0.02), { pal: 'base', tone: 'mid', name: "Día de ajuste de cuentas: el libro de cuentas", pos: [at(3).x, 0.15, at(3).z] });
    const bale = part(cg, box(0.36, 0.26, 0.26, 0.04), { pal: 'red', tone: 'hi', name: "La cosecha de la familia" }); bale.userData.home = null;
    const coins = [0, 1, 2].map(k => { const m = part(cg, cyl(0.16, 0.07, 20), { pal: 'blue', tone: 'mid', name: `Deuda que pasa al año siguiente ($${M.carried} al año)` }); m.userData.home = null; m.position.copy(at(1)).add(V(0.7, 0.04 + 0.08 * k, 0.3)); return m; });
    // the Bureau: a schoolhouse, and two of a family walking a road to meet again
    const bg = asm('bureau', root, { title: "La Oficina de Libertos", sub: `${M.BUREAU.act}–${M.BUREAU.closed}: alimentos, escuelas, matrimonios, la búsqueda de parientes` });
    const sch = house(bg, { pal: 'paper', roof: 'red', name: "Una escuela de la Oficina de Libertos", w: 0.9, d: 0.6, h: 0.45 }); sch.position.set(X + 4.6, 0, -1.0);
    part(bg, box(4.0, 0.03, 0.3, 0.01), { pal: 'base', tone: 'lo', name: "La carretera", pos: [X + 4.6, 0.015, 0.8] });
    sheet(bg, 0.9, 0.6, { pal: 'board', name: "“Information wanted”: un aviso de búsqueda en la prensa negra", pos: [X + 6.0, 0.32, -0.9], rot: [-0.3, -0.3, 0] });
    const kin = [0, 1].map(k => { const p = pawn(bg, { pal: 'red', name: k ? "Una madre, buscando" : "Un hijo, buscando", s: k ? 1.5 : 1.2 }); p.userData.home = null; return p; });
    let c0 = 0;
    labels.push(mark("cuarenta acres", () => V(X - 4.6, 0.6, 1.4)), ...M.CYCLE.map((s, i) => mark(s.name, () => at(i).add(V(0, 0.9, i === 1 ? -0.5 : i === 3 ? 0.4 : 0)))),
      { ...mark('', () => V(C.x, 0.3, C.z), 'board'), text: () => `deuda: $${M.debtNow(c0)}` }, mark("Escuela de la Oficina de Libertos", () => V(X + 4.6, 1.35, -1.0)));
    ups.push(s => {
      c0 = s.c; const u = M.U(s.c);
      // the plots: granted (rise in a wave), held, taken back (sink in a wave)
      for (const p of plots) { const k = smooth(0.04 + 0.1 * p.d, 0.12 + 0.1 * p.d, u) * (1 - smooth(0.78 + 0.06 * p.d, 0.84 + 0.06 * p.d, u)); p.m.visible = k > 0.01; p.m.scale.y = Math.max(k, 0.01); p.m.position.y = 0.16 + 0.05 * k; }
      // the bale goes round once a year, pausing at each station
      const v = M.cycleU(s.c), q = Math.floor(v * 4), f = smooth(0.55, 1, v * 4 - q), i0 = q % 4, ang = TAU * (i0 + f) / 4 + Math.PI;
      bale.position.set(C.x + R * Math.cos(ang), 0.2 + 0.25 * Math.sin(Math.PI * f), C.z + R * Math.sin(ang));
      bale.scale.setScalar(i0 === 3 ? 0.6 + 0.4 * f : i0 === 2 ? 1 - 0.4 * smooth(0.9, 1, f) : 1);   // half the crop goes at settling day; a new crop after
      coins.forEach((m, k) => sc(m, M.settled(s.c) > k ? 1 : 0));   // a coin of debt added each settling day
      // the reunion: they walk the road toward each other, meet, stand together, and the loop begins again
      const w = smooth(0.05, 0.6, u) * (1 - smooth(0.93, 0.99, u));
      kin[0].position.set(X + 2.8 + 1.6 * w, 0.03 * Math.abs(Math.sin(TAU * 8 * u)) * (w < 0.99 ? 1 : 0), 0.8); kin[0].rotation.y = 0;
      kin[1].position.set(X + 6.4 - 1.6 * w, 0.03 * Math.abs(Math.sin(TAU * 8 * u + 1)) * (w < 0.99 ? 1 : 0), 0.8); kin[1].rotation.y = Math.PI;
      kin.forEach(p => sc(p, (p === kin[1] ? 1.5 : 1.2) * ends(u, 0.03)));
    });
  }

  // ---------- 3.4–3.6 the nadir: Louisiana's Black voters; a separate coach; Greenwood burned and rebuilt ----------
  {
    const X = ST.nadir;
    const B = graphBoard(root, { at: [X - 6 - 1894 * 0.34, 0.2, -1.2], x: [1894, 1906], y: [0, 140], unit: [0.34, 0.03], grid: [2, 20], ticks: [2, 20] });
    const lg = asm('louisiana', root, { title: "Votantes negros inscritos en Luisiana", sub: `antes y después de su constitución de ${M.LA_CONST} (miles)` });
    const br = bars(B, lg, 3, { pal: 'red', name: "Votantes negros inscritos (miles)", depth: 0.24 });
    part(lg, box(0.04, 140 * B.uy, 0.04, 0.005), { pal: 'blue', tone: 'hi', name: `La constitución de Luisiana de ${M.LA_CONST}`, pos: [B.P(1898, 0).x, B.P(0, 70).y, B.P(0, 0, 0.05).z] });
    // the coach: one car, a blue partition down the middle, Black riders on one side, white on the other
    const tg = asm('coach', root, { title: "Vagones separados", sub: `la ley de Luisiana respaldada en Plessy v. Ferguson, ${M.PLESSY.y}` });
    part(tg, box(7, 0.06, 0.5, 0.01), { pal: 'base', tone: 'lo', name: "Vía del ferrocarril", pos: [X + 2.4, 0.03, 1.4] });
    const car = new THREE.Group(); tg.add(car); car.userData.home = null;
    part(car, box(2.6, 0.7, 0.9, 0.06), { pal: 'paper', tone: 'mid', name: "Vagón de pasajeros", pos: [0, 0.5, 0], mat: see('paper', 0.45) });
    part(car, box(0.06, 0.66, 0.86, 0.01), { pal: 'blue', tone: 'hi', name: "La división: “equal but separate accommodations”", pos: [0, 0.5, 0], ex: [0, 0.6, 0] });
    for (const x of [-0.95, 0.95]) part(car, cyl(0.16, 0.08, 16).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Ruedas", pos: [x, 0.16, 0.47] });
    for (let k = 0; k < 4; k++) { pawn(car, { pal: 'red', name: "Pasajeros negros", s: 1.1 }).position.set(-1.0 + 0.27 * k, 0.2, 0.15 * (k % 2 ? 1 : -1)); pawn(car, { pal: 'paper', name: "Pasajeros blancos", s: 1.1 }).position.set(0.25 + 0.27 * k, 0.2, 0.15 * (k % 2 ? -1 : 1)); }
    // Greenwood, Tulsa: 25 buildings, each for 50, burned in 1921 and rebuilt by its own people
    const gg = asm('greenwood', root, { title: "Greenwood, Tulsa, 1921", sub: `más de ${M.TULSA.homes.toLocaleString('en-US')} casas y negocios destruidos; reconstruidos por sus residentes` });
    const blocks = [];
    for (let k = 0; k < 25; k++) {
      const g = new THREE.Group(); gg.add(g); g.position.set(X + 4.4 + 0.5 * (k % 5), 0, -2.0 + 0.5 * Math.floor(k / 5)); g.userData.home = null;
      const live = house(g, { pal: 'red', roof: 'red', name: "Casas y negocios de Greenwood (cada uno vale por 50)", w: 0.34, d: 0.3, h: 0.24 });
      const ruin = part(g, box(0.34, 0.06, 0.3, 0.01), { pal: 'dark', tone: 'mid', name: "Quemado, 1 de junio de 1921", pos: [0, 0.03, 0] });
      blocks.push({ live, ruin, d: rand() });
    }
    let c0 = 0;
    labels.push(...B.tickLabels({ xName: 'year', yName: 'thousands', skipY: [140] }),
      ...M.LA_VOTERS.map(([y, n], i) => ({ ...mark('', () => M.barU(c0, i) > 0.95 ? B.P(y, n / 1000 * M.barU(c0, i) + 7, 0.2) : null, 'tick'), text: () => (n * M.barU(c0, i)).toLocaleString('en-US', { maximumFractionDigits: 0 }) })),
      mark(`${M.LA_CONST} constitution`, () => B.P(1898.2, 75, 0.1), 'axis'), mark("Plessy v. Ferguson, 1896", () => V(X + 2.4, 1.6, 1.4)), mark("Greenwood, 1921", () => V(X + 5.4, 1.0, -2.6)));
    ups.push(s => {
      c0 = s.c; const u = M.U(s.c);
      br.set(M.LA_VOTERS.map(([y, n], i) => [y - 0.7, y + 0.7, n / 1000 * M.barU(s.c, i)]));
      const t = M.trainU(s.c); car.position.set(X - 0.4 + 5.6 * smooth(0.05, 0.95, t), 0, 1.4); sc(car, ends(t, 0.06));
      // the fire spreads at 0.3–0.4 of the run; rebuilding runs 0.55–0.9
      for (const b of blocks) { const burn = smooth(0.3 + 0.1 * b.d, 0.34 + 0.1 * b.d, u), re = smooth(0.55 + 0.3 * b.d, 0.62 + 0.3 * b.d, u), k = 1 - burn + burn * re; sc(b.live, Math.max(k, 0.001)); b.ruin.visible = k < 0.98; }
    });
  }

  // ---------- 3.7–3.8 the Veil and double consciousness; Washington and Du Bois; lifting as we climb ----------
  {
    const X = ST.color;
    const vg = asm('veil', root, { title: "El Velo", sub: `Du Bois, The Souls of Black Folk (${M.SOULS}): la doble conciencia` });
    const veil = part(vg, box(2.4, 2.2, 0.03, 0.01), { pal: 'blue', tone: 'mid', name: "El Velo (la línea de color)", pos: [X, 1.1, 0], mat: see('blue', 0.32) }); veil.userData.home = null;
    pawn(vg, { pal: 'red', name: "Un afroamericano, mirándose a sí mismo", s: 3 }).position.set(X, 0, -0.9);
    const ghost = pawn(vg, { pal: 'red', name: "“through the eyes of others”: el yo tal como lo ven los demás", s: 3 }); ghost.position.set(X, 0, 0.9); ghost.traverse(o => { if (o.isMesh) o.material = see('red', 0.3); });
    for (let k = 0; k < 5; k++) pawn(vg, { pal: 'paper', name: "Un mundo que observa", s: 1.6 }).position.set(X - 1.2 + 0.6 * k, 0, 2.1 + 0.15 * Math.sin(k));
    // the two lecterns: Washington's tools, Du Bois's books and ballot box
    const wg = asm('washington', root, { title: "Booker T. Washington", sub: `Atlanta, ${M.ATLANTA}: primero la educación industrial` });
    const L = X - 4.6, R2 = X + 5.0;
    part(wg, box(0.5, 0.8, 0.4, 0.02), { pal: 'paper', tone: 'mid', name: "El atril de Washington", pos: [L, 0.4, -0.6] });
    part(wg, box(0.6, 0.3, 0.3, 0.04), { pal: 'red', tone: 'mid', name: "Yunque (formación industrial)", pos: [L + 0.9, 0.15, 0.3] });
    const ham = part(wg, box(0.08, 0.5, 0.08, 0.01), { pal: 'dark', tone: 'mid', name: "Martillo" }); ham.userData.home = null;
    const dg = asm('dubois', root, { title: "W.E.B. Du Bois", sub: `The Souls of Black Folk, ${M.SOULS}: artes liberales y derechos civiles` });
    part(dg, box(0.5, 0.8, 0.4, 0.02), { pal: 'paper', tone: 'mid', name: "El atril de Du Bois", pos: [R2, 0.4, -0.6] });
    const books = [0, 1, 2, 3].map(k => { const m = part(dg, box(0.5, 0.09, 0.36, 0.01), { pal: k % 2 ? 'paper' : 'blue', tone: 'mid', name: "Libros (las artes liberales)" }); m.userData.home = null; return m; });
    part(dg, box(0.4, 0.4, 0.4, 0.02), { pal: 'blue', tone: 'mid', name: "Urna electoral (derechos políticos)", pos: [R2 - 0.9, 0.2, 0.3] });
    for (const [x, nm] of [[L, "Oyentes"], [R2, "Oyentes"]]) for (let k = 0; k < 4; k++) pawn(k < 2 ? wg : dg, { pal: 'paper', name: nm, s: 1.2 }).position.set(x - 0.6 + 0.4 * k, 0, 1.3);
    // the club women's stair: three women climbing, a new one starting as one reaches the top
    const cw = asm('clubs', root, { title: "Lifting as We Climb", sub: `la National Association of Colored Women, ${M.NACW}` });
    for (let k = 0; k < 6; k++) part(cw, box(0.5, 0.18 * (k + 1), 0.8, 0.01), { pal: 'paper', tone: 'mid', name: "La escalera", pos: [X + 1.4 + 0.5 * k, 0.09 * (k + 1), -3.4] });
    sheet(cw, 2.2, 0.5, { pal: 'red', name: "Pancarta: “Lifting as We Climb”", pos: [X + 2.65, 2.0, -3.9] });
    const climbers = [0, 1, 2].map(() => { const p = pawn(cw, { pal: 'red', name: "Mujeres de los clubes", s: 1.4 }); p.userData.home = null; return p; });
    labels.push(mark("el Velo", () => V(X, 2.5, 0)), mark("Washington, 1895", () => V(L, 1.4, -0.6)), mark("Du Bois, 1903", () => V(R2, 1.4, -0.6)), mark("“Lifting as We Climb”", () => V(X + 2.65, 2.55, -3.9)));
    ups.push(s => {
      const u = M.U(s.c);
      veil.rotation.y = 0.12 * Math.sin(TAU * 2 * u); ghost.position.x = X + 0.15 * Math.sin(TAU * 3 * u);
      const h = frac(s.c / 1.5), lift = Math.max(0, Math.sin(TAU * h)); ham.position.set(L + 0.9, 0.55 + 0.25 * lift, 0.3); ham.rotation.z = -0.6 * lift;
      books.forEach((m, k) => { const v = smooth(0.1 + 0.15 * k, 0.2 + 0.15 * k, u) * (1 - smooth(0.9, 0.97, u)); m.visible = v > 0.01; m.position.set(R2, 0.84 + 0.1 * k + 0.5 * (1 - v), -0.6); m.rotation.y = 0.2 * (k % 2 ? 1 : -1); });
      climbers.forEach((p, k) => { const v = frac(3 * u + k / 3), st = Math.min(5, Math.floor(v * 6)), f = smooth(0.6, 1, v * 6 - st); p.position.set(X + 1.4 + 0.5 * (st + f), 0.18 * (st + 1) + 0.18 * f + 0.15 * Math.sin(Math.PI * f), -3.4); sc(p, 1.4 * ends(v, 0.06)); });
    });
  }

  // ---------- 3.9–3.10 institutions: each founding a building rising on a strip, 1810–1915 ----------
  {
    const X = ST.inst, tl = timeline(asm('strip39', root, { title: "Instituciones negras, 1810–1915", sub: "iglesias, escuelas, la prensa, bancos, clubes" }), { at: [X, 0, 0], from: M.IN.from, to: M.IN.to, width: 18, step: 5, label: 10 });
    const KIND = { church: ['churches', "Iglesias negras", "la Iglesia AME, 1816, y las iglesias fundadas después de la Reconstrucción"], school: ['schools', 'HBCUs', "de Cheyney (1837) a las universidades de concesión de tierras de 1890"],
      press: ['press', "La prensa negra", "de Freedom’s Journal (1827) al Defender (1905)"], money: ['business', "Negocios negros", "bancos, aseguradoras, Madam C.J. Walker"], club: ['orgs', "Clubes, fraternidades y la NAACP", "organizándose por los derechos y el servicio"] };
    const groups = Object.fromEntries(Object.entries(KIND).map(([k, [key, title, sub]]) => [k, asm(key, root, { title, sub })]));
    const build = (g, kind, nm) => {
      if (kind === 'church') { house(g, { pal: 'red', roof: 'red', name: nm, w: 0.42, d: 0.6, h: 0.36 }); part(g, box(0.16, 0.8, 0.16, 0.01), { pal: 'paper', tone: 'mid', name: nm, pos: [-0.28, 0.4, 0] }); }
      else if (kind === 'school') { house(g, { pal: 'paper', roof: 'red', name: nm, w: 0.8, d: 0.5, h: 0.4 }); part(g, box(0.16, 0.16, 0.16, 0.01), { pal: 'red', tone: 'mid', name: nm, pos: [0, 0.82, 0] }); }
      else if (kind === 'press') { part(g, box(0.6, 0.4, 0.45, 0.02), { pal: 'paper', tone: 'mid', name: nm, pos: [0, 0.2, 0] }); part(g, cyl(0.12, 0.6, 16).rotateZ(Math.PI / 2), { pal: 'red', tone: 'mid', name: nm, pos: [0, 0.52, 0] }); }
      else if (kind === 'money') { part(g, box(0.62, 0.08, 0.46, 0.01), { pal: 'paper', tone: 'mid', name: nm, pos: [0, 0.48, 0] }); for (let k = 0; k < 4; k++) part(g, cyl(0.04, 0.42, 10), { pal: 'red', tone: 'mid', name: nm, pos: [-0.22 + 0.147 * k, 0.23, 0.15] }); part(g, box(0.56, 0.42, 0.25, 0.01), { pal: 'paper', tone: 'mid', name: nm, pos: [0, 0.23, -0.08] }); }
      else { part(g, cyl(0.3, 0.4, 24), { pal: 'red', tone: 'mid', name: nm, pos: [0, 0.2, 0] }); part(g, new THREE.SphereGeometry(0.3, 20, 10, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: nm, pos: [0, 0.4, 0] }); }
    };
    let lastX = -1e9, row = 0;
    const items = M.INST.map(e => {
      const x = tl.X(e.y).x; row = x - lastX < 2.2 ? (row + 1) % 5 : 0; lastX = x;
      const g = new THREE.Group(); groups[e.kind].add(g); g.position.set(x, 0.06, -1.0 - 1.3 * row); g.userData.home = null; build(g, e.kind, `${e.name}, ${e.y}`);
      return { e, g, row };
    });
    const cur = part(tl.group, box(0.05, 1.4, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null;
    let yr = M.IN.from;
    labels.push(...tl.tickLabels(), { ...mark('', () => tl.X(yr).add(V(0.15, 1.6, 0.4)), 'board'), text: () => `${Math.floor(yr)}` },
      ...items.map(({ e, g }) => mark(`${e.short} ${e.y}`, () => yr >= e.y + 1 ? g.position.clone().add(V(0, 1.6, 0)) : null, 'axis')));
    ups.push(s => {
      yr = M.inYear(s.c); cur.position.copy(tl.X(yr)).add(V(0, 0.7, 0.3));
      for (const { e, g } of items) { const k = smooth(e.y - 1, e.y + 1.5, yr); sc(g, 1.5 * k); g.position.y = 0.06 - 0.3 * (1 - k); }
    });
  }

  // ---------- 3.11–3.14 the Harlem Renaissance: four forms on one avenue, each rising in turn ----------
  {
    const X = ST.harlem;
    const hg = asm('harlem', root, { title: "Harlem", sub: "Las avenidas Lenox y Séptima, los años 1920" });
    part(hg, box(12, 0.08, 3.4, 0.02), { pal: 'base', tone: 'lo', name: "Avenida Lenox", pos: [X, 0.04, 0] });
    for (let k = 0; k < 12; k++) part(hg, box(0.8, 1.2 + 0.9 * ((k * 7) % 5) / 4, 0.8, 0.02), { pal: 'paper', tone: 'lo', name: "Casas adosadas y apartamentos de Harlem", pos: [X - 5.5 + k, 0.6 + 0.45 * ((k * 7) % 5) / 4, -2.4] });
    const stand = i => V(X - 4.2 + 2.8 * i, 0, 0.2);
    const gs = M.FORMS.map(f => asm(f.key, root, { title: f.name[0].toUpperCase() + f.name.slice(1), sub: `${f.who}: ${f.what}` }));
    const os = gs.map((g, i) => { const o = new THREE.Group(); g.add(o); o.position.copy(stand(i)); o.userData.home = null; part(g, box(1.6, 0.16, 1.4, 0.03), { pal: 'board', tone: 'faint', name: "Pedestal", pos: [stand(i).x, 0.08, 0.2] }); return o; });
    // words: an open book, its page turning
    part(os[0], box(0.7, 0.06, 0.9, 0.01), { pal: 'paper', tone: 'mid', name: "The New Negro (1925)", pos: [-0.36, 0.22, 0], rot: [0, 0, 0.08] });
    part(os[0], box(0.7, 0.06, 0.9, 0.01), { pal: 'paper', tone: 'mid', name: "The New Negro (1925)", pos: [0.36, 0.22, 0], rot: [0, 0, -0.08] });
    const leaf = new THREE.Group(); os[0].add(leaf); leaf.position.set(0, 0.26, 0); part(leaf, box(0.68, 0.015, 0.86, 0.005), { pal: 'red', tone: 'mid', name: "Una página: poemas de Hughes, Cullen, McKay", pos: [0.34, 0, 0] });
    // photo: a camera on a tripod
    for (let k = 0; k < 3; k++) { const a = TAU * k / 3; part(os[1], cyl(0.02, 0.9, 6), { pal: 'dark', tone: 'mid', name: "Trípode", pos: [0.2 * Math.cos(a), 0.6, 0.2 * Math.sin(a)], rot: [0.22 * Math.sin(a), 0, -0.22 * Math.cos(a)] }); }
    part(os[1], box(0.5, 0.36, 0.36, 0.04), { pal: 'red', tone: 'mid', name: "La cámara de estudio de Van Der Zee", pos: [0, 1.15, 0] });
    part(os[1], cyl(0.12, 0.3, 20).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Lente", pos: [0.38, 1.15, 0] });
    // music: a phonograph, its record turning
    part(os[2], box(0.8, 0.26, 0.8, 0.03), { pal: 'paper', tone: 'mid', name: "Fonógrafo", pos: [0, 0.29, 0] });
    const disc = part(os[2], cyl(0.34, 0.03, 40), { pal: 'red', tone: 'mid', name: "Un disco: blues y jazz", pos: [0, 0.44, 0] }); disc.userData.home = null;
    part(os[2], box(0.12, 0.03, 0.12, 0.01), { pal: 'paper', tone: 'mid', name: "Un disco: blues y jazz", pos: [0.2, 0.47, 0], ex: [0, 0.2, 0] });   // a label, so the turn shows
    part(os[2], new THREE.ConeGeometry(0.34, 0.7, 24, 1, true).rotateZ(Math.PI * 0.75), { pal: 'dark', tone: 'mid', name: "Cuerno", pos: [-0.3, 0.95, -0.2], mat: (() => { const m = shadeMat('dark').clone(); m.side = THREE.DoubleSide; return m; })() });
    // stage: boards, two curtains, a dancer
    part(os[3], box(1.3, 0.2, 1.0, 0.02), { pal: 'paper', tone: 'mid', name: "Escenario", pos: [0, 0.26, 0] });
    for (const x of [-0.58, 0.58]) part(os[3], box(0.14, 1.2, 0.1, 0.02), { pal: 'red', tone: 'mid', name: "Cortina", pos: [x, 0.96, -0.4] });
    part(os[3], box(1.3, 0.14, 0.1, 0.02), { pal: 'red', tone: 'mid', name: "Cortina", pos: [0, 1.56, -0.4] });
    const dancer = pawn(os[3], { pal: 'red', name: "Una bailarina (la compañía de Katherine Dunham)", s: 1.6 }); dancer.userData.home = null;
    labels.push(...M.FORMS.map((f, i) => mark(f.name, () => stand(i).add(V(0, 2.0, 0.2)))), mark("Harlem", () => V(X, 2.8, -2.4)));
    ups.push(s => {
      os.forEach((o, i) => { const k = M.formU(s.c, i); o.position.y = 0.16 + 0.35 * k; o.rotation.y = 0.25 * k * Math.sin(TAU * M.U(s.c)); });
      leaf.rotation.z = Math.PI * smooth(0.2, 0.8, frac(s.c / 3));
      disc.rotation.y = -TAU * s.c / M.spinP;
      dancer.position.set(0.35 * Math.sin(TAU * s.c / 5), 0.36 + 0.08 * Math.abs(Math.sin(TAU * s.c / 1.25)), 0.1); dancer.rotation.y = TAU * s.c / 5;
    });
  }

  // ---------- 3.15 Black history education: a shelf that fills, 1780–1980 ----------
  {
    const X = ST.school, tl = timeline(asm('strip315', root, { title: "La historia negra impresa, 1780–1980", sub: "escuelas, eruditos, una semana, un mes" }), { at: [X, 0, 1.4], from: M.SH.from, to: M.SH.to, width: 18, step: 10, label: 20 });
    const sg = asm('shelf', root, { title: "El estante", sub: "el cuerpo de la historia y la erudición negras, llenándose" });
    part(sg, box(9.6, 0.12, 1.0, 0.02), { pal: 'base', tone: 'mid', name: "Estantería", pos: [X, 0.06, -1.2] });
    part(sg, box(9.6, 0.12, 1.0, 0.02), { pal: 'base', tone: 'mid', name: "Estantería", pos: [X, 1.66, -1.2] });
    for (const x of [-4.86, 4.86]) part(sg, box(0.12, 1.72, 1.0, 0.02), { pal: 'base', tone: 'mid', name: "Estantería", pos: [X + x, 0.86, -1.2] });
    // books in date order: the named works red and taller, the rest the many lesser-known
    const N = M.SH.books, keyAt = new Map(M.SHELF.map(e => [Math.round((e.y - M.SH.from) / (M.SH.to - M.SH.from) * (N - 1)), e]));
    const books = Array.from({ length: N }, (_, k) => {
      const e = keyAt.get(k), h = e ? 1.3 : 0.9 + 0.3 * rand(), y0 = M.SH.from + (M.SH.to - M.SH.from) * k / (N - 1);
      const m = part(sg, box(0.17, h, 0.7, 0.01), { pal: e ? 'red' : 'paper', tone: 'mid', name: e ? `${e.name} (${e.y})` : "Historia y erudición negras", pos: [X - 4.7 + 0.196 * k, 0.12 + h / 2, -1.2] }); m.userData.home = null;
      return { m, y: e ? e.y : y0, h };
    });
    const pins = M.SHELF.map(e => { const p = part(tl.group, cyl(0.06, 0.3, 12), { pal: 'red', tone: 'hi', name: `${e.name}, ${e.y}` }); p.position.copy(tl.X(e.y)).add(V(0, 0.15, 0)); p.userData.home = null; return { e, p }; });
    const cur = part(tl.group, box(0.05, 1.0, 0.05, 0.01), { pal: 'red', tone: 'hi', name: "El año" }); cur.userData.home = null;
    let yr = M.SH.from;
    labels.push(...tl.tickLabels(), { ...mark('', () => tl.X(yr).add(V(0.15, 1.2, 0.3)), 'board'), text: () => `${Math.floor(yr)}` },
      ...pins.map(({ e, p }, i) => mark(e.short, () => yr >= e.y + 1 ? p.position.clone().add(V(0, 0.3, 0.5 + 0.55 * (i % 4))) : null, 'axis')));
    ups.push(s => {
      yr = M.shYear(s.c); cur.position.copy(tl.X(yr)).add(V(0, 0.5, 0.25));
      for (const b of books) { const k = smooth(b.y - 2, b.y + 2, yr); b.m.visible = k > 0.01; b.m.scale.y = Math.max(k, 0.01); b.m.position.y = 0.12 + b.h * k / 2; }
      for (const { e, p } of pins) sc(p, smooth(e.y - 1, e.y + 1, yr));
    });
  }

  // ---------- the map: 3.16–3.17 (the Great Migration; Afro-Caribbean migration) and 3.18 (the UNIA), by look.unia ----------
  {
    const map = hexMap(root, MAPAT.key, { at: MAPAT.at, width: MAPAT.width, graticule: 10 });
    const SOUTH = ['MS', 'AL', 'GA', 'SC', 'LA', 'AR', 'TN', 'NC', 'VA', 'FL', 'TX'];
    const mg = asm('migrants', root, { title: "La Gran Migración", sub: `unos ${M.MIG.total / 1e6} millones de afroamericanos dejaron el Sur, de los 1910 a los 1970` });
    const south = map.layer(asm('south', root, { title: "El Sur de Jim Crow", sub: "la antigua Confederación: segregación, aparcería, el picudo del algodón, la turba" }), { where: t => SOUTH.includes(t.state), pal: 'dark', name: "La antigua Confederación", lift: 0.04 });
    const cities = M.CITIES.map(c => ({ c, L: map.layer(mg, { where: t => map.deg(t, c.lon, c.lat) < 1.0, pal: 'red', name: `${c.name}: población negra ${c.p1910.toLocaleString('en-US')} (1910) a ${c.p1930.toLocaleString('en-US')} (1930)`, lift: 0.5, grow: 0 }) }));
    const NM = 120, ppl = crowd(mg, NM, { pal: 'red', tone: 'mid', name: "Migrantes, en tren a ciudades del norte y del oeste", o: geo(-85, 37), r: 14 });
    const DEST = [...M.CITIES.map(c => [c.lon, c.lat]), ...M.OTHER_CITIES.map(([, lo, la]) => [lo, la])];
    const arcPath = (a, b, h) => new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).add(V(0, h, 0)), b);
    const paths = Array.from({ length: NM }, (_, k) => { const o = M.SOUTHPTS[k % M.SOUTHPTS.length], d = DEST[(k * 5 + (k / 9 | 0)) % DEST.length];
      return { c: arcPath(map.P(o[0] + (rand() - 0.5) * 2, o[1] + (rand() - 0.5) * 1.5), map.P(d[0], d[1]), 0.6), ph: rand() }; });
    const cg = asm('caribbean', root, { title: "Migración afrocaribeña", sub: `llegaron más de ${M.CARIB.n.toLocaleString('en-US')}, ${M.CARIB.from}–${M.CARIB.to}, la mayoría a Nueva York y Florida` });
    const NC = 30, carib = crowd(cg, NC, { pal: 'blue', tone: 'mid', name: "Migrantes afrocaribeños", o: geo(-75, 25), r: 14 });
    const cpaths = Array.from({ length: NC }, (_, k) => { const o = M.CARIB.origins[k % M.CARIB.origins.length], d = M.CARIB.dests[(k * 3 + (k >> 2)) % 3 === 0 ? 1 : 0];
      return { c: arcPath(map.P(o[1], o[2]), map.P(d[1], d[2]), 1.0), ph: rand() }; });
    const cpins = M.CITIES.map(c => map.pin(mg, c.lon, c.lat, { name: c.name, s: 1.2 }));
    // the South's share of Black Americans, census by census, on graph paper standing north of the map
    const nb = map.P(-104, 60);
    const B = graphBoard(root, { at: [nb.x - 1900 * 0.12, 0.5, nb.z - 0.6], x: [1900, 1970], y: [40, 100], unit: [0.12, 0.06], grid: [10, 10], ticks: [10, 10] });
    const sh = asm('southshare', root, { title: "Estadounidenses negros que viven en el Sur", sub: "porcentaje, por censo, 1900–1970" });
    const sbars = bars(B, sh, M.SOUTH_SHARE.length, { pal: 'red', name: "Proporción que vive en el Sur (%)", depth: 0.18 });
    // 3.18: the UNIA's divisions, the Black Star Line's voyages, and the Liberian plan
    const ug = asm('unia', root, { title: "La Universal Negro Improvement Association", sub: `fundada en Kingston, ${M.UNIA.founded}; en Nueva York desde ${M.UNIA.ny}` });
    const divs = M.DIVISIONS.map(([nm, lo, la]) => map.pin(ug, lo, la, { name: `División de la UNIA: ${nm}`, pal: 'red', s: 1.8 }));
    const bsg = asm('blackstar', root, { title: "La Black Star Line", sub: `${M.UNIA.blackStar}: barcos al Caribe y Centroamérica; Liberia planeada, nunca alcanzada` });
    const sroute = fader(map.route(bsg, M.STARLINE, { pal: 'red', r: 0.05, lift: 0.06, name: "Viajes de la Black Star Line" }), 'red');
    const plan = fader(map.route(bsg, M.LIBERIA_PLAN, { pal: 'dark', r: 0.04, lift: 0.06, arc: 0.04, name: "El plan de Liberia (nunca llevado a cabo)" }), 'dark');
    const lib = map.layer(bsg, { where: t => t.country === 'Liberia', pal: 'dark', name: 'Liberia', lift: 0.1 });
    const boat = ship(bsg, { s: 1.2, sail: 'red', name: "Un barco de la Black Star Line" }); boat.traverse(o => { o.userData.home = null; });
    let un = 0, yr = M.MG.from;
    const when = p => () => un < 0.5 ? p() : null, whenU = p => () => un > 0.5 ? p() : null;
    labels.push(...B.tickLabels({ xName: 'census', yName: "% en el Sur", skipY: [40] }).map(l => ({ ...l, at: when(l.at) })),
      ...M.CITIES.map(c => mark(c.name, when(() => map.P(c.lon + (c.name === 'Philadelphia' ? 1.5 : 0), c.lat + (c.name === 'Philadelphia' ? -1.6 : 1.6), 0.8)))),
      mark("el Sur", when(() => map.P(-88, 31, 0.4))), mark("del Caribe", when(() => map.P(-70, 21, 0.6))),
      { ...mark('', when(() => map.P(-122, 50, 0.4)), 'board'), text: () => `${Math.floor(yr)}: ${M.southShare(yr).toFixed(0)}% en el Sur` },
      ...M.DIVISIONS.filter((_, k) => [0, 1, 3, 7, 10, 11, 12].includes(k)).map(([nm, lo, la]) => mark(nm, whenU(() => map.P(lo, la + 2.2, 0.8)))),
      mark("Liberia (planeada)", whenU(() => map.P(-16, 3, 0.6))));
    ups.push((s, lk) => {
      un = lk.unia || 0; const mi = 1 - un, u = M.U(s.c);
      yr = M.mgYear(s.c);
      south.all(mi * 0.6); B.group.visible = mi > 0.02;
      for (const { c, L } of cities) { const k = mi * (0.2 + 1.2 * (M.cityPop(c, Math.min(yr, 1930)) / 327706)); L.all(k); }
      cpins.forEach(p => sc(p, mi));
      // migrants ride north, a stream thickening in the 1910s–20s and again after 1940
      const flow = smooth(1910, 1916, yr) * mi;
      ppl.begin();
      paths.forEach((p, k) => { const v = frac(s.c / M.WALK + p.ph); if (k / NM < flow * (0.5 + 0.5 * smooth(1938, 1946, yr))) { ppl.put(...p.c.getPoint(smooth(0.05, 0.95, v)).toArray(), 0.9 * ends(v, 0.08)); } });
      ppl.end();
      carib.begin();
      const cf = smooth(1900, 1904, yr) * (1 - smooth(1937, 1940, yr)) * mi;
      cpaths.forEach((p, k) => { const v = frac(s.c / M.WALK + p.ph); if (k / NC < cf) carib.put(...p.c.getPoint(smooth(0.05, 0.95, v)).toArray(), 0.9 * ends(v, 0.08)); });
      carib.end();
      sbars.set(M.SOUTH_SHARE.map(([y, p]) => [y - 3.5, y + 3.5, yr >= y ? (p - 40) * mi : 0]).map(([a, b, h]) => [a, b, h]));
      sbars.position.y = 40 * B.uy;   // bars stand on 40% (the board's floor)
      // the UNIA
      const k = M.unU(s.c) * un;
      divs.forEach((d, i) => sc(d, smooth(0.08 * i / divs.length, 0.08 * i / divs.length + 0.1, k)));
      sroute.fade(un); plan.fade(un * 0.6); lib.all(un * 0.8);
      const v = M.shipU(s.c), w = smooth(0.08, 0.92, v); sc(boat, un * ends(v, 0.06)); if (boat.visible) { const p = sroute.at(w); boat.position.copy(p).y -= 0.05; face(boat, sroute.at(Math.max(w - 0.02, 0)), sroute.at(Math.max(w, 0.02))); }
      map.flush();
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
