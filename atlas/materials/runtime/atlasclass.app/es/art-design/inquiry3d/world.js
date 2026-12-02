// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Works are paper
// solids on plinths and floor slabs, people are small paper pawns, and the things the chapter is about (a question,
// a record, a comparison, a connection) travel between them. Colour code: red is what the page is about (the inquiry
// as a thread through the works, the experience, the inquiry's row of works, the chosen question, the work in its
// contexts, the comparison, the selection, the connections being evaluated); blue the second thing (documentation,
// the theme's row, the contexts and viewers' side, the questions a selection raises, feedback).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { path: 0, doc: 36, theme: 72, rank: 108, cycle: 144, context: 180, trad: 216, select: 252, evaluate: 288 };

const TAU = 2 * Math.PI, { smooth } = M;
let seed = 2026;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V(), T3 = V();
// a board title is centred over its anchor (the class itself hangs it to the right of it), lines centred too
const ctr = h => `<span style="display: inline-block; transform: translateX(-50%); text-align: center; line-height: 1.3">${h}</span>`;
const mark = (html, at, cls = 'mark') => ({ cls, html: cls === 'board' ? ctr(html) : html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text: cls === 'board' ? () => ctr(text()) : text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;
const pc = x => `${Math.round(100 * x)}%`;

// many copies of one small solid (pawns, records): put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 8 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, q = Q0, sy = s) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, sy, s); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// people as pawns: a body and a head, standing on y
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), HEAD = new THREE.SphereGeometry(0.13, 16, 12);
function pawns(parent, n, { pal = 'paper', name = "Espectador", o, r } = {}) {
  const b = swarm(parent, BODY, n, { pal, tone: 'lo', name, o, r }), h = swarm(parent, HEAD, n, { pal, tone: 'lo', name, o, r });
  return { begin() { b.begin(); h.begin(); }, put(x, y, z, s = 1) { b.put(x, y + 0.22 * s, z, s); h.put(x, y + 0.56 * s, z, s); }, end() { b.end(); h.end(); } };
}
// a block moved and sized every frame
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { tone = 'mid', mat } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat }); m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.visible = x1 - x0 > 1e-3 && y1 - y0 > 1e-3; };
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, rot } = {}) =>
  part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, rot });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
