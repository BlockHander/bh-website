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
      case 'asch': return `阿施实验：关键试次中有 ${pc(M.ASCH.conform)} 的回答随了群体
单独作答时，错误不到 ${pc(M.ASCH.alone)}`;
      case 'attrib': return M.U(s, 'attrib') < 0.5 ? "解释他人：归于个人" : "解释自己：归于情境";
      case 'locus': { const w = M.styleW(M.clk(s, 'locus')); return w < 0.5 ? "悲观型：内部、稳定、普遍" : "乐观型：外部、不稳定、具体"; }
      case 'compare': { const w = M.compW(M.clk(s, 'compare')); return `你的薪酬 $${M.COMP.you}k
他们平均 $${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k`; }
      case 'groups': return "内群体：各不相同\n外群体：被看作千人一面";
      case 'dissonance': return M.FC.rows.map(r => `${r.name} ${r.rating > 0 ? '+' : r.rating < 0 ? '−' : ''}${Math.abs(r.rating).toFixed(2)}`).join(' · ') + "\n愉快程度，−5 到 +5";
      case 'elm': return M.U(s, 'elm') < 0.48 ? "中心路径：权衡论据\n改变持久" : "外周路径：依赖线索\n改变会消退";
      case 'milgram': { const v = M.milV(M.U(s, 'milgram')); return `${Math.round(v / M.MIL.step) * M.MIL.step} 伏
${M.MIL.n} 人中仍有 ${M.milLeft(v)} 人在服从`; }
      case 'bystander': return M.BYS.map(b => `${b.others ? `+${b.others}` : 'alone'} ${pc(b.helped)}`).join(' · ') + "\n在癫痫发作结束前提供了帮助";
      case 'polar': { const w = M.polW(M.clk(s, 'polar')); return `赞成方平均：+${M.mean(M.POL.pro.map(x => M.polAt(x, w))).toFixed(1)}
反对方平均：−${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, w)))).toFixed(1)}`; }
      case 'matrix': { const [k] = M.PD_PATH[M.pdAt(s).k], [a, b] = M.PD[k]; return `你 ${a} · 对方 ${b} 年
（虚构的刑期）`; }
      case 'iceberg': return `${M.DEF[M.defAt(s).k].name}\n${M.DEF[M.defAt(s).k].text}`;
      case 'pyramid': { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return f ? `met: ${M.MASLOW[f - 1]}` : "需要未满足"; }
      case 'triad': return "个人 ⇄ 行为 ⇄ 环境";
      case 'big5': { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => `${n[0]} ${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`).join(' · '); }
      case 'yd': { const x = M.ydX(M.clk(s, 'yd')); return `唤醒水平 ${x.toFixed(1)}（满分 10）
难题 ${pc(M.ydPerf(x, M.YD.hard))} · 易题 ${pc(M.ydPerf(x, M.YD.easy))}（占最佳水平的比例）`; }
      case 'lewin': return M.LEWIN[M.lewinAt(s).k].name;
      case 'emotion': return M.EMO[M.emoAt(s).k].name;
    }
    return '';
  },
});
