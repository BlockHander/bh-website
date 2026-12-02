// The figure for Transoceanic interconnections, c. 1450–1750: one scene per idea along +x, the camera flying between
// them page by page. Maps are paper relief (history/maps.js over world/geo.js); charts are graph paper (kit.js).
// Colour code. The world map (cover): red the Iberian maritime empires (Portugal, Spain), blue the northern Europeans
// and their companies (the Dutch, England, France), dark the great land-based states (Ottoman, Safavid, Mughal, Ming
// and Qing, Russia, Japan). 4.2: red Portugal's voyages, blue Spain's, dark the northern searches. 4.3: red what left
// the Americas, blue what came to them. 4.4: red Iberian posts, blue the northern companies' posts, dark the African
// and Asian states that set terms. 4.5: red the silver routes, blue the slave trade's, dark the VOC's Cape route.
// 4.1: red the caravel, blue the borrowed instruments. 4.6: red revolts inside states, blue wars between them.
// 4.7: red the ruling group, blue the group used but held down. 4.8: red the slave trade, dark land empires, blue
// maritime ones. Every loop closes on its scene's run (model.js).
// ponytail: a route that crosses the map's edge (the Pacific) is split here into pieces (multi); move it to
// history/maps.js if other chapters cross the Pacific.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { graphBoard, dot, putAt, rod, setRod, bars } from '../kit.js';
import { hexMap, ship, pawn, crowd } from '../maps-world.js';
import * as M from './model.js';

export const ST = { globe: 0, tech: 60, posts: 100, chal: 150, hier: 195, cc: 235 };
const TAU = 2 * Math.PI;
const { frac, smooth, clamp01 } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'board') => ({ cls, html: '', at, text });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = m.visible && a > 0.01; }; return m; };
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };
const T1 = V();

// ---------- routes that cross the world map's edge (−170° / 190°): split into pieces, driven as one ----------
const LON0 = -170, norm = lo => ((lo - LON0) % 360 + 360) % 360 + LON0;
function wrapSegs(pts) {
  const segs = [[]]; let prev = null;
  for (const [lo, la] of pts) {
    if (prev) {
      const a = norm(prev[0]), b = norm(lo);
      if (Math.abs(b - a) > 180) {   // the step crosses the edge: end this piece there, start the next on the far side
        const west = lo < prev[0], eA = west ? LON0 : LON0 + 360, bb = b + (west ? -360 : 360), f = (eA - a) / (bb - a), la2 = prev[1] + (la - prev[1]) * f;
        segs[segs.length - 1].push([eA, la2]); segs.push([[west ? LON0 + 360 : LON0, la2]]);
      }
    }
    segs[segs.length - 1].push([norm(lo), la]); prev = [lo, la];
  }
  return segs.filter(s => s.length > 1);
}
function multi(map, parent, pts, { grow = true, pal = 'red', ...o } = {}) {
  const segs = wrapSegs(pts), len = s => s.reduce((a, p, i) => i ? a + Math.hypot(p[0] - s[i - 1][0], p[1] - s[i - 1][1]) : 0, 0);
  const L = segs.map(len), T = L.reduce((a, b) => a + b, 0); let acc = 0;
  const parts = segs.map((s, i) => ({ m: fader(grow ? map.growRoute(parent, s, { pal, ...o }) : map.route(parent, s, { pal, ...o }), pal), a: acc / T, b: (acc += L[i]) / T }));
  const loc = u => { for (const p of parts) if (u <= p.b + 1e-9) return [p, (u - p.a) / (p.b - p.a)]; return [parts[parts.length - 1], 1]; };
  return {
    parts,
    at: u => { const [p, v] = loc(clamp01(u)); return p.m.at(v); },
    set: (u, u0 = 0) => { for (const p of parts) p.m.set(clamp01((u - p.a) / (p.b - p.a)), clamp01((u0 - p.a) / (p.b - p.a))); },
    fade: a => { for (const p of parts) p.m.fade(a); },
    show: v => { for (const p of parts) p.m.visible = v; },
    gap: u => Math.min(1, ...parts.slice(1).map(p => Math.abs(u - p.a))),   // distance to the nearest break (a ship hides there)
  };
}

