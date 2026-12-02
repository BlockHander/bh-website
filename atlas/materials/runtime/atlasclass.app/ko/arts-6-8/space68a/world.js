// The figure for drawing space: one scene per idea along +x, the camera flying between them page by page.
// The first two scenes are the real construction: a glass picture plane between an eye and paper solids, each point
// drawn where its ray to the eye crosses the glass. The next two are drawings on a paper board: the horizon line, the
// vanishing points and a box's edges as rods. The last is ridges cut from paper, paler with distance.
// Colour code: red is the drawing (what lands on the glass, the vanishing point, the moving post); blue is eye level
// (the horizon line, the far air). One unit is one foot. Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { V, mark, live, slab, fader, setO, cut, block, place, rod, setRod, lerp } from '../arts.js';
import * as M from './model.js';

export const ST = { open: 0, cues: 40, one: 80, two: 120, air: 160 };
const BALL = new THREE.SphereGeometry(1, 20, 14);

// the glass and the eye, shared by the first two scenes; P(x, y) is a point drawn on the glass
function glassAndEye(asm, root, X) {
  const gl = asm(`glass_${X}`, root, { title: "화면(화면 평면)", sub: "세상을 따라 그리는 유리 한 장" });
  part(gl, box(12, 9, 0.06, 0.02), { pal: 'base', tone: 'lo', name: "화면(유리)", pos: [X, 4.5, 0], mat: fader('base', 0.25) });
  slab(root, 16, 0.1, 22, [X, -0.05, -7], { pal: 'base', tone: 'faint', name: "땅" });
  const ey = asm(`eye_${X}`, root, { title: "눈", sub: `유리 앞 ${M.D}피트, 높이 ${M.EYE}피트` });
  const e = part(ey, BALL, { pal: 'ink', tone: 'hi', name: "눈", pos: [X, M.EYE, M.D] }); e.scale.setScalar(0.25);
  return { P: (x, y) => V(X + x, y, 0.06), eye: V(X, M.EYE, M.D) };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a box behind the glass; rays from its corners to the eye; its drawing on the glass ----------
  {
    const X = ST.open, { P, eye } = glassAndEye(asm, root, X), x0 = 0.6;
    const bx = asm('box0', root, { title: "상자", sub: `한 변이 ${M.BOX}피트, 유리 뒤 ${M.NEAR}피트와 ${M.FAR}피트 사이를 미끄러짐` });
    const cube = part(bx, box(M.BOX, M.BOX, M.BOX, 0.04), { pal: 'paper', tone: 'mid', name: "상자" }); cube.userData.home = null;
    const ry = asm('rays', root, { title: "눈으로 가는 광선", sub: "각 모서리에서 곧장 눈으로" });
    const rays = Array.from({ length: 8 }, () => rod(ry, { r: 0.018, pal: 'dark', tone: 'lo', name: "모서리에서 눈까지의 선" }));
    const dr = asm('drawing', root, { title: "그림", sub: "선이 유리와 만나는 곳" });
    const edges = Array.from({ length: 12 }, () => rod(dr, { r: 0.04, pal: 'red', tone: 'hi', name: "그려진 상자의 모서리" }));
    const E12 = [[0, 1], [1, 3], [3, 2], [2, 0], [4, 5], [5, 7], [7, 6], [6, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    let d = M.NEAR;
    labels.push(mark('eye', () => eye.clone().add(V(0, 0.6, 0)), 'tick'), mark("화면 평면", () => V(X - 5.6, 9.4, 0), 'board'),
      live(() => V(X + 4, 7.6, 0.1), () => `그려진 폭 ${(M.BOX * M.scaleAt(-d)).toFixed(2)} ft`, "vec red"));
    ups.push(s => {
      d = M.boxDepth(s); cube.position.set(X + x0 + M.BOX / 2, M.BOX / 2, -d - M.BOX / 2);
      const C = [0, 1].flatMap(k => [0, 1].flatMap(j => [0, 1].map(i => [x0 + i * M.BOX, j * M.BOX, -d - k * M.BOX])));
      C.forEach((c, i) => setRod(rays[i], V(X + c[0], c[1], c[2]), eye));
      const p = C.map(c => { const [x, y] = M.project(c); return P(x, y); });
      E12.forEach(([a, b], i) => setRod(edges[i], p[a], p[b]));
    });
  }

  // ---------- 3.1 depth cues: posts the same height at three distances, and what the glass shows ----------
  {
    const X = ST.cues, { P, eye } = glassAndEye(asm, root, X), xs = [-1.2, -1.5, 1.8], R = 0.3;
    const po = asm('posts', root, { title: "기둥 세 개", sub: `높이 각 ${M.POST}피트, 유리 뒤 ${M.POSTS.join(', ')}피트` });
    const POSTG = cyl(R, M.POST, 20);
    const wk = asm('walkerPost', root, { title: "움직이는 기둥", sub: `뒤로 ${M.POSTS[0]}피트에서 ${M.POSTS[2]}피트까지 걸어갔다가 돌아옴` });
    const posts = M.POSTS.map((d, i) => { const m = part(i === 2 ? wk : po, POSTG, { pal: i === 2 ? 'red' : 'paper', name: `${d}피트 뒤의 기둥` }); m.userData.home = null; m.position.set(X + xs[i], M.POST / 2, -d); return m; });
    const dr = asm('drawn', root, { title: "유리 위의 그림", sub: "더 먼 기둥: 더 작고, 더 높고, 가려짐" });
    const strips = M.POSTS.map((_, i) => block(dr, i === 2 ? 'red' : 'ink', `그려진 기둥 ${i + 1}`, { tone: 'hi' }));
    const ry = asm('rays1', root, { title: "선", sub: "움직이는 기둥의 꼭대기와 아래쪽 끝에서 눈까지" });
    const rays = [0, 1].map(() => rod(ry, { r: 0.018, pal: 'dark', tone: 'lo', name: "눈까지의 선" }));
    let dw = M.POSTS[0];
    labels.push(live(() => P(-3.6, 1.0).add(V(-1.6, 0, 0)), () => `가까움: 그려진 크기 ${M.drawnHeight(M.POSTS[0]).toFixed(1)} ft`, 'tick'),
      live(() => P(2.5, 8.2), () => `${dw.toFixed(0)} ft 뒤: 그려진 높이 ${M.drawnHeight(dw).toFixed(2)} ft`, "vec red"));
    ups.push(s => {
      dw = M.walker(s); posts[2].position.z = -dw;
      [M.POSTS[0], M.POSTS[1], dw].forEach((d, i) => {
        const t = M.scaleAt(-d), b = M.drawnBase(d), x = xs[i] * t;
        const z = 0.05 + 0.12 * (1 - d / M.POSTS[2]);                  // nearer posts drawn over farther ones: overlap
        place(strips[i], X + x - R * t, X + x + R * t, b, b + M.POST * t, z, z + 0.02);
      });
      setRod(rays[0], V(X + xs[2], M.POST, -dw), eye); setRod(rays[1], V(X + xs[2], 0, -dw), eye);
    });
  }

  // ---------- 3.2 one-point perspective: a box on a drawing board, its depth lines meeting at one point ----------
  {
    const X = ST.one, Y = 3, S = 3.2, Q = (x, y) => V(X + x, Y + y, 0.12);
    slab(root, 22, 12, 0.16, [X, Y, -0.1], { pal: 'board', tone: 'faint', name: "그림" });
    const hz = asm('horizon1', root, { title: "수평선", sub: "그림을 가로질러 그린 나의 눈높이" });
    setRod(rod(hz, { r: 0.04, pal: 'blue', tone: 'hi', name: "수평선" }), Q(-10.5, 0), Q(10.5, 0));
    const vp = asm('vp1', root, { title: "소실점", sub: "나에게서 곧장 멀어지는 선들이 만나는 곳" });
    const dot = part(vp, BALL, { pal: 'red', tone: 'hi', name: "소실점", pos: Q(...M.VP).toArray() }); dot.scale.setScalar(0.22);
    const bx = asm('box1', root, { title: "상자", sub: "정사각형 그대로인 앞면, 뒤로 달아나는 옆면" });
    const front = block(bx, 'paper', "앞면(정사각형 그대로)");
    const edges = Array.from({ length: 8 }, () => rod(bx, { r: 0.045, pal: 'ink', tone: 'hi', name: "상자의 모서리" }));
    const og = asm('orth1', root, { title: "직교선", sub: "각 모서리에서 소실점으로 향하는 안내선" });
    const orth = Array.from({ length: 4 }, () => rod(og, { r: 0.018, pal: 'dark', tone: 'lo', name: "소실선(안내선)" }));
    labels.push(mark("수평선(눈높이)", Q(-10.2, 0.6), 'board'), mark("소실점", Q(0.4, -0.7), "vec red"));
    ups.push(s => {
      const { x, y } = M.box1(s), F = [[x, y], [x + S, y], [x + S, y + S], [x, y + S]], B = F.map(p => M.toward(p, M.VP, M.DEPTH1));
      place(front, X + x, X + x + S, Y + y, Y + y + S, 0.08, 0.12);
      F.forEach((p, i) => { setRod(orth[i], Q(...p), Q(...M.VP)); setRod(edges[i], Q(...p), Q(...B[i])); setRod(edges[4 + i], Q(...B[i]), Q(...B[(i + 1) % 4])); });
    });
  }

  // ---------- 3.3 two-point perspective: a box corner-first, rising past the horizon ----------
  {
    const X = ST.two, Y = 3, Q = (x, y) => V(X + x, Y + y, 0.12), [L, R] = M.VP2;
    slab(root, 22, 12, 0.16, [X, Y, -0.1], { pal: 'board', tone: 'faint', name: "그림" });
    const hz = asm('horizon2', root, { title: "수평선", sub: "눈높이" });
    setRod(rod(hz, { r: 0.04, pal: 'blue', tone: 'hi', name: "수평선" }), Q(-10.5, 0), Q(10.5, 0));
    const vp = asm('vp2', root, { title: "소실점 둘", sub: "멀어지는 모서리 묶음마다 하나씩" });
    for (const p of M.VP2) part(vp, BALL, { pal: 'red', tone: 'hi', name: "소실점", pos: Q(...p).toArray() }).scale.setScalar(0.22);
    const bx = asm('box2', root, { title: "상자", sub: "가장 가까운 모서리가 나를 향함" });
    const edges = Array.from({ length: 12 }, (_, i) => rod(bx, { r: i === 0 ? 0.07 : 0.045, pal: 'ink', tone: 'hi', name: i === 0 ? "가장 가까운 모서리" : "상자의 모서리" }));
    const gl = asm('guides2', root, { title: "안내선", sub: "가장 가까운 모서리에서 각 소실점으로" });
    const guides = Array.from({ length: 4 }, () => rod(gl, { r: 0.016, pal: 'dark', tone: 'lo', name: "안내선" }));
    let y0 = 0;
    labels.push(mark("수평선", Q(-10.2, 0.6), 'board'), live(() => Q(0, y0 + M.EDGE + 1.4), () => `보이는 면: ${M.seen(y0)}`, 'vec'));
    ups.push(s => {
      y0 = M.box2y(s);
      const b = [0, y0], t = [0, y0 + M.EDGE], lb = M.toward(b, L, M.SIDE[0]), lt = M.toward(t, L, M.SIDE[0]), rb = M.toward(b, R, M.SIDE[1]), rt = M.toward(t, R, M.SIDE[1]);
      const bt = M.cross(lt, R, rt, L), bb = M.cross(lb, R, rb, L);   // the back corners, top and bottom
      const segs = [[b, t], [lb, lt], [rb, rt], [t, lt], [t, rt], [b, lb], [b, rb], [lt, bt], [rt, bt], [lb, bb], [rb, bb], [bb, bt]];
      segs.forEach(([p, q], i) => setRod(edges[i], Q(...p), Q(...q)));
      [[t, L], [b, L], [t, R], [b, R]].forEach(([p, q], i) => setRod(guides[i], Q(...p), Q(...q)));
    });
  }

  // ---------- 3.4 atmospheric perspective: ridges paler and bluer with distance; a tree walking back ----------
  {
    const X = ST.air;
    const rg = asm('ridges', root, { title: "능선 네 개", sub: "가장 가까운 것은 어둡고 선명하게, 가장 먼 것은 옅고 푸르게" });
    const top = (k, x) => 3.2 + 1.1 * k + 0.9 * Math.sin(0.8 * x + 1.7 * k) + 0.4 * Math.sin(2.1 * x + k);
    for (let k = 0; k < M.RIDGES; k++) {
      const pts = [[-11, 0], ...Array.from({ length: 23 }, (_, i) => { const x = -11 + i; return [x, top(k, x)]; }), [11, 0]];
      part(rg, cut(pts, 0.2), { pal: k < 2 ? 'ink' : 'blue', tone: k < 2 ? 'mid' : 'faint', name: `능선 ${k + 1}`, pos: [X, 0, -3.5 * k], mat: fader(k < 2 ? 'ink' : 'blue', M.INK[k]) });
    }
    const tr = asm('tree', root, { title: "나무 한 그루", sub: "같은 나무, 뒤에 서 있을수록 더 옅음" });
    const tg = new THREE.Group(); tr.add(tg);
    const trunk = part(tg, cyl(0.18, 1.2, 12), { pal: 'ink', name: "줄기", pos: [0, 0.6, 0], mat: fader('ink', 1) });
    const crown = part(tg, new THREE.ConeGeometry(0.9, 2.4, 20), { pal: 'ink', name: "수관", pos: [0, 2.2, 0], mat: fader('ink', 1) });
    trunk.userData.home = crown.userData.home = null;
    let k = 0;
    labels.push(mark("가까움: 어둡고 선명함", V(X - 10.6, 7.6, 0.4), 'board'), mark("멂: 옅고, 더 푸르고, 흐릿함", V(X + 2.6, 9.8, -10), 'board'));
    ups.push(s => {
      k = M.walkerAir(s); tg.position.set(X + 4.5, 0, 1.4 - 3.5 * k);
      const o = M.inkAt(k); setO(trunk, o); setO(crown, o);
    });
  }

  return { labels, update: (s, look) => { for (const fn of ups) fn(s, look); } };
}
