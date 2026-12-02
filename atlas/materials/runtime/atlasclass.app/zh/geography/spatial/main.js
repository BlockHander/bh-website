// Chapter 1 of AP Human Geography: thinking geographically (Unit 1), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');
const f1 = x => x.toFixed(1);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // every run is 30 s; at 13.2 every class is up, the circle is far north, the layers are together, the House is 2020's,
  // the states are split, and the functional region is showing
  state: (clock, reduced) => ({ c: reduced ? 13.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': return `世界：每平方公里土地${M.WORLD_DENSITY}人（2022）
${M.coverNote(M.coverClass(c))}`;
      case 'maps': { const lat = M.tissotLat(c), rob = M.scales(M.robinson, 20 * Math.PI / 180, lat * Math.PI / 180).area;
        return `圆位于${Math.round(Math.abs(lat))}° ${lat < 0 ? 'S' : 'N'}：墨卡托投影下面积为${f1(M.mercArea(lat))}×
罗宾逊${f1(rob)}× · 等积地图1.0×`; }
      case 'data': return `GIS图层${M.gisSpread(c) > 0.5 ? 'apart' : 'overlaid'}：陆地、尼罗河、人口、城市
埃及每平方公里${Math.round(M.EGYPT.density)}人；人口居住地 ≈ ${n(M.egyptValley())}`;
      case 'power': { const u = M.houseU(c) > 0.5; return `${u ? 2020 : 2010}年人口普查之后的众议院
得克萨斯州${u ? M.SEATS.TX : M.seats2010('TX')}席 · 纽约州${u ? M.SEATS.NY : M.seats2010('NY')}席`; }
      case 'concepts': return `每100人中：${M.shoppers(1)}人来自1公里内，${M.shoppers(5)}人来自5公里内
按圈层的出行：${[1, 2, 3, 4, 5].map(M.ringTrips).join(' · ')}`;
      case 'hei': { const l = M.ditch(c); return `沟渠 −${f1(-l)}米：风车把水提升${f1(-l)}米
荷兰有${M.NL.below}%的国土低于海平面`; }
      case 'scale': return M.splitU(c) > 0.5 ? `各州：拜登${M.BIDEN.length}个和华盛顿特区，特朗普${M.TRUMP.length}个
选举人票${M.VOTE.ev.biden}–${M.VOTE.ev.trump}` : `全国：拜登${f1(M.share('biden'))}%，特朗普${f1(M.share('trump'))}%
${n(M.VOTE.total)}张选票`;
      case 'regions': return [`形式区域：人口普查局划定的南部，${M.SOUTH.length}个州和华盛顿特区`, `功能区域：与${M.NODE.name}通过日常流动联系在一起`, "感知区域：人们想象中的南部"][M.regionNow(c)];
      default: return '';
    }
  },
});
