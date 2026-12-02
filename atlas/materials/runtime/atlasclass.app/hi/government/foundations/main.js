// Chapter 1: foundations of American democracy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'checks': { const c = M.CHECKS[M.checkAt(s).k]; return `${c.name}: ${c.from === 'congress' ? "कांग्रेस" : c.from === 'pres' ? 'president' : c.from === 'court' ? "न्यायालय" : c.from === 'house' ? "हाउस" : "सीनेट"} → ${c.to === 'congress' ? "कांग्रेस" : c.to === 'pres' ? 'president' : "न्यायालय"}
ज़रूरत ${c.vote}`; }
      case 'contract': return M.contractStep(M.U(s, 'contract'));
      case 'models': return "प्रभाव → नीति\nसबसे · समूहों से · कुछ लोगों से";
      case 'fac': { const w = M.facW(M.U(s, 'fac')), sz = M.facSizes(w); return `${sz.reduce((a, b) => a + b)} लोग, ${sz.filter(n => n > 0).length} गुट
वह गुट: ${M.FAC.large[0]} लोग, ${pc(M.facShare(w))}${M.facShare(w) > 0.5 ? ", बहुमत" : ''}`; }
      case 'articles': { const u = M.U(s, 'articles'); return `संशोधन: मतदान करने वालों में से ${M.artYes(u)} / ${M.artVoted(u)} सहमत
सभी ${M.ART.need} की ज़रूरत`; }
      case 'compromise': return `प्रतिनिधि सभा ${M.HOUSE0} सीटें, जनसंख्या के अनुसार
सीनेट ${M.SENATE0} सीटें, प्रति राज्य दो`;
      case 'ratify': { const u = M.U(s, 'ratify'), k = M.ratCount(u); return `13 में से ${k} ने अनुसमर्थन किया${k ? `: ${M.STATES[k - 1].name}, ${M.dateStr(M.STATES[k - 1].date)}` : ''}
${k >= M.NEED ? "व्यवहार में इन्हीं के बीच" : `${M.NEED} needed`}`; }
      case 'amend': { const a = M.amendU(M.U(s, 'amend')); return `प्रस्तावित: दोनों सदनों का ⅔
${M.NEED_STATES} में से ${a.states} राज्यों द्वारा अनुसमर्थित ज़रूरी (${M.AMEND.states} का ¾)`; }
      case 'levels': return `अनन्य ${M.POWERS.exclusive.length} · समवर्ती ${M.POWERS.concurrent.length} · आरक्षित ${M.POWERS.reserved.length}
(उदाहरण, पूर्ण सूचियाँ नहीं)`;
      case 'grants': { const g = M.GRANTS[M.grantAt(s).k]; return `${g.name}\n${g.text}`; }
      case 'implied': return `McCulloch v. Maryland, ${M.MCC.year}, ${M.MCC.vote}
बैंक को मान्यता; राज्य का कर रद्द`;
      case 'commerce': { const c = M.COM[M.comAt(s).k]; return `${c.case}, ${c.year}, ${c.vote}\n${c.holds ? 'upheld' : "रद्द किया गया"}`; }
      case 'cake': return M.cakeW(M.U(s, 'cake')) < 0.5 ? "द्वैत संघवाद: परतदार केक" : "सहकारी संघवाद: मार्बल केक";
    }
    return '';
  },
});
