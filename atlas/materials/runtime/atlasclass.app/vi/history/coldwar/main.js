// Chapter 8 of US history: Cold War and civil rights, 1945–1980, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, NOW } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const k = x => Math.round(x).toLocaleString('en-US');
const yr = y => `${Math.floor(y)}`;

startBook({
  no: 8, PAGES, PLATES, equations: false, clock0: 11.5,   // open on the early 1960s, when the world's blocs are all drawn
  lookKeys: ['sun', 'cuba', 'vote', 'era'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const y = M.yearOf(page.scene, s);
    switch (page.scene) {
      case 'world': return `${yr(y)} · ${M.latest(M.HOT.map(h => [h[0], h[1]]), y, "liên minh thời chiến tan vỡ")}`;
      case 'europe': return `${M.monthOf(y)} · Triều Tiên: ${M.latest(M.KOREA_STEPS, y)} (phía LHQ giữ ${Math.round(100 * NOW.unShare)}%)
Châu Âu: ${M.latest(M.EUROPE_STEPS, y)} · viện trợ Marshall $${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(y)).toFixed(1)} tỉ · cầu hàng không ${M.airTons(y).toFixed(2)} Mt`;
      case 'red': return `${M.monthOf(y)} · ${M.latest(M.RED, y)}`;
      case 'sun': return `${yr(y)} · số trẻ sinh ${M.point(M.BIRTHS, y)[1].toFixed(2)} triệu (${M.point(M.BIRTHS, y)[0]})
California ${M.popAt('CA', Math.max(y, 1950)).toFixed(1)} triệu · Florida ${M.popAt('FL', Math.max(y, 1950)).toFixed(1)} triệu · New York ${M.popAt('NY', Math.max(y, 1950)).toFixed(1)} triệu`;
      case 'levit': return `${yr(y)} · hộ có TV (tháng 1 ${M.point(M.TV, y)[0]}): ${M.point(M.TV, y)[1].toFixed(1)}%
${M.latest(M.CULTURE, y, "Đạo luật GI và FHA cấp vốn cho những ngôi nhà mới")}`;
      case 'rights': return `${M.monthOf(y)} · ${M.latest(M.RIGHTS, y)}`;
      case 'cuba': return `Tháng 10 ${Math.floor(M.frac(y) * 365 - 273 + 1)}, 1962 · ${y < M.CRISIS.found ? "Các bức ảnh của U-2 được nghiên cứu" : y < M.CRISIS.speech ? "Các cố vấn của Kennedy tranh luận bí mật" : y < M.CRISIS.quarantine ? "Kennedy tuyên bố lệnh cách ly" : y < M.CRISIS.deal ? "lệnh cách ly có hiệu lực; các tàu quay đầu" : "Khrushchev đồng ý rút các tên lửa"}
đầu đạn, 1960: Mỹ ${k(M.interp(M.WARHEADS.us, 1960))} · Liên Xô ${k(M.interp(M.WARHEADS.su, 1960))}`;
      case 'viet': return `${M.monthOf(y)} · ${M.latest(M.VIET_STEPS, y)}
quân Mỹ ở Việt Nam: khoảng ${k(Math.round(M.troopsAt(y)) * 1000)}`;
      case 'great': return `${yr(y)} · sống dưới mức nghèo (${M.point(M.POVERTY, y)[0]}): ${M.point(M.POVERTY, y)[1].toFixed(1)}% người Mỹ; từ 65 tuổi trở lên (${M.point(M.POVERTY_OLD, y)[0]}): ${M.point(M.POVERTY_OLD, y)[1].toFixed(1)}%
Các đạo luật Xã hội Vĩ đại đến nay: ${M.lawsBy(y)}`;
      case 'vote': return `${M.monthOf(y)} · ${M.latest(M.STRUGGLE, y)}
Mississippi, người lớn không phải da trắng đã đăng ký: ${M.REG.MS[0]}% trước Đạo luật, ${M.REG.MS[1]}% sau (1967)`;
      case 'expand': return `${yr(y)} · ${M.LANES.flatMap(l => l.marks).filter(m => m[0] <= y).sort((a, b) => a[0] - b[0]).pop()?.[1] ?? "các phong trào bắt đầu"}`;
      case 'youth': return `${M.monthOf(y)} · ${M.latest(M.YOUTH, y)}
Gallup, ${M.monthOf(M.point(M.MISTAKE, y)[0])}: ${M.point(M.MISTAKE, y)[1]}% gọi đó là một sai lầm`;
      case 'env': return `${yr(y)} · ${M.latest(M.ENV, y)}${y >= 1970 ? `
dầu mỏ, trung bình ${M.point(M.OIL, y)[0]}: $${M.point(M.OIL, y)[1].toFixed(2)} một thùng` : ''}`;
      case 'era': return `${yr(y)} · ${M.latest(M.SOCIETY, y)}
ERA: ${M.eraCount(y)} trên ${M.ERA.need} bang · niềm tin vào chính phủ ${M.point(M.TRUST, y)[1]}% (${M.point(M.TRUST, y)[0]})`;
      case 'synth': return `${yr(y)} · ${NOW.pres}`;
      default: return '';
    }
  },
});
