// Chapter 5: mental and physical health, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['ssri', 'expo'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'gas': { const t = M.gasT(M.U(s, 'gas')), p = M.phaseAt(t), r = M.gasR(t); return `${p ? p.name.toLowerCase() : "तनावकारक से पहले"}
प्रतिरोध ${r > M.GAS.normal + 0.05 ? 'above' : r < M.GAS.normal - 0.05 ? 'below' : 'at'} सामान्य`; }
      case 'stressors': return M.LIFE.map(i => `${M.SRRS[i].ev.toLowerCase()} ${M.SRRS[i].lcu}`).join(' · ') + `
जीवन-परिवर्तन इकाइयाँ (होम्स और राहे, ${M.SRRS_N} घटनाएँ)`;
      case 'coping': { const u = M.U(s, 'coping'); return `तनाव चरम का ${Math.round(100 * M.distress(u))}%
${M.copeU(u).act > 0.5 ? "सामना काम कर रहा है" : "तनावकारक आता है"}`; }
      case 'strengths': { const n = Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS); return `${M.N_STRENGTHS} में से ${n} शक्तियाँ
${M.VIRTUES.length} सद्गुण (VIA, 2004)`; }
      case 'bounce': return "प्रतिकूल घटना के बाद कार्यक्षमता\nसहनशीलता · पुनर्प्राप्ति · विकास (उदाहरणात्मक)";
      case 'shelf': { const c = M.CATS[M.catAt(s).k]; return `${c.name}\n${M.DSM.ed}, ${M.DSM.year}`; }
      case 'ds': { const st = M.stressAt(M.U(s, 'ds')); return `तनाव ${f1(st)}   सीमा ${M.THRESH}
${M.DIATH.length} में से ${M.crossed(st)} सीमा पार (काल्पनिक)`; }
      case 'synapse': return page.look.ssri ? "सेरोटोनिन: रीअपटेक रुका हुआ\nयह साइनैप्स में अधिक देर तक रहता है" : "डोपामाइन: मुक्त, बँधा, वापस सोख लिया गया\nडोपामाइन परिकल्पना";
      case 'mood': return `${M.MOOD.T} में से महीना ${Math.floor(M.moodT(M.U(s, 'mood')))}
उदाहरणात्मक उतार-चढ़ाव`;
      case 'anxiety': { const t = M.anxT(M.U(s, 'anxiety')); return `मिनट ${Math.floor(t)}: पलायन ${Math.round(M.escape(t))}, रुकना ${Math.round(M.expose(t))}
काल्पनिक रेटिंग, 0–100`; }
      case 'clusters': { const p = M.PDS[M.pdAt(s).k]; return `${p.name} व्यक्तित्व विकार
${M.CLUSTERS[p.c].name}: ${M.CLUSTERS[p.c].kind}`; }
      case 'talk': return `${M.talkStep(M.U(s, 'talk'))}
व्यक्ति-केंद्रित चिकित्सा (रोजर्स)`;
      case 'abc': { const p = M.abcU(M.U(s, 'abc')); return p.d < 0.5 ? "A → अतार्किक B → C" : "D: चुनौती दी गई → तार्किक B → नया C"; }
      case 'outcome': { const d = M.shiftAt(M.U(s, 'outcome')); return `प्रभाव आकार ${d.toFixed(2)}: अनुपचारित से बेहतर ${Math.round(100 * M.cdf(d))}%
स्मिथ और ग्लास ${M.SG.year}: ${M.SG.d}, ${M.SG_PCT}%`; }
    }
    return '';
  },
});
