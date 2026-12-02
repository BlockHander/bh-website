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
      case 'map': { const p = M.mapU(M.U(s, 'map')); let k = -1; p.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? "세계유산 다섯 곳\n차례로 꽂힘" : `${M.SITES[k].name}\ninscribed ${M.SITES[k].year}`; }
      case 'tea': { const p = M.teaU(M.U(s, 'tea')); return p.back > 0.5 || p.a < 0.5 ? "산물 · 실천 · 관점" : p.c > 0.5 ? "관점: 一期一会" : p.b > 0.5 ? "실천: 茶道" : "산물: 茶碗"; }
      case 'survey': return `학생 ${M.SURVEY.n}명(가상)
${M.SURVEY.rows[M.SURVEY_KEY][1]}: ${M.SURVEY.rows[M.SURVEY_KEY][2]}%`;
      case 'museum': return `정점: ${M.MUSEUM.en_m[M.PEAK]}, ${M.MUSEUM.n[M.PEAK].toLocaleString('en-US')}
최저: ${M.MUSEUM.en_m[M.LOW]}, ${M.MUSEUM.n[M.LOW].toLocaleString('en-US')}`;
      case 'article': { const k = M.articleU(M.U(s, 'article')).k; return `${M.ARTICLE.parts[k][0]}\nsentence ${M.ARTICLE.parts[k][1].map(i => i + 1).join(', ')}`; }
      case 'haiku': return `${M.HAIKU.kana.map(r => r.length).join(' · ')}박자
${M.HAIKU.poet}, ${M.HAIKU.year}`;
      case 'kanji': return `${M.KANJI.map(k => k.k).join(' ')}
두 부품, 한 글자`;
      case 'adj': { const a = M.ADJ[M.turn(s, 'adj', M.ADJ.length).k]; return `${a.a} (${a.kind}): ${a.en}\n${a.forms.join(' · ')}`; }
      case 'clause': { const c = M.CLAUSES[M.clauseU(M.U(s, 'clause')).k]; return `${c.clause.join('')}${c.noun}\n${c.en}`; }
      case 'conn': { const v = M.connU(M.U(s, 'conn')); const k = v.filter(x => x > 0.5).length; return `문장 ${M.CONN.length}개 중 ${k}개
${M.CONN.filter(c => c.c).map(c => c.c).join(' · ')}`; }
      case 'research': { const n = M.researchU(M.U(s, 'research')).ties.filter(u => u > 0.99).length; return `요인 ${M.RESEARCH.length}개 중 ${n}개가
자료와 연결됨`; }
      case 'pres': { const k = M.presU(M.U(s, 'pres')).k; return `${M.PRES.parts[k].ja}: ${M.PRES.parts[k].name}
${M.PRES.talk}분 · ${M.PRES.points}점`; }
      case 'clock': { const t = M.clockU(M.U(s, 'clock')).t, c = M.CLOCK.find(x => t >= x.from && t < x.to) ?? M.CLOCK.at(-1); return `3:00 중 ${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}
${c.name}`; }
      case 'tone': return M.toneU(M.U(s, 'tone')).k ? "そうですか ↗\n정말?" : "そうですか ↘\n그렇군요";
    }
    return '';
  },
});
