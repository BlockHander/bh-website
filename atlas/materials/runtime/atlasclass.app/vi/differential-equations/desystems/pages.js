// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const mat = A => String.raw`\begin{pmatrix} ${A[0].join(' & ')} \\ ${A[1].join(' & ')} \end{pmatrix}`;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Hệ tuyến tính", sub: "chân dung pha và trị riêng",
    body: `
      <p class="lede">Hai đại lượng thay đổi cùng nhau, mỗi đại lượng với tốc độ do cả hai quy định, tạo thành một hệ. Viết bằng ma trận, một hệ tuyến tính là một phương trình duy nhất:</p>
      <div class="eq">${tex(String.raw`\mathbf{x}' = A\mathbf{x}, \qquad A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}</div>
      <p>Mỗi điểm của mặt phẳng là một trạng thái (<i>x</i>₁, <i>x</i>₂), và hệ gán cho nó một vận tốc: các mũi tên màu xám. Một nghiệm là một đường đi theo chúng, một <b>quỹ đạo</b>, và tất cả chúng cùng nhau là <b>chân dung pha</b>.</p>
      <p>Ở đây mọi quỹ đạo xoắn ốc vào gốc tọa độ. Chương này cho thấy các trị riêng của <i>A</i> quyết định bức tranh như thế nào: một điểm yên ngựa (6.2), một nút (6.3), một điểm xoắn ốc hoặc một tâm (6.4), và một bản đồ của tất cả chúng (6.5).</p>`,
    cam: cam('spiral', 22, { az: 14, el: 8 }), lit: 'spRun', look: {}, scene: 'spiral',
    fig: "Một điểm chìm xoắn ốc",
  },
  {
    kicker: '6.1', title: "Hệ phương trình", sub: "và mặt phẳng pha",
    body: `
      <p class="lede">Mọi phương trình bậc cao đều có thể viết thành một hệ bậc nhất. Với lò xo của chương 3, ${t(String.raw`y'' + 0.5y' + 4y = 0`)}, đặt ${t(String.raw`x_1 = y`)} và ${t(String.raw`x_2 = y'`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1' &= x_2 \\ x_2' &= -4x_1 - 0.5x_2 \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf{x}' = ${mat(M.A_CV)}\mathbf{x}`)}</div>
      <p>Trạng thái (<i>y</i>, <i>y</i>′), vị trí và vận tốc cùng nhau, là một điểm trong <b>mặt phẳng pha</b> (bên trái). Khi lò xo dao động, điểm đó xoay vòng vào trong, cắt trục <i>y</i> mỗi khi vật nặng ở đỉnh hoặc đáy của một dao động (<i>y</i>′ = 0). Tấm bên phải vẽ tọa độ thứ nhất của nó theo thời gian: chính là sóng tắt dần như ở chương 3.</p>
      <p>Mặt phẳng pha bỏ qua thời gian, nhưng cho thấy ngay mọi trạng thái ban đầu sẽ đi đâu. Các hệ cũng xuất hiện trực tiếp: hai bể nước nối với nhau, hai loài cạnh tranh, các dòng điện trong mạch điện hai vòng.</p>
      <p>Lí thuyết của chương 3 vẫn đúng. Các nghiệm của ${t(String.raw`\mathbf{x}' = A\mathbf{x}`)} có thể cộng và nhân tỉ lệ, và hai nghiệm độc lập tạo ra tất cả.</p>`,
    cam: pair('convP', 'convT', 36), lit: 'cvRun', look: {}, scene: 'convert',
    fig: "y″ + 0.5y′ + 4y = 0 trong mặt phẳng pha",
  },
  {
    kicker: '6.2', title: "Trị riêng và điểm yên ngựa", sub: "các nghiệm theo đường thẳng",
    body: `
      <p class="lede">Hãy tìm các nghiệm chuyển động dọc theo một đường thẳng cố định: ${t(String.raw`\mathbf{x} = e^{\lambda t}\mathbf{v}`)}. Thay vào cho ${t(String.raw`\lambda e^{\lambda t}\mathbf{v} = e^{\lambda t}A\mathbf{v}`)}, nên</p>
      <div class="eq">${tex(String.raw`A\mathbf{v} = \lambda\mathbf{v}, \qquad \det(A - \lambda I) = 0`)}</div>
      <p>λ là một <b>trị riêng</b> và <b>v</b> là một <b>vectơ riêng</b>. Với ${t(String.raw`A = ${mat(M.A_SA)}`)}: ${t(String.raw`(1 - \lambda)^2 - 4 = 0`)}, nên λ = 3 với ${t(String.raw`\mathbf{v}_1 = (1, 2)`)}, và λ = −1 với ${t(String.raw`\mathbf{v}_2 = (1, -2)`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{3t}\begin{pmatrix}1\\2\end{pmatrix} + c_2e^{-t}\begin{pmatrix}1\\-2\end{pmatrix}`)}</div>
      <p>Trên đường thẳng màu xanh đi qua ${t(String.raw`\mathbf{v}_2`)} các nghiệm co về gốc tọa độ; trên đường thẳng đi qua ${t(String.raw`\mathbf{v}_1`)} chúng lớn dần ra xa gốc. Mọi nghiệm khác làm cả hai: nó đi vào dọc theo ${t(String.raw`\mathbf{v}_2`)} khi số hạng ${t('e^{-t}')} còn trội, rồi đi ra dọc theo ${t(String.raw`\mathbf{v}_1`)}. Các trị riêng thực trái dấu tạo thành một <b>điểm yên ngựa</b>, luôn không ổn định.</p>
      <p>Nghiệm màu đỏ bắt đầu tại (−1.2, 2.6): ${t(String.raw`c_1 = ${f(M.SA_P[0] / 2 + M.SA_P[1] / 4)}`)}, ${t(String.raw`c_2 = ${f(M.SA_P[0] / 2 - M.SA_P[1] / 4).replace('−', '-')}`)}.</p>`,
    cam: cam('saddle', 22, { az: -6 }), lit: 'saRun', look: {}, scene: 'saddle',
    fig: "Một điểm yên ngựa: λ = 3, −1",
  },
  {
    kicker: '6.3', title: "Nút", sub: "hai trị riêng cùng dấu",
    body: `
      <p class="lede">Với ${t(String.raw`A = ${mat([['-3', '\\sqrt2'], ['\\sqrt2', '-2']])}`)}: ${t(String.raw`\lambda^2 + 5\lambda + 4 = 0`)}, nên λ = −1 với ${t(String.raw`\mathbf{v}_1 = (1, \sqrt2)`)} và λ = −4 với ${t(String.raw`\mathbf{v}_2 = (-\sqrt2, 1)`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{-t}\mathbf{v}_1 + c_2e^{-4t}\mathbf{v}_2`)}</div>
      <p>Cả hai số hạng đều tắt dần, nên mọi nghiệm đi về gốc tọa độ: một <b>nút ổn định</b>, hay điểm chìm. Số hạng ${t('e^{-4t}')} tắt nhanh hơn nhiều, nên gần gốc tọa độ phần còn lại là ${t(String.raw`c_1e^{-t}\mathbf{v}_1`)}: các quỹ đạo đến tiếp tuyến với vectơ riêng <b>chậm</b> ${t(String.raw`\mathbf{v}_1`)}. Ở xa, chạy ngược thời gian, chúng song song với vectơ riêng nhanh.</p>
      <p>Nghiệm màu đỏ từ (−2.6, 1.2) trước tiên rơi nhanh về phía đường ${t(String.raw`\mathbf{v}_1`)}, rồi trượt vào dọc theo nó.</p>
      <p>Khi cả hai trị riêng dương, các mũi tên đổi chiều: một <b>nút không ổn định</b>, hay điểm nguồn. Một trị riêng kép cho một nút sao (nếu có hai vectơ riêng độc lập) hoặc một nút suy biến (nếu chỉ có một), ranh giới giữa nút và điểm xoắn ốc.</p>`,
    cam: cam('node', 22, { az: 6 }), lit: 'noRun', look: {}, scene: 'node',
    fig: "Một nút ổn định: λ = −1, −4",
  },
  {
    kicker: '6.4', title: "Trị riêng phức", sub: "điểm xoắn ốc và tâm",
    body: `
      <p class="lede">Với ${t(String.raw`A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}: ${t(String.raw`(\lambda + \tfrac12)^2 + 1 = 0`)}, nên ${t(String.raw`\lambda = -\tfrac12 \pm i`)}. Không có đường thẳng thực nào để chuyển động dọc theo.</p>
      <p>Nghiệm phức ${t(String.raw`e^{\lambda t}\mathbf{v}`)} vẫn dùng được, và phần thực cùng phần ảo của nó là hai nghiệm thực. Với ${t(String.raw`\lambda = \alpha \pm i\beta`)} chúng là ${t(String.raw`e^{\alpha t}`)} nhân với các tổ hợp của ${t(String.raw`\cos\beta t`)} và ${t(String.raw`\sin\beta t`)}: quay với tốc độ β trong khi khoảng cách thay đổi theo ${t(String.raw`e^{\alpha t}`)}.</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = e^{-t/2}\begin{pmatrix} c_1\cos t + c_2\sin t \\ -c_1\sin t + c_2\cos t \end{pmatrix}`)}</div>
      <p>Ở đây α = −½ &lt; 0: một <b>điểm chìm xoắn ốc</b>. Một vòng quay mất 2π, và mỗi vòng thu nhỏ khoảng cách đi ${t(String.raw`e^{-\pi}`)} ≈ ${f(Math.exp(-Math.PI), 3)}. Chiều quay đến từ một mũi tên: tại (1, 0), ${t(String.raw`\mathbf{x}' = (-\tfrac12, -1)`)} hướng xuống, nên đường xoắn ốc quay theo chiều kim đồng hồ.</p>
      <p>Nếu α &gt; 0 đường xoắn ốc nới ra (một điểm nguồn). Nếu α = 0, như với ${t(String.raw`x_1' = x_2,\ x_2' = -x_1`)}, các quỹ đạo là các elip khép kín quanh một <b>tâm</b>: lò xo không tắt dần.</p>`,
    cam: cam('spiral', 22, { az: -6 }), lit: 'spFamily', look: {}, scene: 'spiral',
    fig: "λ = −½ ± i",
  },
  {
    kicker: '6.5', title: "Mặt phẳng vết–định thức", sub: "mọi chân dung trên một bản đồ",
    body: `
      <p class="lede">Các trị riêng của một ma trận 2 × 2 chỉ phụ thuộc vào <b>vết</b> <i>T</i> = <i>a</i> + <i>d</i> và <b>định thức</b> <i>D</i> = <i>ad</i> − <i>bc</i> của nó:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{T}{2} \pm \sqrt{\frac{T^2}{4} - D}`)}</div>
      <div class="eq">${tex(String.raw`T = \lambda_1 + \lambda_2, \qquad D = \lambda_1\lambda_2`)}</div>
      <p>Vậy một điểm (<i>T</i>, <i>D</i>) quyết định chân dung:</p>
      <ul>
        <li><i>D</i> &lt; 0: các trị riêng thực trái dấu, một <b>điểm yên ngựa</b>.</li>
        <li><i>D</i> &gt; 0 dưới parabol ${t("T^2 = 4D")}: thực, cùng dấu, một <b>nút</b>; điểm chìm nếu <i>T</i> &lt; 0, điểm nguồn nếu <i>T</i> &gt; 0.</li>
        <li>Phía trên parabol: phức, một <b>điểm xoắn ốc</b>; điểm chìm nếu <i>T</i> &lt; 0, điểm nguồn nếu <i>T</i> &gt; 0, một <b>tâm</b> trên <i>T</i> = 0.</li>
      </ul>
      <p>Gốc tọa độ ổn định đúng khi <i>T</i> &lt; 0 và <i>D</i> &gt; 0, góc phần tư trên bên trái. Điểm màu đỏ đi một vòng qua mọi miền, và tấm bên phải vẽ lại chân dung của ma trận của nó: hãy xem một nút biến thành một điểm xoắn ốc khi điểm cắt qua parabol, và một điểm chìm thành một điểm nguồn khi nó cắt qua <i>T</i> = 0.</p>`,
    cam: pair('trdet', 'live', 45), lit: 'tdNow', look: {}, scene: 'trdet',
    fig: "Vết, định thức và chân dung",
  },
];

