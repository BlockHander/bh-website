// Music kit: notation and instruments as paper solids, shared by every chapter of AP Music Theory (../staff.js at runtime;
// calculus's graph paper is there too, as ../kit.js, for waveforms and envelopes). A staff is a board standing in the
// scene with five ink rods; notes are paper (or red, blue) ovals with stems; clefs, accidentals and rests are Bravura's
// glyphs (site/js/music.js) extruded into thin solids; a keyboard is paper white keys and ink black keys that press.
// One unit of a staff is its staff space (the gap between lines): every position on a staff goes through st.P(x, step).
// Opening a breakdown can sound it: give the assembly userData.sound = { play, bpm, timbre } and call sounds(E) each frame.
import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { part, box, cyl, shadeMat, V } from './engine/parts.js';
import { GLYPHS, play } from '/es/js/music.js';
import * as T from './theory.js';

export { V, T, play };

// ---------- glyphs ----------
const glyphCache = new Map();
// a Bravura glyph as an extruded solid, in staff spaces (origin at the glyph's baseline, y up), depth d
export function glyphGeo(name, d = 0.25) {
  const k = name + d;
  if (glyphCache.has(k)) return glyphCache.get(k);
  const shapes = SVGLoader.createShapes(new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${GLYPHS[name].d}"/></svg>`).paths[0]);
  const g = new THREE.ExtrudeGeometry(shapes, { depth: d, bevelEnabled: false, curveSegments: 6 });
  g.scale(1, -1, 1); g.translate(0, 0, -d / 2);   // the sprite is y down; the scene is y up
  // flipping y turns the faces inside out: put the winding back so the shading faces outward
  const idx = g.index ? g.index.array : null;
  if (idx) for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
  else { const p = g.attributes.position.array; for (let i = 0; i < p.length; i += 9) for (let j = 0; j < 3; j++) [p[i + 3 + j], p[i + 6 + j]] = [p[i + 6 + j], p[i + 3 + j]]; }
  g.computeVertexNormals();
  glyphCache.set(k, g);
  return g;
}
export const glyphW = name => GLYPHS[name].w;
export function glyph(parent, name, { s = 1, pos = [0, 0, 0], pal = 'ink', tone = 'mid', partName = name, ex, mat } = {}) {
  const m = part(parent, glyphGeo(name), { pal, tone, name: partName, pos, ex, mat });
  m.scale.setScalar(s);
  return m;
}

// ---------- the staff ----------
// A staff standing on the plane z = at[2]: its top line at y = at[1] + 4s, bottom line at at[1]. P(x, step) is a point
// x staff spaces along (from the left edge), `step` diatonic steps above the bottom line (0 bottom line, 1 first space …).
// clef: 'treble' | 'bass' | 'alto' | 'tenor' | null; length: staff spaces long.
const CLEF = { treble: { bottom: 'E4', glyph: 'gClef', line: 1 }, bass: { bottom: 'G2', glyph: 'fClef', line: 3 }, alto: { bottom: 'F3', glyph: 'cClef', line: 2 }, tenor: { bottom: 'D3', glyph: 'cClef', line: 3 } };
export function staff(parent, { at = [0, 0, 0], s = 0.5, length = 24, clef = 'treble', name = "Pentagrama", board = true, pad = 1.6 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const P = (x, step = 0, lift = 0.06) => V(at[0] + x * s, at[1] + step * s / 2, at[2] + lift);
  if (board) part(g, box(length * s + 2 * pad * s / 2, 4 * s + 2 * pad * s, 0.06, 0.02), { pal: 'board', tone: 'faint', name, pos: [at[0] + length * s / 2, at[1] + 2 * s, at[2] - 0.04] });
  const lineGeo = cyl(0.018 * s / 0.5, length * s, 8).rotateZ(Math.PI / 2);
  for (let i = 0; i < 5; i++) part(g, lineGeo, { pal: 'ink', tone: 'lo', name, pos: [at[0] + length * s / 2, at[1] + i * s, at[2] + 0.01] });
  const C = clef && CLEF[clef];
  if (C) glyph(g, C.glyph, { s, pos: [at[0] + 0.5 * s, at[1] + (C.line) * s, at[2] + 0.04], partName: `${clef[0].toUpperCase() + clef.slice(1)} clef` });
  // the step of a note on this staff: stepOf('C4') on treble = −2 (the ledger line below)
  const stepOf = n => C ? T.parse(n).dia - T.parse(C.bottom).dia : 0;
  return { group: g, P, s, at, length, clef, stepOf, NP: (x, n, lift) => P(x, stepOf(n), lift) };
}
// a barline across one staff (or from one staff's bottom to another's top: span in staff spaces)
export function barline(st, parent, x, { span = 4, heavy = false, name = "Línea divisoria" } = {}) {
  return part(parent, cyl(heavy ? 0.06 : 0.025, span * st.s, 8), { pal: 'ink', tone: 'lo', name, pos: [st.at[0] + x * st.s, st.at[1] + span * st.s / 2 - (span - 4) * st.s, st.at[2] + 0.02] });
}

// ---------- notes ----------
// A note: a head (black: filled oval; open: a ring), a stem and flags, as one group whose origin is the head's centre.
// note(parent, { value: 'w' | 'h' | 'q' | 'e' | 's', up: stem up, pal }) → group; place it with st.NP(x, 'C4')
const HEAD = new THREE.SphereGeometry(0.5, 28, 16); HEAD.scale(1.18, 0.82, 0.42); HEAD.rotateZ(0.35);
const RING = (() => { const g = new THREE.TorusGeometry(0.42, 0.12, 10, 36); g.scale(1.25, 0.82, 1); g.rotateZ(0.35); return g; })();
const WHOLE = (() => { const g = new THREE.TorusGeometry(0.46, 0.17, 10, 36); g.scale(1.45, 0.9, 1); return g; })();
export function note(parent, { value = 'q', up = true, pal = 'ink', s = 0.5, name = "Nota", tone = 'hi', dot = false, ex } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const head = part(g, value === 'w' ? WHOLE : value === 'h' ? RING : HEAD, { pal, tone, name, ex });
  head.scale.setScalar(s); head.userData.home = null;
  const parts = [head];
  if (value !== 'w') {
    const sx = (up ? 0.56 : -0.56) * s, len = 3.4 * s;
    const stem = part(g, cyl(0.045 * s, len, 8), { pal, tone, name, pos: [sx, (up ? 1 : -1) * len / 2, 0] }); stem.userData.home = null; parts.push(stem);
    if (value === 'e' || value === 's') {
      for (let k = 0; k < (value === 's' ? 2 : 1); k++) {
        const f = glyph(g, up ? 'flag8thUp' : 'flag8thDown', { s, pal, tone, partName: name, pos: [sx - 0.03 * s, (up ? len - 0.75 * k * s : -len + 0.75 * k * s), 0] });
        f.userData.home = null; parts.push(f);
      }
    }
  }
  if (dot) { const d = part(g, new THREE.SphereGeometry(0.13 * s, 12, 8), { pal, tone, name, pos: [0.95 * s, 0.25 * s, 0] }); d.userData.home = null; parts.push(d); }
  g.userData.parts = parts;
  return g;
}
// short ledger lines for a note `step` steps above a staff's bottom line (below 0 or above 8)
export function ledgers(st, parent, x, step, { name = "Línea adicional" } = {}) {
  const out = [], geo = cyl(0.022, 1.9 * st.s, 8).rotateZ(Math.PI / 2);
  for (let l = -2; l >= step; l -= 2) out.push(part(parent, geo, { pal: 'ink', tone: 'lo', name, pos: st.P(x, l, 0.03).toArray() }));
  for (let l = 10; l <= step; l += 2) out.push(part(parent, geo, { pal: 'ink', tone: 'lo', name, pos: st.P(x, l, 0.03).toArray() }));
  return out;
}
// an accidental glyph left of a note: acc −1 flat, 0 natural, 1 sharp (2, −2 doubles)
export const ACC_GLYPH = { '-2': 'accidentalDoubleFlat', '-1': 'accidentalFlat', 0: 'accidentalNatural', 1: 'accidentalSharp', 2: 'accidentalDoubleSharp' };
export function accidental(st, parent, x, step, acc, opts = {}) {
  const n = ACC_GLYPH[acc];
  return glyph(parent, n, { s: st.s, pos: st.P(x - glyphW(n) - 0.45, step, 0.05).toArray(), ...opts });
}
// a key signature at x: returns its width in staff spaces
export function keySig(st, parent, x, k, opts = {}) {
  const sig = T.signature(k), pos = { treble: { '#': ['F5', 'C5', 'G5', 'D5', 'A4', 'E5', 'B4'], b: ['B4', 'E5', 'A4', 'D5', 'G4', 'C5', 'F4'] },
    bass: { '#': ['F3', 'C3', 'G3', 'D3', 'A2', 'E3', 'B2'], b: ['B2', 'E3', 'A2', 'D3', 'G2', 'C3', 'F2'] } }[st.clef];
  sig.forEach((a, i) => { const sh = a.endsWith('#'); glyph(parent, sh ? 'accidentalSharp' : 'accidentalFlat', { s: st.s, pos: st.NP(x + i * 1.1, pos[sh ? '#' : 'b'][i], 0.05).toArray(), ...opts }); });
  return sig.length * 1.1;
}
// a time signature (two stacked digits, or C)
export function timeSig(st, parent, x, ts, opts = {}) {
  if (ts === 'C') return glyph(parent, 'timeSigCommon', { s: st.s, pos: st.P(x, 4, 0.05).toArray(), ...opts });
  const [n, d] = ts.split('/'), g = new THREE.Group(); parent.add(g);
  [...n].forEach((c, i) => glyph(g, `timeSig${c}`, { s: st.s, pos: st.P(x + i * 1.9, 6, 0.05).toArray(), ...opts }));
  [...d].forEach((c, i) => glyph(g, `timeSig${c}`, { s: st.s, pos: st.P(x + i * 1.9, 2, 0.05).toArray(), ...opts }));
  return g;
}

// ---------- the keyboard ----------
// White keys of paper, black keys of ink, in a row along +x from `from` to `to` (naturals). key(n) is the key's mesh;
// press(n, amount, pal) sinks it and colours it; release() puts every key back. x(n): the key's centre x.
export function keyboard(parent, { at = [0, 0, 0], from = 'C3', to = 'C5', w = 0.9, name = "Teclado" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const a = T.parse(from).dia, b = T.parse(to).dia, keys = new Map(), base = {};
  const WK = box(w * 0.94, 0.5, 4.6, 0.06), BK = box(w * 0.56, 0.5, 2.9, 0.05);
  for (let d = a; d <= b; d++) {
    const n = T.fromDia(d), x = at[0] + (d - a) * w;
    const k = part(g, WK, { pal: 'paper', tone: 'lo', name: `Tecla ${T.show(n, false)}`, pos: [x, at[1], at[2]] }); k.userData.home = null;
    keys.set(T.midi(n), k); base[T.midi(n)] = { y: at[1], pal: 'paper' };
    const step = d % 7;
    if (d < b && step !== 2 && step !== 6) {                         // a black key after C D F G A
      const bn = T.note({ step, acc: 1, oct: Math.floor(d / 7) });
      const fl = T.note({ step: (step + 1) % 7, acc: -1, oct: Math.floor((d + 1) / 7) });
      const bk = part(g, BK, { pal: 'ink', tone: 'lo', name: `${T.show(bn, false)} / ${T.show(fl, false)} key`, pos: [x + w / 2, at[1] + 0.32, at[2] - 0.85] });
      bk.userData.home = null; keys.set(T.midi(bn), bk); base[T.midi(bn)] = { y: at[1] + 0.32, pal: 'ink' };
    }
  }
  const mats = {};
  const matFor = pal => mats[pal] ||= shadeMat(pal);
  return {
    group: g, keys,
    key: n => keys.get(typeof n === 'number' ? n : T.midi(n)),
    x: n => keys.get(typeof n === 'number' ? n : T.midi(n))?.position.x,
    top: n => { const k = keys.get(typeof n === 'number' ? n : T.midi(n)); return k ? V(k.position.x, k.position.y + 0.26, k.position.z + (base[T.midi(n)]?.pal === 'ink' ? 0.6 : 1.4)) : null; },
    press(n, u = 1, pal = 'red') {
      const m = typeof n === 'number' ? n : T.midi(n), k = keys.get(m); if (!k) return;
      k.position.y = base[m].y - 0.16 * u; k.material = u > 0.02 ? matFor(pal) : matFor(base[m].pal);
    },
    release() { for (const [m, k] of keys) { k.position.y = base[m].y; k.material = matFor(base[m].pal); } },
  };
}

// ---------- sound on opening a breakdown ----------
// call sounds(E) from update(): when an assembly with userData.sound opens, it plays once
let opened = null;
export function sounds(E) {
  const k = Object.keys(E.ASM).find(key => E.ASM[key].userData.target === 1) ?? null;
  if (k !== opened) { opened = k; const snd = k && E.ASM[k].userData.sound; if (snd) { const v = typeof snd === 'function' ? snd() : snd; play(v.play, { bpm: v.bpm ?? 80, timbre: v.timbre ?? 'piano' }); } }
}
// a pulse (a beat, a strong beat) as a flat-topped paper block whose height says how strong it is
export const BLOCK = new THREE.BoxGeometry(1, 1, 1);
