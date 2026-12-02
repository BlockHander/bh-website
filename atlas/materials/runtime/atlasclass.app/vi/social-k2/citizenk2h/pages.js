// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count and year comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.9, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const [A, B] = M.CHOICES2;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Làm một công dân tốt", sub: "bỏ phiếu, người lãnh đạo và biểu tượng",
    body: `
      <p class="lede"><b>Công dân</b> là một thành viên của cộng đồng hoặc của đất nước.</p>
      <p>Công dân tốt làm theo các quy tắc, giúp đỡ người khác và chăm sóc cộng đồng của mình.</p>
      <p>Ở nhiều trường học, lá cờ được kéo lên mỗi buổi sáng.</p>`,
    cam: cam('open', 27, { dy: 1.8, dx: 0.8 }), lit: 'flag0', look: {}, scene: 'open',
    fig: "Lá cờ được kéo lên",
  },
  {
    kicker: '6.1', title: "Một công dân tốt", sub: "trung thực, công bằng, tốt bụng và hay giúp đỡ",
    body: `
      <p class="lede">Công dân tốt quan tâm đến người khác.</p>
      <ul class="rules">
        <li><b>Trung thực:</b> nói sự thật.</li>
        <li><b>Công bằng:</b> lần lượt đến lượt và chia sẻ.</li>
        <li><b>Tốt bụng:</b> giúp người cần giúp.</li>
        <li><b>Có trách nhiệm:</b> làm việc của mình, và giữ gìn đồ đạc.</li>
      </ul>
      <p>Một bạn cùng lớp làm rơi ${M.BOOKS1} cuốn sách. Một bạn giúp nhặt lên và trả lại.</p>`,
    cam: cam('help', 17, { dy: 0.5, el: 30 }), lit: 'helper1', look: {}, scene: 'help',
    fig: "Giúp một tay",
  },
  {
    kicker: '6.2', title: "Bỏ phiếu", sub: "mỗi người một phiếu",
    body: `
      <p class="lede">Khi một nhóm phải chọn, mọi người có thể <b>bỏ phiếu</b>.</p>
      <p>Mỗi người có <b>một</b> phiếu. Mỗi phiếu có giá trị như nhau.</p>
      <p>Lớp này bỏ phiếu chọn một thú cưng của lớp: ${A} hoặc ${B}. Có ${M.VOTERS2} bạn bỏ phiếu. ${A} được ${M.VOTES2[0]} phiếu. ${B} được ${M.VOTES2[1]} phiếu.</p>
      <p>Lựa chọn có nhiều phiếu nhất sẽ thắng: ${M.CHOICES2[M.WINNER2]}.</p>`,
    cam: cam('vote', 22, { dy: 1.6 }), lit: 'hamster2', look: {}, scene: 'vote',
    fig: `${A} hay ${B}?`,
  },
  {
    kicker: '6.3', title: "Người lãnh đạo và chính quyền", sub: "thị trấn, bang và đất nước",
    body: `
      <p class="lede"><b>Chính quyền</b> là nhóm người làm ra luật và điều hành một thị trấn, một bang hoặc một đất nước.</p>
      <ul class="rules">${M.LEVELS3.map(([lvl, who, where]) => `<li><b>${who}</b> lãnh đạo ${lvl}${lvl === 'country' ? '. The president works in the White House, in Washington, D.C.' : ''}${lvl === 'state' ? `. Our country has ${M.STATES3} states` : ''}.</li>`).join('')}</ul>
      <p>Chính quyền cũng mang đến các dịch vụ: đường sá, trường học, công viên và lính cứu hỏa.</p>
      <p>Công dân đã trưởng thành đi bầu để chọn những người lãnh đạo này.</p>`,
    cam: cam('leaders', 31, { dy: 0.6, el: 30 }), lit: 'pin3', look: {}, scene: 'leaders',
    fig: "Ai lãnh đạo ở đâu",
  },
  {
    kicker: '6.4', title: "Các biểu tượng của đất nước chúng ta", sub: "lá cờ, và hơn thế nữa",
    body: `
      <p class="lede"><b>Biểu tượng</b> là một thứ đại diện cho một điều khác.</p>
      <p>Lá cờ của Hoa Kỳ có ${M.STRIPES4} sọc: ${M.RED4} sọc đỏ và ${M.WHITE4} sọc trắng. Chúng tượng trưng cho ${M.STRIPES4} thuộc địa đã trở thành những bang đầu tiên.</p>
      <p>Lá cờ có ${M.STARS4} ngôi sao trắng trên nền xanh: mỗi ngôi sao đại diện cho một trong ${M.STARS4} bang.</p>
      <p>Các biểu tượng khác: đại bàng đầu trắng, Tượng Nữ thần Tự do và Chuông Tự do.</p>`,
    cam: cam('flag', 25, { dy: 2.7, el: 8 }), lit: 'flag4', look: {}, scene: 'flag',
    fig: `${M.STRIPES4} sọc, ${M.STARS4} ngôi sao`,
  },
  {
    kicker: '6.5', title: "Ngày Độc lập", sub: "sinh nhật của đất nước chúng ta",
    body: `
      <p class="lede">Hoa Kỳ có một ngày sinh nhật: <b>ngày 4 tháng Bảy</b>.</p>
      <p>Vào ngày 4 tháng Bảy năm ${M.Y0}, các nhà lãnh đạo của ${M.STRIPES4} thuộc địa tuyên bố họ thoát khỏi nước Anh. Họ viết điều đó trong <b>Tuyên ngôn Độc lập</b>.</p>
      <p>Từ ${M.Y0} đến ${M.Y1} là ${M.YEARS5} năm. Vào năm ${M.Y1}, đất nước tròn ${M.YEARS5} tuổi.</p>`,
    cam: cam('july', 29, { dx: -1, dy: 0.8, el: 8 }), lit: 'now5', look: {}, scene: 'july',
    fig: `${M.Y0} đến ${M.Y1}`,
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  school0: { text: "Trường của chúng ta.", facts: () => [['flag', "tung bay mỗi ngày"]] },
  pole0: { text: "Lá cờ được kéo lên cột.", facts: s => [['flag', M.raise0(s.c) > 0.95 ? "ở điểm cao nhất" : "đi lên"]] },
  flag0: { text: "Lá cờ của Hoa Kỳ.", facts: () => [['stripes', `${M.STRIPES4}`], ['stars', `${M.STARS4}`]] },
  friend1: { text: "Một bạn cùng lớp cần giúp đỡ.", facts: () => [['dropped', `${M.BOOKS1} books`]] },
  books1: { text: "Những cuốn sách bị rơi.", facts: s => [['books', M.give1(s.c) > 0.99 || M.drop1(s.c) < 0.01 ? "trên tay" : "trên sàn"]] },
  helper1: { text: "Một công dân tốt giúp đỡ.", facts: () => [['is', "tốt bụng và hay giúp đỡ"]] },
  votes2: { text: "Mỗi người một phiếu.", facts: s => [["số phiếu đã bỏ", `${M.cast2(s.c)} of ${M.VOTERS2}`]] },
  fish2: { text: `Phiếu bầu cho ${A}.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[0]}`]] },
  hamster2: { text: `Phiếu bầu cho ${B}.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[1]}`]] },
  town3: { text: "Thị trưởng lãnh đạo một thị trấn hoặc thành phố.", facts: () => [["làm việc ở", M.LEVELS3[0][2]]] },
  state3: { text: "Thống đốc lãnh đạo một bang.", facts: () => [["làm việc ở", M.LEVELS3[1][2]], ['states', `${M.STATES3}`]] },
  country3: { text: "Tổng thống lãnh đạo đất nước.", facts: () => [["làm việc ở", "Nhà Trắng"]] },
  pin3: { text: "Người lãnh đạo đang được nêu tên.", facts: s => [[M.LEVELS3[M.level3(s.c)][0], M.LEVELS3[M.level3(s.c)][1]]] },
  flag4: { text: "Các sọc là cho 13 thuộc địa; các ngôi sao là cho 50 bang.", facts: s => [['stripes', `${M.stripes4(s.c)} of ${M.STRIPES4}`], ['stars', `${M.stars4(s.c)} of ${M.STARS4}`]] },
  line5: { text: `Từ ${M.Y0} đến ${M.Y1}.`, facts: () => [['years', `${M.YEARS5}`]] },
  declaration5: { text: "Tuyên ngôn Độc lập.", facts: () => [['adopted', `Ngày 4 tháng Bảy năm ${M.Y0}`]] },
  now5: { text: "Các năm kể từ 1776.", facts: s => [['year', `${M.year5(s.c)}`], ["số năm kể từ", `${M.year5(s.c) - M.Y0}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/citizenk2h.mjs
