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
      case 'cover': return `thế giới: ${M.WORLD_DENSITY} người trên km² đất (2022)
${M.coverNote(M.coverClass(c))}`;
      case 'maps': { const lat = M.tissotLat(c), rob = M.scales(M.robinson, 20 * Math.PI / 180, lat * Math.PI / 180).area;
        return `hình tròn ở ${Math.round(Math.abs(lat))}° ${lat < 0 ? 'S' : 'N'}: Mercator ${f1(M.mercArea(lat))}× diện tích của nó
Robinson ${f1(rob)}× · bản đồ đẳng diện tích 1.0×`; }
      case 'data': return `các lớp GIS ${M.gisSpread(c) > 0.5 ? 'apart' : 'overlaid'}: đất, sông Nile, dân cư, thành phố
Ai Cập ${Math.round(M.EGYPT.density)} người trên km²; nơi con người sống ≈ ${n(M.egyptValley())}`;
      case 'power': { const u = M.houseU(c) > 0.5; return `Hạ viện sau cuộc điều tra dân số ${u ? 2020 : 2010}
Texas ${u ? M.SEATS.TX : M.seats2010('TX')} ghế · New York ${u ? M.SEATS.NY : M.seats2010('NY')} ghế`; }
      case 'concepts': return `trên 100 người: ${M.shoppers(1)} đến từ cách 1 km, ${M.shoppers(5)} từ cách 5 km
số chuyến theo vòng: ${[1, 2, 3, 4, 5].map(M.ringTrips).join(' · ')}`;
      case 'hei': { const l = M.ditch(c); return `mương −${f1(-l)} m: cối xay nâng nước lên ${f1(-l)} m
${M.NL.below}% diện tích Hà Lan thấp hơn mực nước biển`; }
      case 'scale': return M.splitU(c) > 0.5 ? `các bang: Biden ${M.BIDEN.length} và DC, Trump ${M.TRUMP.length}
phiếu đại cử tri ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}` : `toàn quốc: Biden ${f1(M.share('biden'))}%, Trump ${f1(M.share('trump'))}%
${n(M.VOTE.total)} phiếu bầu`;
      case 'regions': return [`hình thức: miền Nam theo Cục Điều tra Dân số, ${M.SOUTH.length} bang và DC`, `chức năng: gắn với ${M.NODE.name} qua các dòng di chuyển hằng ngày`, "cảm nhận: miền Nam mà người ta hình dung"][M.regionNow(c)];
      default: return '';
    }
  },
});
