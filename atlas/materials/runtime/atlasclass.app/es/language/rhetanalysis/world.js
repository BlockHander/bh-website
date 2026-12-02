// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// The passage is a long paper strip lying on the table, one grey bar per stretch of a line of text, laid out from the real
// sentences (model.js SEG), so a long sentence really is long. A reader's highlighter, people as paper pawns, the prompt as a
// card, theses as planks, paragraphs as slabs built from blocks. Colour code: red is the writer's choice the page is about
// (the highlighted words, the quotation, the background line, the hinge of a tension); blue is what a choice is for (the
// purpose card, the audience, the threads of commentary that tie a choice to them).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { strip: 0, prompt: 40, situation: 72, thesis: 102, organize: 132, evidence: 166, chain: 196, bands: 228, tension: 260, essay: 290, score: 326, traps: 356 };

const { smooth } = M;
let seed = 1933;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;

// many copies of one small solid (pawns): put(x, y, z, s) between begin() and end()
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
// people as pawns: a body and a head, standing on y
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), HEAD = new THREE.SphereGeometry(0.13, 16, 12);
function pawns(parent, homes, { pal = 'blue', name = "Oyente", o, r } = {}) {
  const b = swarm(parent, BODY, homes.length, { pal, tone: 'lo', name, o, r }), h = swarm(parent, HEAD, homes.length, { pal, tone: 'lo', name, o, r });
  const put = (x, y, z, s = 1) => { b.put(x, y + 0.22 * s, z, s); h.put(x, y + 0.56 * s, z, s); };
  const draw = (lift = () => 0) => { b.begin(); h.begin(); homes.forEach((p, i) => put(p[0], p[1] + lift(i), p[2], p[3] || 1)); b.end(); h.end(); };
  draw();
  return { draw };
}
const crowd = (X, Z, n, cols, sp = 0.8) => Array.from({ length: n }, (_, i) => [X + (i % cols) * sp + (rand() - 0.5) * 0.2, 0, Z + Math.floor(i / cols) * sp + (rand() - 0.5) * 0.2]);
// a block moved and sized every frame
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? fader(pal, opacity) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex } = {}) => part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex });
// a material that fades: its own clone, so fading one thing fades nothing else
function fader(pal, o = 1) { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.depthWrite = o >= 1; m.uniforms.uOpacity.value = o; return m; }
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
// a faded solid that stays put
const ghost = (parent, w, h, d, pos, pal, name, o) => { const m = part(parent, box(w, h, d, 0.04), { pal, name, pos, mat: fader(pal, o) }); m.userData.home = null; return m; };
// a point along the arc from A to B, lifted by h at its middle
const arcAt = (A, B, h, t, out) => out.set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t));
// a thread of commentary: a tube along an arc, drawn out from A to B as t goes 0 → 1
function thread(parent, name, { pal = 'blue', r = 0.045, n = 40 } = {}) {
  const geo = liveTube(n, r, 6), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  return {
    m,
    set(A, B, h, t) {
      m.visible = t > 0.01;
      if (!m.visible) return;
      for (let i = 0; i <= n; i++) arcAt(A, B, h, t * i / n, pts[i]);
      geo.update(pts);
    },
  };
}
// lines of text on a card or slab: grey bars, n rows from (x0, y, z0) going +z (flat) — widths seeded so they look set
function textBars(parent, x0, w, y, z0, n, { dz = 0.32, h = 0.05, d = 0.11, last = 0.6, name = "Texto", tone = 'faint', pal = 'dark' } = {}) {
  for (let i = 0; i < n; i++) {
    const wi = i === n - 1 ? w * last : w * (0.94 + 0.06 * rand());
    part(parent, box(wi, h, d, 0.02), { pal, tone, name, pos: [x0 + wi / 2, y, z0 + i * dz] });
  }
}

