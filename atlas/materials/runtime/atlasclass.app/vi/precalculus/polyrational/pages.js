// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sign = v => v > 0 ? '+' : '−';
const [X6, Y6] = M.WIN6;
const FIN = M.FIN12, DOMF = M.dom12(FIN), RANF = M.range12(FIN);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Hàm đa thức và hàm hữu tỉ", sub: "đầu ra thay đổi thế nào theo đầu vào",
    body: `
      <p class="lede">Một hàm số ghép mỗi đầu vào với một đầu ra. Precalculus hỏi các đầu ra <b>thay đổi</b> thế nào khi đầu vào thay đổi: chúng tăng giảm ở đâu, nhanh đến mức nào, và điều gì xảy ra ở rất xa.</p>
      <p>Đồ thị là hàm bậc ba ${tex.inline(String.raw`p(x) = \tfrac{1}{2}(x + 2)(x - 1)(x - 3)`)}. Các nhân tử của nó cho thấy các <b>không điểm</b> ${M.ZEROS0.map(z => g(z)).join(', ')}, nơi nó cắt trục <i>x</i>. <b>Cát tuyến</b> màu đỏ trượt dọc theo nó; hệ số góc của cát tuyến là <b>tốc độ thay đổi trung bình</b> trên khoảng của nó. Trên [${M.EX0[0]}, ${M.EX0[1]}]:</p>
      <div class="eq">${tex(String.raw`\frac{p(${M.EX0[1]}) - p(${M.EX0[0]})}{${M.EX0[1]} - ${M.EX0[0]}} = \frac{${g(M.p0(M.EX0[1]))} - ${g(M.p0(M.EX0[0]))}}{${M.EX0[1] - M.EX0[0]}} = ${g(M.aroc(M.p0, ...M.EX0))}`)}</div>
      <p>Chương này là Unit 1 của AP Precalculus, unit lớn nhất của kì thi (khoảng 30–40%). Nó xây dựng các công cụ cho hàm <b>đa thức</b> (tổng các lũy thừa của <i>x</i>) và hàm <b>hữu tỉ</b> (một đa thức chia cho một đa thức khác): tốc độ thay đổi, không điểm, hành vi ở hai đầu, tiệm cận và lỗ thủng, các phép biến đổi, và cuối cùng là chọn và xây dựng một hàm số để mô hình hóa dữ liệu thực.</p>`,
    cam: cam('open', 15, { az: -10, el: 5 }), lit: 'sec0', look: {}, scene: 'open',
    fig: "Một hàm bậc ba, các không điểm của nó và một cát tuyến",
  },
  {
    kicker: '1.1', title: "Thay đổi song hành", sub: "đầu vào và đầu ra, biến thiên cùng nhau",
    body: `
      <p class="lede">Một hàm số <i>f</i> đưa mỗi đầu vào <i>x</i> đến một đầu ra <i>f</i>(<i>x</i>). Khi đầu vào thay đổi, đầu ra thay đổi theo, song hành với nó. Đồ thị cho thấy cả hai cùng lúc: đầu vào dọc theo trục <i>x</i>, đầu ra là độ cao.</p>
      <p>Hãy theo dõi điểm trên ${tex.inline("f(x) = x^3 - 3x")} khi <i>x</i> di chuyển. Các đường dẫn màu xám đưa đầu vào xuống trục <i>x</i> và đầu ra sang trục <i>y</i>.</p>
      ${rows(["<i>x</i>", ...M.TABLE1.map(x => g(x))], [["<i>f</i>(<i>x</i>)", ...M.TABLE1.map(x => g(M.f1(x)))]])}
      <p><i>f</i> <b>đồng biến</b> trên một khoảng nếu khi đầu vào tăng, đầu ra luôn tăng: với mọi <i>a</i> &lt; <i>b</i> trong khoảng đó, <i>f</i>(<i>a</i>) &lt; <i>f</i>(<i>b</i>). Nó <b>nghịch biến</b> nếu đầu ra luôn giảm. Ở đây <i>f</i> đồng biến với <i>x</i> &lt; ${M.TURN1[0]} (đỏ), nghịch biến giữa ${M.TURN1[0]} và ${M.TURN1[1]} (xanh lam), và lại đồng biến sau ${M.TURN1[1]}.</p>
      <p>Đầu ra <b>dương</b> ở nơi đồ thị nằm trên trục <i>x</i> và <b>âm</b> ở nơi nó nằm dưới. Nó đổi dấu tại các <b>không điểm</b>, những đầu vào có <i>f</i>(<i>x</i>) = 0: ở đây là 0 và ±√3 ≈ ±${f(M.ZERO1)}.</p>
      <p>Trong bối cảnh thực tế, các từ này cũng dùng như vậy: khi rót nước vào một chiếc bình hoa với tốc độ đều, độ sâu tăng lên, nhanh ở chỗ bình hẹp và chậm ở chỗ bình rộng. Đồ thị của độ sâu theo thể tích là bức tranh cho thấy hai đại lượng thay đổi cùng nhau như thế nào.</p>`,
    cam: cam('tandem', 14.5, { az: 8 }), lit: 'tdPt', look: {}, scene: 'tandem',
    fig: "Một đầu vào và đầu ra của nó",
  },
  {
    kicker: '1.2', title: "Tốc độ thay đổi", sub: "hệ số góc của cát tuyến, và hệ số góc tại một điểm",
    body: `
      <p class="lede"><b>Tốc độ thay đổi trung bình</b> của <i>f</i> trên [<i>a</i>, <i>b</i>] là độ thay đổi của đầu ra chia cho độ thay đổi của đầu vào: hệ số góc của cát tuyến từ (<i>a</i>, <i>f</i>(<i>a</i>)) đến (<i>b</i>, <i>f</i>(<i>b</i>)).</p>
      <div class="eq">${tex(String.raw`\frac{f(b) - f(a)}{b - a}`)}</div>
      <p><b>Tốc độ thay đổi tại một điểm</b> được xấp xỉ bằng các tốc độ thay đổi trung bình trên những khoảng ngày càng nhỏ quanh nó. Với ${tex.inline(String.raw`f(x) = \tfrac{1}{2}x^2`)} tại <i>x</i> = ${M.A2}, lấy các cát tuyến trên [${M.A2} − <i>h</i>, ${M.A2}] (xanh lam) và [${M.A2}, ${M.A2} + <i>h</i>] (đỏ):</p>
      ${rows(["<i>h</i>", ...M.HS2.map(h => g(h))], [['left', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2 - h, M.A2), 4))], ['right', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2, M.A2 + h), 4))]])}
      <p>Hai cột tiến sát vào ${M.RATE2} từ hai phía: tốc độ thay đổi tại <i>x</i> = ${M.A2} là ${M.RATE2}, hệ số góc của tiếp tuyến nét đứt. Cũng làm như vậy tại <i>x</i> = ${M.B2} cho ${M.RATE2B}.</p>
      <p>So sánh hai kết quả: tốc độ tại ${M.A2} lớn hơn tốc độ tại ${M.B2}, nên đồ thị dốc dần lên khi <i>x</i> tăng. Hai mối liên hệ cần nhớ:</p>
      <ul class="rules">
        <li>tốc độ thay đổi dương nghĩa là <i>f</i> đồng biến ở đó; tốc độ thay đổi âm nghĩa là nghịch biến;</li>
        <li>nơi tốc độ thay đổi tăng, đồ thị <b>lõm lên</b> (nó uốn lên trên, như đồ thị này); nơi nó giảm, đồ thị <b>lõm xuống</b>.</li>
      </ul>`,
    cam: cam('rates', 14.5, { az: -8 }), lit: 'rtSec', look: {}, scene: 'rates',
    fig: "Các cát tuyến tiến sát từ hai phía",
  },
  {
    kicker: '1.3', title: "Tốc độ thay đổi của hàm tuyến tính và hàm bậc hai", sub: "thay đổi không đổi, và thay đổi đang thay đổi đều đặn",
    body: `
      <p class="lede">Cho đầu vào tăng từng bước bằng nhau và quan sát đầu ra. Quy luật của các thay đổi phân biệt hàm tuyến tính với hàm bậc hai.</p>
      ${rows(["<i>x</i>", ...M.XS3.map(String)], [["2<i>x</i> + 1", ...M.XS3.map(x => g(M.L3(x)))], ['change', ...M.D1L.map(d => sign(d) + Math.abs(d))], ["<i>x</i>² − 4<i>x</i> + 5", ...M.XS3.map(x => g(M.Q3(x)))], ['change', ...M.D1Q.map(d => sign(d) + Math.abs(d))], ["thay đổi của thay đổi", ...M.D2Q.map(d => sign(d) + Math.abs(d))]])}
      <p><b>Tuyến tính</b>: tốc độ thay đổi trung bình bằng nhau trên mọi khoảng, đó là hệ số góc, ${M.D1L[0]}. Các bước đầu vào bằng nhau cho các thay đổi đầu ra bằng nhau.</p>
      <p><b>Bậc hai</b>: trên các khoảng liên tiếp có cùng độ dài, các tốc độ thay đổi trung bình là ${M.D1Q.map(d => g(d)).join(', ')}. Chúng không phải là hằng số, nhưng chúng thay đổi với tốc độ không đổi, ${M.D2Q[0]} mỗi bước. Với ${tex.inline("ax^2 + bx + c")} và bước bằng 1, hằng số đó là 2<i>a</i>.</p>
      <p>Các tốc độ cũng xác định vị trí đỉnh. Chúng âm cho đến <i>x</i> = 2 (hàm nghịch biến) và dương sau đó (đồng biến), nên giá trị nhỏ nhất ở <i>x</i> = 2. Vì các tốc độ tăng, parabol lõm lên; với <i>a</i> &lt; 0 chúng sẽ giảm, và parabol sẽ lõm xuống.</p>`,
    cam: cam('linquad', 18.5, { az: 6, dy: 0.2 }), lit: 'lqQSteps', look: {}, scene: 'linquad',
    fig: "Các bước bằng nhau, hai quy luật",
  },
  {
    kicker: '1.4', title: "Hàm đa thức và tốc độ thay đổi", sub: "điểm đổi chiều, điểm uốn, cực trị toàn cục",
    body: `
      <p class="lede">Một <b>hàm đa thức</b> là ${tex.inline(String.raw`p(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0`)}, với các hệ số thực và <i>a<sub>n</sub></i> ≠ 0. <b>Bậc</b> của nó là <i>n</i>, và <i>a<sub>n</sub></i> là <b>hệ số cao nhất</b>. Một hằng số khác không là đa thức bậc 0.</p>
      <p>Đồ thị là ${tex.inline(String.raw`p(x) = \tfrac{1}{4}x^4 - 2x^2 + 1`)}. Đường thẳng đỏ đi cùng với hệ số góc của đường cong, tức tốc độ thay đổi của nó:</p>
      <ul class="rules">
        <li>một <b>cực đại địa phương</b> là nơi tốc độ thay đổi chuyển từ dương sang âm: (${M.MAX4}, ${g(M.VMAX4)});</li>
        <li>một <b>cực tiểu địa phương</b>, từ âm sang dương: (${g(M.MIN4[0])}, ${g(M.VMIN4)}) và (${M.MIN4[1]}, ${g(M.VMIN4)});</li>
        <li>một <b>điểm uốn</b> là nơi tốc độ thay đổi chuyển từ tăng sang giảm hoặc ngược lại, nên độ lõm đổi chiều: tại <i>x</i> = ±2/√3 ≈ ±${f(M.INF4)}.</li>
      </ul>
      <p>Giá trị thấp nhất mà hàm số từng nhận, ${g(M.VMIN4)}, là <b>giá trị nhỏ nhất toàn cục</b> của nó. Đa thức bậc chẵn luôn có giá trị lớn nhất toàn cục hoặc giá trị nhỏ nhất toàn cục (giá trị nhỏ nhất khi <i>a<sub>n</sub></i> &gt; 0, như ở đây); đa thức bậc lẻ không có cái nào, vì đầu ra của nó chạy ra cả ∞ lẫn −∞.</p>
      <p>Các không điểm của nó là ±(√3 − 1) ≈ ±${f(M.ZEROS4[2])} và ±(√3 + 1) ≈ ±${f(M.ZEROS4[3])}. Giữa hai không điểm thực phân biệt bất kì của một đa thức khác hằng đều có một cực đại hoặc cực tiểu địa phương: ở đây là cực tiểu tại ${g(M.MIN4[0])}, cực đại tại ${M.MAX4}, cực tiểu tại ${M.MIN4[1]}.</p>`,
    cam: cam('polyrate', 15, { az: -6 }), lit: 'p4Tan', look: {}, scene: 'polyrate',
    fig: "Các điểm đổi chiều của một hàm bậc bốn",
  },
  {
    kicker: '1.5', title: "Hàm đa thức và các không điểm phức", sub: "n không điểm cho bậc n, tính cả bội",
    body: `
      <p class="lede">Một đa thức bậc <i>n</i> có đúng <i>n</i> không điểm phức, tính cả bội. Một số có thể là thực, một số thì không.</p>
      <p>Lấy ${tex.inline(String.raw`p(x) = \tfrac{1}{10}(x + 2)^2(x - 1)(x^2 + 1)`)}, bậc 2 + 1 + 2 = ${M.DEG5}. Các không điểm của nó:</p>
      ${rows(['zero', 'multiplicity', "trên đồ thị"], [['−2', '2', "chạm trục <i>x</i>, không cắt"], ['1', '1', "cắt trục <i>x</i>"], ["<i>i</i>, −<i>i</i>", "mỗi loại 1", "không có giao điểm với trục <i>x</i>: không phải số thực"]])}
      <ul class="rules">
        <li><i>a</i> là không điểm của <i>p</i> đúng khi (<i>x</i> − <i>a</i>) là một nhân tử của <i>p</i>(<i>x</i>); khi <i>a</i> là số thực, (<i>a</i>, 0) là một giao điểm với trục <i>x</i>.</li>
        <li>Nếu (<i>x</i> − <i>a</i>) xuất hiện <i>k</i> lần, <i>a</i> có <b>bội</b> <i>k</i>. Tại một không điểm thực có bội chẵn, đồ thị chạm trục rồi quay lại; với bội lẻ thì nó cắt trục.</li>
        <li>Với hệ số thực, các không điểm không thực đi thành <b>cặp liên hợp</b>: nếu <i>a</i> + <i>bi</i> là một không điểm thì <i>a</i> − <i>bi</i> cũng vậy.</li>
      </ul>
      <p>Hình thay nhân tử cuối bằng ${tex.inline("x^2 + q")} và trượt <i>q</i>. Với <i>q</i> &lt; 0, các không điểm ±√(−<i>q</i>) của nó là thực, hai giao điểm đỏ với trục <i>x</i>; chúng gặp nhau tại <i>q</i> = 0 rồi cùng rời khỏi trục thực, lên và xuống dọc trục ảo thành ±<i>i</i>√<i>q</i>. Bậc, và số lượng không điểm, không bao giờ thay đổi.</p>
      <p><b>Hàm chẵn và hàm lẻ.</b> <i>f</i> là <b>hàm chẵn</b> nếu <i>f</i>(−<i>x</i>) = <i>f</i>(<i>x</i>) với mọi <i>x</i> (đối xứng qua trục <i>y</i>), như ${tex.inline(String.raw`\tfrac{1}{4}x^4 - 2x^2 + 1`)} của 1.4; là <b>hàm lẻ</b> nếu <i>f</i>(−<i>x</i>) = −<i>f</i>(<i>x</i>) (đối xứng qua gốc tọa độ), như ${tex.inline("x^3 - 3x")} của 1.1. Một đa thức chỉ có lũy thừa chẵn là hàm chẵn; chỉ có lũy thừa lẻ là hàm lẻ.</p>`,
    cam: cam('complex', 20, { az: 6, dx: 0.3 }), lit: 'cxPair', look: {}, scene: 'complex',
    fig: "Các không điểm thực và một cặp liên hợp",
  },
  {
    kicker: '1.6', title: "Hàm đa thức và hành vi ở hai đầu", sub: "ở rất xa, chỉ có số hạng cao nhất là quan trọng",
    body: `
      <p class="lede"><b>Hành vi ở hai đầu</b> của một hàm số là điều mà đầu ra của nó làm khi <i>x</i> → ∞ và <i>x</i> → −∞. Với đa thức, nó chỉ do số hạng cao nhất quyết định.</p>
      <p>Đường cong đỏ là ${tex.inline('p(x) = -x^3 + 3x^2 + x - 3 = -(x + 1)(x - 1)(x - 3)')}. Cửa sổ chứa nó phóng to gấp ${M.ZOOM6} lần kích thước rồi thu lại: hãy nhìn các con số trên các trục. Khi thu nhỏ, các không điểm dồn vào gốc tọa độ, các nhấp nhô biến mất, và đường cong nằm sát số hạng cao nhất ${tex.inline('-x^3')} (xanh lam). Tại <i>x</i> = ${X6 * M.ZOOM6}, <i>p</i>(<i>x</i>) bằng ${f(M.p6(X6 * M.ZOOM6) / M.lead6(X6 * M.ZOOM6), 3)} lần −<i>x</i>³.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to\infty} p(x) &= -\infty \\ \lim_{x\to -\infty} p(x) &= \infty \end{aligned}`)}</div>
      ${rows(['', "<i>a<sub>n</sub></i> &gt; 0", "<i>a<sub>n</sub></i> &lt; 0"], [["<i>n</i> chẵn", "lên ở cả hai đầu", "xuống ở cả hai đầu"], ["<i>n</i> lẻ", "xuống ở bên trái, lên ở bên phải", "lên ở bên trái, xuống ở bên phải"]])}
      <p>Lí do: ${tex.inline(String.raw`p(x) = -x^3\left(1 - \tfrac{3}{x} - \tfrac{1}{x^2} + \tfrac{3}{x^3}\right)`)}, và mọi số hạng trong ngoặc sau số 1 đều co về 0 khi |<i>x</i>| lớn dần. Đọc kí hiệu giới hạn là “khi <i>x</i> tăng không giới hạn thì <i>p</i>(<i>x</i>) giảm không giới hạn”.</p>`,
    cam: cam('endpoly', 14.5, { az: -6 }), lit: 'endP', look: {}, scene: 'endpoly',
    fig: "Thu nhỏ đến số hạng cao nhất",
  },
  {
    kicker: '1.7', title: "Hàm hữu tỉ và hành vi ở hai đầu", sub: "tỉ số của các số hạng cao nhất",
    body: `
      <p class="lede">Một <b>hàm hữu tỉ</b> là thương của hai đa thức, ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} với <i>q</i> không phải đa thức không. Ở rất xa, mỗi đa thức hành xử như số hạng cao nhất của nó, nên <i>r</i> hành xử như thương của hai số hạng ấy.</p>
      ${rows(['degrees', "tiệm cận ngang", "ở rất xa"], [["tử &lt; mẫu", "<i>y</i> = 0", "3<i>x</i>/(<i>x</i>² + 1) ≈ 3/<i>x</i> → 0"], ["tử = mẫu", "<i>y</i> = tỉ số các hệ số cao nhất", "(2<i>x</i>² − 1)/(<i>x</i>² + 2) ≈ 2<i>x</i>²/<i>x</i>² = 2"], ["tử &gt; mẫu", "không có; hành xử như một đa thức", "(<i>x</i>² + <i>x</i> + 1)/(<i>x</i> − 1) ≈ <i>x</i>²/<i>x</i> = <i>x</i>"]])}
      <p>Trong mỗi tờ, các điểm đỏ và xanh lam chạy ra phía −∞ và ∞, rồi ổn định dọc theo đường nét đứt màu đỏ. Khi hai bậc bằng nhau, ${tex.inline(String.raw`r(100) = ${g(M.r7b(100), 4)}`)}: gần 2, nhưng từ phía dưới không bao giờ chạm tới.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to\pm\infty} \frac{2x^2 - 1}{x^2 + 2} = 2`)}</div>
      <p>Khi bậc của tử đúng bằng bậc của mẫu cộng một, đồ thị tiến tới một <b>tiệm cận xiên</b>, một đường thẳng <i>y</i> = <i>mx</i> + <i>b</i> tìm được bằng phép chia (1.11). Ở đây nó là <i>y</i> = <i>x</i> + ${M.SLANT7[1]}. Đồ thị có thể cắt một tiệm cận ngang hoặc tiệm cận xiên; tiệm cận chỉ mô tả hai đầu.</p>`,
    cam: cam('endrat', 19.5, { az: 6, dy: 0.1 }), lit: 'erEq', look: {}, scene: 'endrat',
    fig: "Ba trường hợp về bậc",
  },
  {
    kicker: '1.8', title: "Hàm hữu tỉ và các không điểm", sub: "nơi tử bằng không còn mẫu thì không",
    body: `
      <p class="lede">Các không điểm thực của ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} là các không điểm thực của tử số <i>p</i> nằm trong tập xác định của <i>r</i>: những đầu vào mà <i>p</i> bằng 0 còn <i>q</i> thì không.</p>
      <p>Với ${tex.inline(String.raw`r(x) = \dfrac{(x + 2)(x - 1)}{(x + 1)(x - 3)}`)}, các không điểm là ${M.ZEROS8.map(z => g(z)).join(' and ')}. Các đầu vào ${M.VA8.map(z => g(z)).join(' and ')} không thuộc tập xác định: ở đó mẫu bằng 0, và đồ thị có các tiệm cận đứng (1.9).</p>
      <p>Đầu ra chỉ có thể đổi dấu tại một không điểm hoặc nơi <i>r</i> không xác định. Vì vậy bốn đầu vào đó cắt trục số thành các khoảng, và một đầu vào thử trong mỗi khoảng cho dấu trên cả khoảng:</p>
      ${rows(['interval', "<i>x</i> &lt; −2", "−2 &lt; <i>x</i> &lt; −1", "−1 &lt; <i>x</i> &lt; 1", "1 &lt; <i>x</i> &lt; 3", "<i>x</i> &gt; 3"], [["<i>x</i> thử", ...M.TEST8.map(x => g(x))], ["<i>r</i>(<i>x</i>)", ...M.TEST8.map(x => g(M.r8(x), 2))], ['sign', ...M.TEST8.map(x => sign(M.r8(x)))]])}
      <p>Điều đó giải được các bất phương trình. ${tex.inline(String.raw`r(x) \ge 0`)} ở nơi đồ thị nằm trên hoặc chạm trục, màu đỏ: <i>x</i> ≤ −2, hoặc −1 &lt; <i>x</i> ≤ 1, hoặc <i>x</i> &gt; 3. Các không điểm được tính (ở đó <i>r</i> = 0); các tiệm cận thì không bao giờ.</p>
      <p>Một không điểm của tử cũng là không điểm của mẫu thì không phải là không điểm của <i>r</i>. Đó là một lỗ thủng hoặc một tiệm cận (1.10).</p>`,
    cam: cam('ratzero', 16, { az: -6 }), lit: 'r8Zeros', look: {}, scene: 'ratzero',
    fig: "Các không điểm và bảng xét dấu",
  },
  {
    kicker: '1.9', title: "Hàm hữu tỉ và tiệm cận đứng", sub: "nơi mẫu bằng không, và vẫn bằng không",
    body: `
      <p class="lede">Nếu <i>a</i> là không điểm thực của mẫu mà không phải của tử, hoặc là không điểm của mẫu với bội lớn hơn, thì đường thẳng <i>x</i> = <i>a</i> là một <b>tiệm cận đứng</b> của <i>r</i>. Gần đó, các đầu ra tăng không giới hạn.</p>
      <p>Với ${tex.inline(String.raw`r(x) = \dfrac{4}{(x + 1)(x - 2)^2}`)}, mẫu bằng 0 tại ${M.VA9.map(z => g(z)).join(' and ')}, còn tử thì không bao giờ:</p>
      ${rows(["<i>x</i>", '−1.01', '−0.99', '1.99', '2.01'], [["<i>r</i>(<i>x</i>)", ...[-1.01, -0.99, 1.99, 2.01].map(x => g(M.r9(x), 0))]])}
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to -1^-} r(x) &= -\infty \\ \lim_{x\to -1^+} r(x) &= \infty \\ \lim_{x\to 2^\pm} r(x) &= \infty \end{aligned}`)}</div>
      <p>Dấu ở mỗi phía đến từ các nhân tử. Gần <i>x</i> = −1, nhân tử <i>x</i> + 1 đổi dấu, nên hai phía đi theo hai hướng ngược nhau. Gần <i>x</i> = 2, nhân tử bị bình phương, dương ở cả hai phía, nên cả hai phía đều đi lên. Bội lẻ: hai hướng ngược nhau; bội chẵn: cùng một hướng.</p>
      <p>${tex.inline(String.raw`\lim_{x\to a^+}`)} nghĩa là <i>x</i> tiến tới <i>a</i> từ bên phải, qua các giá trị lớn hơn <i>a</i>; ${tex.inline(String.raw`\lim_{x\to a^-}`)}, từ bên trái.</p>`,
    cam: cam('vasym', 15, { az: 8 }), lit: 'vaEven', look: {}, scene: 'vasym',
    fig: "Tiệm cận bội lẻ và bội chẵn",
  },
  {
    kicker: '1.10', title: "Hàm hữu tỉ và lỗ thủng", sub: "một nhân tử bị triệt tiêu",
    body: `
      <p class="lede">Nếu <i>a</i> là không điểm của cả tử và mẫu, với bội trong tử ít nhất bằng bội trong mẫu, thì đồ thị có một <b>lỗ thủng</b> tại <i>x</i> = <i>a</i>: một điểm duy nhất bị thiếu.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} r(x) &= \frac{x^2 + x - 6}{x^2 - x - 2} \\ &= \frac{(x - 2)(x + 3)}{(x - 2)(x + 1)} \\ &= \frac{x + 3}{x + 1}, \quad x \ne 2 \end{aligned}`)}</div>
      <p>Nhân tử <i>x</i> − 2 triệt tiêu, một lần ở tử và một lần ở mẫu, nên <i>x</i> = ${M.HOLE10[0]} là một lỗ thủng. Độ cao của nó là giá trị mà dạng rút gọn cho tại đó, cũng là giới hạn mà hai phía tiến tới:</p>
      <div class="eq">${tex(String.raw`\lim_{x\to 2} r(x) = \frac{2 + 3}{2 + 1} = \frac{5}{3}`)}</div>
      <p>Nhân tử <i>x</i> + 1 không triệt tiêu, nên <i>x</i> = ${M.VA10} là tiệm cận đứng; <i>x</i> + 3 còn lại ở tử, nên <i>x</i> = ${M.ZERO10} là không điểm duy nhất. Lưu ý rằng 2 không phải là không điểm, dù nó làm tử bằng 0.</p>
      <p>Nếu bội ở mẫu cao hơn, sau khi triệt tiêu vẫn còn một nhân tử ở mẫu, và kết quả là một tiệm cận chứ không phải lỗ thủng: ${tex.inline(String.raw`\dfrac{x - 2}{(x - 2)^2} = \dfrac{1}{x - 2}`)} có tiệm cận đứng tại <i>x</i> = 2.</p>`,
    cam: cam('holes', 15.5, { az: -8 }), lit: 'hlHole', look: {}, scene: 'holes',
    fig: "Một lỗ thủng tại (2, 5/3)",
  },
  {
    kicker: '1.11', title: "Các cách biểu diễn tương đương của biểu thức đa thức và biểu thức hữu tỉ", sub: "dạng nhân tử, dạng chuẩn, dạng chia, dạng khai triển",
    body: `
      <p class="lede">Cùng một hàm số có thể viết theo nhiều cách. Mỗi dạng cho thấy điều mà các dạng khác che giấu.</p>
      <ul class="rules">
        <li><b>Dạng chuẩn</b> ${tex.inline("x^3 - 2x^2 - 5x + 6")} cho thấy số hạng cao nhất (hành vi ở hai đầu) và giao điểm với trục <i>y</i>, 6.</li>
        <li><b>Dạng nhân tử</b> ${tex.inline("(x + 2)(x - 1)(x - 3)")} cho thấy các không điểm, và trong hàm hữu tỉ còn cho thấy các tiệm cận và lỗ thủng.</li>
      </ul>
      <p><b>Phép chia đa thức</b> viết lại một hàm hữu tỉ thành một đa thức cộng một phân thức phần dư. Chia ${tex.inline("x^2 + x + 1")} cho ${tex.inline("x - 1")}: <i>x</i>(<i>x</i> − 1) lấy đi <i>x</i>² − <i>x</i>, còn lại 2<i>x</i> + 1; 2(<i>x</i> − 1) lấy đi 2<i>x</i> − 2, còn lại ${M.REM11}.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + x + 1 = (x - 1)(x + ${M.Q11[1]}) + ${M.REM11} \\ \frac{x^2 + x + 1}{x - 1} = x + ${M.Q11[1]} + \frac{${M.REM11}}{x - 1} \end{gathered}`)}</div>
      <p>Khi |<i>x</i>| lớn dần, số hạng phần dư (khoảng hở xanh lam) co về 0, nên thương <i>y</i> = <i>x</i> + ${M.Q11[1]} là tiệm cận xiên. Tổng quát, nếu <i>p</i> = <i>q</i>·<i>s</i> + <i>t</i>, thì <i>p</i>/<i>q</i> = <i>s</i> + <i>t</i>/<i>q</i>. Phần dư bằng 0 nghĩa là số chia là một nhân tử.</p>
      <p><b>Định lí nhị thức</b> khai triển ${tex.inline("(a + b)^n")} với các số ở hàng <i>n</i> của tam giác Pascal, mỗi số là tổng của hai số ngay trên nó:</p>
      <div class="eq">${tex(String.raw`(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`)}</div>
      <p>Hàng ${M.BIN11} là ${M.PASCAL[M.BIN11].join(', ')}, nên ${tex.inline(String.raw`(x + ${M.B11})^${M.BIN11} = x^3 + 3x^2(${M.B11}) + 3x(${M.B11})^2 + ${M.B11}^3 = x^3 + ${M.binTerms(M.BIN11, M.B11)[1]}x^2 + ${M.binTerms(M.BIN11, M.B11)[2]}x + ${M.binTerms(M.BIN11, M.B11)[3]}`)}.</p>`,
    cam: cam('equiv', 21, { az: 6, dx: 0.1 }), lit: 'eqGap', look: {}, scene: 'equiv',
    fig: "Phép chia, và tam giác Pascal",
  },
  {
    kicker: '1.12', title: "Các phép biến đổi của hàm số", sub: "tịnh tiến, giãn và đối xứng",
    body: `
      <p class="lede">Có thể xây dựng một hàm mới từ hàm gốc <i>f</i> bằng cách tịnh tiến và giãn đồ thị của nó. Đồ thị đỏ là ${tex.inline(String.raw`g(x) = a\,f\big(b(x - h)\big) + k`)}, xây từ ${tex.inline("f(x) = x^3 - 3x")} màu xám trên [−2, 2]; hình thay đổi <i>h</i>, <i>k</i>, <i>a</i> và <i>b</i> lần lượt từng cái một.</p>
      ${rows(['form', "đồ thị của <i>f</i> là"], [["<i>f</i>(<i>x</i>) + <i>k</i>", "tịnh tiến theo phương thẳng đứng <i>k</i> đơn vị (lên nếu <i>k</i> &gt; 0)"], ["<i>f</i>(<i>x</i> − <i>h</i>)", "tịnh tiến theo phương ngang <i>h</i> đơn vị (sang phải nếu <i>h</i> &gt; 0); <i>f</i>(<i>x</i> + <i>h</i>) dịch nó sang trái"], ["<i>a</i>·<i>f</i>(<i>x</i>)", "giãn theo phương thẳng đứng với hệ số |<i>a</i>|; đối xứng qua trục <i>x</i> nếu <i>a</i> &lt; 0"], ["<i>f</i>(<i>bx</i>)", "giãn theo phương ngang với hệ số 1/|<i>b</i>|; đối xứng qua trục <i>y</i> nếu <i>b</i> &lt; 0"]])}
      <p>Thay đổi cộng thì tịnh tiến; thay đổi nhân thì giãn. Thay đổi bên ngoài <i>f</i> tác động lên đầu ra và làm đúng như nó nói; thay đổi bên trong tác động lên đầu vào và làm ngược lại: <i>x</i> − ${FIN.h} dịch sang phải, và <i>b</i> = ${FIN.b} ép đồ thị còn một nửa chiều rộng.</p>
      <p>Tập xác định và tập giá trị di chuyển cùng đồ thị. Ở cuối phần chạy của hình, <i>h</i> = ${FIN.h}, <i>k</i> = ${FIN.k}, <i>a</i> = ${FIN.a}, <i>b</i> = ${FIN.b}:</p>
      <div class="eq">${tex(String.raw`g(x) = ${FIN.a}\,f\big(${FIN.b}(x - ${FIN.h})\big) + ${FIN.k}`)}</div>
      <p>Tập xác định [−2, 2] bị ép theo 1/${FIN.b} và dịch ${FIN.h}: [${g(DOMF[0])}, ${g(DOMF[1])}]. Tập giá trị [−2, 2] bị giãn theo ${FIN.a} và dịch lên ${FIN.k}: [${g(RANF[0])}, ${g(RANF[1])}]. Các thanh xanh lam trên các trục cho thấy cả hai.</p>`,
    cam: cam('transform', 15, { az: -6, dy: 0.2 }), lit: 'tfLive', look: {}, scene: 'transform',
    fig: "g(x) = a·f(b(x − h)) + k",
  },
  {
    kicker: '1.13', title: "Chọn mô hình hàm số và nêu rõ các giả định", sub: "loại hàm nào phù hợp, và trên tập xác định nào",
    body: `
      <p class="lede">Để mô hình hóa dữ liệu, hãy chọn loại hàm số có quy luật thay đổi khớp với dữ liệu, rồi nêu các giả định và tập xác định mà mô hình có ý nghĩa.</p>
      <p>Một quả bóng được ném lên; độ cao của nó được đo mỗi giây (dữ liệu giả định):</p>
      ${rows(["<i>t</i> (s)", ...M.T13.map(String)], [["<i>h</i> (m)", ...M.H13.map(h => g(h))], ['change', ...M.D1_13.map(d => g(d))], ["thay đổi của thay đổi", ...M.D2_13.map(d => g(d))]])}
      <p>Các hiệu bậc nhất không phải hằng số, nên mô hình tuyến tính là sai: đường nét đứt qua hai điểm đầu dự đoán ${g(M.lin13(4))} m tại <i>t</i> = 4 trong khi giá trị đo được là ${g(M.H13[4])} m. Các hiệu bậc hai là hằng số, ${g(M.D2_13[0])}, nên một hàm bậc hai khớp chính xác:</p>
      <div class="eq">${tex(String.raw`h(t) = -5t^2 + 20t + 1`)}</div>
      <ul class="rules">
        <li><b>tuyến tính</b>: tốc độ thay đổi gần như không đổi;</li>
        <li><b>bậc hai</b>: các tốc độ thay đổi với tốc độ gần như không đổi, hoặc dữ liệu tăng rồi giảm đối xứng quanh một giá trị cực trị;</li>
        <li><b>bậc ba</b> hoặc cao hơn: nhiều chỗ đổi chiều hơn, hoặc các tốc độ mà chính tốc độ của chúng cũng thay đổi;</li>
        <li><b>hàm từng khúc</b>: các quy luật khác nhau trên các đoạn đầu vào khác nhau;</li>
        <li><b>hữu tỉ</b>: các đại lượng tỉ lệ nghịch, hoặc tiến dần về một giá trị.</li>
      </ul>
      <p><b>Các giả định.</b> Mô hình này bỏ qua lực cản không khí và chỉ đúng khi quả bóng còn ở trên không: từ lúc ném đến khi <i>h</i>(<i>t</i>) = 0, 0 ≤ <i>t</i> ≤ ${f(M.LAND13)}. Ngoài tập xác định đó, các đầu ra của nó (độ cao âm) không có ý nghĩa gì.</p>`,
    cam: cam('select', 14.5, { az: 6 }), lit: 'selModel', look: {}, scene: 'select',
    fig: "Một đường thẳng không khớp, một parabol khớp",
  },
  {
    kicker: '1.14', title: "Xây dựng và áp dụng mô hình hàm số", sub: "từ một tình huống đến một hàm số, và ngược lại",
    body: `
      <p class="lede">Xây dựng một mô hình nghĩa là gọi tên đầu vào, viết đầu ra theo nó từ hình học hoặc các quy tắc của tình huống, và tìm tập xác định mà tình huống cho phép. Sau đó mô hình trả lời được các câu hỏi.</p>
      <p>Cắt một hình vuông <i>x</i> × <i>x</i> ở mỗi góc của tấm bìa ${M.L14} × ${M.W14} inch rồi gấp các cạnh lên. Chiếc hộp cao <i>x</i>, dài ${M.L14} − 2<i>x</i> và rộng ${M.W14} − 2<i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} V(x) = x(${M.L14} - 2x)(${M.W14} - 2x) \\ ${M.DOM14[0]} < x < ${M.DOM14[1]} \end{gathered}`)}</div>
      <p>Tập xác định đến từ tình huống: một nhát cắt phải có kích thước dương, và cạnh ${M.W14} inch hết tại <i>x</i> = ${M.DOM14[1]}. Hành vi còn lại của hàm bậc ba (thể tích âm ở bên ngoài) nằm ngoài mô hình.</p>
      <ul class="rules">
        <li><b>Hộp lớn nhất</b>: từ đồ thị (hoặc máy tính), giá trị lớn nhất đạt tại <i>x</i> ≈ ${f(M.XMAX14)} in, <i>V</i> ≈ ${f(M.VMAX14, 1)} in³.</li>
        <li><b>Một chiếc hộp ${M.GOAL14} in³</b>: giải <i>V</i>(<i>x</i>) = ${M.GOAL14}. Một nghiệm chính xác, <i>x</i> = ${g(M.SOL14[0])}: ${g(M.SOL14[0])} · ${M.L14 - 2 * M.SOL14[0]} · ${M.W14 - 2 * M.SOL14[0]} = ${M.GOAL14}. Nghiệm còn lại là <i>x</i> ≈ ${f(M.SOL14[1])}.</li>
      </ul>
      <p>Các mô hình khác được xây dựng theo cách tương tự. Một đa thức bậc <i>n</i> có thể khớp qua <i>n</i> + 1 điểm có đầu vào phân biệt; một mô hình hữu tỉ phù hợp với một tỉ số, như chi phí trung bình ${tex.inline(String.raw`C(n) = \dfrac{500 + 3n}{n}`)} đô la mỗi sản phẩm, có tiệm cận ngang là 3, chính là chi phí mỗi sản phẩm khi khoản cố định $500 được chia mỏng ra. Luôn ghi đáp án theo đơn vị của tình huống, và kiểm tra chúng với các giới hạn của nó.</p>`,
    cam: cam('model', 18.5, { az: -6, dx: 0.5 }), lit: 'mdBox', look: {}, scene: 'model',
    fig: "Một chiếc hộp hở và thể tích của nó",
  },
];

