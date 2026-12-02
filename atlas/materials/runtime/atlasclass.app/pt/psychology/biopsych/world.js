// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Cells, organs and brain regions are paper solids; people are small paper pawns; graphs stand on graph paper (the
// calculus kit). Colour code: red is what the page is about (the action potential, the neurotransmitter, the trait,
// the path traced, the structure named, light and the image it makes, the pain signal); blue the second thing (the
// threshold, receptors, the shared home, the calming branch, melatonin, the nerve's fast signal, touch).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, bars, region } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { neuron: 0, twins: 40, select: 74, tree: 108, heart: 144, synapse: 178, drugs: 210, hormones: 246, brain: 282, split: 318, circadian: 350, hypno: 384, thresh: 422, eye: 458, cochlea: 496, gate: 532 };

const TAU = 2 * Math.PI, { smooth, frac } = M;
let seed = 1859;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;
const UP = V(0, 1, 0);

// many copies of one small solid (pawns, molecules, tokens): put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 8, mat } = {}) {
  const m = new THREE.InstancedMesh(geo, mat || shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, sy = s, sz = s) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, sy, sz); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// people as pawns: a body and a head, standing on y
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), HEAD = new THREE.SphereGeometry(0.13, 16, 12);
function pawns(parent, n, { pal = 'paper', name = "Pessoa", o, r } = {}) {
  const b = swarm(parent, BODY, n, { pal, tone: 'lo', name, o, r }), h = swarm(parent, HEAD, n, { pal, tone: 'lo', name, o, r });
  return { begin() { b.begin(); h.begin(); }, put(x, y, z, s = 1) { b.put(x, y + 0.22 * s, z, s); h.put(x, y + 0.56 * s, z, s); }, end() { b.end(); h.end(); } };
}
const TOKEN = new THREE.SphereGeometry(0.11, 14, 10), BALL = new THREE.SphereGeometry(1, 32, 20);
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, mat } = {}) => part(parent, box(w, h, d, 0.05), { pal, tone, name, pos, ex, mat });
const ball = (parent, r, pos, { pal = 'paper', tone = 'mid', name, ex, s = [1, 1, 1] } = {}) => { const m = part(parent, BALL, { pal, tone, name, pos, ex }); m.scale.set(r * s[0], r * s[1], r * s[2]); return m; };
// a cylinder from A to B (radius r at A, r2 at B), built once
const stick = (parent, A, B, r, { r2 = r, pal = 'paper', tone = 'mid', name, ex } = {}) => {
  const d = V().subVectors(B, A), m = part(parent, cyl(r, d.length(), 16, r2), { pal, tone, name, ex, pos: A.clone().addScaledVector(d, 0.5).toArray() });
  m.quaternion.setFromUnitVectors(UP, d.normalize()); return m;
};
// a tube through points, built once
const tube = (parent, pts, r, o = {}) => part(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 14, false), o);
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
// a flat shape (a lobe, a ring of the eye) cut out of paper, given depth and centred on z
const cut = (poly, depth, bevel = 0.16) => new THREE.ExtrudeGeometry(new THREE.Shape(poly.map(p => new THREE.Vector2(p[0], p[1]))), { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 4 }).translate(0, 0, -depth / 2);
// keep the part of a polygon on the left of the line a → b
const clipL = (poly, a, b) => {
  const out = [], side = p => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length], sp = side(p), sq = side(q);
    if (sp >= 0) out.push(p);
    if ((sp >= 0) !== (sq >= 0)) { const t = sp / (sp - sq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
  });
  return out;
};
const shrink = (poly, k) => { const c = poly.reduce((a, p) => [a[0] + p[0] / poly.length, a[1] + p[1] / poly.length], [0, 0]); return poly.map(p => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]); };
const arcPoly = (r0, r1, a0, a1, n = 40) => [...Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [r1 * Math.cos(a), r1 * Math.sin(a)]; }),
  ...Array.from({ length: n + 1 }, (_, i) => { const a = a1 - (a1 - a0) * i / n; return [r0 * Math.cos(a), r0 * Math.sin(a)]; })];
