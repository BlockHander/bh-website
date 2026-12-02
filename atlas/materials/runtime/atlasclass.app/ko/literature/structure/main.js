// Chapter 3: plot and structure, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = n => n.toLocaleString('en-US');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['reveal', 'irony'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'curve': { const k = M.curveAt(M.U(s, 'curve')); return k ? `${M.OED.length}개 장면 중 ${k}번째: ${M.OED[k - 1].name}
${k > M.CLIMAX ? "절정 뒤: 긴장이 떨어짐" : "긴장이 오름"}` : "Oedipus the King"; }
      case 'chain': { const p = M.chainP(M.U(s, 'chain')), k = Math.min(Math.round(p), M.NECK.length - 1); return `${M.NECK.length}개 사건 중 ${k + 1}번째: ${M.NECK[k].name}
각각 바로 앞의 것이 원인`; }
      case 'expo': return `문단 ${M.HOUR.paras.length}개
1번째에 심고 ${M.HOUR.end + 1}번째에서 회수`;
      case 'conflict': return "외적: 남자들 대 여자들\n내적: 법 대 동정";
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "쪽의 순서: I, II, III\nII부는 회상" : "이야기의 순서: II, I, III\nIII은 한순간에 일어남";
      case 'pace': return `${n0(M.OWL_WORDS)}단어 중 ${n0(M.OWL[2].words)}단어
추락의 순간에`;
      case 'doors': return "문 두 개, 하나가 열림\n이야기는 우리가 보기 전에 끝남";
      case 'fold': return "1–8행: 절망\n9행 “Yet”: 9–14행, 기쁨";
      case 'contrast': return `대조(antithesis): 균형 잡힌 쌍 ${M.TWO.length}개
역설: “${M.OXY[M.oxyAt(s).k].join(' ')}”`;
      case 'pattern': return `그녀가 지는 비유 ${M.S130.length}개
그다음 “And yet”`;
      case 'lines': { const r = M.linesU(M.U(s, 'lines')); return `${r.line + 1}행: “${M.stopOf(M.FROST[r.line])}”로 끝남
${M.FROST.length}행에 마침표 ${M.FROST.filter(M.FULL).length}개`; }
      case 'sonnet': return `닫힌 형식: ${M.SON73.length}행, 4 + 4 + 4 + 2
열린 형식: ${M.WHIT.length}행, 정해진 틀 없음`;
    }
    return '';
  },
});
