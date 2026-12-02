// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every score is drawn by
// ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(M.letter).join(' ');
const beatsW = b => `${b} beat${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Reading music', sub: 'pitch and rhythm on paper',
    body: `
      <p class="lede">Written music is a graph: <b>up</b> the page is higher in pitch, and <b>left to right</b> is time.</p>
      <p>The figure plays the C major scale. Each note sits one step higher on the staff, and its key is the next white key to the right on the keyboard.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4))} | ${q(M.C_SCALE.slice(4))}`, under: M.C_SCALE.map(M.letter), play: true, bpm: 100, label: 'The C major scale, C4 to C5, in quarter notes' })}
      <p>Music uses only seven letter names, ${T.LETTERS.split('').join(' ')}, then starts again. The eighth note of the scale is C again, one <b>octave</b> higher.</p>
      <p>This chapter covers the staff and clefs, how long notes last, meter, sharps and flats, and the words for speed and loudness. Press <b>Play</b> to hear any example, or open a part of the figure.</p>`,
    cam: cam('open', 52, { dx: 0.4, dy: 2.4, az: -6, el: 16 }), lit: 'cscale', look: {}, scene: 'open',
    fig: 'Up the staff, up the keyboard',
  },
  {
    kicker: '5.1', title: 'The staff and clefs', sub: 'lines, spaces, treble and bass',
    body: `
      <p class="lede">The <b>staff</b> has five lines and four spaces. Each line or space is one letter. A <b>clef</b> at the start says which.</p>
      ${tbl(['clef', 'lines (bottom up)', 'spaces (bottom up)'], [['treble', `${L(M.LINES.treble)}: “${M.SAYINGS.treble[0]}”`, `${L(M.SPACES.treble)}: “${M.SAYINGS.treble[1]}”`], ['bass', `${L(M.LINES.bass)}: “${M.SAYINGS.bass[0]}”`, `${L(M.SPACES.bass)}: “${M.SAYINGS.bass[1]}”`]])}
      <p>The <b>treble clef</b> is for higher sounds: flute, violin, a singer’s melody, a pianist’s right hand. The <b>bass clef</b> is for lower ones: tuba, cello, a pianist’s left hand. Together they make the <b>grand staff</b>.</p>
      <p><b>Middle C</b> sits on a short extra line, a <b>ledger line</b>, just below the treble staff and just above the bass staff.</p>`,
    cam: cam('staff', 42, { dy: 3.4, el: 6 }), lit: 'walker', look: {}, scene: 'staff',
    fig: 'Lines and spaces of both clefs',
  },
  {
    kicker: '5.2', title: 'Note values', sub: 'how long each note lasts',
    body: `
      <p class="lede">A note’s shape says how long it lasts, counted in <b>beats</b>. When a quarter note gets one beat:</p>
      ${tbl(['note', 'beats', 'how many fill a whole note'], M.VALUES.map(v => [v.name, `${v.beats}`, `${M.count(v)}`]))}
      <p>Each value is half the one before. A <b>dot</b> after a note adds half its value again: a dotted half note lasts ${M.dotted(2)} beats.</p>
      <p>Every note value has a matching <b>rest</b>, a silence of the same length.</p>
      ${listen('C5w', { bpm: 90, text: 'A whole note' })} ${listen('C5q C5q C5q C5q', { bpm: 90, text: 'Four quarter notes' })} ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 90, text: 'Eight eighth notes' })}`,
    cam: cam('values', 48, { dx: -1.5, dy: 3.6, el: 6 }), lit: 'v_q', look: {}, scene: 'values',
    fig: 'A whole note, split',
  },
  {
    kicker: '5.3', title: 'Meter and time signatures', sub: 'beats grouped into measures',
    body: `
      <p class="lede">Beats come in groups called <b>measures</b>, marked off by bar lines. The <b>time signature</b> at the start says how they are grouped.</p>
      <ul class="rules"><li><b>Top number:</b> how many beats are in each measure.</li><li><b>Bottom number:</b> which note gets one beat (4 means the quarter note).</li></ul>
      ${tbl(['time signature', 'beats in a measure', 'feels like'], [['2/4', '2', 'a march: STRONG weak'], ['3/4', '3', 'a waltz: STRONG weak weak'], ['4/4', '4', 'most pop songs: STRONG weak medium weak']])}
      <p>The first beat of each measure, the <b>downbeat</b>, is the strongest. In the figure, ${M.BEATS_RUN} beats make ${M.MEASURES.join(', ')} measures of 2/4, 3/4 and 4/4.</p>
      ${score({ clef: 'treble', time: '3/4', notes: 'C5q> G4q G4q | C5q> G4q G4q', play: true, bpm: 120, label: 'Two measures of 3/4, the downbeat accented' })}`,
    cam: cam('meter', 46, { dx: -2.5, dy: 3.2, el: 6 }), lit: 'm_3', look: {}, scene: 'meter',
    fig: 'Measures of 2, 3 and 4 beats',
  },
  {
    kicker: '5.4', title: 'Sharps, flats and key signatures', sub: 'moving a note by a half step',
    body: `
      <p class="lede">A <b>half step</b> is the distance from one key to the very next key on a keyboard, black or white.</p>
      <ul class="rules"><li><b>Sharp (♯):</b> raises a note a half step. F♯ is the black key just right of F.</li><li><b>Flat (♭):</b> lowers a note a half step. B♭ is the black key just left of B.</li><li><b>Natural (♮):</b> cancels a sharp or flat.</li></ul>
      <p>A sharp or flat written beside a note is an <b>accidental</b>; it lasts until the end of the measure.</p>
      <p>A <b>key signature</b> puts sharps or flats at the start of every line instead, so they apply to the whole piece:</p>
      ${tbl(['key', 'key signature'], M.SIGS.map(k => [T.keyName(k), M.sigText(k)]))}`,
    cam: cam('acc', 50, { dy: 3, el: 8 }), lit: 'changed', look: {}, scene: 'acc',
    fig: 'Accidentals and key signatures',
  },
  {
    kicker: '5.5', title: 'Tempo and dynamics', sub: 'how fast and how loud',
    body: `
      <p class="lede"><b>Tempo</b> is the speed of the beat. Composers write it in Italian words, or in beats per minute.</p>
      ${tbl(['word', 'means', 'for example'], M.TEMPOS.map(([w, d, b]) => [w, d, `${b} beats a minute`]))}
      <p><b>Dynamics</b> are how loud or soft to play:</p>
      ${tbl(['sign', 'Italian', 'means'], M.DYN)}
      <p>A <b>crescendo</b> means get gradually louder; a <b>decrescendo</b> (or diminuendo) means get gradually softer.</p>
      ${listen('{p} C5q {mp} D5q {mf} E5q {f} F5q {f} G5q {mf} F5q {mp} E5q {p} D5q', { bpm: 90, text: 'A crescendo, then a decrescendo' })}`,
    cam: cam('expr', 50, { dy: 3, el: 6 }), lit: 'dynamics', look: {}, scene: 'expr',
    fig: 'Tempo and dynamics',
  },
];