// ---------- small tokens for the exchange (about 0.4 across) ----------
function token(key, g, pal, name) {
  const P = (geo, pos = [0, 0, 0], rot) => part(g, geo, { pal, tone: 'mid', name, pos, rot });
  const S = r => new THREE.SphereGeometry(r, 14, 10);
  if (key === 'pox' || key === 'fever') { P(S(0.11), [0, 0.13, 0]); for (let k = 0; k < 10; k++) { const t = Math.acos(1 - 2 * (k + 0.5) / 10), a = k * 2.4; P(S(0.03), [0.12 * Math.sin(t) * Math.cos(a), 0.13 + 0.12 * Math.cos(t), 0.12 * Math.sin(t) * Math.sin(a)]); } return; }
  if (key === 'potato' || key === 'sweet') { const m = P(S(0.1), [0, 0.1, 0]); m.scale.set(key === 'sweet' ? 2 : 1.4, 0.8, 0.9); return; }
  if (key === 'maize') { P(new THREE.CapsuleGeometry(0.06, 0.2, 4, 10), [0, 0.14, 0], [0, 0, 1.2]); return; }
  if (key === 'cassava') { P(new THREE.ConeGeometry(0.07, 0.36, 12), [0, 0.08, 0], [0, 0, Math.PI / 2]); return; }
  if (key === 'chili') { P(new THREE.ConeGeometry(0.05, 0.3, 10), [0, 0.12, 0], [0, 0, 1.9]); return; }
  if (key === 'coffee' || key === 'rice') { for (const [x, z] of [[-0.06, 0], [0.06, 0.03], [0, -0.07]]) { const m = P(S(0.06), [x, 0.07, z]); m.scale.set(1.4, 0.8, 1); } return; }
  if (key === 'cane') { for (const x of [-0.05, 0.05]) for (let k = 0; k < 3; k++) P(cyl(0.025, 0.1, 8), [x, 0.06 + 0.1 * k, 0]); return; }
  if (key === 'horse') { P(box(0.3, 0.12, 0.1, 0.03), [0, 0.2, 0]); for (const [x, z] of [[-0.11, -0.03], [-0.11, 0.03], [0.11, -0.03], [0.11, 0.03]]) P(cyl(0.017, 0.14, 6), [x, 0.07, z]); P(box(0.07, 0.16, 0.07, 0.02), [0.17, 0.3, 0], [0, 0, -0.5]); }
}

