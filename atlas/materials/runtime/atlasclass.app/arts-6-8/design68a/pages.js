// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const dl = xs => `<ul class="rules">${xs.map(([k, v]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${v}.</li>`).join('')}</ul>`;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Elements and principles of design', sub: 'the parts of an artwork, and how they are arranged',
    body: `
      <p class="lede">Every artwork, from a cave painting to a video game poster, is built from the same few parts. Artists call them the <b>elements of art</b>.</p>
      ${dl(M.ELEMENTS)}
      <p>The <b>principles of design</b> are the ways an artist arranges those elements: what to make stand out, what to repeat, where to put the weight. This chapter takes five of them in turn: emphasis, unity and variety, contrast, balance, and proportion.</p>
      <p>Knowing the words does two jobs. When you make art, you can plan on purpose. When you look at art, you can explain what you see and why it works.</p>`,
    cam: cam('open', 44, { dy: 1.6, el: 10 }), lit: 'e_color', look: {}, scene: 'open',
    fig: 'The seven elements',
  },
  {
    kicker: '1.1', title: 'Emphasis', sub: 'the focal point: what the eye sees first',
    body: `
      <p class="lede"><b>Emphasis</b> makes one part of an artwork stand out. That part is the <b>focal point</b>.</p>
      <p>The eye goes first to whatever is <b>different</b>. In the figure, ${M.CELLS - 1} discs are alike, and one is not. It is made different three ways in turn:</p>
      ${dl(M.WAYS.map(([k, v]) => [`by ${k}`, v]))}
      <p>Painters do the same thing with light, color and placement. The focal point is often set a little off center, about a third of the way in, where it feels less stiff than dead center.</p>
      <p>One focal point is clear. Five things all shouting for attention means none of them wins.</p>`,
    cam: cam('emph', 46, { dy: 3.2 }), lit: 'focal', look: {}, scene: 'emph',
    fig: 'One disc made the focal point',
  },
  {
    kicker: '1.2', title: 'Unity and variety', sub: 'belonging together, and staying interesting',
    body: `
      <p class="lede"><b>Unity</b> is the feeling that all the parts of an artwork belong together. <b>Variety</b> is the use of differences to keep it interesting.</p>
      <p>The figure repeats one motif, a square, ${M.MOTIFS} times. All alike, it is unified but dull. Then the squares change size, turn, and one changes color. They still read as one family, because they share a shape.</p>
      <p>Ways to build unity: repeat a shape, a color or a line; keep a limited palette; line things up. Ways to add variety: change size, direction, color or texture.</p>
      <p>Too much unity is boring; too much variety is chaos. Most strong artworks sit in between.</p>`,
    cam: cam('unity', 50, { dy: 2.6 }), lit: 'variant', look: {}, scene: 'unity',
    fig: 'A motif, alike and then varied',
  },
  {
    kicker: '1.3', title: 'Contrast', sub: 'strong differences, side by side',
    body: `
      <p class="lede"><b>Contrast</b> is a strong difference between two things placed next to each other: light and dark, big and small, rough and smooth, warm and cool.</p>
      <p>Value contrast is the strongest kind. A <b>value scale</b> runs from white to black in steps; this one has ${M.STEPS}. The black square in the figure stays black while the ground behind it steps from white to black.</p>
      <p>On a white ground the square is ${M.contrastOf(0, M.FIG_STEP)} steps away and jumps out. On a black ground it is ${M.contrastOf(M.FIG_STEP, M.FIG_STEP)} steps away and disappears.</p>
      <p>That is why artists check value first: squint at a picture, and the parts with the most contrast are where the eye lands.</p>`,
    cam: cam('contrast', 44, { dy: 3.2 }), lit: 'figure', look: {}, scene: 'contrast',
    fig: 'A black square on a changing ground',
  },
  {
    kicker: '1.4', title: 'Balance', sub: 'symmetrical and asymmetrical',
    body: `
      <p class="lede"><b>Balance</b> is how visual weight is spread across an artwork, so that no side feels like it will tip over.</p>
      <p><b>Symmetrical</b> balance mirrors one side onto the other, like a butterfly: two shapes of the same weight, the same distance from the middle. It feels calm and formal.</p>
      <p><b>Asymmetrical</b> balance uses different things that still feel even, like a seesaw. A small, dark shape has more visual weight than its size suggests, so it can balance a big, light shape if it sits farther out. In the figure, ${M.ASYM.big.w} × ${M.ASYM.big.d} on one side and ${M.ASYM.small.w} × ${M.ASYM.small.d} on the other both give ${M.torque(M.ASYM.big)}.</p>
      <p>Dark values, bright colors, detail and isolation all add visual weight. Asymmetrical balance usually feels more lively.</p>`,
    cam: cam('balance', 46, { dy: 3 }), lit: 'right', look: {}, scene: 'balance',
    fig: 'A seesaw of visual weight',
  },
  {
    kicker: '1.5', title: 'Proportion and scale', sub: 'part against part, and size against the world',
    body: `
      <p class="lede"><b>Proportion</b> is the size of one part compared with another, or with the whole. <b>Scale</b> is the size of a thing compared with what we expect, or with the human body.</p>
      <p>Artists measure the body with its own head. An adult figure is about <b>${M.HEADS} heads</b> tall (real people vary from about 7 to 8). The eyes sit about <b>halfway</b> down the head, lower than most beginners draw them.</p>
      <p>Breaking proportion on purpose is a tool too. A cartoon gives a character a huge head to look young or funny. A giant sculpture of an everyday object, like a spoon the size of a bridge, surprises us because of its scale.</p>`,
    cam: cam('prop', 34, { dy: 3.8 }), lit: 'heads', look: {}, scene: 'prop',
    fig: 'A figure 7½ heads tall',
  },
];

