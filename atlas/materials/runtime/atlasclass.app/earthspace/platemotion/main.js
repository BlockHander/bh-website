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
      case 'layers': return `average density ${F(M.RHO_AVG, 2)} g/cm³   crust ${M.RHO_CRUST} g/cm³\ncore radius ${k(M.CMB_R)} km of ${k(M.R_E)} km`;
      case 'seismic': return `S waves: none beyond ${M.SHADOW.s}°\nP waves: shadow from ${M.SHADOW.p0}° to ${M.SHADOW.p1}°`;
      case 'convect': return `Earth’s heat flow: about ${M.HEAT_TW} TW\nplates move ${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm a year`;
      case 'bounds': return 'divergent: apart   convergent: together\ntransform: sliding past';
      case 'hotspot': return `plate speed ${F(M.RATE)} cm/yr (hypothetical chain)\n${M.CHAIN.at(-1)[0]} km in ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} million years`;
    }
    return '';
  },
});
