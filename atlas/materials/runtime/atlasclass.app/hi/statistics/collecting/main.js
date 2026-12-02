// Chapter 3: collecting data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const n = M.POP.n;
const methodLine = (key, idx, name) => (s => { const k = M.shownOf(key, M.clk(s, key)), [len] = M.METHOD_RUN[key]; return `${name}\n${k < len ? `चुन रहे हैं… ${len} में से ${k}` : `p̂ = ${f2(M.phatOf(idx))}   p = ${M.P}`}`; });
const methods = {
  srs: methodLine('srs', M.SRS_IDX, `${n} का SRS: लेबल 001–${M.N}, यादृच्छिक अंक`),
  strat: methodLine('strat', M.STRAT.flat(), `स्तरित: प्रत्येक कक्षा से ${M.STRAT_N}`),
};

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pop': { const st = M.popAt(M.clk(s, 'pop')), k = Math.min(st.k, M.KPOP - 1); return `प्रतिदर्श ${k + 1} / ${M.KPOP}: ${n} में से ${Math.round(M.PHATS[k] * n)} के पास लाइसेंस है, p̂ = ${f2(M.PHATS[k])}
प्राचल p = ${M.COUNT}/${M.N} = ${M.P}`; }
      case 'obs': return `भली-भाँति विश्राम किए हुए, कॉफ़ी | कोई नहीं
उन्होंने चुना: ${M.OBS_COUNTS.obs[0]} | ${M.OBS_COUNTS.obs[1]}    यादृच्छिक: ${M.OBS_COUNTS.exp[0]} | ${M.OBS_COUNTS.exp[1]}`;
      case 'srs': case 'strat': return methods[page.scene](s);
      case 'bias': return M.STRIPS.map(S => `${S.name}: माध्य p̂ ${f2(S.m)}`).join('\n');
      case 'exp': return `कैफ़ीन x̄ = ${f1(M.MCAF)} ms   प्लेसिबो x̄ = ${f1(M.MPLA)} ms
अंतर ${f1(M.DIFF)} ms`;
      case 'block': return `खंड 1, कॉफ़ी पीने वाले: ${M.BLOCK.drinkers / 2} कैफ़ीन, ${M.BLOCK.drinkers / 2} प्लेसिबो
खंड 2, कॉफ़ी न पीने वाले: ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} कैफ़ीन, ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} प्लेसिबो`;
      case 'pairs': return `${M.PAIR_ORDER.first} ने पहले कैफ़ीन ली, ${M.PAIRS.n - M.PAIR_ORDER.first} ने प्लेसिबो
माध्य अंतर (प्लेसिबो − कैफ़ीन) ${f1(M.PD_MEAN)} ms`;
      case 'rand': { const st = M.randAt(M.clk(s, 'rand')), k = st.held ? M.RAND.R : Math.min(st.k, M.RAND.R - 1) + 1; return `पुनः फेंटना ${k} / ${M.RAND.R}
प्रेक्षित ${f1(M.DIFF)} ms जितना या उससे बड़ा: ${M.RDIFFS.slice(0, k).filter(d => d >= M.DIFF).length}`; }
      case 'scope': return "यादृच्छिक चयन → समष्टि पर सामान्यीकरण\nयादृच्छिक आवंटन → कारण और प्रभाव";
    }
    return '';
  },
});
