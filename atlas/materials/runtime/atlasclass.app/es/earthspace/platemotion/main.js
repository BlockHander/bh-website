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
      case 'layers': return `densidad promedio ${F(M.RHO_AVG, 2)} g/cm³   corteza ${M.RHO_CRUST} g/cm³
radio del núcleo ${k(M.CMB_R)} km de ${k(M.R_E)} km`;
      case 'seismic': return `ondas S: ninguna más allá de ${M.SHADOW.s}°
ondas P: sombra de ${M.SHADOW.p0}° a ${M.SHADOW.p1}°`;
      case 'convect': return `flujo de calor de la Tierra: cerca de ${M.HEAT_TW} TW
las placas se mueven ${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm al año`;
      case 'bounds': return "divergente: se separan   convergente: se juntan\ntransformante: se deslizan una junto a otra";
      case 'hotspot': return `rapidez de la placa ${F(M.RATE)} cm/año (cadena hipotética)
${M.CHAIN.at(-1)[0]} km en ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} millones de años`;
    }
    return '';
  },
});
