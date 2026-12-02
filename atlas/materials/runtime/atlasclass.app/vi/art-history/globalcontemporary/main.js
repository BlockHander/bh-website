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
mỗi tác phẩm tại nơi sinh của nghệ sĩ`;
      case 'horn': return `${M.HORN.panels} tấm, ${M.HORN.in[0]} × ${M.HORN.in[1]} in
acrylic và oilstick`;
      case 'andro': return `${M.ANDRO.in.join(' × ')} in
vải bố, nhựa, gỗ`;
      case 'louvre': return `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in
chăn 1 trong ${M.LOUVRE.quilts}`;
      case 'paik': return `khoảng ${M.PAIK.tvs} chiếc
khoảng ${M.PAIK.neonFt} ft đèn neon`;
      case 'stadia': return `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in
mực và acrylic`;
      case 'wall': return `các cái tên lên tới ${M.namesYear(u)}
${M.VVM.from} → ${M.VVM.to}, từ đỉnh đến đỉnh`;
      case 'trees': return "mực trên giấy\nướt trên ướt";
      case 'book': return `khoảng ${n0(M.BOOK.chars)} kí tự tự đặt
không ai đọc được`;
      case 'sherman': return `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm
History Portraits, ${M.SHERMAN.series.join('–')}`;
      case 'earth': return `${M.EARTH.panels} tấm
bán năm ${M.EARTH.sold}: A$${M.EARTH.price}`;
      case 'bilbao': return `khai trương ${M.BILBAO.opened}
khoảng ${M.BILBAO.sheets.toLocaleString('en-US')} tấm titan`;
      case 'pure': return `${M.PURE.musicians} nhạc công
ảnh trên kính`;
      case 'darky': return `khoảng ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft
giấy cắt và hình chiếu`;
      case 'shib': return `dài ${M.SHIB.m} m
${M.fillU(u) > 0.5 ? "đã được lấp: một vết sẹo còn lại" : 'open'}`;
      case 'maxxi': return `khoảng ${n0(M.MAXXI.m2)} m²
Giải Stirling ${M.MAXXI.prize}`;
      case 'seeds': return `${M.SEEDS.n / 1e6} triệu hạt
hơn ${n0(M.SEEDS.artisans)} người thực hiện`;
      case 'panther': return `${M.PANTHER.in.join(' × ')} in
bản in giới hạn ${M.PANTHER.edition} bản`;
      case 'trade': return "kỉ niệm Columbus tròn năm thế kỉ\nsơn dầu và cắt dán";
      case 'neshat': return "mực trên ảnh chụp\nviết từ phải sang trái";
      case 'barber': return "một tiệm cắt tóc ở Hartford\ncác màn hình: những người đàn ông khóc";
      case 'pisupo': return "những hộp thịt bò muối\nkích thước thật";
      case 'wolf': return `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm
mực và than chì`;
      case 'swing': return `theo Fragonard, ${M.SWING.fragonard}
vải bông in sáp Hà Lan`;
      case 'cloth': return `${M.ANATSUI.size}
nhôm và dây đồng`;
      case 'mantra': return "cắt dán trên Mylar\nhình cắt từ tạp chí, sơn";
      case 'gates': return `${n0(M.GATES.n)} cổng, ${M.GATES.miles} dặm
${M.GATES.days} ngày, 2005`;
      case 'crossing': return u > 0.5 && u < 0.97 ? "mặt hai: lửa" : "mặt một: nước";
    }
    return '';
  },
});
