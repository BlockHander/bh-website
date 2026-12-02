// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every age, day and event comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [G, P, C] = M.FAMILY0;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Gia đình ngày xưa và ngày nay", sub: "quá khứ, hiện tại và các dòng thời gian",
    body: `
      <p class="lede">Gia đình nào cũng có một câu chuyện. Một phần của câu chuyện xảy ra từ rất lâu rồi.</p>
      <p>Hãy gặp một gia đình. ${G[0]} ${G[1]}. ${P[0]} ${P[1]}. ${C[0]}? Em ${C[1]}.</p>
      <p>${G[0]} còn là một đứa trẻ từ rất lâu trước khi Mẹ ra đời. Bà nhớ cuộc sống hồi đó như thế nào.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'me0', look: {}, scene: 'open',
    fig: "Ba người, một gia đình",
  },
  {
    kicker: '2.1', title: "Các thế hệ", sub: "ông bà, cha mẹ, con cái",
    body: `
      <p class="lede"><b>Thế hệ</b> là tất cả mọi người trong một gia đình sinh ra vào khoảng cùng một thời gian.</p>
      <ul class="rules">${M.GEN1.map(([g]) => `<li>${g}</li>`).join('')}</ul>
      <p>Thế hệ lớn tuổi nhất đến trước. Ông bà của em là cha mẹ của cha mẹ em. Cho đến nay em là người đến sau cùng.</p>
      <p>Mỗi gia đình mỗi khác. Có gia đình đông. Có gia đình ít người. Có gia đình sống cùng ông bà, có gia đình thì không.</p>`,
    cam: cam('tree', 32, { dy: 0.9 }), lit: 'gen1c', look: {}, scene: 'tree',
    fig: "Một cây gia phả",
  },
  {
    kicker: '2.2', title: "Quá khứ, hiện tại, tương lai", sub: "hôm qua, hôm nay, ngày mai",
    body: `
      <p class="lede">Thời gian đi theo một chiều: từ quá khứ, đến hiện tại, đến tương lai.</p>
      <ul class="rules">
        <li><b>Quá khứ</b> là điều đã xảy ra. Hôm qua là quá khứ.</li>
        <li><b>Hiện tại</b> là bây giờ. Hôm nay là hiện tại.</li>
        <li><b>Tương lai</b> là điều chưa xảy ra. Ngày mai là tương lai.</li>
      </ul>
      <p>Một tuần có ${M.DAYS2.length} ngày. Hãy xem hôm nay di chuyển. Những ngày phía sau nó trở thành quá khứ.</p>`,
    cam: cam('week', 31, { dy: 0.4 }), lit: 'today2', look: {}, scene: 'week',
    fig: "Một tuần, từng ngày một",
  },
  {
    kicker: '2.3', title: "Dòng thời gian của em", sub: "các việc theo thứ tự chúng xảy ra",
    body: `
      <p class="lede"><b>Dòng thời gian</b> xếp các việc theo thứ tự, từ đầu đến cuối.</p>
      <p>Đây là dòng thời gian của một em bé, từ lúc sinh ra đến ${M.AGE3} tuổi:</p>
      <ul class="rules">${M.EVENTS3.map(([a, t]) => `<li><b>${a === 0 ? "Lúc mới sinh" : `${a} tuổi`}:</b> ${t}.</li>`).join('')}</ul>
      <p>Những việc ở bên trái xảy ra trước.</p>`,
    cam: cam('line', 31, { dy: 0 }), lit: 'now3', look: {}, scene: 'line',
    fig: `Từ lúc sinh đến ${M.AGE3} tuổi`,
  },
  {
    kicker: '2.4', title: "Xưa và nay", sub: "cuộc sống hằng ngày đã thay đổi như thế nào",
    body: `
      <p class="lede">Ngày xưa, con người cần những thứ giống như chúng ta cần. Họ làm những việc đó theo cách khác.</p>
      <table class="data"><tr><th>để có</th><th>ngày xưa</th><th>ngày nay</th></tr>${M.PAIRS4.map(([w, t, n]) => `<tr><td>${w}</td><td>${t}</td><td>${n}</td></tr>`).join('')}</table>
      <p>Có những thứ thay đổi. Có những thứ vẫn như cũ: các gia đình vẫn cùng nhau ăn cơm và kể chuyện.</p>`,
    cam: cam('then', 30, { dy: 0.6 }), lit: 'link4', look: {}, scene: 'then',
    fig: "Ngày xưa và ngày nay",
  },
  {
    kicker: '2.5', title: "Manh mối từ quá khứ", sub: "chúng ta tìm hiểu về ngày xưa bằng cách nào",
    body: `
      <p class="lede">Chúng ta tìm hiểu về quá khứ từ các <b>manh mối</b>.</p>
      <ul class="rules">${M.CLUES5.map(([k, what]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}</b> ${what}.</li>`).join('')}</ul>
      <p>Hãy nhìn thật kĩ. Hãy hỏi: Ai làm ra nó? Khi nào? Nó cho mình biết điều gì?</p>`,
    cam: cam('clues', 23, { dy: 0.5, el: 14 }), lit: 'glass5', look: {}, scene: 'clues',
    fig: "Bốn manh mối",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  grandma0: { text: "Người lớn tuổi nhất trong gia đình này.", facts: () => [['age', `${G[1]}`]] },
  mom0: { text: "Con gái của Bà, và là mẹ của em.", facts: () => [['age', `${P[1]}`]] },
  me0: { text: "Người nhỏ tuổi nhất: em.", facts: () => [['age', `${C[1]}`]] },
  gen1a: { text: "Thế hệ lớn tuổi nhất.", facts: () => [['people', `${M.GEN1[0][1]}`]] },
  gen1b: { text: "Thế hệ của cha mẹ em.", facts: () => [['people', `${M.GEN1[1][1]}`]] },
  gen1c: { text: "Thế hệ nhỏ tuổi nhất: em và em trai em.", facts: () => [['people', `${M.GEN1[2][1]}`]] },
  links1: { text: "Mỗi đường nối một người cha hoặc mẹ với một người con.", facts: s => [["số thế hệ được hiển thị", `${M.gen1(s.c)}`]] },
  week2: { text: "Một tuần có 7 ngày.", facts: s => [['past', `${M.day2(s.c)} days`], ['future', `${M.DAYS2.length - 1 - M.day2(s.c)} days`]] },
  today2: { text: "Hôm nay là hiện tại.", facts: s => [['today', M.DAYS2[M.day2(s.c)]]] },
  line3: { text: "Cuộc đời của một em bé, theo thứ tự.", facts: () => [['from', 'birth'], ['to', `age ${M.AGE3}`]] },
  events3: { text: "Mỗi chấm là một việc đã xảy ra.", facts: s => [['shown', `${M.seen3(s.c)} of ${M.EVENTS3.length}`]] },
  now3: { text: "Dấu đánh dấu cho thấy tuổi tính đến nay.", facts: s => [['age', `${Math.floor(M.age3(s.c))}`]] },
  then4: { text: "Ngày xưa.", facts: () => M.PAIRS4.map(([w, t]) => [w, t]) },
  now4: { text: "Ngày nay.", facts: () => M.PAIRS4.map(([w, , n]) => [w, n]) },
  link4: { text: "Cùng một nhu cầu, xưa và nay.", facts: s => [['need', M.PAIRS4[M.pair4(s.c)][0]]] },
  table5: { text: "Manh mối giúp chúng ta tìm hiểu về ngày xưa.", facts: () => [['clues', `${M.CLUES5.length}`]] },
  clues5: { text: "Mỗi manh mối kể một phần khác nhau của câu chuyện.", facts: () => M.CLUES5.map(([k]) => [k, "một manh mối"]) },
  glass5: { text: "Hãy nhìn thật kĩ từng manh mối.", facts: s => [["đang xem", M.CLUES5[M.clue5(s.c)][0]]] },
};
export const PRACTICE = {};   // the paid questions are in problems/familyk2h.mjs
