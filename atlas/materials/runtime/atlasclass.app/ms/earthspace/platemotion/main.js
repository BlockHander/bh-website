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
      case 'layers': return `ketumpatan purata ${F(M.RHO_AVG, 2)} g/cm³   kerak ${M.RHO_CRUST} g/cm³
jejari teras ${k(M.CMB_R)} km daripada ${k(M.R_E)} km`;
      case 'seismic': return `gelombang S: tiada melebihi ${M.SHADOW.s}°
gelombang P: bayang dari ${M.SHADOW.p0}° hingga ${M.SHADOW.p1}°`;
      case 'convect': return `Aliran haba Bumi: kira-kira ${M.HEAT_TW} TW
plat bergerak ${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm setahun`;
      case 'bounds': return "mencapah: menjauh   menumpu: bertemu\ntransform: bergeser melepasi";
      case 'hotspot': return `laju plat ${F(M.RATE)} cm/thn (rantai hipotesis)
${M.CHAIN.at(-1)[0]} km dalam ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} juta tahun`;
    }
    return '';
  },
});
