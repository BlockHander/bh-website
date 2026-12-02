// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const f = (x, n = 1) => x.toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const glass = { text: 'A sheet of glass between you and the world. Trace what you see on it, and you have a drawing in perspective.', facts: () => [['eye to glass', `${M.D} ft`], ['eye height', `${M.EYE} ft`]] };
const eye = { text: 'One eye, held still. Perspective drawing assumes you look from one fixed point.', facts: () => [['height', `${M.EYE} ft`]] };

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Drawing space', sub: 'making a flat page look deep',
    body: `
      <p class="lede">A drawing is flat, but the world is deep. Artists use a handful of tricks to make the eye believe in space.</p>
      <p>The oldest way to see how it works: stand still and look through a window at a box. Trace the box on the glass. Each corner lands where the line from it to your eye crosses the glass. The glass is called the <b>picture plane</b>.</p>
      <p>In the figure the box slides from ${M.NEAR} to ${M.FAR} feet behind the glass. Its traced drawing shrinks from ${f(M.BOX * M.scaleAt(-M.NEAR), 2)} to ${f(M.BOX * M.scaleAt(-M.FAR), 2)} feet wide, though the box never changes size.</p>
      <p>Italian artists of the 1400s worked out these rules, called <b>linear perspective</b>. This chapter covers the simpler cues first, then one- and two-point perspective, then the effect of air.</p>`,
    cam: cam('open', 46, { dy: 3.6, az: 38, el: 14 }), lit: 'drawing', look: {}, scene: 'open',
    fig: 'Tracing a box on the picture plane',
  },
  {
    kicker: '3.1', title: 'Overlap, size and placement', sub: 'three cues that need no rulers',
    body: `
      <p class="lede">Three posts, each ${M.POST} feet tall, stand ${M.POSTS.join(', ')} feet behind the glass. On the glass they come out very differently:</p>
      ${tbl(['distance', 'drawn height'], M.POSTS.map(d => [`${d} ft`, `${f(M.drawnHeight(d), 2)} ft`]))}
      <ul class="rules"><li><b>Size:</b> farther things are drawn smaller.</li><li><b>Placement:</b> farther things (below eye level) are drawn higher on the page, closer to the horizon.</li><li><b>Overlap:</b> a nearer thing covers part of a farther one. It is the strongest cue of all.</li></ul>
      <p>Use all three together, and even a quick sketch of a crowd or a forest looks deep. <b>Scale</b> follows from this: a person drawn next to a tiny house looks like a giant, unless the house is placed far back.</p>`,
    cam: cam('cues', 46, { dy: 3.6, az: 40, el: 12 }), lit: 'drawn', look: {}, scene: 'cues',
    fig: 'Three posts traced on the glass',
  },
  {
    kicker: '3.2', title: 'One-point perspective', sub: 'one vanishing point on the horizon',
    body: `
      <p class="lede">The <b>horizon line</b> is your eye level, drawn across the picture. A <b>vanishing point</b> on it is where parallel lines going straight away from you seem to meet, like railroad tracks.</p>
      <p>In <b>one-point perspective</b> the box’s front faces you squarely, so it is drawn as a true square. Its depth edges, called <b>orthogonals</b>, all run to one vanishing point.</p>
      <ul class="rules"><li>Below the horizon you see the box’s top.</li><li>Above the horizon you see its bottom.</li><li>Crossing the horizon you see neither.</li></ul>
      <p>Use it for scenes viewed head-on: a hallway, a road, a room.</p>`,
    cam: cam('one', 46, { dy: 3 }), lit: 'vp1', look: {}, scene: 'one',
    fig: 'A box in one-point perspective',
  },
  {
    kicker: '3.3', title: 'Two-point perspective', sub: 'a corner toward you, two vanishing points',
    body: `
      <p class="lede">Turn the box so that a corner points at you, and its two sets of side edges both run away. Now there are <b>two vanishing points</b>, both on the horizon line.</p>
      <p>Start with the nearest vertical edge. From its top and bottom, draw guide lines to each vanishing point. Choose where the two sides end, draw their vertical edges, then join the back corners to the opposite vanishing points.</p>
      <p>Vertical edges stay vertical. As the box rises in the figure, you see its top while it is below eye level, then its bottom once it is above.</p>
      <p>Use it for buildings on a street corner. Keep the vanishing points far apart, or boxes look stretched.</p>`,
    cam: cam('two', 54, { dy: 3 }), lit: 'vp2', look: {}, scene: 'two',
    fig: 'A box in two-point perspective',
  },
  {
    kicker: '3.4', title: 'Atmospheric perspective', sub: 'air makes far things pale and blue',
    body: `
      <p class="lede">Air is not perfectly clear. The more of it between you and a thing, the more it changes how that thing looks.</p>
      <ul class="rules"><li>Far things are <b>lighter</b> in value and have <b>less contrast</b>.</li><li>Far things look <b>bluer</b>.</li><li>Far things show <b>less detail</b> and softer edges.</li></ul>
      <p>The figure draws ${M.RIDGES} ridges, nearest to farthest at ${M.INK.map(x => `${Math.round(x * 100)}%`).join(', ')} strength. The same tree pales as it walks back.</p>
      <p>Painters call it <b>aerial perspective</b> too. Look at any photo of mountains: the far ranges fade toward the color of the sky.</p>`,
    cam: cam('air', 56, { dy: 4, el: 8 }), lit: 'tree', look: {}, scene: 'air',
    fig: 'Ridges paler with distance',
  },
];

