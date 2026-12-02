// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.APX;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Bất đẳng thức và các định lí giới hạn", sub: "vì sao trung bình ổn định và tổng trở nên chuẩn",
    body: `
      <p class="lede">Tung một con xúc xắc và mọi mặt đều đồng khả năng: phân phối phẳng. Cộng hai con và nó là một cái lều. Cộng năm, mười, ba mươi con, và hình dạng không thể nhầm lẫn. Đó là đường cong chuông, dù không có gì trong một con xúc xắc có hình chuông.</p>
      <p>Hình vẽ phân phối chính xác của tổng <i>n</i> con xúc xắc, được dịch và co giãn về trung bình 0 và SD 1, so với mật độ chuẩn tắc màu đỏ. Đến <i>n</i> = 5, hai đường khó phân biệt.</p>
      <p>Đó là <b>định lý giới hạn trung tâm</b>, và là lý do phân phối chuẩn xuất hiện ở bất cứ nơi nào nhiều thành phần nhỏ độc lập cộng lại. Đối tác của nó là <b>luật số lớn</b>: trung bình của nhiều lần rút độc lập ổn định về giá trị trung bình.</p>
      <p>Chương này chứng minh cả hai từ các bất đẳng thức đơn giản, bất đẳng thức Markov và Chebyshev, chặn một xác suất chỉ bằng một trung bình hoặc một phương sai. Trên đường đi, nó gặp hàm sinh moment, công cụ đằng sau CLT, và xấp xỉ chuẩn giúp ước lượng nhanh các xác suất nhị thức.</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: -6, el: 5, dist: 38 }, lit: 'sumpmf', look: {}, scene: 'clt',
    fig: "Tổng các con xúc xắc dần trở thành chuẩn",
  },
  {
    kicker: '6.1', title: "Markov và Chebyshev", sub: "các cận từ một trung bình và một phương sai",
    body: `
      <p class="lede">Nếu X không bao giờ âm và <i>a</i> &gt; 0, <b>bất đẳng thức Markov</b> nói rằng</p>
      <div class="eq">${tex(String.raw`P(X \ge a) \le \frac{E(X)}{a}`)}</div>
      <p>Lý do: X ≥ <i>a</i> · 1(X ≥ <i>a</i>) luôn đúng, và lấy kỳ vọng cho E(X) ≥ <i>a</i> P(X ≥ <i>a</i>). Vậy nhiều nhất 1/5 dân số có thể có thu nhập lớn hơn 5 lần mức trung bình, dù phân phối thế nào.</p>
      <p>Cận này thô. Với X ~ Expo(1), có trung bình 1, Markov cho P(X ≥ 3) ≤ 1/3, trong khi giá trị thật là e<sup>−3</sup> = ${f(M.P_GE3, 4)}. Trong hình, đường cong xanh 1/<i>a</i> luôn nằm trên đuôi đỏ e<sup>−<i>a</i></sup>, như nó phải vậy.</p>
      <p>Áp dụng Markov cho (X − μ)², và dùng phương sai: đây là <b>bất đẳng thức Chebyshev</b>.</p>
      <div class="eq">${tex(String.raw`P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}`)}</div>
      <p>Mọi phân phối có nhiều nhất 1/4 xác suất nằm cách trung bình 2 SD trở lên, và nhiều nhất 1/9 ở 3 SD trở lên. Với phân phối chuẩn, tỉ lệ thật ở 2 là ${f(M.NORM2, 4)}; với Expo(1) là P(X ≥ 3) = ${f(M.P_GE3, 4)}. Chebyshev lỏng với bất kỳ một phân phối nào, nhưng nó đúng cho tất cả, điều làm nó hữu ích trong chứng minh.</p>`,
    cam: { target: [ST.ineq + 0.2, 3.2, 0], az: 0, el: 3, dist: 50 }, lit: 'bound', look: {}, scene: 'ineq',
    fig: "Cận Markov nằm trên đuôi thật",
  },
  {
    kicker: '6.2', title: "Luật số lớn", sub: "trung bình ổn định về giá trị trung bình",
    body: `
      <p class="lede">Cho X<sub>1</sub>, X<sub>2</sub>, … độc lập có cùng phân phối, trung bình μ và phương sai σ². Trung bình chạy của chúng là X̄<sub><i>n</i></sub> = (X<sub>1</sub> + ⋯ + X<sub><i>n</i></sub>)/<i>n</i>.</p>
      <p>E(X̄<sub><i>n</i></sub>) = μ, và vì các phương sai của các số hạng độc lập cộng lại, Var(X̄<sub><i>n</i></sub>) = σ²/<i>n</i>. Khi đó Chebyshev cho <b>luật số lớn yếu</b>: với mọi ε &gt; 0,</p>
      <div class="eq">${tex(String.raw`P\big(|\bar X_n - \mu| \ge \varepsilon\big) \le \frac{\sigma^2}{n\varepsilon^2} \to 0`)}</div>
      <p>Với một con xúc xắc, σ² = 35/12. Sau 100 lần tung, P(|X̄ − 3.5| ≥ 0.5) ≤ ${f(M.CHEB_100, 4)}. <b>Luật mạnh</b> nói nhiều hơn: với xác suất 1, dãy X̄<sub><i>n</i></sub> hội tụ về μ.</p>
      <p>Hình cho thấy năm lượt chạy, mỗi lượt ${M.LLN.n} lần tung. Lúc đầu chúng dao động rộng; đến cuối chúng đều gần 3.5: ${M.PATHS.map(p => f(p[M.LLN.n - 1], 2)).join(', ')}.</p>
      <p>Luật này không nói rằng một chuỗi các lần tung cao sẽ được “bù” bởi các lần tung thấp sau đó. Các con xúc xắc không có trí nhớ. Phần thừa lúc đầu không bị triệt tiêu, chỉ bị pha loãng bởi nhiều lần tung theo sau. Tin điều ngược lại là <b>ngụy biện của con bạc</b>.</p>`,
    cam: { target: [ST.lln + 0.8, 3.6, 0], az: 0, el: 3, dist: 38 }, lit: 'path', look: {}, scene: 'lln',
    fig: "Năm lượt chạy của các trung bình chạy",
  },
  {
    kicker: '6.3', title: "Hàm sinh moment", sub: "một phân phối được gói vào một hàm",
    body: `
      <p class="lede"><b>Hàm sinh moment</b> (MGF) của X là <i>M</i>(<i>t</i>) = E(e<sup><i>tX</i></sup>), khi nó hữu hạn với <i>t</i> trong một khoảng nào đó quanh 0.</p>
      <p>Khai triển e<sup><i>tX</i></sup> thành chuỗi lũy thừa và lấy kỳ vọng: các hệ số là các moment.</p>
      <div class="eq">${tex(String.raw`M(t) = \sum_{n=0}^{\infty} E(X^n)\,\frac{t^n}{n!}, \qquad M^{(n)}(0) = E(X^n)`)}</div>
      <p>Với X ~ Expo(1), <i>M</i>(<i>t</i>) = ∫ e<sup><i>tx</i></sup> e<sup>−<i>x</i></sup> <i>dx</i> = 1/(1 − <i>t</i>) với <i>t</i> &lt; 1. Đó là chuỗi hình học 1 + <i>t</i> + <i>t</i>² + ⋯, nên E(X<sup><i>n</i></sup>) = <i>n</i>!. Trong hình, tiếp tuyến đỏ trượt dọc đường cong; tại <i>t</i> = 0 độ dốc của nó là E(X) = 1. Đường cong xanh là MGF của N(0, 1), e<sup><i>t</i>²/2</sup>, phẳng ở 0 vì trung bình của nó là 0.</p>
      <p>Hai sự thật làm MGF mạnh. Nếu X và Y độc lập, MGF của X + Y là tích, <i>M</i><sub>X</sub>(<i>t</i>) <i>M</i><sub>Y</sub>(<i>t</i>). Và một MGF xác định phân phối của nó: hai biến có cùng MGF gần 0 thì có cùng phân phối.</p>
      <p>Cùng nhau chúng giải quyết các tổng. N(μ<sub>1</sub>, σ<sub>1</sub>²) có MGF e<sup>μ<sub>1</sub><i>t</i> + σ<sub>1</sub>²<i>t</i>²/2</sup>; nhân hai MGF như vậy thì các số mũ cộng lại, nên tổng của các biến chuẩn độc lập là chuẩn. CLT được chứng minh theo cách tương tự: MGF của một tổng đã chuẩn hóa tiến đến e<sup><i>t</i>²/2</sup>.</p>`,
    cam: { target: [ST.mgf + 1.2, 3.6, 0], az: 0, el: 3, dist: 40 }, lit: 'tangent', look: {}, scene: 'mgf',
    fig: "MGF của Expo(1)",
  },
  {
    kicker: '6.4', title: "Định lí giới hạn trung tâm", sub: "tổng của nhiều thành phần gần như chuẩn",
    body: `
      <p class="lede">Cho X<sub>1</sub>, X<sub>2</sub>, … độc lập có cùng phân phối, trung bình μ và phương sai hữu hạn σ². <b>Định lý giới hạn trung tâm</b> nói rằng tổng đã chuẩn hóa tiến về phân phối chuẩn tắc:</p>
      <div class="eq">${tex(String.raw`\frac{X_1 + \cdots + X_n - n\mu}{\sigma\sqrt n} \;\to\; N(0, 1) \quad \text{in distribution}`)}</div>
      <p>Tương đương, với <i>n</i> lớn tổng S<sub><i>n</i></sub> xấp xỉ N(<i>n</i>μ, <i>n</i>σ²), và trung bình X̄<sub><i>n</i></sub> xấp xỉ N(μ, σ²/<i>n</i>). Hình dạng của phân phối ban đầu không quan trọng, chỉ trung bình và phương sai của nó.</p>
      <p>Hình cho <i>n</i> chạy đến ${M.CLT.ns.join(', ')} con xúc xắc. Mỗi cột là P(S<sub><i>n</i></sub> = <i>s</i>), được tính chính xác bằng tích chập và vẽ dưới dạng mật độ trên thang đã chuẩn hóa.</p>
      <p><b>Ví dụ.</b> Tung 30 con xúc xắc. Tổng có trung bình 105 và SD √(30 × 35/12) = ${f(Math.sqrt(30 * M.D_VAR), 2)}. CLT cho P(S ≤ 100) ≈ Φ((100.5 − 105)/${f(Math.sqrt(30 * M.D_VAR), 2)}) = ${f(M.P30_CLT, 4)}; đáp số chính xác là ${f(M.P30_EXACT, 4)}.</p>
      <p>Định lý cần phương sai hữu hạn. Trung bình của phân phối Cauchy, vốn không có phương sai, không bao giờ ổn định: trung bình của <i>n</i> mẫu Cauchy lại là Cauchy, phân tán như một mẫu đơn.</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: 0, el: 3, dist: 36 }, lit: 'phi', look: {}, scene: 'clt',
    fig: "Tổng n con xúc xắc so với phân phối chuẩn",
  },
  {
    kicker: '6.5', title: "Xấp xỉ chuẩn", sub: "các xác suất nhị thức, nhanh chóng",
    body: `
      <p class="lede">Một Bin(<i>n</i>, <i>p</i>) là tổng của <i>n</i> biến Bernoulli(<i>p</i>) độc lập, nên theo CLT nó gần với N(<i>np</i>, <i>np</i>(1 − <i>p</i>)) khi <i>n</i> lớn. Một quy tắc thông dụng đòi hỏi cả <i>np</i> và <i>n</i>(1 − <i>p</i>) đều ít nhất 10.</p>
      <p>Tung một đồng xu cân đối ${A.n} lần. X ~ Bin(${A.n}, 1/2), có trung bình ${M.A_MU} và SD ${M.A_SD}. P(X ≥ ${A.cut}) là bao nhiêu?</p>
      <p>Mỗi giá trị <i>k</i> của X là một cột từ <i>k</i> − ½ đến <i>k</i> + ½. Để khớp các cột từ ${A.cut} trở lên, diện tích chuẩn nên bắt đầu từ ${A.cut - 0.5}: đó là <b>hiệu chỉnh liên tục</b>.</p>
      <div class="eq">${tex(String.raw`P(X \ge ${A.cut}) \approx P\!\left(Z \ge \frac{${A.cut - 0.5} - ${M.A_MU}}{${M.A_SD}}\right) = 1 - \Phi(${(A.cut - 0.5 - M.A_MU) / M.A_SD}) = ${f(M.P60.cc, 4)}`)}</div>
      <p>Tổng nhị thức chính xác là ${f(M.P60.exact, 4)}. Không hiệu chỉnh, P(Z ≥ ${(A.cut - M.A_MU) / M.A_SD}) = ${f(M.P60.raw, 4)}, rõ ràng quá nhỏ. Hình dời điểm cắt từ ${A.lo} đến ${A.hi} và so sánh cả ba.</p>
      <p>Khi <i>p</i> nhỏ và <i>n</i> lớn, với <i>np</i> vừa phải, xấp xỉ Poisson ở Chương 3 tốt hơn xấp xỉ chuẩn.</p>`,
    cam: { target: [ST.approx - 0.6, 3.4, 0], az: 0, el: 3, dist: 40 }, lit: 'narea', look: {}, scene: 'approx',
    fig: "Bin(100, ½) và phân phối chuẩn",
  },
];

