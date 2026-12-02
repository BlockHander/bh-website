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
      case 'layers': return `औसत घनत्व ${F(M.RHO_AVG, 2)} g/cm³   भूपर्पटी ${M.RHO_CRUST} g/cm³
क्रोड की त्रिज्या ${k(M.R_E)} km में से ${k(M.CMB_R)} km`;
      case 'seismic': return `S तरंगें: ${M.SHADOW.s}° के आगे कोई नहीं
P तरंगें: ${M.SHADOW.p0}° से ${M.SHADOW.p1}° तक छाया`;
      case 'convect': return `पृथ्वी का ऊष्मा प्रवाह: लगभग ${M.HEAT_TW} TW
प्लेटें साल में ${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm चलती हैं`;
      case 'bounds': return "अपसारी: दूर   अभिसारी: पास\nरूपांतर: बगल से फिसलना";
      case 'hotspot': return `प्लेट की चाल ${F(M.RATE)} cm/वर्ष (काल्पनिक शृंखला)
${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} मिलियन वर्ष में ${M.CHAIN.at(-1)[0]} km`;
    }
    return '';
  },
});
