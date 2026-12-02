// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Memory stores, concepts and tests are paper solids; items in the mind (a stimulus, a letter, a word) are tokens and
// blocks; data sit on graph paper. Colour code: red is what the page is about (the item that gets remembered, the
// unnoticed gorilla, the object whose depth is judged, the prototype, the answer, the score); blue the second thing
// (retrieval, the attended ball and the lines of sight, a probe, a comparison condition, the specific abilities).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, bars, region, rod, setRod, dot } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { stores: 0, gestalt: 34, attend: 64, depth: 94, proto: 126, search: 156, coins: 186, wm: 216, chunk: 246, serial: 276, decay: 306, context: 336, forget: 366, interfere: 396, loftus: 426, g: 456, normal: 486, target: 516 };

const TAU = 2 * Math.PI, { smooth, lerp } = M;
let seed = 1885;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));

// many copies of one small solid (tokens, discs, darts): put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 8 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
const TOKEN = new THREE.SphereGeometry(0.2, 16, 12);
// a person as a pawn (a body and a head) in a group the update moves
const BODY = new THREE.CylinderGeometry(0.16, 0.28, 0.9, 16), HEAD = new THREE.SphereGeometry(0.22, 18, 12);
function pawn(parent, pal, name, s = 1) {
  const g = new THREE.Group(); parent.add(g);
  part(g, BODY, { pal, tone: 'mid', name, pos: [0, 0.45, 0] }); part(g, HEAD, { pal, tone: 'mid', name, pos: [0, 1.15, 0] });
  g.scale.setScalar(s); return g;
}
// a block moved and sized every frame
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { tone = 'mid', mat } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat }); m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, opacity } = {}) =>
  part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
