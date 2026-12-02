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
        return m ? `재의결: 하원 필요 ${M.OVR.house} 중 ${h.yea}   상원 필요 ${M.OVR.senate} 중 ${t.yea}
${t.done && t.yea < M.OVR.senate ? "거부권이 유지됨" : "호명 투표가 진행 중"}`
          : `하원 ${h.yea}–${h.nay} (과반수 ${M.majority(M.HOUSE.seats)})   상원 ${t.yea}–${t.nay}
상원 토론 종결에는 ${M.SENATE.cloture}${t.done ? `: ${t.yea >= M.SENATE.cloture ? 'invoked' : 'fails'}` : ''}이(가) 필요합니다`;
      }
      case 'bill': return `제118대 의회: ${M.BILLS.map(b => b.n.toLocaleString('en-US')).join(' → ')}
발의된 법안 중 법이 된 비율: ${pc(M.lawShare)}`;
      case 'budget': return `2024 회계연도 지출 $${M.OUTLAYS.total} trillion
의무지출 ${pc(M.share('mandatory'))} · 재량지출 ${pc(M.share('discretionary'))} · 이자 ${pc(M.share('interest'))}`;
      case 'dist': {
        const set = page.look.legal ? 1 : 0, a = M.distAt(u(s, 'dist'), set), p = a.v < 0.5 ? a.p : a.q, D = M.DISTRICTS[p];
        return set ? `${M.PLANS[p].name}
의석당 유권자 ${D.map(g => g.size).join(', ')}` : `${M.PLANS[p].name}
득표율 40%가 빨강일 때 빨강 ${M.seatsRed(p)}석, 파랑 ${5 - M.seatsRed(p)}석`;
      }
      case 'desk': { const d = M.deskAt(u(s, 'desk')); return `${M.CASES[d.k].name}
일요일을 제외하고 ${M.DESK.days}일 이내에 처리`; }
      case 'routes': return `조약: 상원의원 100명 중 ${M.TREATY}명의 동의 필요
행정협정, 행정명령: 표결 없음`;
      case 'pulpit': return "대중 호소: 대통령이 국민에게\n국민이 의회에";
      case 'review': { const r = M.reviewAt(u(s, 'review')), L = M.LAWS[r.k]; return `${L.name}: ${L.fits ? "헌법의 범위 안" : "헌법의 범위 밖: 무효"}
Marbury v. Madison, 1803`; }
      case 'courts': return `지방법원 ${M.COURTS.district}개 → 항소법원 ${M.COURTS.appeals}개 → 연방대법원 1개
대법관 ${M.COURTS.justices}명 중 ${M.COURTS.cert}명이 심리를 허가하고, 다수결로 결정합니다`;
      case 'tri': return "위원회 · 행정기관 · 이익집단\n서로에게 필요한 것을 제공합니다";
      case 'rules': return "법률 → 초안 → 규칙안 → 의견 수렴 → 최종 규칙 → 법원\nLoper Bright (2024): 법률의 의미는 법원이 결정합니다";
      case 'checks': return "의회 · 대통령 · 법원 · 관료제\n각 화살표가 하나의 견제입니다";
    }
    return '';
  },
});