export const PLATES = {
  ...Object.fromEntries(M.ELEMENTS.map(([k, v]) => [`e_${k}`, { text: `${k[0].toUpperCase() + k.slice(1)}: ${v}.`, facts: () => [['kind', 'element of art']] }])),
  grid: { text: `${M.CELLS - 1} discs, all alike. Being alike is what lets one different disc stand out.`, facts: () => [['discs', `${M.CELLS - 1}`], ['size', 'the same'], ['value', 'dark']] },
  focal: { text: 'The focal point: the disc that is different.', facts: s => [['made different by', M.WAYS[M.emphAt(s).k][0]], ['place', 'off center']] },
  motif: { text: `A square repeated ${M.MOTIFS} times. Repetition is the simplest way to build unity.`, facts: () => [['shape', 'square'], ['repeats', `${M.MOTIFS}`]] },
  variant: { text: 'One tile changes color while keeping its shape: variety inside a unified family.', facts: () => [['changes', 'color'], ['keeps', 'shape']] },
  scale7: { text: `A value scale of ${M.STEPS} steps, white to black.`, facts: () => [['steps', `${M.STEPS}`], ['ends', 'white and black']] },
  ground: { text: 'The ground (background) steps from white to black and back.', facts: s => [['ground step', `${M.groundAt(s)} of ${M.STEPS - 1}`]] },
  figure: { text: 'A black square. How much it stands out depends on the ground behind it.', facts: s => [['its step', `${M.FIG_STEP}`], ['steps apart', `${M.contrastOf(M.groundAt(s), M.FIG_STEP)}`]] },
  beam: { text: 'The middle of the picture, drawn as a seesaw’s pivot.', facts: () => [['level when', 'weight × distance match']] },
  left: { text: 'The left side: in the asymmetrical layout, a big, light shape near the middle.', facts: () => [['weight × distance', `${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.torque(M.ASYM.big)}`]] },
  right: { text: 'The right side: a small, dark shape far from the middle.', facts: () => [['weight × distance', `${M.ASYM.small.w} × ${M.ASYM.small.d} = ${M.torque(M.ASYM.small)}`]] },
  figure7: { text: `A standing adult figure, about ${M.HEADS} heads tall.`, facts: () => [['height', `${M.HEADS} heads`], ['eyes', 'halfway down the head']] },
  heads: { text: 'The head used as a ruler: stack heads beside the figure to check its proportions.', facts: s => [['counted', `${M.headsAt(s)} heads`]] },
};
