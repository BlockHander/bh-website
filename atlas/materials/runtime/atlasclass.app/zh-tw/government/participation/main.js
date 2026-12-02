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
      case 'ec': { const t = M.ecTally(M.clk(s, 'ec')); return `選舉人票:共和黨 ${t.R}   民主黨 ${t.D}   共 ${M.EV_TOTAL}
獲勝需 ${M.EV_WIN}${t.R >= M.EV_WIN ? "   已達多數" : ''}`; }
      case 'steps': { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1), p = M.STEPS[k]; return `${p.yr}   ${p.k}\n${p.who}`; }
      case 'models': { const m = M.MODELS[M.modAt(M.clk(s, 'models')).k]; return `${m.k}投票
「${m.how}」`; }
      case 'turnout': {
        if (page.lit === 'agebars') return `2024 年投票率:18–24 歲 ${pc(M.AGE[0][1])}   65–74 歲 ${pc(M.AGE[5][1])}
全體公民 ${pc(M.CPS_ALL)}`;
        const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)];
        return `${e.y} ${e.pres ? 'presidential' : 'midterm'}:${pc(e.v)}
平均 ${pc(M.VEP_PRES)} 與 ${pc(M.VEP_MID)}`;
      }
      case 'link': return `${M.LINKS.join(' · ')}
上行:訴求與選票   下行:資訊`;
      case 'realign': { const a = M.realAt(M.clk(s, 'realign')), e = M.ERAS[a.e], sd = M.SIDES[a.e]; return `${e.yr}:${e.sys}政黨制度
${e.a} ${sd.filter(v => v === 0).length}   ${e.b} ${sd.filter(v => v === 1).length}   無黨籍 ${sd.filter(v => v === 2).length}`; }
      case 'smd': return `得票:${M.SMD.parties.map((p, j) => `${p} ${(100 * M.SMD_SHARE[j]).toFixed(0)}%`).join('   ')}
依選區分配席次 ${M.SMD_SEATS.join('–')}   依比例分配 ${M.PR_SEATS.join('–')}`;
      case 'groups': return page.lit === 'network' ? `議題網絡:${M.NET.length} 類參與者
開放、多變,常有分歧` : "鐵三角\n委員會 · 行政機關 · 利益團體";
      case 'house': { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return `${e.y}:${pc(e.v)} 連任
平均 ${pc(M.INC_AVG)}`; }
      case 'money': return `捐給候選人:每次選舉 ≤ $${M.LIM.toCand.toLocaleString('en-US')}
捐給超級政治行動委員會:無上限`;
      case 'media': return page.lit === 'gate' ? `${M.MEDIA.events} 件事件 → ${M.MEDIA.through} 則報導
議程設定` : "來源眾多,受眾經過挑選\n同溫層";
    }
    return '';
  },
});
