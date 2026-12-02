// Chapter 2: compound structure and properties, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'types': { const B = M.typesNow(t); return `${B.a}–${B.b}   ΔEN = ${f(M.dEN(B.a, B.b))}
${B.kind}`; }
      case 'pe': { const r = M.peR(t); return `r ${r.toFixed(0)} pm   E ${f(M.EH2(r), 0)} kJ/mol
नेट बल: ${Math.abs(r - M.H2.re) < 3 ? 'balanced' : r > M.H2.re ? 'attraction' : 'repulsion'}`; }
      case 'ionic': { const h = M.shearAt(t); return `Na–Cl ${M.NACL_D} pm   प्रत्येक के 6 पड़ोसी
फिसलन ${h.s.toFixed(2)} आयन${h.s > 0.95 ? ": समान आवेश आमने-सामने" : ''}`; }
      case 'metal': return `धकेली गई पंक्तियाँ ${M.slideAt(t).toFixed(2)} परमाणु
ताँबा, पीतल फिसलते हैं · स्टील ${M.slideAt(t, 0.16).toFixed(2)} पर अटक जाता है`;
      case 'lewis': { const { i, u } = M.lewisAt(t); return u > 0.05 ? '' : `चरण ${i + 1} / ${M.LEWIS.steps}
संयोजकता इलेक्ट्रॉन ${M.CO2_E}`; }
      case 'res': { const k = [0, 1, 2].map(b => (1 + M.piWeight(t, b)).toFixed(2)); return `N–O बंध कोटियाँ ${k.join(' · ')}
औपचारिक आवेश N +1`; }
      case 'vsepr': { const S = M.vseprNow(t); return `${M.plain(S.f)}   ${S.n} डोमेन: ${S.n - S.lone.length} बंध, ${S.lone.length} एकाकी
${S.shape} · ${S.angle}${S.hyb ? ' · ' + S.hyb : ''}`; }
      case 'polar': return `H₂O क्षेत्र से ${(M.waterTilt(t) * 180 / Math.PI).toFixed(0)}° झुका हुआ
CO₂ का कोई नेट द्विध्रुव नहीं: स्वतंत्र रूप से घूमता है`;
      case 'sigma': { const tw = M.etheneTwist(t); return `एथेन ${((M.ethaneTurn(t) * 180 / Math.PI) % 360).toFixed(0)}° घुमाया गया
एथीन मरोड़ ${(tw * 180 / Math.PI).toFixed(0)}°  π अतिव्यापन ${Math.cos(tw).toFixed(2)}`; }
    }
    return '';
  },
});
