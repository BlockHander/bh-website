// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => (x < 0 ? '−' : '') + +Math.abs(x).toFixed(n);     // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const tr = (head, xs, fn) => `<tr><th>${head}</th>${xs.map(x => `<td>${fn(x)}</td>`).join('')}</tr>`;

const [k2, k5] = M.SEQ_K, [j1, j4] = M.GEO_K;
const ln = Math.log, L = M.LIN6, X = M.EXP6;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Hàm mũ và hàm lôgarit", sub: "tăng trưởng bằng phép nhân",
    body: `
      <p class="lede">Có những đại lượng tăng bằng cách cộng thêm cùng một lượng sau mỗi bước. Những đại lượng khác tăng bằng cách <b>nhân</b> với cùng một thừa số. Loại thứ hai bắt đầu chậm rồi vượt xa mọi đường thẳng.</p>
      <p>Đường cong xanh lam là ${tex.inline("y = 2^x")}: mỗi bước 1 đơn vị sang phải làm chiều cao tăng gấp đôi, từ ${g(M.exp2(-2))} tại <i>x</i> = −2 lên ${M.exp2(3)} tại <i>x</i> = 3. Đường cong đỏ làm điều ngược lại. ${tex.inline(String.raw`y = \log_2 x`)} hỏi lũy thừa nào của 2 cho ra <i>x</i>, nên nó biến ${M.exp2(3)} trở lại thành 3.</p>
      <div class="eq">${tex(String.raw`2^3 = 8 \iff \log_2 8 = 3`)}</div>
      <p>Hai đường cong là ảnh đối xứng của nhau qua đường nét đứt ${tex.inline("y = x")}: điểm (<i>x</i>, 2<sup><i>x</i></sup>) trên đường này tương ứng với (2<sup><i>x</i></sup>, <i>x</i>) trên đường kia.</p>
      <p>Chương này đi từ các dãy số đến hàm mũ và các mô hình của chúng, rồi qua phép hợp hàm và hàm ngược để đến logarit, các phương trình mà logarit giải được, và đồ thị bán logarit biến dữ liệu mũ thành một đường thẳng. Đây là Unit 2 của AP Precalculus.</p>`,
    cam: cam('open', 17, { az: -10, el: 5, dx: 0.4 }), lit: 'openPair', look: {}, scene: 'open',
    fig: "2ˣ và log₂ x, đối xứng nhau",
  },
  {
    kicker: '2.1', title: "Dãy số cộng và dãy số nhân", sub: "cộng, hoặc nhân",
    body: `
      <p class="lede">Một <b>dãy số</b> là hàm số có đầu vào là các số nguyên <i>n</i>. Trong dãy <b>cấp số cộng</b>, mỗi số hạng cộng thêm cùng một <b>công sai</b> <i>d</i>; trong dãy <b>cấp số nhân</b>, mỗi số hạng nhân với cùng một <b>công bội</b> <i>r</i>.</p>
      <div class="eq">${tex(String.raw`a_n = a_0 + dn \qquad\qquad g_n = g_0\, r^n`)}</div>
      <p>Các chấm xanh lam là ${tex.inline(`a_n = ${M.A0} + ${M.D}n`)} và các chấm đỏ là ${tex.inline(`g_n = ${M.G0}(${M.R})^n`)}. Cả hai bắt đầu từ ${M.A0}. Dãy cộng tăng ${M.D} sau mỗi bước; dãy nhân mỗi lần tăng nhiều hơn, và đến <i>n</i> = ${M.NSEQ} thì nó đã dẫn trước.</p>
      <table class="data">
        ${tr("<i>n</i>", [...Array(M.NSEQ + 1).keys()], n => n)}
        ${tr("<i>a<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => M.arith(n))}
        ${tr("<i>g<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => g(M.geom(n), 2))}
      </table>
      <p>Bất kì số hạng đã biết nào cũng có thể làm điểm xuất phát: ${tex.inline("a_n = a_k + d(n - k)")} và ${tex.inline("g_n = g_k\\, r^{\\,n-k}")}. <b>Ví dụ.</b> Nếu ${tex.inline(`a_${k2} = ${M.arith(k2)}`)} và ${tex.inline(`a_${k5} = ${M.arith(k5)}`)}, công sai là ${tex.inline(String.raw`d = \frac{${M.arith(k5)} - ${M.arith(k2)}}{${k5} - ${k2}} = ${M.D}`)}. Nếu ${tex.inline(`g_${j1} = ${M.geom(j1)}`)} và ${tex.inline(`g_${j4} = ${g(M.geom(j4))}`)}, thì ${tex.inline(`r^${j4 - j1} = ${g(M.geom(j4) / M.geom(j1))}`)}, nên <i>r</i> = ${M.R}.</p>
      <p>Hai quy luật này, với mọi đầu vào thực thay vì chỉ các bước nguyên, chính là hàm tuyến tính và hàm mũ.</p>`,
    cam: cam('seq', 14.5, { az: -8 }), lit: 'seqStep', look: {}, scene: 'seq',
    fig: "Cộng 3, hoặc nhân với 1.5",
  },
  {
    kicker: '2.2', title: "Thay đổi tuyến tính và thay đổi mũ", sub: "bước đầu vào bằng nhau, cho hiệu bằng nhau hoặc tỉ số bằng nhau ở đầu ra",
    body: `
      <p class="lede">Trên các khoảng đầu vào có độ dài bằng nhau, hàm <b>tuyến tính</b> thay đổi một <b>hiệu</b> bằng nhau; hàm <b>mũ</b> thay đổi một <b>tỉ số</b> bằng nhau. Thay đổi tuyến tính mang tính cộng, thay đổi mũ mang tính nhân.</p>
      <p>Trượt cửa sổ [<i>x</i>, <i>x</i> + ${M.DX}] dọc theo cả hai đường cong. Trên ${tex.inline(`f(x) = ${M.A0} + ${M.D}x`)}, độ tăng luôn là ${M.D}. Trên ${tex.inline(`g(x) = ${M.G0}(${M.R})^x`)}, độ tăng ngày càng lớn, nhưng tỉ số giữa hai độ cao luôn là ${M.R}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} f(x + 1) - f(x) = ${M.D} \\ \frac{g(x + 1)}{g(x)} = ${M.R} \end{gathered}`)}</div>
      <p>Các dạng này nói cùng một điều. ${tex.inline("f(x) = b + mx")} bắt đầu từ <i>b</i> và cộng <i>m</i> cho mỗi đơn vị; ${tex.inline("g(x) = a r^x")} bắt đầu từ <i>a</i> và nhân với <i>r</i> cho mỗi đơn vị. Cấp số cộng là các hàm tuyến tính trên tập số nguyên, còn cấp số nhân là các hàm mũ trên tập số nguyên.</p>
      <p>Trên một khoảng có độ dài 2, hàm tuyến tính cộng thêm ${2 * M.D}, gấp đôi ${M.D}, còn hàm mũ nhân với ${tex.inline(`${M.R}^2 = ${g(M.R ** 2)}`)}. Cho hai điểm, một mô hình tuyến tính là ${tex.inline('f(x) = y_i + m(x - x_i)')} và một mô hình mũ là ${tex.inline("g(x) = y_i\\, r^{\\,x - x_i}")}.</p>`,
    cam: cam('lin', 14.5, { az: 8 }), lit: 'linWin', look: {}, scene: 'lin',
    fig: "Hiệu là 3, tỉ số là 1.5",
  },
  {
    kicker: '2.3', title: "Hàm mũ", sub: "a·bˣ, và b quyết định điều gì",
    body: `
      <p class="lede">Một <b>hàm mũ</b> có dạng ${tex.inline("f(x) = a b^x")} với giá trị ban đầu <i>a</i> ≠ 0 và cơ số <i>b</i> &gt; 0, <i>b</i> ≠ 1. Đồ thị của nó đi qua (0, <i>a</i>).</p>
      <p>Đường cong đỏ là ${tex.inline("y = b^x")} khi <i>b</i> quét từ 2 xuống qua 1 đến ${tex.inline(String.raw`\tfrac{1}{2}`)} rồi quay lại. Với <i>a</i> &gt; 0:</p>
      <ul class="rules">
        <li><i>b</i> &gt; 1: <b>tăng trưởng mũ</b>, luôn đồng biến; ${tex.inline(String.raw`f(x) \to \infty`)} khi ${tex.inline(String.raw`x \to \infty`)} và ${tex.inline(String.raw`f(x) \to 0`)} khi ${tex.inline(String.raw`x \to -\infty`)}.</li>
        <li>0 &lt; <i>b</i> &lt; 1: <b>suy giảm mũ</b>, luôn nghịch biến; hành vi ở hai đầu đảo ngược.</li>
        <li>Tập xác định: mọi số thực. Tập giá trị: <i>y</i> &gt; 0. Đường thẳng <i>y</i> = 0 là tiệm cận ngang.</li>
        <li>Luôn lõm lên, không có cực trị và không có điểm uốn.</li>
      </ul>
      <p>Tại <i>b</i> = 1, đường cong là đường thẳng nằm ngang <i>y</i> = 1, đó là lí do 1 bị loại khỏi các cơ số. Nếu <i>a</i> &lt; 0 thì đồ thị lật xuống dưới trục hoành và độ lõm của nó đảo chiều.</p>
      <p><b>Ví dụ.</b> ${tex.inline(`f(x) = ${M.EX3.a}\\left(\\tfrac{1}{2}\\right)^x`)} bắt đầu từ ${M.EX3.a} và giảm một nửa sau mỗi đơn vị: ${tex.inline(`f(${M.EX3.x}) = ${M.EX3.a} \\cdot \\tfrac{1}{4} = ${g(M.EX3.a * M.EX3.b ** M.EX3.x)}`)}. Khi <i>x</i> tăng, nó tiến gần 0 nhưng không bao giờ chạm tới.</p>`,
    cam: cam('exp', 14, { az: -8 }), lit: 'expLive', look: {}, scene: 'exp',
    fig: "bˣ khi b đi qua 1",
  },
  {
    kicker: '2.4', title: "Biến đổi hàm mũ", sub: "một phép tịnh tiến cũng là một phép co giãn",
    body: `
      <p class="lede">Các quy tắc về lũy thừa viết lại một hàm mũ thành các dạng tương đương, và mỗi dạng cho thấy một điều khác nhau về đồ thị.</p>
      <table class="data">
        <tr><th>tích</th><td>${tex.inline("b^m b^n = b^{m+n}")}</td></tr>
        <tr><th>lũy thừa của lũy thừa</th><td>${tex.inline("(b^m)^n = b^{mn}")}</td></tr>
        <tr><th>số mũ âm</th><td>${tex.inline(String.raw`b^{-n} = \dfrac{1}{b^n}`)}</td></tr>
        <tr><th>số mũ hữu tỉ</th><td>${tex.inline(String.raw`b^{1/k} = \sqrt[k]{b}`)}</td></tr>
      </table>
      <p>Theo quy tắc nhân, ${tex.inline("2^{x+k} = 2^k \\cdot 2^x")}. Vì vậy tịnh tiến ${tex.inline("y = 2^x")} sang trái <i>k</i> đơn vị (xanh lam) cho đúng cùng một đường cong với việc giãn nó theo chiều dọc với hệ số ${tex.inline('2^k')} (đỏ). Hình cho <i>k</i> chạy từ 0 đến 2: điểm (${M.X4}, ${2 ** M.X4}) trượt sang trái đến (${M.X4} − <i>k</i>, ${2 ** M.X4}) và đi lên đến (${M.X4}, ${tex.inline('2^{1+k}')}), và cả hai rơi vào đường cong đỏ.</p>
      <div class="eq">${tex(String.raw`2^{x+${M.SHIFT4}} = 2^${M.SHIFT4} \cdot 2^x = ${2 ** M.SHIFT4} \cdot 2^x`)}</div>
      <p>Một phép tịnh tiến ngang của hàm mũ luôn là một phép giãn dọc. Các quy tắc khác còn cho nhiều hơn: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^x = 2^{-x}`)} là ảnh đối xứng của ${tex.inline('2^x')} qua trục <i>y</i>, và ${tex.inline("8^{x/3} = (8^{1/3})^x = 2^x")}. Mọi hàm mũ đều có thể viết với bất kì cơ số dương nào khác 1, kể cả cơ số tự nhiên <i>e</i> ≈ ${f(Math.E, 4)}.</p>`,
    cam: cam('shift', 14, { az: 8 }), lit: 'shiftMoves', look: {}, scene: 'shift',
    fig: "Sang trái k đơn vị, hoặc lên theo hệ số 2ᵏ",
  },
  {
    kicker: '2.5', title: "Mô hình mũ", sub: "phần trăm thay đổi không đổi",
    body: `
      <p class="lede">Một mô hình mũ phù hợp với một đại lượng thay đổi theo cùng một <b>tỉ lệ</b> trong những khoảng thời gian bằng nhau: một quần thể, một khoản đầu tư, một mẫu phóng xạ.</p>
      <p>Carbon-14 có <b>chu kì bán rã</b> ${M.HALF.toLocaleString('en-US')} năm: cứ sau ${M.HALF.toLocaleString('en-US')} năm, một nửa lượng còn lại bị phân rã. Với <i>t</i> tính bằng năm, phần trăm còn lại là</p>
      <div class="eq">${tex(String.raw`C(t) = ${M.C0}\left(\tfrac{1}{2}\right)^{t/${M.HALF}}`)}</div>
      <p>Viết lại theo từng đơn vị cho thừa số mỗi năm: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^{1/${M.HALF}} \approx ${f(0.5 ** (1 / M.HALF), 6)}`)}. Một mẫu còn ${M.LEFT5}% có tuổi khoảng ${Math.round(M.AGE5).toLocaleString('en-US')} năm, nằm giữa một và hai chu kì bán rã (2.13 chỉ cách giải tìm <i>t</i>).</p>
      <p>Các dạng khác đến từ ngữ cảnh:</p>
      <ul class="rules">
        <li><b>Tỉ lệ phần trăm</b> <i>r</i>: ${tex.inline("f(t) = a(1 + r)^t")} (tăng trưởng) hoặc ${tex.inline("a(1 - r)^t")} (suy giảm).</li>
        <li><b>Lãi kép</b> <i>n</i> lần một năm: $${M.P5.toLocaleString('en-US')} với lãi ${M.RATE5 * 100}% mỗi tháng trong ${M.YRS5} năm là ${tex.inline(String.raw`${M.P5}\left(1 + \tfrac{${M.RATE5}}{${M.NPER5}}\right)^{${M.NPER5 * M.YRS5}} \approx ${f(M.MONTHLY5)}`)}; nếu ghép lãi liên tục thì ${tex.inline(String.raw`${M.P5}e^{${M.RATE5}(${M.YRS5})} \approx ${f(M.CONT5)}`)}.</li>
        <li><b>Hai điểm</b> xác định một mô hình ${tex.inline("y = y_i\\, b^{\\,x - x_i}")}. Một thị trấn giả định có ${M.TWO5[0][1].toLocaleString('en-US')} người đạt ${M.TWO5[1][1].toLocaleString('en-US')} sau ${M.TWO5[1][0]} năm thì có ${tex.inline(String.raw`b = \left(\tfrac{${M.TWO5[1][1]}}{${M.TWO5[0][1]}}\right)^{1/${M.TWO5[1][0]}} \approx ${f(M.B5, 4)}`)}: tăng ${f((M.B5 - 1) * 100)}% mỗi năm.</li>
        <li><b>Dữ liệu</b>: hồi quy mũ trên máy tính tìm các giá trị <i>a</i> và <i>b</i> khớp nhất với biểu đồ phân tán.</li>
      </ul>
      <p>Một mô hình chỉ tốt bằng các giả định của nó: nó có thể không còn khớp ngoài vùng dữ liệu, hoặc khi chạm tới một giới hạn thực (thức ăn, không gian).</p>`,
    cam: cam('decay', 17, { az: -8 }), lit: 'decayHalves', look: {}, scene: 'decay',
    fig: "Carbon-14, giảm một nửa sau mỗi 5730 năm",
  },
  {
    kicker: '2.6', title: "Chọn mô hình: phần dư", sub: "điều mô hình bỏ sót",
    body: `
      <p class="lede">Một <b>phần dư</b> là giá trị thực trừ đi giá trị mà mô hình dự đoán. Một mô hình là phù hợp khi <b>biểu đồ phần dư</b> của nó không có quy luật.</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>Các số liệu là giả định: một mẻ nuôi cấy vi khuẩn được đếm mỗi giờ. Hai mô hình được khớp với chúng, đường thẳng bình phương nhỏ nhất ${tex.inline(`\\hat y = ${f(L.a)} + ${f(L.b)}x`)} (xanh lam) và hàm mũ ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)} (đỏ).</p>
      <table class="data">
        ${tr('hour', M.HOURS, x => x)}
        ${tr('count', M.COUNTS, y => y)}
        ${tr("phần dư tuyến tính", M.RES_LIN, r => f(r, 0))}
        ${tr("phần dư hàm mũ", M.RES_EXP, r => f(r, 0))}
      </table>
      <p>Phần dư của đường thẳng dương, rồi âm, rồi lại dương: hình chữ U, dấu hiệu của độ cong mà đường thẳng không theo được. Phần dư của hàm mũ phân tán trên và dưới 0 mà không có quy luật, nên mô hình mũ là lựa chọn tốt hơn.</p>
      <p>Dấu đọc được ngay: phần dư dương nghĩa là mô hình <b>dự đoán thấp hơn</b> thực tế ở đó, phần dư âm nghĩa là nó <b>dự đoán cao hơn</b>. Tại giờ 3, đường thẳng dự đoán ${f(M.linHat(3), 0)} trong khi giá trị thực là ${M.COUNTS[3]}, dự đoán cao hơn ${f(-M.RES_LIN[3], 0)}.</p>`,
    cam: cam('resid', 16.5, { az: 6, dy: 0.7 }), lit: 'residPlotExp', look: {}, scene: 'resid',
    fig: "Hai mô hình, hai biểu đồ phần dư",
  },
  {
    kicker: '2.7', title: "Hợp của các hàm số", sub: "đầu ra của hàm này là đầu vào của hàm kia",
    body: `
      <p class="lede"><b>Hàm hợp</b> ${tex.inline('f(g(x))')}, còn viết là ${tex.inline(String.raw`(f \circ g)(x)`)}, áp dụng <i>g</i> trước rồi áp dụng <i>f</i> cho kết quả.</p>
      <p>Ở đây ${tex.inline("g(x) = x - 1")} và ${tex.inline("f(x) = 2^x")}. Hãy theo các chấm đi xuống: <i>x</i> trên đường trên cùng, rồi <i>g</i>(<i>x</i>), bớt đi một, rồi 2 mũ lên số đó.</p>
      <div class="eq">${tex(String.raw`x = ${M.X7} \;\xrightarrow{\;g\;}\; ${M.g7(M.X7)} \;\xrightarrow{\;f\;}\; 2^{${M.g7(M.X7)}} = ${M.f7(M.g7(M.X7))}`)}</div>
      <p>Vậy ${tex.inline("f(g(x)) = 2^{x-1}")}. Thứ tự ngược lại là một hàm khác: ${tex.inline("g(f(x)) = 2^x - 1")}, và ${tex.inline(`g(f(${M.X7})) = ${M.g7(M.f7(M.X7))}`)}, không phải ${M.f7(M.g7(M.X7))}. Nói chung ${tex.inline(String.raw`f(g(x)) \ne g(f(x))`)}.</p>
      <ul class="rules">
        <li>Tập xác định của ${tex.inline('f(g(x))')} gồm các đầu vào của <i>g</i> mà đầu ra nằm trong tập xác định của <i>f</i>.</li>
        <li><b>Hàm đồng nhất</b> ${tex.inline("I(x) = x")} không thay đổi gì: ${tex.inline('f(I(x)) = I(f(x)) = f(x)')}.</li>
        <li>Các phép biến đổi là hàm hợp: ${tex.inline('f(x - 1)')} hợp <i>f</i> với một phép tịnh tiến cộng vào đầu vào, ${tex.inline('3f(x)')} hợp phép nhân với 3 sau <i>f</i>.</li>
        <li><b>Phân tích</b> một hàm là tìm các thành phần để hợp lại: ${tex.inline("h(x) = (x^2 + 1)^3")} là ${tex.inline('f(g(x))')} với ${tex.inline("g(x) = x^2 + 1")} và ${tex.inline("f(x) = x^3")}.</li>
      </ul>
      <p>Hàm hợp cũng có thể đọc từ bảng hoặc đồ thị: tìm <i>g</i>(<i>x</i>), rồi tra giá trị đó như một đầu vào của <i>f</i>.</p>`,
    cam: cam('comp', 16, { az: -6, dx: -0.2 }), lit: 'compF', look: {}, scene: 'comp',
    fig: "x, rồi x − 1, rồi 2 mũ lên số đó",
  },
  {
    kicker: '2.8', title: "Hàm ngược", sub: "hoàn tác một hàm số",
    body: `
      <p class="lede">Hàm <b>ngược</b> ${tex.inline('f^{-1}')} của một hàm số đảo ngược nó: nếu ${tex.inline("f(a) = b")} thì ${tex.inline("f^{-1}(b) = a")}, và ${tex.inline("f^{-1}(f(x)) = f(f^{-1}(x)) = x")}.</p>
      <p>Đổi chỗ đầu vào và đầu ra làm đồ thị đối xứng qua ${tex.inline("y = x")}: điểm (<i>a</i>, <i>b</i>) trên <i>f</i> trở thành (<i>b</i>, <i>a</i>) trên ${tex.inline('f^{-1}')}. Tập xác định của <i>f</i> trở thành tập giá trị của ${tex.inline('f^{-1}')}, và tập giá trị của nó thành tập xác định.</p>
      <p>Hàm ngược chỉ tồn tại nếu <i>f</i> là <b>đơn ánh</b>: mỗi đầu ra chỉ đến từ một đầu vào. Đường thẳng xanh lam ${tex.inline("y = c")} cắt toàn bộ parabol ${tex.inline("y = x^2")} tại hai điểm, ${tex.inline(String.raw`x = \pm\sqrt{c}`)}, nên ${tex.inline('x^2')} không có hàm ngược trên toàn bộ tập số thực. <b>Thu hẹp tập xác định</b> về <i>x</i> ≥ 0 giữ lại nửa mà ở đó nó là đơn ánh, và ở đó hàm ngược là ${tex.inline(String.raw`f^{-1}(x) = \sqrt{x}`)} (đỏ).</p>
      <p><b>Tìm hàm ngược.</b> Viết ${tex.inline(`y = ${M.LIN8.m}x - ${-M.LIN8.b}`)}, đổi chỗ <i>x</i> và <i>y</i>, rồi giải tìm <i>y</i>:</p>
      <div class="eq">${tex(String.raw`x = ${M.LIN8.m}y - ${-M.LIN8.b} \implies f^{-1}(x) = \frac{x + ${-M.LIN8.b}}{${M.LIN8.m}}`)}</div>
      <p>Kiểm tra: ${tex.inline(`f(${M.LIN8.x}) = ${M.LIN8.m * M.LIN8.x + M.LIN8.b}`)} và ${tex.inline(String.raw`f^{-1}(${M.LIN8.m * M.LIN8.x + M.LIN8.b}) = \frac{${M.LIN8.m * M.LIN8.x + M.LIN8.b} + ${-M.LIN8.b}}{${M.LIN8.m}} = ${M.LIN8.x}`)}. Hàm ngược hoàn tác <i>f</i> từng bước theo thứ tự ngược lại: cộng ${-M.LIN8.b}, rồi chia cho ${M.LIN8.m}.</p>`,
    cam: cam('inv', 15, { az: 8 }), lit: 'invMirror', look: {}, scene: 'inv',
    fig: "x² trên x ≥ 0 và ảnh đối xứng √x của nó",
  },
  {
    kicker: '2.9', title: "Biểu thức logarit", sub: "số mũ, được hỏi ngược lại",
    body: `
      <p class="lede"><b>Logarit</b> ${tex.inline(String.raw`\log_b c`)} là số mũ <i>a</i> biến cơ số <i>b</i> thành <i>c</i>, với <i>b</i> &gt; 0, <i>b</i> ≠ 1 và <i>c</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\log_b c = a \iff b^a = c`)}</div>
      <table class="data">
        <tr><th>biểu thức</th>${M.EX9.map(([b, c]) => `<td>${tex.inline(String.raw`\log_{${b}} ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`).join('')}</tr>
        <tr><th>vì</th>${M.EX9.map(([b, c]) => { const a = Math.round(Math.log(c) / Math.log(b)); return `<td>${tex.inline(`${b}^{${a}} = ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`; }).join('')}</tr>
        <tr><th>giá trị</th>${M.EX9.map(([b, c]) => `<td>${g(Math.round(Math.log(c) / Math.log(b)))}</td>`).join('')}</tr>
      </table>
      <p>Hai cơ số có tên riêng: <b>logarit thập phân</b> ${tex.inline(String.raw`\log x`)} có cơ số 10, và <b>logarit tự nhiên</b> ${tex.inline(String.raw`\ln x`)} có cơ số <i>e</i>. Luôn có ${tex.inline(String.raw`\log_b 1 = 0`)} và ${tex.inline(String.raw`\log_b b = 1`)}.</p>
      <p>Hình đặt các giá trị ${tex.inline("c = 10^u")} trên một <b>thang logarit</b> (đỏ), bên dưới các số mũ ${tex.inline(String.raw`u = \log_{10} c`)} của chúng (xanh lam). Những độ dài bằng nhau trên thang là những tỉ số bằng nhau: từ 1 đến 10, từ 10 đến 100 và từ 100 đến 1000 có cùng khoảng cách. Đó là cách thang logarit đặt được các giá trị có độ lớn rất khác nhau lên cùng một đường.</p>
      <p>Ước lượng đến từ các lũy thừa lân cận: ${M.EST9} nằm giữa 10 và 100, nên ${tex.inline(String.raw`\log_{10} ${M.EST9}`)} nằm giữa 1 và 2; nó bằng ${f(Math.log10(M.EST9), 3)}.</p>`,
    cam: cam('scale', 16.5, { az: -6, dx: 0.2 }), lit: 'scaleMark', look: {}, scene: 'scale',
    fig: "Các số mũ trên thang logarit",
  },
  {
    kicker: '2.10', title: "Hàm ngược của hàm mũ", sub: "logarit hoàn tác bˣ",
    body: `
      <p class="lede">${tex.inline("f(x) = b^x")} là đơn ánh, nên nó có hàm ngược, và hàm ngược đó là logarit ${tex.inline(String.raw`f^{-1}(x) = \log_b x`)}.</p>
      <p>Đổi chỗ mọi hàng của bảng giá trị ${tex.inline("y = 2^x")} thì được bảng giá trị ${tex.inline(String.raw`y = \log_2 x`)}. Các chấm đỏ trong hình làm đúng việc đó: mỗi (<i>x</i>, 2<sup><i>x</i></sup>) bay qua ${tex.inline("y = x")} đến (2<sup><i>x</i></sup>, <i>x</i>).</p>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(x))}
        ${tr("2<sup><i>x</i></sup>", M.XS10, x => g(2 ** x))}
      </table>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(2 ** x))}
        ${tr("log<sub>2</sub> <i>x</i>", M.XS10, x => g(x))}
      </table>
      <p>Vậy hai hàm đổi chỗ các đặc điểm của nhau. ${tex.inline('b^x')} có tập xác định là mọi số thực, tập giá trị <i>y</i> &gt; 0 và tiệm cận ngang <i>y</i> = 0; ${tex.inline(String.raw`\log_b x`)} có tập xác định <i>x</i> &gt; 0, tập giá trị là mọi số thực và tiệm cận đứng <i>x</i> = 0. Mỗi hàm hoàn tác hàm kia:</p>
      <div class="eq">${tex(String.raw`\log_b\left(b^x\right) = x \quad\text{for all } x, \qquad b^{\log_b x} = x \quad\text{for } x > 0`)}</div>
      <p>Với cơ số <i>e</i>, ${tex.inline('e^x')} và ${tex.inline(String.raw`\ln x`)} là hai hàm ngược của nhau: ${tex.inline(String.raw`\ln e^{${M.XS10.at(-1)}} = ${M.XS10.at(-1)}`)} và ${tex.inline(String.raw`e^{\ln ${M.EST9}} = ${M.EST9}`)}.</p>`,
    cam: cam('swap', 16, { az: 8, dx: 0.4 }), lit: 'swapPts', look: {}, scene: 'swap',
    fig: "Mỗi hàng của 2ˣ, sau khi đổi chỗ",
  },
  {
    kicker: '2.11', title: "Hàm logarit", sub: "nhân đầu vào, cộng vào đầu ra",
    body: `
      <p class="lede">Một <b>hàm logarit</b> có dạng ${tex.inline(String.raw`f(x) = a \log_b x`)} với <i>a</i> ≠ 0, <i>b</i> &gt; 0 và <i>b</i> ≠ 1. Nó biến thay đổi theo phép nhân thành thay đổi theo phép cộng.</p>
      <p>Trên ${tex.inline(String.raw`y = \log_2 x`)}, mỗi lần đầu vào tăng gấp đôi thì đầu ra tăng thêm 1: bậc thang xanh lam đi từ (1, 0) đến (2, 1), (4, 2), (8, 3), (16, 4). Trên các khoảng đầu vào có cùng <b>tỉ số</b>, đầu ra thay đổi cùng một <b>hiệu</b>: đúng ngược lại với hàm mũ.</p>
      <table class="data">
        ${tr("<i>x</i>", M.DOUBLES, x => x)}
        ${tr("log<sub>2</sub> <i>x</i>", M.DOUBLES, x => Math.log2(x))}
      </table>
      <p>Với <i>a</i> &gt; 0 và <i>b</i> &gt; 1:</p>
      <ul class="rules">
        <li>Tập xác định <i>x</i> &gt; 0, tập giá trị là mọi số thực; giao điểm với trục <i>x</i> là (1, 0).</li>
        <li>Trục <i>y</i> là tiệm cận đứng: ${tex.inline(String.raw`\log_b x \to -\infty`)} khi ${tex.inline(String.raw`x \to 0^+`)}.</li>
        <li>Luôn đồng biến và luôn lõm xuống; ${tex.inline(String.raw`\log_b x \to \infty`)} khi ${tex.inline(String.raw`x \to \infty`)}, nhưng chậm hơn bất kì lũy thừa dương nào của <i>x</i>.</li>
        <li>Không có cực trị và không có điểm uốn. Với 0 &lt; <i>b</i> &lt; 1 nó luôn nghịch biến (và lõm lên).</li>
      </ul>
      <p>Sự chậm chạp của nó là một đặc điểm: đầu ra tăng 1 mỗi khi đầu vào tăng gấp đôi, nên ${tex.inline(String.raw`\log_2 x`)} chỉ đạt 10 tại <i>x</i> = ${2 ** 10}.</p>`,
    cam: cam('log', 17.5, { az: -8, dx: 0.2 }), lit: 'logSteps', look: {}, scene: 'log',
    fig: "Nhân đôi x, cộng 1 vào y",
  },
  {
    kicker: '2.12', title: "Biến đổi logarit", sub: "một phép giãn là một phép tịnh tiến",
    body: `
      <p class="lede">Mỗi quy tắc về lũy thừa đều có một quy tắc logarit song sinh, vì logarit là một số mũ.</p>
      <table class="data">
        <tr><th>tích</th><td>${tex.inline(String.raw`\log_b(xy) = \log_b x + \log_b y`)}</td></tr>
        <tr><th>thương</th><td>${tex.inline(String.raw`\log_b \dfrac{x}{y} = \log_b x - \log_b y`)}</td></tr>
        <tr><th>lũy thừa</th><td>${tex.inline(String.raw`\log_b x^n = n \log_b x`)}</td></tr>
        <tr><th>đổi cơ số</th><td>${tex.inline(String.raw`\log_b x = \dfrac{\log_a x}{\log_a b}`)}</td></tr>
      </table>
      <p>Theo quy tắc về tích, ${tex.inline(String.raw`\log_2(kx) = \log_2 k + \log_2 x`)}. Ép ${tex.inline(String.raw`y = \log_2 x`)} về phía trục <i>y</i> với hệ số 1/<i>k</i> (xanh lam) cho cùng một đường cong với việc nâng nó lên ${tex.inline(String.raw`\log_2 k`)} (đỏ). Khi <i>k</i> chạy từ 1 đến 4, điểm (${M.X12}, 1) di chuyển vào đến (${M.X12}/<i>k</i>, 1) và lên đến (${M.X12}, 1 + ${tex.inline(String.raw`\log_2 k`)}), cả hai nằm trên đường cong đỏ.</p>
      <p>Vậy một phép giãn ngang của logarit là một phép tịnh tiến dọc, song sinh với 2.4. Quy tắc lũy thừa làm cho ${tex.inline(String.raw`\log_b x^n`)} là một phép giãn dọc với hệ số <i>n</i>, và ${tex.inline(String.raw`\log_b \tfrac{1}{x} = -\log_b x`)} là phép đối xứng qua trục <i>x</i>.</p>
      <p><b>Ví dụ.</b> ${tex.inline(String.raw`\log_2 ${M.EX12.a * M.EX12.b} = \log_2 ${M.EX12.a} + \log_2 ${M.EX12.b} \approx 3 + ${f(Math.log2(M.EX12.b), 4)} = ${f(Math.log2(M.EX12.a * M.EX12.b), 4)}`)}; ${tex.inline(String.raw`\log_2 ${M.EX12.q[0]} - \log_2 ${M.EX12.q[1]} = \log_2 ${M.EX12.q[0] / M.EX12.q[1]} = ${Math.log2(M.EX12.q[0] / M.EX12.q[1])}`)}; và theo đổi cơ số, ${tex.inline(String.raw`\log_${M.EX12.cb[0]} ${M.EX12.cb[1]} = \dfrac{\ln ${M.EX12.cb[1]}}{\ln ${M.EX12.cb[0]}} \approx ${f(ln(M.EX12.cb[1]) / ln(M.EX12.cb[0]), 4)}`)}. Mọi hàm logarit đều là một bội số không đổi của ${tex.inline(String.raw`\ln x`)}.</p>`,
    cam: cam('lshift', 14, { az: 8 }), lit: 'lshiftMoves', look: {}, scene: 'lshift',
    fig: "Vào theo 1/k, hoặc lên log₂ k",
  },
  {
    kicker: '2.13', title: "Phương trình và bất phương trình mũ và logarit", sub: "hoàn tác, rồi kiểm tra",
    body: `
      <p class="lede">Để giải một phương trình mũ, hãy tách riêng lũy thừa rồi lấy logarit; để giải một phương trình logarit, hãy tách riêng logarit rồi lấy lũy thừa. Hàm ngược hoàn tác hàm số.</p>
      <p>Hình giải ${tex.inline(`${M.A13} \\cdot 2^x = c`)} cho mọi mức <i>c</i> cùng lúc: đường cong cắt đường thẳng xanh lam tại ${tex.inline(String.raw`x = \log_2 \tfrac{c}{3}`)}. Tại ${tex.inline(`c = ${M.LEVEL13}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.A13} \cdot 2^x &= ${M.LEVEL13} \\ 2^x &= ${M.LEVEL13 / M.A13} \\ x &= \log_2 ${M.LEVEL13 / M.A13} = ${M.solve13(M.LEVEL13)} \end{aligned}`)}</div>
      <p><b>Bất phương trình</b> ${tex.inline(`${M.A13} \\cdot 2^x > ${M.LEVEL13}`)} chỉ cần chiều: ${tex.inline('2^x')} đồng biến, nên nó đúng với <i>x</i> &gt; ${M.solve13(M.LEVEL13)}, đoạn đỏ của trục. Một hàm nghịch biến (cơ số giữa 0 và 1) làm đổi chiều bất phương trình.</p>
      <p><b>Với cơ số <i>e</i>.</b> ${tex.inline(`${M.EX13.a}e^{${M.EX13.k}t} = ${M.EX13.y}`)} cho ${tex.inline(`e^{${M.EX13.k}t} = ${M.EX13.y / M.EX13.a}`)}, nên ${tex.inline(String.raw`t = \frac{\ln ${M.EX13.y / M.EX13.a}}{${M.EX13.k}} \approx ${f(ln(M.EX13.y / M.EX13.a) / M.EX13.k, 3)}`)}.</p>
      <p><b>Một phương trình logarit.</b> ${tex.inline(String.raw`\log_2 x + \log_2(x - 2) = 3`)} gộp thành ${tex.inline(String.raw`\log_2\big(x(x - 2)\big) = 3`)}, nên ${tex.inline("x^2 - 2x = 8")} và <i>x</i> = 4 hoặc <i>x</i> = −2. Nhưng −2 nằm ngoài tập xác định của ${tex.inline(String.raw`\log_2 x`)}: nó là nghiệm <b>ngoại lai</b>. Nghiệm duy nhất là <i>x</i> = 4. Luôn kiểm tra nghiệm trong phương trình ban đầu.</p>
      <p>Cùng các bước đó tìm hàm ngược: ${tex.inline(`y = ${M.A13} \\cdot 2^x`)} có ${tex.inline(String.raw`f^{-1}(x) = \log_2 \tfrac{x}{3}`)}.</p>`,
    cam: cam('solve', 14.5, { az: -8 }), lit: 'solveRoot', look: {}, scene: 'solve',
    fig: "Nơi 3 · 2ˣ gặp một mức",
  },
  {
    kicker: '2.14', title: "Mô hình logarit", sub: "tăng nhanh lúc đầu, rồi chậm dần",
    body: `
      <p class="lede">Một mô hình logarit ${tex.inline(String.raw`y = a + b\ln x`)} phù hợp với một đại lượng lúc đầu tăng nhanh rồi ngày càng chậm, hoặc một đại lượng mà những <b>tỉ số</b> bằng nhau của đầu vào cho những <b>hiệu</b> bằng nhau của đầu ra.</p>
      <p>Dữ liệu là giả định: tốc độ gõ phím của một người, tính bằng từ mỗi phút, sau mỗi tuần luyện tập. Hồi quy logarit cho</p>
      <div class="eq">${tex(String.raw`\hat y = ${f(M.LOG14.a)} + ${f(M.LOG14.b)}\ln x`)}</div>
      <p>Mỗi lần số tuần tăng gấp đôi thì cộng thêm ${tex.inline(String.raw`${f(M.LOG14.b)} \ln 2 \approx ${f(M.LOG14.b * ln(2))}`)} từ mỗi phút: từ tuần 1 đến tuần 2 cũng nhiều như từ tuần 4 đến tuần 8. Dự đoán ở tuần 10 là ${tex.inline(`\\hat y \\approx ${f(M.logHat(10), 1)}`)}, một phép <b>ngoại suy</b> vượt ra ngoài dữ liệu, nên đáng tin hơn là kém.</p>
      <p>Thang logarit đo nhiều đại lượng thực tế, vì các giá trị trải qua nhiều lũy thừa của 10:</p>
      <ul class="rules">
        <li><b>Mức âm thanh</b> tính bằng đêxiben: ${tex.inline(String.raw`L = 10 \log_{10} \tfrac{I}{I_0}`)}. Cường độ tăng gấp đôi thì tăng ${tex.inline(String.raw`10\log_{10} 2 \approx ${f(M.DB14)}`)} dB; nhân cường độ với 10 thì tăng 10 dB.</li>
        <li><b>Độ axit</b>: ${tex.inline(String.raw`\text{pH} = -\log_{10}[\text{H}^+]`)}. Một dung dịch có ${tex.inline("[\\text{H}^+] = 10^{-3}")} thì pH bằng 3; nồng độ tăng gấp mười lần làm pH giảm 1.</li>
      </ul>
      <p>Mô hình logarit và mô hình mũ là ngược nhau: nếu <i>y</i> tăng theo hàm mũ của <i>x</i>, thì <i>x</i> tăng theo hàm logarit của <i>y</i>.</p>`,
    cam: cam('lmodel', 15.5, { az: 8 }), lit: 'lmFit', look: {}, scene: 'lmodel',
    fig: "Tốc độ gõ phím theo số tuần luyện tập",
  },
  {
    kicker: '2.15', title: "Đồ thị bán logarit", sub: "dữ liệu mũ, được làm thẳng",
    body: `
      <p class="lede">Một <b>đồ thị bán logarit</b> giữ trục <i>x</i> tuyến tính và đặt <i>y</i> trên thang logarit. Trên đó, dữ liệu mũ nằm trên một đường thẳng.</p>
      <p>Lấy logarit của mô hình mũ ${tex.inline("y = a b^x")}:</p>
      <div class="eq">${tex(String.raw`\log_{10} y = \log_{10} a + x \log_{10} b`)}</div>
      <p>Đó là một đường thẳng trong ${tex.inline(String.raw`\log_{10} y`)}, với hệ số góc ${tex.inline(String.raw`\log_{10} b`)} và tung độ gốc ${tex.inline(String.raw`\log_{10} a`)}. Bất kì cơ số <i>n</i> &gt; 1 nào cũng cho kết quả tương tự.</p>
      <p>Số lượng vi khuẩn ở 2.6 (giả định) cong lên trên giấy thường và thẳng hàng trên giấy bán logarit. Đường thẳng khớp nhất của chúng là ${tex.inline(String.raw`\log_{10}\hat y = ${f(X.la, 4)} + ${f(X.lb, 4)}x`)}, nên</p>
      <div class="eq">${tex(String.raw`\begin{aligned} a &= 10^{${f(X.la, 4)}} \approx ${f(X.a)} \\ b &= 10^{${f(X.lb, 4)}} \approx ${f(X.b, 3)} \end{aligned}`)}</div>
      <p>Mô hình là ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)}: mỗi giờ có thêm khoảng ${f((X.b - 1) * 100, 0)}% vi khuẩn.</p>
      <p>Đồ thị bán logarit vừa là phép kiểm tra vừa là công cụ: dữ liệu thẳng hàng là dữ liệu mũ; dữ liệu vẫn cong thì không phải, và cần một mô hình khác.</p>`,
    cam: cam('semi', 18, { az: -6 }), lit: 'semiLine', look: {}, scene: 'semi',
    fig: "Cùng số liệu trên hai loại giấy",
  },
];

