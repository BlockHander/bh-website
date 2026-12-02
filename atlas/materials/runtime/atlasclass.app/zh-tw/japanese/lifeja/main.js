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
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "產物 · 做法 · 觀點" : p.c > 0.5 ? "觀念：他們為什麼這樣做" : p.b > 0.5 ? "習俗：他們做什麼" : "產品：他們製作什麼"; }
      case 'sure': { const w = M.SURE[M.turn(s, 'sure', M.SURE.length).k]; return `${w.ja}: ${w.en}\n${w.eg}`; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')}名學生（虛構）
有參加社團 ${M.IN}% · 沒有 ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'give': { const g = M.GIVE[M.turn(s, 'give', M.GIVE.length).k]; return `${g.s}\n${g.en}`; }
      case 'teiru': { const t = M.TEIRU[M.teiruU(M.U(s, 'teiru')).k]; return `${t.s}\n${t.kind}`; }
      case 'phrases': { const p = M.PHRASES[M.turn(s, 'phrases', M.PHRASES.length).k]; return `${M.hm(p.t)} · ${p.ja}\n${p.en}`; }
      case 'compare': { const k = M.compareU(M.U(s, 'compare')).filter(v => v > 0.5).length; return k ? `${M.COMPARE[k - 1].ae}\n${M.COMPARE[k - 1].b}` : "日本 · 美國許多學校"; }
      case 'aizuchi': { const a = M.AIZUCHI[M.turn(s, 'aizuchi', M.AIZUCHI.length).k]; return `${a[0]}\n${a[1]}`; }
      case 'promo': return `${M.AD_PRICE.toLocaleString('en-US')}日圓，平日，兩餐
接駁車需預約（要予約）`;
      case 'story': { const k = M.storyU(M.U(s, 'story')).filter(v => v > 0.5).length; return k ? `${k}: ${M.STORY.panels[k - 1].c}\n${M.STORY.panels[k - 1].en}` : "四張圖，依序排列"; }
      case 'email': { const k = M.emailU(M.U(s, 'email')).findIndex(v => v > 0.5); return k < 0 ? "四個部分" : `${M.REPLY[k].ja}\n${M.REPLY[k].en}`; }
      case 'write': { const m = M.writeU(M.U(s, 'write')); return `${m < M.WRITE.story ? 'story' : 'email'}：第 ${m.toFixed(1)} 分鐘
兩項共 ${M.WRITE.minutes} 分鐘`; }
    }
    return '';
  },
});
