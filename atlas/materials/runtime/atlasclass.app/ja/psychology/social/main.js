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
      case 'asch': return `アッシュ: 重要試行で集団に合わせた回答は${pc(M.ASCH.conform)}
単独では誤答は${pc(M.ASCH.alone)}未満`;
      case 'attrib': return M.U(s, 'attrib') < 0.5 ? "他人を説明する: 人" : "自分を説明する: 状況";
      case 'locus': { const w = M.styleW(M.clk(s, 'locus')); return w < 0.5 ? "悲観的: 内的、安定的、全般的" : "楽観的: 外的、不安定、特定的"; }
      case 'compare': { const w = M.compW(M.clk(s, 'compare')); return `あなたの給与 $${M.COMP.you}k
相手の給与 平均 $${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k`; }
      case 'groups': return "内集団: さまざま\n外集団: みな同じに見える";
      case 'dissonance': return M.FC.rows.map(r => `${r.name} ${r.rating > 0 ? '+' : r.rating < 0 ? '−' : ''}${Math.abs(r.rating).toFixed(2)}`).join(' · ') + "\n面白さ、−5から+5";
      case 'elm': return M.U(s, 'elm') < 0.48 ? "中心的ルート: 論拠を吟味\n変化は持続する" : "周辺的ルート: 手がかり\n変化は薄れる";
      case 'milgram': { const v = M.milV(M.U(s, 'milgram')); return `${Math.round(v / M.MIL.step) * M.MIL.step} V
${M.MIL.n}人中${M.milLeft(v)}人がまだ服従`; }
      case 'bystander': return M.BYS.map(b => `${b.others ? `+${b.others}` : 'alone'} ${pc(b.helped)}`).join(' · ') + "\n発作が終わる前に助けた";
      case 'polar': { const w = M.polW(M.clk(s, 'polar')); return `賛成側の平均: +${M.mean(M.POL.pro.map(x => M.polAt(x, w))).toFixed(1)}
反対側の平均: −${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, w)))).toFixed(1)}`; }
      case 'matrix': { const [k] = M.PD_PATH[M.pdAt(s).k], [a, b] = M.PD[k]; return `あなた ${a} · 相手 ${b} 年
(仮の刑期)`; }
      case 'iceberg': return `${M.DEF[M.defAt(s).k].name}\n${M.DEF[M.defAt(s).k].text}`;
      case 'pyramid': { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return f ? `met: ${M.MASLOW[f - 1]}` : "満たされていない欲求"; }
      case 'triad': return "人 ⇄ 行動 ⇄ 環境";
      case 'big5': { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => `${n[0]} ${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`).join(' · '); }
      case 'yd': { const x = M.ydX(M.clk(s, 'yd')); return `覚醒 ${x.toFixed(1)} / 10
難 ${pc(M.ydPerf(x, M.YD.hard))} · 易 ${pc(M.ydPerf(x, M.YD.easy))} / 最高`; }
      case 'lewin': return M.LEWIN[M.lewinAt(s).k].name;
      case 'emotion': return M.EMO[M.emoAt(s).k].name;
    }
    return '';
  },
});
