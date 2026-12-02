// Regions of the United States, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const R = k => M.REGIONS.find(r => r.key === k);
const res = w => M.RESOURCES.find(r => r[0] === w);
const MAPCAM = which => ({ target: at(which, -96, 36.5), az: 0, el: 56, dist: 72 });

export const PAGES = [
  {
    kicker: "Chương 2", title: "Các vùng của Hoa Kỳ", sub: "đất, nước, tài nguyên và các bang",
    body: `
      <p class="lede">Hoa Kỳ có ${M.STATES} bang. Các nhà địa lí nhóm chúng thành các <b>vùng</b>: những khu vực mà các nơi trong đó có điểm chung.</p>
      <p>Một cách phổ biến dùng ${M.REGIONS.length} vùng: ${M.REGIONS.slice(0, -1).map(r => r.name).join(', ')} và ${M.REGIONS.at(-1).name}. Các bang trong một vùng nằm gần nhau và thường có chung địa hình, khí hậu và cách kiếm sống.</p>
      ${rows(['region', 'states'], M.REGIONS.map(r => [r.name, String(r.states.length)]))}
      <p>Không phải sách nào cũng vẽ ranh giới giống nhau. Một số sách xếp Delaware, Maryland hoặc West Virginia vào vùng khác. Alaska và Hawaii, nằm ngoài bản đồ này, thuộc miền Tây.</p>`,
    cam: MAPCAM('regions'), lit: 'region', look: {}, scene: 'regions',
    fig: "Năm vùng",
  },
  {
    kicker: '2.1 · Grade 4', title: "Núi và đồng bằng", sub: "hình dạng của đất",
    body: `
      <p class="lede"><b>Địa hình</b> là hình dạng tự nhiên của mặt đất, như núi, thung lũng hay đồng bằng.</p>
      <ul class="rules">
        <li><b>Dãy Rocky</b> chạy qua miền Tây. Chúng cao và gồ ghề.</li>
        <li><b>Dãy Appalachian</b> chạy qua miền Đông. Chúng già hơn nhiều, bị bào mòn nên thấp hơn và tròn hơn.</li>
        <li><b>Đại Bình nguyên</b> nằm giữa hai dãy núi: đất rộng và bằng phẳng, tốt cho trồng trọt và chăn nuôi gia súc.</li>
        <li>Một <b>đồng bằng ven biển</b> thấp và bằng phẳng chạy dọc Đại Tây Dương và Vịnh Mexico.</li>
      </ul>
      <p>Trong hình, đất càng cao thì càng nhô lên.</p>`,
    cam: MAPCAM('land'), lit: 'mountains', look: {}, scene: 'land',
    fig: "Các dãy núi và đồng bằng",
  },
  {
    kicker: "2.2 · Lớp 4", title: "Sông, hồ và bờ biển", sub: "nơi có nước",
    body: `
      <p class="lede"><b>Sông Mississippi</b> bắt đầu từ Hồ Itasca ở Minnesota và chảy về phía nam đến Vịnh Mexico.</p>
      <p>Nhiều con sông nhỏ hơn chảy vào nó. Thuyền và sà lan chở nông sản và hàng hóa dọc theo sông.</p>
      <p>Năm <b>Ngũ Đại Hồ</b> nằm giữa Hoa Kỳ và Canada: Superior, Michigan, Huron, Erie và Ontario. Hồ Michigan là hồ duy nhất nằm hoàn toàn trong Hoa Kỳ.</p>
      <p>Đất nước có bờ biển trên Thái Bình Dương, Đại Tây Dương và Vịnh Mexico. Nhiều thành phố lớn mọc lên ở ven biển, ven hồ và ven sông, nơi tàu thuyền có thể đến được.</p>`,
    cam: MAPCAM('land'), lit: 'river', look: {}, scene: 'land',
    fig: "Sông Mississippi chảy về phía nam",
  },
  {
    kicker: "2.3 · Lớp 4", title: "Tài nguyên thiên nhiên", sub: "đất và nước cho chúng ta những gì",
    body: `
      <p class="lede"><b>Tài nguyên thiên nhiên</b> là thứ từ thiên nhiên mà con người sử dụng, như nước, đất, cây hoặc dầu mỏ.</p>
      <ul class="rules">
        <li>Tài nguyên <b>tái tạo</b> mọc lại hoặc được thay thế: rừng, mùa màng, cá, gió và ánh sáng mặt trời.</li>
        <li>Tài nguyên <b>không tái tạo</b> mất hàng triệu năm để hình thành. Đã dùng rồi là hết: dầu mỏ, than đá và khí tự nhiên.</li>
      </ul>
      <p>Mỗi vùng dùng những gì mình có. Texas, thuộc ${R('southwest').name}, bơm nhiều dầu hơn bất kì bang nào khác. Wyoming, thuộc ${R('west').name}, khai thác nhiều than nhất. ${M.NAMES[res('Corn')[5]]} trồng ngô trên đất màu mỡ của ${R('midwest').name}. Washington trồng nhiều táo nhất. Maine nổi tiếng với tôm hùm.</p>`,
    cam: MAPCAM('res'), lit: 'nonrenew', look: {}, scene: 'res',
    fig: "Tài nguyên và nơi chúng đến từ đâu",
  },
  {
    kicker: "2.4 · Lớp 4", title: "Các bang và thủ phủ", sub: "mỗi bang được tổ chức như thế nào",
    body: `
      <p class="lede">Mỗi bang có một <b>thủ phủ</b>: thành phố nơi chính quyền của bang họp.</p>
      <p>Mọi bang hoạt động khá giống nhau. Mỗi bang có hiến pháp riêng, một <b>thống đốc</b> lãnh đạo, một <b>cơ quan lập pháp</b> đặt ra luật và các tòa án riêng.</p>
      <p>Thủ phủ không phải lúc nào cũng là thành phố lớn nhất:</p>
      ${rows(['state', 'capital', "thành phố lớn nhất"], M.CAPITALS.map(r => [M.NAMES[r[0]], r[1], r[4]]))}
      <p>Ở Ohio, thủ phủ và thành phố lớn nhất là một: Columbus.</p>`,
    cam: MAPCAM('caps'), lit: 'state', look: {}, scene: 'caps',
    fig: "Một bang, thủ phủ và thành phố lớn nhất của bang",
  },
];

