// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Lực và nam châm", sub: "đẩy, kéo, cân bằng và nam châm",
    body: `
      <p class="lede">Một <b>lực</b> là một cái đẩy hoặc một cái kéo. Lực làm vật bắt đầu chuyển động, làm vật dừng lại, làm vật nhanh lên, chậm đi và đổi hướng.</p>
      <p>Trong hình, hai đội kéo một sợi dây. Khi hai lực kéo bằng nhau, sợi dây đứng yên. Khi một bạn thứ năm tham gia một bên, sợi dây di chuyển về phía bên đó.</p>`,
    cam: { target: [ST.tug, 1.4, 0], az: -14, el: 12, dist: 34 }, lit: 'rope1', look: {}, scene: 'tug',
    fig: "Một cuộc kéo co",
  },
  {
    kicker: "1.1 · Lớp 3", title: "Đẩy và kéo", sub: "mỗi lực có một độ lớn và một hướng",
    body: `
      <p class="lede">Mỗi lực có một <b>độ lớn</b> và một <b>hướng</b>. Chúng ta vẽ lực bằng một mũi tên: mũi tên chỉ hướng của lực, và mũi tên dài hơn nghĩa là lực mạnh hơn.</p>
      <p>Quả bóng lăn theo đường thẳng. Không có gì làm nó đổi hướng cho đến khi một cú đẩy đến từ bên cạnh. Cú đẩy làm đổi <b>hướng</b> của nó, và nó lăn đi theo hướng lệch khoảng ${M.TURN}°.</p>
      <p>Một cú đẩy cùng hướng với chuyển động của quả bóng sẽ làm nó nhanh lên. Một cú đẩy ngược hướng chuyển động sẽ làm nó chậm lại hoặc dừng lại.</p>`,
    cam: { target: [ST.push, 0.6, -1], az: -18, el: 42, dist: 30 }, lit: 'push2', look: {}, scene: 'push',
    fig: "Một cú đẩy làm đổi hướng quả bóng đang lăn",
  },
  {
    kicker: "1.2 · Lớp 3", title: "Lực cân bằng và lực không cân bằng", sub: "các lực kéo bằng nhau thì triệt tiêu; các lực kéo không bằng nhau làm vật chuyển động",
    body: `
      <p class="lede">Khi các lực tác dụng lên một vật bằng nhau và ngược chiều, chúng <b>cân bằng</b>. Vật không bắt đầu chuyển động.</p>
      <p>Ở đây mỗi bạn đều kéo mạnh như nhau. ${M.LEFT} kéo sang trái và ${M.RIGHT} kéo sang phải: cân bằng, và lá cờ vẫn nằm trên đường giữa.</p>
      <p>Rồi một bạn thứ năm tham gia đội bên phải. Bây giờ ${M.RIGHT2} kéo sang phải và chỉ có ${M.LEFT} kéo sang trái. Các lực <b>không cân bằng</b>, nên sợi dây di chuyển sang phải.</p>
      <p>Một quyển sách đặt trên bàn cũng có các lực cân bằng: trọng lực kéo nó xuống, và mặt bàn đẩy nó lên mạnh đúng bằng vậy.</p>`,
    cam: { target: [ST.tug, 1.6, 0], az: 0, el: 8, dist: 32 }, lit: 'forces1', look: {}, scene: 'tug',
    fig: "Bốn bạn đấu với bốn bạn, rồi bốn bạn đấu với năm bạn",
  },
  {
    kicker: '1.3 · Grade 3', title: "Chuyển động theo một quy luật", sub: "khi chuyển động lặp lại, bạn có thể dự đoán nó",
    body: `
      <p class="lede">Một số chuyển động lặp lại theo một <b>quy luật</b>. Nếu bạn thấy được quy luật, bạn có thể dự đoán điều xảy ra tiếp theo.</p>
      <p>Một chiếc xích đu treo trên dây xích dài khoảng ${M.LEN} mét đưa ra rồi đưa về khoảng mỗi ${M.PERIOD} giây một lần. Nó chậm lại ở mỗi đầu, dừng lại một lúc rồi quay trở về.</p>
      <p>Vì vậy bạn có thể dự đoán: ${M.PREDICT_N} lần đu mất khoảng ${M.PREDICT_T} giây. Những quy luật khác bạn có thể dự đoán: một quả bóng lăn xuống dốc, một chiếc bập bênh lên xuống, một con quay đang quay.</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 10, el: 6, dist: 26 }, lit: 'bob3', look: {}, scene: 'swing',
    fig: "Một chiếc xích đu giữ đúng nhịp",
  },
  {
    kicker: '1.4 · Grade 3', title: "Nam châm và tĩnh điện", sub: "những lực tác dụng mà không cần chạm vào",
    body: `
      <p class="lede">Một <b>nam châm</b> hút sắt và thép mà không cần chạm vào chúng. Nó không hút gỗ, nhựa, giấy, thủy tinh hay nhôm.</p>
      <p>Mỗi nam châm có một <b>cực bắc</b> và một <b>cực nam</b>. Hai cực khác tên <b>hút</b> nhau (kéo lại gần nhau). Hai cực cùng tên <b>đẩy</b> nhau (đẩy ra xa nhau). Trong hình, nam châm tự do trượt vào, được quay ngược lại, rồi bị đẩy ra xa.</p>
      <p>Lực mạnh hơn khi các nam châm ở gần nhau hơn. Một lớp học đã thử một nam châm xuyên qua các chồng giấy (kết quả tự đặt):</p>
      ${rows(['gap', "số kẹp giấy được giữ"], M.CLIPS.map(([cm, n]) => [`${cm} cm`, String(n)]))}
      <p><b>Tĩnh điện</b> cũng tác dụng mà không cần chạm vào. Cọ một quả bóng bay lên tóc bạn, và quả bóng sẽ kéo tóc bạn về phía nó.</p>`,
    cam: { target: [ST.magnets + 1.6, 1, 0], az: -8, el: 18, dist: 28 }, lit: 'magB4', look: {}, scene: 'magnets',
    fig: "Hai thanh nam châm",
  },
  {
    kicker: "1.5 · Lớp 3", title: "Giải một vấn đề bằng nam châm", sub: "tiêu chí, ràng buộc và các lần thử",
    body: `
      <p class="lede">Các kĩ sư giải quyết vấn đề. Trước tiên họ liệt kê các <b>tiêu chí</b> (thiết kế phải làm được gì) và các <b>ràng buộc</b> (những giới hạn, như chi phí hay vật liệu).</p>
      <p>Vấn đề: một cánh cửa tủ cứ bật mở ra. Một lớp học lên kế hoạch làm một chốt nam châm (số liệu tự đặt).</p>
      <ul class="rules">
        <li>Tiêu chí: đủ mạnh để giữ cửa đóng (giữ được ít nhất ${M.NEED.min} chiếc kẹp giấy), nhưng một em nhỏ vẫn mở được dễ dàng (giữ không quá ${M.NEED.max}).</li>
        <li>Ràng buộc: giá không quá $${M.NEED.cost}.</li>
      </ul>
      ${rows(['design', 'magnet', "số kẹp được giữ", 'cost'], M.DESIGNS.map(([n, m, k, c]) => [n, m, String(k), `$${c}`]))}
      <p>Họ thử mỗi thiết kế theo cùng một cách. Chỉ có thiết kế ${M.BEST} đáp ứng mọi tiêu chí và cả ràng buộc.</p>`,
    cam: { target: [ST.latch + 0.6, 1.5, 0.8], az: 28, el: 18, dist: 24 }, lit: 'magnet5', look: {}, scene: 'latch',
    fig: "Một chốt nam châm",
  },
];

export const PLATES = {
  floor1: { text: "Mặt đất, có một vạch đánh dấu ở giữa.", facts: () => [] },
  rope1: { text: "Sợi dây. Lá cờ đỏ của nó cho biết nó di chuyển về phía nào.", facts: s => [['moved', `${M.shift(s.c).toFixed(1)} m sang phải`]] },
  left1: { text: `${M.LEFT} bạn kéo sang trái, mỗi bạn kéo mạnh như nhau.`, facts: () => [['pullers', String(M.LEFT)]] },
  right1: { text: "Đội bên phải. Bạn mặc đồ đỏ tham gia giữa chừng.", facts: s => [['pullers', String(M.pullsAt(s.c)[1])]] },
  forces1: { text: "Hai lực kéo được vẽ thành mũi tên. Các mũi tên bằng nhau thì cân bằng. Một mũi tên đỏ xuất hiện khi một bên mạnh hơn.", facts: s => { const [l, r] = M.pullsAt(s.c); return [['left', String(l)], ['right', String(r)], ['forces', l === r ? 'balanced' : 'unbalanced']]; } },
  floor2: { text: "Một sàn phẳng. Không có gì trên đó làm quả bóng đổi hướng.", facts: () => [] },
  ball2: { text: "Quả bóng cứ lăn thẳng cho đến khi một lực làm đổi chuyển động của nó.", facts: () => [["bị lệch bởi cú đẩy", `${M.TURN}°`]] },
  path2: { text: "Đường đi của nó: một đường thẳng, một chỗ ngoặt nơi cú đẩy tác dụng, rồi lại một đường thẳng mới.", facts: () => [] },
  push2: { text: "Cú đẩy, từ bên cạnh. Hướng của nó quyết định quả bóng rẽ về phía nào.", facts: () => [] },
  motion2: { text: "Mũi tên xanh cho biết quả bóng đang chuyển động theo hướng nào.", facts: () => [] },
  frame3: { text: "Khung của bộ xích đu giữ đầu trên của dây xích đứng yên.", facts: () => [] },
  bob3: { text: `Một chiếc xích đu trên dây xích dài ${M.LEN} m. Nó giữ cùng một nhịp mỗi lần.`, facts: s => [["một lần đu", `khoảng ${M.PERIOD} s`], ["số lần đung đưa đã qua", String(M.swingsDone(s.c))]] },
  ends3: { text: "Hai đầu của đường đu. Nó dừng lại một lúc ở mỗi đầu.", facts: () => [["lệch ra khỏi vị trí thẳng đứng", `${M.AMP}°`]] },
  table4: { text: "Một cái bàn nhẵn, để nam châm có thể trượt.", facts: () => [] },
  magA4: { text: "Một thanh nam châm được giữ cố định. Cực bắc của nó (màu đỏ) hướng sang phải.", facts: () => [] },
  magB4: { text: "Một nam châm tự do trượt. Cực nam hướng về cực bắc: nó bị hút vào. Khi quay ngược lại, cực bắc hướng về cực bắc: nó bị đẩy ra xa.", facts: s => [["các cực đối diện nhau", M.attracts(s.c) ? "S và N" : "N và N"], ['force', M.attracts(s.c) ? 'attract' : 'repel']] },
  force4: { text: "Lực từ tác dụng lên nam châm tự do. Lực mạnh hơn khi các nam châm ở gần nhau hơn.", facts: () => M.CLIPS.map(([cm, n]) => [`khoảng cách ${cm} cm`, `${n} clips`]) },
  cabinet5: { text: "Một cái tủ có cánh cửa không chịu đóng.", facts: () => [] },
  magnet5: { text: `Nam châm của chốt, thiết kế ${M.BEST}: đủ mạnh để giữ cửa, dễ mở.`, facts: () => { const d = M.DESIGNS.find(x => x[0] === M.BEST); return [["số kẹp được giữ", String(d[2])], ['cost', `$${d[3]}`]]; } },
  door5: { text: "Cánh cửa. Một tấm thép ở mép cửa bị nam châm hút.", facts: s => [['door', M.doorOpen(s.c) < 0.02 ? 'shut' : 'open']] },
};
