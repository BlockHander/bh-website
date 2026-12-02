// Chapter 5: mental and physical health, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['ssri', 'expo'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'gas': { const t = M.gasT(M.U(s, 'gas')), p = M.phaseAt(t), r = M.gasR(t); return `${p ? p.name.toLowerCase() : "스트레스 요인 이전"}
저항 ${r > M.GAS.normal + 0.05 ? 'above' : r < M.GAS.normal - 0.05 ? 'below' : 'at'} 정상`; }
      case 'stressors': return M.LIFE.map(i => `${M.SRRS[i].ev.toLowerCase()} ${M.SRRS[i].lcu}`).join(' · ') + `
생활 변화 단위(Holmes & Rahe, 사건 ${M.SRRS_N}개)`;
      case 'coping': { const u = M.U(s, 'coping'); return `고통 최고치의 ${Math.round(100 * M.distress(u))}%
${M.copeU(u).act > 0.5 ? "대처가 효과를 내고 있다" : "스트레스 요인이 나타난다"}`; }
      case 'strengths': { const n = Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS); return `강점 ${M.N_STRENGTHS}개 중 ${n}개
덕목 ${M.VIRTUES.length}개 (VIA, 2004)`; }
      case 'bounce': return "부정적 사건 이후의 기능\n회복탄력성 · 회복 · 성장 (예시)";
      case 'shelf': { const c = M.CATS[M.catAt(s).k]; return `${c.name}\n${M.DSM.ed}, ${M.DSM.year}`; }
      case 'ds': { const st = M.stressAt(M.U(s, 'ds')); return `스트레스 ${f1(st)}   문턱 ${M.THRESH}
${M.DIATH.length}명 중 ${M.crossed(st)}명이 문턱 초과 (가상)`; }
      case 'synapse': return page.look.ssri ? "세로토닌: 재흡수 차단\n시냅스에 더 오래 머문다" : "도파민: 방출, 결합, 재흡수\n도파민 가설";
      case 'mood': return `${M.MOOD.T}개월 중 ${Math.floor(M.moodT(M.U(s, 'mood')))}개월째
예시 경과`;
      case 'anxiety': { const t = M.anxT(M.U(s, 'anxiety')); return `${Math.floor(t)}분: 회피 ${Math.round(M.escape(t))}, 머무름 ${Math.round(M.expose(t))}
가상의 평가, 0–100`; }
      case 'clusters': { const p = M.PDS[M.pdAt(s).k]; return `${p.name} 성격 장애
${M.CLUSTERS[p.c].name}: ${M.CLUSTERS[p.c].kind}`; }
      case 'talk': return `${M.talkStep(M.U(s, 'talk'))}
인간 중심 치료(Rogers)`;
      case 'abc': { const p = M.abcU(M.U(s, 'abc')); return p.d < 0.5 ? "A → 비합리적 B → C" : "D: 반박 → 합리적 B → 새로운 C"; }
      case 'outcome': { const d = M.shiftAt(M.U(s, 'outcome')); return `효과 크기 ${d.toFixed(2)}: 치료받지 않은 사람보다 ${Math.round(100 * M.cdf(d))}% 더 나음
Smith & Glass ${M.SG.year}: ${M.SG.d}, ${M.SG_PCT}%`; }
    }
    return '';
  },
});
