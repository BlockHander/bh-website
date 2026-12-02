// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = M.KICKS, U = M.URN, NB = M.NB, G = M.GUESS;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Biến ngẫu nhiên rời rạc", sub: "các phép đếm và điều ta kỳ vọng ở chúng",
    body: `
      <p class="lede">Năm 1898, nhà thống kê Ladislaus von Bortkiewicz công bố một bảng về những người lính kỵ binh Phổ bị ngựa đá chết. Nó trở thành ví dụ nổi tiếng nhất về một quy luật của các biến cố hiếm.</p>
      <p>Qua 20 năm ở 10 quân đoàn, có ${M.CY} năm-quân đoàn. Trong ${K.years[0]} năm-quân đoàn không ai chết; trong ${K.years[1]}, một người lính; trong ${K.years[2]}, hai; trong ${K.years[3]}, ba; trong ${K.years[4]}, bốn. Đó là ${M.TOTAL} người chết, ${f(M.LAMBDA)} mỗi năm-quân đoàn.</p>
      <p>Các dấu đỏ trong hình là giá trị mà <b>phân phối Poisson</b> với trung bình ${f(M.LAMBDA)} dự đoán. Chúng được tính từ một số duy nhất, giá trị trung bình, và khớp với các cột xanh gần như chính xác: ${M.EXPECT.map(e => f(e, 1)).join(', ')} so với ${K.years.join(', ')}.</p>
      <p>Một <b>biến ngẫu nhiên</b> biến mỗi kết cục của một phép thử thành một số, như số người chết trong một năm-quân đoàn. Chương này mô tả các biến ngẫu nhiên rời rạc bằng PMF và CDF của chúng, gặp các phân phối có tên cứ lặp lại (Bernoulli, nhị thức, siêu bội, hình học, nhị thức âm, Poisson), và xây dựng hai số tóm tắt một biến: <b>giá trị kỳ vọng</b> và <b>phương sai</b> của nó.</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: -6, el: 5, dist: 46 }, lit: 'expected', look: {}, scene: 'poisson',
    fig: "Chết vì ngựa đá",
  },
  {
    kicker: '3.1', title: "Biến ngẫu nhiên, PMF và CDF", sub: "kết cục được biến thành số",
    body: `
      <p class="lede">Một <b>biến ngẫu nhiên</b> X là một hàm từ không gian mẫu đến các số thực. Nó là <b>rời rạc</b> nếu các giá trị có thể có của nó có thể liệt kê được: <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, ….</p>
      <p>Tung hai con xúc xắc và gọi X là tổng của chúng. Kết cục (3, 5) cho X = 8, và (2, 6), (4, 4), (5, 3) và (6, 2) cũng vậy.</p>
      <p><b>Hàm khối xác suất</b> (PMF) của X là <i>p</i>(<i>x</i>) = P(X = <i>x</i>). Nó không bao giờ âm, và cộng lại bằng 1 trên các giá trị có thể có. Với tổng của hai con xúc xắc, đếm 36 kết cục đồng khả năng:</p>
      <div class="eq">${tex(String.raw`P(X = x) = \frac{6 - |x - 7|}{36}, \qquad x = 2, 3, \ldots, 12`)}</div>
      <p><b>Hàm phân phối tích lũy</b> (CDF) là F(<i>x</i>) = P(X ≤ <i>x</i>). Với X rời rạc, nó là một bậc thang: phẳng giữa các giá trị và nhảy một đoạn <i>p</i>(<i>x</i>) tại mỗi giá trị. Nó tăng từ 0 đến 1 và không bao giờ giảm. F(4) = (1 + 2 + 3)/36 = ${f(M.P_SUM_LE4, 3)}.</p>
      <p>Các chấm đỏ là tỉ lệ các lần tung rơi vào mỗi tổng đến nay. Khi các lần tung chồng chất, chúng ổn định về các cột: một PMF là mẫu hình lâu dài của các giá trị của một biến ngẫu nhiên.</p>
      <p>Hai biến ngẫu nhiên có thể có cùng phân phối mà không bằng nhau. Nếu X là con xúc xắc thứ nhất và Y là con thứ hai, X và Y có cùng PMF, nhưng X = Y chỉ trong 1/6 số lần.</p>`,
    cam: { target: [ST.dice - 0.4, 3.0, 0], az: 0, el: 3, dist: 44 }, lit: 'pmf', look: {}, scene: 'dice',
    fig: "Tổng của hai con xúc xắc",
  },
  {
    kicker: '3.2', title: "Bernoulli và nhị thức", sub: "đếm số lần thành công trong n phép thử",
    body: `
      <p class="lede">Một biến ngẫu nhiên <b>Bernoulli</b> bằng 1 (thành công) với xác suất <i>p</i> và bằng 0 trong trường hợp còn lại. Cộng <i>n</i> phép thử Bernoulli(<i>p</i>) độc lập thì số lần thành công là <b>nhị thức</b>, X ~ Bin(<i>n</i>, <i>p</i>).</p>
      <p>Mỗi dãy cụ thể có <i>k</i> lần thành công có xác suất <i>p</i><sup><i>k</i></sup>(1 − <i>p</i>)<sup><i>n</i>−<i>k</i></sup>, và có C(<i>n</i>, <i>k</i>) dãy như vậy:</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad k = 0, 1, \ldots, n`)}</div>
      <p>Hình giữ <i>n</i> = ${M.BIN.n} và trượt <i>p</i> từ ${M.BIN.pLo} đến ${M.BIN.pHi}. Khi <i>p</i> nhỏ các cột dồn gần 0 và lệch phải; ở <i>p</i> = 1/2 chúng đối xứng; khi <i>p</i> lớn chúng phản chiếu lại. Cái nêm đỏ là trung bình, <i>np</i> (được chứng minh ở 3.6).</p>
      <p><b>Ví dụ: đoán mò.</b> Một bài kiểm tra có ${G.n} câu trắc nghiệm, mỗi câu 4 lựa chọn. Một học sinh đoán mò tất cả, nên X ~ Bin(${G.n}, ${G.p}). Điểm khả dĩ nhất là ${G.n * G.p}, với P(X = 5) = ${f(M.GUESS_5, 3)}. Để đậu cần ${G.pass}:</p>
      <div class="eq">${tex(String.raw`P(X \ge ${G.pass}) = \sum_{k=${G.pass}}^{${G.n}} \binom{${G.n}}{k} (0.25)^k (0.75)^{${G.n}-k} \approx ${f(M.GUESS_PASS, 4)}`)}</div>
      <p>Khoảng 1 trên ${Math.round(1 / M.GUESS_PASS)}. Nếu X ~ Bin(<i>n</i>, <i>p</i>) thì <i>n</i> − X ~ Bin(<i>n</i>, 1 − <i>p</i>): hãy đếm số lần thất bại thay thế. Và tổng của Bin(<i>n</i>, <i>p</i>) và Bin(<i>m</i>, <i>p</i>) độc lập là Bin(<i>n</i> + <i>m</i>, <i>p</i>).</p>`,
    cam: { target: [ST.binom - 0.1, 2.4, 0], az: 0, el: 3, dist: 33 }, lit: 'binbars', look: {}, scene: 'binom',
    fig: "Hai mươi phép thử, p trượt",
  },
  {
    kicker: '3.3', title: "Phân phối siêu bội", sub: "rút không hoàn lại",
    body: `
      <p class="lede">Một chiếc bình chứa <i>w</i> quả bóng trắng (ở đây là đỏ) và <i>b</i> quả bóng đen. Rút <i>n</i> quả không hoàn lại, mọi tập con đều đồng khả năng. Số X quả bóng đỏ được rút là <b>siêu bội</b>, X ~ HGeom(<i>w</i>, <i>b</i>, <i>n</i>):</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{\binom{w}{k}\binom{b}{n-k}}{\binom{w+b}{n}}`)}</div>
      <p>Chọn <i>k</i> trong số quả đỏ và <i>n</i> − <i>k</i> trong số quả đen, trên mọi cách chọn <i>n</i> quả. Hình rút ${U.n} quả từ ${U.w} quả đỏ và ${U.b} quả đen, hết lần này đến lần khác.</p>
      <p>Các lần rút không độc lập: mỗi quả đỏ được rút làm quả tiếp theo ít có khả năng là đỏ hơn. Vì vậy X không phải nhị thức, dù trung bình của nó như nhau, <i>n</i> · <i>w</i>/(<i>w</i> + <i>b</i>) = ${f(M.H_MU, 1)}. Không hoàn lại thì ít phân tán hơn: phương sai ${f(M.H_VAR, 3)} so với ${f(M.B_VAR, 3)} của Bin(${U.n}, 0.4).</p>
      ${tbl(["<i>k</i>", ...M.HKS], [['HGeom', ...M.HPMF.map(p => f(p, 3))], ["Khoảng", ...M.BPMF.map(p => f(p, 3))]])}
      <p>Khi bình lớn so với mẫu, rút không hoàn lại gần giống như rút có hoàn lại, và phân phối siêu bội tiến gần đến nhị thức. Đó là lý do một cuộc thăm dò 1000 người từ hàng triệu người có thể được coi là nhị thức.</p>
      <p><b>Quân át.</b> Số quân át trong một ván poker 5 lá là HGeom(4, 48, 5). P(không có át) = C(48, 5)/C(52, 5) = ${f(M.ACES[0], 4)}, nên P(có ít nhất một) = ${f(1 - M.ACES[0], 4)}. Cùng công thức đó đếm số cá được đánh dấu trong mẫu bắt lại, và số linh kiện lỗi trong một lô được kiểm tra.</p>`,
    cam: { target: [ST.hyper - 0.6, 3.0, 0], az: 0, el: 3, dist: 38 }, lit: 'hpmf', look: {}, scene: 'hyper',
    fig: "Sáu quả từ chiếc bình",
  },
  {
    kicker: '3.4', title: "Phân phối hình học và nhị thức âm", sub: "chờ các lần thành công",
    body: `
      <p class="lede">Thực hiện các phép thử Bernoulli(<i>p</i>) độc lập. Số <b>lần thất bại trước lần thành công đầu tiên</b> là <b>hình học</b>, X ~ Geom(<i>p</i>): P(X = <i>k</i>) = (1 − <i>p</i>)<sup><i>k</i></sup><i>p</i>, với <i>k</i> = 0, 1, 2, ….</p>
      <p>Một số sách đếm thay vào đó số phép thử đến và gồm cả lần thành công đầu tiên; đó là X + 1, với trung bình 1/<i>p</i>. Hãy đọc định nghĩa trước khi dùng một công thức.</p>
      <p>Số lần thất bại trước lần thành công thứ <i>r</i> là <b>nhị thức âm</b>, X ~ NBin(<i>r</i>, <i>p</i>). Phép thử cuối phải là lần thành công thứ <i>r</i>, và <i>r</i> − 1 lần thành công còn lại có thể nằm ở bất kỳ đâu trong <i>k</i> + <i>r</i> − 1 phép thử đầu:</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{k + r - 1}{r - 1} p^r (1-p)^k`)}</div>
      <p>Hình cho thấy <i>r</i> = ${NB.r}, <i>p</i> = ${NB.p}. Mỗi lượt chạy bày các phép thử của nó cho đến lần thành công thứ ba, rồi thả một quả bóng xuống giá trị X của nó.</p>
      <p>Một nhị thức âm là tổng của <i>r</i> biến hình học độc lập: số lần thất bại trước lần thành công đầu tiên, rồi trước lần thứ hai, và cứ thế. Mỗi biến có trung bình (1 − <i>p</i>)/<i>p</i> = ${f(M.GEO_MU, 1)}, nên</p>
      <div class="eq">${tex(String.raw`E(X) = \frac{r(1-p)}{p} = \frac{${NB.r}(${f(1 - NB.p, 1)})}{${NB.p}} = ${f(M.NB_MU, 1)}`)}</div>
      <p><b>Tính không nhớ.</b> P(X ≥ <i>j</i> + <i>k</i> | X ≥ <i>j</i>) = P(X ≥ <i>k</i>) với một biến hình học: sau <i>j</i> lần thất bại, thời gian chờ còn lại có cùng phân phối như lúc đầu. Trong các phân phối rời rạc trên 0, 1, 2, … chỉ phân phối hình học có tính chất này.</p>`,
    cam: { target: [ST.nbin - 0.2, 3.0, 0], az: 0, el: 3, dist: 35 }, lit: 'trials', look: {}, scene: 'nbin',
    fig: "Cho đến lần thành công thứ ba",
  },
  {
    kicker: '3.5', title: "Phân phối Poisson", sub: "các biến cố hiếm trong nhiều cơ hội",
    body: `
      <p class="lede">X ~ Pois(λ) nếu</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{e^{-\lambda} \lambda^k}{k!}, \qquad k = 0, 1, 2, \ldots`)}</div>
      <p>Chúng cộng lại bằng 1 vì Σ λ<sup><i>k</i></sup>/<i>k</i>! = <i>e</i><sup>λ</sup>. Cả trung bình và phương sai của một biến Poisson đều là λ.</p>
      <p><b>Mô hình Poisson.</b> Khi có nhiều cơ hội cho một biến cố, mỗi cơ hội ít có khả năng và gần như độc lập với các cơ hội khác, thì số biến cố xảy ra xấp xỉ Poisson với λ là số kỳ vọng. Số email trong một giờ, số lỗi chính tả trên một trang, số người chết vì ngựa đá.</p>
      <p>Trong hình, λ = ${M.TOTAL}/${M.CY} = ${f(M.LAMBDA)} người chết mỗi năm-quân đoàn, và số đếm kỳ vọng cho <i>k</i> người chết là ${M.CY} × <i>e</i><sup>−0.61</sup>(0.61)<sup><i>k</i></sup>/<i>k</i>!.</p>
      ${tbl(['deaths', ...K.deaths], [['corps-years', ...K.years], ["Poisson", ...M.EXPECT.map(e => f(e, 1))]])}
      <p>Một cách kiểm tra đó là Poisson: phương sai của dữ liệu là ${f(M.K_VAR, 3)}, gần với trung bình ${f(M.LAMBDA)} của nó.</p>
      <p><b>Xấp xỉ nhị thức.</b> Nếu <i>n</i> lớn và <i>p</i> nhỏ thì Bin(<i>n</i>, <i>p</i>) ≈ Pois(<i>np</i>). Với <i>n</i> = ${M.APPROX.n}, <i>p</i> = ${M.APPROX.p}: P(X = ${M.APPROX.k}) là ${f(M.APPROX_BIN, 4)} chính xác và ${f(M.APPROX_POIS, 4)} theo Poisson.</p>
      <p><b>Lại ngày sinh.</b> 23 người có C(23, 2) = 253 cặp, mỗi cặp trùng với xác suất 1/365, nên số cặp trùng kỳ vọng là 253/365 = ${f(M.BDAY_L, 3)}. Các cặp không hoàn toàn độc lập, nhưng Poisson cho P(không trùng) ≈ <i>e</i><sup>−${f(M.BDAY_L, 3)}</sup>, từ đó P(trùng) ≈ ${f(M.BDAY_APPROX, 3)}. Đáp số chính xác từ 1.4 là ${f(M.BDAY_EXACT, 3)}.</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: 0, el: 3, dist: 45 }, lit: 'data', look: {}, scene: 'poisson',
    fig: "Quy luật của các số nhỏ",
  },
  {
    kicker: '3.6', title: "Kỳ vọng và tính tuyến tính", sub: "giá trị trung bình, và vì sao tổng dễ tính",
    body: `
      <p class="lede"><b>Giá trị kỳ vọng</b> của một X rời rạc là trung bình của các giá trị của nó, mỗi giá trị được gia quyền bằng xác suất của nó:</p>
      <div class="eq">${tex(String.raw`E(X) = \sum_x x\, P(X = x)`)}</div>
      <p>Nó là điểm cân bằng của PMF, và là trung bình dài hạn của nhiều bản sao độc lập của X.</p>
      <p><b>Tính tuyến tính.</b> Với mọi biến ngẫu nhiên X và Y và hằng số <i>c</i>,</p>
      <div class="eq">${tex(String.raw`E(X + Y) = E(X) + E(Y), \qquad E(cX) = c\,E(X)`)}</div>
      <p>Điều này đúng ngay cả khi X và Y phụ thuộc nhau, và đó là sự thật hữu ích nhất về kỳ vọng.</p>
      <p><b>Biến chỉ thị.</b> Biến chỉ thị I<sub>A</sub> bằng 1 nếu A xảy ra và 0 nếu không, nên E(I<sub>A</sub>) = P(A). Để tìm trung bình của một phép đếm, hãy viết nó thành tổng các biến chỉ thị và cộng các xác suất của chúng. Một nhị thức là tổng của <i>n</i> biến chỉ thị Bernoulli(<i>p</i>), nên E(X) = <i>np</i>. Một siêu bội là tổng của <i>n</i> biến chỉ thị, mỗi lần rút một biến, mỗi biến đỏ với xác suất <i>w</i>/(<i>w</i> + <i>b</i>); nên trung bình của nó như nhau.</p>
      <p><b>Bài toán gửi mũ.</b> ${M.HATS.n} người gửi mũ của mình, và mũ được trả lại theo thứ tự ngẫu nhiên. Gọi I<sub><i>j</i></sub> chỉ thị rằng người <i>j</i> nhận đúng mũ của mình; P(I<sub><i>j</i></sub> = 1) = 1/${M.HATS.n}. Số lần trùng là tổng của ${M.HATS.n} biến chỉ thị, nên</p>
      <div class="eq">${tex(String.raw`E(\text{matches}) = ${M.HATS.n} \cdot \tfrac{1}{${M.HATS.n}} = 1`)}</div>
      <p>với bất kỳ số người nào. Các biến chỉ thị phụ thuộc nhau (nếu 9 người nhận đúng thì người thứ 10 cũng phải đúng), nhưng tính tuyến tính không quan tâm. Trung bình của hình qua ${M.HATS.rounds} vòng là ${f(M.meanSoFar(M.HATS.rounds - 1), 3)}.</p>
      <p>Số ngày sinh khác nhau kỳ vọng trong 23 người, dùng một biến chỉ thị cho mỗi ngày trong năm: 365(1 − (364/365)<sup>23</sup>) = ${f(M.DISTINCT, 2)}.</p>`,
    cam: { target: [ST.hats + 0.4, 2.6, 0], az: 0, el: 3, dist: 43 }, lit: 'hatsg', look: {}, scene: 'hats',
    fig: "Những chiếc mũ được trả lại",
  },
  {
    kicker: '3.7', title: "Phương sai và LOTUS", sub: "trung bình cách trung bình bao xa",
    body: `
      <p class="lede"><b>Phương sai</b> của X là bình phương khoảng cách kỳ vọng đến trung bình của nó, μ = E(X). Căn bậc hai của nó là <b>độ lệch chuẩn</b>, có cùng đơn vị với X.</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X) = E\big((X - \mu)^2\big) = E(X^2) - \mu^2`)}</div>
      <p><b>LOTUS</b> (luật của nhà thống kê vô thức) tìm E(<i>g</i>(X)) mà không cần tìm phân phối của <i>g</i>(X): gia quyền mỗi <i>g</i>(<i>x</i>) bằng P(X = <i>x</i>).</p>
      <div class="eq">${tex(String.raw`E\big(g(X)\big) = \sum_x g(x)\, P(X = x)`)}</div>
      <p><b>Một con xúc xắc.</b> μ = 3.5 và, theo LOTUS, E(X<sup>2</sup>) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6. Vậy Var(X) = 91/6 − 3.5<sup>2</sup> = 35/12 ≈ ${f(M.D_VAR, 3)} và σ ≈ ${f(M.D_SD, 3)}. Trong hình, mỗi mặt mang một hình vuông có diện tích (<i>x</i> − 3.5)<sup>2</sup>; phương sai là diện tích trung bình của chúng.</p>
      <p><b>Các quy tắc.</b> Var(<i>a</i>X + <i>b</i>) = <i>a</i><sup>2</sup> Var(X): dịch chuyển không làm thay đổi gì, co giãn theo <i>a</i> làm các khoảng cách co giãn theo |<i>a</i>|. Khác với kỳ vọng, phương sai chỉ cộng được với các biến <b>độc lập</b>: Var(X + Y) = Var(X) + Var(Y). Tổng của hai con xúc xắc có phương sai 2 × 35/12 = 35/6 ≈ ${f(M.SUM_VAR, 3)}.</p>
      ${tbl(['distribution', 'mean', 'variance'], [['Bern(<i>p</i>)', "<i>p</i>", "<i>p</i>(1 − <i>p</i>)"], ['Bin(<i>n</i>, <i>p</i>)', "<i>np</i>", "<i>np</i>(1 − <i>p</i>)"], ['Geom(<i>p</i>)', "(1 − <i>p</i>)/<i>p</i>", "(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['NBin(<i>r</i>, <i>p</i>)', "<i>r</i>(1 − <i>p</i>)/<i>p</i>", "<i>r</i>(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['Pois(λ)', 'λ', 'λ']])}
      <p>Phương sai của nhị thức là tổng của <i>n</i> phương sai Bernoulli độc lập. Phương sai của phân phối hình học đến từ LOTUS và một chuỗi hình học được đạo hàm.</p>`,
    cam: { target: [ST.spread - 0.6, 2.8, 0], az: 0, el: 3, dist: 40 }, lit: 'squares', look: {}, scene: 'spread',
    fig: "Các khoảng cách bình phương",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // dice
  pmf: { text: "PMF của tổng hai con xúc xắc: số kết cục trong 36 kết cục có mỗi tổng, chia cho 36.", facts: () => [['P(X = 7)', f(M.P_SUM_7, 4)], ['P(X = 2)', f(1 / 36, 4)]] },
  rolls: { text: "Tỉ lệ các lần tung có mỗi tổng, đến nay.", facts: s => { const n = M.rollN(M.clk(s, 'dice')), fr = M.freqAt(n); return [['rolls', `${n}`], ["tỉ lệ số 7", f(fr[5], 3)], ['P(X = 7)', f(M.P_SUM_7, 3)]]; } },
  cdf: { text: "CDF, F(x) = P(X ≤ x): một bậc thang tăng từ 0 đến 1.", facts: () => [4, 7, 10].map(x => [`F(${x})`, f(M.CSUM[x - 2], 4)]) },
  // binom
  binbars: { text: "PMF nhị thức với n = 20 tại p hiện tại.", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['p', f(p, 3)], ['P(X = 10)', f(M.binomPdf(10, 20, p), 4)], ["trung bình np", f(20 * p, 2)]]; } },
  binmean: { text: "Trung bình của Bin(n, p) là np.", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['np', f(20 * p, 2)], ["phương sai np(1 − p)", f(20 * p * (1 - p), 3)]]; } },
  slider: { text: "p, xác suất thành công ở mỗi phép thử.", facts: s => [['p', f(M.binP(M.clk(s, 'binom')), 3)]] },
  // hyper
  urn: { text: `${U.w} quả bóng đỏ và ${U.b} quả bóng đen. Mỗi lần rút lấy một quả ra, nên các lần rút sau phụ thuộc vào các lần trước.`, facts: s => { const c = M.clk(s, 'hyper'), o = M.ORDERS[M.drawIdx(c)], st = Math.min(M.drawStep(c), U.n); return [['drawn', `${st} of ${U.n}`], ["đỏ đến nay", `${M.redOf(o.slice(0, st))}`]]; } },
  hpmf: { text: "PMF siêu bội: k quả đỏ trong 6 quả rút không hoàn lại.", facts: () => M.HPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  bpmf: { text: "Phân phối nhị thức có cùng trung bình: cùng các lần rút nhưng có hoàn lại. Nó phân tán hơn.", facts: () => [['mean', f(M.H_MU, 2)], ["phương sai, nhị thức", f(M.B_VAR, 3)], ["phương sai, siêu bội", f(M.H_VAR, 3)]] },
  // nbin
  nbars: { text: "PMF nhị thức âm: số lần thất bại trước lần thành công thứ 3 ở p = 0.4.", facts: () => M.NPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  nmean: { text: "Trung bình, r(1 − p)/p: ba lần chờ hình học, mỗi lần (1 − p)/p.", facts: () => [['E(X)', f(M.NB_MU, 2)], ['Var(X)', f(M.NB_VAR, 2)]] },
  trials: { text: "Một lượt các phép thử cho đến lần thành công thứ ba.", facts: s => { const g = M.nbAt(M.clk(s, 'nbin')), t = M.RUNS[g.i]; return [['run', `${g.i + 1}`], ["số lần thử đến nay", `${g.open}`], ['X', g.done ? `${t.length - NB.r}` : '…']]; } },
  // poisson
  data: { text: "Số liệu của Bortkiewicz: các năm-quân đoàn có 0, 1, 2, 3 và 4 người chết, được hiện ra từng cái một.", facts: s => { const c = M.countsAt(M.kickN(M.clk(s, 'poisson'))); return K.deaths.map(k => [`${k} deaths`, `${c[k]}`]); } },
  expected: { text: "Điều mà một mô hình Poisson với λ = 0.61 kỳ vọng trong 200 năm-quân đoàn.", facts: () => K.deaths.map(k => [`${k} deaths`, f(M.EXPECT[k], 1)]) },
  grid: { text: "200 năm-quân đoàn, mỗi năm một ô.", facts: s => { const n = M.kickN(M.clk(s, 'poisson')); return [['shown', `${n}`], ['deaths', `${M.YEARS.slice(0, n).reduce((a, b) => a + b, 0)}`]]; } },
  // hats
  people: { text: "Mười người, mỗi người chờ chiếc mũ của mình.", facts: () => [['people', `${M.HATS.n}`], ['P(person j matches)', '1/10']] },
  hatsg: { text: "Các chiếc mũ được trả lại theo thứ tự ngẫu nhiên. Màu đỏ: trở về đúng chủ.", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['round', `${k + 1}`], ['matches', `${M.matches(M.SHUF[k])}`]]; } },
  average: { text: "Số lần trùng trung bình qua các vòng đến nay. Kỳ vọng của nó là 1.", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['rounds', `${k + 1}`], ['average', f(M.meanSoFar(k), 3)]]; } },
  // spread
  die: { text: "Một con xúc xắc cân đối: mỗi mặt có xác suất 1/6.", facts: () => [['E(X)', '3.5'], ['E(X²)', '91/6']] },
  dmean: { text: "Trung bình, 3.5: không phải là giá trị mà con xúc xắc có thể hiện.", facts: () => [['μ', '3.5']] },
  dsd: { text: "Một độ lệch chuẩn về mỗi phía của trung bình.", facts: () => [['σ', f(M.D_SD, 4)], ['σ²', f(M.D_VAR, 4)]] },
  squares: { text: "Một hình vuông cạnh |x − 3.5| cho mỗi mặt. Gia quyền 1/6 mỗi hình, diện tích trung bình của chúng là phương sai.", facts: s => { const k = M.faceAt(M.clk(s, 'spread')), x = M.DIE[k]; return [['face', `${x}`], ["(x − μ)²", f((x - 3.5) ** 2, 2)], ['Var(X)', f(M.D_VAR, 4)]]; } },
};
