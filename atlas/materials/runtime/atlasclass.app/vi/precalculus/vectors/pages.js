// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const vec = v => `⟨${g(v[0])}, ${g(v[1])}⟩`;
const mt = A => String.raw`\begin{bmatrix} ${n(A[0][0])} & ${n(A[0][1])} \\ ${n(A[1][0])} & ${n(A[1][1])} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${n(v[0])} \\ ${n(v[1])} \end{bmatrix}`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

// worked numbers
const DXR = M.avg(M.mx, M.R_A, M.R_B), DYR = M.avg(M.my, M.R_A, M.R_B);
const DXR2 = M.avg(M.mx, M.R_A2, M.R_B2), DYR2 = M.avg(M.my, M.R_A2, M.R_B2);
const SEGD = [M.SEG.B[0] - M.SEG.A[0], M.SEG.B[1] - M.SEG.A[1]];
const UV = M.VW, UMV = [M.VU[0] - M.VV[0], M.VU[1] - M.VV[1]], PQ = [M.P_TO[0] - M.P_FROM[0], M.P_TO[1] - M.P_FROM[1]];
const PA = M.vp(M.V_A), PB = M.vp(M.V_B), DP = [PB[0] - PA[0], PB[1] - PA[1]], AVV = M.scale(1 / (M.V_B - M.V_A), DP);
const DA = M.det(M.MA), ADJ = [[M.MA[1][1], -M.MA[0][1]], [-M.MA[1][0], M.MA[0][0]]];
const S1 = M.stateN(1), S2 = M.stateN(2), S3 = M.stateN(3);