export const PLATES = {
  // 6.1
  edens: { text: "Mật độ của Expo(1), e^(−x): không âm, với trung bình 1.", facts: () => [['E(X)', '1'], ['SD(X)', '1']] },
  etail: { text: "Đuôi thật, P(X ≥ a) = e^(−a).", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['P(X ≥ a)', f(M.tailE(a), 4)]]; } },
  bound: { text: "Cận Markov E(X)/a = 1/a: nó đúng với mọi X không âm có trung bình 1.", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['bound', f(M.markov(a), 4)], ['true', f(M.tailE(a), 4)]]; } },
  truth: { text: "Đuôi thật của Expo(1), e^(−a), để so sánh.", facts: () => [['P(X ≥ 3)', f(M.P_GE3, 4)], ["Markov tại 3", f(M.MARKOV3, 4)]] },
  // 6.2
  path: { text: "Trung bình chạy của một dãy các lần tung xúc xắc.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['n', `${n}`], ["trung bình đến nay", f(M.PATHS[0][n - 1], 3)]]; } },
  paths: { text: "Bốn lượt chạy độc lập nữa.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.PATHS.slice(1).map((p, i) => [`run ${i + 2}`, f(p[n - 1], 3)]); } },
  mu: { text: "Trung bình của một lần tung, 3.5.", facts: () => [['μ', '3.5'], ['σ²', '35/12']] },
  // 6.3
  mgfe: { text: "MGF của Expo(1): 1/(1 − t) với t < 1. Nó là vô hạn sau t = 1.", facts: () => [['M(0)', '1'], ['M(0.5)', '2'], ['E(Xⁿ)', 'n!']] },
  mgfn: { text: "MGF của N(0, 1): e^(t²/2).", facts: () => [['E(Z)', '0'], ['E(Z²)', '1']] },
  tangent: { text: "Tiếp tuyến của M tại t. Độ dốc của nó tại t = 0 là trung bình.", facts: s => { const t = M.tAt(M.clk(s, 'mgf')); return [['t', f(t, 2)], ['M(t)', f(M.mgfE(t), 3)], ['M′(t)', f(M.dmgfE(t), 3)]]; } },
  // 6.4
  sumpmf: { text: "PMF chính xác của tổng n con xúc xắc, đã chuẩn hóa: mỗi cột có diện tích P(Sₙ = s).", facts: s => { const n = M.nAt(M.clk(s, 'clt')); return [['n', `${n}`], ['mean', f(3.5 * n, 1)], ['SD', f(Math.sqrt(M.D_VAR * n), 3)]]; } },
  phi: { text: "Mật độ chuẩn tắc.", facts: () => [['φ(0)', f(M.normPdf(0), 4)]] },
  // 6.5
  binbars: { text: "PMF của Bin(100, 1/2), dưới điểm cắt.", facts: () => [['mean', `${M.A_MU}`], ['SD', `${M.A_SD}`]] },
  binTail: { text: "Các cột tại hoặc sau điểm cắt. Tổng của chúng là P(X ≥ điểm cắt) chính xác.", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['exact', f(M.exactGE(c), 4)]]; } },
  ncurve: { text: "Mật độ chuẩn với trung bình 50 và SD 5.", facts: () => [['μ', `${M.A_MU}`], ['σ', `${M.A_SD}`]] },
  narea: { text: "Diện tích chuẩn từ điểm cắt − ½: ước lượng đã hiệu chỉnh liên tục.", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['corrected', f(M.ccGE(c), 4)], ['uncorrected', f(M.rawGE(c), 4)], ['exact', f(M.exactGE(c), 4)]]; } },
};
