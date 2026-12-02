// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every hue and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const names = is => is.map(i => M.HUES[i]).join(', ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Color theory', sub: 'the wheel, value, schemes, and temperature',
    body: `
      <p class="lede">A <b>color wheel</b> puts the hues in a circle, in the order of a rainbow, so that you can see how they relate.</p>
      <p>This is the painter’s wheel of ${M.N} hues. Its three <b>primary colors</b> are ${names(M.PRIMARY)}: you cannot mix them from other paints, but you can mix almost every other hue from them.</p>
      <p>Color theory is a set of tools for choosing colors on purpose: which ones mix, which ones clash, which ones feel calm, and which ones jump forward.</p>`,
    cam: cam('open', 42, { dy: 2.6, el: 8 }), lit: 'primaries', look: {}, scene: 'open',
    fig: 'The twelve-hue color wheel',
  },
  {
    kicker: '2.1', title: 'Primary, secondary and tertiary', sub: 'what mixes into what',
    body: `
      <p class="lede">Mix two primaries and you get a <b>secondary color</b>, halfway between them on the wheel.</p>
      ${tbl(['mix', 'makes'], M.MIXES.map(([a, b, c]) => [`${M.HUES[a]} + ${M.HUES[b]}`, M.HUES[c]]))}
      <p>Mix a primary with the secondary next to it and you get a <b>tertiary color</b>. Its name puts the primary first: ${names(M.TERTIARY)}.</p>
      <p>That makes ${M.PRIMARY.length} primaries, ${M.SECONDARY.length} secondaries and ${M.TERTIARY.length} tertiaries: ${M.N} hues in all.</p>
      <p>Paint mixes differently from light. Screens mix light from red, green and blue; printers use cyan, magenta and yellow ink. The painter’s red, yellow and blue wheel is the one used for mixing paint in an art room.</p>`,
    cam: cam('mix', 40, { dy: 0.8 }), lit: 'mixed', look: {}, scene: 'mix',
    fig: 'Two primaries make a secondary',
  },
  {
    kicker: '2.2', title: 'Value: tints, shades and tones', sub: 'lighter, darker, duller',
    body: `
      <p class="lede">Every color also has a <b>value</b>: how light or dark it is.</p>
      <ul class="rules"><li><b>Tint:</b> a hue plus white. Pink is a tint of red.</li><li><b>Shade:</b> a hue plus black. Maroon is a shade of red.</li><li><b>Tone:</b> a hue plus grey. It is duller and quieter.</li></ul>
      <p>The figure adds ${M.LEVELS.map(x => `${x * 100}%`).join(', ')} of white, black or grey to red.</p>
      <p>The pure hues have different values too. On the wheel, ${M.HUES[M.LIGHTEST]} is the lightest and ${M.HUES[M.DARKEST]} the darkest. Take a photo of a painting in black and white and you see only its values.</p>`,
    cam: cam('value', 44, { dy: 2.4 }), lit: 'tints', look: {}, scene: 'value',
    fig: 'Tints, shades and tones of red',
  },
  {
    kicker: '2.3', title: 'Color schemes', sub: 'plans for which colors go together',
    body: `
      <p class="lede">A <b>color scheme</b> is a plan for choosing colors from the wheel. The figure starts from ${M.HUES[M.BASE]} each time.</p>
      ${tbl(['scheme', 'what it picks', `from ${M.HUES[M.BASE]}`], M.SCHEMES.map(([n, d, f]) => [n, d, names(f(M.BASE))]))}
      <p><b>Complementary</b> colors sit opposite each other. Side by side they make each other look brighter, which is why sports teams and signs use them. Mixed together, they cancel into a dull brown or grey.</p>
      <p><b>Analogous</b> colors feel calm and natural, like a sunset or a forest. A <b>monochromatic</b> scheme is the most unified of all.</p>`,
    cam: cam('schemes', 42, { dy: 2.2, el: 8 }), lit: 'picked', look: {}, scene: 'schemes',
    fig: 'Five schemes from red',
  },
  {
    kicker: '2.4', title: 'Warm and cool', sub: 'color temperature, mood and depth',
    body: `
      <p class="lede">Half the wheel feels <b>warm</b>, like fire and sun: ${names(M.WARM)}. The other half feels <b>cool</b>, like water and shade: ${names(M.COOL)}.</p>
      <p>Warm colors seem to come <b>forward</b>; cool colors seem to sink <b>back</b>. Landscape painters use this: distant hills are painted bluer, and a warm red barn jumps out of a green field.</p>
      <p>Temperature also sets mood. Warm colors feel energetic or angry; cool colors feel calm or sad. ${M.HUES[5][0].toUpperCase() + M.HUES[5].slice(1)} and ${M.HUES[11]} sit in between and can lean either way.</p>`,
    cam: cam('temp', 42, { dy: 2.4, az: 28, el: 10 }), lit: 'warm', look: {}, scene: 'temp',
    fig: 'Warm forward, cool back',
  },
];

export const PLATES = {
  primaries: { text: 'The three primaries of paint. They are evenly spaced around the wheel.', facts: () => [['hues', names(M.PRIMARY)], ['spacing', `every ${M.N / 3} hues`]] },
  secondaries: { text: 'Each secondary is halfway between two primaries, and is mixed from them.', facts: () => M.MIXES.map(([a, b, c]) => [M.HUES[c], `${M.HUES[a]} + ${M.HUES[b]}`]) },
  tertiaries: { text: 'The six tertiaries: a primary and its neighbouring secondary, named primary first.', facts: () => [['count', `${M.TERTIARY.length}`], ['example', M.HUES[1]]] },
  paints: { text: 'Two primary paints, about to be mixed.', facts: s => { const [a, b] = M.MIXES[M.mixAt(s).k]; return [['paints', `${M.HUES[a]} and ${M.HUES[b]}`]]; } },
  mixed: { text: 'Their mix: the secondary between them on the wheel.', facts: s => { const [, , c] = M.MIXES[M.mixAt(s).k]; return [['makes', M.HUES[c]], ['kind', 'secondary']]; } },
  pure: { text: 'Red, straight from the tube.', facts: () => [['added', 'nothing']] },
  tints: { text: 'Tints: red with white added. Lighter in value.', facts: () => M.LEVELS.map(o => [`${o * 100}% white`, 'tint']) },
  shades: { text: 'Shades: red with black added. Darker in value.', facts: () => M.LEVELS.map(o => [`${o * 100}% black`, 'shade']) },
  tones: { text: 'Tones: red with grey added. Duller, with the value changed less.', facts: () => M.LEVELS.map(o => [`${o * 100}% grey`, 'tone']) },
  wheel2: { text: 'The twelve-hue wheel, used to pick a scheme.', facts: () => [['hues', `${M.N}`], ['start from', M.HUES[M.BASE]]] },
  picked: { text: 'The hues the scheme picks.', facts: s => { const [n, , f] = M.SCHEMES[M.schemeAt(s).k]; return [['scheme', n], ['hues', names(f(M.BASE))]]; } },
  warm: { text: 'The warm half of the wheel: it seems to come toward you.', facts: () => [['hues', names(M.WARM)]] },
  cool: { text: 'The cool half: it seems to sink away.', facts: () => [['hues', names(M.COOL)]] },
  between: { text: 'The two hues on the border between warm and cool.', facts: () => [['hues', `${M.HUES[5]}, ${M.HUES[11]}`]] },
};
