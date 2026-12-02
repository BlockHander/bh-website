// Chapter 3: class creation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 11,
  lookKeys: ['fix'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'stamp': { const st = M.stampAt(u); return `objects made ${st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0)} of ${M.STAMP.length}\none class: Player`; }
      case 'abstr': { const a = M.abstrAt(u); return `body: ${a.body ? 'the formula' : `a loop, ${M.SUM_ADDS(M.SUM.n)} additions`}\nsumTo(${M.SUM.n}) returns ${M.SUM_T}`; }
      case 'design': { const d = M.designAt(u); return `playRound() → ${d.k >= 0 ? M.PARTS[d.k] : M.PARTS.join(', ')}`; }
      case 'impact': { const t = M.impactAt(u); if (t.k < 0) return `${M.TESTS.length} tests`; const r = M.TEST_RES[t.k]; return `percent(${r.a}, ${r.b}) returns ${r.got}, expected ${r.e}\n${r.pass ? 'pass' : 'fail'}`; }
      case 'anatomy': { const a = M.anatAt(u); return a.k === 1 ? 'p.score: private, refused' : a.k === 2 ? `p.addPoints(${M.ANAT.add}): public\nscore ${a.done > 0.5 ? M.P.s + M.ANAT.add : M.P.s}` : 'private fields, public methods'; }
      case 'ctor': { const c = M.ctorAt(u); return `score ${c.s > 0.98 ? M.P.s : 0}   lives ${c.l > 0.98 ? M.P.l : 0}\n${c.ref > 0.5 ? 'p refers to the new Player' : c.frame > 0.5 ? 'constructor running' : 'new allocates the object'}`; }
      case 'defaults': { const d = M.defaultsAt(u), f = M.LAMP[d.k.k]; return f ? `${f.t} ${f.n}: ${f.d}` : 'default constructor'; }
      case 'ret': { const r = M.retAt(u), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return r.back > 0.5 ? `lv = ${M.LV_RET}` : t ? `level ${t.level}\n${M.LEVEL[t.line].trim()}` : M.LEVEL_CALL; }
      case 'accmut': { const a = M.accmutAt(u), t = M.amNow(a); return `score ${t.score}   lives ${t.lives}${t.s !== null ? `   s ${t.s}` : ''}`; }
      case 'prim': { const r = M.primAt(u); return `bonus ${M.PR.bonus}   pts ${r.k > 4 || (r.k === 4 && r.p > 0.4) ? 0 : r.k > 2 || (r.k === 2 && r.p > 0.7) ? M.PR.bonus : '—'}\nscore ${r.k > 3 || (r.k === 3 && r.p > 0.6) ? M.PR_SCORE : M.P.s}`; }
      case 'ref': { const r = M.refAt(u); return `p’s score ${r.k > 2 || (r.k === 2 && r.p > 0.5) ? M.REF_PRINT : M.P.s}\nq → ${r.k >= 3 && r.k <= 4 ? 'the new Player' : r.k >= 1 && r.k <= 4 ? 'p’s Player' : '—'}`; }
      case 'retref': { const r = M.retrefAt(u); return `captain’s score ${r.k > 2 || (r.k === 2 && r.p > 0.5) ? M.RR_PRINT : M.RR.s}\nc ${r.k >= 1 ? '→ the same Player' : 'not yet set'}`; }
      case 'statv': { const st = M.statvAt(u); return `count ${st.k < 0 ? 0 : M.countAfter(st.k + (st.p > 0.5 ? 1 : 0))}\none copy, on the class`; }
      case 'statm': { const k = M.statmAt(u).k; return ['getCount(): count, allowed', 'reset(): score, refused', `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]; }
      case 'scope': { const r = M.scopeAt(u), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return t ? `${['level', 'bonus', 'k'].filter(n => t[n] !== undefined && t.line !== 8).join(', ') || 'no locals'} in scope\nscore ${t.score}` : M.SC_CALL; }
      case 'shadow': { const c = M.shadowAt(u), fix = page.look.fix; return `field score ${fix && c.s > 0.98 ? M.P.s : 0}\n${fix ? 'this.score = score;' : 'score = score;'}`; }
    }
    return '';
  },
});
export const PRACTICE = {};
