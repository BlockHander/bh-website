// Modes and form: every scale, phrase, cadence and section the pages quote and the figure draws, computed from the rules
// in ../theory.js (none typed twice). Modes are compared with the parallel major or natural minor degree by degree;
// phrases are melody + bass token strings (../score.js grammar) with their chords named, so cadences and the letters
// a a′ b are worked out, not typed. Each scene reads one clock (seconds); with reduced motion each holds STILL.
import * as T from '../theory.js';
import { parseVoice } from '../score.js';
export { T };

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { ladder: 28, bright: 15, dark: 20, find: 13, letters: 16, period: 16, group: 12, form: 30 };
export const STILL = { ladder: 6.2, bright: 8.2, dark: 8.2, find: 2.6, letters: 6.5, period: 13, group: 10.5, form: 14 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// segment k of n in a run, and how far through it
export const seg = (s, key, n) => { const u = U(s, key) * n, k = Math.floor(u); return { k, u: u - k }; };

// ---------- the seven modes ----------
export const MODES = T.MODES;                                          // ionian … locrian
export const NAME = m => m[0].toUpperCase() + m.slice(1);
export const WHITE = MODES.map((_, i) => T.LETTERS[i]);                 // each mode's white-key tonic: C D E F G A B
export const whiteScale = (m, oct = 4) => T.scale(WHITE[MODES.indexOf(m)] + oct, m);
export const semis = (a, b) => T.midi(b) - T.midi(a);
export const steps = sc => sc.slice(1).map((n, i) => semis(sc[i], n) === 1 ? 'H' : 'W');
// a mode's family: its third above the tonic, major or minor
export const third = m => T.interval(...T.scale('C4', m).filter((_, i) => i === 0 || i === 2)).name;
export const family = m => third(m) === 'M3' ? 'major' : 'minor';
export const refKind = m => family(m) === 'major' ? 'major' : 'natural';
export const refName = m => family(m) === 'major' ? 'major' : "menor natural";
// the degrees (1–7) where the mode differs from its parallel major or natural minor, and which way: +1 raised, −1 lowered
export const altered = m => { const a = T.scale('C4', m), b = T.scale('C4', refKind(m)); return a.slice(0, 7).map((n, i) => ({ deg: i + 1, dir: Math.sign(semis(b[i], n)) })).filter(x => x.dir); };
export const altText = m => altered(m).map(x => `${x.dir > 0 ? '♯' : '♭'}${x.deg}`).join(' and ');   // '♯4', '♭2 and ♭5' (raised / lowered, whatever the accidental)
// brightness: half steps above the tonic summed over the seven degrees; Lydian highest, Locrian lowest
export const bright = m => T.scale('C4', m).slice(0, 7).reduce((a, n) => a + semis('C4', n), 0);
export const BY_BRIGHT = [...MODES].sort((a, b) => bright(b) - bright(a));
// a mode on any tonic, and the major key whose signature it shares (the tonic is that key's degree MODES.indexOf(m) + 1)
export const modeScale = (tonic, m) => T.scale(tonic, m);
export const parentMajor = (tonic, m) => T.name(T.transpose(tonic, '-' + T.interval('C4', WHITE[MODES.indexOf(m)] + '4').name));
// which modes on this tonic contain every pitch of the melody (as pitch classes)
export const modesOf = (notes, tonic) => MODES.filter(m => { const pcs = new Set(T.scale(tonic, m).map(T.pc)); return notes.every(n => pcs.has(T.pc(n))); });

// the ladder (opener, 8.1): fifteen white keys C4–C6; the window of eight from each mode's tonic
export const LADDER = T.scale('C4', 'major').concat(T.scale('C5', 'major').slice(1));     // C4 … C6, 15 notes
export const ladderAt = s => { const a = seg(s, 'ladder', MODES.length); return { ...a, m: MODES[a.k], sc: whiteScale(MODES[a.k]) }; };
// the comparisons (8.1): major-family modes on C against C major; minor-family modes on A against A natural minor
export const BRIGHT = { tonic: 'C4', ref: 'major', modes: ['ionian', 'lydian', 'mixolydian'] };
export const DARK = { tonic: 'A4', ref: 'natural', modes: ['aeolian', 'dorian', 'phrygian', 'locrian'] };
export const cmpAt = (s, key) => { const C = key === 'bright' ? BRIGHT : DARK, a = seg(s, key, C.modes.length); return { ...a, m: C.modes[a.k], C }; };
// the melody to identify (8.1): starts and ends on D, minor third, B natural (a raised 6 against D minor) → Dorian
export const FIND = { tonic: 'D4', notes: "D4q A4q B4q A4q | G4q B4q A4q F4q | G4q E4q C4q E4q | D4w" };
export const FIND_EV = parseVoice(FIND.notes).filter(e => !e.bar);
export const FIND_NOTES = FIND_EV.map(e => e.notes[0]);
export const FIND_MODE = modesOf(FIND_NOTES, FIND.tonic);              // ['dorian']
export const FIND_LEN = FIND_EV.reduce((a, e) => a + e.dur, 0);
export const degOf = (n, tonic) => ((T.parse(n).step - T.parse(tonic).step) % 7 + 7) % 7 + 1;

// ---------- phrases (8.2): melody over a bass, a chord per half note, in C major ----------
export const KEY = 'C';
export const PHRASES = {
  a: { mel: "E4q G4q C5q G4q | A4q F4q D4h", bass: "C3h C3h | F3h G3h", chords: ['I', 'I', 'IV', 'V'] },
  a2: { mel: "E4q G4q C5q G4q | F4q D4q C4h", bass: "C3h C3h | G2h C3h", chords: ['I', 'I', 'V7', 'I'] },
  b: { mel: "A4q F4q G4q E4q | F4q D4q C4h", bass: "F3h C3h | G2h C3h", chords: ['IV', 'I', 'V7', 'I'] },
  c: { mel: "A4q F4q G4q E4q | F4q A4q B4h", bass: "F3h C3h | D3h G3h", chords: ['IV', 'I', 'ii', 'V'] },
};
const evs = src => parseVoice(src).filter(e => !e.bar);
export const melOf = k => evs(PHRASES[k].mel).map(e => ({ n: e.notes[0], dur: e.dur }));
export const PHRASE_LEN = 8;                                            // beats: two bars of 4/4
// the cadence at a phrase's end, from its last two chords and the soprano's last note
export function cadence(k) {
  const p = PHRASES[k], [x, y] = p.chords.slice(-2), last = melOf(k).at(-1).n, root = r => T.roman(KEY, r);
  if (/^V/.test(y)) return 'HC';
  if (/^V/.test(x) && y === 'I') return root(y).inversion === 0 && root(x).inversion === 0 && T.name(last) === KEY ? 'PAC' : 'IAC';
  return x === 'IV' && y === 'I' ? 'PC' : 'DC';
}
export const CAD_NAME = { HC: "semicadência", PAC: "cadência autêntica perfeita", IAC: "cadência autêntica imperfeita", PC: "cadência plagal", DC: "cadência deceptiva" };
export const conclusive = c => c === 'PAC' || c === 'IAC' || c === 'PC';
// letters: the same melody repeats its letter; the same first bar with a new ending is primed; anything else is new
export function letters(keys) {
  const out = [], seen = [];                                            // seen: { mel, bar1, l } for each new melody
  for (const k of keys) {
    const mel = PHRASES[k].mel, bar1 = mel.split('|')[0].trim(), same = seen.find(x => x.mel === mel), like = seen.find(x => x.bar1 === bar1);
    const l = same ? same.l : like ? like.l[0] + '′'.repeat(seen.filter(x => x.l[0] === like.l[0]).length) : String.fromCharCode(97 + new Set(seen.map(x => x.l[0])).size);
    if (!same) seen.push({ mel, bar1, l });
    out.push(l);
  }
  return out;
}
export const ROW = ['a', 'a2', 'c', 'a'];                                // 8.2 the figure's four phrases
export const ROW_L = letters(ROW);                                       // a a′ b a
export const PARALLEL = ['a', 'a2'], CONTRAST = ['a', 'b'];              // two periods
export const GROUP = ['a', 'c', 'a2'];                                   // three phrases, one conclusive cadence
export const GROUP_L = letters(GROUP);
export const isPeriod = ks => ks.length === 2 && !conclusive(cadence(ks[0])) && conclusive(cadence(ks[1]));
export const periodKind = ks => letters(ks)[1].startsWith('a') ? 'parallel' : 'contrasting';
// a phrase's notes as a playable string (melody and bass together)
export const playOf = (ks, bpm) => ({ play: `${ks.map(k => PHRASES[k].mel).join(' | ')} ||| ${ks.map(k => PHRASES[k].bass).join(' | ')}`, bpm });

// ---------- sections (8.3): two timelines, in measures ----------
export const SONG = [['intro', 4], ['verse', 8], ['chorus', 8], ['interlude', 4], ['verse', 8], ['chorus', 8], ['bridge', 8], ['chorus', 8], ['coda', 4]];
export const PIECE = [['A', 8], ['codetta', 2], ['B', 8], ['A', 8], ['coda', 4]];
export const bars = L => L.reduce((a, [, n]) => a + n, 0);
export const sectionAt = (L, u) => { let t = u * bars(L); for (let i = 0; i < L.length; i++) { if (t < L[i][1]) return { i, u: t / L[i][1] }; t -= L[i][1]; } return { i: L.length - 1, u: 1 }; };
export const count = (L, name) => L.filter(x => x[0] === name).length;
