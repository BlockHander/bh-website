// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes, steps and counts come from model.js (and ../theory.js); every score plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 14 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(sh).join(' ');
const sc = (ns, label) => score({ clef: 'treble', notes: `${q(ns.slice(0, 4))} | ${q(ns.slice(4))}`, under: ns.map(sh), play: true, bpm: 110, label });

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Scales, intervals and chords', sub: 'the building blocks of melody and harmony',
    body: `
      <p class="lede">A <b>scale</b> is a set of notes climbing in order, one octave from a starting note to the same letter above. Most melodies are built from one.</p>
      <p>The steps between notes come in two sizes. A <b>half step</b> (H) is from one key to the very next; a <b>whole step</b> (W) skips one key. The <b>major scale</b> always uses the same pattern:</p>
      <p class="lede">${M.MAJOR.join(' ')}</p>
      ${sc(M.C_MAJ, 'The C major scale')}
      <p>Starting on C, that pattern uses only white keys. The half steps fall where there is no black key between: ${sh(M.C_MAJ[2])}–${sh(M.C_MAJ[3])} and ${sh(M.C_MAJ[6])}–${sh(M.C_MAJ[7])}.</p>`,
    cam: cam('scale', 52, { dy: 2.6 }), lit: 'scale', look: {}, scene: 'scale',
    fig: 'The C major scale, step by step',
  },
  {
    kicker: '6.1', title: 'Major scales in other keys', sub: 'the same pattern, a new starting note',
    body: `
      <p class="lede">Start the major pattern on any note and it still sounds “major”, just higher or lower. But it may need black keys.</p>
      <p>From G, the pattern ${M.MAJOR.join(' ')} gives ${L(M.G_MAJ)}. The 7th note has to be <b>${sh(M.black(M.G_MAJ)[0])}</b>, not F, to keep a whole step before it and a half step after.</p>
      ${sc(M.G_MAJ, 'The G major scale')}
      <p>That is why the key of G major has one sharp in its key signature. D major needs two: ${M.black(M.D_MAJ).map(sh).join(' and ')}.</p>
      <p>Whatever the key, the first note, the <b>tonic</b>, feels like home: a melody that ends on it sounds finished.</p>`,
    cam: cam('gmaj', 52, { dy: 2.6 }), lit: 'gmaj', look: {}, scene: 'gmaj',
    fig: 'G major needs F♯',
  },
  {
    kicker: '6.2', title: 'Minor scales', sub: 'a different pattern, a darker sound',
    body: `
      <p class="lede">The <b>natural minor scale</b> uses a different pattern of steps:</p>
      <p class="lede">${M.MINOR.join(' ')}</p>
      ${sc(M.A_MIN, 'The A natural minor scale')}
      <p>Its third note is a half step lower than in major, which gives minor its sound. Many listeners hear major as bright and minor as darker or sadder, though music in either can be happy or sad.</p>
      <p>A minor uses the same notes as C major, just starting from ${sh(M.A_MIN[0])}. Keys that share a key signature like this are called <b>relative</b> keys: A minor is the relative minor of C major.</p>`,
    cam: cam('minor', 52, { dy: 2.6 }), lit: 'minor', look: {}, scene: 'minor',
    fig: 'A natural minor',
  },
  {
    kicker: '6.3', title: 'Intervals', sub: 'the distance between two notes',
    body: `
      <p class="lede">An <b>interval</b> is the distance between two notes. To name it, count the letter names from the bottom note to the top, counting both.</p>
      ${tbl(['from C up to', 'letters counted', 'interval', 'half steps'], M.IVL_TO.map(n => { const i = M.ivlOf(M.IVL_FROM, n); return [sh(n), `${i.size}`, M.NUMBER[i.size], `${i.semis}`]; }))}
      <p>C up to E covers C, D, E: three letters, so it is a 3rd. Two notes played together make a <b>harmonic</b> interval; one after the other, a <b>melodic</b> interval.</p>
      <p>The half steps tell intervals of the same number apart: a <b>major 3rd</b> spans ${M.M3} half steps, a <b>minor 3rd</b> ${M.m3}.</p>
      ${listen(M.IVL_TO.map(n => `[${M.IVL_FROM} ${n}]h`).join(' '), { bpm: 70, text: 'Every interval up from C' })}`,
    cam: cam('ivl', 44, { dy: 2.6 }), lit: 'top', look: {}, scene: 'ivl',
    fig: 'Intervals up from C',
  },
  {
    kicker: '6.4', title: 'Triads', sub: 'three notes stacked in thirds',
    body: `
      <p class="lede">A <b>chord</b> is three or more notes sounding together. The basic chord is the <b>triad</b>: a <b>root</b>, the note a 3rd above it, and the note a 5th above it.</p>
      <p>On the staff, a triad in its basic position looks like a snowman: three notes on three lines in a row, or three spaces.</p>
      ${tbl(['triad', 'notes', 'thirds, in half steps'], M.TRIADS.map(t => [M.triadName(t), L(t.notes), M.thirds(t).join(' + ')]))}
      <p>A <b>major</b> triad stacks a major 3rd under a minor 3rd (${M.M3} + ${M.m3}). A <b>minor</b> triad is the other way round (${M.m3} + ${M.M3}).</p>
      ${listen(M.TRIADS.map(t => `[${t.notes.join(' ')}]h`).join(' '), { bpm: 80, text: 'Major and minor triads' })}`,
    cam: cam('triad', 44, { dy: 2.6 }), lit: 'triads', look: {}, scene: 'triad',
    fig: 'Major and minor triads',
  },
  {
    kicker: '6.5', title: 'The primary chords', sub: 'I, IV and V',
    body: `
      <p class="lede">Build a triad on each note of a scale and you get the key’s chords, named by Roman numerals for their place in the scale.</p>
      <p>Three of them do most of the work. In C major they are:</p>
      ${tbl(['chord', 'built on', 'notes'], M.PRIMARY.map(c => [c.num, `the ${M.NUMBER[c.d] ?? '1st'} note, ${sh(c.notes[0])}`, L(c.notes)]))}
      <p>Together the three contain every note of the scale (${M.covered.map(n => T.show(n + '4', false)).join(' ')}), so they can harmonize almost any simple melody in the key. Countless folk, rock and country songs use only I, IV and V.</p>
      ${listen(M.PROG.map(i => `[${M.PRIMARY[i].notes.join(' ')}]h`).join(' '), { bpm: 80, text: 'I – IV – V – I' })}`,
    cam: cam('prim', 40, { dy: 3.6, el: 10 }), lit: 'primary', look: {}, scene: 'prim',
    fig: 'I, IV and V in C major',
  },
];

