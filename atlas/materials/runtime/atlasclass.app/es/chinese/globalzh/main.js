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
      case 'rivers': return M.RIVERS.map(r => `${r.en}: unos ${r.km.toLocaleString('en-US')} km`).join('\n');
      case 'chart': { const r = M.POWER.rows[M.CHART_KEY]; return `${r[1]}: ${r[2]}% → ${r[3]}%
${M.POWER.years.join(' → ')} (hipotético)`; }
      case 'read': return `idea principal: oración ${M.ARTICLE.main + 1}
detalles: oraciones ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1}`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `línea ${k + 1} de ${M.TALK.length}
A ${M.STANCE[k][0] ? 'for' : 'against'} · B ${M.STANCE[k][1] ? 'for' : 'against'}`; }
      case 'synth': return `ir en bicicleta al trabajo: ${M.SYNTH.s2.map(r => `${r[1]}%`).join(' → ')}
${M.SYNTH.s2[0][0]}–${M.SYNTH.s2.at(-1)[0]}`;
      case 'infer': return `implícito: línea ${M.NOTICE.implied + 1}
${M.NOTICE.said}`;
      case 'build': return M.BUILD.parts.map(p => p[1].split(':')[0]).join(' → ');
      case 'pairs': { const g = M.PAIRS[M.pairsU(M.U(s, 'pairs')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'bei': return M.BEI.en[M.beiU(M.U(s, 'bei')).move > 0.5 && M.beiU(M.U(s, 'bei')).back < 0.5 ? 1 : 0];
      case 'seq': return "principio · desarrollo · final\nel giro: 突然, 没想到";
      case 'story': return `${M.STORY.pictures.length} imágenes, una historia
8 puntos`;
      case 'rubric': return M.RUBRIC.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ');
      case 'type': { const t = M.TYPE[M.typeU(M.U(s, 'type')).k]; return `${pinyin(t.py)}: ${t.cands.join(' ')}\n${t.why}`; }
      case 'exam': return `Sección I 50% · Sección II 50%
comprensión auditiva ${M.MC.listening.n} en ${M.MC.listening.minutes} min · lectura ${M.MC.reading.n} en ${M.MC.reading.minutes} min`;
    }
    return '';
  },
});
