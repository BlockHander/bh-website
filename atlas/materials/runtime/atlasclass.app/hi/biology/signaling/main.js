// Chapter 4: cell communication and the cell cycle, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => x.toFixed(n);
const on = x => x > 0.5 ? 'on' : 'off';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'recv': { const t = M.local(s, M.RECV); return `झिल्ली ग्राही ${M.recvBound(t) > 0.5 ? 'bound' : 'empty'}
स्टेरॉइड ${t < 2.6 ? "झिल्ली को पार करते हुए" : t < 5.2 ? "अपने ग्राही से जुड़ा हुआ" : t < 7.3 ? "DNA पर: जीन चालू" : 'released'}`; }
      case 'path': { const t = M.local(s, M.PATH), n = M.TIER_N.map((k, i) => Math.round(M.tierOn(t, i) * k)); return `cAMP शिखर का ${Math.round(100 * M.campOn(t))}%
सक्रिय  ${n[0]} → ${n[1]} → ${n[2]} काइनेज़ → ${n[3]} एंज़ाइम`; }
      case 'change': { const t = M.local(s, M.CHANGE); return `लिगैंड ${on(M.ligandIn(t))}
रिले: सामान्य ${on(M.ligandIn(t))} · अवरुद्ध · हमेशा चालू`; }
      case 'neg': { const t = M.gluT(s); return `t ${Math.round(t)} min   ग्लूकोज़ ${Math.round(M.glucose(t))} mg/dL
इंसुलिन ${Math.round(M.insulin(t))} µU/mL   इंसुलिन के बिना ${Math.round(M.diabetic(t))} mg/dL`; }
      case 'pos': { const t = M.posT(s); return t < M.POS.n * M.POS.per ? `संकुचन ${M.pulseNo(t)} में से ${M.POS.n}
बल पहले संकुचन का ${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} ×` : "प्रसव: खिंचाव समाप्त होता है, चक्र रुक जाता है"; }
      case 'cycle': { const h = M.cycleH(s); return `घंटा ${f(h % M.CYCLE_H)} में से ${M.CYCLE_H}   प्रावस्था ${M.PHASES[M.phaseAt(h)].plain}
DNA ${f(M.dnaC(h), 2)}C`; }
      case 'mitosis': { const t = M.mitT(s), c = M.counts(t); return `${M.MIT.stages[Math.max(M.stageAt(t), 0)][0].replace(/<\/?sub>/g, '')}
कोशिकाएँ ${c.cells}   गुणसूत्र ${c.chromosomes}   क्रोमैटिड ${c.chromatids}`; }
      case 'reg': { const h = M.regH(s); return `घंटा ${f(h % M.CYCLE_H)}   प्रावस्था ${M.PHASES[M.phaseAt(h)].plain}
साइक्लिन ${f(M.cyclin(h), 2)}   MPF सक्रियता ${f(M.mpf(h), 2)}`; }
      case 'cancer': return `ट्यूमर में कोशिकाएँ ${M.cloneSize(M.cloneT(s))}`;
      default: return '';
    }
  },
});
