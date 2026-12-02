// Chapter 3: civil liberties and civil rights, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'bill': { const b = M.billAt(M.clk(s, 'bill')), a = M.AMEND[b.k]; return `수정헌법 제${a[0]}조: ${a[1].toLowerCase()}
${M.RATIFIED} 비준`; }
      case 'relig': { const r = M.RELIG[M.relAt(M.clk(s, 'relig')).k]; return `${r.name}, ${r.year}\n${r.out}`; }
      case 'gate': return `Tinker v. Des Moines, ${M.TINKER.year}, ${M.TINKER.vote}
완장 ${M.TINKER.n}개 중 ${M.TINKER.bands.length}개: 실질적인 방해 없음`;
      case 'tests': { const v = M.testYear(M.clk(s, 'tests')), r = M.testR(v); return `${y(v)}: ${M.testName(v)}
처벌 가능: 표현 ${M.PEGS.length}종류 중 ${M.PEGS.filter(p => p.r < r).length}종류`; }
      case 'press': { const p = M.pressPhase(M.clk(s, 'press')); return `${M.PRESS.dates[p]}\n${["타임스가 게재한다", "법원이 중단을 명령한다", `연방 대법원, ${M.PRESS.vote}: 출판 재개`][p]}`; }
      case 'guns': { const v = M.gunYear(M.clk(s, 'guns')), k = M.gunCase(v); return `${y(v)}${k ? `   ${k.name}, ${k.year}, ${k.vote}` : ''}\n${k ? k.what : "Heller 이전: 개인의 권리에 대한 연방 대법원 판결 없음"}`; }
      case 'balance': { const b = M.balAt(M.clk(s, 'balance')), k = M.BAL[b.k]; return `${k.name}, ${k.year}
${k.t}: ${k.w} 우세`; }
      case 'incorp': { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return `${y(v)}   표시된 ${M.INC.length}개 중 ${M.incCount(v)}개 편입
${l ? `최근: ${l.right}, ${l.kase} (${l.year})` : "권리 장전은 연방 정부만 구속한다"}`; }
      case 'accused': { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return `${st.at}: 수정헌법 제${st.am}조
${st.what}`; }
      case 'privacy': { const v = M.privYear(M.clk(s, 'privacy')), k = M.PRIV.filter(p => p.year <= v).at(-1); return `${y(v)}${k ? `   ${k.name}, ${k.year}` : ''}\n${k ? k.t : "Griswold 이전: 인정된 프라이버시권 없음"}`; }
      case 'brown': { const b = M.brownAt(M.clk(s, 'brown')); return b.wall < 0.5 ? `Plessy v. Ferguson, ${M.BROWN.plessy}: “분리하되 평등하다”
학교 분리 허용` : `Brown v. Board of Education, ${M.BROWN.year}, ${M.BROWN.vote}
분리된 학교는 본질적으로 불평등하다`; }
      case 'chain': { const c = M.chainAt(M.clk(s, 'chain')), e = M.CHAIN[c.k]; return `${e.move} → ${e.law}\n${e.court}`; }
      case 'long': { const v = M.longYear(M.clk(s, 'long')), e = M.LONG.filter(q => q.year <= v).at(-1); return `${y(v)}\n${e ? `최근: ${e.t}, ${e.year}` : ''}`; }
      case 'districts': { const u = M.distU(M.clk(s, 'districts')); return `${u < 0.5 ? "조밀한 선거구" : "인종을 기준으로 획정한 선거구"}: 파랑 ${pc(u < 0.5 ? M.SH_COMPACT : M.SH_SNAKE)}
주 전체: 파랑 ${pc(M.SH_ALL)} (가상)`; }
      case 'seats': { const a = M.seatsAt(M.clk(s, 'seats')); return `${a.year}\n${M.seatEra(a.year)}`; }
    }
    return '';
  },
});
