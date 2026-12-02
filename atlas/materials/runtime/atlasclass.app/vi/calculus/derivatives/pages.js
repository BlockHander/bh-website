// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const fr = x => { const [p, q] = M.fraction(x); return q === 1 ? `${p}` : `${p < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${q}}`; };
const num = x => +x.toFixed(4);                                                   // 2.5, 0.1: no trailing zeros
const { a: SA } = M.SEC, PA = M.PAIR.at, C = M.COOL;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Đạo hàm", sub: "hệ số góc tại một điểm",
    body: `
      <p class="lede">Đạo hàm đo tốc độ thay đổi của một hàm số tại một giá trị đầu vào: đó là hệ số góc của đồ thị tại một điểm.</p>
      <p>Đồ thị trên là <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>. Đường màu đỏ chạm vào đồ thị với độ dốc bằng độ dốc của đường cong: đó là <b>tiếp tuyến</b>. Đồ thị dưới vẽ hệ số góc của tiếp tuyến tại mỗi <i>x</i>. Đó là một hàm mới, gọi là <b>đạo hàm</b>, <i>f</i> ′(<i>x</i>) = <i>x</i>² − 1.</p>
      <p>Khi <i>f</i> tăng, <i>f</i> ′ dương. Khi <i>f</i> giảm, <i>f</i> ′ âm. Tại điểm cực đại và cực tiểu, <i>x</i> = ±1, tiếp tuyến nằm ngang và <i>f</i> ′ = 0.</p>
      <p>Chương này định nghĩa đạo hàm bằng giới hạn, ước lượng đạo hàm từ số liệu, tìm những chỗ đạo hàm không tồn tại, và xây dựng các quy tắc tính đạo hàm mà không cần dùng giới hạn.</p>
`,
    cam: { target: [ST.pair + 0.3, -2.4, 0], az: 20, el: 9, dist: 32 }, lit: 'ftangent', look: {}, scene: 'pair',
    fig: "Một hàm số và đạo hàm của nó",
  },
  {
    kicker: '2.1', title: "Tốc độ thay đổi", sub: "từ cát tuyến đến tiếp tuyến",
    body: `
      <p class="lede">Một xe đẩy ở vị trí <i>s</i>(<i>t</i>) = <i>t</i>² mét sau <i>t</i> giây. Tại <i>t</i> = ${SA} s, xe đi nhanh bao nhiêu?</p>
      <p><b>Tốc độ thay đổi trung bình</b> trên [${SA}, ${SA} + <i>h</i>] là hệ số góc của <b>cát tuyến</b> đi qua <i>P</i> và <i>Q</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{s(${SA}+h) - s(${SA})}{h} &= \frac{(${SA}+h)^2 - ${M.s(SA)}}{h} \\ &= ${M.ds(SA)} + h\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>h</i> (s)</th>${M.SEC.hs.map(h => `<td>${num(h)}</td>`).join('')}</tr>
        <tr><th>vận tốc trung bình (m/s)</th>${M.SEC.hs.map(h => `<td>${num(M.secSlope(h))}</td>`).join('')}</tr>
      </table>
      <p>Khi <i>h</i> → 0, <i>Q</i> trượt về <i>P</i>, cát tuyến trở thành tiếp tuyến, và các giá trị trung bình tiến gần đến ${M.ds(SA)}. <b>Tốc độ thay đổi tức thời</b> tại <i>t</i> = ${SA} là ${M.ds(SA)} m/s, tức hệ số góc của tiếp tuyến tại <i>P</i>.</p>
      <p>Đơn vị của một tốc độ thay đổi là đơn vị đầu ra trên đơn vị đầu vào: ở đây là mét trên giây.</p>
`,
    cam: { target: [ST.sec + 1, 2.25, 0], az: -10, el: 4, dist: 19.5 }, lit: 'secant', look: {}, scene: 'sec',
    fig: "Cát tuyến trở thành tiếp tuyến",
  },
  {
    kicker: '2.2', title: "Đạo hàm", sub: "giới hạn của các tỉ số sai phân",
    body: `
      <p class="lede">Đạo hàm của <i>f</i> tại <i>x</i> = <i>a</i> là giới hạn của các hệ số góc cát tuyến, nếu giới hạn đó tồn tại:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f'(a) &= \lim_{h\to0}\frac{f(a+h) - f(a)}{h} \\ &= \lim_{x\to a}\frac{f(x) - f(a)}{x - a}\end{aligned}`)}</div>
      <p>Hai dạng này là cùng một giới hạn, với <i>x</i> = <i>a</i> + <i>h</i>. Khi giới hạn tồn tại, <i>f</i> được gọi là <b>khả vi</b> tại <i>a</i>.</p>
      <p>Cho <i>a</i> thay đổi thì <i>f</i> ′ là một hàm số. Với <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>, khai triển và giản ước <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{f(x+h) - f(x)}{h} \\ &= x^2 + xh + \tfrac13h^2 - 1 \;\to\; x^2 - 1\end{aligned}`)}</div>
      <p><i>f</i> ′(<i>x</i>), <i>y</i> ′, <i>dy</i>/<i>dx</i> và (<i>d</i>/<i>dx</i>) <i>f</i>(<i>x</i>) đều là tên gọi của nó. Tại <i>x</i> = ${PA}, <i>f</i> ′(${PA}) = ${M.dg(PA)}, nên tiếp tuyến tại đó là ${tex.inline(String.raw`y = ${fr(M.g(PA))} + ${M.dg(PA)}(x - ${PA})`)}.</p>
`,
    cam: { target: [ST.pair, -2.4, 0], az: -8, el: 3, dist: 30 }, lit: 'fderiv', look: {}, scene: 'pair',
    fig: "f′ biểu diễn hệ số góc của f",
  },
  {
    kicker: '2.3', title: "Ước lượng đạo hàm", sub: "từ một bảng giá trị",
    body: `
      <p class="lede">Từ một bảng số liệu, ta chỉ có thể ước lượng đạo hàm bằng hệ số góc của cát tuyến qua các số liệu gần nhất. Một tách cà phê nguội dần; để ước lượng <i>T</i> ′(${C.at}), hãy dùng các số liệu ở hai phía của <i>t</i> = ${C.at}:</p>
      <table class="data">
        <tr><th><i>t</i> (min)</th>${M.TABLE.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        <tr><th><i>T</i>(<i>t</i>) (°C)</th>${M.TABLE.map(([, y]) => `<td>${y.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}T'(${C.at}) &\approx \frac{T(${C.hi}) - T(${C.lo})}{${C.hi} - ${C.lo}} \\ &= \frac{${M.Tread(C.hi).toFixed(1)} - ${M.Tread(C.lo).toFixed(1)}}{${C.hi - C.lo}} \\ &= ${t(M.ESTIMATE)}\ {}^\circ\text{C/min}\end{aligned}`)}</div>
      <p>Trong ngữ cảnh: tại <i>t</i> = ${C.at} min, nhiệt độ đang giảm khoảng ${f(-M.ESTIMATE, 1)} °C mỗi phút. Đơn vị: đơn vị của <i>T</i> trên đơn vị của <i>t</i>.</p>
      <p>Màu xanh là <b>thương sai phân đối xứng</b> [<i>T</i>(7 + <i>h</i>) − <i>T</i>(7 − <i>h</i>)]/2<i>h</i>, tiến sát đến tiếp tuyến thực, với hệ số góc ${f(M.dT(C.at))}.</p>
`,
    cam: { target: [ST.cool + 3, 3.1, 0], az: -6, el: 3, dist: 23 }, lit: 'chord', look: {}, scene: 'cool',
    fig: "Ước lượng T′(7)",
  },
  {
    kicker: '2.4', title: "Khả vi và liên tục", sub: "nơi đạo hàm không tồn tại",
    body: `
      <p class="lede">Nếu <i>f</i> khả vi tại <i>a</i> thì <i>f</i> liên tục tại <i>a</i>. Chiều ngược lại là sai.</p>
      <p>Đạo hàm đòi hỏi hệ số góc cát tuyến từ bên trái (xanh) và bên phải (đỏ) cùng tiến đến <b>một số hữu hạn như nhau</b>. Tại <i>x</i> = 0:</p>
      <table class="data">
        <tr><th></th><th>trái</th><th>phải</th></tr>
        <tr><td>điểm góc, |<i>x</i>|</td><td>−1</td><td>1</td></tr>
        <tr><td>điểm lùi, <i>x</i><sup>2/3</sup></td><td>−∞</td><td>+∞</td></tr>
        <tr><td>tiếp tuyến thẳng đứng, <i>x</i><sup>1/3</sup></td><td>+∞</td><td>+∞</td></tr>
        <tr><td>bước nhảy</td><td>−∞</td><td>${f(M.rightSlope(M.FAILS[3].f, 1), 1)}</td></tr>
      </table>
      <p>Ba trường hợp đầu liên tục tại 0 nhưng không khả vi tại đó; bước nhảy thì thậm chí không liên tục.</p>
      <p><b>Một chỗ nối.</b> <i>g</i>(<i>x</i>) = <i>x</i>² với <i>x</i> ≤ ${M.PIECE.at}, 2<i>x</i> − 1 với <i>x</i> > ${M.PIECE.at}. Cả hai phần đều cho ${M.PIECE.left(M.PIECE.at)} tại <i>x</i> = ${M.PIECE.at}, nên <i>g</i> liên tục; các hệ số góc ${M.PIECE.dleft(M.PIECE.at)} và ${M.PIECE.dright(M.PIECE.at)} bằng nhau, nên <i>g</i> ′(${M.PIECE.at}) = ${M.PIECE.dright(M.PIECE.at)}. Hãy kiểm tra tính liên tục trước: nếu không liên tục thì việc hệ số góc trùng nhau chẳng có ý nghĩa gì.</p>
`,
    cam: { target: [ST.diff, 0.35, 0], az: -5, el: 3, dist: 25 }, lit: 'corner', look: {}, scene: 'diff',
    fig: "Cát tuyến bên trái và bên phải tại x = 0",
  },
  {
    kicker: '2.5', title: "Quy tắc lũy thừa", sub: "đưa số mũ xuống làm hệ số, giảm số mũ đi một",
    body: `
      <p class="lede">Với mọi số thực <i>n</i>, ${tex.inline(String.raw`\dfrac{d}{dx}\,x^n = n\,x^{n-1}`)}.</p>
      <p><b>Vì sao, với <i>n</i> = 3.</b> Tăng cạnh của một hình lập phương từ <i>x</i> thêm Δ<i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{(x+\Delta x)^3 - x^3}{\Delta x} \\ &= 3x^2 + 3x\,\Delta x + (\Delta x)^2 \;\to\; 3x^2\end{aligned}`)}</div>
      <p>Ba tấm màu đỏ là 3<i>x</i>²Δ<i>x</i>; các thanh màu xanh và góc màu đen nhỏ đi nhanh hơn Δ<i>x</i>. Tại <i>x</i> = ${M.CUBE.x}, thể tích tăng với tốc độ ${M.cubeSlope} đơn vị khối trên mỗi đơn vị cạnh.</p>
      <p>Hãy viết căn và nghịch đảo thành lũy thừa trước:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><th>dưới dạng lũy thừa</th><th><i>f</i> ′(<i>x</i>)</th></tr>
        <tr><td><i>x</i><sup>5</sup></td><td><i>x</i><sup>5</sup></td><td>5<i>x</i><sup>4</sup></td></tr>
        <tr><td>1/<i>x</i><sup>2</sup></td><td><i>x</i><sup>−2</sup></td><td>−2<i>x</i><sup>−3</sup> = −2/<i>x</i><sup>3</sup></td></tr>
        <tr><td>√<i>x</i></td><td><i>x</i><sup>1/2</sup></td><td>½<i>x</i><sup>−1/2</sup> = 1/(2√<i>x</i>)</td></tr>
      </table>
      <p>Số mũ phải là hằng số: 2<sup><i>x</i></sup> không phải là hàm lũy thừa.</p>
`,
    cam: { target: [ST.cube + 0.5, 0.5, 0.5], az: 36, el: 24, dist: 21 }, lit: 'slabs', look: {}, scene: 'cube',
    fig: "(x + Δx)³, phân tích từng phần",
  },
  {
    kicker: '2.6', title: "Tổng và tích với một hằng số", sub: "lấy đạo hàm từng số hạng",
    body: `
      <p class="lede">Đạo hàm giữ nguyên qua tổng, hiệu và hệ số hằng, và đạo hàm của một hằng số là 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}(c)' = 0 \qquad (c\,f)' = c\,f' \\ (f \pm g)' = f' \pm g'\end{gathered}`)}</div>
      <p>Trong hình, <i>u</i> = <i>x</i>²/2 (xanh) có hệ số góc <i>x</i> và <i>v</i> = 3 − <i>x</i> (xám) có hệ số góc −1. Tại mọi <i>x</i>, hệ số góc của <i>u</i> + <i>v</i> (đen) bằng tổng của chúng, <i>x</i> − 1. Hằng số 3 nâng <i>v</i> lên mà không làm nó nghiêng đi.</p>
      <p><b>Ví dụ.</b> Từng số hạng một:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f(x) &= 4x^3 - 5x^2 + 7x - 2 \\ f'(x) &= 12x^2 - 10x + 7\end{aligned}`)}</div>
      <p>vậy <i>f</i> ′(${M.POLY.at}) = ${M.dpoly(M.POLY.at)}. Số hạng −2 không đóng góp gì.</p>
      <p>Hãy tách trước: (<i>x</i>² + 3)/<i>x</i> = <i>x</i> + 3<i>x</i><sup>−1</sup> có đạo hàm 1 − 3/<i>x</i>².</p>
