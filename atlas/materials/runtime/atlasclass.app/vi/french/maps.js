// US history kit: maps as paper relief, and the few small solids the periods share (ships, armies, people, buildings).
// Every chapter of US history draws with these, so the figures read as one book.
//
// A map is a board of hex tiles lying in the xz plane (north toward −z, the camera above), its land raised a little
// above the sea. Tiles are the map's unit: a territory, a front line, a migration are sets of tiles raised and coloured,
// so who holds what can change tile by tile over time. Tiles of one height and colour read as one solid; the ink edge
// appears only where heights differ, so a raised territory is outlined on its own. Colour code, the same in every
// chapter: red is what the page is about (the power expanding, the side whose moves the page follows, the change);
// blue is the second party (the rival, the other side); dark the third (a neutral, a power standing aside); paper the
// rest of the land. A world.js states what red and blue mean on its pages.
//
// Data: history/geo.js (tools/geo.mjs), every tile tagged with its US state (postal code) and country.
import * as THREE from 'three';
import { part, box, cyl, lines, shadeMat, liveTube, TONE, V } from './engine/parts.js';
import { MAPS } from './geo.js';
import { COLOR } from './engine/colors.js';

export { V };
const TAU = 2 * Math.PI, M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), P3 = V(), S3 = V();
const HEX = (() => { const g = new THREE.CylinderGeometry(1, 1, 1, 6); g.translate(0, 0.5, 0); return g; })();   // a corner toward ±z (pointy-top), base at y = 0

// even–odd point in polygon, on [lon, lat] pairs: for the regions a page draws by hand (a colony's claim, a purchase,
// a front at a date)
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}

