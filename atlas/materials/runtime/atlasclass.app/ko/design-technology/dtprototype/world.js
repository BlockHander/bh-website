// The figure: one scene per idea, spread along +x, the camera flying between them page by page. One product runs
// through the chapter: a phone stand whose side profile (model.js SIDE) is extruded, cut, printed and drawn; people are
// ../dt.js's paper figures. Colour code: red is what the page is about (the prototype in focus, stress, the team's path
// through the diamonds, the phone that doesn't fit, the winning concept, the projected views, the nozzle and the laser,
// a failed test); blue the second thing (a moving part, a load, a dimension, a criterion, a successful time).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { graphBoard, dot, rod, setRod } from '../kit.js';
import { V, smooth, ends, mark, live, slab, setStick, fader, fade, cut, person, dim, HIP_STAND } from '../dt.js';
import * as M from './model.js';

export const ST = { stand: 0, fidelity: 40, looks: 80, fea: 120, diamond: 160, spec: 200, matrix: 240, ortho: 280, explode: 320, print: 360, laser: 400, testing: 440 };
const K = 0.06;                                          // world units per mm of the stand
const DEG = Math.PI / 180, TAU = 2 * Math.PI;
const prof = (k = K) => M.SIDE.map(([x, y]) => [x * k, y * k]);
const sideGeo = (depth, bevel = 0.03) => cut(prof(), depth, bevel);
const CX = 47 * K, CY = 44 * K;                          // the profile's middle, for centring
// the phone, leaning on the arm's front face with its bottom on the base: centre and tilt for thickness t (mm)
const A = M.ARM, ux = (A.to[0] - A.from[0]) / A.len, uy = (A.to[1] - A.from[1]) / A.len;
const phoneAt = t => V((A.from[0] + ux * M.PHONE.len / 2 + uy * t / 2) * K, (A.from[1] + uy * M.PHONE.len / 2 - ux * t / 2) * K, 0);
const PHONE_ROT = Math.atan2(-ux, uy);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };
  const phone = (parent, t = M.PHONE.t, name = "휴대폰") => { const m = part(parent, box(t * K, M.PHONE.len * K, M.PHONE.wide * K, 0.08), { pal: 'ink', tone: 'mid', name }); m.rotation.z = PHONE_ROT; return m; };

  // ---------- opener: the finished stand; a phone slides down its arm into place ----------
  {
    const x0 = ST.stand - CX;
    const sg = asm('stand', root, { title: "휴대폰 거치대", sub: "이 단원에서 설계하고, 모델링하고, 시험하는 제품" });
    part(sg, sideGeo(M.WIDTH * K), { pal: 'red', tone: 'mid', name: "받침대", pos: [x0, 0, 0] });
    slab(sg, 14, 0.1, 8, [ST.stand, -0.05, 0], { pal: 'base', tone: 'lo', name: "책상" });
    const pg = asm('phone', root, { title: "전화", sub: `${M.PHONE.len} × ${M.PHONE.wide} × ${M.PHONE.t} mm` });
    const ph = phone(pg); ph.userData.home = null;
    ups.push(s => { const d = M.sweep(M.U(s, 'stand'), 0, 1) * 4.5, p = phoneAt(M.PHONE.t); ph.position.set(x0 + p.x + ux * d, p.y + uy * d, 0); });
  }

  // ---------- A2.2 fidelity: a sketch, a card mock-up, a foam model and a 3D print ----------
  {
    const xs = [-10.5, -3.5, 3.5, 10.5].map(x => ST.fidelity + x - CX), d = M.WIDTH * K;
    const kinds = [['sketch', "스케치", "종이 위의 연필: 몇 분, 거의 무료"], ['mockup', "종이 모형", "카드와 테이프: 한 시간. 크기와 비율"], ['foam', "폼 모델", "깎은 폼: 형태와 손에 쥐는 느낌"], ['printed', "3D 프린트", "PLA로 만든 실제 형태: 몇 시간. 제품에 가까움"]];
    const gs = kinds.map(([k, t, sub]) => asm(k, root, { title: t, sub }));
    // the sketch: the profile drawn as ink lines on a card standing up
    slab(gs[0], 7, 6.4, 0.06, [xs[0] + CX, 2.9, -0.5], { pal: 'board', tone: 'lo', name: "스케치 종이" });
    prof().forEach((p, i, a) => { const q = a[(i + 1) % a.length]; setRod(rod(gs[0], { r: 0.035, pal: 'ink', tone: 'mid', name: "스케치한 선" }), V(xs[0] + p[0], p[1] + 0.3, -0.42), V(xs[0] + q[0], q[1] + 0.3, -0.42)); });
    for (const z of [-d / 2, d / 2]) part(gs[1], sideGeo(0.06, 0), { pal: 'base', tone: 'mid', name: "종이 옆판", pos: [xs[1], 0, z] });
    for (const [x, y] of [[90, 14], [6, 4], [30, 84]]) part(gs[1], box(0.12, 0.3, d, 0.02), { pal: 'base', tone: 'mid', name: "종이 띠", pos: [xs[1] + x * K, y * K, 0] });
    part(gs[2], sideGeo(d, 0), { pal: 'base', tone: 'lo', name: "폼 모델", pos: [xs[2], 0, 0] });
    part(gs[3], sideGeo(d), { pal: 'paper', tone: 'mid', name: "3D 프린트", pos: [xs[3], 0, 0] });
    slab(gs[3], 30, 0.1, 6, [ST.fidelity, -0.05, 0], { pal: 'base', tone: 'lo', name: "실험대" });
    const mg = asm('fidmark', root, { title: "이 시제품", sub: "왼쪽은 충실도가 낮고, 오른쪽은 높음" });
    const ring = part(mg, new THREE.TorusGeometry(3.4, 0.08, 10, 60), { pal: 'red', tone: 'hi', name: "이 시제품" }); ring.rotation.x = Math.PI / 2; ring.userData.home = null;
    const fa = arrow(mg, 'red', { r: 0.06, head: 0.4, headR: 0.18, name: "충실도" }); setArrow(fa, V(ST.fidelity - 13, -1.3, 3.2), V(26, 0, 0));
    labels.push(mark("낮은 충실도", () => V(ST.fidelity - 11.5, -1.9, 3.2), 'tick'), mark("높은 충실도", () => V(ST.fidelity + 11.5, -1.9, 3.2), 'tick'),
      ...kinds.map(([, t], i) => mark(t.replace(/^A /, ''), () => V(xs[i] + CX, 7.2, 0))));
    ups.push(s => { const { k, u } = M.cycle(s, 'fidelity', 4); ring.position.set(xs[k] + CX, 0.06, 0); ring.scale.setScalar(0.9 + 0.1 * Math.sin(Math.PI * u)); });
  }

  // ---------- A2.2 an appearance model and a functional prototype side by side ----------
  {
    const xa = ST.looks - 7 - CX, xf = ST.looks + 4, d = M.WIDTH * K;
    const ag = asm('appearance', root, { title: "외관 모델", sub: "제품처럼 보임: 마감, 색, 비율. 작동하지 않음" });
    part(ag, sideGeo(d), { pal: 'red', tone: 'mid', name: "외관 모델", pos: [xa, 0, 0] });
    const ph = phone(ag, M.PHONE.t, "가짜 휴대폰(칠한 블록)"); const p = phoneAt(M.PHONE.t); ph.position.set(xa + p.x, p.y, 0);
    const fg = asm('functional', root, { title: "기능 시제품", sub: "제품처럼 작동함: 팔의 각도를 시험할 수 있음. 거칠어 보임" });
    part(fg, box(94 * K, 8 * K, d, 0.02), { pal: 'base', tone: 'mid', name: "바닥판(종이)", pos: [xf + 47 * K, 4 * K, 0] });
    part(fg, box(8 * K, 12 * K, d, 0.02), { pal: 'base', tone: 'mid', name: "턱(종이)", pos: [xf + 90 * K, 14 * K, 0] });
    const hg = asm('hinge', root, { title: "조절 가능한 암", sub: "아래쪽에서 핀으로 고정되어 사용자가 각도를 시험할 수 있음" });
    const arm = part(hg, box(12 * K, M.ARM.len * K, d * 0.9, 0.02), { pal: 'blue', tone: 'mid', name: "암(종이, 핀에 연결)" }); arm.userData.home = null;
    part(hg, cyl(0.12, d + 0.3, 16), { pal: 'ink', tone: 'mid', name: "핀", pos: [xf + 67 * K, 8 * K, 0], rot: [Math.PI / 2, 0, 0] });
    slab(fg, 26, 0.1, 6, [ST.looks, -0.05, 0], { pal: 'base', tone: 'lo', name: "실험대" });
    const ang = s => M.sweep(M.U(s, 'looks'), 50, 80);
    labels.push(mark("외관 모델", () => V(xa + CX, 7, 0), 'board'), mark("기능 시제품", () => V(xf + CX, 7, 0), 'board'),
      live(() => V(xf + 67 * K + 1.1, 1.2, d / 2), () => `${M.f(ang(now), 0)}°`, "vec blue"));
    ups.push(s => { const a = ang(s) * DEG, L = M.ARM.len * K; arm.position.set(xf + 67 * K - Math.cos(a) * L / 2, 8 * K + Math.sin(a) * L / 2, 0); arm.rotation.z = Math.PI / 2 - a; });
  }

  // ---------- A2.2 a virtual prototype: the arm as a meshed cantilever, its elements shaded by stress ----------
  {
    const F = M.FEA, k = 0.1, X = 12, n = F.n, L = F.L * k, x0 = ST.fea - L / 2, h = F.h * k, b = 2.4;
    const wg = asm('fixed', root, { title: "고정단", sub: "팔이 베이스와 만나는 곳: 단단하다고 모델링함" });
    slab(wg, 0.5, 4, 4, [x0 - 0.25, 0, 0], { pal: 'dark', tone: 'mid', name: "고정 지지" });
    const mg = asm('mesh', root, { title: "메시", sub: `요소 ${n}개: 소프트웨어가 요소마다 응력을 풉니다` });
    const els = Array.from({ length: n }, (_, i) => {
      const e = part(mg, box(L / n * 0.985, h, b, 0.01), { pal: 'paper', tone: 'mid', name: `원소 ${i + 1}` }); e.userData.home = null;
      const o = part(mg, box(L / n * 0.99, h * 1.01, b * 1.01, 0.01), { pal: 'red', tone: 'mid', name: `요소 ${i + 1}의 응력`, mat: fader('red', 0) }); o.userData.home = null;
      return { e, o, xm: (i + 0.5) / n * F.L };
    });
    const lg = asm('load', root, { title: "하중", sub: `${F.F} N, 팔 꼭대기를 세게 두드림` });
    const ar = arrow(lg, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "짐" });
    labels.push(mark("암은 곧게 그렸으며 처짐은 ×" + X, () => V(ST.fea, -3.6, 0), 'tick'), mark("높은 응력", () => V(x0 + 0.8, 1.6, 0), "vec red"), mark('low', () => V(x0 + L - 0.6, 1.6, 0), 'tick'));
    ups.push(s => {
      const w = M.sweep(M.U(s, 'fea'), 0, 1);
      for (const { e, o, xm } of els) {
        const y = -M.deflAt(xm) * k * X * w, slope = -F.F * xm * (2 * F.L - xm) / (2 * F.E * F.I) * X * w;
        for (const m of [e, o]) { m.position.set(x0 + xm * k, y, 0); m.rotation.z = Math.atan(slope); }
        fade(o, 0.85 * w * M.sigmaAt(xm) / F.sigma);
      }
      const tip = V(x0 + L, -M.deflAt(F.L) * k * X * w + h / 2 + 0.1, 0); setArrow(ar, tip.clone().add(V(0, 0.4 + 1.8 * w, 0)), V(0, -0.4 - 1.8 * w, 0));
    });
  }

  // ---------- B2.1 the double diamond: diverge, converge, twice ----------
  {
    const x0 = ST.diamond, W = 10, H = 3.6;
    const bg = asm('diamonds', root, { title: "더블 다이아몬드", sub: "발견, 정의, 개발, 전달" });
    slab(bg, 2 * W + 2, 2 * H + 2.4, 0.12, [x0, 0, -0.1], { pal: 'board', tone: 'lo', name: "게시판" });
    const pts = [[-W, 0], [-W / 2, H], [0, 0], [-W / 2, -H], [-W, 0], [0, 0], [W / 2, H], [W, 0], [W / 2, -H], [0, 0]];
    pts.slice(0, -1).forEach((p, i) => { if (i === 4) return; setRod(rod(bg, { r: 0.04, pal: 'ink', tone: 'mid', name: "다이아몬드의 가장자리" }), V(x0 + p[0], p[1], 0.05), V(x0 + pts[i + 1][0], pts[i + 1][1], 0.05)); });
    const half = x => H * (1 - Math.abs(((x + W) % W) - W / 2) / (W / 2));    // the diamond's half-height at x
    const tg = asm('ideas', root, { title: "팀의 생각", sub: "많은 선택지로 펼쳤다가 하나로 좁힘" });
    const dots = Array.from({ length: 9 }, () => { const m = dot(tg, { r: 0.16, pal: 'red', name: "선택지" }); m.userData.home = null; return m; });
    ;["발견", "정의", "개발", "전달"].forEach((t, i) => labels.push(mark(t, () => V(x0 - W + W / 4 + i * W / 2, H + 0.6, 0.1), 'board')));
    labels.push(mark('problem', () => V(x0 - W - 0.4, -0.7, 0.1), 'tick'), mark('brief', () => V(x0, -0.7, 0.1), 'tick'), mark('solution', () => V(x0 + W + 0.4, -0.7, 0.1), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'diamond'), x = -W + 2 * W * smooth(0.04, 0.92, u), hh = Math.min(half(Math.min(x, W - 1e-6)), H) * 0.85, o = ends(u, 0.04);
      dots.forEach((m, i) => { m.position.set(x0 + x, hh * (i / 4 - 1), 0.15); m.visible = o > 0.3; });
    });
  }

  // ---------- B2.1 the specification tested: phones of growing thickness; past the gap they no longer fit ----------
  {
    const x0 = ST.spec - CX, d = M.WIDTH * K;
    const sg = asm('specstand', root, { title: "명세대로 만든 거치대", sub: `팔 ${M.f(M.ARM.angle, 1)}°, 턱까지의 틈 ${M.GAP} mm` });
    part(sg, sideGeo(d), { pal: 'paper', tone: 'mid', name: "받침대", pos: [x0, 0, 0] });
    slab(sg, 12, 0.1, 7, [ST.spec, -0.05, 0], { pal: 'base', tone: 'lo', name: "책상" });
    const pg = asm('testphone', root, { title: "두께가 다른 휴대폰", sub: "맨몸 휴대폰부터 두꺼운 케이스를 씌운 휴대폰까지" });
    const ph = part(pg, box(1, M.PHONE.len * K, M.PHONE.wide * K, 0.05), { pal: 'ink', tone: 'mid', name: "휴대폰" }); ph.userData.home = null; ph.rotation.z = PHONE_ROT;
    const bad = part(pg, box(1.01, M.PHONE.len * K * 1.005, M.PHONE.wide * K * 1.01, 0.05), { pal: 'red', tone: 'hi', name: "너무 두꺼움", mat: fader('red', 0) }); bad.userData.home = null; bad.rotation.z = PHONE_ROT;
    const dg = asm('gap', root, { title: "간격", sub: `베이스를 따라 ${M.GAP} mm: 두께 ${M.f(M.MAXT, 1)} mm까지의 휴대 전화가 들어감` });
    const dm = dim(dg, { pal: 'blue', name: "간격" }); dm.set(V(x0 + 74 * K, 8 * K, d / 2 + 0.2), V(x0 + 86 * K, 8 * K, d / 2 + 0.2), V(0, -1.2, 0));
    labels.push(mark(`${M.GAP} mm`, () => dm.mid.clone().add(V(0, -0.35, 0)), "vec blue"), mark(`${M.f(M.ARM.angle, 1)}°`, () => V(x0 + 64 * K, 1.0, d / 2), "vec blue"),
      live(() => ph.position.clone().add(V(1.6, 2.6, 0)), () => { const t = M.phoneT(M.U(now, 'spec')); return `${M.f(t, 1)} mm${t > M.MAXT ? ": 들어가지 않음" : ''}`; }, "vec red"));
    ups.push(s => {
      const t = M.phoneT(M.U(s, 'spec')), over = Math.max(0, t - M.MAXT), p = phoneAt(t);
      // a phone too thick can't drop past the lip: it rides up the arm
      const up = over * 4 * K;
      for (const m of [ph, bad]) { m.scale.x = t * K; m.position.set(x0 + p.x + ux * up, p.y + uy * up, 0); }
      fade(bad, smooth(0, 0.6, over));
    });
  }

  // ---------- B2.1 the decision matrix as stacked bars: each criterion's weighted score added in turn ----------
  {
    const B = graphBoard(root, { at: [ST.matrix - 6 - 0.5 * 3.4, -3.4, 0], x: [0.5, 3.5], y: [0, 40], unit: [3.4, 0.17], grid: [0, 5], ticks: [1, 10] });
    const PAL = ['blue', 'paper', 'dark', 'base'];
    const cg = M.CRIT.map(([c, w]) => asm(`crit_${c}`, root, { title: `${c[0].toUpperCase() + c.slice(1)}(가중치 ${w})`, sub: "5점 만점 점수 × 가중치" }));
    const segs = M.CONCEPTS.map((cn, j) => M.CRIT.map((c, i) => { const m = part(cg[i], box(1, 1, 0.5, 0.02), { pal: PAL[i], tone: 'mid', name: `${cn[0]}: ${c[0]}` }); m.userData.home = null; return m; }));
    const wg = asm('winner', root, { title: "선택된 개념", sub: `${M.CONCEPTS[M.BEST][0]}: ${M.CONCEPTS[M.BEST][1]}, ${M.MAXTOTAL}점 만점에 ${M.TOTALS[M.BEST]}점` });
    const star = dot(wg, { r: 0.3, pal: 'red', name: "가장 높은 합계" }); star.userData.home = null;
    labels.push(...B.tickLabels({ xName: '', yName: "가중 합계", xTicks: false }), ...M.CONCEPTS.map(([n, d], j) => mark(`<b>${n}</b>`, () => B.P(j + 1, 0).add(V(0, -0.6, 0)))),
      ...M.CONCEPTS.map((c, j) => live(() => (M.U(now, 'matrix') > 0.8 ? B.P(j + 1, M.TOTALS[j]).add(V(0, 0.45, 0.3)) : null), () => `${M.TOTALS[j]}`, j === M.BEST ? "vec red" : 'vec')),
      ...M.CRIT.map(([c, w], i) => mark(`${c} ×${w}`, () => B.P(3.5, 36 - 4 * i).add(V(2.1, 0, 0)), 'tick')));
    M.CRIT.forEach((c, i) => { const m = part(cg[i], box(0.4, 0.4, 0.2, 0.02), { pal: PAL[i], tone: 'mid', name: c[0] }); m.position.copy(B.P(3.5, 36 - 4 * i).add(V(2.6, 0, 0))); });
    ups.push(s => {
      const u = M.U(s, 'matrix'), o = 1 - smooth(0.95, 1, u);
      M.CONCEPTS.forEach(([, , sc], j) => {
        let base = 0;
        sc.forEach((v, i) => { const g = smooth(0.04 + 0.18 * i, 0.18 + 0.18 * i, u) * o, h = v * M.CRIT[i][1] * g, m = segs[j][i]; m.visible = h > 0.05; m.scale.set(1.6, Math.max(h, 0.01) * B.uy, 1); m.position.copy(B.P(j + 1, base + h / 2, 0.3)); base += h; });
      });
      star.visible = u > 0.8 && o > 0.5; star.position.copy(B.P(M.BEST + 1, M.TOTALS[M.BEST] + 5, 0.3));
    });
  }

  // ---------- B2.2 orthographic projection: front, top and end views squashed onto the three far planes ----------
  {
    const x0 = ST.ortho, d = M.WIDTH * K, P = 6.5;
    const sg = asm('solid', root, { title: "받침대", sub: "그리는 대상" });
    const geo = sideGeo(d, 0); geo.translate(-CX, -CY, 0);
    part(sg, geo, { pal: 'paper', tone: 'mid', name: "받침대", pos: [x0, 0, 0] });
    const pg = asm('planes', root, { title: "투영면", sub: "대상을 둘러싼 유리 상자" });
    part(pg, box(13, 11, 0.05, 0.01), { pal: 'board', tone: 'faint', name: "앞쪽 면", pos: [x0, 0, -P], mat: shadeMat('board', { opacity: 0.6 }) });
    part(pg, box(13, 0.05, 13, 0.01), { pal: 'board', tone: 'faint', name: "수평면", pos: [x0, -P + 1, 0], mat: shadeMat('board', { opacity: 0.6 }) });
    part(pg, box(0.05, 11, 13, 0.01), { pal: 'board', tone: 'faint', name: "측면", pos: [x0 - P, 0, 0], mat: shadeMat('board', { opacity: 0.6 }) });
    const vg = asm('views', root, { title: "세 개의 도면", sub: "정면, 평면, 측면 투영도: 각각 평평한 도면" });
    const views = [["정면도", [0, 0, -1], 'z'], ["평면도(위에서 본 모습)", [0, -1, 0], 'y'], ["측면도", [-1, 0, 0], 'x']].map(([n, dir, ax]) => {
      const m = part(vg, geo, { pal: 'red', tone: 'hi', name: n, mat: fader('red', 0.7) }); m.userData.home = null; return { m, dir, ax };
    });
    labels.push(mark("정면도", () => V(x0, 4.6, -P), "vec red"), mark('plan', () => V(x0 + 4.5, -P + 1.1, 3), "vec red"), mark("측면도", () => V(x0 - P, 4.6, 0), "vec red"));
    ups.push(s => {
      const w = smooth(0.08, 0.5, M.U(s, 'ortho')) * (1 - smooth(0.88, 0.98, M.U(s, 'ortho')));
      for (const { m, dir, ax } of views) {
        const dist = ax === 'y' ? P - 1 : P;
        m.position.set(x0 + dir[0] * dist * w, dir[1] * dist * w, dir[2] * dist * w);
        m.scale.set(ax === 'x' ? 1 - 0.99 * w : 1, ax === 'y' ? 1 - 0.99 * w : 1, ax === 'z' ? 1 - 0.99 * w : 1);
        fade(m, w > 0.03 ? 0.2 + 0.6 * w : 0);
      }
    });
  }

  // ---------- B2.2 an exploded view of the flat-pack stand ----------
  {
    const x0 = ST.explode - CX, d = M.WIDTH * K, t = M.LASER.sheet * K * 3;
    const sides = [-1, 1].map(sd => { const g = asm(sd < 0 ? 'sideL' : 'sideR', root, { title: `옆판(${sd < 0 ? 'left' : 'right'})`, sub: `${M.LASER.sheet} mm 아크릴, 레이저 절단` }); const m = part(g, sideGeo(t), { pal: sd < 0 ? 'red' : 'paper', tone: 'mid', name: "옆판" }); m.userData.home = null; return { m, sd }; });
    const bg = asm('bars', root, { title: "가로대 세 개", sub: "알루미늄 관, 양옆의 구멍에 끼워 넣음" });
    const BARS = [[90, 14], [6, 4], [30, 82]].map(([x, y]) => { const m = part(bg, cyl(0.16, d, 20), { pal: 'blue', tone: 'mid', name: "가로대", rot: [Math.PI / 2, 0, 0] }); m.userData.home = null; return { m, x: x * K, y: y * K }; });
    const fg = asm('feet', root, { title: "고무 발 네 개", sub: "책상 위에서 미끄러지지 않게 합니다" });
    const feet = [8, 86].flatMap(x => [-1, 1].map(sd => { const m = part(fg, cyl(0.25, 0.18, 20), { pal: 'ink', tone: 'mid', name: "받침" }); m.userData.home = null; return { m, x: x * K, sd }; }));
    const cg = asm('centre', root, { title: "중심선", sub: "부품이 어떻게 다시 맞물리는지 보여 줍니다" });
    for (const b of BARS) setRod(rod(cg, { r: 0.015, pal: 'ink', tone: 'faint', name: "중심선" }), V(x0 + b.x, b.y, -d / 2 - 4), V(x0 + b.x, b.y, d / 2 + 4));
    ups.push(s => {
      const e = M.sweep(M.U(s, 'explode'), 0, 1), dz = 3 * e;
      for (const { m, sd } of sides) m.position.set(x0, 0, sd * (d / 2 + dz));
      for (const b of BARS) b.m.position.set(x0 + b.x, b.y + 1.2 * e * (b.y > 3 ? 1 : 0), 0);
      for (const ft of feet) ft.m.position.set(x0 + ft.x, -0.09 - 1.4 * e, ft.sd * (d / 2 + dz));
    });
  }

  // ---------- B2.2 3D printing: the part built layer by layer, lying on its side, the nozzle tracing each outline ----------
  {
    const x0 = ST.print - CX, z0 = CY, n = M.SHOWN, lh = M.WIDTH * K / n;
    const bg = asm('printer', root, { title: "프린터", sub: "가열된 베드와 움직이는 노즐(FDM)" });
    slab(bg, 10, 0.25, 9, [ST.print, -0.125, 0], { pal: 'dark', tone: 'mid', name: "빌드 플레이트" });
    const pg = asm('part', root, { title: "부품", sub: `${M.PRINT.layer} mm 층 ${M.PRINT.layers}개(${n}개 그림)` });
    const lay = Array.from({ length: n }, (_, i) => { const g = cut(prof(), lh * 0.96, 0).rotateX(-Math.PI / 2).translate(0, lh * 0.48, 0); const m = part(pg, g, { pal: 'paper', tone: 'mid', name: `${i + 1}번째 층`, pos: [x0, i * lh, z0] }); m.userData.home = null; return m; });
    const ng = asm('nozzle', root, { title: "노즐", sub: `녹은 PLA, ${M.PRINT.flow} mm³/s` });
    const head = new THREE.Group(); ng.add(head);
    part(head, new THREE.ConeGeometry(0.22, 0.5, 20).rotateX(Math.PI), { pal: 'red', tone: 'hi', name: "노즐", pos: [0, 0.25, 0] });
    part(head, box(1.2, 0.9, 1.2, 0.05), { pal: 'dark', tone: 'mid', name: "프린트 헤드", pos: [0, 0.95, 0] });
    const gantry = part(ng, box(12, 0.2, 0.3, 0.03), { pal: 'dark', tone: 'lo', name: "갠트리" }); gantry.userData.home = null;
    ups.push(s => {
      const u = M.U(s, 'print'), g = n * smooth(0.03, 0.85, u), done = Math.floor(g), o = 1 - smooth(0.93, 1, u);
      lay.forEach((m, i) => { m.visible = i < done && o > 0.02; });
      const top = Math.min(done, n) * lh, [px, py] = M.pathAt(M.PERIM * (g % 1));
      head.position.set(x0 + px * K, top + 0.02, z0 - py * K); head.visible = done < n;
      gantry.position.set(ST.print, top + 1.2, z0 - py * K); gantry.visible = head.visible;
    });
  }

  // ---------- B2.2 laser cutting: the head traces the outline; the cut part lifts out of the sheet ----------
  {
    const x0 = ST.laser - CX, z0 = CY;
    const sg = asm('sheet', root, { title: "판", sub: `${M.LASER.sheet} mm 아크릴` });
    slab(sg, 9, 0.18, 8, [ST.laser, -0.09, 0], { pal: 'base', tone: 'mid', name: "아크릴 판" });
    const cg = asm('cut', root, { title: "단면", sub: `윤곽 ${M.f(M.PERIM, 0)} mm를 ${M.LASER.speed} mm/s로, 커프 ${M.LASER.kerf} mm` });
    const segs = M.SIDE.map(() => { const m = rod(cg, { r: 0.035, pal: 'red', name: "절단선" }); return m; });
    const pc = part(cg, cut(prof(), 0.18, 0).rotateX(-Math.PI / 2), { pal: 'paper', tone: 'mid', name: "잘린 부품" }); pc.userData.home = null;
    const lg = asm('laser', root, { title: "레이저 헤드", sub: "모은 빔이 좁은 선을 녹여서 증발시킴" });
    const head = part(lg, box(0.8, 1.2, 0.8, 0.05), { pal: 'dark', tone: 'mid', name: "레이저 헤드" }); head.userData.home = null;
    const beam = rod(lg, { r: 0.04, pal: 'red', name: "보" });
    const W = (x, y) => V(x0 + x * K, 0.02, z0 - y * K);
    ups.push(s => {
      const u = M.U(s, 'laser'), dd = M.PERIM * smooth(0.04, 0.7, u), lift = Math.sin(Math.PI * smooth(0.72, 0.98, u)) * 0.9, o = 1 - smooth(0.9, 1, u);
      M.SIDE.forEach((a, i) => { const b = M.SIDE[(i + 1) % M.SIDE.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = Math.min(Math.max((dd - M.CUM[i]) / L, 0), 1);
        segs[i].visible = t > 0 && o > 0.3; if (t > 0) setRod(segs[i], W(a[0], a[1]), W(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)); });
      const [px, py] = M.pathAt(dd), p = W(px, py), on = u > 0.04 && u < 0.7;
      head.position.set(p.x, 2.2, p.z); setRod(beam, p, V(p.x, 1.6, p.z)); beam.visible = on;
      pc.position.set(x0, lift, z0); pc.visible = u > 0.7 && o > 0.05;
    });
  }

  // ---------- B2.2 user testing: six users set the stand up; their times rise as bars, one gives up ----------
  {
    const x0 = ST.testing - 7.5, gap = 3, k = 0.06;
    const ug = asm('users', root, { title: "여섯 명의 시험 사용자", sub: "각자 두꺼운 케이스를 씌운 휴대 전화로 거치대를 설치함" });
    slab(ug, 20, 0.1, 4, [ST.testing, -0.05, 0], { pal: 'base', tone: 'lo', name: "바닥" });
    const tg = asm('times', root, { title: "준비 시간", sub: `성공률 ${M.r0(M.SUCCESS)}%, 성공한 사람들의 평균 ${M.f(M.MEANT, 1)} s` });
    const bars = M.TRIAL.map(([nm, t], i) => {
      const H = (1640 + 60 * Math.sin(i * 2.1)) * 0.0028, w = person(ug, { name: nm }); w.set({ sh: 0.08 }, V(x0 + i * gap, HIP_STAND * H, 0), H);
      const m = part(tg, box(1.1, 1, 0.5, 0.03), { pal: t === null ? 'red' : 'blue', tone: 'mid', name: t === null ? `${nm}: 포기함` : `${nm}: ${t} s` }); m.userData.home = null;
      labels.push(mark(nm, () => V(x0 + i * gap, -0.5, 0.8), 'tick'), live(() => (M.U(now, 'testing') > 0.12 + 0.12 * i ? V(x0 + i * gap, 5.6 + (t ?? M.TIMEOUT) * k + 0.4, 0) : null), () => (t === null ? "포기" : `${t} s`), t === null ? "vec red" : "vec blue"));
      return { m, t: t ?? M.TIMEOUT, x: x0 + i * gap };
    });
    ups.push(s => {
      const u = M.U(s, 'testing'), o = 1 - smooth(0.94, 1, u);
      bars.forEach(({ m, t, x }, i) => { const h = t * k * smooth(0.04 + 0.12 * i, 0.12 + 0.12 * i, u) * o; m.visible = h > 0.02; m.scale.y = Math.max(h, 0.01); m.position.set(x, 5.4 + h / 2, 0); });
    });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
