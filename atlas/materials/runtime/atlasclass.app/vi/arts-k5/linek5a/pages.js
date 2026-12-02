// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Nét và hình", sub: "những nét đầu tiên mà một họa sĩ vẽ",
    body: `
      <p class="lede"><b>Đường nét</b> là con đường mà một điểm đang chuyển động để lại phía sau.</p>
      <p>Đặt bút chì lên giấy và di chuyển nó. Đầu bút chì đi dạo. Chỗ nó đã đi qua là một đường nét.</p>
      <p>Họa sĩ dùng đường nét để vẽ các mép, để tạo ra các hình, và để thể hiện cảm xúc. Mọi bức vẽ đều bắt đầu từ đây.</p>`,
    cam: cam('open', 32, { el: 8 }), lit: 'dot', look: {}, scene: 'open',
    fig: "Một chấm đi dạo",
  },
  {
    kicker: "1.1 · Lớp K–2", title: "Các loại đường nét", sub: "thẳng, cong, zigzag, lượn sóng, xoắn ốc, đứt nét",
    body: `
      <p class="lede">Đường nét có nhiều loại. Đây là ${M.KINDS.length} loại.</p>
      <ul class="rules">
        <li>Đường <b>thẳng</b> không bao giờ uốn cong.</li>
        <li>Đường <b>cong</b> uốn một cách mềm mại.</li>
        <li>Đường <b>zigzag</b> có những góc nhọn.</li>
        <li>Đường <b>lượn sóng</b> cong lên cong xuống, lặp đi lặp lại.</li>
        <li>Đường <b>xoắn ốc</b> cuộn quanh một tâm.</li>
        <li>Đường <b>đứt nét</b> dừng lại rồi bắt đầu lại.</li>
      </ul>
      <p>Đường nét cũng có thể dày hoặc mảnh, dài hoặc ngắn. Hãy thử vẽ từng loại.</p>`,
    cam: cam('kinds', 36, { dx: 0.4 }), lit: 'zigzag', look: {}, scene: 'kinds',
    fig: "Sáu loại đường nét",
  },
  {
    kicker: "1.2 · Lớp 1–3", title: "Đường nét có cảm xúc", sub: "hướng đi của một đường làm đổi cảm giác của nó",
    body: `
      <p class="lede">Hướng của một đường có thể mang lại cho bức tranh một cảm xúc.</p>
      <p>Đường <b>ngang</b> nằm xuống, như mặt đất hay một hồ nước yên ả. Chúng gợi cảm giác yên tĩnh và nghỉ ngơi.</p>
      <p>Đường <b>đứng</b> đứng thẳng, như cây cối và các tòa nhà cao. Chúng gợi cảm giác cao và vững chãi.</p>
      <p>Đường <b>chéo</b> nghiêng. Chúng trông như có thể đổ hoặc chạy, nên gợi cảm giác chuyển động và sôi nổi.</p>`,
    cam: cam('feel', 36, { dy: -0.6 }), lit: 'diagonal', look: {}, scene: 'feel',
    fig: "Ngang, đứng, chéo",
  },
  {
    kicker: "1.3 · Lớp K–2", title: "Đường nét tạo ra hình", sub: "một đường khép kín tạo ra một hình",
    body: `
      <p class="lede">Khi một đường quay về chỗ nó bắt đầu, nó tạo ra một <b>hình</b>.</p>
      <p>Một hình thì phẳng. Nó có chiều cao và chiều rộng. Nó có phần bên trong và phần bên ngoài.</p>
      <p>Ở đây một đường khép kín ${M.SHAPES.length} lần: một ${list(M.SHAPES.map(s => s[0]))}.</p>
      <p>Hình tròn không có cạnh thẳng. Hình tam giác có ${M.SHAPES[2][1]}. Hình vuông và hình chữ nhật mỗi hình có ${M.SHAPES[1][1]}.</p>`,
    cam: cam('geo', 36), lit: 'triangle', look: {}, scene: 'geo',
    fig: "Bốn đường khép kín",
  },
  {
    kicker: "1.4 · Lớp 2–4", title: "Hình hình học và hình tự do", sub: "hình đo được và hình tự do",
    body: `
      <p class="lede">Các hình chia làm hai họ lớn.</p>
      <p>Hình <b>hình học</b> thì chính xác và đều đặn, như ${list(M.GEOMETRIC)}. Bạn có thể vẽ chúng bằng thước hoặc com-pa.</p>
      <p>Hình <b>tự do</b> thì phóng khoáng và không đều, như ${list(M.ORGANIC)}. Đó là những hình ta tìm thấy trong thiên nhiên.</p>
      <p>Nhiều tác phẩm dùng cả hai. Một bức vẽ thành phố có thể đầy các hình hình học; một bức vẽ khu vườn thì đầy các hình tự do.</p>`,
    cam: cam('organic', 34, { dx: 0.4 }), lit: 'traced', look: {}, scene: 'organic',
    fig: "Hai họ hình",
  },
  {
    kicker: "1.5 · Lớp 3–5", title: "Đường viền", sub: "vẽ mép của một vật",
    body: `
      <p class="lede"><b>Đường viền</b> chạy theo mép của một vật.</p>
      <p>Để vẽ đường viền, hãy nhìn vào mép của vật. Di mắt chậm rãi dọc theo nó. Để bút chì của bạn di chuyển theo cùng cách đó, cùng tốc độ.</p>
      <p>Hãy nhìn vật nhiều hơn nhìn giấy. Nét vẽ có thể run run. Không sao cả: một bức vẽ đường viền cho thấy bạn đã quan sát kĩ đến mức nào.</p>
      <p>Các đường bên trong, như nếp gấp của tay áo, cũng có thể là đường viền.</p>`,
    cam: cam('contour', 30, { dx: 0.3 }), lit: 'drawing', look: {}, scene: 'contour',
    fig: "Vẽ theo mép của một chiếc bình",
  },
];

