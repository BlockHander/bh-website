// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const T = tex, t = tex.inline;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const row = (xs, fn, n = 4) => xs.map(x => `<td>${f(fn(x), n)}</td>`).join('');
const xrow = xs => xs.map(x => `<td>${f(x, Math.max(1, -Math.floor(Math.log10(Math.abs(x)) + 1e-9)))}</td>`).join('');

export const PAGES = [
  {
    kicker: "Chương 1", title: "Giới hạn và tính liên tục", sub: "tiến đến mà không chạm tới",
    body: `
      <p class="lede">Mọi ý tưởng trong giải tích đều dựa trên một câu hỏi: khi đầu vào tiến tới một điểm, đầu ra tiến tới giá trị nào? Giá trị đó là một <b>giới hạn</b>.</p>
      <p>Đồ thị là ${t(String.raw`y = \dfrac{\sin x}{x}`)}. Tại <i>x</i> = 0, công thức cho 0/0, không phải là một số nào cả, nên đồ thị có một lỗ ở đó. Tuy vậy, hai điểm trượt vào từ hai phía đều dâng lên cùng một độ cao, 1:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1`)}</div>
      <p>Hàm số không bao giờ nhận giá trị 1; nó chỉ tiến gần tới 1 tùy ý. Giới hạn nói về việc tiến gần, chứ không phải việc đạt tới.</p>
      <p>Chương này chỉ cách tìm giới hạn (từ đồ thị, bảng giá trị, biến đổi đại số và nguyên lí kẹp), thế nào là hàm số <b>liên tục</b>, và định lí đầu tiên mà tính liên tục mang lại.</p>`,
    cam: cam('open', 16.5, { az: -12, el: 6, dy: 0.2 }), lit: 'sincPts', look: {}, scene: 'open',
    fig: "sin x / x gần 0",
  },
  {
    kicker: '1.1', title: "Sự thay đổi tại một thời điểm", sub: "tốc độ biến thiên có thể tồn tại tại một thời điểm duy nhất không?",
    body: `
      <p class="lede">Tốc độ thay đổi so sánh hai thời điểm: đầu ra thay đổi bao nhiêu so với đầu vào thay đổi bao nhiêu. Tại một khoảnh khắc duy nhất thì chưa có gì thay đổi. Giới hạn giải quyết vấn đề này.</p>
      <p>Trên ${t("y = x^2")}, <b>tốc độ thay đổi trung bình</b> từ <i>x</i> = ${M.P1} đến <i>x</i> = ${M.P1} + <i>h</i> là hệ số góc của cát tuyến màu đỏ:</p>
      <div class="eq">${T(String.raw`\frac{(1+h)^2 - 1^2}{h} = \frac{2h + h^2}{h} = 2 + h`)}</div>
      <table class="data">
        <tr><th><i>h</i></th>${M.SEC_H.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>hệ số góc</th>${row(M.SEC_H, M.secant, 3)}</tr>
      </table>
      <p>Đặt <i>h</i> = 0 cho 0/0, không nói lên điều gì. Nhưng khi <i>h</i> → 0, các hệ số góc tiến sát tới ${M.TAN1}, và cát tuyến trở thành tiếp tuyến nét đứt. Giới hạn đó, ${M.TAN1}, là <b>tốc độ thay đổi tức thời</b> tại <i>x</i> = ${M.P1}: hệ số góc của đường cong tại đúng điểm ấy. Chương 2 gọi nó là đạo hàm.</p>`,
    cam: cam('sec', 16.5, { az: -8 }), lit: 'secLine', look: {}, scene: 'sec',
    fig: "Các cát tuyến tiến dần đến tiếp tuyến",
  },
  {
    kicker: '1.2', title: "Giới hạn", sub: "f(x) tiến tới giá trị nào, chứ không phải f(c) bằng bao nhiêu",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = L`)} nghĩa là <i>f</i>(<i>x</i>) gần <i>L</i> tùy ý miễn là <i>x</i> đủ gần <i>c</i>, với <i>x</i> ≠ <i>c</i>.</p>
      <p>Đọc là “giới hạn của <i>f</i>(<i>x</i>) khi <i>x</i> tiến tới <i>c</i> bằng <i>L</i>.” Đầu vào tiến tới từ cả hai phía, và giới hạn, nếu tồn tại, là một số hữu hạn duy nhất.</p>
      <p>Ở đây ${t(String.raw`f(x) = \dfrac{x^2 - 1}{x - 1}`)} với <i>x</i> ≠ ${M.A2}, còn <i>f</i>(${M.A2}) được gán giá trị ${M.F2_AT}. Ngoài ${M.A2}, <i>f</i>(<i>x</i>) = <i>x</i> + 1, nên hai điểm trượt đều tiến tới ${M.L2}:</p>
      <div class="eq">${T(String.raw`\lim_{x \to ${M.A2}} f(x) = ${M.L2}, \qquad f(${M.A2}) = ${M.F2_AT}`)}</div>
      <p>Giới hạn không hề xét đến chính <i>x</i> = ${M.A2}. Đổi <i>f</i>(${M.A2}) thành 100, hoặc để nó không xác định, giới hạn vẫn là ${M.L2}. Giá trị tại một điểm và giới hạn tại điểm đó là hai câu hỏi riêng biệt; khi chúng bằng nhau, hàm số <b>liên tục</b> tại đó (1.11).</p>`,
    cam: cam('lim', 13.5, { az: 8 }), lit: 'limPts', look: {}, scene: 'lim',
    fig: "Một giới hạn không phụ thuộc vào f(1)",
  },
  {
    kicker: '1.3', title: "Giới hạn từ đồ thị", sub: "xét từng phía một",
    body: `
      <p class="lede"><b>Giới hạn một phía</b> cho <i>x</i> tiến tới chỉ từ một phía: ${t(String.raw`x \to c^-`)} từ bên trái (<i>x</i> &lt; <i>c</i>), ${t(String.raw`x \to c^+`)} từ bên phải.</p>
      <p>Đồ thị là ${t(String.raw`g(x) = x^2/2 + 1`)} với <i>x</i> &lt; ${M.A3} và ${t("g(x) = x - 1")} với <i>x</i> ≥ ${M.A3}. Đi theo đường cong tới <i>x</i> = ${M.A3} từ mỗi phía và đọc độ cao mà nó tiến tới:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to ${M.A3}^-} g(x) &= ${M.LEFT3} \\ \lim_{x \to ${M.A3}^+} g(x) &= ${M.RIGHT3} = g(${M.A3}) \end{aligned}`)}</div>
      <p>Giới hạn hai phía chỉ tồn tại khi cả hai giới hạn một phía đều tồn tại và bằng nhau. Ở đây ${M.LEFT3} ≠ ${M.RIGHT3}, nên ${t(String.raw`\lim_{x \to ${M.A3}} g(x)`)} không tồn tại.</p>
      <p>Đọc đồ thị: vòng tròn rỗng đánh dấu độ cao mà đường cong tiến tới nhưng không nhận; chấm đặc chỉ cho giá trị <i>g</i>(${M.A3}). Giới hạn cũng có thể không tồn tại khi đồ thị tăng không giới hạn (1.14) hoặc dao động ngày càng nhanh, như ${t(String.raw`\sin(1/x)`)} gần 0.</p>`,
    cam: cam('one', 15, { az: -8 }), lit: 'fromLeft', look: {}, scene: 'one',
    fig: "Giới hạn trái và giới hạn phải không bằng nhau",
  },
  {
    kicker: '1.4', title: "Giới hạn từ bảng giá trị", sub: "bằng chứng, không phải chứng minh",
    body: `
      <p class="lede">Bảng giá trị giúp ước lượng giới hạn: cho <i>x</i> tiến gần <i>c</i> từ cả hai phía và xem <i>f</i>(<i>x</i>) ổn định ở đâu.</p>
      <p>${t(String.raw`f(x) = (1 + x)^{1/x}`)} không xác định tại <i>x</i> = 0. Gần điểm đó:</p>
      <table class="data">
        <tr><th><i>x</i></th>${xrow(M.TABLE4)}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE4, M.e4)}</tr>
      </table>
      <p>Từ bên trái các giá trị giảm, từ bên phải chúng tăng, và cả hai phía cùng chụm về 2.718…, số <i>e</i>:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} (1 + x)^{1/x} = e \approx ${Math.E.toFixed(4)}`)}</div>
      <p>Bảng giá trị là bằng chứng, không phải chứng minh. Các đầu vào chọn không khéo có thể gây hiểu lầm: ${t(String.raw`\sin(\pi/x)`)} đúng bằng 0 tại <i>x</i> = 0.1, 0.01, 0.001, …, nhưng nó dao động giữa −1 và 1 suốt quãng đường tiến vào, và không có giới hạn tại 0. Hãy dùng cả hai phía, và những đầu vào không đặc biệt.</p>`,
    cam: cam('tab', 15, { az: 8 }), lit: 'tabPts', look: {}, scene: 'tab',
    fig: "Các hàng của bảng, tiến dần lại",
  },
  {
    kicker: '1.5', title: "Tính chất của giới hạn", sub: "giới hạn tuân theo các phép tính số học",
    body: `
      <p class="lede">Nếu ${t(String.raw`\lim_{x\to c} f(x) = L`)} và ${t(String.raw`\lim_{x\to c} g(x) = M`)}, cả hai đều hữu hạn, thì giới hạn đi thẳng qua các phép tính.</p>
      <p>Với ${t("f(x) = x^2/2")} và ${t("g(x) = 3 - x")} tại <i>c</i> = ${M.C5}: <i>L</i> = ${M.LF5}, <i>M</i> = ${M.LG5}.</p>
      <table class="data">
        <tr><th>quy tắc</th><th>giới hạn</th><th>ở đây</th></tr>
        <tr><td>tổng, hiệu</td><td><i>L</i> ± <i>M</i></td><td>${M.LF5 + M.LG5}, ${M.LF5 - M.LG5}</td></tr>
        <tr><td>nhân với hằng số</td><td><i>kL</i></td><td>5<i>f</i> → ${5 * M.LF5}</td></tr>
        <tr><td>tích</td><td><i>LM</i></td><td>${M.LF5 * M.LG5}</td></tr>
        <tr><td>thương (<i>M</i> ≠ 0)</td><td><i>L</i>/<i>M</i></td><td>${M.LF5 / M.LG5}</td></tr>
        <tr><td>lũy thừa</td><td><i>L</i><sup><i>n</i></sup></td><td><i>f</i>³ → ${M.LF5 ** 3}</td></tr>
        <tr><td>hàm hợp, <i>h</i> liên tục tại <i>M</i></td><td><i>h</i>(<i>M</i>)</td><td>√(<i>g</i> + 3) → ${Math.sqrt(M.LG5 + 3)}</td></tr>
      </table>
      <p>Vì ${t('x')} và các hằng số có giới hạn hiển nhiên, các quy tắc này cho mọi đa thức giới hạn của nó bằng <b>phép thế trực tiếp</b>, và cho cả mọi hàm hữu tỉ ở bất cứ đâu mẫu số khác 0: ${t(String.raw`\lim_{x\to 2}\,(x^2/2 + 3 - x) = ${M.LF5 + M.LG5}`)}, đường cong màu đỏ.</p>`,
    cam: cam('prop', 14.5, { az: -8 }), lit: 'propSum', look: {}, scene: 'prop',
    fig: "f, g và f + g gần x = 2",
  },
  {
    kicker: '1.6', title: "Biến đổi đại số", sub: "phân tích thành nhân tử, rút gọn, nhân liên hợp",
    body: `
      <p class="lede">Khi phép thế cho 0/0, biểu thức đang giấu một nhân tử chung. Hãy viết lại nó thành một hàm trùng với nó ở mọi nơi trừ tại <i>c</i>, rồi thế vào.</p>
      <p><b>Phân tích thành nhân tử và giản ước.</b></p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 2} \frac{x^2 + x - 6}{x - 2} \\ &= \lim_{x \to 2} \frac{(x - 2)(x + 3)}{x - 2} \\ &= \lim_{x \to 2} (x + 3) = ${M.L6F} \end{aligned}`)}</div>
      <p><b>Nhân liên hợp</b>: nhân cả tử và mẫu với biểu thức liên hợp.</p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 4} \frac{x - 4}{\sqrt{x} - 2} \cdot \frac{\sqrt{x} + 2}{\sqrt{x} + 2} \\ &= \lim_{x \to 4} \frac{(x - 4)(\sqrt{x} + 2)}{x - 4} = ${M.L6R} \end{aligned}`)}</div>
      <p>Được phép giản ước vì giới hạn tại <i>c</i> chỉ dùng <i>x</i> ≠ <i>c</i>, khi đó <i>x</i> − <i>c</i> ≠ 0. Các đồ thị cho thấy cái giá phải trả: hàm đã rút gọn là cùng một đường thẳng hoặc đường cong, nhưng hàm ban đầu có một lỗ tại <i>c</i>.</p>
      <p>Các cách biến đổi khác theo cùng ý tưởng: quy đồng một phân thức phức hợp, hoặc dùng một đẳng thức lượng giác như ${t(String.raw`\sin^2 x = 1 - \cos^2 x`)}.</p>`,
    cam: cam('alg', 24, { az: 6, dy: 0.3, dx: 0.6 }), lit: 'facCurve', look: {}, scene: 'alg',
    fig: "Hai giới hạn dạng 0/0, sau khi biến đổi",
  },
  {
    kicker: '1.7', title: "Chọn phương pháp", sub: "thay giá trị vào trước, rồi đọc kết quả",
    body: `
      <p class="lede">Luôn thử phép thế trực tiếp trước. Kết quả của nó quyết định bước tiếp theo.</p>
      <table class="data">
        <tr><th>phép thế cho kết quả</th><th>cần làm gì</th></tr>
        <tr><td>một số</td><td>đó là giới hạn (hàm số liên tục tại đó): ${t(String.raw`\lim_{x\to1} (x^2 + 1) = ${M.sub7(1)}`)}</td></tr>
        <tr><td>0/0</td><td>dạng vô định: phân tích nhân tử, nhân liên hợp, dùng đẳng thức, hoặc dùng nguyên lí kẹp. ${t(String.raw`\frac{x^2 - 1}{x - 1} = x + 1 \to 2`)}</td></tr>
        <tr><td><i>b</i>/0, <i>b</i> ≠ 0</td><td>không có giới hạn hữu hạn: có tiệm cận đứng. Xét dấu ở mỗi phía để biết ±∞. ${t(String.raw`\frac{1}{(x - 1)^2} \to \infty`)}</td></tr>
        <tr><td>điểm gãy của hàm từng khúc</td><td>lấy từng giới hạn một phía theo công thức của nó, rồi so sánh</td></tr>
      </table>
      <p>Cả ba đồ thị đều hỏi về <i>x</i> → 1, và cả ba bắt đầu giống nhau. Điểm khác chỉ là kết quả phép thế. Lưu ý rằng 0/0 không bao giờ là đáp số: nó có nghĩa là bài làm chưa xong. Một số chia cho 0 là tín hiệu hoàn toàn khác: đầu ra đang tăng vọt.</p>`,
    cam: cam('pick', 20, { az: -6, dy: 0.2 }), lit: 'pickZero', look: {}, scene: 'pick',
    fig: "Một số, 0/0, b/0",
  },
  {
    kicker: '1.8', title: "Định lí kẹp", sub: "bị kẹp giữa hai hàm có cùng giới hạn",
    body: `
      <p class="lede">Nếu ${t(String.raw`g(x) \le f(x) \le h(x)`)} gần <i>c</i>, và ${t(String.raw`\lim_{x\to c} g(x) = \lim_{x\to c} h(x) = L`)}, thì ${t(String.raw`\lim_{x\to c} f(x) = L`)} nữa.</p>
      <p><b>Cận trên:</b> ${t(String.raw`\sin(1/x)`)} không có giới hạn tại 0, nhưng nó không bao giờ ra khỏi [−1, 1], nên</p>
      <div class="eq">${T(String.raw`\begin{gathered} -x^2 \le x^2 \sin\tfrac{1}{x} \le x^2 \\ \lim_{x \to 0} x^2 \sin\tfrac{1}{x} = 0 \end{gathered}`)}</div>
      <p><b>Cận dưới:</b> hình vẽ đường tròn đơn vị cho thấy ${t(String.raw`\cos x \le \frac{\sin x}{x} \le 1`)} với 0 &lt; |<i>x</i>| &lt; π/2. Cả hai cận đều tiến tới 1, nên</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1, \quad \lim_{x \to 0} \frac{1 - \cos x}{x} = 0`)}</div>
      <table class="data">
        <tr><th><i>x</i></th>${M.SQ8.map(x => `<td>${x}</td>`).join('')}</tr>
        <tr><th>sin <i>x</i> / <i>x</i></th>${row(M.SQ8, M.sinc8, 5)}</tr>
      </table>
      <p>Với <i>x</i> tính bằng radian. Các lát cắt dọc cho thấy sự kẹp: ba độ cao trên mỗi lát cắt khép lại khi nó di chuyển vào.</p>`,
    cam: cam('sqz', 21, { az: 6, dy: 0.05 }), lit: 'sqzWig', look: {}, scene: 'sqz',
    fig: "Bị kẹp đến một giới hạn",
  },
  {
    kicker: '1.9', title: "Nhiều cách biểu diễn", sub: "đồ thị, bảng và công thức cho cùng kết quả",
    body: `
      <p class="lede">Giới hạn có thể đọc từ đồ thị, ước lượng từ bảng giá trị, hoặc tìm từ công thức. Cả ba phải cho cùng một đáp số.</p>
      <p>Xét ${t(String.raw`f(x) = \dfrac{\sin 3x}{x}`)} khi <i>x</i> → 0.</p>
      <p><b>Đồ thị:</b> đường cong tiến vào một lỗ ở độ cao ${M.K9}.</p>
      <p><b>Bảng giá trị:</b></p>
      <table class="data">
        <tr><th><i>x</i></th>${M.TABLE9.map(x => `<td>${f(x, x === 0.1 || x === -0.1 ? 1 : 2)}</td>`).join('')}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE9, M.s9)}</tr>
      </table>
      <p><b>Công thức:</b> làm cho góc và mẫu số khớp nhau, rồi dùng 1.8 với <i>u</i> = 3<i>x</i> → 0:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 0} \frac{\sin 3x}{x} &= \lim_{x\to 0} 3 \cdot \frac{\sin 3x}{3x} \\ &= 3 \cdot 1 = ${M.K9} \end{aligned}`)}</div>
      <p>Nếu các cách nhìn không khớp nhau, hãy nghi ngờ chính cách nhìn đó: bảng có quá ít hàng, hoặc cửa sổ đồ thị quá thô để thấy một lỗ. Đại số là chứng minh; đồ thị và bảng là cách để bạn kiểm tra.</p>`,
    cam: cam('rep', 17.5, { az: -6 }), lit: 'repTable', look: {}, scene: 'rep',
    fig: "sin 3x / x theo ba cách",
  },
  {
    kicker: '1.10', title: "Các loại điểm gián đoạn", sub: "khử được, nhảy, vô cực",
    body: `      <p class="lede">Một hàm số <b>gián đoạn</b> tại <i>c</i> khi đồ thị của nó bị đứt tại đó. Loại gián đoạn được gọi tên theo cách các giới hạn hoạt động.</p>
      <p><b>Gián đoạn khử được:</b> giới hạn tồn tại, nhưng <i>f</i>(<i>c</i>) không xác định hoặc khác giới hạn. ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} → ${M.L10R} khi <i>x</i> → ${M.A10R}, và công thức không xác định tại ${M.A10R}: một lỗ.</p>
      <p><b>Gián đoạn bước nhảy:</b> cả hai giới hạn một phía đều tồn tại nhưng khác nhau. <i>x</i> + 1 với <i>x</i> &lt; 1 và <i>x</i> − 2 với <i>x</i> ≥ 1: từ bên trái là 2, từ bên phải là −1.</p>
      <p><b>Gián đoạn vô cực:</b> ít nhất một giới hạn một phía bằng ±∞. ${t(String.raw`\frac{1}{x - 1}`)} → −∞ từ bên trái và +∞ từ bên phải: một tiệm cận đứng.</p>
      <p>Chỉ gián đoạn khử được mới sửa được bằng cách đổi một giá trị duy nhất (1.13). Bước nhảy hay tiệm cận là chỗ đứt thật sự của đồ thị, dù <i>f</i>(<i>c</i>) là bao nhiêu.</p>`,
    cam: cam('disc', 20.5, { az: 6 }), lit: 'discJump', look: {}, scene: 'disc',
    fig: "Ba cách bị gián đoạn",
  },
  {
    kicker: '1.11', title: "Tính liên tục tại một điểm", sub: "ba điều kiện, một phương trình",
    body: `      <p class="lede"><i>f</i> <b>liên tục tại</b> <i>x</i> = <i>c</i> khi ${t(String.raw`\lim_{x\to c} f(x) = f(c)`)}. Một phương trình đó chứa ba điều kiện, và mỗi điều kiện đều có thể không thỏa:</p>
      <ol class="rules">
        <li><i>f</i>(<i>c</i>) xác định;</li>
        <li>${t(String.raw`\lim_{x\to c} f(x)`)} tồn tại (hai giới hạn một phía bằng nhau);</li>
        <li>hai giá trị đó bằng nhau.</li>
      </ol>
      <p>Ở đây <i>f</i>(<i>x</i>) = <i>x</i> + 1 với <i>x</i> ≤ ${M.A11} và 3 − <i>x</i>² với <i>x</i> &gt; ${M.A11}. Kiểm tra từng điều kiện tại <i>c</i> = ${M.A11}:</p>
      <div class="eq">${T(String.raw`\begin{aligned} f(1) &= 2 \\ \lim_{x\to 1^-} (x + 1) &= 2 \\ \lim_{x\to 1^+} (3 - x^2) &= 2 \end{aligned}`)}</div>
      <p>Cả ba điều kiện đều thỏa, nên <i>f</i> liên tục tại ${M.A11}, dù ở đó có một điểm gấp khúc. Liên tục nghĩa là không bị đứt, chứ không phải là trơn.</p>
      <p>Mỗi đồ thị trước đó vi phạm một điều kiện: các lỗ ở 1.6 vi phạm (1), bước nhảy ở 1.3 vi phạm (2), và chấm đặt sai chỗ ở 1.2 vi phạm (3).</p>`,
    cam: cam('cont', 15.5, { az: 8 }), lit: 'contPoint', look: {}, scene: 'cont',
    fig: "Liên tục tại một điểm gấp khúc",
  },
  {
    kicker: '1.12', title: "Tính liên tục trên một khoảng", sub: "không có điểm đứt từ đầu đến cuối",
    body: `      <p class="lede"><i>f</i> liên tục trên một khoảng mở khi nó liên tục tại mọi điểm của khoảng đó. Trên đoạn [<i>a</i>, <i>b</i>], tại các đầu mút chỉ cần liên tục một phía: ${t(String.raw`\lim_{x\to a^+} f(x) = f(a)`)} và ${t(String.raw`\lim_{x\to b^-} f(x) = f(b)`)}.</p>
      <p>Cả các họ hàm số liên tục tại mọi điểm thuộc tập xác định: đa thức, hàm hữu tỉ, căn và lũy thừa, sin và cos, hàm mũ và logarit. Tổng, hiệu, tích, thương (khi mẫu khác 0) và hàm hợp của chúng cũng vậy.</p>
      <p>${t(String.raw`\sqrt{9 - x^2}`)} có tập xác định [−3, 3] và liên tục trên toàn bộ tập đó; tại ±3 chỉ tồn tại giới hạn phía trong, và nó bằng giá trị 0. Có thể vẽ nó bằng một nét bút liền.</p>
      <p>${t(String.raw`r(x) = \dfrac{x + 1}{x^2 - 4}`)} là hàm hữu tỉ, nên liên tục ở mọi nơi trừ chỗ không xác định: trên (−∞, −2), (−2, 2) và (2, ∞).</p>`,
    cam: cam('ival', 17, { az: -6 }), lit: 'ivalPen', look: {}, scene: 'ival',
    fig: "Một nét liền từ −3 đến 3",
  },
  {
    kicker: '1.13', title: "Khử điểm gián đoạn", sub: "chọn giá trị làm kín chỗ hở",
    body: `      <p class="lede">Một gián đoạn khử được sẽ được sửa bằng cách định nghĩa <i>f</i>(<i>c</i>) bằng giới hạn. Một hàm cho bởi nhiều công thức được làm cho liên tục bằng cách chọn các hằng số sao cho các mảnh khớp nhau.</p>
      <p><b>Một lỗ.</b> ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} trở nên liên tục tại 2 khi giá trị của nó ở đó được định nghĩa là ${M.L10R}, chính là giới hạn.</p>
      <p><b>Một hằng số.</b> Cho <i>f</i>(<i>x</i>) = <i>kx</i> + 1 với <i>x</i> &lt; ${M.A13} và <i>x</i>² − 1 với <i>x</i> ≥ ${M.A13}. Giá trị và giới hạn bên phải là ${M.right13(M.A13)}; giới hạn bên trái là 2<i>k</i> + 1. Liên tục tại ${M.A13} cần hai giá trị này bằng nhau:</p>
      <div class="eq">${T(String.raw`\begin{gathered} \lim_{x\to 2^-} (kx + 1) = f(2) \\ 2k + 1 = ${M.right13(M.A13)} \;\Rightarrow\; k = ${M.K13} \end{gathered}`)}</div>
      <p>Hình xoay đường màu đỏ đi qua (0, 1) khi <i>k</i> thay đổi. Chỉ tại <i>k</i> = ${M.K13} thì đầu hở của nó mới trùng với chấm đặc. Mọi giá trị <i>k</i> khác đều để lại một bước nhảy.</p>
      <p>Với hai hằng số chưa biết và hai điểm đứt, hãy viết một phương trình như vậy tại mỗi điểm đứt rồi giải chúng cùng nhau.</p>`,
    cam: cam('fix', 15.5, { az: 8 }), lit: 'fixLeft', look: {}, scene: 'fix',
    fig: "Xoay k cho đến khi các phần khớp nhau",
  },
  {
    kicker: '1.14', title: "Giới hạn vô cực", sub: "tiệm cận đứng",
    body: `      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = \infty`)} nghĩa là <i>f</i>(<i>x</i>) lớn vượt mọi giới hạn khi <i>x</i> → <i>c</i>. Giới hạn vẫn không tồn tại như một số; ký hiệu ∞ cho biết nó không tồn tại theo cách nào.</p>
      <p>Đường thẳng <i>x</i> = <i>c</i> là một <b>tiệm cận đứng</b> khi một trong hai giới hạn một phía tại <i>c</i> là ∞ hoặc −∞.</p>
      <p>Với ${t(String.raw`\dfrac{x + 1}{x - 2}`)} tại <i>x</i> = ${M.A14}, thay vào cho 3/0: tử tiến tới 3, mẫu tiến tới 0. Dấu của mẫu quyết định hướng:</p>
      <table class="data">
        <tr><th><i>x</i></th><td>1.99</td><td>1.999</td><td>2.001</td><td>2.01</td></tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row([1.99, 1.999, 2.001, 2.01], M.r14, 0)}</tr>
      </table>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 2^-} \frac{x + 1}{x - 2} &= -\infty \\ \lim_{x \to 2^+} \frac{x + 1}{x - 2} &= \infty \end{aligned}`)}</div>
      <p>Với hàm hữu tỉ, một nghiệm của mẫu không bị triệt tiêu cho tiệm cận đứng; một nghiệm bị triệt tiêu với tử cho một lỗ (1.10).</p>`,
    cam: cam('vert', 19.5, { az: -6 }), lit: 'vertAsym', look: {}, scene: 'vert',
    fig: "Một tiệm cận đứng tại x = 2",
  },
  {
    kicker: '1.15', title: "Giới hạn tại vô cực", sub: "tiệm cận ngang và tốc độ tăng",
    body: `      <p class="lede">${t(String.raw`\lim_{x\to\infty} f(x) = L`)} nghĩa là <i>f</i>(<i>x</i>) gần <i>L</i> tùy ý khi <i>x</i> đủ lớn. Khi đó <i>y</i> = <i>L</i> là một <b>tiệm cận ngang</b>. Với <i>x</i> → −∞ cũng tương tự.</p>
      <p>Với hàm hữu tỉ, hãy chia cả tử và mẫu cho lũy thừa cao nhất của <i>x</i> trong mẫu:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x\to\pm\infty} \frac{3x^2 + 4x}{x^2 + 1} &= \lim_{x\to\pm\infty} \frac{3 + 4/x}{1 + 1/x^2} \\ &= ${M.HA15} \end{aligned}`)}</div>
      <p>Bậc của tử thấp hơn: giới hạn là 0. Bằng nhau: tỉ số các hệ số cao nhất. Cao hơn: không có tiệm cận ngang. Đồ thị có thể cắt tiệm cận của nó (đồ thị này cắt tại <i>x</i> = ${M.CROSS15}); tiệm cận chỉ mô tả hai đầu xa: <i>f</i>(20) = ${f(M.f15(20), 3)}, <i>f</i>(−20) = ${f(M.f15(-20), 3)}.</p>
      <p><b>Tốc độ tăng.</b> Khi <i>x</i> → ∞, mọi hàm mũ <i>b</i><sup><i>x</i></sup> (<i>b</i> &gt; 1) tăng nhanh hơn mọi lũy thừa <i>x</i><sup><i>p</i></sup>, và lũy thừa này tăng nhanh hơn ln <i>x</i>. Vậy ${t(String.raw`\lim_{x\to\infty} x^3/e^x = 0`)} và ${t(String.raw`\lim_{x\to\infty} \ln x / \sqrt{x} = 0`)}.</p>`,
    cam: cam('horiz', 25, { az: 6 }), lit: 'horizAsym', look: {}, scene: 'horiz',
    fig: "Tiến đến mức ổn định y = 3",
  },
  {
    kicker: '1.16', title: "Định lí giá trị trung gian", sub: "đồ thị liên tục không thể bỏ qua một giá trị",
    body: `      <p class="lede">Nếu <i>f</i> liên tục trên [<i>a</i>, <i>b</i>] và <i>N</i> là một số bất kì nằm giữa <i>f</i>(<i>a</i>) và <i>f</i>(<i>b</i>), thì <i>f</i>(<i>c</i>) = <i>N</i> với ít nhất một <i>c</i> thuộc (<i>a</i>, <i>b</i>).</p>
      <p>Một đồ thị liên tục không thể đi từ độ cao này sang độ cao khác mà không đi qua mọi độ cao ở giữa. Mức <i>N</i> màu đỏ quét giữa ${M.FA16} và ${M.FB16}; dù ở đâu, đường cong cũng cắt nó.</p>
      <p><b>Ví dụ.</b> ${t("x^3 - x - 1 = 0")} có nghiệm trong (1, 2) không? Đặt ${t("f(x) = x^3 - x - 1")}.</p>
      <ul class="rules">
        <li><i>f</i> là đa thức, nên liên tục trên [1, 2].</li>
        <li><i>f</i>(1) = ${M.FA16} &lt; 0 và <i>f</i>(2) = ${M.FB16} &gt; 0.</li>
        <li>0 nằm giữa hai giá trị đó, nên theo định lí giá trị trung gian (IVT) có một <i>c</i> thuộc (1, 2) sao cho <i>f</i>(<i>c</i>) = 0.</li>
      </ul>
      <p>(Đó là <i>c</i> ≈ ${f(M.ROOT16, 4)}.) Định lí chỉ nói rằng nghiệm tồn tại, không nói nó ở đâu hay có bao nhiêu nghiệm. Và tính liên tục là thiết yếu: 1/<i>x</i> đi từ −1 tại <i>x</i> = −1 đến 1 tại <i>x</i> = 1 nhưng không bao giờ bằng 0.</p>`,
    cam: cam('ivt', 15.5, { az: -8 }), lit: 'ivtLevel', look: {}, scene: 'ivt',
    fig: "Mọi mức ở giữa đều được cắt qua",
  },
];

