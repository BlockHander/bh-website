// The figure for Light and rays: one scene per idea, spread along +x. Colour code: red is the light arriving (the
// incident ray, the wave in air), blue the light leaving (the reflected or refracted ray, the wave in glass); in the
// prism red and blue are also the red and blue light themselves. Glass is a pale paper solid; graph paper under the
// paths of 1.2 and 1.3 plots the path length against where the light meets the surface.
import * as THREE from 'three';
import { graphBoard, curve, dot, rod, setRod, V } from '../kit.js';
import { part, box, lines } from '../engine/parts.js';
import { ray, dashed, arc, glassMat, wave, mark, live, fmt } from '../light.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { index: 0, fermat: 32, snell: 64, fiber: 96, prism: 128 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = (s, k) => M.T(s, k);

  // ---------- 1.1 a wave crossing from air into glass: same frequency, shorter wavelength ----------
  {
    const X = ST.index, [x0, x1] = M.IDX.x, n = M.N_GLASS, B = graphBoard(root, { at: [X, 0, 0], x: [x0, x1], y: [-3, 3], unit: 0.45, grid: [1, 1], axes: false });
    const gg = asm('idxGlass', root, { title: "유리", sub: `n = ${n.toFixed(2)}: 빛이 더 느려 파장이 더 짧음` });
    part(gg, box(x1 * 0.45, 6 * 0.45 + 0.5, 0.4, 0.04), { tone: 'mid', name: "유리", mat: glassMat(0.26), pos: [X + x1 * 0.45 / 2, 0, 0.0] });
    const wa = asm('idxAir', root, { title: "공기 중의 파동", sub: `λ₀ = ${M.LAM0} nm` });
    const wg = asm('idxIn', root, { title: "유리 속의 파동", sub: `λ = λ₀/n = ${M.lamIn(n).toFixed(0)} nm` });
    const A = wave(B, wa, { pal: 'red', name: "공기 중의 파동", lift: 0.4 }), G = wave(B, wg, { pal: 'blue', name: "유리 속의 파동", lift: 0.4 });
    // one wavelength marked in each, as a span under the wave
    const la = M.lamIn(M.N_AIR) / M.IDX.per, lg = M.lamIn(n) / M.IDX.per;
    const sa = rod(wa, { r: 0.03, pal: 'red', tone: 'mid', name: "공기 중의 한 파장" }), sg = rod(wg, { r: 0.03, pal: 'blue', tone: 'mid', name: "유리 속의 한 파장" });
    setRod(sa, B.P(-8, -2.4, 0.4), B.P(-8 + la, -2.4, 0.4)); setRod(sg, B.P(4, -2.4, 0.4), B.P(4 + lg, -2.4, 0.4));
    labels.push(mark(`공기 &nbsp;<i>n</i> = ${M.N_AIR.toFixed(2)}`, () => B.P(-11.4, 2.7), 'board'), mark(`유리 &nbsp;<i>n</i> = ${n.toFixed(2)}`, () => B.P(0.6, 2.7), 'board'),
      mark(`<i>λ</i><sub>0</sub> = ${M.LAM0} nm`, () => B.P(-8 + la / 2 - 1.4, -2.9), "vec red"), mark(`<i>λ</i> = ${M.lamIn(n).toFixed(0)} nm`, () => B.P(4 + lg / 2 - 1.2, -2.9), "vec blue"));
    ups.push(s => {
      const c = t(s, 'index');
      A.set(x => M.IDX.amp * Math.sin(M.phaseAt(x, c, n)), x0, 0);
      G.set(x => M.IDX.amp * Math.sin(M.phaseAt(x, c, n)), 0, x1);
    });
  }

  // ---------- 1.2 Fermat: of all paths from A to the mirror to B, light takes the shortest ----------
  {
    const X = ST.fermat, U = 0.62, B = graphBoard(root, { at: [X, 0, 0], x: [-6, 6], y: [-4, 6], unit: U, grid: [1, 1], axes: false });
    const mg = asm('fMirror', root, { title: "평면 거울", sub: "A에서 온 빛이 그 위의 한 점을 거쳐 B에 닿음" });
    part(mg, box(12 * U, 0.22, 1.4, 0.03), { pal: 'base', tone: 'mid', name: "거울", pos: [X, -0.11, 0] });
    const pg = asm('fPath', root, { title: "시험 경로", sub: "A에서 거울 위의 점 P를 거쳐 B로" });
    const path = ray(pg, "시험 경로");
    const ig = asm('fImage', root, { title: "A의 상", sub: "A가 앞에 있는 만큼 거울 뒤에 있음" });
    const back = dashed(ig, "A의 상에서", 16);
    const straight = dashed(ig, "상에서 그은 직선", 22, { pal: 'blue', tone: 'lo' });
    straight(B.P(M.FA.x, -M.FA.y, 0.03), B.P(M.FB.x, M.FB.y, 0.03));
    const da = dot(pg, { name: 'A', pal: 'red' }), db = dot(pg, { name: 'B', pal: 'blue' }), di = dot(ig, { name: "A의 상", pal: 'dark' }), dp = dot(pg, { name: 'P' });
    da.position.copy(B.P(M.FA.x, M.FA.y, 0.06)); db.position.copy(B.P(M.FB.x, M.FB.y, 0.06)); di.position.copy(B.P(M.FA.x, -M.FA.y, 0.06)); dp.userData.home = null;
    // the path length against x, on graph paper below
    const lg = asm('fPlot', root, { title: "x에 따른 경로 길이", sub: `x = ${fmt(M.FX, 0)}에서 최소, θ_i = θ_r인 곳` });
    const P = graphBoard(lg, { at: [X - 1.2, -6.6 - 11 * 0.9, 0], x: [-6, 4], y: [11, 14], unit: [0.62, 0.9], grid: [1, 0.5], ticks: [2, 1], axes: false });
    lines(lg, [...P.P(-6, 11, 0.01).toArray(), ...P.P(4, 11, 0.01).toArray(), ...P.P(-6, 11, 0.01).toArray(), ...P.P(-6, 14, 0.01).toArray()], COLOR.axis);
    curve(P, lg, M.pathRefl, -6, 4, { pal: 'ink', name: "경로 길이" });
    const pd = dot(lg, { name: "이 경로", pal: 'red' }); pd.userData.home = null;
    const md = dot(lg, { name: "최소 경로", pal: 'blue', r: 0.07 }); md.position.copy(P.P(M.FX, M.FMIN, 0.05));
    labels.push(...P.tickLabels({ xName: 'x', yName: 'length' }), mark("<i>A</i>", () => B.P(M.FA.x - 0.7, M.FA.y + 0.2), "vec red"), mark("<i>B</i>", () => B.P(M.FB.x + 0.3, M.FB.y + 0.2), "vec blue"),
      mark("<i>A</i>의 상", () => B.P(M.FA.x - 1.2, -M.FA.y - 0.6)), mark('mirror', () => B.P(4.4, -0.7), 'board'));
    let x = 0;
    labels.push(live(() => B.P(x - 0.3, -0.9), () => "<i>P</i>"), live(() => P.P(x + 0.2, M.pathRefl(x) + 0.35), () => `${M.pathRefl(x).toFixed(2)}`, "vec red"));
    ups.push(s => {
      x = M.fermatX(t(s, 'fermat'));
      path([B.P(M.FA.x, M.FA.y, 0.06), B.P(x, 0, 0.06), B.P(M.FB.x, M.FB.y, 0.06)]);
      back(B.P(M.FA.x, -M.FA.y, 0.04), B.P(x, 0, 0.04));
      dp.position.copy(B.P(x, 0, 0.07)); pd.position.copy(P.P(x, M.pathRefl(x), 0.06));
    });
  }

  // ---------- 1.3 Snell's law as the path of least time: A in air, B in glass ----------
  {
    const X = ST.snell, U = 0.62, B = graphBoard(root, { at: [X, 0, 0], x: [-6, 6], y: [-5, 5], unit: U, grid: [1, 1], axes: false });
    const gg = asm('sGlass', root, { title: "유리", sub: `n = ${M.N2.toFixed(2)}: 빛이 c/n으로 지남` });
    part(gg, box(12 * U + 0.5, 5 * U + 0.3, 0.4, 0.04), { tone: 'mid', name: "유리", mat: glassMat(0.26), pos: [X, -5 * U / 2 - 0.15, 0.0] });
    const pg = asm('sPath', root, { title: "시험 경로", sub: "각 물질에서는 곧고, 경계에서 꺾임" });
    const path = ray(pg, "시험 경로");
    const ng = asm('sNormal', root, { title: "법선", sub: "경로가 지나는 곳. θ₁과 θ₂는 여기서 잼" });
    const nl = dashed(ng, "정규분포", 18, { pal: 'ink', tone: 'mid' });
    const a1 = arc(ng, 'red', 'θ₁'), a2 = arc(ng, 'blue', 'θ₂');
    const da = dot(pg, { name: 'A', pal: 'red' }), db = dot(pg, { name: 'B', pal: 'blue' });
    da.position.copy(B.P(M.SA.x, M.SA.y, 0.3)); db.position.copy(B.P(M.SB.x, M.SB.y, 0.3));
    const lg = asm('sPlot', root, { title: "x에 따른 광학 거리", sub: `n₁·AP + n₂·PB는 x = ${M.SX.toFixed(2)}에서 최소` });
    const P = graphBoard(lg, { at: [X - 0.4, -7.2 - 13.5 * 1.1, 0], x: [-3, 5], y: [13.5, 15.5], unit: [0.62, 1.1], grid: [1, 0.5], ticks: [1, 0.5], axes: false });
    lines(lg, [...P.P(-3, 13.5, 0.01).toArray(), ...P.P(5, 13.5, 0.01).toArray(), ...P.P(-3, 13.5, 0.01).toArray(), ...P.P(-3, 15.5, 0.01).toArray()], COLOR.axis);
    curve(P, lg, M.opl, -3, 5, { pal: 'ink', name: "광학 거리" });
    const pd = dot(lg, { name: "이 경로", pal: 'red' }); pd.userData.home = null;
    const md = dot(lg, { name: "최소 경로", pal: 'blue', r: 0.07 }); md.position.copy(P.P(M.SX, M.SMIN, 0.05));
    let x = 0, th = [0, 0];
    labels.push(...P.tickLabels({ xName: 'x', yName: 'n·length' }), mark("<i>A</i>", () => B.P(M.SA.x - 0.7, M.SA.y + 0.2), "vec red"), mark("<i>B</i>", () => B.P(M.SB.x + 0.3, M.SB.y - 0.2), "vec blue"),
      mark(`공기 &nbsp;<i>n</i> = ${M.N1.toFixed(2)}`, () => B.P(2.4, 0.6), 'board'), mark(`유리 &nbsp;<i>n</i> = ${M.N2.toFixed(2)}`, () => B.P(-5.6, -0.8), 'board'),
      live(() => B.P(x - 1.9, 2.6), () => `<i>θ</i><sub>1</sub> ${th[0].toFixed(0)}°`, "vec red"), live(() => B.P(x + 0.5, -2.4), () => `<i>θ</i><sub>2</sub> ${th[1].toFixed(0)}°`, "vec blue"));
    ups.push(s => {
      x = M.snellX(t(s, 'snell')); th = M.anglesAt(x);
      const o = B.P(x, 0, 0.3);
      path([B.P(M.SA.x, M.SA.y, 0.3), o, B.P(M.SB.x, M.SB.y, 0.3)]);
      nl(B.P(x, 3.6, 0.3), B.P(x, -3.6, 0.3));
      a1.set(o, 1.3, 90, 90 + th[0]); a2.set(o, 1.3, -90, -90 + th[1]);
      pd.position.copy(P.P(x, M.opl(x), 0.06));
    });
  }

  // ---------- 1.4 a step-index fiber: light inside the acceptance cone is trapped by total internal reflection ----------
  {
    const X = ST.fiber, { half: h, len: L, clad: cl } = M.FIB, x0 = X - L / 2;
    const cg = asm('fCore', root, { title: "코어", sub: `n = ${M.CORE}: 빛이 여기를 지남` });
    part(cg, box(L, 2 * h, 1.0, 0.02), { tone: 'mid', name: "코어", mat: glassMat(0.3), pos: [X, 0, 0] });
    const kg = asm('fClad', root, { title: "클래딩", sub: `n = ${M.CLAD}: 조금 낮아서 ${M.CRIT_FIBER.toFixed(1)}°를 넘으면 코어의 벽이 전반사함` });
    for (const sg of [1, -1]) part(kg, box(L, cl, 1.0, 0.02), { pal: 'base', tone: 'lo', name: "클래딩", mat: glassMat(0.5), pos: [X, sg * (h + cl / 2), 0] });
    const ag = asm('fCone', root, { title: "수광 원뿔", sub: `NA = √(n₁² − n₂²) = ${M.NA.toFixed(3)}: 반각 ${M.ACCEPT.toFixed(1)}°` });
    const cone = [1, -1].map(() => dashed(ag, "수광 원뿔의 가장자리", 12, { pal: 'red', tone: 'lo' }));
    const e = V(x0, 0, 0.55);
    cone.forEach((d, i) => { const a = (i ? -1 : 1) * M.ACCEPT * Math.PI / 180; d(e, e.clone().add(V(-Math.cos(a), Math.sin(a), 0).multiplyScalar(3.2))); });
    const ig = asm('fIn', root, { title: "들어가는 빛", sub: "공기에서, 축과 θ의 각으로" });
    const rin = ray(ig, "공기 중의 광선", { legs: 1, pal: 'red' });
    const rg = asm('fGuided', root, { title: "광섬유 속의 빛", sub: "코어의 벽에서 튕김" });
    const rr = ray(rg, "코어 속의 광선", { legs: 14, pal: 'blue' });
    const leak = ray(rg, "클래딩으로 새는 광선", { legs: 1, pal: 'dark', tone: 'lo' });
    let a = 0;
    labels.push(mark(`코어 &nbsp;<i>n</i> = ${M.CORE}`, () => V(X + 2, -h - cl - 0.6, 0), 'board'), mark(`클래딩 &nbsp;<i>n</i> = ${M.CLAD}`, () => V(X + 2, h + cl + 0.6, 0), 'board'),
      live(() => V(x0 - 3.6, 1.1, 0), () => `<i>θ</i> ${a.toFixed(0)}°`, "vec red"), mark(`${M.ACCEPT.toFixed(1)}°`, () => V(x0 - 3.9, -1.3, 0), "vec red"));
    ups.push(s => {
      a = M.fiberIn(t(s, 'fiber'));
      const ar = a * Math.PI / 180, b = M.insideOf(a) * Math.PI / 180, guided = a <= M.ACCEPT;
      rin([e.clone().add(V(-Math.cos(ar), Math.sin(ar), 0).multiplyScalar(3.6)), e]);
      // inside: straight legs between the walls, down first (the ray came in from above)
      const pts = [e.clone()]; let p = e.clone(), dy = -1;
      const dx = Math.tan(b) > 1e-6 ? 1 / Math.tan(b) : 1e6;
      while (p.x < x0 + L - 1e-6 && pts.length < 15) {
        const yT = dy * h, run = Math.abs(yT - p.y) * dx, xe = Math.min(p.x + run, x0 + L);
        p = V(xe, p.y + dy * (xe - p.x) / dx, 0.55); pts.push(p);
        if (!guided) break;
        dy = -dy;
      }
      rr(pts);
      if (!guided && pts.length > 1) { const q = pts[pts.length - 1]; const t2 = M.snellOut(M.CORE, M.CLAD, 90 - M.insideOf(a)); leak([q, q.clone().add(V(Math.sin(t2 * Math.PI / 180), -Math.cos(t2 * Math.PI / 180), 0).multiplyScalar(cl / Math.cos(t2 * Math.PI / 180)))]); }
      else leak([]);
    });
  }

  // ---------- 1.5 a dense-flint prism: red bent less than blue ----------
  {
    const X = ST.prism, s0 = M.PR.side, hgt = s0 * Math.sqrt(3) / 2, base = -hgt / 2;
    const L0 = V(X - s0 / 2, base, 0), R0 = V(X + s0 / 2, base, 0), Ap = V(X, base + hgt, 0);
    const pg = asm('prism', root, { title: "정삼각 프리즘", sub: `밀도가 큰 플린트 유리(N-SF11), 꼭지각 ${M.APEX}°` });
    const sh = new THREE.Shape([new THREE.Vector2(L0.x, L0.y), new THREE.Vector2(R0.x, R0.y), new THREE.Vector2(Ap.x, Ap.y)]);
    part(pg, new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false }).translate(0, 0, -0.8), { tone: 'mid', name: "프리즘", mat: glassMat(0.3) });
    const wg = asm('pWhite', root, { title: "흰빛", sub: "모든 가시광선 파장이 함께" });
    const win = ray(wg, "흰빛", { legs: 1 });
    const cr = asm('pRed', root, { title: "빨간빛", sub: `656 nm: n = ${M.NRED.toFixed(4)}` }), cb = asm('pBlue', root, { title: "파란빛", sub: `486 nm: n = ${M.NBLUE.toFixed(4)}` });
    const red = ray(cr, "빨간빛", { pal: 'red' }), blue = ray(cb, "파란빛", { pal: 'blue' });
    const ng = asm('pNormal', root, { title: "법선", sub: "빛이 들어가는 면에서" });
    const nl = dashed(ng, "정규분포", 14, { pal: 'ink', tone: 'mid' }), a1 = arc(ng, 'ink', "입사각");
    // the entry point: the middle of the left face; its outward normal points at 150°
    const P1 = L0.clone().lerp(Ap, 0.5).setZ(0.85), nOut = V(Math.cos(150 * Math.PI / 180), Math.sin(150 * Math.PI / 180), 0);
    nl(P1.clone().addScaledVector(nOut, 2.4), P1.clone().addScaledVector(nOut, -1.6));
    const rf = { L: R0, R: Ap };
    const dir = deg => V(Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180), 0);
    // where the line from P along d meets the right face
    const hitRight = (P, d) => { const e = rf.R.clone().sub(rf.L), w = P.clone().sub(rf.L), den = d.x * e.y - d.y * e.x; const tt = (e.x * w.y - e.y * w.x) / den; return P.clone().addScaledVector(d, tt).setZ(P.z); };
    let th = 0;
    labels.push(live(() => P1.clone().add(V(-2.6, 1.4, 0)), () => `<i>θ</i> ${th.toFixed(0)}°`, 'vec'),
      live(() => V(X + 6.4, -0.6, 0), () => `${M.prismPath(M.NRED, th).dev.toFixed(1)}°`, "vec red"), live(() => V(X + 6.4, -2.6, 0), () => `${M.prismPath(M.NBLUE, th).dev.toFixed(1)}°`, "vec blue"));
    ups.push(s => {
      th = M.prismIn(t(s, 'prism'));
      const din = dir(-30 + th);                 // the inward normal is at −30°; the ray comes in rotated θ above it
      win([P1.clone().addScaledVector(din, -5), P1]);
      a1.set(P1, 1.2, -30 + 180, -30 + 180 + th);
      for (const [n, set] of [[M.NRED, red], [M.NBLUE, blue]]) {
        const p = M.prismPath(n, th), d2 = dir(-30 + p.t2), P2 = hitRight(P1, d2);
        set([P1, P2, Number.isFinite(p.t4) ? P2.clone().addScaledVector(dir(30 - p.t4), 6.5) : P2]);
      }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
