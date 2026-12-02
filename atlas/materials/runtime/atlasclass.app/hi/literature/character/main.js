// Chapter 1: character, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'reveal': { const p = M.revealU(M.U(s, 'reveal')), k = p.fly.filter(f => f > 0.98).length; return `प्रमाण: ${M.EVIDENCE.length} में से ${k} ब्योरे
${k ? `${M.EVIDENCE[k - 1].kind}, ${M.EVIDENCE[k - 1].who} से ` : "वर्णन · संवाद · व्यवहार"}`; }
      case 'cones': { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return `दृष्टिकोण ${t.k + 1} / ${M.VIEWS.length}: ${v.who}
जिसे ${v.shaped} ने गढ़ा`; }
      case 'speaker': { const t = M.turn(s, 'speaker', M.SAYS.length), w = M.SAYS[t.k]; return `वह कहता है: ${w.said}
यह दिखाता है: ${w.shows}`; }
      case 'pedestal': { const p = M.coryU(M.U(s, 'pedestal')); return p.fall > 0.5 ? "पंक्ति 16: अपेक्षा टूटती है" : `अपेक्षा: ${M.CORY.length} में से ${p.build.filter(b => b > 0.5).length} ब्लॉक
“we people on the pavement” द्वारा गढ़ी गई`; }
      case 'oyster': return M.COMPARE.map(c => `${c.from}: ${c.traits.join(', ')}`).join('\n');
      case 'motive': return `${M.motiveStep(M.U(s, 'motive')) || '…'}
कर्म या निष्क्रियता: दोनों प्रमाण हैं`;
      case 'arc': { const x = M.arcX(M.U(s, 'arc')); return `Stave ${Math.min(Math.floor(x), M.STAVES)} / ${M.STAVES}
स्क्रूज बदलता है; फ़्रेड नहीं`; }
      case 'shell': { const h = M.hourStep(M.U(s, 'shell')); return `${h.step}${h.outer ? `\noutside: ${h.outer}` : ''}`; }
      case 'epiphany': return M.arabyT(M.U(s, 'epiphany')) >= M.EPIPHANY_T ? "epiphany: एक वाक्य\n“driven and derided by vanity”" : "खोज निखरती जाती है\nधीरे-धीरे, पन्ना-दर-पन्ना";
      case 'opponents': { const t = M.turn(s, 'opponents', M.OPPOSE.length); return `antagonist: ${M.OPPOSE[t.k].name}\n${M.OPPOSE[t.k].ex}`; }
      case 'foil': return `साझा: ${M.SHARED.join('; ')}
लेर्टीज़ ${M.FOILS.laertes.trait}; हैमलेट ${M.FOILS.hamlet.trait}`;
      case 'torn': return M.tornU(M.U(s, 'torn')).grip > 0.5 ? "वह क्या करती है: रेलिंग पकड़े है" : "वह क्या सोचती है: पलायन";
      case 'ring': return M.ringStep(M.U(s, 'ring')).step;
      case 'claim': return M.RUBRIC.map(r => `${r.row} ${r.pts}`).join(' · ') + `
कुल ${M.EXAM.points} अंक`;
    }
    return '';
  },
});
