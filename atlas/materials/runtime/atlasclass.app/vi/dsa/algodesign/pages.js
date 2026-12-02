// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const BIG = 1000000, PB = M.power(1, BIG);
const iv = ([s, e]) => `${s}–${e}`;
const lead = (x, d = 1) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(d)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "Chương 7", title: "Thiết kế thuật toán", sub: "chia để trị, tham lam, quy hoạch động",
    body: `
      <p class="lede">Các chương trước gặp thuật toán theo từng bài toán một. Phần lớn chúng đến từ một vài <b>chiến lược thiết kế</b>, và biết các chiến lược này là cách để bạn tự nghĩ ra thuật toán cho một bài toán chưa ai giải sẵn cho bạn.</p>
      <p><b>Chia để trị</b> tách một bài toán thành các bản sao nhỏ hơn của chính nó (sắp xếp trộn, tìm kiếm nhị phân). Thuật toán <b>tham lam</b> chọn lựa chọn trông tốt nhất ngay lúc này và không bao giờ rút lại (Dijkstra, Kruskal). <b>Quy hoạch động</b> giải mỗi bài toán con nhỏ hơn đúng một lần, lưu đáp án vào một bảng, rồi dựng đáp án lớn từ chúng.</p>
      <p>Hình điền một bảng quy hoạch động từng hàng một: độ dài của dãy chữ cái dài nhất xuất hiện, theo đúng thứ tự, trong cả ${M.LX} và ${M.LY}. Đáp án, ${M.LC.str}, được đọc ngược lại từ bảng.</p>
      <p>Chương này đi qua chia để trị (7.1), thuật toán tham lam và chỗ chúng thất bại (7.2–7.3), quy hoạch động (7.4–7.6), và kết thúc bằng những bài toán mà chưa có chiến lược nào giải nhanh được (7.7).</p>`,
    cam: cam([ST.cover, -0.1, 0], 30), lit: 'cvTab', look: { p: 0 }, scene: 'cover',
    fig: "Một bảng quy hoạch động",
  },
  {
    kicker: '7.1', title: "Chia để trị", sub: "tách, giải các phần, rồi hợp lại",
    body: `
      <p class="lede"><b>Chia để trị</b> có ba bước: <b>chia</b> bài toán thành các thể hiện nhỏ hơn, <b>trị</b> chúng một cách đệ quy, <b>hợp</b> các đáp án của chúng. Sắp xếp trộn (5.2) và tìm kiếm nhị phân (1.1) là các ví dụ kinh điển.</p>
      <p>Tính x<sup>n</sup> bằng cách nhân n bản sao mất n − 1 phép nhân. Nhưng x<sup>n</sup> = (x<sup>n/2</sup>)² khi n chẵn, và x · (x<sup>(n−1)/2</sup>)² khi n lẻ, nên chỉ cần một đáp án cỡ một nửa, rồi bình phương:</p>
      ${pre(M.POWER)}
      <p>Hình tính ${M.PX}<sup>${M.PN}</sup>: các lời gọi đi xuống ${M.PW.calls.map(c => c.n).join(', ')}, rồi các đáp án quay lên, mỗi lần được bình phương. ${M.PW.mults} phép nhân thay vì ${M.PN - 1}; với n = ${n0(BIG)}, là ${PB.mults} thay vì ${n0(BIG - 1)}.</p>
      <p>Chi phí là T(n) = T(n/2) + O(1), mà định lý thợ (1.6) giải ra <b>Θ(log n)</b>. Đây là cách mật mã (RSA) nâng những số dài hàng trăm chữ số lên các lũy thừa khổng lồ. Cùng ý tưởng ấy giúp nhân nhanh hơn phép tính ở trường: <b>Karatsuba</b> nhân hai số n chữ số bằng ba tích cỡ một nửa thay vì bốn, Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>), và <b>Strassen</b> nhân các ma trận trong Θ(n<sup>2.807</sup>).</p>`,
    cam: cam([ST.power, -2.4, 0], 33), lit: 'pwVals', look: { p: 1 }, scene: 'power',
    fig: "Lũy thừa bằng bình phương liên tiếp",
  },
  {
    kicker: '7.2', title: "Thuật toán tham lam", sub: "lựa chọn tốt nhất lúc này, không bao giờ rút lại",
    body: `
      <p class="lede">Một thuật toán <b>tham lam</b> dựng đáp án từng lựa chọn một, luôn lấy cái trông tốt nhất lúc này. Nó nhanh và đơn giản, và với một số bài toán, nó được chứng minh là tối ưu.</p>
      <p><b>Lập lịch khoảng:</b> một phòng và ${M.IVS.length} yêu cầu họp, mỗi yêu cầu có giờ bắt đầu và giờ kết thúc. Hãy xếp được nhiều buổi nhất có thể. Quy tắc hiệu quả: <b>chọn buổi họp kết thúc sớm nhất</b>, bỏ mọi buổi trùng giờ với nó, rồi lặp lại.</p>
      ${pre(M.GREEDY)}
      <p>Hình xếp ${M.SCH.chosen.map(iv).join(', ')}: ${M.SCH.chosen.length} buổi họp, nhiều nhất có thể. Vì sao? Lấy một lịch tốt nhất bất kỳ. Buổi đầu của nó kết thúc không sớm hơn buổi tham lam, nên đổi sang lựa chọn tham lam vẫn hợp lệ và dài bằng; lặp lại cho mọi buổi (một <b>lập luận hoán đổi</b>).</p>
      <p>Những quy tắc khác trông cũng hay lại sai. <b>Ngắn nhất trước</b> thất bại với 0–5, 4–6, 5–10: nó chọn 4–6, làm chặn cả hai buổi kia, trong khi 0–5 và 5–10 vừa khít. <b>Bắt đầu sớm nhất</b> thất bại khi một buổi họp dài bắt đầu trước. Phần sắp xếp chiếm phần lớn chi phí: <b>O(n log n)</b>. Dijkstra (6.5), Kruskal (6.7) và mã hóa Huffman cũng là tham lam.</p>`,
    cam: cam([ST.greedy, -2.6, 0], 46), lit: 'grIv', look: { p: 2 }, scene: 'greedy',
    fig: "Lập lịch khoảng, kết thúc sớm nhất trước",
  },
  {
    kicker: '7.3', title: "Khi tham lam thất bại", sub: "bài toán đổi tiền, và một bảng thì không",
    body: `
      <p class="lede">Đổi ${M.AMT} xu bằng ít đồng xu nhất có thể, từ các đồng xu trị giá ${M.COINS.join(', ')}. Tham lam lấy đồng lớn nhất còn vừa: ${M.GC.join(' + ')}, ${M.GC.length} đồng. Nhưng ${M.MC.used.join(' + ')} chỉ dùng ${M.MC.used.length}. Lựa chọn đầu tiên đã sai, và tham lam không bao giờ rút lại lựa chọn.</p>
      <p>(Với tiền xu Mỹ, 1, 5, 10 và 25, tham lam tình cờ là tối ưu; với các mệnh giá này thì không.)</p>
      <p>Cách sửa là xét mọi đồng đầu tiên có thể. Nếu đồng c nằm trong đáp án tốt nhất cho a, phần còn lại là đáp án tốt nhất cho a − c, nên</p>
      <p class="eq">best[a] = 1 + min over coins c ≤ a of best[a − c]</p>
      ${pre(M.COIN_DP)}
      <p>Hình điền best[0] … best[${M.AMT}] = ${M.MC.best.join(', ')}, mỗi ô từ các ô đã điền (xanh), rồi đi ngược từ ${M.AMT} để đọc ra các đồng xu. Chi phí: <b>O(số tiền × số loại đồng)</b>.</p>
      <p>Đây là <b>quy hoạch động</b>. Nó áp dụng khi bài toán có <b>cấu trúc con tối ưu</b> (đáp án tốt nhất được dựng từ các đáp án tốt nhất của bài toán con) và <b>bài toán con chồng lặp</b> (cùng các bài toán con xuất hiện lặp đi lặp lại, nên lưu chúng có lợi).</p>`,
    cam: cam([ST.coins, -1.0, 0], 32), lit: 'coBest', look: { p: 3 }, scene: 'coins',
    fig: "Đổi tiền: tham lam, rồi một bảng",
  },
  {
    kicker: '7.4', title: "Bài toán con chồng lặp", sub: "nhớ đáp án thay vì tính lại",
    body: `
      <p class="lede">Các số Fibonacci 0, 1, 1, 2, 3, 5, 8, … mỗi số bằng tổng hai số đứng trước. Định nghĩa này chuyển thẳng thành một hàm đệ quy:</p>
      ${pre(M.FIB)}
      <p>Nó đúng nhưng vô vọng. Hình vẽ mọi lời gọi mà fib(${M.FN}) thực hiện: ${M.FT.nodes.length} lời gọi, và những lời gọi tối màu làm lại việc đã làm. Số lời gọi là 2F(n + 1) − 1, tăng như 1.618<sup>n</sup>: fib(40) = ${n0(M.fibVal(40))} cần ${n0(M.naiveCalls(40))} lời gọi.</p>
      ${pre(M.FIB_MEMO)}
      <p><b>Ghi nhớ (memoization)</b> lưu mỗi đáp án ngay lần đầu tính ra. Giờ fib(${M.FN}) chỉ thực hiện ${M.FT.memo.size} lời gọi (${M.FT.hits.size} lời gọi được trả lời thẳng từ bộ nhớ đệm) và fib(40) thực hiện ${M.memoCalls(40)}: <b>Θ(n)</b>, thay vì hàm mũ.</p>
      <p>Ghi nhớ hoạt động <b>từ trên xuống</b>: đệ quy như trước, nhưng tra cứu trước. <b>Lập bảng</b> hoạt động <b>từ dưới lên</b>: điền một bảng từ trường hợp nhỏ nhất (7.3, 7.5), không cần đệ quy. Cả hai đều tính mỗi bài toán con một lần; đó là quy hoạch động.</p>`,
    cam: cam([ST.fib, 0, 0], 26), lit: 'fbTree', look: { p: 4 }, scene: 'fib',
    fig: "Mọi lời gọi của fib(5), rồi với bộ nhớ đệm",
  },
  {
    kicker: '7.5', title: "Một bảng các bài toán con", sub: "dãy con chung dài nhất",
    body: `
      <p class="lede">Một <b>dãy con</b> giữ lại một số chữ cái của một chuỗi theo đúng thứ tự, không nhất thiết đứng cạnh nhau. <b>Dãy con chung dài nhất</b> (LCS) của hai chuỗi đo mức độ giống nhau của chúng: đây là cốt lõi của các công cụ diff và của việc gióng hàng chuỗi DNA.</p>
      <p>Gọi L[i][j] là độ dài LCS của i chữ cái đầu của x và j chữ cái đầu của y. Nếu các chữ cái cuối khớp nhau, chúng kéo dài LCS của phần đứng trước; nếu không, một trong hai không được dùng:</p>
      ${pre(M.LCS)}
      <p>Hình điền bảng ${M.LX.length} × ${M.LY.length} cho ${M.LX} và ${M.LY}, từng ô một. Mỗi ô đọc các ô nó phụ thuộc vào (xanh), luôn nằm phía trên hoặc bên trái nó, nên điền từng hàng là được. L[${M.LX.length}][${M.LY.length}] = ${M.LC.len}.</p>
      <p>Đi ngược từ góc (theo đường chéo khi khớp, nếu không thì về phía ô lân cận lớn hơn) sẽ viết ra một LCS: <b>${M.LC.str}</b>. Thử mọi dãy con sẽ cần 2<sup>${M.LX.length}</sup> riêng với x; bảng này là <b>Θ(mn)</b> về thời gian và bộ nhớ.</p>`,
    cam: cam([ST.lcs, -3.3, 0], 44), lit: 'lcTab', look: { p: 5 }, scene: 'lcs',
    fig: "Điền bảng LCS",
  },
  {
    kicker: '7.6', title: "Bài toán cái túi", sub: "lấy hoặc bỏ",
    body: `
      <p class="lede">Một chiếc túi chứa được ${M.CAP} kg. Mỗi món đồ có một khối lượng và một giá trị, và mỗi món chỉ được lấy nguyên hoặc không lấy (bài toán <b>cái túi 0/1</b>). Những món nào cho giá trị lớn nhất?</p>
      <p>Tham lam theo giá trị trên mỗi kg sẽ lấy ${M.KG.out.join(' and ')} (${M.KG.w} kg, $${M.KG.v}). Phương án tốt nhất là ${M.KS.take.join(' and ')}: ${M.ITEMS.filter(i => M.KS.take.includes(i[0])).reduce((s, i) => s + i[1], 0)} kg, <b>$${M.KS.best}</b>.</p>
      <p>Quy hoạch động quyết định từng món một. K[i][c] là giá trị tốt nhất từ i món đầu với sức chứa c: hoặc bỏ món i, K[i − 1][c], hoặc lấy nó, K[i − 1][c − w] + v.</p>
      ${pre(M.KNAP)}
      <p>Hình điền bảng ${M.ITEMS.length + 1} × ${M.CAP + 1}, rồi đi ngược lại: chỗ nào một ô khác ô ngay phía trên, món đồ của nó đã được lấy. Chi phí là <b>Θ(n · W)</b> với n món và sức chứa W, so với 2<sup>n</sup> tập con phải thử nếu dùng vét cạn.</p>
      <p>Θ(nW) trông như đa thức, nhưng W là một con số, chỉ viết bằng khoảng log₂ W chữ số: sức chứa một tỉ làm bảng rộng một tỉ cột. Thuật toán như vậy được gọi là <b>giả đa thức</b>, và chưa ai biết thuật toán đa thức thực sự nào cho bài toán cái túi.</p>`,
    cam: cam([ST.knap - 0.8, -2.0, 0], 34), lit: 'ksTab', look: { p: 6 }, scene: 'knap',
    fig: "Bảng cái túi 0/1",
  },
  {
    kicker: '7.7', title: "P và NP", sub: "dễ kiểm tra, khó giải?",
    body: `
      <p class="lede">Mọi thuật toán trong sách này chạy trong <b>thời gian đa thức</b>, O(n<sup>k</sup>) với một k cố định nào đó. Các bài toán có thuật toán như vậy tạo thành lớp <b>P</b>. Một số bài toán đã chống lại mọi nỗ lực.</p>
      <p><b>Tô 3 màu:</b> tô các đỉnh của một đồ thị bằng ba màu sao cho không cạnh nào nối hai đỉnh cùng màu. Không ai biết cách nhanh để tìm ra một cách tô. Thử mọi cách tô nghĩa là 3<sup>n</sup>: ${n0(M.tries(M.NV))} với ${M.NV} đỉnh này, khoảng ${lead(M.tries(100))} với 100 đỉnh.</p>
      <p>Nhưng một cách tô được đề xuất thì dễ <b>kiểm tra</b>: xét mỗi cạnh một lần. Hình kiểm tra cả ${M.CE.length} cạnh.</p>
      ${pre(M.VERIFY)}
      <p>Những bài toán có đáp án kiểm tra được trong thời gian đa thức tạo thành lớp <b>NP</b>. Mọi bài toán trong P đều thuộc NP. Các bài toán <b>NP-đầy đủ</b> là những bài toán khó nhất trong NP: một thuật toán nhanh cho bất kỳ bài nào trong số chúng sẽ cho ra thuật toán cho tất cả. Stephen Cook đã chứng minh bài đầu tiên năm 1971 (bài toán thỏa mãn Boolean), và Richard Karp chỉ ra thêm 21 bài vào năm 1972, trong đó có tô màu đồ thị; các dạng bài toán quyết định của bài cái túi và bài người bán hàng rong cũng là NP-đầy đủ.</p>
      <p>Liệu <b>P = NP</b>, tức là mọi bài toán dễ kiểm tra có dễ giải hay không, là câu hỏi mở lớn nhất của khoa học máy tính, với giải thưởng Thiên niên kỷ Clay trị giá $1,000,000. Hầu hết mọi người tin rằng P ≠ NP. Trong thực tế, các bài toán NP-đầy đủ được xử lý bằng thuật toán hàm mũ chạy nhanh trên dữ liệu thường gặp, bằng xấp xỉ, hoặc bằng heuristic.</p>`,
    cam: cam([ST.pnp, -2.4, 0], 28), lit: 'npGraph', look: { p: 7 }, scene: 'pnp',
    fig: "Kiểm tra một cách tô 3 màu",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvTab: { text: `Bảng LCS cho ${M.LX} và ${M.LY}. Các ô xanh là chỗ khớp; đáp án là ô dưới cùng bên phải.`, facts: () => [['length', M.LC.len], ["một LCS", M.LC.str]] },
  pwCalls: { text: "Mỗi lời gọi hỏi lũy thừa với n được chia đôi (làm tròn xuống).", facts: () => M.PW.calls.map(c => [`power(${M.PX}, ${c.n})`, n0(c.val)]) },
  pwVals: { text: "Các đáp án trên đường quay lên: bình phương, nhân thêm x một lần nữa khi n lẻ.", facts: nowFacts('power') },
  grIv: { text: "Các yêu cầu họp trên một trục thời gian, sắp theo thời điểm kết thúc. Màu xanh là đã xếp; màu tối trùng giờ với một buổi đã xếp. Đường đỏ là lúc phòng trống kế tiếp.", facts: nowFacts('greedy') },
  coBest: { text: "best[a]: số đồng xu ít nhất để được a. Mỗi ô đọc các ô lùi lại một đồng xu (xanh).", facts: () => M.MC.best.map((b, a) => [`best[${a}]`, b]) },
  coGreedy: { text: "Đổi tiền tham lam: luôn lấy đồng lớn nhất còn vừa.", facts: () => [['greedy', `${M.GC.join(' + ')}: ${M.GC.length} đồng`], ['best', `${M.MC.used.join(' + ')}: ${M.MC.used.length} đồng`]] },
  fbTree: { text: "Mọi lời gọi của fib(5), mỗi đĩa ghi k cho fib(k). Màu tối: việc đã làm ở chỗ khác trong cây.", facts: () => [['calls', M.FT.nodes.length], ["với bộ nhớ đệm", M.FT.memo.size], ['fib(5)', M.fibVal(M.FN)]] },
  lcTab: { text: "L[i][j]: độ dài LCS của i chữ cái đầu (xuống dưới) và j chữ cái đầu (sang ngang).", facts: nowFacts('lcs') },
  ksTab: { text: "K[i][c]: giá trị tốt nhất dùng i món đầu với sức chứa c.", facts: nowFacts('knap') },
  npGraph: { text: "Một cách tô 3 màu được đề xuất (đỏ, xanh, tối). Kiểm tra nó chỉ cần nhìn mỗi cạnh một lần.", facts: () => [['vertices', M.NV], ["cạnh đã kiểm tra", M.CE.length], ["cách tô phải thử", n0(M.tries(M.NV))], ["cách hợp lệ", M.colorings(M.CV, M.CE)]] },
};
