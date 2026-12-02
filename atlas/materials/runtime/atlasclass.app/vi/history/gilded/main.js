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
      case 'rail': { const y = M.railYear(T('rail')); return `${yr(y)} · khoảng ${k(Math.round(M.trackAt(y) / 1000) * 1000)} dặm đường sắt`; }
      case 'west': { const y = M.railYear(T('rail')); return `${yr(y)} · ${k(Math.round(M.trackAt(y) / 1000) * 1000)} dặm đường sắt
gia súc lên phía bắc đến các ga đường sắt · mỏ và thị trấn bùng nổ`; }
      case 'bison': { const y = M.bisonYear(T('bison')), d = M.dawesYear(T('bison')), L = LIVE.bison ? LIVE.bison() : null;
        const herd = y < 1830 ? "30–60 triệu (ước tính)" : y >= M.BISON.y1 ? `khoảng 1,000 (điều tra ${M.BISON.y1})` : "đang giảm (không được đếm)";
        return `bò rừng, ${yr(y)}: ${herd}
chia lô, ${yr(d)}: ${pct(M.dawesKeep(T('bison')))} khu bảo tồn vẫn do người da đỏ nắm giữ${L ? ` (${L.left} trong ${L.total} lô)` : ''}`; }
      case 'south': { const u = M.cropU(T('south')); const st = u < 0.28 ? "bông đang lớn" : u < 0.5 ? `thu hoạch: ${M.CROP.bales} kiện` : u < 0.65 ? `${M.CROP.bales * M.CROP.owner} kiện cho chủ đất (một nửa)` : u < 0.86 ? `${M.CROP.lien} kiện cho thương nhân để trả nợ thế chấp mùa màng` : "không còn gì: nợ chuyển sang năm sau";
        return `${st}
Louisiana: ${k(M.LA_REG[0][1])} cử tri da đen (${M.LA_REG[0][0]}) → ${k(M.LA_REG[1][1])} (${M.LA_REG[1][0]})`; }
      case 'steel': return `${M.bessStep(T('steel'))}
Thép Hoa Kỳ: ${(M.STEEL[0][1] / 1e6).toFixed(2)} → ${(M.STEEL[3][1] / 1e6).toFixed(2)} triệu tấn, ${M.STEEL[0][0]}–${M.STEEL[3][0]}`;
      case 'trust': { const y = M.stdYear(T('trust')); return `${yr(y)}: Standard Oil lọc khoảng ${pct(M.stdShare(y))} dầu của Hoa Kỳ
Carnegie: một chủ sở hữu từ quặng đến đường ray`; }
      case 'labor': { const y = M.laborYear(T('labor')), st = M.latest(M.STRIKES, y); return `${yr(y)}${st && y < st.y + 2.2 ? ` · ${st.name}: ${st.why}\n${st.end}` : ''}`; }
      case 'immig': { const d = Math.min(4, Math.floor(M.immD(T('immig')))); return `${M.DECADES[d]}: ${k(M.IMM.total[d])} người nhập cư
cũ ${k(M.oldN(d))} · mới ${k(M.newN(d))}`; }
      case 'chinese': { const d = M.chnDecade(T('chinese')); return `${M.CHN_DEC[d]}: từ Trung Quốc ${k(M.CHN[d])} · từ Nhật Bản ${k(M.JPN[d])}
Đạo luật Loại trừ ${M.EXCL.y}; Hull House ${M.HULL}`; }
      case 'city': return `${M.cityStep(T('city'))}
sinh viên đại học: ${k(M.COLLEGE[0][1])} (${M.COLLEGE[0][0]}) → ${k(M.COLLEGE[1][1])} (${M.COLLEGE[1][0]})`;
      case 'tenement': return `cư dân: ${M.tenN(T('tenement'))} (${M.TEN.floors} tầng × ${M.TEN.apts} căn hộ)
Riis, ${M.RIIS.y}: ba phần tư người New York sống trong chung cư`;
      case 'world': { const y = M.govYear(T('world')), e = M.latest(M.GOV, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      case 'vote': { const v = LIVE.vote ? LIVE.vote() : { ev: { B: 0, M: 0 }, oz: 0 }; return `phiếu đại cử tri: Bryan ${Math.round(v.ev.B)} · McKinley ${Math.round(v.ev.M)} (cần 224 để thắng)
1 ounce vàng so với ${v.oz} ounce bạc: cân bằng gần ${Math.round(M.MARKET_RATIO)}, không phải ${M.MINT_RATIO}`; }
      case 'time': { const y = M.tlYear(T('time')), e = M.latest(M.EVENTS, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      default: return '';
    }
  },
});