// the passage, flat: rows of text from SEG, row 0 farthest from the reader. at(n) → the start of sentence n
const CW = 0.13, DZ = 0.36;
function passageStrip(parent, X, Z, { name = "El pasaje", s = 1, margin = true } = {}) {
  const W = M.CPR * CW * s, D = M.NROWS * DZ * s, x0 = X - W / 2, z0 = Z - D / 2;
  slab(parent, W + 1.4 * s, 0.14, D + 1.2 * s, [X, -0.07, Z], { pal: 'paper', tone: 'lo', name });
  for (const g of M.SEG) {
    const a = x0 + g.c0 * CW * s, b = x0 + (g.c1 + 0.6) * CW * s;
    part(parent, box(b - a, 0.04, 0.12 * s, 0.015), { pal: 'dark', tone: 'faint', name: `${name}, oración ${g.n}`, pos: [(a + b) / 2, 0.02, z0 + (g.row + 0.5) * DZ * s] });
  }
  const segAt = g => ({ a: x0 + g.c0 * CW * s, b: x0 + (g.c1 + 0.6) * CW * s, z: z0 + (g.row + 0.5) * DZ * s });
  const at = n => { const g = segAt(M.segsOf(n)[0]); return V(g.a, 0.05, g.z); };
  const mid = n => { const gs = M.segsOf(n).map(segAt), g = gs[gs.length >> 1]; return V((g.a + g.b) / 2, 0.1, g.z); };
  const labels = margin ? [1, 5, 10, 15, 20, 25, 30, 34].map(n => mark(`${n}`, () => at(n).setX(x0 - 0.35 * s), 'tick')) : [];
  return { W, D, x0, z0, at, mid, segAt, labels };
}
// a highlighter: up to n translucent red bars laid over a sentence, drawn left to right as t goes 0 → 1
function highlighter(parent, strip, { n = 6, name = "Elección resaltada", s = 1 } = {}) {
  const bars = Array.from({ length: n }, () => { const m = part(parent, unitBox, { pal: 'red', tone: 'hi', name, mat: fader('red', 0.55) }); m.userData.home = null; return m; });
  return {
    bars,
    set(sn, t, o = 1) {
      const gs = M.segsOf(sn).map(strip.segAt), L = gs.reduce((a, g) => a + g.b - g.a, 0);
      let left = t * L;
      bars.forEach((m, i) => {
        const g = gs[i], w = g ? Math.min(left, g.b - g.a) : 0;
        if (g) left -= w;
        if (!g || w < 0.02 || o < 0.01) { m.visible = false; return; }
        place(m, g.a - 0.04, g.a + w + 0.04, 0.01, 0.09, g.z - 0.15 * s, g.z + 0.15 * s); setFade(m, 0.55 * o);
      });
    },
  };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener, 3 and the passage: the strip, a choice highlighted, tied by threads to purpose and audience ----------
  {
    const X = ST.strip, pa = asm('passage', root, { title: "El pasaje", sub: `Roosevelt, 4 de marzo de 1933: ${M.WORDS} palabras en ${M.SENT.length} oraciones` });
    const st = passageStrip(pa, X, 0);
    labels.push(...st.labels);
    const ch = asm('choice', root, { title: "Una elección retórica", sub: "lo que hace el autor, resaltado" });
    const hl = highlighter(ch, st);
    const tag = part(ch, box(0.5, 0.5, 0.5, 0.06), { pal: 'red', tone: 'hi', name: "La elección", mat: fader('red') }); tag.userData.home = null;
    const pu = asm('purpose', root, { title: "El propósito", sub: M.PURPOSE });
    const PX = X + st.W / 2 + 4.2;
    slab(pu, 0.5, 0.4, 2.6, [PX, 0.2, -3.2], { pal: 'base', tone: 'lo', name: "El propósito" });
    slab(pu, 0.18, 2.8, 2.4, [PX, 1.8, -3.2], { pal: 'blue', name: "El propósito", ex: [0, 0.6, 0] });
    const au = asm('audience', root, { title: "La audiencia", sub: M.AUDIENCE });
    const homes = crowd(PX - 1.2, 1.4, 15, 5);
    slab(au, 4.6, 0.12, 3.4, [PX + 0.4, -0.06, 2.2], { pal: 'base', tone: 'lo', name: "La audiencia" });
    const people = pawns(au, homes, { name: "Oyente", o: [PX, 0, 2], r: 5 });
    const th = [thread(ch, "Comentario: de la elección al propósito"), thread(ch, "Comentario: de la elección a la audiencia")];
    const PT = V(PX, 3.3, -3.2), AT = V(PX + 0.4, 1.0, 2.2);
    let at = { k: 0, u: 0 };
    const tagAt = () => st.mid(M.CHOICES[at.k].n).add(V(0, 0.9, 0));
    labels.push(mark('purpose', () => V(PX, 3.9, -3.2), "vec blue"), mark('audience', () => V(PX + 0.4, -0.1, 4.4), "vec blue"),
      live(() => at.u > 0.18 && at.u < 0.94 ? tagAt().add(V(0, 0.75, 0)) : null, () => `<b>${M.CHOICES[at.k].name}</b>`, "vec red"),
      live(() => at.u > 0.18 && at.u < 0.94 ? tagAt().add(V(0, 0.25, 0)) : null, () => `sentence ${M.CHOICES[at.k].n}`, 'mark'));
    ups.push(s => {
      at = M.beat(s, 'strip', M.CHOICES.length);
      const u = at.u, c = M.CHOICES[at.k], o = ends(u, 0.08);
      hl.set(c.n, smooth(0.04, 0.3, u), o);
      const T = tagAt(); tag.position.copy(T); tag.position.y = lerp(0.1, T.y, smooth(0.22, 0.4, u)); setFade(tag, smooth(0.2, 0.3, u) * o);
      th[0].set(T, PT, 2.2, smooth(0.38, 0.6, u) * (o > 0.5 ? 1 : 0)); th[1].set(T, AT, 1.6, smooth(0.5, 0.72, u) * (o > 0.5 ? 1 : 0));
      // the listeners stir as the thread reaches them
      const g = smooth(0.7, 0.8, u) * (1 - smooth(0.85, 0.95, u));
      people.draw(i => 0.18 * g * Math.abs(Math.sin(Math.PI * 2 * (u * 3 + i * 0.13))));
    });
  }

  // ---------- Q2 · the prompt: the card, its background line lit; four facts fly from it to the situation board ----------
  {
    const X = ST.prompt;
    const pc = asm('promptcard', root, { title: "El prompt", sub: "redacción fija: solo cambian las partes entre corchetes" });
    slab(pc, 9.6, 0.2, 7.6, [X - 2.6, -0.1, 0], { pal: 'paper', tone: 'lo', name: "El prompt" });
    textBars(pc, X - 6.8, 8.4, 0.03, 0.4, 2, { name: "La tarea: leer, escribir, analizar", last: 0.7 });
    for (let i = 0; i < 5; i++) { part(pc, box(0.16, 0.05, 0.16, 0.02), { pal: 'ink', tone: 'lo', name: "In your response you should do the following", pos: [X - 6.6, 0.03, 1.7 + i * 0.4] }); textBars(pc, X - 6.2, 6.6 - (i % 3) * 0.9, 0.03, 1.7 + i * 0.4, 1, { name: "In your response you should do the following", last: 1 }); }
    ["el autor", "develop / achieve / convey", "el mensaje"].map((n, i) => slab(pc, [1.4, 2.6, 2.0][i], 0.14, 0.34, [X - 6.1 + [0.7, 3.0, 5.6][i], 0.07, 1.04], { pal: 'base', tone: 'mid', name: `Un espacio entre corchetes: ${n}` }));
    const bg = asm('background', root, { title: "La línea de contexto", sub: "la situación retórica, entregada antes del pasaje" });
    slab(bg, 8.8, 0.08, 1.7, [X - 2.6, 0.04, -2.3], { pal: 'red', tone: 'mid', name: "La línea de contexto" });
    textBars(bg, X - 6.6, 8.0, 0.1, -2.85, 4, { pal: 'paper', tone: 'faint', name: "La línea de contexto", last: 0.45 });
    const sb = asm('situationboard', root, { title: "La situación retórica", sub: "lo que te dice la línea de contexto antes de leer" });
    slab(sb, 5.4, 0.2, 7.0, [X + 6.4, -0.1, 0], { pal: 'board', tone: 'lo', name: "La situación retórica" });
    const SL = M.FACTS.map((_, i) => V(X + 6.4, 0.06, -2.4 + i * 1.6));
    SL.forEach((p, i) => slab(sb, 4.2, 0.06, 1.0, [p.x, 0.03, p.z], { pal: 'base', tone: 'faint', name: `Espacio: ${M.FACTS[i].name}` }));
    const cards = M.FACTS.map(f => { const m = part(bg, box(2.2, 0.14, 0.6, 0.04), { pal: 'red', tone: 'hi', name: `Del contexto: ${f.name}`, mat: fader('red') }); m.userData.home = null; return m; });
    const FROM = M.FACTS.map((_, i) => V(X - 5.6 + i * 2.1, 0.2, -2.3));
    let u = 0;
    labels.push(mark('background', () => V(X - 2.6, 0.2, -3.6), "vec red"), mark('task', () => V(X - 2.6, 0.2, 4.4)),
      mark("la situación retórica", () => V(X + 4.0, 0.3, -4.7), 'board'),
      ...M.FACTS.map((f, i) => mark(f.name, () => V(X + 3.6, 0.2, SL[i].z), 'tick')),
      ...M.FACTS.map((f, i) => live(() => { const p = cards[i].position; return cards[i].visible ? V(p.x, p.y + 0.2, p.z - 0.62) : null; }, () => f.val, 'mark')));
    ups.push(s => {
      u = M.U(s, 'prompt');
      M.FACTS.forEach((f, i) => {
        const a = 0.06 + i * 0.16, t = smooth(a, a + 0.14, u), o = smooth(a - 0.04, a, u) * (1 - smooth(0.9, 0.98, u));
        arcAt(FROM[i], V(SL[i].x, 0.16, SL[i].z), 2.6, t, T1); cards[i].position.copy(T1); setFade(cards[i], o);
      });
    });
  }

  // ---------- Q2 · the situation: exigence rises; the writer answers with a message; it reaches the audience for a purpose ----------
  {
    const X = ST.situation;
    const cx = asm('context', root, { title: "El contexto", sub: "tiempo, lugar y ocasión" });
    slab(cx, 16, 0.3, 8, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Contexto: Washington, 4 de marzo de 1933" });
    const wr = asm('writer', root, { title: "El autor", sub: "Roosevelt, al asumir el cargo" });
    slab(wr, 1.8, 1.0, 1.6, [X - 5.2, 0.5, 0], { pal: 'paper', name: "La tribuna de la toma de posesión" });
    pawns(wr, [[X - 5.2, 1.0, 0, 1.5]], { pal: 'paper', name: "El autor", o: [X - 5.2, 1, 0], r: 2 });
    const ex = asm('exigence', root, { title: "La exigencia", sub: "lo que origina el texto, ahora" });
    const crisis = part(ex, box(1, 1, 1, 0.05), { pal: 'red', tone: 'hi', name: "Exigencia: la Depresión", mat: fader('red') }); crisis.userData.home = null;
    const au = asm('crowd', root, { title: "La audiencia", sub: "sus creencias, valores y necesidades" });
    pawns(au, crowd(X + 2.2, -2.0, 24, 6), { name: "Oyente", o: [X + 4, 0, 0], r: 5 });
    const ms = asm('message', root, { title: "El mensaje", sub: "lo que el texto les dice" });
    const sheet = part(ms, box(1.2, 0.08, 0.9, 0.03), { pal: 'paper', tone: 'hi', name: "El mensaje", mat: fader('paper') }); sheet.userData.home = null;
    const pu = asm('aim', root, { title: "El propósito", sub: "lo que el autor espera lograr" });
    const card = part(pu, box(3.6, 0.18, 1.2, 0.04), { pal: 'blue', tone: 'mid', name: "El propósito", mat: fader('blue') }); card.userData.home = null;
    const A = V(X - 5.2, 2.6, 0), B = V(X + 4.2, 1.4, 0.2);
    let u = 0;
    labels.push(mark('writer', () => V(X - 5.2, -0.4, 1.9), 'vec'), mark('audience', () => V(X + 4.2, -0.4, 3.4), "vec blue"),
      mark("contexto: Washington, 4 de marzo de 1933", () => V(X - 7.6, 0.05, 4.4), 'board'),
      live(() => crisis.visible ? V(X - 1.2, crisis.position.y + 0.9, -2.6) : null, () => 'exigence', "vec red"),
      live(() => card.visible ? card.position.clone().add(V(0, 0.55, 0)) : null, () => 'purpose', "vec blue"));
    ups.push(s => {
      u = M.U(s, 'situation');
      const r = smooth(0.02, 0.2, u) * (1 - smooth(0.9, 1, u));
      place(crisis, X - 1.9, X - 0.5, -0.1, -0.1 + 1.2 * r, -3.3, -1.9); setFade(crisis, r);
      const t = smooth(0.26, 0.56, u); arcAt(A, B, 3.2, t, T1); sheet.position.copy(T1); sheet.rotation.y = 2 * Math.PI * t; setFade(sheet, smooth(0.24, 0.28, u) * (1 - smooth(0.6, 0.66, u)));
      const p = smooth(0.6, 0.72, u) * (1 - smooth(0.9, 1, u)); card.position.set(X + 4.2, lerp(1.4, 3.6, p), 0.2); setFade(card, p);
    });
  }

  // ---------- Q2 · rubric row A: three theses drop onto two posts; only the one resting on both stands ----------
  {
    const X = ST.thesis;
    const po = asm('posts', root, { title: "En qué se apoya una tesis", sub: "una elección que hace el autor y el propósito al que sirve" });
    slab(po, 14, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El pasaje" });
    part(po, cyl(0.45, 3.2, 28), { pal: 'red', tone: 'mid', name: "Una elección retórica", pos: [X - 3, 1.6, 0] });
    part(po, cyl(0.45, 3.2, 28), { pal: 'blue', tone: 'mid', name: "Su propósito", pos: [X + 3, 1.6, 0] });
    const tp = asm('thesisplank', root, { title: "Una tesis", sub: "Fila A: un punto" });
    // restatement: short, lands on nothing; summary: rests on the purpose post only and tips; analysis: spans both
    const LEN = [2.2, 3.4, 8.0];
    const planks = LEN.map((L, i) => { const m = part(tp, box(L, 0.4, 1.6, 0.05), { pal: i === 2 ? 'paper' : 'base', tone: 'hi', name: `Tesis: ${M.THESES[i].why}`, mat: fader(i === 2 ? 'paper' : 'base') }); m.userData.home = null; return m; });
    let at = { k: 0, u: 0 };
    labels.push(mark('choice', () => V(X - 3, -0.5, 2.0), "vec red"), mark('purpose', () => V(X + 3, -0.5, 2.0), "vec blue"),
      live(() => V(X, 7.4, 0), () => `${M.THESES[at.k].ok ? "gana el punto" : "sin punto"}: ${M.THESES[at.k].why}`, 'mark'));
    ups.push(s => {
      at = M.beat(s, 'thesis', 3);
      const u = at.u, d = smooth(0.05, 0.4, u), o = smooth(0, 0.05, u) * (1 - smooth(0.9, 1, u));
      planks.forEach((m, i) => { m.visible = i === at.k; });
      const m = planks[at.k], top = 3.4;
      if (at.k === 2) { m.position.set(X, lerp(7, top, d), 0); m.rotation.z = 0; }
      else if (at.k === 0) { const f = smooth(0.4, 0.75, u); m.position.set(X, lerp(7, top, d) - 3.0 * f * f - 0.0, 0); m.rotation.z = 0.3 * f; }
      else { const f = smooth(0.42, 0.78, u); m.position.set(X + 3 - 1.2 + 2.0 * f, lerp(7, top, d) - 3.2 * f * f, 0); m.rotation.z = -1.2 * f; }
      setFade(m, o);
    });
  }

  // ---------- Q2 · organizing: five sections of the passage; three body paragraphs; threads by movement, then by choice ----------
  {
    const X = ST.organize, N = M.SENT.length, L = 12, zOf = n => -L / 2 + (n - 0.5) / N * L;
    const mv = asm('movements', root, { title: "El movimiento del pasaje", sub: M.MOVES.map(m => m.name).join(' → ') });
    M.MOVES.forEach((m, i) => {
      const z0 = zOf(m.a) - 0.5 / N * L + 0.06, z1 = zOf(m.b) + 0.5 / N * L - 0.06;
      slab(mv, 4.4, 0.24, z1 - z0, [X - 5, 0.12, (z0 + z1) / 2], { pal: 'paper', tone: 'lo', name: `Oraciones ${m.a}–${m.b}: ${m.name}` });
      textBars(mv, X - 6.9, 3.8, 0.26, z0 + 0.25, Math.max(1, Math.round((z1 - z0) / 0.36) - 1), { dz: 0.36, name: `Oraciones ${m.a}–${m.b}` });
    });
    const bo = asm('bodies', root, { title: "Tres párrafos de desarrollo", sub: "la línea de razonamiento del ensayo" });
    const BZ = [-3.6, 0, 3.6];
    BZ.forEach((z, i) => slab(bo, 4.0, 0.6, 2.8, [X + 5, 0.3, z], { pal: 'paper', name: `Párrafo de desarrollo ${i + 1}` }));
    BZ.forEach(z => textBars(bo, X + 3.3, 3.4, 0.62, z - 1.0, 6, { dz: 0.36, name: "Párrafo de desarrollo" }));
    const th = M.BODIES.movement.flatMap((b, i) => b.s.map(() => thread(bo, `Párrafo de desarrollo ${i + 1}: cita el pasaje`, { r: 0.04 })));
    let w = 0;
    labels.push(...M.MOVES.map(m => mark(m.name, () => V(X - 7.6, 0.3, (zOf(m.a) + zOf(m.b)) / 2), 'tick')),
      live(() => V(X, 3.6, -6.2), () => w < 0.5 ? "por el movimiento del pasaje" : "por elección", 'board'),
      ...BZ.map((z, i) => live(() => V(X + 7.4, 0.5, z), () => (w < 0.5 ? M.BODIES.movement : M.BODIES.choice)[i].name, 'board')));
    ups.push(s => {
      const u = M.U(s, 'organize'); w = M.orgW(u);
      const grow = smooth(0.02, 0.2, u) * (1 - smooth(0.38, 0.42, u)) + smooth(0.55, 0.7, u) * (1 - smooth(0.92, 0.98, u)) * (u > 0.5 ? 1 : 0);
      let k = 0;
      M.BODIES.movement.forEach((b, i) => b.s.forEach((n, j) => {
        const sn = lerp(n, M.BODIES.choice[i].s[j], w), A = V(X + 3, 0.6, BZ[i] + (j - 1) * 0.6), B = V(X - 2.8, 0.26, zOf(sn));
        th[k++].set(A, B, 1.4, grow);
      }));
    });
  }

  // ---------- Q2 · evidence: a short quotation slides into a sentence and the sentence closes; a long one sits apart ----------
  {
    const X = ST.evidence, WS = [1.0, 0.7, 1.3, 0.9, 1.1, 0.8], GAP = 2.6;
    const se = asm('sentence', root, { title: "Tu oración", sub: "tus palabras llevan la afirmación; la cita queda dentro de ellas" });
    slab(se, 15, 0.24, 6, [X, -0.12, 0], { pal: 'base', tone: 'lo', name: "La página" });
    const words = WS.map((w, i) => block(se, 'paper', i < 3 ? "Tus palabras: la afirmación" : "Tus palabras: el comentario"));
    const em = asm('embed', root, { title: "Una cita corta e integrada", sub: "unas pocas palabras del autor, dentro de tu oración" });
    const quote = part(em, box(GAP - 0.2, 0.7, 0.9, 0.05), { pal: 'red', tone: 'hi', name: `“${M.EMBED.quote}”`, mat: fader('red') }); quote.userData.home = null;
    const bq = asm('blockquote', root, { title: "Una cita soltada", sub: "un pasaje entero, sin nada tuyo alrededor" });
    const big = part(bq, box(4.6, 0.7, 2.6, 0.05), { pal: 'red', tone: 'mid', name: "Una cita larga, soltada", mat: fader('red') }); big.userData.home = null;
    let u = 0;
    labels.push(live(() => quote.visible ? quote.position.clone().add(V(0, 0.8, 0)) : null, () => `“${M.EMBED.quote}”`, "vec red"),
      live(() => big.visible ? big.position.clone().add(V(0, 0.9, 0)) : null, () => "una cita suelta", "vec red"),
      live(() => V(X - 6.8, 0.3, 2.6), () => u < 0.5 ? "integrada: la oración sigue siendo tuya" : "suelta: la oración se detiene", 'board'));
    ups.push(s => {
      u = M.U(s, 'evidence');
      const a = smooth(0.04, 0.2, u), slide = smooth(0.12, 0.3, u), out = smooth(0.42, 0.5, u), b = smooth(0.52, 0.66, u), back = smooth(0.9, 0.98, u);
      // the words part to make room, close round the quotation, then (second half) stop short of a long block quotation
      const gap = GAP * a * (1 - out) + 0.5 * b * (1 - back);
      let x = X - (WS.reduce((p, q) => p + q + 0.12, 0) + gap) / 2;
      WS.forEach((w, i) => { if (i === 3) x += gap; place(words[i], x, x + w, 0, 0.7, -0.45, 0.45); x += w + 0.12; });
      const xq = X - (WS.reduce((p, q) => p + q + 0.12, 0) + gap) / 2 + WS.slice(0, 3).reduce((p, q) => p + q + 0.12, 0) + gap / 2;
      quote.position.set(xq, lerp(3.4, 0.35, slide), 0); setFade(quote, smooth(0.04, 0.1, u) * (1 - out));
      big.position.set(X + 1.0, 0.35, lerp(-6, -2.2, b)); setFade(big, b * (1 - back));
    });
  }

  // ---------- Q2 · commentary: choice → effect → purpose → audience, a thread drawn station to station ----------
  {
    const X = ST.chain, XS = [-6.6, -2.2, 2.2, 6.6].map(d => X + d);
    const base = asm('cchoice', root, { title: M.CHAIN[0].name, sub: M.CHAIN[0].ask });
    slab(base, 18, 0.24, 5, [X, -0.12, 0], { pal: 'base', tone: 'lo', name: "El párrafo" });
    slab(base, 2.6, 0.5, 1.8, [XS[0], 0.25, 0], { pal: 'paper', name: "El pasaje" });
    slab(base, 1.9, 0.12, 0.34, [XS[0], 0.56, 0], { pal: 'red', tone: 'hi', name: "La elección: palabras resaltadas", ex: [0, 0.6, 0] });
    const ef = asm('ceffect', root, { title: M.CHAIN[1].name, sub: M.CHAIN[1].ask });
    slab(ef, 2.0, 1.2, 1.6, [XS[1], 0.6, 0], { pal: 'paper', name: "El efecto" });
    const pu = asm('cpurpose', root, { title: M.CHAIN[2].name, sub: M.CHAIN[2].ask });
    slab(pu, 0.18, 2.6, 2.0, [XS[2], 1.3, 0], { pal: 'blue', name: "El propósito" });
    const au = asm('caudience', root, { title: M.CHAIN[3].name, sub: M.CHAIN[3].ask });
    pawns(au, crowd(XS[3] - 1.0, -0.9, 9, 3), { name: "Oyente", o: [XS[3], 0, 0], r: 3 });
    const TOP = [V(XS[0], 0.7, 0), V(XS[1], 1.3, 0), V(XS[2], 2.7, 0), V(XS[3], 1.0, 0)];
    const CHAIN_AT = u => M.CHAIN[Math.min(3, Math.floor(Math.max(0, u - 0.08) / 0.2))];
    const th = [0, 1, 2].map(i => thread(base, `Comentario: de ${M.CHAIN[i].name} a ${M.CHAIN[i + 1].name}`, { r: 0.06 }));
    let u = 0;
    labels.push(...M.CHAIN.map((c, i) => mark(c.name, () => V(XS[i], -0.4, 2.0), i === 0 ? "vec red" : i > 1 ? "vec blue" : 'vec')),
      live(() => u > 0.04 && u < 0.94 ? V(X, 4.4, 0) : null, () => CHAIN_AT(u).ask, 'mark'));
    ups.push(s => {
      u = M.U(s, 'chain');
      const o = 1 - smooth(0.92, 0.99, u);
      th.forEach((t, i) => t.set(TOP[i], TOP[i + 1], 1.6, smooth(0.14 + i * 0.2, 0.3 + i * 0.2, u) * (o > 0.02 ? 1 : 0)));
    });
  }

  // ---------- Q2 · rubric row B: one paragraph built band by band; the score column fills ----------
  {
    const X = ST.bands, KIND = { r: ['dark', "Replantea la tesis"], s: ['base', "Resumen o afirmación general"], q: ['red', "Cita específica"], e: ['paper', "Explicación"], p: ['blue', "Liga la elección con el propósito"], l: ['blue', "Enlaza con la siguiente afirmación"] };
    const gg = asm('gauge', root, { title: "Fila B", sub: "evidencia y comentario: 0 a 4 puntos" });
    slab(gg, 1.6, 0.3, 1.6, [X - 6, 0.15, 0], { pal: 'base', tone: 'lo', name: "Fila B" });
    const cells = [0, 1, 2, 3].map(i => { const m = part(gg, box(1.1, 0.8, 1.1, 0.05), { pal: 'red', tone: 'mid', name: `Fila B, punto ${i + 1}`, pos: [X - 6, 0.75 + i * 0.95, 0], mat: fader('red') }); m.userData.home = null; return m; });
    [0, 1, 2, 3].forEach(i => ghost(gg, 1.15, 0.85, 1.15, [X - 6, 0.75 + i * 0.95, 0], 'paper', "Un punto vacío", 0.18));
    const pp = asm('para', root, { title: "El párrafo", sub: "de qué está hecho, en cada banda" });
    slab(pp, 11, 0.24, 4.4, [X + 2, -0.12, 0], { pal: 'base', tone: 'lo', name: "El párrafo" });
    const MAXB = 6, blocks = Array.from({ length: MAXB }, () => ({ pal: Object.fromEntries(Object.entries(KIND).map(([k, [pal, name]]) => [k, block(pp, pal, name, { opacity: 0.999 })])) }));
    let at = { k: 0, u: 0 };
    labels.push(mark("Fila B", () => V(X - 6, -0.4, 1.4), "vec red"),
      live(() => V(X - 4.8, 4.6, 0), () => `${M.BANDS[at.k].pts} ${M.BANDS[at.k].pts === 1 ? 'point' : 'points'}`, 'board'),
      live(() => V(X + 2, 3.2, 0), () => [...new Set(M.BANDS[at.k].blocks)].map(k => KIND[k][1].toLowerCase()).join(' · '), 'mark'));
    ups.push(s => {
      at = M.beat(s, 'bands', M.BANDS.length);
      const b = M.BANDS[at.k], o = ends(at.u, 0.05);
      cells.forEach((m, i) => setFade(m, i < b.pts ? o : 0));
      // blocks lay left to right; each new one drops in
      let x = X + 2 - 5.0;
      blocks.forEach((bl, i) => {
        const kind = b.blocks[i], w = kind === 'q' ? 0.9 : kind === 'l' ? 1.6 : kind === 'p' ? 1.4 : 1.7;
        for (const [k, m] of Object.entries(bl.pal)) {
          if (k !== kind) { m.visible = false; continue; }
          const d = smooth(0.04 + i * 0.07, 0.16 + i * 0.07, at.u), y = lerp(3, 0, d);
          place(m, x, x + w, y, y + (k === 'l' ? 0.35 : 0.8), -0.7, 0.7); setFade(m, d * o);
        }
        if (kind) x += w + 0.15;
      });
    });
  }

  // ---------- Q2 · rubric row C: candor against hope on a beam, balanced on one hinge ----------
  {
    const X = ST.tension;
    const fu = asm('fulcrum', root, { title: "La bisagra", sub: `“${M.TENSION.hinge}”: la crisis es humana, así que se puede arreglar` });
    slab(fu, 12, 0.24, 5, [X, -0.12, 0], { pal: 'base', tone: 'lo', name: "El pasaje" });
    part(fu, new THREE.ConeGeometry(0.9, 2.2, 4), { pal: 'red', tone: 'mid', name: "La bisagra: no es un fracaso de sustancia", pos: [X, 1.1, 0] });
    const bm = asm('beam', root, { title: "La tensión", sub: "honestidad sobre la crisis y tranquilización" });
    const ca = asm('candor', root, { title: "Franqueza", sub: `“${M.TENSION.candor}”` });
    const ho = asm('confidence', root, { title: "Confianza", sub: `“${M.TENSION.hope}”` });
    // the beam and its two weights tip together: a pivot in each assembly, turned as one
    const piv = [bm, ca, ho].map(g => { const p = new THREE.Group(); p.position.set(X, 2.3, 0); g.add(p); return p; });
    part(piv[0], box(9.6, 0.24, 0.8, 0.04), { pal: 'paper', name: "El balancín" }).userData.home = null;
    const wl = part(piv[1], box(2.0, 1.4, 1.6, 0.05), { pal: 'dark', tone: 'mid', name: "Franqueza: las duras realidades", pos: [-3.8, 0.82, 0] }); wl.userData.home = null;
    const wr = part(piv[2], box(2.0, 1.4, 1.6, 0.05), { pal: 'blue', tone: 'mid', name: "Confianza: el miedo mismo", pos: [3.8, 0.82, 0] }); wr.userData.home = null;
    labels.push(mark('candor', () => wl.getWorldPosition(V()).add(V(0, 1.1, 0)), 'vec'), mark('confidence', () => wr.getWorldPosition(V()).add(V(0, 1.1, 0)), "vec blue"),
      mark("“no failure of substance”", () => V(X, -0.5, 2.1), "vec red"));
    ups.push(s => { const t = M.tilt(M.U(s, 'tension')); piv.forEach(p => { p.rotation.z = t; }); });
  }

  // ---------- Q2 · the sample essay: five slabs; each body paragraph's threads reach the sentences it quotes ----------
  {
    const X = ST.essay, sc = 0.62;
    const es = asm('essaystrip', root, { title: "El pasaje", sub: "toda cita del ensayo viene de aquí" });
    const st = passageStrip(es, X - 6, 0, { s: sc, name: "El pasaje", margin: false });
    const KEYS = ['intro', 'b1', 'b2', 'b3', 'concl'], NAMES = ["Introducción", "Desarrollo 1: franqueza", "Desarrollo 2: culpa", "Desarrollo 3: restauración", "Conclusión"];
    const fr = asm('frame', root, { title: "Introducción y conclusión", sub: "situar el pasaje; luego decir por qué importan sus elecciones" });
    const bo = asm('body', root, { title: "Párrafos de desarrollo", sub: "un paso de la línea de razonamiento cada uno" });
    const PZ = [-4.6, -2.3, 0, 2.3, 4.6];
    const slabs = M.ESSAY.map((p, i) => { const g = i === 0 || i === 4 ? fr : bo, h = [1.4, 2.0, 2.0, 2.0, 1.2][i]; const m = slab(g, 5.0, 0.4, h * 0.95, [X + 5, 0.2, PZ[i]], { pal: 'paper', name: NAMES[i] }); textBars(g, X + 2.8, 4.4, 0.42, PZ[i] - h * 0.42, Math.round(h / 0.36), { dz: 0.32, name: NAMES[i] }); return m; });
    const MAXT = Math.max(...M.ESSAY.map(p => p.s.length));
    const th = Array.from({ length: MAXT }, () => thread(bo, "Una cita: del párrafo al pasaje", { r: 0.035 }));
    const hl = Array.from({ length: MAXT }, () => highlighter(es, st, { n: 6, s: sc }));
    let at = { k: 0, u: 0 };
    labels.push(...NAMES.map((n, i) => mark(n, () => V(X + 7.9, 0.4, PZ[i]), 'board')),
      live(() => V(X - 6, 0.2, -st.D / 2 - 1.2), () => (M.ESSAY[at.k].s.length > 1 ? `${M.ESSAY[at.k].s.length} citas de las oraciones ${M.ESSAY[at.k].s.join(', ')}` : `1 cita de la oración ${M.ESSAY[at.k].s[0]}`), 'mark'));
    ups.push(s => {
      at = M.beat(s, 'essay', KEYS.length);
      const p = M.ESSAY[at.k], o = ends(at.u, 0.08), A = V(X + 2.5, 0.42, PZ[at.k]);
      slabs.forEach((m, i) => { m.position.y = 0.2 + 0.25 * (i === at.k ? o : 0); });
      th.forEach((t, j) => { const n = p.s[j]; if (n == null) { t.set(A, A, 0, 0); hl[j].set(1, 0, 0); return; }
        const g = smooth(0.1 + j * 0.06, 0.4 + j * 0.06, at.u) * (o > 0.3 ? 1 : 0); t.set(A, st.mid(n), 1.8, g); hl[j].set(n, smooth(0.35, 0.55, at.u), o); });
    });
  }

  // ---------- Q2 · scoring the sample: six points drop into their rows ----------
  {
    const X = ST.score;
    const RZ = [-2.6, 0, 2.6], rows = M.ROWS.map((r, i) => asm(`row${r.key}`, root, { title: `Fila ${r.key}: ${r.name}`, sub: r.max > 1 ? `0 a ${r.max} puntos` : `0 a ${r.max} punto` }));
    slab(rows[1], 14, 0.24, 8.6, [X + 0.4, -0.12, 0], { pal: 'board', tone: 'lo', name: "La rúbrica" });
    const pts = [];
    M.ROWS.forEach((r, i) => { for (let j = 0; j < r.max; j++) {
      ghost(rows[i], 1.25, 0.3, 1.25, [X - 0.6 + j * 1.6, 0.15, RZ[i]], 'paper', `Fila ${r.key}: un punto`, 0.25);
      const m = part(rows[i], box(1.1, 0.8, 1.1, 0.06), { pal: r.key === 'B' ? 'red' : 'blue', tone: 'mid', name: `Fila ${r.key}: un punto ganado`, mat: fader(r.key === 'B' ? 'red' : 'blue') }); m.userData.home = null;
      pts.push({ m, x: X - 0.6 + j * 1.6, z: RZ[i] });
    } });
    let u = 0;
    labels.push(...M.ROWS.map((r, i) => mark(`Fila ${r.key}`, () => V(X - 5.4, 0.3, RZ[i]), 'board')), ...M.ROWS.map((r, i) => mark(r.name.toLowerCase(), () => V(X - 3.6, 0.3, RZ[i] + 0.75), 'tick')),
      live(() => V(X + 6.2, 0.3, 0), () => `${Math.min(M.TOTAL, Math.floor(smooth(0.05, 0.75, u) * 6.999))} of ${M.EXAM.points}`, "vec red"));
    ups.push(s => {
      u = M.U(s, 'score');
      pts.forEach((p, i) => { const a = 0.05 + i * 0.11, d = smooth(a, a + 0.1, u), o = d * (1 - smooth(0.9, 0.98, u)); p.m.position.set(p.x, lerp(5, 0.55, d), p.z); setFade(p.m, o); });
    });
  }

  // ---------- Q2 · common traps: a line of stepping stones to the thesis; one at a time a trap stone sinks ----------
  {
    const X = ST.traps, N = M.TRAPS.length;
    const pa = asm('path', root, { title: "La línea de razonamiento", sub: "del pasaje a la tesis, una afirmación a la vez" });
    slab(pa, 16, 0.24, 4, [X, -0.12, 0], { pal: 'base', tone: 'lo', name: "El ensayo" });
    slab(pa, 1.8, 0.8, 2.2, [X - 7, 0.4, 0], { pal: 'paper', name: "El pasaje" });
    slab(pa, 1.8, 1.6, 2.2, [X + 7, 0.8, 0], { pal: 'paper', name: "La tesis" });
    const tr = asm('trap', root, { title: "Una trampa", sub: "un paso que parece análisis y no lo es" });
    const SX = Array.from({ length: N }, (_, i) => X - 4.8 + i * 2.4);
    const stones = SX.map((x, i) => { const m = part(tr, cyl(0.8, 0.5, 28), { pal: 'paper', tone: 'mid', name: `Trampa: ${M.TRAPS[i].name}`, mat: fader('paper') }); m.position.set(x, 0.25, 0); m.userData.home = null; return m; });
    const reds = SX.map((x, i) => { const m = part(tr, cyl(0.82, 0.52, 28), { pal: 'red', tone: 'hi', name: `Trampa: ${M.TRAPS[i].name}`, mat: fader('red') }); m.userData.home = null; return m; });
    let at = { k: 0, u: 0 };
    labels.push(mark('passage', () => V(X - 7, -0.4, 1.8), 'vec'), mark('thesis', () => V(X + 7, -0.4, 1.8), 'vec'),
      live(() => V(SX[at.k], 1.4, 0), () => `<b>${M.TRAPS[at.k].name}</b>`, "vec red"));
    ups.push(s => {
      at = M.beat(s, 'traps', N);
      const u = at.u, sink = smooth(0.2, 0.5, u) * (1 - smooth(0.85, 1, u));
      stones.forEach((m, i) => { m.position.y = 0.25; setFade(m, i === at.k ? 1 - smooth(0.1, 0.2, u) * (1 - smooth(0.88, 0.98, u)) : 1); });
      reds.forEach((m, i) => { m.position.set(SX[i], 0.25 - 0.32 * sink, 0); m.rotation.z = 0.45 * sink; setFade(m, i === at.k ? smooth(0.1, 0.2, u) * (1 - smooth(0.88, 0.98, u)) : 0); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
