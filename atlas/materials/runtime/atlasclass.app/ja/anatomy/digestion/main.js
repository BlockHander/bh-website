// Chapter 8: digestion and metabolism, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'tract': { const o = M.ORGANS[M.cycle(s, 'tract', M.ORGANS.length).k]; return `${o.name}\n${o.does}`; }
      case 'esoph': return M.U(s, 'esoph') < 0.85 ? "蠕動運動：しめつけが\n食塊のうしろを下へ進む" : "胃へ\nキームス（pH 1.5–3.5）";
      case 'enzymes': { const p = M.SPLIT[M.cycle(s, 'enzymes', M.SPLIT.length).k]; return `${p.name} → ${p.into}\n${p.enzyme}`; }
      case 'villi': return `小さな分子は毛細血管へ、脂肪は乳び管へ
表面積は約 ${M.SI.area} m²`;
      case 'ducts': { const d = M.DUCTS[M.cycle(s, 'ducts', M.DUCTS.length).k]; return `${d.name}\n${d.does}`; }
      case 'atp': return `約 ${M.ATP_TOTAL} ATP のうち ${Math.floor(M.atpAt(M.U(s, 'atp')))}
解糖系 2、クエン酸回路 2、電子伝達系 32`;
      case 'kcal': return `${M.MEAL.carb} g × ${M.KCAL.carb} + ${M.MEAL.prot} g × ${M.KCAL.prot} + ${M.MEAL.fat} g × ${M.KCAL.fat}
= ${M.mealKcal(M.MEAL)} kcal（仮の食事）`;
    }
    return '';
  },
});
