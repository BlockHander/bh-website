// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Chương 6", title: "Cấu tạo cơ thể và các giác quan", sub: "những bộ phận giúp sinh vật sống sót",
    body: `
      <p class="lede">Mọi sinh vật đều được tạo nên từ các bộ phận. Mỗi bộ phận có một việc giúp nó sống, lớn lên và sinh ra thêm những sinh vật cùng loài.</p>
      <p>Trong hình, nước leo từ rễ của một cây, lên thân, đến lá. Các trang sau nhìn vào bên trong một con vật, theo dõi ánh sáng đi vào mắt, và xem một em bé bắt bóng.</p>`,
    cam: { target: [ST.plant, 1.4, 0], az: -14, el: 10, dist: 26 }, lit: 'flower1', look: {}, scene: 'plant',
    fig: "Một cây có hoa",
  },
  {
    kicker: "6.1 · Lớp 4", title: "Các bộ phận của cây và việc của chúng", sub: "rễ, thân, lá, hoa và gai",
    body: `
      <p class="lede">Các bộ phận của cây cùng làm việc để giữ cho nó sống. Mỗi bộ phận có việc riêng.</p>
      ${rows(['part', "công việc của nó"], M.PLANT.map(([a, b]) => [cap(a), b]))}
      <p>Hãy nhìn dòng nước màu xanh. Nó đi vào ở rễ, lên theo thân và ra đến lá. Một số bộ phận là cấu tạo <b>bên ngoài</b>, như gai và hoa. Những bộ phận khác ở <b>bên trong</b>, như các ống nhỏ trong thân dẫn nước.</p>`,
    cam: { target: [ST.plant, 0.8, 0], az: 12, el: 8, dist: 26 }, lit: 'stem1', look: {}, scene: 'plant',
    fig: "Nước leo lên một cái cây",
  },
  {
    kicker: "6.2 · Lớp 4", title: "Bên trong và bên ngoài một con vật", sub: "các cơ quan giữ cho cơ thể hoạt động",
    body: `
      <p class="lede">Động vật có các bộ phận ở bên trong và bên ngoài cơ thể. Mỗi bộ phận giúp con vật sống sót.</p>
      ${rows(['inside', "công việc của nó"], M.ORGANS.map(([a, b]) => [cap(a), b]))}
      <p>Trong hình, trái tim màu đỏ đập và hai lá phổi màu xanh đầy không khí. Tim của người lớn khi nghỉ ngơi đập khoảng ${M.HEART.lo} đến ${M.HEART.hi} lần mỗi phút.</p>
      <p>Các bộ phận bên ngoài cũng giúp ích: ${M.OUTSIDE.map(([a, b]) => `${a} ${b}`).join('; ')}.</p>`,
    cam: { target: [ST.body, 3.6, 0], az: -10, el: 6, dist: 28 }, lit: 'heart2', look: {}, scene: 'body',
    fig: "Các cơ quan bên trong một cơ thể",
  },
  {
    kicker: "6.3 · Lớp 4", title: "Chúng ta nhìn như thế nào", sub: "ánh sáng phản xạ từ vật và đi vào mắt ta",
    body: `
      <p class="lede">Bạn nhìn thấy một vật khi ánh sáng phản xạ từ vật đó và đi vào mắt bạn.</p>
      <p>Một cái đèn tự phát ra ánh sáng. Quả táo thì không. Ánh sáng từ đèn chiếu vào quả táo và phản xạ lại. Một phần ánh sáng đó đi vào mắt, nên mắt nhìn thấy quả táo.</p>
      <p>Rồi đèn tắt. Không có ánh sáng nào phản xạ từ quả táo, nên mắt không nhìn thấy gì. Đó là lý do bạn không nhìn thấy trong một căn phòng tối.</p>
      <p>Ánh sáng rất nhanh. Nó đi được khoảng ${k(M.LIGHT_KM_S)} ki-lô-mét mỗi giây.</p>`,
    cam: { target: [ST.see + 0.3, 2.4, 0], az: 0, el: 10, dist: 32 }, lit: 'light3', look: {}, scene: 'see',
    fig: "Đèn, quả táo, mắt",
  },
  {
    kicker: "6.4 · Lớp 4", title: "Giác quan, não và phản ứng", sub: "cảm nhận, nghĩ về nó, rồi hành động",
    body: `
      <p class="lede">Các giác quan của bạn thu thập thông tin. Não của bạn hiểu thông tin đó và quyết định phải làm gì.</p>
      <p>Năm giác quan là ${M.SENSES.map(([a, b]) => `${a} (${b})`).join(', ')}.</p>
      <p>Trong hình, đôi mắt nhìn thấy một quả bóng. Một thông điệp đi đến não. Não gửi một thông điệp đến hai cánh tay, và đôi tay bắt lấy quả bóng. Tất cả việc này mất chưa đến một giây.</p>
      <p>Não cũng <b>ghi nhớ</b>. Nhờ luyện tập, bạn bắt nhanh hơn. Trong một bài kiểm tra giả định ở lớp, một cái thước bị thả rơi ít dần mỗi lần trước khi được bắt:</p>
      ${rows(['try', ...M.TRIES.map((_, i) => i + 1)], [["thước rơi (cm)", ...M.TRIES]])}`,
    cam: { target: [ST.react + 0.5, 2.4, 0], az: -14, el: 8, dist: 24 }, lit: 'nerves4', look: {}, scene: 'react',
    fig: "Nhìn thấy một quả bóng và bắt lấy nó",
  },
];