const staffP = { text: 'A treble staff.', facts: () => [['lines', '5']] };
const kbP = { text: 'A keyboard: each key is a half step from the next.', facts: () => [['half steps in an octave', '12']] };
export const PLATES = {
  ...Object.fromEntries(['scale', 'gmaj', 'minor', 'ivl', 'triad'].flatMap(k => [[`staff_${k}`, staffP], [`kb_${k}`, kbP]])), kb_prim: kbP,
  scale: { text: 'The C major scale.', facts: () => [['notes', L(M.C_MAJ)], ['steps', M.MAJOR.join(' ')]] },
  gmaj: { text: 'The G major scale.', facts: () => [['notes', L(M.G_MAJ)], ['black keys', M.black(M.G_MAJ).map(sh).join(', ')]] },
  minor: { text: 'The A natural minor scale.', facts: () => [['notes', L(M.A_MIN)], ['steps', M.MINOR.join(' ')]] },
  bottom: { text: 'The bottom note of every interval here: C.', facts: () => [['note', T.show(M.IVL_FROM)]] },
  top: { text: 'The top note, a step higher each time.', facts: s => { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return [['top note', sh(n)], ['interval', M.NUMBER[i.size]], ['half steps', `${i.semis}`]]; } },
  triads: { text: 'A triad: root, third and fifth.', facts: s => { const t = M.TRIADS[M.triadAt(s).k]; return [['chord', M.triadName(t)], ['notes', L(t.notes)], ['thirds', M.thirds(t).join(' + ')]]; } },
  primary: { text: 'The three primary chords of C major.', facts: () => M.PRIMARY.map(c => [c.num, L(c.notes)]) },
};
