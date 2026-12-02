// Chapter 6 of US history: the Gilded Age (Period 6, 1865–1898), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pct = x => `${Math.round(x * 100)}%`, k = n => M.thousands(n);
const yr = y => `${Math.floor(y + 1e-3)}`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['west'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, still: reduced }),
  readout(s, page) {
    const T = key => M.T(s, key);
    switch (page.scene) {
      case 'rail': { const y = M.railYear(T('rail')); return `${yr(y)} · 鉄道は約${k(Math.round(M.trackAt(y) / 1000) * 1000)}マイル`; }
      case 'west': { const y = M.railYear(T('rail')); return `${yr(y)} · 鉄道は${k(Math.round(M.trackAt(y) / 1000) * 1000)}マイル
鉄道の終点へ北上する牛 · 鉱山と新興の町`; }
      case 'bison': { const y = M.bisonYear(T('bison')), d = M.dawesYear(T('bison')), L = LIVE.bison ? LIVE.bison() : null;
        const herd = y < 1830 ? "30～60百万頭（推定）" : y >= M.BISON.y1 ? `約1,000頭（${M.BISON.y1}年の調査）` : "減少中（調査なし）";
        return `バイソン、${yr(y)}年：${herd}
分割、${yr(d)}年：保留地のうち先住民の手に残るのは${pct(M.dawesKeep(T('bison')))}${L ? `（${L.total}区画中${L.left}）` : ''}`; }
      case 'south': { const u = M.cropU(T('south')); const st = u < 0.28 ? "綿花の栽培" : u < 0.5 ? `収穫：綿${M.CROP.bales}俵` : u < 0.65 ? `地主へ綿${M.CROP.bales * M.CROP.owner}俵（半分）` : u < 0.86 ? `担保の代金として商人へ綿${M.CROP.lien}俵` : "何も残らない：借金は持ち越される";
        return `${st}
ルイジアナ：黒人有権者${k(M.LA_REG[0][1])}（${M.LA_REG[0][0]}年）→${k(M.LA_REG[1][1])}（${M.LA_REG[1][0]}年）`; }
      case 'steel': return `${M.bessStep(T('steel'))}
アメリカの鉄鋼：${(M.STEEL[0][1] / 1e6).toFixed(2)}→${(M.STEEL[3][1] / 1e6).toFixed(2)}百万トン、${M.STEEL[0][0]}～${M.STEEL[3][0]}年`;
      case 'trust': { const y = M.stdYear(T('trust')); return `${yr(y)}：スタンダード・オイルがアメリカの石油の約${pct(M.stdShare(y))}を精製
カーネギー：鉱石からレールまで一人の所有者`; }
      case 'labor': { const y = M.laborYear(T('labor')), st = M.latest(M.STRIKES, y); return `${yr(y)}${st && y < st.y + 2.2 ? ` · ${st.name}: ${st.why}\n${st.end}` : ''}`; }
      case 'immig': { const d = Math.min(4, Math.floor(M.immD(T('immig')))); return `${M.DECADES[d]}：移民${k(M.IMM.total[d])}人
旧移民${k(M.oldN(d))} · 新移民${k(M.newN(d))}`; }
      case 'chinese': { const d = M.chnDecade(T('chinese')); return `${M.CHN_DEC[d]}：中国から${k(M.CHN[d])} · 日本から${k(M.JPN[d])}
排斥法${M.EXCL.y}年、ハルハウス${M.HULL}年`; }
      case 'city': return `${M.cityStep(T('city'))}
大学生：${k(M.COLLEGE[0][1])}（${M.COLLEGE[0][0]}年）→${k(M.COLLEGE[1][1])}（${M.COLLEGE[1][0]}年）`;
      case 'tenement': return `住民：${M.tenN(T('tenement'))}（${M.TEN.floors}階 × ${M.TEN.apts}戸）
リース、${M.RIIS.y}年：ニューヨーク市民の4分の3が共同住宅に暮らす`;
      case 'world': { const y = M.govYear(T('world')), e = M.latest(M.GOV, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      case 'vote': { const v = LIVE.vote ? LIVE.vote() : { ev: { B: 0, M: 0 }, oz: 0 }; return `選挙人票：ブライアン${Math.round(v.ev.B)} · マッキンリー${Math.round(v.ev.M)}（当選に必要なのは224）
金1オンス対銀${v.oz}オンス：釣り合うのは${Math.round(M.MARKET_RATIO)}付近で、${M.MINT_RATIO}ではない`; }
      case 'time': { const y = M.tlYear(T('time')), e = M.latest(M.EVENTS, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      default: return '';
    }
  },
});
