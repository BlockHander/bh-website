// The figure for Music fundamentals II: one scene per idea along +x, the camera flying between them page by page.
// Notation is paper and ink (staff boards, ink notes, extruded Bravura clefs and accidentals), keys are paper and ink
// that press, and rhythms, textures and timbres are rows of paper blocks. Colour code: red is what the page is about
// (the note sounding, the interval named, the key compared, the dissonance, the beat now); blue the second thing (the
// raised degrees of minor, the home key, the sounding pitch of a transposing instrument, the consonance it resolves to,
// the other voices). Every moving thing runs on loops that divide its scene's run; opening a breakdown sounds it.
import * as THREE from 'three';
import { part, box, cyl, liveTube, shadeMat, V } from '../engine/parts.js';
import { staff, note, ledgers, accidental, keySig, keyboard, glyph, sounds, BLOCK } from '../staff.js';
import { playString } from '../score.js';
import * as M from './model.js';

const { T, smooth } = M;
export const ST = { open: 0, minor: 50, relative: 100, related: 150, scales: 200, ivl: 245, conso: 290, invert: 335, transpose: 380, timbre: 425,
  melody: 475, mtrans: 525, texture: 575, devices: 625, hemiola: 675, irregular: 725 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;
const sh = n => T.show(n, false);
const cap = s => s[0].toUpperCase() + s.slice(1);
// a block moved and sized every frame
function block(parent, pal, name, { tone = 'mid', ex } = {}) { const m = part(parent, BLOCK, { pal, tone, name, ex }); m.userData.home = null; return m; }
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// recolour every mesh in a group (a note lighting red as it sounds)
const paint = (g, pal) => g.traverse(o => { if (o.isMesh) o.material = shadeMat(pal); });
// an arc from A to B (a move on the keyboard or the staff), a tube rewritten in place
function arc(parent, pal, name) {
  const n = 32, geo = liveTube(n, 0.06, 8), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  return { m, set(A, B, h, u = 1) { m.visible = u > 0.01; if (!m.visible) return; for (let i = 0; i <= n; i++) { const t = u * i / n; pts[i].set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t)); } geo.update(pts); } };
}
// a rod from A to B (a fixed connection: a step or a leap in a melody)
function rod(parent, A, B, { pal = 'ink', tone = 'mid', name, r = 0.05 } = {}) {
  const m = part(parent, cyl(r, 1, 8), { pal, tone, name }); m.position.copy(A).lerp(B, 0.5); m.scale.set(1, A.distanceTo(B), 1);
  m.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize()); return m;
}
// notes written on a staff at xs (staff spaces), with ledger lines and the accidentals `accs` says to show
function writeNotes(st, parent, notes, xs, { value = 'q', accs = [], names = n => T.show(n), pal = 'ink' } = {}) {
  return notes.map((n, i) => {
    const g = new THREE.Group(); parent.add(g);
    const v = Array.isArray(value) ? value[i] : value, step = st.stepOf(n);
    const nt = note(g, { value: v, up: step < 4, s: st.s, pal, name: names(n) }); nt.position.copy(st.NP(xs[i], n, 0.08));
    ledgers(st, g, xs[i], step);
    if (accs[i] != null) accidental(st, g, xs[i], step, accs[i], { partName: `${names(n)}: alteración accidental` });
    g.userData.note = nt; return g;
  });
}
const tokens = (ns, d = 'q') => ns.map(n => n + d).join(' ');

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a melody in D minor, each move named as an interval ----------
  {
    const X = ST.open;
    const kA = asm('okb', root, { title: "El teclado", sub: "cada tecla está a un semitono de la siguiente" });
    const kb = keyboard(kA, { at: [X - 8, 0, 3.2], from: 'C4', to: 'E5', w: 1.0 });
    const mA = asm('omel', root, { title: "Una melodía en D menor", sub: "diez notas, nueve intervalos entre ellas", sound: { play: tokens(M.OPEN_MEL), bpm: 96 } });
    const st = staff(mA, { at: [X - 8.4, 2.2, -1.2], s: 0.7, length: 24, clef: 'treble' });
    const kw = keySig(st, mA, 3.3, M.MINOR_KEY);
    const xs = M.OPEN_MEL.map((_, i) => 4.6 + kw + i * 1.9);
    const notes = writeNotes(st, mA, M.OPEN_MEL, xs, { accs: M.shownAcc(M.OPEN_MEL, M.MINOR_KEY) });
    const iA = asm('oiv', root, { title: "El intervalo", sub: "de cada nota a la siguiente: un tamaño y una calidad" });
    const hop = arc(iA, 'blue', "El intervalo recién tocado");
    const lead = part(mA, cyl(0.03, 1, 8), { pal: 'red', tone: 'hi', name: "De la nota a la tecla" }); lead.userData.home = null;
    let at = { k: -1 };
    labels.push(live(() => at.k > 0 ? kb.top(M.OPEN_MEL[at.k - 1]).lerp(kb.top(M.OPEN_MEL[at.k]), 0.5).add(V(0, 1.9, 0)) : null, () => at.k > 0 ? `<b>${M.OPEN_IV[at.k - 1]}</b> ${M.longIv(M.OPEN_IV[at.k - 1])}` : '', "vec blue"),
      live(() => at.k >= 0 ? notes[at.k].userData.note.position.clone().add(V(0, -1.25, 0.3)) : null, () => at.k >= 0 ? T.show(M.OPEN_MEL[at.k]) : '', "vec red"));
    ups.push(s => {
      at = M.openAt(s); kb.release();
      notes.forEach((g, i) => paint(g, i === at.k ? 'red' : 'ink'));
      if (at.k >= 0) {
        const n = M.OPEN_MEL[at.k]; kb.press(n, smooth(0, 0.15, at.u) * (1 - smooth(0.8, 1, at.u)), 'red');
        if (at.k > 0) kb.press(M.OPEN_MEL[at.k - 1], 0.3 * (1 - smooth(0, 0.5, at.u)), 'blue');
        const A = kb.top(n), B = notes[at.k].userData.note.position.clone().add(V(0, -0.5, 0));
        lead.visible = true; lead.position.copy(A).lerp(B, 0.5); lead.scale.set(1, A.distanceTo(B), 1); lead.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize());
        if (at.k > 0) hop.set(kb.top(M.OPEN_MEL[at.k - 1]).add(V(0, 0.3, 0)), kb.top(n).add(V(0, 0.3, 0)), 1.2, smooth(0, 0.4, at.u)); else hop.set(V(), V(), 0, 0);
      } else { lead.visible = false; hop.set(V(), V(), 0, 0); }
    });
  }

  // ---------- 2.1 minor scales: D minor natural, harmonic, melodic, up and down ----------
  {
    const X = ST.minor;
    const sA = asm('mscale', root, { title: "D menor, tres formas", sub: "natural; el armónico eleva 7̂; el melódico eleva 6̂ y 7̂ al subir",
      sound: () => ({ play: tokens(M.MINOR_SHOW[M.minorAt({ c: clk0 }).f].notes, 'e'), bpm: 132 }) });
    const st = staff(sA, { at: [X - 10.2, 3.0, -1.6], s: 0.6, length: 34, clef: 'treble' });
    const kw = keySig(st, sA, 3.3, M.MINOR_KEY);
    const xs = Array.from({ length: 15 }, (_, i) => 4.4 + kw + i * 1.95);
    const nat = M.MINOR_SHOW[0].notes;
    const forms = M.MINOR_SHOW.map(f => { const g = new THREE.Group(); sA.add(g); const ns = writeNotes(st, g, f.notes, xs, { accs: M.shownAcc(f.notes, M.MINOR_KEY) }); g.visible = false; return { g, ns, raised: f.notes.map((n, i) => n !== nat[i]) }; });
    const kA = asm('mkb', root, { title: "El teclado", sub: "de D a D, con 6̂ y 7̂ elevados cuando una forma los necesita", sound: { play: "[D4 F4 A4]h [C#4 E4 A4]h [D4 F4 A4]h", bpm: 80 } });
    const kb = keyboard(kA, { at: [X - 8, -1.6, 2.6], from: 'C4', to: 'E5', w: 1.0 });
    let at = M.minorAt({ c: 0 }), clk0 = 0;
    labels.push(live(() => V(X, 7.2, -1.6), () => `D ${M.FORMS[at.f]} menor${at.f === 1 ? ": C♯ elevada" : at.f === 2 ? ": B♮ y C♯ al subir, C♮ y B♭ al bajar" : ''}`, "vec red"),
      mark('up', () => st.P(xs[3], -3.4), 'tick'), mark('down', () => st.P(xs[11], -3.4), 'tick'));
    ups.push(s => {
      clk0 = s.reduced ? M.STILL.minor : s.c;
      at = M.minorAt(s); kb.release();
      forms.forEach((f, i) => { f.g.visible = i === at.f; if (i === at.f) f.ns.forEach((g, j) => paint(g, j === at.k ? 'red' : f.raised[j] ? 'blue' : 'ink')); });
      const f = M.MINOR_SHOW[at.f];
      f.notes.slice(0, 8).forEach((n, j) => { if (forms[at.f].raised[j]) kb.press(n, 0.25, 'blue'); });
      if (at.k >= 0) kb.press(f.notes[at.k], smooth(0, 0.2, at.u), 'red');
    });
  }

  // ---------- 2.2 relative keys: G major and E minor share one sharp ----------
  {
    const X = ST.relative;
    const stafs = [M.REL_MAJOR, M.REL_MINOR].map((k, h) => {
      const a = asm(h ? 'rmin' : 'rmaj', root, { title: T.keyName(k), sub: `${M.sigText(k)}: tónica ${sh(M.REL_SCALES[h][0])}`, sound: { play: tokens(M.REL_SCALES[h]) + ' ' + tokens([M.REL_SCALES[h][0]], 'h'), bpm: 132 } });
      const st = staff(a, { at: [X - 7.6, h ? 0.4 : 5.4, -1.4], s: 0.55, length: 26, clef: 'treble' });
      const kw = keySig(st, a, 3.3, k), xs = M.REL_SCALES[h].map((_, i) => 4.6 + kw + i * 2.4);
      return { st, ns: writeNotes(st, a, M.REL_SCALES[h], xs), xs };
    });
    const kA = asm('rkb', root, { title: "Las mismas siete teclas", sub: "un sostenido, F♯: ambas escalas usan exactamente estas notas" });
    const kb = keyboard(kA, { at: [X - 6.3, -3.4, 2.2], from: 'C4', to: 'G5', w: 0.9 });
    const down = arc(kA, 'blue', "Una tercera menor hacia abajo: la relativa menor");
    let at = { h: 0, k: -1 };
    labels.push(mark(`${T.keyName(M.REL_MAJOR)} · ${M.sigText(M.REL_MAJOR)}`, () => V(X - 6.0, 8.4, -1.4), 'board'), mark(`${T.keyName(M.REL_MINOR)} · ${M.sigText(M.REL_MINOR)}`, () => V(X - 6.0, 3.4, -1.4), 'board'),
      live(() => kb.top('F4').add(V(0, 2.0, 0)), () => "tercera menor hacia abajo", "vec blue"));
    ups.push(s => {
      at = M.relAt(s); kb.release();
      stafs.forEach((x, h) => x.ns.forEach((g, i) => paint(g, h === at.h && i === at.k ? 'red' : i === 0 || i === 7 ? 'blue' : 'ink')));
      if (at.k >= 0) kb.press(M.REL_SCALES[at.h][at.k], 1, 'red');
      kb.press(M.REL_SCALES[at.h][0], at.k === 0 ? 1 : 0.5, at.k === 0 ? 'red' : 'blue');
      down.set(kb.top(M.REL_MAJOR + '4').add(V(0, 0.3, 0)), kb.top(M.REL_SCALES[1][0]).add(V(0, 0.3, 0)), 1.3, 1);
    });
  }

  // ---------- 2.3 key relationships: the keys round D major, laid out by signature ----------
  {
    const X = ST.related, cw = 2.7, colX = i => X + (i - 3) * cw, rowY = mn => mn ? -1.2 : 1.6;
    const bA = asm('rband', root, { title: "Tonalidades vecinas", sub: "armaduras que difieren en una alteración como máximo de los dos sostenidos de D mayor" });
    const ci = M.COUNTS.indexOf(T.count(M.HOME));
    part(bA, box(cw * 3 + 0.2, 5.4, 0.2, 0.06), { pal: 'base', tone: 'faint', name: "A una alteración como máximo", pos: [colX(ci), 0.2, -0.5] });
    const tA = asm('rtiles', root, { title: "Tonalidades por armadura", sub: "mayores arriba, sus relativas menores abajo", sound: () => { const t = M.TARGETS[M.relatedAt({ c: clk0 }).k]; return { play: `[${T.chord('D4', 'M').join(' ')}]h [${T.chord(T.key(t).tonic + '4', T.key(t).mode === 'major' ? 'M' : 'm').join(' ')}]h`, bpm: 70 }; } });
    const hA = asm('rhome', root, { title: "D mayor, la tonalidad principal", sub: "dos sostenidos: F♯ y C♯", sound: { play: `[${T.chord('D4', 'M').join(' ')}]w`, bpm: 70 } });
    const tiles = M.TILES.map(k => { const i = M.COUNTS.indexOf(T.count(k)), mn = T.key(k).mode === 'minor';
      const t = part(k === M.HOME ? hA : tA, box(2.2, 2.0, 0.5, 0.1), { pal: k === M.HOME ? 'blue' : 'paper', tone: 'lo', name: T.keyName(k), pos: [colX(i), rowY(mn), 0] }); t.userData.home = null; return { k, t, i, mn }; });
    let at = { k: 0, u: 0 }, clk0 = 0;
    labels.push(...tiles.map(({ k, i, mn }) => mark(mn ? sh(T.key(k).tonic + '4').toLowerCase() : sh(k + '4'), () => V(colX(i), rowY(mn), 0.5), 'board')),
      ...M.COUNTS.map((n, i) => mark(n ? `${Math.abs(n)}${n > 0 ? '♯' : '♭'}` : '0', () => V(colX(i), 3.5, 0), 'tick')),
      mark('major', () => V(colX(0) - 2.4, rowY(false), 0), 'tick'), mark('minor', () => V(colX(0) - 2.4, rowY(true), 0), 'tick'),
      live(() => V(X, -3.6, 0.4), () => { const t = M.TARGETS[at.k], r = M.relation(M.HOME, t); return `D mayor → ${T.keyName(t)}: ${r.kind ? r.kind + ', ' : ''}${r.close ? 'closely' : 'distantly'} relacionada (${r.d} cambio${r.d === 1 ? '' : 's'} de alteración)`; }, "vec red"));
    ups.push(s => {
      clk0 = s.reduced ? M.STILL.related : s.c;
      at = M.relatedAt(s); const t = M.TARGETS[at.k];
      tiles.forEach(x => { if (x.k === M.HOME) return; x.t.material = shadeMat(x.k === t ? 'red' : 'paper'); x.t.position.z = x.k === t ? 0.6 * ends(at.u, 0.15) : 0; });
    });
  }

  // ---------- 2.4 other scales: chromatic, whole-tone, pentatonic on C ----------
  {
    const X = ST.scales;
    const oA = asm('oscale', root, { title: "La escala mostrada", sub: "cromática, de tonos enteros, pentatónica mayor y menor, cada una sobre C",
      sound: () => ({ play: tokens(M.OTHER[M.scalesAt({ c: clk0 }).k].notes, 'e'), bpm: 120 }) });
    const st = staff(oA, { at: [X - 7.4, 3.4, -2.6], s: 0.5, length: 29, clef: 'treble' });
    const groups = M.OTHER.map(o => { const g = new THREE.Group(); oA.add(g); const xs = o.notes.map((_, i) => 4.2 + i * 24 / (o.notes.length - 1));
      const ns = writeNotes(st, g, o.notes, xs, { accs: M.shownAcc(o.notes, 'C') }); g.visible = false; return { g, ns }; });
    const kA = asm('skb', root, { title: "Una octava de teclas", sub: "doce semitonos de C a C" });
    const kb = keyboard(kA, { at: [X - 4.55, -1.4, 1.2], from: 'C4', to: 'C5', w: 1.3 });
    let at = M.scalesAt({ c: 0 }), clk0 = 0;
    labels.push(live(() => V(X, 7.0, -2.6), () => { const o = M.OTHER[at.k]; return `${o.title}: ${o.notes.length - 1} notas`; }, "vec red"),
      live(() => V(X, -4.4, 1.6), () => { const o = M.OTHER[at.k], st2 = M.steps(o.notes); return st2.map(x => x === 1 ? 'H' : x === 2 ? 'W' : x === 3 ? 'W+H' : x).join(' '); }, 'tick'));
    ups.push(s => {
      clk0 = s.reduced ? M.STILL.scales : s.c;
      at = M.scalesAt(s); kb.release(); const o = M.OTHER[at.k];
      groups.forEach((g, i) => { g.g.visible = i === at.k; if (i === at.k) g.ns.forEach((x, j) => paint(x, j === at.n && !at.held ? 'red' : j <= at.n ? 'blue' : 'ink')); });
      o.notes.forEach((n, j) => { if (j <= at.n) kb.press(n, j === at.n && !at.held ? 1 : 0.35, j === at.n && !at.held ? 'red' : 'blue'); });
    });
  }

  // ---------- 2.5 interval size and quality: thirteen intervals above C4 ----------
  {
    const X = ST.ivl, xLo = 4.2, xHi = 10.4;
    const iA = asm('istaff', root, { title: "El intervalo en el pentagrama", sub: "tamaño: cuenta los nombres de las letras, con ambos extremos incluidos",
      sound: () => { const v = M.IVL_SHOW[M.ivlAt({ c: clk0 }).k]; return { play: `${M.IVL_LOW}h ${v.hi}h [${M.IVL_LOW} ${v.hi}]w`, bpm: 90 }; } });
    const st = staff(iA, { at: [X - 5.6, 2.8, -1.2], s: 0.7, length: 15, clef: 'treble' });
    writeNotes(st, iA, [M.IVL_LOW], [xLo], { value: 'w' });
    const groups = M.IVL_SHOW.map(v => {
      const g = new THREE.Group(); iA.add(g); const [up] = writeNotes(st, g, [v.hi], [xHi], { value: 'w', pal: 'red', accs: [T.parse(v.hi).acc || null] });
      const a = st.stepOf(M.IVL_LOW), b = st.stepOf(v.hi);
      for (let k = a; k <= b; k++) part(g, new THREE.SphereGeometry(0.16, 12, 8), { pal: 'blue', tone: 'mid', name: `letra ${k - a + 1}`, pos: st.P(7.3, k, 0.12).toArray() });
      g.visible = false; return { g, up };
    });
    const kA = asm('ikb', root, { title: "El intervalo en las teclas", sub: "calidad: cuenta los semitonos" });
    const kb = keyboard(kA, { at: [X - 4.8, -2.6, 1.6], from: 'C4', to: 'C5', w: 1.2 });
    let at = { k: 0, u: 0 }, clk0 = 0;
    labels.push(live(() => st.P(13.6, 9), () => { const v = M.IVL_SHOW[at.k]; return `<b>${v.iv}</b> ${M.longIv(v.iv)}`; }, "vec red"),
      live(() => st.P(7.3, -4.2), () => { const v = M.IVL_SHOW[at.k]; return `${M.letters(M.IVL_LOW, v.hi)} letras · ${M.halfSteps(M.IVL_LOW, v.hi)} semitonos`; }, 'tick'));
    ups.push(s => {
      clk0 = s.reduced ? M.STILL.ivl : s.c;
      at = M.ivlAt(s); const v = M.IVL_SHOW[at.k], g = ends(at.u, 0.1);
      groups.forEach((x, i) => { x.g.visible = i === at.k; });
      kb.release(); const lo = T.midi(M.IVL_LOW), hi = T.midi(v.hi);
      for (let m = lo + 1; m < hi; m++) kb.press(m, 0.2 * smooth(0.15, 0.6, at.u), 'blue');
      kb.press(lo, g, 'ink'); kb.press(hi, g, 'red');
    });
  }

  // ---------- 2.5 consonance and dissonance: tritones resolving to a third and a sixth ----------
  {
    const X = ST.conso, xs = [4.4, 9.4, 15, 20];
    const dyads = M.RESOLVE.flatMap(r => [r.from, r.to]);
    const dA = asm('cdis', root, { title: "Disonante: el tritono", sub: "d5 y A4: inestables, con tendencia a moverse", sound: { play: `[${M.RESOLVE[0].from.join(' ')}]h [${M.RESOLVE[0].to.join(' ')}]h [${M.RESOLVE[1].from.join(' ')}]h [${M.RESOLVE[1].to.join(' ')}]h`, bpm: 60 } });
    const cA = asm('ccon', root, { title: "Consonante: terceras y sextas", sub: "estable: no tiene adónde ir", sound: { play: `[${M.RESOLVE[0].to.join(' ')}]w [${M.RESOLVE[1].to.join(' ')}]w`, bpm: 60 } });
    const st = staff(cA, { at: [X - 7.6, 2.8, -1.2], s: 0.66, length: 23, clef: 'treble' });
    const groups = dyads.map((d, i) => { const g = new THREE.Group(); (i % 2 ? cA : dA).add(g); writeNotes(st, g, d, [xs[i], xs[i]], { value: 'w' }); return g; });
    const kA = asm('ckb', root, { title: "El teclado", sub: "cada voz se mueve por semitono" });
    const kb = keyboard(kA, { at: [X - 6.2, -2.8, 1.6], from: 'C4', to: 'G5', w: 0.95 });
    const moves = [0, 1].map(() => arc(kA, 'blue', "Resolución por grado"));
    let at = { k: 0, u: 0 };
    labels.push(...dyads.map((d, i) => mark(M.ivName(d[0], d[1]), () => st.P(xs[i] + 0.3, -4.6), 'tick')),
      live(() => st.P(12, 11), () => { const d = dyads[at.k], iv = M.ivName(d[0], d[1]); return `${sh(d[0])}–${sh(d[1])}: ${M.longIv(iv)}, ${M.CONSO.includes(iv) ? 'consonant' : 'dissonant'}`; }, "vec red"));
    ups.push(s => {
      at = M.consoAt(s); const d = dyads[at.k], dis = at.k % 2 === 0;
      groups.forEach((g, i) => paint(g, i === at.k ? (dis ? 'red' : 'blue') : 'ink'));
      kb.release(); d.forEach(n => kb.press(n, ends(at.u, 0.08), dis ? 'red' : 'blue'));
      const r = M.RESOLVE[Math.floor(at.k / 2)];
      moves.forEach((m, i) => m.set(kb.top(r.from[i]).add(V(0, 0.3, 0)), kb.top(r.to[i]).add(V(0, 0.3, 0)), 0.9, dis ? smooth(0.55, 0.95, at.u) : 1 - smooth(0.6, 0.9, at.u)));
    });
  }

  // ---------- 2.6 inversion and compound intervals: a note moved an octave ----------
  {
    const X = ST.invert, xA = 5, xB = 10, xC = 15;
    const vA = asm('inv', root, { title: "Invertir un intervalo", sub: "la nota inferior sube una octava: los dos tamaños suman nueve",
      sound: () => { const g = M.INV_STAGES[M.invAt({ c: clk0 }).k], top = g.kind === 'invert' ? [g.hi, T.transpose(g.lo, 'P8')] : [g.lo, T.transpose(g.hi, 'P8')]; return { play: `[${g.lo} ${g.hi}]h [${top.join(' ')}]h`, bpm: 60 }; } });
    const st = staff(vA, { at: [X - 8, 2.0, -1.2], s: 0.8, length: 20, clef: 'treble' });
    const nA = note(vA, { value: 'w', s: st.s, pal: 'red', name: "La nota que se mueve" }), nB = note(vA, { value: 'w', s: st.s, name: "La nota que se queda" });
    const sharp = glyph(vA, 'accidentalSharp', { s: st.s, partName: "F♯: sostenido" }); sharp.userData.home = null;
    const ledg = ledgers(st, vA, 0, -2); ledg.forEach(l => { l.userData.home = null; });
    const hop = arc(vA, 'blue', "Una octava");
    let at = { k: 0, u: 0 }, clk0 = 0;
    const word = () => { const g = M.INV_STAGES[at.k]; return g.kind === 'invert' ? `<b>${g.iv}</b> se invierte en <b>${g.inv}</b>: ${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9` : `<b>${g.iv}</b> + una octava = <b>${g.inv}</b>, un intervalo compuesto`; };
    labels.push(live(() => st.P(10, 13.5), word, "vec red"), mark("nota inferior", () => st.P(xA, -6), 'tick'), mark("una octava más aguda", () => st.P(xC, -6), 'tick'));
    ups.push(s => {
      clk0 = s.reduced ? M.STILL.invert : s.c;
      at = M.invAt(s); const g = M.INV_STAGES[at.k], m = smooth(0.3, 0.7, at.u), inv = g.kind === 'invert';
      const mv = inv ? g.lo : g.hi, to = T.transpose(mv, 'P8'), x0 = inv ? xA : xB, sA0 = st.stepOf(mv), sA1 = st.stepOf(to);
      const step = lerp(sA0, sA1, m), x = lerp(x0, xC, m), lift = 3.2 * Math.sin(Math.PI * m) * 0.8;
      nA.position.copy(st.P(x, step, 0.1)).add(V(0, lift, 0));
      const still = inv ? g.hi : g.lo; nB.position.copy(st.NP(inv ? xB : xA, still, 0.08));
      const acc = T.parse(g.hi).acc; sharp.visible = acc === 1 && (inv || m < 0.02);
      if (sharp.visible) sharp.position.copy(st.P((inv ? xB : x) - 1.45, st.stepOf(g.hi), 0.1)).add(V(0, inv ? 0 : lift, 0));
      ledg.forEach(l => { l.position.copy(st.P(xA, -2, 0.03)); l.visible = !(inv && m > 0.05); });   // middle C's ledger, gone once C moves
      hop.set(st.P(x0, sA0, 0.2), st.P(xC, sA1, 0.2), 3.2, smooth(0.3, 0.7, at.u) * ends(at.u, 0.06));
    });
  }

  // ---------- 2.7 transposing instruments: written C5, and what each instrument sounds ----------
  {
    const X = ST.transpose;
    const wA = asm('twrit', root, { title: "Altura escrita", sub: `la parte dice ${T.show(M.WRITTEN)}`, sound: { play: `${M.WRITTEN}w`, bpm: 60 } });
    const ws = staff(wA, { at: [X - 9.6, 3.0, -1.2], s: 0.6, length: 12, clef: 'treble' });
    const [wn] = writeNotes(ws, wA, [M.WRITTEN], [7], { value: 'w', pal: 'red' });
    const sA = asm('tsound', root, { title: "Altura real (de concierto)", sub: "lo que oye el público", sound: () => ({ play: `${M.WRITTEN}h ${M.TRANSPOSERS[M.transposeAt({ c: clk0 }).k].sounds}h`, bpm: 60, timbre: ['clarinet', 'trumpet', 'clarinet'][M.transposeAt({ c: clk0 }).k] }) });
    const ss = staff(sA, { at: [X + 2.4, 3.0, -1.2], s: 0.6, length: 12, clef: 'treble' });
    const groups = M.TRANSPOSERS.map(t => { const g = new THREE.Group(); sA.add(g); writeNotes(ss, g, [t.sounds], [7], { value: 'w', pal: 'blue', accs: [T.parse(t.sounds).acc || null] }); g.visible = false; return g; });
    const kA = asm('tkb', root, { title: "El teclado", sub: "tonalidad escrita en rojo, tonalidad real en azul" });
    const kb = keyboard(kA, { at: [X - 5.5, -2.6, 1.6], from: 'C4', to: 'D5', w: 1.1 });
    const drop = arc(kA, 'blue', "Hasta la altura real");
    let at = { k: 0, u: 0 }, clk0 = 0;
    labels.push(mark('written', () => ws.P(6, 11), 'board'), mark('sounds', () => ss.P(6, 11), 'board'),
      live(() => V(X, 6.6, -1.2), () => M.TRANSPOSERS[at.k].name, "vec red"),
      live(() => V(X - 0.5, 4.2, -1), () => { const t = M.TRANSPOSERS[at.k]; return `→ ${T.show(t.sounds)}: ${M.longIv(t.iv)} más grave`; }, "vec blue"));
    ups.push(s => {
      clk0 = s.reduced ? M.STILL.transpose : s.c;
      at = M.transposeAt(s); const t = M.TRANSPOSERS[at.k], g = ends(at.u, 0.08);
      groups.forEach((x, i) => { x.visible = i === at.k; });
      kb.release(); kb.press(M.WRITTEN, g, 'red'); kb.press(t.sounds, g * smooth(0.25, 0.45, at.u), 'blue');
      drop.set(kb.top(M.WRITTEN).add(V(0, 0.3, 0)), kb.top(t.sounds).add(V(0, 0.3, 0)), 1.4, smooth(0.1, 0.45, at.u) * g);
    });
  }

  // ---------- 2.8 timbre: the partials each of the book's six synthesized timbres is built from ----------
  {
    const X = ST.timbre, bw = 0.42, H = 2.6;
    const charts = M.TIMBRES.map((tb, i) => {
      const c = i % 3, r = Math.floor(i / 3), cx = X + (c - 1) * 6.6, cy = 2.4 - r * 5.0;
      const a = asm('t' + tb.key, root, { title: `${tb.name} (sintetizado)`, sub: `el timbre de ${tb.family} que reproduce este libro: ${tb.p.length} parciales, ${tb.decay ? "percutido, que se apaga" : "mantenido mientras suena"}`, sound: { play: M.TIMBRE_TUNE, bpm: 96, timbre: tb.key } });
      part(a, box(5.8, 3.6, 0.2, 0.06), { pal: 'board', tone: 'faint', name: `${tb.name}: parciales`, pos: [cx, cy + 0.2, -0.3] });
      const bars = tb.p.map((p, j) => block(a, 'paper', `partial ${j + 1}`, { tone: 'lo' }));
      return { tb, a, bars, cx, cy };
    });
    let at = { k: 0, u: 0 };
    labels.push(...charts.map(c => mark(c.tb.name, () => V(c.cx - 2.1, c.cy + 2.4, 0), 'board')),
      mark("parciales 1, 2, 3 …", () => V(X - 6.6, -4.4, 0), 'tick'),
      live(() => V(X, 5.6, 0.4), () => { const tb = M.TIMBRES[at.k]; return `${tb.name}: ataque ${(tb.a * 1000).toFixed(0)} ms, ${tb.decay ? 'decays' : 'sustains'}`; }, "vec red"));
    ups.push(s => {
      at = M.timbreAt(s); const t = at.u * M.RUN.timbre / M.TIMBRES.length;
      charts.forEach((c, i) => { const lit = i === at.k, e = lit ? 0.3 + 0.7 * M.env(c.tb, t - 0.1, 1.9) : 1;   // the recipe stays visible as the note dies
        c.bars.forEach((b, j) => { const x0 = c.cx - 2.6 + j * (bw + 0.1), h = Math.max(0.04, H * c.tb.p[j] * e); place(b, x0, x0 + bw, c.cy - 1.4, c.cy - 1.4 + h, -0.15, 0.25); b.material = shadeMat(lit ? 'red' : 'paper'); }); });
    });
  }

  // ---------- 2.9 melodic features: contour, steps and leaps, range, a motive ----------
  {
    const X = ST.melody, L = 20, kx = L / M.MEL_LEN, y0 = -2.0, ky = 0.62, lo = T.parse(M.MEL_LO).dia;
    const P = (t, n) => V(X - L / 2 + t * kx, y0 + (T.parse(n).dia - lo) * ky, 0);
    const mA = asm('mel', root, { title: "Una melodía en G mayor", sub: `${M.MEL.length} notas: ${M.STEPS_N} grados, ${M.LEAPS_N} saltos`, sound: { play: M.MELODY, bpm: 110 } });
    part(mA, box(L + 1.2, (T.parse(M.MEL_HI).dia - lo) * ky + 2, 0.15, 0.05), { pal: 'board', tone: 'faint', name: "Altura a lo largo del tiempo", pos: [X, y0 + (T.parse(M.MEL_HI).dia - lo) * ky / 2, -0.4] });
    const cells = M.MEL.map(e => { const b = part(mA, box(e.d * kx - 0.12, 0.42, 0.42, 0.06), { pal: 'paper', tone: 'mid', name: T.show(e.n), pos: P(e.t + e.d / 2, e.n).toArray() }); b.userData.home = null; return { b, e }; });
    M.MOVES.forEach((mv, i) => { if (mv.same) return; const a = M.MEL[i], b = M.MEL[i + 1];
      rod(mA, P(a.t + a.d / 2, a.n), P(b.t + b.d / 2, b.n), { pal: mv.step ? 'blue' : 'red', tone: 'hi', name: mv.step ? `Grado (${mv.iv})` : `Salto (${mv.iv})`, r: 0.06 }); });
    const rA = asm('mrange', root, { title: "Rango", sub: `de la más grave a la más aguda: de ${T.show(M.MEL_LO)} a ${T.show(M.MEL_HI)}, una ${M.longIv(M.MEL_RANGE)}` });
    [M.MEL_LO, M.MEL_HI].forEach(n => part(rA, box(L + 0.8, 0.06, 0.06, 0.02), { pal: 'ink', tone: 'lo', name: n === M.MEL_LO ? "Nota más grave" : "Nota más aguda", pos: [X, P(0, n).y, -0.25] }));
    const vA = asm('mmotive', root, { title: "El motivo", sub: "un salto de cuarta hacia arriba y luego tres grados hacia arriba: enunciado, en secuencia una cuarta más agudo, reenunciado", sound: { play: `${tokens(M.MOTIVE)} rq ${tokens(M.MOTIVE_UP)}`, bpm: 110 } });
    [0, 8, 16].forEach((t, i) => part(vA, box(4 * kx - 0.2, 0.18, 0.3, 0.05), { pal: i === 1 ? 'blue' : 'ink', tone: 'mid', name: i === 1 ? "El motivo, una cuarta más agudo" : "El motivo", pos: [X - L / 2 + (t + 2) * kx, y0 - 1.0, 0] }));
    const head = part(mA, box(0.08, (T.parse(M.MEL_HI).dia - lo) * ky + 1.6, 0.08), { pal: 'red', tone: 'hi', name: "Ahora" }); head.userData.home = null;
    let q = 0;
    labels.push(mark('motive', () => V(X - L / 2 + 2 * kx, y0 - 1.7, 0), 'tick'), mark("una cuarta más agudo", () => V(X - L / 2 + 10 * kx, y0 - 1.7, 0), 'tick'), mark('motive', () => V(X - L / 2 + 18 * kx, y0 - 1.7, 0), 'tick'),
      mark(`${T.show(M.MEL_HI)}`, () => P(0, M.MEL_HI).add(V(-1.4, 0, 0)), 'tick'), mark(`${T.show(M.MEL_LO)}`, () => P(0, M.MEL_LO).add(V(-1.4, 0, 0)), 'tick'),
      mark("ámbito: una novena mayor", () => V(X + L / 2 + 1.6, y0 + 2.4, 0), 'tick'), mark("<i>grado</i>", () => P(2.2, 'A4').add(V(0, 0.9, 0)), "vec blue"), mark("<i>salto</i>", () => P(0.5, 'F#4').add(V(0, 0.1, 0)), "vec red"));
    ups.push(s => {
      q = M.melodyAt(s);
      head.position.set(X - L / 2 + Math.min(q, M.MEL_LEN) * kx, y0 + ((T.parse(M.MEL_HI).dia - lo) * ky) / 2, 0.35);
      head.visible = q < M.MEL_LEN;
      cells.forEach(({ b, e }) => { const on = q >= e.t && q < e.t + e.d; b.material = shadeMat(on ? 'red' : 'paper'); b.position.z = on ? 0.2 : 0; });
    });
  }

  // ---------- 2.10 melodic transposition: C major, then the same tune a major second higher ----------
  {
    const X = ST.mtrans;
    const vals = M.MT_TUNE.split(' ').filter(t => t !== '|').map(t => t.slice(-1));
    const two = [[M.MT_KEY, M.MT_NOTES, M.MT_TUNE, 'tc', 4.2], [M.MT_KEY2, M.MT_NOTES2, M.MT_UP, 'td', 0.0]].map(([k, ns, tune, key, y]) => {
      const a = asm(key, root, { title: `${T.keyName(k)}`, sub: key === 'tc' ? "la melodía tal como se escribió al principio" : "cada nota una segunda mayor más aguda; cada intervalo conservado", sound: { play: tune, bpm: 110 } });
      const st = staff(a, { at: [X - 7.6, y, -1.2], s: 0.6, length: 26, clef: 'treble' });
      const kw = keySig(st, a, 3.3, k), xs = ns.map((_, i) => 4.8 + kw + i * 1.85);
      return { st, xs, ns: writeNotes(st, a, ns, xs, { value: vals }) };
    });
    const link = part(root, cyl(0.04, 1, 8), { pal: 'blue', tone: 'hi', name: "Una segunda mayor hacia arriba" }); link.userData.home = null;
    let at = { h: 0, k: -1 };
    labels.push(mark(`${T.keyName(M.MT_KEY)}`, () => V(X - 9.0, 7.0, -1.2), 'board'), mark(`${T.keyName(M.MT_KEY2)}: hacia arriba una ${M.longIv(M.MT_IV)}`, () => V(X - 9.0, 2.8, -1.2), 'board'),
      live(() => at.k > 0 ? two[at.h].st.NP((two[at.h].xs[at.k - 1] + two[at.h].xs[at.k]) / 2, at.h ? M.MT_NOTES2[at.k] : M.MT_NOTES[at.k]).add(V(0, 2.4, 0.3)) : null, () => at.k > 0 ? M.MT_IVS[at.k - 1] : '', "vec red"));
    ups.push(s => {
      at = M.mtransAt(s);
      two.forEach((x, h) => x.ns.forEach((g, i) => paint(g, h === at.h && i === at.k ? 'red' : h === 1 && (at.h === 1 && i < at.k) ? 'blue' : 'ink')));
      link.visible = at.h === 1 && at.k >= 0;
      if (link.visible) { const A = two[0].ns[at.k].userData.note.position, B = two[1].ns[at.k].userData.note.position; link.position.copy(A).lerp(B, 0.5); link.scale.set(1, A.distanceTo(B) - 0.6, 1); }
    });
  }

  // ---------- piano rolls: texture types (2.11) and texture devices (2.12) ----------
  // each roll a board of note blocks, pitch up and time across; the one shown plays, its melody red and other voices blue
  function rolls(X, items, key, at) {
    const L = 16, Hh = 2.2, rows = items.map((it, r) => {
      const y = 4.6 - r * 3.1, a = asm(it.key, root, { title: it.name, sub: it.sub, sound: { play: playString(it.voices), bpm: 100 } });
      part(a, box(L + 0.8, Hh + 0.6, 0.15, 0.05), { pal: 'board', tone: 'faint', name: it.name, pos: [X, y, -0.3] });
      const span = Math.max(it.roll.hi - it.roll.lo, 12);
      const cells = it.roll.notes.map(e => { const b = part(a, box(Math.max(e.d / it.roll.len * L - 0.08, 0.1), 0.2, 0.3, 0.05), { pal: 'paper', tone: 'mid', name: `${e.v ? "Voz " + (e.v + 1) : "Melodía"}: ${T.show(e.n)}`,
        pos: [X - L / 2 + (e.t + e.d / 2) / it.roll.len * L, y - Hh / 2 + (e.m - it.roll.lo) / span * Hh, 0] }); b.userData.home = null; return { b, e }; });
      return { a, cells, y, it };
    });
    const head = part(root, box(0.08, Hh + 0.8, 0.08), { pal: 'red', tone: 'hi', name: "Ahora" }); head.userData.home = null;
    labels.push(...rows.map(r => mark(r.it.name, () => V(X - L / 2 - 0.6, r.y + 1.55, 0), 'board')));
    ups.push(s => {
      const a = at(s), r = rows[a.k], q = a.u * r.it.roll.len;
      head.position.set(X - L / 2 + a.u * L, r.y, 0.3);
      rows.forEach((row, i) => row.cells.forEach(({ b, e }) => { const on = i === a.k && q >= e.t && q < e.t + e.d; b.material = shadeMat(on ? (e.v ? 'blue' : 'red') : 'paper'); b.position.z = on ? 0.18 : 0; }));
    });
    return rows;
  }
  rolls(ST.texture, M.TEXTURES, 'texture', M.textureAt);
  rolls(ST.devices, M.DEVICES, 'devices', M.devicesAt);

  // ---------- 2.13 rhythmic devices: accents across two measures of 3/4 ----------
  {
    const X = ST.hemiola, L = 16, ke = L / 12;
    const rows = M.HEMIOLA.map((h, r) => {
      const y = 3.6 - r * 3.0, a = asm(h.key, root, { title: h.name, sub: h.sub, sound: { play: h.play, bpm: 84 } });
      const lane = (cells, yy, sc) => { let t = 0; return cells.map(([d, acc]) => { const hh = (0.35 + 1.3 * acc) * sc, b = part(a, box(d * ke - 0.12, hh, 0.45, 0.05), { pal: 'paper', tone: 'mid', name: acc >= 0.99 ? "Acentuado" : "No acentuado", pos: [X - L / 2 + (t + d / 2) * ke, yy + hh / 2, 0] }); b.userData.home = null; const c = { b, t0: t / 12, t1: (t + d) / 12 }; t += d; return c; }); };
      const c1 = lane(h.cells, h.cells2 ? y + 0.25 : y - 0.6, h.cells2 ? 0.6 : 1), c2 = h.cells2 ? lane(h.cells2, y - 1.1, 0.6) : [];
      part(a, box(0.06, 2.4, 0.06), { pal: 'ink', tone: 'lo', name: "Línea divisoria", pos: [X, y + 0.2, 0.3] });
      return { c1, c2, y, h };
    });
    const head = part(root, box(0.08, 11.6, 0.08), { pal: 'red', tone: 'hi', name: "Ahora" }); head.userData.home = null;
    labels.push(...rows.map(r => mark(r.h.name, () => V(X - L / 2 - 0.4, r.y + 1.75, 0), 'board')));
    ups.push(s => {
      const u = M.hemAt(s); head.position.set(X - L / 2 + u * L, -1.0, 0.4);
      rows.forEach(r => { r.c1.forEach(c => { c.b.material = shadeMat(u >= c.t0 && u < c.t1 ? 'red' : 'paper'); }); r.c2.forEach(c => { c.b.material = shadeMat(u >= c.t0 && u < c.t1 ? 'blue' : 'paper'); }); });
    });
  }

  // ---------- 2.13 irregular beats: asymmetrical, changing meter, borrowed divisions ----------
  {
    const X = ST.irregular, L = 16;
    const rows = M.IRREG.map((g, r) => {
      const y = 3.6 - r * 3.0, a = asm(g.key, root, { title: g.name, sub: g.sub, sound: { play: g.play, bpm: 72 } }), tot = M.sum(g.beats), k = L / tot;
      let t = 0; const beats = g.beats.map(d => { const b = part(a, box(d * k - 0.14, 0.9, 0.45, 0.05), { pal: 'paper', tone: 'mid', name: "Pulso", pos: [X - L / 2 + (t + d / 2) * k, y + 0.45, 0] }); b.userData.home = null; const c = { b, t0: t / tot, t1: (t + d) / tot }; t += d; return c; });
      t = 0; const divs = g.divs.map(d => { const b = part(a, box(d * k - 0.1, 0.45, 0.4, 0.04), { pal: 'paper', tone: 'lo', name: "División", pos: [X - L / 2 + (t + d / 2) * k, y - 0.5, 0] }); b.userData.home = null; const c = { b, t0: t / tot, t1: (t + d) / tot }; t += d; return c; });
      g.bars.forEach(bt => part(a, box(0.06, 2.2, 0.06), { pal: 'ink', tone: 'lo', name: "Línea divisoria", pos: [X - L / 2 + bt * k, y, 0.3] }));
      return { beats, divs, y, g };
    });
    const head = part(root, box(0.08, 11.6, 0.08), { pal: 'red', tone: 'hi', name: "Ahora" }); head.userData.home = null;
    labels.push(...rows.map(r => mark(`${r.g.name}: <i>${r.g.sub.split(':')[0]}</i>`, () => V(X - L / 2 - 0.4, r.y + 1.45, 0), 'board')));
    ups.push(s => {
      const u = M.irrAt(s); head.position.set(X - L / 2 + u * L, -0.9, 0.4);
      rows.forEach(r => { r.beats.forEach(c => { c.b.material = shadeMat(u >= c.t0 && u < c.t1 ? 'red' : 'paper'); }); r.divs.forEach(c => { c.b.material = shadeMat(u >= c.t0 && u < c.t1 ? 'blue' : 'paper'); }); });
    });
  }

  return {
    labels,
    update(s) { for (const f of ups) f(s); sounds(E); },
  };
}
