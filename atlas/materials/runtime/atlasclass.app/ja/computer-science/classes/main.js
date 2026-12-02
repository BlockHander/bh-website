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
      case 'stamp': { const st = M.stampAt(u); return `作ったオブジェクト ${st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0)} / ${M.STAMP.length}
クラスは1つ：Player`; }
      case 'abstr': { const a = M.abstrAt(u); return `本体：${a.body ? "公式" : `ループ、足し算 ${M.SUM_ADDS(M.SUM.n)} 回`}
sumTo(${M.SUM.n}) の戻り値は ${M.SUM_T}`; }
      case 'design': { const d = M.designAt(u); return `playRound() → ${d.k >= 0 ? M.PARTS[d.k] : M.PARTS.join(', ')}`; }
      case 'impact': { const t = M.impactAt(u); if (t.k < 0) return `${M.TESTS.length} tests`; const r = M.TEST_RES[t.k]; return `percent(${r.a}, ${r.b}) の戻り値は ${r.got}、期待値は ${r.e}
${r.pass ? 'pass' : 'fail'}`; }
      case 'anatomy': { const a = M.anatAt(u); return a.k === 1 ? "p.score：private なので拒否" : a.k === 2 ? `p.addPoints(${M.ANAT.add})：public
score ${a.done > 0.5 ? M.P.s + M.ANAT.add : M.P.s}` : "private なフィールドと public なメソッド"; }
      case 'ctor': { const c = M.ctorAt(u); return `score ${c.s > 0.98 ? M.P.s : 0}   lives ${c.l > 0.98 ? M.P.l : 0}
${c.ref > 0.5 ? "p は新しい Player を参照する" : c.frame > 0.5 ? "コンストラクタ実行中" : "new がオブジェクトを確保する"}`; }
      case 'defaults': { const d = M.defaultsAt(u), f = M.LAMP[d.k.k]; return f ? `${f.t} ${f.n}: ${f.d}` : "デフォルトコンストラクタ"; }
      case 'ret': { const r = M.retAt(u), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return r.back > 0.5 ? `lv = ${M.LV_RET}` : t ? `level ${t.level}\n${M.LEVEL[t.line].trim()}` : M.LEVEL_CALL; }
      case 'accmut': { const a = M.accmutAt(u), t = M.amNow(a); return `score ${t.score}   lives ${t.lives}${t.s !== null ? `   s ${t.s}` : ''}`; }
      case 'prim': { const r = M.primAt(u); return `bonus ${M.PR.bonus}   pts ${r.k > 4 || (r.k === 4 && r.p > 0.4) ? 0 : r.k > 2 || (r.k === 2 && r.p > 0.7) ? M.PR.bonus : '—'}
score ${r.k > 3 || (r.k === 3 && r.p > 0.6) ? M.PR_SCORE : M.P.s}`; }
      case 'ref': { const r = M.refAt(u); return `p の score ${r.k > 2 || (r.k === 2 && r.p > 0.5) ? M.REF_PRINT : M.P.s}
q → ${r.k >= 3 && r.k <= 4 ? "新しい Player" : r.k >= 1 && r.k <= 4 ? "p の Player" : '—'}`; }
      case 'retref': { const r = M.retrefAt(u); return `captain の score ${r.k > 2 || (r.k === 2 && r.p > 0.5) ? M.RR_PRINT : M.RR.s}
c ${r.k >= 1 ? "→ 同じ Player" : "まだ未設定"}`; }
      case 'statv': { const st = M.statvAt(u); return `count ${st.k < 0 ? 0 : M.countAfter(st.k + (st.p > 0.5 ? 1 : 0))}
コピーは1つ、クラスに属する`; }
      case 'statm': { const k = M.statmAt(u).k; return ["getCount()：count、許可", "reset()：score、拒否", `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]; }
      case 'scope': { const r = M.scopeAt(u), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return t ? `スコープ内：${['level', 'bonus', 'k'].filter(n => t[n] !== undefined && t.line !== 8).join(', ') || "ローカル変数なし"}
score ${t.score}` : M.SC_CALL; }
      case 'shadow': { const c = M.shadowAt(u), fix = page.look.fix; return `フィールド score ${fix && c.s > 0.98 ? M.P.s : 0}
${fix ? "this.score = score;" : "score = score;"}`; }
    }
    return '';
  },
});
export const PRACTICE = {};
