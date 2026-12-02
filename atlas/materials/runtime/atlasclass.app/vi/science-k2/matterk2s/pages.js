// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const yesOf = key => M.MATS.filter(m => m[key]).map(m => m.name.toLowerCase());

export const PAGES = [
  {
    kicker: "Chương 7", title: "Chất liệu", sub: "mọi vật được làm từ gì",
    body: `
      <p class="lede">Mọi vật đều được làm từ một thứ gì đó. Thứ mà nó được làm ra gọi là <b>vật liệu</b>.</p>
      <p>Đây là ${M.MATS.length} vật liệu: ${M.MATS.map(m => m.name.toLowerCase()).join(', ')}.</p>
      <p>Mỗi vật liệu có những <b>tính chất</b> riêng. Nó cứng hay mềm? Nó có uốn cong được không? Bạn có nhìn xuyên qua nó được không?</p>`,
    cam: cam('open', 22, { dy: 1.2 }), lit: 'mats0', look: {}, scene: 'open',
    fig: "Năm vật liệu",
  },
  {
    kicker: "7.1 · Lớp 2", title: "Phân loại theo tính chất", sub: "mỗi lần một phép thử",
    body: `
      <p class="lede">Các nhà khoa học phân loại mọi vật theo tính chất của chúng.</p>
      <ul class="rules">${M.TESTS.map(t => `<li>${t.q} Có: ${yesOf(t.key).join(', ')}.</li>`).join('')}</ul>
      <p>Mỗi phép thử xếp những khối giống nhau theo một cách mới.</p>`,
    cam: cam('sort', 25, { dy: 1.2 }), lit: 'blocks1', look: {}, scene: 'sort',
    fig: "Phân loại năm khối",
  },
  {
    kicker: "7.2 · Lớp 2", title: "Chất rắn và chất lỏng", sub: "giữ nguyên hình dạng, hoặc lấy hình dạng của vật chứa",
    body: `
      <p class="lede">Một khối là <b>chất rắn</b>. Nó giữ hình dạng riêng của mình, dù bạn đặt nó ở đâu.</p>
      <p>Nước là <b>chất lỏng</b>. Nó lấy hình dạng của vật chứa nó.</p>
      <p>Rót ${M.WATER_ML} mL nước từ một cái cốc cao sang một cái bát rộng. Bây giờ nước trông thấp và rộng. Nhưng đó vẫn là nước ấy, và vẫn là lượng ấy.</p>`,
    cam: cam('liquid', 23, { dy: 1.6 }), lit: 'water2', look: {}, scene: 'liquid',
    fig: "Cùng một lượng nước, hai hình dạng",
  },
  {
    kicker: "7.3 · Lớp 2", title: "Vật liệu tốt nhất cho công việc", sub: "hãy thử nó",
    body: `
      <p class="lede">Vật liệu nào làm quả bóng nảy tốt nhất? Một lớp học thử ba quả bóng.</p>
      <p>Các bạn thả từng quả từ độ cao ${M.DROP_CM} cm. Các bạn xem nó nảy lên cao bao nhiêu.</p>
      <table class="data"><tr><th>quả bóng</th>${M.BALLS3.map(b => `<td>${b.name.toLowerCase()}</td>`).join('')}</tr><tr><th>nảy lên (cm)</th>${M.BALLS3.map(b => `<td>${b.cm}</td>`).join('')}</tr></table>
      <p>Cao su nảy cao nhất. Nó là vật liệu tốt nhất cho một quả bóng nảy.</p>`,
    cam: cam('bounce', 23, { dy: 1.6, dx: -0.6 }), lit: 'ball30', look: {}, scene: 'bounce',
    fig: "Ba quả bóng được thả",
  },
  {
    kicker: "7.4 · Lớp 2", title: "Mảnh nhỏ, vật mới", sub: "tháo ra, rồi lắp lại",
    body: `
      <p class="lede">Đây là ${M.BLOCKS4} khối xếp thành một tòa tháp.</p>
      <p>Hãy tháo tòa tháp ra. Dùng đúng ${M.BLOCKS4} khối đó để xây một cây cầu.</p>
      <p>Nhiều vật lớn được làm từ những mảnh nhỏ. Những mảnh ấy có thể được ghép thành một vật mới.</p>`,
    cam: cam('build', 21, { dy: 2.2 }), lit: 'blocks4', look: {}, scene: 'build',
    fig: "Một tòa tháp thành một cây cầu",
  },
  {
    kicker: "7.5 · Lớp 2", title: "Làm nóng và làm lạnh", sub: "có thay đổi quay lại được, có thay đổi thì không",
    body: `
      <p class="lede">Nhiệt có thể làm một vật liệu thay đổi. Làm lạnh cũng vậy.</p>
      <p>Làm ấm một viên đá, nó tan thành nước. Làm lạnh nước, nó đóng băng thành đá trở lại. Sự thay đổi đó có thể <b>quay lại</b>.</p>
      <p>Nấu một quả trứng, nó chuyển sang màu trắng và đặc lại. Để nguội, nó vẫn là trứng chín. Sự thay đổi đó không thể quay lại.</p>`,
    cam: cam('heat', 24, { dy: 1.6 }), lit: 'ice5', look: {}, scene: 'heat',
    fig: "Đá và một quả trứng, được làm nóng và làm lạnh",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  mats0: { text: "Mỗi vật liệu có những tính chất riêng.", facts: s => { const m = M.MATS[M.shown0(s.c)]; return [['material', m.name], ['hard?', m.hard ? 'yes' : 'no'], ['bends?', m.bends ? 'yes' : 'no'], ['see-through?', m.clear ? 'yes' : 'no']]; } },
  trays1: { text: "Có ở bên trái. Không ở bên phải.", facts: s => [['test', M.TESTS[M.test1(s.c)].q]] },
  blocks1: { text: "Những khối giống nhau, mỗi lần được xếp theo một cách mới.", facts: s => { const t = M.TESTS[M.test1(s.c)]; return [['test', t.q], ['yes', yesOf(t.key).join(', ')]]; } },
  cups2: { text: "Chất rắn giữ hình dạng riêng của chúng.", facts: () => [['glass', 'tall'], ['bowl', 'wide']] },
  water2: { text: "Chất lỏng lấy hình dạng của vật chứa nó.", facts: s => [['amount', `${M.WATER_ML} mL`], ['in', M.pour2(s.c) > 0.5 ? "cái bát" : "cái cốc"]] },
  stick3: { text: "Mọi quả bóng đều được thả từ cùng một độ cao.", facts: () => [["được thả từ", `${M.DROP_CM} cm`]] },
  ...Object.fromEntries(M.BALLS3.map((b, i) => [`ball3${i}`, { text: `Một quả bóng ${b.name.toLowerCase()}.`, facts: () => [["được thả từ", `${M.DROP_CM} cm`], ["nảy lên", `${b.cm} cm`]] }])),
  blocks4: { text: "Cùng những mảnh ấy, hình dạng mới.", facts: s => [['blocks', `${M.BLOCKS4}`], ['now', M.build4(s.c) > 0.5 ? "một cây cầu" : "một tòa tháp"]] },
  ice5: { text: "Tan khi ấm. Đóng băng khi lạnh. Nó có thể quay lại.", facts: s => [['temperature', `${Math.round(M.temp5(s.c))} °C`], ["đá đã tan", `${Math.round(100 * M.melted5(s.c))}%`]] },
  egg5: { text: "Chín hẳn rồi. Nó không thể quay lại.", facts: s => [['egg', M.cooked5(s.c) > 0.9 ? 'cooked' : "sống hoặc đang chín"]] },
};
