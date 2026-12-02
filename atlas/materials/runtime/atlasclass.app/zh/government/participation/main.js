// Chapter 5: political participation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = v => `${v.toFixed(1)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ec': { const t = M.ecTally(M.clk(s, 'ec')); return `选举人票:共和党 ${t.R}   民主党 ${t.D}   共 ${M.EV_TOTAL}
${M.EV_WIN} 票获胜${t.R >= M.EV_WIN ? "   已达到多数" : ''}`; }
      case 'steps': { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1), p = M.STEPS[k]; return `${p.yr}   ${p.k}\n${p.who}`; }
      case 'models': { const m = M.MODELS[M.modAt(M.clk(s, 'models')).k]; return `${m.k}投票
“${m.how}”`; }
      case 'turnout': {
        if (page.lit === 'agebars') return `2024 年投票率:18–24 岁 ${pc(M.AGE[0][1])}   65–74 岁 ${pc(M.AGE[5][1])}
全体公民 ${pc(M.CPS_ALL)}`;
        const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)];
        return `${e.y} ${e.pres ? 'presidential' : 'midterm'}:${pc(e.v)}
平均 ${pc(M.VEP_PRES)} 和 ${pc(M.VEP_MID)}`;
      }
      case 'link': return `${M.LINKS.join(' · ')}
向上:诉求和选票   向下:信息`;
      case 'realign': { const a = M.realAt(M.clk(s, 'realign')), e = M.ERAS[a.e], sd = M.SIDES[a.e]; return `${e.yr}:${e.sys}党制
${e.a} ${sd.filter(v => v === 0).length}   ${e.b} ${sd.filter(v => v === 1).length}   无党派 ${sd.filter(v => v === 2).length}`; }
      case 'smd': return `得票:${M.SMD.parties.map((p, j) => `${p} ${(100 * M.SMD_SHARE[j]).toFixed(0)}%`).join('   ')}
按选区得席 ${M.SMD_SEATS.join('–')}   按比例得席 ${M.PR_SEATS.join('–')}`;
      case 'groups': return page.lit === 'network' ? `议题网络:${M.NET.length} 类参与者
开放、多变,常有分歧` : "铁三角\n委员会 · 行政机构 · 利益集团";
      case 'house': { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return `${e.y}:${pc(e.v)} 连任
平均 ${pc(M.INC_AVG)}`; }
      case 'money': return `向候选人捐款,每次选举 ≤ $${M.LIM.toCand.toLocaleString('en-US')}
向超级 PAC:不设上限`;
      case 'media': return page.lit === 'gate' ? `${M.MEDIA.events} 个事件 → ${M.MEDIA.through} 条报道
议程设置` : "来源众多,受众经过选择\n回音室";
    }
    return '';
  },
});
