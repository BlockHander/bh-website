// Unit 10 of AP Art History: global contemporary art, 1980 CE to the present, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = n => n.toLocaleString('en-US');
startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${Math.floor(M.mapYear(u))}
每件作品位於其藝術家的出生地`;
      case 'horn': return `${M.HORN.panels} 塊嵌板,${M.HORN.in[0]} × ${M.HORN.in[1]} in
壓克力與油性蠟筆`;
      case 'andro': return `${M.ANDRO.in.join(' × ')} in
粗麻布、樹脂、木頭`;
      case 'louvre': return `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in
第 1 件被單,共 ${M.LOUVRE.quilts} 件`;
      case 'paik': return `約 ${M.PAIK.tvs} 台
約 ${M.PAIK.neonFt} ft 的霓虹燈`;
      case 'stadia': return `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in
墨與壓克力`;
      case 'wall': return `名字多達 ${M.namesYear(u)}
${M.VVM.from} → ${M.VVM.to},由頂點到頂點`;
      case 'trees': return "紙上水墨\n濕中疊濕";
      case 'book': return `約 ${n0(M.BOOK.chars)} 個自創的字
沒有一個能讀`;
      case 'sherman': return `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} 公分
《歷史肖像》,${M.SHERMAN.series.join('–')}`;
      case 'earth': return `${M.EARTH.panels} 塊畫板
${M.EARTH.sold} 年售出:A$${M.EARTH.price}`;
      case 'bilbao': return `${M.BILBAO.opened} 年開幕
約 ${M.BILBAO.sheets.toLocaleString('en-US')} 片鈦板`;
      case 'pure': return `${M.PURE.musicians} 位樂手
玻璃上的照片`;
      case 'darky': return `約 ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} 英尺
剪紙與投影`;
      case 'shib': return `長 ${M.SHIB.m} 公尺
${M.fillU(u) > 0.5 ? "已填補:留下一道疤痕" : 'open'}`;
      case 'maxxi': return `約 ${n0(M.MAXXI.m2)} 平方公尺
${M.MAXXI.prize} 年史特靈獎`;
      case 'seeds': return `${M.SEEDS.n / 1e6} 百萬顆種子
超過 ${n0(M.SEEDS.artisans)} 位製作者`;
      case 'panther': return `${M.PANTHER.in.join(' × ')} 英寸
版數 ${M.PANTHER.edition}`;
      case 'trade': return "哥倫布抵達美洲五百週年\n油彩與拼貼";
      case 'neshat': return "照片上的墨跡\n由右向左書寫";
      case 'barber': return "哈特福的一家理髮店\n螢幕:男人哭泣";
      case 'pisupo': return "玉米牛肉罐頭\n與真物等大";
      case 'wolf': return `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} 公分
墨與石墨`;
      case 'swing': return `仿弗拉戈納爾,${M.SWING.fragonard}
荷蘭蠟染印花棉布`;
      case 'cloth': return `${M.ANATSUI.size}
鋁與銅線`;
      case 'mantra': return "聚酯薄膜上的拼貼\n雜誌剪貼、顏料";
      case 'gates': return `${n0(M.GATES.n)} 道門,${M.GATES.miles} 英里
${M.GATES.days} 天,2005`;
      case 'crossing': return u > 0.5 && u < 0.97 ? "第二面:火" : "第一面:水";
    }
    return '';
  },
});