// a lateen sail: a triangle on a slanting yard, its long edge forward
const lateen = (w, h) => { const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0.15 * h), new THREE.Vector2(-w * 0.1, h)]); return new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the world map: the cover (who held what), 4.2 (voyages), 4.3 (the exchange), 4.5 (trade routes) ----------
  {
    const X = ST.globe, map = hexMap(root, 'world', { at: [X, 0, 0], width: 36, graticule: 30, crop: [-170, 190, -47, 72], name: "Tierra" });
    const P = (lo, la, y = 0.25) => map.P(lo, la, y);
    // each tile's spans of rule: [{ pow, a, b }], from the first region that holds it, dated by distance from its seed
    const spans = map.tiles.map(() => []), taken = new Uint8Array(map.tiles.length);
    for (const r of M.RULE) {
      let mine = map.tiles.filter(t => !taken[t.i] && (r.near ? map.deg(t, ...r.seed) < r.near : r.where(t)));
      if (r.near && !mine.length) { const t = map.near(...r.seed); if (!taken[t.i]) mine = [t]; }
      const far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...r.seed)));
      for (const t of mine) {
        taken[t.i] = 1; const a = r.d0 + (r.d1 - r.d0) * map.deg(t, ...r.seed) / far;
        spans[t.i].push({ pow: r.pow, a, b: r.lost ? r.lost[0] : Infinity });
        if (r.lost) spans[t.i].push({ pow: r.lost[1], a: r.lost[0] + 1.5, b: Infinity });
      }
    }
    const hue = p => M.HUE[p], has = h => t => spans[t.i].some(s => hue(s.pow) === h);
    const held = (t, h, y) => { let v = 0; for (const s of spans[t.i]) if (hue(s.pow) === h) v = Math.max(v, smooth(s.a, s.a + 3, y) * (s.b < Infinity ? 1 - smooth(s.b, s.b + 1.5, y) : 1)); return v; };
    const L = {
      red: map.layer(asm('iberia', root, { title: "Los imperios ibéricos", sub: "Factorías de Portugal y Brasil; la América española y las Filipinas" }), { pal: 'red', name: "Dominio portugués o español", where: has('red') }),
      blue: map.layer(asm('north', root, { title: "Los europeos del norte", sub: "los neerlandeses, Inglaterra y Francia, y sus compañías" }), { pal: 'blue', name: "Dominio neerlandés, inglés o francés", where: has('blue') }),
      dark: map.layer(asm('land', root, { title: "Los imperios terrestres", sub: "Otomano, safávida, mogol, Ming y Qing, Rusia, Japón" }), { pal: 'dark', name: "Imperio terrestre", where: has('dark') }),
    };
    const hg = asm('hubs', root, { title: "Centros de la nueva economía mundial", sub: "cada una surge en el año en que se fundó o se tomó" });
    const hubs = M.HUBS.map(h => ({ h, g: map.pin(hg, h.lon, h.lat, { pal: M.HUE[h.pow], name: `${h.name}, ${h.y}`, s: 1.3 }) }));
    const HUB_OFF = { 'goa': [-1.0, 0.1], 'macau': [0.9, -0.3], 'manila': [1.0, 0.2], 'batavia': [-0.2, 0.6], 'potosi': [-1.1, 0], 'elmina': [0, 0.55], 'jamestown': [1.4, 0.25], 'quebec': [0.5, -0.4], 'cape-town': [0, 0.55] };

    // 4.2: the voyages
    const voy = M.VOY.map(v => {
      const g = asm(v.key, root, { title: `${v.who}, ${v.years}`, sub: `para ${v.pow}: ${v.what}` });
      return { v, r: multi(map, g, v.pts, { pal: v.pal, r: 0.05, lift: 0.08, name: `Ruta de ${v.who}` }), s: ship(g, { s: 0.6, sail: v.pal, name: `Barco de ${v.who}` }) };
    });
    // 4.3: the exchange, a token riding each crossing
    const gOut = asm('toworld', root, { title: "Desde América", sub: "papas, maíz, yuca, camotes, chiles" });
    const gIn = asm('toamericas', root, { title: "Hacia América", sub: "enfermedades, ganado, caña de azúcar, arroz, café" });
    const ex = M.EXCH.map(e => {
      const out = e.to === 'ow', pal = out ? 'red' : 'blue', g = out ? gOut : gIn, tok = new THREE.Group(); g.add(tok); token(e.key, tok, pal, e.name);
      const wraps = wrapSegs(e.pts).length > 1;
      return { e, tok, r: multi(map, g, e.pts, { pal, r: 0.035, lift: 0.12, arc: wraps ? 0 : 0.12, name: `${e.name}: la ruta` }) };
    });
    // 4.5: the trade routes, a ship on each loop, and silver going on to China
    const routes = M.ROUTES.map(r => {
      const g = asm(r.key, root, { title: `El ${r.name}`, sub: `${r.from} – ${r.to}, ${r.years}` });
      return { r, line: multi(map, g, r.pts, { grow: false, pal: r.pal, tone: 'mid', r: 0.035, lift: 0.06, name: `Ruta de ${r.name}` }), s: ship(g, { s: 0.6, sail: r.pal, masts: 3, name: r.name }) };
    });
    const sg = asm('silver', root, { title: "Plata", sub: "de Potosí y México, al oeste hacia Manila y al este hacia Sevilla: buena parte terminó en China" });
    const silv = Object.entries(M.SILVER).map(([k, pts]) => ({ k, line: multi(map, sg, pts, { grow: false, pal: 'red', tone: 'mid', r: 0.03, lift: 0.06, name: k === 'china' ? "Plata hacia China" : "Plata de Potosí" }),
      bars: [0, 1, 2].map(() => { const m = part(sg, box(0.22, 0.08, 0.11, 0.01), { pal: 'base', tone: 'hi', name: "Lingote de plata" }); m.userData.home = null; return m; }) }));
    const silverPins = [["Potosí", -65.75, -19.6], ["Acapulco", -99.9, 16.8], ['Manila', 121, 14.6], ['Seville', -6, 37.4]].map(([n, lo, la]) => ({ n, p: map.pin(sg, lo, la, { pal: 'red', name: n, s: 1.2 }) }));

    let year = M.PERIOD.from, lk = { voy: 0, ex: 0, trade: 0 }, c0 = 0;
    const cover = () => 1 - lk.voy - lk.ex - lk.trade;
    const when = (cond, p) => () => cond() ? p() : null;
    const hubU = (h, y) => smooth(h.y - 0.5, h.y + 3, y);
    const EX_OFF = { potato: [0.9, -0.2], maize: [0.2, 0.55], cassava: [0.9, 0.3], chili: [0.4, 0.5], sweet: [1.4, 0], pox: [-1.1, 0.4], horse: [0, -0.4], cane: [0.6, 0.6], rice: [-2.0, -0.2], fever: [1.5, -0.4], coffee: [0.2, 0.5] };
    labels.push(
      live(() => cover() > 0.5 ? P(-160, -40, 0.1) : null, () => `${Math.round(year)}`),
      mark("Otomanos", when(() => cover() > 0.5, () => P(36, 40, 0.5))), mark("Mogoles", when(() => cover() > 0.5 && year > 1540, () => P(78, 25, 0.5))),
      mark("Ming / Qing", when(() => cover() > 0.5, () => P(104, 34, 0.5))), mark('Russia', when(() => cover() > 0.5, () => P(95, 62, 0.5))),
      mark("Nueva España", when(() => cover() > 0.5 && year > 1525, () => P(-104, 24, 0.5))), mark('Brazil', when(() => cover() > 0.5 && year > 1520, () => P(-50, -10, 0.5))),
      mark("Perú", when(() => cover() > 0.5 && year > 1545, () => P(-74, -12, 0.5))),
      ...hubs.map(({ h }) => { const [dx, dz] = HUB_OFF[h.key] || [0, -0.4]; return mark(h.name, when(() => cover() > 0.5 && hubU(h, year) > 0.6, () => P(h.lon, h.lat, 0.9).add(V(dx, 0, dz)))); }),
      ...voy.map(({ v, r }, i) => mark(`${v.who.split(' and ')[0].split(' ').pop()} ${v.y}`, () => { const u = M.voyU(c0, i); return lk.voy > 0.5 && u > 0.02 && M.voyWipe(c0) < 0.05 ? r.at(u).add(V(0, 0.6, 0)) : null; })),
      ...ex.map(({ e, r }, i) => mark(e.name, () => { const u = M.exU(c0, i), [dx, dz] = EX_OFF[e.key] || [0, 0.5]; return lk.ex > 0.5 && u > 0.98 && M.exWipe(c0) < 0.05 ? r.at(1).add(V(dx, 0.4, dz)) : null; })),
      ...silverPins.map(({ n, p }) => mark(n, when(() => lk.trade > 0.5, () => p.top().add(V(n === 'Manila' ? 1.0 : n === 'Seville' ? 0.3 : -1.1, 0.25, n === 'Seville' ? -0.4 : 0))))),
      mark("Trata atlántica de esclavos", when(() => lk.trade > 0.5, () => P(-38, 12, 0.4))), mark("hacia China", when(() => lk.trade > 0.5, () => P(108, 30, 0.4))),
      mark("VOC hacia Batavia", when(() => lk.trade > 0.5, () => P(62, -42, 0.4))));
    ups.push((s, look) => {
      lk = { voy: look.voy || 0, ex: look.ex || 0, trade: look.trade || 0 }; c0 = s.c; year = M.coverYear(s.c);
      const show = clamp01(cover());
      for (const h of ['red', 'blue', 'dark']) L[h].set(t => show * held(t, h, year));
      for (const { h, g } of hubs) sc(g, show * hubU(h, year));
      // voyages
      const wipe = M.voyWipe(s.c);
      voy.forEach(({ r, s: sh }, i) => {
        if (lk.voy < 0.01) { r.show(false); sc(sh, 0); return; }
        const u = M.voyU(s.c, i); r.set(u, Math.min(wipe, u)); r.fade(lk.voy);
        sc(sh, lk.voy * smooth(0, 0.02, u) * (1 - wipe) * smooth(0, 0.01, r.gap(u))); if (!sh.visible) return;
        sh.position.copy(r.at(u)).y -= 0.05; face(sh, r.at(Math.max(u - 0.01, 0)), r.at(Math.max(u, 0.01)));
      });
      // the exchange: each token rides its crossing, then waits at its landfall
      const xw = M.exWipe(s.c);
      for (const [i, { r, tok }] of ex.entries()) {
        if (lk.ex < 0.01) { r.show(false); sc(tok, 0); continue; }
        const u = M.exU(s.c, i); r.set(u, Math.min(xw, u)); r.fade(lk.ex);
        sc(tok, 1.6 * lk.ex * smooth(0, 0.03, u) * (1 - xw) * smooth(0, 0.01, r.gap(u))); if (!tok.visible) continue;
        tok.position.copy(r.at(u)); tok.position.y += 0.05; tok.rotation.y = TAU * u;
      }
      // trade: ships go round their loops; ingots go down from Potosí and on to China
      for (const { r, line, s: sh } of routes) {
        line.show(lk.trade > 0.01); line.fade(lk.trade);
        const u = M.routeU(r.key, s.c);
        sc(sh, lk.trade * smooth(0, 0.012, line.gap(u))); if (!sh.visible) continue;
        sh.position.copy(line.at(u)); face(sh, line.at(Math.max(u - 0.004, 0)), line.at(Math.min(u + 0.004, 1)));
        sh.rotation.z = 0.05 * Math.sin(TAU * s.c / 4);
      }
      for (const q of silv) {
        q.line.show(lk.trade > 0.01); q.line.fade(lk.trade);
        q.bars.forEach((m, k) => { const v = frac(s.c / M.SILVER_T.period + k / 3); m.position.copy(q.line.at(smooth(0.05, 0.95, v))); m.position.y += 0.12; sc(m, 1.4 * lk.trade * ends(v, 0.1)); });
      }
      for (const { p } of silverPins) sc(p, lk.trade);
      map.flush();
    });
  }

  // ---------- 4.1 technology: three ships, the astrolabe, the compass, and the latitude it gave ----------
  {
    const X = ST.tech;
    part(root, box(15, 0.06, 8.5, 0.02), { pal: 'dark', tone: 'faint', name: "Mar", mat: shadeMat('dark', { opacity: 0.16 }), pos: [X, -0.03, 0] });
    const boats = [];
    // the caravel: a small hull, two lateen sails on slanting yards
    { const g = asm('caravel', root, { title: "La carabela", sub: M.SHIPS[0].text }), o = ship(g, { s: 2.2, masts: 0, name: "Casco de carabela" }); o.position.set(X - 5.0, 0, -2.6);
      for (const [x, h] of [[-0.3, 1.5], [0.35, 1.9]]) {
        part(o, cyl(0.03, h, 8), { pal: 'dark', tone: 'mid', name: "Mástil", pos: [x, 0.3 + h / 2, 0] });
        part(o, lateen(1.3, h * 0.85), { pal: 'red', tone: 'hi', name: "Vela latina", pos: [x, 0.45, 0.04], ex: [0, 0.5, 0.4] });
      }
      boats.push(o); }
    // the carrack: big, with castles fore and aft and square sails
    { const g = asm('carrack', root, { title: "La nao", sub: M.SHIPS[1].text }), o = ship(g, { s: 3.0, masts: 3, name: "Nao" }); o.position.set(X, 0, -2.6);
      part(o, box(0.6, 0.35, 0.72, 0.02), { pal: 'base', tone: 'mid', name: "Castillo de popa", pos: [-1.15, 0.5, 0], ex: [-0.4, 0.3, 0] });
      part(o, box(0.45, 0.28, 0.6, 0.02), { pal: 'base', tone: 'mid', name: "Castillo de proa", pos: [1.35, 0.48, 0], ex: [0.4, 0.3, 0] });
      boats.push(o); }
    // the fluyt: long and narrow, a bulk carrier
    { const g = asm('fluyt', root, { title: "El fluyt", sub: M.SHIPS[2].text }), o = ship(g, { s: 2.6, masts: 3, sail: 'base', name: "Fluyt" }); o.position.set(X + 5.0, 0, -2.6); o.scale.set(1.25, 1, 0.7);
      boats.push(o); }
    // the astrolabe: a ring hung upright, a sighting bar (alidade) turned to the noon sun
    const AX = X - 4.8, AY = 1.25, AZ = 2.4, R = 0.9, ag = asm('astrolabe', root, { title: "El astrolabio", sub: "se observa el sol de mediodía: su altura da la latitud" });
    part(ag, new THREE.TorusGeometry(R, 0.06, 10, 48), { pal: 'blue', tone: 'mid', name: "Anillo del astrolabio", pos: [AX, AY, AZ] });
    part(ag, cyl(R * 0.96, 0.03, 48), { pal: 'paper', tone: 'lo', name: "Disco del astrolabio", pos: [AX, AY, AZ - 0.02], rot: [Math.PI / 2, 0, 0] });
    part(ag, new THREE.TorusGeometry(0.16, 0.04, 8, 20), { pal: 'blue', tone: 'mid', name: "Anilla de suspensión", pos: [AX, AY + R + 0.2, AZ] });
    for (let d = 0; d <= 90; d += 10) { const a = d * Math.PI / 180; part(ag, box(0.03, 0.14, 0.03, 0.005), { pal: 'ink', tone: 'mid', name: "Marcas de grados", pos: [AX + (R - 0.12) * Math.cos(a), AY + (R - 0.12) * Math.sin(a), AZ + 0.03], rot: [0, 0, a - Math.PI / 2] }); }
    const horizon = rod(ag, { r: 0.018, pal: 'dark', name: "Horizonte" }); setRod(horizon, V(AX - R, AY, AZ + 0.05), V(AX + R, AY, AZ + 0.05));
    const alid = rod(ag, { r: 0.04, pal: 'ink', name: "Alidada (regla de puntería)" });
    const sight = rod(ag, { r: 0.012, pal: 'dark', name: "Línea de visión" });
    const sun = part(ag, new THREE.SphereGeometry(0.2, 20, 14), { pal: 'paper', tone: 'hi', name: "El sol de mediodía" }); sun.userData.home = null;
    [alid, sight].forEach(m => { m.userData.home = null; });
    // the compass: a bowl, a card, a needle that keeps north
    const CX = X - 0.6, CZ = 2.5, cg = asm('compass', root, { title: "La brújula magnética", sub: "de China; una aguja que apunta al norte bajo cualquier cielo" });
    part(cg, cyl(0.9, 0.22, 40, 0.95), { pal: 'paper', tone: 'mid', name: "Caja de la brújula", pos: [CX, 0.11, CZ] });
    part(cg, cyl(0.8, 0.02, 40), { pal: 'board', tone: 'lo', name: "Rosa de los vientos", pos: [CX, 0.23, CZ], ex: [0, 0.3, 0] });
    for (let k = 0; k < 8; k++) { const a = TAU * k / 8; part(cg, box(0.04, 0.02, k % 2 ? 0.14 : 0.26, 0.005), { pal: 'ink', tone: 'mid', name: "Rumbos de la brújula", pos: [CX + 0.64 * Math.sin(a), 0.25, CZ - 0.64 * Math.cos(a)], rot: [0, -a, 0], ex: [0, 0.3, 0] }); }
    const needle = new THREE.Group(); needle.position.set(CX, 0.3, CZ); cg.add(needle);
    part(needle, new THREE.ConeGeometry(0.07, 0.62, 4), { pal: 'blue', tone: 'hi', name: "Aguja (extremo norte)", pos: [0, 0, -0.31], rot: [-Math.PI / 2, 0, 0], ex: [0, 0.5, 0] });
    part(needle, new THREE.ConeGeometry(0.07, 0.62, 4), { pal: 'paper', tone: 'mid', name: "Aguja (extremo sur)", pos: [0, 0, 0.31], rot: [Math.PI / 2, 0, 0], ex: [0, 0.5, 0] });
    needle.children.forEach(m => { m.userData.home = null; });
    // the latitude: graph paper, Lisbon to the Cape, a red dot where the caravel is
    const lg = asm('latitude', root, { title: "Latitud, de Lisboa al Cabo", sub: "latitud = 90° − la altura del sol de mediodía (en un equinoccio)" });
    const Bd = graphBoard(lg, { at: [X + 4.0, 1.6, 2.4], x: [0, 1.4], y: [-40, 40], unit: [1, 0.034], grid: [0, 10], ticks: [1, 20], axes: false });
    const ldot = dot(lg, { r: 0.13, pal: 'red', name: "La latitud de la carabela" }); ldot.userData.home = null;
    const eq = rod(lg, { r: 0.015, pal: 'dark', name: "El ecuador" }); setRod(eq, Bd.P(0, 0, 0.03), Bd.P(1.4, 0, 0.03));
    let lat = M.TECH.lat0;
    labels.push(mark('caravel', () => V(X - 5.0, 2.7, -2.6)), mark('carrack', () => V(X, 3.0, -2.6)), mark('fluyt', () => V(X + 5.0, 3.0, -2.6)),
      mark('astrolabe', () => V(AX, AY - R - 0.45, AZ)), mark('compass', () => V(CX, -0.2, CZ + 1.2)), mark('N', () => V(CX, 0.4, CZ - 1.05), 'axis'),
      ...[[38.7, "Lisboa"], [0, 'equator'], [-34.4, "Cabo de Buena Esperanza"]].map(([y, n]) => mark(n, () => Bd.P(0, y, 0.05).add(V(-0.4, 0, 0)), 'axis')),
      mark('latitude', () => Bd.P(0.7, 40, 0).add(V(0, 0.5, 0))),
      live(() => Bd.P(1.4, lat, 0.1).add(V(0.4, 0, 0)), () => M.latText(lat), 'board'),
      live(() => V(AX - R - 0.3, AY + 0.3, AZ), () => `sol a ${M.sunAlt(lat).toFixed(1)}°`, 'tick'));
    ups.push(s => {
      lat = M.techLat(s.c);
      boats.forEach((o, i) => { o.rotation.z = 0.04 * Math.sin(TAU * s.c / 5 + i * 1.7); o.position.y = 0.04 * Math.sin(TAU * s.c / 4 + i); });
      const a = M.sunAlt(lat) * Math.PI / 180, dir = V(Math.cos(a), Math.sin(a), 0);
      setRod(alid, V(AX, AY, AZ + 0.08).addScaledVector(dir, -R * 0.95), V(AX, AY, AZ + 0.08).addScaledVector(dir, R * 0.95));
      sun.position.set(AX, AY, AZ).addScaledVector(dir, R + 0.6);
      setRod(sight, V(AX, AY, AZ + 0.08).addScaledVector(dir, R * 0.95), T1.copy(sun.position).addScaledVector(dir, -0.22));
      needle.rotation.y = 0.12 * Math.sin(TAU * s.c / 8) * Math.exp(-0.3 * (frac(s.c / 8) * 8));   // settles back to north after each swing of the ship
      putAt(Bd, ldot, 0.7, lat, 0.08);
    });
  }

  // ---------- 4.4 trading posts on the Afro-Eurasian map, year by year; the two great fleets ----------
  {
    const X = ST.posts, map = hexMap(root, 'afroeurasia', { at: [X, 0, 0], width: 30, graticule: 10, name: "Tierra" });
    const P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const states = M.STATES.map(st => {
      const g = asm(st.key, root, { title: st.name, sub: st.sub }), far = Math.max(1e-6, ...map.tiles.filter(st.where).map(t => map.deg(t, ...st.seed)));
      return { st, far, L: map.layer(g, { pal: 'dark', name: st.name, where: st.where }) };
    });
    const ip = asm('ptposts', root, { title: "Factorías portuguesas y españolas", sub: "fuertes y factorías desde Elmina hasta Macao y Manila" });
    const np = asm('nlposts', root, { title: "Factorías neerlandesas, inglesas y francesas", sub: "las factorías de las compañías, desde 1600" });
    const posts = M.POSTS.map(p => ({ p, g: map.pin(M.HUE[p.pow] === 'red' ? ip : np, p.lon, p.lat, { pal: M.HUE[p.pow], name: `${p.name}, ${p.y}`, s: 1.2 }) }));
    const lg = asm('fleets', root, { title: "Las flotas", sub: "la Carreira da Índia portuguesa; los barcos de la VOC a Batavia" });
    const lanes = Object.entries(M.LANES).map(([k, pts]) => ({ k, line: fader(map.route(lg, pts, { pal: 'dark', tone: 'lo', r: 0.025, lift: 0.05, name: k === 'pt' ? "De Lisboa a Goa" : "De Ámsterdam a Batavia" }), 'dark'),
      s: ship(lg, { s: 0.9, masts: 3, sail: k === 'pt' ? 'red' : 'blue', name: k === 'pt' ? "Nao portuguesa" : "Barco de la VOC" }), from: k === 'pt' ? 1500 : 1602 }));
    let year = M.POSTS_T.from;
    const up = (p, y) => smooth(p.y - 0.5, p.y + 3, y) * (p.end ? 1 - smooth(p.end, p.end + 3, y) : 1);
    const OFF = { 'goa': [-1.1, 0.2], 'diu': [-0.9, -0.2], 'surat': [-1.0, -0.4], 'bombay': [-1.2, 0.3], 'madras': [1.1, 0], 'pondicherry': [1.5, 0.3], 'colombo': [0.4, 0.5], 'calcutta': [1.0, -0.2], 'malacca': [-1.1, 0.3], 'batavia': [-0.4, 0.55], 'ambon': [0.8, 0.3], 'manila': [1.0, 0], 'macau': [-0.9, -0.2], 'zeelandia-taiwan': [1.6, 0], 'dejima': [0.9, 0.3], 'hormuz': [0, -0.5], 'elmina': [0, 0.5], 'luanda': [-1.0, 0], 'mombasa': [1.2, 0], 'mozambique': [1.4, 0], 'sofala': [-1.0, 0.1], 'cape-town': [0, 0.55] };
    labels.push(live(() => P(-15, -30, 0.1), () => `${Math.round(year)}`),
      mark("Kongo", () => P(10.5, -6.5, 0.4)), mark("Asante", () => year > 1705 ? P(-5.5, 8.5, 0.4) : null), mark('Japan', () => P(141, 41, 0.4)), mark('China', () => P(104, 33, 0.4)),
      mark("La India mogola", () => P(78, 26, 0.3)), mark("Índico", () => P(75, -15, 0.1), 'axis'),
      ...posts.map(({ p }) => { const [dx, dz] = OFF[p.key] || [0, -0.4]; return mark(p.name, () => up(p, year) > 0.6 && year < p.y + 40 ? P(p.lon, p.lat, 0.7).add(V(dx, 0, dz)) : null); }));
    ups.push(s => {
      year = M.postYear(s.c);
      for (const { st, far, L } of states) L.set(t => smooth(st.d0, st.d0 + 6, year - (st.d0 > 1450 ? 10 * map.deg(t, ...st.seed) / far : 0)) * (st.key === 'japan' ? 0.4 + 0.6 * smooth(M.JAPAN.edicts[0], M.JAPAN.edicts[1], year) : 0.5));
      for (const { p, g } of posts) sc(g, up(p, year));
      for (const q of lanes) {
        const on = smooth(q.from, q.from + 5, year); q.line.visible = true; q.line.fade(on); if (on < 0.01) q.line.visible = false;
        const v = frac(s.c / M.LANE_PERIOD + (q.k === 'nl' ? 0.5 : 0)), u = v < 0.5 ? smooth(0, 0.5, v) : 1 - smooth(0.5, 1, v);
        sc(q.s, on); if (!q.s.visible) continue;
        q.s.position.copy(q.line.at(u)); const out = v < 0.5; face(q.s, q.line.at(clamp01(u + (out ? -0.01 : 0.01))), q.line.at(clamp01(u + (out ? 0.01 : -0.01))));
      }
      map.flush();
    });
  }

  // ---------- 4.6 challenges to state power: a chart of years, revolts rise above the line, wars hang below ----------
  {
    const X = ST.chal, ux = 0.075, uy = 0.48;
    // a row per event, in order of its start: earliest next to the line, so the names step out like a staircase
    const rowsOf = list => list.slice().sort((p, q) => p.a - q.a).map((e, r) => ({ e, r }));
    const up = rowsOf(M.REVOLTS), dn = rowsOf(M.WARS), nU = up.length, nD = dn.length;
    const Bd = graphBoard(root, { at: [X - (M.CHAL.from + M.CHAL.to) / 2 * ux, 0.2 + (nD + 0.5) * uy, 0], x: [M.CHAL.from, M.CHAL.to], y: [-(nD + 0.5), nU + 0.5], unit: [ux, uy], grid: [25, 0], ticks: [50, 100] });
    const rg = asm('revolts', root, { title: "Revueltas y resistencia", sub: "desafíos desde dentro de un estado o contra una potencia colonial" });
    const wg = asm('wars', root, { title: "Rivalidades entre estados", sub: "guerras entre imperios y reinos" });
    const mk = (q, g, pal, sgn) => { const m = part(g, box(1, 0.26, 0.12, 0.02), { pal, tone: 'mid', name: q.e.name }); m.userData.home = null; return { ...q, m, y: sgn * (q.r + 0.75), w: Math.max(q.e.b - q.e.a, 2) }; };
    const items = [...up.map(q => mk(q, rg, 'red', 1)), ...dn.map(q => mk(q, wg, 'blue', -1))];
    const cur = rod(root, { r: 0.03, pal: 'ink', name: "El año" }); cur.userData.home = null;
    let yr = M.CHAL.from;
    labels.push(...Bd.tickLabels({ xName: 'year', yName: ' ', skipX: [M.CHAL.from] }),
      mark("revueltas y resistencia", () => Bd.P(M.CHAL.from + 3, nU - 0.5, 0.1), 'board'), mark("guerras entre estados", () => Bd.P(M.CHAL.from + 3, -nD + 0.5, 0.1), 'board'),
      ...items.map(q => mark(q.e.name, () => yr >= q.e.a ? Bd.P(q.e.a - 2, q.y, 0.1) : null, 'tick')),
      live(() => Bd.P(yr, nU + 0.5, 0.1).add(V(0, 0.3, 0)), () => `${Math.round(yr)}`));
    ups.push(s => {
      yr = M.chalYear(s.c);
      for (const q of items) {
        const g = clamp01((yr - q.e.a) / q.w); q.m.visible = g > 1e-3; if (!q.m.visible) continue;
        q.m.scale.x = q.w * ux * g; q.m.position.copy(Bd.P(q.e.a + q.w * g / 2, q.y, 0.08));
      }
      setRod(cur, Bd.P(yr, -nD - 0.5, 0.12), Bd.P(yr, nU + 0.5, 0.12));
    });
  }

  // ---------- 4.7 social hierarchies: three stepped pyramids; a member of the middle rank climbs and is turned back ----------
  {
    const X = ST.hier, H = 0.55, W = [[4.6, 3.0], [3.1, 2.1], [1.6, 1.2]];
    const pyr = M.PYRAMIDS.map((p, j) => {
      const PX = X + (j - 1) * 6.4, g = asm(p.key, root, { title: p.name, sub: p.tiers.slice().reverse().map(t => t.short).join(' · ') });
      const tiers = p.tiers.map((t, i) => { const o = new THREE.Group(); g.add(o); o.position.set(PX, 0, 0);
        part(o, box(W[i][0], H, W[i][1], 0.03), { pal: t.pal, tone: 'mid', name: t.name, pos: [0, H * i + H / 2, 0], ex: [0, 0.3 * i, 0] }); return o; });
      const folk = crowd(g, 26, { pal: 'paper', tone: 'mid', name: `${p.name}: personas`, o: [PX, 0, 0], r: 4 });
      const climber = pawn(g, { pal: 'blue', name: `${p.tiers[1].short}: alargando la mano hacia la cima`, s: 1.2 }); climber.userData.home = null; climber.children.forEach(m => { m.userData.home = null; });
      return { p, PX, tiers, folk, climber };
    });
    let c0 = 0;
    labels.push(...pyr.map(q => mark(q.p.name, () => V(q.PX, H * 3 + 1.0, 0), 'board')),
      ...pyr.flatMap(q => q.p.tiers.map((t, i) => mark(t.short, () => M.tierU(c0, i) > 0.6 ? V(q.PX, H * i + H / 2, W[i][1] / 2 + 0.05) : null))));
    ups.push(s => {
      c0 = s.c;
      for (const q of pyr) {
        q.tiers.forEach((o, i) => { const k = M.tierU(s.c, i); o.visible = k > 1e-3; o.scale.set(1, Math.max(k, 1e-3), 1); });
        // the people stand on the back of each tread, in rows, rising with their tier
        q.folk.begin();
        q.p.tiers.forEach((t, i) => { const k = M.tierU(s.c, i), [w, d] = W[i], [, d2] = W[i + 1] || [0, 0], z = i === 2 ? 0 : -(d2 / 2 + d / 2) / 2;
          for (let n = 0; n < t.n; n++) { const cols = i === 2 ? 3 : 7, x = (n % cols - (Math.min(t.n, cols) - 1) / 2) * (i === 2 ? 0.4 : 0.42), zz = z + (Math.floor(n / cols) - 0.5) * (i === 2 ? 0 : 0.22) * (t.n > cols ? 1 : 0);
            q.folk.put(q.PX + Math.max(-w / 2 + 0.2, Math.min(w / 2 - 0.2, x)), H * (i + 1) * k, zz, 1.1 * k); } });
        q.folk.end();
        // the climber walks from the front of the middle tread to the top tier's edge, rises a little, and is turned back
        const v = M.climbU(s.c), on = M.tierU(s.c, 2);
        sc(q.climber, 1.2 * on); q.climber.position.set(q.PX + 0.7, H * 2 + 0.3 * smooth(0.75, 1, v), W[1][1] / 2 - 0.12 - (W[1][1] / 2 - W[2][1] / 2 - 0.05) * v);
      }
    });
  }

  // ---------- 4.8 continuity and change: the slave trade by quarter century over the lives of the states ----------
  {
    const X = ST.cc, ux = 0.07, uy = 0.0035, ROW = 160;
    const Bd = graphBoard(root, { at: [X - 1600 * ux, 0.4 + 1650 * uy, 0], x: [M.CC.from, M.CC.to], y: [-1650, 1600], unit: [ux, uy], grid: [25, 200], ticks: [50, 400] });
    const tg = asm('embarked', root, { title: "La trata atlántica de esclavos", sub: "africanos esclavizados embarcados, por cuartos de siglo (miles)" });
    const br = bars(Bd, tg, M.EMBARKED.length, { pal: 'red', name: "Africanos esclavizados embarcados", depth: 0.2 });
    const lg = asm('landrows', root, { title: "Los imperios terrestres", sub: "duraron todo el periodo: continuidad" });
    const mg = asm('searows', root, { title: "Los imperios marítimos y las compañías", sub: "novedad del periodo: cambio" });
    const rows = M.DYNASTIES.map((d, i) => { const m = part(d.kind === 'land' ? lg : mg, box(1, 0.36, 0.1, 0.02), { pal: d.kind === 'land' ? 'dark' : 'blue', tone: 'mid', name: `${d.name}, ${d.a}–${d.b}` }); m.userData.home = null; return { d, m, y: -170 - ROW * i, a: Math.max(d.a, M.CC.from), b: Math.min(d.b, M.CC.to) }; });
    const cur = rod(root, { r: 0.03, pal: 'ink', name: "El año" }); cur.userData.home = null;
    let yr = M.CC.from;
    labels.push(...Bd.tickLabels({ xName: 'year', yName: 'thousands', skipY: [-1600, -1200, -800, -400] }),
      ...rows.map(r => mark(`${r.d.name}, ${r.d.a}–${r.d.b}`, () => yr > r.a + 10 ? Bd.P(r.a + Math.min(yr - r.a, r.b - r.a) / 2, r.y, 0.2) : null)),
      live(() => Bd.P(yr, 1600, 0.1).add(V(0, 0.35, 0)), () => `${Math.round(yr)}`));
    ups.push(s => {
      yr = M.ccYear(s.c);
      br.set(M.EMBARKED.map(([a, b, n]) => [a - 1, b, n / 1000 * smooth(a - 1, b, yr)]));
      for (const r of rows) { const g = clamp01((yr - r.a) / (r.b - r.a)); r.m.visible = g > 1e-3 && yr > r.a; if (!r.m.visible) continue; const w = (r.b - r.a) * g; r.m.scale.x = w * ux; r.m.position.copy(Bd.P(r.a + w / 2, r.y, 0.06)); }
      setRod(cur, Bd.P(yr, -1650, 0.12), Bd.P(yr, 1600, 0.12));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
