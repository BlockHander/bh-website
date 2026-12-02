// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [linHit, linMiss] = outLines(T.linear)[0].split(' ');
const fmt = n => n.toLocaleString('en-US');
const G = M.GROW, big = G.at(-1);
const [pc, pf] = outLines(T.pairs)[0].split(' ');
const sel = M.SORTS.selection, ins = M.SORTS.insertion, mer = M.SORTS.merge;
const list = xs => `[${xs.join(', ')}]`;
const bs = outLines(T.bisect)[0].split(' ');

export const PAGES = [
  {
    kicker: "Chương 7", title: "Tìm kiếm, sắp xếp và hiệu quả", sub: "một chương trình làm bao nhiêu việc",
    body: `
      <p class="lede">Một <b>thuật toán</b> là phương pháp từng bước để giải một bài toán. Nhiều thuật toán giải cùng một bài toán, và một số làm ít việc hơn hẳn các thuật toán khác. Cách tìm đơn giản nhất kiểm tra lần lượt từng phần tử: <b>tìm kiếm tuần tự</b>.</p>
      ${pre(T.linear.code)}
      ${outPre(T.linear)}
      <p>Lời gọi đầu tiên tìm thấy 9 ở chỉ số ${linHit} sau khi kiểm tra ba phần tử; lời gọi thứ hai kiểm tra mọi phần tử, không thấy 5 và trả về ${linMiss}. Với một danh sách <i>n</i> phần tử, tìm kiếm tuần tự mất tối đa <i>n</i> lần kiểm tra: gấp đôi danh sách thì trường hợp xấu nhất cũng gấp đôi.</p>
      ${pre(T.unsorted.code)}
      ${outPre(T.unsorted)}
      <p><code>in</code> và <code>index</code> thực hiện tìm kiếm tuần tự giúp bạn. Chương này hỏi khối lượng việc tăng thế nào theo <i>n</i>, và làm sao để làm ít việc hơn.</p>`,
    cam: cam('linear', -0.4), lit: 'linearF', look: {}, scene: 'linear',
    fig: "Kiểm tra lần lượt từng phần tử",
  },
  {
    kicker: '7.1', title: "Tìm kiếm nhị phân", sub: "chia đôi một danh sách đã sắp xếp",
    body: `
      <p class="lede">Nếu danh sách đã được <b>sắp xếp</b>, phép tìm có thể nhìn phần tử ở giữa và loại ngay một nửa danh sách. Lặp lại việc đó là <b>tìm kiếm nhị phân</b>.</p>
      ${pre(T.binary.code)}
      ${outPre(T.binary)}
      <p><code>lo</code> và <code>hi</code> đánh dấu phần còn đang xét. Phần tử giữa, ${code(`nums[${M.PROBES[0].mid}]`)}, là ${M.PROBES[0].v}, nhỏ hơn ${M.TARGET}, nên ${M.TARGET} chỉ có thể nằm bên phải nó: <code>lo</code> nhảy qua nó. Lần dò kế tiếp, ${M.PROBES[1].v}, vẫn còn quá nhỏ. Lần dò thứ ba tìm thấy ${M.TARGET} ở chỉ số ${M.FOUND}: ${M.PROBES.length} lần dò cho ${M.NUMS.length} phần tử.</p>
      <p>Mỗi lần dò chia đôi phạm vi, nên <i>n</i> phần tử cần nhiều nhất khoảng log₂ <i>n</i> lần dò: ${G[1].bin} cho ${fmt(G[1].n)} phần tử, ${big.bin} cho một triệu, trong khi tìm kiếm tuần tự có thể cần một triệu lần kiểm tra. Cái giá phải trả là phải giữ danh sách luôn được sắp xếp.</p>
      ${pre(T.bisect.code)}
      ${outPre(T.bisect)}
      <p>Mô-đun <code>bisect</code> của Python làm việc này giúp bạn: <code>bisect_left</code> cho biết một giá trị nằm ở đâu, hoặc sẽ được đặt vào đâu (${bs[1]} với 13).</p>`,
    cam: cam('binary', -0.3, 0.4, 31), lit: 'sorted', look: {}, scene: 'binary',
    fig: "Một nửa bị loại ở mỗi lần dò",
  },
  {
    kicker: '7.2', title: "Sắp xếp chọn", sub: "tìm phần tử nhỏ nhất, đặt nó vào kế tiếp",
    body: `
      <p class="lede"><b>Sắp xếp chọn</b> tìm phần tử nhỏ nhất và đổi chỗ nó lên đầu, rồi đưa phần tử nhỏ nhất trong phần còn lại vào vị trí thứ hai, và cứ thế tiếp tục.</p>
      ${pre(T.selection.code)}
      ${outPre(T.selection)}
      <p>Hình vẽ mỗi giá trị thành một thanh. Sau lượt 1, phần tử nhỏ nhất, ${sel[1].xs[0]}, nằm ở đầu; sau mỗi lượt lại có thêm một thanh (màu xanh) vào đúng vị trí cuối cùng, và các thanh vừa di chuyển có màu đỏ. Lượt 2 không di chuyển gì, vì ${sel[2].xs[1]} vốn đã ở vị trí thứ hai.</p>
      <p>Lượt 1 so sánh ${sel[0].xs.length - 1} cặp, lượt 2 ít hơn một cặp, và cứ thế: tổng cộng <i>n</i>(<i>n</i> − 1)/2 phép so sánh, bất kể thứ tự ban đầu. Với ${sel[0].xs.length} phần tử là ${sel[0].xs.length * (sel[0].xs.length - 1) / 2}; với 1,000 phần tử là ${fmt(G[2].pairs)}. Khối lượng việc tăng theo <i>n</i>².</p>`,
    cam: cam('selection', -0.3, 0.4, 31), lit: 'selectionBars', look: {}, scene: 'selection',
    fig: "Phần tử nhỏ nhất trong phần còn lại, mỗi lượt",
  },
  {
    kicker: '7.3', title: "Sắp xếp chèn", sub: "trượt từng phần tử vào đúng chỗ",
    body: `
      <p class="lede"><b>Sắp xếp chèn</b> giữ phần đầu của danh sách luôn được sắp xếp. Mỗi lượt lấy phần tử kế tiếp và trượt nó sang trái qua các phần tử lớn hơn, vào đúng chỗ của nó giữa chúng.</p>
      ${pre(T.insertion.code)}
      ${outPre(T.insertion)}
      <p>Sau lượt <i>k</i>, <i>k</i> + 1 phần tử đầu (màu xanh) đã đúng thứ tự với nhau, dù các phần tử sau vẫn có thể chen vào giữa chúng: lượt 3 trượt 1 đi hết quãng đường lên đầu. Lượt 2 không di chuyển gì, vì 8 đã lớn hơn mọi phần tử đứng trước nó.</p>
      <p>Với một danh sách gần như đã sắp xếp, mỗi phần tử chỉ trượt một chút, nên sắp xếp chèn rất nhanh, gần <i>n</i> bước. Với danh sách đảo ngược, mọi phần tử đều trượt hết quãng đường: khoảng <i>n</i>²/2 bước, giống sắp xếp chọn.</p>`,
    cam: cam('insertion', -0.3, 0.4, 31), lit: 'insertionBars', look: {}, scene: 'insertion',
    fig: "Từng phần tử trượt vào đúng chỗ",
  },
  {
    kicker: '7.4', title: "Sắp xếp trộn", sub: "chia, sắp xếp, trộn",
    body: `
      <p class="lede"><b>Sắp xếp trộn</b> có tính đệ quy (trang 3.6): chia danh sách làm đôi, sắp xếp từng nửa, rồi <b>trộn</b> hai nửa đã sắp xếp bằng cách liên tục lấy phần tử đầu nhỏ hơn.</p>
      ${pre(T.merge.code)}
      ${outPre(T.merge)}
      <p>Một phần có ít hơn 2 phần tử thì đã được sắp xếp: đó là trường hợp cơ sở. Hình cho thấy từng lần trộn khi các lời gọi trả về: đầu tiên là các cặp (<code>xs[0:2]</code>, <code>xs[2:4]</code>), rồi nửa trái <code>xs[0:4]</code>, rồi nửa phải, rồi cả danh sách. Phần vừa trộn có màu xanh.</p>
      <p>Chia đôi ${mer[0].xs.length} phần tử đến khi còn từng phần tử riêng lẻ mất log₂ ${mer[0].xs.length} = 3 tầng, và các lần trộn của mỗi tầng cộng lại chạm vào cả <i>n</i> phần tử. Vì vậy sắp xếp trộn mất khoảng <i>n</i> log₂ <i>n</i> bước: với một triệu phần tử, khoảng 20 triệu, so với nửa nghìn tỷ của sắp xếp chọn.</p>`,
    cam: cam('merge', -0.3, 0.3, 31), lit: 'mergeBars', look: {}, scene: 'merge',
    fig: "Hai nửa đã sắp xếp, được trộn lại",
  },
  {
    kicker: '7.5', title: "Big-O", sub: "khối lượng việc tăng theo n thế nào",
    body: `
      <p class="lede"><b>Ký hiệu Big-O</b> mô tả số bước của một thuật toán tăng thế nào khi đầu vào lớn lên, bỏ qua các hệ số hằng: tìm kiếm tuần tự là O(<i>n</i>), tìm kiếm nhị phân O(log <i>n</i>), sắp xếp chọn O(<i>n</i>²), sắp xếp trộn O(<i>n</i> log <i>n</i>).</p>
      ${pre(T.steps.code)}
      ${outPre(T.steps)}
      ${tbl(['n', "tìm kiếm tuần tự", "tìm kiếm nhị phân", "n(n − 1)/2"], G.map(g => [fmt(g.n), fmt(g.lin), g.bin, fmt(g.pairs)]))}
      <p>Hình vẽ các đường cong cho <i>n</i> nhỏ: <i>n</i>² (màu đỏ) nhanh chóng bỏ xa các đường còn lại. Bảng cho thấy vì sao điều đó quan trọng: với một triệu phần tử, tìm kiếm nhị phân cần ${big.bin} lần dò còn một phép sắp xếp <i>n</i>² cần khoảng ${fmt(big.pairs)} phép so sánh. Ở tốc độ một tỷ bước đơn giản mỗi giây, đó là khoảng 8 phút, so với một phần nhỏ của giây cho <i>n</i> log <i>n</i>.</p>
      <p>Big-O thường chỉ <b>trường hợp xấu nhất</b>. Máy tính nhanh hơn nhân tốc độ lên một hằng số; thuật toán tốt hơn thì đổi cả đường cong.</p>`,
    cam: cam('grow', 0, 0.2, 30), lit: 'curves', look: {}, scene: 'grow',
    fig: "log n, n, n log n, n²",
  },
  {
    kicker: '7.6', title: "Đếm số bước", sub: "đọc Big-O từ mã",
    body: `
      <p class="lede">Big-O của mã đơn giản có thể đọc từ các vòng lặp của nó. Một vòng lặp qua <i>n</i> phần tử là O(<i>n</i>). Một vòng lặp lồng trong một vòng lặp, mỗi vòng chạy qua các phần tử, là O(<i>n</i>²).</p>
      ${pre(T.pairs.code)}
      ${outPre(T.pairs)}
      <p>Đoạn này đếm các cặp của <i>n</i> phần tử: với mỗi <code>i</code>, vòng lặp trong chạy qua các phần tử đứng sau nó. Với <i>n</i> = 4 đó là 3 + 2 + 1 = ${pc}, khớp với <i>n</i>(<i>n</i> − 1)/2 = ${pf}. So sánh mọi cặp, như một phép kiểm tra trùng lặp đơn giản, là O(<i>n</i>²).</p>
      <p>Hãy chú ý các vòng lặp ẩn: <code>x in a_list</code>, <code>a_list.index(x)</code> và <code>a_list.remove(x)</code> đều lặp qua danh sách, nên đặt một lệnh như vậy bên trong một vòng lặp sẽ thành O(<i>n</i>²). <code>x in a_set</code> và các phép tra từ điển mất gần như cùng một thời gian ở mọi kích thước (Chương 5), nên chuyển danh sách thành tập hợp trước thường sửa được vấn đề.</p>`,
    cam: cam('pairs', -0.4), lit: 'pairsF', look: {}, scene: 'pairs',
    fig: "Vòng lặp trong vòng lặp",
  },
  {
    kicker: '7.7', title: "Sắp xếp trong thực tế", sub: "sorted, sort và key",
    body: `
      <p class="lede">Trong các chương trình thực tế, hãy dùng hàm sắp xếp có sẵn của Python: <code>sorted(xs)</code> trả về một danh sách mới đã sắp xếp, còn <code>xs.sort()</code> sắp xếp tại chỗ. Đó là <b>Timsort</b>, sự kết hợp của sắp xếp trộn và sắp xếp chèn: O(<i>n</i> log <i>n</i>) trong trường hợp xấu nhất, và nhanh với các danh sách đã gần có thứ tự.</p>
      ${pre(T.practice.code)}
      ${outPre(T.practice)}
      <p><code>key=len</code> sắp xếp theo độ dài của mỗi từ thay vì theo chính từ đó. <code>min</code> và <code>max</code> cũng nhận key.</p>
      ${pre(T.stable.code)}
      ${outPre(T.stable)}
      <p>Sắp xếp của Python là <b>ổn định</b>: các phần tử có khóa bằng nhau giữ nguyên thứ tự. “pear” vẫn đứng trước “kiwi” (cả hai đều 4 chữ cái), và (“b”, 2) đứng trước (“a”, 2). <code>lambda p: p[1]</code> là một hàm một dòng trả về phần tử thứ hai của mỗi cặp. <code>reverse=True</code> sắp xếp từ lớn nhất trước.</p>
      <p>Tự viết các phép sắp xếp là cách để hiểu chúng; trong thực tế, hàm có sẵn nhanh hơn và đã được kiểm thử.</p>`,
    cam: cam('practice', -0.4), lit: 'practiceH', look: {}, scene: 'practice',
    fig: "Sắp xếp theo độ dài, ổn định",
  },
];