const ring = (R, r = 0.05) => new THREE.TorusGeometry(R, r, 10, 96);
const flat = g => g.rotateX(Math.PI / 2);
// a point along the arc from A to B, lifted by h at its middle
const arcAt = (A, B, h, t, out) => out.set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 2.3: the multi-store model; stimuli flow in, a few are attended, fewer encoded ----------
  {
    const X = ST.stores, SX = X - 8, MX = X - 1, LX = X + 7.5, RY = 4.85;
    const se = asm('sensory', root, { title: 'Sensory memory', sub: 'a brief, large copy of what the senses take in' });
    slab(se, 3, 3.6, 3, [SX, 1.9, 0], { name: 'Sensory memory', opacity: 0.4 });
    const sm = asm('stm', root, { title: 'Short-term memory', sub: 'what you are aware of now: about seven items, seconds long' });
    slab(sm, 3.4, 3.6, 3, [MX, 1.9, 0], { name: 'Short-term memory', opacity: 0.4 });
    part(sm, ring(1, 0.06), { pal: 'dark', tone: 'hi', name: 'Rehearsal', pos: [MX, RY, 0] });
    const lt = asm('ltm', root, { title: 'Long-term memory', sub: 'lasting and, for practical purposes, unlimited' });
    slab(lt, 5, 4.4, 3.4, [LX, 2.3, 0], { name: 'Long-term memory', opacity: 0.4 });
    for (let i = 0; i < 18; i++) slab(lt, 0.6, 0.6, 0.6, [LX - 1.6 + (i % 6) * 0.64, 0.7 + Math.floor(i / 6) * 0.68, -0.8], { pal: 'base', tone: 'lo', name: 'A stored memory', ex: [0, 0, -0.8] });
    slab(root, 26, 0.3, 4.6, [X - 0.5, -0.35, 0], { pal: 'base', tone: 'faint', name: 'The mind' });
    const fl = asm('flow', root, { title: 'The flow', sub: 'attention, encoding and retrieval' });
    const att = arrow(fl, 'red', { r: 0.06, head: 0.4, headR: 0.18, name: 'Attention' }), enc = arrow(fl, 'red', { r: 0.06, head: 0.4, headR: 0.18, name: 'Encoding' });
    const ret = arrow(fl, 'blue', { r: 0.06, head: 0.4, headR: 0.18, name: 'Retrieval' });
    setArrow(att, V(SX + 1.6, 2.6, 1.7), V(MX - SX - 3.3, 0, 0)); setArrow(enc, V(MX + 1.8, 2.6, 1.7), V(LX - MX - 4.3, 0, 0)); setArrow(ret, V(LX - 2.6, 1.2, 1.7), V(MX - LX + 4.3, 0, 0));
    const it = asm('items', root, { title: 'Stimuli', sub: `${M.STORE.n} each loop: ${M.STORE_ATT} attended, ${M.STORE_LTM} encoded (an illustration)` });
    const red = swarm(it, TOKEN, M.STORE.n, { pal: 'red', tone: 'hi', name: 'An attended item', o: [X, 2, 0], r: 14 });
    const grey = swarm(it, TOKEN, M.STORE.n, { pal: 'dark', tone: 'lo', name: 'An unattended stimulus', o: [X, 2, 0], r: 14 });
    const jit = M.STORE.fate.map(() => [(rand() - 0.5) * 2.2, (rand() - 0.5) * 1.6]);
    labels.push(mark('sensory memory', () => V(SX, 4.3, 0), 'board'), mark('short-term memory', () => V(MX, 6.3, 0), 'board'), mark('long-term memory', () => V(LX, 5.1, 0), 'board'),
      mark('stimuli', () => V(X - 11.4, 3.2, 0), 'tick'), mark('attention', () => V((SX + MX) / 2, 3.1, 1.7), 'tick'), mark('encoding', () => V((MX + LX) / 2 - 0.3, 3.1, 1.7), 'tick'),
      mark('retrieval', () => V((MX + LX) / 2 - 0.3, 0.7, 1.7), 'tick'), mark('rehearsal', () => V(MX + 1.7, RY + 0.3, 0), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'stores');
      red.begin(); grey.begin();
      M.STORE.fate.forEach((f, i) => {
        const p = M.frac(u - i / M.STORE.n), [jy, jz] = jit[i];
        let x, y = 1.9 + jy, z = jz, sc = smooth(0, 0.03, p);
        if (p < 0.12) x = lerp(X - 14, SX, p / 0.12);
        else if (f === 0) { x = SX + 0.4 * Math.sin(TAU * p); sc *= 1 - smooth(0.16, 0.3, p); }
        else if (p < 0.28) x = SX;
        else if (p < 0.4) { const t = smooth(0.28, 0.4, p); x = lerp(SX, MX, t); y = lerp(y, 1.9, t); z = lerp(z, 0, t); }
        else if (p < 0.62) {
          // up to the rehearsal loop, once around it, and back down
          const l = smooth(0.45, 0.57, p), th = -Math.PI / 2 + TAU * l;
          x = MX; z = 0; y = p < 0.45 ? lerp(1.9, RY - 1, smooth(0.4, 0.45, p)) : p < 0.57 ? RY : lerp(RY - 1, 1.9, smooth(0.57, 0.62, p));
          if (p >= 0.45 && p < 0.57) { x = MX + Math.cos(th); y = RY + Math.sin(th); }
        }
        else if (f === 1) { x = MX; y = 1.9; z = 0; sc *= 1 - smooth(0.64, 0.76, p); }
        else { const t = smooth(0.62, 0.8, p); x = lerp(MX, LX + 0.4, t); y = 1.9 + 1.2 * Math.sin(Math.PI * t); z = lerp(0, 0.6, t); sc *= 1 - smooth(0.9, 0.98, p); }
        (f ? red : grey).put(x, y, z, sc);
      });
      red.end(); grey.end();
    });
  }

  // ---------- 2.1 Gestalt grouping: the same 36 discs seen as columns, rows, a circle ----------
  {
    const X = ST.gestalt, n = M.GRID, Y = 3.4, sp = 1.1, N = n * n;
    const gr = asm('ground', root, { title: 'The ground', sub: 'what the figure stands out against' });
    slab(gr, 10.6, 8.6, 0.3, [X, Y, -0.4], { pal: 'board', tone: 'lo', name: 'The ground' });
    const ds = asm('discs', root, { title: 'The figure', sub: `${N} identical discs, grouped by the mind` });
    const D = new THREE.CylinderGeometry(0.34, 0.34, 0.16, 32).rotateX(Math.PI / 2);
    const red = swarm(ds, D, N, { pal: 'red', tone: 'mid', name: 'A disc', o: [X, Y, 0], r: 6 }), ppr = swarm(ds, D, N, { pal: 'paper', tone: 'mid', name: 'A disc', o: [X, Y, 0], r: 6 });
    const grid = i => [(i % n - (n - 1) / 2) * sp, (Math.floor(i / n) - (n - 1) / 2) * sp];
    const lay = [
      grid,
      i => { const c = i % n; return [(Math.floor(c / 2) - 1) * 3.1 + (c % 2 - 0.5) * 0.8, grid(i)[1]]; },
      grid,
      i => { const arc = Math.floor(i / 9), j = i % 9, a = (arc * 90 + 12 + j * 66 / 8) * Math.PI / 180; return [3.3 * Math.cos(a), 3.3 * Math.sin(a)]; },
    ];
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(X, Y + 5, 0), () => M.GESTALT[at.k].name, 'board'), live(() => V(X, Y - 4.9, 0.3), () => M.GESTALT[at.k].text, 'mark'));
    ups.push(s => {
      at = M.part(s, 'gestalt', 4);
      const t = smooth(0, 0.3, at.u), from = lay[(at.k + 3) % 4], to = lay[at.k];
      const rowsRed = (at.k === 2 && at.u > 0.15) || (at.k === 3 && at.u < 0.15);
      red.begin(); ppr.begin();
      for (let i = 0; i < N; i++) {
        const a = from(i), b = to(i);
        (rowsRed && Math.floor(i / n) % 2 === 0 ? red : ppr).put(X + lerp(a[0], b[0], t), Y + lerp(a[1], b[1], t), 0);
      }
      red.end(); ppr.end();
    });
  }

  // ---------- 2.1 inattentional blindness: count the passes, and miss the gorilla ----------
  {
    const X = ST.attend;
    slab(root, 18, 0.3, 8, [X, -0.15, 0], { pal: 'base', tone: 'faint', name: 'The floor' });
    const pl = asm('players', root, { title: 'The white team', sub: 'the players whose passes you count' });
    const ot = asm('others', root, { title: 'The black team', sub: 'passing their own ball, which you ignore' });
    const white = [0, 1, 2].map(() => pawn(pl, 'paper', 'A white-shirted player'));
    const black = [0, 1, 2].map(() => pawn(ot, 'ink', 'A black-shirted player'));
    const bl = asm('ball', root, { title: 'The ball', sub: 'what attention follows' });
    const ball = dot(bl, { r: 0.22, pal: 'blue', name: 'The ball' }); ball.userData.home = null;
    const sp = asm('spot', root, { title: 'Selective attention', sub: 'a spotlight on the passes' });
    const spot = part(sp, cyl(1.5, 0.06, 48), { pal: 'blue', name: 'The focus of attention', mat: shadeMat('blue', { opacity: 0.25 }) }); spot.userData.home = null;
    const go = asm('gorilla', root, { title: 'The gorilla', sub: 'in plain view, outside the spotlight' });
    const gor = pawn(go, 'red', 'A person in a gorilla suit', 1.7);
    const home = (k, team, u) => { const a = TAU * (k / 3 + (team ? 1 / 6 : 0)) + 0.35 * Math.sin(TAU * (2 * u + k / 3)); return V(X + 4.2 * Math.cos(a), 0, 2.2 * Math.sin(a)); };
    let u = 0, gx = 0;
    labels.push(live(() => V(X, 6.2, 0), () => `passes: ${M.passCount(u)}`, 'board'),
      live(() => gor.visible ? V(gx, 3.9, 0.3) : null, () => 'unnoticed by about half', 'vec red'),
      live(() => ball.position.clone().add(V(0, 0.6, 0)), () => 'the ball', 'vec blue'));
    ups.push(s => {
      u = M.U(s, 'attend');
      white.forEach((p, k) => p.position.copy(home(k, 0, u))); black.forEach((p, k) => p.position.copy(home(k, 1, u)));
      const c = u * M.PASSES, k = Math.floor(c), t = smooth(0.15, 0.85, c - k), A = home(k % 3, 0, u).add(V(0, 1.1, 0)), B = home((k + 1) % 3, 0, u).add(V(0, 1.1, 0));
      arcAt(A, B, 1.6, t, ball.position);
      spot.position.set(ball.position.x, 0.04, ball.position.z);
      const g = smooth(M.GORILLA[0], 0.47, u) * 0.5 + smooth(0.57, M.GORILLA[1], u) * 0.5;
      gx = X - 8.5 + 17 * g; gor.position.set(gx, 0, 0.4 + 0.15 * Math.sin(TAU * 6 * u));
      gor.visible = u > M.GORILLA[0] - 0.01 && u < M.GORILLA[1] + 0.01;
    });
  }

  // ---------- 2.1 depth: two eyes converge on an object; a picture shows the monocular cues ----------
  {
    const X = ST.depth, EX = X - 8;
    slab(root, 18, 0.2, 6, [X - 0.5, -0.1, 0], { pal: 'base', tone: 'faint', name: 'The floor' });
    const ey = asm('eyes', root, { title: 'Two eyes', sub: 'a few centimeters apart, each with its own view' });
    [-1, 1].forEach(sg => { part(ey, new THREE.SphereGeometry(0.42, 24, 16), { name: 'An eye', pos: [EX, 0.6, sg * M.EYE] }); part(ey, new THREE.SphereGeometry(0.16, 16, 12), { pal: 'ink', name: 'The pupil', pos: [EX + 0.33, 0.6, sg * M.EYE], ex: [0.3, 0, 0] }); });
    const ob = asm('object', root, { title: 'The object', sub: 'coming near and going far' });
    const obj = dot(ob, { r: 0.45, pal: 'red', name: 'The object' }); obj.userData.home = null;
    const si = asm('sight', root, { title: 'Lines of sight', sub: 'the eyes turn inward more for a near object' });
    const los = [-1, 1].map(() => rod(si, { r: 0.04, pal: 'blue', name: 'A line of sight' }));
    const pi = asm('picture', root, { title: 'A picture', sub: 'monocular cues: depth with one eye, or on paper' });
    const PX = X + 2, PZ = -3.4, VP = V(PX, 5.6, PZ);
    slab(pi, 9, 6.4, 0.2, [PX, 3.2, PZ - 0.15], { pal: 'board', tone: 'lo', name: 'The picture' });
    const L0 = V(PX - 3.6, 0.3, PZ), R0 = V(PX + 3.6, 0.3, PZ);
    [L0, R0].forEach(a => setRod(rod(pi, { r: 0.05, pal: 'ink', name: 'A rail: linear perspective' }), a, VP));
    for (let k = 0; k < 9; k++) { const f = 1 - 0.74 ** k * 0.97, a = V().lerpVectors(L0, VP, f), b = V().lerpVectors(R0, VP, f); setRod(rod(pi, { r: 0.035, pal: 'dark', name: 'A tie: texture gradient' }), a, b); }
    // the same post, near and far: relative size
    const post = (f, h) => { const a = V().lerpVectors(L0, VP, f).add(V(-0.25, 0, 0.05)); setRod(rod(pi, { r: 0.09 * (1 - f) + 0.02, pal: 'red', name: 'A post: relative size' }), a, a.clone().add(V(0, h * (1 - f), 0))); };
    post(0.02, 2.4); post(0.62, 2.4);
    let d = 0;
    labels.push(mark('linear perspective', () => V(PX + 2.6, 4.6, PZ + 0.1), 'tick'), mark('texture gradient', () => V(PX + 2.7, 1.2, PZ + 0.1), 'tick'), mark('relative size', () => V(PX - 4.8, 2.9, PZ + 0.1), 'tick'),
      mark('eyes', () => V(EX - 0.8, 1.6, 0), 'tick'), live(() => obj.position.clone().add(V(0, 0.8, 0)), () => `${M.convergence(d).toFixed(0)}°`, 'vec red'));
    ups.push(s => {
      d = M.depthD(M.U(s, 'depth'));
      obj.position.set(EX + d, 0.6, 0);
      los.forEach((r, i) => setRod(r, V(EX, 0.6, (i ? 1 : -1) * M.EYE), obj.position));
    });
  }

  // ---------- 2.2 a concept: members placed by how typical they are; probes judged fast near the prototype ----------
  {
    const X = ST.proto;
    const cn = asm('concept', root, { title: 'The concept “bird”', sub: 'a mental grouping of similar things' });
    part(cn, cyl(M.RIM + 0.3, 0.2, 96), { pal: 'base', tone: 'lo', name: 'The concept', pos: [X, -0.1, 0] });
    [1.6, 3.2, M.RIM].forEach(R => part(cn, flat(ring(R, R === M.RIM ? 0.07 : 0.035)), { pal: R === M.RIM ? 'ink' : 'dark', tone: 'hi', name: R === M.RIM ? 'The edge of the concept' : 'Less and less typical', pos: [X, 0.02, 0] }));
    const pr = asm('proto', root, { title: 'The prototype', sub: 'the best example: for most Americans, a robin' });
    const mb = asm('members', root, { title: 'Members', sub: 'placed by typicality (an illustration)' });
    const at = (r, a) => V(X + r * Math.cos(a), 0, r * Math.sin(a));
    M.BIRDS.forEach(b => part(b.r ? mb : pr, cyl(b.r ? 0.32 : 0.45, b.r ? 0.5 : 0.8, 28), { pal: b.r ? 'paper' : 'red', name: b.r ? `A member: ${b.name}` : 'The prototype: robin', pos: at(b.r, b.a).add(V(0, b.r ? 0.25 : 0.4, 0)).toArray() }));
    const pb = asm('probe', root, { title: 'A new instance', sub: 'judged by its likeness to the prototype' });
    const probe = dot(pb, { r: 0.36, pal: 'blue', name: 'A new instance' }); probe.userData.home = null;
    let k = 0, land = 0;
    labels.push(...M.BIRDS.map(b => mark(b.name, () => at(b.r, b.a).add(V(0, b.r ? 1.0 : 1.5, 0)), b.r ? 'tick' : 'vec red')),
      live(() => probe.visible ? probe.position.clone().add(V(0, 0.75, 0)) : null, () => `${M.PROBES[k].name}?${land > 0.9 ? ` ${M.PROBES[k].yes ? 'yes, ' : ''}${M.PROBES[k].speed}` : ''}`, 'vec blue'));
    ups.push(s => {
      const p = M.part(s, 'proto', 3), b = M.PROBES[p.k]; k = p.k;
      land = smooth(0.1, 0.5, p.u);
      const A = V(X + 7.5, 4, 2), B = at(b.r, b.a).add(V(0, 0.9, 0.0));
      arcAt(A, B, 1.2, land, probe.position);
      probe.visible = p.u > 0.03 && p.u < 0.95;
    });
  }

  // ---------- 2.2 algorithm against heuristic: open every box in order, or the likely ones first ----------
  {
    const X = ST.search, S = M.SEARCH, sp = 1.8, pos = i => [X + (i % 4 - 1.5) * sp, (Math.floor(i / 4) - 1.5) * sp];
    const gd = asm('grid', root, { title: 'The possibilities', sub: `${S.n} places the answer could be` });
    slab(gd, 8, 0.3, 8, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: 'The problem space' });
    for (let i = 0; i < S.n; i++) { const [x, z] = pos(i); slab(gd, 1.3, 0.9, 1.3, [x, 0.45, z], { name: 'A possible answer' }); }
    const ld = asm('lids', root, { title: 'Checks', sub: 'each lid lifted is one possibility tried' });
    const lids = Array.from({ length: S.n }, () => block(ld, 'paper', 'A lid'));
    const an = asm('answer', root, { title: 'The answer', sub: 'found after every check in order, or after a lucky few' });
    const ans = dot(an, { r: 0.36, pal: 'red', name: 'The answer' }); ans.userData.home = null;
    const hn = asm('hunch', root, { title: 'The likely places', sub: 'where experience says to look first' });
    const pads = S.likely.map(i => { const m = block(hn, 'blue', 'A likely place'); const [x, z] = pos(i); place(m, x - 0.85, x + 0.85, 0.0, 0.08, z - 0.85, z + 0.85); return m; });
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(X, 5.2, -3), () => at.k ? 'heuristic: try the likely places first' : 'algorithm: try every place in order', 'board'),
      live(() => V(X, 4.4, -3), () => `checks: ${M.searchOpen(at.k, at.u)}${M.searchOpen(at.k, at.u) === (at.k ? M.HEU_CHECKS : M.ALG_CHECKS) ? ': found' : ''}`, 'mark'));
    ups.push(s => {
      at = M.part(s, 'search', 2);
      const order = M.searchOrder(at.k), c = smooth(0.06, 0.72, at.u) * order.length, shut = 1 - smooth(0.86, 0.97, at.u);
      lids.forEach((m, i) => {
        const [x, z] = pos(i), j = order.indexOf(i), up = j < 0 ? 0 : smooth(j, j + 0.6, c) * shut; place(m, x - 0.7, x + 0.7, 0.92 + 1.3 * up, 1.08 + 1.3 * up, z - 0.7, z + 0.7);
        // the answer rises out of its box as its lid comes off
        if (i === S.target) { ans.position.set(x, 0.5 + 0.9 * up, z); ans.visible = up > 0.1; }
      });
      pads.forEach(m => { m.visible = at.k === 1 && shut > 0.05; });
    });
  }

  // ---------- 2.2 the gambler's fallacy: a run of heads, and the next flip still 50% ----------
  {
    const X = ST.coins, F = M.FLIPS, cx = i => X - 9 + i * 1.4;
    slab(root, 12.4, 0.3, 3, [X - 4.1, -0.15, 0], { pal: 'base', tone: 'faint', name: 'The table' });
    const cs = asm('coins', root, { title: 'Fair coin flips', sub: 'red heads, blue tails' });
    const coins = [...F].map(c => { const m = part(cs, cyl(0.5, 0.12, 36), { pal: c === 'H' ? 'red' : 'blue', name: c === 'H' ? 'Heads' : 'Tails' }); m.userData.home = null; return m; });
    const B = graphBoard(root, { at: [X + 4.2, 0, 0], x: [0, 2], y: [0, 1], unit: [1.6, 5], grid: [0, 0.25], ticks: [1, 0.5] });
    const ch = asm('chance', root, { title: 'The chance on the next flip', sub: 'the coin has no memory' });
    const bh = block(ch, 'red', 'Next flip: heads'), bt = block(ch, 'blue', 'Next flip: tails');
    { const a = B.P(0.2, 0), b = B.P(0.9, M.P_HEADS); place(bh, a.x, b.x, a.y, b.y, 0, 0.3); const c = B.P(1.1, 0), d = B.P(1.8, 1 - M.P_HEADS); place(bt, c.x, d.x, c.y, d.y, 0, 0.3); }
    let n = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: 'chance' }), mark('heads', () => B.P(0.55, 0).add(V(0, -0.35, 0.3)), 'tick'), mark('tails', () => B.P(1.45, 0).add(V(0, -0.35, 0.3)), 'tick'),
      mark('next flip', () => B.P(1, 1).add(V(0, 0.5, 0)), 'board'),
      ...[...F].map((c, i) => live(() => n > i ? V(cx(i), 0.7, 0.4) : null, () => c, 'tick')),
      live(() => n ? V(X - 4.1, 3.6, 0) : null, () => `run: ${M.runOf(n)} ${F[n - 1] === 'H' ? 'heads' : 'tails'} in a row`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'coins'), out = 1 - smooth(0.92, 0.99, u), c = smooth(0.04, 0.86, u) * F.length;
      n = M.flipsLanded(u);
      coins.forEach((m, i) => { const g = Math.min(Math.max(c - i, 0), 1); m.visible = g > 0.01 && out > 0.02; m.position.set(cx(i), 0.06 + 3.4 * (1 - g) ** 2 * (g < 1 ? 1 : 0), 0); m.rotation.x = 3 * TAU * (1 - g); m.scale.setScalar(Math.max(out, 0.01)); });
    });
  }

  // ---------- 2.3 working memory: a central executive directing its helpers ----------
  {
    const X = ST.wm, LX = X - 5, PX = X + 5, Y = 2.2;
    const lt = asm('ltm2', root, { title: 'Long-term memory', sub: 'what working memory draws on and adds to' });
    slab(lt, 15, 0.5, 3.6, [X, -0.25, 0], { pal: 'base', tone: 'lo', name: 'Long-term memory' });
    const ex = asm('exec', root, { title: 'The central executive', sub: 'directs attention and coordinates the rest' });
    slab(ex, 4, 1.3, 2, [X, 5.6, 0], { pal: 'red', name: 'The central executive' });
    const lp = asm('loop', root, { title: 'The phonological loop', sub: 'holds speech sounds by saying them over' });
    part(lp, ring(1.2, 0.07), { pal: 'dark', tone: 'hi', name: 'The phonological loop', pos: [LX, Y, 0] });
    const sounds = swarm(lp, TOKEN, 5, { pal: 'blue', tone: 'hi', name: 'A word being rehearsed', o: [LX, Y, 0], r: 2 });
    const pd = asm('pad', root, { title: 'The visuospatial sketchpad', sub: 'holds images and where things are' });
    part(pd, box(3.4, 2.4, 0.2, 0.04), { pal: 'board', tone: 'lo', name: 'The visuospatial sketchpad', pos: [PX, Y, 0] });
    const pen = dot(pd, { r: 0.18, pal: 'blue', name: 'An image being held' }); pen.userData.home = null;
    const bf = asm('buffer', root, { title: 'The episodic buffer', sub: 'binds sounds, images and memories into one episode' });
    slab(bf, 2.2, 1.6, 1.6, [X, Y, 0], { name: 'The episodic buffer' });
    [LX, X, PX].forEach(x => setRod(rod(ex, { r: 0.04, pal: 'dark', name: 'A link' }), V(X + (x - X) * 0.25, 4.95, 0), V(x, Y + 1.3, 0)));
    const ar = arrow(ex, 'red', { r: 0.07, head: 0.45, headR: 0.22, name: 'Attention' });
    let at = { k: 0, u: 0 };
    labels.push(mark('central executive', () => V(X, 7.0, 0), 'board'), mark('phonological loop', () => V(LX, Y - 1.9, 1), 'tick'), mark('visuospatial sketchpad', () => V(PX, Y - 1.9, 1), 'tick'),
      mark('episodic buffer', () => V(X, Y - 1.5, 1), 'tick'), mark('long-term memory', () => V(X + 5.8, -0.9, 1.9), 'tick'),
      live(() => V(lerp(X, at.k ? PX : LX, 0.8), 4.3, 0.8), () => `attention → ${M.WM[at.k].name.toLowerCase()}`, 'vec red'));
    ups.push(s => {
      at = M.part(s, 'wm', 2);
      const u = M.U(s, 'wm'), A = V(X + (at.k ? 1.4 : -1.4), 5.0, 0.4), B = V(at.k ? PX - 0.4 : LX + 0.4, Y + 1.5, 0.4);
      setArrow(ar, A, B.sub(A), ends(at.u, 0.12));
      sounds.begin(); for (let i = 0; i < 5; i++) { const a = TAU * (2 * u + i / 5); sounds.put(LX + 1.2 * Math.cos(a), Y + 1.2 * Math.sin(a), 0); } sounds.end();
      pen.position.set(PX + 1.2 * Math.sin(TAU * 2 * u), Y + 0.8 * Math.sin(TAU * 4 * u), 0.2);
    });
  }

  // ---------- 2.4 chunking: twelve letters regroup into four chunks that fit the span ----------
  {
    const X = ST.chunk, L = M.LETTERS, Y = 1.8;
    const lt = asm('letters', root, { title: 'Twelve letters', sub: 'more than short-term memory holds one by one' });
    const blocks = [...L].map(c => block(lt, 'paper', `The letter ${c}`));
    const ck = asm('chunks', root, { title: 'Chunks', sub: 'meaningful units: FBI, CIA, USA, NBA' });
    const bases = M.CHUNKS.map(() => block(ck, 'red', 'A chunk'));
    const spn = asm('span', root, { title: 'The span', sub: `${M.MILLER.span} ± ${M.MILLER.pm} items (Miller, ${M.MILLER.year})` });
    const slots = Array.from({ length: M.MILLER.span }, (_, i) => { slab(spn, 1.1, 0.12, 1.1, [X + (i - 3) * 1.4, -0.06, -2.6], { pal: 'base', tone: 'lo', name: 'A slot in short-term memory' }); return block(spn, 'blue', 'A filled slot'); });
    const xs = (i, w) => lerp(X + (i - 5.5) * 1.15, X + (Math.floor(i / 3) - 1.5) * 3.7 + (i % 3 - 1) * 0.95, w);
    let w = 0;
    labels.push(...[...L].map((c, i) => live(() => V(xs(i, w), Y, 0.5), () => `<b>${c}</b>`, 'mark')),
      live(() => V(X, 4.4, 0), () => w < 0.5 ? `${L.length} letters: more than ${M.MILLER.span} ± ${M.MILLER.pm}` : `${M.CHUNKS.length} chunks: within the span`, 'board'),
      mark('short-term memory', () => V(X - 6.4, 0.2, -2.6), 'tick'));
    ups.push(s => {
      w = M.chunkW(M.U(s, 'chunk'));
      blocks.forEach((m, i) => { const x = xs(i, w); place(m, x - 0.4, x + 0.4, Y - 0.4, Y + 0.4, -0.4, 0.4); });
      bases.forEach((m, c) => { const x = X + (c - 1.5) * 3.7; m.visible = w > 0.02; place(m, x - 1.5 * w, x + 1.5 * w, Y - 0.62, Y - 0.45, -0.6, 0.6); });
      const full = w < 0.5 ? M.MILLER.span : M.CHUNKS.length;
      slots.forEach((m, i) => { const x = X + (i - 3) * 1.4; m.visible = i < full; place(m, x - 0.45, x + 0.45, 0.02, 0.32, -3.05, -2.15); });
    });
  }

  // ---------- 2.4 the serial position curve (hypothetical data), then the recency effect lost to a delay ----------
  {
    const X = ST.serial, S = M.SERIAL, n = S.now.length;
    const B = graphBoard(root, { at: [X - 6.4, 0, 0], x: [0, 16], y: [0, 100], unit: [0.8, 0.06], grid: [1, 10], ticks: [5, 20] });
    const nw = asm('now', root, { title: 'Recalled at once', sub: 'primacy and recency (hypothetical data)' });
    const br = bars(B, nw, n, { pal: 'red', name: 'Recalled at once', depth: 0.2, opacity: 1 });
    const lt = asm('late', root, { title: 'Recalled after a delay', sub: '30 seconds of counting backward' });
    const lc = liveCurve(B, lt, { pal: 'blue', name: 'Recalled after a delay', r: 0.06, lift: 0.3 });
    const lateAt = x => { const i = Math.min(Math.max(Math.floor(x - 1), 0), n - 2), f = x - 1 - i; return lerp(S.late[i], S.late[i + 1], Math.min(Math.max(f, 0), 1)); };
    let p = M.serialU(0);
    labels.push(...B.tickLabels({ xName: 'position in the list', yName: '% recalled' }),
      live(() => p.grow > 0.15 ? B.P(2.2, 90) : null, () => 'primacy', 'vec red'), live(() => p.grow > 0.95 ? B.P(14, 98) : null, () => 'recency', 'vec red'),
      live(() => p.late > 0.6 ? B.P(13.6, 48).add(V(0, 0, 0.3)) : null, () => 'after a delay', 'vec blue'));
    ups.push(s => {
      p = M.serialU(M.U(s, 'serial'));
      const c = p.grow * n, out = 1 - smooth(0.93, 0.99, M.U(s, 'serial'));
      br.set(S.now.map((v, i) => [i + 0.6, i + 1.4, v * smooth(i, i + 1, c) * out]));
      lc.visible = p.late > 0.02; if (lc.visible) lc.set(lateAt, 1, 1 + (n - 1) * p.late);
    });
  }

  // ---------- 2.5 short-term memory with rehearsal blocked: recall falls within seconds (an illustration) ----------
  {
    const X = ST.decay;
    const B = graphBoard(root, { at: [X - 5.9, 0, 0], x: [0, M.DECAY.max], y: [0, 100], unit: [0.65, 0.06], grid: [3, 10], ticks: [3, 20] });
    const sc = asm('stmcurve', root, { title: 'Recall without rehearsal', sub: 'the shape found by Peterson and Peterson (1959); illustrative values' });
    curve(B, sc, M.recallAt, 0, M.DECAY.max, { pal: 'red', name: 'Recall without rehearsal', r: 0.06 });
    const nw = asm('delay', root, { title: 'The delay', sub: 'seconds spent counting backward by threes' });
    const pt = dot(nw, { r: 0.18, pal: 'red', name: 'Recall at this delay' }); pt.userData.home = null;
    const cur = rod(nw, { r: 0.025, pal: 'dark', name: 'The delay' });
    let t = 0;
    labels.push(...B.tickLabels({ xName: 'seconds of delay', yName: '% recalled' }), live(() => pt.position.clone().add(V(0.5, 0.5, 0)), () => `${Math.round(M.recallAt(t))}%`, 'vec red'));
    ups.push(s => { t = M.decayT(M.U(s, 'decay')); pt.position.copy(B.P(t, M.recallAt(t), 0.12)); setRod(cur, B.P(t, 0, 0.05), B.P(t, 100, 0.05)); });
  }

  // ---------- 2.6 context-dependent memory: recall is best where you learned (hypothetical counts) ----------
  {
    const X = ST.context, C = M.CTX;
    const B = graphBoard(root, { at: [X - 5.5, 0, 0], x: [0, 5], y: [0, 15], unit: [2.2, 0.4], grid: [0, 1], ticks: [5, 5] });
    const wt = asm('water', root, { title: 'Underwater', sub: 'divers learning or recalling below the surface' });
    part(wt, box(4.2, 6.4, 1.2, 0.04), { name: 'Underwater', mat: shadeMat('blue', { opacity: 0.12 }), pos: [B.P(3.7, 0).x, 3.2, -0.7] });
    const sm = asm('same', root, { title: 'Same place', sub: 'tested where the words were learned' });
    const df = asm('diff', root, { title: 'Different place', sub: 'tested in the other setting' });
    const xs = [[0.5, 1.4], [1.6, 2.5], [2.9, 3.8], [4.0, 4.9]], same = C.map(c => c.learn === c.test);
    const rb = bars(B, sm, 2, { pal: 'red', name: 'Recalled in the same place', depth: 0.3, opacity: 1 }), bb = bars(B, df, 2, { pal: 'blue', name: 'Recalled in a different place', depth: 0.3, opacity: 1 });
    let g = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: 'words recalled' }),
      mark('learned on land', () => B.P(1.5, 0).add(V(0, -0.5, 0.3)), 'tick'), mark('learned underwater', () => B.P(3.9, 0).add(V(0, -0.5, 0.3)), 'tick'),
      ...C.map((c, i) => live(() => g > 0.9 ? B.P((xs[i][0] + xs[i][1]) / 2, c.words).add(V(0, 0.4, 0.3)) : null, () => `${c.words}`, same[i] ? 'vec red' : 'vec blue')),
      ...C.map((c, i) => mark(`test: ${c.test === 'land' ? 'land' : 'water'}`, () => B.P((xs[i][0] + xs[i][1]) / 2, 0).add(V(0, 0.4, 0.4)), 'tick')));
    ups.push(s => {
      g = M.ctxGrow(M.U(s, 'context'));
      const r = (want) => C.map((c, i) => same[i] === want ? [xs[i][0], xs[i][1], c.words * g] : null).filter(Boolean);
      rb.set(r(true)); bb.set(r(false));
    });
  }

  // ---------- 2.7 the Ebbinghaus forgetting curve: savings on relearning, on a log scale of time ----------
  {
    const X = ST.forget, lx = h => Math.log10(h) + 0.6;
    const B = graphBoard(root, { at: [X - 5.8, 0, 0], x: [0, 3.6], y: [0, 100], unit: [3.2, 0.06], grid: [0, 10], ticks: [1, 20] });
    const eb = asm('ebb', root, { title: 'Savings on relearning', sub: 'Ebbinghaus, 1885: his own lists of nonsense syllables' });
    const pts = M.EBB.map(([h, v]) => { const m = dot(eb, { r: 0.15, pal: 'red', name: 'Savings at this interval' }); m.position.copy(B.P(lx(h), v, 0.1)); return m; });
    const lc = liveCurve(B, eb, { pal: 'red', name: 'The forgetting curve', r: 0.05 });
    const at = x => { const P = M.EBB.map(([h, v]) => [lx(h), v]); for (let i = 0; i < P.length - 1; i++) if (x <= P[i + 1][0]) return lerp(P[i][1], P[i + 1][1], (x - P[i][0]) / (P[i + 1][0] - P[i][0])); return P[P.length - 1][1]; };
    let k = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: '% savings' }),
      ...M.EBB.map(([h], i) => mark(M.EBB_T[i], () => B.P(lx(h), 0).add(V(0, i % 2 ? -0.75 : -0.35, 0.2)), 'tick')),
      mark('time since learning (log scale)', () => B.P(1.8, 0).add(V(0, -1.3, 0)), 'axis'),
      live(() => k ? B.P(lx(M.EBB[k - 1][0]), M.EBB[k - 1][1]).add(V(0.4, 0.55, 0.2)) : null, () => `${M.EBB[k - 1][1]}%`, 'vec red'));
    ups.push(s => {
      const u = M.U(s, 'forget'), c = smooth(0.05, 0.75, u) * M.EBB.length, out = 1 - smooth(0.92, 0.99, u);
      k = out > 0.5 ? M.ebbShown(u) : 0;
      pts.forEach((m, i) => { m.visible = c > i && out > 0.02; m.scale.setScalar(Math.max(smooth(i, i + 0.3, c) * out, 0.01)); });
      const x0 = lx(M.EBB[0][0]), xe = lerp(x0, lx(M.EBB[M.EBB.length - 1][0]), Math.min(Math.max((c - 1) / (M.EBB.length - 1), 0), 1));
      lc.visible = xe > x0 + 0.01 && out > 0.02; if (lc.visible) lc.set(at, x0, xe);
    });
  }

  // ---------- 2.7 interference: old learning pushes forward, new learning reaches back ----------
  {
    const X = ST.interfere, AX = X - 4, BX = X + 4, n = M.LIST;
    slab(root, 18, 0.3, 4.4, [X, -0.15, 0], { pal: 'base', tone: 'faint', name: 'Time' });
    const card = (lst, x, i, pal) => { const m = part(lst, box(1.1, 1.5, 0.12, 0.03), { name: `A word on list ${pal === 'blue' ? 'A' : 'B'}`, mat: fader(pal) }); m.userData.home = null; m.position.set(x + (i % 3 - 1) * 1.3, 1.1 + Math.floor(i / 3) * 1.8, 0); return m; };
    const la = asm('listA', root, { title: 'List A', sub: 'learned first' }), lb = asm('listB', root, { title: 'List B', sub: 'learned second' });
    const A = Array.from({ length: n }, (_, i) => card(la, AX, i, 'blue')), Bc = Array.from({ length: n }, (_, i) => card(lb, BX, i, 'red'));
    const pl = asm('pull', root, { title: 'Interference', sub: 'one list disrupting recall of the other' });
    const fw = arrow(pl, 'blue', { r: 0.08, head: 0.5, headR: 0.25, name: 'Proactive interference' }), bw = arrow(pl, 'red', { r: 0.08, head: 0.5, headR: 0.25, name: 'Retroactive interference' });
    const hit = [1, 3];   // the two words lost on the tested list
    let at = { k: 0, u: 0 };
    labels.push(mark('learn list A', () => V(AX, -0.7, 2.4), 'tick'), mark('learn list B', () => V(BX, -0.7, 2.4), 'tick'),
      live(() => V(at.k ? AX : BX, 5.4, 0), () => 'tested', 'board'),
      live(() => V(X, 6.4, 0), () => `${M.INTERFERE[at.k].name}: ${M.INTERFERE[at.k].text}`, 'board'));
    ups.push(s => {
      at = M.part(s, 'interfere', 2);
      const e = ends(at.u, 0.1), push = smooth(0.15, 0.5, at.u), lose = smooth(0.45, 0.7, at.u) * (1 - smooth(0.88, 0.98, at.u));
      setArrow(fw, V(AX + 2.1, 3.9, 0.4), V(3.6 * push + 0.01, 0, 0), at.k === 0 ? e : 0);
      setArrow(bw, V(BX - 2.1, 3.9, 0.4), V(-3.6 * push - 0.01, 0, 0), at.k === 1 ? e : 0);
      const victim = at.k ? A : Bc;
      [A, Bc].forEach(L => L.forEach((m, i) => setFade(m, L === victim && hit.includes(i) ? 1 - 0.85 * lose : 1)));
    });
  }

  // ---------- 2.7 the misinformation effect: one verb, and a week later broken glass that was never there ----------
  {
    const X = ST.loftus, G = M.GLASS;
    slab(root, 7, 0.3, 3, [X - 6.4, -0.15, 0], { pal: 'base', tone: 'faint', name: 'The road' });
    const cr = asm('cars', root, { title: 'The film', sub: 'a car crash, with no broken glass in it' });
    const car = pal => { const g = new THREE.Group(); cr.add(g); part(g, box(1.8, 0.6, 0.9, 0.08), { pal, name: 'A car', pos: [0, 0.45, 0] }); part(g, box(1.0, 0.45, 0.8, 0.08), { pal, name: 'A car', pos: [-0.1, 0.95, 0] }); return g; };
    const c1 = car('paper'), c2 = car('dark');
    const B = graphBoard(root, { at: [X - 1.2, 0, 0], x: [0, 3.6], y: [0, 40], unit: [2.0, 0.14], grid: [0, 5], ticks: [1, 10] });
    const gl = asm('glass', root, { title: '‘Did you see any broken glass?’', sub: 'a week later; there was none (Loftus and Palmer, 1974)' });
    const br = bars(B, gl, 1, { pal: 'red', name: 'Asked ‘smashed’: said yes', depth: 0.3, opacity: 1 }), bb = bars(B, gl, 2, { pal: 'blue', name: 'Asked ‘hit’, or no speed question: said yes', depth: 0.3, opacity: 1 });
    const pc = g => 100 * g.yes / g.n;
    let gr = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: '% saying yes' }),
      ...G.map((g, i) => mark(g.verb === 'no speed question' ? 'no speed<br>question' : `‘${g.verb}’`, () => B.P(0.6 + i * 1.2, 0).add(V(0, -0.45, 0.3)), 'tick')),
      ...G.map((g, i) => live(() => gr > 0.9 ? B.P(0.6 + i * 1.2, pc(g)).add(V(0, 0.4, 0.3)) : null, () => `${g.yes} of ${g.n}`, i ? 'vec blue' : 'vec red')));
    ups.push(s => {
      const u = M.U(s, 'loftus'), hitT = smooth(0.05, 0.3, u), bump = smooth(0.3, 0.4, u);
      c1.position.set(X - 9.4 + 2.2 * hitT - 0.4 * bump, 0, 0); c2.position.set(X - 3.4 - 2.2 * hitT + 0.4 * bump, 0, 0);
      c1.rotation.y = 0.25 * bump; c2.rotation.y = -0.2 * bump;
      gr = smooth(0.35, 0.7, u) * (1 - smooth(0.92, 0.99, u));
      br.set([[0.2, 1.0, pc(G[0]) * gr]]); bb.set([[1.4, 2.2, pc(G[1]) * gr], [2.6, 3.4, pc(G[2]) * gr]]);
    });
  }

  // ---------- 2.8 Spearman's g: every test score stands on one shared ability, plus its own ----------
  {
    const X = ST.g, A = M.ABIL, cx = i => X - 4.5 + i * 3;
    const ts = asm('tests', root, { title: 'Four tests', sub: 'scores that all correlate with one another' });
    slab(ts, 13, 0.3, 3, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: 'A battery of tests' });
    const gp = asm('gpart', root, { title: 'g, general intelligence', sub: 'the ability every test draws on (Spearman, 1904)' });
    const gs = A.map(() => block(gp, 'red', 'g: general intelligence'));
    const band = rod(gp, { r: 0.05, pal: 'red', name: 'g, shared by all four' });
    const sp = asm('spart', root, { title: 's, specific abilities', sub: 'what each test measures beyond g (an illustration)' });
    const ss = A.map(a => block(sp, 'blue', `s: specific to ${a.name}`));
    let p = M.gU(0);
    labels.push(...A.map((a, i) => mark(a.name, () => V(cx(i), -0.5, 1.8), 'tick')),
      live(() => p.g > 0.5 ? V(X - 7.2, M.G_H * p.g * (1 - p.out) * 0.5, 0) : null, () => '<i>g</i>', 'vec red'),
      live(() => p.s > 0.5 ? V(cx(2), M.G_H + A[2].s + 0.5, 0) : null, () => '<i>s</i>', 'vec blue'));
    ups.push(s => {
      p = M.gU(M.U(s, 'g'));
      const o = 1 - p.out, h = M.G_H * p.g * o;
      gs.forEach((m, i) => { m.visible = h > 0.01; place(m, cx(i) - 0.8, cx(i) + 0.8, 0, h, -0.8, 0.8); });
      ss.forEach((m, i) => { const t = A[i].s * p.s * o; m.visible = t > 0.01; place(m, cx(i) - 0.8, cx(i) + 0.8, h + 0.02, h + 0.02 + t, -0.8, 0.8); });
      setRod(band, V(cx(0) - 1.3, h, 0.85), V(cx(3) + 1.3, h, 0.85)); band.visible = h > 0.05;
    });
  }

  // ---------- 2.8 the normal curve of IQ scores: 68, 95 and 99.7 percent within one, two and three SDs ----------
  {
    const X = ST.normal, I = M.IQ;
    const B = graphBoard(root, { at: [X - 10, 0, 0], x: [40, 160], y: [0, 0.028], unit: [0.1, 220], grid: [15, 0], ticks: [15, 1] });
    const cv = asm('curve', root, { title: 'The normal curve', sub: `IQ scores: mean ${I.mean}, standard deviation ${I.sd}` });
    curve(B, cv, M.pdf, 40, 160, { pal: 'ink', name: 'The distribution of scores', r: 0.05 });
    const bd = asm('band', root, { title: 'Within k standard deviations', sub: '68%, 95% and 99.7% of scores' });
    const rg = region(B, bd, { pal: 'red', opacity: 0.35, name: 'Scores in the band' });
    let at = { k: 0, u: 0 };
    labels.push(...[55, 70, 85, 100, 115, 130, 145].map(x => mark(`${x}`, () => B.P(x, 0).add(V(0, -0.35, 0)), 'tick')), mark('IQ score', () => B.P(160, 0).add(V(0.4, 0.3, 0)), 'axis'),
      live(() => V(X - 4, 7.0, 0.2), () => `${I.mean} ± ${M.BANDS[at.k].k * I.sd}: ${M.BANDS[at.k].pct}% of scores`, 'vec red'));
    ups.push(s => {
      at = M.part(s, 'normal', 3);
      const w = M.BANDS[at.k].k * I.sd * smooth(0.05, 0.4, at.u) * (1 - smooth(0.9, 1, at.u)) + 0.01;
      rg.set(() => 0, M.pdf, I.mean - w, I.mean + w);
    });
  }

  // ---------- 2.8 reliability and validity: three sets of darts ----------
  {
    const X = ST.target, T = M.TARGETS, cx = i => X - 6.5 + i * 6.5, Y = 3.2, n = M.DARTS;
    const tg = asm('targets', root, { title: 'Three tests', sub: 'the bull’s-eye is what each is meant to measure' });
    T.forEach((t, i) => {
      [[2.3, 'paper'], [1.55, 'base'], [0.8, 'paper'], [0.32, 'ink']].forEach(([r, pal], j) => part(tg, cyl(r, 0.12, 64).rotateX(Math.PI / 2), { pal, tone: j ? 'lo' : 'mid', name: j === 3 ? 'The true value' : 'A test', pos: [cx(i), Y, j * 0.03] }));
      setRod(rod(tg, { r: 0.06, pal: 'dark', name: 'A stand' }), V(cx(i), 0, -0.2), V(cx(i), Y - 2.3, -0.2));
    });
    const dt = asm('darts', root, { title: 'Scores', sub: 'repeated measurements of the same thing' });
    const gauss = () => { let a = 0; for (let k = 0; k < 4; k++) a += rand(); return (a - 2) / 0.58; };
    const hits = T.map(t => Array.from({ length: n }, () => [t.c[0] + t.sp * gauss() * 0.5, t.c[1] + t.sp * gauss() * 0.5]));
    const darts = T.map(() => Array.from({ length: n }, () => { const m = dot(dt, { r: 0.16, pal: 'red', name: 'A score' }); m.userData.home = null; return m; }));
    labels.push(...T.map((t, i) => mark(t.name, () => V(cx(i), Y - 3.0, 0.4), 'board')));
    ups.push(s => {
      const u = M.U(s, 'target'), out = 1 - smooth(0.93, 0.99, u);
      T.forEach((t, i) => darts[i].forEach((m, j) => {
        const g = smooth(0.03 + i * 0.29 + j * 0.04, 0.06 + i * 0.29 + j * 0.04, u), [hx, hy] = hits[i][j];
        m.visible = g > 0.01 && out > 0.02; m.position.set(cx(i) + hx, Y + hy, 0.25 + 3 * (1 - g)); m.scale.setScalar(Math.max(out, 0.01));
      }));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
