// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// People are small paper pawns, loads and categories are paper blocks, graphs are the calculus kit's graph paper.
// Colour code: red is what the page is about (the stressor and its load, resistance in the GAS curve, the strength
// being placed, a disorder's course, the neurotransmitter, the irrational belief, the treated group); blue the second
// thing (coping, the vulnerability a person brings, a positive life change, the typical range, exposure, the SSRI,
// the rational belief, the share of untreated clients the average treated one outscores).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { gas: 0, stressors: 32, coping: 64, strengths: 96, bounce: 128, shelf: 160, ds: 192, synapse: 224, mood: 256, anxiety: 288, clusters: 320, talk: 352, abc: 384, outcome: 416 };

const TAU = 2 * Math.PI, { smooth } = M;
let seed = 2024;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));

// many copies of one small solid: put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 8 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.frustumCulled = false; m.count = 0; parent.add(m);
  m.geometry.boundingSphere = new THREE.Sphere(V(), r);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// one person: a body and a head standing on y, moved with set(x, y, z, s); recolour with paint(pal)
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), HEAD = new THREE.SphereGeometry(0.13, 16, 12);
function pawn(parent, { pal = 'paper', name = "Una persona", s = 1, at } = {}) {
  const b = part(parent, BODY, { pal, tone: 'mid', name }), h = part(parent, HEAD, { pal, tone: 'mid', name });
  b.userData.home = h.userData.home = null;
  const p = {
    set(x, y, z, k = s) { b.scale.setScalar(k); h.scale.setScalar(k); b.position.set(x, y + 0.22 * k, z); h.position.set(x, y + 0.56 * k, z); },
    paint(pal) { b.material = h.material = shadeMat(pal); },
    show(v) { b.visible = h.visible = v; },
  };
  if (at) p.set(...at);
  return p;
}
const TOKEN = new THREE.SphereGeometry(0.11, 14, 10);
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block sized and placed every frame (or once): place(m, x0, x1, y0, y1, z0, z1)
function block(parent, pal, name, { tone = 'mid', fade = false } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: fade ? fader(pal) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex } = {}) => part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
const arcAt = (A, B, h, t, out) => out.set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t));
// a graph that draws itself as time t runs: a live curve and the dot at its head
function tracer(B, parent, fn, { pal = 'red', name, r = 0.04 } = {}) {
  const cv = liveCurve(B, parent, { pal, r, name }), d = dot(parent, { r: 0.13, pal, name }); d.userData.home = null;
  return { cv, d, set(t) { const on = t > B.x0 + 0.02; cv.visible = d.visible = on; if (on) { cv.set(fn, B.x0, t); putAt(B, d, t, fn(t), 0.1); } } };
}
// a straight guide on a board, from math (x0, y0) to (x1, y1)
const guide = (B, parent, x0, y0, x1, y1, { pal = 'dark', r = 0.015, name = "Guía" } = {}) => { const m = rod(parent, { pal, r, name }); setRod(m, B.P(x0, y0, 0.02), B.P(x1, y1, 0.02)); return m; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 5.1: the general adaptation syndrome, drawn as the stressor goes on ----------
  {
    const X = ST.gas, G = M.GAS;
    const B = graphBoard(root, { at: [X - 6.5, 0.4, 0], x: [0, G.T], y: [0, 6], unit: [1.3, 0.85], grid: [1, 1], ticks: [0, 0] });
    const gc = asm('gascurve', root, { title: "Resistencia al estrés", sub: "el síndrome general de adaptación (Selye)" });
    const tr = tracer(B, gc, M.gasR, { name: "Resistencia al estrés" });
    const nm = asm('normal', root, { title: "El nivel normal", sub: "resistencia antes del estresor" });
    guide(B, nm, 0, G.normal, G.T, G.normal, { name: "Nivel normal de resistencia", r: 0.02 });
    const sg = asm('stressor', root, { title: "El estresor", sub: "empieza y no se detiene" });
    const bar = block(sg, 'blue', "El estresor");
    const ph = asm('phases', root, { title: "Tres etapas", sub: "alarma, resistencia, agotamiento" });
    M.PHASES.slice(1).forEach(p => guide(B, ph, p.from, 0, p.from, 6, { name: `Inicio de ${p.name.toLowerCase()}` }));
    let t = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: 'time', yName: 'resistance' }),
      ...M.PHASES.map(p => mark(p.name.toLowerCase(), () => B.P((p.from + p.to) / 2, 6).add(V(0, 0.45, 0)), 'board')),
      mark('normal', () => B.P(G.T, G.normal).add(V(0.7, 0, 0)), 'tick'), mark("forma ilustrativa", () => B.P(G.T, 0).add(V(-1.4, -0.45, 0))),
      live(() => t > G.on ? B.P(Math.max(t, G.on + 0.6), 0.3).add(V(0.6, 0.35, 0)) : null, () => 'stressor', "vec blue"));
    ups.push(s => {
      t = M.gasT(M.U(s, 'gas'));
      tr.set(t);
      const a = B.P(G.on, 0.12), b = B.P(Math.max(t, G.on), 0.42); place(bar, a.x, b.x, a.y, b.y, 0.02, 0.2); bar.visible = t > G.on + 0.02;
    });
  }

  // ---------- 5.1 three kinds of stressor piling up: a catastrophe, life changes, daily hassles ----------
  {
    const X = ST.stressors, CX = [X - 6, X, X + 6];
    const fl = asm('stressfloor', root, { title: "Tres tipos de estresor", sub: "catástrofes, cambios de vida importantes, molestias cotidianas" });
    slab(fl, 19, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Tipos de estresor" });
    const people = asm('stressed', root, { title: "El pueblo", sub: "cada uno con un tipo de carga" });
    CX.forEach(x => pawn(people, { s: 1.6, at: [x, 0, 2.0] }));
    const ct = asm('catastrophe', root, { title: "Una catástrofe", sub: "de gran escala, impredecible, compartida: un desastre, una guerra" });
    const big = block(ct, 'red', "Una catástrofe", { fade: true });
    const lc = asm('lifechanges', root, { title: "Cambios de vida importantes", sub: "las unidades de cambio de vida de Holmes y Rahe" });
    const lifes = M.LIFE.map(i => block(lc, M.SRRS[i].good ? 'blue' : 'red', `${M.SRRS[i].ev}: ${M.SRRS[i].lcu} unidades`, { fade: true }));
    const hs = asm('hassles', root, { title: "Molestias cotidianas", sub: "pequeñas, de todos los días y muchas" });
    const chips = M.HASSLES.map(h => block(hs, 'red', `Una molestia cotidiana: ${h}`, { fade: true }));
    const H = i => M.SRRS[M.LIFE[i]].lcu / 25;      // a life change's height, by its units
    let p = M.strU(0);
    labels.push(mark('catastrophe', () => V(CX[0], -0.7, 2.6), 'board'), mark("cambios de vida importantes", () => V(CX[1], -0.7, 2.6), 'board'), mark("molestias cotidianas", () => V(CX[2], -0.7, 2.6), 'board'),
      ...M.LIFE.map((k, i) => live(() => p.life[i] > 0.9 ? V(CX[1] + 1.9, M.LIFE.slice(0, i).reduce((a, _, j) => a + H(j), 0) + H(i) / 2, 0) : null, () => `${M.SRRS[k].lcu}`, M.SRRS[k].good ? "vec blue" : "vec red")),
      live(() => { const n = p.hass.filter(h => h > 0.5).length; return n ? V(CX[2] + 2.3, n * 0.27, 0) : null; }, () => M.HASSLES[Math.max(p.hass.filter(h => h > 0.5).length - 1, 0)], "vec red"));
    ups.push(s => {
      p = M.strU(M.U(s, 'stressors'));
      const o = 1 - p.out;
      place(big, CX[0] - 1.5, CX[0] + 1.5, lerp(9, 0, p.cat), lerp(9, 0, p.cat) + 3, -1.5, 1.5); setFade(big, p.cat > 0.01 ? o : 0);
      let y = 0;
      lifes.forEach((m, i) => { const f = p.life[i], h = H(i); place(m, CX[1] - 1.2, CX[1] + 1.2, lerp(9, y, f), lerp(9, y, f) + h - 0.04, -1.2, 1.2); setFade(m, f > 0.01 ? o : 0); y += h; });
      chips.forEach((m, i) => { const f = p.hass[i], y0 = i * 0.27, dx = ((i * 37) % 7 - 3) * 0.05; place(m, CX[2] - 0.8 + dx, CX[2] + 0.8 + dx, lerp(9, y0, f), lerp(9, y0, f) + 0.24, -0.8, 0.8); setFade(m, f > 0.01 ? o : 0); });
    });
  }

  // ---------- 5.1 coping: the same stressor, three responses; distress gauges fall ----------
  {
    const X = ST.coping, LX = [X - 7, X, X + 7];
    const st = asm('copestress', root, { title: "El estresor", sub: "el mismo en cada carril: un examen la próxima semana" });
    const gs = asm('gauge', root, { title: "Malestar", sub: "qué tan fuerte reacciona cada persona (ilustrativo)" });
    const lanes = M.COPE.map((c, i) => {
      const x = LX[i], g = asm(c.key, root, { title: c.name, sub: c.act });
      slab(g, 5.6, 0.3, 4.2, [x, -0.15, 0], { pal: 'base', tone: 'lo', name: c.name });
      const who = pawn(g, { s: 1.6, name: "La persona que afronta", at: [x - 0.9, 0, 0.6] });
      const sb = block(st, 'red', "El estresor", { fade: true });
      const gauge = block(gs, 'dark', "Malestar");
      const L = { x, g, who, sb, gauge };
      if (c.key === 'problem') L.push = arrow(g, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "Actuar sobre el problema" });
      if (c.key === 'emotion') { L.ring = part(g, new THREE.TorusGeometry(0.9, 0.06, 10, 48), { pal: 'blue', tone: 'hi', name: "Calmar la reacción", rot: [Math.PI / 2, 0, 0] }); L.ring.userData.home = null; }
      if (c.key === 'tend') L.friends = [0, 1, 2].map(k => ({ p: pawn(g, { pal: 'blue', s: 1.4, name: "Un amigo" }), a: TAU * (0.3 + 0.2 * k) }));
      return L;
    });
    let u = 0;
    labels.push(...M.COPE.map((c, i) => mark(c.name.toLowerCase(), () => V(LX[i], -0.75, 2.4), 'board')), ...M.COPE.map((c, i) => mark(c.ex, () => V(LX[i], -1.35, 2.4))),
      ...LX.map(x => mark('distress', () => V(x - 2.3, -0.4, 0.4), 'tick')));
    ups.push(s => {
      u = M.U(s, 'coping');
      const p = M.copeU(u), d = M.distress(u), o = (1 - p.out) * p.hit;
      lanes.forEach((L, i) => {
        const k = M.COPE[i].key, sz = k === 'problem' ? lerp(1.6, 0.5, p.act) : 1.6, bx = L.x + 1.3;
        place(L.sb, bx - sz / 2, bx + sz / 2, 0, sz, -0.6 - sz / 2, -0.6 + sz / 2); setFade(L.sb, o);
        place(L.gauge, L.x - 2.5, L.x - 2.1, 0, 0.02 + 3.2 * d, 0.2, 0.6); L.gauge.visible = d > 0.005;
        if (L.push) setArrow(L.push, V(L.x - 0.4, 0.9, 0.3), V(bx - sz / 2 - L.x + 0.3, 0, -0.6), smooth(0.28, 0.34, u) * (1 - smooth(0.62, 0.7, u)));
        if (L.ring) { const r = smooth(0.28, 0.5, u) * (1 - p.out); L.ring.visible = r > 0.01; L.ring.scale.setScalar(Math.max(r, 0.01)); L.ring.position.set(L.x - 0.9, 0.5, 0.6); }
        if (L.friends) L.friends.forEach((f, j) => { const w = smooth(0.28 + 0.06 * j, 0.5 + 0.06 * j, u) * (1 - p.out), R = lerp(4, 1.1, w); f.p.show(w > 0.01); f.p.set(L.x - 0.9 + R * Math.cos(f.a), 0, 0.6 + R * Math.sin(f.a) * 0.7, 1.4); });
      });
    });
  }

  // ---------- 5.2 the VIA classification: 24 strengths stacking into 6 virtues ----------
  {
    const X = ST.strengths, CX = M.VIRTUES.map((_, i) => X - 6.5 + i * 2.6), BH = 0.62;
    const vg = asm('virtues', root, { title: "Seis virtudes", sub: "la clasificación VIA de Peterson y Seligman (2004)" });
    slab(vg, 17, 0.3, 3, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Carácter" });
    const sg = asm('strength', root, { title: "Fortalezas del carácter", sub: `${M.N_STRENGTHS} de ellas, cada una bajo una virtud` });
    const blocks = M.STRENGTH_LIST.map(st => ({ ...st, m: block(sg, 'paper', `${st.s} (${M.VIRTUES[st.v].name.toLowerCase()})`) }));
    const RED = shadeMat('red'), PAPER = shadeMat('paper'), BLUE = shadeMat('blue');
    let cnt = 0;
    const cur = () => M.STRENGTH_LIST[Math.min(Math.floor(cnt), M.N_STRENGTHS - 1)];
    labels.push(...M.VIRTUES.map((v, i) => mark(v.name.toLowerCase(), () => V(CX[i], -0.6, 1.6), 'board')),
      live(() => { if (!(cnt > 0.05 && cnt < M.N_STRENGTHS)) return null; const c = cur(), f = cnt - Math.floor(cnt); return V(CX[c.v] + 1.3, lerp(8, 0.02 + c.j * BH, smooth(0, 1, f)) + BH / 2, 0.9); }, () => cur().s, "vec red"),
      live(() => cnt >= M.N_STRENGTHS - 0.01 || cnt > M.STRENGTH_LIST.findIndex(x => x.s === 'gratitude') + 1 ? V(CX[5] + 1.6, 0.31 + 1.5 * BH, 0) : null, () => 'gratitude', "vec blue"));
    ups.push(s => {
      cnt = M.strengthCount(M.U(s, 'strengths'));
      blocks.forEach((b, i) => {
        const f = Math.min(Math.max(cnt - i, 0), 1), y = 0.02 + b.j * BH, yy = lerp(8, y, smooth(0, 1, f));
        b.m.visible = f > 0.001; place(b.m, CX[b.v] - 1.0, CX[b.v] + 1.0, yy, yy + BH - 0.06, -0.8, 0.8);
        b.m.material = f < 1 ? RED : b.s === 'gratitude' ? BLUE : PAPER;
      });
    });
  }

  // ---------- 5.2 after adversity: resilience, recovery, posttraumatic growth ----------
  {
    const X = ST.bounce, BO = M.BOUNCE;
    const B = graphBoard(root, { at: [X - 6.5, 0.4, 0], x: [0, BO.T], y: [0, 6], unit: [1.3, 0.85], grid: [1, 1], ticks: [0, 0] });
    const ev = asm('adversity', root, { title: "El suceso adverso", sub: "una pérdida, una enfermedad, un trauma" });
    guide(B, ev, BO.event, 0, BO.event, 6, { pal: 'ink', r: 0.03, name: "El suceso adverso" });
    guide(B, ev, 0, BO.base, BO.T, BO.base, { name: "Funcionamiento antes del suceso" });
    const PAL = { resilience: 'red', recovery: 'ink', growth: 'blue' };
    const trs = M.TRAJ.map(tj => { const g = asm(tj.key, root, { title: tj.name, sub: tj.key === 'resilience' ? "una caída breve y luego estable" : tj.key === 'recovery' ? "una caída profunda y un regreso lento" : "una caída y luego por encima del punto de partida" }); return tracer(B, g, tj.fn, { pal: PAL[tj.key], name: tj.name }); });
    let t = 0;
    labels.push(...B.tickLabels({ xTicks: false, xName: 'time', yName: 'functioning' }), mark("suceso adverso", () => B.P(BO.event, 6).add(V(0, 0.4, 0)), 'board'),
      mark('before', () => B.P(0, BO.base).add(V(-0.75, 0, 0)), 'tick'), mark("formas ilustrativas", () => B.P(BO.T, 0).add(V(-1.4, -0.45, 0))),
      ...M.TRAJ.map((tj, i) => live(() => { const x = Math.min(t, 8.4); return t > 2 ? B.P(x, tj.fn(x)).add(V(0, [0.4, -0.4, 0.4][i], 0)) : null; }, () => tj.name.toLowerCase(), ["vec red", 'vec', "vec blue"][i])));
    ups.push(s => { t = M.bounceT(M.U(s, 'bounce')); trs.forEach(r => r.set(t)); });
  }

  // ---------- 5.3, 5.4 the DSM-5-TR as a shelf: the unit's ten chapters, each pulled out in turn ----------
  {
    const X = ST.shelf, xs = M.CATS.map((_, i) => X - 9 + 2 * i);
    const sh = asm('shelf', root, { title: M.DSM.ed, sub: `${M.DSM.by}, ${M.DSM.year}` });
    slab(sh, 21, 0.3, 3.8, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: `El ${M.DSM.ed}` });
    const vg = asm('volumes', root, { title: "Categorías de trastornos", sub: "los diez capítulos del manual que cubre esta unidad" });
    const vols = M.CATS.map(c => block(vg, 'paper', c.name));
    const RED = shadeMat('red'), PAPER = shadeMat('paper');
    let at = { k: 0, u: 0 };
    labels.push(mark(M.DSM.ed, () => V(X, 5.6, 0), 'board'),
      live(() => V(xs[at.k], 5.0, 1.2 + 2.2 * ends(at.u, 0.2)), () => M.CATS[at.k].short, "vec red"),
      live(() => V(X, -0.8, 2.6), () => `${M.CATS[at.k].name}: ${M.CATS[at.k].ex}`, 'mark'));
    ups.push(s => {
      at = M.catAt(s);
      vols.forEach((m, i) => { const out = i === at.k ? ends(at.u, 0.2) : 0, z = 2.2 * out; place(m, xs[i] - 0.75, xs[i] + 0.75, 0, 4, -1.5 + z, 1.5 + z); m.material = out > 0.5 ? RED : PAPER; });
    });
  }

  // ---------- 5.3 diathesis–stress: the same stress on four different vulnerabilities ----------
  {
    const X = ST.ds, CX = M.DIATH.map((_, i) => X - 5.4 + i * 3.6), K = 0.8;
    const fl = asm('dsfloor', root, { title: "Cuatro personas", sub: "cada una aporta una vulnerabilidad distinta" });
    slab(fl, 15, 0.3, 4.6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Cuatro personas" });
    const ppl = CX.map(x => pawn(fl, { s: 1.6, name: "Una persona", at: [x, 0, 1.6] }));
    const dg = asm('diathesis', root, { title: "Diátesis", sub: "una predisposición: genes, experiencia temprana, temperamento" });
    M.DIATH.forEach((d, i) => { const m = block(dg, 'blue', `Diátesis: ${d} (unidades hipotéticas)`); place(m, CX[i] - 0.7, CX[i] + 0.7, 0, d * K, -0.7, 0.7); });
    const sg = asm('dsstress', root, { title: "Estrés", sub: "el mismo estrés ambiental para todos" });
    const sbars = M.DIATH.map(() => block(sg, 'red', "Estrés"));
    const tg = asm('threshold', root, { title: "El umbral", sub: "donde aparece un trastorno" });
    const th = rod(tg, { pal: 'ink', r: 0.045, name: "Umbral de un trastorno" }); setRod(th, V(X - 7.2, M.THRESH * K, 0.75), V(X + 7.2, M.THRESH * K, 0.75));
    let st = 0;
    labels.push(mark('threshold', () => V(X + 8.2, M.THRESH * K, 0.75), 'tick'), mark("unidades hipotéticas", () => V(X, -1.0, 2.6)),
      ...M.DIATH.map((d, i) => mark(`diathesis ${d}`, () => V(CX[i], -0.1, 2.6), "vec blue")),
      live(() => st > 0.2 ? V(CX[0] + 1.6, (M.DIATH[0] + st / 2) * K, 0) : null, () => `stress ${st.toFixed(1)}`, "vec red"));
    ups.push(s => {
      st = M.stressAt(M.U(s, 'ds'));
      sbars.forEach((m, i) => { const d = M.DIATH[i]; place(m, CX[i] - 0.7, CX[i] + 0.7, d * K, (d + st) * K, -0.7, 0.7); m.visible = st > 0.01; });
      ppl.forEach((p, i) => p.paint(M.DIATH[i] + st >= M.THRESH ? 'red' : 'paper'));
    });
  }

  // ---------- 5.4, 5.5 a synapse: release, binding, reuptake; with look.ssri an SSRI blocks the reuptake ----------
  {
    const X = ST.synapse, S = M.SYN;
    const pre = asm('pre', root, { title: "La neurona emisora", sub: "su terminal del axón libera el neurotransmisor" });
    part(pre, box(9, 3, 3, 0.04), { name: "Terminal del axón", pos: [X, 5.5, 0], mat: shadeMat('paper', { opacity: 0.55 }) });
    part(pre, new THREE.SphereGeometry(0.7, 24, 16), { pal: 'base', name: "Vesícula", pos: [X - 1.5, 5.0, 0.9] });
    const TX = [X + 2.2, X + 3.4];
    TX.forEach(x => part(pre, cyl(0.28, 0.5, 20), { pal: 'dark', name: "Transportador de recaptación", pos: [x, 3.85, 0] }));
    const post = asm('post', root, { title: "La neurona receptora", sub: "sus receptores responden al neurotransmisor" });
    slab(post, 9, 1.6, 3, [X, 0.8, 0], { name: "Dendrita de la neurona receptora" });
    const RX = Array.from({ length: S.receptors }, (_, i) => X - 3.4 + 1.5 * i);
    RX.forEach(x => part(post, cyl(0.34, 0.4, 20, 0.22), { pal: 'paper', tone: 'mid', name: "Receptor", pos: [x, 1.8, 0] }));
    const nt = asm('nt', root, { title: "Neurotransmisor", sub: "dopamina o serotonina: moléculas que cruzan la hendidura sináptica" });
    const mols = swarm(nt, new THREE.SphereGeometry(0.17, 16, 12), S.n, { pal: 'red', tone: 'hi', name: "Molécula de neurotransmisor", o: [X, 3, 0] });
    const dr = asm('ssri', root, { title: "Un ISRS", sub: "un inhibidor selectivo de la recaptación de serotonina" });
    const caps = TX.map(() => block(dr, 'blue', "ISRS que bloquea la recaptación", { fade: true }));
    const Sp = V(X - 1.5, 4.1, 0.9);
    const Wp = Array.from({ length: S.n }, (_, i) => V(X - 3 + 0.65 * i, 2.9 + 0.35 * Math.sin(i * 2.1), 0.5 * Math.cos(i * 1.7)));
    let ss = 0;
    labels.push(mark("neurona emisora", () => V(X - 6.9, 6.4, 0), 'board'), mark("neurona receptora", () => V(X - 6.9, 0.8, 0), 'board'), mark('receptors', () => V(X - 3.4, 2.7, 1.5), 'tick'),
      mark('reuptake', () => V(X + 4.6, 3.6, 0.6), 'tick'), mark("hendidura sináptica", () => V(X + 5.8, 2.7, 0), 'tick'),
      live(() => V(X - 4.4, 3.0, 0.8), () => ss < 0.5 ? 'dopamine' : 'serotonin', "vec red"),
      live(() => ss > 0.5 ? V(X + 2.8, 4.7, 1.7) : null, () => 'SSRI', "vec blue"));
    ups.push((s, look) => {
      ss = look.ssri || 0;
      const c = M.clk(s, 'synapse');
      mols.begin();
      for (let i = 0; i < S.n; i++) {
        const p = M.synPhase(c, i), R = T2.set(RX[i % S.receptors], 2.15, 0), T = V(TX[i % 2], 3.75, 0), W = Wp[i];
        // without the drug the molecule is taken back up; with it, it stays in the gap
        const tgt = V().lerpVectors(T, W, ss);
        let q;
        if (p < 0.25) q = V().lerpVectors(Sp, R, smooth(0, 0.25, p));
        else if (p < 0.45) q = R.clone();
        else if (p < 0.7) q = V().lerpVectors(R, tgt, smooth(0.45, 0.7, p));
        else q = V().lerpVectors(tgt, V().lerpVectors(Sp, W, ss), smooth(0.7, 1, p));
        q.y += ss * (p > 0.7 ? 0.25 * Math.sin(TAU * (p - 0.7) / 0.3) : 0);
        // inside the terminal it is hidden; with the drug it fades in the gap and is released afresh
        const inside = (1 - ss) * (p > 0.72 ? 1 : 0), sc = (1 - inside) * lerp(1, smooth(0, 0.05, p) * (1 - smooth(0.93, 0.99, p)), ss);
        mols.put(q.x, q.y, q.z, sc);
      }
      mols.end();
      caps.forEach((m, i) => { place(m, TX[i] - 0.36, TX[i] + 0.36, 3.45, 3.62, -0.36, 0.36); setFade(m, ss); });
    });
  }

  // ---------- 5.4 mood over two years: major depressive disorder, and bipolar I ----------
  {
    const X = ST.mood, MO = M.MOOD, ux = 0.5, uy = 0.5;
    const mk = (y0, key, title, sub, fn) => {
      const B = graphBoard(root, { at: [X - 6, y0 + 3 * uy, 0], x: [0, MO.T], y: [-3, 3], unit: [ux, uy], grid: [3, 1], ticks: [6, 0] });
      const bg = asm(`${key}band`, root, { title: "El rango típico", sub: "altibajos normales" });
      region(B, bg, { pal: 'blue', opacity: 0.16, name: "Rango típico" }).set(() => -MO.band, () => MO.band, 0, MO.T);
      const g = asm(key, root, { title, sub });
      return { B, tr: tracer(B, g, fn, { name: title }) };
    };
    const top = mk(4.3, 'mdd', "Trastorno depresivo mayor", "episodios de depresión, de dos semanas o más", M.mdd), bot = mk(0.4, 'bip', "Trastorno bipolar I", "al menos un episodio maníaco", M.bip);
    let t = 0;
    labels.push(...top.B.tickLabels({ xTicks: false, xName: '', yName: 'mood' }), ...bot.B.tickLabels({ xName: 'months', yName: 'mood' }),
      mark("trastorno depresivo mayor", () => top.B.P(12, 3).add(V(0, 0.4, 0)), 'board'), mark("trastorno bipolar I", () => bot.B.P(12, 3).add(V(0, 0.4, 0)), 'board'),
      mark("episodio depresivo", () => top.B.P(6.5, -2.6).add(V(0, -0.1, 0))), mark("episodio maníaco", () => bot.B.P(5, 2.6).add(V(1.2, 0.2, 0))), mark("episodio depresivo", () => bot.B.P(14, -2.6).add(V(0, -0.1, 0))),
      mark("rango típico", () => top.B.P(MO.T, 0).add(V(1.7, 0, 0)), 'tick'), mark("cursos ilustrativos", () => bot.B.P(MO.T, -3).add(V(-1.4, -0.75, 0))));
    ups.push(s => { t = M.moodT(M.U(s, 'mood')); top.tr.set(t); bot.tr.set(t); });
  }

  // ---------- 5.4, 5.5 anxiety over an hour: escaping, and staying (exposure); look.expo shows later sessions ----------
  {
    const X = ST.anxiety, A = M.ANX;
    const B = graphBoard(root, { at: [X - 6.6, 0.4, 0], x: [0, A.T], y: [0, 100], unit: [0.22, 0.055], grid: [10, 20], ticks: [10, 20] });
    const eg = asm('escape', root, { title: 'Escape', sub: "irse da un alivio rápido, que refuerza la evitación" });
    const esc = tracer(B, eg, M.escape, { name: "Ansiedad cuando la persona escapa" });
    const xg = asm('exposure', root, { title: "Exposición", sub: "quedarse hasta que la ansiedad baje sola" });
    const exp = tracer(B, xg, t => M.expose(t, 0), { pal: 'blue', name: "Ansiedad cuando la persona se queda: sesión 1" });
    const sg = asm('sessions', root, { title: "Sesiones posteriores", sub: "cada exposición empieza más abajo" });
    const later = [1, 2].map(k => curve(B, sg, t => M.expose(t, k), 0, A.T, { pal: 'blue', r: 0.025, tone: 'mid', name: `Sesión ${k + 1}` }));
    let t = 0, ex = 0;
    labels.push(...B.tickLabels({ xName: 'minutes', yName: "ansiedad (0–100)", skipY: [100] }), mark("calificaciones hipotéticas", () => B.P(A.T, 0).add(V(-1.6, -0.75, 0))),
      live(() => t > A.escAt + 3 ? B.P(A.escAt + 4, M.escape(A.escAt + 4)).add(V(0.6, 0.4, 0)) : null, () => "escapar: alivio", "vec red"),
      live(() => t > 4 ? B.P(Math.min(t, 22), M.expose(Math.min(t, 22), 0)).add(V(0.4, 0.4, 0)) : null, () => "se queda: sesión 1", "vec blue"),
      live(() => ex > 0.5 ? B.P(38, M.expose(38, 1)).add(V(0, 0.35, 0)) : null, () => "sesión 2", 'tick'), live(() => ex > 0.5 ? B.P(30, M.expose(30, 2)).add(V(0, -0.3, 0)) : null, () => "sesión 3", 'tick'));
    ups.push((s, look) => {
      t = M.anxT(M.U(s, 'anxiety')); ex = look.expo || 0;
      esc.set(t); exp.set(t);
      later.forEach(g => { g.visible = ex > 0.5; });
    });
  }

  // ---------- 5.4 personality disorders: ten, in three clusters, lit one at a time ----------
  {
    const X = ST.clusters, CX = [X - 6.8, X, X + 6.8], P = 1.4;
    const tabs = [], bases = [];
    M.CLUSTERS.forEach((c, i) => {
      const g = asm(`cluster${c.key}`, root, { title: c.name, sub: c.kind });
      const w = c.pds.length * P + 0.8;
      bases.push(part(g, box(w, 0.4, 2.4, 0.04), { pal: 'base', tone: 'lo', name: `${c.name}: ${c.kind}`, pos: [CX[i], -0.2, 0] }));
      c.pds.forEach(([name], j) => tabs.push({ m: block(g, 'paper', `Trastorno de la personalidad ${name}`), x: CX[i] - (c.pds.length - 1) * P / 2 + j * P, c: i }));
    });
    const RED = shadeMat('red'), PAPER = shadeMat('paper'), BLUE = shadeMat('blue'), BASE = shadeMat('base');
    let at = { k: 0, u: 0 };
    labels.push(...M.CLUSTERS.map((c, i) => mark(c.name, () => V(CX[i], -0.8, 1.6), 'board')), ...M.CLUSTERS.map((c, i) => mark(c.kind, () => V(CX[i], -1.4, 1.6))),
      live(() => V(tabs[at.k].x, 4.6, 0), () => M.PDS[at.k].name.toLowerCase(), "vec red"),
      live(() => V(X, 6.2, 0), () => M.PDS[at.k].text, 'board'));
    ups.push(s => {
      at = M.pdAt(s);
      tabs.forEach((tb, i) => { const up = i === at.k ? ends(at.u, 0.2) : 0; place(tb.m, tb.x - 0.5, tb.x + 0.5, 0.8 * up, 2.8 + 0.8 * up, -0.2, 0.2); tb.m.material = up > 0.5 ? RED : PAPER; });
      bases.forEach((b, i) => { b.material = M.PDS[at.k].c === i ? BLUE : BASE; });
    });
  }

  // ---------- 5.5 a person-centered session: the client speaks, the therapist reflects it back ----------
  {
    const X = ST.talk, CL = X - 2.6, TH = X + 2.6, N = M.TALK.n;
    const room = asm('room', root, { title: "La sesión", sub: "dos sillas, cara a cara" });
    slab(room, 10, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El consultorio" });
    [CL, TH].forEach((x, i) => { slab(room, 1.6, 0.9, 1.6, [x, 0.45, 0], { name: "Silla" }); slab(room, 0.3, 1.8, 1.6, [x + (i ? 0.75 : -0.75), 1.5, 0], { name: "Silla" }); });
    const cg = asm('client', root, { title: "El cliente", sub: "habla; lleva la sesión" });
    pawn(cg, { s: 2.4, name: "El cliente", at: [CL, 0.9, 0] });
    const tg = asm('therapist', root, { title: "El terapeuta", sub: "auténtico, aceptante, empático" });
    pawn(tg, { s: 2.4, name: "El terapeuta", at: [TH, 0.9, 0] });
    const wg = asm('words', root, { title: "Lo que dice el cliente", sub: "sentimientos puestos en palabras" });
    const words = swarm(wg, TOKEN, N, { pal: 'red', tone: 'hi', name: "Las palabras del cliente", o: [X, 2.5, 0], r: 5 });
    const rg = asm('reflect', root, { title: "Escucha activa", sub: "el terapeuta reformula y aclara" });
    const back = swarm(rg, TOKEN, N, { pal: 'blue', tone: 'hi', name: "Las palabras reflejadas de vuelta", o: [X, 2.5, 0], r: 5 });
    const A = V(CL + 0.3, 2.3, 0), Bp = V(TH - 0.3, 2.3, 0);
    let u = 0;
    labels.push(mark('client', () => V(CL, -0.7, 2.0), 'board'), mark('therapist', () => V(TH, -0.7, 2.0), 'board'), live(() => V(X, 4.6, 0), () => M.talkStep(u), 'board'));
    ups.push(s => {
      u = M.U(s, 'talk');
      words.begin(); back.begin();
      for (let i = 0; i < N; i++) {
        const a = smooth(0.04 + 0.05 * i, 0.2 + 0.05 * i, u), b = smooth(0.48 + 0.05 * i, 0.64 + 0.05 * i, u);
        if (a > 0.01 && a < 0.99) { arcAt(A, Bp, 0.9, a, T1); words.put(T1.x, T1.y, T1.z + 0.3, 1); }
        if (b > 0.01 && b < 0.99) { arcAt(Bp, A, 0.6, b, T1); back.put(T1.x, T1.y, T1.z - 0.3, 1); }
      }
      words.end(); back.end();
    });
  }

  // ---------- 5.5 Ellis's ABC: a belief disputed, and the consequence changes ----------
  {
    const X = ST.abc, AX = X - 7, BX = X, CX = X + 7;
    const ag = asm('abcA', root, { title: "A: el suceso activador", sub: M.ABC.A });
    slab(ag, 3.6, 1.6, 2.4, [AX, 0.8, 0], { name: "Suceso activador" });
    const bg = asm('abcB', root, { title: "B: la creencia", sub: "lo que la persona se dice a sí misma sobre A" });
    const b0 = block(bg, 'red', `Creencia irracional: ${M.ABC.B0}`, { fade: true }), b1 = block(bg, 'blue', `Creencia racional: ${M.ABC.B1}`, { fade: true });
    const cg = asm('abcC', root, { title: "C: la consecuencia", sub: "los sentimientos y acciones que se siguen de B" });
    const c0 = block(cg, 'red', `Consequence: ${M.ABC.C0}`, { fade: true }), c1 = block(cg, 'blue', `Consequence: ${M.ABC.C1}`, { fade: true });
    const lk = asm('abclinks', root, { title: "A lleva a C a través de B", sub: "los sucesos no causan los sentimientos directamente" });
    const ab = arrow(lk, 'ink', { r: 0.05, head: 0.4, headR: 0.18, name: "A, a través de B" }), bc = arrow(lk, 'ink', { r: 0.05, head: 0.4, headR: 0.18, name: "B, hacia C" });
    const dg = asm('dispute', root, { title: "D: rebatir", sub: "el terapeuta cuestiona la creencia" });
    const dis = arrow(dg, 'blue', { r: 0.08, head: 0.5, headR: 0.26, name: "Rebatir la creencia" });
    let p = M.abcU(0);
    labels.push(mark('A', () => V(AX, 2.2, 0), 'vec'), mark("suceso activador", () => V(AX, -0.6, 1.8), 'board'), mark(M.ABC.A, () => V(AX, -1.2, 1.8)),
      mark('B', () => V(BX, 3.3, 0), 'vec'), mark('belief', () => V(BX, -0.6, 1.8), 'board'),
      live(() => V(BX, -1.2, 1.8), () => p.d < 0.5 ? M.ABC.B0 : M.ABC.B1),
      mark('C', () => V(CX, 3.9, 0), 'vec'), mark('consequence', () => V(CX, -0.6, 1.8), 'board'),
      live(() => V(CX, -1.8, 1.8), () => p.e < 0.5 ? M.ABC.C0 : M.ABC.C1),
      live(() => p.d > 0.02 && p.e < 0.6 ? V(BX + 1.4, 6.0, 0) : null, () => "D: rebatir", "vec blue"));
    ups.push(s => {
      p = M.abcU(M.U(s, 'abc'));
      const o = 1 - p.out, hb = lerp(2.6, 1.8, p.d), hc = lerp(3.2, 1.2, p.e);
      place(b0, BX - 1.8, BX + 1.8, 0, hb, -1.2, 1.2); setFade(b0, p.b * (1 - p.d) * o);
      place(b1, BX - 1.8, BX + 1.8, 0, hb, -1.2, 1.2); setFade(b1, p.d * o);
      place(c0, CX - 1.8, CX + 1.8, 0, hc, -1.2, 1.2); setFade(c0, p.c * (1 - p.e) * o);
      place(c1, CX - 1.8, CX + 1.8, 0, hc, -1.2, 1.2); setFade(c1, p.e * o);
      setArrow(ab, V(AX + 1.9, 0.8, 0), V((BX - 1.9 - AX - 1.9) * p.b, 0, 0), p.b * o);
      setArrow(bc, V(BX + 1.9, 0.8, 0), V((CX - 1.9 - BX - 1.9) * p.c, 0, 0), p.c * o);
      const uu = M.U(s, 'abc');
      setArrow(dis, V(BX, 5.6, 0), V(0, -(5.6 - hb - 0.15) * smooth(0.4, 0.48, uu) - 0.01, 0), smooth(0.38, 0.42, uu) * (1 - smooth(0.66, 0.72, uu)));
    });
  }

  // ---------- 5.5 does therapy work? the treated distribution shifts by Smith and Glass's effect size ----------
  {
    const X = ST.outcome;
    const B = graphBoard(root, { at: [X - 0.9, 0.4, 0], x: [-3, 4], y: [0, 0.45], unit: [1.8, 11], grid: [1, 0.1], ticks: [1, 0] });
    const ug = asm('untreated', root, { title: "Clientes sin tratamiento", sub: "grupos de control: los resultados se dispersan alrededor de su media" });
    curve(B, ug, M.pdf, -3, 4, { pal: 'ink', r: 0.035, name: "Sin tratamiento" });
    const tg = asm('treated', root, { title: "Clientes tratados", sub: `desplazados por un tamaño del efecto de ${M.SG.d}` });
    const tc = liveCurve(B, tg, { pal: 'red', r: 0.04, name: "Tratados" });
    const mean = rod(tg, { pal: 'red', r: 0.03, name: "El cliente tratado promedio" });
    const bg = asm('beaten', root, { title: "Supera a", sub: "clientes sin tratamiento por debajo del cliente tratado promedio" });
    const reg = region(B, bg, { pal: 'blue', opacity: 0.3, name: "Clientes sin tratamiento a los que supera el cliente tratado promedio" });
    let d = 0;
    labels.push(...B.tickLabels({ xName: "resultado (DE)", yName: '', skipX: [] }).filter(l => l.html !== '<i></i>'),
      mark('untreated', () => B.P(-1.4, M.pdf(-1.4)).add(V(-1.0, 0.3, 0)), 'vec'), live(() => B.P(d + 1.4, M.pdf(1.4)).add(V(1.0, 0.3, 0)), () => 'treated', "vec red"),
      live(() => d > 0.05 ? B.P(d - 1.1, 0.12) : null, () => `${Math.round(100 * M.cdf(d))}%`, "vec blue"),
      live(() => B.P(d, 0.45).add(V(0, 0.4, 0)), () => `tamaño del efecto ${d.toFixed(2)}`, 'board'));
    ups.push(s => {
      d = M.shiftAt(M.U(s, 'outcome'));
      tc.set(x => M.pdf(x - d), -3, 4);
      setRod(mean, B.P(d, 0, 0.05), B.P(d, M.pdf(0), 0.05));
      reg.set(() => 0, M.pdf, -3, d); reg.visible = d > 0.02;
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
