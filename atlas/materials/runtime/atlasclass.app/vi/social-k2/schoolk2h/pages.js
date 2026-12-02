// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 34 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "Chương 1", title: "Tôi và trường học của tôi", sub: "nhóm, quy tắc và lần lượt từng người",
    body: `
      <p class="lede">Em là một người. Em cũng là một phần của lớp.</p>
      <p>Lớp này có ${M.KIDS0} học sinh và một giáo viên. Bạn nhỏ màu đỏ là <b>em</b>.</p>
      <p>Khi em muốn nói, em giơ tay.</p>`,
    cam: cam('open', 22, { dz: 0.4 }), lit: 'me0', look: {}, scene: 'open',
    fig: "Lớp học của em",
  },
  {
    kicker: '1.1', title: "Em thuộc về các nhóm", sub: "từ em đến cộng đồng của em",
    body: `
      <p class="lede">Một <b>nhóm</b> là một số người ở cùng nhau.</p>
      <p>Em ở trong nhiều nhóm. Mỗi nhóm lớn hơn nhóm trước.</p>
      <ul class="rules">${M.GROUPS1.map(g => `<li>${g}</li>`).join('')}</ul>
      <p>Mọi người trong nhóm đều giúp nhóm, không chỉ người đứng đầu.</p>`,
    cam: cam('groups', 27, { dz: -0.6, el: 46 }), lit: 'me1', look: {}, scene: 'groups',
    fig: "Em và các nhóm quanh em",
  },
  {
    kicker: '1.2', title: "Vì sao chúng ta có quy tắc", sub: "quy tắc giúp chúng ta an toàn và công bằng",
    body: `
      <p class="lede">Một <b>quy tắc</b> cho chúng ta biết phải làm gì.</p>
      <p>Quy tắc giúp chúng ta <b>an toàn</b>. Quy tắc giúp mọi việc <b>công bằng</b>.</p>
      <p>Ở đây quy tắc là: đi thành một hàng, từng người một. Như vậy không ai bị xô đẩy ở cửa.</p>`,
    cam: cam('door', 25, { az: -20 }), lit: 'line2', look: {}, scene: 'door',
    fig: "Từng người một",
  },
  {
    kicker: '1.3', title: "Quy tắc ở nhiều nơi", sub: "ở trường, ở nhà, trên đường phố",
    body: `
      <p class="lede">Có quy tắc ở nhiều nơi, không chỉ ở trường.</p>
      <ul class="rules">
        <li><b>Ở nhà:</b> cất đồ chơi gọn gàng.</li>
        <li><b>Ở công viên:</b> lần lượt chơi cầu trượt.</li>
        <li><b>Trên đường phố:</b> xe dừng lại ở biển báo dừng. Mọi người qua đường ở vạch dành cho người đi bộ.</li>
      </ul>
      <p>Quy tắc cho cả một thị trấn hay cả một đất nước được gọi là <b>luật</b>.</p>`,
    cam: cam('street', 23, { el: 38 }), lit: 'stop3', look: {}, scene: 'street',
    fig: "Dừng lại, rồi mới qua",
  },
  {
    kicker: '1.4', title: "Những người phụ trách", sub: "người lãnh đạo giúp chúng ta làm theo quy tắc",
    body: `
      <p class="lede">Một số người <b>phụ trách</b>. Họ có một công việc phải làm.</p>
      <ul class="rules">${M.LEADERS4.map(([who, where, job]) => `<li><b>${who}</b> phụ trách ${where}. ${who} ${job}.</li>`).join('')}</ul>
      <p>Chúng ta nghe lời họ. Họ giúp chúng ta được an toàn.</p>`,
    cam: cam('charge', 26, { el: 30 }), lit: 'guard4', look: {}, scene: 'charge',
    fig: "Ai phụ trách và ở đâu",
  },
  {
    kicker: '1.5', title: "Lần lượt nói", sub: "lắng nghe, rồi chia sẻ",
    body: `
      <p class="lede">Trong một nhóm, chúng ta <b>lần lượt</b> nói.</p>
      <p>Một bạn cầm gậy nói và nói. Mọi người khác lắng nghe. Rồi chiếc gậy được chuyền cho bạn tiếp theo.</p>
      <p>Các bạn có thể nghĩ khác nhau. Điều đó không sao. Chúng ta lắng nghe và tử tế với nhau.</p>`,
    cam: cam('circle', 19, { el: 44 }), lit: 'stick5', look: {}, scene: 'circle',
    fig: "Quanh vòng tròn",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  room0: { text: "Lớp học là nơi để cùng nhau học.", facts: () => [['children', `${M.KIDS0}`], ['teachers', '1']] },
  kids0: { text: "Tất cả mọi người trong lớp.", facts: () => [['children', `${M.KIDS0}`], ['rows', `${M.ROWS0}`]] },
  me0: { text: "Một bạn nhỏ: em. Em giơ tay để nói.", facts: s => [['hand', M.hand0(s.c) > 0.5 ? 'up' : 'down']] },
  teacher0: { text: "Cô giáo giúp cả lớp học.", facts: () => [["phụ trách", "lớp học"]] },
  me1: { text: "Nhóm nhỏ nhất chỉ có mình em.", facts: () => [['people', '1']] },
  family1: { text: "Gia đình em: những người em sống cùng.", facts: () => [['group', 'family']] },
  class1: { text: "Lớp em: các bạn cùng lớp và cô giáo của em.", facts: () => [['group', 'class']] },
  school1: { text: "Trường em: tất cả các lớp cùng nhau.", facts: () => [['group', 'school']] },
  town1: { text: "Cộng đồng của em: những người sống và làm việc gần em.", facts: () => [['group', 'community']] },
  door2: { text: "Mỗi lần chỉ có một bạn qua được.", facts: s => [['through', `${M.through2(s.c)} of ${M.LINE2}`]] },
  line2: { text: "Quy tắc: đi thành một hàng, từng người một.", facts: s => [["thành hàng", `${M.LINE2}`], ['through', `${M.through2(s.c)}`]] },
  road3: { text: "Vạch qua đường cho biết nơi để băng qua.", facts: () => [["qua đường ở", "vạch qua đường"]] },
  stop3: { text: "Biển báo dừng là một quy tắc dành cho người lái xe.", facts: () => [['drivers', 'stop']] },
  car3: { text: "Chiếc xe dừng lại và chờ.", facts: s => [['car', M.stopped3(s.c) ? 'stopped' : 'moving']] },
  walkers3: { text: "Nhìn cả hai bên. Qua đường khi xe đã dừng.", facts: () => [['children', `${M.CROSSERS3}`]] },
  teacher4: { text: M.LEADERS4[0][2] + '.', facts: () => [["phụ trách", M.LEADERS4[0][1]]] },
  principal4: { text: M.LEADERS4[1][2] + '.', facts: () => [["phụ trách", M.LEADERS4[1][1]]] },
  guard4: { text: M.LEADERS4[2][2] + '.', facts: s => [['sign', M.paddle4(s.c) > 0.5 ? "giơ lên: dừng" : 'down']] },
  circle5: { text: "Một người nói. Những người khác lắng nghe.", facts: () => [['children', `${M.CIRCLE5}`]] },
  stick5: { text: "Chiếc gậy nói được chuyền quanh vòng tròn.", facts: s => [['turn', `${M.speaker5(s.c) + 1} of ${M.CIRCLE5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/schoolk2h.mjs
