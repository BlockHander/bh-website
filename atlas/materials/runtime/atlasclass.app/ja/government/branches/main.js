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
        return m ? `拒否権の覆し：下院 ${h.yea} / 必要 ${M.OVR.house}　上院 ${t.yea} / 必要 ${M.OVR.senate}
${t.done && t.yea < M.OVR.senate ? "拒否権は維持される" : "点呼中"}`
          : `下院 ${h.yea}–${h.nay}（過半数 ${M.majority(M.HOUSE.seats)}）　上院 ${t.yea}–${t.nay}
上院のクローチャーには ${M.SENATE.cloture}${t.done ? `: ${t.yea >= M.SENATE.cloture ? 'invoked' : 'fails'}` : ''} が必要`;
      }
      case 'bill': return `第118議会：${M.BILLS.map(b => b.n.toLocaleString('en-US')).join(' → ')}
成立：提出法案の ${pc(M.lawShare)}`;
      case 'budget': return `2024会計年度の歳出 $${M.OUTLAYS.total} 兆
義務的経費 ${pc(M.share('mandatory'))} · 裁量的経費 ${pc(M.share('discretionary'))} · 利払い ${pc(M.share('interest'))}`;
      case 'dist': {
        const set = page.look.legal ? 1 : 0, a = M.distAt(u(s, 'dist'), set), p = a.v < 0.5 ? a.p : a.q, D = M.DISTRICTS[p];
        return set ? `${M.PLANS[p].name}
1議席あたりの有権者数 ${D.map(g => g.size).join(', ')}` : `${M.PLANS[p].name}
赤 ${M.seatsRed(p)} 議席、青 ${5 - M.seatsRed(p)}、赤の得票率は40%`;
      }
      case 'desk': { const d = M.deskAt(u(s, 'desk')); return `${M.CASES[d.k].name}
日曜日を除く ${M.DESK.days} 日以内に対応`; }
      case 'routes': return `条約：上院議員100人中 ${M.TREATY} 人の同意が必要
行政協定・大統領令：採決なし`;
      case 'pulpit': return "ゴーイング・パブリック：大統領から国民へ\n国民から議会へ";
      case 'review': { const r = M.reviewAt(u(s, 'review')), L = M.LAWS[r.k]; return `${L.name}：${L.fits ? "憲法の範囲内" : "範囲外：無効"}
Marbury v. Madison, 1803`; }
      case 'courts': return `地方裁判所 ${M.COURTS.district} → 控訴裁判所 ${M.COURTS.appeals} → 最高裁判所 1
判事 ${M.COURTS.justices} 人中 ${M.COURTS.cert} 人が審理を認め、多数決で判断する`;
      case 'tri': return "委員会 · 行政機関 · 利益団体\nそれぞれが他に必要なものを提供する";
      case 'rules': return "制定法 → 草案 → 規則案 → 意見公募 → 最終規則 → 裁判所\nLoper Bright (2024)：制定法の意味は裁判所が判断する";
      case 'checks': return "議会 · 大統領 · 裁判所 · 官僚機構\n矢印はそれぞれ抑制";
    }
    return '';
  },
});
