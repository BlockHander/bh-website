// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const B = M.BUS, IQ = M.IQ, PP = M.PP;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Biến ngẫu nhiên liên tục", sub: "mật độ, diện tích và phép đổi biến",
    body: `
      <p class="lede">Năm 1733, Abraham de Moivre phát hiện rằng phân phối nhị thức, với nhiều phép thử, gần với một đường cong hình chuông trơn. Sau đó Gauss dùng chính đường cong ấy cho sai số trong các phép đo thiên văn, và nó trở thành <b>phân phối chuẩn</b>.</p>
      <p>Một biến ngẫu nhiên liên tục có thể nhận mọi giá trị trong một khoảng: một chiều cao, một thời gian chờ, một sai số. Xác suất của bất kỳ giá trị chính xác nào cũng bằng 0, nên nó được mô tả bằng một <b>hàm mật độ</b>, và xác suất là <b>diện tích</b> bên dưới nó.</p>
      <p>Hình là mật độ chuẩn tắc. Dải đỏ là diện tích trong vòng 1, 2 và 3 độ lệch chuẩn quanh trung bình: ${f(100 * M.WITHIN[0], 1)}%, ${f(100 * M.WITHIN[1], 1)}% và ${f(100 * M.WITHIN[2], 1)}% của toàn bộ.</p>
      <p>Chương này xây dựng hàm mật độ và hàm phân phối tích lũy, kỳ vọng bằng tích phân, phân phối đều và vì sao nó có thể tạo ra mọi phân phối khác, phân phối mũ và tính không nhớ của nó, phân phối chuẩn, các hàm của một biến ngẫu nhiên, và quá trình Poisson nối phân phối mũ với số đếm Poisson.</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: -6, el: 5, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "Đường cong chuông",
  },
  {
    kicker: '4.1', title: "PDF và CDF", sub: "xác suất là diện tích dưới một đường cong",
    body: `
      <p class="lede">Một biến ngẫu nhiên X là <b>liên tục</b> nếu nó có <b>hàm mật độ xác suất</b> (PDF) <i>f</i>: một hàm có <i>f</i>(<i>x</i>) ≥ 0 và tổng diện tích bằng 1, sao cho</p>
      <div class="eq">${tex(String.raw`P(a < X < b) = \int_a^b f(x)\,dx`)}</div>
      <p>Mật độ không phải là xác suất. Nó có thể lớn hơn 1; chỉ diện tích dưới nó mới là xác suất. Mỗi điểm đơn lẻ có diện tích 0, nên P(X = <i>a</i>) = 0, và &lt; với ≤ cho cùng một đáp số.</p>
      <p>Lấy <i>f</i>(<i>x</i>) = ¾ <i>x</i>(2 − <i>x</i>) trên [0, 2]. Diện tích của nó là ¾ (4 − 8/3) = 1. <b>Hàm phân phối tích lũy</b> (CDF) F(<i>x</i>) = P(X ≤ <i>x</i>) là diện tích từ bên trái đến <i>x</i>:</p>
      <div class="eq">${tex(String.raw`F(x) = \int_0^x \tfrac34 t(2-t)\,dt = \frac{3x^2 - x^3}{4}, \qquad 0 \le x \le 2`)}</div>
      <p>Trong hình, diện tích đỏ quét qua PDF và chấm bên phải leo lên CDF đến cùng một số. Đi ngược lại, PDF là độ dốc của CDF: <i>f</i> = F′. Vậy P(${M.A1} &lt; X &lt; ${M.B1}) = F(${M.B1}) − F(${M.A1}) = ${f(M.P_AB, 4)}.</p>
      <p>Kỳ vọng là một tổng được chuyển thành tích phân, và LOTUS cũng làm như vậy:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} E(X) &= \int x f(x)\,dx = ${M.E1} \\ E(X^2) &= \int x^2 f(x)\,dx = ${f(M.EX2_1, 1)} \\ \operatorname{Var}(X) &= E(X^2) - (EX)^2 = ${f(M.VAR1, 1)} \end{aligned}`)}</div>`,
    cam: { target: [ST.pdf - 0.4, 3.0, 0], az: 0, el: 3, dist: 46 }, lit: 'area', look: {}, scene: 'pdf',
    fig: "Diện tích dưới PDF, chiều cao trên CDF",
  },
  {
    kicker: '4.2', title: "Phân phối đều và tính phổ quát", sub: "một biến đều tạo ra mọi phân phối",
    body: `
      <p class="lede">X là <b>đều</b> trên (<i>a</i>, <i>b</i>) nếu mật độ của nó phẳng: <i>f</i>(<i>x</i>) = 1/(<i>b</i> − <i>a</i>) trên khoảng đó. Xác suất tỉ lệ với độ dài. Trung bình của nó là trung điểm, (<i>a</i> + <i>b</i>)/2, và phương sai là (<i>b</i> − <i>a</i>)²/12.</p>
      <p>Phân phối đều trên (0, 1) là nguyên liệu thô cho mọi phân phối khác. <b>Tính phổ quát của phân phối đều:</b> nếu F là một CDF liên tục, tăng và U ~ Unif(0, 1), thì</p>
      <div class="eq">${tex(String.raw`X = F^{-1}(U) \ \text{has CDF } F, \qquad \text{because } P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)`)}</div>
      <p>Chiều ngược lại cũng đúng: nếu X có CDF F thì F(X) là Unif(0, 1).</p>
      <p>Hình làm điều này cho phân phối mũ với CDF F(<i>x</i>) = 1 − e<sup>−<i>x</i></sup>. Giải <i>u</i> = 1 − e<sup>−<i>x</i></sup> cho <i>x</i> = −ln(1 − <i>u</i>). Mỗi quả bóng đỏ bắt đầu ở một độ cao đều <i>u</i> bên trái, chạy ngang đến đường cong rồi rơi xuống <i>x</i> bên dưới. ${M.UNI.n} mẫu đều dồn lại thành một biểu đồ cột có hình dạng như e<sup>−<i>x</i></sup>.</p>
      <p>Máy tính mô phỏng theo cách này: bộ sinh số ngẫu nhiên cho các biến đều, và hàm ngược của CDF biến chúng thành bất cứ thứ gì khác. Trung vị của Expo(1) là F<sup>−1</sup>(0.5) = ln 2 = ${f(M.MEDIAN_E, 3)}.</p>`,
    cam: { target: [ST.universal - 1.9, 1.0, 0], az: 0, el: 3, dist: 42 }, lit: 'udraws', look: {}, scene: 'universal',
    fig: "Các độ cao đều qua hàm ngược của CDF",
  },
  {
    kicker: '4.3', title: "Phân phối mũ", sub: "thời gian chờ không có trí nhớ",
    body: `
      <p class="lede">X ~ Expo(λ) có mật độ λe<sup>−λ<i>x</i></sup> với <i>x</i> &gt; 0, nên P(X &gt; <i>x</i>) = e<sup>−λ<i>x</i></sup>. Trung bình của nó là 1/λ và phương sai là 1/λ². Nó mô hình hóa thời gian chờ: một cuộc gọi, một lần phân rã, một lần hỏng.</p>
      <p>Lấy một chuyến xe buýt có thời gian chờ theo phân phối mũ với trung bình ${B.mean} phút, λ = 1/${B.mean}. Khả năng phải chờ hơn ${B.s} phút là e<sup>−1</sup> = ${f(M.P_GT10, 4)}, và thời gian chờ trung vị là ${B.mean} ln 2 = ${f(B.mean * M.MEDIAN_E, 2)} phút, ngắn hơn trung bình.</p>
      <p>Giờ giả sử bạn đã chờ ${B.s} phút. Phân phối mũ là <b>không nhớ</b>:</p>
      <div class="eq">${tex(String.raw`P(X > ${B.s + B.t} \mid X > ${B.s}) = \frac{e^{-${B.s + B.t}/${B.mean}}}{e^{-${B.s}/${B.mean}}} = e^{-${B.t}/${B.mean}} = P(X > ${B.t}) = ${f(M.P_GT15_GIVEN_10, 4)}`)}</div>
      <p>Thời gian đã chờ không tạo ra khác biệt nào. Hình cho thấy vì sao: lấy phần đuôi đỏ của mật độ sau ${B.s}, trượt nó về ${B.s} phút và kéo giãn nó theo 1/P(X &gt; ${B.s}) = e. Nó rơi đúng vào cả đường cong. Biết rằng bạn đã chờ, phần thời gian chờ còn lại là một Expo(1/${B.mean}) mới.</p>
      <p>Phân phối mũ là phân phối liên tục duy nhất có tính chất này. Tuổi thọ của bóng đèn và của con người không phải là không nhớ (chúng hao mòn), nhưng thời gian đến lần phân rã phóng xạ tiếp theo thì có.</p>`,
    cam: { target: [ST.expo - 0.2, 3.2, 0], az: 0, el: 3, dist: 43 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "Phần đuôi lại là cả đường cong",
  },
  {
    kicker: '4.4', title: "Phân phối chuẩn", sub: "đường cong chuông và quy tắc 68–95–99.7",
    body: `
      <p class="lede"><b>Phân phối chuẩn tắc</b> Z ~ N(0, 1) có mật độ φ(<i>z</i>) = e<sup>−<i>z</i>²/2</sup>/√(2π). CDF Φ của nó không có công thức bằng các hàm sơ cấp; nó được tra bảng hoặc tính bằng máy.</p>
      <p>Phân phối chuẩn với trung bình μ và độ lệch chuẩn σ là X = μ + σZ, viết là N(μ, σ²). Để tìm một xác suất, hãy <b>chuẩn hóa</b>: trừ đi trung bình và chia cho σ.</p>
      <div class="eq">${tex(String.raw`P(X \le x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right)`)}</div>
      <p>Điểm IQ được chuẩn hóa theo N(${IQ.mu}, ${IQ.sd}²). Một điểm trên ${IQ.cut} ứng với <i>z</i> = (${IQ.cut} − ${IQ.mu})/${IQ.sd} = ${(IQ.cut - IQ.mu) / IQ.sd} độ lệch chuẩn phía trên, nên P(X &gt; ${IQ.cut}) = 1 − Φ(2) = ${f(M.P_IQ, 4)}: khoảng 1 người trong ${Math.round(1 / M.P_IQ)}.</p>
      <p>Dải trong hình lần lượt đi qua ±1σ, ±2σ và ±3σ: ${f(100 * M.WITHIN[0], 2)}%, ${f(100 * M.WITHIN[1], 2)}% và ${f(100 * M.WITHIN[2], 2)}%. Điểm 95% chính xác là Φ<sup>−1</sup>(0.975) = ${f(M.Z95, 2)}.</p>
      <p>Phân phối chuẩn đối xứng, nên Φ(−<i>z</i>) = 1 − Φ(<i>z</i>). Tổng của các biến chuẩn độc lập là chuẩn, với các trung bình và các phương sai cộng lại. Và theo định lý giới hạn trung tâm (Chương 6), tổng của nhiều thành phần độc lập có hình dạng gần như bất kỳ thì gần chuẩn, đó là lý do đường cong chuông có mặt ở khắp nơi.</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: 0, el: 3, dist: 36 }, lit: 'band', look: {}, scene: 'normal',
    fig: "Trong vòng 1, 2 và 3 độ lệch chuẩn",
  },
  {
    kicker: '4.5', title: "Các hàm của một biến ngẫu nhiên", sub: "phương pháp CDF và phép đổi biến",
    body: `
      <p class="lede">Nếu X liên tục và Y = <i>g</i>(X), mật độ của Y không phải là <i>f</i><sub>X</sub>(<i>g</i>(<i>x</i>)). Cách an toàn để tìm nó là đi qua CDF.</p>
      <p>Cho X ~ Unif(0, 1) và Y = X². Với 0 &lt; <i>y</i> &lt; 1,</p>
      <div class="eq">${tex(String.raw`F_Y(y) = P(X^2 \le y) = P(X \le \sqrt y) = \sqrt y, \qquad f_Y(y) = F_Y'(y) = \frac{1}{2\sqrt y}`)}</div>
      <p>Vậy P(Y &lt; 0.25) = P(X &lt; 0.5) = ${f(M.P_Y_LT_QUARTER, 1)}: một nửa các bình phương rơi vào một phần tư dưới cùng. Bình phương một số nhỏ hơn 1 làm nó nhỏ đi, và càng nhỏ hơn nữa gần 0, nên các mẫu dồn lại ở đó. Trong hình, mỗi quả bóng đỏ nhô lên từ một <i>x</i> đều tới đường cong rồi rẽ trái đến <i>y</i> = <i>x</i>² của nó; các cột xanh bên trái là biểu đồ cột của Y, dưới đường cong 1/(2√<i>y</i>).</p>
      <p>Với <i>g</i> tăng (hoặc giảm) có hàm ngược <i>x</i> = <i>g</i><sup>−1</sup>(<i>y</i>), điều này cho công thức <b>đổi biến</b>:</p>
      <div class="eq">${tex(String.raw`f_Y(y) = f_X(x) \left| \frac{dx}{dy} \right|`)}</div>
      <p>Ở đây <i>dx</i>/<i>dy</i> = 1/(2√<i>y</i>). Nếu chỉ cần trung bình thì không cần mật độ: LOTUS cho E(Y) = ∫<sub>0</sub><sup>1</sup> <i>x</i>² <i>dx</i> = 1/3 = ${f(M.E_Y, 3)}. Đó không phải là (EX)² = 1/4: nói chung E(<i>g</i>(X)) ≠ <i>g</i>(E X).</p>`,
    cam: { target: [ST.transform - 1.0, 3.2, 0], az: 0, el: 3, dist: 45 }, lit: 'yhist', look: {}, scene: 'transform',
    fig: "Bình phương các mẫu đều",
  },
  {
    kicker: '4.6', title: "Quá trình Poisson", sub: "các khoảng cách mũ và số đếm Poisson",
    body: `
      <p class="lede">Một <b>quá trình Poisson</b> với tốc độ λ là một dòng các lượt đến theo thời gian, trong đó số lượt trong mọi khoảng độ dài <i>t</i> là Pois(λ<i>t</i>), và số đếm trong các khoảng rời nhau là độc lập.</p>
      <p>Cùng quá trình đó có thể được mô tả bằng các khoảng cách giữa các lượt. Thời gian đến lượt đầu tiên dài hơn <i>t</i> đúng khi không có lượt nào trong [0, <i>t</i>], nên</p>
      <div class="eq">${tex(String.raw`P(T_1 > t) = P(N_t = 0) = e^{-\lambda t}`)}</div>
      <p>Lần chờ đầu là Expo(λ), và nhờ tính không nhớ, mỗi khoảng cách sau đó là một Expo(λ) mới, độc lập. Thời điểm đến thứ <i>n</i> là tổng của <i>n</i> khoảng như vậy, một Gamma(<i>n</i>, λ).</p>
      <p>Hình mô phỏng một giờ với λ = ${PP.rate} mỗi phút: ${M.ARRIVALS.length} lượt đến (số lượt kỳ vọng là ${PP.rate * PP.minutes}), với khoảng cách trung bình ${f(M.MEAN_GAP, 3)} phút so với 1/${PP.rate} = ${f(1 / PP.rate, 3)}. Bên phải, các cột xanh đếm số phút có 0, 1, 2, … lượt đến, và các dấu đỏ là giá trị mà 60 số đếm Pois(${PP.rate}) độc lập được kỳ vọng cho ra.</p>
      <p>P(không có lượt đến trong một phút cho trước) = e<sup>−${PP.rate}</sup> = ${f(M.P_NONE_MIN, 4)}, và P(một khoảng cách dài hơn nửa phút) = e<sup>−1.5</sup> = ${f(M.P_GAP_GT_HALF, 4)}. Các cuộc gọi đến đường dây hỗ trợ, tiếng click của máy đếm Geiger và các bàn thắng trong một trận đấu thường được mô hình hóa theo cách này.</p>`,
    cam: { target: [ST.process, 3.0, 0], az: 0, el: 3, dist: 52 }, lit: 'arrivals', look: {}, scene: 'process',
    fig: "Một giờ các lượt đến",
  },
];

export const PLATES = {
  // 4.1
  density: { text: "PDF f(x) = ¾ x(2 − x) trên [0, 2]. Tổng diện tích của nó là 1; chiều cao của nó là mật độ, không phải xác suất.", facts: () => [['f(1)', '0.75'], ['E(X)', `${M.E1}`], ['Var(X)', f(M.VAR1, 1)]] },
  area: { text: "Diện tích dưới f đến x: P(X ≤ x).", facts: s => { const x = M.pdfX(M.clk(s, 'pdf')); return [['x', f(x, 2)], ['P(X ≤ x)', f(M.cdf1(x), 4)]]; } },
  cdfc: { text: "CDF, F(x) = (3x² − x³)/4. Nó tăng từ 0 đến 1, và độ dốc tại mỗi x là f(x).", facts: () => [[`F(${M.A1})`, f(M.cdf1(M.A1), 4)], [`F(${M.B1})`, f(M.cdf1(M.B1), 4)], [`P(${M.A1} < X < ${M.B1})`, f(M.P_AB, 4)]] },
  // 4.2
  ecdf: { text: "CDF của Expo(1), F(x) = 1 − e^(−x). Đọc ngược lại, nó biến độ cao u thành x = −ln(1 − u).", facts: () => [['F⁻¹(0.5)', f(M.MEDIAN_E, 4)], ['F⁻¹(0.9)', f(M.toExpo(0.9), 4)]] },
  ehist: { text: "Biểu đồ cột của x = −ln(1 − u) trên các mẫu đến nay, được chia tỉ lệ thành mật độ, so với e^(−x).", facts: s => { const k = M.landedU(M.uniT(M.clk(s, 'universal'))); return [['draws', `${k}`], ["trung bình đến nay", k ? f(M.XS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(X)', '1']]; } },
  udraws: { text: "Các mẫu đều u trên (0, 1): mỗi mẫu chạy ngang đến CDF ở độ cao u, rồi rơi xuống x của nó.", facts: () => [['draws', `${M.UNI.n}`], ['distribution', 'Unif(0, 1)']] },
  // 4.3
  epdf: { text: `Mật độ của thời gian chờ với trung bình ${B.mean} phút: λe^(−λx), λ = 1/${B.mean}.`, facts: () => [['mean', `${B.mean} min`], ['median', `${f(B.mean * M.MEDIAN_E, 2)} min`], ['sd', `${B.mean} min`]] },
  tail: { text: `Phần mật độ sau ${B.s} phút. Trượt về và kéo giãn theo e, nó là cả đường cong: thời gian chờ không có trí nhớ.`, facts: () => [[`P(X > ${B.s})`, f(M.P_GT10, 4)], [`P(X > ${B.s + B.t} | X > ${B.s})`, f(M.P_GT15_GIVEN_10, 4)], [`P(X > ${B.t})`, f(M.P_GT5, 4)]] },
  // 4.4
  npdf: { text: "Mật độ chuẩn tắc, φ(z) = e^(−z²/2)/√(2π). Bên dưới trục, cũng các điểm ấy trên thang IQ N(100, 15²).", facts: () => [['φ(0)', f(M.normPdf(0), 4)], [`P(IQ > ${IQ.cut})`, f(M.P_IQ, 4)]] },
  band: { text: "Diện tích trong vòng k độ lệch chuẩn quanh trung bình.", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['P(|Z| < k)', f(M.WITHIN[k - 1], 4)], ["khoảng IQ", `${IQ.mu - k * IQ.sd} to ${IQ.mu + k * IQ.sd}`]]; } },
  // 4.5
  square: { text: "y = x²: mỗi x trong (0, 1) đi tới một y nhỏ hơn.", facts: () => [['F_Y(y)', '√y'], ['P(Y < 0.25)', f(M.P_Y_LT_QUARTER, 2)]] },
  yhist: { text: "Biểu đồ cột của Y = X² trên các mẫu đến nay, dưới dạng mật độ, so với 1/(2√y).", facts: s => { const k = M.landedT(M.trT(M.clk(s, 'transform'))); return [['draws', `${k}`], ["trung bình đến nay", k ? f(M.TYS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(Y)', f(M.E_Y, 3)]]; } },
  xdraws: { text: "Các mẫu đều của X trên (0, 1).", facts: () => [['draws', `${M.TR.n}`], ['E(X)', '0.5'], ['(EX)²', '0.25']] },
  // 4.6
  timeline: { text: "Một giờ, thành các hàng mười phút, với một vạch mỗi phút.", facts: s => [['minutes', `${Math.floor(M.ppT(M.clk(s, 'process')))}`]] },
  arrivals: { text: `Các lượt đến với tốc độ ${PP.rate} mỗi phút. Các khoảng cách giữa chúng là Expo(${PP.rate}) độc lập.`, facts: s => { const T = M.ppT(M.clk(s, 'process')); return [["số lượt đến đến nay", `${M.ARRIVALS.filter(t => t < T).length}`], ["khoảng cách trung bình", f(M.MEAN_GAP, 3)], ['1/λ', f(1 / PP.rate, 3)]]; } },
  counts: { text: "Số phút có 0, 1, 2, … lượt đến, trên các phút đến nay.", facts: s => { const h = M.histPP(M.ppT(M.clk(s, 'process'))); return [0, 2, 3, 4].map(k => [`${k} arrivals`, `${h[k]}`]); } },
  ppois: { text: `Giá trị mà 60 số đếm Pois(${PP.rate}) độc lập được kỳ vọng cho ra.`, facts: () => [0, 2, 3, 4].map(k => [`${k} arrivals`, f(60 * M.pois(k, PP.rate), 1)]) },
};
