// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, name and step comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.4, dz = 0, az = 0, el = 40 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "Chương 3", title: "Bản đồ và quả địa cầu", sub: "bảng chú giải bản đồ, phương hướng, đất và nước",
    body: `
      <p class="lede"><b>Quả địa cầu</b> là mô hình của Trái Đất. Nó tròn, giống như Trái Đất.</p>
      <p>Màu xanh lam là nước. Màu trắng là đất liền. Chiếc ghim đỏ ở nước Mỹ.</p>
      <p>Phần lớn Trái Đất được nước bao phủ: khoảng ${M.WATER} phần trong 100 phần.</p>`,
    cam: cam('open', 24, { dy: 0, el: 10 }), lit: 'here0', look: {}, scene: 'open',
    fig: "Trái Đất là một quả địa cầu",
  },
  {
    kicker: '3.1', title: "Một bức tranh nhìn từ trên cao", sub: "bản đồ là gì",
    body: `
      <p class="lede"><b>Bản đồ</b> là bức vẽ một nơi, nhìn từ trên cao xuống.</p>
      <p>Hãy nghĩ đến một chú chim bay trên một thị trấn. Nó thấy nóc nhà, ngọn cây và những con đường.</p>
      <p>Hãy xem thị trấn trở nên phẳng. Bây giờ nó là một bản đồ. Em có thể vẽ bản đồ phòng của em hoặc trường của em.</p>`,
    cam: cam('above', 28, { el: 52 }), lit: 'school1', look: {}, scene: 'above',
    fig: "Một thị trấn, rồi bản đồ của nó",
  },
  {
    kicker: '3.2', title: "Bảng chú giải bản đồ", sub: "các kí hiệu có nghĩa là gì",
    body: `
      <p class="lede">Bản đồ dùng các <b>kí hiệu</b>: những hình nhỏ đại diện cho các vật thật.</p>
      <p><b>Bảng chú giải bản đồ</b> cho biết mỗi kí hiệu có nghĩa là gì.</p>
      <table class="data"><tr><th>kí hiệu</th><th>nghĩa là</th></tr>${M.KEY2.map(([k, s]) => `<tr><td>${s}</td><td>${k}</td></tr>`).join('')}</table>
      <p>Hãy tìm một kí hiệu trong bảng chú giải. Rồi tìm nó trên bản đồ.</p>`,
    cam: cam('key', 28, { el: 72, dx: 0.5 }), lit: 'key2', look: {}, scene: 'key',
    fig: "Một bản đồ và bảng chú giải của nó",
  },
  {
    kicker: '3.3', title: "Hướng nào?", sub: "bắc, nam, đông và tây",
    body: `
      <p class="lede">Có bốn <b>hướng</b> chính: bắc, nam, đông và tây.</p>
      <p>Trên hầu hết bản đồ, phía bắc ở trên cùng. Phía nam ở dưới cùng. Phía đông ở bên phải. Phía tây ở bên trái.</p>
      <p><b>Hoa gió</b> chỉ các hướng.</p>
      <p>Để đến công viên, hãy đi ${M.NORTH3} dãy nhà về phía bắc. Rồi đi ${M.EAST3} dãy nhà về phía đông.</p>`,
    cam: cam('compass', 27, { el: 74, dx: 0.6 }), lit: 'walker3', look: {}, scene: 'compass',
    fig: "Một chuyến đi bộ đến công viên",
  },
  {
    kicker: '3.4', title: "Đất và nước", sub: "địa hình và các vùng nước",
    body: `
      <p class="lede">Trái Đất có nhiều loại đất và nước.</p>
      <ul class="rules">${M.FORMS4.map(([k, what]) => `<li><b>${k}</b> là ${what}.</li>`).join('')}</ul>`,
    cam: cam('land', 26, { el: 42 }), lit: 'pin4', look: {}, scene: 'land',
    fig: "Đất và nước",
  },
  {
    kicker: '3.5', title: "Châu lục và đại dương", sub: "vùng đất lớn nhất và vùng nước lớn nhất",
    body: `
      <p class="lede">Những mảng đất lớn nhất gọi là <b>châu lục</b>. Có ${M.CONTINENTS.length} châu lục.</p>
      <p>${M.CONTINENTS.map(([n]) => n).join(', ')}.</p>
      <p>Những vùng nước lớn nhất gọi là <b>đại dương</b>. Có ${M.OCEANS.length} đại dương.</p>
      <p>${M.OCEANS.map(([n]) => n.replace(' Ocean', '')).join(', ')}.</p>
      <p>Hoa Kỳ nằm trên châu Bắc Mỹ.</p>`,
    cam: cam('world', 24, { dy: 0, el: 10 }), lit: 'world5', look: {}, scene: 'world',
    fig: "Quả địa cầu quay",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  earth0: { text: "Quả địa cầu là mô hình nhỏ, tròn của Trái Đất.", facts: () => [['water', `khoảng ${M.WATER} trong 100 phần`], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
  here0: { text: "Hoa Kỳ, ở Bắc Mỹ.", facts: () => [['continent', "Bắc Mỹ"]] },
  town1: { text: "Một thị trấn có nhà, cây và một con đường.", facts: s => [["được thấy là", M.flat1(s.c) > 0.5 ? "một bản đồ" : "một thị trấn"]] },
  school1: { text: "Nhìn từ trên cao, ngôi trường chỉ là một hình.", facts: s => [['height', M.flat1(s.c) > 0.5 ? 'flat' : 'tall']] },
  map2: { text: "Thị trấn dưới dạng bản đồ.", facts: () => [["nhìn từ", 'above']] },
  school2: { text: "Ngôi trường, dưới dạng một kí hiệu.", facts: () => [['symbol', "hình vuông đỏ"]] },
  key2: { text: "Bảng chú giải cho biết mỗi kí hiệu có nghĩa là gì.", facts: s => [[M.KEY2[M.key2(s.c)][1], M.KEY2[M.key2(s.c)][0]]] },
  grid3: { text: "Các đường phố cắt nhau tạo thành các dãy nhà.", facts: () => [["số dãy nhà đã đi", `${M.NORTH3 + M.EAST3}`]] },
  home3: { text: "Chuyến đi bộ bắt đầu từ nhà.", facts: () => [['start', 'home']] },
  park3: { text: "Chuyến đi bộ kết thúc ở công viên.", facts: () => [['north', `${M.NORTH3} blocks`], ['east', `${M.EAST3} blocks`]] },
  compass3: { text: "Phía bắc ở trên cùng của bản đồ.", facts: () => [['up', 'north'], ['down', 'south'], ['right', 'east'], ['left', 'west']] },
  walker3: { text: "Trước hết đi về phía bắc, rồi về phía đông.", facts: s => [['now', M.dir3(s.c)]] },
  land4: { text: "Những ngọn núi, một ngọn đồi, một đồng bằng và một hòn đảo.", facts: () => M.FORMS4.filter(([k]) => ['mountain', 'hill', 'plain', 'island'].includes(k)).map(([k, w]) => [k, w]) },
  water4: { text: "Một con sông, một cái hồ và đại dương.", facts: () => M.FORMS4.filter(([k]) => ['river', 'lake', 'ocean'].includes(k)).map(([k, w]) => [k, w]) },
  pin4: { text: "Cái đang được nêu tên.", facts: s => [[M.FORMS4[M.form4(s.c)][0], M.FORMS4[M.form4(s.c)][1]]] },
  world5: { text: "Quả địa cầu quay, như Trái Đất quay mỗi ngày.", facts: s => [["đang hướng về bạn", M.facing(s.c)], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/mapsk2h.mjs
