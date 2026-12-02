// US History and Civics, chapter 9: the Civil War, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: ['anaconda', 'emancip', 'end'],
  buildWorld,
  // reduced motion: the bars up, the blockade and the march drawn
  state: (clock, reduced) => ({ c: reduced ? 10 : clock }),
  readout(_, page) {
    switch (page.scene) {
      case 'sides': return `लोग: यूनियन ${M.SIDES.unionPop} मिलियन · कॉन्फ़ेडरेसी ${M.SIDES.csaPop} मिलियन
कारखाने का सामान: ${M.SIDES.unionMfg}% · ${100 - M.SIDES.unionMfg}%`;
      case 'map': return page.look.emancip ? `मुक्ति उद्घोषणा, ${M.EP.date}` : page.look.end ? `ली का आत्मसमर्पण, ${M.END.appomattox}` : page.look.anaconda ? "एनाकोंडा योजना: नाकाबंदी और नदी" : `${M.SIDES.unionStates} यूनियन राज्य · ${M.SIDES.csaStates} कॉन्फ़ेडरेट`;
      default: return '';
    }
  },
});
