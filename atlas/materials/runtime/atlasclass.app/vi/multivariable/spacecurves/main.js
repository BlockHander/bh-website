// Chapter 2: curves in space, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const v3 = (a, n = 2) => `⟨${a.map(x => f(x, n)).join(', ')}⟩`;
const step = (u, list) => list[Math.min(Math.floor(u * list.length), list.length - 1)];

// every scene's state at this moment; each runs its own loop, closing on itself
export function stateOf(clock, reduced) {
  const lp = k => reduced ? 0.3 : M.loop(clock, M.RUNS[k]);
  return {
    helix: reduced ? 1.4 * Math.PI : M.T1 * M.sweep(clock, M.RUNS.helix),
    tangent: reduced ? M.HS[2] : step(lp('tangent'), M.HS),
    arc: reduced ? 8 : step(lp('arc'), M.CHORD_NS),
    curv: M.T1 * (reduced ? 0.3 : 0.08 + 0.84 * M.sweep(clock, M.RUNS.curv)),
    frame: M.T1 * (reduced ? 0.4 : 0.08 + 0.84 * M.sweep(clock, M.RUNS.frame)),
    motion: M.TLAND * (reduced ? 0.3 : lp('motion')),
  };
}

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: stateOf,
  readout(s, page) {
    switch (page.scene) {
      case 'tangent': return `h ${s.tangent}   cát tuyến ${v3(M.secant(M.TS, s.tangent))}
r′(π/3) ${v3(M.R1(M.TS))}`;
      case 'arc': return `${s.arc} dây cung ${M.chordLen(s.arc).toFixed(4)}
một vòng ${M.TURN.toFixed(4)}`;
      case 'curv': return `t ${f(s.curv)}   κ ${f(M.KAPPA, 4)}
bán kính ${f(M.RHO, 4)}`;
      case 'frame': { const t = s.frame; return `t ${f(t)}   T ${v3(M.Tv(t))}
B ${v3(M.Bv(t))}`; }
      case 'motion': { const t = s.motion; return `t ${f(t)} s   tốc độ ${f(M.len(M.PV(t)))} m/s
r ${v3(M.P(t))} m`; }
    }
    const t = s.helix;
    return `t ${f(t)}   tốc độ ${f(M.SPEED, 3)}
r ${v3(M.R(t))}`;
  },
});
