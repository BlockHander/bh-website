// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const f = (x, n = 1) => x.toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const glass = { text: "Một tấm kính giữa bạn và thế giới. Vẽ lại những gì bạn thấy trên đó, và bạn có một bức vẽ theo phối cảnh.", facts: () => [["từ mắt đến kính", `${M.D} ft`], ["độ cao mắt", `${M.EYE} ft`]] };
const eye = { text: "Một mắt, giữ yên. Phép vẽ phối cảnh giả định bạn nhìn từ một điểm cố định.", facts: () => [['height', `${M.EYE} ft`]] };

export const PAGES = [
  {
    kicker: "Chương 3", title: "Vẽ không gian", sub: "làm một trang giấy phẳng trông có chiều sâu",
    body: `
      <p class="lede">Một bức vẽ thì phẳng, nhưng thế giới thì có chiều sâu. Các nghệ sĩ dùng một số mẹo để khiến mắt tin vào không gian.</p>
      <p>Cách cổ xưa nhất để thấy nó hoạt động thế nào: đứng yên và nhìn qua một cửa sổ vào một chiếc hộp. Vẽ lại chiếc hộp lên tấm kính. Mỗi góc nằm ở chỗ đường nối từ nó đến mắt bạn cắt qua tấm kính. Tấm kính được gọi là <b>mặt phẳng tranh</b>.</p>
      <p>Trong hình, chiếc hộp trượt từ ${M.NEAR} đến ${M.FAR} feet phía sau tấm kính. Bức vẽ của nó thu nhỏ từ rộng ${f(M.BOX * M.scaleAt(-M.NEAR), 2)} xuống ${f(M.BOX * M.scaleAt(-M.FAR), 2)} feet, dù chiếc hộp không bao giờ đổi kích thước.</p>
      <p>Các nghệ sĩ Ý ở những năm 1400 đã tìm ra các quy tắc này, gọi là <b>phối cảnh tuyến tính</b>. Chương này nói về các dấu hiệu đơn giản hơn trước, rồi phối cảnh một điểm tụ và hai điểm tụ, rồi hiệu ứng của không khí.</p>`,
    cam: cam('open', 46, { dy: 3.6, az: 38, el: 14 }), lit: 'drawing', look: {}, scene: 'open',
    fig: "Vẽ lại một chiếc hộp lên mặt phẳng tranh",
  },
  {
    kicker: '3.1', title: "Chồng lên nhau, kích thước và vị trí", sub: "ba dấu hiệu không cần thước",
    body: `
      <p class="lede">Ba cây cột, mỗi cây cao ${M.POST} feet, đứng cách tấm kính ${M.POSTS.join(', ')} feet. Trên tấm kính, chúng hiện ra rất khác nhau:</p>
      ${tbl(['distance', "chiều cao vẽ ra"], M.POSTS.map(d => [`${d} ft`, `${f(M.drawnHeight(d), 2)} ft`]))}
      <ul class="rules"><li><b>Kích thước:</b> vật ở xa hơn được vẽ nhỏ hơn.</li><li><b>Vị trí:</b> vật ở xa hơn (dưới tầm mắt) được vẽ cao hơn trên trang giấy, gần đường chân trời hơn.</li><li><b>Chồng lấp:</b> một vật ở gần hơn che một phần vật ở xa hơn. Đó là dấu hiệu mạnh nhất trong tất cả.</li></ul>
      <p>Hãy dùng cả ba cùng nhau, và ngay cả một bản phác nhanh về một đám đông hay một khu rừng cũng trông có chiều sâu. <b>Quy mô</b> suy ra từ điều này: một người được vẽ cạnh một ngôi nhà tí hon trông như người khổng lồ, trừ khi ngôi nhà được đặt xa về phía sau.</p>`,
    cam: cam('cues', 46, { dy: 3.6, az: 40, el: 12 }), lit: 'drawn', look: {}, scene: 'cues',
    fig: "Ba cây cột được vẽ lại trên tấm kính",
  },
  {
    kicker: '3.2', title: "Phối cảnh một điểm", sub: "một điểm tụ trên đường chân trời",
    body: `
      <p class="lede"><b>Đường chân trời</b> là tầm mắt của bạn, vẽ ngang qua bức tranh. Một <b>điểm tụ</b> trên đó là nơi các đường song song đi thẳng ra xa khỏi bạn có vẻ như gặp nhau, như đường ray xe lửa.</p>
      <p>Trong <b>phối cảnh một điểm tụ</b>, mặt trước của chiếc hộp hướng thẳng vào bạn, nên nó được vẽ thành một hình vuông thật. Các cạnh chiều sâu của nó, gọi là <b>đường trực giao</b>, đều chạy về một điểm tụ.</p>
      <ul class="rules"><li>Dưới đường chân trời, bạn thấy mặt trên của chiếc hộp.</li><li>Trên đường chân trời, bạn thấy mặt dưới của nó.</li><li>Khi nằm ngang đường chân trời, bạn không thấy mặt nào.</li></ul>
      <p>Dùng nó cho các cảnh nhìn trực diện: một hành lang, một con đường, một căn phòng.</p>`,
    cam: cam('one', 46, { dy: 3 }), lit: 'vp1', look: {}, scene: 'one',
    fig: "Một chiếc hộp trong phối cảnh một điểm tụ",
  },
  {
    kicker: '3.3', title: "Phối cảnh hai điểm", sub: "một góc hướng về phía bạn, hai điểm tụ",
    body: `
      <p class="lede">Xoay chiếc hộp sao cho một góc hướng về phía bạn, và hai nhóm cạnh bên của nó đều chạy ra xa. Bây giờ có <b>hai điểm tụ</b>, cả hai đều nằm trên đường chân trời.</p>
      <p>Bắt đầu với cạnh đứng gần nhất. Từ đỉnh và đáy của nó, kẻ các đường dẫn đến từng điểm tụ. Chọn chỗ hai mặt bên kết thúc, vẽ các cạnh đứng của chúng, rồi nối các góc phía sau với các điểm tụ đối diện.</p>
      <p>Các cạnh đứng vẫn thẳng đứng. Khi chiếc hộp nâng lên trong hình, bạn thấy mặt trên của nó khi nó còn dưới tầm mắt, rồi thấy mặt dưới khi nó đã ở trên tầm mắt.</p>
      <p>Dùng nó cho các tòa nhà ở góc phố. Hãy để hai điểm tụ cách xa nhau, nếu không các chiếc hộp trông bị kéo giãn.</p>`,
    cam: cam('two', 54, { dy: 3 }), lit: 'vp2', look: {}, scene: 'two',
    fig: "Một chiếc hộp trong phối cảnh hai điểm tụ",
  },
  {
    kicker: '3.4', title: "Phối cảnh không khí", sub: "không khí làm các vật ở xa nhạt đi và xanh hơn",
    body: `
      <p class="lede">Không khí không hoàn toàn trong suốt. Giữa bạn và một vật càng có nhiều không khí, nó càng làm thay đổi vẻ ngoài của vật đó.</p>
      <ul class="rules"><li>Các vật ở xa có độ sáng <b>nhạt hơn</b> và <b>ít tương phản hơn</b>.</li><li>Các vật ở xa trông <b>xanh hơn</b>.</li><li>Các vật ở xa thể hiện <b>ít chi tiết hơn</b> và đường viền mềm hơn.</li></ul>
      <p>Hình này vẽ ${M.RIDGES} dãy đồi, từ gần nhất đến xa nhất với độ đậm ${M.INK.map(x => `${Math.round(x * 100)}%`).join(', ')}. Cùng một cái cây nhạt dần khi nó đi lùi ra sau.</p>
      <p>Các họa sĩ cũng gọi nó là <b>phối cảnh không khí</b>. Hãy nhìn bất kì bức ảnh núi nào: những dãy núi xa nhạt dần về phía màu của bầu trời.</p>`,
    cam: cam('air', 56, { dy: 4, el: 8 }), lit: 'tree', look: {}, scene: 'air',
    fig: "Các dãy đồi nhạt dần theo khoảng cách",
  },
];

