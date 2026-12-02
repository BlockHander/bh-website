// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Neurons, the brain, the spinal cord and the eye as paper solids (../body.js); the action potential on graph paper
// (the calculus kit). Colour code: red is what the page is about (the central nervous system, the part or region
// named, sodium and the membrane potential, the motor path, the sympathetic division, light); blue the second thing
// (the peripheral nerves, the signal, potassium and the threshold, receptors, the sensory path, the parasympathetic
// division). Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, rod, setRod, putAt } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, setStick, tube, fader, cut, arcPoly, ellipse, swarm, along, person, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { divisions: 0, neuron: 40, ap: 76, synapse: 112, brain: 146, reflex: 182, ans: 220, eye: 256 };

const TAU = 2 * Math.PI, RX = [0, 0, Math.PI / 2], T1 = V();
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const BEAD = new THREE.SphereGeometry(0.22, 16, 12);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: central (red) and peripheral (blue) nervous systems, signals going in and out ----------
  {
    const X = ST.divisions;
    const bd = asm('bodyN', root, { title: "El cuerpo", sub: "dibujados transparentes" });
    person(bd, { pos: [X, 0, 0], mat: fader('paper', 0.3) });
    const cns = asm('cns', root, { title: "Sistema nervioso central", sub: "el encéfalo y la médula espinal: integran y deciden" });
    ball(cns, 0.5, [X, 8.35, 0], { pal: 'red', name: "Cerebro", s: [0.95, 0.8, 1] });
    stick(cns, V(X, 7.9, -0.3), V(X, 4.4, -0.3), 0.1, { pal: 'red', name: "Médula espinal" });
    const pns = asm('pns', root, { title: "Sistema nervioso periférico", sub: "nervios craneales y raquídeos y ganglios: conectan el SNC con el cuerpo" });
    const path = (pts) => tube(pns, pts.map(p => V(X + p[0], p[1], p[2] ?? -0.1)), 0.05, { pal: 'blue', name: "Nervio", seg: 32 });
    const arm = [[0, 7.0, -0.3], [0.8, 7.0], [1.4, 6.6], [1.62, 5.4], [1.82, 3.9], [1.88, 3.5, 0.1]];
    const leg = [[0, 4.5, -0.3], [0.4, 4.0], [0.6, 2.0], [0.66, 0.4], [0.7, 0.15, 0.2]];
    path(arm); path(arm.map(([x, y, z]) => [-x, y, z])); path(leg); path(leg.map(([x, y, z]) => [-x, y, z]));
    for (let i = 0; i < 4; i++) path([[0, 6.8 - 0.55 * i, -0.3], [0.9, 6.6 - 0.55 * i, 0.2], [1.1, 6.3 - 0.55 * i, 0.5]]);
    const sg = asm('signalsN', root, { title: "Señales", sub: "aferentes (sensitivas) hacia el SNC; eferentes (motoras) desde él" });
    const inn = swarm(sg, TOKEN, 3, { pal: 'blue', tone: 'hi', name: "Señal aferente", o: [X, 5, 0], r: 6 }), out = swarm(sg, TOKEN, 3, { pal: 'red', tone: 'hi', name: "Señal eferente", o: [X, 5, 0], r: 6 });
    const A = arm.slice().reverse().map(p => V(X - p[0], p[1], p[2] ?? -0.1)), L = leg.map(p => V(X + p[0], p[1], p[2] ?? -0.1));
    labels.push(mark('brain', () => V(X - 1.4, 8.6, 0), "vec red"), mark("médula espinal", () => V(X - 1.7, 6.2, -0.3), "vec red"), mark('nerves', () => V(X + 2.5, 4.6, 0), "vec blue"),
      mark("aferente: entra", () => V(X - 2.8, 3.6, 0), 'tick'), mark("eferente: sale", () => V(X + 1.8, 0.9, 0.3), 'tick'));
    ups.push(s => { const t = M.clk(s, 'divisions'); inn.begin(); out.begin();
      for (let j = 0; j < 3; j++) { const f = frac(t / 2 + j / 3); along(A, f, T1); inn.put(T1.x, T1.y, T1.z + 0.1, 1.5 * ends(f, 0.1)); along(L, f, T1); out.put(T1.x, T1.y, T1.z + 0.1, 1.5 * ends(f, 0.1)); }
      inn.end(); out.end(); });
  }

  // ---------- the neuron's parts ----------
  {
    const X = ST.neuron, Y = 3, S = V(X - 6, Y, 0), AX0 = X - 4.6, AX1 = X + 5.2, ax = f => AX0 + (AX1 - AX0) * f;
    const by = {}; const g = k => by[k] || (by[k] = asm(k, root, { title: M.PARTS.find(p => p.key === k).name, sub: M.PARTS.find(p => p.key === k).does }));
    [[150, 2.0], [-150, 1.9], [115, 1.8], [-115, 1.7], [180, 2.1], [85, 1.4], [-88, 1.3]].forEach(([a, l]) => {
      const d = V(Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180), 0), A = S.clone().addScaledVector(d, 0.9), B = S.clone().addScaledVector(d, 0.9 + l);
      stick(g('dendrites'), A, B, 0.18, { r2: 0.07, name: "Dendrita" });
      [-30, 30].forEach(b => stick(g('dendrites'), B, B.clone().addScaledVector(d.clone().applyAxisAngle(V(0, 0, 1), b * Math.PI / 180), 0.8), 0.07, { r2: 0.03, name: "Dendrita" }));
    });
    ball(g('soma'), 1.05, S.toArray(), { name: "Cuerpo celular" }); ball(by.soma, 0.36, [S.x, S.y, 0.78], { pal: 'base', name: "Núcleo" });
    stick(g('hillock'), V(S.x + 0.8, Y, 0), V(AX0, Y, 0), 0.55, { r2: 0.18, name: "Cono axónico" });
    stick(g('axon'), V(AX0, Y, 0), V(AX1, Y, 0), 0.18, { name: "Axón" });
    const N = 6, gap = 0.34, m0 = ax(0.05), m1 = ax(0.92), segL = (m1 - m0 - (N - 1) * gap) / N;
    for (let i = 0; i < N; i++) part(g('myelin'), cyl(0.42, segL, 28), { pal: 'base', name: "Mielina (célula de Schwann)", pos: [m0 + segL / 2 + i * (segL + gap), Y, 0], rot: RX, ex: [0, 0.7 * (i % 2 ? 1 : -1), 0] });
    [[1.4, 0.3], [0.5, -0.2], [-0.5, 0.2], [-1.3, -0.2]].forEach(([dy, dz]) => { const B = V(AX1 + 1.9, Y + dy, dz); stick(g('terminals'), V(AX1, Y, 0), B, 0.1, { r2: 0.07, name: "Rama terminal" }); ball(by.terminals, 0.28, B.toArray(), { name: "Terminal del axón" }); });
    const light = lighter(M.PARTS.map(p => meshes(by[p.key])), RED);
    const sp = asm('impulse', root, { title: "Impulso nervioso", sub: "saltando de nodo en nodo: conducción saltatoria" });
    const spike = part(sp, cyl(0.48, 0.35, 24), { pal: 'blue', tone: 'hi', name: "Potencial de acción", rot: RX }); spike.userData.home = null;
    const nodes = Array.from({ length: N + 1 }, (_, i) => m0 - gap / 2 + i * (segL + gap));
    let k = 0;
    const AT = { dendrites: V(S.x - 2.6, Y + 2.6, 0), soma: V(S.x, Y - 1.6, 0.6), hillock: V(AX0 - 0.4, Y + 1.0, 0), axon: V(ax(0.5), Y - 1.0, 0.4), myelin: V(ax(0.3), Y + 1.0, 0), terminals: V(AX1 + 2.4, Y + 2.2, 0) };
    labels.push(live(() => AT[M.PARTS[k].key], () => M.PARTS[k].name.toLowerCase(), "vec red"), live(() => V(X, Y + 4.0, 0), () => M.PARTS[k].does, 'board'),
      mark("nodo de Ranvier", () => V(nodes[2], Y - 0.9, 0), 'tick'));
    ups.push(s => { k = M.cycle(s, 'neuron', M.PARTS.length).k; light(k);
      const f = frac(M.clk(s, 'neuron') / 2), i = Math.min(Math.floor(f * nodes.length), nodes.length - 1); spike.position.set(nodes[i], Y, 0); });
  }

  // ---------- the action potential: the trace, and the channels in a patch of membrane ----------
  {
    const X = ST.ap, B = graphBoard(root, { at: [X - 6, -0.5 + 90 * 0.04, 0], x: [0, M.T.span], y: [-90, 40], unit: [2, 0.04], grid: [1, 10], ticks: [1, 0], axes: false });
    const tr = asm('trace', root, { title: "Potencial de membrana", sub: "interior respecto al exterior, en un punto del axón (tiempos ilustrativos)" });
    const cv = liveCurve(B, tr, { pal: 'red', r: 0.05, name: "Potencial de membrana" });
    const hd = dot(tr, { r: 0.15, pal: 'red', name: "Ahora" }); hd.userData.home = null;
    const th = asm('threshold', root, { title: "Umbral", sub: `unos ${M.AP.thresh} mV` });
    setRod(rod(th, { pal: 'blue', r: 0.03, name: "Umbral" }), B.P(0, M.AP.thresh, 0.02), B.P(M.T.span, M.AP.thresh, 0.02));
    setRod(rod(tr, { pal: 'dark', r: 0.015, name: "Cero" }), B.P(0, 0, 0.01), B.P(M.T.span, 0, 0.01));
    setRod(rod(tr, { pal: 'dark', r: 0.015, name: "Potencial de reposo" }), B.P(0, M.AP.rest, 0.01), B.P(M.T.span, M.AP.rest, 0.01));
    // the membrane patch above the graph: outside on top
    const MY = 7.6, mb = asm('membrane', root, { title: "Un parche de membrana del axón", sub: "exterior arriba, citoplasma abajo; canales de Na⁺ (izquierda), canales de K⁺ (derecha)" });
    slab(mb, 9, 0.5, 2.4, [X, MY, 0], { pal: 'base', name: "Membrana plasmática" });
    const naC = slab(mb, 0.7, 0.62, 0.7, [X - 2, MY, 0], { name: "Canal de Na⁺ dependiente de voltaje" }), kC = slab(mb, 0.7, 0.62, 0.7, [X + 2, MY, 0], { name: "Canal de K⁺ dependiente de voltaje" });
    const io = asm('ionsAP', root, { title: "Iones", sub: "sodio (rojo) entra; potasio (azul) sale" });
    const na = swarm(io, TOKEN, 5, { pal: 'red', tone: 'hi', name: "Na⁺", o: [X, MY, 0], r: 6 }), kk = swarm(io, TOKEN, 5, { pal: 'blue', tone: 'hi', name: "K⁺", o: [X, MY, 0], r: 6 });
    let t = 0;
    labels.push(...[0, 1, 2, 3, 4, 5, 6].map(x => mark(`${x}`, () => B.P(x, -90).add(V(0, -0.3, 0)), 'tick')), mark("tiempo (ms, ilustrativo)", () => B.P(M.T.span, -90).add(V(1.6, -0.3, 0)), 'axis'),
      mark("−70 mV", () => B.P(0, M.AP.rest).add(V(-0.9, 0, 0)), 'tick'), mark('−55', () => B.P(0, M.AP.thresh).add(V(-0.6, 0.05, 0)), "vec blue"), mark('+30', () => B.P(0, M.AP.peak).add(V(-0.6, 0, 0)), 'tick'), mark('0', () => B.P(0, 0).add(V(-0.45, 0, 0)), 'tick'),
      mark('outside', () => V(X - 5.6, MY + 0.9, 0), 'tick'), mark('inside', () => V(X - 5.6, MY - 0.9, 0), 'tick'), mark('Na⁺', () => V(X - 2, MY + 1.6, 0), "vec red"), mark('K⁺', () => V(X + 2, MY + 1.6, 0), "vec blue"),
      live(() => V(X, MY + 2.6, 0), () => M.phaseAt(t), 'board'));
    ups.push(s => {
      t = M.tAt(M.U(s, 'ap')); const tc = Math.min(Math.max(t, 0), M.T.span);
      cv.visible = tc > 0.05; if (cv.visible) cv.set(M.vAt, 0, tc); putAt(B, hd, tc, M.vAt(tc), 0.08);
      const fNa = smooth(M.T.cross, M.T.peak, t) * (t < M.T.peak + 0.2 ? 1 : 0), fK = smooth(M.T.peak, M.T.low, t) * (t < M.T.rest ? 1 : 0);
      naC.scale.x = 1 + 0.5 * (t > M.T.cross && t < M.T.peak + 0.1); kC.scale.x = 1 + 0.5 * (t > M.T.peak && t < M.T.rest - 0.5);
      na.begin(); for (let j = 0; j < 5; j++) { const y = t < M.T.cross ? MY + 1.2 : lerp(MY + 1.2, MY - 1.2, smooth(j * 0.06, 0.7 + j * 0.06, fNa)); na.put(X - 2 + (j - 2) * 0.3 * (1 - smooth(0, 0.3, fNa) * 0.6), y, (j % 2) * 0.4 - 0.2, t > M.T.peak + 0.2 ? 0 : 1); } na.end();
      kk.begin(); for (let j = 0; j < 5; j++) { const y = lerp(MY - 1.2, MY + 1.2, smooth(j * 0.06, 0.7 + j * 0.06, fK)); kk.put(X + 2 + (j - 2) * 0.3, y, (j % 2) * 0.4 - 0.2, t < M.T.peak || t > M.T.rest ? 0 : 1); } kk.end();
    });
  }

  // ---------- a chemical synapse ----------
  {
    const X = ST.synapse, Y = 3;
    const pre = asm('pre', root, { title: "Botón terminal del axón (presináptico)", sub: "contiene vesículas de neurotransmisor" });
    ball(pre, 2.2, [X - 3.2, Y, 0], { name: "Terminal del axón", s: [1, 1, 0.9], mat: fader('paper', 0.55) });
    stick(pre, V(X - 9, Y, 0), V(X - 5, Y, 0), 0.6, { name: "Axón" });
    const ves = []; for (let j = 0; j < 4; j++) { const m = ball(pre, 0.42, [X - 3.6, Y - 1.2 + 0.8 * j, 0], { pal: 'base', name: "Vesícula sináptica" }); m.userData.home = null; ves.push(m); }
    const post = asm('post', root, { title: "Célula postsináptica", sub: "su membrana tiene receptores: canales iónicos activados por ligando" });
    slab(post, 1.4, 5.2, 3, [X + 1.8, Y, 0], { name: "Membrana postsináptica" });
    const rc = asm('receptors', root, { title: "Receptores", sub: "cada uno abre un canal iónico cuando se une el neurotransmisor" });
    const rec = []; for (let j = 0; j < 4; j++) rec.push(slab(rc, 0.35, 0.6, 0.6, [X + 0.95, Y - 1.5 + j, 0], { pal: 'blue', name: "Receptor" }));
    const nt = asm('nt', root, { title: "Neurotransmisor", sub: "p. ej. acetilcolina: se libera, se une, se retira" });
    const mol = swarm(nt, TOKEN, 12, { pal: 'red', tone: 'hi', name: "Neurotransmisor", o: [X, Y, 0], r: 6 });
    const cg = asm('caS', root, { title: "Iones de calcio", sub: "entran al botón terminal cuando llega el potencial de acción; desencadenan la liberación" });
    const ca = swarm(cg, TOKEN, 5, { pal: 'dark', tone: 'hi', name: "Ca²⁺", o: [X, Y, 0], r: 6 });
    const sp = part(pre, cyl(0.66, 0.4, 24), { pal: 'blue', tone: 'hi', name: "Potencial de acción", rot: RX }); sp.userData.home = null;
    let u = 0;
    labels.push(mark("hendidura sináptica", () => V(X + 0.4, Y + 3.2, 0), 'tick'), mark('vesicles', () => V(X - 4.8, Y + 2.6, 0), 'tick'), mark('receptors', () => V(X + 2.9, Y + 2.0, 0), "vec blue"),
      live(() => V(X - 1, Y + 4.4, 0), () => M.synStep(u), 'board'));
    ups.push(s => {
      u = M.U(s, 'synapse'); const p = M.synU(u);
      sp.visible = u < 0.16; sp.position.set(lerp(X - 9, X - 5, p.spike), Y, 0);
      ca.begin(); for (let j = 0; j < 5; j++) ca.put(X - 1.4 + 0.2 * j, lerp(Y + 3, Y + 1.2 - 0.5 * j, p.ca), 0.5, p.ca > 0.02 ? 1 : 0); ca.end();
      ves.forEach((m, j) => { m.position.set(lerp(X - 3.6, X - 1.3, p.fuse * (1 - p.back)), Y - 1.2 + 0.8 * j, 0); m.scale.setScalar(0.42 * (1 - 0.6 * p.fuse * (1 - p.back)) + 0.001); });
      mol.begin(); if (p.fuse > 0.5) for (let j = 0; j < 12; j++) { const y = Y - 1.5 + (j % 4); const x = lerp(X - 1.1, X + 0.75, p.cross); const back = p.back; mol.put(lerp(x, X - 1.5, back) + 0.12 * (j % 3), y + 0.1 * (j % 3), 0.3 * ((j % 3) - 1), 1 - smooth(0.6, 1, back)); } mol.end();
      rec.forEach(r => { r.scale.y = 1 + 0.4 * p.bound; });
    });
  }

  // ---------- the brain in side view: regions lit in turn ----------
  {
    const X = ST.brain, C = [0.6, 5.0], at = (a, rx = 4.2, ry = 2.9) => [C[0] + rx * Math.cos(a), C[1] + ry * Math.sin(a)];
    const sector = (a0, a1) => { const pts = [[C[0], C[1]]]; for (let i = 0; i <= 24; i++) pts.push(at(a0 + (a1 - a0) * i / 24)); return pts; };
    const deg = d => d * Math.PI / 180, by = {}, mats = {};
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.REGIONS.find(r => r.key === k).name, sub: M.REGIONS.find(r => r.key === k).does }));
    const lobe = (k, a0, a1, z = 0) => { mats[k] = fader('paper', 1); part(g(k), cut(sector(deg(a0), deg(a1)), 2.4, 0.12), { name: M.REGIONS.find(r => r.key === k).name, pos: [X, 0, z], mat: mats[k] }); };
    lobe('frontal', 120, 215); lobe('parietal', 50, 120); lobe('occipital', -20, 50); lobe('temporal', 215, 340);
    ball(g('cerebellum'), 1.0, [X + 3.6, 2.2, 0], { name: "Cerebelo", s: [1.4, 0.9, 1.3] });
    ball(g('thalamus'), 0.55, [X + 0.6, 4.7, 0], { name: "Tálamo", s: [1.3, 0.8, 1] });
    ball(g('hypothalamus'), 0.4, [X - 0.2, 3.9, 0], { name: "Hipotálamo" });
    stick(g('midbrain'), V(X + 1.0, 3.9, 0), V(X + 1.25, 3.0, 0), 0.5, { name: "Mesencéfalo" });
    ball(g('pons'), 0.62, [X + 1.35, 2.5, 0], { name: "Protuberancia (puente)", s: [1, 0.9, 1] });
    stick(g('medulla'), V(X + 1.45, 2.0, 0), V(X + 1.7, 0.6, 0), 0.42, { r2: 0.32, name: "Bulbo raquídeo" });
    const cd = asm('cordB', root, { title: "Médula espinal", sub: "continúa desde el bulbo raquídeo por el agujero magno" });
    stick(cd, V(X + 1.72, 0.6, 0), V(X + 1.9, -1.6, 0), 0.3, { name: "Médula espinal" });
    const light = lighter(M.REGIONS.map(r => meshes(by[r.key])), RED);
    const inner = new Set(['thalamus', 'hypothalamus']);
    let k = 0;
    const AT = { frontal: V(X - 2.6, 6.8, 1.4), parietal: V(X + 1.2, 8.4, 1.4), temporal: V(X - 0.4, 2.0, 1.4), occipital: V(X + 5.4, 5.6, 1.4), cerebellum: V(X + 5.4, 1.4, 1.4), thalamus: V(X + 0.6, 5.5, 1.6), hypothalamus: V(X - 1.3, 3.5, 1.6), midbrain: V(X + 2.8, 3.6, 1.2), pons: V(X + 2.9, 2.5, 1.2), medulla: V(X + 2.8, 1.0, 1.2) };
    labels.push(live(() => AT[M.REGIONS[k].key], () => M.REGIONS[k].name.toLowerCase(), "vec red"), live(() => V(X - 2.4, 9.4, 0), () => M.REGIONS[k].does, 'board'),
      mark('front', () => V(X - 4.6, 4.2, 1.4), 'tick'), mark('back', () => V(X + 5.6, 4.2, 1.4), 'tick'));
    ups.push(s => { k = M.cycle(s, 'brain', M.REGIONS.length).k; light(k); const see = inner.has(M.REGIONS[k].key) ? 0.25 : 1; for (const key in mats) mats[key].uniforms.uOpacity.value = see; });
  }

  // ---------- the reflex arc: the knee jerk ----------
  {
    const X = ST.reflex, K = V(X, 3, 0), CORD = V(X - 1, 9, 0);
    const lg = asm('legR', root, { title: "La pierna", sub: "muslo y parte inferior de la pierna, doblada en la rodilla" });
    stick(lg, V(X - 5, 3.4, 0), K, 0.7, { name: "Muslo" });
    const low = new THREE.Group(); low.position.copy(K); lg.add(low); stick(low, V(0, 0, 0), V(0.3, -4.2, 0), 0.5, { r2: 0.38, name: "Parte inferior de la pierna" }); ball(low, 0.42, [0.6, -4.4, 0], { name: "Pie", s: [1.5, 0.6, 0.8] });
    const qd = asm('quad', root, { title: "Cuádriceps", sub: "el efector: se contrae y la pierna patea" });
    const quad = ball(qd, 1, [X - 2.6, 3.9, 0], { pal: 'paper', name: "Cuádriceps femoral", s: [2.2, 0.55, 0.7] });
    const cd = asm('cordR', root, { title: "Médula espinal", sub: "el centro integrador: en el reflejo rotuliano, una sinapsis" });
    part(cd, cyl(1.1, 1.0, 32), { name: "Médula espinal, en corte transversal", pos: CORD.toArray(), rot: [Math.PI / 2, 0, 0] });
    ball(cd, 0.5, [CORD.x, CORD.y, 0.55], { pal: 'base', name: "Sustancia gris", s: [1.3, 0.8, 0.2] });
    const sn = asm('sensory', root, { title: "Neurona sensitiva (aferente)", sub: "del receptor de estiramiento del músculo a la médula" });
    const SP = [V(X - 2.4, 4.2, 0.4), V(X - 4.6, 6.0, 0.4), V(X - 3.2, 8.4, 0.4), V(CORD.x - 0.3, CORD.y + 0.2, 0.6)];
    tube(sn, SP, 0.08, { pal: 'blue', name: "Neurona sensitiva" }); ball(sn, 0.28, [X - 4.4, 7.2, 0.4], { pal: 'blue', name: "Cuerpo celular en el ganglio de la raíz dorsal" });
    const mn = asm('motor', root, { title: "Neurona motora (eferente)", sub: "de la médula de regreso al cuádriceps" });
    const MP = [V(CORD.x + 0.3, CORD.y - 0.3, 0.6), V(X + 1.2, 7.4, 0.2), V(X - 0.8, 5.0, 0.2), V(X - 2.0, 4.1, 0.2)];
    tube(mn, MP, 0.08, { pal: 'red', name: "Neurona motora" });
    const tp = asm('tap', root, { title: "Martillo de reflejos", sub: "golpea el tendón rotuliano y estira el cuádriceps" });
    const hm = new THREE.Group(); tp.add(hm); stick(hm, V(0, 0, 0), V(1.6, 1.2, 0), 0.08, { pal: 'dark', name: "Manija" }); ball(hm, 0.32, [0, 0, 0], { pal: 'dark', name: "Cabeza del martillo", s: [1.4, 0.8, 0.8] });
    const sig = ball(root, 0.24, [0, 0, 0], { pal: 'ink', tone: 'hi', name: "Señal" }); sig.userData.home = null;
    let st = 0;
    labels.push(live(() => V(X - 1, 11.4, 0), () => `${M.ARC[st]}: ${M.ARC_SAY[st]}`, 'board'), mark("neurona sensitiva", () => V(X - 5.8, 6.6, 0.4), "vec blue"), mark("neurona motora", () => V(X + 2.4, 7.0, 0.2), "vec red"),
      mark("médula espinal", () => V(CORD.x + 2.0, CORD.y + 0.6, 0), 'tick'), mark('quadriceps', () => V(X - 2.6, 4.9, 0.4), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'reflex'); st = M.arcAt(u);
      hm.position.set(X + 1.0 - 0.4 * Math.sin(Math.PI * smooth(0, 0.12, u)), 2.4, 0.4);
      const f = smooth(0.08, 0.45, u), g = smooth(0.5, 0.82, u);
      if (u < 0.47) along(SP, f, sig.position); else along(MP, g, sig.position); sig.visible = u > 0.06 && u < 0.85;
      const kick = smooth(0.8, 0.86, u) * (1 - smooth(0.9, 1, u)); low.rotation.z = 0.9 * kick; quad.scale.set(2.2 * (1 - 0.12 * kick), 0.55 * (1 + 0.25 * kick), 0.7);
    });
  }

  // ---------- the autonomic divisions: two-neuron paths to the heart ----------
  {
    const X = ST.ans;
    const cn = asm('cnsA', root, { title: "Tronco encefálico y médula espinal", sub: "donde empiezan las vías autónomas" });
    ball(cn, 0.9, [X - 4, 9.4, 0], { name: "Tallo cerebral", s: [1, 0.8, 1] }); stick(cn, V(X - 4, 8.6, 0), V(X - 4, 0.4, 0), 0.35, { name: "Médula espinal" });
    const ht = asm('heartA', root, { title: "El corazón", sub: "late más rápido o más lento según lo indiquen las divisiones" });
    const H = new THREE.Group(); H.position.set(X + 4, 5.2, 0); ht.add(H);
    ball(H, 0.75, [-0.45, 0.3, 0], { name: "Corazón" }); ball(H, 0.75, [0.45, 0.3, 0], { name: "Corazón" }); part(H, new THREE.ConeGeometry(1.06, 1.6, 32), { name: "Corazón", pos: [0, -0.6, 0], rot: [Math.PI, 0, 0] });
    const sy = asm('symp', root, { title: "Vía simpática", sub: "toracolumbar: preganglionar corta, posganglionar larga (norepinefrina)" });
    const S1 = [V(X - 3.6, 6.4, 0.3), V(X - 2.4, 6.2, 0.3)], S2 = [V(X - 2.4, 6.2, 0.3), V(X, 6.0, 0.3), V(X + 3.0, 5.4, 0.3)];
    tube(sy, S1, 0.07, { pal: 'red', name: "Fibra preganglionar" }); ball(sy, 0.32, S1[1].toArray(), { pal: 'red', name: "Ganglio de la cadena" }); tube(sy, S2, 0.07, { pal: 'red', name: "Fibra posganglionar" });
    const pa = asm('para', root, { title: "Vía parasimpática", sub: "craneosacra: preganglionar larga (el nervio vago), posganglionar corta (acetilcolina)" });
    const P1 = [V(X - 3.2, 9.4, -0.3), V(X, 8.6, -0.3), V(X + 2.8, 6.6, -0.3)], P2 = [V(X + 2.8, 6.6, -0.3), V(X + 3.4, 5.9, -0.3)];
    tube(pa, P1, 0.07, { pal: 'blue', name: "Fibra preganglionar (nervio vago)" }); ball(pa, 0.32, P1[2].toArray(), { pal: 'blue', name: "Ganglio terminal" }); tube(pa, P2, 0.07, { pal: 'blue', name: "Fibra posganglionar" });
    const ts = ball(root, 0.22, [0, 0, 0], { pal: 'red', tone: 'hi', name: "Señal simpática" }), tp = ball(root, 0.22, [0, 0, 0], { pal: 'blue', tone: 'hi', name: "Señal parasimpática" });
    ts.userData.home = tp.userData.home = null;
    const SP = [...S1, ...S2.slice(1)], PP = [...P1, ...P2.slice(1)];
    let half = 0, bpm = 0;
    labels.push(mark('sympathetic', () => V(X - 0.6, 5.2, 0.3), "vec red"), mark("parasimpático (vago)", () => V(X - 0.4, 9.6, -0.3), "vec blue"), mark('ganglion', () => V(X - 2.4, 6.9, 0.3), 'tick'), mark('ganglion', () => V(X + 2.8, 7.3, -0.3), 'tick'),
      live(() => V(X + 4, 7.6, 0), () => `${bpm} beats/min`, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'ans', 2); half = c.k; bpm = half ? 60 : 110;
      const f = frac(c.u * 3); along(SP, f, ts.position); along(PP, f, tp.position); ts.visible = half === 0; tp.visible = half === 1;
      const per = half ? 3 : 6, b = frac(c.u * per); H.scale.setScalar(1 + 0.08 * Math.exp(-((b / 0.12) ** 2)));
    });
  }

  // ---------- the eye focusing a far, then a near object ----------
  {
    const X = ST.eye, E0 = V(X + 2, 3, 0), R = 2.4;
    const eb = asm('eyeball', root, { title: "El ojo", sub: "en corte horizontal: esclerótica, córnea, cristalino, retina" });
    ball(eb, R, E0.toArray(), { name: "Esclerótica", mat: fader('paper', 0.25) });
    ball(eb, 1.2, [E0.x - 1.7, E0.y, 0], { name: "Córnea", s: [0.5, 1, 1], mat: fader('board', 0.6) });
    const rt = asm('retina', root, { title: "Retina", sub: "los bastones y los conos convierten la luz en señales nerviosas" });
    part(rt, cut(arcPoly(R - 0.18, R - 0.04, -1.1, 1.1, 32), 1.2, 0.02), { pal: 'blue', name: "Retina", pos: E0.toArray() });
    stick(rt, V(E0.x + R - 0.1, E0.y - 0.3, 0), V(E0.x + R + 2.4, E0.y - 0.6, 0), 0.3, { pal: 'dark', name: "Nervio óptico" });
    const ln = asm('lens', root, { title: "Lente", sub: "se engrosa para los objetos cercanos (acomodación) y se aplana para los lejanos" });
    const lens = ball(ln, 0.9, [E0.x - 1.0, E0.y, 0], { name: "Lente", s: [0.35, 1, 1] }); lens.userData.home = null;
    const ob = asm('objectE', root, { title: "Un objeto", sub: "su imagen se forma invertida en la retina" });
    const obj = stick(ob, V(0, 0, 0), V(0, 1.6, 0), 0.12, { pal: 'dark', name: "Object" }); obj.userData.home = null;
    const ry = asm('rays', root, { title: "Rayos de luz", sub: "desviados por la córnea y el cristalino para juntarse en la retina" });
    const rays = [0, 1, 2].map(() => [rod(ry, { pal: 'red', r: 0.03, name: "Rayo de luz" }), rod(ry, { pal: 'red', r: 0.03, name: "Rayo de luz" })]);
    let f = 0;
    const L = V(E0.x - 1.0, E0.y, 0), img = V(E0.x + R - 0.15, E0.y - 0.7, 0);
    labels.push(mark('cornea', () => V(E0.x - 2.6, E0.y + 1.7, 0), 'tick'), mark('lens', () => V(E0.x - 1.0, E0.y + 1.5, 0.6), 'tick'), mark('retina', () => V(E0.x + R + 0.6, E0.y + 1.6, 0), "vec blue"), mark("nervio óptico", () => V(E0.x + R + 2.0, E0.y - 1.4, 0), 'tick'),
      live(() => V(X, 7.4, 0), () => f > 0.5 ? "objeto cercano: el cristalino se engrosa" : "objeto lejano: el cristalino se aplana", 'board'));
    ups.push(s => {
      f = M.focusAt(M.U(s, 'eye')); const ox = lerp(X - 10, X - 4.5, f), top = V(ox, E0.y + 0.8, 0);
      obj.position.set(ox, E0.y - 0.8, 0); lens.scale.set(0.9 * lerp(0.28, 0.48, f), 0.9, 0.9);
      [-0.6, 0, 0.6].forEach((dy, i) => { const P = V(L.x, L.y + dy, 0); setRod(rays[i][0], top, P); setRod(rays[i][1], P, img); });
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
