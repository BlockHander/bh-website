// The figure: one scene per idea, spread along +x, orbits drawn flat facing the reader. An ellipse drawn with a
// string looped round two foci; a planet sweeping equal areas in equal times; Kepler's third law on log-log paper;
// two masses pulling on each other beside the 1/r² curve; Earth with the space station and a geostationary satellite.
// Colour code: red for what the page is about (the planet, the near-Sun wedge, the probe, the force, the space
// station), blue for a second quantity (the second string, the far wedge, the 3/2 line, the geostationary satellite).
import * as THREE from 'three';
import { graphBoard, curve, dot, rod, setRod } from '../kit.js';
import { part, box, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, TAU, mark, mover, slab, tube, ellipsePts } from '../es.js';
import * as M from './model.js';

export const ST = { ellipse: 0, areas: 28, third: 56, newton: 84, sats: 112 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const ball = new THREE.SphereGeometry(1, 28, 18);
  const flat = (p, x0, a) => V(x0 + a * p.x, a * p.y, 0);

  // ---------- 3.1 an ellipse, drawn with a string round two foci ----------
  {
    const x0 = ST.ellipse + 2, a = 5, e = M.ELL.e, f2 = V(x0 - 2 * a * e, 0, 0);
    const orb = asm('orbit', root, { title: "타원 궤도", sub: `이심률 ${e}: 어느 행성보다 훨씬 길쭉함` });
    tube(orb, ellipsePts(a, e, 160, true).map(p => p.add(V(x0, 0, 0))), { r: 0.04, pal: 'ink', tone: 'hi', name: "궤도", closed: true });
    part(orb, box(2 * a, 0.02, 0.02, 0.005), { pal: 'dark', tone: 'lo', pos: [x0 - a * e, 0, 0], name: "긴축" });
    const sun = asm('sun', root, { title: "한 초점에 있는 태양", sub: "다른 초점은 비어 있음" });
    part(sun, ball, { pal: 'paper', tone: 'mid', pos: [x0, 0, 0], name: "태양" }).scale.setScalar(0.45);
    part(sun, ball, { pal: 'dark', tone: 'mid', pos: [f2.x, 0, 0], name: "빈 초점" }).scale.setScalar(0.1);
    const pl = asm('planet', root, { title: "행성", sub: "두 초점까지의 거리의 합은 언제나 2a" });
    const pm = mover(pl, ball, { pal: 'red', tone: 'hi', name: "행성" });
    const st = asm('string', root, { title: "줄", sub: "길이가 고정된 고리: r₁ + r₂ = 2a" });
    const s1 = rod(st, { r: 0.025, pal: 'red', tone: 'mid', name: "r₁, 태양까지" }), s2 = rod(st, { r: 0.025, pal: 'blue', tone: 'mid', name: "r₂, 빈 초점까지" });
    ups.push(s => { const p = flat(M.kepler(M.frac(s.c / M.ELL.run), e), x0, a); pm.position.copy(p); pm.scale.setScalar(0.25); setRod(s1, V(x0, 0, 0), p); setRod(s2, f2, p); });
    labels.push(mark("태양 (초점)", () => V(x0, -0.8, 0), 'tick'), mark("빈 초점", () => V(f2.x, -0.5, 0), 'tick'),
      mark('perihelion', () => V(x0 + a * (1 - e) + 0.9, 0.3, 0), 'tick'), mark('aphelion', () => V(x0 - a * (1 + e) - 0.9, 0.3, 0), 'tick'),
      mark("<i>r</i><sub>1</sub>", () => pm.position.clone().lerp(V(x0, 0, 0), 0.5).add(V(0, 0.3, 0)), "vec red"),
      mark("<i>r</i><sub>2</sub>", () => pm.position.clone().lerp(f2, 0.5).add(V(0, 0.3, 0)), "vec blue"));
  }

  // ---------- 3.2 equal areas in equal times ----------
  {
    const x0 = ST.areas + 2.5, a = 5, e = M.AREA.e, h = M.AREA.slice / 2;
    const orb = asm('orbit2', root, { title: "타원 궤도", sub: `이심률 ${e}` });
    tube(orb, ellipsePts(a, e, 160, true).map(p => p.add(V(x0, 0, 0))), { r: 0.04, pal: 'ink', tone: 'hi', name: "궤도", closed: true });
    part(orb, ball, { pal: 'paper', tone: 'mid', pos: [x0, 0, 0], name: "태양" }).scale.setScalar(0.45);
    const wedge = (u0, key, title, pal) => {
      const pts = [[0, 0]]; for (let i = 0; i <= 30; i++) { const p = M.kepler(u0 - h + 2 * h * i / 30, e); pts.push([a * p.x, a * p.y]); }
      part(asm(key, root, { title, sub: `주기의 ${M.AREA.slice * 10}/10 동안 쓸고 간 넓이` }), slab(pts, 0.06), { pal, tone: 'mid', pos: [x0, 0, -0.04], name: title, mat: shadeMat(pal, { opacity: 0.45 }) });
    };
    wedge(0, 'near', "태양 가까이의 부채꼴: 짧고 넓음", 'red');
    wedge(0.5, 'far', "태양에서 먼 부채꼴: 길고 가늘음", 'blue');
    const pl = asm('planet2', root, { title: "행성", sub: "근일점에서 가장 빠르고, 원일점에서 가장 느림" });
    const pm = mover(pl, ball, { pal: 'red', tone: 'hi', name: "행성" }), va = arrow(pl, 'dark', { name: "속도" });
    ups.push(s => {
      const u = M.frac(s.c / M.AREA.run), p = M.kepler(u, e), q = M.kepler(u + 0.002, e), r = Math.hypot(p.x, p.y);
      const pos = flat(p, x0, a); pm.position.copy(pos); pm.scale.setScalar(0.25);
      setArrow(va, pos, V(q.x - p.x, q.y - p.y, 0).normalize().multiplyScalar(0.9 * M.speed(r)));
    });
    labels.push(mark("같은 넓이", () => V(x0 - 1.5, 4.6, 0), 'board'));
  }

  // ---------- 3.3 Kepler's third law on log-log paper ----------
  {
    const x0 = ST.third, T3 = M.THIRD;
    const B = graphBoard(root, { at: [x0 - 4.5 * (T3.hi + T3.lo) / 2, -2.6 + 0.9 * 1.8, 0], x: [T3.lo, T3.hi], y: [-0.9, 2.4], unit: [4.5, 1.8], grid: [0.2, 0.3], axes: false });
    const P = (a, T, lift = 0.05) => B.P(Math.log10(a), Math.log10(T), lift);
    const ln = asm('law', root, { title: "T² = a³", sub: "양쪽 로그 눈금 그래프에서 기울기 3/2인 직선" });
    curve(B, ln, x => 1.5 * x, T3.lo, T3.hi, { pal: 'blue', r: 0.04, name: "T = a^(3/2)" });
    const pl = asm('planets', root, { title: "여덟 행성", sub: "년 단위 주기, AU 단위 거리 (NASA)" });
    M.PLANETS.forEach(([n, a, T]) => { dot(pl, { r: 0.12, name: n }).position.copy(P(a, T, 0.08)); labels.push(mark(n, () => P(a, T).add(V(0.15, 0.32, 0)), 'tick')); });
    const pr = asm('probe3', root, { title: "태양 둘레의 모든 궤도", sub: "주기는 크기만으로 정해짐" });
    const pm = mover(pr, ball, { pal: 'red', tone: 'hi', name: "소행성" });
    ups.push(s => { const a = M.probeA(s.c); pm.position.copy(P(a, M.third(a), 0.15)); pm.scale.setScalar(0.17); });
    labels.push(...[0.3, 1, 3, 10, 30].map(a => mark(`${a}`, () => P(a, 10 ** -0.9).add(V(0, -0.35, 0)), 'tick')),
      ...[0.3, 1, 3, 10, 30, 100].map(T => mark(`${T}`, () => P(10 ** T3.lo, T).add(V(-0.4, 0, 0)), 'tick')),
      mark("긴반지름 <i>a</i> (AU)", () => P(3, 10 ** -0.9).add(V(0, -0.85, 0)), 'axis'), mark("주기 <i>T</i> (년)", () => P(10 ** T3.lo, 10 ** 2.4).add(V(0.9, 0.4, 0)), 'axis'));
  }

  // ---------- 3.4 two masses pulling on each other, and the 1/r² curve ----------
  {
    const x0 = ST.newton, gy = 1.6, base = 2.2, F0 = 2.2;
    const ms = asm('masses', root, { title: "두 가지 질량", sub: "각각 상대를 같은 크기의 힘으로 끌어당김" });
    const big = mover(ms, ball, { pal: 'paper', tone: 'mid', name: "질량 M" }), sm = mover(ms, ball, { pal: 'dark', tone: 'mid', name: "질량 m" });
    const fg = asm('forces', root, { title: "중력", sub: "크기는 같고 방향은 반대, F = GMm/r²" });
    const f1 = arrow(fg, 'red', { name: "m이 받는 힘" }), f2 = arrow(fg, 'red', { name: "M이 받는 힘" });
    const rr = rod(ms, { r: 0.015, pal: 'dark', tone: 'lo', name: "떨어진 거리 r" });
    const B = graphBoard(root, { at: [x0 - 4, -4.2, 0], x: [0, 3.2], y: [0, 1.1], unit: [2.5, 2.6], grid: [0.5, 0.25], ticks: [1, 0.5] });
    labels.push(...B.tickLabels({ xName: "<i>r</i> (처음 거리의 배수)", yName: "<i>F</i> (처음 힘의 배수)" }));
    const cg = asm('curve', root, { title: "F ∝ 1/r²", sub: "거리가 두 배면 힘은 4분의 1" });
    curve(B, cg, r => 1 / r ** 2, 0.95, 3.2, { pal: 'ink', r: 0.035, name: "F = 1/r²" });
    const pd = mover(cg, ball, { pal: 'red', tone: 'hi', name: "현재" });
    ups.push(s => {
      const r = M.rNow(s.c), xa = x0 - 1.5 - base * (r - 1) / 2, xb = xa + base * r, F = 1 / r ** 2;
      big.position.set(xa, gy, 0); big.scale.setScalar(0.7); sm.position.set(xb, gy, 0); sm.scale.setScalar(0.35);
      setArrow(f1, V(xb - 0.4, gy, 0.3), V(-F0 * F, 0, 0)); setArrow(f2, V(xa + 0.75, gy, 0.3), V(F0 * F, 0, 0));
      setRod(rr, V(xa, gy - 0.95, 0), V(xb, gy - 0.95, 0));
      pd.position.copy(B.P(r, F, 0.12)); pd.scale.setScalar(0.12);
    });
    labels.push(mark("<i>M</i>", () => big.position.clone().add(V(0, 1.0, 0)), 'mark'), mark("<i>m</i>", () => sm.position.clone().add(V(0, 0.7, 0)), 'mark'),
      mark("<i>r</i>", () => big.position.clone().lerp(sm.position, 0.5).add(V(0, -1.3, 0)), 'mark'));
  }

  // ---------- 3.5 Earth, the space station and a geostationary satellite (to scale) ----------
  {
    const x0 = ST.sats, k = 1 / M.R_E;   // world units per km: Earth's radius is 1
    const ea = asm('earth', root, { title: "지구", sub: `반지름 ${M.R_E.toLocaleString('en-US')} km, 항성일에 한 바퀴 돎` });
    const globe = new THREE.Group(); ea.add(globe); globe.position.set(x0, 0, 0); globe.userData.home = null;
    part(globe, ball, { pal: 'paper', tone: 'mid', name: "지구" });
    part(globe, new THREE.ConeGeometry(0.12, 0.3, 16).rotateZ(-Math.PI / 2), { pal: 'blue', tone: 'hi', pos: [1.1, 0, 0], name: "적도 위의 한 점" });
    const iss = asm('iss', root, { title: "국제 우주 정거장", sub: `약 ${M.ISS.alt} km 상공: ${Math.round(M.ISS_T / 60)}분에 한 바퀴` });
    tube(iss, [...Array(96)].map((_, i) => V(x0 + M.ISS_R * k * Math.cos(TAU * i / 96), M.ISS_R * k * Math.sin(TAU * i / 96), 0)), { r: 0.02, pal: 'red', tone: 'lo', name: "궤도", closed: true });
    const im = mover(iss, box(0.22, 0.12, 0.12), { pal: 'red', tone: 'hi', name: "우주 정거장" });
    const geo = asm('geo', root, { title: "정지 위성", sub: `지구 중심에서 ${Math.round(M.GEO_R).toLocaleString('en-US')} km: 하루에 한 바퀴` });
    tube(geo, [...Array(160)].map((_, i) => V(x0 + M.GEO_R * k * Math.cos(TAU * i / 160), M.GEO_R * k * Math.sin(TAU * i / 160), 0)), { r: 0.03, pal: 'blue', tone: 'lo', name: "궤도", closed: true });
    const gm = mover(geo, box(0.4, 0.25, 0.25), { pal: 'blue', tone: 'hi', name: "위성" });
    const tie = rod(geo, { r: 0.012, pal: 'blue', tone: 'lo', name: "늘 같은 점 위에 있음" });
    ups.push(s => {
      const u = M.frac(s.c / M.SATS.run), th = TAU * u;
      globe.rotation.z = th;
      gm.position.set(x0 + M.GEO_R * k * Math.cos(th), M.GEO_R * k * Math.sin(th), 0); gm.rotation.z = th;
      setRod(tie, V(x0 + 1.15 * Math.cos(th), 1.15 * Math.sin(th), 0), gm.position);
      const ti = TAU * M.frac(u * M.ISS_LAPS); im.position.set(x0 + M.ISS_R * k * Math.cos(ti), M.ISS_R * k * Math.sin(ti), 0.05); im.rotation.z = ti;
    });
    labels.push(mark("지구", () => V(x0, -1.5, 0), 'board'), mark("우주 정거장", () => V(x0 + 1.2, 1.4, 0), 'tick'), mark("정지 궤도", () => V(x0 + 4.8, -5.4, 0), 'tick'));
  }

  return { labels, update(s) { ups.forEach(f => f(s)); } };
}
