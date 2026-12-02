// Chapter 1: biological bases of behavior, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mv = v => `${v < 0 ? '−' : v > 0 ? '+' : ''}${Math.abs(Math.round(v))} mV`;
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['cut'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'neuron': { const t = Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span); return `${t.toFixed(1)} ms: ${mv(M.vAt(t))}
역치 ${mv(M.AP.thresh)} · 휴지 ${mv(M.AP.rest)}`; }
      case 'twins': return `공유하는 유전자: 일란성 100%, 이란성 50%, 입양 0%
가상의 상관계수`;
      case 'select': { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return `${k - 1}세대: ${M.SEL.row} 중 ${M.SELN[k - 1]}이(가) 형질 보유 (${pc(M.SELP[k - 1])})
가상 상황: 보유자는 자손을 두 배 남긴다`; }
      case 'tree': { const l = M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k]; return M.pathTo(l).map(k => M.NS[k].name).join(' → '); }
      case 'heart': { const u = M.U(s, 'heart'); return `분당 ${Math.round(M.hrAt(u))}회
${M.hrPhase(u)} (가상)`; }
      case 'synapse': return M.synStep(M.U(s, 'synapse'));
      case 'drugs': return "작용제: 모방 · 길항제: 차단\n재흡수 억제제: 틈에 머물게 함";
      case 'hormones': { const g = M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k]; return `${g.name} → ${g.hormone}
호르몬: 느리고, 넓게 퍼지고, 오래 지속`; }
      case 'brain': { const cut = (page.look.cut || 0) > 0.5, a = cut ? M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k] : M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k]; return `${a.name}\n${a.does}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return `뇌량 ${p.cut ? 'cut' : 'intact'}
${p.cut ? `아무 말도 못 함; 왼손이 ${M.WORD}을(를) 찾아냄` : `“${M.WORD}”라고 말함`}`; }
      case 'circadian': { const h = M.hourAt(M.U(s, 'circadian')); return `${M.clockStr(h)}
각성 ${pc(M.alertAt(h))} · 멜라토닌 ${pc(M.melAt(h))} (예시)`; }
      case 'hypno': { const h = M.nightH(M.U(s, 'hypno')), k = M.stageAt(h); return `${Math.floor(h)}시간 ${String(Math.floor((h % 1) * 60)).padStart(2, '0')}분: ${M.EEG[k].name}
${M.EEG[k].wave}`; }
      case 'thresh': { const u = M.U(s, 'thresh'), x = M.threshX(u), w = M.weberW(u); return `강도 ${x.toFixed(1)}: 시행의 ${Math.round(M.detect(x))}%에서 감지
${Math.round(w)} g을 든 상태: ${M.jnd(w).toFixed(1)} g의 변화를 알아챔`; }
      case 'eye': { const nm = M.nmAt(M.U(s, 'eye')); return `${Math.round(nm)} nm   ${M.CONES.map(c => `${c.key} ${pc(M.coneAt(c, nm))}`).join('  ')}
뇌는 세 가지의 비율을 읽는다`; }
      case 'cochlea': { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return `${f.toLocaleString('en-US')} Hz는 꼭대기에서 바닥까지 ${pc(M.placeOf(f))}만큼 간 곳에서 정점
가청 범위 ${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`; }
      case 'gate': return M.gateU(M.U(s, 'gate')) < 0.5 ? "관문 열림\n통증 신호가 뇌에 도달한다" : "촉각 섬유 활성: 관문 닫힘\n통과하는 통증 신호가 줄어든다";
    }
    return '';
  },
});
