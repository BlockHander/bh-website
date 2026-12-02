// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Line and shape', sub: 'the first marks an artist makes',
    body: `
      <p class="lede">A <b>line</b> is the path a moving point leaves behind.</p>
      <p>Put your pencil on the paper and move it. The point of the pencil goes for a walk. Where it has been is a line.</p>
      <p>Artists use lines to draw edges, to make shapes, and to show feelings. Every drawing starts here.</p>`,
    cam: cam('open', 32, { el: 8 }), lit: 'dot', look: {}, scene: 'open',
    fig: 'A dot goes for a walk',
  },
  {
    kicker: '1.1 · Grades K–2', title: 'Kinds of lines', sub: 'straight, curved, zigzag, wavy, spiral, broken',
    body: `
      <p class="lede">Lines can be many kinds. Here are ${M.KINDS.length}.</p>
      <ul class="rules">
        <li>A <b>straight</b> line never bends.</li>
        <li>A <b>curved</b> line bends smoothly.</li>
        <li>A <b>zigzag</b> line has sharp corners.</li>
        <li>A <b>wavy</b> line curves up and down, again and again.</li>
        <li>A <b>spiral</b> curls around a center.</li>
        <li>A <b>broken</b> line stops and starts.</li>
      </ul>
      <p>Lines can also be thick or thin, long or short. Try drawing each kind.</p>`,
    cam: cam('kinds', 36, { dx: 0.4 }), lit: 'zigzag', look: {}, scene: 'kinds',
    fig: 'Six kinds of lines',
  },
  {
    kicker: '1.2 · Grades 1–3', title: 'Lines with feeling', sub: 'the way a line goes changes how it feels',
    body: `
      <p class="lede">The way a line points can give a picture a feeling.</p>
      <p><b>Horizontal</b> lines lie down, like the ground or a calm lake. They feel calm and resting.</p>
      <p><b>Vertical</b> lines stand up, like trees and tall buildings. They feel tall and strong.</p>
      <p><b>Diagonal</b> lines lean. They look like they could tip or run, so they feel moving and busy.</p>`,
    cam: cam('feel', 36, { dy: -0.6 }), lit: 'diagonal', look: {}, scene: 'feel',
    fig: 'Horizontal, vertical, diagonal',
  },
  {
    kicker: '1.3 · Grades K–2', title: 'Lines make shapes', sub: 'a line that closes makes a shape',
    body: `
      <p class="lede">When a line comes back to where it started, it makes a <b>shape</b>.</p>
      <p>A shape is flat. It has height and width. It has an inside and an outside.</p>
      <p>Here a line closes ${M.SHAPES.length} times: a ${list(M.SHAPES.map(s => s[0]))}.</p>
      <p>A circle has no straight sides. A triangle has ${M.SHAPES[2][1]}. A square and a rectangle each have ${M.SHAPES[1][1]}.</p>`,
    cam: cam('geo', 36), lit: 'triangle', look: {}, scene: 'geo',
    fig: 'Four lines that close',
  },
  {
    kicker: '1.4 · Grades 2–4', title: 'Geometric and organic shapes', sub: 'measured shapes and free shapes',
    body: `
      <p class="lede">Shapes come in two big families.</p>
      <p><b>Geometric</b> shapes are exact and even, like a ${list(M.GEOMETRIC)}. You could make them with a ruler or a compass.</p>
      <p><b>Organic</b> shapes are free and uneven, like a ${list(M.ORGANIC)}. They are the shapes we find in nature.</p>
      <p>Many artworks use both. A city drawing may be full of geometric shapes; a garden drawing, of organic ones.</p>`,
    cam: cam('organic', 34, { dx: 0.4 }), lit: 'traced', look: {}, scene: 'organic',
    fig: 'Two families of shapes',
  },
  {
    kicker: '1.5 · Grades 3–5', title: 'Contour lines', sub: 'drawing the edge of a thing',
    body: `
      <p class="lede">A <b>contour line</b> follows the edge of a thing.</p>
      <p>To draw a contour, look at the edge of the object. Move your eye slowly along it. Let your pencil move the same way, at the same speed.</p>
      <p>Look at the object more than at the paper. The line may wobble. That is fine: a contour drawing shows how carefully you looked.</p>
      <p>Inside lines, like the fold of a sleeve, can be contours too.</p>`,
    cam: cam('contour', 30, { dx: 0.3 }), lit: 'drawing', look: {}, scene: 'contour',
    fig: 'Following the edge of a vase',
  },
];

// breakdowns, one per assembly in world.js
const kind = k => ({ text: `A ${k} line.`, facts: () => [['kind', k], ['one of', `${M.KINDS.length} kinds`]] });
export const PLATES = {
  page0: { text: 'Paper: the space a drawing happens in.', facts: () => [['shape', 'rectangle']] },
  walk: { text: 'The path the dot has taken so far.', facts: s => [['drawn', `${Math.round(M.walk(s.c) * 100)}%`]] },
  dot: { text: 'A point that moves. Where it has been is the line.', facts: () => [['makes', 'a line']] },
  page1: { text: 'Six lines, one under another.', facts: () => [['lines', `${M.KINDS.length}`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k, kind(k)])),
  horizontal: { text: 'Lying down, like the ground.', facts: () => [['feels', M.FEEL[0][1]]] },
  vertical: { text: 'Standing up, like a tree.', facts: () => [['feels', M.FEEL[1][1]]] },
  diagonal: { text: 'Leaning, as if about to tip or run.', facts: () => [['feels', M.FEEL[2][1]]] },
  page3: { text: 'Four lines that close.', facts: () => [['shapes', `${M.SHAPES.length}`]] },
  ...Object.fromEntries(M.SHAPES.map(([k, n]) => [k, { text: `A ${k}: a line that closes.`, facts: () => [['straight sides', `${n}`]] }])),
  geometric: { text: 'Exact shapes, made by measuring.', facts: () => [['examples', M.GEOMETRIC.join(', ')]] },
  organic: { text: 'Free shapes, like the ones in nature.', facts: () => [['examples', M.ORGANIC.join(', ')]] },
  traced: { text: 'The edge of an organic shape curves and bends.', facts: () => [['straight sides', '0']] },
  vase: { text: 'The thing being drawn.', facts: () => [['form', 'a solid']] },
  eye: { text: 'Look at the edge, slowly.', facts: () => [['look at', 'the object']] },
  drawing: { text: 'One line that follows the edge.', facts: s => [['traced', `${Math.round(M.contour(s.c) * 100)}%`]] },
};
