// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Diagrams of the mind as paper solids: boxes, stores, rails, funnels and tokens moving through them (../body.js);
// reaction times and learning curves on graph paper (../kit.js). Color code: red is what the page is about (the skill
// or stage named, the information moving now, the stimulus, the darts, the current practice, the curve named, the
// relevant cues, the attention spotlight); blue the second thing (the Hick line in bits, the rested minutes, the
// knowledge-of-performance cue, memory retrieval). Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { part, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, region } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, setStick, fader, swarm, TOKEN, along } from '../body.js';
import * as M from './model.js';

export const ST = { ability: 0, classify: 40, ipm: 80, hick: 120, memory: 164, stages: 204, practice: 248, transfer: 288, feedback: 328, curves: 364, selective: 404, nideffer: 440 };

const TAU = 2 * Math.PI, f = M.f;
const free = m => { m.userData.home = null; return m; };
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
let seed = 20261128; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const gauss = () => Math.sqrt(-2 * Math.log(rand() + 1e-9)) * Math.cos(TAU * rand());

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: abilities (inherited) feed skills (learned) ----------
  {
    const X = ST.ability, ay = i => 10 - 1.3 * i, sy = i => 8.6 - 2.4 * i, lists = [], abl = [];
    const ab = asm('abilities', root, { title: "Capacidades", sub: "rasgos heredados y estables: la materia prima de las destrezas" });
    M.ABILITIES.forEach((a, i) => abl.push(slab(ab, 1, 1, 0.5, [X - 5, ay(i), 0], { name: a })));
    const abMat = abl[0].material;
    M.SKILLS.forEach((sk, i) => {
      const g = asm(`skill${i}`, root, { title: sk.name, sub: `una destreza aprendida que se apoya en ${sk.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')}` });
      slab(g, 1.6, 1.2, 0.5, [X + 5, sy(i), 0], { pal: 'blue', name: sk.name });
      for (const k of sk.uses) stick(g, V(X - 4.4, ay(k), 0), V(X + 4.1, sy(i), 0), 0.04, { pal: 'dark', tone: 'lo', name: "Se apoya en" });
      lists.push(meshes(g));
    });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(...M.ABILITIES.map((a, i) => mark(a, () => V(X - 7.6, ay(i), 0.3), 'tick')), ...M.SKILLS.map((s, i) => mark(s.name, () => V(X + 8.4, sy(i), 0.3), 'tick')),
      mark('abilities', () => V(X - 5, 11.4, 0), 'vec'), mark('skills', () => V(X + 5, 11.4, 0), "vec blue"),
      live(() => V(X, -1.2, 0), () => `${M.SKILLS[k].name}: aprendida, construida sobre habilidades básicas`, 'board'));
    ups.push(s => { k = M.cycle(s, 'ability', M.SKILLS.length).k; light(k); abl.forEach((m, i) => { m.material = M.SKILLS[k].uses.includes(i) ? RED : abMat; }); });
  }

  // ---------- classification continua: each skill's place on four rails ----------
  {
    const X = ST.classify, ry = i => 9 - 2.7 * i, W = 8;
    const rl = asm('rails', root, { title: "Continuos de clasificación", sub: "una destreza se ubica en algún punto de cada línea, no en una casilla" });
    M.CONTINUA.forEach((c, i) => { stick(rl, V(X - W, ry(i), 0), V(X + W, ry(i), 0), 0.08, { pal: 'dark', name: c.name }); for (const s of [-1, 1]) ball(rl, 0.2, [X + W * s, ry(i), 0], { pal: 'ink', name: "Extremo del continuo" }); });
    const mk = asm('marker', root, { title: "La habilidad", sub: "su posición en cada continuo" });
    const dots = M.CONTINUA.map(() => free(ball(mk, 0.45, [0, 0, 0], { pal: 'red', name: "Posición de la habilidad", mat: RED })));
    let k = 0, kn = 0, q = 0;
    labels.push(...M.CONTINUA.flatMap((c, i) => [mark(c.ends[0], () => V(X - W - 0.4, ry(i) + 0.7, 0), 'tick'), mark(c.ends[1], () => V(X + W + 0.4, ry(i) + 0.7, 0), 'tick'), mark(c.name.toLowerCase(), () => V(X, ry(i) + 0.8, 0), 'axis'), ...(c.mid ? [mark(c.mid, () => V(X, ry(i) - 0.7, 0), 'tick')] : [])]),
      live(() => V(X, 11.4, 0), () => M.CSKILLS[q < 0.5 ? k : kn].name, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'classify', M.CSKILLS.length); k = c.k; kn = (k + 1) % M.CSKILLS.length; q = smooth(0.75, 1, c.u);
      dots.forEach((d, i) => d.position.set(X - W + 2 * W * lerp(M.CSKILLS[k].at[i], M.CSKILLS[kn].at[i], q), ry(i), 0.3));
    });
  }

  // ---------- the information processing model: information travelling round the loop ----------
  {
    const X = ST.ipm, lists = [], bx = [X - 8.4, X - 3, X + 2.4, X + 7.8], Y = 5;
    M.IPM.slice(0, 4).forEach((b, i) => { const g = asm(b.key, root, { title: b.name, sub: b.is }); slab(g, 3.6, 2.2, 1.2, [bx[i], Y, 0], { name: b.name }); lists.push(meshes(g)); });
    const fb = asm('feedback', root, { title: "Retroalimentación", sub: M.IPM[4].is });
    const loop = [V(bx[3] + 1.8, Y, 0), V(bx[3] + 2.6, Y, 0), V(bx[3] + 2.6, 0.6, 0), V(bx[0] - 2.6, 0.6, 0), V(bx[0] - 2.6, Y, 0), V(bx[0] - 1.8, Y, 0)];
    for (let i = 0; i < loop.length - 1; i++) stick(fb, loop[i], loop[i + 1], 0.07, { pal: 'dark', name: "Circuito de retroalimentación" });
    lists.push(meshes(fb));
    const mem = asm('memorybox', root, { title: "Memoria", sub: "se consulta la memoria a largo plazo para reconocer la presentación y encontrar un programa motor" });
    slab(mem, 5, 1.8, 1.2, [(bx[1] + bx[2]) / 2, 9.4, 0], { pal: 'blue', name: "Memoria" });
    stick(mem, V(bx[1], 6.1, 0), V(bx[1] + 1, 8.5, 0), 0.06, { pal: 'blue', name: "Reconocimiento" }); stick(mem, V(bx[2], 6.1, 0), V(bx[2] - 1, 8.5, 0), 0.06, { pal: 'blue', name: "Recuperar un programa" });
    const light = lighter(lists, RED);
    const ar = asm('flow', root, { title: "Información", sub: "pasar de una etapa a otra" });
    for (let i = 0; i < 3; i++) setArrow(arrow(ar, 'ink', { r: 0.05, head: 0.4, headR: 0.18, name: "Flujo" }), V(bx[i] + 1.85, Y, 0), V(bx[i + 1] - bx[i] - 3.7, 0, 0));
    const tok = swarm(ar, TOKEN, 6, { pal: 'red', tone: 'hi', name: "Información", o: [X, Y, 0], r: 14, mat: RED });
    const path = [V(bx[0] - 1.6, Y, 1), V(bx[3] + 2.6, Y, 1), V(bx[3] + 2.6, 0.6, 1), V(bx[0] - 2.6, 0.6, 1), V(bx[0] - 2.6, Y, 1), V(bx[0] - 1.6, Y, 1)], T = V();
    let k = 0;
    labels.push(...M.IPM.slice(0, 4).map((b, i) => mark(b.name, () => V(bx[i], Y - 1.8, 0.7), 'mark')), mark('feedback', () => V(X, -0.2, 0.4), 'mark'), mark('memory', () => V((bx[1] + bx[2]) / 2, 10.8, 0), "vec blue"),
      live(() => V(X, 12.2, 0), () => `${M.IPM[k].name}: ${M.IPM[k].is}`, 'board'));
    let L1 = 0; for (let i = 1; i < path.length; i++) L1 += path[i].distanceTo(path[i - 1]);
    const top = (path[1].x - path[0].x) / L1;   // the top run as a share of the loop
    ups.push(s => {
      const u = M.U(s, 'ipm'); tok.begin(); for (let i = 0; i < 6; i++) { const p = frac(u + i / 6); along(path, p, T); tok.put(T.x, T.y, T.z, 2.6); } tok.end();
      const p = frac(u), x = p < top ? bx[0] - 1.6 + p * L1 : null;
      k = x === null ? 4 : x < bx[0] + 1.8 ? 0 : x < bx[1] + 1.8 ? 1 : x < bx[2] + 1.8 ? 2 : x < bx[3] + 1.8 ? 3 : 4; light(k);
    });
  }

  // ---------- Hick's law: reaction time grows with the number of choices, in a straight line against log2 N ----------
  {
    const X = ST.hick;
    const A = graphBoard(root, { at: [X - 10, -0.5, 0], x: [0, 8], y: [0, 0.8], unit: [1.1, 7], grid: [1, 0.1], ticks: [1, 0.2] });
    const Bb = graphBoard(root, { at: [X + 1.4, -0.5, 0], x: [0, 3], y: [0, 0.8], unit: [2.8, 7], grid: [0.5, 0.1], ticks: [1, 0.2] });
    const lz = asm('lamps', root, { title: "Prueba de tiempo de reacción de elección", sub: "se enciende una de N luces; presiona su botón" });
    const lamps = Array.from({ length: M.NMAX }, (_, i) => free(ball(lz, 0.42, [X - 7.5 + 2.1 * i, 8.6, 0], { name: "Luz" })));
    const PAPER = lamps[0].material;
    const hz = asm('hick', root, { title: "Ley de Hick", sub: `TR = ${M.HICK.a} + ${M.HICK.b} log₂N s (constantes hipotéticas)` });
    curve(A, hz, M.rt, 1, 8, { pal: 'red', r: 0.05, name: "Tiempo de reacción" });
    const da = free(dot(hz, { r: 0.16, pal: 'red', name: "Ahora" }));
    const bz = asm('bits', root, { title: "Frente a la información", sub: "log₂N bits: una recta de pendiente b" });
    curve(Bb, bz, b => M.HICK.a + M.HICK.b * b, 0, 3, { pal: 'blue', r: 0.05, name: "Tiempo de reacción" });
    const db = free(dot(bz, { r: 0.16, pal: 'blue', name: "Ahora" }));
    let N = 1;
    labels.push(...A.tickLabels({ xName: "opciones N", yName: "tiempo de reacción (s)" }), ...Bb.tickLabels({ xName: "log₂N (bits)", yName: ' ' }),
      live(() => A.P(N, M.rt(N)).add(V(0.4, 0.8, 0)), () => `N = ${Math.round(N)}: ${f(M.rt(Math.round(N)), 2)} s`, "vec red"), mark('simple', () => A.P(1, M.rt(1)).add(V(0, -0.7, 0)), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'hick'); N = M.hickN(u); const n = Math.round(N);
      putAt(A, da, N, M.rt(N), 0.1); putAt(Bb, db, Math.log2(N), M.rt(N), 0.1);
      const on = Math.floor(frac(u * 16) * n * 0.9999);
      lamps.forEach((m, i) => { m.visible = i < n; m.material = i === on && frac(u * 16) > 0.2 ? RED : PAPER; });
    });
  }

  // ---------- memory: sensory store, short-term and long-term memory ----------
  {
    const X = ST.memory, Y = 5, sx = [X - 8, X, X + 8], lists = [];
    M.STORES.forEach((st, i) => { const g = asm(st.key, root, { title: st.name, sub: `retiene ${st.holds}; dura ${st.lasts}` }); slab(g, i === 1 ? 3 : 4.4, i === 1 ? 3 : 4.4, 2, [sx[i], Y, -0.6], { name: st.name, mat: fader(i === 2 ? 'blue' : 'paper', 0.35) }); lists.push(meshes(g)); });
    const gz = asm('attention', root, { title: "Atención selectiva", sub: "solo los pocos elementos relevantes pasan a la memoria a corto plazo" });
    slab(gz, 0.3, 3.4, 2, [X - 4.4, Y, 0], { pal: 'dark', name: "Filtro de atención" });
    const rz = asm('rehearsal', root, { title: "Repaso y recuperación", sub: "repetir un elemento lo pasa a la memoria a largo plazo; la recuperación lo trae de vuelta" });
    const aR = arrow(rz, 'blue', { r: 0.06, head: 0.4, headR: 0.18, name: "Recuperación" }); setArrow(aR, V(sx[2] - 2.4, Y - 2.6, 0.4), V(-4.8, 0, 0));
    const N = 30, tok = swarm(root, TOKEN, N, { pal: 'red', tone: 'hi', name: "Dato de información", o: [X, Y, 0], r: 16, mat: RED });
    const routes = Array.from({ length: N }, (_, i) => ({ y: (rand() - 0.5) * 3.2, z: (rand() - 0.5) * 1.2, fate: i % 6 === 0 ? 2 : i % 6 === 3 ? 1 : 0 }));
    labels.push(...M.STORES.map((st, i) => mark(st.name, () => V(sx[i], Y + 3.2, 0), 'mark')), ...M.STORES.map((st, i) => mark(st.lasts, () => V(sx[i], Y - 3.3, 0.4), 'tick')),
      mark("atención selectiva", () => V(X - 4.4, Y + 2.4, 0.4), 'tick'), mark('retrieval', () => V(X + 4, Y - 2.0, 0.4), "vec blue"), mark(`${M.STM_ITEMS} ± 2 elementos`, () => V(X, Y + 2.2, 0.4), 'tick'), mark('rehearsal', () => V(X + 4, Y + 1.0, 0.4), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'memory'); tok.begin();
      routes.forEach((r, i) => {
        const p = frac(u + i / N); let x, y = Y + r.y, sc = 1;
        if (r.fate === 0) { x = lerp(sx[0] - 4, sx[0] + 1, p); sc = 1 - smooth(0.5, 1, p); }            // decays in the sensory store
        else if (p < 0.4) x = lerp(sx[0] - 4, sx[1], p / 0.4);
        else if (r.fate === 1) { x = sx[1] + 0.6 * Math.sin(TAU * (p - 0.4) / 0.6); y = Y + r.y * 0.4 + 0.6 * Math.cos(TAU * (p - 0.4) / 0.6); sc = 1 - smooth(0.8, 1, p); }   // rehearsed a while, then forgotten
        else { x = lerp(sx[1], sx[2], smooth(0.4, 0.75, p)); y = Y + r.y * (p < 0.4 ? 1 : 0.4); sc = 1 - smooth(0.92, 1, p); }   // into long-term memory
        if (p < 0.4 && r.fate) y = Y + r.y * lerp(1, 0.4, smooth(0.25, 0.4, p));
        tok.put(x, y, r.z + 0.3, 2.4 * Math.max(sc, 0) * smooth(0, 0.04, p));
      });
      tok.end();
    });
  }

  // ---------- Fitts and Posner: darts tighten as practice goes on; the learning curve ----------
  {
    const X = ST.stages, BX = X - 6.5, BY = 5.2;
    const bd = asm('dartboard', root, { title: "El tablero de dardos", sub: "dónde cayeron los últimos doce dardos" });
    part(bd, cyl(4.2, 0.3, 48), { pal: 'paper', name: "Tablero de dardos", pos: [BX, BY, -0.2], rot: [Math.PI / 2, 0, 0] });
    for (const r of [3, 1.8, 0.6]) part(bd, cyl(r, 0.32, 48), { pal: r === 0.6 ? 'dark' : 'base', name: "Anillo", pos: [BX, BY, -0.18], rot: [Math.PI / 2, 0, 0] });
    const dz = asm('darts', root, { title: "Dardos", sub: "su dispersión se reduce a medida que quien aprende avanza por las etapas" });
    const base = Array.from({ length: M.DARTS }, () => [gauss(), gauss()]);
    const darts = base.map(() => free(ball(dz, 0.18, [0, 0, 0], { pal: 'red', name: "Dardo", mat: RED })));
    const B = graphBoard(root, { at: [X - 0.8, 0, 0], x: [0, M.SESSIONS], y: [0, 1], unit: [0.1, 8], grid: [10, 0.1], ticks: [20, 0.5] });
    const lz = asm('stage', root, { title: "Etapas del aprendizaje", sub: "cognitiva, asociativa, autónoma (Fitts y Posner)" });
    const bands = [[0, 20], [20, 60], [60, 100]].map(([a, b], i) => { const r = region(B, lz, { pal: 'blue', opacity: 0.05 + 0.06 * i, name: M.STAGES[i].name }); r.set(() => 0, () => 1, a, b); return r; });
    const cv = liveCurve(B, lz, { pal: 'red', r: 0.06, name: "Rendimiento" }), hd = free(dot(lz, { r: 0.16, pal: 'red', name: "Ahora" }));
    let n = 0;
    const sd = n => n < 20 ? lerp(M.STAGES[0].sd, M.STAGES[1].sd, smooth(10, 20, n)) : n < 60 ? lerp(M.STAGES[1].sd, M.STAGES[2].sd, smooth(45, 60, n)) : M.STAGES[2].sd;
    labels.push(...B.tickLabels({ xName: "sesiones de práctica", yName: 'performance' }), ...M.STAGES.map((st, i) => mark(st.name.toLowerCase(), () => B.P([10, 40, 80][i], 1).add(V(0, 0.6, 0)), 'tick')),
      live(() => V(BX, BY - 5.2, 0), () => `${M.STAGES[M.stageOf(n)].name}: dispersión ${f(sd(n), 1)} cm (ilustrativo)`, "vec red"));
    ups.push(s => {
      n = M.SESSIONS * 0.999 * smooth(0.04, 0.88, M.U(s, 'stages'));
      cv.visible = n > 0.5; if (cv.visible) cv.set(M.perfAt, 0, n); putAt(B, hd, n, M.perfAt(n), 0.1);
      const k = sd(n) * 0.5; darts.forEach((d, i) => { d.position.set(BX + base[i][0] * k, BY + base[i][1] * k, 0.4); });
    });
  }

  // ---------- practice schedules: massed, distributed, and whole–part–whole ----------
  {
    const X = ST.practice, K = 0.3, x0 = X - 9, rows = [8, 5, 2], lists = [];
    const blk = (g, a, b, y, name, pal = 'paper') => { const m = slab(g, (b - a) * K - 0.08, 1.3, 1, [x0 + (a + b) / 2 * K, y, 0], { pal, name }); m.userData.span = [a, b]; return m; };
    const ms = asm('massed', root, { title: "Práctica masiva", sub: `${M.MASSED.work} minutos sin pausa` });
    const mb = [blk(ms, 0, M.MASSED.work, rows[0], "Práctica")];
    const ds = asm('distributed', root, { title: "Práctica distribuida", sub: `${M.DIST.blocks} × ${M.DIST.work} min con descansos de ${M.DIST.rest} min` });
    const db = []; for (let i = 0; i < M.DIST.blocks; i++) { const a = i * (M.DIST.work + M.DIST.rest); db.push(blk(ds, a, a + M.DIST.work, rows[1], "Práctica")); if (i < M.DIST.blocks - 1) blk(ds, a + M.DIST.work, a + M.DIST.work + M.DIST.rest, rows[1], "Resto", 'blue'); }
    const wp = asm('wholepart', root, { title: "Todo–parte–todo", sub: "la destreza completa, su parte débil sola y luego otra vez la completa" });
    const wpb = [[0, 12, "Todo"], [12, 24, "Parte: el lanzamiento de la pelota"], [24, 36, "Parte: el lanzamiento de la pelota"], [36, 48, "Todo"]].map(([a, b, n]) => blk(wp, a, b, rows[2], n));
    const all = [...mb, ...db, ...wpb], mats = all.map(m => m.material);
    const nw = asm('now', root, { title: "Tiempo dentro de la sesión", sub: "minutos" });
    const cur = rod(nw, { pal: 'dark', r: 0.04, name: "Ahora" });
    let t = 0;
    labels.push(mark('massed', () => V(x0 - 0.3, rows[0] + 1.1, 0), 'mark'), mark('distributed', () => V(x0 - 0.3, rows[1] + 1.1, 0), 'mark'), mark('whole–part–whole', () => V(x0 - 0.3, rows[2] + 1.1, 0), 'mark'),
      ...[0, 12, 24, 36, 48, 60].map(m => mark(`${m}`, () => V(x0 + m * K, 0.4, 0.5), 'tick')), mark('minutes', () => V(x0 + 64 * K, 0.4, 0.5), 'axis'),
      mark('rest', () => V(x0 + 14 * K, rows[1] - 1.1, 0.5), "vec blue"), ...['whole', 'part', 'part', 'whole'].map((w, i) => mark(w, () => V(x0 + (6 + 12 * i) * K, rows[2] - 1.1, 0.5), 'tick')),
      live(() => V(X, 11.0, 0), () => `${f(t)} min`, 'board'));
    ups.push(s => {
      t = (M.total(M.DIST) + 2) * smooth(0.04, 0.9, M.U(s, 'practice'));
      setRod(cur, V(x0 + t * K, 0.8, 0.8), V(x0 + t * K, 9.4, 0.8));
      all.forEach((m, i) => { const [a, b] = m.userData.span; m.material = t >= a && t < b ? RED : mats[i]; });
    });
  }

  // ---------- transfer: learning skill B after skill A ----------
  {
    const X = ST.transfer, lists = [], N = 60;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, N], y: [0, 1], unit: [0.27, 8], grid: [5, 0.1], ticks: [10, 0.5] });
    const cvs = M.TRANSFER.map(tr => { const g = asm(`t${tr.key}`, root, { title: `transferencia ${tr.name}`, sub: tr.is }); const c = liveCurve(B, g, { pal: 'ink', r: 0.05, name: `transferencia ${tr.name}` }); lists.push(meshes(g)); return [c, tr]; });
    const light = lighter(lists, RED);
    let k = 0, n = 0;
    labels.push(...B.tickLabels({ xName: "sesiones de práctica de la habilidad B", yName: 'performance' }), mark('illustrative', () => B.P(N, 1).add(V(-1, 0.5, 0)), 'tick'),
      ...M.TRANSFER.map(tr => live(() => n > 4 ? B.P(4, M.tcurve(tr.shift, 4)).add(V(-1.6, 0, 0.2)) : null, () => tr.name.toLowerCase(), 'tick')),
      live(() => V(X, 10.4, 0), () => `${M.TRANSFER[k].name} transfer: ${M.TRANSFER[k].is}`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'transfer'); n = N * 0.999 * smooth(0.04, 0.6, u); k = M.cycle(s, 'transfer', 3).k; light(k);
      cvs.forEach(([c, tr]) => { c.visible = n > 0.3; if (c.visible) c.set(x => M.tcurve(tr.shift, x), 0, n); });
    });
  }

  // ---------- feedback: a putt that stops short; knowledge of results and of performance ----------
  {
    const X = ST.feedback, K = 4, H0 = X + 6, B0 = H0 - M.PUTT.dist * K;
    const gr = asm('green', root, { title: "El green", sub: `putt de ${M.PUTT.dist} m` });
    slab(gr, 18, 0.2, 5, [X, -0.1, 0], { pal: 'base', name: "Verde" });
    part(gr, cyl(0.45, 0.22, 32), { pal: 'ink', name: "Orificio", pos: [H0, 0.0, 0] }); stick(gr, V(H0, 0, -0.6), V(H0, 5, -0.6), 0.05, { pal: 'dark', name: "Bandera" });
    const pz = asm('putter', root, { title: "Putter", sub: `cara ${M.PUTT.face}° abierta en el impacto (hipotético)` });
    const P = new THREE.Group(); P.position.set(B0 - 0.4, 5.4, 0); pz.add(P);
    stick(P, V(0, 0, 0), V(0, -5, 0), 0.07, { pal: 'dark', name: "Eje" }); slab(P, 0.5, 0.45, 1.3, [0, -5.1, 0], { pal: 'ink', name: "Cabeza del putter" });
    const bz = asm('golfball', root, { title: "La pelota", sub: `se detiene ${f(100 * M.PUTT.short)} cm corta` });
    const gb = free(ball(bz, 0.25, [0, 0, 0], { name: "Pelota" }));
    const kr = asm('kr', root, { title: "Conocimiento de los resultados", sub: "sobre el resultado" }), kp = asm('kp', root, { title: "Conocimiento de la ejecución", sub: "sobre el movimiento" });
    const aKR = arrow(kr, 'red', { r: 0.06, head: 0.3, headR: 0.15, name: "Distancia que faltó" }), aKP = arrow(kp, 'blue', { r: 0.06, head: 0.4, headR: 0.18, name: "Dirección de la cara del palo" });
    let u = 0;
    labels.push(live(() => u > 0.62 ? V(H0 - 1.6, 1.6, 0.6) : null, () => `CR: ${f(100 * M.PUTT.short)} cm corto`, "vec red"), live(() => u > 0.62 ? V(B0 - 1, 2.6, 1.2) : null, () => `CD: cara ${M.PUTT.face}° abierta en el impacto`, "vec blue"),
      mark("intrínseca: la sensación del golpe", () => V(B0 - 1.4, 7.2, 0), 'tick'));
    ups.push(s => {
      u = M.U(s, 'feedback'); const sw = u < 0.25 ? -0.5 * Math.sin(Math.PI / 2 * u / 0.25) : u < 0.32 ? lerp(-0.5, 0.25, smooth(0.25, 0.32, u)) : 0.25 * (1 - smooth(0.6, 0.9, u));
      P.rotation.z = sw;
      const roll = smooth(0.32, 0.62, u), x = B0 + M.PUTT_ROLL * K * (1 - (1 - roll) ** 2);
      gb.position.set(x, 0.25, 0); gb.visible = u < 0.96;
      setArrow(aKR, V(x + 0.35, 0.3, 0.4), V(M.PUTT.short * K - 0.8, 0, 0), u > 0.62 && u < 0.96 ? 1 : 0);
      setArrow(aKP, V(B0, 0.4, 0), V(2.2, 0, -2.2 * Math.tan(4 * M.PUTT.face * Math.PI / 180)), u > 0.3 && u < 0.96 ? 1 : 0);
    });
  }

  // ---------- learning curves: five shapes, each lit in turn ----------
  {
    const X = ST.curves, lists = [];
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, 1], y: [0, 1], unit: [16, 8], grid: [0.1, 0.1], ticks: [1, 1] });
    M.CURVES.forEach(c => { const g = asm(c.key, root, { title: `curva ${c.name}`, sub: c.is }); curve(B, g, c.fn, 0, 1, { pal: 'ink', r: 0.045, tone: 'lo', name: c.name }); lists.push(meshes(g)); });
    const light = lighter(lists, RED);
    const nz = asm('learner', root, { title: "Un aprendiz", sub: "que avanza por la curva llamada" });
    const hd = free(dot(nz, { r: 0.2, pal: 'red', name: "Aprendiz" }));
    let k = 0;
    labels.push(...B.tickLabels({ xName: 'practice', yName: 'performance' }), live(() => V(X, 9.6, 0), () => `${M.CURVES[k].name}: ${M.CURVES[k].is}`, 'board'));
    ups.push(s => { const c = M.cycle(s, 'curves', M.CURVES.length); k = c.k; light(k); const t = smooth(0.05, 0.9, c.u); putAt(B, hd, t, M.CURVES[k].fn(t), 0.12); });
  }

  // ---------- C.2.2 selective attention: a funnel lets the relevant cues through ----------
  {
    const X = ST.selective, n = M.CUES.length;
    const fz = asm('filter', root, { title: "Atención selectiva", sub: "concentrarse en las señales relevantes y filtrar el resto" });
    part(fz, cyl(0.5, 4, 40, 3.2), { name: "Filtro de atención", pos: [X, 4.6, 0], mat: fader('paper', 0.3) });
    stick(fz, V(X, 2.6, 0), V(X, 0.4, 0), 0.5, { name: "A la memoria a corto plazo", mat: fader('paper', 0.3) });
    const cz = asm('cues', root, { title: "Señales", sub: "todo lo que hay en la presentación: relevante (rojo) e irrelevante (gris)" });
    const start = i => V(X - 10 + 20 * i / (n - 1), 10 + (i % 2) * 1.0, 0);
    const toks = M.CUES.map(c => free(ball(cz, 0.32, [0, 0, 0], { pal: c.on ? 'red' : 'dark', name: c.name, mat: c.on ? RED : undefined })));
    labels.push(...M.CUES.map((c, i) => mark(c.name, () => start(i).add(V(0, 0.8, 0)), c.on ? "vec red" : 'tick')), mark("a la memoria a corto plazo", () => V(X + 2.2, 0.6, 0), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'selective');
      M.CUES.forEach((c, i) => {
        const p = frac(u + i * 0.37), A = start(i), rim = V(X + (A.x - X) * 0.35, 6.8, 0), m = toks[i];
        if (p < 0.4) m.position.lerpVectors(A, rim, smooth(0, 0.4, p));
        else if (c.on) m.position.lerpVectors(rim, V(X, 0.6, 0), smooth(0.4, 0.9, p));
        else m.position.copy(rim).add(V(Math.sign(A.x - X + 0.01) * 4 * smooth(0.4, 0.8, p), -2 * smooth(0.4, 0.8, p), 0));
        m.scale.setScalar(0.32 * Math.max(ends(p, 0.1) * (c.on ? 1 : 1 - smooth(0.55, 0.8, p)), 0.001));
      });
    });
  }

  // ---------- C.2.2 Nideffer: width (broad/narrow) against direction (internal/external) ----------
  {
    const X = ST.nideffer, Q = { be: [1, 1], bi: [-1, 1], ni: [-1, -1], ne: [1, -1] }, lists = [];
    M.NIDEFFER.forEach(n => { const g = asm(n.key, root, { title: n.name, sub: n.ex }); const [a, b] = Q[n.key]; slab(g, 7.4, 4.4, 0.4, [X + 3.9 * a, 5 + 2.4 * b, -0.3], { pal: 'base', name: n.name }); lists.push(meshes(g)); });
    const light = lighter(lists, shadeMat('paper'));
    const sz = asm('spot', root, { title: "El foco de la atención", sub: "debe cambiar para adaptarse al momento" });
    const spot = free(part(sz, cyl(1, 0.15, 48), { pal: 'red', name: "Atención", mat: RED, rot: [Math.PI / 2, 0, 0] }));
    let k = 0;
    labels.push(...M.NIDEFFER.map(n => { const [a, b] = Q[n.key]; return mark(n.name, () => V(X + 3.9 * a, 5 + 2.4 * b + 1.6, 0.3), 'mark'); }),
      live(() => V(X, 11.6, 0), () => `${M.NIDEFFER[k].name}: ${M.NIDEFFER[k].ex}`, 'board'),
      mark('internal', () => V(X - 9, 5, 0), 'axis'), mark('external', () => V(X + 9, 5, 0), 'axis'), mark('broad', () => V(X, 10.4, 0), 'axis'), mark('narrow', () => V(X, -0.4, 0), 'axis'));
    ups.push(s => {
      const c = M.cycle(s, 'nideffer', 4); k = c.k; light(k);
      const A = Q[M.NIDEFFER[k].key], Bq = Q[M.NIDEFFER[(k + 1) % 4].key], q = smooth(0.8, 1, c.u), w = M.NIDEFFER[k].width === 'broad' ? 1.5 : 0.6, wn = M.NIDEFFER[(k + 1) % 4].width === 'broad' ? 1.5 : 0.6;
      spot.position.set(X + 3.9 * lerp(A[0], Bq[0], q), 5 + 2.4 * lerp(A[1], Bq[1], q), 0.1); spot.scale.set(lerp(w, wn, q), 1, lerp(w, wn, q));
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