`,
    cam: { target: [ST.sum + 1.25, 2.75, 0], az: -8, el: 3, dist: 25.5 }, lit: 'uv', look: {}, scene: 'sum',
    fig: "Các hệ số góc cộng lại",
  },
  {
    kicker: '2.7', title: "Sin, cos, eˣ và ln x", sub: "bốn đạo hàm cần nhớ",
    body: `
      <p class="lede">Với <i>x</i> tính bằng radian:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>sin <i>x</i></td><td>cos <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>ln <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>cos <i>x</i></td><td>−sin <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>1/<i>x</i></td></tr>
      </table>
      <p><b>Trên.</b> Điểm màu xanh vẽ hệ số góc của sin <i>x</i> và vạch ra cos <i>x</i>: bằng 1 tại <i>x</i> = 0, bằng 0 tại các đỉnh, bằng −1 tại ±π.</p>
      <p><b>Dưới.</b> <i>e</i><sup><i>x</i></sup> là đạo hàm của chính nó: hệ số góc bằng độ cao (nét đứt). ln <i>x</i> là ảnh đối xứng của nó qua <i>y</i> = <i>x</i>, nên các hệ số góc là nghịch đảo của nhau: <i>e</i><sup><i>a</i></sup> tại (<i>a</i>, <i>e</i><sup><i>a</i></sup>), 1/<i>e</i><sup><i>a</i></sup> tại (<i>e</i><sup><i>a</i></sup>, <i>a</i>).</p>
      <p><b>Ví dụ.</b> Với các quy tắc của mục 2.6:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\tfrac{d}{dx}\big(3\sin x - 2e^x + 5\ln x\big) \\ &= 3\cos x - 2e^x + \tfrac5x\end{aligned}`)}</div>
      <p>Tại <i>x</i> = ${M.MIX.at}: 3 cos 1 − 2<i>e</i> + 5 = ${f(M.MIX.df(M.MIX.at), 3)}.</p>
`,
    cam: { target: [ST.trig + 0.4, -0.75, 0], az: -6, el: 3, dist: 34 }, lit: 'cos', look: {}, scene: 'trig',
    fig: "Hệ số góc của sin x, eˣ và ln x",
  },
  {
    kicker: '2.8', title: "Quy tắc tích", sub: "không phải tích của các đạo hàm",
    body: `
      <div class="eq">${tex(String.raw`(f g)' = f'g + f g'`)}</div>
      <p class="lede">Hãy coi <i>f</i>·<i>g</i> là diện tích của hình chữ nhật có các cạnh <i>f</i> và <i>g</i>.</p>
      <p>Tăng <i>x</i> thêm Δ<i>x</i>. Diện tích có thêm một dải đỏ <i>f</i>·Δ<i>g</i>, một dải xanh <i>g</i>·Δ<i>f</i>, và một góc đen Δ<i>f</i>·Δ<i>g</i>. Chia cho Δ<i>x</i> và cho nó tiến về 0: các dải cho <i>f g</i> ′ + <i>g f</i> ′, còn góc biến mất.</p>
      <p><b>Từ bảng số.</b> <i>f</i>(2) = ${M.PROD.f}, <i>f</i> ′(2) = ${M.PROD.df}, <i>g</i>(2) = ${M.PROD.g}, <i>g</i> ′(2) = ${M.PROD.dg}. Với <i>h</i> = <i>f g</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}h'(2) &= f'(2)g(2) + f(2)g'(2) \\ &= ${M.PROD.df}\cdot${M.PROD.g} + ${M.PROD.f}\cdot${M.PROD.dg} = ${M.PROD_RATE}\end{aligned}`)}</div>
      <p>chứ không phải <i>f</i> ′(2)<i>g</i> ′(2) = ${M.PROD.df * M.PROD.dg}. Đó chính là hình vẽ: các cạnh ${M.PROD.f} và ${M.PROD.g}, tăng với tốc độ ${M.PROD.df} và ${M.PROD.dg} trên mỗi đơn vị của <i>x</i>.</p>
      <p><b>Từ công thức.</b> (<i>x</i>²<i>e</i><sup><i>x</i></sup>)′ = 2<i>x</i> <i>e</i><sup><i>x</i></sup> + <i>x</i>²<i>e</i><sup><i>x</i></sup> = <i>x e</i><sup><i>x</i></sup>(<i>x</i> + 2).</p>`,
    cam: { target: [ST.prod + 2, 1.2, 0], az: -16, el: 24, dist: 16.5 }, lit: 'stripG', look: {}, scene: 'prod',
    fig: "Diện tích f·g đang tăng",
  },
  {
    kicker: '2.9', title: "Quy tắc thương", sub: "mẫu nhân đạo hàm tử trừ tử nhân đạo hàm mẫu",
    body: `
      <div class="eq">${tex(String.raw`\left(\frac{f}{g}\right)' = \frac{f'g - f g'}{g^2}, \quad g \ne 0`)}</div>
      <p class="lede">Thứ tự rất quan trọng: đổi chỗ hai số hạng ở tử số sẽ làm đổi dấu.</p>
      <p><b>Ví dụ.</b> <i>q</i>(<i>x</i>) = (3<i>x</i> + 1)/(<i>x</i>² + 1): <i>f</i> = 3<i>x</i> + 1, <i>f</i> ′ = 3, <i>g</i> = <i>x</i>² + 1, <i>g</i> ′ = 2<i>x</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q'(x) &= \frac{3(x^2+1) - (3x+1)(2x)}{(x^2+1)^2} \\ &= \frac{-3x^2 - 2x + 3}{(x^2+1)^2}\end{aligned}`)}</div>
      <p>Tại <i>x</i> = ${M.QUOT.at}: <i>q</i> ′(1) = (3·2 − 4·2)/2² = ${tex.inline(fr(M.dq(M.QUOT.at)))}. Lấy đạo hàm của tử chia cho đạo hàm của mẫu, 3/(2·1) = 3/2, là sai, thậm chí sai cả dấu.</p>
      <p>Đường cong màu xanh là <i>q</i> ′. Nó cắt trục hoành tại nơi tiếp tuyến nằm ngang: ở đỉnh (<i>x</i> = ${f(M.QPEAK, 3)}) và ở đáy (<i>x</i> = ${f(M.QLOW, 3)}).</p>`,
    cam: { target: [ST.quot, 1, 0], az: -6, el: 3, dist: 24 }, lit: 'dquot', look: {}, scene: 'quot',
    fig: "q và hệ số góc q′ của nó",
  },
  {
    kicker: '2.10', title: "Tang, cotang, sec, cosec", sub: "từ sin, cos và quy tắc thương",
    body: `
      <p class="lede">Viết mỗi hàm dưới dạng thương của sin và cos rồi dùng 2.9. Với tan <i>x</i> = sin <i>x</i>/cos <i>x</i>, tử số là cos <i>x</i> · cos <i>x</i> − sin <i>x</i> · (−sin <i>x</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(\tan x)' &= \frac{\cos^2 x + \sin^2 x}{\cos^2 x} \\ &= \frac{1}{\cos^2 x} = \sec^2 x\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>tan <i>x</i></td><td>cot <i>x</i></td><td>sec <i>x</i></td><td>csc <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>sec² <i>x</i></td><td>−csc² <i>x</i></td><td>sec <i>x</i> tan <i>x</i></td><td>−csc <i>x</i> cot <i>x</i></td></tr>
      </table>
      <p>Các hàm “co-” mang dấu trừ.</p>
      <p>Trong hình, tan <i>x</i> tăng giữa các đường tiệm cận tại ±π/2 và không bao giờ nằm ngang: hệ số góc sec² <i>x</i> (màu xanh) không bao giờ nhỏ hơn 1, và chỉ bằng 1 tại <i>x</i> = 0. Tại <i>x</i> = π/4, hệ số góc là sec²(π/4) = ${f(M.sec2(Math.PI / 4), 0)}.</p>
      <p><b>Ví dụ.</b> Tại <i>x</i> = π/3, (sec <i>x</i>)′ = sec(π/3) tan(π/3) = 2√3 ≈ ${f(Math.tan(Math.PI / 3) / Math.cos(Math.PI / 3), 3)}.</p>`,
    cam: { target: [ST.tan, 0.75, 0], az: -6, el: 3, dist: 25.5 }, lit: 'sec2', look: {}, scene: 'tan',
    fig: "tan x và hệ số góc sec² x của nó",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const F = (x, n = 3) => f(x, n);
const failFacts = k => s => {
  const h = M.diffH(s.c), fn = M.FAILS.find(x => x.key === k).f;
  return [['h', F(h)], ["hệ số góc cát tuyến bên trái", F(M.leftSlope(fn, h), 2)], ["hệ số góc cát tuyến bên phải", F(M.rightSlope(fn, h), 2)]];
};
export const PLATES = {
  fcurve: { text: "f(x) = x³/3 − x tăng, đổi chiều tại x = −1, giảm, đổi chiều tại x = 1, rồi lại tăng.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f(x)', F(M.g(x))]]; } },
  ftangent: { text: "Tiếp tuyến chạm đường cong tại một điểm và có hệ số góc bằng hệ số góc của đường cong tại đó. Hệ số góc của nó là đạo hàm tại x đó.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ["hệ số góc f′(x) = x² − 1", F(M.dg(x))], ["vậy f", Math.abs(M.dg(x)) < 0.02 ? 'turning' : M.dg(x) > 0 ? 'increasing' : 'decreasing']]; } },
  fderiv: { text: "Đạo hàm như một hàm số: độ cao tại mỗi x là hệ số góc của f tại x đó. Nó bằng 0 tại x = ±1, nơi f đổi chiều, và âm ở giữa, nơi f giảm.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f′(x)', F(M.dg(x))]]; } },
  sgraph: { text: "Vị trí của xe, s(t) = t² mét. Dốc hơn nghĩa là nhanh hơn. P đánh dấu t = 1 s.", facts: () => [['P', '(1, 1)'], ['s′(t)', '2t'], ['s′(1)', "2 m/s"]] },
  secant: { text: "Cát tuyến nối P với Q, sau đó h giây. Hệ số góc của nó là vận tốc trung bình trong khoảng đó, 2 + h. Khi h nhỏ dần, nó xoay về tiếp tuyến.", facts: s => { const h = M.secH(s.c); return [['h', `${F(h)} s`], ["Δs", `${F(M.s(1 + h) - M.s(1))} m`], ["hệ số góc Δs/h", `${F(M.secSlope(h))} m/s`]]; } },
  stangent: { text: "Tiếp tuyến tại P: giới hạn của các cát tuyến. Hệ số góc của nó, 2 m/s, là vận tốc của xe tại thời điểm t = 1 s.", facts: () => [['slope', "2.000 m/s"], ['line', "s = 1 + 2(t − 1)"]] },
  formula: { text: "Bảng được lấy từ T = 22 + 68e^(−t/10), sự nguội đi theo Newton về phía căn phòng 22 °C. Chỉ có bảng thì không biết đường cong này.", facts: () => [["T′(7) chính xác", `${F(M.dT(M.COOL.at))} °C/min`]] },
  data: { text: "Năm số liệu đo. Giữa chúng không có phép đo nào, nên chỉ có thể ước lượng hệ số góc.", facts: () => M.TABLE.map(([x, y]) => [`T(${x})`, `${y.toFixed(1)} °C`]) },
  chord: { text: "Cát tuyến qua các số liệu tại t = 5 và t = 9, hai điểm gần nhất ở hai phía của 7. Hệ số góc của nó là ước lượng của T′(7).", facts: () => [['slope', `(${M.Tread(9).toFixed(1)} − ${M.Tread(5).toFixed(1)})/4`], ["T′(7) ≈", `${f(M.ESTIMATE)} °C/min`]] },
  symm: { text: "Cát tuyến có tâm tại t = 7, từ 7 − h đến 7 + h. Tại h = 2 nó là cát tuyến của bảng; khi h nhỏ dần, nó trở thành tiếp tuyến.", facts: s => { const h = M.coolH(s.c); return [['h', `${F(h)} min`], ["[T(7+h) − T(7−h)]/2h", `${F(M.symDiff(M.T, M.COOL.at, h))} °C/min`], ['T′(7)', `${F(M.dT(M.COOL.at))} °C/min`]]; } },
  corner: { text: "y = |x|. Liên tục, nhưng hệ số góc là −1 ở bên trái và 1 ở bên phải. Các cát tuyến không bao giờ trùng nhau, nên không có đạo hàm tại 0.", facts: failFacts('corner') },
  cusp: { text: "y = x^(2/3). Liên tục; hai phía tiến vào theo phương thẳng đứng từ hai hướng ngược nhau, hệ số góc → −∞ và +∞.", facts: failFacts('cusp') },
  vert: { text: "y = x^(1/3). Liên tục; cả hai cát tuyến trở thành thẳng đứng. Tiếp tuyến tồn tại nhưng hệ số góc vô hạn, nên f′(0) không tồn tại.", facts: failFacts('vert') },
  jump: { text: "Một bước nhảy: f(0) = 0, nhưng ngay bên trái 0 đồ thị gần 1. Không liên tục, nên không khả vi; các cát tuyến bên trái tăng không giới hạn.", facts: failFacts('jump') },
  cube: { text: "Một hình lập phương cạnh x = 2: thể tích x³ = 8.", facts: () => [['x', '2'], ['x³', '8']] },
  slabs: { text: "Ba tấm, mỗi tấm x nhân x nhân Δx: cộng lại là 3x²Δx, phần của thể tích mới tỉ lệ với Δx. Chia cho Δx: 3x².", facts: s => { const dx = M.cubeDx(s.c); return [["Δx", F(dx)], ['3x²Δx', F(3 * 4 * dx)], ['ΔV/Δx', F(M.cubeRate(dx))], ['3x²', `${M.cubeSlope}`]]; } },
  rods: { text: "Ba thanh, mỗi thanh x nhân Δx nhân Δx. Chia cho Δx chúng vẫn còn một Δx, nên triệt tiêu khi lấy giới hạn.", facts: s => { const dx = M.cubeDx(s.c); return [['3x(Δx)²', F(3 * 2 * dx * dx, 4)], ["÷ Δx", F(6 * dx, 4)]]; } },
  corner3: { text: "Khối lập phương ở góc, mỗi cạnh Δx: (Δx)³. Chia cho Δx được (Δx)², biến mất khi lấy giới hạn.", facts: s => { const dx = M.cubeDx(s.c); return [['(Δx)³', F(dx ** 3, 4)]]; } },
  u: { text: "u(x) = x²/2: hệ số góc x.", facts: s => { const x = M.sumX(s.c); return [['x', F(x)], ['u′(x)', F(M.du(x))]]; } },
  v: { text: "v(x) = 3 − x: một đường thẳng có hệ số góc −1 ở mọi nơi. Số 3 quyết định độ cao, không phải hệ số góc.", facts: () => [['v′(x)', '−1']] },
  uv: { text: "u + v = x²/2 − x + 3. Tại mỗi x, hệ số góc của tiếp tuyến bằng tổng hai hệ số góc còn lại.", facts: s => { const x = M.sumX(s.c); return [['u′', F(M.du(x))], ['v′', F(M.dv(x))], ["(u + v)′", F(M.du(x) + M.dv(x))]]; } },
  sin: { text: "Tiếp tuyến của y = sin x. Hệ số góc của nó là cos x.", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["sin x", F(Math.sin(x))], ['slope', F(Math.cos(x))]]; } },
  cos: { text: "Độ cao của điểm xanh là hệ số góc của sin x tại cùng x. Đường đi của nó là y = cos x.", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["cos x", F(Math.cos(x))]]; } },
  exp: { text: "y = eˣ: hệ số góc tại mọi điểm bằng độ cao. Đoạn thẳng đứng màu xám là độ cao; tiếp tuyến màu đỏ có hệ số góc đó.", facts: s => { const a = M.expA(s.c); return [['x', F(a)], ['eˣ', F(Math.exp(a))], ['slope', F(Math.exp(a))]]; } },
  ln: { text: "y = ln x là đối xứng của y = eˣ qua y = x, phép đối xứng biến mỗi hệ số góc m thành 1/m. Vậy hệ số góc của ln x tại x là 1/x.", facts: s => { const a = M.expA(s.c), x = Math.exp(a); return [['x', F(x)], ["ln x", F(a)], ["hệ số góc 1/x", F(1 / x)]]; } },
  area: { text: `Một hình chữ nhật có các cạnh f(2) = ${M.PROD.f} và g(2) = ${M.PROD.g}: diện tích của nó là tích f·g = ${M.PROD.f * M.PROD.g}.`, facts: () => [['f·g', `${M.PROD.f * M.PROD.g}`]] },
  stripG: { text: "f giữ nguyên, g tăng thêm Δg = g′Δx: một dải f·Δg. Trên mỗi Δx: f·g′.", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['f·Δg', F(M.PROD.f * M.PROD.dg * dx)], ['f·g′', `${M.PROD.f * M.PROD.dg}`]]; } },
  stripF: { text: "g giữ nguyên, f tăng thêm Δf = f′Δx: một dải g·Δf. Trên mỗi Δx: g·f′.", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['g·Δf', F(M.PROD.g * M.PROD.df * dx)], ['g·f′', `${M.PROD.g * M.PROD.df}`]]; } },
  cornerFG: { text: "Góc Δf·Δg = f′g′(Δx)². Chia cho Δx nó vẫn còn một Δx, nên triệt tiêu khi lấy giới hạn.", facts: s => { const dx = M.prodDx(s.c); return [['Δf·Δg', F(M.PROD.df * M.PROD.dg * dx * dx, 4)], ['ΔA/Δx', F(M.prodRate(dx))], ['limit', `${M.PROD_RATE}`]]; } },
  quot: { text: "q = (3x + 1)/(x² + 1), cùng với tiếp tuyến của nó.", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q(x)', F(M.q(x))], ['q′(x)', F(M.dq(x))]]; } },
  dquot: { text: "q′ theo quy tắc đạo hàm của thương. Dương ở nơi q tăng, bằng 0 tại đỉnh và đáy, âm ở nơi q giảm.", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q′(x)', F(M.dq(x))]]; } },
  tan: { text: "y = tan x = sin x / cos x, không xác định khi cos x = 0. Luôn tăng giữa các đường tiệm cận.", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["tan x", F(Math.tan(x))], ['slope', F(M.sec2(x))]]; } },
  sec2: { text: "sec² x = 1/cos² x, hệ số góc của tan x. Không bao giờ nhỏ hơn 1.", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["sec² x", F(M.sec2(x))]]; } },
};
