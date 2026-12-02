// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ang = th => ({ 0: '0', [Math.PI / 2]: 'π/2', [2 * Math.PI / 3]: '2π/3', [Math.PI]: 'π', [3 * Math.PI / 2]: '3π/2' })[th];
const WRONG_SQ = M.simpson(th => 0.5 * (M.R(th) - M.RC) ** 2, -M.THT, M.THT);   // ½∫(R − r)², the mistake

export const PAGES = [
  {
    kicker: "Chương 9", title: "Hàm tham số, tọa độ cực và vectơ", sub: "đường cong được vẽ theo thời gian",
    body: `
      <p class="lede">Cho đến giờ, một đường cong là một đồ thị, <i>y</i> là hàm của <i>x</i>. Trong chương này, một điểm chuyển động, và <i>x</i> và <i>y</i> của nó đều là hàm của thời gian.</p>
      <p>Toàn bộ đơn vị này chỉ dành cho <b>BC</b>: Unit 9 của AP Calculus BC.</p>
      <p>Hình nâng mỗi điểm của quỹ đạo <i>x</i> = <i>t</i>², <i>y</i> = <i>t</i>³ − 3<i>t</i> khỏi mặt giấy theo thời điểm <i>t</i> của nó. Quỹ đạo trên mặt giấy là bóng của một đường cong trong không gian, và độ cao mà cái bóng bỏ quên chính là yếu tố thời gian.</p>
      <p>Ba "ngôn ngữ" xuyên suốt chương: <b>phương trình tham số</b> (<i>x</i> và <i>y</i> theo <i>t</i>), <b>vectơ</b> (vị trí, vận tốc và gia tốc dưới dạng các mũi tên) và <b>tọa độ cực</b> (khoảng cách <i>r</i> tại góc θ). Các câu hỏi vẫn là những câu hỏi cũ (hệ số góc, độ lõm, độ dài, diện tích), nhưng được đặt ra bằng các ngôn ngữ mới.</p>`,
    cam: { target: [2, 0, 1.3], az: -40, el: 24, dist: 25 }, lit: 'lifted', look: {}, scene: 'lift',
    fig: "Một quỹ đạo và nhịp độ của nó",
  },
  {
    kicker: '9.1', title: "Phương trình tham số", sub: "x và y, mỗi đại lượng do t điều khiển",
    body: `
      <p class="lede">Một cặp phương trình <i>x</i> = <i>f</i>(<i>t</i>), <i>y</i> = <i>g</i>(<i>t</i>) cho một điểm ứng với mỗi giá trị của tham số <i>t</i>. Khi <i>t</i> chạy, điểm vẽ nên một đường cong, theo một chiều. Ở đây −2 ≤ <i>t</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`x = t^2,\quad y = t^3 - 3t`)}</div>
      ${rows(["<i>t</i>", '−2', '−1', '0', '1', '2'], [["<i>x</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.X(t)))], ["<i>y</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.Y(t)))]])}
      <p>Điểm bắt đầu tại (4, −2), đi lên đến (1, 2), qua gốc tọa độ tại <i>t</i> = 0, đi xuống (1, −2) rồi leo trở lại (4, 2). Nó đi qua (3, 0) hai lần, tại <i>t</i> = −√3 và <i>t</i> = √3: một đường cong tham số có thể tự cắt chính nó, điều mà đồ thị của một hàm số không thể làm được.</p>
      <p><b>Khử tham số</b>: <i>y</i> = <i>t</i>(<i>t</i>² − 3), nên <i>y</i>² = <i>t</i>²(<i>t</i>² − 3)² = <i>x</i>(<i>x</i> − 3)². Phương trình đó có cùng các điểm nhưng đã mất chiều và thời gian; các hình nón trên mặt giấy giữ lại chiều, còn đường cong được nâng lên giữ lại thời gian.</p>`,
    cam: { target: [2, 0, 1.1], az: -24, el: 14, dist: 22 }, lit: 'path', look: {}, scene: 'lift',
    fig: "x = t², y = t³ − 3t",
  },
  {
    kicker: '9.2', title: "Hệ số góc của đường cong tham số", sub: "dy/dx = (dy/dt)/(dx/dt)",
    body: `
      <p class="lede">Trong một khoảng thời gian ngắn <i>dt</i>, điểm di chuyển <i>dx</i> theo chiều ngang và <i>dy</i> theo chiều lên. Hệ số góc là tỉ số của chúng, và <i>dt</i> triệt tiêu:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \qquad \frac{dx}{dt} \ne 0`)}</div>
      <p>Với đường vòng, <i>dx</i>/<i>dt</i> = 2<i>t</i> và <i>dy</i>/<i>dt</i> = 3<i>t</i>² − 3. Tại <i>t</i> = ${M.TS} điểm nằm ở (${M.X(M.TS)}, ${M.Y(M.TS)}), với <i>dx</i>/<i>dt</i> = ${M.DX(M.TS)} và <i>dy</i>/<i>dt</i> = ${M.DY(M.TS)}:</p>
      <div class="eq">${tex(String.raw`\left.\frac{dy}{dx}\right|_{t=${M.TS}} = \frac{${M.DY(M.TS)}}{${M.DX(M.TS)}} = ${g(M.slope(M.TS))}`)}</div>
      <p>Tiếp tuyến: <i>y</i> − ${M.Y(M.TS)} = ${g(M.slope(M.TS))}(<i>x</i> − ${M.X(M.TS)}). Các mũi tên xanh là độ dịch ngang <i>dx</i>/<i>dt</i> và độ dịch dọc <i>dy</i>/<i>dt</i> trên mỗi đơn vị thời gian.</p>
      <p><b>Tiếp tuyến nằm ngang</b>: <i>dy</i>/<i>dt</i> = 0 với <i>dx</i>/<i>dt</i> ≠ 0, tại <i>t</i> = ±${M.TH}, các điểm (1, −2) và (1, 2). <b>Tiếp tuyến thẳng đứng</b>: <i>dx</i>/<i>dt</i> = 0 với <i>dy</i>/<i>dt</i> ≠ 0, tại <i>t</i> = 0, gốc tọa độ. Tại (3, 0) có hai tiếp tuyến, hệ số góc ±√3 ≈ ±${f(M.slope(M.TC))}, mỗi tiếp tuyến ứng với một lần đi qua.</p>`,
    cam: { target: [16.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'sTangent', look: {}, scene: 'slope',
    fig: "Độ tăng trên độ dời, theo mỗi đơn vị thời gian",
  },
  {
    kicker: '9.3', title: "Đạo hàm cấp hai", sub: "lấy đạo hàm của hệ số góc, rồi lại chia cho dx/dt",
    body: `
      <p class="lede"><i>d</i>²<i>y</i>/<i>dx</i>² cho biết độ dốc thay đổi nhanh đến đâu theo mỗi đơn vị của <i>x</i>. Hãy lấy đạo hàm của độ dốc theo <i>t</i>, rồi chia tiếp cho <i>dx</i>/<i>dt</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{dx/dt}`)}</div>
      <p>Với vòng lặp, ${tex.inline(String.raw`\frac{dy}{dx} = \frac{3t^2 - 3}{2t} = \tfrac32 t - \tfrac32 t^{-1}`)}, có đạo hàm theo <i>t</i> là ${tex.inline(String.raw`\tfrac32 + \tfrac{3}{2t^2}`)}; chia cho 2<i>t</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{3(t^2+1)}{4t^3}`)}</div>
      <p>Tại <i>t</i> = ${M.TS} giá trị này là 15/32 ≈ ${f(M.d2(M.TS), 3)}, dương: đồ thị lõm lên. Dấu của nó cùng dấu với <i>t</i>: nửa màu đỏ (<i>t</i> &gt; 0) cong lên, nửa màu xanh (<i>t</i> &lt; 0) cong xuống.</p>
      <p><b>Cái bẫy</b>: (<i>d</i>²<i>y</i>/<i>dt</i>²)/(<i>d</i>²<i>x</i>/<i>dt</i>²) = 6<i>t</i>/2 = ${g(M.D2Y(M.TS) / M.D2X())} tại <i>t</i> = ${M.TS}. Đó không phải là <i>d</i>²<i>y</i>/<i>dx</i>².</p>`,
    cam: { target: [30.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'cUp', look: {}, scene: 'concave',
    fig: "Cong lên, cong xuống",
  },
  {
    kicker: '9.4', title: "Độ dài cung", sub: "cộng dồn tốc độ",
    body: `
      <p class="lede">Trong khoảng thời gian <i>dt</i>, điểm di chuyển một quãng đường ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt`)}. Cộng các quãng đó lại:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`)}</div>
      <p>Công thức này chỉ tính đường cong đúng một lần nếu nó được vẽ một lần khi <i>t</i> chạy từ <i>a</i> đến <i>b</i>. Vòng lặp được vẽ đúng một lần với −√3 ≤ <i>t</i> ≤ √3:</p>
      <div class="eq">${tex(String.raw`L = \int_{-\sqrt3}^{\sqrt3} \sqrt{4t^2 + (3t^2 - 3)^2}\,dt`)}</div>
      <p>tức là ${f(M.LOOP_L, 3)}. Không có nguyên hàm nào để dùng: như hầu hết các bài tính độ dài cung trong AP, đây là tích phân bấm máy tính. Các dây cung màu đỏ cho thấy công thức xuất phát từ đâu: mỗi dây cung dài ${tex.inline(String.raw`\sqrt{\Delta x^2 + \Delta y^2}`)}, gần bằng ${tex.inline(String.raw`\sqrt{x'^2 + y'^2}\,\Delta t`)}, và tổng của chúng tăng dần tới độ dài đường cong từ phía dưới.</p>
      ${rows(['chords', ...[2, 4, 8, 24].map(String)], [['total', ...[2, 4, 8, 24].map(n => f(M.chordLen(n), 3))]])}`,
    cam: { target: [44.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'aChords', look: {}, scene: 'arc',
    fig: "Các dây cung tiến dần đến độ dài",
  },
  {
    kicker: '9.5', title: "Hàm vectơ", sub: "vị trí, vận tốc, gia tốc",
    body: `
      <p class="lede">Viết điểm chuyển động như một đối tượng duy nhất, vectơ vị trí của nó <b>r</b>(<i>t</i>) = ⟨<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)⟩. Đạo hàm của nó được lấy theo từng thành phần:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf r(t) &= \langle t^2,\ t^3 - 3t\rangle \\ \mathbf v(t) = \mathbf r'(t) &= \langle 2t,\ 3t^2 - 3\rangle \\ \mathbf a(t) = \mathbf v'(t) &= \langle 2,\ 6t\rangle \end{aligned}`)}</div>
      <p>Tại <i>t</i> = ${M.TS}: <b>r</b> = ⟨${M.X(M.TS)}, ${M.Y(M.TS)}⟩, <b>v</b> = ⟨${M.DX(M.TS)}, ${M.DY(M.TS)}⟩, <b>a</b> = ⟨${M.D2X()}, ${M.D2Y(M.TS)}⟩. <b>Tốc độ</b> là độ dài của vectơ vận tốc:</p>
      <div class="eq">${tex(String.raw`|\mathbf v(${M.TS})| = \sqrt{${M.DX(M.TS)}^2 + ${M.DY(M.TS)}^2} = \sqrt{${M.DX(M.TS) ** 2 + M.DY(M.TS) ** 2}} \approx ${f(M.speed(M.TS), 3)}`)}</div>
      <p>Vận tốc tiếp xúc với quỹ đạo và hướng theo chiều chuyển động của hạt; hệ số góc ${M.DY(M.TS)}/${M.DX(M.TS)} của nó chính là <i>dy</i>/<i>dx</i> ở mục 9.2. Gia tốc hướng vào phía trong của chỗ cong, về phía bề lõm; phần nào của nó nằm dọc theo <b>v</b> sẽ làm thay đổi tốc độ.</p>`,
    cam: { target: [58.3, 0.3, 0], az: -8, el: 6, dist: 23 }, lit: 'vVel', look: {}, scene: 'vec',
    fig: "r, v và a",
  },
  {
    kicker: '9.6', title: "Tích phân hàm vectơ", sub: "từ vận tốc trở về vị trí",
    body: `
      <p class="lede">Hàm vectơ được lấy tích phân theo từng thành phần. Đi từ vận tốc trở về vị trí còn cần một điểm xuất phát, đóng vai trò của +<i>C</i>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(b) = \mathbf r(a) + \int_a^b \mathbf v(t)\,dt`)}</div>
      <p>Một điểm trên vành của bánh xe đang lăn có <b>v</b>(<i>t</i>) = ⟨1 − cos <i>t</i>, sin <i>t</i>⟩ và xuất phát từ <b>r</b>(0) = ⟨0, 0⟩. Tại <i>t</i> = π nó ở đâu?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x(\pi) &= 0 + \int_0^\pi (1 - \cos t)\,dt = \pi \\ y(\pi) &= 0 + \int_0^\pi \sin t\,dt = 2 \end{aligned}`)}</div>
      <p>Vậy <b>r</b>(π) = ⟨π, 2⟩, và với mọi <i>t</i>, <b>r</b>(<i>t</i>) = ⟨<i>t</i> − sin <i>t</i>, 1 − cos <i>t</i>⟩.</p>
      <p>Hình thực hiện cùng phép tích phân đó dưới dạng một tổng: ${M.STEPS} bước ngắn <b>v</b>(<i>t</i><sub><i>k</i></sub>)Δ<i>t</i> nối đầu với đuôi. Sau ${M.STEPS / 2} bước, tổng là ⟨${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][0], 3)}, ${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][1], 3)}⟩ so với giá trị chính xác ⟨π, 2⟩; sau ${M.STEPS} bước nó đến đúng ⟨2π, 0⟩. Một điểm xuất phát khác sẽ dịch chuyển cả quỹ đạo: tích phân chỉ cho ta độ dời.</p>`,
    cam: { target: [73.3, 1.0, 0], az: -6, el: 6, dist: 17 }, lit: 'iSteps', look: {}, scene: 'integ',
    fig: "Vận tốc được cộng dồn",
  },
  {
    kicker: '9.7', title: "Chuyển động trong mặt phẳng", sub: "tốc độ, quãng đường và độ dời",
    body: `
      <p class="lede">Điểm trên vành ở mục 9.6 là một hạt đang chuyển động: một bánh xe bán kính 1 lăn sang phải với tốc độ một radian mỗi giây, và điểm đó vạch nên một đường cycloid.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf v| &= \sqrt{(1 - \cos t)^2 + \sin^2 t} \\ &= \sqrt{2 - 2\cos t} = 2\left|\sin\tfrac t2\right| \end{aligned}`)}</div>
      <p>Tốc độ bằng 0 tại <i>t</i> = 0 và 2π, khi điểm chạm đất: nó dừng lại trong chốc lát, rồi nhấc thẳng lên. Tốc độ đạt cực đại ${f(M.cspeed(M.CTM), 0)} ở đỉnh, <i>t</i> = π, gấp đôi tốc độ của tâm bánh xe. Nó đi lên khi <i>dy</i>/<i>dt</i> = sin <i>t</i> &gt; 0, và không bao giờ đi sang trái: <i>dx</i>/<i>dt</i> = 1 − cos <i>t</i> ≥ 0.</p>
      ${rows(["một nhịp, 0 ≤ <i>t</i> ≤ 2π", "tích phân của", 'value'], [["quãng đường đã đi", "tốc độ |<b>v</b>|", `∫ 2 sin(<i>t</i>/2) <i>dt</i> = ${f(M.ARCH, 0)}`], ['displacement', "vận tốc <b>v</b>", `⟨2π, 0⟩, độ dài ${f(M.CT1, 3)}`]])}
      <p>Quãng đường là tích phân của tốc độ; độ dời là tích phân của vận tốc. Gia tốc <b>a</b> = ⟨sin <i>t</i>, cos <i>t</i>⟩ có độ dài 1 tại mọi thời điểm và hướng từ điểm trên vành về tâm bánh xe.</p>`,
    cam: { target: [87.5, 1.0, 0.3], az: -10, el: 9, dist: 21 }, lit: 'wVel', look: {}, scene: 'wheel',
    fig: "Điểm trên vành của một bánh xe lăn",
  },
  {
    kicker: '9.8', title: "Tọa độ cực", sub: "một khoảng cách theo một góc",
    body: `
      <p class="lede">Một điểm có thể được xác định bằng khoảng cách <i>r</i> từ cực (gốc tọa độ) và góc θ mà tia của nó tạo với trục <i>x</i> dương.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta,\quad y = r\sin\theta \\ r^2 = x^2 + y^2,\quad \tan\theta = \tfrac yx \end{gathered}`)}</div>
      <p>Một đường cong cực cho <i>r</i> như một hàm của θ. Đường cardioid <i>r</i> = 2 + 2 cos θ:</p>
      ${rows(['θ', ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(ang)], [["<i>r</i>", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => g(M.R(th)))], ["(<i>x</i>, <i>y</i>)", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => `(${g(M.PX(th) + 0)}, ${g(M.PY(th) + 0)})`)]])}
      <p>Hãy đọc đường cong từ đồ thị của <i>r</i> theo θ bên dưới: mỗi độ cao ở đó là độ dài của tia màu xanh phía trên. Khi θ đi từ 0 đến π, <i>r</i> giảm từ 4 về 0 và điểm trượt vào cực; từ π đến 2π nó tăng trở lại đến 4, vạch nên nửa dưới.</p>
      <p><i>r</i> âm nghĩa là lùi lại dọc theo tia, vào góc phần tư đối diện: (−2, π/3) là điểm (−1, −√3). Đường cardioid này không bao giờ có giá trị như vậy.</p>`,
    cam: { target: [101.4, -2.3, 0], az: -5, el: 5, dist: 33 }, lit: 'pRay', look: {}, scene: 'polar',
    fig: "r = 2 + 2 cos θ",
  },
  {
    kicker: '9.9', title: "Hệ số góc của đường cong trong tọa độ cực", sub: "θ là tham số",
    body: `
      <p class="lede">Một đường cong cực là một đường cong tham số theo θ: <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sin θ. Vậy <i>dy</i>/<i>dx</i> = (<i>dy</i>/<i>d</i>θ)/(<i>dx</i>/<i>d</i>θ), mỗi đạo hàm tính bằng quy tắc tích:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{\dfrac{dr}{d\theta}\sin\theta + r\cos\theta}{\dfrac{dr}{d\theta}\cos\theta - r\sin\theta}`)}</div>
      <p>Tại θ = π/2 trên đường cardioid, <i>r</i> = ${f(M.R(M.THS), 0)} và <i>dr</i>/<i>d</i>θ = −2 sin θ = ${f(M.DR(M.THS), 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{(-2)(1) + (2)(0)}{(-2)(0) - (2)(1)} = ${f(M.pslope(M.THS), 0)}`)}</div>
      <p><b><i>dr</i>/<i>d</i>θ không phải là hệ số góc.</b> Dấu của nó cho biết điểm đang chuyển động ra xa cực (<i>dr</i>/<i>d</i>θ &gt; 0) hay lại gần cực (&lt; 0): mũi tên màu xanh trên tia. Tại θ = π/2 nó đang tiến lại gần với tốc độ 2 đơn vị trên mỗi radian.</p>
      <p>Tiếp tuyến nằm ngang cần <i>dy</i>/<i>d</i>θ = 0. Tại θ = π/3, <i>r</i> = 3 và <i>dr</i>/<i>d</i>θ = −√3, nên <i>dy</i>/<i>d</i>θ = −√3·(√3/2) + 3·(1/2) = 0: đó là đỉnh của đường cardioid, (${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}).</p>`,
    cam: { target: [117.4, 0, 0], az: -6, el: 6, dist: 22 }, lit: 'qRay', look: {}, scene: 'pslope',
    fig: "Tiếp tuyến, tia và dr/dθ",
  },
  {
    kicker: '9.10', title: "Diện tích trong tọa độ cực", sub: "các hình quạt, không phải hình chữ nhật",
    body: `
      <p class="lede">Diện tích trong tọa độ cực được chia thành các hình quạt mỏng xuất phát từ cực. Một hình quạt bán kính <i>r</i> và góc Δθ là một hình quạt tròn, có diện tích ½<i>r</i>²Δθ. Cộng chúng lại:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta r^2\,d\theta`)}</div>
      <p>Miền của đường cardioid trong góc phần tư thứ nhất, 0 ≤ θ ≤ π/2, dùng (2 + 2 cos θ)² = 6 + 8 cos θ + 2 cos 2θ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_0^{\pi/2}(2 + 2\cos\theta)^2\,d\theta \\ &= \tfrac12\Big[6\theta + 8\sin\theta + \sin 2\theta\Big]_0^{\pi/2} \\ &= \tfrac{3\pi}{2} + 4 \approx ${f(M.AQ, 3)} \end{aligned}`)}</div>
      ${rows(['wedges', ...M.WEDGE_NS.filter(n => n !== 16).map(String)], [["½Σ<i>r</i>²Δθ", ...M.WEDGE_NS.filter(n => n !== 16).map(n => f(M.wedgeSum(n), 3))]])}
      <p>Toàn bộ đường cardioid, từ 0 đến 2π, có diện tích 6π ≈ ${f(M.AFULL)}. Các cận là các góc, và chúng phải quét miền đúng một lần: đường tròn <i>r</i> = 3 cos θ được vẽ một lần với 0 ≤ θ ≤ π, nên lấy từ 0 đến 2π sẽ tính nó hai lần.</p>`,
    cam: { target: [131.4, 0, 0], az: -6, el: 8, dist: 22 }, lit: 'rWedges', look: {}, scene: 'parea',
    fig: "Các hình quạt lấp đầy góc phần tư",
  },
  {
    kicker: '9.11', title: "Diện tích giữa các đường cong trong tọa độ cực", sub: "bình phương ngoài trừ bình phương trong",
    body: `
      <p class="lede">Giữa hai đường cong cực, mỗi hình quạt là một hình quạt của đường ngoài bị khoét đi một hình quạt của đường trong:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta \left(R^2 - r^2\right)d\theta`)}</div>
      <p>Hãy xét miền nằm trong đường cardioid <i>R</i> = 2 + 2 cos θ và nằm ngoài đường tròn <i>r</i> = 3. Chúng cắt nhau khi 2 + 2 cos θ = 3, nên cos θ = ½ và θ = ±π/3:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_{-\pi/3}^{\pi/3}\left[(2 + 2\cos\theta)^2 - 9\right]d\theta \\ &= \tfrac12\Big[-3\theta + 8\sin\theta + \sin 2\theta\Big]_{-\pi/3}^{\pi/3} \\ &= \tfrac{9\sqrt3 - 2\pi}{2} \approx ${f(M.AB, 3)} \end{aligned}`)}</div>
      <p>Bình phương trước, rồi mới trừ. ½∫(<i>R</i> − <i>r</i>)² <i>d</i>θ cho kết quả ${f(WRONG_SQ, 3)}, nhỏ hơn nhiều: diện tích của một hình quạt tăng theo bình phương bán kính. Lần nào cũng vậy: vẽ phác, giải tìm giao điểm của các đường cong, xác định đường nào ở ngoài, rồi lấy tích phân.</p>`,
    cam: { target: [144.5, 0, 0], az: -6, el: 6, dist: 24 }, lit: 'bRegion', look: {}, scene: 'between',
    fig: "Bên trong đường này, bên ngoài đường kia",
  },
];

