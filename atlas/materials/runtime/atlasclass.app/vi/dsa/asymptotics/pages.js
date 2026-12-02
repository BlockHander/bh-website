// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const big = n => n >= 1e6 ? `10<sup>${Math.round(Math.log10(n))}</sup>` : n.toLocaleString('en-US');
const growthTable = `<table class="data"><tr><th>mức tăng</th>${M.TABLE_N.map(n => `<th>n = ${big(n)}</th>`).join('')}</tr>${M.GROWTH.map(G => `<tr><td>${G.big}</td>${M.TABLE_N.map(n => `<td>${M.dur(M.secs(G.f, n))}</td>`).join('')}</tr>`).join('')}</table>`;
const R = M.MASTER;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Phân tích thuật toán", sub: "đếm số bước, và chúng tăng thế nào",
    body: `
      <p class="lede">Một <b>thuật toán</b> là một dãy hữu hạn các bước chính xác để giải một bài toán. Hai thuật toán có thể giải cùng một bài toán với chi phí rất khác nhau, và <b>phân tích</b> dự đoán chi phí đó trước khi chạy bất kỳ dòng mã nào.</p>
      <p>Hình tìm cùng một danh sách đã sắp xếp gồm ${M.COVER_A.length} số để tìm ${M.COVER_T} hai lần. <b>Tìm kiếm tuyến tính</b> (trên) kiểm tra từng phần tử một từ đầu và cần ${M.COVER_LIN.cmp} lần so sánh. <b>Tìm kiếm nhị phân</b> (dưới) kiểm tra phần tử giữa của phần còn lại và bỏ đi nửa không thể chứa giá trị cần tìm: ${M.COVER_BIN.cmp} lần so sánh.</p>
      <p>Khoảng cách càng rộng khi danh sách càng dài. Trong trường hợp xấu nhất, tìm kiếm tuyến tính cần n lần so sánh còn tìm kiếm nhị phân cần ⌊log₂ n⌋ + 1:</p>
      <table class="data"><tr><th>n</th><th>tuyến tính</th><th>nhị phân</th></tr>${M.SIZES.map(n => `<tr><td>${big(n)}</td><td>${M.worstLinear(n).toLocaleString('en-US')}</td><td>${M.worstBinary(n)}</td></tr>`).join('')}</table>
      <p>Chương này là ngôn ngữ để so sánh như vậy: đếm số bước (1.1), tốc độ tăng (1.2), Big-O, Ω và Θ (1.3), trường hợp tốt nhất, xấu nhất và trung bình (1.4), hệ thức truy hồi cho thuật toán đệ quy (1.5–1.6), và chi phí khấu hao (1.7). Mã xuyên suốt là Python.</p>`,
    cam: cam([ST.cover, -0.4, 0], 42), lit: 'cBin', look: { p: 0 }, scene: 'cover',
    fig: "Tìm kiếm tuyến tính so với tìm kiếm nhị phân",
  },
  {
    kicker: '1.1', title: "Đếm số bước", sub: "mô hình chi phí, và T(n)",
    body: `
      <p class="lede">Để phân tích một thuật toán, hãy đếm các <b>bước cơ bản</b> của nó (một phép toán số học, một phép so sánh, một phép gán, một lần truy cập chỉ số của danh sách) như một hàm của <b>kích thước đầu vào n</b>. Mỗi bước cơ bản được coi là tốn cùng một thời gian hằng. Hàm đó là thời gian chạy, <b>T(n)</b>.</p>
      ${pre(M.PAIRS, i => i === 5 ? "bước được đếm" : '')}
      <p>Vòng lặp trong chạy n − 1 lần khi i = 0, n − 2 lần khi i = 1, và cứ thế xuống 0, nên bước được đếm chạy</p>
      <p class="eq">(n − 1) + (n − 2) + … + 1 + 0 = n(n − 1)/2</p>
      <p>lần. Với ${M.PAIRS_N} phần tử trong hình, đó là ${M.PAIRS_COUNT}: mỗi cặp (i, j) với i &lt; j có một ô, lấp đầy một tam giác bằng một nửa hình vuông n × n.</p>
      <p>Số đếm chính xác phụ thuộc vào cái gì được tính là một bước, nhưng mọi lựa chọn hợp lý đều cho n²/2 cộng các số hạng tăng chậm hơn. <b>Hình dạng</b> của sự tăng trưởng, ở đây là bậc hai, là thứ tồn tại qua mọi cách chọn bước và mọi loại máy. Một vòng lặp chạy n lần với công việc hằng bên trong là <b>tuyến tính</b>; hai vòng lặp lồng nhau trên n là <b>bậc hai</b>; một vòng lặp chia đôi phạm vi mỗi lần sẽ chạy khoảng log₂ n lần.</p>`,
    cam: cam([ST.count + 2.1, 0.1, 0], 38), lit: 'ctPairs', look: { p: 1 }, scene: 'count',
    fig: "Mỗi cặp một lần: n(n − 1)/2",
  },
  {
    kicker: '1.2', title: "Tốc độ tăng", sub: "log n, n, n log n, n², 2ⁿ",
    body: `
      <p class="lede">Với đầu vào lớn, số hạng tăng nhanh nhất quyết định thời gian chạy. Các tốc độ tăng thường gặp, từ chậm nhất: <b>hằng</b> 1, <b>logarit</b> log n, <b>tuyến tính</b> n, <b>tuyến tính-logarit</b> n log n, <b>bậc hai</b> n², <b>bậc ba</b> n³, <b>hàm mũ</b> 2ⁿ và <b>giai thừa</b> n!.</p>
      <p>Trên hình, n chạy từ 1 đến 20. Tại n = 20, log₂ n là ${M.GROWTH[0].f(20).toFixed(1)}, n log₂ n là ${Math.round(M.GROWTH[2].f(20))}, n² là ${M.GROWTH[3].f(20)}, và 2ⁿ đã vượt xa tờ giấy từ lâu: nó là ${M.GROWTH[4].f(20).toLocaleString('en-US')}.</p>
      <p>Ở tốc độ một tỉ bước mỗi giây, thời gian mỗi loại cần là:</p>
      ${growthTable}
      <p>Một máy tính nhanh hơn nhân mọi hàng với cùng một hằng số. Nó không thể chuyển một thuật toán sang hàng tốt hơn; chỉ một thuật toán tốt hơn mới làm được. Đó là lý do phân tích bỏ qua hệ số hằng và giữ lại tốc độ tăng.</p>`,
    cam: cam([ST.growth + 0.3, 0.2, 0], 28), lit: 'gBoard', look: { p: 2 }, scene: 'growth',
    fig: "Năm tốc độ tăng trên một tờ giấy",
  },
  {
    kicker: '1.3', title: "Big-O, Ω và Θ", sub: "các cận đúng từ một n₀ nào đó trở đi",
    body: `
      <p class="lede"><b>Ký hiệu tiệm cận</b> nêu một tốc độ tăng mà bỏ qua hệ số hằng và các đầu vào nhỏ.</p>
      <p><b>f(n) là O(g(n))</b> (cận trên) nếu tồn tại các hằng số dương c và n₀ sao cho f(n) ≤ c·g(n) với mọi n ≥ n₀.</p>
      <p><b>f(n) là Ω(g(n))</b> (cận dưới) nếu tồn tại các hằng số dương c và n₀ sao cho f(n) ≥ c·g(n) với mọi n ≥ n₀.</p>
      <p><b>f(n) là Θ(g(n))</b> (cận chặt) nếu nó vừa là O(g(n)) vừa là Ω(g(n)).</p>
      <p>Hình chứng minh f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} là Θ(n²). <b>Cận trên:</b> lấy c = ${M.BIG.hi}. ${M.BIG.hi}n² ≥ ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} nghĩa là n² − ${M.BIG.b}n − ${M.BIG.c} ≥ 0, đúng từ n = ${M.BIG_N0} trở đi (tại n = ${M.BIG_N0 - 1}, f là ${M.bigF(M.BIG_N0 - 1)} và ${M.BIG.hi}n² chỉ là ${M.BIG.hi * (M.BIG_N0 - 1) ** 2}; tại n = ${M.BIG_N0}, f là ${M.bigF(M.BIG_N0)} và ${M.BIG.hi}n² là ${M.BIG.hi * M.BIG_N0 ** 2}). <b>Cận dưới:</b> lấy c = ${M.BIG.lo}: ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} ≥ ${M.BIG.lo}n² với mọi n ≥ 1.</p>
      <p>Các bước tương tự cho thấy mọi đa thức bậc d là Θ(n<sup>d</sup>). Các quy tắc suy ra từ định nghĩa: hệ số hằng bị bỏ (5n² là Θ(n²)); trong một tổng, số hạng tăng nhanh nhất thắng (n² + n log n là Θ(n²)); cơ số của logarit không quan trọng (log₂ n và log₁₀ n khác nhau một hệ số hằng log₂ 10).</p>
      <p>Big-O chỉ là một cận trên: n cũng là O(n²), đúng nhưng lỏng. Khi cận chặt, Θ cho biết điều đó.</p>`,
    cam: cam([ST.bigo + 0.3, 0.2, 0], 27), lit: 'bHi', look: { p: 3 }, scene: 'bigo',
    fig: "f(n) nằm giữa 3n² và 4n²",
  },
  {
    kicker: '1.4', title: "Trường hợp tốt nhất, xấu nhất và trung bình", sub: "cùng kích thước đầu vào, đầu vào khác nhau",
    body: `
      <p class="lede">Các đầu vào cùng kích thước có thể tốn chi phí khác nhau. <b>Trường hợp xấu nhất</b> là số bước nhiều nhất trên mọi đầu vào cỡ n, <b>trường hợp tốt nhất</b> là ít nhất, và <b>trường hợp trung bình</b> là số bước kỳ vọng theo một phân phối đầu vào được giả định.</p>
      ${pre(M.LINEAR)}
      <p>Tìm kiếm tuyến tính trên ${M.CASE_A.length} giá trị của hình: tìm ${M.CASES[0].t}, phần tử đầu tiên, tốn ${M.CASES[0].cmp} lần so sánh (trường hợp tốt nhất, Θ(1)). Tìm ${M.CASES[1].t}, phần tử cuối, tốn ${M.CASES[1].cmp}, và với ${M.CASES[2].t}, vốn không có, cũng tốn ${M.CASES[2].cmp} (trường hợp xấu nhất, Θ(n)).</p>
      <p>Nếu giá trị cần tìm có mặt và có khả năng như nhau nằm ở mỗi một trong n vị trí, số lần so sánh kỳ vọng là (1 + 2 + … + n)/n = (n + 1)/2: ở đây là ${M.AVG_HIT}. Trường hợp trung bình là Θ(n), chỉ bằng một nửa trường hợp xấu nhất.</p>
      <p>Trường hợp xấu nhất là cam kết thông thường: nó chặn mọi đầu vào, không cần giả định đầu vào nào sẽ đến, và với nhiều thuật toán nó cũng là trường hợp hay gặp.</p>`,
    cam: cam([ST.cases - 0.4, -0.4, 0], 29), lit: 'csList', look: { p: 4 }, scene: 'cases',
    fig: "Tìm kiếm tuyến tính: tốt nhất, xấu nhất, không có",
  },
  {
    kicker: '1.5', title: "Hệ thức truy hồi", sub: "chi phí của một thuật toán đệ quy",
    body: `
      <p class="lede">Thời gian chạy của một thuật toán đệ quy là một <b>hệ thức truy hồi</b>: T(n) được định nghĩa qua T trên các đầu vào nhỏ hơn.</p>
      ${pre(M.MERGE)}
      <p>Sắp xếp trộn thực hiện hai lời gọi đệ quy trên hai nửa và trộn trong khoảng n bước, nên</p>
      <p class="eq">T(n) = 2T(n/2) + n,   T(1) = 1</p>
      <p><b>Cây đệ quy</b> vẽ mỗi lời gọi như một nút chứa kích thước đầu vào của nó. Tầng 0 là một lời gọi trên ${M.REC_N}; tầng 1 là hai lời gọi trên ${M.REC_N / 2}; tầng ℓ có 2<sup>ℓ</sup> lời gọi trên n/2<sup>ℓ</sup>. Vì vậy mỗi tầng làm 2<sup>ℓ</sup> · n/2<sup>ℓ</sup> = n công việc, và chia đôi đạt kích thước 1 sau log₂ n tầng, nên có log₂ n + 1 tầng.</p>
      <p>Với n = ${M.REC_N}: ${M.REC_LEVELS} tầng × ${M.REC_N} = ${M.REC_TOTAL}, khớp với T(${M.REC_N}) tính từ hệ thức truy hồi. Tổng quát T(n) = n(log₂ n + 1), tức là <b>Θ(n log n)</b>.</p>
      <p>Một dự đoán đọc từ cây có thể được chứng minh bằng <b>quy nạp</b> (phương pháp thế): giả sử cận đúng cho các đầu vào nhỏ hơn, rồi chỉ ra hệ thức truy hồi giữ được nó.</p>`,
    cam: cam([ST.recur + 0.6, 0, 0], 33), lit: 'rcTree', look: { p: 5 }, scene: 'recur',
    fig: "Cây đệ quy của sắp xếp trộn, từng tầng một",
  },
  {
    kicker: '1.6', title: "Định lý thợ (master)", sub: 'T(n) = aT(n/b) + f(n)',
    body: `
      <p class="lede">Nhiều thuật toán chia để trị tách một bài toán thành <b>a</b> bài toán con cỡ <b>n/b</b> và làm <b>Θ(n<sup>d</sup>)</b> công việc để chia và hợp. <b>Định lý thợ</b> giải hệ thức truy hồi đó bằng cách hỏi công việc nằm ở đâu trong cây đệ quy.</p>
      <p>Tầng ℓ có a<sup>ℓ</sup> bài toán con cỡ n/b<sup>ℓ</sup>, nên nó làm a<sup>ℓ</sup>(n/b<sup>ℓ</sup>)<sup>d</sup> = n<sup>d</sup>(a/b<sup>d</sup>)<sup>ℓ</sup> công việc: một cấp số nhân với công bội a/b<sup>d</sup>.</p>
      <table class="data"><tr><th>trường hợp</th><th>công việc mỗi tầng</th><th>T(n)</th></tr>
        <tr><td>a &lt; b<sup>d</sup></td><td>giảm dần: gốc chiếm ưu thế</td><td>Θ(n<sup>d</sup>)</td></tr>
        <tr><td>a = b<sup>d</sup></td><td>bằng nhau ở mọi tầng</td><td>Θ(n<sup>d</sup> log n)</td></tr>
        <tr><td>a &gt; b<sup>d</sup></td><td>tăng dần: các lá chiếm ưu thế</td><td>Θ(n<sup>log_b a</sup>)</td></tr></table>
      <p>Hình vẽ công việc ở mỗi tầng với n = ${M.MASTER_N}, mỗi hệ thức truy hồi theo thang riêng của nó: ${R.map(r => `${r.src} does ${r.levels.join(', ')}`).join('; ')}.</p>
      <p>Tìm kiếm nhị phân, T(n) = T(n/2) + 1, có a = 1 = 2⁰: Θ(log n). Phép nhân Karatsuba, T(n) = 3T(n/2) + n, có 3 &gt; 2: Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>).</p>
      <p>Định lý cần các bài toán con có cùng kích thước. T(n) = T(n − 1) + n (trường hợp xấu nhất của sắp xếp chèn) co lại bằng phép trừ chứ không phải phép chia: khai triển ra được n + (n − 1) + … + 1 = Θ(n²).</p>`,
    cam: cam([ST.master, 0.3, 0], 40), lit: 'msEven', look: { p: 6 }, scene: 'master',
    fig: "Công việc mỗi tầng, ba hệ thức truy hồi",
  },
  {
    kicker: '1.7', title: "Phân tích khấu hao", sub: "chi phí trung bình trên cả một dãy thao tác",
    body: `
      <p class="lede">Một số thao tác thường rẻ và thỉnh thoảng đắt. <b>Phân tích khấu hao</b> chặn tổng chi phí của một dãy n thao tác bất kỳ, rồi chia cho n. Khác với trường hợp trung bình, nó không giả định gì về đầu vào: đó là một cam kết trường hợp xấu nhất cho cả dãy.</p>
      ${pre(M.APPEND)}
      <p>Một <b>mảng động</b> (list của Python, ArrayList của Java) giữ các phần tử trong một khối kích thước cố định. Khi khối đầy, append cấp phát một khối lớn gấp <b>đôi</b> và sao chép mọi thứ sang. Lần append đó tốn Θ(n).</p>
      <p>Hình append từ 1 đến ${M.AM_N}, bắt đầu với sức chứa 1. Các lần đổi kích thước sao chép ${M.AM.steps.filter(s => s.copy).map(s => s.copy).join(' + ')} = ${M.AM.copies} phần tử; cùng với ${M.AM_N} lần ghi, tổng chi phí là ${M.AM.cost}, khoảng ${(M.AM.cost / M.AM_N).toFixed(1)} mỗi lần append.</p>
      <p><b>Phương pháp tổng hợp:</b> qua n lần append, số lần sao chép là 1 + 2 + 4 + … + 2ᵏ với 2ᵏ &lt; n, tổng nhỏ hơn 2n. Cộng thêm n lần ghi, tổng nhỏ hơn 3n, nên mỗi lần append là <b>O(1) khấu hao</b>.</p>
      <p>Nếu thay vào đó tăng một lượng hằng (chẳng hạn mỗi lần 10 ô) thì sao chép khoảng n²/20 phần tử qua n lần append: Θ(n) khấu hao. Chính việc nhân đôi làm nó thành hằng.</p>`,
    cam: cam([ST.amort + 0.9, -2.4, 0], 44), lit: 'amArr', look: { p: 7 }, scene: 'amort',
    fig: "Một mảng động nhân đôi khi nó đầy dần",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cLin: { text: "Tìm kiếm tuyến tính kiểm tra từng phần tử từ đầu cho đến khi thấy giá trị cần tìm: tối đa n lần so sánh.", facts: () => [["số lần so sánh cho " + M.COVER_T, M.COVER_LIN.cmp], ["trường hợp xấu nhất", `${M.COVER_A.length}`]] },
  cBin: { text: "Tìm kiếm nhị phân cần một danh sách đã sắp xếp. Mỗi lần so sánh với phần tử giữa loại bỏ một nửa phần còn lại (làm tối đi).", facts: () => [["số lần so sánh cho " + M.COVER_T, M.COVER_BIN.cmp], ["các phần tử giữa đã dò", M.COVER_BIN.mids.join(', ')], ["trường hợp xấu nhất", M.worstBinary(M.COVER_A.length)]] },
  ctList: { text: "Danh sách: i (đỏ) chọn phần tử đầu của một cặp, j (xanh) chọn mọi phần tử sau nó.", facts: nowFacts('count') },
  ctPairs: { text: "Mỗi cặp được đếm có một ô. Hàng i chứa các cặp (i, j) với j > i: một tam giác, bằng một nửa n × n.", facts: () => [['n', M.PAIRS_N], ['pairs', M.PAIRS_COUNT], ['n²/2', M.PAIRS_N ** 2 / 2]] },
  gBoard: { text: "Số bước so với kích thước đầu vào cho năm tốc độ tăng. Hệ số hằng nâng hoặc hạ một đường cong; chúng không bao giờ đổi đường nào thắng khi n lớn.", facts: s => { const n = M.growthN(s); return M.GROWTH.map(G => [G.name, (+G.f(n).toFixed(1)).toLocaleString('en-US')]); } },
  gN: { text: "Kích thước đầu vào hiện tại, và giá trị của từng hàm tại đó.", facts: s => [['n', M.growthN(s).toFixed(1)]] },
  bF: { text: `f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c}: Θ(n²).`, facts: s => { const n = M.bigN(s); return [['n', n.toFixed(1)], ['f(n)', M.bigF(n).toFixed(0)]]; } },
  bHi: { text: `c·g(n) với c = ${M.BIG.hi}, g(n) = n². Nó nằm trên f từ n₀ = ${M.BIG_N0} trở đi, đúng điều O(n²) đòi hỏi.`, facts: () => [[`f(${M.BIG_N0 - 1})`, M.bigF(M.BIG_N0 - 1)], [`${M.BIG.hi}·${M.BIG_N0 - 1}²`, M.BIG.hi * (M.BIG_N0 - 1) ** 2], [`f(${M.BIG_N0})`, M.bigF(M.BIG_N0)], [`${M.BIG.hi}·${M.BIG_N0}²`, M.BIG.hi * M.BIG_N0 ** 2]] },
  bLo: { text: `c·g(n) với c = ${M.BIG.lo}: nằm dưới f với mọi n ≥ 1, nên f là Ω(n²). Cả hai cùng nhau: Θ(n²).`, facts: () => [['c', M.BIG.lo], ['n₀', 1]] },
  bN0: { text: "n₀: cận chỉ cần đúng từ đây trở đi. Các đầu vào nhỏ không tính.", facts: () => [['n₀', M.BIG_N0]] },
  csList: { text: "Tìm kiếm tuyến tính trên sáu giá trị. Số lần so sánh phụ thuộc vào vị trí của giá trị cần tìm, không chỉ vào n.", facts: nowFacts('cases') },
  csT: { text: "Ba giá trị cần tìm: phần tử đầu (trường hợp tốt nhất), phần tử cuối, và một giá trị không có (cả hai là trường hợp xấu nhất).", facts: () => M.CASES.map(c => [`${c.t}`, c.cmp > 1 ? `${c.cmp} comparisons` : "1 lần so sánh"]) },
  rcTree: { text: "Mọi lời gọi của sắp xếp trộn với n = 8, kèm kích thước đầu vào. Mỗi tầng làm tổng cộng n công việc; có log₂ n + 1 tầng.", facts: () => [['levels', M.REC_LEVELS], ["công việc mỗi tầng", M.REC_N], ['total', M.REC_TOTAL]] },
  msLeaf: { text: `${R[0].src}: mỗi tầng làm gấp đôi công việc của tầng trên, nên ${MAX(R[0])} ở các lá lấn át phần còn lại.`, facts: () => [["mỗi tầng", R[0].levels.join(', ')], ['total', R[0].total], ['solution', R[0].ans]] },
  msEven: { text: `${R[1].src}: mọi tầng làm cùng một công việc, n, trên log n + 1 tầng.`, facts: () => [["mỗi tầng", R[1].levels.join(', ')], ['total', R[1].total], ['solution', R[1].ans]] },
  msRoot: { text: `${R[2].src}: mỗi tầng làm một nửa công việc của tầng trên, nên n² của gốc chiếm ưu thế.`, facts: () => [["mỗi tầng", R[2].levels.join(', ')], ['total', R[2].total], ['solution', R[2].ans]] },
  amArr: { text: "Một mảng động: khi đầy, nó nhân đôi và sao chép. Lần append đắt hiếm hoi được trả bằng nhiều lần append rẻ.", facts: nowFacts('amort') },
};
function MAX(r) { return Math.max(...r.levels); }
