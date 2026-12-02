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
      case 'map': { const p = M.mapU(M.U(s, 'map')); let k = -1; p.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? "lima Situs Warisan Dunia\nditandai bergiliran" : `${M.SITES[k].name}\ninscribed ${M.SITES[k].year}`; }
      case 'tea': { const p = M.teaU(M.U(s, 'tea')); return p.back > 0.5 || p.a < 0.5 ? "produk · praktik · perspektif" : p.c > 0.5 ? "perspektif: 一期一会" : p.b > 0.5 ? "praktik: 茶道" : "produk: 茶碗"; }
      case 'survey': return `${M.SURVEY.n} siswa (hipotetis)
${M.SURVEY.rows[M.SURVEY_KEY][1]}: ${M.SURVEY.rows[M.SURVEY_KEY][2]}%`;
      case 'museum': return `puncak: ${M.MUSEUM.en_m[M.PEAK]}, ${M.MUSEUM.n[M.PEAK].toLocaleString('en-US')}
terendah: ${M.MUSEUM.en_m[M.LOW]}, ${M.MUSEUM.n[M.LOW].toLocaleString('en-US')}`;
      case 'article': { const k = M.articleU(M.U(s, 'article')).k; return `${M.ARTICLE.parts[k][0]}\nsentence ${M.ARTICLE.parts[k][1].map(i => i + 1).join(', ')}`; }
      case 'haiku': return `${M.HAIKU.kana.map(r => r.length).join(' · ')} ketukan
${M.HAIKU.poet}, ${M.HAIKU.year}`;
      case 'kanji': return `${M.KANJI.map(k => k.k).join(' ')}
dua bagian, satu karakter`;
      case 'adj': { const a = M.ADJ[M.turn(s, 'adj', M.ADJ.length).k]; return `${a.a} (${a.kind}): ${a.en}\n${a.forms.join(' · ')}`; }
      case 'clause': { const c = M.CLAUSES[M.clauseU(M.U(s, 'clause')).k]; return `${c.clause.join('')}${c.noun}\n${c.en}`; }
      case 'conn': { const v = M.connU(M.U(s, 'conn')); const k = v.filter(x => x > 0.5).length; return `${k} dari ${M.CONN.length} kalimat
${M.CONN.filter(c => c.c).map(c => c.c).join(' · ')}`; }
      case 'research': { const n = M.researchU(M.U(s, 'research')).ties.filter(u => u > 0.99).length; return `${n} dari ${M.RESEARCH.length} faktor terikat
pada sumber`; }
      case 'pres': { const k = M.presU(M.U(s, 'pres')).k; return `${M.PRES.parts[k].ja}: ${M.PRES.parts[k].name}
${M.PRES.talk} menit · ${M.PRES.points} poin`; }
      case 'clock': { const t = M.clockU(M.U(s, 'clock')).t, c = M.CLOCK.find(x => t >= x.from && t < x.to) ?? M.CLOCK.at(-1); return `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')} dari 3:00
${c.name}`; }
      case 'tone': return M.toneU(M.U(s, 'tone')).k ? "そうですか ↗\noh ya?" : "そうですか ↘\noh begitu";
    }
    return '';
  },
});
