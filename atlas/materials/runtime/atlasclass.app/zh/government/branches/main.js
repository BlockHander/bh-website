// Chapter 2: interactions among the branches of government, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${(100 * x).toFixed(1)}%`;
const u = (s, k) => M.uOf(s, k);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['ovr', 'legal', 'chk'],
  buildWorld, clock0: 9,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ch': {
        const m = page.look.ovr ? 1 : 0, h = M.tally(0, m, u(s, 'ch')), t = M.tally(1, m, u(s, 'ch'));
        return m ? `推翻否决:众议院需 ${h.yea} / ${M.OVR.house}   参议院需 ${t.yea} / ${M.OVR.senate}
${t.done && t.yea < M.OVR.senate ? "否决成立" : "正在点名表决"}`
          : `众议院 ${h.yea}–${h.nay}(多数 ${M.majority(M.HOUSE.seats)})   参议院 ${t.yea}–${t.nay}
参议院终止辩论需要 ${M.SENATE.cloture}${t.done ? `: ${t.yea >= M.SENATE.cloture ? 'invoked' : 'fails'}` : ''}`;
      }
      case 'bill': return `第 118 届国会:${M.BILLS.map(b => b.n.toLocaleString('en-US')).join(' → ')}
成为法律:提出的法案中的 ${pc(M.lawShare)}`;
      case 'budget': return `2024 财年支出 $${M.OUTLAYS.total} 万亿
强制性 ${pc(M.share('mandatory'))} · 自由裁量 ${pc(M.share('discretionary'))} · 利息 ${pc(M.share('interest'))}`;
      case 'dist': {
        const set = page.look.legal ? 1 : 0, a = M.distAt(u(s, 'dist'), set), p = a.v < 0.5 ? a.p : a.q, D = M.DISTRICTS[p];
        return set ? `${M.PLANS[p].name}
每个席位对应选民 ${D.map(g => g.size).join(', ')}` : `${M.PLANS[p].name}
红方 ${M.seatsRed(p)} 个席位,蓝方 ${5 - M.seatsRed(p)} 个,红方得票占 40%`;
      }
      case 'desk': { const d = M.deskAt(u(s, 'desk')); return `${M.CASES[d.k].name}
${M.DESK.days} 天内须作出决定,星期日除外`; }
      case 'routes': return `条约:须经 100 名参议员中的 ${M.TREATY} 名同意
行政协定、行政命令:无需投票`;
      case 'pulpit': return "诉诸公众:总统面向人民\n人民再向国会施压";
      case 'review': { const r = M.reviewAt(u(s, 'review')), L = M.LAWS[r.k]; return `${L.name}:${L.fits ? "符合宪法" : "超出宪法:无效"}
Marbury v. Madison,1803 年`; }
      case 'courts': return `${M.COURTS.district} 个地区法院 → ${M.COURTS.appeals} 个上诉法院 → 1 个最高法院
${M.COURTS.justices} 名大法官中有 ${M.COURTS.cert} 名同意受理;由多数裁决`;
      case 'tri': return "委员会 · 行政机构 · 利益集团\n各方提供他方所需";
      case 'rules': return "法律 → 草案 → 拟议规则 → 公众意见 → 最终规则 → 法院\nLoper Bright(2024):由法院裁定法律条文的含义";
      case 'checks': return "国会 · 总统 · 法院 · 官僚机构\n每个箭头都是一种制衡";
    }
    return '';
  },
});
