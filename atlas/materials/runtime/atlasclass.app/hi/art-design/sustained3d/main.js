// Chapter 5: the Sustained Investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const kind = p => p.kind === 'work' ? 'work' : p.kind === 'process' ? "प्रक्रिया का प्रलेखन" : 'detail';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallCount(M.U(s, 'wall')); return `${M.N_IMAGES} चित्रों में से ${k}${k ? `: ${kind(M.PLAN[k - 1])}` : ''}
पोर्टफ़ोलियो अंकों का ${Math.round(100 * M.SHARE.si)}%`; }
      case 'fields': { const w = M.fieldsU(M.U(s, 'fields')), [n, max] = M.FIELDS[1]; return `${n.toLowerCase()}: ${max} अक्षरों में से ${Math.round(M.EX_LEN[n] * w)}
आकार ${M.sizeStr(M.PLAN[M.EX_I])}`; }
      case 'practice': { const a = M.pracAt(M.U(s, 'practice')); return `प्रयास ${M.WOB.length} में से ${a.k + 1}, कुंडली ${M.COILS} में से ${a.coils}
डगमगाहट ±${M.WOB[a.k]} mm`; }
      case 'experiment': return `${M.TESTS[M.testAt(s).k].q}
नियंत्रण जैसा था वैसा रहता है`;
      case 'revise': { const u = M.U(s, 'revise'); return `${M.reviseStep(u)}
इच्छित अवस्था से अंतर ${Math.round(100 * M.gapOf(u))}%`; }
      case 'path': { const k = M.pathAt(M.U(s, 'path')), p = M.PLAN[k]; return `चित्र ${M.N_IMAGES} में से ${k + 1}: ${kind(p)}
आकार ${M.sizeStr(p)}`; }
      case 'writing': { const u = M.U(s, 'writing'); return M.DRAFTS.map((d, j) => `प्रॉम्प्ट ${j + 1}: ${M.PROMPT_MAX} अक्षरों में से ${M.charsAt(d, u)}`).join('\n'); }
      case 'rubric': { const { k, u } = M.rubAt(s); return `${M.ROWS.map(r => `${r.key} ${M.tokenAt(r, k, u).drop > 0.9 ? M.tokenAt(r, k, u).sc : '·'}`).join('  ')}
हर पंक्ति 1–3, अपने आप अंकित`; }
      case 'ai': { const k = M.aiAt(s).k; return k < M.STAGES.length ? `${M.STAGES[k]} में जनरेटिव AI: अनुमति है
उसे उद्धृत करें; प्रॉम्प्टों में वर्णन करें` : "अंतिम कृति में जनरेटिव AI: अनुमति नहीं\nकेवल विद्यार्थी के लिखे हिस्सों पर अंक"; }
    }
    return '';
  },
});
