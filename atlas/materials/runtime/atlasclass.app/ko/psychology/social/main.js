// Chapter 4: social psychology and personality, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'asch': return `애쉬: 결정적 시행의 답 중 ${pc(M.ASCH.conform)}가 집단을 따랐다
혼자일 때, 오답 ${pc(M.ASCH.alone)} 미만`;
      case 'attrib': return M.U(s, 'attrib') < 0.5 ? "남을 설명할 때: 사람 탓" : "나를 설명할 때: 상황 탓";
      case 'locus': { const w = M.styleW(M.clk(s, 'locus')); return w < 0.5 ? "비관적: 내부적, 안정적, 전반적" : "낙관적: 외부적, 불안정적, 특수적"; }
      case 'compare': { const w = M.compW(M.clk(s, 'compare')); return `내 연봉 $${M.COMP.you}k
그들 평균 $${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k`; }
      case 'groups': return "내집단: 다양함\n외집단: 모두 똑같아 보임";
      case 'dissonance': return M.FC.rows.map(r => `${r.name} ${r.rating > 0 ? '+' : r.rating < 0 ? '−' : ''}${Math.abs(r.rating).toFixed(2)}`).join(' · ') + "\n얼마나 재미있었나, −5에서 +5";
      case 'elm': return M.U(s, 'elm') < 0.48 ? "중심 경로: 논거를 따져 봄\n변화가 오래감" : "주변 경로: 단서에 반응\n변화가 사라짐";
      case 'milgram': { const v = M.milV(M.U(s, 'milgram')); return `${Math.round(v / M.MIL.step) * M.MIL.step} V
${M.MIL.n}명 중 ${M.milLeft(v)}명이 계속 복종`; }
      case 'bystander': return M.BYS.map(b => `${b.others ? `+${b.others}` : 'alone'} ${pc(b.helped)}`).join(' · ') + "\n발작이 끝나기 전에 도왔음";
      case 'polar': { const w = M.polW(M.clk(s, 'polar')); return `찬성 평균: +${M.mean(M.POL.pro.map(x => M.polAt(x, w))).toFixed(1)}
반대 평균: −${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, w)))).toFixed(1)}`; }
      case 'matrix': { const [k] = M.PD_PATH[M.pdAt(s).k], [a, b] = M.PD[k]; return `나 ${a} · 상대 ${b}년
(가상의 보수)`; }
      case 'iceberg': return `${M.DEF[M.defAt(s).k].name}\n${M.DEF[M.defAt(s).k].text}`;
      case 'pyramid': { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return f ? `met: ${M.MASLOW[f - 1]}` : "충족되지 않은 욕구"; }
      case 'triad': return "사람 ⇄ 행동 ⇄ 환경";
      case 'big5': { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => `${n[0]} ${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`).join(' · '); }
      case 'yd': { const x = M.ydX(M.clk(s, 'yd')); return `각성 ${x.toFixed(1)} / 10
어려운 과제 ${pc(M.ydPerf(x, M.YD.hard))} · 쉬운 과제 ${pc(M.ydPerf(x, M.YD.easy))} / 최적`; }
      case 'lewin': return M.LEWIN[M.lewinAt(s).k].name;
      case 'emotion': return M.EMO[M.emoAt(s).k].name;
    }
    return '';
  },
});
