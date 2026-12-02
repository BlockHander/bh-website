// Chapter 6: water, rock and feedbacks, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: the crack frozen and pushing, the ice half gone
  state: (clock, reduced) => ({ c: reduced ? 4.4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'water': { const T = M.waterT(c); return `água a ${F(T)} °C: ${M.rhoAt(T).toFixed(5)} g/cm³
gelo: ${M.ICE} g/cm³, ${Math.round(100 * M.EXPAND)}% a mais de volume`; }
      case 'frost': { const u = M.frostU(c); return `ciclo de congelamento e degelo ${Math.min(M.FROST.cycles, Math.floor(u * M.FROST.cycles) + 1)} de ${M.FROST.cycles}
${M.phaseOf(u)}`; }
      case 'stream': return "água rápida: carrega todos os tamanhos\na água desacelerando larga cascalho, depois areia, silte, argila";
      case 'cycle': return `oceanos ${(100 * M.share(M.STORES[0].km3)).toFixed(1)}% da água da Terra   doce ${(100 * M.FRESH).toFixed(1)}%
uma molécula passa cerca de ${Math.round(M.AIR_DAYS)} dias no ar`;
      case 'feedback': { const f = M.iceFrac(c); return `cobertura de gelo ${Math.round(100 * f)}%
absorvido ${k(M.meanAbs(f))} W/m² de ${M.SUN_EX}`; }
    }
    return '';
  },
});
