// Chapter 6: global contexts, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'rivers': return M.RIVERS.map(r => `${r.en}: लगभग ${r.km.toLocaleString('en-US')} km`).join('\n');
      case 'chart': { const r = M.POWER.rows[M.CHART_KEY]; return `${r[1]}: ${r[2]}% → ${r[3]}%
${M.POWER.years.join(' → ')} (काल्पनिक)`; }
      case 'read': return `मुख्य विचार: वाक्य ${M.ARTICLE.main + 1}
ब्योरे: वाक्य ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1}`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `${M.TALK.length} में से पंक्ति ${k + 1}
A ${M.STANCE[k][0] ? 'for' : 'against'} · B ${M.STANCE[k][1] ? 'for' : 'against'}`; }
      case 'synth': return `काम पर साइकिल: ${M.SYNTH.s2.map(r => `${r[1]}%`).join(' → ')}
${M.SYNTH.s2[0][0]}–${M.SYNTH.s2.at(-1)[0]}`;
      case 'infer': return `निहित: पंक्ति ${M.NOTICE.implied + 1}
${M.NOTICE.said}`;
      case 'build': return M.BUILD.parts.map(p => p[1].split(':')[0]).join(' → ');
      case 'pairs': { const g = M.PAIRS[M.pairsU(M.U(s, 'pairs')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'bei': return M.BEI.en[M.beiU(M.U(s, 'bei')).move > 0.5 && M.beiU(M.U(s, 'bei')).back < 0.5 ? 1 : 0];
      case 'seq': return "शुरुआत · मध्य · अंत\nमोड़: 突然, 没想到";
      case 'story': return `${M.STORY.pictures.length} चित्र, एक कहानी
8 अंक`;
      case 'rubric': return M.RUBRIC.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ');
      case 'type': { const t = M.TYPE[M.typeU(M.U(s, 'type')).k]; return `${pinyin(t.py)}: ${t.cands.join(' ')}\n${t.why}`; }
      case 'exam': return `Section I 50% · Section II 50%
श्रवण ${M.MC.listening.n}, ${M.MC.listening.minutes} मिनट में · पठन ${M.MC.reading.n}, ${M.MC.reading.minutes} मिनट में`;
    }
    return '';
  },
});
