// Chapter 3: art and creativity, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const p = M.mapU(M.U(s, 'map')); let k = -1; p.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? "पाँच विश्व धरोहर स्थल\nबारी-बारी से चिह्नित" : `${M.SITES[k].name}\ninscribed ${M.SITES[k].year}`; }
      case 'tea': { const p = M.teaU(M.U(s, 'tea')); return p.back > 0.5 || p.a < 0.5 ? "उत्पाद · प्रथा · दृष्टिकोण" : p.c > 0.5 ? "दृष्टिकोण: 一期一会" : p.b > 0.5 ? "व्यवहार: 茶道" : "उपज: 茶碗"; }
      case 'survey': return `${M.SURVEY.n} विद्यार्थी (काल्पनिक)
${M.SURVEY.rows[M.SURVEY_KEY][1]}: ${M.SURVEY.rows[M.SURVEY_KEY][2]}%`;
      case 'museum': return `शिखर: ${M.MUSEUM.en_m[M.PEAK]}, ${M.MUSEUM.n[M.PEAK].toLocaleString('en-US')}
सबसे निचला: ${M.MUSEUM.en_m[M.LOW]}, ${M.MUSEUM.n[M.LOW].toLocaleString('en-US')}`;
      case 'article': { const k = M.articleU(M.U(s, 'article')).k; return `${M.ARTICLE.parts[k][0]}\nsentence ${M.ARTICLE.parts[k][1].map(i => i + 1).join(', ')}`; }
      case 'haiku': return `${M.HAIKU.kana.map(r => r.length).join(' · ')} धड़कनें
${M.HAIKU.poet}, ${M.HAIKU.year}`;
      case 'kanji': return `${M.KANJI.map(k => k.k).join(' ')}
दो हिस्से, एक अक्षर`;
      case 'adj': { const a = M.ADJ[M.turn(s, 'adj', M.ADJ.length).k]; return `${a.a} (${a.kind}): ${a.en}\n${a.forms.join(' · ')}`; }
      case 'clause': { const c = M.CLAUSES[M.clauseU(M.U(s, 'clause')).k]; return `${c.clause.join('')}${c.noun}\n${c.en}`; }
      case 'conn': { const v = M.connU(M.U(s, 'conn')); const k = v.filter(x => x > 0.5).length; return `${M.CONN.length} में से ${k} वाक्य
${M.CONN.filter(c => c.c).map(c => c.c).join(' · ')}`; }
      case 'research': { const n = M.researchU(M.U(s, 'research')).ties.filter(u => u > 0.99).length; return `स्रोत से जुड़े
${M.RESEARCH.length} में से ${n} कारक`; }
      case 'pres': { const k = M.presU(M.U(s, 'pres')).k; return `${M.PRES.parts[k].ja}: ${M.PRES.parts[k].name}
${M.PRES.talk} मिनट · ${M.PRES.points} अंक`; }
      case 'clock': { const t = M.clockU(M.U(s, 'clock')).t, c = M.CLOCK.find(x => t >= x.from && t < x.to) ?? M.CLOCK.at(-1); return `3:00 में से ${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}
${c.name}`; }
      case 'tone': return M.toneU(M.U(s, 'tone')).k ? "そうですか ↗\nसच में?" : "そうですか ↘\nअच्छा, समझ गया";
    }
    return '';
  },
});
