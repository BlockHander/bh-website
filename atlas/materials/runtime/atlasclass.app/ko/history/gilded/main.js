// Chapter 6 of US history: the Gilded Age (Period 6, 1865–1898), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pct = x => `${Math.round(x * 100)}%`, k = n => M.thousands(n);
const yr = y => `${Math.floor(y + 1e-3)}`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['west'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, still: reduced }),
  readout(s, page) {
    const T = key => M.T(s, key);
    switch (page.scene) {
      case 'rail': { const y = M.railYear(T('rail')); return `${yr(y)} · 철도 약 ${k(Math.round(M.trackAt(y) / 1000) * 1000)}마일`; }
      case 'west': { const y = M.railYear(T('rail')); return `${yr(y)} · 철도 ${k(Math.round(M.trackAt(y) / 1000) * 1000)}마일
북쪽 철도 종점으로 가는 소떼 · 광산과 붐타운`; }
      case 'bison': { const y = M.bisonYear(T('bison')), d = M.dawesYear(T('bison')), L = LIVE.bison ? LIVE.bison() : null;
        const herd = y < 1830 ? "30–60백만 (추정)" : y >= M.BISON.y1 ? `약 1,000 (${M.BISON.y1} 조사)` : "감소 중(집계 안 됨)";
        return `들소, ${yr(y)}: ${herd}
분할, ${yr(d)}: 보호구역 중 아직 인디언이 보유한 땅 ${pct(M.dawesKeep(T('bison')))}${L ? ` (구획 ${L.total}개 중 ${L.left}개)` : ''}`; }
      case 'south': { const u = M.cropU(T('south')); const st = u < 0.28 ? "목화 재배" : u < 0.5 ? `수확: 면화 ${M.CROP.bales}베일` : u < 0.65 ? `지주에게 ${M.CROP.bales * M.CROP.owner}베일(절반)` : u < 0.86 ? `담보 대금으로 상인에게 ${M.CROP.lien}베일` : "남는 것 없음: 빚이 이월됨";
        return `${st}
루이지애나: 흑인 유권자 ${k(M.LA_REG[0][1])} (${M.LA_REG[0][0]}) → ${k(M.LA_REG[1][1])} (${M.LA_REG[1][0]})`; }
      case 'steel': return `${M.bessStep(T('steel'))}
미국 철강: ${(M.STEEL[0][1] / 1e6).toFixed(2)} → ${(M.STEEL[3][1] / 1e6).toFixed(2)}백만 톤, ${M.STEEL[0][0]}–${M.STEEL[3][0]}`;
      case 'trust': { const y = M.stdYear(T('trust')); return `${yr(y)}: 스탠더드 오일이 미국 석유의 약 ${pct(M.stdShare(y))}를 정제
카네기: 광석에서 철도까지 한 소유주`; }
      case 'labor': { const y = M.laborYear(T('labor')), st = M.latest(M.STRIKES, y); return `${yr(y)}${st && y < st.y + 2.2 ? ` · ${st.name}: ${st.why}\n${st.end}` : ''}`; }
      case 'immig': { const d = Math.min(4, Math.floor(M.immD(T('immig')))); return `${M.DECADES[d]}: 이민자 ${k(M.IMM.total[d])}
구 ${k(M.oldN(d))} · 신 ${k(M.newN(d))}`; }
      case 'chinese': { const d = M.chnDecade(T('chinese')); return `${M.CHN_DEC[d]}: 중국에서 ${k(M.CHN[d])} · 일본에서 ${k(M.JPN[d])}
배척법 ${M.EXCL.y}, 헐 하우스 ${M.HULL}`; }
      case 'city': return `${M.cityStep(T('city'))}
대학생: ${k(M.COLLEGE[0][1])} (${M.COLLEGE[0][0]}) → ${k(M.COLLEGE[1][1])} (${M.COLLEGE[1][0]})`;
      case 'tenement': return `거주자: ${M.tenN(T('tenement'))} (${M.TEN.floors}개 층 × ${M.TEN.apts}가구)
리스, ${M.RIIS.y}: 뉴욕 시민의 4분의 3이 공동주택에 삽니다`;
      case 'world': { const y = M.govYear(T('world')), e = M.latest(M.GOV, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      case 'vote': { const v = LIVE.vote ? LIVE.vote() : { ev: { B: 0, M: 0 }, oz: 0 }; return `선거인단 표: 브라이언 ${Math.round(v.ev.B)} · 매킨리 ${Math.round(v.ev.M)} (당선 기준 224)
금 1온스 대 은 ${v.oz}온스: ${Math.round(M.MARKET_RATIO)} 근처에서 균형, ${M.MINT_RATIO}이 아님`; }
      case 'time': { const y = M.tlYear(T('time')), e = M.latest(M.EVENTS, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      default: return '';
    }
  },
});