export const PLATES = {
  glass_0: glass, eye_0: eye, glass_40: glass, eye_40: eye,
  box0: { text: `A box ${M.BOX} feet on each side. It never changes size.`, facts: s => [['behind the glass', `${f(M.boxDepth(s))} ft`]] },
  rays: { text: 'Lines from each corner of the box to the eye.', facts: () => [['rays', '8, one per corner']] },
  drawing: { text: 'The traced box: where each ray crosses the glass.', facts: s => [['drawn width', `${f(M.BOX * M.scaleAt(-M.boxDepth(s)), 2)} ft`]] },
  posts: { text: `Two posts, each ${M.POST} feet tall.`, facts: () => M.POSTS.slice(0, 2).map(d => [`${d} ft back`, `drawn ${f(M.drawnHeight(d), 2)} ft`]) },
  walkerPost: { text: 'The same post, walking away from the glass and back.', facts: s => [['distance', `${f(M.walker(s))} ft`], ['drawn height', `${f(M.drawnHeight(M.walker(s)), 2)} ft`]] },
  rays1: { text: 'Rays from the moving post’s top and foot to the eye. As it walks away they close together.', facts: () => [['to', 'the eye']] },
  drawn: { text: 'The posts as drawn on the glass: farther ones smaller, higher, and overlapped by nearer ones.', facts: () => M.POSTS.map(d => [`${d} ft back`, `${f(M.drawnHeight(d), 2)} ft tall`]) },
  horizon1: { text: 'The horizon line: eye level.', facts: () => [['always', 'at the viewer’s eye height']] },
  vp1: { text: 'The single vanishing point.', facts: () => [['on', 'the horizon line']] },
  box1: { text: 'A box with its front facing the viewer.', facts: s => { const y = M.box1(s).y; return [['you see its', y + 3.2 < 0 ? 'top' : y > 0 ? 'bottom' : 'front only']]; } },
  orth1: { text: 'Orthogonals: guide lines from the front corners to the vanishing point.', facts: () => [['meet at', 'the vanishing point']] },
  horizon2: { text: 'The horizon line, with both vanishing points on it.', facts: () => [['vanishing points', '2']] },
  vp2: { text: 'Two vanishing points, one at each end of the horizon.', facts: () => [['left edges go to', 'the left point'], ['right edges go to', 'the right point']] },
  box2: { text: 'A box with its nearest corner toward the viewer.', facts: s => [['you see its', M.seen(M.box2y(s))]] },
  guides2: { text: 'Guide lines from the nearest edge to the vanishing points.', facts: () => [['lines', '4']] },
  ridges: { text: 'Four ridges, each farther than the last.', facts: () => M.INK.map((x, i) => [`ridge ${i + 1}`, `${Math.round(x * 100)}%`]) },
  tree: { text: 'One tree, paler as it moves back.', facts: s => [['strength', `${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`]] },
};