const r = (x, n = 3) => g(x, n);
const sw = s => s.c;
export const PLATES = {
  // opener
  cubic0: { text: "Một đa thức bậc 3: ba nhân tử bậc nhất, nên có ba không điểm. Nó tăng đến một cực đại địa phương, giảm đến một cực tiểu địa phương, rồi tăng mãi.", facts: () => [['p(0)', r(M.p0(0))], ['degree', '3']] },
  zeros0: { text: "Mỗi nhân tử x − a tạo một không điểm tại x = a. Đồ thị cắt trục x tại mỗi điểm đó, vì mỗi không điểm có bội 1.", facts: () => M.ZEROS0.map(z => [`p(${g(z)})`, '0']) },
  sec0: { text: "Đường thẳng đi qua đường cong tại hai đầu của một khoảng. Hệ số góc của nó, độ thay đổi của đầu ra chia cho độ thay đổi của đầu vào, là tốc độ thay đổi trung bình ở đó.", facts: s => { const a = M.sec0(sw(s)), b = a + M.W0; return [['interval', `[${r(a, 2)}, ${r(b, 2)}]`], ['slope', r(M.aroc(M.p0, a, b), 2)]]; } },
  // 1.1
  tdUp: { text: "Nơi f đồng biến: đầu vào lớn hơn luôn cho đầu ra lớn hơn.", facts: () => [['increasing', `x < ${M.TURN1[0]}, x > ${M.TURN1[1]}`]] },
  tdDown: { text: "Nơi f nghịch biến: từ (−1, 2) xuống (1, −2), đầu vào lớn hơn cho đầu ra nhỏ hơn.", facts: () => [['decreasing', `${M.TURN1[0]} < x < ${M.TURN1[1]}`]] },
  tdPt: { text: "Một đầu vào và đầu ra của nó. Khi đầu vào di chuyển sang phải, hãy xem đầu ra tăng hay giảm.", facts: s => { const x = M.pt1(sw(s)); return [['x', r(x, 2)], ['f(x)', r(M.f1(x), 2)]]; } },
  // 1.2
  rtCurve: { text: "f(x) = x²/2. Tốc độ thay đổi của nó tại mọi x chính là x, nên càng sang phải càng dốc.", facts: () => [[`f(${M.A2})`, r(M.f2(M.A2))]] },
  rtPoint: { text: "Điểm mà ta cần tốc độ thay đổi. Một điểm đơn lẻ không cho thấy thay đổi nào; các điểm lân cận thì có.", facts: () => [['point', `(${M.A2}, ${r(M.f2(M.A2))})`]] },
  rtSec: { text: "Các cát tuyến trên [2 − h, 2] và [2, 2 + h]. Hệ số góc bên trái nhỏ hơn tốc độ tại 2 một chút, bên phải lớn hơn một chút; cả hai tiến sát vào khi h nhỏ dần.", facts: s => { const h = M.h2(sw(s)); return [['h', r(h)], ["hệ số góc bên trái", r(M.aroc(M.f2, M.A2 - h, M.A2))], ["hệ số góc bên phải", r(M.aroc(M.f2, M.A2, M.A2 + h))]]; } },
  rtTan: { text: "Tiếp tuyến tại (2, 2), y = 2x − 2. Hệ số góc của nó là tốc độ thay đổi tại x = 2.", facts: () => [['slope', `${M.RATE2}`]] },
  // 1.3
  lqLine: { text: "y = 2x + 1. Đồ thị của nó là một đường thẳng: cùng một tốc độ thay đổi, 2, ở mọi nơi.", facts: () => [['slope', `${M.D1L[0]}`]] },
  lqQuad: { text: "y = x² − 4x + 5 = (x − 2)² + 1. Đỉnh (2, 1) của nó là nơi các thay đổi chuyển từ âm sang dương.", facts: () => [['vertex', '(2, 1)']] },
  lqLSteps: { text: "Mỗi đoạn ngang màu xám bằng 1; mỗi độ tăng màu đỏ là độ thay đổi của đầu ra. Trên một đường thẳng chúng đều bằng nhau.", facts: () => [['changes', M.D1L.join(', ')]] },
  lqQSteps: { text: "Trên parabol, các độ tăng lớn dần cùng một lượng sau mỗi bước: các hiệu bậc hai là hằng số.", facts: () => [['changes', M.D1Q.map(d => g(d)).join(', ')], ["thay đổi của thay đổi", `${M.D2Q[0]}`]] },
  // 1.4
  p4Curve: { text: "x⁴/4 − 2x² + 1, một hàm chẵn bậc 4. Hai đầu của nó đều đi lên, nên nó có giá trị nhỏ nhất toàn cục nhưng không có giá trị lớn nhất toàn cục.", facts: () => [['degree', '4'], ["hệ số cao nhất", '1/4']] },
  p4Ext: { text: "Các điểm đổi chiều. Tại mỗi điểm, tốc độ thay đổi đổi dấu: từ dương sang âm ở cực đại, từ âm sang dương ở các cực tiểu.", facts: () => [["cực đại địa phương", `(${M.MAX4}, ${g(M.VMAX4)})`], ["nhỏ nhất toàn cục", `(±2, ${g(M.VMIN4)})`]] },
  p4Inf: { text: "Các điểm uốn. Tốc độ thay đổi thôi giảm và bắt đầu tăng (hoặc ngược lại), nên đồ thị chuyển từ lõm xuống sang lõm lên.", facts: () => [['x', `±${r(M.INF4)}`], ['y', r(M.p4(M.INF4))]] },
  p4Tan: { text: "Hệ số góc tại điểm đang chuyển động: dương nơi p tăng, âm nơi p giảm, bằng 0 tại mỗi điểm đổi chiều.", facts: s => { const x = M.x4(sw(s)); return [['x', r(x, 2)], ["tốc độ thay đổi", r(M.r4(x), 2)]]; } },
  // 1.5
  cxCurve: { text: "Đa thức bậc 5 với nhân tử cuối x² + q. Tại q = 1 nó là ví dụ của trang; đồ thị của nó chạm trục tại −2 và cắt tại 1.", facts: s => [['q', r(M.q5(sw(s)), 2)], ['degree', `${M.DEG5}`]] },
  cxReal: { text: "Các không điểm không bao giờ dời chỗ: −2, từ nhân tử bình phương (chạm), và 1 (cắt). Chúng cũng nằm trên trục thực của mặt phẳng phức.", facts: () => M.REAL5.map(([z, k]) => [`x = ${g(z)}`, `multiplicity ${k}`]) },
  cxPair: { text: "Các không điểm của x² + q. Với q < 0 chúng là số thực và đồ thị cắt trục tại đó; với q > 0 chúng là một cặp liên hợp, ±i√q, và đồ thị không bao giờ chạm tới chúng.", facts: s => { const q = M.q5(sw(s)), { real, v } = M.pair5(q); return [['q', r(q, 2)], ['zeros', real ? `±${r(v, 2)}` : `±${r(v, 2)}i`]]; } },
  // 1.6
  endLead: { text: "Số hạng cao nhất −x³. Thu nhỏ theo s biến −x³ thành −(sx)³/s³ = −x³: nó trông giống nhau ở mọi tỉ lệ.", facts: () => [["x → ∞", '−∞'], ["x → −∞", '∞']] },
  endP: { text: "Đa thức ở mức thu phóng hiện tại. Các số hạng thấp hơn tăng chậm hơn x³, nên khi thu đủ xa chúng biến mất vào số hạng cao nhất.", facts: s => { const z = M.zoom6(sw(s)); return [['window', `|x| ≤ ${r(X6 * z, 1)}`], ["p(x)/(−x³) ở mép", r(M.p6(X6 * z) / M.lead6(X6 * z), 3)]]; } },
  // 1.7
  erLow: { text: "3x/(x² + 1): mẫu tăng nhanh hơn tử, nên các đầu ra co về 0 ở cả hai đầu.", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7a(x))]]; } },
  erEq: { text: "(2x² − 1)/(x² + 2): tử và mẫu tăng cùng tốc độ, nên các đầu ra tiến tới tỉ số các hệ số cao nhất, 2.", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7b(x))]]; } },
  erSlant: { text: "(x² + x + 1)/(x − 1): tử có bậc cao hơn một, nên đồ thị đi theo đường thẳng y = x + 2. Nó cũng có tiệm cận đứng tại x = 1.", facts: s => { const x = M.far7(sw(s)); return [['r(x) − (x + 2)', r(M.r7c(x) - M.slant11(x))]]; } },
  // 1.8
  r8Sign: { text: "Màu đỏ nơi đồ thị nằm trên trục x, màu xanh lam nơi nó nằm dưới. Màu chỉ đổi tại một không điểm hoặc một tiệm cận.", facts: () => [["r(x) ≥ 0", "x ≤ −2, −1 < x ≤ 1, x > 3"]] },
  r8Curve: { text: "Hàm hữu tỉ. Khi phân tích thành nhân tử, có thể đọc trực tiếp các không điểm và tiệm cận của nó.", facts: () => [['zeros', M.ZEROS8.map(z => g(z)).join(', ')], ["không thuộc tập xác định", M.VA8.map(z => g(z)).join(', ')]] },
  r8VA: { text: "x = −1 và x = 3 làm mẫu bằng 0 mà tử thì không: các tiệm cận đứng. Hai bậc bằng nhau cho tiệm cận ngang y = 1.", facts: () => [['vertical', "x = −1, x = 3"], ['horizontal', `y = ${M.HA8}`]] },
  r8Zeros: { text: "Các không điểm, nơi tử bằng 0 còn mẫu thì không. Mỗi không điểm có bội 1, nên đồ thị cắt trục tại đó.", facts: () => M.ZEROS8.map(z => [`r(${g(z)})`, '0']) },
  r8Probe: { text: "Một đầu vào thử quét dọc theo. Đầu ra của nó có dấu của cả khoảng mà nó đang ở.", facts: s => { const x = M.x8(sw(s)), y = M.r8(x); return [['x', r(x, 2)], ['r(x)', Number.isFinite(y) ? r(y, 2) : 'undefined']]; } },
  // 1.9
  vaCurve: { text: "4/((x + 1)(x − 2)²): không bao giờ bằng 0, vì tử là 4; nó tiến về 0 ở cả hai đầu.", facts: () => [['r(0)', r(M.r9(0))], ['r(3)', r(M.r9(3))]] },
  vaOdd: { text: "x + 1 đổi dấu tại −1, nên các đầu ra lao xuống −∞ ở bên trái và leo lên ∞ ở bên phải.", facts: s => { const h = M.h9(sw(s)); return [['r(−1 − h)', r(M.r9(-1 - h), 1)], ['r(−1 + h)', r(M.r9(-1 + h), 1)]]; } },
  vaEven: { text: "(x − 2)² dương ở cả hai phía của 2, nên các đầu ra leo lên ∞ ở cả hai phía.", facts: s => { const h = M.h9(sw(s)); return [['r(2 − h)', r(M.r9(2 - h), 1)], ['r(2 + h)', r(M.r9(2 + h), 1)]]; } },
  // 1.10
  hlCurve: { text: "Cùng đồ thị với (x + 3)/(x + 1), bị lấy đi một điểm tại x = 2.", facts: () => [['simplified', "(x + 3)/(x + 1)"]] },
  hlHole: { text: "x − 2 là nhân tử của cả tử và mẫu, mỗi bên một lần, nên nó triệt tiêu. Điểm (2, 5/3) bị thiếu: r(2) không xác định, nhưng giới hạn tại đó là 5/3.", facts: () => [['r(2)', 'undefined'], ['limit', r(M.HOLE10[1])]] },
  hlVA: { text: "x + 1 không triệt tiêu: tiệm cận đứng tại x = −1. Hai bậc bằng nhau: tiệm cận ngang tại y = 1.", facts: () => [['vertical', `x = ${M.VA10}`], ['horizontal', `y = ${M.HA10}`]] },
  hlZero: { text: "Không điểm duy nhất, −3, từ nhân tử x + 3 còn lại ở tử.", facts: () => [[`r(${M.ZERO10})`, '0']] },
  hlPts: { text: "Các điểm tiến sát x = 2 từ mỗi phía. Cả hai độ cao tiến về 5/3, độ cao của lỗ thủng.", facts: s => { const h = M.h10(sw(s)); return [['left', r(M.r10(2 - h))], ['right', r(M.r10(2 + h))]]; } },
  // 1.11
  eqCurve: { text: "Hàm hữu tỉ, và dạng đã chia của nó: x + 2 cộng một phân thức phần dư mờ dần ở hai đầu.", facts: () => [['quotient', "x + 2"], ['remainder', `${M.REM11}`]] },
  eqSlant: { text: "Thương y = x + 2. Ở xa x = 1, đồ thị chạy song song với nó: tiệm cận xiên.", facts: () => [['slope', `${M.Q11[0]}`], ['intercept', `${M.Q11[1]}`]] },
  eqGap: { text: "Khoảng hở giữa đường cong và đường thẳng tại x đang chuyển động: chính là số hạng phần dư 3/(x − 1), co lại khi x tăng.", facts: s => { const x = M.x11(sw(s)); return [['x', r(x, 2)], ["3/(x − 1)", r(M.REM11 / (x - M.D11))]]; } },
  pascal: { text: "Mỗi số là tổng của hai số ngay trên nó. Hàng n cho các hệ số của (a + b)ⁿ; hàng 3, màu đỏ, cho (x + 2)³.", facts: () => [["hàng 3", M.PASCAL[3].join(' ')], ["hàng 4", M.PASCAL[4].join(' ')]] },
  // 1.12
  tfParent: { text: "Hàm gốc x³ − 3x, giữ trong [−2, 2]. Trên tập xác định đó, tập giá trị của nó là [−2, 2].", facts: () => [['domain', '[−2, 2]'], ['range', '[−2, 2]']] },
  tfLive: { text: "g(x) = a·f(b(x − h)) + k. Phần chạy thay đổi h (sang phải), k (lên), a (cao hơn), b (hẹp hơn), rồi đặt chúng về lại.", facts: s => { const p = M.tf12(sw(s)); return [['h', r(p.h, 2)], ['k', r(p.k, 2)], ['a', r(p.a, 2)], ['b', r(p.b, 2)]]; } },
  tfSpans: { text: "Tập xác định của g dọc theo trục x và tập giá trị của nó dọc theo trục y. h và b làm di chuyển tập xác định; k và a làm di chuyển tập giá trị.", facts: s => { const p = M.tf12(sw(s)), d = M.dom12(p), q = M.range12(p); return [['domain', `[${r(d[0], 2)}, ${r(d[1], 2)}]`], ['range', `[${r(q[0], 2)}, ${r(q[1], 2)}]`]]; } },
  // 1.13
  selLine: { text: "h = 15t + 1, qua hai điểm dữ liệu đầu. Nó giả định tốc độ thay đổi không đổi, điều mà dữ liệu không có.", facts: () => [["dự đoán h(4)", `${g(M.lin13(4))} m`], ['measured', `${g(M.H13[4])} m`]] },
  selModel: { text: "h = −5t² + 20t + 1 đi qua mọi điểm dữ liệu: các hiệu bậc hai là hằng số, −10.", facts: () => [['peak', `(2, ${g(M.m13(2))})`], ['lands', `t ≈ ${r(M.LAND13, 2)} s`]] },
  selData: { text: "Độ cao đo mỗi giây một lần (giả định). Đối xứng quanh t = 2, với một cực đại: dấu hiệu của hàm bậc hai.", facts: () => M.T13.map((t, i) => [`t = ${t}`, `${g(M.H13[i])} m`]) },
  selDomain: { text: "Các đầu vào mà mô hình có ý nghĩa: từ lúc ném, t = 0, đến lúc rơi xuống, khi h = 0.", facts: () => [['domain', `0 ≤ t ≤ ${r(M.LAND13, 2)}`]] },
  selBall: { text: "Độ cao của quả bóng theo mô hình tại thời điểm đang chuyển động.", facts: s => { const t = M.t13(sw(s)); return [['t', `${r(t, 2)} s`], ['h', `${r(M.m13(t), 2)} m`]]; } },
  // 1.14
  mdCurve: { text: "V(x) = x(12 − 2x)(8 − 2x), một hàm bậc ba, giữ trong tập xác định mà chiếc hộp cho phép, 0 < x < 4.", facts: () => [['V(1)', `${g(M.V14(1))} in³`], ['V(2)', `${g(M.V14(2))} in³`]] },
  mdMax: { text: "Thể tích lớn nhất, đọc từ đồ thị: nơi tốc độ thay đổi của V chuyển từ dương sang âm.", facts: () => [['x', `≈ ${r(M.XMAX14, 2)} in`], ['V', `≈ ${r(M.VMAX14, 1)} in³`]] },
  mdGoal: { text: `Mức V = ${M.GOAL14}. Nó cắt đồ thị hai lần trong tập xác định: hai chiếc hộp khác nhau chứa ${M.GOAL14} in³.`, facts: () => M.SOL14.map(x => ['x', `${r(x, 2)} in`]) },
  mdPt: { text: "Nhát cắt hiện tại và thể tích của chiếc hộp tạo ra từ nó.", facts: s => { const x = M.x14(sw(s)); return [['x', `${r(x, 2)} in`], ['V(x)', `${r(M.V14(x), 1)} in³`]]; } },
  mdBox: { text: "Chiếc hộp ứng với nhát cắt hiện tại: cao x, dài 12 − 2x, rộng 8 − 2x. Đường viền xám là tấm bìa ban đầu; các góc là phần đã cắt bỏ.", facts: s => { const x = M.x14(sw(s)); return [['depth', `${r(x, 2)} in`], ['base', `${r(M.L14 - 2 * x, 2)} × ${r(M.W14 - 2 * x, 2)} in`], ['volume', `${r(M.V14(x), 1)} in³`]]; } },
};
