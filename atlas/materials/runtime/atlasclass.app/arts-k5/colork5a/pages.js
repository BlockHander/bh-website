// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every color name and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Color', sub: 'primary, secondary, warm and cool',
    body: `
      <p class="lede">A <b>color wheel</b> puts colors in a circle, in the order of a rainbow.</p>
      <p>This wheel has ${M.WHEEL.length} colors: ${list(M.WHEEL)}. Then it goes back to red.</p>
      <p>The wheel helps artists mix paints and choose colors that go together. Each wedge here steps forward in turn.</p>`,
    cam: cam('open', 26, { el: 8 }), lit: 'w_red', look: {}, scene: 'open',
    fig: 'The color wheel',
  },
  {
    kicker: '2.1 · Grades K–2', title: 'Primary colors', sub: 'red, yellow and blue',
    body: `
      <p class="lede">The <b>primary colors</b> of paint are ${list(M.PRIMARY)}.</p>
      <p>You cannot make them by mixing other paints. You start with them.</p>
      <p>From these ${M.PRIMARY.length}, you can mix many other colors. That is why painters call them primary: they come first.</p>`,
    cam: cam('primary', 26, { dy: 0.2, el: 16 }), lit: 'drop', look: {}, scene: 'primary',
    fig: 'Three jars of paint',
  },
  {
    kicker: '2.2 · Grades K–2', title: 'Mixing secondary colors', sub: 'two primaries make a new color',
    body: `
      <p class="lede">Mix two primary colors and you get a <b>secondary color</b>.</p>
      <ul class="rules">
        ${M.MIXES.map(([a, b, s]) => `<li>${a} + ${b} = <b>${s}</b></li>`).join('\n        ')}
      </ul>
      <p>On the wheel, each secondary sits between the two primaries that make it.</p>
      <p>Try it with paint: a little more of one color changes the mix. More yellow makes a yellow-orange.</p>`,
    cam: cam('mix', 32), lit: 'mix_green', look: {}, scene: 'mix',
    fig: 'Two primaries make a secondary',
  },
  {
    kicker: '2.3 · Grades 1–3', title: 'Warm and cool colors', sub: 'two halves of the wheel',
    body: `
      <p class="lede">The wheel splits into two halves.</p>
      <p><b>Warm colors</b> are ${list(M.WARM)}. They remind us of fire and the sun.</p>
      <p><b>Cool colors</b> are ${list(M.COOL)}. They remind us of water, sky and leaves.</p>
      <p>Warm colors can make a picture feel hot or excited. Cool colors can make it feel calm or cold. Warm colors also seem to come forward, and cool colors seem to sink back.</p>`,
    cam: cam('temp', 28), lit: 'warm', look: {}, scene: 'temp',
    fig: 'Warm and cool',
  },
  {
    kicker: '2.4 · Grades 3–5', title: 'Tints and shades', sub: 'lighter and darker',
    body: `
      <p class="lede">You can make a color lighter or darker.</p>
      <p>Add <b>white</b> to a color and you get a <b>tint</b>. Pink is a tint of red.</p>
      <p>Add <b>black</b> to a color and you get a <b>shade</b>. Dark red is a shade of red.</p>
      <p>How light or dark a color is, is its <b>value</b>. Here are ${M.STEPS} tints and ${M.STEPS} shades of red. Each step adds a little more white or black.</p>`,
    cam: cam('value', 34), lit: 'pure', look: {}, scene: 'value',
    fig: 'Tints and shades of red',
  },
  {
    kicker: '2.5 · Grades 3–5', title: 'Complementary colors', sub: 'opposites on the wheel',
    body: `
      <p class="lede"><b>Complementary colors</b> sit straight across the wheel from each other.</p>
      <ul class="rules">
        ${M.PAIRS.map(([a, b]) => `<li>${a} and ${b}</li>`).join('\n        ')}
      </ul>
      <p>Side by side, complements make each other look brighter. Artists use them to make something stand out, like a red bird in green leaves.</p>
      <p>Each pair is one primary and the secondary made from the other two primaries.</p>`,
    cam: cam('comp', 26), lit: 'pair', look: {}, scene: 'comp',
    fig: 'Straight across the wheel',
  },
];

// breakdowns, one per assembly in world.js
const hue = h => M.PRIMARY.includes(h)
  ? { text: `${h[0].toUpperCase() + h.slice(1)}: a primary color.`, facts: () => [['kind', 'primary'], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] }
  : { text: `${h[0].toUpperCase() + h.slice(1)}: a secondary color.`, facts: () => [['mixed from', M.MIXES.find(m => m[2] === h).slice(0, 2).join(' + ')], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] };
export const PLATES = {
  ...Object.fromEntries(M.WHEEL.flatMap(h => [[`w_${h}`, hue(h)], [`c_${h}`, hue(h)]])),
  jars: { text: 'The three primary colors of paint.', facts: () => [['primaries', M.PRIMARY.join(', ')]] },
  drop: { text: 'A primary cannot be mixed from other paints.', facts: () => [['how many', `${M.PRIMARY.length}`]] },
  mixpage: { text: 'Each row mixes two primaries.', facts: () => [['mixes', `${M.MIXES.length}`]] },
  ...Object.fromEntries(M.MIXES.map(([a, b, s]) => [`mix_${s}`, { text: `${a} + ${b} = ${s}.`, facts: () => [['mix', `${a} + ${b}`], ['makes', s]] }])),
  warm: { text: 'The warm half of the wheel.', facts: () => [['warm', M.WARM.join(', ')]] },
  cool: { text: 'The cool half of the wheel.', facts: () => [['cool', M.COOL.join(', ')]] },
  tints: { text: 'Red with white added.', facts: () => [['tints', `${M.STEPS}`], ['makes it', 'lighter']] },
  shades: { text: 'Red with black added.', facts: () => [['shades', `${M.STEPS}`], ['makes it', 'darker']] },
  pure: { text: 'Red, with nothing added.', facts: () => [['hue', 'red']] },
  ring: { text: 'One step at a time.', facts: s => { const v = M.valueAt(s.c); return [['step', v > 0 ? `tint ${v}` : v < 0 ? `shade ${-v}` : 'red']]; } },
  pair: { text: 'Complements sit straight across the wheel.', facts: s => [['pair', M.PAIRS[M.compAt(s.c).k].join(' and ')]] },
};
