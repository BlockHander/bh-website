// The figure: one scene per idea along +x, the camera flying between them page by page. Sections and phrases are
// cards of paper with the tune's notes as beads at their heights (higher bead, higher note); the written music is a
// staff from AP Music Theory's kit. Colour code: red is what is playing right now (the note, the phrase, the playhead,
// the B section that is new); blue the first idea and its return (A, the repeated phrase, the arc back home).
// Opening a breakdown plays it (staff.js sounds()). Every song, section and moment comes from model.js.
import * as THREE from 'three';
import { sheet, pen, path, block, place, pop, stroke, setStroke, V } from '../k5a.js';
import { part, box, shadeMat } from '../engine/parts.js';
import { staff, note, ledgers, barline, sounds } from '../staff.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, same: 40, repeat: 80, ab: 120, aba: 160, round: 200 };

const out = c => 1 - M.smooth(0.93, 0.995, M.U(c));
const BEAD = new THREE.SphereGeometry(0.13, 16, 12);
// a card holding a tune as beads: x across by beats, y up by scale steps; returns the beads (and their x, y)
function tuneCard(parent, src, cx, cy, w, h, { pal = 'board', name = "Frase", bead = 'ink', lo = 26, hi = 36 } = {}) {
  sheet(parent, w, h, [cx, cy, -0.05], { pal, name, tone: 'lo' });
  const ns = M.notes(src), total = ns.reduce((t, x) => t + x.d, 0);
  let t = 0;
  return ns.map(x => {
    const px = cx - w / 2 + 0.3 + (w - 0.6) * (t + 0.25) / total, py = cy - h / 2 + 0.3 + (h - 0.6) * (M.dia(x.n) - lo) / (hi - lo);
    const m = part(parent, BEAD, { pal: bead, tone: 'hi', name: x.n, pos: [px, py, 0.08] }); m.userData.home = null; m.userData.t = t; t += x.d;
    return m;
  });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  const red = shadeMat('red');

  // ---------- opener: A, then something new, B, then A again ----------
  {
    const ox = ST.open, xs = [-4, 0, 4];
    const blocks = M.OPEN.map((L, i) => {
      const g = asm(i === 1 ? 'openB' : i ? 'openA2' : 'openA', root, { title: `Sección ${L}`, sub: i === 1 ? "algo nuevo" : i ? "la primera parte, que regresa" : "la primera parte", sound: { play: M.SECTIONS[i][1], bpm: 140 } });
      const m = part(g, box(3.4, 2.4, 0.4, 0.08), { pal: L === 'A' ? 'blue' : 'red', tone: 'mid', name: `Sección ${L}` }); m.userData.home = null; m.position.set(ox + xs[i], 0, 0);
      mark(L, () => m.visible ? V(ox + xs[i], 0, 0.4) : null, "num big");
      return m;
    });
    ups.push(c => { const n = M.openShown(c), o = out(c); blocks.forEach((m, i) => pop(m, n > i ? o : 0)); });
  }

  // ---------- MU:Re7 same and different: the six phrases of "Twinkle, Twinkle" ----------
  {
    const ox = ST.same, pos = [[-3.9, 1.5], [0, 1.5], [3.9, 1.5], [-3.9, -1.7], [0, -1.7], [3.9, -1.7]];
    const pal = { a: 'blue', b: 'ink', c: 'red' };
    const cards = M.PHRASES.map((p, i) => {
      const g = asm(`phrase${i + 1}`, root, { title: `Frase ${i + 1}`, sub: `“${p.words}” ${i && M.PHRASES.findIndex(q => q.play === p.play) < i ? `igual que la frase ${M.PHRASES.findIndex(q => q.play === p.play) + 1}` : 'new'}`, sound: { play: p.play, bpm: 120 } });
      const grp = new THREE.Group(); g.add(grp);
      const beads = tuneCard(grp, p.play, ox + pos[i][0], pos[i][1], 3.5, 2, { bead: pal[p.kind], name: `Frase ${i + 1}` });
      mark(p.words, V(ox + pos[i][0], pos[i][1] - 1.3, 0.1), 'mark');
      return { grp, beads, pal: pal[p.kind] };
    });
    ups.push(c => {
      const { k, beat } = M.phraseAt(c), o = out(c) > 0.5;
      cards.forEach((cd, i) => { cd.grp.position.z = i === k && o ? 0.5 : 0; cd.beads.forEach((b, j) => { const on = i === k && j === M.noteOfBeat(beat) && o; b.material = on ? red : shadeMat(cd.pal); b.scale.setScalar(on ? 1.6 : 1); }); });
    });
  }

  // ---------- MU:Pr4 a repeat sign: "Hot Cross Buns", its first measure played twice ----------
  {
    const ox = ST.repeat, s = 0.42, L = 34;
    const sg = asm('staff', root, { title: "La música escrita", sub: "“Hot Cross Buns”: tres compases escritos, cuatro tocados" });
    const st = staff(sg, { at: [ox - L * s / 2, -0.4, 0], s, length: L, clef: 'treble' });
    // the measures' notes: [measure, value, note, x in staff spaces]
    const evs = [[1, 'q', 'E4', 7], [1, 'q', 'D4', 9], [1, 'h', 'C4', 11], ...M.notes(M.HOT.m2).map((x, i) => [2, 'e', x.n, 15 + i * 1.3]), [3, 'q', 'E4', 27.5], [3, 'q', 'D4', 29.5], [3, 'h', 'C4', 31.5]];
    const ng = asm('notes', root, { title: "Las notas", sub: "rojas mientras suenan", sound: { play: M.HOT_PLAYED, bpm: 110 } });
    const heads = evs.map(([, v, n, x]) => { const g = note(ng, { value: v, up: true, s, name: n }); g.position.copy(st.NP(x, n, 0.08)); if (n === 'C4') ledgers(st, ng, x, st.stepOf(n)); return g; });
    const rg = asm('repeats', root, { title: "Signos de repetición", sub: "los puntos miran hacia la música que se toca otra vez" });
    const dots = x => [3, 5].forEach(step => part(rg, new THREE.SphereGeometry(0.075, 12, 8), { pal: 'red', tone: 'hi', name: "Punto de repetición", pos: st.P(x, step, 0.06).toArray() }));
    barline(st, rg, 4.6, { heavy: true, name: "Inicio de repetición" }); barline(st, rg, 5.1, { name: "Inicio de repetición" }); dots(5.6);
    dots(12.7); barline(st, rg, 13.2, { name: "Fin de repetición" }); barline(st, rg, 13.7, { heavy: true, name: "Fin de repetición" });
    barline(st, sg, 26); barline(st, sg, 33.3, { heavy: true, name: "Barra final" });
    const hx = { 1: [7, 9, 11, 11], 2: [15, 17.6, 20.2, 22.8], 3: [27.5, 29.5, 31.5, 31.5] };   // where each beat of a measure sits
    const hg = asm('playhead', root, { title: "Dónde estamos", sub: "por el compás 1, de regreso al inicio de la repetición, otra vez por ella, y luego adelante" });
    const ph = stroke(hg, { r: 0.05, pal: 'red', name: "Cursor de reproducción" });
    const back = pen(hg, { pal: 'red', r: 0.04, n: 60, name: "De regreso al signo de repetición" });
    const arc = path(t => st.P(13 - 7.2 * t, 12 + 3 * Math.sin(Math.PI * t), 0.1), 60);
    mark('1', st.P(9, 13, 0), "num sm"); mark('2', st.P(19, 13, 0), "num sm"); mark('3', st.P(29.5, 13, 0), "num sm");
    let pass = 1;
    mark('', () => st.P(9, -6, 0), 'mark'); labels.at(-1).text = () => `compás 1, vez ${pass}`;
    ups.push(c => {
      const b = M.beatNow(c), w = M.whereHot(b), xs = hx[w.m], k = Math.min(Math.floor(w.at), 3), x = xs[k] + ((xs[k + 1] ?? xs[k] + 1.6) - xs[k]) * (w.at - k) * (k < 3 ? 1 : 0.5);
      pass = w.pass;
      setStroke(ph, st.P(x - 0.8, -3.2, 0.12), st.P(x - 0.8, 11, 0.12));
      // the note sounding: the last one that started at or before this beat in this measure
      let on = -1; evs.forEach(([m, , , ex], i) => { if (m === w.m && ex <= x - 0.79 + 0.01) on = i; });
      heads.forEach((g, i) => g.traverse(o => { if (o.isMesh) o.material = i === on ? red : shadeMat('ink'); }));
      const jump = M.smooth(3.6, 4.0, b) * (1 - M.smooth(4.3, 4.8, b));
      back.set(arc, jump > 0.01 ? jump : 0); back.visible = jump > 0.01;
    });
  }

  // ---------- MU:Re7 AB form: two different sections, one after the other ----------
  {
    const ox = ST.ab, nA = M.beats(M.AB.A), nB = M.beats(M.AB.B), W = 11, wA = W * nA / (nA + nB), wB = W * nB / (nA + nB), x0 = ox - W / 2;
    const ag = asm('sectionA', root, { title: "Sección A", sub: "la primera idea: suave, sube y baja", sound: { play: M.AB.A, bpm: 110 } });
    const bg = asm('sectionB', root, { title: "Sección B", sub: "una idea diferente: notas más rápidas, más agudas", sound: { play: M.AB.B, bpm: 110 } });
    const beads = [...tuneCard(ag, M.AB.A, x0 + wA / 2, 0, wA - 0.15, 3.2, { bead: 'blue', name: "Sección A" }), ...tuneCard(bg, M.AB.B, x0 + wA + wB / 2, 0, wB - 0.15, 3.2, { bead: 'red', name: "Sección B" })];
    mark('A', V(x0 + wA / 2, 2.2, 0.1), "num big blue"); mark('B', V(x0 + wA + wB / 2, 2.2, 0.1), "num big red");
    const hg = asm('playhead3', root, { title: "Dónde estamos", sub: "A, luego B" });
    const ph = stroke(hg, { r: 0.05, pal: 'red', name: "Cursor de reproducción" });
    ups.push(c => {
      const u = M.abAt(c), x = x0 + W * u;
      setStroke(ph, V(x, -1.9, 0.2), V(x, 1.9, 0.2));
      beads.forEach(b => b.scale.setScalar(Math.abs(b.position.x - x) < 0.25 ? 1.6 : 1));
    });
  }

  // ---------- MU:Re7 ABA form: "Twinkle, Twinkle", away and back home ----------
  {
    const ox = ST.aba, xs = [-4, 0, 4], W = 3.7;
    const beads = M.SECTIONS.map(([L, src], i) => {
      const g = asm(i === 1 ? 'abaB' : i ? 'abaA2' : 'abaA', root, { title: `Sección ${L}`, sub: i === 1 ? "“Up above the world so high, like a diamond in the sky”" : "“Twinkle, twinkle, little star, how I wonder what you are”", sound: { play: src, bpm: 140 } });
      mark(L, V(ox + xs[i], 2.1, 0.1), `num big ${L === 'A' ? 'blue' : 'red'}`);
      return tuneCard(g, src, ox + xs[i], 0, W, 3, { bead: L === 'A' ? 'blue' : 'red', name: `Sección ${L}` });
    });
    const hg = asm('home', root, { title: "De regreso a casa", sub: "la última sección es otra vez la primera" });
    const arc = path(t => V(ox - 4 + 8 * t, -1.9 - 1.5 * Math.sin(Math.PI * t), 0.15), 80);
    const back = pen(hg, { pal: 'blue', r: 0.06, n: 120, name: "A regresa" });
    const ph = stroke(root, { r: 0.05, pal: 'red', name: "Cursor de reproducción" });
    mark("igual", V(ox, -3.75, 0.1), 'mark');
    ups.push(c => {
      const u = M.abaAt(c), k = M.sectionAt(c), f = M.frac(u * 3) * (u < 1 ? 1 : 0) + (u >= 1 ? 1 : 0), x = ox + xs[k] - W / 2 + 0.2 + (W - 0.4) * f;
      setStroke(ph, V(x, -1.6, 0.2), V(x, 1.6, 0.2));
      beads.forEach((bs, i) => bs.forEach(b => b.scale.setScalar(i === k && Math.abs(b.position.x - x) < 0.13 ? 1.6 : 1)));
      const a = M.smooth(0.66, 0.74, u) * out(c); back.set(arc, Math.max(a, 0.001)); back.visible = a > 0.01;
    });
  }

  // ---------- MU:Pr4 a round: three voices, the same melody, each two measures behind ----------
  {
    const ox = ST.round, mw = 0.95, x0 = ox - M.MEASURES * mw / 2, ys = [2, 0, -2];
    const pals = ['blue', 'paper', 'red', 'dark'];                          // one colour for each two-measure line of the song
    const lanes = ys.map((y, v) => {
      const g = asm(`voice${v + 1}`, root, { title: `Voz ${v + 1}`, sub: v ? `empieza ${M.ENTRY * v} compases después de la voz 1` : "empieza la canción", sound: { play: M.FRERE.join(' '), bpm: 120 } });
      mark(`voice ${v + 1}`, V(x0 - 0.8, y, 0.1), 'mark');
      return M.FRERE.map((_, m) => {
        const b = block(g, { pal: pals[m >> 1], name: `Voz ${v + 1}, compás ${m + 1}` });
        place(b, x0 + (m + M.ENTRY * v) * mw + 0.04, x0 + (m + M.ENTRY * v + 1) * mw - 0.04, y - 0.6, y + 0.6, 0, 0.3);
        return b;
      });
    });
    M.WORDS.forEach((w, j) => mark(w, V(x0 + (2 * j + 1) * mw, j % 2 ? 3.5 : 3.0, 0.1), 'mark'));
    const hg = asm('roundhead', root, { title: "Ahora", sub: "las voces cantan palabras diferentes al mismo tiempo, y encajan" });
    const ph = stroke(hg, { r: 0.05, pal: 'red', name: "Cursor de reproducción" });
    ups.push(c => {
      const t = M.roundAt(c), x = x0 + t * mw;
      setStroke(ph, V(x, -2.9, 0.5), V(x, 2.9, 0.5));
      lanes.forEach((bs, v) => { const m = M.voiceMeasure(v, t); bs.forEach((b, i) => { b.position.z = i === m ? 0.35 : 0.15; }); });
    });
  }

  return { labels, update: (s) => { for (const f of ups) f(s.c); sounds(E); } };
}
