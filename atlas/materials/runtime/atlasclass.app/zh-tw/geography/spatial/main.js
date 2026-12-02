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
      case 'cover': return `世界:每平方公里土地 ${M.WORLD_DENSITY} 人(2022 年)
${M.coverNote(M.coverClass(c))}`;
      case 'maps': { const lat = M.tissotLat(c), rob = M.scales(M.robinson, 20 * Math.PI / 180, lat * Math.PI / 180).area;
        return `位於 ${Math.round(Math.abs(lat))}° ${lat < 0 ? 'S' : 'N'} 的圓:麥卡托為其面積的 ${f1(M.mercArea(lat))} 倍
羅賓森 ${f1(rob)} 倍 · 等面積地圖 1.0 倍`; }
      case 'data': return `GIS 圖層 ${M.gisSpread(c) > 0.5 ? 'apart' : 'overlaid'}:土地、尼羅河、人口、城市
埃及每平方公里 ${Math.round(M.EGYPT.density)} 人;人口居住處 ≈ ${n(M.egyptValley())}`;
      case 'power': { const u = M.houseU(c) > 0.5; return `${u ? 2020 : 2010} 年人口普查後的眾議院
德州 ${u ? M.SEATS.TX : M.seats2010('TX')} 席 · 紐約 ${u ? M.SEATS.NY : M.seats2010('NY')} 席`; }
      case 'concepts': return `每 100 人:${M.shoppers(1)} 人來自 1 公里內,${M.shoppers(5)} 人來自 5 公里處
依圈層的行程:${[1, 2, 3, 4, 5].map(M.ringTrips).join(' · ')}`;
      case 'hei': { const l = M.ditch(c); return `溝渠 −${f1(-l)} 公尺:風車把水抬高 ${f1(-l)} 公尺
荷蘭有 ${M.NL.below}% 的土地低於海平面`; }
      case 'scale': return M.splitU(c) > 0.5 ? `各州:拜登 ${M.BIDEN.length} 與華盛頓特區,川普 ${M.TRUMP.length}
選舉人票 ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}` : `全國:拜登 ${f1(M.share('biden'))}%,川普 ${f1(M.share('trump'))}%
${n(M.VOTE.total)} 票`;
      case 'regions': return [`形式區域:人口普查局劃分的南方,${M.SOUTH.length} 個州與華盛頓特區`, `功能區域:因每日人流與 ${M.NODE.name} 相連`, "感知區域:人們想像中的南方"][M.regionNow(c)];
      default: return '';
    }
  },
});