// the map `key` (geo.js: na, east, atlantic, europe, pacific, world), or a map itself (maps-world.js and maps-europe.js pass
// their own geo file's), centred at `at`, `width` world units across.
// Returns { tiles, P, layer, flush, route, growRoute, pin, size }:
//   tiles  [{ i, lon, lat, x, z, state, country, nb }] (state: 'VA' or null; nb: the indices of its neighbours)
//   P(lon, lat, y = 0)  the world point on the land's top (y above it), for labels, pins and tokens
//   layer(parent, opts) a set of tiles raised and coloured over the land, set per frame (below)
//   flush()  after the frame's layer.set calls: the land under raised tiles is left out (call it last in update)
// Land is one InstancedMesh (pal 'paper' unless given), tone 'mid' so the coast is inked. Sea is a board under it, ruled
// with the graticule every `graticule` degrees (as graph paper is), so open water reads as water. crop: [lon0, lon1, lat0, lat1].
export function hexMap(parent, key, { at = [0, 0, 0], width = 20, h = 0.3, pal = 'paper', tone = 'mid', name = "Đất liền", sea = true, graticule = 5, crop } = {}) {
  const m = typeof key === 'string' ? MAPS[key] : key, k = width / ((m.lon[1] - m.lon[0]) * Math.cos(m.ref * Math.PI / 180));   // world units per degree of latitude
  const cosR = Math.cos(m.ref * Math.PI / 180), lonC = (m.lon[0] + m.lon[1]) / 2, latC = (m.lat[0] + m.lat[1]) / 2;
  const dLat = m.s * Math.sqrt(3) / 2, dLon = m.s / cosR, R = m.s * k / Math.sqrt(3);   // tile spacing; R: centre to corner
  const X = lon => at[0] + (lon - lonC) * cosR * k, Z = lat => at[2] - (lat - latC) * k;
  const tiles = [], grid = new Map();
  m.cells.forEach((row, r) => {
    let c = 0;
    for (const tok of row.split(' ')) {
      const [a, n] = tok.split('.');
      if (a !== '') for (let j = 0; j < +n; j++) {
        const lon = m.lon[0] + (c + j + (r & 1) / 2) * dLon, lat = m.lat[1] - r * dLat;
        if (crop && !(lon >= crop[0] && lon <= crop[1] && lat >= crop[2] && lat <= crop[3])) continue;
        const [state, country] = m.regions[+a].split('|');
        const t = { i: tiles.length, lon: lon > 180 ? lon - 360 : lon, lat, x: X(lon), z: Z(lat), state: state || null, country, r, c: c + j, nb: [] };
        grid.set(r * 10000 + c + j, t.i); tiles.push(t);
      }
      c += +n;
    }
  });
  // neighbours on the offset rows: same row ±1; rows above and below at c and c ∓ 1 (by row parity)
  for (const t of tiles) {
    const o = t.r & 1 ? [0, 1] : [-1, 0];
    for (const [dr, dc] of [[0, -1], [0, 1], [-1, o[0]], [-1, o[1]], [1, o[0]], [1, o[1]]]) { const n = grid.get((t.r + dr) * 10000 + t.c + dc); if (n !== undefined) t.nb.push(n); }
  }
  const g = new THREE.Group(); parent.add(g);
  const x0 = Math.min(...tiles.map(t => t.x)) - R, x1 = Math.max(...tiles.map(t => t.x)) + R, z0 = Math.min(...tiles.map(t => t.z)) - R, z1 = Math.max(...tiles.map(t => t.z)) + R;
  const sphere = new THREE.Sphere(V((x0 + x1) / 2, 0, (z0 + z1) / 2), Math.hypot(x1 - x0, z1 - z0) / 2 + 1);
  if (sea) {
    // a grey wash (the dark paper, mostly clear) so white land stands off it from any side
    part(g, box(x1 - x0 + 0.6, 0.06, z1 - z0 + 0.6, 0.02), { pal: 'dark', tone: 'faint', name: "Biển", pos: [(x0 + x1) / 2, at[1] - 0.03, (z0 + z1) / 2], mat: shadeMat('dark', { opacity: 0.16 }) });
    const seg = [], y = at[1] + 0.004;
    const gs = graticule;
    if (gs) {
      for (let l = Math.ceil(m.lon[0] / gs) * gs; l <= m.lon[1]; l += gs) if (X(l) > x0 && X(l) < x1) seg.push(X(l), y, z0, X(l), y, z1);
      for (let l = Math.ceil(m.lat[0] / gs) * gs; l <= m.lat[1]; l += gs) if (Z(l) > z0 && Z(l) < z1) seg.push(x0, y, Z(l), x1, y, Z(l));
      lines(g, seg, COLOR.grid);
    }
  }
  const inst = (pal, tone, nm, n) => {
    const im = new THREE.InstancedMesh(HEX, shadeMat(pal), n);
    im.userData = { tone: TONE[tone], baseTone: TONE[tone], part: nm, home: null, ex: V() };
    im.boundingSphere = sphere.clone(); im.count = 0; g.add(im); return im;   // culled by the map's sphere when off screen
  };
  const put = (im, n, t, y0, hh, s = 1) => { P3.set(t.x, at[1] + y0, t.z); S3.set(R * s * 1.012, Math.max(hh, 1e-3), R * s * 1.012);   // a hair over, so no cracks where three meet
    M4.compose(P3, Q0, S3); im.setMatrixAt(n, M4); };
  const land = inst(pal, tone, name, tiles.length);
  const cover = new Uint8Array(tiles.length), layers = [];
  let dirty = true;
  function flush() {
    for (const L of layers) if (L.changed || L.vis !== L.mesh.visible) { dirty = true; L.changed = false; L.vis = L.mesh.visible; }
    if (!dirty) return;
    cover.fill(0);
    for (const L of layers) if (L.mesh.visible) for (let j = 0; j < L.full.length; j++) if (L.full[j]) cover[L.idx[j]] = 1;
    let n = 0;
    for (const t of tiles) if (!cover[t.i]) put(land, n++, t, 0, h);
    land.count = n; land.instanceMatrix.needsUpdate = true; dirty = false;
  }
  // layer: the tiles `where(tile)` holds for, drawn in `pal` when raised. set(fn): fn(tile) → u ≥ 0 per tile (0: not
  // shown, the land shows instead; u > 0: raised to h + lift·u). all(u): every tile of the layer the same. The layer's
  // mesh is one part (name), so the layer lights and picks as one; give it its own assembly to make it hoverable.
  // inset: tiles drawn a little smaller, so a layer over a layer shows its tiles (a fragmented hold, scattered towns).
  // grow: below u = grow a tile spreads out from its centre over the land (which stays under it until it is full size),
  // so a tile ramped in from 0 grows in rather than switching colour in one frame. 0 for layers whose u is a data height.
  function layer(parent, { where = () => true, pal: lp = 'red', tone: lt = 'mid', name: ln = "Lãnh thổ", lift = 0.12, inset = 1, grow = 0.35 } = {}) {
    const idx = tiles.filter(where).map(t => t.i), on = new Uint8Array(idx.length), full = new Uint8Array(idx.length), us = new Float32Array(idx.length), slot = new Int32Array(idx.length).fill(-1);
    const mesh = inst(lp, lt, ln, Math.max(idx.length, 1));
    if (parent !== g) { g.remove(mesh); parent.add(mesh); }
    const L = { mesh, idx, on, full, changed: true, tiles: idx.map(i => tiles[i]) };
    const size = u => { if (!grow || u >= grow) return inset; const x = u / grow; return inset * x * x * (3 - 2 * x); };
    // only tiles whose height or slot changed are rewritten, and the buffer is sent to the GPU only if any were
    L.set = fn => {
      let n = 0, any = false;
      for (let j = 0; j < idx.length; j++) {
        const t = tiles[idx[j]], u = Math.max(0, fn(t) || 0), o = u > 1e-3 ? 1 : 0, f = o && u >= grow ? 1 : 0;
        if (f !== full[j]) L.changed = true;   // the land under it changes only when it is covered or uncovered
        if (o) { if (!on[j] || slot[j] !== n || Math.abs(us[j] - u) > 1e-5) { put(mesh, n, t, 0, h + lift * u, size(u)); any = true; } slot[j] = n++; }
        on[j] = o; full[j] = f; us[j] = u;
      }
      if (mesh.count !== n) any = true;
      mesh.count = n; if (any) mesh.instanceMatrix.needsUpdate = true;
      return L;
    };
    L.all = u => L.set(() => u);
    L.count = () => on.reduce((a, b) => a + b, 0);
    layers.push(L);
    return L;
  }
  // longitudes wrap into the map's range, so Hawaii is −158 or 202 on the pacific map alike
  const P = (lon, lat, y = 0) => V(X(lon < m.lon[0] ? lon + 360 : lon > m.lon[1] + 1 ? lon - 360 : lon), at[1] + h + y, Z(lat));
  // a route through [lon, lat] points (a voyage, a march, a trail, a river): a smooth curve on the map, lifted by `lift`,
  // bowed up by `arc` (fraction of its length) for crossings by sea. route() is fixed; growRoute() is drawn to u ∈ [0, 1].
  const curveOf = (pts, lift, arc) => {
    const raw = pts.map(([lo, la]) => P(lo, la, lift)), c0 = new THREE.CatmullRomCurve3(raw, false, 'centripetal'), L = c0.getLength();
    if (!arc) return c0;
    return new THREE.CatmullRomCurve3(Array.from({ length: 49 }, (_, i) => c0.getPointAt(i / 48).add(V(0, arc * L * Math.sin(Math.PI * i / 48), 0))), false, 'centripetal');
  };
  function route(parent, pts, { pal: rp = 'ink', tone: rt = 'hi', r = 0.04, lift = 0.02, arc = 0, name: rn = "Tuyến đường" } = {}) {
    const c = curveOf(pts, lift, arc), mesh = part(parent, new THREE.TubeGeometry(c, Math.max(pts.length * 12, 48), r, 8), { pal: rp, tone: rt, name: rn });
    mesh.at = u => c.getPointAt(Math.min(Math.max(u, 0), 1)); mesh.curve = c;
    return mesh;
  }
  function growRoute(parent, pts, { pal: rp = 'red', tone: rt = 'hi', r = 0.045, lift = 0.02, arc = 0, name: rn = "Tuyến đường", n = 96 } = {}) {
    const c = curveOf(pts, lift, arc), geo = liveTube(n, r, 8), mesh = part(parent, geo, { pal: rp, tone: rt, name: rn });
    mesh.userData.home = null;
    const q = Array.from({ length: n + 1 }, () => V());
    mesh.at = u => c.getPointAt(Math.min(Math.max(u, 0), 1)); mesh.curve = c;
    mesh.set = (u, u0 = 0) => {
      mesh.visible = u - u0 > 0.004;
      if (!mesh.visible) return;
      for (let i = 0; i <= n; i++) q[i].copy(c.getPointAt(Math.min(Math.max(u0 + (u - u0) * i / n, 0), 1)));   // clamped: float steps past 1 throw
      geo.update(q);
    };
    mesh.visible = false;   // nothing drawn until the first set(u)
    return mesh;
  }
  // a pin: a post with a round head, at a place (a city, a battle, a fort)
  function pin(parent, lon, lat, { pal: pp = 'ink', tone: pt = 'hi', name: pn = "Địa điểm", s = 1, ex = [0, 0.6, 0] } = {}) {
    const p = P(lon, lat), gp = new THREE.Group(); gp.position.copy(p); parent.add(gp);
    part(gp, cyl(0.025 * s, 0.34 * s, 8), { pal: 'dark', tone: 'mid', name: pn, pos: [0, 0.17 * s, 0], ex });
    part(gp, new THREE.SphereGeometry(0.085 * s, 16, 10), { pal: pp, tone: pt, name: pn, pos: [0, 0.36 * s, 0], ex });
    gp.top = () => p.clone().add(V(0, 0.36 * s, 0));
    return gp;
  }
  // the tile nearest a place
  const near = (lon, lat) => { let b = null, d = Infinity; for (const t of tiles) { const e = (t.lon - lon) ** 2 + (t.lat - lat) ** 2; if (e < d) { d = e; b = t; } } return b; };
  // distance (degrees, roughly) from a tile to a place: for spreads that move out from a point
  const deg = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);
  flush();
  return { group: g, tiles, P, layer, flush, route, growRoute, pin, near, deg, R, h, k, land, bounds: { x0, x1, z0, z1 } };
}

