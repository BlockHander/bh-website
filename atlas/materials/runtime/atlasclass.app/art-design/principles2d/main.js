// Chapter 2: principles of 2-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return M.openW(M.U(s, 'open')) > 0.5 ? 'arranged: one focal point, a rhythm, a hierarchy\nthe same six shapes' : 'scattered: no focal point, no grouping\nthe same six shapes';
      case 'unity': { const k = M.uniK(M.U(s, 'unity')); return `${k} of ${M.UNI_N} tiles varied\n${M.uniZone(k)} (illustrative)`; }
      case 'sym': return `symmetrical: mirrored across the axis\nradial: ${M.RADIAL.n} repeats, ${M.RAD_STEP}° apart`;
      case 'beam': { const d = M.balD(M.U(s, 'beam')); return `left ${M.BAL_BIG} × ${M.BAL.bd} = ${M.BAL_ML} · right ${M.BAL_SMALL} × ${d.toFixed(1)} = ${M.balMR(d).toFixed(1)}\n${M.balSay(d)} (weight counted by area)`; }
      case 'emph': { const m = M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k]; return `emphasis by ${m.name}\n${m.how}`; }
      case 'contrast': { const a = M.cycle(s, 'contrast', M.CONTRASTS.length), c = M.CONTRASTS[a.k], k = M.contrastK(a.u); return `contrast of ${c.name}: ${k < 0.5 ? 'low' : 'high'}\n${k < 0.5 ? c.low : c.high}`; }
      case 'pattern': return M.patSay(M.U(s, 'pattern'));
      case 'rhythm': return M.RHYTHMS.map(r => `${r.name}: ${r.how}`).join('\n');
      case 'move': return `the eye ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`;
      case 'scale': return `${M.headsAt(M.U(s, 'scale')).toFixed(1)} heads tall\n${M.FORMATS.map(f => `${f.name} ${f.h} × ${f.w} in`).join(' · ')} · viewer ${M.VIEWER} in`;
      case 'fg': return `reversible: the ${M.fgSide(M.U(s, 'fg'))} half reads as figure\nstable · reversible · ambiguous`;
      case 'juxt': return `${pc(M.juxW(M.U(s, 'juxt')))} scattered\nconnection: one red line through both works`;
      case 'hier': { const u = M.U(s, 'hier'), l = M.hierLevel(u); return M.hierW(u) < 0.5 ? 'nine equal blocks: no hierarchy' : l < 0 ? `${M.LEVELS.length} levels` : `level ${l + 1}, ${M.LEVELS[l].name}: ${M.LEVELS[l].by}`; }
      case 'group': { const p = M.grpPhase(M.U(s, 'group')); return `${p}\n${M.GRP_SAY[p]}`; }
      case 'closure': return `dashes cover ${pc(M.cloCover(M.U(s, 'closure')))} of the circle\nthe eye closes the gaps and follows the line`;
      case 'rowd': { const p = M.PORTS[M.cycle(s, 'rowd', M.PORTS.length).k]; return `portfolio ${p.key} (hypothetical): row D score ${M.rowD(p.levels)}\n${[4, 3, 2, 1].map(l => `${M.count(p.levels, l)} ${M.SKILL[l]}`).join(' · ')}`; }
    }
    return '';
  },
});
