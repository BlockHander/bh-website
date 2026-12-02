// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = M.HT;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Phân phối đồng thời", sub: "hai biến cùng lúc",
    body: `
      <p class="lede">Năm 1888, Francis Galton, khi đo cẳng tay và chiều cao, đã mô tả một con số duy nhất cho mức hai phép đo biến thiên cùng nhau chặt chẽ đến đâu. Ông gọi nó là “co-relation”; chúng ta gọi nó là <b>tương quan</b>.</p>
      <p>Mỗi chấm đỏ trong hình là một lần rút một cặp (X, Y). X và Y mỗi biến đều là chuẩn tắc; điều thay đổi là cách chúng gắn với nhau. Ở ρ = 0.9 đám mây là một vệt chặt đi lên; ở 0 nó tròn; ở −0.9 nó đi xuống.</p>
      <p>Từng biến một không thể phân biệt các trường hợp này: X riêng và Y riêng có cùng phân phối ở mọi khung hình. Điều khác nhau là <b>phân phối đồng thời</b> của chúng.</p>
      <p>Chương này mô tả các cặp biến ngẫu nhiên bằng phân phối đồng thời, phân phối biên và phân phối có điều kiện của chúng, đo mức chúng biến thiên cùng nhau bằng hiệp phương sai và tương quan, cộng chúng bằng tích chập, và tính trung bình và phương sai bằng cách trước hết đặt điều kiện theo một trong hai biến.</p>`,
    cam: { target: [ST.cloud + 0.4, 3.4, 0], az: -8, el: 6, dist: 40 }, lit: 'points', look: {}, scene: 'cloud',
    fig: "Tương quan, từ −0.9 đến 0.9",
  },
  {
    kicker: '5.1', title: "Phân phối đồng thời và phân phối biên", sub: "một bảng của mọi cặp",
    body: `
      <p class="lede"><b>PMF đồng thời</b> của hai biến ngẫu nhiên rời rạc là <i>p</i>(<i>x</i>, <i>y</i>) = P(X = <i>x</i>, Y = <i>y</i>), với mọi cặp giá trị. Nó không bao giờ âm và cộng lại bằng 1 trên mọi cặp.</p>
      <p>Tung hai con xúc xắc. Gọi L là số nhỏ hơn và H là số lớn hơn. Một cặp có L = H, như (3, 3), đến từ một kết cục, nên xác suất của nó là 1/36. Một cặp có L &lt; H, như (2, 5), đến từ hai kết cục, (2, 5) và (5, 2), nên là 2/36. Một cặp có L &gt; H là không thể. Hình dựng một cột trên mỗi ô của bảng đó.</p>
      <p>PMF <b>biên</b> của một biến được tìm bằng cách cộng PMF đồng thời theo biến kia:</p>
      <div class="eq">${tex(String.raw`P(H = j) = \sum_i P(L = i, H = j) = \frac{2j - 1}{36}, \qquad P(L = i) = \frac{13 - 2i}{36}`)}</div>
      <p>Cộng xuống mỗi cột cho các cột xanh ở phía sau; cộng dọc mỗi hàng cho các cột xanh ở bên cạnh. Con xúc xắc lớn hơn nghiêng về giá trị cao: E(H) = 161/36 = ${f(M.EH, 3)}; con nhỏ hơn nghiêng về giá trị thấp, E(L) = 91/36 = ${f(M.EL, 3)}. Chúng cộng lại bằng 7, vì L + H là tổng của hai con xúc xắc.</p>
      <p>Với X và Y liên tục, PDF đồng thời <i>f</i>(<i>x</i>, <i>y</i>) cho xác suất dưới dạng thể tích dưới một mặt, và một PDF biên tích phân bỏ biến kia: <i>f</i><sub>X</sub>(<i>x</i>) = ∫ <i>f</i>(<i>x</i>, <i>y</i>) <i>dy</i>.</p>`,
    cam: { target: [ST.grid + 2.4, 1.6, 0.4], az: -12, el: 26, dist: 44 }, lit: 'margH', look: {}, scene: 'grid',
    fig: "Số nhỏ hơn và số lớn hơn của hai con xúc xắc",
  },
  {
    kicker: '5.2', title: "Phân phối có điều kiện và tính độc lập", sub: "một biến, khi biết biến kia",
    body: `
      <p class="lede">Cố định giá trị của một biến và nhìn biến còn lại. <b>PMF có điều kiện</b> của H khi biết L = <i>i</i> là một lát cắt của bảng đồng thời, được chia lại để cộng bằng 1:</p>
      <div class="eq">${tex(String.raw`P(H = j \mid L = i) = \frac{P(L = i, H = j)}{P(L = i)}`)}</div>
      <p>Lát cắt đỏ trong hình lần lượt đi qua L = 1 đến 6, và bảng bên phải cho thấy nó được chia cho P(L = <i>i</i>). Khi biết L = 2, H bằng 2 với xác suất 1/9 và mỗi giá trị từ 3 đến 6 với xác suất 2/9, nên E(H | L = 2) = ${f(M.E_H_GIVEN_L[1], 3)}. Khi biết L = 6, H phải bằng 6.</p>
      <p>X và Y là <b>độc lập</b> nếu PMF đồng thời bằng tích của các phân phối biên với mọi cặp:</p>
      <div class="eq">${tex(String.raw`P(X = x, Y = y) = P(X = x)\,P(Y = y)`)}</div>
      <p>Tương đương, mọi phân phối có điều kiện của Y khi biết X đều giống phân phối biên của Y: biết X không cho bạn biết gì về Y. L và H không thỏa điều này. P(L = 6, H = 1) = 0, nhưng P(L = 6) P(H = 1) = (1/36)(1/36) không bằng 0. Bản thân hai con xúc xắc độc lập; số nhỏ hơn và số lớn hơn của chúng thì không.</p>
      <p>Để kiểm tra tính độc lập, chỉ cần một cặp giá trị mà quy tắc tích không đúng là đủ để loại trừ nó. Để chứng minh nó, quy tắc phải đúng ở mọi nơi, hoặc suy ra từ cách các biến được tạo ra, như các con xúc xắc riêng biệt hay những người riêng biệt.</p>`,
    cam: { target: [ST.grid + 3.4, 1.8, 0.4], az: -8, el: 22, dist: 42 }, lit: 'slice', look: {}, scene: 'grid',
    fig: "Một lát cắt của PMF đồng thời, được chia lại",
  },
  {
    kicker: '5.3', title: "Hiệp phương sai và tương quan", sub: "hai biến biến thiên cùng nhau thế nào",
    body: `
      <p class="lede"><b>Hiệp phương sai</b> của X và Y đo xem chúng có xu hướng cùng ở trên trung bình của mình hay không:</p>
      <div class="eq">${tex(String.raw`\operatorname{Cov}(X, Y) = E\big[(X - EX)(Y - EY)\big] = E(XY) - E(X)E(Y)`)}</div>
      <p>Độ lớn của nó phụ thuộc vào đơn vị, nên nó được chuẩn hóa thành <b>hệ số tương quan</b>, Corr(X, Y) = Cov(X, Y)/(SD(X) SD(Y)), luôn nằm giữa −1 và 1. Nó bằng ±1 chỉ khi Y là một hàm tuyến tính chính xác của X.</p>
      <p>Với số nhỏ hơn và số lớn hơn của hai con xúc xắc, L·H là tích của hai con xúc xắc, nên E(LH) = 3.5² = ${f(M.ELH, 2)}. Khi đó Cov(L, H) = ${f(M.ELH, 2)} − ${f(M.EL, 4)} × ${f(M.EH, 4)} = ${f(M.COV_LH, 4)}, và với Var(L) = Var(H) = ${f(M.VL, 4)}, Corr(L, H) = 35/73 = ${f(M.CORR_LH, 3)}.</p>
      <p>Hiệp phương sai là thứ cần cho phương sai của các tổng:</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)`)}</div>
      <p>Với cặp chuẩn tắc trong hình, đó là 2 + 2ρ, đường thẳng bên phải. Chiều cao của hai anh chị em, mỗi người có SD ${HT.sx} inch và hệ số tương quan ${HT.r} (các số giả định), cho Var(X + Y) = ${M.VAR_SUM_HT} và Var(X − Y) = ${M.VAR_DIFF_HT}: hiệu biến thiên ít hơn, vì chúng cùng chuyển động.</p>
      <p>Các biến độc lập có hiệp phương sai 0, nhưng không phải ngược lại. Nếu Z ~ N(0, 1) thì Cov(Z, Z²) = E(Z³) = 0, vậy mà Z² là một hàm của Z.</p>`,
    cam: { target: [ST.cloud + 0.8, 3.2, 0], az: 0, el: 3, dist: 40 }, lit: 'varsum', look: {}, scene: 'cloud',
    fig: "Đám mây, và phương sai của tổng",
  },
  {
    kicker: '5.4', title: "Tổng và tích chập", sub: "phân phối của X + Y",
    body: `
      <p class="lede">Nếu X và Y độc lập, phân phối của tổng T = X + Y là một <b>tích chập</b>: với mỗi cách tách <i>t</i> thành <i>x</i> + (<i>t</i> − <i>x</i>), nhân hai xác suất, rồi cộng lại.</p>
      <div class="eq">${tex(String.raw`P(T = t) = \sum_x P(X = x)\,P(Y = t - x), \qquad f_T(t) = \int f_X(x)\,f_Y(t - x)\,dx`)}</div>
      <p>Lấy hai biến Unif(0, 1) độc lập. Cặp (U<sub>1</sub>, U<sub>2</sub>) được trải đều trên hình vuông đơn vị, nên P(T ≤ <i>t</i>) là diện tích phần hình vuông dưới đường <i>u</i><sub>1</sub> + <i>u</i><sub>2</sub> = <i>t</i>. Với <i>t</i> ≤ 1 đó là một tam giác diện tích <i>t</i>²/2; với <i>t</i> ≥ 1 đó là tất cả trừ một góc, 1 − (2 − <i>t</i>)²/2.</p>
      <p>Đạo hàm của nó là mật độ <b>tam giác</b>, tăng đến một đỉnh ở 1. Cộng hai mật độ phẳng cho một cái lều. P(T ≤ 0.5) = ${f(M.P_T_LE_HALF, 3)} và P(T ≤ 1.5) = ${f(M.P_T_LE_1_5, 3)}. Trong hình, đường quét qua hình vuông và các cặp đỏ nằm dưới nó được tính vào diện tích bên phải.</p>
      <p>Một số họ phân phối đóng với phép cộng các thành viên độc lập: Pois(λ) + Pois(μ) là Pois(λ + μ), Bin(<i>n</i>, <i>p</i>) + Bin(<i>m</i>, <i>p</i>) là Bin(<i>n</i> + <i>m</i>, <i>p</i>), và N(μ<sub>1</sub>, σ<sub>1</sub>²) + N(μ<sub>2</sub>, σ<sub>2</sub>²) là N(μ<sub>1</sub> + μ<sub>2</sub>, σ<sub>1</sub>² + σ<sub>2</sub>²). Cộng thêm một biến đều thứ ba và cái lều bo tròn thành ba đoạn bậc hai; cứ cộng tiếp và hình dạng tiến về phân phối chuẩn (Chương 6).</p>`,
    cam: { target: [ST.conv - 0.3, 3.2, 0], az: 0, el: 3, dist: 46 }, lit: 'tarea', look: {}, scene: 'conv',
    fig: "Hai biến đều tạo thành một tam giác",
  },
  {
    kicker: '5.5', title: "Kỳ vọng có điều kiện", sub: "Luật Adam và luật Eve",
    body: `
      <p class="lede">E(Y | X) là trung bình của Y khi đã biết X. Bản thân nó là một biến ngẫu nhiên, một hàm của X. Lấy trung bình nó theo X cho lại trung bình chung: <b>luật Adam</b>, E(Y) = E(E(Y | X)).</p>
      <p>Tung một con xúc xắc, X, và tung X đồng xu cân đối. Gọi Y là số mặt ngửa. Khi biết X = <i>x</i>, Y là Bin(<i>x</i>, 1/2), nên E(Y | X) = X/2, các dấu đỏ trong hình. Khi đó</p>
      <div class="eq">${tex(String.raw`E(Y) = E\!\left(\frac{X}{2}\right) = \frac{3.5}{2} = ${f(M.E_Y, 2)}`)}</div>
      <p>Phương sai tách làm hai, <b>luật Eve</b>: độ phân tán trung bình bên trong mỗi giá trị của X, cộng với độ phân tán của các trung bình giữa chúng.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{Var}(Y) &= E\big(\operatorname{Var}(Y \mid X)\big) + \operatorname{Var}\big(E(Y \mid X)\big) \\ &= E\!\left(\frac{X}{4}\right) + \operatorname{Var}\!\left(\frac{X}{2}\right) = ${f(M.E_VAR, 3)} + ${f(M.VAR_E, 3)} = ${f(M.VAR_Y, 3)} \end{aligned}`)}</div>
      <p>Var(Y | X) = X/4 là phương sai nhị thức <i>np</i>(1 − <i>p</i>), và Var(X/2) = (35/12)/4. Các chấm xanh là các lượt thử đến nay, và đường xanh là trung bình của chúng, ổn định về mức đường đứt nét ${f(M.E_Y, 2)}.</p>
      <p>Tính PMF của Y bằng luật xác suất toàn phần cho cùng đáp số, với bảy tổng gồm sáu số hạng. Đặt điều kiện theo điều bạn muốn biết nhất thường là đường ngắn nhất đến một giá trị trung bình.</p>`,
    cam: { target: [ST.adam - 1.2, 3.8, 0], az: 0, el: 3, dist: 38 }, lit: 'condmean', look: {}, scene: 'adam',
    fig: "Một con xúc xắc, rồi bấy nhiêu đồng xu",
  },
];

