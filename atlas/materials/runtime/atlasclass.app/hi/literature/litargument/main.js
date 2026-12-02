// Chapter 6: literary argument, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'arch': return page.lit === 'bare' ? "बिना commentary का प्रमाण\nदावे को थामे नहीं रख सकता" : "thesis ← दावे ← प्रमाण\ncommentary हर एक को अगले से बाँधती है";
      case 'claim': return M.U(s, 'claim') < 0.44 ? "सारांश: पंक्ति-दर-पंक्ति दोहराता है" : `दावा: ${M.CHARIOT_EV.length} ब्योरों से बना, मिलाकर`;
      case 'defend': { const st = M.STATEMENTS[M.stateAt(s).k]; return `${st.key === 'claim' ? 'interpretation' : st.key === 'taste' ? 'preference' : st.key === 'wrong' ? 'misreading' : 'fact'}\n${st.verdict}`; }
      case 'para': { const n = Math.min(Math.floor(M.U(s, 'para') / 0.86 * M.PARA.length), M.PARA.length - 1); return `वाक्य ${n + 1} / ${M.PARA.length}: ${M.PARA[n].role}`; }
      case 'loop': { const p = M.loopU(M.U(s, 'loop')); return p.turn < 0.5 ? (p.test > 0 ? "पाठ इस व्याख्या का विरोध करता है" : "प्रमाण → पहली व्याख्या → वापस पाठ की ओर") : "व्याख्या संशोधित; प्रमाण बैठता है"; }
      case 'thesis': return "बाएँ: युक्तियों के नाम\nदाएँ: ऐसा दावा जिसके हिस्से आगे ले जाते हैं";
      case 'path': return `${M.PATH.length} दावे क्रम में → thesis`;
      case 'embed': { const u = M.USES[M.useAt(s)]; return `प्रमाण का एक कार्य: ${u.key}
${u.how}`; }
      case 'cohere': return page.lit === 'punct' ? M.PUNCT.map(p => `${p.mark} ${p.name}`).join(' · ') : "and, but: बराबर · although, because: असमान";
      case 'clock': { const m = M.clockMin(M.U(s, 'clock')), c = M.CLOCK[M.phaseAt(m)]; return `मिनट ${Math.floor(m)} / ${M.CLOCK_MIN}
${c.name} (${c.min} मिनट)`; }
      case 'prompt': return `गद्य अनुच्छेद: ${M.LEN.prose[0]}–${M.LEN.prose[1]} शब्द
लाल: जो हर साल बदलता है`;
      case 'whole': return M.wholeU(M.U(s, 'whole')).tie < 0.05 ? "एक सारांश: और फिर … और फिर …" : `${M.WHOLE.length} क्षण → पूरी कृति की एक व्याख्या`;
      case 'rubric': { const e = M.ESSAYS[M.essayAt(s).k]; return `${e.name}: ${M.MAX} में से ${M.total(e)}
thesis ${e.s[0]} · प्रमाण और commentary ${e.s[1]} · sophistication ${e.s[2]}`; }
    }
    return '';
  },
});
