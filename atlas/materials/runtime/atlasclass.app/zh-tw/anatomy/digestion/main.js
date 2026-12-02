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
      case 'esoph': return M.U(s, 'esoph') < 0.85 ? "蠕動:擠壓的波動沿著食團後方往下傳" : "進入胃\n食糜 pH 1.5–3.5";
      case 'enzymes': { const p = M.SPLIT[M.cycle(s, 'enzymes', M.SPLIT.length).k]; return `${p.name} → ${p.into}\n${p.enzyme}`; }
      case 'villi': return `小分子進入微血管;脂肪進入乳糜管
表面積約 ${M.SI.area} m²`;
      case 'ducts': { const d = M.DUCTS[M.cycle(s, 'ducts', M.DUCTS.length).k]; return `${d.name}\n${d.does}`; }
      case 'atp': return `約 ${M.ATP_TOTAL} 個 ATP 中的 ${Math.floor(M.atpAt(M.U(s, 'atp')))} 個
糖解作用 2,克氏循環 2,電子傳遞 32`;
      case 'kcal': return `${M.MEAL.carb} g × ${M.KCAL.carb} + ${M.MEAL.prot} g × ${M.KCAL.prot} + ${M.MEAL.fat} g × ${M.KCAL.fat}
= ${M.mealKcal(M.MEAL)} kcal(假設的一餐)`;
    }
    return '';
  },
});
