// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// The rhetorical situation as a paper diorama: a writer at a desk, an audience of pawns (each with a nose, so you can
// see which way it faces), the message as a paper sheet with lines of text, the context as the floor they stand on.
// Colour code: red is what the page is about (the exigence's spark, the message's core claim, a loaded word, an
// objection, the current context); blue is the audience's side of it (a value the message meets, shared ground, an
// answer that holds, the sentence that fits). Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { rod, setRod, dot } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { stage: 0, spark: 30, aim: 60, crowd: 90, context: 122, writer: 154, bridge: 184, two: 214, frame: 246, objection: 278, fit: 308 };

const TAU = 2 * Math.PI, { smooth } = M;
let seed = 1862;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), Q1 = new THREE.Quaternion(), Y = V(0, 1, 0), T1 = V(), T2 = V(), T3 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;
const lerpAng = (a, b, t) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return a + d * t; };
// the yaw that turns a pawn's nose (+z) toward a point
const face = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);

// many copies of one small solid: put(x, y, z, s, yaw) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, r = 10 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, yaw = 0) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x, y, z); S3.set(s, s, s); Q1.setFromAxisAngle(Y, yaw); M4.compose(P3, Q1, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// people as pawns: a body, a head and a nose, so a turn shows
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14).translate(0, 0.22, 0);
const HEAD = new THREE.SphereGeometry(0.13, 16, 12).translate(0, 0.56, 0);
const NOSE = new THREE.BoxGeometry(0.07, 0.06, 0.09).translate(0, 0.56, 0.14);
function pawns(parent, n, { pal = 'paper', name = "Um leitor", r } = {}) {
  const parts = [swarm(parent, BODY, n, { pal, name, r }), swarm(parent, HEAD, n, { pal, name, r }), swarm(parent, NOSE, n, { pal: 'dark', name, r })];
  return { begin() { parts.forEach(p => p.begin()); }, put(x, y, z, s = 1, yaw = 0) { parts.forEach(p => p.put(x, y, z, s, yaw)); }, end() { parts.forEach(p => p.end()); } };
}
// one person, as a group that can be moved and turned
function person(parent, { s = 1.6, pal = 'paper', name = "O autor", pos = [0, 0, 0], yaw = 0 } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); g.rotation.y = yaw; g.scale.setScalar(s); parent.add(g);
  part(g, BODY, { pal, name }); part(g, HEAD, { pal, name }); part(g, NOSE, { pal: 'dark', name });
  return g;
}
// a sheet of paper standing upright (facing +z) with lines of text on it
function sheet(parent, { w = 1, h = 1.3, lines = 4, name = "A mensagem", pal = 'paper', core = false } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(w, h, 0.03, 0.01), { pal, tone: 'mid', name });
  for (let i = 0; i < lines; i++) part(g, box(w * (i === lines - 1 ? 0.45 : 0.72), 0.035, 0.02, 0.005), { pal: 'dark', tone: 'faint', name, pos: [i === lines - 1 ? -w * 0.135 : 0, h * 0.32 - i * h * 0.64 / Math.max(lines - 1, 1), 0.025] });
  // the core: the claim at the heart of the message, red
  if (core) part(g, box(w * 0.72, h * 0.14, 0.03, 0.01), { pal: 'red', tone: 'hi', name: "A afirmação", pos: [0, 0, 0.03] });
  return g;
}
// a desk: a top and two legs
function desk(parent, x, z, { w = 2.2, d = 1.1, name = "A mesa do autor" } = {}) {
  part(parent, box(w, 0.12, d, 0.03), { pal: 'base', name, pos: [x, 1.0, z] });
  for (const dx of [-1, 1]) part(parent, box(0.12, 0.94, d * 0.86, 0.02), { pal: 'base', tone: 'lo', name, pos: [x + dx * (w / 2 - 0.12), 0.47, z] });
}
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { tone = 'mid' } = {}) { const m = part(parent, unitBox, { pal, tone, name }); m.userData.home = null; return m; }
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex } = {}) => part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex });
const arcAt = (A, B, h, fz, t, out) => out.set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t) + fz * 4 * t * (1 - t));
// a red spark: a ball and short rays
function spark(parent, name) {
  const g = new THREE.Group(); parent.add(g);
  dot(g, { r: 0.26, pal: 'red', name });
  const rays = Array.from({ length: 6 }, (_, i) => { const r = rod(g, { r: 0.04, pal: 'red', name }); const a = TAU * i / 6 + 0.3; setRod(r, V(0.38 * Math.cos(a), 0.38 * Math.sin(a), 0), V(0.72 * Math.cos(a), 0.72 * Math.sin(a), 0)); return r; });
  return { g, rays };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener: the whole situation in one loop ----------
  {
    const X = ST.stage;
    const cx = asm('context', root, { title: "Contexto", sub: "o momento, o lugar e a ocasião em que o texto é feito" });
    slab(cx, 17, 0.4, 7, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "O contexto: momento, lugar, ocasião" });
    slab(cx, 16, 0.12, 6, [X, 0.06, 0], { pal: 'paper', tone: 'lo', name: "O contexto: momento, lugar, ocasião", ex: [0, -0.6, 0] });
    const wr = asm('writer', root, { title: "O autor", sub: "quem cria o texto, de uma posição particular" });
    desk(wr, X - 5, 0);
    person(wr, { pos: [X - 6.3, 0.12, 0], yaw: Math.PI / 2, s: 1.9 });
    const pen = rod(wr, { r: 0.035, pal: 'ink', name: "A caneta do autor" });
    const ex = asm('exigence', root, { title: "A exigence", sub: "o que leva o autor a escrever" });
    const sp = spark(ex, "A exigence");
    const ms = asm('message', root, { title: "A mensagem", sub: "a ideia principal que o texto transmite" });
    const sh = sheet(ms, { core: true });
    const pu = asm('purpose', root, { title: "O propósito", sub: "o que o autor espera alcançar" });
    const ring = part(pu, new THREE.TorusGeometry(1.0, 0.07, 12, 48), { pal: 'dark', tone: 'mid', name: "O propósito: para onde a mensagem aponta", pos: [X + 2.2, 1.9, 0], rot: [0, -0.9, 0] });
    part(pu, cyl(0.06, 0.9, 12), { pal: 'dark', tone: 'lo', name: "O propósito", pos: [X + 2.2, 0.55, 0] });
    const au = asm('audience', root, { title: "O público", sub: "leitores ou ouvintes, com crenças, valores e necessidades" });
    const crowd = pawns(au, M.AUD_N, { name: "Um membro do público" });
    const seats = Array.from({ length: M.AUD_N }, (_, i) => ({ x: X + 4.0 + (i % 4) * 1.05 + (rand() - 0.5) * 0.2, z: -1.6 + Math.floor(i / 4) * 1.5 + (rand() - 0.5) * 0.2, yaw0: rand() * TAU, ph: rand() }));
    const A = V(X - 4.4, 1.6, 0), B = V(X + 3.4, 1.9, 0), S0 = V(X - 5.6, 4.6, 0.3);
    let u = 0;
    labels.push(mark('writer', () => V(X - 6.6, 2.7, 0)), mark('exigence', () => S0.clone().add(V(0, 1.0, 0)), "vec red"),
      live(() => sh.visible ? sh.position.clone().add(V(0, 1.1, 0)) : null, () => 'message', 'mark'),
      mark('purpose', () => V(X + 2.2, 3.3, 0)), mark('audience', () => V(X + 5.6, 1.9, -1.6)), mark("contexto: momento · lugar · ocasião", () => V(X, -0.5, 3.8), 'tick'));
    ups.push(s => {
      u = M.U(s, 'stage');
      const p = M.stageU(u), o = 1 - p.out;
      // the spark flares, then glows on through the loop
      sp.g.position.copy(S0); sp.g.scale.setScalar(Math.max(o * (p.spark * (1 + 0.5 * Math.sin(Math.PI * p.spark)) * (0.9 + 0.1 * Math.sin(TAU * 4 * u))), 1e-3));
      sp.g.visible = p.spark > 0.01 && o > 0.01;
      sp.rays.forEach(r => { r.visible = sp.g.visible; });
      // the pen writes while the text is made
      const w = p.write * (1 - p.fly), b = 0.12 * Math.sin(TAU * 12 * u) * (w > 0.02 && w < 0.98 ? 1 : 0);
      setRod(pen, V(X - 5.2 + 0.3 * Math.sin(TAU * 4 * u) * w, 1.12 + b, 0.2), V(X - 5.5, 1.62 + b, 0.1));
      // the sheet rises from the desk as it is written, then flies to the audience
      sh.visible = p.write > 0.02 && o > 0.02;
      if (p.fly < 0.01) { sh.position.set(A.x, lerp(1.1, A.y, p.write), A.z); sh.scale.setScalar(Math.max(p.write, 0.01)); }
      else { arcAt(A, B, 2.2, 0.8, p.fly, sh.position); sh.scale.setScalar(o); }
      sh.rotation.y = -0.5 + 0.3 * p.fly;
      ring.scale.setScalar(1 + 0.12 * Math.sin(Math.PI * smooth(0.5, 0.62, u)));
      crowd.begin();
      seats.forEach(q => {
        const look = q.yaw0 + 0.4 * Math.sin(TAU * (u * 2 + q.ph));
        crowd.put(q.x, 0.12, q.z, 1, lerpAng(look, face(q.x, q.z, B.x, B.z), p.turn * o));
      });
      crowd.end();
    });
  }

  // ---------- exigence: an event sends out rings; when one reaches the writer, a text begins ----------
  {
    const X = ST.spark, E0 = V(X - M.WRITER_D / 2 - 1.5, 0, 0), W0 = V(E0.x + M.WRITER_D, 0, 0);
    const fl = asm('world', root, { title: "O mundo ao redor do autor", sub: "onde os acontecimentos ocorrem" });
    slab(fl, 20, 0.3, 10, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "O mundo" });
    const ev = asm('event', root, { title: "A exigence", sub: "um acontecimento, um problema, uma necessidade: o que provoca um texto" });
    const sp = spark(ev, "A exigence");
    const rings = [0, 1].map(() => { const m = part(ev, new THREE.TorusGeometry(1, 0.05, 8, 64), { pal: 'red', tone: 'hi', name: "A exigence, estendendo-se para fora", rot: [Math.PI / 2, 0, 0], mat: shadeMat('red', { opacity: 0.999 }).clone() }); m.material.transparent = true; m.userData.home = null; return m; });
    const wr = asm('writer2', root, { title: "O autor", sub: "levado a escrever" });
    desk(wr, W0.x, 0);
    person(wr, { pos: [W0.x + 1.3, 0, 0], yaw: -Math.PI / 2, s: 1.9 });
    const tx = asm('text', root, { title: "O texto", sub: "o que o autor produz em resposta" });
    const sh = sheet(tx, {});
    // bystanders: the rings reach them too, but this situation is not theirs to answer
    const by = asm('others', root, { title: "Outros", sub: "nem todo acontecimento leva todas as pessoas a escrever" });
    const bys = pawns(by, 6, { name: "Um espectador" }), bp = Array.from({ length: 6 }, (_, i) => [E0.x - 4 + (i % 3) * 1.5 + rand() * 0.3, (i < 3 ? -3 : 3.2) + rand() * 0.4]);
    let t = 0;
    labels.push(mark('exigence', () => V(E0.x, 2.6, 0), "vec red"), mark("o autor", () => V(W0.x + 1.3, 3.6, 0)),
      live(() => sh.visible ? sh.position.clone().add(V(0, 1.0, 0)) : null, () => "um texto", 'mark'));
    ups.push(s => {
      const c = M.clk(s, 'spark');
      t = M.frac(c / M.RING_P);
      sp.g.position.set(E0.x, 1.3 + 0.1 * Math.sin(TAU * c / M.RING_P), 0); sp.g.scale.setScalar(1 + 0.25 * Math.max(0, 1 - t * 5));
      rings.forEach((m, k) => { const tt = M.frac(t + k / 2), r = Math.max(M.RING_R * tt, 0.01); m.position.set(E0.x, 0.06, 0); m.scale.set(r, r, 1); m.material.uniforms.uOpacity.value = (1 - tt) * smooth(0, 0.05, tt); m.visible = tt > 0.01; });
      // the ring reaches the desk at t = WRITER_D / RING_R; the sheet rises from it and drifts toward the viewer
      const hit = M.WRITER_D / M.RING_R, g = smooth(hit, hit + 0.12, t), away = smooth(hit + 0.14, 0.98, t);
      sh.visible = g > 0.01 && away < 0.99;
      sh.position.set(W0.x - 0.2 - 2.4 * away, lerp(1.1, 2.2, g) + 1.2 * away, 0.3 + 1.6 * away); sh.scale.setScalar(Math.max(g * (1 - smooth(0.85, 1, away)), 0.01));
      bys.begin(); bp.forEach(([x, z], i) => bys.put(x, 0, z, 1, i * 1.7 + 0.2 * Math.sin(TAU * c / M.RING_P + i))); bys.end();
    });
  }

  // ---------- purpose: one message, three aims; a text can hit more than one ----------
  {
    const X = ST.aim, W = V(X - 4.6, 0, 0);
    const fl = asm('floor2', root, { title: "A situação", sub: "o autor de um lado, os objetivos do outro" });
    slab(fl, 18, 0.3, 9, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "A situação" });
    const wr = asm('writer4', root, { title: "O autor", sub: "quem escolhe para que serve o texto" });
    desk(wr, W.x, 0);
    person(wr, { pos: [W.x - 1.3, 0, 0], yaw: Math.PI / 2, s: 1.9 });
    const am = asm('aims', root, { title: "Propósitos", sub: "o que o autor espera alcançar: informar, persuadir, levar à ação" });
    const T = M.AIMS.map((a, i) => V(X + 0.8 + 2.9 * i, 2.4 + (i === 1 ? 0.6 : 0), -1.2 + 1.2 * i));
    T.forEach(p => { part(am, new THREE.TorusGeometry(0.95, 0.07, 12, 48), { pal: 'dark', name: "Um propósito", pos: [p.x, p.y, p.z], rot: [0, -0.8, 0] }); part(am, cyl(0.06, p.y - 0.9, 12), { pal: 'dark', tone: 'lo', name: "Um propósito", pos: [p.x, (p.y - 0.9) / 2, p.z] }); });
    const hits = T.map(() => { const m = part(am, new THREE.CircleGeometry(0.85, 40), { pal: 'red', tone: 'hi', name: "Um propósito alcançado" }); m.userData.home = null; m.rotation.y = -0.8; return m; });
    const ms = asm('message2', root, { title: "A mensagem", sub: "um texto, enviado em direção aos seus objetivos" });
    const sh = sheet(ms, { core: true });
    let at = { k: 0, u: 0 };
    labels.push(...M.AIMS.map((a, i) => mark(a.name, () => T[i].clone().add(V(0, 1.4, 0)), 'mark')), mark('writer', () => V(W.x - 1.3, 3.6, 0)));
    ups.push(s => {
      at = M.turn(s, 'aim', M.AIMS.length);
      const all = M.U(s, 'aim'), out = 1 - smooth(0.95, 1, all), fly = smooth(0.08, 0.55, at.u), A = V(W.x + 0.4, 1.7, 0);
      arcAt(A, T[at.k], 1.8, 0.6, fly, sh.position); sh.rotation.y = lerp(0.3, -0.8, fly);
      sh.scale.setScalar(Math.max(smooth(0, 0.08, at.u) * (1 - smooth(0.6, 0.72, at.u)), 0.01)); sh.visible = at.u < 0.72;
      // each purpose achieved stays lit for the rest of the run: one text, more than one purpose
      hits.forEach((m, i) => { const g = i < at.k ? 1 : i === at.k ? smooth(0.55, 0.65, at.u) : 0; m.position.set(T[i].x - 0.03, T[i].y, T[i].z + 0.03); m.scale.setScalar(Math.max(g * out, 0.01)); m.visible = g * out > 0.01; });
    });
  }

  // ---------- audience: three groups with shared and individual values; an appeal turns some toward it ----------
  let crowdLook = 0;
  {
    const X = ST.crowd;
    const fl = asm('floor3', root, { title: "A sala", sub: "onde o público se reúne" });
    slab(fl, 18, 0.3, 9, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "A sala" });
    const au = asm('audience2', root, { title: "Um público", sub: "pessoas com crenças, valores, necessidades e experiências compartilhados e individuais" });
    const crowd = pawns(au, M.CROWD_N, { name: "Um membro do público", r: 12 });
    const vs = asm('values', root, { title: "Crenças, valores, necessidades", sub: "azul: o valor a que esta mensagem apela; cinza: os outros" });
    const bad = [swarm(vs, new THREE.CylinderGeometry(0.13, 0.13, 0.05, 20), M.CROWD_N, { pal: 'blue', tone: 'hi', name: "Um valor a que a mensagem apela", r: 12 }),
      swarm(vs, new THREE.CylinderGeometry(0.13, 0.13, 0.05, 20), M.CROWD_N, { pal: 'dark', tone: 'mid', name: "Outro valor", r: 12 }),
      swarm(vs, new THREE.CylinderGeometry(0.13, 0.13, 0.05, 20), M.CROWD_N, { pal: 'paper', tone: 'mid', name: "Outro valor", r: 12 })];
    const people = [];
    M.GROUPS.forEach((g, gi) => g.vals.forEach((v, i) => people.push({ v, x: X - 5 + gi * 5 + (i % 3 - 1) * 1.15 + (rand() - 0.5) * 0.2, z: -1.4 + Math.floor(i / 3) * 1.5 + (rand() - 0.5) * 0.2, yaw0: rand() * TAU, ph: rand() })));
    const ap = asm('appeal', root, { title: "Um apelo", sub: "uma mensagem que encontra um valor que seu público tem" });
    const sh = sheet(ap, {});
    const tok = part(ap, new THREE.CylinderGeometry(0.2, 0.2, 0.06, 24), { pal: 'blue', tone: 'hi', name: "O valor a que a mensagem apela", rot: [Math.PI / 2, 0, 0] }); tok.userData.home = null;
    let u = 0;
    labels.push(...M.GROUPS.map((g, gi) => mark(g.name, () => V(X - 5 + gi * 5, -0.55, 2.4))),
      live(() => sh.visible ? sh.position.clone().add(V(0, 1.1, 0)) : null, () => crowdLook > 0.5 ? "um apelo" : "uma mensagem", crowdLook > 0.5 ? "vec blue" : 'mark'));
    ups.push((s, look) => {
      u = M.U(s, 'crowd'); crowdLook = look.appeal ?? 0;
      const p = M.crowdU(u), sx = lerp(X - 8, X + 8, p.pass), sz = 3.6;
      sh.position.set(sx, 1.6 + 0.15 * Math.sin(TAU * 2 * u), sz); sh.visible = p.pass > 0.001 && p.pass < 0.999;
      tok.visible = sh.visible && crowdLook > 0.5; tok.position.set(sx, 1.65, sz + 0.07);
      crowd.begin(); bad.forEach(b => b.begin());
      people.forEach(q => {
        const idle = q.yaw0 + 0.5 * Math.sin(TAU * (u * 2 + q.ph)), toward = face(q.x, q.z, sx, sz);
        // with an appeal: holders of the value face the message and lift a little; the others turn from it
        const w = p.turn * crowdLook, yaw = lerpAng(idle, q.v === 0 ? toward : toward + Math.PI, w), lift = q.v === 0 ? 0.12 * w : 0;
        crowd.put(q.x, lift, q.z, 1.4, yaw);
        bad[q.v].put(q.x, 1.36 + lift + 0.05 * Math.sin(TAU * (u * 4 + q.ph)), q.z, 1.4);
      });
      crowd.end(); bad.forEach(b => b.end());
    });
  }

  // ---------- context: one message moves through three situations and takes each one's shape ----------
  {
    const X = ST.context, SX = [-6, 0, 6].map(d => X + d);
    const oc = asm('occasion', root, { title: "Três contextos", sub: "cada um com um momento, um lugar e uma ocasião" });
    // an inauguration: a stepped platform; a radio talk: a rug and a radio; a public letter: a newspaper page
    slab(oc, 5.4, 0.5, 4.4, [SX[0], 0.25, 0], { pal: 'base', name: "Uma posse: o palanque" });
    slab(oc, 3.6, 0.5, 2.8, [SX[0], 0.75, -0.4], { pal: 'paper', name: "Uma posse: o palanque" });
    part(oc, cyl(2.5, 0.16, 48), { pal: 'base', name: "Um discurso no rádio: uma sala de estar", pos: [SX[1], 0.08, 0] });
    slab(oc, 1.2, 0.8, 0.6, [SX[1] - 1.4, 0.56, -1.3], { pal: 'dark', name: "Um discurso no rádio: o aparelho de rádio" });
    slab(oc, 5, 0.12, 4.2, [SX[2], 0.06, 0], { pal: 'board', name: "Uma carta pública: a página do jornal" });
    for (let c = 0; c < 3; c++) for (let r = 0; r < 5; r++) slab(oc, 1.3, 0.05, 0.12, [SX[2] - 1.6 + c * 1.6, 0.15, -1.6 + r * 0.8], { pal: 'dark', tone: 'faint', name: "Uma carta pública: colunas de texto impresso" });
    const here = asm('now', root, { title: "O contexto atual", sub: "a situação em que a mensagem está agora" });
    const red = block(here, 'red', "O contexto atual", { tone: 'hi' });
    const lis = asm('listeners', root, { title: "O público em cada contexto", sub: "uma multidão, uma família, leitores" });
    const ls = pawns(lis, 9, { name: "Um ouvinte" }), lp = [];
    SX.forEach((x, i) => { for (let k = 0; k < 3; k++) lp.push([x - 1.2 + k * 1.2, i === 0 ? 0.5 : i === 1 ? 0.16 : 0.12, 1.4 + (k % 2) * 0.3]); });
    ls.begin(); lp.forEach(([x, y, z]) => ls.put(x, y, z, 1, Math.PI)); ls.end();
    const ms = asm('message3', root, { title: "A mensagem", sub: "remodelada pela situação em que entra" });
    const sh = sheet(ms, { w: 1, h: 1, lines: 4, core: true });
    let at = { k: 0, u: 0 };
    labels.push(...M.CONTEXTS.map((c, i) => mark(`<span style="font-size: 13px; line-height: 1.25">${c.time}<br>${c.place}<br>${c.occasion}</span>`, () => V(SX[i], -1.1, 2.8))));
    ups.push(s => {
      at = M.ctxAt(s);
      const c = M.CONTEXTS[at.k], n = M.CONTEXTS[(at.k + 1) % 3], go = smooth(0.82, 1, at.u), ok = at.k < 2 ? 1 : 0;
      const x = lerp(SX[at.k], SX[(at.k + 1) % 3], go * ok), top = at.k === 0 ? 1.0 : 0.2;
      const w = lerp(c.w, n.w, go * ok), h = lerp(c.h, n.h, go * ok);
      sh.scale.set(w, h, 1); sh.position.set(x, top + h / 2 + 0.3 + 1.6 * Math.sin(Math.PI * go * ok), -0.4);
      sh.visible = !(at.k === 2 && at.u > 0.86);
      sh.scale.multiplyScalar(at.k === 0 ? smooth(0, 0.08, at.u) + 0.001 : 1); sh.scale.z = 1;
      const fx = SX[at.k];
      place(red, fx - 2.7, fx + 2.7, -0.06, 0.0, -2.4, 2.4);
    });
  }

  // ---------- the writer: standing built from blocks; a loaded word knocks it down ----------
  {
    const X = ST.writer;
    const fl = asm('floor4', root, { title: "A situação", sub: "um autor e um público" });
    slab(fl, 18, 0.3, 9, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "A situação" });
    const st = asm('standing', root, { title: "A posição do autor", sub: "experiência, papel, um interesse compartilhado com o público" });
    const bl = M.STANDING.map(n => block(st, 'blue', `Standing: ${n}`));
    const wr = asm('writer3', root, { title: "O autor", sub: "percebido pelo público por meio do que ele sabe e do que o texto mostra" });
    const me = person(wr, { pos: [X - 3, 0, 0], yaw: Math.PI / 2 + 0.3, s: 1.9 });
    const bi = asm('bias', root, { title: "Uma palavra carregada", sub: "escolha de palavras que revela um viés" });
    const chip = block(bi, 'red', "Uma palavra carregada", { tone: 'hi' });
    const au = asm('audience3', root, { title: "O público", sub: "decidindo se confia no autor" });
    const ps = pawns(au, 8, { name: "Um membro do público" }), pp = Array.from({ length: 8 }, (_, i) => [X + 1.6 + (i % 4) * 1.0, 1.0 - Math.floor(i / 4) * 1.4 + 0.6]);
    const cr = asm('cred', root, { title: "Credibilidade", sub: "até que ponto este público confia neste autor" });
    slab(cr, 0.9, 4.2, 0.5, [X + 7, 2.1, -1.2], { pal: 'board', tone: 'lo', name: "Credibilidade" });
    const bar = block(cr, 'blue', "Credibilidade");
    const BW = [2.6, 2.2, 1.8], BH = 0.7;
    let u = 0, lev = 0;
    labels.push(...M.STANDING.map((n, i) => live(() => M.writerU(u).build * 3 > i + 0.5 ? V(X - 3 - BW[i] / 2 - 0.3, (i + 0.5) * BH, 1.2) : null, () => n, 'tick')),
      mark('credibility', () => V(X + 7, 4.7, -1.2), 'tick'),
      live(() => { const p = M.writerU(u); return p.word > 0.02 && p.out < 0.5 ? chip.position.clone().add(V(2.4, 0.9, 0)) : null; }, () => "uma palavra carregada", "vec red"));
    ups.push(s => {
      u = M.U(s, 'writer');
      const p = M.writerU(u), o = 1 - p.out;
      let y = 0;
      bl.forEach((m, i) => {
        const g = smooth(i / 3, (i + 1) / 3, p.build) * o, drop = 2.5 * (1 - smooth(i / 3, (i + 1) / 3, p.build));
        m.visible = g > 0.01;
        place(m, X - 3 - BW[i] / 2, X - 3 + BW[i] / 2, i * BH + drop, (i + 1) * BH + drop, -1, 1);
        // the top block tips when the loaded word lands
        m.rotation.z = i === 2 ? -0.35 * p.tip * o : 0;
        if (i === 2) { m.position.x += 0.5 * p.tip * o; m.position.y -= 0.25 * p.tip * o; }
        if (g > 0.5) y = (i + 1) * BH * g;
      });
      y -= 0.25 * p.tip * o;
      me.position.set(X - 3 + 0.4 * p.tip * o, y, 0); me.rotation.z = -0.25 * p.tip * o;
      chip.visible = p.word > 0.01 && o > 0.02;
      const cx = lerp(X - 2.2, X - 2.4, p.word), cy = lerp(3.8 + y, y + 0.1, p.word);
      place(chip, cx - 0.35, cx + 0.35, cy, cy + 0.25, -0.3, 0.3);
      lev = (smooth(0.04, 0.42, u) - 0.55 * p.tip) * o;
      place(bar, X + 6.7, X + 7.3, 0.02, 0.02 + 4.1 * Math.max(lev, 0.002), -1.0, -0.9);
      ps.begin(); pp.forEach(([x, z], i) => ps.put(x, 0, z, 1, face(x, z, X - 3, 0) + (i % 2 ? 0.3 : -0.3) * p.tip * o)); ps.end();
    });
  }

  // ---------- comparisons: a bridge holds only if the audience's side has a pier ----------
  {
    const X = ST.bridge, L = X - 3, R = X + 3, H = 2;
    const bk = asm('banks', root, { title: "Autor e público", sub: "dois lados, com uma distância entre eles" });
    slab(bk, 5, H, 4, [X - 5.5, H / 2, 0], { pal: 'base', name: "O lado do autor" });
    slab(bk, 5, H, 4, [X + 5.5, H / 2, 0], { pal: 'base', name: "O lado do público" });
    slab(bk, 18, 0.2, 6, [X, -0.1, 0], { pal: 'base', tone: 'faint', name: "O fundo" });
    person(bk, { pos: [X - 6.5, H, 0], yaw: Math.PI / 2, s: 1.9 });
    const au = pawns(bk, 4, { name: "Um membro do público" });
    au.begin(); [[X + 5, -0.9], [X + 6, 0.2], [X + 5.2, 1.2], [X + 6.8, -0.8]].forEach(([x, z]) => au.put(x, H, z, 1, -Math.PI / 2)); au.end();
    const pr = asm('pier', root, { title: "Terreno comum", sub: "o que o público já sabe e já viveu" });
    const pier = block(pr, 'blue', "Experiência compartilhada: o cais do público");
    const pl = asm('plank', root, { title: "Uma comparação", sub: "um símile, uma metáfora, uma analogia ou uma anedota, lançada do autor ao público" });
    const plank = block(pl, 'red', "Uma comparação", { tone: 'hi' });
    const ms = asm('message4', root, { title: "A mensagem", sub: "atravessando pela comparação" });
    const sh = sheet(ms, { w: 0.8, h: 1.0 });
    let at = { k: 0, u: 0 };
    labels.push(mark('writer', () => V(X - 6.5, H + 3.4, 0)), mark('audience', () => V(X + 5.8, H + 1.9, 0)),
      live(() => plank.visible ? plank.position.clone().add(V(0, 0.6, 1.0)) : null, () => 'comparison', "vec red"));
    ups.push(s => {
      at = M.bridgeAt(s);
      const b = M.BRIDGES[at.k], u = at.u, o = 1 - smooth(0.9, 1, u);
      // the pier rises first, where the comparison is shared
      const ph = b.holds ? smooth(0.02, 0.2, u) * o : 0;
      pier.visible = ph > 0.01; place(pier, R - 0.9, R + 0.1, 0, H * ph, -0.6, 0.6);
      // the plank slides out from the writer's side; without a pier it tips and drops
      const out = smooth(0.2, 0.5, u), fall = b.holds ? 0 : smooth(0.5, 0.75, u), len = 6.6 * out + 0.01;
      plank.visible = u > 0.2 && o > 0.02;
      plank.scale.set(len, 0.22, 1.6);
      const ang = -1.25 * fall * fall;
      plank.rotation.z = ang;
      plank.position.set(L + 0.3 + (len / 2) * Math.cos(ang), H + 0.11 + (len / 2) * Math.sin(ang) - 2.0 * fall * fall * fall, 0);
      // the message crosses only a bridge that holds
      const cross = b.holds ? smooth(0.52, 0.86, u) : 0;
      sh.visible = b.holds && u > 0.5 && o > 0.02;
      sh.position.set(lerp(L - 0.5, R + 1.5, cross), H + 0.8 + 0.08 * Math.sin(TAU * 6 * cross), 0); sh.rotation.y = -0.4;
    });
  }

  // ---------- one message, two audiences: one claim, two wrappings ----------
  {
    const X = ST.two, LX = X - 6, RX = X + 6;
    const fl = asm('floor5', root, { title: "Duas salas", sub: "dois públicos para a mesma afirmação (claim)" });
    slab(fl, 8, 0.3, 7, [LX, -0.15, 0], { pal: 'base', tone: 'lo', name: "A sala de reuniões do conselho" });
    slab(fl, 8, 0.3, 7, [RX, -0.15, 0], { pal: 'base', tone: 'lo', name: "A assembleia dos alunos" });
    const cl = asm('claim', root, { title: "A afirmação", sub: "a mesma posição nas duas versões" });
    const cores = [0, 1].map(() => block(cl, 'red', "A afirmação", { tone: 'hi' }));
    const vr = asm('versions', root, { title: "Duas versões", sub: "evidências, ordem e palavras diferentes em torno de uma só afirmação (claim)" });
    const sv = [sheet(vr, { w: 1.3, h: 1.8, lines: 7, name: "A versão para o conselho" }), sheet(vr, { w: 1.6, h: 1.0, lines: 3, name: "A versão para os alunos" })];
    const bd = asm('board', root, { title: "O conselho escolar", sub: "quer custo, cronogramas e evidências" });
    slab(bd, 5, 0.9, 1.2, [LX, 0.45, -1.2], { pal: 'paper', name: "A mesa do conselho" });
    const bp = pawns(bd, 5, { name: "Um membro do conselho" }); bp.begin(); for (let i = 0; i < 5; i++) bp.put(LX - 2 + i, 0, -2.3, 1.15, 0); bp.end();
    const sd = asm('students', root, { title: "Alunos", sub: "querem saber o que muda para eles e por quê" });
    const spw = pawns(sd, 12, { name: "Um aluno" }); spw.begin(); for (let i = 0; i < 12; i++) spw.put(RX - 2.2 + (i % 4) * 1.45, 0, -2.4 + Math.floor(i / 4) * 1.1, 0.95, 0); spw.end();
    let u = 0;
    labels.push(...M.AUDS.map((a, i) => mark(`${a.name}<br><span style="font-size: 12px">${a.register}: ${a.wants}</span>`, () => V(i ? RX : LX, -0.8, 3.4))));
    ups.push(s => {
      u = M.U(s, 'two');
      const p = M.twoU(u), o = 1 - p.out;
      [-1, 1].forEach((d, i) => {
        const x = X + d * (1.6 * p.split + 4.4 * p.go), y = lerp(6, 2.1, p.drop) - 0.4 * p.go, z = lerp(0.6, 0.2, p.go);
        const c = cores[i]; c.visible = p.drop > 0.01 && o > 0.02 && (i === 0 || p.split > 0.02);
        const w = i ? 1.15 : 0.95, h = i ? 0.24 : 0.2;
        place(c, x - w / 2, x + w / 2, y - h / 2, y + h / 2, z + 0.02, z + 0.08);
        const sh = sv[i]; sh.visible = p.wrap > 0.01 && o > 0.02;
        sh.position.set(x, y, z); sh.scale.setScalar(Math.max(p.wrap * o, 0.01)); sh.rotation.y = d * 0.25 * p.go;
      });
    });
  }

  // ---------- introduction and conclusion: the reader's path, the end tied back to the start ----------
  {
    const X = ST.frame, x0 = X - 7, x1 = X + 7, bodyX = [-2.7, 0, 2.7].map(d => X + d);
    const it = asm('intro', root, { title: "A introdução", sub: "orienta, envolve e concentra o público; pode apresentar a tese (thesis)" });
    slab(it, 3.4, 0.6, 3.2, [x0, 0.3, 0], { name: "A introdução" });
    M.INTRO.forEach((n, i) => slab(it, 0.8, 0.25 + 0.2 * i, 0.8, [x0 - 1.1 + i * 1.1, 0.72 + 0.1 * i, -0.9], { pal: 'base', name: `A introdução: ${n}`, ex: [0, 0.4, 0] }));
    const th = asm('thesis', root, { title: "A tese", sub: "aqui, na introdução; pode vir na conclusão" });
    slab(th, 1.0, 0.8, 0.3, [x0 + 1.1, 1.0, 1.0], { pal: 'red', tone: 'hi', name: "A tese", ex: [0, 0.6, 0.4] });
    const bo = asm('body', root, { title: "O corpo", sub: "a linha de raciocínio, parágrafo a parágrafo" });
    bodyX.forEach((x, i) => slab(bo, 1.8, 0.6 + 0.25 * i, 2.2, [x, (0.6 + 0.25 * i) / 2, 0], { pal: 'base', name: `Parágrafo de desenvolvimento ${i + 1}`, ex: [0, 0.6, 0] }));
    const cn = asm('outro', root, { title: "A conclusão", sub: "um fecho unificado: importância, um chamado, uma imagem, uma ligação com o início" });
    slab(cn, 3.4, 1.6, 3.2, [x1, 0.8, 0], { name: "A conclusão" });
    const geo = liveTube(64, 0.07, 8), link = part(cn, geo, { pal: 'blue', tone: 'hi', name: "A conclusão se conecta à introdução" }); link.userData.home = null;
    const beyond = arrow(cn, 'blue', { r: 0.07, head: 0.5, headR: 0.22, name: "Além da redação: a importância mais ampla" });
    const rd = asm('reader', root, { title: "O leitor", sub: "conduzido para dentro, ao longo e para fora" });
    const me = person(rd, { s: 1.5, name: "O leitor" });
    const pts = Array.from({ length: 65 }, () => V());
    // the walking path: top of each slab, in order
    const stops = [[x0, 0.6], [bodyX[0], 0.6], [bodyX[1], 0.85], [bodyX[2], 1.1], [x1, 1.6]];
    let u = 0;
    labels.push(mark('introduction', () => V(x0, -0.6, 2.2), 'tick'), mark('body', () => V(X, -0.6, 2.2), 'tick'), mark('conclusion', () => V(x1, -0.6, 2.2), 'tick'),
      mark('thesis', () => V(x0 + 1.1, 1.9, 1.1), "vec red"), ...M.INTRO.map((n, i) => mark(n, () => V(x0 - 1.1 + i * 1.1, 1.5 + 0.2 * i, -0.9), 'tick')),
      live(() => M.frameU(u).link > 0.5 && M.frameU(u).out < 0.5 ? V(X, 5.6, -0.6) : null, () => "de volta ao início", "vec blue"));
    ups.push(s => {
      u = M.U(s, 'frame');
      const p = M.frameU(u), o = 1 - p.out, f = p.walk * (stops.length - 1), k = Math.min(Math.floor(f), stops.length - 2), t = f - k;
      const [ax, ay] = stops[k], [bx, by] = stops[k + 1];
      me.position.set(lerp(ax, bx, t), lerp(ay, by, t) + 0.9 * Math.sin(Math.PI * t), 0.2);
      me.rotation.y = Math.PI / 2; me.visible = o > 0.02; me.scale.setScalar(1.5 * Math.max(o, 0.01));
      // the conclusion's arc back to the introduction grows once the reader arrives
      const g = p.link * o;
      link.visible = g > 0.01;
      if (link.visible) { for (let i = 0; i <= 64; i++) arcAt(V(x1 - 0.6, 1.7, -0.8), V(x0 + 0.6, 0.7, -0.8), 5.2, -1.2, g * i / 64, pts[i]); geo.update(pts); }
      setArrow(beyond, V(x1 + 0.6, 1.65, 0.6), V(1.6, 2.0, 0).multiplyScalar(g), g);
    });
  }

  // ---------- 2.B: objections raised one at a time, each answered before it lands; common ground under both ----------
  {
    const X = ST.objection;
    const gr = asm('ground', root, { title: "Ponto em comum", sub: "um valor que o autor e os céticos compartilham" });
    slab(gr, 18, 0.3, 7, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "O piso" });
    part(gr, box(12, 0.14, 4.4, 0.04), { pal: 'blue', tone: 'lo', name: "Ponto em comum: um valor compartilhado", pos: [X + 0.5, 0.07, 0], mat: shadeMat('blue', { opacity: 0.45 }) });
    const ag = asm('argument', root, { title: "O argumento", sub: "as afirmações do autor, sua posição" });
    for (let i = 0; i < 3; i++) slab(ag, 1.0, 2.6, 2.6, [X - 1.6 + i * 0.02, 1.44, -1.6 + i * 1.6 - 0.0], { pal: 'paper', name: "Uma afirmação (claim) do argumento", ex: [0, 0, (i - 1) * 0.6] });
    person(ag, { pos: [X - 4.6, 0.14, 0], yaw: Math.PI / 2, s: 1.9, name: "O autor" });
    const sk = asm('skeptics', root, { title: "Leitores céticos", sub: "parte do público, com objeções" });
    const sp = pawns(sk, 3, { name: "Um leitor cético" }), skp = [[X + 5, -1.6], [X + 5.6, 0], [X + 5, 1.6]];
    sp.begin(); skp.forEach(([x, z]) => sp.put(x, 0.14, z, 1.2, -Math.PI / 2)); sp.end();
    const ob = asm('objectionA', root, { title: "Uma objeção", sub: "o motivo que um leitor tem para duvidar" });
    const ar = arrow(ob, 'red', { r: 0.09, head: 0.55, headR: 0.26, name: "Uma objeção" });
    const an = asm('answer', root, { title: "Uma resposta", sub: "o autor antecipa a objeção e responde a ela" });
    const sh = M.OBJECTIONS.map(() => block(an, 'blue', "Uma resposta à objeção", { tone: 'hi' }));
    let at = { k: 0, u: 0 };
    labels.push(mark('writer', () => V(X - 4.6, 3.4, 0)), mark('skeptics', () => V(X + 5.3, 2.4, 0)), mark("ponto em comum", () => V(X + 4, -0.5, 2.8), "vec blue"),
      live(() => at.u > 0.08 && at.u < 0.9 ? V(X + 4.4, 3.4, skp[at.k][1]) : null, () => `“${M.OBJECTIONS[at.k]}”`, "vec red"),
      live(() => at.u > 0.45 && at.u < 0.9 ? V(X - 1.0, 4.4, skp[at.k][1]) : null, () => M.ANSWERS[at.k], "vec blue"));
    ups.push(s => {
      at = M.objAt(s);
      const all = M.U(s, 'objection'), out = 1 - smooth(0.96, 1, all), z = skp[at.k][1];
      // the objection flies from its reader toward the argument and stops at the answer
      const f = smooth(0.08, 0.5, at.u), stop = X - 0.2 + 0.4, A = V(X + 4.4, 1.6, z);
      setArrow(ar, A, V(lerp(0.3, stop - A.x, f), 0, 0), ends(at.u, 0.1));
      sh.forEach((m, i) => { const g = i < at.k ? 1 : i === at.k ? smooth(0.3, 0.45, at.u) : 0; m.visible = g * out > 0.01; place(m, X - 0.6, X - 0.2, 0.14, 0.14 + 2.6 * g, skp[i][1] - 0.7, skp[i][1] + 0.7); });
    });
  }

  // ---------- writing questions: four candidates try the gap in a draft; one fits ----------
  {
    const X = ST.fit, W = [2.2, 2.6, 1.8, 2.4], GAP = 2, Wc = [2.6, 1.1, 1.8, 2.1], ORDER = [0, 1, 3, 2];
    const dr = asm('draft', root, { title: "Um rascunho", sub: "frases em ordem, com um lugar a preencher" });
    slab(dr, 16, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "O rascunho" });
    let x = X - (W.reduce((a, b) => a + b, 0) + 0.3 * 3) / 2; const gx = [];
    W.forEach((w, i) => { gx.push(x + w / 2); if (i !== GAP) slab(dr, w, 0.8, 1.2, [x + w / 2, 0.4, -1], { pal: 'paper', name: `Frase ${i + 1}` }); x += w + 0.3; });
    const gp = asm('gap', root, { title: "A diferença", sub: "o propósito e o público decidem o que cabe aqui" });
    slab(gp, W[GAP] + 0.08, 0.06, 1.28, [gx[GAP], 0.03, -1], { pal: 'dark', tone: 'lo', name: "O lugar de uma frase" });
    const cd = asm('cands', root, { title: "Quatro alternativas", sub: "só uma serve ao propósito e ao público" });
    const C = Wc.map((w, i) => ({ w, m: block(cd, i === M.FIT_KEY ? 'blue' : 'paper', `Alternativa (${M.CANDS[i]})`), hx: X - 4.5 + i * 3 }));
    let at = { k: 0, u: 0 };
    labels.push(...C.map((c, i) => live(() => c.m.position.clone().add(V(0, 0.75, 0.7)), () => `(${M.CANDS[i]})`, i === M.FIT_KEY ? "vec blue" : 'tick')));
    ups.push(s => {
      at = M.fitAt(s);
      const out = smooth(0.94, 1, M.U(s, 'fit'));
      C.forEach((c, j) => {
        const k = ORDER.indexOf(j), active = k === at.k, done = j === M.FIT_KEY && k < at.k;
        let t = active ? smooth(0.05, 0.4, at.u) * (j === M.FIT_KEY ? 1 : 1 - smooth(0.6, 0.9, at.u)) : 0;
        if (j === M.FIT_KEY && (active || done)) t = active ? smooth(0.05, 0.4, at.u) : 1;
        t *= 1 - out;
        // tried in the gap: the right one settles in; a wrong one hangs there, too wide or too narrow, and goes back
        const settle = j === M.FIT_KEY ? smooth(0.4, 0.55, active ? at.u : 1) * t : 0;
        const cx = lerp(c.hx, gx[GAP], t), cy = lerp(0, 1.2, t) * (1 - settle), cz = lerp(2.2, -1, t);
        place(c.m, cx - c.w / 2, cx + c.w / 2, cy, cy + 0.8, cz - 0.6, cz + 0.6);
      });
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
