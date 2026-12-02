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
      case 'esoph': return M.U(s, 'esoph') < 0.85 ? "क्रमाकुंचन: दबाव भोजन के गोले के\nपीछे-पीछे नीचे चलता है" : "आमाशय में\nकाइम pH 1.5–3.5 पर";
      case 'enzymes': { const p = M.SPLIT[M.cycle(s, 'enzymes', M.SPLIT.length).k]; return `${p.name} → ${p.into}\n${p.enzyme}`; }
      case 'villi': return `छोटे अणु रक्त केशिकाओं में; वसा लैक्टियल में
सतह लगभग ${M.SI.area} m²`;
      case 'ducts': { const d = M.DUCTS[M.cycle(s, 'ducts', M.DUCTS.length).k]; return `${d.name}\n${d.does}`; }
      case 'atp': return `लगभग ${M.ATP_TOTAL} ATP में से ${Math.floor(M.atpAt(M.U(s, 'atp')))}
ग्लाइकोलिसिस 2, क्रेब्स चक्र 2, इलेक्ट्रॉन परिवहन 32`;
      case 'kcal': return `${M.MEAL.carb} g × ${M.KCAL.carb} + ${M.MEAL.prot} g × ${M.KCAL.prot} + ${M.MEAL.fat} g × ${M.KCAL.fat}
= ${M.mealKcal(M.MEAL)} kcal (काल्पनिक भोजन)`;
    }
    return '';
  },
});
