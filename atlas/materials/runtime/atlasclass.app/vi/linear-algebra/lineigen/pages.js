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
const fr = x => { for (const d of [1, 2, 3, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.A;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Giá trị riêng và vectơ riêng", sub: "những phương mà ma trận chỉ kéo giãn",
    body: `
      <p class="lede">Cho một vectơ <b>x</b> đi một vòng quanh đường tròn đơn vị và quan sát ${tex.inline(String.raw`A\mathbf{x}`)} với ${tex.inline(String.raw`A = ${mt(A)}`)}. Ảnh chạy quanh một hình elip, và hầu như luôn chỉ theo một phương khác với <b>x</b>: ma trận đã quay nó.</p>
      <p>Hầu như luôn như vậy. Dọc theo ${tex.inline(String.raw`\langle 1, 1\rangle`)}, ${tex.inline(String.raw`A\mathbf{x}`)} chỉ cùng chiều với <b>x</b>, dài gấp năm lần; dọc theo ${tex.inline(String.raw`\langle 1, -2\rangle`)}, dài gấp đôi. Những phương đó là các <b>vectơ riêng</b> (tiếng Đức <i>eigen</i>, "của riêng") của ma trận, còn 5 và 2 là các <b>giá trị riêng</b> của nó.</p>
      <p>Theo những phương đó, một ma trận phức tạp tác động như phép nhân thông thường với một số. Điều đó làm cho các lũy thừa trở nên dễ tính, nên các giá trị riêng quyết định các quá trình lặp đi lặp lại sẽ kết thúc ở đâu: quần thể, dao động, thời tiết, xếp hạng các trang web.</p>
    `,
    cam: cam('open', 12.5, { az: 4, dy: 0.2 }), lit: 'oX', look: {}, scene: 'open',
    fig: "Ax chỉ thẳng hàng với x trên các đường xanh lam",
  },
  {
    kicker: '5.1', title: "Vectơ riêng và giá trị riêng", sub: "Ax = λx",
    body: `
      <p class="lede">Một <b>vectơ riêng</b> của ma trận <i>A</i> cấp <i>n</i> × <i>n</i> là một vectơ <b>khác 0</b> <b>x</b> thỏa ${tex.inline(String.raw`A\mathbf{x} = \lambda\mathbf{x}`)} với một vô hướng λ nào đó, và λ khi đó là một <b>giá trị riêng</b> của <i>A</i>. (Vectơ không bị loại trừ, vì ${tex.inline(String.raw`A\mathbf{0} = \lambda\mathbf{0}`)} với mọi λ.)</p>
      <p>Kiểm tra chỉ cần một phép nhân:</p>
      <div class="eq">${tex(String.raw`${mt(A)}${cv(M.V1)} = ${cv(M.app(A, M.V1))} = ${M.L1}${cv(M.V1)}, \qquad ${mt(A)}${cv(M.V2)} = ${cv(M.app(A, M.V2))} = ${M.L2}${cv(M.V2)}`)}</div>
      <p>Tìm các vectơ riêng ứng với một λ đã biết là giải ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)}. Với λ = 5, ${tex.inline(String.raw`A - 5I = ${mt(M.minusL(5))}`)}, mà cả hai hàng đều cho ${tex.inline("x_1 = x_2")}. Các nghiệm tạo thành không gian nghiệm của ${tex.inline("A - \\lambda I")}, một không gian con gọi là <b>không gian riêng</b> ứng với λ: ở đây là đường thẳng đi qua ${tex.inline(String.raw`\langle 1, 1\rangle`)}.</p>
      <p>Hình đưa mười hai vectơ từ <b>x</b> đến <i>A</i><b>x</b>. Mười vectơ trong số đó quay đi khi chúng dài ra; bốn vectơ nằm trên các đường xanh lam chỉ bị kéo giãn. Và λ = 0 là một giá trị riêng đúng khi ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} có nghiệm khác 0, tức là khi <i>A</i> không khả nghịch.</p>
      <p>Các vectơ riêng ứng với các giá trị riêng khác nhau luôn độc lập tuyến tính. Với ma trận <b>tam giác</b>, các giá trị riêng là các phần tử trên đường chéo.</p>
    `,
    cam: cam('eig', 12.5, { az: 4, dy: 0.2 }), lit: 'eVecs', look: {}, scene: 'eig',
    fig: "Hầu hết các vectơ bị quay; vectơ riêng chỉ bị kéo giãn",
  },
  {
    kicker: '5.2', title: "Phương trình đặc trưng", sub: "det(A − λI) = 0",
    body: `
      <p class="lede">λ là một giá trị riêng đúng khi ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)} có nghiệm khác 0, điều này xảy ra đúng khi ${tex.inline("A - \\lambda I")} không khả nghịch:</p>
      <div class="eq">${tex(String.raw`\det(A - \lambda I) = 0`)}</div>
      <p>Đây là <b>phương trình đặc trưng</b>. Với ma trận của chúng ta,</p>
      <div class="eq">${tex(String.raw`\det\begin{bmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{bmatrix} = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - ${M.TR}\lambda + ${M.DET} = (\lambda - ${M.L2})(\lambda - ${M.L1})`)}</div>
      <p>nên các giá trị riêng là ${M.L2} và ${M.L1}. Hình cho λ trượt từ 0 đến ${M.LMAX}. Bên trái, các cột của ${tex.inline("A - \\lambda I")} căng ra một hình bình hành có diện tích có dấu ${tex.inline('p(\\lambda)')}; bên phải, ${tex.inline('p(\\lambda)')} được vẽ đồ thị. Tại λ = ${M.L2} và λ = ${M.L1}, hình bình hành suy biến thành một đoạn thẳng và đồ thị cắt trục hoành.</p>
      <p>Với ma trận 2 × 2, ${tex.inline(String.raw`p(\lambda) = \lambda^2 - (\operatorname{tr} A)\lambda + \det A`)}, trong đó <b>vết</b> tr <i>A</i> là tổng các phần tử trên đường chéo: các giá trị riêng có tổng bằng vết (${M.L2} + ${M.L1} = ${M.TR}) và có tích bằng định thức (${M.L2} × ${M.L1} = ${M.DET}). Một ma trận <i>n</i> × <i>n</i> có một đa thức bậc <i>n</i>, nên có nhiều nhất <i>n</i> giá trị riêng; một nghiệm lặp lại được tính theo <b>bội</b> của nó.</p>
      <p>Hai ma trận là <b>đồng dạng</b> nếu ${tex.inline("B = P^{-1}AP")} với một ma trận khả nghịch <i>P</i> nào đó. Các ma trận đồng dạng có cùng đa thức đặc trưng, do đó có cùng các giá trị riêng.</p>
    `,
    cam: cam('char', 20, { az: 3, dx: 0.35, dy: 0.2 }), lit: 'cPar', look: {}, scene: 'char',
    fig: "Diện tích det(A − λI) bằng 0 tại λ = 2 và 5",
  },
  {
    kicker: '5.3', title: "Chéo hóa", sub: "A = PDP⁻¹",
    body: `
      <p class="lede">Nếu một ma trận <i>n</i> × <i>n</i> có <i>n</i> vectơ riêng độc lập, hãy đặt chúng vào các cột của <i>P</i> và đặt các giá trị riêng, theo cùng thứ tự, lên đường chéo của <i>D</i>. Khi đó ${tex.inline("AP = PD")}, theo từng cột, nên</p>
      <div class="eq">${tex(String.raw`A = PDP^{-1}: \quad ${mt(A)} = ${mt(M.P)}${mt(M.D)}${mf(M.PI)}`)}</div>
      <p>Đọc từ phải sang trái: ${tex.inline('P^{-1}')} tìm tọa độ của một vectơ trong cơ sở vectơ riêng, <i>D</i> kéo giãn mỗi tọa độ theo giá trị riêng của nó, và <i>P</i> đưa kết quả trở lại tọa độ chuẩn. Trong hình, ô trên ${tex.inline(String.raw`\tfrac12\mathbf{v}_1`)} và ${tex.inline(String.raw`\tfrac12\mathbf{v}_2`)} bị kéo giãn ${M.L1} lần theo một phương và ${M.L2} lần theo phương kia, và không bao giờ bị trượt: trong cơ sở vectơ riêng, <i>A</i> là ma trận chéo.</p>
      <p>Lợi ích là các lũy thừa. ${tex.inline("A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}")}, và tổng quát</p>
      <div class="eq">${tex(String.raw`A^k = PD^kP^{-1}, \qquad D^k = \begin{bmatrix} ${M.L1}^k & 0 \\ 0 & ${M.L2}^k \end{bmatrix}`)}</div>
      <p>nên ${tex.inline('A^{10}')} chỉ tốn hai phép nhân ma trận thay vì chín. Một ma trận <i>n</i> × <i>n</i> có <i>n</i> giá trị riêng phân biệt luôn chéo hóa được. Ma trận có giá trị riêng lặp lại thì có thể không: ${tex.inline(String.raw`\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}`)} có λ = 1 hai lần nhưng chỉ có một vectơ riêng độc lập, nên không chéo hóa được.</p>
    `,
    cam: cam('diag', 12, { az: 4, dy: 0.2 }), lit: 'dCell', look: {}, scene: 'diag',
    fig: "Trong cơ sở vectơ riêng, A chỉ kéo giãn: 5 lần và 2 lần",
  },
  {
    kicker: '5.4', title: "Trị riêng phức", sub: "phép quay, được ngụy trang",
    body: `
      <p class="lede">Một phép quay của mặt phẳng không để yên phương nào, nên nó không có vectơ riêng thực. Thay vào đó, phương trình đặc trưng của nó có nghiệm phức. Trường hợp điển hình là</p>
      <div class="eq">${tex(String.raw`C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}, \qquad \lambda = a \pm bi`)}</div>
      <p>vì ${tex.inline(String.raw`\det(C - \lambda I) = (a - \lambda)^2 + b^2`)}, bằng 0 khi ${tex.inline(String.raw`a - \lambda = \pm bi`)}. Viết ${tex.inline(String.raw`r = |\lambda| = \sqrt{a^2 + b^2}`)} và gọi φ là góc của điểm (<i>a</i>, <i>b</i>): khi đó <i>C</i> là phép quay một góc φ rồi nhân tỉ lệ với <i>r</i>.</p>
      <p>Hình lấy ${tex.inline(String.raw`C = ${mt(M.C)}`)}, với ${tex.inline(`\\lambda = ${M.CA} \\pm ${M.CB}i`)}, ${tex.inline(String.raw`r = \sqrt{0.89} \approx ${M.CR.toFixed(3)}`)} và ${tex.inline(String.raw`\varphi = \arctan(0.5/0.8) \approx ${M.CPHI.toFixed(0)}^\circ`)}. Xuất phát từ ${tex.inline(String.raw`\mathbf{x}_0 = ${cv(M.X0)}`)}, mỗi bước quay ${M.CPHI.toFixed(0)}° và co lại ${M.CR.toFixed(3)}: các điểm xoắn ốc vào gốc tọa độ. Sau ${M.STEPS} bước, độ dài là ${tex.inline(String.raw`3(${M.CR.toFixed(3)})^{${M.STEPS}} \approx ${M.norm(M.ORBIT.at(-1)).toFixed(2)}`)}.</p>
      <p>Đó là bức tranh tổng quát cho một ma trận thực 2 × 2 có giá trị riêng phức: trong một cơ sở thích hợp, nó là phép quay kèm nhân tỉ lệ. Với ${tex.inline("|\\lambda| < 1")}, các lũy thừa của nó xoắn ốc vào trong, với ${tex.inline("|\\lambda| > 1")} chúng xoắn ốc ra ngoài, và với ${tex.inline("|\\lambda| = 1")} chúng đi vòng mãi trên một đường cong kín. Các giá trị riêng phức của một ma trận thực luôn đi thành từng cặp liên hợp.</p>
    `,
    cam: cam('cplx', 12, { az: 4, dy: 0.2 }), lit: 'xOrbit', look: {}, scene: 'cplx',
    fig: "Quay 32°, co lại còn 0.943: một đường xoắn ốc",
  },
  {
    kicker: '5.5', title: "Hệ động lực rời rạc", sub: "nơi các bước lặp lại dần ổn định",
    body: `
      <p class="lede">Một <b>hệ động lực rời rạc</b> là ${tex.inline(String.raw`\mathbf{x}_{k+1} = A\mathbf{x}_k`)}: trạng thái sau mỗi bước bằng ma trận nhân với trạng thái trước đó. Nếu ${tex.inline(String.raw`\mathbf{x}_0 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2`)} trong một cơ sở vectơ riêng thì</p>
      <div class="eq">${tex(String.raw`\mathbf{x}_k = c_1\lambda_1^k\mathbf{v}_1 + c_2\lambda_2^k\mathbf{v}_2`)}</div>
      <p>nên về lâu dài giá trị riêng lớn nhất thắng thế, và vectơ riêng của nó là phương mà hệ ổn định về.</p>
      <p>Một <b>chuỗi Markov</b> là phiên bản xác suất. Giả sử một ngày nắng được theo sau bởi một ngày nắng với xác suất 0.9, và một ngày mưa được theo sau bởi một ngày nắng với xác suất 0.5 (các số giả định). Với trạng thái ${tex.inline(String.raw`\mathbf{x} = \langle \text{sunny}, \text{rainy}\rangle`)},</p>
      <div class="eq">${tex(String.raw`P = ${mt(M.MK)}, \qquad \mathbf{x}_{k+1} = P\mathbf{x}_k`)}</div>
      <p>Mỗi cột của một <b>ma trận ngẫu nhiên</b> như <i>P</i> là một vectơ xác suất, nên λ = 1 luôn là một giá trị riêng. Vectơ riêng của nó, được chuẩn hóa để có tổng bằng 1, là <b>trạng thái dừng</b>: ${tex.inline(String.raw`P\mathbf{q} = \mathbf{q}`)} cho ${tex.inline("0.1q_1 = 0.5q_2")}, do đó ${tex.inline(String.raw`\mathbf{q} = \langle \tfrac56, \tfrac16\rangle`)}. Giá trị riêng còn lại là ${tex.inline(`\\operatorname{tr} P - 1 = ${g(M.L_2)}`)}, nên xuất phát từ một ngày mưa, khoảng cách đến <b>q</b> co lại theo hệ số 0.4 mỗi ngày: ${tex.inline(String.raw`\langle 0, 1\rangle \to \langle 0.5, 0.5\rangle \to \langle 0.7, 0.3\rangle \to \langle 0.78, 0.22\rangle \to \cdots`)}. Về lâu dài, cứ 6 ngày thì có 5 ngày nắng, dù hôm nay thế nào.</p>
      <p>Cách xếp hạng trang web ban đầu của Google, <b>PageRank</b> (Brin và Page, 1998), là trạng thái dừng của một chuỗi Markov: một người lướt web tưởng tượng thường đi theo một liên kết ngẫu nhiên từ trang hiện tại và thỉnh thoảng nhảy đến một trang ngẫu nhiên. Thứ hạng của một trang là phần thời gian dài hạn mà người lướt web ở đó.</p>
    `,
    cam: cam('markov', 13.5, { az: 4, dy: 0.2 }), lit: 'mNow', look: {}, scene: 'markov',
    fig: "Từ một ngày mưa, dự báo ổn định về ⟨5/6, 1/6⟩",
  },
];

