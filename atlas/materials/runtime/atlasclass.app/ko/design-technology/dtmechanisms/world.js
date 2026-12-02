// The figure: one scene per idea, spread along +x, the camera flying between them page by page. The four motions; a
// crowbar and the three classes of lever; a bell crank and a parallel linkage; spur gears with an idler; a compound
// train; a worm, a rack and pinion and a bevel pair; a belt drive; a pear cam and its follower's graph; a block and
// tackle with its work in and out; a toy car's two-stage gearbox. Colour code: red is what the page is about (the
// moving thing, the effort, the input, the driver gear, the cam's lift, work put in); blue the second thing (the
// load, the output, the driven gear, useful work out).
// Gears are built at module m: pitch radius mz/2. A gear meshing with another is phased so a tooth meets a gap, and
// every gear turns a whole number of teeth over its scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { graphBoard, liveCurve, dot } from '../kit.js';
import { V, smooth, mark, live, slab, stick, setStick, fader, fade, cut } from '../dt.js';
import * as M from './model.js';

export const ST = { motion: 0, lever: 40, link: 80, gears: 120, compound: 160, special: 200, belt: 240, cam: 280, eff: 320, choose: 360 };
const TAU = 2 * Math.PI;
// a spur gear in the x–y plane (axis z): z teeth at module m, w thick, with a hub and a marker on its face
const gearGeo = (z, m, w) => { const r = m * z / 2, ra = r + m, rf = r - 1.25 * m, p = TAU / z, pts = []; for (let i = 0; i < z; i++) { const a = i * p; for (const [rr, da] of [[rf, -0.3], [ra, -0.13], [ra, 0.13], [rf, 0.3]]) pts.push([rr * Math.cos(a + da * p), rr * Math.sin(a + da * p)]); } return cut(pts, w, 0.01); };
function gear(parent, z, m, { w = 0.5, pal = 'paper', name = "기어", at = [0, 0, 0] } = {}) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g);
  part(g, gearGeo(z, m, w), { pal, tone: 'mid', name: `${name}(이 ${z}개)` });
  part(g, cyl(Math.max(m * z * 0.12, 0.25), w + 0.2, 24).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: `${name}: 허브` });
  part(g, box(m * z * 0.32, 0.12, 0.05, 0.02), { pal: 'ink', tone: 'mid', name: `${name}: 표시`, pos: [m * z * 0.24, 0, w / 2 + 0.03] });
  g.z = z; g.m = m;
  return g;
}
// the angle of gear b, meshing with gear a (at angle a.rotation.z) along direction β from a's centre to b's
const meshAngle = (a, b, beta) => beta + Math.PI + Math.PI / b.z - (a.rotation.z - beta) * a.z / b.z;
const helix = (R, len, turns, r) => { const n = turns * 24, pts = Array.from({ length: n + 1 }, (_, i) => V(len * (i / n - 0.5), R * Math.cos(i / n * turns * TAU), R * Math.sin(i / n * turns * TAU))); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, r, 8); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };
  const home = m => { m.userData.home = null; return m; };
  const spin = (g, k) => { g.traverse(o => { if (o.isMesh) o.userData.home = null; }); return g; };

  // ---------- A3.3 the four motions ----------
  {
    const x0 = ST.motion, xs = M.MOTIONS.map((_, i) => x0 + (i - 1.5) * 5.2);
    const gs = M.MOTIONS.map(([n, d, e]) => asm(n, root, { title: n[0].toUpperCase() + n.slice(1), sub: `${d}: ${e}` }));
    slab(gs[0], 5.4, 0.25, 1.6, [xs[0], 0.6, 0], { pal: 'dark', tone: 'mid', name: "레일" });
    const blk = home(part(gs[0], box(1.2, 1, 1.2, 0.08), { pal: 'red', tone: 'hi', name: "움직이는 블록", mat: fader('red', 1) }));
    const wheel = new THREE.Group(); wheel.position.set(xs[1], 2.6, 0); gs[1].add(wheel);
    part(wheel, cyl(2, 0.4, 48).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "바퀴" });
    part(wheel, box(1.9, 0.25, 0.1, 0.02), { pal: 'red', tone: 'hi', name: "바퀴살", pos: [0.95, 0, 0.25] });
    part(gs[1], cyl(0.15, 2.6, 12), { pal: 'ink', tone: 'mid', name: "받침대", pos: [xs[1], 1.3, -0.4] });
    for (const y of [0.9, 2.5]) slab(gs[2], 4.6, 0.2, 1.4, [xs[2], y, 0], { pal: 'dark', tone: 'mid', name: "안내선" });
    const sl = home(part(gs[2], box(1.4, 1.3, 1.1, 0.06), { pal: 'red', tone: 'hi', name: "슬라이더" }));
    const pend = new THREE.Group(); pend.position.set(xs[3], 5, 0); gs[3].add(pend);
    stick(pend, V(0, 0, 0), V(0, -3.6, 0), 0.06, { pal: 'ink', tone: 'mid', name: "진자 막대" });
    part(pend, new THREE.SphereGeometry(0.55, 28, 16), { pal: 'red', tone: 'hi', name: "추", pos: [0, -3.9, 0] });
    slab(gs[3], 2, 0.3, 1, [xs[3], 5.15, 0], { pal: 'dark', tone: 'mid', name: "회전축" });
    slab(gs[0], 27, 0.1, 5, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "땅" });
    const pa = [0, 1, 2, 3].map(() => arrow(gs[0], 'blue', { r: 0.05, head: 0.3, headR: 0.14, name: "움직이는 방향" }));
    labels.push(...M.MOTIONS.map(([n], i) => mark(n, () => V(xs[i], -0.8, 1.4), 'mark')));
    ups.push(s => {
      const u = M.U(s, 'motion'), lin = (u * 2) % 1;
      blk.position.set(xs[0] - 2 + 4 * lin, 1.25, 0); fade(blk, smooth(0, 0.1, lin) * (1 - smooth(0.9, 1, lin)));
      wheel.rotation.z = -TAU * 2 * u;
      const r = Math.sin(TAU * 3 * u); sl.position.set(xs[2] + 1.4 * r, 1.7, 0);
      pend.rotation.z = 0.5 * Math.sin(TAU * 3 * u);
      setArrow(pa[0], V(xs[0] - 1.2, 2.6, 0), V(2.4, 0, 0));
      const v = Math.cos(TAU * 3 * u); setArrow(pa[2], V(xs[2] + 1.4 * r, 3.2, 0), V(1.4 * Math.sign(v) * Math.abs(v) + 0.001, 0, 0), Math.abs(v) > 0.2 ? 1 : 0);
      pa[1].visible = pa[3].visible = false;
    });
  }

  // ---------- A3.3 levers: a crowbar rocking on its fulcrum; the other two classes beside it ----------
  {
    const x0 = ST.lever, L = M.LEVER, k = 6, xf = x0 - 3, yf = 2.2;
    const fg = asm('fulcrum', root, { title: "받침점", sub: "지레가 돌아가는 회전축" });
    part(fg, cyl(0.7, 1.6, 3).rotateX(Math.PI / 2).rotateZ(Math.PI), { pal: 'ink', tone: 'mid', name: "받침점", pos: [xf, yf - 0.95, 0] });
    const bg = asm('crowbar', root, { title: "제1종 지레", sub: `힘 팔 ${L.a} m, 짐 팔 ${L.b} m: MA = ${M.f(L.MA, 0)}` });
    const bar = new THREE.Group(); bar.position.set(xf, yf, 0); bg.add(bar);
    part(bar, box((L.a + L.b) * k, 0.25, 0.6, 0.06), { pal: 'paper', tone: 'mid', name: "지레", pos: [((L.a - L.b) * k) / 2, 0, 0] });
    const lg = asm('lload', root, { title: "하중", sub: `${L.load} N, 받침점에서 ${L.b} m` });
    const ld = home(part(lg, box(1.4, 1.4, 1.4, 0.08), { pal: 'dark', tone: 'mid', name: "짐" }));
    const la = arrow(lg, 'blue', { r: 0.09, head: 0.45, headR: 0.22, name: "짐" });
    const eg = asm('effort', root, { title: "힘(작용력)", sub: `${M.f(L.effort, 0)} N, 받침점에서 ${L.a} m: 짐의 육분의 일을 여섯 배 더 멀리 움직임` });
    const ea = arrow(eg, 'red', { r: 0.07, head: 0.35, headR: 0.17, name: "힘" });
    slab(fg, 16, 0.1, 4, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "땅" });
    // classes 2 and 3, small and still: fulcrum (ink), load (blue), effort (red)
    const cg = asm('classes', root, { title: "제2종과 제3종", sub: "2종: 짐이 가운데(손수레). 3종: 힘이 가운데(핀셋)" });
    [[x0 + 2.6, 'load'], [x0 + 2.6, 'effort']].forEach(([xc, mid], i) => {
      const y = 9 - i * 2.6;
      slab(cg, 5, 0.18, 0.5, [xc + 2.5, y, 0], { pal: 'paper', tone: 'mid', name: `${i + 2}종 지레` });
      part(cg, cyl(0.35, 0.8, 3).rotateX(Math.PI / 2).rotateZ(Math.PI), { pal: 'ink', tone: 'mid', name: "받침점", pos: [xc + 0.2, y - 0.5, 0] });
      const xl = mid === 'load' ? xc + 2.2 : xc + 4.8, xe = mid === 'load' ? xc + 4.8 : xc + 2.2;
      setArrow(arrow(cg, 'blue', { r: 0.05, head: 0.25, headR: 0.12, name: "짐" }), V(xl, y + 0.1, 0.3), V(0, -1.0, 0));
      setArrow(arrow(cg, 'red', { r: 0.05, head: 0.25, headR: 0.12, name: "힘" }), V(xe, y - 1.1, 0.3), V(0, 1.0, 0));
    });
    labels.push(mark("제2종", () => V(x0 + 8.9, 9, 0), 'tick'), mark("제3종", () => V(x0 + 8.9, 6.4, 0), 'tick'), mark('fulcrum', () => V(xf, yf - 2.2, 1), 'mark'),
      live(() => V(xf - L.b * k - 0.3, yf + 3.6, 0), () => `${L.load} N`, "vec blue"), live(() => V(xf + L.a * k, yf + 2.4, 0), () => `${M.f(L.effort, 0)} N`, "vec red"));
    ups.push(s => {
      const th = M.leverAt(M.U(s, 'lever')); bar.rotation.z = th;
      const pl = V(-L.b * k * Math.cos(th), -L.b * k * Math.sin(th), 0).add(bar.position), pe = V(L.a * k * Math.cos(th), L.a * k * Math.sin(th), 0).add(bar.position);
      ld.position.set(pl.x, pl.y + 0.82, 0); ld.rotation.z = th;
      setArrow(la, V(pl.x, pl.y + 3.2, 0.9), V(0, -1.5, 0));
      setArrow(ea, V(pe.x, pe.y + 0.65, 0.4), V(0, -0.5, 0));
    });
  }

  // ---------- A3.3 linkages: a bell crank turning a push through 90°, and a parallel linkage keeping a tray level ----------
  {
    const x0 = ST.link, B = M.BELL, k = 0.03, P = V(x0 - 5, 3.5, 0), a = B.a * k, b = B.b * k;
    const cg = asm('bellcrank', root, { title: "벨 크랭크", sub: `팔 ${B.a} mm와 ${B.b} mm: 밀기가 들어 올리기로 바뀌며, 힘은 절반이고 거리는 두 배` });
    const crank = new THREE.Group(); crank.position.copy(P); cg.add(crank);
    stick(crank, V(0, 0, 0), V(0, -a, 0), 0.16, { pal: 'paper', tone: 'mid', name: "입력 팔" });
    stick(crank, V(0, 0, 0), V(b, 0, 0), 0.16, { pal: 'paper', tone: 'mid', name: "출력 팔" });
    part(cg, new THREE.SphereGeometry(0.3, 20, 12), { pal: 'ink', tone: 'mid', name: "고정 피벗", pos: P.toArray() });
    slab(cg, 1.4, 0.8, 1, [P.x, P.y + 0.2, -0.7], { pal: 'dark', tone: 'mid', name: "설치대" });
    const ig = asm('bellin', root, { title: "입력", sub: `${B.F} N이 ${B.x} mm를 밂` });
    const inRod = home(stick(ig, V(), V(0, 1, 0), 0.08, { pal: 'red', tone: 'hi', name: "입력 막대" })), ia = arrow(ig, 'red', { r: 0.06, head: 0.3, headR: 0.14, name: "입력하는 힘" });
    const og = asm('bellout', root, { title: "출력", sub: `${M.f(B.Fout, 0)} N이 ${M.f(B.xout, 0)} mm를 움직임` });
    const outRod = home(stick(og, V(), V(0, 1, 0), 0.08, { pal: 'blue', tone: 'hi', name: "출력 막대" })), oa = arrow(og, 'blue', { r: 0.06, head: 0.3, headR: 0.14, name: "출력하는 힘" });
    const pg = asm('parallel', root, { title: "평행 링크 장치", sub: "같은 길이의 링크 두 개: 쟁반이 밖으로 휘어 나오는 동안 수평을 유지함" });
    const xb = x0 + 4, L2 = 3.2;
    slab(pg, 4.4, 1.2, 1.6, [xb + 1.6, 0.6, 0], { pal: 'dark', tone: 'mid', name: "상자" });
    const links = [0, 2.4].map(dx => home(stick(pg, V(), V(0, 1, 0), 0.1, { pal: 'paper', tone: 'mid', name: "연결" })));
    const tray = home(part(pg, box(3.4, 0.5, 1.6, 0.06), { pal: 'blue', tone: 'mid', name: "쟁반" }));
    slab(cg, 22, 0.1, 4, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "땅" });
    labels.push(mark('pivot', () => P.clone().add(V(-0.6, 0.7, 0)), 'tick'), mark('in', () => P.clone().add(V(-4.2, -a + 0.4, 0)), "vec red"), mark('out', () => P.clone().add(V(b + 0.5, 2.6, 0)), "vec blue"), mark("평행 링크 장치", () => V(xb + 1.6, -0.8, 1), 'mark'), mark("벨 크랭크", () => V(P.x + 1, -0.8, 1), 'mark'));
    ups.push(s => {
      const u = M.U(s, 'link'), al = 0.3 * Math.sin(TAU * u);
      crank.rotation.z = al;
      const ti = V(a * Math.sin(al), -a * Math.cos(al), 0).add(P), to = V(b * Math.cos(al), b * Math.sin(al), 0).add(P);
      setStick(inRod, ti.clone().add(V(-3.2, 0, 0)), ti); setArrow(ia, ti.clone().add(V(-4.2, 0, 0.2)), V(0.9, 0, 0));
      setStick(outRod, to, to.clone().add(V(0, 2.2, 0))); setArrow(oa, to.clone().add(V(0.5, 0.6, 0.2)), V(0, 0.45 * Math.sign(Math.cos(TAU * u) + 1e-9) + 0.0001, 0), Math.abs(Math.cos(TAU * u)) > 0.15 ? 1 : 0);
      const be = 0.5 + 0.45 * Math.sin(TAU * u);
      const ends = [0, 2.4].map(dx => { const A = V(xb + dx, 1.2, 0), Bp = A.clone().add(V(L2 * Math.cos(be), L2 * Math.sin(be), 0)); return [A, Bp]; });
      ends.forEach(([A, Bp], i) => setStick(links[i], A, Bp));
      tray.position.copy(ends[0][1].clone().lerp(ends[1][1], 0.5)).add(V(0, 0.25, 0));
    });
  }

  // ---------- A3.3 spur gears: a driver, an idler and a driven gear ----------
  {
    const x0 = ST.gears, S = M.SPUR, m = 0.22, r1 = m * S.z1 / 2, ri = m * S.zi / 2, r2 = m * S.z2 / 2, y = 4.2;
    const c1 = x0 - 6.5, ci = c1 + r1 + ri, c2 = ci + ri + r2;
    const g1 = asm('driver', root, { title: "구동 기어", sub: `이 ${S.z1}개, 모터가 ${S.n1} rpm으로 돌림` });
    const gi = asm('idler', root, { title: "아이들러", sub: `이 ${S.zi}개: 방향을 뒤집지만 비는 바꾸지 않음` });
    const g2 = asm('driven', root, { title: "피구동 기어", sub: `이 ${S.z2}개: ${M.r0(S.n2)} rpm, 토크는 세 배` });
    const A = spin(gear(g1, S.z1, m, { pal: 'red', name: "운전사", at: [c1, y, 0] })), I = spin(gear(gi, S.zi, m, { pal: 'paper', name: "아이들러", at: [ci, y, 0] })), D = spin(gear(g2, S.z2, m, { pal: 'blue', name: "피구동 기어", at: [c2, y, 0] }));
    const fr = asm('gframe', root, { title: "액자", sub: "세 축을 잡고 있습니다" });
    slab(fr, c2 - c1 + r2 + 3, 0.4, 0.4, [(c1 + c2) / 2 + 1, y, -0.6], { pal: 'dark', tone: 'lo', name: "문틀" });
    labels.push(live(() => V(c1, y - r1 - 1.2, 0), () => `${S.n1} rpm`, "vec red"), live(() => V(ci, y - ri - 1.0, 0), () => `${M.r0(S.ni)} rpm`, 'mark'), live(() => V(c2, y - r2 - 0.9, 0), () => `${M.r0(S.n2)} rpm`, "vec blue"),
      mark(`${S.z1} T`, () => V(c1, y + r1 + 0.7, 0), 'tick'), mark(`${S.zi} T`, () => V(ci, y + ri + 0.7, 0), 'tick'), mark(`${S.z2} T`, () => V(c2, y + r2 + 0.6, 0), 'tick'));
    ups.push(s => { A.rotation.z = TAU * M.TURNS.gears * M.U(s, 'gears'); I.rotation.z = meshAngle(A, I, 0); D.rotation.z = meshAngle(I, D, 0); });
  }

  // ---------- B3.3 a compound train: two stages on three shafts ----------
  {
    const x0 = ST.compound, C = M.COMP, m = 0.22, rA = m * C.A / 2, rB = m * C.B / 2, rC = m * C.C / 2, rD = m * C.D / 2, y = 4.6, zf = 0.8;
    const cA = x0 - 6.5, cB = cA + rA + rB, cD = cB + rC + rD;
    const ga = asm('gA', root, { title: "기어 A, 모터의 피니언", sub: `이 ${C.A}개, ${C.n} rpm` });
    const gb = asm('gBC', root, { title: "기어 B와 C, 한 축", sub: `B(${C.B})는 A가 구동하고, C(${C.C})는 B에 고정되어 함께 ${M.r0(C.nB)} rpm으로 돕니다` });
    const gd = asm('gD', root, { title: "기어 D, 출력", sub: `이 ${C.D}개: ${M.r0(C.nD)} rpm` });
    const A = spin(gear(ga, C.A, m, { pal: 'red', name: "기어 A", at: [cA, y, 0] })), Bg = spin(gear(gb, C.B, m, { pal: 'paper', name: "기어 B", at: [cB, y, 0] })), Cg = spin(gear(gb, C.C, m, { pal: 'dark', name: "기어 C", at: [cB, y, zf] })), D = spin(gear(gd, C.D, m, { pal: 'blue', name: "기어 D", at: [cD, y, zf] }));
    const sh = asm('shafts', root, { title: "축과 모터", sub: "한 축에 달린 기어는 함께 돕니다" });
    for (const [x, z0] of [[cA, -2], [cB, -0.6], [cD, -0.6]]) part(sh, cyl(0.15, 2.4, 16).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "축", pos: [x, y, z0 + 1.2] });
    part(sh, cyl(1.2, 2.2, 32).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "모터", pos: [cA, y, -1.6] });
    labels.push(...[['A', cA, rA, C.A, "vec red"], ['B', cB, rB, C.B, 'mark'], ['D', cD, rD, C.D, "vec blue"]].map(([n, x, r, z, c]) => mark(`${n} · ${z} T`, () => V(x, y + r + 0.7, 0), c)), mark(`C · ${C.C} T`, () => V(cB + 0.4, y - rC - 0.5, zf + 0.4), 'mark'),
      live(() => V(cA, y - rB - 0.6, 0), () => `${C.n} rpm`, "vec red"), live(() => V(cB, y - rB - 0.6, 0), () => `${M.r0(C.nB)} rpm`, 'mark'), live(() => V(cD, y - rD - 0.6, 0), () => `${M.r0(C.nD)} rpm`, "vec blue"));
    ups.push(s => { A.rotation.z = TAU * M.TURNS.compound * M.U(s, 'compound'); Bg.rotation.z = meshAngle(A, Bg, 0); Cg.rotation.z = Bg.rotation.z; D.rotation.z = meshAngle(Cg, D, 0); });
  }

  // ---------- A3.3 a worm and wheel, a rack and pinion, a bevel pair ----------
  {
    const x0 = ST.special, W = M.WORM, Rk = M.RACK, m = 0.22, rw = m * W.z / 2, xw = x0 - 9, yw = 3.6;
    const wg = asm('worm', root, { title: "웜과 웜 휠", sub: `단조 웜과 이가 ${W.z}개인 웜휠: VR ${W.VR}. 웜휠이 웜을 거꾸로 구동할 수 없음` });
    const wheel = spin(gear(wg, W.z, m, { pal: 'blue', name: "웜 휠", at: [xw, yw, 0] }));
    const worm = new THREE.Group(); worm.position.set(xw, yw + rw + 0.45, 0); wg.add(worm);
    part(worm, cyl(0.42, 3.4, 24).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "웜 코어" });
    part(worm, helix(0.5, 2.8, 4, 0.13), { pal: 'red', tone: 'hi', name: "웜 나사산" });
    part(worm, cyl(0.12, 6, 12).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "웜 축" });
    spin(worm);
    const rg = asm('rack', root, { title: "랙과 피니언", sub: `이가 ${Rk.z}개이고 모듈 ${Rk.m} mm인 피니언이 한 바퀴에 랙을 ${M.f(Rk.travel, 1)} mm 움직임` });
    const rp = 0.22, rr = rp * Rk.z / 2, xp = x0 + 0.5, yp = 4.2, pitch = Math.PI * rp;
    const pin = spin(gear(rg, Rk.z, rp, { pal: 'red', name: "피니언", at: [xp, yp, 0] }));
    const rack = new THREE.Group(); rg.add(rack);
    part(rack, box(14 * pitch, 0.6, 0.5, 0.03), { pal: 'blue', tone: 'mid', name: "랙", pos: [0, -0.3 - 1.25 * rp, 0] });
    for (let i = -7; i < 7; i++) part(rack, box(0.5 * pitch, 2.25 * rp, 0.5, 0.01), { pal: 'blue', tone: 'mid', name: "랙 이", pos: [(i + 0.5) * pitch, 0, 0] });
    spin(rack);
    const bg = asm('bevel', root, { title: "베벨 기어 한 쌍", sub: `이가 ${M.BEVEL.z}개인 원뿔 두 개: 구동이 90° 꺾임` });
    const xb = x0 + 8.2, yb = 4.6;
    const cone = (pal, nm) => { const g = new THREE.Group(); part(g, cyl(1.0, 1.2, 40, 2.2), { pal, tone: 'mid', name: nm }); for (let i = 0; i < M.BEVEL.z; i++) { const a = i * TAU / M.BEVEL.z, t = part(g, box(0.22, 1.25, 0.22, 0.02), { pal, tone: 'mid', name: `${nm}: 이` }); t.position.set(1.65 * Math.cos(a), 0, 1.65 * Math.sin(a)); t.rotation.set(0, -a, 0); t.rotateZ(-0.75); } part(g, cyl(0.12, 3.2, 12), { pal: 'ink', tone: 'mid', name: `${nm}: 축`, pos: [0, -1.4, 0] }); bg.add(g); return spin(g); };
    const b1 = cone('red', "구동 베벨"), b2 = cone('paper', "피구동 베벨");
    b1.position.set(xb, yb - 1.8, 0); b2.position.set(xb - 1.8, yb, 0); b2.rotation.z = -Math.PI / 2;
    slab(wg, 26, 0.1, 5, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "땅" });
    labels.push(mark("웜과 웜 휠", () => V(xw, -0.8, 1.5), 'mark'), mark("랙과 피니언", () => V(xp, -0.8, 1.5), 'mark'), mark("베벨 기어", () => V(xb - 1, -0.8, 1.5), 'mark'));
    ups.push(s => {
      const u = M.U(s, 'special');
      worm.rotation.x = TAU * M.TURNS.special * u; wheel.rotation.z = -TAU * M.TURNS.special * u / W.z;
      const psi = (Math.PI / 2) * Math.sin(TAU * u); pin.rotation.z = psi; rack.position.set(xp + rr * psi, yp - rr, 0);
      b1.rotation.y = TAU * u; b2.rotation.set(TAU * u, 0, -Math.PI / 2);
    });
  }

  // ---------- A3.3 a belt drive: a small driver pulley, a large driven one ----------
  {
    const x0 = ST.belt, Bt = M.BELT, k = 0.03, r1 = Bt.d1 / 2 * k, r2 = Bt.d2 / 2 * k, Dc = 9, y = 4;
    const c1 = V(x0 - Dc / 2 - 1, y, 0), c2 = V(x0 + Dc / 2 - 1, y, 0), al = Math.acos(-(r2 - r1) / Dc), Ls = Math.sqrt(Dc * Dc - (r2 - r1) ** 2);
    const pul = (c, r, pal, nm, g) => { const p = new THREE.Group(); p.position.copy(c); g.add(p); part(p, cyl(r, 0.6, 48).rotateX(Math.PI / 2), { pal, tone: 'mid', name: nm }); part(p, box(r * 0.9, 0.14, 0.05, 0.02), { pal: 'ink', tone: 'mid', name: `${nm}: 표시`, pos: [r * 0.45, 0, 0.33] }); part(p, cyl(0.15, 1.4, 12).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "축" }); return spin(p); };
    const dg = asm('pdriver', root, { title: "구동 풀리", sub: `지름 ${Bt.d1} mm, ${Bt.n1} rpm` }), ng = asm('pdriven', root, { title: "피구동 풀리", sub: `지름 ${Bt.d2} mm, ${M.r0(Bt.n2)} rpm` });
    const P1 = pul(c1, r1, 'red', "구동 풀리", dg), P2 = pul(c2, r2, 'blue', "피구동 풀리", ng);
    const bg = asm('belt', root, { title: "벨트", sub: "한 바퀴 내내 같은 속도로 움직임: 두 풀리의 테두리 속도가 같음" });
    const n = a => V(Math.cos(a), Math.sin(a), 0), bt = 0.09;
    stick(bg, c1.clone().addScaledVector(n(al), r1), c2.clone().addScaledVector(n(al), r2), bt, { pal: 'ink', tone: 'mid', name: "벨트" });
    stick(bg, c1.clone().addScaledVector(n(-al), r1), c2.clone().addScaledVector(n(-al), r2), bt, { pal: 'ink', tone: 'mid', name: "벨트" });
    part(bg, new THREE.TorusGeometry(r2, bt, 8, 64, 2 * al), { pal: 'ink', tone: 'mid', name: "벨트", pos: c2.toArray(), rot: [0, 0, -al] });
    part(bg, new THREE.TorusGeometry(r1, bt, 8, 32, TAU - 2 * al), { pal: 'ink', tone: 'mid', name: "벨트", pos: c1.toArray(), rot: [0, 0, al] });
    // the belt's path, clockwise from the small pulley's top tangent point, for the moving marks
    const segs = [Ls, r2 * 2 * al, Ls, r1 * (TAU - 2 * al)], Ptot = segs.reduce((a, b) => a + b);
    const at = d => { d = ((d % Ptot) + Ptot) % Ptot; if (d < segs[0]) return c1.clone().addScaledVector(n(al), r1).lerp(c2.clone().addScaledVector(n(al), r2), d / segs[0]); d -= segs[0];
      if (d < segs[1]) return c2.clone().addScaledVector(n(al - d / r2), r2); d -= segs[1];
      if (d < segs[2]) return c2.clone().addScaledVector(n(-al), r2).lerp(c1.clone().addScaledVector(n(-al), r1), d / segs[2]); d -= segs[2];
      return c1.clone().addScaledVector(n(-al - d / r1), r1); };
    const marks = Array.from({ length: 12 }, () => home(part(bg, box(0.12, 0.3, 0.3, 0.02), { pal: 'paper', tone: 'hi', name: "벨트 위의 표시", mat: fader('paper', 1) })));
    slab(dg, 1.2, y, 1, [c1.x, y / 2, -0.8], { pal: 'dark', tone: 'lo', name: "모터 브래킷" }); slab(ng, 1.2, y, 1, [c2.x, y / 2, -0.8], { pal: 'dark', tone: 'lo', name: "브래킷" });
    labels.push(live(() => V(c1.x, y - r1 - 1.2, 0.5), () => `${Bt.d1} mm · ${Bt.n1} rpm`, "vec red"), live(() => V(c2.x, y - r2 - 0.8, 0.5), () => `${Bt.d2} mm · ${M.r0(Bt.n2)} rpm`, "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'belt'), th = TAU * M.TURNS.belt * u, o = smooth(0, 0.04, u) * (1 - smooth(0.96, 1, u));
      P1.rotation.z = -th; P2.rotation.z = -th * r1 / r2;
      marks.forEach((m, i) => { m.position.copy(at(i * Ptot / 12 + th * r1)).add(V(0, 0, 0.12)); fade(m, o); });
    });
  }

  // ---------- A3.3 a pear cam turning under a knife-edge follower; the follower's lift graphed ----------
  {
    const x0 = ST.cam, C = M.CAM, k = 0.1, cx = x0 - 6, cy = 2.8;
    const pts = Array.from({ length: 180 }, (_, i) => { const p = i / 180 * TAU, r = (C.R0 + M.lift(p)) * k; return [r * Math.cos(p), r * Math.sin(p)]; });
    const cg = asm('cam', root, { title: "배 모양 캠", sub: `기초원 ${C.R0} mm. 종동절을 ${C.lift} mm 들어 올리는 코` });
    const cam = new THREE.Group(); cam.position.set(cx, cy, 0); cg.add(cam);
    part(cam, cut(pts, 0.6, 0.02), { pal: 'red', tone: 'mid', name: "Cam" });
    part(cam, cyl(0.2, 1.2, 16).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "캠축" });
    spin(cam);
    const fg = asm('follower', root, { title: "종동절", sub: "캠 위에 눌려 있는 칼날형 종동절: 캠이 돌면 오르내림" });
    const fol = home(part(fg, cyl(0.16, 4, 16), { pal: 'blue', tone: 'hi', name: "종동절" })), tip = home(part(fg, cyl(0.16, 0.4, 16, 0.01), { pal: 'blue', tone: 'hi', name: "종동절 끝" }));
    for (const s of [-1, 1]) slab(fg, 0.3, 2, 1, [cx + s * 0.45, cy + 6, 0], { pal: 'dark', tone: 'mid', name: "안내선" });
    const B = graphBoard(root, { at: [x0 - 1.5, 1, 0], x: [0, 360], y: [0, 15], unit: [0.03, 0.3], grid: [45, 5], ticks: [90, 5] });
    const gg = asm('liftgraph', root, { title: "변위 그래프", sub: "반 바퀴 동안 정지, 사분의 일 바퀴 동안 상승, 사분의 일 바퀴 동안 하강" });
    const lc = liveCurve(B, gg, { pal: 'blue', r: 0.06, name: "각도에 따른 상승 높이" }), pd = home(dot(gg, { r: 0.16, pal: 'blue', name: "현재" }));
    const top = M.camTop;
    labels.push(...B.tickLabels({ xName: "캠 각도(°)", yName: "상승 높이(mm)" }), mark('dwell', () => B.P(90, 1.5), 'tick'), mark('rise', () => B.P(205, 9), 'tick'), mark('fall', () => B.P(330, 9), 'tick'),
      live(() => V(cx + 1.3, cy + (C.R0 + C.lift) * k + 3.2, 0), () => `상승 ${M.f(top(TAU * M.U(now, 'cam')), 1)} mm`, "vec blue"));
    ups.push(s => {
      const psi = TAU * M.U(s, 'cam'), h = top(psi), yt = cy + (C.R0 + h) * k;
      cam.rotation.z = psi - Math.PI / 2; tip.position.set(cx, yt + 0.2, 0.4); fol.position.set(cx, yt + 2.4, 0.4);
      // the graph plotted in cam angle turned so far, so each turn redraws it
      const deg = psi * 180 / Math.PI; lc.set(d => top(d * Math.PI / 180), 0, Math.max(deg, 0.5)); pd.position.copy(B.P(deg, h, 0.08));
    });
  }

  // ---------- A3.3 efficiency: a block and tackle; work in against useful work out ----------
  {
    const x0 = ST.eff, Tk = M.TACKLE, k = 3, xs = x0 - 6, yu = 9;
    const ug = asm('upper', root, { title: "고정 도르래", sub: "빔에 매달린 두 개의 도르래" });
    slab(ug, 6, 0.5, 2, [xs, yu + 1.3, 0], { pal: 'dark', tone: 'mid', name: "보" });
    for (const dx of [-0.6, 0.6]) part(ug, cyl(0.6, 0.3, 32).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "도르래", pos: [xs + dx, yu, 0] });
    const lg = asm('lower', root, { title: "움직 도르래와 하중", sub: `${Tk.load} N, 줄 ${Tk.n}구간이 붙들고 있음` });
    const low = new THREE.Group(); lg.add(low);
    for (const dx of [-0.6, 0.6]) part(low, cyl(0.6, 0.3, 32).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "도르래", pos: [dx, 0, 0] });
    part(low, box(1.8, 1.4, 1.4, 0.08), { pal: 'dark', tone: 'mid', name: "짐", pos: [0, -1.8, 0] });
    spin(low);
    const rg = asm('rope', root, { title: "줄", sub: `${Tk.n}구간이 하중을 지므로 힘 쪽 끝은 ${Tk.n}배 더 움직임` });
    const ropes = [-1.2, -0.0, 0.0, 1.2].map(() => home(stick(rg, V(), V(0, 1, 0), 0.05, { pal: 'ink', tone: 'mid', name: "줄" })));
    const fx = xs + 1.55, eRope = home(stick(rg, V(), V(0, 1, 0), 0.05, { pal: 'red', tone: 'hi', name: "힘을 주는 밧줄" }));
    const eg = asm('teffort', root, { title: "힘(작용력)", sub: `${Tk.effort} N` }), ea = arrow(eg, 'red', { r: 0.07, head: 0.35, headR: 0.17, name: "힘" });
    const B = graphBoard(root, { at: [x0 + 1, 0.5, 0], x: [0.5, 2.5], y: [0, 500], unit: [2.6, 0.014], grid: [0, 100], ticks: [1, 100] });
    const wg = asm('work', root, { title: "입력한 일과 출력한 일", sub: `입력: ${Tk.effort} N × ${Tk.n * Tk.h} m. 출력: ${Tk.load} N × ${Tk.h} m` });
    const wb = [['red', "들어가는 일"], ['blue', "유용한 출력 일"]].map(([pal, nm]) => { const b = home(part(wg, new THREE.BoxGeometry(1, 1, 1), { pal, tone: 'mid', name: nm })); return b; });
    slab(rg, 14, 0.1, 4, [x0 - 2, -0.05, 0], { pal: 'base', tone: 'lo', name: "땅" });
    labels.push(...B.tickLabels({ xName: '', yName: "일(J)", xTicks: false }), mark('in', () => B.P(1, 0).add(V(0, -0.4, 0)), 'mark'), mark('out', () => B.P(2, 0).add(V(0, -0.4, 0)), 'mark'),
      live(() => B.P(1, Tk.win * M.hoistAt(M.U(now, 'eff'))).add(V(0, 0.4, 0.3)), () => `${M.r0(Tk.win * M.hoistAt(M.U(now, 'eff')))} J`, "vec red"), live(() => B.P(2, Tk.wout * M.hoistAt(M.U(now, 'eff'))).add(V(0, 0.4, 0.3)), () => `${M.r0(Tk.wout * M.hoistAt(M.U(now, 'eff')))} J`, "vec blue"),
      live(() => V(xs - 2.6, 3.4, 0), () => `${M.f(Tk.h * M.hoistAt(M.U(now, 'eff')), 2)} m 들어 올림`, "vec blue"), live(() => V(fx + 1.7, 1.2, 0), () => `${M.f(Tk.n * Tk.h * M.hoistAt(M.U(now, 'eff')), 2)} m 당김`, "vec red"));
    ups.push(s => {
      const w = M.hoistAt(M.U(s, 'eff')), yl = 4.2 + Tk.h * k * w, ye = 4.8 - Tk.n * Tk.h * k * w;
      low.position.set(xs, yl, 0);
      [-1.2, -0.08, 0.08, 1.2].forEach((dx, i) => setStick(ropes[i], V(xs + dx, yl, 0.18), V(xs + dx, yu, 0.18)));
      setStick(eRope, V(fx, yu, 0.18), V(fx, ye, 0.18)); setArrow(ea, V(fx, ye - 0.1, 0.3), V(0, -1.2, 0));
      wb.forEach((b, i) => { const h = (i ? Tk.wout : Tk.win) * w; b.visible = h > 1; b.position.copy(B.P(i + 1, h / 2, 0.06)); b.scale.set(0.6 * B.ux, Math.max(h * B.uy, 0.001), 0.1); });
    });
  }

  // ---------- B3.3 choosing: a toy car's two-stage gearbox from a fast motor to slow wheels ----------
  {
    const x0 = ST.choose, Cr = M.CAR, m = 0.16, rp = m * Cr.p / 2, r1 = m * Cr.g1 / 2, r2 = m * Cr.g2 / 2, y = 5.2, zf = 0.7;
    const cp = x0 - 6, c1 = cp + rp + r1, c2 = c1 + rp + r2;
    const mg = asm('motor', root, { title: "모터와 피니언", sub: `${Cr.motor} rpm, 이가 ${Cr.p}개인 피니언` });
    part(mg, cyl(1.1, 2.4, 32).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "모터", pos: [cp, y, -1.6] });
    const P = spin(gear(mg, Cr.p, m, { pal: 'red', name: "모터 피니언", at: [cp, y, 0] }));
    const sg = asm('stage1', root, { title: "첫 번째 단", sub: `이 ${Cr.p} → ${Cr.g1}개: VR ${Cr.VR1}. 같은 축 위의 이 ${Cr.p}개짜리 피니언이 다음 단을 구동함` });
    const G1 = spin(gear(sg, Cr.g1, m, { pal: 'paper', name: "첫 번째 단의 기어", at: [c1, y, 0] })), P2 = spin(gear(sg, Cr.p, m, { pal: 'dark', name: "두 번째 피니언", at: [c1, y, zf] }));
    const wg = asm('stage2', root, { title: "두 번째 단과 바퀴", sub: `이 ${Cr.p} → ${Cr.g2}개: VR ${Cr.VR2}. 차축은 ${Cr.wheel} rpm으로 돎` });
    const G2 = spin(gear(wg, Cr.g2, m, { pal: 'blue', name: "차축 기어", at: [c2, y, zf] }));
    const wh = new THREE.Group(); wh.position.set(c2, y, -1.2); wg.add(wh);
    part(wh, cyl(5.4, 0.8, 48).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "바퀴" });
    part(wh, box(4.6, 0.3, 0.1, 0.02), { pal: 'paper', tone: 'mid', name: "바퀴: 표시", pos: [2.3, 0, 0.45] });
    part(wh, cyl(0.15, 3, 12).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "축", pos: [0, 0, 1] });
    spin(wh);
    slab(wg, 24, 0.1, 5, [x0, y - 5.45, 0], { pal: 'base', tone: 'lo', name: "바닥" });
    labels.push(live(() => V(cp, y + rp + 1.4, 0.5), () => `${Cr.motor} rpm`, "vec red"), live(() => V(c1, y + r1 + 0.6, 0.5), () => `${M.r0(Cr.motor / Cr.VR1)} rpm`, 'mark'), live(() => V(c2 + 1, y + r2 + 1.6, 0.5), () => `${Cr.wheel} rpm`, "vec blue"));
    ups.push(s => { P.rotation.z = TAU * M.TURNS.choose * M.U(s, 'choose'); G1.rotation.z = meshAngle(P, G1, 0); P2.rotation.z = G1.rotation.z; G2.rotation.z = meshAngle(P2, G2, 0); wh.rotation.z = G2.rotation.z; });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
