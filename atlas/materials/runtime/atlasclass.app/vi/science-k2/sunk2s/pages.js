// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Chương 2", title: "Ánh nắng, hơi ấm và thời tiết", sub: "Mặt Trời làm nóng mặt đất",
    body: `
      <p class="lede">Ánh nắng làm mọi vật ấm lên.</p>
      <p>Một lớp học đặt hai cái nhiệt kế ở ngoài trời. Một cái ở dưới nắng. Một cái ở trong bóng râm.</p>
      <p>Buổi sáng cả hai chỉ ${M.START0}°. Đến giữa trưa cái ở dưới nắng chỉ ${M.SUN0}°. Cái ở trong bóng râm chỉ ${M.SHADE0}°.</p>
      <p>Vạch đỏ đi lên khi trời <b>ấm hơn</b>.</p>`,
    cam: cam('open', 27, { dy: 2.6 }), lit: 'inSun0', look: {}, scene: 'open',
    fig: "Dưới nắng và trong bóng râm",
  },
  {
    kicker: "2.1 · Mẫu giáo", title: "Mặt Trời làm mọi vật ấm lên", sub: "cát, đá và nước",
    body: `
      <p class="lede">Mặt Trời chiếu vào cát, một hòn đá và nước.</p>
      <p>Một lớp học kiểm tra chúng vào buổi sáng. Cả ba đều là ${M.START1}°.</p>
      <p>Đến giữa trưa các bạn kiểm tra lại:</p>
      <table class="data"><tr><th>vật</th>${M.THINGS1.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>vào giữa trưa</th>${M.THINGS1.map(([, t]) => `<td>${t}°</td>`).join('')}</tr></table>
      <p>Cả ba đều ấm lên dưới ánh nắng. Có vật ấm lên nhiều hơn những vật khác.</p>`,
    cam: cam('warm', 28, { dy: 2.4 }), lit: 'sand1', look: {}, scene: 'warm',
    fig: "Cát, đá và nước dưới Mặt Trời",
  },
  {
    kicker: '2.2 · Kindergarten', title: "Tạo ra chút bóng râm", sub: "chắn ánh nắng để giữ mát",
    body: `
      <p class="lede">Một chỗ trên sân chơi bị nóng.</p>
      <p>Lớp học dựng một <b>tấm che</b>. Nó chắn ánh nắng.</p>
      <p>Dưới nắng, chỗ đó là ${M.OPEN2}°. Dưới tấm che, nó là ${M.UNDER2}°.</p>
      <p>Một cái cây, một cái ô hay một mái nhà đều có thể tạo ra bóng râm.</p>`,
    cam: cam('shade', 27, { dy: 2.6 }), lit: 'shade2', look: {}, scene: 'shade',
    fig: "Một tấm che trên chỗ nóng",
  },
  {
    kicker: "2.3 · Mẫu giáo", title: "Thời tiết là gì?", sub: "nhìn lên trời và nhìn nhiệt kế",
    body: `
      <p class="lede"><b>Thời tiết</b> là bầu trời và không khí hôm nay như thế nào.</p>
      <p>Nó có thể ${M.KINDS3.slice(0, -1).join(", ")} hoặc ${M.KINDS3.at(-1)}. Nó cũng có thể có gió.</p>
      <p>Chúng ta nhìn bầu trời. Chúng ta đọc nhiệt kế để biết trời ấm đến mức nào.</p>
      <p>Thời tiết có thể thay đổi từ ngày này sang ngày khác.</p>`,
    cam: cam('weather', 27, { dy: 2.6 }), lit: 'sky3', look: {}, scene: 'weather',
    fig: "Bốn loại thời tiết",
  },
  {
    kicker: "2.4 · Mẫu giáo", title: "Thời tiết có những quy luật", sub: "đếm số ngày",
    body: `
      <p class="lede">Một lớp học đánh dấu thời tiết mỗi ngày trong ${M.MONTH4}.</p>
      <table class="data"><tr><th>thời tiết</th>${M.TALLY4.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>số ngày</th>${M.TALLY4.map(([, d]) => `<td>${d}</td>`).join('')}</tr></table>
      <p>${cap(M.most4)} có nhiều ngày nhất. ${cap(M.least4)} có ít ngày nhất.</p>
      <p>Có những quy luật quay lại mỗi năm. Mùa hè ấm. Mùa đông lạnh.</p>`,
    cam: cam('chart', 26, { dy: 2.2 }), lit: 'most4', look: {}, scene: 'chart',
    fig: `Thời tiết của chúng ta trong ${M.MONTH4}`,
  },
  {
    kicker: "2.5 · Mẫu giáo", title: "Chuẩn bị cho bão", sub: "bản dự báo cho chúng ta biết điều gì sắp đến",
    body: `
      <p class="lede">Một <b>bản dự báo</b> cho chúng ta biết thời tiết sẽ như thế nào.</p>
      <p>Bản này nói một cơn bão đang đến. Cả gia đình vào trong nhà trước khi bão đến.</p>
      <p>Bão có thể mang theo gió mạnh, mưa to và sấm chớp. Khi nghe tiếng sấm, hãy vào trong nhà.</p>`,
    cam: cam('storm', 29, { dy: 2.4 }), lit: 'forecast5', look: {}, scene: 'storm',
    fig: "Một cơn bão kéo đến",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "Ánh sáng Mặt Trời làm nóng mặt đất.", facts: () => [["chiếu vào", "mặt đất trống"]] },
  inSun0: { text: "Cái này nằm dưới ánh nắng.", facts: s => [['now', `${M.sun0(s.c)}°`], ["vào giữa trưa", `${M.SUN0}°`]] },
  inShade0: { text: "Cái này nằm dưới một tấm che.", facts: s => [['now', `${M.shade0(s.c)}°`], ["vào giữa trưa", `${M.SHADE0}°`]] },
  sun1: { text: "Mặt Trời chiếu vào cả ba.", facts: () => [['morning', `mỗi vật ${M.START1}°`]] },
  sand1: { text: "Cát dưới Mặt Trời.", facts: s => [['now', `${M.temp1(0, s.c)}°`], ["vào giữa trưa", `${M.THINGS1[0][1]}°`]] },
  rock1: { text: "Một hòn đá dưới Mặt Trời.", facts: s => [['now', `${M.temp1(1, s.c)}°`], ["vào giữa trưa", `${M.THINGS1[1][1]}°`]] },
  water1: { text: "Nước dưới Mặt Trời.", facts: s => [['now', `${M.temp1(2, s.c)}°`], ["vào giữa trưa", `${M.THINGS1[2][1]}°`]] },
  sun2: { text: "Mặt Trời giữa trưa chiếu thẳng xuống.", facts: () => [["trên mặt đất trống", `${M.OPEN2}°`]] },
  shade2: { text: "Tấm che chắn ánh nắng.", facts: s => [['spot', M.cover2(s.c) > 0.5 ? 'shaded' : "dưới nắng"]] },
  spot2: { text: "Chỗ dưới tấm che vẫn mát hơn.", facts: s => [['now', `${M.ground2(s.c)}°`], ["dưới nắng", `${M.OPEN2}°`], ["trong bóng râm", `${M.UNDER2}°`]] },
  sky3: { text: "Bầu trời thay đổi từ ngày này sang ngày khác.", facts: s => [['now', M.KINDS3[M.kind3(s.c)]]] },
  therm3: { text: "Nhiệt kế cho biết trời ấm đến mức nào.", facts: s => [['now', `${M.TEMP3[M.KINDS3[M.kind3(s.c)]]}°`]] },
  chart4: { text: `Một vạch cho mỗi ngày của ${M.MONTH4}.`, facts: () => M.TALLY4.map(([n, d]) => [n, `${d}`]) },
  most4: { text: `${cap(M.most4)} có nhiều ngày nhất.`, facts: () => [['days', `${M.TALLY4.find(([n]) => n === M.most4)[1]}`]] },
  house5: { text: "Trong nhà là chỗ an toàn khi có bão.", facts: () => [["vào trong", "trước khi bão đến"]] },
  family5: { text: "Họ nghe bản dự báo và chuẩn bị.", facts: s => [['where', M.inside5(s.c) > 0.9 ? 'inside' : "đang vào trong"]] },
  storm5: { text: "Mây đen, mưa và sét.", facts: s => [['now', M.stage5(s.c)]] },
  forecast5: { text: "Bản dự báo cho chúng ta biết thời tiết sắp tới.", facts: s => [['says', M.stage5(s.c)]] },
};
