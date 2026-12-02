// Chapter 6: the rhetorical analysis essay (AP English Language, free-response question 2), on the shared book.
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
      case 'strip': { const c = M.CHOICES[M.beat(s, 'strip', M.CHOICES.length).k]; return `वाक्य ${c.n}: Roosevelt ${c.name}
क्यों: ${c.why}`; }
      case 'prompt': return `पृष्ठभूमि → रेटोरिकल स्थिति
${M.FACTS.map(f => f.name).join(' · ')}`;
      case 'situation': { const u = M.U(s, 'situation'); return u < 0.24 ? "प्रेरक घटना (exigence): महामंदी" : u < 0.6 ? "लेखक उत्तर देता है: एक संदेश" : "उद्देश्य: आत्मविश्वास, फिर कार्रवाई"; }
      case 'thesis': { const t = M.THESES[M.beat(s, 'thesis', 3).k]; return `पंक्ति A: ${t.ok ? "1 अंक" : "0 अंक"}
${t.why}`; }
      case 'organize': return M.orgW(M.U(s, 'organize')) < 0.5 ? `गद्यांश की गति के अनुसार: ${M.MOVES.length} चरण, क्रम से` : "चयन के अनुसार: प्रति अनुच्छेद एक चयन";
      case 'evidence': return M.U(s, 'evidence') < 0.5 ? `समाहित: ${M.EMBED_WORDS} शब्द, आपके वाक्य के भीतर` : "छोड़ा हुआ: एक खंड, उसके बाहर";
      case 'chain': { const k = Math.min(3, Math.floor(Math.max(0, M.U(s, 'chain') - 0.08) / 0.2)); return M.CHAIN.slice(0, k + 1).map(c => c.name).join(' → '); }
      case 'bands': { const b = M.BANDS[M.beat(s, 'bands', M.BANDS.length).k]; return `पंक्ति B: 4 में से ${b.pts}`; }
      case 'tension': return `साफ़गोई ⟷ आत्मविश्वास
धुरी: “${M.TENSION.hinge}”`;
      case 'essay': { const p = M.ESSAY[M.beat(s, 'essay', M.ESSAY.length).k]; return `${p.text.split(/\s+/).length} शब्द
वाक्य ${p.s.join(', ')} को उद्धृत करता है`; }
      case 'score': return `A ${M.SCORE[0].pts} + B ${M.SCORE[1].pts} + C ${M.SCORE[2].pts} = ${M.EXAM.points} में से ${M.TOTAL}`;
      case 'traps': { const t = M.TRAPS[M.beat(s, 'traps', M.TRAPS.length).k]; return `${t.name}\nfix: ${t.fix}`; }
    }
    return '';
  },
});
