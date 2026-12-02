// Chapter 1: forces and magnets, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const best = M.DESIGNS.find(d => d[0] === M.BEST);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the rope pulled right, the magnet pushed away, the door shut
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'tug': { const [l, r] = M.pullsAt(c); return `${l} बाईं ओर खींचते हैं, ${r} दाईं ओर खींचते हैं
${l === r ? "संतुलित: रस्सी ठहरी रहती है" : "असंतुलित: रस्सी दाईं ओर चलती है"}`; }
      case 'push': return M.U(c) < M.KICK ? "सीधी लुढ़कती हुई" : `बगल से धक्का दिया गया
${M.TURN}° मुड़ी`;
      case 'swing': return `एक झूला: लगभग ${M.PERIOD} s
अब तक झूले: ${M.swingsDone(c)}`;
      case 'magnets': return M.attracts(c) ? "दक्षिण उत्तर की ओर है\nविपरीत ध्रुव आकर्षित करते हैं" : "उत्तर उत्तर की ओर है\nसमान ध्रुव प्रतिकर्षित करते हैं";
      case 'latch': return `डिज़ाइन ${M.BEST}: ${best[2]} क्लिप थामता है, कीमत $${best[3]}
दरवाज़ा ${M.doorOpen(c) < 0.02 ? 'shut' : 'open'}`;
    }
    return '';
  },
});
