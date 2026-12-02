// Chapter 5: hormones and reproduction, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'glands': { const g = M.GLANDS[M.cycle(s, 'glands', M.GLANDS.length).k]; return `${g.name}: ${g.makes}\n${g.does}`; }
      case 'receptors': return M.recStep(M.U(s, 'receptors'));
      case 'pituitary': return M.cycle(s, 'pituitary', 2).k ? "뇌하수체 후엽\n시상하부에서 만든 ADH와 옥시토신을 분비합니다" : "뇌하수체 전엽\n분비 호르몬이 도착하면 자체 호르몬을 만듭니다";
      case 'thyroid': { const l = M.levelAt(M.U(s, 'thyroid')); return `T₃와 T₄: ${l > 0.5 ? 'high' : 'low'}
${l > 0.5 ? "강한 되먹임: TRH와 TSH가 줄어듭니다" : "약한 되먹임: TRH와 TSH가 늘어납니다"}`; }
      case 'glucose': { const t = M.tGlu(M.U(s, 'glucose')); return `${t.toFixed(1)}시간째 ${Math.round(M.gluAt(t))} mg/dL (예시)
${M.gluSay(t)}`; }
      case 'adrenal': { const z = M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k]; return `${z.name}: ${z.makes}\n${z.does}`; }
      case 'cycle': { const d = M.dayAt(M.U(s, 'cycle')); return `${M.DAYS}일 주기의 ${Math.min(Math.floor(d) + 1, M.DAYS)}일째
${M.phase(d)}`; }
      case 'fert': return `${M.FERT[M.fertAt(M.U(s, 'fert'))]}
${M.CHROMO.gamete} + ${M.CHROMO.gamete} = 염색체 ${M.CHROMO.zygote}개`;
    }
    return '';
  },
});
