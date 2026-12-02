// Maps and the five themes, page by page: text on the left; for the figure on the right the camera, the one lit thing
// and which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Bản đồ và năm chủ đề địa lí", sub: "đọc bản đồ, và năm cách để nhìn một nơi",
    body: `
      <p class="lede"><b>Bản đồ</b> là bức vẽ một nơi nhìn từ trên cao xuống.</p>
      <p>Bản đồ này cho thấy nước Mỹ. Phía bắc ở trên cùng. <b>Hoa gió</b> (compass rose) chỉ bốn <b>hướng chính</b>: bắc, đông, nam và tây.</p>
      <p>Ở giữa các hướng đó là <b>các hướng phụ</b>: đông bắc, đông nam, tây nam và tây bắc. Hãy xem mũi tên đỏ gọi tên từng hướng một.</p>`,
    cam: { target: at('cover', -95, 36.5), az: 0, el: 58, dist: 84 }, lit: 'rose', look: { grid: 0 }, scene: 'cover',
    fig: "Nước Mỹ và một hoa gió",
  },
  {
    kicker: "1.1 · Lớp 3", title: "Các phần của bản đồ", sub: "tiêu đề, hoa gió, bảng chú giải và tỉ lệ",
    body: `
      <p class="lede">Hầu hết bản đồ đều có những phần giống nhau. Mỗi phần giúp bạn đọc bản đồ.</p>
      <ul class="rules">
        <li><b>Tiêu đề</b>: cho biết bản đồ thể hiện điều gì.</li>
        <li><b>Hoa gió</b>: chỉ các hướng.</li>
        <li><b>Bảng chú giải</b>, hay <b>chú thích</b>: cho biết mỗi kí hiệu có nghĩa là gì.</li>
        <li><b>Tỉ lệ</b>: cho biết các vật thật sự cách nhau bao xa.</li>
      </ul>
      <p>Trên bản đồ thị trấn này, bảng chú giải cho biết tòa nhà có mái tối màu là trường học. Người đi bộ rời nhà, đi ${M.EAST1} dãy nhà về phía đông, rồi ${M.NORTH1} dãy nhà về phía bắc để đến trường.</p>`,
    cam: { target: [ST.town + 2.2, 0, 0.6], az: 0, el: 50, dist: 50 }, lit: 'walk', look: { grid: 0 }, scene: 'town',
    fig: "Bản đồ một thị trấn: đường đi bộ đến trường",
  },
  {
    kicker: "1.2 · Lớp 3", title: "Tỉ lệ và khoảng cách", sub: "thật ra xa bao nhiêu?",
    body: `
      <p class="lede">Bản đồ nhỏ hơn nhiều so với nơi nó thể hiện. <b>Tỉ lệ</b> cho bạn biết nhỏ hơn bao nhiêu.</p>
      <p>Trên bản đồ này, một đoạn của thanh tỉ lệ ứng với ${M.SCALE.miles} dặm. Đặt thanh từ Millbrook đến Pine Hill. Nó vừa ${M.SCALE.lengths} lần.</p>
      <div class="eq">${M.SCALE.lengths} × ${M.SCALE.miles} dặm = ${M.MILES2} dặm</div>
      <p>Vậy hai thị trấn cách nhau khoảng ${M.MILES2} dặm. Một con đường quanh co thì dài hơn đường thẳng giữa hai nơi.</p>`,
    cam: { target: [ST.scale, 0, 0.4], az: 0, el: 46, dist: 42 }, lit: 'ruler', look: { grid: 0 }, scene: 'scale',
    fig: "Đo bằng thanh tỉ lệ",
  },
  {
    kicker: '1.3 · Grade 3', title: "Châu lục và đại dương", sub: "những phần đất và nước lớn nhất",
    body: `
      <p class="lede">Trái Đất có bảy <b>châu lục</b> và năm <b>đại dương</b>.</p>
      <p>Các châu lục, từ lớn nhất đến nhỏ nhất, là ${M.CONTINENTS.slice(0, -1).join(', ')} và ${M.CONTINENTS.at(-1)}. Châu Nam Cực, quanh Cực Nam, nằm bên dưới phần đáy của bản đồ này.</p>
      <p>Các đại dương, từ lớn nhất đến nhỏ nhất, là ${M.OCEANS.slice(0, -1).join(', ')} và ${M.OCEANS.at(-1)}. Khoảng 71 phần trăm bề mặt Trái Đất là nước.</p>
      <p>Hoa Kỳ nằm ở Bắc Mỹ. Hình làm sáng từng châu lục một.</p>`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'cont', look: { grid: 0 }, scene: 'world',
    fig: "Các châu lục và đại dương",
  },
  {
    kicker: "1.4 · Lớp 4", title: "Vĩ độ và kinh độ", sub: "một mạng lưới cho mỗi nơi một địa chỉ",
    body: `
      <p class="lede">Các đường <b>vĩ tuyến</b> và <b>kinh tuyến</b> tạo thành một mạng lưới phủ lên Trái Đất. Mỗi nơi đều có một vị trí trên đó.</p>
      <ul class="rules">
        <li>Các đường <b>vĩ độ</b> chạy theo hướng đông tây. Chúng cho biết một nơi cách <b>đường xích đạo</b> bao xa về phía bắc hay phía nam. Xích đạo là 0°.</li>
        <li>Các đường <b>kinh độ</b> chạy theo hướng bắc nam. Chúng cho biết một nơi cách <b>kinh tuyến gốc</b> bao xa về phía đông hay phía tây. Kinh tuyến gốc là 0° và đi qua London.</li>
      </ul>
      <p>Xích đạo chia Trái Đất thành <b>Bán cầu</b> Bắc và Bán cầu Nam. Kinh tuyến gốc giúp chia Trái Đất thành Bán cầu Tây và Bán cầu Đông.</p>
      ${rows(['city', 'latitude', 'longitude'], M.CITIES.map(c => [c.name, M.fmtLat(c.lat), M.fmtLon(c.lon)]))}`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'city', look: { grid: 1 }, scene: 'world',
    fig: "Xích đạo, kinh tuyến gốc và bốn thành phố",
  },
  {
    kicker: "1.5 · Lớp 3", title: "Năm chủ đề của địa lí", sub: "năm cách để nhìn một nơi",
    body: `
      <p class="lede">Các nhà địa lí đặt năm loại câu hỏi về một nơi. Đó là <b>năm chủ đề của địa lí</b>.</p>
      <ul class="rules">
        <li><b>Vị trí</b>: nó ở đâu? Vị trí chính xác giống như một địa chỉ. Vị trí tương đối thì so sánh: thị trấn nằm ở phía đông con sông.</li>
        <li><b>Địa điểm</b>: nó như thế nào? Đồi và sông là đặc điểm tự nhiên. Nhà và đường là đặc điểm do con người tạo ra.</li>
        <li><b>Tương tác giữa con người và môi trường</b>: con người và đất đai thay đổi lẫn nhau như thế nào? Nông dân cày ruộng. Người ta xây cầu để qua sông.</li>
        <li><b>Sự di chuyển</b>: con người, hàng hóa và ý tưởng đi lại như thế nào? Bằng xe tải, bằng thuyền, bằng điện thoại.</li>
        <li><b>Khu vực</b>: khu vực nào có điểm chung? Các trang trại phía đông con sông tạo thành một vùng nông nghiệp.</li>
      </ul>`,
    cam: { target: [ST.themes, 0.4, 0.2], az: 0, el: 36, dist: 50 }, lit: 'themes', look: { grid: 0 }, scene: 'themes',
    fig: "Một thung lũng sông, từng chủ đề một",
  },
];

