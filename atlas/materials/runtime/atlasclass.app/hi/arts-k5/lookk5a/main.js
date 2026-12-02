// Chapter 4 of Art and Music K–5: pattern, balance and looking at art, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `टुकड़े: ${M.openShown(c)}
इकाई: वृत्त, वर्ग`;
      case 'pattern': return M.PATTERNS.map(u => `${u}: अगला है ${M.SHAPE_OF[M.nextOf(u)]}`).join('\n');
      case 'sym': return M.unfold(c) > 0.5 ? "खुला हुआ: दोनों भाग मेल खाते हैं" : "रेखा पर मोड़ा हुआ";
      case 'balance': { const d = M.smallD(c); return `बड़ा: ${M.BIG.w} × ${M.BIG.d} कदम · छोटा: ${M.SMALL.w} × ${d.toFixed(1)} कदम
${Math.abs(M.tilt(c)) < 0.01 ? 'balanced' : 'leaning'}`; }
      case 'emph': return M.focus(c) > 0.5 ? "केंद्र-बिंदु: लाल वाला" : `${M.GRID[0] * M.GRID[1]} alike`;
      case 'look': { const k = M.stepNow(c); return `${M.STEPS.length} में से कदम ${k + 1}: ${M.STEPS[k][0]}
${M.STEPS[k][1]}`; }
    }
    return '';
  },
});
