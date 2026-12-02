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
      case 'layers': return `massa jenis rata-rata ${F(M.RHO_AVG, 2)} g/cm³   kerak ${M.RHO_CRUST} g/cm³
jari-jari inti ${k(M.CMB_R)} km dari ${k(M.R_E)} km`;
      case 'seismic': return `Gelombang S: tidak ada melewati ${M.SHADOW.s}°
Gelombang P: bayangan dari ${M.SHADOW.p0}° sampai ${M.SHADOW.p1}°`;
      case 'convect': return `Aliran panas Bumi: sekitar ${M.HEAT_TW} TW
lempeng bergerak ${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm per tahun`;
      case 'bounds': return "divergen: menjauh   konvergen: mendekat\ntransform: bergeser berpapasan";
      case 'hotspot': return `kecepatan lempeng ${F(M.RATE)} cm/tahun (rantai hipotetis)
${M.CHAIN.at(-1)[0]} km dalam ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} juta tahun`;
    }
    return '';
  },
});
