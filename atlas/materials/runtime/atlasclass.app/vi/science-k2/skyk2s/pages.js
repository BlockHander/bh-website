// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const winter = M.HOURS5[11], summer = M.HOURS5[5];

export const PAGES = [
  {
    kicker: "Chương 6", title: "Những quy luật trên bầu trời", sub: "Mặt Trời, Mặt Trăng và các vì sao",
    body: `
      <p class="lede">Mỗi buổi sáng Mặt Trời mọc. Mỗi buổi chiều tối nó lặn.</p>
      <p>Nó mọc ở phía <b>đông</b>. Giữa trưa nó ở cao trên bầu trời. Nó lặn ở phía <b>tây</b>.</p>
      <p>Bầu trời có những quy luật. Mọi việc xảy ra lặp đi lặp lại, nên chúng ta biết điều gì sẽ đến tiếp theo.</p>
      <p class="note">Đừng bao giờ nhìn thẳng vào Mặt Trời. Nó có thể làm hại mắt bạn.</p>`,
    cam: cam('open', 34, { dy: 2.6 }), lit: 'sun0', look: {}, scene: 'open',
    fig: "Đường đi của Mặt Trời trong một ngày",
  },
  {
    kicker: "6.1 · Lớp 1", title: "Bóng trong ngày", sub: "dài, ngắn, dài",
    body: `
      <p class="lede">Một cái cột đứng dưới nắng. Bóng của nó chỉ ra xa Mặt Trời.</p>
      <p>Buổi sáng Mặt Trời còn thấp. Bóng dài.</p>
      <p>Giữa trưa Mặt Trời ở cao. Bóng ngắn.</p>
      <p>Buổi chiều Mặt Trời lại thấp. Bóng lại dài, nhưng bây giờ nó chỉ về hướng ngược lại.</p>`,
    cam: cam('shadow', 31, { dy: 2.4 }), lit: 'shadow1', look: {}, scene: 'shadow',
    fig: "Bóng của một cái cột trong ngày",
  },
  {
    kicker: '6.2 · Grade 1', title: "Ngày và đêm", sub: "Trái Đất quay",
    body: `
      <p class="lede">Mặt Trời chiếu sáng một nửa Trái Đất. Nửa đó là ban ngày. Nửa kia là ban đêm.</p>
      <p>Trái Đất quay đủ một vòng cứ sau ${M.HOURS} giờ. Khi nó quay, nhà bạn đi vào vùng sáng, rồi đi ra khỏi đó.</p>
      <p>Vì vậy Mặt Trời có vẻ như mọc và lặn. Thật ra là Trái Đất quay.</p>`,
    cam: cam('spin', 32, { dy: 0.8, dx: -1.6, el: 14 }), lit: 'you2', look: {}, scene: 'spin',
    fig: "Trái Đất quay từ ban ngày sang ban đêm",
  },
  {
    kicker: "6.3 · Lớp 1", title: "Các hình dạng của Mặt Trăng", sub: "một quy luật mỗi tháng",
    body: `
      <p class="lede">Mặt Trăng có vẻ như đổi hình dạng. Thật ra nó không đổi.</p>
      <p>Mặt Trời luôn chiếu sáng một nửa Mặt Trăng. Khi Mặt Trăng đi vòng quanh Trái Đất, chúng ta thấy nhiều hơn hoặc ít hơn phần được chiếu sáng.</p>
      <p>Nó đi từ một vầng <b>trăng lưỡi liềm</b> mỏng, đến <b>một nửa</b>, đến <b>trăng tròn</b>, rồi quay lại. Việc này mất khoảng ${M.MONTH} ngày. Rồi nó bắt đầu lại.</p>`,
    cam: cam('moon', 30, { dy: 1.6 }), lit: 'moon3', look: {}, scene: 'moon',
    fig: "Các hình dạng của Mặt Trăng trong một tháng",
  },
  {
    kicker: "6.4 · Lớp 1", title: "Sao", sub: "luôn luôn có mặt",
    body: `
      <p class="lede">Ban đêm bạn thấy nhiều ngôi sao. Ban ngày thì không.</p>
      <p>Ban ngày các ngôi sao vẫn ở đó. Ánh sáng Mặt Trời sáng đến mức che mất chúng.</p>
      <p>Mặt Trời cũng là một ngôi sao. Nó là ngôi sao gần chúng ta nhất.</p>`,
    cam: cam('stars', 31, { dy: 3.0 }), lit: 'stars4', look: {}, scene: 'stars',
    fig: "Các vì sao hiện ra vào ban đêm",
  },
  {
    kicker: "6.5 · Lớp 1", title: "Ngày dài, ngày ngắn", sub: "ánh sáng ban ngày trong suốt cả năm",
    body: `
      <p class="lede">Có những ngày có nhiều ánh sáng ban ngày hơn những ngày khác.</p>
      <p>Các cột cho thấy số giờ ban ngày ở Chicago vào một ngày của mỗi tháng.</p>
      <p>Vào tháng 12 chỉ có khoảng ${winter} giờ ban ngày. Vào tháng 6 có khoảng ${summer} giờ.</p>
      <p>Ngày mùa đông ngắn. Ngày mùa hè dài. Quy luật này quay lại mỗi năm.</p>`,
    cam: cam('year', 32, { dy: 2.8, dx: -0.3 }), lit: 'chart5', look: {}, scene: 'year',
    fig: "Số giờ ban ngày ở Chicago",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  land0: { text: "Chúng ta quay mặt về phía nam. Đông ở bên trái. Tây ở bên phải.", facts: () => [['sunrise', 'east'], ['sunset', 'west']] },
  sun0: { text: "Lên ở phía đông, xuống ở phía tây.", facts: s => [['time', M.clockText(s.c)], ["một phần của ngày", M.part(s.c)]] },
  post1: { text: "Nó chắn ánh sáng Mặt Trời và tạo ra một cái bóng.", facts: () => [['height', `${M.POST} m`]] },
  sun1: { text: "Thấp vào buổi sáng và buổi chiều, cao vào giữa trưa.", facts: s => [["độ cao trên bầu trời", M.night(s.c) ? 'down' : `${Math.round(M.alt(s.c))}°`]] },
  shadow1: { text: "Dài khi Mặt Trời thấp. Ngắn khi Mặt Trời cao.", facts: s => [['time', M.clockText(s.c)], ['shadow', M.night(s.c) || !isFinite(M.shadow(s.c)) ? '—' : `${M.shadow(s.c).toFixed(1)} m`]] },
  sun2: { text: "Nó chiếu sáng nửa Trái Đất quay mặt về phía nó.", facts: () => [['lights', "một nửa Trái Đất"]] },
  earth2: { text: "Nó quay một vòng mỗi ngày.", facts: () => [["một vòng", `${M.HOURS} hours`]] },
  you2: { text: "Nhà bạn quay vào ban ngày, rồi quay vào ban đêm.", facts: s => [['now', M.facing2(s.c) ? 'day' : 'night']] },
  row3: { text: "Các hình dạng nối tiếp theo thứ tự, rồi bắt đầu lại.", facts: () => [["tất cả các hình dạng", `khoảng ${M.MONTH} ngày`]] },
  moon3: { text: "Chúng ta thấy nhiều hơn hoặc ít hơn phần được chiếu sáng của nó.", facts: s => [['shape', M.PHASES[M.phase3(s.c)]], ["số ngày kể từ trăng mới", `${M.day3(s.c)}`]] },
  sky4: { text: "Sáng vào ban ngày. Tối vào ban đêm.", facts: s => [['now', M.dark4(s.c) > 0.6 ? 'night' : 'day']] },
  stars4: { text: "Luôn ở đó. Bị ánh sáng Mặt Trời che đi vào ban ngày.", facts: () => [["các ngôi sao đã vẽ", `${M.STARS}`]] },
  sun4: { text: "Ngôi sao gần nhất. Ánh sáng của nó che mất những ngôi sao khác.", facts: () => [] },
  chart5: { text: "Mùa hè có nhiều ánh sáng ban ngày hơn, mùa đông có ít hơn.", facts: s => [[M.MONTHS[M.month5(s.c)], `khoảng ${M.HOURS5[M.month5(s.c)]} giờ`], ["Tháng 12", `khoảng ${winter} giờ`], ["Tháng 6", `khoảng ${summer} giờ`]] },
};
