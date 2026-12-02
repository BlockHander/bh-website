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
      case 'stamp': { const st = M.stampAt(u); return `已建立的物件 ${st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0)} / ${M.STAMP.length}
一個類別：Player`; }
      case 'abstr': { const a = M.abstrAt(u); return `主體：${a.body ? "公式" : `一個迴圈，${M.SUM_ADDS(M.SUM.n)} 次加法`}
sumTo(${M.SUM.n}) 回傳 ${M.SUM_T}`; }
      case 'design': { const d = M.designAt(u); return `playRound() → ${d.k >= 0 ? M.PARTS[d.k] : M.PARTS.join(', ')}`; }
      case 'impact': { const t = M.impactAt(u); if (t.k < 0) return `${M.TESTS.length} tests`; const r = M.TEST_RES[t.k]; return `percent(${r.a}, ${r.b}) 回傳 ${r.got}，預期 ${r.e}
${r.pass ? 'pass' : 'fail'}`; }
      case 'anatomy': { const a = M.anatAt(u); return a.k === 1 ? "p.score：private，被拒絕" : a.k === 2 ? `p.addPoints(${M.ANAT.add})：public
score ${a.done > 0.5 ? M.P.s + M.ANAT.add : M.P.s}` : "private 欄位，public 方法"; }
      case 'ctor': { const c = M.ctorAt(u); return `score ${c.s > 0.98 ? M.P.s : 0}   lives ${c.l > 0.98 ? M.P.l : 0}
${c.ref > 0.5 ? "p 參考新的 Player" : c.frame > 0.5 ? "建構子執行中" : "new 配置物件"}`; }
      case 'defaults': { const d = M.defaultsAt(u), f = M.LAMP[d.k.k]; return f ? `${f.t} ${f.n}: ${f.d}` : "預設建構子"; }
      case 'ret': { const r = M.retAt(u), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return r.back > 0.5 ? `lv = ${M.LV_RET}` : t ? `level ${t.level}\n${M.LEVEL[t.line].trim()}` : M.LEVEL_CALL; }
      case 'accmut': { const a = M.accmutAt(u), t = M.amNow(a); return `score ${t.score}   lives ${t.lives}${t.s !== null ? `   s ${t.s}` : ''}`; }
      case 'prim': { const r = M.primAt(u); return `bonus ${M.PR.bonus}   pts ${r.k > 4 || (r.k === 4 && r.p > 0.4) ? 0 : r.k > 2 || (r.k === 2 && r.p > 0.7) ? M.PR.bonus : '—'}
score ${r.k > 3 || (r.k === 3 && r.p > 0.6) ? M.PR_SCORE : M.P.s}`; }
      case 'ref': { const r = M.refAt(u); return `p 的 score ${r.k > 2 || (r.k === 2 && r.p > 0.5) ? M.REF_PRINT : M.P.s}
q → ${r.k >= 3 && r.k <= 4 ? "新的 Player" : r.k >= 1 && r.k <= 4 ? "p 的 Player" : '—'}`; }
      case 'retref': { const r = M.retrefAt(u); return `captain 的 score ${r.k > 2 || (r.k === 2 && r.p > 0.5) ? M.RR_PRINT : M.RR.s}
c ${r.k >= 1 ? "→ 同一個 Player" : "尚未設定"}`; }
      case 'statv': { const st = M.statvAt(u); return `count ${st.k < 0 ? 0 : M.countAfter(st.k + (st.p > 0.5 ? 1 : 0))}
類別上只有一份`; }
      case 'statm': { const k = M.statmAt(u).k; return ["getCount()：count，允許", "reset()：score，被拒絕", `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]; }
      case 'scope': { const r = M.scopeAt(u), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return t ? `作用域內有 ${['level', 'bonus', 'k'].filter(n => t[n] !== undefined && t.line !== 8).join(', ') || "沒有區域變數"}
score ${t.score}` : M.SC_CALL; }
      case 'shadow': { const c = M.shadowAt(u), fix = page.look.fix; return `欄位 score ${fix && c.s > 0.98 ? M.P.s : 0}
${fix ? "this.score = score;" : "score = score;"}`; }
    }
    return '';
  },
});
export const PRACTICE = {};
