// Chapter 5: impact of computing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 8.2,
  lookKeys: ['sym', 'ca'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pk': { const p = M.pkAt(M.U(s, 'pk')), locked = p.shut > 0.5 && p.reveal < 0.5;
        return `${locked ? 'encrypted' : p.reveal >= 0.5 ? 'decrypted' : 'plaintext'}: ${locked ? M.MSG.cipher : M.MSG.plain}\n${page.look.sym ? "공유 키 하나 또는 키 쌍" : page.look.ca ? "인증 기관이 인증한 공개키" : "잠금: 공개키   열기: 개인 키"}`; }
      case 'fx': { const u = M.U(s, 'fx'), shown = M.EFFECTS.filter(e => M.fxAt(u, e.ring) > 0.5);
        return `영향이 ${M.EFFECTS.length}개 중 ${shown.length}개에 닿음
이로움 ${shown.filter(e => e.kind === 'good').length}   해로움 ${shown.filter(e => e.kind === 'bad').length}   둘 다 ${shown.filter(e => e.kind === 'both').length}`; }
      case 'spread': return `사용자 ${M.USERS}명 중 ${M.sharedAt(M.U(s, 'spread'))}명
각자 ${M.SHARE.fan}명과 공유`;
      case 'divide': { const d = M.divideAt(M.U(s, 'divide')); return M.PLACES.map((p, i) => `${p.name} ${i === 2 ? d.valleyOn : p.on}/${p.homes}`).join('   ') + "\n온라인 가정"; }
      case 'bias': return `학습 데이터: A ${M.TRAIN.a}, B ${M.TRAIN.b}
정답: A ${M.TEST.a}/${M.TEST.n}   B ${M.TEST.b}/${M.TEST.n}`;
      case 'crowd': return `보고 ${M.CROWD_TOTAL}건 중 ${M.crowdCount(M.U(s, 'crowd'))}건
자원봉사자 ${M.CROWD.devices}명 × ${M.CROWD.each}`;
      case 'ip': return `복사본 ${M.COPIES}   출처 표기 ${M.stripAt(M.U(s, 'ip')) > 0.5 ? M.COPIES - 1 : M.COPIES}
${M.stripAt(M.U(s, 'ip')) > 0.5 ? `복사본 ${M.PLAGIARIZED + 1}: 표절` : "모두 출처 표기함"}`;
      case 'lic': return `${M.licAt(M.U(s, 'lic')).build}번 활용됨
공유 · 수정 · 자유롭게 읽기`;
      case 'mon': { const t = Math.min(M.MON.shown, Math.floor(M.U(s, 'mon') * M.RUN.mon / M.MON.every)); return `측정 ${t}회
시간당 ${M.PER_HOUR.toLocaleString('en-US')}회`; }
      case 'pii': { const c = M.clueCount(M.U(s, 'pii')); return `데이터 ${M.CLUES.length}개 중 ${c}개
일치하는 사람 ${M.TOWN}명 중 ${M.LEFT[c]}명`; }
      case 'auth': { const a = M.authAt(M.U(s, 'auth')); return a.ownOn ? `소유자: 인증 ${M.LAYERS.length}단계 중 ${Math.min(M.LAYERS.length, Math.floor(a.own))}단계 통과` : `공격자: 인증 ${M.LAYERS.length}단계 중 ${a.att >= 1 ? 1 : 0}단계 통과
훔친 비밀번호만 있음`; }
      case 'mal': { const n = M.infectedAt(M.U(s, 'mal')).filter(Boolean).length; return `감염된 프로그램 ${M.PROGS.length}개 중 ${n}개`; }
      case 'net': return `액세스 포인트 “${M.NET.name}”: 불량
패킷을 읽고 바꿈`;
    }
    return '';
  },
});
export const PRACTICE = {};