const g = (x, n = 3) => f(x, n);
const h = (s, h0 = 1.5) => M.gap(s.t, h0);
export const PLATES = {
  // opener
  sincCurve: { text: "Đồ thị của sin x / x, với x tính bằng radian. Hàm này chẵn, nên hai bên đối xứng nhau qua trục, và các gợn sóng của nó nhỏ dần như 1/x khi ra xa khỏi giữa.", facts: () => [["tại x = π", '0'], ["khi x → ±∞", '→ 0']] },
  sincHole: { text: "Tại x = 0, công thức là 0/0: không có giá trị. Lỗ nằm ở độ cao mà đồ thị tiến tới, là 1.", facts: () => [['f(0)', 'undefined'], ['limit', '1']] },
  sincPts: { text: "Một điểm tiến lại gần từ bên trái, một điểm từ bên phải. Độ cao của chúng, được các đường xám chuyển sang trục y, cùng tiến gần tới 1.", facts: s => [['x', `±${g(h(s, M.OPEN.h0), 4)}`], ["sin x / x", g(M.sinc(h(s, M.OPEN.h0)), 4)]] },
  // 1.1
  parab: { text: "y = x². Độ dốc của nó thay đổi từ điểm này sang điểm khác, nên không có một hệ số góc duy nhất nào mô tả được nó.", facts: () => [["tại x = 1", "y = 1"]] },
  instant: { text: "Điểm P = (1, 1). Một tốc độ biến thiên cần có sự thay đổi, mà một điểm đơn lẻ không cho thấy sự thay đổi nào. Giới hạn của các hệ số góc cát tuyến cho ta điều đó.", facts: () => [['P', '(1, 1)'], ["hệ số góc tại đó", `${M.TAN1}`]] },
  secLine: { text: "Cát tuyến đi qua P và Q = (1 + h, (1 + h)²). Hệ số góc của nó, 2 + h, là tốc độ biến thiên trung bình trên [1, 1 + h]. Khi Q trượt về phía P, h → 0 và hệ số góc → 2.", facts: s => [['h', g(h(s, M.H1))], ['slope', g(M.secant(h(s, M.H1)))]] },
  tanLine: { text: "Tiếp tuyến tại P, y = 2x − 1: đường mà các cát tuyến dần trở thành. Hệ số góc của nó là tốc độ biến thiên tức thời.", facts: () => [['slope', `${M.TAN1}`], ['equation', "y = 2x − 1"]] },
  // 1.2
  limCurve: { text: "(x² − 1)/(x − 1) = (x − 1)(x + 1)/(x − 1) = x + 1 với mọi x trừ 1.", facts: () => [['equals', "x + 1, x ≠ 1"]] },
  limHole: { text: "Điểm (1, 2) bị thiếu trên đường cong, nhưng đó là nơi đường cong tiến tới từ cả hai phía. Độ cao đó chính là giới hạn.", facts: () => [['limit', `${M.L2}`]] },
  limValue: { text: "f(1) được gán giá trị 3, nằm ngoài đường cong. Điều này hoàn toàn không làm thay đổi giới hạn: giới hạn chỉ xét x ≠ 1.", facts: () => [['f(1)', `${M.F2_AT}`], ['limit', `${M.L2}`]] },
  limPts: { text: "Các giá trị đầu vào ở mỗi phía của 1, tiến lại gần. Các giá trị đầu ra tiến gần tới 2, không bao giờ tiến tới f(1) = 3.", facts: s => [['left', `f(${g(1 - h(s))}) = ${g(M.f2(1 - h(s)))}`], ['right', `f(${g(1 + h(s))}) = ${g(M.f2(1 + h(s)))}`]] },
  // 1.3
  oneLeft: { text: "Với x < 2, g(x) = x²/2 + 1. Nó tiến tới 2²/2 + 1 = 3, được biểu thị bằng vòng tròn rỗng: 3 được tiến tới nhưng không đạt được.", facts: () => [["x → 2⁻", `${M.LEFT3}`]] },
  oneRight: { text: "Với x ≥ 2, g(x) = x − 1, bao gồm cả chính x = 2: chấm đặc, g(2) = 1.", facts: () => [["x → 2⁺", `${M.RIGHT3}`], ['g(2)', `${M.RIGHT3}`]] },
  fromLeft: { text: "Đi từ bên trái, các độ cao tiến tới 3. Đó là giới hạn bên trái.", facts: s => [['x', g(M.A3 - h(s, 1.8))], ['g(x)', g(M.g3(M.A3 - h(s, 1.8)))]] },
  fromRight: { text: "Đi từ bên phải, các độ cao tiến tới 1. Hai phía không trùng nhau, nên giới hạn hai phía không tồn tại.", facts: s => [['x', g(M.A3 + h(s, 1.8))], ['g(x)', g(M.g3(M.A3 + h(s, 1.8)))]] },
  // 1.4
  tabCurve: { text: "(1 + x)^(1/x), xác định với x > −1 trừ tại 0. Ở xa bên trái nó vọt lên; bên phải nó tăng chậm.", facts: () => [['f(1)', '2'], ['f(−0.5)', '4']] },
  tabHole: { text: "Điểm bị thiếu nằm ở độ cao e = 2.71828…, cơ số của logarit tự nhiên. Giới hạn này là một cách để định nghĩa e.", facts: () => [['limit', Math.E.toFixed(5)]] },
  tabPts: { text: "Mỗi vị trí là một hàng của bảng. Từ bên trái các giá trị giảm xuống tới e, từ bên phải chúng tăng lên tới e.", facts: s => [['left', `f(${g(-h(s, M.H4), 4)}) = ${g(M.e4(-h(s, M.H4)), 4)}`], ['right', `f(${g(h(s, M.H4), 4)}) = ${g(M.e4(h(s, M.H4)), 4)}`]] },
  // 1.5
  propF: { text: "f(x) = x²/2, một đa thức: giới hạn của nó tại 2 là f(2) = 2.", facts: s => [['f(x)', g(M.f5(M.C5 - h(s, 1.8)))], ['limit', `${M.LF5}`]] },
  propG: { text: "g(x) = 3 − x: giới hạn của nó tại 2 là g(2) = 1.", facts: s => [['g(x)', g(M.g5(M.C5 - h(s, 1.8)))], ['limit', `${M.LG5}`]] },
  propSum: { text: "Cộng hai độ cao tại mỗi x và bạn được đường cong màu đỏ. Giới hạn của nó là tổng các giới hạn, 2 + 1 = 3.", facts: s => { const x = M.C5 - h(s, 1.8); return [["f + g", g(M.f5(x) + M.g5(x))], ['f·g', g(M.f5(x) * M.g5(x))], ['f/g', g(M.f5(x) / M.g5(x))]]; } },
  // 1.6
  facCurve: { text: "x² + x − 6 = (x − 2)(x + 3). Giản ước x − 2 (được phép, vì x ≠ 2) và phần còn lại là đường thẳng x + 3, với một lỗ tại (2, 5).", facts: s => [['x', g(M.A6F - h(s))], ['value', g(M.fac6(M.A6F - h(s)))], ['limit', `${M.L6F}`]] },
  ratCurve: { text: "Nhân với (√x + 2)/(√x + 2): mẫu trở thành x − 4, và được giản ước. Phần còn lại là √x + 2, với một lỗ tại (4, 4).", facts: s => [['x', g(M.A6R - h(s, 3))], ['value', g(M.rat6(M.A6R - h(s, 3)))], ['limit', `${M.L6R}`]] },
  // 1.7
  pickSub: { text: "x² + 1 là một đa thức: thay vào, 1² + 1 = 2, và xong.", facts: () => [['substitution', '2'], ['limit', '2']] },
  pickZero: { text: "(x² − 1)/(x − 1) cho 0/0 tại x = 1. Phân tích thành nhân tử: (x − 1)(x + 1)/(x − 1) = x + 1 → 2.", facts: () => [['substitution', '0/0'], ['limit', '2']] },
  pickInf: { text: "1/(x − 1)² cho 1/0. Mẫu là một bình phương, dương ở cả hai phía, nên hàm tăng tới +∞ từ cả hai phía. Không có giới hạn hữu hạn.", facts: s => [['f(1 ± h)', g(M.inf7(1 - h(s, 1.2)), 1)], ['limit', "∞ (không tồn tại)"]] },
  // 1.8
  sqzWig: { text: "x² sin(1/x) dao động vô số lần gần 0, nhưng biên độ của nó bị chặn bởi x². Khi được định nghĩa bằng 0 tại x = 0, nó thậm chí liên tục tại đó.", facts: s => [['x', g(h(s, 0.9), 4)], ["x² sin(1/x)", g(M.wig8(h(s, 0.9)), 5)]] },
  sqzBounds: { text: "y = x² và y = −x². Vì −1 ≤ sin(1/x) ≤ 1, dao động nằm kẹp giữa hai đường này, và cả hai đều tiến tới 0.", facts: s => [['±x²', `±${g(h(s, 0.9) ** 2, 5)}`]] },
  sqzSinc: { text: "sin x / x, không xác định tại 0. Nó nằm giữa cos x và 1 gần 0, nên giới hạn của nó là 1.", facts: s => [['x', g(h(s, 2.8), 4)], ["sin x / x", g(M.sinc8(h(s, 2.8)), 5)]] },
  sqzCos: { text: "Các cận cos x và 1. Với 0 < |x| < π/2, diện tích của hai tam giác và một hình quạt của đường tròn đơn vị cho cos x ≤ sin x / x ≤ 1.", facts: s => [["cos x", g(Math.cos(h(s, 2.8)), 5)], ['upper', '1']] },
  sqzSlice: { text: "Một lát cắt thẳng đứng tại x. Trên đó, đường cong ở giữa bị kẹp giữa hai cận. Khi lát cắt dịch về 0, hai cận khép lại và đường cong ở giữa không còn chỗ nào khác để đi.", facts: s => [["lát cắt trên x", g(h(s, 0.9), 4)], ["lát cắt dưới x", g(h(s, 2.8), 4)]] },
  // 1.9
  repCurve: { text: "sin 3x / x. Hàm này là hàm chẵn và tiến đến 3 tại x = 0, nơi nó không xác định.", facts: () => [['limit', `${M.K9}`]] },
  repTable: { text: "Các điểm màu xanh là các hàng của bảng. Chúng tiến đến lỗ từ cả hai phía, các điểm gần hơn thì gần 3 hơn.", facts: () => [1, 0.5, 0.25].map(x => [`x = ±${x}`, g(M.s9(x), 4)]) },
  repPts: { text: "Các giá trị đầu vào tiến lại gần từ cả hai phía. Giá trị đầu ra khớp với phép biến đổi đại số: 3 · (sin 3x)/(3x) → 3.", facts: s => [['x', `±${g(h(s, 2.2), 4)}`], ['f(x)', g(M.s9(h(s, 2.2)), 4)]] },
  // 1.10
  discRem: { text: "Một lỗ tại (2, 3): giới hạn tồn tại (3) nhưng hàm số không xác định tại đó. Định nghĩa f(2) = 3 thì chỗ đứt biến mất.", facts: () => [['limit', `${M.L10R}`], ['f(2)', 'undefined']] },
  discJump: { text: "Từ bên trái, đồ thị tiến đến 2; từ bên phải và tại x = 1, nó ở mức −1. Cả hai giới hạn một phía đều tồn tại nhưng khác nhau.", facts: () => [["x → 1⁻", '2'], ["x → 1⁺", '−1'], ['f(1)', '−1']] },
  discInf: { text: "1/(x − 1): mẫu số → 0 trong khi tử số vẫn là 1. Âm ở bên trái, dương ở bên phải.", facts: s => [["x → 1⁻", '−∞'], ["x → 1⁺", '+∞'], ['f(1 + h)', g(M.inf10(1 + h(s, 1.4)), 1)]] },
  // 1.11
  contCurve: { text: "Hai công thức nối nhau tại x = 1. Chúng gặp nhau ở cùng một độ cao nên nét bút không bị nhấc lên, dù hướng đổi đột ngột.", facts: () => [['left', "x + 1"], ['right', "3 − x²"]] },
  contPoint: { text: "f(1) = 1 + 1 = 2, và cả hai giới hạn một phía đều bằng 2. Cả ba điều kiện đều thỏa mãn.", facts: () => [['f(1)', '2'], ['limit', '2'], ['continuous', 'yes']] },
  contPts: { text: "Các điểm tiến lại gần từ mỗi phía, trên các công thức khác nhau, đạt cùng một độ cao, 2.", facts: s => [['left', g(M.c11(M.A11 - h(s, 1.6)))], ['right', g(M.c11(M.A11 + h(s, 1.6)))]] },
  // 1.12
  ivalGraph: { text: "Nửa trên của đường tròn x² + y² = 9. Tập xác định của nó là [−3, 3]: bên ngoài khoảng đó, 9 − x² âm.", facts: () => [['domain', '[−3, 3]'], ['top', '(0, 3)']] },
  ivalPen: { text: "Nét bút vẽ toàn bộ đồ thị từ x = −3 đến x = 3 mà không nhấc lên: liên tục trên đoạn đóng.", facts: s => [['x', g(M.pen12(s.t))], ['y', g(M.semi(M.pen12(s.t)))]] },
  ivalEnds: { text: "Tại x = −3 chỉ có giới hạn bên phải, và tại x = 3 chỉ có giới hạn bên trái. Mỗi giới hạn bằng giá trị 0, đó là tất cả những gì tính liên tục trên [−3, 3] yêu cầu ở đó.", facts: () => [['f(±3)', '0']] },
  // 1.13
  fixLeft: { text: "Đường thẳng y = kx + 1 luôn đi qua (0, 1); k làm nó xoay. Đầu hở của nó tại x = 2 nằm ở độ cao 2k + 1.", facts: s => { const k = M.k13(s.clock); return [['k', g(k)], ["2k + 1", g(2 * k + 1)]]; } },
  fixRight: { text: "x² − 1 từ x = 2 trở đi, gồm cả x = 2: f(2) = 3. Mảnh bên trái phải đến được 3.", facts: () => [['f(2)', '3'], ["cần k", `${M.K13}`]] },
  // 1.14
  vertCurve: { text: "(x + 1)/(x − 2): hai nhánh, tách nhau tại x = 2.", facts: s => [['f(2 − h)', g(M.r14(2 - h(s, 2.5)), 1)], ['f(2 + h)', g(M.r14(2 + h(s, 2.5)), 1)]] },
  vertAsym: { text: "Đường thẳng x = 2. Tử số (3) giữ nguyên trong khi mẫu số co về 0, nên giá trị đầu ra tăng không giới hạn: xuống ở bên trái, lên ở bên phải.", facts: () => [["x → 2⁻", '−∞'], ["x → 2⁺", '+∞']] },
  vertHA: { text: "Đường thẳng y = 1: khi x → ±∞, tỉ số của các số hạng bậc cao nhất là x/x = 1. Câu chuyện của nó nằm ở trang tiếp theo.", facts: () => [["x → ±∞", '1']] },
  vertPts: { text: "Các điểm tiến lại gần x = 2. Điểm đỏ lao xuống, điểm xanh leo lên, cả hai đều ra khỏi khung hình.", facts: s => [['left', g(M.r14(2 - h(s, 2.5)), 1)], ['right', g(M.r14(2 + h(s, 2.5)), 1)]] },
  // 1.15
  horizCurve: { text: "(3x² + 4x)/(x² + 1). Nó đạt cực đại tại (2, 4), cực tiểu tại (−0.5, −1), cắt y = 3 tại x = 0.75, và dần phẳng về 3 ở cả hai phía.", facts: () => [['max', '(2, 4)'], ['min', '(−0.5, −1)']] },
  horizAsym: { text: "Đường thẳng y = 3, là tỉ số của các hệ số bậc cao nhất 3x²/x². Đồ thị nằm trên đường này ở xa về bên phải và nằm dưới ở xa về bên trái.", facts: s => { const x = M.far15(s.t); return [["f(x) − 3", g(M.f15(x) - 3, 4)], ["f(−x) − 3", g(M.f15(-x) - 3, 4)]]; } },
  horizPts: { text: "Các điểm chạy ra xa về bên trái và bên phải. Càng đi xa, chúng càng gần y = 3.", facts: s => { const x = Math.min(M.far15(s.t), 19.9); return [['x', `±${g(x, 2)}`], ['f(x)', g(M.f15(x))], ['f(−x)', g(M.f15(-x))]]; } },
  // 1.16
  ivtCurve: { text: "x³ − x − 1 là một đa thức, nên liên tục trên toàn bộ ℝ, và đặc biệt là trên [1, 2].", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtEnds: { text: "Các giá trị tại hai đầu của [1, 2]: −1 và 5. Mọi giá trị N nằm giữa chúng đều đạt được tại đâu đó trong (1, 2).", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtLevel: { text: "Đường thẳng đỏ y = N và điểm mà đường cong cắt nó, x = c. Khi N chạy giữa −1 và 5, c chạy trong (1, 2), nhưng luôn tồn tại.", facts: s => { const N = M.N16(s.clock), c = M.c16(N); return [['N', g(N)], ['c', g(c, 4)], ['f(c)', g(M.f16(c))]]; } },
};
