// Chapter 4 of AP African American Studies: Movements and Debates, 1940s–2000s, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 24 : clock }),   // every run is 30 s: 0.8 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'world': { const y = M.worldYear(c), l = M.linkNow(y); return `${Math.round(y)} · 1950年から独立：${M.independentBy(y)}${l ? `\n${l.y}: ${l.what}` : ''}`; }
      case 'war': return `退役軍人局ローン、ミシシッピの13の都市、${M.LOANS.year}：${n(M.LOANS.total)}件中${n(M.loansShown(c))}件
黒人退役軍人へ：${M.LOANS.black}`;
      case 'brown': { const y = M.brownYear(c), e = M.lawAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'city': return "A “Best” · B “Still Desirable”\nC “Definitely Declining” · D “Hazardous”";
      case 'orgs': { const y = M.orgYear(c), r = M.REG.find(q => q.st === 'Miss.'); return `${Math.round(y)}
ミシシッピ、黒人の登録率：${r.before}%（1965年）→ ${r.after}%（1967年）`; }
      case 'women': return `ニューヨーク市の学校ボイコット、${M.WOMEN.boycott}
${n(M.WOMEN.boycotters)}人の児童生徒のうち${n(M.boycottShown(c) * M.BOYCOTT_PER)}人`;
      case 'songs': return M.callU(c) < 0.5 ? "コール:リーダーが詩句を歌い出す" : "レスポンス:合唱が応える";
      case 'power': { const r = M.rowNow(c); return `${r.name}
公民権運動:${r.cr}
ブラックパワー:${r.bp}`; }
      case 'inter': return M.meet(c) > 0.95 ? "人種×ジェンダー×階級:それらが交わるところ" : "人種、ジェンダー、階級";
      case 'data': return `家族の資産の中央値、${M.WEALTH.y}年:$${n(M.WEALTH.black)}(黒人)、$${n(M.WEALTH.white)}(白人)
黒人の選出公職者:約${n(M.OFFICIALS[0][1])}人(${M.OFFICIALS[0][0]}年)→約${n(M.OFFICIALS[1][1])}人(${M.OFFICIALS[1][0]}年)`;
      case 'culture': { const y = M.musicYear(c), g = M.GENRES.filter(q => q.y <= y).pop(); return `${Math.round(y)}${g ? `\nnewest: ${g.name}` : ''}`; }
      case 'future': { const y = M.futureYear(c), e = M.sciAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
