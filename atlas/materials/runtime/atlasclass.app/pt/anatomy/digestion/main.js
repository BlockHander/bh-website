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
      case 'esoph': return M.U(s, 'esoph') < 0.85 ? "peristaltismo: a compressão desce\natrás do bolo alimentar" : "para o estômago\nquimo com pH 1.5–3.5";
      case 'enzymes': { const p = M.SPLIT[M.cycle(s, 'enzymes', M.SPLIT.length).k]; return `${p.name} → ${p.into}\n${p.enzyme}`; }
      case 'villi': return `moléculas pequenas para os capilares sanguíneos; gorduras para os vasos quilíferos
superfície de cerca de ${M.SI.area} m²`;
      case 'ducts': { const d = M.DUCTS[M.cycle(s, 'ducts', M.DUCTS.length).k]; return `${d.name}\n${d.does}`; }
      case 'atp': return `${Math.floor(M.atpAt(M.U(s, 'atp')))} de cerca de ${M.ATP_TOTAL} ATP
glicólise 2, ciclo de Krebs 2, transporte de elétrons 32`;
      case 'kcal': return `${M.MEAL.carb} g × ${M.KCAL.carb} + ${M.MEAL.prot} g × ${M.KCAL.prot} + ${M.MEAL.fat} g × ${M.KCAL.fat}
= ${M.mealKcal(M.MEAL)} kcal (refeição hipotética)`;
    }
    return '';
  },
});
