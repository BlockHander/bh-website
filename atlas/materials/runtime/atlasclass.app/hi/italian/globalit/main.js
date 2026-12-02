// Chapter 6: global contexts, on the shared book.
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
      case 'map': { const p = M.PLACES[M.mapAt(M.U(s, 'map')).k]; return `${p.it}\n${p.has.join(' and ')}`; }
      case 'report': { const p = M.reportU(M.U(s, 'report')), k = p.b > 0.02 && p.back < 0.5 ? 1 : 0; return `${M.PASSES[k].name}\n${M.PASSES[k].listen}`; }
      case 'cable': { const r = M.COMMUTE.find(x => !x.cable); return `स्टेशन के साथ: लगभग आधा समय
${r.quarter}, स्टेशन नहीं: ${r.before} → ${r.after} मिनट`; }
      case 'link': { const t = M.linkU(M.U(s, 'link')), n = t.filter(v => v > 0.9).length; return `${M.LINKS.length} में से ${n} दावे चार्ट से जुड़े
दोनों स्रोत, एक निष्कर्ष`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 && p.back < 0.5 ? `siccità = ${M.CONTEXT.en}
“mesi di” और “razionare l’acqua” से` : "एक अज्ञात शब्द\nउसके आसपास के शब्द पढ़ें"; }
      case 'real': return `se + वर्तमान → भविष्य
${M.REAL.en}`;
      case 'hypo': { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return `${h.words.join(' ')}\n${h.mood}`; }
      case 'imperf': { const k = M.turn(s, 'imperf', 6).k; return `${M.PERSONS[k]}\n${M.VERBS.map(v => M.imperf(v, k)).join(' · ')}`; }
      case 'conn': { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return `${c.a} ${c.c} ${c.b}\n${c.rel}`; }
      case 'sources': return `${M.SOURCES.length} स्रोत: ऑडियो, लेख, चार्ट
2 अंकों के लिए तीनों का उपयोग करें`;
      case 'claims': return `${M.CLAIMS.length} दावे, हर एक अपने प्रमाण के साथ
तीसरा रियायत देता है, फिर उत्तर देता है`;
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return `${M.PARAS.length} paragraphs\n${k < 0 ? "ढेर" : M.PARAS[k].name}`; }
      case 'rubric': { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return `${r.row} · ${r.name}: ${M.TOTAL} में से ${r.pts}
${r.need}`; }
      case 'timing': { const m = M.timingAt(M.U(s, 'timing')); let a = 0; const p = M.PLAN.find(x => (a += x.min) > m) ?? M.PLAN.at(-1); return `${M.MINUTES} में से मिनट ${Math.floor(m)}
${p.name}`; }
    }
    return '';
  },
});
