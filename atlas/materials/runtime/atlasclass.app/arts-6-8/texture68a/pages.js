// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const bar = tune => { let b = 0; return tune.map(([n, d], i) => { const t = (b > 0 && b % 4 === 0 ? '| ' : '') + n + { 0.5: 'e', 1: 'q', 1.5: 'q.', 2: 'h' }[d]; b += d; return t; }).join(' '); };

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Melody, harmony and texture', sub: 'the tune, what goes under it, and how the layers stack',
    body: `
      <p class="lede">A <b>melody</b> is a line of single notes heard one after another as a tune: the part you hum.</p>
      <p>This is the theme of “Ode to Joy” from Beethoven’s Ninth Symphony (1824). Draw a line through its notes and you see its <b>contour</b>, its shape: it climbs, falls, climbs again and settles.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bar(M.ODE), play: true, bpm: 110, label: 'Ode to Joy, in C major' })}
      <p>A melody is grouped into <b>phrases</b>, musical sentences. This one is a single phrase of ${M.beats(M.ODE) / 4} measures; it ends by resting on ${sh(M.ODE.at(-1)[0])}, as if to breathe.</p>
      <p>This chapter is about melody and what joins it: <b>harmony</b> (the chords under it), <b>texture</b> (how many layers sound at once) and <b>timbre</b> (the color of each sound).</p>`,
    cam: cam('melody', 72, { dx: 0, dy: 3 }), lit: 'contour', look: {}, scene: 'melody',
    fig: 'The contour of “Ode to Joy”',
  },
  {
    kicker: '7.1', title: 'Steps and leaps', sub: 'how a melody moves',
    body: `
      <p class="lede">From one note to the next, a melody can <b>repeat</b>, move by <b>step</b> (to the next letter name), or <b>leap</b> (skip one or more).</p>
      ${tbl(['tune', 'repeats', 'steps', 'leaps'], [['“Ode to Joy”', M.countOf(M.ODE, 'repeat'), M.countOf(M.ODE, 'step'), M.countOf(M.ODE, 'leap')], ['“Twinkle, Twinkle”', M.countOf(M.TWINKLE, 'repeat'), M.countOf(M.TWINKLE, 'step'), M.countOf(M.TWINKLE, 'leap')]])}
      <p>A melody that moves mostly by step is called <b>conjunct</b>: smooth and easy to sing. One with many leaps is <b>disjunct</b>: jumpy and dramatic.</p>
      <p>“Twinkle, Twinkle” opens with a leap of a ${M.biggestLeap(M.TWINKLE)}th, from ${sh(M.TWINKLE[1][0])} up to ${sh(M.TWINKLE[2][0])}, then walks back down by step. A leap is often followed by a step the other way, which balances the line.</p>
      ${listen(M.tokens(M.TWINKLE), { bpm: 110, text: '“Twinkle, Twinkle”' })}`,
    cam: cam('steps', 52, { dy: 3.2 }), lit: 'twinkle', look: {}, scene: 'steps',
    fig: 'Steps and leaps',
  },
  {
    kicker: '7.2', title: 'Harmony', sub: 'chords under a melody',
    body: `
      <p class="lede"><b>Harmony</b> is two or more notes sounding at the same time, and how chords move under a melody.</p>
      <p>“Twinkle, Twinkle” can be harmonized with only the three primary chords of Chapter 6, I, IV and V. Each melody note belongs to the chord under it:</p>
      ${tbl(['chord', 'notes'], Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]))}
      <p>Notes that blend smoothly are <b>consonant</b>. Notes that clash and want to move on are <b>dissonant</b>. Dissonance is not bad: it creates tension, and its <b>resolution</b> to a consonance feels like an arrival.</p>
      ${listen(`${M.tokens(M.TWINKLE)} ||| ${M.harmonyTokens()}`, { bpm: 100, text: 'Melody and chords together' })}`,
    cam: cam('harmony', 50, { dx: 0.5, dy: 3 }), lit: 'chords', look: {}, scene: 'harmony',
    fig: 'Chords under “Twinkle”',
  },
  {
    kicker: '7.3', title: 'Texture', sub: 'how many layers, and how they relate',
    body: `
      <p class="lede">In music, <b>texture</b> is how the layers of sound fit together. There are three main kinds:</p>
      ${tbl(['texture', 'what you hear', 'example'], M.TEXTURES.map(([n, d], i) => [n, d, ['one person singing alone', 'a singer with a guitar strumming chords', 'a round, each voice its own line'][i]]))}
      <p>In the round “Row, Row, Row Your Boat”, ${M.ROUND_VOICES} groups sing the same melody, each starting ${M.ROUND_WAIT} measures after the last. Every voice is a full melody, so the texture is polyphonic.</p>
      ${listen(M.ROW, { bpm: 150, text: 'One voice' })} ${listen(M.round(), { bpm: 150, text: `A round in ${M.ROUND_VOICES} voices` })}
      <p>Thin textures sound clear and simple; thick ones sound rich and busy. Composers often change texture to mark a new section.</p>`,
    cam: cam('texture', 58, { dx: 3, dy: 4 }), lit: 'tex_polyphonic', look: {}, scene: 'texture',
    fig: 'One, two and three layers',
  },
  {
    kicker: '7.4', title: 'Timbre', sub: 'the color of a sound',
    body: `
      <p class="lede"><b>Timbre</b> (say “TAM-ber”) is what makes a flute and a trumpet sound different even when they play the same note, equally loud.</p>
      <p>Instruments of the orchestra fall into four families, by how they make sound:</p>
      ${tbl(['family', 'makes sound by', 'instruments'], M.FAMILIES.map(([n, eg], i) => [n, ['a bow or finger setting strings vibrating', 'air blown across a hole or through a reed', 'the player’s lips buzzing into a cup mouthpiece', 'being struck, shaken or scraped'][i], eg]))}
      <p>The figure draws a simplified wave for each. A smooth wave sounds pure and soft; a wave with many sharp wiggles sounds bright and buzzy.</p>
      ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'flute', text: 'Flute' })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'trumpet', text: 'Trumpet' })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'strings', text: 'Strings' })}`,
    cam: cam('timbre', 50, { dy: 3.4 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: 'Four families, four waves',
  },
];

export const PLATES = {
  staff7: { text: 'A treble staff.', facts: () => [['lines', '5']] },
  ode: { text: 'The “Ode to Joy” theme, in C major.', facts: () => [['notes', `${M.ODE.length}`], ['beats', `${M.beats(M.ODE)}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`]] },
  contour: { text: 'The contour: a line through the notes, showing the melody’s shape.', facts: () => { const [lo, hi] = M.range(M.ODE); return [['lowest', T.show(M.ODE.find(([n]) => T.midi(n) === lo)[0])], ['highest', T.show(M.ODE.find(([n]) => T.midi(n) === hi)[0])]]; } },
  odeSteps: { text: '“Ode to Joy” as pitch against time.', facts: () => [['steps', `${M.countOf(M.ODE, 'step')}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`], ['repeats', `${M.countOf(M.ODE, 'repeat')}`]] },
  twinkle: { text: '“Twinkle, Twinkle” as pitch against time.', facts: () => [['steps', `${M.countOf(M.TWINKLE, 'step')}`], ['leaps', `${M.countOf(M.TWINKLE, 'leap')}`], ['biggest leap', `a ${M.biggestLeap(M.TWINKLE)}th`]] },
  tune: { text: 'The melody, one block per note, higher blocks higher in pitch.', facts: () => [['notes', `${M.TWINKLE.length}`]] },
  chords: { text: 'The chords under the melody: I, IV and V.', facts: () => Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]) },
  ...Object.fromEntries(M.TEXTURES.map(([n, d, l]) => [`tex_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [['layers in the figure', `${l}`]] }])),
  ...Object.fromEntries(M.FAMILIES.map(([n, eg]) => [`fam_${n}`, { text: `The ${n}.`, facts: () => [['includes', eg]] }])),
  wave: { text: 'A simplified wave of the family sounding: smooth for a flute, sharper for brass.', facts: s => [['family', M.FAMILIES[M.famAt(s).k][0]]] },
};
