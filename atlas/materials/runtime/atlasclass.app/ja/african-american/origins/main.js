// Chapter 1 of AP African American Studies: origins of the African diaspora, ~900 BCE–16th century, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['bantu', 'sudan', 'kongo'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 21 : clock }),   // every run is 30 s: 0.7 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'zones': { const z = M.zoneNow(c); return z ? `${z.name}\n${z.life}` : "5つの気候帯、5つの大河"; }
      case 'bantu': { const y = M.bantuYear(c), w = M.WAVES.filter(v => y >= v.d0).map(v => v.name); return `${M.yearText(y)}
バントゥー語話者が${w.length ? w[w.length - 1] : "故郷から"}へ移動`; }
      case 'anc': { const y = M.ancYear(c), e = M.ancEventAt(y); return `${M.yearText(y)}${e ? `\n${e.text}` : ''}`; }
      case 'sudan': { const y = M.sudYear(c), e = M.sudEventAt(y), em = M.empireAt(y); return `${Math.round(y)}: ${em.length ? em.join(', ') : "まだ帝国はない"}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'learn': return `北アメリカへ:約${Math.round(M.FAITH.christian * 100)}%がキリスト教社会から、
約${Math.round(M.FAITH.muslim * 100)}%がイスラム社会から`;
      case 'swahili': return M.frac(c / (M.RUN / 2)) < 0.5 ? `${M.MONSOON.out}
ダウ船がスワヒリ海岸へ向かう` : `${M.MONSOON.home}
ダウ船がアラビアとインドから帰る`;
      case 'kongo': { const y = M.koYear(c), e = M.koEventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'iberia': { const y = M.ibYear(c), e = M.ibEventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
