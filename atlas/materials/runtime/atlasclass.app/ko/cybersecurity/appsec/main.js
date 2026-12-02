// Chapter 5: securing applications and data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const rowsN = n => (n === 1 ? "1개 행" : `${n} rows`);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 18.6,
  lookKeys: ['sym'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sqli': { const q = M.sqliAt(t(s, 'sqli')); return `입력 “${q.input}”
${q.out > 0.5 ? `${M.USERS.length}개 중 ${rowsN(q.rows.length)}개 반환` : "쿼리 실행 중"}`; }
      case 'files': { const f = M.filesAt(t(s, 'files')); return `sam은 ${f.admin ? "관리자" : "일반 사용자"}
접근 가능한 파일: ${M.FILES.length}개 중 ${M.reach(f.admin).filter(Boolean).length}개`; }
      case 'xss': { const x = M.xssAt(t(s, 'xss')); return `${x.stored ? "저장형(Type II)" : "반사형(Type I)"}
스크립트를 실행한 브라우저: ${x.stored ? M.XSS_VICTIMS.stored : M.XSS_VICTIMS.reflected}개 중 ${x.run.filter(r => r > 0.5).length}개`; }
      case 'buf': { const b = M.bufAt(t(s, 'buf')); return `버퍼 ${M.BUF.size}바이트, 입력 ${b.shown.length}
${b.shown.length > M.BUF.size ? `오버플로: 끝을 ${b.shown.length - M.BUF.size}바이트 넘어감` : "범위 이내"}`; }
      case 'trav': { const v = M.travAt(t(s, 'trav')); return `요청: ${v.bad ? M.REQ_BAD : M.REQ_OK}
해석 결과: ${v.path[v.path.length - 1]}`; }
      case 'cia': return "기밀성 · 무결성 · 가용성\n데이터 공격으로 입을 수 있는 피해";
      case 'states': return M.STATES.map(r => r[0]).join(' → ') + "\n데이터는 사용하려면 암호화되지 않은 상태여야 함";
      case 'labels': return `${M.FIELDS.length}개 필드: ${M.KINDS.map(k => `${M.FIELDS.filter(f => f[1] === k).length} ${k}`).join(', ')}
각각 고유한 법이나 표준의 적용을 받음`;
      case 'models': { const m = M.modelsAt(t(s, 'models')), [p, o] = M.REQS[m.j], w = M.REQ_OUT[m.j]; return `${M.clock(m.h)} · ${M.PEOPLE[p][0]} → ${M.OBJECTS[o][0]}\n${w ? `${w}에 의해 거부됨` : 'allowed'}`; }
      case 'blp': { const b = M.blpAt(t(s, 'blp')); return `주체: ${M.LEVELS[M.SUBJ]}
${b.op[0]} ${M.LEVELS[b.op[1]]}: ${b.ok ? 'allowed' : 'refused'}`; }
      case 'perms': { const p = M.permsAt(t(s, 'perms'), page.look.sym > 0.5); return `${p.cmd}\n${M.rwx(p.mode)} = ${M.octal(p.mode)}`; }
      case 'aes': return `AES: ${M.AES.block}바이트(${M.AES.block * 8}비트) 블록
${M.AES.len}바이트 → 블록 ${M.AES.blocks}개, 패딩 ${M.AES.pad}`;
      case 'pair': return "암호화: 수신자의 공개 키\n복호화: 수신자의 개인 키";
      case 'keys': { const n = M.keysAt(t(s, 'keys')).n; return `${n}비트 키: 키 ${M.keyspace(n)}개
평균 추측 횟수 ${M.avgGuess(n)}`; }
      case 'san': { const k = M.sanAt(t(s, 'san')).k; return `“${M.SAN_IN[k]}” → “${M.SAN_OUT[k]}”
${M.SAN_IN[k].length - M.SAN_OUT[k].length}자 제거`; }
      case 'honey': return `${M.ACCESS.length}건의 접근이 기록됨
경보: ${M.ALERT_AT + 1}번째 줄, 허니팟`;
      case 'hash': return `기록 ${M.H_BEFORE.slice(0, 10)}…
현재      ${M.H_AFTER.slice(0, 10)}…`;
      case 'logs': { const n = Math.min(M.LOG.length, Math.floor(M.logsAt(t(s, 'logs')).scan)); return `${M.LOG.length}줄 중 ${n}줄 검사
${M.LOG_TAGS.slice(0, n).filter(Boolean).length}줄 표시`; }
    }
    return '';
  },
});
