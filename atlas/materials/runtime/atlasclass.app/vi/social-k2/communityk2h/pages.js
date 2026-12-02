// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, helper and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 36 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Chương 4", title: "Cộng đồng của tôi", sub: "các nơi chốn, người giúp đỡ và cách đi lại",
    body: `
      <p class="lede"><b>Cộng đồng</b> là nơi mọi người cùng sống, làm việc và vui chơi.</p>
      <p>Đó là những ngôi nhà, ngôi trường và các cửa hàng. Nhưng trên hết, đó là <b>con người</b>.</p>
      <p>Những người hàng xóm giúp đỡ lẫn nhau.</p>`,
    cam: cam('open', 29), lit: 'people0', look: {}, scene: 'open',
    fig: "Con phố của chúng ta",
  },
  {
    kicker: '4.1', title: "Các nơi trong một cộng đồng", sub: "nơi mọi người sống, học, làm việc và vui chơi",
    body: `
      <p class="lede">Mỗi nơi trong một cộng đồng đều có một công việc.</p>
      <ul class="rules">${M.PLACES1.map(([k, what]) => `<li><b>${k}</b> là ${what}.</li>`).join('')}</ul>`,
    cam: cam('places', 29, { el: 42 }), lit: 'here1', look: {}, scene: 'places',
    fig: "Các nơi trong thị trấn",
  },
  {
    kicker: '4.2', title: "Những người giúp đỡ trong cộng đồng", sub: "những người có công việc giúp ích cho tất cả chúng ta",
    body: `
      <p class="lede">Nhiều người làm việc để giúp cả cộng đồng.</p>
      <ul class="rules">${M.HELPERS2.map(([who, what]) => `<li><b>${who}</b> ${what}.</li>`).join('')}</ul>
      <p>Bạn cũng có thể giúp: hãy tốt bụng và làm theo các quy tắc.</p>`,
    cam: cam('helpers', 29, { dz: 0.6 }), lit: 'truck2', look: {}, scene: 'helpers',
    fig: "Xe cứu hỏa xuất phát",
  },
  {
    kicker: '4.3', title: "Thành phố, ngoại ô và nông thôn", sub: "ba kiểu cộng đồng",
    body: `
      <p class="lede">Các cộng đồng không giống nhau hết.</p>
      <ul class="rules">${M.KINDS3.map(([k, what]) => `<li><b>${cap(k)}:</b> ${what}.</li>`).join('')}</ul>
      <p>Các nông trại ở vùng nông thôn trồng phần lớn thức ăn mà người ở thành phố ăn.</p>`,
    cam: cam('kinds', 37, { el: 30, dy: 0.9 }), lit: 'car3', look: {}, scene: 'kinds',
    fig: "Từ thành phố đến nông thôn",
  },
  {
    kicker: '4.4', title: "Đi lại", sub: "người và đồ vật di chuyển từ nơi này đến nơi khác",
    body: `
      <p class="lede">Mọi người cần đi từ nơi này đến nơi khác.</p>
      <p>Họ đi bộ, đạp xe, lái ô tô, hoặc đi xe buýt hay tàu hỏa.</p>
      <p>Một chiếc xe buýt chở nhiều người cùng lúc. Nó dừng ở các trạm xe buýt. Ở đây có ${M.WAITING4.join(', then ')} người lên xe: tổng cộng ${M.RIDERS4} hành khách.</p>
      <p>Xe tải, tàu hỏa, tàu thủy và máy bay cũng chở <b>hàng hóa</b>, như thức ăn và đồ chơi.</p>`,
    cam: cam('bus', 27, { el: 52 }), lit: 'bus4', look: {}, scene: 'bus',
    fig: "Tuyến xe buýt",
  },
  {
    kicker: '4.5', title: "Làm cho tốt hơn", sub: "cùng nhau làm việc vì cộng đồng của chúng ta",
    body: `
      <p class="lede">Mọi người có thể làm cho cộng đồng của mình trở thành nơi tốt hơn.</p>
      <p>Ở đây, những người hàng xóm dọn dẹp công viên. Họ nhặt ${M.TRASH5} mẩu rác. Rồi họ trồng ${M.TREES5} cây mới.</p>
      <p>Khi cùng nhau làm việc, một việc lớn cũng xong.</p>`,
    cam: cam('park', 25, { el: 40 }), lit: 'trees5', look: {}, scene: 'park',
    fig: "Dọn dẹp công viên",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  street0: { text: "Những ngôi nhà, một ngôi trường và một cửa hàng trên một con phố.", facts: () => [['places', '5']] },
  people0: { text: "Những người sống và làm việc ở đây.", facts: () => [['people', `${M.WALKERS0}`]] },
  town1: { text: "Mỗi nơi có một công việc.", facts: () => [['places', `${M.PLACES1.length}`]] },
  here1: { text: "Nơi đang được nêu tên.", facts: s => [[M.PLACES1[M.place1(s.c)][0], M.PLACES1[M.place1(s.c)][1]]] },
  station2: { text: "Xe cứu hỏa chờ ở đây.", facts: () => [['helpers', 'firefighters']] },
  house2: { text: "Có người ở đây cần giúp đỡ.", facts: () => [['called', "trạm cứu hỏa"]] },
  truck2: { text: "Lính cứu hỏa lái xe đến giúp.", facts: s => [['truck', M.where2(s.c)]] },
  crew2: { text: "Lính cứu hỏa giữ cho mọi người được an toàn.", facts: () => [['job', M.HELPERS2[0][1]]] },
  others2: { text: "Còn nhiều người giúp đỡ khác trong cộng đồng.", facts: () => M.HELPERS2.slice(1, 4).map(([w, j]) => [w, j]) },
  city3: { text: `Thành phố: ${M.KINDS3[0][1]}.`, facts: () => [['kind', 'city']] },
  suburb3: { text: `Ngoại ô: ${M.KINDS3[1][1]}.`, facts: () => [['kind', 'suburb']] },
  rural3: { text: `Nông thôn: ${M.KINDS3[2][1]}.`, facts: () => [['kind', 'rural']] },
  car3: { text: "Chiếc ô tô chạy từ thành phố về nông thôn.", facts: s => [["hiện đang ở", M.kind3(s.c)]] },
  route4: { text: "Xe buýt chạy đi chạy lại cùng một vòng.", facts: () => [['stops', `${M.STOPS4}`]] },
  stops4: { text: "Mọi người đợi ở các trạm dừng.", facts: () => M.WAITING4.map((n, k) => [`stop ${k + 1}`, `${n} waiting`]) },
  bus4: { text: "Một chiếc xe buýt chở nhiều người.", facts: s => [['riders', `${M.aboard4(s.c)}`]] },
  park5: { text: "Công viên là của tất cả mọi người.", facts: () => [["được chia sẻ bởi", "cộng đồng"]] },
  bin5: { text: "Rác bỏ vào thùng.", facts: s => [["đã nhặt được", `${M.picked5(s.c)} of ${M.TRASH5}`]] },
  trash5: { text: "Rác trên bãi cỏ.", facts: s => [['left', `${M.TRASH5 - M.picked5(s.c)}`]] },
  helpers5: { text: "Những người hàng xóm cùng nhau làm việc.", facts: () => [['neighbors', '3']] },
  trees5: { text: "Những cây mới cho công viên.", facts: () => [['trees', `${M.TREES5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/communityk2h.mjs
