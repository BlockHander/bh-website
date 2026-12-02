// Chapter 2: securing spaces, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const k$ = v => `$${(v / 1000).toFixed(0)}k`;

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 7.0,
  lookKeys: ['risk', 'detect', 'quant'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'plan': { const c = t(s, 'plan'); return `t ${c.toFixed(1)}초
${M.planPhase(c)}`; }
      case 'planrisk': return M.PRISK.map(([lvl, room]) => `${room}: ${lvl}`).join('\n');
      case 'plandetect': { const c = t(s, 'plandetect'), p = M.kf(M.ADV, c), cams = M.CAMS.filter(k => M.inCam(k, p)).map(k => k[0]); return `${c >= M.T_MOTION && c < M.PLAN_FADE[1] ? "움직임 경보: 서버실" : "움직임 센서 조용함"}\n${cams.length ? `카메라에 찍힘: ${cams.join(', ')}` : "카메라에 찍히지 않음"}`; }
      case 'pressure': { const p = M.pressureAt(t(s, 'pressure')); return `전술 ${M.CUES.length}개 중 ${p.k + 1}
${M.PRESSURE[p.line][0]}`; }
      case 'foes': { const f = M.FOES[M.foesAt(t(s, 'foes')).k]; return `${f[0]}\nmotive: ${f[1]}`; }
      case 'phases': { const p = M.phasesAt(t(s, 'phases')); return `단계 ${M.PHASES.length}개 중 ${p.k + 1}
${M.PHASES[p.k][0]}`; }
      case 'triple': { const r = M.tripleAt(t(s, 'triple')); return `${r.open ? "문: 잠금장치 없음" : "문: 잠김"}\n${r.hit ? "자산 침해됨" : r.open ? "위협이 다가오는 중" : "여기로는 들어올 수 없음"}`; }
      case 'matrix': { if ((page.look.quant || 0) > 0.5) return `가장 큰 위험: 연 ${k$(M.RISKS_BY_LOSS[0].loss)}
가장 작은 위험: 연 ${k$(M.RISKS_BY_LOSS[M.RISKS.length - 1].loss)}`; const r = M.RISKS[M.matrixAt(t(s, 'matrix')).lit]; return `위험 ${r.n}: ${M.LIKE[r.l]}, 심각도 ${M.SEV[r.s]}
등급: ${r.rate}`; }
      case 'respond': { const r = M.respondAt(t(s, 'respond')); return `${M.RESPONSES[r.station]}
남은 위험 연 ${k$(Math.round(r.left / 1000) * 1000)}`; }
      case 'cia': { const c = M.CIA[M.ciaAt(t(s, 'cia')).k]; return `${c[0]}
없을 때: ${c[2]}`; }
      case 'grid': { const c = M.CONTROLS[M.gridAt(t(s, 'grid')).k]; return `${c[2]}\n${M.TYPES[c[0]]}, ${M.FUNCS[c[1]]}`; }
      case 'rings': { const r = M.ringsAt(t(s, 'rings')); return `통과한 계층 ${M.LAYERS.length}개 중 ${Math.min(r.crossed, M.STOP)}
${r.halted ? `${M.LAYERS[M.STOP]} 계층에서 저지됨` : "안쪽으로 진행 중"}`; }
      case 'door': { const d = M.doorAt(t(s, 'door')); return `${d.piggy ? 'piggybacking' : 'tailgating'}\ndoor ${d.door > 0.05 ? 'open' : 'shut'}`; }
      case 'snoop': return M.SNOOP[M.snoopAt(t(s, 'snoop')).k][0];
      case 'ports': return `threat: ${M.PORTS[M.portsAt(t(s, 'ports')).k][0]}`;
      case 'desk': { const d = M.deskAt(t(s, 'desk')); return `충족한 정책 규칙: ${M.POLICY.length}개 중 ${d.fix.filter(x => x > 0.5).length}`; }
      case 'site': { const v = M.vestAt(t(s, 'site')); return `${v.two ? "출입 통제 구역 안에 두 명" : "출입 통제 구역: 한 번에 한 명씩"}
안쪽 문 ${v.inn > 0.05 ? 'open' : 'locked'}`; }
      case 'doorlog': { const d = M.doorlogAt(t(s, 'doorlog')); return `문 열림 ${M.DOORLOG.length}회 중 ${d.n}
${M.OPEN_LIMIT}초 동안: ${M.FLAGGED.filter(i => i < d.n).length}`; }
    }
    return '';
  },
});
