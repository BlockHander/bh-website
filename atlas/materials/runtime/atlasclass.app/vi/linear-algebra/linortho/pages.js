// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 2) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const XS = M.DATA.map(p => p[0]), YS = M.DATA.map(p => p[1]);
const DA = XS.map(x => [1, x]);

export const PAGES = [
  {
    kicker: "Chương 6", title: "Tính trực giao và bình phương tối thiểu", sub: "điểm gần nhất là điểm vuông góc",
    body: `
      <p class="lede">Năm phép đo, ${M.DATA.map(p => `(${p[0]}, ${p[1]})`).join(', ')}, và không có đường thẳng nào đi qua tất cả. Viết dưới dạng ma trận, hệ cho một đường thẳng ${tex.inline("y = \\beta_0 + \\beta_1 x")} đi qua mọi điểm vô nghiệm. Vậy đường thẳng <i>tốt nhất</i> là gì?</p>
      <p>Hình cho một đường thử xoay qua tâm của dữ liệu và vẽ phần mà nó bỏ lỡ tại mỗi điểm, tức là các <b>phần dư</b>. Câu trả lời chuẩn, <b>bình phương tối thiểu</b>, chọn đường thẳng làm cho tổng các phần dư bình phương nhỏ nhất: ở đây là ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}, với tổng sai số bình phương là ${n(M.SSE)}.</p>
      <p>Đằng sau là một sự thật hình học. Điểm gần nhất của một đường thẳng hay một mặt phẳng so với một điểm cho trước được tìm bằng cách hạ một <b>đường vuông góc</b>, và đại số tuyến tính có thể hạ đường vuông góc trong không gian có số chiều bất kỳ. Legendre công bố phương pháp này năm 1805; Gauss đã dùng nó để dự đoán nơi hành tinh lùn Ceres bị mất dấu sẽ xuất hiện lại, và nó được tìm thấy lại vào cuối năm 1801.</p>
    `,
    cam: cam('open', 13.5, { az: 4, dy: 0.2 }), lit: 'oRes', look: {}, scene: 'open',
    fig: "Đường thử, và phần nó bỏ lỡ",
  },
  {
    kicker: '6.1', title: "Tích vô hướng, độ dài và tính trực giao", sub: "u · v và góc giữa hai vectơ",
    body: `
      <p class="lede"><b>Tích vô hướng</b> (dot product) của <b>u</b> và <b>v</b> trong ${tex.inline('\\mathbb{R}^n')} là ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^T\mathbf{v} = u_1v_1 + \cdots + u_nv_n`)}. Nó cho <b>độ dài</b> ${tex.inline(String.raw`\|\mathbf{v}\| = \sqrt{\mathbf{v} \cdot \mathbf{v}}`)}, <b>khoảng cách</b> ${tex.inline(String.raw`\|\mathbf{u} - \mathbf{v}\|`)}, và góc:</p>
      <div class="eq">${tex(String.raw`\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta`)}</div>
      <p>Trong hình, ${tex.inline(String.raw`\mathbf{u} = ${cv(M.U)}`)} với ${tex.inline(String.raw`\|\mathbf{u}\| = \sqrt{10}`)}, và <b>v</b> có độ dài ${M.VLEN} quay vòng quanh. Tích dương khi θ là góc nhọn, bằng 0 ở góc vuông, và âm khi vượt qua đó. <b>u</b> và <b>v</b> là <b>trực giao</b> khi ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = 0`)}, như với ${tex.inline(String.raw`\langle -1, 3\rangle`)}: ${tex.inline('3(-1) + 1(3) = 0')}. Khi đó định lý Pythagoras đúng: ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`)}.</p>
      <p>Hai bất đẳng thức suy ra từ công thức góc: ${tex.inline(String.raw`|\mathbf{u} \cdot \mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`)} (Cauchy–Schwarz) và ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|`)} (bất đẳng thức tam giác).</p>
      <p>Tập hợp mọi vectơ trực giao với một không gian con <i>W</i> là <b>phần bù trực giao</b> ${tex.inline('W^\\perp')} của nó, cũng là một không gian con; trong hình, đường xám là phần bù của Span{<b>u</b>}. Mỗi phương trình của ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} nói rằng một hàng của <i>A</i> trực giao với <b>x</b>, do đó</p>
      <div class="eq">${tex(String.raw`(\operatorname{Row} A)^\perp = \operatorname{Nul} A, \qquad (\operatorname{Col} A)^\perp = \operatorname{Nul} A^T`)}</div>
      <p>Đó là lý do trong chương 4, đường không gian nghiệm của một ma trận đối xứng vuông góc với không gian cột của nó.</p>
    `,
    cam: cam('inner', 11, { az: 4, dy: 0.2 }), lit: 'iV', look: {}, scene: 'inner',
    fig: "u · v đổi dấu tại góc vuông",
  },
  {
    kicker: '6.2', title: "Phép chiếu trực giao lên một đường thẳng", sub: "ŷ = (y · u / u · u) u",
    body: `
      <p class="lede">Cho một <b>u</b> khác 0, mọi <b>y</b> đều tách thành một phần dọc theo <b>u</b> và một phần trực giao với nó: ${tex.inline(String.raw`\mathbf{y} = \hat{\mathbf{y}} + \mathbf{z}`)}. Yêu cầu ${tex.inline(String.raw`(\mathbf{y} - c\mathbf{u}) \cdot \mathbf{u} = 0`)} cho ta bội số:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{\mathbf{y} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\,\mathbf{u}`)}</div>
      <p>Với ${tex.inline(String.raw`\mathbf{y} = ${cv(M.PY)}`)} và ${tex.inline(String.raw`\mathbf{u} = ${cv(M.PU)}`)}: ${tex.inline(String.raw`\mathbf{y} \cdot \mathbf{u} = 5`)} và ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{u} = 5`)}, nên ${tex.inline(String.raw`\hat{\mathbf{y}} = ${cv(M.PYH)}`)} và ${tex.inline(String.raw`\mathbf{z} = ${cv(M.PZ)}`)}. Kiểm tra: ${tex.inline(String.raw`\mathbf{z} \cdot \mathbf{u} = -2 + 2 = 0`)}. Khoảng cách từ <b>y</b> đến đường thẳng là ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt5`)}.</p>
      <p>Trong hình <b>y</b> di chuyển, và ŷ chạy theo trên đường thẳng sao cho đoạn <b>z</b> nét đứt luôn gặp nó ở một góc vuông.</p>
      <p>Phép chiếu đơn giản nhất với một <b>cơ sở trực giao</b>, tức là một cơ sở có các vectơ đôi một trực giao. Khi đó các trọng số của mọi <b>y</b> đến thẳng từ các tích vô hướng, ${tex.inline(String.raw`c_j = \frac{\mathbf{y} \cdot \mathbf{u}_j}{\mathbf{u}_j \cdot \mathbf{u}_j}`)}, mà không cần khử hàng. Nếu các vectơ còn có độ dài 1 thì cơ sở là <b>trực chuẩn</b>, và một ma trận <i>U</i> có các cột trực chuẩn thì ${tex.inline("U^TU = I")}: nó bảo toàn độ dài và góc, ${tex.inline(String.raw`\|U\mathbf{x}\| = \|\mathbf{x}\|`)}. Một ma trận vuông như vậy là một <b>ma trận trực giao</b>, với ${tex.inline("U^{-1} = U^T")}.</p>
    `,
    cam: cam('pline', 10.5, { az: 4, dy: 0.2 }), lit: 'pHat', look: {}, scene: 'pline',
    fig: "ŷ là nơi đường vuông góc từ y chạm xuống",
  },
  {
    kicker: '6.3', title: "Các phép chiếu trực giao", sub: "xấp xỉ tốt nhất trong một không gian con",
    body: `
      <p class="lede">Điều tương tự đúng cho mọi không gian con <i>W</i> có một cơ sở trực giao ${tex.inline(String.raw`\{\mathbf{u}_1, \dots, \mathbf{u}_p\}`)}: chiếu lên từng vectơ cơ sở rồi cộng lại.</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y} = \frac{\mathbf{y} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 + \cdots + \frac{\mathbf{y} \cdot \mathbf{u}_p}{\mathbf{u}_p \cdot \mathbf{u}_p}\mathbf{u}_p`)}</div>
      <p>Mặt phẳng trong hình được sinh bởi ${tex.inline(String.raw`\mathbf{u}_1 = ${cv(M.W1)}`)} và ${tex.inline(String.raw`\mathbf{u}_2 = ${cv(M.W2)}`)}, hai vectơ này trực giao (${tex.inline('-4 + 5 - 1 = 0')}). Với ${tex.inline(String.raw`\mathbf{y} = ${cv(M.WY)}`)},</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{9}{30}\mathbf{u}_1 + \frac{3}{6}\mathbf{u}_2 = ${cv(M.WYH)}, \qquad \mathbf{z} = \mathbf{y} - \hat{\mathbf{y}} = ${cv(M.WZ)}`)}</div>
      <p>và <b>z</b> trực giao với cả ${tex.inline('\\mathbf{u}_1')} lẫn ${tex.inline('\\mathbf{u}_2')}, nên trực giao với cả mặt phẳng.</p>
      <p><b>Định lý xấp xỉ tốt nhất.</b> ŷ là điểm của <i>W</i> gần <b>y</b> nhất: ${tex.inline(String.raw`\|\mathbf{y} - \hat{\mathbf{y}}\| < \|\mathbf{y} - \mathbf{v}\|`)} với mọi <b>v</b> khác trong <i>W</i>. Lý do là Pythagoras: ${tex.inline(String.raw`\mathbf{y} - \mathbf{v} = (\mathbf{y} - \hat{\mathbf{y}}) + (\hat{\mathbf{y}} - \mathbf{v})`)}, tổng của hai phần trực giao, nên bình phương độ dài của nó bằng tổng các bình phương độ dài của chúng. Ở đây khoảng cách từ <b>y</b> đến mặt phẳng là ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt{9.8} \approx ${M.norm(M.WZ).toFixed(2)}`)}.</p>
      <p>Với một cơ sở trực chuẩn làm các cột của <i>U</i>, công thức trở thành ${tex.inline(String.raw`\operatorname{proj}_W \mathbf{y} = UU^T\mathbf{y}`)}.</p>
    `,
    cam: cam('pplane', 11, { az: -30, el: 38, dy: 0.3 }), lit: 'wHat', look: {}, scene: 'pplane',
    fig: "y, bóng ŷ của nó trong mặt phẳng, và z đứng thẳng lên",
  },
  {
    kicker: '6.4', title: "Quá trình Gram–Schmidt", sub: "làm cho một cơ sở trở nên trực giao",
    body: `
      <p class="lede">Mọi cơ sở đều có thể làm cho trực giao: giữ vectơ đầu tiên, rồi từ mỗi vectơ sau trừ đi phép chiếu của nó lên các vectơ đã dựng. Với ${tex.inline(String.raw`\mathbf{x}_1 = ${cv(M.X1)}`)} và ${tex.inline(String.raw`\mathbf{x}_2 = ${cv(M.X2)}`)}:</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 = \mathbf{x}_1, \qquad \mathbf{v}_2 = \mathbf{x}_2 - \frac{\mathbf{x}_2 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 = ${cv(M.X2)} - \frac{4}{5}${cv(M.X1)} = ${cv(M.GV2)}`)}</div>
      <p>Kiểm tra: ${tex.inline(String.raw`\mathbf{v}_1 \cdot \mathbf{v}_2 = -1.2 + 1.2 = 0`)}. Trong hình, ${tex.inline('\\mathbf{x}_2')} bỏ lại bóng của nó trên ${tex.inline('\\mathbf{x}_1')} và đứng lên ở một góc vuông. Không gian sinh không bao giờ đổi: ${tex.inline('\\mathbf{v}_2')} là một tổ hợp của ${tex.inline('\\mathbf{x}_1')} và ${tex.inline('\\mathbf{x}_2')}.</p>
      <p>Với nhiều vectơ hơn, mỗi ${tex.inline('\\mathbf{v}_k')} mới trừ đi phép chiếu của nó lên mọi ${tex.inline('\\mathbf{v}_j')} trước đó. Chia mỗi vectơ cho độ dài của nó thì được một cơ sở trực chuẩn: ở đây là ${tex.inline(String.raw`\mathbf{q}_1 = \tfrac{1}{\sqrt5}${cv(M.X1)}`)} và ${tex.inline(String.raw`\mathbf{q}_2 = \tfrac{1}{\sqrt5}${cv([-1, 2])}`)}.</p>
      <p><b>Phân rã QR.</b> Ghi lại quá trình dưới dạng ma trận cho ta ${tex.inline("A = QR")}, với các cột của <i>Q</i> trực chuẩn và <i>R</i> là tam giác trên, ${tex.inline("R = Q^TA")}:</p>
      <div class="eq">${tex(String.raw`${mt([M.X1, M.X2].map((_, i) => [M.X1[i], M.X2[i]]))} = \begin{bmatrix} \frac{2}{\sqrt5} & -\frac{1}{\sqrt5} \\ \frac{1}{\sqrt5} & \frac{2}{\sqrt5} \end{bmatrix}\begin{bmatrix} \sqrt5 & \frac{4}{\sqrt5} \\ 0 & \frac{3}{\sqrt5} \end{bmatrix}`)}</div>
      <p>Máy tính dùng QR để giải các bài toán bình phương tối thiểu và để tìm các giá trị riêng.</p>
    `,
    cam: cam('gram', 10, { az: 4, dy: 0.2 }), lit: 'gV2', look: {}, scene: 'gram',
    fig: "x₂ mất bóng của nó trên x₁ và đứng ở một góc vuông",
  },
  {
    kicker: '6.5', title: "Bình phương tối thiểu", sub: "các phương trình chuẩn tắc A<sup>T</sup>Ax̂ = A<sup>T</sup>b",
    body: `
      <p class="lede">Khi ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} vô nghiệm, điều tốt nhất tiếp theo là một ${tex.inline('\\hat{\\mathbf{x}}')} làm cho ${tex.inline('A\\hat{\\mathbf{x}}')} gần <b>b</b> nhất có thể: một <b>nghiệm bình phương tối thiểu</b>. ${tex.inline('A\\hat{\\mathbf{x}}')} chạy khắp Col <i>A</i>, nên theo 6.3 điểm gần nhất là hình chiếu của <b>b</b>, và sai số ${tex.inline(String.raw`\mathbf{b} - A\hat{\mathbf{x}}`)} trực giao với mọi cột của <i>A</i>. Điều đó nói rằng ${tex.inline(String.raw`A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}`)}:</p>
      <div class="eq">${tex(String.raw`A^TA\hat{\mathbf{x}} = A^T\mathbf{b}`)}</div>
      <p>Đây là các <b>phương trình chuẩn tắc</b>. Với một đường thẳng ${tex.inline("y = \\beta_0 + \\beta_1x")} qua dữ liệu (giả định) ở phần mở đầu, <i>A</i> có một cột các số 1 và một cột các giá trị <i>x</i>:</p>
      <div class="eq">${tex(String.raw`A = ${mt(DA)}, \quad \mathbf{y} = ${cv(YS)}, \quad A^TA = ${mt(M.ATA)}, \quad A^T\mathbf{y} = ${cv(M.ATY)}`)}</div>
      <p>Giải ${tex.inline(String.raw`${mt(M.ATA)}\boldsymbol\beta = ${cv(M.ATY)}`)} cho ${tex.inline(`\\beta_0 = ${M.B0},\\ \\beta_1 = ${M.B1}`)}: đường thẳng ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}. Các phần dư của nó là −0.4, 0.8, −1, 1.2 và −0.6; tổng bình phương của chúng là ${n(M.SSE)}.</p>
      <p>Hình vẽ mỗi phần dư bình phương thành một hình vuông thật. Khi đường thử xoay, tổng diện tích tăng lên ở cả hai phía của đường xanh lam và nhỏ nhất ngay trên nó. Cùng các phương trình chuẩn tắc đó khớp được parabol, mặt phẳng và mọi mô hình tuyến tính theo các hệ số chưa biết của nó.</p>
    `,
    cam: cam('lsq', 13.5, { az: 4, dy: 0.2 }), lit: 'lSq', look: {}, scene: 'lsq',
    fig: "Các hình vuông nhỏ nhất nằm trên đường bình phương tối thiểu",
  },
  {
    kicker: '6.6', title: "Ma trận đối xứng và SVD", sub: "mọi ma trận là một phép quay, một phép kéo giãn và một phép quay",
    body: `
      <p class="lede">Một ma trận <b>đối xứng</b> (${tex.inline("A^T = A")}) có các vectơ riêng tốt nhất có thể. <b>Định lý phổ</b>: các giá trị riêng của nó là số thực, các vectơ riêng ứng với các giá trị riêng khác nhau thì trực giao, và nó có thể viết thành ${tex.inline("A = PDP^T")} với <i>P</i> trực giao. Nó kéo giãn không gian dọc theo các trục vuông góc.</p>
      <p>Mọi ma trận, vuông hay không, đều được xử lý như vậy thông qua ma trận đối xứng ${tex.inline('A^TA')}. Với ${tex.inline(String.raw`A = ${mt(M.SA)}`)},</p>
      <div class="eq">${tex(String.raw`A^TA = ${mt(M.SATA)}, \quad \text{eigenvalues } 45 \text{ and } 5, \quad \mathbf{v}_1 = \tfrac{1}{\sqrt2}${cv([1, 1])},\ \mathbf{v}_2 = \tfrac{1}{\sqrt2}${cv([1, -1])}`)}</div>
      <p>Các <b>giá trị kỳ dị</b> là các căn bậc hai, ${tex.inline(String.raw`\sigma_1 = \sqrt{45} = 3\sqrt5 \approx ${M.SIG[0].toFixed(2)}`)} và ${tex.inline(String.raw`\sigma_2 = \sqrt5 \approx ${M.SIG[1].toFixed(2)}`)}. Các vectơ vuông góc ${tex.inline("\\mathbf{v}_1, \\mathbf{v}_2")} đi đến các vectơ vuông góc ${tex.inline(String.raw`A\mathbf{v}_i = \sigma_i\mathbf{u}_i`)}, với ${tex.inline(String.raw`\mathbf{u}_1 = \tfrac{1}{\sqrt{10}}${cv([1, 3])}`)} và ${tex.inline(String.raw`\mathbf{u}_2 = \tfrac{1}{\sqrt{10}}${cv([3, -1])}`)}: các trục của hình elip trong hình. Đó là <b>phân rã giá trị kỳ dị</b>:</p>
      <div class="eq">${tex(String.raw`A = U\Sigma V^T, \qquad \Sigma = \begin{bmatrix} 3\sqrt5 & 0 \\ 0 & \sqrt5 \end{bmatrix}`)}</div>
      <p>Đọc từ phải sang trái: ${tex.inline('V^T')} quay, Σ kéo giãn dọc theo các trục, <i>U</i> lại quay. Mọi ma trận <i>m</i> × <i>n</i> đều có một SVD. Chỉ giữ lại các giá trị kỳ dị lớn nhất cho ta xấp xỉ hạng thấp tốt nhất của một ma trận, đó là cách SVD nén hình ảnh và tìm các phương chính trong dữ liệu (phân tích thành phần chính).</p>
    `,
    cam: cam('svd', 13.5, { az: 4, dy: 0.2 }), lit: 'vAxes', look: {}, scene: 'svd',
    fig: "Các vectơ vuông góc v₁, v₂ của đường tròn đi đến các trục của hình elip",
  },
];

export const PLATES = {
  oData: { text: "Năm điểm, dữ liệu giả định. Một đường thẳng đi qua tất cả sẽ giải được một hệ vô nghiệm.", facts: () => [["x̄, ȳ", `${M.XBAR}, ${M.YBAR}`]] },
  oLine: { text: "Một đường thử qua (2, 3), hệ số góc của nó dao động quanh 0.8, hệ số góc bình phương tối thiểu.", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [['line', `y = ${g(b0)} + ${g(b1)}x`], ["tổng bình phương", g(M.sse(b0, b1))]]; } },
  oRes: { text: "Các phần dư, yᵢ − ŷᵢ. Bình phương tối thiểu làm cực tiểu tổng bình phương của chúng, tốt nhất là 3.6.", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [["tổng bình phương", g(M.sse(b0, b1))], ["nhỏ nhất có thể", g(M.SSE)]]; } },
  iPerp: { text: "Span{u}⊥: mọi v thỏa u · v = 0, đường thẳng qua ⟨−1, 3⟩.", facts: () => [["u · ⟨−1, 3⟩", '0']] },
  iU: { text: "u = ⟨3, 1⟩.", facts: () => [['‖u‖', '√10 ≈ 3.16']] },
  iV: { text: "v, độ dài 2, đang quay. u · v = ‖u‖‖v‖cos θ: dương với θ nhọn, bằng 0 tại 90°, âm khi vượt qua.", facts: s => { const v = M.vAt(P('inner', s)); return [['v', ang(v)], ["u · v", g(M.dot(M.U, v))], ['θ', `${g(M.angleDeg(M.U, v), 1)}°`]]; } },
  pLine: { text: "Đường thẳng L được sinh bởi u = ⟨2, 1⟩.", facts: () => [["u · u", '5']] },
  pY: { text: "y, di chuyển quanh ⟨1, 3⟩.", facts: s => [['y', ang(M.yAt(P('pline', s)))]] },
  pHat: { text: "ŷ = (y · u / u · u) u: điểm của L gần y nhất.", facts: s => { const y = M.yAt(P('pline', s)); return [["y · u", g(M.dot(y, M.PU))], ['ŷ', ang(M.proj(y, M.PU))]]; } },
  pZ: { text: "z = y − ŷ, phần của y trực giao với L. Độ dài của nó là khoảng cách từ y đến L.", facts: s => { const y = M.yAt(P('pline', s)), z = M.sub(y, M.proj(y, M.PU)); return [['z', ang(z)], ["z · u", g(M.dot(z, M.PU))], ['‖z‖', g(M.norm(z))]]; } },
  wPlane: { text: "Mặt phẳng W được sinh bởi các vectơ trực giao u₁ = ⟨2, 5, −1⟩ và u₂ = ⟨−2, 1, 1⟩ (vẽ ngắn lại).", facts: () => [["u₁ · u₂", '0']] },
  wY: { text: "y, đi lên đi xuống qua ⟨1, 2, 3⟩ vuông góc với mặt phẳng. Bóng ŷ của nó đứng yên.", facts: s => [['y', ang(M.wyAt(P('pplane', s)))]] },
  wHat: { text: "ŷ = (9/30)u₁ + (3/6)u₂ = ⟨−0.4, 2, 0.2⟩, điểm của W gần y nhất.", facts: () => [['ŷ', ang(M.WYH)]] },
  wZ: { text: "z = y − ŷ, trực giao với u₁ và u₂. Tại y = ⟨1, 2, 3⟩ nó là ⟨1.4, 0, 2.8⟩, độ dài √9.8.", facts: s => { const y = M.wyAt(P('pplane', s)), z = M.sub(y, M.WYH); return [["z · u₁", g(M.dot(z, M.W1))], ["z · u₂", g(M.dot(z, M.W2))], ['‖z‖', g(M.norm(z))]]; } },
  gLine: { text: "x₁ = ⟨2, 1⟩, được giữ làm v₁, và đường thẳng mà nó sinh ra.", facts: () => [['v₁', '⟨2, 1⟩']] },
  gX2: { text: "x₂ = ⟨1, 2⟩, tạo với x₁ một góc khoảng 37°.", facts: () => [["x₁ · x₂", '4']] },
  gShadow: { text: "Hình chiếu của x₂ lên x₁: (4/5)x₁ = ⟨1.6, 0.8⟩.", facts: () => [['coefficient', '4/5']] },
  gV2: { text: "x₂ trừ đi (một phần của) bóng của nó. Khi trừ hết, v₂ = ⟨−0.6, 1.2⟩, trực giao với v₁.", facts: s => { const v = M.gramAt(P('gram', s)); return [['v₂', ang(v)], ["v₁ · v₂", g(M.dot(M.X1, v))]]; } },
  lData: { text: "Năm điểm dữ liệu.", facts: () => [['n', '5']] },
  lBest: { text: "ŷ = 1.4 + 0.8x, từ A<sup>T</sup>Aβ = A<sup>T</sup>y.", facts: () => [['β₀', `${M.B0}`], ['β₁', `${M.B1}`], ["tổng bình phương", g(M.SSE)]] },
  lTrial: { text: "Một đường thử qua (2, 3).", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [['slope', g(b1)]]; } },
  lSq: { text: "Mỗi phần dư được vẽ thành một hình vuông. Tổng diện tích của chúng là tổng các phần dư bình phương.", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [["tổng diện tích", g(M.sse(b0, b1))], ["nhỏ nhất có thể", g(M.SSE)]]; } },
  vCircle: { text: "Đường tròn đơn vị (xám) và ảnh của nó (đỏ) qua ma trận ở thời điểm hiện tại, từ I đến A = [[3, 0], [4, 5]].", facts: s => { const B = M.svdAt(P('svd', s)); return [['matrix', JSON.stringify(B.map(r => r.map(x => +x.toFixed(2))))]]; } },
  vAxes: { text: "Ảnh của v₁ = ⟨1, 1⟩/√2 và v₂ = ⟨1, −1⟩/√2. Ở mức đầy đủ, chúng là σ₁u₁ và σ₂u₂: vuông góc, là các trục của hình elip.", facts: s => { const B = M.svdAt(P('svd', s)), p = M.app(B, M.SV[0]), q = M.app(B, M.SV[1]); return [['‖Av₁‖', g(M.norm(p))], ['‖Av₂‖', g(M.norm(q))], ["Av₁ · Av₂", g(M.dot(p, q))]]; } },
};