export const PLATES = {
  // 5.1, 5.2
  floor: { text: "36 kết cục đồng khả năng của hai con xúc xắc, nhóm theo số nhỏ hơn và số lớn hơn của chúng.", facts: () => [["các ô có L = H", '6'], ["các ô có L < H", '15']] },
  joint: { text: "PMF đồng thời của L và H. Các cột cộng lại bằng 1.", facts: () => [['P(L = H = 3)', '1/36'], ['P(L = 2, H = 5)', '2/36'], ['P(L = 5, H = 2)', '0']] },
  slice: { text: "Một hàng của PMF đồng thời: các cặp có L = i.", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(L = i)', `${13 - 2 * i}/36`]]; } },
  margH: { text: "PMF biên của H, con xúc xắc lớn hơn: cộng từng cột.", facts: () => [['P(H = 6)', '11/36'], ['P(H = 1)', '1/36'], ['E(H)', f(M.EH, 4)]] },
  margL: { text: "PMF biên của L, con xúc xắc nhỏ hơn: cộng từng hàng.", facts: () => [['P(L = 1)', '11/36'], ['P(L = 6)', '1/36'], ['E(L)', f(M.EL, 4)]] },
  cond: { text: "PMF có điều kiện của H khi biết L = i: lát cắt chia cho P(L = i). Nó cộng lại bằng 1.", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(H = i | L = i)', f(M.condH(i)[i - 1], 3)], ['E(H | L = i)', f(M.E_H_GIVEN_L[i - 1], 3)]]; } },
  // 5.3
  points: { text: "Các lần rút một cặp chuẩn hai chiều chuẩn tắc: X = Z₁, Y = ρZ₁ + √(1 − ρ²) Z₂.", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ["r mẫu", f(M.corrOf(r), 3)]]; } },
  rhoLine: { text: "Đường y = ρx. Với cặp này, E(Y | X = x) = ρx: một đường hồi quy.", facts: s => [['slope', f(M.rhoAt(M.clk(s, 'cloud')), 2)]] },
  varsum: { text: "Var(X + Y) = 1 + 1 + 2ρ. Tương quan dương thêm phương sai; tương quan âm bớt đi.", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ['Var(X + Y)', f(2 + 2 * r, 2)], ['Var(X − Y)', f(2 - 2 * r, 2)]]; } },
  // 5.4
  pairs: { text: "400 cặp Unif(0, 1) độc lập: đỏ nếu U₁ + U₂ ≤ t.", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["tỉ lệ dưới đường", f(M.belowShare(t), 3)]]; } },
  tline: { text: "Đường u₁ + u₂ = t. Diện tích hình vuông dưới nó là P(T ≤ t).", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["diện tích phía dưới", f(M.triCdf(t), 3)]]; } },
  tri: { text: "Mật độ của T = U₁ + U₂: t với t ≤ 1, rồi 2 − t.", facts: () => [['peak', "f(1) = 1"], ['E(T)', '1'], ['Var(T)', '1/6']] },
  tarea: { text: "Diện tích dưới hình tam giác đến t: P(T ≤ t).", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ['P(T ≤ t)', f(M.triCdf(t), 4)]]; } },
  // 5.5
  trials: { text: "Mỗi lượt thử: tung con xúc xắc, tung bấy nhiêu đồng xu, đếm số mặt ngửa.", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ["Y trung bình", f(M.meanY(k), 3)]]; } },
  condmean: { text: "Khi biết X = x, Y là Bin(x, 1/2), với trung bình x/2.", facts: () => [['E(Y | X = 1)', '0.5'], ['E(Y | X = 6)', '3'], ['Var(Y | X = x)', 'x/4']] },
  mean: { text: "E(Y) = E(X/2) = 1.75, theo luật Adam.", facts: () => [['E(Y)', f(M.E_Y, 2)], ['Var(Y)', f(M.VAR_Y, 4)]] },
  avg: { text: "Số mặt ngửa trung bình qua các lượt thử đến nay.", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ['average', f(M.meanY(k), 3)]]; } },
  coins: { text: "Lượt thử này: con xúc xắc, và bấy nhiêu đồng xu. Các đồng xu đỏ rơi ngửa.", facts: s => { const t = M.TRIALS[M.trialAt(M.clk(s, 'adam')) - 1]; return [['X', `${t.x}`], ['Y', `${t.y}`]]; } },
};
