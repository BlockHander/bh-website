// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const yn = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "Chương 8", title: "Vật chất và sự biến đổi của vật chất", sub: "các hạt, tính chất và chất mới",
    body: `
      <p class="lede"><b>Vật chất</b> là mọi thứ có trọng lượng và chiếm chỗ trong không gian. Nước, đường, không khí và bạn đều là vật chất.</p>
      <p>Mọi vật chất đều được tạo nên từ các <b>hạt</b> nhỏ đến mức không thể nhìn thấy. Trong hình, đường được khuấy vào nước. Đường dường như biến mất, nhưng cái cân cho thấy nó vẫn còn đó: ${M.WATER_G} g nước và ${M.SUGAR_G} g đường cùng nặng ${M.SOLUTION_G} g.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: -12, el: 14, dist: 22 }, lit: 'sugar2', look: {}, scene: 'dissolve',
    fig: "Đường trong nước, trên cân",
  },
  {
    kicker: "8.1 · Lớp 5", title: "Những hạt quá nhỏ để nhìn thấy", sub: "không khí cũng là vật chất",
    body: `
      <p class="lede">Bạn không nhìn thấy không khí, nhưng nó được tạo nên từ các hạt. Bơm không khí vào một quả bóng bay, và các hạt đẩy vào lớp vỏ từ bên trong. Quả bóng phồng lên.</p>
      <p>Không khí cũng có trọng lượng. Khoảng ${M.AIR_G_PER_L} g không khí chiếm đầy mỗi lít. Vì vậy một quả bóng ${M.BALLOON_L} lít (kích thước giả định) chứa khoảng ${M.BALLOON_AIR_G} g không khí.</p>
      <p>Mỗi quả cầu đỏ trong hình đại diện cho rất, rất nhiều hạt thật. Các hạt thật nhỏ đến mức không thể nhìn thấy, ngay cả bằng kính lúp.</p>`,
    cam: { target: [ST.air, 2.6, 0], az: -10, el: 10, dist: 26 }, lit: 'air1', look: {}, scene: 'air',
    fig: "Một quả bóng bay được bơm đầy không khí",
  },
  {
    kicker: "8.2 · Lớp 5", title: "Sự hòa tan", sub: "đường vẫn còn đó",
    body: `
      <p class="lede">Khi đường <b>hòa tan</b>, nó vỡ thành các hạt quá nhỏ để nhìn thấy. Chúng lan ra giữa các hạt nước.</p>
      <p>Bạn không còn nhìn thấy đường nữa, nhưng bạn vẫn nếm được nó. Và cái cân cho thấy nó vẫn còn đó (lượng giả định):</p>
      ${rows(['', 'weight'], [['water', `${M.WATER_G} g`], ['sugar', `${M.SUGAR_G} g`], ["nước đường", `${M.SOLUTION_G} g`]])}
      <p>Để nước bay hơi hết, đường sẽ còn lại trong cốc.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: 8, el: 12, dist: 20 }, lit: 'scale2', look: {}, scene: 'dissolve',
    fig: "Đường lan ra trong nước",
  },
  {
    kicker: "8.3 · Lớp 5", title: "Đổi dạng thì trọng lượng không đổi", sub: "nóng chảy, đông đặc và sôi",
    body: `
      <p class="lede">Vật chất có thể đổi dạng: đá <b>nóng chảy</b> thành nước, nước <b>đông đặc</b> thành đá, và nước sôi thành chất khí.</p>
      <p>Khi vật chất đổi dạng, trọng lượng của nó vẫn giữ nguyên. Một viên đá lạnh nặng ${M.ICE_G} g (giả định) tan thành ${M.ICE_G} g nước. Không có hạt nào được thêm vào hay lấy đi. Chúng chỉ chuyển động theo cách khác.</p>
      <p>Điều này đúng với mọi sự biến đổi: tổng trọng lượng của vật chất được <b>bảo toàn</b> (giữ nguyên).</p>`,
    cam: { target: [ST.melt, 1, 0], az: -10, el: 16, dist: 18 }, lit: 'ice3', look: {}, scene: 'melt',
    fig: "Một viên đá lạnh tan chảy trên cân",
  },
  {
    kicker: "8.4 · Lớp 5", title: "Tính chất của các vật liệu", sub: "cách phân biệt vật liệu này với vật liệu khác",
    body: `
      <p class="lede">Một <b>tính chất</b> là điều bạn có thể quan sát hoặc thử về một vật liệu. Tính chất giúp bạn nhận ra vật liệu đó.</p>
      ${rows(['material', ...M.PROPS], M.OBJECTS.map(o => [o[1], ...o.slice(2).map(yn)]))}
      <p>Trong hình, một thanh nam châm đi qua từng vật. Nó chỉ hút chiếc đinh thép lên. Đồng và nhôm cũng là kim loại, nhưng nam châm không hút chúng.</p>
      <p>Những tính chất khác: màu sắc, độ cứng và việc vật liệu là chất rắn, chất lỏng hay chất khí.</p>`,
    cam: { target: [ST.props, 1, 0], az: -6, el: 16, dist: 34 }, lit: 'magnet4', look: {}, scene: 'props',
    fig: "Một thanh nam châm trên sáu vật liệu",
  },
  {
    kicker: "8.5 · Lớp 5", title: "Trộn để tạo ra chất mới", sub: "chất mới, và trọng lượng như cũ",
    body: `
      <p class="lede">Đôi khi trộn hai chất sẽ tạo ra một <b>chất mới</b> có những tính chất mới.</p>
      <p>Muối nở (một loại bột) và giấm (một chất lỏng) trộn vào nhau sẽ sủi bọt. Chúng tạo ra một chất khí, là carbon dioxide, mà trước đó không có. Trong một túi kín, chất khí làm túi phồng lên.</p>
      <p>Không có gì đi vào hay ra khỏi túi, nên trọng lượng vẫn như cũ (lượng giả định):</p>
      ${rows(['', 'weight'], [["muối nở", `${M.BAG.soda} g`], ['vinegar', `${M.BAG.vinegar} g`], ['bag', `${M.BAG.bag} g`], ["trước và sau", `${M.BAG_G} g`]])}
      <p>Không phải hỗn hợp nào cũng tạo ra chất mới. Cát và mạt sắt tạo thành một <b>hỗn hợp</b>. Mỗi thứ giữ tính chất riêng của nó, nên nam châm có thể hút sắt ra lại.</p>`,
    cam: { target: [ST.react, 1.3, 0], az: 12, el: 14, dist: 20 }, lit: 'gas5', look: {}, scene: 'react',
    fig: "Muối nở và giấm trong một túi kín",
  },
];