const ba = s => M.binAt(M.U(s, 'binary'));
const sa = (s, k) => { const st = M.SORTS[k], a = M.seqAt(M.U(s, k), st.length); return { a, S: st[a.k] }; };
const sortPlate = (k, text) => ({ text, facts: s => { const { a, S } = sa(s, k); return [['step', a.k === 0 ? 'before' : a.k], ['list', list(S.xs)], ...(S.done ? [['blue', `chỉ số ${S.done[0]} đến ${S.done[1] - 1}`]] : [])]; } });
const ga = s => M.growAt(M.U(s, 'grow'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  sorted: { text: `Danh sách đã sắp xếp đang được tìm ${M.TARGET}. Các phần tử ngoài khoảng lo đến hi đã bị loại (hạ thấp); mid, phần tử được dò, màu đỏ.`, facts: s => [['lo', ba(s).P.lo], ['mid', `${ba(s).P.mid} (chứa ${ba(s).P.v})`], ['hi', ba(s).P.hi], ['probe', `${ba(s).i + 1} of ${M.PROBES.length}`]] },
  selectionBars: sortPlate('selection', "Danh sách dưới dạng các thanh. Mỗi lượt đổi phần tử nhỏ nhất còn lại vào vị trí kế tiếp (xanh: đã cố định)."),
  insertionBars: sortPlate('insertion', "Danh sách dưới dạng các thanh. Mỗi lượt trượt phần tử kế tiếp sang trái vào đúng chỗ trong phần đầu đã sắp xếp (xanh)."),
  mergeBars: sortPlate('merge', "Danh sách dưới dạng các thanh. Mỗi lần trộn gộp hai phần kề nhau đã sắp xếp thành một phần đã sắp xếp (xanh)."),
  curves: { text: "Số bước theo n cho log₂ n, n, n log₂ n và n². Với n nhỏ chúng gần nhau; khi n tăng, n² bứt ra xa.", facts: s => M.CURVES.map(C => [C.name, `${C.f(ga(s).n).toFixed(1)} tại n = ${ga(s).n.toFixed(1)}`]) },
  n: { text: "Một kích thước đầu vào n, và số bước mà mỗi thuật toán sẽ mất ở kích thước đó.", facts: s => M.CURVES.map(C => [C.what, C.f(ga(s).n).toFixed(1)]) },
};
