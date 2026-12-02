// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// A passage is a leaf whose bars are its real lines; tellers, characters and readers are pawns; a point of view is a
// translucent cone of sight, and what a narrator knows of a mind is a window (a glassy shell) around that head.
// Colour code: red is the narrator or speaker and what comes from them (their cone, their words, their claim, the
// line being read); blue is the second thing: the one they speak to or about, the other voice, the younger self,
// what the telling itself shows. Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, rod, setRod } from '../kit.js';
import { leaf, swarm, pawn, slab, block, place, fader, setFade, arcAt, ends, lerp, mark, live, TOKEN, smooth } from '../text.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { cones: 0, voice: 34, speaker: 64, distance: 96, stream: 128, dial: 160, diction: 190, syntax: 220, omit: 252, gap: 284, voices: 314, shift: 346 };

const TAU = 2 * Math.PI, S = 1.6;   // pawns stand at 1.6 times the kit's size, so a face reads at a scene's distance
const T1 = V(), T2 = V(), T3 = V(), Q = new THREE.Quaternion(), DOWN = V(0, -1, 0);
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), HEAD = new THREE.SphereGeometry(0.13, 16, 12);
const HEAD_Y = 0.56 * S;
// a pawn whose own material can fade (a character the narrator cannot see)
function figure(parent, name, pal = 'paper') {
  const g = new THREE.Group(); g.scale.setScalar(S); parent.add(g);
  const solid = shadeMat(pal), ghost = shadeMat('dark', { opacity: 0.3 });
  const ps = [part(g, BODY, { pal, name, pos: [0, 0.22, 0] }), part(g, HEAD, { pal, name, pos: [0, 0.56, 0] })];
  ps.forEach(p => { p.userData.home = null; });
  // out of the narrator's sight: grey, see-through, its ink faint
  g.fade = out => ps.forEach(p => { p.material = out ? ghost : solid; p.userData.tone = p.userData.baseTone = out ? TONE.faint : TONE.mid; });
  return g;
}
const stand = (parent, name, pal, pos, s = S) => pawn(parent, { pal, name, pos, s });
// the head of a pawn standing at p
const headOf = (p, out = V()) => out.set(p.x, p.y + HEAD_Y, p.z);
// a leaf's bar i in world space: its left end, its right end, and how long it is
function barEnds(L, i, out0, out1) {
  const b = L.bars[i]; if (!b) return null;
  L.group.localToWorld(out0.set(b.position.x - b.userData.L / 2, b.position.y, 0.14));
  L.group.localToWorld(out1.set(b.position.x + b.userData.L / 2, b.position.y, 0.14));
  return b.userData.L;
}
// mark exactly the listed rows of a leaf in their colours, clearing the rest
const paint = (L, colour) => L.bars.forEach((b, i) => b && L.mark(i, colour(i) || 'paper'));
// a translucent open cone with its apex at the origin, opening along −y; aimed with aimCone
const CONE = new THREE.ConeGeometry(1, 1, 48, 1, true).translate(0, -0.5, 0);
function aimCone(m, apex, dir, len, r) { m.position.copy(apex); m.quaternion.setFromUnitVectors(DOWN, T3.copy(dir).normalize()); m.scale.set(r, len, r); }

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let LOOK = {};

  // ---------- opener, 4.A, 4.B: point of view as a cone of sight; what the narrator knows as windows into heads ----------
  {
    const X = ST.cones, R = 4.4;
    const st = asm('stage', root, { title: "El mundo de la historia", sub: "donde están los personajes y ocurren los sucesos" });
    part(st, cyl(R, 0.24, 64), { pal: 'base', tone: 'lo', name: "El mundo de la historia", pos: [X, -0.12, 0] });
    const cast = asm('cast', root, { title: "Los personajes", sub: "las personas de las que habla el narrador" });
    const HOME = [[0.9, 0.5], [-0.6, -1.7], [2.5, -1.2], [-3.1, -0.4], [1.3, 2.6]];
    const people = HOME.map((_, i) => figure(cast, i ? "Un personaje" : "El personaje con quien viaja el narrador"));
    const nr = asm('narrator', root, { title: "El narrador", sub: "la voz que cuenta la historia" });
    const teller = figure(nr, "El narrador", 'red');
    const cv = asm('cone', root, { title: "Punto de vista", sub: "la posición desde la que se cuenta la historia y lo que se puede ver desde ahí" });
    const coneMat = shadeMat('red', { opacity: 0.13 }); coneMat.side = THREE.DoubleSide;
    const cone = part(cv, CONE, { pal: 'red', tone: 'lo', name: "Punto de vista", mat: coneMat }); cone.userData.home = null;
    const mn = asm('minds', root, { title: "Ventanas a las mentes", sub: "de quién puede informar el narrador los pensamientos y sentimientos" });
    const SHELL = new THREE.SphereGeometry(0.34, 20, 14);
    const shells = [...people, teller].map(() => { const m = part(mn, SHELL, { pal: 'red', tone: 'lo', name: "Una mente en la que el narrador puede ver", mat: fader('red', 0) }); m.userData.home = null; return m; });
    // each mode: where the narrator is, which way it looks, how far its cone reaches and how wide
    const C0 = V(X + HOME[0][0], 0, HOME[0][1]);
    const POSE = {
      fp: { at: V(X - 2.7, 0, 2.2), dir: V(0.9, -0.08, -0.5), len: 6, r: 2.3 },
      lim: { at: V(C0.x - 1.1, 1.4, C0.z + 1.3), dir: V(0.55, -0.45, -0.7), len: 6.6, r: 2.6 },
      obs: { at: V(X + R + 1.2, 1.4, 3.4), dir: V(-R - 1.2, -1.4, -3.4), len: 7.8, r: 3.2 },
      omni: { at: V(X, 7.4, -0.2), dir: V(0, -1, 0), len: 7.2, r: 4.6 },
    };
    const where = HOME.map(() => V()), np = V(), dir = V(), apex = V();
    let w = {}, top = 'fp';
    labels.push(live(() => V(X - R - 3.2, 7.6, 0), () => M.MODES.find(m => m.key === top).name, 'board'),
      live(() => headOf(np, T1).add(V(0, 1.1, 0)), () => 'narrator', "vec red"),
      live(() => w.lim > 0.5 ? T2.copy(where[0]).add(V(0.4, -0.9, 1.6)) : null, () => "el personaje con quien viaja", 'mark'),
      live(() => w.fp > 0.5 ? V(X, -1.1, R + 1.2) : null, () => "gris: fuera de la vista del narrador", 'mark'),
      live(() => w.omni > 0.5 ? V(X, -1.1, R + 1.2) : null, () => "todas las mentes abiertas", 'mark'),
      live(() => w.obs > 0.5 ? V(X, -1.1, R + 1.2) : null, () => "ninguna mente abierta: solo lo que se ve y se oye", 'mark'));
    ups.push((s, look) => {
      const c = M.clk(s, 'cones'), u = M.U(s, 'cones');
      // the opener cycles all four modes; a page can hold one (fp, lim) or cycle the third person's range (third)
      const all = M.modeW(u, M.CYCLE_ALL), third = M.modeW(u, M.CYCLE_3RD), fix = (look.fp || 0) + (look.lim || 0) + (look.third || 0), rest = Math.max(1 - fix, 0);
      w = {}; for (const m of M.MODES) w[m.key] = rest * all[m.key] + (look.third || 0) * third[m.key] + (m.key === 'fp' ? look.fp || 0 : 0) + (m.key === 'lim' ? look.lim || 0 : 0);
      top = M.MODES.reduce((a, m) => w[m.key] > w[a] ? m.key : a, 'fp');
      HOME.forEach(([x, z], i) => where[i].set(X + x + 0.25 * Math.sin(TAU * (c / M.RUN.cones) * (i % 3 + 1) + i), 0, z + 0.25 * Math.cos(TAU * (c / M.RUN.cones) * 2 + i * 1.7)));
      // the limited narrator rides with the first character, wherever it wanders
      np.set(0, 0, 0); dir.set(0, 0, 0); let len = 0, r = 0;
      for (const m of M.MODES) {
        const p = POSE[m.key], k = w[m.key]; if (!k) continue;
        np.addScaledVector(m.key === 'lim' ? T1.copy(p.at).add(where[0]).sub(C0) : p.at, k); dir.addScaledVector(T2.copy(p.dir).normalize(), k); len += k * p.len; r += k * p.r;
      }
      teller.position.copy(np); headOf(np, apex); aimCone(cone, apex, dir, len, r);
      dir.normalize();
      people.forEach((g, i) => {
        g.position.copy(where[i]);
        // a first-person narrator sees only what lies in its cone; the rest it cannot report
        headOf(where[i], T1).sub(apex); const inside = T1.dot(dir) / T1.length() > Math.cos(Math.atan2(r, len)) ? 1 : 0;
        g.fade(w.fp * (1 - inside) > 0.5);
        headOf(where[i], shells[i].position); setFade(shells[i], 0.42 * (w.omni + (i === 0 ? w.lim : 0)));
      });
      headOf(np, shells[HOME.length].position); setFade(shells[HOME.length], 0.42 * w.fp);
    });
  }

  // ---------- 4.A the narrator is not the author: Poe writes the page; his narrator speaks it to “you” ----------
  {
    const X = ST.voice, lines = M.wrap(M.POE.paras);
    slab(root, 15, 0.3, 7, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "La página" });
    const pg = asm('page', root, { title: "El texto", sub: "“The Tell-Tale Heart,” su primer párrafo, verso por verso" });
    const L = leaf(pg, M.lens(lines), { pos: [X + 0.2, 0.15, -0.8], width: 5.4, gap: 0.42, name: "El texto", lineName: i => `Verso ${i + 1}: ${lines[i]}` });
    const au = asm('author', root, { title: "El autor", sub: "Edgar Allan Poe, quien escribió el cuento (1843)" });
    stand(au, "Edgar Allan Poe, el autor", 'dark', [X - 5.6, 0, -2.6]);
    const pen = rod(au, { pal: 'dark', tone: 'lo', name: "El autor escribe la página", r: 0.03 });
    setRod(pen, V(X - 5.4, 0.9 * S * 0.7, -2.5), V(X - 2.6, 2.4, -0.8));
    const nv = asm('teller', root, { title: "El narrador", sub: "un personaje que Poe inventó, que insiste en que no está loco" });
    const nPos = V(X - 4.4, 0, 1.6); stand(nv, "El narrador", 'red', nPos.toArray());
    const ls = asm('listener', root, { title: "El oyente", sub: "el “you” a quien habla el narrador" });
    const rPos = V(X + 4.6, 0, 1.8); stand(ls, "El oyente", 'blue', rPos.toArray());
    const words = swarm(nv, TOKEN, 6, { pal: 'red', tone: 'hi', name: "Las palabras del narrador", o: [X, 2, 1] });
    const A = headOf(nPos, V()).add(V(0.3, 0.1, 0)), B = headOf(rPos, V()).add(V(-0.3, 0.1, 0));
    let line = 0;
    labels.push(mark("Poe, el autor", () => V(X - 5.6, 1.9, -2.6), 'mark'), mark("el narrador", () => V(X - 4.4, -0.35, 2.6), "vec red"),
      mark('“you”', () => V(X + 4.6, -0.35, 2.8), "vec blue"),
      live(() => V(X - 1.6, 4.8, 1.2), () => `“${lines[line]}”`, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'voice');
      line = Math.min(Math.floor(smooth(0.02, 0.92, u) * lines.length), lines.length - 1);
      paint(L, i => i === line ? 'red' : null);
      words.begin();
      for (let i = 0; i < 6; i++) { const t = M.frac(u * 4 + i / 6); words.put(...arcAt(A, B, 0.5, 1.4, t, T1).toArray(), smooth(0, 0.08, t) * (1 - smooth(0.92, 1, t))); }
      words.end();
    });
  }

  // ---------- 4.A the speaker of a poem: reading “The Man He Killed”, the eye stalls at every dash ----------
  {
    const X = ST.speaker, P = M.HARDY_MAN;
    slab(root, 13, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "La página" });
    const pm = asm('poem', root, { title: "El poema", sub: "“The Man He Killed,” las cinco estrofas, una barra por verso" });
    const L = leaf(pm, M.poemLens(P), { pos: [X - 0.6, 0.15, -0.6], width: 4.6, gap: 0.3, name: "El poema", lineName: i => "Un verso del poema" });
    const sp = asm('speaker', root, { title: "El hablante", sub: "un obrero de regreso de una guerra, que habla en una posada" });
    stand(sp, "El hablante", 'red', [X + 3.8, 0, 1.4]);
    const pt = asm('poet', root, { title: "El poeta", sub: "Thomas Hardy, quien escribió las palabras del hablante (1902)" });
    stand(pt, "Thomas Hardy, el poeta", 'dark', [X - 4.8, 0, -1.8]);
    const eye = asm('eye', root, { title: "El ojo lector", sub: "un pulso por verso, y uno más en cada raya" });
    const cur = part(eye, TOKEN, { pal: 'red', tone: 'hi', name: "El ojo lector" }); cur.userData.home = null;
    const STZ = [8, 9, 10, 11].map(i => M.poemRow(P, i));   // the third stanza, where he stumbles over his reason
    let at = { i: 0, t: 0 };
    const e0 = V(), e1 = V();
    labels.push(mark("Hardy, el poeta", () => V(X - 4.8, -0.35, -1.8), 'mark'), mark("el hablante", () => V(X + 3.8, -0.35, 2.4), "vec red"),
      mark("“I shot him dead because—”", () => { barEnds(L, STZ[0], e0, e1); return V(e1.x + 3.6, e1.y, e1.z); }, "vec blue"));
    ups.push(s => {
      at = M.manAt(M.U(s, 'speaker'));
      const row = M.poemRow(P, at.i);
      paint(L, i => i === row ? 'red' : STZ.includes(i) ? 'blue' : null);
      const len = barEnds(L, row, e0, e1);
      cur.position.copy(e0).lerp(e1, at.t).add(V(0, 0.16, 0.12)); cur.visible = !!len;
    });
  }

  // ---------- 4.A and 4.B narrative distance: a slider pulls the narrator away from the event; a reader addressed ----------
  {
    const X = ST.distance, X0 = X - 5.4, X1 = X + 7.6;
    const tr = asm('track', root, { title: "Distancia narrativa", sub: "qué tan lejos está el narrador de los hechos: en el tiempo, en el lugar, en el sentimiento" });
    slab(tr, 16, 0.3, 4.4, [X + 1, -0.15, 0], { pal: 'base', tone: 'lo', name: "Distancia narrativa" });
    slab(tr, X1 - X0 + 1.2, 0.12, 0.5, [(X0 + X1) / 2 + 0.6, 0.06, 1.4], { pal: 'paper', tone: 'mid', name: "El riel del control deslizante" });
    const ev = asm('event', root, { title: "El evento", sub: "lo que pasó: el yo más joven en medio de ello" });
    part(ev, cyl(1.8, 0.2, 48), { pal: 'paper', tone: 'mid', name: "El evento", pos: [X0, 0.1, 0] });
    stand(ev, "El yo más joven", 'blue', [X0 - 0.3, 0.2, -0.2]);
    const CUBE = new THREE.BoxGeometry(0.22, 0.22, 0.22), dets = swarm(ev, CUBE, M.DETAILS, { pal: 'paper', tone: 'mid', name: "Un detalle", o: [X0, 0.3, 0] });
    let seed = 1914; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const DP = Array.from({ length: M.DETAILS }, (_, i) => { const a = TAU * i / M.DETAILS + rand(), r = 0.8 + 0.8 * rand(); return [X0 + r * Math.cos(a), 0.31, r * Math.sin(a)]; });
    const nr = asm('teller2', root, { title: "El narrador", sub: "el yo que lo cuenta, ahora" });
    const me = pawn(nr, { pal: 'red', name: "El narrador", pos: [X0, 0.12, 1.4], s: S }); me.userData.home = null; me.children.forEach(c => { c.userData.home = null; });
    const knob = block(nr, 'red', "El control deslizante");
    const sight = rod(nr, { pal: 'red', tone: 'mid', name: "Lo que el narrador mira hacia atrás", r: 0.025 });
    const rd = asm('reader', root, { title: "El lector", sub: "“Reader, I married him”: el narrador se vuelve hacia ti" });
    const reader = pawn(rd, { pal: 'paper', name: "El lector", pos: [X + 4.2, 0, 3.6], s: S }); reader.userData.home = null;
    const msg = swarm(rd, TOKEN, 5, { pal: 'red', tone: 'hi', name: "El narrador se dirige al lector", o: [X1, 1.5, 2.5] });
    let d = 0, rv = 0;
    labels.push(...M.DIST.map(p => mark(p.name, () => V(lerp(X0 + 1.6, X1, p.at), -0.3, 2.6), 'tick')),
      mark("el yo más joven", () => V(X0 - 0.3, 2.5, -0.2), "vec blue"),
      live(() => T1.set(me.position.x, 2.3, 1.4), () => 'narrator', "vec red"),
      live(() => d > 0.7 && rv < 0.5 ? V(me.position.x - 4.2, 3.4, 1.4) : null, () => "“my foolish blood”: un juicio que solo la distancia permite", 'mark'),
      live(() => d < 0.25 && rv < 0.5 ? V(X0 + 0.6, 2.6, 0) : null, () => "cerca: cada detalle, sin visión retrospectiva", 'mark'),
      live(() => rv > 0.5 ? V(X + 2.6, 4.4, 3.6) : null, () => "“Reader, I married him.”", 'mark'));
    ups.push((s, look) => {
      const u = M.U(s, 'distance'); rv = look.reader || 0;
      d = lerp(M.distU(u), 1, rv);
      const x = lerp(X0 + 1.6, X1, d);
      me.position.set(x, 0.12, 1.4); place(knob, x - 0.35, x + 0.35, 0.12, 0.2, 1.1, 1.7);
      setRod(sight, T1.set(x, HEAD_Y + 0.12, 1.3), T2.set(X0, 0.6, 0));
      dets.begin(); const n = Math.round(M.DETAILS * (1 - 0.85 * d)); DP.forEach((p, i) => dets.put(p[0], p[1], p[2], i < n ? 1 : 0)); dets.end();
      reader.scale.setScalar(S * Math.max(rv, 1e-3)); reader.visible = rv > 0.02;
      const A = T1.set(x + 0.2, HEAD_Y + 0.2, 1.4), B = T2.set(X + 4.2, HEAD_Y + 0.2, 3.6);
      msg.begin(); for (let i = 0; i < 5; i++) { const t = M.frac(u * 4 + i / 5); msg.put(...arcAt(A, B, 1.2, 0.5, t, T3).toArray(), rv * smooth(0, 0.1, t) * (1 - smooth(0.9, 1, t))); } msg.end();
    });
  }

  // ---------- 4.B stream of consciousness: the thought runs on, out to memories and back; the narrator’s tag joins it ----------
  {
    const X = ST.stream;
    slab(root, 15, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "La mañana" });
    const ch = asm('clarissa', root, { title: "Clarissa Dalloway", sub: "cuyos pensamientos sigue la narración" });
    stand(ch, "Clarissa Dalloway", 'blue', [X - 5.4, 0, 0.6]);
    const PTS = [[-5.4, 1.15, 0.6], [-4.6, 2.2, 0.9], [-3.4, 3.2, 0.6], [-2.4, 4.2, -0.2], [-1.2, 3.4, 0.6], [0.2, 2.4, 1.1], [1.6, 3.5, 0.5], [2.8, 4.5, -0.3], [4.0, 3.4, 0.5], [5.2, 2.4, 1.0], [6.4, 2.2, 0.8]].map(([x, y, z]) => V(X + x, y, z));
    const path = new THREE.CatmullRomCurve3(PTS, false, 'centripetal');
    const sm = asm('stream', root, { title: "El flujo de pensamiento", sub: "un solo recorrido continuo, de la mañana a Bourton, a Peter Walsh y de vuelta" });
    part(sm, new THREE.TubeGeometry(path, 200, 0.06, 10), { pal: 'blue', tone: 'mid', name: "El flujo de pensamiento" });
    const beads = swarm(sm, TOKEN, 24, { pal: 'blue', tone: 'hi', name: "Un pensamiento", o: [X, 3, 0] });
    const mem = asm('memories', root, { title: "Recuerdos", sub: "adonde el pensamiento va por sí solo: Bourton a los 18 años, Peter Walsh" });
    slab(mem, 1.6, 1, 1, [X - 2.4, 5.4, -0.8], { name: "Bourton, a los 18 años" });
    slab(mem, 1.6, 1, 1, [X + 2.8, 5.7, -0.9], { name: "Peter Walsh" });
    const nt = asm('tag', root, { title: "La etiqueta del narrador", sub: "“thought Clarissa Dalloway”: el narrador, casi fuera de vista" });
    const NP = V(X - 6.2, 4.2, -1.2); stand(nt, "El narrador", 'red', NP.toArray(), S * 0.8);
    const JOIN = path.getPointAt(0.1), tagA = V(NP.x + 0.2, NP.y + 0.8, NP.z);
    const tagPath = new THREE.CatmullRomCurve3([tagA, V(NP.x + 0.9, NP.y + 0.6, -0.4), JOIN]);
    part(nt, new THREE.TubeGeometry(tagPath, 40, 0.04, 8), { pal: 'red', tone: 'mid', name: "La etiqueta del narrador" });
    const tagBeads = swarm(nt, TOKEN, 4, { pal: 'red', tone: 'hi', name: "La etiqueta", o: [X - 6, 4, 0] });
    labels.push(mark("Clarissa", () => V(X - 5.4, -0.35, 1.8), "vec blue"), mark('narrator', () => V(NP.x - 0.6, NP.y - 0.6, NP.z + 0.6), "vec red"),
      ...M.STREAM.map((p, i) => mark(p.text, () => i === 1 ? V(X - 2.4, 6.3, -0.8) : i === 2 ? V(X + 2.8, 6.6, -0.9) : i === 0 ? path.getPointAt(p.at).add(V(2.4, -0.3, 0.4)) : path.getPointAt(p.at).add(V(0.9, -1.0, 0.4)), 'mark')),
      mark("“thought Clarissa Dalloway”", () => V(NP.x + 0.4, NP.y + 1.6, NP.z), 'mark'));
    ups.push(s => {
      const u = M.U(s, 'stream');
      beads.begin(); for (let i = 0; i < 24; i++) { const t = M.frac(u * 2 + i / 24); beads.put(...path.getPointAt(t, T1).toArray(), 0.8 * smooth(0, 0.03, t) * (1 - smooth(0.97, 1, t))); } beads.end();
      tagBeads.begin(); for (let i = 0; i < 4; i++) { const t = M.frac(u * 3 + i / 4); tagBeads.put(...tagPath.getPointAt(t, T1).toArray(), 0.7 * smooth(0, 0.1, t) * (1 - smooth(0.85, 1, t))); } tagBeads.end();
    });
  }

  // ---------- 4.C tone: marked words travel from the passage and push a dial ----------
  {
    const X = ST.dial, lines = M.wrap(M.PRIDE.paras), CEN = V(X + 3.6, 1.0, 0), RD = 2.7;
    slab(root, 15, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "La página" });
    const pg = asm('page2', root, { title: "El pasaje", sub: "las dos primeras oraciones de Pride and Prejudice" });
    const L = leaf(pg, M.lens(lines), { pos: [X - 3.4, 0.15, 0], width: 5.2, gap: 0.42, name: "El pasaje", lineName: i => `Verso ${i + 1}: ${lines[i]}` });
    const dl = asm('dial', root, { title: "Tono", sub: "la actitud del narrador, leída en las palabras que la llevan" });
    const half = new THREE.CylinderGeometry(RD, RD, 0.16, 48, 1, false, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2);
    part(dl, half, { pal: 'paper', tone: 'mid', name: "Tono", pos: CEN.toArray() });
    slab(dl, 2 * RD + 0.6, 0.3, 0.8, [CEN.x, CEN.y - 0.15, 0], { pal: 'base', tone: 'lo', name: "Tono" });
    const needle = arrow(dl, 'red', { r: 0.05, head: 0.4, headR: 0.15, name: "La aguja: el tono hasta ahora" });
    const wd = asm('words', root, { title: "Las palabras marcadas", sub: "donde vive la actitud: cada una mueve la aguja" });
    const tok = part(wd, TOKEN, { pal: 'red', tone: 'hi', name: "Una palabra marcada" }); tok.userData.home = null; tok.scale.setScalar(1.4);
    const rows = M.TONE_WORDS.map(t => M.lineOf(lines, t.word));
    const arr = k => 0.05 + 0.75 * (k + 1) / M.TONE_WORDS.length;
    let a = M.DIAL_START, k = 0;
    const ang = v => Math.PI * (1 - v);
    labels.push(...M.DIAL.map((n, i) => mark(n, () => V(CEN.x + (RD + 0.9) * Math.cos(ang(i / (M.DIAL.length - 1))), CEN.y + 0.25 + (RD + 0.4) * Math.sin(ang(i / (M.DIAL.length - 1))), 0.1), 'mark')),
      live(() => V(CEN.x, CEN.y - 0.75, 0.6), () => `tono: <b>${M.dialName(a)}</b>`, 'mark'),
      live(() => k ? V(X - 3.4, L.height + 0.75, 0.2) : null, () => k ? `“${M.TONE_WORDS[k - 1].word}”` : '', "vec red"));
    ups.push(s => {
      const u = M.U(s, 'dial'); a = M.dialAt(u); k = M.dialStep(u);
      setArrow(needle, T1.copy(CEN).add(V(0, 0, 0.14)), T2.set(Math.cos(ang(a)), Math.sin(ang(a)), 0).multiplyScalar(RD - 0.3));
      paint(L, i => rows.slice(0, k).includes(i) ? 'red' : null);
      // the word in flight: from its line to the dial’s hub
      const j = M.TONE_WORDS.findIndex((_, q) => u < arr(q)), t = j < 0 ? 0 : smooth(arr(j) - 0.12, arr(j), u);
      tok.visible = j >= 0 && t > 0 && t < 1;
      if (tok.visible) { const e0 = V(), e1 = V(); barEnds(L, rows[j], e0, e1); arcAt(e1, CEN, 1.4, 0.8, t, tok.position); }
    });
  }

  // ---------- 4.C diction: the same wall, built up from the narrator’s words and from plain ones ----------
  {
    const X = ST.diction, LX = X - 3.2, RX = X + 3.2, W = 3.4, H = 0.42;
    slab(root, 14, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El consultorio" });
    const gw = asm('gwall', root, { title: "El muro de la narradora", sub: "“repellant, almost revolting”: la narradora de Gilman describe el papel tapiz" });
    slab(gw, W, 1.2, 1.6, [LX, 0.6, 0], { name: "El papel tapiz, tal como ella lo ve" });
    const pw = asm('pwall', root, { title: "El mismo muro, de forma neutra", sub: "“a pale yellow, faded in places” (escrito para Atlas)" });
    slab(pw, W, 1.2, 1.6, [RX, 0.6, 0], { name: "El papel tapiz, descrito de forma neutra" });
    const G = M.DICTION.gilman, Pn = M.DICTION.plain;
    const gt = G.map(n => block(gw, 'red', `“${n}”`)), pt = Pn.map(n => block(pw, 'blue', `“${n}”`));
    let gn = 0, pn = 0;
    const tileY = (i, k, n, u) => { const t0 = 0.05 + 0.7 * (i + 1) / n; return 1.2 + (i + 0.5) * H + 3 * (1 - smooth(t0 - 0.08, t0, u)); };
    labels.push(...G.map((n, i) => live(() => i < gn ? V(LX - W / 2 - 1.5, 1.2 + (i + 0.5) * H, 0.8) : null, () => `“${n}”`, 'mark')),
      ...Pn.map((n, i) => live(() => i < pn ? V(RX + W / 2 + 1.4, 1.2 + (i + 0.5) * H, 0.8) : null, () => `“${n}”`, 'mark')),
      mark("las palabras de la narradora", () => V(LX, -0.35, 1.6), "vec red"), mark("palabras neutras (escritas para Atlas)", () => V(RX, -0.35, 1.6), "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'diction');
      gn = M.tilesIn(u, G.length); pn = M.tilesIn(u, Pn.length);
      gt.forEach((m, i) => { const y = tileY(i, gn, G.length, u); m.visible = u < 0.94 && y < 4.6; place(m, LX - W / 2 + 0.1, LX + W / 2 - 0.1, y - H / 2 + 0.02, y + H / 2 - 0.02, -0.7, 0.7); });
      pt.forEach((m, i) => { const y = tileY(i, pn, Pn.length, u); m.visible = u < 0.94 && y < 4.6; place(m, RX - W / 2 + 0.1, RX + W / 2 - 0.1, y - H / 2 + 0.02, y + H / 2 - 0.02, -0.7, 0.7); });
    });
  }

  // ---------- 4.C syntax: Bleak House’s opening laid out clause by clause; “fog” leads, the aside stands up ----------
  {
    const X = ST.syntax, C = M.CLAUSES, PER = 0.17, ROW = 1.15, CAP = 0.6;
    const bd = asm('sentences', root, { title: "Las oraciones", sub: "cada fila es una oración, cada bloque una cláusula, tan larga como sus palabras" });
    slab(bd, 9.4, 0.3, 3, [X - 2.4, -0.15, 0], { pal: 'base', tone: 'lo', name: "El párrafo" });
    // rows: a new sentence after each period; blocks laid end to end with a gap between clauses
    let row = 0, x = 0; const lay = C.map(c => { const o = { row, x0: x, x1: x + c.words * PER, ...c }; x = o.x1 + 0.3; if (/\.$/.test(c.text)) { row++; x = 0; } return o; });
    const rows = row, X0 = X - 5.8;
    const body = lay.map((c, i) => block(bd, 'paper', `Cláusula ${i + 1}: ${c.text}`));
    const fg = asm('fog', root, { title: "“Fog”", sub: "la palabra que abre cláusula tras cláusula" });
    const caps = lay.map(() => block(fg, 'red', "Niebla"));
    const as = asm('aside', root, { title: "El inciso", sub: "“(and dirty)”: la opinión del narrador, deslizada" });
    const asideAt = lay.findIndex(c => c.text.includes(M.ASIDE)), aside = block(as, 'blue', "El inciso: (and dirty)");
    const yOf = r => 0.5 + (rows - 1 - r) * ROW;
    let n = 0;
    labels.push(mark("“Fog everywhere.”: ningún verbo", () => V(X0 + 2.6, yOf(0) + 0.1, 0.6), 'mark'),
      live(() => n > asideAt ? V(X0 + lay[asideAt].x1 - 0.6, yOf(lay[asideAt].row) + 1.9, 0.4) : null, () => "“(and dirty)”", "vec blue"),
      ...Array.from({ length: rows }, (_, r) => mark(`${r + 1}`, () => V(X0 - 0.5, yOf(r), 0.4), 'tick')));
    ups.push(s => {
      const u = M.U(s, 'syntax'); n = M.clausesIn(u) * (u < 0.94 ? 1 : 0);
      lay.forEach((c, i) => {
        const g = smooth(0, 1, (u - (0.04 + 0.66 * i / C.length)) / (0.66 / C.length)), y = yOf(c.row), x1 = lerp(c.x0, c.x1, g), cap = c.fog ? CAP : 0;
        body[i].visible = g > 0.02 && u < 0.94; caps[i].visible = body[i].visible && c.fog;
        place(body[i], X0 + c.x0 + cap, X0 + Math.max(x1, c.x0 + cap + 0.05), y - 0.3, y + 0.3, -0.5, 0.5);
        place(caps[i], X0 + c.x0, X0 + c.x0 + CAP - 0.04, y - 0.34, y + 0.34, -0.54, 0.54);
      });
      const c = lay[asideAt], up = smooth(0.74, 0.8, u) * (u < 0.94 ? 1 : 0), y = yOf(c.row);
      aside.visible = n > asideAt;
      place(aside, X0 + c.x1 - 1.3, X0 + c.x1 - 0.5, y + 0.3 + 0.5 * up, y + 0.62 + 0.5 * up, -0.3, 0.3);
    });
  }

  // ---------- 4.C what is told and what is left out: “My Last Duchess”, and what the Duke spends his lines on ----------
  {
    const X = ST.omit, P = M.DUCHESS, LX = X - 1.6, W = 4.4;
    slab(root, 16, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "La galería" });
    const pm = asm('duchess', root, { title: "El poema", sub: "“My Last Duchess,” los 56 versos" });
    const L = leaf(pm, M.poemLens(P), { pos: [LX, 0.15, -0.6], width: W, gap: 0.18, pad: 0.35, name: "El poema", lineName: i => `Verso ${i + 1}: ${P.lines[i]}` });
    const tp = asm('topics', root, { title: "De qué habla", sub: "cada bloque abarca los versos que el Duque dedica a una sola cosa" });
    const e0 = V(), e1 = V(), rowY = i => { L.group.localToWorld(e0.set(0, L.bars[i].position.y, 0)); return e0.y; };
    const BX = LX + W / 2 + 0.95;
    const tb = M.DUKE.map(d => { const m = block(tp, d.key === 'commands' ? 'red' : 'paper', d.name); return m; });
    const gh = asm('unsaid', root, { title: "Lo que omite", sub: "cuáles fueron las órdenes: tres palabras, y el resto es silencio" });
    const ghost = block(gh, 'red', "Cuáles fueron las órdenes", { opacity: 0.2, tone: 'lo' });
    const dk = asm('duke', root, { title: "El Duque", sub: "el hablante: mostrando a un invitado el retrato de su difunta esposa" });
    stand(dk, "El Duque de Ferrara", 'red', [X - 5.8, 0, 1.8]);
    const en = asm('envoy', root, { title: "El oyente", sub: "el enviado del Conde, cuya hija se casará con el Duque" });
    stand(en, "El enviado del Conde", 'blue', [X - 4, 0, 2.4]);
    const cur = part(pm, TOKEN, { pal: 'red', tone: 'hi', name: "El verso que se lee" }); cur.userData.home = null;
    let at = { line: 1, k: 0 };
    const CMD = M.DUKE.findIndex(d => d.key === 'commands');
    labels.push(...M.DUKE.filter(d => d.key !== 'stands').map(d => { const i = M.DUKE.indexOf(d); return mark(`${d.name} · ${M.DUKE_LINES[i]} verso${M.DUKE_LINES[i] > 1 ? 's' : ''}`, () => V(BX + (i === CMD ? 1.9 : 0.6), (rowY(d.from - 1) + rowY(d.to - 1)) / 2 + (i === CMD ? 0.55 : 0), 0.9), 'board'); }),
      mark('?', () => V(BX + 1.0, rowY(M.DUKE[CMD].from - 1), 1.8), 'qmark'),
      mark("el Duque", () => V(X - 6.2, -0.35, 2.8), "vec red"), mark("el enviado", () => V(X - 3.6, -0.35, 3.4), "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'omit'); at = M.dukeAt(u);
      paint(L, i => i === at.line - 1 ? 'red' : i === M.DUKE[CMD].from - 1 ? 'red' : null);
      M.DUKE.forEach((d, i) => { const out = i === at.k ? 0.25 : 0; place(tb[i], BX - 0.3 + out * 0, BX + 0.3, rowY(d.to - 1) - 0.08, rowY(d.from - 1) + 0.08, -0.2 + out, 0.2 + out); });
      const y = rowY(M.DUKE[CMD].from - 1), g = 0.6 + 0.4 * Math.sin(TAU * u * 3);
      place(ghost, BX + 0.4, BX + 1.6, y - 0.45, y + 0.45, -0.5, 0.5 + 0.6 * g);
      barEnds(L, at.line - 1, e0, e1); cur.position.copy(e1).add(V(0.25, 0, 0.1));
    });
  }

  // ---------- 4.D reliability: what the narrator says (calm) against what his sentences show (the gap) ----------
  {
    const X = ST.gap, lines = M.wrap(M.POE.paras), SX = X + 3.2, Y0 = 0.6, Y1 = 5.6;
    slab(root, 15, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "La página" });
    const pg = asm('page3', root, { title: "El texto", sub: "“The Tell-Tale Heart,” su primer párrafo" });
    const L = leaf(pg, M.lens(lines), { pos: [X - 3.2, 0.15, 0], width: 5.4, gap: 0.42, name: "El texto", lineName: i => `Verso ${i + 1}: ${lines[i]}` });
    const sc = asm('scale', root, { title: "De la calma a la agitación", sub: "dónde dice el narrador que está y dónde lo pone su relato" });
    slab(sc, 0.3, Y1 - Y0 + 0.8, 0.3, [SX, (Y0 + Y1) / 2, 0], { pal: 'paper', tone: 'mid', name: "De la calma a la agitación" });
    const cl = asm('claim', root, { title: "Lo que dice", sub: "“how calmly I can tell you the whole story”" });
    const claim = block(cl, 'red', "Lo que dice: calma");
    const sh = asm('shows', root, { title: "Lo que muestra el relato", sub: "cada raya, exclamación y pregunta del párrafo, contadas" });
    const shows = block(sh, 'blue', "Lo que muestra el relato");
    const tok = part(sh, TOKEN, { pal: 'blue', tone: 'hi', name: "Una marca de agitación" }); tok.userData.home = null;
    const gp = asm('gapblock', root, { title: "La brecha", sub: "la distancia entre la afirmación y la evidencia: por qué el lector deja de confiar en él" });
    const gapB = block(gp, 'blue', "La brecha", { opacity: 0.16, tone: 'lo' });
    // every mark in reading order, with the line it sits on
    const marks = lines.flatMap((l, i) => [...l.matchAll(/[—!?]/g)].map(() => i)), claimRow = M.lineOf(lines, "how calmly");
    let n = 0, level = Y0;
    const e0 = V(), e1 = V();
    labels.push(mark('calm', () => V(SX - 0.4, Y0, 0.3), 'tick'), mark('agitated', () => V(SX - 0.4, Y1, 0.3), 'tick'),
      mark("dice: “how calmly”", () => V(SX + 1.7, Y0 - 0.1, 0.4), 'board'),
      live(() => n ? V(SX + 1.7, level + 0.1, 0.4) : null, () => `muestra: ${n} marca${n === 1 ? '' : 's'}`, 'board'),
      live(() => level - Y0 > 1.2 ? V(SX + 1.5, (Y0 + level) / 2, 0.6) : null, () => "la brecha", 'mark'));
    ups.push(s => {
      const u = M.U(s, 'gap'); n = M.agitIn(u);
      level = lerp(Y0, Y1 - 0.2, n / M.AGIT_N);
      paint(L, i => i === claimRow ? 'red' : marks.slice(0, n).includes(i) ? 'blue' : null);
      place(claim, SX + 0.25, SX + 1.4, Y0 - 0.14, Y0 + 0.14, -0.3, 0.3);
      place(shows, SX + 0.25, SX + 1.4, level - 0.14, level + 0.14, -0.3, 0.3);
      gapB.visible = level - Y0 > 0.4; place(gapB, SX + 0.4, SX + 1.25, Y0 + 0.15, level - 0.15, -0.24, 0.24);
      // the next mark in flight, from its line to the scale
      const tN = q => 0.06 + 0.72 * q / M.AGIT_N, nxt = n < M.AGIT_N && u < 0.94 ? n : -1, t = nxt < 0 ? 0 : smooth(tN(nxt) + 0.72 / M.AGIT_N * 0.3, tN(nxt + 1), u);
      tok.visible = nxt >= 0 && t > 0 && t < 1;
      if (tok.visible) { barEnds(L, marks[nxt], e0, e1); arcAt(e1, T1.set(SX + 0.8, level + 0.4, 0.3), 1, 0.6, t, tok.position); }
    });
  }

  // ---------- 4.D two speakers, two readings: “The Ruined Maid”, each line marked by who says it ----------
  {
    const X = ST.voices, P = M.RUINED;
    slab(root, 15, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El camino a la ciudad" });
    const pm = asm('ruined', root, { title: "El poema", sub: "“The Ruined Maid”: en rojo los versos de la amiga, en azul los de ’Melia" });
    const L = leaf(pm, M.poemLens(P), { pos: [X, 0.15, -0.8], width: 5.4, gap: 0.26, pad: 0.4, name: "El poema", lineName: i => "Un verso del poema" });
    const fr = asm('friend', root, { title: "La amiga del pueblo", sub: "una muchacha de campo que ve ropa fina y la envidia" });
    const FP = V(X - 4.8, 0, 1.6); stand(fr, "La amiga del pueblo", 'red', FP.toArray());
    const ml = asm('melia', root, { title: "’Melia", sub: "la “ruined” maid, que sabe lo que cuesta su ropa" });
    const MP = V(X + 4.8, 0, 1.6); stand(ml, '’Melia', 'blue', MP.toArray());
    const tR = part(fr, TOKEN, { pal: 'red', tone: 'hi', name: "Un verso, a su hablante" }), tB = part(ml, TOKEN, { pal: 'blue', tone: 'hi', name: "Un verso, a su hablante" });
    tR.userData.home = tB.userData.home = null; tR.scale.setScalar(1.3); tB.scale.setScalar(1.3);
    const who = i => M.RUINED_WHO[i];
    let line = 0;
    const e0 = V(), e1 = V();
    labels.push(mark("la amiga: “such prosperi-ty”", () => V(FP.x + 1, -0.35, FP.z + 1), "vec red"), mark("’Melia: “You ain’t ruined”", () => V(MP.x - 1, -0.35, MP.z + 1), "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'voices'); line = M.ruinAt(u);
      const row = M.poemRow(P, line);
      paint(L, r => { const i = P.lines.findIndex((_, k) => M.poemRow(P, k) === r); return i < 0 ? null : i <= line ? (who(i) === 'friend' ? 'red' : 'blue') : null; });
      const t = M.frac(smooth(0.03, 0.9, u) * P.lines.length), tk = who(line) === 'friend' ? tR : tB, other = tk === tR ? tB : tR;
      barEnds(L, row, e0, e1);
      const end = headOf(who(line) === 'friend' ? FP : MP, T1).add(V(0, 0.3, 0)), from = who(line) === 'friend' ? e0 : e1;
      arcAt(from, end, 1, 0.8, smooth(0.1, 0.9, t), tk.position); tk.visible = u < 0.92; other.visible = false;
    });
  }

  // ---------- 4.C a narrator who changes: the boy then (red) and the man now (blue), and the gap between them ----------
  {
    const X = ST.shift, B = graphBoard(root, { at: [X - 5, 0.6, 0], x: [0, 1], y: [0, 1], unit: [10, 5.4], grid: [0.1, 0.2], axes: true });
    const gr = asm('boy', root, { title: "El niño de entonces", sub: "lo que el relato siente por ella y por el bazar, tal como lo vivió el niño" });
    const boy = liveCurve(B, gr, { pal: 'red', name: "El niño de entonces", r: 0.045 });
    const bd = dot(gr, { pal: 'red', name: "El niño de entonces", r: 0.13 }); bd.userData.home = null;
    const mn = asm('man', root, { title: "El hombre de ahora", sub: "el narrador mayor, que juzga al niño que fue" });
    const man = liveCurve(B, mn, { pal: 'blue', name: "El hombre de ahora", r: 0.045 });
    const md = dot(mn, { pal: 'blue', name: "El hombre de ahora", r: 0.13 }); md.userData.home = null;
    const ir = asm('irony', root, { title: "La ironía", sub: "la brecha entre lo que sintió el niño y lo que sabe el hombre" });
    const gap = rod(ir, { pal: 'ink', tone: 'mid', name: "La ironía", r: 0.03 });
    let x = 0;
    labels.push({ cls: 'axis', html: "el cuento →", at: () => B.P(1, 0).add(V(0.2, -0.45, 0)) }, { cls: 'axis', html: 'enchantment', at: () => B.P(0, 1).add(V(0.4, 0.3, 0)) },
      ...M.ARABY_MARKS.map(m => live(() => x >= m.x - 0.01 ? B.P(m.x, (m.x === 1 ? M.MAN(m.x) : M.BOY(m.x)) + 0.12).add(V(m.x === 1 ? -1.6 : -1.0, 0.35, 0.1)) : null, () => m.text, m.x === 1 ? "vec blue" : "vec red")),
      live(() => x > 0.25 && x < 0.84 ? B.P(x + 0.02, (M.BOY(x) + M.MAN(x)) / 2).add(V(1.1, 0, 0.1)) : null, () => "la brecha: ironía", 'mark'),
      mark("el niño de entonces", () => B.P(0.76, 0.99, 0.1), "vec red"), mark("el hombre de ahora", () => B.P(0.6, M.MAN(0.6) - 0.1, 0.1), "vec blue"));
    ups.push(s => {
      x = Math.max(M.shiftX(M.U(s, 'shift')), 0.002);
      boy.set(M.BOY, 0, x); man.set(M.MAN, 0, x);
      bd.position.copy(B.P(x, M.BOY(x), 0.06)); md.position.copy(B.P(x, M.MAN(x), 0.06));
      setRod(gap, B.P(x, M.MAN(x), 0.05), B.P(x, M.BOY(x), 0.05)); gap.visible = Math.abs(M.BOY(x) - M.MAN(x)) > 0.05;
    });
  }

  return { labels, update(s, look) { LOOK = look || {}; for (const f of ups) f(s, LOOK); } };
}
