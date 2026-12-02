// Chapter 5 of Operating Systems: concurrency, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sc_threads': return "एक प्रोसेस, दो थ्रेड\nसाझा हीप, अपने स्टैक";
      case 'sc_race': { const k = M.raceAt(t(s, 'k_race')).k; return `चरण ${M.ORDER.length} में से ${k}
counter = ${k ? M.STEPS[k - 1].mem : M.START} (चाहिए ${M.WANT})`; }
      case 'sc_lock': { const l = M.lockAt(t(s, 'k_lock')); return `लॉक किसके पास: ${M.holder(l) ?? 'nobody'}
${l.bSpin > 0.5 ? "B स्पिन कर रहा है" : ''}`; }
      case 'sc_cv': { const c = M.cvAt(t(s, 'k_cv')); return `गिनती ${M.SLOTS} में से ${Math.round(c.n)}
${c.full ? "प्रोड्यूसर सो रहा है" : c.empty ? "कंज़्यूमर सो रहा है" : "दोनों चल रहे हैं"}`; }
      case 'sc_sem': { const b = M.semAt(t(s, 'k_sem')).beat; return `चरण ${b.toFixed(1)}
सेमाफ़ोर = ${M.semValue(b)}`; }
      case 'sc_dead': { const d = M.deadAt(t(s, 'k_dead')); return d.half ? "एक लॉक क्रम\nडेडलॉक नहीं" : `उलटे क्रम
${d.second > 0.9 ? 'deadlocked' : ''}`; }
    }
    return '';
  },
});