// breakdowns, one per assembly in world.js
const kind = k => ({ text: `Một đường ${k}.`, facts: () => [['kind', k], ["một trong", `${M.KINDS.length} kinds`]] });
export const PLATES = {
  page0: { text: "Tờ giấy: không gian nơi bức vẽ diễn ra.", facts: () => [['shape', 'rectangle']] },
  walk: { text: "Con đường mà chấm đã đi cho đến lúc này.", facts: s => [['drawn', `${Math.round(M.walk(s.c) * 100)}%`]] },
  dot: { text: "Một điểm chuyển động. Chỗ nó đã đi qua là đường nét.", facts: () => [['makes', "một đường"]] },
  page1: { text: "Sáu đường, đường này dưới đường kia.", facts: () => [['lines', `${M.KINDS.length}`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k, kind(k)])),
  horizontal: { text: "Nằm xuống, như mặt đất.", facts: () => [['feels', M.FEEL[0][1]]] },
  vertical: { text: "Đứng thẳng, như một cái cây.", facts: () => [['feels', M.FEEL[1][1]]] },
  diagonal: { text: "Nghiêng, như sắp đổ hoặc sắp chạy.", facts: () => [['feels', M.FEEL[2][1]]] },
  page3: { text: "Bốn đường khép kín.", facts: () => [['shapes', `${M.SHAPES.length}`]] },
  ...Object.fromEntries(M.SHAPES.map(([k, n]) => [k, { text: `Một ${k}: một đường khép kín.`, facts: () => [["cạnh thẳng", `${n}`]] }])),
  geometric: { text: "Các hình chính xác, được tạo ra bằng cách đo đạc.", facts: () => [['examples', M.GEOMETRIC.join(', ')]] },
  organic: { text: "Các hình tự do, như những hình trong thiên nhiên.", facts: () => [['examples', M.ORGANIC.join(', ')]] },
  traced: { text: "Mép của một hình tự do cong và uốn lượn.", facts: () => [["cạnh thẳng", '0']] },
  vase: { text: "Vật đang được vẽ.", facts: () => [['form', "một vật khối"]] },
  eye: { text: "Hãy nhìn vào mép, thật chậm.", facts: () => [["nhìn vào", "tân ngữ"]] },
  drawing: { text: "Một đường chạy theo mép.", facts: s => [['traced', `${Math.round(M.contour(s.c) * 100)}%`]] },
};
