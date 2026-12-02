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
每件作品在其艺术家的出生地`;
      case 'horn': return `${M.HORN.panels} 块板,${M.HORN.in[0]} × ${M.HORN.in[1]} in
丙烯与油画棒`;
      case 'andro': return `${M.ANDRO.in.join(' × ')} in
麻布、树脂、木材`;
      case 'louvre': return `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in
第 1 床,共 ${M.LOUVRE.quilts} 床`;
      case 'paik': return `约 ${M.PAIK.tvs} 台
约 ${M.PAIK.neonFt} ft 霓虹灯管`;
      case 'stadia': return `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in
墨与丙烯`;
      case 'wall': return `名字排到 ${M.namesYear(u)}
${M.VVM.from} → ${M.VVM.to},从顶点到顶点`;
      case 'trees': return "纸上水墨\n湿接湿";
      case 'book': return `约 ${n0(M.BOOK.chars)} 个自造的字
没有一个能读`;
      case 'sherman': return `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm
《历史肖像》,${M.SHERMAN.series.join('–')}`;
      case 'earth': return `${M.EARTH.panels} 块板
${M.EARTH.sold} 年售出:A$${M.EARTH.price}`;
      case 'bilbao': return `${M.BILBAO.opened} 年开馆
约 ${M.BILBAO.sheets.toLocaleString('en-US')} 块钛板`;
      case 'pure': return `${M.PURE.musicians} 位乐师
玻璃上的照片`;
      case 'darky': return `约 ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft
剪纸与投影`;
      case 'shib': return `长 ${M.SHIB.m} m
${M.fillU(u) > 0.5 ? "已填平:留下一道疤痕" : 'open'}`;
      case 'maxxi': return `约 ${n0(M.MAXXI.m2)} m²
${M.MAXXI.prize} 年斯特灵奖`;
      case 'seeds': return `${M.SEEDS.n / 1e6} 百万颗葵花籽
超过 ${n0(M.SEEDS.artisans)} 位制作者`;
      case 'panther': return `${M.PANTHER.in.join(' × ')} in
限量 ${M.PANTHER.edition} 件`;
      case 'trade': return "哥伦布五百周年\n油彩与拼贴";
      case 'neshat': return "照片上的墨\n从右向左书写";
      case 'barber': return "哈特福德的一家理发店\n屏幕里:男人在哭";
      case 'pisupo': return "咸牛肉罐头\n真人大小";
      case 'wolf': return `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm
墨与石墨`;
      case 'swing': return `仿弗拉戈纳尔,${M.SWING.fragonard}
荷兰蜡染印花棉布`;
      case 'cloth': return `${M.ANATSUI.size}
铝与铜线`;
      case 'mantra': return "聚酯薄膜上的拼贴\n杂志剪页与颜料";
      case 'gates': return `${n0(M.GATES.n)} 道门,${M.GATES.miles} 英里
${M.GATES.days} 天,2005`;
      case 'crossing': return u > 0.5 && u < 0.97 ? "第二面:火" : "第一面:水";
    }
    return '';
  },
});