const pt = (x, y) => `(${f(x)}, ${f(y)})`;
export const PLATES = {
  // lift
  path: { text: "Quỹ đạo trên mặt giấy: mọi điểm (t², t³ − 3t) với −2 ≤ t ≤ 2. Các hình nón cho thấy chiều di chuyển, điều mà một phương trình Descartes không thể cho biết.", facts: s => [['t', f(s.lift)], ["(x, y)", pt(M.X(s.lift), M.Y(s.lift))], ["Dạng Descartes", "y² = x(x − 3)²"]] },
  lifted: { text: "Mỗi điểm được nâng lên khỏi mặt giấy một độ cao tỉ lệ với t của nó. Nhìn từ trên xuống, đường cong trong không gian này là quỹ đạo; nhìn từ bên cạnh, độ cao của nó chính là đồng hồ. Tấm rèm nối hai thứ đó lại.", facts: s => [['t', f(s.lift)], ['height', `${f((s.lift - M.T0) * 0.75)} (0.75 trên mỗi đơn vị của t)`]] },
  particle: { text: "Điểm chuyển động, trên mặt giấy và trên đường cong được nâng lên. Nó đi qua (3, 0) hai lần, tại t = ±√3, ở hai độ cao khác nhau: cùng một vị trí tại hai thời điểm khác nhau.", facts: s => [['t', f(s.lift)], ["x = t²", f(M.X(s.lift))], ["y = t³ − 3t", f(M.Y(s.lift))]] },
  // slope
  sCurve: { text: "Lại là vòng lặp. Hệ số góc tại một điểm được suy ra từ tốc độ thay đổi của x và y theo thời gian, chứ không từ công thức y = f(x), vì đường cong này không có công thức như vậy.", facts: s => [['t', f(s.slope)], ["(x, y)", pt(M.X(s.slope), M.Y(s.slope))]] },
  sTangent: { text: "Tiếp tuyến tại điểm chuyển động. Hệ số góc của nó là (dy/dt)/(dx/dt); nó nằm ngang khi dy/dt = 0 và thẳng đứng khi dx/dt = 0.", facts: s => [['dy/dt', f(M.DY(s.slope))], ['dx/dt', f(M.DX(s.slope))], ['dy/dx', Math.abs(M.DX(s.slope)) < 1e-6 ? "không xác định (thẳng đứng)" : f(M.slope(s.slope))]] },
  sRates: { text: "Độ dịch ngang dx/dt và độ dịch dọc dy/dt, cả hai tính trên mỗi đơn vị thời gian, vẽ đúng tỉ lệ. Tỉ số của chúng là hệ số góc; đơn vị thời gian triệt tiêu.", facts: s => [["dx/dt = 2t", f(M.DX(s.slope))], ["dy/dt = 3t² − 3", f(M.DY(s.slope))]] },
  sSpecial: { text: "Tiếp tuyến nằm ngang tại (1, 2) và (1, −2), nơi dy/dt = 0 (t = ∓1) và dx/dt ≠ 0. Tiếp tuyến thẳng đứng tại gốc tọa độ, nơi dx/dt = 0 (t = 0) và dy/dt = −3 ≠ 0.", facts: () => [["t = −1", "dy/dt = 0, dx/dt = −2"], ["t = 1", "dy/dt = 0, dx/dt = 2"], ["t = 0", "dx/dt = 0, dy/dt = −3"]] },
  // concave
  cUp: { text: "Nửa được vẽ với 0 < t ≤ 2. Ở đây d²y/dx² = 3(t² + 1)/(4t³) > 0: đường cong cong lên, nằm phía trên các tiếp tuyến của nó.", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave > 1e-3 ? f(M.d2(s.concave), 3) : "(điểm trên nửa còn lại)"]] },
  cDown: { text: "Nửa được vẽ với −2 ≤ t < 0, đối xứng với nửa màu đỏ qua trục x. Ở đây t³ < 0, nên d²y/dx² < 0: lõm xuống.", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave < -1e-3 ? f(M.d2(s.concave), 3) : "(điểm trên nửa còn lại)"]] },
  cTangent: { text: "Tiếp tuyến xoay khi điểm chuyển động. d²y/dx² đo độ dốc của nó thay đổi nhanh đến đâu trên mỗi đơn vị của x: tốc độ thay đổi theo t của hệ số góc, chia cho dx/dt.", facts: s => [['t', f(s.concave)], ['dy/dx', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.slope(s.concave))], ["d/dt (dy/dx)", f(1.5 + 1.5 / s.concave ** 2)], ['d²y/dx²', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.d2(s.concave), 3)]] },
  // arc
  aLoop: { text: "Vòng lặp từ t = −√3 đến t = √3: nó bắt đầu và kết thúc tại (3, 0) và được vẽ đúng một lần ở giữa. Độ dài của nó là một tích phân của tốc độ, tính bằng máy tính.", facts: () => [['length', f(M.LOOP_L, 4)], ['integrand', "√(4t² + (3t² − 3)²)"]] },
  aChords: { text: "Các dây cung thẳng nối những điểm cách đều nhau theo t. Mỗi dây dài √(Δx² + Δy²); đường thẳng là đường ngắn nhất, nên tổng luôn nhỏ hơn độ dài đường cong một chút, và tiến sát dần khi các dây cung ngắn đi.", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["hụt mất", f(M.LOOP_L - M.chordLen(s.arc), 4)]] },
  // vec
  vCurve: { text: "Hạt chuyển động dọc theo r(t) = ⟨t², t³ − 3t⟩ với −2 ≤ t ≤ 2.", facts: s => [['t', f(s.vec)], ['r(t)', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`]] },
  vPos: { text: "Vectơ vị trí, từ gốc tọa độ đến hạt. Các thành phần của nó là x(t) và y(t).", facts: s => [['r', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`], ["khoảng cách từ gốc tọa độ", f(Math.hypot(M.X(s.vec), M.Y(s.vec)))]] },
  vVel: { text: "Vận tốc r′(t), vẽ từ vị trí của hạt. Luôn tiếp xúc với quỹ đạo; độ dài của nó là tốc độ.", facts: s => [['v', `⟨${f(M.DX(s.vec))}, ${f(M.DY(s.vec))}⟩`], ["tốc độ |v|", f(M.speed(s.vec))], ["hệ số góc của v", Math.abs(M.DX(s.vec)) < 1e-6 ? 'vertical' : f(M.slope(s.vec))]] },
  vAcc: { text: "Gia tốc v′(t). Nó hướng vào phía trong chỗ cong của quỹ đạo. Khi có phần nằm dọc theo v (a · v > 0) thì hạt đang nhanh dần; ngược chiều v thì chậm dần.", facts: s => { const t = s.vec, dot = M.DX(t) * 2 + M.DY(t) * 6 * t; return [['a', `⟨2, ${f(M.D2Y(t))}⟩`], ["a · v", f(dot)], ["tốc độ đang", dot > 1e-6 ? 'increasing' : dot < -1e-6 ? 'decreasing' : "tạm thời không đổi"]]; } },
  // integ
  iPath: { text: "Vị trí chính xác r(t) = ⟨t − sin t, 1 − cos t⟩ = r(0) + ∫₀ᵗ v dt, với r(0) = ⟨0, 0⟩.", facts: () => [['r(π)', "⟨π, 2⟩ = ⟨3.142, 2⟩"], ['r(2π)', "⟨2π, 0⟩ = ⟨6.283, 0⟩"]] },
  iSteps: { text: `Mỗi mũi tên là v(tₖ)·Δt: vận tốc tại giữa một bước thời gian ngắn nhân với độ dài bước. Đặt nối đuôi nhau, chúng cộng lại thành độ dời, tức là một tổng Riemann cho từng thành phần cùng lúc.`, facts: s => { const k = Math.min(Math.floor(s.integ), M.STEPS), [x, y] = M.sumPath(k)[k]; return [["các bước đã đặt", `${k} of ${M.STEPS}`], ['sum', `⟨${f(x, 3)}, ${f(y, 3)}⟩`], ["r(t) chính xác", `⟨${f(M.CX(k * M.CT1 / M.STEPS), 3)}, ${f(M.CY(k * M.CT1 / M.STEPS), 3)}⟩`]]; } },
  iEnds: { text: "Điểm xuất phát r(0) là điều kiện ban đầu: tích phân của v chỉ cho biết độ thay đổi vị trí. Các vòng tròn rỗng đánh dấu r(π) = ⟨π, 2⟩ và r(2π) = ⟨2π, 0⟩.", facts: () => [['r(0)', '⟨0, 0⟩'], ["∫₀^π v dt", "⟨π, 2⟩"], ["∫₀^2π v dt", "⟨2π, 0⟩"]] },
  // wheel
  wWheel: { text: "Một bánh xe bán kính 1 lăn không trượt: tâm bánh xe chuyển động sang phải với tốc độ 1 đơn vị mỗi giây trong khi quay 1 radian mỗi giây. Tâm bánh xe ở (t, 1).", facts: s => [['t', f(s.wheel)], ['hub', pt(s.wheel, 1)]] },
  wTrace: { text: "Đường xycloit đã được vẽ đến lúc này. Một vòng cung, 0 ≤ t ≤ 2π, dài 8, trong khi hai đầu của nó chỉ cách nhau 2π ≈ 6.283.", facts: s => [["quãng đường đã đi", f(M.cdist(s.wheel), 3)], ["độ dời cho đến lúc này", f(Math.hypot(M.CX(s.wheel), M.CY(s.wheel)), 3)]] },
  wPoint: { text: "Điểm trên vành bánh xe. Khi chạm đất, vận tốc của nó bằng không: điểm dưới cùng của bánh xe đang lăn tạm thời đứng yên.", facts: s => [['r(t)', `⟨${f(M.CX(s.wheel))}, ${f(M.CY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))]] },
  wVel: { text: "Vận tốc ⟨1 − cos t, sin t⟩. Độ dài của nó, 2|sin(t/2)|, bằng 0 tại mặt đất và bằng 2 ở điểm cao nhất.", facts: s => [['v', `⟨${f(M.CVX(s.wheel))}, ${f(M.CVY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))], ['moving', M.CVY(s.wheel) > 1e-3 ? "lên và sang phải" : M.CVY(s.wheel) < -1e-3 ? "xuống và sang phải" : M.cspeed(s.wheel) > 1e-3 ? "sang phải, nằm ngang" : "đứng yên"]] },
  wAcc: { text: "Gia tốc ⟨sin t, cos t⟩: luôn có độ dài 1, luôn hướng về tâm bánh xe. Được vẽ với tỉ lệ bằng ba phần tư tỉ lệ của vận tốc.", facts: s => [['a', `⟨${f(M.CAX(s.wheel))}, ${f(M.CAY(s.wheel))}⟩`], ['|a|', '1.00']] },
  // polar
  pCurve: { text: "Đường cardioid r = 2 + 2 cos θ, đang được vẽ khi θ chạy từ 0 đến 2π. Nó chạm cực đúng một lần, tại θ = π, khi r = 0.", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))]] },
  pRay: { text: "Tia tạo góc θ với trục x dương, và điểm cách gốc một khoảng r trên tia đó: x = r cos θ, y = r sin θ.", facts: s => [['θ', `${f(s.polar)} rad`], ['r', f(M.R(s.polar))], ["(x, y)", pt(M.PX(s.polar), M.PY(s.polar))]] },
  pGraph: { text: "Cùng hàm r = 2 + 2 cos θ trên hệ trục thông thường: θ theo chiều ngang, r theo chiều đứng. Mỗi độ cao là độ dài của tia trong hình tọa độ cực.", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))], ['dr/dθ', f(M.DR(s.polar))]] },
  // pslope
  qCurve: { text: "Đường cardioid, với x = (2 + 2 cos θ) cos θ và y = (2 + 2 cos θ) sin θ: một đường cong tham số theo θ.", facts: s => [['θ', f(s.pslope)], ["(x, y)", pt(M.PX(s.pslope), M.PY(s.pslope))]] },
  qTangent: { text: "Tiếp tuyến tại điểm chuyển động, hệ số góc (dy/dθ)/(dx/dθ). Tại cực (θ = π) cả hai đều bằng 0: điểm lùi không có hệ số góc tiếp tuyến theo công thức này.", facts: s => [['dx/dθ', f(M.DXT(s.pslope))], ['dy/dθ', f(M.DYT(s.pslope))], ['dy/dx', Math.abs(M.DXT(s.pslope)) < 1e-6 ? 'undefined' : f(M.pslope(s.pslope))]] },
  qRay: { text: "Tia đến điểm đó, và dr/dθ là một mũi tên dọc theo tia: hướng ra ngoài khi r đang tăng, hướng vào trong khi r đang giảm. Nó không cho biết tiếp tuyến hướng về phía nào.", facts: s => [['r', f(M.R(s.pslope))], ['dr/dθ', f(M.DR(s.pslope))], ["nên điểm đang", M.DR(s.pslope) > 1e-6 ? "chuyển động ra xa cực" : M.DR(s.pslope) < -1e-6 ? "chuyển động về phía cực" : "tức thời cách cực một khoảng không đổi"]] },
  qSpecial: { text: "θ = π/3: r = 3, dy/dθ = 0, tiếp tuyến nằm ngang ở phía trên. θ = π/2: r = 2, hệ số góc (−2)/(−2) = 1.", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}), hệ số góc 0`], ["θ = π/2", "(0, 2), hệ số góc 1"]] },
  // parea
  rCurve: { text: "Toàn bộ đường cardioid: ½∫₀^2π (2 + 2 cos θ)² dθ = 6π.", facts: () => [['area', `6π ≈ ${f(M.AFULL, 3)}`]] },
  rRegion: { text: "Miền được quét bởi các tia từ θ = 0 đến θ = π/2, tới đường cardioid.", facts: () => [['area', `3π/2 + 4 ≈ ${f(M.AQ, 4)}`]] },
  rWedges: { text: "Mỗi hình quạt là một hình quạt tròn có bán kính là r tại góc giữa của lát cắt: diện tích ½r²Δθ. Tổng các hình quạt là một tổng Riemann cho ½∫r² dθ.", facts: s => { const n = M.WEDGE_NS[s.parea]; return [['wedges', `${n}`], ["Δθ", f(Math.PI / 2 / n, 4)], ['sum', f(M.wedgeSum(n), 4)], ['exact', f(M.AQ, 4)]]; } },
  // between
  bOuter: { text: "Đường cardioid là đường ngoài với −π/3 < θ < π/3, nơi 2 + 2 cos θ > 3.", facts: s => [['θ', f(s.between)], ['R', f(M.R(s.between))]] },
  bInner: { text: "Đường tròn r = 3, biên trong của miền.", facts: () => [['r', '3']] },
  bMeet: { text: "Cho hai biểu thức bằng nhau: 2 + 2 cos θ = 3, cos θ = ½, θ = ±π/3. Đây là các cận của tích phân.", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 2)}, ${f(M.PY(M.THT), 3)})`], ["θ = −π/3", `(${f(M.PX(-M.THT), 2)}, ${f(M.PY(-M.THT), 3)})`]] },
  bRegion: { text: "Được quét bởi tia từ θ = −π/3: mỗi hình quạt mỏng có diện tích ½(R² − r²)Δθ, tức hình quạt ngoài trừ hình quạt trong.", facts: s => [['θ', f(s.between)], ["R² − r²", f(M.R(s.between) ** 2 - 9)], ["diện tích tính đến lúc này", f(M.abSoFar(s.between), 3)], ['total', `(9√3 − 2π)/2 ≈ ${f(M.AB, 3)}`]] },
};
