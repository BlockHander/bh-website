// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const R = Object.fromEntries(M.RACE.map(r => [r.k, r]));

export const PAGES = [
  {
    kicker: "Chương 5", title: "Sắp xếp", sub: "đưa n phần tử vào thứ tự",
    body: `
      <p class="lede"><b>Sắp xếp</b> đưa một dãy vào thứ tự. Đây là bài toán được nghiên cứu nhiều nhất trong tin học, vì rất nhiều việc khác trở nên dễ khi dữ liệu đã sắp xếp: tìm kiếm nhị phân, tìm phần tử trùng, trung vị, trộn hai danh sách.</p>
      <p>Hình là trái tim của <b>quicksort</b>: một lần <b>phân hoạch</b>. Phần tử cuối, ${M.PART.at(-1)}, là <b>phần tử chốt</b> (pivot). Một lượt với hai chỉ số đưa mọi phần tử nhỏ hơn nó sang phần bên trái (xanh), rồi thả pivot vào giữa hai phần:</p>
      ${pre(M.PARTITION)}
      <p>${list(M.PART)} trở thành ${list(M.PART_RUN.a)} sau ${M.PART_RUN.cmp} lần so sánh. Pivot giờ ở chỉ số ${M.PART_RUN.at}, chỗ cuối cùng của nó, và không bên nào cần nhìn sang bên kia nữa.</p>
      <p>Chương này sắp xếp bằng so sánh, với sắp xếp chèn (5.1), sắp xếp trộn (5.2), quicksort (5.3–5.4) và sắp xếp vun đống (5.5); chứng minh không sắp xếp so sánh nào thắng được n log n (5.6); rồi thắng nó bằng cách không so sánh (5.7), và so sánh tất cả (5.8).</p>`,
    cam: cam([ST.cover, -1.7, 0], 28), lit: 'cvArr', look: { p: 0 }, scene: 'cover',
    fig: "Một lần phân hoạch quanh một pivot",
  },
  {
    kicker: '5.1', title: "Sắp xếp chèn", sub: "đơn giản, ổn định, và bậc hai",
    body: `
      <p class="lede"><b>Sắp xếp chèn</b> nuôi một phần đã sắp xếp ở bên trái. Mỗi bước lấy phần tử kế tiếp, tức <b>khóa</b>, và dịch các phần tử đã sắp xếp lớn hơn sang phải một ô cho đến khi chỗ của khóa mở ra.</p>
      ${pre(M.INSERTION)}
      <p>Sắp xếp ${list(M.INS)} tốn ${M.INS_RUN.cmp} lần so sánh và ${M.INS_RUN.shifts} lần dịch. Mỗi lần dịch sửa một <b>nghịch thế</b>, một cặp sai thứ tự, và danh sách này có đúng ${M.INS_INV} nghịch thế.</p>
      <p>Một danh sách ngược thứ tự có n(n − 1)/2 nghịch thế, nên trường hợp xấu nhất là <b>Θ(n²)</b>; một danh sách ngẫu nhiên trung bình có khoảng n²/4, vẫn là Θ(n²). Một danh sách đã sắp xếp không có nghịch thế nào: Θ(n). Sắp xếp chèn nhanh trên đầu vào nhỏ hoặc gần như đã sắp xếp, vì vậy các hàm sắp xếp của thư viện dùng nó cho các đoạn ngắn.</p>
      <p>Nó sắp xếp <b>tại chỗ</b> (O(1) bộ nhớ thêm) và <b>ổn định</b>: các khóa bằng nhau giữ thứ tự ban đầu, vì một khóa chỉ vượt qua các khóa lớn hơn hẳn. Tính ổn định quan trọng khi sắp xếp các bản ghi theo từng trường một, chẳng hạn theo tên rồi theo điểm.</p>`,
    cam: cam([ST.insertion + 0.6, -0.6, 0], 22), lit: 'isArr', look: { p: 1 }, scene: 'insertion',
    fig: "Sắp xếp chèn, từng khóa một",
  },
  {
    kicker: '5.2', title: "Sắp xếp trộn", sub: "chia, sắp xếp, trộn",
    body: `
      <p class="lede"><b>Sắp xếp trộn</b> chia danh sách làm đôi, sắp xếp mỗi nửa một cách đệ quy, rồi <b>trộn</b> hai nửa đã sắp xếp. Một danh sách một phần tử thì đã được sắp xếp.</p>
      ${pre(M.MERGE)}
      <p>Trộn chỉ cần hai phần tử đầu: lấy cái nhỏ hơn, tiến phía đó lên, lặp lại. Trộn ${list(M.ML)} với ${list(M.MR)} cho ${list(M.MERGED.out)} trong ${M.MERGED.cmp} lần so sánh; không bao giờ nhiều hơn n − 1, vì mỗi lần so sánh đưa ra một phần tử. Dùng ≤ (lấy từ bên trái khi bằng nhau) làm sắp xếp trộn <b>ổn định</b>.</p>
      <p>Cây đệ quy (1.5) có log₂ n tầng, mỗi tầng làm n công việc: <b>Θ(n log n) trong mọi trường hợp</b>, tốt nhất, xấu nhất và trung bình. Cái giá là bộ nhớ: trộn vào một danh sách mới tốn thêm <b>Θ(n)</b> không gian.</p>
      <p>Sắp xếp trộn cũng là cách sắp xếp tự nhiên cho danh sách liên kết và cho dữ liệu quá lớn so với bộ nhớ (<b>sắp xếp ngoài</b>): nó chỉ đọc mỗi đoạn từ đầu đến cuối. Hàm sort của Python (Timsort) và sort cho đối tượng của Java là các sắp xếp trộn tận dụng những đoạn đã có thứ tự.</p>`,
    cam: cam([ST.merge - 0.6, -1.6, 0], 28), lit: 'mgOut', look: { p: 2 }, scene: 'merge',
    fig: "Trộn hai nửa đã sắp xếp",
  },
  {
    kicker: '5.3', title: "Quicksort", sub: "phân hoạch, rồi đệ quy",
    body: `
      <p class="lede"><b>Quicksort</b> phân hoạch quanh một pivot, đưa pivot vào chỗ cuối cùng của nó, rồi sắp xếp hai bên một cách đệ quy. Không cần trộn: khi cả hai bên đã sắp xếp thì cả dãy cũng vậy.</p>
      ${pre(M.QUICK)}
      <p>Hình sắp xếp ${list(M.QS)}: mỗi lần phân hoạch (từng lần một, kèm tên khoảng của nó) chốt một pivot màu xanh, và các khoảng một phần tử thì đã xong. Toàn bộ lần sắp xếp tốn ${M.QS_RUN.cmp} lần so sánh.</p>
      <p>Khi các pivot chia xấp xỉ làm đôi, đệ quy sâu log₂ n tầng với khoảng n lần so sánh mỗi tầng: <b>Θ(n log n)</b>. Với đầu vào ngẫu nhiên đó là trường hợp kỳ vọng: khoảng 2n ln n ≈ 1.39 n log₂ n lần so sánh.</p>
      <p>Quicksort sắp xếp tại chỗ (chỉ cần ngăn xếp đệ quy, O(log n) khi các lần chia cân bằng), và vòng lặp trong của nó là một lượt quét chặt, nên trong thực tế nó thường là sắp xếp so sánh nhanh nhất. Nó <b>không ổn định</b>: các lần đổi chỗ đưa phần tử vượt qua các phần tử bằng nó. Hàm sort cho kiểu nguyên thủy của Java là một quicksort (với hai pivot).</p>`,
    cam: cam([ST.quick + 0.1, -0.6, 0], 26), lit: 'qsArr', look: { p: 3 }, scene: 'quick',
    fig: "Quicksort, từng phân hoạch một",
  },
  {
    kicker: '5.4', title: "Trường hợp xấu nhất của quicksort", sub: "pivot xấu, và pivot ngẫu nhiên",
    body: `
      <p class="lede">Quicksort chỉ tốt khi pivot tốt. Nếu pivot luôn là phần tử lớn nhất (hoặc nhỏ nhất), một bên nhận n − 1 phần tử còn bên kia không có gì.</p>
      <p>Lấy phần tử cuối làm pivot làm đúng như vậy trên <b>đầu vào đã sắp xếp</b>. Trên ${list(M.SORTED)}, mỗi lần phân hoạch chỉ gỡ pivot của nó: ${M.WORST_N - 1} + ${M.WORST_N - 2} + … + 1 = ${M.WORST.cmp} lần so sánh, n(n − 1)/2, so với ${M.TYPICAL.cmp} cho ${list(M.QS)} đã xáo trộn. Đệ quy sâu n − 1 tầng.</p>
      <p>Tại n = ${M.BIG_N.toLocaleString('en-US')}: đầu vào đã sắp xếp tốn ${M.BIG_SORTED.cmp.toLocaleString('en-US')} lần so sánh và đệ quy sâu ${M.BIG_SORTED.depth} (đủ để chạm giới hạn đệ quy mặc định 1,000 của Python), trong khi đầu vào đã xáo trộn tốn ${M.BIG_SHUF.cmp.toLocaleString('en-US')}.</p>
      <p>Các cách sửa chọn pivot sao cho không đầu vào cố định nào là xấu: một <b>pivot ngẫu nhiên</b> (Θ(n log n) kỳ vọng trên <b>mọi</b> đầu vào; cần vận rủi, không phải dữ liệu xấu, mới có trường hợp xấu nhất), hoặc <b>trung vị của ba</b> (đầu, giữa, cuối). Đệ quy bên nhỏ hơn trước giữ ngăn xếp ở O(log n). <b>Introsort</b> (cách cài đặt thông thường của std::sort trong C++) chuyển sang sắp xếp vun đống nếu đệ quy quá sâu, đảm bảo O(n log n).</p>`,
    cam: cam([ST.worst - 1.0, 0, 0], 28), lit: 'wsArr', look: { p: 4 }, scene: 'worst',
    fig: "Quicksort trên đầu vào đã sắp xếp",
  },
  {
    kicker: '5.5', title: "Sắp xếp vun đống", sub: "một đống, được lấy cạn từ đỉnh",
    body: `
      <p class="lede"><b>Sắp xếp vun đống</b> biến mảng thành một <b>đống tối đa</b> (4.6) tại chỗ, rồi liên tục đổi giá trị lớn nhất ở gốc xuống cuối mảng, thu nhỏ đống đi một, và đẩy gốc mới xuống.</p>
      ${pre(M.HEAPSORT)}
      <p>Hình sắp xếp ${list(M.HS)}. Dựng đống là O(n) (4.7). Mỗi lần trong n − 1 lần lấy ra đẩy xuống nhiều nhất log₂ n tầng, nên sắp xếp vun đống là <b>Θ(n log n) trong trường hợp xấu nhất</b>, sắp xếp <b>tại chỗ</b> với O(1) bộ nhớ thêm, và không cần đệ quy. Ở đây nó thực hiện ${M.HS_RUN.cmp} lần so sánh.</p>
      <p>Nó có các đảm bảo của sắp xếp trộn mà không cần bộ nhớ thêm, và được dùng ở nơi các đảm bảo đó quan trọng (phương án dự phòng của introsort, hệ thống nhúng). Trong thực tế nó chậm hơn quicksort, vì việc đẩy xuống nhảy giữa các phần xa nhau của mảng, điều mà bộ nhớ đệm xử lý kém. Nó không ổn định.</p>`,
    cam: cam([ST.heapsort, -0.8, 0], 27), lit: 'hsArr', look: { p: 5 }, scene: 'heapsort',
    fig: "Sắp xếp vun đống: dựng, rồi lấy ra",
  },
  {
    kicker: '5.6', title: "Cận dưới", sub: "vì sao sắp xếp so sánh cần n log n",
    body: `
      <p class="lede">Liệu có sắp xếp nào chỉ so sánh các phần tử mà thắng được n log n không? Không. Mọi sắp xếp so sánh, trên đầu vào cỡ n, đều có thể vẽ thành một <b>cây quyết định</b>: mỗi nút trong là một phép so sánh, mỗi nhánh là một câu trả lời, mỗi lá là một thứ tự.</p>
      <p>Hình là một cây quyết định cho ba phần tử a, b, c. Với a = ${M.DT_IN.a}, b = ${M.DT_IN.b}, c = ${M.DT_IN.c}, các câu trả lời dẫn tới lá c &lt; a &lt; b sau ${M.DT.out.length} lần so sánh. Chạy thuật toán trên một đầu vào là đi theo một đường từ gốc đến lá, nên số lần so sánh trong trường hợp xấu nhất là chiều cao của cây.</p>
      <p>Một thuật toán sắp xếp đúng phải có khả năng đưa ra mọi trong n! thứ tự, nên cây của nó có ít nhất n! lá. Một cây nhị phân chiều cao h có nhiều nhất 2<sup>h</sup> lá, vậy</p>
      <p class="eq">2<sup>h</sup> ≥ n!   so   h ≥ log₂(n!) = Ω(n log n)</p>
      <p>vì nửa lớn hơn của các thừa số trong n! mỗi thừa số đều ít nhất n/2, n! ≥ (n/2)<sup>n/2</sup>.</p>
      <table class="data"><tr><th>n</th><th>⌈log₂ n!⌉: số lần so sánh cần thiết</th><th>n log₂ n</th></tr>${M.LB_N.map(n => `<tr><td>${n.toLocaleString('en-US')}</td><td>${Math.ceil(M.log2fact(n)).toLocaleString('en-US')}</td><td>${Math.round(n * Math.log2(n)).toLocaleString('en-US')}</td></tr>`).join('')}</table>
      <p>Vậy sắp xếp trộn và sắp xếp vun đống là <b>tối ưu tiệm cận</b> trong các sắp xếp so sánh. Cận này không nói gì về các sắp xếp nhìn vào bên trong các khóa.</p>`,
    cam: cam([ST.bound + 0.4, -0.2, 0], 22), lit: 'dtTree', look: { p: 6 }, scene: 'bound',
    fig: "Một cây quyết định cho ba phần tử",
  },
  {
    kicker: '5.7', title: "Sắp xếp mà không so sánh", sub: "sắp xếp đếm và sắp xếp cơ số",
    body: `
      <p class="lede">Nếu các khóa là số nguyên nhỏ, một thuật toán sắp xếp có thể dùng chúng làm chỉ số thay vì so sánh, và thắng n log n.</p>
      ${pre(M.COUNTING)}
      <p><b>Sắp xếp đếm</b> đếm mỗi giá trị 0 … k − 1 xuất hiện bao nhiêu lần, rồi ghi chúng ra theo thứ tự: <b>Θ(n + k)</b>. Nó tuyến tính khi k là O(n), và vô dụng khi k rất lớn (số nguyên 32 bit cần 2³² bộ đếm). Một phiên bản đặt cả bản ghi theo các tổng tích lũy thì ổn định.</p>
      ${pre(M.RADIX_CODE)}
      <p><b>Sắp xếp cơ số</b> sắp xếp theo từng chữ số một, <b>chữ số thấp nhất trước</b>, với một sắp xếp ổn định cho mỗi chữ số. Hình sắp xếp ${list(M.RADIX)}: theo hàng đơn vị nó thành ${list(M.RADIX_RUN[0].a)}, theo hàng chục ${list(M.RADIX_RUN[1].a)}, theo hàng trăm ${list(M.RADIX_RUN[2].a)}. Mỗi lượt giữ thứ tự của lượt trước giữa các chữ số bằng nhau, đó là lý do các lượt cộng lại thành một lần sắp xếp đầy đủ.</p>
      <p>Với d chữ số trong cơ số b, sắp xếp cơ số tốn <b>Θ(d(n + b))</b>: tuyến tính theo n với các khóa có độ dài cố định. Nó sắp xếp số nguyên, xâu độ dài cố định và ngày tháng; nó không thể sắp xếp theo một phép so sánh tùy ý.</p>`,
    cam: cam([ST.radix, -0.3, 0], 27), lit: 'rxBk', look: { p: 7 }, scene: 'radix',
    fig: "Sắp xếp cơ số, từng chữ số một",
  },
  {
    kicker: '5.8', title: "Chọn một thuật toán sắp xếp", sub: "mọi thuật toán trên cùng một đầu vào",
    body: `
      <p class="lede">Hình sắp xếp cùng ${M.RACE_N} giá trị xáo trộn bằng mỗi thuật toán của chương này, đếm số lần so sánh: sắp xếp chèn ${R.ins.cmp}, sắp xếp trộn ${R.mrg.cmp}, quicksort ${R.qck.cmp}, sắp xếp vun đống ${R.hp.cmp}. Quicksort trên cùng các giá trị đã sắp xếp sẵn: ${R.qsw.cmp}. Để tham khảo, n log₂ n = ${M.RACE_NLOGN} và cận dưới ⌈log₂ ${M.RACE_N}!⌉ = ${M.RACE_LB}.</p>
      <table class="data"><tr><th>thuật toán</th><th>tốt nhất</th><th>trung bình</th><th>xấu nhất</th><th>bộ nhớ thêm</th><th>ổn định</th></tr>
        <tr><td>chèn</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>O(1)</td><td>có</td></tr>
        <tr><td>trộn</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n)</td><td>có</td></tr>
        <tr><td>quick</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>O(log n) ngăn xếp</td><td>không</td></tr>
        <tr><td>vun đống</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>O(1)</td><td>không</td></tr>
        <tr><td>đếm / cơ số</td><td colspan="3">Θ(n + k) / Θ(d(n + b))</td><td>Θ(n + k)</td><td>có</td></tr></table>
      <p>So sánh không phải toàn bộ chi phí (các lần di chuyển của quicksort rẻ và thân thiện với bộ nhớ đệm), nhưng hình dạng thì đúng: các sắp xếp bậc hai thua nặng khi n tăng. Trong thực tế, hãy dùng hàm sắp xếp có sẵn của ngôn ngữ; biết nó đảm bảo những gì (sorted của Python ổn định và O(n log n)), và chỉ dùng sắp xếp thời gian tuyến tính khi các khóa là số nguyên nhỏ.</p>`,
    cam: cam([ST.race - 1.6, -0.8, 0], 29), lit: 'rcBars', look: { p: 8 }, scene: 'race',
    fig: "Số lần so sánh, mọi thuật toán, một đầu vào",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvArr: { text: "Phân hoạch Lomuto: i (xanh) đánh dấu cuối phần nhỏ hơn, j (đỏ) quét. Các phần tử nhỏ hơn được đổi về i.", facts: nowFacts('cover') },
  isArr: { text: "Sắp xếp chèn: khóa (đỏ) nhấc ra, các phần tử đã sắp xếp lớn hơn dịch sang phải, và nó rơi vào chỗ trống.", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts], ['inversions', M.INS_INV]] },
  mgIn: { text: "Hai nửa đã sắp xếp. i và j trỏ vào các phần tử đầu của chúng; chỉ hai phần tử đó được so sánh.", facts: nowFacts('merge') },
  mgOut: { text: "Đầu ra đã trộn, được dựng từ trái sang phải.", facts: () => [['result', list(M.MERGED.out)], ['comparisons', M.MERGED.cmp]] },
  qsArr: { text: "Quicksort: mỗi phân hoạch chốt pivot của nó (xanh) và chia khoảng làm hai.", facts: nowFacts('quick') },
  wsArr: { text: "Đầu vào đã sắp xếp với phần tử cuối làm pivot: mỗi phân hoạch chỉ bóc ra một phần tử.", facts: () => [["số lần so sánh, đã sắp xếp", M.WORST.cmp], ["số lần so sánh, xáo trộn", M.TYPICAL.cmp], ["n(n − 1)/2", M.worstCmp(M.WORST_N)]] },
  hsTree: { text: "Phần đống của mảng, vẽ như một cây. Gốc của nó luôn là phần tử lớn nhất còn lại.", facts: nowFacts('heapsort') },
  hsArr: { text: "Chính mảng đó. Phần đã sắp xếp (xanh) lớn dần từ đầu bên phải.", facts: () => [['input', list(M.HS)], ['comparisons', M.HS_RUN.cmp]] },
  dtTree: { text: "Mỗi hình bầu dục là một phép so sánh; mỗi lá là một thứ tự. Một lần chạy là một đường đi; 3! = 6 lá buộc chiều cao ≥ 3.", facts: () => [['leaves', 6], ['height', 3], ["⌈log₂ 3!⌉", Math.ceil(M.log2fact(3))]] },
  rxArr: { text: "Danh sách, được gom từ các ngăn theo thứ tự sau mỗi lượt.", facts: nowFacts('radix') },
  rxBk: { text: "Mười ngăn, mỗi giá trị chữ số một ngăn. Các phần tử vào theo thứ tự, nên mỗi lượt đều ổn định.", facts: () => M.RADIX_RUN.map((p, d) => [['ones', 'tens', 'hundreds'][d], p.a.join(' ')]) },
  rcBars: { text: `Số lần so sánh mỗi thuật toán thực hiện khi sắp xếp cùng ${M.RACE_N} giá trị xáo trộn.`, facts: () => M.RACE.map(r => [r.name, r.cmp]) },
};
