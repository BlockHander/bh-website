// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => s.split('').join(' ').replace(/\./g, '•').replace(/-/g, '–');

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Waves and information', sub: 'ripples, patterns and codes',
    body: `
      <p class="lede">A <b>wave</b> is a pattern that moves. Waves carry energy from place to place, and patterns can carry messages.</p>
      <p>In the figure, waves run across the water from left to right. The red float rides them: up over each crest, down into each trough.</p>`,
    cam: { target: [ST.wave, 0.2, 0], az: -18, el: 22, dist: 34 }, lit: 'water1', look: {}, scene: 'wave',
    fig: 'Waves on water',
  },
  {
    kicker: '5.1 · Grade 4', title: 'The parts of a wave', sub: 'crest, trough, amplitude and wavelength',
    body: `
      <p class="lede">Water waves have a regular pattern of high and low places.</p>
      <ul class="rules">
        <li>A <b>crest</b> is a high point. A <b>trough</b> is a low point.</li>
        <li>The <b>amplitude</b> is how high a crest rises above the calm water level. Here it is ${M.AMP} m (made-up sizes).</li>
        <li>The <b>wavelength</b> is the distance from one crest to the next. Here it is ${M.LAMBDA} m.</li>
      </ul>
      <p>A new crest reaches the float every ${M.PERIOD} seconds. In ${M.RUN} seconds, ${M.CRESTS} crests go by.</p>`,
    cam: { target: [ST.wave, 0.6, 0], az: 0, el: 10, dist: 32 }, lit: 'amp1', look: {}, scene: 'wave',
    fig: 'Amplitude and wavelength',
  },
  {
    kicker: '5.2 · Grade 4', title: 'Waves move things', sub: 'the energy travels; the water stays',
    body: `
      <p class="lede">Watch the red float. It bobs up and down, but it stays in the same place.</p>
      <p>The wave moves across the water, but the water itself does not travel along with it. What the wave carries is <b>energy</b>. That energy lifts the float up and lets it fall back down.</p>
      <p>A wave reaching the shore can move sand and knock things over. That is the energy it brought from far away.</p>`,
    cam: { target: [ST.wave, 0.4, 1], az: -30, el: 14, dist: 26 }, lit: 'float1', look: {}, scene: 'wave',
    fig: 'A float bobbing in place',
  },
  {
    kicker: '5.3 · Grade 4', title: 'Bigger waves, more energy', sub: 'amplitude, and sound as a wave',
    body: `
      <p class="lede">A wave with a bigger amplitude carries more energy.</p>
      <p>The two waves in the figure have the same wavelength. The big wave’s amplitude is ${M.BIG} m, ${M.TIMES} times the small wave’s ${M.SMALL} m (made-up sizes). It lifts its float ${M.TIMES} times as high.</p>
      <p><b>Sound</b> is a wave too. A drum skin <b>vibrates</b>, moving back and forth very fast. It pushes on the air, and the wave travels through the air to your ears. Hit the drum harder, and the bigger vibrations make a louder sound.</p>`,
    cam: { target: [ST.compare + 1, 0, 0], az: -20, el: 26, dist: 32 }, lit: 'big3', look: {}, scene: 'compare',
    fig: 'A small wave and a big wave',
  },
  {
    kicker: '5.4 · Grade 4', title: 'Patterns carry messages', sub: 'Morse code',
    body: `
      <p class="lede">A pattern can carry a message. In <b>Morse code</b>, each letter is a pattern of short signals (dots) and long ones (dashes).</p>
      ${rows(['letter', 'code'], ['S', 'O', 'E', 'T'].map(l => [l, code(M.MORSE[l])]))}
      <p>The lamp flashes <b>${M.WORD}</b>, the call for help: ${M.marks.map(code).join('  ')}. A dash lasts ${M.DASH} times as long as a dot, and a longer pause comes between letters.</p>
      <p>The same pattern can be sent with sound, like beeps or drum beats, or with light, like flashes from a ship.</p>`,
    cam: { target: [ST.morse, 1.1, 0], az: 0, el: 22, dist: 28 }, lit: 'code4', look: {}, scene: 'morse',
    fig: 'SOS in flashes',
  },
  {
    kicker: '5.5 · Grade 4', title: 'Codes of 1s and 0s', sub: 'how computers send pictures',
    body: `
      <p class="lede">Computers and phones send words, sounds and pictures as patterns of just two signals: on and off, written <b>1</b> and <b>0</b>. This is a <b>digital</b> code.</p>
      <p>The picture is a grid of ${M.COLS} by ${M.ROWS} squares. Each square is sent as one number: 1 means colored, 0 means blank. The squares arrive one by one, row by row, and the heart appears.</p>
      <p>The code has ${M.CELLS} numbers, and ${M.ONES} of them are 1s. A real photo works the same way, with millions of squares.</p>`,
    cam: { target: [ST.pixels + 0.8, 0, 0], az: 0, el: 58, dist: 26 }, lit: 'ones5', look: {}, scene: 'pixels',
    fig: 'A heart, square by square',
  },
];

export const PLATES = {
  water1: { text: 'The water’s surface. The pattern of crests and troughs moves to the right.', facts: () => [['wavelength', `${M.LAMBDA} m`], ['amplitude', `${M.AMP} m`]] },
  calm1: { text: 'The calm level: where the water sits when there are no waves.', facts: () => [] },
  float1: { text: 'A float. It bobs up and down in one place while the waves pass.', facts: s => [['height now', `${M.height(0, s.c).toFixed(1)} m`], ['crests passed', String(M.passed(s.c))]] },
  amp1: { text: 'Amplitude: from the calm level up to a crest.', facts: () => [['amplitude', `${M.AMP} m`]] },
  wl1: { text: 'Wavelength: from one crest to the next.', facts: () => [['wavelength', `${M.LAMBDA} m`], ['a crest passes every', `${M.PERIOD} s`]] },
  small3: { text: 'A small wave. It lifts its float only a little.', facts: () => [['amplitude', `${M.SMALL} m`]] },
  big3: { text: 'A big wave, with the same wavelength. It carries more energy.', facts: () => [['amplitude', `${M.BIG} m`], ['times the small one', String(M.TIMES)]] },
  lamp4: { text: 'A signal lamp. Short flashes are dots and long flashes are dashes.', facts: s => [['lamp', M.flashAt(s.c) >= 0 ? 'on' : 'off']] },
  code4: { text: `The message ${M.WORD}, one mark for each flash. The red mark is being sent.`, facts: () => M.marks.map((m, i) => [M.WORD[i], code(m)]) },
  grid5: { text: 'The picture: a grid of squares, sent one at a time.', facts: s => [['squares received', `${M.sent(s.c)} of ${M.CELLS}`]] },
  ones5: { text: 'The 1s: the colored squares that make the heart.', facts: () => [['1s', String(M.ONES)]] },
  zeros5: { text: 'The 0s: the blank squares around the heart.', facts: () => [['0s', String(M.CELLS - M.ONES)]] },
};
