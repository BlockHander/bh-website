// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Paper solids for the plates, the soil profile, the globe, the watershed, the orbit, the mountain range and the
// Pacific; graph paper (the calculus kit) for the temperature profile; a texture triangle drawn on a board.
// Colour code: red for what the page is about (magma, eroding topsoil, the soil sample, the temperature probe, the
// Hadley cells, the divide, Earth's tilted axis, the rising air parcel, warm surface water), blue for water and a
// second quantity (the sea, rain, clay, ozone and oxygen, surface winds, a beam of sunlight, cold upwelling water).
import * as THREE from 'three';
import { graphBoard, rod, setRod, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, liveTube, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { plates: 0, soil: 26, texture: 52, atmos: 80, winds: 106, shed: 132, sun: 160, shadow: 190, enso: 216 };
const D2R = Math.PI / 180;

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
// a thin dashed line between two world points, moved with .set(a, b)
function guide(parent, color = COLOR.axis) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.1, gapSize: 0.07 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); };
  return l;
}
// a mesh placed every frame (never by the explode springs)
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
// fade in and out at the ends of a 0…1 run
const ends = (u, e = 0.08) => Math.min(1, u / e, (1 - u) / e);
// a polygon in the x-y plane (a cross-section), extruded `depth` along z and centred on z = 0
const slab = (pts, depth) => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }).translate(0, 0, -depth / 2); };
// a fixed tube through world points
const tube = (parent, pts, { r = 0.03, pal = 'dark', tone = 'mid', name, closed = false } = {}) =>
  part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), Math.max(pts.length * 3, 16), r, 8, closed), { pal, tone, name });
