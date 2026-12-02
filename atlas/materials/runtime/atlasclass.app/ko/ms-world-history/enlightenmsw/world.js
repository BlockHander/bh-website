// The figure for the Scientific Revolution and the Enlightenment: one scene per idea along +x, the camera flying between them.
// Colour code. Europe (cover, 13.4): red the places where new ideas were published, rising as the years reach them.
// The sky (13.1): red the body at the center (the Earth, then the Sun), blue the Earth once it moves. Newton's cannon
// (13.2): red the shot in flight, gray the shots before it, blue the Earth. The method (13.3): red the step the cycle is
// at, blue reason and evidence at its center. The branches (13.5): red the check being used, paper the three branches.
// The timeline (13.6): red the years reached, blue the founding documents. Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { hexMap, pawn, placed, camAt as cam, mark, mover, sc, smooth, strip, block, temple, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { eu: 0, sky: 44, cannon: 76, method: 108, branches: 140, time: 176 };
const MAP = { eu: { key: 'europe', w: 24, crop: [-11, 32, 36, 62] } };
export const camAt = (lon, lat) => cam(MAP.eu.key, ST.eu, MAP.eu.w, MAP.eu.crop, lon, lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- cover, 13.4: Europe, and where the new ideas were published ----------
  {
    const map = hexMap(asm('land', root, { title: "유럽", sub: "과학 혁명과 계몽주의가 시작된 곳" }), MAP.eu.key, { ...placed(MAP.eu.key, ST.eu, MAP.eu.w, MAP.eu.crop), name: "육지" });
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const pg = asm('places', root, { title: "새로운 생각의 장소", sub: "과학과 정치의 위대한 책이 쓰인 도시들" });
    const posts = M.PLACES.map(p => { const g = new THREE.Group(); g.position.copy(P(p.lon, p.lat, 0)); pg.add(g);
      part(g, cyl(0.06, 1, 10), { pal: 'red', tone: 'hi', name: `${p.name}, ${p.y}: ${p.who}`, pos: [0, 0.5, 0] });
      part(g, new THREE.SphereGeometry(0.16, 16, 10), { pal: 'red', tone: 'hi', name: `${p.name}, ${p.y}: ${p.who}`, pos: [0, 1.05, 0] });
      g.userData.home = null; g.traverse(o => { o.userData.home = null; }); return g; });
    labels.push(...M.PLACES.map((p, i) => mark(`${p.name}<br><small>${p.y}</small>`, () => M.placeOn(p, now) > 0.5 ? P(p.lon, p.lat, 1.5).add(V(0, 0, -0.2)) : null)),
      { ...mark('', () => P(-6, 60, 0.5), 'board'), text: () => `${Math.round(M.euYear(now))}` });
    ups.push(s => { M.PLACES.forEach((p, i) => { const u = M.placeOn(p, s.c); posts[i].visible = u > 0.01; posts[i].scale.set(1, Math.max(u, 1e-3), 1); }); map.flush(); });
  }

  // ---------- 13.1 the sky: the Earth at the center, then the Sun ----------
  {
    const X = ST.sky;
    const og = asm('orbits', root, { title: "궤도", sub: "여기서는 원. 케플러는 1609년에 이것이 타원임을 보였습니다(실제 비율이 아님)" });
    for (const [, r] of M.ORBITS) part(og, new THREE.TorusGeometry(r, 0.02, 6, 96), { pal: 'dark', tone: 'faint', name: "궤도", pos: [X, 0, 0], rot: [Math.PI / 2, 0, 0] });
    const cg = asm('center', root, { title: "중심", sub: "옛 견해는 여기에 지구를 놓았고, 코페르니쿠스는 태양을 놓았습니다" });
    const sunM = mover(cg, new THREE.SphereGeometry(0.6, 32, 20), { pal: 'red', tone: 'mid', name: "태양" });
    const eg = asm('earth', root, { title: "지구", sub: "옛 견해에서는 중심. 새 견해에서는 여러 행성 가운데 하나" });
    const earthM = mover(eg, new THREE.SphereGeometry(0.3, 24, 16), { pal: 'blue', tone: 'mid', name: "지구" });
    const pg = asm('planets', root, { title: "행성", sub: "태양에 가장 가까운 행성: 수성, 금성, 화성" });
    const others = M.ORBITS.map(([nm, r, t], k) => nm === 'Earth' ? null : { r, t, k, m: mover(pg, new THREE.SphereGeometry(0.17, 18, 12), { pal: 'paper', tone: 'mid', name: nm }) }).filter(Boolean);
    const [, rE, tE] = M.ORBITS[2];
    labels.push(mark("태양", () => sunM.position.clone().add(V(0, 1.0, 0))), mark('Earth', () => earthM.position.clone().add(V(0, 0.7, 0))),
      { ...mark('', () => V(X, 0, 4.6), 'board'), text: () => M.helio(now) > 0.5 ? `태양이 중심<br><small>코페르니쿠스, ${M.COPERNICUS}</small>` : "지구가 중심<br><small>고대 그리스 이래로 가르친 옛 견해</small>" });
    ups.push(s => {
      const h = M.helio(s.c), a = M.orbitAngle(tE, s.c, 2);
      // the Sun and the Earth trade places: the one at the center stays put, the other goes round on the Earth's orbit
      const ring = V(X + Math.cos(a) * rE, 0, -Math.sin(a) * rE), mid = V(X, 0, 0);
      sunM.position.copy(ring.clone().lerp(mid, h)); earthM.position.copy(mid.clone().lerp(ring, h));
      for (const o of others) { const b = M.orbitAngle(o.t, s.c, o.k); o.m.position.set(X + Math.cos(b) * o.r, 0, -Math.sin(b) * o.r); }
    });
  }

  // ---------- 13.2 Newton's cannon on a mountain ----------
  {
    const X = ST.cannon, { R, H } = M.CANNON;
    const eg = asm('globe', root, { title: "지구", sub: "중력은 모든 것을 중심으로 끌어당깁니다" });
    part(eg, new THREE.SphereGeometry(R, 48, 32), { pal: 'blue', tone: 'lo', name: "지구", pos: [X, 0, 0] });
    const mg = asm('mountain', root, { title: "아주 높은 산", sub: "뉴턴은 꼭대기, 공기보다 높은 곳에 대포가 있다고 상상했습니다" });
    part(mg, new THREE.ConeGeometry(0.5, H + 0.15, 16), { pal: 'paper', tone: 'mid', name: "산", pos: [X, R + (H + 0.15) / 2 - 0.1, 0] });
    part(mg, box(0.3, 0.08, 0.08, 0.01), { pal: 'dark', tone: 'mid', name: "대포", pos: [X + 0.12, R + H + 0.08, 0] });
    const shots = M.CANNON.shots.map(f => M.path(f).map(([x, y]) => V(X + x, y, 0)));
    const tg = asm('paths', root, { title: "포탄의 경로", sub: "더 빠른 포탄일수록 더 멀리 떨어집니다" });
    const tubes = shots.map((pts, i) => mover(tg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.filter((_, j) => j % 8 === 0 || j === pts.length - 1)), 200, 0.035, 6), { pal: 'dark', tone: 'mid', name: `${i + 1}번째 포탄` }));
    const bg = asm('ball', root, { title: "날아가는 포탄", sub: "내내 지구 쪽으로 떨어지면서 옆으로 빠르게 움직입니다" });
    const ball = mover(bg, new THREE.SphereGeometry(0.13, 16, 12), { pal: 'red', tone: 'hi', name: "대포알" });
    labels.push(mark('mountain', () => V(X - 0.9, R + H + 0.3, 0), 'tick'), mark('Earth', () => V(X, -R - 0.6, 0)),
      { ...mark('', () => V(X, R + 2.2, 0), 'board'), text: () => M.shotOf(now) === M.CANNON.shots.length - 1 ? "충분히 빠르면 지구를 한 바퀴 돌며 떨어집니다. 바로 궤도입니다" : `${M.shotOf(now) + 1}번째 포탄: 땅으로 떨어집니다` });
    ups.push(s => {
      const i = M.shotOf(s.c), u = M.shotU(s.c), pts = shots[i];
      tubes.forEach((t, j) => { t.visible = j < i; });
      sc(ball, 1); ball.position.copy(pts[Math.min(pts.length - 1, Math.floor(u * (pts.length - 1)))]);
    });
  }

  // ---------- 13.3 the scientific method, a cycle ----------
  {
    const X = ST.method, R = 5, n = M.METHOD.length;
    const at = i => { const a = Math.PI / 2 - i * 2 * Math.PI / n; return V(X + R * Math.cos(a), R * Math.sin(a), 0); };
    const rg = asm('cycle', root, { title: "과학적 방법", sub: "질문하고, 시험하고, 관찰하고, 결론을 내리고, 다시 질문합니다" });
    part(rg, new THREE.TorusGeometry(R, 0.06, 8, 120), { pal: 'paper', tone: 'lo', name: "회로", pos: [X, 0, -0.2] });
    const steps = M.METHOD.map((t, i) => part(rg, box(2.4, 1.2, 0.4, 0.06), { pal: 'paper', tone: 'mid', name: t, pos: at(i).toArray() }));
    const ng = asm('step', root, { title: "지금의 단계", sub: "모든 생각은 믿기 전에 시험을 거칩니다" });
    const lit = mover(ng, box(2.5, 1.3, 0.44, 0.06), { pal: 'red', tone: 'hi', name: "이 단계" });
    const token = mover(ng, new THREE.SphereGeometry(0.28, 20, 14), { pal: 'red', tone: 'hi', name: "돌아가는 순환" });
    const cg = asm('reason', root, { title: "이성과 증거", sub: `베이컨(${M.BACON}): 실험에서 배우라. 데카르트(${M.DESCARTES}): 의심한 다음, 한 단계씩 추론하라` });
    part(cg, cyl(1.6, 0.3, 48), { pal: 'blue', tone: 'mid', name: "이성과 증거", pos: [X, 0, 0], rot: [Math.PI / 2, 0, 0] });
    const who = [pawn(cg, { pal: 'paper', name: "프랜시스 베이컨", s: 2.4 }), pawn(cg, { pal: 'paper', name: "르네 데카르트", s: 2.4 })];
    who[0].position.set(X - 0.6, -0.6, 0.3); who[1].position.set(X + 0.6, -0.6, 0.3);
    labels.push(...M.METHOD.map((t, i) => mark(`${i + 1}. ${M.METHOD_SHORT[i]}`, () => at(i).add(V(0, 0, 0.6)))), mark("베이컨", () => V(X - 0.8, -2.1, 0.6), 'tick'), mark("데카르트", () => V(X + 0.8, -2.1, 0.6), 'tick'));
    ups.push(s => {
      const u = M.cycU(s.c), i = M.cycStep(s.c), a = Math.PI / 2 - u * 2 * Math.PI;
      token.position.set(X + R * Math.cos(a), R * Math.sin(a), 0.1);
      lit.position.copy(at(i)).add(V(0, 0, 0.25)); steps.forEach((m, j) => { m.visible = j !== i; });
    });
  }

  // ---------- 13.5 separation of powers: three branches, checking each other ----------
  {
    const X = ST.branches, xs = [-5, 0, 5].map(d => X + d);
    part(root, box(18, 0.2, 9, 0.03), { pal: 'board', tone: 'faint', name: "땅", pos: [X, -0.1, 0] });
    const bg = asm('branches', root, { title: "세 부", sub: "몽테스키외: 어떤 한 사람이나 집단도 모든 권력을 쥐어서는 안 됩니다" });
    const lg = new THREE.Group(); lg.position.set(xs[0], 0, 0); bg.add(lg); temple(lg, { w: 2.6, d: 1.6, h: 1.4, cols: 6, rows: 3, name: "입법부: 법을 만듭니다" });
    block(bg, { w: 2.2, d: 1.6, h: 1.6, name: "행정부: 법을 집행합니다", pos: [xs[1], 0, 0] });
    const jg = new THREE.Group(); jg.position.set(xs[2], 0, 0); bg.add(jg); temple(jg, { w: 2.2, d: 1.6, h: 1.2, cols: 4, rows: 3, name: "사법부: 재판합니다" });
    const kg = asm('check', root, { title: "견제", sub: "한 부가 다른 부를 제한함" });
    const arr = arrow(kg, 'red', { r: 0.07, head: 0.4, headR: 0.18, name: "다른 부에 대한 견제" });
    const top = i => V(xs[i], 2.2, 0);
    labels.push(...M.BRANCHES.map(([n, what, who], i) => mark(`${n}<br><small>${what} · ${who}</small>`, () => V(xs[i], -0.2, 1.6))),
      { ...mark('', () => V(X, 4.4, 0), 'board'), text: () => M.CHECKS[M.chkI(now)][2] });
    ups.push(s => {
      const [a, b] = M.CHECKS[M.chkI(s.c)], u = smooth(0.1, 0.6, M.chkU(s.c)), from = top(a), to = top(b);
      const lift = V(0, 1.2 + 0.4 * Math.abs(a - b), a < b ? 0.5 : -0.5), p0 = from.clone().add(lift.clone().multiplyScalar(0.3));
      const d = to.clone().add(V(0, 0.2, 0)).sub(p0).multiplyScalar(Math.max(u, 0.02));
      setArrow(arr, p0, d);
    });
  }

  // ---------- 13.6 ideas into government: a timeline ----------
  {
    const X = ST.time, T = M.TL;
    const tg = asm('timeline', root, { title: "새로운 과학에서 새로운 정부로", sub: `${T.from}에서 ${T.to}까지` });
    const tl = strip(tg, { at: [X, 0, 0], from: T.from, to: T.to, width: 14, step: 10, label: 50, name: "연표" });
    const sg = asm('ideas', root, { title: "과학과 사상의 책", sub: "코페르니쿠스에서 루소까지" });
    for (const [y, t] of M.EVENTS) if (!M.DOCS.some(d => d.y === y)) part(sg, cyl(0.05, 0.7, 8), { pal: 'dark', tone: 'mid', name: `${y}: ${t}`, pos: [tl.X(y).x, 0.4, -0.3] });
    const dg = asm('docs', root, { title: "건국 문서", sub: "계몽주의의 생각이 법에 쓰였습니다" });
    const docs = M.DOCS.map((d, i) => part(dg, box(0.5, 0.06, 0.7, 0.01), { pal: 'blue', tone: 'mid', name: `${d.y}: ${d.name}`, pos: [tl.X(d.y).x, 0.12 + i * 0.07, 0.6] }));
    const cg = asm('cursor', root, { title: "해", sub: "1530년에서 1800년을 향해 움직이는 중" });
    const cur = mover(cg, new THREE.ConeGeometry(0.16, 0.4, 16).rotateX(Math.PI), { pal: 'red', tone: 'hi', name: "해" });
    const span = mover(cg, box(1, 0.04, 0.2, 0.01), { pal: 'red', tone: 'mid', name: "흐른 햇수" });
    labels.push(...tl.tickLabels(y => `${y}`), { ...mark('', () => V(X, 2.6, 0), 'board'), text: () => { const y = M.tlYear(now), e = M.eventAt(y); return `${Math.round(y)}<br><small>${e ? `${e[0]}: ${e[1]}` : ''}</small>`; } });
    ups.push(s => {
      const y = M.tlYear(s.c), w = (y - T.from) * tl.u;
      cur.position.copy(tl.X(y, 0.9)); span.scale.set(Math.max(w, 1e-3), 1, 1); span.position.copy(tl.X(T.from, 0.02)).add(V(w / 2, 0, -0.05)); span.visible = w > 0.02;
      docs.forEach((m, i) => { m.visible = y >= M.DOCS[i].y; });
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s); } };
}
