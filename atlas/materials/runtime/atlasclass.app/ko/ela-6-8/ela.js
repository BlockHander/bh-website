// The English 6–8 kit, shared by every chapter (at runtime ../ela.js), over English literature's kit (../text.js, which
// tools/build.mjs copies in): passages are leaves of paper whose bars are their real lines, people are paper pawns, and
// words, sentences, ideas and parts of an essay are paper tiles. Plus a travelling link (an arrow along an arc) for a
// reason, a clue or a trait that carries from one thing to another, and red and blue for words in labels.
import { part, box, arrow, setArrow, liveTube, V } from './engine/parts.js';
import { arcAt } from './text.js';
export { smooth, ends, lerp, mark, live, swarm, pawns, pawn, TOKEN, block, place, slab, fader, setFade, arcAt, leaf } from './text.js';

export const TAU = 2 * Math.PI;
export const red = t => `<span style="color: var(--red)">${t}</span>`;
export const blue = t => `<span style="color: var(--blue)">${t}</span>`;
// words printed on a tile: dark, so they read on a red or blue one
export const ink = t => `<span style="color: var(--strong)">${t}</span>`;

// a word or an idea as a tile: a flat paper slab standing up (facing +z), w wide; its words are an HTML label
export const tile = (parent, w, pos, { pal = 'paper', tone = 'mid', name, h = 0.9, d = 0.3, ex } = {}) =>
  part(parent, box(w, h, d, 0.06), { pal, tone, name, pos, ex });
// a tile that update moves and colours itself (the explode spring leaves it alone)
export function mover(parent, w, { pal = 'paper', tone = 'mid', name, h = 0.9, d = 0.3 } = {}) {
  const m = part(parent, box(w, h, d, 0.06), { pal, tone, name }); m.userData.home = null; return m;
}

// a travelling link: a tube along an arc from A to B (lifted h at its middle, brought forward fz) with an arrowhead at
// its tip; set(A, B, h, fz, u) draws the first u of it
const T1 = V(), T2 = V(), T3 = V();
export function link(parent, name, { r = 0.05, n = 40, pal = 'red' } = {}) {
  const geo = liveTube(n, r, 8), trail = part(parent, geo, { pal, tone: 'hi', name }); trail.userData.home = null;
  const head = arrow(parent, pal, { r: r * 0.9, head: 0.42, headR: 0.18, name });
  const pts = Array.from({ length: n + 1 }, () => V());
  return {
    set(A, B, h, fz, u) {
      trail.visible = u > 0.01;
      if (!trail.visible) { head.visible = false; return; }
      for (let i = 0; i <= n; i++) arcAt(A, B, h, fz, u * i / n, pts[i]);
      geo.update(pts);
      arcAt(A, B, h, fz, Math.max(u - 0.03, 0), T1); arcAt(A, B, h, fz, u, T2);
      setArrow(head, T2, T3.subVectors(T2, T1).normalize().multiplyScalar(0.42));
    },
  };
}
export { V };
