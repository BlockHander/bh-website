// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Chương 7", title: "Bề mặt Trái Đất biến đổi", sub: "các lớp đá, phong hóa, xói mòn và thiên tai",
    body: `
      <p class="lede">Bề mặt Trái Đất luôn thay đổi. Hầu hết các thay đổi rất chậm, như một dòng sông làm mòn đá. Một số thì nhanh, như động đất.</p>
      <p>Trong hình, các lớp đá được chồng lên nhau, lớp này lên lớp kia, trong một thời gian rất dài. Các lớp đá ghi lại đất đai ngày xưa như thế nào.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: -16, el: 12, dist: 36 }, lit: 'layers1', look: {}, scene: 'layers',
    fig: "Các lớp đá chồng lên nhau",
  },
  {
    kicker: "7.1 · Lớp 4", title: "Các lớp đá và hóa thạch", sub: "đọc câu chuyện trên một vách đá",
    body: `
      <p class="lede">Cát và bùn lắng xuống thành các lớp phẳng và từ từ cứng lại thành đá. Các lớp mới hình thành trên các lớp cũ, nên <b>lớp già nhất ở dưới cùng</b>.</p>
      ${rows(['layer', 'rock', "hình thành trong"], M.LAYERS.map(([r, f], i) => [String(i + 1), cap(r), f]))}
      <p class="small">Các lớp trong hình là giả định, để cho thấy ý tưởng.</p>
      <p>Một <b>hóa thạch</b> là phần còn lại của một sinh vật trong đá. Một vỏ sò trong một lớp có nghĩa là nơi đó từng ở dưới nước khi lớp đó hình thành, dù ngày nay nó là đất liền hay một ngọn núi.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: 14, el: 10, dist: 34 }, lit: 'fossil1', look: {}, scene: 'layers',
    fig: "Một hóa thạch vỏ sò trong đá vôi",
  },
  {
    kicker: "7.2 · Lớp 4", title: "Phong hóa", sub: "làm đá vỡ thành những mảnh nhỏ hơn",
    body: `
      <p class="lede"><b>Phong hóa</b> làm đá vỡ thành những mảnh nhỏ hơn. Nước, băng, gió và cây cối đều làm được điều đó.</p>
      <p>Trong hình, nước lấp đầy một khe nứt trong một hòn đá. Khi đóng băng, nó nở ra khoảng ${M.SWELL}%. Băng đẩy khe nứt rộng ra. Băng tan, nước lại lấp đầy và lại đóng băng. Từng chút một, hòn đá vỡ ra.</p>
      <ul class="rules">
        <li><b>Cây cối:</b> rễ mọc vào các khe nứt và bẩy chúng ra.</li>
        <li><b>Gió:</b> cát bị thổi làm mòn đá.</li>
        <li><b>Nước:</b> nước chảy làm các viên đá va vào nhau và tròn đi.</li>
      </ul>`,
    cam: { target: [ST.weather, 1.4, 0], az: -12, el: 14, dist: 26 }, lit: 'ice2', look: {}, scene: 'weather',
    fig: "Băng làm vỡ một hòn đá",
  },
  {
    kicker: "7.3 · Lớp 4", title: "Xói mòn và bồi tụ", sub: "mang các mảnh đi, và thả chúng xuống",
    body: `
      <p class="lede"><b>Xói mòn</b> mang đá vỡ đi. Nước chảy, gió và băng làm phần lớn việc đó.</p>
      <p>Trong hình, một dòng sông mang cát và đá đi và khoét lòng sông ngày càng sâu. Khi ra đến biển, nước chậm lại và thả cát xuống. Việc thả xuống gọi là <b>bồi tụ</b>. Theo thời gian, nó tạo nên vùng đất mới gọi là <b>châu thổ</b>.</p>
      <p>Xói mòn thường diễn ra chậm. Sông Colorado đã khoét nên Grand Canyon trong khoảng ${M.CANYON.myLo} đến ${M.CANYON.myHi} triệu năm qua. Ngày nay hẻm núi dài khoảng ${M.CANYON.miles} dặm sông và sâu khoảng ${M.CANYON.deepMi} dặm (${M.CANYON.deepKm} km).</p>
      <p class="small">Số liệu về Grand Canyon của National Park Service.</p>`,
    cam: { target: [ST.river + 2, 0.8, 0], az: -28, el: 48, dist: 40 }, lit: 'sand3', look: {}, scene: 'river',
    fig: "Một dòng sông khoét hẻm núi",
  },
  {
    kicker: "7.4 · Lớp 4", title: "Các quy luật trên bản đồ", sub: "nơi có núi, núi lửa và động đất",
    body: `
      <p class="lede">Bản đồ cho thấy các đặc điểm của Trái Đất nằm ở đâu. Khi bạn đặt chúng lên cùng một bản đồ, các quy luật hiện ra.</p>
      <p>Lớp vỏ ngoài của Trái Đất bị vỡ thành những mảnh khổng lồ gọi là <b>mảng kiến tạo</b>. Nơi các mảng gặp nhau, mặt đất rung chuyển thành động đất, núi lửa hình thành, và núi được đẩy lên.</p>
      <p>Nhiều ranh giới của các mảng nằm quanh Thái Bình Dương. Ở đó có nhiều núi lửa và động đất đến mức người ta gọi nó là <b>Vành đai Lửa</b>. Khoảng ${M.RING_PCT}% các trận động đất lớn nhất thế giới xảy ra dọc theo nó.</p>
      <p class="small">Tỉ lệ động đất của U.S. Geological Survey.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 58, dist: 44 }, lit: 'volcanoes4', look: {}, scene: 'map',
    fig: "Vành đai Lửa",
  },
  {
    kicker: "7.5 · Lớp 4", title: "An toàn trước thiên tai", sub: "các thiết kế làm giảm thiệt hại",
    body: `
      <p class="lede">Chúng ta không thể ngăn động đất, lũ lụt hay núi lửa phun trào. Nhưng chúng ta có thể thiết kế các cách để làm giảm thiệt hại chúng gây ra.</p>
      ${rows(['hazard', "một nghiệm"], M.SOLUTIONS.map(([a, b]) => [cap(a), b]))}
      <p>Một lớp học xây các tòa tháp và lắc chúng trên một cái bàn ${M.TEST_SHAKES} lần (kết quả giả định):</p>
      ${rows(['design', "số lần lắc nó trụ được", "chi phí (khối)"], M.DESIGNS.map(([d, n, c]) => [cap(d), String(n), String(c)]))}
      <p>${M.BEST} trụ được lâu nhất. Các kĩ sư so sánh các thiết kế như thế này, rồi chọn thiết kế tốt nhất so với chi phí của nó.</p>`,
    cam: { target: [ST.shake, 2.2, 0], az: -10, el: 10, dist: 24 }, lit: 'braced5', look: {}, scene: 'shake',
    fig: "Hai tòa tháp trên một cái bàn rung lắc",
  },
];

export const PLATES = {
  layers1: { text: "Các lớp đá chồng lên nhau. Lớp dưới cùng là già nhất.", facts: s => [["số lớp đến nay", String(M.layersDown(s.c))]] },
  fossil1: { text: `Một hóa thạch vỏ sò trong ${M.LAYERS[M.FOSSIL][0]}. Nơi này từng là một vùng biển nông.`, facts: () => [['layer', `${M.FOSSIL + 1} of ${M.LAYERS.length}`]] },
  sea1: { text: "Biển từng phủ lên nơi này khi đá phiến sét và đá vôi hình thành.", facts: () => [] },
  ground2: { text: "Mặt đất bên dưới lớp đá.", facts: () => [] },
  rock2: { text: "Một tảng đá lớn có khe nứt. Mỗi lần đóng băng làm nó nứt rộng thêm một chút.", facts: () => [] },
  ice2: { text: `Nước trong khe nứt. Khi đóng băng, nó chiếm thêm khoảng ${M.SWELL}% chỗ và đẩy đá ra.`, facts: s => [['now', M.freeze(s.c) > 0.5 ? 'ice' : 'water'], [`${M.ICE_L} mL nước`, `khoảng ${M.ICE_AFTER} mL băng`]] },
  plateau3: { text: "Đất liền: các lớp đá mà dòng sông khoét xuống qua.", facts: () => [] },
  river3: { text: "Dòng sông: nước chảy mang cát và đá đi.", facts: () => [] },
  sea3: { text: "Biển. Ở đây dòng sông chậm lại và thả những gì nó mang.", facts: () => [] },
  sand3: { text: "Cát và bùn: được dòng sông mang đi (xói mòn), được thả xuống biển (bồi tụ) để tạo nên một châu thổ.", facts: () => [["Độ sâu của Grand Canyon", `khoảng ${M.CANYON.deepKm} km`], ["thời gian để khoét nên nó", `khoảng ${M.CANYON.myLo}–${M.CANYON.myHi} triệu năm`]] },
  pacific4: { text: "Thái Bình Dương, đại dương lớn nhất, có các ranh giới mảng quanh phần lớn của nó.", facts: () => [] },
  land4: { text: "Các vùng đất quanh Thái Bình Dương: châu Á và Úc ở phía tây, châu Mỹ ở phía đông.", facts: () => [] },
  volcanoes4: { text: "Các núi lửa xếp thành vòng quanh Thái Bình Dương: Vành đai Lửa.", facts: () => [] },
  quakes4: { text: "Động đất, cũng nằm trong vành đai, nơi các mảng đẩy nhau và trượt qua nhau.", facts: () => [["các trận động đất lớn nhất ở đây", `khoảng ${M.RING_PCT}%`]] },
  table5: { text: "Một cái bàn rung lắc như mặt đất trong một trận động đất.", facts: s => [['shaking', Math.abs(M.shake(s.c)) > 0.01 ? 'yes' : 'no']] },
  plain5: { text: "Một tòa tháp trơn. Nó lắc nhiều.", facts: () => [['lasted', `${M.DESIGNS[0][1]} trên ${M.TEST_SHAKES} lần lắc`]] },
  braced5: { text: "Một tòa tháp có giằng chéo màu đỏ. Chúng làm mỗi tầng cứng hơn, nên nó lắc ít hơn.", facts: () => [['lasted', `${M.DESIGNS[1][1]} trên ${M.TEST_SHAKES} lần lắc`]] },
};
