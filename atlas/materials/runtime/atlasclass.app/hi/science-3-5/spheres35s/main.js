// Chapter 10: Earth's spheres and water, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: raining, the rock half split, the columns full
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'spheres': return `${M.SPHERES.length} मंडल
ज़मीन, पानी, हवा और जीवन`;
      case 'interact': return M.raining(c) > 0.3 ? "बारिश हो रही है: रेत बहकर नीचे जा रही है" : "सूखा: जड़ बढ़ती रहती है";
      case 'water': return `मीठा पानी: सारे पानी का ${M.ALL[2][1]}%
1 लीटर की बोतल में: ${M.FRESH_ML} mL`;
      case 'protect': return `${M.SHOWER.long} मिनट: ${M.LONG_L} L, ${M.SHOWER.short} मिनट: ${M.SHORT_L} L
बचत: हर बौछार में ${M.SAVED_L} L`;
    }
    return '';
  },
});