export const PLATES = {
  oCircle: { text: "Đường tròn đơn vị (xám) và ảnh của nó qua A (đỏ): một hình elip. Trục dài của nó không nằm dọc theo vectơ riêng nào.", facts: () => [['A', '[[4, 1], [2, 3]]']] },
  oEig: { text: "Các đường thẳng qua ⟨1, 1⟩ và ⟨1, −2⟩. Khi x nằm trên một trong hai đường đó, Ax cũng nằm trên đó.", facts: () => [["dọc theo ⟨1, 1⟩", "Ax = 5x"], ["dọc theo ⟨1, −2⟩", "Ax = 2x"]] },
  oX: { text: "x trên đường tròn đơn vị (mực) và Ax (đỏ). Góc giữa chúng chỉ bằng 0 trên các phương riêng.", facts: s => { const x = M.circ(P('open', s)); return [['x', ang(x)], ["Ax", ang(M.app(A, x))], ['turn', `${g(M.turn(x), 1)}°`]]; } },
  eLines: { text: "Các không gian riêng: Nul(A − 5I), đường thẳng qua ⟨1, 1⟩, và Nul(A − 2I), đường thẳng qua ⟨1, −2⟩.", facts: () => [["λ = 5", "Span{⟨1, 1⟩}"], ["λ = 2", "Span{⟨1, −2⟩}"]] },
  eFan: { text: "Mười hai vectơ đơn vị, cách nhau 30°, được đưa đi một phần đường đến Av rồi trở lại. Ngoài các đường riêng, mỗi vectơ đều bị quay.", facts: s => [["ma trận hiện tại", JSON.stringify(M.eigAt(P('eig', s)).map(r => r.map(x => +x.toFixed(2))))]] },
  eVecs: { text: "Bốn vectơ riêng đơn vị, ±⟨1, 1⟩/√2 và ±⟨1, −2⟩/√5. Chúng vẫn ở trên các đường của mình, bị kéo giãn 5 lần và 2 lần.", facts: () => [['λ₁', `${M.L1}`], ['λ₂', `${M.L2}`]] },
  cPar: { text: "Hình bình hành dựng trên các cột của A − λI = [[4 − λ, 1], [2, 3 − λ]]. Diện tích có dấu của nó là (4 − λ)(3 − λ) − 2.", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['area', g(M.charP(l))]]; } },
  cGraph: { text: "p(λ) = λ² − 7λ + 10 = (λ − 2)(λ − 5). Các nghiệm của nó là các giá trị riêng.", facts: () => [['trace', `${M.TR}`], ['det', `${M.DET}`], ['roots', '2, 5']] },
  cLam: { text: "Điểm (λ, p(λ)), với các nghiệm được đánh dấu màu xanh lam.", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['p(λ)', g(M.charP(l))]]; } },
  dLines: { text: "Các đường thẳng qua v₁ = ⟨1, 1⟩ và v₂ = ⟨1, −2⟩: các cột của P.", facts: () => [['P', '[[1, 1], [1, −2]]']] },
  dCell: { text: "Ô trên ½v₁ và ½v₂ (xám) và ảnh của nó qua ma trận ở thời điểm hiện tại (đỏ). Nó bị kéo giãn dọc theo các đường và không bao giờ bị trượt.", facts: s => { const B = M.diagAt(P('diag', s)), r1 = M.app(B, M.V1)[0] / M.V1[0], r2 = M.app(B, M.V2)[0] / M.V2[0]; return [["kéo giãn dọc theo v₁", g(r1)], ["kéo giãn dọc theo v₂", g(r2)]]; } },
  dVecs: { text: "v₁ và v₂, giảm một nửa, được A biến đổi: Av₁ = 5v₁, Av₂ = 2v₂.", facts: () => [['D', 'diag(5, 2)']] },
  xOrbit: { text: "Quỹ đạo của x₀ = ⟨3, 0⟩ qua C = [[0.8, −0.5], [0.5, 0.8]]: một đường xoắn ốc vào gốc tọa độ.", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['step', `${k}`], ['length', g(M.norm(M.ORBIT[k]), 3)]]; } },
  xNow: { text: "Cᵏx₀. Mỗi bước nhân độ dài của nó với |λ| = √0.89 ≈ 0.943 và quay nó khoảng 32°.", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['k', `${k}`], ['Cᵏx₀', ang(M.ORBIT[k])]]; } },
  mLine: { text: "Mọi vectơ xác suất ⟨nắng, mưa⟩, các thành phần ≥ 0 có tổng bằng 1. P giữ trạng thái trên đoạn thẳng này.", facts: () => [['P', '[[0.9, 0.5], [0.1, 0.5]]']] },
  mSteady: { text: "q = ⟨5/6, 1/6⟩: vectơ riêng của P ứng với λ = 1, được chuẩn hóa để có tổng bằng 1. Pq = q.", facts: () => [['q', '⟨0.833, 0.167⟩']] },
  mDays: { text: "x₀ = ⟨0, 1⟩ (hôm nay mưa) và các dự báo xₖ = Pᵏx₀ tiếp theo.", facts: s => { const k = M.dayAt(P('markov', s)); return [['day', `${k}`], ['state', ang(M.STATES[k])]]; } },
  mNow: { text: "Dự báo hôm nay xₖ. Khoảng cách của nó đến q bằng 0.4ᵏ lần khoảng cách của ngày đầu tiên.", facts: s => { const k = M.dayAt(P('markov', s)), x = M.STATES[k]; return [['day', `${k}`], ['P(sunny)', g(x[0], 3)], ["khoảng cách đến q", g(M.norm(M.sub(x, M.Q)), 4)]]; } },
};