const c = s => s.c;
export const PLATES = {
  regmap: { text: `Hoa Kỳ: ${M.STATES} bang.`, facts: () => [['states', String(M.STATES)], ['regions', String(M.REGIONS.length)]] },
  region: { text: "Vùng được nêu tên trong hình, tô sáng màu đỏ.", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['states', String(r.states.length)]]; } },
  landmap: { text: "Đất của Hoa Kỳ, với vùng đất cao nhô lên cao hơn.", facts: () => [['ranges', M.RANGES.length + ' shown']] },
  mountains: { text: "Dãy Rocky ở miền Tây và dãy Appalachian ở miền Đông, với Đại Bình nguyên ở giữa.", facts: () => M.RANGES.map(r => ['range', r.name]) },
  river: { text: "Sông Mississippi: từ Hồ Itasca, Minnesota, chảy về phía nam đến Vịnh Mexico.", facts: () => [['starts', "Hồ Itasca, Minnesota"], ['ends', "Vịnh Mexico"]] },
  resmap: { text: "Một số tài nguyên thiên nhiên đến từ đâu.", facts: () => [['shown', String(M.RESOURCES.length)]] },
  nonrenew: { text: "Không tái tạo: dầu mỏ và than đá mất hàng triệu năm để hình thành.", facts: () => M.RESOURCES.filter(r => r[1] === 'nonrenewable').map(r => [r[0], M.NAMES[r[5]]]) },
  renew: { text: "Tái tạo: mùa màng, cây và cá mọc lại nếu được dùng cẩn thận.", facts: () => M.RESOURCES.filter(r => r[1] === 'renewable').map(r => [r[0], M.NAMES[r[5]]]) },
  capmap: { text: "Năm mươi bang, mỗi bang có một thủ phủ.", facts: () => [['states', String(M.STATES)]] },
  state: { text: "Một bang, với chiếc đinh ghim ở thủ phủ.", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [['state', M.NAMES[r[0]]], ['capital', r[1]]]; } },
  city: { text: "Thành phố lớn nhất của bang, tính theo số dân.", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [["thành phố lớn nhất", r[4]]]; } },
};
