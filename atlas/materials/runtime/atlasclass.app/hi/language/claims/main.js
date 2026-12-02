// Chapter 2: claims and evidence, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'arch': return `${M.ARCH.length} दावे · प्रमाण के ${M.ARCH.flat().length} अंश
${M.archStep(M.U(s, 'arch')) || "और वह वैसे ही उतरता है जैसे चढ़ा था"}`;
      case 'pillar': return M.pillarStep(M.U(s, 'pillar'));
      case 'kinds': { const e = M.EVIDENCE[M.turn(s, 'kinds', M.EVIDENCE.length).k]; return `${e.name}: अक्सर इस काम के लिए: ${e.use}
CED के ${M.EVIDENCE.length} प्रकारों में से ${M.turn(s, 'kinds', M.EVIDENCE.length).k + 1}`; }
      case 'sag': return `claim: ${M.SAG.claim}\n${M.sagStep(M.U(s, 'sag'))}`;
      case 'preview': { const r = M.previewU(M.U(s, 'preview')), n = r.filter(v => v > 0.9).length; return `थीसिस क्रम से ${M.PREVIEW.length} दावों का वादा करती है
${n} अपनी जगह पर`; }
      case 'defend': { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return `prompt: ${M.PROMPT}\n${t.kind}`; }
      case 'para': return `दावा → प्रमाण → टिप्पणी
${M.paraStep(M.U(s, 'para'))}`;
      case 'sources': { const n = Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05); return `${M.SOURCES.length} में से ${Math.min(n, 3)} स्रोत उद्धृत
${n ? M.SOURCES.slice(0, n).map(x => `${x.name} ${x.mode}`).join(' · ') : "उद्धरण दें, भावानुवाद करें या सार लिखें; श्रेय हमेशा दें"}`; }
      case 'choose': { const c = M.CHOICES[M.turn(s, 'choose', M.CHOICES.length).k]; return `कौन सा प्रमाण दावे का सबसे अच्छा समर्थन करता है?
${c.name.toLowerCase()}`; }
      case 'qualify': { const p = M.qualU(M.U(s, 'qualify')); return p.trim > 0.5 && p.back < 0.5 ? "सीमित: most, likely, for most teenagers" : "निरपेक्ष: all, always, every"; }
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'revise': { const p = M.reviseU(M.U(s, 'revise')), n = [p.a, p.b, p.c].filter(v => v > 0.9 && p.back < 0.5).length; return `नया प्रमाण: ${n ? M.NEWEV.slice(0, n).map(e => e.name.toLowerCase()).join(', ') : "अभी कोई नहीं"}
${p.fix > 0.5 && p.back < 0.5 ? "थीसिस संशोधित" : "थीसिस जैसी पहले लिखी गई थी"}`; }
    }
    return '';
  },
});
