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
      case 'map': { const p = M.mapU(M.U(s, 'map')); let k = -1; p.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? "năm Di sản Thế giới\nđược ghim lần lượt" : `${M.SITES[k].name}\ninscribed ${M.SITES[k].year}`; }
      case 'tea': { const p = M.teaU(M.U(s, 'tea')); return p.back > 0.5 || p.a < 0.5 ? "sản phẩm · thực hành · quan điểm" : p.c > 0.5 ? "quan điểm: 一期一会" : p.b > 0.5 ? "thực hành: 茶道" : "sản phẩm: 茶碗"; }
      case 'survey': return `${M.SURVEY.n} học sinh (giả định)
${M.SURVEY.rows[M.SURVEY_KEY][1]}: ${M.SURVEY.rows[M.SURVEY_KEY][2]}%`;
      case 'museum': return `đỉnh: ${M.MUSEUM.en_m[M.PEAK]}, ${M.MUSEUM.n[M.PEAK].toLocaleString('en-US')}
đáy: ${M.MUSEUM.en_m[M.LOW]}, ${M.MUSEUM.n[M.LOW].toLocaleString('en-US')}`;
      case 'article': { const k = M.articleU(M.U(s, 'article')).k; return `${M.ARTICLE.parts[k][0]}\nsentence ${M.ARTICLE.parts[k][1].map(i => i + 1).join(', ')}`; }
      case 'haiku': return `${M.HAIKU.kana.map(r => r.length).join(' · ')} nhịp
${M.HAIKU.poet}, ${M.HAIKU.year}`;
      case 'kanji': return `${M.KANJI.map(k => k.k).join(' ')}
hai bộ phận, một chữ`;
      case 'adj': { const a = M.ADJ[M.turn(s, 'adj', M.ADJ.length).k]; return `${a.a} (${a.kind}): ${a.en}\n${a.forms.join(' · ')}`; }
      case 'clause': { const c = M.CLAUSES[M.clauseU(M.U(s, 'clause')).k]; return `${c.clause.join('')}${c.noun}\n${c.en}`; }
      case 'conn': { const v = M.connU(M.U(s, 'conn')); const k = v.filter(x => x > 0.5).length; return `${k} trên ${M.CONN.length} câu
${M.CONN.filter(c => c.c).map(c => c.c).join(' · ')}`; }
      case 'research': { const n = M.researchU(M.U(s, 'research')).ties.filter(u => u > 0.99).length; return `${n} trên ${M.RESEARCH.length} yếu tố đã nối
với một nguồn`; }
      case 'pres': { const k = M.presU(M.U(s, 'pres')).k; return `${M.PRES.parts[k].ja}: ${M.PRES.parts[k].name}
${M.PRES.talk} phút · ${M.PRES.points} điểm`; }
      case 'clock': { const t = M.clockU(M.U(s, 'clock')).t, c = M.CLOCK.find(x => t >= x.from && t < x.to) ?? M.CLOCK.at(-1); return `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')} trên 3:00
${c.name}`; }
      case 'tone': return M.toneU(M.U(s, 'tone')).k ? "そうですか ↗\nthật sao?" : "そうですか ↘\nà ra vậy";
    }
    return '';
  },
});
