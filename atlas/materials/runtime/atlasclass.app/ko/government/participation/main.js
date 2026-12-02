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
      case 'ec': { const t = M.ecTally(M.clk(s, 'ec')); return `선거인단: 공화 ${t.R}   민주 ${t.D}   총 ${M.EV_TOTAL}명
${M.EV_WIN} 승리${t.R >= M.EV_WIN ? "   과반 달성" : ''}`; }
      case 'steps': { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1), p = M.STEPS[k]; return `${p.yr}   ${p.k}\n${p.who}`; }
      case 'models': { const m = M.MODELS[M.modAt(M.clk(s, 'models')).k]; return `${m.k} 투표
“${m.how}”`; }
      case 'turnout': {
        if (page.lit === 'agebars') return `2024년 투표율: 18–24세 ${pc(M.AGE[0][1])}   65–74세 ${pc(M.AGE[5][1])}
전체 시민 ${pc(M.CPS_ALL)}`;
        const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)];
        return `${e.y} ${e.pres ? 'presidential' : 'midterm'}: ${pc(e.v)}
평균 ${pc(M.VEP_PRES)}, ${pc(M.VEP_MID)}`;
      }
      case 'link': return `${M.LINKS.join(' · ')}
위로: 요구와 표   아래로: 정보`;
      case 'realign': { const a = M.realAt(M.clk(s, 'realign')), e = M.ERAS[a.e], sd = M.SIDES[a.e]; return `${e.yr}: ${e.sys}당 체제
${e.a} ${sd.filter(v => v === 0).length}   ${e.b} ${sd.filter(v => v === 1).length}   무소속 ${sd.filter(v => v === 2).length}`; }
      case 'smd': return `득표: ${M.SMD.parties.map((p, j) => `${p} ${(100 * M.SMD_SHARE[j]).toFixed(0)}%`).join('   ')}
선거구별 의석 ${M.SMD_SEATS.join('–')}   비례 의석 ${M.PR_SEATS.join('–')}`;
      case 'groups': return page.lit === 'network' ? `이슈 네트워크: ${M.NET.length}가지 유형의 참여자
개방적이고, 유동적이며, 흔히 분열됨` : "철의 삼각형\n위원회 · 행정기관 · 이익집단";
      case 'house': { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return `${e.y}: ${pc(e.v)} 재선
평균 ${pc(M.INC_AVG)}`; }
      case 'money': return `후보자에게 선거당 ≤ $${M.LIM.toCand.toLocaleString('en-US')}
슈퍼 PAC에는 한도 없음`;
      case 'media': return page.lit === 'gate' ? `사건 ${M.MEDIA.events}건 → 기사 ${M.MEDIA.through}건
의제 설정` : "다양한 출처, 선택된 청중\n반향실";
    }
    return '';
  },
});