const c = s => s.c;
export const PLATES = {
  usmap: { text: "Nước Mỹ nhìn từ trên cao. Trên hầu hết bản đồ, phía bắc ở trên cùng.", facts: () => [["phía trên của bản đồ", 'north']] },
  rose: { text: "Hoa gió chỉ các hướng. Mũi tên đỏ gọi tên từng hướng một.", facts: s => { const d = M.DIRS[M.dirAt(c(s)).k]; return [['pointing', `${d[0]} (${d[1]})`], ['cardinal', "B, Đ, N, T"], ['intermediate', "ĐB, ĐN, TN, TB"]]; } },
  town: { text: "Một thị trấn tự nghĩ ra. Các đường phố chạy theo hướng đông tây; các đại lộ chạy theo hướng bắc nam.", facts: () => [["dãy nhà theo chiều ngang", String(M.TOWN.cols - 1)]] },
  river: { text: "Trên hầu hết bản đồ, nước được vẽ màu xanh lam.", facts: () => [['symbol', "đường màu xanh lam"]] },
  school: { text: "Trường học: bảng chú giải cho thấy kí hiệu của nó, một tòa nhà có mái tối màu.", facts: () => [["tính từ nhà", `${M.EAST1} về phía đông, ${M.NORTH1} về phía bắc`]] },
  key: { text: "Bảng chú giải (key, hay legend) cho biết mỗi kí hiệu trên bản đồ có nghĩa là gì.", facts: () => [['symbols', "nhà, trường học, công viên, sông"]] },
  bar: { text: "Thanh tỉ lệ: mỗi đoạn trên đó ứng với một dãy nhà.", facts: () => [["1 đoạn", "1 dãy nhà"]] },
  rose1: { text: "Hoa gió. Phía bắc ở trên, nên phía đông ở bên phải.", facts: () => [['up', 'north'], ['right', 'east']] },
  walk: { text: `Đường đi bộ đến trường: ${M.EAST1} dãy nhà về phía đông, rồi ${M.NORTH1} dãy nhà về phía bắc.`, facts: s => { const w = M.walker(c(s)); return [['east', `${Math.floor(w.x + 1e-6)} trong ${M.EAST1} dãy nhà`], ['north', `${Math.floor(w.y + 1e-6)} trong ${M.NORTH1} dãy nhà`]]; } },
  county: { text: "Bản đồ một hạt với hai thị trấn tự nghĩ ra.", facts: () => [['towns', "Millbrook, Pine Hill"]] },
  bar2: { text: `Trên bản đồ này, một đoạn của thanh tỉ lệ ứng với ${M.SCALE.miles} dặm.`, facts: () => [["1 đoạn", `${M.SCALE.miles} miles`]] },
  ruler: { text: "Thanh tỉ lệ đặt nối đuôi nhau từ thị trấn này đến thị trấn kia.", facts: s => { const n = M.laid2(c(s)); return [["đoạn đã đặt", `${n} of ${M.SCALE.lengths}`], ['distance', `${n * M.SCALE.miles} miles`]]; } },
  world: { text: "Cả thế giới, trải phẳng trên giấy. Quả địa cầu thể hiện nó mà không bị kéo giãn.", facts: () => [['continents', String(M.CONTINENTS.length)], ['oceans', String(M.OCEANS.length)]] },
  cont: { text: "Châu lục là một trong bảy vùng đất lớn nhất của Trái Đất.", facts: s => [['lit', M.contAt(c(s))], ['largest', M.CONTINENTS[0]], ['smallest', M.CONTINENTS.at(-1)]] },
  equator: { text: "Xích đạo: vĩ độ 0°, đường nằm giữa Cực Bắc và Cực Nam.", facts: () => [['latitude', '0°']] },
  meridian: { text: "Kinh tuyến gốc: kinh độ 0°. Nó đi qua Greenwich, ở London.", facts: () => [['longitude', '0°']] },
  city: { text: "Vĩ độ và kinh độ của một thành phố: nơi hai đường của nó cắt nhau.", facts: s => { const cy = M.CITIES[M.cityAt(c(s)).k]; return [['city', cy.name], ['latitude', M.fmtLat(cy.lat)], ['longitude', M.fmtLon(cy.lon)]]; } },
  valley: { text: "Một thung lũng sông tự nghĩ ra: đồi, một con sông, một thị trấn, một con đường và các trang trại.", facts: () => [['themes', String(M.THEMES.length)]] },
  themes: { text: "Năm chủ đề của địa lí. Những vật màu đỏ thuộc chủ đề đang được đọc.", facts: s => { const t = M.THEMES[M.themeAt(c(s))]; return [['theme', t[0]], ['asks', t[1]]]; } },
};
