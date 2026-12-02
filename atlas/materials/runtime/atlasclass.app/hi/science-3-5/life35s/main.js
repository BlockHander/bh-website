// Chapter 2: life cycles and traits, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the chrysalis lived, every kitten born, the plants grown
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cycle': return `चरण ${M.BUTTERFLY.length} में से ${M.stageAt(c) + 1}: ${M.BUTTERFLY[M.stageAt(c)]}`;
      case 'traits': return `${M.KITTENS} में से ${M.kitShown(c)} बिल्ली के बच्चे
हर एक किसी एक माता-पिता जैसा, कोई भी ठीक एक जैसा नहीं`;
      case 'plants': return `सप्ताह ${M.weekAt(c)}
पानी दिया: ${Math.round(M.grow(c) * M.WET_CM)} cm, सूखा: ${Math.round(M.grow(c) * M.DRY_CM)} cm`;
      case 'school': return `${M.FISH} मछलियाँ एक साथ तैरती हुईं
${M.hunter(c) > 0.5 ? "एक शिकारी पास आता है" : "झुंड में सुरक्षित"}`;
      case 'moths': return `बचे गहरे पतंगे: ${M.MOTHS.dark} में से ${M.alive('dark', c)}
बचे हल्के पतंगे: ${M.MOTHS.light} में से ${M.alive('light', c)}`;
      case 'fossils': return M.sea(c) > 0.5 ? "बहुत पहले: समुद्र के नीचे" : "आज: सूखी ज़मीन, जिसकी चट्टान में सीपियाँ हैं";
    }
    return '';
  },
});
