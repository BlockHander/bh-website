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
        return m ? `推翻否決:眾議院需 ${M.OVR.house} 票中的 ${h.yea} 票   參議院需 ${M.OVR.senate} 票中的 ${t.yea} 票
${t.done && t.yea < M.OVR.senate ? "否決成立" : "正在唱名表決"}`
          : `眾議院 ${h.yea}–${h.nay}(過半數 ${M.majority(M.HOUSE.seats)})   參議院 ${t.yea}–${t.nay}
參議院終結辯論需要 ${M.SENATE.cloture}${t.done ? `: ${t.yea >= M.SENATE.cloture ? 'invoked' : 'fails'}` : ''}`;
      }
      case 'bill': return `第 118 屆國會:${M.BILLS.map(b => b.n.toLocaleString('en-US')).join(' → ')}
成為法律:提出法案的 ${pc(M.lawShare)}`;
      case 'budget': return `2024 會計年度支出 ${M.OUTLAYS.total} 兆美元
法定支出 ${pc(M.share('mandatory'))} · 裁量支出 ${pc(M.share('discretionary'))} · 利息 ${pc(M.share('interest'))}`;
      case 'dist': {
        const set = page.look.legal ? 1 : 0, a = M.distAt(u(s, 'dist'), set), p = a.v < 0.5 ? a.p : a.q, D = M.DISTRICTS[p];
        return set ? `${M.PLANS[p].name}
每個席次的選民數 ${D.map(g => g.size).join(', ')}` : `${M.PLANS[p].name}
紅方 ${M.seatsRed(p)} 席,藍方 ${5 - M.seatsRed(p)} 席,紅方得票率 40%`;
      }
      case 'desk': { const d = M.deskAt(u(s, 'desk')); return `${M.CASES[d.k].name}
${M.DESK.days} 天內需處理,不含星期日`; }
      case 'routes': return `條約:需 100 位參議員中的 ${M.TREATY} 位同意
行政協定、行政命令:無需表決`;
      case 'pulpit': return "訴諸大眾:總統對人民\n人民對國會";
      case 'review': { const r = M.reviewAt(u(s, 'review')), L = M.LAWS[r.k]; return `${L.name}:${L.fits ? "在憲法範圍內" : "超出憲法範圍:無效"}
Marbury v. Madison,1803 年`; }
      case 'courts': return `${M.COURTS.district} 個地方法院 → ${M.COURTS.appeals} 個上訴法院 → 1 個最高法院
${M.COURTS.justices} 位大法官中有 ${M.COURTS.cert} 位同意受理;由多數決定`;
      case 'tri': return "委員會 · 行政機關 · 利益團體\n各自提供其他方所需要的東西";
      case 'rules': return "法律 → 草案 → 規則草案 → 意見徵詢 → 最終規則 → 法院\nLoper Bright(2024):由法院決定法律的涵義";
      case 'checks': return "國會 · 總統 · 法院 · 官僚體系\n每個箭頭都是一種制衡";
    }
    return '';
  },
});
