// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, live } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -5e-10 ? '−' : '') + Math.abs(x).toFixed(n);
const ti = s => tex.inline(s), td = s => `<div class="eq">${tex(s)}</div>`;
const al = (...rows) => td(String.raw`\begin{aligned}${rows.join(String.raw`\\`)}\end{aligned}`);   // a working, one step per line
const R = String.raw;
const sums = Object.fromEntries(M.KINDS.map(k => [k, M.sum(k, M.N2)]));
const legs = M.TABLE.t.slice(1).map((t, i) => (t - M.TABLE.t[i]) * (M.TABLE.r[i] + M.TABLE.r[i + 1]) / 2);

export const PAGES = [
  {
    kicker: "Chương 6", title: "Tích phân", sub: "cộng các phần lại",
    body: `
      <p class="lede">Đạo hàm phân tích một đại lượng biến thiên thành tốc độ thay đổi của nó. Tích phân ghép nó lại: cộng tốc độ × bề rộng, từng lát một, thành một tổng.</p>
      <p>Hình đặt các hình chữ nhật dưới ${ti(R`y = 1 + \tfrac{x^2}{4}`)} từ ${ti("x = 0")} đến ${ti('4')}. Mỗi hình là chiều cao nhân chiều rộng; gộp lại chúng gần lấp đầy miền. Với ${M.N0} hình, tổng là ${f(M.sum('right', M.N0), 3)}; với ${M.NS.at(-1)} hình, tổng là ${f(M.sum('right', M.NS.at(-1)), 3)}; khi qua giới hạn, nó đúng bằng diện tích, ${ti(R`\tfrac{28}{3}`)} ≈ ${f(M.EXACT, 3)}.</p>
      <p>Chương này: ý nghĩa của diện tích dưới đồ thị tốc độ; ước lượng nó bằng các tổng; tích phân xác định như giới hạn của các tổng đó; Định lí cơ bản, biến diện tích thành nguyên hàm; và các cách tìm nguyên hàm: các quy tắc cơ bản, phép đổi biến và đại số, và với BC, tích phân từng phần, phân tích thành phân thức đơn giản và tích phân suy rộng.</p>
    `,
    cam: { target: [ST.riemann + 0.3, 0.2, 0], az: -34, el: 16, dist: 25 }, lit: 'slabsR', look: { open: 1 }, scene: 'open',
    fig: "Các hình chữ nhật lấp đầy một diện tích",
  },
  {
    kicker: '6.1', title: "Sự tích lũy của lượng thay đổi", sub: "tốc độ × thời gian, cộng lại",
    body: `
      <p class="lede">Khi tốc độ biến thiên không đổi, độ biến thiên bằng tốc độ × thời gian: đó là diện tích hình chữ nhật dưới đồ thị tốc độ. Khi tốc độ thay đổi, độ biến thiên vẫn là diện tích dưới đồ thị của nó.</p>
      <p>Một hạt chuyển động trên một đường thẳng với vận tốc ${ti(R`v(t) = t(4 - t)`)} m/s trong ${ti(R`0 \le t \le 5`)}. Một trục tính bằng m/s và trục kia bằng s, nên diện tích tính bằng mét.</p>
      <table class="data">
        <tr><th>đoạn</th><th>diện tích</th><th>ý nghĩa</th></tr>
        <tr><td>0 đến 4 s, phía trên</td><td>${ti(R`\tfrac{32}{3}`)} ≈ ${f(M.FWD1)}</td><td>${f(M.FWD1)} m về phía trước</td></tr>
        <tr><td>4 đến 5 s, phía dưới</td><td>${ti(R`\tfrac{7}{3}`)} ≈ ${f(M.BACK1)}</td><td>${f(M.BACK1)} m lùi lại</td></tr>
      </table>
      <p>Diện tích phía dưới trục được tính là độ biến thiên âm. <b>Độ dịch chuyển</b> là ${f(M.FWD1)} − ${f(M.BACK1)} = ${f(M.DISP1)} m; <b>quãng đường đi được</b> tính cả hai phần là dương, ${f(M.FWD1)} + ${f(M.BACK1)} = ${f(M.DIST1)} m.</p>
      <p>Chấm đỏ trên trục số luôn nằm ở giá trị diện tích đại số tính đến lúc đó: nó đi tới khi đồ thị nằm trên trục và quay lại tại ${ti("t = 4")}, nơi ${ti('v')} đổi dấu.</p>`,
    cam: { target: [ST.flow + 0.5, -1.3, 0], az: -4, el: 4, dist: 33 }, lit: 'track', look: {}, scene: 'flow',
    fig: "Vận tốc và quãng đường mà nó cộng lại",
  },
  {
    kicker: '6.2', title: "Tổng Riemann", sub: "hình chữ nhật và hình thang",
    body: `
      <p class="lede">Để ước lượng một diện tích, hãy chia ${ti("[a, b]")} thành nhiều phần, đặt một hình chữ nhật hoặc một hình thang lên mỗi phần rồi cộng diện tích của chúng.</p>
      <p>Dưới ${ti(R`f(x) = 1 + \tfrac{x^2}{4}`)} trên ${ti('[0, 4]')} với ${M.N2} phần có bề rộng 1 (diện tích chính xác ${f(M.EXACT, 3)}):</p>
      <table class="data">
        <tr><th>tổng</th><th>chiều cao của mỗi phần</th><th>giá trị</th><th></th></tr>
        <tr><td>trái</td><td>${ti('f')} tại đầu mút trái</td><td>${f(sums.left)}</td><td>thiếu</td></tr>
        <tr><td>phải</td><td>${ti('f')} tại đầu mút phải</td><td>${f(sums.right)}</td><td>thừa</td></tr>
        <tr><td>điểm giữa</td><td>${ti('f')} tại điểm giữa</td><td>${f(sums.midpoint)}</td><td>thiếu</td></tr>
        <tr><td>hình thang</td><td>trung bình của hai đầu mút</td><td>${f(sums.trapezoid)}</td><td>thừa</td></tr>
      </table>
      <p>${ti('f')} là hàm <b>đồng biến</b>, nên tổng trái nhỏ hơn giá trị thật và tổng phải lớn hơn. Hàm <b>lõm lên</b>, nên các hình thang nằm trên đường cong và tổng điểm giữa quá nhỏ. (Hàm nghịch biến hoặc lõm xuống: ngược lại.)</p>
      <p>Một bảng số liệu có thể có các bề rộng không đều nhau: hãy dùng từng bề rộng. Nước chảy vào với tốc độ ${ti('R(t)')} L/min:</p>
      <table class="data"><tr><th>${ti('t')} (min)</th>${M.TABLE.t.map(t => `<td>${t}</td>`).join('')}</tr><tr><th>${ti('R(t)')}</th>${M.TABLE.r.map(r => `<td>${r}</td>`).join('')}</tr></table>
      <p>Các hình thang có bề rộng ${M.TABLE.t.slice(1).map((t, i) => t - M.TABLE.t[i]).join(', ')}: ${legs.join(' + ')} = ${f(M.tableSum('trapezoid'), 1)} lít.</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: -6, el: 4, dist: 22 }, lit: 'slabsR', look: { cyc: 1 }, scene: 'cycle',
    fig: "Trái, phải, điểm giữa, hình thang",
  },
  {
    kicker: '6.3', title: "Tích phân xác định", sub: "giới hạn của các tổng",
    body: `
      <p class="lede">Càng nhiều phần mỏng hơn thì ước lượng càng tốt. Tích phân xác định là giá trị mà các tổng tiến tới khi các phần thu nhỏ đến không.</p>
      <p>Viết tổng phải bằng kí hiệu sigma, với ${ti(R`\Delta x = \tfrac{b-a}{n}`)} và ${ti(R`x_i = a + i\,\Delta x`)}:</p>
      ${td(R`\int_a^b f(x)\,dx = \lim_{n\to\infty} \sum_{i=1}^{n} f(x_i)\,\Delta x`)}
      <p>Với hàm liên tục ${ti('f')}, giới hạn tồn tại, và các tổng trái, phải và điểm giữa đều tiến tới nó. Dưới ${ti(R`1 + \tfrac{x^2}{4}`)} trên ${ti('[0, 4]')}:</p>
      <table class="data"><tr><th>${ti('n')}</th>${[4, 16, 64].map(n => `<td>${n}</td>`).join('')}<td>→ ∞</td></tr>
        <tr><th>tổng phải</th>${[4, 16, 64].map(n => `<td>${f(M.sum('right', n), 3)}</td>`).join('')}<td>${f(M.EXACT, 3)}</td></tr></table>
      <p>Hãy đọc một giới hạn theo chiều ngược lại bằng cách đối chiếu các thành phần của nó:</p>
      ${td(R`\lim_{n\to\infty} \sum_{i=1}^{n} \Big(1 + \frac14\Big(\frac{4i}{n}\Big)^2\Big)\frac{4}{n}`)}
      <p>${ti(R`\Delta x = \tfrac4n`)} cho biết ${ti("b - a = 4")}, và ${ti(R`x_i = \tfrac{4i}{n}`)} cho biết ${ti("a = 0")}: đó là ${ti(R`\int_0^4 \big(1 + \tfrac{x^2}{4}\big)\,dx`)}. Nếu bắt đầu từ ${ti("a = 1")} thay vào đó, ${ti(R`x_i = 1 + \tfrac{4i}{n}`)}, thì cùng tổng ấy là ${ti(R`\int_1^5 \big(1 + \tfrac{(x-1)^2}{4}\big)\,dx`)}.</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: 8, el: 6, dist: 22 }, lit: 'slabsR', look: {}, scene: 'refine',
    fig: "Nhân đôi số phần",
  },
  {
    kicker: '6.4', title: "Hàm tích lũy", sub: "Định lí cơ bản của giải tích, phần một",
    body: `
      <p class="lede">Cho cận trên thay đổi thì tích phân trở thành một hàm số: diện tích tính đến lúc đó.</p>
      <p>Đồ thị phía trên là ${ti('f')}: một nửa hình tròn bán kính 2 trên ${ti('[-2, 2]')}, rồi các đoạn thẳng đến ${ti('(4, -2)')} và ${ti('(6, 0)')}. Bên dưới là ${ti(R`g(x) = \int_{-2}^{x} f(t)\,dt`)}.</p>
      <p>Đi thêm một dải mỏng ${ti('h')}, diện tích tăng thêm khoảng ${ti(R`f(x)\,h`)}: ${ti('g')} tăng với tốc độ ${ti('f(x)')}. Đó là <b>Định lí cơ bản của giải tích</b>:</p>
      ${td(R`\frac{d}{dx}\int_a^x f(t)\,dt = f(x)`)}
      <p>Vậy ${ti(R`g(2) = 2\pi`)} (nửa hình tròn) và ${ti(R`g'(1) = f(1) = \sqrt3`)}; tiếp tuyến màu xanh của ${ti('g')} có hệ số góc ${ti('f(x)')}.</p>
      <p>Với một hàm ${ti('u(x)')} làm cận trên, quy tắc dây chuyền thêm một thừa số ${ti(R`u'(x)`)}. Với ${ti(R`h(x) = \int_{-2}^{x^2} f(t)\,dt`)}:</p>
      ${al(R`h'(x) &= f(x^2)\cdot 2x`, R`h'(1) &= 2f(1) = 2\sqrt3 \approx ${f(M.H1, 3)}`)}`,
    cam: { target: [ST.acc, 0.35, 0], az: -4, el: 3, dist: 35 }, lit: 'tangentG', look: {}, scene: 'acc',
    fig: "Diện tích đến nay và hệ số góc của nó",
  },
  {
    kicker: '6.5', title: "Đọc một hàm tích lũy", sub: "f cho biết điều gì về g",
    body: `
      <p class="lede">Vì ${ti(R`g' = f`)}, đồ thị của ${ti('f')} là đồ thị hệ số góc của ${ti('g')}, và mọi điều từ các chương về đạo hàm đều có thể đọc ra từ đó.</p>
      <table class="data">
        <tr><th>đồ thị của ${ti('f')}</th><th>thì ${ti('g')}</th></tr>
        <tr><td>nằm trên trục</td><td>đồng biến</td></tr>
        <tr><td>cắt trục từ + sang −</td><td>đạt cực đại tương đối</td></tr>
        <tr><td>đồng biến (${ti(R`g'' = f' > 0`)})</td><td>lõm lên</td></tr>
        <tr><td>đổi chiều (cực đại hoặc cực tiểu của ${ti('f')})</td><td>tại điểm uốn</td></tr>
      </table>
      <p>Ở đây ${ti('g')} đồng biến trên ${ti('(-2, 2)')} và nghịch biến trên ${ti('(2, 6)')}: giá trị lớn nhất của nó là ${ti(R`g(2) = 2\pi \approx ${f(2 * Math.PI)}`)}. Để tìm giá trị nhỏ nhất tuyệt đối, hãy so sánh hai đầu mút, ${ti("g(-2) = 0")} và ${ti(R`g(6) = 2\pi - 4 \approx ${f(M.gS(6))}`)}: đó là 0, tại ${ti("x = -2")}.</p>
      <p>${ti('f')} đồng biến trên ${ti('(-2, 0)')} và ${ti('(4, 6)')}, nơi ${ti('g')} lõm lên, và nghịch biến trên ${ti('(0, 4)')}, nơi nó lõm xuống. Các điểm đổi chiều của ${ti('f')} tại ${ti("x = 0")} và ${ti('4')} là các điểm uốn của ${ti('g')}.</p>`,
    cam: { target: [ST.acc, 0.35, 0], az: 5, el: 3, dist: 35 }, lit: 'features', look: { feat: 1 }, scene: 'acc',
    fig: "Giá trị lớn nhất và các chỗ uốn",
  },
  {
    kicker: '6.6', title: "Tính chất của tích phân xác định", sub: "tách, đổi cận, nhân hằng số",
    body: `
      <p class="lede">Tích phân xác định có thể cộng, nhân hệ số và đảo cận đúng như diện tích đại số vẫn làm.</p>
      <table class="data">
        <tr><td>${ti(R`\int_a^a f = 0`)}</td><td>không có bề rộng thì không có diện tích</td></tr>
        <tr><td>${ti(R`\int_b^a f = -\int_a^b f`)}</td><td>đảo cận thì đổi dấu</td></tr>
        <tr><td>${ti(R`\int_a^c f + \int_c^b f = \int_a^b f`)}</td><td>các phần liền kề cộng lại</td></tr>
        <tr><td>${ti(R`\int_a^b (kf \pm g) = k\!\int_a^b f \pm \int_a^b g`)}</td><td>hằng số và tổng được đưa ra ngoài</td></tr>
      </table>
      <p>Việc tách này đúng với mọi ${ti('c')}: trong hình, ${ti('c')} trượt qua lại, và phần đỏ với phần xanh luôn cộng lại thành cùng một tổng.</p>
      <p>Với ${ti('f')} này, nửa hình tròn cho ${ti(R`\int_{-2}^{2} f = 2\pi`)} và tam giác bên dưới cho ${ti(R`\int_{2}^{6} f = -\tfrac12(4)(2) = -4`)}, nên ${ti(R`\int_{-2}^{6} f = 2\pi - 4 \approx ${f(M.intS(-2, 6))}`)} và ${ti(R`\int_{6}^{2} f = 4`)}. Nhân hệ số và cộng:</p>
      ${al(R`\int_{-2}^{6} (3f + 1)\,dx &= 3(2\pi - 4) + 8`, R`&= 6\pi - 4 \approx ${f(M.SCALED)}`)}
      <p>Hằng số 1 có tích phân bằng độ rộng của khoảng, tức 8, chứ không phải 1.</p>`,
    cam: { target: [ST.prop + 0.1, -1, 0], az: -3, el: 3, dist: 25 }, lit: 'splitC', look: {}, scene: 'prop',
    fig: "Tách tại điểm c bất kì",
  },
  {
    kicker: '6.7', title: "Định lí cơ bản của giải tích, phần hai", sub: "diện tích từ nguyên hàm",
    body: `
      <p class="lede">Để tìm một diện tích chính xác, bạn không cần giới hạn của các tổng: chỉ cần một nguyên hàm bất kì. Nếu ${ti(R`F' = f`)} và ${ti('f')} liên tục trên ${ti("[a, b]")},</p>
      ${td(R`\int_a^b f(x)\,dx = F(b) - F(a)`)}
      <p>Vì sao: ${ti(R`G(x) = \int_a^x f`)} là một nguyên hàm (phần một), với ${ti("G(a) = 0")}; mọi nguyên hàm khác là ${ti("G + C")}, và ${ti('C')} triệt tiêu trong hiệu.</p>
      ${al(R`\int_1^2 x^2\,dx &= \Big[\frac{x^3}{3}\Big]_1^2`, R`&= \frac83 - \frac13 = \frac73 \approx ${f(M.FTC7, 3)}`)}
      <p>Trong hình, diện tích màu đỏ dưới ${ti('x^2')} tăng từ ${ti("x = 1")}, và độ tăng màu đỏ ${ti('F(b) - F(a)')} ở bên phải tăng theo. Đường cong ${ti(R`\tfrac{x^3}{3} + C`)} lên xuống khi ${ti('C')} thay đổi; còn độ tăng thì không bao giờ đổi.</p>
      <p>Đọc theo chiều ngược lại, đây là <b>định lí độ biến thiên thực</b>, ${ti(R`F(b) = F(a) + \int_a^b F'(x)\,dx`)}: nếu ${ti(`F(1) = ${M.T7.F1}`)} và ${ti(R`F'(x) = x^2`)}, thì ${ti(R`F(2) = ${M.T7.F1} + \tfrac73 = \tfrac{22}{3}`)}.</p>`,
    cam: { target: [ST.ftc - 0.4, 0.3, 0], az: -3, el: 3, dist: 25 }, lit: 'rise', look: {}, scene: 'ftc',
    fig: "Diện tích chính là độ tăng",
  },
  {
    kicker: '6.8', title: "Nguyên hàm", sub: "đảo ngược phép lấy đạo hàm",
    body: `
      <p class="lede">${ti(R`\int f(x)\,dx = F(x) + C`)} nghĩa là ${ti(R`F' = f`)}. ${ti("+ C")} rất quan trọng: mọi phép tịnh tiến theo phương thẳng đứng của ${ti('F')} đều có cùng đạo hàm.</p>
      <table class="data">
        <tr><td>${ti(R`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C,\ n \ne -1`)}</td><td>${ti(R`\int \frac1x\,dx = \ln|x| + C`)}</td></tr>
        <tr><td>${ti(R`\int e^x\,dx = e^x + C`)}</td><td>${ti(R`\int a^x\,dx = \frac{a^x}{\ln a} + C`)}</td></tr>
        <tr><td>${ti(R`\int \cos x\,dx = \sin x + C`)}</td><td>${ti(R`\int \sin x\,dx = -\cos x + C`)}</td></tr>
        <tr><td>${ti(R`\int \sec^2 x\,dx = \tan x + C`)}</td><td>${ti(R`\int \sec x\tan x\,dx = \sec x + C`)}</td></tr>
        <tr><td>${ti(R`\int \frac{dx}{1+x^2} = \arctan x + C`)}</td><td>${ti(R`\int \frac{dx}{\sqrt{1-x^2}} = \arcsin x + C`)}</td></tr>
      </table>
      <p>Tổng và bội số hằng được lấy theo từng số hạng:</p>
      ${td(R`\int (x^2 - 1)\,dx = \frac{x^3}{3} - x + C`)}
      <p>Hình vẽ năm đường cong của họ này. Tại mỗi ${ti('x')}, các tiếp tuyến của chúng song song, đều có hệ số góc ${ti("x^2 - 1")}: chúng chỉ khác nhau về độ cao. Thêm một dữ kiện nữa sẽ chọn ra một đường cong: ${ti(`F(0) = ${M.C8}`)} cho ${ti(`C = ${M.C8}`)}, đường màu đỏ.</p>`,
    cam: { target: [ST.family + 0.2, 0, 0], az: 3, el: 3, dist: 25 }, lit: 'family', look: {}, scene: 'family',
    fig: "Một hệ số góc, nhiều độ cao",
  },
  {
    kicker: '6.9', title: "Phép đổi biến", sub: "quy tắc đạo hàm hàm hợp, chạy ngược lại",
    body: `
      <p class="lede">Quy tắc dây chuyền cho ta ${ti(R`\frac{d}{dx}F(g(x)) = f(g(x))\,g'(x)`)}. Vậy khi hàm dưới dấu tích phân có dạng đó, hãy đặt ${ti("u = g(x)")} và ${ti(R`du = g'(x)\,dx`)}:</p>
      ${td(R`\int f(g(x))\,g'(x)\,dx = \int f(u)\,du`)}
      <p>Hãy đổi cả cận, từ các giá trị của ${ti('x')} sang các giá trị của ${ti('u')}. Với ${ti("u = x^2")}:</p>
      ${al(R`&\int_0^{\sqrt{\pi/2}} 2x\cos(x^2)\,dx`, R`&= \int_0^{\pi/2} \cos u\,du`, R`&= \sin\tfrac\pi2 - \sin 0 = 1`)}
      <p>Vì sao: một dải có bề rộng ${ti('dx')} tại ${ti('x')} được chuyển đến ${ti("u = x^2")} và bị giãn thành bề rộng ${ti(R`du = 2x\,dx`)}. Thừa số ${ti('2x')} chính là độ giãn đó, nên các dải màu xanh có diện tích bằng nhau và các phần diện tích màu đỏ đầy lên cùng nhau.</p>
      <p>Thiếu một hằng số thì có thể bù được, ${ti(R`\int x\cos(x^2)\,dx = \tfrac12\sin(x^2) + C`)}; thiếu ${ti('x')} thì không.</p>`,
    cam: { target: [ST.sub + 0.25, -0.1, 0], az: -3, el: 3, dist: 25 }, lit: 'strips', look: {}, scene: 'sub',
    fig: "Cùng một diện tích, theo x và theo u",
  },
  {
    kicker: '6.10', title: "Phép chia và hoàn thành bình phương", sub: "viết lại rồi lấy tích phân",
    body: `
      <p class="lede">Một số hàm hữu tỉ không khớp với quy tắc nào khi để nguyên; chỉ cần biến đổi đại số một chút là chúng thành dạng khớp. <b>Chia đa thức</b>, khi bậc của tử không nhỏ hơn bậc của mẫu:</p>
      ${td(R`\frac{x^2+2x+2}{x+1} = (x + 1) + \frac{1}{x+1}`)}
      ${al(R`&\int_0^2 \frac{x^2+2x+2}{x+1}\,dx`, R`&= \Big[\frac{x^2}{2} + x + \ln|x+1|\Big]_0^2`, R`&= 4 + \ln 3 \approx ${f(M.DIV10, 3)}`)}
      <p>Ở trên, lớp màu đỏ nằm trên ${ti("x + 1")} nhấc lên: đó chỉ là ${ti(R`\tfrac{1}{x+1}`)}.</p>
      <p><b>Hoàn thành bình phương</b>, với mẫu là tam thức bậc hai không có nghiệm thực, rồi ${ti(R`\int \frac{du}{u^2 + a^2} = \frac1a\arctan\frac ua`)}:</p>
      ${al(R`\int_{-1}^{1} \frac{4\,dx}{(x+1)^2 + 4} &= \Big[2\arctan\frac{x+1}{2}\Big]_{-1}^{1}`, R`&= 2\cdot\frac\pi4 = \frac\pi2`)}
      <p>Bên dưới: ${ti(R`\tfrac{4}{x^2+4}`)} trượt sang trái 1 đơn vị đến ${ti(R`\tfrac{4}{x^2+2x+5}`)}. Hoàn thành bình phương là một phép tịnh tiến.</p>`,
    cam: { target: [ST.div + 0.6, 0.55, 0], az: -3, el: 3, dist: 28 }, lit: 'quotient', look: {}, scene: 'div',
    fig: "Một thương cộng với một phần dư; một phép dịch chuyển",
  },
  {
    kicker: "6.11 · BC", title: "Tích phân từng phần", sub: "quy tắc đạo hàm của tích, chạy ngược lại",
    body: `
      <p class="lede">Quy tắc tích ${ti(R`(uv)' = u'v + uv'`)}, sau khi lấy tích phân và sắp xếp lại, cho</p>
      ${td(R`\int u\,dv = uv - \int v\,du`)}
      <p>Hãy chọn ${ti('u')} sao cho đơn giản hơn khi lấy đạo hàm và ${ti('dv')} dễ lấy tích phân. Với ${ti(R`\int_0^1 xe^x\,dx`)} hãy lấy ${ti("u = x")}, ${ti(R`dv = e^x dx`)}, nên ${ti("du = dx")}, ${ti(R`v = e^x`)}:</p>
      ${al(R`\int_0^1 x e^x\,dx &= \big[x e^x\big]_0^1 - \int_0^1 e^x\,dx`, R`&= e - (e - 1) = 1`)}
      <p>Hình vẽ đồ thị ${ti(R`(u, v) = (x, e^x)`)}. Đường cong chia hình chữ nhật ${ti('uv')} thành ${ti(R`\int v\,du`)} ở dưới (màu đỏ) và ${ti(R`\int u\,dv`)} bên cạnh (màu xanh): tại ${ti("x = 1")}, ${ti("(e - 1) + 1 = e")}.</p>
      <p>Cách chọn tương tự dùng được cho ${ti(R`\int x\cos x\,dx = x\sin x + \cos x + C`)}. Với ${ti(R`\int \ln x\,dx`)}, hãy lấy ${ti(R`u = \ln x`)}, ${ti("dv = dx")}.</p>`,
    cam: { target: [ST.parts + 0.15, 0.1, 0], az: -3, el: 3, dist: 22 }, lit: 'rectP', look: {}, scene: 'parts',
    fig: "uv, tách bởi đường cong",
  },
  {
    kicker: "6.12 · BC", title: "Phân thức đơn giản", sub: "tách ra rồi lấy logarit",
    body: `
      <p class="lede">Nếu mẫu phân tích được thành các nhân tử bậc nhất phân biệt, hàm số tách thành các phân thức đơn giản, mỗi phân thức có tích phân là một logarit.</p>
      ${al(R`\frac{3}{x(x+3)} &= \frac{A}{x} + \frac{B}{x+3}`, R`3 &= A(x+3) + Bx`)}
      <p>Hãy chọn ${ti('x')} để triệt tiêu một số hạng: ${ti("x = 0")} cho ${ti("3 = 3A")}, nên ${ti("A = 1")}; ${ti("x = -3")} cho ${ti("3 = -3B")}, nên ${ti("B = -1")}.</p>
      ${al(R`&\int_1^3 \Big(\frac1x - \frac{1}{x+3}\Big)dx`, R`&= \Big[\ln\frac{x}{x+3}\Big]_1^3 = \ln\frac12 - \ln\frac14`, R`&= \ln 2 \approx ${f(M.PF12, 3)}`)}
      <p>Trong hình, ${ti(R`\tfrac1x`)} màu đỏ và ${ti(R`-\tfrac{1}{x+3}`)} màu xanh cộng lại, theo từng độ cao, thành đường cong màu đen: thanh đỏ đi lên, thanh xanh đi xuống, và chúng kết thúc ở đường cong đó. Phần diện tích màu xám là ${ti(R`\ln 2`)}. (Nếu bậc của tử không nhỏ hơn bậc của mẫu, hãy chia trước.)</p>`,
    cam: { target: [ST.pf + 0.35, 0.3, 0], az: -3, el: 3, dist: 22 }, lit: 'pieceA', look: {}, scene: 'pf',
    fig: "Hai phần đơn giản, một đường cong",
  },
  {
    kicker: "6.13 · BC", title: "Tích phân suy rộng", sub: "một miền vô tận, diện tích hữu hạn?",
    body: `
      <p class="lede">Tích phân trên một khoảng vô hạn, hoặc của một hàm số tiến ra vô cực, được định nghĩa bằng một giới hạn. Nếu giới hạn tồn tại thì tích phân <b>hội tụ</b>; nếu không thì nó <b>phân kì</b>.</p>
      ${al(R`\int_1^\infty \frac{dx}{x^2} &= \lim_{b\to\infty}\Big(1 - \frac1b\Big) = 1`, R`\int_1^\infty \frac{dx}{x} &= \lim_{b\to\infty} \ln b = \infty`)}
      <p>Hai đường cong trông giống nhau, nhưng ở hình dưới, diện tích màu đỏ tính đến lúc này dần tiến tới 1 còn diện tích màu xanh cứ tiếp tục tăng. Tại ${ti(`b = ${M.B13}`)} chúng là ${f(M.area2(M.B13), 3)} và ${f(M.area1(M.B13), 3)}; ${ti(R`\ln b`)} vượt qua mọi giới hạn, chỉ là rất chậm. Nói chung, ${ti(R`\int_1^\infty x^{-p}\,dx`)} hội tụ khi và chỉ khi ${ti("p > 1")}.</p>
      <p>Khi hàm số không bị chặn ở một đầu mút, hãy lấy giới hạn tại đó:</p>
      ${td(R`\int_0^1 \frac{dx}{\sqrt x} = \lim_{a\to 0^+}\big(2 - 2\sqrt a\big) = 2`)}`,
    cam: { target: [ST.improper + 0.3, -0.45, 0], az: -3, el: 3, dist: 27 }, lit: 'tally', look: {}, scene: 'improper',
    fig: "Một diện tích hội tụ, một diện tích thì không",
  },
  {
    kicker: '6.14', title: "Chọn phương pháp", sub: "đọc hàm dưới dấu tích phân trước",
    body: `
      <p class="lede">Trước khi tính tích phân, hãy xem dạng của hàm dưới dấu tích phân; thường dạng đó cho biết phương pháp.</p>
      <table class="data">
        <tr><th>hàm dưới dấu tích phân</th><th>phương pháp</th><th>nguyên hàm</th><th>${ti(R`\int_0^3`)}</th></tr>
        ${M.PICK.map(p => `<tr><td>${ti(p.tex)}</td><td>${p.how}</td><td>${ti(p.anti)}</td><td>${f(p.val, 3)}</td></tr>`).join('')}
      </table>
      <p>Kiểm tra theo thứ tự này: một quy tắc cơ bản (nếu cần thì khai triển trước); một hàm nhân với đạo hàm của hàm trong; một hàm hữu tỉ có bậc tử ≥ bậc mẫu; mẫu bậc hai không có nghiệm thực; ở BC, tích của các loại hàm khác nhau, hoặc mẫu có các nhân tử bậc nhất phân biệt.</p>
      <p>Chú ý các trường hợp dễ nhầm: ${ti(R`\frac{2x}{x^2+1}`)} là phép đổi biến (cho logarit), nhưng ${ti(R`\frac{1}{x^2+1}`)} cho arctan.</p>`,
    cam: { target: [ST.pick + 0.2, 0.4, 0], az: -3, el: 3, dist: 22 }, lit: 'integrand', look: {}, scene: 'pick',
    fig: "Sáu hàm dưới dấu tích phân, sáu phương pháp",
  },
];

const f3 = x => f(x, 3);
export const PLATES = {
  // opener, 6.2, 6.3
  curveR: { text: "Hàm số được lấy tích phân, f(x) = 1 + x²/4 trên [0, 4]. Hàm này tăng và lõm lên trên đoạn đó, điều này quyết định tổng nào lớn hơn giá trị đúng. Diện tích chính xác dưới đường cong là 28/3.", facts: () => [['f(0), f(4)', '1, 5'], ['antiderivative', "x + x³/12"], ["diện tích chính xác", f3(M.EXACT)]] },
  slabsR: { text: "Mỗi dải là một số hạng của tổng: chiều cao nhân với bề rộng Δx. Chiều cao lấy ở đầu trái, đầu phải hoặc giữa của đoạn đó; hình thang dùng cả hai đầu. Càng nhiều đoạn, sai số càng nhỏ.", facts: s => {
    const k = live.cyc ? M.kindAt(s.c) : 'right', n = live.cyc ? M.N2 : live.open ? M.N0 : M.nAt(s.c), v = M.sum(k, n);
    return [['kind', k], ['n', `${n}`], ["Δx", f3(4 / n)], ['sum', f3(v)], ['exact', f3(M.EXACT)], ['error', f3(v - M.EXACT)]]; } },
  // 6.1
  rate: { text: "Vận tốc v(t) = t(4 − t) m/s. Phía trên trục, hạt chuyển động về phía trước; phía dưới, hạt chuyển động lùi. Diện tích dưới đường cong, tính phần dưới trục là âm, chính là độ dịch chuyển.", facts: () => [["diện tích 0–4 s", `+${f3(M.FWD1)} m`], ["diện tích 4–5 s", `−${f3(M.BACK1)} m`], ['displacement', `${f3(M.DISP1)} m`], ['distance', `${f3(M.DIST1)} m`]] },
  now: { text: "Thời điểm mà diện tích đã được quét tới. Tốc độ ở đây là tốc độ thay đổi của diện tích, và do đó của vị trí.", facts: s => { const t = M.flowT(s.c); return [['t', `${f(t)} s`], ['v(t)', `${f(M.v1(t))} m/s`], ["diện tích tính đến lúc này", `${f3(M.X1(t))} m`]]; } },
  track: { text: "Vị trí của hạt: diện tích đại số từ 0 đến lúc này. Hạt đi tới khi v > 0, dừng lại ở t = 4 rồi quay trở lại.", facts: s => { const t = M.flowT(s.c), x = M.X1(t), d = t <= 4 ? x : M.FWD1 + (M.FWD1 - x); return [['t', `${f(t)} s`], ['position', `${f3(x)} m`], ["quãng đường đã đi", `${f3(d)} m`]]; } },
  // 6.4–6.5
  fGraph: { text: "f: một nửa hình tròn bán kính 2 tâm ở gốc tọa độ, rồi một đoạn thẳng từ (2, 0) đến (4, −2) và một đoạn nữa đi lên đến (6, 0). Diện tích phía trên trục được cộng vào g; diện tích phía dưới bị trừ đi.", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['f(x)', f3(M.fS(x))], ["diện tích phía trên", '2π'], ["diện tích phía dưới", '4']]; } },
  gGraph: { text: "g(x) = ∫ f(t) dt từ −2 đến x, là diện tích đại số tính đến lúc này. Màu xám là toàn bộ đồ thị; màu đỏ là phần đã được quét.", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['g(x)', f3(M.gS(x))], ['g(−2), g(2), g(6)', `0, ${f3(2 * Math.PI)}, ${f3(M.gS(6))}`]]; } },
  tangentG: { text: "Tiếp tuyến của g tại x. Hệ số góc của nó là f(x), đọc trực tiếp từ đồ thị phía trên: Định lí cơ bản của giải tích, d/dx ∫ f(t) dt = f(x).", facts: s => { const x = M.accX(s.c), h = 1e-4; return [['x', f(x)], ["hệ số góc của g (số)", f3((M.gS(x + h) - M.gS(x - h)) / (2 * h))], ['f(x)', f3(M.fS(x))]]; } },
  features: { text: "g đạt cực đại tại nơi f đổi dấu từ dương sang âm (x = 2), và có các điểm uốn tại nơi f đổi chiều (x = 0, đỉnh của nó, và x = 4, điểm thấp nhất của nó).", facts: () => [['max', `g(2) = 2π ≈ ${f3(2 * Math.PI)}`], ['inflection', `g(0) = π ≈ ${f3(Math.PI)}`], ['inflection', `g(4) = 2π − 2 ≈ ${f3(M.gS(4))}`], ["giá trị nhỏ nhất tuyệt đối", "g(−2) = 0"]] },
  // 6.6
  fProp: { text: "Cùng hàm f: một nửa hình tròn, rồi một tam giác nằm dưới trục.", facts: () => [["∫ từ −2 đến 2", `2π ≈ ${f3(2 * Math.PI)}`], ["∫ từ 2 đến 6", '−4'], ["∫ từ −2 đến 6", `2π − 4 ≈ ${f3(M.intS(-2, 6))}`]] },
  splitC: { text: "Chia [−2, 6] tại c: tích phân từ −2 đến c (đỏ) cộng tích phân từ c đến 6 (xanh) bằng toàn bộ, dù c ở đâu.", facts: s => { const c = M.propC(s.c), l = M.intS(-2, c), r = M.intS(c, 6); return [['c', f(c)], ["∫ từ −2 đến c", f3(l)], ["∫ từ c đến 6", f3(r)], ['sum', f3(l + r)]]; } },
  // 6.7
  fFtc: { text: "f(x) = x². Diện tích màu đỏ chạy từ a = 1 đến b.", facts: s => { const b = M.ftcB(s.c); return [['b', f(b)], ["diện tích (Simpson)", f3(M.simpson(M.f7, 1, Math.max(b, 1)))]]; } },
  FFtc: { text: "F(x) = x³/3 + C. Với mọi C, F đều là nguyên hàm của x²; hình liên tục thay đổi C.", facts: s => [["C hiện tại", f(M.ftcC(s.c))], ['F′(x)', 'x²']] },
  rise: { text: "Độ tăng của F từ x = a đến x = b. Nó bằng diện tích dưới f, và C, vốn nâng cả hai đầu lên như nhau, bị triệt tiêu.", facts: s => { const b = M.ftcB(s.c), C = M.ftcC(s.c); return [['F(a)', f3(M.F7(1) + C)], ['F(b)', f3(M.F7(b) + C)], ['F(b) − F(a)', f3(M.F7(b) - M.F7(1))], ["tại b = 2", `7/3 ≈ ${f3(M.FTC7)}`]]; } },
  // 6.8
  family: { text: "Các nguyên hàm của x² − 1 khác nhau một hằng số: mỗi nguyên hàm là x³/3 − x tịnh tiến lên hoặc xuống. Tại mọi x, các tiếp tuyến của chúng song song.", facts: s => { const x = M.famX(s.c); return [['x', f(x)], ["hệ số góc của mỗi hàm", f3(M.f8(x))], ["C đang hiển thị", '−2, −1, 0, 1, 2']] } },
  picked: { text: "Một điều kiện ban đầu chọn ra một nguyên hàm: F(0) = 1 cho 0 − 0 + C = 1, nên F(x) = x³/3 − x + 1.", facts: s => { const x = M.famX(s.c); return [['F(x)', "x³/3 − x + 1"], ['F(0)', '1'], [`F(${f(x)})`, f3(M.F8(x) + 1)]]; } },
  // 6.9
  xSide: { text: "Tích phân như đã viết, theo x: 2x cos(x²) từ 0 đến √(π/2).", facts: s => { const x = M.subX(s.c); return [['x', f3(x)], ["diện tích tính đến lúc này", f3(M.simpson(M.h9, 0, x))]]; } },
  uSide: { text: "Sau khi đặt u = x²: cos u từ 0 đến π/2. Diện tích tính đến lúc này là sin u.", facts: s => { const x = M.subX(s.c); return [["u = x²", f3(x * x)], ["diện tích đến nay, sin u", f3(Math.sin(x * x))]]; } },
  strips: { text: "Một dải rộng dx tại x, và vị trí của nó trong u: tại x², bề rộng (x + dx)² − x² ≈ 2x dx. Cao hơn và mỏng hơn, hoặc thấp hơn và rộng hơn: diện tích vẫn như nhau.", facts: s => { const x = M.subX(s.c), x2 = Math.min(x + M.DX9, M.XB9); return [["độ rộng theo x", f3(x2 - x)], ["độ rộng theo u", f3(x2 * x2 - x * x)], ["diện tích theo x", f3(M.simpson(M.h9, x, x2, 40))], ["diện tích theo u", f3(Math.sin(x2 * x2) - Math.sin(x * x))]]; } },
  // 6.10
  quotient: { text: "Chia đa thức: (x² + 2x + 2) ÷ (x + 1) = x + 1, dư 1. Đường thẳng màu xanh là thương x + 1; lớp màu đỏ là 1/(x + 1).", facts: () => [["∫₀² (x + 1)", '4'], ["∫₀² 1/(x + 1)", `ln 3 ≈ ${f3(Math.log(3))}`], ['total', f3(M.DIV10)]] },
  square: { text: "x² + 2x + 5 = (x + 1)² + 4, nên đường cong là 4/(u² + 4) dịch sang trái 1 đơn vị, và tích phân cho ra một arctan.", facts: s => [["độ dịch hiện tại", f(M.shift10(s.c))], ["∫ từ −1 đến 1", `π/2 ≈ ${f3(M.SQV10)}`]] },
  // 6.11
  curveP: { text: "Đường cong được vẽ bởi (u, v) = (x, eˣ) khi x chạy từ 0 đến 1.", facts: s => { const x = M.partsS(s.c); return [['x', f3(x)], ['u', f3(x)], ['v', f3(Math.exp(x))]]; } },
  rectP: { text: "Hình chữ nhật có đỉnh (u, v) có diện tích uv. Đường cong chia nó thành ∫ v du (đỏ, dưới đường cong) và ∫ u dv (xanh, bên cạnh đường cong). Đó là tích phân từng phần, dưới dạng một hình ảnh.", facts: s => { const x = M.partsS(s.c); return [['uv', f3(x * Math.exp(x))], ["∫ v du", f3(M.vdu(x))], ["∫ u dv", f3(M.udv(x))], ['sum', f3(M.vdu(x) + M.udv(x))]]; } },
  // 6.12
  fPf: { text: "Hàm dưới dấu tích phân 3/(x(x + 3)), là tổng của hai phần. Diện tích màu xám từ 1 đến 3 là ln 2.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['f(x)', f3(M.f12(x))], ["∫ từ 1 đến 3", `ln 2 ≈ ${f3(M.PF12)}`]]; } },
  pieceA: { text: "1/x: phần A/x với A = 1, tìm được bằng cách thay x = 0 vào 3 = A(x + 3) + Bx.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['1/x', f3(M.pA12(x))], ["∫ từ 1 đến 3", `ln 3 ≈ ${f3(Math.log(3))}`]]; } },
  pieceB: { text: "−1/(x + 3): phần B/(x + 3) với B = −1, tìm được bằng cách thay x = −3.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ["−1/(x + 3)", f3(M.pB12(x))], ["∫ từ 1 đến 3", `−ln (6/4) ≈ ${f3(-Math.log(1.5))}`]]; } },
  // 6.13
  inv1: { text: "y = 1/x. Diện tích từ 1 đến b là ln b, tăng không giới hạn: ∫ từ 1 đến ∞ phân kì.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area1(b))], ["khi b → ∞", '∞']]; } },
  inv2: { text: "y = 1/x². Diện tích từ 1 đến b là 1 − 1/b, không bao giờ vượt quá 1: ∫ từ 1 đến ∞ hội tụ về 1.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area2(b))], ["khi b → ∞", '1']]; } },
  tally: { text: "Hai diện tích như các hàm của b. 1 − 1/b tiến gần đường màu đỏ tại 1; ln b tiếp tục tăng.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ["1 − 1/b", f3(M.area2(b))], ["ln b", f3(M.area1(b))], ["tại b = 1000", `${f3(M.area2(1000))}, ${f3(M.area1(1000))}`]]; } },
  // 6.14
  integrand: { text: "Mỗi lần một hàm dưới dấu tích phân, biến đổi dần thành hàm tiếp theo. Phần tô màu là tích phân của nó từ 0 đến 3.", facts: s => { const p = M.PICK[M.pickAt(s.c).i]; return [['method', p.how], ["∫ từ 0 đến 3", f3(p.val)]]; } },
};
