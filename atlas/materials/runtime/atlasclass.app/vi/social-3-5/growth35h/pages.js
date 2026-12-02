// A growing nation, page by page: text on the left; for the figure the camera, the one lit thing and which scene's
// readout shows. Every date, number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const cam = (which, lon = -96, lat = 37) => ({ target: at(which, lon, lat), az: 0, el: 56, dist: 70 });

export const PAGES = [
  {
    kicker: "Chương 8", title: "Một quốc gia đang lớn mạnh", sub: "về phía tây đến Thái Bình Dương, và những người từ phương xa",
    body: `
      <p class="lede">Năm 1783, Hoa Kỳ chỉ mở rộng về phía tây đến sông Mississippi. Đến năm 1853, đất nước đã trải dài đến Thái Bình Dương.</p>
      <p>Hình lần lượt thêm từng mảnh đất:</p>
      ${rows(['year', 'land', 'from'], M.ACQ.map(([y, n, f]) => [y, n, f]))}
      <p>Phần lớn vùng đất này vốn là nhà của các quốc gia bản địa. Khi đất nước lớn lên, họ mất gần hết đất.</p>`,
    cam: cam('grow'), lit: 'land', look: { route: 0, lp: 0 }, scene: 'grow',
    fig: "Hoa Kỳ mở rộng, 1783–1853",
  },
  {
    kicker: "8.1 · Lớp 5", title: "Vụ mua Louisiana", sub: "đất nước rộng gấp đôi",
    body: `
      <p class="lede">Năm ${M.LOUISIANA.year}, Tổng thống ${M.LOUISIANA.president} mua Lãnh thổ Louisiana từ ${M.LOUISIANA.from} với giá $${M.LOUISIANA.price} triệu.</p>
      <p>Vùng đất này trải dài từ sông Mississippi đến dãy Rocky. Diện tích khoảng ${fmt(M.LOUISIANA.mi2)} dặm vuông, gần bằng cả đất nước trước đó (${fmt(M.LOUISIANA.before)}), nên Hoa Kỳ rộng gần gấp đôi.</p>
      <p>Vụ mua này cho đất nước cảng New Orleans, nên nông dân có thể chở nông sản xuôi sông Mississippi ra biển.</p>`,
    cam: cam('grow'), lit: 'purchase', look: { route: 0, lp: 1 }, scene: 'grow',
    fig: "Vụ mua Louisiana, 1803",
  },
  {
    kicker: "8.2 · Lớp 5", title: "Lewis và Clark", sub: "khám phá miền Tây, 1804–1806",
    body: `
      <p class="lede">Jefferson cử Meriwether Lewis và William Clark đi khám phá vùng đất mới và tìm đường ra Thái Bình Dương.</p>
      <p>Đoàn của họ, <b>Đoàn Khám phá</b> (Corps of Discovery), rời khỏi gần St. Louis vào ${M.LC.left}. Họ chèo thuyền ngược sông Missouri và vượt dãy Rocky.</p>
      <p><b>Sacagawea</b>, một phụ nữ người Lemhi Shoshone, đi cùng họ. Bà giúp họ nói chuyện với người Shoshone và kiếm ngựa để vượt núi.</p>
      <p>Họ đến Thái Bình Dương vào năm ${M.LC.pacific} và trở về St. Louis vào ${M.LC.back}. Họ mang về bản đồ và ghi chép về đất đai, cây cối, động vật và các quốc gia họ đã gặp.</p>`,
    cam: cam('routes', -106, 43), lit: 'lewis', look: { route: 0, lp: 0 }, scene: 'routes',
    fig: "Lộ trình của Lewis và Clark",
  },
  {
    kicker: "8.3 · Lớp 5", title: "Những con đường về phía tây và Cơn sốt vàng", sub: "xe ngựa có mui và những người đi tìm vàng",
    body: `
      <p class="lede">Vào những năm 1840, hàng nghìn gia đình chất đồ lên <b>xe ngựa có mui</b> và lên đường về phía tây trên <b>Đường mòn Oregon</b>.</p>
      <p>Con đường dài khoảng ${fmt(M.TRAIL.miles)} dặm, từ Independence, Missouri, đến Oregon. Chuyến đi mất ${M.TRAIL.months} tháng. Mọi người đến vì vùng đất canh tác màu mỡ.</p>
      <p>Vào ${M.TRAIL.gold}, người ta tìm thấy vàng ở Sutter’s Mill, California. Năm ${M.TRAIL.rush}, nhiều người đổ xô đến đó đến mức được gọi là <b>forty-niners</b> (những người đi tìm vàng). California lớn nhanh và trở thành một bang vào năm 1850.</p>`,
    cam: cam('routes', -106, 41.5), lit: 'oregon', look: { route: 1, lp: 0 }, scene: 'routes',
    fig: "Đường mòn Oregon, và vàng ở California",
  },
  {
    kicker: "8.4 · Lớp 5", title: "Các quốc gia bản địa bị buộc đi về phía tây", sub: "Con đường Nước mắt",
    body: `
      <p class="lede">Khi những người định cư muốn thêm đất, chính phủ đẩy các quốc gia bản địa ra khỏi đất của họ.</p>
      <p><b>Đạo luật Di dời người da đỏ</b> (Indian Removal Act) năm ${M.REMOVAL.act}, do Tổng thống Andrew Jackson kí, dẫn đến việc cưỡng bức di dời các quốc gia ${M.REMOVAL.nations.slice(0, -1).join(', ')} và ${M.REMOVAL.nations.at(-1)} từ vùng Đông Nam đến Lãnh thổ Da đỏ, nay là Oklahoma.</p>
      <p>Năm ${M.REMOVAL.march}, binh lính buộc người Cherokee đi bộ về phía tây giữa mùa đông. Khoảng ${fmt(M.REMOVAL.died)} người Cherokee đã chết. Cuộc hành trình này được gọi là <b>Con đường Nước mắt</b> (Trail of Tears).</p>
      <p>Quốc gia Cherokee xây dựng lại chính quyền của mình ở Oklahoma, nơi có thủ phủ của họ ngày nay.</p>`,
    cam: cam('routes', -89, 36), lit: 'tears', look: { route: 2, lp: 0 }, scene: 'routes',
    fig: "Con đường Nước mắt, 1838–39",
  },
  {
    kicker: "8.5 · Lớp 5", title: "Đường sắt và người nhập cư", sub: "gắn kết cả đất nước",
    body: `
      <p class="lede">Năm ${M.RAIL.act}, Quốc hội trả tiền cho hai công ty xây một tuyến đường sắt xuyên đất nước. Công ty Central Pacific xây về phía đông từ Sacramento; công ty Union Pacific xây về phía tây từ Omaha.</p>
      <p>Hàng nghìn công nhân người Hoa xây phần lớn tuyến Central Pacific, qua dãy Sierra Nevada hiểm trở. Nhiều công nhân người Ireland xây tuyến Union Pacific. Hai tuyến gặp nhau tại ${M.RAIL.place}, vào ${M.RAIL.met}. Chuyến đi xuyên đất nước từng mất nhiều tháng giờ chỉ mất khoảng một tuần.</p>
      <p>Hàng triệu <b>người nhập cư</b> đến Hoa Kỳ để tìm việc làm và tự do. Từ ${M.ELLIS.open} đến ${M.ELLIS.close}, hơn ${M.ELLIS.millions} triệu người trong số họ lần đầu đặt chân lên bờ ở <b>Đảo Ellis</b> (Ellis Island) tại Cảng New York.</p>`,
    cam: cam('routes', -96, 40), lit: 'rail', look: { route: 3, lp: 0 }, scene: 'routes',
    fig: "Đường sắt xuyên lục địa, và Đảo Ellis",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "Bắc Mỹ, khi Hoa Kỳ mở rộng về phía tây.", facts: () => [['from', '1783'], ['to', '1853']] },
  land: { text: "Vùng đất Hoa Kỳ nắm giữ; mảnh mới nhất nổi lên màu đỏ.", facts: s => { const a = M.acqAt(M.coverYear(c(s))); return a ? [['year', String(a[0])], ['latest', a[1]], ['from', a[2]]] : [['year', "trước năm 1783"]]; } },
  purchase: { text: "Vụ mua Louisiana: từ sông Mississippi đến dãy Rocky.", facts: () => [['year', String(M.LOUISIANA.year)], ['price', `$${M.LOUISIANA.price} triệu`], ['size', `khoảng ${fmt(M.LOUISIANA.mi2)} dặm vuông`]] },
  routemap: { text: "Hoa Kỳ ngày nay, với một tuyến đường của những năm 1800.", facts: () => [['routes', String(M.ROUTES.length)]] },
  lewis: { text: "Đoàn Khám phá: ngược sông Missouri, qua dãy Rocky, xuôi sông Columbia ra Thái Bình Dương.", facts: () => [['left', M.LC.left], ["đến Thái Bình Dương", M.LC.pacific], ['back', M.LC.back]] },
  oregon: { text: "Đường mòn Oregon, đi bộ bên cạnh những chiếc xe ngựa có mui.", facts: () => [['length', `khoảng ${fmt(M.TRAIL.miles)} dặm`], ['time', `${M.TRAIL.months} months`], ["tìm thấy vàng", M.TRAIL.gold]] },
  tears: { text: "Con đường Nước mắt: người Cherokee bị buộc rời quê hương đến Lãnh thổ Da đỏ.", facts: () => [['when', M.REMOVAL.march], ['died', `about ${fmt(M.REMOVAL.died)}`]] },
  rail: { text: "Hai tuyến đường sắt được xây hướng về nhau cho đến khi gặp nhau.", facts: () => [['met', M.RAIL.met], ['where', M.RAIL.place], ["Đảo Ellis", `${M.ELLIS.open}–${M.ELLIS.close}`]] },
};
