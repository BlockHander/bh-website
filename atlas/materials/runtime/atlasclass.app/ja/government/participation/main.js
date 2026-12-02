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
      case 'ec': { const t = M.ecTally(M.clk(s, 'ec')); return `選挙人：共和党 ${t.R}　民主党 ${t.D}　全${M.EV_TOTAL}
勝利に必要な数 ${M.EV_WIN}${t.R >= M.EV_WIN ? "   過半数に到達" : ''}`; }
      case 'steps': { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1), p = M.STEPS[k]; return `${p.yr}   ${p.k}\n${p.who}`; }
      case 'models': { const m = M.MODELS[M.modAt(M.clk(s, 'models')).k]; return `${m.k}の投票
「${m.how}」`; }
      case 'turnout': {
        if (page.lit === 'agebars') return `2024年に投票：18–24歳 ${pc(M.AGE[0][1])}　65–74歳 ${pc(M.AGE[5][1])}
全市民 ${pc(M.CPS_ALL)}`;
        const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)];
        return `${e.y} ${e.pres ? 'presidential' : 'midterm'}：${pc(e.v)}
平均は${pc(M.VEP_PRES)}と${pc(M.VEP_MID)}`;
      }
      case 'link': return `${M.LINKS.join(' · ')}
上向き：要求と投票　下向き：情報`;
      case 'realign': { const a = M.realAt(M.clk(s, 'realign')), e = M.ERAS[a.e], sd = M.SIDES[a.e]; return `${e.yr}：${e.sys}政党制
${e.a} ${sd.filter(v => v === 0).length}　${e.b} ${sd.filter(v => v === 1).length}　無所属 ${sd.filter(v => v === 2).length}`; }
      case 'smd': return `得票：${M.SMD.parties.map((p, j) => `${p} ${(100 * M.SMD_SHARE[j]).toFixed(0)}%`).join('   ')}
選挙区ごとの議席 ${M.SMD_SEATS.join('–')}　比例配分 ${M.PR_SEATS.join('–')}`;
      case 'groups': return page.lit === 'network' ? `イシュー・ネットワーク：${M.NET.length}種類の参加者
開かれていて流動的、しばしば意見が割れる` : "鉄の三角形\n委員会 · 行政機関 · 利益団体";
      case 'house': { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return `${e.y}：${pc(e.v)}が再選
平均 ${pc(M.INC_AVG)}`; }
      case 'money': return `候補者へ：1選挙あたり ≤ $${M.LIM.toCand.toLocaleString('en-US')}
スーパー PAC へ：上限なし`;
      case 'media': return page.lit === 'gate' ? `${M.MEDIA.events}件の出来事 → ${M.MEDIA.through}件の記事
アジェンダ設定` : "多くの情報源、選ばれた読者層\nエコーチェンバー";
    }
    return '';
  },
});
