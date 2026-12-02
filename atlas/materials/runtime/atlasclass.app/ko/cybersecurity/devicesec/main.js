// Chapter 4: securing devices, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 14.2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'login': { const l = M.loginAt(t(s, 'login')), x = M.TRY0[l.k]; return `입력 “${x.p}”
해시 ${M.short(x.h, 10)} ${l.res > 0.5 ? (x.ok ? "= 저장된 값: 잠금 해제" : "≠ 저장된 값: 잠김") : 'comparing'}`; }
      case 'devices': return `컴퓨팅 기기 ${M.KINDS.length}종류
임베디드: 더 느리고, 더 싸고, 저장 공간이 최소`;
      case 'malware': { const c = t(s, 'malware'); return `웜: ${M.NPC}대 중 ${M.infected(M.WORM_AT, c)}대 감염, 클릭 없음
바이러스: ${M.NPC}대 중 ${M.infected(M.VIRUS_AT, c)}대, 파일을 연 곳에서만`; }
      case 'weak': { const w = M.weakAt(t(s, 'weak')); return `${w.k >= 0 && w.k < M.PORTS.length ? `포트 ${M.PORTS[w.k][0]} 탐색 중` : w.run ? "autorun: 악성코드 실행 중" : 'waiting'}
열린 포트: ${M.OPEN_PORTS.join(', ')}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `${M.INPUTS5[k].length}자 입력, 16진수 64자리 출력
“${M.INPUTS5[0]}”와 다른 자리 ${M.DIFF5[k].length}개`; }
      case 'collide': { const n = M.collideAt(t(s, 'collide')); return `단어 ${M.WORDS6.length}개 중 ${n}개, 출력 ${M.TOY_OUT}개
${n > M.FIRST6 ? `단어 ${M.FIRST6 + 1}번째에서 충돌` : "아직 충돌 없음"}`; }
      case 'salt': { const st = M.saltAt(t(s, 'salt')); return `${st.salted ? 'salted' : 'unsalted'}: 둘 다 “${M.PW7}” 사용
저장된 해시 ${st.salted ? 'differ' : 'identical'}`; }
      case 'onoff': { const c = t(s, 'onoff'), o = M.onoffAt(c); return `온라인: ${M.triedOnline(c)}번 시도${M.triedOnline(c) >= M.LOCK ? ", 잠김" : ''}
오프라인: ${o.off > M.HIT8 || (o.off === M.HIT8 && o.offW > 0.7) ? `추측 ${M.HIT8 + 1}번째에서 크랙됨` : "추측을 해시하는 중"}`; }
      case 'spray': return `스프레잉: 비밀번호 1개, 계정 ${M.SPRAY.users.length}개
스터핑: 기본 자격 증명 ${M.STUFF.pairs.length}쌍, 라우터 1대`;
      case 'crack': { const k = M.crackAt(t(s, 'crack')).k, b = M.BREACH10[k]; return `${b ? b.u : "솔트가 적용된 해시"}: ${b && M.look10(b.h) ? `“${M.look10(b.h)}” 찾음` : "테이블에 없음"}
솔트 없는 ${M.BREACH10.length}개 중 ${M.FOUND10.length}개 찾음`; }
      case 'factors': { const f = M.factorsAt(t(s, 'factors')); return `2개 중 ${(f.one > 0.5) + (f.two > 0.5)}개 요소 제시
${f.open > 0.5 ? "MFA 통과: 열림" : "문 닫힘"}`; }
      case 'settings': return `${M.LEN12}자, 모두 ${M.SETS[3][1]}: ${M.human(M.secs(M.SETS[3][1] ** M.LEN12))}
소문자만: ${M.human(M.secs(M.SETS[0][1] ** M.LEN12))} (초당 10^${Math.log10(M.RATE12)}회)`;
      case 'policy': return `${M.POLICIES[M.policyAt(t(s, 'policy')).k][0]} 정책
관리적 통제`;
      case 'antimal': { const a = M.antimalAt(t(s, 'antimal')), k = Math.min(a.k, M.FILES14.length); return `${M.FILES14.length}개 중 ${Math.max(0, k)}개 검사, 격리 ${M.BAD14.slice(0, Math.max(0, k)).filter(Boolean).length}
v${M.PATCH.old} ${a.hit ? 'exploited' : 'exposed'}, v${M.PATCH.fixed} 패치됨`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')), p = M.PKTS15[f.k], r = M.FW15[f.k]; return `${p[0]} ${p[1]} ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}\n${f.scan >= 1 ? `규칙 ${r + 1}: ${M.RULES15[r][0]}` : "규칙을 순서대로 확인 중"}`; }
      case 'ioc': { const k = M.iocAt(t(s, 'ioc')).k; return `지표 ${M.IOCS[k][1]}개
${M.IOCS[k][2]}에서 발견`; }
      case 'choose': return `도구에 필요한 것: 시그니처 ${M.TOOLS17.signature}, 이상 징후 ${M.TOOLS17.anomaly}
여유: ${M.DEV17.map(d => d[2]).join(' · ')}`;
      case 'authlog': { const n = M.authAt(t(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return `${M.LOG18.length}줄 중 ${n}줄
${M.kindOf(e)}`; }
    }
    return '';
  },
});
