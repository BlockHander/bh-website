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
      case 'map': { const p = M.STOPS[M.stopNow(M.U(s, 'map'))]; return `der Rhein · ${M.COUNTRIES} देश
${p.de}: ${p.en}`; }
      case 'report': { const p = M.reportU(M.U(s, 'report')), k = p.b > 0.02 && p.back < 0.5 ? 1 : 0; return `${M.PASSES[k].name}\n${M.PASSES[k].listen}`; }
      case 'bike': { const r = M.SHARE.find(x => !x.route); return `मार्ग के साथ: हिस्सा दोगुने से ज़्यादा हुआ
${r.area}, मार्ग नहीं: ${r.before}% → ${r.after}%`; }
      case 'link': { const t = M.linkU(M.U(s, 'link')), n = t.filter(v => v > 0.9).length; return `${M.LINKS.length} में से ${n} दावे चार्ट से जुड़े
दोनों स्रोत, एक निष्कर्ष`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 && p.back < 0.5 ? `Trockenheit = ${M.CONTEXT.en}
${M.CONTEXT.parts.join(' + ')}` : "एक अज्ञात शब्द\nउसके आसपास के शब्द पढ़ें"; }
      case 'real': return M.realU(M.U(s, 'real')).go > 0.5 ? `${M.REAL.de}
wenn: क्रिया अंत में · मुख्य उपवाक्य: क्रिया पहले` : `${M.REAL.plainDe}
दो सादे उपवाक्य`;
      case 'hypo': { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return h ? `${M.HYPO.hypoDe}
काल्पनिक: अभी ऐसा नहीं है` : `${M.HYPO.realDe}
वास्तविक: ऐसा हो सकता है`; }
      case 'gen': { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return `${g.prep} ${g.gen.join(' ')}\n${g.en} · ${g.g}`; }
      case 'conn': { const p = M.connU(M.U(s, 'conn')), r = p.b > 0.5 ? 1 : 0, c = M.CONN[r], on = (r ? p.b : p.a) > 0.5 && p.back < 0.5; return `${on ? c.bDe : c.aDe}\n${on ? c.rule : `${c.from}: शब्द-क्रम वही रहता है`}`; }
      case 'sources': return `${M.SOURCES.length} स्रोत: Hörtext, Artikel, Infografik
2 अंकों के लिए तीनों का उपयोग कीजिए`;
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
