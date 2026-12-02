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
      case 'water': { const T = M.waterT(c); return `agua a ${F(T)} °C: ${M.rhoAt(T).toFixed(5)} g/cm³
hielo: ${M.ICE} g/cm³, ${Math.round(100 * M.EXPAND)}% más de volumen`; }
      case 'frost': { const u = M.frostU(c); return `ciclo de congelación y deshielo ${Math.min(M.FROST.cycles, Math.floor(u * M.FROST.cycles) + 1)} de ${M.FROST.cycles}
${M.phaseOf(u)}`; }
      case 'stream': return "agua rápida: arrastra todos los tamaños\nel agua que se frena deja grava, luego arena, limo y arcilla";
      case 'cycle': return `los océanos ${(100 * M.share(M.STORES[0].km3)).toFixed(1)}% del agua de la Tierra   agua dulce ${(100 * M.FRESH).toFixed(1)}%
una molécula pasa unos ${Math.round(M.AIR_DAYS)} días en el aire`;
      case 'feedback': { const f = M.iceFrac(c); return `cobertura de hielo ${Math.round(100 * f)}%
absorbe ${k(M.meanAbs(f))} W/m² de ${M.SUN_EX}`; }
    }
    return '';
  },
});
