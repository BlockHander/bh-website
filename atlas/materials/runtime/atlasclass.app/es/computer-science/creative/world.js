// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Programs are listings (cs.js codeLabels: the line running is red); variables are paper cells holding values; people are
// paper pawns; data travelling into and out of a program are small red blocks.
// Color code: red is what the page is about (the work in hand, the line running, the value moving, the error, the
// failing test); blue the second thing (the program built so far, what is covered or passing, the expected value,
// code acknowledged from another source). Every moving thing runs on its scene's loop (model.js RUN), so nothing jumps.
import * as THREE from 'three';
import { rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { codeLabels, esc } from '../cs.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { loop: 0, persp: 40, pair: 80, prog: 120, io: 160, events: 200, process: 240, design: 280, docs: 320, errors: 360, overflow: 400, testing: 440, debug: 480, create: 520 };

// labels are centred on their point; ' lft' / ' rgt' in cls instead hangs them to the right / left of it
const align = (cls, h) => / lft/.test(cls) ? `<span style="position:relative;left:50%;display:inline-block;text-align:left">${h}</span>`
  : / rgt/.test(cls) ? `<span style="position:relative;left:-50%;display:inline-block;text-align:right">${h}</span>` : h;
const bare = cls => cls.replace(/ (lft|rgt)/, '');
const mark = (html, at, cls = 'mark') => ({ cls: bare(cls), html: align(cls, html), at: typeof at === 'function' ? at : () => at });
const live = (at, text, cls = 'mark') => ({ cls: bare(cls), html: '', at, text: () => align(cls, text()) });
const num = v => v === null || v === undefined ? '' : (v < 0 ? '−' : '') + Math.abs(v);
const cap = s => s[0].toUpperCase() + s.slice(1);
const RED = shadeMat('red'), BLUE = shadeMat('blue'), PAPER = shadeMat('paper'), DARK = shadeMat('dark');
const cube = new THREE.BoxGeometry(1, 1, 1);
// a part that update() moves or resizes: the explode springs leave it alone
const mover = (parent, geo, o) => { const m = part(parent, geo, o); m.userData.home = null; return m; };
// a sheet of paper standing in the scene (a board for code, a card, a screen)
const sheet = (parent, w, h, x, y, z, { pal = 'board', tone = 'lo', name = "Lámina", d = 0.06 } = {}) => part(parent, box(w, h, d, 0.02), { pal, tone, name, pos: [x, y, z] });
// a person: a paper pawn (body and head), whose material shows the role
function pawn(parent, name, x, y, z = 0, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g);
  const body = part(g, cyl(0.34, 0.95, 32, 0.2), { pal: 'paper', tone: 'mid', name, pos: [0, 0.48, 0] });
  const head = part(g, new THREE.SphereGeometry(0.26, 24, 16), { pal: 'paper', tone: 'mid', name, pos: [0, 1.22, 0] });
  g.set = mat => { body.material = head.material = mat; };
  return g;
}
// a straight arrow between two points, as a rod and a cone (static)
function link(parent, a, b, { pal = 'dark', tone = 'lo', name = 'Arrow', r = 0.025 } = {}) {
  const m = rod(parent, { r, pal, tone, name }); setRod(m, a, b.clone().sub(b.clone().sub(a).normalize().multiplyScalar(0.18)));
  const c = part(parent, new THREE.ConeGeometry(0.09, 0.2, 20), { pal, tone, name, pos: [b.x, b.y, b.z] });
  c.position.copy(b).sub(b.clone().sub(a).normalize().multiplyScalar(0.1)); c.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
  c.userData.home = c.position.clone();
  return [m, c];
}
const setMat = (ms, mat) => { for (const m of ms) m.material = mat; };
const place = (m, x, y, z, sx, sy, sz) => { m.position.set(x, y, z); m.scale.set(Math.max(sx, 1e-3), Math.max(sy, 1e-3), Math.max(sz, 1e-3)); m.visible = sx > 1e-3 && sy > 1e-3 && sz > 1e-3; };
const lerpV = (a, b, t, out = V()) => out.lerpVectors(a, b, t);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the development process as a loop; the program grows a layer every lap ----------
  {
    const X = ST.loop, R = 3.4, cx = X - 2.2, cy = 0.2;
    const ang = j => Math.PI / 2 - j * Math.PI / 2;            // investigating on top, then clockwise
    const at = (a, r = R) => V(cx + r * Math.cos(a), cy + r * Math.sin(a), 0);
    const ph = asm('phases', root, { title: "El proceso de desarrollo", sub: "cuatro fases, revisadas en cada vuelta" });
    part(ph, new THREE.TorusGeometry(R, 0.05, 8, 140), { pal: 'dark', tone: 'lo', name: "El bucle", pos: [cx, cy, 0] });
    const st = M.PHASES.map((n, j) => part(ph, box(1.5, 0.7, 0.9, 0.08), { pal: 'paper', tone: 'mid', name: cap(n), pos: at(ang(j)).toArray(), ex: at(ang(j), 1.3).sub(at(ang(j), 0)).toArray() }));
    // which way round: a cone between each pair of stations
    for (let j = 0; j < 4; j++) {
      const a = ang(j) - Math.PI / 4, c = part(ph, new THREE.ConeGeometry(0.13, 0.32, 20), { pal: 'dark', tone: 'lo', name: "El bucle", pos: at(a).toArray() });
      c.quaternion.setFromUnitVectors(V(0, 1, 0), V(Math.sin(a), -Math.cos(a), 0)); c.userData.home = c.position.clone();
    }
    const wk = asm('work', root, { title: "El trabajo en curso", sub: "en una fase a la vez" });
    const tok = mover(wk, new THREE.SphereGeometry(0.3, 28, 18), { pal: 'red', tone: 'hi', name: "El trabajo en curso" });
    const ar = asm('artifact', root, { title: "El programa", sub: "más completo después de cada vuelta" });
    const layers = Array.from({ length: M.LAPS }, (_, j) => mover(ar, cube, { pal: 'blue', tone: 'mid', name: `Versión ${j + 1}` }));
    let a = M.loopAt(0);
    const lpos = [V(0, 0.75, 0), V(1.55, 0, 0), V(0, -0.75, 0), V(-1.55, 0, 0)];
    labels.push(...M.PHASES.map((n, j) => mark(n.replace(' and ', ' and<br>'), at(ang(j)).add(lpos[j]).add(V(0, 0, 0.5)), j % 2 ? 'mark' : 'mark')),
      ...layers.map((_, j) => live(() => a.built - j > 0.5 && a.fade < 0.5 ? V(cx + 1.05, cy - 0.98 + j * 0.62, 0.7) : null, () => `version ${j + 1}`, "vec blue lft")),
      live(() => V(cx, cy - 1.75, 0.6), () => `vuelta ${a.lap + 1} de ${M.LAPS}`, "vec grey"),
      mark("<i>el programa</i>", V(cx, cy + 1.25, 0.6), "vec blue"));
    ups.push(s => {
      a = M.loopAt(M.U(s, 'loop'));
      const th = ang(0) - 2 * Math.PI * (a.q - 0.125);
      tok.position.copy(at(th)).setZ(0.55); tok.visible = a.fade < 0.5;
      st.forEach((m, j) => { m.material = j === a.phase && a.fade < 0.2 ? RED : PAPER; });
      layers.forEach((m, j) => { const g = Math.min(Math.max(a.built - j, 0), 1) * (1 - a.fade); place(m, cx, cy - 1.25 + j * 0.62 + 0.27 * g, 0, 1.8, 0.54 * g, 1.1); });
    });
  }

  // ---------- 1.1 perspectives: what one developer thinks of, then a team, then its users ----------
  {
    const X = ST.persp, gx = X + 2.0, gy = 1.0, gap = 1.25;
    const cs = asm('cases', root, { title: "Casos por manejar", sub: `${M.CASES} necesidades y situaciones (hipotéticas)` });
    const tiles = Array.from({ length: M.CASES }, (_, t) => mover(cs, box(1.05, 1.05, 0.22, 0.05), { pal: 'paper', tone: 'mid', name: `Caso ${t + 1}` }));
    tiles.forEach((m, t) => m.position.set(gx + (t % 4 - 1.5) * gap, gy + (1 - Math.floor(t / 4)) * gap, 0));
    const first = Array.from({ length: M.CASES }, (_, t) => M.PEOPLE.findIndex(p => p.sees.includes(t)));
    const tm = asm('team', root, { title: "El equipo y sus usuarios", sub: "cada uno agrega lo que los demás pasaron por alto" });
    const xs = [X - 5.2, X - 3.8, X - 2.4, X - 0.6];
    const pw = M.PEOPLE.map((p, j) => j < 3 ? [pawn(tm, p.name, xs[j], -3.4)] : [pawn(tm, p.name, xs[j] - 0.35, -3.4, 0, 0.8), pawn(tm, p.name, xs[j] + 0.35, -3.4, 0.2, 0.8)]);
    let st = M.perspAt(0);
    const n = () => st.fade > 0.5 ? 0 : M.covered(Math.floor(st.k + 0.5)).size;
    const kx = X - 3.6;
    part(cs, box(0.5, 0.5, 0.15, 0.04), { pal: 'blue', tone: 'lo', name: "Clave: cubierto", pos: [kx, gy + 0.4, 0] });
    part(cs, box(0.5, 0.5, 0.15, 0.04), { pal: 'paper', tone: 'lo', name: "Clave: aún no pensado", pos: [kx, gy - 0.4, 0] });
    labels.push(...M.PEOPLE.map((p, j) => mark(p.name.replace(', ', ',<br>'), V(xs[j], -3.85, 0.5))),
      live(() => V(gx, gy + gap * 1.5 + 0.6, 0), () => `casos considerados: ${n()} de ${M.CASES}`, "vec grey"),
      mark("pensado", V(kx + 0.4, gy + 0.4, 0.1), "mark lft"), mark("aún no", V(kx + 0.4, gy - 0.4, 0.1), "mark lft"));
    ups.push(s => {
      st = M.perspAt(M.U(s, 'persp'));
      const on = st.fade < 0.5;
      pw.forEach((ps, j) => { const act = on && st.k > j + 0.02 && st.k < j + 0.98; ps.forEach(p => { p.set(act ? RED : PAPER); p.position.y = -3.4 + (act ? 0.25 : 0); }); });
      tiles.forEach((m, t) => {
        const g = on ? Math.min(Math.max(st.k - first[t], 0), 1) : 0, now = st.k > first[t] && st.k < first[t] + 1;
        m.material = g > 0.5 ? (now ? RED : BLUE) : PAPER; m.position.z = g > 0 && g < 1 ? Math.sin(Math.PI * g) * 0.5 : 0;
      });
    });
  }

  // ---------- 1.1 pair programming: the driver types, the navigator reviews; they swap ----------
  {
    const X = ST.pair, top = 2.35, lh = 0.4;
    const dk = asm('desk', root, { title: "Una computadora", sub: "compartida por la pareja" });
    sheet(dk, 5.0, 3.6, X, 1.2, -0.4, { name: "Pantalla", pal: 'board', tone: 'mid', d: 0.12 });
    part(dk, box(0.3, 1.2, 0.3, 0.04), { pal: 'base', tone: 'lo', name: "Soporte", pos: [X, -1.15, -0.45] });
    part(dk, box(9.0, 0.16, 2.6, 0.04), { pal: 'base', tone: 'lo', name: "Pupitre", pos: [X, -1.82, 0.3] });
    part(dk, box(1.8, 0.1, 0.7, 0.04), { pal: 'dark', tone: 'mid', name: "Teclado", pos: [X - 2.9, -1.68, 0.9] });
    const pr = asm('pair', root, { title: "La pareja", sub: "conductor y navegante, intercambiando" });
    const seat = [V(X - 2.9, -1.7, 1.9), V(X + 2.9, -1.7, 1.9)];
    const A = pawn(pr, "Estudiante A", 0, 0), B = pawn(pr, "Estudiante B", 0, 0);
    let p = M.pairAt(0);
    const posOf = (who, out) => { const t = who === A ? p.swap : 1 - p.swap; lerpV(seat[0], seat[1], t, out); out.z += (who === A ? 1 : -1) * Math.sin(Math.PI * p.swap) * 1.1; out.y += Math.sin(Math.PI * p.swap) * 0.3; return out; };
    labels.push(...codeLabels(M.PAIR_LINES, [X - 2.0, top, -0.3], { lh, now: () => p.fade > 0.5 ? -1 : p.lines - 1, hide: i => p.fade > 0.5 || i >= p.lines }),
      mark("conductor: en el teclado, escribiendo", V(seat[0].x, -2.35, 2.2), "vec red"), mark("navegante: revisando cada línea", V(seat[1].x, -2.35, 2.2), "vec blue"),
      live(() => posOf(A, V()).add(V(0, 1.95, 0)), () => 'A', "vec grey"), live(() => posOf(B, V()).add(V(0, 1.95, 0)), () => 'B', "vec grey"));
    const tmp = V();
    ups.push(s => {
      p = M.pairAt(M.U(s, 'pair'));
      A.position.copy(posOf(A, tmp)); B.position.copy(posOf(B, tmp));
      // the role goes with the seat: whoever is at the keyboard drives
      const aDrives = p.swap < 0.5;
      A.set(aDrives ? RED : BLUE); B.set(aDrives ? BLUE : RED);
    });
  }

  // ---------- 1.2 a program, run on two sets of inputs: lines, variables, input and output ----------
  {
    const X = ST.prog, top = 1.75, lh = 0.42, x0 = X - 5.0;
    const cd = asm('program', root, { title: "El programa", sub: `${M.AVG.length} instrucciones` });
    sheet(cd, 4.6, 3.6, X - 3.15, 0.5, -0.1, { name: "Programa" });
    const sg = asm('segment', root, { title: "Un segmento de código", sub: "parte del programa: el ciclo" });
    const yL = i => top - i * lh, bx = x0 + 2.55;
    const br = rod(sg, { r: 0.03, pal: 'blue', tone: 'hi', name: "Segmento de código" }); setRod(br, V(bx, yL(M.AVG_SEG[0]) + 0.15, 0), V(bx, yL(M.AVG_SEG[1]) - 0.15, 0));
    for (const i of M.AVG_SEG) setRod(rod(sg, { r: 0.03, pal: 'blue', tone: 'hi', name: "Segmento de código" }), V(bx - 0.2, yL(i) + (i === M.AVG_SEG[0] ? 0.15 : -0.15), 0), V(bx + 0.015, yL(i) + (i === M.AVG_SEG[0] ? 0.15 : -0.15), 0));
    const mem = asm('vars', root, { title: "Variables", sub: "total y n" });
    const cx = X + 1.0;
    ['total', 'n'].forEach((nm, j) => part(mem, box(1.3, 0.8, 0.5, 0.04), { pal: 'paper', tone: 'mid', name: `Variable ${nm}`, pos: [cx, 1.5 - j * 1.6, 0] }));
    const io = asm('avgio', root, { title: "Entrada y salida", sub: "escrita por el usuario; mostrada en la pantalla" });
    const toks = [0, 1, 2].map(j => mover(io, box(0.62, 0.62, 0.4, 0.05), { pal: 'red', tone: 'mid', name: `Entrada ${j + 1}` }));
    const scr = sheet(io, 1.9, 1.5, X + 3.7, 1.2, 0, { name: "Pantalla", pal: 'board', tone: 'mid', d: 0.12 });
    let g = M.progAt(0), used = 0, fly = -1, flyP = 0;
    const tray = j => V(X + 0.2 + j * 0.85, -2.1, 0), cellN = V(cx, -0.1, 0.4);
    const step = () => g.k >= 0 ? g.tr[g.k] : null;
    labels.push(...codeLabels(M.AVG, [x0, top, 0.05], { lh, now: () => step() ? step().line : -1 }),
      mark("segmento de código", V(bx + 0.15, yL(3), 0), "vec blue lft"),
      ...['total', 'n'].map((nm, j) => mark(nm, V(cx - 0.65, 2.1 - j * 1.6, 0.3), 'code')),
      live(() => V(cx, 1.5, 0.3), () => step() ? num(step().total) : '', 'val'),
      live(() => V(cx, -0.1, 0.3), () => step() ? num(step().n) : '', 'val'),
      ...[0, 1, 2].map(j => live(() => j >= used || j === fly ? toks[j].position.clone().setZ(0.3) : null, () => num(M.AVG_SETS[g.run][j]), 'val')),
      live(() => V(X + 1.05, -2.75, 0), () => `ejecución ${g.run + 1}: lo que escribe el usuario`, 'mark'),
      live(() => V(X + 3.7, 1.2, 0.12), () => step() && step().out !== null ? num(step().out) : '', "val en rojo"),
      mark("la pantalla", V(X + 3.7, 0.2, 0.1)));
    ups.push(s => {
      g = M.progAt(M.U(s, 'prog'));
      // inputs read so far, and the one in flight
      used = 0; fly = -1;
      for (let k = 0; k <= g.k; k++) if (g.tr[k].line === 3) used++;
      if (g.k >= 0 && g.tr[g.k].line === 3 && g.p < 0.6) { fly = used - 1; flyP = M.smooth(g.p / 0.6); }
      toks.forEach((m, j) => {
        if (j === fly) { lerpV(tray(j), cellN, flyP, m.position); m.position.y += Math.sin(Math.PI * flyP) * 0.8; m.visible = flyP < 0.98; }
        else { m.position.copy(tray(j)); m.visible = j >= used; }
      });
      scr.material = step() && step().out !== null ? PAPER : shadeMat('board');
    });
  }

  // ---------- 1.2 inputs in their forms into a program; outputs out; a stored count (prior state) ----------
  {
    const X = ST.io, ys = [1.95, 0.65, -0.65, -1.95];
    const pg = asm('ioprog', root, { title: "El programa", sub: "su salida depende de su entrada y de su estado almacenado" });
    part(pg, box(2.2, 2.4, 1.2, 0.08), { pal: 'paper', tone: 'mid', name: "Programa", pos: [X, 0, 0] });
    part(pg, box(1.0, 0.65, 0.2, 0.04), { pal: 'blue', tone: 'mid', name: "Valor almacenado: count", pos: [X, -0.35, 0.65] });
    const src = asm('inputs', root, { title: "Entradas", sub: "táctil, de audio, visual, de texto; de un usuario o de otro programa" });
    const dst = asm('outputs', root, { title: "Salidas", sub: "enviadas a un dispositivo: visual, de audio, táctil, de texto" });
    const L = X - 3.9, Rr = X + 3.9;
    // the sources: a button, a microphone, a camera, a keyboard
    part(src, cyl(0.34, 0.3, 28), { pal: 'paper', tone: 'mid', name: "Táctil: un botón", pos: [L, ys[0], 0], rot: [Math.PI / 2, 0, 0] });
    part(src, new THREE.SphereGeometry(0.28, 24, 16), { pal: 'paper', tone: 'mid', name: "Micrófono", pos: [L, ys[1] + 0.12, 0] });
    part(src, cyl(0.07, 0.4, 12), { pal: 'dark', tone: 'mid', name: "Micrófono", pos: [L, ys[1] - 0.3, 0] });
    part(src, box(0.7, 0.5, 0.5, 0.05), { pal: 'paper', tone: 'mid', name: "Cámara", pos: [L - 0.1, ys[2], 0] });
    part(src, cyl(0.16, 0.22, 20), { pal: 'dark', tone: 'mid', name: "Lente de la cámara", pos: [L + 0.35, ys[2], 0], rot: [0, 0, Math.PI / 2] });
    part(src, box(1.0, 0.12, 0.5, 0.03), { pal: 'paper', tone: 'mid', name: "Teclado", pos: [L, ys[3], 0] });
    // the outputs: a screen, a speaker, a vibration motor (a phone), another program
    part(dst, box(0.9, 0.65, 0.1, 0.03), { pal: 'board', tone: 'mid', name: "Pantalla", pos: [Rr, ys[0], 0] });
    part(dst, new THREE.ConeGeometry(0.3, 0.45, 24, 1, true), { pal: 'paper', tone: 'mid', name: "Bocina", pos: [Rr, ys[1], 0], rot: [0, 0, -Math.PI / 2] });
    const buzz = mover(dst, box(0.42, 0.75, 0.12, 0.05), { pal: 'paper', tone: 'mid', name: "Teléfono, vibrando" });
    part(dst, box(0.8, 0.55, 0.55, 0.05), { pal: 'paper', tone: 'mid', name: "Otro programa", pos: [Rr, ys[3], 0] });
    const flow = asm('data', root, { title: "Datos", sub: "enviado al programa y desde él" });
    const tin = mover(flow, box(0.34, 0.34, 0.34, 0.04), { pal: 'red', tone: 'hi', name: "Datos de entrada" });
    const tout = mover(flow, box(0.34, 0.34, 0.34, 0.04), { pal: 'red', tone: 'hi', name: "Datos de salida" });
    for (const y of ys) { link(root, V(L + 0.6, y, 0), V(X - 1.2, y * 0.3, 0)); link(root, V(X + 1.2, y * 0.3, 0), V(Rr - 0.6, y, 0)); }
    let st = M.ioAt(0);
    const SHORT_IN = ['touch', 'speech', 'camera', 'typing'], SHORT_OUT = ['screen', 'sound', 'vibration', "hacia un programa"];
    labels.push(...M.INS.map(([f], j) => mark(`<b>${f}</b><br>${SHORT_IN[j]}`, V(L - 0.6, ys[j], 0), "mark rgt")),
      ...M.OUTS.map(([f], j) => mark(`<b>${f}</b><br>${SHORT_OUT[j]}`, V(Rr + 0.6, ys[j], 0), "mark lft")),
      mark('program', V(X, 0.75, 0.62), 'mark'), mark('count', V(X - 0.32, -0.95, 0.65), 'code'),
      live(() => V(X, -0.35, 0.8), () => `${st.count}`, 'val'));
    const a = V(), b = V();
    ups.push(s => {
      st = M.ioAt(M.U(s, 'io'));
      const y = ys[st.k];
      lerpV(a.set(L + 0.5, y, 0.3), b.set(X - 1.1, y * 0.3, 0.3), st.inp, tin.position); tin.visible = st.inp > 0.01 && st.inp < 0.99;
      lerpV(a.set(X + 1.1, y * 0.3, 0.3), b.set(Rr - 0.5, y, 0.3), st.out, tout.position); tout.visible = st.out > 0.01 && st.out < 0.99;
      buzz.position.set(Rr + (st.k === 2 && st.out > 0.95 ? Math.sin(s.c * 60) * 0.04 : 0), ys[2], 0);
    });
  }

  // ---------- 1.2 events: a start, clicks and a key press, each running its own procedure ----------
  {
    const X = ST.events, top = 3.0, lh = 0.36, x0 = X - 2.6;
    const cd = asm('handlers', root, { title: "Manejadores de eventos", sub: "cada uno se ejecuta cuando ocurre su evento" });
    sheet(cd, 4.4, 6.6, X - 0.95, top - 8 * lh, -0.1, { name: "Programa" });
    const sr = asm('sources', root, { title: "Eventos", sub: "un inicio, un clic, una tecla presionada" });
    const sy = { start: 2.3, click: 0.1, key: -2.1 }, sx = X - 5.0;
    part(sr, box(1.1, 0.7, 0.3, 0.05), { pal: 'paper', tone: 'mid', name: "Inicio del programa", pos: [sx, sy.start, 0] });
    part(sr, box(1.3, 0.25, 1.0, 0.04), { pal: 'base', tone: 'lo', name: "Base del botón", pos: [sx, sy.click - 0.4, 0] });
    const btn = mover(sr, cyl(0.42, 0.3, 28), { pal: 'paper', tone: 'mid', name: "Botón" });
    part(sr, box(1.6, 0.18, 0.8, 0.04), { pal: 'base', tone: 'lo', name: "Teclado", pos: [sx, sy.key - 0.35, 0] });
    const key = mover(sr, box(0.5, 0.25, 0.5, 0.05), { pal: 'paper', tone: 'mid', name: "Clave" });
    const ev = asm('event', root, { title: "El evento", sub: "aporta una entrada; activa su manejador" });
    const tok = mover(ev, new THREE.SphereGeometry(0.2, 20, 14), { pal: 'red', tone: 'hi', name: "Evento" });
    const st = asm('evstate', root, { title: "count, y lo que se muestra", sub: "el estado y la salida del programa" });
    const ox = X + 2.1;
    part(st, box(1.2, 0.8, 0.5, 0.04), { pal: 'paper', tone: 'mid', name: "Variable count", pos: [ox + 0.6, 1.8, 0] });
    const outs = M.EVENTS.map((_, j) => mover(st, box(0.58, 0.58, 0.3, 0.04), { pal: 'paper', tone: 'mid', name: `Valor mostrado ${j + 1}` }));
    let e = M.eventsAt(0);
    const hy = h => top - M.HANDLERS[h].at * lh;
    const cur = () => e.set >= 0 && e.fade < 0.5 ? M.EV_TRACE[e.set] : null;
    labels.push(...codeLabels(M.EV_LINES, [x0, top, 0.05], { lh, now: () => e.fade > 0.5 ? -1 : e.line }),
      mark("el programa se inicia", V(sx, sy.start + 0.7, 0)), mark("un clic en el botón", V(sx, sy.click + 0.75, 0)), mark('a key is pressed', V(sx, sy.key + 0.6, 0)),
      mark('count', V(ox, 2.45, 0.3), 'code'), live(() => V(ox + 0.6, 1.8, 0.3), () => e.cnt >= 0 && e.fade < 0.5 ? num(M.EV_TRACE[e.cnt].count) : '', 'val'),
      mark('displayed', V(ox, 0.35, 0), "mark lft"),
      ...M.EVENTS.map((_, j) => live(() => cur() && j < cur().out.length ? outs[j].position.clone().setZ(0.2) : null, () => num(M.EV_TRACE[j].count), 'val')),
      live(() => V(ox, -1.0, 0), () => e.k >= 0 && e.fade < 0.5 ? `evento ${e.k + 1}:<br>${M.EV_NAME[e.e]}` : '', "vec grey lft"));
    const a = V(), b = V();
    ups.push(s => {
      e = M.eventsAt(M.U(s, 'events'));
      const src = V(sx + 0.8, sy[e.e], 0.3), dst = V(x0 - 0.3, hy(e.e), 0.3);
      lerpV(a.copy(src), b.copy(dst), e.fly, tok.position); tok.position.y += Math.sin(Math.PI * e.fly) * 0.6;
      tok.visible = e.k >= 0 && e.fly > 0.01 && e.fly < 0.99 && e.fade < 0.5;
      const press = e.k >= 0 && e.fly > 0 && e.fly < 0.6 ? Math.sin(Math.PI * Math.min(e.fly / 0.6, 1)) : 0;
      btn.position.set(sx, sy.click - 0.12 - (e.e === 'click' ? press * 0.12 : 0), 0); btn.material = e.e === 'click' && press > 0.1 ? RED : PAPER;
      key.position.set(sx, sy.key - 0.13 - (e.e === 'key' ? press * 0.1 : 0), 0); key.material = e.e === 'key' && press > 0.1 ? RED : PAPER;
      const n = cur() ? cur().out.length : 0;
      outs.forEach((m, j) => { m.position.set(ox + 0.3 + j * 0.66, -0.2, 0); m.visible = j < n; m.material = j === n - 1 ? RED : PAPER; });
    });
  }

  // ---------- 1.3 development processes: incremental (top) and iterative (bottom) ----------
  {
    const X = ST.process, yI = 1.6, yT = -2.2, sx = j => X - 0.6 + j * 1.55, bench = X - 5.0, W = 1.25, D = 0.8;
    const inc = asm('incremental', root, { title: "Incremental", sub: "una pieza a la vez, cada una probada antes de unirse" });
    part(inc, box(6.8, 0.14, 1.2, 0.03), { pal: 'base', tone: 'lo', name: "El todo", pos: [X + 1.73, yI - 0.07, 0] });
    part(inc, box(1.8, 0.14, 1.2, 0.03), { pal: 'base', tone: 'lo', name: "Mesa de trabajo", pos: [bench, yI - 0.07, 0] });
    const pi = M.MODULES.map(n => mover(inc, cube, { pal: 'paper', tone: 'mid', name: `Pieza: ${n}` }));
    const lamp = mover(inc, new THREE.SphereGeometry(0.16, 20, 14), { pal: 'paper', tone: 'mid', name: "Prueba" });
    const it = asm('iterative', root, { title: "Iterativo", sub: "el programa completo, revisado después de cada ronda de retroalimentación" });
    part(it, box(6.8, 0.14, 1.2, 0.03), { pal: 'base', tone: 'lo', name: "El todo", pos: [X + 1.73, yT - 0.07, 0] });
    const pt = M.MODULES.map(n => mover(it, cube, { pal: 'blue', tone: 'mid', name: `Pieza: ${n}` }));
    // the feedback loop: an arc from the end of the row back over to its start
    const fb = asm('feedback', root, { title: "Retroalimentación", sub: "las pruebas y la reflexión devuelven el trabajo" });
    const arc = new THREE.QuadraticBezierCurve3(V(X + 5.0, yT + 0.4, 0), V(X + 1.7, yT + 2.6, 0), V(X - 1.6, yT + 0.4, 0));
    const fbArc = part(fb, new THREE.TubeGeometry(arc, 48, 0.035, 8), { pal: 'dark', tone: 'mid', name: "Retroalimentación" });
    const fbTip = part(fb, new THREE.ConeGeometry(0.12, 0.3, 20), { pal: 'dark', tone: 'mid', name: "Retroalimentación", pos: arc.getPoint(1).toArray() });
    fbTip.quaternion.setFromUnitVectors(V(0, 1, 0), arc.getTangent(1)); fbTip.userData.home = fbTip.position.clone();
    let p = M.processAt(0);
    labels.push(mark('incremental', V(X - 5.9, yI + 1.7, 0), 'board'), mark('iterative', V(X - 5.9, yT + 1.7, 0), 'board'),
      mark("construir, probar", V(bench, yI - 0.5, 0.6)), ...M.MODULES.map((n, j) => mark(n, V(sx(j), yI - 0.5, 0.6))), ...M.MODULES.map((n, j) => mark(n, V(sx(j), yT - 0.5, 0.6))),
      live(() => V(X + 1.7, yT + 2.0, 0), () => p.feedback && p.fade < 0.5 ? 'feedback' : '', "vec red"),
      live(() => V(X + 5.4, yT + 0.6, 0), () => p.fade > 0.5 || p.k < 0 ? '' : `pass ${p.k + 1}`, "vec blue"),
      live(() => V(X + 5.4, yI + 0.6, 0), () => p.fade > 0.5 || p.k < 0 ? '' : `piece ${p.k + 1}`, "vec red"));
    ups.push(s => {
      p = M.processAt(M.U(s, 'process'));
      const f = 1 - p.fade;
      p.inc.forEach((q, j) => {
        const x = q.join > 0 ? bench + (sx(j) - bench) * q.join : bench, y = yI + Math.sin(Math.PI * q.join) * 0.7, h = 1.0 * q.build * f;
        place(pi[j], x, y + h / 2, 0, W, h, D);
        pi[j].material = j === p.k && q.join < 1 ? RED : BLUE;
      });
      const tested = p.k >= 0 && p.inc[p.k].test > 0.5 && p.inc[p.k].join < 0.5;
      lamp.position.set(bench + 0.75, yI + 0.25, 0.65); lamp.material = tested ? BLUE : PAPER; lamp.visible = f > 0.5;
      // completeness of every piece: rough at first, a step more after each pass
      const c = (0.25 + 0.75 * Math.min(p.it, 4) / 4) * f;
      pt.forEach((m, j) => place(m, sx(j), yT + c * 0.6, 0, W, 1.2 * c, D));
      fbArc.material = fbTip.material = p.feedback && f > 0.5 ? RED : DARK;
    });
  }

  // ---------- 1.3 investigation → specification → storyboard and modules (a hypothetical room-booking app) ----------
  {
    const X = ST.design, ix = X - 5.6, spx = X - 5.6, spy = -1.3;
    const iv = asm('investigate', root, { title: "Investigación", sub: "lo que necesitan los usuarios; las restricciones del programa" });
    const iy = j => 2.85 - j * 0.62;
    const cards = M.INVESTIGATE.map(n => mover(iv, cube, { pal: 'paper', tone: 'mid', name: cap(n) }));
    const sp = asm('spec', root, { title: "La especificación", sub: "define los requisitos" });
    const spec = mover(sp, cube, { pal: 'paper', tone: 'mid', name: "Especificación" });
    const sb = asm('storyboard', root, { title: "El guion gráfico (storyboard)", sub: "la interfaz de usuario, pantalla por pantalla" });
    const px = [X - 2.1, X + 0.9, X + 3.9], py = 0.9;
    const phones = px.map((x, j) => {
      const g = new THREE.Group(); sb.add(g); g.position.set(x, py, 0);
      part(g, box(2.1, 3.2, 0.1, 0.06), { pal: 'board', tone: 'mid', name: `Pantalla ${j + 1}: ${M.SCREENS[j]}` });
      part(g, box(1.8, 0.36, 0.04, 0.02), { pal: 'base', tone: 'lo', name: "Barra de título", pos: [0, 1.2, 0.07] });
      for (let r = 0; r < 3; r++) part(g, box(1.8, 0.34, 0.05, 0.02), { pal: 'paper', tone: 'lo', name: j === 1 ? "Un salón libre" : "Contenido", pos: [0, 0.55 - r * 0.48, 0.07] });
      part(g, box(1.0, 0.34, 0.08, 0.03), { pal: 'blue', tone: 'mid', name: "Botón", pos: [0, -1.1, 0.08] });
      return g;
    });
    for (let j = 0; j < 2; j++) link(sb, V(px[j] + 1.12, py, 0), V(px[j + 1] - 1.12, py, 0));
    const cur = mover(sb, new THREE.SphereGeometry(0.14, 20, 14), { pal: 'red', tone: 'hi', name: "El toque del usuario" });
    const md = asm('modules', root, { title: "Módulos", sub: "componentes funcionales, uno por requisito" });
    const mods = M.MODS.map(n => mover(md, cube, { pal: 'paper', tone: 'mid', name: `Módulo: ${n}` }));
    link(root, V(ix, iy(3) - 0.4, 0), V(spx, spy + 1.35, 0)); link(root, V(spx + 1.6, spy + 0.4, 0), V(px[0] - 1.12, py - 0.4, 0));
    let d = M.designAt(0);
    const show = v => d.fade < 0.5 && v > 0.5;
    labels.push(mark('investigation', V(ix - 1.2, 3.55, 0), 'board'), mark('specification', V(spx - 1.4, spy - 1.45, 0), 'board'), mark('storyboard', V(px[0] - 1.05, 3.0, 0), 'board'), mark('modules', V(px[0] - 1.05, -1.8, 0), 'board'),
      ...M.INVESTIGATE.map((n, j) => live(() => show(d.inv) ? V(ix, iy(j), 0.1) : null, () => n)),
      ...M.REQ_SHORT.map((r, j) => live(() => show(d.spec) ? V(spx - 1.25, spy + 0.6 - j * 0.6, 0.1) : null, () => r, "mark lft")),
      ...M.SCREENS.map((n, j) => live(() => show(d.board) ? V(px[j], py + 1.2, 0.12) : null, () => n, 'mark')),
      ...M.MODS.map((n, j) => live(() => show(d.mods) ? V(px[j], -3.05, 0.32) : null, () => n, 'mark')));
    ups.push(s => {
      d = M.designAt(M.U(s, 'design'));
      const f = 1 - d.fade;
      cards.forEach((m, j) => { const g = Math.min(Math.max(d.inv * 4 - j, 0), 1) * f; place(m, ix, iy(j), 0, 2.4, 0.5 * g, 0.08); });
      place(spec, spx, spy, -0.05, 2.9, 2.2 * d.spec * f, 0.08);
      phones.forEach((g, j) => { const v = Math.min(Math.max(d.board * 3 - j, 0), 1) * f; g.scale.set(v || 1e-3, v || 1e-3, 1); g.visible = v > 0.01; });
      mods.forEach((m, j) => { const v = d.mods * f; place(m, px[j], -2.45, 0, 2.3 * v, 0.55 * v, 0.5); m.material = d.tap.k === j && d.tap.p < 0.9 && f > 0.5 ? RED : PAPER; });
      // the tap: to screen k's button, press, on to the next screen
      const k = d.tap.k, q = d.tap.p;
      cur.visible = k >= 0 && f > 0.5;
      if (cur.visible) cur.position.set(px[k] + 0.9 - 0.9 * M.ss(0, 0.4, q), py - 1.1 - 0.5 + 0.5 * M.ss(0, 0.4, q), 0.35 - 0.2 * Math.sin(Math.PI * M.ss(0.4, 0.7, q)));
    });
  }

  // ---------- 1.3 documentation written with the code; a segment from another source, acknowledged ----------
  {
    const X = ST.docs, top = 2.7, lh = 0.38, x0 = X - 6.0, srcX = X + 2.6, srcY = 3.4;
    const cd = asm('doccode', root, { title: "El programa", sub: "dos procedimientos" });
    sheet(cd, 5.0, 5.8, x0 + 2.2, top - 6.5 * lh, -0.1, { name: "Programa" });
    const dc = asm('docs', root, { title: "Documentación", sub: "qué hace cada parte y de dónde viene" });
    const doc = mover(dc, cube, { pal: 'paper', tone: 'mid', name: "Documentación: average" });
    const ack = mover(dc, cube, { pal: 'paper', tone: 'mid', name: "Reconocimiento: isEven" });
    const tag = mover(dc, cube, { pal: 'blue', tone: 'mid', name: "Acuse de recibo" });
    const os = asm('source', root, { title: "Otra fuente", sub: "código que escribió alguien más" });
    part(os, box(3.4, 1.9, 0.06, 0.02), { pal: 'board', tone: 'lo', name: "Otra fuente", pos: [srcX + 1.3, srcY - 0.55, -0.1] });
    let d = M.docsAt(0);
    const [a0] = M.DOC_ACK, yAck = i => top - i * lh;
    const ackAt = i => { const t = M.smooth(d.ack); return V(srcX + (x0 - srcX) * t, srcY - (i - a0) * lh + (yAck(i) - (srcY - (i - a0) * lh)) * t, 0.08); };
    const lines = M.DOC_LINES.map((l, i) => i >= a0 ? { html: `<span class="b">${esc(l)}</span>` } : l);
    const own = codeLabels(lines.slice(0, a0), [x0, top, 0.05], { lh, hide: i => d.fade > 0.5 || i >= d.lines, now: () => d.lines < M.DOC_OWN[1] ? d.lines - 1 : -1 });
    const ext = lines.slice(a0).map((l, j) => ({ cls: 'code', html: l.html, at: () => d.fade > 0.5 ? null : ackAt(a0 + j) }));
    const docY = top - 4 * lh, ackY = top - (a0 + 1.5) * lh, dx = X + 1.4, cw = 3.2;
    labels.push(...own, ...ext,
      live(() => d.doc > 0.6 && d.fade < 0.5 ? V(dx - cw / 2 + 0.25, docY, 0.1) : null, () => "<b>average(numList)</b><br>la media de los números<br>de numList; de nuestro equipo", "mark lft"),
      live(() => d.ackDoc > 0.6 && d.fade < 0.5 ? V(dx - cw / 2 + 0.25, ackY, 0.1) : null, () => "<b>isEven(n)</b><br>true si n es par; adaptado<br>de: nombre del autor, fuente", "mark lft"),
      mark("otra fuente", V(srcX + 1.3, srcY + 0.65, 0), 'mark'));
    ups.push(s => {
      d = M.docsAt(M.U(s, 'docs'));
      const f = 1 - d.fade;
      place(doc, dx, docY, 0, cw, 1.4 * Math.min(d.doc * 1.4, 1) * f, 0.08);
      place(ack, dx, ackY, 0, cw, 1.4 * d.ackDoc * f, 0.08);
      place(tag, dx - cw / 2, ackY, 0.04, 0.14, 1.4 * d.ackDoc * f, 0.12);
    });
  }

  // ---------- 1.4 three programs, three kinds of error: when each one shows itself ----------
  {
    const X = ST.errors, lh = 0.4;
    const keys = ['syntax', 'runtime', 'logic'], titles = ["Un error de sintaxis", "Un error en tiempo de ejecución", "Un error lógico"];
    const subs = ["se encuentra antes de que corra el programa", "detiene el programa mientras se ejecuta", "el programa se ejecuta, pero hace lo incorrecto"];
    // two lanes on top, one below; the fourth corner holds what every program should display
    const LX = [X - 5.9, X + 0.5, X - 5.9], LY = [4.0, 4.0, -0.9];
    let e = M.errorsAt(0);
    const at = j => { const T = M.LANE_TR[j]; if (j === 0 || e.r.k < 0) return null; return T.st[Math.min(e.r.k, T.st.length - 1)]; };
    const over = j => j > 0 && e.r.k >= M.LANE_TR[j].st.length;
    const bars = [];
    M.LANES.forEach((L, j) => {
      const g = asm(keys[j], root, { title: titles[j], sub: subs[j] }), lx = LX[j], top = LY[j];
      sheet(g, 5.4, 3.4, lx + 2.4, top - 3 * lh, -0.1, { name: titles[j] });
      bars.push(mover(g, box(5.2, lh * 0.9, 0.04, 0.01), { pal: 'red', tone: 'lo', name: j === 0 ? "Las reglas del lenguaje, verificadas" : "La línea en ejecución", mat: shadeMat('red', { opacity: 0.18 }) }));
      const now = () => { if (e.fade > 0.5) return -1; if (j === 0) return e.scan >= 1 ? L.bad : -1; const s = at(j); return s ? s.line : -1; };
      labels.push(mark(L.kind, V(lx - 0.2, top + 0.65, 0), 'board'), ...codeLabels(L.lines, [lx, top, 0.05], { lh, now }),
        live(() => V(lx - 0.2, top - 7.4 * lh, 0), () => {
          if (e.fade > 0.5) return '';
          if (j === 0) return e.scan >= 1 ? `nada se ejecuta: las reglas se rompen en la línea ${L.bad + 1}` : "verificando las reglas del lenguaje…";
          const s = at(j); return `displays: ${(s ? s.out : []).join(' ')}`;
        }, "mark lft"),
        live(() => V(lx - 0.2, top - 8.6 * lh, 0), () => {
          if (e.fade > 0.5 || j === 0) return '';
          const s = at(j);
          if (j === 1) return s && s.err ? `se detiene: índice ${M.SCORES.length + 1}, pero la lista tiene ${M.SCORES.length} elementos` : '';
          return over(j) ? "termina normalmente, con una calificación de menos" : '';
        }, "vec red lft"));
    });
    const ex = asm('expect', root, { title: "Lo que debe mostrar cada uno", sub: "la salida esperada" });
    sheet(ex, 4.0, 1.4, X + 2.9, -1.6, -0.1, { name: "Salida esperada", pal: 'paper', tone: 'lo' });
    labels.push(mark("salida esperada", V(X + 2.9, -1.1, 0.05), 'mark'), mark(M.SCORES.join(' '), V(X + 2.9, -1.75, 0.05), "vec blue"));
    ups.push(s => {
      e = M.errorsAt(M.U(s, 'errors'));
      bars.forEach((b, j) => {
        let line = -1;
        if (j === 0) line = e.scan > 0 && e.scan < 1 ? M.LANES[0].bad * e.scan : e.scan >= 1 ? M.LANES[0].bad : -1;
        else { const st = at(j); line = st ? st.line : -1; }
        b.visible = line >= 0 && e.fade < 0.5; b.position.set(LX[j] + 2.4, LY[j] - line * lh, 0.0);
      });
    });
  }

  // ---------- 1.4 overflow: a 4-bit store counting up until the number does not fit ----------
  {
    const X = ST.overflow, w = 1.1, x = j => X - 1.0 + (j - 1.5) * w * 1.15;
    const rg = asm('register', root, { title: "Un almacén de 4 bits", sub: `números enteros de 0 a ${M.BIG} (un lenguaje hipotético)` });
    part(rg, box(5.4, 0.16, 1.6, 0.03), { pal: 'base', tone: 'lo', name: "El almacén", pos: [X - 1.0, -0.72, 0] });
    part(rg, box(0.12, 1.7, 1.6, 0.03), { pal: 'ink', tone: 'mid', name: "Su extremo izquierdo", pos: [X - 1.0 - 2.7, 0.05, 0] });
    part(rg, box(0.12, 1.7, 1.6, 0.03), { pal: 'ink', tone: 'mid', name: "Su extremo derecho", pos: [X - 1.0 + 2.7, 0.05, 0] });
    const tiles = [0, 1, 2, 3].map(j => mover(rg, box(w, w, w, 0.06), { pal: 'paper', tone: 'mid', name: `Bit con valor ${2 ** (3 - j)}` }));
    const ov = asm('overflow', root, { title: "Desbordamiento", sub: "el número necesita un bit que el almacén no tiene" });
    const extra = mover(ov, box(w, w, w, 0.06), { pal: 'red', tone: 'hi', name: "El quinto bit" });
    let o = M.overflowAt(0), prev = M.bits(M.OV_FROM);
    const shown = () => M.bits(o.over ? 0 : o.v).split('');
    labels.push(...[0, 1, 2, 3].map(j => mark(`${2 ** (3 - j)}`, V(x(j), -1.15, 0.8), 'tick')),
      ...[0, 1, 2, 3].map(j => live(() => o.fade > 0.5 ? null : V(x(j), 0, w / 2 + 0.05), () => shown()[j], 'val')),
      live(() => V(X - 1.0, 1.75, 0), () => o.fade > 0.5 ? '' : o.over ? `${M.BIG} + 1 = ${M.BIG + 1}: necesita ${M.BITS + 1} bits` : `${o.v} = ${M.bits(o.v)}`, 'board'),
      live(() => o.over && o.pop > 0.3 && o.fade < 0.5 ? extra.position.clone().setZ(w / 2 + 0.05) : null, () => '1', 'val'),
      live(() => o.over && o.pop > 0.6 && o.fade < 0.5 ? V(x(0) - 1.3, -1.75, 0) : null, () => "error de desbordamiento", "vec red"),
      mark("valores posicionales", V(X - 1.0 + 3.5, -1.15, 0.8), 'tick'));
    ups.push(s => {
      o = M.overflowAt(M.U(s, 'overflow'));
      const now = M.bits(o.over ? 0 : Math.min(o.v, M.BIG)), was = M.bits(Math.min(Math.max(o.v - 1, M.OV_FROM), M.BIG));
      tiles.forEach((m, j) => {
        const flip = now[j] !== was[j] && o.v > M.OV_FROM ? M.ss(0, 0.3, o.p) : 1;
        m.position.set(x(j), 0, 0); m.rotation.x = flip < 1 ? Math.PI * flip : 0;
        m.material = o.fade > 0.5 ? PAPER : (flip < 0.5 ? was[j] : now[j]) === '1' ? BLUE : PAPER;
      });
      extra.visible = o.over && o.pop > 0.01 && o.fade < 0.5;
      extra.position.set(x(0) - w * 1.15 - 0.2, -0.15 + 1.1 * Math.sin(Math.PI * 0.5 * o.pop), 0.4 * o.pop);
      extra.rotation.z = 0.35 * o.pop;
    });
  }

  // ---------- 1.4 testing: price(age) on six defined inputs; the boundary row fails ----------
  {
    const X = ST.testing, top = 1.6, lh = 0.42, x0 = X - 6.1, tx = X - 0.6, rh = 0.7, cols = [tx + 0.75, tx + 2.25, tx + 3.75];
    const cd = asm('pricecode', root, { title: 'price(age)', sub: "el procedimiento bajo prueba" });
    sheet(cd, 4.9, 4.0, x0 + 2.2, top - 3.5 * lh, -0.1, { name: "Procedimiento" });
    const tb = asm('tests', root, { title: "Casos de prueba", sub: "entradas definidas y sus salidas esperadas" });
    const rows = M.TEST_ROWS.map(r => mover(tb, box(4.5, rh * 0.86, 0.14, 0.03), { pal: 'paper', tone: 'mid', name: `Prueba: edad ${r.age}` }));
    const tok = mover(tb, box(0.3, 0.3, 0.3, 0.04), { pal: 'red', tone: 'hi', name: "La entrada" });
    let t = M.testingAt(0);
    const ry = j => top - 0.2 - j * rh;
    const now = () => { if (t.k < 0 || t.fade > 0.5 || t.p < 0.3 || t.p > 0.8) return -1; const r = M.TEST_ROWS[t.k]; return t.p < 0.55 ? M.PRICE_BAD : r.got === M.TICKET.low ? 4 : 6; };
    const done = j => t.fade < 0.5 && (j < t.k || (j === t.k && t.p > 0.8));
    labels.push(...codeLabels(M.PRICE_LINES, [x0, top, 0.05], { lh, now }),
      ...['age', 'expected', 'actual'].map((h, c) => mark(h, V(cols[c], top + 0.5, 0), 'mark')),
      ...M.TEST_ROWS.flatMap((r, j) => [mark(`${r.age}`, V(cols[0], ry(j), 0.12), 'val'), mark(`$${r.want}`, V(cols[1], ry(j), 0.12), 'val blue'),
        live(() => done(j) ? V(cols[2], ry(j), 0.12) : null, () => `$${r.got}`, r.ok ? 'val' : "val en rojo")]),
      mark(`requisito: menores de ${M.TICKET.child}, o de ${M.TICKET.senior} en adelante, $${M.TICKET.low};<br>todos los demás, $${M.TICKET.full}`, V(tx + 2.25, top + 1.35, 0), 'mark'),
      live(() => done(M.TESTS.indexOf(M.FAILS[0])) ? V(cols[2] + 1.05, ry(M.TESTS.indexOf(M.FAILS[0])), 0.12) : null, () => 'fails', "vec red lft"));
    const a = V(), b = V();
    ups.push(s => {
      t = M.testingAt(M.U(s, 'testing'));
      rows.forEach((m, j) => { m.position.set(tx + 2.25, ry(j), 0); const r = M.TEST_ROWS[j]; m.material = done(j) ? (r.ok ? BLUE : RED) : PAPER; m.userData.part = `Test: age ${r.age}, ${done(j) ? (r.ok ? 'passes' : 'fails') : "aún sin ejecutar"}`; });
      const q = t.p < 0.3 ? M.ss(0, 0.3, t.p) : t.p > 0.8 ? 1 - M.ss(0.8, 0.98, t.p) : 1;
      tok.visible = t.k >= 0 && t.fade < 0.5 && q > 0.02 && q < 0.98;
      if (tok.visible) { lerpV(a.set(cols[0] - 0.6, ry(t.k), 0.3), b.set(x0 + 4.4, top, 0.3), q, tok.position); tok.position.y += Math.sin(Math.PI * q) * 0.5; }
    });
  }

  // ---------- 1.4 finding and fixing: findMax with an extra DISPLAY; the variables as it runs; then the fix ----------
  {
    const X = ST.debug, top = 2.6, lh = 0.38, x0 = X - 7.0, rx = X + 0.4;
    const cd = asm('maxcode', root, { title: 'findMax(numList)', sub: "con un DISPLAY agregado para vigilarlo" });
    sheet(cd, 5.6, 5.6, x0 + 2.5, top - 6 * lh, -0.1, { name: "Procedimiento" });
    const ls = asm('numlist', root, { title: "numList", sub: "la entrada de prueba" });
    const slots = M.MAX_IN.map((v, j) => part(ls, box(0.85, 0.75, 0.5, 0.04), { pal: 'paper', tone: 'mid', name: `numList[${j + 1}]`, pos: [rx + j * 0.95, 1.9, 0] }));
    const vs = asm('maxvars', root, { title: "Variables", sub: "num y max, como los muestra un depurador" });
    ['num', 'max'].forEach((n, j) => part(vs, box(1.1, 0.75, 0.5, 0.04), { pal: 'paper', tone: 'mid', name: `Variable ${n}`, pos: [rx + 0.2 + j * 2.0, 0.3, 0] }));
    const od = asm('maxout', root, { title: "La salida del DISPLAY adicional", sub: "max después de cada elemento" });
    const outs = M.MAX_IN.map((_, j) => mover(od, box(0.8, 0.6, 0.3, 0.04), { pal: 'paper', tone: 'mid', name: `Valor mostrado ${j + 1}` }));
    let d = M.debugAt(0);
    const st = () => d.k >= 0 && d.fade < 0.5 ? d.tr[d.k] : null;
    const L = M.MAX_LINES.map((l, i) => i === M.MAX_DEBUG ? { html: `<span class="b">${esc(l)}</span>` } : l);
    labels.push(...codeLabels(L, [x0, top, 0.05], { lh, now: () => st() ? st().line : -1, hide: i => i === M.MAX_BAD }),
      { cls: 'code', html: '', at: () => V(x0, top - M.MAX_BAD * lh, 0.05), text: () => { const l = esc(d.run ? M.MAX_FIX : M.MAX_LINES[M.MAX_BAD]), h = d.run ? `<span class="b">${l}</span>` : l; return st() && st().line === M.MAX_BAD ? `<span class="now">${h}</span>` : h; } },
      mark("agregado para vigilar max", V(x0 + 2.7, top - M.MAX_DEBUG * lh, 0.05), "mark lft"),
      ...M.MAX_IN.map((v, j) => mark(num(v), V(rx + j * 0.95, 1.9, 0.3), 'val')), ...M.MAX_IN.map((_, j) => mark(`${j + 1}`, V(rx + j * 0.95 + 0.06, 1.3, 0.3), 'tick')),
      mark('numList', V(rx - 0.45, 2.6, 0), 'code'),
      ...['num', 'max'].map((n, j) => mark(n, V(rx - 0.35 + j * 2.0, 0.95, 0), 'code')),
      live(() => V(rx + 0.2, 0.3, 0.3), () => st() ? num(st().num) : '', 'val'), live(() => V(rx + 2.2, 0.3, 0.3), () => st() ? num(st().max) : '', "val en rojo"),
      mark('displayed', V(rx - 0.45, -0.6, 0), "mark lft"),
      ...M.MAX_IN.map((_, j) => live(() => st() && j < st().out.length ? outs[j].position.clone().setZ(0.2) : null, () => num(st() ? st().out[j] : 0), 'val')),
      live(() => V(rx - 0.45, -2.2, 0), () => { const s = st(); return s && s.ret !== undefined ? `<span style="color:${d.run ? COLOR.blue : 'var(--red)'}">devuelve ${num(s.ret)}; se esperaba ${num(M.MAX_WANT)}</span>` : ''; }, "vec lft"),
      live(() => V(rx - 0.45, 3.4, 0), () => d.fade > 0.5 ? '' : d.run ? "ejecución 2: línea 3 corregida" : "ejecución 1: tal como está escrito", 'board'));
    ups.push(s => {
      d = M.debugAt(M.U(s, 'debug'));
      const c = st(), j = c && c.num !== null ? M.MAX_IN.indexOf(c.num) : -1;
      slots.forEach((m, i) => { m.material = i === j && c.line !== 11 ? RED : PAPER; });
      outs.forEach((m, i) => { m.position.set(rx + i * 0.95, -1.25, 0); m.visible = !!c && i < c.out.length; });
    });
  }

  // ---------- the Create performance task: three parts submitted; the PPR comes back on exam day ----------
  {
    const X = ST.create, ix = X - 5.0, ys = [2.0, 0.0, -2.0], pf = V(X - 1.5, -0.4, 0), ex = X + 2.9;
    const it = asm('submit', root, { title: "Lo que se entrega", sub: "código del programa, un video, la PPR" });
    const items = [0, 1, 2].map(j => {
      const g = new THREE.Group(); it.add(g);
      part(g, box(1.9, 1.3, 0.08, 0.03), { pal: j === 1 ? 'board' : 'paper', tone: 'mid', name: cap(M.CREATE_PARTS[j]) });
      if (j === 1) part(g, new THREE.ConeGeometry(0.28, 0.5, 3), { pal: 'red', tone: 'mid', name: "Reproducir", pos: [0, 0, 0.08], rot: [0, 0, -Math.PI / 2] });
      else for (let r = 0; r < 4; r++) part(g, box(1.3 - (r % 2) * 0.4, 0.07, 0.04, 0.01), { pal: 'dark', tone: 'lo', name: cap(M.CREATE_PARTS[j]), pos: [-0.15 + (r % 2) * -0.2, 0.4 - r * 0.26, 0.06] });
      return g;
    });
    const po = asm('portfolio', root, { title: "El AP Digital Portfolio", sub: "donde se entrega la tarea" });
    part(po, box(2.6, 0.2, 2.0, 0.03), { pal: 'blue', tone: 'mid', name: "Digital Portfolio", pos: [pf.x, pf.y - 1.0, 0] });
    part(po, box(2.6, 2.0, 0.12, 0.03), { pal: 'blue', tone: 'mid', name: "Digital Portfolio", pos: [pf.x, pf.y, -1.0] });
    const wr = asm('written', root, { title: "La respuesta escrita", sub: `${M.EXAM.wrMin} minutos, ${M.EXAM.wrQs} preguntas, la PPR a un lado` });
    const ppr = mover(wr, box(1.6, 1.1, 0.08, 0.03), { pal: 'red', tone: 'mid', name: "Tu PPR" });
    const qs = M.WR.map(q => mover(wr, cube, { pal: 'paper', tone: 'mid', name: q }));
    let c = M.createAt(0);
    const a = V(), b = V(), qy = j => 1.7 - j * 0.62, qx = ex + 1.85;
    labels.push(...M.CREATE_PARTS.map((n, j) => live(() => c.sub[j] < 0.5 && c.fade < 0.5 ? V(ix, ys[j] - 0.95, 0.1) : null, () => n)),
      mark("AP Digital Portfolio", V(pf.x, pf.y - 1.55, 0.6), 'mark'),
      live(() => c.back > 0.9 && c.fade < 0.5 ? V(ex, -0.55, 0.1) : null, () => "tu PPR", "vec red"),
      ...M.WR.map((q, j) => live(() => c.wr > 0.6 && c.fade < 0.5 ? V(qx, qy(j), 0.1) : null, () => q.split(':')[0], 'mark')),
      live(() => c.wr > 0.6 && c.fade < 0.5 ? V(ex + 0.9, -1.6, 0) : null, () => "día del examen: la respuesta escrita", 'mark'));
    ups.push(s => {
      c = M.createAt(M.U(s, 'create'));
      const f = c.fade < 0.5;
      items.forEach((g, j) => { const t = c.sub[j]; lerpV(a.set(ix, ys[j], 0), b.set(pf.x, pf.y - 0.3 + j * 0.12, 0.2 + j * 0.18), t, g.position); g.position.y += Math.sin(Math.PI * t) * 0.8; g.scale.setScalar(1 - 0.35 * t); g.visible = f; });
      lerpV(a.set(pf.x, pf.y, 0.6), b.set(ex, 0.4, 0.1), c.back, ppr.position); ppr.position.y += Math.sin(Math.PI * c.back) * 1.0; ppr.visible = c.back > 0.01 && f;
      qs.forEach((m, j) => { place(m, qx, qy(j), 0, 1.7 * c.wr, 0.48 * c.wr, 0.06); m.visible = m.visible && f; });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
