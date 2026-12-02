// The figure for Modes and form: one scene per idea along +x, the camera flying between them page by page.
// Notation is paper and ink (a staff board, ink notes, Bravura accidentals); the keyboard is paper and ink keys that
// press; phrases are paper blocks carrying their melody as an ink line; sections are blocks on a timeline.
// Colour code: red is what the page is about (the mode's tonic window and the note sounding, a mode's characteristic
// degree, the contrasting phrase b, a conclusive cadence, the section playing); blue the second thing (the white keys'
// fixed half steps, the parallel scale's unaltered note, the varied phrase a′, an inconclusive cadence, a returning
// chorus). Every moving thing runs on loops that divide its scene's run; opening a breakdown sounds it (staff.js sounds()).
import * as THREE from 'three';
import { part, box, cyl, liveTube, shadeMat, V } from '../engine/parts.js';
import { staff, note, ledgers, accidental, barline, keyboard, sounds } from '../staff.js';
import * as M from './model.js';

const { T, smooth } = M;
export const ST = { ladder: 0, bright: 46, dark: 86, find: 126, letters: 166, period: 210, group: 252, form: 296 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;
const mats = {};
const matOf = pal => mats[pal] ||= shadeMat(pal);
// recolour every mesh in a group (a note lighting red as it sounds)
const paint = (g, pal) => g.traverse(o => { if (o.isMesh) o.material = matOf(pal); });
// an arc from A to B over the keys (a half step), built once
function arc(parent, pal, name, A, B, h) {
  const n = 24, geo = liveTube(n, 0.06, 8), m = part(parent, geo, { pal, tone: 'hi', name });
  geo.update(Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return V(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t)); }));
  return m;
}
// a phrase as a paper block carrying its melody as a stepped line (height = pitch), and its cadence as a tag at the end
const PAL_OF = l => l[0] === 'a' ? (l.length > 1 ? 'blue' : 'ink') : 'red';
function phrase(parent, k, x0, y0, w, l) {
  const H = 3.4, mel = M.melOf(k), base = T.parse('C4').dia, X = t => x0 + 0.4 + t / M.PHRASE_LEN * (w - 0.8), Y = n => y0 - 1.2 + (T.parse(n).dia - base) * 0.3;
  part(parent, box(w, H, 0.3, 0.06), { pal: 'board', tone: 'lo', name: `Frase ${l}`, pos: [x0 + w / 2, y0, 0] });
  const pts = []; let t = 0;
  for (const e of mel) { pts.push(V(X(t), Y(e.n), 0.25), V(X(t + e.dur) - 0.08, Y(e.n), 0.25)); t += e.dur; }
  const geo = liveTube(pts.length - 1, 0.07, 6); geo.update(pts);
  part(parent, geo, { pal: PAL_OF(l), tone: 'hi', name: `Melodía de la frase ${l}` });
  const cad = M.cadence(k), tag = part(parent, box(1.5, 0.8, 0.4, 0.06), { pal: M.conclusive(cad) ? 'red' : 'blue', tone: 'mid', name: M.CAD_NAME[cad], pos: [x0 + w - 0.75, y0 - H / 2 - 0.65, 0.1] });
  return { cad, tag, top: () => V(x0 + w / 2, y0 + H / 2 + 0.55, 0.2), tagAt: () => V(x0 + w - 0.75, y0 - H / 2 - 1.45, 0.5) };
}
// a playhead: a thin ink rod moved along a row
function head(parent, h) { const m = part(parent, box(0.08, h, 0.08), { pal: 'ink', tone: 'hi', name: "Ahora" }); m.userData.home = null; return m; }

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 8.1: the white keys as a ladder, the tonic moving up it one mode at a time ----------
  {
    const X = ST.ladder, w = 1.1, x0 = X - 7 * w;
    const kA = asm('whitekeys', root, { title: "Las teclas blancas", sub: "De C a C: los semitonos quedan fijos en E–F y B–C" });
    const kb = keyboard(kA, { at: [x0, 0, 3.2], from: 'C4', to: 'C6', w });
    const halves = [['E4', 'F4'], ['B4', 'C5'], ['E5', 'F5'], ['B5', 'C6']].map(([a, b]) => arc(kA, 'blue', "Semitono", kb.top(a).add(V(0, 0.3, 0)), kb.top(b).add(V(0, 0.3, 0)), 0.8));
    const lA = asm('ladder', root, { title: "Los siete modos", sub: "un mismo juego de teclas blancas, siete tónicas", sound: () => ({ play: M.whiteScale(M.ladderAt({ c: clk0 }).m).map(n => n + 'q').join(' '), bpm: 150 }) });
    const st = staff(lA, { at: [x0 - 3, 1.8, -1.6], s: 0.6, length: 34, clef: 'treble' });
    const xs = M.LADDER.map(n => (kb.x(n) - (x0 - 3)) / 0.6);
    const notes = M.LADDER.map((n, i) => { const g = note(lA, { value: 'w', s: 0.6, name: T.show(n) }); g.position.copy(st.NP(xs[i], n, 0.08)); return g; });
    ledgers(st, lA, xs[0], st.stepOf('C4')); [12, 13, 14].forEach(i => ledgers(st, lA, xs[i], st.stepOf(M.LADDER[i])));
    const bar = part(lA, box(8 * w - 0.1, 0.22, 0.3, 0.05), { pal: 'red', tone: 'hi', name: "La octava del modo" }); bar.userData.home = null;
    const tx = k => kb.x(M.whiteScale(M.MODES[k])[0]) + 3.5 * w;
    let at = M.ladderAt({ c: 0 }), clk0 = 0, j = -1;
    labels.push(live(() => V(bar.position.x, -0.2, 6.6), () => `${T.show(at.sc[0], false)} ${M.NAME(at.m)}`, "vec red"),
      ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => live(() => kb.top(at.sc[i]).add(V(0, -0.3, 1.5)), () => `${i % 7 + 1}`, 'tick')),
      live(() => st.P(14, 15, 0.1), () => M.steps(at.sc).join(' '), "vec red"),
      ...halves.map((_, i) => mark('H', () => kb.top(['E4', 'B4', 'E5', 'B5'][i]).add(V(w / 2, 1.7, 0)), "vec blue")));
    ups.push(s => {
      clk0 = s.reduced ? M.STILL.ladder : s.c;
      at = M.ladderAt(s); j = at.u > 0.2 ? Math.min(Math.floor((at.u - 0.2) / 0.7 * 8), 8) : -1;
      bar.position.set(lerp(tx((at.k + 6) % 7), tx(at.k), smooth(0, 0.15, at.u)), 0.05, 3.2 + 2.6);
      const lo = M.LADDER.indexOf(at.sc[0]);
      kb.release();
      notes.forEach((g, i) => { const inW = i >= lo && i <= lo + 7, tonic = i === lo || i === lo + 7; paint(g, inW ? (tonic || i - lo === j ? 'red' : 'ink') : 'base'); g.scale.setScalar(i - lo === j ? 1.25 : 1); });
      if (j >= 0 && j < 8) kb.press(at.sc[j], 1, 'red');
    });
  }

  // ---------- 8.1 a mode against its parallel major (or natural minor), the characteristic degree in red ----------
  const KEYS = { bright: ['brightRef', 'brightMode'], dark: ['darkRef', 'darkMode'] };   // spelled out: a `${key}Ref` template reads as text to the translator
  const compare = (key, C, X) => {
    const ref = T.scale(C.tonic, C.ref), refTitle = `${T.show(C.tonic, false)} ${C.ref === 'major' ? 'major' : "menor natural"}`;
    const rA = asm(KEYS[key][0], root, { title: refTitle, sub: `la escala ${C.ref === 'major' ? 'major' : 'minor'} paralela, para comparar`, sound: { play: ref.map(n => n + 'q').join(' '), bpm: 150 } });
    const rst = staff(rA, { at: [X - 9, 2.4, 0], s: 0.55, length: 32, clef: 'treble' });
    const xOf = i => 6 + i * 3.4;
    const rnotes = ref.map((n, i) => { const g = note(rA, { value: 'w', s: 0.55, name: T.show(n) }); g.position.copy(rst.NP(xOf(i), n, 0.08)); ledgers(rst, rA, xOf(i), rst.stepOf(n)); return g; });
    const mA = asm(KEYS[key][1], root, { title: "El modo", sub: "la misma tónica; un grado (locrio: dos) movido un semitono", sound: () => ({ play: T.scale(C.tonic, M.cmpAt({ c: clk0 }, key).m).map(n => n + 'q').join(' '), bpm: 150 }) });
    const mst = staff(mA, { at: [X - 9, -2.6, 0], s: 0.55, length: 32, clef: 'treble' });
    const sets = C.modes.map(m => {
      const g = new THREE.Group(); mA.add(g); g.visible = false;
      const alt = new Set(M.altered(m).map(a => a.deg));
      const ns = T.scale(C.tonic, m).map((n, i) => {
        const pal = alt.has(i % 7 + 1) ? 'red' : 'ink', x = note(g, { value: 'w', s: 0.55, pal, name: T.show(n) });
        x.position.copy(mst.NP(xOf(i), n, 0.08)); ledgers(mst, g, xOf(i), mst.stepOf(n));
        const acc = T.parse(n).acc; if (acc) accidental(mst, g, xOf(i) - 0.5, mst.stepOf(n), acc, { pal: 'red', partName: `${T.show(n)}: el grado característico` });
        return x;
      });
      return { g, ns, alt, m };
    });
    let at = M.cmpAt({ c: 0 }, key), clk0 = 0;
    labels.push(mark(refTitle, () => rst.P(0, 13, 0.1), 'board'),
      live(() => mst.P(-0.5, -4.5, 0.1), () => `${T.show(C.tonic, false)} ${M.NAME(at.m)}`, "vec red"),
      live(() => { const d = [...sets[at.k].alt][0]; return d ? sets[at.k].ns[d - 1].position.clone().add(V(0, 1.6, 0.3)) : null; }, () => M.altText(at.m), "vec red"),
      live(() => sets[at.k].alt.size ? null : mst.P(16, 11, 0.1), () => `= ${M.refName(at.m)}`, "vec red"));
    ups.push(s => {
      clk0 = s.reduced ? M.STILL[key] : s.c;
      at = M.cmpAt(s, key); const j = at.u > 0.15 ? Math.min(Math.floor((at.u - 0.15) / 0.75 * 8), 8) : -1;
      sets.forEach((S, i) => { S.g.visible = i === at.k; });
      const S = sets[at.k];
      S.ns.forEach((g, i) => g.scale.setScalar(i === j ? 1.3 : 1));
      rnotes.forEach((g, i) => paint(g, S.alt.has(i % 7 + 1) ? 'blue' : 'ink'));
    });
  };
  compare('bright', M.BRIGHT, ST.bright);
  compare('dark', M.DARK, ST.dark);

  // ---------- 8.1 finding the mode of a melody: its final (blue) and its telling degree (red) ----------
  {
    const X = ST.find, s = 0.6, sx = 4.5, bw = 2.0;
    const fA = asm('melody', root, { title: "Una melodía modal", sub: "tónica D, una tercera menor, B♮: D dórico", sound: { play: M.FIND.notes, bpm: 100 } });
    const st = staff(fA, { at: [X - 11, 0, 0], s, length: sx + M.FIND_LEN * bw + 1.5, clef: 'treble' });
    let t = 0;
    const evs = M.FIND_EV.map(e => {
      const n = e.notes[0], x = sx + t * bw + 0.6, d = M.degOf(n, M.FIND.tonic), pal = d === 6 ? 'red' : d === 1 ? 'blue' : 'ink';
      const g = note(fA, { value: e.d, s, up: T.parse(n).dia < T.parse('B4').dia, pal, name: `${T.show(n)} (grado ${d})` });
      g.position.copy(st.NP(x, n, 0.08)); ledgers(st, fA, x, st.stepOf(n));
      const o = { g, n, d, x, t0: t, t1: t + e.dur }; t += e.dur; return o;
    });
    [4, 8, 12].forEach(b => barline(st, fA, sx + b * bw + 0.1));
    const now = head(fA, 5.4);
    let k = -1;
    labels.push(...evs.map(e => mark(`${e.d}`, () => st.P(e.x, -5, 0.1), 'tick')), mark("B♮: 6 elevado (frente a D menor)", () => st.P(evs[5].x, 13.5, 0.1), "vec red"), mark("final: D", () => st.P(evs.at(-1).x, 10, 0.1), "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'find'), b = u * M.FIND_LEN * 1.15;         // the line, then a beat and a half of rest
      k = evs.findIndex(e => b >= e.t0 && b < e.t1);
      now.position.copy(st.P(sx + Math.min(b, M.FIND_LEN) * bw, 4, 0.3)); now.visible = b < M.FIND_LEN;
      evs.forEach((e, i) => e.g.scale.setScalar(i === k ? 1.3 : 1));
    });
  }

  // ---------- 8.2 four phrases lettered by melody: a a′ b a ----------
  {
    const X = ST.letters, w = 6.6, gap = 0.7, L = 4 * w + 3 * gap, x0 = X - L / 2;
    const ps = M.ROW.map((k, i) => {
      const l = M.ROW_L[i], a = asm(`ph${i}`, root, { title: `Frase ${i + 1}: ${l}`, sub: l === 'a' && i ? "una repetición literal de la frase 1" : l === 'a′' ? "frase 1 variada: mismo comienzo, final nuevo" : l === 'b' ? "una frase contrastante: melodía nueva" : "la primera frase", sound: M.playOf([k], 100) });
      return { a, k, l, ...phrase(a, k, x0 + i * (w + gap), 0, w, l) };
    });
    const now = head(root, 4.6);
    labels.push(...ps.map(p => mark(`<i>${p.l}</i>`, p.top, `vec ${PAL_OF(p.l) === 'ink' ? 'grey' : PAL_OF(p.l)}`)), ...ps.map(p => mark(p.cad, p.tagAt, 'tick')));
    ups.push(s => {
      const u = M.U(s, 'letters'), i = Math.floor(u * 4), f = u * 4 - i;
      now.position.set(x0 + i * (w + gap) + 0.4 + f * (w - 0.8), 0, 0.5);
    });
  }

  // ---------- 8.2 two periods: antecedent and consequent, their cadences; parallel above, contrasting below ----------
  const period = (key, ks, X, y, title) => {
    const w = 8.4, gap = 0.6, L = 2 * w + gap, x0 = X - L / 2, ls = M.letters(ks);
    const a = asm(key, root, { title, sub: `${ls.join(' ')}: ${M.CAD_NAME[M.cadence(ks[0])]}, luego ${M.CAD_NAME[M.cadence(ks[1])]}`, sound: M.playOf(ks, 100) });
    const ps = ks.map((k, i) => ({ l: ls[i], ...phrase(a, k, x0 + i * (w + gap), y, w, ls[i]) }));
    part(a, box(L, 0.16, 0.2, 0.04), { pal: 'dark', tone: 'mid', name: "Un periodo", pos: [X, y + 2.1, 0] });
    const now = head(a, 4.2);
    labels.push(...ps.map((p, i) => mark(`${i ? 'consequent' : 'antecedent'} · <i>${p.l}</i>`, () => p.top().add(V(0, 1.0, 0)), `vec ${PAL_OF(p.l) === 'ink' ? 'grey' : PAL_OF(p.l)}`)),
      ...ps.map(p => mark(p.cad, p.tagAt, 'tick')), mark(`${M.periodKind(ks)} period`, () => V(X - L / 2, y + 4.3, 0), 'board'));
    ups.push(s => { const u = M.U(s, 'period'), i = Math.floor(u * 2), f = u * 2 - i; now.position.set(x0 + i * (w + gap) + 0.4 + f * (w - 0.8), y, 0.5); });
  };
  period('parallel', M.PARALLEL, ST.period, 3.4, "Un periodo paralelo");
  period('contrasting', M.CONTRAST, ST.period, -5.2, "Un periodo contrastante");

  // ---------- 8.2 a phrase group: three phrases, only the last conclusive ----------
  {
    const X = ST.group, w = 7.4, gap = 0.7, L = 3 * w + 2 * gap, x0 = X - L / 2;
    const a = asm('group', root, { title: "Un grupo de frases", sub: "tres frases que van juntas; no son antecedente y consecuente", sound: M.playOf(M.GROUP, 100) });
    const ps = M.GROUP.map((k, i) => ({ l: M.GROUP_L[i], ...phrase(a, k, x0 + i * (w + gap), 0, w, M.GROUP_L[i]) }));
    part(a, box(L, 0.16, 0.2, 0.04), { pal: 'dark', tone: 'mid', name: "Un grupo de frases", pos: [X, 2.1, 0] });
    const now = head(a, 4.2);
    labels.push(...ps.map(p => mark(`<i>${p.l}</i>`, () => p.top().add(V(0, 0.4, 0)), `vec ${PAL_OF(p.l) === 'ink' ? 'grey' : PAL_OF(p.l)}`)), ...ps.map(p => mark(p.cad, p.tagAt, 'tick')),
      mark("grupo de frases", () => V(x0, 4.0, 0), 'board'));
    ups.push(s => { const u = M.U(s, 'group'), i = Math.floor(u * 3), f = u * 3 - i; now.position.set(x0 + i * (w + gap) + 0.4 + f * (w - 0.8), 0, 0.5); });
  }

  // ---------- 8.3 sections as timelines: a song, and a piece with a codetta and a coda ----------
  {
    const X = ST.form, L = 28;
    const row = (key, list, y, title, back) => {
      const a = asm(key, root, { title, sub: list.map(([n]) => n).join(' · ') });
      const per = L / M.bars(list); let b = 0;
      const blocks = list.map(([n, len], i) => {
        const x = X - L / 2 + (b + len / 2) * per, p = part(a, box(len * per - 0.12, 1.8, 0.6, 0.06), { pal: back(n) ? 'blue' : 'paper', tone: 'mid', name: `${n}, ${len} compases`, pos: [x, y, 0] });
        p.userData.home = null; b += len;
        labels.push(mark(n, () => V(x, y + (i % 2 ? -1.55 : 1.55), 0.3), 'tick'));
        return { p, n };
      });
      const now = head(a, 2.6);
      labels.push(mark(title, () => V(X - L / 2, y + 2.7, 0), 'board'));
      ups.push(s => {
        const u = M.U(s, 'form'), at = M.sectionAt(list, u);
        now.position.set(X - L / 2 + u * L, y, 0.45);
        blocks.forEach((B, i) => { B.p.material = matOf(i === at.i ? 'red' : back(B.n) ? 'blue' : 'paper'); B.p.position.z = i === at.i ? 0.25 : 0; });
      });
    };
    row('song', M.SONG, 3.0, "Una canción", n => n === 'chorus');
    row('piece', M.PIECE, -3.4, "Una pieza en dos secciones", n => n === 'A');
  }

  return {
    labels,
    update(s) { for (const f of ups) f(s); sounds(E); },
  };
}
