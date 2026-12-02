// Chapter 1 of AP Networking: managing my connections, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const r0 = Math.round;

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 6.4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'device': { const d = M.deviceAt(t(s, 'device')); return `확인 중: ${d.checking ? M.GAUGES0[d.look] : '—'}
RAM ${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * d.fix)}%`; }
      case 'process': { const p = M.processAt(t(s, 'process')); return `단계: ${M.STEPS[p.at]}
메모 ${M.NOTES.length}개 중 ${Math.min(p.notes, M.NOTES.length)}개`; }
      case 'ai': { const a = M.aiAt(t(s, 'ai')); return a.ok > 0.5 ? `여유 저장 공간 ${r0(M.AFTER_PCT)}%
직접 확인함` : `여유 저장 공간 ${r0(M.FREE_PCT)}%
${a.ai > 0.5 ? "AI 제안" : "진단 정보 읽는 중"}`; }
      case 'taskmgr': { const k = M.taskAt(t(s, 'taskmgr')); return `CPU ${r0(k.cpu)}%   RAM ${r0(k.ram)}%
${M.HIGH[0]}–${M.HIGH[1]}% 이상으로 높음`; }
      case 'meters': { const m = M.metersAt(t(s, 'meters')); return `여유 저장 공간 ${r0(m.free)}%
Wi-Fi ${m.d.toFixed(1)} m에서 4칸 중 ${m.bars}칸`; }
      case 'join': { const j = M.joinAt(t(s, 'join')); return `Wi-Fi ${j.on > 0.5 ? 'on' : 'off'}\n${j.verify > 0.5 ? "HomeNet에 연결됨: 확인 완료" : j.wrong > 0.5 ? "비밀번호 오류" : j.pick > 0.5 ? "비밀번호 입력 중" : "연결되지 않음"}`; }
      case 'share': { const n = M.shareAt(t(s, 'share')).n; return `활성 기기 ${r0(n)}대
내 노트북 ≈ ${M.LINK} Mbps 중 ${r0(M.LINK / n)} Mbps`; }
      case 'attack': { const a = M.attackAt(t(s, 'attack')); return `${a.take > 0.5 ? "데이터 복사되어 나감" : a.link > 0.5 ? "무단 접근" : "기기 안전"}\n${a.spread > 0.99 ? "악성코드가 기기 2대로 퍼짐" : a.mal > 0.99 ? "악성코드 실행 중" : ''}`; }
      case 'controls': return M.controlsAt(t(s, 'controls')).walls > 0.5 ? "통제 적용\n위협 차단됨" : "통제 없음\n위협이 기기에 도달";
      case 'pw': { const p = M.PWS[M.pwAt(t(s, 'pw')).k]; return `문자 ${M.poolOf(p)}종, 길이 ${p.length}
최악의 경우 ${M.span(M.worst(p))}`; }
      case 'lock': { const l = M.lockAt(t(s, 'lock')); return `잘못된 시도 ${M.LOCK.after}회 중 ${l.tried}회
${l.locked ? `${M.LOCK.minutes}분 동안 잠김` : "시도에 열려 있음"}`; }
      case 'reuse': return M.reuseAt(t(s, 'reuse')).unique ? "비밀번호가 모두 다름\n유출은 계정 하나에서 멈춤" : "어디서나 같은 비밀번호\n유출로 세 계정이 모두 열림";
      case 'wpa': { const k = M.wpaAt(t(s, 'wpa')).k; return `보안 모드: ${M.MODES[k][0]}
가로챈 데이터 ${M.MODES[k][1] ? 'unreadable' : 'readable'}`; }
    }
    return '';
  },
});
