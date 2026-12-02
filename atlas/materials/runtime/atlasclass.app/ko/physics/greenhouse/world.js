// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Bodies are paper and ink solids; radiation is arrows and travelling beads; spectra and balances are graph paper from
// the kit. Colour code: red is the Sun's short-wave radiation and what a hot body sends out (sunlight in and
// scattered, the hot sphere's power, the absorbed share); blue is long-wave infrared (what the Earth, the air and a
// cool body emit, and a second curve). Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, liveTube, TONE } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { body: 0, sb: 26, planck: 52, albedo: 80, solar: 110, balance: 142, absorb: 170, atmos: 200, enhanced: 228 };

const { smooth, frac } = M;
const TAU = 2 * Math.PI;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const glassMat = (pal = 'paper', opacity = 0.18) => { const m = shadeMat(pal, { opacity }).clone(); m.side = THREE.DoubleSide; m.depthWrite = false; return m; };
// a fade at both ends of a run u ∈ [0, 1]
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const ball = new THREE.SphereGeometry(1, 28, 18);
const bead = (parent, r, pal, name, tone = 'mid') => { const m = part(parent, ball, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; return m; };
// an atom ball in the molecules kit's colours (C ink, O red, N blue); physics has no molecules.js of its own
const atom = (parent, el, pos) => { const m = part(parent, ball, { pal: { C: 'ink', O: 'red', N: 'blue' }[el], tone: 'mid', name: { C: "탄소 원자", O: "산소 원자", N: "질소 원자" }[el], pos }); m.scale.setScalar({ C: 0.34, O: 0.32, N: 0.33 }[el]); return m; };
const fx = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

// many copies of one small solid (photons, molecules): put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'mid', name, o = [0, 0, 0], r = 5 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// dashed line between two world points (levels, guides)
function dashes(parent, a, b, n = 24, color = COLOR.mid) {
  const out = [];
  for (let k = 0; k < n; k++) out.push(...a.clone().lerp(b, k / n).toArray(), ...a.clone().lerp(b, (k + 0.55) / n).toArray());
  return lines(parent, out, color);
}
// a thermometer standing at (x, y0, z): returns set(h) that raises its red column to height h (world units)
function thermometer(g, x, y0, z, len, name = "온도계") {
  part(g, cyl(0.075, len, 16), { tone: 'lo', name, mat: glassMat('paper', 0.35), pos: [x, y0 + len / 2, z] });
  part(g, new THREE.SphereGeometry(0.13, 20, 14), { pal: 'red', tone: 'mid', name, pos: [x, y0, z] });
  const col = part(g, cyl(0.04, 1, 12).translate(0, 0.5, 0), { pal: 'red', tone: 'mid', name, pos: [x, y0, z] });
  col.userData.home = null;
  return h => { col.scale.y = Math.max(0.1 + h, 0.1); };
}
// a photon as a short wave packet travelling along a line: set(from, dir, u, amp) puts its middle at from + dir·u
function packet(parent, pal, name, { n = 48, len = 1.8, waves = 4, r = 0.035 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V()), side = V();
  m.set = (mid, dir, amp = 0.22) => {
    const d = dir.clone().normalize(); side.set(-d.y, d.x, 0);
    for (let i = 0; i <= n; i++) {
      const s = i / n - 0.5, env = Math.sin(Math.PI * (s + 0.5));
      pts[i].copy(mid).addScaledVector(d, s * len).addScaledVector(side, amp * env * Math.sin(TAU * waves * s));
    }
    geo.update(pts);
  };
  return m;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V();
  let cur = 0;     // the clock, for live labels
  ups.push(s => { cur = s.c; });

  // ---------- B.2 a black body: a cavity whose hole swallows every ray, and glows ----------
  {
    const X = ST.body, W = 6.0, H = 4.0, D = 2.6, x0 = X - 2.6, yc = 0;
    const cg = asm('cavity', root, { title: "작은 구멍이 있는 빈 공간", sub: "흑체에 가장 가까운 것" });
    part(cg, box(W, H, D, 0.05), { tone: 'mid', name: "빈 공간의 벽", mat: glassMat('ink', 0.22), pos: [x0 + W / 2, yc, 0] });
    part(cg, new THREE.TorusGeometry(0.32, 0.06, 10, 32).rotateY(Math.PI / 2), { pal: 'base', tone: 'hi', name: "구멍", pos: [x0, yc + 0.4, 0] });
    // the ray's path inside: in through the hole, six bounces, each keeping half of what arrives
    const P = [[x0 - 3.2, yc + 2.2], [x0, yc + 0.4], [x0 + W, yc - 1.3], [x0 + 3.6, yc + H / 2], [x0 + 1.4, yc - H / 2], [x0 + W, yc + 0.9], [x0 + 2.4, yc + H / 2], [x0, yc - 1.2]].map(([x, y]) => V(x, y, 0.2));
    const rg = asm('ray', root, { title: "갇힌 빛줄기", sub: `튕길 때마다 절반이 흡수됩니다. ${M.CAV.bounces} 뒤에는 1/${1 / M.CAV_LEFT}이 남습니다` });
    P.slice(0, -1).forEach((a, i) => setRod(rod(rg, { r: 0.018, pal: 'dark', tone: 'lo', name: "빛줄기의 경로" }), a, P[i + 1]));
    const ph = bead(rg, 0.16, 'red', "빛", 'hi');
    const seg = P.slice(1).map((p, i) => p.distanceTo(P[i])), tot = seg.reduce((a, b) => a + b);
    const eg = asm('glow', root, { title: "구멍이 내보내는 것", sub: "흑체 복사, 온도만으로 정해집니다" });
    const out = [-0.5, -0.25, 0, 0.25, 0.5].map(() => arrow(eg, 'blue', { r: 0.035, head: 0.2, headR: 0.1, name: "구멍에서 나오는 복사" }));
    labels.push(mark('hole', () => V(x0 - 0.2, yc + 1.05, 0)),
      mark("흑체: 모두 흡수하고 반사하지 않음", () => V(x0 + W / 2, yc + H / 2 + 0.6, 0), 'board'),
      live(() => V(x0 + W / 2, yc - H / 2 - 0.55, 0), () => { const k = Math.min(Math.floor(lapsAt(cur)), M.CAV.bounces); return `광선에 남은 양: 1/${2 ** k}`; }));
    // how many walls the ray has struck so far this run
    let lapsAt = () => 0;
    ups.push(s => {
      const u = frac(s.c / M.CAV.run), w = smooth(0.04, 0.82, u) * tot;
      let acc = 0, k = 0;
      while (k < seg.length - 1 && acc + seg[k] < w) acc += seg[k++];
      ph.position.copy(P[k]).lerp(P[k + 1], Math.min((w - acc) / seg[k], 1));
      const hits = Math.max(k - 1 + ((w - acc) / seg[k] >= 1 ? 1 : 0), 0);
      lapsAt = () => hits;
      ph.scale.setScalar(0.17 * Math.sqrt(M.CAV.keep ** hits) * ends(u, 0.04) + 1e-3);
      ph.visible = u < 0.9;
      // the hole glows outward all the while, gently
      const g = 0.9 + 0.25 * Math.sin(TAU * u * 2);
      out.forEach((a, i) => { const t = -0.5 + i * 0.25, d = tmp2.set(-Math.cos(t + 1.0), -Math.sin(t + 1.0), 0); setArrow(a, tmp.set(x0 - 0.15, yc + 0.4, 0.1).addScaledVector(d, 0.35), d.multiplyScalar(g * 1.3)); });
    });
  }

  // ---------- B.2 Stefan–Boltzmann: a black sphere warmed from 300 K to 600 K; its power goes as T⁴ ----------
  {
    const X = ST.sb, sx = X - 5.4;
    const bg = asm('sphere', root, { title: `검은 구, 반지름 ${(M.BALL.r * 100).toFixed(1)} cm`, sub: "300 K와 600 K 사이에서 가열하고 식힙니다" });
    part(bg, ball.clone().scale(1.0, 1.0, 1.0), { pal: 'ink', tone: 'mid', name: "검은 구", pos: [sx, 0, 0] });
    const pg = asm('rays', root, { title: "방출하는 전력", sub: "P = σAT⁴: T가 두 배면 일률은 열여섯 배" });
    const dirs = Array.from({ length: 12 }, (_, i) => V(Math.cos(i * TAU / 12), Math.sin(i * TAU / 12), 0));
    const ra = dirs.map(() => arrow(pg, 'red', { r: 0.04, head: 0.22, headR: 0.11, name: "방출 전력" }));
    const B = graphBoard(root, { at: [X - 2.4, -2.2, 0], x: [0, 700], y: [0, 8000], unit: [0.011, 0.0005], grid: [50, 500], ticks: [100, 2000] });
    const lg = asm('t4', root, { title: "온도에 따른 단위 넓이당 일률", sub: "σT⁴: 점점 가팔라집니다" });
    curve(B, lg, T => M.power(T), 0, 700, { r: 0.035, pal: 'red', name: "σT⁴" });
    const nd = dot(lg, { r: 0.12, pal: 'red', name: "지금의 구" });
    const nr = rod(lg, { r: 0.02, pal: 'dark', tone: 'lo', name: "기온" });
    labels.push(...B.tickLabels({ xName: "<i>T</i> (K)", yName: "<i>P</i>/<i>A</i> (W/m²)", skipY: [8000] }),
      live(() => V(sx, -1.6, 0), () => `${M.ballT(cur).toFixed(0)} K`, 'board'),
      live(() => V(sx, 2.3, 0), () => `<i>P</i> = ${M.power(M.ballT(cur), M.BALL_A).toFixed(0)} W`));
    ups.push(s => {
      const T = M.ballT(s.c), k = (T / M.BALL.hi) ** 4;
      dirs.forEach((d, i) => setArrow(ra[i], tmp.set(sx, 0, 0).addScaledVector(d, 1.05), tmp2.copy(d).multiplyScalar(0.25 + 1.6 * k)));
      putAt(B, nd, T, M.power(T), 0.1); setRod(nr, B.P(T, 0, 0.05), B.P(T, M.power(T), 0.05));
    });
  }

  // ---------- B.2 Wien: black-body spectra; the peak slides to shorter wavelength as T rises ----------
  {
    const X = ST.planck;
    const B = graphBoard(root, { at: [X - 4.6, -2.0, 0], x: [0, M.PL.xmax], y: [0, 1.1], unit: [3.6, 3.4], grid: [0.1, 0.1], ticks: [0.5, 0.2] });
    const vg = asm('visible', root, { title: "가시광선", sub: "0.38 µm에서 0.75 µm" });
    region(B, vg, { pal: 'blue', opacity: 0.14, name: "가시광선 영역" }).set(() => 0, () => 1.1, M.VIS[0], M.VIS[1]);
    const fg = asm('fixed', root, { title: "4000 K, 5000 K, 6000 K의 흑체", sub: "더 뜨거우면 모든 파장에서 더 많고 정점은 더 왼쪽" });
    for (const T of M.PL.fixed) curve(B, fg, l => M.plRel(l, T), 0.05, M.PL.xmax, { r: 0.022, pal: 'dark', tone: 'lo', name: `${T} K` });
    const lg = asm('live', root, { title: "온도 T의 흑체", sub: "λmax T = 2.9 × 10⁻³ m K" });
    const lc = liveCurve(B, lg, { pal: 'red', r: 0.04, n: 200, name: "T에서의 스펙트럼" });
    const pg = asm('peak', root, { title: "최대 파장", sub: "λmax = b/T" });
    const pd = dot(pg, { r: 0.11, pal: 'red', name: "봉우리" }), pr = rod(pg, { r: 0.02, pal: 'red', tone: 'mid', name: "λmax" });
    labels.push(...B.tickLabels({ xName: "λ (µm)", yName: "단위 λ당 세기", skipY: [0] }),
      mark('visible', () => B.P(0.565, 1.04)),
      ...M.PL.fixed.map(T => mark(`${T} K`, () => B.P(M.lmax(T) * 1e6 + 0.5, M.plRel(M.lmax(T) * 1e6, T) + 0.03), 'tick')),
      live(() => { const T = M.plT(cur), l = M.lmax(T) * 1e6; return B.P(l, 0).add(V(0.15, -0.55, 0)); }, () => `λ<sub>max</sub> = ${(M.lmax(M.plT(cur)) * 1e9).toFixed(0)} nm`, "vec red"),
      live(() => B.P(1.9, 0.92), () => `<i>T</i> = ${M.plT(cur).toFixed(0)} K`, "vec red"));
    ups.push(s => {
      const T = M.plT(s.c), l = M.lmax(T) * 1e6;
      lc.set(x => M.plRel(x, T), 0.05, M.PL.xmax);
      putAt(B, pd, l, M.plRel(l, T), 0.1); setRod(pr, B.P(l, 0, 0.05), B.P(l, M.plRel(l, T), 0.05));
    });
  }

  // ---------- B.2 albedo (sunlight on four surfaces) and emissivity (a black and a grey body at one temperature) ----------
  {
    const X = ST.albedo, tw = 2.0, gap = 0.5, y0 = -2.2, x0 = X - 7.6, nb = 20, top = 2.6;
    const tiles = M.SURF.map((S, k) => {
      const cx = x0 + k * (tw + gap) + tw / 2;
      const g = asm(S.key, root, { title: `${S.name[0].toUpperCase()}${S.name.slice(1)}`, sub: `알베도 ${S.a.toFixed(2)}: ${(100 * S.a).toFixed(0)}% 산란` });
      part(g, box(tw, 0.3, 1.6, 0.04), { pal: ['paper', 'base', 'dark', 'ink'][k], tone: 'mid', name: S.name, pos: [cx, y0, 0] });
      // the absorbed share, as a bar under the tile
      const h = 1.4 * (1 - S.a);
      part(g, box(0.5, Math.max(h, 0.02), 0.5, 0.02), { pal: 'red', tone: 'mid', name: "흡수된 비율", pos: [cx, y0 - 0.25 - h / 2, 0.9] });
      return { S, cx, g, n: Math.round(S.a * nb) };
    });
    const lg = asm('light', root, { title: "각 표면에 닿는 햇빛", sub: "네 표면 모두에 같은 빛이 닿습니다" });
    const sw = swarm(lg, new THREE.SphereGeometry(0.08, 12, 8), nb * tiles.length, { pal: 'red', tone: 'hi', name: "햇빛", o: [X - 3, 0, 0], r: 7 });
    // emissivity: a black and a grey body at the same 400 K
    const ex = X + 4.6;
    const bodies = [['black', 'ink', 1.0, 0.9], ['grey', 'dark', M.EM.e, -1.7]].map(([key, pal, e, y]) => {
      const g = asm(key, root, { title: key === 'black' ? `${M.EM.T} K의 흑체` : `${M.EM.T} K의 회색체`, sub: `방출률 ${e.toFixed(2)}` });
      part(g, ball, { pal, tone: 'mid', name: key === 'black' ? "흑체" : "회색체", pos: [ex, y, 0] }).scale.setScalar(0.65);
      const a = [0, 1, 2, 3, 4].map(() => arrow(g, 'blue', { r: 0.035, head: 0.18, headR: 0.09, name: "방출하는 적외선" }));
      return { e, y, a };
    });
    labels.push(...tiles.map(({ S, cx }) => mark(S.name, () => V(cx, y0 - 2.05, 0.9))),
      ...tiles.map(({ S, cx }) => mark(`α = ${S.a.toFixed(2)}`, () => V(cx, top + 0.55, 0), 'tick')),
      mark('absorbed', () => V(x0 + 0.2, y0 - 1.0, 0.9), 'tick'),
      mark(`<i>e</i> = 1`, () => V(ex + 2.5, 1.5, 0), "vec blue"), mark(`<i>e</i> = ${M.EM.e.toFixed(2)}`, () => V(ex + 2.5, -1.2, 0), "vec blue"),
      mark(`각각 ${M.EM.T} K`, () => V(ex, 2.4, 0), 'board'));
    ups.push(s => {
      const u = frac(s.c / M.ALB.run);
      sw.begin();
      for (const { cx, n } of tiles) for (let i = 0; i < nb; i++) {
        // bead i of a tile: down in the first half of its cycle; back up if it is one of the n scattered, else sinks in
        const v = frac(u * 2 + i / nb), dx = (i % 5 - 2) * 0.32, z = 0.25 * ((i * 7) % 3 - 1);
        const down = Math.min(v / 0.5, 1), hitX = cx + dx;
        if (v < 0.5) sw.put(hitX - 0.9 * (1 - down), top - (top - y0 - 0.2) * down, z, smooth(0, 0.08, v));
        else if (i % nb < n) { const up = (v - 0.5) / 0.5; sw.put(hitX + 0.9 * up, y0 + 0.2 + (top - y0 - 0.2) * up, z, 1 - smooth(0.9, 1, v)); }
        else sw.put(hitX, y0 + 0.2 - 0.25 * (v - 0.5), z, 1 - smooth(0.5, 0.62, v));
      }
      sw.end();
      for (const { e, y, a } of bodies) a.forEach((ar, i) => { const t = (i - 2) * 0.45, d = tmp2.set(Math.cos(t), Math.sin(t), 0); setArrow(ar, tmp.set(ex, y, 0).addScaledVector(d, 0.68), d.multiplyScalar(0.3 + 1.3 * e * (0.92 + 0.08 * Math.sin(TAU * u)))); });
    });
  }

  // ---------- B.2 the solar constant: the Sun's power spreading over ever larger spheres; the Earth's disc ----------
  {
    const X = ST.solar, sunX = X - 9.5, d1 = 4.0, E0 = V(X + 5.6, 0, 0), RE = 1.1;
    const sg = asm('sun', root, { title: "태양", sub: `L = ${(M.SUN.L / 1e26).toFixed(2)} × 10²⁶ W, 모든 방향으로 똑같이 방출` });
    part(sg, ball, { pal: 'red', tone: 'mid', name: "태양", pos: [sunX, 0, 0] }).scale.setScalar(1.3);
    const wg = asm('fronts', root, { title: "퍼져 나가는 전력", sub: "같은 일률이 넓이 4πd²의 구면에 퍼집니다" });
    // fixed rings, each lit as a wavefront passes it (scaling one ring would thicken its line too)
    const RR = Array.from({ length: 22 }, (_, k) => 1.5 + k * 0.4);
    const rings = RR.map(r => { const m = part(wg, new THREE.TorusGeometry(r, 0.022, 6, 120), { pal: 'red', tone: 'faint', name: "퍼져 나가는 파면", mat: shadeMat('red', { opacity: 0.999 }).clone(), pos: [sunX, 0, 0] }); m.userData.noEdge = true; return m; });
    // the inverse square: one square at d, four at 2d, the same rays through both
    const qg = asm('square', root, { title: "d에서의 한 칸이 2d에서는 네 칸", sub: "두 배 멀어지면 같은 일률이 네 배 넓은 면적에 퍼집니다" });
    const sq = (x, s, n) => { const k = n; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) part(qg, box(0.02, s / k - 0.04, s / k - 0.04, 0.005), { tone: 'mid', name: n === 1 ? "d에서의 넓이 A" : "2d에서의 넓이 4A", mat: glassMat('red', 0.22), pos: [x, -s / 2 + (i + 0.5) * s / k, -s / 2 + (j + 0.5) * s / k] }); };
    sq(sunX + d1, 1.0, 1); sq(sunX + 2 * d1, 2.0, 2);
    for (const [y, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) setRod(rod(qg, { r: 0.008, pal: 'dark', tone: 'faint', name: "빛다발의 가장자리" }), V(sunX, 0, 0), V(sunX + 2 * d1, y, z));
    // the Earth, its sunlit disc and the shadow it casts
    const eg = asm('earth', root, { title: "지구", sub: "원판 πR²로 햇빛을 받아 구면 4πR²에 퍼뜨립니다" });
    const earth = part(eg, ball, { pal: 'paper', tone: 'mid', name: "지구", pos: E0.toArray() }); earth.scale.setScalar(RE); earth.userData.home = null;
    const belt = part(eg, new THREE.TorusGeometry(RE * 1.002, 0.02, 8, 64).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "적도", pos: E0.toArray() }); belt.userData.home = null;
    const dg = asm('disc', root, { title: "지구가 가리는 원판", sub: "넓이 πR²: 구의 4πR²의 사분의 일" });
    part(dg, new THREE.CircleGeometry(RE, 48).rotateY(-Math.PI / 2), { tone: 'mid', name: "그림자 원판, πR²", mat: glassMat('ink', 0.35), pos: [E0.x + 3.0, 0, 0] });
    part(dg, box(0.04, 3.4, 3.4, 0.01), { pal: 'board', tone: 'faint', name: "화면", pos: [E0.x + 3.05, 0, 0] });
    const beams = [-0.8, -0.4, 0, 0.4, 0.8].map(() => arrow(eg, 'red', { r: 0.03, head: 0.18, headR: 0.09, name: "햇빛" }));
    labels.push(mark("<i>d</i>", () => V(sunX + d1, 0.85, 0), 'tick'), mark("2<i>d</i>", () => V(sunX + 2 * d1, 1.35, 0), 'tick'),
      mark("<i>I</i> = <i>L</i>/4π<i>d</i>²", () => V(sunX + 1.5 * d1, 2.6, 0), 'board'),
      mark("π<i>R</i>²", () => V(E0.x + 3.0, -1.6, 0)), mark("4π<i>R</i>²", () => V(E0.x, -1.65, 0)),
      mark(`${M.S0.toFixed(0)} W/m²`, () => V(E0.x - 2.6, 1.35, 0), "vec red"));
    ups.push(s => {
      const u = frac(s.c / M.SOL.run);
      rings.forEach((m, k) => { let o = 0; for (let j = 0; j < M.SOL.shells; j++) { const w = M.shellU(s.c, j), R = 1.5 + w * 8.4; o += Math.exp(-(((RR[k] - R) / 0.35) ** 2)) * (1 - w); } m.material.uniforms.uOpacity.value = Math.min(0.75 * o, 0.75); m.visible = o > 0.02; });
      earth.rotation.y = TAU * u; belt.rotation.y = TAU * u;
      beams.forEach((a, i) => setArrow(a, tmp.set(E0.x - 3.6, [-0.8, -0.4, 0, 0.4, 0.8][i] * RE, 0.3), tmp2.set(3.6 - Math.sqrt(Math.max(RE * RE - (0.8 * RE * (i - 2) / 2) ** 2, 0)) - 0.05, 0, 0)));
    });
  }

  // ---------- B.2 Earth's energy balance: sunlight absorbed against σT⁴ emitted, at a trial temperature ----------
  {
    const X = ST.balance, E0 = V(X - 7.2, 0.2, 0), RE = 1.3;
    const eg = asm('planet', root, { title: "대기가 없는 지구", sub: "시험 삼아 정한 온도 T에서" });
    part(eg, ball, { pal: 'paper', tone: 'mid', name: "지구", pos: E0.toArray() }).scale.setScalar(RE);
    const ig = asm('inflow', root, { title: "들어오는 햇빛", sub: `${(100 * M.EARTH.albedo).toFixed(0)}% 산란, ${(100 * (1 - M.EARTH.albedo)).toFixed(0)}% 흡수` });
    const ins = [-0.6, 0, 0.6].map(() => arrow(ig, 'red', { r: 0.045, head: 0.22, headR: 0.12, name: "들어오는 햇빛" }));
    const refl = arrow(ig, 'red', { r: 0.025, head: 0.16, headR: 0.08, name: "산란된 햇빛(알베도)" });
    const og = asm('outflow', root, { title: "나가는 적외선", sub: "1제곱미터마다 σT⁴" });
    const od = [0.9, 1.6, 2.3, 3.0, 3.7, -0.9, -1.6].map(a => V(Math.cos(a), Math.sin(a), 0));
    const outs = od.map(() => arrow(og, 'blue', { r: 0.035, head: 0.2, headR: 0.1, name: "방출된 적외선" }));
    const B = graphBoard(root, { at: [X - 2.8 - 150 * 0.047, -2.2, 0], x: [150, 340], y: [0, 500], unit: [0.047, 0.0078], grid: [10, 50], ticks: [50, 100] });
    const ag = asm('absLine', root, { title: "흡수한 전력", sub: `(1 − α)S/4 = ${M.S_ABS.toFixed(0)} W/m², 온도와 무관` });
    curve(B, ag, () => M.S_ABS, 150, 340, { r: 0.035, pal: 'red', name: "흡수됨" });
    const cg = asm('emitCurve', root, { title: "방출 전력", sub: "σT⁴, T에 따라 가파르게 증가" });
    curve(B, cg, T => M.power(T), 150, 340, { r: 0.035, pal: 'blue', name: "방출량, σT⁴" });
    const qg = asm('eq', root, { title: "평형", sub: `${M.T_BARE.toFixed(0)} K에서 흡수 = 방출` });
    putAt(B, dot(qg, { r: 0.12, pal: 'ink', name: "평형" }), M.T_BARE, M.S_ABS, 0.08);
    dashes(root, B.P(M.T_BARE, 0, 0.02), B.P(M.T_BARE, M.S_ABS, 0.02), 14);
    dashes(root, B.P(M.EARTH.Tobs, 0, 0.02), B.P(M.EARTH.Tobs, M.OUT_OBS, 0.02), 20);
    const ng = asm('trial', root, { title: "시험 삼아 정한 온도", sub: "평형보다 차가우면 따뜻해지고, 뜨거우면 식습니다" });
    const nd = dot(ng, { r: 0.11, pal: 'blue', name: "T에서의 방출량" }), gapR = rod(ng, { r: 0.03, pal: 'dark', tone: 'mid', name: "순 전력, 들어오는 양 − 나가는 양" });
    labels.push(...B.tickLabels({ xName: "<i>T</i> (K)", yName: 'W/m²', skipY: [500] }),
      mark(`${M.T_BARE.toFixed(0)} K`, () => B.P(M.T_BARE, 0).add(V(-0.1, 0.35, 0))),
      mark(`관측값 ${M.EARTH.Tobs} K`, () => B.P(M.EARTH.Tobs, M.OUT_OBS).add(V(-1.4, 0.35, 0))),
      mark('absorbed', () => B.P(170, M.S_ABS).add(V(0, 0.3, 0)), "vec red"), mark("σ<i>T</i>⁴", () => B.P(330, M.power(330)).add(V(0.45, -0.3, 0)), "vec blue"),
      live(() => V(E0.x, E0.y - RE - 0.55, 0), () => `<i>T</i> = ${M.balT(cur).toFixed(0)} K`, 'board'),
      live(() => V(E0.x, E0.y + RE + 1.15, 0), () => { const n = M.net(M.balT(cur)); return Math.abs(n) < 6 ? 'balanced' : n > 0 ? "순유입: 따뜻해집니다" : "순유출: 식습니다"; }));
    ups.push(s => {
      const T = M.balT(s.c), k = M.power(T) / M.S_ABS;
      ins.forEach((a, i) => setArrow(a, tmp.set(E0.x - RE - 2.4, E0.y + [-0.6, 0, 0.6][i], 0.2), tmp2.set(2.4 - 0.15 - (i === 1 ? 0 : 0.18), 0, 0)));
      setArrow(refl, tmp.set(E0.x - RE - 0.1, E0.y + 0.2, 0.25), tmp2.set(-1.6 * M.EARTH.albedo * 2.2, 0.35, 0));
      od.forEach((d, i) => setArrow(outs[i], tmp.copy(E0).addScaledVector(d, RE + 0.05), tmp2.copy(d).multiplyScalar(0.6 * k)));
      putAt(B, nd, T, Math.min(M.power(T), 500), 0.1);
      setRod(gapR, B.P(T, M.S_ABS, 0.06), B.P(T, Math.min(M.power(T), 500), 0.06));
    });
  }

  // ---------- B.2 greenhouse gases: CO₂ set ringing by 15 µm infrared; N₂ lets it by. The bands, on Earth's spectrum ----------
  {
    const X = ST.absorb, cx = X - 5.8, cy = 1.0, ny = -1.9, bl = 1.16;
    const mg = asm('co2', root, { title: "이산화 탄소 분자", sub: "굽힘 진동이 적외선과 같은 진동수입니다" });
    const C0 = atom(mg, 'C', [cx, cy, 0]), O1 = atom(mg, 'O', [cx - bl, cy, 0]), O2 = atom(mg, 'O', [cx + bl, cy, 0]);
    [C0, O1, O2].forEach(a => { a.userData.home = null; });
    const bonds = [0, 1, 2, 3].map(() => rod(mg, { r: 0.05, pal: 'dark', tone: 'lo', name: "C=O 이중 결합" }));
    const n2 = asm('n2', root, { title: "질소 분자", sub: "같은 원자 둘이라 진동에 전하의 움직임이 없어 적외선을 흡수하지 않습니다" });
    atom(n2, 'N', [cx - 0.55, ny, 0]); atom(n2, 'N', [cx + 0.55, ny, 0]);
    for (const z of [-0.12, 0, 0.12]) setRod(rod(n2, { r: 0.04, pal: 'dark', tone: 'lo', name: "N≡N 삼중 결합" }), V(cx - 0.55, ny, z), V(cx + 0.55, ny, z));
    const pg = asm('photons', root, { title: "적외선 광자, 15 µm", sub: `f = ${(M.CO2_F / 1e13).toFixed(1)} × 10¹³ Hz` });
    const pIn = packet(pg, 'blue', "들어오는 적외선 광자"), pOut = packet(pg, 'blue', "다시 방출된 적외선 광자"), pN = packet(pg, 'blue', "N₂를 지나가는 적외선 광자");
    const outDir = V(Math.cos(2.3), Math.sin(2.3), 0);
    // the spectrum: what a 288 K surface emits, and where the gases absorb
    const B = graphBoard(root, { at: [X - 1.4, -2.2, 0], x: [0, 30], y: [0, 1.1], unit: [0.26, 3.4], grid: [1, 0.1], ticks: [5, 0.5] });
    const sg = asm('spectrum', root, { title: "지구 표면이 방출하는 것", sub: `${M.EARTH.Tobs} K의 흑체, ${(M.LMAX_EARTH * 1e6).toFixed(0)} µm 근처에서 정점` });
    curve(B, sg, l => M.earthRel(l), 1.5, 30, { r: 0.035, pal: 'blue', name: "288 K에서의 방출" });
    const bg = asm('bands', root, { title: "흡수 띠", sub: "온실 기체가 흡수하는 파장(근삿값)" });
    for (const b of M.BANDS) region(B, bg, { pal: 'red', opacity: 0.26, name: `${b.gas} 대역` }).set(() => 0, () => 1.05, b.a, b.b);
    labels.push(...B.tickLabels({ xName: "λ (µm)", yName: 'intensity', skipY: [0, 0.5] }),
      ...M.BANDS.filter((b, i) => i !== 2).map((b, i) => mark(b.gas, () => B.P((b.a + b.b) / 2, 1.05).add(V(0, 0.3 + 0.32 * (i % 2), 0)), 'tick')),
      mark('window', () => B.P((M.WINDOW[0] + M.WINDOW[1]) / 2 + 1.2, 0.18)),
      mark('CO₂', () => V(cx, cy + 1.05, 0), 'board'), mark('N₂', () => V(cx, ny + 0.85, 0), 'board'),
      live(() => V(cx, cy - 1.0, 0), () => { const u = frac(cur / M.ABS.run); return u < M.ABS.ring[0] ? '' : u < M.ABS.emit[0] ? "흡수됨: 진동합니다" : u < M.ABS.emit[1] ? "다시 방출됨, 임의의 방향으로" : ''; }));
    ups.push(s => {
      const u = frac(s.c / M.ABS.run), A = M.ABS;
      // the bend: a small thermal wobble, rising after absorption and falling as the photon is re-emitted
      const amp = 0.05 + 0.32 * smooth(A.ring[0], A.ring[0] + 0.08, u) * (1 - smooth(A.emit[0], A.emit[0] + 0.12, u));
      const b = amp * Math.sin(TAU * A.vib * u);
      C0.position.set(cx, cy - b, 0); O1.position.set(cx - bl, cy + b, 0); O2.position.set(cx + bl, cy + b, 0);
      [[C0, O1], [C0, O2]].forEach(([a, o], k) => { const sd = tmp2.subVectors(o.position, a.position).normalize(); const n = V(-sd.y, sd.x, 0).multiplyScalar(0.07); setRod(bonds[2 * k], tmp.copy(a.position).add(n), o.position.clone().add(n)); setRod(bonds[2 * k + 1], tmp.copy(a.position).sub(n), o.position.clone().sub(n)); });
      const a = smooth(A.arrive[0], A.arrive[1], u);
      pIn.visible = u > A.arrive[0] - 0.02 && u < A.arrive[1];
      if (pIn.visible) pIn.set(V(cx - 6 + 5.6 * a, cy, 0), V(1, 0, 0));
      const e = smooth(A.emit[0], A.emit[1], u);
      pOut.visible = u > A.emit[0] && u < A.emit[1] + 0.02;
      if (pOut.visible) pOut.set(V(cx, cy, 0).addScaledVector(outDir, 0.5 + 4.6 * e), outDir);
      const w = frac(u * 2);
      pN.visible = w > 0.03 && w < 0.97;
      if (pN.visible) pN.set(V(cx - 5.2 + 10.4 * w, ny, 0.05), V(1, 0, 0), 0.22 * ends(w, 0.1));
    });
  }

  // ---------- B.2 the greenhouse effect: sunlight through the air, infrared up, absorbed, re-emitted both ways ----------
  {
    const X = ST.atmos, W = 13, gy = -2.6, ay = 0.9, ah = 1.2, sky = 4.4;
    const gg = asm('ground', root, { title: "지구 표면", sub: `${M.EARTH.Tobs} K에서 σT⁴ = ${M.OUT_OBS.toFixed(0)} W/m²를 방출합니다` });
    part(gg, box(W, 0.5, 3.0, 0.04), { pal: 'base', tone: 'mid', name: "표면", pos: [X, gy - 0.25, 0] });
    const lg = asm('layer', root, { title: "대기", sub: "햇빛에는 투명하고 적외선은 대부분 흡수합니다" });
    part(lg, box(W, ah, 3.0, 0.05), { tone: 'lo', name: "온실 기체가 있는 대기", mat: glassMat('blue', 0.14), pos: [X, ay, 0] });
    // the photons: sunlight down; infrared up into the layer; from the layer up to space and down to the ground;
    // a little infrared straight through the window. [x0, y0, x1, y1] for each path; each runs twice a run.
    const sun = [], irUp = [], irOut = [], irBack = [], win = [];
    for (let i = 0; i < M.ATM.n; i++) {
      const x = X - W / 2 + 1 + i * (W - 2) / (M.ATM.n - 1);
      sun.push([x - 1.0, sky, x + 0.4, gy]); irUp.push([x + 0.3, gy, x + 0.1, ay - 0.1]);
      irOut.push([x - 0.2, ay + 0.3, x - 0.5, sky]); irBack.push([x + 0.5, ay - 0.3, x + 0.7, gy]);
    }
    win.push([X - 1.4, gy, X - 1.8, sky], [X + 3.6, gy, X + 3.3, sky]);
    const sg = asm('sunIn', root, { title: "햇빛", sub: `짧은 파장은 공기를 통과합니다. ${M.S_ABS.toFixed(0)} W/m² 흡수` });
    const rs = swarm(sg, new THREE.SphereGeometry(0.1, 12, 8), 40, { pal: 'red', tone: 'hi', name: "햇빛", o: [X, 1, 0], r: 7 });
    const ig = asm('irPaths', root, { title: "적외선", sub: "표면에서 올라오고, 공기가 위아래로 다시 방출합니다" });
    const bs = swarm(ig, new THREE.SphereGeometry(0.1, 12, 8), 60, { pal: 'blue', tone: 'hi', name: "적외선", o: [X, 0, 0], r: 7 });
    const sp = asm('space', root, { title: "우주로", sub: `${M.S_ABS.toFixed(0)} W/m², 흡수한 햇빛과 균형` });
    part(sp, box(W, 0.04, 3.0, 0.01), { pal: 'board', tone: 'faint', name: "대기 상층", pos: [X, sky + 0.05, 0] });
    labels.push(mark('space', () => V(X - W / 2 + 0.8, sky + 0.45, 0), 'board'), mark('atmosphere', () => V(X - W / 2 + 1.25, ay + ah / 2 + 0.3, 0), 'board'),
      mark(`표면 ${M.EARTH.Tobs} K`, () => V(X - W / 2 + 1.3, gy - 0.95, 0), 'board'),
      mark(`위로 ${M.OUT_OBS.toFixed(0)} W/m²`, () => V(X + 4.6, gy + 1.2, 1.6), "vec blue"), mark(`다시 아래로 ${M.BACK.toFixed(0)} W/m²`, () => V(X - 4.2, gy + 1.2, 1.6), "vec blue"),
      mark(`밖으로 ${M.S_ABS.toFixed(0)} W/m²`, () => V(X + 4.6, sky - 0.7, 1.6), "vec blue"), mark(`햇빛 ${M.S_ABS.toFixed(0)} W/m²`, () => V(X - 4.2, sky - 0.7, 1.6), "vec red"));
    const put = (sw, list, c, phase) => list.forEach(([x0, y0, x1, y1], i) => { const u = frac(M.atmU(c, i) + phase); sw.put(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, 0.2 * ((i % 3) - 1), ends(u, 0.12)); });
    ups.push(s => {
      rs.begin(); put(rs, sun, s.c, 0); rs.end();
      bs.begin(); put(bs, irUp, s.c, 0.5); put(bs, irOut, s.c, 0.25); put(bs, irBack, s.c, 0.75); put(bs, win, s.c, 0.1); bs.end();
    });
  }

  // ---------- B.2 the enhanced greenhouse effect: CO₂ at Mauna Loa, and a column of air filling with it ----------
  {
    const X = ST.enhanced, cx = X - 7.0, cw = 2.6, ch = 4.6, y0 = -2.4;
    const B = graphBoard(root, { at: [X - 3.6 - 1955 * 0.125, -2.2 - 260 * 0.02, 0], x: [1955, 2025], y: [260, 440], unit: [0.125, 0.02], grid: [5, 10], ticks: [10, 20] });
    const kg = asm('keeling', root, { title: "대기 중 이산화 탄소", sub: "하와이 마우나로아의 연평균(NOAA)" });
    curve(B, kg, M.co2At, 1960, 2023, { r: 0.035, pal: 'red', name: "CO₂ 농도" });
    for (const [y, p] of M.KEELING) putAt(B, dot(kg, { r: 0.07, pal: 'ink', name: "연평균" }), y, p, 0.07);
    const pg = asm('pre', root, { title: "산업화 이전", sub: `${M.CO2_PRE} ppm, 빙하 코어에 갇힌 공기에서` });
    setRod(rod(pg, { r: 0.02, pal: 'dark', tone: 'mid', name: "산업화 이전 수준" }), B.P(1955, M.CO2_PRE, 0.03), B.P(2025, M.CO2_PRE, 0.03));
    const nd = dot(kg, { r: 0.12, pal: 'red', name: "표시된 연도" });
    const ag = asm('column', root, { title: "공기 기둥", sub: "CO₂ 분자가 늘면 적외선을 더 많이 흡수해 아래로 다시 방출합니다" });
    part(ag, box(cw, ch, 1.6, 0.04), { tone: 'lo', name: "공기 기둥", mat: glassMat('blue', 0.1), pos: [cx, y0 + ch / 2, 0] });
    part(ag, box(cw + 0.6, 0.3, 2.0, 0.04), { pal: 'base', tone: 'mid', name: "땅", pos: [cx, y0 - 0.15, 0] });
    let seed = 777; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const spots = Array.from({ length: 48 }, () => [cx - cw / 2 + 0.2 + rand() * (cw - 0.4), y0 + 0.25 + rand() * (ch - 0.5), -0.6 + rand() * 1.2, rand()]);
    const mol = swarm(ag, new THREE.SphereGeometry(0.09, 12, 8), spots.length, { pal: 'ink', tone: 'mid', name: "CO₂ 분자", o: [cx, 0, 0], r: 3.5 });
    const tg = asm('thermo', root, { title: "표면 온도", sub: "나가는 적외선이 다시 균형을 이룰 때까지 상승합니다" });
    const setT = thermometer(tg, cx + cw / 2 + 0.7, y0 + 0.2, 0.4, 3.6);
    labels.push(...B.tickLabels({ xName: 'year', yName: "CO₂ (ppm)", skipY: [440] }),
      mark(`산업화 이전 ${M.CO2_PRE} ppm`, () => B.P(1975, M.CO2_PRE).add(V(0, 0.3, 0))),
      live(() => B.P(M.enhYear(cur), M.co2At(M.enhYear(cur))).add(V(-0.3, 0.55, 0)), () => `${M.enhYear(cur).toFixed(0)}: ${M.co2At(M.enhYear(cur)).toFixed(0)} ppm`, "vec red"));
    ups.push(s => {
      const y = M.enhYear(s.c), p = M.co2At(y), share = (p - 300) / (M.CO2_NOW - 300);
      putAt(B, nd, y, p, 0.11);
      mol.begin(); for (const [x, yy, z, r] of spots) mol.put(x, yy, z, smooth(r - 0.06, r, 0.35 + 0.65 * share)); mol.end();
      setT(1.4 + 0.9 * share);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
