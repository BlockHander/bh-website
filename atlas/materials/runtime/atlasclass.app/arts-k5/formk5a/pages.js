// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Form, space and texture', sub: 'shapes that take up room, and how things feel',
    body: `
      <p class="lede">A shape is flat. A <b>form</b> takes up space.</p>
      <p>Watch the circle. It grows thick and round and becomes a <b>sphere</b>, like a ball. The square grows into a <b>cube</b>, like a block.</p>
      <p>In this chapter: forms, sculpture, the space around things, how to show near and far on flat paper, and texture, the way a surface feels.</p>`,
    cam: cam('open', 30, { el: 8 }), lit: 'sphere0', look: {}, scene: 'open',
    fig: 'From shape to form',
  },
  {
    kicker: '3.1 · Grades K–2', title: 'Shape and form', sub: 'flat, or taking up space',
    body: `
      <p class="lede">A <b>shape</b> has ${M.SHAPE_DIMS} dimensions: height and width. A <b>form</b> has ${M.FORM_DIMS}: height, width and <b>depth</b>.</p>
      <p>You can draw a shape on paper. You can hold a form in your hand and turn it around.</p>
      <p>Each flat shape at the top matches a form below it: ${list(M.PAIRS.map(([s, f]) => `${s} and ${f}`))}.</p>
      <p>Look at a cone from the side and you see a triangle. Look at a can from the side and you see a rectangle.</p>`,
    cam: cam('pairs', 34, { dy: 0.2 }), lit: 'cube', look: {}, scene: 'pairs',
    fig: 'Shapes and their forms',
  },
  {
    kicker: '3.2 · Grades 1–3', title: 'Sculpture', sub: 'art made of forms',
    body: `
      <p class="lede">A <b>sculpture</b> is art made of forms. It can be carved, built, or shaped from clay.</p>
      <p>A sculpture <b>in the round</b> stands free. You can walk all the way around it, and it looks different from every side. This one stacks a ${list(M.ROUND)}.</p>
      <p>A <b>relief</b> sticks out from a flat background, like the picture on a coin. You see it mostly from the front.</p>`,
    cam: cam('sculpt', 32, { dy: -0.3 }), lit: 'round', look: {}, scene: 'sculpt',
    fig: 'In the round, and in relief',
  },
  {
    kicker: '3.3 · Grades 2–4', title: 'Positive and negative space', sub: 'the shape, and the space around it',
    body: `
      <p class="lede"><b>Positive space</b> is the shape or object itself. <b>Negative space</b> is the space around it and between its parts.</p>
      <p>Here a star is cut from a card. The star is the positive space. The hole it leaves, with the card around it, is the negative space.</p>
      <p>Artists look at both. Sometimes the space between things makes a shape of its own, like the gap between a cup and its handle.</p>`,
    cam: cam('space', 30, { dx: 0.4 }), lit: 'positive', look: {}, scene: 'space',
    fig: 'A star and the hole it leaves',
  },
  {
    kicker: '3.4 · Grades 3–5', title: 'Showing space on flat paper', sub: 'overlap, size and placement',
    body: `
      <p class="lede">Paper is flat, but a picture can look deep. Artists use ${M.CUES.length} tricks.</p>
      <ul class="rules">
        <li><b>Overlap:</b> a thing in front hides part of a thing behind it.</li>
        <li><b>Size:</b> far things are drawn smaller.</li>
        <li><b>Placement:</b> far things are drawn higher on the page, closer to the horizon line.</li>
      </ul>
      <p>Watch the red tree go back. It gets smaller and higher, and the far tree overlaps it.</p>`,
    cam: cam('depth', 32), lit: 'moving', look: {}, scene: 'depth',
    fig: 'A tree going back',
  },
  {
    kicker: '3.5 · Grades K–5', title: 'Texture', sub: 'how a surface feels, or looks like it feels',
    body: `
      <p class="lede"><b>Texture</b> is how a surface feels: bumpy, smooth, rough, soft.</p>
      <p><b>Actual texture</b> is real. You can feel it with your fingers, like tree bark, a sponge or a sculpture’s bumps.</p>
      <p><b>Implied texture</b> is drawn or painted. It only looks rough or furry. Touch it, and the paper is smooth.</p>
      <p>Here two tiles have actual texture. The third has lines drawn on it: implied texture.</p>`,
    cam: cam('texture', 33, { dy: -0.2, el: 14 }), lit: 'touch', look: {}, scene: 'texture',
    fig: 'Actual and implied texture',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sphere0: { text: 'A circle with depth added: a sphere.', facts: s => [['depth', M.depth(s.c) < 0.5 ? 'little' : 'full'], ['dimensions', M.depth(s.c) < 0.5 ? `${M.SHAPE_DIMS}` : `${M.FORM_DIMS}`]] },
  cube0: { text: 'A square with depth added: a cube.', facts: () => [['faces', '6']] },
  ...Object.fromEntries(M.PAIRS.flatMap(([s, f]) => [
    [s, { text: `A ${s}: flat.`, facts: () => [['dimensions', `${M.SHAPE_DIMS}`], ['form', f]] }],
    [f, { text: `A ${f}: it takes up space.`, facts: () => [['dimensions', `${M.FORM_DIMS}`], ['shape', s]] }]])),
  round: { text: 'Free-standing: walk around it.', facts: () => [['forms', M.ROUND.join(', ')]] },
  relief: { text: 'Forms raised from a flat panel.', facts: () => [['seen from', 'the front']] },
  positive: { text: 'The star itself.', facts: () => [['space', 'positive']] },
  negative: { text: 'The hole and the card around it.', facts: () => [['space', 'negative']] },
  picture: { text: 'A flat sheet that shows near and far.', facts: () => [['tricks', M.CUES.join(', ')]] },
  trees: { text: 'Near is big and low; far is small and high.', facts: () => [['far size', `${Math.round(M.FAR_SCALE * 100)}% of near`]] },
  moving: { text: 'The same tree, moving back.', facts: s => [['now', M.away(s.c) > 0.5 ? 'far' : 'near']] },
  bumpy: { text: 'Bumps you can feel.', facts: () => [['texture', 'actual'], ['bumps across', `${M.BUMPS}`]] },
  ridged: { text: 'Ridges you can feel.', facts: () => [['texture', 'actual']] },
  drawn: { text: 'Lines that only look rough.', facts: () => [['texture', 'implied']] },
  touch: { text: 'A fingertip moving over the bumps.', facts: () => [['feels', 'bumpy']] },
};
