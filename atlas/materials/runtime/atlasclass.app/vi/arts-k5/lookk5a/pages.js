// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const shapes = unit => [...unit].map(k => M.SHAPE_OF[k]).join(', ');

export const PAGES = [
  {
    kicker: "Chương 4", title: "Họa tiết, sự cân bằng và cách xem tranh", sub: "họa sĩ sắp xếp một bức tranh như thế nào, và ta nói về nó ra sao",
    body: `
      <p class="lede">Họa sĩ chọn đặt các thứ ở đâu. Họ lặp lại một số thứ, cân bằng những thứ khác, và làm một thứ nổi bật lên.</p>
      <p>Ở đây một <b>hoa văn</b> lớn dần: hình tròn, hình vuông, hình tròn, hình vuông. Mảnh mới nhất màu đỏ.</p>
      <p>Chương này nói về hoa văn, sự cân bằng và điểm nhấn, rồi về cách xem một tác phẩm nghệ thuật và nói về nó.</p>`,
    cam: cam('open', 38, { el: 8 }), lit: 'row0', look: {}, scene: 'open',
    fig: "Một hoa văn, từng mảnh một",
  },
  {
    kicker: "4.1 · Lớp K–2", title: "Dạng phân bố", sub: "một thứ lặp lại",
    body: `
      <p class="lede"><b>Hoa văn</b> là một thứ lặp lại: một hình, một màu hoặc một đường, lặp đi lặp lại.</p>
      <p>Phần lặp lại gọi là <b>đơn vị</b>. Dấu ngoặc màu xanh cho thấy nó.</p>
      <ul class="rules">
        <li><b>AB:</b> ${shapes('AB')}, rồi lặp lại.</li>
        <li><b>ABB:</b> ${shapes('ABB')}, rồi lặp lại.</li>
        <li><b>ABC:</b> ${shapes('ABC')}, rồi lặp lại.</li>
      </ul>
      <p>Để tìm thứ đến tiếp theo, hãy tìm đơn vị. Khi nó kết thúc, nó bắt đầu lại. Vì vậy mỗi hàng tiếp tục với một ${M.SHAPE_OF.A}.</p>`,
    cam: cam('pattern', 31, { dx: -1.1 }), lit: 'next', look: {}, scene: 'pattern',
    fig: "Ba hoa văn và thứ đến tiếp theo",
  },
  {
    kicker: "4.2 · Lớp 1–3", title: "Tính đối xứng", sub: "hai nửa khớp nhau",
    body: `
      <p class="lede">Một vật có <b>tính đối xứng</b> khi một nửa là ảnh phản chiếu của nửa kia.</p>
      <p>Gấp nó theo <b>trục đối xứng</b> và hai nửa khớp nhau hoàn toàn. Con bướm, khuôn mặt và chiếc lá gần như đối xứng.</p>
      <p>Hãy xem cánh màu đỏ mở ra. Nó có cùng hình dạng và cùng các đốm như cánh màu xanh, nhưng lật ngược lại.</p>
      <p>Một bức tranh có hai nửa khớp nhau có <b>cân bằng đối xứng</b>. Nó gợi cảm giác yên bình và vững vàng.</p>`,
    cam: cam('sym', 26), lit: 'mirror', look: {}, scene: 'sym',
    fig: "Một cánh mở ra để khớp",
  },
  {
    kicker: "4.3 · Lớp 3–5", title: "Cân bằng bất đối xứng và cân bằng tỏa tròn", sub: "cân bằng mà hai nửa không khớp nhau",
    body: `
      <p class="lede">Một bức tranh có thể có cảm giác cân bằng ngay cả khi hai nửa của nó khác nhau.</p>
      <p><b>Cân bằng bất đối xứng</b> hoạt động như một chiếc bập bênh. Một vật lớn gần giữa có thể cân bằng một vật nhỏ ở xa. Ở đây khối lớn nặng ${M.BIG.w} và nằm cách giữa ${M.BIG.d} bước. Khối nhỏ nặng ${M.SMALL.w}. Nó cân bằng khi trượt ra ${M.BALANCE_D} bước.</p>
      <p><b>Cân bằng tỏa tròn</b> lan ra từ một tâm, như các nan hoa của một bánh xe hay các cánh của một bông hoa. Ở đây ${M.PETALS} cánh hoa giống nhau xếp quanh một tâm.</p>`,
    cam: cam('balance', 38, { dx: 0.2, dy: -0.6 }), lit: 'small', look: {}, scene: 'balance',
    fig: "Một chiếc bập bênh và một bông hoa",
  },
  {
    kicker: "4.4 · Lớp 3–5", title: "Nhấn mạnh", sub: "nơi mắt bạn nhìn vào đầu tiên",
    body: `
      <p class="lede"><b>Điểm nhấn</b> làm một phần của tác phẩm nổi bật lên. Phần đó là <b>tâm điểm</b>.</p>
      <p>Ở đây ${M.GRID[0] * M.GRID[1]} chiếc đĩa giống hệt nhau. Rồi một chiếc đổi màu và lớn lên. Mắt bạn nhìn thẳng vào nó.</p>
      <p>Họa sĩ tạo ra tâm điểm bằng cách làm một thứ <b>khác đi</b>: màu sáng hơn, kích thước lớn hơn, hình khác, hoặc một nơi mà các đường nét dẫn tới.</p>`,
    cam: cam('emph', 28), lit: 'focal', look: {}, scene: 'emph',
    fig: "Một cái khác biệt",
  },
  {
    kicker: "4.5 · Lớp K–5", title: "Xem tranh", sub: "mô tả, phân tích, diễn giải, đánh giá",
    body: `
      <p class="lede">Nói về nghệ thuật gồm ${M.STEPS.length} bước, từng bước một.</p>
      <ol>
        ${M.STEPS.map(([k, q]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${q}</li>`).join('\n        ')}
      </ol>
      <p><b>Mô tả</b> chỉ những gì ai cũng thấy: một hình tròn đỏ, hai ngọn đồi xanh, một ngôi nhà nhỏ. <b>Phân tích</b> cách các phần được sắp xếp: mặt trời ở cao bên phải, các ngọn đồi chồng lên nhau. <b>Diễn giải</b> điều nó có thể muốn nói hoặc cảm giác của nó: một buổi sáng yên tĩnh ở miền quê.</p>
      <p>Cuối cùng là <b>đánh giá</b>, và đưa ra lí do từ chính tác phẩm: “Nó gợi cảm giác yên bình vì các hình đơn giản và các đường phần lớn nằm ngang.”</p>`,
    cam: cam('look', 32, { dy: -0.3 }), lit: 'steps', look: {}, scene: 'look',
    fig: "Bốn bước xem tranh",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  row0: { text: "Một hoa văn: cùng một đơn vị lặp đi lặp lại.", facts: s => [['pieces', `${M.openShown(s.c)}`], ['unit', "hình tròn, hình vuông"]] },
  units: { text: "Đơn vị lặp lại của mỗi hàng.", facts: () => M.PATTERNS.map(u => [u, `${u.length} pieces`]) },
  next: { text: "Khi đơn vị kết thúc, nó bắt đầu lại.", facts: () => M.PATTERNS.map(u => [u, M.SHAPE_OF[M.nextOf(u)]]) },
  ...Object.fromEntries(M.PATTERNS.map(u => [u.toLowerCase(), { text: `Một hoa văn ${u}, hiện ${M.REPEATS} lần.`, facts: () => [['unit', shapes(u)]] }])),
  left: { text: "Một nửa của một hình đối xứng.", facts: () => [['spots', '2']] },
  mirror: { text: "Cũng nửa đó, lật qua trục.", facts: () => [['spots', '2'], ['matches', 'yes']] },
  line: { text: "Trục đối xứng: gấp ở đây.", facts: () => [['halves', '2']] },
  seesaw: { text: "Nằm ngang khi hai bên cân bằng.", facts: s => [['tilt', Math.abs(M.tilt(s.c)) < 0.01 ? 'level' : "nghiêng sang trái"]] },
  big: { text: "Nặng, gần giữa.", facts: () => [['weight', `${M.BIG.w}`], ["bước ra", `${M.BIG.d}`]] },
  small: { text: "Nhẹ, ở xa hơn.", facts: s => [['weight', `${M.SMALL.w}`], ["bước ra", M.smallD(s.c).toFixed(1)]] },
  radial: { text: "Các phần được sắp xếp quanh một tâm.", facts: () => [['petals', `${M.PETALS}`]] },
  crowd: { text: "Nhiều cái giống nhau: không cái nào nổi bật.", facts: () => [['discs', `${M.GRID[0] * M.GRID[1] - 1}`]] },
  focal: { text: "Khác về màu và kích thước: tâm điểm.", facts: () => [["khác ở", "màu, kích thước"]] },
  artwork: { text: "Một phong cảnh để ngắm.", facts: () => [['parts', "đồi, nhà, mặt trời"]] },
  steps: { text: "Mô tả, phân tích, diễn giải, đánh giá.", facts: s => [['now', M.STEPS[Math.max(M.stepNow(s.c), 0)][0]]] },
};