// a point along the arc from A to B, lifted by h at its middle
const arcAt = (A, B, h, t, out) => out.set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t));
// a thread drawn along an arc from A to B as u goes 0 → 1, with a bead at its tip
function thread(parent, name, { r = 0.06, n = 40, pal = 'red' } = {}) {
  const geo = liveTube(n, r, 8), tube = part(parent, geo, { pal, tone: 'hi', name }); tube.userData.home = null;
  const bead = part(parent, new THREE.SphereGeometry(r * 2.2, 16, 12), { pal, tone: 'hi', name }); bead.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  return {
    set(A, B, h, u) {
      tube.visible = bead.visible = u > 0.01;
      if (!tube.visible) return;
      for (let i = 0; i <= n; i++) arcAt(A, B, h, u * i / n, pts[i]);
      geo.update(pts); bead.position.copy(pts[n]);
    },
  };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 2.A.3: one inquiry as a thread through six works, each opening the block further ----------
  {
    const X = ST.path, n = M.PATH.length, L = 2, top = 0.5, xs = M.PATH.map((_, k) => X + 3.6 * (k - (n - 1) / 2));
    const fl = asm('floor', root, { title: "El piso del taller", sub: "seis pedestales, uno para cada obra en orden" });
    slab(fl, 22, 0.4, 5, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "Piso" });
    xs.forEach(x => slab(fl, 2.4, top, 2.4, [x, top / 2, 0], { pal: 'base', tone: 'lo', name: "Pedestal" }));
    const wk = asm('works', root, { title: "Seis obras", sub: "una línea de indagación hipotética: un bloque, abierto más cada vez" });
    // each work: a frame of four blocks around a square opening of side v·L, rising out of its plinth
    const frames = xs.map((x, k) => {
      const g = new THREE.Group(); g.position.set(x, top, 0); wk.add(g);
      return { g, b: [0, 1, 2, 3].map(() => block(g, 'paper', `Obra ${k + 1}`)) };
    });
    const th = asm('thread', root, { title: "La indagación", sub: "una pregunta, afinada, que guía cada obra" });
    // the thread passes through each opening (in front of the first, still-solid block)
    const way = [V(xs[0] - 2.6, top + L / 2 + 0.4, 0.6), ...xs.map((x, k) => V(x, top + L / 2, M.PATH[k].v ? 0 : L / 2 + 0.5)), V(xs[n - 1] + 2.6, top + L / 2 + 0.4, 0)];
    const crv = new THREE.CatmullRomCurve3(way), N = 160, geo = liveTube(N, 0.07, 8);
    const tube = part(th, geo, { pal: 'red', tone: 'hi', name: "La indagación" }); tube.userData.home = null;
    const bead = part(th, new THREE.SphereGeometry(0.16, 16, 12), { pal: 'red', tone: 'hi', name: "La indagación" }); bead.userData.home = null;
    const pts = Array.from({ length: N + 1 }, () => V());
    let u = 0, k = 0;
    labels.push(live(() => V(X, 5.4, 0), () => { const w = M.PATH[k].q.split(' '), h = Math.ceil(w.length / 2); return `‘${w.slice(0, h).join(' ')}<br>${w.slice(h).join(' ')}’`; }, 'board'),
      ...xs.map((x, j) => live(() => V(x, -0.6, 1.9), () => pc(M.removed(M.PATH[j].v)), 'tick')),
      live(() => bead.visible ? bead.position.clone().add(V(0, 0.7, 0)) : null, () => 'inquiry', "vec red"));
    ups.push(s => {
      u = M.U(s, 'path'); const at = M.pathAt(u), out = smooth(0.9, 1, u); k = M.pathK(u);
      frames.forEach(({ g, b }, j) => {
        const a = j > 1 ? smooth(j, j + 0.7, at) * (1 - out) : 1, v = M.PATH[j].v * (j > 1 ? smooth(j + 0.3, j + 1, at) : 1), w = (L - v * L) / 2;
        g.scale.set(1, Math.max(a, 1e-3), 1); g.visible = a > 0.01;
        place(b[0], -L / 2, L / 2, 0, w, -L / 2, L / 2); place(b[1], -L / 2, L / 2, L - w, L, -L / 2, L / 2);
        place(b[2], -L / 2, L / 2, w, L - w, -L / 2, -L / 2 + w); place(b[3], -L / 2, L / 2, w, L - w, L / 2 - w, L / 2);
      });
      // the thread's length follows the works: it reaches work j when work j starts to rise
      const t = (Math.min(at + 0.5, n) + smooth(0.8, 0.88, u)) / (n + 1) * smooth(0, 0.03, u) * (1 - out);
      tube.visible = bead.visible = t > 0.01;
      if (tube.visible) { for (let i = 0; i <= N; i++) crv.getPoint(t * i / N, pts[i]); geo.update(pts); bead.position.copy(pts[N]); }
    });
  }

  // ---------- 1.A: an experience, documented six ways; the records gather into one resource ----------
  {
    const X = ST.doc, F = M.FORMATS, nF = F.length, C = V(X, 1.9, 0.4);
    const tb = asm('table', root, { title: "La mesa de trabajo", sub: "donde se guardan los registros" });
    slab(tb, 14, 0.4, 7.4, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "Mesa" });
    slab(tb, 1.6, 0.8, 1.6, [X, 0.4, 0.4], { pal: 'base', tone: 'lo', name: "Soporte" });
    const ex = asm('experience', root, { title: "Una experiencia", sub: "una piedra desgastada por el agua, encontrada en una caminata (hipotética)" });
    const stone = part(ex, new THREE.TorusGeometry(0.62, 0.42, 20, 44), { pal: 'red', tone: 'mid', name: "La experiencia: una piedra desgastada", pos: [C.x, C.y, C.z] });
    stone.scale.set(1, 0.82, 0.62);
    const dc = asm('docs', root, { title: "Documentación", sub: "registrar información: los formatos de EK 1.A.2" });
    // the homes: an arc behind the stone
    const homes = F.map((_, k) => { const a = Math.PI * (0.08 + 0.84 * k / (nF - 1)); return V(X + 5.4 * Math.cos(a), 0, 0.2 - 3.2 * Math.sin(a)); });
    const card = (g, name) => part(g, box(1.5, 1.1, 0.07, 0.03), { pal: 'board', tone: 'mid', name, pos: [0, 0.75, 0], rot: [-0.25, 0, 0] });
    const recs = F.map((f, k) => {
      const g = new THREE.Group(); dc.add(g); const nm = `Documentation: ${f}`;
      if (k === 0) { card(g, nm); part(g, new THREE.TorusGeometry(0.3, 0.035, 8, 40), { pal: 'blue', tone: 'hi', name: nm, pos: [0, 0.77, 0.06], rot: [-0.25, 0, 0] }); }
      if (k === 1) { card(g, nm); part(g, box(1.2, 0.8, 0.03, 0.01), { pal: 'blue', tone: 'mid', name: nm, pos: [0, 0.77, 0.05], rot: [-0.25, 0, 0] }); }
      if (k === 2) part(g, box(0.7, 0.5, 0.7, 0.08), { pal: 'blue', tone: 'mid', name: nm, pos: [0, 0.25, 0] });
      if (k === 3) { const t = part(g, new THREE.TorusGeometry(0.3, 0.2, 14, 30), { pal: 'blue', tone: 'mid', name: nm, pos: [0, 0.42, 0] }); t.scale.set(1, 0.82, 0.62); }
      if (k === 4) { card(g, nm); [0.3, 0.1, -0.1, -0.3].forEach(y => part(g, box(1.0, 0.06, 0.03, 0.01), { pal: 'blue', tone: 'mid', name: nm, pos: [0, 0.75 + y * Math.cos(0.25), 0.06 + y * Math.sin(0.25)], rot: [-0.25, 0, 0] })); }
      if (k === 5) { part(g, cyl(0.4, 0.3, 28), { pal: 'blue', tone: 'mid', name: nm, pos: [0, 0.15, 0] }); part(g, cyl(0.16, 0.12, 20), { pal: 'board', tone: 'mid', name: nm, pos: [0, 0.36, 0] }); }
      return g;
    });
    // the stack: in front of the stand, records shrunk and piled
    const stackAt = k => V(X + 4.0 + 0.12 * (k % 2), 0.1 + k * 0.42, 2.2);
    let u = 0, p = M.docAt(0);
    labels.push(mark("una experiencia", () => V(C.x, C.y + 1.5, C.z), "vec red"),
      live(() => V(X, 5.6, 0), () => p.gather > 0.5 ? "la documentación se vuelve un recurso" : `documentada de ${Math.min(Math.floor(p.n), nF)} de ${nF} maneras`, 'board'),
      ...F.map((f, k) => live(() => p.n > k + 0.9 && p.gather < 0.2 ? homes[k].clone().add(V(0, -0.5, 1.0)) : null, () => f, 'tick')));
    ups.push(s => {
      u = M.U(s, 'doc'); p = M.docAt(u);
      recs.forEach((g, k) => {
        const t = Math.min(Math.max(p.n - k, 0), 1), e = smooth(0, 1, t), sc = e * (1 - p.out) * lerp(1, 0.8, p.gather);
        arcAt(C, homes[k], 2.2, e, T1); T1.lerp(stackAt(k), p.gather);
        g.position.copy(T1); g.scale.setScalar(Math.max(sc, 1e-3)); g.visible = sc > 0.01;
      });
    });
  }

  // ---------- SI row A: a theme (blue, unrelated forms) against an inquiry (red, each work answering the last) ----------
  {
    const X = ST.theme, xs = [0, 1, 2, 3].map(k => X - 6.6 + 4.4 * k), zb = -2.6, zf = 2.0, top = 0.5;
    const pl = asm('plinths', root, { title: "Dos filas de pedestales", sub: "cuatro obras cada una" });
    slab(pl, 18.6, 0.4, 9.4, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "Piso" });
    xs.forEach(x => { slab(pl, 2.2, top, 2.2, [x, top / 2, zb], { pal: 'base', tone: 'lo', name: "Pedestal" }); slab(pl, 2.2, top, 2.2, [x, top / 2, zf], { pal: 'base', tone: 'lo', name: "Pedestal" }); });
    const tr = asm('themerow', root, { title: "Un tema: ‘equilibrio’", sub: "cuatro obras sobre un mismo asunto; ninguna surge de otra" });
    const tg = [
      new THREE.SphereGeometry(0.8, 28, 20), new THREE.ConeGeometry(0.8, 1.8, 30), new THREE.TorusGeometry(0.62, 0.22, 16, 40), new THREE.BoxGeometry(1.3, 1.3, 1.3),
    ].map((g, k) => { const m = part(tr, g, { pal: 'blue', tone: 'mid', name: `Obra del tema: ${M.THEME.works[k]}` }); m.userData.home = null; return m; });
    const ty = [0.8, 0.9, 0.84, 0.65];
    const ir = asm('inquiryrow', root, { title: "Una indagación", sub: M.INQ.q });
    const iw = xs.map((x, k) => {
      const g = new THREE.Group(); g.position.set(x, top, zf); ir.add(g);
      const c = M.INQ.contact[k], th = (1 - c) * 0.32, fw = 1.2 * c;
      part(g, box(Math.max(fw, 0.12), 0.3, 0.8, 0.03), { pal: 'red', tone: 'mid', name: `Obra de la indagación ${k + 1}: su pie`, pos: [0, 0.15, 0] });
      part(g, box(1.2, 2.2, 0.8, 0.04), { pal: 'red', tone: 'mid', name: `Obra de la indagación ${k + 1}`, pos: [Math.sin(th) * 1.1, 0.3 + Math.cos(th) * 1.1, 0], rot: [0, 0, -th] });
      return g;
    });
    let u = 0;
    const show = (k, u) => k ? smooth(0.06 + 0.17 * k, 0.16 + 0.17 * k, u) * (1 - smooth(0.9, 1, u)) : 1;
    labels.push(mark(`un tema: ‘${M.THEME.name}’`, () => V(X, 3.6, zb - 1.2), 'board'), mark(`una indagación: ‘${M.INQ.q}’`, () => V(X, -0.6, zf + 3.4), 'board'),
      ...xs.map((x, k) => live(() => show(k, u) > 0.5 ? V(x, -0.6, zf + 1.6) : null, () => `base ${pc(M.INQ.contact[k])}`, 'tick')));
    ups.push(s => {
      u = M.U(s, 'theme'); const a = 1;   // the theme's works are simply there, in no order
      tg.forEach((m, k) => { m.position.set(xs[k], top + ty[k] * a, zb); m.scale.setScalar(Math.max(a, 1e-3)); m.visible = a > 0.01; });
      iw.forEach((g, k) => { const e = show(k, u); g.scale.set(1, Math.max(e, 1e-3), 1); g.visible = e > 0.01; });
    });
  }

  // ---------- 2.A.2: six questions, grouped by how they open, ranked by potential; the top one turns red ----------
  {
    const X = ST.rank, Q = M.QS, n = Q.length;
    const fl = asm('rankfloor', root, { title: "El muro de tarjetas", sub: "donde se ordenan las preguntas" });
    slab(fl, 15.4, 0.4, 6, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "Piso" });
    const cg = asm('cards', root, { title: "Preguntas", sub: "las seis de un estudiante hipotético, en tarjetas" });
    const cards = Q.map((q, i) => { const m = part(cg, box(2.3, 0.9, 0.08, 0.03), { pal: 'board', tone: 'mid', name: `Pregunta: ${q.q}` }); m.userData.home = null; return m; });
    const ch = asm('chosen', root, { title: "La pregunta guía", sub: "la que tiene más potencial de descubrimiento" });
    const red = part(ch, box(2.36, 0.96, 0.06, 0.03), { name: "La pregunta guía", mat: fader('red') }); red.userData.home = null;
    const rk = asm('ranks', root, { title: "El orden", sub: "cada columna: las calificaciones de tres compañeros sumadas" });
    const peds = Q.map(q => block(rk, 'base', `Potential: ${q.pot}`, { tone: 'lo' }));
    const heap = Q.map((_, i) => ({ p: V(X - 3 + rand() * 6, 0.6 + i * 0.35, -1 + rand() * 2.4), r: (rand() - 0.5) * 0.9 }));
    const grp = Q.map((q, i) => { const c = M.STEMS.indexOf(q.stem), j = Q.slice(0, i).filter(x => x.stem === q.stem).length; return V(X - 5 + 5 * c, 1.0 + 1.3 * j, 0); });
    const H = p => p * 0.2, rnk = Q.map((q, i) => { const r = M.ORDER.indexOf(i); return V(X - 6.25 + 2.5 * r, H(q.pot) + 0.6, 0); });
    let u = 0, p = M.rankAt(0);
    labels.push(live(() => V(X, 6.6, 0), () => M.rankStep(u), 'board'),
      ...M.STEMS.map((st, c) => live(() => p.group > 0.6 && p.rank < 0.3 ? V(X - 5 + 5 * c, 0.1, 1.4) : null, () => `‘${st} …’`, 'tick')),
      ...Q.map((q, i) => live(() => cards[i].position.clone().add(V(0, 0, 0.1)), () => q.short)),
      ...Q.map((q, i) => live(() => p.rank > 0.6 && p.out < 0.4 ? V(rnk[i].x, -0.6, 1.2) : null, () => `${q.pot}`, 'tick')));
    ups.push(s => {
      u = M.U(s, 'rank'); p = M.rankAt(u);
      Q.forEach((q, i) => {
        T1.copy(heap[i].p).lerp(grp[i], p.group).lerp(rnk[i], p.rank).lerp(heap[i].p, p.out);
        cards[i].position.copy(T1); cards[i].rotation.z = heap[i].r * (1 - p.group) + heap[i].r * p.out;
        const h = H(q.pot) * p.rank * (1 - p.out); place(peds[i], rnk[i].x - 0.5, rnk[i].x + 0.5, 0, h, -0.5, 0.5);
      });
      red.position.copy(cards[M.TOP].position).add(V(0, 0, 0.05)); red.rotation.z = cards[M.TOP].rotation.z;
      setFade(red, p.pick * (1 - p.out));
    });
  }

  // ---------- 1.B: inquiry guides investigation; each lap round the stations adds a course to the work ----------
  {
    const X = ST.cycle, R = 5, nS = M.STATIONS.length, ang = k => Math.PI / 2 + k * TAU / nS;
    const at = a => V(X + R * Math.cos(a), 0.9, R * Math.sin(a));
    const rg = asm('ring', root, { title: "La investigación", sub: "preguntar, practicar, experimentar, revisar, aprender" });
    part(rg, cyl(7, 0.4, 72), { pal: 'base', tone: 'lo', name: "Piso", pos: [X, -0.2, 0] });
    M.STATIONS.forEach((st, k) => { const p = at(ang(k)); part(rg, cyl(0.55, 0.8, 28), { pal: 'paper', tone: 'mid', name: `Estación: ${st}`, pos: [p.x, 0.4, p.z] }); });
    const gw = asm('growing', root, { title: "La obra", sub: "una hilada más en cada vuelta" });
    const courses = Array.from({ length: M.LAPS }, (_, j) => { const r = 1.5 - 0.18 * j + 0.1 * Math.sin(j * 1.7); const m = part(gw, cyl(r, 0.5, 48, r - 0.12), { pal: 'paper', tone: 'mid', name: `Hilada ${j + 1}` }); m.userData.home = null; return m; });
    const tk = asm('token', root, { title: "La indagación", sub: "recorriendo la investigación y dirigiéndola" });
    const tok = part(tk, new THREE.SphereGeometry(0.32, 20, 14), { pal: 'red', tone: 'hi', name: "La indagación" }); tok.userData.home = null;
    const trail = liveTube(30, 0.08, 8), tr = part(tk, trail, { pal: 'red', tone: 'hi', name: "La indagación" }); tr.userData.home = null;
    const tp = Array.from({ length: 31 }, () => V());
    const rc = asm('record', root, { title: "Documentación", sub: "un registro dejado en cada estación: un recurso" });
    const pile = swarm(rc, new THREE.BoxGeometry(0.9, 0.06, 0.65), nS * M.LAPS, { pal: 'blue', tone: 'lo', name: "Un registro", o: [X + 2.6, 0, 2.6], r: 3 });
    let c = M.cycleAt({ c: 0 });
    labels.push(...M.STATIONS.map((st, k) => mark(st, () => at(ang(k)).add(V(0, -1.0, 0.9)), 'tick')),
      live(() => V(X, 5.6, 0), () => `vuelta ${c.lap + 1} de ${M.LAPS}: ${M.STATIONS[c.k]}`, 'board'),
      mark('records', () => V(X + 2.6, -0.5, 3.6), 'tick'));
    ups.push(s => {
      c = M.cycleAt(s); const last = c.lap === M.LAPS - 1 ? smooth(4.2, 4.9, c.x) : 0;
      let y = 0.25;
      courses.forEach((m, j) => {
        const a = (c.lap > j ? 1 : c.lap === j ? smooth(3, 3.6, c.x) : 0) * (1 - last);
        m.scale.set(1, Math.max(a, 1e-3), 1); m.position.set(X, y + 0.25 * a, 0); m.visible = a > 0.01; y += 0.5 * a;
      });
      const a = ang(c.x); tok.position.copy(at(a)).add(V(0, 0.55, 0));
      for (let i = 0; i <= 30; i++) tp[i].copy(at(a - 0.7 * (1 - i / 30))).add(V(0, 0.55, 0));
      trail.update(tp);
      const done = Math.floor((c.lap * nS + c.x) * (1 - last));
      pile.begin(); for (let i = 0; i < done; i++) pile.put(X + 2.6 + 0.05 * Math.sin(i * 2.3), 0.04 + i * 0.07, 2.6 + 0.05 * Math.cos(i * 1.9), 1, Q0); pile.end();
    });
  }

  // ---------- 1.C.4–1.C.6: one work, two contexts, and what viewers make of it ----------
  {
    const X = ST.context, PH = 2.2, W = M.CTX;
    const ct = asm('context', root, { title: "Contexto", sub: "cuándo, dónde, cómo, por qué y por quién se hace y se ve" });
    slab(ct, 18, 0.4, 10, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "Suelo" });
    const wall = part(ct, box(10, 5, 0.3, 0.04), { name: "Muro de la galería", mat: fader('blue', 0.5), pos: [X, 2.5, -3.2] }); wall.userData.home = null;
    const plinth = block(ct, 'paper', "Pedestal de la galería");
    const lawn = part(ct, box(16, 0.08, 8, 0.02), { name: "El parque", mat: fader('blue', 0.4), pos: [X, 0.05, 0] }); lawn.userData.home = null;
    const wk = asm('work', root, { title: "La obra", sub: "el mismo arco en ambos lugares (hipotético)" });
    const arch = part(wk, new THREE.TorusGeometry(0.62, 0.16, 18, 48, Math.PI), { pal: 'red', tone: 'mid', name: "La obra: un arco" }); arch.userData.home = null;
    const vw = asm('viewers', root, { title: "Espectadores", sub: "cada uno aporta su propia experiencia" });
    const crowd = pawns(vw, 3, { name: "Espectador", o: [X, 0, 0] });
    const gal = [V(X - 1.6, 0, 2.0), V(X + 1.5, 0, 2.3), V(X + 0.2, 0, 3.0)], park = [V(X - 4.5, 0, 2.6), V(X + 4.2, 0, 1.8), V(X, 0, 3.4)];
    let u = 0, w = 0;
    const cx = () => W[w < 0.5 ? 0 : 1];
    labels.push(live(() => V(X, 7.0, 0), () => `viewed ${cx().where}`, 'board'),
      live(() => V(X, arch.position.y + arch.scale.y * 0.78 + 0.5, 0), () => "la misma obra", "vec red"),
      live(() => { const p = crowd._p0; return p && Math.abs(w - 0.5) > 0.4 ? p.clone().add(V(0, 1.1, 0)) : null; }, () => `‘${cx().reads[0]}’`, 'mark'),
      live(() => { const p = crowd._p1; return p && Math.abs(w - 0.5) > 0.4 ? p.clone().add(V(0, 1.1, 0)) : null; }, () => `‘${cx().reads[1]}’`, 'mark'));
    crowd._p0 = V(); crowd._p1 = V();
    ups.push(s => {
      u = M.U(s, 'context'); w = M.ctxW(u);
      const sc = lerp(W[0].scale, W[1].scale, w), y0 = PH * (1 - w);
      place(plinth, X - 0.9, X + 0.9, 0, Math.max(y0, 1e-3), -0.9, 0.9);
      arch.scale.setScalar(sc); arch.position.set(X, y0, 0);
      setFade(wall, 0.5 * (1 - w)); setFade(lawn, 0.4 * w);
      // in the park one viewer walks through the arch, and back
      const walk = Math.sin(Math.PI * smooth(0.5, 0.78, u));
      crowd.begin();
      gal.forEach((g, i) => { T1.copy(g).lerp(park[i], w); if (i === 2) T1.z = lerp(T1.z, -2.4, walk * w); crowd.put(T1.x, 0, T1.z); if (i === 0) crowd._p0.copy(T1); if (i === 1) crowd._p1.copy(T1); });
      crowd.end();
    });
  }

  // ---------- 1.D: the student's work compared with four traditions in turn ----------
  {
    const X = ST.trad, xs = [0, 1, 2, 3].map(k => X - 7.5 + 5 * k), zb = -2.6, top = 1.0;
    const tr = asm('traditions', root, { title: "Tradiciones", sub: "cuatro maneras genéricas de hacer forma, de muchas culturas y épocas" });
    slab(tr, 19.5, 0.4, 10.6, [X, -0.2, 0.4], { pal: 'base', tone: 'lo', name: "Piso" });
    const groups = xs.map((x, k) => { slab(tr, 2.4, top, 2.4, [x, top / 2, zb], { pal: 'base', tone: 'lo', name: "Pedestal" }); const g = new THREE.Group(); g.position.set(x, top, zb); tr.add(g); return g; });
    // stacked stone: four rough courses
    [[1.6, 0.5], [1.3, 0.45], [1.1, 0.42], [0.8, 0.38]].reduce((y, [w, h], i) => { part(groups[0], box(w, h, w * 0.8, 0.12), { pal: 'paper', name: "Piedra apilada", pos: [(rand() - 0.5) * 0.15, y + h / 2, 0], rot: [0, (rand() - 0.5) * 0.6, (rand() - 0.5) * 0.08], ex: [0, 0.3 * i, 0] }); return y + h; }, 0);
    // coil-built vessel: rings swelling and closing
    [0.55, 0.72, 0.82, 0.8, 0.68, 0.5].forEach((r, i) => part(groups[1], new THREE.TorusGeometry(r, 0.13, 12, 40), { pal: 'paper', name: "Vasija hecha con rollos", pos: [0, 0.13 + i * 0.24, 0], rot: [Math.PI / 2, 0, 0], ex: [0, 0.15 * i, 0] }));
    part(groups[1], cyl(0.55, 0.08, 32), { pal: 'paper', name: "Vasija hecha con rollos", pos: [0, 0.04, 0] });
    // carving: a block with a corner taken away, and the chips
    slab(groups[2], 1.4, 0.9, 1.2, [0, 0.45, 0], { name: "Tallado" }); slab(groups[2], 0.7, 0.9, 1.2, [-0.35, 1.35, 0], { name: "Tallado", ex: [0, 0.4, 0] });
    [[0.75, 0.6], [0.95, 0.4], [0.6, 0.35]].forEach(([x, z]) => part(groups[2], box(0.18, 0.12, 0.15, 0.03), { pal: 'paper', tone: 'lo', name: "Esquirlas", pos: [x, 0.06, z] }));
    // open construction: the edges of a cube, joined
    { const s = 1.5, h = s / 2, e = [];
      for (const a of [-h, h]) for (const b of [-h, h]) { e.push([[a, 0, b], [a, s, b]]); e.push([[-h, a + h, b], [h, a + h, b]]); e.push([[a, b + h, -h], [a, b + h, h]]); }
      e.forEach(([A, B]) => { const m = rod(groups[3], { r: 0.05, pal: 'ink', tone: 'mid', name: "Construcción abierta" }); setRod(m, V(...A), V(...B)); m.userData.home = m.position.clone(); }); }
    const mn = asm('mine', root, { title: "La obra del estudiante", sub: "espirales abiertas sostenidas separadas sobre tres varillas (hipotético)" });
    const MX = X, MZ = 3.4;
    slab(mn, 2.4, 0.6, 2.4, [MX, 0.3, MZ], { pal: 'base', tone: 'lo', name: "Pedestal" });
    [0.6, 0.8, 0.92, 0.88, 0.7].forEach((r, i) => part(mn, new THREE.TorusGeometry(r, 0.11, 12, 40), { pal: 'red', tone: 'mid', name: "Una espiral abierta", pos: [MX, 0.8 + i * 0.5, MZ], rot: [Math.PI / 2, 0, 0], ex: [0, 0.2 * i, 0] }));
    [0, 1, 2].forEach(i => { const a = i * TAU / 3, m = rod(mn, { r: 0.04, pal: 'ink', tone: 'mid', name: "Una varilla" }); setRod(m, V(MX + 0.6 * Math.cos(a), 0.6, MZ + 0.6 * Math.sin(a)), V(MX + 0.6 * Math.cos(a), 3.0, MZ + 0.6 * Math.sin(a))); m.userData.home = m.position.clone(); });
    const cp = asm('compare', root, { title: "Una comparación", sub: "materiales, procesos e ideas, lado a lado" });
    const t = thread(cp, "Una comparación");
    let at = { k: 0, u: 0 };
    const A = V(MX, 3.5, MZ), B = k => V(xs[k], top + 2.2, zb);
    labels.push(...M.TRAD.map((d, k) => mark(d.name, () => V(xs[k], -0.6, zb + 1.6), 'tick')), mark("la obra de la estudiante", () => V(MX, -0.6, MZ + 1.7), 'tick'),
      live(() => at.u > 0.3 && at.u < 0.92 ? arcAt(A, B(at.k), 1.6, 0.5, V()).add(V(0, 0.7, 0)) : null, () => `${M.TRAD[at.k].rel}`, "vec red"),
      live(() => at.u > 0.3 && at.u < 0.92 ? V(X, 6.8, 0) : null, () => `${M.TRAD[at.k].name}: ${M.TRAD[at.k].how};<br>la obra de la estudiante ${M.TRAD[at.k].rel === 'aligns' ? 'aligns' : "lo desafía"}: ${M.TRAD[at.k].why}`, 'board'));
    ups.push(s => {
      at = M.turn(s, 'trad', M.TRAD.length);
      t.set(A, B(at.k), 1.6, smooth(0.05, 0.3, at.u) * (1 - smooth(0.88, 0.98, at.u)));
      groups.forEach((g, k) => { g.position.y = top + (k === at.k ? 0.35 * Math.sin(Math.PI * smooth(0.25, 0.9, at.u)) : 0); });
    });
  }

  // ---------- 1.F: selecting a material raises questions about a process and an idea ----------
  {
    const X = ST.select, S = M.SEL, xs = [0, 1, 2, 3].map(k => X - 6 + 4 * k), zr = [-3, 0, 3];
    const tb = asm('studiotable', root, { title: "La mesa del taller", sub: "tres filas: materiales, procesos, ideas" });
    slab(tb, 16, 0.4, 9.4, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "Mesa" });
    const ms = asm('samples', root, { title: "Materiales", sub: S.materials.join(', ') });
    const helix = new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => V(0.4 * Math.cos(i * 0.5), 0.15 + i * 0.016, 0.4 * Math.sin(i * 0.5))));
    const mg = S.materials.map((_, k) => { const g = new THREE.Group(); g.position.set(xs[k], 0, zr[0]); ms.add(g); return g; });
    part(mg[0], new THREE.TubeGeometry(helix, 160, 0.04, 8), { pal: 'ink', tone: 'mid', name: "Material: alambre" });
    part(mg[1], box(1.1, 0.04, 0.8, 0.01), { pal: 'paper', name: "Material: papel", pos: [-0.25, 0.3, 0], rot: [0, 0, 0.5] }); part(mg[1], box(1.1, 0.04, 0.8, 0.01), { pal: 'paper', name: "Material: papel", pos: [0.25, 0.3, 0], rot: [0, 0, -0.5] });
    { const c = part(mg[2], new THREE.SphereGeometry(0.5, 24, 16), { pal: 'dark', name: "Material: barro", pos: [0, 0.32, 0] }); c.scale.set(1, 0.65, 1); }
    part(mg[3], box(1.0, 0.6, 0.6, 0.05), { pal: 'base', name: "Material: madera", pos: [0, 0.3, 0] });
    const tile = (parent, k, z, nm) => { const m = part(parent, box(2.6, 0.16, 1.2, 0.04), { pal: 'board', tone: 'mid', name: nm }); m.position.set(xs[k], 0.08, z); m.userData.home = null; return m; };
    const pr = asm('processes', root, { title: "Procesos", sub: S.processes.join(', ') }), pt = S.processes.map((p, k) => tile(pr, k, zr[1], `Process: ${p}`));
    const id = asm('ideas', root, { title: "Ideas", sub: S.ideas.join(', ') }), it = S.ideas.map((p, k) => tile(id, k, zr[2], `Idea: ${p}`));
    const pk = asm('pick', root, { title: "Una selección", sub: "un material, y las preguntas que plantea" });
    const ringM = part(pk, new THREE.TorusGeometry(0.95, 0.07, 10, 48), { pal: 'red', tone: 'hi', name: "El material elegido", rot: [Math.PI / 2, 0, 0] }); ringM.userData.home = null;
    const qa = asm('asks', root, { title: "Preguntas que plantea", sub: "¿cómo puede usarse? ¿qué connota?" });
    const tP = thread(qa, "¿Cómo puede usarse?", { pal: 'blue', r: 0.05 }), tI = thread(qa, "¿Qué connota?", { pal: 'blue', r: 0.05 });
    const ringP = part(qa, new THREE.TorusGeometry(1.15, 0.05, 10, 48), { pal: 'blue', tone: 'hi', name: "El proceso elegido", rot: [Math.PI / 2, 0, 0] }); ringP.userData.home = null;
    const ringI = part(qa, new THREE.TorusGeometry(1.15, 0.05, 10, 48), { pal: 'blue', tone: 'hi', name: "La idea elegida", rot: [Math.PI / 2, 0, 0] }); ringI.userData.home = null;
    let at = { k: 0, u: 0 }, p = M.pickAt(0);
    const P = () => M.PICKS[at.k], on = () => p.m > 0.5 && p.out < 0.5;
    labels.push(...S.processes.map((x, k) => mark(x, () => V(xs[k], 0.2 + pt[k].position.y, zr[1] + 0.2), 'tick')), ...S.ideas.map((x, k) => mark(x, () => V(xs[k], 0.2 + it[k].position.y, zr[2] + 0.2), 'tick')),
      ...S.materials.map((x, k) => mark(x, () => V(xs[k], 1.5 + mg[k].position.y, zr[0]), 'tick')),
      live(() => p.ask > 0.6 && p.out < 0.5 ? V(xs[P().p] + 2.2, 0.9, zr[1]) : null, () => "¿cómo puede usarse?", 'qmark'),
      live(() => p.ask > 0.6 && p.out < 0.5 ? V(xs[P().i] + 2.2, 0.9, zr[2]) : null, () => "¿qué connota?", 'qmark'),
      live(() => V(X, 5.4, 0), () => `${S.materials.length} × ${S.processes.length} × ${S.ideas.length} = ${M.COMBOS} combinaciones; elegido: ${p.pi > 0.5 && p.out < 0.5 ? `${S.materials[P().m]}, ${S.processes[P().p]}, ${S.ideas[P().i]}` : on() ? S.materials[P().m] : '…'}${on() ? `<br>inherente: ${P().inherent}<br>interpretado: ${P().interpreted}` : ''}`, 'board'));
    ups.push(s => {
      at = M.turn(s, 'select', M.PICKS.length); p = M.pickAt(at.u); const k = P(), o = 1 - p.out;
      mg.forEach((g, j) => { g.position.y = j === k.m ? 0.9 * p.m * o : 0; });
      ringM.position.set(xs[k.m], 0.1, zr[0]); ringM.scale.setScalar(Math.max(p.m * o, 1e-3)); ringM.visible = p.m * o > 0.01;
      const A = V(xs[k.m], 1.4 * p.m * o + 0.4, zr[0]);
      tP.set(A, V(xs[k.p], 0.6, zr[1]), 1.2, p.ask * o); tI.set(A, V(xs[k.i], 0.6, zr[2]), 1.8, p.ask * o);
      pt.forEach((m, j) => { m.position.y = 0.08 + (j === k.p ? 0.5 * p.pi * o : 0); }); it.forEach((m, j) => { m.position.y = 0.08 + (j === k.i ? 0.5 * p.pi * o : 0); });
      ringP.position.set(xs[k.p], 0.02, zr[1]); ringP.scale.setScalar(Math.max(p.pi * o, 1e-3)); ringP.visible = p.pi * o > 0.01;
      ringI.position.set(xs[k.i], 0.02, zr[2]); ringI.scale.setScalar(Math.max(p.pi * o, 1e-3)); ringI.visible = p.pi * o > 0.01;
    });
  }

  // ---------- 1.E: evaluation: components, their connections, feedback, and a revision that strengthens one ----------
  {
    const X = ST.evaluate, top = 1.4, nV = M.VIEWERS;
    const fl = asm('critique', root, { title: "Una crítica de grupo", sub: `${nV} compañeros alrededor de una obra (hipotética)` });
    part(fl, cyl(6.5, 0.4, 72), { pal: 'base', tone: 'lo', name: "Piso", pos: [X, -0.2, 0] });
    const crowd = pawns(fl, nV, { name: "Compañero", o: [X, 0, 0] });
    const seats = Array.from({ length: nV }, (_, i) => { const a = Math.PI * (0.15 + 0.7 * i / (nV - 1)); return V(X + 4.6 * Math.cos(a), 0, 4.6 * Math.sin(a) * 0.9 + 0.4); });
    crowd.begin(); seats.forEach(p => crowd.put(p.x, 0, p.z, 1.3)); crowd.end();
    const pc_ = asm('piece', root, { title: "La obra", sub: "una losa, un vertical y un anillo (hipotético)" });
    slab(pc_, 2.2, top, 2.2, [X, top / 2, 0], { pal: 'base', tone: 'lo', name: "Pedestal" });
    slab(pc_, 1.8, 0.25, 1.4, [X, top + 0.12, 0], { name: "La obra: losa" });
    slab(pc_, 0.4, 2.0, 0.4, [X - 0.3, top + 1.25, 0], { name: "La obra: vertical", ex: [0, 0.4, 0] });
    const ring = part(pc_, new THREE.TorusGeometry(0.5, 0.1, 12, 40), { pal: 'paper', tone: 'mid', name: "La obra: anillo" }); ring.userData.home = null;
    const cm = asm('parts3', root, { title: "Componentes", sub: "material, proceso, idea" });
    const C = M.COMP.map((_, k) => { const a = Math.PI / 2 + k * TAU / 3; return V(X + 2.4 * Math.cos(a) * 1.1, top + 2.2 + 1.3 * Math.sin(a), 0.6); });
    const toks = C.map((c, k) => { const m = part(cm, new THREE.SphereGeometry(0.26, 20, 14), { pal: 'red', tone: 'hi', name: `Componente: ${M.COMP[k]}` }); m.userData.home = null; return m; });
    const lk = asm('links', root, { title: "Conexiones", sub: `las ${M.LINKS} relaciones entre material, proceso e idea` });
    const pairs = [[0, 1], [1, 2], [2, 0]], weak = 2;
    const rods = pairs.map(([a, b]) => rod(lk, { r: 0.07, pal: 'red', tone: 'hi', name: `Conexión: ${M.COMP[a]} y ${M.COMP[b]}` }));
    const fb = Array.from({ length: nV }, () => arrow(fl, 'blue', { r: 0.035, head: 0.3, headR: 0.12, name: "Retroalimentación" }));
    let u = 0, e = M.evalAt(0);
    const mid = () => T3.copy(C[pairs[weak][0]]).add(C[pairs[weak][1]]).multiplyScalar(0.5);
    labels.push(live(() => V(X, 6.8, 0), () => M.evalStep(u), 'board'),
      ...M.COMP.map((c, k) => live(() => toks[k].visible ? C[k].clone().add(T1.copy(C[k]).sub(V(X, top + 2.2, 0.6)).setLength(1.0)).add(V(0, 0.2, 0)) : null, () => c, "vec red")),
      live(() => e.link > 0.6 && e.out < 0.5 ? mid().clone().add(V(0.7, 0.45, 0)) : null, () => e.rev > 0.5 ? 'strengthened' : 'weak', 'tick'));
    ups.push(s => {
      u = M.U(s, 'evaluate'); e = M.evalAt(u); const o = 1 - e.out;
      toks.forEach((m, k) => { const a = smooth(k / 3, (k + 0.8) / 3, e.id) * o; m.position.copy(C[k]); m.scale.setScalar(Math.max(a, 1e-3)); m.visible = a > 0.01; });
      rods.forEach((m, j) => {
        const [a, b] = pairs[j], g = smooth(j / 3, (j + 0.8) / 3, e.link) * o;
        T1.copy(C[a]); T2.copy(C[a]).lerp(C[b], g); setRod(m, T1, T2); if (g < 0.01) m.visible = false;
        const r = j === weak ? lerp(0.35, 1, e.rev) : 1; m.scale.x = m.scale.z = r;
      });
      // feedback: each classmate's arrow points at the weak connection
      fb.forEach((a, i) => {
        const g = smooth(i / nV * 0.6, i / nV * 0.6 + 0.4, e.fb) * (1 - e.rev); T1.copy(seats[i]).add(V(0, 1.2, 0));
        setArrow(a, T1, T2.subVectors(mid(), T1).multiplyScalar(0.8 * g), g > 0.02 ? 1 : 0);
      });
      // the revision: the ring, floating apart, comes down to rest against the upright
      ring.position.set(X + lerp(1.2, 0.5, e.rev * o), top + lerp(2.6, 1.6, e.rev * o), 0);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
