// The figure for Renaissance and exploration, c. 1450–1648: one scene per idea along +x, the camera flying between
// them page by page. Maps are paper relief (history/maps.js over european/geo.js); charts are graph paper (kit.js).
// Colour code. The europe map (cover, 1.5): red the new monarchies (Spain, France, England, Portugal), blue the divided
// lands (the Holy Roman Empire's states and the Italian states), dark the Ottoman Empire. 1.3: red the Italian centres
// and the travels south, blue the northern centres and the printers' road north to south. 1.1: red ideas, blue power,
// dark what came before 1450. 1.2: red the orthogonals and the vanishing point, blue the horizon (the eye's height).
// 1.4: blue the movable type, red the ink it prints. 1.6: red the lateen sails, blue the borrowed instruments (compass,
// astrolabe, rudder), dark the guns. 1.7: red Spain and Portugal (voyages, claims, posts), blue their Atlantic rivals
// (England, France, the Dutch). 1.8: red what crossed to Europe, blue what crossed to the Americas. 1.9: red the
// Middle Passage and the numbers carried, blue the plantation colonies. 1.10: blue the open fields and the common,
// red the enclosed land. 1.11: red the Renaissance's chain of causes, blue exploration's. Every loop closes on its
// scene's run (model.js).
// ponytail: wrapSegs/multi (a route over the world map's edge) is copied from world/transoceanic; move it to
// history/maps.js if a third chapter needs it.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, arrow, setArrow, lines, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { graphBoard, dot, rod, setRod, bars } from '../kit.js';
import { hexMap, ship, pawn, crowd, house } from '../maps-europe.js';
import * as M from './model.js';

export const ST = { map: 0, ctx: 50, persp: 85, press: 112, ship: 140, world: 195, atl: 255, field: 305, cause: 340 };
const TAU = 2 * Math.PI;
const { frac, smooth, clamp01 } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'board') => ({ cls, html: '', at, text });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const fader = (m, pal) => { m.material = shadeMat(pal, { opacity: 0.999 }); m.fade = a => { m.material.uniforms.uOpacity.value = a; m.visible = m.visible && a > 0.01; }; return m; };
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };
const still = o => { o.traverse(m => { if (m.userData) m.userData.home = null; }); return o; };