// a polyline with arc-length lookup: at(u, out) for u in 0…1
function path(pts) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const tot = L.at(-1) || 1;
  return { pts, len: tot, at(u, out) {
    const s = Math.min(Math.max(u, 0), 1) * tot; let i = 1; while (i < L.length - 1 && L[i] < s) i++;
    const k = (s - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return out.copy(pts[i - 1]).lerp(pts[i], k);
  } };
}
// a seeded pseudo-random sequence, so the figure is the same every load
let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const ball = new THREE.SphereGeometry(1, 20, 14);

  // ---------- 4.1 plate tectonics: a mid-ocean ridge on the left, an ocean plate sinking under a continent ----------
  {
    const P = M.PLATE, x0 = ST.plates, D = 3, th = P.thick, xr = x0 + P.ridge, xt = x0 + P.trench, xl = x0 + P.left;
    const c = Math.cos(P.dip * D2R), sn = Math.sin(P.dip * D2R), yT = M.floorY(P.trench - P.ridge);
    const flatLen = P.trench - P.ridge;
    // the top of the right-hand plate, by arc length u from the ridge: flat, then down the slab
    const right = (u, out) => u <= flatLen ? out.set(xr + u, M.floorY(u), 0) : out.set(xt + (u - flatLen) * c, yT - (u - flatLen) * sn, 0);
    const slope = u => u <= flatLen ? Math.atan2(M.floorY(u + 0.01) - M.floorY(u), 0.01) : -P.dip * D2R;
    const top = [], bot = [];
    for (let u = 0.06; u <= flatLen; u += 0.25) { top.push([xr + u, M.floorY(u)]); }
    top.push([xt, yT]); top.push([xt + P.slab * c, yT - P.slab * sn]);
    const s0 = th * (1 - c) / sn;                                    // where the slab's underside meets the flat underside
    bot.push([xt + P.slab * c - th * sn, yT - P.slab * sn - th * c], [xt - th * sn + s0 * c, yT - th]);
    for (let u = flatLen - 0.25; u >= 0.06; u -= 0.25) bot.push([xr + u, M.floorY(u) - th]);
    bot.push([xr + 0.06, M.floorY(0.06) - th]);
    const oc = asm('ocean', root, { title: "해양판", sub: "조밀한 현무암으로, 해령에서 해구까지 운반되어 아래로 내려갑니다" });
    part(oc, slab([...top, ...bot], D), { pal: 'paper', tone: 'mid', name: "해양 암석권", ex: [0, 0, 0] });
    const lp = asm('west', root, { title: "반대편 판", sub: "같은 해령에서 반대 방향으로 움직입니다" });
    const lt = []; for (let u = 0.06; u <= xr - xl + 1e-9; u += 0.2) lt.push([xr - u, M.floorY(u)]);
    lt.push([xl, M.floorY(xr - xl)]);
    part(lp, slab([...lt, ...lt.slice().reverse().map(([x, y]) => [x, y - th])], D), { pal: 'paper', tone: 'mid', name: "해양 암석권", ex: [-1, 0, 0] });
    // the continent: lighter crust riding over the slab, cut away so the melting shows
    const co = asm('cont', root, { title: "대륙판", sub: "두껍고 가벼운 화강암: 부력이 커서 가라앉지 않습니다" });
    const cx1 = x0 + 6.6, yb = -2.4, xe = xt + (yT - yb) * c / sn;
    part(co, slab([[xt + 0.05, yT + 0.02], [xt + 0.9, 0.4], [cx1, 0.4], [cx1, yb], [xe, yb]], D - 0.02), { pal: 'base', tone: 'mid', name: "대륙 지각", mat: shadeMat('base', { opacity: 0.55 }), ex: [0, 1.2, 0] });
    const vx = x0 + 4.4;
    part(co, new THREE.ConeGeometry(0.9, 1.1, 32), { pal: 'paper', tone: 'mid', pos: [vx, 0.95, 0], name: "화산", ex: [0, 1.2, 0] });
    const ma = asm('mantle', root, { title: "연약권", sub: "판 아래의 뜨겁고 천천히 흐르는 상부 맨틀" });
    part(ma, box(cx1 - xl, 4.6, D - 0.1, 0.02), { pal: 'base', tone: 'faint', pos: [(xl + cx1) / 2, -1.4 - 2.3, 0], name: "연약권", mat: shadeMat('base', { opacity: 0.45 }) });
    const sea = asm('sea', root, { title: "바다", sub: "해구에서 가장 깊고 해령 위에서 가장 얕습니다" });
    part(sea, box(xt + 0.8 - xl, 0.05, D, 0.01), { pal: 'blue', tone: 'lo', pos: [(xl + xt + 0.8) / 2, -0.02, 0], name: "해수면", mat: shadeMat('blue', { opacity: 0.4 }) });
    // magnetic stripes: rock records the field as it cools at the ridge, then rides away on both sides
    const stripeGeo = new THREE.BoxGeometry(1, 0.035, D - 0.02), stripes = [];
    const starts = []; { let o = 0; M.STRIPES.forEach((w, i) => { if (i % 2 === 0) starts.push([o, w]); o += w; }); }
    for (const side of [1, -1]) for (let k = 0; k < (side > 0 ? 7 : 3); k++) for (const [o, w] of starts)
      stripes.push({ side, o: o + k * P.stripe, w, m: mover(side > 0 ? oc : lp, stripeGeo, { pal: 'dark', tone: 'mid', name: "자기 줄무늬" }) });
    const Lr = flatLen + P.slab, Ll = xr - xl, q = V();
    ups.push(s => stripes.forEach(S => {
      const L = S.side > 0 ? Lr : Ll, a = Math.max(0, S.o + M.drift(s.c) - P.stripe), b = Math.min(L, S.o + M.drift(s.c) - P.stripe + S.w);
      S.m.visible = b - a > 0.01; if (!S.m.visible) return;
      const u = (a + b) / 2;
      if (S.side > 0) right(u, q); else q.set(xr - u, M.floorY(u), 0);
      S.m.position.set(q.x, q.y + 0.018, 0); S.m.scale.set(b - a, 1, 1); S.m.rotation.z = S.side > 0 ? slope(u) : -slope(u);
    }));
    // magma rising under the ridge, and melt rising off the slab to the volcano
    const rg = asm('ridge', root, { title: "발산 경계", sub: "서로 멀어지는 판 사이로 마그마가 솟아오릅니다: 새로운 해저" });
    const ag = asm('melt', root, { title: "슬래브 위의 용융", sub: "가라앉는 판의 물이 맨틀을 녹입니다: 화산의 마그마" });
    const ys = yT - (vx - xt) * sn / c;
    const rise = [...Array(6)].map((_, i) => ({ m: mover(rg, ball, { pal: 'red', tone: 'hi', name: "마그마" }), i, a: V(xr + 0.25 * Math.sin(i * 2.1), -5.6, 0), b: V(xr, M.floorY(0) + 0.05, 0) }));
    const melt = [...Array(6)].map((_, i) => ({ m: mover(ag, ball, { pal: 'red', tone: 'hi', name: "마그마" }), i, a: V(vx + 0.2 * Math.sin(i * 1.7) - 0.4, ys + 0.1, 0), b: V(vx, 1.45, 0) }));
    part(rg, box(0.08, 0.6, D - 0.02, 0.01), { pal: 'red', tone: 'mid', pos: [xr, M.floorY(0) - 0.32, 0], name: "열곡" });
    ups.push(s => [...rise, ...melt].forEach(R => {
      const u = M.frac(2 * s.c / P.run + R.i / 6);
      R.m.position.copy(R.a).lerp(R.b, u); R.m.scale.setScalar(0.11 * Math.max(0, ends(u, 0.12)));
    }));
    // earthquake foci down the slab
    const qg = asm('quakes', root, { title: "지진 진원", sub: "가라앉는 판을 따라 점점 더 깊어집니다" });
    const foci = [0.5, 1.3, 2.1, 2.9, 3.7].map(d => ({ p: V(xt + d * c - 0.1 * sn, yT - d * sn - 0.1 * c, 0.6) }));
    foci.forEach(F => { F.m = mover(qg, ball, { pal: 'ink', tone: 'hi', name: "지진 진원" }); F.m.position.copy(F.p); });
    ups.push(s => foci.forEach((F, i) => F.m.scale.setScalar(0.04 + 0.12 * M.quake(i, s.c))));
    // which way the plates move
    const mv = asm('motion', root, { title: "판의 운동", sub: `해마다 약 ${M.SPREAD.rate} cm: 손톱이 자라는 속도` });
    setArrow(arrow(mv, 'dark', { name: "판의 운동" }), V(xr - 0.5, 0.5, 0), V(-1.6, 0, 0));
    setArrow(arrow(mv, 'dark', { name: "판의 운동" }), V(xr + 0.5, 0.5, 0), V(1.6, 0, 0));
    setArrow(arrow(mv, 'dark', { name: "판의 운동" }), V(cx1 - 0.3, 1.0, 0), V(-1.1, 0, 0));
    labels.push(mark("중앙 해령", () => V(xr, 1.05, 0), 'board'), mark('trench', () => V(xt - 0.1, yT - 0.35, D / 2), 'tick'),
      mark('volcano', () => V(vx, 1.85, 0)), mark("해양판", () => V(xr + 3, M.floorY(3) - 0.35, D / 2), 'tick'),
      mark("대륙판", () => V(cx1 - 1.0, -0.4, D / 2), 'tick'), mark('asthenosphere', () => V(xl + 1.8, -4.4, D / 2), 'tick'),
      mark('earthquakes', () => V(xt + 3.6 * c + 0.9, yT - 3.6 * sn - 0.2, D / 2), 'tick'), mark("자기 줄무늬", () => V(xr - 1.6, M.floorY(1.6) + 0.35, D / 2), 'tick'));
  }

  // ---------- 4.2 soil formation and erosion: a profile, grass on the left half, bare ground on the right ----------
  {
    const x0 = ST.soil, W = 6, D = 3, cm = 32, y = d => -d / cm;
    const pals = { hO: 'ink', hA: 'dark', hE: 'board', hB: 'base', hC: 'paper', hR: 'dark' };
    M.HORIZONS.forEach((H, i) => {
      const g = asm(H.key, root, { title: H.name, sub: `${H.top}–${H.bot} cm: ${H.what}` });
      part(g, box(W, (H.bot - H.top) / cm, D, 0.02), { pal: pals[H.key], tone: H.key === 'hO' ? 'lo' : 'mid', pos: [x0, (y(H.top) + y(H.bot)) / 2, 0], name: H.name, ex: [0, 0, 0.5 + 0.35 * i] });
      if (H.key === 'hC') for (let k = 0; k < 9; k++) part(g, new THREE.DodecahedronGeometry(0.16 + 0.1 * rand()), { pal: 'dark', tone: 'mid', pos: [x0 - 2.5 + k * 0.62, y(H.top + 8 + 26 * rand()), D / 2 - 0.05], name: "풍화된 암석", ex: [0, 0, 0.5 + 0.35 * i] });
      labels.push(mark(H.name.replace(' horizon', ''), () => V(x0 - W / 2 - 0.35, (y(H.top) + y(H.bot)) / 2, D / 2), 'tick'));
    });
    const gr = asm('grass', root, { title: "식물 피복", sub: "뿌리가 토양을 붙잡고, 잎이 빗방울의 충격을 줄입니다" });
    const blade = new THREE.ConeGeometry(0.07, 0.5, 8).translate(0, 0.25, 0);
    for (let k = 0; k < 36; k++) part(gr, blade, { pal: 'paper', tone: 'mid', pos: [x0 - 2.85 + 2.7 * rand(), 0, -1.35 + 2.7 * rand()], name: "풀" });
    // rain over the whole block; on the grassed half it soaks in, on the bare half it runs off with the topsoil
    const rn = asm('rain', root, { title: "비", sub: "스며들거나 흘러내리는 물" });
    const drop = new THREE.CapsuleGeometry(0.035, 0.14, 4, 8);
    const drops = [...Array(14)].map((_, i) => ({ m: mover(rn, drop, { pal: 'blue', tone: 'hi', name: "빗방울" }), x: x0 - 2.8 + 5.6 * rand(), z: -1.3 + 2.6 * rand(), ph: i / 14 }));
    const inf = asm('infil', root, { title: "침투와 용탈", sub: "물이 녹은 광물과 점토를 B층으로 실어 나릅니다" });
    const seep = [...Array(6)].map((_, i) => ({ m: mover(inf, ball, { pal: 'blue', tone: 'hi', name: "스며드는 물" }), x: x0 - 2.6 + 0.45 * i, ph: i / 6 }));
    const er = asm('erosion', root, { title: "침식", sub: `유출수가 실어 가는 표토: 맨땅에서 해마다 약 ${M.EROSION.bare} t/ha` });
    const grain = new THREE.BoxGeometry(0.1, 0.07, 0.1);
    const st = asm('stream', root, { title: "개울", sub: "침식된 토양이 퇴적물로 쌓이는 곳" });
    part(st, box(1.3, 0.3, D, 0.02), { pal: 'blue', tone: 'lo', pos: [x0 + W / 2 + 0.65, -0.55, 0], name: "하천", mat: shadeMat('blue', { opacity: 0.7 }) });
    const grains = [...Array(12)].map((_, i) => {
      const z = -1.2 + 2.4 * rand(), x = x0 + 0.3 + 2.5 * rand();
      return { m: mover(er, grain, { pal: 'red', tone: 'hi', name: "표토" }), ph: i / 12,
        p: path([V(x, 0.04, z), V(x0 + W / 2 + 0.02, 0.04, z), V(x0 + W / 2 + 0.45, -0.38, z), V(x0 + W / 2 + 0.65, -0.4, z + 1.2)]) };
    });
    ups.push(s => {
      const u0 = s.c / M.SOIL.run;
      drops.forEach(d => { const u = M.frac(u0 * 2 + d.ph); d.m.position.set(d.x, 2.8 * (1 - u) + 0.05, d.z); d.m.visible = u < 0.98; });
      seep.forEach(d => { const u = M.frac(u0 + d.ph); d.m.position.set(d.x, y(5 + 50 * u), D / 2 + 0.04); d.m.scale.setScalar(0.08 * Math.max(0, ends(u, 0.15))); });
      grains.forEach(g => { const u = M.frac(u0 + g.ph); g.p.at(u, g.m.position); g.m.scale.setScalar(Math.max(0, ends(u, 0.1))); g.m.rotation.set(5 * u, 3 * u, 0); });
    });
    labels.push(mark("풀 피복", () => V(x0 - 1.5, 0.95, 0), 'board'), mark("맨땅", () => V(x0 + 1.5, 0.95, 0), 'board'),
      mark('stream', () => V(x0 + W / 2 + 0.7, -0.95, D / 2), 'tick'));
  }

  // ---------- 4.3 soil texture: the USDA triangle, a sample moving through it, and its settling jar ----------
  {
    const x0 = ST.texture, s = 0.075, ox = x0 - 6.2, oy = -3.4, h = Math.sqrt(3) / 2;
    const T = (sand, clay, z = 0) => V(ox + (100 - sand - clay + clay / 2) * s, oy + clay * h * s, z);
    const tri = asm('triangle', root, { title: "토성 삼각도", sub: "모든 토양은 하나의 점입니다: 모래, 미사, 점토의 백분율을 합하면 100입니다" });
    part(tri, slab([[0, 0], [100 * s, 0], [50 * s, 100 * h * s]], 0.05).translate(ox, oy, -0.04), { pal: 'board', tone: 'faint', name: "토성 삼각도" });
    const grid = [];
    for (let p = 10; p < 100; p += 10) grid.push(...T(100 - p, p, 0.003).toArray(), ...T(0, p, 0.003).toArray(),      // clay p: horizontal
      ...T(p, 0, 0.003).toArray(), ...T(p, 100 - p, 0.003).toArray(),                                                     // sand p: parallel to the right side
      ...T(100 - p, 0, 0.003).toArray(), ...T(0, 100 - p, 0.003).toArray());                                              // silt p: parallel to the left side
    lines(tri, grid, COLOR.grid);
    for (const [a, b] of [[[100, 0], [0, 0]], [[0, 0], [0, 100]], [[0, 100], [100, 0]]]) setRod(rod(tri, { r: 0.03, pal: 'ink', tone: 'hi', name: "변" }), T(...a, 0.02), T(...b, 0.02));
    const cl = asm('classes', root, { title: "토성 등급", sub: "USDA의 열두 가지 이름이며, 각각 삼각도의 한 영역입니다" });
    for (const [a, b] of M.TEX_LINES) setRod(rod(cl, { r: 0.017, pal: 'dark', tone: 'mid', name: "등급 경계" }), T(...a, 0.02), T(...b, 0.02));
    labels.push(...M.TEX_NAMES.map(([n, sa, c]) => mark(n, () => T(sa, c, 0.05), 'tick')),
      ...[20, 40, 60, 80].flatMap(p => [mark(`${p}`, () => T(100 - p, p).add(V(-0.3, 0, 0)), 'tick'), mark(`${p}`, () => T(0, 100 - p).add(V(0.35, 0.05, 0)), 'tick'), mark(`${p}`, () => T(p, 0).add(V(-0.1, -0.3, 0)), 'tick')]),
      mark("점토 %", () => T(50, 50).add(V(-1.3, 0.3, 0)), 'axis'), mark("미사 %", () => T(0, 50).add(V(1.2, 0.3, 0)), 'axis'), mark("모래 %", () => T(50, 0).add(V(0, -0.75, 0)), 'axis'));
    // the sample and the three readings: clay straight left, silt up to the right side, sand down to the base
    const sg = asm('sample', root, { title: "토양 시료", sub: "점토는 가로로, 미사는 오른쪽 위로, 모래는 밑변 쪽 아래로 읽습니다" });
    const pt = mover(sg, new THREE.SphereGeometry(0.13, 24, 16), { pal: 'red', tone: 'hi', name: "예시" });
    const rc = rod(sg, { r: 0.016, pal: 'red', name: "점토 값" }), rs = rod(sg, { r: 0.016, pal: 'red', name: "미사 값" }), rd = rod(sg, { r: 0.016, pal: 'red', name: "모래 값" });
    // the jar: layers settle by grain size, sand at the bottom, then silt, then clay
    const jx = x0 + 4.6, jy = -3.4, JH = 4.2, JR = 0.9;
    const jar = asm('jar', root, { title: "침강 용기", sub: "물에 흔든 토양: 가장 큰 알갱이가 먼저 가라앉습니다" });
    part(jar, cyl(JR + 0.06, JH + 0.6, 40), { pal: 'paper', tone: 'lo', pos: [jx, jy + (JH + 0.6) / 2, 0], name: "병", mat: shadeMat('paper', { opacity: 0.25 }) });
    const layer = (key, title, pal) => mover(asm(key, root, { title, sub: "높이는 시료에서 차지하는 비율입니다" }), cyl(JR, 1, 40), { pal, tone: 'mid', name: title });
    const L = [layer('sandL', "모래층", 'dark'), layer('siltL', "미사층", 'base'), layer('clayL', "점토층", 'blue')];
    let cur = M.sample(0);
    ups.push(st => {
      cur = M.sample(st.c); const [sa, si, c] = cur, p = T(sa, c, 0.07);
      pt.position.copy(p);
      setRod(rc, p, T(100 - c, c, 0.06)); setRod(rs, p, T(0, 100 - si, 0.06)); setRod(rd, p, T(sa, 0, 0.06));
      let y0 = jy + 0.05; [sa, si, c].forEach((v, i) => { const hh = Math.max(v / 100 * JH, 0.001); L[i].scale.set(1, hh, 1); L[i].position.set(jx, y0 + hh / 2, 0); y0 += hh; });
    });
    const r = () => M.pctRound(cur);
    labels.push(
      { cls: 'tick', html: '', at: () => V(jx + JR + 1.1, jy + 0.05 + cur[0] / 200 * JH, 0), text: () => `모래 ${r()[0]}%` },
      { cls: 'tick', html: '', at: () => V(jx + JR + 1.1, jy + 0.05 + (cur[0] + cur[1] / 2) / 100 * JH, 0), text: () => `미사 ${r()[1]}%` },
      { cls: 'tick', html: '', at: () => V(jx + JR + 1.1, jy + 0.05 + (cur[0] + cur[1] + cur[2] / 2) / 100 * JH, 0), text: () => `점토 ${r()[2]}%` },
      { cls: 'mark', html: '', at: () => T(cur[0], cur[2]).add(V(0, 0.4, 0.1)), text: () => M.texture(...r()) });
  }

  // ---------- 4.4 the atmosphere: temperature against altitude, layer by layer; and what dry air is made of ----------
  {
    const x0 = ST.atmos;
    const B = graphBoard(root, { at: [x0 - 2.6, -4.3, 0], x: [-100, 100], y: [0, M.ATM.top], unit: [0.04, 0.07], grid: [20, 10], ticks: [50, 20] });
    M.LAYERS.forEach((Ly, i) => {
      const g = asm(Ly.key, root, { title: Ly.name, sub: `${Ly.lo}–${Ly.hi} km: 온도 ${Ly.trend}` });
      const a = B.P(-100, Ly.lo, 0.004), b = B.P(100, Ly.hi, 0.004);
      part(g, new THREE.BoxGeometry(b.x - a.x, b.y - a.y, 0.01), { pal: i % 2 ? 'base' : 'board', tone: 'faint', pos: [(a.x + b.x) / 2, (a.y + b.y) / 2, 0.004], name: Ly.name, mat: shadeMat(i % 2 ? 'base' : 'board', { opacity: 0.6 }) });
      labels.push(mark(Ly.name.toLowerCase(), () => B.P(100, (Ly.lo + Ly.hi) / 2).add(V(1.3, 0, 0)), 'tick'));
    });
    const oz = asm('ozone', root, { title: "오존층", sub: `${M.OZONE.lo}–${M.OZONE.hi} km: O₃가 자외선을 흡수하여 성층권을 데웁니다` });
    { const a = B.P(-100, M.OZONE.lo, 0.01), b = B.P(100, M.OZONE.hi, 0.01);
      part(oz, new THREE.BoxGeometry(b.x - a.x, b.y - a.y, 0.012), { pal: 'blue', tone: 'faint', pos: [(a.x + b.x) / 2, (a.y + b.y) / 2, 0.01], name: "오존층", mat: shadeMat('blue', { opacity: 0.3 }) }); }
    const tg = asm('tcurve', root, { title: "온도 분포", sub: "미국 표준 대기(1976)" });
    const n = 240, geo = liveTube(n, 0.04, 10), pts = [];
    for (let i = 0; i <= n; i++) { const z = M.ATM.top * i / n; pts.push(B.P(M.tempAt(z), z, 0.04)); }
    geo.update(pts); part(tg, geo, { pal: 'ink', tone: 'hi', name: "온도" });
    const pg = asm('probe', root, { title: "기상 관측 기구의 측정값", sub: "그 고도의 온도" });
    const pr = mover(pg, new THREE.SphereGeometry(0.13, 24, 16), { pal: 'red', tone: 'hi', name: "탐침" });
    const gh = guide(root), gv = guide(root);
    labels.push(...B.tickLabels({ xName: "온도(°C)", yName: "고도(km)" }), mark("오존층", () => B.P(-60, (M.OZONE.lo + M.OZONE.hi) / 2, 0.05), 'tick'));
    ups.push(s => {
      const z = M.altitude(s.c), t = M.tempAt(z), p = B.P(t, z, 0.08);
      pr.position.copy(p); gh.set(B.P(-100, z, 0.03), p); gv.set(B.P(t, 0, 0.03), p);
    });
    // dry air, one ball per percent
    const cx = x0 + 4.6, cy = -2.2, d = 0.3, kinds = [['n2', "질소, N₂", 'paper', 78], ['o2', "산소, O₂", 'blue', 21], ['ar', "아르곤과 나머지", 'dark', 1]];
    let k = 0;
    for (const [key, title, pal, nn] of kinds) {
      const g = asm(key, root, { title, sub: `${key === 'ar' ? M.AIR[2][2] + "% 아르곤, 그다음 CO₂ 약 " + M.CO2_PPM + ' ppm' : M.AIR[key === 'n2' ? 0 : 1][2] + "건조 공기의 %"}` });
      for (let j = 0; j < nn; j++, k++) part(g, new THREE.SphereGeometry(0.12, 14, 10), { pal, tone: 'mid', pos: [cx + (k % 10) * d, cy + Math.floor(k / 10) * d, 0], name: title, ex: [0, 0, key === 'n2' ? 0 : 1] });
    }
    labels.push(mark("건조 공기: 공 하나가 1%", () => V(cx + 1.35, cy + 3.3, 0), 'board'));
  }

  // ---------- 4.5 global wind patterns: three cells a hemisphere, and the surface winds they drive ----------
  {
    const x0 = ST.winds, R = 3, C = V(x0, 0, 0);
    const gl = asm('globe', root, { title: "지구", sub: "적도에서 가장 많이 가열되며 동쪽으로 회전합니다" });
    part(gl, new THREE.SphereGeometry(R, 64, 40), { pal: 'paper', tone: 'mid', pos: C.toArray(), name: "지구" });
    for (const lat of [0, 30, -30, 60, -60]) part(gl, new THREE.TorusGeometry(R * Math.cos(lat * D2R) + 0.005, lat ? 0.01 : 0.018, 6, 96).rotateX(Math.PI / 2), { pal: 'dark', tone: lat ? 'faint' : 'lo', pos: [x0, R * Math.sin(lat * D2R), 0], name: lat ? `${Math.abs(lat)}° ${lat > 0 ? 'N' : 'S'}` : "적도" });
    part(gl, cyl(0.03, 2 * R + 1.2, 12), { pal: 'ink', tone: 'mid', pos: C.toArray(), name: "축" });
    // the cells, drawn on the right-hand edge with their height exaggerated
    const at = (lat, z, out = V()) => { const r = R + 0.15 + 1.05 * z; return out.set(x0 + r * Math.cos(lat * D2R), r * Math.sin(lat * D2R), 0); };
    const meta = { hadley: "따뜻한 공기가 적도에서 올라가 30° 부근에서 내려갑니다", ferrel: "나머지 둘 사이에서 움직입니다: 30°에서 내려가고 60°에서 올라갑니다", polar: "찬 공기는 극에서 가라앉고 60° 부근에서 상승한다" };
    const toks = [];
    for (const cell of M.CELLS) {
      const [key, name] = cell, g = asm(key, root, { title: name, sub: meta[key] }), red = key === 'hadley';
      for (const south of [false, true]) {
        const pts = []; for (let i = 0; i < 48; i++) pts.push(at(...M.cellPoint(cell, i / 48, south)));
        tube(g, pts, { r: 0.022, pal: red ? 'red' : 'dark', tone: red ? 'mid' : 'lo', name, closed: true });
        for (let j = 0; j < M.WIND.perLoop; j++) toks.push({ cell, south, j, m: mover(g, new THREE.SphereGeometry(0.12, 16, 12), { pal: red ? 'red' : 'ink', tone: 'hi', name: "공기 덩어리" }) });
      }
    }
    ups.push(s => toks.forEach(T => at(...M.cellPoint(T.cell, M.frac(s.c / M.WIND.run + T.j / M.WIND.perLoop), T.south), T.m.position)));
    // surface winds on the near face, turned by the Coriolis effect: right in the north, left in the south
    for (const w of M.SURFACE) {
      const g = asm(w.key, root, { title: w.name, sub: `${w.from}–${w.to}° N, ${w.blow} 방향으로 분다. 남반구는 대칭이다` });
      for (const sgn of [1, -1]) for (const lon of [-38, -12]) {
        const ph = sgn * (w.from + w.to) / 2 * D2R, la = lon * D2R, rr = R + 0.12;
        const p = V(rr * Math.cos(ph) * Math.sin(la), rr * Math.sin(ph), rr * Math.cos(ph) * Math.cos(la)).add(C);
        const east = V(Math.cos(la), 0, -Math.sin(la)), north = V(-Math.sin(ph) * Math.sin(la), Math.cos(ph), -Math.sin(ph) * Math.cos(la));
        const v = east.multiplyScalar(w.dir[0]).add(north.multiplyScalar(w.dir[1] * sgn)).multiplyScalar(w.key === 'easterlies' ? 0.75 : 1.1);
        setArrow(arrow(g, 'blue', { r: 0.035, head: 0.22, headR: 0.1, name: w.name }), p.clone().addScaledVector(v, -0.5), v);
      }
      labels.push(mark(w.name.toLowerCase(), () => V(x0 - R - 0.2, R * Math.sin((w.from + w.to) / 2 * D2R) + 0.1, 1.2), 'tick'));
    }
    labels.push(mark("상승 공기, 많은 비", () => at(0, 1.25).add(V(2.0, 0, 0)), 'tick'), mark("30° N: 하강하는 건조한 공기, 사막", () => at(30, 1.2).add(V(2.6, 0.2, 0)), 'tick'),
      mark("60° N: 상승 공기, 비", () => at(60, 1.25).add(V(2.0, 0.5, 0)), 'tick'), mark('equator', () => V(x0 - R + 0.6, -0.35, 1.2), 'tick'),
      mark("높이를 과장함", () => V(x0 + R + 1.4, -R - 1.2, 0), 'tick'));
  }

  // ---------- 4.6 watersheds: a valley between two divides, rain draining to one outlet ----------
  {
    const x0 = ST.shed, S = M.SHED, base = -0.8;
    const g = new THREE.BoxGeometry(2 * S.halfW, 1, 2 * S.halfL, 84, 1, 60), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) > 0 ? M.height(p.getX(i), p.getZ(i)) : base);
    g.translate(x0, 0, 0); g.computeVertexNormals();
    const land = asm('land', root, { title: "토지", sub: "모든 비탈은 물을 가장 낮은 곳으로 내려보낸다" });
    part(land, g, { pal: 'paper', tone: 'lo', name: "육지" });
    const W = (x, z, lift = 0.04) => V(x0 + x, M.height(x, z) + lift, z);
    const sm = asm('streamS', root, { title: "하천", sub: "유출수를 모아 배출구로 나른다" });
    const zs = []; for (let z = -S.halfL; z <= S.halfL + 1e-9; z += 0.25) zs.push(z);
    tube(sm, zs.map(z => W(0, z, 0.03)), { r: 0.07, pal: 'blue', tone: 'hi', name: "하천" });
    part(sm, box(2.4, 0.28, 1.2, 0.04), { pal: 'blue', tone: 'mid', pos: [x0, -0.12, S.halfL + 0.6], name: "배출구의 호수" });
    const dv = asm('divide', root, { title: "분수계", sub: "능선: 양쪽에 내리는 비가 서로 다른 배출구로 흘러간다" });
    for (const sx of [-1, 1]) tube(dv, zs.map(z => W(sx * S.X, z, 0.05)), { r: 0.05, pal: 'red', tone: 'hi', name: "분수령" });
    // raindrops: fall, then follow the steepest way down
    const inG = asm('inside', root, { title: "분수계 안쪽에 내리는 비", sub: "전부 이 배출구에 도달한다" });
    const outG = asm('outside', root, { title: "분수령 너머에 내리는 비", sub: "다음 유역으로 흘러간다" });
    const dh = (x, z) => [(M.height(x + 0.01, z) - M.height(x - 0.01, z)) / 0.02, (M.height(x, z + 0.01) - M.height(x, z - 0.01)) / 0.02];
    const drops = [];
    for (let i = 0; i < S.drops; i++) {
      let x = -4 + 8 * (i + 0.5) / S.drops + 0.15 * (rand() - 0.5), z = -2.6 + 4.2 * rand();
      const pts = [V(x0 + x, 3.6, z)], inside = Math.abs(x) < S.X;
      for (let k = 0; k < 600; k++) {
        pts.push(W(x, z, 0.08));
        if (inside && Math.abs(x) < 0.07) { for (let zz = z + 0.25; zz < S.halfL + 0.6; zz += 0.25) pts.push(zz < S.halfL ? W(0, zz, 0.1) : V(x0, 0.08, zz)); break; }
        if (Math.abs(x) > S.halfW - 0.05 || z > S.halfL - 0.05) break;
        const [gx, gz] = dh(x, z), n = Math.hypot(gx, gz) || 1; x -= 0.05 * gx / n; z -= 0.05 * gz / n;
      }
      drops.push({ p: path(pts), ph: rand(), m: mover(inside ? inG : outG, new THREE.SphereGeometry(0.09, 14, 10), { pal: 'blue', tone: 'hi', name: "빗방울" }) });
    }
    ups.push(s => drops.forEach(D => { const u = M.frac(s.c / S.run + D.ph); D.p.at(u, D.m.position); D.m.scale.setScalar(Math.max(0, ends(u, 0.06))); }));
    labels.push(mark('divide', () => W(-S.X, -S.halfL + 0.2, 0.5), 'board'), mark('divide', () => W(S.X, -S.halfL + 0.2, 0.5), 'board'),
      mark('stream', () => W(0.5, 0.6, 0.3), 'tick'), mark('outlet', () => V(x0 + 1.5, 0.15, S.halfL + 0.8), 'tick'),
      mark("다음 유역", () => W(-S.halfW + 0.4, 1.2, 0.4), 'tick'), mark("다음 유역", () => W(S.halfW - 0.4, 1.2, 0.4), 'tick'));
  }

  // ---------- 4.7 solar radiation and the seasons: the tilted Earth around its orbit, and a noon beam at 40° N ----------
  {
    const x0 = ST.sun, R = M.SUN.R, eps = M.TILT * D2R;
    const sg = asm('sunS', root, { title: "태양", sub: `대기 상층에 정면으로 ${M.SOLAR} W/m²가 도달한다` });
    part(sg, new THREE.SphereGeometry(1.1, 40, 28), { pal: 'paper', tone: 'hi', pos: [x0, 0, 0], name: "태양" });
    const og = asm('orbit', root, { title: "지구의 공전 궤도", sub: `거의 원형이다: 태양으로부터 ${M.ORBIT.peri}에서 ${M.ORBIT.aph}백만 km` });
    part(og, new THREE.TorusGeometry(R, 0.015, 6, 160).rotateX(Math.PI / 2), { pal: 'dark', tone: 'faint', pos: [x0, 0, 0], name: "궤도" });
    const posAt = (day, out = V()) => { const t = Math.PI + 2 * Math.PI * (day - 172) / 365.25; return out.set(x0 + R * Math.cos(t), 0, -R * Math.sin(t)); };
    const eg = asm('earth', root, { title: "지구", sub: "자전축은 우주에서 항상 같은 방향을 가리킨다" });
    const earth = new THREE.Group(); eg.add(earth); earth.rotation.z = -eps;
    const er = 0.8;
    part(earth, new THREE.SphereGeometry(er, 40, 28), { pal: 'paper', tone: 'mid', name: "지구" });
    for (const lat of [0, M.TILT, -M.TILT, 90 - M.TILT, M.TILT - 90]) part(earth, new THREE.TorusGeometry(er * Math.cos(lat * D2R) + 0.004, lat ? 0.007 : 0.012, 6, 64).rotateX(Math.PI / 2), { pal: 'dark', tone: lat ? 'faint' : 'lo', pos: [0, er * Math.sin(lat * D2R), 0], name: lat ? (Math.abs(lat) < 45 ? "회귀선" : "극권") : "적도" });
    earth.children.forEach(m => { m.userData.home = null; });
    const ag = asm('axis', root, { title: "기울어진 자전축", sub: `수직에서 ${M.TILT}° 기울었다: 태양 쪽으로 기운 반구가 여름이다` });
    const ax = mover(ag, cyl(0.03, 2.5, 12), { pal: 'red', tone: 'hi', name: "축" });
    const sub = mover(ag, new THREE.SphereGeometry(0.09, 16, 12), { pal: 'red', tone: 'hi', name: "태양이 바로 위에 있다" });
    const rg = asm('rays', root, { title: "햇빛", sub: "평행한 광선으로 도달한다" });
    const rays = [-0.35, 0, 0.35].map(() => arrow(rg, 'dark', { r: 0.02, head: 0.2, headR: 0.07, name: "햇빛" }));
    for (const [d, n] of [[172, "하지"], [355.5, "동지"], [79.5, "춘분"], [265.5, "추분"]]) labels.push(mark(n, () => posAt(d).add(V(0, -1.35, 0)), 'tick'));
    // the inset: a beam of sunlight 1 m across at noon at 40° N, and the patch of ground it lights
    const ix = x0 + 10.4, iy = -1.6;
    const gg = asm('ground', root, { title: "40° N의 지면", sub: "태양이 낮아질수록 빛줄기가 비추는 면적이 커진다" });
    part(gg, box(4.4, 0.16, 1.6, 0.02), { pal: 'base', tone: 'lo', pos: [ix, iy - 0.08, 0], name: "땅" });
    const bm = asm('beam', root, { title: "햇빛 한 줄기", sub: "일 년 내내 날마다 같은 에너지" });
    const beam = mover(bm, new THREE.BoxGeometry(0.8, 3.6, 1.0), { pal: 'blue', tone: 'lo', name: "보", mat: shadeMat('blue', { opacity: 0.35 }) });
    const pa = asm('patch', root, { title: "비춰진 면적", sub: "면적 ∝ 1 / sin(태양 고도): 면적이 커질수록 m²당 에너지는 줄어든다" });
    const patch = mover(pa, new THREE.BoxGeometry(1, 0.03, 1.0), { pal: 'blue', tone: 'hi', name: "비춰진 지면" });
    labels.push(mark("40° N에서의 정오", () => V(ix, iy + 3.4, 0), 'board'));
    const sHat = V(), up = V(), q = V();
    ups.push(s => {
      const day = M.dayOf(s.c), P = posAt(day), dec = M.decl(day);
      earth.position.copy(P);
      up.set(Math.sin(eps), Math.cos(eps), 0); ax.position.copy(P); ax.quaternion.setFromUnitVectors(V(0, 1, 0), up);
      sHat.set(x0, 0, 0).sub(P).normalize();
      sub.position.copy(P).addScaledVector(sHat, er + 0.02);
      rays.forEach((a, k) => { q.set(-sHat.z, 0, sHat.x).multiplyScalar(k * 0.35 - 0.35); setArrow(a, V(x0, 0, 0).addScaledVector(sHat, -1.5).add(q), sHat.clone().multiplyScalar(-(R - 2.7))); });
      const e = M.noonElev(M.SUN.lat, dec) * D2R, dir = V(Math.cos(e), -Math.sin(e), 0);
      beam.position.set(ix, iy, 0).addScaledVector(dir, -1.8); beam.quaternion.setFromUnitVectors(V(0, 1, 0), dir.clone().negate());
      patch.scale.set(0.8 / Math.sin(e), 1, 1); patch.position.set(ix, iy + 0.02, 0);
    });
  }

  // ---------- 4.8 geography and climate: moist air from the ocean crossing a mountain range ----------
  {
    const x0 = ST.shadow, D = 3, Hh = M.RAIN.half;
    const oc = asm('sea2', root, { title: "바다", sub: "공기 중 수분의 근원" });
    part(oc, box(Hh - 3, 0.5, D, 0.02), { pal: 'blue', tone: 'lo', pos: [x0 - (Hh + 3) / 2, -0.25, 0], name: "바다" });
    const mt = asm('range', root, { title: "산맥", sub: `높이 ${M.RAIN.peak} km, 탁월풍을 가로지른다` });
    const prof = [[-3, -0.5]]; for (let x = -3; x <= 3.001; x += 0.1) prof.push([x, M.ground(x)]);
    prof.push([Hh, 0], [Hh, -0.5]);
    part(mt, slab(prof.map(([x, y]) => [x0 + x, y]), D), { pal: 'paper', tone: 'mid', name: "산" });
    const fo = asm('forest', root, { title: "바람받이 쪽 숲", sub: "습한 쪽" });
    for (let i = 0; i < 9; i++) { const x = -2.7 + 0.28 * i, z = -1.1 + 2.2 * rand(); part(fo, new THREE.ConeGeometry(0.2, 0.55, 12), { pal: 'paper', tone: 'mid', pos: [x0 + x, M.ground(x) + 0.25, z], name: "나무" }); }
    const cg = asm('cloud', root, { title: "구름", sub: `${M.RAIN.base} km 위에서 생긴다. 그곳에서 상승한 공기가 이슬점까지 식는다` });
    const xb = -3 * (1 - (M.RAIN.base / M.RAIN.peak) ** (1 / 1.15));             // where the slope reaches cloud base
    for (let i = 0; i < 8; i++) { const x = xb + (0 - xb) * i / 7; part(cg, new THREE.SphereGeometry(0.42 + 0.12 * rand(), 20, 14), { pal: 'paper', tone: 'lo', pos: [x0 + x, M.parcelY(x) + 0.45, -0.6 + 1.2 * rand()], name: "구름" }); }
    const rg = asm('rainR', root, { title: "비", sub: "상승하는 공기에서 응결해 나온 수증기" });
    const drop = new THREE.CapsuleGeometry(0.03, 0.12, 4, 8);
    const rain = [...Array(12)].map((_, i) => { const x = xb - 0.4 + (0.4 - xb) * rand(); return { x, z: -1 + 2 * rand(), top: M.parcelY(x) + 0.2, ph: i / 12, m: mover(rg, drop, { pal: 'blue', tone: 'hi', name: "빗방울" }) }; });
    const pg = asm('parcel', root, { title: "공기 덩어리", sub: "상승하면서 팽창하고 식으며, 하강하면서 압축되고 따뜻해진다" });
    const pts = []; for (let u = 0; u <= 1.0001; u += 0.01) { const x = M.parcelX(u); pts.push(V(x0 + x, M.parcelY(x), 1.2)); }
    tube(pg, pts, { r: 0.015, pal: 'dark', tone: 'faint', name: "경로" });
    const parcels = [0, 1, 2].map(k => ({ k, m: mover(pg, ball, { pal: 'red', tone: 'hi', name: "공기 덩어리" }) }));
    let lead = 0;
    ups.push(s => {
      parcels.forEach(P => { const u = M.frac(s.c / M.RAIN.run + P.k / 3), x = M.parcelX(u); if (!P.k) lead = u; P.m.position.set(x0 + x, M.parcelY(x), 1.2); P.m.scale.setScalar(0.2 * (1 + 0.08 * (M.parcelY(x) - 0.3)) * Math.max(0, ends(u, 0.05))); });
      rain.forEach(r => { const u = M.frac(3 * s.c / M.RAIN.run + r.ph), y = r.top - (r.top - M.ground(r.x)) * u; r.m.position.set(x0 + r.x, y, r.z); r.m.visible = u < 0.97; });
    });
    labels.push(mark("바람받이: 습함", () => V(x0 - 2.6, 2.6, 0), 'board'), mark("바람그늘: 비그늘", () => V(x0 + 3.6, 1.6, 0), 'board'),
      mark('ocean', () => V(x0 - Hh + 0.8, -0.8, D / 2), 'tick'), mark("건조한 평원, 사막", () => V(x0 + 4.6, -0.8, D / 2), 'tick'), mark("탁월풍 →", () => V(x0 - Hh + 1.3, 1.0, 1.2), 'tick'),
      { cls: 'vec red', html: '', at: () => { const x = M.parcelX(lead); return V(x0 + x, M.parcelY(x) + 0.6, 1.2); }, text: () => `${Math.round(M.parcelT(M.parcelX(lead)))} °C` });
  }

  // ---------- 4.9 El Niño and La Niña: the equatorial Pacific in section, west on the left ----------
  {
    const x0 = ST.enso, E = M.ENSO, Wd = E.halfW, D = 3, depth = 4.5;
    const cold = asm('cold', root, { title: "차가운 심층수", sub: "수온약층 아래: 차갑고 영양소가 풍부하다" });
    part(cold, box(2 * Wd, depth, D, 0.02), { pal: 'blue', tone: 'lo', pos: [x0, -depth / 2, 0], name: "찬물", mat: shadeMat('blue', { opacity: 0.25 }) });
    const wg = asm('warm', root, { title: "따뜻한 표층수", sub: "무역풍에 의해 서쪽에 쌓인다" });
    const wgeo = new THREE.BoxGeometry(2 * Wd - 0.02, 1, D + 0.02, 60, 1, 1), wp = wgeo.attributes.position, wTop = Float32Array.from({ length: wp.count }, (_, i) => wp.getY(i) > 0 ? 1 : 0);
    wgeo.translate(x0, 0, 0);
    const warm = part(wg, wgeo, { pal: 'red', tone: 'mid', name: "따뜻한 물", mat: shadeMat('red', { opacity: 0.5 }) });
    warm.userData.home = null;
    const tc = asm('thermocline', root, { title: "수온약층", sub: `경계: 평년에는 서쪽에서 약 ${M.WEST_M} m, 동쪽에서 ${M.EAST_M} m 깊이이다` });
    const tn = 60, tgeo = liveTube(tn, 0.035, 8), tpts = Array.from({ length: tn + 1 }, () => V());
    mover(tc, tgeo, { pal: 'ink', tone: 'hi', name: "수온약층" });
    const asia = asm('asia', root, { title: "인도네시아와 오스트레일리아", sub: "평년에는 습하고, 엘니뇨 때는 가뭄이 든다" });
    part(asia, box(1.2, depth + 0.9, D, 0.03), { pal: 'paper', tone: 'mid', pos: [x0 - Wd - 0.6, -depth / 2 + 0.45, 0], name: "인도네시아" });
    const am = asm('samerica', root, { title: "페루와 에콰도르", sub: "평년에는 건조하고, 엘니뇨 때는 홍수가 난다" });
    part(am, box(1.4, depth + 1.1, D, 0.03), { pal: 'paper', tone: 'mid', pos: [x0 + Wd + 0.7, -depth / 2 + 0.55, 0], name: "남아메리카" });
    part(am, new THREE.ConeGeometry(0.75, 1.4, 4).rotateY(Math.PI / 4), { pal: 'paper', tone: 'mid', pos: [x0 + Wd + 0.7, 1.7, 0], name: "안데스산맥" });
    const tw = asm('tradesE', root, { title: "무역풍", sub: "적도를 따라 동에서 서로 분다" });
    const tws = [3.5, 0.5, -2.5].map(() => arrow(tw, 'dark', { r: 0.045, head: 0.3, headR: 0.13, name: "무역풍" }));
    const uw = asm('upwell', root, { title: "용승", sub: "차갑고 영양소가 풍부한 물이 남아메리카 앞바다에서 끌려 올라온다: 풍부한 어장" });
    const ups1 = [4.2, 4.9, 5.6].map(() => arrow(uw, 'blue', { r: 0.04, head: 0.26, headR: 0.11, name: "용승" }));
    const st = asm('storms', root, { title: "폭풍과 비", sub: "가장 따뜻한 물 위에서 일어난다: 엘니뇨 때는 동쪽으로 옮겨 간다" });
    const cloud = new THREE.Group(); st.add(cloud);
    for (let i = 0; i < 5; i++) { const m = part(cloud, new THREE.SphereGeometry(0.42 + 0.1 * (i % 2), 18, 12), { pal: 'paper', tone: 'lo', pos: [-1 + 0.5 * i, 2.3 + 0.15 * (i % 2), -0.4 + 0.2 * i], name: "폭풍 구름" }); m.userData.home = null; }
    const rdrop = new THREE.CapsuleGeometry(0.03, 0.12, 4, 8);
    const rain = [...Array(8)].map((_, i) => ({ dx: -1 + 0.28 * i, z: -0.5 + 0.13 * i, ph: i / 8, m: mover(st, rdrop, { pal: 'blue', tone: 'hi', name: "빗방울" }) }));
    let e = 0;
    ups.push(s => {
      e = M.enso(s.c);
      for (let i = 0; i < wp.count; i++) { const x = wp.getX(i) - x0; wp.setY(i, wTop[i] ? 0 : -M.thermo(x, e)); }
      wp.needsUpdate = true; wgeo.computeVertexNormals(); wgeo.computeBoundingSphere();
      for (let i = 0; i <= tn; i++) { const x = -Wd + 2 * Wd * i / tn; tpts[i].set(x0 + x, -M.thermo(x, e), D / 2 + 0.03); }
      tgeo.update(tpts);
      const w = M.trades(e);
      tws.forEach((a, k) => setArrow(a, V(x0 + [3.5, 0.5, -2.5][k], 0.55, 0.6), V(-1.9 * w, 0, 0)));
      ups1.forEach((a, k) => setArrow(a, V(x0 + [4.2, 4.9, 5.6][k], -3.4, D / 2 + 0.05), V(0, 2.8 * Math.max(w, 0.05) / 1.85, 0)));
      const cx = Math.max(-5, -3.5 + 3.5 * e);
      cloud.position.set(x0 + cx, 0, 0);
      rain.forEach(r => { const u = M.frac(4 * s.c / E.run + r.ph); r.m.position.set(x0 + cx + r.dx, 1.95 - 1.9 * u, r.z); r.m.visible = u < 0.97; });
    });
    labels.push(mark('west', () => V(x0 - Wd + 0.6, -depth - 0.4, D / 2), 'tick'), mark('east', () => V(x0 + Wd - 0.6, -depth - 0.4, D / 2), 'tick'),
      mark("인도네시아", () => V(x0 - Wd - 0.6, 0.9, D / 2), 'tick'), mark("페루", () => V(x0 + Wd + 0.7, 2.7, D / 2), 'tick'),
      mark('thermocline', () => V(x0 - 2, -M.thermo(-2, e) - 0.35, D / 2), 'tick'), mark("무역풍", () => V(x0 + 2, 1.0, 0.6), 'tick'),
      mark('upwelling', () => V(x0 + 3.4, -2.2, D / 2), 'tick'),
      { cls: 'board', html: '', at: () => V(x0, 3.6, 0), text: () => M.phase(M.anomaly(e)) === 'neutral' ? 'neutral' : M.phase(M.anomaly(e)) });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
