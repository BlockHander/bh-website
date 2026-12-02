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
      case 'stamp': { const st = M.stampAt(u); return `objek dibuat ${st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0)} daripada ${M.STAMP.length}
satu kelas: Player`; }
      case 'abstr': { const a = M.abstrAt(u); return `badan: ${a.body ? "formula" : `satu gelung, ${M.SUM_ADDS(M.SUM.n)} penambahan`}
sumTo(${M.SUM.n}) memulangkan ${M.SUM_T}`; }
      case 'design': { const d = M.designAt(u); return `playRound() → ${d.k >= 0 ? M.PARTS[d.k] : M.PARTS.join(', ')}`; }
      case 'impact': { const t = M.impactAt(u); if (t.k < 0) return `${M.TESTS.length} tests`; const r = M.TEST_RES[t.k]; return `percent(${r.a}, ${r.b}) memulangkan ${r.got}, dijangka ${r.e}
${r.pass ? 'pass' : 'fail'}`; }
      case 'anatomy': { const a = M.anatAt(u); return a.k === 1 ? "p.score: private, ditolak" : a.k === 2 ? `p.addPoints(${M.ANAT.add}): public
score ${a.done > 0.5 ? M.P.s + M.ANAT.add : M.P.s}` : "medan private, kaedah public"; }
      case 'ctor': { const c = M.ctorAt(u); return `score ${c.s > 0.98 ? M.P.s : 0}   lives ${c.l > 0.98 ? M.P.l : 0}
${c.ref > 0.5 ? "p merujuk Player baharu" : c.frame > 0.5 ? "pembina sedang berjalan" : "new memperuntukkan objek"}`; }
      case 'defaults': { const d = M.defaultsAt(u), f = M.LAMP[d.k.k]; return f ? `${f.t} ${f.n}: ${f.d}` : "pembina lalai"; }
      case 'ret': { const r = M.retAt(u), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return r.back > 0.5 ? `lv = ${M.LV_RET}` : t ? `level ${t.level}\n${M.LEVEL[t.line].trim()}` : M.LEVEL_CALL; }
      case 'accmut': { const a = M.accmutAt(u), t = M.amNow(a); return `score ${t.score}   lives ${t.lives}${t.s !== null ? `   s ${t.s}` : ''}`; }
      case 'prim': { const r = M.primAt(u); return `bonus ${M.PR.bonus}   pts ${r.k > 4 || (r.k === 4 && r.p > 0.4) ? 0 : r.k > 2 || (r.k === 2 && r.p > 0.7) ? M.PR.bonus : '—'}
score ${r.k > 3 || (r.k === 3 && r.p > 0.6) ? M.PR_SCORE : M.P.s}`; }
      case 'ref': { const r = M.refAt(u); return `score p ${r.k > 2 || (r.k === 2 && r.p > 0.5) ? M.REF_PRINT : M.P.s}
q → ${r.k >= 3 && r.k <= 4 ? "Player baharu" : r.k >= 1 && r.k <= 4 ? "Player p" : '—'}`; }
      case 'retref': { const r = M.retrefAt(u); return `score kapten ${r.k > 2 || (r.k === 2 && r.p > 0.5) ? M.RR_PRINT : M.RR.s}
c ${r.k >= 1 ? "→ Player yang sama" : "belum ditetapkan"}`; }
      case 'statv': { const st = M.statvAt(u); return `count ${st.k < 0 ? 0 : M.countAfter(st.k + (st.p > 0.5 ? 1 : 0))}
salinan tunggal, pada kelas`; }
      case 'statm': { const k = M.statmAt(u).k; return ["getCount(): count, dibenarkan", "reset(): score, ditolak", `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]; }
      case 'scope': { const r = M.scopeAt(u), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return t ? `${['level', 'bonus', 'k'].filter(n => t[n] !== undefined && t.line !== 8).join(', ') || "tiada pemboleh ubah setempat"} dalam skop
score ${t.score}` : M.SC_CALL; }
      case 'shadow': { const c = M.shadowAt(u), fix = page.look.fix; return `medan score ${fix && c.s > 0.98 ? M.P.s : 0}
${fix ? "this.score = score;" : "score = score;"}`; }
    }
    return '';
  },
});
export const PRACTICE = {};
