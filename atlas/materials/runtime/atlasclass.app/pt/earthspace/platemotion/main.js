// Chapter 5: Earth's interior and plate tectonics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: waves partway round, plates partway apart
  state: (clock, reduced) => ({ c: reduced ? 4.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'layers': return `densidade média ${F(M.RHO_AVG, 2)} g/cm³   crosta ${M.RHO_CRUST} g/cm³
raio do núcleo ${k(M.CMB_R)} km de ${k(M.R_E)} km`;
      case 'seismic': return `ondas S: nenhuma além de ${M.SHADOW.s}°
ondas P: sombra de ${M.SHADOW.p0}° a ${M.SHADOW.p1}°`;
      case 'convect': return `Fluxo de calor da Terra: cerca de ${M.HEAT_TW} TW
as placas se movem ${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm por ano`;
      case 'bounds': return "divergente: separando   convergente: aproximando\ntransformante: deslizando lado a lado";
      case 'hotspot': return `velocidade da placa ${F(M.RATE)} cm/ano (cadeia hipotética)
${M.CHAIN.at(-1)[0]} km em ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} milhões de anos`;
    }
    return '';
  },
});