// ---------- routes that cross the world map's edge (−170° / 190°): split into pieces, driven as one ----------
const LON0 = -170, norm = lo => ((lo - LON0) % 360 + 360) % 360 + LON0;
function wrapSegs(pts) {
  const segs = [[]]; let prev = null;
  for (const [lo, la] of pts) {
    if (prev) {
      const a = norm(prev[0]), b = norm(lo);
      if (Math.abs(b - a) > 180) {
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
    at: u => { const [p, v] = loc(clamp01(u)); return p.m.at(v); },
    set: (u, u0 = 0) => { for (const p of parts) p.m.set(clamp01((u - p.a) / (p.b - p.a)), clamp01((u0 - p.a) / (p.b - p.a))); },
    fade: a => { for (const p of parts) p.m.fade(a); },
    show: v => { for (const p of parts) p.m.visible = v; },
    gap: u => Math.min(1, ...parts.slice(1).map(p => Math.abs(u - p.a))),
  };
}

// ---------- small tokens for the exchange (about 0.4 across) ----------
function token(key, g, pal, name) {
  const P = (geo, pos = [0, 0, 0], rot) => part(g, geo, { pal, tone: 'mid', name, pos, rot });
  const S = r => new THREE.SphereGeometry(r, 14, 10);
  const legs = (w, h) => { for (const [x, z] of [[-w, -0.03], [-w, 0.03], [w, -0.03], [w, 0.03]]) P(cyl(0.017, h, 6), [x, h / 2, z]); };
  if (key === 'pox' || key === 'measles') { P(S(0.11), [0, 0.13, 0]); for (let k = 0; k < 10; k++) { const t = Math.acos(1 - 2 * (k + 0.5) / 10), a = k * 2.4; P(S(0.03), [0.12 * Math.sin(t) * Math.cos(a), 0.13 + 0.12 * Math.cos(t), 0.12 * Math.sin(t) * Math.sin(a)]); } return; }
  if (key === 'potato') { const m = P(S(0.1), [0, 0.1, 0]); m.scale.set(1.4, 0.8, 0.9); return; }
  if (key === 'tomato') { P(S(0.11), [0, 0.11, 0]); P(cyl(0.02, 0.06, 6), [0, 0.23, 0]); return; }
  if (key === 'squash') { P(S(0.09), [0, 0.09, 0]); P(S(0.06), [0.12, 0.08, 0]); return; }
  if (key === 'maize') { P(new THREE.CapsuleGeometry(0.06, 0.2, 4, 10), [0, 0.14, 0], [0, 0, 1.2]); return; }
  if (key === 'tobacco') { const m = P(S(0.12), [0, 0.06, 0]); m.scale.set(1.8, 0.25, 0.8); return; }
  if (key === 'wheat') { for (const x of [-0.05, 0, 0.05]) P(cyl(0.018, 0.34, 6), [x, 0.17, 0], [0, 0, x * 3]); return; }
  if (key === 'turkey') { P(S(0.1), [0, 0.18, 0]); P(cyl(0.012, 0.16, 6), [0.05, 0.08, 0]); P(cyl(0.012, 0.16, 6), [-0.05, 0.08, 0]); const f = P(S(0.12), [-0.1, 0.24, 0]); f.scale.set(0.3, 1, 1.2); return; }
  if (key === 'pig') { const m = P(S(0.11), [0, 0.18, 0]); m.scale.set(1.6, 1, 1); legs(0.1, 0.1); return; }
  if (key === 'sheep') { const m = P(S(0.12), [0, 0.2, 0]); m.scale.set(1.4, 1, 1.1); legs(0.09, 0.12); P(S(0.05), [0.18, 0.24, 0]); return; }
  // horse and cattle: a body on four legs and a head
  P(box(0.3, 0.12, 0.1, 0.03), [0, 0.2, 0]); legs(0.11, 0.14);
  if (key === 'horse') P(box(0.07, 0.16, 0.07, 0.02), [0.17, 0.3, 0], [0, 0, -0.5]); else P(box(0.1, 0.09, 0.09, 0.02), [0.19, 0.22, 0]);
}

// a lateen sail: a triangle on a slanting yard, its long edge forward
const lateen = (w, h) => { const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0.15 * h), new THREE.Vector2(-w * 0.1, h)]); return new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the europe map: the cover (who held what), 1.3 (the Renaissance goes north), 1.5 (the new monarchies) ----------
  {
    const X = ST.map, map = hexMap(root, 'europe', { at: [X, 0, 0], width: 30, graticule: 5, name: "Tierra" });
    const P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const spans = map.tiles.map(() => []), taken = new Uint8Array(map.tiles.length);
    for (const r of M.RULE) {
      const mine = map.tiles.filter(t => !taken[t.i] && r.where(t)), far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...r.seed)));
      for (const t of mine) { taken[t.i] = 1; spans[t.i].push({ pow: r.pow, a: r.d0 + (r.d1 - r.d0) * map.deg(t, ...r.seed) / far, b: r.lost ? r.lost[0] - 1.5 : Infinity }); if (r.lost) spans[t.i].push({ pow: r.lost[1], a: r.lost[0] - 3, b: Infinity }); }   // a hand-over is drawn by its year (1648 is the run's last)
    }
    const has = h => t => spans[t.i].some(s => M.HUE[s.pow] === h);
    const held = (t, h, y) => { let v = 0; for (const s of spans[t.i]) if (M.HUE[s.pow] === h) v = Math.max(v, smooth(s.a, s.a + 3, y) * (s.b < Infinity ? 1 - smooth(s.b, s.b + 1.5, y) : 1)); return v; };
    const L = {
      red: map.layer(asm('monarchies', root, { title: "Las nuevas monarquías", sub: "España, Francia, Inglaterra y Portugal se consolidan en sus tierras" }), { pal: 'red', name: "Una nueva monarquía", where: has('red') }),
      blue: map.layer(asm('divided', root, { title: "Las tierras divididas", sub: "los cientos de Estados del Sacro Imperio Romano Germánico; los Estados italianos" }), { pal: 'blue', name: "Sacro Imperio Romano Germánico o Estados italianos", where: has('blue'), lift: 0.06 }),
      dark: map.layer(asm('ottomans', root, { title: "El Imperio otomano", sub: "de Constantinopla (1453) a Hungría (1526–1541)" }), { pal: 'dark', name: 'Ottoman Empire', where: has('dark') }),
    };
    const hg = asm('hubs', root, { title: "Centros de la época", sub: "del Renacimiento, la imprenta, los viajes y el comercio" });
    const hubs = M.HUBS.map(h => ({ h, g: map.pin(hg, h.lon, h.lat, { pal: 'ink', name: `${h.name}: ${h.what}`, s: 1.4 }) }));
    const HUB_OFF = { florence: [0.9, 0.2], mainz: [0.9, 0], venice: [0.9, -0.2], lisbon: [-0.9, 0], seville: [0.2, 0.45], rome: [0.7, 0.3], antwerp: [-1.0, 0.2], london: [-0.9, 0.1], amsterdam: [0.4, -0.4] };
    // 1.5: the crowns' acts, a pin each
    const mons = M.MON.map(m => ({ m, g: map.pin(asm(m.key, root, { title: `${m.name}, ${m.y}`, sub: m.text }), m.lon, m.lat, { pal: 'red', name: `${m.name}, ${m.y}`, s: 1.5 }) }));
    const MON_OFF = { inquisition: [0.6, 0.7], granada: [2.0, -0.1], bologna: [1.6, -0.3], prince: [1.4, 0.35], supremacy: [-1.6, 0.2], augsburg: [1.6, 0], bodin: [0.6, -0.45], nantes: [-1.5, 0.2] };
    // 1.3: the centres, Italian and northern, and the travels between them
    const ig = asm('italy', root, { title: "Los centros italianos", sub: "Florencia, Venecia y Roma: donde comenzó el Renacimiento" });
    const ng = asm('northern', root, { title: "Los centros del norte", sub: "los Países Bajos, Alemania, Inglaterra, Francia, España" });
    const cen = M.NORTH.map(n => ({ n, g: map.pin(n.side === 'it' ? ig : ng, n.lon, n.lat, { pal: n.side === 'it' ? 'red' : 'blue', name: `${n.name}: ${n.who}`, s: 1.4 }) }));
    const N_OFF = { 'n-florence': [-1.0, 0.2], 'n-venice': [0.9, 0], 'n-rome': [0.7, 0.3], 'n-bruges': [-0.9, 0.25], 'n-nuremberg': [1.1, 0], 'n-rotterdam': [-1.1, -0.2], 'n-basel': [-0.8, 0.3], 'n-london': [-0.9, 0.1], 'n-antwerp': [0.9, 0.3], 'n-alcala': [0, 0.45], 'n-bordeaux': [-1.0, 0], 'n-amsterdam': [0.6, -0.4] };
    const trav = M.TRAVELS.map(v => { const g = asm(v.key, root, { title: v.who, sub: v.text });
      return { v, r: fader(map.growRoute(g, v.pts, { pal: v.pal, r: 0.045, lift: 0.1, arc: 0.12, name: `${v.who}: el camino` }), v.pal), p: still(pawn(g, { pal: v.pal, s: 1.6, name: v.who })) }; });

    let year = M.PERIOD.from, lk = { north: 0, mon: 0 }, c0 = 0;
    const cover = () => 1 - lk.north - lk.mon, states = () => 1 - lk.north;
    const when = (cond, p) => () => cond() ? p() : null;
    const hubU = (h, y) => smooth(h.y - 0.5, h.y + 3, y);
    labels.push(
      live(() => states() > 0.5 ? P(-9, 35, 0.1) : null, () => `${Math.round(year)}`),
      ...[['Spain', -4, 39.5], ['France', 2.5, 46.5], ["Inglaterra", -1.6, 52.6], ['Portugal', -8.2, 40.2], ["Sacro Imperio Romano Germánico", 10.5, 51], ["Estados italianos", 13.5, 42.6], ['Ottoman Empire', 30, 39.3], ['Poland–Lithuania', 23, 52.5], ["Moscovia", 38, 56]].map(([n, lo, la]) => mark(n, when(() => states() > 0.5 && !(n === 'Ottoman Empire' && lk.mon > 0.5), () => P(lo, la, 0.5)))),
      ...hubs.map(({ h }) => { const [dx, dz] = HUB_OFF[h.key] || [0, -0.4]; return mark(h.name, when(() => cover() > 0.5 && hubU(h, year) > 0.6, () => P(h.lon, h.lat, 0.9).add(V(dx, 0, dz)))); }),
      ...mons.map(({ m }) => { const [dx, dz] = MON_OFF[m.key] || [0, -0.4]; return mark(`${m.name}, ${m.y}`, when(() => lk.mon > 0.5 && hubU(m, year) > 0.6, () => P(m.lon, m.lat, 0.9).add(V(dx, 0, dz)))); }),
      ...cen.map(({ n }) => { const [dx, dz] = N_OFF[n.key] || [0, -0.4]; return mark(n.name, when(() => lk.north > 0.5, () => P(n.lon, n.lat, 0.9).add(V(dx, 0, dz)))); }),
      ...trav.map(({ v, r }, i) => mark(v.who, () => { const u = M.travelU(c0, i); return lk.north > 0.5 && u > 0.05 && u < 0.999 ? r.at(u).add(V(0, 0.9, 0)) : null; }, 'tick')));
    ups.push((s, look) => {
      lk = { north: look.north || 0, mon: look.mon || 0 }; c0 = s.c; year = M.coverYear(s.c);
      const st = clamp01(states());
      for (const h of ['red', 'blue', 'dark']) L[h].set(t => st * held(t, h, year));
      for (const { h, g } of hubs) sc(g, clamp01(cover()) * hubU(h, year));
      for (const { m, g } of mons) sc(g, lk.mon * hubU(m, year));
      for (const { g } of cen) sc(g, lk.north);
      const wipe = M.travelWipe(s.c);
      trav.forEach(({ r, p }, i) => {
        if (lk.north < 0.01) { r.visible = false; sc(p, 0); return; }
        const u = M.travelU(s.c, i); r.set(u, Math.min(wipe, u)); r.fade(lk.north);
        sc(p, lk.north * smooth(0, 0.03, u) * (1 - smooth(0.97, 1, u))); if (p.visible) p.position.copy(r.at(u)).y -= 0.06;
      });
      map.flush();
    });
  }

  // ---------- 1.1 context: the years 1300–1650, ideas above the line, power below; before 1450 in grey ----------
  {
    const X = ST.ctx, ux = 0.055, uy = 0.5;
    const rowsOf = list => list.slice().sort((p, q) => p.a - q.a).map((e, r) => ({ e, r }));
    const up = rowsOf(M.IDEAS), dn = rowsOf(M.POWER), nU = up.length, nD = dn.length;
    const Bd = graphBoard(root, { at: [X - (M.CTX.from + M.CTX.to) / 2 * ux, 0.2 + (nD + 0.5) * uy, 0], x: [M.CTX.from, M.CTX.to], y: [-(nD + 0.5), nU + 0.5], unit: [ux, uy], grid: [25, 0], ticks: [50, 100] });
    const ig = asm('ideas', root, { title: "Ideas, arte y fe", sub: "de Petrarca al Concilio de Trento" });
    const pg = asm('power', root, { title: "Estados, guerras y viajes", sub: "de la peste negra a la Paz de Westfalia" });
    const mk = (q, g, pal, sgn) => { const m = part(g, box(1, 0.3, 0.12, 0.02), { pal: q.e.a < M.PERIOD.from ? 'dark' : pal, tone: 'mid', name: `${q.e.name}: ${q.e.text}` }); m.userData.home = null; return { ...q, m, y: sgn * (q.r + 0.75), w: Math.max(q.e.b - q.e.a, 2) }; };
    const items = [...up.map(q => mk(q, ig, 'red', 1)), ...dn.map(q => mk(q, pg, 'blue', -1))];
    const cur = rod(root, { r: 0.03, pal: 'ink', name: "El año" }); cur.userData.home = null;
    const line = rod(root, { r: 0.02, pal: 'dark', name: "1450: comienza el periodo" }); setRod(line, Bd.P(M.PERIOD.from, -nD - 0.5, 0.06), Bd.P(M.PERIOD.from, nU + 0.5, 0.06));
    let yr = M.CTX.from;
    labels.push(...Bd.tickLabels({ xName: 'year', yName: ' ', skipX: [M.CTX.from] }),
      mark("ideas, arte y fe ↑", () => Bd.P(M.CTX.from, nU + 1.1, 0.1), 'board'), mark("Estados, guerras y viajes ↓", () => Bd.P(M.CTX.from, -nD - 1.2, 0.1), 'board'),
      mark("antes de 1450 →|", () => Bd.P(M.PERIOD.from - 22, nU + 1.0, 0.1), 'tick'),
      ...items.map(q => mark(q.e.name, () => yr >= q.e.a ? Bd.P(q.e.a - 2, q.y, 0.1) : null, 'tick')),
      live(() => Bd.P(yr, nU + 0.5, 0.1).add(V(0, 0.3, 0)), () => `${Math.round(yr)}`));
    ups.push(s => {
      yr = M.ctxYear(s.c);
      for (const q of items) {
        const g = clamp01((yr - q.e.a) / q.w); q.m.visible = g > 1e-3; if (!q.m.visible) continue;
        q.m.scale.x = q.w * ux * g; q.m.position.copy(Bd.P(q.e.a + q.w * g / 2, q.y, 0.08));
      }
      setRod(cur, Bd.P(yr, -nD - 0.5, 0.12), Bd.P(yr, nU + 0.5, 0.12));
    });
  }

  // ---------- 1.2 perspective: Alberti's window. The floor behind the picture plane, its image on the plane ----------
  {
    const X = ST.persp, { eye, D, cols, rows } = M.PERSP, W = cols / 2;
    const Q = (x, y, z = 0) => V(X + x, y, z), PP = (x, d, lift = 0.02) => { const [a, b] = M.project(x, d); return Q(a, b, lift); };
    const fg = asm('floor', root, { title: "El piso embaldosado", sub: "losetas cuadradas que van rectas hacia el fondo del cuadro" });
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++)
      part(fg, box(0.98, 0.06, 0.98, 0.01), { pal: (i + j) % 2 ? 'dark' : 'base', tone: 'lo', name: "Loseta del piso", pos: [X - W + i + 0.5, -0.03, -j - 0.5] });
    const cg = asm('colonnade', root, { title: "La columnata", sub: "columnas a intervalos iguales: se encogen hacia el punto de fuga" });
    for (const sx of [-1, 1]) for (let j = 1; j <= rows; j += 2) part(cg, cyl(0.12, 2.2, 16), { pal: 'paper', tone: 'mid', name: "Columna", pos: [X + sx * (W + 0.35), 1.1, -j], ex: [sx * 0.5, 0, 0] });
    // the window: a pane of glass with the drawing on it
    const wg = asm('window', root, { title: "El plano del cuadro", sub: "La ventana de Alberti: la pintura es lo que el ojo ve a través de ella" });
    part(wg, box(2 * W + 1.2, 2.2, 0.04, 0.01), { pal: 'board', tone: 'lo', name: "El plano del cuadro", pos: [X, 1.1, 0.02], mat: shadeMat('board', { opacity: 0.55 }) });
    const og = asm('orthogonals', root, { title: "Las ortogonales", sub: "las líneas que van rectas hacia el fondo se encuentran todas en un punto" });
    for (let i = 0; i <= cols; i++) setRod(rod(og, { r: 0.014, pal: 'red', tone: 'hi', name: "Ortogonal" }), PP(i - W, 0, 0.05), PP(i - W, rows, 0.05));
    for (let j = 0; j <= rows; j++) setRod(rod(og, { r: 0.01, pal: 'ink', tone: 'mid', name: "Transversal (una hilera de losetas)" }), PP(-W, j, 0.05), PP(W, j, 0.05));
    const vg = asm('vp', root, { title: "El punto de fuga", sub: "en el horizonte, a la altura del ojo" });
    const vp = dot(vg, { r: 0.09, pal: 'red', name: "Punto de fuga" }); vp.position.copy(Q(0, eye, 0.06));
    for (let i = 0; i <= cols; i++) setRod(rod(vg, { r: 0.006, pal: 'red', tone: 'lo', name: "Ortogonal, prolongada" }), PP(i - W, rows, 0.05), Q(0, eye, 0.05));
    setRod(rod(vg, { r: 0.016, pal: 'blue', name: "Horizonte (nivel del ojo)" }), Q(-W - 0.6, eye, 0.06), Q(W + 0.6, eye, 0.06));
    // the eye and the ray
    const eg = asm('eye', root, { title: "El ojo", sub: `un ojo fijo, a ${D} losetas frente a la ventana, ${eye} losetas arriba` });
    const pw = pawn(eg, { pal: 'paper', s: 2.4, name: "El observador" }); pw.position.set(X, eye - 0.79, D + 0.35);
    const ball = dot(eg, { r: 0.07, pal: 'blue', name: "El ojo" }); ball.position.copy(Q(0, eye, D));
    const ray = rod(eg, { r: 0.012, pal: 'dark', name: "Línea de visión" }), hit = dot(eg, { r: 0.08, pal: 'red', name: "Donde el rayo cruza la ventana" }), foot = dot(eg, { r: 0.08, pal: 'ink', name: "Una esquina del piso" });
    [ray, hit, foot].forEach(m => { m.userData.home = null; });
    let d = 0;
    labels.push(mark("plano del cuadro", () => Q(-W - 0.2, 2.35, 0.1)), mark("punto de fuga", () => Q(0.2, eye + 0.3, 0.1)), mark("horizonte: nivel del ojo", () => Q(W + 0.4, eye + 0.2, 0.1), 'tick'),
      mark('eye', () => Q(0.3, eye + 0.3, D)), mark('floor', () => Q(-W - 0.8, 0, -4)),
      live(() => Q(W + 0.4, M.project(W, d)[1] - 0.15, 0.1), () => `${d.toFixed(1)} al fondo → ${M.project(W, d)[1].toFixed(2)} arriba`, 'tick'));
    ups.push(s => {
      d = M.perspD(s.c);
      const F = Q(W, 0.02, -d), H = PP(W, d, 0.08);
      setRod(ray, Q(0, eye, D), F); hit.position.copy(H); foot.position.copy(F);
    });
  }

  // ---------- 1.4 printing: a hand press. Ink the type, lay the sheet, run it in, pull, run out, lift ----------
  {
    const X = ST.press, BY = 1.0, OUT = 1.9;
    const frg = asm('frame', root, { title: "La prensa", sub: "un armazón de roble, como una prensa de vino o de papel, hecho para imprimir" });
    for (const sx of [-1, 1]) { part(frg, box(0.24, 3.1, 0.34, 0.03), { pal: 'paper', tone: 'mid', name: "Montante (mejilla)", pos: [X + sx * 0.85, 1.55, 0], ex: [sx * 0.4, 0, 0] });
      part(frg, box(0.12, 0.9, 0.12, 0.02), { pal: 'paper', tone: 'mid', name: "Pata de los rieles", pos: [X + sx * 0.5, 0.45, 2.3] }); }
    part(frg, box(1.95, 0.3, 0.4, 0.03), { pal: 'paper', tone: 'mid', name: "Cabeza", pos: [X, 3.0, 0], ex: [0, 0.4, 0] });
    part(frg, box(1.95, 0.18, 0.4, 0.03), { pal: 'paper', tone: 'mid', name: "Travesaño (el inferior)", pos: [X, BY - 0.25, 0] });
    for (const sx of [-1, 1]) part(frg, box(0.1, 0.08, 3.1, 0.02), { pal: 'dark', tone: 'mid', name: "Rieles", pos: [X + sx * 0.5, BY - 0.12, 0.85] });
    const sg = asm('screw', root, { title: "El tornillo y la barra", sub: "un tirón de la barra gira el tornillo y baja el platino" });
    const screw = new THREE.Group(); screw.position.set(X, 0, 0); sg.add(screw);
    part(screw, cyl(0.1, 1.1, 16), { pal: 'dark', tone: 'mid', name: "Tornillo", pos: [0, 2.3, 0] });
    for (let k = 0; k < 5; k++) part(screw, new THREE.TorusGeometry(0.11, 0.025, 6, 16), { pal: 'dark', tone: 'mid', name: "Rosca del tornillo", pos: [0, 1.95 + 0.17 * k, 0], rot: [Math.PI / 2, 0.25, 0] });
    const bar = rod(screw, { r: 0.035, pal: 'ink', name: "Barra (palanca)" }); setRod(bar, V(0, 2.0, 0), V(1.25, 2.0, 0.45));
    still(screw);
    const pl = asm('platen', root, { title: "El platino", sub: "un bloque plano que presiona el papel sobre los tipos entintados" });
    const platen = part(pl, box(1.2, 0.16, 0.9, 0.02), { pal: 'base', tone: 'mid', name: "Platina" }); platen.userData.home = null;
    // the carriage: bed, forme of type (blue), and the sheet riding on it
    const bg = asm('forme', root, { title: "La forma de tipos móviles", sub: "letras de metal fundidas en un molde manual, compuestas en líneas, aseguradas en un marco" });
    const bed = new THREE.Group(); bg.add(bed);
    part(bed, box(1.3, 0.12, 1.1, 0.02), { pal: 'paper', tone: 'mid', name: "Cama (el ataúd)" });
    for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) if ((i * 7 + j) % 11 !== 5) part(bed, box(0.09, 0.08, 0.1, 0.006), { pal: 'blue', tone: 'mid', name: "Tipos móviles", pos: [-0.44 + 0.11 * i, 0.1, -0.36 + 0.12 * j] });
    still(bed);
    const shg = asm('sheet', root, { title: "La lámina", sub: "papel húmedo, impreso de un lado a la vez" });
    const sheet = new THREE.Group(); shg.add(sheet);
    part(sheet, box(1.1, 0.012, 0.9, 0.004), { pal: 'board', tone: 'mid', name: "Papel" });
    const ink = [0, 1, 2, 3, 4, 5].map(j => part(sheet, box(0.92, 0.006, 0.07, 0.002), { pal: 'red', tone: 'mid', name: "Línea impresa", pos: [0, 0.01, -0.33 + 0.13 * j] }));
    still(sheet);
    const ig = asm('balls', root, { title: "Los tampones de tinta", sub: "almohadillas de cuero con mango: tinta de negro de humo y aceite de linaza" });
    const balls = [-1, 1].map(sx => { const g = new THREE.Group(); ig.add(g);
      part(g, new THREE.SphereGeometry(0.17, 16, 12), { pal: 'ink', tone: 'mid', name: "Tampón de tinta" }); part(g, cyl(0.03, 0.4, 8), { pal: 'paper', tone: 'mid', name: "Manija", pos: [0, 0.3, 0] });
      return still(g); });
    const stg = asm('stack', root, { title: "Los pliegos impresos", sub: "la misma página, una y otra vez, idéntica" });
    part(stg, box(1.3, 0.8, 1.1, 0.03), { pal: 'paper', tone: 'mid', name: "Mesa", pos: [X + 2.3, 0.4, 0.4] });
    const stack = [0, 1, 2, 3].map(k => { const g = new THREE.Group(); stg.add(g); g.position.set(X + 2.3, 0.82 + 0.02 * k, 0.4);
      part(g, box(1.1, 0.012, 0.9, 0.004), { pal: 'board', tone: 'mid', name: "Hoja impresa" });
      for (let j = 0; j < 6; j++) part(g, box(0.92, 0.006, 0.07, 0.002), { pal: 'red', tone: 'mid', name: "Línea impresa", pos: [0, 0.01, -0.33 + 0.13 * j] });
      return still(g); });
    let u0 = 0, n0 = 0;
    labels.push(mark('platen', () => V(X - 1.6, 1.6, 0)), mark('bar', () => V(X + 1.5, 2.2, 0.5)), mark('screw', () => V(X - 0.5, 2.6, 0)), mark('type', () => bed.position.clone().add(V(-0.9, 0.2, 0))),
      mark("pliegos impresos", () => V(X + 2.3, 1.25, 0.4)), live(() => V(X, 3.5, 0), () => M.pressPhase(u0), 'board'));
    ups.push(s => {
      const u = u0 = M.pressU(s.c); n0 = M.pressCount(s.c);
      const zin = smooth(0.32, 0.42, u) * (1 - smooth(0.62, 0.74, u)), z = OUT * (1 - zin);
      bed.position.set(X, BY, z);
      const pull = smooth(0.42, 0.52, u) * (1 - smooth(0.52, 0.62, u));
      platen.position.set(X, BY + 0.6 - 0.36 * pull, 0); screw.rotation.y = -1.1 * pull; screw.position.y = -0.36 * pull;
      // the sheet: laid on at the bed-out place, rides in and out, then lifts to the stack
      const lay = smooth(0.18, 0.32, u), lift = smooth(0.74, 0.96, u);
      sheet.visible = u > 0.18 && u < 0.97;
      const on = V(X, BY + 0.16, z), top = V(X + 2.3, 0.82 + 0.02 * Math.min(n0, 3) + 0.02, 0.4);
      sheet.position.copy(on).add(V(0, 0.6 * (1 - lay), 0)).lerp(top, lift); sheet.position.y += 0.5 * Math.sin(Math.PI * lift);
      for (const m of ink) m.visible = u > 0.5;
      // the balls dab the type, three times
      balls.forEach((g, i) => { const k = smooth(0, 0.03, u) * (1 - smooth(0.15, 0.18, u)), bob = 0.18 * Math.abs(Math.sin(TAU * 1.5 * u / 0.18 + i));
        g.position.set(X + (i ? 0.75 : -0.75) * (1 - 0.6 * k) + (i ? 0.5 : -0.5) * (1 - k), BY + 0.3 - 1.13 * (1 - k) + bob * k, OUT + 0.15 * (i - 0.5)); });
      // the stack: one more sheet each cycle; the four go at the end of the run so the loop closes
      const gone = smooth(0.9, 0.99, frac(s.c / M.PRESS.run));
      stack.forEach((g, k) => { g.visible = k < (u >= 0.96 ? n0 : n0 - 1) && gone < 0.99; g.position.y = 0.82 + 0.02 * k - 0.9 * gone; });
    });
  }

  // ---------- 1.6 the caravel: tacking into the wind, with its borrowed tools ----------
  {
    const X = ST.ship;
    part(root, box(15, 0.06, 9, 0.02), { pal: 'dark', tone: 'faint', name: "Mar", mat: shadeMat('dark', { opacity: 0.16 }), pos: [X, -0.03, 0] });
    const boat = asm('caravel', root, { title: "La carabela", sub: "pequeña, veloz, de poco calado: los portugueses exploraron con ella la costa de África" }); boat.position.set(X - 1.2, 0, 0.6);
    ship(boat, { s: 5, masts: 0, name: "Casco" });
    const lg = asm('lateen', boat, { title: "El aparejo latino", sub: M.TECHS[2].use });
    const sails = [[-0.9, 3.2], [0.8, 3.9]].map(([x, h]) => {
      part(lg, cyl(0.06, h, 10), { pal: 'dark', tone: 'mid', name: "Mástil", pos: [x, 0.5 + h / 2, 0] });
      const yard = new THREE.Group(); yard.position.set(x, 0.75, 0); lg.add(yard);
      part(yard, lateen(2.6, h * 0.85), { pal: 'red', tone: 'hi', name: "Vela latina", pos: [0, 0, 0.04], ex: [0, 0.6, 0.6] });
      return yard; });
    const rud = asm('rudder', boat, { title: "El timón de codaste", sub: M.TECHS[1].use }); rud.position.set(-2.55, 0.3, 0);
    part(rud, box(0.5, 0.9, 0.08, 0.02), { pal: 'blue', tone: 'mid', name: "Timón de codaste", pos: [-0.25, 0, 0] }); still(rud);
    const bowl = asm('compass', boat, { title: "La brújula magnética", sub: M.TECHS[0].use }); bowl.position.set(-1.5, 1.15, 0);
    part(bowl, cyl(0.32, 0.18, 24, 0.28), { pal: 'paper', tone: 'mid', name: "Bitácora (caja de la brújula)" });
    const needle = new THREE.Group(); needle.position.y = 0.12; bowl.add(needle);
    part(needle, new THREE.ConeGeometry(0.05, 0.25, 4), { pal: 'blue', tone: 'hi', name: "Aguja (extremo norte)", pos: [0, 0, -0.13], rot: [-Math.PI / 2, 0, 0] });
    part(needle, new THREE.ConeGeometry(0.05, 0.25, 4), { pal: 'paper', tone: 'mid', name: "Aguja (extremo sur)", pos: [0, 0, 0.13], rot: [Math.PI / 2, 0, 0] });
    still(bowl);
    const ag = asm('astrolabe', root, { title: "El astrolabio", sub: M.TECHS[3].use });
    const astro = new THREE.Group(); astro.position.set(X + 4.3, 1.6, 2.4); ag.add(astro);
    part(astro, new THREE.TorusGeometry(0.75, 0.05, 10, 48), { pal: 'blue', tone: 'mid', name: "Anillo del astrolabio" });
    part(astro, new THREE.TorusGeometry(0.13, 0.035, 8, 20), { pal: 'blue', tone: 'mid', name: "Anilla de suspensión", pos: [0, 0.9, 0] });
    for (let d = 0; d <= 90; d += 15) { const a = d * Math.PI / 180; part(astro, box(0.03, 0.12, 0.03, 0.005), { pal: 'ink', tone: 'mid', name: "Marcas de grados", pos: [0.64 * Math.cos(a), 0.64 * Math.sin(a), 0.03], rot: [0, 0, a - Math.PI / 2] }); }
    const alid = new THREE.Group(); astro.add(alid); part(alid, box(1.5, 0.06, 0.05, 0.01), { pal: 'ink', tone: 'mid', name: "Alidada (regla de puntería)" }); alid.rotation.z = 0.7; still(alid);
    const gg = asm('guns', boat, { title: "Armas de fuego", sub: M.TECHS[5].use });
    for (const [x, sz] of [[-0.2, 1], [0.6, -1]]) part(gg, cyl(0.07, 0.6, 12, 0.09), { pal: 'dark', tone: 'mid', name: "Cañón", pos: [x, 0.75, sz * 0.75], rot: [sz * Math.PI / 2, 0, 0], ex: [0, 0, sz * 0.5] });
    // the portolan chart: rhumb lines from two compass roses, and a coast
    const pg = asm('portolan', root, { title: "Una carta portulana", sub: M.TECHS[4].use });
    const PX = X + 4.6, PZ = -2.4;
    part(pg, box(4.4, 2.8, 0.05, 0.01), { pal: 'board', tone: 'lo', name: "Carta portulana", pos: [PX, 1.6, PZ] });
    const seg = [], rose = (cx, cy) => { for (let k = 0; k < 16; k++) { const a = TAU * k / 16; seg.push(cx, cy, PZ + 0.03, cx + 2.6 * Math.cos(a), cy + 2.6 * Math.sin(a), PZ + 0.03); } };
    rose(PX - 0.9, 1.4); rose(PX + 1.0, 1.9);
    const clip = []; for (let i = 0; i < seg.length; i += 6) { const x1 = Math.max(PX - 2.15, Math.min(PX + 2.15, seg[i + 3])), y1 = Math.max(0.25, Math.min(2.95, seg[i + 4])); clip.push(seg[i], seg[i + 1], seg[i + 2], x1, y1, seg[i + 5]); }
    lines(pg, clip, COLOR.lo);
    const coast = [[-2.1, 0.5], [-1.4, 0.8], [-1.0, 0.6], [-0.4, 0.9], [0.1, 0.7], [0.6, 1.1], [1.1, 0.9], [1.6, 1.3], [2.1, 1.2]].map(([x, y]) => [PX + x, 0.3 + y]);
    const cs = []; coast.forEach((p, i) => { if (i) cs.push(coast[i - 1][0], coast[i - 1][1], PZ + 0.035, p[0], p[1], PZ + 0.035); }); lines(pg, cs, COLOR.ink);
    const wind = arrow(root, 'ink', { name: "El viento" }); [wind.userData.arrow.shaft, wind.userData.arrow.tip].forEach(m => { m.userData.home = null; });
    setArrow(wind, V(X - 1.2, 4.6, -3.6), V(0, 0, 2.2));
    let tk = 0;
    labels.push(mark("velas latinas", () => V(X - 1.0, 4.3, 0.6)), mark("timón de codaste", () => boat.localToWorld(V(-3.0, -0.2, 0.6))), mark('compass', () => boat.localToWorld(V(-1.5, 1.5, 0.4))),
      mark('cannon', () => boat.localToWorld(V(0.6, 0.8, 1.3))), mark('astrolabe', () => V(X + 4.3, 0.55, 2.4)), mark("carta portulana", () => V(PX, 3.2, PZ)), mark('wind', () => V(X - 1.0, 5.0, -3.6)),
      live(() => V(X - 1.2, -0.2, 3.6), () => `en la amura de ${tk > 0 ? 'starboard' : 'port'}: viento por la amura de ${tk > 0 ? 'right' : 'left'}`, 'tick'));
    ups.push(s => {
      const t = M.tack(s.c); tk = t;
      boat.rotation.y = 0.8 * t + Math.PI / 2;   // the bow (the hull's +x) points north (−z), into the wind, and swings across it from tack to tack
      boat.rotation.z = 0.05 * Math.sin(TAU * s.c / 5); boat.position.y = 0.04 * Math.sin(TAU * s.c / 4);
      for (const y of sails) y.rotation.y = -0.6 * t;
      rud.rotation.y = 0.5 * Math.cos(TAU * s.c / M.SHIP.run);
      needle.rotation.y = -boat.rotation.y + 0.06 * Math.sin(TAU * s.c / 4);   // the needle holds north (−z) as the ship turns
      alid.rotation.z = 0.7 + 0.08 * Math.sin(TAU * s.c / M.SHIP.run);
    });
  }

  // ---------- 1.7 rivals on the world stage: voyages, the Tordesillas line, claims and posts, 1480–1648 ----------
  {
    const X = ST.world, map = hexMap(root, 'world', { at: [X, 0, 0], width: 36, graticule: 30, crop: [-170, 190, -47, 72], name: "Tierra" });
    const P = (lo, la, y = 0.25) => map.P(lo, la, y);
    const spans = map.tiles.map(() => null);
    for (const r of M.COLONIES) {
      const mine = map.tiles.filter(t => !spans[t.i] && r.where(t)), far = Math.max(1e-6, ...mine.map(t => map.deg(t, ...r.seed)));
      for (const t of mine) spans[t.i] = { side: r.side, a: r.d0 + (r.d1 - r.d0) * map.deg(t, ...r.seed) / far };
    }
    const ib = asm('iberian', root, { title: "Los imperios ibéricos", sub: "España por las Américas y el Pacífico; Portugal en Brasil" });
    const at = asm('rivals', root, { title: "Los rivales atlánticos", sub: "Francia, Inglaterra y los holandeses, desde principios de los años 1600" });
    const L = { ib: map.layer(ib, { pal: 'red', name: "Posesión española o portuguesa", where: t => spans[t.i] && spans[t.i].side === 'ib' }), at: map.layer(at, { pal: 'blue', name: "Posesión francesa, inglesa u holandesa", where: t => spans[t.i] && spans[t.i].side === 'at' }) };
    const voy = M.VOY.map(v => { const pal = v.side === 'ib' ? 'red' : 'blue', g = asm(v.key, root, { title: `${v.who}, ${v.years}`, sub: `para ${v.pow}: ${v.what}` });
      return { v, r: multi(map, g, v.pts, { pal, r: 0.05, lift: 0.08, name: `Ruta de ${v.who}` }), s: still(ship(g, { s: 0.6, sail: pal, name: `Barco de ${v.who}` })) }; });
    const tg = asm('tordesillas', root, { title: "El Tratado de Tordesillas, 1494", sub: `una línea a ${M.TORDESILLAS.leagues} leguas al oeste de las islas de Cabo Verde: Castilla al oeste, Portugal al este` });
    const tl = rod(tg, { r: 0.06, pal: 'red', name: "La línea de Tordesillas" }); setRod(tl, P(M.TORDESILLAS.lon, -45, 0.35), P(M.TORDESILLAS.lon, 70, 0.35)); tl.userData.home = null;
    const pg = asm('ptposts', root, { title: "La red portuguesa", sub: "fuertes y factorías en las costas de África y Asia" });
    const posts = M.PT_POSTS.map(p => ({ p, g: map.pin(pg, p.lon, p.lat, { pal: 'red', name: `${p.name}, ${p.y}`, s: 1.3 }) }));
    const PO = { Elmina: [0, 0.55], Luanda: [-1.0, 0], Mozambique: [1.3, 0], Goa: [-0.9, 0.2], Malacca: [-1.1, 0.3], Hormuz: [0, -0.5], Macau: [-0.9, -0.2] };
    let year = M.RIV.from;
    const up = (y0) => smooth(y0 - 0.5, y0 + 3, year);
    labels.push(live(() => P(-160, -40, 0.1), () => `${Math.round(year)}`),
      mark("Línea de Tordesillas, 1494", () => year > 1495 ? P(M.TORDESILLAS.lon, 66, 0.6).add(V(1.6, 0, 0)) : null),
      ...[["Nueva España", -104, 24, 1525], ["Perú", -74, -12, 1540], ['Brazil', -50, -10, 1530], ["Nueva Francia", -75, 51, 1612], ["Virginia", -86, 37, 1612], ['Philippines', 128, 14, 1570]].map(([n, lo, la, y0]) => mark(n, () => year > y0 ? P(lo, la, 0.5) : null)),
      ...posts.map(({ p }) => { const [dx, dz] = PO[p.name] || [0, -0.4]; return mark(p.name, () => up(p.y) > 0.6 ? P(p.lon, p.lat, 0.7).add(V(dx, 0, dz)) : null); }),
      ...voy.map(({ v, r }) => mark(`${v.who.split(' and ')[0].split(' ').pop()} ${v.y}`, () => { const u = M.voyU(v, year); return u > 0.03 && u < 0.999 ? r.at(u).add(V(0, 0.6, 0)) : null; })));
    ups.push(s => {
      year = M.rivYear(s.c);
      for (const k of ['ib', 'at']) L[k].set(t => smooth(spans[t.i].a, spans[t.i].a + 3, year));
      for (const { v, r, s: sh } of voy) {
        const u = M.voyU(v, year); r.set(u); r.fade(1); if (u < 0.003) r.show(false);
        sc(sh, smooth(0, 0.02, u) * (1 - smooth(0.97, 1, u)) * smooth(0, 0.01, r.gap(u))); if (!sh.visible) continue;
        sh.position.copy(r.at(u)).y -= 0.05; face(sh, r.at(Math.max(u - 0.01, 0)), r.at(Math.max(u, 0.01)));
      }
      tl.visible = year > M.TORDESILLAS.y; tl.scale.set(1, 1, 1);
      for (const { p, g } of posts) sc(g, up(p.y));
      map.flush();
    });
  }

  // ---------- the atlantic map: 1.8 (the exchange; Atlantic and Mediterranean ports), 1.9 (the slave trade) ----------
  {
    const X = ST.atl, map = hexMap(root, 'atlantic', { at: [X, 0, 0], width: 34, graticule: 10, name: "Tierra" });
    const P = (lo, la, y = 0.25) => map.P(lo, la, y);
    // 1.8: tokens riding each crossing
    const gE = asm('toeurope', root, { title: "A Europa", sub: "tomates, papas, calabazas, maíz, tabaco, guajolotes" });
    const gA = asm('toamericas', root, { title: "Hacia las Américas", sub: "trigo, ganado vacuno, caballos, cerdos, ovejas; viruela y sarampión" });
    const ex = M.EXCH.map(e => { const eu = e.to === 'eu', pal = eu ? 'red' : 'blue', g = eu ? gE : gA, tok = new THREE.Group(); g.add(tok); token(e.key, tok, pal, e.name); still(tok);
      return { e, tok, r: fader(map.growRoute(g, e.pts, { pal, r: 0.04, lift: 0.12, arc: 0.05, name: `${e.name}: la travesía` }), pal) }; });
    const aP = asm('atlports', root, { title: "Los puertos atlánticos", sub: "Lisboa, Sevilla, Amberes, Ámsterdam, Londres, Bristol: los nuevos centros del comercio" });
    const mP = asm('medports', root, { title: "Los puertos mediterráneos", sub: "Venecia y Génova: aún ricas, pero ya no el centro" });
    const ports = M.PORTS.map(p => ({ p, g: map.pin(p.sea === 'atl' ? aP : mP, p.lon, p.lat, { pal: p.sea === 'atl' ? 'ink' : 'dark', name: p.name, s: p.sea === 'atl' ? 1.6 : 1.1 }) }));
    const PO = { lisbon: [-1.0, 0], seville: [0.4, 0.5], antwerp: [1.2, 0.2], amsterdam: [1.1, -0.3], london: [0.1, -0.55], bristol: [-1.1, 0], venice: [0.9, -0.2], genoa: [-0.6, -0.5] };
    // 1.9: the plantation colonies, the passages, and the numbers carried
    const plg = asm('plantations', root, { title: "Las colonias de plantación", sub: "azúcar: el Caribe español, luego la costa nororiental de Brasil" });
    const plant = M.PLANT.map(p => ({ p, L: map.layer(plg, { pal: 'blue', name: p.name, where: p.where }) }));
    const psg = asm('passages', root, { title: "El Pasaje del Medio", sub: "de la costa africana a las Américas" });
    const pas = M.PASSAGES.map(p => ({ p, line: fader(map.route(psg, p.pts, { pal: 'red', tone: 'mid', r: 0.04, lift: 0.06, arc: 0.05, name: `${p.from} a ${p.to}` }), 'red'), s: still(ship(psg, { s: 0.7, sail: 'paper', masts: 3, name: `Barco negrero: ${p.from} a ${p.to}` })) }));
    const ux = 0.06, uy = 0.016, bx = P(-75, 0).x - 75 * ux;
    const Bd = graphBoard(root, { at: [bx - 1500 * ux, 0.4, map.bounds.z0 - 0.6], x: [1500, 1650], y: [0, 400], unit: [ux, uy], grid: [25, 50], ticks: [50, 100] });
    const eg = asm('embarked', root, { title: "Africanos esclavizados embarcados", sub: "por cuarto de siglo, 1501–1650 (miles; estimaciones de SlaveVoyages)" });
    const br = bars(Bd, eg, M.EMBARKED.length, { pal: 'red', name: "Africanos esclavizados embarcados", depth: 0.2 });
    const boardParts = []; Bd.group.traverse(m => { if (m.isMesh || m.isLineSegments) boardParts.push(m); });
    let lk = { ex: 0, sl: 0 }, c0 = 0, yr = M.SL.from;
    const EX_OFF = { wheat: [0.2, 0.6], tomato: [0.4, -0.5], cattle: [-0.5, -0.5], potato: [-1.0, 0.3], horse: [0.9, 0], squash: [-1.1, 0.4], pig: [-0.1, 0.6], maize: [0.9, -0.5], sheep: [-1.0, 0.3], tobacco: [0.6, -0.5], pox: [-1.2, 0.3], turkey: [0.4, 0.55], measles: [1.1, 0] };
    labels.push(
      ...ex.map(({ e, r }, i) => mark(e.name, () => { const u = M.exU(c0, i), [dx, dz] = EX_OFF[e.key] || [0, 0.5]; return lk.ex > 0.5 && u > 0.98 && M.exWipe(c0) < 0.05 ? r.at(1).add(V(dx, 0.4, dz)) : null; })),
      ...ports.map(({ p }) => { const [dx, dz] = PO[p.key] || [0, -0.4]; return mark(p.name, () => lk.ex > 0.5 ? P(p.lon, p.lat, 0.9).add(V(dx, 0, dz)) : null); }),
      mark("las Américas", () => lk.ex > 0.5 ? P(-100, 45, 0.3) : null, 'axis'), mark("Europa", () => lk.ex > 0.5 ? P(22, 56, 0.3) : null, 'axis'),
      mark("Océano Atlántico", () => lk.ex + lk.sl > 0.5 ? P(-40, 33, 0.1) : null, 'axis'),
      ...[['Brazil', -50, -8], ["Caribe", -74, 25], ["África centro-occidental", 20, -6], ["Costa de Oro", -4, 9], ["Senegambia", -11, 17]].map(([n, lo, la]) => mark(n, () => lk.sl > 0.5 ? P(lo, la, 0.4) : null)),
      ...(lk => Bd.tickLabels({ xName: 'year', yName: 'thousands' }).map(l => ({ ...l, at: () => lk.sl > 0.5 ? l.at() : null })))({ get sl() { return lk.sl; } }),
      mark("embarcados, por cuarto de siglo", () => lk.sl > 0.5 ? Bd.P(1575, 400, 0.1).add(V(0, 0.55, 0)) : null, 'board'),
      live(() => lk.sl > 0.5 ? P(-118, -32, 0.1) : null, () => `${Math.round(yr)}`));
    ups.push((s, look) => {
      lk = { ex: look.ex || 0, sl: look.sl || 0 }; c0 = s.c; yr = M.slYear(s.c);
      const xw = M.exWipe(s.c);
      for (const [i, { r, tok }] of ex.entries()) {
        if (lk.ex < 0.01) { r.visible = false; sc(tok, 0); continue; }
        const u = M.exU(s.c, i); r.set(u, Math.min(xw, u)); r.fade(lk.ex);
        sc(tok, 1.6 * lk.ex * smooth(0, 0.03, u) * (1 - xw)); if (!tok.visible) continue;
        tok.position.copy(r.at(u)); tok.position.y += 0.05; tok.rotation.y = TAU * u;
      }
      for (const { g } of ports) sc(g, lk.ex);
      for (const { p, L } of plant) L.set(t => lk.sl * smooth(p.d0, p.d0 + 15, yr - 8 * map.deg(t, ...p.seed) / 10));
      for (const { p, line, s: sh } of pas) {
        line.visible = lk.sl > 0.01; line.fade(lk.sl);
        const u = M.passU(p.key, s.c); sc(sh, lk.sl * ends(u, 0.04)); if (!sh.visible) continue;
        sh.position.copy(line.at(u)); face(sh, line.at(Math.max(u - 0.01, 0)), line.at(Math.min(u + 0.01, 1)));
      }
      for (const m of boardParts) m.visible = lk.sl > 0.01;
      br.visible = lk.sl > 0.01;
      br.set(M.EMBARKED.map(([a, b, n]) => [a - 1, b, n / 1000 * smooth(a - 1, b, yr)]));
      map.flush();
    });
  }

  // ---------- 1.10 the commercial revolution: open fields in rotation, then the hedges and the sheep ----------
  {
    const X = ST.field;
    part(root, box(16, 0.08, 11, 0.02), { pal: 'base', tone: 'faint', name: "Suelo", pos: [X, -0.04, 0] });
    const FIELDS = [[-4.8, -1.6], [0, -2.6], [4.8, -1.6]], FW = 4.2, FD = 3.6, NS = 8;
    const sg = asm('strips', root, { title: "Los campos abiertos", sub: "tres grandes campos en franjas, y las de cada familia dispersas por los tres" });
    const strips = FIELDS.map(([fx, fz]) => Array.from({ length: NS }, (_, k) => { const m = part(sg, box(FW / NS - 0.06, 1, FD, 0.01), { pal: 'blue', tone: 'mid', name: "Franja de una familia" }); m.userData.home = null; m.position.set(X + fx - FW / 2 + (k + 0.5) * FW / NS, 0, fz); return m; }));
    const encg = asm('enclosed', root, { title: "Tierra cercada", sub: "las franjas reunidas, cercadas con setos y destinadas a ovejas por su lana" });
    const big = FIELDS.map(([fx, fz]) => { const m = part(encg, box(FW, 0.12, FD, 0.02), { pal: 'red', tone: 'mid', name: "Campo cercado" }); m.userData.home = null; m.position.set(X + fx, 0.06, fz); return m; });
    const hgg = asm('hedges', root, { title: "Setos y cercas", sub: "el cercamiento deja fuera a los campesinos" });
    const hedges = FIELDS.flatMap(([fx, fz]) => [[0, -FD / 2 - 0.12, FW + 0.3, 0.14], [0, FD / 2 + 0.12, FW + 0.3, 0.14], [-FW / 2 - 0.12, 0, 0.14, FD], [FW / 2 + 0.12, 0, 0.14, FD]].map(([dx, dz, w, d]) => {
      const m = part(hgg, box(w, 1, d, 0.02), { pal: 'dark', tone: 'mid', name: "Seto" }); m.userData.home = null; m.position.set(X + fx + dx, 0, fz + dz); return m; }));
    const cmg = asm('common', root, { title: "El terreno comunal", sub: "pastos y bosques que todo aldeano podía usar" });
    part(cmg, box(4.4, 0.06, 2.6, 0.02), { pal: 'paper', tone: 'mid', name: "El terreno comunal de la aldea", pos: [X - 4.8, 0.03, 2.8] });
    const vg = asm('village', root, { title: "La aldea", sub: "casas de campesinos, la iglesia, el señorío" });
    for (const [x, z] of [[-0.9, 2.2], [0, 2.6], [0.9, 2.2], [-0.5, 3.4], [0.6, 3.5]]) house(vg, { name: "Casa de campesinos" }).position.set(X + x, 0, z);
    const ch = house(vg, { name: "Iglesia", w: 0.6, d: 0.9, h: 0.5 }); ch.position.set(X + 1.9, 0, 3.0); part(vg, box(0.3, 1.3, 0.3, 0.02), { pal: 'paper', tone: 'mid', name: "Torre de la iglesia", pos: [X + 1.9, 0.65, 3.6] });
    const mg = asm('manor', root, { title: "El señorío", sub: "el terrateniente: rentas, servicios de trabajo y, con el tiempo, cercamientos" });
    house(mg, { name: "Casa señorial", w: 1.2, d: 0.8, h: 0.55, roof: 'dark' }).position.set(X + 4.6, 0, 2.6);
    const sh = asm('sheep', root, { title: "Ovejas", sub: "la lana para el comercio de paños pagaba mejor que el grano" });
    const flock = crowd(sh, 18, { pal: 'paper', tone: 'mid', name: "Ovejas", o: [X, 0, 0], r: 9 });
    const folkg = asm('migrants', root, { title: "Aldeanos que se van", sub: "con menos tierra y sin terreno comunal, algunos van a las ciudades" });
    const folk = crowd(folkg, 12, { pal: 'blue', tone: 'mid', name: "Aldeanos", o: [X, 0, 0], r: 12 });
    const tg = asm('town', root, { title: "El pueblo", sub: "los migrantes sobrecargaron su vivienda, sus gremios, su alimentación y su orden" });
    for (const [x, z] of [[6.4, 3.9], [7.0, 3.6], [7.2, 4.3], [6.6, 4.5]]) house(tg, { name: "Casa del pueblo", w: 0.45, h: 0.6, roof: 'dark' }).position.set(X + x, 0, z);
    const H = ['grain', 'spring', 'fallow'], HT = { grain: 0.32, spring: 0.18, fallow: 0.04 };
    let c0 = 0;
    labels.push(...FIELDS.map(([fx, fz], f) => live(() => V(X + fx, 0.9, fz - FD / 2 - 0.4), () => M.enclosed(c0) > 0.5 ? 'enclosed' : `campo ${'ABC'[f]}: ${M.cropOf(f, M.rotYear(c0)).split(' (')[0]}`, 'tick')),
      mark('common', () => V(X - 4.8, 0.4, 3.9)), mark('village', () => V(X, 1.0, 2.0)), mark('manor', () => V(X + 4.6, 1.3, 2.6)), mark('town', () => V(X + 6.8, 1.4, 4.0)),
      live(() => V(X, 2.6, -4.6), () => M.enclosed(c0) > 0.5 ? "cercamiento: campos con setos, ovejas en el antiguo terreno comunal" : `año ${M.rotYear(c0) + 1} de la rotación trienal`, 'board'));
    ups.push(s => {
      c0 = s.c;
      const e = M.enclosed(s.c), y = M.rotYear(s.c), uu = M.fieldU(s.c), tr = smooth(0, 0.04, (uu % (0.48 / 3)) / (0.48 / 3)) ;
      strips.forEach((row, f) => { const h0 = HT[H[(f + y) % 3]], h = h0 * (1 - e); row.forEach((m, k) => { m.scale.y = Math.max(h * (0.9 + 0.2 * ((k * 7) % 3) / 2), 1e-3); m.position.y = m.scale.y / 2; m.visible = h > 0.005; }); });
      big.forEach(m => { m.visible = e > 0.01; m.scale.set(1, Math.max(e, 1e-3), 1); m.position.y = 0.06 * e; });
      hedges.forEach(m => { m.visible = e > 0.01; m.scale.y = 0.4 * e; m.position.y = 0.2 * e; });
      flock.begin(); for (let k = 0; k < 18; k++) { const f = k % 3, [fx, fz] = k < 15 ? FIELDS[f] : [-4.8, 2.8], a = k * 2.3, w = M.sweep(s.c + k, -0.3, 0.3, 10);
        flock.put(X + fx + 1.5 * Math.cos(a) * (0.4 + 0.15 * (k % 4)) + w, 0.12 * e, fz + 1.1 * Math.sin(a) * (0.5 + 0.12 * (k % 3)), 1.1 * e); } flock.end();
      folk.begin(); for (let k = 0; k < 12; k++) { const go = k < 5 ? smooth(0.62 + 0.04 * k, 0.8 + 0.02 * k, uu) * (1 - smooth(0.93, 0.99, uu)) : 0, x0 = -1.4 + 0.25 * k, z0 = 1.6 + 0.12 * (k % 2);
        folk.put(X + x0 + (6.6 - x0) * go, 0, z0 + (3.2 - z0) * go + 0.6 * Math.sin(Math.PI * go), 1.5); } folk.end();
      void tr;
    });
  }

  // ---------- 1.11 causation: causes, developments, consequences, and the links that join them ----------
  {
    const X = ST.cause, CW = 4.6, CH = 0.95, colX = c => X + (c - 1) * 6.4, rowY = r => 6.4 - r * 1.2;
    part(root, box(20.6, 8.4, 0.05, 0.02), { pal: 'board', tone: 'faint', name: "Tablero", pos: [X, 3.4, -0.1] });
    const cards = Object.fromEntries(M.CARDS.map(cd => { const g = asm(cd.key, root, { title: cd.name, sub: cd.sub }), mid = cd.col === 1;
      const m = part(g, box(CW, CH, mid ? 0.3 : 0.16, 0.04), { pal: mid ? cd.chain : 'paper', tone: 'mid', name: cd.name, pos: [colX(cd.col), rowY(cd.row), 0.08], ex: [0, 0, 0.6] });
      if (!mid) part(g, box(0.12, CH, 0.18, 0.02), { pal: cd.chain, tone: 'mid', name: cd.name, pos: [colX(cd.col) - CW / 2 + 0.06, rowY(cd.row), 0.1], ex: [0, 0, 0.6] });
      return [cd.key, { cd, m }]; }));
    const lg = asm('links', root, { title: "Causas y efectos", sub: "cada flecha: esto ayudó a provocar aquello" });
    const arrows = M.LINKS.map(([a, b]) => { const A = cards[a].cd, B = cards[b].cd, w = arrow(lg, B.chain === 'red' && A.chain === 'red' ? 'red' : 'blue', { r: 0.035, name: `${A.name} → ${B.name}` });
      [w.userData.arrow.shaft, w.userData.arrow.tip].forEach(m => { m.userData.home = null; });
      const from = A.col === B.col ? V(colX(A.col), rowY(A.row) - CH / 2, 0.3) : V(colX(A.col) + CW / 2, rowY(A.row), 0.3), to = A.col === B.col ? V(colX(B.col), rowY(B.row) + CH / 2, 0.3) : V(colX(B.col) - CW / 2, rowY(B.row), 0.3);
      return { w, from, vec: to.clone().sub(from) }; });
    let c0 = 0;
    labels.push(...M.CARDS.map(cd => mark(cd.name, () => V(colX(cd.col) - CW / 2 + 0.3, rowY(cd.row), 0.32), 'board')),
      mark('causes', () => V(colX(0), 7.3, 0.1), 'axis'), mark('developments', () => V(colX(1), 7.3, 0.1), 'axis'), mark('consequences', () => V(colX(2), 7.3, 0.1), 'axis'));
    ups.push(s => {
      c0 = s.c;
      arrows.forEach(({ w, from, vec }, i) => { const u = M.linkU(s.c, i); setArrow(w, from, vec.clone().multiplyScalar(Math.max(u, 0.001)), u); });
    });
    void c0;
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look || {}); } };
}
