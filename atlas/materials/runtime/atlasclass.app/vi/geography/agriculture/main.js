// Chapter 5 of AP Human Geography: agriculture and rural land use (Unit 5), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => Math.floor(y), n = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 21 : clock }),   // every run is 30 s; at 21 most scenes hold their fullest moment
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const [k, , , w] = M.AG_PINS[M.agPin(c)]; return `lao động nông nghiệp, 2023: thế giới ${M.AG_WORLD}%
${w} ${M.AGEMP[k]}%`; }
      case 'systems': { const s = M.SYSTEMS[M.systemsLit(c)]; return `${s.name}: ${s.kind}, ${s.econ}\n${s.what}`; }
      case 'survey': { const k = M.calls[M.metesAt(c).k]; return `đoạn: ${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rod, đến ${k.to}
section ${M.surveyOrder(c)} trên ${M.PLSS.sections}, mỗi section ${M.PLSS.acres} mẫu Anh`; }
      case 'hearths': { const x = M.exchangeU(c); return x > 0.05 ? `sau ${M.COLUMBUS}: cuộc trao đổi Columbus` : `${n(Math.round(M.hearthAgo(c) / 100) * 100)} năm trước
các cái nôi đang canh tác: ${M.HEARTHS.filter(h => h.ago >= M.hearthAgo(c)).length} trên ${M.HEARTHS.length}`; }
      case 'second': { const y = M.secondYear(c); return `${Y(y)}   nông dân ${M.at(M.FARMERS, y).toFixed(1)}% lao động Hoa Kỳ
100 giạ lúa mì: ${y < 1830 ? '—' : `khoảng ${Math.round(M.at(M.WHEAT_H, y))} giờ công`}`; }
      case 'green': { const y = Math.min(Math.floor(M.greenYear(c) / 10) * 10, 2020); return `Lúa mì của Ấn Độ, ${y}–${String(y + 1).slice(2)}: ${M.at(M.WHEAT_IN, y)} triệu tấn
${M.val(M.WHEAT_IN, 1960)} triệu tấn năm 1960–61`; }
      case 'regions': { const p = M.PLACES[M.placeAt(c).k]; return `${p.name}: ${String(p.t).replace('-', '−')} °C, ${n(p.p)} mm mỗi năm
${p.farm}`; }
      case 'spatial': { const u = M.smooth(0.1, 0.9, M.farmsU(c)), a = M.FARMS[1935], b = M.FARMS[2022]; return `Hoa Kỳ có ${(a.n + (b.n - a.n) * u).toFixed(1)} triệu trang trại, trung bình ${Math.round(a.acres + (b.acres - a.acres) * u)} mẫu Anh
(1935 → 2022)`; }
      case 'thunen': { const k = M.freightK(c), d = M.probeD(c), b = M.best(d, k); return `cách ${Math.round(d)} km: ${b ? `${b.name.toLowerCase()}, ${Math.round(M.rent(b, d, k))} USD mỗi ha` : 'wilderness'}
cước vận tải ${Math.round(100 * k)}% so với ban đầu: chăn nuôi đại gia súc ra tới ${Math.round(M.edges(k)[3])} km`; }
      case 'global': return `cà phê nhân xanh, ${M.COFFEE_YEAR}: ${(M.COFFEE_WORLD / 1e6).toFixed(1)} triệu tấn
Brazil ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Brazil']))}%, Việt Nam ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Vietnam']))}%`;
      case 'impacts': return `${Math.round(M.SALT.years * M.saltU(c))} năm tưới mà không thoát nước
muối còn lại trên mặt đất khi nước bốc hơi`;
      case 'challenges': return `siêu thị C ${M.storeOpen(c) > 0.98 ? 'open' : M.storeOpen(c) < 0.02 ? 'closed' : 'closing'}
cá ${M.FISH.year}: nuôi ${M.FISH.farmed}, đánh bắt ${M.FISH.caught} triệu tấn`;
      case 'women': return `phụ nữ: ${M.WOMEN.labor}% lao động nông nghiệp (các nước đang phát triển)
năng suất của phụ nữ thấp hơn nam giới ${Math.round(100 * (1 - (1 + M.gapU(c) * M.WGAP / 100) / (1 + M.WGAP / 100)))}%`;
      default: return '';
    }
  },
});
