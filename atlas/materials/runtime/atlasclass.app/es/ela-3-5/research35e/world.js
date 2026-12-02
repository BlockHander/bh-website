// The figure: research and speaking as paper solids, one scene per page along +x. Colour code: red is what the page is
// about (where the project is, the note being made, the new words of a paraphrase, the speaker, the panel being shown,
// a speaker's reasons); blue is where it comes from (the stations, the sources, the source's words, the evidence).
import * as THREE from 'three';
import { tile, tileW, slab, swarm, pawn, block, place, paint, fader, setFade, TOKEN, mark, live, lerp, smooth, arcAt, V } from '../ela.js';
import { part, cyl } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const SPOT = { cycle: [0, 0], notes: [30, 0], para: [60, 0], circle: [90, 0], present: [120, 0], listen: [150, 0] };
const T1 = V(), T2 = V();
const TORUS = (R, r = 0.06) => new THREE.TorusGeometry(R, r, 10, 120);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- 8.1 (and the opener) the research cycle: four stations on a ring; the project goes round ----------
  {
    const [cx, cy] = SPOT.cycle, R = 3, n = M.CYCLE.length, at = k => { const a = Math.PI / 2 - 2 * Math.PI * k / n; return V(cx + R * Math.cos(a), cy + R * Math.sin(a), 0); };
    const rg = asm('cyStations', root, { title: "El ciclo de investigación", sub: M.CYCLE.map(s => s[0]).join(' → ') });
    part(rg, TORUS(R), { pal: 'base', tone: 'lo', name: "El ciclo", pos: [cx, cy, -0.2] });
    const st = M.CYCLE.map(([name], k) => { const p = at(k); return slab(rg, 1.4, 1.4, 0.6, [p.x, p.y, 0], { pal: 'blue', name: `Paso ${k + 1}: ${name}` }); });
    M.CYCLE.forEach(([name], k) => { const p = at(k); labels.push(mark(name, () => V(p.x + (p.x >= cx ? 1.1 : -1.1) * (Math.abs(p.x - cx) > 0.1), p.y + (Math.abs(p.x - cx) < 0.1 ? (p.y > cy ? 1.05 : -1.05) : 0), 0.5), 'vec')); });
    const pj = asm('cyProject', root, { title: "Tu proyecto", sub: M.QUESTION });
    const tk = swarm(pj, TOKEN, 1, { pal: 'red', tone: 'hi', name: "En qué punto va el proyecto", o: [cx, cy, 0] });
    ups.push(c => { const k = M.lap1(c), i = Math.floor(k), t = smooth(0.55, 1, k - i), A = at(i), B = at(i + 1), a0 = Math.PI / 2 - 2 * Math.PI * (i + t) / n;
      T1.set(cx + R * Math.cos(a0), cy + R * Math.sin(a0), 0.6); tk.begin(); tk.put(T1.x, T1.y, T1.z, 1.5); tk.end(); st.forEach((m, j) => paint(m, j === (t > 0.5 ? (i + 1) % n : i) ? 'red' : 'blue')); });
    labels.push(mark(M.QUESTION, () => V(cx, cy, 0.3), 'mark'));
  }

  // ---------- 8.2 notes: facts leave the sources as note cards and land in two piles ----------
  {
    const [cx, cy] = SPOT.notes;
    const sr = asm('ntSources', root, { title: "Fuentes", sub: M.SOURCES.map(s => s[0]).join(', ') });
    M.SOURCES.forEach(([n], i) => { slab(sr, 1.8, 2.2, 0.15, [cx - 5, cy + 2.2 - 2.4 * i, 0], { pal: 'blue', name: `Fuente: ${n}` }); labels.push(mark(n, () => V(cx - 6.1, cy + 2.2 - 2.4 * i, 0.4), 'tick')); });
    const nt = asm('ntCards', root, { title: "Fichas de notas", sub: "un dato en cada una, con su fuente" });
    const cnt = [0, 0], slot = M.NOTES.map(([, k]) => cnt[M.CATS.indexOf(k)]++);
    const pile = (k, s) => V(cx + 1 + 4 * k, cy - 1.8 + 0.75 * s, 0.2);
    const cards = M.NOTES.map(([t]) => tile(nt, labels, t, { w: 3.4, h: 0.6, d: 0.12, moves: true, cls: 'mark', name: `Nota: ${t}` }));
    ups.push(c => M.NOTES.forEach(([, cat], i) => { const k = M.note2(c, i); arcAt(V(cx - 5, cy + 2.2 - 2.4 * (i % 3), 0.3), pile(M.CATS.indexOf(cat), slot[i]), 1.4, 1, k, cards[i].position); cards[i].visible = k > 0.02; }));
    M.CATS.forEach((k, i) => labels.push(mark(k, () => V(cx + 1 + 4 * i, cy - 2.6, 0.4), 'vec')));
  }

  // ---------- 8.3 paraphrase: the source's words above; new words slide in below, keeping only the facts ----------
  {
    const [cx, cy] = SPOT.para;
    const sr = asm('paSource', root, { title: "Las palabras de la fuente", sub: M.SOURCE3.join(' ') });
    const rowOf = (g, words, y, pal, moves) => { const W = words.reduce((s, w) => s + tileW(w) + 0.15, -0.15); let x = cx - W / 2; return words.map(w => { const t = tile(g, labels, w, { pal: pal(w), pos: [x + tileW(w) / 2, y, 0], moves }); t.x0 = x + tileW(w) / 2; x += tileW(w) + 0.15; return t; }); };
    rowOf(sr, M.SOURCE3, cy + 1.6, w => M.KEPT.includes(w) ? 'blue' : 'paper', false);
    const pa = asm('paNew', root, { title: "Una paráfrasis", sub: M.PARA3.join(' ') });
    const nw = rowOf(pa, M.PARA3, cy - 1, w => M.KEPT.includes(w) ? 'blue' : 'red', true);
    ups.push(c => { const k = M.para3(c); nw.forEach((t, i) => { const d = smooth(i / nw.length * 0.6, i / nw.length * 0.6 + 0.4, k); t.position.set(t.x0, cy - 1 - 1.8 * (1 - d), 0.8 * (1 - d)); t.visible = d > 0.02; }); });
    labels.push(mark("la fuente", () => V(cx, cy + 2.5, 0.3)), mark("con mis propias palabras", () => V(cx, cy - 0.1, 0.3)));
  }

  // ---------- 8.4 a discussion: pawns round a table; the talking token passes from speaker to speaker ----------
  {
    const [cx, cy] = SPOT.circle, R = 2.6, n = M.N4, y0 = cy - 1.8, at = k => { const a = -Math.PI / 2 + 2 * Math.PI * k / n; return V(cx + R * Math.cos(a), y0, R * Math.sin(a)); };
    const tb = asm('dsTable', root, { title: "El grupo", sub: `${n} estudiantes en una discusión` });
    part(tb, cyl(1.6, 0.3, 48), { pal: 'base', tone: 'lo', name: "La tabla", pos: [cx, y0 + 0.15, 0] });
    const ps = Array.from({ length: n }, (_, k) => { const p = at(k); return pawn(tb, { pal: 'paper', name: `Estudiante ${k + 1}`, pos: [p.x, p.y, p.z], s: 2 }); });
    const tk = asm('dsToken', root, { title: "La ficha para hablar", sub: "un orador a la vez" });
    const ball = swarm(tk, TOKEN, 1, { pal: 'red', tone: 'hi', name: "A quién le toca", o: [cx, cy, 0] });
    ups.push(c => { const k = M.talk4(c), u = M.frac(M.U(c) * n), a = at((k + n - 1) % n), b = at(k), t = smooth(0, 0.3, u);
      arcAt(V(a.x, a.y + 1.6, a.z), V(b.x, b.y + 1.6, b.z), 1.2, 0, t, T1); ball.begin(); ball.put(T1.x, T1.y, T1.z, 1.2); ball.end();
      ps.forEach((p, j) => p.children.forEach(m => paint(m, j === k && t > 0.9 ? 'red' : 'paper'))); });
    labels.push(live(() => V(cx, cy + 2.6, 0), () => M.STEMS[M.talk4(now) % M.STEMS.length], 'vec'));
  }

  // ---------- 8.5 presenting: a speaker beside a poster whose panels light in order; an audience in rows ----------
  {
    const [cx, cy] = SPOT.present, y0 = cy - 2.2;
    const sp = asm('prSpeaker', root, { title: "El hablante", sub: "con claridad, a un ritmo constante, mirando al público" });
    pawn(sp, { pal: 'red', name: "El hablante", pos: [cx - 1.2, y0, 0], s: 2.6 });
    const vs = asm('prPoster', root, { title: "El apoyo visual", sub: M.PANELS.join(', ') });
    slab(vs, 4.6, 3.6, 0.15, [cx - 4.4, y0 + 2.4, -0.6], { pal: 'paper', tone: 'lo', name: "El cartel" });
    const panels = M.PANELS.map((p, i) => slab(vs, 2, 1.5, 0.08, [cx - 5.5 + 2.2 * (i % 2), y0 + 3.3 - 1.7 * Math.floor(i / 2), -0.45], { pal: 'base', name: `Panel: ${p}` }));
    const au = asm('prAudience', root, { title: "La audiencia", sub: "escuchando" });
    for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) pawn(au, { pal: 'paper', name: "Un oyente", pos: [cx + 2 + 1.3 * k, y0, 1.4 - 1.8 * r], s: 1.6 });
    ups.push(c => { const k = M.panel5(c); panels.forEach((m, i) => paint(m, i === k ? 'blue' : 'base')); });
    M.PANELS.forEach((p, i) => labels.push(mark(p, () => V(cx - 5.5 + 2.2 * (i % 2), y0 + 3.3 - 1.7 * Math.floor(i / 2), 0), 'mark')));
  }

  // ---------- 8.6 listening: a speaker's points fly to the listener, sorted into reasons and evidence ----------
  {
    const [cx, cy] = SPOT.listen, y0 = cy - 2;
    const sp = asm('lsSpeaker', root, { title: "El hablante", sub: "dando una charla corta" });
    pawn(sp, { pal: 'paper', name: "El hablante", pos: [cx - 5, y0, 0], s: 2.6 });
    const ls = asm('lsListener', root, { title: "El oyente", sub: "clasificando lo que se oye" });
    pawn(ls, { pal: 'paper', name: "El oyente", pos: [cx - 1.6, y0, 0], s: 2.2 });
    const pts = asm('lsPoints', root, { title: "Razones y evidencia", sub: "rojo: razones; azul: evidencias" });
    const cnt = { reason: 0, evidence: 0 }, slot = M.TALK.map(([k]) => cnt[k]++);
    const dest = (k, s) => V(cx + (k === 'reason' ? 1.4 : 6.4), y0 + 0.4 + 0.8 * s, 0.2);
    const ts = M.TALK.map(([k, t]) => tile(pts, labels, k === 'reason' ? `<span style="color: var(--red)">${t}</span>` : `<span style="color: ${COLOR.blue}">${t}</span>`, { w: 4.8, h: 0.6, d: 0.15, moves: true, cls: 'mark', name: `${k}: ${t}` }));
    ups.push(c => M.TALK.forEach(([k], i) => { const d = M.fly6(c, i); arcAt(V(cx - 5, y0 + 2.2, 0.4), dest(k, slot[i]), 1.6, 1, d, ts[i].position); ts[i].visible = d > 0.02; }));
    labels.push(mark('reasons', () => V(cx + 1.4, y0 - 0.35, 0.4), "vec red"), mark('evidence', () => V(cx + 6.4, y0 - 0.35, 0.4), "vec blue"));
  }

  return { labels, update(s) { now = s.c; for (const u of ups) u(s.c); } };
}
