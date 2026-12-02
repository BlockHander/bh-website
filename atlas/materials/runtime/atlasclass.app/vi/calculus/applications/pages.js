// The chapter, page by page (AP Calculus AB/BC Unit 8): text on the left; for the figure on the right the camera, the
// lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 3) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => +x.toFixed(n);   // plain, for inside tex
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Chương 8", title: "Ứng dụng của tích phân", sub: "cộng các lát cắt lại",
    body: `
      <p class="lede">Tích phân xác định cộng các lát cắt mỏng lại. Thay đổi lát cắt là gì, và cùng một tích phân có thể đo giá trị trung bình, độ biến thiên ròng, diện tích, thể tích hay độ dài.</p>
      <p>Hình này quay miền giữa ${tex.inline(String.raw`y = \sqrt{x}`)} và ${tex.inline(String.raw`y = x/2`)} quanh đường thẳng <i>y</i> = −1. Mỗi lát cắt của vật thể là một <b>vòng đệm</b>, tức là một đĩa có lỗ, với độ dày ${tex.inline('dx')}, bán kính ngoài ${tex.inline(String.raw`R = \sqrt{x} + 1`)} và bán kính trong ${tex.inline(String.raw`r = \tfrac{x}{2} + 1`)}. Cộng tất cả lại:</p>
      <div class="eq">${tex(String.raw`V = \pi\int_0^4 (R^2 - r^2)\,dx = \frac{16\pi}{3}`)}</div>
      <p>Mọi trang của chương này đều làm theo ba bước giống nhau:</p>
      <ul class="rules">
        <li>vẽ một lát cắt, rồi viết kích thước của nó theo <i>x</i> (hoặc <i>y</i>)</li>
        <li>tìm chỗ các lát cắt bắt đầu và kết thúc</li>
        <li>lấy tích phân kích thước của một lát cắt trên khoảng đó</li>
      </ul>`,
    cam: { target: [ST.washo + 2, -0.9, 0], az: 26, el: 26, dist: 25 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "Một miền được quay thành một vật thể rắn",
  },
  {
    kicker: '8.1', title: "Giá trị trung bình", sub: "chiều cao có cùng diện tích",
    body: `
      <p class="lede"><b>Giá trị trung bình</b> của <i>f</i> trên [<i>a</i>, <i>b</i>] là chiều cao của hình chữ nhật trên [<i>a</i>, <i>b</i>] có cùng diện tích với miền dưới đồ thị <i>f</i>:</p>
      <div class="eq">${tex(String.raw`f_\text{avg} = \frac{1}{b - a}\int_a^b f(x)\,dx`)}</div>
      <p>Với ${tex.inline(String.raw`f(x) = \tfrac{x^2}{2} + 1`)} trên [0, 3]: ${tex.inline(String.raw`\int_0^3 f\,dx = \left[\tfrac{x^3}{6} + x\right]_0^3 = ${g(M.AV.int)}`)}, nên ${tex.inline(String.raw`f_\text{avg} = ${g(M.AV.int)}/3 = ${g(M.AV.avg)}`)}.</p>
      <p>Lí do: lấy mẫu <i>f</i> tại điểm giữa của <i>n</i> đoạn bằng nhau rồi tính trung bình. Giá trị trung bình là một tổng Riemann chia cho <i>b</i> − <i>a</i>, nên nó tiến tới công thức tích phân:</p>
      <table class="data"><tr><th><i>n</i></th>${[1, 4, 32].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>trung bình</th>${[1, 4, 32].map(n => `<td>${f(M.sampleMean(n), 4)}</td>`).join('')}</tr></table>
      <p>Vì <i>f</i> liên tục, nó đạt giá trị trung bình ở đâu đó (định lí giá trị trung bình cho tích phân): ${tex.inline(String.raw`f(c) = ${g(M.AV.avg)}`)} tại ${tex.inline(String.raw`c = \sqrt3 \approx ${g(M.AV.c)}`)}. Đừng nhầm với <i>tốc độ biến thiên</i> trung bình, ${tex.inline(String.raw`\frac{f(3) - f(0)}{3} = ${g((M.AV.f(3) - M.AV.f(0)) / 3)}`)}.</p>`,
    cam: { target: [ST.avg + 1.55, 2.75, 0], az: -10, el: 5, dist: 25 }, lit: 'avgLevel', scene: 'avg', look: {},
    fig: "Lấy trung bình của ngày càng nhiều mẫu",
  },
  {
    kicker: '8.2', title: "Chuyển động trên một đường thẳng", sub: "độ dời và tổng quãng đường",
    body: `
      <p class="lede">Lấy tích phân vận tốc để được độ biến thiên vị trí. Lấy tích phân tốc độ, |<i>v</i>|, để được quãng đường đi được.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x(t) &= x(0) + \int_0^t v(u)\,du \\ \text{distance} &= \int_a^b |v(t)|\,dt\end{aligned}`)}</div>
      <p>Một chất điểm có ${tex.inline(String.raw`v(t) = t^2 - 4t + 3`)} m/s trên 0 ≤ <i>t</i> ≤ 4, xuất phát từ <i>x</i> = 0. Vận tốc bằng không tại <i>t</i> = 1 và <i>t</i> = 3, là nơi chất điểm quay đầu. Hãy chia khoảng tại đó:</p>
      <table class="data">
        <tr><th>khoảng</th><th>${tex.inline(String.raw`\int v\,dt`)}</th><th>chuyển động</th></tr>
        ${row('0 → 1', `+${f(M.px(1) - M.px(0))} m`, 'forward')}
        ${row('1 → 3', `${f(M.px(3) - M.px(1))} m`, 'backward')}
        ${row('3 → 4', `+${f(M.px(4) - M.px(3))} m`, 'forward')}
      </table>
      <p><b>Độ dời</b> ${tex.inline(String.raw`\int_0^4 v\,dt = ${g(M.PV_DISP)}`)} m: đoạn đi lùi triệt tiêu một đoạn đi tiến. <b>Quãng đường</b> ${tex.inline(String.raw`\int_0^4 |v|\,dt = ${g(M.PV_DIST)}`)} m: mọi đoạn đều được tính. Chất điểm kết thúc tại <i>x</i> = ${f(M.px(4))}.</p>
      <p>Điều tương tự cũng đúng ở một cấp bên dưới: ${tex.inline(String.raw`v(t) = v(0) + \int_0^t a(u)\,du`)}.</p>`,
    cam: { target: [ST.pva + 2, 1.7, 0], az: 8, el: 5, dist: 24 }, lit: 'vArea', scene: 'pva', look: {},
    fig: "Diện tích có dấu dưới đồ thị v(t)",
  },
  {
    kicker: '8.3', title: "Sự tích lũy trong ngữ cảnh", sub: "tốc độ vào, tốc độ ra",
    body: `
      <p class="lede">Một đại lượng bắt đầu từ một giá trị đã biết và thay đổi với một tốc độ đã biết: giá trị ban đầu cộng với tích phân của tốc độ.</p>
      <p>Một bể chứa ${M.TK.A0} L tại <i>t</i> = 0. Nước chảy vào với tốc độ ${tex.inline(String.raw`R(t) = 5 + 3\sin(\pi t/4)`)} và chảy ra với tốc độ ${tex.inline(String.raw`D(t) = 1 + t`)}, cả hai tính bằng lít trên phút, với 0 ≤ <i>t</i> ≤ ${M.TK.T}.</p>
      <div class="eq">${tex(String.raw`A(t) = ${M.TK.A0} + \int_0^t \big(R(s) - D(s)\big)\,ds`)}</div>
      <p>Kiểm tra đơn vị: L/phút × phút = L. Tại <i>t</i> = ${M.TK.T}: ${tex.inline(String.raw`A(${M.TK.T}) = ${M.TK.A0} + 6 + \tfrac{12}{\pi} \approx ${g(M.TK_END, 2)}`)} L.</p>
      <p><b>Khi nào bể đầy nhất?</b> ${tex.inline(String.raw`A'(t) = R(t) - D(t)`)}, bằng không tại <i>t</i> = ${M.TK_TMAX} và đổi dấu từ + sang −. So sánh với hai đầu mút:</p>
      <table class="data"><tr><th><i>t</i></th><td>0</td><td>${M.TK_TMAX}</td><td>${M.TK.T}</td></tr><tr><th><i>A</i> (L)</th><td>${f(M.tA(0), 2)}</td><td><b>${f(M.TK_MAX, 2)}</b></td><td>${f(M.TK_END, 2)}</td></tr></table>
      <p>Miền màu xanh (nước vào nhiều hơn nước ra) thêm nước; miền màu đỏ lấy bớt nước đi.</p>`,
    cam: { target: [ST.tank + 3.0, 2.8, 0], az: -6, el: 6, dist: 24 }, lit: 'net', scene: 'tank', look: {},
    fig: "Một bể nước đang đầy lên và cạn xuống",
  },
  {
    kicker: '8.4', title: "Diện tích giữa các đường cong", sub: "trên trừ dưới, theo x",
    body: `
      <p class="lede">Chia miền thành các dải đứng. Mỗi dải có chiều cao (trên − dưới) và bề rộng ${tex.inline('dx')}; hãy cộng chúng lại.</p>
      <div class="eq">${tex(String.raw`A = \int_a^b \big(\text{top}(x) - \text{bottom}(x)\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = 4x - x^2`)} và ${tex.inline(String.raw`y = x^2`)} cắt nhau tại ${tex.inline(String.raw`4x - x^2 = x^2`)}: ở <i>x</i> = 0 và <i>x</i> = 2. Ở giữa, thử <i>x</i> = 1: 3 so với 1, nên ${tex.inline(String.raw`4x - x^2`)} nằm trên.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_0^2 \big[(4x - x^2) - x^2\big]\,dx \\ &= \Big[2x^2 - \tfrac{2}{3}x^3\Big]_0^2 = \frac{8}{3}\end{aligned}`)}</div>
      <p>Trên trừ dưới không bao giờ âm, nên diện tích cũng vậy, kể cả khi miền nằm xuống dưới trục <i>x</i>. Các cận lấy từ chỗ các đường cong cắt nhau, không phải từ chỗ chúng cắt trục.</p>`,
    cam: { target: [ST.areax + 1.0, 2.0, 0], az: -8, el: 5, dist: 21 }, lit: 'axStrip', scene: 'areax', look: {},
    fig: "Một dải quét ngang qua",
  },
  {
    kicker: '8.5', title: "Diện tích theo y", sub: "phải trừ trái",
    body: `
      <p class="lede">Khi các đường cong được cho dưới dạng <i>x</i> theo <i>y</i>, hãy chia theo chiều ngang: chiều dài (phải − trái), độ dày ${tex.inline('dy')}.</p>
      <div class="eq">${tex(String.raw`A = \int_c^d \big(\text{right}(y) - \text{left}(y)\big)\,dy`)}</div>
      <p>${tex.inline(String.raw`x = y^2`)} và ${tex.inline(String.raw`x = y + 2`)} cắt nhau tại ${tex.inline(String.raw`y^2 = y + 2`)}: <i>y</i> = −1 và <i>y</i> = 2. Đường thẳng nằm bên phải.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-1}^{2} (y + 2 - y^2)\,dy \\ &= \Big[\tfrac{y^2}{2} + 2y - \tfrac{y^3}{3}\Big]_{-1}^{2} = \frac{9}{2}\end{aligned}`)}</div>
      <p>Theo <i>x</i>, cần hai tích phân, vì biên dưới đổi tại <i>x</i> = 1 (từ ${tex.inline(String.raw`-\sqrt{x}`)} sang đường thẳng):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^1 2\sqrt{x}\,dx + \int_1^4 \big(\sqrt{x} - x + 2\big)\,dx \\ &= \tfrac{4}{3} + \tfrac{19}{6} = \tfrac{9}{2}\end{aligned}`)}</div>
      <p>Hãy chọn biến sao cho các dải luôn nằm giữa cùng hai đường cong.</p>`,
    cam: { target: [ST.areay + 2.0, 0.5, 0], az: 8, el: 5, dist: 21 }, lit: 'ayStrip', scene: 'areay', look: {},
    fig: "Các dải theo y",
  },
  {
    kicker: '8.6', title: "Nhiều hơn hai giao điểm", sub: "tách tại các điểm hai đường cong cắt nhau",
    body: `
      <p class="lede">Nếu các đường cong cắt nhau bên trong khoảng, vị trí trên và dưới đổi chỗ tại đó. Hãy chia tại mọi giao điểm, hoặc lấy tích phân của |<i>f</i> − <i>g</i>|.</p>
      <p>${tex.inline(String.raw`f(x) = x^3 - 3x`)} và ${tex.inline(String.raw`g(x) = x`)} cắt nhau tại ${tex.inline(String.raw`x^3 - 4x = 0`)}: <i>x</i> = −2, 0, 2. Trên [−2, 0], <i>f</i> nằm trên (tại <i>x</i> = −1: 2 so với −1); trên [0, 2], <i>g</i> nằm trên.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-2}^{0} (x^3 - 4x)\,dx \\ &\quad + \int_0^2 (4x - x^3)\,dx \\ &= ${M.MX.left} + ${M.MX.right} = ${M.MX.area}\end{aligned}`)}</div>
      <p>Nếu không chia, hai phần sẽ triệt tiêu nhau:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\int_{-2}^{2} \big(f - g\big)\,dx &= ${M.MX.signed} \\ \int_{-2}^{2} |f - g|\,dx &= ${M.MX.area}\end{aligned}`)}</div>
      <p>Với máy tính, hãy lấy tích phân giá trị tuyệt đối; khi làm tay, hãy tìm mọi giao điểm trước.</p>`,
    cam: { target: [ST.multi, 0, 0], az: -6, el: 5, dist: 23 }, lit: 'mRegions', scene: 'multi', look: {},
    fig: "Hai phần triệt tiêu nhau",
  },
  {
    kicker: '8.7', title: "Mặt cắt ngang: hình vuông và hình chữ nhật", sub: "các tấm dựng trên một đáy",
    body: `
      <p class="lede">Một vật thể có các lát cắt với diện tích đã biết <i>A</i>(<i>x</i>) có thể tích ${tex.inline(String.raw`V = \int_a^b A(x)\,dx`)}: mỗi phiến có thể tích bằng diện tích × độ dày.</p>
      <p>Đáy là miền dưới ${tex.inline(String.raw`y = 2 - \tfrac{x^2}{2}`)}, phía trên trục <i>x</i>. Các lát cắt vuông góc với trục <i>x</i> là các <b>hình vuông</b> đứng trên đáy, nên mỗi cạnh là bề rộng của đáy tại đó, ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \int_{-2}^{2} \Big(2 - \frac{x^2}{2}\Big)^2 dx \\ &= \frac{128}{15} \approx ${g(M.CS.square)}\end{aligned}`)}</div>
      <p>Với các <b>hình chữ nhật</b> có chiều cao bằng một nửa đáy, ${tex.inline(String.raw`A = s \cdot \tfrac{s}{2}`)} và ${tex.inline(String.raw`V = \tfrac{64}{15} \approx ${g(M.CS.rect)}`)}.</p>
      <p>Cạnh là khoảng cách qua đáy (trên − dưới), không bao giờ là chiều cao so với mặt sàn.</p>`,
    cam: { target: [ST.squares, 0.9, -1.0], az: 28, el: 26, dist: 21 }, lit: 'sqSlabs', scene: 'squares', look: {},
    fig: "Các tấm vuông trên một đáy",
  },
  {
    kicker: '8.8', title: "Mặt cắt ngang: tam giác và nửa hình tròn", sub: "cùng đáy, hình dạng khác",
    body: `
      <p class="lede">Chỉ có công thức diện tích thay đổi. Hãy viết nó theo cạnh <i>s</i>(<i>x</i>) qua đáy, rồi lấy tích phân.</p>
      <table class="data">
        <tr><th>mặt cắt ngang</th><th>diện tích</th><th><i>V</i> trên đáy này</th></tr>
        ${row("hình vuông, cạnh <i>s</i>", tex.inline('s^2'), f(M.CS.square))}
        ${row("tam giác đều, cạnh <i>s</i>", tex.inline(String.raw`\tfrac{\sqrt3}{4}s^2`), f(M.CS.tri))}
        ${row("tam giác vuông cân, cạnh góc vuông <i>s</i>", tex.inline(String.raw`\tfrac12 s^2`), f(M.CS.isoRight))}
        ${row("nửa hình tròn, đường kính <i>s</i>", tex.inline(String.raw`\tfrac{\pi}{8}s^2`), f(M.CS.semi))}
      </table>
      <p>Cùng đáy như trước, ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}, nên mỗi thể tích bằng hệ số nhân với ${tex.inline(String.raw`\int_{-2}^{2} s^2\,dx = \tfrac{128}{15}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_\triangle &= \frac{\sqrt3}{4}\cdot\frac{128}{15} \approx ${g(M.CS.tri)} \\ V_\text{semi} &= \frac{\pi}{8}\cdot\frac{128}{15} = \frac{16\pi}{15} \approx ${g(M.CS.semi)}\end{aligned}`)}</div>
      <p>Nửa hình tròn đường kính <i>s</i> có bán kính <i>s</i>/2, nên diện tích của nó là ${tex.inline(String.raw`\tfrac12\pi(s/2)^2`)}. Dùng <i>s</i> làm bán kính là lỗi thường gặp.</p>`,
    cam: { target: [ST.tri, 0.7, -1.8], az: 70, el: 22, dist: 27 }, lit: 'triSlice', scene: 'tri', look: {},
    fig: "Tam giác và nửa hình tròn",
  },
  {
    kicker: '8.9', title: "Phương pháp đĩa", sub: "quay một miền quanh một trục",
    body: `
      <p class="lede">Quay một miền quanh một trục mà nó tiếp xúc dọc theo toàn bộ chiều dài. Mỗi lát cắt vuông góc với trục là một <b>hình đĩa</b> có diện tích ${tex.inline(String.raw`\pi R^2`)}.</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b R(x)^2\,dx`)}</div>
      <p>Miền dưới ${tex.inline(String.raw`y = \sqrt{x}`)}, 0 ≤ <i>x</i> ≤ 4, quay quanh trục <i>x</i>: bán kính tại <i>x</i> là chiều cao của đường cong, ${tex.inline(String.raw`R = \sqrt{x}`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx \\ &= 8\pi \approx ${g(M.DX.vol)}\end{aligned}`)}</div>
      <p><b>Quanh trục <i>y</i></b>, hãy chia theo chiều ngang và lấy tích phân theo <i>y</i>. Miền giữa ${tex.inline(String.raw`x = y^2`)} và trục <i>y</i>, 0 ≤ <i>y</i> ≤ 2, cho các hình đĩa bán kính ${tex.inline('y^2')}: ${tex.inline(String.raw`\pi\int_0^2 y^4\,dy = \tfrac{32\pi}{5} \approx ${g(M.DX.yAxis)}`)}.</p>
      <p>Các lát cắt luôn vuông góc với trục, nên bạn lấy tích phân dọc theo trục đó.</p>`,
    cam: { target: [ST.discx + 2.0, 0, 0], az: 32, el: 18, dist: 22 }, lit: 'dxSolid', scene: 'discx', look: {},
    fig: "Các đĩa quay quanh trục x",
  },
  {
    kicker: '8.10', title: "Các đĩa quay quanh các trục khác", sub: "bán kính là khoảng cách đến trục",
    body: `
      <p class="lede">Với mọi trục quay, bán kính là khoảng cách từ trục đến đường cong: ${tex.inline(String.raw`|f(x) - k|`)} với đường thẳng <i>y</i> = <i>k</i>, ${tex.inline(String.raw`|h - x(y)|`)} với <i>x</i> = <i>h</i>.</p>
      <p>Quay cùng miền đó (dưới ${tex.inline(String.raw`y = \sqrt{x}`)}, 0 ≤ <i>x</i> ≤ 4) quanh đường thẳng đứng <i>x</i> = 4. Các lát cắt nằm ngang, nên ta lấy tích phân theo <i>y</i> từ 0 đến 2. Ở độ cao <i>y</i>, miền chạy từ đường cong, ${tex.inline(String.raw`x = y^2`)}, đến trục, <i>x</i> = 4:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R(y) &= 4 - y^2 \\ V &= \pi\int_0^2 (4 - y^2)^2\,dy = \frac{256\pi}{15}\end{aligned}`)}</div>
      <p>Miền chạm trục dọc theo toàn bộ cạnh của nó (<i>x</i> = 4, 0 ≤ <i>y</i> ≤ 2), nên không có lỗ rỗng: đó là các đĩa, không phải vòng đệm.</p>
      <p>Viết bán kính dưới dạng (xa hơn) − (gần hơn) để kết quả dương; bình phương che giấu lỗi về dấu, nhưng không che được khoảng cách sai.</p>`,
    cam: { target: [ST.discv, 1.0, 0], az: 24, el: 22, dist: 24 }, lit: 'dvSolid', scene: 'discv', look: {},
    fig: "Các đĩa quay quanh x = 4",
  },
  {
    kicker: '8.11', title: "Phương pháp vòng đệm", sub: "một đĩa có lỗ",
    body: `
      <p class="lede">Khi miền không chạm trục, mỗi lát cắt là một <b>vòng đệm</b>: một đĩa ngoài trừ đi một đĩa trong.</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b \big(R(x)^2 - r(x)^2\big)\,dx`)}</div>
      <p>Miền giữa ${tex.inline(String.raw`y = \sqrt{x}`)} và ${tex.inline(String.raw`y = x/2`)} (chúng cắt nhau tại <i>x</i> = 0 và 4), quay quanh trục <i>x</i>. Bán kính ngoài là đường cong xa hơn, ${tex.inline(String.raw`R = \sqrt{x}`)}; bán kính trong là đường gần hơn, ${tex.inline(String.raw`r = x/2`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \Big(x - \frac{x^2}{4}\Big)dx \\ &= \pi\Big(8 - \frac{16}{3}\Big) = \frac{8\pi}{3}\end{aligned}`)}</div>
      <p>Bình phương từng bán kính rồi mới trừ. ${tex.inline(String.raw`\pi\int (R - r)^2\,dx`)} cho ${f(M.WX.minusSquared)}, là thể tích của một vật thể khác.</p>`,
    cam: { target: [ST.washx + 2.0, 0, 0], az: 30, el: 16, dist: 22 }, lit: 'wxWasher', scene: 'washx', look: {},
    fig: "Các vòng đệm quay quanh trục x",
  },
  {
    kicker: '8.12', title: "Các vòng đệm quay quanh các trục khác", sub: "đo mọi bán kính từ trục",
    body: `
      <p class="lede">Hãy đo cả hai bán kính từ trục quay, không phải từ trục <i>x</i>.</p>
      <p>Cùng miền đó, quay quanh <i>y</i> = −1. Đường thẳng nằm dưới miền, nên cộng thêm 1 vào mỗi độ cao:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R &= \sqrt{x} - (-1) = \sqrt{x} + 1 \\ r &= \tfrac{x}{2} + 1\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \big[R^2 - r^2\big]\,dx \\ &= \pi\int_0^4 \Big(2\sqrt{x} - \frac{x^2}{4}\Big)dx = \frac{16\pi}{3}\end{aligned}`)}</div>
      <p>Gấp đôi thể tích vòng đệm quanh trục <i>x</i>: cả lỗ rỗng lẫn vòng đều lớn lên.</p>
      <p>Quanh <i>y</i> = 2, nằm trên miền, vai trò đổi chỗ. Đường thẳng <i>y</i> = <i>x</i>/2 giờ ở xa hơn: ${tex.inline(String.raw`R = 2 - \tfrac{x}{2}`)}, ${tex.inline(String.raw`r = 2 - \sqrt{x}`)} và ${tex.inline(String.raw`V = \tfrac{8\pi}{3}`)}.</p>`,
    cam: { target: [ST.washo + 2.0, -1.0, 0], az: 30, el: 14, dist: 27 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "Các vòng đệm quay quanh y = −1",
  },
  {
    kicker: "8.13 · BC", title: "Độ dài cung", sub: "và quãng đường đã đi",
    body: `
      <p class="lede">Một đoạn ngắn của đường cong gần như thẳng: ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{1 + f'(x)^2}\,dx`)}. Cộng các đoạn lại:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{1 + \big(f'(x)\big)^2}\,dx`)}</div>
      <p>Với ${tex.inline(String.raw`y = \tfrac23 x^{3/2}`)} trên [0, 3], ${tex.inline(String.raw`f'(x) = \sqrt{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \int_0^3 \sqrt{1 + x}\,dx \\ &= \tfrac23 (1 + x)^{3/2}\Big|_0^3 = \frac{14}{3} \approx ${g(M.AL.len)}\end{aligned}`)}</div>
      <p>Các dây cung từ phía dưới: mọi đường gấp khúc đều ngắn hơn đường cong, và ngày càng tiến sát đến nó.</p>
      <table class="data"><tr><th>số dây cung</th>${[1, 4, 16].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>độ dài</th>${[1, 4, 16].map(n => `<td>${f(M.chordLen(n))}</td>`).join('')}</tr></table>
      <p>Một hạt tại ${tex.inline(String.raw`(x(t), y(t))`)} đi được quãng đường ${tex.inline(String.raw`\int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt`)}, là tích phân của tốc độ. Với <i>x</i> = <i>t</i>, ${tex.inline(String.raw`y = \tfrac23 t^{3/2}`)}, tốc độ là ${tex.inline(String.raw`\sqrt{1 + t}`)} và hạt đi được cùng quãng đường ${g(M.AL.len)} khi <i>t</i> = 3.</p>`,
    cam: { target: [ST.arc + 1.5, 1.8, 0], az: -8, el: 5, dist: 21 }, lit: 'arcChords', scene: 'arc', look: {},
    fig: "Các dây cung tiến sát một đường cong",
  },
];

// ---------- breakdowns: the facts read the live clock (s.c) ----------
const p = M.revPhase;
const slideX = (c, a, b) => { const u = p(c).slide; return u < 0 ? null : a + u * (b - a); };
export const PLATES = {
  avgCurve: { text: "Hàm được lấy trung bình, và diện tích dưới đồ thị trên [0, 3], 7.5.", facts: () => [['f(x)', "x²/2 + 1"], ["∫₀³ f dx", f(M.AV.int)], ["b − a", '3']] },
  avgSamples: { text: "f được lấy mẫu tại điểm giữa của n đoạn bằng nhau. Trung bình của chúng là (1/n)Σf(xᵢ) = (1/(b − a))Σf(xᵢ)Δx: một tổng Riemann chia cho độ rộng.", facts: s => { const n = M.avgN(s.c); return [['n', `${n}`], ["Δx", f(3 / n, 4)], ["trung bình các mẫu", f(M.sampleMean(n), 4)]]; } },
  avgLevel: { text: "Đường màu đỏ là trung bình của các mẫu; nó dần ổn định ở giá trị trung bình, 2.5. Chấm tròn là nơi f đạt giá trị đó, x = c.", facts: s => [["trung bình hiện tại", f(M.sampleMean(M.avgN(s.c)), 4)], ['f_avg', f(M.AV.avg)], ['c', `√3 ≈ ${f(M.AV.c)}`]] },
  vGraph: { text: "v(t) = t² − 4t + 3: dương (chuyển động tiến) trước t = 1 và sau t = 3, âm ở giữa.", facts: s => { const t = M.pvTime(s.c); return [['t', f(t, 2)], ['v(t)', `${f(M.pv(t))} m/s`], ['a(t) = v′(t)', `${f(M.pa(t))} m/s²`]]; } },
  vArea: { text: "Diện tích phía trên trục tính cho chuyển động tiến, phía dưới tính cho chuyển động lùi. Tính có dấu thì được độ dời; tính tất cả là dương thì được quãng đường.", facts: s => { const t = M.pvTime(s.c); return [["∫₀ᵗ v dt", `${f(M.px(t) - M.px(0))} m`], ["∫₀ᵗ |v| dt", `${f(M.pdist(t))} m`]]; } },
  particle: { text: "Vị trí của hạt là x(0) cộng với diện tích có dấu tính đến lúc đó. Hạt đổi chiều tại nơi v = 0.", facts: s => { const t = M.pvTime(s.c); return [['x(t)', `${f(M.px(t))} m`], ['direction', M.pv(t) > 1e-9 ? 'forward' : M.pv(t) < -1e-9 ? 'backward' : 'turning']]; } },
  rates: { text: "Hai tốc độ theo lít trên phút. Tại chỗ chúng cắt nhau (t = 4), lượng nước thôi tăng và bắt đầu giảm.", facts: s => { const t = M.tkTime(s.c); return [['t', `${f(t, 2)} min`], ['R(t)', `${f(M.tR(t))} L/min`], ['D(t)', `${f(M.tD(t))} L/min`]]; } },
  net: { text: "Diện tích giữa hai đường cong là sự thay đổi ròng của lượng nước: màu xanh khi R > D (tăng), màu đỏ khi D > R (giảm).", facts: s => { const t = M.tkTime(s.c); return [["∫₀ᵗ (R − D) ds", `${f(M.tA(t) - M.TK.A0)} L`]]; } },
  tank: { text: "Lượng nước = lượng ban đầu + thay đổi ròng. Đầy nhất tại t = 4, nơi R − D đổi từ dương sang âm.", facts: s => { const t = M.tkTime(s.c); return [['A(t)', `${f(M.tA(t), 2)} L`], ["A′(t) = R − D", `${f(M.tR(t) - M.tD(t))} L/min`], ['max', `${f(M.TK_MAX, 2)} L tại t = 4`]]; } },
  axCurves: { text: "Đường trên y = 4x − x², đường dưới y = x². Chúng cắt nhau tại x = 0 và x = 2, đó là các cận.", facts: () => [['meet', "x = 0, 2"], ["trên − dưới", "4x − 2x²"]] },
  axRegion: { text: "Diện tích tính đến lúc này là tích phân của (đường trên − đường dưới) từ 0 đến x.", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ["diện tích tính đến lúc này", f(2 * x * x - 2 / 3 * x ** 3)], ['whole', `8/3 ≈ ${f(M.AX.area)}`]]; } },
  axStrip: { text: "Một dải dọc: chiều cao là đường trên − đường dưới, độ rộng dx. Diện tích của nó là (f − g) dx.", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ['height', f(M.AX.f(x) - M.AX.g(x))]]; } },
  ayCurves: { text: "x = y² mở sang phải; đường thẳng x = y + 2 nằm bên phải nó giữa y = −1 và y = 2.", facts: () => [['meet', '(1, −1), (4, 2)'], ["phải − trái", "y + 2 − y²"]] },
  ayRegion: { text: "Cộng theo y, chỉ cần một tích phân. Cộng theo x, cần hai tích phân, tách tại x = 1.", facts: s => { const y = M.ayY(s.c), F = u => u * u / 2 + 2 * u - u ** 3 / 3; return [['y', f(y)], ["diện tích tính đến lúc này", f(F(y) - F(-1))], ['whole', '9/2']]; } },
  ayStrip: { text: "Một dải ngang: chiều dài là phải − trái, độ dày dy.", facts: s => { const y = M.ayY(s.c); return [['y', f(y)], ['length', f(M.AY.right(y) - M.AY.left(y))]]; } },
  mCurves: { text: "f(x) = x³ − 3x và g(x) = x cắt nhau ba lần: x = −2, 0, 2.", facts: () => [["f − g", "x³ − 4x"], ['crossings', '−2, 0, 2']] },
  mRegions: { text: "Màu đỏ: f ở trên. Màu xanh: g ở trên. Tích phân có dấu của f − g tính phần màu xanh là âm, nên hai phần triệt tiêu nhau.", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["∫(f − g) dx tính đến lúc này", f(M.mxSigned(x))], ["∫|f − g| dx tính đến lúc này", f(M.mxAbs(x))]]; } },
  mStrip: { text: "Một dải luôn chạy từ đường cong thấp hơn đến đường cong cao hơn, bất kể đó là đường nào.", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["ở trên", M.MX.f(x) > M.MX.g(x) ? 'f' : 'g'], ["|f − g|", f(Math.abs(M.MX.f(x) - M.MX.g(x)))]]; } },
  sqBase: { text: "Đáy nằm trên mặt sàn: miền giữa y = 2 − x²/2 và trục x. Độ rộng của nó tại x là cạnh của hình vuông tại đó.", facts: () => [['s(x)', "2 − x²/2"], ['from', "x = −2 đến 2"]] },
  sqSlabs: { text: "Các tấm mỏng có độ dày dx và thể tích s² dx. Khi lấy giới hạn, tổng của chúng là tích phân.", facts: () => [["số tấm đang hiển thị", `${M.CS.n}`], ["V = ∫ s² dx", `128/15 ≈ ${f(M.CS.square)}`]] },
  sqSlice: { text: "Thiết diện tại x: một hình vuông cạnh s(x).", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['x', f(x)], ['s(x)', f(q)], ["A(x) = s²", f(q * q)]]; } },
  triSolid: { text: "Các tam giác đều dựng trên đáy: diện tích (√3/4)s².", facts: () => [['V', f(M.CS.tri)]] },
  semiSolid: { text: "Các nửa hình tròn dựng trên đáy, đường kính s: bán kính s/2, diện tích (π/8)s².", facts: () => [['V', `16π/15 ≈ ${f(M.CS.semi)}`]] },
  triSlice: { text: "Cùng độ rộng s(x) tại cùng x, với hai hình dạng khác nhau dựng trên đó.", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['s(x)', f(q)], ['triangle', f(Math.sqrt(3) / 4 * q * q)], ['semicircle', f(Math.PI / 8 * q * q)]]; } },
  dxSolid: { text: "Miền được quay một vòng đầy đủ quanh trục x. Thể tích của nó là π∫R² dx với R = √x.", facts: () => [['V', `8π ≈ ${f(M.DX.vol)}`]] },
  dxRegion: { text: "Miền dưới y = √x từ 0 đến 4. Nó chạm trục dọc suốt chiều dài, nên các lát cắt là các đĩa đầy.", facts: () => [['area', `16/3 ≈ ${f(16 / 3)}`]] },
  dxDisc: { text: "Một đĩa tại x: bán kính √x, diện tích πx, thể tích πx dx.", facts: s => { const x = slideX(s.c, 0.06, 3.94); return x === null ? [['disc', "đang chờ phép quay kết thúc"]] : [['x', f(x)], ["R = √x", f(Math.sqrt(x))], ['πR²', f(Math.PI * x)]]; } },
  dvSolid: { text: "Miền được quay quanh đường thẳng x = 4. Các lát cắt vuông góc với nó nằm ngang, nên ta lấy tích phân theo y.", facts: () => [['V', `256π/15 ≈ ${f(M.DV.vol)}`]] },
  dvRegion: { text: "Cùng miền đó, dưới y = √x. Theo y, nó chạy từ x = y² đến x = 4.", facts: () => [['y', "0 đến 2"]] },
  dvDisc: { text: "Một đĩa ngang ở độ cao y: bán kính của nó là khoảng cách từ trục x = 4 đến đường cong x = y².", facts: s => { const y = slideX(s.c, 0.05, 1.95); return y === null ? [['disc', "đang chờ phép quay kết thúc"]] : [['y', f(y)], ["R = 4 − y²", f(4 - y * y)], ['πR²', f(Math.PI * (4 - y * y) ** 2)]]; } },
  wxSolid: { text: "Miền giữa √x và x/2 quay quanh trục x: một cái bát bị khoét đi một hình nón.", facts: () => [['V', `8π/3 ≈ ${f(M.WX.vol)}`], ["không phải π∫(R − r)²", f(M.WX.minusSquared)]] },
  wxRegion: { text: "Giữa y = √x (xa trục hơn) và y = x/2 (gần trục hơn). Chúng cắt nhau tại x = 0 và x = 4.", facts: () => [['area', `4/3 ≈ ${f(4 / 3)}`]] },
  wxWasher: { text: "Một vòng đệm tại x: bán kính ngoài √x, bán kính trong x/2. Diện tích π(R² − r²).", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "đang chờ phép quay kết thúc"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x))}, ${f(x / 2)}`], ["π(R² − r²)", f(Math.PI * (x - x * x / 4))]]; } },
  woSolid: { text: "Cùng miền đó quanh y = −1 (đường màu đỏ). Cả hai bán kính đều đo từ đường thẳng này.", facts: () => [['V', `16π/3 ≈ ${f(M.WO.vol)}`]] },
  woRegion: { text: "Cùng miền như ở trang trước; chỉ có trục quay là đổi chỗ.", facts: () => [['axis', "y = −1"]] },
  woWasher: { text: "Một vòng đệm tại x: bán kính ngoài √x + 1, bán kính trong x/2 + 1.", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "đang chờ phép quay kết thúc"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x) + 1)}, ${f(x / 2 + 1)}`], ["π(R² − r²)", f(Math.PI * ((Math.sqrt(x) + 1) ** 2 - (x / 2 + 1) ** 2))]]; } },
  arcCurve: { text: "y = (2/3)x^(3/2), nên dy/dx = √x và √(1 + (dy/dx)²) = √(1 + x).", facts: () => [['L', `14/3 ≈ ${f(M.AL.len)}`]] },
  arcChords: { text: "n dây cung nối các điểm cách đều nhau. Mỗi dây cung ngắn hơn cung của nó, nên tổng cũng ngắn hơn, và tăng dần về 14/3.", facts: s => { const n = M.alN(s.c); return [['n', `${n}`], ['chords', f(M.chordLen(n), 4)], ['curve', f(M.AL.len, 4)]]; } },
  arcParticle: { text: "x = t, y = (2/3)t^(3/2). Tốc độ của nó là √(x′² + y′²) = √(1 + t); quãng đường đã đi là tích phân của tốc độ đó.", facts: s => { const t = M.alT(s.c); return [['t', f(t, 2)], ['speed', f(Math.sqrt(1 + t))], ['distance', f(M.alDist(t))]]; } },
};