const obj = o => ({ text: `${o[1][0].toUpperCase() + o[1].slice(1)}.`, facts: () => M.PROPS.map((p, i) => [p, yn(o[2 + i])]) });
export const PLATES = {
  stand1: { text: "Một cái bơm đẩy không khí vào quả bóng bay.", facts: () => [] },
  balloon1: { text: "Quả bóng phồng lên vì không khí bên trong chiếm chỗ.", facts: s => [['filled', `${Math.round(M.fillB(s.c) * 100)}%`]] },
  air1: { text: "Các hạt không khí: quá nhỏ để nhìn thấy, nhưng chúng đẩy vào quả bóng và có trọng lượng.", facts: () => [["1 lít không khí", `khoảng ${M.AIR_G_PER_L} g`], [`${M.BALLOON_L} liters`, `khoảng ${M.BALLOON_AIR_G} g`]] },
  scale2: { text: "Cái cân chỉ cùng một số trước và sau khi đường tan.", facts: () => [["nước + đường", `${M.WATER_G} g + ${M.SUGAR_G} g`], ["nước đường", `${M.SOLUTION_G} g`]] },
  glass2: { text: "Một cốc nước. Các hạt của nó (màu xanh) luôn chuyển động.", facts: () => [['water', `${M.WATER_G} g`]] },
  sugar2: { text: "Các hạt đường (màu đỏ) lan ra giữa các hạt nước. Chúng quá nhỏ để nhìn thấy, nhưng vẫn còn đó.", facts: s => [['sugar', `${M.SUGAR_G} g`], ['looks', M.spread(s.c) > 0.5 ? 'dissolved' : "một cục"]] },
  scale3: { text: "Cái cân chỉ cùng một số trong khi đá tan.", facts: () => [['weight', `${M.ICE_G} g`]] },
  ice3: { text: "Nước đá: nước ở thể rắn. Khi được làm ấm, nó nóng chảy thành chất lỏng.", facts: s => [['melted', `${Math.round(M.melt(s.c) * 100)}%`]] },
  melt3: { text: "Nước vừa tan: vẫn là những hạt đó, bây giờ ở thể lỏng.", facts: () => [['weight', `${M.ICE_G} g`]] },
  table4: { text: "Sáu đồ vật làm từ sáu vật liệu.", facts: () => [] },
  magnet4: { text: "Một thanh nam châm. Nó hút sắt và thép, nên trong sáu vật này nó chỉ hút chiếc đinh.", facts: () => [['pulled', M.MAGNETIC.join(', ')]] },
  nail4: obj(M.OBJECTS[0]), coin4: obj(M.OBJECTS[1]), foil4: obj(M.OBJECTS[2]), marble4: obj(M.OBJECTS[3]), spoon4: obj(M.OBJECTS[4]), salt4: obj(M.OBJECTS[5]),
  scale5: { text: "Cái cân chỉ cùng một số trước và sau khi sủi bọt.", facts: () => [['weight', `${M.BAG_G} g`]] },
  bag5: { text: "Một túi kín: không có gì vào hay ra được.", facts: s => [['bag', M.fizz(s.c) > 0.3 ? "phồng lên" : 'flat']] },
  vinegar5: { text: "Giấm, một chất lỏng.", facts: () => [['weight', `${M.BAG.vinegar} g`]] },
  soda5: { text: "Muối nở, một loại bột màu trắng. Nó biến đổi thành các chất mới khi sủi bọt.", facts: () => [['weight', `${M.BAG.soda} g`]] },
  gas5: { text: "Khí carbon dioxide: một chất mới được tạo ra khi trộn.", facts: () => [["tổng trọng lượng", `${M.BAG_G} g, không đổi`]] },
};