const ff = (x, n = 2) => f(x, n);
const ev = A => M.eig2(A).map(([re, im]) => im ? `${ff(re)} ${im > 0 ? '+' : '−'} ${ff(Math.abs(im))}i` : ff(re)).join(', ');
const run = (tab, key, T) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [['x₁', ff(p[0])], ['x₂', ff(p[1])]]; };
export const PLATES = {
  spField: { text: "Tại mỗi điểm là hướng mà trạng thái chuyển động: (−½x₁ + x₂, −x₁ − ½x₂).", facts: () => [['eigenvalues', ev(M.A_SP)]] },
  spFamily: { text: "Các quỹ đạo từ sáu điểm xuất phát, mỗi quỹ đạo xoắn ốc theo chiều kim đồng hồ vào gốc tọa độ.", facts: () => [["co lại mỗi vòng", ff(Math.exp(-Math.PI), 3)]] },
  spRun: { text: "Một nghiệm, từ (2.6, 0), cùng vệt của nó.", facts: run(M.SP_TAB, 'spiral', M.SP_T) },
  cvField: { text: "Trường hướng của lò xo như một hệ: trạng thái chuyển động sang phải khi y′ > 0.", facts: () => [['eigenvalues', ev(M.A_CV)]] },
  cvRun: { text: "Trạng thái (y, y′) của lò xo, xoắn ốc vào trong khi dao động tắt dần.", facts: s => { const p = M.pos(M.CV_TAB, M.grow(M.clk(s, 'convert'), M.CV_T)); return [['y', ff(p[0])], ['y′', ff(p[1])]]; } },
  cvTime: { text: "Tọa độ thứ nhất y của nó theo thời gian: dao động của chương 3.", facts: s => [['t', ff(M.grow(M.clk(s, 'convert'), M.CV_T), 1)]] },
  saField: { text: "Trường của A = [[1, 1], [4, 1]].", facts: () => [['eigenvalues', ev(M.A_SA)]] },
  saFamily: { text: "Các quỹ đạo đi vào dọc theo v₂ và đi ra dọc theo v₁: các đường cong giống hypebol.", facts: () => [['type', "điểm yên ngựa, không ổn định"]] },
  saEigen: { text: "Các đường vectơ riêng. Trên chúng các nghiệm chuyển động thẳng: đi ra dọc theo v₁ = (1, 2), đi vào dọc theo v₂ = (1, −2).", facts: () => [["v₁, λ = 3", '(1, 2)'], ["v₂, λ = −1", '(1, −2)']] },
  saRun: { text: "Nghiệm từ (−1.2, 2.6): 0.05e^(3t)v₁ − 1.25e^(−t)v₂.", facts: run(M.SA_TAB, 'saddle', M.SA_T) },
  noField: { text: "Trường của A = [[−3, √2], [√2, −2]].", facts: () => [['eigenvalues', ev(M.A_NO)]] },
  noFamily: { text: "Mọi quỹ đạo kết thúc ở gốc tọa độ, đến tiếp tuyến với v₁.", facts: () => [['type', "nút ổn định"]] },
  noEigen: { text: "v₁ = (1, √2) với λ = −1, hướng chậm; v₂ = (−√2, 1) với λ = −4, hướng nhanh. Chúng vuông góc với nhau, vì A là ma trận đối xứng.", facts: () => [['v₁', '(1, √2)'], ['v₂', '(−√2, 1)']] },
  noRun: { text: "Nghiệm từ (−2.6, 1.2): nó mất nhanh phần v₂, rồi trượt vào dọc theo v₁.", facts: run(M.NO_TAB, 'node', M.NO_T) },
  parabola: { text: "T² = 4D: nơi các trị riêng bằng nhau. Dưới nó chúng là thực, trên nó chúng là phức.", facts: () => [["trên đó", "λ = T/2, hai lần"]] },
  tdAxes: { text: "D = 0 tách các điểm yên ngựa khỏi phần còn lại; T = 0 (phía trên D = 0) tách các điểm chìm khỏi các điểm nguồn và chứa các tâm.", facts: () => [['stable', "T < 0, D > 0"]] },
  tdNow: { text: "Ma trận di chuyển [[T/2, 1], [T²/4 − D, T/2]], được xây dựng để có vết và định thức này.",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['T', ff(T)], ['D', ff(D)], ['eigenvalues', ev(M.matOf(T, D))], ['type', M.kindOf(T, D)]]; } },
  livePortrait: { text: "Chân dung pha của ma trận di chuyển, được vẽ lại mỗi khung hình. Các chấm đỏ chuyển động xuôi theo thời gian; các đường màu xanh là các vectơ riêng, khi chúng là thực.",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['type', M.kindOf(T, D)]]; } },
};