// ---------- small solids the periods share. Each is a Group with named parts, standing on y = 0, facing +x ----------

// a sailing ship: hull, deck, masts and sails. s: scale (1 ≈ a tile or two on the na map). sails: 1–3 masts.
export function ship(parent, { pal = 'paper', sail = 'paper', name = "Tàu", s = 1, masts = 2, tone = 'mid' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const hull = new THREE.Shape([[-0.5, 0.12], [0.62, 0.12], [0.42, -0.1], [-0.42, -0.1]].map(([x, y]) => new THREE.Vector2(x * s, y * s)));
  const hg = new THREE.ExtrudeGeometry(hull, { depth: 0.26 * s, bevelEnabled: false }); hg.translate(0, 0.1 * s, -0.13 * s);
  part(g, hg, { pal, tone, name, ex: [0, -0.2, 0] });
  for (let i = 0; i < masts; i++) {
    const x = (masts === 1 ? 0 : -0.25 + 0.5 * i / (masts - 1)) * s;
    part(g, cyl(0.016 * s, 0.7 * s, 8), { pal: 'dark', tone: 'mid', name, pos: [x, 0.55 * s, 0] });
    part(g, box(0.035 * s, 0.38 * s, 0.32 * s, 0.01), { pal: sail, tone: 'hi', name, pos: [x + 0.03 * s, 0.6 * s, 0], ex: [0, 0.3, 0] });
  }
  return g;
}
// an army: a block of troops with a flag; pal is the side's colour
export function army(parent, { pal = 'red', name = "Quân đội", s = 1, tone = 'mid' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(0.5 * s, 0.22 * s, 0.32 * s, 0.03), { pal, tone, name, pos: [0, 0.11 * s, 0] });
  part(g, cyl(0.014 * s, 0.5 * s, 6), { pal: 'dark', tone: 'mid', name, pos: [-0.18 * s, 0.47 * s, 0] });
  part(g, box(0.22 * s, 0.13 * s, 0.012 * s, 0.004), { pal, tone: 'hi', name, pos: [-0.07 * s, 0.64 * s, 0], ex: [0, 0.3, 0] });
  return g;
}
// a person, as a game piece: a body and a head
export function pawn(parent, { pal = 'paper', name = "Người", s = 1, tone = 'mid' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.09 * s, 0.26 * s, 20, 0.05 * s), { pal, tone, name, pos: [0, 0.13 * s, 0] });
  part(g, new THREE.SphereGeometry(0.07 * s, 16, 12), { pal, tone, name, pos: [0, 0.33 * s, 0] });
  return g;
}
// many people at once (a crowd, a population, a migration): put(x, y, z, s) between begin() and end().
export function crowd(parent, n, { pal = 'paper', tone = 'lo', name = "Người", o = [0, 0, 0], r = 8 } = {}) {
  const geo = (() => {   // one merged pawn
    const b = new THREE.CylinderGeometry(0.05, 0.09, 0.26, 12); b.translate(0, 0.13, 0);
    const hd = new THREE.SphereGeometry(0.07, 12, 8); hd.translate(0, 0.33, 0);
    const pos = [...b.toNonIndexed().attributes.position.array, ...hd.toNonIndexed().attributes.position.array];
    const nor = [...b.toNonIndexed().attributes.normal.array, ...hd.toNonIndexed().attributes.normal.array];
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); gg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return gg;
  })();
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => { if (k >= n || s < 1e-3) return; P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a building: walls and a pitched roof (a house, a church, a hall); w × d footprint, walls h high
export function house(parent, { pal = 'paper', roof = 'base', name = "Công trình", w = 0.5, d = 0.4, h = 0.32, tone = 'mid', ex = [0, 0.3, 0] } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(w, h, d, 0.01), { pal, tone, name, pos: [0, h / 2, 0] });
  const tri = new THREE.Shape([new THREE.Vector2(-w / 2 - 0.03, 0), new THREE.Vector2(w / 2 + 0.03, 0), new THREE.Vector2(0, w * 0.42)]);
  const rg = new THREE.ExtrudeGeometry(tri, { depth: d + 0.06, bevelEnabled: false }); rg.translate(0, h, -d / 2 - 0.03);
  part(g, rg, { pal: roof, tone, name, ex });
  return g;
}
// a factory: a long shed with a saw-tooth roof and a chimney
export function factory(parent, { pal = 'paper', name = "Nhà máy", s = 1, teeth = 3, tone = 'mid' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const w = 0.32 * teeth * s, d = 0.6 * s, h = 0.3 * s;
  part(g, box(w, h, d, 0.01), { pal, tone, name, pos: [0, h / 2, 0] });
  for (let i = 0; i < teeth; i++) {
    const tri = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0.32 * s, 0), new THREE.Vector2(0.32 * s, 0.2 * s)]);
    const rg = new THREE.ExtrudeGeometry(tri, { depth: d, bevelEnabled: false }); rg.translate(-w / 2 + 0.32 * s * i, h, -d / 2);
    part(g, rg, { pal: 'base', tone, name, ex: [0, 0.25, 0] });
  }
  part(g, cyl(0.06 * s, 0.8 * s, 16), { pal: 'dark', tone, name, pos: [w / 2 - 0.12 * s, 0.4 * s, -d / 4], ex: [0, 0.4, 0] });
  return g;
}