export const PLATES = {
  keyboard: { text: 'Seven white keys to an octave, named A to G, with five black keys between them.', facts: () => [['white keys per octave', '7'], ['black keys per octave', '5']] },
  staff0: { text: 'The treble staff.', facts: () => [['lines', '5'], ['spaces', '4']] },
  cscale: { text: 'The C major scale, C to C.', facts: s => { const a = M.openAt(s); return [['notes', `${M.C_SCALE.length}`], ['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : '—']]; } },
  treble: { text: 'The treble clef, for higher notes.', facts: () => [['lines', L(M.LINES.treble)], ['spaces', L(M.SPACES.treble)]] },
  bass: { text: 'The bass clef, for lower notes.', facts: () => [['lines', L(M.LINES.bass)], ['spaces', L(M.SPACES.bass)]] },
  walker: { text: 'A note on the staff: its line or space gives its letter.', facts: s => { const [c, n, kind] = M.WALK[M.walkAt(s).k]; return [['clef', c], ['on a', kind], ['letter', M.letter(n)]]; } },
  ...Object.fromEntries(M.VALUES.map(v => [`v_${v.d}`, { text: `${v.name[0].toUpperCase() + v.name.slice(1)}s: ${M.count(v)} fill a whole note.`, facts: () => [['beats each', `${v.beats}`], ['to a whole note', `${M.count(v)}`]] }])),
  ...Object.fromEntries(M.METERS.map((m, i) => [`m_${m.beats}`, { text: `${m.ts}: ${m.beats} beats in each measure, the first strong.`, facts: s => [['now', `beat ${M.beatAt(s).b % m.beats + 1} of ${m.beats}`], ['measures in the figure', `${M.MEASURES[i]}`]] }])),
  staff4: { text: 'A treble staff.', facts: () => [['clef', 'treble']] },
  kb4: { text: 'One octave of keys, C to C. Each key is a half step from the next.', facts: () => [['half steps in an octave', '12']] },
  changed: { text: 'The note, changed by an accidental.', facts: s => { const [n, d] = M.ACC[M.accAt(s).k]; return [['note', T.show(n)], ['why', d]]; } },
  ...Object.fromEntries(M.SIGS.map(k => [`sig_${k}`, { text: `The key signature of ${T.keyName(k)}.`, facts: () => [['signature', M.sigText(k)]] }])),
  tempo: { text: 'Three beats at three tempos.', facts: () => M.TEMPOS.map(([w, , b]) => [w, `${b} a minute`]) },
  dynamics: { text: 'Eight notes, getting louder, then softer.', facts: () => [['from', 'p'], ['to', 'f'], ['back to', 'p']] },
};