export const PAGES = [
  {
    kicker: "Chương 4", title: "Tham số, vectơ và ma trận", sub: "chuyển động, hướng và phép biến đổi",
    body: `
      <p class="lede">Cho đến giờ, mọi hàm số đều nhận một đầu vào và cho một đầu ra. Chương này mô tả những thứ chuyển động và những thứ bị dịch chuyển: một điểm đi dọc một đường, một mũi tên có độ dài và hướng, một bảng số làm quay hoặc kéo giãn cả mặt phẳng.</p>
      <p>Unit 4 thuộc khóa học AP Precalculus, nhưng không được đánh giá trong kì thi AP.</p>
      <p>Điểm trong hình đi theo hình số tám. Vị trí của nó là một cặp hàm theo thời gian, ${tex.inline(String.raw`x = 3\sin t`)} và ${tex.inline(String.raw`y = 2\sin 2t`)}, và mũi tên xanh lam cho thấy tại mỗi thời điểm nó đang đi theo hướng nào. Đồ thị của <i>y</i> theo <i>x</i> không bao giờ vẽ được đường cong này: nó tự cắt chính nó tại gốc tọa độ.</p>
      <p>Ba công cụ mang cả chương: <b>hàm tham số</b> (các tọa độ của một điểm, mỗi tọa độ là một hàm của tham số <i>t</i>), <b>vectơ</b> (các đại lượng có độ lớn và hướng) và <b>ma trận</b> (các mảng số tác động lên vectơ). Trên đường đi còn có các đường cong mà phương trình theo <i>x</i> và <i>y</i> vẽ ra mà không cần giải theo biến nào: đường tròn, elip, parabol và hypebol.</p>`,
    cam: cam('open', 14.5, { az: -10, el: 6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "Một đường đi, và hướng mà nó đi",
  },
  {
    kicker: '4.1', title: "Hàm tham số", sub: "một điểm cho mỗi giá trị của t",
    body: `
      <p class="lede">Một <b>hàm tham số</b> cho cả hai tọa độ của một điểm theo một biến thứ ba, tham số <i>t</i>: ${tex.inline(String.raw`f(t) = (x(t), y(t))`)}. Khi <i>t</i> chạy qua một khoảng, điểm vẽ nên một đường cong, theo một hướng.</p>
      <p>Lấy ${tex.inline(String.raw`x(t) = t^2 - 1`)} và ${tex.inline(String.raw`y(t) = 2t`)} với ${tex.inline(String.raw`${M.PT0} \le t \le ${M.PT1}`)}. Một bảng giá trị cho các điểm; nối chúng theo thứ tự của <i>t</i>, ta được đường cong:</p>
      ${rows(["<i>t</i>", ...M.P_T.map(t => g(t))], [["<i>x</i>(<i>t</i>)", ...M.P_T.map(t => g(M.px(t)))], ["<i>y</i>(<i>t</i>)", ...M.P_T.map(t => g(M.py(t)))]])}
      <p>Điểm bắt đầu tại (${g(M.px(M.PT0))}, ${g(M.py(M.PT0))}), di chuyển sang trái và lên đến (${g(M.px(0))}, 0) tại <i>t</i> = 0, rồi sang phải và lên đến (${g(M.px(M.PT1))}, ${g(M.py(M.PT1))}). Các hình nón trên đường cong ghi lại hướng đó, điều mà riêng đường cong không cho biết.</p>
      <p>Đường cong này không phải đồ thị của một hàm theo <i>x</i>: tại <i>x</i> = ${g(M.px(2))} có hai điểm, ${g(M.py(-2))} và ${g(M.py(2))}. Một đường cong tham số có thể làm như vậy. <b>Khử tham số</b> khôi phục một phương trình theo <i>x</i> và <i>y</i>: từ ${tex.inline(String.raw`t = y/2`)},</p>
      <div class="eq">${tex(String.raw`x = \left(\frac{y}{2}\right)^2 - 1 = \frac{y^2}{4} - 1`)}</div>
      <p>Phương trình đó giữ các điểm nhưng mất thông tin về thời gian: nó không còn cho biết điểm ở đâu tại <i>t</i> = 1, hay nó đi theo hướng nào.</p>`,
    cam: cam('param', 14, { az: -8 }), lit: 'pPoint', look: {}, scene: 'param',
    fig: "x = t² − 1, y = 2t",
  },
  {
    kicker: '4.2', title: "Hàm tham số mô hình hóa chuyển động trong mặt phẳng", sub: "trái và phải từ x(t), lên và xuống từ y(t)",
    body: `
      <p class="lede">Khi <i>t</i> là thời gian, một hàm tham số là chuyển động của một chất điểm trong mặt phẳng. Mỗi tọa độ có thể được đọc riêng: <i>x</i>(<i>t</i>) là vị trí trái–phải, <i>y</i>(<i>t</i>) là vị trí lên–xuống.</p>
      <p>Chất điểm ở đây có ${tex.inline(String.raw`x(t) = t^2 - 4t + 5`)} và ${tex.inline(String.raw`y(t) = t^3 - 6t^2 + 9t`)} với ${tex.inline(String.raw`${M.MT0} \le t \le ${M.MT1}`)}:</p>
      ${rows(["<i>t</i>", ...M.M_T.map(String)], [["<i>x</i>(<i>t</i>)", ...M.M_T.map(t => g(M.mx(t)))], ["<i>y</i>(<i>t</i>)", ...M.M_T.map(t => g(M.my(t)))]])}
      <p>Hai đồ thị bên dưới đường đi phân biệt chuyển động:</p>
      <ul>
        <li><i>x</i>(<i>t</i>) giảm khi ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_X} và tăng khi ${M.TURN_X} &lt; <i>t</i> &lt; ${M.MT1}: chất điểm di chuyển sang <b>trái</b>, rồi sang <b>phải</b>. Điểm ngoài cùng bên trái của nó là (${g(M.mx(M.TURN_X))}, ${g(M.my(M.TURN_X))}), tại giá trị nhỏ nhất của <i>x</i>(<i>t</i>).</li>
        <li><i>y</i>(<i>t</i>) tăng khi ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_Y[0]}, giảm khi ${M.TURN_Y[0]} &lt; <i>t</i> &lt; ${M.TURN_Y[1]} và lại tăng khi ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}: <b>lên</b>, <b>xuống</b>, <b>lên</b>. Độ cao lớn nhất của nó, ${g(M.my(1))}, đạt hai lần, tại <i>t</i> = 1 và <i>t</i> = 4.</li>
      </ul>
      <p>Kết hợp lại: với ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}, cả hai tọa độ đều tăng, nên chất điểm di chuyển sang phải và lên. Với 1 &lt; <i>t</i> &lt; 2 nó di chuyển sang trái và xuống. Một chỗ đổi chiều ở một tọa độ không phải là dừng lại: tại <i>t</i> = ${M.TURN_X} chất điểm đảo hướng trái–phải trong khi vẫn đang đi xuống.</p>`,
    cam: cam('motion', 23, { az: -6, dy: 0.3 }), lit: 'mPoint', look: {}, scene: 'motion',
    fig: "Một chất điểm, và hai tọa độ của nó",
  },
  {
    kicker: '4.3', title: "Hàm tham số và tốc độ thay đổi", sub: "Δx/Δt, Δy/Δt, và tỉ số của chúng",
    body: `
      <p class="lede">Trên một khoảng thời gian, mỗi tọa độ có <b>tốc độ thay đổi trung bình</b> riêng. Tỉ số của chúng là tốc độ thay đổi trung bình của <i>y</i> theo <i>x</i>: hệ số góc của dây cung giữa hai vị trí.</p>
      <div class="eq">${tex(String.raw`\frac{\Delta y}{\Delta x} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t} = \frac{y(b) - y(a)}{x(b) - x(a)}`)}</div>
      <p>Với chất điểm ở 4.2 trên ${tex.inline(String.raw`${M.R_A} \le t \le ${M.R_B}`)}: nó đi từ (${g(M.mx(M.R_A))}, ${g(M.my(M.R_A))}) đến (${g(M.mx(M.R_B))}, ${g(M.my(M.R_B))}), nên</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \frac{\Delta x}{\Delta t} = \frac{${n(M.mx(M.R_B))} - ${n(M.mx(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DXR)} \\ \frac{\Delta y}{\Delta t} = \frac{${n(M.my(M.R_B))} - ${n(M.my(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DYR)} \\ \frac{\Delta y}{\Delta x} = \frac{${n(DYR)}}{${n(DXR)}} = ${n(DYR / DXR)} \end{gathered}`)}</div>
      <p>Trung bình, chất điểm di chuyển ${g(DXR)} đơn vị sang phải và ${g(DYR)} đơn vị lên mỗi giây, và ${g(DYR / DXR)} đơn vị lên cho mỗi đơn vị sang phải. Trên ${tex.inline(String.raw`${M.R_A2} \le t \le ${M.R_B2}`)}, các tốc độ là ${g(DXR2)} và ${g(DYR2)}: sang trái và lên, và hệ số góc của dây cung là ${tex.inline(String.raw`-\tfrac{4}{3}`)}.</p>
      <p>Các dấu cho biết hướng: Δ<i>x</i>/Δ<i>t</i> dương là sang phải, Δ<i>y</i>/Δ<i>t</i> dương là đi lên. Khi Δ<i>x</i> = 0, tỉ số không xác định và dây cung thẳng đứng, như trên [1, 3], nơi <i>x</i> bắt đầu và kết thúc ở ${g(M.mx(1))}.</p>
      <p>Hình trượt khoảng một giây [<i>t</i>, <i>t</i> + 1] dọc theo đường đi. Khoảng càng ngắn, dây cung của nó càng gần với hướng mà chất điểm đang đi tại thời điểm đó.</p>`,
    cam: cam('rates', 14.5, { az: 8 }), lit: 'rChord', look: {}, scene: 'rates',
    fig: "Các dây cung trên những khoảng một giây",
  },
  {
    kicker: '4.4', title: "Đường tròn và đường thẳng xác định bằng tham số", sub: "đi vòng quanh, và đi thẳng",
    body: `
      <p class="lede">Một điểm ở góc <i>t</i> trên đường tròn bán kính <i>r</i> quanh (<i>h</i>, <i>k</i>) là ${tex.inline(String.raw`(h + r\cos t,\ k + r\sin t)`)}. Khi <i>t</i> chạy từ 0 đến 2π, nó đi một vòng, <b>ngược chiều kim đồng hồ</b>, bắt đầu từ điểm ngoài cùng bên phải.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.CIRC.h} + ${M.CIRC.r}\cos t \\ y(t) = ${M.CIRC.k} + ${M.CIRC.r}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>Đó là đường tròn ${tex.inline(String.raw`(x - ${M.CIRC.h})^2 + (y - ${M.CIRC.k})^2 = ${M.CIRC.r ** 2}`)}, vì ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}. Đổi dấu của số hạng sin, ${tex.inline(String.raw`y(t) = ${M.CIRC.k} - ${M.CIRC.r}\sin t`)}, vẽ cùng đường tròn đó nhưng <b>thuận chiều kim đồng hồ</b>; cho <i>t</i> chạy trên [0, π] chỉ vẽ một nửa của nó.</p>
      <p>Một <b>đoạn thẳng</b> từ (<i>x</i>₁, <i>y</i>₁) đến (<i>x</i>₂, <i>y</i>₂) được vẽ với tốc độ đều khi <i>t</i> chạy từ 0 đến 1:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = x_1 + (x_2 - x_1)\,t \\ y(t) = y_1 + (y_2 - y_1)\,t \end{gathered}`)}</div>
      <p>Từ <i>A</i>(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])}) đến <i>B</i>(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])}): ${tex.inline(String.raw`x(t) = ${n(M.SEG.A[0])} + ${SEGD[0]}t`)}, ${tex.inline(String.raw`y(t) = ${n(M.SEG.A[1])} + ${SEGD[1]}t`)}. Tại <i>t</i> = ½ điểm là trung điểm (${g(M.sx(0.5))}, ${g(M.sy(0.5))}). Nếu thay vào đó là một khoảng thời gian [<i>t</i>₁, <i>t</i>₂], hãy thay <i>t</i> bằng ${tex.inline(String.raw`\frac{t - t_1}{t_2 - t_1}`)}.</p>
      <p>Cho <i>t</i> nhận mọi giá trị thực thì đoạn thẳng được kéo dài thành cả <b>đường thẳng</b>. Hệ số góc của nó là tỉ số của các tốc độ, ${SEGD[1]}/${SEGD[0]} = ${g(SEGD[1] / SEGD[0])}, giống nhau tại mọi <i>t</i>: đó là điều làm nó thành một đường thẳng.</p>`,
    cam: cam('circ', 14.5, { az: -8 }), lit: 'cTurn', look: {}, scene: 'circ',
    fig: "Một đường tròn và một đoạn thẳng, được tham số hóa",
  },
  {
    kicker: '4.5', title: "Hàm xác định ẩn", sub: "một phương trình theo x và y, không giải theo biến nào",
    body: `
      <p class="lede">Một phương trình theo <i>x</i> và <i>y</i> xác định một đường cong <b>một cách ẩn</b>: đường cong là mọi điểm mà tọa độ làm phương trình đúng. Không biến nào cần được viết thành hàm của biến kia.</p>
      <div class="eq">${tex(String.raw`x^2 - xy + y^2 = ${M.IMP_C}`)}</div>
      <p>Để thử một điểm, thay nó vào: (1, 2) cho 1 − 2 + 4 = 3, nên nó nằm trên đường cong; (1, 1) cho 1, nên không. Đường cong đi qua sáu điểm có tọa độ nguyên, được đánh dấu trên hình.</p>
      <p>Để tìm các điểm phía trên một <i>x</i> cho trước, hãy giải theo <i>y</i>. Là phương trình bậc hai theo <i>y</i>, ${tex.inline(String.raw`y^2 - xy + (x^2 - 3) = 0`)}, nên</p>
      <div class="eq">${tex(String.raw`y = \frac{x \pm \sqrt{12 - 3x^2}}{2}`)}</div>
      <p>Tại <i>x</i> = 1 đó là ${tex.inline(String.raw`(1 \pm 3)/2`)}: <i>y</i> = ${g(M.yUp(1))} hoặc ${g(M.yDn(1))}. Đường thẳng đứng <i>x</i> = <i>a</i> trong hình cắt đường cong hai lần với −${M.IMP_X} &lt; <i>a</i> &lt; ${M.IMP_X}, nên <i>y</i> không phải là hàm của <i>x</i>; nửa trên và nửa dưới thì mỗi nửa đều là hàm. Chúng nối nhau nơi căn bậc hai bằng 0, tại <i>x</i> = ±${M.IMP_X}: điểm ngoài cùng bên phải là (${M.IMP_X}, ${g(M.yUp(M.IMP_X))}) và điểm ngoài cùng bên trái là (−${M.IMP_X}, ${g(M.yUp(-M.IMP_X))}). Vượt ra ngoài chúng thì ${tex.inline(String.raw`12 - 3x^2 < 0`)} và hoàn toàn không có điểm nào.</p>
      <p>Đổi chỗ <i>x</i> và <i>y</i> không làm phương trình thay đổi, nên đường cong đối xứng qua đường thẳng <i>y</i> = <i>x</i>: điểm cao nhất của nó là (1, 2), đối xứng của (2, 1). Đường cong là một elip, nghiêng 45°.</p>`,
    cam: cam('impl', 14.5, { az: 8 }), lit: 'iLine', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3, bị cắt bởi x = a",
  },
  {
    kicker: '4.6', title: "Các đường conic", sub: "parabol, elip, hypebol",
    body: `
      <p class="lede">Cắt một hình nón kép bằng một mặt phẳng thì mép của lát cắt là một <b>đường conic</b>: một elip (là đường tròn nếu mặt phẳng nằm ngang), một parabol nếu mặt phẳng song song với đường sinh của hình nón, một hypebol nếu nó cắt cả hai nửa. Mỗi đường có một phương trình bậc hai theo <i>x</i> và <i>y</i>.</p>
      <p>Ở dạng chuẩn, với đỉnh hoặc tâm tại (<i>h</i>, <i>k</i>), parabol, elip và hypebol là</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (x - h)^2 = 4p(y - k) \\ \frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1 \\ \frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1 \end{gathered}`)}</div>
      ${rows(['', 'here', 'features'], [
        ['parabola', tex.inline(String.raw`x^2 = 4y`), `đỉnh (0, 0), tiêu điểm (0, ${M.PARA.p}), đường chuẩn <i>y</i> = −${M.PARA.p}`],
        ['ellipse', tex.inline(String.raw`\tfrac{x^2}{9} + \tfrac{y^2}{4} = 1`), `tâm (0, 0), các trục ${2 * M.ELL.a} và ${2 * M.ELL.b}, tiêu điểm (±√5, 0)`],
        ['hyperbola', tex.inline(String.raw`\tfrac{x^2}{4} - y^2 = 1`), `đỉnh (±${M.HYP.a}, 0), tiệm cận <i>y</i> = ±½<i>x</i>`]])}
      <p>Mỗi đường conic cũng là một tập hợp điểm có tính chất về khoảng cách, mà hình đo khi <i>P</i> di chuyển. Trên parabol, <i>P</i> cách tiêu điểm bằng khoảng cách tới đường chuẩn. Trên elip, các khoảng cách tới hai tiêu điểm cộng lại bằng ${2 * M.ELL.a}, độ dài trục lớn. Trên hypebol, chúng hơn kém nhau ${2 * M.HYP.a}. Với cả hai, các tiêu điểm nằm cách tâm một khoảng <i>c</i>, với ${tex.inline(String.raw`c^2 = a^2 - b^2`)} cho elip và ${tex.inline(String.raw`c^2 = a^2 + b^2`)} cho hypebol.</p>
      <p>Các nhánh của hypebol tiến gần các đường thẳng ${tex.inline(String.raw`y - k = \pm\frac{b}{a}(x - h)`)} ở xa tâm. Một phương trình không ở dạng chuẩn được đưa về dạng chuẩn bằng cách <b>hoàn thành bình phương</b>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + 4y^2 - 2x - 8y + 1 = 0 \\ \Leftrightarrow\; (x - 1)^2 + 4(y - 1)^2 = 4 \\ \Leftrightarrow\; \frac{(x - 1)^2}{4} + (y - 1)^2 = 1 \end{gathered}`)}</div>
      <p>một elip có tâm tại (1, 1). Các số hạng bình phương của cả hai biến cùng dấu cho một elip, trái dấu cho một hypebol; chỉ có bình phương của một biến cho một parabol.</p>`,
    cam: cam('conic', 22.5, { az: -6, dy: -0.1 }), lit: 'kEll', look: {}, scene: 'conic',
    fig: "Ba đường conic, và các khoảng cách xác định chúng",
  },
  {
    kicker: '4.7', title: "Tham số hóa các hàm xác định ẩn", sub: "một tham số cho đường cong không có tham số",
    body: `
      <p class="lede">Một đường cong cho bởi một phương trình thường cũng có thể được vẽ bằng một hàm tham số, điều này thêm vào một hướng và một điểm xuất phát. Mẹo là một đẳng thức mà phương trình đã chứa sẵn.</p>
      <p>Với elip ${tex.inline(String.raw`\frac{x^2}{9} + \frac{y^2}{4} = 1`)}, đặt ${tex.inline(String.raw`\frac{x}{3} = \cos t`)} và ${tex.inline(String.raw`\frac{y}{2} = \sin t`)}; khi đó phương trình trở thành ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}, đúng với mọi <i>t</i>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.ELL.a}\cos t \\ y(t) = ${M.ELL.b}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>Hình dựng mỗi điểm từ hai đường tròn: tia ở góc <i>t</i> gặp đường tròn bán kính ${M.ELL.a}, cho <i>x</i>, và đường tròn bán kính ${M.ELL.b}, cho <i>y</i>. Điểm bắt đầu tại (${M.ELL.a}, 0) và đi ngược chiều kim đồng hồ.</p>
      ${rows(['curve', 'parametrization'], [
        ["<i>y</i> = <i>f</i>(<i>x</i>)", tex.inline(String.raw`x = t,\ y = f(t)`)],
        ["<i>x</i> = <i>g</i>(<i>y</i>)", tex.inline(String.raw`x = g(t),\ y = t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\cos t,\ y = k + b\sin t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\sec t,\ y = k + b\tan t`)]])}
      <p>Hypebol dùng ${tex.inline(String.raw`\sec^2 t - \tan^2 t = 1`)}. Một phép tham số hóa không bao giờ là duy nhất: ${tex.inline(String.raw`x = \tfrac{t^2}{4} - 1,\ y = t`)} với ${tex.inline(String.raw`-4 \le t \le 4`)} vẽ cùng đường cong với ${tex.inline(String.raw`x = t^2 - 1,\ y = 2t`)} của 4.1, nhưng đi lên chậm bằng một nửa. Ngay cả elip nghiêng của 4.5 cũng có một phép tham số hóa, ${tex.inline(String.raw`x = \sqrt{3}\cos t - \sin t,\ y = \sqrt{3}\cos t + \sin t`)}: thay vào cho ${tex.inline(String.raw`3\cos^2 t + 3\sin^2 t = 3`)}.</p>`,
    cam: cam('eparam', 15, { az: -8 }), lit: 'ePoint', look: {}, scene: 'eparam',
    fig: "Elip, từ hai đường tròn",
  },
  {
    kicker: '4.8', title: "Vectơ", sub: "một độ dài và một hướng",
    body: `
      <p class="lede">Một <b>vectơ</b> có độ lớn và hướng, và không gì khác: nó được vẽ ở đâu không quan trọng. Trong mặt phẳng, nó được viết bằng các thành phần của nó, ${tex.inline(String.raw`\mathbf{v} = \langle a, b \rangle = a\mathbf{i} + b\mathbf{j}`)}, độ thay đổi theo chiều ngang và độ thay đổi theo chiều lên.</p>
      <p>Vectơ từ <i>P</i>(${g(M.P_FROM[0])}, ${g(M.P_FROM[1])}) đến <i>Q</i>(${g(M.P_TO[0])}, ${g(M.P_TO[1])}) là ${vec(PQ)}, điểm cuối trừ điểm đầu. <b>Độ lớn</b> của nó là ${tex.inline(String.raw`\sqrt{${PQ[0]}^2 + (${PQ[1]})^2} = ${M.len(PQ)}`)}, và chia cho độ lớn thì được <b>vectơ đơn vị</b> cùng hướng, ${vec(M.scale(1 / M.len(PQ), PQ))}. Một vectơ có độ lớn <i>r</i> theo góc phương hướng θ là ${tex.inline(String.raw`\langle r\cos\theta, r\sin\theta \rangle`)}.</p>
      <p>Với <b>u</b> = ${vec(M.VU)} và <b>v</b> = ${vec(M.VV)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{u} + \mathbf{v} = \langle ${UV[0]}, ${UV[1]} \rangle \\ \mathbf{u} - \mathbf{v} = \langle ${UMV[0]}, ${n(UMV[1])} \rangle \\ ${M.VK}\mathbf{u} = \langle ${M.VK * M.VU[0]}, ${M.VK * M.VU[1]} \rangle \qquad |\mathbf{u} + \mathbf{v}| = ${M.len(UV)} \end{gathered}`)}</div>
      <p>Cộng là đặt chúng <b>nối đầu với đuôi</b>: trượt <b>v</b> để nó bắt đầu nơi <b>u</b> kết thúc, và tổng chạy từ điểm đầu của vectơ này đến điểm cuối của vectơ kia. Nhân với <i>k</i> thì nhân độ dài với |<i>k</i>| và đảo hướng nếu <i>k</i> &lt; 0.</p>
      <p><b>Tích vô hướng</b> nhân các thành phần tương ứng rồi cộng lại: ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = ${M.VU[0]}(${M.VV[0]}) + ${M.VU[1]}(${M.VV[1]}) = ${M.VDOT}`)}. Nó cho góc giữa hai vectơ:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\theta = \frac{\mathbf{u} \cdot \mathbf{v}}{|\mathbf{u}|\,|\mathbf{v}|} = \frac{${M.VDOT}}{\sqrt{10}\,\sqrt{5}} = \frac{1}{\sqrt{2}} \\ \theta = ${Math.round(M.VANG)}^\circ \end{gathered}`)}</div>
      <p>Tích vô hướng bằng 0 nghĩa là hai vectơ vuông góc: ⟨1, −3⟩ · <b>u</b> = 3 − 3 = 0.</p>`,
    cam: cam('vec', 14.5, { az: 8 }), lit: 'aSum', look: {}, scene: 'vec',
    fig: "u + v, nối đầu với đuôi",
  },
  {
    kicker: '4.9', title: "Hàm vectơ", sub: "một vectơ vị trí chuyển động",
    body: `
      <p class="lede">Một <b>hàm vectơ</b> ${tex.inline(String.raw`\mathbf{p}(t) = \langle x(t), y(t) \rangle`)} là một hàm tham số viết dưới dạng vectơ: mũi tên từ gốc tọa độ đến chất điểm tại thời điểm <i>t</i>.</p>
      <p>Ở đây ${tex.inline(String.raw`\mathbf{p}(t) = \langle 2t,\ 4t - t^2 \rangle`)} với ${tex.inline(String.raw`${M.VT0} \le t \le ${M.VT1}`)}. Thành phần <i>x</i> của nó luôn tăng, nên chất điểm luôn di chuyển sang phải; thành phần <i>y</i> của nó tăng đến ${g(M.vy(2))} tại <i>t</i> = 2, rồi giảm. Tại <i>t</i> = 2 chất điểm cách gốc tọa độ ${tex.inline(String.raw`|\mathbf{p}(2)| = \sqrt{4^2 + 4^2} = 4\sqrt{2}`)}.</p>
      <p>Độ thay đổi vị trí giữa hai thời điểm cũng là một vectơ, <b>độ dời</b>: ${tex.inline(String.raw`\mathbf{p}(b) - \mathbf{p}(a)`)}. Từ <i>t</i> = ${M.V_A} đến <i>t</i> = ${M.V_B}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{p}(${M.V_B}) - \mathbf{p}(${M.V_A}) = \langle ${PB[0]}, ${PB[1]} \rangle - \langle ${PA[0]}, ${PA[1]} \rangle \\ = \langle ${DP[0]}, ${DP[1]} \rangle \end{gathered}`)}</div>
      <p>Chia cho ${M.V_B - M.V_A} giây đã trôi qua, đó là <b>tốc độ thay đổi trung bình</b> của <b>p</b>, ${vec(AVV)} mỗi giây: trung bình ${g(AVV[0])} đơn vị sang phải và không thay đổi ròng về độ cao, dù chất điểm đã tăng rồi giảm ở giữa.</p>
      <p>Mũi tên đỏ trong hình là độ dời trong giây tiếp theo, ${tex.inline(String.raw`\mathbf{p}(t + 1) - \mathbf{p}(t)`)}. Thành phần <i>x</i> của nó luôn bằng 2; thành phần <i>y</i> của nó, ${tex.inline(String.raw`3 - 2t`)}, co lại và trở thành âm khi đường đi đạt đỉnh.</p>`,
    cam: cam('vfun', 14.5, { az: -8 }), lit: 'fDisp', look: {}, scene: 'vfun',
    fig: "p(t), và thay đổi của nó trong một giây",
  },
  {
    kicker: '4.10', title: "Ma trận", sub: "hàng nhân cột",
    body: `
      <p class="lede">Một <b>ma trận</b> là một mảng số hình chữ nhật; một ma trận <i>m</i> × <i>n</i> có <i>m</i> hàng và <i>n</i> cột. Hai ma trận có thể nhân với nhau khi ma trận thứ nhất có số cột bằng số hàng của ma trận thứ hai: (<i>m</i> × <i>n</i>)(<i>n</i> × <i>p</i>) là <i>m</i> × <i>p</i>.</p>
      <p>Mỗi phần tử của tích là một tích vô hướng: hàng <i>i</i> của ma trận thứ nhất với cột <i>j</i> của ma trận thứ hai. Với</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A = ${mt(M.MA)}, \quad B = ${mt(M.MB)} \\ AB = ${mt(M.MAB)}, \quad BA = ${mt(M.MBA)} \end{gathered}`)}</div>
      <p>phần tử ở góc trên bên trái của <i>AB</i> là ${tex.inline(String.raw`${M.MA[0][0]}(${M.MB[0][0]}) + ${M.MA[0][1]}(${M.MB[1][0]}) = ${M.MAB[0][0]}`)}. Thứ tự quan trọng: <i>AB</i> ≠ <i>BA</i>.</p>
      <p><b>Định thức</b> của một ma trận 2 × 2 là một số:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc \\ \det A = ${M.MA[0][0]}(${M.MA[1][1]}) - ${M.MA[0][1]}(${M.MA[1][0]}) = ${DA} \end{gathered}`)}</div>
      <p>Giá trị tuyệt đối của nó là <b>diện tích hình bình hành</b> do hai cột của nó căng ra, ở đây là ⟨${M.MA[0][0]}, ${M.MA[1][0]}⟩ và ⟨${M.MA[0][1]}, ${M.MA[1][1]}⟩: ${DA} đơn vị vuông, điều mà các ô vuông lưới dưới hình xác nhận. Trượt cột thứ hai dọc theo cột thứ nhất làm đổi hình dạng nhưng không đổi đáy hay chiều cao, nên diện tích vẫn là ${DA}, và ad − bc cũng vậy. Định thức nhân với nhau: ${tex.inline(String.raw`\det(AB) = \det A \cdot \det B = ${DA}(${M.det(M.MB)}) = ${M.det(M.MAB)}`)}.</p>`,
    cam: cam('mat', 14.5, { az: 8 }), lit: 'dArea', look: {}, scene: 'mat',
    fig: "Định thức như một diện tích",
  },
  {
    kicker: '4.11', title: "Ma trận nghịch đảo và định thức của ma trận", sub: "hoàn tác một ma trận, khi có thể hoàn tác",
    body: `
      <p class="lede"><b>Ma trận đơn vị</b> ${tex.inline(String.raw`I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}`)} không làm thay đổi gì nó nhân với. <b>Ma trận nghịch đảo</b> của <i>A</i> là ma trận ${tex.inline(String.raw`A^{-1}`)} với ${tex.inline(String.raw`AA^{-1} = A^{-1}A = I`)}. Với ma trận 2 × 2, hãy đổi chỗ đường chéo, đổi dấu hai phần tử còn lại và chia cho định thức:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \\ ${mt(M.MA)}^{-1} = \frac{1}{${DA}}${mt(ADJ)} \\ = ${mt(M.MAI)} \end{gathered}`)}</div>
      <p>Ma trận nghịch đảo tồn tại đúng khi <b>det <i>A</i> ≠ 0</b>. Trong hình, <i>A</i> đưa hình vuông đơn vị thành một hình bình hành có diện tích ${DA}, và ${tex.inline(String.raw`A^{-1}`)} đưa nó về lại, thu nhỏ diện tích theo cùng thừa số: ${tex.inline(String.raw`\det(A^{-1}) = 1/${DA}`)}. Ma trận ${tex.inline(mt(M.MS))} có định thức ${M.det(M.MS)}: các cột của nó chỉ cùng một hướng, nó ép hình vuông phẳng xuống một đường thẳng, và không ma trận nào có thể làm nó phồng lại.</p>
      <p>Một ma trận nghịch đảo giải được một hệ phương trình. ${tex.inline(String.raw`3x + y = ${M.SYS_B[0]}`)} và ${tex.inline(String.raw`x + 2y = ${M.SYS_B[1]}`)} là <i>A</i>⟨<i>x</i>, <i>y</i>⟩ = ⟨${M.SYS_B[0]}, ${M.SYS_B[1]}⟩, nên</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \begin{bmatrix} x \\ y \end{bmatrix} = A^{-1}${cv(M.SYS_B)} \\ = \frac{1}{${DA}}\begin{bmatrix} ${ADJ[0][0]}(${M.SYS_B[0]}) ${ADJ[0][1] < 0 ? '-' : '+'} ${Math.abs(ADJ[0][1])}(${M.SYS_B[1]}) \\ ${n(ADJ[1][0])}(${M.SYS_B[0]}) + ${ADJ[1][1]}(${M.SYS_B[1]}) \end{bmatrix} = ${cv(M.SYS_X)} \end{gathered}`)}</div>
      <p>Kiểm tra: 3(${g(M.SYS_X[0])}) + ${g(M.SYS_X[1])} = ${M.SYS_B[0]} và ${g(M.SYS_X[0])} + 2(${g(M.SYS_X[1])}) = ${M.SYS_B[1]}. Khi det = 0, hệ vô nghiệm hoặc có vô số nghiệm, không bao giờ có đúng một nghiệm.</p>`,
    cam: cam('inv', 21, { dx: 0.5, az: -6 }), lit: 'nSquare', look: {}, scene: 'inv',
    fig: "A, rồi A⁻¹; và một ma trận không có nghịch đảo",
  },
  {
    kicker: '4.12', title: "Phép biến đổi tuyến tính và ma trận", sub: "các cột là nơi i và j đi tới",
    body: `
      <p class="lede">Một <b>phép biến đổi tuyến tính</b> của mặt phẳng đưa mỗi vectơ ⟨<i>x</i>, <i>y</i>⟩ thành ⟨<i>ax</i> + <i>by</i>, <i>cx</i> + <i>dy</i>⟩. Đó là phép nhân với ma trận ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}, và nó được xác định bởi điều nó làm với hai vectơ: cột thứ nhất là nơi ${tex.inline(String.raw`\mathbf{i} = \langle 1, 0 \rangle`)} đi tới, cột thứ hai là nơi ${tex.inline(String.raw`\mathbf{j} = \langle 0, 1 \rangle`)} đi tới.</p>
      <p>Một phép biến đổi tuyến tính giữ gốc tọa độ cố định, giữ các đường thẳng vẫn thẳng và các đường thẳng song song vẫn song song, và tôn trọng tổng và bội: ${tex.inline(String.raw`L(\mathbf{u} + \mathbf{v}) = L(\mathbf{u}) + L(\mathbf{v})`)}, ${tex.inline(String.raw`L(k\mathbf{u}) = kL(\mathbf{u})`)}.</p>
      <p>Quay mặt phẳng ngược chiều kim đồng hồ một góc θ đưa <b>i</b> thành ⟨cos θ, sin θ⟩ và <b>j</b> thành ⟨−sin θ, cos θ⟩, nên</p>
      <div class="eq">${tex(String.raw`\begin{gathered} R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \\ R_{${M.ROT}^\circ}${cv(M.LP)} = ${mt(M.R90)}${cv(M.LP)} = ${cv(M.app(M.R90, M.LP))} \end{gathered}`)}</div>
      ${rows(['transformation', 'matrix', 'det'], [
        [`phép quay ${M.ROT}°`, tex.inline(mt(M.R90)), String(M.det(M.R90))],
        ["phép đối xứng qua trục <i>x</i>", tex.inline(mt(M.REFL_X)), g(M.det(M.REFL_X))],
        [`phép giãn theo ${M.DIL}`, tex.inline(mt([[M.DIL, 0], [0, M.DIL]])), String(M.DIL ** 2)],
        ["giãn ngang theo 2", tex.inline(mt([[2, 0], [0, 1]])), '2']])}
      <p>Định thức là thừa số mà phép biến đổi nhân mọi diện tích lên. Phép quay và phép đối xứng giữ nguyên diện tích (|det| = 1); phép giãn theo ${M.DIL} nhân diện tích với ${M.DIL ** 2}. Một định thức âm nghĩa là mặt phẳng đã bị lật: <b>i</b> và <b>j</b> đổi thứ tự quanh gốc tọa độ.</p>`,
    cam: cam('lin', 14.5, { az: -8 }), lit: 'lCols', look: {}, scene: 'lin',
    fig: "Một phép quay, theo các cột của nó",
  },
  {
    kicker: '4.13', title: "Ma trận như hàm số", sub: "hợp là phép nhân",
    body: `
      <p class="lede">Một ma trận là một hàm số: vectơ vào, vectơ ra. Thực hiện phép biến đổi này rồi đến phép biến đổi khác là một <b>phép hợp</b>, và ma trận của nó là tích, với phép được áp dụng trước viết ở bên <b>phải</b>.</p>
      <p>Cho <i>A</i> quay mặt phẳng 90° và <i>B</i> giãn nó theo chiều ngang với hệ số 2. Áp dụng <i>A</i> trước, rồi <i>B</i>, là ${tex.inline(String.raw`B(A\mathbf{x}) = (BA)\mathbf{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} BA = ${mt(M.CB)}${mt(M.CA)} = ${mt(M.CBA)} \\ AB = ${mt(M.CAB)} \end{gathered}`)}</div>
      <p>Hãy theo ⟨${M.CP[0]}, ${M.CP[1]}⟩: <i>A</i> quay nó thành ${vec(M.app(M.CA, M.CP))}, rồi <i>B</i> giãn nó thành ${vec(M.app(M.CBA, M.CP))}, giống như ${tex.inline(String.raw`BA${cv(M.CP)}`)}. Theo thứ tự ngược lại, <i>AB</i> đưa nó thành ${vec(M.app(M.CAB, M.CP))}: giãn trước rồi quay sau là một hàm khác.</p>
      <p>Ma trận <b>nghịch đảo</b> là hàm ngược: nó hoàn tác phép biến đổi, và chỉ tồn tại khi det ≠ 0. Một phép hợp được hoàn tác theo thứ tự ngược lại, ${tex.inline(String.raw`(BA)^{-1} = A^{-1}B^{-1} = ${mt(M.CBAI)}`)}: bỏ giãn, rồi bỏ quay. Áp dụng cùng một phép biến đổi <i>n</i> lần là lũy thừa ${tex.inline(String.raw`A^n`)}; bốn lần quay một phần tư thành một vòng đầy đủ, nên ${tex.inline(String.raw`A^4 = I`)}.</p>
      <p>Ma trận cũng tác động lên những thứ không phải là vị trí. Một vectơ có thể chứa lượng ở mỗi trạng thái trong nhiều trạng thái, và một ma trận có thể chuyển chúng giữa các trạng thái, hết bước này đến bước khác. Đó là trang tiếp theo.</p>`,
    cam: cam('comp', 14.5, { az: 8 }), lit: 'cmSquare', look: {}, scene: 'comp',
    fig: "Quay, rồi giãn: BA",
  },
  {
    kicker: '4.14', title: "Ma trận mô hình hóa các bối cảnh thực tế", sub: "một ma trận chuyển, từng bước",
    body: `
      <p class="lede">Một <b>ma trận chuyển</b> chuyển lượng giữa các trạng thái. Mỗi cột cho biết nội dung của một trạng thái đi đâu sau một bước, nên mỗi cột cộng lại bằng 1. Nhân <b>vectơ trạng thái</b> với ma trận cho trạng thái tiếp theo.</p>
      <p>Một dịch vụ xe đạp chia sẻ có hai trạm (số liệu giả định). Mỗi đêm ${g(M.TM[0][0] * 100)}% xe ở <i>A</i> ở lại và ${g(M.TM[1][0] * 100)}% được đạp đến <i>B</i>; ${g(M.TM[1][1] * 100)}% ở <i>B</i> ở lại và ${g(M.TM[0][1] * 100)}% đi đến <i>A</i>. Với ${M.S0[0]} xe ở mỗi trạm:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} T = ${mt(M.TM)} \\ T${cv(M.S0)} = ${cv(S1)} \\ T^2${cv(M.S0)} = ${cv(S2)} \end{gathered}`)}</div>
      <p>Đêm thứ ba cho ${vec(S3)}. Sau <i>n</i> đêm, trạng thái là ${tex.inline(String.raw`T^n\mathbf{s}_0`)}. Tổng vẫn là ${M.TOTAL}, vì mỗi cột cộng lại bằng 1. Để quay lại một đêm trước, hãy nhân với ma trận nghịch đảo: ${tex.inline(String.raw`T^{-1} = ${mt(M.TMI)}`)}, và ${tex.inline(String.raw`T^{-1}${cv(S1)} = ${cv(M.S0)}`)}.</p>
      <p>Các thanh trong hình ổn định dần về một <b>trạng thái ổn định</b>, một trạng thái mà <i>T</i> để nguyên không đổi: ${tex.inline(String.raw`T\mathbf{s} = \mathbf{s}`)}. Với nó, số xe rời <i>A</i> mỗi đêm phải bằng số xe đến: ${tex.inline(String.raw`0.2a = 0.3b`)}, với ${tex.inline(String.raw`a + b = ${M.TOTAL}`)}, nên ${vec(M.STEADY)}. Ở đây khoảng cách tới nó giảm một nửa mỗi đêm: ${M.STEADY[0]} − <i>a</i> chạy ${[M.S0, S1, S2, S3].map(s => g(M.STEADY[0] - s[0])).join(', ')}.</p>`,
    cam: cam('markov', 14.5, { az: -8 }), lit: 'mkA', look: {}, scene: 'markov',
    fig: "Xe đạp ở hai trạm, từng đêm một",
  },
];

// ---------- the breakdowns: one per assembly ----------
const P = (scene, s) => M.phase(scene, s);
const at = (fx, fy, t) => `(${g(fx(t), 2)}, ${g(fy(t), 2)})`;
const mtxt = A => `[[${g(A[0][0], 2)}, ${g(A[0][1], 2)}], [${g(A[1][0], 2)}, ${g(A[1][1], 2)}]]`;
const tOpen = s => 2 * Math.PI * P('open', s), tParam = s => M.PT0 + (M.PT1 - M.PT0) * M.head(P('param', s)), tMotion = s => 4 * M.head(P('motion', s));
const tRates = s => M.slide3(P('rates', s)), tCirc = s => 2 * Math.PI * P('circ', s), tEll = s => 2 * Math.PI * P('eparam', s);
export const PLATES = {
  // opener
  oPath: { text: "Mọi điểm (3 sin t, 2 sin 2t) với 0 ≤ t ≤ 2π. Nó đi qua gốc tọa độ hai lần, tại t = 0 và t = π, mỗi lần theo một hướng khác nhau; các hình nón cho thấy hướng di chuyển.", facts: () => [["phạm vi x", `−${M.OPEN.a} đến ${M.OPEN.a}`], ["phạm vi y", `−${M.OPEN.b} đến ${M.OPEN.b}`]] },
  oPoint: { text: "Điểm tại thời điểm t. Hoành độ x của nó đi tới đi lui một lần mỗi vòng trong khi tung độ y của nó đi tới đi lui hai lần, điều đó gấp đường đi thành hình số tám.", facts: s => [['t', g(tOpen(s), 2)], ["(x, y)", at(M.ox, M.oy, tOpen(s))]] },
  oDir: { text: `Hướng mà điểm đang đi: độ thay đổi vị trí của nó trong ${M.OPEN.dt} s tiếp theo, chia cho ${M.OPEN.dt}. Các khoảng ngắn hơn cho mũi tên gần như giống nhau.`, facts: s => { const [a, b] = M.odir(tOpen(s)); return [['Δx/Δt', g(a, 2)], ['Δy/Δt', g(b, 2)]]; } },
  // 4.1
  pPath: { text: "Đường cong x = t² − 1, y = 2t với −2 ≤ t ≤ 2. Khử t cho x = y²/4 − 1, một parabol mở sang phải.", facts: () => [['start', at(M.px, M.py, M.PT0)], ['end', at(M.px, M.py, M.PT1)]] },
  pTable: { text: "Năm hàng của bảng, t = −2 đến 2. Nối theo thứ tự của t, chúng phác họa đường cong và hướng của nó.", facts: () => M.P_T.map(t => [`t = ${g(t)}`, at(M.px, M.py, t)]) },
  pPoint: { text: "Điểm (x(t), y(t)) khi t tăng. Nó đi lên suốt thời gian, vì y = 2t tăng; nó đi sang trái cho đến t = 0 và sang phải sau đó.", facts: s => [['t', g(tParam(s), 2)], ["(x, y)", at(M.px, M.py, tParam(s))]] },
  // 4.2
  mPath: { text: "Đường đi của chất điểm trên 0 ≤ t ≤ 4, với vị trí của nó tại mỗi giây nguyên.", facts: () => M.M_T.map(t => [`t = ${t}`, at(M.mx, M.my, t)]) },
  mPoint: { text: "Chất điểm. Đọc chuyển động trái–phải của nó từ x(t) và chuyển động lên–xuống từ y(t), riêng rẽ.", facts: s => { const t = tMotion(s); return [['t', g(t, 2)], ["(x, y)", at(M.mx, M.my, t)], ['moving', `${M.goesX(t)}, ${M.goesY(t)}`]]; } },
  mX: { text: "x(t) = t² − 4t + 5 theo t. Giảm cho đến t = 2, tăng sau đó: chất điểm di chuyển sang trái, rồi sang phải. Giá trị nhỏ nhất, x = 1, là điểm ngoài cùng bên trái.", facts: s => [['x(t)', g(M.mx(tMotion(s)), 2)]] },
  mY: { text: "y(t) = t³ − 6t² + 9t theo t. Tăng đến t = 1, giảm đến t = 3, lại tăng: lên, xuống, lên.", facts: s => [['y(t)', g(M.my(tMotion(s)), 2)]] },
  // 4.3
  rPath: { text: "Chất điểm ở 4.2, x = t² − 4t + 5, y = t³ − 6t² + 9t.", facts: () => [['p(2)', at(M.mx, M.my, 2)], ['p(4)', at(M.mx, M.my, 4)]] },
  rWorked: { text: `Dây cung từ t = ${M.R_A} đến t = ${M.R_B}. Δx/Δt = ${g(DXR)}, Δy/Δt = ${g(DYR)}, nên hệ số góc của nó là ${g(DYR / DXR)}.`, facts: () => [['Δx/Δt', g(DXR)], ['Δy/Δt', g(DYR)], ['Δy/Δx', g(DYR / DXR)]] },
  rChord: { text: "Dây cung từ p(t) đến p(t + 1). Hệ số góc của nó là tốc độ thay đổi trung bình của y theo x trong giây đó: (Δy/Δt)/(Δx/Δt).", facts: s => { const a = tRates(s), b = a + 1, dx = M.mx(b) - M.mx(a), dy = M.my(b) - M.my(a); return [['interval', `[${g(a, 2)}, ${g(b, 2)}]`], ['Δy/Δx', Math.abs(dx) < 1e-6 ? "không xác định (thẳng đứng)" : g(dy / dx, 2)]]; } },
  rLegs: { text: "Độ thay đổi ngang, Δx, và độ thay đổi lên, Δy, trong một giây. Trong một giây, chúng cũng là các tốc độ trung bình Δx/Δt và Δy/Δt.", facts: s => { const a = tRates(s); return [["Δx", g(M.mx(a + 1) - M.mx(a), 2)], ["Δy", g(M.my(a + 1) - M.my(a), 2)]]; } },
  // 4.4
  cCircle: { text: `Đường tròn bán kính ${M.CIRC.r} quanh (${M.CIRC.h}, ${M.CIRC.k}): (x − ${M.CIRC.h})² + (y − ${M.CIRC.k})² = ${M.CIRC.r ** 2}. Các hình nón cho thấy chiều ngược chiều kim đồng hồ.`, facts: () => [['centre', `(${M.CIRC.h}, ${M.CIRC.k})`], ['radius', `${M.CIRC.r}`]] },
  cTurn: { text: "Điểm (h + r cos t, k + r sin t) và bán kính của nó. Góc t được đo ngược chiều kim đồng hồ từ hướng sang phải.", facts: s => [['t', g(tCirc(s), 2)], ["(x, y)", at(M.cx, M.cy, tCirc(s))]] },
  cSeg: { text: `Đoạn thẳng từ A đến B: x = −3 + 8t, y = −2 + 4t với 0 ≤ t ≤ 1. Hệ số góc của nó là ${SEGD[1]}/${SEGD[0]}.`, facts: () => [['A', `(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])})`], ['B', `(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])})`]] },
  cMove: { text: "Điểm A + t(B − A), di chuyển với tốc độ đều từ A (t = 0) đến B (t = 1).", facts: s => { const t = M.smooth(0.04, 0.92, P('circ', s)); return [['t', g(t, 2)], ["(x, y)", at(M.sx, M.sy, t)]]; } },
  // 4.5
  iCurve: { text: "Mọi điểm có x² − xy + y² = 3: một elip, nghiêng 45°, đối xứng qua y = x.", facts: () => [["x từ", `−${M.IMP_X} đến ${M.IMP_X}`], ['rightmost', `(${M.IMP_X}, ${g(M.yUp(M.IMP_X))})`]] },
  iPts: { text: "Sáu điểm có tọa độ nguyên. Mỗi điểm thỏa mãn phương trình một cách chính xác.", facts: () => M.IMP_PTS.map(([x, y]) => [`(${g(x)}, ${g(y)})`, `${g(M.imp(x, y))}`]) },
  iLine: { text: "Đường thẳng x = a cắt đường cong tại y = (a ± √(12 − 3a²))/2: hai giá trị của y cho một x, giá trị trên (đỏ) và giá trị dưới (xanh lam).", facts: s => { const a = M.impA(P('impl', s)); return [['a', g(a, 2)], ["y trên", g(M.yUp(a), 2)], ["y dưới", g(M.yDn(a), 2)]]; } },
  // 4.6
  kPara: { text: "y = x²/4, hay x² = 4y. Mọi điểm P cách đều tiêu điểm (0, 1) và đường chuẩn y = −1.", facts: s => { const x = 3 * Math.sin(2 * Math.PI * P('conic', s)), y = M.para(x); return [["tới tiêu điểm", g(M.dist([x, y], [0, M.PARA.p]), 2)], ["tới đường chuẩn", g(y + M.PARA.p, 2)]]; } },
  kEll: { text: `x²/9 + y²/4 = 1. Từ điểm P bất kì, các khoảng cách tới các tiêu điểm (±√5, 0) cộng lại bằng ${2 * M.ELL.a}, độ dài trục lớn.`, facts: s => { const t = 2 * Math.PI * P('conic', s), p = [M.ex(t), M.ey(t)], a = M.dist(p, [-M.ELL_C, 0]), b = M.dist(p, [M.ELL_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ + d₂", g(a + b, 2)]]; } },
  kHyp: { text: `x²/4 − y² = 1, hai nhánh nằm giữa các tiệm cận y = ±x/2. Từ điểm P bất kì, các khoảng cách tới các tiêu điểm (±√5, 0) hơn kém nhau ${2 * M.HYP.a}.`, facts: s => { const y = 1.8 * Math.sin(2 * Math.PI * P('conic', s)), p = [M.hypX(y), y], a = M.dist(p, [-M.HYP_C, 0]), b = M.dist(p, [M.HYP_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ − d₂", g(a - b, 2)]]; } },
  // 4.7
  eCurve: { text: "Elip x²/9 + y²/4 = 1, được vẽ ngược chiều kim đồng hồ từ (3, 0) bởi x = 3 cos t, y = 2 sin t.", facts: () => M.E_T.map((t, i) => [["t = 0", "t = π/2", "t = π", "t = 3π/2"][i], at(M.ex, M.ey, t)]) },
  eCircles: { text: "Các đường tròn bán kính 3 và 2 và tia ở góc t. Đường tròn lớn cho x của điểm, đường tròn nhỏ cho y của nó.", facts: s => [['t', g(tEll(s), 2)]] },
  ePoint: { text: "Điểm (3 cos t, 2 sin t): ngay dưới hoặc trên nơi tia gặp đường tròn lớn, và ngang với nơi nó gặp đường tròn nhỏ.", facts: s => [['t', g(tEll(s), 2)], ["(x, y)", at(M.ex, M.ey, tEll(s))]] },
  // 4.8
  aU: { text: "u = ⟨3, 1⟩: 3 sang ngang, 1 lên. Góc phương hướng của nó khoảng 18.4°.", facts: () => [['|u|', `√10 ≈ ${M.len(M.VU).toFixed(3)}`]] },
  aV: { text: "v = ⟨1, 2⟩. Di chuyển nó không làm nó thay đổi: cùng độ dài và hướng dù vẽ ở đâu.", facts: () => [['|v|', `√5 ≈ ${M.len(M.VV).toFixed(3)}`]] },
  aSum: { text: "u + v = ⟨3 + 1, 1 + 2⟩ = ⟨4, 3⟩, từ điểm đầu của u đến mút của v khi v bắt đầu nơi u kết thúc.", facts: () => [["u + v", vec(UV)], ["|u + v|", `${M.len(UV)}`]] },
  aAngle: { text: "Góc giữa u và v, từ tích vô hướng: cos θ = 5/(√10 · √5) = 1/√2.", facts: () => [["u · v", `${M.VDOT}`], ['θ', `${Math.round(M.VANG)}°`]] },
  // 4.9
  fPath: { text: "Đường đi của chất điểm, p(t) = ⟨2t, 4t − t²⟩, với vị trí của nó tại mỗi giây nguyên.", facts: () => [0, 1, 2, 3, 4].map(t => [`p(${t})`, vec(M.vp(t))]) },
  fPos: { text: "Vectơ vị trí p(t): các thành phần của nó là tọa độ của chất điểm.", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t)', vec(M.vp(t).map(v => +v.toFixed(2)))], ['|p(t)|', g(M.len(M.vp(t)), 2)]]; } },
  fDisp: { text: "Độ dời trong giây tiếp theo, p(t + 1) − p(t) = ⟨2, 3 − 2t⟩: luôn 2 sang phải; lên khi 3 − 2t > 0, xuống sau đó.", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t + 1) − p(t)', `⟨2, ${g(3 - 2 * t, 2)}⟩`]]; } },
  // 4.10
  dArea: { text: `Hình bình hành dựng trên các cột của ma trận. Diện tích của nó là |ad − bc|: ${DA} tại mọi thời điểm, vì trượt một cạnh dọc theo cạnh kia giữ nguyên đáy và chiều cao.`, facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [['matrix', mtxt(A)], ["ad − bc", g(M.det(A), 2)]]; } },
  dCols: { text: "Hai cột của ma trận, vẽ như các vectơ từ gốc tọa độ. Cột đỏ giữ nguyên ⟨3, 1⟩; cột xanh lam trượt dọc theo nó.", facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [["cột 1", vec([A[0][0], A[1][0]])], ["cột 2", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  // 4.11
  nSquare: { text: `Hình vuông đơn vị và tờ giấy bên trong nó, được đưa từ I đến A và quay về. A nhân mọi diện tích với ${DA}; A⁻¹ chia nó cho ${DA}.`, facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [['matrix', mtxt(A)], ['area', g(M.det(A), 2)]]; } },
  nCols: { text: "Nơi i và j rơi vào: các cột của ma trận thực hiện việc đó.", facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  nSing: { text: "Ma trận [[2, 1], [4, 2]]: các cột ⟨2, 4⟩ và ⟨1, 2⟩ của nó nằm trên một đường thẳng, nên hình vuông bị ép phẳng thành một đoạn thẳng có diện tích 0. Nhiều điểm rơi vào cùng một điểm, nên không gì có thể đưa chúng trở lại.", facts: () => [['det', `${M.det(M.MS)}`], ['inverse', 'none']] },
  // 4.12
  lSquare: { text: "Hình vuông đơn vị và lưới quanh nó, quay cùng mặt phẳng. Độ dài, góc và diện tích được giữ nguyên.", facts: s => [['θ', `${g(M.rotDeg(P('lin', s)), 1)}°`], ['det', '1']] },
  lCols: { text: "Ảnh của i và j. Chúng là các cột của ma trận: ⟨cos θ, sin θ⟩ và ⟨−sin θ, cos θ⟩.", facts: s => { const A = M.rot(M.rotDeg(P('lin', s))); return [['L(i)', `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ['L(j)', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  lPoint: { text: `⟨3, 1⟩ = 3i + j, nên ảnh của nó là 3L(i) + L(j). Tại ${M.ROT}° đó là 3⟨0, 1⟩ + ⟨−1, 0⟩ = ⟨−1, 3⟩.`, facts: s => { const p = M.app(M.rot(M.rotDeg(P('lin', s))), M.LP); return [['image', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.13
  cmSquare: { text: "Hình vuông đơn vị qua A (quay một phần tư vòng), rồi B (nhân đôi mọi x). Kết quả là hình vuông dưới một ma trận duy nhất BA.", facts: s => { const u = P('comp', s); return [['stage', M.compStage(u)], ['matrix', mtxt(M.compM(u))]]; } },
  cmCols: { text: "Ảnh của i và j: các cột của ma trận cho đến lúc này. Dưới BA chúng là ⟨0, 1⟩ và ⟨−2, 0⟩.", facts: s => { const A = M.compM(P('comp', s)); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  cmPoint: { text: "⟨1, 2⟩ được A quay thành ⟨−2, 1⟩, rồi được B giãn thành ⟨−4, 1⟩. Theo thứ tự ngược lại, AB, nó sẽ rơi vào ⟨−2, 2⟩.", facts: s => { const p = M.app(M.compM(P('comp', s)), M.CP); return [['now', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.14
  mkA: { text: `Xe ở A mỗi sáng. Trong số xe của A, ${g(M.TM[0][0] * 100)}% ở lại; ${g(M.TM[0][1] * 100)}% xe của B đến.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["ở A", g(M.stateN(d)[0], 2)]]; } },
  mkB: { text: `Xe ở B mỗi sáng. Trong số xe của B, ${g(M.TM[1][1] * 100)}% ở lại; ${g(M.TM[1][0] * 100)}% xe của A đến.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["ở B", g(M.stateN(d)[1], 2)]]; } },
  mkSteady: { text: `Trạng thái ổn định ⟨${M.STEADY[0]}, ${M.STEADY[1]}⟩: ${g(M.TM[1][0] * 100)}% của ${M.STEADY[0]} rời A, và ${g(M.TM[0][1] * 100)}% của ${M.STEADY[1]} đến, ${g(M.TM[1][0] * M.STEADY[0])} mỗi chiều.`, facts: () => [["T s", vec(M.app(M.TM, M.STEADY))]] },
};
