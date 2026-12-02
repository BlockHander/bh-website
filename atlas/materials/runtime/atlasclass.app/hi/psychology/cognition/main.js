// Chapter 2: cognition, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stores': return `${M.STORE.n} उद्दीपक → ${M.STORE_ATT} पर ध्यान → ${M.STORE_LTM} कूटबद्ध
बहु-संग्रह मॉडल का एक उदाहरण`;
      case 'gestalt': { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return `${g.name}
${M.GRID * M.GRID} समान चकतियाँ`; }
      case 'attend': return `गिने गए पास: ${M.passCount(M.U(s, 'attend'))}
लगभग आधे लोगों ने गोरिल्ला देखा`;
      case 'depth': { const d = M.depthD(M.U(s, 'depth')); return `दूरी ${d.toFixed(1)} इकाई
अभिसरण ${M.convergence(d).toFixed(0)}°`; }
      case 'proto': { const p = M.PROBES[M.part(s, 'proto', 3).k]; return `क्या ${p.name} एक पक्षी है?
${p.yes ? 'yes, ' : ''}${p.speed}`; }
      case 'search': { const p = M.part(s, 'search', 2); return `${p.k ? 'heuristic' : 'algorithm'}: ${M.searchOpen(p.k, p.u)} जाँचें
${M.SEARCH.n} संभावनाओं में से`; }
      case 'coins': { const n = M.flipsLanded(M.U(s, 'coins')); return `${n ? `run: ${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : 'flipping'}
अगला उछाल: ${pc(M.P_HEADS)} चित`; }
      case 'wm': return `केंद्रीय कार्यकारी → ${M.WM[M.part(s, 'wm', 2).k].name.toLowerCase()}
${M.WM[M.part(s, 'wm', 2).k].text}`;
      case 'chunk': return M.chunkW(M.U(s, 'chunk')) < 0.5 ? `${M.LETTERS.length} अक्षर
विस्तार ${M.MILLER.span} ± ${M.MILLER.pm}` : `${M.CHUNKS.length} खंड
विस्तार ${M.MILLER.span} ± ${M.MILLER.pm}`;
      case 'serial': return M.serialU(M.U(s, 'serial')).late > 0.5 ? "देरी के बाद: नवीनता प्रभाव लुप्त\nकाल्पनिक आँकड़े" : "तुरंत याद किया: प्रथमता और नवीनता\nकाल्पनिक आँकड़े";
      case 'decay': { const t = M.decayT(M.U(s, 'decay')); return `देरी ${t.toFixed(1)} s, पुनरावृत्ति रुकी हुई
याद किया ${Math.round(M.recallAt(t))}% (उदाहरण)`; }
      case 'context': return `वही स्थान: ${M.CTX.filter(c => c.learn === c.test).map(c => c.words).join(', ')} शब्द
अलग स्थान: ${M.CTX.filter(c => c.learn !== c.test).map(c => c.words).join(', ')} (काल्पनिक)`;
      case 'forget': { const k = M.ebbShown(M.U(s, 'forget')); return k ? `${M.EBB_T[k - 1]} बाद: ${M.EBB[k - 1][1]}% बचत
एबिंगहॉस, 1885` : "पुनः सीखने में बचत\nएबिंगहॉस, 1885"; }
      case 'interfere': { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return `${g.name}\n${g.text}`; }
      case 'loftus': return `टूटा काँच देखा (वहाँ कोई नहीं था)
${M.GLASS.map(g => `${g.verb}: ${g.yes}/${g.n}`).join(' · ')}`;
      case 'g': return "प्रत्येक अंक = g + s\nएक उदाहरण";
      case 'normal': { const b = M.BANDS[M.part(s, 'normal', 3).k]; return `${M.IQ.mean - b.k * M.IQ.sd}–${M.IQ.mean + b.k * M.IQ.sd}: अंकों का ${b.pct}%
माध्य ${M.IQ.mean}, SD ${M.IQ.sd}`; }
      case 'target': return "पास-पास: विश्वसनीय\nलक्ष्य के केंद्र पर: वैध";
    }
    return '';
  },
});