export const PLATES = {
  soil1: { text: "Đất giữ nước và giữ rễ cây.", facts: () => [] },
  roots1: { text: `Rễ: ${M.PLANT[0][1]}.`, facts: () => [] },
  stem1: { text: `Thân ${M.PLANT[1][1]}.`, facts: () => [] },
  thorns1: { text: `Gai ${M.PLANT[4][1]}.`, facts: () => [] },
  leaves1: { text: `Lá ${M.PLANT[2][1]}.`, facts: () => [] },
  flower1: { text: `Hoa ${M.PLANT[3][1]}.`, facts: () => [] },
  water1: { text: "Nước từ đất, đi vào ở rễ và lên theo thân đến lá.", facts: () => [] },
  skin2: { text: `Da: ${M.OUTSIDE[0][1]}.`, facts: () => [] },
  brain2: { text: `Não ${M.ORGANS[0][1]}.`, facts: () => [] },
  lungs2: { text: `Phổi ${M.ORGANS[2][1]}.`, facts: () => [["nhịp thở trong hình", `${M.perMinute(M.BREATH)} một phút`]] },
  heart2: { text: `Tim ${M.ORGANS[1][1]}.`, facts: () => [["người lớn khi nghỉ ngơi", `${M.HEART.lo}–${M.HEART.hi} nhịp mỗi phút`], ["trong hình", `${M.perMinute(M.BEAT)} một phút`]] },
  stomach2: { text: `Dạ dày ${M.ORGANS[3][1]}.`, facts: () => [] },
  table3: { text: "Một cái bàn để đặt quả táo.", facts: () => [] },
  lamp3: { text: "Cái đèn tự phát ra ánh sáng.", facts: s => [['lamp', M.lampOn(s.c) ? 'on' : 'off']] },
  apple3: { text: "Quả táo không tự phát ra ánh sáng. Chúng ta nhìn thấy nó nhờ ánh sáng phản xạ từ nó.", facts: () => [] },
  eye3: { text: "Mắt chỉ nhìn thấy quả táo khi ánh sáng từ quả táo đi vào mắt.", facts: s => [["nhìn thấy quả táo", M.lampOn(s.c) ? 'yes' : 'no']] },
  light3: { text: "Ánh sáng từ đèn, phản xạ từ quả táo và đi vào mắt.", facts: () => [['speed', `khoảng ${k(M.LIGHT_KM_S)} km mỗi giây`]] },
  dark3: { text: "Khi đèn tắt, không có ánh sáng nào phản xạ từ quả táo, nên không nhìn thấy gì.", facts: () => [] },
  kid4: { text: "Một em bé sắp bắt một quả bóng.", facts: s => [['now', M.STEP(s.c)]] },
  eyes4: { text: "Đôi mắt cảm nhận quả bóng đang bay tới.", facts: () => [] },
  arms4: { text: "Hai cánh tay và đôi tay cử động khi não gửi thông điệp cho chúng.", facts: () => [] },
  ball4: { text: "Một quả bóng được ném về phía em bé.", facts: () => [] },
  nerves4: { text: "Thông điệp: từ mắt đến não, rồi từ não đến hai cánh tay.", facts: s => [['now', M.STEP(s.c)]] },
};
