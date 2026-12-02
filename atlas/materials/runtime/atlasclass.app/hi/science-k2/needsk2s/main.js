// Chapter 3 of Science K–2: what living things need, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return M.drink0(c) > 0.9 ? "खरगोश: पानी पी रहा है" : "खरगोश: पानी की ओर जा रहा है";
      case 'plants': return `दिन ${M.day1(c)}
पानी दिया ${M.wet1(c)} cm   सूखा ${M.dry1(c)} cm`;
      case 'animals': return `rabbit: ${M.where2(c)}`;
      case 'change': return M.lift3(c) > 0.5 ? "फुटपाथ उठ गया\nगड्ढा खुद गया" : "जड़ें बढ़ रही हैं\nखुदाई हो रही है";
      case 'system': { const [a, b, w] = M.LINKS4[M.link4(c)]; return `${w}\n${a} → ${b}`; }
      case 'help': return `${M.inBin5(c)} कूड़ेदान में
${M.TREES5} पेड़ लगाए गए`;
    }
    return '';
  },
});
