// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// The body is a paper figure in anatomical position (../body.js); cells and organs are simple paper solids; graphs stand
// on graph paper (the calculus kit). Colour code: red is what the page is about (the level climbed to, the first term of a
// pair, the plane, a ventral cavity, the tissue named, the variable being controlled, the contraction); blue the second
// thing (the opposite term, a dorsal cavity, the set point, oxytocin).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, rod, setRod, putAt } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, fade, swarm, along, person, TOKEN } from '../body.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { levels: 0, terms: 44, planes: 76, cavities: 108, tissues: 142, negative: 184, positive: 222, systems: 260 };

const TAU = 2 * Math.PI, T1 = V();
let seed = 1543;   // Vesalius, De humani corporis fabrica
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// the heart as a paper solid: two lobes over a cone, about 2 units tall at s = 1
function heart(parent, { pos, s = 1, pal = 'paper', name = "Corazón", mat } = {}) {
  const H = new THREE.Group(); H.position.set(...pos); H.scale.setScalar(s); parent.add(H);
  const o = { pal, name, mat };
  ball(H, 0.62, [-0.38, 0.28, 0], o); ball(H, 0.62, [0.38, 0.28, 0], o);
  part(H, new THREE.ConeGeometry(0.88, 1.35, 32), { ...o, pos: [0, -0.5, 0], rot: [Math.PI, 0, 0] });
  return H;
}
// every mesh under a group, so a whole object can change material at once
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
const setMat = (list, m) => list.forEach(x => { x.material = m; });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red'), PAPER = shadeMat('paper'), BASE = shadeMat('base');

  // ---------- opener: the levels of organization, climbed with one example (the heart) ----------
  {
    const X = ST.levels, n = M.LEVELS.length, at = i => V(X - 12.5 + 5 * i, 0.6 * i, 0);
    const groups = [], mats = [];
    M.LEVELS.forEach((L, i) => {
      const g = asm(L.key, root, { title: `Nivel ${L.name}`, sub: L.ex });
      const p = at(i);
      slab(g, 4.0, 0.4, 3, [p.x, p.y - 0.2, 0], { pal: 'base', tone: 'lo', name: "Paso" });
      const obj = new THREE.Group(); obj.position.copy(p); g.add(obj);
      if (L.key === 'chem') { ball(obj, 0.7, [0, 1.6, 0], { name: "Átomo de oxígeno" }); ball(obj, 0.42, [-0.75, 1.1, 0], { name: "Átomo de hidrógeno" }); ball(obj, 0.42, [0.75, 1.1, 0], { name: "Átomo de hidrógeno" }); }
      if (L.key === 'cell') { ball(obj, 1.1, [0, 1.5, 0], { name: "Célula muscular", s: [1.4, 0.75, 0.8] }); ball(obj, 0.32, [0, 1.55, 0.55], { pal: 'base', name: "Núcleo", ex: [0, 0, 1] }); }
      if (L.key === 'tissue') for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) part(obj, box(1.1, 0.55, 0.9, 0.2), { name: "Célula del músculo cardiaco", pos: [(c - 1) * 1.15 + (r % 2) * 0.3 - 0.15, 0.6 + r * 0.6, 0] });
      if (L.key === 'organ') heart(obj, { pos: [0, 1.6, 0] });
      if (L.key === 'system') { heart(obj, { pos: [0, 1.6, 0], s: 0.6 }); tube(obj, [V(0.4, 2.1, 0), V(1.5, 3.1, 0), V(1.7, 1.2, 0), V(1.3, 0.3, 0), V(-1.3, 0.3, 0), V(-1.7, 1.2, 0), V(-1.5, 3.1, 0), V(-0.4, 2.1, 0)], 0.12, { name: "Vasos sanguíneos" }); }
      if (L.key === 'organism') { const P = person(obj, { pos: [0, 0, 0] }); P.group.scale.setScalar(0.42); }
      groups.push(meshes(obj)); mats.push(groups[i].map(m => m.material));
      if (i) stick(root, at(i - 1).add(V(2.0, 2.0, 0)), at(i).add(V(-2.0, 2.0, 0)), 0.04, { pal: 'dark', tone: 'lo', name: "Se convierte en" });
    });
    let k = 0;
    labels.push(...M.LEVELS.map((L, i) => mark(L.name, () => at(i).add(V(0, -0.9, 1.6)))),
      live(() => at(k).add(V(0, 4.6, 0)), () => M.LEVELS[k].ex, "vec red"));
    ups.push(s => {
      k = M.cycle(s, 'levels', n).k;
      groups.forEach((list, i) => list.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
    });
  }

  // ---------- directional terms, a pair at a time, on a person in anatomical position ----------
  {
    const X = ST.terms;
    const g = asm('person', root, { title: "Posición anatómica", sub: "de pie, erguido, mirando al frente, con los brazos a los lados y las palmas hacia el frente" });
    const P = person(g, { pos: [X, 0, 0] });
    const pr = asm('pair', root, { title: "Un par de términos direccionales", sub: "cada término significa lo opuesto de su pareja" });
    const a = arrow(pr, 'red', { r: 0.09, head: 0.55, headR: 0.24, name: "Primer término" }), b = arrow(pr, 'blue', { r: 0.09, head: 0.55, headR: 0.24, name: "Término opuesto" });
    // each pair: [from, vector] for the first term (red) and its opposite (blue)
    const W = [
      [[V(X + 2.9, 5.2, 0), V(0, 2.6, 0)], [V(X + 2.9, 3.6, 0), V(0, -2.6, 0)]],
      [[V(X, 6.6, 0.9), V(0, 0, 2.4)], [V(X, 6.6, -0.9), V(0, 0, -2.4)]],
      [[V(X - 0.9, 6.2, 0.9), V(0.85, 0, 0)], [V(X - 1.0, 6.2, 0.9), V(-2.6, 0, 0)]],
      [[V(X + 1.75, 4.7, 0.5), V(-0.25, 2.0, 0)], [V(X + 1.75, 4.7, 0.5), V(0.1, -1.5, 0)]],
      [[V(X - 0.5, 5.6, -0.2), V(0, 0, 2.6)], [V(X - 0.5, 5.6, 2.4), V(0, 0, -2.6)]],
    ];
    let k = 0, u = 0;
    labels.push(live(() => W[k][0][0].clone().add(W[k][0][1]).add(V(0.2, 0.45, 0)), () => M.TERMS[k].a.split(' (')[0].toLowerCase(), "vec red"),
      live(() => W[k][1][0].clone().add(W[k][1][1]).add(V(0.2, -0.45, 0)), () => M.TERMS[k].b.split(' (')[0].toLowerCase(), "vec blue"),
      live(() => V(X, 9.8, 0), () => M.TERMS[k].ex, 'board'),
      mark('right', () => V(X - 2.6, 1.2, 0), 'tick'), mark('left', () => V(X + 2.6, 1.2, 0), 'tick'));
    ups.push(s => {
      const c = M.cycle(s, 'terms', M.TERMS.length); k = c.k; u = c.u;
      const o = ends(u, 0.08), ga = smooth(0.05, 0.3, u), gb = smooth(0.3, 0.55, u);
      setArrow(a, W[k][0][0], W[k][0][1].clone().multiplyScalar(Math.max(ga, 0.02)), o * (ga > 0.02));
      setArrow(b, W[k][1][0], W[k][1][1].clone().multiplyScalar(Math.max(gb, 0.02)), o * (gb > 0.02));
    });
  }

  // ---------- planes: sagittal, frontal, transverse, each sweeping through the body ----------
  {
    const X = ST.planes;
    const g = asm('personP', root, { title: "El cuerpo", sub: "en posición anatómica" });
    person(g, { pos: [X, 0, 0] });
    const pl = asm('plane', root, { title: "Un plano de corte", sub: "una superficie plana que corta el cuerpo en partes" });
    const mk = (w, h, d) => { const m = part(pl, box(w, h, d, 0.01), { pal: 'red', tone: 'hi', name: "Plano", mat: fader('red', 0.35) }); m.userData.home = null; return m; };
    const P = [mk(0.04, 10.5, 4.2), mk(5.4, 10.5, 0.04), mk(5.4, 0.04, 4.2)];
    let k = 0;
    labels.push(live(() => V(X, 9.8, 0), () => `${M.PLANES[k].name}: ${M.PLANES[k].cuts}`, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'planes', 3); k = c.k;
      const w = Math.sin(TAU * c.u), o = 0.35 * ends(c.u, 0.1);
      P.forEach((m, i) => { m.visible = i === k; fade(m, i === k ? o : 0); });
      if (k === 0) P[0].position.set(X + 0.9 * w, 4.6, 0);
      if (k === 1) P[1].position.set(X, 4.6, 0.45 * w);
      if (k === 2) P[2].position.set(X, 5.6 + 2.2 * w, 0);
    });
  }

  // ---------- body cavities: dorsal (blue) and ventral (red), seen from the side ----------
  {
    const X = ST.cavities;
    const g = asm('shell', root, { title: "La pared del cuerpo", sub: "dibujada transparente, para mostrar las cavidades del interior" });
    const shell = fader('paper', 0.22), P = person(g, { pos: [X, 0, 0], mat: shell });
    const cav = {}, mats = {};
    const add = (key, mesh) => { cav[key] = mesh; mesh.userData.home = mesh.position.clone(); };
    const c = M.CAVITIES, A = k => c.find(x => x.key === k);
    const mk = (key, title) => asm(key, root, { title, sub: `Cavidad ${A(key).side}: ${A(key).holds}` });
    mats.cranial = fader('blue'); add('cranial', ball(mk('cranial', "Cavidad craneal"), 0.48, [X, 8.35, -0.05], { pal: 'blue', name: "Cavidad craneal", mat: mats.cranial, s: [0.85, 0.9, 0.95] }));
    mats.vertebral = fader('blue'); add('vertebral', stick(mk('vertebral', "Conducto vertebral"), V(X, 7.7, -0.42), V(X, 3.9, -0.42), 0.12, { pal: 'blue', name: "Conducto vertebral", mat: mats.vertebral }));
    mats.thoracic = fader('red'); add('thoracic', part(mk('thoracic', "Cavidad torácica"), box(1.9, 1.35, 0.75, 0.3), { pal: 'red', name: "Cavidad torácica", mat: mats.thoracic, pos: [X, 6.55, 0.08] }));
    mats.abdominal = fader('red'); add('abdominal', part(mk('abdominal', "Cavidad abdominal"), box(1.9, 1.3, 0.75, 0.3), { pal: 'red', name: "Cavidad abdominal", mat: mats.abdominal, pos: [X, 4.95, 0.08] }));
    mats.pelvic = fader('red'); add('pelvic', part(mk('pelvic', "Cavidad pélvica"), box(1.7, 0.7, 0.75, 0.3), { pal: 'red', name: "Cavidad pélvica", mat: mats.pelvic, pos: [X, 4.1, 0.08] }));
    const dg = asm('diaphragm', root, { title: "Diafragma", sub: "la cúpula de músculo entre las cavidades torácica y abdominopélvica" });
    slab(dg, 2.1, 0.08, 0.95, [X, 5.78, 0.08], { pal: 'dark', name: "Diafragma" });
    let k = 0;
    labels.push(live(() => cav[c[k].key].position.clone().add(V(0, 0, 1.2)), () => c[k].name, c[k].side === 'dorsal' ? "vec blue" : "vec red"),
      live(() => V(X, 9.8, 0), () => `${c[k].side}: ${c[k].holds}`, 'board'),
      mark('diaphragm', () => V(X + 1.5, 5.78, 0.6), 'tick'), mark('anterior', () => V(X, 2.4, 1.6), 'tick'), mark('posterior', () => V(X, 2.4, -1.6), 'tick'));
    ups.push(s => { const q = M.cycle(s, 'cavities', c.length); k = q.k; c.forEach((x, i) => { mats[x.key].uniforms.uOpacity.value = i === k ? 0.95 : 0.3; }); });
  }

  // ---------- the four tissue types ----------
  {
    const X = ST.tissues, at = i => X - 9.3 + 6.2 * i, groups = [], mats = [];
    let musc = null, axonPts = null, sig = null;
    M.TISSUES.forEach((t, i) => {
      const g = asm(t.key, root, { title: `Tejido ${t.name}`, sub: t.does });
      const x = at(i), obj = new THREE.Group(); g.add(obj);
      if (t.key === 'epi') {
        slab(g, 5.2, 0.12, 3.2, [x, 0, 0], { pal: 'dark', name: "Membrana basal" });
        for (let r = 0; r < 3; r++) for (let q = 0; q < 6; q++) part(obj, box(0.8, 1.1, 0.95, 0.12), { name: "Célula epitelial", pos: [x - 2.1 + 0.84 * q, 0.62, -1.05 + 1.0 * r] });
      }
      if (t.key === 'conn') {
        part(g, box(5, 2.2, 3, 0.3), { name: "Matriz", pos: [x, 1.1, 0], mat: fader('paper', 0.3) });
        for (let j = 0; j < 9; j++) { const A = V(x - 2.2 + 4.4 * rand(), 0.2 + 1.8 * rand(), -1.3 + 2.6 * rand()), B = A.clone().add(V(1.8 * (rand() - 0.5), 0.4 * (rand() - 0.5), 1.8 * (rand() - 0.5))); stick(obj, A, B, 0.04, { name: "Fibra de proteína" }); }
        for (let j = 0; j < 6; j++) ball(obj, 0.28, [x - 2 + 4 * rand(), 0.5 + 1.2 * rand(), -1.1 + 2.2 * rand()], { name: "Fibroblasto", s: [1.4, 0.7, 0.8] });
      }
      if (t.key === 'mus') {
        musc = new THREE.Group(); musc.position.set(x, 1.1, 0); obj.add(musc);
        for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) part(musc, cyl(0.32, 4.6, 24), { name: "Fibra muscular", pos: [0, -0.7 + 0.7 * r, -0.7 + 0.7 * q], rot: [0, 0, Math.PI / 2] });
      }
      if (t.key === 'nerv') {
        const S = V(x - 1.8, 1.4, 0); ball(obj, 0.6, S.toArray(), { name: "Cuerpo celular" });
        [[130, 1.2], [180, 1.3], [230, 1.1], [95, 1.0], [265, 0.9]].forEach(([d, l]) => { const v = V(Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180), 0); stick(obj, S.clone().addScaledVector(v, 0.5), S.clone().addScaledVector(v, 0.5 + l), 0.1, { r2: 0.04, name: "Dendrita" }); });
        axonPts = [S.clone().add(V(0.55, 0, 0)), V(x + 2.4, 1.4, 0)]; stick(obj, ...axonPts, 0.11, { name: "Axón" });
        for (let j = 0; j < 3; j++) ball(obj, 0.2, [x + 2.6, 1.4 + 0.5 * (j - 1), 0], { name: "Terminal del axón" });
        sig = part(obj, cyl(0.2, 0.5, 20), { pal: 'red', tone: 'hi', name: "Señal", rot: [0, 0, Math.PI / 2], mat: RED }); sig.userData.home = null;
      }
      groups.push(meshes(obj).filter(m => m !== sig)); mats.push(groups[i].map(m => m.material));
    });
    let k = 0;
    labels.push(...M.TISSUES.map((t, i) => mark(t.name, () => V(at(i), -0.9, 1.9))), live(() => V(at(k), 3.6, 0), () => M.TISSUES[k].ex, "vec red"));
    ups.push(s => {
      const c = M.cycle(s, 'tissues', 4); k = c.k;
      groups.forEach((list, i) => list.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
      const sq = Math.sin(Math.PI * frac(M.clk(s, 'tissues') / 2)) ** 2;   // a slow squeeze every 2 s
      musc.scale.set(1 - 0.18 * sq, 1 + 0.12 * sq, 1 + 0.12 * sq);
      along(axonPts, frac(M.clk(s, 'tissues') / 2), sig.position);
    });
  }

  // ---------- negative feedback: body temperature held at its set point ----------
  {
    const X = ST.negative, span = M.TEMP.span;
    const B = graphBoard(root, { at: [X - 8, -1 - 35.5 * 1.6, 0], x: [0, span], y: [35.5, 38.5], unit: [0.26, 1.6], grid: [10, 0.5], ticks: [10, 0.5] });
    const tr = asm('temp', root, { title: "Temperatura corporal", sub: "la variable controlada (un trazo ilustrativo)" });
    const cv = liveCurve(B, tr, { pal: 'red', r: 0.05, name: "Temperatura corporal" });
    const hd = dot(tr, { r: 0.16, pal: 'red', name: "Ahora" }); hd.userData.home = null;
    const sp = asm('setpoint', root, { title: "Punto de ajuste", sub: `unos ${M.SET} °C, mantenidos por el hipotálamo` });
    const sl = rod(sp, { pal: 'blue', r: 0.03, name: "Punto de ajuste" }); setRod(sl, B.P(0, M.SET, 0.02), B.P(span, M.SET, 0.02));
    // the loop: five boxes in a ring above the graph, a token running round it
    const lp = asm('loop', root, { title: "El circuito de retroalimentación", sub: "estímulo → receptor → centro de control → efector → respuesta" });
    const C = V(X, 8.6, 0), R = 3.2, pos = i => V(C.x + R * 1.45 * Math.cos(Math.PI / 2 - TAU * i / 5), C.y + R * 0.75 * Math.sin(Math.PI / 2 - TAU * i / 5), 0);
    const boxes = M.LOOP.map((n, i) => slab(lp, 3.4, 0.8, 0.5, pos(i).toArray(), { name: n }));
    const ring = [...M.LOOP.map((_, i) => pos(i)), pos(0)];
    tube(lp, Array.from({ length: 41 }, (_, j) => V(C.x + R * 1.45 * Math.cos(Math.PI / 2 - TAU * j / 40), C.y + R * 0.75 * Math.sin(Math.PI / 2 - TAU * j / 40), -0.3)), 0.04, { pal: 'dark', tone: 'lo', name: "Espira", closed: true });
    const tok = part(lp, new THREE.SphereGeometry(0.26, 20, 14), { pal: 'red', tone: 'hi', name: "Señal" }); tok.userData.home = null;
    let u = 0, step = 0;
    labels.push(...B.tickLabels({ xName: "tiempo (min)", yName: "temperatura (°C)" }), mark('illustrative', () => B.P(span, 38.5).add(V(-1.2, 0.35, 0))),
      mark(`punto de ajuste ${M.SET} °C`, () => B.P(span, M.SET).add(V(1.6, 0, 0)), "vec blue"),
      ...M.LOOP.map((n, i) => mark(n, () => pos(i).add(V(0, 0, 0.4)))),
      live(() => pos(step).add(V(0, -0.85, 0.4)), () => M.LOOP_SAY[step], "vec red"));
    ups.push(s => {
      u = M.U(s, 'negative'); const x = span * u;
      cv.visible = x > 0.2; if (cv.visible) cv.set(v => M.tempAt(v / span), 0, x);
      putAt(B, hd, x, M.tempAt(u), 0.1);
      const f = frac(M.clk(s, 'negative') / 5); along(ring, f, tok.position); tok.position.z = 0.4; step = Math.min(Math.floor(f * 5 + 0.15) % 5, 4);
    });
  }

  // ---------- positive feedback: contractions in labor ----------
  {
    const X = ST.positive, top = M.PEAKS[M.PEAKS.length - 1];
    const B = graphBoard(root, { at: [X - 8, -1, 0], x: [0, 1], y: [0, Math.ceil(top)], unit: [14, 1.2], grid: [0.1, 0.5], ticks: [2, 1], axes: true });
    const tr = asm('contraction', root, { title: "Fuerza de la contracción", sub: "cada contracción más fuerte que la anterior (ilustrativo)" });
    const cv = liveCurve(B, tr, { pal: 'red', r: 0.05, name: "Fuerza de la contracción" });
    const lp = asm('ploop', root, { title: "El circuito de retroalimentación positiva", sub: "la respuesta refuerza el estímulo" });
    const steps = ["la cabeza del bebé estira el cuello uterino", "los receptores de estiramiento avisan al hipotálamo", "la hipófisis posterior libera oxitocina", "el útero se contrae con más fuerza"];
    const C = V(X, 9.4, 0), pos = i => V(C.x + 4.4 * Math.cos(Math.PI / 2 - TAU * i / 4), C.y + 1.6 * Math.sin(Math.PI / 2 - TAU * i / 4), 0);
    steps.forEach((n, i) => slab(lp, 4.2, 0.8, 0.5, pos(i).toArray(), { name: n }));
    const ring = [...steps.map((_, i) => pos(i)), pos(0)];
    const ox = asm('oxytocin', root, { title: "Oxitocina", sub: "una hormona producida en el hipotálamo y liberada por la hipófisis posterior" });
    const tok = part(ox, new THREE.SphereGeometry(0.26, 20, 14), { pal: 'blue', tone: 'hi', name: "Oxitocina" }); tok.userData.home = null;
    let u = 0;
    labels.push(mark('time', () => B.P(1, 0).add(V(0.4, 0.2, 0)), 'axis'), mark('strength', () => B.P(0, Math.ceil(top)).add(V(0.3, 0.3, 0)), 'axis'), mark('illustrative', () => B.P(1, Math.ceil(top)).add(V(-1, 0.35, 0))),
      ...steps.map((n, j) => mark(n, () => pos(j).add(V(0, 0, 0.4)))),
      live(() => B.P(0.5, Math.ceil(top)).add(V(0, 0.8, 0)), () => M.laborStep(u), 'board'));
    ups.push(s => {
      u = M.U(s, 'positive');
      cv.visible = u > 0.01; if (cv.visible) cv.set(M.laborAt, 0, Math.min(u, 0.995));
      const per = 0.86 / M.LABOR.n, f = u < 0.86 ? frac(u / per) : 0; along(ring, f, tok.position); tok.position.z = 0.4; tok.visible = u < 0.86;
    });
  }

  // ---------- the eleven organ systems, one lit at a time ----------
  {
    const X = ST.systems;
    const g = asm('personS', root, { title: "El organismo", sub: "once sistemas de órganos que trabajan juntos" });
    person(g, { pos: [X, 0, 0], mat: fader('paper', 0.5) });
    const sy = asm('osys', root, { title: "Un sistema de órganos", sub: "órganos que trabajan juntos en una sola función" });
    // where each system is drawn, roughly, on the figure
    const AT = { integ: [1.25, 6.2, 0.62], skel: [0.62, 2.8, 0.3], musc: [0.6, 3.0, 0.4], nerv: [0, 8.35, 0.5], endo: [0, 7.6, 0.3], cardio: [0.2, 6.4, 0.6], lymph: [-0.5, 7.2, 0.4], resp: [-0.5, 6.6, 0.6], dig: [0, 5.1, 0.6], urin: [0.35, 4.8, -0.2], repro: [0, 4.0, 0.6] };
    const marker = ball(sy, 0.42, [X, 6, 0.6], { pal: 'red', tone: 'hi', name: "Sistema de órganos" }); marker.userData.home = null;
    const ptr = rod(sy, { pal: 'red', r: 0.03, name: "Puntero" });
    let k = 0;
    const lab = i => V(X + (i < 6 ? -5 : 5), 9.2 - 1.45 * (i % 6), 0);
    labels.push(...M.SYSTEMS.map((x, i) => live(() => lab(i), () => x.name, i === k ? "vec red" : 'tick')),
      live(() => V(X, 10.2, 0.5), () => `${M.SYSTEMS[k].organs}: ${M.SYSTEMS[k].does}`, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'systems', M.SYSTEMS.length); k = c.k;
      const a = AT[M.SYSTEMS[k].key]; marker.position.set(X + a[0], a[1], a[2]); marker.scale.setScalar(0.42 * (1 + 0.15 * Math.sin(Math.PI * c.u) ** 2));
      setRod(ptr, lab(k).add(V(k < 6 ? 1.6 : -1.6, 0, 0)), marker.position);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