export const PLATES = {
  glass_0: glass, eye_0: eye, glass_40: glass, eye_40: eye,
  box0: { text: `Một chiếc hộp mỗi cạnh ${M.BOX} feet. Nó không bao giờ đổi kích thước.`, facts: s => [["sau tấm kính", `${f(M.boxDepth(s))} ft`]] },
  rays: { text: "Các đường từ mỗi góc của chiếc hộp đến mắt.", facts: () => [['rays', "8, mỗi góc một đường"]] },
  drawing: { text: "Chiếc hộp được vẽ lại: nơi mỗi tia cắt qua tấm kính.", facts: s => [["chiều rộng khi vẽ", `${f(M.BOX * M.scaleAt(-M.boxDepth(s)), 2)} ft`]] },
  posts: { text: `Hai cây cột, mỗi cây cao ${M.POST} feet.`, facts: () => M.POSTS.slice(0, 2).map(d => [`cách ${d} ft về phía sau`, `vẽ ${f(M.drawnHeight(d), 2)} ft`]) },
  walkerPost: { text: "Cùng một cây cột, đi ra xa tấm kính rồi quay lại.", facts: s => [['distance', `${f(M.walker(s))} ft`], ["chiều cao vẽ ra", `${f(M.drawnHeight(M.walker(s)), 2)} ft`]] },
  rays1: { text: "Các tia từ đỉnh và chân của cây cột đang di chuyển đến mắt. Khi nó đi ra xa, chúng khép lại gần nhau.", facts: () => [['to', "con mắt"]] },
  drawn: { text: "Các cây cột như được vẽ trên tấm kính: những cây ở xa hơn thì nhỏ hơn, cao hơn, và bị những cây ở gần hơn che lấp.", facts: () => M.POSTS.map(d => [`cách ${d} ft về phía sau`, `cao ${f(M.drawnHeight(d), 2)} ft`]) },
  horizon1: { text: "Đường chân trời: tầm mắt.", facts: () => [['always', "ở độ cao tầm mắt của người xem"]] },
  vp1: { text: "Điểm tụ duy nhất.", facts: () => [['on', "đường chân trời"]] },
  box1: { text: "Một chiếc hộp có mặt trước hướng về phía người xem.", facts: s => { const y = M.box1(s).y; return [["bạn thấy", y + 3.2 < 0 ? 'top' : y > 0 ? 'bottom' : "chỉ mặt trước"]]; } },
  orth1: { text: "Các đường trực giao: đường dẫn từ các góc trước đến điểm tụ.", facts: () => [["gặp nhau tại", "điểm tụ"]] },
  horizon2: { text: "Đường chân trời, với cả hai điểm tụ nằm trên đó.", facts: () => [["các điểm tụ", '2']] },
  vp2: { text: "Hai điểm tụ, mỗi điểm ở một đầu của đường chân trời.", facts: () => [["các cạnh bên trái đi về", "điểm bên trái"], ["các cạnh bên phải đi về", "điểm bên phải"]] },
  box2: { text: "Một chiếc hộp có góc gần nhất hướng về phía người xem.", facts: s => [["bạn thấy", M.seen(M.box2y(s))]] },
  guides2: { text: "Các đường dẫn từ cạnh gần nhất đến các điểm tụ.", facts: () => [['lines', '4']] },
  ridges: { text: "Bốn dãy đồi, mỗi dãy xa hơn dãy trước.", facts: () => M.INK.map((x, i) => [`ridge ${i + 1}`, `${Math.round(x * 100)}%`]) },
  tree: { text: "Một cái cây, nhạt dần khi nó lùi ra sau.", facts: s => [['strength', `${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`]] },
};
