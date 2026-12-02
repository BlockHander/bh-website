// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every price and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.8, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const $ = M.money;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Nhu cầu, mong muốn, hàng hóa và dịch vụ", sub: "tiền, lựa chọn và tiết kiệm",
    body: `
      <p class="lede">Mọi người mua đồ bằng <b>tiền</b>.</p>
      <p>Ở đây một quả táo có giá ${$(M.PRICE0)}. Người mua đưa cho người bán một đồng quarter. Người bán đưa cho người mua một quả táo.</p>
      <p>Giá là số tiền mà một thứ phải trả. (Các giá trong chương này là tự nghĩ ra.)</p>`,
    cam: cam('open', 20), lit: 'apple0', look: {}, scene: 'open',
    fig: `Một quả táo giá ${$(M.PRICE0)}`,
  },
  {
    kicker: '5.1', title: "Nhu cầu và mong muốn", sub: "những gì chúng ta phải có, và những gì chúng ta muốn có",
    body: `
      <p class="lede"><b>Nhu cầu</b> là những thứ chúng ta phải có để sống.</p>
      <p>Thức ăn, nước, quần áo và một ngôi nhà là nhu cầu.</p>
      <p class="lede"><b>Mong muốn</b> là những thứ chúng ta thích có. Không có chúng chúng ta vẫn sống được.</p>
      <p>Một món đồ chơi và một trò chơi điện tử là mong muốn.</p>
      <p>Hãy lo cho nhu cầu trước. Sau đó hãy nghĩ đến mong muốn.</p>`,
    cam: cam('needs', 26, { el: 34 }), lit: 'wants1', look: {}, scene: 'needs',
    fig: "Phân loại nhu cầu và mong muốn",
  },
  {
    kicker: '5.2', title: "Hàng hóa và dịch vụ", sub: "những thứ chúng ta mua, và công việc được làm cho chúng ta",
    body: `
      <p class="lede"><b>Hàng hóa</b> là những thứ bạn có thể chạm vào và sử dụng. Bánh mì, táo và giày là hàng hóa.</p>
      <p class="lede"><b>Dịch vụ</b> là những công việc người khác làm cho bạn. Sơn hàng rào, cắt tóc và dạy học là dịch vụ.</p>
      <p><b>Nhà sản xuất</b> làm ra hàng hóa hoặc cung cấp dịch vụ. <b>Người tiêu dùng</b> mua và sử dụng chúng. Bạn là một người tiêu dùng!</p>`,
    cam: cam('goods', 27), lit: 'fence2', look: {}, scene: 'goods',
    fig: "Một người thợ làm bánh và một người thợ sơn",
  },
  {
    kicker: '5.3', title: "Đưa ra lựa chọn", sub: "không đủ tiền cho mọi thứ",
    body: `
      <p class="lede">Chúng ta không thể có mọi thứ mình muốn. Vì vậy chúng ta phải <b>lựa chọn</b>.</p>
      <p>Em có ${$(M.HAVE3)}. Quả bóng giá ${$(M.BALL3)}. Cuốn sách giá ${$(M.BOOK3)}.</p>
      <p>${$(M.HAVE3)} đủ cho một thứ, không đủ cho cả hai. Nếu em mua quả bóng, em phải bỏ cuốn sách.</p>
      <p>Mỗi lựa chọn nghĩa là phải từ bỏ một thứ gì đó.</p>`,
    cam: cam('choice', 19), lit: 'ball3', look: {}, scene: 'choice',
    fig: "Quả bóng hay cuốn sách",
  },
  {
    kicker: '5.4', title: "Kiếm tiền", sub: "mọi người làm việc để kiếm thu nhập",
    body: `
      <p class="lede">Mọi người <b>làm việc</b> để kiếm tiền. Số tiền họ kiếm được gọi là <b>thu nhập</b>.</p>
      <p>Người công nhân này chuyển các hộp vào một cửa hàng. Tiền công là ${$(M.PAY4)} cho mỗi hộp. Sau ${M.BOXES4} hộp, người công nhân kiếm được ${$(M.BOXES4 * M.PAY4)}.</p>
      <p>Mọi người dùng thu nhập để mua những thứ họ cần và những thứ họ muốn.</p>`,
    cam: cam('earn', 27), lit: 'pay4', look: {}, scene: 'earn',
    fig: `${M.BOXES4} hộp, ${$(M.BOXES4 * M.PAY4)}`,
  },
  {
    kicker: '5.5', title: "Tiết kiệm", sub: "giữ tiền để dùng sau",
    body: `
      <p class="lede"><b>Tiết kiệm</b> là giữ tiền để dùng sau.</p>
      <p>Một con diều giá ${$(M.KITE5)}. Mỗi tuần bỏ ${$(M.SAVE5)} vào một cái lọ. Sau ${M.WEEKS5} tuần có ${$(M.KITE5)}: đủ để mua con diều.</p>
      <p>Mọi người cũng tiết kiệm tiền ở <b>ngân hàng</b>. Ngân hàng giữ tiền an toàn.</p>`,
    cam: cam('save', 20, { dy: 1.0 }), lit: 'coins5', look: {}, scene: 'save',
    fig: "Tiết kiệm để mua một con diều",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  stand0: { text: "Một người bán táo.", facts: () => [['price', `${$(M.PRICE0)} each`]] },
  buyer0: { text: "Một người mua trả tiền để mua hàng hóa.", facts: () => [['pays', $(M.PRICE0)]] },
  apple0: { text: "Quả táo là một hàng hóa.", facts: () => [['price', $(M.PRICE0)]] },
  coin0: { text: "Một đồng quarter.", facts: () => [['worth', `${M.VALUE.quarter}¢`]] },
  needs1: { text: "Nhu cầu: chúng ta phải có để sống.", facts: () => M.NEEDS1.map(n => [n, 'need']) },
  wants1: { text: "Mong muốn: có thì tốt.", facts: () => M.WANTS1.map(n => [n, 'want']) },
  baker2: { text: "Người thợ làm bánh là nhà sản xuất hàng hóa.", facts: s => [['loaves', `${M.loaves2(s.c)}`]] },
  bread2: { text: "Bánh mì là một hàng hóa.", facts: s => [['made', `${M.loaves2(s.c)} of ${M.LOAVES2}`]] },
  painter2: { text: "Người thợ sơn cung cấp một dịch vụ.", facts: s => [["tấm ván đã sơn", `${M.painted2(s.c)}`]] },
  fence2: { text: "Sơn hàng rào là một dịch vụ.", facts: s => [['painted', `${M.painted2(s.c)} of ${M.BOARDS2}`]] },
  shelf3: { text: "Hai thứ em muốn.", facts: () => [['ball', $(M.BALL3)], ['book', $(M.BOOK3)]] },
  ball3: { text: "Lựa chọn của em.", facts: () => [['costs', $(M.BALL3)]] },
  book3: { text: "Thứ em bỏ lại.", facts: () => [['costs', $(M.BOOK3)]] },
  money3: { text: "Đủ cho một thứ.", facts: () => [["Em có", $(M.HAVE3)], ["cả hai giá", $(M.BALL3 + M.BOOK3)]] },
  work4: { text: "Một công việc: chuyển các hộp.", facts: s => [["số hộp đã chuyển", `${M.moved4(s.c)} of ${M.BOXES4}`]] },
  worker4: { text: "Người công nhân kiếm được thu nhập.", facts: s => [['earned', $(M.earned4(s.c))]] },
  pay4: { text: `${$(M.PAY4)} cho mỗi hộp.`, facts: s => [['earned', $(M.earned4(s.c))]] },
  jar5: { text: "Một cái lọ để tiết kiệm.", facts: s => [['saved', $(M.saved5(s.c))]] },
  coins5: { text: "Một đồng quarter mỗi tuần.", facts: s => [['week', `${M.week5(s.c)}`], ['saved', $(M.saved5(s.c))]] },
  kite5: { text: "Mục tiêu.", facts: () => [['costs', $(M.KITE5)]] },
  bank5: { text: "Ngân hàng giữ tiền an toàn.", facts: () => [['money', "được giữ an toàn"]] },
};
export const PRACTICE = {};   // the paid questions are in problems/goodsk2h.mjs
