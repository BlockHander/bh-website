// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Chương 9", title: "Lưới thức ăn và chu trình của vật chất", sub: "thực vật, động vật và sinh vật phân hủy",
    body: `
      <p class="lede">Mọi sinh vật đều cần <b>vật chất</b> để xây dựng cơ thể và <b>năng lượng</b> để sống.</p>
      <p>Thực vật tạo ra thức ăn từ không khí, nước và ánh sáng Mặt Trời. Động vật lấy vật chất và năng lượng bằng cách ăn thực vật hoặc động vật khác. Khi sinh vật chết đi, các sinh vật phân hủy phân giải chúng, và vật chất quay trở lại đất và không khí để được dùng lại.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'matter3', look: {}, scene: 'web',
    fig: "Một lưới thức ăn",
  },
  {
    kicker: "9.1 · Lớp 5", title: "Thực vật được xây nên từ không khí và nước", sub: "không phải từ đất",
    body: `
      <p class="lede">Gỗ của một cái cây từ đâu mà có? Phần lớn từ <b>không khí</b> và <b>nước</b>, không phải từ đất.</p>
      <p>Khoảng 400 năm trước, Jan Baptist van Helmont trồng một cây liễu nặng ${M.WILLOW.start} lb trong một chậu chứa ${M.WILLOW.soil} lb đất đã sấy khô. Ông chỉ cho nó nước mưa. Sau ${M.WILLOW.years} năm, cây nặng khoảng ${M.WILLOW.end} lb. Đất chỉ mất khoảng ${M.WILLOW.lostOz} ounce.</p>
      ${rows(['', "lúc đầu", `sau ${M.WILLOW.years} năm`], [['willow', `${M.WILLOW.start} lb`, `khoảng ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb`, `ít hơn ${M.WILLOW.lostOz} oz`]])}
      <p>Van Helmont nghĩ rằng tất cả là nhờ nước. Ngày nay chúng ta biết rằng lá cây còn hấp thụ một chất khí từ không khí, là <b>khí cacbonic</b>. Nhờ ánh sáng Mặt Trời, thực vật xây dựng cơ thể từ khí cacbonic và nước.</p>`,
    cam: { target: [ST.willow, 2.4, 0], az: -8, el: 10, dist: 28 }, lit: 'air1', look: {}, scene: 'willow',
    fig: "Cây liễu của van Helmont",
  },
  {
    kicker: "9.2 · Lớp 5", title: "Năng lượng từ Mặt Trời", sub: "năng lượng trong thức ăn từng là ánh sáng Mặt Trời",
    body: `
      <p class="lede">Thực vật thu năng lượng từ ánh sáng Mặt Trời và lưu trữ nó trong thức ăn chúng tạo ra. Năng lượng trong thức ăn của mọi loài động vật từng là năng lượng từ Mặt Trời.</p>
      <p>Một <b>chuỗi thức ăn</b> cho biết ai ăn ai: ${M.CHAIN.join(' → ')}. Các mũi tên chỉ hướng đi của năng lượng, từ thức ăn đến sinh vật ăn nó.</p>
      <p>Động vật dùng phần lớn năng lượng chúng ăn vào để di chuyển, lớn lên và giữ ấm. Chỉ khoảng một phần mười được truyền cho sinh vật ăn tiếp theo (một quy tắc ước chừng; số lượng tự đặt):</p>
      ${rows(['', 'energy'], M.CHAIN.slice(1).map((n, i) => [n, `${M.ENERGY[i]} units`]))}`,
    cam: { target: [ST.chain - 0.4, 2.2, 0], az: -6, el: 10, dist: 36 }, lit: 'energy2', look: {}, scene: 'chain',
    fig: "Một chuỗi thức ăn",
  },
  {
    kicker: "9.3 · Lớp 5", title: "Lưới thức ăn", sub: "nhiều chuỗi nối với nhau",
    body: `
      <p class="lede">Hầu hết động vật ăn nhiều hơn một loại thức ăn. Nối nhiều chuỗi thức ăn lại với nhau tạo thành một <b>lưới thức ăn</b>.</p>
      <ul class="rules">
        <li><b>Sinh vật sản xuất</b> tự tạo ra thức ăn: ở đây là ${Object.keys(M.NODES).filter(n => M.NODES[n] === 'producer').join(' and ')}.</li>
        <li><b>Sinh vật tiêu thụ</b> ăn các sinh vật khác: thỏ ăn thực vật, còn cáo và cú ăn các loài động vật khác.</li>
      </ul>
      <p>Trong lưới này, chuột bị ${M.eatenBy('mouse').join(', the ')} ăn. Nếu chuột biến mất, những loài động vật đó sẽ có ít thức ăn hơn.</p>
      <p>Chấm đỏ đi theo một con đường: ${M.PATH3.join(' → ')}.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 8, el: 4, dist: 38 }, lit: 'links3', look: {}, scene: 'web',
    fig: "Ai ăn ai",
  },
  {
    kicker: "9.4 · Lớp 5", title: "Sinh vật phân hủy và chu trình vật chất", sub: "không có gì bị lãng phí",
    body: `
      <p class="lede"><b>Sinh vật phân hủy</b>, như giun, nấm và vi khuẩn, ăn thực vật chết, động vật chết và phân.</p>
      <p>Chúng phân giải những thứ đó thành các mảnh nhỏ li ti. Các chất khoáng quay trở lại đất, và các chất khí quay trở lại không khí. Thực vật lại hấp thụ chúng.</p>
      <p>Vì vậy vật chất đi vòng theo một vòng tuần hoàn: ${M.CYCLE.join(' → ')} → lại thành thực vật.</p>
      <p>Nếu không có sinh vật phân hủy, lá chết sẽ chất thành đống, và đất sẽ cạn kiệt những thứ thực vật cần.</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 40, dist: 30 }, lit: 'decomp4', look: {}, scene: 'cycle',
    fig: "Vòng tuần hoàn của vật chất",
  },
];

const critter = n => ({ text: M.NODES[n] === 'producer' ? `${cap(n)}: một sinh vật sản xuất. Nó tự tạo ra thức ăn từ không khí, nước và ánh sáng Mặt Trời.` : `${cap(n)}: một sinh vật tiêu thụ.`,
  facts: () => [['eats', M.foodOf(n).join(', ') || "không có gì: nó tạo ra thức ăn"], ["bị ăn bởi", M.eatenBy(n).join(', ') || "không có ở đây"]] });
export const PLATES = {
  pot1: { text: "Chiếc chậu đất đã sấy khô, được cân trước và sau.", facts: () => [["đất lúc đầu", `${M.WILLOW.soil} lb`], ['lost', `khoảng ${M.WILLOW.lostOz} oz`]] },
  tree1: { text: "Cây liễu. Nó lớn lên từ một cây non nhỏ thành một cây trưởng thành.", facts: s => [['year', String(M.year(s.c))], ["lúc trồng", `${M.WILLOW.start} lb`], [`sau ${M.WILLOW.years} năm`, `khoảng ${M.WILLOW.end} lb`]] },
  air1: { text: "Khí cacbonic từ không khí, được lá cây hấp thụ. Phần lớn vật chất mới của cây đến từ đó.", facts: () => [["cây tăng thêm", `khoảng ${M.GAIN} lb`]] },
  water1: { text: "Mưa thấm vào đất, và rễ hút nước lên cây.", facts: () => [] },
  bars1: { text: "Các lần cân: cây tăng rất nhiều, còn đất hầu như không đổi.", facts: () => [['tree', `${M.WILLOW.start} lb → ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb → ít hơn ${M.WILLOW.lostOz} oz`]] },
  ground2: { text: "Một đồng cỏ.", facts: () => [] },
  sun2: { text: "Mặt Trời: nguồn năng lượng trong mọi chuỗi thức ăn.", facts: () => [] },
  grass2: { text: "Cỏ thu ánh sáng Mặt Trời và lưu trữ năng lượng của nó trong thức ăn mà cỏ tạo ra.", facts: () => [['energy', `${M.ENERGY[0]} đơn vị (tự đặt)`]] },
  rabbit2: { text: "Một con thỏ ăn cỏ và nhận một phần năng lượng của cỏ.", facts: () => [['energy', `${M.ENERGY[1]} units`]] },
  fox2: { text: "Một con cáo ăn thỏ và nhận một phần năng lượng của thỏ.", facts: () => [['energy', `${M.ENERGY[2]} units`]] },
  arrows2: { text: "Mỗi mũi tên chỉ từ thức ăn đến sinh vật ăn nó: hướng đi của năng lượng.", facts: () => [] },
  energy2: { text: "Năng lượng từ Mặt Trời, được truyền dọc theo chuỗi. Ở mỗi bước, phần được truyền đi ít hơn.", facts: () => [["được truyền đi ở mỗi bước", `khoảng 1/${M.TENTH}`]] },
  board3: { text: "Một lưới thức ăn: nhiều chuỗi thức ăn nối với nhau.", facts: () => [] },
  ...Object.fromEntries(Object.keys(M.NODES).map(n => [`${n}3`, critter(n)])),
  links3: { text: "Mỗi mũi tên đi từ thức ăn đến sinh vật ăn nó.", facts: () => [['links', String(M.EATS.length)]] },
  matter3: { text: "Thức ăn di chuyển trong lưới, mang theo vật chất và năng lượng.", facts: () => [['path', M.PATH3.join(' → ')]] },
  ground4: { text: "Nền rừng, nơi lá chết rơi xuống và mục rữa.", facts: () => [] },
  plant4: { text: "Thực vật xây dựng cơ thể từ không khí, nước và các chất khoáng trong đất.", facts: () => [] },
  animal4: { text: "Động vật ăn thực vật, và vật chất của thực vật trở thành cơ thể của nó.", facts: () => [] },
  waste4: { text: "Lá rụng, phân và xác chết: thức ăn của sinh vật phân hủy.", facts: () => [] },
  decomp4: { text: "Sinh vật phân hủy (giun, nấm, vi khuẩn) phân giải phần còn lại và trả chúng về đất và không khí.", facts: () => [] },
  soil4: { text: "Đất, chứa các chất khoáng mà sinh vật phân hủy đã trả lại.", facts: () => [] },
  loop4: { text: "Vòng tuần hoàn mà vật chất đi qua.", facts: s => [["hiện ở", M.stage4(s.c)]] },
  matter4: { text: "Vật chất đi vòng quanh: cùng một vật chất được dùng đi dùng lại.", facts: s => [["hiện ở", M.stage4(s.c)]] },
};
