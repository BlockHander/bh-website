// Chapter 2: principles of 2-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return M.openW(M.U(s, 'open')) > 0.5 ? "배열됨: 초점 하나, 리듬, 위계\n같은 도형 여섯 개" : "흩어짐: 초점도 묶음도 없음\n같은 도형 여섯 개";
      case 'unity': { const k = M.uniK(M.U(s, 'unity')); return `타일 ${M.UNI_N}개 중 ${k}개가 달라짐
${M.uniZone(k)}(예시)`; }
      case 'sym': return `대칭: 축을 중심으로 거울상
방사형: ${M.RADIAL.n}번 반복, ${M.RAD_STEP}° 간격`;
      case 'beam': { const d = M.balD(M.U(s, 'beam')); return `왼쪽 ${M.BAL_BIG} × ${M.BAL.bd} = ${M.BAL_ML} · 오른쪽 ${M.BAL_SMALL} × ${d.toFixed(1)} = ${M.balMR(d).toFixed(1)}
${M.balSay(d)}(무게는 면적으로 계산)`; }
      case 'emph': { const m = M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k]; return `${m.name}에 의한 강조
${m.how}`; }
      case 'contrast': { const a = M.cycle(s, 'contrast', M.CONTRASTS.length), c = M.CONTRASTS[a.k], k = M.contrastK(a.u); return `${c.name} 대비: ${k < 0.5 ? 'low' : 'high'}
${k < 0.5 ? c.low : c.high}`; }
      case 'pattern': return M.patSay(M.U(s, 'pattern'));
      case 'rhythm': return M.RHYTHMS.map(r => `${r.name}: ${r.how}`).join('\n');
      case 'move': return `눈이 ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`;
      case 'scale': return `${M.headsAt(M.U(s, 'scale')).toFixed(1)}등신
${M.FORMATS.map(f => `${f.name} ${f.h} × ${f.w}인치`).join(' · ')} · 보는 사람 ${M.VIEWER}인치`;
      case 'fg': return `뒤바뀜: ${M.fgSide(M.U(s, 'fg'))} 쪽 절반이 형상으로 읽힘
안정적 · 뒤바뀌는 · 모호한`;
      case 'juxt': return `${pc(M.juxW(M.U(s, 'juxt')))} 흩어짐
연결: 붉은 선 하나가 두 작품을 관통함`;
      case 'hier': { const u = M.U(s, 'hier'), l = M.hierLevel(u); return M.hierW(u) < 0.5 ? "같은 블록 아홉 개: 위계 없음" : l < 0 ? `${M.LEVELS.length} levels` : `${l + 1}단계, ${M.LEVELS[l].name}: ${M.LEVELS[l].by}`; }
      case 'group': { const p = M.grpPhase(M.U(s, 'group')); return `${p}\n${M.GRP_SAY[p]}`; }
      case 'closure': return `점선이 원의 ${pc(M.cloCover(M.U(s, 'closure')))}을 덮음
눈이 틈을 메우고 선을 따라감`;
      case 'rowd': { const p = M.PORTS[M.cycle(s, 'rowd', M.PORTS.length).k]; return `포트폴리오 ${p.key}(가상의 예): D행 점수 ${M.rowD(p.levels)}
${[4, 3, 2, 1].map(l => `${M.count(p.levels, l)} ${M.SKILL[l]}`).join(' · ')}`; }
    }
    return '';
  },
});
