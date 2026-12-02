// Chapter 3: civil liberties and civil rights, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'bill': { const b = M.billAt(M.clk(s, 'bill')), a = M.AMEND[b.k]; return `第 ${a[0]} 修正案:${a[1].toLowerCase()}
${M.RATIFIED} 年批准`; }
      case 'relig': { const r = M.RELIG[M.relAt(M.clk(s, 'relig')).k]; return `${r.name}, ${r.year}\n${r.out}`; }
      case 'gate': return `Tinker v. Des Moines,${M.TINKER.year},${M.TINKER.vote}
臂章 ${M.TINKER.bands.length}/${M.TINKER.n}:沒有實質干擾`;
      case 'tests': { const v = M.testYear(M.clk(s, 'tests')), r = M.testR(v); return `${y(v)}:${M.testName(v)}
可處罰:${M.PEGS.length} 種言論中的 ${M.PEGS.filter(p => p.r < r).length} 種`; }
      case 'press': { const p = M.pressPhase(M.clk(s, 'press')); return `${M.PRESS.dates[p]}\n${["《紐約時報》刊出", "法院命令停止", `最高法院,${M.PRESS.vote}:恢復刊登`][p]}`; }
      case 'guns': { const v = M.gunYear(M.clk(s, 'guns')), k = M.gunCase(v); return `${y(v)}${k ? `   ${k.name}, ${k.year}, ${k.vote}` : ''}\n${k ? k.what : "在 Heller 案之前:最高法院沒有就個人權利作出裁決"}`; }
      case 'balance': { const b = M.balAt(M.clk(s, 'balance')), k = M.BAL[b.k]; return `${k.name},${k.year}
${k.t}:${k.w} 勝出`; }
      case 'incorp': { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return `${y(v)}   已納入適用 ${M.incCount(v)}/${M.INC.length} 項(顯示中)
${l ? `最新:${l.right},${l.kase}(${l.year})` : "《權利法案》只約束聯邦政府"}`; }
      case 'accused': { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return `${st.at}:第 ${st.am} 修正案
${st.what}`; }
      case 'privacy': { const v = M.privYear(M.clk(s, 'privacy')), k = M.PRIV.filter(p => p.year <= v).at(-1); return `${y(v)}${k ? `   ${k.name}, ${k.year}` : ''}\n${k ? k.t : "在 Griswold 案之前:沒有被承認的隱私權"}`; }
      case 'brown': { const b = M.brownAt(M.clk(s, 'brown')); return b.wall < 0.5 ? `Plessy v. Ferguson,${M.BROWN.plessy}:「隔離但平等」
允許學校實行種族隔離` : `Brown v. Board of Education,${M.BROWN.year},${M.BROWN.vote}
隔離的學校本質上就是不平等`; }
      case 'chain': { const c = M.chainAt(M.clk(s, 'chain')), e = M.CHAIN[c.k]; return `${e.move} → ${e.law}\n${e.court}`; }
      case 'long': { const v = M.longYear(M.clk(s, 'long')), e = M.LONG.filter(q => q.year <= v).at(-1); return `${y(v)}\n${e ? `最新:${e.t},${e.year}` : ''}`; }
      case 'districts': { const u = M.distU(M.clk(s, 'districts')); return `${u < 0.5 ? "緊湊的選區" : "依種族劃分的選區"}:${pc(u < 0.5 ? M.SH_COMPACT : M.SH_SNAKE)} 為藍
全州:${pc(M.SH_ALL)} 為藍(假設)`; }
      case 'seats': { const a = M.seatsAt(M.clk(s, 'seats')); return `${a.year}\n${M.seatEra(a.year)}`; }
    }
    return '';
  },
});
