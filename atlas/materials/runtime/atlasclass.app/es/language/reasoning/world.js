// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// An argument is a path a reader walks: evidence and claims are paper stepping stones, the thesis the far landing,
// commentary a ramp from evidence up to a claim, transitions small bridges whose shape is the relationship, methods of
// development distinct paper machines on one shelf. The reader is a small dark pawn. Colour code: red is what the page
// is about (the thesis, the commentary, the gap, the bridge being crossed, the links that make a text cohere, the moving
// part of each method); blue is evidence (and the second thread of a parallel structure).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { path: 0, twoways: 36, commentary: 66, gap: 94, levels: 124, threads: 154, bridges: 186, shelf: 230, induct: 274, arrange: 302, insert: 330 };

const TAU = 2 * Math.PI, { smooth } = M;
const T1 = V(), T2 = V(), X1 = V(1, 0, 0);
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;
const vlerp = (A, B, t, out = V()) => out.set(lerp(A.x, B.x, t), lerp(A.y, B.y, t), lerp(A.z, B.z, t));
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex } = {}) => part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex });
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block moved and sized every frame
function block(parent, pal, name, tone = 'mid') { const m = part(parent, unitBox, { pal, tone, name }); m.userData.home = null; return m; }
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
// the reader: a pawn in its own group, moved as one; it fades in and out with its own material
const BODY = new THREE.CylinderGeometry(0.16, 0.26, 0.7, 16), HEAD = new THREE.SphereGeometry(0.2, 18, 14);
function walker(parent, name, pal = 'ink') {
  const g = new THREE.Group(), mat = fader(pal);
  part(g, BODY, { pal, tone: 'mid', name, pos: [0, 0.35, 0], mat });
  part(g, HEAD, { pal, tone: 'mid', name, pos: [0, 0.9, 0], mat });
  parent.add(g);
  g.set = (p, o = 1, hop = 0) => { g.position.set(p.x, p.y + hop, p.z); mat.uniforms.uOpacity.value = o; g.visible = o > 0.02; };
  return g;
}
// stepping stones: evidence a low disc (blue), a claim a squarer paper stone, the thesis a broad red landing
const STONE = { e: { pal: 'blue', w: 1.5 }, c: { pal: 'base', w: 1.9 }, t: { pal: 'red', w: 2.8 } };
function stone(parent, kind, x, top, z, name) {
  const s = STONE[kind], h = Math.max(top, 0.3);
  if (kind === 'e') part(parent, cyl(s.w / 2, h, 36), { pal: s.pal, name, pos: [x, h / 2, z] });
  else slab(parent, s.w, h, s.w * (kind === 't' ? 0.9 : 1), [x, h / 2, z], { pal: s.pal, name });
  return V(x, h, z);
}
// a hop from stone to stone along a list of tops: v is the step position (2.5 = halfway from stone 2 to 3)
const hopAt = (tops, v, out) => { const i = Math.min(Math.floor(v), tops.length - 2), f = Math.min(v - i, 1); vlerp(tops[i], tops[i + 1], f, out); return 0.9 * Math.sin(Math.PI * f); };
// planks laid across a curve: a bridge
function planks(parent, curve, { w = 1.2, gap = 0.42, name, pal = 'paper' } = {}) {
  const n = Math.max(2, Math.round(curve.getLength() / gap)), geo = box(0.32, 0.1, w, 0.02), out = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, p = curve.getPointAt(t), tg = curve.getTangentAt(t).normalize();
    const m = part(parent, geo, { pal, name, pos: [p.x, p.y - 0.05, p.z] });
    m.quaternion.setFromUnitVectors(X1, tg); out.push(m);
  }
  return out;
}
const polyline = pts => { const c = new THREE.CurvePath(); for (let i = 0; i < pts.length - 1; i++) c.add(new THREE.LineCurve3(pts[i], pts[i + 1])); return c; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and the line of reasoning: evidence, claims and the thesis as a path a reader walks ----------
  {
    const X = ST.path;
    const gd = asm('ground', root, { title: "El argumento", sub: "el texto completo que recorre el lector" });
    slab(gd, 27, 0.3, 8, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El argumento" });
    const ev = asm('evid', root, { title: "Evidencia", sub: "hechos, ejemplos, detalles, citas" });
    const cl = asm('claim', root, { title: "Afirmaciones", sub: "el punto de cada párrafo de desarrollo" });
    const th = asm('thesis', root, { title: "La tesis", sub: "la postura a la que llega toda la línea de razonamiento" });
    const rd = asm('reader', root, { title: "El lector", sub: "guiado piedra por piedra" });
    const tops = M.PATH.map((k, i) => stone(k === 'e' ? ev : k === 'c' ? cl : th, k, X - 11.25 + i * 2.5, 0.4 + 0.28 * i, 1.3 * Math.sin(i * 0.9), k === 'e' ? "Evidencia" : k === 'c' ? `Afirmación ${M.PATH.slice(0, i + 1).filter(x => x === 'c').length}` : "La tesis"));
    const w = walker(rd, "El lector");
    let u = 0;
    labels.push(mark('evidence', () => V(tops[1].x, -0.7, tops[1].z + 1.8), "vec blue"),
      ...tops.map((t, i) => M.PATH[i] === 'c' ? mark(`claim ${M.PATH.slice(0, i + 1).filter(x => x === 'c').length}`, () => V(t.x, -0.7, t.z + 1.6), 'tick') : null).filter(Boolean),
      mark('thesis', () => tops.at(-1).clone().add(V(0, 1.1, 0)), "vec red"),
      mark("la línea de razonamiento", () => V(X - 11, 5.6, 0), 'board'));
    ups.push(s => {
      u = M.U(s, 'path');
      const hop = hopAt(tops, M.walkAt(u), T1);
      w.set(T1, ends(u, 0.05), hop);
    });
  }

  // ---------- two ways to run it: thesis first, then the reasons; or the reasons, arriving at the thesis ----------
  {
    const X = ST.twoways, rows = [];
    const gd = asm('ground2', root, { title: "Dos argumentos", sub: "las mismas partes en dos órdenes" });
    slab(gd, 22, 0.3, 11, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Dos argumentos" });
    for (const [key, z, title, sub] of [['first', -2.8, "Tesis primero", "enuncia la afirmación y luego la justifica (REO-1.B)"], ['last', 2.8, "Tesis al final", "guía al lector por el razonamiento hasta ella (REO-1.A)"]]) {
      const g = asm(key, root, { title, sub });
      const tops = M.TWO[key].map((k, i) => stone(g, k, X - 8.4 + i * 2.8, 0.5, z, k === 'e' ? "Evidencia" : k === 'c' ? "Una afirmación" : "La tesis"));
      rows.push({ tops, w: walker(g, "El lector") });
    }
    labels.push(mark("tesis primero: afirmación y luego justificación", () => V(X - 9.4, 2.3, -2.8), 'board'), mark("tesis al final: el razonamiento llega a ella", () => V(X - 9.4, 2.3, 2.8), 'board'));
    ups.push(s => {
      const u = M.U(s, 'twoways');
      rows.forEach(r => { const hop = hopAt(r.tops, M.walkAt(u, r.tops.length), T1); r.w.set(T1, ends(u, 0.05), hop); });
    });
  }

  // ---------- commentary: a ramp built from the evidence up to the claim; a summary only circles the evidence ----------
  {
    const X = ST.commentary;
    const gd = asm('ground3', root, { title: "Un párrafo de desarrollo", sub: "afirmación, evidencia, comentario (REO-1.M)" });
    slab(gd, 22, 0.3, 9, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Un párrafo de desarrollo" });
    const ev = asm('cevid', root, { title: "La evidencia", sub: "lo que el autor tiene para mostrar" });
    slab(ev, 2.6, 1.2, 2.2, [X - 6, 0.6, 0], { pal: 'blue', name: "La evidencia" });
    const cl = asm('cclaim', root, { title: "La afirmación", sub: "lo que argumenta el párrafo" });
    slab(cl, 2.8, 3.8, 2.6, [X + 5.6, 1.9, 0], { pal: 'base', name: "La afirmación", ex: [1.2, 0, 0] });
    const cm = asm('commentary', root, { title: "Comentario", sub: "por qué esta evidencia prueba esta afirmación" });
    const A = V(X - 4.7, 1.2, 0), B = V(X + 4.2, 3.8, 0), dir = T2.subVectors(B, A).clone(), len = dir.length();
    const pl = Array.from({ length: M.PLANKS }, (_, k) => { const m = part(cm, box(len / M.PLANKS - 0.08, 0.2, 1.7, 0.03), { pal: 'red', name: "Comentario" }); m.userData.home = null; m.quaternion.setFromUnitVectors(X1, dir.clone().normalize()); return m; });
    const sm = asm('summary', root, { title: "Resumen", sub: "repetir la evidencia: da vueltas y termina donde empezó" });
    const R = 2.4, ring = 14;
    for (let i = 0; i < ring; i++) { const a = TAU * i / ring; part(sm, box(0.6, 0.08, 0.5, 0.02), { pal: 'paper', tone: 'lo', name: "Resumen", pos: [X - 6 + R * Math.cos(a), 0.04, R * Math.sin(a)], rot: [0, -a, 0] }); }
    const rd = asm('creader', root, { title: "El lector", sub: "llevado de la evidencia a la afirmación" });
    const w = walker(rd, "El lector"), ghost = walker(sm, "Resumen, dando vueltas", 'dark');
    labels.push(mark('evidence', () => V(X - 6, -0.8, 2.6), "vec blue"), mark('claim', () => V(X + 5.6, 4.6, 0), 'board'),
      mark("comentario: cómo prueba la afirmación", () => V(X - 1.2, 4.2, 0.8), "vec red"), mark("resumen: vueltas y de regreso", () => V(X - 8.8, 0.2, 0), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'commentary'), p = M.comU(u), o = 1 - p.out;
      pl.forEach((m, k) => {
        const g = smooth(k / M.PLANKS, (k + 1) / M.PLANKS, p.build);
        vlerp(A, B, (k + 0.5) / M.PLANKS, m.position); m.position.y += 2.5 * (1 - g);
        m.visible = g > 0.02 && o > 0.02; m.scale.setScalar(Math.max(o, 0.01));
      });
      const hop = p.climb > 0 ? 0.25 * Math.abs(Math.sin(TAU * 3.5 * p.climb)) : 0;
      w.set(p.climb >= 1 ? T1.copy(B).add(V(0.6, 0, 0)) : p.climb > 0 ? vlerp(A, B, p.climb, T1) : T1.copy(A).add(V(-0.6, 0, 0)), ends(u, 0.05), hop);
      const a = TAU * M.SUMMARY_LAPS * u;
      ghost.set(T2.set(X - 6 + R * Math.cos(a), 0.08, R * Math.sin(a)), 0.7);
    });
  }

  // ---------- a gap in the reasoning: the reader stops where an unstated step should be ----------
  {
    const X = ST.gap, n = M.GAP.stones, miss = M.GAP.missing;
    const gd = asm('ground4', root, { title: "Un argumento", sub: "Los adversarios de Paine: prosperó, así que debe seguir" });
    slab(gd, 20, 0.3, 7, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "Un argumento" });
    const gs = asm('gstones', root, { title: "Los pasos enunciados", sub: "la evidencia y la conclusión que se saca de ella" });
    const tops = Array.from({ length: n }, (_, i) => V(X - 7.6 + i * 3.8, 1.2, 0));
    tops.forEach((t, i) => { if (i !== miss) i < miss ? part(gs, cyl(0.8, 1.2, 36), { pal: 'blue', name: "Evidencia: América prosperó bajo Gran Bretaña", pos: [t.x, 0.6, 0] }) : slab(gs, 1.9, 1.2, 1.9, [t.x, 0.6, 0], { pal: 'base', name: "Conclusión: así que la unión debe continuar" }); });
    const ms = asm('missing', root, { title: "El paso que falta", sub: "una suposición no enunciada que el argumento necesita y no puede defender" });
    const ghostStone = part(ms, cyl(0.8, 1.2, 36), { name: "El paso que falta", mat: fader('red', 0.3), pos: [tops[miss].x, 0.6, 0] }); ghostStone.userData.home = null;
    const fill = part(ms, cyl(0.8, 1.2, 36), { pal: 'red', name: "El paso, enunciado", pos: [tops[miss].x, 0.6, 0] }); fill.userData.home = null;
    const rd = asm('greader', root, { title: "El lector", sub: "se detiene donde falta un paso" });
    const w = walker(rd, "El lector");
    let p = M.gapU(0);
    labels.push(mark("prosperó bajo Gran Bretaña", () => V(tops[0].x + 1.9, -0.8, 1.6), "vec blue"), mark("así que debe seguir unida", () => V(tops[n - 1].x - 1.6, -0.8, 1.6), 'tick'),
      live(() => p.stuck ? tops[miss - 1].clone().add(V(0, 2.4, 0)) : null, () => '?', 'qmark'),
      live(() => V(tops[miss].x, 3.8, 0), () => p.fill > 0.5 ? "enunciado: lo que ayudó una vez ayudará siempre" : "paso que falta", "vec red"));
    ups.push(s => {
      const u = M.U(s, 'gap'); p = M.gapU(u);
      setFade(ghostStone, (1 - p.fill) * (0.25 + 0.15 * Math.sin(TAU * 3 * u)) * (1 - p.out));
      fill.visible = p.fill > 0.01 && p.out < 0.99; fill.position.y = 0.6 - 1.2 * (1 - p.fill); fill.scale.setScalar(Math.max(1 - p.out, 0.01));
      const v = p.on > 0 ? (miss - 1) + (n - miss) * p.on : (miss - 1) * p.walk;
      const hop = hopAt(tops, v, T1);
      w.set(T1, ends(u, 0.04), p.stuck ? 0.1 * Math.abs(Math.sin(TAU * 4 * u)) : hop);
    });
  }

  // ---------- coherence at three levels: clause to clause, sentence to sentence, paragraph to paragraph ----------
  {
    const X = ST.levels;
    const gd = asm('text', root, { title: "El texto", sub: "tres párrafos" });
    slab(gd, 16, 0.3, 8, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El texto" });
    const pa = asm('paras', root, { title: "Párrafos", sub: "cada uno una idea, desarrollada" });
    const se = asm('sents', root, { title: "Oraciones", sub: "cada una formada por cláusulas" });
    const st = asm('stray', root, { title: "Una oración fuera de tema", sub: "rompe la unidad del párrafo: nada se enlaza con ella" });
    const lk = asm('links', root, { title: "Vínculos", sub: "cómo una idea lleva a la siguiente (REO-1.N)" });
    const S = [];   // sentences: { p, j, a: left clause centre, b: right clause centre }
    M.PARAS.forEach((ns, p) => {
      const px = X - 5.2 + p * 5.2;
      slab(pa, 4.4, 0.2, 6.6, [px, 0.1, 0], { pal: 'paper', tone: 'lo', name: `Párrafo ${p + 1}` });
      for (let j = 0; j < ns; j++) {
        const z = -2.4 + j * 4.8 / (ns - 1), stray = p === M.STRAY.para && j === M.STRAY.sent, dx = stray ? 0.9 : 0;
        const a = V(px - 0.95 + dx, 0.45, z), b = V(px + 0.95 + dx, 0.45, z);
        [a, b].forEach((c, k) => { const m = part(stray ? st : se, box(1.7, 0.4, 0.75, 0.04), { pal: stray ? 'dark' : 'paper', name: stray ? "Una oración fuera de tema" : `Párrafo ${p + 1}, oración ${j + 1}, cláusula ${k + 1}`, pos: [c.x, c.y, c.z], ex: stray ? [0.8, 0.6, 0] : [0, 0, 0] }); if (stray) m.rotation.y = 0.25; });
        S.push({ p, j, a, b, stray });
      }
    });
    // the links at each level, from → to
    const L = [[], [], []];
    S.forEach(s => { if (!s.stray) L[0].push([s.a.clone().add(V(0.5, 0.25, 0)), s.b.clone().add(V(-0.5, 0.25, 0))]); });
    M.PARAS.forEach((_, p) => { const ss = S.filter(s => s.p === p && !s.stray); for (let i = 0; i < ss.length - 1; i++) L[1].push([ss[i].a.clone().add(V(0, 0.3, 0.35)), ss[i + 1].a.clone().add(V(0, 0.3, -0.35))]); });
    for (let p = 0; p < M.PARAS.length - 1; p++) { const A = S.filter(s => s.p === p && !s.stray).at(-1), B = S.find(s => s.p === p + 1); L[2].push([A.b.clone().add(V(0.5, 0.3, 0)), B.a.clone().add(V(-0.5, 0.3, 0))]); }
    const rods = L.map(level => level.map(() => rod(lk, { r: 0.07, pal: 'red', name: "Un enlace" })));
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(X - 7.8, 3.2, 0), () => `${M.LEVELS[at.k].name}: ${M.LEVELS[at.k].text}`, 'board'),
      mark("fuera de tema", () => { const s = S.find(x => x.stray); return s.b.clone().add(V(1.6, 0.4, 0)); }, 'tick'),
      ...M.PARAS.map((_, p) => mark(`¶${p + 1}`, () => V(X - 5.2 + p * 5.2, -0.6, 3.9), 'tick')));
    ups.push(s => {
      at = M.part(s, 'levels', 3);
      rods.forEach((rs, k) => rs.forEach((r, i) => {
        const g = k === at.k ? smooth(0.05 + 0.5 * i / rs.length, 0.15 + 0.5 * i / rs.length, at.u) * (1 - smooth(0.9, 1, at.u)) : 0;
        const [A, B] = L[k][i];
        setRod(r, A, vlerp(A, B, g, T1)); r.visible = g > 0.02;
      }));
    });
  }

  // ---------- repetition and parallel structure: four sentences built the same way ----------
  {
    const X = ST.threads;
    const gd = asm('ground6', root, { title: "El pasaje", sub: "Roosevelt, las cuatro libertades, 6 de enero de 1941" });
    slab(gd, 20, 0.3, 9, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El pasaje" });
    const od = asm('ords', root, { title: "Los ordinales", sub: "el primero, el segundo, el tercero, el cuarto: un solo marco, repetido" });
    const nm = asm('names', root, { title: "Las libertades", sub: "lo que cambia de una oración a otra" });
    const en = asm('ends', root, { title: "El final repetido", sub: "“everywhere in the world”, cuatro veces (la última, “anywhere”)" });
    const th = asm('threadz', root, { title: "Hilos de repetición", sub: "la repetición y la estructura paralela unen las oraciones (REO-1.O)" });
    const rows = M.FREEDOMS.map((f, i) => {
      const z = -3 + i * 2, nw = Math.min(1.2 + 0.1 * f.name.length, 6.4);
      return { z, f, nw, o: block(od, 'blue', `${f.ord} is`), n: block(nm, 'paper', f.name), e: block(en, 'red', f.end) };
    });
    const tr = [0, 1, 2].map(() => rod(th, { r: 0.06, pal: 'red', name: "El final repetido" })), tb = [0, 1, 2].map(() => rod(th, { r: 0.06, pal: 'blue', name: "El marco repetido" }));
    let u = 0;
    labels.push(...rows.map((r, i) => live(() => M.rowIn(u, i) > 0.6 ? V(X - 7.6, 0.4, r.z + 0.75) : null, () => r.f.ord.toLowerCase(), 'tick')),
      live(() => M.rowIn(u, 0) > 0.6 ? V(X + 4.7, 1.6, rows[0].z - 1.0) : null, () => "everywhere in the world", 'mark'),
      live(() => M.rowIn(u, 3) > 0.6 ? V(X + 4.7, 1.0, rows[3].z + 1.4) : null, () => "anywhere in the world", "vec red"));
    ups.push(s => {
      u = M.U(s, 'threads');
      rows.forEach((r, i) => {
        const g = M.rowIn(u, i), dx = -9 * (1 - g), y1 = 0.8 * g;
        [r.o, r.n, r.e].forEach(m => { m.visible = g > 0.02; });
        place(r.o, X - 8.4 + dx, X - 6.2 + dx, 0, y1, r.z - 0.5, r.z + 0.5);
        place(r.n, X - 6 + dx, X - 6 + r.nw + dx, 0, y1 * 0.8, r.z - 0.45, r.z + 0.45);
        place(r.e, X + 3.4 + dx, X + 6 + dx, 0, y1, r.z - 0.5, r.z + 0.5);
      });
      const t = M.threadIn(u);
      tr.forEach((m, i) => { const A = V(X + 4.7, 1.0, rows[i].z), B = V(X + 4.7, 1.0, rows[i + 1].z); setRod(m, A, vlerp(A, B, t, T1)); m.visible = t > 0.02; });
      tb.forEach((m, i) => { const A = V(X - 7.3, 1.0, rows[i].z), B = V(X - 7.3, 1.0, rows[i + 1].z); setRod(m, A, vlerp(A, B, t, T1)); m.visible = t > 0.02; });
    });
  }

  // ---------- transitions: bridges between stones, each shaped like its relationship ----------
  {
    const X = ST.bridges, y = 0.8;
    const gd = asm('ground7', root, { title: "Una línea de razonamiento", sub: "ocho ideas unidas por siete transiciones" });
    slab(gd, 32, 0.3, 11, [X, -0.15, 1.2], { pal: 'base', tone: 'lo', name: "Una línea de razonamiento" });
    const P = [V(X - 13.6, y, 0)];
    const add = (dx, dy, dz) => P.push(P.at(-1).clone().add(V(dx, dy, dz)));
    add(4.2, 0, 0); add(4.2, 0, 0); add(2.6, 0, 3); add(4, 1.4, 0); add(3.6, -1, 0); add(4.4, 0, 0); add(4.2, 0.3, 0);
    const sts = asm('ideas', root, { title: "Las ideas", sub: "lo que dice cada oración o párrafo" });
    P.forEach((p, i) => { const last = i === P.length - 1, small = i === 5, w = last ? 3.2 : small ? 1.2 : 1.7; slab(sts, w, p.y, last ? 2.6 : w, [p.x, p.y / 2, p.z], { pal: 'paper', name: last ? "La conclusión" : small ? "Un caso concreto" : "Una idea" }); });
    // each bridge's curve, from the edge of one stone to the edge of the next
    const C = M.TRANS.map((t, k) => {
      const A = P[k].clone(), B = P[k + 1].clone();
      if (t.key === 'contrast') return polyline([A, V(B.x, A.y, A.z), B]);
      if (t.key === 'concession') return new THREE.QuadraticBezierCurve3(A, V((A.x + B.x) / 2, A.y + 0.3, A.z - 5), B);
      return new THREE.LineCurve3(A, B);
    });
    const br = M.TRANS.map((t, k) => {
      const g = asm(t.key, root, { title: `${t.name}: ${t.words.slice(0, 2).join(', ')} …`, sub: t.rel });
      const ps = t.key === 'similar' ? [...planks(g, new THREE.LineCurve3(P[k].clone().add(V(0, 0, -0.45)), P[k + 1].clone().add(V(0, 0, -0.45))), { w: 0.5, name: t.name }), ...planks(g, new THREE.LineCurve3(P[k].clone().add(V(0, 0, 0.45)), P[k + 1].clone().add(V(0, 0, 0.45))), { w: 0.5, name: t.name })]
        : planks(g, C[k], { w: t.key === 'conclusion' ? 1.9 : 1.1, name: t.name });
      if (t.key === 'concession') slab(g, 1.1, 0.9, 1.1, [(P[k].x + P[k + 1].x) / 2, 0.45, P[k].z - 3.4], { pal: 'dark', name: "El punto del otro bando" });
      return ps;
    });
    const rd = asm('breader', root, { title: "El lector", sub: "cruzando una transición a la vez" });
    const w = walker(rd, "El lector");
    let at = { k: 0, u: 0 }, lastK = -1;
    const red = shadeMat('red'), paper = shadeMat('paper');
    labels.push(...M.TRANS.map((t, k) => mark(t.name.toLowerCase(), () => C[k].getPointAt(0.5).clone().add(V(0, -1.1, t.key === 'concession' ? -0.6 : 1.6)), 'tick')),
      live(() => C[at.k].getPointAt(0.5).clone().add(V(0, 2.4, 0)), () => M.TRANS[at.k].words.slice(0, 3).join(' · '), "vec red"));
    ups.push(s => {
      at = M.transAt(s);
      if (at.k !== lastK) { br.forEach((ps, k) => ps.forEach(m => { m.material = k === at.k ? red : paper; })); lastK = at.k; }
      const f = smooth(0.15, 0.85, at.u), lift = 0.45 * Math.abs(Math.sin(Math.PI * 6 * f));
      C[at.k].getPointAt(f, T1);
      w.set(T1, at.k === 0 ? smooth(0, 0.1, at.u) : at.k === M.TRANS.length - 1 ? 1 - smooth(0.9, 1, at.u) : 1, f > 0 && f < 1 ? lift : 0);
    });
  }

  // ---------- methods of development: seven paper machines on one shelf ----------
  {
    const X = ST.shelf, sx = i => X - 16.5 + i * 5.5;
    const sh = asm('shelf', root, { title: "El estante", sub: "métodos comunes de desarrollo (REO-1.G)" });
    slab(sh, 39, 0.4, 4.6, [X, -0.2, 0], { pal: 'base', tone: 'lo', name: "Métodos de desarrollo" });
    const G = Object.fromEntries(M.METHODS.map(m => [m.key, asm(m.key, root, { title: m.name, sub: m.text })]));
    const at = k => sx(M.METHODS.findIndex(m => m.key === k));
    // narration: events in time order on a strip, then a standing card, the reflection
    const nx = at('narr'), tiles = Array.from({ length: M.NARR }, (_, i) => slab(G.narr, 0.85, 0.16, 1.1, [nx - 1.8 + i * 1.0, 0.08, 0.4], { name: `Hecho ${i + 1}` }));
    slab(G.narr, 0.16, 1.8, 1.3, [nx + 2.2, 0.9, 0.4], { pal: 'base', name: "Reflexión: lo que significó", ex: [0.6, 0, 0] });
    const nm = part(G.narr, new THREE.SphereGeometry(0.22, 16, 12), { pal: 'red', name: "Ahora" }); nm.userData.home = null;
    // description: one object turned to show its features, with detail cards
    const dx = at('desc'), poly = part(G.desc, new THREE.DodecahedronGeometry(1.0), { pal: 'paper', name: "La cosa descrita", pos: [dx, 1.3, 0] }); poly.userData.home = null;
    const cards = [0, 1, 2].map(i => { const a = TAU * i / 3; const m = part(G.desc, box(0.5, 0.36, 0.06, 0.02), { pal: 'red', name: "Un detalle sensorial" }); m.userData.home = null; return { m, a }; });
    // definition: a term inside a fence of features; a near miss bounces off it
    const fx = at('defn'); slab(G.defn, 0.9, 1.0, 0.9, [fx, 0.5, 0], { pal: 'base', name: "El término" });
    for (let i = 0; i < 10; i++) { const a = TAU * i / 10; part(G.defn, cyl(0.09, 1.1, 10), { pal: 'dark', name: "Un rasgo definitorio", pos: [fx + 1.6 * Math.cos(a), 0.55, 1.6 * Math.sin(a)] }); }
    const out = block(G.defn, 'red', "Lo que no es");
    // comparison–contrast: two columns of like categories, matched pair by pair
    const cx = at('comp'), pairs = M.COMP.length - 1;
    for (let i = 0; i < pairs; i++) { const z = -1.5 + i * 1.0; slab(G.comp, 1.2, 0.5, 0.7, [cx - 1.1, 0.25, z], { name: "Sujeto A: una categoría" }); slab(G.comp, 1.2, 0.5, 0.7, [cx + 1.1, 0.25, z], { pal: 'base', name: "Sujeto B: la misma categoría" }); }
    const cbar = rod(G.comp, { r: 0.07, pal: 'red', name: "La comparación, categoría por categoría" });
    // cause–effect: dominoes, each knocking the next
    const kx = at('cause'), dom = Array.from({ length: M.DOMINOES }, (_, i) => { const m = part(G.cause, box(0.2, 1.4, 0.9, 0.03), { pal: i ? 'paper' : 'red', name: i ? `Efecto ${i}` : "La causa" }); m.geometry.translate(0, 0.7, 0); m.userData.home = null; m.position.set(kx - 1.9 + i * 0.72, 0, 0); return m; });
    // classification: things sorted into bins by one principle
    const lx = at('class'), bins = [-1.5, 0, 1.5];
    bins.forEach((b, i) => { slab(G.class, 1.2, 0.12, 1.2, [lx + b, 0.06, 0.6], { pal: 'base', name: `Tipo ${i + 1}` }); slab(G.class, 1.2, 0.6, 0.12, [lx + b, 0.3, 1.2], { pal: 'base', name: `Tipo ${i + 1}` }); });
    const GEOS = [new THREE.SphereGeometry(0.22, 14, 10), new THREE.BoxGeometry(0.38, 0.38, 0.38), new THREE.ConeGeometry(0.24, 0.45, 14)];
    const items = Array.from({ length: M.CLASS_N }, (_, i) => { const m = part(G.class, GEOS[i % 3], { pal: 'red', name: "Una cosa por clasificar" }); m.userData.home = null; return m; });
    // exemplification: a claim held up by examples, one at a time
    const ex = at('exem'), posts = [-1.2, -0.4, 0.4, 1.2].map(d => block(G.exem, 'blue', "Un ejemplo"));
    const top = block(G.exem, 'red', "La afirmación general");
    labels.push(...M.METHODS.map((m, i) => mark(m.name.toLowerCase(), () => V(sx(i), -0.9, 2.8), m.core ? 'mark' : 'tick')));
    ups.push(s => {
      const c = M.clk(s, 'shelf'), u = M.U(s, 'shelf');
      // narration: period 8
      const n = M.frac(c / 8) * (M.NARR + 1); nm.position.set(nx - 1.8 + Math.min(n, M.NARR) * 1.0, 0.45, 0.4);
      if (n > M.NARR) nm.position.set(nx + 2.2, 2.1, 0.4);
      tiles.forEach((t, i) => { t.position.y = 0.08 + 0.18 * (Math.floor(n) === i ? 1 : 0); });
      // description: one turn per run
      poly.rotation.set(0.4, TAU * u, 0);
      cards.forEach(({ m, a }) => { const b = a + TAU * u; m.position.set(dx + 1.7 * Math.cos(b), 1.3 + 0.5 * Math.sin(2 * b), 1.7 * Math.sin(b)); m.lookAt(dx, 1.3, 0); });
      // definition: period 12, a thing approaches and is turned back
      const d = M.frac(c / 12), r = 3.6 - 1.7 * Math.sin(Math.PI * d);
      place(out, fx + r - 0.3, fx + r + 0.3, 0, 0.6, 1.2 - 0.3, 1.2 + 0.3);
      // comparison: period 8, pair by pair
      const ci = Math.floor(M.frac(c / 8) * pairs), z = -1.5 + ci * 1.0; setRod(cbar, V(cx - 0.5, 0.6, z), V(cx + 0.5, 0.6, z));
      // dominoes: period 12, fall in the first half, stand back in the second
      const f = M.frac(c / 12);
      dom.forEach((m, i) => { const g = smooth(0.05 + i * 0.06, 0.12 + i * 0.06, f) * (1 - smooth(0.7, 0.85, f)); m.rotation.z = -1.1 * g; });
      // classification: one thing every 24/9 s, from above into its bin
      items.forEach((m, i) => { const t = M.frac(u - i / M.CLASS_N) * M.CLASS_N, g = smooth(0, 0.8, t), b = bins[i % 3], k = Math.floor(i / 3);
        m.visible = t < M.CLASS_N - 0.6; m.position.set(lx + b * g, 2.6 - 2.1 * g + 0.15 * k * g + 0.8 * Math.sin(Math.PI * g), 0.4 - 0.2 * (k - 1) * g); });
      // exemplification: period 12, examples rise one by one, the claim on top
      const e = M.frac(c / 12);
      const hs = posts.map((p, i) => smooth(0.05 + i * 0.12, 0.15 + i * 0.12, e) * (1 - smooth(0.85, 0.97, e)));
      posts.forEach((p, i) => { const x0 = ex - 1.2 + i * 0.8; place(p, x0 - 0.2, x0 + 0.2, 0, 1.4 * hs[i] + 1e-3, -0.2, 0.2); p.visible = hs[i] > 0.02; });
      const h = 1.4 * Math.max(...hs); place(top, ex - 1.6, ex + 1.6, h, h + 0.3, -0.5, 0.5);
    });
  }

  // ---------- induction and deduction: cases up to a law, the law down to a case ----------
  {
    const X = ST.induct;
    const gd = asm('ground9', root, { title: "La frutería de Huxley", sub: "“On our Knowledge of the Causes of the Phenomena of Organic Nature”, 1863" });
    slab(gd, 22, 0.3, 8, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "La frutería" });
    const ca = asm('cases', root, { title: "Los casos", sub: "dos manzanas probadas: duras, verdes y agrias" });
    const AP = new THREE.SphereGeometry(0.55, 24, 18);
    const apples = [V(X - 7.5, 1.35, -1.2), V(X - 5, 1.35, 1.2)].map((p, i) => { slab(ca, 0.9, 0.8, 0.9, [p.x, 0.4, p.z], { pal: 'base', name: "Un soporte" }); const m = part(ca, AP, { pal: 'blue', name: `Manzana ${i + 1}: dura, verde, agria` }); m.userData.home = null; m.position.copy(p); return m; });
    const lw = asm('law', root, { title: "La ley general", sub: "“all hard and green apples are sour”" });
    const law = part(lw, box(5, 0.5, 2, 0.05), { name: "La ley general", mat: fader('red'), pos: [X, 4.8, 0] }); law.userData.home = null;
    const nc = asm('newcase', root, { title: "Un caso nuevo", sub: "la tercera manzana: dura y verde, sin probar" });
    slab(nc, 0.9, 0.8, 0.9, [X + 5, 0.4, 0], { pal: 'base', name: "Un soporte" });
    const a3 = part(nc, AP, { pal: 'paper', name: "Manzana 3: dura y verde" }); a3.userData.home = null; a3.position.set(X + 5, 1.35, 0);
    const vd = asm('verdict', root, { title: "La conclusión", sub: "“I will not have that apple”" });
    const card = block(vd, 'red', "La conclusión");
    const ar = [apples[0], apples[1]].map(() => arrow(ca, 'blue', { r: 0.06, head: 0.4, headR: 0.18, name: "Inducción" }));
    const dn = arrow(lw, 'red', { r: 0.06, head: 0.4, headR: 0.18, name: "Deducción" }), dv = arrow(vd, 'red', { r: 0.06, head: 0.4, headR: 0.18, name: "Por lo tanto" });
    let p = M.indU(0);
    labels.push(mark("inducción: casos → una ley", () => V(X - 9.5, 6.4, 0), 'board'), mark("deducción: la ley → este caso", () => V(X + 3, 6.4, 0), 'board'),
      live(() => p.law > 0.5 ? V(X, 5.6, 0) : null, () => "all hard and green apples are sour", "vec red"),
      live(() => p.a1 > 0.5 ? V(X - 6.2, -0.8, 2.4) : null, () => "probadas: agria, agria", "vec blue"),
      live(() => p.a3 > 0.5 ? V(X + 5, -0.8, 1.8) : null, () => "esta es dura y verde", 'tick'),
      live(() => p.verdict > 0.5 ? V(X + 8.6, 2.6, 0) : null, () => "así que es agria: “I will not have that apple”", "vec red"));
    ups.push(s => {
      const u = M.U(s, 'induct'); p = M.indU(u); const o = 1 - p.out;
      [p.a1, p.a2].forEach((g, i) => { apples[i].scale.setScalar(Math.max(g * o, 0.01)); apples[i].visible = g * o > 0.02; });
      ar.forEach((a, i) => { const A = apples[i].position.clone().add(V(0, 0.6, 0)), B = V(X - 1.2 + 2.4 * i, 4.5, 0); setArrow(a, A, T1.subVectors(B, A).multiplyScalar(Math.max(p.up, 0.01)), p.up * o); });
      setFade(law, p.law * o);
      a3.scale.setScalar(Math.max(p.a3 * o, 0.01)); a3.visible = p.a3 * o > 0.02;
      const A = V(X + 1.5, 4.5, 0), B = V(X + 4.8, 2.0, 0); setArrow(dn, A, T1.subVectors(B, A).multiplyScalar(Math.max(p.down, 0.01)), p.down * o);
      const C = V(X + 5.6, 1.4, 0), D = V(X + 7.6, 1.4, 0); setArrow(dv, C, T2.subVectors(D, C).multiplyScalar(Math.max(p.verdict, 0.01)), p.verdict * o);
      place(card, X + 7.8, X + 9.4, 0, 1.6 * p.verdict * o + 1e-3, -0.5, 0.5); card.visible = p.verdict * o > 0.02;
    });
  }

  // ---------- arranging an argument: the same four paragraphs, by date, then by importance ----------
  {
    const X = ST.arrange;
    const gd = asm('ground10', root, { title: "Un argumento a favor de un muro contra inundaciones", sub: "cuatro párrafos de desarrollo (inventados para Atlas)" });
    slab(gd, 20, 0.3, 6, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El argumento" });
    const pg = asm('cards', root, { title: "Los párrafos", sub: "altura: cuánto apoya cada uno la afirmación" });
    const st = asm('strongest', root, { title: "El párrafo más fuerte", sub: "último, en orden de importancia: lo que el lector conserva" });
    const best = M.FLOOD.reduce((b, f, i) => f.weight > M.FLOOD[b].weight ? i : b, 0);
    const cards = M.FLOOD.map((f, i) => block(i === best ? st : pg, i === best ? 'red' : 'paper', `Paragraph: ${f.name}`));
    const slotX = k => X - 6.3 + k * 4.2;
    const pos = M.FLOOD.map(() => V());
    let w = 0;
    labels.push(live(() => V(X - 8.5, 6.2, 0), () => w < 0.5 ? "cronológico: por fecha" : "orden de importancia: el más fuerte al final", 'board'),
      ...M.FLOOD.map((f, i) => live(() => pos[i].clone().setY(-0.6).add(V(0.5, 0, 1.4)), () => `${f.year}`, 'tick')));
    ups.push(s => {
      w = M.arrW(M.U(s, 'arrange'));
      cards.forEach((m, i) => {
        const a = slotX(M.slotOf(0, i)), b = slotX(M.slotOf(1, i)), x = lerp(a, b, w), lift = 1.6 * Math.sin(Math.PI * w) * (i % 2 ? 1 : -0.4), h = 1 + 0.9 * M.FLOOD[i].weight;
        pos[i].set(x, 0, 0);
        place(m, x - 1.1, x + 1.1, Math.max(lift, 0), Math.max(lift, 0) + h, -0.2 + Math.min(lift, 0), 0.2 + Math.min(lift, 0));
      });
    });
  }

  // ---------- the writing question: where does the new sentence go? ----------
  {
    const X = ST.insert, n = M.DRAFT.n;
    const gd = asm('ground11', root, { title: "Un borrador de estudiante", sub: "siete oraciones numeradas (escritas para Atlas)" });
    slab(gd, 16, 0.3, 11, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El borrador" });
    const dr = asm('draft', root, { title: "El borrador", sub: "sus oraciones, en orden" });
    const strips = Array.from({ length: n }, (_, j) => block(dr, 'paper', `Oración ${j + 1}`));
    const ns = asm('newsent', root, { title: "La oración por añadir", sub: "debe seguir a la oración que explica" });
    const add = block(ns, 'red', "La oración por añadir");
    const zOf = j => -3.6 + j * 1.05;
    let p = M.insU(0);
    const zs = strips.map(() => 0);
    labels.push(...strips.map((_, j) => live(() => V(X - 4.4, 0.3, zs[j]), () => `(${j + 1})`, 'tick')),
      live(() => p.try1 > 0.6 ? V(X + 1.2, 1.8, zOf(M.DRAFT.wrong) - 0.5) : null, () => '?', 'qmark'),
      live(() => p.hover > 0.5 ? add.position.clone().add(V(4.6, 0.4, 0)) : null, () => "la oración por añadir", "vec red"));
    ups.push(s => {
      const u = M.U(s, 'insert'); p = M.insU(u); const o = 1 - p.out;
      const gapAt = p.move > 0.5 ? M.DRAFT.right : M.DRAFT.wrong, open = p.move > 0.5 ? p.try2 : p.try1;
      strips.forEach((m, j) => { zs[j] = zOf(j) + (j >= gapAt ? 1.05 * open : 0); place(m, X - 3.6, X + 3.6, 0, 0.25, zs[j] - 0.4, zs[j] + 0.4); });
      const tz = zOf(gapAt), side = X + 6.5, x = lerp(side, X, open), y = lerp(1.6 * p.hover, 0, open);
      const z = lerp(lerp(zOf(M.DRAFT.wrong) - 0.5, zOf(M.DRAFT.right) - 0.5, p.move), tz, open);
      add.visible = o > 0.02 && p.hover > 0.02;
      place(add, x - 3.6, x + 3.6, y, y + 0.25 * Math.max(o, 0.01), z - 0.4, z + 0.4);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