// a point along a polyline, t in 0..1 by length
const along = (pts, t, out) => {
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { L.push(pts[i].distanceTo(pts[i - 1])); tot += L[i - 1]; }
  let d = Math.min(Math.max(t, 0), 1) * tot;
  for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) return out.lerpVectors(pts[i], pts[i + 1], Math.min(d / L[i], 1)); d -= L[i]; }
  return out.copy(pts[0]);
};
const arcAt = (A, B, h, t, out) => out.set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red'), PAPER = shadeMat('paper');

  // ---------- opener and 1.3: a neuron firing, and the voltage an electrode on its axon records ----------
  {
    const X = ST.neuron, Y = 4.6, AX0 = X - 5.4, AX1 = X + 5.8, ax = f => AX0 + (AX1 - AX0) * f, S = V(X - 7, Y, 0);
    const dn = asm('dendrites', root, { title: "Dendritos", sub: "ramos que recebem mensagens de outros neurônios" });
    const tips = [];
    [[150, 2.3], [-150, 2.1], [118, 2.1], [-118, 2.0], [88, 1.7], [-90, 1.6], [180, 2.4]].forEach(([a, l]) => {
      const d = V(Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180), 0), A = S.clone().addScaledVector(d, 0.9), B = S.clone().addScaledVector(d, 0.9 + l);
      stick(dn, A, B, 0.2, { r2: 0.08, name: "Dendrito" });
      [-28, 28].forEach(b => { const e = d.clone().applyAxisAngle(V(0, 0, 1), b * Math.PI / 180), C = B.clone().addScaledVector(e, 0.8 + 0.3 * rand()); stick(dn, B, C, 0.08, { r2: 0.04, name: "Dendrito" }); tips.push(C); });
    });
    const sm = asm('soma', root, { title: "Corpo celular (soma)", sub: "o centro vital da célula; soma as mensagens que chegam" });
    ball(sm, 1.1, S.toArray(), { name: "Corpo celular" });
    ball(sm, 0.38, [S.x - 0.1, S.y + 0.1, 0.8], { pal: 'base', name: "Núcleo", ex: [0, 0, 1] });
    const ax_ = asm('axon', root, { title: "Axônio", sub: "leva o potencial de ação para longe do corpo celular" });
    stick(ax_, V(X - 6.2, Y, 0), V(AX0, Y, 0), 0.6, { r2: 0.2, name: "Cone axonal" });
    stick(ax_, V(AX0, Y, 0), V(AX1, Y, 0), 0.2, { name: "Axônio" });
    const my = asm('myelin', root, { title: "Bainha de mielina", sub: "isolante gorduroso depositado pelas células da glia" });
    const N_MY = 6, gap = 0.36, m0 = ax(0.06), m1 = ax(0.9), segL = (m1 - m0 - (N_MY - 1) * gap) / N_MY;
    for (let i = 0; i < N_MY; i++) part(my, cyl(0.44, segL, 28), { pal: 'base', name: "Mielina", pos: [m0 + segL / 2 + i * (segL + gap), Y, 0], rot: [0, 0, Math.PI / 2], ex: [0, 0.7 * (i % 2 ? 1 : -1), 0] });
    const tm = asm('terminals', root, { title: "Terminais do axônio", sub: "onde a mensagem passa para a célula seguinte" });
    [[1.5, 0.3], [0.6, -0.25], [-0.5, 0.25], [-1.4, -0.2]].forEach(([dy, dz]) => {
      const B = V(AX1 + 2.1, Y + dy, dz); stick(tm, V(AX1, Y, 0), B, 0.12, { r2: 0.08, name: "Ramo terminal" });
      ball(tm, 0.3, B.toArray(), { name: "Botão terminal" });
    });
    const sp = asm('spike', root, { title: "O potencial de ação", sub: "uma breve inversão de carga correndo pelo axônio" });
    const spike = part(sp, cyl(0.52, 0.8, 28), { pal: 'red', tone: 'hi', name: "Potencial de ação", rot: [0, 0, Math.PI / 2] }); spike.userData.home = null;
    const inp = asm('inputs', root, { title: "Mensagens recebidas", sub: "sinais de outros neurônios chegando aos dendritos" });
    const toks = swarm(inp, TOKEN, tips.length, { pal: 'blue', tone: 'hi', name: "Mensagem recebida", o: S.toArray(), r: 5 });
    const el = asm('electrode', root, { title: "Eletrodo de registro", sub: "mede a voltagem através da membrana em um ponto" });
    stick(el, V(ax(M.ELECTRODE), Y + 2.6, 0.2), V(ax(M.ELECTRODE), Y + 0.55, 0.2), 0.06, { r2: 0.02, pal: 'dark', name: "Eletrodo" });

    // the trace: 0–8 ms across, −90 to +40 mV up
    const ux = 1.6, uy = 0.035, B = graphBoard(root, { at: [X - 6.4, -0.25, 0], x: [0, M.T.span], y: [-90, 40], unit: [ux, uy], grid: [1, 10], ticks: [2, 0], axes: false });
    const tr = asm('trace', root, { title: "O traçado de voltagem", sub: "potencial de membrana no eletrodo, milissegundo a milissegundo" });
    const cv = liveCurve(B, tr, { pal: 'red', r: 0.045, name: "Potencial de membrana" });
    const hd = dot(tr, { r: 0.14, pal: 'red', name: "Agora" }); hd.userData.home = null;
    const rest = rod(tr, { pal: 'dark', r: 0.014, name: "Potencial de repouso" }); setRod(rest, B.P(0, M.AP.rest, 0.01), B.P(M.T.span, M.AP.rest, 0.01));
    const th = asm('threshold', root, { title: "Limiar", sub: "o nível que dispara um potencial de ação" });
    const tl = rod(th, { pal: 'blue', r: 0.022, name: "Limiar" }); setRod(tl, B.P(0, M.AP.thresh, 0.02), B.P(M.T.span, M.AP.thresh, 0.02));
    const zero = rod(tr, { pal: 'dark', r: 0.01, name: "Zero" }); setRod(zero, B.P(0, 0, 0.01), B.P(M.T.span, 0, 0.01));
    let t = 0;
    labels.push(mark('dendrites', () => V(X - 9.6, Y + 2.6, 0)), mark("corpo celular", () => V(S.x, Y - 1.6, 0.6)), mark("bainha de mielina", () => V(ax(0.3), Y + 0.95, 0)),
      mark('node', () => V(m0 + segL + gap / 2, Y - 0.85, 0), 'tick'), mark("terminais do axônio", () => V(AX1 + 2.4, Y + 2.3, 0)), mark('electrode', () => V(ax(M.ELECTRODE), Y + 2.95, 0.2), 'tick'),
      live(() => { const f = M.spikeAt(t); return f > 0 && f < 1 ? V(ax(f), Y + 1.1, 0.4) : null; }, () => "potencial de ação", "vec red"),
      ...[0, 2, 4, 6, 8].map(x => mark(`${x}`, () => B.P(x, -90).add(V(0, -0.3, 0)), 'tick')),
      mark("tempo (ms)", () => B.P(M.T.span, -90).add(V(2.4, -0.3, 0)), 'axis'),
      mark(`${M.AP.rest} mV`.replace('-', '−'), () => B.P(0, M.AP.rest).add(V(-0.9, 0, 0)), 'tick'),
      mark(`${M.AP.thresh}`.replace('-', '−'), () => B.P(0, M.AP.thresh).add(V(-0.55, 0.05, 0)), "vec blue"),
      mark(`+${M.AP.peak}`, () => B.P(0, M.AP.peak).add(V(-0.55, 0, 0)), 'tick'), mark('0', () => B.P(0, 0).add(V(-0.45, 0, 0)), 'tick'),
      live(() => B.P(M.T.span / 2, 40).add(V(0, 0.55, 0)), () => M.phaseAt(t), 'board'));
    ups.push(s => {
      t = M.tmsAt(M.U(s, 'neuron'));
      const f = M.spikeAt(t);
      spike.visible = f > 0 && f < 1; spike.position.set(ax(Math.min(Math.max(f, 0), 1)), Y, 0);
      toks.begin();
      tips.forEach((p, i) => { const g = smooth(-0.5 + 0.1 * i, 0.4 + 0.1 * i, t); if (g > 0.01 && g < 0.99) toks.put(lerp(p.x, S.x, g), lerp(p.y, S.y, g), lerp(p.z, 0.3, g)); });
      toks.end();
      const tc = Math.min(Math.max(t, 0), M.T.span);
      cv.visible = tc > 0.05; if (cv.visible) cv.set(M.vAt, 0, tc);
      putAt(B, hd, tc, M.vAt(tc), 0.08);
    });
  }

  // ---------- 1.1 twin and adoption studies: similarity by genes and home shared ----------
  {
    const X = ST.twins, n = M.KIN.length;
    const B = graphBoard(root, { at: [X - 5, -0.4, 0], x: [0, n], y: [0, 1], unit: [2, 5], grid: [0, 0.1], ticks: [0, 0.2] });
    const bg = asm('kin', root, { title: "Quão parecidos, por parentesco", sub: "a correlação entre pares em uma característica (valores hipotéticos)" });
    const br = bars(B, bg, n, { pal: 'red', depth: 0.3, name: "Correlação" });
    const hm = asm('homes', root, { title: "O lar", sub: "um ambiente compartilhado, ou separados" });
    slab(hm, 2 * n + 0.8, 0.3, 2.4, [X, -1.05, 1.5], { pal: 'base', tone: 'lo', name: "Solo" });
    const pr = asm('pairs', root, { title: "Os pares", sub: "vermelho: gêmeos idênticos, que compartilham todos os genes" });
    const red = pawns(pr, 4, { pal: 'red', name: "Gêmeo idêntico", o: [X, -0.9, 1.5] }), plain = pawns(pr, 6, { name: "Irmão", o: [X, -0.9, 1.5] });
    red.begin(); plain.begin();
    M.KIN.forEach((k, i) => {
      const cx = B.P(i + 0.5, 0).x;
      (k.genes === 1 ? red : plain).put(cx - 0.36, -0.9, 1.5); (k.genes === 1 ? red : plain).put(cx + 0.36, -0.9, 1.5);
      if (k.home) slab(hm, 1.5, 0.08, 1.2, [cx, -0.86, 1.5], { pal: 'blue', name: "Lar compartilhado" });
      else [-0.48, 0.48].forEach(d => slab(hm, 0.62, 0.08, 1.2, [cx + d, -0.86, 1.5], { pal: 'blue', name: "Lares separados", ex: [d, 0, 0] }));
    });
    red.end(); plain.end();
    let u = 0;
    const short = ["idênticos<br>juntos", "idênticos<br>separados", "fraternos<br>juntos", "irmãos<br>juntos", "irmãos<br>adotivos"];
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "correlação <i>r</i>" }), mark('hypothetical', () => B.P(n, 1).add(V(-0.7, 0.25, 0))),
      ...M.KIN.map((k, i) => mark(short[i], () => V(B.P(i + 0.5, 0).x, -1.5, 2.8), 'tick')),
      ...M.KIN.map((k, i) => mark(`genes ${Math.round(100 * k.genes)}%`, () => V(B.P(i + 0.5, 0).x, -2.25, 2.8), 'tick')),
      ...M.KIN.map((k, i) => live(() => M.kinGrow(u, i) > 0.95 ? B.P(i + 0.5, k.r).add(V(0, 0.35, 0.3)) : null, () => k.r.toFixed(2), "vec red")));
    ups.push(s => { u = M.U(s, 'twins'); br.set(M.KIN.map((k, i) => [i + 0.2, i + 0.8, k.r * M.kinGrow(u, i)])); });
  }

  // ---------- 1.1 natural selection: a helpful trait spreads, generation by generation ----------
  {
    const X = ST.select, G = M.SEL.gens, R = M.SEL.row, rowAt = g => ({ y: 0.5 * g, z: 3 - 1.25 * g });
    const st = asm('generations', root, { title: "Gerações", sub: "cada linha são os filhos da linha anterior" });
    for (let g = 0; g < G; g++) slab(st, 13.6, 0.5 + 0.5 * g, 1.25, [X, 0.25 * g - 0.25, rowAt(g).z], { pal: 'base', tone: 'lo', name: `Geração ${g}` });
    const tr = asm('trait', root, { title: "A característica útil", sub: `portadores com o dobro de chance de deixar descendentes (hipotético)` });
    const pl = asm('others', root, { title: "Sem a característica", sub: "o resto de cada geração" });
    const reds = pawns(tr, G * R, { pal: 'red', name: "Tem a característica", o: [X, 2, 0], r: 10 }), plains = pawns(pl, G * R, { name: "Não tem a característica", o: [X, 2, 0], r: 10 });
    // which places in each row carry it: the first n of a shuffle, so the reds are scattered
    const order = Array.from({ length: G }, () => { const p = Array.from({ length: R }, (_, i) => i); for (let i = R - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } return p; });
    let shown = -1, k = 0;
    labels.push(...M.SELN.map((nn, g) => live(() => g < k ? V(X + 8.2, rowAt(g).y + 0.5, rowAt(g).z) : null, () => `ger. ${g}: ${nn} de ${R}`, g === k - 1 ? "vec red" : 'tick')),
      live(() => V(X, rowAt(G - 1).y + 2.2, rowAt(G - 1).z), () => `portadores: ${Math.round(100 * M.SELP[0])}% → ${Math.round(100 * M.SELP[Math.max(k - 1, 0)])}%`, 'board'),
      mark('hypothetical', () => V(X - 7.6, rowAt(0).y + 0.4, rowAt(0).z + 0.4)));
    ups.push(s => {
      k = M.selShown(M.U(s, 'select'));
      if (k === shown) return;
      shown = k; reds.begin(); plains.begin();
      for (let g = 0; g < k; g++) { const { y, z } = rowAt(g); for (let i = 0; i < R; i++) (order[g].indexOf(i) < M.SELN[g] ? reds : plains).put(X - 6.2 + i * 0.65, y, z); }
      reds.end(); plains.end();
    });
  }

  // ---------- 1.2 the divisions of the nervous system, one path traced at a time ----------
  {
    const X = ST.tree - 1.6, POS = { ns: [0, 8.4], cns: [-5.5, 6], pns: [5.5, 6], brain: [-8, 3.6], cord: [-3, 3.6], somatic: [2.2, 3.6], auto: [8.4, 3.6], symp: [5.6, 1.2], para: [11.2, 1.2] };
    const at = k => V(X + POS[k][0], POS[k][1], 0), mats = {}, blocks = {};
    const sub = { ns: "tudo", cns: "o cérebro e a medula espinhal", pns: "tudo que fica fora deles", brain: "parte do sistema nervoso central", cord: "parte do sistema nervoso central", somatic: "controle voluntário dos músculos esqueléticos", auto: "autorregulado: glândulas e órgãos", symp: "excita o corpo", para: "acalma o corpo" };
    for (const k of Object.keys(POS)) {
      const g = asm(k, root, { title: M.NS[k].name + (k === 'somatic' || k === 'auto' ? " sistema nervoso" : k === 'symp' || k === 'para' ? " divisão" : ''), sub: sub[k] });
      blocks[k] = slab(g, 4.4, 1.1, 0.8, at(k).toArray(), { name: M.NS[k].name });
      const up = M.NS[k].up; if (up) stick(g, at(up).add(V(0, -0.56, 0)), at(k).add(V(0, 0.56, 0)), 0.05, { pal: 'dark', tone: 'lo', name: "Galho" });
    }
    const pa = asm('path', root, { title: "O caminho de um sinal", sub: "do sistema inteiro até uma divisão" });
    const tok = part(pa, new THREE.SphereGeometry(0.26, 20, 14), { pal: 'red', tone: 'hi', name: "A trajetória" }); tok.userData.home = null;
    let leaf = M.LEAVES[0];
    labels.push(...Object.keys(POS).map(k => mark(M.NS[k].name, () => at(k).add(V(0, 0, 0.6)))),
      live(() => at(leaf).add(V(0, -1.2, 0)), () => M.NS[leaf].text, "vec red"));
    ups.push(s => {
      const c = M.cycle(s, 'tree', M.LEAVES.length); leaf = M.LEAVES[c.k];
      const pts = M.pathTo(leaf).map(k => at(k).add(V(0, 1.0, 0.2)));
      along(pts, smooth(0.05, 0.6, c.u), tok.position); tok.visible = c.u < 0.95;
      for (const k of Object.keys(POS)) blocks[k].material = k === leaf && c.u > 0.58 && c.u < 0.95 ? RED : PAPER;
    });
  }

  // ---------- 1.2 sympathetic and parasympathetic: heart rate through an alarm (hypothetical) ----------
  {
    const X = ST.heart, ux = 0.9, uy = 0.05;
    const B = graphBoard(root, { at: [X - 7.6, -0.5 - 40 * uy, 0], x: [0, M.HR.min], y: [40, 140], unit: [ux, uy], grid: [1, 10], ticks: [2, 20] });
    const hg = asm('hrtrace', root, { title: "Frequência cardíaca", sub: "batimentos por minuto, ao longo de dez minutos (hipotético)" });
    const cv = liveCurve(B, hg, { pal: 'ink', r: 0.04, name: "Frequência cardíaca" });
    const hd = dot(hg, { r: 0.15, pal: 'ink', name: "Agora" }); hd.userData.home = null;
    const sy = asm('sympH', root, { title: "Divisão simpática", sub: "excita: luta ou fuga" });
    const rS = region(B, sy, { pal: 'red', opacity: 0.16, name: "Simpático" });
    const aS = arrow(sy, 'red', { r: 0.09, head: 0.6, headR: 0.28, name: "Simpático: acelera o coração" });
    const pa = asm('paraH', root, { title: "Divisão parassimpática", sub: "acalma: repouso e digestão" });
    const rP = region(B, pa, { pal: 'blue', opacity: 0.16, name: "Parassimpático" });
    const aP = arrow(pa, 'blue', { r: 0.09, head: 0.6, headR: 0.28, name: "Parassimpático: desacelera o coração" });
    const ht = asm('heart', root, { title: "O coração", sub: "batendo na frequência do gráfico" });
    const H = new THREE.Group(); H.position.set(X + 5.2, 2.2, 0); ht.add(H);
    ball(H, 0.9, [-0.55, 0.35, 0], { name: "Coração" }); ball(H, 0.9, [0.55, 0.35, 0], { name: "Coração" });
    part(H, new THREE.ConeGeometry(1.25, 1.9, 32), { name: "Coração", pos: [0, -0.75, 0], rot: [Math.PI, 0, 0] });
    let u = 0;
    const T = x => x / M.HR.min;
    labels.push(...B.tickLabels({ xName: "tempo (min)", yName: "batimentos por minuto", skipY: [140] }), mark('hypothetical', () => B.P(M.HR.min, 140).add(V(-0.8, 0.3, 0))),
      live(() => B.P(M.HR.min * u, M.hrAt(u)).add(V(0.55, -0.4, 0)), () => `${Math.round(M.hrAt(u))}`, 'vec'),
      live(() => V(X + 5.2, 5.0, 0), () => M.hrPhase(u), 'board'),
      live(() => u > M.HRU.up0 ? B.P(M.HR.min * (M.HRU.up0 + M.HRU.down0) / 2, 147) : null, () => 'sympathetic', "vec red"),
      live(() => u > M.HRU.down0 ? B.P(M.HR.min * (M.HRU.down0 + M.HRU.down1) / 2 + 0.6, 52) : null, () => 'parasympathetic', "vec blue"));
    ups.push(s => {
      u = M.U(s, 'heart');
      const x = M.HR.min * u;
      cv.visible = x > 0.05; if (cv.visible) cv.set(v => M.hrAt(T(v)), 0, x);
      putAt(B, hd, x, M.hrAt(u), 0.1);
      rS.set(() => 40, () => 140, M.HR.min * M.HRU.up0, Math.min(x, M.HR.min * M.HRU.down0));
      rP.set(() => 40, () => 140, M.HR.min * M.HRU.down0, Math.min(x, M.HR.min * M.HRU.down1));
      const b = frac(M.beatPhase(u)), beat = 1 + 0.1 * Math.exp(-((b / 0.12) ** 2)) + 0.1 * Math.exp(-((((1 - b) / 0.06)) ** 2));
      H.scale.setScalar(beat);
      const up = u >= M.HRU.up0 && u < M.HRU.down0, dn = u >= M.HRU.down0 && u < M.HRU.down1;
      setArrow(aS, V(X + 7.6, 1.2, 0), V(0, 2.2, 0), up ? ends((u - M.HRU.up0) / (M.HRU.down0 - M.HRU.up0), 0.1) : 0);
      setArrow(aP, V(X + 7.6, 3.4, 0), V(0, -2.2, 0), dn ? ends((u - M.HRU.down0) / (M.HRU.down1 - M.HRU.down0), 0.1) : 0);
    });
  }

  // ---------- 1.3 the synapse: release, binding, reuptake ----------
  {
    const X = ST.synapse, C = V(X, 4.4, 0), REL = V(X + 0.1, 2.75, 0), PUMP = V(X + 2.25, 3.0, 0), INTO = V(X + 1.5, 3.9, 0);
    const pre = asm('pre', root, { title: "Neurônio emissor", sub: "o terminal do axônio, com vesículas de neurotransmissor" });
    stick(pre, V(X, 9.4, 0), V(X, 6.0, 0), 0.38, { name: "Axônio" });
    const bulb = part(pre, BALL, { name: "Terminal do axônio", pos: C.toArray(), mat: shadeMat('paper', { opacity: 0.35 }) }); bulb.scale.set(2.7, 1.75, 1.9);
    const VES = [[-1.1, 4.7], [1.0, 5.0], [-0.2, 5.4], [0.1, 3.8]].map(([x, y]) => ball(pre, 0.42, [X + x, y, 0], { pal: 'base', name: "Vesícula" }));
    const fuse = VES[3]; fuse.userData.home = null;
    const pump = stick(pre, V(X + 2.0, 2.75, 0), V(X + 2.5, 3.3, 0), 0.24, { pal: 'dark', name: "Transportador de recaptação" });
    const sp = asm('spikeS', root, { title: "O potencial de ação", sub: "chegando ao terminal" });
    const spike = part(sp, cyl(0.46, 0.7, 24), { pal: 'red', tone: 'hi', name: "Potencial de ação" }); spike.userData.home = null;
    const post = asm('post', root, { title: "Neurônio receptor", sub: "um dendrito da célula seguinte" });
    slab(post, 8.4, 1.6, 2.4, [X, 0.4, 0], { name: "Neurônio receptor" });
    const rc = asm('receptors', root, { title: "Sítios receptores", sub: "cada um se encaixa em um neurotransmissor, como chave e fechadura" });
    const RX = [-2.1, -0.7, 0.7, 2.1];
    RX.forEach(x => { slab(rc, 0.9, 0.2, 0.8, [X + x, 1.3, 0], { pal: 'blue', name: "Receptor" }); [-0.33, 0.33].forEach(d => slab(rc, 0.22, 0.4, 0.8, [X + x + d, 1.6, 0], { pal: 'blue', name: "Receptor" })); });
    const sig = RX.map(() => arrow(rc, 'red', { r: 0.06, head: 0.36, headR: 0.17, name: "Sinal na célula seguinte" }));
    const nt = asm('nt', root, { title: "Neurotransmissor", sub: "o mensageiro químico" });
    const N = 16, mol = swarm(nt, TOKEN, N, { pal: 'red', tone: 'hi', name: "Neurotransmissor", o: [X, 3, 0], r: 6 });
    const home = Array.from({ length: N }, () => V((rand() - 0.5) * 0.45, (rand() - 0.5) * 0.45, (rand() - 0.5) * 0.45));
    const spot = Array.from({ length: N }, (_, i) => V(X + RX[i % 4] + (rand() - 0.5) * 0.25, 1.62 + 0.1 * Math.floor(i / 4), (rand() - 0.5) * 0.5));
    const mid = Array.from({ length: N }, () => V(X + (rand() - 0.5) * 4.8, 2.1 + rand() * 0.4, (rand() - 0.5) * 1.2));
    let u = 0;
    labels.push(mark("neurônio emissor", () => V(X - 3.6, 6.2, 0)), mark("neurônio receptor", () => V(X - 3.0, -0.8, 1.3)), mark("fenda sináptica", () => V(X - 4.9, 2.1, 0), 'tick'),
      mark('receptors', () => V(X + 3.6, 1.5, 0.4), "vec blue"), mark('reuptake', () => V(X + 3.6, 3.2, 0), 'tick'), mark('vesicles', () => V(X - 2.9, 4.9, 0), 'tick'),
      live(() => V(X, 10.2, 0), () => M.synStep(u), 'board'));
    ups.push(s => {
      u = M.U(s, 'synapse');
      const p = M.synU(u);
      spike.visible = p.spike > 0.01 && p.spike < 0.99; spike.position.set(X, lerp(9.2, 6.0, p.spike), 0);
      // the docking vesicle moves to the membrane, opens, and is made again
      const fx = lerp(X + 0.1, REL.x, p.dock), fy = lerp(3.8, 3.05, p.dock);
      fuse.position.set(fx, fy, 0); fuse.scale.setScalar(0.42 * Math.max(1 - p.spread * 1.4, 0) + 0.42 * p.reform);
      mol.begin();
      home.forEach((h, i) => {
        if (p.spread < 0.01) { if (p.reform > 0.99 || p.dock < 0.99) mol.put(fx + h.x, fy + h.y, h.z, 0.9); return; }
        if (p.back < 0.01) { const g = smooth(i / N * 0.3, 0.7 + i / N * 0.3, p.spread); arcAt(T1.set(REL.x + h.x, 2.6, h.z), T2.copy(spot[i]), 0, g, P3); P3.lerp(mid[i], 0.6 * Math.sin(Math.PI * g)); mol.put(P3.x, P3.y, P3.z); return; }
        if (p.reform < 0.01) { const g = smooth(i / N * 0.3, 0.7 + i / N * 0.3, p.back); along([spot[i], PUMP, INTO], g, P3); mol.put(P3.x, P3.y, P3.z); return; }
        P3.lerpVectors(INTO, T1.set(X + 0.1 + h.x, 3.8 + h.y, h.z), p.reform); mol.put(P3.x, P3.y, P3.z, 0.9);
      });
      mol.end();
      sig.forEach((a, j) => setArrow(a, V(X + RX[j], 0.9, 1.25), V(0, -1.3, 0), p.bound));
    });
  }

  // ---------- 1.3 drugs at the receptor: agonist, antagonist, reuptake inhibitor ----------
  {
    const X = ST.drugs, PX = [-9, -3, 3, 9].map(d => X + d), CUBE = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    const parts = M.DRUG.map((d, i) => {
      const x = PX[i], g = asm('d' + d.key, root, { title: d.name, sub: d.text });
      slab(g, 4.4, 0.9, 2.2, [x, 0.35, 0], { name: "Neurônio receptor" });
      slab(g, 1.3, 0.22, 0.9, [x, 0.9, 0], { pal: 'blue', name: "Receptor" }); [-0.47, 0.47].forEach(dx => slab(g, 0.26, 0.6, 0.9, [x + dx, 1.25, 0], { pal: 'blue', name: "Receptor" }));
      const sig = arrow(g, 'red', { r: 0.08, head: 0.45, headR: 0.22, name: "O receptor dispara" });
      const ntm = part(g, new THREE.SphereGeometry(0.3, 24, 16), { pal: 'red', tone: 'hi', name: "Neurotransmissor" }); ntm.userData.home = null;
      let drug = null;
      if (d.key !== 'nt') { drug = part(g, CUBE, { pal: 'dark', tone: 'hi', name: d.name }); drug.userData.home = null; }
      if (d.key === 'rui') { slab(g, 3.2, 0.7, 2.0, [x, 5.0, 0], { name: "Neurônio emissor" }); stick(g, V(x + 1.0, 4.65, 0), V(x + 1.0, 4.1, 0), 0.26, { pal: 'dark', name: "Transportador de recaptação" }); }
      return { d, x, sig, ntm, drug };
    });
    let u = 0;
    labels.push(...M.DRUG.map((d, i) => mark(d.name, () => V(PX[i], 6.3, 0), 'board')),
      ...parts.map(p => live(() => V(p.x, -0.6, 1.4), () => { const q = M.drugU(u); return q.come < 0.98 ? '' : p.d.key === 'anta' ? "bloqueado: sem sinal" : p.d.key === 'rui' ? (q.linger > 0.5 ? "permanece: continua disparando" : '') : (q.fire > 0.5 ? 'fires' : ''); }, "vec red")));
    ups.push(s => {
      u = M.U(s, 'drugs');
      const q = M.drugU(u), dock = 1.5;
      parts.forEach(({ d, x, sig, ntm, drug }) => {
        const leaveY = lerp(dock, 4.6, q.leave), fade = 1 - smooth(0.9, 1, u);
        if (d.key === 'nt' || d.key === 'rui') {
          const stay = d.key === 'rui';
          ntm.position.set(x, q.come < 1 ? lerp(4.6, dock, q.come) : stay ? dock : leaveY, 0);
          ntm.visible = (stay ? q.linger > 0.01 || q.come < 0.99 : q.leave < 0.99) && u > 0.02;
          setArrow(sig, V(x, -0.2, 1.2), V(0, -1.4, 0), stay ? q.linger : q.fire);
        }
        if (d.key === 'ago') { drug.position.set(x, q.come < 1 ? lerp(4.6, dock, q.come) : leaveY, 0); drug.visible = q.leave < 0.99 && u > 0.02; ntm.visible = false; setArrow(sig, V(x, -0.2, 1.2), V(0, -1.4, 0), q.fire); }
        if (d.key === 'anta') {
          // the blocker sits in the receptor from the start; the messenger comes, bounces off, and leaves
          drug.position.set(x, dock, 0); drug.visible = fade > 0.5 && u > 0.02;
          const b = q.come < 1 ? lerp(4.6, 2.45, q.come) : lerp(2.45, 4.6, q.leave);
          ntm.position.set(x + 0.9 * q.come * (1 - q.leave), b, 0); ntm.visible = q.leave < 0.99 && u > 0.02;
          setArrow(sig, V(x, -0.2, 1.2), V(0, -1.4, 0), 0);
        }
        if (d.key === 'rui') { drug.position.set(x + 1.0, 3.85, 0); drug.visible = true; }
      });
    });
  }

  // ---------- 1.3 the endocrine system: hormones ride the blood slowly; a nerve is fast ----------
  {
    const X = ST.hormones, CY = 3, W = 7.2, Hh = 3.6;
    const loopPts = []; for (let i = 0; i < 64; i++) { const a = TAU * i / 64, c = Math.cos(a), s = Math.sin(a); loopPts.push(V(X + W * Math.sign(c) * Math.abs(c) ** 0.45, CY + Hh * Math.sign(s) * Math.abs(s) ** 0.45, 0)); }
    const loop = new THREE.CatmullRomCurve3(loopPts, true);
    const bl = asm('blood', root, { title: "A corrente sanguínea", sub: "os hormônios viajam nela, por toda parte, devagar" });
    part(bl, new THREE.TubeGeometry(loop, 200, 0.2, 12, true), { pal: 'base', tone: 'lo', name: "Corrente sanguínea" });
    // the glands sit on the loop, read anticlockwise from the top
    const GT = [0.3, 0.22, 0.97, 0.78, 0.6], gl = asm('glands', root, { title: "Glândulas endócrinas", sub: "liberam hormônios no sangue" });
    const gm = M.GLANDS.map((g, i) => { const p = loop.getPointAt(GT[i]); return ball(gl, 0.62, [p.x, p.y, 0.1], { name: g.name, s: [1.2, 0.85, 0.9] }); });
    const hm = asm('hormone', root, { title: "Um hormônio", sub: "um mensageiro químico transportado pelo sangue" });
    const tk = swarm(hm, TOKEN, 8, { pal: 'red', tone: 'hi', name: "Hormônio", o: [X, CY, 0], r: 9 });
    const nv = asm('nerve', root, { title: "Um nervo", sub: "as mensagens do sistema nervoso: rápidas e dirigidas" });
    slab(nv, 3.6, 0.9, 1.4, [X, CY + 1.9, 0], { name: "Cérebro" }); slab(nv, 3.6, 0.9, 1.4, [X, CY - 1.9, 0], { name: "Músculo" });
    stick(nv, V(X, CY + 1.45, 0), V(X, CY - 1.45, 0), 0.08, { pal: 'dark', name: "Nervo" });
    const nt = swarm(nv, TOKEN, 3, { pal: 'blue', tone: 'hi', name: "Sinal nervoso", o: [X, CY, 0], r: 3 });
    let at = { k: 0, u: 0 };
    labels.push(...M.GLANDS.map((g, i) => { const p = loop.getPointAt(GT[i]), out = V(p.x - X, p.y - CY, 0).normalize(); return mark(g.name, () => p.clone().add(out.clone().multiplyScalar(1.3))); }),
      mark('brain', () => V(X, CY + 1.9, 0.9), 'tick'), mark('muscle', () => V(X, CY - 1.9, 0.9), 'tick'),
      live(() => V(X, CY + Hh + 2.9, 0), () => `${M.GLANDS[at.k].name}: ${M.GLANDS[at.k].hormone}`, 'board'),
      live(() => V(X, CY + Hh + 2.2, 0), () => M.GLANDS[at.k].does, 'mark'),
      mark("nervo: milissegundos", () => V(X + 1.7, CY + 0.2, 0.3), "vec blue"), mark("sangue: segundos a minutos", () => V(X - 4.4, CY - Hh - 1.1, 0), "vec red"));
    ups.push(s => {
      at = M.cycle(s, 'hormones', M.GLANDS.length);
      gm.forEach((m, i) => { m.material = i === at.k ? RED : PAPER; });
      tk.begin();
      for (let j = 0; j < 8; j++) { const g = smooth(0.05 + 0.06 * j, 0.55 + 0.06 * j, at.u), o = ends(at.u, 0.08); if (g > 0.001 && g < 0.999) { loop.getPointAt(frac(GT[at.k] - 0.4 * g + 1), P3); tk.put(P3.x, P3.y, 0.15, o); } }
      tk.end();
      const c = M.clk(s, 'hormones');
      nt.begin(); for (let j = 0; j < 3; j++) { const t = frac(c / M.NERVE_P + j / 3); nt.put(X, CY + 1.4 - 2.8 * t, 0.2, smooth(0, 0.05, t) * (1 - smooth(0.95, 1, t))); } nt.end();
    });
  }

  // ---------- 1.4 the brain: a side view, left hemisphere, front to the left; the cortex lifts away to show inside ----------
  {
    const X = ST.brain, BY = 3, O = [X, BY];
    const outline = Array.from({ length: 120 }, (_, i) => { const t = TAU * i / 120, s = Math.sin(t); return [6 * Math.cos(t), (s > 0 ? 3.9 : 2.3) * s]; });
    const cen = [[-0.6, -0.6], [0.9, 4.2]], sh = (l, dx) => l.map(p => [p[0] + dx, p[1]]), W2 = 0.7;
    const lat = [[-5.6, -2.4], [3.2, 0.2]], po = [[3.6, -3], [4.3, 4.5]];
    const above = p => clipL(p, lat[0], lat[1]), below = p => clipL(p, lat[1], lat[0]);
    const leftOf = (p, l) => clipL(p, l[0], l[1]), rightOf = (p, l) => clipL(p, l[1], l[0]);
    const POLY = {
      frontal: above(leftOf(outline, sh(cen, -W2))),
      motor: above(rightOf(leftOf(outline, cen), sh(cen, -W2))),
      soma: above(leftOf(rightOf(outline, cen), sh(cen, W2))),
      parietal: above(leftOf(rightOf(outline, sh(cen, W2)), po)),
      temporal: below(leftOf(outline, po)),
      occipital: rightOf(outline, po),
    };
    const cx = asm('cortex', root, { title: "Córtex cerebral", sub: "a camada externa enrugada, em quatro lobos" });
    const st = asm('strips', root, { title: "Córtex motor e somatossensorial", sub: "duas faixas de cada lado do sulco central" });
    const lobes = {};
    for (const [k, poly] of Object.entries(POLY)) {
      const strip = k === 'motor' || k === 'soma', pal = k === 'parietal' || k === 'temporal' ? 'base' : 'paper';
      const m = part(strip ? st : cx, cut(shrink(poly, strip ? 0.92 : 0.95).map(p => [p[0] + O[0], p[1] + O[1]]), strip ? 2.75 : 2.4), { name: M.CORTEX.find(c => c.key === k).name, mat: fader(pal), ex: [0, 0, strip ? 1.6 : 1.1] });
      m.userData.mats = [m.material, fader('red')]; lobes[k] = m;
    }
    const lg = asm('language', root, { title: "Áreas da linguagem", sub: "na maioria das pessoas, no hemisfério esquerdo" });
    const disc = (k, x, y) => { const m = part(lg, cyl(0.55, 0.12, 32), { name: M.CORTEX.find(c => c.key === k).name, pos: [O[0] + x, O[1] + y, 1.42], rot: [Math.PI / 2, 0, 0], mat: fader('paper'), ex: [0, 0, 1] }); m.userData.mats = [m.material, fader('red')]; lobes[k] = m; };
    disc('broca', -3.3, -0.25); disc('wernicke', 2.5, -0.45);
    const bs = asm('brainstem', root, { title: "O tronco encefálico", sub: "a parte mais antiga: funções automáticas de sobrevivência" });
    const inner = {};
    inner.midbrain = stick(bs, V(X + 0.6, BY - 0.4, 0), V(X + 1.15, BY - 2.0, 0), 0.55, { r2: 0.55, name: "Mesencéfalo" });
    inner.pons = ball(bs, 0.78, [X + 1.25, BY - 2.35, 0.1], { name: "Ponte", s: [1, 0.9, 0.9] });
    inner.medulla = stick(bs, V(X + 1.3, BY - 3.0, 0), V(X + 1.75, BY - 4.7, 0), 0.52, { r2: 0.4, name: "Bulbo" });
    stick(bs, V(X + 1.75, BY - 4.7, 0), V(X + 1.9, BY - 6.0, 0), 0.4, { r2: 0.36, name: "Medula espinhal", ex: [0, -0.6, 0] });
    inner.ras = stick(bs, V(X + 0.75, BY - 0.8, 0.62), V(X + 1.55, BY - 4.0, 0.62), 0.12, { pal: 'base', name: "Sistema ativador reticular", ex: [0, 0, 0.6] });
    const cb = asm('cerebellum', root, { title: "Cerebelo", sub: "o “pequeno cérebro” na parte de trás" });
    inner.cerebellum = ball(cb, 1, [X + 3.3, BY - 2.75, -0.2], { name: "Cerebelo", s: [1.9, 1.05, 1.5], ex: [0.8, -0.4, 0] });
    const lb = asm('limbic', root, { title: "O sistema límbico e seus vizinhos", sub: "emoção, impulsos e memória, sob o córtex" });
    inner.thalamus = ball(lb, 1, [X + 0.3, BY + 0.3, 0], { name: "Tálamo", s: [0.95, 0.6, 0.7], ex: [0, 0.4, 0.8] });
    inner.hypothalamus = ball(lb, 0.38, [X - 0.75, BY - 0.45, 0], { name: "Hipotálamo", ex: [-0.3, 0, 0.8] });
    stick(lb, V(X - 0.8, BY - 0.75, 0), V(X - 0.95, BY - 1.15, 0), 0.08, { name: "Haste hipofisária" });
    inner.pituitary = ball(lb, 0.28, [X - 0.97, BY - 1.35, 0], { name: "Hipófise", ex: [-0.3, -0.4, 0.8] });
    inner.hippocampus = tube(lb, [V(X - 1.75, BY - 1.15, 0.55), V(X - 0.7, BY - 1.6, 0.6), V(X + 0.4, BY - 1.5, 0.6), V(X + 1.5, BY - 0.85, 0.5)], 0.26, { name: "Hipocampo", ex: [0, -0.3, 1.2] });
    inner.amygdala = ball(lb, 0.36, [X - 2.0, BY - 1.0, 0.55], { name: "Amígdala", ex: [-0.4, 0, 1.2] });
    inner.reward = ball(lb, 0.3, [X - 1.6, BY + 0.1, 0.2], { name: "Centro de recompensa (núcleo accumbens)", ex: [-0.4, 0.2, 0.8] });
    for (const m of Object.values(inner)) m.userData.pal = 'paper';
    inner.ras.userData.pal = 'base';
    const cc = asm('callosum', root, { title: "Corpo caloso", sub: "a faixa de axônios que une os dois hemisférios" });
    tube(cc, [V(X - 2.6, BY + 0.55, 0), V(X - 1.6, BY + 1.45, 0), V(X, BY + 1.85, 0), V(X + 1.6, BY + 1.6, 0), V(X + 2.6, BY + 0.85, 0)], 0.28, { pal: 'base', name: "Corpo caloso", ex: [0, 0.8, 0] });
    const POS = {
      medulla: [1.75, -4.1, 0.6], pons: [1.25, -2.35, 0.9], ras: [1.0, -1.4, 0.8], cerebellum: [3.4, -2.8, 1.5], thalamus: [0.3, 0.3, 0.8], hypothalamus: [-0.75, -0.45, 0.5],
      pituitary: [-0.97, -1.35, 0.4], amygdala: [-2.0, -1.0, 1.0], hippocampus: [0.2, -1.55, 1.0], reward: [-1.6, 0.1, 0.6],
      frontal: [-3.5, 1.8, 1.5], motor: [-0.2, 2.6, 1.6], soma: [0.9, 2.6, 1.6], parietal: [2.6, 2.3, 1.5], occipital: [4.9, 0.6, 1.5], temporal: [-0.3, -1.4, 1.5], broca: [-3.3, -0.25, 1.6], wernicke: [2.5, -0.45, 1.6],
    };
    const P = k => V(O[0] + POS[k][0], O[1] + POS[k][1], POS[k][2]);
    let inA = { k: 0 }, cxA = { k: 0 }, cutw = 0;
    const cur = () => cutw > 0.5 ? M.INNER[inA.k] : M.CORTEX[cxA.k];
    labels.push(live(() => P(cur().key).add(V(0, 0.5, 0.2)), () => cur().name, "vec red"),
      live(() => V(X, BY + 5.0, 0), () => cur().does, 'mark'),
      live(() => cutw < 0.5 ? V(X - 6.6, BY - 0.2, 0) : null, () => 'front', 'tick'), live(() => cutw < 0.5 ? V(X + 6.6, BY - 0.2, 0) : null, () => 'back', 'tick'),
      live(() => cutw > 0.5 ? V(X, BY + 2.4, 0.3) : null, () => "corpo caloso", 'tick'),
      live(() => cutw > 0.5 ? V(X + 2.3, BY - 6.0, 0) : null, () => "medula espinhal", 'tick'));
    ups.push((s, look) => {
      cutw = look.cut || 0;
      inA = M.cycle(s, 'brainIn', M.INNER.length); cxA = M.cycle(s, 'brainCx', M.CORTEX.length);
      const k = cur().key, litLobe = cutw < 0.5 ? (k === 'frontal' ? ['frontal', 'motor'] : [k]) : [];
      const o = lerp(1, 0.1, cutw);
      for (const [lk, m] of Object.entries(lobes)) {
        const on = litLobe.includes(lk); m.material = m.userData.mats[on ? 1 : 0];
        m.material.uniforms.uOpacity.value = o; m.material.depthWrite = o > 0.9; m.visible = o > 0.02;
      }
      for (const [ik, m] of Object.entries(inner)) m.material = cutw > 0.5 && ik === k ? RED : shadeMat(m.userData.pal || 'paper');
    });
  }

  // ---------- 1.4 the split brain: seen from above, the face toward the top ----------
  {
    const X = ST.split, Y = 1.2;
    const hs = asm('hemis', root, { title: "Os dois hemisférios", sub: "cada um vê o campo visual oposto e move a mão oposta" });
    ball(hs, 1, [X - 2.25, Y, 0], { name: "Hemisfério esquerdo (linguagem)", s: [2.0, 1.2, 3.4], ex: [-0.8, 0, 0] });
    ball(hs, 1, [X + 2.25, Y, 0], { name: "Hemisfério direito", s: [2.0, 1.2, 3.4], ex: [0.8, 0, 0] });
    const cc = asm('callosumS', root, { title: "Corpo caloso", sub: "cortado na cirurgia de cérebro dividido para impedir a propagação de convulsões graves" });
    const ccL = part(cc, box(1, 0.5, 2.6, 0.04), { pal: 'blue', name: "Corpo caloso" }), ccR = part(cc, box(1, 0.5, 2.6, 0.04), { pal: 'blue', name: "Corpo caloso" });
    ccL.userData.home = ccR.userData.home = null;
    const ey = asm('eyes', root, { title: "Os olhos", sub: "cada olho envia o campo visual esquerdo ao hemisfério direito" });
    [-1.1, 1.1].forEach(x => ball(ey, 0.45, [X + x, Y - 0.3, -5.2], { name: "Olho" }));
    const OBJ = V(X - 5.6, Y - 0.3, -9), EL = V(X - 1.1, Y - 0.3, -5.2), ER = V(X + 1.1, Y - 0.3, -5.2), CH = V(X, Y - 0.3, -3.8), VIS = V(X + 2.4, Y + 0.6, 2.6), MID = V(X, Y + 0.6, 0), LANG = V(X - 2.6, Y + 0.6, -0.8), MOUTH = V(X, Y - 0.3, -7), RMOT = V(X + 1.8, Y + 0.6, -0.6), HAND = V(X - 6, Y - 0.6, 0.8);
    const ob = asm('object', root, { title: "Um objeto no campo visual esquerdo", sub: `um(a) ${M.WORD}, exibido(a) rapidamente à esquerda de onde os olhos estão fixos` });
    const key = part(ob, box(0.9, 0.5, 0.5, 0.06), { pal: 'red', name: `O ${M.WORD}` }); key.userData.home = null;
    const hd = asm('hand', root, { title: "A mão esquerda", sub: "movida pelo hemisfério direito" });
    slab(hd, 1.6, 0.5, 1.2, HAND.toArray(), { name: "Mão esquerda" });
    [[OBJ, EL], [OBJ, ER], [EL, CH], [ER, CH], [CH, VIS]].forEach(([A, B]) => stick(ey, A, B, 0.03, { pal: 'dark', tone: 'lo', name: "Via visual" }));
    const sig = asm('info', root, { title: "A imagem", sub: "viajando dos olhos ao hemisfério direito" });
    const tok = swarm(sig, TOKEN, 3, { pal: 'red', tone: 'hi', name: "A imagem", o: [X, Y, 0], r: 10 });
    let p = M.splitU(0);
    labels.push(mark("hemisfério esquerdo", () => V(X - 2.25, Y + 1.4, 2.4)), mark("hemisfério direito", () => V(X + 2.25, Y + 1.4, 2.4)), mark("corpo caloso", () => V(X, Y + 0.9, 1.8), "vec blue"),
      mark("campo visual esquerdo", () => OBJ.clone().add(V(0, 0.7, 0)), 'tick'), mark(`“${M.WORD}”`, () => OBJ.clone().add(V(0, 0.2, -0.9)), "vec red"), mark("mão esquerda", () => HAND.clone().add(V(0, 0.6, 1.0)), 'tick'),
      mark('front', () => V(X, Y, -9.5), 'tick'),
      live(() => V(X + 3.2, Y + 1.4, -6.0), () => p.cut ? "corpo caloso cortado" : "corpo caloso intacto", 'board'),
      live(() => p.act > 0.6 ? (p.cut ? HAND.clone().add(V(0, 1.4, 0)) : MOUTH.clone().add(V(0, 0.6, 0))) : null, () => p.cut ? `diz “nada”; a mão esquerda escolhe o(a) ${M.WORD}` : `diz “${M.WORD}”`, "vec red"));
    ups.push(s => {
      p = M.splitU(M.U(s, 'split'));
      const w = p.cut ? 0.32 : 0.5;
      ccL.scale.set(w, 1, 1); ccR.scale.set(w, 1, 1); ccL.position.set(X - 0.5 + w / 2 - 0.12 * p.cut, Y + 0.3, 0); ccR.position.set(X + 0.5 - w / 2 + 0.12 * p.cut, Y + 0.3, 0);
      const o = ends(p.v, 0.04);
      key.position.copy(p.cut && p.act > 0 ? T1.lerpVectors(OBJ, HAND.clone().add(V(0, 0.5, 0)), p.act) : OBJ); key.visible = o > 0.05;
      tok.begin();
      if (p.see > 0 && p.cross <= 0) { along([OBJ, EL, CH, VIS], p.see, T1); along([OBJ, ER, CH, VIS], p.see, T2); tok.put(T1.x, T1.y + 0.2, T1.z, 1.6); tok.put(T2.x, T2.y + 0.2, T2.z, 1.6); }
      if (p.cross > 0 && p.act <= 0) { along(p.cut ? [VIS, MID.clone().add(V(0.45, 0, 0))] : [VIS, MID, LANG], p.cross, T1); tok.put(T1.x, T1.y + 0.3, T1.z, 1.6); }
      if (p.act > 0 && p.out < 1) { if (p.cut) arcAt(RMOT, HAND, -1.2, p.act, T1); else along([LANG, MOUTH], p.act, T1); tok.put(T1.x, T1.y + 0.3, T1.z, 1.6 * (1 - p.out)); }
      tok.end();
    });
  }

  // ---------- 1.5 the circadian rhythm: alertness and melatonin over a day (illustrative) ----------
  {
    const X = ST.circadian, ux = 0.5, uy = 4.2;
    const B = graphBoard(root, { at: [X - 6, 0, 0], x: [0, 24], y: [0, 1], unit: [ux, uy], grid: [2, 0.25], ticks: [6, 0] });
    const ng = asm('night', root, { title: "Noite", sub: `escuro das ${M.clockStr(M.NIGHT[0])} às ${M.clockStr(M.NIGHT[1])}` });
    region(B, ng, { pal: 'blue', opacity: 0.08, name: "Noite" }).set(() => 0, () => 1, 0, M.NIGHT[1]);
    region(B, ng, { pal: 'blue', opacity: 0.08, name: "Noite" }).set(() => 0, () => 1, M.NIGHT[0], 24);
    const al = asm('alert', root, { title: "Estado de alerta", sub: "subindo e descendo num ciclo de cerca de 24 horas (ilustrativo)" });
    curve(B, al, M.alertAt, 0, 24, { pal: 'red', r: 0.045, name: "Estado de alerta" });
    const da = dot(al, { r: 0.15, pal: 'red', name: "Alerta agora" }); da.userData.home = null;
    const ml = asm('melatonin', root, { title: "Melatonina", sub: "da glândula pineal, liberada no escuro (ilustrativo)" });
    curve(B, ml, M.melAt, 0, 24, { pal: 'blue', r: 0.04, name: "Melatonina" });
    const dm = dot(ml, { r: 0.13, pal: 'blue', name: "Melatonina agora" }); dm.userData.home = null;
    const cr = rod(al, { pal: 'dark', r: 0.015, name: "Agora" });
    let h = 0;
    labels.push(...['midnight', "6 da manhã", 'noon', "6 da tarde", 'midnight'].map((t, i) => mark(t, () => B.P(6 * i, 0).add(V(0, -0.35, 0)), 'tick')),
      mark('alertness', () => B.P(17, M.alertAt(17)).add(V(0, 0.4, 0)), "vec red"), mark('melatonin', () => B.P(3, M.melAt(3)).add(V(1.3, 0.25, 0)), "vec blue"),
      mark('illustrative', () => B.P(24, 0).add(V(-0.8, -0.8, 0))), live(() => B.P(h, 1).add(V(0, 0.4, 0)), () => M.clockStr(h), 'board'));
    ups.push(s => {
      h = M.hourAt(M.U(s, 'circadian'));
      putAt(B, da, h, M.alertAt(h), 0.1); putAt(B, dm, h, M.melAt(h), 0.1); setRod(cr, B.P(h, 0, 0.03), B.P(h, 1, 0.03));
    });
  }

  // ---------- 1.5 a night's sleep: the hypnogram, and the EEG of the stage it is in ----------
  {
    const X = ST.hypno, ux = 1.5, uy = 1;
    const B = graphBoard(root, { at: [X - 9, 0, 0], x: [0, M.HOURS], y: [0, 4], unit: [ux, uy], grid: [1, 1], ticks: [1, 0], axes: false });
    const hg = asm('hypnogram', root, { title: "Um hipnograma", sub: "estágio do sono ao longo de uma noite idealizada" });
    const cv = liveCurve(B, hg, { pal: 'ink', r: 0.04, n: 400, name: "Estágio do sono" });
    const hd = dot(hg, { r: 0.14, pal: 'ink', name: "Agora" }); hd.userData.home = null;
    const rm = asm('rem', root, { title: "Períodos de REM", sub: "mais longos a cada ciclo rumo à manhã" });
    const REMS = M.NIGHT_SEG.flatMap(([t, k], i) => k === 'REM' ? [[t, M.NIGHT_SEG[i + 1][0]]] : []);
    const rr = REMS.map(() => rod(rm, { pal: 'red', r: 0.09, name: "Sono REM" }));
    const E2 = graphBoard(root, { at: [X + 3.4, 2.2, 0], x: [0, 1], y: [-1.3, 1.3], unit: [5, 0.95], grid: [0.1, 0], ticks: [1, 0], axes: false });
    const eg = asm('eeg', root, { title: "O EEG", sub: "um segundo de ondas cerebrais no estágio atual" });
    const ew = liveCurve(E2, eg, { pal: 'red', r: 0.03, n: 300, name: "Ondas cerebrais" });
    let h = 0, k = 'W';
    labels.push(...Object.entries(M.LEVEL).map(([s, y]) => mark(s === 'W' ? 'awake' : s, () => B.P(0, y).add(V(-0.75, 0, 0)), s === 'REM' ? "vec red" : 'tick')),
      ...Array.from({ length: M.HOURS + 1 }, (_, i) => mark(`${i}`, () => B.P(i, 0).add(V(0, -0.4, 0)), 'tick')), mark("horas de sono", () => B.P(M.HOURS, 0).add(V(1.9, -0.4, 0)), 'axis'),
      mark('idealized', () => B.P(M.HOURS, 4).add(V(-0.6, 0.45, 0))),
      live(() => E2.P(0.5, 1.3).add(V(0, 0.5, 0)), () => M.EEG[k].name, 'board'), live(() => E2.P(0.5, -1.3).add(V(0, -0.4, 0)), () => M.EEG[k].wave),
      mark("1 segundo", () => E2.P(1, -1.3).add(V(0.2, -1.0, 0)), 'tick'));
    ups.push(s => {
      const c = M.clk(s, 'hypno'); h = M.nightH(M.U(s, 'hypno')); k = M.stageAt(h);
      cv.visible = h > 0.02; if (cv.visible) cv.set(M.levelAt, 0, h);
      putAt(B, hd, h, M.levelAt(h), 0.1);
      rr.forEach((r, i) => { const [a, b] = REMS[i]; r.visible = h > a; if (h > a) setRod(r, B.P(a, 3, 0.06), B.P(Math.min(h, b), 3, 0.06)); });
      const sh = frac(c / M.EEG_P);
      ew.set(x => M.eegAt(k, x + sh), 0, 1);
    });
  }

  // ---------- 1.6 thresholds: detection against intensity; Weber's law ----------
  {
    const X = ST.thresh;
    const A = graphBoard(root, { at: [X - 8.6, 0, 0], x: [0, 10], y: [0, 100], unit: [0.6, 0.045], grid: [1, 10], ticks: [2, 25] });
    const ab = asm('absolute', root, { title: "Limiar absoluto", sub: "a intensidade detectada metade das vezes" });
    curve(A, ab, M.detect, 0, 10, { pal: 'red', r: 0.045, name: "Detecção" });
    const g1 = rod(ab, { pal: 'blue', r: 0.016, name: "Limiar absoluto" }), g2 = rod(ab, { pal: 'blue', r: 0.016, name: "Limiar absoluto" });
    setRod(g1, A.P(0, 50, 0.03), A.P(M.PSY.mid, 50, 0.03)); setRod(g2, A.P(M.PSY.mid, 0, 0.03), A.P(M.PSY.mid, 50, 0.03));
    const da = dot(ab, { r: 0.14, pal: 'red', name: "Um estímulo" }); da.userData.home = null;
    const Wb = graphBoard(root, { at: [X + 3.4, 0, 0], x: [0, M.WEBER.max], y: [0, 10], unit: [0.012, 0.45], grid: [50, 1], ticks: [100, 2] });
    const wb = asm('weber', root, { title: "Lei de Weber", sub: `a diferença mal perceptível é uma fração constante (aqui ${100 * M.WEBER.k}%, hipotético)` });
    curve(Wb, wb, M.jnd, 0, M.WEBER.max, { pal: 'red', r: 0.045, name: "Diferença mal perceptível" });
    const dw = dot(wb, { r: 0.14, pal: 'red', name: "O peso sustentado" }); dw.userData.home = null;
    const gw = rod(wb, { pal: 'blue', r: 0.016, name: "Guia" }), gh = rod(wb, { pal: 'blue', r: 0.016, name: "Guia" });
    let x = 5, w = 100;
    labels.push(...A.tickLabels({ xName: "intensidade do estímulo", yName: "% de tentativas detectadas", skipY: [100] }), ...Wb.tickLabels({ xName: "peso sustentado (g)", yName: "diferença mal perceptível (g)", skipY: [10] }),
      mark("limiar absoluto", () => A.P(M.PSY.mid, 50).add(V(2.3, -0.7, 0)), "vec blue"), mark('hypothetical', () => A.P(10, 0).add(V(-0.6, -0.85, 0))), mark('hypothetical', () => Wb.P(M.WEBER.max, 0).add(V(-0.6, -0.85, 0))),
      live(() => A.P(x, M.detect(x)).add(V(0.2, 0.45, 0)), () => `${Math.round(M.detect(x))}%`, "vec red"),
      live(() => Wb.P(w, M.jnd(w)).add(V(-0.3, 0.5, 0)), () => `${Math.round(w)} g: ${M.jnd(w).toFixed(1)} g`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'thresh'); x = M.threshX(u); w = M.weberW(u);
      putAt(A, da, x, M.detect(x), 0.1); putAt(Wb, dw, w, M.jnd(w), 0.1);
      setRod(gw, Wb.P(w, 0, 0.03), Wb.P(w, M.jnd(w), 0.03)); setRod(gh, Wb.P(0, M.jnd(w), 0.03), Wb.P(w, M.jnd(w), 0.03));
    });
  }

  // ---------- 1.6 the eye: light focused upside down on the retina; three cones ----------
  {
    const X = ST.eye - 3, Y = 2.5, O = [X, Y], deg = Math.PI / 180, sh = poly => poly.map(p => [p[0] + O[0], p[1] + O[1]]);
    const ey = asm('eyeball', root, { title: "O olho", sub: "visto em corte, com a luz vindo da esquerda" });
    part(ey, cut(sh(arcPoly(2.3, 2.5, -155 * deg, 155 * deg)), 0.9, 0.06), { name: "Esclera" });
    part(ey, cut(sh(arcPoly(1.5, 1.65, 140 * deg, 220 * deg).map(([x, y]) => [x - 1.0, y])), 0.9, 0.05), { name: "Córnea", ex: [-0.8, 0, 0] });
    [-1, 1].forEach(sg => slab(ey, 0.14, 0.75, 0.9, [X - 1.85, Y + sg * 0.98, 0], { pal: 'dark', name: "Íris", ex: [-0.5, sg * 0.3, 0] }));
    const ln = asm('lens', root, { title: "O cristalino", sub: "muda de forma para focalizar (acomodação)" });
    ball(ln, 1, [X - 1.45, Y, 0], { name: "Lente", s: [0.38, 0.95, 0.6], ex: [-0.6, 0, 0] });
    const rt = asm('retina', root, { title: "A retina", sub: "bastonetes e cones transformam a luz em sinais neurais (transdução)" });
    part(rt, cut(sh(arcPoly(2.08, 2.26, -122 * deg, 122 * deg)), 0.95, 0.04), { pal: 'blue', name: "Retina", ex: [0.5, 0, 0] });
    const on = asm('opticnerve', root, { title: "Nervo óptico", sub: "leva os sinais ao cérebro; onde sai, o ponto cego" });
    stick(on, V(X + 1.95, Y - 0.72, 0), V(X + 4.6, Y - 1.7, 0), 0.32, { name: "Nervo óptico", ex: [0.8, -0.3, 0] });
    const ob = asm('objectE', root, { title: "Um objeto", sub: "em pé diante do olho" });
    const tipP = V(X - 7.5, Y + 1.6, 0), baseP = V(X - 7.5, Y - 1.0, 0), L = V(X - 1.45, Y, 0);
    const objA = arrow(ob, 'red', { r: 0.08, head: 0.5, headR: 0.24, name: "Object" }); setArrow(objA, baseP, V(0, 2.6, 0)); objA.userData.home = null;
    // where the line through the lens's centre meets the retina (radius 2.15)
    const onRetina = A => { const d = V().subVectors(L, A).normalize(), c = V(X, Y, 0), f = V().subVectors(L, c), b = f.dot(d), t = -b + Math.sqrt(b * b - f.lengthSq() + 2.15 * 2.15); return L.clone().addScaledVector(d, t); };
    const iT = onRetina(tipP), iB = onRetina(baseP);
    const im = asm('image', root, { title: "A imagem", sub: "de cabeça para baixo e invertida na retina; o cérebro a endireita" });
    const imA = arrow(im, 'red', { r: 0.05, head: 0.3, headR: 0.14, name: "Imagem" }); setArrow(imA, iB.clone().add(V(-0.05, 0, 0.5)), V().subVectors(iT, iB)); imA.userData.home = null;
    const rays = [0.7, 0, -0.7].map(y => [tipP, V(L.x, Y + y, 0), iT]);
    rays.forEach(r => { stick(im, r[0], r[1], 0.022, { pal: 'red', tone: 'lo', name: "Raio de luz" }); stick(im, r[1], r[2], 0.022, { pal: 'red', tone: 'lo', name: "Raio de luz" }); });
    stick(im, baseP, iB, 0.016, { pal: 'red', tone: 'faint', name: "Raio de luz" });
    const lt = swarm(im, TOKEN, 3, { pal: 'red', tone: 'hi', name: "Luz", o: [X - 4, Y, 0], r: 8 });
    // cone sensitivities
    const Bc = graphBoard(root, { at: [X + 7 - M.NM[0] * 0.02, Y - 1.6, 0], x: M.NM, y: [0, 1.1], unit: [0.02, 3], grid: [50, 0.25], ticks: [100, 0], axes: false });
    const cn = asm('cones', root, { title: "Três tipos de cone", sub: "comprimentos de onda curtos, médios e longos: a teoria tricromática" });
    const pals = { S: 'ink', M: 'blue', L: 'red' }, cd = {};
    M.CONES.forEach(c => { curve(Bc, cn, nm => M.coneAt(c, nm), M.NM[0], M.NM[1], { pal: pals[c.key], r: 0.035, name: `Cones ${c.key}` }); cd[c.key] = dot(cn, { r: 0.12, pal: pals[c.key], name: `Cones ${c.key}` }); cd[c.key].userData.home = null; });
    const nmR = rod(cn, { pal: 'dark', r: 0.014, name: "Comprimento de onda" });
    let nm = 500;
    labels.push(mark('cornea', () => V(X - 3.3, Y + 1.7, 0), 'tick'), mark('iris', () => V(X - 2.3, Y - 1.95, 0), 'tick'), mark('lens', () => V(X - 1.45, Y + 1.4, 0.4), 'tick'),
      mark('retina', () => V(X + 1.6, Y + 2.2, 0), "vec blue"), mark('fovea', () => V(X + 2.65, Y + 0.15, 0), 'tick'), mark("nervo óptico · ponto cego", () => V(X + 4.5, Y - 2.3, 0), 'tick'),
      mark('object', () => tipP.clone().add(V(0, 0.55, 0)), "vec red"), mark('image', () => iT.clone().add(V(0.8, -0.25, 0.4)), "vec red"),
      ...[400, 500, 600, 700].map(v => mark(`${v}`, () => Bc.P(v, 0).add(V(0, -0.35, 0)), 'tick')), mark("comprimento de onda (nm)", () => Bc.P(M.NM[1], 0).add(V(0.4, -0.85, 0)), 'axis'),
      ...M.CONES.map(c => mark(c.key, () => Bc.P(c.peak, 1).add(V(c.key === 'L' ? 0.3 : c.key === 'M' ? -0.3 : 0, 0.3, 0)), c.key === 'L' ? "vec red" : c.key === 'M' ? "vec blue" : 'vec')),
      live(() => Bc.P(nm, 1.1).add(V(0, 0.4, 0)), () => `${Math.round(nm)} nm`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'eye'), c = M.clk(s, 'eye');
      lt.begin(); rays.forEach((r, i) => { const t = frac(c / 3 + i / 3); along(r, t, T1); lt.put(T1.x, T1.y, T1.z + 0.1, smooth(0, 0.05, t) * (1 - smooth(0.93, 1, t))); }); lt.end();
      nm = M.nmAt(u); setRod(nmR, Bc.P(nm, 0, 0.03), Bc.P(nm, 1.1, 0.03));
      M.CONES.forEach(cc => putAt(Bc, cd[cc.key], nm, M.coneAt(cc, nm), 0.08));
    });
  }

  // ---------- 1.6 hearing: the cochlea unrolled; each pitch peaks at its own place on the basilar membrane ----------
  {
    const X = ST.cochlea, Y = 2.2, L = 14, X0 = X - 4.5, N = 110, q2x = q => X0 + L * q;   // q: 0 base (oval window) → 1 apex
    const me = asm('middle', root, { title: "Tímpano e orelha média", sub: "o tímpano vibra; três ossinhos minúsculos transmitem a vibração" });
    const drum = part(me, cyl(0.95, 0.08, 32), { name: "Tímpano", pos: [X0 - 4.4, Y, 0], rot: [0, 0, Math.PI / 2] }); drum.userData.home = null;
    const os = [[X0 - 3.6, Y + 0.5, 0.5, 0.35], [X0 - 2.5, Y + 0.6, 0.42, 0.42], [X0 - 1.4, Y + 0.2, 0.55, 0.3]].map(([x, y, w, h], i) => { const m = part(me, box(w, h, 0.4, 0.08), { name: ["Martelo", "Bigorna", "Estribo"][i], pos: [x, y, 0] }); m.userData.home = null; return m; });
    const snd = asm('sound', root, { title: "Som", sub: "a frequência é ouvida como altura, a amplitude como volume" });
    const sa = arrow(snd, 'blue', { r: 0.08, head: 0.5, headR: 0.24, name: "Onda sonora" }); setArrow(sa, V(X0 - 8, Y, 0), V(2.8, 0, 0));
    const co = asm('cochlea', root, { title: "A cóclea, desenrolada", sub: "um tubo cheio de líquido; a membrana basilar corre por todo o seu comprimento" });
    slab(co, L + 0.6, 0.3, 2.4, [X0 + L / 2, Y - 1.2, 0], { pal: 'base', tone: 'lo', name: "Cóclea" });
    slab(co, 0.25, 1.6, 2.0, [X0 - 0.3, Y - 0.2, 0], { name: "Janela oval" });
    const bm = asm('basilar', root, { title: "Membrana basilar", sub: "estreita e rígida na base, larga e flexível no ápice" });
    const seg = swarm(bm, new THREE.BoxGeometry(1, 1, 1), N, { pal: 'red', tone: 'mid', name: "Membrana basilar", o: [X0 + L / 2, Y, 0], r: 9 });
    let at = { k: 0, u: 0 };
    const qOf = f => 1 - M.placeOf(f);
    labels.push(...[20000, 4000, 1000, 250, 20].map(f => mark(f.toLocaleString('en-US'), () => V(q2x(qOf(f)), Y - 1.75, 1.3), 'tick')), mark("Hz", () => V(q2x(1) + 1.0, Y - 1.75, 1.3), 'axis'),
      mark("base: sons agudos", () => V(X0 + 1.2, Y + 2.3, 0)), mark("ápice: sons graves", () => V(X0 + L - 1.2, Y + 2.3, 0)),
      mark('eardrum', () => V(X0 - 4.4, Y - 1.4, 0), 'tick'), mark('ossicles', () => V(X0 - 2.5, Y + 1.4, 0), 'tick'), mark('sound', () => V(X0 - 6.6, Y + 0.5, 0), "vec blue"),
      live(() => V(q2x(qOf(M.TONES[at.k])), Y + 1.25, 0.6), () => `${M.TONES[at.k].toLocaleString('en-US')} Hz`, "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'cochlea'); at = M.cycle(s, 'cochlea', M.TONES.length);
      const qp = qOf(M.TONES[at.k]), o = ends(at.u, 0.12), ph = TAU * M.WAVE_HZ * c, dx = L / N;
      seg.begin();
      for (let i = 0; i < N; i++) {
        const q = (i + 0.5) / N, env = q < qp ? Math.exp(-((((q - qp) / 0.22)) ** 2)) : Math.exp(-((((q - qp) / 0.04)) ** 2)), y = 0.7 * o * env * Math.sin(ph - 14 * q);
        seg.put(q2x(q), Y + y, 0, dx * 0.98, 0.12, lerp(0.5, 1.7, q));
      }
      seg.end();
      const v = 0.12 * o * Math.sin(ph);
      drum.position.x = X0 - 4.4 + v; os.forEach((m, i) => { m.position.x = [X0 - 3.6, X0 - 2.5, X0 - 1.4][i] + v * (1 - 0.2 * i); });
    });
  }

  // ---------- 1.6 gate-control theory: rubbing closes the spinal gate on pain ----------
  {
    const X = ST.gate, GY = 1.6;
    const cd = asm('spinal', root, { title: "Medula espinhal e cérebro", sub: "a dor só é sentida quando o sinal chega ao cérebro" });
    stick(cd, V(X, -1.2, 0), V(X, 6.4, 0), 0.8, { name: "Medula espinhal" });
    slab(cd, 5, 1.6, 3, [X, 7.3, 0], { name: "Cérebro" });
    const sk = asm('skin', root, { title: "Pele", sub: "um dedo do pé batido, um joelho ralado" });
    slab(sk, 0.6, 4, 2.6, [X - 10, 0.6, 0], { pal: 'base', name: "Pele" });
    const pf = asm('painfiber', root, { title: "Fibras finas da dor", sub: "levam sinais de dor em direção à medula espinhal" });
    const PA = [V(X - 9.6, 1.4, 0), V(X - 1.2, GY, 0)], UPP = [V(X - 1.2, GY, 0), V(X, GY + 0.3, 0.9), V(X, 6.4, 0.9)];
    stick(pf, PA[0], PA[1], 0.06, { pal: 'dark', name: "Fibra da dor" });
    const tf = asm('touchfiber', root, { title: "Fibras grossas do tato", sub: "levam pressão e fricção; fecham a comporta" });
    const TA = [V(X - 9.6, -0.4, 0), V(X - 1.0, 0.6, 0)];
    stick(tf, TA[0], TA[1], 0.16, { pal: 'dark', name: "Fibra do tato" });
    const gt = asm('gate', root, { title: "A comporta", sub: "uma “comporta” neurológica na medula espinhal (Melzack e Wall, 1965)" });
    const gate = part(gt, box(0.35, 1.1, 1.6, 0.05), { pal: 'blue', name: "A comporta" }); gate.userData.home = null;
    const pt = swarm(pf, TOKEN, 3, { pal: 'red', tone: 'hi', name: "Sinal de dor", o: [X - 4, 3, 0], r: 9 });
    const tt = swarm(tf, TOKEN, 4, { pal: 'blue', tone: 'hi', name: "Sinal de tato", o: [X - 4, 0, 0], r: 9 });
    let g = 0;
    labels.push(mark("fibra da dor", () => V(X - 6, 2.0, 0), "vec red"), mark("fibra do tato", () => V(X - 6, -0.8, 0.4), "vec blue"), mark("medula espinhal", () => V(X + 1.8, 3.2, 0), 'tick'), mark('brain', () => V(X, 7.3, 1.7), 'tick'),
      mark('skin', () => V(X - 10, 3.0, 0), 'tick'), mark('gate', () => V(X - 1.5, GY + 1.5, 0.9), "vec blue"),
      live(() => V(X - 4.5, 8.6, 0), () => g < 0.5 ? "comporta aberta: a dor chega ao cérebro" : "esfregar fecha a comporta", 'board'));
    ups.push(s => {
      const u = M.U(s, 'gate'), c = M.clk(s, 'gate'); g = M.gateU(u);
      gate.position.set(X - 1.1, lerp(GY + 1.0, GY, g), 0.4);
      pt.begin();
      for (let j = 0; j < 3; j++) { const t = frac(c / M.PAIN_P + j / 3), f = smooth(0, 0.05, t);
        if (t < 0.5) { along(PA, t / 0.5, T1); pt.put(T1.x, T1.y, T1.z + 0.1, f); }
        else { along(UPP, (t - 0.5) / 0.5, T1); pt.put(T1.x, T1.y, T1.z, (1 - g) * (1 - smooth(0.95, 1, t))); } }
      pt.end();
      tt.begin(); for (let j = 0; j < 4; j++) { const t = frac(c / M.TOUCH_P + j / 4); along(TA, t, T1); tt.put(T1.x, T1.y, T1.z + 0.2, g * smooth(0, 0.08, t) * (1 - smooth(0.9, 1, t))); } tt.end();
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
