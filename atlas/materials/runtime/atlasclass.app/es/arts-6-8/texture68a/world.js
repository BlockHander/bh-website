// The figure for melody, harmony and texture: one scene per idea along +x, the camera flying between them.
// A melody is notes on a paper staff (AP Music Theory's kit, ../staff.js) with its contour drawn through them as a
// ribbon; pitch against time is drawn as dots and rods on paper boards; chords are stacked blocks; texture is layers
// of ribbons; timbre is four paper instruments with a simplified wave above each.
// Colour code: red is what the page is about (the melody, a leap, the sounding instrument); blue the second thing
// (steps, the chords, the other voices). Every moving thing runs on loops that divide its scene's run; opening a
// breakdown plays it (staff.js sounds()).
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { staff, note, ledgers, sounds } from '../staff.js';
import { V, mark, live, slab, block, place, paint, rod, setRod, ribbon, smooth, lerp } from '../arts.js';
import * as M from './model.js';

const { T } = M;
export const ST = { melody: 0, steps: 40, harmony: 80, texture: 120, timbre: 160 };
const BALL = new THREE.SphereGeometry(1, 16, 12);
const VAL = { 0.5: ['e', false], 1: ['q', false], 1.5: ['q', true], 2: ['h', false] };
const starts = tune => tune.reduce((a, [, b]) => [...a, a.at(-1) + b], [0]).slice(0, -1);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: Ode to Joy on the staff, its contour a red line through the notes ----------
  {
    const X = ST.melody, BX = 1.35, b0 = starts(M.ODE);
    const sA = asm('staff7', root, { title: "El pentagrama", sub: "clave de sol" });
    const st = staff(sA, { at: [X - 12, 1.2, 0], s: 0.7, length: 34, clef: 'treble' });
    const mA = asm('ode', root, { title: "“Oda a la alegría”", sub: "Beethoven, Sinfonía n.º 9 (1824): una melodía de grados conjuntos", sound: { play: M.tokens(M.ODE), bpm: 110 } });
    const xs = b0.map(b => 4 + b * BX * 1.6);
    const notes = M.ODE.map(([n, b], i) => { const [v, dot] = VAL[b]; const g = note(mA, { value: v, dot, s: 0.7, name: T.show(n) }); g.position.copy(st.NP(xs[i], n, 0.08)); ledgers(st, mA, xs[i], st.stepOf(n)); return g; });
    const cA = asm('contour', root, { title: "El contorno", sub: "la forma que dibuja la melodía: sube, baja, se queda igual" });
    const line = ribbon(cA, { n: 120, r: 0.07, pal: 'red', name: "Contorno" });
    line.set(notes.map(g => g.position.clone().add(V(0, 0, 0.35))));
    let k = -1;
    labels.push(live(() => k >= 0 ? notes[k].position.clone().add(V(0, -1.4, 0.3)) : null, () => k >= 0 ? M.sh(M.ODE[k][0]) : '', "vec red"));
    ups.push(s => { k = M.noteAt(M.ODE, M.U(s, 'melody')); notes.forEach((g, i) => paint(g, i === k ? 'red' : 'ink')); });
  }

  // ---------- 7.1 steps and leaps: two tunes as pitch against time ----------
  {
    const X = ST.steps, BX = 1.1, PY = 0.42;
    const board = (tune, y0, key, title, sub) => {
      const A = asm(key, root, { title, sub, sound: { play: M.tokens(tune), bpm: 110 } });
      slab(A, 19, 4.6, 0.12, [X, y0 + 1.7, -0.3], { pal: 'board', tone: 'faint', name: "Altura contra tiempo" });
      const [lo] = M.range(tune), bs = starts(tune);
      const P = tune.map(([n], i) => V(X - 8.6 + (bs[i] + tune[i][1] / 2) * BX, y0 + (T.midi(n) - lo) * PY, 0));
      P.forEach((p, i) => { const d = part(A, BALL, { pal: 'ink', tone: 'hi', name: T.show(tune[i][0]) }); d.scale.setScalar(0.2); d.position.copy(p); d.userData.home = null; });
      const mv = M.moves(tune);
      mv.forEach((m, i) => setRod(rod(A, { r: m === 'leap' ? 0.09 : 0.06, pal: m === 'leap' ? 'red' : m === 'step' ? 'blue' : 'dark', name: m === 'leap' ? "Un salto" : m === 'step' ? "Un grado conjunto" : "Una nota repetida" }), P[i], P[i + 1]));
      return { A, P, tune };
    };
    const ode = board(M.ODE, 4.6, 'odeSteps', "“Oda a la alegría”", `${M.countOf(M.ODE, 'step')} grados conjuntos, ${M.countOf(M.ODE, 'leap')} saltos`);
    const tw = board(M.TWINKLE, -1.4, 'twinkle', "“Twinkle, Twinkle”", `empieza con un salto de ${M.biggestLeap(M.TWINKLE)}.ª`);
    const head = part(root, BALL, { pal: 'red', tone: 'hi', name: "Sonando ahora" }); head.scale.setScalar(0.32); head.userData.home = null;
    labels.push(mark("“Oda a la alegría”: casi todo por grados conjuntos", V(X - 9.4, 9.0, 0), 'board'), mark("“Twinkle”: un salto", V(X - 9.4, 3.0, 0), 'board'));
    ups.push(s => {
      const u = M.U(s, 'steps'), first = u < 0.5, b = first ? ode : tw, k = M.noteAt(b.tune, (first ? u : u - 0.5) * 2);
      head.visible = k >= 0; if (k >= 0) head.position.copy(b.P[k]).add(V(0, 0, 0.3));
    });
  }

  // ---------- 7.2 harmony: Twinkle on top, its chords stacked under each note ----------
  {
    const X = ST.harmony, BX = 1.15, bs = starts(M.TWINKLE), PY = 0.42;
    const mA = asm('tune', root, { title: "La melodía", sub: "“Twinkle, Twinkle”", sound: { play: M.tokens(M.TWINKLE), bpm: 100 } });
    const hA = asm('chords', root, { title: "La armonía", sub: "un acorde bajo cada nota: I, IV o V", sound: { play: `${M.tokens(M.TWINKLE)} ||| ${M.harmonyTokens()}`, bpm: 100 } });
    const mel = M.TWINKLE.map(([n, b], i) => { const m = block(mA, 'ink', T.show(n), { tone: 'hi' }); const x = X - 9 + bs[i] * BX; place(m, x + 0.06, x + b * BX - 0.06, 4 + (T.midi(n) - 60) * PY, 4.4 + (T.midi(n) - 60) * PY, -0.3, 0.3); return m; });
    const ch = M.UNDER.map((c, i) => M.CHORDS[c].map((n, j) => { const m = block(hA, 'paper', `${c}: ${T.show(n, false)}`); const x = X - 9 + bs[i] * BX; place(m, x + 0.06, x + M.TWINKLE[i][1] * BX - 0.06, 0.2 + j * 0.75, 0.8 + j * 0.75, -0.3, 0.3); return m; }));
    labels.push(...M.UNDER.map((c, i) => i === 0 || c !== M.UNDER[i - 1] ? mark(c, V(X - 9 + bs[i] * BX + 0.3, -0.6, 0.4), "vec blue") : null).filter(Boolean),
      mark('melody', V(X - 11.6, 6.2, 0), 'board'), mark('chords', V(X - 11.6, 1.4, 0), 'board'));
    ups.push(s => {
      const k = M.noteAt(M.TWINKLE, M.U(s, 'harmony'));
      mel.forEach((m, i) => paint(m, i === k ? 'red' : 'ink'));
      ch.forEach((col, i) => col.forEach(m => { paint(m, i === k ? 'blue' : 'paper'); m.position.z = i === k ? 0.4 : 0; }));
    });
  }

  // ---------- 7.3 texture: one line, a line with chords, three lines in a round ----------
  {
    const X = ST.texture, BX = 0.6, PY = 0.32, X0 = X - 11;
    const ev = []; let t = 0;
    for (const tok of M.ROW.split(/\s+/)) { const m = /^([A-G]#?b?\d)([whqe])(\.)?$/.exec(tok); if (!m) continue; const d = { h: 2, q: 1, e: 0.5 }[m[2]] * (m[3] ? 1.5 : 1); ev.push([t, T.midi(m[1])], [t + d - 0.15, T.midi(m[1])]); t += d; }
    const len = t, wait = M.ROUND_WAIT * 3;                                  // a 6/8 measure is 3 quarter notes long
    const vA = M.TEXTURES.map(([n, d]) => asm(`tex_${n}`, root, { title: n[0].toUpperCase() + n.slice(1), sub: d }));
    const lanes = Array.from({ length: M.ROUND_VOICES }, (_, v) => { const r = ribbon(vA[v === 0 ? 0 : 2], { n: 320, r: 0.08, pal: v === 0 ? 'red' : 'blue', name: `Voz ${v + 1}` });
      r.set(ev.map(([b, m]) => V(X0 + (b + v * wait) * BX, 6.6 - v * 2.6 + (m - 60) * PY, 0))); return r; });
    const chords = Array.from({ length: 8 }, (_, i) => block(vA[1], 'blue', "Un acorde bajo la melodía"));
    chords.forEach((m, i) => { const x = X0 + i * 3 * BX; place(m, x + 0.05, x + 3 * BX - 0.05, 2.4, 4.4, -0.3, 0.3); });
    const play = part(root, box(0.08, 9, 0.08, 0.02), { pal: 'ink', tone: 'lo', name: "Ahora" }); play.userData.home = null;
    let c = { k: 0 };
    labels.push(live(() => V(X0, 9.6, 0), () => M.TEXTURES[c.k][0], 'board'));
    ups.push(s => {
      c = M.textureAt(s); const on = smooth(0, 0.1, c.u) * (1 - smooth(0.92, 1, c.u)), sc = Math.max(0.001, on);
      lanes.forEach((r, v) => { r.m.visible = (v === 0 || c.k === 2) && on > 0.01; });
      chords.forEach(m => { m.visible = c.k === 1 && on > 0.01; m.scale.y = 2 * sc; });
      play.position.set(X0 + c.u * (len + (c.k === 2 ? 2 * wait : 0)) * BX, 4, 0.4);
    });
  }

  // ---------- 7.4 timbre: four instrument families, each with its own wave ----------
  {
    const X = ST.timbre;
    const builders = [
      g => { part(g, box(1.3, 2.0, 0.35, 0.3), { pal: 'paper', name: "Caja del violín", pos: [0, 1.4, 0] }); part(g, box(0.22, 2.0, 0.2, 0.05), { pal: 'dark', name: "Cuello", pos: [0, 3.4, 0] }); [-0.15, -0.05, 0.05, 0.15].forEach(x => part(g, cyl(0.012, 3.4, 6), { pal: 'ink', tone: 'hi', name: "Cuerda", pos: [x, 2.6, 0.22] })); },
      g => { part(g, cyl(0.12, 4.2, 16).rotateZ(Math.PI / 2), { pal: 'paper', name: "Flauta", pos: [0, 1.8, 0] }); [-1.2, -0.8, -0.4, 0, 0.4, 0.8].forEach(x => part(g, cyl(0.08, 0.1, 10), { pal: 'dark', name: "Clave", pos: [x, 1.93, 0] })); },
      g => { part(g, cyl(0.1, 2.8, 12).rotateZ(Math.PI / 2), { pal: 'paper', name: "Tubo de la trompeta", pos: [-0.2, 1.8, 0] }); part(g, new THREE.ConeGeometry(0.6, 1.2, 24, 1, true).rotateZ(Math.PI / 2), { pal: 'paper', name: "Bell", pos: [1.6, 1.8, 0] }); [-0.4, 0, 0.4].forEach(x => part(g, cyl(0.07, 0.5, 10), { pal: 'dark', name: "Válvula", pos: [x - 0.2, 2.1, 0] })); },
      g => { part(g, cyl(1.0, 1.2, 32), { pal: 'paper', name: "Tambor", pos: [0, 0.8, 0] }); part(g, cyl(1.02, 0.06, 32), { pal: 'board', name: "Parche del tambor", pos: [0, 1.42, 0] }); [-1, 1].forEach(sx => part(g, cyl(0.05, 1.6, 8).rotateZ(sx * 0.9), { pal: 'dark', name: "Baqueta", pos: [sx * 0.6, 2.1, 0] })); },
    ];
    const fams = M.FAMILIES.map(([n, eg, tb], i) => { const A = asm(`fam_${n}`, root, { title: n[0].toUpperCase() + n.slice(1), sub: eg, ...(tb ? { sound: { play: 'C5q E5q G5q C6h', bpm: 100, timbre: tb } } : {}) }); const g = new THREE.Group(); g.position.set(X - 7.5 + i * 5, 0, 0); A.add(g); builders[i](g); return { A, g }; });
    const wv = asm('wave', root, { title: "La onda", sub: "una imagen simplificada del timbre de cada familia" });
    const w = ribbon(wv, { n: 160, r: 0.06, pal: 'red', name: "La onda del sonido" });
    const pts = Array.from({ length: 81 }, () => V());
    let c = { k: 0 };
    labels.push(...M.FAMILIES.map(([n], i) => mark(n, V(X - 8.4 + i * 5, -0.8, 0.6), 'tick')), live(() => V(X - 9, 8.8, 0), () => `${M.FAMILIES[c.k][0]}: su onda`, 'board'));
    ups.push(s => {
      c = M.famAt(s); const lift = Math.sin(Math.PI * smooth(0, 1, c.u));
      fams.forEach((f, i) => { f.g.position.y = i === c.k ? 0.6 * lift : 0; paint(f.A, i === c.k ? 'red' : 'paper'); });
      const sh = c.u * 2;                                                     // the wave slides two of its periods per family
      pts.forEach((p, j) => { const x = j / 80; p.set(X - 9 + 18 * x, 6.4 + M.wave(c.k, M.FAMILIES[c.k][3] ? (x + sh) % 1 : x), 0); });
      w.set(pts);
    });
  }

  return { labels, update: (s, look) => { for (const fn of ups) fn(s, look); sounds(E); } };
}
