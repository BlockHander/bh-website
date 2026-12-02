// Chapter 5 of AP World History: Revolutions, c. 1750–1900, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${x.toFixed(1)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['rev', 'net'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'atl': { const y = M.atlYear(c), e = M.eventAt(y, ['rev']); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'revs': { const y = M.atlYear(c), r = M.revAt(y); return `${Math.round(y)}${r ? `\n${r.name}, ${r.y}: ${r.text}` : ''}`; }
      case 'books': { const y = M.bookYear(c), b = M.bookNow(y); return `${Math.round(y)}${b ? `\n${b.who}, ${b.title} (${b.y})\n${b.idea}` : ''}`; }
      case 'engine': { const r = M.coalShown(c); return `毎分${M.ENGINE.strokes / M.RUN * 60}ストローク(表示値)
${r ? `イギリスの石炭、${r[0]}年:約${r[1]}百万トン` : ' '}`; }
      case 'world': { const y = M.shareYear(c); return `${Math.round(y)}年:世界の製造業シェア
イギリス ${pc(M.shareAt('uk', y))} · アメリカ ${pc(M.shareAt('usa', y))}
中国 ${pc(M.shareAt('china', y))} · インド ${pc(M.shareAt('india', y))}`; }
      case 'net': { const y = M.netYear(c), r = M.routeNow(y); return `${Math.round(y)}${r ? `\n${r.y}: ${r.name}` : ''}`; }
      case 'state': { const y = M.stateYear(c); return `${Math.round(y)}\n${y < M.EGYPT.to + 1 && y >= M.EGYPT.from ? "エジプト:ムハンマド・アリーの国営工場" : y >= M.MEIJI.y ? "日本:明治政府が工業化を進める" : ' '}${y >= M.WITTE.transsib ? `
シベリア鉄道:${Math.round(100 * M.transsibU(y))}%完成` : ''}`; }
      case 'capital': return "資本:株主 → 取引所 → 会社\n見返り:配当が株主に戻る";
      case 'labor': { const y = M.labYear(c), h = M.hoursAt(y); return `${Math.round(y)}年:13〜18歳の法定労働時間は週${h ? `${h} hours` : "上限なし"}
${M.strikeOut(c) > 0.5 ? "労働者はストライキ中" : "工場は稼働中"}`; }
      case 'city': { const y = M.cityYear(c); return `${Math.round(y)}年:マンチェスター、人口約${Math.round(M.manchAt(y))},000人`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