const s = (st, key) => M.clk(st, key);
export const PLATES = {
  // opener
  openExp: { text: "y = 2ˣ: dương với mọi x, bằng 1 tại x = 0, và gấp đôi sau mỗi bước 1 đơn vị sang phải.", facts: () => [['2⁻²', g(M.exp2(-2))], ['2³', `${M.exp2(3)}`]] },
  openLog: { text: "y = log₂ x, lũy thừa của 2 cho ra x. Chỉ xác định khi x > 0; nó đi qua (1, 0) và (2, 1).", facts: () => [["log₂ 8", `${Math.log2(8)}`], ["log₂ 1", '0']] },
  openMirror: { text: "Phép đối xứng qua y = x đổi chỗ tọa độ của mọi điểm, nên nó biến đồ thị của một hàm số thành đồ thị của hàm ngược của nó.", facts: () => [["(a, b)", "→ (b, a)"]] },
  openPair: { text: "Một điểm trên y = 2ˣ và ảnh đối xứng của nó trên y = log₂ x. Đoạn nối màu xám cắt y = x theo góc vuông.", facts: st => { const u = M.open(s(st, 'open')); return [["trên 2ˣ", `(${g(u, 2)}, ${g(M.exp2(u), 2)})`], ["trên log₂ x", `(${g(M.exp2(u), 2)}, ${g(u, 2)})`]]; } },
  // 2.1
  seqArith: { text: `Một cấp số cộng: bắt đầu từ ${M.A0}, cộng ${M.D}. Các chấm của nó nằm trên một đường thẳng.`, facts: () => [['a₀', `${M.A0}`], ['d', `${M.D}`], ['a₆', `${M.arith(M.NSEQ)}`]] },
  seqGeom: { text: `Một cấp số nhân: bắt đầu từ ${M.G0}, nhân với ${M.R}. Mỗi độ tăng gấp ${M.R} lần độ tăng trước.`, facts: () => [['g₀', `${M.G0}`], ['r', `${M.R}`], ['g₆', g(M.geom(M.NSEQ), 2)]] },
  seqStep: { text: "Một bước từ n đến n + 1. Độ tăng xanh lam luôn như nhau; độ tăng đỏ lớn dần, nhưng luôn theo cùng một thừa số.", facts: st => { const { k } = M.seqStep(s(st, 'seq')); return [['n', `${k} → ${k + 1}`], ['a', `+${M.arith(k + 1) - M.arith(k)}`], ['g', `${g(M.geom(k), 3)} → ${g(M.geom(k + 1), 3)}`]]; } },
  // 2.2
  linLine: { text: `f(x) = ${M.A0} + ${M.D}x: tốc độ thay đổi không đổi, ${M.D} cho mỗi đơn vị.`, facts: () => [['slope', `${M.D}`], ['f(0)', `${M.A0}`]] },
  linExp: { text: `g(x) = ${M.G0} · ${M.R}ˣ: tỉ số không đổi, ×${M.R} cho mỗi đơn vị. Tốc độ thay đổi của nó cứ tăng mãi.`, facts: () => [["tỉ số cho mỗi đơn vị", `${M.R}`], ['g(0)', `${M.G0}`]] },
  linWin: { text: "Một khoảng rộng 1, đang trượt. Dù ở đâu, đường thẳng tăng cùng một lượng còn hàm mũ tăng theo cùng một thừa số.", facts: st => { const x = M.win(s(st, 'lin')); return [["thay đổi của f", `+${f(M.lin(x + 1) - M.lin(x))}`], ["thay đổi của g", `+${f(M.expo(x + 1) - M.expo(x))}`], ["tỉ số của g", f(M.expo(x + 1) / M.expo(x))]]; } },
  // 2.3
  expGhosts: { text: "y = 2ˣ và y = (1/2)ˣ = 2⁻ˣ: tăng trưởng và suy giảm, mỗi hàm là ảnh đối xứng của hàm kia qua trục y.", facts: () => [["2ˣ tại x = 3", '8'], ["(1/2)ˣ tại x = 3", '0.125']] },
  expLive: { text: "y = bˣ khi b thay đổi. Trên 1 thì nó tăng, dưới 1 thì nó giảm, và đúng bằng 1 thì nó là hằng số 1.", facts: st => { const b = M.b3(s(st, 'exp')); return [['b', f(b)], ['kind', b > 1.005 ? 'growth' : b < 0.995 ? 'decay' : 'constant']]; } },
  expIntercept: { text: "Mọi bˣ đều bằng 1 tại x = 0, vì b⁰ = 1. Với a · bˣ thì tung độ gốc là a.", facts: () => [['b⁰', '1']] },
  // 2.4
  shiftBase: { text: "y = 2ˣ đi qua điểm (1, 2).", facts: () => [["tại x = 1", `${2 ** M.X4}`]] },
  shiftLive: { text: "y = 2ˣ⁺ᵏ, bằng 2ᵏ · 2ˣ theo quy tắc nhân.", facts: st => { const k = M.k4(s(st, 'shift')); return [['k', f(k)], ['2ᵏ', f(2 ** k)]]; } },
  shiftMoves: { text: "Phép dời xanh lam tịnh tiến sang trái k đơn vị; phép dời đỏ giãn lên theo hệ số 2ᵏ. Cả hai rơi vào cùng một đường cong mới.", facts: st => { const k = M.k4(s(st, 'shift')); return [['left', f(k)], ["lên ×", f(2 ** k)]]; } },
  // 2.5
  decayCurve: { text: `C(t) = ${M.C0}(1/2)^(t/${M.HALF}): phần trăm carbon-14 còn lại sau t năm.`, facts: () => [['C(0)', `${M.C0}%`], ["thừa số mỗi năm", f(0.5 ** (1 / M.HALF), 6)]] },
  decayHalves: { text: `Sau 1, 2 và 3 chu kì bán rã (${M.HALF}, ${2 * M.HALF} và ${3 * M.HALF} năm), còn lại 50%, 25% và 12.5%.`, facts: () => [['half-life', `${M.HALF.toLocaleString('en-US')} yr`]] },
  decayNow: { text: "Một mẫu khi già đi. Đo phần trăm còn lại và giải C(t) tìm t sẽ cho tuổi của nó.", facts: st => { const a = M.age5(s(st, 'decay')); return [['age', `${Math.round(a).toLocaleString('en-US')} yr`], ['left', `${f(M.c14(a), 1)}%`]]; } },
  // 2.6
  residData: { text: "Số liệu giả định về một mẻ nuôi cấy vi khuẩn, đếm mỗi giờ một lần trong sáu giờ.", facts: () => [["giờ 0", `${M.COUNTS[0]}`], ["giờ 6", `${M.COUNTS[6]}`]] },
  residLin: { text: `Đường thẳng bình phương nhỏ nhất ŷ = ${f(L.a)} + ${f(L.b)}x. Nó bỏ sót chỗ uốn của dữ liệu.`, facts: () => [['slope', f(L.b)], ['intercept', f(L.a)]] },
  residExp: { text: `Hồi quy mũ ŷ = ${f(X.a)}(${f(X.b, 3)})ˣ.`, facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  residPlotLin: { text: "Phần dư của đường thẳng: dương ở hai đầu và âm ở giữa. Có quy luật nghĩa là còn mô hình tốt hơn.", facts: () => [["giờ 3", f(M.RES_LIN[3], 1)], ["giờ 6", f(M.RES_LIN[6], 1)]] },
  residPlotExp: { text: "Phần dư của hàm mũ, trên thang mịn hơn mười lần: nhỏ và không có quy luật. Mô hình này là phù hợp.", facts: () => [['largest', f(Math.max(...M.RES_EXP.map(Math.abs)), 1)]] },
  // 2.7
  compX: { text: "Đầu vào, trên đường trên cùng.", facts: st => [['x', f(M.x7(s(st, 'comp')))]] },
  compG: { text: "g(x) = x − 1, áp dụng trước: mọi đầu vào dịch sang trái 1 đơn vị.", facts: st => { const x = M.x7(s(st, 'comp')); return [['g(x)', f(M.g7(x))]]; } },
  compF: { text: "f(u) = 2^u, áp dụng cho đầu ra của g. Cùng nhau, f(g(x)) = 2^(x − 1).", facts: st => { const x = M.x7(s(st, 'comp')); return [['f(g(x))', f(M.f7(M.g7(x)))], ['g(f(x))', f(M.g7(M.f7(x)))]]; } },
  // 2.8
  invF: { text: "f(x) = x² với tập xác định thu hẹp về x ≥ 0: bây giờ mỗi đầu ra chỉ đến từ một đầu vào.", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLeft: { text: "Nửa trái của parabol. Với nó, mỗi độ cao dương đến từ hai đầu vào, x và −x, và không có hàm ngược.", facts: () => [['(−2)²', '4'], ['2²', '4']] },
  invInv: { text: "f⁻¹(x) = √x: parabol đã thu hẹp, đối xứng qua y = x.", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLine: { text: "Đường thẳng ngang y = c cắt y = x² tại x = ±√c: hai đầu vào, một đầu ra.", facts: st => { const c = M.c8(s(st, 'inv')); return [['c', f(c)], ['x', `±${f(Math.sqrt(c))}`]]; } },
  invMirror: { text: "y = x, và đoạn nối từ (√c, c) trên f đến (c, √c) trên f⁻¹: cùng một cặp với tọa độ đã đổi chỗ.", facts: st => { const c = M.c8(s(st, 'inv')); return [["trên f", `(${f(Math.sqrt(c))}, ${f(c)})`], ["trên f⁻¹", `(${f(c)}, ${f(Math.sqrt(c))})`]]; } },
  // 2.9
  scaleExp: { text: "Đường số mũ: log₁₀ c, từ 0 đến 3, cách đều nhau.", facts: () => [["log₁₀ 1", '0'], ["log₁₀ 1000", '3']] },
  scaleLog: { text: "Một thang logarit: từ 1 đến 10, từ 10 đến 100 và từ 100 đến 1000 có độ dài bằng nhau, và 2 nằm ở log₁₀ 2 ≈ 0.301 quãng đường.", facts: () => [["log₁₀ 2", f(Math.log10(2), 3)], ["log₁₀ 5", f(Math.log10(5), 3)]] },
  scaleMark: { text: "Một giá trị c trên thang logarit và số mũ của nó ở phía trên: c = 10^u đúng khi u = log₁₀ c.", facts: st => { const u = M.u9(s(st, 'scale')); return [['u', f(u, 3)], ["c = 10^u", f(10 ** u)]]; } },
  // 2.10
  swapExp: { text: "y = 2ˣ. Tiệm cận ngang y = 0 trở thành tiệm cận đứng x = 0 của hàm ngược.", facts: () => [['domain', "mọi số thực"], ['range', "y > 0"]] },
  swapLog: { text: "y = log₂ x, hàm ngược của 2ˣ.", facts: () => [['domain', "x > 0"], ['range', "mọi số thực"]] },
  swapMirror: { text: "Đổi chỗ x và y là lấy đối xứng mọi điểm qua y = x.", facts: () => [['(3, 8)', '→ (8, 3)']] },
  swapPts: { text: "Các hàng của bảng giá trị 2ˣ. Đổi chỗ từng cặp đưa điểm lên y = log₂ x.", facts: st => { const w = M.w10(s(st, 'swap')); return [['progress', `${Math.round(w * 100)}%`]]; } },
  // 2.11
  logCurve: { text: "y = log₂ x: đồng biến, lõm xuống, không bị chặn trên, nhưng rất chậm.", facts: () => [["log₂ 1", '0'], ["log₂ 1024", '10']] },
  logAsym: { text: "Trục y, x = 0. Khi x → 0⁺, log₂ x → −∞; hàm không xác định với x ≤ 0.", facts: () => [["log₂ 0.25", '−2']] },
  logSteps: { text: "Đầu vào tăng gấp đôi từ 1 đến 16 và đầu ra tăng 1 mỗi lần: đầu vào thay đổi theo phép nhân, đầu ra thay đổi theo phép cộng.", facts: () => [["tỉ số ở đầu vào", '× 2'], ["hiệu ở đầu ra", '+ 1']] },
  logDot: { text: "Một điểm tại x = 2^u: độ cao của nó là u.", facts: st => { const u = M.u11(s(st, 'log')); return [['x', f(2 ** u)], ["log₂ x", f(u)]]; } },
  // 2.12
  lshiftBase: { text: "y = log₂ x đi qua (2, 1).", facts: () => [["log₂ 2", '1']] },
  lshiftLive: { text: "y = log₂(kx) = log₂ k + log₂ x theo quy tắc về tích.", facts: st => { const k = M.k12(s(st, 'lshift')); return [['k', f(k)], ["log₂ k", f(Math.log2(k))]]; } },
  lshiftMoves: { text: "Phép dời xanh lam ép về phía trục y theo 1/k; phép dời đỏ nâng lên log₂ k. Cả hai rơi vào đường cong mới.", facts: st => { const k = M.k12(s(st, 'lshift')); return [["vào đến", `x = ${f(M.X12 / k)}`], ["lên", f(Math.log2(k))]]; } },
  // 2.13
  solveCurve: { text: `y = ${M.A13} · 2ˣ: luôn đồng biến, nên mỗi mức dương được đạt đúng một lần.`, facts: () => [["y tại x = 0", `${M.A13}`]] },
  solveLevel: { text: "Mức y = c: vế phải của phương trình.", facts: st => [['c', f(M.c13(s(st, 'solve')))]] },
  solveRoot: { text: `Giao điểm: 3 · 2ˣ = c đúng khi x = log₂(c/3).`, facts: st => { const c = M.c13(s(st, 'solve')); return [['c', f(c)], ['x', f(M.solve13(c), 3)]]; } },
  solveSet: { text: "Nơi đường cong nằm trên mức đó: tập nghiệm của 3 · 2ˣ > c, một khoảng bên phải giao điểm.", facts: st => [["x >", f(M.solve13(M.c13(s(st, 'solve'))), 3)]] },
  // 2.14
  lmData: { text: "Giả định: tốc độ gõ phím của một người sau mỗi tuần trong 8 tuần luyện tập.", facts: () => [["tuần 1", `${M.WPM[0]} wpm`], ["tuần 8", `${M.WPM[7]} wpm`]] },
  lmFit: { text: `Hồi quy logarit: ŷ = ${f(M.LOG14.a)} + ${f(M.LOG14.b)} ln x. Mỗi lần x tăng gấp đôi thì cộng thêm cùng một lượng.`, facts: () => [['a', f(M.LOG14.a)], ['b', f(M.LOG14.b)]] },
  lmPredict: { text: "Dự đoán của mô hình tại tuần x.", facts: st => { const x = M.x14(s(st, 'lmodel')); return [['week', f(x, 1)], ['ŷ', `${f(M.logHat(x), 1)} wpm`]]; } },
  // 2.15
  semiLinear: { text: "Số liệu trên các trục thường, cùng mô hình mũ: một đường cong uốn lên.", facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  semiLog: { text: "Cùng số liệu với trục tung trên thang logarit: 10, 100, 1000 cách đều nhau.", facts: () => [["log₁₀ 52", f(Math.log10(M.COUNTS[0]), 3)], ["log₁₀ 834", f(Math.log10(M.COUNTS[6]), 3)]] },
  semiLine: { text: "Mô hình trên giấy bán logarit là một đường thẳng: hệ số góc log₁₀ b, tung độ gốc log₁₀ a.", facts: () => [['slope', f(X.lb, 4)], ['intercept', f(X.la, 4)]] },
  semiDot: { text: "Một thời điểm của mô hình, được vẽ trên cả hai đồ thị.", facts: st => { const x = M.x15(s(st, 'semi')), y = M.expHat(x); return [['x', f(x)], ['ŷ', f(y, 1)], ["log₁₀ ŷ", f(Math.log10(y), 3)]]; } },
};
