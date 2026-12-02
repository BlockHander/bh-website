// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const n0 = x => x.toLocaleString('en-US');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const H = M.HALF, P = M.PERM, S = M.STARS;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Không gian mẫu và phép đếm", sub: "xác suất là phép đếm",
    body: `
      <p class="lede">Cần bao nhiêu người trong một căn phòng thì khả năng hai người trùng ngày sinh sẽ lớn hơn không? Với 365 ngày để chia, đáp số chỉ là ${H}.</p>
      <p>Đường cong trong hình là xác suất đó, tính chính xác cho mọi cỡ phòng từ 1 đến ${M.BDAY.max}. Nó vượt qua 1/2 ở <i>n</i> = ${H} (${f(M.pMatch(H), 4)}) và 0.99 ở <i>n</i> = ${M.N99}. Vòng tròn là một năm, và các quả bóng là một căn phòng ${H} người đặt vào ngày sinh của họ.</p>
      <p>Trực giác sai vì câu hỏi không phải về một người nào cả. ${H} người tạo ra ${M.PAIRS(H)} cặp, và mỗi cặp là một cơ hội để trùng.</p>
      <p>Chương này xây dựng xác suất từ nền tảng. Nó bắt đầu với <b>không gian mẫu</b> và ba tiên đề. Khi các kết cục đồng khả năng, xác suất trở thành phép đếm, nên phần còn lại của chương nói về việc đếm cho giỏi: quy tắc nhân, hoán vị và tổ hợp, nguyên lý bao hàm–loại trừ, và sao và vạch.</p>
      <p>Môn này là cốt lõi của khóa xác suất đại học đầu tiên, loại khóa mà sinh viên toán, thống kê, kỹ thuật, khoa học máy tính và kinh tế học học sau một năm giải tích.</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: -6, el: 5, dist: 46 }, lit: 'room', look: {}, scene: 'birthday',
    fig: "Hai người, một ngày sinh",
  },
  {
    kicker: '1.1', title: "Không gian mẫu và các tiên đề", sub: "xác suất là gì, trong ba quy tắc",
    body: `
      <p class="lede"><b>Không gian mẫu</b> S của một phép thử là tập hợp mọi kết cục có thể có của nó. Một <b>biến cố</b> là một tập con của S. Một hàm xác suất P gán cho mỗi biến cố một số.</p>
      <p>Tung một đồng xu ba lần. S có 2 × 2 × 2 = 8 kết cục, từ HHH đến TTT. Biến cố A, “có ít nhất hai mặt ngửa”, là tập con {HHH, HHT, HTH, THH}. Biến cố B, “lần tung đầu ngửa”, là {HHH, HHT, HTH, HTT}.</p>
      <p>Vì biến cố là các tập hợp, ngôn ngữ của tập hợp là ngôn ngữ của biến cố. A ∪ B (“A hoặc B”) xảy ra nếu có ít nhất một cái xảy ra; A ∩ B (“A và B”) nếu cả hai cùng xảy ra; A<sup>c</sup> nếu A không xảy ra.</p>
      <p><b>Các tiên đề.</b> Năm 1933, Andrey Kolmogorov chỉ ra rằng toàn bộ xác suất suy ra từ ba quy tắc:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&1.\ \ P(A) \ge 0 \text{ for every event } A \\ &2.\ \ P(S) = 1 \\ &3.\ \ P(A_1 \cup A_2 \cup \cdots) = P(A_1) + P(A_2) + \cdots \\ &\qquad \text{if } A_1, A_2, \ldots \text{ are disjoint}\end{aligned}`)}</div>
      <p>Mọi thứ khác là hệ quả. A và A<sup>c</sup> rời nhau và lấp đầy S, nên P(A<sup>c</sup>) = 1 − P(A). Nếu A ⊆ B thì P(A) ≤ P(B). Tách A ∪ B thành các phần rời nhau cho ta <b>quy tắc cộng</b>:</p>
      <div class="eq">${tex(String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B) = \tfrac{${M.NA}}{8} + \tfrac{${M.NB}}{8} - \tfrac{${M.NAB}}{8} = \tfrac{${M.NAorB}}{8}`)}</div>
      <p>Phần chung HHH, HHT, HTH được đếm một lần trong P(A) và một lần nữa trong P(B), nên nó bị trừ đi một lần. Trong hình, tám kết cục nằm trong các vùng của chúng: ${M.NAorB} trong số đó nằm trong A hoặc B.</p>`,
    cam: { target: [ST.coins + 0.2, 3.3, 0], az: 0, el: 3, dist: 37 }, lit: 'eventA', look: {}, scene: 'coins',
    fig: "Tám kết cục",
  },
  {
    kicker: '1.2', title: "Định nghĩa cổ điển và quy tắc nhân", sub: "khi mọi kết cục đồng khả năng",
    body: `
      <p class="lede">Nếu S hữu hạn và mọi kết cục đồng khả năng, thì xác suất của một biến cố là tỉ lệ các kết cục nằm trong nó:</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{|A|}{|S|} = \frac{\text{outcomes in } A}{\text{outcomes in } S}`)}</div>
      <p>Đây là <b>định nghĩa cổ điển</b>. Xác suất đã bắt đầu như vậy: năm 1654, Blaise Pascal và Pierre de Fermat giải các câu hỏi của dân cờ bạc bằng cách đếm các kết cục đồng khả năng. Nó cần tính đối xứng, nên không dùng được cho một đồng xu thiên lệch hay cho “ngày mai trời có mưa không”, nơi các kết cục không đồng khả năng.</p>
      <p><b>Quy tắc nhân.</b> Nếu một phép thử có nhiều giai đoạn, giai đoạn 1 có <i>n</i><sub>1</sub> kết cục, với mỗi kết cục đó giai đoạn 2 có <i>n</i><sub>2</sub>, và cứ thế, thì cả phép thử có <i>n</i><sub>1</sub><i>n</i><sub>2</sub>⋯ kết cục.</p>
      <p>Chọn một bộ trang phục từ ${M.OUTFIT.stages[0]} cái áo, ${M.OUTFIT.stages[1]} cái quần và ${M.OUTFIT.stages[2]} đôi giày là một cây có ${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} lá, mỗi bộ một lá. Mỗi đường đi từ gốc là một bộ trang phục; đường màu đỏ đi qua tất cả chúng.</p>
      <p>Các giai đoạn không cần độc lập; chỉ <i>số</i> lựa chọn ở mỗi giai đoạn không được phụ thuộc vào các lựa chọn trước. Ba lần tung ở 1.1 là một cây có 2 × 2 × 2 = 8 lá.</p>
      <p><b>Lấy mẫu có hoàn lại.</b> Chọn <i>k</i> lần từ <i>n</i> vật, có hoàn lại và có thứ tự, cho <i>n</i><sup><i>k</i></sup> kết cục. Một mã PIN 4 chữ số có 10<sup>4</sup> = ${n0(1e4)} khả năng, nên một lần đoán đúng với xác suất 1/${n0(1e4)}.</p>`,
    cam: { target: [ST.tree - 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'path', look: {}, scene: 'tree',
    fig: "Hai mươi bốn bộ trang phục",
  },
  {
    kicker: '1.3', title: "Hoán vị và tổ hợp", sub: "thứ tự quan trọng, hoặc không",
    body: `
      <p class="lede">Chọn <i>k</i> trong <i>n</i> vật phân biệt <b>không hoàn lại</b>, có <i>n</i>(<i>n</i> − 1)⋯(<i>n</i> − <i>k</i> + 1) danh sách có thứ tự, và C(<i>n</i>, <i>k</i>) tập không thứ tự:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\binom{n}{k} &= \frac{n(n-1)\cdots(n-k+1)}{k!} \\ &= \frac{n!}{k!\,(n-k)!}\end{aligned}`)}</div>
      <p>Mỗi tập <i>k</i> phần tử có thể được sắp thứ tự theo <i>k</i>! cách, nên chia số danh sách có thứ tự cho <i>k</i>! thì mỗi tập được đếm một lần. Từ ${P.n} người, có thể chọn một chủ tịch, một phó chủ tịch và một thủ quỹ theo ${P.n} × ${P.n - 1} × ${P.n - 2} = ${M.P_NK} cách; một ủy ban ${P.k} người, nơi thứ tự không quan trọng, theo ${M.P_NK}/${P.k}! = ${M.C_NK} cách.</p>
      ${tbl(['', "thứ tự quan trọng", "thứ tự không quan trọng"], [["có hoàn lại", "<i>n</i><sup><i>k</i></sup>", 'C(<i>n</i> + <i>k</i> − 1, <i>k</i>) (1.6)'], ["không hoàn lại", "<i>n</i>!/(<i>n</i> − <i>k</i>)!", 'C(<i>n</i>, <i>k</i>)']])}
      <p><b>Tam giác Pascal.</b> Hàng <i>n</i> liệt kê C(<i>n</i>, 0) đến C(<i>n</i>, <i>n</i>), và mỗi số là tổng của hai số ngay trên nó. Một <b>chứng minh bằng câu chuyện</b> cho biết vì sao: để chọn <i>k</i> trong 8 người, hoặc người số 8 được chọn (chọn thêm <i>k</i> − 1 người từ 7 người còn lại) hoặc không (chọn cả <i>k</i> từ 7 người). Vậy C(8, <i>k</i>) = C(7, <i>k</i> − 1) + C(7, <i>k</i>). Hàng 8 cộng lại bằng 2<sup>8</sup> = ${2 ** 8}, số tập con của 8 người.</p>
      <p><b>Ví dụ: một full house.</b> Một ván bài poker là 5 trong 52 lá, tất cả C(52, 5) = ${n0(M.HANDS)} ván đồng khả năng. Full house là ba lá cùng một hạng và hai lá cùng hạng khác: chọn hạng của bộ ba (13), chọn ba trong 4 chất của nó (C(4, 3) = 4), hạng của đôi (còn 12) và hai chất của nó (C(4, 2) = 6):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{full house}) &= \frac{13 \cdot 4 \cdot 12 \cdot 6}{${n0(M.HANDS).replace(/,/g, '{,}')}} \\ &= \frac{${n0(M.FULL).replace(/,/g, '{,}')}}{${n0(M.HANDS).replace(/,/g, '{,}')}} \approx ${f(M.P_FULL, 5)}\end{aligned}`)}</div>`,
    cam: { target: [ST.pascal + 0.4, 3.9, 0], az: 0, el: 3, dist: 33 }, lit: 'pascalRule', look: {}, scene: 'pascal',
    fig: "Tam giác Pascal",
  },
  {
    kicker: '1.4', title: "Bài toán ngày sinh", sub: "biến cố bù, và một tích",
    body: `
      <p class="lede">Trong một căn phòng <i>n</i> người, xác suất để có ít nhất hai người trùng ngày sinh là bao nhiêu? Lấy 365 ngày sinh đồng khả năng và bỏ qua ngày 29 tháng 2.</p>
      <p>“Có ít nhất một cặp trùng” có nhiều trường hợp. Biến cố bù của nó, “tất cả khác nhau”, chỉ có một, nên hãy đếm nó. Người đầu tiên có thể có bất kỳ trong 365 ngày, người thứ hai bất kỳ trong 364 ngày còn lại, và cứ thế (quy tắc nhân):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{no match}) \\ &\quad = \frac{365 \cdot 364 \cdots (365 - n + 1)}{365^n}\end{aligned}`)}</div>
      <p>Vậy P(có ít nhất một cặp trùng) = 1 − P(không trùng). Với <i>n</i> = ${H} nó là ${f(M.pMatch(H), 4)}, vừa trên 1/2. Với <i>n</i> = 30 nó là ${f(M.pMatch(30), 3)}, và với <i>n</i> = 50, ${f(M.pMatch(50), 3)}. Với 366 người, chắc chắn có một cặp trùng, theo nguyên lý chuồng bồ câu.</p>
      ${tbl(["<i>n</i>", 10, 20, H, 30, 40, 50, M.N99], [['P(match)', ...[10, 20, H, 30, 40, 50, M.N99].map(n => f(M.pMatch(n), 3))]])}
      <p><b>Vì sao ít vậy?</b> Thứ cần đếm là các cặp, và C(<i>n</i>, 2) tăng như <i>n</i><sup>2</sup>. ${H} người tạo thành C(${H}, 2) = ${M.PAIRS(H)} cặp, mỗi cặp trùng với xác suất 1/365.</p>
      <p><b>Kiểm tra bằng mô phỏng.</b> Trong ${n0(M.SIMB.rooms)} căn phòng ngẫu nhiên gồm ${H} người, có ${M.SIM_HITS} phòng có người trùng ngày sinh: ${f(M.SIM_HITS / M.SIMB.rooms, 3)}, gần với giá trị chính xác ${f(M.pMatch(H), 3)}.</p>
      <p>Ngày sinh thật không hoàn toàn đều (một số thời điểm trong năm có nhiều ca sinh hơn). Điều đó chỉ làm khả năng trùng cao hơn: phân phối đều cho khả năng trùng nhỏ nhất.</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: 0, el: 3, dist: 45 }, lit: 'half', look: {}, scene: 'birthday',
    fig: "Hơn một nửa ở 23 người",
  },
  {
    kicker: '1.5', title: "Bao hàm–loại trừ và bài toán trùng khớp", sub: "cộng, trừ các phần chung, cộng bù lại",
    body: `
      <p class="lede">Với hai biến cố, P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Với <i>n</i> biến cố, <b>nguyên lý bao hàm–loại trừ</b> đan dấu: cộng các số hạng đơn, trừ các cặp, cộng các bộ ba, và cứ thế.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P\Big(\bigcup_{i=1}^n A_i\Big) &= \sum_i P(A_i) - \sum_{i<j} P(A_i \cap A_j) \\ &\quad + \sum_{i<j<k} P(A_i \cap A_j \cap A_k) - \cdots\end{aligned}`)}</div>
      <p><b>Bài toán trùng khớp</b> (Pierre de Montmort, 1708). <i>n</i> lá thư được bỏ ngẫu nhiên vào <i>n</i> phong bì đã ghi địa chỉ. Xác suất để có ít nhất một lá thư nằm đúng phong bì của nó là bao nhiêu?</p>
      <p>Gọi A<sub><i>i</i></sub> là “lá thư <i>i</i> nằm trong phong bì <i>i</i>”. P(A<sub><i>i</i></sub>) = 1/<i>n</i>. Mọi <i>k</i> lá thư cụ thể đều đúng với xác suất (<i>n</i> − <i>k</i>)!/<i>n</i>!, và có C(<i>n</i>, <i>k</i>) cách chọn chúng, nên tổng thứ <i>k</i> là C(<i>n</i>, <i>k</i>)(<i>n</i> − <i>k</i>)!/<i>n</i>! = 1/<i>k</i>!:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{at least one match}) \\ &\quad = 1 - \frac{1}{2!} + \frac{1}{3!} - \cdots + \frac{(-1)^{n+1}}{n!} \\ &\quad \longrightarrow 1 - \frac{1}{e} \approx ${f(M.LIMIT, 4)}\end{aligned}`)}</div>
      <p>Chuỗi này là chuỗi Taylor của 1 − <i>e</i><sup>−1</sup>. Nó ổn định nhanh: đến <i>n</i> = 7 nó khớp giới hạn đến 4 chữ số thập phân, nên khả năng là khoảng ${f(100 * M.LIMIT, 0)}% với 7 lá thư hay 7 triệu lá thư.</p>
      <p>Với ${M.MATCH.n} lá thư nó là ${f(M.pAnyMatch(M.MATCH.n), 4)}: ${n0(M.DERANGE(M.MATCH.n))} trong ${M.MATCH.n}! = 720 cách sắp xếp không có lá nào trùng. Trong hình, ${M.anySoFar(M.MATCH.perms - 1)} trong ${M.MATCH.perms} lần xáo có ít nhất một lá.</p>`,
    cam: { target: [ST.match - 0.5, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'limit', look: {}, scene: 'match',
    fig: "Thư trong phong bì",
  },
  {
    kicker: '1.6', title: "Sao và vạch", sub: "lấy mẫu có hoàn lại, thứ tự không quan trọng",
    body: `
      <p class="lede">Có bao nhiêu cách bỏ <i>k</i> quả bóng giống hệt nhau vào <i>n</i> cái hộp phân biệt được? Đáp số là mục thứ tư của bảng lấy mẫu: C(<i>n</i> + <i>k</i> − 1, <i>k</i>).</p>
      <p><b>Mã hóa.</b> Viết mỗi cách thành một hàng gồm ${S.k} ngôi sao (các quả bóng) và ${S.n - 1} vạch (các vách giữa ${S.n} cái hộp). ★★|★★★||★★ nghĩa là 2, 3, 0 và 2. Mỗi hàng gồm ${S.k} sao và ${S.n - 1} vạch đúng là một cách, nên hãy đếm các hàng: chọn ${S.n - 1} trong ${S.n + S.k - 1} vị trí để đặt vạch.</p>
      <div class="eq">${tex(String.raw`\binom{n + k - 1}{n - 1} = \binom{${S.n + S.k - 1}}{${S.n - 1}} = ${M.WAYS}`)}</div>
      <p>Nếu mỗi hộp phải có ít nhất một quả bóng, trước hết bỏ vào mỗi hộp một quả, rồi đặt ${S.k - S.n} quả còn lại một cách tự do: C(${S.k - S.n} + ${S.n - 1}, ${S.n - 1}) = C(${S.k - 1}, ${S.n - 1}) = ${M.WAYS_POS} cách.</p>
      <p><b>Một lưu ý về xác suất.</b> ${M.WAYS} cách này <i>không</i> đồng khả năng nếu các quả bóng được ném ngẫu nhiên vào. Tất cả ${S.k} quả vào hộp 1 chỉ xảy ra theo một cách, nhưng 2, 2, 2, 1 có thể xảy ra theo 7!/(2! 2! 2! 1!) = ${M.fact(7) / 8} cách khi các quả bóng được phân biệt. Định nghĩa cổ điển cần các kết cục đồng khả năng, nên hãy đếm với các quả bóng được đánh nhãn. Các nhà vật lý gọi những hạt giống hệt nhau thực sự tuân theo phép đếm này là boson (thống kê Bose–Einstein).</p>
      <p>Sao và vạch cũng đếm các nghiệm nguyên: <i>x</i><sub>1</sub> + ⋯ + <i>x</i><sub>${S.n}</sub> = ${S.k} với mọi <i>x</i><sub><i>i</i></sub> ≥ 0 có ${M.WAYS} nghiệm.</p>`,
    cam: { target: [ST.stars, 0.9, 0], az: 0, el: 3, dist: 35 }, lit: 'code', look: {}, scene: 'stars',
    fig: "Bảy quả bóng, bốn cái hộp",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // coins
  outcomes: { text: "Ba lần tung một đồng xu cân đối: 8 kết cục, mỗi kết cục có xác suất 1/8. Đen là ngửa, trắng là sấp.", facts: () => [['outcomes', '8'], ['each', f(1 / 8, 3)]] },
  eventA: { text: "A, ít nhất hai mặt ngửa: các hàng được tô bóng, và hình tròn đỏ. P(A) = 4/8.", facts: () => [['|A|', `${M.NA}`], ['P(A)', f(M.NA / 8, 3)], ['P(A ∪ B)', f(M.NAorB / 8, 3)]] },
  eventB: { text: "B, lần tung đầu ngửa: hình tròn xanh. Nó giao với A ở HHH, HHT và HTH.", facts: () => [['|B|', `${M.NB}`], ["|A ∩ B|", `${M.NAB}`], ['P(A ∩ B)', f(M.NAB / 8, 3)]] },
  toss: { text: "Một lần tung ba đồng xu rơi vào một trong 8 kết cục một cách ngẫu nhiên. Qua nhiều lần tung, một nửa rơi vào A.", facts: s => { const k = M.tossIdx(M.clk(s, 'coins')); return [['toss', `${k + 1}`], ['outcome', M.word(M.OUT[M.TOSSES[k]])], ["trong A đến nay", `${M.hitsA(k)} of ${k + 1}`]]; } },
  // tree
  branches: { text: "Mỗi giai đoạn nhân số đường đi: 3, rồi 12, rồi 24.", facts: () => [['shirts', '3'], ["× quần", '4'], ["× giày", '2'], ['outfits', `${M.LEAVES}`]] },
  path: { text: "Một bộ trang phục là một đường đi từ gốc đến một lá.", facts: s => { const j = M.leafIdx(M.clk(s, 'tree')), [a, b, c] = M.pathOf(j); return [['outfit', `${j + 1} of ${M.LEAVES}`], ['shirt', `${a + 1}`], ['pants', `${b + 1}`], ['shoes', `${c + 1}`]]; } },
  // pascal
  triangle: { text: "Hàng n của tam giác Pascal liệt kê C(n, k), số cách chọn k vật từ n.", facts: () => [["số hàng hiển thị", "0 đến 8"], ['C(7, 3)', `${M.choose(7, 3)}`]] },
  row8: { text: "Hàng 8: số cách chọn 0, 1, …, 8 người từ 8. Cộng lại, chúng đếm mọi tập con.", facts: () => [...[0, 1, 2, 3, 4].map(k => [`C(8, ${k})`, `${M.choose(8, k)}`]), ['sum', `${2 ** 8}`]] },
  pascalRule: { text: "Mỗi số là tổng của hai số ngay trên nó: người số 8 hoặc thuộc nhóm được chọn, hoặc không.", facts: s => { const k = M.pascalK(M.clk(s, 'pascal')); return [[`C(8, ${k})`, `${M.choose(8, k)}`], [`C(7, ${k - 1})`, `${M.choose(7, k - 1)}`], [`C(7, ${k})`, `${M.choose(7, k)}`]]; } },
  // birthday
  curve: { text: "P(có ít nhất hai trong n người trùng ngày sinh), với n từ 1 đến 60.", facts: s => { const n = M.bdayN(M.clk(s, 'birthday')); return [['n', `${n}`], ['P(match)', f(M.pMatch(n), 4)], ['pairs', `${M.PAIRS(n)}`]]; } },
  half: { text: `Tại n = ${H} xác suất lần đầu vượt 1/2.`, facts: () => [[`P(trùng), n = ${H - 1}`, f(M.pMatch(H - 1), 4)], [`P(trùng), n = ${H}`, f(M.pMatch(H), 4)]] },
  year: { text: "Năm dưới dạng một vòng 365 ngày, có một vạch ở đầu mỗi tháng.", facts: () => [['days', '365'], ['P(a given day)', f(1 / 365, 5)]] },
  room: { text: `Một căn phòng ${H} người được chọn ngẫu nhiên, mỗi người đặt vào ngày sinh của mình.`, facts: s => { const k = M.roomN(M.clk(s, 'birthday')); return [["số người đến nay", `${k}`], ['pairs', `${M.PAIRS(k)}`]]; } },
  shared: { text: "Hai người sinh cùng một ngày. Trong căn phòng này điều đó xảy ra ở hai ngày khác nhau.", facts: () => [["ngày trùng", `${new Set(M.SHARED).size}`]] },
  // match
  pn: { text: "Xác suất có ít nhất một lá trùng với n lá thư, theo bao hàm–loại trừ.", facts: () => [1, 2, 3, 4, 5, 6].map(n => [`n = ${n}`, f(M.pAnyMatch(n), 4)]) },
  limit: { text: "Khi n tăng, xác suất ổn định về 1 − 1/e.", facts: () => [["1 − 1/e", f(M.LIMIT, 6)], ["n = 7", f(M.pAnyMatch(7), 6)]] },
  envelopes: { text: "Sáu phong bì, ghi địa chỉ từ 1 đến 6.", facts: () => [['orders', '720'], ["không có lá nào trùng", `${M.DERANGE(6)}`]] },
  letters: { text: "Sáu lá thư được xáo vào các phong bì; lá thư nằm đúng phong bì của nó chuyển sang màu đỏ.", facts: s => { const k = M.permIdx(M.clk(s, 'match')); return [['shuffle', `${k + 1}`], ['matches', `${M.matchesOf(M.PERMS[k])}`], ["ít nhất một lá, đến nay", `${M.anySoFar(k)} of ${k + 1}`]]; } },
  // stars
  boxes: { text: "Bốn cái hộp có thể phân biệt.", facts: () => [['boxes', `${S.n}`]] },
  balls: { text: "Bảy quả bóng không phân biệt được: chỉ số lượng trong mỗi hộp là quan trọng.", facts: s => { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return w.map((c, i) => [`box ${i + 1}`, `${c}`]); } },
  code: { text: "Mỗi cách là một hàng 7 sao và 3 vạch. Chọn 3 vị trí của các vạch trong 10 vị trí là chọn cách đó.", facts: () => [['places', `${S.n + S.k - 1}`], ['C(10, 3)', `${M.WAYS}`], ["không hộp nào trống", `${M.WAYS_POS}`]] },
};