// ---------- a timeline: a strip of paper along x with a tick per `step` years ----------
// X(year) → the world point on it; spans(…) and marks are the page's own. Labels: tickLabels() for the years.
export function timeline(parent, { at = [0, 0, 0], from, to, width = 16, step = 10, label = step, name = "Dòng thời gian" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const u = width / (to - from), X = (y, lift = 0) => V(at[0] + (y - (from + to) / 2) * u, at[1] + 0.06 + lift, at[2]);
  part(g, box(width + 0.4, 0.06, 0.5, 0.02), { pal: 'board', tone: 'faint', name, pos: [at[0], at[1] + 0.03, at[2]] });
  for (let y = Math.ceil(from / step) * step; y <= to; y += step) part(g, box(0.02, 0.03, y % label ? 0.14 : 0.26, 0.004), { pal: 'dark', tone: 'faint', name, pos: [X(y).x, at[1] + 0.07, at[2] - 0.1] });
  const tickLabels = () => { const out = []; for (let y = Math.ceil(from / label) * label; y <= to; y += label) out.push({ cls: 'tick', html: `${y}`, at: () => X(y).add(V(0.12, 0, 0.42)) }); return out; };
  // a bar over [a, b] (a war, an administration, an era), raised so it reads over the strip
  const span = (a, b, { pal = 'red', name: sn = "Khoảng", row = 0, h = 0.1, tone = 'mid' } = {}) =>
    part(g, box(Math.max((b - a) * u, 0.06), h, 0.16, 0.02), { pal, tone, name: sn, pos: [(X(a).x + X(b).x) / 2, at[1] + 0.06 + h / 2, at[2] - 0.05 + row * 0.2] });
  return { group: g, X, u, span, tickLabels };
}
