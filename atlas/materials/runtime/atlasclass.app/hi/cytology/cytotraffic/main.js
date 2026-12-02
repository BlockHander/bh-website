// Chapter 4: vesicle traffic, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: a deep coated bud with dynamin on its neck
  state: (clock, reduced) => ({ c: reduced ? 7.4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'bud': return `5 में से चरण ${M.budStage(c) + 1}
${M.budStep(c)}`;
      case 'snare': return `5 में से चरण ${M.fuseStage(c) + 1}
${M.fuseStep(c)}`;
      case 'golgi': return "सिस्टर्नी cis → trans की ओर परिपक्व होती हैं\nभार सवार रहता है; एंज़ाइम COPI पुटिकाओं में वापस जाते हैं";
      case 'secrete': return `कोशिकाद्रव्यी Ca²⁺ ${M.caAt(c)} µM
${M.caAt(c) > 0.5 ? "कणिकाएँ जुड़ती हैं" : "कणिकाएँ प्रतीक्षा करती हैं"}`;
      case 'ldl': return `5 में से चरण ${M.ldlStage(c) + 1}
${M.ldlStep(c)}`;
    }
    return '';
  },
});
