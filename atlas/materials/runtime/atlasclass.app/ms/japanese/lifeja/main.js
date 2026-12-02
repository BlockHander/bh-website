// Chapter 5: contemporary life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'day': { const h = M.dayU(M.U(s, 'day')), b = M.BLOCKS.find(x => h >= x.t0 && h < x.t1); return `${M.hm(h)}\n${b ? `${b.ja}: ${b.en}` : 'between'}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "produk · amalan · perspektif" : p.c > 0.5 ? "perspektif: mengapa mereka melakukannya" : p.b > 0.5 ? "amalan: apa yang mereka lakukan" : "produk: apa yang mereka hasilkan"; }
      case 'sure': { const w = M.SURE[M.turn(s, 'sure', M.SURE.length).k]; return `${w.ja}: ${w.en}\n${w.eg}`; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')} pelajar (rekaan)
dalam kelab ${M.IN}% · tiada ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'give': { const g = M.GIVE[M.turn(s, 'give', M.GIVE.length).k]; return `${g.s}\n${g.en}`; }
      case 'teiru': { const t = M.TEIRU[M.teiruU(M.U(s, 'teiru')).k]; return `${t.s}\n${t.kind}`; }
      case 'phrases': { const p = M.PHRASES[M.turn(s, 'phrases', M.PHRASES.length).k]; return `${M.hm(p.t)} · ${p.ja}\n${p.en}`; }
      case 'compare': { const k = M.compareU(M.U(s, 'compare')).filter(v => v > 0.5).length; return k ? `${M.COMPARE[k - 1].ae}\n${M.COMPARE[k - 1].b}` : "Jepun · banyak sekolah di AS"; }
      case 'aizuchi': { const a = M.AIZUCHI[M.turn(s, 'aizuchi', M.AIZUCHI.length).k]; return `${a[0]}\n${a[1]}`; }
      case 'promo': return `${M.AD_PRICE.toLocaleString('en-US')} yen, hari bekerja, dua hidangan
bas ulang-alik dengan tempahan (要予約)`;
      case 'story': { const k = M.storyU(M.U(s, 'story')).filter(v => v > 0.5).length; return k ? `${k}: ${M.STORY.panels[k - 1].c}\n${M.STORY.panels[k - 1].en}` : "empat gambar, mengikut turutan"; }
      case 'email': { const k = M.emailU(M.U(s, 'email')).findIndex(v => v > 0.5); return k < 0 ? "empat bahagian" : `${M.REPLY[k].ja}\n${M.REPLY[k].en}`; }
      case 'write': { const m = M.writeU(M.U(s, 'write')); return `${m < M.WRITE.story ? 'story' : 'email'}: minit ${m.toFixed(1)}
${M.WRITE.minutes} minit untuk kedua-duanya`; }
    }
    return '';
  },
});
