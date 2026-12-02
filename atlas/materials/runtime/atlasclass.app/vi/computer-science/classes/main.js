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
      case 'stamp': { const st = M.stampAt(u); return `đã tạo ${st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0)} đối tượng trên ${M.STAMP.length}
một lớp: Player`; }
      case 'abstr': { const a = M.abstrAt(u); return `thân: ${a.body ? "công thức" : `một vòng lặp, ${M.SUM_ADDS(M.SUM.n)} phép cộng`}
sumTo(${M.SUM.n}) trả về ${M.SUM_T}`; }
      case 'design': { const d = M.designAt(u); return `playRound() → ${d.k >= 0 ? M.PARTS[d.k] : M.PARTS.join(', ')}`; }
      case 'impact': { const t = M.impactAt(u); if (t.k < 0) return `${M.TESTS.length} tests`; const r = M.TEST_RES[t.k]; return `percent(${r.a}, ${r.b}) trả về ${r.got}, mong đợi ${r.e}
${r.pass ? 'pass' : 'fail'}`; }
      case 'anatomy': { const a = M.anatAt(u); return a.k === 1 ? "p.score: private, bị từ chối" : a.k === 2 ? `p.addPoints(${M.ANAT.add}): public
score ${a.done > 0.5 ? M.P.s + M.ANAT.add : M.P.s}` : "trường private, phương thức public"; }
      case 'ctor': { const c = M.ctorAt(u); return `score ${c.s > 0.98 ? M.P.s : 0}   lives ${c.l > 0.98 ? M.P.l : 0}
${c.ref > 0.5 ? "p tham chiếu tới Player mới" : c.frame > 0.5 ? "hàm khởi tạo đang chạy" : "new cấp phát đối tượng"}`; }
      case 'defaults': { const d = M.defaultsAt(u), f = M.LAMP[d.k.k]; return f ? `${f.t} ${f.n}: ${f.d}` : "hàm khởi tạo mặc định"; }
      case 'ret': { const r = M.retAt(u), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return r.back > 0.5 ? `lv = ${M.LV_RET}` : t ? `level ${t.level}\n${M.LEVEL[t.line].trim()}` : M.LEVEL_CALL; }
      case 'accmut': { const a = M.accmutAt(u), t = M.amNow(a); return `score ${t.score}   lives ${t.lives}${t.s !== null ? `   s ${t.s}` : ''}`; }
      case 'prim': { const r = M.primAt(u); return `bonus ${M.PR.bonus}   pts ${r.k > 4 || (r.k === 4 && r.p > 0.4) ? 0 : r.k > 2 || (r.k === 2 && r.p > 0.7) ? M.PR.bonus : '—'}
score ${r.k > 3 || (r.k === 3 && r.p > 0.6) ? M.PR_SCORE : M.P.s}`; }
      case 'ref': { const r = M.refAt(u); return `score của p ${r.k > 2 || (r.k === 2 && r.p > 0.5) ? M.REF_PRINT : M.P.s}
q → ${r.k >= 3 && r.k <= 4 ? "Player mới" : r.k >= 1 && r.k <= 4 ? "Player của p" : '—'}`; }
      case 'retref': { const r = M.retrefAt(u); return `score của captain ${r.k > 2 || (r.k === 2 && r.p > 0.5) ? M.RR_PRINT : M.RR.s}
c ${r.k >= 1 ? "→ cùng một Player" : "chưa được đặt"}`; }
      case 'statv': { const st = M.statvAt(u); return `count ${st.k < 0 ? 0 : M.countAfter(st.k + (st.p > 0.5 ? 1 : 0))}
một bản sao, thuộc về lớp`; }
      case 'statm': { const k = M.statmAt(u).k; return ["getCount(): count, được phép", "reset(): score, bị từ chối", `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]; }
      case 'scope': { const r = M.scopeAt(u), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return t ? `${['level', 'bonus', 'k'].filter(n => t[n] !== undefined && t.line !== 8).join(', ') || "không có biến cục bộ"} trong phạm vi
score ${t.score}` : M.SC_CALL; }
      case 'shadow': { const c = M.shadowAt(u), fix = page.look.fix; return `trường score ${fix && c.s > 0.98 ? M.P.s : 0}
${fix ? "this.score = score;" : "score = score;"}`; }
    }
    return '';
  },
});
export const PRACTICE = {};
