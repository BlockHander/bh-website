// Chapter 6: blood, heart and vessels, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'blood': return `혈장 ${M.SPUN.plasma}%, 연층 <${M.SPUN.buffy}%, 적혈구 ${M.SPUN.rbc}%
적혈구 용적률 약 ${M.SPUN.rbc}%`;
      case 'rbc': { const L = M.loadAt(M.U(s, 'rbc')); return `헴 ${M.RBC.hemes}개 중 ${Math.round(L * M.RBC.hemes)}개가 O₂를 나름
${L > 0.5 ? "폐에서: 결합" : "조직에서: 방출"}`; }
      case 'abo': { const r = M.ABO[M.cycle(s, 'abo', M.ABO.length).k]; return `${r.type}형: 혈장에 ${r.antibodies} 있음
${M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ')}의 적혈구를 받을 수 있음`; }
      case 'flow': { const p = M.PATH[M.cycle(s, 'flow', M.PATH.length).k]; return `${p.name}\n${p.say}`; }
      case 'ecg': { const t = M.clk(s, 'ecg') % (2 * M.BEAT); return `${M.ecgSay(t)}
분당 ${M.HR}회 박동(예시 그래프)`; }
      case 'cycle': { const ms = (M.clk(s, 'cycle') % M.BEAT) * 1000; return `${Math.round(ms)} ms일 때 ${Math.round(M.volAt(ms))} mL
${M.ccSay(ms)}`; }
      case 'bp': return `${M.BP.sys}/${M.BP.dia} mm Hg\nMAP = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg`;
      case 'lymph': return "림프: 조직에서 되돌아오는 액체\n혈액으로 가는 길에 림프절에서 걸러짐";
    }
    return '';
  },
});
