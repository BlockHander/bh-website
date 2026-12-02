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
      case 'esoph': return M.U(s, 'esoph') < 0.85 ? "peristalsis: pemerasan bergerak ke bawah\ndi belakang bolus" : "ke dalam perut\nkim pada pH 1.5–3.5";
      case 'enzymes': { const p = M.SPLIT[M.cycle(s, 'enzymes', M.SPLIT.length).k]; return `${p.name} → ${p.into}\n${p.enzyme}`; }
      case 'villi': return `molekul kecil ke dalam kapilari darah; lemak ke dalam lakteal
permukaan kira-kira ${M.SI.area} m²`;
      case 'ducts': { const d = M.DUCTS[M.cycle(s, 'ducts', M.DUCTS.length).k]; return `${d.name}\n${d.does}`; }
      case 'atp': return `${Math.floor(M.atpAt(M.U(s, 'atp')))} daripada kira-kira ${M.ATP_TOTAL} ATP
glikolisis 2, kitar Krebs 2, pengangkutan elektron 32`;
      case 'kcal': return `${M.MEAL.carb} g × ${M.KCAL.carb} + ${M.MEAL.prot} g × ${M.KCAL.prot} + ${M.MEAL.fat} g × ${M.KCAL.fat}
= ${M.mealKcal(M.MEAL)} kcal (hidangan hipotesis)`;
    }
    return '';
  },
});
