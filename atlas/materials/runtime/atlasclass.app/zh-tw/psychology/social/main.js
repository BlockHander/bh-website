// Chapter 4: social psychology and personality, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'asch': return `阿希：關鍵題中有 ${pc(M.ASCH.conform)} 的答案隨眾
單獨作答時，錯誤不到 ${pc(M.ASCH.alone)}`;
      case 'attrib': return M.U(s, 'attrib') < 0.5 ? "解釋別人：歸因於個人" : "解釋自己：歸因於情境";
      case 'locus': { const w = M.styleW(M.clk(s, 'locus')); return w < 0.5 ? "悲觀：內在、穩定、全面" : "樂觀：外在、不穩定、特定"; }
      case 'compare': { const w = M.compW(M.clk(s, 'compare')); return `你的薪水 $${M.COMP.you}k
他們平均 $${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k`; }
      case 'groups': return "內團體：各不相同\n外團體：被看成千人一面";
      case 'dissonance': return M.FC.rows.map(r => `${r.name} ${r.rating > 0 ? '+' : r.rating < 0 ? '−' : ''}${Math.abs(r.rating).toFixed(2)}`).join(' · ') + "\n愉快程度，−5 至 +5";
      case 'elm': return M.U(s, 'elm') < 0.48 ? "中央路徑：權衡論點\n改變持久" : "周邊路徑：依賴線索\n改變很快消退";
      case 'milgram': { const v = M.milV(M.U(s, 'milgram')); return `${Math.round(v / M.MIL.step) * M.MIL.step} V
${M.milLeft(v)} / ${M.MIL.n} 人仍在服從`; }
      case 'bystander': return M.BYS.map(b => `${b.others ? `+${b.others}` : 'alone'} ${pc(b.helped)}`).join(' · ') + "\n在癲癇發作結束前出手相助";
      case 'polar': { const w = M.polW(M.clk(s, 'polar')); return `贊成者平均：+${M.mean(M.POL.pro.map(x => M.polAt(x, w))).toFixed(1)}
反對者平均：−${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, w)))).toFixed(1)}`; }
      case 'matrix': { const [k] = M.PD_PATH[M.pdAt(s).k], [a, b] = M.PD[k]; return `你 ${a} · 對方 ${b} 年
（虛構的刑期）`; }
      case 'iceberg': return `${M.DEF[M.defAt(s).k].name}\n${M.DEF[M.defAt(s).k].text}`;
      case 'pyramid': { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return f ? `met: ${M.MASLOW[f - 1]}` : "需求未滿足"; }
      case 'triad': return "個人 ⇄ 行為 ⇄ 環境";
      case 'big5': { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => `${n[0]} ${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`).join(' · '); }
      case 'yd': { const x = M.ydX(M.clk(s, 'yd')); return `激發程度 ${x.toFixed(1)} / 10
困難 ${pc(M.ydPerf(x, M.YD.hard))} · 容易 ${pc(M.ydPerf(x, M.YD.easy))}（最佳表現的比例）`; }
      case 'lewin': return M.LEWIN[M.lewinAt(s).k].name;
      case 'emotion': return M.EMO[M.emoAt(s).k].name;
    }
    return '';
  },
});
