// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every tune and note comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const sh = n => T.show(n, false);
// a tune as score tokens, with a bar line every 4 beats
const bars = tn => tn.map(o => o.n + o.d + ((o.t + o.len) % 4 === 0 && o.t + o.len < 16 ? ' |' : '')).join(' ');
const q = ns => ns.map(n => n + 'q').join(' ');

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Pitch and melody', sub: 'high and low, up and down, step and leap',
    body: `
      <p class="lede">Every musical sound has a <b>pitch</b>: how high or low it is.</p>
      <p>A <b>melody</b> is a line of pitches, one after another: the part of a song you sing or hum.</p>
      <p>The figure draws “Twinkle, Twinkle, Little Star” as dots. Higher dots are higher notes. The red line joins them.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.TWINKLE), under: M.TWINKLE_WORDS, play: true, bpm: 100, label: 'Twinkle, Twinkle, Little Star: C C G G A A G, F F E E D D C' })}`,
    cam: cam('open', 32, { dy: -0.2, el: 8 }), lit: 'tuneLine', look: {}, scene: 'open',
    fig: 'A melody, as dots',
  },
  {
    kicker: '6.1 · Grades K–1', title: 'High and low', sub: 'pitch',
    body: `
      <p class="lede"><b>Pitch</b> is how high or low a sound is.</p>
      <p>A bird’s chirp is high. A big drum’s boom is low.</p>
      <p>On a xylophone, the <b>short</b> bars sound <b>high</b> and the <b>long</b> bars sound <b>low</b>. Here are ${M.BARS.length} bars, from ${sh(M.BARS[0])} up to the next ${sh(M.BARS.at(-1))}.</p>
      ${listen(q(M.STRIKES), { bpm: 120, text: 'Up the bars and back down' })}
      <p>Big instruments usually sound lower than small ones: a tuba lower than a trumpet, a cello lower than a violin.</p>`,
    cam: cam('high', 30, { dy: 0.2, el: 10 }), lit: 'xylo', look: {}, scene: 'high',
    fig: 'Shorter bars, higher sounds',
  },
  {
    kicker: '6.2 · Grades 1–2', title: 'Melody moves', sub: 'up, down, or the same',
    body: `
      <p class="lede">From one note to the next, a melody goes <b>up</b>, goes <b>down</b>, or stays the <b>same</b>.</p>
      <p>Sing “Mary Had a Little Lamb.” It starts by going down: ${M.MARY.slice(0, 3).map(o => sh(o.n)).join(', ')}. Then it goes back up. Then it repeats one note: ${M.MARY.slice(4, 7).map(o => sh(o.n)).join(', ')}.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.MARY), under: M.MARY_WORDS, play: true, bpm: 100, label: 'Mary Had a Little Lamb: E D C D E E E, D D D, E G G' })}
      <p>The shape the notes make, up and down, is the melody’s <b>contour</b>. The red line draws it.</p>
      <p>You can show contour with your hand: up high for high notes, down low for low ones.</p>`,
    cam: cam('contour', 34, { dy: 0.2 }), lit: 'contour', look: {}, scene: 'contour',
    fig: 'The contour of a tune',
  },
  {
    kicker: '6.3 · Grades 2–3', title: 'The staff', sub: 'five lines, four spaces',
    body: `
      <p class="lede">Music is written on a <b>staff</b>: ${M.LINES.length} lines and ${M.SPACES.length} spaces.</p>
      <p>A note can sit <b>on a line</b> (the line goes through it) or <b>in a space</b> (between two lines). The higher on the staff, the higher the pitch.</p>
      <p>The <b>treble clef</b> at the start tells us the names. From the bottom:</p>
      <ul class="rules">
        <li>Lines: <b>${M.LINES.map(sh).join(' ')}</b>, “Every Good Boy Does Fine.”</li>
        <li>Spaces: <b>${M.SPACES.map(sh).join(' ')}</b>, which spell FACE.</li>
      </ul>
      ${score({ clef: 'treble', notes: q(M.LINES) + ' | ' + q(M.SPACES), under: M.WALK.map(sh), play: true, bpm: 90, label: 'The line notes E G B D F, then the space notes F A C E' })}
      <p>Music uses seven letters, A to G, and then starts again.</p>`,
    cam: cam('staff', 30, { dy: 0.2 }), lit: 'walker', look: {}, scene: 'staff',
    fig: 'Lines and spaces',
  },
  {
    kicker: '6.4 · Grades 2–4', title: 'Steps, skips and leaps', sub: 'how far a melody moves',
    body: `
      <p class="lede">A melody can move a little or a lot.</p>
      <ul class="rules">
        <li>A <b>step</b> goes to the very next note: line to space, or space to line. ${sh(M.MOVES[0][1])} to ${sh(M.MOVES[0][2])} is a step.</li>
        <li>A <b>skip</b> jumps over one note: line to line, or space to space. ${sh(M.MOVES[1][1])} to ${sh(M.MOVES[1][2])} is a skip.</li>
        <li>A <b>leap</b> jumps farther. ${sh(M.MOVES[2][1])} up to ${sh(M.MOVES[2][2])} is a leap.</li>
      </ul>
      ${score({ clef: 'treble', notes: M.MOVES.map(([, a, b]) => `${a}h ${b}h`).join(' | '), under: M.MOVES.flatMap(([k]) => [k, '']), play: true, bpm: 90, label: 'A step E to F, a skip E to G, a leap E to C' })}
      <p>Many tunes move mostly by steps, with a few skips and leaps for surprise.</p>`,
    cam: cam('steps', 32, { dy: 0.2 }), lit: 'skip', look: {}, scene: 'steps',
    fig: 'A step, a skip, a leap',
  },
  {
    kicker: '6.5 · Grades 3–5', title: 'The scale', sub: 'do, re, mi',
    body: `
      <p class="lede">A <b>scale</b> is a set of notes in order, like a staircase.</p>
      <p>Here is the C major scale: ${M.SCALE.map(sh).join(' ')}. Singers name its steps <b>${M.SOLFA.join(' ')}</b>.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE), under: M.SOLFA, play: true, bpm: 100, label: 'The C major scale with do re mi fa sol la ti do' })}
      <p>The first note, <b>do</b>, feels like home. Many melodies end there. Sung all the way through, “Twinkle” and “Mary Had a Little Lamb” both end on ${sh(M.SCALE[0])}, which is do.</p>
      <p>The last note of the scale is do again, ${M.SOLFA.length - 1} steps higher: the same letter, an <b>octave</b> up.</p>`,
    cam: cam('scale', 26, { dy: -0.4, el: 14 }), lit: 'climber', look: {}, scene: 'scale',
    fig: 'Do to do',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  melody: { text: 'A melody: one note after another.', facts: () => [['notes', `${M.TWINKLE.length}`], ['lowest', sh('C4')], ['highest', sh('A4')]] },
  tuneLine: { text: 'The line joins the notes: up, down, up.', facts: s => { const k = M.at(M.TWINKLE, s.c); return [['now', sh(M.TWINKLE[Math.max(k, 0)].n)]]; } },
  xylo: { text: 'Short bars sound high; long bars sound low.', facts: () => [['bars', `${M.BARS.length}`], ['from', sh(M.BARS[0])], ['to', sh(M.BARS.at(-1))]] },
  mallet: { text: 'One strike on each beat.', facts: s => [['struck', sh(M.STRIKES[M.strikeAt(s.c)])]] },
  staff62: { text: 'Higher on the staff is higher in pitch.', facts: () => [['lines', '5'], ['spaces', '4']] },
  mary: { text: '“Mary Had a Little Lamb”: down, up, then the same.', facts: () => [['notes', `${M.MARY.length}`], ['beats', '16']] },
  contour: { text: 'The contour: the shape the melody makes.', facts: s => { const k = M.at(M.MARY, s.c); return [['now', sh(M.MARY[Math.max(k, 0)].n)], ['move', k > 0 ? M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n)) : 'start']]; } },
  staff63: { text: 'Five lines and four spaces.', facts: () => [['lines', M.LINES.map(sh).join(' ')], ['spaces', M.SPACES.map(sh).join(' ')]] },
  walker: { text: 'One note, walking up the lines, then the spaces.', facts: s => { const n = M.WALK[M.walkAt(s.c)]; return [['note', sh(n)], ['on', M.LINES.includes(n) ? 'a line' : 'a space']]; } },
  staff64: { text: 'Every move starts on E, the bottom line.', facts: () => [['start', sh('E4')]] },
  ...Object.fromEntries(M.MOVES.map(([k, a, b]) => [k, { text: `A ${k}: ${sh(a)} to ${sh(b)}.`, facts: () => [['letters moved', `${M.move(a, b)}`]] }])),
  keys: { text: 'The white keys from C to C.', facts: () => [['keys', `${M.SCALE.length}`]] },
  stairs: { text: 'The scale: a staircase of notes.', facts: () => [['steps up', `${M.SCALE.length - 1}`]] },
  climber: { text: 'Up from do to do, and back home.', facts: s => { const k = M.climbAt(s.c); return [['now', `${M.SOLFA[k]} (${sh(M.SCALE[k])})`]]; } },
};
